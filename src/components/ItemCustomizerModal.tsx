import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { globalLenis } from '../lib/animations';

export default function ItemCustomizerModal() {
  const { customizingItem, setCustomizingItem, addToCart, setIsCartOpen } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedMilk, setSelectedMilk] = useState('Whole Milk');
  const [selectedTemp, setSelectedTemp] = useState('Hot (62°C)');
  const [selectedSyrup, setSelectedSyrup] = useState('None');
  const [selectedServing, setSelectedServing] = useState('Freshly Warmed');
  const [selectedTopping, setSelectedTopping] = useState('Antep Pistachio Dust');
  const [selectedPackaging, setSelectedPackaging] = useState('Artisan Box to Go');
  const [justAdded, setJustAdded] = useState(false);

  const item = customizingItem;
  const isPastry = item ? ['Baklava', 'Pastel', 'Croissant'].some(k => item.name.includes(k)) : false;
  const isColdDrink = item ? (item.name.toLowerCase().includes('iced') || item.name.toLowerCase().includes('frappé') || item.name.toLowerCase().includes('cloud')) : false;

  // Reset state when a new item opens
  useEffect(() => {
    if (customizingItem) {
      setQuantity(1);
      setSelectedMilk(customizingItem.name.includes('Raf') ? 'Whole Milk' : 'Whole Milk');
      setSelectedTemp(isColdDrink ? 'Iced' : 'Hot (62°C)');
      setSelectedSyrup('None');
      setSelectedServing('Freshly Warmed');
      setSelectedTopping('Antep Pistachio Dust');
      setSelectedPackaging('Artisan Box to Go');
      setJustAdded(false);

      // Lock Lenis scroll
      globalLenis?.stop();
      const orig = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        globalLenis?.start();
        document.body.style.overflow = orig;
      };
    }
  }, [customizingItem, isColdDrink]);

  if (!item) return null;

  const milkOptions = [
    { name: 'Whole Milk', detail: 'Organic Farm', extra: 0 },
    { name: 'Oat Milk', detail: 'Oatly Barista', extra: 0.75 },
    { name: 'Almond Milk', detail: 'Stone-Ground', extra: 0.85 },
    { name: 'Lactose-Free', detail: 'Zero Lactose', extra: 0.50 },
    { name: 'Coconut Milk', detail: 'Silky Plant', extra: 0.75 }
  ];

  const tempOptions = ['Hot (62°C)', 'Iced (+0.50)'];
  const syrupOptions = [
    { name: 'None', extra: 0 },
    { name: 'Vanilla (+0.50)', extra: 0.50 },
    { name: 'Cardamom (+0.75)', extra: 0.75 },
    { name: 'Raspberry (+0.80)', extra: 0.80 }
  ];

  // Calculate current unit price
  let basePrice = parseFloat(item.price.replace('$', '')) || 5.0;
  if (selectedMilk === 'Oat Milk') basePrice += 0.75;
  else if (selectedMilk === 'Almond Milk') basePrice += 0.85;
  else if (selectedMilk === 'Lactose-Free') basePrice += 0.50;
  else if (selectedMilk === 'Coconut Milk') basePrice += 0.75;

  if (selectedTemp.includes('Iced') && !item.name.toLowerCase().includes('iced')) {
    basePrice += 0.50;
  }

  if (selectedSyrup.includes('Vanilla')) basePrice += 0.50;
  else if (selectedSyrup.includes('Cardamom')) basePrice += 0.75;
  else if (selectedSyrup.includes('Raspberry')) basePrice += 0.80;

  const currentTotal = Math.round(basePrice * quantity * 100) / 100;

  const handleAdd = () => {
    addToCart(
      item,
      isPastry
        ? { serving: selectedServing, topping: selectedTopping, packaging: selectedPackaging }
        : { milk: selectedMilk, temp: selectedTemp, syrup: selectedSyrup },
      quantity
    );
    setJustAdded(true);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(20, 17, 14, 0.68)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={() => setCustomizingItem(null)}
    >
      <div 
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '500px' }}
      >
        {/* Close Button */}
        <button
          onClick={() => setCustomizingItem(null)}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(184, 134, 59, 0.1)',
            border: 'none',
            fontSize: '15px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#413016'
          }}
          aria-label="Close"
        >
          ✕
        </button>

        {justAdded ? (
          <div style={{ textAlign: 'center', padding: '24px 8px' }}>
            <div 
              style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--color-gold-primary)', 
                color: '#ffffff', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '28px', 
                margin: '0 auto 16px',
                boxShadow: '0 8px 24px rgba(184, 134, 59, 0.35)' 
              }}
            >
              ✓
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#413016', marginBottom: '8px' }}>
              Added to Your Bag
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
              {quantity}x <strong>{item.name}</strong> ($ {currentTotal.toFixed(2)}) is now in your order.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setCustomizingItem(null)}
                style={{
                  padding: '12px 20px',
                  borderRadius: '100px',
                  border: '1px solid rgba(184, 134, 59, 0.3)',
                  backgroundColor: 'transparent',
                  color: '#413016',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                + Add More Items
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomizingItem(null);
                  setIsCartOpen(true);
                }}
                className="btn-pill-primary"
                style={{ padding: '12px 26px', fontSize: '13px' }}
              >
                View Bag & Pay →
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header Brief */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px', borderBottom: '1px solid rgba(184, 134, 59, 0.14)', paddingBottom: '16px' }}>
              <div 
                style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '16px', 
                  backgroundColor: 'rgba(184, 134, 59, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px',
                  flexShrink: 0
                }}
              >
                <img src={item.image} alt={item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#413016', lineHeight: 1.2 }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px', lineHeight: 1.35 }}>
                  {item.detail}
                </p>
                <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-gold-primary)', marginTop: '4px', display: 'inline-block' }}>
                  {item.price} base
                </span>
              </div>
            </div>

            {/* Customization Options */}
            {isPastry ? (
              <>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    PREPARATION
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['Freshly Warmed', 'Room Temperature'].map((srv) => (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => setSelectedServing(srv)}
                        style={{
                          flex: 1,
                          padding: '9px 12px',
                          borderRadius: '12px',
                          border: selectedServing === srv ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                          backgroundColor: selectedServing === srv ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                          color: selectedServing === srv ? 'var(--color-gold-primary)' : 'var(--color-text)',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {srv}
                      </button>
                    ))}
                  </div>
                </div>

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
                          padding: '9px 12px',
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
                {/* Milk Selector */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                    MILK CRAFT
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
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ fontSize: '12px', fontWeight: 700, color: '#413016' }}>{m.name}</div>
                        <div style={{ fontSize: '10px', color: m.extra > 0 ? 'var(--color-gold-primary)' : 'var(--color-text-muted)' }}>
                          {m.extra > 0 ? `+$${m.extra.toFixed(2)}` : 'Included'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Temp & Syrups */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                      TEMPERATURE
                    </label>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {tempOptions.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setSelectedTemp(t)}
                          style={{
                            flex: 1,
                            padding: '8px 6px',
                            borderRadius: '10px',
                            border: selectedTemp === t ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                            backgroundColor: selectedTemp === t ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                            color: selectedTemp === t ? 'var(--color-gold-primary)' : 'var(--color-text)',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {t.split(' (')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                      NATURAL SYRUP
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
                      {syrupOptions.map((s) => (
                        <button
                          type="button"
                          key={s.name}
                          onClick={() => setSelectedSyrup(s.name)}
                          style={{
                            padding: '7px 6px',
                            borderRadius: '10px',
                            border: selectedSyrup === s.name ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.16)',
                            backgroundColor: selectedSyrup === s.name ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
                            color: selectedSyrup === s.name ? 'var(--color-gold-primary)' : 'var(--color-text)',
                            fontSize: '10px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {s.name.split(' (')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Quantity Selector + Add Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', paddingTop: '14px', borderTop: '1px solid rgba(184, 134, 59, 0.12)' }}>
              {/* Counter */}
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  border: '1px solid rgba(184, 134, 59, 0.25)', 
                  borderRadius: '100px', 
                  padding: '4px',
                  backgroundColor: '#ffffff'
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: 'none',
                    background: 'rgba(184, 134, 59, 0.08)',
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#413016',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                <span style={{ minWidth: '32px', textAlign: 'center', fontWeight: 800, fontSize: '14px', color: '#413016' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(q => q + 1)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: 'none',
                    background: 'rgba(184, 134, 59, 0.08)',
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#413016',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                type="button"
                onClick={handleAdd}
                className="btn-pill-primary"
                style={{
                  flex: 1,
                  padding: '13px',
                  fontSize: '14px',
                  fontWeight: 700,
                  borderRadius: '100px',
                  justifyContent: 'center'
                }}
              >
                Add to Bag • ${currentTotal.toFixed(2)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
