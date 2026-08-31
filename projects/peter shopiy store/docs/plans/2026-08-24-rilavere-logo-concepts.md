# Rilavere Logo Concepts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build three equally finished, monochrome Rilavere logo concepts as standalone SVGs, present them on a responsive comparison page, and export verified desktop and mobile PNG previews.

**Architecture:** Keep concept sources under `crystal-relief-theme/design/rilavere-logo/`, outside Shopify theme runtime directories. A Node validation script enforces spelling, SVG structure, monochrome colors, accessible titles, and the absence of effects that would hide weak geometry. A static HTML comparison page embeds all three SVGs, and a Playwright capture script produces deterministic review images.

**Tech Stack:** SVG 1.1, semantic HTML, CSS, Node.js built-ins, Playwright from the bundled Codex runtime, Shopify CLI ignore rules, Git.

---

## File Map

- Modify: `crystal-relief-theme/.shopifyignore` — excludes concept sources from Shopify uploads.
- Create: `crystal-relief-theme/design/rilavere-logo/svg/rilavere-raised-wordmark.svg` — direction one.
- Create: `crystal-relief-theme/design/rilavere-logo/svg/rilavere-contour-monogram.svg` — direction two.
- Create: `crystal-relief-theme/design/rilavere-logo/svg/rilavere-refractive-cut.svg` — direction three.
- Create: `crystal-relief-theme/design/rilavere-logo/index.html` — responsive comparison board.
- Create: `crystal-relief-theme/design/rilavere-logo/styles.css` — comparison board styling.
- Create: `crystal-relief-theme/design/rilavere-logo/scripts/validate-concepts.mjs` — automated SVG contract checks.
- Create: `crystal-relief-theme/design/rilavere-logo/scripts/capture-concepts.cjs` — deterministic PNG capture.
- Create: `crystal-relief-theme/design/rilavere-logo/README.md` — usage, review status, and source-of-truth notes.
- Create: `crystal-relief-theme/design/rilavere-logo/exports/rilavere-concepts-desktop.png` — 1600px review image.
- Create: `crystal-relief-theme/design/rilavere-logo/exports/rilavere-concepts-mobile.png` — 390px review image.

### Task 1: Protect the concept workspace and add a failing validator

**Files:**
- Create: `crystal-relief-theme/.shopifyignore`
- Create: `crystal-relief-theme/design/rilavere-logo/scripts/validate-concepts.mjs`

- [ ] **Step 1: Add the design source exclusion**

Create `crystal-relief-theme/.shopifyignore`:

```text
design/**
```

- [ ] **Step 2: Write the SVG contract validator**

Create `crystal-relief-theme/design/rilavere-logo/scripts/validate-concepts.mjs`:

```js
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';

const root = resolve('design/rilavere-logo');
const concepts = [
  'svg/rilavere-raised-wordmark.svg',
  'svg/rilavere-contour-monogram.svg',
  'svg/rilavere-refractive-cut.svg',
];

const requiredFragments = [
  '<svg',
  'viewBox=',
  'role="img"',
  '<title',
  '<desc',
  'RILAVERE',
  'id="wordmark"',
  'id="monogram"',
];

const forbiddenPatterns = [
  /linearGradient/i,
  /radialGradient/i,
  /filter\s*=/i,
  /drop-shadow/i,
  /#(?:[0-9a-f]{3}|[0-9a-f]{6})/gi,
];

const allowedHex = new Set(['#111111', '#f6f1e7', '#ffffff']);
let failures = 0;

for (const relativePath of concepts) {
  const absolutePath = resolve(root, relativePath);
  let source;

  try {
    source = await readFile(absolutePath, 'utf8');
  } catch {
    console.error(`FAIL ${relativePath}: file is missing`);
    failures += 1;
    continue;
  }

  for (const fragment of requiredFragments) {
    if (!source.includes(fragment)) {
      console.error(`FAIL ${relativePath}: missing ${fragment}`);
      failures += 1;
    }
  }

  for (const pattern of forbiddenPatterns.slice(0, 4)) {
    if (pattern.test(source)) {
      console.error(`FAIL ${relativePath}: forbidden effect ${pattern}`);
      failures += 1;
    }
  }

  const hexValues = source.match(forbiddenPatterns[4]) ?? [];
  for (const value of hexValues.map((item) => item.toLowerCase())) {
    if (!allowedHex.has(value)) {
      console.error(`FAIL ${relativePath}: non-monochrome color ${value}`);
      failures += 1;
    }
  }

  if (source.length > 18000) {
    console.error(`FAIL ${relativePath}: SVG is too complex (${source.length} bytes)`);
    failures += 1;
  }
}

if (failures > 0) {
  console.error(`\n${failures} logo contract failure(s)`);
  process.exit(1);
}

console.log('PASS: all three Rilavere SVG concepts satisfy the contract');
```

