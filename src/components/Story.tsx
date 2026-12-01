import { content } from '../data/content';

export default function Story() {
  const { darkTag, headline, words, statNumber, statLabel, statNumber2, statLabel2 } = content.story;

  return (
    <section id="story" className="section-dark">
      <div className="container story-container" style={{ textAlign: 'center' }}>
        
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '13px', fontWeight: 700, color: 'var(--color-gold-primary)', marginBottom: '16px' }}>
          {darkTag}
        </p>

        <h2 className="headline-section scroll-reveal" style={{ color: '#ffffff', marginBottom: '48px' }}>
          {headline}
        </h2>

        {/* Highlighted Reading Scrub Effect (Apple Product Story) */}
        <p 
          style={{ 
            fontSize: 'clamp(24px, 4vw, 48px)', 
            fontWeight: 600, 
            lineHeight: 1.35, 
            maxWidth: '1000px', 
            margin: '0 auto 80px',
            textAlign: 'center',
            letterSpacing: '-0.02em'
          }}
        >
          {words.map((word, i) => (
            <span key={i} className="story-word" style={{ display: 'inline-block', marginRight: '0.28em' }}>
              {word}
            </span>
          ))}
        </p>

        {/* Stat Numbers */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '40px',
            maxWidth: '800px',
            margin: '0 auto',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '60px'
          }}
        >
          <div className="stat-counter">
            <div style={{ fontSize: 'clamp(48px, 6vw, 72px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1 }}>
              {statNumber}
            </div>
            <div style={{ fontSize: '15px', color: '#a1a1a6', marginTop: '12px' }}>
              {statLabel}
            </div>
          </div>

          <div className="stat-counter">
            <div style={{ fontSize: 'clamp(48px, 6vw, 72px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1 }}>
              {statNumber2}
            </div>
            <div style={{ fontSize: '15px', color: '#a1a1a6', marginTop: '12px' }}>
              {statLabel2}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

