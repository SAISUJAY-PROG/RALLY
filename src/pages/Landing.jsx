import { useState } from 'react';
import { SPORTS, sportMeta, todayIso } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import {
  CoachCard, ContactSection, PlanCards, ReviewCard, avgRating,
} from '../components/sections.jsx';
import { Icon, Logo, SportBadge, Stars } from '../components/ui.jsx';
import { SyncStatus } from '../components/Layout.jsx';
import { BarChart, Donut } from '../components/Insights.jsx';
import { popularity, sentiment } from '../lib/insights.js';

const GALLERY = [
  { sport: 'Football', caption: 'Morning conditioning on the Main Turf', img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80' },
  { sport: 'Cricket', caption: 'Net practice with Arvind sir', img: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=1200&q=80' },
  { sport: 'Badminton', caption: 'Smash practice, Indoor Court 1', img: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80' },
  { sport: 'Basketball', caption: 'Shooting lab and 3x3 nights', img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80' },
  { sport: 'Athletics', caption: 'Sprint intervals on the track', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80' },
  { sport: 'Swimming', caption: 'Technique batches in the pool', img: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=80' },
];
const ROLE_CARDS = [
  { role: 'member', icon: '👤', title: 'Club Member', text: 'Dashboard, sessions, events, Club Talk, reviews and smart recommendations.', route: 'auth' },
  { role: 'coach', icon: '🏃', title: 'Coach / Trainer', text: 'My sessions, one-tap attendance marking, my members and announcements.', route: 'coach' },
  { role: 'admin', icon: '🛠️', title: 'Admin', text: 'Members, schedule, events, payments, enquiries, settings and AI Insights.', route: 'admin' },
  { role: 'owner', icon: '📈', title: 'Owner', text: 'Revenue, member growth, plan mix and AI attendance-risk insights.', route: 'owner' },
];

const FEATURES = [
  { icon: Icon.users, title: 'Member management', text: 'A living directory of every member — sports, status and contact details, searchable in seconds.' },
  { icon: Icon.calendar, title: 'Training schedules', text: 'Calendar and list views for every session, with coach, venue and one-tap registration.' },
  { icon: Icon.trophy, title: 'Events & tournaments', text: 'Beautiful event cards with live slot counts. Members register and cancel without the chaos.' },
  { icon: Icon.chat, title: 'Club communication', text: 'Announcements and a club discussion feed, so nothing gets lost in scattered chat groups.' },
  { icon: Icon.bell, title: 'Smart notifications', text: 'Schedule changes, new events and registration confirmations land in one tidy inbox.' },
  { icon: Icon.check, title: 'Attendance tracking', text: 'See who showed up, spot patterns early and celebrate your most consistent members.' },
  { icon: Icon.whistle, title: 'Meet the coaches', text: 'Six specialist coaches with bios and experience — message the club on WhatsApp to reach the right coach.' },
  { icon: Icon.star, title: 'Member reviews', text: 'Honest star ratings from real members — good reviews up top, every voice heard.' },
  { icon: Icon.card, title: 'Membership plans', text: 'Monthly, quarterly and yearly plans with payment history and expiry tracking built in.' },
  { icon: Icon.whistle, title: 'Four role logins', text: 'Member, Coach/Trainer, Admin and Owner each get their own door and dashboard — sessions never mix.' },
  { icon: Icon.bell, title: 'AI Insights', text: 'Attendance-risk prediction, popular-session analytics and review sentiment — smart rules computed live from club data.' },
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

const FAQS = [
  ['How do I join the club?', 'Create a member account, pick your sport, then choose a membership plan (Monthly ₹1,000, Quarterly ₹2,700 or Yearly ₹9,600). You can register for training sessions and events immediately.'],
  ['Can I try before joining?', 'Yes — send an enquiry from the contact section or WhatsApp the club office and we will book you a free trial session with the coach of your sport.'],
  ['What sports are offered?', 'Football, Cricket, Badminton, Basketball, Athletics and Swimming — each with a specialist coach, weekly training sessions and club events.'],
  ['How do schedule changes reach me?', 'Announcements, club discussion and the notification bell inside RALLY. Coaches can also be reached directly on WhatsApp from the Coaches page.'],
  ['Can I pause or renew my membership?', 'Yes. Renew any plan from the Plans page — your expiry extends automatically and every payment is recorded in your profile.'],
];

export default function Landing({ go }) {
  const { db, currentUser } = useStore();
  const [openFaq, setOpenFaq] = useState(0);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const memberCount = db.users.filter((u) => u.role === 'member').length;
  const average = avgRating(db.reviews);
  const topReviews = [...db.reviews].sort((a, b) => b.rating - a.rating || b.date.localeCompare(a.date)).slice(0, 3);
  const weekAhead = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const sessionsThisWeek = db.sessions.filter((x) => x.date >= todayIso() && x.date <= weekAhead).length;
  const roleHome = { admin: 'admin', coach: 'coach', owner: 'owner' }[currentUser?.role];
  // Members go into the member app; coach/admin/owner sessions go to
  // their own pages; visitors go to sign-in.
  const enterApp = (page) => go(!currentUser ? 'auth' : roleHome || page);
  const openHome = () => go(!currentUser ? 'auth' : roleHome || 'dashboard');
  const openLabel = !currentUser ? 'Login'
    : roleHome ? `Open ${currentUser.role} page` : 'Open dashboard';

  return (
    <div className="landing">
      <header className="landing-nav">
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        <nav>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('coaches')}>Coaches</button>
          <button onClick={() => scrollTo('plans')}>Plans</button>
          <button onClick={() => scrollTo('reviews')}>Reviews</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button className="btn btn-primary" onClick={openHome}>
            {openLabel}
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
            <button className="btn btn-primary btn-lg" onClick={openHome}>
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
            <span><strong>{average ? average.toFixed(1) : '—'}★</strong> member rating</span>
          </div>
          <div className="hero-sports">
            {SPORTS.map((s) => <SportBadge key={s.name} sport={s.name} />)}
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="stats-band" aria-label="Club statistics">
        <div><strong>{memberCount}</strong><small>Registered members</small></div>
        <div><strong>{SPORTS.length}</strong><small>Sports &amp; specialist coaches</small></div>
        <div><strong>{sessionsThisWeek}</strong><small>Training sessions this week</small></div>
        <div><strong>{db.events.filter((e) => e.date >= todayIso()).length}</strong><small>Upcoming events</small></div>
        <div><strong>{average ? average.toFixed(1) : '—'}★</strong><small>Average of {db.reviews.length} reviews</small></div>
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
            ['1', 'Set up your club', 'The admin adds members, coaches and sports from the Admin page. Every member gets their own login and dashboard.'],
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


      <section id="gallery" className="section">
        <span className="eyebrow">Life at the club</span>
        <h2>Six sports, one rally 🏆</h2>
        <p className="section-lead">Real training energy — football, cricket, badminton,
          basketball, athletics and swimming, every week.</p>
        <figure className="media-card" style={{ minHeight: 360, marginBottom: 16 }}>
          <video src="https://videos.pexels.com/video-files/6077710/6077710-hd_1280_720_25fps.mp4"
            poster="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80"
            autoPlay muted loop playsInline preload="metadata"
            aria-label="Football training at RALLY Sports Club" />
          <figcaption>Training in motion<small>Real football practice — looping club video</small></figcaption>
        </figure>
        <figure className="media-card" style={{ minHeight: 320, marginBottom: 16 }}>
          <img src="/rally-motion.gif" alt="Animated slideshow of RALLY sports" loading="lazy" />
          <figcaption>RALLY in motion<small>Animated club slideshow</small></figcaption>
        </figure>
        <div className="media-gallery">
          {GALLERY.map((g) => (
            <figure className="media-card" key={g.sport}>
              <img src={g.img} alt={`${g.sport} at RALLY Sports Club`} loading="lazy" />
              <figcaption>{g.sport}<small>{g.caption}</small></figcaption>
            </figure>
          ))}
        </div>
        <p className="hint" style={{ marginTop: 10 }}>Photos: Unsplash · Video: Pexels (sample imagery).</p>
      </section>

      <section id="roles" className="section">
        <span className="eyebrow">Four role logins</span>
        <h2>One club, four doors 🚪</h2>
        <p className="section-lead">Member, Coach, Admin and Owner each sign in through
          their own door with their own dashboard. Tap a card to try it.</p>
        <div className="role-cards">
          {ROLE_CARDS.map((r) => (
            <button key={r.role} className="card feature-card role-card" onClick={() => go(r.route)}>
              <span className="feature-icon">{r.icon}</span>
              <h3>{r.title} login</h3>
              <p>{r.text}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="insights" className="section">
        <span className="eyebrow">AI Insights infographic</span>
        <h2>Club data that talks 🤖</h2>
        <p className="section-lead">Smart rule-based analytics, computed live from
          registrations, attendance and reviews.</p>
        <div className="infographic-band">
          <article className="card ai-card">
            <h3>Most popular sports</h3>
            <BarChart data={popularity(db).sports.map((x) => ({ label: x.sport, value: x.registrations }))}
              colorFor={(d) => sportMeta(d.label).color} />
          </article>
          <article className="card ai-card">
            <h3>Member sentiment</h3>
            <Donut centreValue={`${sentiment(db).positivePct}%`} centreLabel="positive"
              parts={[
                { label: 'Positive (4–5★)', value: sentiment(db).positive, color: '#1d7a4f' },
                { label: 'Neutral (3★)', value: sentiment(db).neutral, color: '#ffb800' },
                { label: 'Critical (1–2★)', value: sentiment(db).negative, color: '#e05f2a' },
              ]} />
          </article>
          <article className="card ai-card">
            <h3>Club in numbers</h3>
            <p className="count-up">{memberCount} members</p>
            <p className="muted">{db.coaches.reduce((n, c) => n + c.experience, 0)} years of coaching
              experience · {average ? average.toFixed(1) : '—'}★ average rating ·
              attendance tracked for every session</p>
          </article>
        </div>
      </section>

      <section id="coaches" className="section">
        <span className="eyebrow">Meet the coaches</span>
        <h2>Learn from people who have played it</h2>
        <p className="section-lead">A specialist coach for every sport — tap WhatsApp to ask about
          batches, trials or your technique.</p>
        <div className="cards-grid" style={{ marginTop: 28 }}>
          {db.coaches.slice(0, 3).map((c) => <CoachCard key={c.id} coach={c} />)}
        </div>
        <div className="section-cta">
          <button className="btn btn-primary btn-lg" onClick={() => enterApp('coaches')}>
            Meet all {db.coaches.length} coaches
          </button>
        </div>
      </section>

      <section id="plans" className="section">
        <span className="eyebrow">Membership plans</span>
        <h2>Simple plans, serious sport</h2>
        <p className="section-lead">Every plan covers training sessions, event registration,
          announcements and attendance tracking. No hidden charges.</p>
        <div style={{ marginTop: 28 }}>
          <PlanCards onChoose={() => enterApp('plans')} />
        </div>
      </section>

      <section id="reviews" className="section">
        <span className="eyebrow">Member reviews</span>
        <h2>Rated {average ? average.toFixed(1) : '—'}★ by our members</h2>
        <p className="section-lead">The best of {db.reviews.length} honest member reviews —
          read them all, including the critical ones, inside RALLY.</p>
        <div className="cards-grid" style={{ marginTop: 28 }}>
          {topReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
        <div className="section-cta">
          <Stars rating={average} size={22} />
          <button className="btn btn-primary btn-lg" onClick={() => enterApp('reviews')}>
            Read all reviews
          </button>
        </div>
      </section>

      <section id="faq" className="section">
        <span className="eyebrow">Questions</span>
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {FAQS.map(([question, answer], i) => (
            <div key={question} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                aria-expanded={openFaq === i}>
                {question}<span>{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <p className="faq-answer">{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <span className="eyebrow">Contact</span>
        <h2>Visit, call or message the club</h2>
        <p className="section-lead">Trials, membership, kids coaching, events — the club office replies fast.</p>
        <div style={{ marginTop: 28 }}>
          <ContactSection />
        </div>
      </section>

      <section className="cta">
        <h2>Ready to rally your club?</h2>
        <p>Try the live demo — sign in as a member and explore everything. The admin runs the club from a separate Admin page.</p>
        <button className="btn btn-lime btn-lg" onClick={openHome}>
          Get Started — it’s free
        </button>
      </section>

      <footer className="landing-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <p>Your Club, Your People, Your Game.</p>
            <p className="footer-small">Members, training schedules, events and communication —
              one friendly home for the whole sports club.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <nav className="footer-links">
              <button onClick={() => scrollTo('features')}>Features</button>
              <button onClick={() => scrollTo('coaches')}>Coaches</button>
              <button onClick={() => scrollTo('plans')}>Membership plans</button>
              <button onClick={() => scrollTo('reviews')}>Reviews</button>
              <button onClick={() => scrollTo('faq')}>FAQ</button>
            </nav>
          </div>
          <div>
            <h4>Sports</h4>
            <div className="footer-sports">
              {SPORTS.map((s) => <SportBadge key={s.name} sport={s.name} />)}
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <p className="footer-small">{db.settings.address}</p>
            <p className="footer-small">{db.settings.phone}<br />{db.settings.email}</p>
            <p className="footer-small">{db.settings.hours}</p>
            <button className="btn btn-lime" onClick={openHome}>
              {currentUser ? openLabel : 'Login / Join'}
            </button>
            <button className="btn btn-outline-light" onClick={() => go('coach')}>Coach Login</button>
            <button className="btn btn-outline-light" onClick={() => go('admin')}>Admin Login</button>
            <button className="btn btn-outline-light" onClick={() => go('owner')}>Owner Login</button>
          </div>
        </div>
        <SyncStatus />
        <small>RALLY · Sports Club Management System · Team C3-3 — Safa · Sahana · Sai · Saksham</small>
      </footer>
    </div>
  );
}
