import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { globalLenis } from '../lib/animations';

export default function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    total,
    pickupMinutes,
    setPickupMinutes,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen
  } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      globalLenis?.stop();
      const orig = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        globalLenis?.start();
        document.body.style.overflow = orig;
      };
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(20, 17, 14, 0.65)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end'
      }}
      onClick={() => setIsCartOpen(false)}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          backgroundColor: '#ffffff',
          boxShadow: '-16px 0 48px rgba(36, 26, 16, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          color: '#413016'
        }}
      >
        {/* Header */}
        <div style={{ padding: '22px 24px', borderBottom: '1px solid rgba(184, 134, 59, 0.16)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.1em', color: 'var(--color-gold-primary)', textTransform: 'uppercase' }}>
              ATELIER ORDER BAG
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#413016', marginTop: '2px' }}>
              Your Selections ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            style={{
              width: '34px',
              height: '34px',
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
            aria-label="Close Bag"
          >
            ✕
          </button>
        </div>

        {/* Cart Item List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: '42px', marginBottom: '14px' }}>☕</div>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#413016', marginBottom: '8px' }}>
                Your bag is empty
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', maxWidth: '260px', margin: '0 auto 20px' }}>
                Explore our slow-roasted singles and signature botanical creations.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="btn-pill-primary"
                style={{ padding: '10px 24px', fontSize: '13px' }}
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map((item) => {
                const specs = Object.entries(item.options)
                  .filter(([_, v]) => v && v !== 'None')
                  .map(([_, v]) => v)
                  .join(' • ');

                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      padding: '14px',
                      borderRadius: '16px',
                      backgroundColor: 'rgba(184, 134, 59, 0.05)',
                      border: '1px solid rgba(184, 134, 59, 0.16)'
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '12px',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '4px',
                        flexShrink: 0
                      }}
                    >
                      <img src={item.item.image} alt={item.item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#413016', lineHeight: 1.2 }}>
                          {item.item.name}
                        </h4>
                        <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-gold-primary)' }}>
                          ${item.totalPrice.toFixed(2)}
                        </span>
                      </div>

                      {specs && (
                        <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: 1.3 }}>
                          {specs}
                        </p>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                        {/* Quantity Counter */}
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(184, 134, 59, 0.25)', borderRadius: '100px', padding: '2px', backgroundColor: '#ffffff' }}>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            style={{ width: '24px', height: '24px', borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 700 }}
                          >
                            -
                          </button>
                          <span style={{ minWidth: '24px', textAlign: 'center', fontSize: '12px', fontWeight: 700 }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            style={{ width: '24px', height: '24px', borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 700 }}
                          >
                            +
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          style={{ border: 'none', background: 'transparent', color: '#b84257', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div style={{ textAlign: 'right', marginTop: '4px' }}>
                <button
                  type="button"
                  onClick={clearCart}
                  style={{ border: 'none', background: 'transparent', color: 'var(--color-text-muted)', fontSize: '11px', cursor: 'pointer' }}
                >
                  Clear all items
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer & Checkout */}
        {cart.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(184, 134, 59, 0.16)', backgroundColor: '#faf8f5' }}>
            {/* Arrival Time Selector */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-secondary)' }}>
                  ESTIMATED ARRIVAL TIME
                </span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-gold-primary)' }}>
                  Ready in {pickupMinutes}m
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {[5, 10, 15, 25].map(mins => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setPickupMinutes(mins)}
                    style={{
                      flex: 1,
                      padding: '7px 4px',
                      borderRadius: '8px',
                      border: pickupMinutes === mins ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.2)',
                      backgroundColor: pickupMinutes === mins ? 'var(--color-gold-primary)' : '#ffffff',
                      color: pickupMinutes === mins ? '#ffffff' : '#413016',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 800, color: '#413016', paddingTop: '2px' }}>
                <span>Total Due</span>
                <span style={{ color: 'var(--color-gold-primary)' }}>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* 100% Pre-payment Guarantee Alert */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(184, 134, 59, 0.08)',
                border: '1px solid rgba(184, 134, 59, 0.2)',
                marginBottom: '14px',
                fontSize: '11px',
                color: '#413016',
                lineHeight: 1.35
              }}
            >
              <span>🔒</span>
              <span><strong>100% Pre-Payment Required</strong>: Prevents unclaimed waste. Freshly pulled upon payment confirmation.</span>
            </div>

            {/* Checkout Button */}
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="btn-pill-primary"
              style={{ width: '100%', padding: '14px', fontSize: '14px', fontWeight: 700, justifyContent: 'center' }}
            >
              Proceed to Pre-Payment • ${total.toFixed(2)} →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
