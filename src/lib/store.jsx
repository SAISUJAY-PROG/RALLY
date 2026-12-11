import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DB_VERSION, seedDb } from './seed.js';
import { RALLY_STATE_ID, RALLY_STATE_TABLE, supabase } from './supabase.js';
import { hashPassword } from './password.js';

// ---------------------------------------------------------------------------
// RALLY store, connected to Supabase.
//
// The app renders immediately from local seed/localStorage data, then syncs
// with Supabase in the background:
//   * On mount it fetches the single rally_state row (id = 1). If the row's
//     version (__v) matches this app version, the cloud data is adopted and
//     cached locally. If there is no row (or a stale version), the current
//     local db is upserted as the new cloud state.
//   * Every later change is upserted back, debounced by ~600ms.
//   * lastSyncedRef remembers the exact JSON last read from / written to the
//     cloud, so adopting cloud data never triggers a re-upsert loop.
//   * If Supabase is unreachable the app keeps working on localStorage —
//     the demo must never break offline. syncStatus tells the UI which
//     mode we are in: 'connecting' | 'connected' | 'local'.
// Passwords are only ever stored as SHA-256 hashes (see password.js).
// ---------------------------------------------------------------------------

// v5: Supabase sync + hashed passwords. Bumping the key discards older
// cached demo data (which still held plaintext passwords).
const DB_KEY = 'rally-db-v6';
const SESSION_KEY = 'rally-session-v2';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export const uid = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

// Fill in any collections added in newer versions (reviews, coaches, plans,
// payments, enquiries, ...) so older local/cloud data never crashes, and
// strip any legacy plaintext password field defensively.
function normalizeDb(parsed) {
  const fresh = seedDb();
  for (const key of Object.keys(fresh)) if (!parsed[key]) parsed[key] = fresh[key];
  // Settings is an object: merge key-by-key so new fields get defaults
  // while the admin's saved WhatsApp number / email are kept.
  parsed.settings = { ...fresh.settings, ...(parsed.settings || {}) };
  parsed.users = parsed.users.map((u) => {
    const { password, ...rest } = u;
    if (rest.role !== 'member' || rest.plan) return rest;
    const seeded = fresh.users.find((x) => x.id === rest.id);
    return {
      ...rest,
      plan: seeded?.plan || 'Monthly',
      planExpiry: seeded?.planExpiry
        || new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    };
  });
  parsed.__v = DB_VERSION;
  return parsed;
}

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.users)) return normalizeDb(parsed);
    }
  } catch { /* fall through to seed */ }
  return seedDb();
}

