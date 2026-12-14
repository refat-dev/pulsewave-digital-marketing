# Pulsewave — Digital Marketing Agency 

> **Live demo:** https://refat-dev.github.io/pulsewave-digital-marketing/  
> **Repository:** https://github.com/refat-dev/pulsewave-digital-marketing

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/pulsewave-digital-marketing/
```

`build:pages` builds the site under the `/pulsewave-digital-marketing/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A conversion-focused agency site. Patterns come from **clickminion.com**: aurora hero with a serif italic accent, fanned browser mockups, logo marquee, **stacked sticky case cards** and a **floating dock nav**.

## Pages
Home · Services + 5 service pages (`/services/[slug]`) · Results + 4 case studies (`/cases/[slug]`, filterable) · About · Contact (proposal request) · **Free Audit** · custom error/404 page (`error.vue`)

## Working features
| Feature | Details |
|---|---|
| Proposal form | `POST /api/lead`: name, email, company, service (pre-selected via `?service=`), budget chips, goals; validated, with honeypot |
| Free audit | `POST /api/audit`: normalises and validates the URL, shows a scanning animation, returns a confirmation |
| Newsletter | `POST /api/newsletter` (footer) |
| ROI calculator | Sliders for spend, conversion rate and order value give a projected revenue gain; numbers tween smoothly |
| Case filter | Filter case studies by service with list transitions |
| SEO | SSR, per-page `useSeoMeta`, robots.txt, semantic headings |

Entries are stored in a JSON file (`NUXT_DATA_FILE`).

## Motion
- Animated **aurora** gradients (hero + CTA)
- Word-mask headings (`v-split`, keeps `<em>` styling), fade/stagger reveals (`v-reveal`), count-ups (`v-count`), magnetic buttons (`v-magnetic`). Client-side directives in `plugins/motion.client.ts`, with SSR-safe no-ops in `motion.server.ts`
- **Stacked sticky case cards**: each pins and the previous one scales/fades (`CaseStack.vue`, GSAP scrub)
- **Floating dock nav** slides up after the hero, with a pulsing "Let's talk"
- Fanned mockups spread on hover, infinite logo marquee with edge fade, auto-rotating reviews
- Nuxt page transitions + Lenis smooth scroll
- `prefers-reduced-motion` respected throughout

## Stack
Nuxt 3 (Vue 3, SSR, Nitro server routes) · TypeScript · GSAP + ScrollTrigger · Lenis · self-hosted Inter + Instrument Serif.

## Run
```bash
npm install
npm run dev               # http://localhost:3007
npm run build
npm start                 # node .output/server/index.mjs (PORT env)
```
Deploys to any Node host; Nitro presets also support Vercel and Netlify (set `NITRO_PRESET`). On serverless hosts, replace `server/utils/store.ts` with a database or CRM API.
