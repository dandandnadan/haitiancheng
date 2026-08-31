# Rilavere Shopify Draft Preflight

**Store:** Rilavere (`rilavere.com`; formerly `wm32sa-md.myshopify.com`)  
**Currency:** USD  
**Existing products:** 0  
**Planned status:** DRAFT only  
**Vendor:** Rilavere  
**Product type:** Framed Relief Artwork  
**Inventory:** untracked until stock policy and quantity are confirmed  
**Collections:** none  

## Exact planned writes after approval

1. Upload 88 approved local gallery images to Shopify CDN.
2. Create 13 products as `DRAFT`, each with one default variant, approved price/SKU, English HTML description, tags, and media.
3. Update each product handle and SEO using validated `productUpdate(product: ProductUpdateInput)`.
4. Update each default variant using validated `productVariantsBulkUpdate`: `requiresShipping=true`, `taxable=true`, `inventoryPolicy=DENY`, `tracked=false`.
5. Read back and verify all 13 products. No inventory quantity, collection, theme, metafield, or activation write is included.

## Catalog summary

| Seq | Source pattern | Public title | Handle | Size | Price | SKU | PDP media |
|---:|---|---|---|---|---:|---|---:|
| 01 | 生命树 | Rooted in Light | `rooted-in-light` | 20×20 cm | $39.90 | `Pt-FDH-01-2020` | 8 |
| 02 | 圣诞老人 | The Warmest Welcome | `the-warmest-welcome` | 40×40 cm | $59.90 | `Pt-FDH-02-4040` | 7 |
| 03 | 圣诞树 | All Is Bright | `all-is-bright` | 20×20 cm | $39.90 | `Pt-FDH-03-2020` | 7 |
| 04 | 白头鹰 | Freedom at Dawn | `freedom-at-dawn` | 20×20 cm | $39.90 | `Pt-FDH-04-2020` | 7 |
| 05 | 帝王蝶花环 | A Season in Bloom | `a-season-in-bloom` | 20×20 cm | $39.90 | `Pt-FDH-05-2020` | 7 |
| 06 | 冬夜教堂 | A Quiet Light | `a-quiet-light` | 30×30 cm | $45.90 | `Pt-FDH-06-3030` | 7 |
| 07 | 红雀圣诞树 | Red Wings, Winter Light | `red-wings-winter-light` | 30×40 cm | $49.90 | `Pt-FDH-07-3040` | 7 |
| 08 | 湖畔码头家庭路牌 | Where We Gather | `where-we-gather` | 40×30 cm | $49.90 | `Pt-FDH-08-3040` | 7 |
| 09 | 落日野牛 | Spirit of the Open Range | `spirit-of-the-open-range` | 30×30 cm | $45.90 | `Pt-FDH-09-3030` | 7 |
| 10 | 怒海灯塔 | Steady Through the Storm | `steady-through-the-storm` | 30×30 cm | $45.90 | `Pt-FDH-10-3030` | 7 |
| 11 | 雪林白桦狐 | Listening to Winter | `listening-to-winter` | 30×40 cm | $49.90 | `Pt-FDH-11-3040` | 7 |
| 12 | 雪夜摩天轮马车 | A Night of Winter Lights | `a-night-of-winter-lights` | 40×30 cm | $49.90 | `Pt-FDH-12-3040` | 3 |
| 13 | 月光美人鱼 | Moonlit Tide | `moonlit-tide` | 20×20 cm | $39.90 | `Pt-FDH-13-2020` | 7 |

---

## 01 — Rooted in Light

**English customer description**

A tree in full bloom gathers the colors of every season into one radiant canopy. *Rooted in Light* is a compact study in growth, renewal, and the quiet energy of life unfolding.

Light-catching raised accents give the branches and leaves a shifting sense of depth, revealing new details as the light and viewing angle change. Set in a black wood frame, its intimate scale brings a concentrated note of color to a shelf, bedside table, reading corner, or small wall.

**Details:** 7.9 × 7.9 in / 20 × 20 cm; black wood frame; fixed back panel with built-in hanging hole; package includes the artwork, wood frame, and fixed back panel.

**中文核对**

一棵盛放的生命之树，将四季色彩汇聚成绚丽树冠。《扎根于光》以小巧尺幅描绘生长、焕新，以及生命舒展时所蕴含的安静力量。捕捉光线的立体点缀为枝叶带来随光线与视角变化的层次。作品采用黑色木框，适合书架、床头柜、阅读角或小幅挂墙。

**SEO:** `Rooted in Light | Colorful Tree of Life Wall Art | Rilavere`  
`Discover Rooted in Light, a colorful 7.9-inch Tree of Life artwork in a black wood frame, finished with light-catching raised accents.`  
中文：彩色生命树作品，黑色木框，以捕捉光线的立体点缀呈现丰富层次。

