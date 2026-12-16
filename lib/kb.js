// Lookup knowledge base per kode: find_kb_entry(device, m_status).
// - Supabase : fungsi SQL public.find_kb_entry (migration 003), lewat store.kb.
// - SQLite / offline : knowledge/kb_entries.json di memori, aturan sama.
// Tidak ada tebakan: bila tidak ketemu, kembalikan pesan "belum ada / belum dipetakan".

import { readFileSync } from 'node:fs';
import { deviceKey, normalizeDevice, normalizeMStatus } from './normalize.js';

export function loadKbEntries(file = new URL('../knowledge/kb_entries.json', import.meta.url)) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

/** Knowledge base di memori; perilaku sama dengan find_kb_entry di Supabase. */
export function createMemoryKb(entries = loadKbEntries()) {
  const index = new Map();
  for (const e of entries) {
    if (e.is_active === false) continue;
    index.set(`${deviceKey(e.device)}|${normalizeMStatus(e.m_status)}`, e);
  }
  return {
    ready: true,
    async find(device, mStatus) {
      const code = normalizeMStatus(mStatus);
      if (!code) return null;
      const hit = index.get(`${deviceKey(device)}|${code}`);
      return hit ? structuredClone(hit) : null;
    }
  };
}

export const LOOKUP = Object.freeze({
  FOUND: 'FOUND',
  DEVICE_UNMAPPED: 'DEVICE_UNMAPPED',
  CODE_NOT_IN_KB: 'CODE_NOT_IN_KB',
  INVALID: 'INVALID'
});

/**
 * Normalisasi + lookup satu hasil ekstraksi yang sudah dikonfirmasi teknisi.
 * @param {{ find: (device: string, mStatus: string) => Promise<object|null> }} kb
 * @param {{ device: string, m_status: string }} extraction
 */
export async function lookupKb(kb, extraction, options) {
  const rawDevice = String(extraction?.device ?? '').trim();
  const rawStatus = String(extraction?.m_status ?? '').trim();
  const dev = normalizeDevice(rawDevice, options);
  const code = normalizeMStatus(rawStatus);
  const base = { device: dev.device, device_input: rawDevice, device_status: dev.status, m_status: code, entry: null };

  if (!rawDevice) {
    return { ...base, status: LOOKUP.INVALID, message: 'Device belum diisi.' };
  }
  if (!code) {
    return { ...base, status: LOOKUP.INVALID, message: `M-Status '${rawStatus}' tidak valid (harus angka).` };
  }
  if (!dev.device) {
    return {
      ...base,
      status: LOOKUP.DEVICE_UNMAPPED,
      message: `Perangkat '${rawDevice}' belum dipetakan ke knowledge base.`
    };
  }

  const entry = await kb.find(dev.device, code);
  if (!entry) {
    return {
      ...base,
      status: LOOKUP.CODE_NOT_IN_KB,
      message: `Kode M-Status ${code} untuk ${dev.device} belum ada di knowledge base.`
    };
  }
  return { ...base, status: LOOKUP.FOUND, message: null, entry };
}
