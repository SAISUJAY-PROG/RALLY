import { useState } from 'react';
import { SPORTS } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import { PaymentsTable } from '../components/sections.jsx';
import {
  Avatar, Empty, Field, SportBadge, StatusBadge, fmtDate, fmtMoney, fmtShort,
} from '../components/ui.jsx';

export default function Profile({ go }) {
  const { db, update, toast, currentUser, logout, resetDemo, logActivity } = useStore();
  const me = db.users.find((u) => u.id === currentUser.id) || currentUser;
  const [form, setForm] = useState({ name: me.name, phone: me.phone || '', sport: me.sport });
  const [sports, setSports] = useState(me.sports);
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const myAttendance = db.attendance
    .filter((a) => a.memberId === me.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const present = myAttendance.filter((a) => a.present).length;
  const pct = myAttendance.length ? Math.round((present / myAttendance.length) * 100) : null;
  const myEvents = db.events
    .filter((e) => e.registered.includes(me.id))
    .sort((a, b) => b.date.localeCompare(a.date));
  const mySessions = db.sessions.filter((s) => s.registered.includes(me.id));
  const myPayments = db.payments.filter((x) => x.memberId === me.id);
  const totalPaid = myPayments.filter((x) => x.status === 'Paid')
    .reduce((sum, x) => sum + x.amount, 0);

  const toggleSport = (name) =>
    setSports((list) => (list.includes(name) ? list.filter((s) => s !== name) : [...list, name]));

  const save = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Enter your full name.';
    if (form.phone && !/^[0-9+ -]{10,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number.';
    if (!sports.length) errs.sports = 'Pick at least one sport.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    update((draft) => {
      const target = draft.users.find((u) => u.id === me.id);
      target.name = form.name.trim();
      target.phone = form.phone.trim();
      target.sport = form.sport;
      target.sports = sports.includes(form.sport) ? sports : [form.sport, ...sports];
      logActivity(draft, `${target.name} updated their profile`);
      return draft;
    });
    toast('Profile updated.');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Profile</span>
          <h1>My profile</h1>
          <p className="muted">Your membership, attendance and event history in one place.</p>
        </div>
        <button className="btn btn-ghost" onClick={logout}>Log out</button>
      </div>

      <section className="card profile-hero">
        <Avatar user={me} size={84} />
        <div>
          <h2>{me.name}</h2>
          <p className="muted">
            {me.role === 'admin' ? 'Club Administrator' : 'Club Member'} · {me.email}{me.phone ? ` · ${me.phone}` : ''}
          </p>
          <div className="badge-row">
            <StatusBadge status={me.status} />
            {me.sports.map((s) => <SportBadge key={s} sport={s} />)}
          </div>
          <p className="muted small">Member since {fmtDate(me.joined)}
            {me.plan && <> · {me.plan} plan{me.planExpiry ? ` till ${fmtDate(me.planExpiry)}` : ''}</>}</p>
        </div>
        <div className="profile-stats">
          <div><strong>{pct === null ? '—' : `${pct}%`}</strong><small>{myAttendance.length ? `Attendance · ${present}/${myAttendance.length}` : 'No sessions yet'}</small></div>
          <div><strong>{mySessions.length}</strong><small>Sessions joined</small></div>
          <div><strong>{myEvents.length}</strong><small>Events joined</small></div>
        </div>
      </section>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head"><h2>Edit my information</h2></div>
          <form onSubmit={save} className="form-grid" noValidate>
            <Field label="Full name" error={errors.name} wide>
              <input value={form.name} onChange={set('name')} />
            </Field>
            <Field label="Email (cannot be changed)" wide>
              <input value={me.email} disabled />
            </Field>
            <Field label="Phone (optional)" error={errors.phone}>
              <input value={form.phone} onChange={set('phone')} />
            </Field>
            <Field label="Primary sport">
              <select value={form.sport} onChange={set('sport')}>
                {SPORTS.map((s) => <option key={s.name}>{s.name}</option>)}
              </select>
            </Field>
            <div className="field field-wide">
              <span>Registered sports</span>
              <div className="chip-picker">
                {SPORTS.map((s) => (
                  <button type="button" key={s.name}
                    className={`chip ${sports.includes(s.name) ? 'chip-on' : ''}`}
                    onClick={() => toggleSport(s.name)}>
                    {s.name}
                  </button>
                ))}
              </div>
              {errors.sports && <em className="field-error">{errors.sports}</em>}
            </div>
            <div className="form-actions field-wide">
              <button className="btn btn-primary">Save profile</button>
            </div>
          </form>
          <div className="demo-reset">
            <p className="hint">Demo controls: restore the original sample club data at any time.</p>
            <button className="btn btn-ghost" onClick={resetDemo}>Reset demo data</button>
          </div>
        </section>

        <div className="stack">
          <section className="panel">
            <div className="panel-head"><h2>Attendance history</h2>
              <button className="text-btn" onClick={() => go('schedule')}>Schedule →</button></div>
            <div className="attendance-bar"><i style={{ width: `${pct ?? 0}%` }} /></div>
            <p className="muted">{myAttendance.length ? `${present} present out of ${myAttendance.length} recorded sessions (${pct}%). Showing the latest ${Math.min(10, myAttendance.length)}.` : 'No sessions yet — your check-ins will appear here after training.'}</p>
            {myAttendance.length
              ? myAttendance.slice(0, 10).map((a) => {
                const session = db.sessions.find((s) => s.id === a.sessionId);
                return (
                  <div key={a.id} className="mini-row">
                    <div><strong>{a.title || session?.title || 'Training session'}</strong>
                      <small>{a.sport ? `${a.sport} · ` : ''}{fmtDate(a.date)}</small></div>
                    <span className={`badge ${a.present ? 'badge-green' : 'badge-coral'}`}>
                      {a.present ? 'Present' : 'Absent'}
                    </span>
                  </div>
                );
              })
              : <Empty title="No attendance yet" text="Your check-ins will appear here after sessions." />}
          </section>

          <section className="panel">
            <div className="panel-head"><h2>Event participation</h2>
              <button className="text-btn" onClick={() => go('events')}>Events →</button></div>
            {myEvents.length
              ? myEvents.map((e) => (
                <div key={e.id} className="mini-row">
                  <div><strong>{e.title}</strong><small>{fmtShort(e.date)} · {e.venue}</small></div>
                  <SportBadge sport={e.sport} />
                </div>
              ))
              : <Empty title="No events yet" text="Register for a tournament from the Events page."
                  action={<button className="btn btn-primary" onClick={() => go('events')}>Browse events</button>} />}
          </section>
        </div>
      </div>

      <div className="two-col">
        <section className="panel membership-status">
          <div>
            <span className="eyebrow">Membership</span>
            <h2>{me.plan ? `${me.plan} plan` : 'No plan yet'}</h2>
            <p className="muted">
              {me.planExpiry
                ? `Valid till ${fmtDate(me.planExpiry)} · status ${me.status} · ${fmtMoney(totalPaid)} paid in total`
                : 'Choose a membership plan to activate training and event registration.'}
            </p>
            <div className="card-actions">
              <button className="btn btn-primary" onClick={() => go('plans')}>
                {me.plan ? 'Renew / change plan' : 'Choose a plan'}
              </button>
              <button className="btn btn-ghost" onClick={() => go('reviews')}>Review the club</button>
              <button className="btn btn-ghost" onClick={() => go('contact')}>Contact club office</button>
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Payment history</h2>
            <button className="text-btn" onClick={() => go('plans')}>Plans →</button></div>
          {myPayments.length
            ? <PaymentsTable payments={myPayments} />
            : <Empty title="No payments yet" text="Membership payments will be recorded here." />}
        </section>
      </div>
    </>
  );
}
