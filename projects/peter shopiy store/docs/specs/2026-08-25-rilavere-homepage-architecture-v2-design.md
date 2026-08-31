# Rilavere Homepage Architecture v2 Design

**Date:** 2026-08-25  
**Status:** Awaiting Peter's written-spec approval  
**Theme:** `crystal-relief-theme` on Dawn 16.0.0  
**Brand:** Rilavere v0.1 provisional working identity  
**Approved direction:** Conversion-first homepage architecture (Option A)

## 1. Purpose

Replace the unusable lower-homepage composition with a complete Rilavere storefront journey inspired by the information rhythm of LUMAS, the review/colour/collection patterns of Abstract House, the full-width video treatment of BIG Wall Décor, and the multi-column footer structure in `测试范例网页前端页面.jpg`.

The new homepage must:

- preserve the approved navigation, static Hero, and compact ORIGINAL provenance band;
- surface real Shopify products early;
- help visitors discover work by subject, mood, format, size, colour, and collection;
- use the approved concept video as a mid-page emotional reset;
- distinguish verified content, Theme Editor preview content, and real Shopify commerce data;
- preserve Dawn product, collection, search, cart, account, localization, Markets, app-block, and checkout behavior;
- retain Rilavere v0.1 naming and Logo hierarchy;
- keep SEO/GEO implementation paused.

## 2. Source references and allowed borrowing

Reference sites are used for layout logic and interaction patterns only. Their assets, copy, claims, product names, customer statements, code, and brand identifiers must not be copied.

- LUMAS: early product merchandising, product rails, three-step Art Finder, size-led discovery, new releases, brand proof, and long-form commerce rhythm.  
  `https://www.lumas.com/`
- Abstract House: verified-review card anatomy, Art By Colour, Featured Collections, brand-story transition, and structured footer.  
  `https://abstracthouse.com/`
- BIG Wall Décor: full-width video treatment and broad subject/colour/room discovery language.  
  `https://bigwalldecor.com/`
- Local reference: `测试范例网页前端页面.jpg` for the footer's brand summary, multi-column navigation, payment/certification reserve, and lower legal row.

## 3. Locked page order

```text
Existing navigation
→ Existing static Hero
→ Compact ORIGINAL provenance band
→ Selected Pieces product rail
→ Customer Reviews placeholder / real-review section
→ Rilavere Art Finder
→ Full-width concept video
→ Shop by Size × Art by Colour
→ New Arrivals
→ Featured Collections
→ Newsletter
→ Brand Story
→ Rilavere trust-information band
→ Multi-column footer
```

This is a conversion-first structure: real products appear early, the video restores emotional intensity in the middle, discovery follows, and brand/trust content closes the journey.

## 4. Preserved upper homepage

### 4.1 Navigation

No redesign in this phase. Preserve the current Dawn-backed five-destination capacity, Rilavere Logo/mark hierarchy, amber active state, and persistent half-height pinning behavior.

The actual menu labels and URLs remain Shopify Navigation data and must be verified manually.

### 4.2 Hero

Keep the current single-image Hero and approved copy/buttons. Do not implement a carousel in this phase.

The current Hero should remain compatible with a later campaign-carousel project, but no unused slider code, pagination, autoplay, or speculative schema is added now.

Potential future campaign themes may include new collections, seasonal work, the relief process, and gifting, subject to separate approval and real content.

### 4.3 ORIGINAL provenance band

Keep the compact two-column band directly below the Hero. The band is the concise authenticity statement; it must not become the later long-form Brand Story section.

ORIGINAL means authentic Rilavere provenance. It does not support inventor, global-priority, establishment-year, or technical-origin claims.

## 5. Selected Pieces product rail

### Role

Show purchasable work immediately after the brand-origin band without claiming unsupported sales rank.

### Content

- Default title: `Selected Pieces`.
- Source: one manually selected Shopify collection.
- Cards: Dawn `card-product` output with real image, title, price, availability, URL, and native product behavior.
- No `Bestseller`, `Top`, popularity, rating, scarcity, or inventory badge unless supplied by verified Shopify data.

### Layout and interaction

