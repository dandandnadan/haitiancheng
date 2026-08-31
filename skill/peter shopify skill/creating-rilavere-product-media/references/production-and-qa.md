# Production and QA

## Source Handling

1. Detect real formats from file content when extensions are unreliable.
2. Keep originals untouched.
3. Decode one best candidate first. Decode another only to resolve a named missing feature or required angle. Stop immediately when product identity is sufficient. Do not batch-convert the folder or build a conversion subsystem for a one-product task.
4. Separate product facts from background color cast, reflections, camera distortion, and clutter.
5. Use the strongest front, angle, and macro images as identity anchors.

## Generation

- Use one built-in imagegen call per distinct asset.
- Label every input role: immutable identity, angle/material reference, style reference, or edit target.
- Lock artwork structure, color placement, silhouette, frame, relief distribution, and confirmed material traits in every prompt.
- Normalize final background, color temperature, shadow, camera language, and decor across the set. Do not ship raw photos merely because they are real.
- For scale scenes, balance plausibility and card readability with camera framing. Reject an image that implies another size category.
- Start with a card proof and front/angle/macro proofs; expand only after the visual system holds.

## Stop Conditions

Stop and request more evidence when sources conflict, the requested angle is unseen, the product is clipped or obscured, display mode is unknown, or repeated generations alter identity. Do not guess.

## Visual QA

Review all outputs together, not one by one only:

- card ratio is consistent with the destination grid;
- gallery ratio and order match the product page;
- background, color temperature, light direction, shadow, and framing form one visual family;
- product shape, artwork, frame, relief, and material match references;
- usage and scale match the exact variant;
- no text, watermark, people, competing artwork, invented hardware, or unsupported claims;
- no visible media captions, size labels, badges, or explanatory copy unless requested;
- product remains readable at mobile card size;
- generated scenes are distinct compositions, not duplicated templates.

## Mechanical QA

- true file format matches extension;
- sRGB/RGB or RGBA;
- each file is below Shopify's upload limit;
- short edge is adequate for its surface without pointless upscaling;
- numbered files follow `01-[图片定位]` inside `card/` and `gallery/`;
- final project-bound assets are copied from the generated-images cache into the workspace.

## Handoff

Report final paths, prompts, source/generated provenance, dimensions, file sizes, archived predecessors, and any remaining uncertainty. Theme integration is a separate authorized step.
