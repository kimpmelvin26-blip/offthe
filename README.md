# Off The Square Cafe — Website

A single-page marketing site for Off The Square Cafe (Marianna, FL), built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

> Note: this project was scaffolded in a sandbox without access to the npm registry, so `npm install` / `npm run build` have not been run here yet. All files were hand-reviewed for structural and JSX correctness, but please run `npm install && npm run build` locally as a final check before deploying.

## Structure

```
src/
  app/
    layout.tsx       — global metadata, fonts, SEO/OG tags
    page.tsx          — assembles all sections
    globals.css       — Tailwind + base styles
    icon.tsx           — generated favicon
  components/
    Navbar.tsx
    Hero.tsx
    SocialProof.tsx    — testimonials
    Menu.tsx           — features/menu highlights
    HowItWorks.tsx      — visiting steps
    Hours.tsx           — hours, location, contact
    FAQ.tsx             — accordion
    FinalCTA.tsx
    Footer.tsx
```

## Customize

- **Colors/fonts**: `tailwind.config.ts` (palette: cream, parchment, rust, forest, gold, charcoal) and `src/app/layout.tsx` (Playfair Display + Inter via `next/font/google`).
- **Copy**: edit text directly inside each component in `src/components/`.
- **Images**: hero image currently pulls from Unsplash; swap the URL in `Hero.tsx` for real photography, or drop files into `public/` and reference them.
- **Phone/address/hours**: update in `Hours.tsx`, `FinalCTA.tsx`, and `Footer.tsx`.
- **Domain**: replace `https://offthesquarecafe.com` in `layout.tsx` and `public/robots.txt` with the real domain once live.

## Deploy

Push to a Git repo and import into [Vercel](https://vercel.com/new) — zero config needed for Next.js.
