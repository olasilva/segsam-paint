import { useState } from 'react';
import { products } from '../data/products';
import Reveal from '../components/Reveal';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const closeModal = () => setSelectedProduct(null);

  // --- WHATSAPP NUMBER ---
  // Your number: 09076591967 -> Formatted for WhatsApp: 2349076591967
  const WHATSAPP_NUMBER = '2349076591967'; 

  const handleBuyNow = (product) => {
    // Create the message you want pre-filled in WhatsApp
    // %0A is the URL encoded character for a line break
    const message = `Hello SegSam Paint! I would like to order:%0A%0A*Product:* ${product.name}%0A*Price:* ₦${product.price.toLocaleString()}%0A*Category:* ${product.category}%0A%0APlease let me know how to proceed with payment and delivery.`;
    
    // Open WhatsApp link
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section style={{ padding: '60px 0', minHeight: '80vh' }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--navy)', marginBottom: '10px' }}>
              Our Products
            </h1>
            <p style={{ color: '#64748b', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
              Explore our premium range of paints, coatings, and professional tools designed for perfection.
            </p>
          </div>
        </Reveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          {products.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 100}>
              <div style={{
                background: '#fff',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: '1px solid #e2e8f0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
              }}
              >
                <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                  <span style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: 'var(--blue)',
                    color: '#fff',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }}>
                    {product.category}
                  </span>
                </div>
                
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '8px' }}>{product.name}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>{product.description}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--navy)' }}>
                      ₦{product.price.toLocaleString()}
                    </span>
                    <button 
                      className="btn-outline" 
                      style={{ padding: '8px 20px', fontSize: '0.9rem', cursor: 'pointer' }}
                      onClick={() => setSelectedProduct(product)}
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* --- POP-UP MODAL --- */}
      {selectedProduct && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '20px',
            backdropFilter: 'blur(4px)'
          }}
          onClick={closeModal}
        >
          <div 
            style={{
              background: '#fff',
              borderRadius: '16px',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'rgba(0,0,0,0.5)',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10
              }}
            >
              ✕
            </button>

            <div style={{ height: '350px', width: '100%' }}>
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }} 
              />
            </div>

            <div style={{ padding: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div>
                  <span style={{ 
                    color: 'var(--blue)', 
                    fontWeight: 'bold', 
                    textTransform: 'uppercase', 
                    fontSize: '0.8rem',
                    letterSpacing: '1px'
                  }}>
                    {selectedProduct.category}
                  </span>
                  <h2 style={{ fontSize: '2rem', color: 'var(--navy)', marginTop: '5px' }}>
                    {selectedProduct.name}
                  </h2>
                </div>
                <span style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--red)' }}>
                  ₦{selectedProduct.price.toLocaleString()}
                </span>
              </div>

              <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '30px' }}>
                {selectedProduct.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>

              <div style={{ display: 'flex', gap: '15px' }}>
                <button 
                  className="btn-primary" 
                  style={{ flex: 1, padding: '15px', fontSize: '1.1rem', borderRadius: '8px' }}
                  onClick={() => handleBuyNow(selectedProduct)}
                >
                  Buy Now on WhatsApp
                </button>
                
                <button 
                  className="btn-outline" 
                  style={{ flex: 1, padding: '15px', fontSize: '1.1rem', borderRadius: '8px', borderWidth: '2px' }}
                  onClick={closeModal}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}