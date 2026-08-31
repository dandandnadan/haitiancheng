# Rilavere Art Finder and Launch QA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver an honest, Shopify-native Art Finder collection template, then verify and document the complete Rilavere launch-page system for Theme Editor and Shopify Admin handoff.

**Architecture:** Art Finder is an alternate collection template, so the existing Dawn collection grid, facets, sorting, pagination, product cards, and filter URLs remain authoritative. A small intro section controls explanation and pending/live messaging; final QA combines contract tests, Theme Check, bounded responsive inspection, current web-interface guidance, and a concrete configuration handoff.

**Tech Stack:** Shopify Liquid, alternate JSON collection template, CSS, Node `node:test`, Shopify Search & Discovery, Shopify Theme Check, local browser fixture/Shopify CLI preview.

---

## File Map

- Create `tests/rilavere-art-finder-page.contract.test.mjs`: alternate-template, native-filter, safe-copy, and pending-state contracts.
- Create `sections/rilavere-art-finder-intro.liquid`: editorial introduction and honest filter-readiness state.
- Create `templates/collection.art-finder.json`: alternate collection template using Dawn's vertical facets and product grid.
- Modify `assets/rilavere-pages.css`: Art Finder desktop/mobile layout and controls.
- Create `tests/fixtures/rilavere-launch-pages-preview.html`: representative static visual fixture for page-system QA only.
- Create `tests/rilavere-launch-preview.test.mjs`: structural checks for the fixture and responsive hooks.
- Create `docs/2026-08-25-rilavere-launch-pages-theme-editor-handoff.md`: exact Theme Editor and Shopify Admin actions.
- Modify `../PRODUCT.md`: replace the stale workspace-level “homepage-only batch” statement with the completed launch-page scope after implementation passes. This file sits outside the theme Git repository and is not included in a theme commit.

### Task 1: Add the launch-safe Art Finder introduction

**Files:**
- Create: `tests/rilavere-art-finder-page.contract.test.mjs`
- Create: `sections/rilavere-art-finder-intro.liquid`

- [ ] **Step 1: Write the failing Art Finder section tests**

Create `tests/rilavere-art-finder-page.contract.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Art Finder intro is honest about filter readiness and keeps browsing available', () => {
  const source = read('sections/rilavere-art-finder-intro.liquid');

  assert.match(source, /filters_ready/);
  assert.match(source, /collection\.title/);
  assert.match(source, /#ProductGridContainer/);
  assert.doesNotMatch(source, /AI[- ]powered|perfect match|\d+ matches|WORLD['’]S FIRST/i);
});

test('Art Finder schema uses the latest approved Subject, Mood, and Format language', () => {
  const source = read('sections/rilavere-art-finder-intro.liquid');

  for (const label of ['Subject', 'Mood', 'Format']) assert.match(source, new RegExp(label));
  assert.doesNotMatch(source, /Calm.{0,12}Intense|Nature.{0,12}Urban|Geometric.{0,12}Organic/i);
});
```

- [ ] **Step 2: Run the tests and verify missing-file failure**

Run:

```powershell
node --test tests/rilavere-art-finder-page.contract.test.mjs
```

Expected: FAIL because the intro section does not exist.

- [ ] **Step 3: Create the Art Finder intro section**

Create `sections/rilavere-art-finder-intro.liquid`:

