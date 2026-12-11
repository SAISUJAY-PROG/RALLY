import { useMemo, useState } from 'react';
import { todayIso } from '../lib/seed.js';
import { recommendations } from '../lib/insights.js';
import { uid, useStore } from '../lib/store.jsx';
import { hashPassword } from '../lib/password.js';
import { AnnouncementForm, EventForm, MemberForm, SessionForm } from '../components/forms.jsx';
import { EventCard, SessionCard } from '../components/cards.jsx';
import {
  EnquiriesPanel, PaymentsTable, ReviewCard, avgRating,
} from '../components/sections.jsx';
import {
  Avatar, Empty, Field, Icon, SportBadge, Stars, StatCard, fmtDate, fmtMoney, fmtShort,
} from '../components/ui.jsx';

// Member dashboard only. The admin overview lives on the separate Admin
// webpage, which imports AdminDashboard / AdminSettings from here.
export default function Dashboard({ go }) {
  const { db, currentUser } = useStore();
  return <MemberDashboard db={db} me={currentUser} go={go} />;
}

function useQuickActions() {
  const { db, update, toast, logActivity, notify, currentUser } = useStore();
  const [modal, setModal] = useState(null); // 'member' | 'session' | 'event' | 'announcement'

  const saveMember = async (values) => {
    if (db.users.some((u) => u.email === values.email)) {
      toast('A member with this email already exists.', 'error');
      return;
    }
    const passwordHash = await hashPassword('member123');
    update((draft) => {
      draft.users.push({
        id: uid('u'), role: 'member', sports: [values.sport], joined: todayIso(),
        color: '#1d7a4f', passwordHash, ...values,
      });
      logActivity(draft, `${values.name} was added as a member (${values.sport})`);
      notify(draft, 'Welcome to the club', `${values.name} joined RALLY (${values.sport}).`);
      return draft;
    });
    setModal(null);
    toast(`${values.name} added to the club.`);
  };
  const saveSession = (values) => {
    update((draft) => {
      draft.sessions.push({ id: uid('s'), registered: [], ...values });
      logActivity(draft, `New ${values.sport} session created for ${fmtShort(values.date)}`);
      notify(draft, 'New training session', `${values.title} on ${fmtDate(values.date)}. Register from Schedule.`);
      return draft;
    });
    setModal(null);
    toast('Training session created. Members have been notified.');
  };
  const saveEvent = (values) => {
    update((draft) => {
      draft.events.push({ id: uid('e'), registered: [], ...values });
      logActivity(draft, `New event created: ${values.title}`);
      notify(draft, 'New event announced', `${values.title} on ${fmtDate(values.date)}. Registrations are open.`);
      return draft;
    });
    setModal(null);
    toast('Event created. Members have been notified.');
  };
  const saveAnnouncement = (values) => {
    update((draft) => {
      draft.announcements.unshift({
        id: uid('a'), date: todayIso(), author: currentUser.name, ...values,
      });
      logActivity(draft, `${currentUser.name} published “${values.title}”`);
      notify(draft, 'New announcement', values.title);
      return draft;
    });
    setModal(null);
    toast('Announcement published to the whole club.');
  };

  const modals = (
    <>
      {modal === 'member' && <MemberForm onSave={saveMember} onClose={() => setModal(null)} />}
      {modal === 'session' && <SessionForm onSave={saveSession} onClose={() => setModal(null)} />}
      {modal === 'event' && <EventForm onSave={saveEvent} onClose={() => setModal(null)} />}
      {modal === 'announcement' && <AnnouncementForm onSave={saveAnnouncement} onClose={() => setModal(null)} />}
    </>
  );
  return { open: setModal, modals };
}

