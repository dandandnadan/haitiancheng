# Rilavere Launch Pages Design

**Date:** 2026-08-25  
**Theme:** `crystal-relief-theme` on Shopify Dawn 16.0.0  
**Brand:** Rilavere v0.1 provisional working identity  
**Scope:** All RED-approved launch pages other than the completed homepage

## 1. Outcome

Extend the approved homepage visual language through the full launch journey: browse artwork, narrow choices, evaluate a product, add it to cart, reach Shopify Checkout, understand the brand, contact the business, and read business-approved policies. Every surface must remain editable through Shopify products, collections, pages, menus, metafields, and Theme Editor settings.

The delivery is theme-local only. It does not upload, publish, configure payments, create Shopify Admin records, or write unverified business facts.

## 2. Approved Scope

- Product detail page.
- All Products and normal collection pages.
- Search results and predictive-search-compatible presentation.
- Cart page while preserving the existing cart drawer and Checkout entry.
- About / brand and craft story page.
- Contact page using Shopify's native contact form.
- Shipping, returns, privacy, and terms page structure.
- Lightweight Art Finder as an alternate collection experience.
- Shared responsive, accessibility, empty-state, and Theme Editor behavior.
- Existing Dawn blog and artist-story-capable templates remain reserved and absent from launch navigation until approved content exists.

## 3. Non-Goals and Truth Boundaries

- SEO/GEO remains **raised and paused**. Existing Dawn title, description, canonical, social metadata, structured data, and Shopify-generated behavior remain intact; no new schema, robots rules, AI-crawler rules, or GEO content system enters this batch.
- No View in Room, AI recommendation, visual search, customer-behavior learning, ERP, custom Checkout, or payment integration.
- No invented reviews, certifications, awards, customer logos, sales volume, materials, relief height, delivery timing, refund promises, or market-leadership claims.
- `ORIGINAL` means authentic Rilavere provenance. The theme must not use `EST.`, `FIRST`, `1ST`, `THE ORIGINAL`, `WORLD'S FIRST`, or `invented by`.
- Product price, SKU, weight, inventory, exact dimensions, and purchasable options remain Shopify product data. The theme never hard-codes the unverified USD 39.99, 20/30, or approximately 6 mm values.
- The current single-size launch model remains: a product with only Shopify's default variant shows no meaningless size selector. When real `Size` variants are added later, Dawn exposes and updates them automatically.

## 4. Approach Decision

### Chosen: Dawn extension with alternate templates

Keep Dawn's main commerce sections and data flow, apply a route-aware Rilavere presentation layer, and add only a few brand-specific editorial sections. This gives the store a deliberate identity without forking product forms, facets, cart logic, search, pagination, recommendations, or app-block behavior.

### Rejected: Duplicate every Dawn section

Copying `main-product`, collection grid, search, and cart into Rilavere-only versions would offer unrestricted markup control but create a large maintenance fork and increase the chance of breaking Shopify behavior.

### Rejected: Custom app or headless storefront

A custom filtering service or Hydrogen rebuild would expand scope, delay launch, and contradict the approved Dawn-first workflow.

## 5. Visual Continuity

The remaining pages inherit `DESIGN.md` without changing the brand world:

- Mineral Canvas `#F2E8D8`, Warm-White Surface `#FCF8F1`, Near-Black Ink `#111111`, Stone Muted `#8E8375`, Mineral Rule `#DED2C2`, and scarce Amber Edge Light `#DCA567`.
- Rilavere Marcellus carries editorial declarations; Rilavere Karla carries navigation, descriptions, filters, prices, forms, and transactional feedback.
- Artwork and product media remain square and flat. Cards do not gain rounded shells or decorative shadows.
- Buttons retain the approved 12 px tactile facet. Inputs and editorial containers stay square.
- Depth comes from relief photography, tonal fields, and restrained transparency rather than glass effects or gradients.
- Motion is limited to direct feedback and brief opacity/translation transitions. All non-essential motion disappears under `prefers-reduced-motion`.

The local UI/UX design-system search supported a spacious premium-commerce hierarchy and subtle motion. Its suggested liquid-glass style, gold palette, and Cormorant/Montserrat pairing were rejected because they conflict with the approved Rilavere v0.1 system.

## 6. Architecture

### 6.1 Shared shell

`layout/theme.liquid` continues to own the real Shopify document, global header, footer, platform scripts, and template body class. The Rilavere brand layer loads on every route. A new page presentation stylesheet loads across non-home launch templates while homepage-specific CSS remains isolated.

The desktop header continues to use `rilavere-primary-logo.svg`; mobile and favicon use `rilavere-primary-mark.svg`. The combined Logo + ORIGINAL lockup never becomes the ordinary header asset.

### 6.2 Dawn-owned commerce

The following remain Dawn-owned and functionally unchanged:

