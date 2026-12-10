import { createClient } from '@supabase/supabase-js';

// ---------------------------------------------------------------------------
// Supabase connection for RALLY.
//
// RALLY reuses Sai's existing Supabase project
// (sports-club-management-system, Mumbai ap-south-1) because the Free Plan
// allows only 2 active projects. RALLY data lives in its own table,
// public.rally_state, completely separate from the older Apex tables.
//
// The key below is the PUBLISHABLE (anon) key. It is designed to be shipped
// in frontend code: access is controlled by Row Level Security policies on
// the table, not by hiding this key. The service-role/secret key is never
// used or included anywhere in this project.
//
// On Vercel, set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the project
// environment variables; locally they can go in a .env file (see
// .env.example). The fallbacks keep `npm run dev` working with zero setup.
// ---------------------------------------------------------------------------

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://grdlmrilmjofgkqgbcbv.supabase.co';
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_geM5QjwwaJ0bBMJP2x4n2w_vuum3g0o';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// One row (id = 1) holds the whole club state as JSONB. The store loads it
// on start, adopts it when its version matches, and upserts on every change
// (debounced). See src/lib/store.jsx.
export const RALLY_STATE_TABLE = 'rally_state';
export const RALLY_STATE_ID = 1;
