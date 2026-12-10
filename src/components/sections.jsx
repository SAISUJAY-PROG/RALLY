import { useState } from 'react';
import { todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import {
  Avatar, ConfirmModal, Empty, Field, Icon, Modal, SportBadge, Stars,
  fmtDate, fmtMoney, fmtShort, gmailLink, waLink,
} from './ui.jsx';

/* Shared building blocks used by the landing page and the app pages:
   reviews, coaches, membership plans, contact + enquiries, payments and
   the login-alert window. */

export const avgRating = (reviews) =>
  reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

export function ReviewCard({ review, onDelete }) {
  return (
    <article className="card review-card">
      <div className="card-top">
        <Stars rating={review.rating} />
        <SportBadge sport={review.sport} />
      </div>
      <h3>{review.title}</h3>
      <p className="muted">{review.text}</p>
      <div className="review-foot">
        <Avatar user={{ name: review.name, color: review.color || '#1d7a4f' }} size={38} />
        <div>
          <strong>{review.name}</strong>
          <small>{review.sport} member · {fmtShort(review.date)}</small>
        </div>
        {onDelete && (
          <button className="text-btn danger-text" onClick={() => onDelete(review)}>Delete</button>
        )}
      </div>
    </article>
  );
}

export function CoachCard({ coach, sessions }) {
  const { db } = useStore();
  const mine = sessions || db.sessions.filter((s) => s.coach === coach.match);
  const upcoming = mine.filter((s) => s.date >= todayIso())
    .sort((a, b) => a.date.localeCompare(b.date));
  const membersCoached = new Set(mine.flatMap((s) => s.registered)).size;
  return (
    <article className="card coach-card">
      <div className="member-head">
        <Avatar user={{ name: coach.name, color: coach.color }} size={58} />
        <div>
          <h3>{coach.name}</h3>
          <SportBadge sport={coach.sport} />
        </div>
      </div>
      <p className="muted">{coach.bio}</p>
      <div className="coach-facts">
        <span><strong>{coach.experience} yrs</strong><small>Experience</small></span>
        <span><strong>{mine.length}</strong><small>Sessions</small></span>
        <span><strong>{membersCoached}</strong><small>Members coached</small></span>
      </div>
      <p className="meta"><span className="meta-icon">{Icon.star}</span> Speciality: {coach.speciality}</p>
      {upcoming[0]
        ? <p className="meta"><span className="meta-icon">{Icon.calendar}</span>
            Next: {upcoming[0].title} · {fmtShort(upcoming[0].date)}</p>
        : <p className="meta"><span className="meta-icon">{Icon.calendar}</span> New sessions announced soon</p>}
      <div className="card-actions">
        <a className="btn btn-forest" target="_blank" rel="noreferrer"
          href={waLink(db.settings.whatsapp, `Hi RALLY Sports Club, I want to contact Coach ${coach.name} (${coach.sport}) about training. Please connect me with the coach.`)}>
          Message via club WhatsApp
        </a>
      </div>
    </article>
  );
}

const addMonths = (isoDate, months) => {
  const d = new Date(isoDate + 'T00:00:00');
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
};

/* Membership plan cards. On the landing page `onChoose` sends visitors to
   sign in; inside the app choosing a plan opens a confirm window, records
   a payment and updates the member's plan + expiry. */
export function PlanCards({ onChoose }) {
  const { db, update, toast, currentUser, isAdmin, logActivity, notify } = useStore();
  const [confirming, setConfirming] = useState(null);

  const choose = (plan) => {
    if (onChoose) { onChoose(plan); return; }
    if (!currentUser) return;
    setConfirming(plan);
  };

  const pay = () => {
    const plan = confirming;
    const today = todayIso();
    const base = currentUser.planExpiry && currentUser.planExpiry > today
      ? currentUser.planExpiry : today;
    const newExpiry = addMonths(base, plan.months);
    update((draft) => {
      const me = draft.users.find((u) => u.id === currentUser.id);
      me.plan = plan.name;
      me.planExpiry = newExpiry;
      me.status = 'Active';
      draft.payments.unshift({
        id: uid('p'), memberId: me.id, memberName: me.name, plan: plan.name,
        amount: plan.price, date: today, status: 'Paid', method: 'UPI (demo)',
      });
      logActivity(draft, `${me.name} chose the ${plan.name} plan (${fmtMoney(plan.price)})`);
      notify(draft, 'Membership payment received',
        `${me.name} paid ${fmtMoney(plan.price)} for the ${plan.name} plan.`, 'admin');
      draft.notifications.unshift({
        id: uid('n'), title: 'Membership updated',
        body: `Your ${plan.name} plan is active until ${fmtDate(newExpiry)}.`,
        date: today, forRole: 'none', forUserId: me.id, readBy: [],
      });
      return draft;
    });
    setConfirming(null);
    toast(`${plan.name} plan activated until ${fmtDate(newExpiry)}. Payment recorded.`);
  };

  return (
    <>
      <div className="plan-grid">
        {db.plans.map((plan) => {
          const isCurrent = currentUser?.plan === plan.name;
          return (
            <article key={plan.id} className={`card plan-card ${plan.featured ? 'plan-featured' : ''}`}>
              {plan.featured && <span className="plan-flag">Most popular</span>}
              <h3>{plan.name}</h3>
              <p className="plan-price">{fmtMoney(plan.price)}
                <small> / {plan.months === 1 ? 'month' : plan.months === 3 ? '3 months' : 'year'}</small>
              </p>
              <p className="muted">{plan.tagline}</p>
              <ul className="plan-benefits">
                {plan.benefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
              {isAdmin && !onChoose
                ? <button className="btn btn-ghost btn-block" disabled>Members choose this plan</button>
                : (
                  <button className={`btn btn-block ${plan.featured ? 'btn-lime' : 'btn-primary'}`}
                    onClick={() => choose(plan)}>
                    {isCurrent ? `Renew ${plan.name}` : `Choose ${plan.name}`}
                  </button>
                )}
              {isCurrent && currentUser.planExpiry && (
                <p className="hint plan-current">Your current plan · valid till {fmtDate(currentUser.planExpiry)}</p>
              )}
            </article>
          );
        })}
      </div>
      {confirming && (
        <Modal title={`Confirm ${confirming.name} plan`} onClose={() => setConfirming(null)}>
          <p className="muted">
            {currentUser.name}, you are choosing the <strong>{confirming.name}</strong> plan
            for <strong>{fmtMoney(confirming.price)}</strong>
            ({confirming.months} month{confirming.months > 1 ? 's' : ''}).
            {currentUser.planExpiry && currentUser.planExpiry > todayIso()
              ? ` It extends your current membership (valid till ${fmtDate(currentUser.planExpiry)}).`
              : ' It starts today.'}
          </p>
          <p className="hint">Demo checkout — no real money moves. A payment record is created
            and your membership expiry updates immediately.</p>
          <div className="form-actions">
            <button className="btn btn-ghost" onClick={() => setConfirming(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={pay}>
              Pay {fmtMoney(confirming.price)} (demo)
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

export function PaymentsTable({ payments, admin = false, limit }) {
  const { update, toast } = useStore();
  const rows = limit ? payments.slice(0, limit) : payments;
  const toggleStatus = (payment) => {
    const next = payment.status === 'Paid' ? 'Pending' : 'Paid';
    update((draft) => {
      const target = draft.payments.find((p) => p.id === payment.id);
      if (target) target.status = next;
      return draft;
    });
    toast(`Payment by ${payment.memberName} marked ${next}.`);
  };
  if (!rows.length) {
    return <Empty title="No payments yet" text="Membership payments will appear here." />;
  }
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr><th>Member</th><th>Plan</th><th>Amount</th><th>Date</th><th>Method</th><th>Status</th>{admin && <th>Action</th>}</tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id}>
              <td><strong>{p.memberName}</strong></td>
              <td>{p.plan}</td>
              <td>{fmtMoney(p.amount)}</td>
              <td>{fmtShort(p.date)}</td>
              <td>{p.method}</td>
              <td><span className={`badge ${p.status === 'Paid' ? 'badge-green' : 'badge-coral'}`}>{p.status}</span></td>
              {admin && (
                <td>
                  <button className="text-btn" onClick={() => toggleStatus(p)}>
                    Mark {p.status === 'Paid' ? 'pending' : 'paid'}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContactSection() {
  const { db, update, toast, currentUser, logActivity, notify } = useStore();
  const settings = db.settings;
  const [form, setForm] = useState({
    name: currentUser?.name || '', email: currentUser?.email || '',
    phone: currentUser?.phone || '', topic: 'Membership', message: '',
  });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (form.phone && !/^[0-9+ -]{10,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number.';
    if (form.message.trim().length < 10) errs.message = 'Write your message (10+ characters).';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    update((draft) => {
      draft.enquiries.unshift({
        id: uid('en'), name: form.name.trim(), email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(), topic: form.topic, message: form.message.trim(),
        date: todayIso(), status: 'New',
      });
      logActivity(draft, `New enquiry from ${form.name.trim()} (${form.topic})`);
      notify(draft, 'New club enquiry',
        `${form.name.trim()} asked about ${form.topic}: “${form.message.trim().slice(0, 80)}”`, 'admin');
      return draft;
    });
    setForm((f) => ({ ...f, message: '' }));
    toast('Enquiry sent! The club office will get back to you soon.');
  };

  return (
    <div className="two-col contact-grid">
      <section className="panel contact-info">
        <h2>{settings.clubName}</h2>
        <p className="meta"><span className="meta-icon">{Icon.pin}</span> {settings.address}</p>
        <p className="meta"><span className="meta-icon">{Icon.phone}</span> {settings.phone}</p>
        <p className="meta"><span className="meta-icon">{Icon.mail}</span> {settings.email}</p>
        <p className="meta"><span className="meta-icon">{Icon.clock}</span> {settings.hours}</p>
        <p className="muted">Questions about membership, trials, coaching or events?
          Message us instantly, or send the enquiry form and we will reply.</p>
        <div className="card-actions">
          <a className="btn btn-forest" target="_blank" rel="noreferrer"
            href={waLink(settings.whatsapp, 'Hi RALLY Sports Club! I have a question about membership / training.')}>
            WhatsApp the club
          </a>
          <a className="btn btn-ghost" target="_blank" rel="noreferrer"
            href={gmailLink(settings.email, 'Enquiry — RALLY Sports Club',
              'Hi RALLY Sports Club,\n\nI have a question about membership / training.\n\nThanks!')}>
            Email via Gmail
          </a>
        </div>
        <p className="hint">These buttons open WhatsApp / Gmail with the message ready —
          you tap send. Automatic sending would need the WhatsApp Business API / a mail service.</p>
      </section>

      <section className="panel">
        <div className="panel-head"><h2>Send an enquiry</h2></div>
        <form onSubmit={submit} className="form-grid" noValidate>
          <Field label="Your name" error={errors.name}>
            <input value={form.name} onChange={set('name')} placeholder="Full name" />
          </Field>
          <Field label="Email" error={errors.email}>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </Field>
          <Field label="Phone (optional)" error={errors.phone}>
            <input value={form.phone} onChange={set('phone')} placeholder="10-digit mobile number" />
          </Field>
          <Field label="Topic">
            <select value={form.topic} onChange={set('topic')}>
              <option>Membership</option><option>Free trial</option><option>Kids coaching</option>
              <option>Events</option><option>Coaching</option><option>Other</option>
            </select>
          </Field>
          <Field label="Message" error={errors.message} wide>
            <textarea rows="4" value={form.message} onChange={set('message')}
              placeholder="How can the club help you?" />
          </Field>
          <div className="form-actions field-wide">
            <button className="btn btn-primary">Send enquiry</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function EnquiriesPanel({ limit }) {
  const { db, update, toast } = useStore();
  const [deleting, setDeleting] = useState(null);
  const rows = limit ? db.enquiries.slice(0, limit) : db.enquiries;

  const toggleStatus = (enquiry) => {
    const next = enquiry.status === 'New' ? 'Done' : 'New';
    update((draft) => {
      const target = draft.enquiries.find((x) => x.id === enquiry.id);
      if (target) target.status = next;
      return draft;
    });
    toast(`Enquiry from ${enquiry.name} marked ${next}.`);
  };
  const remove = (enquiry) => {
    update((draft) => {
      draft.enquiries = draft.enquiries.filter((x) => x.id !== enquiry.id);
      return draft;
    });
    toast('Enquiry deleted.');
  };

  if (!rows.length) {
    return <Empty title="No enquiries" text="Messages from the contact form will appear here." />;
  }
  return (
    <>
      {rows.map((en) => (
        <div key={en.id} className="enquiry-row">
          <div>
            <strong>{en.name}</strong>{' '}
            <span className={`badge ${en.status === 'New' ? 'badge-coral' : 'badge-green'}`}>{en.status}</span>
            <span className="badge badge-lime">{en.topic}</span>
            <small>{en.email}{en.phone ? ` · ${en.phone}` : ''} · {fmtShort(en.date)}</small>
            <p className="muted">{en.message}</p>
          </div>
          <div className="enquiry-actions">
            <a className="text-btn" target="_blank" rel="noreferrer"
              href={gmailLink(db.settings.email, `RALLY enquiry follow-up — ${en.topic} from ${en.name}`,
                `Hi RALLY Sports Club,\n\nEnquiry from ${en.name} (${en.email}) about ${en.topic}:\n${en.message}\n\nPlease follow up with them.`)}>
              Send copy to club Gmail
            </a>
            <a className="text-btn" target="_blank" rel="noreferrer"
              href={waLink(db.settings.whatsapp,
                `Hi RALLY Sports Club, enquiry follow-up — ${en.name} (${en.email}) asked about ${en.topic}: ${en.message}`)}>
              Send copy on WhatsApp
            </a>
            <button className="text-btn" onClick={() => toggleStatus(en)}>
              Mark {en.status === 'New' ? 'done' : 'new'}
            </button>
            <button className="text-btn danger-text" onClick={() => setDeleting(en)}>Delete</button>
          </div>
        </div>
      ))}
      {deleting && (
        <ConfirmModal title="Delete enquiry?"
          text={`Delete the enquiry from ${deleting.name}? This cannot be undone.`}
          onConfirm={() => remove(deleting)} onClose={() => setDeleting(null)} />
      )}
    </>
  );
}

/* Shown right after a successful login: ready-made WhatsApp / Gmail alert. */
export function LoginAlertModal() {
  const { db, loginAlert, dismissLoginAlert } = useStore();
  if (!loginAlert) return null;
  const role = 'Club Member';
  const time = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  const text = `RALLY login alert: ${loginAlert.name} (${loginAlert.email}) signed in as ${role} at ${time}. If this was not you, please contact the club office.`;
  return (
    <Modal title="Login successful" onClose={dismissLoginAlert}>
      <div className="login-alert">
        <Avatar user={loginAlert} size={64} />
        <p><strong>Welcome, {loginAlert.name}!</strong><br />
          <span className="muted">Signed in as {role} · {loginAlert.email} · {time}</span></p>
        <p className="muted">Want this login alert on your phone or inbox? Tap a button —
          the message is ready-made, you just press send.</p>
        <div className="login-alert-actions">
          <a className="btn btn-forest" target="_blank" rel="noreferrer"
            href={waLink(db.settings.whatsapp, text)}>
            Get this alert on WhatsApp
          </a>
          <a className="btn btn-ghost" target="_blank" rel="noreferrer"
            href={gmailLink(db.settings.email, 'RALLY login alert', text)}>
            Get this alert on Gmail
          </a>
          <button className="btn btn-primary" onClick={dismissLoginAlert}>Continue to RALLY</button>
        </div>
        <p className="hint">Honest note: this static demo cannot send messages by itself.
          Fully automatic alerts would need the WhatsApp Business API / a mail service.</p>
      </div>
    </Modal>
  );
}
