import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api/client';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

export default function Home() {
  const [recent, setRecent] = useState([]);
  useEffect(() => { api.get('/works').then(r => setRecent(r.data.slice(0, 6))); }, []);

  const services = [
    { t: 'Interior Painting', d: 'Flawless walls, ceilings and trim.', icon: '🎨' },
    { t: 'Exterior Painting', d: 'Weather-resistant coatings that last.', icon: '🏠' },
    { t: 'Commercial', d: 'Offices, retail and industrial spaces.', icon: '🏢' },
    { t: 'Wallpaper & Texture', d: 'Custom finishes and decorative art.', icon: '✨' },
  ];

  return (
    <>
      <Navbar />
      <Hero />

      {/* Services */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <h2 style={{ fontSize: 44, textAlign: 'center', marginBottom: 16 }}>Our Services</h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: 60 }}>From single rooms to full buildings — we paint it all.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {services.map((s, i) => (
              <motion.div key={s.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * .1 }} viewport={{ once: true }}
                style={{ background: '#fff', padding: 36, borderRadius: 20, boxShadow: '0 10px 40px rgba(0,0,0,.06)' }}>
                <div style={{ fontSize: 42, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ color: 'var(--blue)', marginBottom: 8 }}>{s.t}</h3>
                <p style={{ color: '#666' }}>{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Works */}
      <section style={{ padding: '100px 0', background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 50 }}>
            <div>
              <h2 style={{ fontSize: 44 }}>Recent Work</h2>
              <p style={{ color: '#666' }}>Our latest projects, freshly delivered.</p>
            </div>
            <a href="/portfolio" style={{ color: 'var(--blue)', fontWeight: 700 }}>View all →</a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {recent.map((w, i) => (
              <motion.div key={w._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * .08 }} viewport={{ once: true }}
                style={{ borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 10px 40px rgba(0,0,0,.08)' }}>
                <div style={{
                  height: 220, backgroundImage: `url(${w.imageUrl})`,
                  backgroundSize: 'cover', backgroundPosition: 'center'
                }} />
                <div style={{ padding: 24 }}>
                  <span style={{ color: 'var(--red)', fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>
                    {w.category.toUpperCase()}
                  </span>
                  <h3 style={{ marginTop: 8, fontSize: 20 }}>{w.title}</h3>
                  <p style={{ color: '#666', fontSize: 14, marginTop: 8 }}>{w.description.slice(0, 90)}…</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '100px 0', background: 'linear-gradient(135deg, #0A2A88, #1E5FD6)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 48, marginBottom: 24 }}>Ready to transform your space?</h2>
          <p style={{ fontSize: 18, opacity: .9, marginBottom: 40 }}>Get a free estimate today — no strings attached.</p>
          <a href="/contact"><button className="btn-primary" style={{ fontSize: 18 }}>Request a Quote</button></a>
        </div>
      </section>

      <footer style={{ background: '#001845', color: '#fff', padding: '40px 0', textAlign: 'center' }}>
        <div className="container">
          <p>© {new Date().getFullYear()} SegSam Paint. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}