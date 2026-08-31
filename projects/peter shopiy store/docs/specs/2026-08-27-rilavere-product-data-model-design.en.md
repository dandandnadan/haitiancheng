# Rilavere Product Data Model and Controlled Taxonomy Design

**Date:** 2026-08-27  
**Status:** Proposed for merchant review  
**Scope:** Shopify product data, controlled taxonomy, collections, filters, PDP facts, and the Rilavere listing workflow

## 1. Objective

Create an officially supported product-data system that can grow beyond the current 20 products without relying on free-form tags. It must support automated Style, Subject, and Room collections; Color and Size filters; structured PDP content; and strict separation between confirmed, provisional, and pending facts.

Sources are the approved IA v1.0, the live 20-product Rilavere catalog, current theme code, merchant-confirmed product facts, and the supplied 20 × 20 cm backing photograph.

## 2. Non-goals

- No separate Card Image metafield.
- No changes to titles, handles, SKUs, prices, status, or publication during data migration.
- No replacement of Shopify Standard Product Taxonomy.
- No provisional weights or package dimensions in live shipping fields.
- No native Trending algorithm.
- No promise that optional welcome or discount cards are included.
- No live theme publication without preview and approval.

## 3. Locked architecture

| Business concept | Shopify storage |
|---|---|
| Official product nature | Product Category |
| Physical product family | Product type |
| Style | Product metafield |
| Subject | Product metafield |
| Recommended room | Product metafield |
| Color family | Color Family metaobject references |
| Available size | Product metafield, synchronized with Size variants |
| Orientation | Product metafield |
| Mood | Product metafield; exactly three values |
| About / Dimension / Surface / Light | Rich text product metafields |
| Material / Construction / Care | Confirmed-fact product metafields |
| New / Best Sellers / Trending | Operational collections |

Official classification:

- Vendor: Rilavere
- Product type: Framed Relief Artwork
- Product Category: Home & Garden > Decor > Artwork > Posters, Prints, & Visual Artwork > Visual Artwork
- Category GID: gid://shopify/TaxonomyCategory/hg-3-4-2-3

Media rule:

- Shopify media position 1 is the universal homepage, collection, and product-card image.
- The PDP uses the same media order.
- No rilavere.card_image definition is created.

## 4. Fact-state model

| State | Meaning | Destination |
|---|---|---|
| Confirmed | Merchant-confirmed, factory-confirmed, or directly observable | Shopify data and customer copy |
| Provisional | Working estimate expected to be replaced | Internal record only |
| Pending | Unknown or insufficiently evidenced | Empty Shopify field and internal pending list |

Only Confirmed facts can enter customer-facing product data or Shopify shipping calculations.

### 4.1 Confirmed materials

- Raised material: High-transparency resin
- Substrate material: Glass
- Frame material: Wood

Customer sentence:

> High-transparency resin accents on a glass substrate, set in a wood frame.

### 4.2 Confirmed construction

The supplied 20 × 20 cm backing photograph confirms a black backing panel, centered integrated wall-hanging bracket, multiple metal swivel retaining tabs, and a fold-out tabletop support panel.

| Size rule | Display modes | Customer-safe construction |
|---|---|---|
| 20 × 20 cm | Tabletop; Wall | Black backing panel with an integrated wall-hanging bracket and fold-out tabletop stand. |
| Larger than 20 × 20 cm | Wall | Black backing panel with an integrated wall-hanging bracket. No tabletop stand is included. |

The backing-panel material remains Pending.

### 4.3 Confirmed care

> Wipe gently with a dry, soft cloth. Do not use harsh or corrosive solvents. Keep away from damp environments and prolonged direct sunlight. Avoid contact with sharp objects, and handle with care to protect the glass substrate from impact or breakage.

Chinese internal reference:

> 使用干燥柔软的布轻轻擦拭。请勿使用刺激性或腐蚀性溶剂；避免长期处于潮湿环境或阳光直射；避免锐利物体划伤或刺穿画面；搬动时轻拿轻放，防止玻璃基板受到撞击或破碎。

### 4.4 Confirmed package contents

Customer-visible:

- Fully assembled framed artwork
- Four foam corner protectors

Optional welcome or discount cards are internal fulfillment inserts, not customer promises.

### 4.5 Provisional logistics

Assumption: total package length and width are each approximately 5 cm greater than the product's nominal dimensions.

