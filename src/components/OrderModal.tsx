import { useState, useEffect } from 'react';
import { MenuItem } from '../data/content';
import { globalLenis } from '../lib/animations';

interface OrderModalProps {
  item: MenuItem;
  onClose: () => void;
}

export default function OrderModal({ item, onClose }: OrderModalProps) {
  const isPastry = ['Baklava', 'Pastel', 'Croissant'].some(k => item.name.includes(k));
  const [selectedMilk, setSelectedMilk] = useState('Oat Milk');
  const [selectedTemp, setSelectedTemp] = useState('Hot (62°C)');
  const [selectedSyrup, setSelectedSyrup] = useState('None');
  const [selectedServing, setSelectedServing] = useState('Freshly Warmed');
  const [selectedTopping, setSelectedTopping] = useState('Antep Pistachio Dust');
  const [selectedPackaging, setSelectedPackaging] = useState('Artisan Box to Go');
  const [pickupMinutes, setPickupMinutes] = useState(10);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // Lock background scroll when modal is open
  useEffect(() => {
    // 1. Stop Lenis smooth scroll
    globalLenis?.stop();
    // 2. Lock native body overflow
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      // Restore on unmount/close
      globalLenis?.start();
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const milkOptions = [
    { name: 'Whole Milk', detail: 'Organic Farm Fresh', extra: 0 },
    { name: 'Oat Milk', detail: 'Oatly Barista Edition', extra: 0.75 },
    { name: 'Almond Milk', detail: 'House Stone-Ground', extra: 0.85 },
    { name: 'Lactose-Free', detail: 'Zero Lactose Dairy', extra: 0.50 },
    { name: 'Coconut Milk', detail: 'Light & Silky', extra: 0.75 }
  ];

  const tempOptions = ['Hot (62°C)', 'Iced (+0.50)'];
  const syrupOptions = ['None', 'Madagascar Vanilla (+0.50)', 'Cardamom Syrup (+0.75)', 'Wild Raspberry (+0.80)'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(20, 17, 14, 0.65)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div 
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(184, 134, 59, 0.1)',
            border: 'none',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#413016'
          }}
          aria-label="Close modal"
        >
          ✕
        </button>

        {!orderSubmitted ? (
          <form onSubmit={handleSubmit}>
            {/* Header Product Brief */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', borderBottom: '1px solid rgba(184, 134, 59, 0.12)', paddingBottom: '16px' }}>
              <div 
                style={{ 
                  width: '56px', 
                  height: '56px', 
                  borderRadius: '16px', 
                  backgroundColor: 'rgba(184, 134, 59, 0.08)',
                  border: '1px solid rgba(184, 134, 59, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '5px',
                  flexShrink: 0,
                  overflow: 'hidden'
                }}
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '100%', 
                    objectFit: 'contain',
                    borderRadius: item.image.includes('.jpg') ? '10px' : '0',
                    filter: item.image.includes('.png') ? 'drop-shadow(0 3px 6px rgba(0,0,0,0.12))' : 'none'
                  }}
                />
              </div>
              <div>
                <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--color-gold-primary)' }}>
                  ORDER AHEAD & PICK UP
                </span>
                <h3 style={{ fontSize: '20px', fontWeight: 800, margin: '2px 0', letterSpacing: '-0.02em', color: '#413016' }}>
                  {item.name}
                </h3>
                <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-gold-primary)' }}>
                  {item.price}
                </span>
              </div>
            </div>

            {isPastry ? (
              <>
                {/* Serving Preference */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    SERVING PREFERENCE
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['Freshly Warmed', 'Room Temperature'].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setSelectedServing(s)}
                        style={{
                          flex: 1,
                          padding: '10px 12px',
                          borderRadius: '12px',
                          border: selectedServing === s ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                          backgroundColor: selectedServing === s ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                          color: selectedServing === s ? 'var(--color-gold-primary)' : 'var(--color-text)',
                          fontSize: '13px',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Garnish / Topping */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    COMPLIMENTARY TOPPING
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {['Antep Pistachio Dust', 'Ground Cinnamon', 'Classic / Pure'].map((top) => (
                      <button
                        type="button"
                        key={top}
                        onClick={() => setSelectedTopping(top)}
                        style={{
                          padding: '10px 8px',
                          borderRadius: '12px',
                          border: selectedTopping === top ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                          backgroundColor: selectedTopping === top ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                          color: selectedTopping === top ? 'var(--color-gold-primary)' : 'var(--color-text)',
                          fontSize: '11px',
                          fontWeight: 700,
                          textAlign: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        {top}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Packaging */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    PACKAGING
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['Artisan Box to Go', 'Dine-In Porcelain'].map((pkg) => (
                      <button
                        type="button"
                        key={pkg}
                        onClick={() => setSelectedPackaging(pkg)}
                        style={{
                          flex: 1,
                          padding: '10px 12px',
                          borderRadius: '12px',
                          border: selectedPackaging === pkg ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                          backgroundColor: selectedPackaging === pkg ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                          color: selectedPackaging === pkg ? 'var(--color-gold-primary)' : 'var(--color-text)',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {pkg}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Milk Customizer Section */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    CHOOSE YOUR MILK
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {milkOptions.map((m) => (
                      <button
                        type="button"
                        key={m.name}
                        onClick={() => setSelectedMilk(m.name)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '12px',
                          border: selectedMilk === m.name ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                          backgroundColor: selectedMilk === m.name ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                          textAlign: 'left',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ fontSize: '12px', fontWeight: 700, color: selectedMilk === m.name ? 'var(--color-gold-primary)' : 'var(--color-text)' }}>
                          {m.name}
                        </div>
                        <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', marginTop: '1px' }}>
                          {m.extra > 0 ? `+${m.extra.toFixed(2)}` : 'Standard'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Temperature Option */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    TEMPERATURE
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {tempOptions.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setSelectedTemp(t)}
                        style={{
                          flex: 1,
                          padding: '8px',
                          borderRadius: '12px',
                          border: selectedTemp === t ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                          backgroundColor: selectedTemp === t ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                          color: selectedTemp === t ? 'var(--color-gold-primary)' : 'var(--color-text)',
                          fontSize: '13px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        {t.includes('Iced') && (
                          <img 
                            src="/assets/products/ice-cube.png" 
                            alt="Ice" 
                            style={{ width: '18px', height: '18px', objectFit: 'contain' }} 
                          />
                        )}
                        <span>{t}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Natural Flavoring */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    NATURAL FLAVORING
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                    {syrupOptions.map((s) => {
                      const label = s.split(' (')[0];
                      return (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setSelectedSyrup(s)}
                          style={{
                            padding: '8px 6px',
                            borderRadius: '10px',
                            border: selectedSyrup === s ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                            backgroundColor: selectedSyrup === s ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                            color: selectedSyrup === s ? 'var(--color-gold-primary)' : 'var(--color-text)',
                            fontSize: '11px',
                            fontWeight: 600,
                            textAlign: 'center',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                          title={s}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Pickup Arrival Time */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                ESTIMATED ARRIVAL TIME
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[5, 10, 15, 25].map((mins) => (
                  <button
                    type="button"
                    key={mins}
                    onClick={() => setPickupMinutes(mins)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: '10px',
                      border: pickupMinutes === mins ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                      backgroundColor: pickupMinutes === mins ? 'var(--color-gold-primary)' : '#ffffff',
                      color: pickupMinutes === mins ? '#ffffff' : 'var(--color-text)',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: pickupMinutes === mins ? '0 4px 12px rgba(184, 134, 59, 0.3)' : 'none'
                    }}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            {/* Confirm Pre-Order Button */}
            <button
              type="submit"
              className="btn-pill-primary"
              style={{
                width: '100%',
                padding: '13px',
                fontSize: '14px',
                fontWeight: 700,
                borderRadius: 'var(--radius-pill)',
                justifyContent: 'center'
              }}
            >
              Confirm Pre-Order ({item.name}) • Ready in {pickupMinutes}m
            </button>
          </form>
        ) : (
          /* Confirmation Success Screen */
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--color-gold-primary)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(184, 134, 59, 0.35)' }}>
              ✓
            </div>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--color-gold-primary)' }}>
              {isPastry ? 'PASTRY ORDER TRANSMITTED TO COUNTER' : 'ORDER TRANSMITTED TO BARISTA'}
            </span>
            <h3 style={{ fontSize: '24px', fontWeight: 800, margin: '6px 0 10px', color: '#413016' }}>
              {isPastry ? "We're boxing your sweet!" : "We're preparing your cup!"}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', maxWidth: '360px', margin: '0 auto 20px', lineHeight: 1.45 }}>
              {isPastry ? (
                <>Your <strong>{item.name}</strong> ({selectedServing}) with <strong>{selectedTopping}</strong> will be prepared in <strong>{selectedPackaging}</strong> in <strong>{pickupMinutes} minutes</strong>.</>
              ) : (
                <>Your <strong>{item.name}</strong> with <strong>{selectedMilk}</strong> ({selectedTemp}) will be waiting fresh at the bar in <strong>{pickupMinutes} minutes</strong>.</>
              )}
            </p>

            <div style={{ backgroundColor: 'var(--color-bg)', padding: '16px', borderRadius: '16px', marginBottom: '22px', textAlign: 'left', border: '1px solid rgba(184, 134, 59, 0.16)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Pickup Counter:</span>
                <span style={{ fontWeight: 700 }}>482 Bergen St, Brooklyn</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Estimated Time:</span>
                <span style={{ fontWeight: 700, color: 'var(--color-gold-primary)' }}>Ready in {pickupMinutes} min</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>{isPastry ? 'Serving & Prep:' : 'Milk & Specs:'}</span>
                <span style={{ fontWeight: 700 }}>{isPastry ? `${selectedServing} • ${selectedTopping}` : `${selectedMilk} • ${selectedSyrup}`}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="btn-pill-primary"
              style={{ padding: '12px 28px', fontSize: '14px' }}
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
