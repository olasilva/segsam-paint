import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  // Styling for the links to match your screenshot
  const linkStyle = {
    color: 'var(--blue)', 
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '16px',
    transition: 'color 0.2s ease',
  };

  return (
    <nav
      style={{
        background: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 20px rgba(0,0,0,.06)',
        padding: '15px 0',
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
        {/* --- LOGO --- */}
        {/* If your logo is an image, replace the text below with: <img src={logo} alt="SegSam Paint" style={{height: '50px'}} /> */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
           <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--blue)', letterSpacing: -1 }}>
             SegSam<span style={{ color: 'var(--red)' }}> Paint</span>
           </div>
        </Link>

        {/* --- NAVIGATION LINKS --- */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <NavLink to="/" style={({ isActive }) => ({ ...linkStyle, color: isActive ? 'var(--red)' : 'var(--blue)' })}>
            Home
          </NavLink>
          <NavLink to="/products" style={({ isActive }) => ({ ...linkStyle, color: isActive ? 'var(--red)' : 'var(--blue)' })}>
            Our Products
          </NavLink>
          <NavLink to="/work" style={({ isActive }) => ({ ...linkStyle, color: isActive ? 'var(--red)' : 'var(--blue)' })}>
            Our work
          </NavLink>
          <NavLink to="/services" style={({ isActive }) => ({ ...linkStyle, color: isActive ? 'var(--red)' : 'var(--blue)' })}>
            Services
          </NavLink>
          <NavLink to="/how-we-work" style={({ isActive }) => ({ ...linkStyle, color: isActive ? 'var(--red)' : 'var(--blue)' })}>
            How we work
          </NavLink>
          
          {/* --- GET A QUOTE BUTTON --- */}
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <button
              style={{
                background: 'var(--red)',
                color: 'white',
                border: '3px solid var(--blue)', // This matches the blue outline in your screenshot
                borderRadius: '8px',
                padding: '10px 24px',
                fontWeight: 'bold',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Get a quote
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}