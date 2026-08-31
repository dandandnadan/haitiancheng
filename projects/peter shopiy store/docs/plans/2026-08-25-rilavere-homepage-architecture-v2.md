# Rilavere Homepage Architecture v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current unusable lower homepage with the approved conversion-first Rilavere v2 journey while preserving the approved navigation, static Hero, compact ORIGINAL band, and Dawn commerce paths.

**Architecture:** Reuse Dawn's `featured-collection`, `card-product`, `SliderComponent`, newsletter, Footer, Markets, payment, social, and navigation primitives wherever they already solve the problem. Add focused Rilavere Sections for reviews, Art Finder, concept video, size/colour discovery, preview-or-collection New Arrivals, Featured Collections, Brand Story, and trust information; keep their JavaScript isolated in custom elements and their visual rules in three homepage assets plus one global Footer asset.

**Tech Stack:** Shopify Liquid, Dawn 16.0.0, JSON templates/section groups, CSS, ES modules, Node.js built-in test runner, Shopify Theme Check, ChatCut for the branded video derivative, FFmpeg for verification and raster derivatives.

---

## Scope and execution boundaries

- Work only in `crystal-relief-theme`, the approved brand source workspace, and temporary/export locations needed for derived assets.
- Do not modify `shopify-dawn-original`.
- Do not redesign the navigation or implement the future Hero carousel.
- Do not implement SEO/GEO in this plan.
- Do not invent reviews, rankings, prices, inventory, press, clients, certifications, size ranges, founder history, materials, or invention claims.
- Do not upload, push, publish, or replace a Shopify theme.
- Keep `.worktrees/rilavere-logo-concepts/design/rilavere-logo/svg/` unchanged.
- Before execution, use `superpowers:using-git-worktrees` only if Peter chooses an isolated worktree; otherwise continue in the explicitly approved `crystal-relief-theme` worktree and preserve unrelated changes.

## File map

### Create

- `crystal-relief-theme/assets/rilavere-commerce.css` — Selected Pieces, reviews, New Arrivals, and shared rail presentation.
- `crystal-relief-theme/assets/rilavere-discovery-v2.css` — Art Finder, size/colour tabs, and Featured Collections.
- `crystal-relief-theme/assets/rilavere-story-v2.css` — concept video, Brand Story, trust band, and newsletter transition.
- `crystal-relief-theme/assets/rilavere-footer.css` — global Rilavere Footer composition.
- `crystal-relief-theme/assets/rilavere-art-finder.js` — pure URL builder plus Art Finder custom element.
- `crystal-relief-theme/assets/rilavere-tabs.js` — accessible tab custom element.
- `crystal-relief-theme/assets/rilavere-concept-video.js` — reduced-motion playback controller.
- `crystal-relief-theme/assets/rilavere-concept-film-v1.mp4` — optimized derivative with Rilavere end card.
- `crystal-relief-theme/assets/rilavere-concept-film-poster.webp` — poster derived from the approved video.
- `crystal-relief-theme/assets/rilavere-preview-{buffalo,cardinal,owl,holiday,lighthouse,mermaid}.webp` — compressed Kevin-image derivatives.
- `crystal-relief-theme/snippets/rilavere-preview-image.liquid` — deterministic preview-asset fallback.
- `crystal-relief-theme/sections/rilavere-reviews.liquid` — real-review blocks with an editor-only empty state.
- `crystal-relief-theme/sections/rilavere-concept-video.liquid` — full-width video/picture surface.
- `crystal-relief-theme/sections/rilavere-shop-by.liquid` — Size × Colour tabs and rails.
- `crystal-relief-theme/sections/rilavere-new-arrivals.liquid` — preview-image or Shopify-collection rail.
- `crystal-relief-theme/sections/rilavere-featured-collections.liquid` — six subject collection tiles.
- `crystal-relief-theme/sections/rilavere-brand-story.liquid` — lower-page story block.
- `crystal-relief-theme/sections/rilavere-trust-band.liquid` — four verified Rilavere statements.
- `crystal-relief-theme/tests/rilavere-art-finder.test.mjs` — pure URL-builder tests.
- `docs/2026-08-25-rilavere-homepage-v2-theme-editor-handoff.md` — final manual Theme Editor/Admin checklist.

### Modify

- `crystal-relief-theme/tests/rilavere-home.contract.test.mjs` — v2 order, schema, truth, empty-state, asset, and Dawn-preservation contracts.
- `crystal-relief-theme/layout/theme.liquid` — load v2 assets on the homepage and Footer CSS globally; correct the stale homepage design comment.
- `crystal-relief-theme/sections/featured-collection.liquid` — add the Rilavere rail mode and hide its live empty state.
- `crystal-relief-theme/sections/rilavere-art-finder.liquid` — replace decorative axes with the approved three-step finder.
- `crystal-relief-theme/sections/footer.liquid` — opt-in Rilavere brand block and non-shipping empty certification slots.
- `crystal-relief-theme/templates/index.json` — approved v2 composition and defaults.
- `crystal-relief-theme/sections/footer-group.json` — Rilavere brand + Shop/About/Help blocks and native Footer capabilities.
- `crystal-relief-theme/assets/rilavere-asset-provenance.json` — video and Kevin-derived asset records.
- `crystal-relief-theme/tests/fixtures/rilavere-home-preview.html` — reflect actual v2 default/empty states.
- `DESIGN.md` and `.impeccable/design.json` — document the approved v2 section rhythm after finish review.

### Leave unreferenced in the v2 template

- `sections/rilavere-discovery-index.liquid`
- `sections/rilavere-relief-story.liquid`

Do not delete them during implementation. Remove them only in a later cleanup after Peter confirms the Shopify CLI homepage.

---

### Task 1: Lock the v2 homepage contract

**Files:**
- Modify: `crystal-relief-theme/tests/rilavere-home.contract.test.mjs`
- Create: `crystal-relief-theme/tests/rilavere-art-finder.test.mjs`

- [ ] **Step 1: Replace the homepage-order assertion with the approved v2 order**

```js
test('homepage uses the approved v2 conversion-first order', () => {
  const template = JSON.parse(read('templates/index.json'));
  const types = template.order.map((id) => template.sections[id].type);

  assert.deepEqual(types, [
    'rilavere-hero',
    'rilavere-brand-origin',
    'featured-collection',
    'rilavere-reviews',
    'rilavere-art-finder',
    'rilavere-concept-video',
    'rilavere-shop-by',
    'rilavere-new-arrivals',
    'rilavere-featured-collections',
    'newsletter',
    'rilavere-brand-story',
    'rilavere-trust-band',
  ]);
});
```

- [ ] **Step 2: Add v2 schema and behavior contracts**

