-- ===========================================================================
-- RALLY — Supabase schema
-- Sports Club Management System (SEE hackathon, Team C3-3)
-- ===========================================================================
-- How RALLY uses Supabase (honest design note):
--   The whole club state (users, coaches, schedule, events, announcements,
--   reviews, payments, enquiries, settings) is one JSON document. It is
--   stored in a single row (id = 1) of public.rally_state as JSONB.
--   The React app loads that row on start through Supabase's inbuilt REST
--   API (@supabase/supabase-js), adopts it when its version (__v) matches
--   the app version, and upserts it back (debounced ~600 ms) on every
--   change. If Supabase is unreachable the app keeps working from
--   localStorage and syncs again later — see src/lib/store.jsx.
--
--   This is a demo/hackathon design: one JSONB state row instead of many
--   normalized tables. Passwords inside the JSON are SHA-256 hashes only,
--   never plain text (see src/lib/password.js).
--
-- Setup: paste this whole file into the Supabase Dashboard SQL Editor
-- (Dashboard → SQL Editor → New query → Run). It is safe to re-run.
-- Full steps: supabase/README.md
-- ===========================================================================

-- 1. The state table ---------------------------------------------------------
create table if not exists public.rally_state (
  id         integer primary key,
  data       jsonb       not null,
  updated_at timestamptz not null default now()
);

comment on table public.rally_state is
  'RALLY club state: one row (id = 1), whole app state as JSONB, synced by the React app via the Supabase REST API.';
comment on column public.rally_state.data is
  'Club state JSON: users, coaches, sessions, events, announcements, reviews, payments, enquiries, settings, __v version.';
comment on column public.rally_state.updated_at is
  'Last sync time, set by the app on every upsert.';

-- 2. Row Level Security ------------------------------------------------------
-- RLS is ON. The policies below are DEMO policies: they let the public
-- publishable/anon key read and upsert the single state row so the demo
-- works for anyone opening the live site, with no sign-up wall.
-- For a real production club this must be tightened (authenticated users
-- only, per-role policies, normalized tables) — do not reuse as-is.
alter table public.rally_state enable row level security;

drop policy if exists "rally_state demo read"   on public.rally_state;
drop policy if exists "rally_state demo insert" on public.rally_state;
drop policy if exists "rally_state demo update" on public.rally_state;

create policy "rally_state demo read"
  on public.rally_state
  for select
  to anon, authenticated
  using (true);

create policy "rally_state demo insert"
  on public.rally_state
  for insert
  to anon, authenticated
  with check (id = 1);

create policy "rally_state demo update"
  on public.rally_state
  for update
  to anon, authenticated
  using (id = 1)
  with check (id = 1);

-- No DELETE policy: the state row cannot be deleted through the API.

-- 3. Table privileges --------------------------------------------------------
-- Tables created with raw SQL need explicit grants for the API roles,
-- otherwise PostgREST returns 42501 (permission denied) even with RLS
-- policies in place.
grant select, insert, update on public.rally_state to anon, authenticated;

-- 4. Optional: seed the row --------------------------------------------------
-- Not required. If the row does not exist, the app upserts its built-in
-- seed state (src/lib/seed.js) on first load. See supabase/seed.sql for
-- what that seed contains and how to reset the demo data.
