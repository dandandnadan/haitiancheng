# Rilavere Editorial Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build complete, editable About, Contact, and policy-page templates that extend the Rilavere v0.1 visual system without inventing company history, service promises, or legal terms.

**Architecture:** Add three focused editorial sections—page hero, page content, and story chapter—then compose alternate JSON templates from them and Dawn's native contact form. Append route-scoped styling to the shared `rilavere-pages.css`; keep page copy and imagery replaceable through Shopify Pages and Theme Editor.

**Tech Stack:** Shopify Liquid, JSON templates, CSS, Node `node:test`, Shopify Theme Check.

---

## File Map

- Create `tests/rilavere-editorial-pages.contract.test.mjs`: safe-content and template composition contracts.
- Create `sections/rilavere-page-hero.liquid`: compact editable introduction for alternate page templates.
- Create `sections/rilavere-page-content.liquid`: readable Shopify page body with editor-only empty guidance.
- Create `sections/rilavere-story-chapter.liquid`: reusable image/copy chapter with optional independent provenance seal.
- Create `templates/page.about.json`: About / relief / provenance narrative.
- Modify `templates/page.contact.json`: Rilavere hero plus native page content and contact form.
- Create `templates/page.policy.json`: shared Shipping, Returns, Privacy, and Terms structure.
- Modify `assets/rilavere-pages.css`: editorial layout, form, and long-form reading rules.

### Task 1: Create the reusable editorial sections

**Files:**
- Create: `tests/rilavere-editorial-pages.contract.test.mjs`
- Create: `sections/rilavere-page-hero.liquid`
- Create: `sections/rilavere-page-content.liquid`
- Create: `sections/rilavere-story-chapter.liquid`

- [ ] **Step 1: Write failing editorial section tests**

Create `tests/rilavere-editorial-pages.contract.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('editorial sections are Theme Editor controlled and page content stays Shopify-owned', () => {
  const hero = read('sections/rilavere-page-hero.liquid');
  const content = read('sections/rilavere-page-content.liquid');
  const chapter = read('sections/rilavere-story-chapter.liquid');

  assert.match(hero, /image_picker/);
  assert.match(hero, /page\.title/);
  assert.match(content, /page\.content/);
  assert.match(content, /request\.design_mode/);
  assert.match(chapter, /image_picker/);
  assert.match(chapter, /rilavere-original-seal\.svg/);
});

test('editorial defaults avoid unsupported history, policy, and provenance claims', () => {
  const source = [
    read('sections/rilavere-page-hero.liquid'),
    read('sections/rilavere-page-content.liquid'),
    read('sections/rilavere-story-chapter.liquid'),
  ].join('\n');

  assert.doesNotMatch(source, /WORLD['’]S FIRST|THE ORIGINAL|invented by|\bFIRST\b|\b1ST\b|EST\.|five[- ]day|money[- ]back|free returns/i);
});
```

- [ ] **Step 2: Run the tests and verify missing-file failure**

Run:

```powershell
node --test tests/rilavere-editorial-pages.contract.test.mjs
```

Expected: FAIL because the three sections do not exist.

- [ ] **Step 3: Create the compact page hero**

Create `sections/rilavere-page-hero.liquid`:

```liquid
{%- assign hero_title = section.settings.heading | default: page.title -%}
<section class="rilavere-page-hero color-{{ section.settings.color_scheme }}{% if section.settings.image != blank %} rilavere-page-hero--with-image{% endif %}">
  <div class="page-width rilavere-page-hero__grid">
    <div class="rilavere-page-hero__copy">
      {%- if section.settings.eyebrow != blank -%}<p class="rilavere-page-hero__eyebrow">{{ section.settings.eyebrow | escape }}</p>{%- endif -%}
      <h1>{{ hero_title | escape }}</h1>
      {%- if section.settings.text != blank -%}<div class="rte">{{ section.settings.text }}</div>{%- endif -%}
    </div>
    {%- if section.settings.image != blank -%}
      <div class="rilavere-page-hero__media">
        {{ section.settings.image | image_url: width: 1800 | image_tag: loading: 'eager', fetchpriority: 'high', widths: '550, 750, 1000, 1400, 1800', sizes: '(min-width: 990px) 48vw, 100vw', alt: section.settings.image.alt | default: hero_title }}
      </div>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Rilavere page hero",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "text", "id": "eyebrow", "label": "Eyebrow" },
    { "type": "inline_richtext", "id": "heading", "label": "Heading", "info": "Leave blank to use the Shopify page title." },
    { "type": "richtext", "id": "text", "label": "Text" },
    { "type": "image_picker", "id": "image", "label": "Image" },
    { "type": "color_scheme", "id": "color_scheme", "default": "scheme-1", "label": "Color scheme" }
  ],
  "presets": [{ "name": "Rilavere page hero" }]
}
{% endschema %}
```