```js
const v2Sections = [
  'sections/rilavere-reviews.liquid',
  'sections/rilavere-concept-video.liquid',
  'sections/rilavere-shop-by.liquid',
  'sections/rilavere-new-arrivals.liquid',
  'sections/rilavere-featured-collections.liquid',
  'sections/rilavere-brand-story.liquid',
  'sections/rilavere-trust-band.liquid',
];

for (const file of v2Sections) {
  test(file + ' exposes valid Shopify schema', () => {
    const source = read(file);
    const match = source.match(/{% schema %}([\s\S]*?){% endschema %}/);
    assert.ok(match, file + ' must contain schema');
    const schema = JSON.parse(match[1]);
    assert.ok(schema.name);
    assert.ok(Array.isArray(schema.presets));
  });
}

test('Selected Pieces uses Dawn collection cards and desktop sliding', () => {
  const template = JSON.parse(read('templates/index.json'));
  const selected = template.sections.selected_pieces;
  const source = read('sections/featured-collection.liquid');

  assert.equal(selected.type, 'featured-collection');
  assert.equal(selected.settings.layout_style, 'rilavere_rail');
  assert.equal(selected.settings.enable_desktop_slider, true);
  assert.equal(selected.settings.swipe_on_mobile, true);
  assert.match(source, /render 'card-product'/);
  assert.match(source, /request\.design_mode/);
});

test('reviews never ship authored placeholder testimonials', () => {
  const source = read('sections/rilavere-reviews.liquid');
  assert.match(source, /request\.design_mode/);
  assert.match(source, /review_count/);
  assert.doesNotMatch(source, /Natalie|Margaret|Beautiful canvases|Fast delivery/);
});

test('Art Finder owns Subject, Mood, and Format without fake counts', () => {
  const source = read('sections/rilavere-art-finder.liquid');
  const script = read('assets/rilavere-art-finder.js');

  assert.match(source, /data-group="subject"/);
  assert.match(source, /data-group="mood"/);
  assert.match(source, /data-group="format"/);
  assert.match(source, /filter\.p\.m\.custom\.subject/);
  assert.match(script, /buildFinderUrl/);
  assert.doesNotMatch(source, /Show\s+\d+|results? count/i);
});

test('concept video requires a Rilavere derivative and reduced-motion controller', () => {
  const source = read('sections/rilavere-concept-video.liquid');
  const script = read('assets/rilavere-concept-video.js');
  const provenance = JSON.parse(read('assets/rilavere-asset-provenance.json'));

  assert.match(source, /section\.settings\.video/);
  assert.match(source, /playsinline/);
  assert.match(script, /prefers-reduced-motion/);
  assert.ok(provenance.assets.some((asset) => asset.filename === 'rilavere-concept-film-v1.mp4'));
});

test('size and colour discovery exposes approved groups', () => {
  const source = read('sections/rilavere-shop-by.liquid');
  const template = JSON.parse(read('templates/index.json'));
  const section = template.sections.rilavere_shop_by;
  const blocks = section.block_order.map((id) => section.blocks[id].settings);

  assert.match(source, /role="tablist"/);
  assert.match(source, /rilavere-tabs\.js/);
  assert.deepEqual(blocks.filter((item) => item.group === 'size').map((item) => item.label), [
    'Small', 'Medium', 'Large', 'Statement',
  ]);
  assert.deepEqual(blocks.filter((item) => item.group === 'colour').map((item) => item.label), [
    'Warm Neutrals', 'Blue & Teal', 'Green', 'Red & Amber', 'Black & White', 'Multicolour',
  ]);
});

test('New Arrivals separates preview images from live product cards', () => {
  const source = read('sections/rilavere-new-arrivals.liquid');
  assert.match(source, /source_mode == 'preview'/);
  assert.match(source, /source_mode == 'collection'/);
  assert.match(source, /render 'card-product'/);
  assert.doesNotMatch(source, /\$\d|USD|Sold out/);
});

test('Featured Collections uses the approved six subjects', () => {
  const template = JSON.parse(read('templates/index.json'));
  const section = template.sections.rilavere_featured_collections;
  const labels = section.block_order.map((id) => section.blocks[id].settings.label);
  assert.deepEqual(labels, [
    'Tree of Life',
    'Nature & Wildlife',
    'Coastal & Ocean',
    'Holiday & Winter',
    'Fantasy & Myth',
    'Western & Americana',
  ]);
});

test('trust band uses only approved Rilavere statements', () => {
  const template = JSON.parse(read('templates/index.json'));
  const section = template.sections.rilavere_trust_band;
  const labels = section.block_order.map((id) => section.blocks[id].settings.label);
  assert.deepEqual(labels, [
    'ORIGINAL RILAVERE PROVENANCE',
    'DIMENSIONAL RELIEF SURFACE',
    'SHAPED BY LIGHT & COLOR',
    'CHECKOUT POWERED BY SHOPIFY',
  ]);
});
```

- [ ] **Step 3: Create the pure Art Finder URL test**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildFinderUrl } from '../assets/rilavere-art-finder.js';

test('buildFinderUrl encodes the three approved filter groups', () => {
  const url = buildFinderUrl(
    '/collections/all',
    {
      subject: 'filter.p.m.custom.subject',
      mood: 'filter.p.m.custom.mood',
      format: 'filter.p.m.custom.format',
    },
    { subject: 'Tree of Life', mood: 'Calm', format: 'Square' },
  );

  assert.equal(
    url,
    '/collections/all?filter.p.m.custom.subject=Tree+of+Life&filter.p.m.custom.mood=Calm&filter.p.m.custom.format=Square',
  );
});

