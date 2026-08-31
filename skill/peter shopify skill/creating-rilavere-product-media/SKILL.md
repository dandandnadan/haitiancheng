---
name: creating-rilavere-product-media
description: "Use when creating or revising Rilavere Shopify card scenes, product-detail galleries, size or shape variant media, or consistent image sets from uneven photography or mislabeled HEIC-as-JPG sources."
---

# Creating Rilavere Product Media

## Overview

Separate **source truth**, **surface role**, and **final art direction**. Source photos prove product identity; they are not automatically finished ecommerce assets.

**REQUIRED SUB-SKILL:** Use `imagegen` for generated scenes, background replacement, compositing, or lighting edits.

## Non-Negotiable Rilavere Rules

These rules override generic Shopify guidance, Dawn defaults, and `DESIGN.md` square-media defaults unless the user explicitly changes them in the current request:

- Homepage/collection card media and PDP gallery media are separate deliverables. Card default is 4:5; gallery default is 1:1. Never solve both with one shared hero. Treat Dawn's shared featured-media behavior as an integration gap; use a dedicated card-image metafield after separate approval.
- Life Tree's primary card for 20 × 20 cm is tabletop. One small wall scene is secondary. Life Tree 30 × 30 cm and 40 × 40 cm use separate wall scenes.
- Use `01-[图片定位]` inside product/variant `card/` and `gallery/` directories. Do not substitute slug-heavy filenames.
- Add no visible captions, size labels, badges, provenance marks, or explanatory text inside media unless requested.
- Raw photos with unrelated backgrounds, light, or perspective are identity references, not final deliverables.
- For unreadable HEIC/HEIF, start with ONE best candidate. Decode another only for a named unresolved feature or required angle. Stop as soon as identity is established; never convert the whole folder by default.

## Workflow

1. Build a product/variant profile with confirmed size, shape, orientation, display modes, material, frame, and identity references. Read [references/product-profile.md](references/product-profile.md).
2. Define card and gallery assets separately. Read [references/media-architecture.md](references/media-architecture.md).
3. Choose the minimum front, angle, and macro identity anchors; preserve originals.
4. Create one card proof and the first three gallery proofs before expanding scenes.
5. Generate assets separately, preserve product invariants, save accepted outputs to the workspace, and archive approved predecessors.
6. Review the set together. Read [references/production-and-qa.md](references/production-and-qa.md) and fix system or scale failures before completion.

## Hard Gates

- Do not reuse a lifestyle image across sizes or display modes when it makes a scale claim.
- Do not turn a small tabletop product into large wall art, or shrink a product until it is unreadable; use camera crop to balance credibility and clarity.
- Do not invent materials, relief geometry, frame structure, stands, hardware, or unseen sides.
- Do not upload to Shopify, publish a theme, or change live metafields without separate authorization.

Reject the plan before generation when every deliverable has one ratio, the card and PDP hero resolve to the same asset, raw background clutter remains in final images, filenames violate `01-[图片定位]`, or decoding includes sources without a specific reference need.

## Delivery

Report paths, prompts, provenance, checks, and unresolved facts. Stop for approval before theme integration or Skill-wide rule changes.
