export default function LoyaltyClub() {
  return (
    <section id="loyalty" className="loyalty-ref-section" aria-label="Loyalty Program">
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '36px' }}>
          <h2 className="headline-section scroll-reveal" style={{ textTransform: 'uppercase', letterSpacing: '-0.025em', fontSize: 'clamp(32px, 4.5vw, 56px)', color: 'var(--color-text)', margin: 0 }}>
            LOYALTY PROGRAM
          </h2>
        </div>

        {/* Simplified Loyalty Card inspired by reference & Fleur style */}
        <div className="scroll-reveal loyalty-ref-card">
          
          {/* Rotating Corner Sticker (Reference Inspired) */}
          <div className="loyalty-ref-sticker" aria-hidden="true">
            <svg viewBox="0 0 140 140" className="loyalty-ref-sticker-svg">
              <path
                id="loyaltyCirclePath"
                d="M 70, 70 m -50, 0 a 50, 50 0 1, 1 100, 0 a 50, 50 0 1, 1 -100, 0"
                fill="none"
              />
              <text>
                <textPath href="#loyaltyCirclePath" className="loyalty-ref-sticker-text">
                  ✦ FLEUR LOYALTY ✦ 8TH COFFEE FREE ✦
                </textPath>
              </text>
            </svg>
            <div className="loyalty-ref-sticker-center">
              <span>8th</span>
              <span className="sticker-sub">FREE</span>
            </div>
          </div>

          {/* Top-Right Barista Mascot */}
          <div className="loyalty-ref-mascot-corner" aria-hidden="true">
            <img 
              src="/assets/mascot/mascot-barista.png" 
              alt="Fleurie Barista" 
              className="loyalty-ref-mascot-img"
            />
          </div>

          {/* Left Visual: Fluted Crystal Coffee Glass */}
          <div className="loyalty-ref-visual">
            <div className="loyalty-ref-glass-wrap">
              <img 
                src="/assets/products/flat-white-faceted-glass.png" 
                alt="Fluted craft coffee glass with microfoam" 
                className="loyalty-ref-glass-img"
              />
            </div>
          </div>

          {/* Right / Main Content */}
          <div className="loyalty-ref-content">

            {/* Massive Bold Punchy Headline */}
            <h2 className="loyalty-ref-headline">
              EVERY 8TH COFFEE IS CREDITED <br className="desktop-break" />
              <span className="loyalty-ref-highlight">100% FREE ON FLEUR</span>
            </h2>

            {/* Large Numbered Steps: 01, 02, 03 (Like Reference 01 / 02) */}
            <div className="loyalty-ref-steps">
              
              <div className="loyalty-ref-step">
                <span className="loyalty-ref-num">01</span>
                <p className="loyalty-ref-desc">
                  Order your favorite cup in our atelier or pre-order online
                </p>
              </div>

              <div className="loyalty-ref-step">
                <span className="loyalty-ref-num">02</span>
                <p className="loyalty-ref-desc">
                  Name the last 4 digits of your phone number at checkout
                </p>
              </div>

              <div className="loyalty-ref-step">
                <span className="loyalty-ref-num">03</span>
                <p className="loyalty-ref-desc">
                  Every 8th coffee is automatically 100% on the house
                </p>
              </div>

            </div>

            {/* Simple CTA Action */}
            <div className="loyalty-ref-cta-row">
              <a 
                href="#menu" 
                className="btn-pill-primary loyalty-ref-cta-btn"
              >
                <span>See the menu</span>
                <span className="loyalty-ref-arrow">→</span>
              </a>
              <span className="loyalty-ref-subtext">
                ✓ No plastic card required • Automatic tracking
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
