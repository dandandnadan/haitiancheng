# Rilavere Dawn Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete Rilavere homepage in `crystal-relief-theme` on Dawn 16.0.0, carrying the approved hero direction into configurable Shopify sections and completing the product, original-brand, relief-detail, Art Finder, and newsletter journey.

**Architecture:** Keep Dawn's header, search, cart, product cards, collection data, localization, and Theme Editor contracts. Add four focused Rilavere homepage sections, extend Dawn's featured collection with an opt-in editorial mode, and compose them in `templates/index.json`. Homepage-only styling lives in one asset and is gated by `template-index` so other Dawn templates remain unchanged.

**Tech Stack:** Shopify Dawn 16.0.0, Liquid, JSON templates, native CSS, minimal Dawn JavaScript, Node's built-in test runner, Shopify CLI Theme Check.

---

## Rilavere v0.1 brand amendment — 2026-08-25

This amendment overrides any conflicting Logo or provenance copy later in the plan:

- Keep the four source SVGs unchanged under `crystal-relief-theme/.worktrees/rilavere-logo-concepts/design/rilavere-logo/svg/`.
- Generate transparent theme copies under `crystal-relief-theme/assets/`. Create dark and inverse variants where the page background requires them.
- Desktop header: `rilavere-primary-logo` only.
- Mobile header and favicon: `rilavere-primary-mark` only.
- Hero provenance moment and brand story: `rilavere-original-seal`, used once per relevant context.
- Do not use `rilavere-primary-original-lockup` in the normal header.
- `ORIGINAL` means authentic Rilavere provenance, not an inventor or market-leadership claim.
- Replace `Pioneering a new dimension of color.` with `Art beyond the surface.`
- Replace the text maker's mark `RILAVERE — ORIGINAL` with the actual provenance seal asset.
- Remove generic section eyebrows where the heading already communicates the section.
- Prohibited strings include `EST.`, `FIRST`, `THE ORIGINAL`, `WORLD'S FIRST`, and `invented by`.
- Add contract assertions for the four asset roles and prohibited strings before implementation.

## Scope lock

Included in this plan:

- Approved scene-image hero with Dawn's live logo, navigation, search, account, cart count, and Theme Editor settings.
- Rilavere `ORIGINAL` provenance positioning without inventor, earliest, or market-leadership claims.
- Dynamic three-product collection section backed by Shopify collection and product data.
- Relief-detail editorial section using browser-safe derivatives of real product photography.
- Art Finder entry section that links to the future finder without pretending to be the finder itself.
- Dawn newsletter section and existing footer.
- Desktop, tablet, and mobile layout; keyboard, focus, reduced-motion, and image-loading checks.

Excluded from this plan:

- New SEO/GEO schema, crawler rules, robots changes, AI discovery files, Merchant Center work, or Agentic Storefronts configuration.
- Product, price, inventory, policy, or shipping facts that are not already present in Shopify.
- Art Finder ranking logic and its full filter UI.
- Product, collection, cart, checkout, About, Contact, or policy-page redesign.
- Theme upload or publication.

## File map

- Create `crystal-relief-theme/assets/rilavere-home.css` — all homepage-only visual rules and responsive behavior.
- Create `crystal-relief-theme/assets/rilavere-life-tree-hero.webp` — optimized internal fallback for the approved hero.
- Create `crystal-relief-theme/assets/rilavere-relief-detail.webp` — browser-safe real detail image.
- Create `crystal-relief-theme/assets/rilavere-relief-angle.webp` — browser-safe real angled detail image.
- Create `crystal-relief-theme/assets/rilavere-marcellus.ttf` — approved display font.
- Create `crystal-relief-theme/assets/rilavere-karla.ttf` — approved body font.
- Create `crystal-relief-theme/sections/rilavere-hero.liquid` — hero media, copy, CTA, and Theme Editor schema.
- Create `crystal-relief-theme/sections/rilavere-manifesto.liquid` — `ORIGINAL` brand statement and About link.
- Create `crystal-relief-theme/sections/rilavere-relief-story.liquid` — relief images and Light/Color/Depth blocks.
- Create `crystal-relief-theme/sections/rilavere-art-finder.liquid` — mood-axis preview and live page link.
- Create `crystal-relief-theme/tests/rilavere-home.contract.test.mjs` — template, schema, content, and Dawn-protection contracts.
- Modify `crystal-relief-theme/layout/theme.liquid` — add a stable template class and load homepage CSS only on the homepage.
- Modify `crystal-relief-theme/sections/header.liquid` — opt-in homepage overlay modifier while preserving Dawn markup and scripts.
- Modify `crystal-relief-theme/sections/featured-collection.liquid` — opt-in editorial eyebrow/layout; product loop stays intact.
- Modify `crystal-relief-theme/templates/index.json` — final homepage section composition.
- Do not modify `shopify-dawn-original`.
- Do not modify `crystal-relief-theme/snippets/meta-tags.liquid` or header JSON-LD during this batch.

### Task 1: Lock the four-skill workflow and homepage contract

**Files:**
- Create: `crystal-relief-theme/tests/rilavere-home.contract.test.mjs`
- Reference: `crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md`
- Reference: `docs/2026-08-25-crystal-relief-preview-handoff.md`

- [ ] **Step 1: Apply UI UX Pro Max to the inherited design system**

Confirm, without changing the approved direction:

```text
Market: United States
Platform: Shopify Dawn 16.0.0
Display font: Marcellus
Body font: Karla
Background: #F2E8D8
Surface: #FCF8F1
Ink: #111111
Amber: #DCA567
Muted: #B8AB9A
Rule: #DED2C2
Primary radius: 12px
Motion: 500ms content reveal; 1500ms hero scale; reduced-motion static fallback
Homepage order: Hero → Manifesto → Featured Pieces → Relief Story → Art Finder → Newsletter
```

Expected result: the design system is recorded in the execution notes with no new palette, font, or component language.

- [ ] **Step 2: Apply Frontend Design to lock the art direction**

Use the approved principles:

```text
Editorial gallery, not generic marketplace.
Large quiet typography, high image share, restrained amber accents.
Asymmetry is limited to lower-page editorial layouts; product cards remain scannable.
The ORIGINAL plaque appears once as a maker's mark, not as a repeating badge.
No gradients that simulate rainbow crystal, no glassmorphism cards, no pill-button system.
```

Expected result: no visual direction change is made during implementation.

- [ ] **Step 3: Write the failing homepage contract test**

