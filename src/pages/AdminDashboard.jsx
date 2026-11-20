import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

const empty = { title: '', description: '', category: 'Residential', imageUrl: '', location: '' };

export default function AdminDashboard() {
  const [works, setWorks] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const nav = useNavigate();

  const load = () => api.get('/works').then(r => setWorks(r.data));
  useEffect(() => { load(); }, []);

  const logout = () => { localStorage.removeItem('adminToken'); nav('/admin/login'); };

  const submit = async e => {
    e.preventDefault();
    if (editingId) await api.put(`/works/${editingId}`, form);
    else await api.post('/works', form);
    setForm(empty); setEditingId(null); load();
  };

  const edit = w => { setForm(w); setEditingId(w._id); window.scrollTo(0, 0); };

  const del = async id => {
    if (!confirm('Delete this work?')) return;
    await api.delete(`/works/${id}`); load();
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
      <header style={{ background: 'var(--navy)', color: '#fff', padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h2>SegSam Admin</h2>
          <button onClick={logout} style={{
            background: 'transparent', color: '#fff', border: '1px solid #fff',
            padding: '8px 20px', borderRadius: 50, cursor: 'pointer'
          }}>Logout</button>
        </div>
      </header>

      <div className="container" style={{ padding: '40px 24px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: 32 }}>
        {/* Form */}
        <form onSubmit={submit} style={{ background: '#fff', padding: 28, borderRadius: 20, height: 'fit-content', boxShadow: '0 10px 40px rgba(0,0,0,.06)' }}>
          <h3 style={{ marginBottom: 20 }}>{editingId ? 'Edit Work' : 'Add New Work'}</h3>
          {['title', 'imageUrl', 'location'].map(f => (
            <input key={f} required={f === 'title' || f === 'imageUrl'}
              placeholder={{ title: 'Title', imageUrl: 'Image URL', location: 'Location (optional)' }[f]}
              value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
              style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 10, border: '2px solid #e2e8f0' }} />
          ))}
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
            style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 10, border: '2px solid #e2e8f0' }}>
            {['Residential', 'Commercial', 'Interior', 'Exterior'].map(c => <option key={c}>{c}</option>)}
          </select>
          <textarea required rows={4} placeholder="Description" value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            style={{ width: '100%', padding: 12, marginBottom: 16, borderRadius: 10, border: '2px solid #e2e8f0', fontFamily: 'inherit' }} />
          <button className="btn-primary" type="submit" style={{ width: '100%' }}>
            {editingId ? 'Update' : 'Publish'}
          </button>
          {editingId && <button type="button" onClick={() => { setForm(empty); setEditingId(null); }}
            style={{ width: '100%', marginTop: 8, padding: 12, background: 'transparent', border: 'none', color: '#666', cursor: 'pointer' }}>Cancel</button>}
        </form>

        {/* List */}
        <div>
          <h3 style={{ marginBottom: 20 }}>All Works ({works.length})</h3>
          <div style={{ display: 'grid', gap: 16 }}>
            {works.map(w => (
              <div key={w._id} style={{ display: 'flex', gap: 16, background: '#fff', padding: 16, borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,.04)' }}>
                <div style={{ width: 100, height: 100, borderRadius: 12, backgroundImage: `url(${w.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <h4>{w.title}</h4>
                  <p style={{ color: '#666', fontSize: 14 }}>{w.category} · {w.location || '—'}</p>
                  <p style={{ color: '#999', fontSize: 13, marginTop: 4 }}>{w.description.slice(0, 80)}…</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button onClick={() => edit(w)} style={{ padding: '6px 16px', borderRadius: 8, border: '1px solid var(--blue)', background: '#fff', color: 'var(--blue)', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => del(w._id)} style={{ padding: '6px 16px', borderRadius: 8, border: 'none', background: 'var(--red)', color: '#fff', cursor: 'pointer' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}