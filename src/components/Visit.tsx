import { useMemo, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { content } from '../data/content';

export default function Visit() {
  const { headline, subline, address, city, hours } = content.visit;
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  // Real-time "Open Now" logic
  const openStatus = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    const isWeekend = day === 0 || day === 6;
    const schedule = isWeekend ? hours[1] : hours[0];

    const isOpen = hour >= schedule.openHour && hour < schedule.closeHour;
    return {
      isOpen,
      text: isOpen ? 'Open now' : 'Closed now',
      closesAt: schedule.closeHour > 12 ? `${schedule.closeHour - 12}:00 PM` : `${schedule.closeHour}:00 AM`
    };
  }, [hours]);

  // Bergen St Brooklyn exact coordinates
  const lat = 40.6826;
  const lon = -73.9749;

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Initialize full-viewport Leaflet map with NO attribution caption
    const map = L.map(mapContainerRef.current, {
      center: [lat, lon],
      zoom: 16,
      attributionControl: false, // Completely eliminates OpenStreetMap caption/attribution
      zoomControl: true,
      scrollWheelZoom: false
    });

    // Clean, high performance OpenStreetMap tiles that cover 100% of the container with zero watermark
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    // Custom Fleur Atelier Pin
    const fleurPinIcon = L.divIcon({
      className: 'fleur-map-pin',
      html: `
        <div class="fleur-pin-wrapper">
          <div class="fleur-pin-pulse"></div>
          <div class="fleur-pin-badge">
            <span class="fleur-pin-icon">☕</span>
          </div>
          <div class="fleur-pin-label">FLEUR</div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });

    const marker = L.marker([lat, lon], { icon: fleurPinIcon }).addTo(map);
    marker.bindPopup(`
      <div style="font-family: sans-serif; padding: 6px; color: #413016; text-align: center;">
        <strong style="font-size: 13px; display: block; margin-bottom: 2px;">Fleur Coffee Flagship</strong>
        <span style="font-size: 11px; color: #6e5e4e;">482 Bergen St • Brooklyn, NY</span>
      </div>
    `);

    mapInstanceRef.current = map;

    // Invalidate size immediately and on container resize to guarantee 100% coverage
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 100);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });

    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [lat, lon]);

  return (
    <section id="visit" style={{ padding: '120px 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '13px', fontWeight: 700, color: 'var(--color-gold-primary)', marginBottom: '12px' }}>
            Flagship Counter
          </p>
          <h2 className="headline-section scroll-reveal" style={{ marginBottom: '16px' }}>
            {headline}
          </h2>
          <p className="subheadline scroll-reveal" style={{ maxWidth: '580px', margin: '0 auto' }}>
            {subline}
          </p>
        </div>

        <div className="visit-grid">
          {/* Card 1: Hours, Info & Real-Time Status */}
          <div 
            className="visit-card-content"
            style={{ 
              backgroundColor: 'var(--color-bg-card)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '40px 32px',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--color-gold-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '460px'
            }}
          >
            <div>
              {/* Live Open / Closed indicator pill */}
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  padding: '6px 14px', 
                  borderRadius: 'var(--radius-pill)', 
                  backgroundColor: openStatus.isOpen ? 'rgba(52, 199, 89, 0.12)' : 'rgba(255, 59, 48, 0.12)',
                  color: openStatus.isOpen ? '#248a3d' : '#d70015',
                  fontSize: '13px',
                  fontWeight: 700,
                  marginBottom: '28px'
                }}
              >
                <span 
                  style={{ 
                    width: '8px', 
                    height: '8px', 
                    borderRadius: '50%', 
                    backgroundColor: openStatus.isOpen ? '#34c759' : '#ff3b30' 
                  }}
                />
                {openStatus.text} {openStatus.isOpen && `• Closes at ${openStatus.closesAt}`}
              </div>

              <h3 style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
                {address}
              </h3>
              <p style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
                {city}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {hours.map((h, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: '15px' }}>{h.days}</span>
                    <span style={{ color: 'var(--color-text-secondary)', fontSize: '15px' }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mascot Atelier Welcome */}
            <div 
              className="visit-mascot-card"
              style={{
                marginTop: '28px',
                padding: '20px 22px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #ffffff 0%, #faf6ee 100%)',
                border: '1.5px solid rgba(184, 134, 59, 0.32)',
                boxShadow: '0 16px 36px rgba(184, 134, 59, 0.14)',
                display: 'flex',
                alignItems: 'center',
                gap: '18px'
              }}
            >
              <div className="visit-mascot-thumb" style={{ width: '92px', flexShrink: 0, textAlign: 'center' }}>
                <img 
                  src="/assets/mascot/mascot-walking.png" 
                  alt="Fleurie welcoming you"
                  style={{
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 8px 18px rgba(184, 134, 59, 0.2))',
                    transform: 'scale(1.04)'
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 800, color: 'var(--color-gold-primary)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                  <span>🐝</span> Atelier Host • Fleurie
                </span>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#413016', margin: '0 0 4px', lineHeight: 1.35 }}>
                  "Stop by for slow pour-overs & warm pastries. See you at the bar!"
                </p>
                <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 500, display: 'block' }}>
                  482 Bergen St • Brooklyn, NY
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: 100% Full-Bleed Map Viewport (No Gaps, No Attribution Caption) */}
          <div 
            style={{ 
              backgroundColor: 'var(--color-bg-card)', 
              borderRadius: 'var(--radius-lg)', 
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--color-gold-border)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '460px'
            }}
          >
            {/* Map Frame that fills 100% of available space continuously */}
            <div 
              style={{ 
                position: 'relative', 
                flex: '1 1 auto', 
                minHeight: '360px',
                width: '100%',
                overflow: 'hidden'
              }}
            >
              <div 
                ref={mapContainerRef} 
                style={{ 
                  position: 'absolute', 
                  inset: 0, 
                  width: '100%', 
                  height: '100%' 
                }} 
              />
            </div>

            {/* Bottom Bar: Sits cleanly at the bottom of the card */}
            <div 
              style={{
                position: 'relative',
                zIndex: 10,
                flexShrink: 0,
                padding: '18px 24px',
                backgroundColor: '#ffffff',
                borderTop: '1px solid rgba(184, 134, 59, 0.16)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>
                  📍 Bergen St Flagship
                </p>
                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
                  Between 5th & Flatbush Ave
                </p>
              </div>
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(`${address}, ${city}`)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-pill-primary"
                style={{ padding: '8px 20px', fontSize: '13px' }}
              >
                Directions
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