export function StoreProvider({ children }) {
  const [db, setDb] = useState(loadDb);
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem(SESSION_KEY));
  const [loginAlert, setLoginAlert] = useState(null); // user shown in the login-alert window
  const [toasts, setToasts] = useState([]);
  const [syncStatus, setSyncStatus] = useState('connecting');
  const toastId = useRef(0);

  // --- Supabase sync bookkeeping -------------------------------------------
  const dbRef = useRef(db);
  dbRef.current = db;
  const lastSyncedRef = useRef(null); // exact JSON last read from / written to cloud
  const cloudReadyRef = useRef(false); // initial fetch finished
  const dirtyRef = useRef(false); // local change made before initial fetch finished
  const syncTimerRef = useRef(null);

  const pushToCloud = useCallback(async (dbObj, { force = false } = {}) => {
    const json = JSON.stringify(dbObj);
    if (!force && json === lastSyncedRef.current) return; // nothing new to send
    try {
      const { error } = await supabase
        .from(RALLY_STATE_TABLE)
        .upsert({ id: RALLY_STATE_ID, data: dbObj, updated_at: new Date().toISOString() });
      if (error) throw error;
      lastSyncedRef.current = json;
      setSyncStatus('connected');
    } catch {
      // Offline or Supabase unreachable: keep working locally. The next
      // change (or reset) retries the upsert.
      setSyncStatus('local');
    }
  }, []);

  // Initial cloud load: adopt matching cloud data, otherwise seed the cloud.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data: row, error } = await supabase
          .from(RALLY_STATE_TABLE)
          .select('data')
          .eq('id', RALLY_STATE_ID)
          .maybeSingle();
        if (cancelled) return;
        if (error) throw error;
        cloudReadyRef.current = true;
        const cloud = row?.data;
        if (cloud && cloud.__v === DB_VERSION && Array.isArray(cloud.users) && !dirtyRef.current) {
          // Adopt cloud state. Remember its exact JSON so the debounced
          // upsert below sees "nothing new" and does not loop.
          lastSyncedRef.current = JSON.stringify(cloud);
          setDb(normalizeDb(JSON.parse(JSON.stringify(cloud))));
          setSyncStatus('connected');
        } else {
          // No row yet, a stale version, or the user already changed data
          // locally: make the cloud match what is on screen.
          await pushToCloud(dbRef.current, { force: true });
        }
      } catch {
        if (!cancelled) {
          cloudReadyRef.current = true;
          setSyncStatus('local');
        }
      }
    })();
    return () => { cancelled = true; };
  }, [pushToCloud]);

  // Persist locally on every change; upsert to Supabase debounced.
  useEffect(() => {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    if (!cloudReadyRef.current) return; // initial fetch decides adopt vs seed
    clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => pushToCloud(dbRef.current), 600);
    return () => clearTimeout(syncTimerRef.current);
  }, [db, pushToCloud]);

  useEffect(() => {
    if (currentUserId) localStorage.setItem(SESSION_KEY, currentUserId);
    else localStorage.removeItem(SESSION_KEY);
  }, [currentUserId]);

  const toast = useCallback((message, kind = 'success') => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  const currentUser = useMemo(
    () => db.users.find((u) => u.id === currentUserId) || null,
    [db.users, currentUserId],
  );

  // Generic immutable update + activity log + notification helpers.
  // Data is plain JSON, so a JSON clone is a safe deep copy everywhere.
  const update = useCallback((fn) => {
    dirtyRef.current = true;
    setDb((prev) => fn(JSON.parse(JSON.stringify(prev))));
  }, []);

  const logActivity = useCallback((draft, text) => {
    draft.activity.unshift({ id: uid('ac'), text, date: new Date().toISOString().slice(0, 10) });
    draft.activity = draft.activity.slice(0, 30);
  }, []);

  const notify = useCallback((draft, title, body, forRole = 'all') => {
    draft.notifications.unshift({
      id: uid('n'), title, body, forRole, readBy: [],
      date: new Date().toISOString().slice(0, 10),
    });
    draft.notifications = draft.notifications.slice(0, 60);
  }, []);

  // Portal-aware login: the member website only accepts members, the
  // separate Admin webpage only accepts the admin account. Correct
  // credentials on the wrong portal get clear guidance, not a session.
  // Passwords are compared as SHA-256 hashes; plaintext is never stored.
  const login = useCallback(async (email, password, options = {}) => {
    const hash = await hashPassword(password);
    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.passwordHash === hash,
    );
    if (!user) return { error: 'Invalid email or password. Check your details and try again.' };
    if (options.role && user.role !== options.role) {
      const door = { member: 'member website', coach: 'Coach page', admin: 'Admin page', owner: 'Owner page' };
      return {
        wrongPortal: true,
        wrongRole: user.role,
        error: `This is a ${user.role} account. Please sign in on the ${door[user.role] || 'correct'} page — each role has its own door in RALLY.`,
      };
    }
    setCurrentUserId(user.id);
    // Login-alert window (WhatsApp / Gmail ready-made buttons) — members only.
    if (!options.silent && user.role === 'member') setLoginAlert(user);
    return { user };
  }, [db.users]);

  const dismissLoginAlert = useCallback(() => setLoginAlert(null), []);

  // Forgot password (demo): generate a 6-digit code for an existing account.
  // There is no mail server in this build, so the Auth page shows the code
  // on screen (honestly labelled) and offers WhatsApp / Gmail send buttons.
  const requestPasswordReset = useCallback((email) => {
    const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) return { error: 'No account found with this email. Check the spelling or create an account.' };
    if (user.role !== 'member') return { error: `This is a ${user.role} account. Password reset here is for members — sign in from your role page.` };
    const code = String(Math.floor(100000 + Math.random() * 900000));
    return { user, code };
  }, [db.users]);

  const resetPassword = useCallback(async (email, newPassword) => {
    const passwordHash = await hashPassword(newPassword);
    let found = false;
    update((draft) => {
      const target = draft.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (target) { target.passwordHash = passwordHash; delete target.password; found = true; }
      return draft;
    });
    return found ? { ok: true } : { error: 'Account not found. Please request a new code.' };
  }, [update]);

  const register = useCallback(async ({ name, email, password, phone, sport, role = 'member' }) => {
    if (db.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      return { error: 'An account with this email already exists. Please sign in.' };
    }
    const user = {
      id: uid('u'), name: name.trim(), email: email.trim().toLowerCase(),
      passwordHash: await hashPassword(password),
      role: role === 'coach' ? 'coach' : 'member', phone: phone.trim(), sport, sports: [sport], status: 'Active',
      joined: new Date().toISOString().slice(0, 10), color: '#1d7a4f',
      plan: null, planExpiry: null,
    };
    update((draft) => {
      draft.users.push(user);
      logActivity(draft, `${user.name} joined the club as ${user.role} (${sport})`);
      notify(draft, `New ${user.role} joined`, `${user.name} joined RALLY as ${user.role} (${sport}).`, 'admin');
      return draft;
    });
    setCurrentUserId(user.id);
    if (user.role === 'member') setLoginAlert(user);
    return { user };
  }, [db.users, update, logActivity, notify]);

  const logout = useCallback(() => setCurrentUserId(null), []);

  // Reset restores the seed locally AND in Supabase, so every device
  // returns to the original sample club.
  const resetDemo = useCallback(async () => {
    const fresh = seedDb();
    localStorage.removeItem(DB_KEY);
    dirtyRef.current = true;
    setDb(fresh);
    await pushToCloud(fresh, { force: true });
    toast('Demo data has been reset to the original sample club.');
  }, [pushToCloud, toast]);

  const value = {
    db, update, toast, toasts, currentUser, login, register, logout,
    logActivity, notify, resetDemo, syncStatus,
    loginAlert, dismissLoginAlert, requestPasswordReset, resetPassword,
    isAdmin: currentUser?.role === 'admin',
    isCoach: currentUser?.role === 'coach',
    isOwner: currentUser?.role === 'owner',
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
