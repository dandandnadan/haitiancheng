# Rilavere Commerce Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn Dawn's product, collection, search, and cart routes into a coherent Rilavere purchase journey without replacing Shopify-native commerce behavior.

**Architecture:** Load one route-scoped Rilavere page stylesheet from `layout/theme.liquid`, retain Dawn's existing main sections and JavaScript, and add only one product-specific provenance section. Template JSON changes composition and safe defaults; CSS changes presentation; Node contract tests protect the Dawn feature boundary.

**Tech Stack:** Shopify Dawn 16.0.0, Liquid, JSON templates, CSS, Node `node:test`, Shopify Theme Check.

---

## File Map

- Create `tests/rilavere-commerce-pages.contract.test.mjs`: contract tests for global loading, PDP composition, Dawn sections, safe copy, and collection/search/cart defaults.
- Create `assets/rilavere-pages.css`: non-home visual system for commerce and later editorial pages, scoped by template body classes.
- Modify `layout/theme.liquid`: load the stylesheet and expose an optional template-suffix body class.
- Create `sections/rilavere-product-provenance.liquid`: optional, editable provenance and relief-evidence band.
- Modify `templates/product.json`: insert the provenance band and refine the related-products composition without replacing `main-product`.
- Modify `templates/collection.json`: tune collection presentation while retaining native facets, sorting, and pagination.
- Modify `templates/search.json`: tune search presentation while retaining native search behavior.
- Modify `templates/cart.json`: tune cart spacing while retaining native cart and Checkout sections.

### Task 1: Establish the route-level contract and stylesheet hook

**Files:**
- Create: `tests/rilavere-commerce-pages.contract.test.mjs`
- Create: `assets/rilavere-pages.css`
- Modify: `layout/theme.liquid:285`
- Modify: `layout/theme.liquid:339`

- [ ] **Step 1: Write the failing route-level test**

Create `tests/rilavere-commerce-pages.contract.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('loads the shared Rilavere page layer and exposes alternate-template suffixes', () => {
  const layout = read('layout/theme.liquid');

  assert.match(layout, /'rilavere-pages\.css' \| asset_url \| stylesheet_tag/);
  assert.match(layout, /template-suffix-\{\{ template\.suffix \| handle \}\}/);
});

test('the shared page layer preserves the approved visual tokens', () => {
  const css = read('assets/rilavere-pages.css');

  assert.match(css, /--rilavere-canvas/);
  assert.match(css, /--rilavere-surface/);
  assert.match(css, /--rilavere-amber/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});
```

- [ ] **Step 2: Run the test and verify the missing stylesheet contract fails**

Run:

```powershell
node --test tests/rilavere-commerce-pages.contract.test.mjs
```

Expected: FAIL because `rilavere-pages.css` is not loaded and does not exist.

- [ ] **Step 3: Add the global stylesheet hook and suffix class**

In `layout/theme.liquid`, immediately after `rilavere-brand.css`, add:

```liquid
{{ 'rilavere-pages.css' | asset_url | stylesheet_tag }}
```

Extend the `<body>` class without removing existing classes:

```liquid
<body class="template-{{ request.page_type | handle }}{% if template.suffix != blank %} template-suffix-{{ template.suffix | handle }}{% endif %} gradient{% if settings.animations_hover_elements != 'none' %} animate--hover-{{ settings.animations_hover_elements }}{% endif %}">
```

Create `assets/rilavere-pages.css` with the shared foundation:

```css
:root {
  --rilavere-canvas: #f2e8d8;
  --rilavere-surface: #fcf8f1;
  --rilavere-ink: #111111;
  --rilavere-muted: #8e8375;
  --rilavere-rule: #ded2c2;
  --rilavere-amber: #dca567;
}

.template-product,
.template-collection,
.template-search,
.template-cart,
.template-page {
  color: var(--rilavere-ink);
  background: var(--rilavere-canvas);
}

.template-product main,
.template-collection main,
.template-search main,
.template-cart main,
.template-page main {
  font-family: "Rilavere Karla", var(--font-body-family);
}

.template-product main h1,
.template-product main h2,
.template-collection main h1,
.template-collection main h2,
.template-search main h1,
.template-search main h2,
.template-cart main h1,
.template-cart main h2,
.template-page main h1,
.template-page main h2 {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-weight: 400;
}

.template-product :focus-visible,
.template-collection :focus-visible,
.template-search :focus-visible,
.template-cart :focus-visible,
.template-page :focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .template-product *,
  .template-collection *,
  .template-search *,
  .template-cart *,
  .template-page * {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

- [ ] **Step 4: Run the route-level test and the existing homepage suite**

Run:

```powershell
node --test tests/rilavere-commerce-pages.contract.test.mjs tests/rilavere-home.contract.test.mjs tests/rilavere-art-finder.test.mjs
```

Expected: PASS. The homepage contract remains unchanged.

- [ ] **Step 5: Commit the shared page foundation**

```powershell
git add layout/theme.liquid assets/rilavere-pages.css tests/rilavere-commerce-pages.contract.test.mjs
git commit -m "feat: establish Rilavere launch page foundation"
```

### Task 2: Build the product-detail composition

**Files:**
- Modify: `tests/rilavere-commerce-pages.contract.test.mjs`
- Create: `sections/rilavere-product-provenance.liquid`
- Modify: `templates/product.json`
- Modify: `assets/rilavere-pages.css`

- [ ] **Step 1: Add failing PDP contract tests**

Append:

```js
test('product template keeps Dawn commerce and adds one provenance passage', () => {
  const template = JSON.parse(read('templates/product.json'));
  const types = Object.values(template.sections).map((section) => section.type);

  assert.equal(types.filter((type) => type === 'main-product').length, 1);
  assert.ok(types.includes('rilavere-product-provenance'));
  assert.ok(types.includes('related-products'));

  const blocks = Object.values(template.sections.main.blocks).map((block) => block.type);
  for (const required of ['title', 'price', 'variant_picker', 'quantity_selector', 'buy_buttons', 'description']) {
    assert.ok(blocks.includes(required), `missing Dawn product block: ${required}`);
  }
});

