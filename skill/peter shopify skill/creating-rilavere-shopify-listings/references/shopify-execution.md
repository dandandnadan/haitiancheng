# Shopify Execution for Rilavere Listings

Read this reference only for Shopify creation, update, activation, publication, or live verification.

## Preflight

1. Read connected shop information. Require Rilavere and USD.
2. Search the live catalog for title, Handle, and SKU conflicts.
3. Validate classification against taxonomy_version 1.0.
4. Require Style, Subject, Room, Color, Size, Orientation, and exactly three Mood values.
5. Scan the payload for provisional or estimated logistics.
6. Present bilingual copy, PDP content, classification, variants, media order, confirmed facts, pending facts, and exact writes.
7. Obtain explicit approval immediately before mutation.

## GraphQL workflow

For fields unavailable in dedicated tools:

1. inspect Mutation and exact input types with graphql_schema;
2. construct the smallest operation;
3. validate with validate_graphql_codeblocks;
4. execute only the approved write;
5. perform an independent live readback.

Always check isError before interpreting missing data. The connector first parameter is limited to 50.

## Draft creation

- Vendor: Rilavere
- Product type: Framed Relief Artwork
- Official Category: Visual Artwork
- Status: DRAFT
- Inventory remains untracked until confirmed.
- Physical shipping and tax remain enabled.
- Upload the universal first image first; verify product.media position 1 and featured media.

Write the approved Metafields in namespace rilavere:

- classification and taxonomy_version;
- About, Dimension, Surface, Light;
- 3 mm tempered glass, UV-cured colour ink, clear UV varnish, Wood;
- size-specific backing and display modes;
- Care and confirmed Package contents.

Do not write provisional weight or package dimensions.

## Verification

Compare the live product with the approved dossier:

- title, Handle, Vendor, Product type, official Category;
- status and Online Store URL;
- variant count, price, SKU, shipping, tax, inventory behavior;
- media count, order, featured image, and Alt text;
- all target Metafields using semantic JSON comparison;
- exactly three Mood values;
- zero provisional logistics fields.

## Separate approval gates

- Draft creation is one approval.
- Active status is a separate approval.
- Online Store publication is a separate approval.

An Active-only request must not call publishablePublish. An explicit Online Store publication request must identify the publication, validate the mutation, publish only approved product IDs, and read back publishedOnPublication plus onlineStoreUrl.

## Failure boundaries

- Store/currency mismatch: stop.
- Duplicate SKU/Handle: stop.
- Unknown taxonomy value: stop and request taxonomy review.
- Upload failure: preserve successful URLs and retry only the failed file.
- Partial write: verify successes, report exact errors, and do not widen scope.
- Verification mismatch: keep or return the product to the safest authorized state and request approval before corrective writes.
