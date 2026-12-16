// Tes master lokasi: Serial Number -> ATM ID + Lokasi.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { normalizeSerial, parseLocationCsv, findLocation, createLocationLookup } from '../locations.js';

// Potongan format asli sheet "Data Master" (Save As CSV dari Excel).
const EXCEL_CSV = [
  'ID ATM,SN ATM,Longlat,NAMA LOKASI BARU ,ALAMAT,City',
  '1000420,94-44905617 ,"-6.44, 106.63",indomaret prada samlawi(GPS-,jl. Prada samlawi,Bogor',
  '1000401,94 - 4490.5617,"-6.2, 106.9",Alfamart Nagasari,Jl. X,Bekasi',
  '1000432,94-50889571,"-6.54, 106.69",Alfamart Ciampea,Jl. Y,Bogor',
  '1000601,83 4515.4129,,"Indomaret Sindanglaya (GPS -7.206590, 107.946204)",Jl. Z,Garut',
  '1000999,,,Tanpa SN,Jl. W,Depok'
].join('\n');

describe('normalizeSerial', () => {
  test('hanya huruf & angka, huruf besar', () => {
    assert.equal(normalizeSerial(' 94 - 4490.5617 '), '9444905617');
    assert.equal(normalizeSerial('94 - 4490,5617'), '9444905617');
    assert.equal(normalizeSerial('83ab123456'), '83AB123456');
    assert.equal(normalizeSerial(null), '');
  });
});

describe('parseLocationCsv', () => {
  test('judul kolom Excel dikenali; lokasi = nama + kota; koordinat GPS dibuang', () => {
    const { records } = parseLocationCsv(EXCEL_CSV);
    assert.equal(records.size, 3); // baris tanpa SN dilewati
    assert.deepEqual(records.get('9450889571'), [{ sn: '9450889571', atm_id: '1000432', location: 'Alfamart Ciampea - Bogor' }]);
    assert.equal(records.get('8345154129')[0].location, 'Indomaret Sindanglaya - Garut');
    assert.equal(records.get('9444905617')[0].location, 'indomaret prada samlawi - Bogor');
  });

  test('format sederhana sn,atm_id,lokasi; komentar, BOM, titik koma', () => {
    const { records, warnings } = parseLocationCsv('﻿# komentar\nsn;atm_id;lokasi\n44905617;ATM-1;Cabang A\n');
    assert.deepEqual(records.get('44905617'), [{ sn: '44905617', atm_id: 'ATM-1', location: 'Cabang A' }]);
    assert.deepEqual(warnings, []);
  });

  test('SN dobel di ATM berbeda disimpan sebagai kandidat + peringatan; baris kembar persis digabung', () => {
    const { records, warnings } = parseLocationCsv('sn,atm_id,lokasi\n111,A,X\n111,A,X\n111,B,Y');
    assert.equal(records.get('111').length, 2);
    assert.match(warnings.join(), /1 SN tercatat di lebih dari satu ATM/);
  });

  test('judul tanpa kolom SN/lokasi -> peringatan, data kosong', () => {
    const { records, warnings } = parseLocationCsv('a,b\n1,2');
    assert.equal(records.size, 0);
    assert.equal(warnings.length, 1);
  });
});

describe('findLocation', () => {
  const data = parseLocationCsv(EXCEL_CSV);

  test('SN lengkap, format apa pun', () => {
    for (const sn of ['94-50889571', '9450889571', '94 5088.9571', '94 - 5088,9571']) {
      const r = findLocation(data, sn);
      assert.equal(r.match, 'exact', sn);
      assert.equal(r.atm_id, '1000432');
      assert.equal(r.location, 'Alfamart Ciampea - Bogor');
    }
  });

  test('tanpa awalan 2 digit tetap cocok', () => {
    const r = findLocation(data, '50889571');
    assert.equal(r.match, 'suffix');
    assert.equal(r.location, 'Alfamart Ciampea - Bogor');
  });

  test('SN dobel: tidak diisi otomatis, kandidat dikembalikan', () => {
    const r = findLocation(data, '44905617');
    assert.equal(r.location, null);
    assert.equal(r.atm_id, null);
    assert.deepEqual(r.candidates.map((c) => c.atm_id), ['1000420', '1000401']);
  });

  test('tidak terdaftar / terlalu pendek / kosong -> tanpa hasil', () => {
    assert.equal(findLocation(data, '99999999').match, null);
    assert.equal(findLocation(data, '9571').match, null); // potongan pendek tidak dicocokkan
    assert.equal(findLocation(data, '').match, null);
  });
});

describe('createLocationLookup', () => {
  test('file tidak ada -> tidak error, lokasi null', () => {
    const l = createLocationLookup(path.join(tmpdir(), 'tidak-ada-xyz.csv'));
    assert.equal(l.lookup('94-50889571').location, null);
  });

  test('file diubah -> dibaca ulang tanpa restart', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'lokasi-'));
    const file = path.join(dir, 'l.csv');
    try {
      writeFileSync(file, 'sn,lokasi\n44905617,Bandung');
      const l = createLocationLookup(file);
      assert.equal(l.lookup('44905617').location, 'Bandung');

      writeFileSync(file, 'sn,lokasi\n44905617,Bogor');
      const later = new Date(Date.now() + 5000);
      utimesSync(file, later, later);
      assert.equal(l.lookup('44905617').location, 'Bogor');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
