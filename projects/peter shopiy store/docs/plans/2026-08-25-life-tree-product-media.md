# Life Tree Product Media — Lean Execution Plan

> This plan supersedes the earlier conversion-and-test-heavy version. The user approved a direct image-production workflow: one-time reference decoding only when a source cannot be viewed, followed immediately by image creation and visual review.

**Goal:** Produce a coherent 4:5 card image and seven-image 1:1 product gallery for the 20 × 20 cm Rilavere Life Tree product.

**Output directory:**

```text
[local-project-workspace]\商品轮播图\生命树\20x20\
```

## Confirmed Creative Rules

- Use the exact Life Tree artwork, black square frame, butterflies, floral ground, and raised high-transparency resin as product anchors.
- Show believable transparency, gloss, sparkle, and natural highlights; do not add material text to images.
- Use warm mineral walls, dark wood, restrained decor, and natural side light for generated rooms.
- Use tabletop decor as the primary 20 × 20 cm Life Tree scenario. The product may also appear once as a small wall hanging.
- Keep the product visually prominent enough for a Shopify card while showing it as a 20 cm object, not a 40–50 cm artwork.
- Keep the card image 4:5 and the product gallery images 1:1; all remain text-free, watermark-free, and free of extra wall art.
- Use `01-[图片定位]` filenames.

## Step 1: Prepare Only the References Needed for Generation

- Decode one full-product HEIC source into a temporary viewable PNG because the local viewer cannot read the mislabeled HEIC file directly.
- Use the existing real angle and macro photographs as material and relief references.
- Do not create a reusable conversion framework, package, test suite, or source manifest during this pilot.
- Preserve all original source files unchanged.

Primary references:

```text
产品的一些实拍图片\生命树\生命树1.jpg
产品的一些实拍图片\生命树\4ad051b9-1172-4220-90c9-57522ac4433f.jpg
产品的一些实拍图片\生命树\56d30bcb-f49e-4220-8963-a0e86657c3a3.jpg
产品的一些实拍图片\生命树\667a75e0-7f03-4a13-a88f-3c9c2358e139.jpg
```

## Step 2: Produce the Card Image and Seven Gallery Images

- `card/01-首页场景.png` — 4:5 dark-wood console tabletop scene.
- `gallery/01-正面展示.png` — standardized warm-white studio front view.
- `gallery/02-45度展示.png` — matching warm-white studio angle view.
- `gallery/03-浮雕微距.png` — matching macro view with black-frame anchor.
- `gallery/04-主场景.png` — square dark-wood console tabletop scene.
- `gallery/05-卧室场景.png` — square bedside-table decor scene.
- `gallery/06-阅读角场景.png` — square small wall-hanging scene.
- `gallery/07-侧光近景.png` — square tabletop side-light close scene.

Use one built-in imagegen call per generated scene. Inspect each result before copying the accepted output from the Codex generated-images directory into the output directory.

## Step 3: Output Sizing

- Keep the card image close to 4:5 and the seven gallery images 1:1, all sRGB/RGB.
- Retain native imagegen output when the short edge is at least 1100 px; do not upscale only to make the number 2048.
- Keep every file below Shopify's 20 MB limit.

## Step 4: Visual QA

Review the seven images together and reject an image when any of these occur:

- Life Tree branch structure, color balance, frame, butterflies, or floral ground changes materially;
- resin looks like natural gemstone, glass, neon, or self-emitting material;
- frame becomes rectangular, warped, or gains invented hardware;
- room scene contains another artwork, people, visible text, or a watermark;
- product becomes too small to recognize in a Shopify card;
- product is obviously represented as a much larger size category;
- generated scenes look like duplicate templates rather than one coherent visual family.

Mechanical checks:

- exactly one numbered card PNG and seven numbered gallery PNG files;
- filenames follow `01-[图片定位]` within each role directory;
- card image is approximately 4:5; gallery images are square RGB/RGBA PNGs;
- generated short edge is at least 1100 px;
- every file is smaller than 20 MB.

## Step 5: Approval Boundary

- Present the complete seven-image set for user review.
- Do not upload to Shopify, change collection hover settings, publish the theme, or create the reusable Skill until the image set is approved.
- After approval, extract only the workflow rules demonstrated by this pilot; keep Life-Tree-specific room choices out of universal Skill rules.