**Tags:** Tree of Life; Nature; Hopeful; Uplifting; Vibrant; Square; Small Format; Wall Art; Tabletop Decor; Black Frame; Multicolor.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Rooted in Light, a colorful Tree of Life artwork in a black wood frame. / 《扎根于光》正面展示：黑色木框中的彩色生命树作品。
2. `gallery/02-45度展示.png` — 45-degree view of Rooted in Light showing the black wood frame and raised surface details. / 《扎根于光》45 度展示，可见黑色木框和画面凸起细节。
3. `gallery/03-浮雕微距.png` — Close-up of colorful light-catching raised accents across the branches of Rooted in Light. / 《扎根于光》枝干上的彩色捕光立体点缀微距。
4. `card/01-首页场景.png` — Rooted in Light displayed on a dark wood console beside a ceramic vase in warm natural light. / 《扎根于光》在暖色自然光下陈列于深色木质边柜，旁有陶瓷花瓶。
5. `gallery/04-主场景.png` — Rooted in Light displayed on a dark wood console against a warm neutral wall. / 《扎根于光》陈列在暖色墙面前的深色木质边柜上。
6. `gallery/05-卧室场景.png` — Rooted in Light displayed on a bedside table in a softly lit neutral bedroom. / 《扎根于光》陈列在柔和中性色卧室的床头柜上。
7. `gallery/06-阅读角场景.png` — Rooted in Light hanging as a small artwork in a warm reading corner. / 《扎根于光》作为小幅作品悬挂在温暖的阅读角。
8. `gallery/07-侧光近景.png` — Side-lit view of Rooted in Light revealing depth and gloss across the colorful tree. / 《扎根于光》侧光展示，呈现彩色树冠的深度与光泽。

---

## 02 — The Warmest Welcome

**English customer description**

Christmas arrives in a familiar, generous face. *The Warmest Welcome* surrounds Santa with holly, ornaments, candy canes, and winter sparkle, turning a classic holiday portrait into a richly layered focal point.

Light-catching raised accents bring changing depth to the beard, greenery, and ornaments as the room light shifts. Set in a black wood frame, the generous square format creates a warm festive presence on the wall.

**Details:** 15.7 × 15.7 in / 40 × 40 cm; black wood frame.

**中文核对**

熟悉而亲切的圣诞老人，被冬青、彩球、糖果杖与节日光彩环绕。《最温暖的迎接》把经典节日肖像转化为层次丰富的视觉中心。捕捉光线的立体点缀让胡须、绿叶与饰品在不同光线下呈现变化的深度；黑色木框和较大的方形尺幅适合节日墙面陈列。

**SEO:** `The Warmest Welcome | Santa Claus Wall Art | Rilavere`  
`A richly detailed 15.7-inch Santa portrait in a black wood frame, finished with light-catching raised accents for festive depth and warmth.`  
中文：15.7 英寸圣诞老人肖像，黑色木框，立体捕光细节营造温暖节日氛围。

**Tags:** Santa Claus; Christmas; Holiday; Warm; Festive; Nostalgic; Square; Medium Format; Wall Art; Black Frame; Red; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of The Warmest Welcome, a Santa Claus portrait in a black wood frame. / 《最温暖的迎接》正面展示：黑色木框中的圣诞老人肖像。
2. `gallery/02-侧光展示.png` — Side-lit view of The Warmest Welcome showing depth across Santa's portrait and holiday details. / 《最温暖的迎接》侧光展示，呈现圣诞老人肖像和节日细节的层次。
3. `gallery/03-浮雕微距.png` — Close-up of light-catching raised accents on Santa's beard, holly, and ornaments. / 圣诞老人胡须、冬青与饰品上的捕光立体点缀微距。
4. `gallery/04-壁炉节日场景.png` — The Warmest Welcome displayed above a decorated fireplace in a winter living room. / 《最温暖的迎接》陈列在冬日客厅的节日壁炉上方。
5. `gallery/05-节日餐厅场景.png` — The Warmest Welcome displayed in an elegant Christmas dining room. / 《最温暖的迎接》陈列在雅致的圣诞餐厅中。
6. `gallery/06-冬日走廊场景.png` — The Warmest Welcome hanging in a dark green winter hallway. / 《最温暖的迎接》悬挂在深绿色冬日走廊中。
7. `gallery/07-灯串侧光近景.png` — Close side-lit view of The Warmest Welcome framed by warm holiday lights. / 《最温暖的迎接》在暖色节日灯串旁的侧光近景。

---

## 03 — All Is Bright

**English customer description**

Color gathers from gift boxes to golden star in a snow-covered village. *All Is Bright* celebrates the anticipation of Christmas through a tree filled with vivid ornaments and small moments of wonder.

Light-catching raised accents bring dimension to the branches, decorations, and gifts. Set in a black wood frame, the compact square format works beautifully on a tabletop or as a small seasonal wall piece.