- [ ] **Step 3: Run the validator and verify the missing-file failure**

Run from `crystal-relief-theme`:

```powershell
node .\design\rilavere-logo\scripts\validate-concepts.mjs
```

Expected: exit code `1` and three `file is missing` messages.

- [ ] **Step 4: Commit the contract**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add .shopifyignore design/rilavere-logo/scripts/validate-concepts.mjs
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "chore: add Rilavere logo concept contract"
```

### Task 2: Draw direction one — Raised Wordmark

**Files:**
- Create: `crystal-relief-theme/design/rilavere-logo/svg/rilavere-raised-wordmark.svg`

- [ ] **Step 1: Create the accessible monochrome SVG**

Use a `1200 0 1200 360`-style horizontal composition with these required elements:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" role="img" aria-labelledby="raised-title raised-desc">
  <title id="raised-title">Rilavere raised wordmark concept</title>
  <desc id="raised-desc">An uppercase Rilavere wordmark with precise lifted cuts and an RV monogram.</desc>
  <rect width="1200" height="360" fill="#f6f1e7"/>
  <g id="wordmark" fill="#111111">
    <text x="600" y="184" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="112" letter-spacing="22">RILAVERE</text>
    <path d="M246 205h120M451 205h92M731 205h92" fill="none" stroke="#f6f1e7" stroke-width="8"/>
    <path d="M253 218h106M458 218h78M738 218h78" fill="none" stroke="#111111" stroke-width="3"/>
  </g>
  <g id="monogram" transform="translate(530 242)" fill="none" stroke="#111111" stroke-width="8" stroke-linecap="square" stroke-linejoin="miter">
    <path d="M0 80V0h42c25 0 38 12 38 31S67 61 42 61H0M45 61l40 19"/>
    <path d="M104 0l34 80 34-80"/>
    <path d="M9 89h155" stroke-width="3"/>
  </g>
</svg>
```

- [ ] **Step 2: Run the validator**

```powershell
node .\design\rilavere-logo\scripts\validate-concepts.mjs
```

Expected: direction one no longer reports missing fragments; directions two and three remain missing.

- [ ] **Step 3: Commit direction one**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add design/rilavere-logo/svg/rilavere-raised-wordmark.svg
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "feat: draw raised Rilavere wordmark concept"
```

### Task 3: Draw direction two — Contour Monogram

**Files:**
- Create: `crystal-relief-theme/design/rilavere-logo/svg/rilavere-contour-monogram.svg`

- [ ] **Step 1: Create the layered contour symbol and restrained wordmark**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" role="img" aria-labelledby="contour-title contour-desc">
  <title id="contour-title">Rilavere contour monogram concept</title>
  <desc id="contour-desc">A layered RV contour symbol paired with a restrained uppercase wordmark.</desc>
  <rect width="1200" height="360" fill="#f6f1e7"/>
  <g id="monogram" transform="translate(105 66)" fill="none" stroke="#111111" stroke-linejoin="round">
    <path d="M22 228V0h104c66 0 103 31 103 82 0 39-22 66-63 77l75 69M22 126h99c38 0 57-14 57-42 0-27-19-41-57-41H72v185M238 0l92 228L422 0" stroke-width="11"/>
    <path d="M42 228V20h83c51 0 81 23 81 63 0 33-20 54-58 63l67 82M42 113h78c27 0 42-10 42-29 0-18-15-28-42-28H88v172M256 20l74 184 74-184" stroke-width="5"/>
    <path d="M62 228V40h62c37 0 58 16 58 44 0 24-16 39-47 46l56 98M62 101h57c17 0 26-6 26-17 0-10-9-16-26-16h-13v160M274 40l56 140 56-140" stroke-width="2"/>
  </g>
  <g id="wordmark" fill="#111111">
    <text x="770" y="177" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="76" font-weight="500" letter-spacing="18">RILAVERE</text>
    <path d="M540 205h462" stroke="#111111" stroke-width="2"/>
  </g>
</svg>
```