test('product provenance uses the independent seal and no prohibited claims', () => {
  const source = read('sections/rilavere-product-provenance.liquid');

  assert.match(source, /rilavere-original-seal\.svg/);
  assert.match(source, /image_picker/);
  assert.doesNotMatch(source, /WORLD['’]S FIRST|THE ORIGINAL|invented by|\bFIRST\b|\b1ST\b|EST\./i);
});
```

- [ ] **Step 2: Run the test and verify the provenance contract fails**

Run:

```powershell
node --test tests/rilavere-commerce-pages.contract.test.mjs
```

Expected: FAIL because the section and template entry do not exist.

- [ ] **Step 3: Create the product provenance section**

Create `sections/rilavere-product-provenance.liquid`:

```liquid
<section class="rilavere-product-proof color-{{ section.settings.color_scheme }}">
  <div class="page-width rilavere-product-proof__grid{% if section.settings.image == blank %} rilavere-product-proof__grid--text-only{% endif %}">
    {%- if section.settings.image != blank -%}
      <div class="rilavere-product-proof__media">
        {{ section.settings.image | image_url: width: 1600 | image_tag: loading: 'lazy', widths: '480, 750, 1000, 1400, 1600', sizes: '(min-width: 990px) 50vw, 100vw', alt: section.settings.image.alt | default: section.settings.heading }}
      </div>
    {%- endif -%}
    <div class="rilavere-product-proof__copy">
      {%- if section.settings.show_seal -%}
        <img class="rilavere-product-proof__seal" src="{{ 'rilavere-original-seal.svg' | asset_url }}" alt="Rilavere ORIGINAL provenance seal" width="1000" height="360" loading="lazy">
      {%- endif -%}
      <h2>{{ section.settings.heading | escape }}</h2>
      <div class="rte">{{ section.settings.text }}</div>
      {%- if request.design_mode and section.settings.image == blank -%}
        <p class="rilavere-editor-note">Choose a verified close-up or angled product image for this provenance passage.</p>
      {%- endif -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere provenance",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "image_picker", "id": "image", "label": "Verified detail image" },
    { "type": "checkbox", "id": "show_seal", "default": true, "label": "Show ORIGINAL provenance seal" },
    { "type": "inline_richtext", "id": "heading", "default": "Authentic Rilavere provenance.", "label": "Heading" },
    { "type": "richtext", "id": "text", "default": "<p>Rilavere ORIGINAL identifies a piece presented through the authentic Rilavere source.</p>", "label": "Text" },
    { "type": "color_scheme", "id": "color_scheme", "default": "scheme-1", "label": "Color scheme" }
  ],
  "presets": [{ "name": "Rilavere provenance" }]
}
{% endschema %}
```

- [ ] **Step 4: Compose the PDP from Dawn plus provenance**

In `templates/product.json`, add a `provenance` section after `main`:

```json
"provenance": {
  "type": "rilavere-product-provenance",
  "settings": {
    "show_seal": true,
    "heading": "Authentic Rilavere provenance.",
    "text": "<p>Rilavere ORIGINAL identifies a piece presented through the authentic Rilavere source.</p>",
    "color_scheme": "scheme-1"
  }
}
```

Set `main.settings.padding_top` to `48`, `main.settings.padding_bottom` to `48`, related-products `image_ratio` to `square`, `show_secondary_image` to `true`, and order sections as:

```json
["main", "disclosures", "provenance", "related-products"]
```

Do not remove or rename Dawn product blocks.

- [ ] **Step 5: Add the PDP visual layer**

Append to `assets/rilavere-pages.css`:

```css
.template-product .product {
  padding-top: clamp(3.2rem, 6vw, 7.2rem);
  padding-bottom: clamp(5.6rem, 8vw, 10rem);
}

.template-product .product__title h1 {
  max-width: 12ch;
  font-size: clamp(4.2rem, 5.6vw, 7.2rem);
  line-height: 0.98;
  letter-spacing: -0.015em;
}

.template-product .product__media,
.template-product .product__media img {
  border-radius: 0;
}

.template-product .price,
.template-product .product__tax,
.template-product .product__sku {
  font-variant-numeric: tabular-nums;
}

.template-product .product-form__buttons .button,
.template-product .shopify-payment-button__button {
  min-height: 4.8rem;
  border-radius: 12px;
}

.rilavere-product-proof {
  padding: clamp(6.4rem, 10vw, 12rem) 0;
  color: var(--rilavere-ink);
  background: var(--rilavere-surface);
}

.rilavere-product-proof__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(28rem, 0.92fr);
  align-items: center;
  gap: clamp(4rem, 8vw, 10rem);
}

