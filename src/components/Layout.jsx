import { useMemo, useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { Avatar, Icon, Logo, fmtShort } from './ui.jsx';

const NAV = [
  { key: 'landing', label: 'Home', icon: Icon.home },
  { key: 'dashboard', label: 'Dashboard', icon: Icon.grid },
  { key: 'schedule', label: 'Schedule', icon: Icon.calendar },
  { key: 'events', label: 'Events', icon: Icon.trophy },
  { key: 'members', label: 'Members', icon: Icon.users },
  { key: 'announcements', label: 'Club Talk', icon: Icon.chat },
  { key: 'reviews', label: 'Reviews', icon: Icon.star },
  { key: 'coaches', label: 'Coaches', icon: Icon.whistle },
  { key: 'plans', label: 'Plans', icon: Icon.card },
  { key: 'contact', label: 'Contact', icon: Icon.mail },
  { key: 'profile', label: 'Profile', icon: Icon.user },
];

// Honest connection pill: cloud-synced, still connecting, or local-only.
export function SyncStatus() {
  const { syncStatus } = useStore();
  const label = syncStatus === 'connected'
    ? '☁️ Supabase connected'
    : syncStatus === 'connecting'
      ? 'Connecting to Supabase…'
      : 'Local demo data (Supabase unreachable)';
  return <p className={`sync-pill sync-${syncStatus}`}>{label}</p>;
}

export function Notifications() {
  const { db, update, currentUser } = useStore();
  const [open, setOpen] = useState(false);
  const mine = useMemo(
    () => db.notifications.filter(
      (n) => n.forRole === 'all' || n.forRole === currentUser.role || n.forUserId === currentUser.id,
    ),
    [db.notifications, currentUser],
  );
  const unread = mine.filter((n) => !n.readBy.includes(currentUser.id)).length;

  const markRead = (id) => update((draft) => {
    const n = draft.notifications.find((x) => x.id === id);
    if (n && !n.readBy.includes(currentUser.id)) n.readBy.push(currentUser.id);
    return draft;
  });
  const markAll = () => update((draft) => {
    draft.notifications.forEach((n) => {
      if (!n.readBy.includes(currentUser.id)) n.readBy.push(currentUser.id);
    });
    return draft;
  });

  return (
    <div className="notif-wrap">
      <button className="icon-btn bell" onClick={() => setOpen((o) => !o)} aria-label="Notifications">
        {Icon.bell}
        {unread > 0 && <span className="bell-badge">{unread}</span>}
      </button>
      {open && (
        <>
          <div className="notif-scrim" onClick={() => setOpen(false)} />
          <div className="notif-panel">
            <div className="notif-head">
              <strong>Notifications</strong>
              <button className="text-btn" onClick={markAll}>Mark all read</button>
            </div>
            {mine.length === 0 && <p className="muted pad">No notifications yet. Club updates will appear here.</p>}
            {mine.slice(0, 12).map((n) => {
              const isUnread = !n.readBy.includes(currentUser.id);
              return (
                <button key={n.id} className={`notif-item ${isUnread ? 'unread' : ''}`} onClick={() => markRead(n.id)}>
                  <span className="notif-dot" />
                  <span>
                    <strong>{n.title}</strong>
                    <small>{n.body}</small>
                    <em>{fmtShort(n.date)}</em>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// Member-website layout. The admin never uses this shell — admin has a
// separate Admin webpage (src/pages/Admin.jsx) with its own console.
export default function Layout({ route, go, children }) {
  const { currentUser, logout } = useStore();

  return (
    <div className="shell">
      <aside className="sidebar">
        <Logo light onClick={() => go('landing')} />
        <p className="sidebar-tag">Your Club, Your People,<br />Your Game.</p>
        <nav className="side-nav">
          {NAV.map((item) => (
            <button key={item.key} className={route === item.key ? 'active' : ''} onClick={() => go(item.key)}>
              <span className="nav-icon">{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-user">
          <Avatar user={currentUser} size={40} />
          <div>
            <strong>{currentUser.name}</strong>
            <small>Club Member</small>
          </div>
        </div>
        <SyncStatus />
        <button className="btn btn-outline-light btn-block"
          onClick={() => { logout(); go('landing'); }}>Log out</button>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <div className="topbar-brand"><Logo onClick={() => go('landing')} /></div>
          <div className="topbar-right">
            <span className="role-chip">Club Member</span>
            <Notifications />
            <button className="topbar-user" onClick={() => go('profile')} aria-label="Open profile">
              <Avatar user={currentUser} size={38} />
            </button>
          </div>
        </header>
        <main className="page">{children}</main>
      </div>

      <nav className="bottom-nav">
        {NAV.map((item) => (
          <button key={item.key} className={route === item.key ? 'active' : ''} onClick={() => go(item.key)}>
            <span className="nav-icon">{item.icon}</span>
            <small>{item.label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
