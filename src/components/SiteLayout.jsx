import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { site } from '../config.js';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollManager />
      <a className="skip" href="#main">Skip to content</a>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap header__row">
          <Link to="/" className="header__logo" aria-label={`${site.name} home`}>
            <img src="/logo.png" alt={site.name} width="64" height="58" />
          </Link>
          <button className="header__toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
            {/* ADDED HOME & OUR PRODUCTS HERE */}
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Our Products</NavLink>
            <NavLink to="/work">Our work</NavLink>
            <Link to="/#services">Services</Link>
            <Link to="/#process">How we work</Link>
            <Link to="/#contact" className="btn btn--red btn--small">Get a quote</Link>
          </nav>
        </div>
      </header>
      <main id="main"><div className="page" key={pathname}><Outlet /></div></main>
      <footer className="footer">
        <div className="wrap footer__row">
          <img src="/logo.png" alt={site.name} width="72" height="66" />
          <p>
            {site.address}<br />
            {site.address_2}<br />
            {site.hours}
          </p>
          <p>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a><br />
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">{site.phone_2} (WhatsApp)</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className="footer__copy">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </footer>
    </>
  );
}