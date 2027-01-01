# Hariharan G V — Portfolio

A paper-cut portfolio for Hariharan G V. Follow the straw hat through projects, security findings, hackathons and the train journey, or open **Index → Quick view** for a compact overview. Press **Ctrl+K** or **⌘K** to search.

The site uses Next.js, TypeScript, SVG and Lenis. Sound is opt-in. The light and dark themes keep the artwork in color.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What | Where |
| --- | --- |
| Page and section content | `app/page.tsx` |
| Project links, case studies and interactive sketches | `app/work.tsx`, `app/experiments.tsx` |
| Security case files and illustrations | `app/paper.tsx`, `app/drawings.tsx` |
| Journey and companion | `app/rail.tsx`, `app/traveller.tsx`, `app/map.tsx` |
| Scroll controls and transitions | `app/scroll.tsx`, `app/chapters.ts`, `app/passage.ts` |
| Theme and typography | `app/globals.css`, `app/layout.tsx`, `app/fonts/` |
| Sound controls and samples | `app/foley.tsx`, `public/foley/` |
| Tab, sharing image and site address | `app/layout.tsx`, `app/icon.svg`, `app/opengraph-image.tsx`, `lib/data.ts` |

## Assets

- The résumé download uses `public/assets/resume.pdf`.
- The hero uses `public/assets/hero-sketchy-strawhat.webp`. If the portrait changes, adjust the matching eye and head layers in `app/studio.tsx`.
- The project interfaces use `public/previews/`.

## Deploy

No environment variables are required — the site is fully static content plus client-side animation.

**Vercel (recommended)**
1. Push this repo to GitHub.
2. [vercel.com/new](https://vercel.com/new) → Import `Harih2007/Portfolio`.
3. Framework preset: **Next.js**. Leave every setting at its default. Deploy.

**Render**
1. Render dashboard → New → **Web Service** → connect the repo.
2. Runtime: **Node**. Build command: `npm run build`. Start command: `npm start`.
3. Instance type: any (free works). Render's `PORT` is picked up automatically by `next start`.

Set `NEXT_PUBLIC_SITE_URL` to the full production origin before building to change the canonical address, social metadata and sitemap. The default is `https://hariharan-gv.vercel.app`. Connecting a custom domain also requires configuring it with the host.

See [Submission notes](SUBMISSION.md) for the short description, credits and suggested views.
