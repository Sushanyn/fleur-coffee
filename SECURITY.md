# Security Policy

## Scope & Architecture

Fleur Coffee Atelier consists of two frontends in this repository:

- **Web Application** (`/src`, `index.html`, `vite.config.ts`) — React + TypeScript + Vite
- **Mobile Application** (`/app`) — React Native + Expo SDK 58 + TypeScript

## Implemented Hardening Controls

- **HTTP Security Headers & CSP**: `index.html` enforces a strict Content Security Policy (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`) and `strict-origin-when-cross-origin` referrer policy. `vite.config.ts` sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin`.
- **Dev Order Endpoint Hardening (`/api/orders`)**:
  - Unauthenticated `GET /api/orders` is blocked (`403 Forbidden`) to prevent exposing customer data.
  - Enforces `application/json` content-type (`415`), Same-Origin validation (`403`), and a `32 KB` body limit (`413`).
  - Validates and clamps order quantities/prices, strips control characters to prevent log injection (`CWE-117`), and masks customer emails at rest in `.data/orders.json` (which is gitignored).
- **Client-Side Data & Checkout Protection**:
  - Card numbers, expiry dates, and CVC values are never persisted to `localStorage` or backend files and are wiped from React state on modal close/submit.
  - `localStorage` payloads (`fleur_cart_v3`, `fleur_orders_v3`, `fleur_cookie_consent`) are schema-validated and wrapped in `try/catch`.
- **Mobile App Hardening (`/app`)**:
  - Strict numeric filtering for 4-digit loyalty check-in and length/control-character sanitization for customer pickup names.
  - External links opened via `Linking.openURL` are restricted to `https:` and `tel:` schemes after `Linking.canOpenURL` verification.

## Reporting a Vulnerability

If you discover a security vulnerability, please do not open a public issue with exploit details. Contact the repository maintainer privately via GitHub Security Advisories.