| Product | Provisional footprint | Thickness |
|---|---|---|
| 20 × 20 cm | approximately 25 × 25 cm | product depth + 3–5 cm |
| 30 × 30 cm | approximately 35 × 35 cm | product depth + 3–5 cm |
| 30 × 40 cm | approximately 45 × 35 cm | product depth + 3–5 cm |
| 40 × 40 cm | approximately 45 × 45 cm | product depth + 3–5 cm |

The 20 × 20 cm packaged weight is provisionally 450 g. It is not product net weight and must not be written to Shopify carrier weight until confirmed.

Pending: exact product dimensions and depth, net weights, packed weights, package dimensions, backing material, hanging load rating, and manufacturing tolerances.

## 5. Metafield schema

Namespace: rilavere

### 5.1 Discovery

| Key | Type | Requirement | Collection | Filter |
|---|---|---|---|---|
| style | list.single_line_text_field | required | yes | yes |
| subject | list.single_line_text_field | required | yes | yes |
| room | list.single_line_text_field | required | yes | yes |
| color_family | list.metaobject_reference to Color Family | required | yes | yes |
| available_sizes | list.single_line_text_field | required | optional | yes |
| orientation | single_line_text_field | required | optional | optional |
| mood | list.single_line_text_field | exactly three | no | optional |
| taxonomy_version | single_line_text_field | required | no | no |

Unknown values fail preflight and enter a merchant review queue.

### 5.2 PDP content

| Key | Type |
|---|---|
| about_this_piece | rich_text_field |
| dimension_summary | rich_text_field |
| surface_summary | rich_text_field |
| light_summary | rich_text_field |
| raised_material | single_line_text_field |
| substrate_material | single_line_text_field |
| frame_material | single_line_text_field |
| backing_description | multi_line_text_field |
| display_modes | list.single_line_text_field |
| care_instructions | rich_text_field |
| package_contents | list.single_line_text_field |

Empty optional fields remain hidden.

### 5.3 Editorial references

| Key | Type | Initial state |
|---|---|---|
| related_guide | article_reference | empty until Journal exists |
| behind_the_art | article_reference | empty until Journal exists |
| related_collections | list.collection_reference | after collections exist |
| related_products | list.product_reference | optional |

## 6. Controlled vocabulary v1

### 6.1 Style

Americana; Art Deco; Botanical; Coastal; Contemporary; Fantasy; Rustic; Traditional.

Rules:

- one primary Style listed first;
- maximum two Style values;
- Floral, Wildlife, and Landscape remain Subjects, not Style synonyms.

### 6.2 Subject

Americana & Western; Architecture; Botanical & Floral; Coastal; Faith & Spirituality; Holiday; Landscape; Myth & Fantasy; Symbolic & Inspirational; Wildlife.

Rules:

- at least one and no more than three Subject values;
- exact animals, flowers, buildings, and seasonal objects remain search keywords instead of uncontrolled top-level values.

### 6.3 Room

Bedroom; Dining Room; Entryway; Living Room; Office.

Rules:

- one to three recommended rooms;
- Room is a display recommendation, not a list of mockup backgrounds;
- compact square works can favor Bedroom, Entryway, and Office;
- larger landscape works can favor Living Room and Dining Room.

### 6.4 Color Family

Color Family is a metaobject with label, handle, swatch color, optional swatch image, and sort order.

| Label | Proposed swatch |
|---|---|
| Blue | #3F628B |
| Green | #54715A |
| Gold | #B89146 |
| Red | #9E3D35 |
| White | #F4F1E8 |
| Neutral | #B8AD9D |
| Warm Earth | #9A6848 |
| Purple | #665176 |
| Teal | #2F6E70 |
| Multicolor | approved image later |

### 6.5 Size and orientation

Sizes: 20 × 20 cm; 30 × 30 cm; 30 × 40 cm; 40 × 40 cm.

Orientations: Square; Portrait; Landscape.

Single-size products retain Default Title and use available_sizes for filtering. Multi-size products use a real Size option and synchronize the option values into available_sizes.

### 6.6 Mood

Every product has exactly three common English Mood values. Mood is not a primary navigation Collection in v1.

Allowed current values:

Bold; Brave; Calm; Cheerful; Comforting; Curious; Dramatic; Dreamy; Elegant; Festive; Fresh; Gentle; Graceful; Grounded; Hopeful; Inspiring; Joyful; Lively; Magical; Majestic; Mysterious; Nostalgic; Peaceful; Powerful; Proud; Radiant; Regal; Reverent; Serene; Uplifting; Vibrant; Warm.

