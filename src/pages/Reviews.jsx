import { useMemo, useState } from 'react';
import { SPORTS, todayIso } from '../lib/seed.js';
import { uid, useStore } from '../lib/store.jsx';
import { ReviewCard, avgRating } from '../components/sections.jsx';
import { ConfirmModal, Empty, Field, Icon, Stars } from '../components/ui.jsx';

const FILTERS = [
  { key: 'all', label: 'All reviews', test: () => true },
  { key: 'good', label: 'Good (4–5★)', test: (r) => r.rating >= 4 },
  { key: 'average', label: 'Average (3★)', test: (r) => r.rating === 3 },
  { key: 'bad', label: 'Bad (1–2★)', test: (r) => r.rating <= 2 },
];

export default function Reviews() {
  const { db, update, toast, currentUser, isAdmin, logActivity, notify } = useStore();
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('best'); // best = good reviews up, bad down
  const [query, setQuery] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ rating: 5, sport: currentUser.sport || 'Football', title: '', text: '' });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const average = avgRating(db.reviews);
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: db.reviews.filter((r) => r.rating === stars).length,
  }));

  const visible = useMemo(() => {
    const active = FILTERS.find((f) => f.key === filter);
    const list = db.reviews
      .filter(active.test)
      .filter((r) => (r.name + r.title + r.text + r.sport).toLowerCase().includes(query.toLowerCase()));
    return [...list].sort((a, b) =>
      sort === 'worst' ? a.rating - b.rating || b.date.localeCompare(a.date)
        : sort === 'newest' ? b.date.localeCompare(a.date)
          : b.rating - a.rating || b.date.localeCompare(a.date));
  }, [db.reviews, filter, sort, query]);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.rating) errs.rating = 'Pick a star rating.';
    if (form.title.trim().length < 3) errs.title = 'Give your review a headline.';
    if (form.text.trim().length < 10) errs.text = 'Tell us a little more (10+ characters).';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    update((draft) => {
      draft.reviews.unshift({
        id: uid('rv'), name: currentUser.name, memberId: currentUser.id,
        sport: form.sport, rating: form.rating, title: form.title.trim(),
        text: form.text.trim(), date: todayIso(), color: currentUser.color,
      });
      logActivity(draft, `${currentUser.name} reviewed the club (${form.rating}★)`);
      notify(draft, 'New club review',
        `${currentUser.name} gave RALLY ${form.rating} stars: “${form.title.trim()}”`, 'admin');
      return draft;
    });
    setForm((f) => ({ ...f, title: '', text: '', rating: 5 }));
    setFilter('all');
    setSort('best');
    toast('Thanks! Your review is live on the Reviews page.');
  };

  const remove = (review) => {
    update((draft) => {
      draft.reviews = draft.reviews.filter((r) => r.id !== review.id);
      logActivity(draft, `Admin removed a review by ${review.name}`);
      return draft;
    });
    toast('Review deleted.');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">Reviews</span>
          <h1>What members say</h1>
          <p className="muted">Real reviews from club members — good ones up top, honest ones included.</p>
        </div>
      </div>

      <section className="panel rating-summary">
        <div className="rating-big">
          <strong>{average ? average.toFixed(1) : '—'}</strong>
          <Stars rating={average} size={22} />
          <small>{db.reviews.length} member reviews</small>
        </div>
        <div className="rating-bars">
          {distribution.map(({ stars, count }) => (
            <button key={stars} className="rating-bar-row"
              onClick={() => setFilter(stars >= 4 ? 'good' : stars === 3 ? 'average' : 'bad')}
              aria-label={`Show ${stars}-star reviews`}>
              <span>{stars}★</span>
              <span className="rating-bar">
                <i style={{ width: db.reviews.length ? `${(count / db.reviews.length) * 100}%` : '0%' }} />
              </span>
              <span>{count}</span>
            </button>
          ))}
        </div>
        <p className="muted rating-note">
          {db.reviews.filter((r) => r.rating >= 4).length} of {db.reviews.length} members
          rate RALLY good or excellent. Tap a bar to filter reviews.
        </p>
      </section>

      <div className="toolbar">
        <div className="segmented" role="tablist" aria-label="Review filter">
          {FILTERS.map((f) => (
            <button key={f.key} className={filter === f.key ? 'active' : ''}
              onClick={() => setFilter(f.key)}>{f.label}</button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort reviews">
          <option value="best">Best first (good up, bad down)</option>
          <option value="worst">Worst first</option>
          <option value="newest">Newest first</option>
        </select>
        <label className="search-box">
          <span className="meta-icon">{Icon.search}</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reviews…" aria-label="Search reviews" />
        </label>
      </div>

      {visible.length
        ? (
          <div className="cards-grid">
            {visible.map((r) => (
              <ReviewCard key={r.id} review={r} onDelete={isAdmin ? setDeleting : null} />
            ))}
          </div>
        )
        : <Empty title="No reviews match" text="Try a different filter or search word." />}

      <section className="panel add-review">
        <div className="panel-head"><h2>Add your review</h2></div>
        <form onSubmit={submit} className="form-grid" noValidate>
          <div className="field">
            <span>Your rating</span>
            <div className="star-picker" role="radiogroup" aria-label="Your rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} role="radio" aria-checked={form.rating === n}
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  className={n <= form.rating ? 'star-on' : 'star-off'}
                  onClick={() => setForm((f) => ({ ...f, rating: n }))}>★</button>
              ))}
              <strong>{form.rating}/5</strong>
            </div>
            {errors.rating && <em className="field-error">{errors.rating}</em>}
          </div>
          <Field label="Sport">
            <select value={form.sport} onChange={set('sport')}>
              {SPORTS.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="Headline" error={errors.title} wide>
            <input value={form.title} onChange={set('title')} placeholder="e.g. Best club experience in the city" />
          </Field>
          <Field label="Your review" error={errors.text} wide>
            <textarea rows="3" value={form.text} onChange={set('text')}
              placeholder="Coaching, facilities, community — what should new members know?" />
          </Field>
          <div className="form-actions field-wide">
            <button className="btn btn-primary">Post review as {currentUser.name}</button>
          </div>
        </form>
      </section>

      {deleting && (
        <ConfirmModal title="Delete review?"
          text={`Delete ${deleting.name}’s ${deleting.rating}★ review “${deleting.title}”?`}
          onConfirm={() => remove(deleting)} onClose={() => setDeleting(null)} />
      )}
    </>
  );
}