- [ ] **Step 2: Run the validator**

Expected: only direction three remains missing.

- [ ] **Step 3: Commit direction two**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add design/rilavere-logo/svg/rilavere-contour-monogram.svg
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "feat: draw contour Rilavere monogram concept"
```

### Task 4: Draw direction three — Refractive Cut

**Files:**
- Create: `crystal-relief-theme/design/rilavere-logo/svg/rilavere-refractive-cut.svg`

- [ ] **Step 1: Create the cut-plane symbol and wordmark**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" role="img" aria-labelledby="refract-title refract-desc">
  <title id="refract-title">Rilavere refractive cut concept</title>
  <desc id="refract-desc">A faceted RV aperture built from black planes and negative space.</desc>
  <rect width="1200" height="360" fill="#f6f1e7"/>
  <g id="monogram" transform="translate(120 54)">
    <path d="M0 252V0h120c80 0 126 38 126 100 0 44-24 76-69 91l78 61h-70l-68-53H58v53H0zm58-106h59c45 0 69-16 69-47 0-30-24-46-69-46H58v93z" fill="#111111"/>
    <path d="M254 0h64l71 172L460 0h64L420 252h-62L254 0z" fill="#111111"/>
    <path d="M278 0l111 252 34-83-72-169h-73z" fill="#f6f1e7"/>
    <path d="M193 88l53 12-36 28-52-11 35-29z" fill="#f6f1e7"/>
  </g>
  <g id="wordmark" fill="#111111">
    <text x="875" y="168" text-anchor="middle" font-family="'Arial Narrow', Arial, sans-serif" font-size="82" font-weight="700" letter-spacing="15">RILAVERE</text>
    <path d="M615 198l520 0" stroke="#111111" stroke-width="5"/>
    <path d="M615 211l520 0" stroke="#111111" stroke-width="1"/>
  </g>
</svg>
```

- [ ] **Step 2: Run the validator and expect a clean pass**

```powershell
node .\design\rilavere-logo\scripts\validate-concepts.mjs
```

Expected: `PASS: all three Rilavere SVG concepts satisfy the contract`.