Create `tests/rilavere-home.contract.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const root = join(import.meta.dirname, '..');
const read = (path) => readFileSync(join(root, path), 'utf8');

test('homepage uses the approved section order', () => {
  const template = JSON.parse(read('templates/index.json'));
  const types = template.order.map((id) => template.sections[id].type);

  assert.deepEqual(types, [
    'rilavere-hero',
    'rilavere-manifesto',
    'featured-collection',
    'rilavere-relief-story',
    'rilavere-art-finder',
    'newsletter',
  ]);
});

test('custom sections expose valid Shopify schema', () => {
  const files = [
    'sections/rilavere-hero.liquid',
    'sections/rilavere-manifesto.liquid',
    'sections/rilavere-relief-story.liquid',
    'sections/rilavere-art-finder.liquid',
  ];

  for (const file of files) {
    const source = read(file);
    const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);
    assert.ok(match, file + ' must contain a schema block');
    const schema = JSON.parse(match[1]);
    assert.ok(schema.name);
    assert.ok(Array.isArray(schema.presets));
  }
});

test('hero is configurable, responsive, and prioritized', () => {
  const source = read('sections/rilavere-hero.liquid');

  assert.match(source, /"type": "image_picker"/);
  assert.match(source, /fetchpriority: 'high'/);
  assert.match(source, /loading: 'eager'/);
  assert.match(source, /section\.settings\.primary_link/);
  assert.match(source, /section\.settings\.secondary_link/);
  assert.doesNotMatch(source, /Bag\s+0/);
  assert.doesNotMatch(source, /CRYSTAL\s*\/\s*RELIEF/);
});

test('homepage copy avoids prohibited origin claims', () => {
  const sources = [
    read('templates/index.json'),
    read('sections/rilavere-hero.liquid'),
    read('sections/rilavere-manifesto.liquid'),
    read('sections/rilavere-relief-story.liquid'),
    read('sections/rilavere-art-finder.liquid'),
  ].join('\n');

  assert.doesNotMatch(sources, /\b(first|1st)\b/i);
  assert.doesNotMatch(sources, /natural crystal|gemstone|certified|best-selling/i);
});

test('Dawn commerce and navigation hooks remain present', () => {
  const header = read('sections/header.liquid');
  const collection = read('sections/featured-collection.liquid');
  const layout = read('layout/theme.liquid');

  assert.match(header, /render 'header-search'/);
  assert.match(header, /routes\.cart_url/);
  assert.match(header, /cart\.item_count/);
  assert.match(collection, /section\.settings\.collection\.products/);
  assert.match(collection, /render 'card-product'/);
  assert.match(layout, /content_for_header/);
  assert.match(layout, /content_for_layout/);
});

test('homepage styles include focus and reduced-motion handling', () => {
  const css = read('assets/rilavere-home.css');

  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
```

- [ ] **Step 4: Run the contract and verify it fails**

Run:

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: FAIL because the Rilavere sections and homepage stylesheet do not exist yet.

- [ ] **Step 5: Commit the contract**

```powershell
git add tests/rilavere-home.contract.test.mjs
git commit -m "test: define Rilavere homepage contract"
```

### Task 2: Prepare approved visual assets without touching originals

**Files:**
- Create: `crystal-relief-theme/assets/rilavere-life-tree-hero.webp`
- Create: `crystal-relief-theme/assets/rilavere-relief-detail.webp`
- Create: `crystal-relief-theme/assets/rilavere-relief-angle.webp`
- Create: `crystal-relief-theme/assets/rilavere-marcellus.ttf`
- Create: `crystal-relief-theme/assets/rilavere-karla.ttf`

- [ ] **Step 1: Create the optimized hero fallback**

Run from the workspace root:

```powershell
magick ".\crystal-relief-preview\assets\life-tree-scene-v1.png" -strip -resize "2000x2000>" -quality 82 -define webp:method=6 ".\crystal-relief-theme\assets\rilavere-life-tree-hero.webp"
```

Expected: a browser-readable WebP no larger than 2000px on either edge. The approved PNG remains unchanged.

- [ ] **Step 2: Create two real-product detail derivatives**

```powershell
magick ".\产品的一些实拍图片\cadac025-5ef4-4c23-b75a-0480caa91538.jpg" -auto-orient -strip -resize "1600x1600>" -quality 82 -define webp:method=6 ".\crystal-relief-theme\assets\rilavere-relief-detail.webp"
magick ".\产品的一些实拍图片\667a75e0-7f03-4a13-a88f-3c9c2358e139.jpg" -auto-orient -strip -resize "1600x1600>" -quality 82 -define webp:method=6 ".\crystal-relief-theme\assets\rilavere-relief-angle.webp"
```

Expected: two browser-readable WebP files. The HEIC-backed source files remain unchanged.

- [ ] **Step 3: Copy the approved fonts and licenses**

```powershell
Copy-Item -LiteralPath ".\crystal-relief-preview\assets\fonts\Marcellus-Regular.ttf" -Destination ".\crystal-relief-theme\assets\rilavere-marcellus.ttf"
Copy-Item -LiteralPath ".\crystal-relief-preview\assets\fonts\Karla-Variable.ttf" -Destination ".\crystal-relief-theme\assets\rilavere-karla.ttf"
Copy-Item -LiteralPath ".\crystal-relief-preview\assets\fonts\OFL-Marcellus.txt" -Destination ".\crystal-relief-theme\assets\OFL-Rilavere-Marcellus.txt"
Copy-Item -LiteralPath ".\crystal-relief-preview\assets\fonts\OFL-Karla.txt" -Destination ".\crystal-relief-theme\assets\OFL-Rilavere-Karla.txt"
```

Expected: the theme contains the exact approved font files and their OFL notices.

- [ ] **Step 4: Inspect all three images**

Open each derived image and confirm:

```text
Hero: product frame and tree remain undistorted.
Detail: raised glossy surface is visible; no unsupported material claim is embedded.
Angle: relief depth is visible; no watermark appears.
```

- [ ] **Step 5: Commit the assets**

```powershell
git add assets/rilavere-life-tree-hero.webp assets/rilavere-relief-detail.webp assets/rilavere-relief-angle.webp assets/rilavere-marcellus.ttf assets/rilavere-karla.ttf assets/OFL-Rilavere-Marcellus.txt assets/OFL-Rilavere-Karla.txt
git commit -m "feat: add approved Rilavere homepage assets"
```

### Task 3: Add homepage-only foundations and transparent Dawn header mode