**Details:** 7.9 × 7.9 in / 20 × 20 cm; black wood frame.

**中文核对**

从树下礼物到金色树顶星，色彩在雪中村庄里层层聚拢。《明亮如愿》以挂满彩色饰品的圣诞树表达节日期待与细小惊喜。捕捉光线的立体点缀让枝叶、装饰和礼物更具层次；黑色木框和小巧方形尺幅适合桌面或小幅节日挂墙。

**SEO:** `All Is Bright | Colorful Christmas Tree Wall Art | Rilavere`  
`A colorful 7.9-inch Christmas tree artwork in a black wood frame, with light-catching raised accents across ornaments, branches, and gifts.`  
中文：7.9 英寸彩色圣诞树作品，黑色木框，饰品、枝叶和礼物具有捕光立体层次。

**Tags:** Christmas Tree; Winter; Gifts; Festive; Cheerful; Magical; Square; Small Format; Tabletop Decor; Wall Art; Black Frame; Multicolor.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of All Is Bright, a colorful Christmas tree artwork in a black wood frame. / 《明亮如愿》正面展示：黑色木框中的彩色圣诞树作品。
2. `gallery/02-45度展示.png` — 45-degree view of All Is Bright showing the frame and dimensional holiday details. / 《明亮如愿》45 度展示，可见画框和立体节日细节。
3. `gallery/03-浮雕微距.png` — Close-up of colorful ornaments, gifts, and light-catching raised accents on All Is Bright. / 《明亮如愿》的彩色饰品、礼物和捕光立体点缀微距。
4. `gallery/04-桌面主场景.png` — All Is Bright displayed as a compact tabletop artwork beside a winter window. / 《明亮如愿》作为小幅桌面作品陈列在冬日窗边。
5. `gallery/05-小幅上墙场景.png` — All Is Bright hanging as a small Christmas artwork above books and a lamp. / 《明亮如愿》作为小幅圣诞作品悬挂在书本和台灯上方。
6. `gallery/06-节日边柜场景.png` — All Is Bright displayed on a holiday sideboard in a snowy interior. / 《明亮如愿》陈列在冬雪氛围中的节日边柜上。
7. `gallery/07-侧光近景.png` — Side-lit close-up of the star and colorful branches in All Is Bright. / 《明亮如愿》树顶星和彩色枝叶的侧光近景。

---

## 04 — Freedom at Dawn

**English customer description**

An eagle holds steady before the American flag as morning breaks over distant mountains. *Freedom at Dawn* pairs watchful strength with the promise of an open horizon.

Light-catching raised accents emphasize the eagle's feathers, the flag, and the first light across the landscape. Set in a black wood frame, the compact square piece can be displayed on a tabletop or as a small wall accent.

**Details:** 7.9 × 7.9 in / 20 × 20 cm; black wood frame.

**中文核对**

晨光越过远山，白头鹰在美国国旗前沉稳注视。《自由破晓》把守望的力量与开阔地平线的希望结合在一起。捕捉光线的立体点缀强化羽毛、旗帜和远景晨光；黑色木框与小巧方形尺幅适合桌面或小幅挂墙。

**SEO:** `Freedom at Dawn | Bald Eagle American Wall Art | Rilavere`  
`A 7.9-inch bald eagle and American flag artwork in a black wood frame, with light-catching raised accents and a mountain sunrise.`  
中文：7.9 英寸白头鹰与美国国旗作品，黑色木框，背景为雪山日出。

**Tags:** Bald Eagle; American Flag; Mountains; Proud; Bold; Inspiring; Square; Small Format; Tabletop Decor; Wall Art; Black Frame; Red White Blue.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Freedom at Dawn, a bald eagle before the American flag and mountain sunrise. / 《自由破晓》正面展示：白头鹰、美国国旗、雪山与日出。
2. `gallery/02-浮雕微距.png` — Close-up of the bald eagle's eye, beak, and light-catching feather details. / 白头鹰眼睛、喙部与捕光羽毛细节微距。
3. `gallery/03-桌面场景.png` — Freedom at Dawn displayed on a dark wood console in warm natural light. / 《自由破晓》在暖色自然光下陈列于深色木质边柜。
4. `gallery/04-小幅上墙场景.png` — Freedom at Dawn hanging as a small artwork above a wood console. / 《自由破晓》作为小幅作品悬挂在木质边柜上方。
5. `gallery/05-美式书房桌面.png` — Freedom at Dawn displayed on a desk in a dark American-style study. / 《自由破晓》陈列在深色美式书房的桌面上。
6. `gallery/06-玄关墙面.png` — Freedom at Dawn hanging above an entryway console against a navy wall. / 《自由破晓》悬挂在深蓝墙面的玄关边柜上方。
7. `gallery/07-侧光近景.png` — Side-lit close-up of Freedom at Dawn showing the eagle and mountain sunrise. / 《自由破晓》侧光近景，呈现白头鹰与雪山日出。

