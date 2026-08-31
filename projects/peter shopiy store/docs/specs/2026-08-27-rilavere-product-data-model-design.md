# Rilavere 商品数据模型与受控分类设计

**日期：** 2026-08-27  
**状态：** 待商家审核  
**范围：** Shopify 商品数据、受控分类词库、Collection、筛选器、PDP 商品事实与 Rilavere 上架流程

## 一、目标

建立一套处于 Shopify 官方支持范围内、可受控扩展的商品数据系统。随着商品数量增加，不再依赖自由填写的 Tags，而是实现：

- Style、Subject、Room 自动 Collection；
- Style、Subject、Room、Color、Size 前台筛选；
- About、Dimension、Surface、Light、Materials、Construction、Care 结构化 PDP 内容；
- 已确认、临时估算、待定事实严格隔离；
- 商品第一张媒体同时作为首页、Collection 和商品卡片图片；
- 兼容当前 crystal-relief-theme。

依据包括：IA v1.0、Rilavere 实时 20 款商品、当前主题代码、商家确认的材料与包装事实，以及 20 × 20 cm 背板照片。

## 二、本方案不做什么

- 不创建独立 Card Image Metafield。
- 数据迁移期间不改变标题、Handle、SKU、价格、商品状态或销售渠道。
- 不使用站内分类替代 Shopify 官方 Product Category。
- 不把临时重量和包装估算写入真实运费字段。
- 不假设 Shopify 原生存在 Trending 算法。
- 不把可能出现的欢迎卡或折扣券承诺给顾客。
- 未经预览与批准，不发布主题修改。

## 三、已确定的架构规则

| 业务概念 | Shopify 存储位置 |
|---|---|
| 商品官方性质 | Product Category |
| 实体产品家族 | Product type |
| 风格 Style | Product Metafield |
| 题材 Subject | Product Metafield |
| 推荐空间 Room | Product Metafield |
| 主色系 Color | Color Family Metaobject 引用 |
| 可用尺寸 Size | Product Metafield，并与多尺寸 Variant 同步 |
| 方向 Orientation | Product Metafield |
| 情绪 Mood | Product Metafield，每款恰好三个 |
| About / Dimension / Surface / Light | Rich Text Product Metafields |
| Material / Construction / Care | 只写已确认事实的 Product Metafields |
| New / Best Sellers / Trending | 运营型 Collections |

固定 Shopify 字段：

- Vendor：Rilavere
- Product type：Framed Relief Artwork
- Product Category：Home & Garden > Decor > Artwork > Posters, Prints, & Visual Artwork > Visual Artwork
- Category GID：gid://shopify/TaxonomyCategory/hg-3-4-2-3

媒体规则：

- Shopify 商品媒体第 1 张是首页、Collection 和商品卡统一使用的图片。
- PDP 使用同一套媒体顺序。
- 不创建 rilavere.card_image。

## 四、商品事实三层状态

| 状态 | 含义 | 可以写到哪里 |
|---|---|---|
| Confirmed 已确认 | 商家、工厂确认，或可直接观察且无需推测 | Shopify 商品数据和顾客文案 |
| Provisional 临时 | 可用于内部规划、后续会替换的估算 | 仅内部记录 |
| Pending 待定 | 未知或证据不足 | Shopify 保持空值，内部记录待补 |

只有 Confirmed 数据可以进入顾客可见内容或 Shopify 运费计算。

### 4.1 已确认材料

- Raised material：High-transparency resin
- Substrate material：Glass
- Frame material：Wood

顾客英文基准：

> High-transparency resin accents on a glass substrate, set in a wood frame.

材质字段使用 Wood；顾客文案使用 wood frame。

### 4.2 已确认背板与展示结构

20 × 20 cm 背板照片可以确认：

- 黑色背板；
- 中央一体式墙面悬挂件；
- 多个金属旋转固定片；
- 可折叠桌面支撑板。

| 尺寸规则 | 展示方式 | 顾客可见结构说明 |
|---|---|---|
| 20 × 20 cm | Tabletop；Wall | Black backing panel with an integrated wall-hanging bracket and fold-out tabletop stand. |
| 大于 20 × 20 cm | Wall | Black backing panel with an integrated wall-hanging bracket. No tabletop stand is included. |

背板本身的具体材质仍为 Pending。

### 4.3 已确认保养说明

英文：

> Wipe gently with a dry, soft cloth. Do not use harsh or corrosive solvents. Keep away from damp environments and prolonged direct sunlight. Avoid contact with sharp objects, and handle with care to protect the glass substrate from impact or breakage.

中文内部基准：

> 使用干燥柔软的布轻轻擦拭。请勿使用刺激性或腐蚀性溶剂；避免长期处于潮湿环境或阳光直射；避免锐利物体划伤或刺穿画面；搬动时轻拿轻放，防止玻璃基板受到撞击或破碎。

