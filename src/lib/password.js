// Password hashing for the demo accounts.
//
// Club data now syncs to Supabase, so plaintext passwords must never be
// stored or synced. Only the SHA-256 hex digest (via the browser's
// crypto.subtle) is kept in the db. A production build would use Supabase
// Auth instead, which also adds salting and server-side verification.

export async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
