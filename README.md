# Bakhtier Abdullaev — Portfolio

A personal portfolio built to feel like a premium software product: dark, minimal, typography-first, with a terminal boot intro that dissolves into the homepage.

**Stack:** Next.js 16 (App Router) · TypeScript · TailwindCSS v4 · shadcn/ui · Framer Motion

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
  layout.tsx            # fonts, SEO metadata, dark theme
  page.tsx              # composes sections: Hero → Projects → Skills → Now → Journey → Thoughts → Contact
  globals.css           # design tokens (near-black bg, blue accent) + glow CSS
components/
  intro-gate.tsx        # fullscreen terminal intro (once per session, Esc to skip)
  site-nav.tsx          # fixed blur nav
  reveal.tsx            # scroll-reveal + section heading primitives
  icons.tsx             # GitHub / LinkedIn brand icons
  sections/             # hero, projects, skills, now, journey, thoughts, contact
  ui/
    spotlight-card.tsx                 # GlowCard / GlowRing — cursor-tracking hover glow
    dialog.tsx                         # Read-more modal for projects & thoughts
    pulse-beams.tsx                    # animated beams (contact centerpiece)
    modern-animated-hero-section.tsx   # ScrambledText + drifting-letters backdrop
lib/
  data.ts               # ALL site content
public/
  resume.pdf            # CV
  thoughts/             # highlight PDFs
```

## Before publishing

- [ ] `metadataBase` in `app/layout.tsx` — set to your real domain (affects social-preview image URLs)
- [ ] Project card images use Unsplash placeholders (`next.config.ts` whitelists `images.unsplash.com`) — real screenshots are stronger; drop them in `public/` and point `projects[].image` at the local path

## Design notes

- Dark-only theme; tokens defined in `globals.css` (oklch, blue accent `--primary`)
- Hover glow (`spotlight-card.tsx`) tracks the cursor with element-local coordinates and one shared, rAF-batched listener — no `background-attachment: fixed`, which stalled the renderer
- Animations are 150–700ms ease-out and reveal once; everything respects `prefers-reduced-motion`
- The terminal intro shows once per browser session (`sessionStorage`), is skippable with Escape/Enter/click, and the page content is server-rendered underneath it, so SEO is unaffected

## Deploy (Vercel)

1. `npm run build` locally to catch errors first
2. Push to GitHub (`node_modules`, `.next`, `.env*`, `.vercel` are already git-ignored)
3. Import the repo at [vercel.com](https://vercel.com) — Next.js is auto-detected; no environment variables are required