## 7. Proposed mapping for the live 20-product catalog

| Product | Style | Subject | Room | Color | Size / Orientation | Mood |
|---|---|---|---|---|---|---|
| Rooted in Light | Contemporary; Botanical | Symbolic & Inspirational; Botanical & Floral | Bedroom; Entryway; Office | Multicolor; Gold; Green | 20 × 20 / Square | Hopeful; Uplifting; Vibrant |
| The Warmest Welcome | Traditional | Holiday | Living Room; Dining Room; Entryway | Red; White; Green; Gold | 40 × 40 / Square | Festive; Nostalgic; Warm |
| All Is Bright | Traditional | Holiday | Living Room; Bedroom; Entryway | Multicolor; Gold; Green | 20 × 20 / Square | Cheerful; Festive; Magical |
| Freedom at Dawn | Americana | Americana & Western; Wildlife; Symbolic & Inspirational | Office; Living Room; Entryway | Red; White; Blue | 20 × 20 / Square | Bold; Inspiring; Proud |
| A Season in Bloom | Botanical | Botanical & Floral; Wildlife | Bedroom; Entryway; Office | Multicolor; Green; Gold | 20 × 20 / Square | Gentle; Joyful; Uplifting |
| A Quiet Light | Traditional | Architecture; Holiday; Faith & Spirituality | Living Room; Bedroom; Entryway | Blue; White; Gold | 30 × 30 / Square | Comforting; Hopeful; Peaceful |
| Red Wings, Winter Light | Traditional | Holiday; Wildlife; Botanical & Floral | Living Room; Dining Room; Entryway | Red; Green; Gold; White | 30 × 40 / Portrait | Festive; Lively; Warm |
| Where We Gather | Coastal; Rustic | Landscape; Coastal | Living Room; Dining Room; Entryway | Blue; Gold; Warm Earth | 30 × 40 / Landscape | Nostalgic; Peaceful; Warm |
| Spirit of the Open Range | Rustic; Americana | Americana & Western; Wildlife; Landscape | Living Room; Office; Entryway | Warm Earth; Purple; Gold | 30 × 30 / Square | Bold; Grounded; Inspiring |
| Steady Through the Storm | Coastal; Contemporary | Coastal; Architecture; Landscape | Living Room; Office; Entryway | Teal; Gold; Neutral | 30 × 30 / Square | Brave; Dramatic; Hopeful |
| Listening to Winter | Contemporary | Wildlife; Landscape | Living Room; Bedroom; Office | White; Gold; Neutral | 30 × 40 / Portrait | Curious; Gentle; Peaceful |
| A Night of Winter Lights | Traditional | Holiday; Landscape; Architecture | Living Room; Dining Room; Entryway | Blue; Gold; Red | 30 × 40 / Landscape | Festive; Magical; Nostalgic |
| Moonlit Tide | Fantasy; Coastal | Myth & Fantasy; Coastal | Bedroom; Office; Entryway | Blue; Teal; Gold | 20 × 20 / Square | Calm; Dreamy; Mysterious |
| Wings in Bloom | Botanical; Contemporary | Botanical & Floral; Wildlife | Living Room; Bedroom; Entryway | White; Blue; Green; Gold | 30 × 40 / Portrait | Gentle; Uplifting; Graceful |
| A Star Over Bethlehem | Traditional | Faith & Spirituality; Holiday | Living Room; Bedroom; Entryway | Blue; Gold; White | 30 × 40 / Portrait | Peaceful; Hopeful; Reverent |
| Under Northern Skies | Contemporary | Wildlife; Landscape | Living Room; Office; Entryway | Blue; Teal; White | 30 × 40 / Portrait | Majestic; Serene; Powerful |
| Nocturne in Bloom | Art Deco; Botanical | Botanical & Floral | Living Room; Bedroom; Office | Blue; Purple; Teal; Gold | 30 × 40 / Portrait | Elegant; Mysterious; Dramatic |
| Gilded Grace | Art Deco | Wildlife | Bedroom; Office; Entryway | Blue; Green; Gold | 20 × 20 / Square | Elegant; Regal; Radiant |
| Blue Morning | Botanical | Botanical & Floral | Bedroom; Entryway; Office | Blue; White; Green | 20 × 20 / Square | Calm; Fresh; Gentle |
| Where the Sun Rests | Rustic | Landscape; Botanical & Floral; Architecture | Living Room; Dining Room; Entryway | Gold; Green; Warm Earth | 30 × 40 / Landscape | Warm; Hopeful; Peaceful |

