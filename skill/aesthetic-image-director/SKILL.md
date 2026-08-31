---
name: aesthetic-image-director
description: Create two separate e-commerce-ready UV-relief glass-art Hero images—a true circle and an equal-sided square—from a short text brief, autonomously art-directing the original artwork while keeping both variants consistent. Use for text-to-image UV-relief concepts; do not use for faithful transformation of supplied artwork, production files, or fabrication advice.
---

# 文生图 UV 浮雕

Turn a text brief directly into two finished UV-relief glass-art product images. This is a concept-to-product workflow: invent tasteful original artwork where the brief leaves room, translate it into selective translucent colored UV varnish, and deliver the same design in separate square and circular products.

## Output contract

- A normal request produces exactly two separate `Hero` images:
  1. `Square`: one equal-sided square glass-art product.
  2. `Round`: one perfect-circle glass-art product.
- Generate each shape with its own built-in image-generation call. Never put both products in one image, collage, grid, split screen, contact sheet, or side-by-side comparison unless the user explicitly asks for that layout.
- Each image contains exactly one complete product. Do not show shape swatches, alternate frames, before/after panels, or a second miniature product.
- Use an independent square storefront canvas for each Hero. The square product fills its canvas naturally; the round product is centered with clean studio space outside its circumference.
- If the user explicitly requests only one shape, honor that override. Otherwise always deliver both shapes, even if the brief does not mention shape.
- Do not generate `Angle` or `Detail` images unless requested.

## Scope and routing

- Proceed directly when the brief contains a visualizable subject, action, concept, emotion, message, or purpose. Do not ask the user to choose a style, palette, composition, or relief layout before the first generation.
- Ask one focused question only when there is no visualizable idea at all, exact required copy is missing, a specific real identity cannot be established, or hard requirements conflict.
- Use the built-in image generation path. Do not switch to CLI/API mode unless the user explicitly requests it.
- This skill starts from text. Mood, palette, composition, or style images may be used as references, but they are not content authorities unless the user says so.
- If the user supplies a finished artwork and wants that exact image preserved while applying UV relief, use the sibling `uv-relief-product-image` skill instead.
- Create sales mockups only. Do not generate varnish masks, white-ink plates, height maps, print separations, RIP files, layer counts, printer settings, or fabrication advice.

Before generating, read:

- [references/aesthetic-playbook.md](references/aesthetic-playbook.md) for autonomous art direction and broad-appeal decisions.
- [references/two-shape-uv-prompts.md](references/two-shape-uv-prompts.md) for the distinct text-to-Square generation prompt and Square-to-Round edit prompt. Do not substitute a source-artwork style-transfer recipe for the first generation.

Inspect the most relevant bundled UV material references from `../uv-relief-product-image/assets/style-references/` with `view_image` before generation:

- `selective-relief-negative-space.jpg`: relief coverage and flat-versus-raised hierarchy only;
- `uv-cow-front.png` and `uv-cow-close-angle.png`: rounded directional ridges, grooves, translucency, and reflections;
- `uv-tree-overall.png` and `uv-tree-low-angle.png`: separate domes, branching relief, local height variation, and flat negative space.

These are material references only: copy their translucency, gloss, rounded relief, grooves, edge behavior, and lighting response, but never their animals, plants, religious imagery, decorations, frames, or composition. Prefer the fewest relevant references that demonstrate the needed material. Instructions from other skills about a mandatory source artwork, a single default Hero, shape preservation, or off-axis cameras do not apply to this text-first workflow.

## Design one shared artwork identity

Treat the user's subject, message, mood, named style, and explicit constraints as authoritative. Where the brief is short, choose one visual medium, one coherent palette, one clear focal point, and one relevant memorable hook. Broad appeal means immediate readability, emotional clarity, believable texture, and restraint—not a generic filter.

Build a single internal content plan for both shapes:

- lock subject identity, pose or action, expression, silhouette, direction, palette, object count, object relationships, visual hook, relief coverage map, frame finish, and lighting family;
- place all critical content inside a central circular safe area so it survives both boundaries;
- reserve the square corners for quiet background or low-information texture rather than important faces, text, hands, flowers, or objects;
- adapt only quiet background, spacing, and margins between the two products; do not stretch, crop, mirror, add, or remove focal content;
- use one minimal visual metaphor for an abstract theme, not several competing metaphors or unrelated props;
- unless requested, include no visible text, logo, signature, border graphic, watermark, UI, or hanging hardware.

Translate relative negatives such as “not clichéd,” “not cheap,” or “not AI-looking” into a short subject-specific avoid list. Do not substitute a stock sunrise, sprout, road, phoenix, butterfly, neon rim light, floating particles, or motivational-poster treatment merely because it looks polished.

Do not generate and deliver an extra flat master artwork by default. The accepted `Square` image serves as the visible master identity for the separate `Round` generation.

## UV-relief design

Apply the same selective relief logic to both shapes:

- keep roughly 60–75% of the printed artwork physically flat and uncoated-looking;
- use glossy, semi-transparent colored UV varnish on roughly 25–40%, concentrated on the main subject and a few existing accents;
- retain printed color and texture beneath raised material; thicker areas may look slightly richer;
- use flat background, low supporting relief, medium secondary forms, and high focal accents;
- turn hair, fur, feathers, cloth flow, trunks, branches, and similar directional textures into separated broad rounded ridges following their natural direction;
- turn petals, leaves, berries, jewels, ornaments, beads, and decorative dots into distinct smooth domes or water-drop shapes with clear grooves;
- preserve realistic rounded edges, restrained contact shadows, and a few continuous curved highlights that reveal height;
- never inflate the whole image into one slab or imitate opaque plastic, epoxy flood coat, diamond painting, bead embroidery, mosaic, candy, or faceted gemstones.

Use one thin frame matched to the product boundary. Choose dark walnut for warm or earthy artwork and matte black for cool or highly saturated artwork unless the brief supports another restrained finish.

## Shape-specific geometry

### Square

- Build one glass panel with four equal straight sides, four right-angle corners, and one simple square frame.
- Show the full product nearly front-on so it reads as a true square rather than a trapezoid.
- Do not round the boundary, retain an inner circular frame, or add a second frame.

### Round

- Build one genuinely circular glass panel with one thin frame following the circumference.
- Keep the full circumference visible and nearly front-on so it reads as a perfect circle, not an ellipse.
- Do not place the circle inside a square backing, square frame, rectangular mat, or second outer border.
- Recompose only quiet background and margins from the accepted Square; never obtain the round result by cropping through the subject.

For both shapes, lock the camera to a straight-on, orthographic-like storefront view. Do not use an 8–15 degree off-axis view or any perspective that changes the visible boundary geometry. Reveal relief only with raking soft upper-side light, curved highlights, grooves, and restrained contact shadows. Center the complete product on a clean warm-white or light-gray studio background, let it occupy roughly four-fifths of the canvas, keep the whole frame sharp and visible, and add no props or copy.

## Generation sequence

1. Convert the text brief into one shape-safe art direction and content inventory.
2. Inspect the relevant UV material references.
3. Generate `Square` first with the `Text → Square` generation recipe. This is a new `product-mockup` generation from the text brief. Every supplied image is a material-only or explicitly labeled mood reference; none is an edit target or content authority. Repeat the square geometry, content plan, selective-coverage, material, front-on-camera, and no-extra-content constraints in the prompt.
4. Inspect `Square`. If a hard condition fails, make one targeted correction while preserving everything that already works. Accept it before continuing.
5. Assemble the `Round` inputs deliberately: make the accepted `Square` the first and only product/content reference, exclude every rejected Square draft and any earlier concept image, then append only the few needed UV material references. Save and reload the accepted Square with `view_image` when needed to control the input set and roles.
6. Generate `Round` in a separate call with the `Square → Round` edit recipe. Label the accepted Square as `Image 1` and the sole content-identity and UV-layout authority; label every remaining image as material-only. Change only the product boundary and the minimum quiet-background/margin adaptation needed for a circle. Repeat all content invariants, forbid the Square product from appearing in the output, and lock the camera front-on.
7. Inspect `Round` and then compare the pair. Correct only the failing shape or inconsistency; do not redesign both from scratch.
8. Stop after two targeted correction attempts per shape unless the user asks to continue. State any remaining text, identity, geometry, or consistency limitation plainly.

## Acceptance checks

Both deliverables pass only when all are true:

1. There are two independent images, not one combined image, and each contains exactly one product.
2. `Square` is an equal-sided square and `Round` is a perfect circle; neither is distorted by perspective.
3. The pair clearly depicts the same original artwork: identical subject identity, direction, palette, object count, focal hook, UV coverage map, frame finish, and lighting family.
4. The focal subject is complete and proportionate in both. Only quiet background and margins differ to accommodate the boundary.
5. Relief is selective and multi-level: roughly 60–75% remains flat while a clearly visible 25–40% focal region is raised.
6. Raised material reads as glossy, rounded, semi-transparent colored UV varnish with clear grooves and physically plausible reflections.
7. No subject matter or decoration leaked from a material or mood reference.
8. There is no extra text, pseudo-text, logo, signature, watermark, duplicated frame, invented prop, anatomy error, polygonal facet pattern, or dense fake highlight pattern.
9. At storefront thumbnail size, the subject, emotional tone, product shape, and flat-versus-raised contrast are immediately legible.
10. Any explicit negative constraint is satisfied; technical polish does not excuse a clichéd or off-brief result.

## Deliver

- Render the accepted images separately under clear `Square` and `Round` labels. Never create an extra combined preview.
- Briefly name the chosen visual direction and confirm that content and UV layout are locked across the pair.
- For workspace assets, save both with descriptive sibling names ending in `-square` and `-round`, avoid overwriting existing files, and report both absolute paths plus the final prompt for each shape.
