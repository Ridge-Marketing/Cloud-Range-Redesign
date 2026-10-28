# Cloud Range Redesign

Homepage design concepts for cloudrangecyber.com, built by Ridge Marketing in Astro 5 as part of a CMS exploration (Astro + Sanity is the candidate stack). These are review mockups, not the production site.

## Commands

```sh
npm run dev      # http://localhost:4321
npm run build    # static output in dist/ (must pass before committing)
npm run preview  # serve dist/
```

## Layout

- `src/pages/index.astro`: review hub (white, three concept cards only).
- `src/pages/concept-a.astro` (**In brand**), `concept-b.astro` (**Serif**), `concept-c.astro` (**The "out there" design**). Each page is self-contained: markup plus a page-scoped `<style>` block with its own color tokens on the root class (`.a`, `.b`, `.c`).
- `src/data/site.ts`: shared content (nav, products, stats, industries, posts). This mirrors the future CMS content model, so concepts change presentation, not copy. When one concept needs different wording, override it locally in that page (see `productTitles` in concept C) instead of editing shared data.
- `src/components/`: `Logo.astro` (official logo PNGs in `public/brand/`), `Icon.astro`, `HeroTopology.astro` (concept A hero: the client's HN-Blue range topology from their "Hero Graphic" SVG, rebuilt in the console UI style), `ConceptBar.astro` (review-only switcher; hidden on the hub).
- `public/logos/`: customer logo PNGs sliced from the live site's logo strips. Concepts A and C render them in grayscale with per-logo heights (`customerLogos` arrays); concept B still uses text names.
- `src/assets/photos/`: public-domain civilian placeholders, credited in `CREDITS.md`. Used by concept A through `astro:assets` `<Image>`.

## Concept direction (client feedback so far)

- **A:** dark page with alternating light sections. No military imagery.
  - Hero: `HeroTopology` window (attack path, compromised Web02, contained ChemicalPlant, green sensors) with a floating human-vs-agent score chip, over a purple-tinted analyst photo and a green glow. "humans & AI agents" are both green.
  - Brand green `#84BD00`: nav "Request a demo", stats band (solid green, dark text, no glow), platform card icons, industry icon squares.
  - Purple `#9300FE`: hero "Request a demo" (nav stays green), "How it works" step icons, AI elements (agent score bar, decision trace).
  - Photos use a purple duotone: light tint on the hero and industry photos (`duo-soft`), stronger on the live-fire band. No green-tinted photos.
  - Customer strip is white with grayscale real logos. Orange means warnings/contained.
- **B:** cool off-white (not beige), DM Serif Display for headings, Poppins for UI, muted purple `#7A45D6` and bright green `#8FE31A`. The first hero line stays sans.
- **C:** brand colors, green-led: brand green `#84BD00` leads (headline, stats, buttons, CTA band); purple `#9300FE` is secondary (hero "Request a demo", AI band, ticker, defenders; `#B77BFF` for purple text on dark); pure white `#FFF` text on ink, and the quote/award/logo section is pure white (no bone/off-white). Stencil font only on "PROVEN." and the CTA and product numbers; everything else is Inter extra-bold. Keep the transparent outline stroke on "NOT ASSUMED." exactly as is, including its inner contour lines.
- Brand colors from the live site: purple `#9300FE`, green `#84BD00` (logo green `#79B92F`), orange `#FF8500`.

## Conventions

- Zero client JavaScript. Menus use `:hover`/`:focus-within` and `<details>`; motion is CSS-only and respects `prefers-reduced-motion`.
- Vertically align `=` / `:` in consecutive declarations and object literals (see `src/data/site.ts`).
- Must work at 390px width with no horizontal scroll.

## Icons

Font Awesome Pro 6.7.2 **Sharp Regular**, inlined as SVG paths in `src/data/icons.ts`. No FA runtime, and no token is needed to build.

- Fetch or add icons: `set -a; . ./.env.local; set +a; FA_STYLE=REGULAR node scripts/fetch-icons.mjs src/data/icons.ts <names…>`. The script rewrites the whole file, so pass every existing name plus the new ones.
- The token lives only in `.env.local` (gitignored) and needs the "Pro icons and metadata" scope. Never commit it; check `git diff --cached` before committing.
- Astro scopes styles per component, so styling an `<Icon class="x">` from a page needs `:global(.x)` (e.g. `.steps :global(.step-ic)`).
- Some icons have multiple paths (`d` is an array); `Icon.astro` and `HeroTopology.astro` handle both.

## CMS exploration deliverables (outside this repo)

Client-facing docs for the CMS decision live on claude.ai, not in this repo. The user edits them directly, so read the live version before every change and keep their edits (removed copy stays removed).

- **Lighthouse benchmark** (finished): https://claude.ai/artifact/GhPGyefdCLp8bgD6V47qsZ, an editable HTML artifact (`artifact` + `user` capabilities, "Edit copy" button). Desktop-only scores table sorted by performance; Recommendations copy is the user's own. The PDF export is `~/Downloads/Ridge Marketing - Cloud Range-CMS-Exploration.pdf` (dark cover, "PREPARED FOR CLOUD RANGE", divider `#A7F508`, Ridge Marketing / October 2026 footer). The build and export scripts were in a session scratchpad and are gone, so rebuild from the live page (`Artifact read`, `path: index.html`) if a re-export is needed. https://claude.ai/artifact/RH189pYuz2KqdYWMiTVgaB is an old superseded version; leave it alone.
- **CMS options doc** (current): "Options V2", Claude Docs, https://claude.ai/artifact/N4EUbNDoKiGfMkrg9Dq9WD (project `aa8372a8-9cb7-47db-abd8-e29748d32a3e`). Edit it through the Claude Docs connector, not by republishing. Structure: comparison table (Astro + Sanity, Webflow, Framer, Payload + Next.js, EmDash), one section per option with a Pricing / Design / Development / Security maintenance effort table, a ranked recommendation (1. Astro + Sanity, 2. Webflow, 3. EmDash), then notes and sources. An older HTML version, https://claude.ai/artifact/Mggyo54mKACJxTAyYsHZJy, is superseded; delete it only if the user asks.

Decisions and facts behind the doc:

- Strapi was dropped for Payload + Next.js. HubSpot Content Hub was rejected as too expensive; don't add it back.
- Sanity: Growth plan at $15 per editor/mo. The free plan only has Administrator and Viewer roles; SSO and audit logs are Enterprise-only. The number of Cloud Range editors is unknown, so cost examples assume 5.
- Current site: Squarespace, with HubSpot forms and tracking, about 442 URLs (around 292 `/news` posts). Migration and redirects aren't in the doc yet.
- Framer and EmDash page speed are untested. The PageSpeed API key used earlier was revoked; ask the user for a new one, and never write a key into the docs or this repo.

## Gotchas

- Generic selectors like `.ind span { position: absolute }` also catch icon wrappers. Scope them (`.ind a > span`) or use a `div` wrapper.
- Duotone photos use a CSS `filter` chain on the `img` (`grayscale → sepia → hue-rotate`). `mix-blend-mode` rendered blank inside the industry cards.
- Duotone variants (`.duo.duo-purple`, `.duo-soft`, `.floor-img.duo::after`) rely on compound selectors to beat the base `.duo` rules; keep that specificity when adding variants.
- Verify visual changes by building and taking screenshots at 1440px and 390px before reporting them as done.
