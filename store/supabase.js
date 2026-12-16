// Adapter penyimpanan Supabase (Postgres + Storage).
//
// - Diakses HANYA dari server dengan secret key / service_role key.
//   Key ini tidak boleh dikirim ke browser.
// - Tabel memakai Row Level Security tanpa policy, sehingga anon key
//   tidak bisa membaca apa pun; hanya server yang bisa.
// - Foto disimpan di bucket privat; tabel menyimpan path-nya saja.
//
// Skema: supabase/migrations/001_init.sql

import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { hash } from '../password.js';
import { createMemoryKb } from '../lib/kb.js';
import { DEFAULT_USERS, seedPassword, makeCaseNo, decodeDataUrl, CLOSE_FIELDS, HISTORY_EVENTS, duplicateUsername } from './shared.js';

const SIGNED_URL_TTL_SECONDS = 60 * 60;

const CASE_LIST_COLUMNS =
  'id, case_no, atm_id, model, location, status, result, analysis, created_at, closed_at, technician:users(name)';

function must({ data, error, count }, context) {
  if (error) {
    const err = new Error(`Supabase (${context}): ${error.message}`);
    err.code = error.code;
    throw err;
  }
  return count !== undefined && data === null ? count : data;
}

function normalizeCase(row) {
  if (!row) return null;
  return {
    ...row,
    id: Number(row.id),
    user_id: row.user_id == null ? null : Number(row.user_id),
    analysis: row.analysis ?? null,
    sources: row.sources ?? [],
    photos: row.photos ?? []
  };
}

