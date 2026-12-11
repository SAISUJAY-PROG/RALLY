import { useState } from 'react';
import { todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import { RoleLogin } from '../components/RoleLogin.jsx';
import { Avatar, Empty, Field, Logo, SportBadge, StatCard, fmtDate, fmtTime } from '../components/ui.jsx';
import { SyncStatus } from '../components/Layout.jsx';

// Coach / Trainer page: own sessions, attendance marking, my members,
// post announcements. Separate door from member/admin/owner.
function CoachConsole({ go }) {
  const { db, currentUser, update, toast, logout, logActivity, notify } = useStore();
  const [section, setSection] = useState('sessions');
  const [announce, setAnnounce] = useState({ title: '', body: '' });

  const coachProfile = db.coaches.find((c) => c.id === currentUser.coachId)
    || db.coaches.find((c) => c.sport === currentUser.sport);
  const matchName = coachProfile?.match || currentUser.name;
  const mySessions = db.sessions
    .filter((s) => s.coach === matchName)
    .sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = mySessions.filter((s) => s.date >= todayIso());
  const myMembers = db.users.filter(
    (u) => u.role === 'member' && (u.sports || [u.sport]).includes(currentUser.sport));
  const memberById = Object.fromEntries(db.users.map((u) => [u.id, u]));

  const markAttendance = (session, memberId, present) => {
    update((draft) => {
      const existing = draft.attendance.find(
        (a) => a.sessionId === session.id && a.memberId === memberId);
      if (existing) existing.present = present;
      else draft.attendance.unshift({
        id: uid('at'), sessionId: session.id, memberId,
        title: session.title, sport: session.sport, date: session.date, present,
      });
      return draft;
    });
    toast(`${memberById[memberId]?.name || 'Member'} marked ${present ? 'present ✅' : 'absent'}. Saved to database.`);
  };

  const attendanceFor = (session, memberId) =>
    db.attendance.find((a) => a.sessionId === session.id && a.memberId === memberId)?.present;

  const postAnnouncement = (e) => {
    e.preventDefault();
    if (announce.title.trim().length < 3 || announce.body.trim().length < 5) {
      toast('Write a title and a short message first.', 'error');
      return;
    }
    update((draft) => {
      draft.announcements.unshift({
        id: uid('a'), title: announce.title.trim(), body: announce.body.trim(),
        category: 'Coach update', date: todayIso(), author: currentUser.name,
      });
      logActivity(draft, `Coach ${currentUser.name} published “${announce.title.trim()}”`);
      notify(draft, 'Coach announcement', announce.title.trim());
      return draft;
    });
    setAnnounce({ title: '', body: '' });
    toast('Announcement published to the whole club.');
  };

  const signOut = () => { logout(); toast('Signed out of Coach page.'); go('landing'); };

  return (
    <div className="shell">
      <aside className="sidebar">
        <Logo light onClick={() => go('landing')} />
        <span className="admin-badge">Coach</span>
        <p className="sidebar-tag">Your sessions, your squad,<br />your whistle.</p>
        <nav className="side-nav">
          {[['sessions', '🏃 My Sessions'], ['attendance', '✅ Mark Attendance'],
            ['members', '👥 My Members'], ['announce', '📣 Announce']].map(([key, label]) => (
            <button key={key} className={section === key ? 'active' : ''}
              onClick={() => setSection(key)}>{label}</button>
          ))}
        </nav>
        <div className="sidebar-user">
          <Avatar user={currentUser} size={40} />
          <div><strong>{currentUser.name}</strong>
            <small>Coach · {currentUser.sport}</small></div>
        </div>
        <SyncStatus />
        <button className="btn btn-lime btn-block" onClick={() => go('landing')}>View website</button>
        <button className="btn btn-outline-light btn-block" onClick={signOut}>Log out</button>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <div className="topbar-brand"><Logo onClick={() => go('landing')} /></div>
          <strong className="admin-topbar-title">RALLY Coach</strong>
          <span className="role-chip">Coach / Trainer</span>
        </header>
        <main className="page">
          <div className="page-head">
            <div>
              <span className="eyebrow">Coach dashboard</span>
              <h1>Namaste, Coach {currentUser.name.split(' ')[0]} 👋</h1>
              <p className="muted">{coachProfile
                ? `${coachProfile.speciality} · ${coachProfile.experience} years coaching ${coachProfile.sport}`
                : `${currentUser.sport} coach`}</p>
            </div>
            <SportBadge sport={currentUser.sport} />
          </div>

          <div className="stats-grid">
            <StatCard label="My upcoming sessions" value={upcoming.length} sub="Next sessions you lead" />
            <StatCard label="My members" value={myMembers.length} sub={`${currentUser.sport} squad`} accent="#7c3aed" />
            <StatCard label="Registered for my sessions"
              value={upcoming.reduce((n, s) => n + s.registered.length, 0)}
              sub="Across upcoming sessions" accent="#e05f2a" />
          </div>

          {section === 'sessions' && (
            <section className="panel">
              <div className="panel-head"><h2>My sessions</h2></div>
              {mySessions.length === 0
                ? <Empty title="No sessions yet" text="Sessions assigned to you will appear here." />
                : mySessions.map((s) => (
                  <article className="list-row" key={s.id}>
                    <div>
                      <strong>{s.title}</strong>
                      <small>{fmtDate(s.date)} · {fmtTime(s.time)} · {s.venue} · {s.level}</small>
                    </div>
                    <span className="chip">{s.registered.length}/{s.capacity} registered</span>
                  </article>
                ))}
            </section>
          )}

          {section === 'attendance' && (
            <section className="panel">
              <div className="panel-head"><h2>Mark attendance</h2>
                <span className="muted small">Saved to Supabase instantly</span></div>
              {mySessions.filter((s) => s.registered.length).map((s) => (
                <div className="attendance-block" key={s.id}>
                  <h3>{s.title} <small className="muted">{fmtDate(s.date)} · {fmtTime(s.time)}</small></h3>
                  {s.registered.map((memberId) => {
                    const present = attendanceFor(s, memberId);
                    return (
                      <div className="list-row" key={memberId}>
                        <span><Avatar user={memberById[memberId]} size={32} /> {memberById[memberId]?.name || memberId}</span>
                        <span className="card-actions">
                          <button className={`btn ${present === true ? 'btn-forest' : 'btn-ghost'}`}
                            onClick={() => markAttendance(s, memberId, true)}>Present</button>
                          <button className={`btn ${present === false ? 'btn-primary' : 'btn-ghost'}`}
                            onClick={() => markAttendance(s, memberId, false)}>Absent</button>
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </section>
          )}

          {section === 'members' && (
            <section className="panel">
              <div className="panel-head"><h2>My members ({currentUser.sport})</h2></div>
              {myMembers.map((m) => {
                const records = db.attendance.filter((a) => a.memberId === m.id);
                const pct = records.length
                  ? Math.round((records.filter((a) => a.present).length / records.length) * 100) : 0;
                return (
                  <article className="list-row" key={m.id}>
                    <span><Avatar user={m} size={36} /> <strong>{m.name}</strong>
                      <small> {m.status} · joined {fmtDate(m.joined)}</small></span>
                    <span className="chip">Attendance {pct}%</span>
                  </article>
                );
              })}
            </section>
          )}

          {section === 'announce' && (
            <section className="panel">
              <div className="panel-head"><h2>Post an announcement</h2></div>
              <form onSubmit={postAnnouncement} className="form-grid">
                <Field label="Title" wide>
                  <input value={announce.title} placeholder="e.g. Extra practice this Sunday"
                    onChange={(e) => setAnnounce({ ...announce, title: e.target.value })} />
                </Field>
                <Field label="Message" wide>
                  <textarea rows={4} value={announce.body}
                    placeholder="Tell your squad what, when and where…"
                    onChange={(e) => setAnnounce({ ...announce, body: e.target.value })} />
                </Field>
                <button className="btn btn-primary btn-lg field-wide">Publish to whole club</button>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default function Coach({ go }) {
  const { currentUser } = useStore();
  return currentUser?.role === 'coach'
    ? <CoachConsole go={go} />
    : <RoleLogin go={go} role="coach" demoLabel="Coach (Ravi Shankar)"
        title={<>Coach<br /><em>Page</em></>}
        tagline="The trainer's corner — your sessions, attendance marking and squad announcements."
        points={['See sessions you lead', 'Mark attendance in one tap',
          'Know your members and their consistency', 'Announce extra practice instantly']} />;
}
