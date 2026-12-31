# DL // Storefront (`dominicklicciardi.com`)

Independent audio instruments, live stage tools, and cloud software storefront by **Dominick Licciardi**.

- **Hosting:** Cloudflare Pages (`dist/` output + `public/_redirects` SPA fallback)
- **Payments & Fulfillment:** [Polar](https://polar.sh) Merchant of Record (Checkout, File Downloads, License Keys, Subscriptions & Customer Portal)
- **Design System:** Hardware Ash warm matte bone palette (`#ecebe4` / `#f8f7f2`) with flagship split-hero + 4-column hardware shelf layout

## Launch Catalog (`src/data/products.ts`)

| # | Product | Route | Launch Status |
| :--- | :--- | :--- | :--- |
| 01 | **Inessa** (Harmonic Workstation VST3) | `/apps/inessa` | **Available** |
| 02 | **Spaceprint** (iPad IR + Ableton Live 12 M4L) | `/apps/spaceprint` | Coming Soon |
| 03 | **Prolink Stage** (Pro DJ Link 2-Deck VJ + WebGL2) | `/apps/prolink-stage` | Coming Soon |
| 04 | **Always Here** (Cloud Companion on Cloudflare) | `/apps/always-here` | Coming Soon |

## Local Development

```bash
npm install
npm test
npm run dev
```

## Connecting Polar (Sandbox or Live)

1. Create your organization and product in Polar (`polar.sh`).
2. Attach your **File Download** (`.dmg` / `.vst3` installer) and **License Keys** benefit to the product.
3. Paste the Polar Checkout Link into `polarCheckoutUrl` in `src/data/products.ts`.
4. Paste your Customer Portal URL into `SITE.polarPortalUrl` in `src/data/site.ts`.
5. To flip any `coming-soon` app to live, set `status: "available"`, set `priceUsd`, and paste its `polarCheckoutUrl`.

## Deploying to Cloudflare Pages

- Connect `DominickNola/storefront` in Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`
- Bind custom domain `dominicklicciardi.com`