- Desktop: horizontal rail with three to four complete cards and a partial next-card cue.
- Mobile: touch-native horizontal scroll with scroll snap.
- Previous/next buttons are real buttons with accessible names and disabled edge states.
- No automatic motion.
- Preserve Cmd/Ctrl-click behavior through real product links.

### Empty state

- Theme Editor: show a clear instruction to select a collection.
- Live storefront: hide the rail if no collection/products are available; do not ship Dawn placeholder products.

## 6. Customer Reviews

### Visual reference

Use the Abstract House anatomy: short review title, concise statement, reviewer label, optional location, and optional related product link. Cards should read as editorial proof, not generic testimonial tiles.

### Truth boundary

- No invented customer names, star ratings, quotations, locations, verification labels, or product associations.
- Initial implementation contains no public review content.
- In Shopify design mode, empty blocks may display explicit editor instructions.
- On the live storefront, the entire section hides until at least one real review block is complete.
- `Verified` may appear only when the review source and verification basis are recorded.

### Theme Editor blocks

Each review block supports:

- short title;
- review body;
- reviewer display name;
- optional location;
- optional rating;
- optional source label and source URL;
- optional related product label and URL.

## 7. Rilavere Art Finder

### Purpose

Create a meaningful three-step discovery path rather than a decorative mood-axis preview.

### Approved fields

#### Subject

- Tree of Life
- Nature & Wildlife
- Coastal & Ocean
- Holiday & Winter
- Fantasy & Myth

#### Mood

- Calm
- Luminous
- Dramatic
- Joyful
- Mysterious
- Festive

#### Format

- Portrait
- Square
- Landscape

### Data model

The eventual functional finder depends on Shopify product metafields or filterable product data:

- `custom.subject`
- `custom.mood`
- `custom.format`

Shopify Search & Discovery must expose those definitions as storefront filters. The homepage UI may build a collection/filter URL only after the mappings exist.

### Interaction rules

- One selection per step in the initial release.
- Selection state is visible and keyboard accessible.
- The CTA names the result action, for example `Browse matching pieces`.
- Do not display a fabricated result count.
- If filter mappings are incomplete, design mode shows setup guidance and the live CTA does not pretend to return matched results.
- Size and colour are intentionally excluded because the next section owns those dimensions.

## 8. Full-width concept video

### Source and brand correction

Use `概念视频2.mp4` as the source. It is a 1920×1080 H.264 video, 30 seconds long.

The source contains the superseded `VITREORA` end card and cannot ship unchanged. Preserve the source file and create a separate optimized theme derivative whose end card uses the approved `rilavere-primary-logo.svg` identity. Do not rename the Rilavere brand or redraw the Logo.

### Presentation

- Full-bleed 16:9 field inspired by BIG Wall Décor.
- Mid-page placement after Art Finder.
- The embedded video already carries its own copy; avoid a second competing text overlay.
- Optional small CTA may sit below the video rather than obscure the relief imagery.

### Playback and accessibility

- Autoplay only when muted and `playsinline`.
- Provide a poster image.
- Respect `prefers-reduced-motion`: show the poster instead of autoplay.
- Provide an accessible description of the visual sequence.
- Avoid a hidden audio track; if meaningful audio is introduced later, controls and captions become mandatory.
- Optimize the shipping derivative for storefront delivery and do not upload the 25.8 MB working source unchanged.

## 9. Shop by Size × Art by Colour

### Structure

One combined discovery section with two tabs:

- `Shop by Size`
- `Art by Colour`

Both tabs share the same large-image horizontal rail, controls, spacing, and mobile behavior.

### Initial size groups

- Small
- Medium
- Large
- Statement

Specific inch/centimetre ranges remain optional Theme Editor copy until real product measurements are organized. Do not invent ranges.

### Initial colour groups

- Warm Neutrals
- Blue & Teal
- Green
- Red & Amber
- Black & White
- Multicolour

### Card settings

Every discovery card has:

- title;
- image;
- destination URL;
- optional short descriptor;
- optional real size range for size cards.

Desktop shows a partial next card; mobile uses native horizontal scrolling and scroll snap. Tabs must be keyboard operable and expose their selected panel semantically.

## 10. New Arrivals

### Purpose

Create the second commerce moment using newly prepared artwork while keeping placeholder imagery distinct from purchasable Shopify products.

### Sources

