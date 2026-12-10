import { useState } from 'react';
import { SPORTS } from '../lib/seed.js';
import { Field, Modal } from './ui.jsx';

const sportOptions = SPORTS.map((s) => <option key={s.name}>{s.name}</option>);

function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));
  return { values, setValues, errors, setErrors, set };
}

export function MemberForm({ initial, onSave, onClose }) {
  const isNew = !initial?.id;
  const { values, errors, setErrors, set } = useForm({
    name: '', email: '', phone: '', sport: 'Football', status: 'Active',
    ...initial,
  });
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (values.name.trim().length < 2) errs.name = 'Enter the member’s full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = 'Enter a valid email address.';
    if (values.phone && !/^[0-9+ -]{10,15}$/.test(values.phone)) errs.phone = 'Enter a valid phone number.';
    setErrors(errs);
    if (!Object.keys(errs).length) {
      // Never pass password fields through the form: new members get the
      // temporary password hashed in Members.jsx, edits keep the old hash.
      const { password, passwordHash, ...safe } = values;
      onSave({ ...safe, name: values.name.trim(), email: values.email.trim().toLowerCase() });
    }
  };
  return (
    <Modal title={isNew ? 'Add member' : 'Edit member'} onClose={onClose}>
      <form onSubmit={submit} className="form-grid" noValidate>
        <Field label="Full name" error={errors.name}><input value={values.name} onChange={set('name')} placeholder="e.g. Asha Verma" /></Field>
        <Field label="Email" error={errors.email}><input type="email" value={values.email} onChange={set('email')} placeholder="asha@example.com" /></Field>
        <Field label="Phone (optional)" error={errors.phone}><input value={values.phone || ''} onChange={set('phone')} placeholder="10-digit mobile number" /></Field>
        <Field label="Primary sport"><select value={values.sport} onChange={set('sport')}>{sportOptions}</select></Field>
        <Field label="Membership status">
          <select value={values.status} onChange={set('status')}><option>Active</option><option>Paused</option></select>
        </Field>
        {isNew && <p className="hint field-wide">The member can sign in with this email and the temporary password <strong>member123</strong>.</p>}
        <div className="form-actions field-wide">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">{isNew ? 'Add member' : 'Save changes'}</button>
        </div>
      </form>
    </Modal>
  );
}

export function SessionForm({ initial, onSave, onClose }) {
  const isNew = !initial?.id;
  const { values, errors, setErrors, set } = useForm({
    title: '', sport: 'Football', coach: '', date: '', time: '06:00', venue: '',
    level: 'All levels', capacity: 20, details: '', ...initial,
  });
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (values.title.trim().length < 3) errs.title = 'Give the session a clear title.';
    if (values.coach.trim().length < 2) errs.coach = 'Enter the coach’s name.';
    if (!values.date) errs.date = 'Pick a date.';
    if (!values.time) errs.time = 'Pick a start time.';
    if (values.venue.trim().length < 2) errs.venue = 'Enter the venue.';
    if (!(+values.capacity > 0)) errs.capacity = 'Capacity must be at least 1.';
    setErrors(errs);
    if (!Object.keys(errs).length) onSave({ ...values, capacity: +values.capacity });
  };
  return (
    <Modal title={isNew ? 'Create training session' : 'Edit training session'} onClose={onClose} wide>
      <form onSubmit={submit} className="form-grid" noValidate>
        <Field label="Session title" error={errors.title} wide><input value={values.title} onChange={set('title')} placeholder="e.g. Football — Morning Conditioning" /></Field>
        <Field label="Sport"><select value={values.sport} onChange={set('sport')}>{sportOptions}</select></Field>
        <Field label="Coach" error={errors.coach}><input value={values.coach} onChange={set('coach')} placeholder="Coach name" /></Field>
        <Field label="Date" error={errors.date}><input type="date" value={values.date} onChange={set('date')} /></Field>
        <Field label="Start time" error={errors.time}><input type="time" value={values.time} onChange={set('time')} /></Field>
        <Field label="Venue" error={errors.venue}><input value={values.venue} onChange={set('venue')} placeholder="Main Turf" /></Field>
        <Field label="Level">
          <select value={values.level} onChange={set('level')}>
            <option>All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
        </Field>
        <Field label="Capacity" error={errors.capacity}><input type="number" min="1" value={values.capacity} onChange={set('capacity')} /></Field>
        <Field label="Session details" wide><textarea rows="3" value={values.details} onChange={set('details')} placeholder="What will members do? What should they bring?" /></Field>
        <div className="form-actions field-wide">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">{isNew ? 'Create session' : 'Save changes'}</button>
        </div>
      </form>
    </Modal>
  );
}

