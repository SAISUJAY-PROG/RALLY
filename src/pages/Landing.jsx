import { SPORTS, sportMeta } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import { Icon, Logo, SportBadge } from '../components/ui.jsx';

const FEATURES = [
  { icon: Icon.users, title: 'Member management', text: 'A living directory of every member — sports, status and contact details, searchable in seconds.' },
  { icon: Icon.calendar, title: 'Training schedules', text: 'Calendar and list views for every session, with coach, venue and one-tap registration.' },
  { icon: Icon.trophy, title: 'Events & tournaments', text: 'Beautiful event cards with live slot counts. Members register and cancel without the chaos.' },
  { icon: Icon.chat, title: 'Club communication', text: 'Announcements and a club discussion feed, so nothing gets lost in scattered chat groups.' },
  { icon: Icon.bell, title: 'Smart notifications', text: 'Schedule changes, new events and registration confirmations land in one tidy inbox.' },
  { icon: Icon.check, title: 'Attendance tracking', text: 'See who showed up, spot patterns early and celebrate your most consistent members.' },
];

function HeroArt() {
  // Hand-built SVG scene: a rally court with players, ball arc and sun.
  return (
    <svg viewBox="0 0 560 440" className="hero-art" role="img" aria-label="Illustration of club members playing on a court">
      <rect x="10" y="10" width="540" height="420" rx="36" fill="#123524" />
      <circle cx="470" cy="82" r="34" fill="#ffb800" />
      <circle cx="470" cy="82" r="48" fill="none" stroke="#ffb800" strokeOpacity=".35" strokeWidth="10" />
      <path d="M40 360 Q280 300 520 360 L520 420 L40 420 Z" fill="#1d7a4f" />
      <ellipse cx="280" cy="378" rx="190" ry="26" fill="none" stroke="#fff7e8" strokeWidth="4" strokeOpacity=".8" />
      <line x1="280" y1="318" x2="280" y2="412" stroke="#fff7e8" strokeWidth="4" strokeOpacity=".8" />
      <path d="M120 300 Q280 120 440 292" fill="none" stroke="#b7e33c" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
      <circle cx="440" cy="292" r="15" fill="#ff8a5c" stroke="#fff7e8" strokeWidth="4" />
      {/* player left */}
      <circle cx="128" cy="238" r="17" fill="#f2c29b" />
      <path d="M128 255 L122 312 M128 268 L96 292 M128 268 L162 246 M122 312 L104 356 M122 312 L146 350" stroke="#fff7e8" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="172" cy="238" r="17" fill="none" stroke="#b7e33c" strokeWidth="6" />
      <line x1="162" y1="246" x2="168" y2="252" stroke="#b7e33c" strokeWidth="6" strokeLinecap="round" />
      {/* player right */}
      <circle cx="428" cy="238" r="17" fill="#c98a5e" />
      <path d="M428 255 L434 312 M428 268 L398 244 M428 268 L458 290 M434 312 L414 354 M434 312 L456 348" stroke="#ffd9a8" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="388" cy="236" r="17" fill="none" stroke="#ff8a5c" strokeWidth="6" />
      {/* floating chips */}
      <g fontFamily="inherit" fontWeight="800">
        <rect x="52" y="56" width="196" height="46" rx="23" fill="#fff7e8" />
        <circle cx="80" cy="79" r="9" fill="#1d7a4f" />
        <text x="98" y="86" fontSize="17" fill="#123524">Training · 6:00 AM</text>
        <rect x="330" y="150" width="188" height="46" rx="23" fill="#b7e33c" />
        <text x="356" y="179" fontSize="17" fill="#123524">128 members in</text>
      </g>
    </svg>
  );
}

export default function Landing({ go }) {
  const { db, currentUser } = useStore();
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const memberCount = db.users.filter((u) => u.role === 'member').length;

  return (
    <div className="landing">
      <header className="landing-nav">
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        <nav>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button className="btn btn-primary" onClick={() => go(currentUser ? 'dashboard' : 'auth')}>
            {currentUser ? 'Open dashboard' : 'Login'}
          </button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Your Club, Your People, Your Game.</span>
          <h1>Everything your club needs. <em>All in one place.</em></h1>
          <p>
            RALLY brings members, training schedules, events and club communication together
            in one friendly platform — so coaches coach, members play, and nobody misses a session.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => go(currentUser ? 'dashboard' : 'auth')}>
              Get Started
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => scrollTo('features')}>
              Explore Features
            </button>
          </div>
          <div className="hero-proof">
            <span><strong>{memberCount}</strong> members</span>
            <span><strong>{db.sessions.length}</strong> sessions planned</span>
            <span><strong>{db.events.length}</strong> club events</span>
          </div>
          <div className="hero-sports">
            {SPORTS.map((s) => <SportBadge key={s.name} sport={s.name} />)}
          </div>
        </div>
        <HeroArt />
      </section>

      <section id="features" className="section">
        <span className="eyebrow">Why clubs rally with us</span>
        <h2>One home for the whole club</h2>
        <p className="section-lead">Registers, scattered chats and missed updates — replaced by one calm, organised place.</p>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="card feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <span className="eyebrow">How it works</span>
        <h2>From chaos to clubhouse in three steps</h2>
        <div className="steps">
          {[
            ['1', 'Set up your club', 'The administrator adds members, coaches and sports. Everyone gets their own login and dashboard.'],
            ['2', 'Plan the week', 'Training sessions and events are published once — members see them instantly and register in one tap.'],
            ['3', 'Keep everyone in the loop', 'Announcements, discussion and notifications mean schedule changes reach every member, every time.'],
          ].map(([n, title, text]) => (
            <article key={n} className="card step-card">
              <span className="step-number">{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="sport-strip">
          {SPORTS.map((s) => (
            <article key={s.name} className="sport-tile" style={{ background: sportMeta(s.name).soft }}>
              <h3 style={{ color: sportMeta(s.name).color }}>{s.name}</h3>
              <p>{s.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to rally your club?</h2>
        <p>Try the live demo — sign in as the administrator or as a member and explore everything.</p>
        <button className="btn btn-lime btn-lg" onClick={() => go(currentUser ? 'dashboard' : 'auth')}>
          Get Started — it’s free
        </button>
      </section>

      <footer className="landing-footer">
        <Logo light onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        <p>Your Club, Your People, Your Game.</p>
        <nav>
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => go('auth')}>Login</button>
        </nav>
        <small>RALLY · Sports Club Management System · Team C3-3 — Safa · Sahana · Sai · Saksham</small>
      </footer>
    </div>
  );
}