export function AdminSettings() {
  const { db, update, toast } = useStore();
  const [form, setForm] = useState({ ...db.settings });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const save = (e) => {
    e.preventDefault();
    if (!/^[0-9]{10,15}$/.test(form.whatsapp.replace(/[^0-9]/g, ''))) {
      toast('Enter a valid WhatsApp number with country code (digits only).', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast('Enter a valid club email address.', 'error');
      return;
    }
    update((draft) => {
      draft.settings = { ...form, whatsapp: form.whatsapp.replace(/[^0-9]/g, '') };
      return draft;
    });
    toast('Club settings saved. WhatsApp and Gmail buttons now use these details.');
  };
  return (
    <section className="panel">
      <div className="panel-head"><h2>Club settings</h2></div>
      <p className="muted">These details power every WhatsApp / Gmail button and the contact page.</p>
      <form onSubmit={save} className="form-grid" noValidate>
        <Field label="Club WhatsApp number (with country code)">
          <input value={form.whatsapp} onChange={set('whatsapp')} placeholder="919113555879" />
        </Field>
        <Field label="Club email">
          <input type="email" value={form.email} onChange={set('email')} placeholder="psaisujay0420@gmail.com" />
        </Field>
        <Field label="Display phone">
          <input value={form.phone} onChange={set('phone')} placeholder="+91 9113555879" />
        </Field>
        <Field label="Opening hours">
          <input value={form.hours} onChange={set('hours')} />
        </Field>
        <Field label="Club address" wide>
          <input value={form.address} onChange={set('address')} />
        </Field>
        <div className="form-actions field-wide">
          <button className="btn btn-primary">Save club settings</button>
        </div>
      </form>
    </section>
  );
}

export function AdminDashboard({ db, go }) {
  const { open, modals } = useQuickActions();
  const today = todayIso();
  const members = db.users.filter((u) => u.role === 'member');
  const upcomingSessions = db.sessions.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const upcomingEvents = db.events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const present = db.attendance.filter((a) => a.present).length;
  const attendancePct = db.attendance.length ? Math.round((present / db.attendance.length) * 100) : null;
  const registrations = db.events.reduce((sum, e) => sum + e.registered.length, 0);
  const paidPayments = db.payments.filter((x) => x.status === 'Paid');
  const pendingPayments = db.payments.filter((x) => x.status === 'Pending');
  const revenue = paidPayments.reduce((sum, x) => sum + x.amount, 0);
  const newEnquiries = db.enquiries.filter((x) => x.status === 'New').length;
  const average = avgRating(db.reviews);
  const topReviews = [...db.reviews].sort((a, b) => b.rating - a.rating).slice(0, 2);

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Club overview</h1>
          <p className="muted">Everything happening at your club, at a glance.</p>
        </div>
        <div className="quick-actions">
          <button className="btn btn-primary" onClick={() => open('member')}>{Icon.plus} Add member</button>
          <button className="btn btn-forest" onClick={() => open('session')}>{Icon.plus} Session</button>
          <button className="btn btn-ghost" onClick={() => open('event')}>{Icon.plus} Event</button>
          <button className="btn btn-ghost" onClick={() => open('announcement')}>{Icon.plus} Announce</button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Registered members" value={members.length} sub={`${members.filter((m) => m.status === 'Active').length} active`} onClick={() => go('members')} />
        <StatCard label="Upcoming sessions" value={upcomingSessions.length} sub={upcomingSessions[0] ? `Next: ${fmtShort(upcomingSessions[0].date)}` : 'None scheduled'} accent="#b45309" onClick={() => go('schedule')} />
        <StatCard label="Upcoming events" value={upcomingEvents.length} sub={`${registrations} total registrations`} accent="#7c3aed" onClick={() => go('events')} />
        <StatCard label="Attendance" value={attendancePct === null ? '—' : `${attendancePct}%`} sub={db.attendance.length ? `${present}/${db.attendance.length} check-ins present` : 'No sessions yet'} accent="#0369a1" onClick={() => go('schedule')} />
      </div>

      <div className="stats-grid">
        <StatCard label="Revenue collected" value={fmtMoney(revenue)} sub={`${paidPayments.length} paid memberships`} accent="#1d7a4f" onClick={() => go('plans')} />
        <StatCard label="Pending payments" value={pendingPayments.length} sub={`${fmtMoney(pendingPayments.reduce((sum, x) => sum + x.amount, 0))} to collect`} accent="#e05f2a" onClick={() => go('plans')} />
        <StatCard label="New enquiries" value={newEnquiries} sub={`${db.enquiries.length} total from contact form`} accent="#b45309" onClick={() => go('contact')} />
        <StatCard label="Member rating" value={`${average ? average.toFixed(1) : '—'}★`} sub={`${db.reviews.length} reviews · ${db.coaches.length} coaches`} accent="#7c3aed" onClick={() => go('reviews')} />
      </div>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head"><h2>Next training sessions</h2>
            <button className="text-btn" onClick={() => go('schedule')}>View schedule →</button></div>
          {upcomingSessions.slice(0, 3).map((s) => (
            <div key={s.id} className="mini-row">
              <div><strong>{s.title}</strong><small>{fmtDate(s.date)} · {s.venue} · Coach {s.coach}</small></div>
              <SportBadge sport={s.sport} />
            </div>
          ))}
          {!upcomingSessions.length && <Empty title="No sessions scheduled" text="Create your first training session with the Session button above." />}
        </section>

        <section className="panel">
          <div className="panel-head"><h2>Recent announcements</h2>
            <button className="text-btn" onClick={() => go('announcements')}>Club Talk →</button></div>
          {db.announcements.slice(0, 3).map((a) => (
            <div key={a.id} className="mini-row">
              <div><strong>{a.title}</strong><small>{a.category} · {fmtShort(a.date)} · {a.author}</small></div>
            </div>
          ))}
        </section>
      </div>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head"><h2>Attendance overview</h2></div>
          <div className="attendance-bar"><i style={{ width: `${attendancePct ?? 0}%` }} /></div>
          <p className="muted">{db.attendance.length ? `${present} present out of ${db.attendance.length} recorded check-ins (${attendancePct}%).` : 'No sessions yet — attendance will appear after the first check-in.'}</p>
          {db.attendance.slice(0, 5).map((a) => {
            const member = db.users.find((u) => u.id === a.memberId);
            const session = db.sessions.find((s) => s.id === a.sessionId);
            if (!member) return null;
            return (
              <div key={a.id} className="mini-row">
                <div className="row-user"><Avatar user={member} size={34} />
                  <div><strong>{member.name}</strong><small>{a.title || session?.title || 'Training'} · {fmtShort(a.date)}</small></div>
                </div>
                <span className={`badge ${a.present ? 'badge-green' : 'badge-coral'}`}>{a.present ? 'Present' : 'Absent'}</span>
              </div>
            );
          })}
        </section>

        <section className="panel">
          <div className="panel-head"><h2>Recent club activity</h2></div>
          {db.activity.slice(0, 6).map((a) => (
            <div key={a.id} className="mini-row">
              <span className="activity-dot" />
              <div><span>{a.text}</span><small>{fmtShort(a.date)}</small></div>
            </div>
          ))}
        </section>
      </div>
      <div className="two-col">
        <section className="panel">
          <div className="panel-head"><h2>Recent payments</h2>
            <button className="text-btn" onClick={() => go('plans')}>Plans &amp; payments →</button></div>
          <PaymentsTable payments={db.payments} admin limit={5} />
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Club enquiries</h2>
            <button className="text-btn" onClick={() => go('contact')}>All enquiries →</button></div>
          <EnquiriesPanel limit={3} />
        </section>
      </div>

      <section className="panel">
        <div className="panel-head"><h2>Top member reviews</h2>
          <span className="rating-inline"><Stars rating={average} /> {average ? average.toFixed(1) : '—'} average</span>
          <button className="text-btn" onClick={() => go('reviews')}>All reviews →</button></div>
        <div className="cards-grid">
          {topReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
      </section>

      {modals}
    </>
  );
}

function MemberDashboard({ db, me, go }) {
  const today = todayIso();
  const mySessions = useMemo(
    () => db.sessions
      .filter((s) => s.date >= today && (s.registered.includes(me.id) || me.sports.includes(s.sport)))
      .sort((a, b) => a.date.localeCompare(b.date)),
    [db.sessions, me, today],
  );
  const upcomingEvents = db.events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const myAttendance = db.attendance.filter((a) => a.memberId === me.id);
  const present = myAttendance.filter((a) => a.present).length;
  const pct = myAttendance.length ? Math.round((present / myAttendance.length) * 100) : null;
  const myPayments = db.payments.filter((x) => x.memberId === me.id);
  const daysLeft = me.planExpiry
    ? Math.ceil((new Date(me.planExpiry) - new Date(today)) / 86400000) : null;
  const myCoaches = db.coaches.filter((c) => me.sports.includes(c.sport));

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Club Member</span>
          <h1>Welcome back, {me.name.split(' ')[0]}!</h1>
          <p className="muted">Here is what is happening in your club this week.</p>
        </div>
        <div className="quick-actions">
          <button className="btn btn-primary" onClick={() => go('schedule')}>My schedule</button>
          <button className="btn btn-ghost" onClick={() => go('events')}>Browse events</button>
          <button className="btn btn-ghost" onClick={() => go('announcements')}>Club Talk</button>
          <button className="btn btn-ghost" onClick={() => go('plans')}>My plan</button>
          <button className="btn btn-ghost" onClick={() => go('reviews')}>Reviews</button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="My upcoming sessions" value={mySessions.length} sub={mySessions[0] ? `Next: ${fmtShort(mySessions[0].date)}` : 'Register from Schedule'} onClick={() => go('schedule')} />
        <StatCard label="Events registered" value={db.events.filter((e) => e.registered.includes(me.id)).length} sub={`${upcomingEvents.length} upcoming events`} accent="#7c3aed" onClick={() => go('events')} />
        <StatCard label="My attendance" value={pct === null ? '—' : `${pct}%`} sub={myAttendance.length ? `${present}/${myAttendance.length} sessions present` : 'No sessions yet'} accent="#0369a1" onClick={() => go('profile')} />
        <StatCard label="Registered sports" value={me.sports.length} sub={me.sports.join(' · ')} accent="#b45309" onClick={() => go('profile')} />
      </div>

      <section className="panel ai-panel">
        <div className="panel-head"><h2>🤖 Smart recommendations for you</h2>
          <span className="ai-badge">AI Insights</span></div>
        <p className="muted small">Picked from your sports and what club members are joining.</p>
        {recommendations(db, me).map(({ session, reason }) => (
          <article className="list-row" key={session.id}>
            <div><strong>{session.title}</strong>
              <small>{fmtDate(session.date)} · {session.venue} · Coach {session.coach}</small>
              <small className="rec-reason">✨ {reason}</small></div>
            <button className="btn btn-primary" onClick={() => go('schedule')}>Register →</button>
          </article>
        ))}
      </section>

      <div className="two-col">
        <section className="panel membership-status">
          <div>
            <span className="eyebrow">My membership</span>
            <h2>{me.plan ? `${me.plan} plan` : 'No plan yet'}</h2>
            <p className="muted">
              {me.planExpiry
                ? daysLeft >= 0
                  ? `Valid till ${fmtDate(me.planExpiry)} · ${daysLeft} days left`
                  : `Expired on ${fmtDate(me.planExpiry)} — renew to keep training.`
                : 'Choose a plan to activate your membership.'}
            </p>
            <div className="card-actions">
              <button className="btn btn-primary" onClick={() => go('plans')}>
                {me.plan ? 'Renew / change plan' : 'Choose a plan'}
              </button>
              <button className="btn btn-ghost" onClick={() => go('profile')}>Payment history</button>
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Recent payments</h2>
            <button className="text-btn" onClick={() => go('plans')}>All payments →</button></div>
          {myPayments.length
            ? <PaymentsTable payments={myPayments} limit={3} />
            : <Empty title="No payments yet" text="Your membership payments will appear here." />}
        </section>
      </div>

      {myCoaches.length > 0 && (
        <section className="panel">
          <div className="panel-head"><h2>Your coaches</h2>
            <button className="text-btn" onClick={() => go('coaches')}>All coaches →</button></div>
          {myCoaches.map((c) => (
            <div key={c.id} className="mini-row">
              <div className="row-user"><Avatar user={{ name: c.name, color: c.color }} size={38} />
                <div><strong>{c.name}</strong><small>{c.sport} · {c.experience} yrs · {c.speciality}</small></div>
              </div>
              <SportBadge sport={c.sport} />
            </div>
          ))}
        </section>
      )}

      <section className="panel">
        <div className="panel-head"><h2>Your upcoming training</h2>
          <button className="text-btn" onClick={() => go('schedule')}>Full schedule →</button></div>
        {mySessions.length
          ? <div className="cards-grid">{mySessions.slice(0, 3).map((s) => <SessionCard key={s.id} session={s} />)}</div>
          : <Empty title="No sessions yet" text="Browse the schedule and register for your first session."
              action={<button className="btn btn-primary" onClick={() => go('schedule')}>Browse schedule</button>} />}
      </section>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head"><h2>Upcoming events</h2>
            <button className="text-btn" onClick={() => go('events')}>All events →</button></div>
          <div className="stack">
            {upcomingEvents.slice(0, 2).map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Latest announcements</h2>
            <button className="text-btn" onClick={() => go('announcements')}>Club Talk →</button></div>
          {db.announcements.slice(0, 4).map((a) => (
            <div key={a.id} className="announce-mini">
              <span className="badge badge-lime">{a.category}</span>
              <strong>{a.title}</strong>
              <p>{a.body}</p>
              <small>{fmtShort(a.date)} · {a.author}</small>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