- `main-product`, product form, variant picker, price, inventory, quantity, pickup, dynamic Checkout, media gallery, zoom, app blocks, and product recommendations.
- `main-collection-product-grid`, Search & Discovery facets, sorting, product count, pagination, and product cards.
- `main-search`, predictive search, result types, filters, sorting, and pagination.
- `main-cart-items`, `main-cart-footer`, discount display, quantity changes, removal, errors, notes, subtotal, and Checkout.

Rilavere changes presentation and template composition, not the underlying purchase logic.

### 6.3 Rilavere-owned editorial units

New sections have one responsibility each:

- `rilavere-page-hero`: compact editorial page introduction with optional image, eyebrow, title, text, and Theme Editor controls.
- `rilavere-product-provenance`: optional product authenticity and relief-evidence band using the independent ORIGINAL seal, editable copy, and optional detail image.
- `rilavere-story-chapter`: reusable image/copy chapter for About and craft storytelling, with controlled image position and no unsupported default claims.
- `rilavere-art-finder-intro`: explains Subject, Mood, and Format discovery above the native alternate collection experience and exposes an honest setup-pending state.

The sections use Shopify image pickers, rich text, URLs, collection selectors, and blocks. Public output hides unresolved optional media and editor-only setup notes.

## 7. Page Designs

### 7.1 Product detail

**Job:** Establish visual confidence, support option selection, and make purchase action unambiguous.

Desktop uses a media-led split: the square gallery occupies the larger left field and the product information rail remains sticky on the right. Mobile places media first, followed by title, live price, meaningful variants, quantity, add-to-cart, dynamic Checkout, descriptions, and expandable supporting information.

The page keeps visible product title, live price/compare-at price, availability, variant states, quantity, add-to-cart loading/error states, payment terms, pickup availability, share behavior, and app blocks. The variant picker naturally disappears for a single default variant and reappears when Shopify receives real options.

Below the purchase area, the optional provenance band uses the independent ORIGINAL seal once, explains authentic Rilavere source in editable language, and may show a real close-up or angled detail. Related products become an editorial square-image rail/grid using live Shopify recommendations.

### 7.2 All Products and collections

**Job:** Make a visually rich catalogue easy to scan, filter, and sort.

The collection banner becomes a compact editorial introduction rather than an oversized empty hero. Collection image and description remain Shopify-controlled. The product grid uses square image fields, Marcellus product names, quiet prices, visible availability states, and optional secondary images without making hover the only way to access information.

Desktop retains four columns where space allows; mobile retains two compact columns. Filters, sorting, active-filter removal, product count, pagination, and empty states remain native. At 1024 px and below, filter controls must not crowd the title or create horizontal overflow.

### 7.3 Search

**Job:** Help a visitor recover quickly from an uncertain query.

The search page opens with a prominent but compact search field and a clear result count. Product results share the collection card system. Article/page results remain supported by Dawn but visually secondary. Empty and no-result states provide a direct Browse All path without implying unavailable products.

Predictive search continues to use Dawn's live behavior, keyboard navigation, result grouping, and announcements.

### 7.4 Cart

**Job:** Let the visitor verify the order and continue to Shopify Checkout without friction.

Desktop uses a clear items-and-summary composition; mobile stacks items above the summary. Product image, title, selected options, price, quantity, discounts, removal, errors, cart note, subtotal, and Checkout remain live. The Checkout button is the strongest action; secondary shopping links remain visually quieter.

An empty cart uses restrained brand language and a Browse All action. Payment icons remain driven only by enabled Shopify payment providers. The existing cart drawer and cart notification remain functional and visually compatible.

### 7.5 About / brand and craft story

**Job:** Explain why the surface, light, and viewing angle matter, and clarify provenance without inventing company history.

The default alternate template uses:

1. A compact image-led page hero.
2. A chapter about raised surface and changing light, written as observable product experience.
3. A relief-evidence chapter using replaceable real imagery.
4. A provenance chapter with one independent ORIGINAL seal and the explicit meaning “authentic Rilavere source.”
5. A quiet CTA back to the collection or Art Finder.

All copy and images remain editable. The page does not add founder dates, invention claims, workshop geography, material specifications, or production promises.

### 7.6 Contact

**Job:** Offer a reliable route for product, order, and general questions.

The page uses a compact introduction beside or above Shopify's native contact form. Name, email, phone, and message behavior remain Dawn/Shopify-owned, including validation, success, and error handling. Default copy invites questions but does not promise a response time. Store email, phone, address, hours, and social channels appear only when configured with verified information.

### 7.7 Policy pages

**Job:** Provide a complete visual and structural shell while keeping legal and operational commitments business-authored.

One alternate `page.policy` template serves Shipping, Returns, Privacy, and Terms pages. It renders the Shopify page title and body in a readable editorial measure. Empty editor guidance is visible only in Theme Editor; no policy is auto-generated or copied from another store.

Peter creates the four Shopify Page records, supplies approved text, and assigns the template. Policy links then come from Shopify policies/footer menus.

