// Uji kesetaraan parser: regex lama (scripts/legacy/rag.js) vs ekstraksi LLM + normalisasi.
//
// Pembanding (kunci jawaban) diambil dari kolom CSV DEVLOG yang sudah bernama
// (Device Name, M-Status, ...). Pembaca kolom ini HANYA alat evaluasi di scripts/,
// tidak dipakai aplikasi.
//
// Pemakaian:
//   node --env-file=.env scripts/compare-parsers.js <file-devlog> [--n 10] [--batch 5] [--out laporan.json]
// Membutuhkan Ollama berjalan (OLLAMA_URL, LLM_MODEL; default qwen2.5:3b).

import { readFileSync, writeFileSync } from 'node:fs';

import { getQueryInfo, search } from './legacy/rag.js';
import { extractEntries, selectEntryLines } from '../lib/extract.js';
import { createMemoryKb, lookupKb } from '../lib/kb.js';
import { deviceKey, normalizeMStatus } from '../lib/normalize.js';
import { createOllamaChat } from '../lib/ollama.js';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const file = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
if (!file) {
  console.error('Pemakaian: node scripts/compare-parsers.js <file-devlog> [--n 10] [--batch 5] [--out laporan.json]');
  process.exit(1);
}
const N = Number(opt('n', 10));
const BATCH = Number(opt('batch', 5));
const OUT = opt('out', null);

function readText(path) {
  const buf = readFileSync(path);
  if (buf[0] === 0xff && buf[1] === 0xfe) return buf.toString('utf16le').replace(/^﻿/, '');
  return buf.toString('utf8').replace(/^﻿/, '');
}

/** Kunci jawaban dari kolom CSV bernama (alat evaluasi). */
function truthOf(header, line) {
  const cols = header.split(',').map((s) => s.trim());
  const vals = line.split(',');
  const get = (name) => (vals[cols.indexOf(name)] ?? '').trim();
  return { device: get('Device Name'), m_status: get('M-Status'), t_code: get('T-Code'), waktu: get('Start Time') };
}

const text = readText(file);
const { header, lines, total, devlog } = selectEntryLines(text, N);
if (!devlog) {
  console.error('File bukan DEVLOG (baris nama kolom tidak ditemukan).');
  process.exit(1);
}

const kb = createMemoryKb();
const chat = createOllamaChat({
  url: process.env.OLLAMA_URL || 'http://localhost:11434',
  model: process.env.LLM_MODEL || 'qwen2.5:3b'
});

console.log(`File  : ${file.split(/[\\/]/).pop()}  (${lines.length} dari ${total} baris entri)`);
console.log(`Model : ${process.env.LLM_MODEL || 'qwen2.5:3b'}, batch ${BATCH}\n`);

const t0 = Date.now();
const llm = await extractEntries(text, chat, { maxEntries: N, batchSize: BATCH });
const seconds = ((Date.now() - t0) / 1000).toFixed(1);

const rows = [];
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const truth = truthOf(header, line);
  const truthLook = await lookupKb(kb, truth);

  // Regex lama: dijalankan pada baris yang sama.
  const qi = getQueryInfo(line);
  const top = search(line, 1)[0] || null;
  const regex = { device: qi.module, m_status: qi.mStatus, top_hit: top ? `${top.id} [${top.module}]` : null };
  const regexLookupOk = Boolean(
    truthLook.entry && top &&
    deviceKey(top.module) === deviceKey(truthLook.device) &&
    normalizeMStatus(qi.mStatus) === truthLook.m_status
  );

  // LLM + normalisasi.
  const e = llm.entries[i] || {};
  const llmLook = await lookupKb(kb, e);

  const llmDeviceOk = deviceKey(e.device) === deviceKey(truth.device);
  const llmStatusOk = normalizeMStatus(e.m_status) === normalizeMStatus(truth.m_status);
  const llmLookupOk = llmLook.status === truthLook.status && (llmLook.entry?.id ?? null) === (truthLook.entry?.id ?? null);

  // Penyebab perbedaan (jika ada).
  const why = [];
  if (!llmDeviceOk) why.push(`device LLM "${e.device}" ≠ "${truth.device}"`);
  if (!llmStatusOk) why.push(`m_status LLM "${e.m_status}" ≠ "${truth.m_status}"`);
  if (llmDeviceOk && llmStatusOk && !llmLookupOk) why.push(`lookup berbeda: ${llmLook.status} vs ${truthLook.status}`);
  if ((e.needs_review || []).length) why.push(`ditandai: ${e.needs_review.join(', ')}`);

  rows.push({
    no: i + 1,
    kunci: { ...truth, lookup: truthLook.status, entry: truthLook.entry?.id ?? null, pesan: truthLook.message },
    regex: { ...regex, device_ok: false, m_status_ok: normalizeMStatus(qi.mStatus) === normalizeMStatus(truth.m_status), lookup_ok: regexLookupOk },
    llm: { device: e.device, m_status: e.m_status, device_ok: llmDeviceOk, m_status_ok: llmStatusOk, lookup: llmLook.status, entry: llmLook.entry?.id ?? null, lookup_ok: llmLookupOk },
    penyebab: why
  });
}

const mark = (b) => (b ? '✓' : '✗');
for (const r of rows) {
  console.log(`#${r.no}  kunci: ${r.kunci.device} / M-Status ${r.kunci.m_status} -> ${r.kunci.lookup}${r.kunci.entry ? ' ' + r.kunci.entry : ''}`);
  console.log(`     regex: device=${r.regex.device ?? 'null'} m_status=${r.regex.m_status ?? 'null'} top=${r.regex.top_hit ?? '-'}  lookup ${mark(r.regex.lookup_ok)}`);
  console.log(`     LLM  : device=${r.llm.device} ${mark(r.llm.device_ok)}  m_status=${r.llm.m_status} ${mark(r.llm.m_status_ok)}  lookup=${r.llm.lookup} ${mark(r.llm.lookup_ok)}`);
  if (r.penyebab.length) console.log(`     beda : ${r.penyebab.join('; ')}`);
}

const count = (f) => rows.filter(f).length;
const summary = {
  baris: rows.length,
  detik_ekstraksi: Number(seconds),
  diulang: llm.retried,
  regex: { m_status_benar: count((r) => r.regex.m_status_ok), lookup_benar: count((r) => r.regex.lookup_ok) },
  llm: {
    device_benar: count((r) => r.llm.device_ok),
    m_status_benar: count((r) => r.llm.m_status_ok),
    lookup_sama_dengan_kunci: count((r) => r.llm.lookup_ok)
  }
};
summary.lolos = summary.llm.lookup_sama_dengan_kunci >= summary.regex.lookup_benar;

console.log('\nRingkasan:');
console.log(`  Regex : M-Status benar ${summary.regex.m_status_benar}/${rows.length}, lookup benar ${summary.regex.lookup_benar}/${rows.length}`);
console.log(`  LLM   : device benar ${summary.llm.device_benar}/${rows.length}, M-Status benar ${summary.llm.m_status_benar}/${rows.length}, lookup sama dengan kunci ${summary.llm.lookup_sama_dengan_kunci}/${rows.length}`);
console.log(`  Waktu ekstraksi ${seconds} detik, batch diulang ${llm.retried} kali`);
console.log(`  Target (lookup LLM ≥ regex): ${summary.lolos ? 'LOLOS' : 'BELUM'}`);

if (OUT) {
  writeFileSync(OUT, JSON.stringify({ file: file.split(/[\\/]/).pop(), summary, rows }, null, 2));
  console.log(`\nLaporan JSON: ${OUT}`);
}
