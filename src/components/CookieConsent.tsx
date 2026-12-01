import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasReset = window.location.search.includes('resetCookie');
    let consent: string | null = null;
    try {
      if (hasReset) {
        localStorage.removeItem('fleur_cookie_consent');
      } else {
        consent = localStorage.getItem('fleur_cookie_consent');
      }
    } catch {
      consent = null;
    }
    if (!consent) {
      // Appear gently after 500ms
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('fleur_cookie_consent', 'accepted');
    } catch {}
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem('fleur_cookie_consent', 'essential');
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside 
      className="cookie-consent-bar"
      role="region"
      aria-label="Cookie consent"
    >
      <div className="cookie-consent-icon-box" aria-hidden="true">
        <span>🍪</span>
      </div>

      <div className="cookie-consent-text">
        <p className="cookie-consent-desc">
          We use cookies to brew the best experience and remember your bag.
        </p>
      </div>

      <div className="cookie-consent-actions">
        <button
          type="button"
          onClick={handleDecline}
          className="cookie-consent-btn-secondary"
        >
          Essential
        </button>

        <button
          type="button"
          onClick={handleAccept}
          className="cookie-consent-btn-primary"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