### 7.8 Art Finder

**Job:** Reduce catalogue choice through understandable filters without presenting a false AI system.

Art Finder is delivered as an alternate collection template assigned to a dedicated collection. This keeps the product grid, pagination, sorting, availability, product cards, and filter URLs native to Shopify.

The page begins with a Rilavere editorial introduction and uses Search & Discovery filters for the latest approved fields: Subject, Mood, and Format. Desktop uses the native vertical facet rail beside results; mobile uses Dawn's accessible filter drawer. A selected result state is explainable through active filter chips and the URL.

Before `custom.subject`, `custom.mood`, and `custom.format` are populated and enabled as filters, the page still shows the selected collection and an honest setup-pending note. It must not fabricate match counts, labels, or ranked recommendations. The older five semantic-slider concept remains deferred because its catalogue scoring model was never approved; it does not block this launch-safe filter version.

## 8. Responsive and Interaction Rules

- Validate 375, 768, 1024, and 1440 px widths.
- Interactive targets are at least 44 by 44 px where practical and never rely on hover alone.
- Focus remains visible with a 2 px current-color outline and 4 px offset where component defaults do not already provide an equal or stronger treatment.
- Fixed or sticky elements must not obscure focus targets, validation, product actions, or headings.
- Product media reserves aspect ratio to avoid layout shift. Below-the-fold images use Shopify responsive image helpers and lazy loading.
- Long product titles, prices, compare-at prices, option names, filter values, search terms, and translated text may wrap without overlap.
- Horizontal scrolling is reserved for intentional product rails; the document itself must not overflow.
- Reduced-motion users receive stable final states without delayed access to information or controls.

## 9. Empty, Error, and Pending States

- Empty collection: retain Dawn's clear reset-filter or Browse All recovery.
- No search results: retain the query field, explain that no matches were found, and offer Browse All.
- Unavailable product/variant: preserve disabled purchase states and Shopify availability text.
- Add-to-cart error: preserve the native live error region and focus/readability.
- Empty cart: show one direct collection action and no fake urgency.
- Missing optional image/copy: collapse the optional region publicly; show setup guidance in Theme Editor.
- Art Finder not configured: show the collection normally plus an editor-controlled pending explanation; do not disable browsing.
- Empty policy body: do not invent terms; Theme Editor shows setup guidance while public output remains structurally safe.

## 10. Theme Editor and Shopify Admin Boundary

Theme code supplies layouts, styling, safe defaults, and honest fallback states. Peter later configures:

- Real products, titles, descriptions, prices, variants, inventory, SKUs, weights, and media.
- Collections, collection descriptions/images, and collection membership.
- Product metafields and Search & Discovery filters for Subject, Mood, and Format.
- About, Contact, Shipping, Returns, Privacy, and Terms Page records and alternate template assignments.
- Main menu and footer menus linking to the created resources.
- Verified contact details, policy text, social links, payment providers, Markets, tax, shipping, and Checkout settings.
- Product-specific provenance/detail imagery and any business-approved claims.

The final handoff must separate Theme Editor actions from Shopify Admin actions and identify every placeholder or disabled gate.

## 11. Testing Strategy

Implementation follows test-first contract development:

1. Add failing Node contract tests for stylesheet loading, template composition, Dawn section preservation, alternate templates, safe copy, Logo/seal hierarchy, Art Finder gating, and Theme Editor schemas.
2. Implement the minimum Liquid, JSON, CSS, and JavaScript required to pass each contract.
3. Run all Node tests after each page group.
4. Run Shopify Theme Check and treat new errors as blocking. Existing Dawn baseline warnings are recorded separately and not silently attributed to this batch.
5. Render representative local fixtures at 375, 768, 1024, and 1440 px. Inspect desktop and mobile together in one bounded finish pass, fix the full defect batch, and perform one confirmation pass.
6. Review the changed UI files against the current Vercel Web Interface Guidelines and fix blocking/high-impact findings.
7. In Shopify CLI preview, Peter verifies real product data, variants, filters, predictive search, cart changes, and Checkout entry before any upload or publish decision.

## 12. Acceptance Criteria

- Every RED-approved launch page has a complete Rilavere template or Dawn-backed branded route.
- No launch-path page visibly falls back to untouched Dawn styling or meaningless placeholder copy.
- Product, collection, search, cart, Checkout entry, app blocks, Markets, and Theme Editor behavior remain intact.
- Product and policy facts come from Shopify data or approved editable content, never from theme assumptions.
- Art Finder remains useful before filter setup and becomes live through native Shopify filters after Admin configuration.
- The page system is coherent at 375, 768, 1024, and 1440 px with no document-level horizontal overflow.
- Focus, labels, semantic headings, error recovery, reduced motion, and touch targets meet the project quality floor.
- SEO/GEO stays paused while Dawn's existing metadata behavior remains undamaged.
- No Shopify upload or publication occurs as part of local implementation.

