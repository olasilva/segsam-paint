import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav
      style={{
        background: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 20px rgba(0,0,0,.06)',
        padding: '14px 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Link
          to="/"
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: 'var(--blue)',
            textDecoration: 'none',
            letterSpacing: -1,
          }}
        >
          SegSam<span style={{ color: 'var(--red)' }}> Paint</span>
        </Link>
        <div style={{ display: 'flex', gap: 32, fontWeight: 600 }}>
          <Link to="/" style={{ color: 'var(--navy)', textDecoration: 'none' }}>Home</Link>
          <Link to="/portfolio" style={{ color: 'var(--navy)', textDecoration: 'none' }}>Portfolio</Link>
          <Link to="/contact" style={{ color: 'var(--navy)', textDecoration: 'none' }}>Contact</Link>
          <Link to="/admin/login" style={{ color: 'var(--blue-light)', textDecoration: 'none' }}>Admin</Link>
        </div>
      </div>
    </nav>
  );
}