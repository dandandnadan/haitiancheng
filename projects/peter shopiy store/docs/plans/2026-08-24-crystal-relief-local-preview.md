# Crystal Relief Local Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone, browser-openable Crystal Relief homepage preview without changing either Shopify theme directory.

**Architecture:** A static page in `crystal-relief-preview/` uses semantic HTML, one focused stylesheet, and one dependency-free progressive-enhancement script. Browser-safe copies of two verified real JPEGs live in the preview asset directory; unverified products render honest media-pending states. A Node built-in test suite verifies structure, accessibility contracts, truthful preview labeling, responsive CSS hooks, and theme isolation.

**Tech Stack:** HTML5, CSS custom properties and media queries, vanilla JavaScript, Node.js `node:test`, local Python HTTP server for manual review.

---

## File map

- Create `crystal-relief-preview/index.html`: complete homepage preview and semantic content.
- Create `crystal-relief-preview/styles.css`: tokens, layout, states, motion, and responsive rules.
- Create `crystal-relief-preview/script.js`: mobile navigation, slider value display, prototype form behavior, and media comparison.
- Create `crystal-relief-preview/preview.test.mjs`: dependency-free contract tests.
- Create `crystal-relief-preview/README.md`: opening instructions, factual limitations, and asset provenance.
- Create `crystal-relief-preview/assets/christmas-tree-front.jpg`: exact copy of the verified real JPEG `产品的一些实拍图片/bf2a9c73-e2a8-49fc-a90d-7b8056bda3bb.jpg`.
- Create `crystal-relief-preview/assets/frame-back.jpg`: exact copy of the verified real JPEG `产品的一些实拍图片/f3eeb2ab-c12a-4bc7-9b54-12eff219b3da.jpg`.

Version-control note: the workspace root is not a Git repository. Do not initialize a new repository. Replace commit steps with fresh isolation checks against both existing theme repositories.

### Task 1: Establish the preview contract

**Files:**
- Create: `crystal-relief-preview/preview.test.mjs`

- [ ] **Step 1: Create the failing file-contract test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const read = (name) => readFileSync(join(root, name), 'utf8');

test('preview contains every standalone file', () => {
  for (const name of ['index.html', 'styles.css', 'script.js', 'README.md']) {
    assert.equal(existsSync(join(root, name)), true, `${name} is missing`);
  }
});

test('verified local assets are present', () => {
  for (const name of ['christmas-tree-front.jpg', 'frame-back.jpg']) {
    assert.equal(existsSync(join(root, 'assets', name)), true, `${name} is missing`);
  }
});

test('page contains the required semantic sections', () => {
  const html = read('index.html');
  for (const id of ['main-content', 'pieces', 'relief-proof', 'art-finder', 'story', 'newsletter']) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `${id} section is missing`);
  }
  assert.match(html, /Internal visual preview/i);
  assert.match(html, /Working name/i);
  assert.doesNotMatch(html, /free shipping|five-day shipping|natural crystal|customer reviews/i);
});

test('page exposes accessibility and media contracts', () => {
  const html = read('index.html');
  assert.match(html, /href="#main-content"/);
  assert.match(html, /aria-controls="site-navigation"/);
  assert.match(html, /type="range"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /width="[0-9]+" height="[0-9]+"/);
});

