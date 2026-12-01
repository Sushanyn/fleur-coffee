import { useState } from 'react';
import { content, MenuItem } from '../data/content';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const { categories } = content.menu;
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const { setCustomizingItem } = useCart();

  return (
    <section id="menu" style={{ padding: '130px 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '13px', fontWeight: 700, color: 'var(--color-gold-primary)', marginBottom: '14px' }}>
            Daily Board
          </p>
          <h2 className="headline-section scroll-reveal" style={{ marginBottom: '16px' }}>
            Pure ingredients. No fillers.
          </h2>
          <p className="subheadline scroll-reveal" style={{ maxWidth: '640px', margin: '0 auto' }}>
            Roasted every Tuesday, ground per order. Choose from pasture-raised organic milk, lactose-free, or house-pressed oat & almond milk.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="menu-category-tabs">
          {categories.map((cat, idx) => (
            <button
              key={cat.name}
              onClick={() => {
                setActiveTab(idx);
                setHoveredItem(null);
              }}
              style={{
                padding: '12px 26px',
                borderRadius: 'var(--radius-pill)',
                border: activeTab === idx ? 'none' : '1px solid var(--color-gold-border)',
                background: activeTab === idx ? 'var(--color-gold-primary)' : 'rgba(184, 134, 59, 0.06)',
                color: activeTab === idx ? '#ffffff' : 'var(--color-text)',
                boxShadow: activeTab === idx ? '0 4px 16px rgba(184, 134, 59, 0.35)' : 'none',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic 2-Column Layout: Menu Rows + High-End Sticky Studio Showcase */}
        <div className="menu-grid-layout">
          {/* Menu Items List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {categories[activeTab].items.map((item: MenuItem, idx: number) => {
              const isSelected = hoveredItem ? hoveredItem.name === item.name : idx === 0;
              return (
                <div
                  key={idx}
                  className="menu-item-row"
                  onMouseEnter={() => setHoveredItem(item)}
                  onClick={() => setCustomizingItem(item)}
                  style={{
                    backgroundColor: isSelected ? 'rgba(184, 134, 59, 0.08)' : 'var(--color-bg-card)',
                    border: isSelected ? '1.5px solid rgba(184, 134, 59, 0.45)' : '1px solid rgba(184, 134, 59, 0.1)',
                    boxShadow: isSelected ? '0 12px 28px rgba(36, 26, 16, 0.08)' : 'var(--shadow-sm)',
                    transform: isSelected ? 'translateX(4px)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: 0 }}>
                    <div 
                      className="menu-item-thumb"
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        backgroundColor: isSelected ? 'rgba(184, 134, 59, 0.14)' : 'rgba(184, 134, 59, 0.05)',
                        border: isSelected ? '1px solid rgba(184, 134, 59, 0.35)' : '1px solid rgba(184, 134, 59, 0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        padding: '5px',
                        overflow: 'hidden',
                        transition: 'all 0.25s ease'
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
                          filter: item.image.includes('.png') ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' : 'none'
                        }}
                      />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h4 className="menu-item-title" style={{ fontSize: '16.5px', fontWeight: 700, color: 'var(--color-text)', marginBottom: '3px' }}>
                        {item.name}
                      </h4>
                      <p className="menu-item-detail" style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '12px', flexShrink: 0 }}>
                    <span className="menu-item-price" style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-gold-primary)' }}>
                      {item.price}
                    </span>
                    <span 
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-pill)',
                        backgroundColor: 'var(--color-gold-primary)',
                        color: '#ffffff',
                        fontSize: '12px',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        boxShadow: '0 2px 8px rgba(184, 134, 59, 0.25)'
                      }}
                    >
                      Order
                    </span>
                  </div>
                </div>
              );
            })}

            {/* High-Noticeability Mascot Pre-Order Callout */}
            <div
              className="menu-preorder-card"
              style={{
                marginTop: '16px',
                padding: '24px 26px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #ffffff 0%, #faf6ee 100%)',
                border: '1.5px solid rgba(184, 134, 59, 0.38)',
                boxShadow: '0 18px 42px rgba(184, 134, 59, 0.16), 0 4px 12px rgba(36, 26, 16, 0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Subtle gold ambient glow */}
              <div 
                style={{
                  position: 'absolute',
                  top: '-40px',
                  right: '-40px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(184, 134, 59, 0.12) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
              />

              <div className="menu-preorder-mascot" style={{ width: '104px', flexShrink: 0, textAlign: 'center' }}>
                <img 
                  src="/assets/mascot/mascot-bean.png" 
                  alt="Fleurie with slow roasted coffee bean"
                  style={{
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 10px 20px rgba(184, 134, 59, 0.22)) drop-shadow(0 2px 6px rgba(0, 0, 0, 0.08))',
                    transform: 'scale(1.05)'
                  }}
                />
              </div>

              <div style={{ flex: 1, zIndex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span 
                    style={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 12px', 
                      borderRadius: 'var(--radius-pill)', 
                      backgroundColor: 'rgba(184, 134, 59, 0.15)', 
                      color: 'var(--color-gold-primary)', 
                      fontSize: '11px', 
                      fontWeight: 800, 
                      letterSpacing: '0.08em', 
                      textTransform: 'uppercase' 
                    }}
                  >
                    <span>⚡</span> Express Pre-Order
                  </span>
                </div>

                <h4 style={{ fontSize: '17px', fontWeight: 800, color: '#413016', letterSpacing: '-0.02em', margin: '0 0 6px', lineHeight: 1.25 }}>
                  Skip the Wait. Ready When You Arrive.
                </h4>

                <p style={{ fontSize: '13px', color: '#554c44', margin: '0 0 14px', lineHeight: 1.5, fontWeight: 500 }}>
                  Pre-order ahead and your drink or pastry will be dialed, freshly poured, and waiting on the counter the exact moment you step through our door.
                </p>

                <button
                  type="button"
                  onClick={() => setCustomizingItem(categories[activeTab].items[0])}
                  className="btn-pill-primary"
                  style={{
                    padding: '9px 20px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 14px rgba(184, 134, 59, 0.3)'
                  }}
                >
                  <span>Pre-Order Ahead</span>
                  <span style={{ fontSize: '14px' }}>→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Photography Showcase Stage */}
          {(() => {
            const currentItem = hoveredItem || categories[activeTab].items[0];
            const isTransparentPng = currentItem.image.includes('.png');

            return (
              <div 
                className="menu-showcase-card"
                style={{ 
                  position: 'sticky',
                  top: '100px',
                  backgroundColor: '#413016',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 24px 64px rgba(65, 48, 22, 0.28)',
                  border: '1px solid rgba(184, 134, 59, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  color: '#ffffff',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Dedicated Studio Showcase Stage */}
                <div 
                  style={{
                    position: 'relative',
                    height: '280px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'radial-gradient(ellipse at 50% 55%, rgba(184, 134, 59, 0.22) 0%, rgba(65, 48, 22, 0.98) 75%)',
                    padding: '24px',
                    overflow: 'hidden'
                  }}
                >
                  {/* Subtle Pedestal Floor Shadow */}
                  <div 
                    style={{
                      position: 'absolute',
                      bottom: '20px',
                      width: '180px',
                      height: '22px',
                      borderRadius: '50%',
                      background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 75%)',
                      pointerEvents: 'none'
                    }}
                  />

                  {isTransparentPng ? (
                    <img 
                      key={currentItem.name}
                      src={currentItem.image} 
                      alt={currentItem.name}
                      style={{
                        maxHeight: '220px',
                        maxWidth: '85%',
                        width: 'auto',
                        height: 'auto',
                        objectFit: 'contain',
                        position: 'relative',
                        zIndex: 2,
                        filter: 'drop-shadow(0 20px 28px rgba(0, 0, 0, 0.6)) drop-shadow(0 4px 10px rgba(184, 134, 59, 0.2))',
                        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        transform: hoveredItem ? 'scale(1.04) translateY(-4px)' : 'scale(1.0)'
                      }}
                    />
                  ) : (
                    <img 
                      key={currentItem.name}
                      src={currentItem.image} 
                      alt={currentItem.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '16px',
                        position: 'relative',
                        zIndex: 2,
                        border: '1px solid rgba(184, 134, 59, 0.2)',
                        boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
                        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        transform: hoveredItem ? 'scale(1.02)' : 'scale(1.0)'
                      }}
                    />
                  )}
                </div>

                {/* Spec & Ordering Panel */}
                <div 
                  style={{ 
                    padding: '26px 30px 30px',
                    borderTop: '1px solid rgba(184, 134, 59, 0.22)',
                    background: 'linear-gradient(to bottom, #413016 0%, #2e2210 100%)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span 
                      style={{ 
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 12px', 
                        borderRadius: 'var(--radius-pill)', 
                        backgroundColor: 'rgba(184, 134, 59, 0.18)', 
                        border: '1px solid rgba(184, 134, 59, 0.35)', 
                        color: '#e5c07b', 
                        fontSize: '11px', 
                        fontWeight: 700, 
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase'
                      }}
                    >
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#e5c07b' }} />
                      {categories[activeTab].name}
                    </span>

                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.45)', fontWeight: 500 }}>
                      Live Bar Selection
                    </span>
                  </div>

                  <h3 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px', color: '#ffffff' }}>
                    {currentItem.name}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#c5beaf', lineHeight: 1.5, maxWidth: '420px', minHeight: '42px', marginBottom: '20px' }}>
                    {currentItem.detail}
                  </p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <div>
                      <span style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginBottom: '2px' }}>
                        Standard Pour
                      </span>
                      <span style={{ fontSize: '24px', fontWeight: 800, color: '#e5c07b' }}>
                        {currentItem.price}
                      </span>
                    </div>
                    <button
                      onClick={() => setCustomizingItem(currentItem)}
                      className="btn-pill-primary"
                      style={{ padding: '12px 24px', fontSize: '14px', fontWeight: 700 }}
                    >
                      Customize & Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>

      </div>
    </section>
  );
}
