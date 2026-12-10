import { useMemo, useState } from 'react';
import { SPORTS, todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import { hashPassword } from '../lib/password.js';
import { MemberForm } from '../components/forms.jsx';
import { Avatar, ConfirmModal, Empty, Icon, SportBadge, StatusBadge, fmtDate } from '../components/ui.jsx';

export default function Members() {
  const { db, update, toast, isAdmin, currentUser, logActivity, notify } = useStore();
  const [query, setQuery] = useState('');
  const [sport, setSport] = useState('All');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('name');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const members = useMemo(() => {
    const list = db.users
      .filter((u) => u.role === 'member')
      .filter((u) => sport === 'All' || u.sports.includes(sport))
      .filter((u) => status === 'All' || u.status === status)
      .filter((u) => (u.name + u.email + u.sport).toLowerCase().includes(query.toLowerCase()));
    return [...list].sort((a, b) =>
      sort === 'joined' ? b.joined.localeCompare(a.joined)
        : sort === 'sport' ? a.sport.localeCompare(b.sport) || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name));
  }, [db.users, query, sport, status, sort]);

  const saveMember = async (values) => {
    const duplicate = db.users.some(
      (u) => u.email === values.email && u.id !== (editing === 'new' ? null : editing.id),
    );
    if (duplicate) { toast('A member with this email already exists.', 'error'); return; }
    if (editing === 'new') {
      const passwordHash = await hashPassword('member123');
      update((draft) => {
        draft.users.push({
          id: uid('u'), role: 'member', sports: [values.sport], joined: todayIso(),
          color: '#1d7a4f', passwordHash, ...values,
        });
        logActivity(draft, `${values.name} was added as a member (${values.sport})`);
        notify(draft, 'Welcome to the club', `${values.name} joined RALLY (${values.sport}).`);
        return draft;
      });
      toast(`${values.name} added. They can sign in with member123.`);
    } else {
      update((draft) => {
        const target = draft.users.find((u) => u.id === editing.id);
        Object.assign(target, values);
        if (!target.sports.includes(values.sport)) target.sports = [values.sport, ...target.sports];
        logActivity(draft, `Member updated: ${values.name}`);
        return draft;
      });
      toast('Member information updated.');
    }
    setEditing(null);
  };

  const deleteMember = (member) => {
    update((draft) => {
      draft.users = draft.users.filter((u) => u.id !== member.id);
      draft.sessions.forEach((s) => { s.registered = s.registered.filter((id) => id !== member.id); });
      draft.events.forEach((e) => { e.registered = e.registered.filter((id) => id !== member.id); });
      draft.attendance = draft.attendance.filter((a) => a.memberId !== member.id);
      logActivity(draft, `${member.name} was removed from the club`);
      return draft;
    });
    toast(`${member.name} removed from the club.`);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Directory</span>
          <h1>Members</h1>
          <p className="muted">
            {db.users.filter((u) => u.role === 'member').length} registered members
            {isAdmin ? ' — add, edit or remove members here.' : ' — find your training partners.'}
          </p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setEditing('new')}>
            {Icon.plus} Add member
          </button>
        )}
      </div>

      <div className="toolbar">
        <label className="search-box">
          <span className="meta-icon">{Icon.search}</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, sport…" />
        </label>
        <select value={sport} onChange={(e) => setSport(e.target.value)} aria-label="Filter by sport">
          <option>All</option>
          {SPORTS.map((s) => <option key={s.name}>{s.name}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option>All</option><option>Active</option><option>Paused</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort members">
          <option value="name">Sort: Name A–Z</option>
          <option value="joined">Sort: Newest first</option>
          <option value="sport">Sort: Sport</option>
        </select>
      </div>

      {members.length
        ? (
          <div className="cards-grid">
            {members.map((member) => (
              <article key={member.id} className="card member-card">
                <div className="member-head">
                  <Avatar user={member} size={56} />
                  <div>
                    <h3>{member.name}{member.id === currentUser.id && <span className="you-chip">You</span>}</h3>
                    <StatusBadge status={member.status} />
                  </div>
                </div>
                <div className="badge-row">
                  {member.sports.map((s) => <SportBadge key={s} sport={s} />)}
                </div>
                <p className="meta">{member.email}</p>
                <p className="meta">{member.plan ? `${member.plan} plan` : 'Membership plan pending'}</p>
                <p className="muted small">Joined {fmtDate(member.joined)}</p>
                {isAdmin && (
                  <div className="card-actions">
                    <button className="btn btn-ghost" onClick={() => setEditing(member)}>Edit</button>
                    <button className="btn btn-danger-ghost" onClick={() => setDeleting(member)}>Remove</button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )
        : (
          <Empty title="No members match"
            text="Try a different search or filter."
            action={<button className="btn btn-ghost" onClick={() => { setQuery(''); setSport('All'); setStatus('All'); }}>Clear filters</button>} />
        )}

      {editing && (
        <MemberForm
          initial={editing === 'new' ? undefined : editing}
          onSave={saveMember}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <ConfirmModal
          title="Remove this member?"
          text={`${deleting.name} will be removed, along with their registrations and attendance records.`}
          confirmLabel="Remove member"
          onConfirm={() => deleteMember(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}
