# Fleur Coffee Atelier — React Native / Expo Mobile App

Welcome to the **Fleur Coffee Atelier** mobile application (`app/`), a native React Native + Expo conversion of the Fleur web boutique.

---

## ☕ Overview & Highlights

- **Aesthetic & Brand Palette**:
  - Dark Roasted Espresso (`#413016`, `#2a1e0d`)
  - Warm Milk Cream (`#faf9f6`, `#f4efe6`)
  - Champagne Gold Accents (`#b8863b`, `#ffd15c`, `#e5a93c`)
- **Key Modules**:
  1. **Explore / Home (`HomeScreen.tsx`)**:
     - Auto-rotating Signature Hero drink carousel (Raspberry Raf, Iced Pistachio Latte, etc.).
     - Featured Craft Profile with interactive Size Selector & price recalculation.
     - Student / ISIC 25% discount banner with animated mascot illustration.
     - *At The Bar* craft triptych showing extraction specs, origins, and botanical craft.
  2. **Menu Atelier (`MenuScreen.tsx`)**:
     - Category pills (`Signatures`, `Espresso Craft`, `Filter & Cold`, `Botanicals`, `Pastries`).
     - Drink & pastry cards with pricing, descriptions, and `+ Customize & Add`.
  3. **Loyalty Program (`LoyaltyScreen.tsx`)**:
     - Interactive 8-stamp card ("Every 8th coffee is free" / *100% Free on Fleur*).
     - Test toggle to simulate stamp collection & unlock the reward banner.
     - 3-step numbered guide (`01`, `02`, `03`) inspired by atelier loyalty perks.
     - Barista Fleurie mascot speech bubble card.
  4. **Bag & Checkout (`CartScreen.tsx`)**:
     - Full order summary with custom options (milk type, ice level, sweetness, size).
     - Quantity steppers and item deletion.
     - **100% Pre-payment Protection** toggle (Apple Pay, Credit Card, Atelier House Credit).
     - **Tax $0.00 (Zero Tax)** preserved in full.
     - Interactive checkout modal with instant dual-tab receipt (Customer Receipt + Live Barista Counter Alert).
  5. **Visit / Atelier Hours (`VisitScreen.tsx`)**:
     - Live **Open Now / Closed** calculation based on New York local time.
     - Complete weekly hours table.
     - Quick actions for Apple Maps / Google Maps directions, phone call, and Instagram.

---

## 🚀 How to Run the App

### Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 1. Start Expo Dev Server
```bash
cd app
npm start
```

### 2. Run on Devices / Emulators
- **iOS Simulator**: Press `i` in the terminal (or `npm run ios`)
- **Android Emulator**: Press `a` in the terminal (or `npm run android`)
- **Physical Phone (iOS or Android)**:
  1. Install the free **Expo Go** app from the App Store or Google Play.
  2. Scan the QR code displayed in the terminal.

---

## 📁 Project Structure

```
app/
├── App.tsx                    # Main app container & tab orchestrator
├── app.json                   # Expo configuration & metadata
├── package.json               # Dependencies & scripts
├── assets/
│   └── fleur/                 # Migrated logos, mascots, drinks, and craft photos
└── src/
    ├── theme/
    │   └── colors.ts          # Brand palette constants
    ├── data/
    │   ├── assetMap.ts        # Type-safe image asset registry
    │   └── content.ts         # Menu items, hero drinks, and editorial copy
    ├── context/
    │   └── CartContext.tsx    # State management for cart, customization & orders
    ├── components/
    │   ├── AppHeader.tsx      # Top bar with location & animated bag button
    │   ├── BottomTabBar.tsx   # 5-tab navigation bar
    │   ├── ItemCustomizerModal.tsx # Bottom sheet for drink customization
    │   └── OrderSuccessModal.tsx   # Receipt & barista ticket modal
    └── screens/
        ├── HomeScreen.tsx     # Hero carousel, featured craft, perk banner
        ├── MenuScreen.tsx     # Categories & product catalog
        ├── LoyaltyScreen.tsx  # 8-stamp loyalty card & guides
        ├── CartScreen.tsx     # Bag, zero-tax calculation & checkout
        └── VisitScreen.tsx    # Live hours, map & flagship details
```
