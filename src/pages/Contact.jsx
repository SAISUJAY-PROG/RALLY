import { useStore } from '../lib/store.jsx';
import { ContactSection, EnquiriesPanel } from '../components/sections.jsx';
import { StatCard } from '../components/ui.jsx';

export default function Contact({ go }) {
  const { db, isAdmin } = useStore();
  const newCount = db.enquiries.filter((e) => e.status === 'New').length;

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Contact</span>
          <h1>Talk to the club</h1>
          <p className="muted">Visit us, WhatsApp us, email us — or send an enquiry and we will reply.</p>
        </div>
        <div className="quick-actions">
          <button className="btn btn-ghost" onClick={() => go('coaches')}>Meet the coaches</button>
          <button className="btn btn-ghost" onClick={() => go('plans')}>Membership plans</button>
        </div>
      </div>

      <ContactSection />

      {isAdmin && (
        <>
          <div className="stats-grid" style={{ marginTop: 20 }}>
            <StatCard label="Total enquiries" value={db.enquiries.length} sub="From the contact form" onClick={() => go('dashboard')} />
            <StatCard label="Waiting for reply" value={newCount} sub="Marked New below" accent="#e05f2a" onClick={() => go('dashboard')} />
            <StatCard label="Handled" value={db.enquiries.length - newCount} sub="Marked Done" accent="#7c3aed" onClick={() => go('dashboard')} />
          </div>
          <section className="panel">
            <div className="panel-head"><h2>Club enquiries (admin)</h2>
              <span className="muted small">{newCount} new</span></div>
            <EnquiriesPanel />
          </section>
        </>
      )}
    </>
  );
}
