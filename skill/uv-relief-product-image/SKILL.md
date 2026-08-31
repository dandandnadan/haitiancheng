---
name: uv-relief-product-image
description: Transform a user-supplied flat artwork into e-commerce-ready round or square glass-art mockups with selective, optically clear or tinted translucent UV-varnish relief, using bundled physical-product photos as material references. Use for storefront hero, angled, or detail images; do not use for print separations, height maps, RIP files, or fabrication advice.
---

# UV Relief Product Image

Create convincing product-listing imagery, not production data. The output should look like a real framed glass artwork whose selected colored areas have been built up with glossy, semi-transparent UV varnish.

## Scope

- Generate storefront hero images, angled product views, and material-detail close-ups.
- Do not generate white-ink plates, height maps, varnish masks, RIP files, layer counts, printer settings, or manufacturing instructions.
- Do not ask about printer models, inks, glass preparation, or other fabrication parameters.
- Treat the result as a visual sales mockup. Do not claim that it predicts a printed object exactly.

## Input roles

- The user's newly supplied artwork is the **edit target** and sole authority for subject matter, composition, orientation, palette, object count, and placement.
- The bundled physical-product photos are **material references only**. They define translucency, rounded relief, gloss, edge shape, and lighting response. Never copy their cows, trees, flowers, frames, or other content into the edit target.
- If several user images are present and the edit target is genuinely unclear, ask only which image should be transformed.
- If the input already shows a framed product, preserve the existing frame unless the user asks to change it; never add a second frame.

## Load the visual references

Before generating, inspect the edit target and the most relevant bundled references with `view_image`. Keep the target plus included references within the image tool's input limit.

Bundled references:

- `assets/style-references/selective-relief-negative-space.jpg`: preferred relief-coverage pattern—large calm uncoated areas surrounding a clearly raised central subject and limited border accents. Use it for coverage and visual hierarchy only; never copy its Christmas or religious content.
- `assets/style-references/uv-cow-front.png`: complete front product and selective relief coverage.
- `assets/style-references/uv-cow-close-angle.png`: directional rounded ridges, real reflections, and local height variation.
- `assets/style-references/uv-tree-overall.png`: colored droplet clusters, broad trunk ridges, and flat negative space.
- `assets/style-references/uv-tree-low-angle.png`: low-angle evidence of domed relief and grooves.
- `assets/style-references/uv-crystal-cow-oblique.webp`: highest-priority reference for transparent amber ridges, visible rounded sidewalls, strong curved white reflections, dark base occlusion, and obvious height differences.
- `assets/style-references/uv-crystal-tree-oblique.png`: highest-priority reference for vivid transparent colored domes, lens-like droplets, thick trunk ribbons, and large flat printed negative space.
- `assets/style-references/uv-crystal-butterflies-oblique.png`: highest-priority reference for clear blue butterfly wings, flowers and leaves with internal transmission, refractive edges, and side-profile depth.

Use the cow references when the target contains fur, hair, feathers, cloth folds, or long directional textures. Use the tree references when it contains petals, leaves, berries, ornaments, beads, or branching structures. Use the butterfly reference for wings, petals, leaves, plaques, cool colors, and especially clear transmission. Prefer the three `uv-crystal-*` files whenever optical material realism or height evidence is important. Use fewer, more relevant references rather than filling every slot.

## Default output mode

- A normal request produces one `Hero` image.
- If the user explicitly emphasizes `玻璃质感`, `晶莹剔透`, `高低感明显`, `让顾客看清浮雕`, or equivalent material-proof language, produce two separate images: `Hero` plus one close oblique `Material Proof Detail`. Do not combine them into a collage. The Hero sells the complete product; the Detail proves transparency, meniscus, sidewall, and height.
- A request for a listing set, product gallery, or detail page produces `Hero`, `Angle`, and `Detail` as separate image generations or edits.
- Keep all images in a set consistent: the same artwork, frame, colors, element count, and relief layout.
- Read [references/prompt-recipes.md](references/prompt-recipes.md) before generating. It contains the mode-specific prompt scaffolds and acceptance checks.

## Conditional flat-print normalization

