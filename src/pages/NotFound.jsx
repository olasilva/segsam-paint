import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section page-top">
      <div className="wrap">
        <h1 className="page-title">Page not found</h1>
        <p className="muted">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn--blue">Go to the home page</Link>
      </div>
    </section>
  );
}
