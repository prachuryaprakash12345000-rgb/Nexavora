# NEXAVORA Digital Marketing Agency Website (`nexavora.in`)

Production-ready frontend website and interactive INR budget calculator suite for **NEXAVORA**, built with **React + Vite + TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide Icons**.

All estimators run 100% client-side in the browser and send structured enquiries via **WhatsApp** (with **Telegram** and **Email** as secondary options).

---

## 1. How to Run Locally

Make sure you have **Node.js 18+** installed, then run:

```bash
npm install
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

Other scripts:
- `npm run build` — Type-checks with TypeScript and builds the production bundle into `dist/`
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs ESLint checks across `src/`

---

## 2. How to Edit Contact Details (Single Source of Config)

Open **[`src/config/site.ts`](./src/config/site.ts)** to update your phone number, email, WhatsApp number, Telegram username, and social links in **one place**:

```ts
export const SITE = {
  name: "NEXAVORA",
  tagline: "Grow Your Business, Digitally.",
  domain: "nexavora.in",
  phone: "+91 6002232640",
  email: "prachuryaprakash12345000@gmail.com",
  whatsappNumber: "91XXXXXXXXXX",   // Replace with digits only + country code, e.g. "916002232640"
  telegramUsername: "",             // Optional, without @
  facebookUrl: "",
  instagramUrl: "",
  linkedinUrl: "",
};
```

- Any social link left as `""` is automatically hidden (no broken icons).
- When `whatsappNumber` still contains `"X"`, a reminder warning is logged in the browser console during local development.

---

## 3. How to Edit Calculator Prices & Options

All service rates, deliverables, tiers, and labels live in **[`src/data/pricing.ts`](./src/data/pricing.ts)**:
- `WEBSITE_PRICING` — Website categories, included/extra page pricing, design tiers, features, and Basic/Go/Pro levels
- `ADS_PRICING` — Google & Meta Ads goals, platform groups, ad formats, and budget slider limits
- `EMAIL_PRICING` — Contact list tiers, per-campaign content rate, schedules, and additional services
- `CONTENT_PRICING` — Written content, graphics, strategy add-ons, AI/Manual/Hybrid video pricing table, and per-video add-ons
- `DM_BUDGET_PRICING` — Monthly social media rates, paid ads per-channel management fee, and AI Video Ads per-second rate

To replace the homepage portfolio placeholder tiles with real client case studies, edit `PORTFOLIO_PLACEHOLDERS` in **[`src/data/siteContent.ts`](./src/data/siteContent.ts)**.

---

## 4. How to Replace the Brand Logo

The header and footer load the brand logo directly from:

```
/public/logo.png
```

(and `/public/logo-icon.png` for the browser favicon). To update the logo, replace `/public/logo.png` with your new PNG file using the same filename.

---

## 5. How to Deploy to Netlify

SPA routing is pre-configured via `/public/_redirects` (`/*  /index.html  200`).

1. Push this project to GitHub/GitLab or drag-and-drop `dist/` in Netlify.
2. Set the Netlify build configuration:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Deploy! Every route (`/services/website-development`, `/calculators`, `/contact`, etc.) will work cleanly on direct page loads and refreshes.
