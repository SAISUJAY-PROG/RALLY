import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { seedDb } from './seed.js';

// ---------------------------------------------------------------------------
// RALLY demo store.
// There is no backend in this hackathon build: all data lives in the
// browser's localStorage so the demo works offline and survives refreshes.
// The shape mirrors a real API (users / sessions / events / ...) so it can be
// swapped for REST or Supabase calls later without changing the pages.
// ---------------------------------------------------------------------------

const DB_KEY = 'rally-db-v1';
const SESSION_KEY = 'rally-session-v1';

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
      // Fill in any collections added in newer versions.
      for (const key of Object.keys(fresh)) if (!parsed[key]) parsed[key] = fresh[key];
      return parsed;
    }
  } catch { /* fall through to seed */ }
  return seedDb();
}

export function StoreProvider({ children }) {
  const [db, setDb] = useState(loadDb);
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem(SESSION_KEY));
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

  const login = useCallback((email, password) => {
    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    if (!user) return { error: 'Invalid email or password. Try a demo account below.' };
    setCurrentUserId(user.id);
    return { user };
  }, [db.users]);

  const register = useCallback(({ name, email, password, phone, sport }) => {
    if (db.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      return { error: 'An account with this email already exists. Please sign in.' };
    }
    const user = {
      id: uid('u'), name: name.trim(), email: email.trim().toLowerCase(), password,
      role: 'member', phone: phone.trim(), sport, sports: [sport], status: 'Active',
      joined: new Date().toISOString().slice(0, 10), color: '#1d7a4f',
    };
    update((draft) => {
      draft.users.push(user);
      logActivity(draft, `${user.name} joined the club (${sport})`);
      notify(draft, 'New member joined', `${user.name} joined RALLY (${sport}).`, 'admin');
      return draft;
    });
    setCurrentUserId(user.id);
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
    isAdmin: currentUser?.role === 'admin',
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
