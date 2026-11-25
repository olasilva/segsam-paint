import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, assetUrl, compressImage } from '../../api.js';
import { categories } from '../../config.js';

const MAX = 12;

export default function WorkForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [fields, setFields] = useState({ title: '', category: categories[0], location: '', completedAt: '', description: '' });
  const [existing, setExisting] = useState([]); // saved image urls, first = cover
  const [added, setAdded] = useState([]); // { file, preview }
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editing) return;
    api.work(id).then((w) => {
      setFields({ title: w.title, category: w.category, location: w.location || '', completedAt: w.completedAt || '', description: w.description || '' });
      setExisting(w.images);
    }).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [id, editing]);

  useEffect(() => () => added.forEach((a) => URL.revokeObjectURL(a.preview)), []); // eslint-disable-line

  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value });
  const total = existing.length + added.length;

  async function pick(e) {
    const files = [...e.target.files];
    e.target.value = '';
    const room = MAX - total;
    if (files.length > room) setError(`You can add ${room} more photo${room === 1 ? '' : 's'} (limit is ${MAX}).`); else setError('');
    const compressed = await Promise.all(files.slice(0, Math.max(room, 0)).map(compressImage));
    setAdded((cur) => [...cur, ...compressed.map((file) => ({ file, preview: URL.createObjectURL(file) }))]);
  }

  const makeCover = (url) => setExisting([url, ...existing.filter((u) => u !== url)]);

  async function submit(e) {
    e.preventDefault();
    if (!fields.title.trim()) return setError('Add a title for this work.');
    if (total === 0) return setError('Add at least one photo.');
    setBusy(true); setError('');
    const form = new FormData();
    Object.entries(fields).forEach(([k, v]) => form.append(k, v));
    if (editing) form.append('keepImages', JSON.stringify(existing));
    added.forEach((a) => form.append('images', a.file));
    try {
      if (editing) await api.updateWork(id, form); else await api.createWork(form);
      navigate('/admin');
    } catch (err) {
      if (err.status === 401) navigate('/admin/login'); else setError(err.message);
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
              {[...new Set([...categories, fields.category])].map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Location
            <input value={fields.location} onChange={set('location')} maxLength={100} placeholder="Example: Maitama, Abuja" />
          </label>
          <label>Month completed
            <input type="month" value={fields.completedAt} onChange={set('completedAt')} />
          </label>
        </div>
        <label>Description
          <textarea rows="6" value={fields.description} onChange={set('description')} maxLength={4000} placeholder="What was done, the paint and finish used, and anything the client asked for." />
        </label>

        <fieldset className="photos">
          <legend>Photos ({total} of {MAX})</legend>
          <p className="muted">The first photo is the cover shown on the home page. Large photos are shrunk automatically before upload.</p>
          <ul className="photos__grid">
            {existing.map((url, i) => (
              <li key={url}>
                <img src={assetUrl(url)} alt="" />
                {i === 0 ? <span className="badge">Cover</span> : <button type="button" className="mini" onClick={() => makeCover(url)}>Make cover</button>}
                <button type="button" className="mini mini--x" aria-label="Remove photo" onClick={() => setExisting(existing.filter((u) => u !== url))}>Remove</button>
              </li>
            ))}
            {added.map((a, i) => (
              <li key={a.preview}>
                <img src={a.preview} alt="" />
                {existing.length === 0 && i === 0 && <span className="badge">Cover</span>}
                <button type="button" className="mini mini--x" aria-label="Remove photo" onClick={() => { URL.revokeObjectURL(a.preview); setAdded(added.filter((x) => x !== a)); }}>Remove</button>
              </li>
            ))}
            {total < MAX && (
              <li>
                <button type="button" className="photos__add" onClick={() => fileRef.current.click()}>Add photos</button>
              </li>
            )}
          </ul>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={pick} />
        </fieldset>

        {error && <p className="form__error" role="alert">{error}</p>}
        <div className="form__actions">
          <button className="btn btn--red" disabled={busy}>{busy ? 'Saving...' : editing ? 'Save changes' : 'Publish work'}</button>
          <Link to="/admin" className="btn btn--outline">Cancel</Link>
        </div>
      </form>
    </>
  );
}