.rilavere-product-proof__grid--text-only {
  grid-template-columns: minmax(0, 68rem);
  justify-content: center;
}

.rilavere-product-proof__media img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.rilavere-product-proof__seal {
  display: block;
  width: min(20rem, 56%);
  height: auto;
  margin-bottom: 3.2rem;
}

.rilavere-product-proof h2 {
  max-width: 10ch;
  margin: 0 0 2.4rem;
  font-size: clamp(4.2rem, 5.4vw, 7.2rem);
  line-height: 1;
}

@media screen and (max-width: 749px) {
  .rilavere-product-proof__grid {
    grid-template-columns: 1fr;
    gap: 3.2rem;
  }
}
```

- [ ] **Step 6: Verify the PDP contract and full Node suite**

Run:

```powershell
node --test tests/*.test.mjs
```

Expected: all tests PASS.

- [ ] **Step 7: Commit the PDP**

```powershell
git add tests/rilavere-commerce-pages.contract.test.mjs sections/rilavere-product-provenance.liquid templates/product.json assets/rilavere-pages.css
git commit -m "feat: shape the Rilavere product detail journey"
```

### Task 3: Shape collection and search browsing

**Files:**
- Modify: `tests/rilavere-commerce-pages.contract.test.mjs`
- Modify: `templates/collection.json`
- Modify: `templates/search.json`
- Modify: `assets/rilavere-pages.css`

- [ ] **Step 1: Add failing collection/search preservation tests**

Append:

```js
test('collection and search keep native facets, sorting, and pagination-ready grids', () => {
  const collection = JSON.parse(read('templates/collection.json'));
  const search = JSON.parse(read('templates/search.json'));
  const collectionGrid = collection.sections['product-grid'];
  const searchMain = search.sections.main;

  assert.equal(collectionGrid.type, 'main-collection-product-grid');
  assert.equal(collectionGrid.settings.enable_filtering, true);
  assert.equal(collectionGrid.settings.enable_sorting, true);
  assert.equal(collectionGrid.settings.image_ratio, 'square');
  assert.equal(collectionGrid.settings.show_secondary_image, true);
  assert.equal(searchMain.type, 'main-search');
  assert.equal(searchMain.settings.enable_filtering, true);
  assert.equal(searchMain.settings.enable_sorting, true);
  assert.equal(searchMain.settings.image_ratio, 'square');
});
```

- [ ] **Step 2: Run the test and verify current image defaults fail**

Run:

```powershell
node --test tests/rilavere-commerce-pages.contract.test.mjs
```

Expected: FAIL because collection/search still use `adapt` and do not show secondary images.

- [ ] **Step 3: Update collection and search JSON settings**

In both templates set:

```json
"image_ratio": "square",
"show_secondary_image": true,
"show_vendor": false,
"show_rating": false,
"columns_desktop": 4,
"columns_mobile": "2"
```

Keep normal collection filtering horizontal. Keep all existing Dawn section types and do not add authored prices, ratings, or stock labels.

- [ ] **Step 4: Add collection/search styling**

Append:

```css
.template-collection .collection-hero,
.template-search .template-search__header {
  color: var(--rilavere-ink);
  background: var(--rilavere-surface);
}

.template-collection .collection-hero__inner,
.template-search .template-search__header {
  padding-top: clamp(5.6rem, 8vw, 9.6rem);
  padding-bottom: clamp(4rem, 6vw, 7.2rem);
}

.template-collection .collection-hero__title,
.template-search .template-search__header h1 {
  max-width: 15ch;
  margin: 0;
  font-size: clamp(4.8rem, 6.4vw, 8.4rem);
  line-height: 0.98;
}

.template-collection .facet-filters,
.template-search .facet-filters,
.template-collection .mobile-facets__wrapper,
.template-search .mobile-facets__wrapper {
  font-family: "Rilavere Karla", var(--font-body-family);
}

.template-collection .card__heading,
.template-search .card__heading {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-size: clamp(1.9rem, 2vw, 2.3rem);
  font-weight: 400;
}

.template-collection .card__media,
.template-search .card__media,
.template-collection .card,
.template-search .card {
  border-radius: 0;
}

.template-collection .price,
.template-search .price {
  color: var(--rilavere-muted);
  font-variant-numeric: tabular-nums;
}

.template-search .search__input.field__input {
  min-height: 5.6rem;
  border-radius: 0;
}

@media screen and (max-width: 749px) {
  .template-collection .collection-hero__title,
  .template-search .template-search__header h1 {
    font-size: clamp(4rem, 13vw, 5.8rem);
  }
}
```

- [ ] **Step 5: Run the contract and full Node suite**

Run:

```powershell
node --test tests/*.test.mjs
```

Expected: all tests PASS.

- [ ] **Step 6: Commit collection and search**

```powershell
git add tests/rilavere-commerce-pages.contract.test.mjs templates/collection.json templates/search.json assets/rilavere-pages.css
git commit -m "feat: brand collection and search discovery"
```

### Task 4: Shape the cart page without changing its data flow

**Files:**
- Modify: `tests/rilavere-commerce-pages.contract.test.mjs`
- Modify: `templates/cart.json`
- Modify: `assets/rilavere-pages.css`

- [ ] **Step 1: Add a failing cart boundary test**

Append:

```js
test('cart keeps Dawn items, summary, and checkout blocks', () => {
  const cart = JSON.parse(read('templates/cart.json'));
  const types = Object.values(cart.sections).map((section) => section.type);
  const footerBlocks = Object.values(cart.sections['cart-footer'].blocks).map((block) => block.type);

  assert.deepEqual(types, ['main-cart-items', 'main-cart-footer']);
  assert.ok(footerBlocks.includes('subtotal'));
  assert.ok(footerBlocks.includes('buttons'));
  assert.equal(cart.sections['cart-items'].settings.padding_top, 56);
});
```

- [ ] **Step 2: Run the test and verify the spacing assertion fails**

Run:

```powershell
node --test tests/rilavere-commerce-pages.contract.test.mjs
```

Expected: FAIL because cart top padding is still `36`.

- [ ] **Step 3: Update cart template spacing only**

Set `cart-items.settings.padding_top` and `padding_bottom` to `56`, and `cart-footer.settings.padding_bottom` to `72`. Keep section types, block types, and order unchanged.

- [ ] **Step 4: Add the cart visual layer**

Append:

```css
.template-cart .title-wrapper-with-link .title,
.template-cart .cart__empty-text {
  font-size: clamp(4.8rem, 6vw, 7.6rem);
  line-height: 1;
}

.template-cart .cart-items,
.template-cart .cart__footer {
  border-color: var(--rilavere-rule);
}

.template-cart .cart-item__name {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-size: 2.1rem;
}

.template-cart .cart-item__price-wrapper,
.template-cart .totals__total-value {
  font-variant-numeric: tabular-nums;
}

.template-cart .cart__checkout-button,
.cart-drawer .cart__checkout-button {
  min-height: 4.8rem;
  border-radius: 12px;
}

.template-cart .cart__warnings .button {
  min-height: 4.8rem;
  border-radius: 12px;
}
```

- [ ] **Step 5: Run all Node tests and Theme Check**

Run:

```powershell
node --test tests/*.test.mjs
shopify theme check
```

Expected: Node tests PASS. Theme Check has no new blocking error; pre-existing Dawn warnings are recorded separately.

- [ ] **Step 6: Review the commerce diff for prohibited static replacements**

Run:

```powershell
git diff --check
git diff -- layout/theme.liquid templates/product.json templates/collection.json templates/search.json templates/cart.json sections/rilavere-product-provenance.liquid assets/rilavere-pages.css tests/rilavere-commerce-pages.contract.test.mjs
```

Expected: no whitespace errors; no static product price, fake variant, fake stock, fake review, custom cart endpoint, or custom Checkout implementation.

- [ ] **Step 7: Commit the cart page**

```powershell
git add tests/rilavere-commerce-pages.contract.test.mjs templates/cart.json assets/rilavere-pages.css
git commit -m "feat: refine the Rilavere cart page"
```

## Commerce Plan Completion Check

Run:

```powershell
node --test tests/*.test.mjs
shopify theme check
git status --short
```

The commerce phase is complete when contracts pass, Theme Check has no new blocking errors, only expected unrelated files remain untracked, and the Dawn product/collection/search/cart section types remain present.

