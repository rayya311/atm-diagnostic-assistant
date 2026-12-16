// Tes integrasi server.
// - Server dijalankan sebagai proses terpisah di folder sementara,
//   jadi memakai data.db BARU yang kosong (data.db asli tidak tersentuh).
// - Ollama diganti server palsu supaya jawaban model bisa diatur dan
//   guardrail server bisa diuji secara pasti.
// Jalankan: npm test

import { test, describe, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createMemoryKb } from '../lib/kb.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');


/* =========================================================
   OLLAMA PALSU
========================================================= */

const fake = {
  reply: {},          // objek JSON yang dikembalikan sebagai jawaban model (diagnosis)
  extract: { entries: [] }, // jawaban untuk permintaan ekstraksi (format = JSON schema)
  requests: [],       // semua permintaan sejak beforeEach
  raw: null,          // jika diisi, string mentah (untuk uji JSON rusak)
  delayMs: 0,
  lastRequest: null
};

const fakeOllama = createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    fake.lastRequest = JSON.parse(body || '{}');
    fake.requests.push(fake.lastRequest);
    const isExtract = fake.lastRequest.format && typeof fake.lastRequest.format === 'object';
    setTimeout(() => {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        message: { content: fake.raw ?? JSON.stringify(isExtract ? fake.extract : fake.reply) }
      }));
    }, fake.delayMs);
  });
});

const modelSays = (overrides = {}) => ({
  error_terdeteksi: '',
  arti: '',
  penyebab: [],
  pengecekan: [],
  komponen: [],
  tindakan: '',
  eskalasi: false,
  referensi: [],
  ...overrides
});


/* =========================================================
   SERVER APLIKASI
========================================================= */

let app;
let baseUrl;
let workDir;
let serverOutput = '';

