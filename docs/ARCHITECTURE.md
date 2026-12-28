# CrypTution Frontend — Architecture

This document describes the high-level architecture of the CrypTution frontend application, including system context, app structure, routing, data flow, and third-party integrations.

---

## 1. System context

CrypTution frontend is a **static React SPA** that presents education/marketing content (Home, About, Learning Tracks, AI Learning, Market Intelligence, Community, Contact, Legal). It currently has **no dedicated backend API**. Content and most configuration live in the client bundle. Selected visuals come from third-party CDN embeds (Spline, TradingView).

```mermaid
flowchart LR
  U[User / Browser] --> CDN[Static Hosting<br/>Vite dist SPA]
  CDN --> App[CrypTution Frontend<br/>React + TanStack Router]
  App --> Spline[Spline CDN<br/>3D scenes]
  App --> TV[TradingView Embed<br/>market chart]
  App -. future .-> API[Backend / Webhook<br/>contact form, CRM]
  App -. future .-> Err[Error / Analytics<br/>e.g. Sentry, GA]
```

---

## 2. Technology stack

| Layer | Choice |
|-------|--------|
| UI | React 19 |
| Build | Vite 7 |
| Routing | TanStack Router (file-based routes + code splitting) |
| Server state (ready) | TanStack Query (router context; light usage today) |
| Styling | Tailwind CSS v4 + custom design tokens in `styles.css` |
| Motion | Framer Motion / Motion |
| Forms / validation | React state + Zod |
| 3D | `@splinetool/react-spline` + `@splinetool/runtime` |
| Icons | Lucide React |
| Toasts | Sonner |
| Language | TypeScript |

---

## 3. High-level application architecture

```mermaid
flowchart TB
  subgraph Browser
    Main[main.tsx] --> Router[router.tsx<br/>createRouter + QueryClient]
    Router --> Root[routes/__root.tsx<br/>Theme · Head · Error boundary · Toaster]
    Root --> Outlet[Route Outlet]
    Outlet --> Pages[Page routes]
    Pages --> Landing[landing components]
    Pages --> Content[lib/content.ts<br/>copy & content model]
    Pages --> Site[lib/site.ts<br/>SEO / env helpers]
    Landing --> Primitives[landing/primitives]
    Landing --> UI[components/ui]
  end

  subgraph BuildTime
    Vite[Vite + TanStack Router plugin] --> RouteTree[routeTree.gen.ts]
    Vite --> Bundle[dist static assets]
  end

  Bundle --> Browser
  RouteTree --> Router
```

---

## 4. Directory structure (logical)

```
frontend/
├── index.html
├── vite.config.ts
├── public/                    # Static assets (e.g. videos/)
├── docs/                      # Project documentation
└── src/
    ├── main.tsx               # App bootstrap
    ├── router.tsx             # Router + QueryClient factory
    ├── routeTree.gen.ts       # Auto-generated route tree
    ├── styles.css             # Global theme / utilities
    ├── routes/                # File-based pages
    ├── components/
    │   ├── landing/           # Page sections & marketing UI
    │   │   └── primitives/    # Reveal, MagneticButton, etc.
    │   ├── ui/                # Shared UI (button, toasts, sliders)
    │   └── ThemeToggle.tsx
    ├── hooks/                 # Theme, media query
    └── lib/                   # content, site, utils, error-reporting
```

---

## 5. Routing architecture

Routes are defined as files under `src/routes/`. The TanStack Router Vite plugin generates `routeTree.gen.ts` and enables **auto code-splitting** per route.

```mermaid
flowchart TD
  Root["__root.tsx<br/>global layout / SEO / providers"]
  Root --> Home["/  index.tsx"]
  Root --> About["/about"]
  Root --> Tracks["/learning-tracks"]
  Root --> AI["/ai-learning"]
  Root --> Markets["/market-intelligence"]
  Root --> Community["/community"]
  Root --> Contact["/contact"]
  Root --> Terms["/legal/terms"]
  Root --> Privacy["/legal/privacy"]
  Root --> Disclaimer["/legal/disclaimer"]
```

### Homepage section composition

```mermaid
flowchart TB
  Home["/ Home page"] --> Nav
  Home --> Hero
  Home --> AboutPreview
  Home --> WhyCrypTution
  Home --> PadhoSeekhoBadho
  Home --> CertificationLevels
  Home --> TradingLadder
  Home --> IntelligenceRobot
  Home --> Markets
  Home --> Community
  Home --> Pricing
  Home --> Testimonials
  Home --> HomeFinalCTA
  Home --> FAQ
  Home --> Contact
  Home --> Footer
```

---

## 6. Component & content architecture

Content is centralized in `src/lib/content.ts` (branding, FAQ, pathways, tracks, AI copy, pricing, contact options). Landing components consume this model so marketing copy can change without restructuring routes.