---

## 05 — A Season in Bloom

**English customer description**

Monarch butterflies move through an open wreath of lavender, daisies, and golden wildflowers. *A Season in Bloom* feels airy and abundant, holding a garden at the moment it seems ready to lift into flight.

Light-catching raised accents reveal changing depth across petals, leaves, and butterfly wings. Set in a black wood frame, the compact square format suits a tabletop, bedroom, entryway, or small wall.

**Details:** 7.9 × 7.9 in / 20 × 20 cm; black wood frame.

**中文核对**

帝王蝶穿行于薰衣草、雏菊和金色野花组成的开放式花环。《盛放的季节》轻盈而丰盛，像花园正要随蝶翼起飞。捕捉光线的立体点缀在花瓣、叶片和蝶翼间呈现变化的层次；黑色木框与小巧方形尺幅适合桌面、卧室、玄关或小幅挂墙。

**SEO:** `A Season in Bloom | Monarch Butterfly Floral Wall Art | Rilavere`  
`A 7.9-inch monarch butterfly and wildflower wreath artwork in a black wood frame, finished with light-catching raised floral details.`  
中文：7.9 英寸帝王蝶野花花环作品，黑色木框，花卉细节具有捕光立体层次。

**Tags:** Monarch Butterfly; Floral Wreath; Wildflowers; Gentle; Uplifting; Joyful; Square; Small Format; Tabletop Decor; Wall Art; Black Frame; Botanical.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of A Season in Bloom, a monarch butterfly and wildflower wreath artwork. / 《盛放的季节》正面展示：帝王蝶与野花花环作品。
2. `gallery/02-浮雕微距.png` — Close-up of monarch butterflies, petals, leaves, and light-catching raised details. / 帝王蝶、花瓣、叶片与捕光立体细节微距。
3. `gallery/03-桌面主场景.png` — A Season in Bloom displayed on a light wood table beside books and a ceramic vase. / 《盛放的季节》陈列在浅色木桌上，旁有书本和陶瓷花瓶。
4. `gallery/04-小幅上墙场景.png` — A Season in Bloom hanging as a small botanical artwork above a wood console. / 《盛放的季节》作为小幅植物主题作品悬挂在木质边柜上方。
5. `gallery/05-卧室边柜场景.png` — A Season in Bloom displayed on a bedside dresser in a soft neutral bedroom. / 《盛放的季节》陈列在柔和中性色卧室的床边柜上。
6. `gallery/06-玄关墙面.png` — A Season in Bloom hanging above an entryway console against a sage wall. / 《盛放的季节》悬挂在鼠尾草绿色玄关墙面。
7. `gallery/07-侧光近景.png` — Side-lit close-up of the floral wreath and monarch butterflies. / 花环与帝王蝶的侧光近景。

---

## 06 — A Quiet Light

**English customer description**

Warm windows guide the eye toward a white church beneath a deep blue winter sky. *A Quiet Light* holds a sense of stillness, shelter, and hope in the heart of snow.

Light-catching raised accents bring depth to the snowy trees, glowing path, and star-filled sky. Set in a black wood frame, the balanced square format creates a peaceful winter focal point on the wall.

**Details:** 11.8 × 11.8 in / 30 × 30 cm; black wood frame.

**中文核对**

深蓝冬夜下，温暖窗光引导视线走向雪中的白色教堂。《安静的光》在冰雪中心保留宁静、庇护与希望。捕捉光线的立体点缀让雪松、发光小径与星空更具深度；黑色木框和方形尺幅适合作为安静的冬日墙面焦点。

**SEO:** `A Quiet Light | Snowy Church Christmas Wall Art | Rilavere`  
`An 11.8-inch snowy church artwork in a black wood frame, with warm windows, a starry winter sky, and light-catching raised details.`  
中文：11.8 英寸雪夜教堂作品，黑色木框，暖色窗光与星空浮雕细节。

**Tags:** Winter Church; Snow; Christmas; Peaceful; Hopeful; Comforting; Square; Medium Format; Wall Art; Black Frame; Blue; White; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of A Quiet Light, a snowy white church beneath a starry blue sky. / 《安静的光》正面展示：星空下的雪中白色教堂。
2. `gallery/02-掠射光展示.png` — Raking-light view of A Quiet Light showing depth across the church, snow, and sky. / 《安静的光》掠射光展示，呈现教堂、积雪与天空的层次。
3. `gallery/03-浮雕微距.png` — Close-up of the church, golden windows, snowy path, and light-catching raised details. / 教堂、金色窗光、雪中小径与捕光立体细节微距。
4. `gallery/04-冬日客厅场景.png` — A Quiet Light hanging in a softly lit winter living room. / 《安静的光》悬挂在柔和灯光下的冬日客厅。
5. `gallery/05-深绿玄关场景.png` — A Quiet Light displayed against a deep green entryway wall. / 《安静的光》陈列在深绿色玄关墙面。
6. `gallery/06-壁炉节日场景.png` — A Quiet Light hanging beside candles above a winter fireplace. / 《安静的光》悬挂在冬日壁炉与蜡烛旁。
7. `gallery/07-星空侧光近景.png` — Side-lit close-up of the church steeple and star-filled winter sky. / 教堂尖塔与冬夜星空的侧光近景。

