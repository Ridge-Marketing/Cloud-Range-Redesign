# Cloud Range Redesign

Homepage design concepts for cloudrangecyber.com, built by Ridge Marketing in Astro 5 as part of a CMS exploration (Astro + Sanity is the candidate stack). These are review mockups, not the production site.

## Project repos (run all three from this session)

This repo is the home base. Sessions start here and reach the other two repos by absolute path.

| Repo | Path | What it is | Local URL |
| --- | --- | --- | --- |
| Redesign mockups (this one) | `/Users/user/Documents/GitHub/Cloud Range Redesign` | Astro 5 concept pages for client review | `npm run dev` → http://localhost:4321 |
| Sanity Studio (CMS) | `/Users/user/Documents/GitHub/Cloud-Range-Sanity` | Schemas, Studio layout, migration scripts | The user runs `sanity dev` → http://localhost:3333; hosted at https://cloudrange.sanity.studio/ |
| Production site | `/Users/user/Documents/GitHub/cloud-range-astro` | The real cloudrangecyber.com build, reading from Sanity | `npm run dev -- --port 4322` → http://localhost:4322 |

- **Paths:** shell `cd` doesn't persist between commands, so start each command with `cd <repo path> &&`. Quote the redesign path, because it has spaces. macOS paths aren't case-sensitive (`cloud-range-sanity` = `Cloud-Range-Sanity`).
- **Git:** each repo has its own git history. The user commits all three through GitHub Desktop, so don't commit or push unless asked. Open a new repo there with `open -a "GitHub Desktop" <path>`.
- **Sanity Studio:** never start a second `sanity dev` while the user's Studio runs on 3333. A failed second start still re-optimizes `node_modules/.sanity/vite` and breaks the running Studio with "Failed to fetch dynamically imported module". The user then has to restart it, or `rm -rf node_modules/.sanity/vite` first. Check port 3333 with `lsof -ti tcp:3333 -sTCP:LISTEN`. To check Studio changes, run `npx sanity build --yes` instead.
- **Studio deploys:** `npx sanity schemas deploy` updates the API schema (MCP tools need it). `npx sanity deploy --yes` updates the hosted Studio; its `appId` is in `sanity.cli.ts`.
- **Sanity content:** read with `npx sanity documents query --api-version 2026-12-01 '<GROQ>'`, run from the Sanity repo. Validate with `npx sanity documents validate --yes`. Write bulk changes with a script, not MCP calls.
- **Big jobs:** the user prefers that large mechanical work (imports, ports, bulk checks) goes to a background subagent with a detailed brief, on the `sonnet` model, to save tokens. Review its output yourself before reporting: look at the screenshots and spot-check the data.

## Commands

```sh
npm run dev      # http://localhost:4321
npm run build    # static output in dist/ (must pass before committing)
npm run preview  # serve dist/
```

## Layout

