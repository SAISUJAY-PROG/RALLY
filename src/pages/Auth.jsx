import { useState } from 'react';
import { SPORTS } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';
import { Field, Logo, gmailLink, waLink } from '../components/ui.jsx';
import { ROLE_DOORS, RoleDoors } from '../components/RoleLogin.jsx';

export default function Auth({ go }) {
  const { db, login, register, toast, requestPasswordReset, resetPassword } = useStore();
  const [mode, setMode] = useState('login'); // login | register | forgot
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', sport: 'Football', role: 'member' });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  // Forgot-password state: the generated demo code + the account it belongs to.
  const [reset, setReset] = useState(null); // { email, name, code }
  const [resetForm, setResetForm] = useState({ code: '', password: '', confirm: '' });
  const setResetField = (key) => (e) => setResetForm((f) => ({ ...f, [key]: e.target.value }));

  const finish = (user) => {
    toast(`Welcome${mode === 'register' ? ' to RALLY' : ' back'}, ${user.name.split(' ')[0]}!`);
    go({ coach: 'coach', admin: 'admin', owner: 'owner' }[user.role] || 'dashboard');
  };

  const submit = async (e) => {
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
    const res = mode === 'login'
      ? await login(form.email, form.password, { role: 'member' })
      : await register(form);
    if (res.error) setErrors({ form: res.error, wrongRole: res.wrongRole });
    else finish(res.user);
  };

  const demo = async (role = 'member') => {
    const door = ROLE_DOORS[role];
    setForm((f) => ({ ...f, email: door.email, password: door.password }));
    const res = await login(door.email, door.password, { role });
    if (res.user) finish(res.user);
    else setErrors({ form: res.error });
  };

  const sendResetCode = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setErrors({ email: 'Enter the email you signed up with.' });
      return;
    }
    const res = requestPasswordReset(form.email);
    if (res.error) { setErrors({ form: res.error }); return; }
    setErrors({});
    setReset({ email: res.user.email, name: res.user.name, code: res.code });
    setResetForm({ code: '', password: '', confirm: '' });
    toast(`Reset code generated for ${res.user.email}.`);
  };

  const submitReset = async (e) => {
    e.preventDefault();
    const errs = {};
    if (resetForm.code.trim() !== reset.code) errs.code = 'That code is incorrect. Check the 6 digits and try again.';
    if (resetForm.password.length < 6) errs.password = 'New password must be at least 6 characters.';
    if (resetForm.confirm !== resetForm.password) errs.confirm = 'Passwords do not match.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const res = await resetPassword(reset.email, resetForm.password);
    if (res.error) { setErrors({ form: res.error }); return; }
    setReset(null);
    setMode('login');
    setForm((f) => ({ ...f, email: reset.email, password: '' }));
    toast('Password changed. Sign in with your new password.');
  };

  const resetText = reset
    ? `Hi ${reset.name}, your RALLY password reset code is ${reset.code}. Enter it on the RALLY login page to set a new password.`
    : '';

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
          <li>Coaches, reviews and membership plans inside</li>
        </ul>
      </div>

      <div className="auth-main">
        <button className="text-btn back-link" onClick={() => go('landing')}>← Back to home</button>
        <div className="auth-card">
          <h1>{mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Join your club' : 'Forgot password'}</h1>
          <p className="muted">
            {mode === 'login'
              ? 'Sign in to your club — sessions, events, announcements and more.'
              : mode === 'register'
                ? 'Create a member account and start registering for sessions and events.'
                : 'Enter your account email and we will generate a 6-digit reset code.'}
          </p>
          <div className="tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Create Account</button>
          </div>

          {mode !== 'forgot' ? (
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
                  <Field label="I am joining as" wide>
                    <select value={form.role} onChange={set('role')}>
                      <option value="member">Club Member</option>
                      <option value="coach">Coach / Trainer</option>
                    </select>
                  </Field>
                  <Field label="Phone" error={errors.phone}>
                    <input value={form.phone} onChange={set('phone')} placeholder="10-digit mobile number" autoComplete="tel" />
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
              {mode === 'login' && (
                <div className="field-wide forgot-row">
                  <button type="button" className="text-btn"
                    onClick={() => { setMode('forgot'); setErrors({}); setReset(null); }}>
                    Forgot password?
                  </button>
                </div>
              )}
              {errors.form && <p className="form-error field-wide">{errors.form}</p>}
              {errors.wrongRole && ROLE_DOORS[errors.wrongRole] && (
                <button type="button" className="btn btn-forest field-wide"
                  onClick={() => go(ROLE_DOORS[errors.wrongRole].route)}>
                  Open {ROLE_DOORS[errors.wrongRole].label} page →
                </button>
              )}
              <button className="btn btn-primary btn-lg field-wide">
                {mode === 'login' ? 'Sign In' : 'Create my account'}
              </button>
            </form>
          ) : !reset ? (
            <form onSubmit={sendResetCode} className="form-grid" noValidate>
              <Field label="Account email" error={errors.email} wide>
                <input type="email" value={form.email} onChange={set('email')}
                  placeholder="you@example.com" autoComplete="email" />
              </Field>
              {errors.form && <p className="form-error field-wide">{errors.form}</p>}
              <button className="btn btn-primary btn-lg field-wide">Send reset code</button>
              <div className="field-wide forgot-row">
                <button type="button" className="text-btn" onClick={() => setMode('login')}>
                  ← Back to sign in
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="reset-code-box">
                <p>Demo reset code for <strong>{reset.email}</strong>:</p>
                <strong className="reset-code">{reset.code}</strong>
                <p className="hint">Shown on screen because this demo has no mail server.
                  In a real deployment the code would arrive by email/SMS.
                  You can also send it to yourself with these ready-made buttons:</p>
                <div className="card-actions">
                  <a className="btn btn-forest" target="_blank" rel="noreferrer"
                    href={waLink(db.settings.whatsapp, resetText)}>
                    Send code on WhatsApp
                  </a>
                  <a className="btn btn-ghost" target="_blank" rel="noreferrer"
                    href={gmailLink(db.settings.email, 'Your RALLY password reset code', resetText)}>
                    Send code on Gmail
                  </a>
                </div>
              </div>
              <form onSubmit={submitReset} className="form-grid" noValidate>
                <Field label="6-digit code" error={errors.code} wide>
                  <input value={resetForm.code} onChange={setResetField('code')}
                    placeholder="e.g. 123456" inputMode="numeric" autoComplete="one-time-code" />
                </Field>
                <Field label="New password" error={errors.password}>
                  <input type="password" value={resetForm.password} onChange={setResetField('password')}
                    placeholder="Minimum 6 characters" autoComplete="new-password" />
                </Field>
                <Field label="Confirm new password" error={errors.confirm}>
                  <input type="password" value={resetForm.confirm} onChange={setResetField('confirm')}
                    placeholder="Repeat new password" autoComplete="new-password" />
                </Field>
                {errors.form && <p className="form-error field-wide">{errors.form}</p>}
                <button className="btn btn-primary btn-lg field-wide">Set new password</button>
                <div className="field-wide forgot-row">
                  <button type="button" className="text-btn" onClick={sendResetCode}>
                    Resend a new code
                  </button>
                  <button type="button" className="text-btn" onClick={() => { setReset(null); setMode('login'); }}>
                    ← Back to sign in
                  </button>
                </div>
              </form>
            </>
          )}

          <div className="demo-box">
            <p><strong>Four role logins</strong> — one tap each, no typing:</p>
            <RoleDoors go={go} current="member" />
            <div className="demo-actions">
              <button className="btn btn-forest" onClick={() => demo('member')}>
                👤 Member (Sai)<small>member@rally.club / member123</small>
              </button>
              <button className="btn btn-forest" onClick={() => demo('coach')}>
                🏃 Coach (Ravi)<small>coach@rally.club / coach123</small>
              </button>
              <button className="btn btn-forest" onClick={() => demo('admin')}>
                🛠️ Admin<small>admin@rally.club / admin123</small>
              </button>
              <button className="btn btn-forest" onClick={() => demo('owner')}>
                📈 Owner<small>owner@rally.club / owner123</small>
              </button>
            </div>
            <p className="hint">Club data syncs to Supabase (with a local fallback if you are offline). Passwords are stored only as SHA-256 hashes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
