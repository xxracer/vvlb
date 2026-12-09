# Viva La Beauty Wax

This is a Next.js web application for Viva La Beauty Wax, a private luxury waxing studio in Sugar Land, Texas.

The site is a faithful rebuild of the standalone `Viva-La-Beauty-HTML-Contact-Update` export. Layout, copy, images, fonts, iconography, interactive menu filtering, and structured data match the HTML export; the markup is rendered through the Next.js App Router.

## Pages

- `/` — Home
- `/services` — Services & Prices (interactive search & category filters)
- `/about` — Meet Vanessa
- `/brazilian-wax-sugar-land` — Women’s Brazilian Wax guide & pricing
- `/mens-brazilian-wax-sugar-land` — Men’s Brazilian Wax guide & pricing
- `/terms-of-service` — Terms of Service
- `/privacy-policy` — Privacy Policy
- `404` (`src/app/not-found.tsx`) — Page Not Found

## Project structure

- `src/app/(main)/` — page routes and the shared header/footer layout
- `src/app/not-found.tsx` — custom 404 error page
- `src/components/site/` — shared header (with top booking phone & directions bar), footer, and icon components
- `src/app/globals.css` — stylesheet cloned from `assets/styles.css` (fonts, layout, responsive rules, menu & contact bar styles)
- `public/assets/` — responsive WebP/PNG/JPG images, local fonts (`Cormorant Garamond`, `DM Sans`), favicon, and SVG icon sprite
- `public/robots.txt` & `public/sitemap.xml` — search engine crawl configuration and sitemap

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

The application runs at [http://localhost:9002](http://localhost:9002).

### 3. Build for production

```bash
npm run build
npm start
```

## Booking

Booking and membership links point directly to the studio's public GlossGenius pages.

## Studio control

- **Hidden panel:** `/studio-control-7f3c9a2b` (unlisted, `noindex`, never linked).
- **Password:** `ADMIN_ADS_PASSWORD` (local `.env` and Vercel environment variables).
- **Storage:** Neon through `DATABASE_URL`, with a local `.data/ads-state.json` fallback. Tests run with `ADS_DISABLE_DB=1`, so they never touch Neon.
- **Advertising switch:** ON loads the popunder, the 468×60 banner, and the per-click direct-link ads; OFF removes them.
- **Website switch:** OFF makes every public page and the 404 page respond with a temporary 307 redirect to `https://vivalabeautywax.glossgenius.com/`. The panel and its APIs stay reachable. If the database is unavailable, the public site stays up (fail-open).
- **Tests:** `npm run test:e2e` and `npm run test:store`. Screenshots are stored outside the repo in `%TEMP%\vlb-ads-preview`.
