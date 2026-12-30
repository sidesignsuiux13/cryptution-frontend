# CrypTution Frontend

CrypTution's public website is a React 19 and TypeScript single-page app built with Vite, TanStack Router and Tailwind CSS. It covers learning tracks, CryptoPedia courses, market charts, community programmes and enquiries.

**Use `source-november` for frontend development.** The default branch, `main`, contains a separate Python-based preview. If you see `server.py` but no `package.json`, switch branches before installing dependencies.

## Quick start

Use Node.js 22.12 or newer and npm. You need access to the private GitHub repository.

```sh
git clone --branch source-november https://github.com/sidesignsuiux13/cryptution-frontend.git
cd cryptution-frontend
npm ci
npm run dev
```

Open [localhost:8080](http://localhost:8080). If the port is busy, use the URL printed by Vite. No local backend or environment file is required to render the site.

For an existing clone, run `git fetch origin` and `git switch source-november` before `npm ci`. Create your feature branch from there.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot reload |
| `npx tsc --noEmit` | Check TypeScript separately from the Vite build |
| `npm run lint` | Run ESLint, including Prettier checks |
| `npm run format` | Rewrite formatting across the repository |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview -- --port 4173` | Serve the last build alongside the dev server |

## Where to make changes

| Area | Files |
| --- | --- |
| App startup, scrolling and routing | [main.tsx](src/main.tsx), [router.tsx](src/router.tsx), [use-smooth-scroll.ts](src/hooks/use-smooth-scroll.ts) |
| Homepage section order | [routes/index.tsx](src/routes/index.tsx) |
| Inner pages and shared layout | [routes](src/routes), [PageShell.tsx](src/components/landing/PageShell.tsx) |
| Navigation, breadcrumbs and footer | [Nav.tsx](src/components/landing/Nav.tsx), [pageGroups.ts](src/components/landing/pageGroups.ts), [Footer.tsx](src/components/landing/Footer.tsx) |
| Homepage content and FAQs | [content.ts](src/lib/content.ts), [faqs.json](src/lib/faqs.json), [heroSlides.ts](src/components/landing/hero/heroSlides.ts) |
| Shared styles and icons | [styles.css](src/styles.css), [icons.ts](src/components/icons.ts) |
| Imported images and static files | [src/assets](src/assets), [public](public) |
| Page metadata | [site.ts](src/lib/site.ts), [index.html](index.html), individual route files |

To add a page, create a route in `src/routes/` and run Vite to regenerate `src/routeTree.gen.ts`. Commit the generated changes with the route. Use `PageShell` for the shared layout and add the path to `pageGroups.ts` for the breadcrumb and footer. Update `Nav.tsx` if the page belongs in the header.

## Configuration

Place local overrides in a gitignored `.env.local` file and restart Vite. Vite embeds `VITE_*` values in client code at build time. Keep secrets out of these variables.

```dotenv
VITE_SITE_URL=http://localhost:8080
VITE_OG_IMAGE_URL=http://localhost:8080/og-share.jpg
VITE_CLEVERTAP_ENABLED=false
```

- **Site URLs** — Set `VITE_SITE_URL` to the public HTTPS origin before a production build. It defaults to `https://cryptution-dev.vinsys.live`. The share image defaults to `/og-share.jpg` on that origin.
- **Analytics** — The [CleverTap integration](src/lib/analytics/clevertap.ts) reads `VITE_CLEVERTAP_ENABLED`, `VITE_CLEVERTAP_ACCOUNT_ID`, `VITE_CLEVERTAP_REGION` and `VITE_CLEVERTAP_TOKEN`. The enable flag controls app events. [index.html](index.html) also loads the SDK independently, so block SDK requests locally if you need a session without analytics.
- **Forms** — Contact and feedback open an email draft through `mailto:`. The visitor sends it from their email app. There is no form submission backend in this repository.
- **Charts** — TradingView loads on demand and requires network access. A direct chart link appears if its embed script fails.

## Testing

Run `npx tsc --noEmit`, `npm run lint` and `npm run build` before submitting changes. Check the production preview at desktop, tablet and mobile widths.

1. Use the About menu to reach Why CrypTution and FAQs from the homepage and an inner page. Repeat a link after scrolling away.
2. Test the carousel, certificate panels, pricing controls, FAQ search and CryptoPedia filters.
3. Open an enquiry from Community and verify the topic is preselected. Check feedback validation and keyboard dismissal without sending an email.
4. Switch the chart between BTC and ETH. Refresh an inner route such as `/learning-tracks` and confirm it still loads.

**Analytics testing is separate.** `npm run test:clevertap` uses Playwright and can send real events. Use a test account and verify both SDK configurations first. Install Chromium with `npx playwright install chromium`. The script targets `http://localhost:8080` unless you set `CT_TEST_URL`.

## Deployment

Build with `npm ci && npm run build` and publish `dist/`. Serve static assets directly and rewrite unmatched page paths to `/index.html` so direct links and refreshes work. [vercel.json](vercel.json) provides this rewrite for Vercel. Select the branch containing the React source when configuring a deployment.

For a local container build, the [Dockerfile](Dockerfile) targets Linux AMD64 and exposes port 4001.

```sh
docker build -t cryptution-frontend .
docker run --rm -p 4001:4001 cryptution-frontend
```

Open [localhost:4001](http://localhost:4001). The Dockerfile copies selected files into the build stage. To customize site metadata in Docker, pass the site variables into that stage before Vite runs.