export function EventForm({ initial, onSave, onClose }) {
  const isNew = !initial?.id;
  const { values, errors, setErrors, set } = useForm({
    title: '', sport: 'Football', date: '', time: '09:00', venue: '', slots: 32, desc: '', ...initial,
  });
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (values.title.trim().length < 3) errs.title = 'Give the event a name.';
    if (!values.date) errs.date = 'Pick a date.';
    if (!values.time) errs.time = 'Pick a start time.';
    if (values.venue.trim().length < 2) errs.venue = 'Enter the venue.';
    if (!(+values.slots > 0)) errs.slots = 'Slots must be at least 1.';
    if (values.desc.trim().length < 10) errs.desc = 'Add a short description (10+ characters).';
    setErrors(errs);
    if (!Object.keys(errs).length) onSave({ ...values, slots: +values.slots });
  };
  return (
    <Modal title={isNew ? 'Create event' : 'Edit event'} onClose={onClose} wide>
      <form onSubmit={submit} className="form-grid" noValidate>
        <Field label="Event name" error={errors.title} wide><input value={values.title} onChange={set('title')} placeholder="e.g. Inter-Club Football Cup" /></Field>
        <Field label="Sport"><select value={values.sport} onChange={set('sport')}>{sportOptions}</select></Field>
        <Field label="Date" error={errors.date}><input type="date" value={values.date} onChange={set('date')} /></Field>
        <Field label="Start time" error={errors.time}><input type="time" value={values.time} onChange={set('time')} /></Field>
        <Field label="Venue" error={errors.venue}><input value={values.venue} onChange={set('venue')} placeholder="Main Turf" /></Field>
        <Field label="Total slots" error={errors.slots}><input type="number" min="1" value={values.slots} onChange={set('slots')} /></Field>
        <Field label="Description" error={errors.desc} wide><textarea rows="3" value={values.desc} onChange={set('desc')} placeholder="Format, prizes, who can join…" /></Field>
        <div className="form-actions field-wide">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">{isNew ? 'Create event' : 'Save changes'}</button>
        </div>
      </form>
    </Modal>
  );
}

export function AnnouncementForm({ onSave, onClose }) {
  const { values, errors, setErrors, set } = useForm({ title: '', category: 'Club news', body: '' });
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (values.title.trim().length < 3) errs.title = 'Give the announcement a headline.';
    if (values.body.trim().length < 10) errs.body = 'Write the announcement (10+ characters).';
    setErrors(errs);
    if (!Object.keys(errs).length) onSave(values);
  };
  return (
    <Modal title="Publish announcement" onClose={onClose}>
      <form onSubmit={submit} className="form-grid" noValidate>
        <Field label="Headline" error={errors.title} wide><input value={values.title} onChange={set('title')} placeholder="e.g. New morning football batch" /></Field>
        <Field label="Category" wide>
          <select value={values.category} onChange={set('category')}>
            <option>Club news</option><option>Schedule update</option><option>Event</option><option>Notice</option>
          </select>
        </Field>
        <Field label="Message" error={errors.body} wide><textarea rows="4" value={values.body} onChange={set('body')} placeholder="Tell the club what is happening…" /></Field>
        <div className="form-actions field-wide">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">Publish to club</button>
        </div>
      </form>
    </Modal>
  );
}
