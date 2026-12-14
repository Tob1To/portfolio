# Soham Kamble: Portfolio

A personal portfolio presented as a **Windows XP desktop**: boot and login screens, draggable windows, Start menu, taskbar, Explorer, an IE-style reader for Projects and Case Studies, Picture and Fax Viewer for slides and photos, Outlook Express for Contact, plus Notepad, Paint, Minesweeper and a Command Prompt. Projects and Case Studies stay separate folders. Every URL (`/projects/slug`, `/resume`, …) opens the matching window, and it works on mobile.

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
- `src/assets/fun/`: **drop your own Fun Corner photos here**, with an optional `captions.json`
- `src/data/profile.ts`: CV facts (education, experience, skills, contact)
- `public/docs/`: the CV and case-study PDFs

## Notes
- Hosting is Vercel (import the repo at vercel.com/new; the build is detected automatically). Contact form: create a free form at formspree.io, add its URL as the environment variable `VITE_FORM_ENDPOINT` in Vercel and redeploy. Without it, Send opens the visitor's mail app.
- System sounds are synthesized tones and are off by default (Control Panel → Sounds, or the tray speaker).
- Easter eggs are left for you to find. Try the Konami code, the Recycle Bin and the Command Prompt.

## Roadmap
See `PLAN.md`.
