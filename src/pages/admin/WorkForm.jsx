import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, assetUrl } from '../../api.js';
import { categories } from '../../config.js';

export default function WorkForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [fields, setFields] = useState({ 
    title: '', 
    category: categories ? categories[0] : 'Residential', 
    location: '', 
    completedAt: '', 
    description: '' 
  });
  
  const [images, setImages] = useState([]); // New files picked from PC
  const [existingImages, setExistingImages] = useState([]); // Saved URLs from backend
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
        // Handle date format for the input
        completedAt: w.completedAt ? w.completedAt.split('T')[0] : '', 
        description: w.description || '' 
      });
      setExistingImages(w.images || []);
    }).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [id, editing]);

  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value });

  const pick = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
    e.target.value = ''; // Reset input so you can select the same file again if needed
  };

  async function submit(e) {
    e.preventDefault();
    if (!fields.title.trim()) return setError('Add a title for this work.');
    if (!editing && images.length === 0) return setError('Please select at least one image.');
    
    setBusy(true); 
    setError('');
    
    const formData = new FormData();
    Object.keys(fields).forEach((key) => formData.append(key, fields[key]));
    
    // Append new images
    images.forEach((image) => formData.append('images', image));

    try {
      if (editing) {
        await api.updateWork(id, formData);
      } else {
        await api.createWork(formData);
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
          <input value={fields.title} onChange={set('title')} required />
        </label>

        <div className="form__grid form__grid--3">
          <label>Category
            <select value={fields.category} onChange={set('category')}>
              {['Residential', 'Commercial', 'Interior', 'Exterior'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Location
            <input value={fields.location} onChange={set('location')} />
          </label>
          <label>Date completed
            <input type="date" value={fields.completedAt} onChange={set('completedAt')} />
          </label>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>Images</label>
          <input 
            type="file" 
            accept="image/*" 
            multiple 
            ref={fileRef} 
            onChange={pick} 
            style={{ display: 'none' }}
          />
          <button type="button" className="btn btn--outline" onClick={() => fileRef.current.click()}>
            + Select Photos from PC
          </button>
        </div>

        {/* Preview of images */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
          {existingImages.map((url, i) => (
            <img key={`existing-${i}`} src={assetUrl(url)} alt="" style={{ height: '100px', borderRadius: '8px', objectFit: 'cover' }} />
          ))}
          {images.map((file, i) => (
            <img key={`new-${i}`} src={URL.createObjectURL(file)} alt="" style={{ height: '100px', borderRadius: '8px', objectFit: 'cover' }} />
          ))}
        </div>

        <label>Description
          <textarea rows="6" value={fields.description} onChange={set('description')} required />
        </label>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <div className="form__actions">
          <button className="btn btn--red" disabled={busy}>{busy ? 'Uploading...' : 'Publish work'}</button>
          <Link to="/admin" className="btn btn--outline">Cancel</Link>
        </div>
      </form>
    </>
  );
}