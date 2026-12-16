// Migrasi satu kali: data.db (SQLite) -> Supabase.
//
// Pemakaian:
//   npm run migrate:supabase -- --dry-run   (cek saja, tidak menulis apa pun)
//   npm run migrate:supabase                (jalankan migrasi)
//
// Butuh SUPABASE_URL dan SUPABASE_SECRET_KEY di .env, dan skema
// supabase/migrations/001_init.sql sudah dijalankan.
//
// - data.db TIDAK diubah (dibuka read-only), tetap menjadi cadangan.
// - User dipindah dengan hash password yang sama -> password lama tetap berlaku.
//   Jika username sudah ada di Supabase (mis. user default hasil seed),
//   datanya ditimpa dengan data dari SQLite.
// - Migrasi dibatalkan jika tabel cases di Supabase sudah berisi data,
//   agar tidak terjadi duplikasi.
// - Foto base64 diunggah ke bucket Storage.
// - ID case di Supabase bisa berbeda dari SQLite; nomor case (case_no) tetap.

import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { createSupabaseStore } from '../store/supabase.js';
import { decodeDataUrl, parseJson } from '../store/shared.js';

const DRY_RUN = process.argv.includes('--dry-run');
const SQLITE_FILE = process.env.SQLITE_FILE || './data.db';

const fail = (msg) => {
  console.error(`\nMIGRASI DIBATALKAN: ${msg}\n`);
  process.exit(1);
};

// SQLite "YYYY-MM-DD HH:MM:SS" (CURRENT_TIMESTAMP = UTC) -> ISO UTC
const sqliteTimeToIso = (value) =>
  value ? new Date(`${String(value).replace(' ', 'T')}Z`).toISOString() : null;


/* ---------- sumber ---------- */

let src;
try {
  src = new DatabaseSync(SQLITE_FILE, { readOnly: true });
} catch (err) {
  fail(`tidak bisa membuka ${SQLITE_FILE}: ${err.message}`);
}

const users = src.prepare('SELECT * FROM users ORDER BY id').all();
const cases = src.prepare('SELECT * FROM cases ORDER BY id').all();
const photoCount = cases.reduce((n, c) => n + parseJson(c.photos, []).length, 0);

console.log(`Sumber  : ${SQLITE_FILE}`);
console.log(`          ${users.length} user, ${cases.length} case, ${photoCount} foto`);


/* ---------- tujuan ---------- */

const target = createSupabaseStore({
  url: process.env.SUPABASE_URL,
  key: process.env.SUPABASE_SECRET_KEY,
  bucket: process.env.SUPABASE_PHOTO_BUCKET || 'case-photos'
});

await target.init({ seed: false });

const sb = target.raw;
const storage = sb.storage.from(target.bucket);

const { count: existingCases, error: countErr } =
  await sb.from('cases').select('id', { count: 'exact', head: true });

if (countErr) fail(countErr.message);
if (existingCases > 0) {
  fail(`tabel cases di Supabase sudah berisi ${existingCases} baris. ` +
       'Kosongkan dulu (SQL: truncate public.cases restart identity;) jika ingin mengulang migrasi.');
}

console.log(`Tujuan  : ${process.env.SUPABASE_URL} (bucket "${target.bucket}")`);

if (DRY_RUN) {
  console.log('\n--dry-run: koneksi & skema OK, tidak ada data yang ditulis.\n');
  process.exit(0);
}


/* ---------- 1. users (upsert berdasarkan username) ---------- */

const { data: upserted, error: userErr } = await sb
  .from('users')
  .upsert(
    users.map((u) => ({ username: u.username, name: u.name, role: u.role, pass: u.pass })),
    { onConflict: 'username' }
  )
  .select('id, username');

if (userErr) fail(`gagal memindahkan user: ${userErr.message}`);

const newUserId = new Map();
for (const u of users) {
  newUserId.set(Number(u.id), Number(upserted.find((x) => x.username === u.username).id));
}

console.log(`\n✓ ${upserted.length} user dipindahkan`);


/* ---------- 2. cases + foto ---------- */

let movedPhotos = 0;

for (const c of cases) {
  const { data: row, error } = await sb.from('cases').insert({
    case_no: c.case_no,
    user_id: c.user_id == null ? null : newUserId.get(Number(c.user_id)) ?? null,
    atm_id: c.atm_id,
    model: c.model,
    location: c.location,
    serial: c.serial,
    raw_log: c.raw_log,
    status: c.status || 'OPEN',
    analysis: parseJson(c.analysis, null),
    sources: parseJson(c.sources, null),
    actual_cause: c.actual_cause,
    component: c.component,
    action: c.action,
    part: c.part,
    notes: c.notes,
    result: c.result || null,
    created_at: sqliteTimeToIso(c.created_at) ?? new Date().toISOString(),
    closed_at: sqliteTimeToIso(c.closed_at)
  }).select('id').single();

  if (error) fail(`case ${c.case_no} (id lama ${c.id}): ${error.message}`);

  const photos = parseJson(c.photos, []);
  if (photos.length) {
    const paths = [];
    for (const [i, dataUrl] of photos.entries()) {
      const photo = decodeDataUrl(dataUrl);
      const path = `${row.id}/${i + 1}-${randomUUID()}.${photo.ext}`;
      const up = await storage.upload(path, photo.buffer, { contentType: photo.mime, upsert: false });
      if (up.error) fail(`foto ${i + 1} case ${c.case_no}: ${up.error.message}`);
      paths.push(path);
    }
    const upd = await sb.from('cases').update({ photos: paths }).eq('id', row.id);
    if (upd.error) fail(`simpan path foto case ${c.case_no}: ${upd.error.message}`);
    movedPhotos += paths.length;
  }

  process.stdout.write(`\r✓ case ${cases.indexOf(c) + 1}/${cases.length}`);
}

console.log(`\n✓ ${movedPhotos} foto diunggah ke Storage`);
console.log(`\nMigrasi selesai. ${SQLITE_FILE} tidak diubah dan tetap bisa dipakai sebagai cadangan.`);
console.log('Ubah DB_DRIVER=supabase di .env lalu start ulang server.\n');