test('styles include tokens, responsive widths, focus, touch, and reduced motion', () => {
  const css = read('styles.css');
  for (const token of ['--gallery-ice', '--frame-black', '--mineral-gray', '--crystal-teal']) {
    assert.match(css, new RegExp(token));
  }
  assert.match(css, /:focus-visible/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  for (const width of ['375', '768', '1024', '1440']) assert.match(css, new RegExp(width));
});

test('script contains only prototype interactions', () => {
  const js = read('script.js');
  assert.match(js, /aria-expanded/);
  assert.match(js, /input/);
  assert.match(js, /prototype-status/);
  assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|localStorage|sessionStorage/);
});
```

- [ ] **Step 2: Run the test and confirm the red state**

Run: `node --test crystal-relief-preview/preview.test.mjs`

Expected: FAIL because `index.html`, `styles.css`, `script.js`, `README.md`, and the two copied assets do not exist.

### Task 2: Add verified assets and semantic HTML

**Files:**
- Create: `crystal-relief-preview/assets/christmas-tree-front.jpg`
- Create: `crystal-relief-preview/assets/frame-back.jpg`
- Create: `crystal-relief-preview/index.html`

- [ ] **Step 1: Copy only the two browser-verified real JPEGs**

Run from the workspace root:

```powershell
New-Item -ItemType Directory -Force -Path 'crystal-relief-preview\assets'
Copy-Item -LiteralPath '产品的一些实拍图片\bf2a9c73-e2a8-49fc-a90d-7b8056bda3bb.jpg' -Destination 'crystal-relief-preview\assets\christmas-tree-front.jpg'
Copy-Item -LiteralPath '产品的一些实拍图片\f3eeb2ab-c12a-4bc7-9b54-12eff219b3da.jpg' -Destination 'crystal-relief-preview\assets\frame-back.jpg'
```

Expected: both destination files exist; no source file changes.

- [ ] **Step 2: Write the complete semantic page**

The HTML must include:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f4f7f7">
    <title>Crystal Relief — Local Visual Preview</title>
    <meta name="description" content="Internal visual preview for a crystal relief art storefront.">
    <link rel="stylesheet" href="styles.css">
    <script src="script.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>
    <p class="preview-bar">Internal visual preview · Product and policy details pending verification</p>
    <header class="site-header">
      <a class="wordmark" href="#top" aria-label="Crystal Relief preview home">CRYSTAL / RELIEF</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-navigation">Menu</button>
      <nav id="site-navigation" aria-label="Primary navigation">
        <a href="#pieces">Pieces</a><a href="#relief-proof">The relief</a><a href="#art-finder">Art Finder</a><a href="#story">Story</a>
      </nav>
      <span class="prototype-action" aria-label="Cart preview, unavailable">Bag · 0</span>
    </header>
    <main id="main-content">
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero-copy"><p class="eyebrow">Framed relief artwork · internal preview</p><h1 id="hero-title">See the surface catch the light.</h1><p>A visual study of raised detail, transparent highlights, and a black box frame. Final product language remains subject to verification.</p><div class="hero-actions"><a class="button button-primary" href="#pieces">Browse pieces</a><a class="button button-secondary" href="#art-finder">Explore by mood</a></div></div>
        <figure class="hero-media"><img src="assets/christmas-tree-front.jpg" width="900" height="1200" alt="Real photograph of a framed Christmas tree relief artwork"><figcaption>Verified real photograph · Christmas Tree working name</figcaption></figure>
      </section>
      <section class="pieces section-shell" id="pieces" aria-labelledby="pieces-title"><header class="section-heading"><p class="eyebrow">Preview assortment</p><h2 id="pieces-title">Three pieces, one tactile language.</h2><p>Prices and names shown here are internal-preview data.</p></header><div class="product-grid"><article class="product-card media-pending"><div class="pending-art" aria-label="Life Tree product image pending"><span>Image pending</span></div><p class="status-chip">Working name</p><h3>Life Tree</h3><p class="product-meta">20 × 20 cm · USD 39.90</p></article><article class="product-card"><img src="assets/christmas-tree-front.jpg" width="900" height="1200" loading="lazy" alt="Real photograph of the framed Christmas tree relief artwork"><p class="status-chip">Working name</p><h3>Christmas Tree</h3><p class="product-meta">20 × 20 cm · USD 39.90</p></article><article class="product-card media-pending"><div class="pending-art" aria-label="Santa Claus product image pending"><span>Image pending</span></div><p class="status-chip">Working name</p><h3>Santa Claus</h3><p class="product-meta">40 × 40 cm · USD 59.90</p></article></div></section>
      <section class="relief-proof section-shell" id="relief-proof" aria-labelledby="proof-title"><div class="proof-copy"><p class="eyebrow">What the camera can verify</p><h2 id="proof-title">A framed object, not a flat poster.</h2><p>The current photography confirms a square black frame, a finished back, hanging hardware, glossy raised color, and visible height variation. Material composition remains unconfirmed.</p><button class="media-toggle" type="button" aria-pressed="false">Show frame construction</button></div><figure class="proof-media"><img class="proof-front" src="assets/christmas-tree-front.jpg" width="900" height="1200" loading="lazy" alt="Front of the Christmas tree artwork"><img class="proof-back" src="assets/frame-back.jpg" width="900" height="1200" loading="lazy" alt="Back of a real framed artwork showing its backing and hanging hardware"><figcaption>Real product photographs · front and back</figcaption></figure></section>
      <section class="art-finder section-shell" id="art-finder" aria-labelledby="finder-title"><header class="section-heading"><p class="eyebrow">Art Finder interaction preview</p><h2 id="finder-title">Move by feeling, not by category.</h2><p>The controls demonstrate layout and feedback only; no product-matching claim is made.</p></header><div class="finder-layout"><form class="finder-controls"><label>Calm <input type="range" min="0" max="100" value="50" data-left="Calm" data-right="Intense"> Intense</label><label>Nature <input type="range" min="0" max="100" value="50" data-left="Nature" data-right="Urban"> Urban</label><label>Abstract <input type="range" min="0" max="100" value="50" data-left="Abstract" data-right="Figurative"> Figurative</label><label>Minimalist <input type="range" min="0" max="100" value="50" data-left="Minimalist" data-right="Detailed"> Detailed</label><label>Geometric <input type="range" min="0" max="100" value="50" data-left="Geometric" data-right="Organic"> Organic</label></form><div class="finder-result"><p class="finder-value" aria-live="polite">Balanced mood preview</p><div class="mini-frame"><img src="assets/christmas-tree-front.jpg" width="900" height="1200" loading="lazy" alt="Christmas tree artwork used to preview the Art Finder result card"></div><p>Result order is intentionally static until real product metadata is approved.</p></div></div></section>
      <section class="story section-shell" id="story" aria-labelledby="story-title"><p class="eyebrow">Brand and craft story slot</p><h2 id="story-title">The facts will lead the story.</h2><p>Factory process, material composition, artist attribution, and brand history will appear here only after verification.</p></section>
      <section class="newsletter section-shell" id="newsletter" aria-labelledby="newsletter-title"><div><p class="eyebrow">Prototype form</p><h2 id="newsletter-title">Preview the quieter close.</h2></div><form class="newsletter-form"><label for="preview-email">Email address</label><div><input id="preview-email" name="email" type="email" autocomplete="email" placeholder="name@example.com"><button type="submit">Preview signup</button></div><p id="prototype-status" aria-live="polite">This local preview does not collect data.</p></form></section>
    </main>
    <footer><a class="wordmark" href="#top">CRYSTAL / RELIEF</a><p>Internal visual preview. Brand, product, shipping, returns, privacy, and terms content require approval.</p><nav aria-label="Preview policy links"><span>Shipping structure</span><span>Returns structure</span><span>Privacy structure</span><span>Terms structure</span></nav></footer>
  </body>
</html>
```

