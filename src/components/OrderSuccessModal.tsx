import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { globalLenis } from '../lib/animations';

export default function OrderSuccessModal() {
  const { activeOrderSuccess, setActiveOrderSuccess } = useCart();
  const [activeTab, setActiveTab] = useState<'customer' | 'barista'>('customer');

  useEffect(() => {
    if (activeOrderSuccess) {
      globalLenis?.stop();
      const orig = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setActiveTab('customer');
      return () => {
        globalLenis?.start();
        document.body.style.overflow = orig;
      };
    }
  }, [activeOrderSuccess]);

  if (!activeOrderSuccess) return null;

  const order = activeOrderSuccess;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2200,
        backgroundColor: 'rgba(20, 17, 14, 0.78)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={() => setActiveOrderSuccess(null)}
    >
      <div 
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '580px',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '24px 28px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 32px 90px rgba(0,0,0,0.35)',
          color: '#413016'
        }}
      >
        {/* Top Header Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(184, 134, 59, 0.16)', paddingBottom: '14px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px' }}>✉️</span>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.1em', color: 'var(--color-gold-primary)', textTransform: 'uppercase' }}>
                INSTANT EMAIL CONFIRMATION DISPATCHED
              </span>
              <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                Sent to: <strong>{order.customer.email}</strong> & barista
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveOrderSuccess(null)}
            style={{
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
        </div>

        {/* Dual Email View Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            type="button"
            onClick={() => setActiveTab('customer')}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: '10px',
              border: activeTab === 'customer' ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.18)',
              backgroundColor: activeTab === 'customer' ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
              color: activeTab === 'customer' ? 'var(--color-gold-primary)' : '#413016',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            👤 Customer Email Receipt
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('barista')}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: '10px',
              border: activeTab === 'barista' ? '2px solid var(--color-gold-primary)' : '1px solid rgba(184, 134, 59, 0.18)',
              backgroundColor: activeTab === 'barista' ? 'rgba(184, 134, 59, 0.08)' : '#ffffff',
              color: activeTab === 'barista' ? 'var(--color-gold-primary)' : '#413016',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            ☕ Barista Alert Email (Live Bar)
          </button>
        </div>

        {activeTab === 'customer' ? (
          /* ========================================================
             Tab 1: Customer Instant Email Receipt (NO TAX)
             ======================================================== */
          <div style={{ border: '1px solid #e8e2d8', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#fdfbf7' }}>
            {/* Email Header Envelope */}
            <div style={{ backgroundColor: '#f7f3ec', padding: '14px 18px', borderBottom: '1px solid #e8e2d8', fontSize: '12px', lineHeight: 1.5 }}>
              <div><strong>From:</strong> Fleur Specialty Coffee &lt;orders@fleurcoffee.com&gt;</div>
              <div><strong>To:</strong> {order.customer.name} &lt;{order.customer.email}&gt;</div>
              <div><strong>Subject:</strong> ☕ Order #{order.orderId} Confirmed — 100% Pre-Paid (${order.total.toFixed(2)})</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px', color: 'var(--color-text-secondary)', fontSize: '11px' }}>
                <span>Date: {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <span style={{ color: '#1a7f37', fontWeight: 700 }}>✓ Verified Payment Captured</span>
              </div>
            </div>

            {/* Email Body Content */}
            <div style={{ padding: '20px 22px' }}>
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <div style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '24px', fontWeight: 800, color: '#413016' }}>
                  FLEUR
                </div>
                <div style={{ fontSize: '10px', letterSpacing: '0.14em', color: 'var(--color-gold-primary)', fontWeight: 800 }}>
                  SPECIALTY COFFEE • 482 BERGEN ST, BROOKLYN
                </div>
              </div>

              <div style={{ backgroundColor: 'rgba(184, 134, 59, 0.08)', borderRadius: '12px', padding: '12px 16px', marginBottom: '16px', border: '1px solid rgba(184, 134, 59, 0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-gold-primary)', textTransform: 'uppercase' }}>
                      PICKUP TARGET
                    </span>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: '#413016' }}>
                      Ready in ~{order.pickupMinutes} mins
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: '12px' }}>
                    <div style={{ fontWeight: 700, color: '#1a7f37' }}>✓ 100% PRE-PAID</div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>via {order.paymentMethod}</div>
                  </div>
                </div>
              </div>

              {/* Items Breakdown (NO TAX!) */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.06em', color: 'var(--color-text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>
                  ORDER SUMMARY
                </div>
                {order.items.map((it, idx) => {
                  const specs = Object.entries(it.options || {})
                    .filter(([_, v]) => v && v !== 'None')
                    .map(([_, v]) => v)
                    .join(' • ');

                  return (
                    <div 
                      key={idx} 
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'flex-start',
                        padding: '8px 0', 
                        borderBottom: '1px dashed rgba(184, 134, 59, 0.16)',
                        fontSize: '13px' 
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, color: '#413016' }}>
                          {it.quantity}x {it.item.name}
                        </div>
                        {specs && (
                          <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                            {specs}
                          </div>
                        )}
                      </div>
                      <div style={{ fontWeight: 800, color: '#413016' }}>
                        ${it.totalPrice.toFixed(2)}
                      </div>
                    </div>
                  );
                })}

                {/* Flat Total Due (No extra tax added) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', marginTop: '4px' }}>
                  <span style={{ fontSize: '15px', fontWeight: 800, color: '#413016' }}>
                    Total Paid (Flat Price)
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-gold-primary)' }}>
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Barista Notice */}
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  backgroundColor: '#eef8ef',
                  border: '1px solid #c3e6cb',
                  fontSize: '12px',
                  color: '#155724'
                }}
              >
                <span>🛎️</span>
                <span><strong>Barista notified instantly</strong>: Your ticket is queued on the espresso bar.</span>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================
             Tab 2: Barista Instant Notification Email
             ======================================================== */
          <div style={{ border: '1px solid #e8e2d8', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#fdfbf7' }}>
            <div style={{ backgroundColor: '#413016', color: '#ffffff', padding: '14px 18px', fontSize: '12px', lineHeight: 1.5 }}>
              <div><strong>From:</strong> Fleur Automated Dispatch &lt;system@fleurcoffee.com&gt;</div>
              <div><strong>To:</strong> Barista Counter Brooklyn &lt;barista@fleurcoffee.com&gt;</div>
              <div><strong>Subject:</strong> 🚨 NEW PRE-PAID TICKET #{order.orderId} (Prep in {order.pickupMinutes}m)</div>
            </div>

            <div style={{ padding: '20px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px', borderBottom: '1px solid rgba(184, 134, 59, 0.2)', paddingBottom: '10px' }}>
                <div>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: '#413016' }}>Ticket #{order.orderId}</span>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                    Customer: <strong>{order.customer.name}</strong> ({order.customer.phone})
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, padding: '3px 8px', borderRadius: '6px', backgroundColor: '#e2f5e4', color: '#1a7f37' }}>
                    100% PRE-PAID (${order.total.toFixed(2)})
                  </span>
                  <div style={{ fontSize: '11px', color: 'var(--color-gold-primary)', marginTop: '4px', fontWeight: 700 }}>
                    Target: in {order.pickupMinutes} min
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>
                  BARISTA PREP RECIPE:
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                  {order.items.map((it, idx) => {
                    const specs = Object.entries(it.options || {})
                      .filter(([_, v]) => v && v !== 'None')
                      .map(([k, v]) => `${k.toUpperCase()}: ${v}`)
                      .join(' | ');

                    return (
                      <div 
                        key={idx} 
                        style={{ 
                          padding: '10px 12px', 
                          borderRadius: '8px', 
                          backgroundColor: '#ffffff', 
                          border: '1.5px solid rgba(184, 134, 59, 0.25)',
                          fontSize: '13px'
                        }}
                      >
                        <div style={{ fontWeight: 800, color: '#413016' }}>
                          ☕ {it.quantity}x {it.item.name}
                        </div>
                        {specs && (
                          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-gold-primary)', marginTop: '3px' }}>
                            {specs}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                ✓ Customer was sent confirmation receipt to {order.customer.email}.
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              padding: '10px 18px',
              borderRadius: '100px',
              border: '1px solid rgba(184, 134, 59, 0.3)',
              backgroundColor: 'transparent',
              color: '#413016',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            🖨️ Print / Save Email
          </button>
          <button
            type="button"
            onClick={() => setActiveOrderSuccess(null)}
            className="btn-pill-primary"
            style={{ padding: '10px 28px', fontSize: '13px', fontWeight: 700 }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
