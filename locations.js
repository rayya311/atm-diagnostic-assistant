// Master lokasi ATM: Serial Number -> ATM ID + Lokasi.
//
// Data: data/lokasi-atm.csv (atau env LOCATIONS_FILE). Baris pertama (selain
// komentar #) adalah judul kolom. Kolom dikenali dari namanya, jadi sheet
// "Data Master" dari Excel bisa langsung di-Save As CSV:
//   SN      : "SN ATM" / "sn" / "serial"                 (wajib, kunci)
//   ATM ID  : "ID ATM" / "atm_id"                        (opsional)
//   Lokasi  : "NAMA LOKASI BARU" / "lokasi"              (wajib)
//   Kota    : "City" / "kota"                            (opsional, ditempel ke lokasi)
//
// Pencocokan SN:
// - Spasi, titik, koma, dan strip diabaikan: "94 - 4490.5617" = "94-44905617".
// - Boleh tanpa awalan 2 digit: "44905617" cocok dengan "94-44905617".
// - SN yang sama tercatat di lebih dari satu ATM (mis. mesin direlokasi)
//   TIDAK diisi otomatis; semua kandidat dikembalikan untuk dipilih teknisi.
//
// File dibaca ulang otomatis bila berubah, jadi tidak perlu restart server.

import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_FILE = path.join(ROOT, 'data', 'lokasi-atm.csv');

const MIN_SUFFIX = 7;   // panjang minimal SN yang diketik tanpa awalan
const MAX_PREFIX = 2;   // awalan yang boleh tidak diketik (mis. "94")
const MAX_CANDIDATES = 10;

/** Bentuk baku SN: hanya huruf & angka, huruf besar. */
export function normalizeSerial(serial) {
  return String(serial ?? '').replace(/[^0-9a-z]/gi, '').toUpperCase();
}

/** Pecah satu baris CSV (mendukung "teks, dengan koma" dan pemisah ;). */
function splitCsvLine(line, sep) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === sep) { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

const COLUMN_PATTERNS = {
  sn: /^(sn( atm)?|serial( number)?)$/,
  atm_id: /^(id atm|atm id|atm_id)$/,
  lokasi: /^(nama lokasi( baru)?|lokasi|location)$/,
  kota: /^(city|kota)$/
};

/** Rapikan nama lokasi: buang koordinat GPS yang ikut tertulis. */
function cleanName(name) {
  return String(name ?? '')
    .replace(/\(\s*(GPS)?[\s:]*-?\d+\.\d+\s*,\s*-?\d+\.\d+\s*\)?/gi, '')
    .replace(/\(\s*GPS[^)]*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function joinLocation(name, city) {
  const n = cleanName(name);
  const c = String(city ?? '').trim();
  if (!c || n.toLowerCase().includes(c.toLowerCase())) return n;
  return n ? `${n} - ${c}` : c;
}

/** CSV -> { records: Map<SN, [{sn, atm_id, location}]>, warnings } */
export function parseLocationCsv(text) {
  const records = new Map();
  const warnings = [];
  const lines = String(text ?? '').replace(/^﻿/, '').split(/\r?\n/);

  let sep = ',';
  let cols = null;

  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line || line.startsWith('#')) return;

    if (!cols) {
      sep = (line.match(/;/g) || []).length > (line.match(/,/g) || []).length ? ';' : ',';
      const header = splitCsvLine(line, sep).map((h) => h.toLowerCase().replace(/\s+/g, ' ').trim());
      cols = {};
      for (const [key, re] of Object.entries(COLUMN_PATTERNS)) {
        const i = header.findIndex((h) => re.test(h));
        if (i >= 0) cols[key] = i;
      }
      if (cols.sn == null || cols.lokasi == null) {
        warnings.push(`baris ${idx + 1}: judul kolom harus memuat SN dan lokasi (mis. "sn,atm_id,lokasi")`);
        cols = { invalid: true };
      }
      return;
    }
    if (cols.invalid) return;

    const cells = splitCsvLine(line, sep);
    const sn = normalizeSerial(cells[cols.sn]);
    const location = joinLocation(cells[cols.lokasi], cols.kota != null ? cells[cols.kota] : '');
    const atm_id = cols.atm_id != null ? String(cells[cols.atm_id] ?? '').trim() : '';

    if (!sn) return; // baris tanpa SN memang tidak bisa dicari
    if (!location) {
      warnings.push(`baris ${idx + 1}: SN ${sn} tanpa lokasi, dilewati`);
      return;
    }

    const list = records.get(sn) ?? [];
    const dup = list.some((r) => r.atm_id === atm_id && r.location === location);
    if (!dup) list.push({ sn, atm_id, location });
    records.set(sn, list);
  });

  const conflicts = [...records.values()].filter((l) => l.length > 1).length;
  if (conflicts) warnings.push(`${conflicts} SN tercatat di lebih dari satu ATM; teknisi akan diminta memilih`);

  return { records, warnings };
}

/**
 * Cari SN di master.
 * Hasil: { match: 'exact'|'suffix'|null, candidates: [...], atm_id, location }
 * atm_id/location hanya terisi bila kandidatnya tepat satu.
 */
export function findLocation(data, serial) {
  const sn = normalizeSerial(serial);
  const none = { match: null, candidates: [], atm_id: null, location: null };
  if (!sn) return none;

  let match = null;
  let candidates = data.records.get(sn);

  if (candidates) {
    match = 'exact';
  } else if (sn.length >= MIN_SUFFIX) {
    candidates = [];
    for (const [key, list] of data.records) {
      if (key.length > sn.length && key.length - sn.length <= MAX_PREFIX && key.endsWith(sn)) {
        candidates.push(...list);
      }
    }
    if (candidates.length) match = 'suffix';
  }

  if (!candidates?.length) return none;

  const unique = candidates.length === 1 ? candidates[0] : null;
  return {
    match,
    candidates: candidates.slice(0, MAX_CANDIDATES),
    atm_id: unique?.atm_id || null,
    location: unique?.location || null
  };
}

/** Loader dengan cache berdasarkan waktu ubah file. */
export function createLocationLookup(file = process.env.LOCATIONS_FILE || DEFAULT_FILE) {
  const empty = () => ({ records: new Map() });
  let cachedMtime = -1;
  let cached = empty();

  function load() {
    let mtime;
    try {
      mtime = statSync(file).mtimeMs;
    } catch {
      cachedMtime = -1;
      cached = empty();
      return cached; // file belum ada -> fitur diam saja
    }
    if (mtime !== cachedMtime) {
      const { warnings, ...data } = parseLocationCsv(readFileSync(file, 'utf8'));
      for (const w of warnings) console.warn(`[lokasi-atm] ${w}`);
      console.log(`[lokasi-atm] ${data.records.size} SN dimuat dari master lokasi.`);
      cached = data;
      cachedMtime = mtime;
    }
    return cached;
  }

  return {
    lookup: (serial) => findLocation(load(), serial)
  };
}