const freePort = () =>
  new Promise((resolve) => {
    const s = createServer().listen(0, () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

async function waitUntilUp(url, ms = 15000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  throw new Error(`Server tidak menyala.\n${serverOutput}`);
}

before(async () => {
  await new Promise((r) => fakeOllama.listen(0, r));
  const ollamaUrl = `http://127.0.0.1:${fakeOllama.address().port}`;

  const port = await freePort();
  baseUrl = `http://127.0.0.1:${port}`;
  workDir = mkdtempSync(path.join(tmpdir(), 'atm-test-'));
  writeFileSync(path.join(workDir, 'lokasi.csv'), 'sn,atm_id,lokasi,kota\n94-44905617,1000420,Indomaret Prada,Bogor\n94 - 4490.5617,1000401,Alfamart Nagasari,Bekasi\n94-50889571,1000432,Alfamart Ciampea,Bogor\n');

  app = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'server.js')], {
    cwd: workDir,
    env: {
      ...process.env,
      DB_DRIVER: 'sqlite',
      SQLITE_FILE: './data.db', // relatif terhadap folder sementara (cwd)
      PORT: String(port),
      OLLAMA_URL: ollamaUrl,
      LLM_MODEL: 'fake-model',
      SESSION_TTL_HOURS: '8',
      LOCATIONS_FILE: path.join(workDir, 'lokasi.csv')
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  app.stdout.on('data', (d) => (serverOutput += d));
  app.stderr.on('data', (d) => (serverOutput += d));

  await waitUntilUp(baseUrl);
});

after(async () => {
  app?.kill();
  await new Promise((r) => app?.once('exit', r) ?? r());
  await new Promise((r) => fakeOllama.close(r));
  rmSync(workDir, { recursive: true, force: true });
});

beforeEach(() => {
  fake.reply = modelSays();
  fake.extract = { entries: [] };
  fake.requests = [];
  fake.raw = null;
  fake.delayMs = 0;
  fake.lastRequest = null;
});


/* =========================================================
   HELPER HTTP
========================================================= */

async function call(method, url, { body, cookie, raw } = {}) {
  const res = await fetch(baseUrl + url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(cookie ? { Cookie: cookie } : {})
    },
    body: raw ?? (body ? JSON.stringify(body) : undefined)
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* bukan JSON */ }
  return { status: res.status, json, headers: res.headers };
}

async function login(username = 'teknisi', password = 'teknisi123') {
  const res = await call('POST', '/api/login', { body: { username, password } });
  assert.equal(res.status, 200, `login ${username} gagal`);
  return res.headers.get('set-cookie').split(';')[0];
}

async function newCase(cookie, rawLog) {
  const res = await call('POST', '/api/cases', {
    cookie,
    body: { serial: 'SN-TEST', atm_id: 'TEST-01', model: '56XX', location: 'Lab', raw_log: rawLog }
  });
  assert.equal(res.status, 200, JSON.stringify(res.json));
  return res.json.id;
}

/** Hasil ekstraksi yang dikonfirmasi teknisi (default: CASH M-Status 4 -> CURRENCY DISPENSER 04, ada di KB). */
const CONFIRMED = { device: 'CASH-01-UsbDispenser', m_status: '4', t_code: '1', m_data: '01 10 03 00', waktu: '25/Jul/2026 08:45:05:468' };

const analyze = (cookie, id, extraction = CONFIRMED) =>
  call('POST', `/api/cases/${id}/analyze`, { cookie, body: extraction === null ? {} : { extraction } });

const extract = (cookie, id) => call('POST', `/api/cases/${id}/extract`, { cookie });


/* =========================================================
   AUTENTIKASI & KEAMANAN
========================================================= */

describe('autentikasi', () => {

  test('peringatan password bawaan muncul saat server menyala', () => {
    assert.match(serverOutput, /PERINGATAN: user berikut masih memakai password bawaan: admin, supervisor, teknisi/);
  });

  test('endpoint terlindungi menolak tanpa login', async () => {
    assert.equal((await call('GET', '/api/cases')).status, 401);
  });

  test('cookie session memiliki masa berlaku', async () => {
    const res = await call('POST', '/api/login', { body: { username: 'teknisi', password: 'teknisi123' } });
    assert.match(res.headers.get('set-cookie'), /HttpOnly; SameSite=Lax; Path=\/; Max-Age=28800/);
  });

  test('logout mengakhiri session', async () => {
    const cookie = await login();
    await call('POST', '/api/logout', { cookie });
    assert.equal((await call('GET', '/api/me', { cookie })).status, 401);
  });

  test('5 kali salah password -> percobaan berikutnya diblokir (429), user lain tidak', async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await call('POST', '/api/login', { body: { username: 'supervisor', password: 'salah' } })).status);
    }
    assert.deepEqual(statuses, [401, 401, 401, 401, 401, 429]);

    const blockedEvenIfCorrect = await call('POST', '/api/login', { body: { username: 'supervisor', password: 'super123' } });
    assert.equal(blockedEvenIfCorrect.status, 429);

    await login('admin', 'admin123');
  });

  test('body besar ke /api/login ditolak (413)', async () => {
    const raw = JSON.stringify({ username: 'a', password: 'x'.repeat(200_000) });
    assert.equal((await call('POST', '/api/login', { raw })).status, 413);
  });

});


/* =========================================================
   VALIDASI CASE
========================================================= */