```liquid
{%- assign finder_title = section.settings.heading | default: collection.title -%}
<section class="rilavere-finder-page color-{{ section.settings.color_scheme }}" aria-labelledby="RilavereFinderTitle-{{ section.id }}">
  <div class="page-width rilavere-finder-page__grid">
    <div class="rilavere-finder-page__copy">
      {%- if section.settings.eyebrow != blank -%}<p class="rilavere-finder-page__eyebrow">{{ section.settings.eyebrow | escape }}</p>{%- endif -%}
      <h1 id="RilavereFinderTitle-{{ section.id }}">{{ finder_title | escape }}</h1>
      <div class="rte">{{ section.settings.text }}</div>
    </div>
    <div class="rilavere-finder-page__guide" aria-label="Art Finder filter guide">
      <p><span>Subject</span> What the artwork depicts.</p>
      <p><span>Mood</span> The feeling it brings forward.</p>
      <p><span>Format</span> The shape of the composition.</p>
    </div>
  </div>
  <div class="page-width rilavere-finder-page__status">
    {%- if section.settings.filters_ready -%}
      <p>{{ section.settings.ready_text | escape }}</p>
    {%- else -%}
      <p>{{ section.settings.pending_text | escape }}</p>
    {%- endif -%}
    <a href="#ProductGridContainer">{{ section.settings.browse_label | escape }}</a>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere Finder intro",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "text", "id": "eyebrow", "default": "Art Finder", "label": "Eyebrow" },
    { "type": "inline_richtext", "id": "heading", "label": "Heading", "info": "Leave blank to use the collection title." },
    { "type": "richtext", "id": "text", "default": "<p>Narrow the collection through three understandable parts of the artwork.</p>", "label": "Text" },
    { "type": "checkbox", "id": "filters_ready", "default": false, "label": "Subject, Mood, and Format filters are configured and verified" },
    { "type": "text", "id": "ready_text", "default": "Use the filters to narrow the collection.", "label": "Ready message" },
    { "type": "text", "id": "pending_text", "default": "Filter matching is being prepared. Every available piece remains open to browse below.", "label": "Pending message" },
    { "type": "text", "id": "browse_label", "default": "Browse the collection", "label": "Browse link label" },
    { "type": "color_scheme", "id": "color_scheme", "default": "scheme-1", "label": "Color scheme" }
  ],
  "presets": [{ "name": "Rilavere Finder intro" }]
}
{% endschema %}
```

- [ ] **Step 4: Run the section tests and commit**

Run:

```powershell
node --test tests/rilavere-art-finder-page.contract.test.mjs
```

Expected: PASS.

Commit:

```powershell
git add tests/rilavere-art-finder-page.contract.test.mjs sections/rilavere-art-finder-intro.liquid
git commit -m "feat: add the launch-safe Art Finder intro"
```

### Task 2: Compose the alternate Art Finder collection template

**Files:**
- Modify: `tests/rilavere-art-finder-page.contract.test.mjs`
- Create: `templates/collection.art-finder.json`
- Modify: `assets/rilavere-pages.css`

- [ ] **Step 1: Add a failing alternate-template contract**

Append:

```js
test('Art Finder is an alternate collection that keeps Dawn native filtering', () => {
  const template = JSON.parse(read('templates/collection.art-finder.json'));
  const types = Object.values(template.sections).map((section) => section.type);
  const grid = template.sections['product-grid'];

  assert.deepEqual(types, ['rilavere-art-finder-intro', 'main-collection-product-grid']);
  assert.equal(grid.settings.enable_filtering, true);
  assert.equal(grid.settings.enable_sorting, true);
  assert.equal(grid.settings.filter_type, 'vertical');
  assert.equal(grid.settings.image_ratio, 'square');
  assert.equal(grid.settings.show_secondary_image, true);
});
```

- [ ] **Step 2: Run the test and verify the template is missing**

Run:

```powershell
node --test tests/rilavere-art-finder-page.contract.test.mjs
```

Expected: FAIL because `collection.art-finder.json` does not exist.

- [ ] **Step 3: Create the alternate collection template**

Create `templates/collection.art-finder.json`:

```json
{
  "sections": {
    "intro": {
      "type": "rilavere-art-finder-intro",
      "settings": {
        "eyebrow": "Art Finder",
        "heading": "Find the piece that feels like you.",
        "text": "<p>Narrow the collection through three understandable parts of the artwork.</p>",
        "filters_ready": false,
        "ready_text": "Use the filters to narrow the collection.",
        "pending_text": "Filter matching is being prepared. Every available piece remains open to browse below.",
        "browse_label": "Browse the collection",
        "color_scheme": "scheme-1"
      }
    },
    "product-grid": {
      "type": "main-collection-product-grid",
      "settings": {
        "products_per_page": 16,
        "columns_desktop": 3,
        "color_scheme": "scheme-1",
        "image_ratio": "square",
        "image_shape": "default",
        "show_secondary_image": true,
        "show_vendor": false,
        "show_rating": false,
        "quick_add": "none",
        "enable_filtering": true,
        "filter_type": "vertical",
        "enable_sorting": true,
        "columns_mobile": "2",
        "padding_top": 48,
        "padding_bottom": 72
      }
    }
  },
  "order": ["intro", "product-grid"]
}
```