test('buildFinderUrl omits empty selections without inventing results', () => {
  const url = buildFinderUrl(
    '/collections/all',
    { subject: 'filter.p.m.custom.subject', mood: 'filter.p.m.custom.mood', format: 'filter.p.m.custom.format' },
    { subject: 'Coastal & Ocean', mood: '', format: '' },
  );
  assert.equal(url, '/collections/all?filter.p.m.custom.subject=Coastal+%26+Ocean');
});
```

- [ ] **Step 4: Run the red tests**

Run:

```powershell
node --test tests/rilavere-home.contract.test.mjs tests/rilavere-art-finder.test.mjs
```

Expected: FAIL because the v2 sections/assets/order and URL builder do not exist.

- [ ] **Step 5: Commit the contract**

```powershell
git add tests/rilavere-home.contract.test.mjs tests/rilavere-art-finder.test.mjs
git commit -m "test: define Rilavere homepage v2 contract"
```

---

### Task 2: Prepare traceable preview and video assets

**Files:**
- Create: `crystal-relief-theme/assets/rilavere-preview-{buffalo,cardinal,owl,holiday,lighthouse,mermaid}.webp`
- Create: `crystal-relief-theme/assets/rilavere-concept-film-v1.mp4`
- Create: `crystal-relief-theme/assets/rilavere-concept-film-poster.webp`
- Modify: `crystal-relief-theme/assets/rilavere-asset-provenance.json`

- [ ] **Step 1: Convert six Kevin images without touching the PNG sources**

Run from the workspace root:

```powershell
ffmpeg -y -i '产品的一些实拍图片\KEVIN生成浮雕画\exec-0156f7c8-f95d-4923-a4d2-830bed45dc46.png' -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 'crystal-relief-theme\assets\rilavere-preview-buffalo.webp'
ffmpeg -y -i '产品的一些实拍图片\KEVIN生成浮雕画\exec-fde74da7-4944-43d1-b629-df8129a1402b.png' -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 'crystal-relief-theme\assets\rilavere-preview-cardinal.webp'
ffmpeg -y -i '产品的一些实拍图片\KEVIN生成浮雕画\exec-eabf856b-e0d5-42df-8db9-6e098ac12c6f.png' -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 'crystal-relief-theme\assets\rilavere-preview-owl.webp'
ffmpeg -y -i '产品的一些实拍图片\KEVIN生成浮雕画\exec-bbbc5043-a1ea-41df-b6f9-ae9b6b8d12f3.png' -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 'crystal-relief-theme\assets\rilavere-preview-holiday.webp'
ffmpeg -y -i '产品的一些实拍图片\KEVIN生成浮雕画\exec-86cb4278-5a78-460a-9dd6-435f8439ce58.png' -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 'crystal-relief-theme\assets\rilavere-preview-lighthouse.webp'
ffmpeg -y -i '产品的一些实拍图片\KEVIN生成浮雕画\exec-54ced9bc-bc83-45b1-9b49-693854c419b6.png' -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 'crystal-relief-theme\assets\rilavere-preview-mermaid.webp'
```

Expected: six browser-safe WebP derivatives; the first five remain 1254×1254 and the mermaid remains 1024×1536.

- [ ] **Step 2: Create the branded concept-video derivative using ChatCut**

At execution time load `chatcut:chatcut-plugin-basics`, `chatcut:asset-import`, `chatcut:verification`, and `chatcut:export`.

Required edit:

1. Import `概念视频2.mp4` and `crystal-relief-theme/assets/rilavere-primary-logo.svg`.
2. Preserve the 1920×1080, 30 fps visual sequence.
3. Replace the superseded `VITREORA` closing card with a black closing card using the unmodified Rilavere v0.1 primary Logo.
4. Remove the audio track unless a meaningful, approved audio bed exists.
5. Export H.264 MP4 to `crystal-relief-theme/assets/rilavere-concept-film-v1.mp4`, targeting less than 10 MB without visible macro-detail breakup.
6. Export a clean mid-film poster frame to `crystal-relief-theme/assets/rilavere-concept-film-poster.webp` at 1600×900.

Expected: no visible `VITREORA`, `CRYSTAL / RELIEF`, or other superseded brand mark in the derivative.

- [ ] **Step 3: Record exact provenance**

Append entries with these fields to `rilavere-asset-provenance.json`:

```json
{
  "filename": "rilavere-concept-film-v1.mp4",
  "kind": "Branded derivative of approved concept video",
  "origin": "Local concept video 2 with superseded closing identity replaced by Rilavere v0.1 primary Logo",
  "source": "../概念视频2.mp4",
  "conversion": "ChatCut 1920x1080 H.264 export; audio removed; Rilavere closing card",
  "usage_boundary": "Homepage brand atmosphere only; not evidence of product dimensions, materials, inventory, manufacturing process, or included installation."
}
```

Add one entry per Kevin derivative, recording the exact source PNG and this boundary:

```json
"usage_boundary": "Theme Editor preview imagery only until linked to a real Shopify product or collection; no price, inventory, ranking, or availability claim."
```

- [ ] **Step 4: Verify media metadata and forbidden visual identity**

Run:

```powershell
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 'assets\rilavere-concept-film-v1.mp4'
node --test --test-name-pattern "shipping raster assets|concept video" tests/rilavere-home.contract.test.mjs
```

Expected: H.264, 1920×1080, 30 fps; provenance contract passes. Manually inspect opening, midpoint, and final frame.

- [ ] **Step 5: Commit the derived assets**

```powershell
git add assets/rilavere-preview-*.webp assets/rilavere-concept-film-v1.mp4 assets/rilavere-concept-film-poster.webp assets/rilavere-asset-provenance.json
git commit -m "feat: add traceable Rilavere homepage v2 media"
```

---

### Task 3: Add v2 asset boundaries and shared preview imagery

**Files:**
- Create: `crystal-relief-theme/assets/rilavere-commerce.css`
- Create: `crystal-relief-theme/assets/rilavere-discovery-v2.css`
- Create: `crystal-relief-theme/assets/rilavere-story-v2.css`
- Create: `crystal-relief-theme/assets/rilavere-footer.css`
- Create: `crystal-relief-theme/snippets/rilavere-preview-image.liquid`
- Modify: `crystal-relief-theme/layout/theme.liquid`

- [ ] **Step 1: Create the deterministic preview-image snippet**

```liquid
{%- liquid
  assign preview_index = index | default: 1 | modulo: 6
  if preview_index == 0
    assign preview_index = 6
  endif

  case preview_index
    when 1
      assign preview_asset = 'rilavere-preview-buffalo.webp'
      assign preview_width = 1254
      assign preview_height = 1254
    when 2
      assign preview_asset = 'rilavere-preview-cardinal.webp'
      assign preview_width = 1254
      assign preview_height = 1254
    when 3
      assign preview_asset = 'rilavere-preview-owl.webp'
      assign preview_width = 1254
      assign preview_height = 1254
    when 4
      assign preview_asset = 'rilavere-preview-holiday.webp'
      assign preview_width = 1254
      assign preview_height = 1254
    when 5
      assign preview_asset = 'rilavere-preview-lighthouse.webp'
      assign preview_width = 1254
      assign preview_height = 1254
    else
      assign preview_asset = 'rilavere-preview-mermaid.webp'
      assign preview_width = 1024
      assign preview_height = 1536
  endcase
-%}
<img
  class="{{ class }}"
  src="{{ preview_asset | asset_url }}"
  alt="{{ alt | escape }}"
  width="{{ preview_width }}"
  height="{{ preview_height }}"
  loading="lazy"
>
```

- [ ] **Step 2: Create the shared rail foundation in `rilavere-commerce.css`**

```css
.rilavere-rail-shell {
  padding: clamp(7.2rem, 9vw, 12rem) 0;
}

.rilavere-rail-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 3rem;
  margin-bottom: clamp(3.2rem, 5vw, 5.6rem);
}

.rilavere-rail-heading h2 {
  max-width: 78rem;
  margin: 0;
  font-size: clamp(4.8rem, 6vw, 8rem);
  line-height: 1;
}

.rilavere-rail-shell .slider-buttons {
  justify-content: flex-end;
}

.rilavere-editor-note {
  padding: 2.4rem;
  border: 1px dashed var(--rilavere-muted);
  color: var(--rilavere-muted);
}

@media screen and (max-width: 749px) {
  .rilavere-rail-heading {
    display: block;
  }
}
```

- [ ] **Step 3: Create the three remaining focused assets with their page surfaces**

Start each file with only the shared surfaces it owns:

```css
/* rilavere-discovery-v2.css */
.rilavere-finder-v2,
.rilavere-shop-by,
.rilavere-featured-collections {
  padding: clamp(8rem, 11vw, 15rem) 0;
}

/* rilavere-story-v2.css */
.rilavere-concept-video,
.rilavere-brand-story,
.rilavere-trust-band {
  position: relative;
}

/* rilavere-footer.css */
.footer--rilavere .rilavere-header-brand__logo {
  width: min(100%, 19rem);
}
```

Section-specific rules are added in the tasks that create those Sections.

- [ ] **Step 4: Load the assets with the correct scope**

Immediately after the existing homepage stylesheet in `layout/theme.liquid`, add:

```liquid
{%- if request.page_type == 'index' -%}
  {{ 'rilavere-commerce.css' | asset_url | stylesheet_tag }}
  {{ 'rilavere-discovery-v2.css' | asset_url | stylesheet_tag }}
  {{ 'rilavere-story-v2.css' | asset_url | stylesheet_tag }}
  <script type="module" src="{{ 'rilavere-art-finder.js' | asset_url }}"></script>
  <script type="module" src="{{ 'rilavere-tabs.js' | asset_url }}"></script>
  <script type="module" src="{{ 'rilavere-concept-video.js' | asset_url }}"></script>
{%- endif -%}
{{ 'rilavere-footer.css' | asset_url | stylesheet_tag }}
```

Correct the homepage design comment so `STORY` names the v2 order and `FIRST VIEWPORT` no longer says the provenance seal is inside the Hero.

- [ ] **Step 5: Run the asset-boundary contract**

```powershell
node --test --test-name-pattern "homepage uses|preloads|preview" tests/rilavere-home.contract.test.mjs
```

Expected: asset-existence checks pass; section-order checks still fail.

- [ ] **Step 6: Commit the asset boundaries**

```powershell
git add layout/theme.liquid assets/rilavere-commerce.css assets/rilavere-discovery-v2.css assets/rilavere-story-v2.css assets/rilavere-footer.css snippets/rilavere-preview-image.liquid
git commit -m "feat: add Rilavere homepage v2 asset boundaries"
```

---

### Task 4: Convert Featured Collection into Selected Pieces rail mode

**Files:**
- Modify: `crystal-relief-theme/sections/featured-collection.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-commerce.css`
- Test: `crystal-relief-theme/tests/rilavere-home.contract.test.mjs`

- [ ] **Step 1: Add the `rilavere_rail` schema option**

```json
{
  "value": "rilavere_rail",
  "label": "Rilavere product rail"
}
```

- [ ] **Step 2: Add an isolated render guard and modifier class**

In the opening Liquid assignment block:

```liquid
assign render_collection_section = true
if section.settings.layout_style == 'rilavere_rail' and section.settings.collection == blank and request.design_mode == false
  assign render_collection_section = false
