# RALLY — Architecture

**Vercel hosts the website, Supabase stores the data and gives the API.**

```
Browser ── React 18 + Vite SPA (hosted on Vercel, auto-deploy from GitHub main)
   │
   │  @supabase/supabase-js  →  Supabase inbuilt REST API (PostgREST)
   ▼
Supabase PostgreSQL ── public.rally_state (id = 1, data jsonb, updated_at)
   │
   └── unreachable/offline ──► localStorage fallback, syncs again later
```

## Layers

| Layer | Where | Notes |
| --- | --- | --- |
| UI / pages | [`src/pages/`](../src/pages), [`src/components/`](../src/components) | Four role doors — Member, Coach, Admin, Owner — each with its own login page and session; wrong-door logins are rejected. |
| App shell / routing | [`src/App.jsx`](../src/App.jsx), [`src/main.jsx`](../src/main.jsx) | Hash routing (`#login`, `#coach`, `#admin`, `#owner`, …). |
| State store | [`src/lib/store.jsx`](../src/lib/store.jsx) | Renders instantly from seed/localStorage, fetches the Supabase row, adopts it on version match, upserts changes debounced ~600 ms, exposes `syncStatus` for the "Supabase connected" pill. |
| Seed data | [`src/lib/seed.js`](../src/lib/seed.js) | Demo club state + `DB_VERSION`; see [`supabase/seed.sql`](../supabase/seed.sql). |
| Supabase client | [`src/lib/supabase.js`](../src/lib/supabase.js) | Project URL + publishable/anon key (env-overridable, see [`.env.example`](../.env.example)). |
| AI Insights | [`src/lib/insights.js`](../src/lib/insights.js), [`src/components/Insights.jsx`](../src/components/Insights.jsx) | Honest rule-based analytics (attendance risk, popular sports/time slots, review sentiment, recommendations) computed from club data — no external ML model. |
| Passwords | [`src/lib/password.js`](../src/lib/password.js) | SHA-256 hashes only, never plain text. |
| Database | [`supabase/schema.sql`](../supabase/schema.sql) | One JSONB state row + RLS demo policies + API grants. Setup: [`supabase/README.md`](../supabase/README.md). |
| API | [`docs/API.md`](API.md) | The two REST calls the app makes (select + upsert on `rally_state`). |
| Hosting | [Vercel](https://vercel.com) | Every push to `main` auto-deploys to [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app). |

## Data flow

1. **Load:** seed/localStorage renders immediately → fetch
   `rally_state?id=eq.1` → adopt cloud state if `__v` matches
   `DB_VERSION`, else upsert local seed as the new cloud state.
2. **Change:** any action (attendance, booking, review, payment…)
   updates local state, persists to `localStorage`, and upserts the
   whole state JSON to Supabase (debounced).
3. **Offline:** Supabase unreachable → app keeps working locally
   (`syncStatus = 'local'`); the next successful change re-syncs.

This single-JSONB-row design is a deliberate hackathon/demo trade-off:
simple, always consistent, easy to reset — a production club would use
normalized tables with per-role RLS. See the warning in
[`supabase/README.md`](../supabase/README.md).