- [ ] **Step 3: Run the tests**

Run: `node --test crystal-relief-preview/preview.test.mjs`

Expected: file and HTML contract tests pass; CSS, JavaScript, and README tests still fail because those files do not exist.

### Task 3: Build the gallery visual system

**Files:**
- Create: `crystal-relief-preview/styles.css`

- [ ] **Step 1: Add tokens and global interaction rules**

```css
:root {
  --gallery-ice: #f4f7f7;
  --relief-white: #ffffff;
  --frame-black: #0f1113;
  --mineral-gray: #ccd3d6;
  --crystal-teal: #1e6670;
  --page: min(1380px, calc(100vw - 48px));
  --radius-small: 6px;
  --shadow-frame: 0 24px 70px rgb(15 17 19 / 18%);
  --ease: cubic-bezier(.2, .8, .2, 1);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--gallery-ice); color: var(--frame-black); font-family: "Noto Sans", Arial, sans-serif; line-height: 1.55; }
a, button, input { min-height: 44px; }
:focus-visible { outline: 3px solid var(--crystal-teal); outline-offset: 4px; }
.skip-link { position: fixed; left: 16px; top: 16px; z-index: 100; transform: translateY(-160%); background: var(--relief-white); color: var(--frame-black); padding: 12px 16px; }
.skip-link:focus { transform: translateY(0); }
```

