import { useStore } from '../lib/store.jsx';
import { ownerAnalytics } from '../lib/insights.js';
import { AIInsights, BarChart, Donut } from '../components/Insights.jsx';
import { RoleLogin } from '../components/RoleLogin.jsx';
import { Logo, StatCard, fmtMoney } from '../components/ui.jsx';
import { SyncStatus } from '../components/Layout.jsx';

// Owner page: the business view — revenue, growth, plan mix and
// AI Insights. Read-only analytics; day-to-day work stays with Admin.
function OwnerConsole({ go }) {
  const { db, currentUser, logout, toast } = useStore();
  const a = ownerAnalytics(db);
  const signOut = () => { logout(); toast('Signed out of Owner page.'); go('landing'); };

  return (
    <div className="shell">
      <aside className="sidebar">
        <Logo light onClick={() => go('landing')} />
        <span className="admin-badge">Owner</span>
        <p className="sidebar-tag">The club business,<br />at a glance.</p>
        <div className="sidebar-user">
          <div><strong>{currentUser.name}</strong>
            <small>Owner · {currentUser.email}</small></div>
        </div>
        <SyncStatus />
        <button className="btn btn-lime btn-block" onClick={() => go('landing')}>View website</button>
        <button className="btn btn-outline-light btn-block" onClick={signOut}>Log out</button>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <div className="topbar-brand"><Logo onClick={() => go('landing')} /></div>
          <strong className="admin-topbar-title">RALLY Owner</strong>
          <span className="role-chip">Club Owner</span>
        </header>
        <main className="page">
          <div className="page-head">
            <div>
              <span className="eyebrow">Owner dashboard</span>
              <h1>Club analytics 📈</h1>
              <p className="muted">Revenue, growth and member health — live from the Supabase database.</p>
            </div>
          </div>

          <div className="stats-grid">
            <StatCard label="Revenue collected" value={fmtMoney(a.revenue)} sub="Paid memberships" />
            <StatCard label="Pending payments" value={fmtMoney(a.pendingAmount)}
              sub={`${a.pendingCount} payment(s) waiting`} accent="#e05f2a" />
            <StatCard label="Members" value={a.memberCount}
              sub={`${a.activeMembers} active`} accent="#7c3aed" />
            <StatCard label="Club attendance" value={`${a.clubAttendance}%`}
              sub="All recorded sessions" accent="#0369a1" />
          </div>

          <div className="ai-grid">
            <section className="panel">
              <div className="panel-head"><h2>Member growth</h2>
                <span className="muted small">New members by join month</span></div>
              <BarChart data={a.growth.map((g) => ({
                label: g.month, value: g.count,
              }))} />
            </section>
            <section className="panel">
              <div className="panel-head"><h2>Membership plan mix</h2></div>
              <Donut centreValue={a.memberCount} centreLabel="members"
                parts={a.planMix.map((p, i) => ({
                  label: p.plan, value: p.count,
                  color: ['#1d7a4f', '#ffb800', '#e05f2a'][i % 3],
                }))} />
            </section>
          </div>

          <AIInsights db={db} />
        </main>
      </div>
    </div>
  );
}

export default function Owner({ go }) {
  const { currentUser } = useStore();
  return currentUser?.role === 'owner'
    ? <OwnerConsole go={go} />
    : <RoleLogin go={go} role="owner" demoLabel="Club Owner (demo)"
        title={<>Owner<br /><em>Page</em></>}
        tagline="The owner's window — revenue, growth, plan mix and AI insights about member health."
        points={['Revenue and pending payments', 'Member growth charts',
          'AI attendance-risk prediction', 'Review sentiment at a glance']} />;
}