### 4.4 已确认包装内容

可以对顾客承诺：

- Fully assembled framed artwork
- Four foam corner protectors

欢迎卡或折扣券只作为内部可选插页，不写成顾客承诺。

### 4.5 临时物流数据

暂按“包装整体长和宽分别比产品名义尺寸增加约 5 cm”理解：

| 产品尺寸 | 临时包装长宽 | 包装厚度 |
|---|---|---|
| 20 × 20 cm | 约 25 × 25 cm | 产品厚度 + 3–5 cm |
| 30 × 30 cm | 约 35 × 35 cm | 产品厚度 + 3–5 cm |
| 30 × 40 cm | 约 45 × 35 cm | 产品厚度 + 3–5 cm |
| 40 × 40 cm | 约 45 × 45 cm | 产品厚度 + 3–5 cm |

20 × 20 cm 带包装毛重暂记为 450 g。它不是产品净重，也不会在确认前写进 Shopify Carrier Weight。

仍待确认：

- 各尺寸产品净重；
- 各尺寸准确包装毛重；
- 产品准确长、宽、厚；
- 包装准确长、宽、高；
- 背板材质；
- 悬挂件承重；
- 制造公差。

## 五、Metafield 设计

Namespace：rilavere

### 5.1 商品发现与分类

| Key | 类型 | 必填规则 | 自动 Collection | 前台 Filter |
|---|---|---|---|---|
| style | list.single_line_text_field | 必填 | 是 | 是 |
| subject | list.single_line_text_field | 必填 | 是 | 是 |
| room | list.single_line_text_field | 必填 | 是 | 是 |
| color_family | list.metaobject_reference → Color Family | 必填 | 是 | 是 |
| available_sizes | list.single_line_text_field | 必填 | 可选 | 是 |
| orientation | single_line_text_field | 必填 | 可选 | 可选 |
| mood | list.single_line_text_field | 恰好 3 个 | 否 | 可选 |
| taxonomy_version | single_line_text_field | 必填 | 否 | 否 |

出现词库外的新值时，上架预检失败并进入商家审核队列，不能自动创造近义词。

### 5.2 PDP 内容

| Key | 类型 |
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

可选字段为空时，主题隐藏对应模块。

### 5.3 内容与商品关联

| Key | 类型 | 初始状态 |
|---|---|---|
| related_guide | article_reference | Journal 建立前保持空 |
| behind_the_art | article_reference | Journal 建立前保持空 |
| related_collections | list.collection_reference | Collection 建立后填写 |
| related_products | list.product_reference | 可选 |

## 六、受控分类词库 v1

### 6.1 Style 风格

Americana；Art Deco；Botanical；Coastal；Contemporary；Fantasy；Rustic；Traditional。

规则：

- 第一项是主风格；
- 每款最多两个 Style；
- Floral、Wildlife、Landscape 属于 Subject，不作为 Style 近义词。

### 6.2 Subject 题材

Americana & Western；Architecture；Botanical & Floral；Coastal；Faith & Spirituality；Holiday；Landscape；Myth & Fantasy；Symbolic & Inspirational；Wildlife。

规则：

- 每款至少一个、最多三个 Subject；
- 具体动物、花卉、建筑和节庆元素保留为搜索关键词，不无限扩张顶级 Subject。

### 6.3 Room 推荐空间

Bedroom；Dining Room；Entryway；Living Room；Office。

规则：

- 每款推荐 1–3 个空间；
- Room 是合理的陈列建议，不等于图片里出现过的所有场景；
- 小幅方形作品优先 Bedroom、Entryway、Office；
- 较大横幅作品优先 Living Room、Dining Room。

### 6.4 Color Family 色系

Color Family 使用 Metaobject，包含 label、handle、swatch_color、可选 swatch_image 和 sort_order。

| 名称 | 建议色值 |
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
| Multicolor | 后续使用审核过的图片 |

一个商品可以选择多个 Color Family。

### 6.5 Size 与 Orientation

尺寸值：

- 20 × 20 cm
- 30 × 30 cm
- 30 × 40 cm
- 40 × 40 cm

方向值：

- Square
- Portrait
- Landscape

单尺寸商品继续使用 Default Title Variant，通过 available_sizes 筛选。多尺寸商品使用真实 Size Option，并把全部 Variant Size 同步到 available_sizes。

### 6.6 Mood 情绪

每款恰好三个常用英文 Mood。v1 不用 Mood 建立一级导航 Collection。

允许值：