- [ ] **Step 4: Add Art Finder styling**

Append:

```css
.rilavere-finder-page {
  padding: clamp(6rem, 9vw, 11rem) 0 clamp(4rem, 6vw, 7rem);
  color: var(--rilavere-ink);
  background: var(--rilavere-surface);
}

.rilavere-finder-page__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(28rem, 0.9fr);
  gap: clamp(4rem, 8vw, 10rem);
}

.rilavere-finder-page h1 {
  max-width: 11ch;
  margin: 0;
  font-size: clamp(5.2rem, 7vw, 9.2rem);
  line-height: 0.94;
}

.rilavere-finder-page__eyebrow {
  margin: 0 0 1.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.rilavere-finder-page__copy .rte {
  max-width: 56rem;
  margin-top: 2.8rem;
}

.rilavere-finder-page__guide {
  border-top: 1px solid var(--rilavere-rule);
}

.rilavere-finder-page__guide p {
  display: grid;
  grid-template-columns: 8rem 1fr;
  gap: 2rem;
  margin: 0;
  padding: 1.8rem 0;
  border-bottom: 1px solid var(--rilavere-rule);
}

.rilavere-finder-page__guide span {
  font-weight: 700;
}

.rilavere-finder-page__status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  margin-top: clamp(3.2rem, 5vw, 5.6rem);
  padding-top: 2rem;
  border-top: 1px solid var(--rilavere-rule);
}

.rilavere-finder-page__status p {
  margin: 0;
  color: var(--rilavere-muted);
}

.rilavere-finder-page__status a {
  color: inherit;
  font-weight: 700;
  text-underline-offset: 0.4rem;
}

.template-suffix-art-finder .facets-vertical .facets-wrapper {
  padding-right: clamp(2.4rem, 4vw, 5rem);
}

@media screen and (max-width: 749px) {
  .rilavere-finder-page__grid {
    grid-template-columns: 1fr;
  }

  .rilavere-finder-page__status {
    align-items: flex-start;
    flex-direction: column;
  }
}
```

- [ ] **Step 5: Run all tests and Theme Check**

Run:

```powershell
node --test tests/*.test.mjs
shopify theme check
```

Expected: all tests PASS and no new Theme Check blocking error.

- [ ] **Step 6: Commit the alternate template**

```powershell
git add tests/rilavere-art-finder-page.contract.test.mjs templates/collection.art-finder.json assets/rilavere-pages.css
git commit -m "feat: build the Rilavere Art Finder collection"
```

### Task 3: Add one bounded visual QA fixture

**Files:**
- Create: `tests/fixtures/rilavere-launch-pages-preview.html`
- Create: `tests/rilavere-launch-preview.test.mjs`

- [ ] **Step 1: Write a failing fixture contract**

Create `tests/rilavere-launch-preview.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('launch-page fixture represents every page family and uses production styles', () => {
  const fixture = read('tests/fixtures/rilavere-launch-pages-preview.html');

  assert.match(fixture, /\.\.\/\.\.\/assets\/rilavere-brand\.css/);
  assert.match(fixture, /\.\.\/\.\.\/assets\/rilavere-pages\.css/);
  for (const surface of ['product', 'collection', 'search', 'cart', 'about', 'contact', 'policy', 'art-finder']) {
    assert.match(fixture, new RegExp(`data-preview-surface="${surface}"`));
  }
});
```

- [ ] **Step 2: Run the test and verify the fixture is missing**

Run:

```powershell
node --test tests/rilavere-launch-preview.test.mjs
```

Expected: FAIL because the fixture does not exist.

- [ ] **Step 3: Create the representative fixture**