describe('validasi case', () => {

  test('case hanya foto tanpa log ditolak (OCR dihapus; foto hanya lampiran)', async () => {
    const cookie = await login();
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
    const res = await call('POST', '/api/cases', {
      cookie,
      body: { serial: 'SN-TEST', atm_id: 'TEST-01', model: '56XX', location: 'Lab', raw_log: '', photos: [png] }
    });
    assert.equal(res.status, 400);
    assert.match(res.json.error, /Isi error log/);
  });

  test('input bukan string menghasilkan 400, bukan 500', async () => {
    const cookie = await login();
    const res = await call('POST', '/api/cases', {
      cookie,
      body: { serial: { x: 1 }, atm_id: 123, location: 'Lab', raw_log: 'NAME: X M-STATUS 05' }
    });
    assert.equal(res.status, 400);
    assert.equal(res.json.error, 'Serial Number wajib diisi.');
  });

  test('Serial Number wajib; Model / brand opsional', async () => {
    const cookie = await login();
    const body = { atm_id: 'TEST-01', location: 'Lab', raw_log: 'NAME: DISK-DRIVES\nM-STATUS 05' };
    const noSn = await call('POST', '/api/cases', { cookie, body: { ...body, serial: '  ' } });
    assert.equal(noSn.status, 400);
    assert.equal(noSn.json.error, 'Serial Number wajib diisi.');
    const noModel = await call('POST', '/api/cases', { cookie, body: { ...body, serial: 'SN-TEST' } });
    assert.equal(noModel.status, 200, JSON.stringify(noModel.json));
  });

  test('angka diterima sebagai teks', async () => {
    const cookie = await login();
    const res = await call('POST', '/api/cases', {
      cookie,
      body: { serial: 12345, atm_id: 123, model: '56XX', location: 'Lab', raw_log: 'NAME: DISK-DRIVES\nM-STATUS 05' }
    });
    assert.equal(res.status, 200);
  });

  test('daftar case menyertakan nama teknisi, analysis, dan closed_at', async () => {
    const cookie = await login();
    await newCase(cookie, 'NAME: DISK-DRIVES\nM-STATUS 05');
    const res = await call('GET', '/api/cases', { cookie });
    const row = res.json[0];
    assert.equal(row.technician_name, 'Teknisi');
    assert.ok('analysis' in row && 'closed_at' in row);
  });

});


/* =========================================================
   ANALISIS & GUARDRAIL
========================================================= */

