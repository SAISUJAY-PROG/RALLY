import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { seedDb } from './seed.js';

// ---------------------------------------------------------------------------
// RALLY demo store.
// There is no backend in this hackathon build: all data lives in the
// browser's localStorage so the demo works offline and survives refreshes.
// The shape mirrors a real API (users / sessions / events / ...) so it can be
// swapped for REST or Supabase calls later without changing the pages.
// ---------------------------------------------------------------------------

// v4: members-only main website + separate Admin webpage. Bumping the key
// discards older cached demo data (old admin person / role-switch state).
const DB_KEY = 'rally-db-v4';
const SESSION_KEY = 'rally-session-v2';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export const uid = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const fresh = seedDb();
      // Fill in any collections added in newer versions (reviews, coaches,
      // plans, payments, enquiries, ...) so returning users never crash.
      for (const key of Object.keys(fresh)) if (!parsed[key]) parsed[key] = fresh[key];
      // Settings is an object: merge key-by-key so new fields get defaults
      // while the admin's saved WhatsApp number / email are kept.
      parsed.settings = { ...fresh.settings, ...(parsed.settings || {}) };
      // Enrich members saved before membership plans existed.
      parsed.users = parsed.users.map((u) => {
        if (u.role !== 'member' || u.plan) return u;
        const seeded = fresh.users.find((x) => x.id === u.id);
        return {
          ...u,
          plan: seeded?.plan || 'Monthly',
          planExpiry: seeded?.planExpiry
            || new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
        };
      });
      return parsed;
    }
  } catch { /* fall through to seed */ }
  return seedDb();
}

export function StoreProvider({ children }) {
  const [db, setDb] = useState(loadDb);
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem(SESSION_KEY));
  const [loginAlert, setLoginAlert] = useState(null); // user shown in the login-alert window
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  useEffect(() => { localStorage.setItem(DB_KEY, JSON.stringify(db)); }, [db]);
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
  const update = useCallback((fn) => setDb((prev) => fn(JSON.parse(JSON.stringify(prev)))), []);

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
  const login = useCallback((email, password, options = {}) => {
    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    if (!user) return { error: 'Invalid email or password. Check your details and try again.' };
    if (options.role && user.role !== options.role) {
      return {
        wrongPortal: true,
        error: options.role === 'member'
          ? 'This is the admin account. Admins sign in on the Admin page, not the member website.'
          : 'This page is for the club admin only. Members sign in on the member website.',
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
    if (user.role === 'admin') return { error: 'Admins sign in on the Admin page. Use the Admin Login link instead.' };
    const code = String(Math.floor(100000 + Math.random() * 900000));
    return { user, code };
  }, [db.users]);

  const resetPassword = useCallback((email, newPassword) => {
    let found = false;
    update((draft) => {
      const target = draft.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (target) { target.password = newPassword; found = true; }
      return draft;
    });
    return found ? { ok: true } : { error: 'Account not found. Please request a new code.' };
  }, [update]);

  const register = useCallback(({ name, email, password, phone, sport }) => {
    if (db.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      return { error: 'An account with this email already exists. Please sign in.' };
    }
    const user = {
      id: uid('u'), name: name.trim(), email: email.trim().toLowerCase(), password,
      role: 'member', phone: phone.trim(), sport, sports: [sport], status: 'Active',
      joined: new Date().toISOString().slice(0, 10), color: '#1d7a4f',
      plan: null, planExpiry: null,
    };
    update((draft) => {
      draft.users.push(user);
      logActivity(draft, `${user.name} joined the club (${sport})`);
      notify(draft, 'New member joined', `${user.name} joined RALLY (${sport}).`, 'admin');
      return draft;
    });
    setCurrentUserId(user.id);
    setLoginAlert(user);
    return { user };
  }, [db.users, update, logActivity, notify]);

  const logout = useCallback(() => setCurrentUserId(null), []);

  const resetDemo = useCallback(() => {
    localStorage.removeItem(DB_KEY);
    setDb(seedDb());
    toast('Demo data has been reset to the original sample club.');
  }, [toast]);

  const value = {
    db, update, toast, toasts, currentUser, login, register, logout,
    logActivity, notify, resetDemo,
    loginAlert, dismissLoginAlert, requestPasswordReset, resetPassword,
    isAdmin: currentUser?.role === 'admin',
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
