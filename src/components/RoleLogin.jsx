import { useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { Field, Logo } from './ui.jsx';

// Shared login door for Coach / Owner pages. Each role has its own door:
// correct credentials at the wrong door are rejected with guidance.
export const ROLE_DOORS = {
  member: { label: 'Member', route: 'auth', email: 'member@rally.club', password: 'member123' },
  coach: { label: 'Coach / Trainer', route: 'coach', email: 'coach@rally.club', password: 'coach123' },
  admin: { label: 'Admin', route: 'admin', email: 'admin@rally.club', password: 'admin123' },
  owner: { label: 'Owner', route: 'owner', email: 'owner@rally.club', password: 'owner123' },
};

export function RoleDoors({ go, current }) {
  return (
    <div className="role-doors" aria-label="Choose your role login">
      {Object.entries(ROLE_DOORS).map(([role, door]) => (
        <button key={role} type="button"
          className={`role-door ${current === role ? 'active' : ''}`}
          onClick={() => go(door.route)}>
          <strong>{door.label}</strong>
          <small>{door.email}</small>
        </button>
      ))}
    </div>
  );
}

export function RoleLogin({ go, role, title, tagline, points, demoLabel }) {
  const { login, currentUser, toast } = useStore();
  const door = ROLE_DOORS[role];
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const res = await login(form.email, form.password, { role });
    if (res.error) setErrors({ form: res.error, wrongRole: res.wrongRole });
    else toast(`Welcome to RALLY ${door.label}.`);
  };

  const demo = async () => {
    setForm({ email: door.email, password: door.password });
    const res = await login(door.email, door.password, { role });
    if (res.error) setErrors({ form: res.error });
    else toast(`Welcome to RALLY ${door.label}.`);
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <Logo light onClick={() => go('landing')} />
        <span className="admin-badge">{door.label}</span>
        <h2>{title}</h2>
        <p>{tagline}</p>
        <ul className="auth-points">
          {points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
      <div className="auth-main">
        <button className="text-btn back-link" onClick={() => go('landing')}>← Back to website</button>
        <div className="auth-card">
          <h1>{door.label} login</h1>
          <p className="muted">Each role has its own door — member, coach, admin and owner
            sessions never mix.</p>
          <RoleDoors go={go} current={role} />
          {currentUser && currentUser.role !== role && (
            <p className="form-error">You are signed in as {currentUser.role} {currentUser.name}.
              Signing in here switches this browser to the {role} account.</p>
          )}
          <form onSubmit={submit} className="form-grid" noValidate>
            <Field label={`${door.label} email`} error={errors.email} wide>
              <input type="email" value={form.email} onChange={set('email')}
                placeholder={door.email} autoComplete="email" />
            </Field>
            <Field label="Password" error={errors.password} wide>
              <input type="password" value={form.password} onChange={set('password')}
                placeholder="Minimum 6 characters" autoComplete="current-password" />
            </Field>
            {errors.form && <p className="form-error field-wide">{errors.form}</p>}
            {errors.wrongRole && ROLE_DOORS[errors.wrongRole] && (
              <button type="button" className="btn btn-forest field-wide"
                onClick={() => go(ROLE_DOORS[errors.wrongRole].route)}>
                Open {ROLE_DOORS[errors.wrongRole].label} page →
              </button>
            )}
            <button className="btn btn-primary btn-lg field-wide">Sign in as {door.label}</button>
          </form>
          <div className="demo-box">
            <p><strong>Hackathon demo</strong> — one tap, no typing:</p>
            <div className="demo-actions demo-actions-single">
              <button className="btn btn-forest" onClick={demo}>
                {demoLabel}
                <small>{door.email} / {door.password}</small>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
