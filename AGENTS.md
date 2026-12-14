# AGENTS.md

Personal portfolio for Soham Kamble on TanStack Start + Tailwind v4 + Content Collections, deployed on Vercel. **See PLAN.md for remaining milestones.**

## Architecture
The whole site is a **Windows XP desktop** ("SOHAM-PC") in one React shell. Every URL renders the same desktop and opens the matching window (`src/xp/deeplink.ts`).
- `src/routes/__root.tsx` renders `<XPApp initialPath>` plus an sr-only SEO block (name, summary, project and case-study links) and `<noscript>`. `index.tsx` and `$.tsx` render nothing; the shell does the work.
- `src/xp/`: `store.tsx` (window manager: reducer + context), `Shell.tsx` (boot, login, desktop, screensaver, Konami BSOD), `Desktop`, `Taskbar`, `StartMenu`, `Window`, `Screens`, `ui.tsx` (menus, tabs, tooltips), `icons.tsx` (hand-drawn SVG sprite), `wallpapers.tsx` (original SVG), `sound.ts` (synth tones, off by default), `appMeta.ts` (window sizes), `appComponents.tsx` (AppId → component).
- `src/xp/fs.ts`: the **virtual file system** (My Computer, C:\Projects, Case Studies, My Documents, Fun Corner, Recycle Bin…) generated from the real content. `launch.ts` is the registry behind desktop icons, Start menu, Run and cmd.
- `src/xp/apps/`: Explorer, Viewer (IE-style, projects and case studies), About (System Properties), Resume, Contact (Outlook Express, POSTs to `/contact.html`), Photos (Picture and Fax Viewer, used for Fun Corner photos and case-study slides), Notepad (posts, readme), Paint, Minesweeper, Cmd, and `Small.tsx` (Search, Run, Control Panel, Display, Sounds, Date/Time, Properties, MsgBox).
- `src/components/site/Diagrams.tsx`: SVG architecture diagrams keyed by the frontmatter `diagram` field. `Markdown.tsx` renders content.
- `src/lib/content.ts`: sorted collections, `cdn()` (Netlify Image CDN in production, original files in dev), Markdown helpers.
- `src/data/profile.ts`: the single source of CV facts. `content-collections.ts`: schemas.

## Fun Corner photos
Photos are the user's own and are never stock or generated. Drop files into `src/assets/fun/` (optional `captions.json`). `src/xp/photos.ts` globs them at build time. They show at original quality and aspect ratio.

## Conventions and decisions
- Projects and Case Studies must stay separate in nav, home, listings and details.
- Project order comes from the explicit `order` field. Never sort by date.
- Never invent facts. Use `<div class="callout callout-todo">` for missing details. Label findings with `callout-observed`, `callout-reco` or `callout-projected`.
- Metrics carry their context (for example, the weapon-detection numbers are X-ray only, and mAP50 is not accuracy).
- Project covers are AI-generated illustrations and are labelled as such. Case-study visuals are rendered slides from the user's PDFs.
- Look: Luna Blue, grey UI and green accents, defined as CSS in `src/styles.css` (no Tailwind preflight). Do not use Windows 7/Aero, glass, macOS or modern SaaS styling. No Microsoft artwork is bundled; icons and wallpapers are original.
- Everything on screen must work. No decorative controls.
- `callout-todo` boxes render as XP yellow notes; posts with `placeholder: true` show in `C:\\Fun Corner\\Notes\\Drafts`.
- Contact form: keep fields in sync with `public/contact.html`, and POST to `VITE_FORM_ENDPOINT` (mailto fallback).
