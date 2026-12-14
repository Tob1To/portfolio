# Soham Kamble: Portfolio

A personal portfolio themed "The Dark Hour": a scroll story with a moon, a camera viewfinder, an editorial project and case-study grid, pixel art, an underwater look with a big roman-numeral clock, six hidden keys to find, a few more hidden things (try the Konami code, click the moon). Projects and Case Studies stay separate.

**Stack:** TanStack Start (React 19), Tailwind CSS v4, Content Collections (Markdown), Vercel.

## Run locally
```bash
pnpm install
pnpm dev
```

## Editing content
- `content/projects/*.md`: the `order` field sets display order (the first three are fixed)
- `content/case-studies/*.md`: slide images live in `public/img/cs/<name>/`
- Blog: lives on dev.to or Hashnode and is pulled in live. See "Blog" below.
- `public/img/about/soham.jpg`: your main photo (hero and About)
- `src/data/profile.ts`: CV facts (education, experience, skills, contact)
- `public/docs/`: the CV and case-study PDFs

## Notes
- Hosting is Vercel (import the repo at vercel.com/new; the build is detected automatically). Contact form: create a free form at formspree.io, add its URL as the environment variable `VITE_FORM_ENDPOINT` in Vercel and redeploy. Without it, Send opens the visitor's mail app.
- System sounds are synthesized tones and are off by default (toggle in the top bar).

## Roadmap
See `PLAN.md`.

## Blog

The Blog section pulls your latest posts from another site, so you publish there and the portfolio updates by itself.
In Vercel, open Settings > Environment Variables and add ONE of these, then redeploy:

- `VITE_DEVTO_USERNAME`: your dev.to username (e.g. `sohamkamble`)
- `VITE_HASHNODE_HOST`: your Hashnode blog address (e.g. `soham.hashnode.dev`)

With neither set, the section shows "Writing soon." The code is `src/site/blog.ts`.

## Sharing preview

Optional: set `VITE_SITE_URL` in Vercel to your site address (e.g. `https://yourname.vercel.app`) so links shared on WhatsApp, LinkedIn or X show the preview image (`public/og.png`).

## Music

A small player (bottom left) plays an original chiptune loop made live in the browser (`src/site/music.ts`), so it is royalty free. Toby Fox and Radiohead tracks are copyrighted, so they are not bundled: the player links to the official albums and can embed Spotify albums. To embed another album, add its Spotify album ID to `spotifyEmbeds` in `src/site/musicList.ts`.

## Hidden things

Konami code, clicking the moon, six hidden keys, blacklight mode (UV button or the U key), and a Caesar cipher in the footer.

## Fun Corner (visual novel)

The Fun Corner is a small visual novel (`src/site/Fun.tsx`). Its script lives in `src/site/fun.ts`.

- **Add a photo:** drop the file in `public/img/travel/`, add a line to `photos` in `src/site/data.ts` (use the photo's real width and height), then add a beat in `src/site/fun.ts` with `bg` set to that photo's id. Aspect ratios are kept as they are.
- **Add a chapter:** add an entry to `chapters` and some `beats` that use its id. Chapters marked `locked: true` show as "coming soon".

## Menu and transitions

Press M (or the Menu button) for the full-screen menu. Every section jump plays a short diagonal wipe, which is skipped when the visitor prefers reduced motion.

## Project cover art
Each project card and detail header uses an original SVG illustration from `src/site/ProjectArt.tsx` (keyed by project slug). They show the *concept* of each project, not photos or results. To add one, create a component and register it in the `ART` map. The old PNG covers are still used for the Index hover preview.

## Extra polish
- **Hero parallax:** the moon, clock, stars and pines drift slightly with the cursor (`useHeroParallax` in `src/site/Flair.tsx`). Off for touch and reduced motion.
- **Project cards** tilt in 3D with a glare on hover (desktop only).
- **Tarot tags:** each section header carries a small Persona-style arcana card (`ARCANA` map in `Flair.tsx`).
- **Warp** (Fun Corner): a gacha-style pull where every result is a real fact or photo. Edit the `pool` array in `Flair.tsx` to change items or rarity.
- **Music:** the Toby Fox artist page and In Rainbows are embedded in the dock. Add more in `src/site/musicList.ts` (`spotifyEmbeds`, kind `artist` or `album`).

## Certificates and the Code0 case study
- Certificates live in `certificates` in `src/site/data.ts` (images in `public/img/certs/`) and show in the Resume section with a lightbox. Only what is printed on each certificate is stated. The IELTS report, transcript and bonafide certificate are deliberately not on the site because they carry personal details.
- `content/case-studies/code0-product-assessment.md` is a document-style case study: its PDF is in `public/docs/` and its pages are rendered as two-page spreads in `public/img/cs/code0/`. The optional `format` field in the front matter changes the labels from slide deck to document.

## Travel photos and music
- The Fun Corner story now uses travel photos in `public/img/travel/` (listed in `photos` in `src/site/data.ts`, story in `src/site/fun.ts`). Captions only describe what is visible; edit them to name places, and add a beat in `fun.ts` for each new photo.
- Music: five original WebAudio tracks (`src/site/music.ts`), selectable in the dock. To play your own free files (for example CC0 chiptune from itch.io or OpenGameArt), put the files in `public/audio/` and add them to `fileTracks` in `src/site/musicList.ts`.