```mermaid
flowchart LR
  Content[lib/content.ts] --> Hero
  Content --> AboutPreview
  Content --> CertificationLevels
  Content --> TradingLadder
  Content --> IntelligenceRobot
  Content --> Pricing
  Content --> FAQ
  Content --> Contact
  Content --> Footer
  Content --> RoutePages[About / Tracks / AI / Community pages]

  Site[lib/site.ts] --> RootSEO[Root & page head meta]
  Site --> RoutePages
```

**Design pattern notes:**

- **Page shell** (`PageShell`, `PageHero`) wraps non-home routes for consistent chrome.
- **Reveal / SplitHeading / SectionBadge** provide shared motion and typography.
- **Theme** (`ThemeProvider`) supports light/dark; TradingView and some surfaces adapt to theme.

---

## 7. External integration architecture

```mermaid
sequenceDiagram
  participant User
  participant App as CrypTution SPA
  participant Spline as Spline CDN
  participant TV as TradingView
  participant Future as Future API / Webhook

  User->>App: Load page
  App->>App: Render route + content from bundle
  App->>Spline: Fetch .splinecode scene (Hero / AI)
  Spline-->>App: 3D runtime assets
  User->>App: Scroll to Markets
  App->>TV: Lazy-load embed script
  TV-->>App: Chart widget
  User->>App: Submit Contact form
  App->>App: Zod validate + mock success toast
  Note over App,Future: Production path not wired yet
  App-.->>Future: POST enquiry (planned)
```

| Integration | Coupling | Failure mode |
|-------------|----------|--------------|
| Spline | Hard-coded scene URLs | Reduced-motion / static visuals |
| TradingView | Embed script + symbol config | Empty widget container if blocked |
| Contact | Local only | Toast success without server persistence |
| Error reporting | Stub console in DEV | Extend `reportClientError` for Sentry etc. |

---

## 8. Build & deploy pipeline (logical)

```mermaid
flowchart LR
  Dev[Developer] --> Git[GitLab<br/>cryptution/frontend]
  Git --> CI[CI / Build runner]
  CI --> Install[npm install]
  Install --> Env[Inject VITE_* env]
  Env --> Build[npm run build]
  Build --> Dist[dist/ static assets]
  Dist --> Host[Static host<br/>CDN / Nginx / S3+CloudFront / etc.]
  Host --> Users[End users]
```

**Hosting requirements:**

1. Serve `/` and static files from `dist/`.
2. SPA fallback: unknown routes → `index.html`.
3. HTTPS + correct domain mapped to `VITE_SITE_URL` used at build time.

---

## 9. Runtime data flow (current vs future)

### Current

```mermaid
flowchart TD
  UserInput[User form input] --> Zod[Zod schema validation]
  Zod -->|invalid| ToastErr[Error toast]
  Zod -->|valid| Mock[Client setTimeout mock]
  Mock --> ToastOk[Success toast]
  Mock --> Reset[Reset form state]
```

### Planned contact path

```mermaid
flowchart TD
  UserInput[User form input] --> Zod[Zod validation]
  Zod -->|valid| API[POST VITE_API_BASE_URL or webhook]
  API -->|2xx| ToastOk[Success toast]
  API -->|error| ToastFail[Failure toast + reportClientError]
  API --> CRM[CRM / Email / Slack]
```

---

## 10. Cross-cutting concerns

| Concern | Approach today |
|---------|----------------|
| SEO | Per-route `head()` meta + `seoUrlMeta()` canonical/OG |
| Accessibility / motion | `useReducedMotion`; Spline gated when reduced motion preferred |
| Theming | CSS variables + `ThemeProvider` |
| Performance | Route code-splitting; lazy Spline on AI section; TradingView intersection lazy-load |
| Errors | Root `ErrorComponent` + `reportClientError` |
| Validation | Zod schemas in Contact form |

---

## 11. Key modules map

| Module | Responsibility |
|--------|----------------|
| `main.tsx` | Mount React root + RouterProvider |
| `router.tsx` | Create router with QueryClient context |
| `routes/__root.tsx` | Providers, global head, 404/error UI, Toaster |
| `lib/content.ts` | Marketing copy & structured content |
| `lib/site.ts` | Absolute URLs, OG image, hero video from env |
| `lib/error-reporting.ts` | Client error reporting extension point |
| `components/landing/*` | Homepage/marketing sections |
| `hooks/use-theme.tsx` | Light/dark theme state |
| `hooks/use-media-query.ts` | Responsive / mobile behaviour |

---

## 12. Architecture principles (as implemented)

1. **Static-first** — ship fast static HTML/JS; third parties only for rich media.
2. **Content-driven UI** — copy and pathway data live in one content module.
3. **File-based routing** — pages map 1:1 to route files; tree is generated.
4. **Progressive enhancement for media** — Spline/TradingView load when useful; degrade gracefully.
5. **Client boundary clarity** — no fake “secure” keys in the browser; future APIs stay server-side.

---

## 13. Related documents

- [Environment Configuration](./ENVIRONMENT_CONFIGURATION.md) — env vars, third-party setup, API keys / service configuration

---

*Document version: 2026-07-14 · Project: `cryptution/frontend`*