Before the Hero, inspect whether the source itself depicts carved wood, embossed metal, raised resin, stained glass, gemstones, sculpted paint, or dense fake specular highlights.

- If none of those cues are present, use the normal single-pass Hero workflow.
- If any are present, use the two-pass workflow in `references/prompt-recipes.md`:
  1. create and accept a `Flat Print Base` that preserves the artwork but shows it as completely flat printed pigment with no physical relief or glossy raised material;
  2. use that accepted flat base as the Hero edit target, use the original source only as a content check, and add the separate transparent UV layer.
- Never apply UV relief directly to an already carved-looking or stained-glass-looking source. The visual prior is too likely to become opaque sculpture or a same-height glass mosaic.
- The intermediate flat base is an internal working asset, not a requested storefront deliverable, unless the user asks to see it.

## Product shape modes

Support exactly two finished-product shapes: `正圆形` (perfect circle) and `正方形` (equal-sided square).

- If the user requests `正圆形`, generate only a circular product.
- If the user requests `正方形`, generate only a square product.
- If the user requests `正圆形和正方形`, `两种形状`, or `两种都生成`, generate two separate Hero images from the same source: one circle and one square. Never combine them into a collage or side-by-side comparison unless explicitly asked.
- If shape is not mentioned, preserve the source product shape. If the source is merely flat artwork with no product boundary, default to a square product.
- An explicit shape request overrides the normal rule to preserve an existing frame shape. Rebuild only the product boundary and frame needed for the requested shape; do not redesign the artwork.
- Preserve the full focal subject without stretching. Scale it proportionally and extend or reuse quiet source-background areas to fit the requested shape. Do not crop the focal subject, cut off text, or invent new decorative content to fill corners.
- For a circle, keep important content inside a safe circular area and use one thin frame that follows the circumference. Do not add a rectangular frame around it.
- For a square, use equal sides and one simple square frame. Do not place a circular product inside a second square frame.
- Preserve existing hanging hardware only when it appears in the source and remains physically plausible for the requested shape; never invent chains by default.
- When producing both shapes, lock subject identity, palette, object count, UV coverage map, material behavior, frame finish, lighting family, and storefront scale across the pair. Only the boundary shape and the minimum background/margin adaptation may differ.

## Non-negotiable content invariants

- Preserve subject identity, pose, expression, silhouette, proportions, composition, direction, and main color relationships.
- Preserve the number and approximate positions of flowers, leaves, ornaments, gifts, butterflies, and other visible elements.
- Do not add decorative objects merely because they appear in a material reference.
- Preserve exact text and logos when possible. If reliable preservation is not possible, state the limitation rather than inventing or rewriting text.
- If the input contains a watermark, ask for a clean source suitable for commercial use; do not silently remove it.

## Two-layer physical model — non-negotiable

1. First interpret the complete source artwork as one entirely flat printed image beneath a glass panel. Any carved, embossed, jeweled, stained-glass, painted-resin, or three-dimensional appearance already depicted in the source is printed pigment only.
2. Then add a separate selective UV-varnish layer above that flat print. Never turn source pigments into opaque solid objects and never preserve source-implied depth as physical product depth.
3. The viewer must be able to distinguish the flat printed layer from the clear raised layer at a glance. The raised layer changes reflection, refraction, edge profile, and shadow; it does not replace the printed artwork.

## UV material translation

