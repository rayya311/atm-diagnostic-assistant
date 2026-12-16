// Adapter penyimpanan SQLite (node:sqlite).
// Dipakai untuk pengembangan offline dan npm test.
// Foto disimpan sebagai data URL (base64) di kolom "photos".

import { DatabaseSync } from 'node:sqlite';
import { hash } from '../password.js';
import { createMemoryKb } from '../lib/kb.js';
import { DEFAULT_USERS, seedPassword, makeCaseNo, decodeDataUrl, parseJson, CLOSE_FIELDS, HISTORY_EVENTS, duplicateUsername } from './shared.js';

const plain = (row) => (row ? { ...row } : null);

function normalizeCase(row) {
  if (!row) return null;
  return {
    ...row,
    id: Number(row.id),
    user_id: row.user_id == null ? null : Number(row.user_id),
    analysis: parseJson(row.analysis, null),
    sources: parseJson(row.sources, []),
    photos: parseJson(row.photos, [])
  };
}

export function createSqliteStore({ file = './data.db' } = {}) {

  const db = new DatabaseSync(file);

  return {
    driver: 'sqlite',

    // Knowledge base per kode (device + m_status) dari knowledge/kb_entries.json,
    // dibaca ke memori; TIDAK disimpan di file SQLite.
    kb: createMemoryKb(),

    async init({ seed = true } = {}) {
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

        CREATE TABLE IF NOT EXISTS case_history (
          id INTEGER PRIMARY KEY,
          case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
          event TEXT NOT NULL,
          user_id INTEGER,
          data TEXT NOT NULL DEFAULT '{}',
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );

        CREATE INDEX IF NOT EXISTS case_history_case_id_idx ON case_history (case_id, id);
      `);

      // Migrasi: kolom photos (dulu ditambahkan dari server.js)
      const cols = db.prepare('PRAGMA table_info(cases)').all();
      if (!cols.some((c) => c.name === 'photos')) {
        db.exec('ALTER TABLE cases ADD COLUMN photos TEXT');
      }

      const { total } = db.prepare('SELECT COUNT(*) AS total FROM users').get();
      if (seed && total === 0) {
        const insert = db.prepare('INSERT INTO users (username, name, role, pass) VALUES (?, ?, ?, ?)');
        for (const u of DEFAULT_USERS) insert.run(u.username, u.name, u.role, hash(seedPassword(u)));
        console.log('User default berhasil dibuat.');
      }
    },

    users: {
      async findByUsername(username) {
        const row = plain(db.prepare('SELECT * FROM users WHERE username = ?').get(String(username)));
        return row ? { ...row, id: Number(row.id) } : null;
      },

      async setPassword(id, passHash) {
        db.prepare('UPDATE users SET pass = ? WHERE id = ?').run(passHash, id);
      },

      async findById(id) {
        const row = plain(db.prepare('SELECT * FROM users WHERE id = ?').get(Number(id)));
        return row ? { ...row, id: Number(row.id) } : null;
      },

      async create({ username, name, role, pass }) {
        if (await this.findByUsername(username)) throw duplicateUsername(username);
        const result = db.prepare('INSERT INTO users (username, name, role, pass) VALUES (?, ?, ?, ?)')
          .run(username, name, role, pass);
        return { id: Number(result.lastInsertRowid), username, name, role };
      },

      async listAll() {
        return db.prepare('SELECT * FROM users ORDER BY id').all().map((r) => ({ ...plain(r), id: Number(r.id) }));
      }
    },

    cases: {
      async list({ userId } = {}) {
        const sql = `
          SELECT c.id, c.case_no, c.atm_id, c.model, c.location, c.status, c.result,
                 c.analysis, c.created_at, c.closed_at, u.name AS technician_name
          FROM cases c
          LEFT JOIN users u ON u.id = c.user_id
          ${userId != null ? 'WHERE c.user_id = ?' : ''}
          ORDER BY c.id DESC
        `;
        const rows = userId != null ? db.prepare(sql).all(userId) : db.prepare(sql).all();
        return rows.map((r) => ({ ...r, id: Number(r.id), analysis: parseJson(r.analysis, null) }));
      },

      async get(id) {
        return normalizeCase(plain(db.prepare('SELECT * FROM cases WHERE id = ?').get(Number(id))));
      },

      /** Case tertutup terbaru (untuk "Riwayat Case Serupa"). */
      async listClosed({ limit = 300 } = {}) {
        return db.prepare(`
          SELECT id, case_no, model, raw_log, result, actual_cause, component, action, part, closed_at
          FROM cases
          WHERE status = 'CLOSED'
          ORDER BY id DESC
          LIMIT ?
        `).all(limit).map((r) => ({ ...r, id: Number(r.id) }));
      },

      async create(fields, photoDataUrls = []) {
        for (const p of photoDataUrls) decodeDataUrl(p); // validasi format

        const { n } = db.prepare('SELECT COUNT(*) AS n FROM cases').get();
        const caseNo = makeCaseNo(n);

        const result = db.prepare(`
          INSERT INTO cases (case_no, user_id, atm_id, model, location, serial, raw_log, photos, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'OPEN')
        `).run(
          caseNo, fields.user_id, fields.atm_id, fields.model, fields.location,
          fields.serial, fields.raw_log,
          photoDataUrls.length ? JSON.stringify(photoDataUrls) : null
        );

        return { id: Number(result.lastInsertRowid), case_no: caseNo, status: 'OPEN' };
      },

      async setRawLog(id, text) {
        db.prepare('UPDATE cases SET raw_log = ? WHERE id = ?').run(text, id);
      },

      async saveAnalysis(id, analysis, sources) {
        db.prepare(`UPDATE cases SET analysis = ?, sources = ?, status = 'ANALYZED' WHERE id = ?`)
          .run(JSON.stringify(analysis), JSON.stringify(sources), id);
      },

      async close(id, fields) {
        const values = CLOSE_FIELDS.map((f) => fields[f] ?? '');
        db.prepare(`
          UPDATE cases
          SET ${CLOSE_FIELDS.map((f) => `${f} = ?`).join(', ')},
              status = 'CLOSED', closed_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `).run(...values, id);
      },

      /** URL yang bisa langsung dipakai <img src>. */
      async photoUrls(caseRow) {
        return caseRow.photos || [];
      },

      /** Isi biner foto (untuk OCR). */
      async photoBuffers(caseRow) {
        return (caseRow.photos || []).map((p) => decodeDataUrl(p).buffer);
      }
    },

    history: {
      ready: true,

      async add({ case_id, event, user_id = null, data = {} }) {
        if (!HISTORY_EVENTS.includes(event)) throw new Error(`Event riwayat tidak dikenal: ${event}`);
        db.prepare('INSERT INTO case_history (case_id, event, user_id, data) VALUES (?, ?, ?, ?)')
          .run(Number(case_id), event, user_id, JSON.stringify(data ?? {}));
      },

      /** Riwayat satu case, urut dari yang paling lama. */
      async list(caseId) {
        return db.prepare(`
          SELECT h.id, h.case_id, h.event, h.user_id, h.data, h.created_at, u.name AS user_name
          FROM case_history h
          LEFT JOIN users u ON u.id = h.user_id
          WHERE h.case_id = ?
          ORDER BY h.id
        `).all(Number(caseId)).map((r) => ({
          ...r,
          id: Number(r.id),
          case_id: Number(r.case_id),
          user_id: r.user_id == null ? null : Number(r.user_id),
          data: parseJson(r.data, {})
        }));
      }
    },

    /** Akses mentah, hanya untuk skrip migrasi. */
    raw: db,

    async close() {
      db.close();
    }
  };
}
