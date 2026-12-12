# Hariharan G V — Portfolio

A near-black, acid-lime, motion-directed portfolio built to an Awwwards standard.
Next.js (App Router) + TypeScript + Tailwind CSS v4 + GSAP/ScrollTrigger + Lenis + Three.js + Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What | Where |
| --- | --- |
| **All content** (name, links, projects, experience, stats, certs…) | `lib/data.ts` — one typed file, edit facts here without touching components |
| Global systems (preloader, cursor, nav, marquee, reveals, magnetic) | `components/global/` |
| Hero (WebGL field, avatar, terminal, stats) | `components/hero/` |
| Page sections | `components/sections/` |
| Theme tokens (colors, fonts) | `app/globals.css` (`@theme` block) |
| Fonts (Clash Display, self-hosted) | `app/fonts/` |

## Assets

- **Résumé** — replace `public/resume.pdf`. The "Résumé ↓" buttons download `/resume.pdf`.
- **Avatar** — `public/avatar.png` (eyes open) + `public/avatar-blink.png` (eyes closed) are transparent
  cutouts generated from the renders in `assets/avatar-source/` by `node scripts/cutout-avatar.mjs`.
  To change the avatar, replace the two source renders (same framing for both frames) and rerun the script.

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

After deploying, update `site.url` in `lib/data.ts` to the production domain (used for OG tags / sitemap) and redeploy.

## Notes

- Full `prefers-reduced-motion` support: no smooth scroll, no scrub, no WebGL motion.
- WebGL hero pauses off-screen, caps DPR at 2, and drops to a static gradient + grid when unavailable.
- Easter egg: click `$ sudo hire hariharan` in the footer.