- [ ] **Step 3: Commit direction three**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add design/rilavere-logo/svg/rilavere-refractive-cut.svg
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "feat: draw refractive Rilavere concept"
```

### Task 5: Build the responsive comparison board

**Files:**
- Create: `crystal-relief-theme/design/rilavere-logo/index.html`
- Create: `crystal-relief-theme/design/rilavere-logo/styles.css`

- [ ] **Step 1: Create semantic comparison markup**

Create `index.html` with a header and three equal `<article>` panels. Each panel must use an `<img>` with descriptive `alt`, show the concept name, repeat the monogram at `16/24/32px`, and include a dark `.inverse` block.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Rilavere Logo Concepts</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <header>
      <p class="eyebrow">RILAVERE / IDENTITY STUDY 01</p>
      <h1>Three ways to move beyond the surface.</h1>
      <p>Monochrome concept comparison · not a final trademark asset</p>
    </header>
    <main class="concept-grid">
      <article class="concept-card">
        <span>01</span><h2>Raised Wordmark</h2>
        <img src="svg/rilavere-raised-wordmark.svg" alt="Rilavere raised wordmark and RV monogram">
        <p>Lifted cuts make the wordmark itself carry the dimensional idea.</p>
        <div class="size-test" aria-label="Raised wordmark monogram size test">
          <svg width="16" height="16" viewBox="520 230 200 120"><use href="svg/rilavere-raised-wordmark.svg#monogram"/></svg>
          <svg width="24" height="24" viewBox="520 230 200 120"><use href="svg/rilavere-raised-wordmark.svg#monogram"/></svg>
          <svg width="32" height="32" viewBox="520 230 200 120"><use href="svg/rilavere-raised-wordmark.svg#monogram"/></svg>
        </div>
        <div class="inverse"><img src="svg/rilavere-raised-wordmark.svg" alt="Raised wordmark inverse-context test"></div>
      </article>
      <article class="concept-card">
        <span>02</span><h2>Contour Monogram</h2>
        <img src="svg/rilavere-contour-monogram.svg" alt="Rilavere layered contour RV monogram">
        <p>Nested contours turn relief depth into a standalone brand symbol.</p>
        <div class="size-test" aria-label="Contour monogram size test">
          <svg width="16" height="16" viewBox="90 50 470 260"><use href="svg/rilavere-contour-monogram.svg#monogram"/></svg>
          <svg width="24" height="24" viewBox="90 50 470 260"><use href="svg/rilavere-contour-monogram.svg#monogram"/></svg>
          <svg width="32" height="32" viewBox="90 50 470 260"><use href="svg/rilavere-contour-monogram.svg#monogram"/></svg>
        </div>
        <div class="inverse"><img src="svg/rilavere-contour-monogram.svg" alt="Contour monogram inverse-context test"></div>
      </article>
      <article class="concept-card">
        <span>03</span><h2>Refractive Cut</h2>
        <img src="svg/rilavere-refractive-cut.svg" alt="Rilavere refractive cut RV symbol">
        <p>Negative-space planes suggest light passing across a raised surface.</p>
        <div class="size-test" aria-label="Refractive cut monogram size test">
          <svg width="16" height="16" viewBox="105 40 555 280"><use href="svg/rilavere-refractive-cut.svg#monogram"/></svg>
          <svg width="24" height="24" viewBox="105 40 555 280"><use href="svg/rilavere-refractive-cut.svg#monogram"/></svg>
          <svg width="32" height="32" viewBox="105 40 555 280"><use href="svg/rilavere-refractive-cut.svg#monogram"/></svg>
        </div>
        <div class="inverse"><img src="svg/rilavere-refractive-cut.svg" alt="Refractive cut inverse-context test"></div>
      </article>
    </main>
  </body>
</html>
```

- [ ] **Step 2: Add restrained responsive CSS**

```css
:root { color: #111111; background: #f6f1e7; font-family: Arial, Helvetica, sans-serif; }
* { box-sizing: border-box; }
body { margin: 0; padding: clamp(24px, 4vw, 72px); }
header { max-width: 900px; margin-bottom: 56px; }
.eyebrow { font-size: 12px; letter-spacing: .18em; }
h1 { max-width: 760px; margin: 16px 0; font-family: Georgia, serif; font-size: clamp(38px, 5vw, 74px); font-weight: 400; line-height: .98; }
.concept-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.concept-card { min-width: 0; border-top: 1px solid #111111; padding-top: 18px; }
.concept-card > span { font-size: 12px; }
.concept-card h2 { margin: 8px 0 24px; font-size: 18px; font-weight: 500; }
.concept-card > img { display: block; width: 100%; border: 1px solid rgba(17,17,17,.18); }
.concept-card p { min-height: 48px; font-size: 14px; line-height: 1.5; }
.size-test { display: flex; min-height: 56px; align-items: center; gap: 18px; margin: 12px 0 20px; }
.size-test svg { display: block; overflow: visible; }
.inverse { overflow: hidden; background: #111111; padding: 16px; }
.inverse img { display: block; width: 100%; filter: invert(1); mix-blend-mode: screen; }
@media (max-width: 840px) { .concept-grid { grid-template-columns: 1fr; gap: 48px; } .concept-card p { min-height: 0; } }
```

