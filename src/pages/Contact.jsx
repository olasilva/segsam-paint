import { useState } from 'react';
import api from '../api/client';
import Navbar from '../components/Navbar';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = async e => {
    e.preventDefault();
    await api.post('/contact', form);
    setSent(true);
  };

  return (
    <>
      <Navbar />
      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <h1 style={{ fontSize: 48, marginBottom: 12 }}>Get a Free Quote</h1>
          <p style={{ color: '#666', marginBottom: 40 }}>Tell us about your project — we'll respond within 24 hours.</p>
          {sent ? (
            <div style={{ background: '#e6f9ee', color: '#0a8f4a', padding: 40, borderRadius: 20, textAlign: 'center' }}>
              <h2>✅ Message sent!</h2>
              <p>We'll be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
              {['name', 'email', 'phone'].map(f => (
                <input key={f} required={f !== 'phone'} placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
                  value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                  style={{ padding: 16, borderRadius: 12, border: '2px solid #e2e8f0', fontSize: 16 }} />
              ))}
              <textarea required rows={6} placeholder="Your message…" value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                style={{ padding: 16, borderRadius: 12, border: '2px solid #e2e8f0', fontSize: 16, fontFamily: 'inherit' }} />
              <button className="btn-primary" type="submit">Send Message</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}