# ITURI TECH — Corporate Website

Premium, cinematic corporate website for **ITURI TECH** (https://ituritech.top) — a technology & digital infrastructure company. Design language carefully recreates the reference site's editorial composition (oversized serif/sans typography, roman-numeral chapters, full-bleed imagery, numbered service rows, film-grain, scroll reveals) with fully original ITURI TECH branding, content and AI-generated imagery.

## Stack
React + TypeScript + Tailwind CSS + Vite + Lucide icons. All content lives in `src/data/content.ts` (products, services, contact, socials — edit there).

## Develop / Build
```bash
npm install
npm run dev     # local dev
npm run build   # production build -> dist/
```

## Notes
- **Founder portrait:** uses the founder's own uploaded photograph at `public/images/founder.jpg`, unaltered (no AI/stock substitute). A background-removed cutout could not be produced in this environment, so the original photo is presented in a cinematic mask-reveal frame.
- All routes: `/ /about /products/* /services/* /solutions /innovation /projects /contact /blog /privacy /terms`
- `vercel.json` provides SPA rewrites for Vercel deployment.
- Status badges are honest: products in development are never shown as launched; no fabricated stats, testimonials or client logos.
