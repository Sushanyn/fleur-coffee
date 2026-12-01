import { useState } from 'react';
import { useCart } from '../context/CartContext';

export interface SliderDrink {
  id: string;
  category: string;
  name: string;
  subtitle: string;
  description: string;
  basePrice: number;
  sizes: { label: string; extra: number }[];
  image: string;
  floatingElements: {
    image: string;
    alt: string;
    x: number;
    y: number;
    rotate: number;
    size: number;
  }[];
}

const sliderDrinks: SliderDrink[] = [
  {
    id: "raspberry-raf-cup",
    category: "SIGNATURE PROFILE",
    name: "Raspberry Velvet Raf",
    subtitle: "Fluted faceted glass with layered wild raspberry puree, vanilla cream and rosetta art.",
    description: "Double extraction steamed directly with whole cream and wild mountain berries, topped with delicate latte art.",
    basePrice: 5.50,
    sizes: [
      { label: "300 ml", extra: 0 },
      { label: "400 ml", extra: 0.70 }
    ],
    image: "/assets/products/raspberry-raf-glass.png",
    floatingElements: [
      { image: "/assets/products/raspberry-1.png", alt: "Raspberry Left", x: -160, y: -50, rotate: -20, size: 75 },
      { image: "/assets/products/raspberry-2.png", alt: "Raspberry Right", x: 140, y: -120, rotate: 25, size: 70 },
      { image: "/assets/products/vanilla_orchid.png", alt: "Vanilla Orchid", x: 140, y: 100, rotate: 15, size: 95 }
    ]
  },
  {
    id: "pistachio-latte-feature",
    category: "ATELIER SPECIALTY",
    name: "Iced Pistachio Latte",
    subtitle: "Ribbed crystal tumbler with Antep pistachio cream and cold-extracted espresso.",
    description: "Cold-pressed pistachio cream layered over chilled double espresso and ice, flanked by roasted Antep pistachios.",
    basePrice: 5.60,
    sizes: [
      { label: "350 ml", extra: 0 },
      { label: "450 ml", extra: 0.80 }
    ],
    image: "/assets/products/iced-pistachio-latte.png",
    floatingElements: [
      { image: "/assets/products/pistachio-nut.png", alt: "Antep Pistachio Nut", x: -150, y: -60, rotate: -15, size: 85 },
      { image: "/assets/products/pistachio-nut.png", alt: "Cracked Pistachio Nut", x: 140, y: -110, rotate: 30, size: 75 },
      { image: "/assets/products/vanilla_orchid.png", alt: "Vanilla Orchid", x: 140, y: 100, rotate: 15, size: 95 }
    ]
  },
  {
    id: "lavender-latte-feature",
    category: "PROVENCE BOTANICAL",
    name: "Iced Lavender Latte",
    subtitle: "Slow-steeped Provence lavender buds and raw wildflower honey folded into chilled farm milk.",
    description: "Wild Provence lavender blossom and wildflower honey layered over espresso and ice with vanilla orchid essence.",
    basePrice: 5.40,
    sizes: [
      { label: "350 ml", extra: 0 },
      { label: "450 ml", extra: 0.70 }
    ],
    image: "/assets/products/iced-lavender-latte.png",
    floatingElements: [
      { image: "/assets/products/lavender-flower.png", alt: "Wild Lavender", x: -150, y: -60, rotate: -20, size: 80 },
      { image: "/assets/products/lavender-flower.png", alt: "Provence Lavender", x: 140, y: -110, rotate: 25, size: 75 },
      { image: "/assets/products/vanilla_orchid.png", alt: "Vanilla Orchid", x: 140, y: 100, rotate: 15, size: 95 }
    ]
  },
  {
    id: "rose-latte-feature",
    category: "GRASSE INFUSION",
    name: "Iced French Rose Latte",
    subtitle: "Fragrant Grasse rose petal essence micro-foamed with chilled farm milk and cold espresso.",
    description: "Delicate organic rose petal infusion with silky farm milk, slow-poured espresso and dried French rosebuds.",
    basePrice: 5.60,
    sizes: [
      { label: "350 ml", extra: 0 },
      { label: "450 ml", extra: 0.80 }
    ],
    image: "/assets/products/iced-rose-latte.png",
    floatingElements: [
      { image: "/assets/products/french-rose-bud.png", alt: "French Rose Bud", x: -150, y: -60, rotate: -25, size: 85 },
      { image: "/assets/products/french-rose-bud.png", alt: "Grasse Rose Petal", x: 140, y: -110, rotate: 20, size: 75 },
      { image: "/assets/products/vanilla_orchid.png", alt: "Vanilla Orchid", x: 140, y: 100, rotate: 15, size: 95 }
    ]
  }
];

