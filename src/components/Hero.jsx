import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section style={{
      padding: '100px 0 120px',
      background: 'linear-gradient(135deg, #0A2A88 0%, #1E5FD6 100%)',
      color: '#fff', position: 'relative', overflow: 'hidden'
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 60, alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <span style={{
            background: 'rgba(227,30,36,.2)', color: '#fff', padding: '8px 18px',
            borderRadius: 50, fontSize: 13, fontWeight: 700, letterSpacing: 1
          }}>PROFESSIONAL PAINTING SERVICES</span>
          <h1 style={{ fontSize: 64, lineHeight: 1.1, margin: '24px 0', fontWeight: 800 }}>
            Color Your World with <span style={{ color: '#FF6B6B' }}>SegSam</span>
          </h1>
          <p style={{ fontSize: 20, opacity: .9, marginBottom: 40, maxWidth: 520 }}>
            Residential & commercial painting with premium finish, honest pricing, and a spotless guarantee.
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/contact"><button className="btn-primary">Get a Free Quote</button></Link>
            <Link to="/portfolio"><button className="btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>View Portfolio</button></Link>
          </div>
        </motion.div>
        <motion.img
          src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900"
          alt="Painter at work"
          initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}
          style={{ borderRadius: 24, width: '100%', boxShadow: '0 40px 80px rgba(0,0,0,.3)' }}
        />
      </div>
    </section>
  );
}