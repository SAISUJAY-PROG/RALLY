import { useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { Notifications, SyncStatus } from '../components/Layout.jsx';
import { EnquiriesPanel } from '../components/sections.jsx';
import { Avatar, Field, Icon, Logo, StatCard } from '../components/ui.jsx';
import { AdminDashboard, AdminSettings } from './Dashboard.jsx';
import Members from './Members.jsx';
import Schedule from './Schedule.jsx';
import Events from './Events.jsx';
import Announcements from './Announcements.jsx';
import Reviews from './Reviews.jsx';
import Membership from './Membership.jsx';
import { AIInsights } from '../components/Insights.jsx';

// ---------------------------------------------------------------------------
// RALLY Admin — a SEPARATE webpage from the member website.
// The member website is members-only; the club admin signs in here and
// manages everything (members, schedule, events, club talk, reviews,
// payments, enquiries, club settings) from this one console.
// ---------------------------------------------------------------------------

const SECTIONS = [
  { key: 'overview', label: 'Overview', icon: Icon.grid },
  { key: 'members', label: 'Members', icon: Icon.users },
  { key: 'schedule', label: 'Schedule', icon: Icon.calendar },
  { key: 'events', label: 'Events', icon: Icon.trophy },
  { key: 'clubtalk', label: 'Club Talk', icon: Icon.chat },
  { key: 'reviews', label: 'Reviews', icon: Icon.star },
  { key: 'payments', label: 'Payments', icon: Icon.card },
  { key: 'enquiries', label: 'Enquiries', icon: Icon.mail },
  { key: 'insights', label: 'AI Insights', icon: Icon.star },
  { key: 'settings', label: 'Club Settings', icon: Icon.check },
];

// Pages reused inside the console navigate with member-app route names;
// translate them into admin sections so the admin never leaves this page.
const ROUTE_TO_SECTION = {
  dashboard: 'overview',
  members: 'members',
  schedule: 'schedule',
  events: 'events',
  announcements: 'clubtalk',
  reviews: 'reviews',
  plans: 'payments',
  contact: 'enquiries',
  coaches: 'overview',
  profile: 'overview',
  landing: 'overview',
};

function AdminLogin({ go }) {
  const { login, currentUser, toast } = useStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const res = await login(form.email, form.password, { role: 'admin' });
    if (res.error) setErrors({ form: res.error, memberPortal: !!res.wrongPortal });
    else toast('Welcome to RALLY Admin.');
  };

  const demo = async () => {
    const creds = { email: 'admin@rally.club', password: 'admin123' };
    setForm(creds);
    const res = await login(creds.email, creds.password, { role: 'admin' });
    if (res.error) setErrors({ form: res.error });
    else toast('Welcome to RALLY Admin.');
  };

  return (
    <div className="auth-page admin-login-page">
      <div className="auth-side admin-side">
        <Logo light onClick={() => go('landing')} />
        <span className="admin-badge">Admin</span>
        <h2>RALLY<br /><em>Admin</em></h2>
        <p>The club office — members, schedules, events, payments, enquiries
          and settings, managed from one separate page.</p>
        <ul className="auth-points">
          <li>See every member, session and event</li>
          <li>Publish announcements to the whole club</li>
          <li>Track revenue, pending payments and enquiries</li>
          <li>Club WhatsApp / Gmail settings in one place</li>
        </ul>
      </div>

      <div className="auth-main">
        <button className="text-btn back-link" onClick={() => go('landing')}>← Back to website</button>
        <div className="auth-card">
          <h1>Admin login</h1>
          <p className="muted">This page is for the club admin only.
            Members sign in on the member website.</p>
          {currentUser && currentUser.role === 'member' && (
            <p className="form-error">
              You are signed in as member {currentUser.name}. Signing in here
              will switch this browser to the admin account.
            </p>
          )}
          <form onSubmit={submit} className="form-grid" noValidate>
            <Field label="Admin email" error={errors.email} wide>
              <input type="email" value={form.email} onChange={set('email')}
                placeholder="admin@rally.club" autoComplete="email" />
            </Field>
            <Field label="Password" error={errors.password} wide>
              <input type="password" value={form.password} onChange={set('password')}
                placeholder="Minimum 6 characters" autoComplete="current-password" />
            </Field>
            {errors.form && <p className="form-error field-wide">{errors.form}</p>}
            {errors.memberPortal && (
              <button type="button" className="btn btn-forest field-wide" onClick={() => go('auth')}>
                Go to member sign in →
              </button>
            )}
            <button className="btn btn-primary btn-lg field-wide">Sign in to Admin</button>
          </form>

          <div className="demo-box">
            <p><strong>Hackathon demo</strong> — one tap, no typing:</p>
            <div className="demo-actions demo-actions-single">
              <button className="btn btn-forest" onClick={demo}>
                Admin (demo)
                <small>admin@rally.club / admin123</small>
              </button>
            </div>
            <p className="admin-link-row">
              Are you a member?{' '}
              <button type="button" className="text-btn" onClick={() => go('auth')}>
                Member sign in →
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminEnquiries() {
  const { db } = useStore();
  const newCount = db.enquiries.filter((e) => e.status === 'New').length;
  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Club enquiries</h1>
          <p className="muted">Messages from the website contact form. Reply copies go to the
            club Gmail / WhatsApp ({db.settings.phone}).</p>
        </div>
      </div>
      <div className="stats-grid">
        <StatCard label="Total enquiries" value={db.enquiries.length} sub="From the contact form" />
        <StatCard label="Waiting for reply" value={newCount} sub="Marked New below" accent="#e05f2a" />
        <StatCard label="Handled" value={db.enquiries.length - newCount} sub="Marked Done" accent="#7c3aed" />
      </div>
      <section className="panel">
        <div className="panel-head"><h2>All enquiries</h2>
          <span className="muted small">{newCount} new</span></div>
        <EnquiriesPanel />
      </section>
    </>
  );
}

function AdminConsole({ go }) {
  const { db, currentUser, logout, toast } = useStore();
  const [section, setSection] = useState('overview');
  const goAdmin = (route) => setSection(ROUTE_TO_SECTION[route] || 'overview');

  const signOut = () => {
    logout();
    toast('Signed out of RALLY Admin.');
    go('landing');
  };

  const body = {
    overview: <AdminDashboard db={db} go={goAdmin} />,
    members: <Members go={goAdmin} />,
    schedule: <Schedule go={goAdmin} />,
    events: <Events go={goAdmin} />,
    clubtalk: <Announcements go={goAdmin} />,
    reviews: <Reviews go={goAdmin} />,
    payments: <Membership go={goAdmin} />,
    insights: (<><div className="page-head"><div><span className="eyebrow">Admin</span><h1>AI Insights 🤖</h1><p className="muted">Attendance-risk prediction, popular sessions and review sentiment — computed live.</p></div></div><AIInsights db={db} /></>),
    enquiries: <AdminEnquiries />,
    settings: (
      <>
        <div className="page-head">
          <div>
            <span className="eyebrow">Admin</span>
            <h1>Club settings</h1>
            <p className="muted">Contact details shown on the website and used by every
              WhatsApp / Gmail button.</p>
          </div>
        </div>
        <AdminSettings />
      </>
    ),
  }[section];

  return (
    <div className="shell admin-shell">
      <aside className="sidebar admin-sidebar">
        <Logo light onClick={() => go('landing')} />
        <span className="admin-badge">Admin</span>
        <p className="sidebar-tag">Club office — everything<br />in one page.</p>
        <nav className="side-nav">
          {SECTIONS.map((item) => (
            <button key={item.key} className={section === item.key ? 'active' : ''}
              onClick={() => setSection(item.key)}>
              <span className="nav-icon">{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-user">
          <Avatar user={currentUser} size={40} />
          <div>
            <strong>{currentUser.name}</strong>
            <small>Admin · {currentUser.email}</small>
          </div>
        </div>
        <SyncStatus />
        <button className="btn btn-lime btn-block" onClick={() => go('landing')}>
          View website (Home)
        </button>
        <button className="btn btn-outline-light btn-block" onClick={signOut}>
          Log out of Admin
        </button>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <div className="topbar-brand"><Logo onClick={() => go('landing')} /></div>
          <strong className="admin-topbar-title">RALLY Admin</strong>
          <div className="topbar-right">
            <span className="role-chip role-admin">Admin</span>
            <Notifications />
          </div>
        </header>
        <main className="page">{body}</main>
      </div>

      <nav className="bottom-nav">
        {SECTIONS.map((item) => (
          <button key={item.key} className={section === item.key ? 'active' : ''}
            onClick={() => setSection(item.key)}>
            <span className="nav-icon">{item.icon}</span>
            <small>{item.label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default function Admin({ go }) {
  const { currentUser } = useStore();
  // Only an admin session sees the console. Everyone else — visitors and
  // signed-in members alike — gets the admin login screen.
  return currentUser?.role === 'admin'
    ? <AdminConsole go={go} />
    : <AdminLogin go={go} />;
}
