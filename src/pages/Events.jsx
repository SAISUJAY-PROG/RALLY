import { useMemo, useState } from 'react';
import { SPORTS, todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import { EventForm } from '../components/forms.jsx';
import { EventCard } from '../components/cards.jsx';
import { ConfirmModal, Empty, Icon, fmtDate } from '../components/ui.jsx';

export default function Events() {
  const { db, update, toast, isAdmin, logActivity, notify } = useStore();
  const [tab, setTab] = useState('upcoming');
  const [sport, setSport] = useState('All');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const upcoming = db.events.filter((e) => e.date >= todayIso());
  const past = db.events.filter((e) => e.date < todayIso());
  const list = useMemo(() => (tab === 'upcoming' ? upcoming : past)
    .filter((e) => sport === 'All' || e.sport === sport)
    .filter((e) => (e.title + e.venue + e.desc).toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => tab === 'upcoming'
      ? a.date.localeCompare(b.date)
      : b.date.localeCompare(a.date)),
  [db.events, tab, sport, query]);

  const saveEvent = (values) => {
    if (editing === 'new') {
      update((draft) => {
        draft.events.push({ id: uid('e'), registered: [], ...values });
        logActivity(draft, `New event created: ${values.title}`);
        notify(draft, 'New event announced', `${values.title} on ${fmtDate(values.date)}. Registrations are open.`);
        return draft;
      });
      toast('Event created. Members have been notified.');
    } else {
      update((draft) => {
        Object.assign(draft.events.find((e) => e.id === editing.id), values);
        logActivity(draft, `Event updated: ${values.title}`);
        notify(draft, 'Event updated', `${values.title} is on ${fmtDate(values.date)} at ${values.venue}.`);
        return draft;
      });
      toast('Event updated.');
    }
    setEditing(null);
  };

  const deleteEvent = (event) => {
    update((draft) => {
      draft.events = draft.events.filter((e) => e.id !== event.id);
      logActivity(draft, `Event removed: ${event.title}`);
      notify(draft, 'Event cancelled', `${event.title} has been removed from the calendar.`);
      return draft;
    });
    toast('Event deleted.');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Events &amp; tournaments</span>
          <h1>Club events</h1>
          <p className="muted">
            {isAdmin
              ? 'Create events, track registrations and keep slots under control.'
              : 'Register for tournaments and club days — slots update live.'}
          </p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setEditing('new')}>
            {Icon.plus} Create event
          </button>
        )}
      </div>

      <div className="toolbar">
        <div className="segmented">
          <button className={tab === 'upcoming' ? 'active' : ''} onClick={() => setTab('upcoming')}>
            Upcoming ({upcoming.length})
          </button>
          <button className={tab === 'past' ? 'active' : ''} onClick={() => setTab('past')}>
            Past ({past.length})
          </button>
        </div>
        <select value={sport} onChange={(e) => setSport(e.target.value)} aria-label="Filter by sport">
          <option>All</option>
          {SPORTS.map((s) => <option key={s.name}>{s.name}</option>)}
        </select>
        <label className="search-box">
          <span className="meta-icon">{Icon.search}</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search events…" />
        </label>
      </div>

      {list.length
        ? (
          <div className="cards-grid cards-grid-wide">
            {list.map((e) => (
              <EventCard key={e.id} event={e} onEdit={setEditing} onDelete={setDeleting} />
            ))}
          </div>
        )
        : (
          <Empty
            title={tab === 'upcoming' ? 'No upcoming events' : 'No past events'}
            text={tab === 'upcoming'
              ? 'Nothing matches right now. New tournaments are announced in Club Talk first.'
              : 'Completed events will be archived here.'}
            action={isAdmin && tab === 'upcoming'
              ? <button className="btn btn-primary" onClick={() => setEditing('new')}>Create an event</button>
              : undefined}
          />
        )}

      {editing && (
        <EventForm
          initial={editing === 'new' ? undefined : editing}
          onSave={saveEvent}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <ConfirmModal
          title="Delete this event?"
          text={`“${deleting.title}” and its ${deleting.registered.length} registrations will be removed.`}
          onConfirm={() => deleteEvent(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}