describe('akun & pengguna', () => {

  test('admin menambah teknisi1; teknisi1 login dan hanya melihat case miliknya', async () => {
    const admin = await login('admin', 'admin123');
    const created = await call('POST', '/api/users', {
      cookie: admin, body: { username: 'Teknisi1', name: 'Budi', role: 'teknisi', password: 'rahasia123' }
    });
    assert.equal(created.status, 201, JSON.stringify(created.json));
    assert.equal(created.json.username, 'teknisi1'); // dibakukan huruf kecil
    assert.ok(!('pass' in created.json));

    const dup = await call('POST', '/api/users', {
      cookie: admin, body: { username: 'teknisi1', name: 'Lain', role: 'teknisi', password: 'rahasia123' }
    });
    assert.equal(dup.status, 409);

    const list = await call('GET', '/api/users', { cookie: admin });
    assert.ok(list.json.some((u) => u.username === 'teknisi1'));
    assert.ok(list.json.every((u) => !('pass' in u)), 'hash password tidak boleh dikirim');

    const t1 = await login('teknisi1', 'rahasia123');
    const own = await newCase(t1, 'NAME: DISK-DRIVES\nM-STATUS 05');
    const other = await newCase(await login(), 'NAME: DISK-DRIVES\nM-STATUS 05');

    const mine = (await call('GET', '/api/cases', { cookie: t1 })).json;
    assert.deepEqual(mine.map((c) => c.id), [own]);
    assert.equal((await call('GET', `/api/cases/${other}`, { cookie: t1 })).status, 404);
  });

  test('validasi tambah pengguna', async () => {
    const admin = await login('admin', 'admin123');
    const add = (body) => call('POST', '/api/users', { cookie: admin, body });
    const ok = { username: 'teknisi9', name: 'Uji', role: 'teknisi', password: 'rahasia123' };

    assert.equal((await add({ ...ok, username: 'ab' })).status, 400);
    assert.equal((await add({ ...ok, username: 'pakai spasi' })).status, 400);
    assert.equal((await add({ ...ok, name: '' })).status, 400);
    assert.equal((await add({ ...ok, role: 'superadmin' })).status, 400);
    assert.equal((await add({ ...ok, password: 'pendek' })).status, 400);
    assert.equal((await add({ ...ok, password: 12345678 })).status, 400);
  });

  test('hanya admin yang boleh mengelola pengguna', async () => {
    const admin = await login('admin', 'admin123');
    // akun "supervisor" bawaan sengaja diblokir oleh tes login di atas
    await call('POST', '/api/users', {
      cookie: admin, body: { username: 'spv1', name: 'Supervisor Uji', role: 'supervisor', password: 'spv123456' }
    });
    const teknisi = await login();
    const supervisor = await login('spv1', 'spv123456');
    for (const cookie of [teknisi, supervisor]) {
      assert.equal((await call('GET', '/api/users', { cookie })).status, 403);
      assert.equal((await call('POST', '/api/users', {
        cookie, body: { username: 'jahat1', name: 'X', role: 'admin', password: 'rahasia123' }
      })).status, 403);
      assert.equal((await call('POST', '/api/users/1/password', { cookie, body: { new_password: 'rahasia123' } })).status, 403);
    }
    assert.equal((await call('GET', '/api/users')).status, 401);
  });

  test('ganti password sendiri: password lama wajib benar; perangkat lain dikeluarkan', async () => {
    const admin = await login('admin', 'admin123');
    await call('POST', '/api/users', {
      cookie: admin, body: { username: 'teknisi2', name: 'Sari', role: 'teknisi', password: 'awal12345' }
    });

    const hp = await login('teknisi2', 'awal12345');      // perangkat 1
    const laptop = await login('teknisi2', 'awal12345');  // perangkat 2
    const change = (body) => call('POST', '/api/me/password', { cookie: hp, body });

    assert.equal((await change({ old_password: 'salah', new_password: 'baru12345' })).status, 400);
    assert.equal((await change({ old_password: 'awal12345', new_password: 'pendek' })).status, 400);
    assert.equal((await change({ old_password: 'awal12345', new_password: 'awal12345' })).status, 400);

    const ok = await change({ old_password: 'awal12345', new_password: 'baru12345' });
    assert.equal(ok.status, 200, JSON.stringify(ok.json));

    assert.equal((await call('GET', '/api/me', { cookie: hp })).status, 200, 'session yang dipakai tetap login');
    assert.equal((await call('GET', '/api/me', { cookie: laptop })).status, 401, 'perangkat lain dikeluarkan');

    assert.equal((await call('POST', '/api/login', { body: { username: 'teknisi2', password: 'awal12345' } })).status, 401);
    await login('teknisi2', 'baru12345');
  });

  test('admin reset password: user dikeluarkan dan login dengan password baru', async () => {
    const admin = await login('admin', 'admin123');
    const created = await call('POST', '/api/users', {
      cookie: admin, body: { username: 'teknisi3', name: 'Andi', role: 'teknisi', password: 'awal12345' }
    });
    const t3 = await login('teknisi3', 'awal12345');

    assert.equal((await call('POST', `/api/users/${created.json.id}/password`, {
      cookie: admin, body: { new_password: 'pendek' }
    })).status, 400);
    assert.equal((await call('POST', '/api/users/999999/password', {
      cookie: admin, body: { new_password: 'reset12345' }
    })).status, 404);

    const reset = await call('POST', `/api/users/${created.json.id}/password`, {
      cookie: admin, body: { new_password: 'reset12345' }
    });
    assert.equal(reset.status, 200);
    assert.equal((await call('GET', '/api/me', { cookie: t3 })).status, 401);
    await login('teknisi3', 'reset12345');
    assert.equal((await call('GET', '/api/me', { cookie: admin })).status, 200, 'admin tetap login');
  });

});


