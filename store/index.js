// Memilih adapter penyimpanan berdasarkan DB_DRIVER (sqlite | supabase).

import { createSqliteStore } from './sqlite.js';
import { createSupabaseStore } from './supabase.js';
import { verify } from '../password.js';
import { DEFAULT_USERS } from './shared.js';

export function createStore(env = process.env) {
  const driver = (env.DB_DRIVER || 'sqlite').toLowerCase();

  if (driver === 'supabase') {
    return createSupabaseStore({
      url: env.SUPABASE_URL,
      key: env.SUPABASE_SECRET_KEY,
      bucket: env.SUPABASE_PHOTO_BUCKET || 'case-photos'
    });
  }

  if (driver === 'sqlite') {
    return createSqliteStore({ file: env.SQLITE_FILE || './data.db' });
  }

  throw new Error(`DB_DRIVER tidak dikenal: "${driver}". Gunakan "sqlite" atau "supabase".`);
}

/** Username yang password-nya masih sama dengan password bawaan pengembangan. */
export async function usersWithDefaultPassword(store) {
  const weak = [];
  for (const u of DEFAULT_USERS) {
    const row = await store.users.findByUsername(u.username);
    if (row && verify(u.fallback, row.pass)) weak.push(u.username);
  }
  return weak;
}
