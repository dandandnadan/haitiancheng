# Rilavere Product Record

Read this reference whenever drafting or reviewing a Rilavere listing.

## Evidence states

- Confirmed: merchant-confirmed, factory-confirmed, or directly observable without inference.
- Provisional: internal estimate expected to be replaced; never write to Shopify.
- Pending: unknown or insufficiently evidenced; keep the Shopify field empty.

## Dossier schema

    source_folder:
    pattern:
    public_title:
    handle:
    vendor: Rilavere
    product_type: Framed Relief Artwork
    official_category: Visual Artwork
    classification:
      style: []
      subject: []
      room: []
      color_family: []
      available_sizes: []
      orientation:
      mood: []
      taxonomy_version: "1.0"
    description_en:
    description_zh_review:
    seo_title_en:
    seo_description_en:
    pdp_content:
      about_this_piece:
      dimension_summary:
      surface_summary:
      light_summary:
    confirmed_facts: []
    provisional_facts: []
    pending_facts: []
    variants: []
    media: []
    shopify_action: DRAFT

## Size and price

| Folder size | Code | USD price |
|---|---:|---:|
| 20x20 | 2020 | 39.90 |
| 30x30 | 3030 | 45.90 |
| 30x40 | 3040 | 49.90 |
| 40x40 | 4040 | 59.90 |

If recognized size folders exist, enable only those sizes. If no recognized size exists anywhere in the product folder, use the approved global size set. A current explicit user price overrides the table.

Single-size products use Default Title and store size in rilavere.available_sizes. Multi-size products use a real Size option and synchronize all variant values to available_sizes.

## SKU

    Pt-FDH-<listing-sequence>-<size-code>

Determine the next sequence from live SKUs and approved local records. Never recycle a gap automatically. Style, Subject, Room, and Color never enter the SKU.

## Copy

- Title: short, evocative, and pattern-led.
- Description: artwork idea, observable dimensional behavior, then confirmed details.
- PDP content: each artwork gets distinct About, Dimension, Surface, and Light copy.
- SEO may include subject, wall art, size, and Rilavere without bloating the display title.

## Media

- Inspect actual pixels.
- Local card and gallery folders may remain separate production roles.
- Shopify upload order uses the merchant-approved universal cover first, then the numbered gallery.
- product.media position 1 must be verified as featured.
- Write concise English Alt text for every image.
- Never invent unseen frame sides, back construction, hanging hardware, scale, or packaging in media.
