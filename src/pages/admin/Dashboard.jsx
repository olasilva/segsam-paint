import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, assetUrl, formatDate } from '../../api.js';

export default function Dashboard() {
  const [tab, setTab] = useState('works');
  const [works, setWorks] = useState(null);
  const [inquiries, setInquiries] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const load = useCallback(async () => {
    try {
      const [w, i] = await Promise.all([api.works(), api.inquiries()]);
      setWorks(w); setInquiries(i);
    } catch (err) {
      if (err.status === 401) navigate('/admin/login'); else setError(err.message);
    }
  }, [navigate]);

  useEffect(() => { load(); }, [load]);

  async function removeWork(w) {
    if (!window.confirm(`Delete "${w.title}"? This removes its photos too and cannot be undone.`)) return;
    try { await api.deleteWork(w.id); setWorks(works.filter((x) => x.id !== w.id)); } catch (e) { setError(e.message); }
  }
  async function toggleRead(m) {
    try { const u = await api.markInquiry(m.id, !m.read); setInquiries(inquiries.map((x) => (x.id === m.id ? u : x))); } catch (e) { setError(e.message); }
  }
  async function removeInquiry(m) {
    if (!window.confirm(`Delete the message from ${m.name}?`)) return;
    try { await api.deleteInquiry(m.id); setInquiries(inquiries.filter((x) => x.id !== m.id)); } catch (e) { setError(e.message); }
  }

  const unread = inquiries ? inquiries.filter((i) => !i.read).length : 0;

  return (
    <>
      <div className="admin__head">
        <h1>Dashboard</h1>
        <Link to="/admin/works/new" className="btn btn--red">Post new work</Link>
      </div>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'works'} className={tab === 'works' ? 'is-on' : ''} onClick={() => setTab('works')}>Works{works ? ` (${works.length})` : ''}</button>
        <button role="tab" aria-selected={tab === 'messages'} className={tab === 'messages' ? 'is-on' : ''} onClick={() => setTab('messages')}>Messages{unread ? ` (${unread} new)` : ''}</button>
      </div>
      {error && <p className="notice" role="alert">{error}</p>}

      {tab === 'works' && (
        <>
          {works === null && <p className="muted">Loading...</p>}
          {works && works.length === 0 && (
            <div className="empty">
              <p>No works posted yet. Post your first project and it will appear on the home page straight away.</p>
              <Link to="/admin/works/new" className="btn btn--blue">Post new work</Link>
            </div>
          )}
          <ul className="rows">
            {works && works.map((w, i) => (
              <li key={w.id} className="row">
                <img src={assetUrl(w.images[0])} alt="" />
                <div className="row__main">
                  <strong>{w.title}</strong>
                  <span>{[w.category, w.location].filter(Boolean).join(', ')}</span>
                  <span className="muted">Posted {formatDate(w.createdAt)}{i === 0 ? '  |  Showing as latest job on the home page' : ''}</span>
                </div>
                <div className="row__actions">
                  <Link to={`/work/${w.id}`} target="_blank" className="link">View</Link>
                  <Link to={`/admin/works/${w.id}/edit`} className="btn btn--outline btn--small">Edit</Link>
                  <button className="btn btn--danger btn--small" onClick={() => removeWork(w)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === 'messages' && (
        <>
          {inquiries === null && <p className="muted">Loading...</p>}
          {inquiries && inquiries.length === 0 && <div className="empty"><p>No messages yet. Quote requests from the website will show up here.</p></div>}
          <ul className="rows">
            {inquiries && inquiries.map((m) => (
              <li key={m.id} className={`msg ${m.read ? '' : 'msg--new'}`}>
                <div className="msg__top">
                  <strong>{m.name}</strong>
                  <span className="muted">{formatDate(m.createdAt)}</span>
                </div>
                <p className="msg__contact">
                  {m.phone && <a href={`tel:${m.phone}`}>{m.phone}</a>}
                  {m.email && <a href={`mailto:${m.email}`}>{m.email}</a>}
                  {m.service && <span>{m.service}</span>}
                </p>
                <p className="msg__text">{m.message}</p>
                <div className="row__actions">
                  <button className="btn btn--outline btn--small" onClick={() => toggleRead(m)}>{m.read ? 'Mark as new' : 'Mark as read'}</button>
                  <button className="btn btn--danger btn--small" onClick={() => removeInquiry(m)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
