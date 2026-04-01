# approx-location-vercel

Displays a visitor's approximate location based on their IP address using Vercel's built-in geolocation headers. No browser GPS, no database, no tracking.

## How it works

Vercel automatically adds geolocation headers (`x-vercel-ip-city`, `x-vercel-ip-country`, etc.) to every incoming request. The page is a Next.js server component that reads these headers and renders the location data.

- No personal data is stored
- No browser permissions are requested
- Location is approximate (IP-based)

## Local development

```bash
npm install
npm run dev
```

All location fields will show "Unavailable" locally — Vercel geo headers only exist in production.

## Deploy to Vercel

```bash
vercel --prod
```

Or connect the GitHub repo to Vercel for automatic deployments.

## Edit page text

Open `src/lib/config.ts` and change the values in `SITE_CONFIG`:

- `headline` — main page title
- `bodyText` — large text block under the headline
- `locationSectionTitle` — title above the location card
- `sourceNote` — note below location data
- `footerDisclaimer` — footer text

No need to touch layout code.
