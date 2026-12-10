import { todayIso } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import { PaymentsTable, PlanCards } from '../components/sections.jsx';
import { Empty, StatCard, fmtDate, fmtMoney } from '../components/ui.jsx';

export default function Membership({ go }) {
  const { db, currentUser, isAdmin } = useStore();
  const me = db.users.find((u) => u.id === currentUser.id) || currentUser;
  const myPayments = db.payments.filter((p) => p.memberId === me.id);
  const paid = db.payments.filter((p) => p.status === 'Paid');
  const pending = db.payments.filter((p) => p.status === 'Pending');
  const revenue = paid.reduce((sum, p) => sum + p.amount, 0);
  const daysLeft = me.planExpiry
    ? Math.ceil((new Date(me.planExpiry) - new Date(todayIso())) / 86400000)
    : null;

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Membership</span>
          <h1>{isAdmin ? 'Plans & payments' : 'My membership'}</h1>
          <p className="muted">
            {isAdmin
              ? 'Membership plans, club revenue and every payment — mark payments paid or pending.'
              : 'Choose or renew a plan. Your expiry and payment history update instantly.'}
          </p>
        </div>
      </div>

      {isAdmin ? (
        <div className="stats-grid">
          <StatCard label="Total revenue (paid)" value={fmtMoney(revenue)} sub={`${paid.length} paid payments`} onClick={() => go('dashboard')} />
          <StatCard label="Pending payments" value={pending.length} sub={`${fmtMoney(pending.reduce((s, p) => s + p.amount, 0))} to collect`} accent="#e05f2a" onClick={() => go('dashboard')} />
          <StatCard label="Active members" value={db.users.filter((u) => u.role === 'member' && u.status === 'Active').length} sub="On a membership plan" accent="#7c3aed" onClick={() => go('members')} />
          <StatCard label="Plans offered" value={db.plans.length} sub={db.plans.map((p) => `${p.name} ${fmtMoney(p.price)}`).join(' · ')} accent="#0369a1" onClick={() => go('members')} />
        </div>
      ) : (
        <section className="panel membership-status">
          <div>
            <span className="eyebrow">Current membership</span>
            <h2>{me.plan ? `${me.plan} plan` : 'No plan yet'}</h2>
            <p className="muted">
              {me.planExpiry
                ? daysLeft >= 0
                  ? `Valid till ${fmtDate(me.planExpiry)} · ${daysLeft} day${daysLeft === 1 ? '' : 's'} left · status ${me.status}`
                  : `Expired on ${fmtDate(me.planExpiry)} — renew below to keep training.`
                : 'Pick a plan below to activate your membership.'}
            </p>
          </div>
          <div className="membership-total">
            <strong>{fmtMoney(myPayments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0))}</strong>
            <small>Total paid to the club</small>
          </div>
        </section>
      )}

      <PlanCards />

      <section className="panel" style={{ marginTop: 20 }}>
        <div className="panel-head">
          <h2>{isAdmin ? 'All payments' : 'My payment history'}</h2>
          {isAdmin && <span className="muted small">Revenue {fmtMoney(revenue)} · {pending.length} pending</span>}
        </div>
        {isAdmin
          ? <PaymentsTable payments={db.payments} admin />
          : myPayments.length
            ? <PaymentsTable payments={myPayments} />
            : <Empty title="No payments yet" text="Choose a plan above and your payment will be recorded here." />}
      </section>
    </>
  );
}