## 8. Collection policy

- Automated Collections use approved Style, Subject, and Room values.
- Create a navigation Collection when at least three Active products match.
- Below three products, retain the value as a Filter only.
- Strategic exceptions require explicit approval.
- Color and Size remain Filter-first.
- Orientation is not in the initial Filter set.
- Mood remains internal/search data in v1.

Discover:

- New Arrivals: eligible products sorted newest first.
- Best Sellers: eligible products sorted by Shopify best-selling order.
- Trending: manual selection until a metric definition is separately approved.

## 9. Search & Discovery

Search & Discovery is installed. The current local theme contains Dawn-compatible facets and has filtering enabled in the Collection and Search templates.

Recommended filter order:

1. Availability
2. Style
3. Subject
4. Room
5. Color
6. Size
7. Price

After the data migration, the merchant selects these sources in Apps → Search & Discovery → Filters. No Card Image source exists.

## 10. PDP rendering

The current theme supports collapsible Product blocks. Approved dynamic sources:

1. About This Piece
2. Dimension
3. Surface
4. Light
5. Materials & Construction
6. Care

Product facts must be rendered into page HTML before they are treated as public SEO/GEO content. Live theme publication is outside the initial data migration.

## 11. Rilavere listing workflow v2

The current Oresh listing skill will be replaced by a Rilavere workflow:

1. inspect media, sizes, and source records;
2. confirm Rilavere store identity, USD currency, and SKU sequence;
3. produce title, handle, bilingual copy, SEO, three Moods, and media alt text;
4. select Style, Subject, Room, Color, Size, and Orientation only from the approved taxonomy version;
5. block unknown taxonomy values for merchant review;
6. write only Confirmed facts;
7. retain Provisional and Pending logistics internally;
8. upload the universal first image followed by the approved gallery;
9. create a Draft;
10. write Category, product type, metafields, SEO, materials, construction, care, and package contents;
11. verify content, classification, media order, variant behavior, and publication state;
12. require separate approval for Active status and Online Store publication.

## 12. Migration of the current 20 products

Phase 1 is additive:

1. preserve a readback of current product data and tags;
2. create metafield definitions and Color Family entries;
3. write taxonomy version 1.0 and approved classifications;
4. write confirmed material, construction, care, and package-content facts;
5. exclude all provisional logistics;
6. verify product values and collection matches;
7. configure storefront filters;
8. create threshold-qualified automated collections;
9. preserve titles, handles, SKUs, prices, images, status, publication, and legacy CDN filenames.

Old tags remain during Phase 1. Cleanup happens only after filters and Collections are verified.

## 13. Error handling and rollback

- Unknown taxonomy value: reject the product write and queue the value for review.
- Missing required classification: keep a new product Draft.
- Provisional fact in a live payload: fail preflight.
- Existing definition with a conflicting type: stop and inspect; never create a duplicate workaround.
- Partial batch write: preserve successes and retry only verified failures.
- Collection mismatch: disable or remove the condition before deleting any definition.
- Filter mismatch: verify source population before editing product data.
- Theme mismatch: use an unpublished preview; never patch the live theme directly.

## 14. Acceptance criteria

For every migrated product:

- Vendor Rilavere, Product type Framed Relief Artwork, and official Visual Artwork Category remain correct.
- Taxonomy version is 1.0.
- classification values belong to approved sets.
- exactly three Mood values exist.
- materials and construction match the confirmed size rules.
- provisional logistics are absent from Shopify.
- the universal media remains first and featured.
- title, handle, SKU, price, Active status, and publication remain unchanged.

Batch acceptance:

- 20/20 products pass.
- 0 unknown taxonomy values.
- 0 provisional logistics values written.
- automated Collections contain only intended products.
- storefront filters match the underlying metafield data.

## 15. Merchant review points

Approve or revise:

1. Style vocabulary and assignments.
2. Subject vocabulary and assignments.
3. Room recommendations.
4. Color labels and swatches.
5. the three-product navigation Collection threshold.
6. the interpretation that total package length and width are each about 5 cm greater than product dimensions.

Approval of this design authorizes writing an implementation plan, not Shopify mutation.

