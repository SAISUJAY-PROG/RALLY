import { useStore } from '../lib/store.jsx';
import { todayIso } from '../lib/seed.js';
import { Icon, SportBadge, fmtDate, fmtTime } from './ui.jsx';

// Shared register / cancel behaviour for sessions and events.
function useRegistration(kind) {
  const { db, update, toast, currentUser, logActivity, notify } = useStore();
  const collection = kind === 'session' ? 'sessions' : 'events';
  const label = kind === 'session' ? 'session' : 'event';

  const toggle = (item) => {
    const joined = item.registered.includes(currentUser.id);
    const capacity = kind === 'session' ? item.capacity : item.slots;
    if (!joined && item.registered.length >= capacity) {
      toast(`This ${label} is full.`, 'error');
      return;
    }
    update((draft) => {
      const target = draft[collection].find((x) => x.id === item.id);
      target.registered = joined
        ? target.registered.filter((id) => id !== currentUser.id)
        : [...target.registered, currentUser.id];
      logActivity(draft, `${currentUser.name} ${joined ? 'cancelled' : 'registered for'} ${item.title}`);
      if (!joined) {
        draft.notifications.unshift({
          id: `n-${Date.now()}`, title: 'Registration confirmed',
          body: `You are registered for ${item.title} on ${fmtDate(item.date)}.`,
          date: todayIso(), forRole: 'none', forUserId: currentUser.id, readBy: [],
        });
      }
      return draft;
    });
    toast(joined ? `Registration cancelled for ${item.title}.` : `You are in! Registered for ${item.title}.`);
  };
  return toggle;
}

export function SessionCard({ session, onEdit, onDelete }) {
  const { currentUser, isAdmin, db } = useStore();
  const memberNames = session.registered
    .map((id) => db.users.find((u) => u.id === id)?.name).filter(Boolean);
  const toggle = useRegistration('session');
  const joined = session.registered.includes(currentUser.id);
  const full = session.registered.length >= session.capacity;
  const past = session.date < todayIso();
  return (
    <article className="card session-card">
      <div className="card-top">
        <SportBadge sport={session.sport} />
        <span className="muted small">{session.level}</span>
      </div>
      <h3>{session.title}</h3>
      <p className="meta"><span className="meta-icon">{Icon.calendar}</span> {fmtDate(session.date)} · {fmtTime(session.time)}</p>
      <p className="meta"><span className="meta-icon">{Icon.pin}</span> {session.venue} · Coach {session.coach}</p>
      {session.details && <p className="muted">{session.details}</p>}
      <div className="slot-bar" aria-label={`${session.registered.length} of ${session.capacity} spots filled`}>
        <i style={{ width: `${Math.min(100, (session.registered.length / session.capacity) * 100)}%` }} />
      </div>
      <p className="muted small">
        {session.registered.length}/{session.capacity} spots filled
        {!past && !full && <> · {session.capacity - session.registered.length} spots left</>}
        {full && !joined ? ' · Full' : ''}
        {memberNames.length > 0 && <> · {memberNames.join(', ')}</>}
      </p>
      <div className="card-actions">
        {!isAdmin && !past && (
          <button className={`btn ${joined ? 'btn-ghost' : 'btn-primary'}`} disabled={full && !joined} onClick={() => toggle(session)}>
            {joined ? 'Cancel registration' : full ? 'Session full' : 'Register'}
          </button>
        )}
        {past && <span className="badge badge-muted">Completed</span>}
        {isAdmin && (
          <>
            <button className="btn btn-ghost" onClick={() => onEdit(session)}>Edit</button>
            <button className="btn btn-danger-ghost" onClick={() => onDelete(session)}>Delete</button>
          </>
        )}
      </div>
    </article>
  );
}

export function EventCard({ event, onEdit, onDelete }) {
  const { currentUser, isAdmin, db } = useStore();
  const toggle = useRegistration('event');
  const joined = event.registered.includes(currentUser.id);
  const full = event.registered.length >= event.slots;
  const past = event.date < todayIso();
  const names = event.registered
    .map((id) => db.users.find((u) => u.id === id)?.name)
    .filter(Boolean);
  return (
    <article className="card event-card">
      <div className="event-date">
        <strong>{new Date(event.date + 'T00:00:00').getDate()}</strong>
        <small>{new Date(event.date + 'T00:00:00').toLocaleDateString('en-IN', { month: 'short' })}</small>
      </div>
      <div className="event-body">
        <div className="card-top">
          <SportBadge sport={event.sport} />
          {past ? <span className="badge badge-muted">Past event</span>
            : joined ? <span className="badge badge-green">You are registered</span>
            : full ? <span className="badge badge-coral">Full</span>
            : <span className="badge badge-lime">{event.slots - event.registered.length} slots left</span>}
        </div>
        <h3>{event.title}</h3>
        <p className="meta"><span className="meta-icon">{Icon.clock}</span> {fmtDate(event.date)} · {fmtTime(event.time)}</p>
        <p className="meta"><span className="meta-icon">{Icon.pin}</span> {event.venue}</p>
        <p className="muted">{event.desc}</p>
        <div className="slot-bar"><i style={{ width: `${Math.min(100, (event.registered.length / event.slots) * 100)}%` }} /></div>
        <p className="muted small">
          {event.registered.length}/{event.slots} registered
          {names.length > 0 && <> · {names.join(', ')}</>}
        </p>
        <div className="card-actions">
          {!isAdmin && !past && (
            <button className={`btn ${joined ? 'btn-ghost' : 'btn-primary'}`} disabled={full && !joined} onClick={() => toggle(event)}>
              {joined ? 'Cancel registration' : full ? 'Event full' : 'Register now'}
            </button>
          )}
          {isAdmin && (
            <>
              <button className="btn btn-ghost" onClick={() => onEdit(event)}>Edit</button>
              <button className="btn btn-danger-ghost" onClick={() => onDelete(event)}>Delete</button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
