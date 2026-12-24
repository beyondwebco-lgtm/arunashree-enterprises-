# ArunaShree Enterprises — Website

Production-ready static B2B website for **ArunaShree Enterprises**, a Chennai-based manufacturer and supplier of eco-friendly areca leaf plates and bowls.

## Tech Stack

- **Next.js 16** (App Router, `output: "export"`)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (reduced-motion aware)
- **Lucide React** icons
- Optimized **WebP** product & lifestyle photography

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks & Static Export Build

```bash
npm run lint
npm run typecheck
npm run build
```

Running `npm run build` outputs the fully static website to the `out/` directory, compatible with **Vercel**, **Cloudflare Pages**, Netlify, or any static host.

## Deployment

### Vercel
- Import the repository in Vercel.
- Framework preset: **Next.js** (or static output directory `out`).
- Deploy.

### Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `out`

## Configuration Checklist Before Publishing

1. **Production Domain**: Update `SITE_URL` in `data/company.ts` to the final live domain so canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and JSON-LD schemas point to the live site.
2. **Product Photos from PDF**: The official ArunaShree Enterprises logo is installed in `public/images/logo/` (`arunashree-logo.png`, `arunashree-logo-light.png`, `arunashree-mark.png`, and `favicon.png`). Optionally swap any generated product photography in `public/images/products/` with photographs extracted from the approved company PDF catalogue if desired.
3. **Approved Brochure PDF**: Once the PDF catalogue is updated with the revised Thirumudivakkam, Chennai address, place it at `public/catalogue/arunashree-enterprises-catalogue.pdf` and set `COMPANY.catalogue.isPubliclyAvailable = true` in `data/company.ts`.
4. **Google Maps Pin**: Verify the embedded map pin in `COMPANY.googleMapsEmbedUrl` (`data/company.ts`) points precisely to No. 7A, Perumal Nagar, Thiruneermalai Main Road, Vazhuthalambedu, Thirumudivakkam, Chennai – 600132.

## Project Structure

- `app/` — App Router pages (`/` home, `/about`, `/products`, `/products/plates`, `/products/bowls`, `/products/[slug]`, `/manufacturing`, `/sustainability`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `sitemap.ts`, `robots.ts`, `not-found.tsx`)
- `components/` — Reusable UI, layout, home, product, and form components
- `data/` — Centralized `company.ts`, `products.ts`, and `faq.ts`
- `lib/` — Utilities, WhatsApp message builder, and SEO/JSON-LD helpers
- `public/images/` — Logo, hero, product, manufacturing, and sustainability images
- `public/catalogue/` — Place approved PDF brochure here once ready
