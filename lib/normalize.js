// Normalisasi HASIL EKSTRAKSI LLM (bukan pembaca log mentah).
// - normalizeDevice  : nama perangkat dari log -> nama device baku di knowledge base
// - normalizeMStatus : kode M-Status -> dua digit ("4" -> "04")

import { readFileSync } from 'node:fs';
import { DEVICE_MAP } from '../data/device-map.js';

/** Bentuk pembanding nama: huruf besar; "-", "_" dan spasi jadi satu spasi. */
export function deviceKey(value) {
  return String(value ?? '').toUpperCase().replace(/[-_\s]+/g, ' ').trim();
}

let kbDeviceCache = null;

/** Nama device yang ada di knowledge base (knowledge/kb_entries.json, sama dengan tabel kb_entries). */
export function kbDeviceNames() {
  if (!kbDeviceCache) {
    const entries = JSON.parse(readFileSync(new URL('../knowledge/kb_entries.json', import.meta.url), 'utf8'));
    kbDeviceCache = [...new Set(entries.filter((e) => e.is_active !== false).map((e) => e.device))];
  }
  return [...kbDeviceCache];
}

/**
 * Kode M-Status: hapus spasi, harus angka 1-3 digit, minimal dua digit.
 * "4" -> "04", " 5 " -> "05", "146" -> "146", "004" -> "04". Bukan angka -> null.
 */
export function normalizeMStatus(value) {
  const s = String(value ?? '').replace(/\s+/g, '');
  if (!/^\d{1,3}$/.test(s)) return null;
  return String(Number(s)).padStart(2, '0');
}

/**
 * Status hasil normalisasi perangkat:
 *   KB      : nama sudah sama dengan nama device di knowledge base
 *   MAPPED  : diterjemahkan lewat data/device-map.js
 *   TODO    : kode dikenal di device-map.js tetapi padanannya belum dipastikan
 *   UNKNOWN : tidak dikenal sama sekali
 *
 * @param {string} name  nama perangkat hasil ekstraksi (mis. "MCRW-01-USBMotorised")
 * @param {{ map?: object, kbDevices?: string[] }} [options]
 * @returns {{ input: string, code: string, device: string|null, status: 'KB'|'MAPPED'|'TODO'|'UNKNOWN' }}
 */
export function normalizeDevice(name, { map = DEVICE_MAP, kbDevices = kbDeviceNames() } = {}) {
  const input = String(name ?? '').trim();
  const key = deviceKey(input);
  const result = (device, status, code = '') => ({ input, code, device, status });
  if (!key) return result(null, 'UNKNOWN');

  const kb = kbDevices.find((d) => deviceKey(d) === key);
  if (kb) return result(kb, 'KB', key);

  // Kode depan sebelum "-" atau "_"; tanpa pemisah -> nama utuh.
  const code = /[-_]/.test(input) ? input.split(/[-_]/)[0].trim().toUpperCase() : key;
  if (!Object.hasOwn(map, code)) return result(null, 'UNKNOWN', code);

  const target = map[code];
  if (!target) return result(null, 'TODO', code);

  const device = kbDevices.find((d) => deviceKey(d) === deviceKey(target));
  return device ? result(device, 'MAPPED', code) : result(null, 'UNKNOWN', code);
}