- [ ] **Step 2: Implement the complete section layouts**

Use CSS Grid for the header, asymmetric hero, product grid, proof section, finder, newsletter, and footer. Product photographs use `object-fit: cover`; the main verified product stays dominant while unverified products use a typographic media-pending field. Buttons use black/white contrast, cards use restrained rules rather than generic rounded containers, and the frame comparison uses stacked images with opacity controlled by `.is-showing-back`.

Required selectors:

```css
.preview-bar, .site-header, .hero, .section-shell, footer { width: var(--page); margin-inline: auto; }
.hero { min-height: calc(100vh - 132px); display: grid; grid-template-columns: minmax(0, .8fr) minmax(420px, 1.2fr); align-items: center; gap: clamp(32px, 6vw, 112px); }
.hero h1 { max-width: 9ch; font: 700 clamp(3.7rem, 8vw, 8rem)/.9 "Bricolage Grotesque", Arial, sans-serif; letter-spacing: -.065em; text-wrap: balance; }
.hero-media img, .product-card img, .proof-media img, .mini-frame img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hero-media { position: relative; max-height: 78vh; aspect-ratio: 4 / 5; padding: clamp(10px, 1.3vw, 20px); background: var(--frame-black); box-shadow: var(--shadow-frame); transform: rotate(1.2deg); }
.product-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(18px, 2.4vw, 36px); }
.pending-art { aspect-ratio: 4 / 5; display: grid; place-items: center; background: linear-gradient(145deg, #e7ecec, #f9fbfb); border: 1px solid var(--mineral-gray); }
.relief-proof, .finder-layout, .newsletter { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(32px, 7vw, 112px); align-items: center; }
.proof-media { position: relative; aspect-ratio: 4 / 5; background: var(--frame-black); overflow: hidden; }
.proof-media .proof-back { position: absolute; inset: 0; opacity: 0; transform: scale(1.03); transition: opacity 360ms var(--ease), transform 360ms var(--ease); }
.proof-media.is-showing-back .proof-back { opacity: 1; transform: scale(1); }
.finder-controls label { display: grid; grid-template-columns: minmax(72px, auto) 1fr minmax(72px, auto); align-items: center; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--mineral-gray); }
```

- [ ] **Step 3: Add exact responsive and motion boundaries**

```css
@media (max-width: 1440px) { :root { --page: min(1280px, calc(100vw - 40px)); } }
@media (max-width: 1024px) { .hero { grid-template-columns: .9fr 1.1fr; } .hero h1 { font-size: clamp(3.5rem, 7.4vw, 5.8rem); } }
@media (max-width: 768px) { :root { --page: calc(100vw - 32px); } .site-header { grid-template-columns: 1fr auto; } #site-navigation { grid-column: 1 / -1; display: none; } #site-navigation.is-open { display: grid; } .hero, .relief-proof, .finder-layout, .newsletter { grid-template-columns: 1fr; } .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 375px) { :root { --page: calc(100vw - 24px); } .product-grid { grid-template-columns: 1fr; } .hero h1 { font-size: 3.35rem; } .finder-controls label { grid-template-columns: 1fr; gap: 8px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; } }
```

- [ ] **Step 4: Run the tests**