- Initial visual placeholders may use images from `产品的一些实拍图片/KEVIN生成浮雕画/`.
- The folder contains portrait, square, and landscape compositions suitable for responsive card testing.
- Placeholder cards must not invent product names, prices, inventory, reviews, or purchase links.

### Source modes

The section supports two explicit states:

1. `Preview images`: editor-configured artwork images and neutral preview labels, with no commerce claims.
2. `Shopify collection`: real Dawn product cards from a selected New Arrivals collection.

Switching to real products is a Theme Editor action after catalog setup.

### Layout

Use a horizontal product/image rail, separated from Selected Pieces by Art Finder, video, and size/colour discovery so the repetition is not immediate.

## 11. Featured Collections

### Approved collection groups

- Tree of Life
- Nature & Wildlife
- Coastal & Ocean
- Holiday & Winter
- Fantasy & Myth
- Western & Americana

### Rationale

Do not use `Top 20 Artists`: Rilavere does not currently operate an artist marketplace. Do not use `Top 20` or `Most Popular` until real ranking data exists.

The approved groups match the current artwork subjects and avoid duplicating the separate size and colour discovery section.

### Layout

- Desktop: six-tile editorial grid with varied image proportions, not six identical cards.
- Mobile: horizontal scroll with one strong card and a visible next-card cue.
- Every tile requires a real collection/page URL before live display.
- Kevin images may serve as preview imagery until collection imagery is finalized.

## 12. Newsletter

Retain Dawn's real newsletter form and submission behavior.

- No fake giveaway or discount.
- Theme Editor controls heading, body copy, and section colour scheme.
- Keep one email field, a real label, submit state, success state, and Shopify error behavior.
- The newsletter is an editorial pause before the deeper brand close.

## 13. Brand Story

### Role

Tell the longer Rilavere story near the bottom of the homepage without repeating the concise ORIGINAL provenance band.

### Content structure

- one strong relief/lifestyle image;
- one declarative heading;
- one short paragraph about observable colour, light, and surface;
- link to the future Our Story page;
- optional independent ORIGINAL seal, kept subordinate to the primary Logo and artwork.

No unsupported founder history, establishment year, material claim, manufacturing claim, certification, invention claim, or global-priority statement is introduced.

## 14. Rilavere trust-information band

Replace unavailable media/client logos with four accurate Rilavere statements:

- `ORIGINAL RILAVERE PROVENANCE`
- `DIMENSIONAL RELIEF SURFACE`
- `SHAPED BY LIGHT & COLOR`
- `CHECKOUT POWERED BY SHOPIFY`

The band is text-led and restrained. It is not a four-card icon grid and does not impersonate awards, media coverage, certifications, or institutional clients.

Theme Editor may later switch the section to a verified logo mode when real press, partner, client, or certification assets exist.

## 15. Multi-column footer

### Structure

Reference `测试范例网页前端页面.jpg` for hierarchy, not copy.

Desktop footer:

```text
Rilavere Logo + short brand description
Shop menu
About menu
Help menu
Social links
----------------------------------------
Country / language where enabled
Dynamic payment icons
Optional certification marks
Policies / copyright
```

Mobile footer uses collapsible or stacked sections without hiding legal, localization, or contact destinations.

### Data and truth rules

- Menus come from Shopify Navigation.
- Payment icons come from enabled Shopify payment types, not hardcoded images.
- Social links come from Dawn theme settings.
- Certification mark slots are empty by default and render only when a real image, label, and destination are configured.
- Do not duplicate the main Newsletter section inside the footer.
- Preserve Markets/localization, policy links, accessibility, and app-injected content.

## 16. Visual and interaction system

### Continuity

- Preserve Rilavere v0.1 Marcellus/Karla typography and mineral/ink/amber palette.
- Real artwork supplies colour; interface amber remains scarce.
- Square media and crisp editorial fields continue to dominate; 12px facets remain reserved for actions.

### Rhythm

Avoid a page made entirely of same-sized sliders:

- product rail;
- reviews strip;
- three-step finder;
- full-width video;
- tabbed discovery rail;
- second product/image rail;
- asymmetric collection grid;
- quiet newsletter;
- image/text story;
- text-led trust band.

### Horizontal interactions

