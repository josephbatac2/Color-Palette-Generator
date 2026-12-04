import React from 'react';
import { ArrowLeft, Rss } from 'lucide-react';
import { Button } from '../components/ui/button';

export const Changelog: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white font-sans py-12 px-6">
      <div className="max-w-3xl mx-auto backdrop-blur-xl bg-black/40 rounded-3xl border border-white/20 p-8 shadow-2xl">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 pb-6 border-b border-white/10 gap-4">
          <div>
            <Button
              onClick={onBack}
              variant="outline"
              size="sm"
              className="mb-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Button>
            <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Changelog</h1>
            <p className="text-gray-300">Discover all the recent updates and improvements.</p>
          </div>
          
          <a
            href="/changelog/rss"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 hover:bg-orange-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-orange-400"
            aria-label="Subscribe to this feed"
          >
            <Rss className="w-4 h-4" />
            <span className="text-sm font-medium">Subscribe to this feed</span>
          </a>
        </header>

        <main className="space-y-12">
          {/* v1.7.0 - December 4, 2026 */}
          <section id="v1.7.0">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.7.0</h2>
              <time className="text-sm text-green-300 font-medium">December 4, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Two New Harmony Types:</strong> The palette generator now supports Compound and Accented Analogous harmonies. Compound blends a base color with its opposite plus two neighboring shades for rich, natural contrast. Accented Analogous pairs calm neighboring colors with one bold opposite accent for a striking pop.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">60 New Curated Palettes:</strong> Added 30 hand-named palettes for each new harmony type, each with its own color-coded browse filter in the curated gallery.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Bigger, Glowing Logo:</strong> The logo across the landing page, app header, and footer is now larger with a soft luminous glow behind it for a more polished first impression.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Updated Attribution:</strong> Added a palette data acknowledgement to Kulay Canada in the footer on every page.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Updated Stats:</strong> The landing page now shows 9 harmony types, reflecting the expanded color theory engine.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.6.0 - October 5, 2026 */}
          <section id="v1.6.0">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.6.0</h2>
              <time className="text-sm text-green-300 font-medium">October 5, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Palette View Counter:</strong> The gallery now tracks how many times each palette has been viewed. Once a palette surpasses 10 views, a view count badge appears on its card, helping you discover the most popular palettes.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Popular Palettes Surface Naturally:</strong> View counts are shared across all visitors and persist over time, so the most-loved palettes naturally stand out as more people browse.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.5.2 - September 1, 2026 */}
          <section id="v1.5.2">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.5.2</h2>
              <time className="text-sm text-green-300 font-medium">September 1, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">1,250 New Curated Palettes:</strong> Added 50 new palettes to each of 7 harmony types plus 100 new curated palettes across all categories, bringing the total to over 7,700 palettes for even more creative inspiration.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Updated Category Counts:</strong> The browse buttons now reflect the expanded library with accurate palette counts per category.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.5.1 - August 24, 2026 */}
          <section id="v1.5.1">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.5.1</h2>
              <time className="text-sm text-green-300 font-medium">August 24, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">1,250 New Curated Palettes:</strong> Added 50 new palettes to each of 25 categories, bringing the total to over 3,300 palettes for even more creative inspiration.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Refreshed Interface Icons:</strong> Updated icons across the palette browser and landing page for a cleaner, more consistent visual experience.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Updated Changelog Feed:</strong> Refreshed the update history page and feed to reflect the latest improvements.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.5.0 - August 8, 2026 */}
          <section id="v1.5.0">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.5.0</h2>
              <time className="text-sm text-green-300 font-medium">August 8, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Massively Expanded Palette Library:</strong> Added 750 new curated palettes across 25 categories, bringing the total to over 1,800 palettes for even more inspiration.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Category-Tailored Colors:</strong> Each category received 30 new palettes with colors specifically tuned to its theme, from warm reds and pastels to vibrant neons and seasonal collections.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Consistent Results:</strong> The new palettes are generated deterministically, so you see the same curated selections every time you visit.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Updated Category Counts:</strong> The browse buttons now reflect the expanded library with accurate palette counts per category.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.4.1 - June 8, 2026 */}
          <section id="v1.4.1">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.4.1</h2>
              <time className="text-sm text-green-300 font-medium">June 8, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Clearer Project Summary:</strong> Refreshed the public overview so visitors can quickly understand what the app does and why it is useful.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Updated History Page:</strong> Added this checkpoint to the update history while keeping every previous release visible.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Easier Feed Subscription:</strong> Refreshed the subscribe option so people can follow future updates from the changelog.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Version Visibility:</strong> The footer now makes it easier to open the app history from the displayed version and Changelog link.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Publishing Refresh:</strong> Search and feed information now reflect the latest checkpoint.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.4.0 - May 9, 2026 */}
          <section>
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.4.0</h2>
              <time className="text-sm text-green-300 font-medium">May 9, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Refined User Interface:</strong> Redesigned header layout, modernized the UI theme styling, and improved contrast across the app. Updated product tagline for a sharper identity.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Enhanced Palette Generator:</strong> Added a new Color Values card to the generator for better insights and fixed the layout for Lightbox and Palette UI.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Spring Clean Palettes:</strong> Introduced 10 fresh, new Spring Clean palettes.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Visual Upgrades & Fixes:</strong> Updated background gradients and orbs, resolved issues with the Radix Tabs component structure, and fixed category pill counts.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.3.1 - April 5, 2026 */}
          <section>
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.3.1</h2>
              <time className="text-sm text-green-300 font-medium">April 5, 2026</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Accessibility & Hero Polish:</strong> Thorough contrast improvements across stats, headers, footer navigation, and more. Colors perfectly match WCAG AA/AAA guidelines to support low-vision users.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Hero Revamp:</strong> Sleeker glassmorphic hero style, enhanced alignment, optimized fonts, and Open Source contributions highlighted.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">SEO & Publishing Infrastructure:</strong> sitemap.xml, robots.txt, and active RSS feeds configured. Added a dedicated Changelog history page.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Documentation Overhaul:</strong> Completely revamped the public README with shields.io badges, structured Markdown tables, and quick action banners.
                </span>
              </li>
            </ul>
          </section>

          {/* v1.2.0 - October 2025 */}
          <section>
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white">v1.2.0</h2>
              <time className="text-sm text-green-300 font-medium">October 2025</time>
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Dark/Light Mode Toggle:</strong> Full theme support with smooth transitions.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Enhanced Landing Page:</strong> Beautiful gradient backgrounds with animated elements.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Responsive Design Improvements:</strong> Fixed button overflow issues on mobile devices.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Social Media Integration:</strong> Added comprehensive social links in footer.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 mt-1">•</span>
                <span>
                  <strong className="text-white font-semibold">Improved Button Visibility:</strong> Fixed contrast issues in light mode for better accessibility.
                </span>
              </li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
};
