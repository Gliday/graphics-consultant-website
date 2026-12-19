# YC Studio

The portfolio website for **YC Studio** (YukaCreates) — the design studio practice of Yuka Gliday (branding, art direction, UX/UI and graphic design). Live at [yukacreates.studio](https://yukacreates.studio).

## Overview

- Content is data-driven: all copy, project details and image references live in `src/content/*.ts`, not hard-coded into components.
- Portfolio imagery was extracted from `Yuka G_Yuka_B_Portfolio.pdf`, optimised to WebP, and lives in `public/assets/portfolio/`. See `docs/asset-register.md` for provenance.
- See `docs/content-inventory.md`, `docs/creative-direction.md`, `docs/design-system.md` and `docs/site-structure.md` for the full research/brand documentation behind this build, and `docs/content-to-confirm.md` for open questions still awaiting Yuka's sign-off.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- TypeScript, React 19
- Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config`)
- Hand-written CSS + small client components for motion (no animation library); everything respects `prefers-reduced-motion`
- `next/font/google` for self-hosted Bricolage Grotesque + Inter

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Linting

```bash
npx eslint .
```

## Project structure

```
src/
  app/                  routes (App Router): home, /work, /work/[slug], /services, /about, /contact, 404, sitemap, robots
  components/           Chrome (header, menu, page transitions, cursor), ProjectWall (liquid-reveal cards), Warp, ExpandPanel, Endcap, Sections, Art, ...
  lib/                  art.ts (generative SVG graphics), wall.ts (project data -> wall cards)
  content/              all site copy + project data (site.ts, projects.ts, services.ts, about.ts, portfolio-images.json)
public/
  assets/portfolio/     optimised WebP images per project, referenced from src/content/projects.ts
docs/                   research, creative direction, design system and content documentation
prototypes/             standalone, self-contained HTML design prototypes (not part of the Next.js build)
```

## Design prototypes

`prototypes/` holds single-file HTML experiments for the next design direction. Open them by double-clicking, no build step needed.

- `yc-studio-inspired.html` (v1): expanding hero panel, sticky process stack, shutter page transitions, circle-reveal menu, project view that expands from the card.
- `yc-studio-v2.html` (v2): v1 plus a dark "hall of fame" project wall with notched cards and a per-card liquid-blob reveal, warp-line hero backdrop, serif accents, amber menu, notched end frame and a corner availability widget.

Both use generated SVG artwork as placeholders. In each file, the `WORKS` list at the top of the script is the single place to edit projects. Nothing in `prototypes/` is deployed by Vercel.

## Adding a new portfolio project

1. Add optimised WebP image(s) to `public/assets/portfolio/<new-slug>/01.webp`, `02.webp`, etc.
2. Add an entry to the `imagesBySlug`-style manifest in `src/content/portfolio-images.json` (or hand-write the `ProjectImage[]` if you'd rather skip the manifest for a one-off).
3. Add a `Project` object to the `projects` array in `src/content/projects.ts` — set `tier: 1` for a full case study (challenge/approach/outcome) or `tier: 2` for an image-led entry (summary only).
4. The project automatically appears in `/work`, the category filter, the homepage (if `featured: true`), and gets its own `/work/<slug>` case-study page and sitemap entry — no other code changes needed.

## Replacing images or copy

- Swap any file in `public/assets/portfolio/<slug>/` — keep the same filename to avoid touching the manifest, or update `portfolio-images.json` if dimensions/filenames change.
- All page copy (bio, services, nav labels, contact details, tagline) lives in `src/content/*.ts` — edit those files directly; no component code needs to change for a copy update.
- Brand colours and fonts are defined in `src/app/globals.css` (`@theme` block); the full visual system (header, wall, end frame, transitions) lives in `src/app/yc.css`.

## Known placeholders to replace before launch

- `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/og-image.png` are programmatically generated on-brand placeholders, not a finished logomark.
- Several open content questions are tracked in `docs/content-to-confirm.md` (contact details to publish, rate-card approach, a couple of unconfirmed case studies).

## Deployment

Deployed on **Vercel**, connected to this GitHub repo — every push to `main` redeploys automatically. Custom domain: `yukacreates.studio`.