Bold；Brave；Calm；Cheerful；Comforting；Curious；Dramatic；Dreamy；Elegant；Festive；Fresh；Gentle；Graceful；Grounded；Hopeful；Inspiring；Joyful；Lively；Magical；Majestic；Mysterious；Nostalgic；Peaceful；Powerful；Proud；Radiant；Regal；Reverent；Serene；Uplifting；Vibrant；Warm。

新增 Mood 必须经过词库审核。

## 七、现有 20 款分类提案

| 商品 | Style | Subject | Room | Color | 尺寸 / 方向 | Mood |
|---|---|---|---|---|---|---|
| Rooted in Light | Contemporary；Botanical | Symbolic & Inspirational；Botanical & Floral | Bedroom；Entryway；Office | Multicolor；Gold；Green | 20 × 20 / Square | Hopeful；Uplifting；Vibrant |
| The Warmest Welcome | Traditional | Holiday | Living Room；Dining Room；Entryway | Red；White；Green；Gold | 40 × 40 / Square | Festive；Nostalgic；Warm |
| All Is Bright | Traditional | Holiday | Living Room；Bedroom；Entryway | Multicolor；Gold；Green | 20 × 20 / Square | Cheerful；Festive；Magical |
| Freedom at Dawn | Americana | Americana & Western；Wildlife；Symbolic & Inspirational | Office；Living Room；Entryway | Red；White；Blue | 20 × 20 / Square | Bold；Inspiring；Proud |
| A Season in Bloom | Botanical | Botanical & Floral；Wildlife | Bedroom；Entryway；Office | Multicolor；Green；Gold | 20 × 20 / Square | Gentle；Joyful；Uplifting |
| A Quiet Light | Traditional | Architecture；Holiday；Faith & Spirituality | Living Room；Bedroom；Entryway | Blue；White；Gold | 30 × 30 / Square | Comforting；Hopeful；Peaceful |
| Red Wings, Winter Light | Traditional | Holiday；Wildlife；Botanical & Floral | Living Room；Dining Room；Entryway | Red；Green；Gold；White | 30 × 40 / Portrait | Festive；Lively；Warm |
| Where We Gather | Coastal；Rustic | Landscape；Coastal | Living Room；Dining Room；Entryway | Blue；Gold；Warm Earth | 30 × 40 / Landscape | Nostalgic；Peaceful；Warm |
| Spirit of the Open Range | Rustic；Americana | Americana & Western；Wildlife；Landscape | Living Room；Office；Entryway | Warm Earth；Purple；Gold | 30 × 30 / Square | Bold；Grounded；Inspiring |
| Steady Through the Storm | Coastal；Contemporary | Coastal；Architecture；Landscape | Living Room；Office；Entryway | Teal；Gold；Neutral | 30 × 30 / Square | Brave；Dramatic；Hopeful |
| Listening to Winter | Contemporary | Wildlife；Landscape | Living Room；Bedroom；Office | White；Gold；Neutral | 30 × 40 / Portrait | Curious；Gentle；Peaceful |
| A Night of Winter Lights | Traditional | Holiday；Landscape；Architecture | Living Room；Dining Room；Entryway | Blue；Gold；Red | 30 × 40 / Landscape | Festive；Magical；Nostalgic |
| Moonlit Tide | Fantasy；Coastal | Myth & Fantasy；Coastal | Bedroom；Office；Entryway | Blue；Teal；Gold | 20 × 20 / Square | Calm；Dreamy；Mysterious |
| Wings in Bloom | Botanical；Contemporary | Botanical & Floral；Wildlife | Living Room；Bedroom；Entryway | White；Blue；Green；Gold | 30 × 40 / Portrait | Gentle；Uplifting；Graceful |
| A Star Over Bethlehem | Traditional | Faith & Spirituality；Holiday | Living Room；Bedroom；Entryway | Blue；Gold；White | 30 × 40 / Portrait | Peaceful；Hopeful；Reverent |
| Under Northern Skies | Contemporary | Wildlife；Landscape | Living Room；Office；Entryway | Blue；Teal；White | 30 × 40 / Portrait | Majestic；Serene；Powerful |
| Nocturne in Bloom | Art Deco；Botanical | Botanical & Floral | Living Room；Bedroom；Office | Blue；Purple；Teal；Gold | 30 × 40 / Portrait | Elegant；Mysterious；Dramatic |
| Gilded Grace | Art Deco | Wildlife | Bedroom；Office；Entryway | Blue；Green；Gold | 20 × 20 / Square | Elegant；Regal；Radiant |
| Blue Morning | Botanical | Botanical & Floral | Bedroom；Entryway；Office | Blue；White；Green | 20 × 20 / Square | Calm；Fresh；Gentle |
| Where the Sun Rests | Rustic | Landscape；Botanical & Floral；Architecture | Living Room；Dining Room；Entryway | Gold；Green；Warm Earth | 30 × 40 / Landscape | Warm；Hopeful；Peaceful |