export function createSupabaseStore({ url, key, bucket = 'case-photos' }) {

  if (!url || !key) {
    throw new Error(
      'DB_DRIVER=supabase membutuhkan SUPABASE_URL dan SUPABASE_SECRET_KEY di .env.'
    );
  }

  const sb = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });

  const storage = () => sb.storage.from(bucket);

  // Diisi saat init(): false bila tabel case_history belum dibuat.
  const history = { ready: false };

  // Knowledge base per kode: fungsi SQL find_kb_entry (migration 003).
  // Bila tabel kb_entries belum siap, memakai knowledge/kb_entries.json (isi sama).
  const localKb = createMemoryKb();
  const kb = {
    remote: false,
    async find(device, mStatus) {
      if (!kb.remote) return localKb.find(device, mStatus);
      const rows = must(
        await sb.rpc('find_kb_entry', { p_device: String(device ?? ''), p_m_status: String(mStatus ?? '') }),
        'lookup knowledge base'
      );
      return rows?.[0] ?? null;
    }
  };

  return {
    driver: 'supabase',

    kb,

    async init({ seed = true } = {}) {
      // GET (bukan HEAD): permintaan HEAD ke tabel yang tidak ada tidak menghasilkan error.
      const probe = await sb.from('users').select('id', { count: 'exact' }).limit(1);

      if (probe.error) {
        throw new Error(
          `Tabel Supabase belum siap (${probe.error.message}). ` +
          'Jalankan isi supabase/migrations/001_init.sql di SQL Editor Supabase, lalu start ulang.'
        );
      }

      const bucketCheck = await sb.storage.getBucket(bucket);
      if (bucketCheck.error) {
        throw new Error(
          `Bucket Storage "${bucket}" tidak ditemukan (${bucketCheck.error.message}). ` +
          'Bucket dibuat oleh supabase/migrations/001_init.sql.'
        );
      }

      const historyProbe = await sb.from('case_history').select('id').limit(1);
      history.ready = !historyProbe.error;
      if (!history.ready) {
        console.warn(
          `[riwayat] Tabel case_history belum ada (${historyProbe.error.message}). ` +
          'Riwayat aktivitas case TIDAK disimpan sampai supabase/migrations/002_case_history.sql dijalankan di SQL Editor.'
        );
      }

      const kbProbe = await sb.from('kb_entries').select('id', { count: 'exact' }).limit(1);
      kb.remote = !kbProbe.error && kbProbe.count > 0;
      if (!kb.remote) {
        console.warn(
          `[knowledge base] Tabel kb_entries di Supabase ${kbProbe.error ? 'belum ada' : 'masih kosong'}; ` +
          'lookup memakai knowledge/kb_entries.json. Jalankan supabase/migrations/003_kb_entries.sql untuk memakai find_kb_entry.'
        );
      }

      if (seed && probe.count === 0) {
        const rows = DEFAULT_USERS.map((u) => ({
          username: u.username, name: u.name, role: u.role, pass: hash(seedPassword(u))
        }));
        must(await sb.from('users').insert(rows), 'seed users');
        console.log('User default berhasil dibuat.');
      }
    },

    users: {
      async findByUsername(username) {
        const row = must(
          await sb.from('users').select('*').eq('username', String(username)).maybeSingle(),
          'cari user'
        );
        return row ? { ...row, id: Number(row.id) } : null;
      },

      async setPassword(id, passHash) {
        must(await sb.from('users').update({ pass: passHash }).eq('id', id), 'ganti password');
      },

      async findById(id) {
        const row = must(
          await sb.from('users').select('*').eq('id', Number(id)).maybeSingle(),
          'cari user'
        );
        return row ? { ...row, id: Number(row.id) } : null;
      },

      async create({ username, name, role, pass }) {
        if (await this.findByUsername(username)) throw duplicateUsername(username);
        const { data, error } = await sb.from('users')
          .insert({ username, name, role, pass })
          .select('id, username, name, role')
          .single();
        if (error?.code === '23505') throw duplicateUsername(username); // dibuat bersamaan
        must({ data, error }, 'tambah user');
        return { ...data, id: Number(data.id) };
      },

      async listAll() {
        const rows = must(await sb.from('users').select('*').order('id'), 'daftar user');
        return rows.map((r) => ({ ...r, id: Number(r.id) }));
      }
    },

    cases: {
      async list({ userId } = {}) {
        let query = sb.from('cases').select(CASE_LIST_COLUMNS).order('id', { ascending: false });
        if (userId != null) query = query.eq('user_id', userId);

        const rows = must(await query, 'daftar case');

        return rows.map(({ technician, ...r }) => ({
          ...r,
          id: Number(r.id),
          technician_name: technician?.name ?? null
        }));
      },

      async get(id) {
        const row = must(
          await sb.from('cases').select('*').eq('id', Number(id)).maybeSingle(),
          'ambil case'
        );
        return normalizeCase(row);
      },

      /** Case tertutup terbaru (untuk "Riwayat Case Serupa"). */
      async listClosed({ limit = 300 } = {}) {
        const rows = must(
          await sb.from('cases')
            .select('id, case_no, model, raw_log, result, actual_cause, component, action, part, closed_at')
            .eq('status', 'CLOSED')
            .order('id', { ascending: false })
            .limit(limit),
          'daftar case tertutup'
        );
        return rows.map((r) => ({ ...r, id: Number(r.id) }));
      },

      async create(fields, photoDataUrls = []) {
        const decoded = photoDataUrls.map(decodeDataUrl); // validasi dulu sebelum menulis apa pun

        const count = must(
          await sb.from('cases').select('id', { count: 'exact', head: true }),
          'hitung case'
        );
        const caseNo = makeCaseNo(count);

        const inserted = must(
          await sb.from('cases').insert({
            case_no: caseNo,
            user_id: fields.user_id,
            atm_id: fields.atm_id,
            model: fields.model,
            location: fields.location,
            serial: fields.serial,
            raw_log: fields.raw_log,
            status: 'OPEN'
          }).select('id').single(),
          'buat case'
        );

        const id = Number(inserted.id);

        if (decoded.length) {
          const uploaded = [];
          try {
            for (const [i, photo] of decoded.entries()) {
              const path = `${id}/${i + 1}-${randomUUID()}.${photo.ext}`;
              must(
                await storage().upload(path, photo.buffer, { contentType: photo.mime, upsert: false }),
                'upload foto'
              );
              uploaded.push(path);
            }
            must(await sb.from('cases').update({ photos: uploaded }).eq('id', id), 'simpan path foto');
          } catch (err) {
            // bersihkan agar tidak ada case setengah jadi
            if (uploaded.length) await storage().remove(uploaded);
            await sb.from('cases').delete().eq('id', id);
            throw err;
          }
        }

        return { id, case_no: caseNo, status: 'OPEN' };
      },

      async setRawLog(id, text) {
        must(await sb.from('cases').update({ raw_log: text }).eq('id', id), 'simpan hasil OCR');
      },

      async saveAnalysis(id, analysis, sources) {
        must(
          await sb.from('cases').update({ analysis, sources, status: 'ANALYZED' }).eq('id', id),
          'simpan analisis'
        );
      },

      async close(id, fields) {
        const update = Object.fromEntries(CLOSE_FIELDS.map((f) => [f, fields[f] ?? '']));
        must(
          await sb.from('cases').update({
            ...update,
            status: 'CLOSED',
            closed_at: new Date().toISOString()
          }).eq('id', id),
          'tutup case'
        );
      },

      /** Signed URL sementara untuk <img src> (bucket bersifat privat). */
      async photoUrls(caseRow) {
        const paths = caseRow.photos || [];
        if (!paths.length) return [];

        const signed = must(
          await storage().createSignedUrls(paths, SIGNED_URL_TTL_SECONDS),
          'signed URL foto'
        );
        return signed.filter((s) => s.signedUrl).map((s) => s.signedUrl);
      },

      /** Isi biner foto (untuk OCR). */
      async photoBuffers(caseRow) {
        const buffers = [];
        for (const path of caseRow.photos || []) {
          const blob = must(await storage().download(path), 'unduh foto');
          buffers.push(Buffer.from(await blob.arrayBuffer()));
        }
        return buffers;
      }
    },

    history: Object.assign(history, {
      async add({ case_id, event, user_id = null, data = {} }) {
        if (!history.ready) return;
        if (!HISTORY_EVENTS.includes(event)) throw new Error(`Event riwayat tidak dikenal: ${event}`);
        must(
          await sb.from('case_history').insert({ case_id: Number(case_id), event, user_id, data: data ?? {} }),
          'simpan riwayat'
        );
      },

      /** Riwayat satu case, urut dari yang paling lama. */
      async list(caseId) {
        if (!history.ready) return [];
        const rows = must(
          await sb.from('case_history')
            .select('id, case_id, event, user_id, data, created_at, user:users(name)')
            .eq('case_id', Number(caseId))
            .order('id', { ascending: true }),
          'ambil riwayat'
        );
        return rows.map(({ user, ...r }) => ({
          ...r,
          id: Number(r.id),
          case_id: Number(r.case_id),
          user_id: r.user_id == null ? null : Number(r.user_id),
          data: r.data ?? {},
          user_name: user?.name ?? null
        }));
      }
    }),

    /** Akses mentah, hanya untuk skrip migrasi. */
    raw: sb,
    bucket,

    async close() {}
  };
}
