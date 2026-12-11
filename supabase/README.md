# RALLY — Supabase Setup

RALLY's backend is [Supabase](https://supabase.com): PostgreSQL storage
plus Supabase's **inbuilt REST API**, which the React app calls through
[`@supabase/supabase-js`](https://supabase.com/docs/reference/javascript).
In one line: **Vercel hosts the website, Supabase stores the data and
gives the API.**

## Files in this folder

| File | What it is |
| --- | --- |
| [`schema.sql`](schema.sql) | Creates `public.rally_state` (`id`, `data` jsonb, `updated_at`), enables Row Level Security, adds the demo policies and API grants. Safe to re-run. |
| [`seed.sql`](seed.sql) | Seed notes: demo data is seeded by the app ([`src/lib/seed.js`](../src/lib/seed.js)), not SQL — plus how to reset/inspect the cloud state. |
| [`README.md`](README.md) | This setup guide. |

Related code: [`src/lib/supabase.js`](../src/lib/supabase.js) (client +
project URL/key), [`src/lib/store.jsx`](../src/lib/store.jsx) (load /
adopt / upsert sync + localStorage fallback),
[`.env.example`](../.env.example) (environment variables),
[`docs/API.md`](../docs/API.md) (REST endpoints used),
[`docs/ARCHITECTURE.md`](../docs/ARCHITECTURE.md) (how it all fits).

## How the data is stored (honest design)

The whole club state — users, coaches, schedule, events, announcements,
reviews, payments, enquiries, settings — is **one JSON document in one
row** (`id = 1`) of `public.rally_state`, stored as JSONB. This is a
hackathon/demo design instead of many normalized tables:

- On load, the app fetches the row and adopts it when its version
  (`__v`) matches the app's `DB_VERSION`; otherwise it upserts its
  built-in seed state.
- Every change is upserted back, debounced ~600 ms.
- If Supabase is unreachable, the app keeps working from `localStorage`
  and syncs again later — the demo never breaks offline. The UI shows a
  "Supabase connected" status pill when sync is live.
- Passwords inside the JSON are SHA-256 hashes only, never plain text.

> ⚠️ The RLS policies in [`schema.sql`](schema.sql) are **demo
> policies**: the public publishable/anon key can read and upsert the
> single state row so anyone can open the live demo. A real production
> club would need authenticated-only, per-role policies and normalized
> tables. Never put the service-role/secret key in frontend code or
> `.env` — only the publishable/anon key belongs there.

## Setup steps (new Supabase project)

1. Create a project at [supabase.com](https://supabase.com) (any region;
   the live RALLY demo uses Mumbai `ap-south-1`).
2. Open **Dashboard → SQL Editor → New query**, paste the whole of
   [`schema.sql`](schema.sql), and click **Run**. You should see
   "Success. No rows returned".
3. (Optional) Read [`seed.sql`](seed.sql) — no seed SQL is needed; the
   app seeds the row itself on first load.
4. Copy your project URL and publishable/anon key from
   **Dashboard → Project Settings → API**, then configure the app:

   ```bash
   cp .env.example .env
   ```

   ```ini
   VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<your publishable/anon key>
   ```

   On [Vercel](https://vercel.com), set the same two variables in
   **Project → Settings → Environment Variables** and redeploy.
   (The repo ships with the live demo's defaults, so `npm run dev`
   works with zero setup — see
   [`src/lib/supabase.js`](../src/lib/supabase.js).)
5. Run the app (`npm install && npm run dev`), open it, and check the
   "Supabase connected" pill. In the Dashboard **Table Editor →
   `rally_state`** you should now see row `id = 1` with the club state
   JSON and a fresh `updated_at`.

## Verify from the terminal

```bash
curl "https://<your-project-ref>.supabase.co/rest/v1/rally_state?id=eq.1&select=id,updated_at" \
  -H "apikey: <your publishable/anon key>" \
  -H "Authorization: Bearer <your publishable/anon key>"
```

A `200` with one row means schema, RLS policies and grants are all
correct. Full endpoint list: [`docs/API.md`](../docs/API.md).
