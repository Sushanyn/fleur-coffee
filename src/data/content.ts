export interface EditorialShot {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  aspect?: string;
  specs?: string[];
}

export interface Product {
  id: string;
  name: string;
  price: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  ingredients: {
    name: string;
    image: string;
    blur?: boolean;
    initialOffset: { x: number; y: number; rotate: number; scale: number; speed: number };
  }[];
}

export interface MenuItem {
  name: string;
  detail: string;
  price: string;
  image: string;
}

export interface TechnologyItem {
  id: string;
  badge: string;
  title: string;
  shiningMetric: string;
  highlights: string[];
  icon: string;
  specs: string[];
}

export interface StudentPerkData {
  badge: string;
  discount: string;
  title: string;
  description: string;
  mascotImage: string;
  mascotAlt: string;
  perks: string[];
  ctaText: string;
  note: string;
}

export interface LoyaltyProgramData {
  badge: string;
  tagline: string;
  title: string;
  highlight: string;
  description: string;
  perks: string[];
  ctaPrimary: string;
  ctaSecondary?: string;
  stampCard: {
    title: string;
    subtitle: string;
    totalStamps: number;
    initialActiveStamps: number;
    rewardText: string;
  };
  mascotImage: string;
  mascotAlt: string;
  mascotSpeech: string;
  mascotSubtext: string;
}

export interface PrecisionTechData {
  eyebrow: string;
  headline: string;
  subheadline?: string;
  technologies: TechnologyItem[];
  studentPerk: StudentPerkData;
}

export interface HeroDrinkItem {
  id: string;
  name: string;
  badge: string;
  price: string;
  tagline: string;
  description: string;
  accent: string;
  image: string;
  botanicals: {
    left: {
      name: string;
      image: string;
      alt: string;
      size: string;
      style?: Record<string, string>;
    };
    right: {
      name: string;
      image: string;
      alt: string;
      size: string;
      style?: Record<string, string>;
    };
    accent: {
      name: string;
      image: string;
      alt: string;
      size: string;
    };
  };
}

export interface ContentData {
  brand: {
    name: string;
    tagline: string;
    logoSlot: string;
  };
  hero: {
    title: string;
    tagline: string;
    subline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    overlayDrink: Product;
    drinks: HeroDrinkItem[];
  };
  precisionTech: PrecisionTechData;
  loyaltyProgram: LoyaltyProgramData;
  editorialGallery: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    shots: EditorialShot[];
  };
  featuredDrinks: Product[];
  menu: {
    categories: {
      name: string;
      items: MenuItem[];
    }[];
  };
  story: {
    darkTag: string;
    headline: string;
    words: string[];
    statNumber: string;
    statLabel: string;
    statNumber2: string;
    statLabel2: string;
  };
  visit: {
    headline: string;
    subline: string;
    address: string;
    city: string;
    phone: string;
    instagram: string;
    hours: { days: string; time: string; openHour: number; closeHour: number }[];
  };
}

