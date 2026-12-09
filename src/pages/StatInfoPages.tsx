import React from 'react';
import { ArrowLeft, Palette, Layers, Eye, CheckCircle2, Lightbulb } from 'lucide-react';
import { Button } from '../components/ui/button';
import { HARMONY_TYPES, VISION_TYPES, PALETTE_CATEGORIES } from '../constants/colorData';

interface InfoPageProps {
  onBack: () => void;
}

const pageClasses = 'min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white font-sans py-12 px-6';
const cardClasses = 'backdrop-blur-xl bg-black/40 rounded-3xl border border-white/20 p-8 shadow-2xl max-w-3xl mx-auto';
const sectionTitle = 'text-2xl font-semibold text-white mt-10 mb-4';
const bodyText = 'text-gray-200 leading-relaxed mb-4';
const bulletWrap = 'space-y-3 text-gray-200 mb-6';
const bulletIcon = 'text-green-400 mt-1 shrink-0';

const BackHeader: React.FC<{ onBack: () => void; icon: React.ReactNode; title: string; tagline: string }> = ({ onBack, icon, title, tagline }) => (
  <header className="mb-8">
    <Button
      onClick={onBack}
      variant="outline"
      size="sm"
      className="mb-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
    >
      <ArrowLeft className="w-4 h-4 mr-2" />
      Back to App
    </Button>
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-lime-600 flex items-center justify-center shadow-lg shadow-green-500/25">
        {icon}
      </div>
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">{title}</h1>
        <p className="text-gray-300">{tagline}</p>
      </div>
    </div>
  </header>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className={bulletWrap}>
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <CheckCircle2 className={bulletIcon} size={18} aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const CuratedPalettesInfo: React.FC<InfoPageProps> = ({ onBack }) => (
  <div className={pageClasses}>
    <div className={cardClasses}>
      <BackHeader
        onBack={onBack}
        icon={<Layers className="w-6 h-6 text-white" aria-hidden="true" />}
        title="Curated Palettes"
        tagline="A hand-tuned library of ready-made color combinations"
      />

      <p className={bodyText}>
        Curated palettes are pre-made sets of five colors that our team has selected, named, and
        organized by theme. Instead of starting from a blank canvas, you can browse a library of
        thousands of professional combinations, preview them instantly, and put them straight to
        work in your own designs.
      </p>

      <h2 className={sectionTitle}>What you'll find in the library</h2>
      <p className={bodyText}>
        The library is organized into categories so you can shop by mood, season, or structure.
        Every category has its own color-coded filter pill, and the number on each pill tells you
        exactly how many palettes live inside. Current categories include:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 mb-6">
        {PALETTE_CATEGORIES.filter(c => c.name !== 'All Palettes').map((c) => (
          <div key={c.name} className="flex items-center justify-between border-b border-white/10 py-1.5 text-sm">
            <span className="text-gray-200">{c.name}</span>
            <span className="text-gray-400 tabular-nums">{c.count.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <h2 className={sectionTitle}>How the palettes are made</h2>
      <Bullets items={[
        "Hand-picked sets: our top picks and seasonal collections are chosen by people, with names to match the feeling they evoke.",
        "Deterministic generation: harmony-based categories are produced by a seeded algorithm, which means the library is identical for every visitor on every visit — no random reshuffling of what you saw yesterday.",
        "Theory-backed structure: harmony categories such as Complementary, Triadic, and Compound are built on the geometry of the color wheel, so every palette is balanced by construction.",
      ]} />

      <h2 className={sectionTitle}>Working with a palette</h2>
      <Bullets items={[
        "Click any palette card to open a full-screen preview showing the colors large, with hex codes and a detail view.",
        "Use \"Use This Palette\" to load the colors straight into the generator, where you can tweak them, check accessibility, and simulate color blindness.",
        "Save the palettes you love to your personal collection in the Saved tab, where they stay for quick access.",
        "Copy individual color values in HEX, RGB, HSL, CMYK, and OKLCH from the Color Values card.",
        "Popular palettes display a view count once they've been opened by enough visitors, so trending combinations stand out naturally.",
      ]} />

      <h2 className={sectionTitle}>New arrivals</h2>
      <p className={bodyText}>
        Fresh palettes carry a NEW badge so you can spot the latest additions at a glance. We
        regularly expand the library — recent checkpoints added dedicated Compound, Accented
        Analogous, Dyadic, Tonal, and Polychromatic collections, each with its own browse filter.
      </p>

      <div className="flex items-start gap-3 mt-8 p-4 rounded-2xl bg-green-500/10 border border-green-500/30">
        <Lightbulb className="text-green-300 shrink-0 mt-0.5" size={20} aria-hidden="true" />
        <p className="text-sm text-gray-200">
          Tip: press "Show me a random palette" on the landing page for an instant spark of
          inspiration — it pulls a surprise combination from the showcase collection.
        </p>
      </div>
    </div>
  </div>
);

const harmonyDetails: Record<string, { geometry: string; mood: string; useCases: string }> = {
  monochromatic: {
    geometry: 'One single hue extended into five steps of lightness — from deep shades to pale tints. No other hue is invited to the party.',
    mood: 'Cohesive, elegant, calm, and unmistakably unified. Monochromatic palettes feel intentional and restful because the eye is never asked to reconcile competing hues.',
    useCases: 'Minimalist branding, editorial layouts, luxury packaging, dashboards, and anywhere a quiet, sophisticated look is the goal.',
  },
  analogous: {
    geometry: 'Three to five hues sitting side by side on the color wheel, typically within about 45 degrees of each other.',
    mood: 'Serene and natural — these are the color transitions you see in sunsets, autumn leaves, and ocean shallows. Low tension, high flow.',
    useCases: 'Landscape-inspired artwork, wellness brands, nature photography overlays, and interfaces that should feel gentle and approachable.',
  },
  complementary: {
    geometry: 'Two hues sitting directly opposite each other on the color wheel — 180 degrees apart.',
    mood: 'Maximum contrast and vibrancy. Each color makes the other look more intense, which is exciting but demands restraint: let one hue dominate.',
    useCases: 'Calls to action, sports branding, food packaging, and anywhere you need energy and instant visual pop.',
  },
  'split-complementary': {
    geometry: 'A base hue plus the two hues flanking its exact opposite — a complement with its sharp edge softened into a 150/210-degree pair.',
    mood: 'Nearly as vivid as complementary, but with more nuance and less visual tension. You get contrast plus a little breathing room.',
    useCases: 'Landing pages, posters, and brands that want punch without the confrontational edge of a straight complement.',
  },
  triadic: {
    geometry: 'Three hues spaced evenly around the wheel at 120-degree intervals, forming a perfect triangle.',
    mood: 'Rich, balanced, and playful. The even spacing means no hue dominates by geometry alone, giving vibrant palettes that still feel fair.',
    useCases: "Children's products, creative tools, festivals, and playful tech brands that want variety without chaos.",
  },
  tetradic: {
    geometry: 'Two complementary pairs arranged as a rectangle on the wheel — four hues at varied intervals.',
    mood: 'The richest of the classic schemes. Wonderful variety, but the hardest to balance: pick one dominant color and let the other three support it.',
    useCases: 'Illustration systems, data visualization with distinct categories, and bold lifestyle branding.',
  },
  square: {
    geometry: 'Four hues spaced at exact 90-degree intervals around the wheel.',
    mood: 'Balanced and vibrant with an even, democratic spread. Feels orderly where tetradic feels dynamic.',
    useCases: 'Infographics, game interfaces, event branding, and anywhere a set of equals needs to feel fair and lively.',
  },
  compound: {
    geometry: 'A base hue, its exact opposite, plus the two neighbors of that opposite — an irregular four-hue scheme.',
    mood: 'Rich contrast with a natural, lived-in feel. Less symmetric than tetradic or square, so it reads as sophisticated rather than mechanical.',
    useCases: 'Editorial design, interior-inspired palettes, boutique branding, and modern web layouts that want depth without stiffness.',
  },
  'accented-analogous': {
    geometry: 'A family of neighboring hues plus exactly one hue from the opposite side of the wheel, used sparingly as an accent.',
    mood: 'Calm and harmonious with a single bold exclamation point. The accent draws the eye precisely where you want it.',
    useCases: 'Photography color grading, premium websites, and interfaces where one element (a button, a badge) must stand out.',
  },
  dyadic: {
    geometry: 'Two hues separated by only a small step — typically 15 to 30 degrees — the tightest two-hue pairing on the wheel.',
    mood: 'Subtle, intimate, and refined. The difference between the two hues is felt more than seen, like a whisper of variation.',
    useCases: 'Print and textile design, fine stationery, high-end fashion palettes, and quiet luxury branding.',
  },
  tonal: {
    geometry: 'Multiple different hues that all share the same lightness and a muted, shared saturation — the inverse of monochromatic.',
    mood: 'Muted, dusty, and sophisticated. Because lightness is constant, no color shouts; the result feels mature and lived-in.',
    useCases: 'Interior design mood boards, artisanal packaging, historical or vintage aesthetics, and calm productivity apps.',
  },
  polychromatic: {
    geometry: 'Five hues scattered across the color wheel with no formal geometric relationship.',
    mood: 'Eclectic, energetic, and unapologetically playful. The joy is in the clash — these palettes celebrate color for color\'s sake.',
    useCases: 'Festivals, streetwear, creative portfolios, celebratory campaigns, and anything that wants to feel alive and irreverent.',
  },
};

export const HarmonyTypesInfo: React.FC<InfoPageProps> = ({ onBack }) => (
  <div className={pageClasses}>
    <div className={cardClasses}>
      <BackHeader
        onBack={onBack}
        icon={<Palette className="w-6 h-6 text-white" aria-hidden="true" />}
        title="Harmony Types"
        tagline="The color theory behind every palette this tool generates"
      />

      <p className={bodyText}>
        Color harmony is the idea that certain combinations of hues are pleasing to the human eye
        because of where they sit on the color wheel. Every harmony type is a different geometric
        recipe: pick a starting color, apply the recipe, and you get a set of colors guaranteed to
        relate to each other in a predictable, pleasing way. This app implements {HARMONY_TYPES.length} harmony
        types — one of the most complete collections you'll find in a browser tool.
      </p>

      <h2 className={sectionTitle}>How to use them</h2>
      <Bullets items={[
        "Open the generator and choose a harmony type from the list (or the quick-pick buttons).",
        "Pick a base color — the wheel recipe is applied from that color outward.",
        "Your palette regenerates instantly whenever you change either the harmony or the base color, so you can explore one base color through all twelve recipes in seconds.",
      ]} />

      <h2 className={sectionTitle}>The full collection</h2>
      <div className="space-y-5 mb-6">
        {HARMONY_TYPES.map((h) => {
          const d = harmonyDetails[h.type];
          return (
            <div key={h.type} className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-2">{h.name}</h3>
              <p className="text-sm text-gray-300 mb-2"><span className="text-green-300 font-medium">The math:</span> {d.geometry}</p>
              <p className="text-sm text-gray-300 mb-2"><span className="text-green-300 font-medium">The feel:</span> {d.mood}</p>
              <p className="text-sm text-gray-300"><span className="text-green-300 font-medium">Great for:</span> {d.useCases}</p>
            </div>
          );
        })}
      </div>

      <h2 className={sectionTitle}>Choosing the right harmony</h2>
      <Bullets items={[
        "Want calm and safe? Start with Monochromatic, Analogous, or Tonal.",
        "Want energy and contrast? Reach for Complementary, Split-Complementary, or Compound.",
        "Want balance and variety? Triadic, Tetradic, and Square spread color evenly.",
        "Want one element to pop? Accented Analogous gives you a calm base with a single bold accent.",
        "Want subtle sophistication? Dyadic and Tonal are the connoisseur's choices.",
        "Want pure play? Polychromatic throws the rulebook (deliberately) out the window.",
      ]} />

      <div className="flex items-start gap-3 mt-8 p-4 rounded-2xl bg-green-500/10 border border-green-500/30">
        <Lightbulb className="text-green-300 shrink-0 mt-0.5" size={20} aria-hidden="true" />
        <p className="text-sm text-gray-200">
          Pro tip: there are no wrong answers. Generate the same base color in several harmonies and
          compare — the one that matches your project's mood is the right one.
        </p>
      </div>
    </div>
  </div>
);

export const VisionTypesInfo: React.FC<InfoPageProps> = ({ onBack }) => (
  <div className={pageClasses}>
    <div className={cardClasses}>
      <BackHeader
        onBack={onBack}
        icon={<Eye className="w-6 h-6 text-white" aria-hidden="true" />}
        title="Vision Types"
        tagline="See your palettes through the eyes of color blind visitors"
      />

      <p className={bodyText}>
        Roughly 1 in 12 men and 1 in 200 women experience some form of color vision deficiency.
        Colors that look beautifully distinct to you may collapse into indistinguishable shades for
        them — which is why testing your palette against different vision types is a core part of
        inclusive design, not an optional extra.
      </p>

      <h2 className={sectionTitle}>What the simulator does</h2>
      <p className={bodyText}>
        The Color Vision Simulator renders your palette exactly as it would appear to someone with
        each type of color vision deficiency. It applies the scientifically documented cone-response
        curves for each condition to every color in your palette, side by side, so you can spot
        problems before your audience does.
      </p>

      <h2 className={sectionTitle}>The vision types explained</h2>
      <div className="space-y-5 mb-6">
        {VISION_TYPES.map((v) => (
          <div key={v.type} className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-2">{v.name}</h3>
            {v.type === 'normal' && (
              <p className="text-sm text-gray-300">
                The baseline: standard trichromatic vision with all three cone types (red, green,
                and blue) working normally. Use this view as your reference point when comparing
                the simulations against it.
              </p>
            )}
            {v.type === 'deuteranopia' && (
              <p className="text-sm text-gray-300">
                Green-blind vision, caused by a missing or faulty M-cone. It's the most common form
                of color blindness, affecting roughly 1–2% of men. Greens, yellows, oranges, and
                reds flatten toward each other, so palettes leaning on those distinctions can fail
                quietly for this audience.
              </p>
            )}
            {v.type === 'protanopia' && (
              <p className="text-sm text-gray-300">
                Red-blind vision, caused by a missing or faulty L-cone, affecting roughly 1% of men.
                Reds darken dramatically and red-green distinctions vanish. Palettes that pair a
                deep red with dark green can become a single muddy tone in this view.
              </p>
            )}
            {v.type === 'tritanopia' && (
              <p className="text-sm text-gray-300">
                Blue-blind vision, caused by a missing or faulty S-cone. It's very rare, affecting
                well under 1% of the population. Blues and greens drift toward teal, and yellows can
                look pink or gray. Blue-yellow pairs are the ones to watch here.
              </p>
            )}
            {v.type === 'achromatopsia' && (
              <p className="text-sm text-gray-300">
                Complete color blindness — the world is seen entirely in shades of gray, with no hue
                perception at all. It's very rare, affecting roughly 1 in 30,000 people. Only
                lightness differences survive, so a palette that still reads clearly in this view is
                robust for virtually every form of color vision.
              </p>
            )}
          </div>
        ))}
      </div>

      <h2 className={sectionTitle}>A note on complete color blindness</h2>
      <p className={bodyText}>
        Achromatopsia — seeing the world entirely in shades of gray — is included as a fifth
        simulation view. If your palette still reads clearly in grayscale, it's robust for
        virtually every form of color vision.
      </p>

      <h2 className={sectionTitle}>Pair it with the accessibility checker</h2>
      <Bullets items={[
        "Run the Color Vision Simulator to see how hues survive each vision type.",
        "Run the Accessibility Report to check WCAG contrast ratios for every color pairing in your palette.",
        "A palette that passes both is one you can ship with confidence: distinguishable for color blind users and readable for low-vision users.",
      ]} />

      <div className="flex items-start gap-3 mt-8 p-4 rounded-2xl bg-green-500/10 border border-green-500/30">
        <Lightbulb className="text-green-300 shrink-0 mt-0.5" size={20} aria-hidden="true" />
        <p className="text-sm text-gray-200">
          Remember: never rely on color alone to convey meaning. Pair color with icons, labels, or
          patterns and your design becomes accessible to everyone, regardless of vision.
        </p>
      </div>
    </div>
  </div>
);
