# CrypTution Frontend — Environment Configuration

This document describes environment variables, third-party services, and configuration required to run and deploy the CrypTution frontend (`cryptution-frontend`).

---

## 1. Overview

| Item | Detail |
|------|--------|
| Framework | React 19 + Vite 7 |
| Runtime | Browser (static SPA) |
| Env prefix | `VITE_` (Vite exposes only variables with this prefix to client code) |
| Local default port | `8080` |
| Config module | `src/lib/site.ts` |

The application is primarily a static marketing/education site. There is **no backend API wired in production** for form submission yet. Contact form validation runs client-side (Zod) and currently simulates a successful submit.

---

## 2. Getting started (local)

```bash
cd frontend
npm install
npm run dev
```

Dev server: `http://localhost:8080` (see `vite.config.ts`).

Optional: create a `.env` or `.env.local` file in `frontend/`:

```bash
# frontend/.env.local
VITE_SITE_URL=http://localhost:8080
# VITE_HERO_VIDEO_URL=/videos/cryptution-hero.mp4
# VITE_OG_IMAGE_URL=https://your-cdn.example.com/og-image.png
```

> **Note:** `.env*` files with secrets should not be committed. Vite still embeds any `VITE_*` values into the client bundle — treat them as public.

---

## 3. Environment variables

### 3.1 Currently used

| Variable | Required | Default | Purpose |
|----------|----------|---------|---------|
| `VITE_SITE_URL` | Recommended for production | `http://localhost:8080` | Public site origin for SEO canonical URLs and Open Graph `og:url`. Trailing slash is stripped. |
| `VITE_HERO_VIDEO_URL` | Optional | _(unset)_ | Public URL/path to hero background video (e.g. `/videos/cryptution-hero.mp4` under `public/`). |
| `VITE_OG_IMAGE_URL` | Recommended for production | Built-in CDN preview image URL in `src/lib/site.ts` | Open Graph / social share image. |

**Where read:**

- `VITE_SITE_URL` → `getSiteUrl()`, `seoUrlMeta()`
- `VITE_HERO_VIDEO_URL` → `getHeroVideoUrl()`
- `VITE_OG_IMAGE_URL` → `getOgImageUrl()`

**Vite mode flags (built-in, do not set manually):**

| Flag | Meaning |
|------|---------|
| `import.meta.env.DEV` | `true` in local `npm run dev` |
| `import.meta.env.PROD` | `true` in production build |
| `import.meta.env.MODE` | `development` / `production` / custom mode |

Used today in `src/lib/error-reporting.ts` for console logging in development.

---

### 3.2 Recommended production values

```bash
VITE_SITE_URL=https://www.cryptution.com
VITE_OG_IMAGE_URL=https://www.cryptution.com/og-image.png
# Optional:
VITE_HERO_VIDEO_URL=https://cdn.cryptution.com/videos/cryptution-hero.mp4
```

Set these in your CI/CD or hosting provider **before** `npm run build`, because Vite inlines them at build time.

---

### 3.3 Suggested future variables (not implemented yet)

These are **not present in code today**. Document them for upcoming integrations:

| Variable | Purpose | When needed |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | Backend API origin for contact form / CRM | When contact enquiry posts to a real API |
| `VITE_SENTRY_DSN` | Client error reporting | When extending `src/lib/error-reporting.ts` |
| `VITE_ANALYTICS_ID` | GA4 / Mixpanel / similar | When analytics is added |
| `VITE_CONTACT_WEBHOOK_URL` | Zapier / Make / Slack / email service webhook | Lightweight form capture without full API |
| `VITE_TRADINGVIEW_SYMBOL` | Override Markets chart symbol | If Markets chart should not be hard-coded |

---

## 4. Third-party services & external assets

### 4.1 Spline (3D scenes)

| Item | Detail |
|------|--------|
| Packages | `@splinetool/react-spline`, `@splinetool/runtime` |
| Usage | Hero 3D visual; AI Learning section robot |
| Scenes (hard-coded URLs) | `https://prod.spline.design/e1GbEDFUa6hgCK0w/scene.splinecode` (Hero) · `https://prod.spline.design/G71phEilYP7Qpq0q/scene.splinecode` (AI Learning) |
| API keys | **None required** for public embed URLs |
| Network | Browser must reach `prod.spline.design` |
| Fallback | Reduced-motion / load failure uses local visuals (`CryptoCubeVisual`, `FloatingStackImage`) |

**Ops notes:**

- Scene URLs are public scene publishes from Spline.
- Changing a scene requires updating the URL constants in `Hero.tsx` / `IntelligenceRobot.tsx` / `SplineApp.tsx`.
- Spline bundles are large; ensure CDN/hosting allows long-running asset loads.

---

### 4.2 TradingView (market chart embed)

