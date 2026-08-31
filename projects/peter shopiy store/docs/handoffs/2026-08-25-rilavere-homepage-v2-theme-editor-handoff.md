# Rilavere Homepage v2 — Theme Editor / Shopify Admin Handoff

**Date:** 2026-08-25  
**Theme:** `crystal-relief-theme`  
**Brand:** Rilavere v0.1 provisional working identity  
**Publish status:** Local implementation only; no Shopify upload or publish is authorized by this document.

## Theme Editor actions

- [ ] **Selected Pieces** — choose the intended collection, product count, heading, introduction, and View All destination. The code currently uses `all` only so the local/CLI preview has real Dawn product cards.
- [ ] **Customer Reviews** — add only sourced reviews. Complete the review title, body, reviewer display name, optional location/rating, source label/URL, and optional product link, then enable `Approved for public display after source review`. Blocks without approval or a source URL remain hidden.
- [ ] **Art Finder** — confirm heading, introduction, CTA label, results collection, and the three filter keys.
- [ ] **Art Finder** — keep `Enable live matching` off until the Shopify Admin filter checklist below is complete; turn it on only after real matching URLs have been verified.
- [ ] **Concept Video** — the theme includes the optimized Rilavere MP4 and poster fallback. Optionally upload/select a Shopify-hosted override video. Verify reduced-motion behavior after selection.
- [ ] **Shop by Size** — add final images, links, optional descriptors, and only verified size ranges for Small, Medium, Large, and Statement.
- [ ] **Art by Colour** — add final images, links, and optional descriptors for Warm Neutrals, Blue & Teal, Green, Red & Amber, Black & White, and Multicolour.
- [ ] **New Arrivals** — choose `Preview images` or `Shopify collection`. Replace/approve Kevin preview imagery and rename every preview label before live launch.
- [ ] **Featured Collections** — select a real Shopify collection for Tree of Life, Nature & Wildlife, Coastal & Ocean, Holiday & Winter, Fantasy & Myth, and Western & Americana. Each tile derives its URL and default image from that collection; title/image overrides remain optional.
- [ ] **Newsletter** — confirm heading and body copy without an unsupported discount, giveaway, or frequency promise.
- [ ] **Brand Story** — add the final story image, copy, and destination. Decide whether the independent ORIGINAL seal remains visible.
- [ ] **Trust Band** — review the four approved statements. Do not add awards, media, client, or certification claims without evidence.
- [ ] **Footer** — the live default contains one `Explore` link-list using the temporary `footer` menu handle. Add separate Shop, About, and Help link-list blocks only after their distinct Shopify Navigation menus exist.
- [ ] **Footer** — add verified social URLs in Theme Settings.
- [ ] **Footer** — add certification images only when documentation exists. Empty image blocks are hidden publicly.

## Shopify Admin actions outside Theme Editor

- [ ] Create and populate the final Selected Pieces collection.
- [ ] Create and populate the New Arrivals collection before switching that Section to collection mode.
- [ ] Create collection/page destinations for all six Featured Collections.
- [ ] Create `custom.subject`, `custom.mood`, and `custom.format` product metafield definitions.
- [ ] Populate Subject, Mood, and Format metafields on every relevant product.
- [ ] Enable those metafields in Shopify Search & Discovery filters.
- [ ] Test a complete Subject + Mood + Format URL, then enable live matching in Theme Editor.
- [ ] Maintain real product images, prices, variants, inventory, availability, and product URLs.
- [ ] Configure the five-item `main-menu` Navigation records and verify active states.
- [ ] Configure Markets, enabled payment providers, policies, language, and country data.
- [ ] Establish recorded sources for future reviews, media logos, corporate clients, and certifications.

## Current intentional preview states

- Customer Reviews is hidden publicly while empty and shows guidance only in Theme Editor.
- When `Enable live matching` is off, the live Art Finder shows an honest setup-pending message and a Browse All fallback. Theme Editor still displays the full three-step preview.
- Size/Colour and Featured Collections show Kevin-derived preview imagery only inside Theme Editor/local fixtures while destinations are missing. Unresolved cards are hidden on the live storefront.
- New Arrivals starts in explicit preview mode and contains no authored price, inventory, rating, or availability data.
- Selected Pieces and collection-backed New Arrivals hide publicly when their selected collection has no products; Theme Editor shows setup guidance instead of Dawn fake product cards.
- The concept film uses `preload="none"`, starts only after entering the viewport, pauses when it leaves, provides a Play/Pause button, and does not autoplay for reduced-motion visitors.
- Payment icons remain driven by enabled Shopify payment providers.
- Country/language controls remain driven by Shopify Markets.
- SEO/GEO remains registered as paused in the RED requirements document.

## Video asset record

- Editable ChatCut project: `Rilavere Concept Film — Brand End Card`
- Project ID: `52229300-7017-400d-961c-b35ade340ad2`
- Theme video: `assets/rilavere-concept-film-v1.mp4`
- Poster: `assets/rilavere-concept-film-poster.webp`
- Delivery video: 1920×1080, 30 fps, 30 seconds, H.264, no audio, fast-start, approximately 6.1 MB.
- The old VITREORA closing identity is covered from 25–30 seconds by the approved Rilavere v0.1 primary Logo treatment.

