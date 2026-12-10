import { useState } from 'react';
import { SPORTS } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import { Field, Logo } from '../components/ui.jsx';

export default function Auth({ go }) {
  const { login, register, toast } = useStore();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', sport: 'Football' });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const finish = (user) => {
    toast(`Welcome${mode === 'register' ? ' to RALLY' : ' back'}, ${user.name.split(' ')[0]}!`);
    go('dashboard');
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (mode === 'register') {
      if (form.name.trim().length < 2) errs.name = 'Enter your full name.';
      if (!/^[0-9+ -]{10,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number.';
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const res = mode === 'login' ? login(form.email, form.password) : register(form);
    if (res.error) setErrors({ form: res.error });
    else finish(res.user);
  };

  const demo = (role) => {
    const creds = role === 'admin'
      ? { email: 'admin@rally.club', password: 'admin123' }
      : { email: 'member@rally.club', password: 'member123' };
    setForm((f) => ({ ...f, ...creds }));
    const res = login(creds.email, creds.password);
    if (res.user) finish(res.user);
    else setErrors({ form: res.error });
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <Logo light onClick={() => go('landing')} />
        <h2>Your Club,<br />Your People,<br /><em>Your Game.</em></h2>
        <p>Members, training schedules, events and communication — one friendly home for your whole sports club.</p>
        <ul className="auth-points">
          <li>One-tap session &amp; event registration</li>
          <li>Announcements that actually reach everyone</li>
          <li>Attendance and activity at a glance</li>
        </ul>
      </div>

      <div className="auth-main">
        <button className="text-btn back-link" onClick={() => go('landing')}>← Back to home</button>
        <div className="auth-card">
          <h1>{mode === 'login' ? 'Welcome back' : 'Join your club'}</h1>
          <p className="muted">
            {mode === 'login'
              ? 'Sign in as a Club Administrator or Club Member.'
              : 'Create a member account and start registering for sessions and events.'}
          </p>
          <div className="tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Create Account</button>
          </div>

          <form onSubmit={submit} className="form-grid" noValidate>
            {mode === 'register' && (
              <Field label="Full name" error={errors.name} wide>
                <input value={form.name} onChange={set('name')} placeholder="Your full name" autoComplete="name" />
              </Field>
            )}
            <Field label="Email" error={errors.email} wide>
              <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
            </Field>
            {mode === 'register' && (
              <>
                <Field label="Phone" error={errors.phone}>
                  <input value={form.phone} onChange={set('phone')} placeholder="98450 12345" autoComplete="tel" />
                </Field>
                <Field label="Primary sport">
                  <select value={form.sport} onChange={set('sport')}>
                    {SPORTS.map((s) => <option key={s.name}>{s.name}</option>)}
                  </select>
                </Field>
              </>
            )}
            <Field label="Password" error={errors.password} wide>
              <input type="password" value={form.password} onChange={set('password')}
                placeholder="Minimum 6 characters"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
            </Field>
            {errors.form && <p className="form-error field-wide">{errors.form}</p>}
            <button className="btn btn-primary btn-lg field-wide">
              {mode === 'login' ? 'Sign In' : 'Create my account'}
            </button>
          </form>

          <div className="demo-box">
            <p><strong>Hackathon demo accounts</strong> — one tap, no typing:</p>
            <div className="demo-actions">
              <button className="btn btn-forest" onClick={() => demo('admin')}>
                Club Administrator
                <small>admin@rally.club / admin123</small>
              </button>
              <button className="btn btn-ghost" onClick={() => demo('member')}>
                Club Member (Sai)
                <small>member@rally.club / member123</small>
              </button>
            </div>
            <p className="hint">Demo data is stored locally in your browser (localStorage) — no backend is claimed.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
