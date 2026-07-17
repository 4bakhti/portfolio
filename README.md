# Bakhtier Abdullaev — Portfolio

A personal portfolio built to feel like a premium software product: dark, minimal, typography-first, with a terminal boot intro that dissolves into the homepage.

**Stack:** Next.js (App Router) · TypeScript · TailwindCSS v4 · shadcn/ui · Framer Motion

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content — one file

Everything on the site (hero, journey timeline, project case studies, skills, articles, the Now page, contact links) lives in **`lib/data.ts`**. Edit that file; no component changes needed.

Things to fill in before publishing:

- [ ] `site.github` / `site.linkedin` — replace with your real profile URLs
- [ ] Drop your resume at `public/resume.pdf` (the Resume buttons link to `/resume.pdf`)
- [ ] `articles[].url` — currently `#` placeholders; point them at real posts
- [ ] `projects[].github` — point each project at its actual repository
- [ ] `metadataBase` in `app/layout.tsx` — set your real domain
- [ ] Review the journey copy — it was drafted from a short bio, make it yours

## Structure

```
app/
  layout.tsx            # fonts, SEO metadata, dark theme
  page.tsx              # composes all sections
  globals.css           # design tokens (near-black bg, blue accent)
components/
  intro-gate.tsx        # fullscreen terminal intro (once per session, Esc to skip)
  site-nav.tsx          # fixed blur nav
  reveal.tsx            # scroll-reveal + section heading primitives
  icons.tsx             # GitHub / LinkedIn brand icons
  sections/             # hero, journey, projects, skills, writing, now, contact
  ui/
    pulse-beams.tsx                    # animated beams (contact centerpiece)
    modern-animated-hero-section.tsx   # ScrambledText + drifting-letters backdrop
lib/
  data.ts               # ALL site content
```

## Design notes

- Dark-only theme; tokens defined in `globals.css` (oklch, blue accent `--primary`)
- Animations are 150–700ms ease-out, scroll-reveal once — and everything respects `prefers-reduced-motion`
- The terminal intro shows once per browser session (`sessionStorage`), is skippable with Escape/Enter/click, and the page content is server-rendered underneath it, so SEO is unaffected
