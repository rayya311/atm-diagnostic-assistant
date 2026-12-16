// Tes normalisasi hasil ekstraksi + lookup knowledge base (find_kb_entry versi memori).

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { normalizeDevice, normalizeMStatus } from '../lib/normalize.js';
import { createMemoryKb, lookupKb, LOOKUP } from '../lib/kb.js';
import { DEVICE_MAP } from '../data/device-map.js';

describe('normalizeDevice', () => {

  test('MCRW-MCRW-01-USBMotorised -> MCR/MCRW/CIM 86/SCRW', () => {
    const r = normalizeDevice('MCRW-MCRW-01-USBMotorised');
    assert.equal(r.device, 'MCR/MCRW/CIM 86/SCRW');
    assert.equal(r.status, 'MAPPED');
    assert.equal(r.code, 'MCRW');
  });

  test('CASH-01-USBDISPENSER -> CURRENCY DISPENSER', () => {
    const r = normalizeDevice('CASH-01-USBDISPENSER');
    assert.equal(r.device, 'CURRENCY DISPENSER');
    assert.equal(r.status, 'MAPPED');
  });

  test('nama yang sudah baku di knowledge base dipakai langsung', () => {
    assert.deepEqual(
      [normalizeDevice('CURRENCY-DISPENSER').device, normalizeDevice('disk drives').status],
      ['CURRENCY DISPENSER', 'KB']
    );
  });

  test('kode TODO dan kode tak dikenal tidak dipetakan (tidak menebak)', () => {
    for (const name of ['RPNT-01-UsbThermal', 'KEYB-01-USBEPP2', 'System Application']) {
      const r = normalizeDevice(name);
      assert.equal(r.device, null, name);
      assert.equal(r.status, 'TODO', name);
    }
    assert.equal(normalizeDevice('XYZ-01-Foo').status, 'UNKNOWN');
    assert.equal(normalizeDevice('').status, 'UNKNOWN');
  });

  test('setiap nilai di device-map.js adalah nama device yang ada di knowledge base', () => {
    for (const [code, target] of Object.entries(DEVICE_MAP)) {
      if (target === null) continue;
      assert.equal(normalizeDevice(target).status, 'KB', `${code} -> ${target}`);
    }
  });

});

describe('normalizeMStatus', () => {

  test('"4" -> "04", spasi dihapus, tiga digit tetap', () => {
    assert.equal(normalizeMStatus('4'), '04');
    assert.equal(normalizeMStatus(' 5 '), '05');
    assert.equal(normalizeMStatus('4 2'), '42');
    assert.equal(normalizeMStatus(7), '07');
    assert.equal(normalizeMStatus('146'), '146');
    assert.equal(normalizeMStatus('004'), '04');
  });

  test('bukan angka -> null', () => {
    for (const v of ['', null, undefined, 'abc', '0A', '1234', '4.0', '-4']) {
      assert.equal(normalizeMStatus(v), null, String(v));
    }
  });

});

describe('lookup knowledge base', () => {

  const kb = createMemoryKb();

  test('kode ada -> FOUND dengan entri knowledge base', async () => {
    const r = await lookupKb(kb, { device: 'MCRW-01-USBMotorised', m_status: '4' });
    assert.equal(r.status, LOOKUP.FOUND);
    assert.equal(r.device, 'MCR/MCRW/CIM 86/SCRW');
    assert.equal(r.m_status, '04');
    assert.equal(r.entry.device, 'MCR/MCRW/CIM 86/SCRW');
    assert.equal(r.entry.m_status, '04');
    assert.ok(r.entry.id && r.entry.description);
  });

  test('kode tidak ada -> pesan "Kode M-Status ... belum ada"', async () => {
    const r = await lookupKb(kb, { device: 'MCRW-01-USBMotorised', m_status: '42' });
    assert.equal(r.status, LOOKUP.CODE_NOT_IN_KB);
    assert.equal(r.entry, null);
    assert.equal(r.message, 'Kode M-Status 42 untuk MCR/MCRW/CIM 86/SCRW belum ada di knowledge base.');
  });

  test('perangkat belum dipetakan -> pesan "belum dipetakan"', async () => {
    const r = await lookupKb(kb, { device: 'RPNT-01-UsbThermal', m_status: '8' });
    assert.equal(r.status, LOOKUP.DEVICE_UNMAPPED);
    assert.equal(r.message, "Perangkat 'RPNT-01-UsbThermal' belum dipetakan ke knowledge base.");
  });

  test('M-Status tidak valid atau device kosong -> INVALID', async () => {
    assert.equal((await lookupKb(kb, { device: 'CASH-01-UsbDispenser', m_status: 'x' })).status, LOOKUP.INVALID);
    assert.equal((await lookupKb(kb, { device: '', m_status: '3' })).status, LOOKUP.INVALID);
  });

});
