import { content } from '../data/content';

export default function PrecisionTech() {
  const { studentPerk } = content.precisionTech;

  return (
    <section id="precision" className="student-perk-section" style={{ padding: '60px 0 80px', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        
        {/* Simplified Student ISIC Perk Banner with Fleur Watermark */}
        <div className="scroll-reveal student-perk-banner">
          
          {/* Background Watermark Text Fleur */}
          <div className="student-perk-watermark" aria-hidden="true">
            <span>Fleur</span>
          </div>

          <div className="student-perk-content">
            {/* Title & Description styled after reference poster */}
            <h3 className="student-perk-title">
              Show your ISIC <br />
              & get <span className="student-perk-highlight">25% OFF</span>
            </h3>
            <p className="student-perk-desc" style={{ fontSize: '15.5px', color: '#d1cbc5', maxWidth: '540px' }}>
              {studentPerk.description}
            </p>

            {/* Simple Perks List */}
            <div className="student-perks-list">
              {studentPerk.perks.map((perk, i) => (
                <div key={i} className="student-perk-item">
                  <span className="student-perk-check">✓</span>
                  <span>{perk}</span>
                </div>
              ))}
            </div>

            {/* Simple CTA Action */}
            <div className="student-perk-cta-row">
              <a 
                href="#menu" 
                className="btn-pill-primary" 
                style={{ 
                  padding: '14px 32px', 
                  fontSize: '14px', 
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 24px rgba(184, 134, 59, 0.35)'
                }}
              >
                <span>{studentPerk.ctaText}</span>
                <span className="btn-arrow" style={{ fontSize: '16px' }}>→</span>
              </a>
            </div>

          </div>

          {/* Right Mascot Stage */}
          <div className="student-perk-mascot-box">
            {/* Ambient Warm Radial Glow */}
            <div 
              style={{
                position: 'absolute',
                width: '260px',
                height: '260px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(184, 134, 59, 0.25) 0%, rgba(184, 134, 59, 0) 70%)',
                pointerEvents: 'none'
              }}
            />

            {/* Speech Bubble */}
            <div className="student-mascot-speech">
              <span style={{ fontWeight: 700, color: '#ffffff', display: 'block' }}>
                "Show your ISIC card! 🐝"
              </span>
              <span style={{ fontSize: '11px', color: '#bfae9c', display: 'block', marginTop: '2px' }}>
                25% off all day, every day
              </span>
            </div>

            {/* Mascot Image */}
            <img 
              src={studentPerk.mascotImage} 
              alt={studentPerk.mascotAlt} 
              className="student-mascot-img"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
