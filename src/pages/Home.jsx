import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, assetUrl } from '../api.js';
import { site } from '../config.js';
import WorkCard from '../components/WorkCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Home() {
  const [works, setWorks] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api.works('?limit=6').then(setWorks).catch(() => { setWorks([]); setFailed(true); });
  }, []);

  const latest = works && works[0];

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title">
              <span className="line"><span style={{ '--i': 0 }}>Fresh colour,</span></span>
              <span className="line"><span style={{ '--i': 1 }}>finished properly.</span></span>
            </h1>
            <svg className="hero__stroke" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 28 C 140 4, 330 38, 594 10" pathLength="1" />
            </svg>
            <p className="hero__lead rise" style={{ '--d': '.55s' }}>
              {site.name} paints homes, offices and public buildings with careful preparation and clean lines, from the first site visit to the final walk-through.
            </p>
            <div className="hero__actions rise" style={{ '--d': '.7s' }}>
              <Link to="/#contact" className="btn btn--red">Get a quote</Link>
              <Link to="/work" className="btn btn--outline">See our work</Link>
            </div>
          </div>

          <div className="hero__panel">
            {works === null ? (
              <div className="latest latest--skeleton" aria-hidden="true" />
            ) : latest ? (
              <Link to={`/work/${latest.id}`} className="latest">
                <img src={assetUrl(latest.images[0])} alt={latest.title} />
                <span className="latest__tag">Latest job</span>
                <span className="latest__caption">
                  <strong>{latest.title}</strong>
                  {latest.location && <span>{latest.location}</span>}
                </span>
              </Link>
            ) : (
              <div className="latest latest--empty">
                <img src="/logo.png" alt="" />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((n) => (
            <ul key={n}>
              {site.services.map((s) => <li key={s.name}>{s.name}<i /></li>)}
            </ul>
          ))}
        </div>
      </div>

      <section className="section section--chalk" id="recent">
        <div className="wrap">
          <Reveal className="section__head">
            <h2>Recent work</h2>
            <Link to="/work" className="link">View all projects</Link>
          </Reveal>
          {works === null && <p className="muted">Loading projects...</p>}
          {failed && <p className="notice">Projects could not be loaded right now. Please refresh the page.</p>}
          {works && works.length === 0 && !failed && (
            <p className="muted">New projects will appear here as soon as they are published.</p>
          )}
          {works && works.length > 0 && (
            <div className="work-grid">
              {works.map((w, i) => <WorkCard key={w.id} work={w} index={i} lead={i === 0 && works.length >= 3} />)}
            </div>
          )}
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap split">
          <Reveal>
            <h2>What we paint</h2>
            <p className="split__intro">Residential, commercial and public buildings, inside and out. Not sure which service fits? Describe the job and we will advise.</p>
          </Reveal>
          <ul className="services">
            {site.services.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 70}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--chalk" id="process">
        <div className="wrap">
          <Reveal><h2>How we work</h2></Reveal>
          <ol className="steps">
            {site.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="wrap contact__grid">
          <Reveal>
            <h2>Tell us about your job</h2>
            <p className="contact__lead">Send the details and we will come back with a quote. For a faster reply, call or message us on WhatsApp.</p>
            <dl className="contact__details">
              <div><dt>Call</dt><dd><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">{site.phone_2}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Visit 1</dt><dd>{site.address}</dd></div>
              <div><dt>Visit 2</dt><dd>{site.address_2}</dd></div>
              <div><dt>Hours</dt><dd>{site.hours}</dd></div>
            </dl>
          </Reveal>
          <Reveal className="contact__card" delay={120}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
