# RALLY — API (Supabase inbuilt REST API)

RALLY has no custom backend server. The React app talks directly to
**Supabase's inbuilt REST API** (PostgREST) through
[`@supabase/supabase-js`](https://supabase.com/docs/reference/javascript),
configured in [`src/lib/supabase.js`](../src/lib/supabase.js) and used in
[`src/lib/store.jsx`](../src/lib/store.jsx). Schema and policies:
[`supabase/schema.sql`](../supabase/schema.sql); setup:
[`supabase/README.md`](../supabase/README.md).

Base URL: `https://grdlmrilmjofgkqgbcbv.supabase.co/rest/v1`
(override with `VITE_SUPABASE_URL` — see [`.env.example`](../.env.example)).
Every request sends the publishable/anon key as `apikey` and
`Authorization: Bearer <key>` headers; Row Level Security policies on
`public.rally_state` decide what is allowed.

## Endpoints used

### 1. Read club state (on app load)

```http
GET /rest/v1/rally_state?id=eq.1&select=data
```

```js
const { data: row } = await supabase
  .from('rally_state')
  .select('data')
  .eq('id', 1)
  .maybeSingle();
```

Returns the single state row's JSONB `data` (users, coaches, sessions,
events, announcements, reviews, payments, enquiries, settings, `__v`).
The app adopts it when `__v` matches its `DB_VERSION`.

### 2. Save club state (on every change, debounced ~600 ms)

```http
POST /rest/v1/rally_state
Prefer: resolution=merge-duplicates
Content-Type: application/json

{ "id": 1, "data": { "...whole club state..." }, "updated_at": "<ISO time>" }
```

```js
await supabase
  .from('rally_state')
  .upsert({ id: 1, data: dbObj, updated_at: new Date().toISOString() });
```

Upsert = insert row `id = 1` if missing, otherwise update it. This is
how attendance marks, bookings, reviews, payments and every other
change are saved to the database and retrieved by the next visitor.

## What is NOT used

- No custom REST/GraphQL server, no Vercel serverless functions.
- No Supabase Auth — demo logins are checked in the app against
  SHA-256 password hashes in the state JSON
  ([`src/lib/password.js`](../src/lib/password.js)).
- No DELETE: there is no delete RLS policy, so the state row cannot be
  removed through the API (reset is done from the app or SQL Editor —
  see [`supabase/seed.sql`](../supabase/seed.sql)).
- The service-role/secret key is never used anywhere in this project.

## Try it

```bash
curl "https://grdlmrilmjofgkqgbcbv.supabase.co/rest/v1/rally_state?id=eq.1&select=id,updated_at" \
  -H "apikey: <publishable/anon key from .env.example>" \
  -H "Authorization: Bearer <publishable/anon key from .env.example>"
```
