# Two-Shape UV Prompt Recipes

Use these as prompt scaffolds. Fill them with the user's actual brief and the shared art direction; omit unused optional fields. The two stages have different input roles and must never be conflated.

## Stage 1: Text → Square

This is a new generation, not an edit or source-artwork style transfer.

```text
Use case: product-mockup
Asset type: standalone square UV-relief glass-art storefront Hero
Primary request: create original artwork from this text brief, then present it as a professionally photographed selective colored UV-relief glass product: <brief>
Viewer takeaway: <first-second meaning or emotion>
Memorable hook: <one relevant visual device>
Content plan: <subject, action, relationships, fixed object counts, palette, and must-haves>
Input roles: there is no content-authority or edit-target image. Every supplied UV photograph is a material-only reference for translucent colored varnish, rounded relief, grooves, and reflections; copy no subject matter, scenery, decoration, text, framing, or composition from it. Label any user mood reference separately and copy only the requested mood/style cues.
Shared-shape composition: keep every focal element inside a central circular safe area; square corners contain quiet background only; no focal cropping.
Product shape: one equal-sided square glass panel, four straight equal sides, four right-angle corners, and exactly one simple square frame.
Relief design: keep roughly 60–75% physically flat and uncoated-looking; place glossy semi-transparent colored UV varnish on roughly 25–40%, concentrated on the main subject and a few existing accents. Use separated broad directional ridges and distinct rounded domes, several height levels, visible grooves, rounded attached edges, and restrained contact shadows.
Presentation: one complete product only, straight-on orthographic-like camera, true square boundary with no trapezoidal perspective, centered at roughly four-fifths canvas size on a clean warm-white or light-gray studio background. Use raking soft upper-side light to reveal relief without tilting the camera. Entire frame sharp and visible.
Text: <exact copy if required; otherwise no visible text>
Constraints: no extra or missing objects; no crop or stretch; no reference-content leakage; no second product.
Avoid: circle inside the square, rounded product boundary, second frame, off-axis camera, split screen, collage, props, logo, signature, watermark, pseudo-text, uniformly inflated slab, opaque plastic, epoxy flood coat, diamond painting, beads, mosaic, faceted gemstones, candy, dense painted highlight stripes, HDR halo, or arbitrary particles.
```

Inspect the visible result before advancing. If it fails, correct only the specific failure and repeat every hard constraint. The accepted Square becomes the content and UV-layout authority for Stage 2.

## Stage 2: Square → Round

This is a high-preservation edit that creates a new separate image. It is not an independent reinvention.

Before the call, assemble a clean input set. The accepted Square must be the first and only product/content reference. Exclude rejected Square drafts, alternate concepts, and all earlier product attempts; then append only the few required UV material references. If conversation image order is ambiguous, save the accepted Square, reload it with `view_image`, and explicitly label the resulting image as `Image 1`.

```text
Use case: precise-object-edit
Asset type: standalone circular UV-relief glass-art storefront Hero
Primary request: rebuild the accepted Square product as one separate perfect-circle product while preserving the exact artwork identity and selective UV-relief design.
Input roles: Image 1 is the accepted Square and sole authority for content identity, subject, pose/action, expression, direction, palette, object count, object relationships, visual hook, relief coverage map, varnish placement, frame finish, and lighting family. No rejected draft or alternate product image is included. Remaining UV photographs are material-only references; copy no subject matter, scenery, decoration, text, framing, or composition from them.
Change only: replace the square product boundary and its single square frame with one perfect circular glass boundary and one thin circumference-following frame; recompose only quiet background and margins needed to keep the complete focal subject inside the circular safe area.
Preserve: every focal element, count, proportion, color relationship, direction, expression, texture identity, relief-versus-flat placement, relief level, frame material, storefront scale, and lighting family from Image 1.
Product shape: one true circle, full circumference visible, no ellipse, no square backing, no square frame, no rectangular mat, no leftover corner decoration, and no second border.
Relief design: same selective 60–75% flat and 25–40% raised distribution as Image 1; same rounded semi-transparent colored UV ridges and domes, grooves, height hierarchy, curved highlights, and restrained contact shadows.
Presentation: output only the circular product, straight-on orthographic-like camera, centered at roughly four-fifths canvas size on the same clean studio-background family. Use raking soft upper-side light; do not tilt the product or camera.
Constraints: do not crop, stretch, mirror, add, remove, rewrite, or restyle focal content. Do not show Image 1, the Square product, or a before/after comparison anywhere in the output.
Avoid: oval boundary, square backing, nested frames, perspective tilt, collage, split screen, props, text drift, logo, signature, watermark, reference-content leakage, or changed UV placement.
```

## Pair acceptance

Reject the pair if any answer is no:

1. Are there two separately generated images, with exactly one product in each?
2. Is Square visibly equal-sided and Round visibly a true circle under a front-on camera?
3. Would a viewer identify both as the same artwork without reading the labels?
4. Are subject identity, object count, palette, focal hook, frame finish, lighting family, and relief map locked across both?
5. Is all critical content intact, with only quiet background or margins adapted for the circle?
6. Does both material read as selective translucent colored UV varnish rather than generic embossing or opaque resin?

Correct the failing output only. Never combine the files as part of correction or delivery.
