// Tes kontrak lapisan penyimpanan.
// Tes yang SAMA dijalankan untuk setiap adapter, sehingga SQLite dan
// Supabase dijamin berperilaku identik di mata server.js.
//
// - SQLite  : selalu dijalankan (file sementara).
// - Supabase: hanya jika SUPABASE_TEST_URL dan SUPABASE_TEST_SECRET_KEY diisi.
//             GUNAKAN PROJECT KHUSUS TES / Supabase lokal, bukan produksi:
//             tes membuat lalu menghapus data case & foto.

import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { createSqliteStore } from '../store/sqlite.js';
import { createSupabaseStore } from '../store/supabase.js';

// PNG 1x1 piksel
const PNG_B64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const PNG_DATA_URL = `data:image/png;base64,${PNG_B64}`;

const TEST_ATM = `TEST-STORE-${Date.now()}`;

const adapters = [
  {
    name: 'sqlite',
    skip: false,
    make() {
      const dir = mkdtempSync(path.join(tmpdir(), 'atm-store-'));
      const store = createSqliteStore({ file: path.join(dir, 'test.db') });
      store.cleanup = async () => { await store.close(); rmSync(dir, { recursive: true, force: true }); };
      return store;
    }
  },
  {
    name: 'supabase',
    skip: !(process.env.SUPABASE_TEST_URL && process.env.SUPABASE_TEST_SECRET_KEY)
      && 'set SUPABASE_TEST_URL & SUPABASE_TEST_SECRET_KEY untuk menjalankan',
    make() {
      const store = createSupabaseStore({
        url: process.env.SUPABASE_TEST_URL,
        key: process.env.SUPABASE_TEST_SECRET_KEY,
        bucket: process.env.SUPABASE_TEST_PHOTO_BUCKET || 'case-photos'
      });
      store.cleanup = async () => {
        const sb = store.raw;
        const { data } = await sb.from('cases').select('id, photos').like('atm_id', 'TEST-STORE-%');
        const paths = (data || []).flatMap((c) => c.photos || []);
        if (paths.length) await sb.storage.from(store.bucket).remove(paths);
        await sb.from('cases').delete().like('atm_id', 'TEST-STORE-%');
      };
      return store;
    }
  }
];