---

## 07 — Red Wings, Winter Light

**English customer description**

Scarlet cardinals settle among frosted evergreen branches, gold ribbon, snowflakes, berries, and pinecones. *Red Wings, Winter Light* brings warmth and lively color into a composed Christmas tree portrait.

Light-catching raised accents give the birds, ribbon, and icy ornaments changing depth. Set in a black wood frame, the portrait format is designed for a festive wall display.

**Details:** 11.8 × 15.7 in / 30 × 40 cm; black wood frame; portrait orientation.

**中文核对**

鲜红的北美红雀栖息在覆霜常青枝叶、金色缎带、雪花、浆果和松果之间。《红翼与冬光》把温暖和鲜活色彩注入构图完整的圣诞树肖像。捕捉光线的立体点缀让鸟、缎带和冰晶饰品呈现变化的深度；黑色木框与竖版尺幅适合节日挂墙。

**SEO:** `Red Wings, Winter Light | Cardinal Christmas Tree Art | Rilavere`  
`A 30 × 40 cm cardinal Christmas tree artwork in a black wood frame, with frosted branches, gold ribbon, and light-catching raised details.`  
中文：30×40 厘米红雀圣诞树作品，黑色木框，覆霜枝叶与金色缎带具有捕光立体层次。

**Tags:** Cardinal; Christmas Tree; Winter; Festive; Warm; Lively; Portrait; Medium Format; Wall Art; Black Frame; Red; Green; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Red Wings, Winter Light, a cardinal Christmas tree artwork in a black wood frame. / 《红翼与冬光》正面展示：黑色木框中的红雀圣诞树作品。
2. `gallery/02-掠射光展示.png` — Raking-light view showing depth across cardinals, frosted branches, and gold ribbon. / 掠射光展示红雀、覆霜枝叶与金色缎带的层次。
3. `gallery/03-浮雕微距.png` — Close-up of a red cardinal, clear snowflake, berries, ribbon, and pinecones. / 红雀、透明雪花、浆果、缎带与松果微距。
4. `gallery/04-壁炉节日场景.png` — Red Wings, Winter Light hanging above a decorated Christmas fireplace. / 《红翼与冬光》悬挂在装饰完整的圣诞壁炉上方。
5. `gallery/05-节日餐厅场景.png` — Red Wings, Winter Light displayed in a warm holiday dining room. / 《红翼与冬光》陈列在温暖的节日餐厅。
6. `gallery/06-冬日玄关场景.png` — Red Wings, Winter Light hanging in a muted green winter entryway. / 《红翼与冬光》悬挂在柔和绿色的冬日玄关。
7. `gallery/07-侧光近景.png` — Side-lit close-up of the cardinal Christmas tree in a black wood frame. / 黑色木框中红雀圣诞树的侧光近景。

---

## 08 — Where We Gather

**English customer description**

A wooden pier reaches into a gold-blue sunset while a stacked family signpost gathers names along the shore. *Where We Gather* turns a lakeside view into a reflection on belonging and shared memory.

Light-catching raised accents bring texture to the water, sky, pier, and signpost. Set in a black wood frame, the landscape format creates a calm, personal presence on the wall.

**Details:** 15.7 × 11.8 in / 40 × 30 cm; black wood frame; landscape orientation. The names shown are part of the finished artwork and are not customizable.

**中文核对**

木质码头伸向金蓝色落日，岸边层叠的家庭姓名路牌汇聚共同记忆。《我们相聚之处》把湖畔风景转化为关于归属与陪伴的画面。捕捉光线的立体点缀为湖面、天空、码头和路牌带来质感；黑色木框与横版尺幅适合墙面陈列。画面中的姓名属于成品图案，不支持定制。

**SEO:** `Where We Gather | Lakeside Family Signpost Wall Art | Rilavere`  
`A 40 × 30 cm lakeside pier and family signpost artwork in a black wood frame, with a golden sunset and light-catching raised details.`  
中文：40×30 厘米湖畔码头家庭路牌作品，黑色木框，金色落日与捕光立体细节。

