# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project Overview

Color Palette Generator — a Vite + React 18 + TypeScript single-page app for
creating, curating, and browsing color palettes. Uses Supabase for palette
view tracking. Deployed to https://colourpalettes.techhive.net.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build (verify before finishing any change)
- `npm run lint` — ESLint
- `npm run preview` — preview the production build

## Architecture Notes

- **Two surfaces**: a palette generator (base color + harmony type) and a
  curated palette library with category filters.
- **Harmony engine**: `ColorHarmony` union in `src/types/color.ts` drives
  generation in `ColorUtils.generateHarmony` (`src/utils/colorUtils.ts`).
- **Adding a harmony type touches five places** — keep all in sync:
  1. `src/types/color.ts` (union type)
  2. `src/utils/colorUtils.ts` (generation switch)
  3. `src/constants/colorData.ts` (`HARMONY_TYPES` — landing stats read the count)
  4. `src/components/ui/harmony-selector.tsx` (harmony list)
  5. `src/components/ColorPaletteGenerator.tsx` (quick-pick buttons)
- **Curated palettes**: static arrays + seeded runtime generators in
  `src/utils/harmonyPalettes.ts` and `src/utils/paletteGenerator.ts`, merged
  in `src/components/ui/curated-palettes.tsx`. New categories need a pill
  entry and a filter branch there to be browsable.
- **Footers**: two variants in `src/components/ui/footer.tsx` (`compact` for
  the converter page, `full` elsewhere). Content changes must be applied to
  both. The footer is always dark — use the precomputed light text classes.
- **Kulay Canada attribution** (kulay.ca) is required attribution for palette
  data — present in both footer variants and the README. Do not remove.
- **View tracking**: `src/hooks/usePaletteViews.ts` batches increments to the
  Supabase `palette_views` table every 5 seconds.

## Versioning & Checkpoints

Version lives in `package.json` and is displayed in both footer variants
(linked to `/changelog`). At each checkpoint:

- Append to `CHANGELOG.md` (internal: full technical detail, paths, code).
- Append to `src/pages/Changelog.tsx` (public: high-level, NO file paths —
  this is user-facing and must not expose internals).
- Append matching RSS items to `public/changelog/rss.xml` and
  `public/changelog/rss` (description bullets must match the public page).
- Refresh dates in `public/sitemap.xml`, `public/robots.txt`,
  `public/llms.txt`, and the README version badge.
- Never delete or rewrite prior changelog entries — append only.

## Conventions

- Dark-contrast text classes in the footer are precomputed with verified WCAG
  ratios documented at the top of the file — don't improvise colors there.
- Seeded PRNG (mulberry32) used for deterministic palette generation; keep
  seeds stable so palettes don't change between visits.
- shadcn/ui components in `src/components/ui/`; Lucide icons.
