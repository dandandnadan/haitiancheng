---
name: creating-rilavere-shopify-listings
description: Use when a Rilavere product needs a Shopify listing prepared, created, classified, verified, activated, or published from local product media and approved business facts.
---

# Creating Rilavere Shopify Listings

## Core principle

Inspect evidence first, classify from the approved taxonomy, and write only confirmed facts. A complete-looking claim is never more important than product truth.

## Workflow

1. Inspect the named product folder, actual media dimensions, size folders, and production records.
2. Read references/product-record.md and build one bilingual dossier.
3. Read references/catalog-taxonomy.md and validate every classification value. Use exactly three Mood values.
4. Read references/product-facts.md. Confirmed facts may enter Shopify; provisional and pending facts remain internal.
5. Read the live Rilavere catalog. Confirm USD, unique Handle/SKU, and the next listing sequence.
6. Present one consolidated preflight and exact planned writes.
7. After approval, read references/shopify-execution.md, upload media, create a Draft, write Category/SEO/Metafields, and verify the live result.

## Non-negotiable rules

- Store and Vendor are Rilavere.
- Product type is Framed Relief Artwork.
- Official Category is Visual Artwork.
- product.media position 1 is the universal homepage, Collection, product-card, and PDP first image.
- Do not create a separate Card Image Metafield.
- Unknown taxonomy values block the write and become proposed_taxonomy_value for merchant review.
- Never put provisional weight or package dimensions in a Shopify payload.
- Preserve successful uploaded URLs when a later upload fails; never silently omit media.
- Draft creation, Active status, and Online Store publication each require separate approval.

## Hard gates

Stop before mutation when the store is not Rilavere, currency is not USD, a SKU or Handle conflicts, required classification is missing, Mood count is not exactly three, a provisional fact appears in the payload, media is incomplete, or the planned external write has not been approved.

## Failure boundary

Keep the completed dossier and verified successful state. Do not retry with fewer fields, weaker validation, missing images, or broader permissions.