**Files:**
- Create: `crystal-relief-theme/assets/rilavere-home.css`
- Modify: `crystal-relief-theme/layout/theme.liquid`
- Modify: `crystal-relief-theme/sections/header.liquid`

- [ ] **Step 1: Create the homepage stylesheet**

Create `assets/rilavere-home.css` with these exact foundations:

```css
@font-face {
  font-family: "Rilavere Marcellus";
  src: url("./rilavere-marcellus.ttf") format("truetype");
  font-display: swap;
  font-style: normal;
  font-weight: 400;
}

@font-face {
  font-family: "Rilavere Karla";
  src: url("./rilavere-karla.ttf") format("truetype");
  font-display: swap;
  font-style: normal;
  font-weight: 300 800;
}

.template-index {
  --rilavere-canvas: #f2e8d8;
  --rilavere-surface: #fcf8f1;
  --rilavere-ink: #111111;
  --rilavere-amber: #dca567;
  --rilavere-muted: #b8ab9a;
  --rilavere-rule: #ded2c2;
  background: var(--rilavere-canvas);
  color: var(--rilavere-ink);
  font-family: "Rilavere Karla", var(--font-body-family);
}

.template-index h1,
.template-index h2,
.template-index h3 {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-weight: 400;
  letter-spacing: -0.015em;
}

.template-index .section-header:has(.header-wrapper--rilavere-overlay) {
  position: absolute;
  inset-inline: 0;
  z-index: 5;
  margin-bottom: 0;
}

.template-index .header-wrapper--rilavere-overlay {
  color: #fcf8f1;
  background:
    linear-gradient(
      180deg,
      rgba(17, 17, 17, 0.78) 0%,
      rgba(17, 17, 17, 0.58) 58%,
      rgba(17, 17, 17, 0.24) 82%,
      transparent 100%
    );
  -webkit-backdrop-filter: blur(18px);
  backdrop-filter: blur(18px);
}

.template-index .header-wrapper--rilavere-overlay .header__heading-link,
.template-index .header-wrapper--rilavere-overlay .header__menu-item,
.template-index .header-wrapper--rilavere-overlay .header__icon {
  color: inherit;
}

.template-index .shopify-section-header-sticky .header-wrapper--rilavere-overlay {
  background: rgba(17, 17, 17, 0.9);
}

.template-index .button {
  min-height: 4.8rem;
  border-radius: 12px;
  transition:
    transform 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;
}

.template-index .button:hover {
  transform: translateY(-1px);
}

.template-index :where(a, button, input, summary):focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .template-index *,
  .template-index *::before,
  .template-index *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Load the stylesheet only on the homepage**

In `layout/theme.liquid`, immediately after Dawn's `base.css` include:

```liquid
{{ 'base.css' | asset_url | stylesheet_tag }}
{%- if request.page_type == 'index' -%}
  {{ 'rilavere-home.css' | asset_url | stylesheet_tag }}
{%- endif -%}
```

Change the opening body tag to:

```liquid
<body class="template-{{ request.page_type | handle }} gradient{% if settings.animations_hover_elements != 'none' %} animate--hover-{{ settings.animations_hover_elements }}{% endif %}">
```

- [ ] **Step 3: Add an opt-in overlay modifier to Dawn's header**

Change the `header-wrapper` class construction in `sections/header.liquid` to:

```liquid
class="header-wrapper color-{{ section.settings.color_scheme }} gradient{% if section.settings.show_line_separator %} header-wrapper--border-bottom{% endif %}{% if request.page_type == 'index' and section.settings.transparent_on_home %} header-wrapper--rilavere-overlay{% endif %}"
```

Add this schema setting immediately after `show_line_separator`:

```json
{
  "type": "checkbox",
  "id": "transparent_on_home",
  "default": true,
  "label": "Overlay header on homepage"
}
```

- [ ] **Step 4: Run the Dawn-protection test**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: Dawn commerce/navigation test passes; other tests still fail because homepage sections are not complete.

- [ ] **Step 5: Commit the foundation**

```powershell
git add assets/rilavere-home.css layout/theme.liquid sections/header.liquid
git commit -m "feat: add Rilavere homepage foundation"
```

### Task 4: Build the configurable approved hero

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-hero.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Create the hero section**

The section must:

```liquid
{%- liquid
  assign hero_alt = section.settings.image.alt | default: section.settings.heading | strip_html
  assign fallback_url = 'rilavere-life-tree-hero.webp' | asset_url
-%}

<section
  class="rilavere-hero"
  style="--rilavere-hero-overlay: {{ section.settings.overlay_opacity | divided_by: 100.0 }};"
