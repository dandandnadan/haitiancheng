# Rilavere Homepage Revision Design

**Date:** 2026-08-25  
**Status:** Approved in chat; awaiting written-spec review  
**Theme target:** `crystal-relief-theme`  
**Brand version:** Rilavere v0.1 provisional working identity

## 1. Objective

Revise the existing Dawn homepage so its navigation, hero controls, brand-origin band, product discovery, relief demonstration, and scroll rhythm reflect the approved Rilavere visual direction rather than a lightly styled Dawn composition.

The revision must:

- preserve the approved Tree of Life hero scene and Rilavere v0.1 identity hierarchy;
- make the desktop header more useful without imitating a large-catalog site;
- correct Dawn style collisions in active menu states and buttons;
- keep the desktop hero title on one line while preserving readable mobile typography;
- keep the header visible after a half-header-height scroll threshold;
- compress the brand-origin band to approximately 320–400px on desktop;
- add a richer product-discovery passage inspired by the RED reference sites;
- preserve Dawn commerce, Theme Editor, localization, search, cart, account, and app behavior;
- keep SEO/GEO implementation paused.

## 2. Evidence and reference principles

The revision uses the RED reference sites only for structural principles:

- Elephant Stock: high-efficiency discovery by subject, style, color, room, and product type.
- BIG Wall Décor: a focused top-level navigation backed by grouped discovery paths, product guidance, mood, color, and room.
- Abstract House: craftsmanship proof, color-led collection discovery, brand story, and featured collections.
- LUMAS: curated bestsellers/new releases, format/size guidance, and an Art Finder path.

Rilavere will not copy their brand assets, claims, page text, images, or proprietary interaction code. A ten-item catalog navigation would be inappropriate for the current three-product launch.

## 3. Chosen direction

**Direction name:** Curated Discovery

The homepage remains an editorial gallery, but it gains a clear discovery layer between the compact brand-origin band and the live product grid. The page alternates large photographic fields, compact navigation passages, and quiet text rather than repeating similar cream two-column sections.

The scroll rhythm is:

```text
Immersive hero
→ compact provenance
→ discovery index
→ live commerce
→ physical relief proof
→ mood discovery
→ quiet subscription close
```

## 4. Header information architecture

### 4.1 Desktop top-level menu

The target `main-menu` contains five top-level items:

1. `Shop`
2. `Collections`
3. `Art Finder`
4. `The Relief`
5. `Our Story`

Header utilities remain separate on the right:

- Search
- Account when enabled
- Bag with live cart count
- Country/language selectors where enabled

Contact, policy, and support destinations remain in the footer until their dedicated pages are completed.

### 4.2 Menu data ownership

Menu content remains owned by Shopify Navigation and the `link_list` selected by `section.settings.menu`. Liquid must not hard-code a second navigation source.

Theme work provides:

- the five-item visual capacity;
- dropdown/mega-menu layout;
- active, hover, focus, open, and mobile states;
- valid temporary homepage anchors where dedicated pages are not yet available.

Shopify configuration provides the actual `main-menu` records. Before acceptance, Navigation must contain five valid top-level destinations. During the homepage-only preview:

- Shop → `/collections/all`
- Collections → the collections index or a valid launch collection
- Art Finder → `/#RilavereFinder`
- The Relief → `/#RilavereRelief`
- Our Story → `/#RilavereOrigin`

When dedicated pages are built, the same menu records are updated without changing Liquid.

### 4.3 Desktop visual specification

- Header height: approximately 72–76px.
- Header content spans the viewport rather than the 1200px page container.
- Desktop horizontal inset: 28–36px.
- Primary Logo width: approximately 176–190px.
- Logo remains the leftmost brand element.
- Navigation type: Karla, 15.5–16px, weight 600, slightly open tracking.
- Default overlay text: warm white `#FCF8F1` at high opacity.
- Hover text: full warm white.
- Active text: amber `#DCA567` with a 1px amber underline.
- Active state must not use Dawn's black `--color-foreground`.
- Focus state: 2px current-color outline with 4px offset.
- Dropdown surfaces on light pages use ink text; active items remain amber.

### 4.4 Mobile

- Primary mark centered.
- Menu drawer control left.
- live Bag right.
- Search remains available in the drawer or existing Dawn icon group.
- Minimum interactive target remains 44×44px.

## 5. Header scroll state

The current `on-scroll-up` hiding behavior is removed for the Rilavere homepage.

### 5.1 State machine

```text
TOP
  scrollY < 0.5 × measured header height
  header overlays hero in its transparent gradient state

PINNED
  scrollY ≥ 0.5 × measured header height
  header becomes fixed at top: 0
  same state for downward and upward scrolling

OPEN
  menu/search/account/cart overlay is open
  header remains fixed and visible
```

The header never hides based on scroll direction.

### 5.2 Pinned material

