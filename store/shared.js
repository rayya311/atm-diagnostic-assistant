// Kode yang dipakai bersama oleh semua adapter penyimpanan.

/**
 * User awal saat database masih kosong.
 * Password bisa diatur lewat .env (SEED_*_PASSWORD); nilai "fallback"
 * HANYA untuk pengembangan lokal dan dideteksi oleh peringatan saat start.
 */
export const DEFAULT_USERS = [
  { username: 'admin', name: 'Administrator', role: 'admin', fallback: 'admin123', env: 'SEED_ADMIN_PASSWORD' },
  { username: 'supervisor', name: 'Supervisor', role: 'supervisor', fallback: 'super123', env: 'SEED_SUPERVISOR_PASSWORD' },
  { username: 'teknisi', name: 'Teknisi', role: 'teknisi', fallback: 'teknisi123', env: 'SEED_TEKNISI_PASSWORD' }
];

export const seedPassword = (u) => process.env[u.env] || u.fallback;

/** Nomor case: CASE-<tahun>-<urutan 4 digit>. */
export const makeCaseNo = (count) =>
  `CASE-${new Date().getFullYear()}-${String(Number(count) + 1).padStart(4, '0')}`;

/** "data:image/jpeg;base64,...." -> { mime, ext, buffer } */
export function decodeDataUrl(dataUrl) {
  const match = /^data:(image\/(jpeg|png|webp));base64,(.+)$/.exec(String(dataUrl));
  if (!match) throw new Error('Format foto tidak valid.');
  const [, mime, sub, b64] = match;
  return { mime, ext: sub === 'jpeg' ? 'jpg' : sub, buffer: Buffer.from(b64, 'base64') };
}

export const parseJson = (value, fallback) => {
  if (value == null || value === '') return fallback;
  if (typeof value !== 'string') return value; // sudah berupa objek (jsonb)
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

/** Kolom yang diizinkan saat menutup case. */
export const ROLES = ['admin', 'supervisor', 'teknisi'];

/** Error username sudah dipakai (sama untuk semua adapter). */
export function duplicateUsername(username) {
  const err = new Error(`Username "${username}" sudah dipakai.`);
  err.code = 'DUPLICATE_USERNAME';
  return err;
}

export const HISTORY_EVENTS = ['CREATED', 'OCR', 'ANALYZED', 'CLOSED'];

export const CLOSE_FIELDS = ['actual_cause', 'component', 'action', 'part', 'notes', 'result'];
