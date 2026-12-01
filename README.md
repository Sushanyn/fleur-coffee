# Fleur — Specialty Coffee

A complete website for the specialty coffee shop **Fleur**, styled in an **Apple.com product-page aesthetic** (huge bold typography, clamp-driven headlines, tight tracking, generous whitespace, pinned scroll storytelling, and floating ingredient parallax).

---

## 🚀 Quick Start

Run the following commands in this directory:

```bash
# 1. Install dependencies
npm install

# 2. Launch the local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎨 Art Direction & Design System

- **Colors**: Defined in `src/styles/globals.css` using the warm coffee palette (Foam `#fff7e8`, Crema `#cfab71`, Roast `#7f5e35`, Espresso `#713105`, Noir `#18120c`). Accent colors are applied sparingly.
- **Typography**: System Apple typography stack + `Inter Tight` from Google Fonts. Headlines scale with `clamp()`.
- **Motion & Interactions**: GSAP 3 + ScrollTrigger + Lenis smooth scroll.
  - Hero mask reveal on load.
  - Pinned scrub storytelling for featured drinks.
  - Floating ingredients with idle sine-wave loop and mouse-aware parallax.
  - Word-by-word reading highlight on the dark philosophy section.
  - Real-time "Open Now" / "Closed" schedule logic.
  - Full respect for `prefers-reduced-motion`.

---

## 🖋️ Replacing the Iris Logo

Your custom iris logo mark has a dedicated slot in:
1. Top Navigation (`src/components/Nav.tsx`)
2. Hero Section (`src/components/Hero.tsx`)
3. Footer (`src/components/Footer.tsx`)

Simply overwrite the file at:
```
public/assets/logo-iris.svg
```
with your final SVG vector illustration. The UI will automatically pick it up with clean alignment and sizing.

---

## 📸 Product Photography & AI Image Prompts

All drinks and food are architected with **transparent PNG/WebP cutouts** and individual floating ingredient layers. 

When generating or shooting your photography, keep this consistent setup:
- **Lighting**: Soft natural northern window light from a 45-degree angle.
- **Surface**: Light natural oak wooden table against a warm off-white lime-wash wall.
- **Lens & Angle**: 50mm / 85mm prime lens, shallow depth of field (f/2.0), 3/4 hero angle.
- **Output**: Transparent background cutout (alpha channel PNG or WebP).

### Exact Midjourney / Flux Prompts:

#### 1. Raspberry Raf (Main Glass)
> `commercial studio product photography of a modern fluted tumbler glass filled with raspberry raf coffee, layered with pink cream foam on top and rich espresso at the bottom, soft natural morning window lighting, studio rim lighting, isolated on transparent white background, 8k resolution, ultra-clean --v 6.1`
> Save as: `/public/assets/products/raspberry-raf-glass.png`

#### 2. Floating Raspberries & Cream Droplets
> `fresh wild Scottish raspberries flying in mid-air, frozen high-speed liquid nitrogen splash of velvety pink cream, droplets suspended in air, shallow depth of field, isolated on clean transparent background, photorealistic --v 6.1`
> Save as: `/public/assets/products/raspberry-1.png`, `/public/assets/products/raspberry-2.png`, `/public/assets/products/cream-splash.png`

#### 3. Ceremonial Cloud Matcha Latte
> `minimalist glass tumbler with iced layered ceremonial Japanese matcha latte, vibrant emerald green matcha foam top layer, creamy oat milk bottom, soft natural light, commercial beverage photography, isolated on transparent background --v 6.1`
> Save as: `/public/assets/products/matcha-latte-glass.png`, `/public/assets/products/matcha-leaf.png`, `/public/assets/products/bamboo-whisk.png`

#### 4. Velvet Cappuccino
> `designer handmade beige ceramic cup filled with a velvety cappuccino, glossy microfoam with delicate rosetta latte art, sitting on ceramic saucer, soft window light, isolated on transparent background --v 6.1`
> Save as: `/public/assets/products/cappuccino-cup.png`, `/public/assets/products/coffee-bean-1.png`, `/public/assets/products/coffee-bean-2.png`

#### 5. Honeycomb Croissant
> `golden brown French artisan croissant with flaky honeycomb layers and crispy crust, butter crumbs scattering, soft daylight, studio food photography, isolated on transparent background --v 6.1`
> Save as: `/public/assets/products/croissant.png`

---

## 📝 Editing Content

All copy, menu items, pricing, hours, and addresses live in a single centralized configuration file:
```
src/data/content.ts
```
Edit this file to immediately update the site.