describe('lokasi dari serial number', () => {

  test('lookup: SN terdaftar, tanpa awalan, dobel, tidak terdaftar, dan perlu login', async () => {
    const cookie = await login();
    const get = async (sn) => (await call('GET', `/api/locations/lookup?serial=${encodeURIComponent(sn)}`, { cookie })).json;

    const one = { sn: '9450889571', atm_id: '1000432', location: 'Alfamart Ciampea - Bogor' };
    assert.deepEqual(await get('94 - 5088.9571'), { match: 'exact', candidates: [one], atm_id: '1000432', location: one.location });
    assert.equal((await get('50889571')).location, one.location);

    const dup = await get('44905617');
    assert.equal(dup.location, null);
    assert.equal(dup.candidates.length, 2);

    assert.equal((await get('99999999')).match, null);
    assert.equal((await call('GET', '/api/locations/lookup?serial=50889571')).status, 401);
  });

  test('ATM ID & lokasi kosong diisi dari SN; isian manual tidak ditimpa; SN dobel tidak diisi', async () => {
    const cookie = await login();
    const base = { model: '56XX', raw_log: 'NAME: DISK-DRIVES\nM-STATUS 05' };
    const create = (body) => call('POST', '/api/cases', { cookie, body: { ...base, ...body } });
    const read = async (res) => (await call('GET', `/api/cases/${res.json.id}`, { cookie })).json;

    const auto = await create({ serial: '94-50889571', atm_id: '', location: '' });
    assert.equal(auto.status, 200, JSON.stringify(auto.json));
    const a = await read(auto);
    assert.equal(a.atm_id, '1000432');
    assert.equal(a.location, 'Alfamart Ciampea - Bogor');

    const manual = await create({ serial: '94-50889571', atm_id: 'X-1', location: 'Gudang' });
    const m = await read(manual);
    assert.equal(m.atm_id, 'X-1');
    assert.equal(m.location, 'Gudang');

    assert.equal((await create({ serial: '44905617', atm_id: 'X-1', location: '' })).status, 400);
    assert.equal((await create({ serial: '99999999', atm_id: 'X-1', location: '' })).status, 400);
  });

});


describe('ekstraksi (LLM few-shot)', () => {

  const HEADER = 'Start Sequence Number,End Sequence Number,Count,Start Time,End Time,Service Name,Device Name,T-Code,S-Data (Hex),M-Status,M-Data (Hex),Rc-Data (Hex),';
  const L_MCRW = '0000000821,0000000821,0001,27/Jul/2026 14:33:47:886,27/Jul/2026 14:33:47:886,MCRW,MCRW-01-USBMotorised,0,01 ,4,03 24 00 89 ,00 ,';
  const L_RPNT = '0000000233,0000000234,0002,24/Jun/2026 14:41:28:702,24/Jun/2026 14:50:23:408,RECEIPT_UPRINTER,RPNT-01-UsbThermal,1,04 ,8,30 00 00 00 ,00 ,';
  const DEVLOG = ['V2.0,', 'DEVLOG,', 'Serial Number,,,51151048,', HEADER, L_MCRW, L_RPNT].join('\n');

  test('hasil ekstraksi + normalisasi + pratinjau lookup per baris; belum mendiagnosis', async () => {
    fake.extract = { entries: [
      { device: 'MCRW-01-USBMotorised', m_status: '4', t_code: '0', m_data: '03 24 00 89', waktu: '27/Jul/2026 14:33:47:886' },
      { device: 'RPNT-01-UsbThermal', m_status: '8', t_code: '1', m_data: '30 00 00 00', waktu: '24/Jun/2026 14:41:28:702' }
    ] };
    const cookie = await login();
    const id = await newCase(cookie, DEVLOG);
    const { status, json } = await extract(cookie, id);

    assert.equal(status, 200, JSON.stringify(json));
    assert.equal(json.devlog, true);
    assert.equal(json.entries.length, 2);

    const [mcrw, rpnt] = json.entries;
    assert.equal(mcrw.device, 'MCRW-01-USBMotorised', 'nilai mentah dari model tetap ditampilkan');
    assert.deepEqual(mcrw.normalized, { device: 'MCR/MCRW/CIM 86/SCRW', device_status: 'MAPPED', m_status: '04' });
    assert.equal(mcrw.lookup.status, 'FOUND');
    assert.ok(mcrw.lookup.entry_id);
    assert.equal(rpnt.lookup.status, 'DEVICE_UNMAPPED');
    assert.match(rpnt.lookup.message, /belum dipetakan/);

    // permintaan ke Ollama: JSON schema, temperature 0, num_ctx 4096, tanpa bagian kepala
    assert.equal(fake.requests.length, 1);
    const req = fake.requests[0];
    assert.equal(typeof req.format, 'object');
    assert.deepEqual(req.options, { temperature: 0, num_ctx: 4096 });
    assert.ok(!req.messages.at(-1).content.includes('Serial Number,,,51151048'));

    // belum ada diagnosis
    const c = await call('GET', `/api/cases/${id}`, { cookie });
    assert.equal(c.json.status, 'OPEN');
    assert.equal(c.json.analysis, null);
  });

  test('m_status tidak valid -> diulang sekali, lalu ditandai untuk dikoreksi teknisi', async () => {
    fake.extract = { entries: [{ device: 'MCRW-01-USBMotorised', m_status: 'xx', t_code: '0', m_data: '', waktu: '' }] };
    const cookie = await login();
    const id = await newCase(cookie, [HEADER, L_MCRW].join('\n'));
    const { json } = await extract(cookie, id);

    assert.equal(fake.requests.length, 2);
    assert.equal(json.retried, 1);
    assert.deepEqual(json.entries[0].needs_review, ['m_status']);
    assert.equal(json.entries[0].lookup.status, 'INVALID');
  });

  test('jawaban model bukan JSON -> tidak crash; baris ditandai untuk dikoreksi', async () => {
    const cookie = await login();
    const id = await newCase(cookie, [HEADER, L_MCRW].join('\n'));
    fake.raw = 'bukan json';
    const { status, json } = await extract(cookie, id);

    assert.equal(status, 200);
    assert.deepEqual(json.entries[0].needs_review, ['m_status', 'device']);
  });

});


