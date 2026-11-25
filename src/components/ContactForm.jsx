import { useState } from 'react';
import { api } from '../api.js';
import { site } from '../config.js';

const empty = { name: '', phone: '', email: '', service: '', message: '', website: '' };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: 'idle', error: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: 'sending', error: '' });
    try {
      await api.sendInquiry(form);
      setForm(empty);
      setStatus({ state: 'sent', error: '' });
    } catch (err) {
      setStatus({ state: 'error', error: err.message });
    }
  }

  if (status.state === 'sent') {
    return (
      <div className="form-done" role="status">
        <h3>Message sent</h3>
        <p>Thank you. We will call or write back to you shortly.</p>
        <button className="btn btn--blue" onClick={() => setStatus({ state: 'idle', error: '' })}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form__grid">
        <label>Your name
          <input value={form.name} onChange={set('name')} autoComplete="name" required />
        </label>
        <label>Phone number
          <input value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" />
        </label>
        <label>Email (optional)
          <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
        </label>
        <label>What do you need painted?
          <select value={form.service} onChange={set('service')}>
            <option value="">Choose a service</option>
            {site.services.map((s) => <option key={s.name}>{s.name}</option>)}
          </select>
        </label>
      </div>
      <label>Tell us about the job
        <textarea rows="5" value={form.message} onChange={set('message')} placeholder="Location, number of rooms or size of the building, and when you would like to start." required />
      </label>
      <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} name="website" />
      {status.state === 'error' && <p className="form__error" role="alert">{status.error}</p>}
      <div className="form__actions">
        <button className="btn btn--red" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        <a className="btn btn--ghost-light" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
    </form>
  );
}