for (const adapter of adapters) {

  describe(`store: ${adapter.name}`, { skip: adapter.skip }, () => {

    let store;
    let admin;
    let teknisi;

    const newCase = (overrides = {}, photos = []) =>
      store.cases.create({
        user_id: teknisi.id, atm_id: TEST_ATM, model: '56XX', location: 'Lab',
        serial: 'SN-1', raw_log: 'NAME: DISK-DRIVES\nM-STATUS 05', ...overrides
      }, photos);

    before(async () => {
      store = adapter.make();
      await store.init();
      await store.init(); // harus aman dipanggil ulang
      admin = await store.users.findByUsername('admin');
      teknisi = await store.users.findByUsername('teknisi');
    });

    after(async () => {
      await store?.cleanup?.();
    });


    test('user default tersedia, username tak dikenal -> null', async () => {
      assert.equal(admin.role, 'admin');
      assert.equal(teknisi.role, 'teknisi');
      assert.equal(typeof admin.id, 'number');
      assert.equal(await store.users.findByUsername('tidak-ada'), null);
    });

    test('tambah user, cari berdasarkan id, username dobel ditolak', async () => {
      const username = `test-${Date.now()}`.slice(0, 30);
      const created = await store.users.create({ username, name: 'Teknisi Uji', role: 'teknisi', pass: 'x:y' });
      assert.equal(typeof created.id, 'number');
      assert.equal(created.username, username);
      assert.ok(!('pass' in created), 'hash password tidak boleh dikembalikan');

      const found = await store.users.findById(created.id);
      assert.equal(found.username, username);
      assert.equal(found.role, 'teknisi');
      assert.equal(await store.users.findById(999999999), null);

      await assert.rejects(
        store.users.create({ username, name: 'Lagi', role: 'teknisi', pass: 'x:y' }),
        (err) => err.code === 'DUPLICATE_USERNAME'
      );

      const all = await store.users.listAll();
      assert.ok(all.some((u) => u.id === created.id && typeof u.id === 'number'));

      if (adapter.name === 'supabase') await store.raw.from('users').delete().eq('id', created.id);
    });

    test('setPassword mengganti hash', async () => {
      const original = admin.pass;
      await store.users.setPassword(admin.id, 'abc:def');
      assert.equal((await store.users.findByUsername('admin')).pass, 'abc:def');
      await store.users.setPassword(admin.id, original); // kembalikan
      assert.equal((await store.users.findByUsername('admin')).pass, original);
    });

    test('create + get: nomor case & bentuk data seragam', async () => {
      const created = await newCase();
      assert.equal(typeof created.id, 'number');
      assert.match(created.case_no, /^CASE-\d{4}-\d{4}$/);
      assert.equal(created.status, 'OPEN');

      const c = await store.cases.get(created.id);
      assert.equal(c.id, created.id);
      assert.equal(c.user_id, teknisi.id);
      assert.equal(c.atm_id, TEST_ATM);
      assert.equal(c.serial, 'SN-1');
      assert.equal(c.status, 'OPEN');
      assert.equal(c.analysis, null);
      assert.deepEqual(c.sources, []);
      assert.deepEqual(c.photos, []);
      assert.ok(!Number.isNaN(new Date(String(c.created_at).replace(' ', 'T')).getTime()));
    });

    test('get id tidak ada -> null', async () => {
      assert.equal(await store.cases.get(999999999), null);
    });

    test('foto: tersimpan, bisa ditampilkan, dan isinya utuh untuk OCR', async () => {
      const { id } = await newCase({}, [PNG_DATA_URL]);
      const c = await store.cases.get(id);

      assert.equal(c.photos.length, 1);

      const urls = await store.cases.photoUrls(c);
      assert.equal(urls.length, 1);
      assert.match(urls[0], /^(data:image\/png;base64,|https?:\/\/)/);

      const [buffer] = await store.cases.photoBuffers(c);
      assert.deepEqual(buffer, Buffer.from(PNG_B64, 'base64'));
    });

    test('foto tidak valid ditolak tanpa meninggalkan case', async () => {
      const before = (await store.cases.list()).length;
      await assert.rejects(newCase({}, ['data:text/plain;base64,aGFsbw==']));
      assert.equal((await store.cases.list()).length, before);
    });

    test('list: nama teknisi, filter user, urutan terbaru dulu', async () => {
      const a = await newCase();
      const b = await newCase({ user_id: admin.id });

      const all = await store.cases.list();
      const ia = all.findIndex((r) => r.id === a.id);
      const ib = all.findIndex((r) => r.id === b.id);
      assert.ok(ib < ia, 'case terbaru harus di atas');
      assert.equal(all[ia].technician_name, 'Teknisi');
      assert.equal(all[ib].technician_name, 'Administrator');

      const mine = await store.cases.list({ userId: teknisi.id });
      assert.ok(mine.some((r) => r.id === a.id));
      assert.ok(!mine.some((r) => r.id === b.id));

      for (const key of ['id', 'case_no', 'atm_id', 'status', 'analysis', 'created_at', 'closed_at', 'technician_name']) {
        assert.ok(key in all[ia], `kolom ${key} hilang`);
      }
    });

    test('alur penuh: OCR -> analisis -> tutup', async () => {
      const { id } = await newCase({ raw_log: '' });

      await store.cases.setRawLog(id, 'NAME: DISK-DRIVES\nM-STATUS 05');
      assert.equal((await store.cases.get(id)).raw_log, 'NAME: DISK-DRIVES\nM-STATUS 05');

      const analysis = { error_terdeteksi: 'DISK DRIVES M-STATUS 05', arti: '[DSK-05] Seek error.', eskalasi: true, referensi: ['DSK-05'] };
      const sources = [{ id: 'DSK-05', title: 'DISK DRIVES - M-STATUS 05', score: 100 }];
      await store.cases.saveAnalysis(id, analysis, sources);

      let c = await store.cases.get(id);
      assert.equal(c.status, 'ANALYZED');
      assert.deepEqual(c.analysis, analysis);
      assert.deepEqual(c.sources, sources);

      const listed = (await store.cases.list()).find((r) => r.id === id);
      assert.deepEqual(listed.analysis, analysis, 'analysis di daftar harus berupa objek');

      await store.cases.close(id, {
        actual_cause: 'Drive rusak', component: 'HDD', action: 'Ganti', part: 'HDD-1', notes: '', result: 'Resolved'
      });

      c = await store.cases.get(id);
      assert.equal(c.status, 'CLOSED');
      assert.equal(c.result, 'Resolved');
      assert.equal(c.actual_cause, 'Drive rusak');
      assert.ok(c.closed_at);

      const closedList = await store.cases.listClosed();
      const row = closedList.find((r) => r.id === id);
      assert.ok(row, 'case tertutup harus muncul di listClosed');
      assert.equal(row.actual_cause, 'Drive rusak');
      assert.equal(row.raw_log, 'NAME: DISK-DRIVES\nM-STATUS 05');
      assert.ok(closedList.every((r) => typeof r.id === 'number'));
    });

    test('riwayat: tersimpan berurutan, dengan nama user dan data JSON utuh', async () => {
      assert.equal(store.history.ready, true, 'tabel case_history harus tersedia');
      const { id } = await newCase();

      await store.history.add({ case_id: id, event: 'CREATED', user_id: teknisi.id, data: { atm_id: TEST_ATM } });
      const analysis = { error_terdeteksi: 'X', referensi: ['DB-011'] };
      await store.history.add({ case_id: id, event: 'ANALYZED', user_id: teknisi.id, data: { analysis } });
      await store.history.add({ case_id: id, event: 'ANALYZED', user_id: admin.id, data: { analysis: { error_terdeteksi: 'Y' }, reanalysis: true } });

      const list = await store.history.list(id);
      assert.deepEqual(list.map((h) => h.event), ['CREATED', 'ANALYZED', 'ANALYZED']);
      assert.equal(list[0].case_id, id);
      assert.equal(list[0].user_name, 'Teknisi');
      assert.equal(list[2].user_name, 'Administrator');
      assert.deepEqual(list[1].data.analysis, analysis);
      assert.equal(list[2].data.reanalysis, true);
      assert.ok(list.every((h) => typeof h.id === 'number' && h.created_at));

      assert.deepEqual(await store.history.list(999999999), []);
      await assert.rejects(store.history.add({ case_id: id, event: 'HACKED' }));
    });

    test('listClosed hanya berisi case berstatus CLOSED', async () => {
      const { id } = await newCase();
      assert.ok(!(await store.cases.listClosed()).some((r) => r.id === id));
    });

  });

}
