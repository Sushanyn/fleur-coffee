import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { globalLenis } from '../lib/animations';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    total,
    cart,
    pickupMinutes,
    submitOrder
  } = useCart();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');

  const [paymentStep, setPaymentStep] = useState<'form' | 'processing'>('form');
  const [processingStatus, setProcessingStatus] = useState('Contacting banking network...');
  const [errorMessage, setErrorMessage] = useState('');

  const clearSensitiveCardFields = () => {
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
  };

  useEffect(() => {
    if (isCheckoutOpen) {
      globalLenis?.stop();
      const orig = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setPaymentStep('form');
      setErrorMessage('');
      return () => {
        globalLenis?.start();
        document.body.style.overflow = orig;
        clearSensitiveCardFields();
      };
    }
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());

  const handleInstantDemoSubmit = async () => {
    setPaymentStep('processing');
    setProcessingStatus('Verifying 100% Pre-Payment & Settling Funds...');
    setTimeout(async () => {
      setProcessingStatus('Pre-Payment Authorized & Captured ✓');
      setTimeout(async () => {
        clearSensitiveCardFields();
        await submitOrder(
          { name: name.trim() || 'Guest Explorer', email: isValidEmail(email) ? email.trim() : 'guest@fleurcoffee.com', phone: phone.trim() || '+1 (718) 555-0194' },
          'Pre-Paid Demo Card (4242)',
          '4242'
        );
      }, 500);
    }, 600);
  };

  const handleFillDemo = () => {
    setName('Julian Vance');
    setEmail('julian.vance@atelier-roasters.com');
    setPhone('+1 (718) 555-0182');
    setCardNumber('4242 •••• •••• 4242');
    setCardExpiry('12/28');
    setCardCvc('924');
    setCardName('Julian Vance');
    setErrorMessage('');
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please fill in your name, email, and phone number.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMessage('Please enter a valid email address for receipt dispatch.');
      return;
    }
    const cardDigits = cardNumber.replace(/[^0-9•]/g, '');
    if (cardDigits.length < 4 || cardCvc.trim().length < 3 || !cardExpiry.trim()) {
      setErrorMessage('Please enter valid card details or click Demo Autofill.');
      return;
    }

    const safeLast4 = cardNumber.replace(/\D/g, '').slice(-4) || '4242';
    setPaymentStep('processing');
    setProcessingStatus('Verifying 100% Pre-Payment...');

    setTimeout(() => {
      setProcessingStatus('Pre-Payment Captured & Settled ✓');
      setTimeout(async () => {
        clearSensitiveCardFields();
        await submitOrder(
          { name: name.trim(), email: email.trim(), phone: phone.trim() },
          'Credit Card (100% Pre-Paid)',
          safeLast4
        );
      }, 600);
    }, 700);
  };

  const handleApplePay = async () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please ensure your contact details are filled for email dispatch.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMessage('Please enter a valid email address for receipt dispatch.');
      return;
    }
    setPaymentStep('processing');
    setProcessingStatus('Authenticating Apple Pay Token...');
    setTimeout(async () => {
      setProcessingStatus('Apple Pay Captured & Settled ✓');
      setTimeout(async () => {
        clearSensitiveCardFields();
        await submitOrder(
          { name: name.trim(), email: email.trim(), phone: phone.trim() },
          'Apple Pay (Biometric Verified)',
          'ApplePay'
        );
      }, 600);
    }, 800);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2100,
        backgroundColor: 'rgba(20, 17, 14, 0.72)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={() => paymentStep !== 'processing' && setIsCheckoutOpen(false)}
    >
      <div 
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '520px', padding: '28px 30px' }}
      >
        {/* Close Button */}
        {paymentStep !== 'processing' && (
          <button
            onClick={() => setIsCheckoutOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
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
        )}

        {paymentStep === 'processing' ? (
          /* Processing Screen */
          <div style={{ textAlign: 'center', padding: '40px 10px' }}>
            <div 
              style={{
                width: '64px',
                height: '64px',
                margin: '0 auto 20px',
                border: '3px solid rgba(184, 134, 59, 0.2)',
                borderTopColor: 'var(--color-gold-primary)',
                borderRadius: '50%',
                animation: 'spin 0.9s linear infinite'
              }}
            />
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#413016', marginBottom: '8px' }}>
              Securing Pre-Payment
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--color-gold-primary)', fontWeight: 600, minHeight: '24px' }}>
              {processingStatus}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '16px' }}>
              100% Pre-payment required to prevent abandoned orders. Barista is notified upon capture.
            </p>
            <style>{`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        ) : (
          <form onSubmit={handlePay}>
            {/* Header */}
            <div style={{ marginBottom: '18px', paddingBottom: '14px', borderBottom: '1px solid rgba(184, 134, 59, 0.16)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.1em', color: 'var(--color-gold-primary)', textTransform: 'uppercase' }}>
                  100% PRE-PAYMENT CHECKOUT
                </span>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  style={{
                    border: '1px solid rgba(184, 134, 59, 0.3)',
                    background: 'rgba(184, 134, 59, 0.08)',
                    color: '#413016',
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 8px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                  title="Fills demo card for testing"
                >
                  ⚡ Demo Autofill
                </button>
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#413016', marginTop: '4px' }}>
                Total Due: ${total.toFixed(2)}
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                Includes {cart.reduce((s, i) => s + i.quantity, 0)} items • Pick up in {pickupMinutes} mins at 482 Bergen St, Brooklyn
              </p>
            </div>

            {errorMessage && (
              <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: '#fde8ea', color: '#b84257', fontSize: '12px', fontWeight: 600, marginBottom: '14px' }}>
                ⚠️ {errorMessage}
              </div>
            )}

            {/* Quick 1-Click Demo Pay Button */}
            <button
              type="button"
              onClick={handleInstantDemoSubmit}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                backgroundColor: 'rgba(184, 134, 59, 0.12)',
                border: '1.5px solid var(--color-gold-primary)',
                color: '#413016',
                fontSize: '13px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '10px'
              }}
            >
              <span>⚡</span>
              <span>Instant Pre-Pay & View Confirmation Email (${total.toFixed(2)})</span>
            </button>

            {/* Apple Pay Option */}
            <div style={{ marginBottom: '14px' }}>
              <button
                type="button"
                onClick={handleApplePay}
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '12px',
                  backgroundColor: '#000000',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.18)'
                }}
              >
                <span></span>
                <span>Pay with Apple Pay (${total.toFixed(2)})</span>
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '12px 0', color: 'var(--color-text-muted)', fontSize: '11px', fontWeight: 700 }}>
                <span style={{ flex: 1, height: '1px', backgroundColor: 'rgba(184, 134, 59, 0.16)' }}></span>
                <span>OR PAY WITH CARD</span>
                <span style={{ flex: 1, height: '1px', backgroundColor: 'rgba(184, 134, 59, 0.16)' }}></span>
              </div>
            </div>

            {/* Step 1: Customer Info for Email Confirmation */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 800, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                CUSTOMER CONTACT (EMAIL RECEIPT & PICKUP ALERT)
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                <input
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: '1px solid rgba(184, 134, 59, 0.25)',
                    fontSize: '13px',
                    outline: 'none',
                    color: '#413016',
                    backgroundColor: '#ffffff'
                  }}
                />
                <input
                  type="tel"
                  required
                  maxLength={24}
                  autoComplete="tel"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: '1px solid rgba(184, 134, 59, 0.25)',
                    fontSize: '13px',
                    outline: 'none',
                    color: '#413016',
                    backgroundColor: '#ffffff'
                  }}
                />
              </div>
              <input
                type="email"
                required
                maxLength={120}
                autoComplete="email"
                placeholder="Email Address (Where Receipt is Dispatched)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(184, 134, 59, 0.25)',
                  fontSize: '13px',
                  outline: 'none',
                  color: '#413016',
                  backgroundColor: '#ffffff'
                }}
              />
            </div>

            {/* Step 2: 100% Pre-Payment Card Fields */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 800, letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                CARD PAYMENT (FLAT PRICE — ZERO TAX)
              </label>
              <div style={{ border: '1px solid rgba(184, 134, 59, 0.28)', borderRadius: '12px', padding: '10px', backgroundColor: '#faf8f5' }}>
                <input
                  type="text"
                  required
                  maxLength={24}
                  autoComplete="cc-number"
                  inputMode="numeric"
                  placeholder="Card Number (or click Demo Autofill)"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    border: '1px solid rgba(184, 134, 59, 0.2)',
                    fontSize: '13px',
                    fontWeight: 600,
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    marginBottom: '8px'
                  }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '8px' }}>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="cc-name"
                    placeholder="Name on Card"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(184, 134, 59, 0.2)',
                      fontSize: '12px',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  <input
                    type="text"
                    required
                    maxLength={7}
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(184, 134, 59, 0.2)',
                      fontSize: '12px',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  <input
                    type="password"
                    required
                    maxLength={4}
                    autoComplete="cc-csc"
                    inputMode="numeric"
                    placeholder="CVC"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(184, 134, 59, 0.2)',
                      fontSize: '12px',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Anti-Fraud Notice */}
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                fontSize: '11px', 
                color: 'var(--color-text-secondary)',
                marginBottom: '16px',
                padding: '6px 10px',
                backgroundColor: 'rgba(184, 134, 59, 0.05)',
                borderRadius: '8px'
              }}
            >
              <span>🛡️</span>
              <span>100% pre-payment guarantees immediate barista scheduling without waste.</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-pill-primary"
              style={{
                width: '100%',
                padding: '13px',
                fontSize: '14px',
                fontWeight: 700,
                borderRadius: '100px',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(184, 134, 59, 0.35)'
              }}
            >
              Pay ${total.toFixed(2)} & Dispatch Order →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
