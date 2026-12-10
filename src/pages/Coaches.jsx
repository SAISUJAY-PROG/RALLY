import { useMemo, useState } from 'react';
import { SPORTS, todayIso } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import { CoachCard } from '../components/sections.jsx';
import { Empty, Icon, StatCard, fmtDate, fmtTime } from '../components/ui.jsx';

export default function Coaches({ go }) {
  const { db } = useStore();
  const [sport, setSport] = useState('All');
  const [query, setQuery] = useState('');

  const coaches = useMemo(
    () => db.coaches
      .filter((c) => sport === 'All' || c.sport === sport)
      .filter((c) => (c.name + c.sport + c.speciality).toLowerCase().includes(query.toLowerCase())),
    [db.coaches, sport, query],
  );
  const totalExperience = db.coaches.reduce((sum, c) => sum + c.experience, 0);
  const upcoming = db.sessions
    .filter((s) => s.date >= todayIso())
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Coaches</span>
          <h1>Meet your coaches</h1>
          <p className="muted">Six specialist coaches, {totalExperience} years of combined experience —
            message the club on WhatsApp and we will connect you with the right coach.</p>
        </div>
        <div className="quick-actions">
          <button className="btn btn-primary" onClick={() => go('schedule')}>View training schedule</button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Specialist coaches" value={db.coaches.length} sub="One for every sport" onClick={() => setSport('All')} />
        <StatCard label="Combined experience" value={`${totalExperience} yrs`} sub="Across all six sports" accent="#b45309" onClick={() => go('schedule')} />
        <StatCard label="Upcoming sessions" value={upcoming.length} sub="With these coaches" accent="#7c3aed" onClick={() => go('schedule')} />
        <StatCard label="Sports covered" value={SPORTS.length} sub={SPORTS.map((s) => s.name).join(' · ')} accent="#0369a1" onClick={() => go('events')} />
      </div>

      <div className="toolbar">
        <div className="segmented" role="tablist" aria-label="Filter coaches by sport">
          {['All', ...SPORTS.map((s) => s.name)].map((name) => (
            <button key={name} className={sport === name ? 'active' : ''}
              onClick={() => setSport(name)}>{name}</button>
          ))}
        </div>
        <label className="search-box">
          <span className="meta-icon">{Icon.search}</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coaches…" aria-label="Search coaches" />
        </label>
      </div>

      {coaches.length
        ? <div className="cards-grid">{coaches.map((c) => <CoachCard key={c.id} coach={c} />)}</div>
        : <Empty title="No coaches match" text="Try a different sport or search word." />}

      <section className="panel" style={{ marginTop: 20 }}>
        <div className="panel-head"><h2>Next sessions with your coaches</h2>
          <button className="text-btn" onClick={() => go('schedule')}>Full schedule →</button></div>
        {upcoming.slice(0, 5).map((s) => (
          <div key={s.id} className="mini-row">
            <div>
              <strong>{s.title}</strong>
              <small>{fmtDate(s.date)} · {fmtTime(s.time)} · {s.venue}</small>
            </div>
            <span className="badge badge-lime">Coach {s.coach.replace(/^Coach /, '')}</span>
          </div>
        ))}
        {!upcoming.length && <Empty title="No sessions scheduled" text="New training sessions will appear here." />}
      </section>
    </>
  );
}