- Background: approximately `rgba(17, 17, 17, 0.66–0.72)`.
- Backdrop blur: 18px.
- Border: no black outline; optional 1px warm-white separator at low opacity.
- Transition: background and backdrop treatment only, 160–200ms.
- Reduced motion: state changes without animation.

The implementation extends Dawn's existing header class rather than replacing search, drawer, localization, account, or cart components.

## 6. Hero revision

### 6.1 Provenance seal

The ORIGINAL provenance seal is removed completely from the hero:

- remove hero seal markup;
- remove hero seal CSS;
- remove `show_seal` from the hero schema and template settings;
- do not leave a hidden or re-enableable hero seal control.

The seal remains available in the compact brand-origin band and future provenance-appropriate contexts.

### 6.2 Title

Desktop and landscape tablet:

- exact copy: `COLOR, HELD IN RELIEF.`
- single line at ≥990px;
- no horizontal font scaling;
- no arbitrary manual line break;
- use responsive font size that fits within viewport insets;
- `white-space: nowrap` only at the desktop breakpoint.

Mobile:

- wrapping remains allowed for legibility;
- the type must not be reduced merely to force a one-line 375px layout;
- line count and crop are verified at 375×844.

### 6.3 Hero composition

- Maintain the approved centered artwork focal point.
- Keep the title below the visual center of the framed artwork.
- Keep supporting copy concise.
- Keep both actions visible in the first desktop and mobile viewport.
- Preserve the existing 1500ms scene settle and one 500ms content reveal.

## 7. Hero button system

The black outline is a Dawn pseudo-element collision, not a technical limitation.

### 7.1 Reset

Within Rilavere hero buttons:

- neutralize Dawn `.button::before` and `.button::after` border/shadow rings;
- do not change global Dawn buttons outside the Rilavere component;
- preserve semantic anchors and focus behavior.

### 7.2 Primary button

- Radius: 12px.
- Background: restrained amber surface derived from `#DCA567`.
- Top edge: 1px warm highlight.
- Bottom edge: 2px darker amber/brown edge.
- Outer shadow: soft downward depth, not a black halo.
- Text: near-black.
- No sweep highlight, gloss animation, pill geometry, or black stroke.

### 7.3 Secondary button

- Radius: 12px.
- Background: smoke-black translucent surface.
- Border: low-opacity warm-white edge.
- Bottom edge: 2px restrained depth.
- Text: warm white.
- No black outline.

### 7.4 Interaction

- Hover: translateY(-1px) and slight edge brightening.
- Active: return to baseline with reduced shadow.
- Focus: visible 2px focus outline separate from the visual edge.
- Reduced motion: no translate.

## 8. Compact brand-origin band

### 8.1 Content

Keep the two-column concept:

```text
Left: ORIGINAL provenance seal + one-line provenance definition
Right: Art beyond the surface. + short brand statement + optional story link
```

### 8.2 Desktop geometry

- No `min-height`.
- No viewport-relative section height.
- Target rendered height: 320–400px.
- Preferred height: 340–380px with current copy.
- Vertical padding: 44–56px.
- Grid ratio: approximately 28% / 72%.
- Content vertically centered.
- Seal width: 200–220px.
- Heading: approximately 52–64px.
- Body: 17–18px with maximum 65–70 characters per line.
- Remove all large empty vertical fields.

### 8.3 Mobile

- Natural stacked height.
- 28–36px vertical padding.
- Seal before headline.
- No fixed height.

The section receives the stable anchor `RilavereOrigin`.

## 9. Revised homepage architecture

### 9.1 Section order

1. Rilavere Hero
2. Compact Rilavere Origin
3. Rilavere Discovery Index
4. Featured Pieces
5. The Relief
6. Art Finder Preview
7. Newsletter
8. Dawn Footer

### 9.2 Rilavere Discovery Index

Create a dedicated configurable section rather than another equal-card grid.

Desktop:

- four large text-led rows or fields;
- asymmetrical grid with one dominant entry;
- each entry supports label, destination, and optional image;
- thumbnail or crop expands/reveals on hover without masking the label;
- thin warm dividers, square imagery, no rounded card shells;
- blank destinations are not rendered.

Initial discovery concepts:

- All Pieces
- Nature
- Holiday
- By Mood

The labels are editable and must be mapped to valid Shopify collection, product, page, or anchor URLs before acceptance.

Mobile:

- stacked entries;
- image follows label;
- no hover-only information.

### 9.3 Featured Pieces

- Continue using Dawn `featured-collection` and `card-product`.
- Keep live title, image, price, availability, and product URL.
- Show three launch pieces.
- Use asymmetric desktop widths, with the leading piece visually dominant.
- All below-fold product media remains lazy-loaded.
- Remove generic card borders and rounded shells.
- Keep placeholders only for Theme Editor empty-state visualization; do not ship synthetic prices.

### 9.4 The Relief

Recompose the current polite split layout into a stronger product-specific proof section:

- one dominant real macro image;
- one smaller angled real detail image crossing or offsetting the main field;
- compact Light / Color / Depth copy;
- photographic surface carries the visual weight;
- no material, exact-height, or certification claim;
- stable anchor `RilavereRelief`.