describe('analisis', () => {

  const kb = createMemoryKb();

  test('tanpa konfirmasi ekstraksi -> 400, model tidak dipanggil', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const res = await analyze(cookie, id, null);

    assert.equal(res.status, 400);
    assert.match(res.json.error, /Konfirmasi hasil ekstraksi/);
    assert.equal(fake.requests.length, 0);
  });

  test('konteks [S1] berasal dari entri find_kb_entry(device, m_status)', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nSEVERITY 01 M-STATUS 05');
    await analyze(cookie, id);

    const entry = await kb.find('CURRENCY DISPENSER', '04');
    const [system, user] = fake.lastRequest.messages;
    assert.equal(system.role, 'system');
    assert.match(system.content, /asisten diagnostik ATM/);
    assert.ok(user.content.includes(`[S1] ID: ${entry.id}`));
    assert.ok(user.content.includes(entry.description));
    assert.match(user.content, /M-Status: 04/);
    assert.equal(fake.lastRequest.options.temperature, 0.1);
  });

  test('perangkat belum dipetakan -> "belum dipetakan", LLM tidak dipanggil', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const res = await analyze(cookie, id, { device: 'RPNT-01-UsbThermal', m_status: '8' });

    assert.equal(res.status, 422);
    assert.equal(res.json.error, "Informasi belum memadai. Perangkat 'RPNT-01-UsbThermal' belum dipetakan ke knowledge base.");
    assert.equal(res.json.lookup.status, 'DEVICE_UNMAPPED');
    assert.equal(fake.requests.length, 0);
  });

  test('kode tidak ada di knowledge base -> pesan berbeda, LLM tidak dipanggil', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const res = await analyze(cookie, id, { device: 'MCRW-MCRW-01-USBMotorised', m_status: '42' });

    assert.equal(res.status, 422);
    assert.equal(res.json.error, 'Informasi belum memadai. Kode M-Status 42 untuk MCR/MCRW/CIM 86/SCRW belum ada di knowledge base.');
    assert.equal(fake.requests.length, 0);

    const c = await call('GET', `/api/cases/${id}`, { cookie });
    assert.equal(c.json.status, 'OPEN', 'case tidak berubah');
  });

  test('teknisi boleh mengoreksi device ke nama baku knowledge base', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const { status, json } = await analyze(cookie, id, { device: 'DISK-DRIVES', m_status: '5' });

    assert.equal(status, 200, JSON.stringify(json));
    assert.equal(json.analysis.ekstraksi.device_kb, 'DISK DRIVES');
    assert.equal(json.analysis.ekstraksi.m_status, '05');
  });

  test('jawaban model disimpan; sumber [S1] dan hasil ekstraksi ikut tersimpan', async () => {
    fake.reply = modelSays({ arti: 'Arti dari model.' });
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const { json } = await analyze(cookie, id);

    const entry = await kb.find('CURRENCY DISPENSER', '04');
    assert.equal(json.status, 'ANALYZED');
    assert.equal(json.analysis.arti, 'Arti dari model.');
    assert.deepEqual(json.sources.map((s) => [s.id, s.label]), [[entry.id, 'S1']]);
    assert.ok(json.sources.every((s) => s.title));
    assert.equal(json.analysis.ekstraksi.device, 'CASH-01-UsbDispenser');
    assert.equal(json.analysis.ekstraksi.device_kb, 'CURRENCY DISPENSER');
    assert.equal(json.analysis.ekstraksi.m_status, '04');
  });

  test('referensi karangan model dibuang; hanya ID entri [S1]', async () => {
    fake.reply = modelSays({ referensi: ['FAKE-99', 'SOURCE 1'] });
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const { json } = await analyze(cookie, id);

    assert.deepEqual(json.analysis.referensi, [(await kb.find('CURRENCY DISPENSER', '04')).id]);
  });

  test('kode cocok persis: keputusan eskalasi model dihormati', async () => {
    fake.reply = modelSays({ eskalasi: false });
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: DISK-DRIVES\nM-STATUS 05');
    const { json } = await analyze(cookie, id);

    assert.equal(json.analysis.eskalasi, false);
  });

  test('riwayat case serupa: case yang baru ditutup langsung jadi referensi', async () => {
    const cookie = await login();
    const log = '05/Sep/2026 21:45:34:184,05/Sep/2026 21:45:34:184,CASH_HANDLER,CASH-01-UsbDispenser,1,00 07 00 00 00,3,77 77';

    const oldId = await newCase(cookie, log);
    await analyze(cookie, oldId);
    await call('POST', `/api/cases/${oldId}/close`, {
      cookie,
      body: { actual_cause: 'Pick module kotor', action: 'Bersihkan pick module', part: 'Roller', result: 'Resolved' }
    });

    const newId = await newCase(cookie, log.replace('05/Sep', '09/Sep'));
    const { json } = await call('GET', `/api/cases/${newId}`, { cookie });

    const hit = json.similar_cases.find((s) => s.id === oldId);
    assert.ok(hit, 'case lama harus muncul sebagai case serupa');
    assert.equal(hit.actual_cause, 'Pick module kotor');
    assert.equal(hit.action, 'Bersihkan pick module');
    assert.equal(hit.part, 'Roller');
    assert.equal(hit.result, 'Resolved');
    assert.ok(hit.reasons.length > 0);
    assert.ok(!('atm_id' in hit) && !('raw_log' in hit));

    // case itu sendiri tidak ikut di daftarnya
    const own = await call('GET', `/api/cases/${oldId}`, { cookie });
    assert.ok(!own.json.similar_cases.some((s) => s.id === oldId));
  });

  test('field daftar dari model dibersihkan menjadi teks', async () => {
    fake.reply = modelSays({ komponen: ['CURRENCY DISPENSER', 42, '  ', null].filter((x) => x !== null) });
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    const { json } = await analyze(cookie, id);

    assert.deepEqual(json.analysis.komponen, ['CURRENCY DISPENSER', '42']);
  });

  test('jawaban model yang bukan JSON menghasilkan error 500 yang jelas', async () => {
    fake.raw = 'maaf saya tidak bisa';
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: DISK-DRIVES\nM-STATUS 05');
    const res = await analyze(cookie, id);

    assert.equal(res.status, 500);
    assert.match(res.json.error, /Analisis gagal/);
  });

  test('dua analisis bersamaan pada case yang sama: yang kedua 409', async () => {
    fake.delayMs = 400;
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: DISK-DRIVES\nM-STATUS 05');

    const first = analyze(cookie, id);
    await new Promise((r) => setTimeout(r, 100));
    const second = await analyze(cookie, id);

    assert.equal(second.status, 409);
    assert.equal((await first).status, 200);

    // kunci dilepas setelah selesai
    fake.delayMs = 0;
    assert.equal((await analyze(cookie, id)).status, 200);
  });

  test('riwayat aktivitas: dibuat, analisis, analisis ulang (yang lama tetap ada), ditutup', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: DISK-DRIVES\nM-STATUS 05');

    fake.reply = modelSays({ error_terdeteksi: 'ANALISIS PERTAMA' });
    await analyze(cookie, id);
    fake.reply = modelSays({ error_terdeteksi: 'ANALISIS KEDUA' });
    await analyze(cookie, id);

    const closed = await call('POST', `/api/cases/${id}/close`, {
      cookie, body: { actual_cause: 'Drive rusak', action: 'Ganti HDD', result: 'Resolved' }
    });
    assert.equal(closed.status, 200);

    const h = closed.json.history;
    assert.deepEqual(h.map((e) => e.event), ['CREATED', 'ANALYZED', 'ANALYZED', 'CLOSED']);
    assert.equal(h[0].data.atm_id, 'TEST-01');
    assert.equal(h[0].user_name, 'Teknisi');
    assert.equal(h[1].data.analysis.error_terdeteksi, 'ANALISIS PERTAMA');
    assert.equal(h[1].data.reanalysis, false);
    assert.equal(h[2].data.analysis.error_terdeteksi, 'ANALISIS KEDUA');
    assert.equal(h[2].data.reanalysis, true);
    assert.equal(h[3].data.actual_cause, 'Drive rusak');
    assert.equal(h[3].data.result, 'Resolved');
  });

  test('case yang sudah ditutup tidak bisa dianalisis', async () => {
    const cookie = await login();
    const id = await newCase(cookie, 'NAME: DISK-DRIVES\nM-STATUS 05');
    await analyze(cookie, id);

    const closed = await call('POST', `/api/cases/${id}/close`, {
      cookie,
      body: { actual_cause: 'Drive rusak', action: 'Ganti drive', result: 'Resolved' }
    });
    assert.equal(closed.status, 200);
    assert.equal(closed.json.status, 'CLOSED');

    assert.equal((await analyze(cookie, id)).status, 400);
  });

  test('teknisi tidak bisa membuka case milik user lain', async () => {
    const adminCookie = await login('admin', 'admin123');
    const id = await newCase(adminCookie, 'NAME: DISK-DRIVES\nM-STATUS 05');

    const teknisiCookie = await login();
    assert.equal((await call('GET', `/api/cases/${id}`, { cookie: teknisiCookie })).status, 404);
    assert.equal((await analyze(teknisiCookie, id)).status, 404);
  });

  test('daftar riwayat teknisi hanya berisi case miliknya; admin melihat semua', async () => {
    const adminCookie = await login('admin', 'admin123');
    const teknisiCookie = await login();
    const adminCase = await newCase(adminCookie, 'NAME: DISK-DRIVES\nM-STATUS 05');
    const ownCase = await newCase(teknisiCookie, 'NAME: DISK-DRIVES\nM-STATUS 05');

    const mine = (await call('GET', '/api/cases', { cookie: teknisiCookie })).json;
    assert.ok(mine.some((c) => c.id === ownCase));
    assert.ok(!mine.some((c) => c.id === adminCase));
    assert.ok(mine.every((c) => c.technician_name === 'Teknisi'));

    const all = (await call('GET', '/api/cases', { cookie: adminCookie })).json;
    assert.ok(all.some((c) => c.id === ownCase) && all.some((c) => c.id === adminCase));
  });

});
