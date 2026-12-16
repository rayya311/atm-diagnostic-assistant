-- =====================================================================
-- ATM Diagnostic Assistant - knowledge base PER KODE (lookup device + m_status)
-- Jalankan SEKALI di Supabase Dashboard > SQL Editor (setelah 002_case_history.sql).
-- Aman dijalankan ulang. Isi tabel: npm run kb:seed
--
-- Retrieval memakai LOOKUP berbasis kode, bukan embedding / similarity search.
-- Skema ini tidak memakai pgvector, kb_chunks, atau kolom embedding.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Normalisasi kunci (sama dengan kb/normalize.js)
--   device  : huruf besar, "-", "_" dan spasi ganda -> satu spasi
--   m_status: 1-3 karakter desimal/hex, huruf besar, minimal 2 digit ("4" -> "04")
-- ---------------------------------------------------------------------
create or replace function public.kb_norm_device(p text)
returns text language sql immutable as $$
  select upper(btrim(regexp_replace(coalesce(p, ''), '[-_[:space:]]+', ' ', 'g')))
$$;

create or replace function public.kb_norm_status(p text)
returns text language sql immutable as $$
  select case
    when upper(btrim(coalesce(p, ''))) ~ '^[0-9A-F]{1,3}$' then lpad(upper(btrim(p)), 2, '0')
    else null
  end
$$;

-- ---------------------------------------------------------------------
-- KB_ENTRIES
-- action: hanya dari tabel tindakan perusahaan; [] jika belum ada.
-- ---------------------------------------------------------------------
create table if not exists public.kb_entries (
  id           text primary key,
  device       text    not null,
  m_status     text    not null,
  description  text    not null,
  action       jsonb   not null default '[]'::jsonb,
  source       text,
  is_active    boolean not null default true,
  updated_by   text,
  updated_at   timestamptz not null default now(),
  constraint kb_entries_device_m_status_key unique (device, m_status),
  constraint kb_entries_action_is_array check (jsonb_typeof(action) = 'array')
);

create index if not exists kb_entries_lookup_idx
  on public.kb_entries (public.kb_norm_device(device), m_status)
  where is_active;

-- ---------------------------------------------------------------------
-- LOOKUP: satu entri AKTIF untuk device + m_status (0 baris jika tidak ada).
-- ---------------------------------------------------------------------
create or replace function public.find_kb_entry(p_device text, p_m_status text)
returns setof public.kb_entries
language sql stable as $$
  select *
  from public.kb_entries
  where is_active
    and public.kb_norm_device(device) = public.kb_norm_device(p_device)
    and m_status = public.kb_norm_status(p_m_status)
  limit 1
$$;

-- ---------------------------------------------------------------------
-- HASIL EKSTRAKSI LOG (dikonfirmasi teknisi sebelum diagnosis)
-- {device, m_status, t_code, m_data, waktu, confirmed, confirmed_by, ...}
-- ---------------------------------------------------------------------
alter table public.cases add column if not exists extraction jsonb;

-- Riwayat: event baru EXTRACTED (hasil ekstraksi dibuat / dikonfirmasi).
-- OCR tetap diizinkan agar riwayat lama masih valid.
alter table public.case_history drop constraint if exists case_history_event_check;
alter table public.case_history add constraint case_history_event_check
  check (event in ('CREATED', 'OCR', 'EXTRACTED', 'ANALYZED', 'CLOSED'));

-- ---------------------------------------------------------------------
-- KEAMANAN: hanya server (secret / service_role key).
-- ---------------------------------------------------------------------
alter table public.kb_entries enable row level security;
revoke all on public.kb_entries from anon, authenticated;

revoke execute on function public.find_kb_entry(text, text) from public, anon, authenticated;
grant execute on function public.find_kb_entry(text, text) to service_role;