**Tags:** Lakeside; Pier; Family Signpost; Warm; Nostalgic; Peaceful; Landscape; Medium Format; Wall Art; Black Frame; Blue; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Where We Gather, a lakeside pier and family signpost artwork. / 《我们相聚之处》正面展示：湖畔码头与家庭姓名路牌。
2. `gallery/02-侧光展示.png` — Side-lit view of Where We Gather showing depth across the water, pier, and signpost. / 《我们相聚之处》侧光展示，呈现湖水、码头和路牌的层次。
3. `gallery/03-浮雕微距.png` — Close-up of the sunlit water, wooden pier, and light-catching raised surface. / 落日湖面、木质码头与捕光立体表面微距。
4. `gallery/04-湖居客厅场景.png` — Where We Gather hanging in a warm lakeside living room. / 《我们相聚之处》悬挂在温暖的湖居客厅。
5. `gallery/05-卧室场景.png` — Where We Gather displayed above a bedside table in a neutral bedroom. / 《我们相聚之处》陈列在中性色卧室的床头柜上方。
6. `gallery/06-阅读角场景.png` — Where We Gather hanging in a soft neutral reading corner. / 《我们相聚之处》悬挂在柔和中性色阅读角。
7. `gallery/07-侧光近景.png` — Close view of the family signpost and golden lakeside sunset. / 家庭姓名路牌与金色湖畔落日近景。

---

## 09 — Spirit of the Open Range

**English customer description**

At the edge of sunset, a bison stands across open grassland beneath a sky of deep orange and violet. *Spirit of the Open Range* feels grounded, powerful, and expansive.

Light-catching raised accents emphasize the bison's coat, prairie grasses, mountains, and glowing sky. Set in a black wood frame, the square format brings a strong Western presence to the wall.

**Details:** 11.8 × 11.8 in / 30 × 30 cm; black wood frame.

**中文核对**

落日边缘，野牛伫立在辽阔草原与橙紫色天空下。《旷野之魂》沉稳、强大而开阔。捕捉光线的立体点缀突出野牛毛发、草原、山脉与发光天空；黑色木框和方形尺幅为墙面带来鲜明的西部气息。

**SEO:** `Spirit of the Open Range | Bison Sunset Wall Art | Rilavere`  
`An 11.8-inch bison sunset artwork in a black wood frame, with prairie, mountain, and light-catching raised details in warm Western colors.`  
中文：11.8 英寸野牛落日作品，黑色木框，草原、山脉与暖色西部天空具有立体捕光细节。

**Tags:** Bison; Western; Sunset; Prairie; Bold; Grounded; Inspiring; Square; Medium Format; Wall Art; Black Frame; Orange; Brown.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Spirit of the Open Range, a bison standing before a prairie sunset. / 《旷野之魂》正面展示：落日草原前的野牛。
2. `gallery/02-掠射光展示.png` — Raking-light view showing depth across the bison, grassland, and sunset sky. / 掠射光展示野牛、草原与落日天空的层次。
3. `gallery/03-浮雕微距.png` — Close-up of the bison's face, coat, prairie grass, and light-catching details. / 野牛面部、毛发、草原与捕光细节微距。
4. `gallery/04-美式客厅场景.png` — Spirit of the Open Range hanging in a warm American-style living room. / 《旷野之魂》悬挂在温暖的美式客厅。
5. `gallery/05-深绿书房场景.png` — Spirit of the Open Range displayed in a deep green study. / 《旷野之魂》陈列在深绿色书房。
6. `gallery/06-山居壁炉场景.png` — Spirit of the Open Range hanging beside a mountain-home fireplace. / 《旷野之魂》悬挂在山居壁炉旁。
7. `gallery/07-落日侧光近景.png` — Side-lit close-up of the bison and glowing prairie sunset. / 野牛与发光草原落日的侧光近景。

---

## 10 — Steady Through the Storm

**English customer description**

A white lighthouse faces a breaking sea as sunlight cuts through storm clouds. *Steady Through the Storm* balances force and guidance in a scene shaped by wind, water, and light.

Light-catching raised accents bring motion to the teal waves, dark rocks, sea spray, and bright sky. Set in a black wood frame, the square format creates a dramatic coastal focal point.

**Details:** 11.8 × 11.8 in / 30 × 30 cm; black wood frame.

**中文核对**

阳光穿透风暴云层，白色灯塔直面翻涌海浪。《风暴中的坚定》在风、水与光塑造的场景中平衡力量与指引。捕捉光线的立体点缀让青绿色海浪、深色礁石、浪花与天空更具动感；黑色木框与方形尺幅形成强烈的海岸视觉焦点。

**SEO:** `Steady Through the Storm | Lighthouse Ocean Wall Art | Rilavere`  
`An 11.8-inch lighthouse and stormy ocean artwork in a black wood frame, with teal waves and light-catching raised coastal details.`  
中文：11.8 英寸灯塔怒海作品，黑色木框，青绿色海浪与捕光立体海岸细节。

