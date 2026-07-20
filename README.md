# Bakhtier Abdullaev — Portfolio

A personal portfolio built to feel like a premium software product: a **liquid-glass** interface — translucent, backdrop-blurred surfaces floating over an ambient aurora — with a terminal boot intro that dissolves into the homepage.

**Stack:** Next.js 16 (App Router) · TypeScript · TailwindCSS v4 · shadcn/ui + Base UI · Framer Motion

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (run before deploying)
```

All commands run from the project root (`portfolio/`), where `package.json` lives — not from `app/`.

## Editing content — one file

Everything on the site (hero, projects, skills, the Now snapshot, journey timeline, reading notes, contact links) lives in **`lib/data.ts`**. Edit that file; no component changes needed.

- `site` — name, role, description, and the email / GitHub / LinkedIn / resume links used across the site
- `scramblePhrases` — the animated line above the name
- `projects` — case studies rendered as preview cards; the full write-up opens in a dialog
- `thoughts` — reading notes on papers and articles, each with sections, tags, optional external links, and an optional highlights PDF
- `journey`, `skillGroups`, `now` — timeline, skills, and the "what I'm doing now" snapshot

## Projects & Thoughts — preview + dialog

Both sections show a grid of compact preview cards. Only the first **3** are visible; a **"View all"** button reveals the rest. Each card has a **Read more** button that opens the full case study / notes in a dialog (`components/ui/dialog.tsx`). Add a 4th+ entry to either array and the "View all" toggle appears automatically.

## Assets

- `public/resume.pdf` — the CV linked by every Resume button
- `public/thoughts/*.pdf` — annotated highlight PDFs linked from the reading-note dialogs

## Structure

```
app/
  layout.tsx            # fonts, SEO metadata, dark theme, aurora backdrop
  page.tsx              # composes sections: Hero → Projects → Skills → Now → Journey → Thoughts → Contact
  globals.css           # design tokens (deep-green base, blue accent) + .glass / .aurora + glow CSS
components/
  intro-gate.tsx        # fullscreen terminal intro (once per session, Esc to skip)
  site-nav.tsx          # floating glass pill nav with bordered links
  reveal.tsx            # scroll-reveal + section heading primitives
  icons.tsx             # GitHub / LinkedIn brand icons
  sections/             # hero, projects, skills, now, journey, thoughts, contact
  ui/
    liquid-button.tsx                  # LiquidButton — glass button w/ SVG displacement refraction
    spotlight-card.tsx                 # GlowCard / GlowRing — cursor-tracking hover glow
    dialog.tsx                         # Read-more modal for projects & thoughts (frosted glass)
    pulse-beams.tsx                    # animated beams (contact centerpiece)
    modern-animated-hero-section.tsx   # ScrambledText + drifting-letters backdrop
lib/
  data.ts               # ALL site content
public/
  resume.pdf            # CV
  thoughts/             # highlight PDFs
```

## Design notes — liquid glass

- **Dark-only theme**; tokens defined in `globals.css` (oklch). Base is a deep green (`--background`), the accent (`--primary`) is blue, and the surface tokens (`--card`, `--muted`, `--accent`, `--border`) are translucent white so panels read as frosted glass. Radius is generous (`--radius: 1rem`).
- **`.aurora`** is a fixed, full-viewport gradient backdrop in the root layout — it gives the glass surfaces something to blur and refract. **`.glass`** is the reusable frosted-surface utility (`backdrop-filter: blur(20px) saturate(150%)` + a light-catching top rim).
- **`LiquidButton`** (`ui/liquid-button.tsx`) uses an SVG `feTurbulence` + `feDisplacementMap` filter as a `backdrop-filter` for a true refraction effect. That specific effect is **Chromium-only**; Firefox/Safari gracefully fall back to plain glass. Hover uses brightness (not scale) so the expensive filter isn't re-rasterized each frame.
- **Hover glow** (`spotlight-card.tsx`) tracks the cursor with element-local coordinates and one shared, rAF-batched listener — no `background-attachment: fixed`, which stalled the renderer.
- **In-page nav** anchors are offset with `scroll-padding-top` on `<html>` (via `scroll-pt-16`) so jumps land clear of the fixed nav — one rule for every nav link, no per-section `scroll-margin`.
- **Motion** is 150–700 ms ease-out and reveals once; everything respects `prefers-reduced-motion`.
- The **terminal intro** shows once per browser session (`sessionStorage`), is skippable with Escape / Enter / click, and the page content is server-rendered underneath it, so SEO is unaffected.

## Before publishing

- [ ] `metadataBase` in `app/layout.tsx` — set to your real domain (affects social-preview image URLs)
- [ ] Project card images use Unsplash placeholders (`next.config.ts` whitelists `images.unsplash.com`) — real screenshots are stronger; drop them in `public/` and point `projects[].image` at the local path

## Deploy (Vercel)

1. `npm run build` locally to catch errors first
2. Push to GitHub (`node_modules`, `.next`, `.env*`, `.vercel` are already git-ignored)
3. Import the repo at [vercel.com](https://vercel.com) — Next.js is auto-detected; no environment variables are required
