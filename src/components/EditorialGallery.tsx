import { content } from '../data/content';

export default function EditorialGallery() {
  const { eyebrow, headline, subheadline, shots } = content.editorialGallery;

  return (
    <section id="gallery" className="atelier-gallery-section" aria-label="Craft At The Bar">
      <div className="container">
        
        {/* Confident Section Header in Fleur Style */}
        <div className="atelier-gallery-header">
          <p className="atelier-gallery-eyebrow">
            {eyebrow}
          </p>
          <h2 className="headline-section atelier-gallery-title scroll-reveal">
            {headline}
          </h2>
          <p className="atelier-gallery-subline scroll-reveal">
            {subheadline}
          </p>
        </div>

        {/* Cinematic 3-Pillar Craft Triptych */}
        <div className="atelier-gallery-grid">
          {shots.map((shot, i) => (
            <article 
              key={shot.id} 
              className="scroll-reveal atelier-craft-card"
              tabIndex={0}
            >
              {/* Cinematic Background Image */}
              <img 
                src={shot.image} 
                alt={shot.title}
                className="atelier-craft-bg"
                loading="lazy"
              />

              {/* Rich Warm Vignette & Dark Roast Overlay */}
              <div className="atelier-craft-gradient" aria-hidden="true" />

              {/* Top Row: Step Number & Live Calibration Badge */}
              <div className="atelier-craft-top">
                <span className="atelier-craft-step-num">
                  0{i + 1}
                </span>
                <span className="atelier-craft-metric-chip">
                  <span className="metric-live-dot" />
                  <span>{shot.badge}</span>
                </span>
              </div>

              {/* Bottom Row: Typography, Description & Telemetry HUD */}
              <div className="atelier-craft-bottom">
                <h3 className="atelier-craft-heading">
                  {shot.title}
                </h3>
                
                <p className="atelier-craft-lead">
                  {shot.subtitle}
                </p>

                {/* Telemetry HUD Specs */}
                {shot.specs && shot.specs.length > 0 && (
                  <div className="atelier-craft-hud-row">
                    {shot.specs.map((spec, idx) => (
                      <span key={idx} className="atelier-craft-hud-pill">
                        <span className="hud-pill-icon">✦</span>
                        <span>{spec}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Subtle Interactive Gold Glow Line */}
                <div className="atelier-craft-glow-line" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
