# Rilavere Homepage Revision Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct the current Dawn homepage header, hero, buttons, provenance band, and scroll behavior, then rebuild the lower homepage as a reference-informed curated-discovery experience.

**Architecture:** Keep Dawn's live menu, drawer, search, account, localization, cart, collection, and product-card paths. Add one homepage-only header pinning script and one configurable discovery-index section; all other changes are scoped modifiers to existing Rilavere sections and the editorial mode of Dawn's featured collection. Shopify Navigation remains the source of truth for the five top-level menu destinations.

**Tech Stack:** Shopify Dawn 16.0.0, Liquid, JSON templates, native CSS, minimal vanilla JavaScript, Node `node:test` contracts, Shopify Theme Check, local Edge headless review, Shopify CLI live preview.

---

## Execution constraints

- Modify only `crystal-relief-theme` runtime files and local tests.
- Do not modify `shopify-dawn-original` or the Logo source worktree.
- Do not run `shopify theme push` or `shopify theme publish`.
- Do not commit until Peter completes the Shopify CLI visual review.
- SEO/GEO remains paused.
- Preserve Rilavere v0.1 name and Logo hierarchy.
- The menu code continues to read `section.settings.menu`; five actual entries are configured in Shopify Navigation.

## File map

- Create `crystal-relief-theme/assets/rilavere-header-pinning.js` — half-height threshold and persistent pinned state.
- Create `crystal-relief-theme/sections/rilavere-discovery-index.liquid` — four configurable discovery destinations.
- Modify `crystal-relief-theme/layout/theme.liquid` — homepage pinning script load.
- Modify `crystal-relief-theme/sections/header.liquid` — add a stable homepage marker only; preserve Dawn controls.
- Modify `crystal-relief-theme/sections/header-group.json` — disable Dawn scroll-direction hiding.
- Modify `crystal-relief-theme/assets/rilavere-brand.css` — full-width desktop header, left Logo, larger navigation, amber active state.
- Modify `crystal-relief-theme/assets/rilavere-home.css` — Hero, button, origin band, discovery, relief, and finder styling.
- Modify `crystal-relief-theme/sections/rilavere-hero.liquid` — remove provenance seal and its setting.
- Modify `crystal-relief-theme/sections/rilavere-brand-origin.liquid` — add stable `RilavereOrigin` anchor.
- Modify `crystal-relief-theme/sections/featured-collection.liquid` — stable editorial anchor and stronger layout modifier.
- Modify `crystal-relief-theme/sections/rilavere-relief-story.liquid` — stronger media composition.
- Modify `crystal-relief-theme/sections/rilavere-art-finder.liquid` — all five RED mood pairs and stable anchor.
- Modify `crystal-relief-theme/templates/index.json` — new order and block defaults.
- Modify `crystal-relief-theme/tests/rilavere-home.contract.test.mjs` — regression contracts.
- Modify `crystal-relief-theme/tests/fixtures/rilavere-home-preview.html` — local review parity.
- Update `DESIGN.md` and `.impeccable/design.json` only after implementation review.

### Task 1: Add revision contracts before production changes

**Files:**
- Modify: `crystal-relief-theme/tests/rilavere-home.contract.test.mjs`

- [ ] **Step 1: Add failing Hero, button, origin, and menu-style contracts**

Append:

```js
test('revised hero removes provenance seal and keeps desktop title on one line', () => {
  const hero = read('sections/rilavere-hero.liquid');
  const css = read('assets/rilavere-home.css');
  const template = JSON.parse(read('templates/index.json'));

  assert.doesNotMatch(hero, /rilavere-original-seal\.svg/);
  assert.doesNotMatch(hero, /"id": "show_seal"/);
  assert.equal(template.sections.rilavere_hero.settings.show_seal, undefined);
  assert.match(css, /@media screen and \(min-width: 990px\)[\s\S]*\.rilavere-hero h1[\s\S]*white-space:\s*nowrap/);
});

test('hero buttons reset Dawn rings and use the approved relief treatment', () => {
  const css = read('assets/rilavere-home.css');

  assert.match(css, /\.rilavere-hero .*\.rilavere-button::after/);
  assert.match(css, /\.rilavere-hero .*\.rilavere-button::before/);
  assert.match(css, /border-radius:\s*12px/);
  assert.match(css, /inset 0 1px 0/);
  assert.match(css, /inset 0 -2px 0/);
  assert.doesNotMatch(css, /\.rilavere-button--amber\s*\{[^}]*border:\s*1px solid #000/s);
});

test('brand origin band is compact and naturally sized', () => {
  const origin = read('sections/rilavere-brand-origin.liquid');
  const css = read('assets/rilavere-home.css');

  assert.match(origin, /id="RilavereOrigin"/);
  assert.doesNotMatch(css, /\.rilavere-origin\s*\{[^}]*min-height/s);
  assert.match(css, /\.rilavere-origin\s*\{[^}]*padding:\s*clamp\(4\.4rem,[^,]+,\s*5\.6rem\)/s);
  assert.match(css, /\.rilavere-origin__seal\s*\{[^}]*22rem/s);
});

test('homepage menu uses larger type and amber active states', () => {
  const css = read('assets/rilavere-brand.css');

  assert.match(css, /\.template-index .*\.header__menu-item[\s\S]*font-size:\s*1\.6rem/);
  assert.match(css, /\.header__active-menu-item[\s\S]*var\(--rilavere-amber/);
  assert.match(css, /\.template-index .*\.header[\s\S]*max-width:\s*none/);
});
```

- [ ] **Step 2: Add failing Header behavior, discovery, and Art Finder contracts**

Append:

```js
test('homepage header pins after half its height and never hides by direction', () => {
  const script = read('assets/rilavere-header-pinning.js');
  const layout = read('layout/theme.liquid');
  const group = JSON.parse(read('sections/header-group.json'));
  const css = read('assets/rilavere-home.css');

  assert.equal(group.sections.header.settings.sticky_header_type, 'none');
  assert.match(layout, /rilavere-header-pinning\.js/);
  assert.match(script, /headerHeight \* 0\.5/);
  assert.match(script, /rilavere-header-pinned/);
  assert.doesNotMatch(script, /shopify-section-header-hidden/);
  assert.match(css, /\.section-header\.rilavere-header-pinned/);
});

test('discovery index exposes four configurable valid-link blocks', () => {
  const source = read('sections/rilavere-discovery-index.liquid');
  const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);
  const schema = JSON.parse(match[1]);

  assert.equal(schema.max_blocks, 4);
  assert.ok(schema.blocks[0].settings.some((setting) => setting.id === 'link'));
  assert.ok(schema.blocks[0].settings.some((setting) => setting.id === 'image'));
  assert.match(source, /block\.settings\.link != blank/);
  assert.match(source, /loading: 'lazy'/);
});

test('homepage order includes discovery before featured commerce', () => {
  const template = JSON.parse(read('templates/index.json'));
  const types = template.order.map((id) => template.sections[id].type);

  assert.deepEqual(types, [
    'rilavere-hero',
    'rilavere-brand-origin',
    'rilavere-discovery-index',
    'featured-collection',
    'rilavere-relief-story',
    'rilavere-art-finder',
    'newsletter',
  ]);
});

test('Art Finder preview includes all five RED mood pairs', () => {
  const template = JSON.parse(read('templates/index.json'));
  const finder = template.sections.rilavere_art_finder;
  const pairs = finder.block_order.map((id) => {
    const settings = finder.blocks[id].settings;
    return [settings.start, settings.end];
  });

  assert.deepEqual(pairs, [
    ['Calm', 'Intense'],
    ['Nature', 'Urban'],
    ['Abstract', 'Figurative'],
    ['Minimalist', 'Detailed'],
    ['Geometric', 'Organic'],
  ]);
});
```

- [ ] **Step 3: Run the revision tests and verify RED**

Run:

```powershell
node --test --test-name-pattern "revised hero|hero buttons reset|brand origin band|homepage menu uses|homepage header pins|discovery index|homepage order includes|Art Finder preview includes" .\tests\rilavere-home.contract.test.mjs
```

Expected: failures because the hero seal, Dawn button rings, old padding, old Header behavior, missing discovery section, and three-pair finder still exist.

- [ ] **Step 4: Inspect the failure messages**

Expected failure causes:

```text
rilavere-original-seal.svg still present in Hero
show_seal still present
no desktop nowrap
no pseudo-element reset
origin padding still 8–16rem
sticky_header_type is on-scroll-up
rilavere-header-pinning.js missing
rilavere-discovery-index.liquid missing
homepage order missing discovery
finder has only three pairs
```

### Task 2: Rebuild the desktop Header visual hierarchy

**Files:**
- Modify: `crystal-relief-theme/assets/rilavere-brand.css`
- Modify: `crystal-relief-theme/sections/header.liquid`

- [ ] **Step 1: Add a stable homepage header marker**

Extend the existing Header class:

```liquid
<header class="header{% if request.page_type == 'index' %} header--rilavere-home{% endif %} header--{{ section.settings.logo_position }} header--mobile-{{ section.settings.mobile_logo_position }} page-width...">
```

Do not change Header Drawer, inline menu, search, localization, account, or cart markup.

- [ ] **Step 2: Add full-width layout and active-state CSS**

Append to `assets/rilavere-brand.css`:

```css
.template-index .header--rilavere-home {
  max-width: none;
  padding-inline: clamp(2.8rem, 2.4vw, 3.6rem);
  grid-template-columns: auto minmax(0, 1fr) auto;
  column-gap: clamp(2.8rem, 4vw, 6.4rem);
}

.template-index .header--rilavere-home .header__heading-link {
  justify-self: start;
}

.template-index .header--rilavere-home .header__inline-menu {
  justify-self: start;
  margin-left: 0;
}

.template-index .header--rilavere-home .rilavere-header-brand__logo {
  width: clamp(17.6rem, 13vw, 19rem);
}

.template-index .header--rilavere-home .header__menu-item {
  padding: 1.2rem 1.4rem;
  color: rgba(252, 248, 241, 0.86);
  font-family: "Rilavere Karla", var(--font-body-family);
  font-size: 1.6rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.template-index .header--rilavere-home .header__menu-item:hover,
.template-index .header--rilavere-home details[open] > .header__menu-item {
  color: var(--rilavere-surface);
}

.template-index .header--rilavere-home .header__active-menu-item,
.template-index .header--rilavere-home details[open] > .header__menu-item {
  color: var(--rilavere-amber);
  text-decoration-color: var(--rilavere-amber);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.7rem;
}

@media screen and (max-width: 989px) {
  .template-index .header--rilavere-home {
    grid-template-columns: 1fr auto 1fr;
    padding-inline: 1.6rem;
  }
}
```

- [ ] **Step 3: Run the Header style contract**

Run:

```powershell
node --test --test-name-pattern "homepage menu uses larger type" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 4: Review only Header diff**

Run:

```powershell
git diff -- sections/header.liquid assets/rilavere-brand.css
```

Expected: no changes to Drawer, Search, Account, Cart, menu data objects, or localization branches.

### Task 3: Implement persistent half-height Header pinning

**Files:**
- Create: `crystal-relief-theme/assets/rilavere-header-pinning.js`
- Modify: `crystal-relief-theme/layout/theme.liquid`
- Modify: `crystal-relief-theme/sections/header-group.json`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Disable Dawn's direction-hiding mode**

In `header-group.json`:

```json
"sticky_header_type": "none"
```

This keeps the Header markup but prevents Dawn's `StickyHeader` custom element from registering scroll-direction hiding for this configured section.

- [ ] **Step 2: Create the pinning script**

Create `assets/rilavere-header-pinning.js`:

```js
(() => {
  const SELECTOR = '.template-index .section-header';
  const PINNED_CLASS = 'rilavere-header-pinned';
  let frame = 0;
  let header;
  let headerHeight = 0;
  let threshold = 0;

  const measure = () => {
    if (!header) return;
    headerHeight = Math.round(header.getBoundingClientRect().height);
    threshold = headerHeight * 0.5;
    document.documentElement.style.setProperty('--header-height', headerHeight + 'px');
  };

  const update = () => {
    frame = 0;
    if (!header) return;
    header.classList.toggle(PINNED_CLASS, window.scrollY >= threshold);
  };

  const requestUpdate = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(update);
  };

  const mount = () => {
    header = document.querySelector(SELECTOR);
    if (!header) return;
    measure();
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', () => {
      measure();
      update();
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
```

- [ ] **Step 3: Load the script only on the homepage**

Inside the existing `request.page_type == 'index'` branch in `layout/theme.liquid`:

```liquid
<script src="{{ 'rilavere-header-pinning.js' | asset_url }}" defer="defer"></script>
```

- [ ] **Step 4: Replace old sticky/hidden CSS with pin states**

Use:

```css
.template-index .section-header:has(.header-wrapper--rilavere-overlay) {
  position: absolute;
  inset: 0 0 auto;
  z-index: 5;
  width: 100%;
  margin-bottom: 0;
}

.template-index .section-header.rilavere-header-pinned:has(.header-wrapper--rilavere-overlay) {
  position: fixed;
  top: 0;
}

.template-index .section-header.rilavere-header-pinned .header-wrapper--rilavere-overlay {
  background: rgba(17, 17, 17, 0.69);
  -webkit-backdrop-filter: blur(18px);
  backdrop-filter: blur(18px);
}

@media (prefers-reduced-motion: no-preference) {
  .template-index .header-wrapper--rilavere-overlay {
    transition:
      background-color 180ms ease,
      backdrop-filter 180ms ease;
  }
}
```

Remove homepage selectors for:

```text
shopify-section-header-sticky
shopify-section-header-hidden
```

- [ ] **Step 5: Run the Header behavior contract**

Run:

```powershell
node --test --test-name-pattern "homepage header pins after half" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Runtime measure the top and pinned states**

The local fixture must expose:

```js
document.documentElement.dataset.headerHeight = String(
  Math.round(document.querySelector('.section-header').getBoundingClientRect().height),
);
```

Expected at 500px:

```text
headerHeight > 0
headerWrapperHeight == headerHeight
scrollWidth <= viewportWidth
```

Shopify CLI later verifies the exact scroll threshold and open Drawer/Search states.

### Task 4: Correct the Hero and button component

**Files:**
- Modify: `crystal-relief-theme/sections/rilavere-hero.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`
- Modify: `crystal-relief-theme/templates/index.json`

- [ ] **Step 1: Remove Hero provenance seal**

Delete from `rilavere-hero.liquid`:

```liquid
{%- if section.settings.show_seal -%}
  <img class="rilavere-hero__seal" ...>
{%- endif -%}
```

Delete the `show_seal` checkbox from the schema. Delete `show_seal` from the homepage JSON settings.

- [ ] **Step 2: Remove seal CSS and force desktop one-line title**

Delete all `.rilavere-hero__seal` rules and seal animation selectors.

Add:

```css
@media screen and (min-width: 990px) {
  .rilavere-hero h1 {
    max-width: none;
    font-size: clamp(6.4rem, 7.7vw, 11.2rem);
    line-height: 0.92;
    white-space: nowrap;
  }
}
```

Keep the current mobile heading rule without `white-space: nowrap`.

- [ ] **Step 3: Reset Dawn rings within Hero only**

Add:

```css
.rilavere-hero .rilavere-button::before,
.rilavere-hero .rilavere-button::after {
  display: none;
  box-shadow: none;
}

.rilavere-hero .rilavere-button {
  border-radius: 12px;
}

.rilavere-hero .rilavere-button--amber {
  border: 1px solid rgba(255, 236, 208, 0.54);
  background: rgba(220, 165, 103, 0.94);
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 236, 0.5),
    inset 0 -2px 0 rgba(112, 66, 31, 0.24),
    0 8px 18px rgba(17, 17, 17, 0.2);
}

.rilavere-hero .rilavere-button--dark {
  border: 1px solid rgba(252, 248, 241, 0.34);
  background: rgba(17, 17, 17, 0.58);
  box-shadow:
    inset 0 1px 0 rgba(252, 248, 241, 0.14),
    inset 0 -2px 0 rgba(0, 0, 0, 0.24),
    0 8px 18px rgba(17, 17, 17, 0.2);
}

.rilavere-hero .rilavere-button:active {
  transform: translateY(0);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    inset 0 -1px 0 rgba(0, 0, 0, 0.18),
    0 3px 8px rgba(17, 17, 17, 0.16);
}
```

- [ ] **Step 4: Run Hero and button tests**

Run:

```powershell
node --test --test-name-pattern "revised hero removes|hero buttons reset" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 5: Capture Hero at required sizes**

Capture:

```text
1440×900 — title one line, both actions visible
1024×768 — title one line, no horizontal overflow
375×844 — readable wrapped title, both actions visible
```

### Task 5: Compress the brand-origin band

**Files:**
- Modify: `crystal-relief-theme/sections/rilavere-brand-origin.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Add the stable anchor**

Change the opening element:

```liquid
<section id="RilavereOrigin" class="rilavere-origin color-{{ section.settings.color_scheme }}">
```

- [ ] **Step 2: Replace oversized geometry**

Use:

```css
.rilavere-origin {
  padding: clamp(4.4rem, 4vw, 5.6rem) 0;
}

.rilavere-origin__grid {
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(18rem, 0.28fr) minmax(0, 0.72fr);
  gap: clamp(4rem, 7vw, 10rem);
  align-items: center;
}

.rilavere-origin__seal {
  width: min(100%, 22rem);
}

.rilavere-origin__definition {
  max-width: 22rem;
  margin-top: 1.4rem;
  font-size: 1.3rem;
}

.rilavere-origin__statement h2 {
  max-width: 72rem;
  font-size: clamp(5.2rem, 4.6vw, 6.4rem);
  line-height: 1;
}

.rilavere-origin__text {
  max-width: 68rem;
  margin-top: 1.8rem;
  font-size: 1.8rem;
  line-height: 1.5;
}

@media screen and (max-width: 749px) {
  .rilavere-origin {
    padding: 3.2rem 0;
  }

  .rilavere-origin__grid {
    grid-template-columns: 1fr;
    gap: 2.8rem;
  }
}
```

- [ ] **Step 3: Run origin contract**

Run:

```powershell
node --test --test-name-pattern "brand origin band is compact" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 4: Measure desktop section height**

At 1440px, query:

```js
Math.round(document.querySelector('#RilavereOrigin').getBoundingClientRect().height)
```

Expected: 320–400px with the default copy.

### Task 6: Create the Rilavere Discovery Index

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-discovery-index.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`
- Modify: `crystal-relief-theme/templates/index.json`

- [ ] **Step 1: Create the Section**

Create:

```liquid
<section class="rilavere-discovery">
  <div class="page-width">
    <div class="rilavere-discovery__heading">
      <h2>{{ section.settings.heading }}</h2>
      {%- if section.settings.text != blank -%}
        <div class="rte">{{ section.settings.text }}</div>
      {%- endif -%}
    </div>

    <div class="rilavere-discovery__grid" role="list">
      {%- for block in section.blocks -%}
        {%- if block.settings.link != blank -%}
          <a
            class="rilavere-discovery__item{% if forloop.first %} rilavere-discovery__item--featured{% endif %}"
            href="{{ block.settings.link }}"
            role="listitem"
            {{ block.shopify_attributes }}
          >
            <span class="rilavere-discovery__label">{{ block.settings.label | escape }}</span>
            {%- if block.settings.image != blank -%}
              {{
                block.settings.image
                | image_url: width: 1200
                | image_tag:
                  class: 'rilavere-discovery__image',
                  widths: '400, 550, 750, 900, 1200',
                  sizes: '(min-width: 990px) 25vw, 100vw',
                  loading: 'lazy',
                  alt: block.settings.image.alt
              }}
            {%- endif -%}
          </a>
        {%- endif -%}
      {%- endfor -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere discovery index",
  "tag": "section",
  "class": "section",
  "max_blocks": 4,
  "settings": [
    {
      "type": "inline_richtext",
      "id": "heading",
      "default": "Explore Rilavere.",
      "label": "Heading"
    },
    {
      "type": "richtext",
      "id": "text",
      "default": "<p>Begin with a collection, a subject, or a feeling.</p>",
      "label": "Text"
    }
  ],
  "blocks": [
    {
      "type": "destination",
      "name": "Destination",
      "settings": [
        {
          "type": "text",
          "id": "label",
          "default": "All Pieces",
          "label": "Label"
        },
        {
          "type": "url",
          "id": "link",
          "label": "Link"
        },
        {
          "type": "image_picker",
          "id": "image",
          "label": "Image"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Rilavere discovery index",
      "blocks": [
        { "type": "destination", "settings": { "label": "All Pieces" } },
        { "type": "destination", "settings": { "label": "Nature" } },
        { "type": "destination", "settings": { "label": "Holiday" } },
        { "type": "destination", "settings": { "label": "By Mood" } }
      ]
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add the editorial index styling**

Append:

```css
.rilavere-discovery {
  padding: clamp(7rem, 9vw, 12rem) 0;
  color: var(--rilavere-surface);
  background: var(--rilavere-ink);
}

.rilavere-discovery__heading {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(24rem, 0.6fr);
  gap: 4rem;
  align-items: end;
  margin-bottom: 5rem;
}

.rilavere-discovery h2 {
  margin: 0;
  color: inherit;
  font-size: clamp(5.2rem, 6vw, 8.2rem);
  line-height: 1;
}

.rilavere-discovery__grid {
  display: grid;
  grid-template-columns: 1.35fr repeat(3, 1fr);
  gap: 1px;
  background: rgba(252, 248, 241, 0.24);
}

.rilavere-discovery__item {
  min-height: 32rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  color: inherit;
  background: var(--rilavere-ink);
  text-decoration: none;
}

.rilavere-discovery__label {
  position: relative;
  z-index: 1;
  padding: 2rem;
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-size: 2.6rem;
}

.rilavere-discovery__image {
  width: 100%;
  height: 23rem;
  object-fit: cover;
  transition: transform 500ms cubic-bezier(0.3, 1, 0.3, 1);
}

.rilavere-discovery__item:hover .rilavere-discovery__image {
  transform: scale(1.025);
}

@media screen and (max-width: 989px) {
  .rilavere-discovery__heading,
  .rilavere-discovery__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media screen and (max-width: 749px) {
  .rilavere-discovery__heading,
  .rilavere-discovery__grid {
    grid-template-columns: 1fr;
  }

  .rilavere-discovery__item {
    min-height: 0;
  }
}
```

- [ ] **Step 3: Add the homepage JSON Section**

Insert after `rilavere_brand_origin`:

```json
"rilavere_discovery": {
  "type": "rilavere-discovery-index",
  "blocks": {
    "all": {
      "type": "destination",
      "settings": {
        "label": "All Pieces",
        "link": "shopify://collections/all"
      }
    },
    "nature": {
      "type": "destination",
      "settings": {
        "label": "Nature",
        "link": "shopify://collections/all"
      }
    },
    "holiday": {
      "type": "destination",
      "settings": {
        "label": "Holiday",
        "link": "shopify://collections/all"
      }
    },
    "mood": {
      "type": "destination",
      "settings": {
        "label": "By Mood",
        "link": "#RilavereFinder"
      }
    }
  },
  "block_order": ["all", "nature", "holiday", "mood"],
  "settings": {
    "heading": "Explore Rilavere.",
    "text": "<p>Begin with a collection, a subject, or a feeling.</p>"
  }
}
```

Nature and Holiday temporarily resolve to the valid all-pieces collection during the homepage-only preview. Shopify Navigation and Section links are replaced with dedicated collection handles when those collections exist.

- [ ] **Step 4: Run discovery and order contracts**

Run:

```powershell
node --test --test-name-pattern "discovery index|homepage order includes" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

### Task 7: Strengthen Featured Pieces and The Relief

**Files:**
- Modify: `crystal-relief-theme/sections/featured-collection.liquid`
- Modify: `crystal-relief-theme/sections/rilavere-relief-story.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Add stable Featured Pieces anchor**

Add a separate `<span id="RilavereFeaturedPieces" aria-hidden="true"></span>` before the editorial collection without changing Dawn's existing dynamic collection ID.

- [ ] **Step 2: Increase editorial asymmetry**

Update only editorial mode:

```css
@media screen and (min-width: 990px) {
  .collection--rilavere-editorial .product-grid {
    grid-template-columns: minmax(0, 1.42fr) repeat(2, minmax(0, 0.92fr));
    gap: clamp(2.4rem, 3.4vw, 5.2rem);
    align-items: start;
  }

  .collection--rilavere-editorial .grid__item:nth-child(2),
  .collection--rilavere-editorial .grid__item:nth-child(3) {
    margin-top: 6rem;
  }
}
```

Keep all product images lazy in editorial mode.

- [ ] **Step 3: Recompose Relief geometry**

Use:

```css
.rilavere-relief__grid {
  grid-template-columns: minmax(28rem, 0.68fr) minmax(0, 1.32fr);
  gap: clamp(4rem, 7vw, 10rem);
}

.rilavere-relief__media {
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.4fr);
  gap: 1.6rem;
}

.rilavere-relief__figure--primary img {
  aspect-ratio: 4 / 5;
}

.rilavere-relief__figure--secondary {
  margin-left: -6rem;
  transform: translateY(7rem);
}

@media screen and (max-width: 989px) {
  .rilavere-relief__figure--secondary {
    margin-left: 0;
  }
}
```

- [ ] **Step 4: Run Dawn protection and image-loading tests**

Run:

```powershell
node --test --test-name-pattern "Dawn commerce|featured collection adds|relief story uses" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

### Task 8: Expand the Art Finder preview to five RED pairs

**Files:**
- Modify: `crystal-relief-theme/sections/rilavere-art-finder.liquid`
- Modify: `crystal-relief-theme/templates/index.json`

- [ ] **Step 1: Expand the Section preset**

Set the preset blocks to:

```json
[
  { "type": "axis", "settings": { "start": "Calm", "end": "Intense" } },
  { "type": "axis", "settings": { "start": "Nature", "end": "Urban" } },
  { "type": "axis", "settings": { "start": "Abstract", "end": "Figurative" } },
  { "type": "axis", "settings": { "start": "Minimalist", "end": "Detailed" } },
  { "type": "axis", "settings": { "start": "Geometric", "end": "Organic" } }
]
```

Add `id="RilavereFinder"` to the Section opening element.

- [ ] **Step 2: Expand homepage JSON**

Use five blocks and this order:

```json
"block_order": [
  "axis_1",
  "axis_2",
  "axis_3",
  "axis_4",
  "axis_5"
]
```

The block values must match the test exactly.

- [ ] **Step 3: Run the five-pair contract**

Run:

```powershell
node --test --test-name-pattern "Art Finder preview includes all five" .\tests\rilavere-home.contract.test.mjs
```

Expected: PASS.

### Task 9: Update local fixture and validate responsive states

**Files:**
- Modify: `crystal-relief-theme/tests/fixtures/rilavere-home-preview.html`
- Modify: local review screenshots under `crystal-relief-theme/.impeccable/review/`

- [ ] **Step 1: Keep fixture markup aligned**

The fixture must:

- remove Hero seal markup;
- render five desktop navigation labels;
- apply Header pinning script;
- render compact origin geometry;
- render the discovery index;
- render five Art Finder pairs;
- preserve Menu / primary mark / Bag in the small-screen Header.

- [ ] **Step 2: Add runtime diagnostic fields**

Keep:

```js
document.documentElement.dataset.viewportWidth = String(window.innerWidth);
document.documentElement.dataset.scrollWidth = String(document.documentElement.scrollWidth);
document.documentElement.dataset.headerHeight = String(
  Math.round(document.querySelector('.section-header').getBoundingClientRect().height),
);
document.documentElement.dataset.originHeight = String(
  Math.round(document.querySelector('#RilavereOrigin').getBoundingClientRect().height),
);
```

- [ ] **Step 3: Capture the first review batch**

Capture:

```text
desktop-hero.png — 1440×900
desktop.png — 1440 full page
tablet.png — 1024×768
mobile.png — smallest reliable local Edge width
```

Verify each file opens and contains the intended viewport.

- [ ] **Step 4: Fix one batched set of material issues**

Check:

```text
Desktop title one line
No Hero provenance seal
No black button rings
Logo visibly left
Five navigation labels fit
Active state amber
Origin height 320–400px
No horizontal overflow
Discovery index readable without hover
Five Art Finder pairs visible
```

- [ ] **Step 5: Capture one confirmation batch**

Stop local visual polishing after confirmation. Exact 375px and live-data acceptance happens through Shopify CLI.

### Task 10: Full automated and Shopify handoff verification

**Files:**
- Verify all changed theme and test files.
- Update: `DESIGN.md`
- Update: `.impeccable/design.json`

- [ ] **Step 1: Run all contracts**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: all contracts pass, including original Dawn/Logo/provenance protections and new revision contracts.

- [ ] **Step 2: Run Theme Check**

```powershell
shopify theme check --path .
```

Expected: exit 0 and no warning beyond the established 11-warning Dawn baseline.

- [ ] **Step 3: Run repository checks**

```powershell
git diff --check
git status --short
git -C "..\shopify-dawn-original" diff --exit-code
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme/.worktrees/rilavere-logo-concepts" -C ".worktrees\rilavere-logo-concepts" status --short
```

Expected:

- diff check exit 0;
- Dawn original clean;
- Logo source worktree clean;
- only homepage revision, tests, assets, and existing untracked workflow document appear.

- [ ] **Step 4: Run Web Guidelines and design reviews**

Audit changed UI files for:

- focus;
- touch targets;
- reduced motion;
- image dimensions/loading;
- overflow;
- safe areas;
- truthful actions;
- no fake controls.

Run the Impeccable detector once after the final UI edit, then complete independent visual and code review.

- [ ] **Step 5: Refresh design documentation**

Update only after review:

- `DESIGN.md`
- `.impeccable/design.json`

Record:

- new Header menu scale and amber active state;
- persistent half-height pinning;
- Hero without provenance seal;
- corrected 12px relief buttons;
- compact provenance band;
- Discovery Index;
- five-pair Art Finder preview.

- [ ] **Step 6: Hand off Shopify configuration**

Peter configures `Online Store → Navigation → main-menu`:

```text
Shop
Collections
Art Finder
The Relief
Our Story
```

Then run:

```powershell
shopify theme dev --store wm32sa-md.myshopify.com
```

Verify:

```text
375×844 exact layout
five live menu destinations
active menu state
half-height pin threshold
down/up scroll persistence
mobile drawer
predictive search
account
cart count and cart drawer
localization
live product images, names, prices, availability
Theme Editor image/text/link replacement
```

Do not push or publish.

## Completion definition

The revision is complete only when:

- all new and existing contracts pass;
- Theme Check remains at the Dawn baseline;
- independent visual review has no blocking issue;
- independent code review has no Critical or Important issue;
- exact 375px and live Shopify data pass Peter's CLI preview;
- Peter approves before any Git commit, theme push, or publication.

