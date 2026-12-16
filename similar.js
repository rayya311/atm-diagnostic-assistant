// Mencari case TERTUTUP yang mirip dengan case yang sedang dibuka,
// supaya teknisi melihat penanganan nyata (penyebab aktual, tindakan, part)
// yang pernah berhasil/tidak berhasil. Ini BUKAN hasil AI.
//
// Pencocokan tidak bergantung pada satu format log:
//   1. Modul + kode M-STATUS sama (log 56XX: "NAME: ..." lalu "M-STATUS nn") -> paling kuat
//   2. Record error perangkat identik (log CSV / DEVLOG NCR):
//      nama perangkat + nilai status yang sama persis.
//      Record dengan nilai pertama "0" (operasi normal) diabaikan.
//   3. Pesan error mirip (log teks: baris ERROR/WARN/FAIL/JAM),
//      setelah tanggal, jam, dan angka dinormalkan.

const NAME_RE = /\bNAME\s*:?\s*([A-Z][A-Z0-9 _\/-]*[A-Z0-9])/i;
const MSTATUS_RE = /\bM-?\s?STATUS\s*:?\s*([0-9A-F]{2})\b/gi;

/** Kunci "MODUL M-STATUS nn" dari log 56XX. Kode tanpa modul diabaikan
    karena arti kode yang sama berbeda antar modul. */
function statusKeys(lines) {
  const keys = new Set();
  let module = null;
  for (const line of lines) {
    const name = NAME_RE.exec(line);
    if (name) module = name[1].replace(/[-_\s]+/g, ' ').trim().toUpperCase();
    if (!module) continue;
    for (const m of line.matchAll(MSTATUS_RE)) keys.add(`${module} M-STATUS ${m[1].toUpperCase()}`);
  }
  return keys;
}

const DEVICE_RE = /^[A-Z]{2,}[A-Z0-9]*-\d{2}-[A-Za-z0-9]+$/; // CASH-01-UsbDispenser
const ERROR_WORD_RE = /\b(error|errors|fail|failed|failure|fatal|jam|jammed|warn|warning|timeout)\b/i;
// Baris judul/kolom yang mengandung kata "error" tetapi bukan pesan error
const HEADER_RE = /\b(error log|errors? logged|severity)\b/i;

const MIN_SCORE = 30;

/** Ringkasan isi log yang dipakai untuk membandingkan case. */
export function fingerprint(rawLog = '', model = '') {
  const text = String(rawLog || '');
  const lines = text.split(/\r?\n/);

  const keys = statusKeys(lines);

  const records = new Map(); // signature -> nama perangkat
  const messages = new Set();

  for (const line of lines) {
    const fields = line.split(',').map((f) => f.trim());
    const devIdx = fields.findIndex((f) => DEVICE_RE.test(f));

    if (devIdx >= 0) {
      const rest = fields.slice(devIdx + 1);
      while (rest.length && rest[rest.length - 1] === '') rest.pop();
      if (rest.length && rest[0] !== '0') {
        records.set([fields[devIdx], ...rest].join(','), fields[devIdx]);
      }
      continue;
    }

    if (ERROR_WORD_RE.test(line) && !HEADER_RE.test(line)) {
      const normalized = line
        .toLowerCase()
        .replace(/\d+/g, '#')
        .replace(/[^a-z#\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .replace(/^[#\s]+/, '')
        .trim();
      if (normalized.length >= 8) messages.add(normalized);
    }
  }

  return { keys, records, messages };
}

const intersect = (a, b) => [...a].filter((x) => b.has(x));

/** Hanya kolom penanganan yang ditampilkan (bukan lokasi/ATM ID). */
const toResult = (other, score, reasons) => ({
  id: other.id,
  case_no: other.case_no,
  model: other.model,
  result: other.result,
  actual_cause: other.actual_cause || '',
  component: other.component || '',
  action: other.action || '',
  part: other.part || '',
  closed_at: other.closed_at,
  score,
  reasons
});

/** Bagian dari `a` yang juga ada di `b` (0..1). */
const containment = (shared, a) => (a.size ? shared.length / a.size : 0);

/**
 * @param current  { id, model, raw_log }
 * @param closed   daftar case tertutup { id, case_no, model, raw_log, result, actual_cause, ... , _fp? }
 * @returns case serupa, urut skor tertinggi
 */
export function findSimilarCases(current, closed, { limit = 3 } = {}) {
  const fp = fingerprint(current.raw_log, current.model);
  const results = [];

  for (const other of closed) {
    if (other.id === current.id) continue;

    const ofp = other._fp || fingerprint(other.raw_log, other.model);
    const reasons = [];
    let score = 0;

    const sharedKeys = intersect(fp.keys, ofp.keys);
    if (sharedKeys.length) {
      score = Math.max(score, 100);
      reasons.push(`Kode error sama: ${sharedKeys.join(', ')}`);
    }

    // Kedua log punya kode M-STATUS: kode adalah pembanding yang paling tepat.
    // Kode berbeda = masalah berbeda, walau teks lognya mirip.
    if (fp.keys.size && ofp.keys.size) {
      if (sharedKeys.length) results.push(toResult(other, score, reasons));
      continue;
    }

    const sharedRecords = intersect(new Set(fp.records.keys()), new Set(ofp.records.keys()));
    if (sharedRecords.length) {
      const c = containment(sharedRecords, fp.records);
      const devices = [...new Set(sharedRecords.map((s) => fp.records.get(s)))];
      score = Math.max(score, Math.round(40 + 50 * c));
      reasons.push(
        `${sharedRecords.length} record error perangkat identik (${devices.join(', ')}), ` +
        `${Math.round(c * 100)}% dari error di log ini`
      );
    }

    const sharedMessages = intersect(fp.messages, ofp.messages);
    if (sharedMessages.length) {
      const c = containment(sharedMessages, fp.messages);
      if (c >= 0.3) {
        score = Math.max(score, Math.round(30 + 50 * c));
        reasons.push(`Pesan error mirip (${Math.round(c * 100)}% baris error sama)`);
      }
    }

    if (score >= MIN_SCORE) {
      results.push(toResult(other, score, reasons));
    }
  }

  // skor tertinggi dulu; jika sama, Resolved dulu, lalu yang terbaru
  const rank = { Resolved: 0, Escalated: 1, Unresolved: 2 };
  results.sort((a, b) =>
    b.score - a.score ||
    (rank[a.result] ?? 3) - (rank[b.result] ?? 3) ||
    String(b.closed_at).localeCompare(String(a.closed_at))
  );

  return results.slice(0, limit);
}
