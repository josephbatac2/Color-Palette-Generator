# DESIGN.md

Design system and visual direction for Color Palette Generator.

## Brand

- **Product**: Color Palette Generator — a professional color tool for
  designers and developers.
- **Personality**: Helpful, precise, feature-focused. Polished but not flashy.
- **Attribution**: Palette data from Kulay Canada (kulay.ca); acknowledged in
  the footer on every page.

## Color System

- **Brand identity**: green-forward. Primary CTAs and landing accents use
  green/lime/emerald gradients (`from-green-500 via-lime-500 to-emerald-500`).
- **Landing hero**: dark slate backgrounds with white text; accent gradients
  in green (primary), violet/fuchsia (secondary), red/orange and
  amber/yellow (tertiary CTAs).
- **Footer**: always dark (`from-gray-900 to-gray-800`) regardless of theme.
  Text uses precomputed light classes with verified WCAG ratios documented at
  the top of `src/components/ui/footer.tsx` (e.g. `text-gray-300` = 8:1).
  External links: blue (author), purple (changelog), green (attribution).
- **Generator header/nav**: teal active states (`bg-teal-600`), theme-aware
  light/dark surfaces.

## Typography

- System sans stack; `font-roboto` for brand name under the logo.
- Headings: bold, tight tracking (`tracking-tight`).
- Body: 150% line height; headings ~120%.

## Logo Treatment

- Appears in three places: landing hero (`w-44 h-44`), app header
  (`w-20 h-20`), footer (`w-20 h-20`).
- Each carries a soft glow via Tailwind arbitrary `drop-shadow`
  (white on dark hero/footer, teal in the app header) and a subtle
  hover scale (105%).

## Layout & Spacing

- 8px spacing system; container-width sections with generous vertical padding
  (`py-24` to `py-32` on landing sections).
- Landing: hero with animated palette bands, stats row (data-driven from
  `HARMONY_TYPES` / category counts), Top Picks of the Day, showcase grid,
  features grid, how-it-works steps.
- Curated library: responsive grid (1–4 columns) with color-coded category
  pills; each category pill has its own gradient background.

## Motion & Micro-interactions

- Hover: scale (1.02–1.05) + shadow elevation on cards and buttons.
- Landing hero: fade/slide-in on load, palette band colors rotate every few
  seconds, animated scroll hint.
- Icon micro-motions: shuffle rotate, arrow translate, wand pulse-glow.

## Components

- shadcn/ui primitives in `src/components/ui/` (Button, Card, Tabs, Badge,
  Tooltip, Slider, Select, ScrollArea).
- Domain components: HarmonySelector, CuratedPalettes, PaletteLightbox,
  AccessibilityChecker, ColorBlindnessSimulator, TopPickOfDay, Footer
  (compact + full variants).

## Accessibility

- WCAG AA/AAA contrast verified for footer text (documented ratios).
- Visible focus rings (`focus-visible:ring-2`) on interactive elements.
- Color blindness simulation (protanopia, deuteranopia, tritanopia,
  achromatopsia) and WCAG contrast checking are first-class features.
