import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartFloatingPill() {
  const { cartTotalCount, total, setIsCartOpen } = useCart();

  if (cartTotalCount === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1500,
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="btn-pill-primary"
        style={{
          padding: '13px 26px',
          fontSize: '14px',
          fontWeight: 800,
          boxShadow: '0 10px 30px rgba(184, 134, 59, 0.45)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          animation: 'pulseGlow 2s infinite'
        }}
      >
        <span>👜</span>
        <span>View Bag ({cartTotalCount})</span>
        <span style={{ opacity: 0.6 }}>•</span>
        <span>${total.toFixed(2)}</span>
        <span>→</span>
      </button>

      <style>{`
        @keyframes pulseGlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
}
