export default function NotFound({ onGoHome }: { onGoHome?: () => void }) {
  return (
    <div 
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px',
        textAlign: 'center',
        backgroundColor: 'var(--color-bg)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Watermark 404 */}
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(140px, 22vw, 320px)',
          fontWeight: 900,
          color: 'rgba(65, 48, 22, 0.035)',
          userSelect: 'none',
          pointerEvents: 'none',
          letterSpacing: '-0.05em',
          lineHeight: 1
        }}
        aria-hidden="true"
      >
        404
      </div>

      {/* Mascot Stage */}
      <div style={{ position: 'relative', marginBottom: '28px' }}>
        {/* Warm Ambient Radial Glow */}
        <div 
          style={{
            position: 'absolute',
            inset: '-20px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(184, 134, 59, 0.22) 0%, rgba(184, 134, 59, 0) 70%)',
            pointerEvents: 'none'
          }}
        />

        {/* Speech Bubble */}
        <div 
          style={{
            backgroundColor: '#ffffff',
            border: '1.5px solid rgba(184, 134, 59, 0.35)',
            borderRadius: '20px',
            padding: '12px 20px',
            marginBottom: '16px',
            boxShadow: '0 8px 24px rgba(42, 30, 13, 0.08)',
            display: 'inline-block'
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: 800, color: '#413016', display: 'block' }}>
            "You're lost, there's no coffee here! 🐝"
          </span>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-gold-primary)', display: 'block', marginTop: '2px' }}>
            Head back to the espresso counter
          </span>
        </div>

        {/* Mascot Image */}
        <div style={{ width: '160px', height: '160px', margin: '0 auto' }}>
          <img 
            src="/assets/mascot/mascot-walking.png" 
            alt="Fleurie looking around"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>
      </div>

      {/* 404 Status Pill */}
      <div 
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(184, 134, 59, 0.12)',
          border: '1px solid rgba(184, 134, 59, 0.28)',
          fontSize: '12px',
          fontWeight: 800,
          color: 'var(--color-gold-primary)',
          letterSpacing: '0.1em',
          marginBottom: '16px'
        }}
      >
        <span>✦</span>
        <span>404 • PAGE NOT FOUND</span>
      </div>

      {/* Headline in English */}
      <h1 
        style={{
          fontSize: 'clamp(32px, 5vw, 52px)',
          fontWeight: 900,
          color: '#413016',
          letterSpacing: '-0.025em',
          lineHeight: 1.15,
          margin: '0 0 16px'
        }}
      >
        You are lost, <br />
        <span style={{ color: 'var(--color-gold-primary)' }}>there's no coffee here</span>
      </h1>

      <p 
        style={{
          fontSize: '16px',
          color: 'var(--color-text-secondary)',
          maxWidth: '460px',
          margin: '0 auto 32px',
          lineHeight: 1.5
        }}
      >
        Looks like this table doesn't exist or your cup was already enjoyed.
        Head back to the menu for a fresh artisanal brew!
      </p>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a 
          href="#menu" 
          onClick={onGoHome}
          className="btn-pill-primary"
          style={{ padding: '14px 28px', fontSize: '14px', fontWeight: 700 }}
        >
          <span>See the menu</span>
          <span className="btn-arrow">→</span>
        </a>
        <a 
          href="/" 
          onClick={onGoHome}
          className="btn-pill-secondary"
          style={{ padding: '14px 26px', fontSize: '14px', fontWeight: 600, backgroundColor: '#ffffff', color: '#413016', border: '1px solid rgba(184, 134, 59, 0.3)' }}
        >
          Back to Home ☕
        </a>
      </div>
    </div>
  );
}
