# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary launch audience: customers in the United States evaluating dimensional wall art for their homes or as gifts.
- Current delivery audience: Peter and the business owner reviewing the store through Shopify theme preview before public launch.

## Product Purpose

Rilavere presents and sells dimensional relief artwork through a Shopify storefront. The site must help a first-time visitor understand the visible relationship between raised surface, color, light, and viewing angle, discover suitable pieces, and continue into Shopify's native purchase flow.

## Positioning

Rilavere focuses on artwork whose raised, glossy surface participates in the visual result. `ORIGINAL` identifies authentic Rilavere provenance. It does not claim that Rilavere was the global inventor or the earliest company to use the process.

## Operating Context

- Shopify Dawn 16.0.0 is the storefront and commerce foundation.
- Development happens in `crystal-relief-theme` and is previewed through Shopify CLI.
- `shopify-dawn-original` remains an untouched functional reference.
- Product, collection, price, variant, inventory, cart, localization, app-block, and checkout behavior remains Shopify-native.

## Capabilities and Constraints

- The launch scope includes homepage, collections, product detail, lightweight Art Finder, search, cart, About, Contact, checkout entry, and policy-page structure.
- The current implementation batch is homepage-only.
- SEO/GEO implementation is recorded as paused and does not enter the homepage batch.
- Product materials, exact relief height, delivery timing, certifications, sales volume, reviews, and public policies remain unconfirmed unless supplied through approved business data.
- Theme images and copy must remain replaceable through Shopify data or Theme Editor settings.
- No theme upload or publication occurs without Peter's separate approval.

## Brand Commitments

- Brand working version: **Rilavere v0.1**, a provisional working identity.
- Do not rename Rilavere or redesign the Logo without Peter's explicit approval.
- `rilavere-primary-logo.svg` is the desktop header and primary brand-area Logo.
- `rilavere-primary-mark.svg` is the mobile, favicon, and small-size mark.
- `rilavere-original-seal.svg` is an independent provenance seal for selected hero, brand-story, product-authenticity, or packaging contexts.
- `rilavere-primary-original-lockup.svg` is reserved for promotional areas that intentionally combine brand and provenance; it is not a normal header Logo.
- The source SVGs in `crystal-relief-theme/.worktrees/rilavere-logo-concepts/design/rilavere-logo/svg/` remain unchanged. Runtime copies are transparent, compressed derivatives stored in `crystal-relief-theme/assets/`.
- `ORIGINAL` means authentic Rilavere source. Prohibited unsupported wording includes `EST.`, `FIRST`, `THE ORIGINAL`, `WORLD'S FIRST`, and `invented by`.

## Evidence on Hand

- Approved hero screenshots and generated scene asset in `crystal-relief-preview/review/` and `crystal-relief-preview/assets/life-tree-scene-v1.png`.
- Real product photography in `产品的一些实拍图片/`, including front, angled, macro detail, and back views.
- Rilavere v0.1 Logo source files in the ignored Logo-concepts worktree.
- Requirements and truth boundaries in `docs/requirements/2026-08-24-crystal-relief-shopify-red.md`.
- No approved public reviews, awards, certifications, market-leadership evidence, or inventor claim is on hand.

## Product Principles

1. Preserve Shopify commerce behavior before changing presentation.
2. Demonstrate relief through real imagery and observable visual facts.
3. Keep brand provenance distinct from competitive or inventor claims.
4. Make important content and imagery editable rather than hard-coded.
5. Complete and verify the whole customer path before adding advanced capabilities.

## Accessibility & Inclusion

The storefront must support keyboard navigation, visible focus, semantic heading order, descriptive image alternatives, readable contrast, touch targets suitable for mobile, and a static experience under reduced-motion preferences.