- No auto-scrolling commerce rails.
- Arrow buttons appear only when overflow exists.
- Touch uses native horizontal scrolling.
- Keyboard focus remains visible and focused cards scroll into view.
- Reduced-motion mode disables decorative transitions without disabling navigation.

## 17. Theme Editor manual configuration checklist

After implementation, Peter must receive a final handoff identifying the following Theme Editor actions.

### Required before live review

- Select the `Selected Pieces` collection and product count.
- Add, remove, or leave Customer Reviews empty; complete real review/source fields before live display.
- Configure Art Finder headings and CTA after filter mappings are ready.
- Upload/select the optimized Rilavere concept-video derivative and poster.
- Add images, links, and optional descriptors for all size and colour cards.
- Choose `Preview images` or `Shopify collection` for New Arrivals.
- Replace or approve Kevin preview imagery.
- Add collection images and destinations for all six Featured Collections.
- Set Newsletter heading and body copy.
- Add Brand Story image, copy, and destination.
- Review the four trust statements; leave logo mode disabled until verified assets exist.
- Assign Shop, About, and Help footer menus.
- Add verified social URLs.
- Add certification images only when documentation exists.

### Verify but do not manually fake

- Payment icons must reflect enabled Shopify payment providers.
- Country/language selectors must reflect Shopify Markets.
- Product prices, availability, images, and product URLs must remain live Shopify data.

## 18. Shopify Admin work outside Theme Editor

The following work cannot be completed solely in Theme Editor:

- create and populate the Selected Pieces and New Arrivals collections;
- create collection/page destinations for the six Featured Collections;
- create product metafield definitions for Subject, Mood, and Format;
- populate those metafields on products;
- enable the metafields in Shopify Search & Discovery filters;
- maintain real product price, inventory, variant, and availability data;
- configure Shopify Markets, payment providers, policy pages, and Navigation records;
- establish a verified source for future customer reviews, media logos, client logos, and certifications.

## 19. Responsive, accessibility, and performance requirements

- Validate at 1440px, 1024px, 749px, 390px, and 375px.
- No horizontal page overflow; horizontal content stays inside its own scroll container.
- All rail, tab, video, form, and footer controls are keyboard accessible.
- Focus targets remain clear of the fixed Header.
- Images use responsive widths, explicit dimensions, meaningful alternatives, and lazy loading below the fold.
- Product cards continue using Dawn's responsive image and price paths.
- The video uses an optimized derivative, poster, muted inline playback, and a reduced-motion fallback.
- Empty collections, incomplete reviews, missing images, long labels, localization expansion, and disabled links have deliberate states.
- Theme Editor section reloads do not duplicate event listeners.

## 20. Verification requirements

- Schema JSON parses for every new/modified Section.
- Homepage order contract matches this specification.
- Dawn commerce/navigation preservation tests remain green.
- Unsupported brand/material/review/ranking/media claims remain absent.
- Review section hides live when empty.
- Selected Pieces and collection-backed New Arrivals render real Dawn product cards.
- Preview-mode New Arrivals never renders fake commerce data.
- Art Finder query construction is tested against configured filter keys and URL encoding.
- Rail buttons, tab semantics, keyboard focus, scroll snap, disabled states, and reduced motion are tested.
- Theme Check introduces no new Rilavere warnings or errors.
- Local visual fixtures must represent real theme empty/default states instead of hardcoding richer content than Shopify will render.

## 21. Explicitly out of scope

- Navigation redesign.
- Hero carousel implementation.
- Product, collection, Our Story, or Art Finder result-page design.
- Real customer-review import or moderation workflow.
- Claims of Bestseller, Top 20, awards, certifications, media coverage, corporate clients, inventor status, or category priority without evidence.
- SEO/GEO implementation.
- Shopify upload, push, publish, or live-theme replacement.

## 22. Completion gate

This homepage phase is complete only when:

- the approved upper homepage remains intact;
- all new sections follow the locked order;
- live commerce sections use Shopify data;
- preview-only content is visibly separated from purchasable content;
- every manual Theme Editor and Shopify Admin dependency is handed off;
- desktop/mobile visual QA, keyboard QA, contract tests, and Theme Check pass;
- Peter completes Shopify CLI visual review and approves the homepage before other pages begin.