Run: `node --test crystal-relief-preview/preview.test.mjs`

Expected: HTML, asset, and CSS contract tests pass; JavaScript and README tests remain red.

### Task 4: Add bounded prototype interactions

**Files:**
- Create: `crystal-relief-preview/script.js`

- [ ] **Step 1: Implement mobile menu, mood feedback, frame toggle, and non-submitting form**

```js
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');
const mediaButton = document.querySelector('.media-toggle');
const proofMedia = document.querySelector('.proof-media');
const moodOutput = document.querySelector('.finder-value');
const newsletter = document.querySelector('.newsletter-form');
const prototypeStatus = document.querySelector('#prototype-status');

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('is-open', open);
});

document.querySelectorAll('.finder-controls input[type="range"]').forEach((slider) => {
  slider.addEventListener('input', () => {
    const value = Number(slider.value);
    const leaning = value < 40 ? slider.dataset.left : value > 60 ? slider.dataset.right : 'Balanced';
    if (moodOutput) moodOutput.textContent = `${leaning} mood preview · visual demonstration only`;
  });
});

mediaButton?.addEventListener('click', () => {
  const pressed = mediaButton.getAttribute('aria-pressed') !== 'true';
  mediaButton.setAttribute('aria-pressed', String(pressed));
  mediaButton.textContent = pressed ? 'Show artwork front' : 'Show frame construction';
  proofMedia?.classList.toggle('is-showing-back', pressed);
});

newsletter?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (prototypeStatus) prototypeStatus.textContent = 'Preview only — no email was submitted or stored.';
});
```

- [ ] **Step 2: Run the tests**

Run: `node --test crystal-relief-preview/preview.test.mjs`

Expected: all tests except the README file contract pass.

### Task 5: Document and verify the preview

**Files:**
- Create: `crystal-relief-preview/README.md`

- [ ] **Step 1: Add exact opening instructions and limitations**

```markdown
# Crystal Relief Local Preview

Open `index.html` directly, or run:

`python -m http.server 4173 --directory crystal-relief-preview`

Then visit `http://localhost:4173/`.

This is an internal visual prototype. It does not connect to Shopify, collect email, add products to a cart, calculate Art Finder matches, or state final product and policy facts.

## Asset provenance

- `assets/christmas-tree-front.jpg`: exact copy of `产品的一些实拍图片/bf2a9c73-e2a8-49fc-a90d-7b8056bda3bb.jpg`; verified real product photograph.
- `assets/frame-back.jpg`: exact copy of `产品的一些实拍图片/f3eeb2ab-c12a-4bc7-9b54-12eff219b3da.jpg`; verified real frame-back photograph.
- Life Tree and Santa Claus intentionally use media-pending treatments because browser-safe verified photographs were not available during this preview pass.
```

- [ ] **Step 2: Run the complete automated suite**

Run: `node --test crystal-relief-preview/preview.test.mjs`

Expected: 6 tests pass, 0 fail.

- [ ] **Step 3: Serve the page locally**

Run: `python -m http.server 4173 --directory crystal-relief-preview`

Expected: terminal reports `Serving HTTP on ... port 4173`; `http://localhost:4173/` returns the preview.

- [ ] **Step 4: Inspect supported widths in one batch**

Check 375px, 768px, 1024px, and 1440px. Verify no horizontal overflow, menu accessibility, readable hierarchy, image aspect ratios, range controls, comparison toggle, focus visibility, and reduced motion.

- [ ] **Step 5: Confirm theme isolation**

Run:

```powershell
git -c safe.directory=* -C crystal-relief-theme diff --stat
git -c safe.directory=* -C shopify-dawn-original diff --stat
git -c safe.directory=* -C crystal-relief-theme status --short
git -c safe.directory=* -C shopify-dawn-original status --short
```

Expected: both tracked diffs are empty; `shopify-dawn-original` is clean; `crystal-relief-theme` shows only the pre-existing untracked `FRONTEND_DESIGN_WORKFLOW.md`.


