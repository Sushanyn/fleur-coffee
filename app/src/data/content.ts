export interface MenuItem {
  id: string;
  name: string;
  detail: string;
  price: number;
  priceFormatted: string;
  imageKey: string;
  category: string;
  popular?: boolean;
}

export interface HeroDrink {
  id: string;
  name: string;
  badge: string;
  price: string;
  tagline: string;
  imageKey: string;
  accent: string;
  botanicals: {
    leftKey: string;
    rightKey: string;
    accentKey: string;
  };
}

export interface FeaturedSliderDrink {
  id: string;
  category: string;
  name: string;
  subtitle: string;
  basePrice: number;
  sizes: { label: string; extra: number }[];
  imageKey: string;
  botanicalKey: string;
}

export const AppContent = {
  brand: {
    name: "FLEUR",
    tagline: "Coffee, slowly.",
    counter: "Flagship Atelier",
    location: "482 Bergen St, Brooklyn, NY",
  },

  heroDrinks: [
    {
      id: "raspberry-raf",
      name: "Raspberry Raf",
      badge: "SIGNATURE BOTANICAL",
      price: "$6.80",
      tagline: "Wild forest berry meets steamed double-cream.",
      imageKey: "raspberryRaf",
      accent: "#b84257",
      botanicals: {
        leftKey: "raspberry1",
        rightKey: "raspberry2",
        accentKey: "vanillaOrchid",
      },
    },
    {
      id: "pistachio-latte",
      name: "Iced Pistachio Latte",
      badge: "ATELIER SPECIALTY",
      price: "$7.20",
      tagline: "Antep pistachio cream with cold brew espresso.",
      imageKey: "icedPistachioLatte",
      accent: "#6c8c58",
      botanicals: {
        leftKey: "pistachioNut",
        rightKey: "pistachioNut",
        accentKey: "vanillaOrchid",
      },
    },
    {
      id: "french-rose-latte",
      name: "Iced French Rose Latte",
      badge: "GRASSE INFUSION",
      price: "$7.20",
      tagline: "Grasse rose petal infusion with silky whole milk.",
      imageKey: "icedRoseLatte",
      accent: "#b5697d",
      botanicals: {
        leftKey: "frenchRoseBud",
        rightKey: "frenchRoseBud",
        accentKey: "vanillaOrchid",
      },
    },
    {
      id: "lavender-honey-latte",
      name: "Iced Lavender Honey",
      badge: "PROVENCE BOTANICAL",
      price: "$7.30",
      tagline: "Slow-steeped lavender flowers folded with raw honey.",
      imageKey: "icedLavenderLatte",
      accent: "#7e6b9c",
      botanicals: {
        leftKey: "lavenderFlower",
        rightKey: "lavenderFlower",
        accentKey: "vanillaOrchid",
      },
    },
  ] as HeroDrink[],

  studentPerk: {
    badge: "ISIC STUDENT PERK",
    discount: "25% OFF",
    title: "Show your ISIC\n& get 25% OFF",
    description: "Just show your valid ISIC card at the counter and enjoy 25% off every handcrafted drink and fresh pastry.",
    perks: [
      "25% off your entire order",
      "Valid with physical or digital ISIC card",
      "Fast Wi-Fi & quiet study tables",
    ],
    speech: "Show your ISIC card! 🐝",
    speechSub: "25% off all day, every day",
    ctaText: "See the menu",
  },

  featuredSliderDrinks: [
    {
      id: "raspberry-raf-cup",
      category: "SIGNATURE PROFILE",
      name: "Raspberry Velvet Raf",
      subtitle: "Fluted faceted glass with layered wild raspberry puree, vanilla cream and rosetta art.",
      basePrice: 5.50,
      sizes: [
        { label: "300 ml", extra: 0 },
        { label: "400 ml", extra: 0.70 },
      ],
      imageKey: "raspberryRaf",
      botanicalKey: "raspberry1",
    },
    {
      id: "pistachio-latte-feature",
      category: "ATELIER SPECIALTY",
      name: "Iced Pistachio Latte",
      subtitle: "Ribbed crystal tumbler with Antep pistachio cream and cold-extracted espresso.",
      basePrice: 5.60,
      sizes: [
        { label: "350 ml", extra: 0 },
        { label: "450 ml", extra: 0.80 },
      ],
      imageKey: "icedPistachioLatte",
      botanicalKey: "pistachioNut",
    },
    {
      id: "lavender-latte-feature",
      category: "PROVENCE BOTANICAL",
      name: "Iced Lavender Latte",
      subtitle: "Slow-steeped Provence lavender buds and raw wildflower honey folded into chilled farm milk.",
      basePrice: 5.40,
      sizes: [
        { label: "350 ml", extra: 0 },
        { label: "450 ml", extra: 0.70 },
      ],
      imageKey: "icedLavenderLatte",
      botanicalKey: "lavenderFlower",
    },
    {
      id: "rose-latte-feature",
      category: "GRASSE INFUSION",
      name: "Iced French Rose Latte",
      subtitle: "Fragrant Grasse rose petal essence micro-foamed with chilled farm milk and cold espresso.",
      basePrice: 5.60,
      sizes: [
        { label: "350 ml", extra: 0 },
        { label: "450 ml", extra: 0.80 },
      ],
      imageKey: "icedRoseLatte",
      botanicalKey: "frenchRoseBud",
    },
  ] as FeaturedSliderDrink[],

  loyaltyRef: {
    header: "LOYALTY PROGRAM",
    headline: "EVERY 8TH COFFEE IS CREDITED\n100% FREE ON FLEUR",
    stickerCenter: "8th",
    stickerSub: "FREE",
    stickerText: "✦ FLEUR LOYALTY ✦ 8TH COFFEE FREE ✦",
    steps: [
      {
        num: "01",
        text: "Order your favorite cup in our atelier or pre-order online",
      },
      {
        num: "02",
        text: "Name the last 4 digits of your phone number at checkout",
      },
      {
        num: "03",
        text: "Every 8th coffee is automatically 100% on the house",
      },
    ],
    ctaText: "See the menu",
    subtext: "✓ No plastic card required • Automatic tracking",
  },

  menuCategories: [
    "Signatures",
    "Espresso Craft",
    "Filter & Cold",
    "Botanicals",
    "Pastries",
  ],

  menuItems: [
    {
      id: "raspberry-raf-cup",
      name: "Raspberry Velvet Raf",
      detail: "Double extraction steamed with vanilla sweet cream and wild mountain raspberry.",
      price: 5.50,
      priceFormatted: "$5.50",
      imageKey: "raspberryRaf",
      category: "Signatures",
      popular: true,
    },
    {
      id: "pistachio-latte-feature",
      name: "Iced Pistachio Latte",
      detail: "Roasted Bronte pistachio cream shaken over double espresso and cold milk.",
      price: 5.60,
      priceFormatted: "$5.60",
      imageKey: "icedPistachioLatte",
      category: "Signatures",
      popular: true,
    },
    {
      id: "rose-latte-feature",
      name: "Iced French Rose Latte",
      detail: "Steam-distilled Grasse rose petals with silky milk and Ethiopian espresso.",
      price: 5.60,
      priceFormatted: "$5.60",
      imageKey: "icedRoseLatte",
      category: "Signatures",
    },
    {
      id: "lavender-latte-feature",
      name: "Iced Lavender Honey",
      detail: "Provence lavender infusion with raw Hudson Valley honey and espresso.",
      price: 5.40,
      priceFormatted: "$5.40",
      imageKey: "icedLavenderLatte",
      category: "Signatures",
    },
    {
      id: "matcha-cloud",
      name: "Kyoto Matcha Cloud",
      detail: "Ceremonial Uji matcha over sweet vanilla cloud cream and farm milk.",
      price: 5.80,
      priceFormatted: "$5.80",
      imageKey: "matchaCloud",
      category: "Botanicals",
      popular: true,
    },
    {
      id: "velvet-flat-white",
      name: "Velvet Flat White",
      detail: "Double ristretto with microfoam poured in textured faceted crystal.",
      price: 4.80,
      priceFormatted: "$4.80",
      imageKey: "flatWhiteFaceted",
      category: "Espresso Craft",
      popular: true,
    },
    {
      id: "single-espresso",
      name: "Single-Origin Espresso",
      detail: "Dialed 9.2 bar extraction with notes of dried apricot and dark cocoa.",
      price: 3.80,
      priceFormatted: "$3.80",
      imageKey: "espressoShot",
      category: "Espresso Craft",
    },
    {
      id: "chemex-pour",
      name: "Chemex Slow Pour",
      detail: "Single origin washed Geisha brewed manually with 94.2°C RO water.",
      price: 6.20,
      priceFormatted: "$6.20",
      imageKey: "chemexPour",
      category: "Filter & Cold",
    },
    {
      id: "kyoto-drip",
      name: "Kyoto Slow Cold Drip",
      detail: "14-hour single-drop tower extraction yielding liqueur-like sweetness.",
      price: 6.50,
      priceFormatted: "$6.50",
      imageKey: "kyotoColdDrip",
      category: "Filter & Cold",
    },
    {
      id: "scandi-filter",
      name: "Nordic Batch Filter",
      detail: "Light roasted Ethiopian heirloom with high floral acidity and jasmine tea notes.",
      price: 4.20,
      priceFormatted: "$4.20",
      imageKey: "scandiFilter",
      category: "Filter & Cold",
    },
    {
      id: "croissant",
      name: "Artisan Butter Croissant",
      detail: "AOP Charentes-Poitou French butter, 72 laminated layers, baked every morning.",
      price: 4.50,
      priceFormatted: "$4.50",
      imageKey: "croissant",
      category: "Pastries",
      popular: true,
    },
    {
      id: "pistachio-baklava",
      name: "Antep Pistachio Baklava",
      detail: "Hand-rolled filo sheets packed with wild green Antep pistachios & citrus honey.",
      price: 5.20,
      priceFormatted: "$5.20",
      imageKey: "baklavaPistachio",
      category: "Pastries",
    },
    {
      id: "pastel-nata",
      name: "Lisbon Pastel de Nata",
      detail: "Caramelized custard tart in blistered puff pastry with Ceylon cinnamon.",
      price: 4.20,
      priceFormatted: "$4.20",
      imageKey: "pastelDeNata",
      category: "Pastries",
    },
  ] as MenuItem[],

  visit: {
    address: "482 Bergen St",
    city: "Brooklyn, NY 11217",
    subline: "Slow-roasted beans, dialed water chemistry, and micro-foamed milk.",
    hours: [
      { days: "Monday – Friday", time: "7:00 AM – 6:00 PM", openHour: 7, closeHour: 18 },
      { days: "Saturday – Sunday", time: "8:00 AM – 7:00 PM", openHour: 8, closeHour: 19 },
    ],
  },
};