endif
```

Wrap the existing output in `{% if render_collection_section %}` and add this modifier beside the editorial modifier:

```liquid
{% if section.settings.layout_style == 'rilavere_rail' %} collection--rilavere-rail rilavere-rail-shell{% endif %}
```

When the collection is blank and `layout_style == 'rilavere_rail'` in design mode, replace Dawn placeholder product cards with:

```liquid
<li class="rilavere-editor-note">
  Select a Shopify collection for Selected Pieces.
</li>
```

- [ ] **Step 3: Style the rail without overriding Dawn card behavior**

```css
.collection--rilavere-rail {
  background: var(--rilavere-canvas);
}

.collection--rilavere-rail .title {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-size: clamp(4.8rem, 6vw, 8rem);
  font-weight: 400;
  line-height: 1;
}

@media screen and (min-width: 990px) {
  .collection--rilavere-rail .slider--desktop .slider__slide {
    width: calc((100% - 7.2rem) / 3.35);
  }
}
```

- [ ] **Step 4: Configure the template section**

Use `selected_pieces` with `type: featured-collection`, title `Selected Pieces`, collection `all`, 8 products, 4 desktop columns, desktop slider on, mobile swipe on, `quick_add: none`, and `layout_style: rilavere_rail`.

- [ ] **Step 5: Run the Selected Pieces contract**

```powershell
node --test --test-name-pattern "Selected Pieces|Dawn commerce" tests/rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit**

```powershell
git add sections/featured-collection.liquid assets/rilavere-commerce.css templates/index.json tests/rilavere-home.contract.test.mjs
git commit -m "feat: add Selected Pieces product rail"
```

---

### Task 5: Add truthful Customer Reviews

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-reviews.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-commerce.css`
- Test: `crystal-relief-theme/tests/rilavere-home.contract.test.mjs`

- [ ] **Step 1: Implement the live-hide/editor-guide boundary**

The Section must count only blocks with both title and body, render public markup only when `review_count > 0`, and otherwise render this only in design mode:

```liquid
{%- if review_count == 0 and request.design_mode -%}
  <section class="rilavere-reviews rilavere-rail-shell">
    <div class="page-width rilavere-editor-note">
      Add a real customer review and its source before enabling this section on the storefront.
    </div>
  </section>
{%- endif -%}
```

For valid blocks, use:

```liquid
<article class="rilavere-review" {{ block.shopify_attributes }}>
  {%- if block.settings.rating > 0 -%}
    <p class="rilavere-review__rating" aria-label="{{ block.settings.rating }} out of 5 stars">
      {{ block.settings.rating }}/5
    </p>
  {%- endif -%}
  <h3>{{ block.settings.title | escape }}</h3>
  <blockquote>{{ block.settings.body | escape }}</blockquote>
  <p>{{ block.settings.reviewer | escape }}{% if block.settings.location != blank %}, {{ block.settings.location | escape }}{% endif %}</p>
  {%- if block.settings.source_label != blank and block.settings.source_url != blank -%}
    <a href="{{ block.settings.source_url }}">{{ block.settings.source_label | escape }}</a>
  {%- endif -%}
</article>
```

Schema: max 8 `review` blocks with `title`, `body`, `reviewer`, `location`, `rating` range 0–5, `source_label`, `source_url`, `product_label`, and `product_url`. The preset contains no authored review blocks.

- [ ] **Step 2: Add a horizontal editorial review treatment**

```css
.rilavere-reviews {
  color: var(--rilavere-ink);
  background: var(--rilavere-surface);
}

.rilavere-reviews__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(28rem, 38rem);
  gap: 1.6rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}

.rilavere-review {
  min-width: 0;
  padding: 3.2rem;
  border: 1px solid var(--rilavere-rule);
  scroll-snap-align: start;
}

.rilavere-review blockquote {
  margin: 2rem 0;
  font-size: 1.8rem;
  line-height: 1.55;
}
```

- [ ] **Step 3: Run the reviews contract**

```powershell
node --test --test-name-pattern "reviews never" tests/rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 4: Commit**

```powershell
git add sections/rilavere-reviews.liquid assets/rilavere-commerce.css tests/rilavere-home.contract.test.mjs
git commit -m "feat: add truthful customer review section"
```

---

### Task 6: Rebuild Art Finder around filterable product data

**Files:**
- Modify: `crystal-relief-theme/sections/rilavere-art-finder.liquid`
- Create: `crystal-relief-theme/assets/rilavere-art-finder.js`
- Modify: `crystal-relief-theme/assets/rilavere-discovery-v2.css`
- Test: `crystal-relief-theme/tests/rilavere-art-finder.test.mjs`

- [ ] **Step 1: Implement the pure URL builder and custom element**

```js
export function buildFinderUrl(baseUrl, filterKeys, selections) {
  const fallbackOrigin = 'https://rilavere.invalid';
  const url = new URL(baseUrl, fallbackOrigin);

  for (const group of ['subject', 'mood', 'format']) {
    const key = filterKeys[group];
    const value = selections[group];
    if (key && value) url.searchParams.set(key, value);
  }

  return url.origin === fallbackOrigin ? `${url.pathname}${url.search}` : url.toString();
}

const FinderElement = globalThis.HTMLElement ?? class {};

class RilavereArtFinder extends FinderElement {
  connectedCallback() {
    if (this.dataset.bound === 'true') return;
    this.dataset.bound = 'true';
    this.selections = { subject: '', mood: '', format: '' };
    this.filterKeys = {
      subject: this.dataset.subjectKey,
      mood: this.dataset.moodKey,
      format: this.dataset.formatKey,
    };
    this.link = this.querySelector('[data-finder-submit]');
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-finder-option]');
      if (!button) return;
      this.select(button);
    });
  }

  select(button) {
    const group = button.dataset.group;
    this.querySelectorAll(`[data-finder-option][data-group="${group}"]`).forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    this.selections[group] = button.dataset.value;
    const complete = Object.values(this.selections).every(Boolean);
    this.link.setAttribute('aria-disabled', String(!complete));
    this.link.tabIndex = complete ? 0 : -1;
    if (complete) {
      this.link.href = buildFinderUrl(this.dataset.baseUrl, this.filterKeys, this.selections);
    } else {
      this.link.removeAttribute('href');
    }
  }
}

if (globalThis.customElements && !globalThis.customElements.get('rilavere-art-finder')) {
  globalThis.customElements.define('rilavere-art-finder', RilavereArtFinder);
}
```

- [ ] **Step 2: Replace mood axes with three semantic steps**

The Section root is:

```liquid
<rilavere-art-finder
  id="RilavereFinder"
  class="rilavere-finder-v2"
  data-base-url="{{ section.settings.results_collection.url | default: routes.all_products_collection_url }}"
  data-subject-key="{{ section.settings.subject_filter_key | escape }}"
  data-mood-key="{{ section.settings.mood_filter_key | escape }}"
  data-format-key="{{ section.settings.format_filter_key | escape }}"
>
```

