# Portfolio plan

The site was redesigned as "The Dark Hour" scroll story (see AGENTS.md). Steps 1-8 describe the content work, which was kept; the presentation layer is `src/site/`.

1. ✅ Design system (blue/black palette, Fraunces/Manrope/DM Mono), shared header/footer, 404
2. ✅ CV data module (`src/data/profile.ts`) and Content Collections schemas
3. ✅ Home page: hero, highlights, project/case-study/Fun Corner previews, contact block
4. ✅ Projects: listing (fixed order: Smart Helmet, Weapon Detection, AI Research Assistant, then Marine Channel, Solar EV) and detail pages with metrics, caveats and architecture diagrams
5. ✅ Case Studies: JourneyQ, Marine Collagen CRO, ReGeneva, ONCORA, with slide galleries and PDF decks
6. ✅ Fun Corner: scrapbook listing, category filter, post pages, 8 starter posts (some placeholders)
7. ✅ About page with photo/gallery placeholders
8. ✅ Resume page from CV data, with PDF download and in-browser view (basic styling)
9. ✅ Contact: Outlook Express window with email/LinkedIn/GitHub, checks `response.ok`. ⏳ Confirm the first real submission arrives once deployed on Vercel (Forms enabled)
10. ✅ `tsc --noEmit` and `pnpm build` clean. ⏳ Click through once on the deployed site
11. ✅ Resume viewer (print, PDF). ⏳ Compress the PNG covers and slides
12. ⏳ Content from Soham: more photos and captions (`src/site/data.ts`), patent number, thermal/fusion details, Marine Channel and Solar EV results, and any additional projects (band-gap ML, gesture car, Unity game) only if confirmed