- [ ] **Step 4: Create the Shopify page-content section**

Create `sections/rilavere-page-content.liquid`:

```liquid
{%- if page.content != blank or request.design_mode -%}
  <section class="rilavere-page-content color-{{ section.settings.color_scheme }}">
    <div class="page-width rilavere-page-content__inner rte">
      {%- if page.content != blank -%}
        {{ page.content }}
      {%- else -%}
        <p class="rilavere-editor-note">Add approved content to this Shopify Page before public launch.</p>
      {%- endif -%}
    </div>
  </section>
{%- endif -%}

{% schema %}
{
  "name": "Rilavere page content",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "color_scheme", "id": "color_scheme", "default": "scheme-1", "label": "Color scheme" }
  ],
  "presets": [{ "name": "Rilavere page content" }]
}
{% endschema %}
```

- [ ] **Step 5: Create the reusable story chapter**

Create `sections/rilavere-story-chapter.liquid`:

```liquid
<section class="rilavere-story-chapter color-{{ section.settings.color_scheme }}">
  <div class="page-width rilavere-story-chapter__grid rilavere-story-chapter__grid--{{ section.settings.image_position }}{% if section.settings.image == blank %} rilavere-story-chapter__grid--text-only{% endif %}">
    {%- if section.settings.image != blank -%}
      <div class="rilavere-story-chapter__media">
        {{ section.settings.image | image_url: width: 1800 | image_tag: loading: 'lazy', widths: '550, 750, 1000, 1400, 1800', sizes: '(min-width: 990px) 52vw, 100vw', alt: section.settings.image.alt | default: section.settings.heading }}
      </div>
    {%- endif -%}
    <div class="rilavere-story-chapter__copy">
      {%- if section.settings.show_seal -%}
        <img class="rilavere-story-chapter__seal" src="{{ 'rilavere-original-seal.svg' | asset_url }}" alt="Rilavere ORIGINAL provenance seal" width="1000" height="360" loading="lazy">
      {%- endif -%}
      {%- if section.settings.eyebrow != blank -%}<p class="rilavere-story-chapter__eyebrow">{{ section.settings.eyebrow | escape }}</p>{%- endif -%}
      <h2>{{ section.settings.heading | escape }}</h2>
      <div class="rte">{{ section.settings.text }}</div>
      {%- if section.settings.link != blank and section.settings.link_label != blank -%}
        <a class="button rilavere-button rilavere-button--amber" href="{{ section.settings.link }}">{{ section.settings.link_label | escape }}</a>
      {%- endif -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Rilavere story chapter",
  "tag": "section",
  "class": "section",
  "settings": [
    { "type": "image_picker", "id": "image", "label": "Image" },
    { "type": "select", "id": "image_position", "default": "left", "label": "Image position", "options": [{ "value": "left", "label": "Left" }, { "value": "right", "label": "Right" }] },
    { "type": "checkbox", "id": "show_seal", "default": false, "label": "Show ORIGINAL provenance seal" },
    { "type": "text", "id": "eyebrow", "label": "Eyebrow" },
    { "type": "inline_richtext", "id": "heading", "default": "Art changes as the light moves.", "label": "Heading" },
    { "type": "richtext", "id": "text", "default": "<p>Raised detail, colour, and reflected light meet on one changing surface.</p>", "label": "Text" },
    { "type": "text", "id": "link_label", "label": "Link label" },
    { "type": "url", "id": "link", "label": "Link" },
    { "type": "color_scheme", "id": "color_scheme", "default": "scheme-1", "label": "Color scheme" }
  ],
  "presets": [{ "name": "Rilavere story chapter" }]
}
{% endschema %}
```

- [ ] **Step 6: Run the editorial tests and commit the primitives**

Run:

```powershell
node --test tests/rilavere-editorial-pages.contract.test.mjs
```

Expected: PASS.

Commit:

```powershell
git add tests/rilavere-editorial-pages.contract.test.mjs sections/rilavere-page-hero.liquid sections/rilavere-page-content.liquid sections/rilavere-story-chapter.liquid
git commit -m "feat: add Rilavere editorial page sections"
```

### Task 2: Compose the About page

**Files:**
- Modify: `tests/rilavere-editorial-pages.contract.test.mjs`
- Create: `templates/page.about.json`
- Modify: `assets/rilavere-pages.css`

- [ ] **Step 1: Add a failing About template test**

Append:

```js
test('About template has one hero, observable relief chapters, and one provenance seal', () => {
  const template = JSON.parse(read('templates/page.about.json'));
  const sections = Object.values(template.sections);
  const types = sections.map((section) => section.type);
  const sealedChapters = sections.filter((section) => section.type === 'rilavere-story-chapter' && section.settings.show_seal);

  assert.equal(types[0], 'rilavere-page-hero');
  assert.ok(types.filter((type) => type === 'rilavere-story-chapter').length >= 3);
  assert.equal(sealedChapters.length, 1);
});
```

- [ ] **Step 2: Run the test and verify the template is missing**

Run:

```powershell
node --test tests/rilavere-editorial-pages.contract.test.mjs
```

Expected: FAIL because `page.about.json` does not exist.

- [ ] **Step 3: Create the About template**

Create `templates/page.about.json` with this section order and safe defaults:

```json
{
  "sections": {
    "hero": {
      "type": "rilavere-page-hero",
      "settings": {
        "eyebrow": "Rilavere",
        "heading": "Made to meet the light.",
        "text": "<p>Dimensional artwork changes as raised detail, colour, light, and viewing angle meet.</p>",
        "color_scheme": "scheme-1"
      }
    },
    "surface": {
      "type": "rilavere-story-chapter",
      "settings": {
        "image_position": "left",
        "show_seal": false,
        "eyebrow": "The surface",
        "heading": "Relief gives light somewhere to land.",
        "text": "<p>Raised areas catch highlights and shadows differently as the room and viewer move.</p>",
        "color_scheme": "scheme-1"
      }
    },
    "angle": {
      "type": "rilavere-story-chapter",
      "settings": {
        "image_position": "right",
        "show_seal": false,
        "eyebrow": "The view",
        "heading": "One image, more than one impression.",
        "text": "<p>Front, angled, and close views reveal different parts of the same dimensional surface.</p>",
        "color_scheme": "scheme-2"
      }
    },
    "provenance": {
      "type": "rilavere-story-chapter",
      "settings": {
        "image_position": "left",
        "show_seal": true,
        "eyebrow": "Provenance",
        "heading": "What ORIGINAL means here.",
        "text": "<p>ORIGINAL identifies authentic Rilavere provenance. It is a source mark, not a claim of global invention or market priority.</p>",
        "link_label": "Explore the collection",
        "link": "shopify://collections/all",
        "color_scheme": "scheme-1"
      }
    }
  },
  "order": ["hero", "surface", "angle", "provenance"]
}
```

- [ ] **Step 4: Add editorial layout styling**

Append to `assets/rilavere-pages.css`:

```css
.rilavere-page-hero {
  padding: clamp(6rem, 10vw, 12rem) 0;
  background: var(--rilavere-surface);
}

.rilavere-page-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(4rem, 7vw, 9rem);
}

.rilavere-page-hero--with-image .rilavere-page-hero__grid {
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
}

.rilavere-page-hero h1 {
  max-width: 12ch;
  margin: 0;
  font-size: clamp(5.2rem, 7.2vw, 9.6rem);
  line-height: 0.94;
}

.rilavere-page-hero__copy .rte {
  max-width: 58rem;
  margin-top: 2.8rem;
}

.rilavere-page-hero__media img,
.rilavere-story-chapter__media img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.rilavere-page-hero__eyebrow,
.rilavere-story-chapter__eyebrow {
  margin: 0 0 1.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.rilavere-story-chapter {
  padding: clamp(7.2rem, 11vw, 14rem) 0;
}

.rilavere-story-chapter__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(28rem, 0.92fr);
  align-items: center;
  gap: clamp(4rem, 8vw, 11rem);
}

.rilavere-story-chapter__grid--right .rilavere-story-chapter__media {
  order: 2;
}

.rilavere-story-chapter__grid--text-only {
  grid-template-columns: minmax(0, 68rem);
  justify-content: center;
}

.rilavere-story-chapter h2 {
  max-width: 11ch;
  margin: 0 0 2.4rem;
  font-size: clamp(4.4rem, 5.8vw, 7.8rem);
  line-height: 1;
}

.rilavere-story-chapter__seal {
  display: block;
  width: min(20rem, 58%);
  height: auto;
  margin-bottom: 3rem;
}

@media screen and (max-width: 749px) {
  .rilavere-page-hero--with-image .rilavere-page-hero__grid,
  .rilavere-story-chapter__grid {
    grid-template-columns: 1fr;
  }

  .rilavere-story-chapter__grid--right .rilavere-story-chapter__media {
    order: 0;
  }
}
```

- [ ] **Step 5: Run tests and commit About**

Run:

