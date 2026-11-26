import { useEffect, useState } from 'react';
import { api } from '../api.js';
import WorkCard from '../components/WorkCard.jsx';

export default function Works() {
  const [works, setWorks] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    document.title = 'Our work | SegSam Paint';
    
    api.works()
      .then(setWorks)
      .catch((e) => { 
        setWorks([]); 
        setError(e.message); 
      });
  }, []);

  const cats = works ? ['All', ...new Set(works.map((w) => w.category))] : ['All'];
  const shown = works ? works.filter((w) => filter === 'All' || w.category === filter) : [];

  return (
    <section className="section page-top">
      <div className="wrap">
        <h1 className="page-title">Our work</h1>
        
        {cats.length > 2 && (
          <div className="chips" role="group" aria-label="Filter by category">
            {cats.map((c) => (
              <button 
                key={c} 
                className={`chip ${filter === c ? 'is-on' : ''}`} 
                aria-pressed={filter === c} 
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {works === null && <p className="muted">Loading projects...</p>}
        {error && <p className="notice" style={{ color: 'red' }}>{error}</p>}
        {works && works.length === 0 && !error && <p className="muted">No projects have been published yet.</p>}
        
        <div className="work-grid work-grid--even">
          {shown.map((w, i) => (
            <WorkCard key={w._id} work={w} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}