import { content } from '../data/content';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.06)', padding: '64px 0 48px' }}>
      <div className="container">
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            flexWrap: 'wrap', 
            gap: '24px',
            marginBottom: '40px' 
          }}
        >
          {/* Wordmark + Recolor Flower Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img 
              src="/assets/logo-iris.png" 
              alt="Fleur flower mark" 
              width="28" 
              height="28" 
              style={{ objectFit: 'contain' }}
            />
            <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              {content.brand.name}
            </span>
            <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginLeft: '8px' }}>
              — {content.brand.tagline}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="#featured" className="nav-link">Featured</a>
            <a href="#menu" className="nav-link">Menu</a>
            <a href="#story" className="nav-link">Philosophy</a>
            <a href="#visit" className="nav-link">Visit</a>
          </div>
        </div>

        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            flexWrap: 'wrap', 
            gap: '16px',
            borderTop: '1px solid rgba(0,0,0,0.04)',
            paddingTop: '24px',
            fontSize: '13px',
            color: 'var(--color-text-muted)'
          }}
        >
          <p>© {new Date().getFullYear()} Fleur Coffee Roasters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