export default function FeaturedDrinks() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const { setCustomizingItem } = useCart();

  const current = sliderDrinks[currentIndex];
  const calculatedPrice = (current.basePrice + current.sizes[selectedSize].extra).toFixed(2);

  // Luxe Champagne Bronze / Warm Honey Gold Palette Token
  const GOLD_ACCENT = "#b8863b";
  const GOLD_ACCENT_HOVER = "#a37229";

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? sliderDrinks.length - 1 : prev - 1));
    setSelectedSize(0);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === sliderDrinks.length - 1 ? 0 : prev + 1));
    setSelectedSize(0);
  };

  return (
    <section id="featured" style={{ padding: '100px 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        
        {/* Section Title */}
        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '13px', fontWeight: 700, color: GOLD_ACCENT, marginBottom: '10px' }}>
              SPECIALTY SELECTION
            </p>
            <h2 className="headline-section" style={{ textTransform: 'uppercase', letterSpacing: '-0.02em', fontSize: 'clamp(36px, 5vw, 68px)', color: 'var(--color-text)' }}>
              FEATURED PROFILE
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {sliderDrinks.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrentIndex(i); setSelectedSize(0); }}
                style={{
                  width: currentIndex === i ? '28px' : '8px',
                  height: '8px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: currentIndex === i ? GOLD_ACCENT : 'rgba(184, 134, 59, 0.22)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* 94% Width Rounded Light Champagne Showcase Card */}
        <div className="featured-card">
          {/* Subtle Ambient Champagne Gold Lighting */}
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 50% 35%, #ffffff 0%, #faf8f5 55%, #f2eae0 100%)',
              pointerEvents: 'none'
            }}
          />

          {/* Dot indicator column on far right with Gold highlight (desktop only) */}
          <div 
            className="featured-dots-column"
            style={{
              position: 'absolute',
              right: '24px',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              zIndex: 10
            }}
          >
            {sliderDrinks.map((_, idx) => (
              <span
                key={idx}
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: currentIndex === idx ? GOLD_ACCENT : 'rgba(184, 134, 59, 0.25)',
                  boxShadow: currentIndex === idx ? `0 0 8px ${GOLD_ACCENT}` : 'none',
                  transition: 'background-color 0.25s ease'
                }}
              />
            ))}
          </div>

          <div className="featured-grid">
            {/* Left Column: Title & Subtitle */}
            <div style={{ maxWidth: '360px' }}>
              <span 
                style={{ 
                  display: 'inline-block',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: '#fbf5e8',
                  border: '1px solid rgba(184, 134, 59, 0.22)',
                  color: GOLD_ACCENT,
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  marginBottom: '12px'
                }}
              >
                {current.category}
              </span>
              <h3 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', margin: '8px 0 16px', lineHeight: 1.15, color: '#413016' }}>
                {current.name}
              </h3>
              <p style={{ fontSize: '15px', color: '#6e665f', lineHeight: 1.5 }}>
                {current.subtitle}
              </p>
            </div>

            {/* Center: Hero Product with Suspended Floating Elements */}
            <div className="featured-stage">
              {/* Soft Golden Aura behind glass */}
              <div 
                style={{
                  position: 'absolute',
                  width: '260px',
                  height: '260px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(184, 134, 59, 0.16) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
              />

              {/* Main Drink Glass */}
              <div 
                style={{
                  width: '270px',
                  height: '340px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 3,
                  transition: 'transform 0.4s ease',
                  filter: 'drop-shadow(0 20px 32px rgba(45, 30, 16, 0.16))'
                }}
              >
                <img 
                  src={current.image} 
                  alt={current.name} 
                  className="featured-drink-img"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>

              {/* Real Floating Elements */}
              {current.floatingElements.map((el, i) => (
                <div
                  key={i}
                  className="featured-floating-item"
                  style={{
                    position: 'absolute',
                    transform: `translate(${el.x}px, ${el.y}px) rotate(${el.rotate}deg)`,
                    width: `${el.size}px`,
                    height: `${el.size}px`,
                    zIndex: i % 2 === 0 ? 4 : 2,
                    pointerEvents: 'none',
                    filter: 'drop-shadow(0 14px 20px rgba(45, 30, 16, 0.14))',
                    transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    ['--fx' as any]: `${el.x}px`,
                    ['--fy' as any]: `${el.y}px`,
                    ['--frot' as any]: `${el.rotate}deg`
                  }}
                >
                  <img src={el.image} alt={el.alt} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              ))}
            </div>

            {/* Right Column: ml Size Pills, Description, Price & Champagne Gold Arrow Nav */}
            <div style={{ maxWidth: '360px', justifySelf: 'end' }}>
              <div className="featured-size-selector" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                {current.sizes.map((sz, i) => (
                  <button
                    key={sz.label}
                    onClick={() => setSelectedSize(i)}
                    style={{
                      padding: '9px 20px',
                      borderRadius: 'var(--radius-pill)',
                      border: selectedSize === i ? 'none' : '1px solid rgba(184, 134, 59, 0.25)',
                      backgroundColor: selectedSize === i ? GOLD_ACCENT : '#ffffff',
                      color: selectedSize === i ? '#ffffff' : '#413016',
                      boxShadow: selectedSize === i ? '0 4px 14px rgba(184, 134, 59, 0.32)' : 'none',
                      fontSize: '14px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>

              <p style={{ fontSize: '14px', color: '#6e665f', lineHeight: 1.5, marginBottom: '24px' }}>
                {current.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ fontSize: '32px', fontWeight: 800, color: '#413016', letterSpacing: '-0.02em' }}>
                    ${calculatedPrice}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCustomizingItem({
                      name: current.name,
                      detail: current.subtitle,
                      price: `$${calculatedPrice}`,
                      image: current.image
                    })}
                    className="btn-pill-primary"
                    style={{ padding: '10px 22px', fontSize: '13px', fontWeight: 700, boxShadow: '0 4px 16px rgba(184, 134, 59, 0.3)' }}
                  >
                    + Add to Bag
                  </button>
                </div>

                {/* Circular Champagne Gold Arrow Navigation Buttons */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    onClick={handlePrev}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: GOLD_ACCENT,
                      color: '#ffffff',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: '0 6px 16px rgba(184, 134, 59, 0.3)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => { 
                      e.currentTarget.style.transform = 'scale(1.08)'; 
                      e.currentTarget.style.backgroundColor = GOLD_ACCENT_HOVER;
                    }}
                    onMouseOut={(e) => { 
                      e.currentTarget.style.transform = 'scale(1.0)'; 
                      e.currentTarget.style.backgroundColor = GOLD_ACCENT;
                    }}
                    aria-label="Previous drink"
                  >
                    ←
                  </button>
                  <button
                    onClick={handleNext}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: GOLD_ACCENT,
                      color: '#ffffff',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: '0 6px 16px rgba(184, 134, 59, 0.3)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => { 
                      e.currentTarget.style.transform = 'scale(1.08)'; 
                      e.currentTarget.style.backgroundColor = GOLD_ACCENT_HOVER;
                    }}
                    onMouseOut={(e) => { 
                      e.currentTarget.style.transform = 'scale(1.0)'; 
                      e.currentTarget.style.backgroundColor = GOLD_ACCENT;
                    }}
                    aria-label="Next drink"
                  >
                    →
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