Create a semantic HTML document at `tests/fixtures/rilavere-launch-pages-preview.html` that:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Rilavere launch pages preview</title>
    <link rel="stylesheet" href="../../assets/base.css">
    <link rel="stylesheet" href="../../assets/rilavere-brand.css">
    <link rel="stylesheet" href="../../assets/rilavere-pages.css">
  </head>
  <body class="template-page">
    <nav aria-label="Preview surfaces">
      <a href="#product">Product</a><a href="#collection">Collection</a><a href="#search">Search</a><a href="#cart">Cart</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#policy">Policy</a><a href="#art-finder">Art Finder</a>
    </nav>
    <main>
      <section id="product" class="template-product" data-preview-surface="product"><div class="product page-width"><div class="product__title"><h1>Product detail</h1></div><p>Live Shopify title, price, variants, and actions occupy this composition.</p><button class="button" type="button">Add to cart</button></div></section>
      <section id="collection" class="template-collection" data-preview-surface="collection"><div class="collection-hero"><div class="page-width"><h1 class="collection-hero__title">Collection</h1><p>Square artwork grid with native filters and sorting.</p></div></div></section>
      <section id="search" class="template-search" data-preview-surface="search"><div class="template-search__header"><h1>Search</h1><label>Search the collection <input class="search__input field__input" type="search"></label></div></section>
      <section id="cart" class="template-cart" data-preview-surface="cart"><div class="page-width title-wrapper-with-link"><h1 class="title">Your cart</h1><p>Items and Shopify Checkout summary.</p><button class="button cart__checkout-button" type="button">Check out</button></div></section>
      <section id="about" class="rilavere-page-hero" data-preview-surface="about"><div class="page-width rilavere-page-hero__grid"><div class="rilavere-page-hero__copy"><h1>Made to meet the light.</h1><p>Observable relief and provenance story.</p></div></div></section>
      <section id="contact" class="template-page template-suffix-contact" data-preview-surface="contact"><div class="page-width contact"><h1>Tell us what you are looking for.</h1><label>Email <input class="field__input" type="email"></label><label>Message <textarea class="text-area"></textarea></label></div></section>
      <section id="policy" class="template-page template-suffix-policy rilavere-page-content" data-preview-surface="policy"><div class="page-width rilavere-page-content__inner"><h1>Store information</h1><p>Business-approved Shopify Page content appears here.</p></div></section>
      <section id="art-finder" class="template-collection template-suffix-art-finder rilavere-finder-page" data-preview-surface="art-finder"><div class="page-width rilavere-finder-page__grid"><div class="rilavere-finder-page__copy"><h1>Find the piece that feels like you.</h1><p>Subject · Mood · Format</p></div><div class="rilavere-finder-page__guide"><p><span>Subject</span> What the artwork depicts.</p><p><span>Mood</span> The feeling it brings forward.</p><p><span>Format</span> The shape of the composition.</p></div></div></section>
    </main>
  </body>
