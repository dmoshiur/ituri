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

## Contact inbox & hidden admin
- Visitors message via `/contact` — **no login**. Messages POST to `/api/contact`.
- Owner inbox: **`/a/admin`** (linked nowhere) + admin code → `/api/admin-messages`. Set the code in production with the `ADMIN_CODE` Vercel env var.
- **Production storage (Supabase):** turn on the Supabase app, run `supabase/contact_messages.sql` in the SQL Editor, then set Vercel env vars `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (service role stays server-side only; the table has RLS on with no public policies).
- Without those env vars, the site gracefully falls back to per-browser local storage (preview/dev use a local `.data/` file store via the Vite plugin in `vite.config.ts`).
- Status badges are honest: products in development are never shown as launched; no fabricated stats, testimonials or client logos.
