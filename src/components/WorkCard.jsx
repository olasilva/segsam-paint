import { Link } from 'react-router-dom';
import { assetUrl } from '../api.js';
import { useReveal } from './Reveal.jsx';

export default function WorkCard({ work, lead = false, index = 0 }) {
  const [ref, seen] = useReveal();
  const coverImage = work.images?.[0] || work.image || work.imageUrl;
  
  return (
    <Link
      ref={ref}
      to={`/work/${work._id}`} 
      className={`work-card reveal ${seen ? 'is-in' : ''} ${lead ? 'work-card--lead' : ''}`}
      style={{ '--d': `${Math.min(index, 5) * 90}ms` }}
    >
      <div className="work-card__media">
        <img src={assetUrl(coverImage)} alt={work.title} loading="lazy" />
      </div>
      <div className="work-card__body">
        <h3>{work.title}</h3>
        <p>{[work.category, work.location].filter(Boolean).join(', ')}</p>
      </div>
    </Link>
  );
}