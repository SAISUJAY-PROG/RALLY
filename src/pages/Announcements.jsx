import { useState } from 'react';
import { todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import { AnnouncementForm } from '../components/forms.jsx';
import { Avatar, ConfirmModal, Empty, Icon, fmtDate } from '../components/ui.jsx';

export default function Announcements() {
  const { db, update, toast, isAdmin, currentUser, logActivity, notify } = useStore();
  const [publishing, setPublishing] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [draft, setDraft] = useState('');
  const [replyDrafts, setReplyDrafts] = useState({});
  const [openReplies, setOpenReplies] = useState({});

  const publish = (values) => {
    update((d) => {
      d.announcements.unshift({ id: uid('a'), date: todayIso(), author: currentUser.name, ...values });
      logActivity(d, `${currentUser.name} published “${values.title}”`);
      notify(d, 'New announcement', values.title);
      return d;
    });
    setPublishing(false);
    toast('Announcement published. Everyone has been notified.');
  };

  const deleteAnnouncement = (item) => {
    update((d) => {
      d.announcements = d.announcements.filter((a) => a.id !== item.id);
      logActivity(d, `Announcement removed: ${item.title}`);
      return d;
    });
    toast('Announcement deleted.');
  };

  const postMessage = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (text.length < 2) { toast('Write a message first.', 'error'); return; }
    update((d) => {
      d.messages.unshift({
        id: uid('m'), authorId: currentUser.id, authorName: currentUser.name,
        text, date: todayIso(), replies: [],
      });
      logActivity(d, `${currentUser.name} started a discussion in Club Talk`);
      return d;
    });
    setDraft('');
    toast('Posted to Club Talk.');
  };

  const postReply = (message) => {
    const text = (replyDrafts[message.id] || '').trim();
    if (text.length < 1) { toast('Write a reply first.', 'error'); return; }
    update((d) => {
      d.messages.find((m) => m.id === message.id).replies.push({
        id: uid('r'), authorName: currentUser.name, text, date: todayIso(),
      });
      return d;
    });
    setReplyDrafts((r) => ({ ...r, [message.id]: '' }));
    toast('Reply posted.');
  };

  const deleteMessage = (message) => {
    update((d) => {
      d.messages = d.messages.filter((m) => m.id !== message.id);
      return d;
    });
    toast('Message deleted.');
  };

  const avatarFor = (name, id) =>
    db.users.find((u) => u.id === id) || { name, color: '#475569' };

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Communication</span>
          <h1>Club Talk</h1>
          <p className="muted">Announcements, notices and member discussion — one organised feed.</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setPublishing(true)}>
            {Icon.plus} Publish announcement
          </button>
        )}
      </div>

      <div className="two-col talk-grid">
        <section>
          <h2 className="section-heading">Announcements</h2>
          <div className="stack">
            {db.announcements.map((a) => (
              <article key={a.id} className="card announcement-card">
                <div className="card-top">
                  <span className="badge badge-lime">{a.category}</span>
                  <span className="muted small">{fmtDate(a.date)}</span>
                </div>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                <div className="card-actions spread">
                  <span className="muted small">Posted by {a.author}</span>
                  {isAdmin && (
                    <button className="btn btn-danger-ghost" onClick={() => setDeleting(a)}>Delete</button>
                  )}
                </div>
              </article>
            ))}
            {!db.announcements.length && (
              <Empty title="No announcements yet"
                text={isAdmin ? 'Publish the first club announcement.' : 'Club announcements will appear here.'} />
            )}
          </div>
        </section>

        <section>
          <h2 className="section-heading">Member discussion</h2>
          <form className="card composer" onSubmit={postMessage}>
            <div className="composer-row">
              <Avatar user={currentUser} size={40} />
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Share something with the club, ${currentUser.name.split(' ')[0]}…`}
                rows="2"
              />
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">Post message</button>
            </div>
          </form>

          <div className="stack">
            {db.messages.map((m) => (
              <article key={m.id} className="card message-card">
                <div className="message-head">
                  <Avatar user={avatarFor(m.authorName, m.authorId)} size={40} />
                  <div>
                    <strong>{m.authorName}</strong>
                    <small>{fmtDate(m.date)}</small>
                  </div>
                  {(isAdmin || m.authorId === currentUser.id) && (
                    <button className="text-btn danger-text" onClick={() => deleteMessage(m)}>Delete</button>
                  )}
                </div>
                <p>{m.text}</p>
                <button className="text-btn"
                  onClick={() => setOpenReplies((o) => ({ ...o, [m.id]: !o[m.id] }))}>
                  {m.replies.length} {m.replies.length === 1 ? 'reply' : 'replies'}
                  {openReplies[m.id] ? ' · Hide' : ' · Reply'}
                </button>
                {openReplies[m.id] && (
                  <div className="replies">
                    {m.replies.map((r) => (
                      <div key={r.id} className="reply">
                        <Avatar user={avatarFor(r.authorName)} size={30} />
                        <div><strong>{r.authorName}</strong><p>{r.text}</p></div>
                      </div>
                    ))}
                    <div className="reply-form">
                      <input
                        value={replyDrafts[m.id] || ''}
                        onChange={(e) => setReplyDrafts((d) => ({ ...d, [m.id]: e.target.value }))}
                        placeholder="Write a reply…"
                        onKeyDown={(e) => e.key === 'Enter' && postReply(m)}
                      />
                      <button className="btn btn-forest" onClick={() => postReply(m)}>Reply</button>
                    </div>
                  </div>
                )}
              </article>
            ))}
            {!db.messages.length && (
              <Empty title="No discussion yet" text="Start the first conversation with your club." />
            )}
          </div>
        </section>
      </div>

      {publishing && <AnnouncementForm onSave={publish} onClose={() => setPublishing(false)} />}
      {deleting && (
        <ConfirmModal
          title="Delete this announcement?"
          text={`“${deleting.title}” will be removed from the club feed.`}
          onConfirm={() => deleteAnnouncement(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}