Desktop should read as one immersive image field with an attached information plate, not two equal columns. Mobile returns to normal document flow.

### 9.5 Art Finder preview

Use all five RED mood pairs as a noninteractive preview:

1. Calm ↔ Intense
2. Nature ↔ Urban
3. Abstract ↔ Figurative
4. Minimalist ↔ Detailed
5. Geometric ↔ Organic

The section:

- clearly states that the full finder is a later page;
- does not use range inputs or slider roles;
- uses static paired labels and connecting rules;
- links to a valid destination;
- receives anchor `RilavereFinder`.

### 9.6 Newsletter and footer

- One newsletter only.
- Maintain the dark Rilavere footer.
- Preserve Dawn policy, localization, and payment outputs where configured.
- Do not reintroduce template sales or shipping promises.

## 10. Responsive behavior

Required review widths:

- 375×844
- 768×1024
- 1024×768
- 1440×900

Key assertions:

- no horizontal overflow;
- desktop title remains one line;
- mobile title remains readable;
- menu fits at 1024px or moves cleanly to the drawer;
- Logo remains left on desktop and centered mark on mobile;
- pinned Header remains visible on both scroll directions;
- opening drawers does not move or hide Header;
- both Hero actions remain in the first viewport;
- brand-origin band does not exceed approximately 400px at desktop with default copy;
- discovery entries remain usable without hover;
- all focus indicators remain visible below the fixed Header.

## 11. Dawn protection

The revision must preserve:

- `section.settings.menu` and Shopify Navigation ownership;
- dropdown/mega menu and mobile drawer;
- predictive search;
- account entry;
- live cart count, cart drawer, and cart page;
- country/language localization;
- live collection and product-card data;
- Theme Editor section settings and block attributes;
- app and Shopify injection points;
- checkout entry.

No static replacement of these functions is permitted.

## 12. Content truth and brand boundaries

- Rilavere v0.1 name and Logo hierarchy remain unchanged.
- Hero contains no provenance seal.
- ORIGINAL means authentic Rilavere provenance.
- Do not add `EST.`, `FIRST`, `THE ORIGINAL`, `WORLD'S FIRST`, `invented by`, or equivalent claims.
- Do not invent materials, exact relief height, awards, reviews, sales, delivery, returns, or policy commitments.
- Menu and discovery links must be valid before Shopify preview acceptance.

## 13. Implementation boundaries

Likely theme files:

- `sections/header.liquid`
- `sections/header-group.json`
- `assets/rilavere-brand.css`
- `assets/rilavere-home.css`
- a small Header scroll asset or a minimal extension to Dawn's existing Header JavaScript
- `sections/rilavere-hero.liquid`
- `sections/rilavere-brand-origin.liquid`
- new `sections/rilavere-discovery-index.liquid`
- `sections/featured-collection.liquid`
- `sections/rilavere-relief-story.liquid`
- `sections/rilavere-art-finder.liquid`
- `templates/index.json`
- homepage contract tests and local review fixture

External Shopify configuration:

- update `Online Store → Navigation → main-menu` to the approved five-item structure;
- create or select valid Collections destinations;
- replace homepage anchors with dedicated page links when those pages are completed.

## 14. Verification

Implementation uses TDD:

1. Add failing contracts for hero seal removal, desktop title nowrap, button pseudo-element reset, 12px radius/depth, compact origin geometry, active amber menu state, five-item menu capacity, non-hiding half-height Header threshold, discovery-index schema, and five Art Finder pairs.
2. Run each contract and verify the expected failure.
3. Implement the minimum theme changes.
4. Run the contracts to green.
5. Run Theme Check and compare warning count with the Dawn baseline.
6. Capture desktop, tablet, and small-screen states.
7. Use Shopify CLI for the exact 375×844, live Navigation, live product data, Drawer, Search, Account, Cart, localization, and Theme Editor acceptance.

No `theme push` or `theme publish` is authorized by this specification.

## 15. Acceptance criteria

The revision is ready for Shopify CLI preview when:

- Hero contains no ORIGINAL seal.
- Desktop Hero title is one line at 1024px and 1440px.
- Mobile title remains readable at 375px.
- Hero buttons have 12px corners, restrained relief depth, and no black outline.
- Desktop Logo is left-aligned within 28–36px of the viewport edge.
- Desktop menu typography is at least 15.5px.
- Active menu text is amber, not black.
- Five desktop menu destinations exist in Shopify Navigation.
- Header pins after half its measured height and never hides based on scroll direction.
- Origin band renders between 320px and 400px at 1440px with default content.
- Discovery Index renders four valid, configurable destinations.
- Art Finder preview shows all five RED mood pairs without fake slider semantics.
- Dawn search, drawer, cart, account, localization, live prices, and product links remain functional.
- Contract tests pass.
- Theme Check adds no new warning beyond the established Dawn baseline.
- No upload or publication has occurred.