```powershell
node --test tests/*.test.mjs
```

Expected: all tests PASS.

Commit:

```powershell
git add tests/rilavere-editorial-pages.contract.test.mjs templates/page.about.json assets/rilavere-pages.css
git commit -m "feat: compose the Rilavere About page"
```

### Task 3: Compose Contact and policy templates

**Files:**
- Modify: `tests/rilavere-editorial-pages.contract.test.mjs`
- Modify: `templates/page.contact.json`
- Create: `templates/page.policy.json`
- Modify: `assets/rilavere-pages.css`

- [ ] **Step 1: Add failing Contact and policy tests**

Append:

```js
test('Contact retains Shopify native contact-form with Rilavere framing', () => {
  const template = JSON.parse(read('templates/page.contact.json'));
  const types = Object.values(template.sections).map((section) => section.type);

  assert.equal(types[0], 'rilavere-page-hero');
  assert.ok(types.includes('contact-form'));
});

test('policy template renders Shopify page content and does not author policy promises', () => {
  const template = JSON.parse(read('templates/page.policy.json'));
  const types = Object.values(template.sections).map((section) => section.type);
  const serialized = JSON.stringify(template);

  assert.deepEqual(types, ['rilavere-page-hero', 'rilavere-page-content']);
  assert.doesNotMatch(serialized, /five[- ]day|money[- ]back|free returns|delivery within/i);
});
```

- [ ] **Step 2: Run tests and verify missing compositions fail**

Run:

```powershell
node --test tests/rilavere-editorial-pages.contract.test.mjs
```

Expected: FAIL because Contact still begins with `main-page` and `page.policy.json` is absent.

- [ ] **Step 3: Replace Contact composition while preserving the native form**

Set `templates/page.contact.json` to:

```json
{
  "sections": {
    "hero": {
      "type": "rilavere-page-hero",
      "settings": {
        "eyebrow": "Contact",
        "heading": "Tell us what you are looking for.",
        "text": "<p>Use the form for questions about a piece, an existing order, or the Rilavere collection.</p>",
        "color_scheme": "scheme-1"
      }
    },
    "content": {
      "type": "rilavere-page-content",
      "settings": { "color_scheme": "scheme-1" }
    },
    "form": {
      "type": "contact-form",
      "settings": {
        "heading": "Send a message",
        "heading_size": "h2",
        "color_scheme": "scheme-1",
        "padding_top": 56,
        "padding_bottom": 88
      }
    }
  },
  "order": ["hero", "content", "form"]
}
```

- [ ] **Step 4: Create the shared policy template**

Create `templates/page.policy.json`:

```json
{
  "sections": {
    "hero": {
      "type": "rilavere-page-hero",
      "settings": {
        "eyebrow": "Store information",
        "color_scheme": "scheme-1"
      }
    },
    "content": {
      "type": "rilavere-page-content",
      "settings": { "color_scheme": "scheme-1" }
    }
  },
  "order": ["hero", "content"]
}
```

- [ ] **Step 5: Add long-form and contact-form styling**

Append:

```css
.rilavere-page-content {
  padding: clamp(5.6rem, 8vw, 9.6rem) 0;
}

.rilavere-page-content__inner {
  max-width: 72rem;
  margin-inline: auto;
  font-size: 1.7rem;
  line-height: 1.8;
}

.rilavere-page-content__inner h2,
.rilavere-page-content__inner h3 {
  margin-top: 1.8em;
  scroll-margin-top: 10rem;
}

.template-suffix-contact .contact {
  max-width: 82rem;
}

.template-suffix-contact .contact__button .button {
  min-height: 4.8rem;
  border-radius: 12px;
}

.template-suffix-contact .field__input,
.template-suffix-contact .text-area {
  border-radius: 0;
}

.template-suffix-policy .rilavere-page-hero {
  padding-bottom: clamp(4rem, 6vw, 7.2rem);
}
```

- [ ] **Step 6: Run all tests and Theme Check**

Run:

```powershell
node --test tests/*.test.mjs
shopify theme check
git diff --check
```

Expected: tests PASS, no new Theme Check blocking error, and no whitespace errors.

- [ ] **Step 7: Commit Contact and policy templates**

```powershell
git add tests/rilavere-editorial-pages.contract.test.mjs templates/page.contact.json templates/page.policy.json assets/rilavere-pages.css
git commit -m "feat: add Rilavere contact and policy pages"
```

## Editorial Plan Completion Check

Verify that Theme Editor exposes editable hero/chapter imagery and copy, empty page content shows guidance only in design mode, Contact still uses `contact-form`, and no default content asserts founder history, location, response time, delivery, returns, or legal commitments.

