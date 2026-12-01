import { useState } from 'react';
import { content } from '../data/content';
import { useCart } from '../context/CartContext';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartTotalCount, total, setIsCartOpen } = useCart();

  return (
    <>
      <header className="header-nav">
        <div className="container nav-container">
          <a href="#" className="logo-brand">
            <div 
              style={{
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <img 
                src="/assets/logo-iris.png" 
                alt="Fleur flower mark" 
                width="28" 
                height="28" 
                style={{ objectFit: 'contain' }}
              />
            </div>
            <span>{content.brand.name}</span>
          </a>

          <ul className="nav-links">
            <li><a href="#featured" className="nav-link">Featured</a></li>
            <li><a href="#menu" className="nav-link">Menu</a></li>
            <li><a href="#story" className="nav-link">Philosophy</a></li>
            <li><a href="#visit" className="nav-link">Visit</a></li>
            <li>
              <button 
                type="button"
                onClick={() => {
                  if (cartTotalCount > 0) {
                    setIsCartOpen(true);
                  } else {
                    const el = document.getElementById('menu');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-pill-primary" 
                style={{ padding: '8px 18px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <span>{cartTotalCount > 0 ? `👜 Bag (${cartTotalCount}) • $${total.toFixed(2)}` : 'Order ahead'}</span>
              </button>
            </li>
          </ul>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
            <span style={{ opacity: mobileMenuOpen ? 0 : 1 }}></span>
            <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Overlay */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'active' : ''}`}>
        <a href="#featured" onClick={() => setMobileMenuOpen(false)}>Featured</a>
        <a href="#menu" onClick={() => setMobileMenuOpen(false)}>Full Menu</a>
        <a href="#story" onClick={() => setMobileMenuOpen(false)}>Philosophy</a>
        <a href="#visit" onClick={() => setMobileMenuOpen(false)}>Visit & Hours</a>
        <button 
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            setIsCartOpen(true);
          }}
          className="btn-pill-primary" 
          style={{ width: '80%', padding: '16px', fontSize: '16px', marginTop: '10px', justifyContent: 'center' }}
        >
          {cartTotalCount > 0 ? `👜 View Bag (${cartTotalCount}) • $${total.toFixed(2)}` : 'Order ahead'}
        </button>
      </div>
    </>
  );
}
