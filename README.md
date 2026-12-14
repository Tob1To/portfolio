# Soham Kamble: Portfolio

A personal portfolio themed "The Dark Hour": a scroll story with a moon, a camera viewfinder, a polaroid wall you can drag around, an editorial project and case-study grid, pixel art, an underwater look with a big roman-numeral clock, six hidden keys to find, a pixel shiba inu and a few more hidden things (try the Konami code, click the moon, pet the shiba). Projects and Case Studies stay separate.

**Stack:** TanStack Start (React 19), Tailwind CSS v4, Content Collections (Markdown), Vercel.

## Run locally
```bash
pnpm install
pnpm dev
```

## Editing content
- `content/projects/*.md`: the `order` field sets display order (the first three are fixed)
- `content/case-studies/*.md`: slide images live in `public/img/cs/<name>/`
- `content/fun-corner/*.md`: add a file to publish a post (shows under `C:\Fun Corner\Notes`)
- `public/img/fun/` and `photos` in `src/site/data.ts`: your polaroid wall photos
- `src/data/profile.ts`: CV facts (education, experience, skills, contact)
- `public/docs/`: the CV and case-study PDFs

## Notes
- Hosting is Vercel (import the repo at vercel.com/new; the build is detected automatically). Contact form: create a free form at formspree.io, add its URL as the environment variable `VITE_FORM_ENDPOINT` in Vercel and redeploy. Without it, Send opens the visitor's mail app.
- System sounds are synthesized tones and are off by default (toggle in the top bar).

## Roadmap
See `PLAN.md`.
