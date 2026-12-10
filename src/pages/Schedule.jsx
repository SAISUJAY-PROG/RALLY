import { useMemo, useState } from 'react';
import { SPORTS, sportMeta, todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import { SessionForm } from '../components/forms.jsx';
import { SessionCard } from '../components/cards.jsx';
import { Avatar, ConfirmModal, Empty, Icon, fmtDate } from '../components/ui.jsx';

export default function Schedule() {
  const { db, update, toast, isAdmin, logActivity, notify } = useStore();
  const [view, setView] = useState('list'); // 'list' | 'calendar'
  const [sport, setSport] = useState('All');
  const [when, setWhen] = useState('upcoming'); // upcoming | past | all
  const [query, setQuery] = useState('');
  const [selectedDay, setSelectedDay] = useState(null);
  const [editing, setEditing] = useState(null); // session object or 'new'
  const [deleting, setDeleting] = useState(null);
  const [cursor, setCursor] = useState(() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; });

  const filtered = useMemo(() => db.sessions
    .filter((s) => sport === 'All' || s.sport === sport)
    .filter((s) => when === 'all' || (when === 'upcoming' ? s.date >= todayIso() : s.date < todayIso()))
    .filter((s) => !selectedDay || s.date === selectedDay)
    .filter((s) => (s.title + s.coach + s.venue).toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)),
  [db.sessions, sport, when, query, selectedDay]);

  const saveSession = (values) => {
    if (editing === 'new') {
      update((draft) => {
        draft.sessions.push({ id: uid('s'), registered: [], ...values });
        logActivity(draft, `New ${values.sport} session created for ${values.date}`);
        notify(draft, 'New training session', `${values.title} on ${fmtDate(values.date)}.`);
        return draft;
      });
      toast('Training session created. Members have been notified.');
    } else {
      update((draft) => {
        Object.assign(draft.sessions.find((s) => s.id === editing.id), values);
        logActivity(draft, `Session updated: ${values.title}`);
        notify(draft, 'Schedule updated', `${values.title} is now on ${fmtDate(values.date)}.`);
        return draft;
      });
      toast('Session updated. Members have been notified of the change.');
    }
    setEditing(null);
  };

  const deleteSession = (session) => {
    update((draft) => {
      draft.sessions = draft.sessions.filter((s) => s.id !== session.id);
      draft.attendance = draft.attendance.filter((a) => a.sessionId !== session.id);
      logActivity(draft, `Session cancelled: ${session.title}`);
      notify(draft, 'Session cancelled', `${session.title} on ${fmtDate(session.date)} has been cancelled.`);
      return draft;
    });
    toast('Session deleted and members notified.');
  };

  // ---- calendar maths ----
  const first = new Date(cursor.y, cursor.m, 1);
  const startOffset = (first.getDay() + 6) % 7; // Monday-first
  const daysInMonth = new Date(cursor.y, cursor.m + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const monthLabel = first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const moveMonth = (delta) => setCursor(({ y, m }) => {
    const d = new Date(y, m + delta, 1);
    return { y: d.getFullYear(), m: d.getMonth() };
  });
  const dayIso = (day) =>
    `${cursor.y}-${String(cursor.m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Training</span>
          <h1>Training schedule</h1>
          <p className="muted">{isAdmin ? 'Create and manage sessions for every sport.' : 'Find your sessions and register in one tap.'}</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setEditing('new')}>
            {Icon.plus} Create session
          </button>
        )}
      </div>

      <div className="toolbar">
        <div className="segmented">
          <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>List view</button>
          <button className={view === 'calendar' ? 'active' : ''} onClick={() => setView('calendar')}>Calendar view</button>
        </div>
        <select value={sport} onChange={(e) => setSport(e.target.value)} aria-label="Filter by sport">
          <option>All</option>
          {SPORTS.map((s) => <option key={s.name}>{s.name}</option>)}
        </select>
        <select value={when} onChange={(e) => setWhen(e.target.value)} aria-label="Filter by date">
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
          <option value="all">All dates</option>
        </select>
        <label className="search-box">
          <span className="meta-icon">{Icon.search}</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search coach, venue…" />
        </label>
        {selectedDay && (
          <button className="btn btn-ghost" onClick={() => setSelectedDay(null)}>
            {fmtDate(selectedDay)} ✕ clear
          </button>
        )}
      </div>

      {view === 'calendar' && (
        <section className="panel calendar-panel">
          <div className="calendar-head">
            <button className="icon-btn" onClick={() => moveMonth(-1)} aria-label="Previous month">←</button>
            <h2>{monthLabel}</h2>
            <button className="icon-btn" onClick={() => moveMonth(1)} aria-label="Next month">→</button>
          </div>
          <div className="calendar-grid calendar-weekdays">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="calendar-grid">
            {cells.map((day, i) => {
              if (!day) return <span key={`blank-${i}`} className="cal-cell blank" />;
              const date = dayIso(day);
              const daySessions = db.sessions.filter((s) => s.date === date && (sport === 'All' || s.sport === sport));
              return (
                <button key={date}
                  className={`cal-cell ${date === todayIso() ? 'today' : ''} ${selectedDay === date ? 'selected' : ''}`}
                  onClick={() => setSelectedDay(selectedDay === date ? null : date)}>
                  <strong>{day}</strong>
                  <span className="cal-dots">
                    {daySessions.slice(0, 4).map((s) => (
                      <i key={s.id} style={{ background: sportMeta(s.sport).color }} title={s.title} />
                    ))}
                  </span>
                  {daySessions.length > 0 && <small>{daySessions.length} session{daySessions.length > 1 ? 's' : ''}</small>}
                </button>
              );
            })}
          </div>
          <p className="hint">Tap a day to see only that day’s sessions below.</p>
        </section>
      )}

      {filtered.length
        ? (
          <div className="cards-grid">
            {filtered.map((s) => (
              <SessionCard key={s.id} session={s} onEdit={setEditing} onDelete={setDeleting} />
            ))}
          </div>
        )
        : (
          <Empty title="No sessions found"
            text="Try a different sport or date filter — or check back soon, new sessions are added every week."
            action={isAdmin
              ? <button className="btn btn-primary" onClick={() => setEditing('new')}>Create a session</button>
              : <button className="btn btn-ghost" onClick={() => { setSport('All'); setWhen('all'); setSelectedDay(null); setQuery(''); }}>Clear filters</button>} />
        )}

      {isAdmin && <AttendancePanel />}

      {editing && (
        <SessionForm
          initial={editing === 'new' ? undefined : editing}
          onSave={saveSession}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <ConfirmModal
          title="Delete this session?"
          text={`“${deleting.title}” on ${fmtDate(deleting.date)} will be removed and registered members notified.`}
          onConfirm={() => deleteSession(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}

function AttendancePanel() {
  const { db, update, toast, logActivity } = useStore();
  const pastSessions = db.sessions
    .filter((s) => s.date <= todayIso())
    .sort((a, b) => b.date.localeCompare(a.date));
  const [sessionId, setSessionId] = useState(pastSessions[0]?.id || '');
  const session = db.sessions.find((s) => s.id === sessionId);
  const [present, setPresent] = useState({});

  const members = session
    ? session.registered.map((id) => db.users.find((u) => u.id === id)).filter(Boolean)
    : [];

  const choose = (id) => {
    setSessionId(id);
    const s = db.sessions.find((x) => x.id === id);
    const initial = {};
    (s?.registered || []).forEach((memberId) => {
      const record = db.attendance.find((a) => a.sessionId === id && a.memberId === memberId);
      initial[memberId] = record ? record.present : true;
    });
    setPresent(initial);
  };

  const save = () => {
    if (!session) return;
    update((draft) => {
      members.forEach((member) => {
        const existing = draft.attendance.find(
          (a) => a.sessionId === session.id && a.memberId === member.id && a.date === session.date,
        );
        if (existing) existing.present = !!present[member.id];
        else draft.attendance.push({
          id: uid('at'), sessionId: session.id, memberId: member.id,
          date: session.date, present: !!present[member.id],
        });
      });
      logActivity(draft, `Attendance marked for ${session.title}`);
      return draft;
    });
    toast(`Attendance saved for ${session.title}.`);
  };

  return (
    <section className="panel">
      <div className="panel-head"><h2>Mark attendance</h2></div>
      {!pastSessions.length
        ? <Empty title="No completed sessions yet" text="Attendance can be marked once a session date has arrived." />
        : (
          <>
            <div className="toolbar">
              <select value={sessionId} onChange={(e) => choose(e.target.value)} aria-label="Choose session">
                {pastSessions.map((s) => (
                  <option key={s.id} value={s.id}>{s.title} — {fmtDate(s.date)}</option>
                ))}
              </select>
              <button className="btn btn-primary" onClick={save} disabled={!members.length}>Save attendance</button>
            </div>
            {members.length
              ? members.map((member) => (
                <label key={member.id} className="check-row">
                  <input type="checkbox"
                    checked={present[member.id] ?? true}
                    onChange={(e) => setPresent((p) => ({ ...p, [member.id]: e.target.checked }))} />
                  <Avatar user={member} size={34} />
                  <span><strong>{member.name}</strong><small>{member.sport}</small></span>
                  <span className={`badge ${present[member.id] ?? true ? 'badge-green' : 'badge-coral'}`}>
                    {present[member.id] ?? true ? 'Present' : 'Absent'}
                  </span>
                </label>
              ))
              : <p className="muted">No members registered for this session.</p>}
          </>
        )}
    </section>
  );
}
