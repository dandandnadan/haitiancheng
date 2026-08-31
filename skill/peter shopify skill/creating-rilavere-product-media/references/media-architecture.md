# Media Architecture

## One Surface, One Job

| Surface | Default role | Default ratio | Notes |
|---|---|---|---|
| Homepage / collection card | Lifestyle scene that earns the click | 4:5 | Keep cards consistent within one grid. Change only when the user explicitly changes this project rule. |
| Card hover | Alternate scene or angle | Match card | Never hide essential information only on hover; touch devices have no reliable hover. |
| Product gallery | Product identification, proof, then context | 1:1 | Change only when the user explicitly changes this project rule. |

Shopify's 2048 × 2048 guidance applies to square images; it is not a platform-wide ratio requirement. Confirm the theme's `image_ratio`, `media_fit`, and gallery behavior before fixing dimensions.

Existing `DESIGN.md` or Dawn square defaults do not override the approved 4:5-card / 1:1-gallery split.

## Shopify Data Split

Dawn normally uses product featured media for both cards and the product gallery. When cards need a scene but the gallery must open on a clean product view:

- Store the card scene in `custom.card_image`.
- Optionally store a matching hover asset in `custom.card_hover_image`.
- Keep the product media gallery ordered independently.
- Theme cards should use the metafield when present and fall back to native featured media.

Do not implement metafields or theme code until the user approves both the images and the theme change.

## File Layout and Naming

Directories carry product and variant identity; filenames carry order and role:

```text
<product>/<variant>/
├─ card/
│  ├─ 01-首页场景.png
│  └─ 02-首页悬停.png
└─ gallery/
   ├─ 01-正面展示.png
   ├─ 02-45度展示.png
   ├─ 03-浮雕微距.png
   ├─ 04-主场景.png
   ├─ 05-卧室场景.png
   ├─ 06-阅读角场景.png
   └─ 07-侧光近景.png
```

Use `01-[图片定位]`; do not replace this user convention with slug-heavy filenames unless requested.

## Gallery Order

Default sequence: identify → prove → contextualize.

1. Clean front product view.
2. Angle showing depth and frame.
3. Macro showing relief and material.
4–7. Usage- and size-appropriate scenes.

The number and labels can change when product facts require it; preserve the role order.
