# Sajeel Raza — 3D Portfolio

A cinematic 3D portfolio for **Sajeel Raza (Sajeel Mods)**, built with **React + TypeScript + Vite + Tailwind CSS v4** and animated with **Framer Motion** (`motion`) plus **Motion Primitives** components installed via the official CLI (`npx motion-primitives add ...`).

## Run it

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

## Build it

```bash
npm run build
npm run preview
```

## Motion Primitives components used

All live in `src/components/motion-primitives/` (installed from motionprimitives.com):

| Component | Where it is used |
| --- | --- |
| `text-effect` | Hero name (per-char blur reveal), section headings (per-word) |
| `text-loop` | Hero rotating roles — websites / thumbnails / free tools / brands |
| `tilt` | 3D tilt on the hero avatar card, service cards and project cards |
| `magnetic` | Magnetic pull on every CTA button |
| `animated-group` | Staggered hero stats |
| `infinite-slider` | Gold marquee band of services |
| `spotlight` | Cursor spotlight in the hero |
| `scroll-progress` | Gold scroll-progress bar at the top |
| `glow-effect` | Breathing gold glow behind the avatar, pulsing glows on projects |
| `border-trail` | Animated border trail on the avatar card, profile card, featured service |
| `spinning-text` | Rotating "SAJEEL MODS • 3D PORTFOLIO •" badge |
| `in-view` | Scroll-triggered fade-up reveals for every section |

## Sections

1. **Hero** — giant "SAJEEL RAZA" with a Pixar-style 3D avatar that cycles 4 moods (Smile / Wink / Laugh / Amazed, tap to change), rotating roles, magnetic buttons, live stats.
2. **Marquee** — tilted gold band with an infinite service slider.
3. **About** — bio, skill chips and a profile card with real contact details.
4. **Services** — 6 services with real prices (thumbnails from Rs 300, portfolios Rs 1,000–2,000).
5. **Projects** — 6 real projects with live links (Toolkit, Blood Donors, Gloria Bite, Emotions Portfolio, SMM Panel, Aliyan Balloons).
6. **Contact** — WhatsApp + email CTAs and footer.

## Notes

- The 3D avatar images (`public/sajeel-*.webp`) are the Pixar-style avatars from Sajeel's Emotions Portfolio.
- All project links are the real live `.vercel.app` URLs.
- `src/lib/utils.ts` provides the `cn()` helper the Motion Primitives components import via the `@/` alias (configured in `vite.config.ts` + `tsconfig.app.json`).