</html>
```

Use the snippet exactly as the initial fixture. It exercises the production route and component selectors without adding invented product prices, policies, reviews, or company details.

- [ ] **Step 4: Run the fixture contract**

Run:

```powershell
node --test tests/rilavere-launch-preview.test.mjs
```

Expected: PASS.

- [ ] **Step 5: Capture one bounded desktop/mobile inspection set**

Serve the theme directory with the existing local static-server method. Capture the fixture at 1440×1000 and 375×812, then inspect together for:

- document-level horizontal overflow;
- clipped headings or controls;
- unreadable text contrast;
- focus visibility;
- square media and flat cards;
- inconsistent type, radius, or spacing;
- mobile filter/form/action crowding.

Fix every observed defect in one batch in `assets/rilavere-pages.css`, then capture one confirmation set and stop polishing.

- [ ] **Step 6: Commit the visual fixture and bounded fixes**

```powershell
git add tests/fixtures/rilavere-launch-pages-preview.html tests/rilavere-launch-preview.test.mjs assets/rilavere-pages.css
git commit -m "test: add Rilavere launch page visual fixture"
```

### Task 4: Run final interface, theme, and truth-boundary review

**Files:**
- Review: `layout/theme.liquid`
- Review: `assets/rilavere-pages.css`
- Review: `sections/rilavere-*.liquid`
- Review: `templates/product.json`
- Review: `templates/collection*.json`
- Review: `templates/search.json`
- Review: `templates/cart.json`
- Review: `templates/page*.json`

- [ ] **Step 1: Load the Impeccable craft floor immediately before the finish pass**

Read `.agents/skills/impeccable/reference/craft-floor.md` from the workspace root and apply only requirements consistent with `DESIGN.md` and the approved spec.

- [ ] **Step 2: Fetch the current Web Interface Guidelines**

Fetch:

```text
https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md
```

Audit the changed UI files in terse `file:line` form, then fix blocking/high-impact findings in one batch. Do not change the approved visual direction.

- [ ] **Step 3: Run complete automated verification**

Run:

```powershell
node --test tests/*.test.mjs
shopify theme check
git diff --check
rg -n "WORLD.?S FIRST|THE ORIGINAL|invented by|\bFIRST\b|\b1ST\b|EST\.|Lorem ipsum|USD 39\.99|6mm|five days|free returns" layout sections snippets templates assets
```

Expected:

- all Node tests PASS;
- Theme Check has no new blocking error;
- no whitespace errors;
- truth-boundary scan returns no newly authored prohibited or unverified public claim.

- [ ] **Step 4: Inspect the final diff and protected Dawn references**

Run:

```powershell
git status --short
git diff --stat
git diff -- layout/theme.liquid templates sections assets tests docs
```

Confirm no edit exists under `shopify-dawn-original`, no Logo source under `.worktrees/.../design/` changed, and no theme upload/publish command ran.

### Task 5: Write the Theme Editor/Admin handoff and close the batch

**Files:**
- Create: `docs/2026-08-25-rilavere-launch-pages-theme-editor-handoff.md`
- Modify: `../PRODUCT.md` (workspace context file outside the theme Git repository)

- [ ] **Step 1: Write the handoff with exact configuration groups**

Create the handoff with these headings and concrete checklists:

```markdown
# Rilavere Launch Pages — Theme Editor / Shopify Admin Handoff

## Publish status
Local implementation only; no Shopify upload or publication has occurred.

## Theme Editor
- Product provenance image, copy, seal visibility, and related-products settings.
- About hero and three story chapters; replace every placeholder image and approve copy.
- Contact hero and optional Shopify Page body.
- Art Finder intro copy and `filters_ready` gate.

## Shopify Admin
- Create/verify products, media, USD prices, single-size launch data, variants, inventory, SKUs, and weights.
- Create collections and assign `collection.art-finder` to the dedicated Art Finder collection.
- Create/populate `custom.subject`, `custom.mood`, and `custom.format`; enable them in Search & Discovery; test URLs; then turn on `filters_ready`.
- Create About, Contact, Shipping, Returns, Privacy, and Terms Pages; assign `page.about`, `page.contact`, or `page.policy` as appropriate.
- Configure main/footer menus, Markets, shipping, taxes, payments, policies, and verified contact/social data.

## Shopify CLI verification
- Product title/media/price/availability/variants/add-to-cart/dynamic Checkout.
- Collection filters/sort/pagination and Art Finder active filters.
- Predictive search and search results.
- Cart drawer, cart page quantity/remove/errors/subtotal/Checkout.
- Contact success/error behavior.
- 375/768/1024/1440 responsive review.

## Intentional gates
- SEO/GEO remains raised and paused.
- Art Finder is useful as a collection before filter readiness and never fabricates matches.
- Empty policy content is not replaced with AI-authored terms.
- Blog and artist stories remain unexposed without approved content.
```

- [ ] **Step 2: Update the stale product-context scope sentence**

In `../PRODUCT.md`, change:

```markdown
- The current implementation batch is homepage-only.
```

to:

```markdown
- The current implementation batch extends the approved homepage system across the remaining RED-approved launch pages.
```

Do not change brand, evidence, or fact-boundary content.

- [ ] **Step 3: Run the final verification once more**

Run:

```powershell
node --test tests/*.test.mjs
shopify theme check
git diff --check
git status --short
```

Expected: all tests PASS; no new Theme Check blocking error; only the known unrelated untracked `FRONTEND_DESIGN_WORKFLOW.md` may remain.

- [ ] **Step 4: Commit the handoff and context update**

```powershell
git add docs/2026-08-25-rilavere-launch-pages-theme-editor-handoff.md
git commit -m "docs: hand off Rilavere launch page configuration"
```

## Launch-QA Plan Completion Check

The batch is complete only when every plan task is committed, automated checks pass, the responsive fixture receives one bounded fix/confirmation cycle, the current web-interface review has no blocking finding, the handoff clearly separates Theme Editor from Shopify Admin, and no upload or publish action has occurred.

