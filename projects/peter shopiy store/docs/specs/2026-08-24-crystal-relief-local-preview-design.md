# Crystal Relief Local Preview Design

**Date:** 2026-08-24  
**Status:** Awaiting final review  
**Owner:** Peter

## Goal

Create an isolated, browser-openable homepage preview that lets Peter judge the proposed visual direction before any Shopify theme work begins. The preview is a design prototype, not a replacement storefront and not a source of product, policy, or fulfillment claims.

## Isolation and files

The preview will live in a new workspace-level directory named `crystal-relief-preview/`. It will not import from, write to, or modify `crystal-relief-theme/` or `shopify-dawn-original/`.

Planned files:

- `crystal-relief-preview/index.html` — semantic page structure and preview content.
- `crystal-relief-preview/styles.css` — responsive visual system and motion preferences.
- `crystal-relief-preview/script.js` — small progressive enhancements only.
- `crystal-relief-preview/assets/` — browser-safe copies or derived previews of approved workspace imagery.
- `crystal-relief-preview/README.md` — local opening instructions and prototype limitations.

## Selected approach

Use one static HTML page with separate CSS and JavaScript. This is faster to review and easier to discard or translate into Dawn sections than a multi-page prototype. A multi-page static site would add repeated navigation and content without improving the first visual decision. Editing a copied Dawn theme was rejected because Peter explicitly wants visual approval before theme changes.

## Audience and job

The preview represents a US-facing art and home-decor storefront. Its single job is to show, within the first viewport, that the product is framed artwork whose visible value comes from reflective, raised surface detail, then make product browsing the obvious next action.

## Visual direction

The working direction is **cold gallery, black frame, raking-light reveal**.

- Gallery Ice `#F4F7F7`: primary ground.
- Relief White `#FFFFFF`: clean product fields.
- Frame Black `#0F1113`: navigation, primary text, and CTA.
- Mineral Gray `#CCD3D6`: rules, quiet surfaces, and metadata.
- Crystal Teal `#1E6670`: focus, links, and restrained interactive emphasis.
- Display role: Bricolage Grotesque with a resilient sans-serif fallback.
- Body role: Noto Sans with system fallbacks.
- Utility role: Azeret Mono for measurements and compact metadata.

The sole expressive risk is a raking-light product-detail moment: verified front and angled-detail imagery transition through opacity and transform only. If suitable real imagery is unavailable, the prototype shows a clearly labeled media placeholder rather than manufacturing product evidence. Reduced-motion mode renders the final static state.

## Page sequence

1. Compact announcement area carrying preview status, not a shipping promise.
2. Sticky gallery-style header with text-based temporary identity, anchor navigation, search affordance, and cart affordance.
3. First viewport: short factual headline, primary Browse pieces action, secondary Explore by mood action, and one dominant product/media composition.
4. Three representative product cards for Life Tree, Christmas Tree, and Santa Claus, explicitly marked as working names where needed.
5. Relief proof section pairing front, angled, and macro-detail media slots with fact-safe labels.
6. Art Finder teaser showing the five approved mood axes as a visual interaction preview; it does not claim real recommendation accuracy or persist product scores.
7. Configurable brand/craft story slot that states content is pending verified factory information.
8. Newsletter visual treatment without submitting data.
9. Footer with navigation and clearly labeled policy placeholders.

## Components and behavior

- Header collapses into an accessible mobile navigation button.
- Anchor links use native links and preserve keyboard behavior.
- Product cards support focus, hover, long titles, USD price formatting, and honest preview labels.
- Art Finder sliders use native range inputs with visible labels and values. They demonstrate interaction appearance only; no fabricated scoring model is attached.
- A small media toggle may demonstrate front/detail comparison when two verified browser-safe assets exist.
- Newsletter and cart controls are non-transactional and identify the page as a prototype.
- All interactive controls have visible focus, at least 44px touch targets, and reduced-motion behavior.

## Responsive behavior

- 1440px: asymmetric first viewport and spacious four-column rhythm.
- 1024px: reduced hero overlap and three-column product presentation.
- 768px: stacked hero with two-column product cards.
- 375px: single-column reading order, compact header, and vertically grouped Art Finder controls.

The layout must not require horizontal scrolling at any supported width.

## Content and asset rules

- No invented certification, review, sales, material, shipping, return, or manufacturing claim.
- Working prices may appear only when labeled as internal-preview data: USD 39.90 and USD 59.90 from the RED.
- Watermarked AI room scenes are excluded.
- Browser-unsafe HEIC files remain untouched; any preview conversion is a separate derivative inside the preview directory.
- Generated or derived visuals must retain a note identifying their source and intended page role.
- Missing factual content is presented as a clear preview note, never as public-facing copy.

## Non-goals

- No Shopify Liquid, Theme Editor schema, product form, cart, Checkout, search, or collection-filter implementation.
- No modification of either Dawn directory.
- No external publishing, store upload, authentication, analytics, or data collection.
- No full Art Finder ranking engine.

## Acceptance criteria

- Opening `crystal-relief-preview/index.html` locally produces a coherent homepage without a build step.
- The page presents the approved gallery/relief direction at 375, 768, 1024, and 1440px.
- Keyboard focus, native controls, reduced motion, alt text, and image dimensions are present.
- Every uncertain product or company statement is visibly identified as preview-only or omitted.
- `git diff` for `crystal-relief-theme/` and `shopify-dawn-original/` remains empty after implementation.