- Treat "blank space" primarily as **no raised varnish**: a region may retain the source's printed color or texture while remaining physically flat, matte-looking, and free of domes or ridges. Do not erase source content merely to manufacture white space.
- Default to a strong coverage contrast: roughly 60–75% of the artwork remains flat/uncoated-looking and roughly 25–40% receives relief. Adapt the exact ratio to the subject, but never emboss nearly the whole image.
- Concentrate the highest relief on the main subject silhouette and a small number of focal accents. Supporting decoration may use low relief; background texture, atmosphere, walls, sky, floor, and incidental details stay flat.
- Maintain a clearly readable boundary between the flat field and raised subject. At storefront viewing size, the customer should recognize the relief from the silhouette, visible sidewall, short contact shadow, rounded edge, and curved highlight—not only from a close-up.
- Translate fur, hair, beards, trunks, branches, feathers, and cloth folds into fewer substantial, broad, transparent rounded ribbons that follow the original flow. Consolidate dense source lines instead of extruding every line.
- Translate petals, leaves, berries, butterfly wings, jewels, ornaments, and decorative dots into thick convex lens-like domes or water-drop shapes with a rounded bead-foot or meniscus.
- If the source depicts cut gems or faceted jewel highlights, preserve each object's silhouette, color, count, and placement but translate the facet material into a smooth unfaceted UV-varnish dome.
- Keep clear grooves between adjacent raised pieces; never merge the whole artwork into one resin slab.
- Use four visibly distinct relief levels: flat printed field, low supporting lines, medium secondary domes, and high focal ridges. High focal forms must look several times taller than low lines, with visible overlaps, parallax, sidewalls, and valleys—not merely darker outlines.
- Raised material must read as optically transparent or strongly translucent colored glass-like varnish. The underlying printed color, lines, and texture remain visible through most of the raised body, with mild lens-like magnification or distortion. Thicker areas may become more color-saturated but must still transmit light.
- Every important high-relief form must show all three physical cues: a bright sharp curved reflection on the light-facing convex surface; a darker or more saturated refractive rim or rounded sidewall; and a short coherent contact/cast shadow with dark base occlusion on the opposite side.
- Edges are smoothly rounded and physically attached to the glass through a visible meniscus. Clear or lightly tinted edges may show a narrow transmitted-light band or caustic-like brightening.
- Highlights must come from one coherent lighting setup and follow surface curvature. They may cross neighboring forms consistently, but must never look like individually painted white strokes or identical marks repeated on every strand.
- Flat printed areas remain visually calm, with only a faint broad glass reflection. Sharp high-contrast specular streaks, refractive color variation, and local shadows belong to the raised UV areas.
- Material examples: fur and trunks read as transparent flowing ribbons with clear valleys; petals, leaves, and butterfly wings read as thick colored lenses; small droplets magnify or slightly distort the print beneath them.
- Reject the result if raised areas can be mistaken for opaque wood carving, bronze relief, painted clay, ceramic, wax, solid plastic, ordinary stained glass, a uniformly wet picture, or a full-surface resin flood coat.

## Default storefront presentation

- Use a square storefront canvas for every Hero. The square product fills it naturally; the circular product is centered with clean space around its circumference.
- Preserve the artwork proportionally inside the selected product shape; do not stretch or crop the focal subject.
- Center the complete framed product and let it occupy roughly four-fifths of the canvas.
- Use a clean warm-white or light-gray studio background with no props, copy, interface elements, branding, or added watermark.
- Use a dark walnut frame for warm, earthy work and a simple matte-black frame for cool or highly saturated work. The frame must not cover important artwork.
- Use a large soft key plus a strong directional upper-side raking strip light. Controlled dark reflections may define clear edges; avoid flat frontal illumination and uncontrolled HDR bloom.
- Default the Hero to a clearly perceptible 12–20 degree off-axis camera while keeping the complete artwork legible. At least one major raised edge must reveal its physical profile. Use 28–40 degrees for Angle and Detail views so sidewalls and height differences are unmistakable.
- Make the result look like a professionally photographed real product, not a free-floating digital render.

## Generation and correction

- Use the built-in image generation/editing path. Treat the transformation as an edit or style transfer with aggressive preservation constraints.
- When conditional flat-print normalization is triggered, inspect and accept the `Flat Print Base` before adding UV. Do not proceed if it still looks physically carved, embossed, domed, metallic, wet, or glossy-raised.
- For a listing set, create the accepted `Hero` first. Derive `Angle` and `Detail` from that accepted product identity instead of independently reinventing the product.
- Inspect each result against the acceptance checks in the prompt reference.
- Judge optical material before decorative beauty. If the print is not visible through the raised material, the sidewall/meniscus is missing, or the height difference is not obvious at thumbnail size, reject and correct even when the composition is attractive.
- When one hard condition fails, retry with one targeted correction while repeating all invariants. Do not rewrite the concept or add new elements.
- Stop after two targeted correction attempts. Report any remaining identity, text, logo, or consistency limitation clearly.
