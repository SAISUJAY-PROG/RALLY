import { useEffect } from 'react';
import { sportMeta } from '../lib/seed.js';
import { useStore } from '../lib/store.jsx';

/* ---------- formatting helpers ---------- */
export const fmtDate = (isoDate) =>
  new Date(isoDate + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
export const fmtShort = (isoDate) =>
  new Date(isoDate + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
export const fmtTime = (t) => {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`;
};
export const initials = (name) =>
  name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export const fmtMoney = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;

/* Ready-made message links. Tapping opens WhatsApp / Gmail with the text
   pre-filled; the user presses send. Fully automatic sending would need
   the WhatsApp Business API / a mail service, which this demo does not claim. */
export const waLink = (number, text) =>
  `https://wa.me/${String(number).replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
export const gmailLink = (to, subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function Stars({ rating, size = 17 }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`} style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= Math.round(rating) ? 'star-on' : 'star-off'}>★</span>
      ))}
    </span>
  );
}

/* ---------- brand ---------- */
export function Logo({ light = false, onClick }) {
  return (
    <button className={`logo ${light ? 'logo-light' : ''}`} onClick={onClick} aria-label="RALLY home">
      <svg viewBox="0 0 64 64" className="logo-mark" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#123524" />
        <circle cx="32" cy="32" r="17" fill="none" stroke="#b7e33c" strokeWidth="5" />
        <path d="M17 24 Q32 36 47 24" fill="none" stroke="#ff8a5c" strokeWidth="5" strokeLinecap="round" />
        <path d="M17 40 Q32 28 47 40" fill="none" stroke="#fff7e8" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <span className="logo-word">RALLY</span>
    </button>
  );
}

export function Avatar({ user, size = 44 }) {
  return (
    <span className="avatar" style={{ width: size, height: size, background: user.color || '#123524', fontSize: size * 0.36 }}>
      {initials(user.name)}
    </span>
  );
}

export function SportBadge({ sport }) {
  const meta = sportMeta(sport);
  return (
    <span className="badge" style={{ background: meta.soft, color: meta.color, borderColor: meta.color }}>
      <span className="sport-dot" style={{ background: meta.color }} /> {sport}
    </span>
  );
}

export function StatusBadge({ status }) {
  return <span className={`badge ${status === 'Active' ? 'badge-green' : 'badge-coral'}`}>{status}</span>;
}

export function Empty({ title, text, action }) {
  return (
    <div className="empty">
      <svg viewBox="0 0 64 64" className="empty-art" aria-hidden="true">
        <circle cx="32" cy="32" r="20" fill="none" stroke="#c9d8bd" strokeWidth="4" strokeDasharray="6 7" />
        <path d="M18 26 Q32 38 46 26" fill="none" stroke="#ff8a5c" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <h4>{title}</h4>
      <p>{text}</p>
      {action}
    </div>
  );
}

export function StatCard({ label, value, sub, accent = '#1d7a4f', onClick }) {
  return (
    <button className="stat-card" onClick={onClick} style={{ '--stat-accent': accent }}>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
      {sub && <span className="stat-sub">{sub}</span>}
    </button>
  );
}

/* ---------- modal + forms ---------- */
export function Modal({ title, onClose, children, wide = false }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, error, children, wide = false }) {
  return (
    <label className={`field ${wide ? 'field-wide' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <em className="field-error">{error}</em>}
    </label>
  );
}

export function ConfirmModal({ title, text, confirmLabel = 'Delete', onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="muted">{text}</p>
      <div className="form-actions">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-danger" onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</button>
      </div>
    </Modal>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.kind === 'error' ? 'toast-error' : ''}`}>
          {t.kind === 'error' ? '⚠ ' : '✓ '}{t.message}
        </div>
      ))}
    </div>
  );
}

/* Small inline SVG icons (no emoji dependence for core UI) */
export const Icon = {
  bell: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8" /><path d="M13.7 20a2 2 0 0 1-3.4 0" /></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>,
  users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 5.5a3.5 3.5 0 0 1 0 6.4M18.5 15.3c1.6.7 2.7 2.2 3.1 4.7" /></svg>,
  trophy: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4a3 3 0 0 0 3.4 3M17 6h3a3 3 0 0 1-3.4 3M12 14v4M8.5 21h7M12 18c-1.5 0-2.5 1.2-2.8 3h5.6C14.5 19.2 13.5 18 12 18Z" /></svg>,
  chat: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z" transform="translate(0,-1)" /><path d="M8 11h8M8 14.5h5" /></svg>,
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m4 11 8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9Z" /></svg>,
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6" /></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="m4.5 12.5 5 5 10-11" /></svg>,
  plus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>,
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>,
  star: <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" /></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>,
  card: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18M7 15h4" /></svg>,
  grid: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg>,
  whistle: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10" cy="14" r="6" /><path d="M10 8V5h9l-2 5h-4.5M10 14h.01" /></svg>,
};