>
  <picture class="rilavere-hero__media">
    {%- if section.settings.mobile_image != blank -%}
      <source
        media="(max-width: 749px)"
        srcset="
          {{ section.settings.mobile_image | image_url: width: 750 }} 750w,
          {{ section.settings.mobile_image | image_url: width: 1100 }} 1100w
        "
        sizes="100vw"
      >
    {%- endif -%}
    {%- if section.settings.image != blank -%}
      {{
        section.settings.image
        | image_url: width: 2400
        | image_tag:
          class: 'rilavere-hero__image',
          widths: '750, 1100, 1500, 2000, 2400',
          sizes: '100vw',
          loading: 'eager',
          fetchpriority: 'high',
          alt: hero_alt
      }}
    {%- else -%}
      <img
        class="rilavere-hero__image"
        src="{{ fallback_url }}"
        alt="{{ section.settings.heading | strip_html | escape }}"
        width="1672"
        height="941"
        loading="eager"
        fetchpriority="high"
      >
    {%- endif -%}
  </picture>

  <div class="rilavere-hero__shade" aria-hidden="true"></div>

  <div class="rilavere-hero__content page-width">
    {%- if section.settings.eyebrow != blank -%}
      <p class="rilavere-eyebrow">{{ section.settings.eyebrow | escape }}</p>
    {%- endif -%}
    <h1>{{ section.settings.heading }}</h1>
    {%- if section.settings.text != blank -%}
      <div class="rilavere-hero__text rte">{{ section.settings.text }}</div>
    {%- endif -%}
    <div class="rilavere-hero__actions">
      {%- if section.settings.primary_label != blank -%}
        <a class="button rilavere-button--amber" href="{{ section.settings.primary_link | default: routes.all_products_collection_url }}">
          {{ section.settings.primary_label | escape }}
        </a>
      {%- endif -%}
      {%- if section.settings.secondary_label != blank -%}
        <a class="button button--secondary rilavere-button--dark" href="{{ section.settings.secondary_link | default: routes.collections_url }}">
          {{ section.settings.secondary_label | escape }}
        </a>
      {%- endif -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere hero",
  "tag": "section",
  "class": "section section--rilavere-hero",
  "settings": [
    {
      "type": "image_picker",
      "id": "image",
      "label": "Desktop image"
    },
    {
      "type": "image_picker",
      "id": "mobile_image",
      "label": "Mobile image"
    },
    {
      "type": "range",
      "id": "overlay_opacity",
      "min": 0,
      "max": 80,
      "step": 5,
      "unit": "%",
      "default": 45,
      "label": "Bottom overlay opacity"
    },
    {
      "type": "text",
      "id": "eyebrow",
      "default": "FRAMED RELIEF ARTWORK",
      "label": "Eyebrow"
    },
    {
      "type": "inline_richtext",
      "id": "heading",
      "default": "COLOR, HELD IN RELIEF.",
      "label": "Heading"
    },
    {
      "type": "richtext",
      "id": "text",
      "default": "<p>Dimensional artwork shaped by color, light, and a raised surface.</p>",
      "label": "Text"
    },
    {
      "type": "text",
      "id": "primary_label",
      "default": "Browse pieces",
      "label": "Primary button label"
    },
    {
      "type": "url",
      "id": "primary_link",
      "label": "Primary button link"
    },
    {
      "type": "text",
      "id": "secondary_label",
      "default": "Explore by mood",
      "label": "Secondary button label"
    },
    {
      "type": "url",
      "id": "secondary_link",
      "label": "Secondary button link"
    }
  ],
  "presets": [
    {
      "name": "Rilavere hero"
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add hero CSS**

Append layout rules for:

```css
.rilavere-hero {
  position: relative;
  min-height: min(100svh, 96rem);
  overflow: hidden;
  background: #211d19;
  color: #fcf8f1;
  isolation: isolate;
}

.rilavere-hero__media,
.rilavere-hero__shade {
  position: absolute;
  inset: 0;
}

.rilavere-hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  animation: rilavere-hero-settle 1500ms cubic-bezier(0, 0, 0.3, 1) both;
}

.rilavere-hero__shade {
  z-index: 1;
  background: linear-gradient(
    180deg,
    transparent 32%,
    rgba(17, 17, 17, 0.2) 56%,
    rgba(17, 17, 17, var(--rilavere-hero-overlay)) 100%
  );
}

.rilavere-hero__content {
  position: relative;
  z-index: 2;
  min-height: inherit;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-top: 14rem;
  padding-bottom: clamp(6rem, 8vw, 9rem);
  text-align: center;
}

.rilavere-eyebrow {
  margin: 0 0 2rem;
  color: var(--rilavere-amber);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.rilavere-hero h1 {
  max-width: 142rem;
  margin: 0;
  color: inherit;
  font-size: clamp(5.6rem, 8.7vw, 12.8rem);
  line-height: 0.92;
}

.rilavere-hero__text {
  max-width: 58rem;
  margin-top: 2.6rem;
  font-size: 1.8rem;
}

.rilavere-hero__actions {
  display: flex;
  gap: 1.4rem;
  margin-top: 3.6rem;
}

.rilavere-button--amber {
  color: #17120e;
  background: rgba(220, 165, 103, 0.92);
  border: 1px solid rgba(255, 236, 208, 0.35);
}

.rilavere-button--dark {
  color: #fcf8f1;
  background: rgba(17, 17, 17, 0.58);
  border: 1px solid rgba(242, 232, 216, 0.32);
}

@keyframes rilavere-hero-settle {
  from {
    opacity: 0;
    transform: scale(1.05);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media screen and (max-width: 749px) {
  .rilavere-hero {
    min-height: 84.4rem;
  }

  .rilavere-hero__image {
    object-position: center;
  }

  .rilavere-hero__content {
    padding: 12rem 3rem 6.8rem;
  }

  .rilavere-hero h1 {
    max-width: 34rem;
    font-size: clamp(5.2rem, 16.5vw, 7.2rem);
    line-height: 0.92;
  }

  .rilavere-hero__actions {
    width: 100%;
    flex-direction: column;
  }

  .rilavere-hero__actions .button {
    width: 100%;
  }
}
```

- [ ] **Step 3: Run the contract**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: hero test passes; template-order and remaining section tests still fail.

- [ ] **Step 4: Commit the hero**

```powershell
git add sections/rilavere-hero.liquid assets/rilavere-home.css
git commit -m "feat: build configurable Rilavere hero"
```

### Task 5: Build the ORIGINAL manifesto

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-manifesto.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Create the manifesto section**

Use one visible maker's mark and non-absolute positioning copy:

```liquid
<section class="rilavere-manifesto color-{{ section.settings.color_scheme }}">
  <div class="page-width rilavere-manifesto__grid">
    <p class="rilavere-manifesto__mark">{{ section.settings.mark | escape }}</p>
    <div class="rilavere-manifesto__content">
      <p class="rilavere-eyebrow">{{ section.settings.eyebrow | escape }}</p>
      <h2>{{ section.settings.heading }}</h2>
      <div class="rte rilavere-manifesto__text">{{ section.settings.text }}</div>
      {%- if section.settings.link_label != blank and section.settings.link != blank -%}
        <a class="rilavere-text-link" href="{{ section.settings.link }}">
          {{ section.settings.link_label | escape }}
          <span aria-hidden="true">↗</span>
        </a>
      {%- endif -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere manifesto",
  "tag": "section",
  "class": "section",
  "settings": [
    {
      "type": "color_scheme",
      "id": "color_scheme",
      "default": "scheme-1",
      "label": "Color scheme"
    },
    {
      "type": "text",
      "id": "mark",
      "default": "RILAVERE — ORIGINAL",
      "label": "Maker's mark"
    },
    {
      "type": "text",
      "id": "eyebrow",
      "default": "ART BEYOND THE SURFACE",
      "label": "Eyebrow"
    },
    {
      "type": "inline_richtext",
      "id": "heading",
      "default": "Pioneering a new dimension of color.",
      "label": "Heading"
    },
    {
      "type": "richtext",
      "id": "text",
      "default": "<p>We explore the space beyond the flat print—where light catches raised detail and color takes on a changing presence.</p>",
      "label": "Text"
    },
    {
      "type": "text",
      "id": "link_label",
      "default": "Discover our approach",
      "label": "Link label"
    },
    {
      "type": "url",
      "id": "link",
      "label": "Link"
    }
  ],
  "presets": [
    {
      "name": "Rilavere manifesto"
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add manifesto CSS**

```css
.rilavere-manifesto {
  padding: clamp(8rem, 12vw, 16rem) 0;
  border-bottom: 1px solid var(--rilavere-rule);
}

.rilavere-manifesto__grid {
  display: grid;
  grid-template-columns: minmax(18rem, 0.7fr) minmax(0, 2fr);
  gap: clamp(4rem, 9vw, 14rem);
}

.rilavere-manifesto__mark {
  align-self: start;
  margin: 0;
  padding: 1.2rem 1.4rem;
  border: 1px solid currentColor;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-align: center;
}

.rilavere-manifesto h2 {
  max-width: 92rem;
  margin: 0;
  font-size: clamp(5rem, 7vw, 10.2rem);
  line-height: 0.98;
}

.rilavere-manifesto__text {
  max-width: 68rem;
  margin-top: 3rem;
  font-size: clamp(1.8rem, 2vw, 2.4rem);
  line-height: 1.5;
}

.rilavere-text-link {
  display: inline-flex;
  gap: 1rem;
  margin-top: 3rem;
  color: inherit;
  font-weight: 700;
  text-underline-offset: 0.5rem;
}

@media screen and (max-width: 749px) {
  .rilavere-manifesto__grid {
    grid-template-columns: 1fr;
  }

  .rilavere-manifesto__mark {
    width: max-content;
  }
}
```

- [ ] **Step 3: Run the copy and schema tests**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: manifesto schema parses and the prohibited-claim test passes.

- [ ] **Step 4: Commit the manifesto**

```powershell
git add sections/rilavere-manifesto.liquid assets/rilavere-home.css
git commit -m "feat: add Rilavere original manifesto"
```

### Task 6: Turn Dawn Featured Collection into an opt-in editorial product section

**Files:**
- Modify: `crystal-relief-theme/sections/featured-collection.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Add the opt-in modifier without changing the product loop**

Add `collection--rilavere-editorial` to the main collection class only when:

```liquid
{% if section.settings.layout_style == 'rilavere_editorial' %} collection--rilavere-editorial{% endif %}
```

Before the existing title, render:

```liquid
{%- if section.settings.eyebrow != blank -%}
  <p class="rilavere-eyebrow">{{ section.settings.eyebrow | escape }}</p>
{%- endif -%}
```

Add these schema settings immediately after the collection setting:

```json
{
  "type": "text",
  "id": "eyebrow",
  "default": "SELECTED PIECES",
  "label": "Eyebrow"
},
{
  "type": "select",
  "id": "layout_style",
  "default": "standard",
  "label": "Layout style",
  "options": [
    {
      "value": "standard",
      "label": "Standard"
    },
    {
      "value": "rilavere_editorial",
      "label": "Rilavere editorial"
    }
  ]
}
```

Do not alter:

```text
section.settings.collection.products
render 'card-product'
price rendering
quick add
secondary image
slider behavior
collection URL
```

- [ ] **Step 2: Add editorial-only product styling**

```css
.collection--rilavere-editorial {
  padding-top: clamp(8rem, 10vw, 14rem);
  padding-bottom: clamp(8rem, 10vw, 14rem);
}

.collection--rilavere-editorial .collection__title {
  display: grid;
  grid-template-columns: 0.7fr 2fr;
  column-gap: clamp(4rem, 9vw, 14rem);
  align-items: end;
}

.collection--rilavere-editorial .title {
  max-width: 78rem;
  margin: 0;
  font-size: clamp(4.6rem, 6vw, 8rem);
}

.collection--rilavere-editorial .card__inner {
  background: var(--rilavere-surface);
  border-radius: 0;
}

.collection--rilavere-editorial .card__media,
.collection--rilavere-editorial .media {
  border-radius: 0;
}

.collection--rilavere-editorial .card__information {
  padding-inline: 0;
}

.collection--rilavere-editorial .card__heading {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-size: 2.2rem;
}

@media screen and (max-width: 749px) {
  .collection--rilavere-editorial .collection__title {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Re-run the Dawn-protection contract**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: product collection and card-product assertions pass.

- [ ] **Step 4: Commit the product section**

```powershell
git add sections/featured-collection.liquid assets/rilavere-home.css
git commit -m "feat: add editorial featured collection mode"
```

### Task 7: Build the relief-detail story

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-relief-story.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Create the section with replaceable images and factual blocks**

Create `sections/rilavere-relief-story.liquid`:

```liquid
{%- liquid
  assign primary_alt = section.settings.primary_image.alt | default: section.settings.heading | strip_html
  assign secondary_alt = section.settings.secondary_image.alt | default: section.settings.heading | strip_html
-%}

<section class="rilavere-relief color-{{ section.settings.color_scheme }}">
  <div class="page-width rilavere-relief__grid">
    <div class="rilavere-relief__copy">
      {%- if section.settings.eyebrow != blank -%}
        <p class="rilavere-eyebrow">{{ section.settings.eyebrow | escape }}</p>
      {%- endif -%}
      <h2>{{ section.settings.heading }}</h2>
      {%- if section.settings.text != blank -%}
        <div class="rte rilavere-relief__intro">{{ section.settings.text }}</div>
      {%- endif -%}

      {%- if section.blocks.size > 0 -%}
        <ol class="rilavere-relief__points" role="list">
          {%- for block in section.blocks -%}
            <li class="rilavere-relief__point" {{ block.shopify_attributes }}>
              <span class="rilavere-relief__number" aria-hidden="true">
                {{ forloop.index | prepend: '0' }}
              </span>
              <div>
                <h3>{{ block.settings.heading | escape }}</h3>
                <p>{{ block.settings.text | escape }}</p>
              </div>
            </li>
          {%- endfor -%}
        </ol>
      {%- endif -%}
    </div>

    <div class="rilavere-relief__media">
      <figure class="rilavere-relief__figure rilavere-relief__figure--primary">
        {%- if section.settings.primary_image != blank -%}
          {{
            section.settings.primary_image
            | image_url: width: 1800
            | image_tag:
              widths: '550, 750, 1100, 1500, 1800',
              sizes: '(min-width: 990px) 48vw, 100vw',
              loading: 'lazy',
              alt: primary_alt
          }}
        {%- else -%}
          <img
            src="{{ 'rilavere-relief-detail.webp' | asset_url }}"
            alt="{{ section.settings.heading | strip_html | escape }}"
            width="1600"
            height="1600"
            loading="lazy"
          >
        {%- endif -%}
      </figure>

      <figure class="rilavere-relief__figure rilavere-relief__figure--secondary">
        {%- if section.settings.secondary_image != blank -%}
          {{
            section.settings.secondary_image
            | image_url: width: 1200
            | image_tag:
              widths: '400, 550, 750, 900, 1200',
              sizes: '(min-width: 990px) 28vw, 72vw',
              loading: 'lazy',
              alt: secondary_alt
          }}
        {%- else -%}
          <img
            src="{{ 'rilavere-relief-angle.webp' | asset_url }}"
            alt="{{ section.settings.heading | strip_html | escape }}"
            width="1600"
            height="1600"
            loading="lazy"
          >
        {%- endif -%}
      </figure>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere relief story",
  "tag": "section",
  "class": "section",
  "max_blocks": 3,
  "settings": [
    {
      "type": "color_scheme",
      "id": "color_scheme",
      "default": "scheme-2",
      "label": "Color scheme"
    },
    {
      "type": "image_picker",
      "id": "primary_image",
      "label": "Primary detail image"
    },
    {
      "type": "image_picker",
      "id": "secondary_image",
      "label": "Secondary detail image"
    },
    {
      "type": "text",
      "id": "eyebrow",
      "default": "THE RELIEF",
      "label": "Eyebrow"
    },
    {
      "type": "inline_richtext",
      "id": "heading",
      "default": "The surface is part of the artwork.",
      "label": "Heading"
    },
    {
      "type": "richtext",
      "id": "text",
      "default": "<p>Raised glossy details catch surrounding light, revealing shifts in color and depth as the viewing angle changes.</p>",
      "label": "Text"
    }
  ],
  "blocks": [
    {
      "type": "point",
      "name": "Detail point",
      "settings": [
        {
          "type": "text",
          "id": "heading",
          "default": "Light",
          "label": "Heading"
        },
        {
          "type": "textarea",
          "id": "text",
          "default": "Highlights move across the raised surface.",
          "label": "Text"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Rilavere relief story",
      "blocks": [
        {
          "type": "point",
          "settings": {
            "heading": "Light",
            "text": "Highlights move across the raised surface."
          }
        },
        {
          "type": "point",
          "settings": {
            "heading": "Color",
            "text": "Transparent-looking details give color a luminous presence."
          }
        },
        {
          "type": "point",
          "settings": {
            "heading": "Depth",
            "text": "Layered height separates focal elements from the image beneath."
          }
        }
      ]
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add the split editorial layout**

Append:

```css
.rilavere-relief {
  padding: clamp(8rem, 12vw, 16rem) 0;
  overflow: hidden;
}

.rilavere-relief__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: clamp(5rem, 8vw, 12rem);
}

.rilavere-relief__copy {
  align-self: start;
}

.rilavere-relief h2 {
  max-width: 60rem;
  margin: 0;
  font-size: clamp(4.8rem, 6vw, 8.4rem);
  line-height: 1;
}

.rilavere-relief__intro {
  max-width: 58rem;
  margin-top: 3rem;
  font-size: 2rem;
}

.rilavere-relief__points {
  margin: 5rem 0 0;
  padding: 0;
  border-top: 1px solid var(--rilavere-rule);
}

.rilavere-relief__point {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  gap: 2rem;
  padding: 2.4rem 0;
  border-bottom: 1px solid var(--rilavere-rule);
}

.rilavere-relief__number {
  color: var(--rilavere-amber);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.rilavere-relief__point h3,
.rilavere-relief__point p {
  margin: 0;
}

.rilavere-relief__point h3 {
  font-size: 2.4rem;
}

.rilavere-relief__point p {
  margin-top: 0.6rem;
  color: rgba(17, 17, 17, 0.7);
}

.rilavere-relief__media {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.52fr);
  align-items: end;
  gap: 2rem;
}

.rilavere-relief__figure {
  margin: 0;
  overflow: hidden;
  background: var(--rilavere-surface);
}

.rilavere-relief__figure--secondary {
  transform: translateY(8rem);
}

.rilavere-relief__figure img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
}

@media screen and (min-width: 990px) {
  .rilavere-relief__copy {
    position: sticky;
    top: 12rem;
  }
}

@media screen and (max-width: 989px) {
  .rilavere-relief__grid {
    grid-template-columns: 1fr;
  }

  .rilavere-relief__media {
    padding-bottom: 6rem;
  }
}

@media screen and (max-width: 749px) {
  .rilavere-relief__media {
    grid-template-columns: 1fr 0.58fr;
  }

  .rilavere-relief__figure--secondary {
    transform: translateY(4rem);
  }
}
```

- [ ] **Step 3: Run section schema tests**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: relief-story schema parses; content-claim test passes.

- [ ] **Step 4: Commit the relief story**

```powershell
git add sections/rilavere-relief-story.liquid assets/rilavere-home.css
git commit -m "feat: add relief detail story"
```

### Task 8: Build the Art Finder entry without implementing the finder

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-art-finder.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-home.css`

- [ ] **Step 1: Create a semantic CTA section**

Create `sections/rilavere-art-finder.liquid`:

```liquid
<section class="rilavere-finder">
  <div class="page-width rilavere-finder__grid">
    <div class="rilavere-finder__copy">
      {%- if section.settings.eyebrow != blank -%}
        <p class="rilavere-eyebrow">{{ section.settings.eyebrow | escape }}</p>
      {%- endif -%}
      <h2>{{ section.settings.heading }}</h2>
      {%- if section.settings.text != blank -%}
        <div class="rte rilavere-finder__text">{{ section.settings.text }}</div>
      {%- endif -%}
      {%- if section.settings.button_label != blank -%}
        <a
          class="button rilavere-button--amber"
          href="{{ section.settings.button_link | default: routes.collections_url }}"
        >
          {{ section.settings.button_label | escape }}
        </a>
      {%- endif -%}
    </div>

    {%- if section.blocks.size > 0 -%}
      <div class="rilavere-finder__axes" role="list" aria-label="Artwork mood examples">
        {%- for block in section.blocks -%}
          <div class="rilavere-finder__axis" role="listitem" {{ block.shopify_attributes }}>
            <div class="rilavere-finder__labels">
              <span>{{ block.settings.start | escape }}</span>
              <span>{{ block.settings.end | escape }}</span>
            </div>
            <div
              class="rilavere-finder__track"
              style="--axis-position: {{ block.settings.position }}%;"
              aria-hidden="true"
            >
              <span class="rilavere-finder__marker"></span>
            </div>
          </div>
        {%- endfor -%}
      </div>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Rilavere Art Finder entry",
  "tag": "section",
  "class": "section",
  "max_blocks": 5,
  "settings": [
    {
      "type": "text",
      "id": "eyebrow",
      "default": "ART FINDER",
      "label": "Eyebrow"
    },
    {
      "type": "inline_richtext",
      "id": "heading",
      "default": "Find the piece that feels like you.",
      "label": "Heading"
    },
    {
      "type": "richtext",
      "id": "text",
      "default": "<p>Begin with a mood. Move between calm and intense, minimal and detailed, then discover work that feels closer to you.</p>",
      "label": "Text"
    },
    {
      "type": "text",
      "id": "button_label",
      "default": "Explore by mood",
      "label": "Button label"
    },
    {
      "type": "url",
      "id": "button_link",
      "label": "Button link"
    }
  ],
  "blocks": [
    {
      "type": "axis",
      "name": "Mood axis",
      "settings": [
        {
          "type": "text",
          "id": "start",
          "default": "Calm",
          "label": "Start label"
        },
        {
          "type": "text",
          "id": "end",
          "default": "Intense",
          "label": "End label"
        },
        {
          "type": "range",
          "id": "position",
          "min": 10,
          "max": 90,
          "step": 1,
          "unit": "%",
          "default": 50,
          "label": "Example marker position"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Rilavere Art Finder entry",
      "blocks": [
        {
          "type": "axis",
          "settings": {
            "start": "Calm",
            "end": "Intense",
            "position": 38
          }
        },
        {
          "type": "axis",
          "settings": {
            "start": "Minimal",
            "end": "Detailed",
            "position": 64
          }
        },
        {
          "type": "axis",
          "settings": {
            "start": "Geometric",
            "end": "Organic",
            "position": 72
          }
        }
      ]
    }
  ]
}
{% endschema %}
```

- [ ] **Step 2: Add the dark-gallery styling**

Append:

```css
.rilavere-finder {
  padding: clamp(8rem, 12vw, 16rem) 0;
  color: #fcf8f1;
  background: #111111;
}

.rilavere-finder__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(6rem, 10vw, 16rem);
  align-items: center;
}

.rilavere-finder h2 {
  max-width: 58rem;
  margin: 0;
  color: inherit;
  font-size: clamp(5rem, 6vw, 8.6rem);
  line-height: 0.98;
}

.rilavere-finder__text {
  max-width: 54rem;
  margin: 3rem 0 3.6rem;
  color: rgba(252, 248, 241, 0.74);
  font-size: 2rem;
}

.rilavere-finder__axes {
  border-top: 1px solid rgba(252, 248, 241, 0.2);
}

.rilavere-finder__axis {
  padding: 3.2rem 0;
  border-bottom: 1px solid rgba(252, 248, 241, 0.2);
}

.rilavere-finder__labels {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.rilavere-finder__track {
  position: relative;
  height: 1px;
  margin-top: 2rem;
  background: rgba(252, 248, 241, 0.42);
}

.rilavere-finder__marker {
  position: absolute;
  top: 50%;
  left: var(--axis-position);
  width: 1.6rem;
  height: 1.6rem;
  border: 2px solid #111111;
  border-radius: 50%;
  background: var(--rilavere-amber);
  box-shadow: 0 0 0 1px var(--rilavere-amber);
  transform: translate(-50%, -50%);
}

@media screen and (max-width: 749px) {
  .rilavere-finder__grid {
    grid-template-columns: 1fr;
  }

  .rilavere-finder__copy .button {
    width: 100%;
  }
}
```

- [ ] **Step 3: Run the section contract**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: all custom section schemas parse and copy tests pass.

- [ ] **Step 4: Commit the Art Finder entry**

```powershell
git add sections/rilavere-art-finder.liquid assets/rilavere-home.css
git commit -m "feat: add Art Finder homepage entry"
```

### Task 9: Compose the complete homepage JSON

**Files:**
- Modify: `crystal-relief-theme/templates/index.json`

- [ ] **Step 1: Replace the Dawn demo composition**

Use this section order and settings:

```json
{
  "sections": {
    "rilavere_hero": {
      "type": "rilavere-hero",
      "settings": {
        "overlay_opacity": 45,
        "eyebrow": "FRAMED RELIEF ARTWORK",
        "heading": "COLOR, HELD IN RELIEF.",
        "text": "<p>Dimensional artwork shaped by color, light, and a raised surface.</p>",
        "primary_label": "Browse pieces",
        "primary_link": "shopify://collections/all",
        "secondary_label": "Explore by mood",
        "secondary_link": ""
      }
    },
    "rilavere_manifesto": {
      "type": "rilavere-manifesto",
      "settings": {
        "color_scheme": "scheme-1",
        "mark": "RILAVERE — ORIGINAL",
        "eyebrow": "ART BEYOND THE SURFACE",
        "heading": "Pioneering a new dimension of color.",
        "text": "<p>We explore the space beyond the flat print—where light catches raised detail and color takes on a changing presence.</p>",
        "link_label": "Discover our approach",
        "link": ""
      }
    },
    "featured_collection": {
      "type": "featured-collection",
      "settings": {
        "collection": "all",
        "eyebrow": "SELECTED PIECES",
        "layout_style": "rilavere_editorial",
        "title": "Pieces with presence.",
        "heading_size": "h1",
        "description": "",
        "show_description": false,
        "description_style": "body",
        "products_to_show": 3,
        "columns_desktop": 3,
        "color_scheme": "scheme-1",
        "full_width": false,
        "show_view_all": true,
        "view_all_style": "link",
        "enable_desktop_slider": false,
        "swipe_on_mobile": true,
        "image_ratio": "adapt",
        "image_shape": "default",
        "show_secondary_image": true,
        "show_vendor": false,
        "show_rating": false,
        "quick_add": "none",
        "columns_mobile": "1",
        "padding_top": 0,
        "padding_bottom": 0
      }
    },
    "rilavere_relief_story": {
      "type": "rilavere-relief-story",
      "blocks": {
        "light": {
          "type": "point",
          "settings": {
            "heading": "Light",
            "text": "Highlights move across the raised surface."
          }
        },
        "color": {
          "type": "point",
          "settings": {
            "heading": "Color",
            "text": "Transparent-looking details give color a luminous presence."
          }
        },
        "depth": {
          "type": "point",
          "settings": {
            "heading": "Depth",
            "text": "Layered height separates focal elements from the image beneath."
          }
        }
      },
      "block_order": ["light", "color", "depth"],
      "settings": {
        "eyebrow": "THE RELIEF",
        "heading": "The surface is part of the artwork.",
        "text": "<p>Raised glossy details catch surrounding light, revealing shifts in color and depth as the viewing angle changes.</p>",
        "color_scheme": "scheme-2"
      }
    },
    "rilavere_art_finder": {
      "type": "rilavere-art-finder",
      "blocks": {
        "axis_1": {
          "type": "axis",
          "settings": {
            "start": "Calm",
            "end": "Intense",
            "position": 38
          }
        },
        "axis_2": {
          "type": "axis",
          "settings": {
            "start": "Minimal",
            "end": "Detailed",
            "position": 64
          }
        },
        "axis_3": {
          "type": "axis",
          "settings": {
            "start": "Geometric",
            "end": "Organic",
            "position": 72
          }
        }
      },
      "block_order": ["axis_1", "axis_2", "axis_3"],
      "settings": {
        "eyebrow": "ART FINDER",
        "heading": "Find the piece that feels like you.",
        "text": "<p>Begin with a mood. Move between calm and intense, minimal and detailed, then discover work that feels closer to you.</p>",
        "button_label": "Explore by mood",
        "button_link": ""
      }
    },
    "newsletter": {
      "type": "newsletter",
      "blocks": {
        "heading": {
          "type": "heading",
          "settings": {
            "heading": "New depths, quietly revealed.",
            "heading_size": "h1"
          }
        },
        "paragraph": {
          "type": "paragraph",
          "settings": {
            "text": "<p>New pieces, studio notes, and ways to live with art beyond the surface.</p>"
          }
        },
        "email_form": {
          "type": "email_form",
          "settings": {}
        }
      },
      "block_order": ["heading", "paragraph", "email_form"],
      "settings": {
        "color_scheme": "scheme-1",
        "full_width": true,
        "padding_top": 80,
        "padding_bottom": 96
      }
    }
  },
  "order": [
    "rilavere_hero",
    "rilavere_manifesto",
    "featured_collection",
    "rilavere_relief_story",
    "rilavere_art_finder",
    "newsletter"
  ]
}
```

- [ ] **Step 2: Run the complete contract suite**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: all homepage contract tests pass.

- [ ] **Step 3: Commit the homepage composition**

```powershell
git add templates/index.json
git commit -m "feat: compose complete Rilavere homepage"
```

### Task 10: Impeccable implementation pass

**Files:**
- Modify only files already listed in this plan.

- [ ] **Step 1: Run Theme Check**

```powershell
shopify theme check --path .
```

Expected: no error-level findings. Fix Liquid, schema, translation, or performance findings without expanding scope.

- [ ] **Step 2: Run the local contract tests**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
```

Expected: all tests pass.

- [ ] **Step 3: Start a Shopify development theme**

```powershell
shopify theme dev --store wm32sa-md.myshopify.com
```

Expected: Shopify CLI reports a Development Theme URL. Do not run `theme publish`.

- [ ] **Step 4: Verify Theme Editor behavior**

Confirm:

```text
Hero desktop and mobile images can be replaced.
Hero text, overlay, labels, and links can be edited.
Manifesto mark, text, and link can be edited.
Featured collection can select a collection and switch back to Standard layout.
Relief images and all three point blocks can be edited and reordered.
Art Finder axes and destination link can be edited.
Newsletter form still submits through Dawn.
```

- [ ] **Step 5: Verify Shopify function protection**

Confirm manually:

```text
Desktop menu and mobile drawer open.
Search modal or predictive search opens.
Account link follows Dawn settings.
Cart count is live.
Cart drawer/page opens.
Featured product cards use real product URLs and live prices.
Markets and localization controls remain visible when enabled.
```

### Task 11: Web Design Guidelines audit and final evidence

**Files:**
- Modify only files already listed if the audit finds an issue.

- [ ] **Step 1: Review the four required viewports**

Check `375×844`, `768×1024`, `1024×768`, and `1440×900`.

Expected:

```text
No horizontal overflow.
Hero crop retains the artwork focal point.
Header content remains readable over the hero.
H1 does not collide with buttons.
Product cards remain scannable.
Relief images do not distort.
Art Finder preview is not mistaken for an interactive slider.
Newsletter input and button fit at 375px.
```

- [ ] **Step 2: Check accessibility**

Use keyboard only to traverse header, CTAs, product links, Art Finder CTA, newsletter, and footer. Verify visible focus, logical order, one homepage H1, descriptive image alternatives, and no keyboard trap.

- [ ] **Step 3: Check reduced motion**

Emulate `prefers-reduced-motion: reduce`.

Expected: hero and reveal content display immediately with no scale or slide.

- [ ] **Step 4: Check performance-sensitive behavior**

Verify:

```text
Hero is the only eager, high-priority homepage image.
Lower images are lazy loaded.
No new client-side library was added.
No layout shift is caused by images missing dimensions.
No unsupported large original HEIC is shipped.
```

- [ ] **Step 5: Review the diff**

```powershell
git status --short
git diff --check
git diff --stat
```

Expected: only homepage files, the existing workflow document, and approved derived assets appear. `shopify-dawn-original` remains clean.

- [ ] **Step 6: Run final verification**

```powershell
node --test .\tests\rilavere-home.contract.test.mjs
shopify theme check --path .
```

Expected: tests pass and Theme Check has no blocking errors.

- [ ] **Step 7: Commit audit fixes**

```powershell
git add assets/rilavere-home.css layout/theme.liquid sections/header.liquid sections/featured-collection.liquid sections/rilavere-hero.liquid sections/rilavere-manifesto.liquid sections/rilavere-relief-story.liquid sections/rilavere-art-finder.liquid templates/index.json tests/rilavere-home.contract.test.mjs
git commit -m "fix: polish and verify Rilavere homepage"
```

## Completion evidence

The homepage is complete only when all of the following are true:

- The six-section order renders in Shopify, not only as a static local page.
- Dawn search, cart, product links, prices, navigation, localization, and Theme Editor remain functional.
- The `ORIGINAL` maker's mark and pioneering copy appear without `first` or `1st`.
- All homepage content is replaceable through Shopify data or Theme Editor settings.
- The four required viewports have no blocking overflow or collision.
- Reduced motion, focus visibility, and semantic heading checks pass.
- Contract tests and Theme Check pass.
- SEO/GEO files and settings remain unchanged in this batch.
- No upload or publication occurs without Peter's separate approval.

