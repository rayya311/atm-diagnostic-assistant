// Tes ekstraksi LLM (model diganti fungsi palsu, Ollama tidak dipanggil).

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
  extractEntries, selectEntryLines, validateBatch, buildExtractionMessages,
  EXTRACT_SCHEMA, OLLAMA_OPTIONS, FEW_SHOT
} from '../lib/extract.js';

const HEADER = 'Start Sequence Number,End Sequence Number,Count,Start Time,End Time,Service Name,Device Name,T-Code,S-Data (Hex),M-Status,M-Data (Hex),Rc-Data (Hex),';
const L1 = '0000000821,0000000821,0001,27/Jul/2026 14:33:47:886,27/Jul/2026 14:33:47:886,MCRW,MCRW-01-USBMotorised,0,01 ,4,03 24 00 89 ,00 ,';
const L2 = '0000000805,0000000808,0004,27/Jul/2026 14:19:38:974,27/Jul/2026 14:28:40:639,MCRW,MCRW-01-USBMotorised,15,04 ,42,,,';
const DEVLOG = ['V2.0,', 'DEVLOG,', 'Serial Number,,,51151048,', 'Computer Name,,,NCR-TEST,', HEADER, L1, L2, ''].join('\r\n');

const E1 = { device: 'MCRW-01-USBMotorised', m_status: '4', t_code: '0', m_data: '03 24 00 89', waktu: '27/Jul/2026 14:33:47:886' };
const E2 = { device: 'MCRW-01-USBMotorised', m_status: '42', t_code: '15', m_data: '', waktu: '27/Jul/2026 14:19:38:974' };

/** Model palsu: mengembalikan jawaban berurutan, mencatat setiap permintaan. */
function fakeChat(...replies) {
  const calls = [];
  const chat = async (messages, opts) => {
    calls.push({ messages, opts });
    const r = replies[Math.min(calls.length - 1, replies.length - 1)];
    return typeof r === 'string' ? r : JSON.stringify(r);
  };
  return { chat, calls };
}

describe('pemilihan baris', () => {

  test('DEVLOG: bagian kepala dilewati, hanya baris entri yang dikirim', () => {
    const s = selectEntryLines(DEVLOG);
    assert.equal(s.devlog, true);
    assert.equal(s.header, HEADER);
    assert.deepEqual(s.lines, [L1, L2]);
    assert.equal(s.total, 2);
  });

  test('dibatasi maxEntries (baris teratas = kejadian terbaru)', () => {
    const s = selectEntryLines(DEVLOG, 1);
    assert.deepEqual(s.lines, [L1]);
    assert.equal(s.total, 2);
  });

  test('teks tanpa header kolom dikirim utuh sebagai satu blok', () => {
    const s = selectEntryLines('NAME: CURRENCY-DISPENSER\nM-STATUS 05');
    assert.equal(s.devlog, false);
    assert.deepEqual(s.lines, ['NAME: CURRENCY-DISPENSER\nM-STATUS 05']);
  });

});

