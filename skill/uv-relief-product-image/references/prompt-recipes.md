# Prompt Recipes and Acceptance Checks

Read this file whenever generating or revising a UV-relief storefront image.

## Shared image roles

Label images explicitly in every request to the image tool:

- `Image 1`: edit target and content authority.
- Remaining images: material-only references for optically clear or tinted translucent UV varnish, rounded menisci, visible sidewalls, lens-like domes, directional transparent ridges, grooves, refraction, and real product lighting.

Repeat that material references must not contribute subject matter, decorations, framing, or composition.

## Flat Print Base — required for sources with fake depth

Use this normalization pass before the Hero whenever Image 1 already depicts carved wood, embossed metal, raised resin, stained glass, gemstones, sculpted paint, or dense fake glossy highlights.

```text
Use case: style-transfer normalization
Asset type: internal flat printed artwork base
Primary request: preserve Image 1's exact subject, identity, pose, silhouette, composition, orientation, palette, object count, and placement, but show every visual element as pigment printed completely flat on one smooth matte sheet. Source-implied carving, grooves, facets, beads, embossing, highlights, shadows, and material depth are illustration details in the ink only; they create no real surface height.
Presentation: straight-on artwork only, even diffuse scan-like light, no frame, no perspective, no cast shadows, no reflective raised material, no domes, no ridges, no varnish, no glass glare, no metallic or sculptural surface.
Constraints: change only the physical surface interpretation. Preserve the artwork's recognizability and arrangement. Do not simplify, add, remove, crop, stretch, or redesign content.
Avoid: actual carving, actual emboss, relief, sculpture, resin, gloss, wet paint, stained-glass construction, black leadwork, gemstones, domes, beads, contact shadows, sidewalls, highlights indicating real height, frame, props, text, watermark.
```

Accept this base only when its physical surface reads as uniformly flat at every point. For the Hero, label the accepted base as the edit target, label the original source as a content check, and label physical-product photos as material-only references.

## Hero

Use case: `style-transfer`

```text
Asset type: independent-store product hero image
Primary request: transform Image 1 into a convincing photographed framed-glass artwork with selective, crystal-clear or tinted translucent colored UV-varnish relief.
Input roles: Image 1 is the edit target and sole content authority. All other images are material references only; copy no objects, flowers, animals, scenery, or framing from them.
Content invariants: preserve the exact subject identity, pose, expression, silhouette, proportions, composition, orientation, main palette, object count, and object placement. Do not add or remove content.
Physical layer model: first treat every pixel and every source-implied carving, emboss, jewel, wood grain, stained-glass cell, and highlight as pigment printed completely flat beneath glass. Then add a separate selective transparent UV-varnish layer above that print. The varnish must never replace the source pigment with opaque 3D material.
Relief design: create an unmistakable flat-versus-raised composition. Keep roughly 60–75% of the artwork physically flat and without raised varnish; retain the source's printed colors or textures in those areas. Concentrate relief on the main subject and a limited number of existing accents, roughly 25–40% coverage. Convert directional textures into fewer substantial broad transparent rounded ribbons following the original flow. Convert petals, leaves, berries, butterfly wings, jewels, ornaments, and decorative dots into thick convex lens-like domes or water-drop shapes. Use four clear levels: flat print, low lines, medium domes, and high focal ridges; the high forms look several times taller than low lines and show visible sidewalls, overlaps, and valleys.
Optical material: glossy optically transparent or strongly translucent tinted UV varnish firmly attached to glass through a rounded meniscus. The printed color, lines, and texture remain clearly visible through most raised bodies, with mild lens-like magnification or distortion. Thicker areas are more saturated but still transmit light. Each important high form shows a sharp curved surface reflection, a darker saturated refractive rim or visible sidewall, and a short coherent opposite-side contact shadow with dark base occlusion. Small clear edges may show a bright transmitted-light band. Gem-like source objects become smooth unfaceted transparent varnish domes.
Presentation: complete framed product centered on a clean warm-white or light-gray studio background, with a clearly perceptible 12–20 degree off-axis view, a large soft key plus strong directional upper-side raking strip light, at least one major relief edge revealing its physical profile, entire frame visible, artwork not cropped, source aspect ratio preserved inside a square storefront canvas.
Photographic intent: realistic high-end product photography, physically plausible reflections, crisp artwork, clean edges.
Avoid: opaque wood carving, bronze relief, painted clay, ceramic, wax, solid plastic, uniformly colored resin, flat stained-glass panes, invented black leadwork, every colored cell at the same height, one uniformly inflated slab, epoxy flood coat, uniformly wet artwork, shallow engraved bas-relief, equal-depth extrusion, diamond painting, bead embroidery, mosaic, polygonal gem facets, candy, melted plastic, painted white highlight strokes, repeated identical highlights on every strand, perfectly front-on flat lighting, backlit glowing glass, cloudy resin, excessive bubbles, glitter, HDR bloom, halos, starbursts, inconsistent shadow directions, extreme perspective, shallow depth of field, props, extra objects, text, watermark, or interface elements.
```

Frame default: use dark walnut for warm or earthy artwork and matte black for cool or highly saturated artwork. If Image 1 already contains a product frame, keep it and do not add another.

## Shape variants

Add exactly one of the following blocks to every Hero prompt.

### Perfect circle

```text
Product shape: perfect circle. Build one circular glass panel with one thin frame following the circumference. Keep the entire focal subject inside the circular safe area, scale proportionally, and adapt only quiet background or margins. Do not crop the subject, stretch the artwork, add corner decoration, place the circle inside a square frame, or invent hanging chains.
```

