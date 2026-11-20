import { useEffect, useState } from 'react';
import api from '../api/client';
import Navbar from '../components/Navbar';

export default function Portfolio() {
  const [works, setWorks] = useState([]);
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Exterior'];

  useEffect(() => { api.get('/works').then(r => setWorks(r.data)); }, []);

  const filtered = filter === 'All' ? works : works.filter(w => w.category === filter);

  return (
    <>
      <Navbar />
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0A2A88, #1E5FD6)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: 56, marginBottom: 12 }}>Our Portfolio</h1>
          <p style={{ fontSize: 18, opacity: .9 }}>Real projects, real results.</p>
        </div>
      </section>
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 50, flexWrap: 'wrap' }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                style={{
                  padding: '10px 24px', borderRadius: 50, cursor: 'pointer', fontWeight: 600,
                  border: filter === c ? 'none' : '2px solid #ddd',
                  background: filter === c ? 'var(--red)' : '#fff',
                  color: filter === c ? '#fff' : 'var(--navy)'
                }}>{c}</button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 28 }}>
            {filtered.map(w => (
              <div key={w._id} style={{ borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 10px 40px rgba(0,0,0,.08)' }}>
                <div style={{ height: 260, backgroundImage: `url(${w.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: 24 }}>
                  <span style={{ color: 'var(--red)', fontSize: 12, fontWeight: 700 }}>{w.category.toUpperCase()}</span>
                  <h3 style={{ marginTop: 8 }}>{w.title}</h3>
                  <p style={{ color: '#666', marginTop: 8, fontSize: 14 }}>{w.description}</p>
                  {w.location && <p style={{ color: 'var(--blue)', fontSize: 13, marginTop: 12, fontWeight: 600 }}>📍 {w.location}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}