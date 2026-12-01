import { useState, useEffect } from 'react';
import { content } from '../data/content';

export default function Hero() {
  const { ctaPrimary, ctaSecondary, drinks } = content.hero;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % drinks.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [drinks.length]);

  return (
    <section className="hero-section">
      {/* 94% width Apple-Style Clean Studio Stage */}
      <div className="hero-frame">
        {/* Apple High-End Clean Background: Warm Champagne Studio Lighting */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 70% 45%, #ffffff 0%, #faf7f2 55%, #f1e8db 100%)',
            pointerEvents: 'none'
          }}
        />

        {/* Content Overlaid onto the Clean Canvas */}
        <div className="hero-content">
          {/* Top Atelier Crest Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div 
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(184, 134, 59, 0.1)',
                  border: '1px solid rgba(184, 134, 59, 0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px',
                  boxShadow: '0 4px 12px rgba(184, 134, 59, 0.08)'
                }}
              >
                <img 
                  src="/assets/logo-iris.png" 
                  alt="Fleur botanical mark" 
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span 
                  style={{ 
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: '26px', 
                    fontWeight: 800, 
                    color: '#413016', 
                    letterSpacing: '0.06em',
                    lineHeight: 1
                  }}
                >
                  FLEUR
                </span>
              </div>
            </div>
          </div>

          {/* Central Stage: Signature Glass & Floating Botanicals (Smooth 5s rotation) */}
          <div className="hero-stage-center">
            {drinks.map((drink, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={drink.id}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(12px)',
                    transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
                    pointerEvents: isActive ? 'auto' : 'none',
                    zIndex: isActive ? 3 : 1
                  }}
                >
                  {/* Glass */}
                  <div className="hero-product-main hero-glass-box">
                    <img 
                      src={drink.image} 
                      alt={drink.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>

                  {/* Left Botanical */}
                  <div
                    className="hero-ingredient floating-ingredient floating-layer hero-floating-rasp-1"
                    data-base-x="-180"
                    data-base-y="-90"
                    data-speed="0.9"
                    data-y="-90"
                  >
                    <img 
                      src={drink.botanicals.left.image} 
                      alt={drink.botanicals.left.alt} 
                      style={{
                        width: drink.botanicals.left.size,
                        height: drink.botanicals.left.size,
                        objectFit: 'contain',
                        ...drink.botanicals.left.style
                      }}
                    />
                  </div>

                  {/* Right Botanical */}
                  <div
                    className="hero-ingredient floating-ingredient floating-layer hero-floating-rasp-2"
                    data-base-x="185"
                    data-base-y="-60"
                    data-speed="1.2"
                    data-y="-60"
                  >
                    <img 
                      src={drink.botanicals.right.image} 
                      alt={drink.botanicals.right.alt} 
                      style={{
                        width: drink.botanicals.right.size,
                        height: drink.botanicals.right.size,
                        objectFit: 'contain',
                        ...drink.botanicals.right.style
                      }}
                    />
                  </div>

                  {/* Vanilla Orchid / Botanical Accent */}
                  <div
                    className="hero-ingredient floating-ingredient floating-layer hero-floating-orchid"
                    data-base-x="165"
                    data-base-y="130"
                    data-speed="0.8"
                    data-y="130"
                  >
                    <img 
                      src={drink.botanicals.accent.image} 
                      alt={drink.botanicals.accent.alt} 
                      style={{
                        width: drink.botanicals.accent.size,
                        height: drink.botanicals.accent.size,
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Flying Mascot with Order Receipt (Fleurie order runner) */}
          <div className="hero-flying-mascot" title="Fleurie carrying your order ahead">
            <picture>
              <source srcSet="/assets/mascot/mascot-flying.webp" type="image/webp" />
              <img 
                src="/assets/mascot/mascot-flying.gif" 
                alt="Fleurie flying with order receipt" 
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
              />
            </picture>
          </div>

          {/* Bottom Stage Text: Haute-Couture Editorial Headline & Craft Lockup */}
          <div className="hero-bottom-text">
            {/* Cool High-Contrast Editorial Headline */}
            <div className="reveal-mask" style={{ marginBottom: '28px', paddingBottom: '6px' }}>
              <h1 
                className="headline-hero" 
                style={{ 
                  display: 'flex',
                  flexDirection: 'column',
                  lineHeight: 0.95
                }}
              >
                <span className="hero-word-coffee" style={{ color: '#413016' }}>
                  {'Coffee,'.split('').map((char, charIndex) => (
                    <span key={charIndex} className="hero-brand-letter" style={{ display: 'inline-block', color: '#413016' }}>
                      {char}
                    </span>
                  ))}
                </span>
                <span className="hero-word-slowly">
                  {'slowly.'.split('').map((char, charIndex) => (
                    <span key={charIndex} className="hero-brand-letter" style={{ display: 'inline-block', color: 'var(--color-gold-primary)' }}>
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <div className="hero-cta-group">
              <a 
                href="#menu" 
                className="btn-pill-primary" 
                style={{ 
                  padding: '16px 36px',
                  fontSize: '15px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 8px 24px rgba(184, 134, 59, 0.32)'
                }}
              >
                <span>{ctaPrimary}</span>
                <span className="btn-arrow" style={{ fontSize: '18px' }}>→</span>
              </a>
              <a 
                href="#featured" 
                className="btn-pill-secondary" 
                style={{ 
                  padding: '16px 32px',
                  fontSize: '15px',
                  fontWeight: 600,
                  backgroundColor: 'rgba(255, 255, 255, 0.65)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(184, 134, 59, 0.28)',
                  color: '#413016'
                }}
              >
                {ctaSecondary}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
