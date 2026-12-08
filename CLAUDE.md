# Steel City Retaining Walls — website

Marketing site for Steel City Retaining Walls LLC (Pittsburgh South Hills). Goal: turn visitors into estimate requests (form + phone calls).

## Stack
Next.js 15 (App Router, static where possible) · Tailwind CSS 4 · TypeScript · deployed on Vercel at steelcitywalls.com. Fonts are self-hosted via @fontsource (Barlow, Barlow Condensed). No database.

## Where things live
- `src/lib/site.ts` — business info (phone, email, HIC #), services, towns, FAQs, process steps. Change copy here first.
- `public/projects/<slug>/` — **one folder per job.** Photos (shown in filename order: 01-, 02-…), optional `.mp4`, and `project.json` (title, town, date, featured, order, cover, summary, story, specs, captions). `src/lib/projects.ts` reads these at build time; pages appear automatically at `/projects/<slug>`, on `/projects`, and on the homepage.
- `src/components/Sections.tsx` — homepage sections (also used by town pages).
- `src/components/PhotoStream.tsx` — project photo grid + full-screen viewer.
- `src/app/retaining-walls/[town]/` — one SEO landing page per town in `site.ts`.
- `src/app/api/quote/route.ts` — form handler, emails leads via Resend (env: RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL).

## Adding a new project
1. Create `public/projects/<town>-<what>/` (e.g. `bethel-park-patio`).
2. Resize photos to ~2000px on the long side, JPG quality ~80, and name them `01-…jpg`, `02-…jpg`. Convert phone video (.mov/HEVC) to H.264 .mp4, no audio, under ~5 MB.
3. Copy a `project.json` from another project and edit it. Only `featured: true` on one project at a time (that one shows on the homepage).

## Covers and the share card
- A tall phone photo as a cover gets cropped in wide boxes. Set `"coverPosition": "50% 28%"` in `project.json` to choose what stays in frame.
- `src/app/opengraph-image.jpg` is the picture shown when the link is shared (kept under ~150 KB so every messaging app shows it). If the phone number or hero photo changes, make a new one at 1200×630.

## Design rules
- Ink `#17191c`, paper `#f4f2ee`, gold `#f2b705` — gold only for primary buttons and small accents.
- Square corners, hairline rules, real photos. Avoid icon-card grids, gradients-as-decoration, emoji, and stock photos.
- Never present someone else's photos as our work. No invented reviews, stats or testimonials.
- PA HIC number must stay visible on the site (PA contractor advertising rule).

## Commands
`npm run dev` (localhost:3000) · `npm run build` (must pass before pushing) · `npm run lint`