### Equal-sided square

```text
Product shape: equal-sided square. Build one square glass panel with four equal sides and one simple square frame. Scale the focal subject proportionally and adapt only quiet background or margins. Do not crop the subject, stretch it, round the product boundary, retain an inner circular product border, or add a second frame.
```

When the user requests both shapes, issue two separate generations from the same edit target and material references. Repeat all content invariants in both prompts. The pair must use the same artwork identity, palette, object count, relief placement, frame finish, and lighting family. Do not ask the image model to render both products in one image.

## Angle

Create only after accepting the Hero. Use the accepted Hero as the primary product-identity reference, with the original artwork as a content check.

```text
Asset type: independent-store angled product gallery image
Primary request: show the exact same accepted framed UV-relief glass artwork from a 28–40 degree oblique viewing angle so the physical rise, rounded menisci, refractive sidewalls, grooves, glass surface, contact shadows, and shifting highlights are unmistakable.
Invariants: identical artwork, identity, composition, colors, frame, relief placement, object count, and dimensions. Change only camera angle and the naturally resulting reflections and perspective.
Presentation: complete product visible on the same clean neutral studio background; moderate depth of field that keeps the whole artwork legible; no props or copy.
Avoid: redesigning the artwork, changing the frame, moving decorations, exaggerating thickness, cropping the frame, or turning the surface into a single resin sheet.
```

## Detail

Create only after accepting the Hero. Choose one representative region containing at least two of: a directional ridge, a rounded dome, a groove, and flat background.

When the user emphasizes strong glass character, crystal clarity, or obvious height, this `Detail` is the required second storefront image and should include enough flat printed field beside the relief for an immediate comparison.

```text
Asset type: independent-store material detail image
Primary request: make a close product-photography detail of the exact same accepted UV-relief artwork, showing printed artwork visibly transmitted through the varnish, mild lens-like magnification, a sharp curved surface reflection, rounded refractive edge or sidewall, dark base occlusion, short coherent contact shadow, clear separation grooves, and distinct low/medium/high relief levels.
Invariants: do not invent, rearrange, or restyle any artwork. The crop must correspond to a real visible area of the accepted product.
Presentation: oblique close view, crisp material detail, neutral studio light, enough surrounding context to locate the crop in the original work.
Avoid: macro abstraction, excessive blur, fake glitter, faceted jewels, bubbles, rough resin, or unrelated decorative content.
```

## Subject-specific translation

- Fur, hair, beards, feathers, and cloth flow: flatten all source strands into the printed layer, then group them into fewer substantial transparent rounded ribbons with readable valleys; preserve face and anatomy; keep skin mostly flat. Never extrude every drawn line into an opaque carving.
- Trees and branches: use continuous directional ridges for trunk and major branches; use separate domes for foliage clusters only where the source supports them.
- Flowers and leaves: keep each petal or leaf distinct, with a smooth center rise and clear gaps.
- Christmas or jeweled scenes: selectively raise ornaments, berries, gifts, foliage groups, and garment accents. Do not make painted lights actually emit light, and do not raise the entire snowy background.
- Portraits: preserve identity and facial structure. Use restrained relief in hair, garments, and accessories; never cover skin with droplets or inflate the face.
- Low-resolution input: simplify into fewer, broader relief forms. Do not hallucinate fine detail.

## Acceptance checks

A result passes only when all hard conditions below are true:

1. The target subject, identity, composition, direction, object count, and major colors still match Image 1.
2. No subject matter from a material reference has leaked into the result.
3. The entire source remains visibly present as a flat printed layer beneath the glass; source-implied wood carving, metal emboss, jewels, or stained glass have not become the product's solid material.
4. Raised areas read as optically clear or strongly translucent tinted UV varnish. Printed color, lines, or texture are visibly transmitted through at least three representative focal raised areas.
5. Every important high-relief form shows the physical cue triad: sharp curved reflection, saturated refractive rim or visible rounded sidewall, and short coherent opposite-side contact shadow with dark base occlusion.
6. Relief is selective and clearly multi-level; approximately 60–75% remains convincingly flat/uncoated-looking, while the main subject and limited accents form a clearly raised 25–40% region. High focal forms appear several times taller than low lines.
7. Directional ridges follow the original texture as broad transparent ribbons, while petals, leaves, berries, wings, and ornaments remain thick lens-like domes with clear grooves and rounded menisci.
8. Highlights and shadows come from one coherent large softbox/raking-light direction and change with surface curvature; they do not resemble painted white marks or repeated identical stripes.
9. The product is fully visible, professionally photographed, and suitable for a storefront.
10. There is no extra text, watermark, duplicated frame, invented decoration, anatomy error, polygonal facet pattern, or dense fake highlight pattern.
11. At normal storefront thumbnail size, the boundary between flat negative space and the raised main subject is immediately visible from sidewall profile, overlap, contact shadow, and refraction—not merely outline contrast.
12. The requested boundary is geometrically correct: a true circle or an equal-sided square, with exactly one matching frame and no nested leftover frame from the source shape.
13. For a two-shape request, the circle and square outputs clearly depict the same artwork and UV-relief design; only the product boundary and necessary quiet-background adaptation differ.

Reject and retry if the result can be mistaken for carved wood, embossed metal, painted ceramic, ordinary stained glass, opaque colored resin, or a flat glossy illustration.

If one condition fails, issue a targeted edit describing that single failure and repeat the invariants. After two failed corrections, stop and explain the remaining limitation.