Render three `<fieldset>` elements with legends `Subject`, `Mood`, and `Format`. Inside each, loop blocks matching `block.settings.group` and render:

```liquid
<button
  type="button"
  class="rilavere-finder-v2__option"
  data-finder-option
  data-group="{{ block.settings.group }}"
  data-value="{{ block.settings.value | escape }}"
  aria-pressed="false"
  {{ block.shopify_attributes }}
>
  {{ block.settings.label | escape }}
</button>
```

The CTA begins without `href`, with `aria-disabled="true"`, `tabindex="-1"`, and `data-finder-submit`.

Schema settings must use these exact default keys:

```json
{
  "subject_filter_key": "filter.p.m.custom.subject",
  "mood_filter_key": "filter.p.m.custom.mood",
  "format_filter_key": "filter.p.m.custom.format"
}
```

Preset blocks use the approved 5 Subject, 6 Mood, and 3 Format values.

- [ ] **Step 3: Style steps as controls, not fake sliders**

```css
.rilavere-finder-v2 {
  color: var(--rilavere-surface);
  background: var(--rilavere-ink);
}

.rilavere-finder-v2__steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: rgba(252, 248, 241, 0.22);
}

.rilavere-finder-v2 fieldset {
  min-width: 0;
  margin: 0;
  padding: 3.2rem;
  border: 0;
  background: var(--rilavere-ink);
}

.rilavere-finder-v2__option {
  min-height: 4.4rem;
  margin: 0.4rem;
  padding: 0.9rem 1.4rem;
  border: 1px solid rgba(252, 248, 241, 0.3);
  color: inherit;
  background: transparent;
}

.rilavere-finder-v2__option[aria-pressed="true"] {
  border-color: var(--rilavere-amber);
  color: var(--rilavere-ink);
  background: var(--rilavere-amber);
}

@media screen and (max-width: 749px) {
  .rilavere-finder-v2__steps {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Run unit and contract tests**

```powershell
node --test tests/rilavere-art-finder.test.mjs
node --test --test-name-pattern "Art Finder owns" tests/rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add sections/rilavere-art-finder.liquid assets/rilavere-art-finder.js assets/rilavere-discovery-v2.css tests/rilavere-art-finder.test.mjs
git commit -m "feat: rebuild Rilavere Art Finder"
```

---

### Task 7: Add the reduced-motion full-width video

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-concept-video.liquid`
- Create: `crystal-relief-theme/assets/rilavere-concept-video.js`
- Modify: `crystal-relief-theme/assets/rilavere-story-v2.css`

- [ ] **Step 1: Create the Section with video, poster, and editor empty state**

Use a `video` setting, `image_picker` poster, text description, optional link label, and optional URL. Public markup renders only if video or poster exists; design mode may render setup guidance.

```liquid
<rilavere-concept-video class="rilavere-concept-video">
  {%- if section.settings.video != blank -%}
    {{
      section.settings.video
      | video_tag:
        autoplay: true,
        loop: true,
        muted: true,
        controls: false,
        playsinline: true,
        preload: 'metadata',
        image_size: '1600x'
    }}
  {%- elsif section.settings.poster != blank -%}
    {{ section.settings.poster | image_url: width: 2400 | image_tag: widths: '750, 1100, 1600, 2000, 2400', sizes: '100vw', loading: 'lazy', alt: section.settings.description }}
  {%- else -%}
    <img src="{{ 'rilavere-concept-film-poster.webp' | asset_url }}" alt="{{ section.settings.description | escape }}" width="1600" height="900" loading="lazy">
  {%- endif -%}
</rilavere-concept-video>
```

- [ ] **Step 2: Implement reduced-motion playback**

```js
class RilavereConceptVideo extends HTMLElement {
  connectedCallback() {
    if (this.dataset.bound === 'true') return;
    this.dataset.bound = 'true';
    this.video = this.querySelector('video');
    if (!this.video) return;
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.sync = () => {
      if (this.motion.matches) {
        this.video.pause();
        this.video.currentTime = 0;
      } else {
        this.video.play().catch(() => {});
      }
    };
    this.motion.addEventListener('change', this.sync);
    this.sync();
  }
}

if (!customElements.get('rilavere-concept-video')) {
  customElements.define('rilavere-concept-video', RilavereConceptVideo);
}
```

- [ ] **Step 3: Add the full-bleed treatment**

```css
.rilavere-concept-video {
  display: block;
  min-height: min(72vw, 92rem);
  overflow: hidden;
  background: #090807;
}

.rilavere-concept-video video,
.rilavere-concept-video img {
  display: block;
  width: 100%;
  min-height: inherit;
  object-fit: cover;
}

@media screen and (max-width: 749px) {
  .rilavere-concept-video {
    min-height: 62rem;
  }
}
```

- [ ] **Step 4: Run the video contract and Theme Check**

```powershell
node --test --test-name-pattern "concept video" tests/rilavere-home.contract.test.mjs
shopify theme check --path .
```

Expected: contract passes; no new Rilavere warning/error.

- [ ] **Step 5: Commit**

```powershell
git add sections/rilavere-concept-video.liquid assets/rilavere-concept-video.js assets/rilavere-story-v2.css
git commit -m "feat: add Rilavere concept film section"
```

---

