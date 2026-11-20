import { readFileSync } from 'node:fs';
import { knowledgeBase } from './knowledge_base.js';


/* =========================================================
   DATA
   - mStatusIndex : satu entri per kode M-STATUS dengan kunci unik
                    (MODUL[-SUB]-KODE[F|W]), dibangun dari PDF
                    "56XX ATMs Diagnostic Status Code Note Book".
   - knowledgeBase: halaman asli (dipakai untuk M-DATA dan fallback
                    pencarian kata kunci).
========================================================= */

const mStatusIndex = JSON.parse(
  readFileSync(new URL('./knowledge/m_status_index.json', import.meta.url), 'utf8')
);

const pageById = new Map(knowledgeBase.map(p => [p.id, p]));

const MAX_MDATA_PAGES = 2;
const MAX_MDATA_CHARS = 1200;


/* =========================================================
   NORMALIZATION
========================================================= */

function normalize(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/\r/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** "CURRENCY-DISPENSER" / "Currency_Dispenser" -> "currency dispenser" */
function normalizeModuleName(text = '') {
  return normalize(text)
    .replace(/[()]/g, ' ')
    .replace(/[-_/,]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text = '') {
  return normalize(text)
    .replace(/[^a-z0-9.-]+/g, ' ')
    .split(' ')
    .filter(Boolean);
}

const STOPWORDS = new Set([
  'the', 'and', 'or', 'is', 'of', 'to', 'in', 'a', 'an', 'for', 'with', 'from', 'on', 'by',
  'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'ini', 'itu', 'ada',
  'karena', 'dalam', 'sebuah', 'adalah'
]);

function extractKeywords(text = '') {
  return tokenize(text).filter(w => w.length > 1 && !STOPWORDS.has(w));
}


/* =========================================================
   ALIAS -> GRUP MODUL
   Satu grup = modul + sub-perangkat (mis. "CSP-PBK"), karena
   kode yang sama bisa berarti beda di tiap sub-perangkat.
========================================================= */

const groupOf = entry => entry.key.replace(/-[0-9A-F]+[FW]?$/, '');

const entriesByGroup = new Map();
const aliasToGroups = new Map();

for (const entry of mStatusIndex) {
  const group = groupOf(entry);

  if (!entriesByGroup.has(group)) entriesByGroup.set(group, []);
  entriesByGroup.get(group).push(entry);

  for (const alias of entry.aliases) {
    const a = normalizeModuleName(alias);
    if (!aliasToGroups.has(a)) aliasToGroups.set(a, new Set());
    aliasToGroups.get(a).add(group);
  }
}

const aliasList = [...aliasToGroups.keys()].sort((a, b) => b.length - a.length);

/**
 * Menentukan grup modul dari nama di log.
 * 1. Cocok persis dengan alias.
 * 2. Alias terpanjang yang termuat di nama log (mis. "PASSBOOK PRINTER 2").
 * Nama modul induk yang punya banyak sub-perangkat (mis. "OPERATOR PANEL")
 * menghasilkan beberapa grup.
 */
function resolveModule(rawName) {
  const name = normalizeModuleName(rawName);
  if (!name) return { name, groups: [], match: 'none' };

  if (aliasToGroups.has(name)) {
    return { name, groups: [...aliasToGroups.get(name)], match: 'exact' };
  }

  const contained = aliasList.find(a => a.length >= 4 && new RegExp(`(^| )${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`).test(name));
  if (contained) {
    return { name, groups: [...aliasToGroups.get(contained)], match: 'partial' };
  }

  return { name, groups: [], match: 'none' };
}


/* =========================================================
   PARSING ERROR LOG
   Mendukung:
   - Error log report : "NAME: X" ... "SEVERITY 01 M-STATUS 07"
                        (bisa banyak entri dalam satu log)
   - Diagnostic report: baris nama perangkat, lalu "M-STATUS=34"
   - Kode heksadesimal (TCP/IP: "M-STATUS 0A")
========================================================= */

const NAME_RE = /\bNAME\s*:\s*(.+?)(?=\s+(?:SEVERITY|M[-\s]?STATUS|M[-\s]?DATA|LOGGED|SEQ)\b|$)/i;
const STATUS_RE = /\bM[-\s]?STATUS\s*[:=]?\s*([0-9A-F]{1,3})\b/gi;

function parseErrorLog(query = '') {
  const lines = String(query).replace(/\r/g, '').split('\n');
  const errors = [];
  let currentName = null;
  let lastPlainLines = [];

  for (const line of lines) {
    const nameMatch = line.match(NAME_RE);
    if (nameMatch) {
      currentName = nameMatch[1].trim();
      lastPlainLines = [];
    }

    let statusFound = false;
    for (const m of line.matchAll(STATUS_RE)) {
      if (!/\d/.test(m[1])) continue; // "M-STATUS translation" dll. bukan kode
      statusFound = true;
      let moduleName = currentName;

      // Diagnostic report: nama perangkat ada di baris-baris sebelumnya
      if (!moduleName) {
        const hit = [...lastPlainLines].reverse().find(l => resolveModule(l).match === 'exact');
        if (hit) moduleName = hit.trim();
      }

      errors.push({ moduleName, mStatus: m[1].toUpperCase() });
    }

    if (!nameMatch && !statusFound && line.trim()) {
      lastPlainLines.push(line);
      if (lastPlainLines.length > 8) lastPlainLines.shift();
    }
  }

  // buang duplikat (modul + kode sama)
  const seen = new Set();
  return errors.filter(e => {
    const k = `${normalizeModuleName(e.moduleName || '')}|${e.mStatus}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function codeMatches(entry, rawCode) {
  const isHexText = /[A-F]/i.test(rawCode);

  if (entry.m_status_format === 'hex') {
    // "0A" (hex) atau "10" (alias desimal) sama-sama valid
    const value = isHexText ? parseInt(rawCode, 16) : parseInt(rawCode, 10);
    return entry.m_status_int === value;
  }

  return !isHexText && entry.m_status_int === parseInt(rawCode, 10);
}


/* =========================================================
   LOOKUP EXACT (MODUL + KODE)
========================================================= */

function lookupError(error) {
  const resolved = error.moduleName
    ? resolveModule(error.moduleName)
    : { name: '', groups: [], match: 'none' };

  const entries = resolved.groups.flatMap(group =>
    (entriesByGroup.get(group) || []).filter(e => codeMatches(e, error.mStatus))
  );

  return { ...error, resolved, entries };
}

function toHit(entry, error) {
  return {
    ...entry,
    id: entry.key,
    title: `${entry.module}${entry.sub_device ? ' / ' + entry.sub_device : ''} - M-STATUS ${entry.m_status}${entry.variant ? ` (${entry.variant})` : ''}`,
    score: 100,
    type: 'M-STATUS',
    matchType: error.resolved.match,
    logModule: error.moduleName,
    logStatus: error.mStatus
  };
}


/* =========================================================
   FALLBACK: PENCARIAN KATA KUNCI PADA HALAMAN
   Hanya dipakai bila log tidak memuat M-STATUS sama sekali.
========================================================= */

const technicalPhrases = [
  'currency dispenser', 'cash dispenser', 'coin dispenser', 'card reader', 'cardholder',
  'printer', 'passbook printer', 'journal printer', 'statement printer', 'communication',
  'communications', 'sensor', 'jam', 'motor', 'cassette', 'transport', 'shutter',
  'purge bin', 'presenter', 'pick failure', 'timing disk', 'firmware'
];

function keywordScore(query, page) {
  const q = normalize(query);
  const content = normalize(page.content);
  let score = 0;

  for (const word of extractKeywords(page.module)) if (q.includes(word)) score += 10;
  for (const word of extractKeywords(page.section)) if (q.includes(word)) score += 5;
  for (const keyword of extractKeywords(query)) if (content.includes(keyword)) score += 1;
  for (const phrase of technicalPhrases) {
    if (q.includes(phrase) && content.includes(phrase)) score += 5;
  }

  return score;
}

function keywordSearch(query, topK) {
  return knowledgeBase
    .map(page => ({
      ...page,
      title: `${page.module} - ${page.section}`,
      score: keywordScore(query, page),
      type: 'PAGE'
    }))
    .filter(page => page.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}


/* =========================================================
   SEARCH
   - Log berisi M-STATUS -> hanya hasil exact (modul + kode).
     Bila modul tidak dikenali, TIDAK menebak dari modul lain;
     hasil kosong agar analisis mengeskalasi.
   - Log tanpa M-STATUS   -> fallback kata kunci.
========================================================= */

export function search(query, topK = 5) {
  if (!query || !String(query).trim()) return [];

  const errors = parseErrorLog(query);

  if (errors.length) {
    const hits = [];
    const seen = new Set();

    for (const error of errors.map(lookupError)) {
      for (const entry of error.entries) {
        if (seen.has(entry.key)) continue;
        seen.add(entry.key);
        hits.push(toHit(entry, error));
      }
    }

    return hits.slice(0, topK);
  }

  return keywordSearch(query, topK);
}


/* =========================================================
   FORMAT CONTEXT
========================================================= */

function mDataContext(entry) {
  const ids = (entry.m_data_refs?.specific || []).slice(0, MAX_MDATA_PAGES);

  return ids
    .map(id => pageById.get(id))
    .filter(Boolean)
    .map(page => {
      const text = page.content.length > MAX_MDATA_CHARS
        ? page.content.slice(0, MAX_MDATA_CHARS) + ' ...'
        : page.content;
      return `M-DATA TERKAIT (${page.id}, hal. ${page.page}):\n${text}`;
    })
    .join('\n\n');
}

export function formatContext(results = []) {
  if (!results.length) {
    return 'Tidak ada informasi yang relevan ditemukan pada knowledge base.';
  }

  return results
    .map((item, index) => {
      if (item.type === 'M-STATUS') {
        const general = item.m_data_refs?.general || [];
        const mdata = mDataContext(item);

        return [
          `[SOURCE ${index + 1}]`,
          `ID: ${item.key}`,
          `TYPE: M-STATUS`,
          `MODULE: ${item.module}`,
          item.sub_device ? `SUB-DEVICE: ${item.sub_device}` : null,
          `M-STATUS: ${item.m_status}${item.m_status_format === 'hex' ? ` (hex, desimal ${item.m_status_int})` : ''}`,
          item.variant ? `VARIANT: ${item.variant}` : null,
          `ARTI: ${item.description}`,
          item.note ? `CATATAN: ${item.note}` : null,
          item.matchType === 'partial' ? `PERHATIAN: nama modul di log ("${item.logModule}") dicocokkan sebagian.` : null,
          `PAGE: ${item.page}`,
          general.length ? `REFERENSI M-DATA UMUM: ${general.join(', ')}` : null,
          mdata || null
        ].filter(Boolean).join('\n');
      }

      return `
[SOURCE ${index + 1}]
ID: ${item.id}
TYPE: PAGE
MODULE: ${item.module}
PAGE: ${item.page}
SECTION: ${item.section}
RELEVANCE SCORE: ${item.score}

CONTENT:
${item.content}
`.trim();
    })
    .join('\n\n-----------------------------\n\n');
}


/* =========================================================
   DEBUG / INFO
========================================================= */

export function getQueryInfo(query) {
  const errors = parseErrorLog(query).map(lookupError);
  const first = errors[0];

  return {
    mStatus: first ? first.mStatus : null,
    module: first?.moduleName ? normalizeModuleName(first.moduleName) : null,
    errors: errors.map(e => ({
      module: e.moduleName,
      mStatus: e.mStatus,
      resolvedGroups: e.resolved.groups,
      match: e.resolved.match,
      keys: e.entries.map(x => x.key)
    })),
    keywords: extractKeywords(query)
  };
}

export function searchDebug(query, topK = 10) {
  return search(query, topK).map(item => ({
    id: item.id,
    module: item.module,
    subDevice: item.sub_device ?? null,
    page: item.page,
    section: item.section ?? null,
    score: item.score,
    type: item.type,
    statusDescription: item.description ?? null,
    variant: item.variant ?? null,
    matchType: item.matchType ?? null,
    mDataSpecific: item.m_data_refs?.specific ?? []
  }));
}
