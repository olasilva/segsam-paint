import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, assetUrl, formatMonth } from '../api.js';

export default function WorkDetail() {
  const { id } = useParams();
  const [work, setWork] = useState(null);
  const [error, setError] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    setWork(null); setError(''); setActive(0);
    api.work(id).then((w) => { setWork(w); document.title = `${w.title} | SegSam Paint`; }).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <section className="section page-top"><div className="wrap"><p className="notice">{error}</p><Link to="/work" className="link">Back to all work</Link></div></section>;
  if (!work) return <section className="section page-top"><div className="wrap"><p className="muted">Loading...</p></div></section>;

  const meta = [work.category, work.location, formatMonth(work.completedAt)].filter(Boolean);

  return (
    <section className="section page-top">
      <div className="wrap">
        <Link to="/work" className="link">All work</Link>
        <h1 className="page-title">{work.title}</h1>
        <p className="meta">{meta.join('  |  ')}</p>
        <div className="detail">
          <div>
            <img key={active} className="detail__main" src={assetUrl(work.images[active])} alt={`${work.title}, photo ${active + 1}`} />
            {work.images.length > 1 && (
              <div className="detail__thumbs">
                {work.images.map((img, i) => (
                  <button key={img} className={i === active ? 'is-on' : ''} onClick={() => setActive(i)} aria-label={`Show photo ${i + 1}`} aria-pressed={i === active}>
                    <img src={assetUrl(img)} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="detail__text">
            {work.description ? work.description.split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>) : <p className="muted">No description added.</p>}
            <Link to="/#contact" className="btn btn--red">Get a quote for a similar job</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