**Tags:** Lighthouse; Ocean; Storm; Coastal; Dramatic; Brave; Hopeful; Square; Medium Format; Wall Art; Black Frame; Teal; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Steady Through the Storm, a lighthouse facing teal ocean waves. / 《风暴中的坚定》正面展示：直面青绿色海浪的灯塔。
2. `gallery/02-掠射光展示.png` — Raking-light view showing depth across the lighthouse, rocks, waves, and sky. / 掠射光展示灯塔、礁石、海浪与天空的层次。
3. `gallery/03-浮雕微距.png` — Close-up of the breaking wave, rocky coast, lighthouse, and sea spray. / 翻涌海浪、岩石海岸、灯塔与浪花微距。
4. `gallery/04-海岸书房场景.png` — Steady Through the Storm hanging in a softly lit coastal study. / 《风暴中的坚定》悬挂在柔和灯光下的海岸书房。
5. `gallery/05-深蓝玄关场景.png` — Steady Through the Storm displayed against a deep navy entryway wall. / 《风暴中的坚定》陈列在深蓝色玄关墙面。
6. `gallery/06-暖色阅读角场景.png` — Steady Through the Storm hanging in a warm neutral reading corner. / 《风暴中的坚定》悬挂在暖色中性阅读角。
7. `gallery/07-灯塔侧光近景.png` — Side-lit close-up of the lighthouse and sunlight breaking through storm clouds. / 灯塔与穿透风暴云层阳光的侧光近景。

---

## 11 — Listening to Winter

**English customer description**

A red fox pauses beneath white birches and looks up into a softly lit winter forest. *Listening to Winter* holds a quiet moment of curiosity, stillness, and attention.

Light-catching raised accents trace the fox's coat, snow, bark, and small points of light between the trees. Set in a black wood frame, the portrait format brings calm vertical rhythm to the wall.

**Details:** 11.8 × 15.7 in / 30 × 40 cm; black wood frame; portrait orientation.

**中文核对**

红狐停在白桦树下，抬头聆听柔光中的冬日森林。《聆听冬天》保留一段关于好奇、静止与专注的安静时刻。捕捉光线的立体点缀描绘狐毛、积雪、树皮与林间微光；黑色木框和竖版尺幅为墙面带来平静的纵向节奏。

**SEO:** `Listening to Winter | Fox Birch Forest Wall Art | Rilavere`  
`A 30 × 40 cm fox and snowy birch forest artwork in a black wood frame, with soft winter light and raised dimensional details.`  
中文：30×40 厘米雪林白桦狐作品，黑色木框，柔和冬光与立体细节。

**Tags:** Fox; Birch Forest; Winter; Peaceful; Curious; Gentle; Portrait; Medium Format; Wall Art; Black Frame; White; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Listening to Winter, a red fox beneath snowy white birch trees. / 《聆听冬天》正面展示：雪中白桦树下的红狐。
2. `gallery/02-侧光展示.png` — Side-lit view showing depth across the fox, snow, and birch forest. / 侧光展示红狐、积雪与白桦林的层次。
3. `gallery/03-浮雕微距.png` — Close-up of the fox, snow-covered ground, birch bark, and winter light. / 红狐、雪地、白桦树皮与冬日微光的近景。
4. `gallery/04-冬日客厅场景.png` — Listening to Winter hanging in a calm neutral winter living room. / 《聆听冬天》悬挂在安静的中性色冬日客厅。
5. `gallery/05-卧室场景.png` — Listening to Winter displayed above a bedside table beside a snowy window. / 《聆听冬天》陈列在雪窗旁的床头柜上方。
6. `gallery/06-阅读角场景.png` — Listening to Winter hanging in a soft neutral reading corner. / 《聆听冬天》悬挂在柔和中性色阅读角。
7. `gallery/07-侧光近景.png` — Side-lit close-up of white birch trunks and small warm lights in the forest. / 白桦树干与林间暖色微光的侧光近景。

---

## 12 — A Night of Winter Lights

**English customer description**

A horse-drawn sleigh crosses a snow-bright town beneath a Ferris wheel and warm shop windows. *A Night of Winter Lights* gathers the anticipation, movement, and nostalgia of a festive evening.

Light-catching raised accents bring depth to snow-covered branches, glowing storefronts, the wheel, and the reflective street. Set in a black wood frame, the landscape format turns a winter town into a cinematic wall scene.

**Details:** 15.7 × 11.8 in / 40 × 30 cm; black wood frame; landscape orientation. This product currently has three PDP proof images; additional context scenes are pending.

**中文核对**

马拉雪橇穿过灯火明亮的小镇，摩天轮与温暖橱窗映照雪夜。《冬夜灯火》汇聚节日晚间的期待、流动与怀旧。捕捉光线的立体点缀为覆雪枝条、店铺灯光、摩天轮和湿润街面带来深度；黑色木框与横版尺幅把冬日小镇变成电影感墙面场景。目前仅有三张商品证明图，其他场景图待补。