- `src/pages/index.astro`: review hub (white, one card per concept: A, A v2, B, C).
- `src/pages/concept-a.astro` (**In brand**, the original A, kept as it was before v2), `concept-b.astro` (**Serif**), `concept-c.astro` (**The "out there" design**). Each page is self-contained: markup plus a page-scoped `<style>` block with its own color tokens on the root class (`.a`, `.b`, `.c`).
- `src/pages/concept-a-v2.astro` (**A v2**, where Concept A work continues) and its blog template `src/pages/concept-a-v2/news/[slug].astro`. Unlike the other concepts, v2 shares chrome and tokens: header, footer and CTA from `src/components/a/`, plus tokens, buttons and base rules in `src/styles/concept-a.css` (see A v2 under Concept direction and Gotchas). Change A v2, not A, unless the user asks for the original.
- A v2 blog index: `src/components/a/NewsIndex.astro` (one layout for every listing) with routes `src/pages/concept-a-v2/news/index.astro`, `news/page/[page].astro`, `news/category/[category]/{index,page/[page]}.astro` and `news/year/[year]/{index,page/[page]}.astro` (all paginated, 12 per page; the newest post of each set is the page-1 callout and is left out of the grid). Data: `src/data/news-index.json`, a snapshot of the 176 Sanity posts from `node scripts/snapshot-news.mjs` (no token; rerun to refresh), loaded by `src/data/news.ts`. Every card links to the one sample post page.
- `src/data/site.ts`: shared content (nav, products, stats, industries, posts). This mirrors the future CMS content model, so concepts change presentation, not copy. When one concept needs different wording, override it locally in that page (see `productTitles` in concept C) instead of editing shared data.
- `src/components/`: `Logo.astro` (official logo PNGs in `public/brand/`), `Icon.astro`, `HeroTopology.astro` (concept A hero: the client's HN-Blue range topology from their "Hero Graphic" SVG, rebuilt in the console UI style), `ConceptBar.astro` (review-only switcher; hidden on the hub; now only about A v2: "All concepts" (the hub) then Homepage, Blog Index, How It Works and Partner; the most specific match is marked, so every blog page marks Blog Index).
- `src/pages/concept-a-v2/become-a-partner.astro`: A v2 "Become a Partner" page, the first inner page (see A v2 under Concept direction).
- `src/pages/concept-a-v2/how-it-works.astro`: "How Cloud Range Works", consolidated from three earlier options (program steps / your team, our team / lean). The top half is about the company: hero, then "A range program, not just a range" (no eyebrow), eight icon cards in a 4-column grid, one per Squarespace program block in the user's order: Content design, Curriculum development, Phased approach, Instruction and administration, Trainee development, Custom environments, Global access, Flexible subscription options (always last), rewritten tighter with no product names. The cards copy the homepage platform cards (dark `#0e120f`, lime icon square, no number, lime tagline, lime border and filled icon on hover), with the dark colors hard-coded because `.light` redefines `--bg-2` and `--line`. Each card shows the icon, title and a one-line lead; the bullets and green note open from a "How it works" toggle (dark gray label, green +/−) pinned to the card bottom. The toggles are CSS-only hidden checkboxes with labels (not `<details>`, which CSS can't open), so a plain-text "Expand all / Collapse all" toggle above the grid on the right can open every card via `#approach:has(#pb-all:checked)`. The user wants the full set here, not a subset. The "Inside the platform" chapters stick to what the platform itself does (replicas, licensed tools, ICS/OT, attack missions, the trainer console, debriefs and grading), so they don't repeat the cards. A "necessity" photo banner (no corner cuts above or below; `code-analyst.jpg` from Unsplash) hands off to the product half: "Inside the platform" (four chapters: environment, attacks, instruction, results, with a sticky index on the left) and a "home on the range" section (FlexRange, Range365 and OpenRange as centered, icon-free columns with no boxes or rules, then centered "Get a demo" (green) and "Explore our solutions" (ghost) buttons). That section is black with a purple glow from the bottom and has `id="demo"`, because this page drops the pre-footer `Cta`. Product names appear only in the product half. No logo strip. The hero has no photo: it shows `HeroTopology` (moved here from the A v2 homepage) through InnerHero's `graphic` slot, right-aligned over a purple glow in the top right and above the line grid, with the hero kept at its usual height so the section crops the graphic's bottom (`monitor-wall.jpg` is left over from the photo version and unused).
- Inner-page building blocks (A v2): `src/components/a/InnerHero.astro` (the inner hero; the default slot takes the h1 with an optional `.hl` phrase, a `.lede` and `.hero-ctas`; `photoWidth` and `imgStyle` set each photo's crop by hand; a `graphic` named slot replaces the photo with a graphic cropped by the section, over a purple top-right glow, fading behind the text below 1080px), `LogoBand.astro` (the white logo section) and `src/styles/inner-a.css` (section corner cuts with `--prev`, plus `.sr-only`). Inner pages import `concept-a.css`, `tailwind-a.css` and `inner-a.css`, and use the compact `Cta`.
- `src/components/a/`: A v2 only. `HeroPlant.astro` (the A v2 homepage hero graphic; see "A v2 hero graphic" under Concept direction), `PlantHead.astro` (a HeroPlant person's head: `i` picks one of five hair styles (short, long, bun, buzz, curly), a hair color and a skin tone), `LogoMarquee.astro` (the customer logo marquee, used by the homepage and the partner page; logos and heights in `src/data/customer-logos.ts`), `Header.astro` (nav, menus, mobile `<details>`; `demoHref` prop; no "Partner portal" link in the top bar, though it stays in the Partners menu), `Footer.astro`, `Cta.astro` (pre-footer CTA; `compact` prop for the blog, `demoHref`, `id`).
- `public/logos/`: customer logo PNGs sliced from the live site's logo strips. `public/logos/customers/` has the A v2 set, extracted from the client's PDF. `white/` and `color/` were the old dark A v2 marquee (made by `scripts/make-dark-logos.mjs`), no longer used. Concepts A and C render them in grayscale with per-logo heights (`customerLogos` arrays); concept B still uses text names.
- `src/assets/photos/`: civilian placeholders (public domain from Wikimedia, plus `partner-meeting.jpg` from Unsplash), credited in `CREDITS.md`. Used by concepts A and A v2 through `astro:assets` `<Image>`.
- `src/content/posts/*.md` + `src/content.config.ts`: `posts` collection for the A v2 blog (title, description, date, author, categories, `image()` + `imageAlt`). Post images live in `src/assets/posts/`. The sample post is copied from the live site's "5 Priorities for Securing Critical Infrastructure". Adding a collection needs a dev server restart.

## Concept direction (client feedback so far)

- **A:** dark page with alternating light sections. No military imagery.
  - Hero: `HeroTopology` window (attack path, compromised Web02, contained ChemicalPlant, green sensors) with a floating human-vs-agent score chip, over a purple-tinted analyst photo and a green glow. "humans & AI agents" are both green.
  - Brand green `#84BD00`: nav "Get a demo", stats band (solid green, dark text, no glow), platform card icons, industry icon squares.
  - Purple `#9300FE`: hero "Get a demo" (nav stays green), "How it works" step icons, AI elements (agent score bar, decision trace).
  - Photos use a purple duotone: light tint on the hero and industry photos (`duo-soft`), stronger on the live-fire band. No green-tinted photos.
  - Customer strip is white with grayscale real logos. Orange means warnings/contained.
- **A v2:** everything in A, plus:
  - Hero graphic: `HeroPlant` (see "A v2 hero graphic" below), replacing A's photo + `HeroTopology` + score chip; `HeroTopology` moved to the How it works hero. The four reading cards hang 40 units past the panel's left and right edges (panel and SVG use `overflow: visible`; `.hero-vis` gets 7% side padding on one column so they stay on screen); a purple glow sits in the hero's bottom right corner (`.hero::before`, position set by the user) opposite the green glow at the top. The graphic runs at 80% of its column above 1080px (centered). The Blue team vs SOC agent score chip straddles the panel's top edge between the title-bar label and LIVE (below 640px it drops under the panel).
  - Hero: "Don’t Assume You’re Ready for an Attack." (Inter 500) then "PROVE IT." in Saira Stencil One (Gaoel was tried and rejected) with a `#a2f900 → #5adb78` gradient, `clamp(3.5rem, 5.75vw, 5.125rem)` (82px max, in rems). The "Named Overall Cyber Posture Solution of the Year →" pill from A sits above the headline (links to `#award`); no proof list.
  - Logo strip is a white band under the hero (its own section, so the floor's corner cut uses `--prev: #fff`): a Tailwind marquee of the ~50 logos from the client's "2026 Customer Logos" PDF (`public/logos/customers/`), grayscale and faded at the sides, with a center spotlight (a masked color copy of the strip) that turns each logo to color as it passes. The old dark white-to-color marquee (`public/logos/white/`, `color/`) is retired.
  - CTAs have only the demo button; the phone number appears in the footer only.
  - Section corner cuts get a diagonal stripe (`main > section + section:not(.cta, #how)::before`), matching the Figma Alt frame.
  - Buttons use concept C's clipped-corner look with labels in title case ("Get a Demo", "See How It Works": every word capitalized except short articles and prepositions like a, the, to, on, unless first); eyebrows have no "//". Text links ("Learn more →", "Read article →") and the "Expand all" toggle stay sentence case.
  - Every card, panel and photo uses `--radius: 10px`; small pills/meters/dots keep their own radii.
  - Blog post: dark header (title, breadcrumb, byline, green glow top right, purple glow bottom right below it (moved off the bottom left for the corner cut; trying right before top), grid lines; padding uses 5vw), feature image overlapping into an off-white body, 1100px content width (nav and footer stay 1240px). Body 18px Inter, headings Space Grotesk, dark gray text, purple links (`#7a1fd6`), no shadows on light cards. Sticky sidebar: dark "The Cyber Readiness Platform" card (purple glow top right, "About Cloud Range" label in brand green, Get a demo) and a white "OT Cyber Readiness Assessment" card. Light/Dark reading toggle sits on the byline row, right-aligned; CSS-only (`article:has(.mode-toggle input:checked)`), not remembered between visits. The sample post's FAQ is an accordion: native `<details>` rows inside `<div class="faq">` (raw HTML in the markdown), a white card with a purple +/− made in CSS. Compact pre-footer CTA.
  - Stats band (green): centered "Quantifiable Impact" heading and one-line subtext above four centered stats. The numbers count up from 0 when the band scrolls into view (the one JavaScript exception; see Conventions).
  - Blog index (`NewsIndex.astro`):
    - **Hero:** short, `#000`, centered, no breadcrumbs or subtext. The article's green glow and line grid sit in the top right corner only. Title "Insights from THE RANGE" (no period): "THE RANGE" is in Saira Stencil with the hero's green gradient, like "PROVE IT."; the line uses the homepage hero lead-in's size and weight. Category and year pages use their own name as the heading. The tab title is "Cloud Range Blog".
    - **Rejected hero ideas:** rings/dots, a centered grid, a perspective floor, lit cells, a topology path, a stencil watermark and a flat hero with no glow.
    - **Layout:** 1100px width. The newest post is a borderless callout card (image 58%) overlapping into the off-white body, with a byline at 0.8rem and a purple "Read article →" text link (Font Awesome `arrow-right`, slides on hover) instead of a button. Cards match the homepage industry cards: a full-width 16:9 image on top (only the top corners rounded), padded text below. 3/2/1-column grid, compact CTA.
    - **Controls:** the Category/Year `<details>` dropdowns (single facet, not combined) are black `#0e120f` pills with white text. Pagination is plain text, not pills; the current page is bold with a short green bar under it.
    - **Hover:** no green hover on cards or the callout (the user wants to rethink hover states); controls only darken.
    - **Light/Dark toggle:** at the end of the filter bar, the same CSS-only toggle as the post (`.news-body:has(.mode-toggle input:checked)`), using the article's dark palette.
  - Inner-page hero (first used on Become a Partner): `#000` with the line grid in the top left; a grayscale photo fills the right ~66%, fading in from the black on the left (`mask-image`) under a purple wash. Breadcrumb, then a headline with one phrase in the green Saira Stencil gradient, a lede, a purple primary button and a ghost button. On narrow screens the photo goes full width behind the text.
  - Become a Partner: inner hero, then the white logo strip, then an off-white body. The body has the copy, three perks, the partner application (the live HubSpot form's 22 fields in 4 steps: About you, Company, Location, Partnership) and a sticky sidebar. The sidebar is a "Not a reseller? There's a program for that." card (title-only links to VARs & Distributors, Tech Manufacturers & OEMs and MSSPs, plus a Partner portal link) above a dark "Get a demo" card. Deal registration was removed at the user's request. The steps are CSS-only (a hidden radio per step, `:has()` shows the fieldset, and Next/Back are labels). It's a mockup: nothing submits, nothing is validated, and the Next labels can't be reached by keyboard. The real build would use a little JS or HubSpot.
  - Dark-to-light angle on both blog pages: a `--cut` corner plus stripe on `.post-body` (`#070a08`) and `.news-body` (`#000`, matching its hero), at z-index 0, under the overlapping image/callout (z-index 1). Both bodies need `display: flow-root`, or the negative margin collapses and drags the body over the header.
- **B:** cool off-white (not beige), DM Serif Display for headings, Poppins for UI, muted purple `#7A45D6` and bright green `#8FE31A`. The first hero line stays sans.
- **C:** brand colors, green-led: brand green `#84BD00` leads (headline, stats, buttons, CTA band); purple `#9300FE` is secondary (hero "Get a demo", AI band, ticker, defenders; `#B77BFF` for purple text on dark); pure white `#FFF` text on ink, and the quote/award/logo section is pure white (no bone/off-white). Stencil font only on "PROVEN." and the CTA and product numbers; everything else is Inter extra-bold. Keep the transparent outline stroke on "NOT ASSUMED." exactly as is, including its inner contour lines.
- **Headline periods only on sentences** (h1/h2/h3, section and card titles, banner statements): a headline that is a real sentence ends with a period ("Nothing prepares defenders like the real thing."); a fragment or label doesn't ("A range program, not just a range", "Inside the platform"). Body copy keeps its periods. (This replaced an earlier "no headline periods at all" rule.)
- Demo buttons read "Get a demo" everywhere (every concept, nav and CTAs), not "Request a demo"; in A v2 that's "Get a Demo" (title-case buttons).
- Brand colors from the live site: purple `#9300FE`, green `#84BD00` (logo green `#79B92F`), orange `#FF8500`.


### A v2 hero graphic (`HeroPlant.astro`)

Inspired by an OT demo the user shared, restyled in brand colors, not copied. SVG drawn from computed iso boxes and cylinders (`P(x, y, z)`, `box()`, `cyl()`), with manual back-to-front paint order.

- **Frame:** one console panel (title bar, SVG, legend, industry switcher) shared by every scene. Cards are not in fixed slots: each scene gives every card its own `x`/`y` next to what it describes (user request), and the leader starts from whichever card edge faces its anchor. Each scene is an `sc-*` layer (`sc-a`, `sc-b`) holding its own slab, drawing, cards and legend; the title-bar label and legend swap with it.
- **Timing:** 5s per scene, a 10s crossfade cycle (`--loop: 5s`, `--scenes: 10s`). Every moving part fits inside its scene's 5s (user request). Both stories share the state keyframes: normal 0–28%, attack 30–55% (red), contained 57–85% (orange), calm again before the crossfade at 90%.
- **Scene A, water treatment (Critical Infrastructure):** intake tank, dosing tanks, basins, SCADA building and safety PLC. Liquid is blue `#7bcae8` (user's pick). Pump fans sit on the pipe centerlines and alternate lime and purple. The attack hits the SCADA HMI and spikes chemical dosing. Cards: Intake, Chemical dosing, SCADA HMI, Treatment; legend "4 controllers · 1 safety PLC".
- **Scene B, hospital (Healthcare):**
  - A six-floor tower at the front left: helipad, red-cross sign, ER entrance with sliding glass doors and a door-controller lock badge (no network line of its own; the user found it distracting).
  - Floor 3 is pulled out like an exploded view. On the tower, floor 3 keeps its normal windows inside a glowing purple outline on the front face only (no fill; an empty black slot was rejected). Floor 3 floats beside the tower at the same height as a roof-off cutaway, over a soft ground shadow with nothing underneath (a podium of lower floors was too heavy).
  - A glowing purple selector outline wraps the floating floor, open on its front-left vertical edge. Two solid purple lines join the tower outline's front corners to the floor's front-left corners, only in the gap between them (this replaced a curved arrow). A purple "FLOOR 3" label sits under its front edge; the floor's slab edge is dark grey (`.f3-edge`), not lime. Purple replaced lime here at the user's request.
  - Rejected as noise: dotted guide lines to a floating plan, and a dashed ghost of the upper floors.
  - The cutaway: MRI, two ICU bays, an IT room (the user wanted an IT room, not a data center: two racks in the back corner, a network switch on the back wall, a desk with two monitors that turn red then orange with the story, and a seated tech), corridor, ER, reception (staff, patients, a floating patient-record card on the purple EHR line) and pharmacy. It's drawn on a 26 × 14 plan and placed by one SVG transform (`planT`, K = 1.15), so card anchors go through `M()`.
  - Ground: the lime uplink and the red attack line run along the front to the tower's base. Scene B has its own shallower slab (40 × 29.5, `slabB`) and is scaled ×1.06 as one group (`sceneBT`, card anchors through `SB()`). Its only front road runs past the ER; the dashed ring road covers the other three sides and joins it (one road, not two).
  - A small ambulance on that road parks at the ER and opens its side door while the sliding doors open; the doors are held shut during the attack.
  - Story: ransomware encrypts the EHR, doors are held shut, reception is locked out, the ER diverts; then contained (manual override, restored from backup, paper intake). Cards: ER arrivals (helipad), EHR servers, Reception, Door access (tower lock); legend Network link, EHR traffic, Attack path, Contained.
- **Industry switcher:** the panel's last row, under the legend (`.ind-tabs`: a muted "INDUSTRY" label, then `.ind-scroll`).
  - One horizontal row of all ten client industries from the `industries` array, clipped and faded at the panel's right edge and scrollable sideways. Industries with a scene come first and are keyed by `data-i` (the scene index). The other eight (Education, Government & Military, Commercial Enterprise, Financial Services, Manufacturing, Energy & Utilities, Retail, Technology) are dimmed, disabled buttons ("Scenario coming soon").
  - The playing scene's tab turns white and fills its lime track over its 5s. Clicking a tab seeks every CSS animation in `.hero-plant` to that scene's start, and the loop carries on from there.
  - A round arrow button (`.ind-more`, FA `chevron-right`) over the faded edge pages the row right and flips to point back at the end. During autoplay the playing tab scrolls into view (back to the start when it fits there).
  - Under reduced motion, animations are off and the tabs swap still scenes via `data-scene`.
  - Adding a scene needs its own `sc-*` layer, a `scene` index in `industries`, a longer `--scenes` cycle and matching scene and tab keyframes.
- **Accessibility:** the SVG carries `role="img"` and the description (the panel can't be `role="img"` because it holds the switcher buttons).
- **Checking it:** headless `--screenshot` doesn't advance its opacity animations, so seek `document.getAnimations()` over DevTools to check states. Test the switcher by clicking over DevTools (`Input.dispatchMouseEvent`).

## Conventions

- Zero client JavaScript, with two approved exceptions: the A v2 stats band counts its numbers up from 0 with an IntersectionObserver (inline `<script>` in `concept-a-v2.astro`; the final numbers stay in the HTML, and it does nothing under reduced motion), and the `HeroPlant` industry switcher (a short script in the component: it seeks every CSS animation inside `.hero-plant` to the chosen scene's start, pages the row with the arrow, and scrolls the playing tab into view during autoplay). Menus use `:hover`/`:focus-within` and `<details>`; other motion is CSS-only and respects `prefers-reduced-motion`.
- Vertically align `=` / `:` in consecutive declarations and object literals (see `src/data/site.ts`).
- Must work at 390px width with no horizontal scroll.

## Icons

Font Awesome Pro 6.7.2 **Sharp Regular**, inlined as SVG paths in `src/data/icons.ts`. No FA runtime, and no token is needed to build.

- Fetch or add icons: `set -a; . ./.env.local; set +a; FA_STYLE=REGULAR node scripts/fetch-icons.mjs src/data/icons.ts <names…>`. The script rewrites the whole file, so pass every existing name plus the new ones. Exception: a few Sharp Light icons (`*-light`, the partner page's large perk icons) were fetched with `FA_STYLE=LIGHT` to a temp file and pasted into the end of `icons.ts` by hand (the partner perks plus the eight how-it-works program cards); a full rerun drops them, so re-add them the same way.
- The token lives only in `.env.local` (gitignored) and needs the "Pro icons and metadata" scope. Never commit it; check `git diff --cached` before committing.
- Astro scopes styles per component, so styling an `<Icon class="x">` from a page needs `:global(.x)` (e.g. `.steps :global(.step-ic)`).
- Some icons have multiple paths (`d` is an array); `Icon.astro` and `HeroTopology.astro` handle both.

## Figma

File `t0VBMJKdS92UIFRkrOHmx7` ("Cloud Range • Claude Import"). Frames: "Concept A — Desktop" (2:2), "Concept A — Mobile 390" (4:2), "Concept A — Desktop — Alt" (18:2, the user's own edits; source of the v2 hero and stripes), "Concept C — Desktop" (26:2), "Concept A — Blog Post — Desktop" (40:2, A v2 blog), plus a button component (15:2).

- Captures come from `generate_figma_design`: add `<script is:inline src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>` to the page temporarily, open the capture URL, then remove the script (check it's gone before committing).
- After capture, fix the usual artifacts: swap variable fonts to the installed statics (Inter, Space Grotesk Semi Bold → Bold, JetBrains Mono), hide the concept switcher, delete the dev toolbar, rebuild grid lines and clipped button corners as vectors, and re-balance wrapped headlines.

## Sanity Studio (separate repo)

The CMS for the finished site lives in `/Users/user/Documents/GitHub/Cloud-Range-Sanity`, not here. Build it up slowly, one schema at a time.

- **Setup:** Sanity Studio v7 (Node 22.21+, React 19.3), TypeScript, created with `sanity init` (clean template). Project `esnz79za`, dataset `production` (public read, so the frontend needs no token). These are hardcoded in `sanity.config.ts` and `sanity.cli.ts`. Auto-updates are on.
- **Code style:** follow its Prettier config (no bracket spacing, single quotes, no semicolons), plus the aligned `:` columns from the user's global rule.
- **Schema files:** `schemaTypes/` (`documents/`, `objects/`, kebab-case files, named exports, registered in `schemaTypes/index.ts`).
  - Use `defineType`/`defineField`/`defineArrayMember`.
  - Give each type an icon imported from its own `@sanity/icons/<Name>` subpath; v5 has no root exports. Check a name exists with `grep '"./<Name>"' node_modules/@sanity/icons/package.json`.
  - `structureTool` comes from `sanity/structure`; v7 removed `sanity/desk`.
- **Current schema:**
  - `newsItem`, with Content / Details / SEO tabs:
    - **Content:** title, `slug` (required), featuredImage (alt required), intro, `keyFeatures`, and a body with `bodyImage` (alt, caption, optional `href`) and `videoEmbed`.
    - **Details:** `publishedAt` (required), excerpt, `author` and `categories` references, and a read-only `legacy` block (old URL and Squarespace ID).
    - **SEO:** a `seo` object with meta title and description, preview image (`ogImage`), Open Graph title and description, `noIndex` and canonical URL. The length limits are warnings only.
  - `category` (title, slug, description, `legacy`) and `author` (name, slug, image).
- **After a schema change:** run `npx sanity schema validate`, then `npx sanity schemas deploy`, then `npx sanity deploy --yes`.
- **Studio sidebar** (`structure/index.ts`, the user chose this layout): one entry per site section, each holding its own lists.
  - News contains All posts (newest first by `publishedAt`), Posts by status (never published / published with changes / published), Posts by year (2020 to the current year) and Posts by category.
  - News settings holds Categories and Authors. Both are hidden from the global Create menu through `document.newDocumentOptions`, but can still be created inside News settings.
  - Future sections: Homepage, Pages, Webinars, Resources, Videos, then Site settings below a divider.
- **Dates:**
  - **List previews:** `MM-DD-YYYY` in America/New_York (`formatDate` in `news-item.ts`).
  - **Published field:** `options: {dateFormat: 'MM-DD-YYYY', timeFormat: 'h:mm A'}`. These are Moment.js tokens; date-fns tokens (`MM-dd-yyyy`) rendered as "12-Tu-yyyy".
- **Access:** the Sanity CLI and the Sanity MCP server use different accounts under the same email (dev@ridgemarketing.com). The MCP connection only reaches the project after it's authorized for the project's organization (the user re-authorized it with `/mcp`). A "scope check failed" error means it needs re-authorizing, not a role change. The CLI login token in `~/.config/sanity/config.json` is used by the import scripts; never print or commit it.

### Squarespace → Sanity migration (posts done)

- **Inputs:**
  - The client's keep-retire Google Sheet, `1POYNUOD97bwGZrVEspKWXEf20p0RN6GU4uaECMDzjls`. It has 4 tabs: "Pages: keep-retire" (499 rows: call, URL path, type, 12-month traffic, why), "Thank-you pages", "Files to rehost" and "Hours".
  - The Squarespace WordPress export, `~/Downloads/Squarespace-Wordpress-Export-12-10-2026.xml` (271 posts, 269 pages, 270 attachments).
  - The live `<url>?format=json` for SEO data (`seoData`), author and publish date. The export doesn't include these, or the video collection.
- **Rules (from the user):**
  - RETIRE rows aren't migrated.
  - ASK CAROL rows go in as drafts. All 8 are pages, so no post is a draft.
  - Everything else is published, with slugs matching the live URLs.
  - Redirects go in `cloud-range-astro` later; not started.
- **Done:**
  - 176 posts (KEEP and KEEP (refresh later)) published as `newsItem-<squarespaceId>`, plus 22 `category-<nicename>` and 4 `author-<slug>` documents.
  - 452 of 453 images uploaded as Sanity assets.
  - Validation: 0 errors. There are 193 length warnings from the live SEO copy.
- **Conversion choices:**
  - The header image becomes `featuredImage`, and the duplicate H1 is dropped.
  - Up to 3 opening paragraphs become `intro`. A paragraph ending in ":" stays with its list.
  - "Key Takeaways" lists become `keyFeatures`.
  - Squarespace `seoImage` becomes `seo.ogImage`, and the excerpt becomes `excerpt`.
- **Skipped:** 92 retired posts, 3 Squarespace drafts that aren't in the sheet, and 5 FAQ rows typed "post" in the sheet (they are section pages; they're in the CSV). I deleted the first hand-imported test post (`Qs4aCSvhwArUz9DKS2qWzq`) and replaced it with its `newsItem-*` version.
- **Known content gaps:**
  - 91 body images had no alt text, so they got the post title.
  - FIG 3 in "supporting-a-layered-approach…" is a 404 on Squarespace.
  - 8 posts use `#anchor` links but headings have no ids yet.
  - Some links start with a space inside the link.
  - One slug contains a slash (`it/ot-convergence-and-cybersecurity-implications-cloud-range-cyber-range`).
- **Category URLs (open decision):** the live URLs are `/news/category/Cloud+Range+News`, while Sanity slugs are `cloud-range-news` (old URL in `legacy.url`). The user leaned toward making the slugs match the `+` format. Before changing the 22 slugs and the slug generator, confirm the host treats `+` in a path literally (S3/CloudFront decodes it as a space). The alternative is clean slugs plus 22 redirects.
- **Scripts:** `Cloud-Range-Sanity/migration/` has `README.md` (rerun steps) and `scripts/parse-wxr.py` (export → items.json). `scripts/transform.mjs` does a dry run (HTML → Portable Text) and writes `report.json`. `scripts/load.mjs` uploads images (cached in `assets.json`) and runs `createOrReplace`. Rerunning overwrites Studio edits, so only rerun before editors start. Keep raw data outside the repo; the last run's data is in the session scratchpad and may be gone.
- **Leftover pages:** `Cloud-Range-Sanity/migration/pages-remaining.csv` has 306 rows, one per non-post, non-retired URL. Its columns:
  - call, URL path, type;
  - Sanity status (published / draft / generated / redirect / build new / needs a call);
  - proposed schema, source (export page / live site only / generated route) and Squarespace title;
  - files to rehost (from the sheet's tab), views, search clicks and linking domains;
  - notes and migration status.

  Counts: 22 Done (category listings), 169 To do and 115 Needs decision. The decisions are 107 export pages and 3 drafts that aren't in the sheet, plus 5 category/tag listings used only by retired posts. The 27 videos and 12 video listings aren't in the export (pull from `?format=json`; some mp4s need rehosting).

## Production site (`cloud-range-astro`)

`/Users/user/Documents/GitHub/cloud-range-astro` is the real site, built a bit at a time so the user can review each part. It has its own `CLAUDE.md` and README. The design is ported 1:1 from this repo's A v2 pages.

- **Stack:** Astro 7.5, TypeScript strict, static output, Tailwind 4.3 (Preflight on). Content comes from `@sanity/client` (CDN, no token), `@sanity/image-url` and `astro-portabletext`.
- **Built so far:** `src/pages/news/[...slug].astro`, the A v2 blog post for every published `newsItem` (176 pages). It's a rest param because of the slash slug.
  - **Data:** one GROQ query in `src/lib/news.ts`.
  - **Body rendering:** Portable Text components in `src/components/portable-text/`.
  - **`<head>`:** `Base.astro` sets the title, description, canonical, Open Graph/Twitter tags and noindex from `seo`.
  - **Embeds:** YouTube uses `youtube-nocookie`; SoundCloud uses its player.
- **Styling rule (user request):** `src/styles/global.css` uses `@apply` with real Tailwind values.
  - Off-scale values are named `@theme` tokens: `text-display`, `text-post-h2`, `leading-heading`, `leading-copy`, `max-w-copy`, and the `max-wide:` breakpoint (1080px).
  - Plain CSS stays only for layered gradients, `clip-path`, `min()` widths, the light/dark custom properties and `lower-alpha` lists.
  - Markup uses utilities, with `max-wide:` and `max-sm:` for the breakpoints.
- **Not built yet:** the `/news` listing, category pages, every other page type, redirects and real nav/footer links (most are `#`; demo buttons go to `/get-a-demo`).
- **Verify against the concept page:** compare with http://localhost:4321/concept-a-v2/news/critical-infrastructure-cybersecurity-priorities at 1440, side by side, cropped with `sharp` (installed in this repo).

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
- A v2 global CSS (`src/styles/concept-a.css`, imported only by A v2 pages) wraps every shared rule in `:where(.a)` so page and component styles always win. Without it, `.mono` etc. leaked into `HeroTopology` and shifted the page.
- Tailwind v4 (`@tailwindcss/vite`) is for A v2 only: `src/styles/tailwind-a.css` has no Preflight and scans only `@source '../pages/concept-a-v2.astro'`. Move or rename that page and its utilities silently stop generating (the logo marquee collapses). Add any new file that uses Tailwind classes as another `@source`. The current sources are the homepage, `concept-a-v2/*.astro` and `LogoMarquee.astro`.
- `HeroTopology` corners use `var(--radius, 14px)`: A v2 sets 10px, the original A has no `--radius` and keeps 14px. Shared components must not change the original A's look.
- Same-specificity rules later in a page win: an override like the green sidebar label needs an extra class (`.side-dark .side-k.side-k-case`).
- The dev server often keeps serving stale styles after edits (and after new routes or collections). It happened repeatedly with `NewsIndex.astro`: the user saw the dark toggle and the stencil font "not working". If a screenshot or the user disagrees with the code, check `dist/` after `npm run build`, then restart `npm run dev`.
- To test clicks or scripts (toggles, the count-up), drive headless Chrome over the DevTools protocol: launch with `--remote-debugging-port`, then use Node's built-in `WebSocket` with `Runtime.evaluate` and `Input.dispatchMouseEvent`. Puppeteer isn't installed. Plain `--screenshot` can't click, and it can capture before web fonts load.
- Headless screenshots of long pages need `--virtual-time-budget` of about 12000+ or lazy photos render blank; check that before treating a diff as real.
- Verify visual changes by building and taking screenshots at 1440px and 390px before reporting them as done. Screenshot the running dev server at http://localhost:4321; other projects may be using nearby ports such as 4323.
- Headless Chrome won't render narrower than 500px: a `--window-size=390,…` screenshot is really 500 wide. Check 390 with a 390px `<iframe>` (read `scrollWidth`), or say it wasn't checked.
- Spinning an SVG group with `transform-box: fill-box; transform-origin: center` spins it around its bounding box's centre, not its hub, so an asymmetric shape (like a three-blade fan) wobbles. Add an invisible, symmetric element (an unstyled `rect` with inline `fill: none; stroke: none`) to even out the box. A `circle` inherited the badge's stroke and drew an extra ring.
- Sanity's date and time inputs take Moment.js format tokens (`MM-DD-YYYY`, `h:mm A`), not date-fns ones.
