import { sportMeta } from '../lib/seed.js';
import { attendanceRisk, popularity, sentiment } from '../lib/insights.js';

// Animated infographic charts (pure SVG/CSS, no chart library) plus the
// AI Insights panel shared by Admin and Owner dashboards.

export function BarChart({ data, colorFor }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="bar-chart" role="img" aria-label="Bar chart">
      {data.map((d, i) => (
        <div className="bar-row" key={d.label}>
          <span className="bar-label">{d.label}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{
              width: `${Math.max(4, (d.value / max) * 100)}%`,
              background: colorFor ? colorFor(d) : '#1d7a4f',
              animationDelay: `${i * 0.12}s`,
            }} />
          </div>
          <strong className="bar-value">{d.value}</strong>
        </div>
      ))}
    </div>
  );
}

export function Donut({ parts, size = 150, centreLabel, centreValue }) {
  const total = Math.max(1, parts.reduce((n, p) => n + p.value, 0));
  const r = 58; const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 150 150" width={size} height={size} className="donut" role="img" aria-label="Donut chart">
        <circle cx="75" cy="75" r={r} fill="none" stroke="#efe6d4" strokeWidth="20" />
        {parts.map((p) => {
          const frac = p.value / total;
          const dash = `${frac * c} ${c}`;
          const el = (
            <circle key={p.label} cx="75" cy="75" r={r} fill="none" stroke={p.color}
              strokeWidth="20" strokeDasharray={dash} strokeDashoffset={-offset * c}
              transform="rotate(-90 75 75)" className="donut-seg" />
          );
          offset += frac;
          return el;
        })}
        <text x="75" y="72" textAnchor="middle" className="donut-centre-value">{centreValue}</text>
        <text x="75" y="90" textAnchor="middle" className="donut-centre-label">{centreLabel}</text>
      </svg>
      <ul className="donut-legend">
        {parts.map((p) => (
          <li key={p.label}><span className="legend-dot" style={{ background: p.color }} />
            {p.label} · <strong>{p.value}</strong></li>
        ))}
      </ul>
    </div>
  );
}

const RISK_STYLE = {
  High: { bg: '#fde8e0', color: '#c2410c', label: '🔴 High risk' },
  Medium: { bg: '#fff3d6', color: '#b45309', label: '🟠 Medium risk' },
  Low: { bg: '#e2f3e8', color: '#166534', label: '🟢 Low risk' },
};

export function AIInsights({ db }) {
  const risks = attendanceRisk(db);
  const pop = popularity(db);
  const sent = sentiment(db);
  const flagged = risks.filter((r) => r.risk !== 'Low');
  return (
    <section className="panel ai-panel">
      <div className="panel-head">
        <h2>🤖 AI Insights</h2>
        <span className="ai-badge">Smart rule-based analytics</span>
      </div>
      <p className="muted small">
        Computed live from attendance, registrations and reviews. Transparent rules,
        not a black-box model — every insight shows its reason.
      </p>

      <div className="ai-grid">
        <div className="ai-card">
          <h3>Attendance-risk prediction</h3>
          <p className="muted small">Recent form (last 5 sessions) vs overall history.
            {flagged.length ? ` ${flagged.length} member(s) may need a nudge.` : ' Everyone looks consistent.'}</p>
          <ul className="risk-list">
            {risks.slice(0, 5).map((r) => (
              <li key={r.member.id}>
                <div>
                  <strong>{r.member.name}</strong>
                  <small>{r.reason}</small>
                </div>
                <span className="risk-chip" style={{ background: RISK_STYLE[r.risk].bg, color: RISK_STYLE[r.risk].color }}>
                  {RISK_STYLE[r.risk].label} · {r.recentPct}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ai-card">
          <h3>Most popular sports</h3>
          <p className="muted small">Session + event registrations per sport.
            Session fill rate: <strong>{pop.fillRate}%</strong> of capacity.</p>
          <BarChart
            data={pop.sports.map((s) => ({ label: s.sport, value: s.registrations }))}
            colorFor={(d) => sportMeta(d.label).color}
          />
          <h3 style={{ marginTop: 18 }}>Busiest time slots</h3>
          <BarChart data={pop.times.map((t) => ({ label: t.slot, value: t.registrations }))} />
        </div>

        <div className="ai-card">
          <h3>Review sentiment</h3>
          <p className="muted small">{sent.verdict} — average {sent.average}★ from {sent.total} reviews.</p>
          <Donut
            centreValue={`${sent.positivePct}%`}
            centreLabel="positive"
            parts={[
              { label: 'Positive (4–5★)', value: sent.positive, color: '#1d7a4f' },
              { label: 'Neutral (3★)', value: sent.neutral, color: '#ffb800' },
              { label: 'Critical (1–2★)', value: sent.negative, color: '#e05f2a' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
