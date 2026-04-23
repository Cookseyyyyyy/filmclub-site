# Careers in Film — Film Club teaching site

A long-scroll, cinematic teaching aid built from the *Careers in Film – Primary* PowerPoint, rebuilt as a React + Vite + TypeScript site for use in a weekly film club for 10–11 year-olds.

## Quick start

```bash
npm install
npm run extract-media   # one-shot: copies videos/posters out of .tmp-pptx into public/media
npm run dev
```

Open the printed URL on the classroom screen and scroll. Click the amber **Reveal** buttons to surface answers/stats at your own pace.

## Scripts

- `npm run dev` — run locally
- `npm run build` — production build (note: ~50 MB of bundled video; intended for local lesson use)
- `npm run preview` — preview the production build
- `npm run typecheck` — `tsc --noEmit`
- `npm run extract-media` — re-extract media from `.tmp-pptx/` into `public/media/`

## Editing the lesson

All scene content lives in `src/data/sections.ts` (a typed discriminated union). Add or reorder sections without touching components.

Stage/job lists are in `src/data/stages.ts`.
