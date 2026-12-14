# AGENTS.md

Personal portfolio for Soham Kamble on TanStack Start + Tailwind v4 + Content Collections, deployed on Vercel. **See PLAN.md for remaining milestones.**

## Architecture
A single scrolling page themed **"The Dark Hour"**: midnight blue, film cameras and polaroids, pixel art, with moon motifs. Scrolling past the hero flips the page into the Dark Hour (cyan palette, scanlines, glitch headings).
- `src/routes/__root.tsx` renders `<Site />` (SSR, so all content is in the HTML). `index.tsx` and `$.tsx` render nothing; deep links (`/projects/slug`, `/case-studies/slug`, `/fun-corner/slug`, `/resume`...) are handled inside `Site`.
- `src/site/`: `Site.tsx` (state: Dark Hour, modals, shutter, Konami, deep links), `Hero.tsx` (stars, moon, title), `Sections.tsx` (About, Projects and Case Studies as a two-column editorial grid, Fun Corner polaroid wall + journal, Resume, Contact, detail modals), `Overlays.tsx` (modal, photo lightbox, viewfinder, reticle cursor, pixel art, toasts), `pixel.tsx` (hand-drawn 12x12 sprites), `hooks.ts` (scroll vars, reveal, count-up, WebAudio sounds), `data.ts` (photos, hats, facts, sprite map).
- `src/components/site/Diagrams.tsx` (SVG architectures keyed by frontmatter `diagram`) and `Markdown.tsx`.
- `src/lib/content.ts`, `src/data/profile.ts` (single source of CV facts), `content-collections.ts`.
- The previous Windows XP version is in the Git history.

## Photos
The main portrait is `public/img/about/soham.jpg` (used in the hero and About). There is no photo wall any more.

## Conventions and decisions
- Projects and Case Studies must stay separate in nav, home, listings and details.
- Project order comes from the explicit `order` field. Never sort by date.
- Never invent facts. Use `<div class="callout callout-todo">` for missing details. Label findings with `callout-observed`, `callout-reco` or `callout-projected`.
- Metrics carry their context (for example, the weapon-detection numbers are X-ray only, and mAP50 is not accuracy).
- Project covers are AI-generated illustrations and are labelled as such. Case-study visuals are rendered slides from the user's PDFs.
- Look: plain CSS in `src/styles.css`. Persona 3 and Tsukihime are mood references only (moon, midnight, clocks, keys, underwater blue). Do not draw their characters or reuse logos or artwork; all pixel art is original.
- Everything on screen must work. Sound is off by default. Respect `prefers-reduced-motion`.
- `callout-todo` boxes render as yellow sticky notes.
- Contact form: keep fields in sync with `public/contact.html`, and POST to `VITE_FORM_ENDPOINT` (mailto fallback).

## Blog
The Blog section (`Blog` in `src/site/Sections.tsx`) fetches posts client-side from dev.to (`VITE_DEVTO_USERNAME`) or Hashnode (`VITE_HASHNODE_HOST`) via `src/site/blog.ts`. Never hard-code posts.

## Certificates
Certificates are in `certificates` (`src/site/data.ts`). Do not add IELTS, transcript or bonafide documents to the public site (personal details).