**SEO:** `A Night of Winter Lights | Christmas Village Wall Art | Rilavere`  
`A 40 × 30 cm snowy Christmas village artwork in a black wood frame, featuring a Ferris wheel, horse-drawn sleigh, and warm winter lights.`  
中文：40×30 厘米雪夜圣诞小镇作品，黑色木框，画面包含摩天轮、马拉雪橇与暖色灯火。

**Tags:** Winter Village; Ferris Wheel; Horse-Drawn Sleigh; Christmas; Magical; Festive; Nostalgic; Landscape; Medium Format; Wall Art; Black Frame; Blue; Gold.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of A Night of Winter Lights, a snowy town with a Ferris wheel and horse-drawn sleigh. / 《冬夜灯火》正面展示：摩天轮与马拉雪橇穿行的雪夜小镇。
2. `gallery/02-侧光展示.png` — Side-lit view showing depth across the snowy buildings, Ferris wheel, and reflective street. / 侧光展示覆雪建筑、摩天轮与反光街面的层次。
3. `gallery/03-浮雕微距.png` — Close-up of snowy branches, warm buildings, Ferris wheel, and light-catching raised details. / 覆雪枝条、暖色建筑、摩天轮与捕光立体细节微距。

---

## 13 — Moonlit Tide

**English customer description**

Beneath a full moon, a mermaid rests beside a deep teal sea, surrounded by shells, pearls, and tidal color. *Moonlit Tide* feels dreamlike and quiet, suspended between ocean mystery and moonlit calm.

Light-catching raised accents bring changing depth to the tail, water, shells, and underwater details. Set in a black wood frame, the compact square format works on a tabletop or as a small coastal wall piece.

**Details:** 7.9 × 7.9 in / 20 × 20 cm; black wood frame.

**中文核对**

满月之下，美人鱼倚在深青色海边，周围散落贝壳、珍珠与潮汐色彩。《月光潮汐》梦幻而安静，悬停在海洋神秘与月夜平静之间。捕捉光线的立体点缀让鱼尾、海水、贝壳和水下细节呈现变化的深度；黑色木框与小巧方形尺幅适合桌面或小幅海岸主题挂墙。

**SEO:** `Moonlit Tide | Mermaid Ocean Wall Art | Rilavere`  
`A 7.9-inch moonlit mermaid artwork in a black wood frame, with teal ocean color, shells, and light-catching raised details.`  
中文：7.9 英寸月光美人鱼作品，黑色木框，深青海色、贝壳与捕光立体细节。

**Tags:** Mermaid; Moon; Ocean; Coastal; Dreamy; Calm; Mysterious; Square; Small Format; Tabletop Decor; Wall Art; Black Frame; Teal; Blue.

**Media and alt review**

1. `gallery/01-正面展示.png` — Front view of Moonlit Tide, a mermaid beside a full moon and teal ocean. / 《月光潮汐》正面展示：满月与深青海洋旁的美人鱼。
2. `gallery/02-掠射光展示.png` — Raking-light view showing depth across the mermaid, water, moon, and shells. / 掠射光展示美人鱼、海水、月亮与贝壳的层次。
3. `gallery/03-浮雕微距.png` — Close-up of the mermaid tail, shells, pearls, and light-catching ocean details. / 美人鱼尾、贝壳、珍珠与捕光海洋细节微距。
4. `gallery/04-桌面主场景.png` — Moonlit Tide displayed on a light wood tabletop in soft daylight. / 《月光潮汐》在柔和日光下陈列于浅色木质桌面。
5. `gallery/05-小幅上墙场景.png` — Moonlit Tide hanging as a small artwork above a coastal bedside table. / 《月光潮汐》作为小幅作品悬挂在海岸风卧室床头柜上方。
6. `gallery/06-海岸卧室边柜.png` — Moonlit Tide displayed on a bedroom sideboard in cool evening light. / 《月光潮汐》在冷色晚间光线下陈列于卧室边柜。
7. `gallery/07-月光侧光近景.png` — Side-lit close-up of the mermaid, full moon, and shimmering teal water. / 美人鱼、满月与闪烁青色海水的侧光近景。

---

## Consolidated Pending

- Inventory tracking policy and starting quantity for every product.
- Product weight and packed shipping weight.
- Cost per item.
- Exact raised-material chemistry and production substrate.
- Packaging and hanging hardware for products other than the approved Life Tree package facts.
- Additional PDP context media for `A Night of Winter Lights`.

These fields are not included in the planned writes. They do not block Draft creation.

## Deferred

- Separate 4:5 card-image metafield and theme rendering.
- Collections.
- Product activation/publication.

## Verdict

`READY FOR DRAFT APPROVAL`

