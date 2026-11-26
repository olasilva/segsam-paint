import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api.js';
import { categories } from '../../config.js';

export default function WorkForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  // Changed 'images' to 'image' to match your backend schema
  const [fields, setFields] = useState({ 
    title: '', 
    category: categories ? categories[0] : 'Residential', 
    location: '', 
    completedAt: '', 
    description: '',
    image: '' // Added image URL field
  });
  
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editing) return;
    api.work(id).then((w) => {
      setFields({ 
        title: w.title, 
        category: w.category, 
        location: w.location || '', 
        completedAt: w.completedAt ? w.completedAt.split('T')[0] : '', 
        description: w.description || '',
        image: w.image || '' 
      });
    }).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [id, editing]);

  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!fields.title.trim()) return setError('Add a title for this work.');
    if (!fields.image.trim()) return setError('Add an image URL.');
    
    setBusy(true); 
    setError('');
    
    try {
      if (editing) {
        await api.updateWork(id, fields);
      } else {
        await api.createWork(fields);
      }
      navigate('/admin');
    } catch (err) {
      if (err.status === 401) navigate('/admin/login'); 
      else setError(err.message);
      setBusy(false);
    }
  }

  if (loading) return <p className="muted">Loading...</p>;

  return (
    <>
      <div className="admin__head">
        <h1>{editing ? 'Edit work' : 'Post new work'}</h1>
        <Link to="/admin" className="link">Back to dashboard</Link>
      </div>
      <form className="form form--admin" onSubmit={submit}>
        
        <label>Title
          <input value={fields.title} onChange={set('title')} maxLength={120} placeholder="Example: Four-bedroom duplex, full repaint" required />
        </label>

        <div className="form__grid form__grid--3">
          <label>Category
            <select value={fields.category} onChange={set('category')}>
              {['Residential', 'Commercial', 'Interior', 'Exterior'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Location
            <input value={fields.location} onChange={set('location')} maxLength={100} placeholder="Example: Maitama, Abuja" />
          </label>
          <label>Date completed
            <input type="date" value={fields.completedAt} onChange={set('completedAt')} />
          </label>
        </div>

        <label>Image URL (Link to a photo)
          <input 
            value={fields.image} 
            onChange={set('image')} 
            placeholder="https://images.unsplash.com/photo-..." 
            required 
          />
        </label>
        {fields.image && (
          <div style={{ marginTop: '10px' }}>
            <img src={fields.image} alt="Preview" style={{ height: '150px', borderRadius: '8px', objectFit: 'cover' }} />
          </div>
        )}

        <label>Description
          <textarea rows="6" value={fields.description} onChange={set('description')} maxLength={4000} placeholder="What was done, the paint and finish used..." required />
        </label>

        {error && <p className="form__error" role="alert">{error}</p>}
        
        <div className="form__actions">
          <button className="btn btn--red" disabled={busy}>{busy ? 'Saving...' : editing ? 'Save changes' : 'Publish work'}</button>
          <Link to="/admin" className="btn btn--outline">Cancel</Link>
        </div>
      </form>
    </>
  );
}