describe('permintaan ke Ollama', () => {

  test('few-shot dari baris DEVLOG asli, temperature 0, num_ctx 4096, format JSON schema', async () => {
    const { chat, calls } = fakeChat({ entries: [E1, E2] });
    await extractEntries(DEVLOG, chat);

    const { messages, opts } = calls[0];
    assert.deepEqual(opts.options, { temperature: 0, num_ctx: 4096 });
    assert.deepEqual(opts.format, EXTRACT_SCHEMA);
    assert.equal(OLLAMA_OPTIONS.temperature, 0);
    assert.equal(messages[0].role, 'system');
    assert.ok(FEW_SHOT.reduce((n, s) => n + s.lines.length, 0) >= 3, 'minimal 3 contoh');
    assert.equal(messages.length, 1 + FEW_SHOT.length * 2 + 1);

    const last = messages.at(-1).content;
    assert.match(last, /Kolom: Start Sequence Number/);
    assert.ok(last.includes(L1) && last.includes(L2));
    assert.ok(!last.includes('Serial Number,,,51151048'), 'bagian kepala tidak dikirim');
  });

  test('contoh few-shot mencakup kasus sulit: M-Status satu digit, M-Data kosong, Device Name berbeda', () => {
    const all = FEW_SHOT.flatMap((s) => s.entries);
    assert.ok(all.some((e) => /^\d$/.test(e.m_status)));
    assert.ok(all.some((e) => e.m_data === ''));
    assert.ok(new Set(all.map((e) => e.device)).size >= 3);
    // setiap jawaban contoh benar-benar tertulis di baris contohnya
    for (const s of FEW_SHOT) s.entries.forEach((e, i) => assert.ok(s.lines[i].includes(e.device)));
  });

  test('baris dibagi per batch', async () => {
    const lines = Array.from({ length: 7 }, (_, i) => L1.replace('0000000821', String(900 + i).padStart(10, '0')));
    const log = [HEADER, ...lines].join('\n');
    const { chat, calls } = fakeChat(
      { entries: Array(5).fill(E1) },
      { entries: Array(2).fill(E1) }
    );
    const r = await extractEntries(log, chat, { maxEntries: 10, batchSize: 5 });
    assert.equal(calls.length, 2);
    assert.equal(r.entries.length, 7);
    assert.equal(r.retried, 0);
  });

  test('buildExtractionMessages tidak menyertakan teks di luar baris yang dipilih', () => {
    const msgs = buildExtractionMessages(HEADER, [L1]);
    assert.ok(!msgs.at(-1).content.includes(L2));
  });

});

describe('validasi JSON ekstraksi', () => {

  test('nilai disalin; m_status tetap apa adanya (normalisasi di tahap berikutnya)', async () => {
    const { chat } = fakeChat({ entries: [E1, E2] });
    const r = await extractEntries(DEVLOG, chat);
    assert.equal(r.entries.length, 2);
    assert.equal(r.entries[0].m_status, '4');
    assert.equal(r.entries[1].m_data, '');
    assert.deepEqual(r.entries.map((e) => e.needs_review), [[], []]);
    assert.equal(r.entries[0].line, L1);
  });

  test('m_status bukan angka -> ulangi sekali; berhasil pada percobaan kedua', async () => {
    const { chat, calls } = fakeChat({ entries: [{ ...E1, m_status: 'ERR' }, E2] }, { entries: [E1, E2] });
    const r = await extractEntries(DEVLOG, chat);
    assert.equal(calls.length, 2);
    assert.equal(r.retried, 1);
    assert.deepEqual(r.entries[0].needs_review, []);
  });

  test('tetap gagal setelah diulang -> field ditandai untuk dikoreksi teknisi', async () => {
    const { chat, calls } = fakeChat({ entries: [{ ...E1, m_status: 'abc' }, E2] });
    const r = await extractEntries(DEVLOG, chat);
    assert.equal(calls.length, 2, 'hanya diulang satu kali');
    assert.deepEqual(r.entries[0].needs_review, ['m_status']);
    assert.deepEqual(r.entries[1].needs_review, []);
  });

  test('device yang tidak tertulis di baris log ditandai', () => {
    const v = validateBatch({ entries: [{ ...E1, device: 'CURRENCY DISPENSER' }] }, [L1]);
    assert.equal(v.ok, false);
    assert.deepEqual(v.entries[0].needs_review, ['device']);
  });

  test('jumlah entri kurang -> diulang; baris tanpa jawaban ditandai', async () => {
    const { chat, calls } = fakeChat({ entries: [E1] });
    const r = await extractEntries(DEVLOG, chat);
    assert.equal(calls.length, 2);
    assert.equal(r.entries.length, 2);
    assert.deepEqual(r.entries[1].needs_review, ['m_status', 'device']);
  });

  test('jawaban bukan JSON -> diulang, lalu ditandai (tidak crash)', async () => {
    const { chat } = fakeChat('maaf saya tidak bisa');
    const r = await extractEntries(DEVLOG, chat);
    assert.equal(r.entries.length, 2);
    assert.ok(r.entries.every((e) => e.needs_review.includes('m_status')));
  });

  test('Ollama tidak tersedia -> error diteruskan', async () => {
    const chat = async () => { throw new Error('Ollama 404: model not found'); };
    await assert.rejects(extractEntries(DEVLOG, chat), /Ollama 404/);
  });

});