- [ ] **Step 3: Open the page locally and inspect all three panels**

Run:

```powershell
Start-Process .\design\rilavere-logo\index.html
```

Expected: three equal desktop columns, one stacked mobile column, no clipping.

- [ ] **Step 4: Commit the comparison page**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add design/rilavere-logo/index.html design/rilavere-logo/styles.css
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "feat: add Rilavere logo comparison board"
```

### Task 6: Capture deterministic desktop and mobile previews

**Files:**
- Create: `crystal-relief-theme/design/rilavere-logo/scripts/capture-concepts.cjs`
- Create: `crystal-relief-theme/design/rilavere-logo/exports/rilavere-concepts-desktop.png`
- Create: `crystal-relief-theme/design/rilavere-logo/exports/rilavere-concepts-mobile.png`

- [ ] **Step 1: Write the Playwright capture script**

```js
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

(async () => {
  const root = path.resolve('design/rilavere-logo');
  const url = pathToFileURL(path.join(root, 'index.html')).href;
  const browser = await chromium.launch({headless: true});
  const page = await browser.newPage({viewport: {width: 1600, height: 1200}, deviceScaleFactor: 1});
  await page.goto(url, {waitUntil: 'networkidle'});
  await page.screenshot({path: path.join(root, 'exports/rilavere-concepts-desktop.png'), fullPage: true});
  await page.setViewportSize({width: 390, height: 844});
  await page.screenshot({path: path.join(root, 'exports/rilavere-concepts-mobile.png'), fullPage: true});
  await browser.close();
  console.log('PASS: captured desktop and mobile Rilavere concept boards');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

- [ ] **Step 2: Run the capture with the bundled Playwright package**

```powershell
$env:NODE_PATH = '[local-codex-runtime]\codex-primary-runtime\dependencies\node\node_modules'
node .\design\rilavere-logo\scripts\capture-concepts.cjs
```

Expected: two PNG files and `PASS: captured desktop and mobile Rilavere concept boards`.

- [ ] **Step 3: Visually inspect both PNGs**

Verify exact spelling, equal panel treatment, unclipped marks, readable small details, and a single-column mobile layout. If a defect is found, change only the responsible SVG or CSS rule, rerun validation, and recapture both images.

- [ ] **Step 4: Commit capture outputs**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add design/rilavere-logo/scripts/capture-concepts.cjs design/rilavere-logo/exports
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "test: capture Rilavere logo concept previews"
```

### Task 7: Document the comparison status and run final checks

**Files:**
- Create: `crystal-relief-theme/design/rilavere-logo/README.md`

- [ ] **Step 1: Record source-of-truth and review status**

```markdown
# Rilavere Logo Concepts

These files are monochrome direction studies, not final registered trademark assets.

- `svg/rilavere-raised-wordmark.svg`: wordmark-led direction.
- `svg/rilavere-contour-monogram.svg`: symbol-led contour direction.
- `svg/rilavere-refractive-cut.svg`: negative-space cut direction.
- `index.html`: equal comparison board.
- `exports/`: deterministic review captures.

Do not copy a concept into Shopify `assets/` until Peter selects one direction and the final mark has completed trademark review.
```

- [ ] **Step 2: Run automated validation**

```powershell
node .\design\rilavere-logo\scripts\validate-concepts.mjs
```

Expected: clean pass.

- [ ] **Step 3: Confirm Shopify ignores concept sources**

```powershell
shopify theme check
```

Expected: no blocking errors introduced by `design/**`; concept files are not part of theme runtime directories.

- [ ] **Step 4: Review the final diff**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" diff --check
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" status --short
```

Expected: no whitespace errors; only the logo concept workspace and `.shopifyignore` are new or modified.

- [ ] **Step 5: Commit documentation**

```powershell
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" add design/rilavere-logo/README.md
git -c safe.directory="C:/Users/15402/Desktop/水晶浮雕画独立站 Etsy Shopify/crystal-relief-theme" commit -m "docs: document Rilavere logo concept review"
```

