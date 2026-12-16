// Tes pencarian "Riwayat Case Serupa".
// Jalankan: npm test

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { findSimilarCases, fingerprint } from '../similar.js';

const closed = (id, raw_log, extra = {}) => ({
  id, case_no: `CASE-${id}`, model: '56XX', raw_log, result: 'Resolved',
  actual_cause: `penyebab ${id}`, action: `tindakan ${id}`, component: '', part: '',
  closed_at: `2026-11-${String(id).padStart(2, '0')}T00:00:00Z`, ...extra
});

const ids = (list) => list.map((s) => s.case_no);

const CSV_A = '05/Sep/2026 21:45:34:184,05/Sep/2026 21:45:34:184,CASH_HANDLER,CASH-01-UsbDispenser,1,00 01 00 00 00,3,01 10 03 00 00 00 00 20 20 20,00 0b 00';
const CSV_A_OTHER_TIME = '0000005397,0000005397,0001,07/Sep/2026 08:00:00:000,07/Sep/2026 08:00:00:000,CASH_HANDLER,CASH-01-UsbDispenser,1,00 01 00 00 00,3,01 10 03 00 00 00 00 20 20 20,00 0b 00';
const CSV_NORMAL = '05/Sep/2026 21:45:34:184,05/Sep/2026 21:45:34:184,CASH_HANDLER,CASH-01-UsbDispenser,0,00 00 00 00 00';
const CSV_OTHER_ERR = '05/Sep/2026 21:45:34:184,05/Sep/2026 21:45:34:184,CASH_HANDLER,CASH-01-UsbDispenser,1,00 02 00 00 00,3,01 99 03';

describe('fingerprint', () => {

  test('mengambil kunci M-STATUS dari log 56XX', () => {
    assert.deepEqual([...fingerprint('NAME: CURRENCY-DISPENSER\nM-STATUS 12').keys], ['CURRENCY DISPENSER M-STATUS 12']);
  });

  test('record CSV: timestamp diabaikan, record status 0 (normal) diabaikan', () => {
    assert.deepEqual([...fingerprint(CSV_A).records.keys()], [...fingerprint(CSV_A_OTHER_TIME).records.keys()]);
    assert.equal(fingerprint(CSV_NORMAL).records.size, 0);
  });

  test('pesan error teks dinormalkan, baris judul tidak dihitung', () => {
    const fp = fingerprint('2026-09-28 10:15:27 ERROR EPP-001 EPP device initialization failed\nDate/Time Error Logged 12/03\nSeverity: Error');
    assert.equal(fp.messages.size, 1);
    assert.match([...fp.messages][0], /^error epp # epp device initialization failed$/);
  });

});

describe('findSimilarCases', () => {

  test('kode M-STATUS sama -> cocok (skor 100)', () => {
    const [hit] = findSimilarCases(
      { id: 1, model: '56XX', raw_log: 'NAME: CURRENCY-DISPENSER\nM-STATUS 12' },
      [closed(2, 'NAME: CURRENCY DISPENSER\nSEVERITY 01 M-STATUS 12')]
    );
    assert.equal(hit.case_no, 'CASE-2');
    assert.equal(hit.score, 100);
    assert.match(hit.reasons[0], /CURRENCY DISPENSER M-STATUS 12/);
    assert.equal(hit.actual_cause, 'penyebab 2');
  });

  test('kode M-STATUS berbeda -> TIDAK cocok walau teks log mirip', () => {
    const header = 'HARDWARE MODULE ERROR LOG\nDate/Time Error Logged 12/03\nSeverity: Error\n';
    const list = findSimilarCases(
      { id: 1, raw_log: header + 'NAME: CURRENCY-DISPENSER\nM-STATUS 05' },
      [closed(2, header + 'NAME: CURRENCY-DISPENSER\nM-STATUS 12')]
    );
    assert.deepEqual(list, []);
  });

  test('record error perangkat CSV identik -> cocok, timestamp berbeda tidak masalah', () => {
    const [hit] = findSimilarCases({ id: 1, raw_log: CSV_A }, [closed(2, CSV_A_OTHER_TIME)]);
    assert.equal(hit.case_no, 'CASE-2');
    assert.match(hit.reasons[0], /CASH-01-UsbDispenser/);
  });

  test('perangkat sama tetapi status error berbeda -> tidak cocok', () => {
    assert.deepEqual(findSimilarCases({ id: 1, raw_log: CSV_A }, [closed(2, CSV_OTHER_ERR)]), []);
  });

  test('hanya record normal (status 0) yang sama -> tidak cocok', () => {
    assert.deepEqual(findSimilarCases({ id: 1, raw_log: CSV_NORMAL }, [closed(2, CSV_NORMAL)]), []);
  });

  test('pesan error teks mirip -> cocok', () => {
    const log = (t) => `${t} ERROR EPP-001 EPP device initialization failed`;
    const [hit] = findSimilarCases(
      { id: 1, raw_log: log('2026-11-01 08:00:00') },
      [closed(2, log('2026-09-28 10:15:27'))]
    );
    assert.equal(hit.case_no, 'CASE-2');
    assert.match(hit.reasons[0], /Pesan error mirip/);
  });

  test('case itu sendiri tidak ikut, urutan: skor lalu Resolved lalu terbaru, maks 3', () => {
    const current = { id: 1, raw_log: CSV_A };
    const list = findSimilarCases(current, [
      closed(1, CSV_A),                                   // dirinya sendiri
      closed(2, CSV_A, { result: 'Unresolved' }),
      closed(3, CSV_A),
      closed(4, CSV_A),
      closed(5, CSV_A, { result: 'Escalated' }),
      closed(6, 'tidak ada hubungannya')
    ]);
    assert.deepEqual(ids(list), ['CASE-4', 'CASE-3', 'CASE-5']);
  });

  test('tidak membocorkan lokasi / ATM ID case lain', () => {
    const [hit] = findSimilarCases({ id: 1, raw_log: CSV_A }, [closed(2, CSV_A, { atm_id: 'ATM-RAHASIA', location: 'Cabang X' })]);
    assert.ok(!('atm_id' in hit) && !('location' in hit) && !('raw_log' in hit));
  });

});