export const content: ContentData = {
  brand: {
    name: "Fleur",
    tagline: "Coffee, slowly.",
    logoSlot: "/assets/logo-iris.svg"
  },
  hero: {
    title: "Fleur",
    tagline: "Coffee, slowly.",
    subline: "Slow-roasted beans, dialed water chemistry, and micro-foamed farm milk. An obsessive craft, poured without pretense.",
    ctaPrimary: "See the menu",
    ctaSecondary: "Discover the roast",
    overlayDrink: {
      id: "raspberry-raf",
      name: "Raspberry Raf",
      price: "$6.80",
      tagline: "Wild forest berry meets steamed double-cream.",
      description: "Our signature double-shot espresso micro-steamed with rich vanilla cream and wild raspberry reduction.",
      image: "/assets/products/raspberry-raf-glass.png",
      accent: "#b84257",
      ingredients: [
        {
          name: "Fresh Raspberry 1",
          image: "/assets/products/raspberry-1.png",
          initialOffset: { x: -140, y: -110, rotate: -25, scale: 0.95, speed: 0.8 }
        },
        {
          name: "Fresh Raspberry 2",
          image: "/assets/products/raspberry-2.png",
          initialOffset: { x: 160, y: -70, rotate: 35, scale: 0.85, speed: 1.2 }
        },
        {
          name: "Vanilla Orchid",
          image: "/assets/products/vanilla_orchid.png",
          initialOffset: { x: 150, y: 120, rotate: 14, scale: 1.0, speed: 0.8 }
        }
      ]
    },
    drinks: [
      {
        id: "raspberry-raf",
        name: "Raspberry Raf",
        badge: "SIGNATURE BOTANICAL",
        price: "$6.80",
        tagline: "Wild forest berry meets steamed double-cream.",
        description: "Signature double-shot espresso micro-steamed with rich vanilla cream and wild raspberry reduction.",
        accent: "#b84257",
        image: "/assets/products/raspberry-raf-glass.png",
        botanicals: {
          left: {
            name: "Fresh Raspberry",
            image: "/assets/products/raspberry-1.png",
            alt: "Fresh Wild Raspberry",
            size: "84px"
          },
          right: {
            name: "Fresh Raspberry 2",
            image: "/assets/products/raspberry-2.png",
            alt: "Ripe Forest Raspberry",
            size: "78px"
          },
          accent: {
            name: "Vanilla Orchid",
            image: "/assets/products/vanilla_orchid.png",
            alt: "Madagascar Vanilla Orchid",
            size: "115px"
          }
        }
      },
      {
        id: "pistachio-latte",
        name: "Iced Pistachio Latte",
        badge: "ATELIER SPECIALTY",
        price: "$7.20",
        tagline: "Antep pistachio cream with cold brew espresso.",
        description: "Cold-pressed pistachio cream layered over chilled espresso, finished with crushed green Antep pistachios.",
        accent: "#6c8c58",
        image: "/assets/products/iced-pistachio-latte.png",
        botanicals: {
          left: {
            name: "Antep Pistachio",
            image: "/assets/products/pistachio-nut.png",
            alt: "Antep Pistachio Nut",
            size: "84px"
          },
          right: {
            name: "Roasted Pistachio",
            image: "/assets/products/pistachio-nut.png",
            alt: "Cracked Pistachio Nut",
            size: "76px",
            style: { transform: "rotate(40deg) scaleX(-1)" }
          },
          accent: {
            name: "Vanilla Orchid",
            image: "/assets/products/vanilla_orchid.png",
            alt: "Madagascar Vanilla Orchid",
            size: "115px"
          }
        }
      },
      {
        id: "lavender-latte",
        name: "Iced Lavender Latte",
        badge: "PROVENCE BOTANICAL",
        price: "$7.00",
        tagline: "Wild Provence lavender blossom & wildflower honey.",
        description: "Slow-steeped Provence lavender buds and raw wildflower honey folded into chilled farm milk and espresso.",
        accent: "#826fa3",
        image: "/assets/products/iced-lavender-latte.png",
        botanicals: {
          left: {
            name: "Wild Lavender",
            image: "/assets/products/lavender-flower.png",
            alt: "Provence Lavender Sprig",
            size: "82px"
          },
          right: {
            name: "Lavender Bud",
            image: "/assets/products/lavender-flower.png",
            alt: "Fresh Lavender Bud",
            size: "76px",
            style: { transform: "rotate(30deg) scaleX(-1)" }
          },
          accent: {
            name: "Vanilla Orchid",
            image: "/assets/products/vanilla_orchid.png",
            alt: "Madagascar Vanilla Orchid",
            size: "115px"
          }
        }
      },
      {
        id: "french-rose-latte",
        name: "Iced French Rose Latte",
        badge: "GRASSE INFUSION",
        price: "$7.20",
        tagline: "Grasse rose petal infusion with silky whole milk.",
        description: "Fragrant Grasse rose petal essence micro-foamed with chilled farm milk and single-origin cold espresso.",
        accent: "#b5697d",
        image: "/assets/products/iced-rose-latte.png",
        botanicals: {
          left: {
            name: "French Rose Bud",
            image: "/assets/products/french-rose-bud.png",
            alt: "Dried French Rose Bud",
            size: "86px"
          },
          right: {
            name: "Grasse Rose Petal",
            image: "/assets/products/french-rose-bud.png",
            alt: "Grasse Rose Bud",
            size: "78px",
            style: { transform: "rotate(-25deg) scaleX(-1)" }
          },
          accent: {
            name: "Vanilla Orchid",
            image: "/assets/products/vanilla_orchid.png",
            alt: "Madagascar Vanilla Orchid",
            size: "115px"
          }
        }
      }
    ]
  },
  precisionTech: {
    eyebrow: "PRECISION & EXTRACTION SCIENCE",
    headline: "Engineered Brewing. Dialed to the Micro-Gram.",
    technologies: [
      {
        id: "water-chemistry",
        badge: "CHEMISTRY",
        title: "Triple-Stage RO Water",
        shiningMetric: "125 PPM • 94.2°C",
        highlights: [
          "💧 Triple-stage reverse osmosis",
          "🧪 Dialed magnesium & calcium balance",
          "✨ Bright floral notes, zero chalkiness"
        ],
        icon: "💧",
        specs: ["Triple-Stage RO", "125 PPM Balanced", "94.2°C PID Thermal Lock"]
      },
      {
        id: "burr-milling",
        badge: "GEOMETRY",
        title: "Titanium Particle Milling",
        shiningMetric: "80mm Titanium Burrs",
        highlights: [
          "⚙️ Blind titanium flat burrs",
          "🎯 Unimodal grind, <0.1g retention",
          "⚡ Zero micro-fines, zero bitterness"
        ],
        icon: "⚙️",
        specs: ["<0.1g Retention", "Acoustically Dampened", "Zero Astringent Fines"]
      },
      {
        id: "pressure-profiling",
        badge: "PRESSURE",
        title: "Saturated Rotary Extraction",
        shiningMetric: "9.2 Bar • ±0.1°C PID",
        highlights: [
          "⏱️ 27s golden extraction yield",
          "🌡️ Dual-boiler PID thermal stability",
          "🍯 Intact tiger-striped crema"
        ],
        icon: "📊",
        specs: ["±0.1°C PID Stability", "Rotary Vane Smooth Ramp", "27-Second Golden Extraction"]
      }
    ],
    studentPerk: {
      badge: "ISIC STUDENT PERK",
      discount: "25% OFF",
      title: "25% Student Discount with ISIC",
      description: "Just show your valid ISIC card at the counter and enjoy 25% off every handcrafted drink and fresh pastry.",
      mascotImage: "/assets/mascot/mascot-laptop.png",
      mascotAlt: "Fleurie on laptop typing with coffee",
      perks: [
        "25% off your entire order",
        "Valid with physical or digital ISIC card",
        "Fast Wi-Fi & quiet study tables"
      ],
      ctaText: "See the menu",
      note: "Valid 7 days a week for all ISIC cardholders."
    }
  },
  loyaltyProgram: {
    badge: "FLEUR ATELIER LOYALTY",
    tagline: "SLOW REWARD",
    title: "SIP SLOWLY. EVERY 8TH COFFEE IS",
    highlight: "100% FREE",
    description: "No plastic cards to lose, no expired points. Every slow-roasted espresso, pour-over, or signature botanical latte you enjoy in our atelier or order online automatically earns an artisan stamp. Your 8th cup is always on the house.",
    perks: [
      "7 Stamps Collected = 8th Drink 100% Complimentary",
      "Zero Plastic — Linked automatically to your phone or email",
      "Valid for any drink on the menu (including Signatures)",
      "Surprise birthday treat & exclusive seasonal cupping invites"
    ],
    ctaPrimary: "Start Collecting Stamps",
    ctaSecondary: "View Drink Menu",
    stampCard: {
      title: "ATELIER COFFEE PASS",
      subtitle: "Collect 7 stamps · 8th is our treat",
      totalStamps: 8,
      initialActiveStamps: 5,
      rewardText: "🎁 8th FREE!"
    },
    mascotImage: "/assets/mascot/mascot-barista.png",
    mascotAlt: "Fleurie the Barista",
    mascotSpeech: "Collect 7 stamps — the 8th is on Fleur! ☕✨",
    mascotSubtext: "Tap stamps to preview your progress"
  },
  editorialGallery: {
    eyebrow: "AT THE BAR",
    headline: "Engineered down to the droplet.",
    subheadline: "No decorative fluff. Calibrated steam pressure, dialed water chemistry, and microfoam folded strictly to 62°C.",
    shots: [
      {
        id: "crema-extraction",
        title: "Tiger Crema Extraction",
        subtitle: "18g dry dose dialed to 36g liquid yield in 27 seconds for deep caramel sweetness and zero astringency.",
        badge: "EXTRACTION // 9.2 BAR",
        image: "/assets/editorial/espresso-crema-pull.jpg",
        aspect: "portrait",
        specs: ["9.2 Bar Pressure", "27s Pull", "94.2°C Calibration"]
      },
      {
        id: "chemex-craft",
        title: "Chemex Clarification",
        subtitle: "Triple-layer bonded paper filtration isolating bright stone fruit, bergamot, and sweet jasmine florals.",
        badge: "SLOW BREW // 94°C",
        image: "/assets/editorial/chemex-slow-brew.jpg",
        aspect: "landscape",
        specs: ["Bonded Filter", "4:00 Min Pour", "Guji Single-Origin"]
      },
      {
        id: "rosetta-pour",
        title: "Velvet Rosetta Pour",
        subtitle: "Fresh organic farm milk steamed strictly to 62°C sweet fold, poured with dialed surface tension for lasting silk microfoam.",
        badge: "PRECISION // 62°C",
        image: "/assets/editorial/cup-rosetta-macro.jpg",
        aspect: "portrait",
        specs: ["62°C Silk Fold", "Gloss Microfoam", "Zero Sugar Added"]
      }
    ]
  },
  featuredDrinks: [],
  menu: {
    categories: [
      {
        name: "Espresso & Black",
        items: [
          { name: "Espresso", detail: "Ethiopia Guji, natural process. Intact golden tiger-striped crema.", price: "$3.80", image: "/assets/products/espresso-cup-saucer.png?v=cup_saucer_v1" },
          { name: "Cortado", detail: "1:1 ratio. Double shot with equal parts dense microfoam.", price: "$4.90", image: "/assets/products/cappuccino-rosetta-cup.png?v=clean_glass_v2" },
          { name: "Flat White", detail: "Velvety micro-textured milk over double ristretto.", price: "$5.40", image: "/assets/products/flat-white-faceted-glass.png?v=clean_glass_v4" },
          { name: "Long Black / Americano", detail: "Hot spring water topped with unbroken double crema.", price: "$4.50", image: "/assets/products/single-espresso-glass.png?v=clean_glass_v2" }
        ]
      },
      {
        name: "Signatures & Milk",
        items: [
          { name: "Raspberry Raf", detail: "Double espresso steamed with vanilla cream and wild raspberry.", price: "$6.80", image: "/assets/products/raspberry-raf-glass.png" },
          { name: "Iced Pistachio Latte", detail: "Chilled Antep pistachio cold cream with slow-extracted espresso over crystal ice.", price: "$7.20", image: "/assets/products/iced-pistachio-latte.png" },
          { name: "Iced Lavender Latte", detail: "Wild Provence lavender buds & raw wildflower honey folded into chilled farm milk and espresso.", price: "$7.00", image: "/assets/products/iced-lavender-latte.png" },
          { name: "Iced French Rose Latte", detail: "Grasse rose petal infusion micro-foamed with cold milk and single-origin espresso.", price: "$7.20", image: "/assets/products/iced-rose-latte.png" },
          { name: "Ceremonial Cloud Matcha", detail: "Kyoto first harvest layered with cold dense milk foam.", price: "$7.20", image: "/assets/products/matcha-cloud-drink.png?v=clean_cloud_v2" },
          { name: "Cardamom & Spiced Raf", detail: "Square tumbler with ground rosemary & Madagascar vanilla.", price: "$6.50", image: "/assets/products/square-spiced-raf.png?v=clean_rim_v2" },
          { name: "Velvet Latte", detail: "62°C sweet milk folded carefully in textured faceted glass.", price: "$5.75", image: "/assets/products/cappuccino-rosetta-cup.png?v=clean_glass_v2" }
        ]
      },
      {
        name: "Cold Drinks",
        items: [
          { name: "Caramel Mocha Frappé", detail: "Double espresso blended with organic milk, dark cocoa & golden caramel over ice, topped with fresh whipped cream.", price: "$6.40", image: "/assets/products/caramel-frappe-ice.png?v=frappe_ice_v1" },
          { name: "Iced Pistachio Latte", detail: "Chilled Antep pistachio cold cream with slow-extracted espresso over crystal ice.", price: "$7.20", image: "/assets/products/iced-pistachio-latte.png" },
          { name: "Iced Lavender Latte", detail: "Wild Provence lavender buds & raw wildflower honey folded into chilled farm milk and espresso.", price: "$7.00", image: "/assets/products/iced-lavender-latte.png" },
          { name: "Iced French Rose Latte", detail: "Grasse rose petal infusion micro-foamed with cold milk and single-origin espresso.", price: "$7.20", image: "/assets/products/iced-rose-latte.png" },
          { name: "Ceremonial Cloud Matcha", detail: "Kyoto first harvest layered with cold dense milk foam over crystal ice.", price: "$7.20", image: "/assets/products/matcha-cloud-drink.png?v=clean_cloud_v2" }
        ]
      },
      {
        name: "Filter & Slow Brew",
        items: [
          { name: "Chemex Bonded Pour-Over", detail: "Single origin slow brew. Extreme aromatic clarity poured fresh.", price: "$6.50", image: "/assets/products/chemex-pour-over.png?v=glass_pour_clean_v3" },
          { name: "Single Origin Batch Brew", detail: "Rotating weekly harvest from smallholder farms in our signature Fleur cup.", price: "$4.20", image: "/assets/products/batch-brew-cup.png?v=clean_cup_v1" }
        ]
      },
      {
        name: "Sweets & Pastry",
        items: [
          { name: "Antep Pistachio Baklava", detail: "Golden 40-layer butter phyllo stuffed with wild Antep pistachios & orange blossom honey.", price: "$5.40", image: "/assets/products/baklava-pistachio.png?v=spotless_v2" },
          { name: "Pastel de Nata", detail: "Crispy caramelized puff pastry cup with creamy egg custard.", price: "$4.80", image: "/assets/products/pastel_de_nata.png" },
          { name: "Strawberry Cream Croissant", detail: "Flaky butter croissant filled with vanilla bean cream, ripe strawberries & glaze.", price: "$5.60", image: "/assets/products/croissant.png?v=strawberry_v3" }
        ]
      }
    ]
  },
  story: {
    darkTag: "PHILOSOPHY",
    headline: "Speed is the enemy of taste.",
    words: [
      "We", "built", "Fleur", "because", "we", "were", "tired", "of", "rushed",
      "coffee", "in", "paper", "cups.", "Every", "shot", "we", "pull", "is",
      "weighed", "to", "the", "tenth", "of", "a", "gram.", "Every", "milk",
      "pitcher", "is", "steamed", "to", "62°C", "precisely.", "We", "do",
      "not", "take", "shortcuts,", "because", "the", "slowest", "process",
      "yields", "the", "deepest", "clarity."
    ],
    statNumber: "94.2°",
    statLabel: "Optimal brew temperature calibration",
    statNumber2: "18g : 38g",
    statLabel2: "Strict golden extraction ratio"
  },
  visit: {
    headline: "Come sit with us.",
    subline: "Natural northern window light, quiet jazz, and the aroma of morning roasting.",
    address: "482 Bergen Street",
    city: "Brooklyn, NY 11217",
    phone: "+1 (718) 555-0194",
    instagram: "@fleurcoffee.bk",
    hours: [
      { days: "Monday – Friday", time: "7:00 AM – 5:00 PM", openHour: 7, closeHour: 17 },
      { days: "Saturday – Sunday", time: "8:00 AM – 6:00 PM", openHour: 8, closeHour: 18 }
    ]
  }
};
