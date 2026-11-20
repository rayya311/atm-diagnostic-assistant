import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const db = new DatabaseSync('./data.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    pass TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS cases (
    id INTEGER PRIMARY KEY,
    case_no TEXT,
    user_id INTEGER,
    atm_id TEXT,
    model TEXT,
    location TEXT,
    serial TEXT,
    raw_log TEXT,
    status TEXT DEFAULT 'OPEN',
    analysis TEXT,
    sources TEXT,
    actual_cause TEXT,
    component TEXT,
    action TEXT,
    part TEXT,
    notes TEXT,
    result TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    closed_at TEXT
  );
`);

export function hash(password) {
  const salt = randomBytes(16).toString('hex');

  const key = scryptSync(
    password,
    salt,
    32
  ).toString('hex');

  return `${salt}:${key}`;
}

export function verify(password, storedHash) {
  try {
    const [salt, key] = storedHash.split(':');

    if (!salt || !key) {
      return false;
    }

    const derivedKey = scryptSync(
      password,
      salt,
      32
    );

    const storedKey = Buffer.from(key, 'hex');

    if (derivedKey.length !== storedKey.length) {
      return false;
    }

    return timingSafeEqual(
      derivedKey,
      storedKey
    );

  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}

// ==========================================
// SEED USER DEFAULT
// ==========================================

// Password awal bisa diatur lewat .env (SEED_ADMIN_PASSWORD, dst).
// Nilai cadangan di bawah HANYA untuk pengembangan lokal.
const DEFAULT_USERS = [
  { username: 'admin', name: 'Administrator', role: 'admin', fallback: 'admin123', env: 'SEED_ADMIN_PASSWORD' },
  { username: 'supervisor', name: 'Supervisor', role: 'supervisor', fallback: 'super123', env: 'SEED_SUPERVISOR_PASSWORD' },
  { username: 'teknisi', name: 'Teknisi', role: 'teknisi', fallback: 'teknisi123', env: 'SEED_TEKNISI_PASSWORD' }
];

const result = db
  .prepare('SELECT COUNT(*) AS total FROM users')
  .get();

if (result.total === 0) {

  const insertUser = db.prepare(`
    INSERT INTO users (
      username,
      name,
      role,
      pass
    )
    VALUES (?, ?, ?, ?)
  `);

  for (const u of DEFAULT_USERS) {
    insertUser.run(u.username, u.name, u.role, hash(process.env[u.env] || u.fallback));
  }

  console.log('User default berhasil dibuat.');
}

/**
 * Daftar username yang password-nya masih sama dengan password
 * cadangan bawaan (admin123, super123, teknisi123).
 */
export function usersWithDefaultPassword() {
  const getUser = db.prepare('SELECT pass FROM users WHERE username = ?');

  return DEFAULT_USERS
    .filter((u) => {
      const row = getUser.get(u.username);
      return row && verify(u.fallback, row.pass);
    })
    .map((u) => u.username);
}

export { db };