### Task 8: Build Shop by Size × Art by Colour

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-shop-by.liquid`
- Create: `crystal-relief-theme/assets/rilavere-tabs.js`
- Modify: `crystal-relief-theme/assets/rilavere-discovery-v2.css`

- [ ] **Step 1: Implement accessible tabs**

```js
class RilavereTabs extends HTMLElement {
  connectedCallback() {
    if (this.dataset.bound === 'true') return;
    this.dataset.bound = 'true';
    this.tabs = [...this.querySelectorAll('[role="tab"]')];
    this.panels = [...this.querySelectorAll('[role="tabpanel"]')];
    this.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) this.activate(tab);
    });
    this.addEventListener('keydown', (event) => {
      const current = this.tabs.indexOf(event.target);
      if (current < 0 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const offset = event.key === 'ArrowRight' ? 1 : -1;
      const next = this.tabs[(current + offset + this.tabs.length) % this.tabs.length];
      this.activate(next);
      next.focus();
    });
  }

  activate(activeTab) {
    this.tabs.forEach((tab) => {
      const active = tab === activeTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    this.panels.forEach((panel) => {
      panel.hidden = panel.id !== activeTab.getAttribute('aria-controls');
    });
  }
}

if (!customElements.get('rilavere-tabs')) customElements.define('rilavere-tabs', RilavereTabs);
```

- [ ] **Step 2: Create one tablist and two Dawn-compatible rails**

The tab buttons use `role="tab"`, `aria-selected`, `aria-controls`, and roving `tabindex`. Each panel uses `role="tabpanel"`, and its cards loop only blocks whose `group` matches `size` or `colour`.

Card media order:

```liquid
{%- if block.settings.image != blank -%}
  {{ block.settings.image | image_url: width: 1400 | image_tag: widths: '400, 600, 900, 1200, 1400', sizes: '(min-width: 990px) 31vw, 82vw', loading: 'lazy', alt: block.settings.label }}
{%- else -%}
  {% render 'rilavere-preview-image', index: forloop.index, class: 'rilavere-shop-by__image', alt: block.settings.label %}
{%- endif -%}
```

Schema: max 16 `destination` blocks with `group` select (`size`, `colour`), `label`, `descriptor`, `image`, and `link`.

- [ ] **Step 3: Add the horizontal visual language**

```css
.rilavere-shop-by {
  color: var(--rilavere-ink);
  background: var(--rilavere-canvas);
}

.rilavere-shop-by__tabs {
  display: flex;
  gap: 0;
  margin-bottom: 4rem;
  border-bottom: 1px solid var(--rilavere-rule);
}

.rilavere-shop-by__tab {
  min-height: 4.8rem;
  padding: 0 2.4rem;
  border: 0;
  border-bottom: 2px solid transparent;
  color: var(--rilavere-muted);
  background: transparent;
}

.rilavere-shop-by__tab[aria-selected="true"] {
  border-color: var(--rilavere-amber);
  color: var(--rilavere-ink);
}

.rilavere-shop-by__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(28rem, 31vw);
  gap: 1.6rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.rilavere-shop-by__card {
  scroll-snap-align: start;
}

.rilavere-shop-by__image {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
```

- [ ] **Step 4: Configure the 4 approved size and 6 approved colour blocks in `index.json`**

Every initial URL is left blank until a real collection/filter/page exists. The Section may render the preview card in design mode, but a public card renders only when its URL is valid.

- [ ] **Step 5: Run contract and keyboard checks**

```powershell
node --test --test-name-pattern "size and colour" tests/rilavere-home.contract.test.mjs
```

Then use keyboard only to switch tabs with Left/Right and traverse card links.

- [ ] **Step 6: Commit**

```powershell
git add sections/rilavere-shop-by.liquid assets/rilavere-tabs.js assets/rilavere-discovery-v2.css templates/index.json
git commit -m "feat: add size and colour discovery"
```

---

### Task 9: Add preview-or-collection New Arrivals

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-new-arrivals.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-commerce.css`

- [ ] **Step 1: Add two explicit source modes**

Schema settings:

```json
{
  "type": "select",
  "id": "source_mode",
  "label": "Source",
  "default": "preview",
  "options": [
    { "value": "preview", "label": "Preview images" },
    { "value": "collection", "label": "Shopify collection" }
  ]
}
```

Also add `collection`, `products_to_show` (2–12), heading, text, and colour-scheme settings. Add max 8 `preview` blocks with label, image, and optional link.

- [ ] **Step 2: Render preview cards without commerce data**

```liquid
{%- if section.settings.source_mode == 'preview' -%}
  {%- for block in section.blocks -%}
    <li class="rilavere-new-arrivals__item" {{ block.shopify_attributes }}>
      {%- if block.settings.link != blank -%}<a href="{{ block.settings.link }}">{%- endif -%}
      {%- if block.settings.image != blank -%}
        {{ block.settings.image | image_url: width: 1400 | image_tag: widths: '400, 600, 900, 1200, 1400', sizes: '(min-width: 990px) 28vw, 82vw', loading: 'lazy', alt: block.settings.label }}
      {%- else -%}
        {% render 'rilavere-preview-image', index: forloop.index, class: 'rilavere-new-arrivals__image', alt: block.settings.label %}
      {%- endif -%}
      <h3>{{ block.settings.label | default: 'Preview artwork' | escape }}</h3>
      {%- if block.settings.link != blank -%}</a>{%- endif -%}
    </li>
  {%- endfor -%}
{%- endif -%}
```

Do not render price, availability, rating, product badge, add-to-cart, or product schema in preview mode.

- [ ] **Step 3: Render real Dawn cards in collection mode**

Loop `section.settings.collection.products` and call:

```liquid
{% render 'card-product',
  card_product: product,
  media_aspect_ratio: 'adapt',
  image_shape: 'default',
  lazy_load: true,
  show_secondary_image: true,
  show_vendor: false,
  show_rating: false,
  quick_add: 'none',
  section_id: section.id,
  product_view_context: 'collection'
%}
```

If collection mode has no selected collection: editor guidance in design mode, no public output.

- [ ] **Step 4: Style both modes as one rail**

```css
.rilavere-new-arrivals {
  background: var(--rilavere-surface);
}

.rilavere-new-arrivals__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(27rem, 29vw);
  gap: 2rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.rilavere-new-arrivals__item {
  scroll-snap-align: start;
}

.rilavere-new-arrivals__image {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
```

- [ ] **Step 5: Run source-mode contracts**

```powershell
node --test --test-name-pattern "New Arrivals" tests/rilavere-home.contract.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit**

```powershell
git add sections/rilavere-new-arrivals.liquid assets/rilavere-commerce.css
git commit -m "feat: add configurable New Arrivals rail"
```

---

### Task 10: Add six Featured Collections

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-featured-collections.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-discovery-v2.css`

- [ ] **Step 1: Create valid-link collection blocks**

Schema: max 6 `collection` blocks with `label`, `image`, `link`, and optional descriptor. Public markup renders only blocks with nonblank `link`; design mode may show an editor note for missing links.

```liquid
<a class="rilavere-featured-collections__item" href="{{ block.settings.link }}" {{ block.shopify_attributes }}>
  {%- if block.settings.image != blank -%}
    {{ block.settings.image | image_url: width: 1600 | image_tag: widths: '500, 750, 1000, 1300, 1600', sizes: '(min-width: 990px) 33vw, 82vw', loading: 'lazy', alt: block.settings.label }}
  {%- else -%}
    {% render 'rilavere-preview-image', index: forloop.index, class: 'rilavere-featured-collections__image', alt: block.settings.label %}
  {%- endif -%}
  <span>{{ block.settings.label | escape }}</span>
</a>
```

- [ ] **Step 2: Add a varied desktop grid and mobile rail**

```css
.rilavere-featured-collections {
  color: var(--rilavere-surface);
  background: var(--rilavere-ink);
}

.rilavere-featured-collections__grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr 1fr;
  gap: 1.6rem;
}

.rilavere-featured-collections__item:nth-child(1),
.rilavere-featured-collections__item:nth-child(6) {
  grid-row: span 2;
}

.rilavere-featured-collections__image {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 30rem;
  object-fit: cover;
}

@media screen and (max-width: 749px) {
  .rilavere-featured-collections__grid {
    grid-auto-flow: column;
    grid-auto-columns: 82vw;
    grid-template-columns: none;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
  }

  .rilavere-featured-collections__item {
    grid-row: auto;
    scroll-snap-align: start;
  }
}
```

- [ ] **Step 3: Configure the approved six labels**

Use the exact order in the design spec. Leave public URLs blank until real collection/page destinations exist; the Shopify CLI gate must not accept dead or misleading links.

- [ ] **Step 4: Run contracts and commit**

```powershell
node --test --test-name-pattern "Featured Collections" tests/rilavere-home.contract.test.mjs
git add sections/rilavere-featured-collections.liquid assets/rilavere-discovery-v2.css templates/index.json
git commit -m "feat: add Rilavere featured collections"
```

---

### Task 11: Add Brand Story and trust close

**Files:**
- Create: `crystal-relief-theme/sections/rilavere-brand-story.liquid`
- Create: `crystal-relief-theme/sections/rilavere-trust-band.liquid`
- Modify: `crystal-relief-theme/assets/rilavere-story-v2.css`
- Modify: `crystal-relief-theme/templates/index.json`

- [ ] **Step 1: Create the long-form Brand Story Section**

Settings: image, show ORIGINAL seal, heading, rich text, link label, link, and colour scheme. Use selected image when present; otherwise use the existing real-detail derivative `rilavere-relief-detail.webp`.

```liquid
<section class="rilavere-brand-story color-{{ section.settings.color_scheme }}">
  <div class="page-width rilavere-brand-story__grid">
    <div class="rilavere-brand-story__media">
      {%- if section.settings.image != blank -%}
        {{ section.settings.image | image_url: width: 1800 | image_tag: widths: '600, 900, 1200, 1500, 1800', sizes: '(min-width: 990px) 55vw, 100vw', loading: 'lazy', alt: section.settings.heading }}
      {%- else -%}
        <img src="{{ 'rilavere-relief-detail.webp' | asset_url }}" alt="Close view of raised colourful Rilavere artwork details" width="1600" height="1600" loading="lazy">
      {%- endif -%}
    </div>
    <div class="rilavere-brand-story__copy">
      {%- if section.settings.show_seal -%}<img src="{{ 'rilavere-original-seal.svg' | asset_url }}" alt="Rilavere ORIGINAL provenance seal" width="1000" height="360" loading="lazy">{%- endif -%}
      <h2>{{ section.settings.heading }}</h2>
      <div class="rte">{{ section.settings.text }}</div>
      {%- if section.settings.link_label != blank and section.settings.link != blank -%}<a href="{{ section.settings.link }}">{{ section.settings.link_label | escape }}</a>{%- endif -%}
    </div>
  </div>
</section>
```

- [ ] **Step 2: Create the text-led trust band**

Schema max 4 `statement` blocks, each with label and optional supporting text. Render a semantic list with no icons and no empty certification/media placeholders.

```liquid
<ul class="rilavere-trust-band__list" role="list">
  {%- for block in section.blocks -%}
    <li {{ block.shopify_attributes }}>
      <strong>{{ block.settings.label | escape }}</strong>
      {%- if block.settings.text != blank -%}<span>{{ block.settings.text | escape }}</span>{%- endif -%}
    </li>
  {%- endfor -%}
</ul>
```

- [ ] **Step 3: Add non-repetitive closing layouts**

```css
.rilavere-brand-story {
  padding: clamp(8rem, 12vw, 16rem) 0;
  background: var(--rilavere-surface);
}

.rilavere-brand-story__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(28rem, 0.75fr);
  gap: clamp(4rem, 8vw, 12rem);
  align-items: center;
}

.rilavere-brand-story__media img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.rilavere-trust-band {
  border-block: 1px solid var(--rilavere-rule);
  background: var(--rilavere-canvas);
}

.rilavere-trust-band__list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0;
  padding: 3.2rem 0;
  list-style: none;
}

@media screen and (max-width: 749px) {
  .rilavere-brand-story__grid,
  .rilavere-trust-band__list {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Keep the Dawn Newsletter and configure the approved close**

Keep one built-in `newsletter` Section before Brand Story. Do not enable the Footer newsletter. Use Theme Editor-controlled heading/body and no discount or giveaway claim.

- [ ] **Step 5: Run truth and trust contracts, then commit**

```powershell
node --test --test-name-pattern "trust band|unsupported origin|newsletter" tests/rilavere-home.contract.test.mjs
git add sections/rilavere-brand-story.liquid sections/rilavere-trust-band.liquid assets/rilavere-story-v2.css templates/index.json
git commit -m "feat: add Rilavere brand and trust close"
```

---

### Task 12: Configure the global multi-column Footer

**Files:**
- Modify: `crystal-relief-theme/sections/footer.liquid`
- Modify: `crystal-relief-theme/sections/footer-group.json`
- Modify: `crystal-relief-theme/assets/rilavere-footer.css`

- [ ] **Step 1: Add an opt-in Rilavere brand-information block**

Add these block settings to `brand_information`:

```json
{
  "type": "checkbox",
  "id": "use_rilavere_identity",
  "default": false,
  "label": "Use Rilavere v0.1 identity"
},
{
  "type": "richtext",
  "id": "rilavere_description",
  "default": "<p>Dimensional relief art shaped by colour, light, and an expressive raised surface.</p>",
  "label": "Rilavere description"
}
```

When enabled, render the approved primary Logo and description instead of `settings.brand_image/headline/description`:

```liquid
{%- if block.settings.use_rilavere_identity -%}
  {% render 'rilavere-header-brand', primary_logo: 'rilavere-primary-logo.svg', primary_mark: 'rilavere-primary-mark.svg' %}
  <div class="rte">{{ block.settings.rilavere_description }}</div>
{%- endif -%}
```

Move the current Dawn brand image/headline/description markup at `sections/footer.liquid:79`–`129` into the `else` branch without changing its conditions or `image_tag` arguments. This preserves the stock Footer whenever `use_rilavere_identity` is false.

Add a block-type modifier to the wrapper:

```liquid
class="footer-block footer-block--{{ block.type | handle }} grid__item"
```

- [ ] **Step 2: Prevent empty certification image placeholders from shipping**

In the Footer image block, replace the unconditional placeholder branch with:

```liquid
{%- elsif request.design_mode -%}
  <div class="rilavere-editor-note">Add a verified certification mark or remove this block.</div>
{%- endif -%}
```

- [ ] **Step 3: Configure Footer blocks and native capabilities**

`footer-group.json` must contain:

- brand-information block with `use_rilavere_identity: true` and social enabled;
- link-list blocks headed `Shop`, `About`, and `Help` using the temporary `footer` menu handle until Peter assigns distinct menus;
- Footer newsletter disabled;
- social enabled;
- country/language enabled;
- payment icons enabled;
- policy links enabled;
- no default certification image block.

- [ ] **Step 4: Apply the reference hierarchy without replacing Dawn**

```css
.footer--rilavere .footer__blocks-wrapper {
  grid-template-columns: minmax(24rem, 1.6fr) repeat(3, minmax(14rem, 1fr));
  gap: clamp(3.2rem, 5vw, 7rem);
}

.footer--rilavere .footer-block--brand-information {
  max-width: 38rem;
}

.footer--rilavere .footer-block__heading {
  font-family: "Rilavere Marcellus", var(--font-heading-family);
  font-weight: 400;
}

@media screen and (max-width: 749px) {
  .footer--rilavere .footer__blocks-wrapper {
    grid-template-columns: 1fr;
  }
}
```

Before the Footer root, compute the opt-in state and use it in the class:

```liquid
{%- liquid
  assign has_rilavere_footer_brand = false
  for block in section.blocks
    if block.type == 'brand_information' and block.settings.use_rilavere_identity
      assign has_rilavere_footer_brand = true
    endif
  endfor
-%}
<footer class="footer{% if has_rilavere_footer_brand %} footer--rilavere{% endif %} color-{{ section.settings.color_scheme }} gradient section-{{ section.id }}-padding">
```

- [ ] **Step 5: Verify Dawn Footer capabilities**

Run:

```powershell
node --test --test-name-pattern "footer|Dawn commerce" tests/rilavere-home.contract.test.mjs
shopify theme check --path .
```

Expected: payment, policies, localization, social, app blocks, and menus remain present; no new Rilavere errors.

- [ ] **Step 6: Commit**

```powershell
git add sections/footer.liquid sections/footer-group.json assets/rilavere-footer.css
git commit -m "feat: configure Rilavere multi-column footer"
```

---

### Task 13: Compose the v2 template and truthful local fixture

**Files:**
- Modify: `crystal-relief-theme/templates/index.json`
- Modify: `crystal-relief-theme/tests/fixtures/rilavere-home-preview.html`
- Create: `docs/2026-08-25-rilavere-homepage-v2-theme-editor-handoff.md`

- [ ] **Step 1: Set the exact Section order**

```json
[
  "rilavere_hero",
  "rilavere_brand_origin",
  "selected_pieces",
  "rilavere_reviews",
  "rilavere_art_finder",
  "rilavere_concept_video",
  "rilavere_shop_by",
  "rilavere_new_arrivals",
  "rilavere_featured_collections",
  "newsletter",
  "rilavere_brand_story",
  "rilavere_trust_band"
]
```

- [ ] **Step 2: Configure truthful defaults**

- `selected_pieces`: collection `all`, 8 products, Rilavere rail mode.
- `rilavere_reviews`: no blocks; live output hidden.
- `rilavere_art_finder`: approved 14 options and default filter keys.
- `rilavere_concept_video`: no Shopify video reference in JSON; editor selects the uploaded optimized derivative, while the Section displays `rilavere-concept-film-poster.webp` as its public fallback.
- `rilavere_shop_by`: 10 approved blocks with blank public links.
- `rilavere_new_arrivals`: preview mode with six neutral labels `Preview artwork 1` through `Preview artwork 6`; no prices.
- `rilavere_featured_collections`: six approved labels with blank public links.
- `newsletter`: existing Dawn form and approved neutral copy.
- `rilavere_brand_story`: observable light/colour/surface copy, no history claim.
- `rilavere_trust_band`: four approved statements.

- [ ] **Step 3: Make the local fixture no richer than the theme defaults**

Update the fixture in the same order. It must:

- show the selected-product area only with clearly labelled fixture product data;
- show an editor-only Reviews instruction rather than fake reviews;
- show all 14 Art Finder options and a disabled CTA until all three groups are selected;
- use the poster for reduced-motion evidence;
- render blank-link Size/Colour and Featured Collection cards as editor preview, not clickable live cards;
- render New Arrivals preview labels without prices;
- retain one homepage H1 and visible focus diagnostics.

- [ ] **Step 4: Write the manual handoff as a checklist**

Create the document with these headings and checkboxes exactly:

```markdown
## Theme Editor actions

- [ ] Selected Pieces — choose the collection, product count, title, and View All destination.
- [ ] Customer Reviews — add only sourced reviews; leave empty to keep the live section hidden.
- [ ] Art Finder — confirm heading, introduction, CTA label, results collection, and three filter keys.
- [ ] Concept Video — select the optimized Rilavere MP4 and poster; verify reduced-motion behavior.
- [ ] Shop by Size — add real images, links, optional descriptors, and only verified size ranges.
- [ ] Art by Colour — add real images, links, and optional descriptors.
- [ ] New Arrivals — choose Preview Images or Shopify Collection and replace/approve Kevin preview imagery.
- [ ] Featured Collections — provide a valid image and URL for all six approved collections.
- [ ] Newsletter — confirm heading and body without an unsupported discount or giveaway.
- [ ] Brand Story — add image, copy, link, and decide whether the independent ORIGINAL seal appears.
- [ ] Trust Band — review the four approved statements; keep verified-logo mode unavailable until assets exist.
- [ ] Footer — assign Shop, About, and Help menus.
- [ ] Footer — add verified social URLs and certification images only when documentation exists.

## Shopify Admin actions outside Theme Editor

- [ ] Create and populate Selected Pieces and New Arrivals collections.
- [ ] Create collection/page destinations for all six Featured Collections.
- [ ] Create `custom.subject`, `custom.mood`, and `custom.format` product metafield definitions.
- [ ] Populate the three metafields on every relevant product.
- [ ] Enable the three metafields in Shopify Search & Discovery filters.
- [ ] Maintain real product images, prices, variants, inventory, availability, and URLs.
- [ ] Configure Navigation, Markets, enabled payment providers, policies, and language/country data.
- [ ] Establish recorded sources for future reviews, media logos, clients, and certifications.
```

After the checklists, state explicitly that Reviews remain hidden, blank Size/Colour and Featured Collection links remain non-public, and the Art Finder remains incomplete until the Admin checklist is complete.

- [ ] **Step 5: Run the complete contract**

```powershell
node --test tests/rilavere-home.contract.test.mjs tests/rilavere-art-finder.test.mjs
```

Expected: all tests PASS.

- [ ] **Step 6: Commit**

```powershell
git add templates/index.json tests/fixtures/rilavere-home-preview.html tests/rilavere-home.contract.test.mjs
git commit -m "feat: compose Rilavere homepage v2"
```

The handoff document lives in the workspace-level `docs/` directory, whose parent is not a Git repository; verify it exists but do not attempt to add it from the theme repository.

---

### Task 14: Perform bounded finish review and final verification

**Files:**
- Modify only if defects are found: v2 Sections/assets/tests
- Modify after finish verdict: `DESIGN.md`, `.impeccable/design.json`

- [ ] **Step 1: Run the full automated gate**

```powershell
node --test tests/rilavere-home.contract.test.mjs tests/rilavere-art-finder.test.mjs
shopify theme check --path .
git diff --check
git status --short
git -C ..\shopify-dawn-original status --short
```

Expected:

- all Node tests pass;
- Theme Check introduces no custom Rilavere warnings/errors beyond the recorded Dawn baseline;
- no whitespace errors;
- only approved theme, test, asset, design, and handoff files appear;
- `shopify-dawn-original` remains clean.

- [ ] **Step 2: Capture one bounded visual review round**

Use Shopify CLI or the truthful local fixture at:

- 1440px desktop;
- 1024px intermediate;
- 749px breakpoint;
- 390px mobile;
- 375px mobile.

Inspect the full page once at desktop and mobile together. Fix all P0/P1 defects in one batch; permit only one confirmation capture.

- [ ] **Step 3: Verify the full keyboard and motion path**

Keyboard order:

```text
Header → Hero CTAs → Selected Pieces → Reviews links when present
→ Finder options and CTA → Size/Colour tabs and cards
→ New Arrivals → Featured Collections → Newsletter
→ Brand Story → Footer menus/social/localization
```

Verify disabled rail buttons, no keyboard traps, visible focus, focused content not covered by the fixed Header, and reduced-motion poster behavior.

- [ ] **Step 4: Verify Theme Editor lifecycle**

Reload each custom Section in design mode and confirm:

- event listeners do not duplicate;
- empty guidance appears only in design mode;
- public-empty Sections hide;
- collection mode switches immediately to live Dawn product data;
- manual block ordering remains stable.

- [ ] **Step 5: Request independent code and finish review**

Review against:

- the approved design spec;
- all 14 user decisions;
- Dawn preservation;
- truth/claim boundaries;
- responsive and accessibility requirements;
- actual default/empty Shopify states.

Fix all Critical/Important or P0/P1 issues before proceeding.

- [ ] **Step 6: Update Impeccable design documentation after the finish verdict**

Document:

- v2 conversion-first order;
- three distinct rail roles;
- three-field Art Finder;
- full-width Rilavere film;
- Size × Colour tabs;
- six Featured Collections;
- truthful review empty state;
- Footer data ownership.

Validate `DESIGN.md` front matter and `.impeccable/design.json` JSON.

- [ ] **Step 7: Commit the verified finish**

```powershell
git add assets sections snippets templates tests layout/theme.liquid
git commit -m "fix: verify and document Rilavere homepage v2"
```

`DESIGN.md` and `.impeccable/design.json` are workspace-level design artifacts outside the theme Git repository. Validate them separately and report their paths; do not pass them to `git add` from `crystal-relief-theme`.

- [ ] **Step 8: Stop before Shopify upload**

Report:

- test count and failures;
- Theme Check baseline/new findings;
- visual sizes checked;
- exact Theme Editor actions still required;
- exact Shopify Admin actions still required;
- video derivative size and provenance;
- confirmation that no upload, push, or publish occurred.

Peter then runs the Shopify CLI visual preview and approves the homepage before any other page is implemented.