## 八、Collection 规则

- 使用 Style、Subject、Room Metafield 条件建立自动 Collection。
- 默认至少有 3 款 Active 商品匹配，才创建导航 Collection。
- 少于 3 款时只保留为 Filter。
- 战略性例外需要单独批准。
- Color 和 Size 以 Filter 为主。
- Orientation 暂不作为第一批 Filter。
- Mood v1 只用于内部与搜索。

Discover：

- New Arrivals：符合条件的商品按最新创建排序。
- Best Sellers：使用 Shopify Best Selling 排序。
- Trending：在另行定义指标前采用人工维护。

## 九、Search & Discovery 配置

Search & Discovery 已安装。当前本地主题包含 Dawn Facets，并在 Collection 和 Search 模板中启用了 Filtering。

建议 Filter 顺序：

1. Availability
2. Style
3. Subject
4. Room
5. Color
6. Size
7. Price

数据迁移完成后，商家在 Apps → Search & Discovery → Filters 中按以上顺序添加字段。没有 Card Image 字段。

## 十、PDP 展示

当前主题支持 Collapsible Tab。建议连接：

1. About This Piece
2. Dimension
3. Surface
4. Light
5. Materials & Construction
6. Care

商品事实必须实际渲染到页面 HTML，才能成为公开的 SEO / GEO 内容。第一阶段数据迁移不包含线上主题发布。

## 十一、Rilavere 上架流程 v2

现有 Oresh 上架 Skill 将替换为 Rilavere 版本：

1. 检查素材、尺寸与制作记录；
2. 确认 Rilavere 店铺、USD 和实时 SKU 序列；
3. 编写标题、Handle、双语文案、SEO、三枚 Mood 和图片 Alt；
4. 只从已批准词库选择 Style、Subject、Room、Color、Size、Orientation；
5. 词库外的新值进入商家审核；
6. 只写 Confirmed 事实；
7. Provisional 和 Pending 数据仅保存在内部记录；
8. 上传统一首图与后续 Gallery；
9. 创建 Draft；
10. 写入官方 Category、Product type、Metafields、SEO、材料、结构、保养与包装内容；
11. 核验文案、分类、媒体顺序、Variant 与发布状态；
12. Active 和 Online Store Publication 单独批准。

## 十二、现有 20 款迁移

第一阶段采用可回滚的增量迁移：

1. 保存现有商品和 Tags 读回结果；
2. 创建 Metafield Definitions 与 Color Family；
3. 写入 taxonomy_version 1.0 和审核后的分类；
4. 写入已确认材料、结构、保养与包装内容；
5. 不写任何临时物流数据；
6. 逐款核验 Metafields 和 Collection 归属；
7. 配置前台 Filters；
8. 创建达到数量门槛的自动 Collections；
9. 保持标题、Handle、SKU、价格、图片、状态、渠道和旧 CDN 文件名不变。

第一阶段保留现有 Tags。只有筛选和 Collection 验证通过后才讨论清理 Tags。

## 十三、错误处理与回滚

- 出现词库外分类值：拒绝写入并进入审核队列。
- 新商品缺少必填分类：保持 Draft。
- Live Payload 出现 Provisional 数据：预检失败。
- 已有同 Key 但类型冲突的定义：停止并检查，不创建重复字段绕过。
- 批量写入部分失败：保留成功项，仅重试已验证失败项。
- Collection 匹配错误：先停用或删除条件，不直接删除 Metafield。
- Filter 异常：先核对字段数据与 Search & Discovery Source。
- 主题不一致：只在未发布主题预览，不直接修改线上主题。

## 十四、验收标准

每款迁移商品必须满足：

- Vendor、Product type、官方 Category 保持正确；
- taxonomy_version 为 1.0；
- 分类值全部属于审核词库；
- Mood 恰好三个；
- 材料和结构符合尺寸规则；
- Shopify 中不存在临时物流数据；
- 商品统一首图继续保持第一张和 Featured；
- 标题、Handle、SKU、价格、Active 状态和渠道不变。

批量验收：

- 20/20 商品通过；
- 0 个未知分类值；
- 0 个 Provisional 物流值写入；
- 自动 Collection 只包含预期商品；
- 前台筛选结果与 Metafield 数据一致。

## 十五、需要商家审核的内容

请批准或修改：

1. Style 词库及商品归属；
2. Subject 词库及商品归属；
3. Room 推荐；
4. Color 名称与色值；
5. 至少 3 款商品才建立导航 Collection 的门槛；
6. 包装整体长宽分别比产品尺寸增加约 5 cm 的理解。

批准此设计只代表可以编写实施计划，不代表允许修改 Shopify。