| Item | Detail |
|------|--------|
| Script | `https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js` |
| Component | `src/components/landing/TradingViewWidget.tsx` |
| API keys | **None** for the free embed widget |
| Current symbol | `NASDAQ:AAPL` (hard-coded) |
| Theme | Follows site light/dark theme |

**Ops notes:**

- Allow outbound access to `s3.tradingview.com` / TradingView domains.
- Widget loads only when scrolled into view (IntersectionObserver).

---

### 4.3 Cloudflare R2 / CDN (default OG image)

| Item | Detail |
|------|--------|
| Current default | R2-hosted preview PNG referenced in `getOgImageUrl()` |
| Recommendation | Replace with CrypTution-owned `VITE_OG_IMAGE_URL` for production |

---

### 4.4 Contact / email (display only)

| Item | Detail |
|------|--------|
| Display email | `hello@cryptution.com` (`contactPlaceholder` in `src/lib/content.ts`) |
| Legal emails | `legal@cryptution.com`, `privacy@cryptution.com` (copy in legal pages) |
| Form submission | **Client-side mock** — no API key, SMTP, or CRM configured yet |
| Phone / social | Placeholders in content; social links currently point to `#` |

**To productionize contact:**

1. Backend or serverless endpoint (e.g. `/api/contact`)
2. Or webhook (`VITE_CONTACT_WEBHOOK_URL`)
3. Spam protection (honeypot / Turnstile / reCAPTCHA keys)
4. Update `Contact.tsx` `onSubmit` to POST instead of `setTimeout` mock

---

### 4.5 GitLab (source control / MR workflow)

| Item | Detail |
|------|--------|
| Remote | `https://gitlab.omni-bridge.com/cryptution/frontend.git` |
| Auth | Personal Access Token / Git credentials (developer machine) |
| App runtime | **Not required** by the Vite app itself |

---

## 5. Runtime & build configuration

### 5.1 Node / npm

| Requirement | Value |
|-------------|-------|
| Node.js | Compatible with Vite 7 (recommend **Node 20 LTS** or newer) |
| Package manager | `npm` (project uses `package.json` / `node_modules`) |

### 5.2 Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve `dist/` locally on port 8080 |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

### 5.3 Hosting checklist

- Serve `dist/` as a static site.
- Configure SPA fallback: all unknown paths → `index.html` (required for TanStack Router client routes).
- Enable HTTPS in production.
- Set correct `VITE_SITE_URL` before build.
- Allow third-party domains: Spline + TradingView (and analytics if added).
- Optional CSP headers must allow those script/frame sources if Content-Security-Policy is enabled.

---

## 6. Secrets & security guidance

| Do | Don't |
|----|-------|
| Keep SMTP, CRM, private API keys on a **server**, never as bare `VITE_*` vars | Put private API keys in frontend env |
| Use secrets managers / CI protected variables for deploy pipelines | Commit `.env` with production values |
| Rotate tokens used for GitLab / hosting | Rely on client-only validation for sensitive actions |

Anything prefixed `VITE_` is visible in the browser bundle. Treat as **public configuration**, not secrets.

---

## 7. Per-environment matrix

| Setting | Local | Staging | Production |
|---------|-------|---------|------------|
| `VITE_SITE_URL` | `http://localhost:8080` | Staging domain | Canonical production domain |
| `VITE_OG_IMAGE_URL` | Default / local | Staging OG asset | Final branded OG asset |
| `VITE_HERO_VIDEO_URL` | Optional local `/videos/...` | Staging CDN | Production CDN |
| Contact form API | Mock | Staging API | Production API |
| Error reporting | Console (`DEV`) | Optional Sentry | Recommended Sentry |
| Spline / TradingView | Live public embeds | Same | Same (or mirrored CDN if required) |

---

## 8. Quick verification

After configuring env vars and building:

1. Open home page — Hero Spline loads (or reduced-motion fallback).
2. Scroll to Markets — TradingView chart loads.
3. View page source / share preview — `og:url` and `og:image` match production domain.
4. Submit contact form — today shows success toast (mock); after API integration, verify network POST succeeds.
5. Deep-link a route (e.g. `/learning-tracks`) and refresh — SPA hosting fallback should not 404.

---

## 9. Related files

| File | Role |
|------|------|
| `vite.config.ts` | Dev/preview port, plugins |
| `src/lib/site.ts` | Site URL, OG image, hero video helpers |
| `src/lib/error-reporting.ts` | Client error hook (Sentry-ready stub) |
| `src/lib/content.ts` | Contact email / public copy |
| `src/components/landing/Contact.tsx` | Contact form (client mock submit) |
| `src/components/landing/Hero.tsx` | Spline hero scene URL |
| `src/components/landing/IntelligenceRobot.tsx` | Spline AI scene URL |
| `src/components/landing/TradingViewWidget.tsx` | TradingView embed |

---

*Document version: 2026-07-14 · Project: `cryptution/frontend`*
