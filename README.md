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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `utils/images.ts`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Dentist talking to a patient in a modern dental office | [@tdgphilippines](https://unsplash.com/@tdgphilippines) | [image](https://images.unsplash.com/photo-1777331903190-341a3dd0441b) |
| Hiking backpacks on grass with mountains behind | [@blavon](https://unsplash.com/@blavon) | [image](https://images.unsplash.com/photo-1499803270242-467f7311582d) |
| Student writing in a notebook | [@kyledevaras](https://unsplash.com/@kyledevaras) | [image](https://images.unsplash.com/photo-1514369118554-e20d93546b30) |
| Team working together on laptops | [@anniespratt](https://unsplash.com/@anniespratt) | [image](https://images.unsplash.com/photo-1522071820081-009f0129c71c) |
| Laptop showing website analytics on a glass table | [@kmuza](https://unsplash.com/@kmuza) | [image](https://images.unsplash.com/photo-1460925895917-afdab827c52f) |
| Performance analytics graphs on a laptop screen | [@lukechesser](https://unsplash.com/@lukechesser) | [image](https://images.unsplash.com/photo-1551288049-bebda4e38f71) |
| Woman holding a smartphone | [@viralyft](https://unsplash.com/@viralyft) | [image](https://images.unsplash.com/photo-1684134618795-4b5146cd33f0) |
| Designer sketching ideas on paper | [@amayli](https://unsplash.com/@amayli) | [image](https://images.unsplash.com/photo-1578401056371-96e0b72cffd5) |
| Website interface design on screen | [@dengxiangs](https://unsplash.com/@dengxiangs) | [image](https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86) |
| Pulsewave strategists in a meeting around a table | [@cherrydeck](https://unsplash.com/@cherrydeck) | [image](https://images.unsplash.com/photo-1603202662747-00e33e7d1468) |
| Portrait of Sana Malik | [@amirreza_momennia](https://unsplash.com/@amirreza_momennia) | [image](https://images.unsplash.com/photo-1701728667207-54b43dbdab97) |
| Portrait of Oliver Grant | [@taumorfilms](https://unsplash.com/@taumorfilms) | [image](https://images.unsplash.com/photo-1610903866883-c280999dcc0e) |
| Portrait of Rhea Kapoor | [@aminnaderloei](https://unsplash.com/@aminnaderloei) | [image](https://images.unsplash.com/photo-1760552069633-c05f246a5d8c) |
| Portrait of Tariq Hasan | [@elsbethcat](https://unsplash.com/@elsbethcat) | [image](https://images.unsplash.com/photo-1609224871627-4f69e57d9380) |
