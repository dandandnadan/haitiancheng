# Rilavere 完整 Codex 交接文档

> **已被替代：** 请阅读 `docs/2026-08-28-rilavere-complete-codex-handoff-v2.md`。本文件保留为 2026-08-28 上午的历史快照，其中 Filters、Collections、导航、Product Facts 本地基线和页面架构状态已经过期。

**交接日期：** 2026-08-28（Asia/Shanghai）  
**项目负责人：** Peter  
**店铺：** `wm32sa-md.myshopify.com`  
**对外域名：** `rilavere.com`  
**目标市场 / 币种：** 美国 / USD  
**品牌版本：** Rilavere v0.1 暂定工作版  
**当前阶段：** 首页已上线，商品详情页 v2 在 unpublished 主题中细化；商品数据、Metafields 与自动 Collections 已建立，尚未完成全站最终发布闭环。

---

## 1. 本文档用途与优先级

本文是下一位 Codex 的当前总交接，合并了首页、其他页面、商品详情页、Shopify 商品数据、Metafields、Collections、Theme Editor、品牌与发布边界。

发生冲突时按以下顺序执行：

```text
Peter 最新明确决定
→ docs/requirements/2026-08-24-crystal-relief-shopify-red.md
→ crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md
→ docs/superpowers/specs/2026-08-23-shopify-theme-workflow-design.md
→ 本交接文档
→ 更早的交接、预览或历史方案
```

开始任何较大页面设计、重构或深度视觉修改前，必须阅读：

1. `docs/requirements/2026-08-24-crystal-relief-shopify-red.md`
2. `crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md`
3. `docs/superpowers/specs/2026-08-23-shopify-theme-workflow-design.md`
4. 本文档

较大前端任务按照项目工作流依次使用：

```text
$ui-ux-pro-max
→ $frontend-design
→ $impeccable
→ $web-design-guidelines
```

其中 Peter 的最新视觉决定、Shopify 核心能力和内容真实性始终高于 Skill 的通用建议。

---

## 2. 当前执行摘要

### 已完成

- Rilavere 首页 v3 已成为 Live Theme。
- 首页最终结构已收敛为 Header → Hero → Selected Pieces → Art Changes → New Arrivals → Footer + Newsletter。
- 首页 Film 已改为点击后打开大尺寸模态弹窗，不在拼贴小角落内播放。
- Footer 已完成一版深色三栏结构并上线。
- Dawn 基础上的商品详情页 v2 已完成，并上传到独立 unpublished 主题。
- 商品页已实现图库、购买区、真实推荐商品、工艺说明、场景图和 ORIGINAL 来源说明。
- 商品页最后修正了 1440px 版心、暖白/浅米色背景、Quantity 与 Add to Cart / Sold out 对齐、图片比例和 Related Works 延迟加载。
- 店铺现有 20 款商品均已 Active 并发布到 Online Store。
- 20 款商品已建立结构化 `rilavere` Metafields。
- 16 个自动 Collections 已创建并完成成员验证，但保持 unpublished。
- `creating-rilavere-shopify-listings` Skill 已安装并完成 dry run，可用于后续 Rilavere 商品上架。

### 尚未完成

- 商品详情页 v2 尚未 Publish 到 Live Theme。
- 最新商品页的最终画面仍待 Peter 人工审核。
- 本地 Git 没有一个单一分支完整代表当前远端 unpublished 商品主题，必须先做安全同步。
- Search & Discovery 的 7 个 Filters 尚未在 Shopify Admin 手工配置。
- 16 个自动 Collections 尚未发布。
- About、Contact、政策、Catalog、Search、Cart、Art Finder 已有基础模板，但视觉深度仍需后续细化。
- Stars 需要真实评价数据 / Review App；Size 需要真实 Shopify 变体，目前不应伪造。
- 支付渠道、政策、物流、库存/可售状态和真实购买闭环仍需后台确认。
- SEO/GEO 已登记但暂停开发。

---

## 3. 不可违反的硬边界

### Shopify / Dawn

- Dawn 16.0.0 是交易底座，不从零重写电商系统。
- 必须保留商品、价格、比较价格、库存、变体、数量、加购、动态结账、购物车、搜索、筛选、推荐商品、App Blocks、Markets、本地化和 Checkout 入口。
- 不得用静态 HTML 替换 Dawn 的动态商品或交易能力。
- 不修改 `shopify-dawn-original`。
- 不在 Live Theme 上直接开发。
- 主题代码与 Theme Editor 同一配置不要并行修改；如确需修改，先 Pull 远端。

### 内容真实性

- 不虚构材料、尺寸、浮雕高度、库存、评价、销量、认证、处理时间、运输时间、退换货、奖项或媒体背书。
- 支付方式只显示 Shopify 后台真实启用的渠道，不硬编码 Visa / Mastercard / PayPal / Shop Pay / Apple Pay。
- 生成图可用于品牌与商品展示，但不能把未验证结构、尺寸、装裱、材料或比例当作事实。
- 缺少包装或工艺素材时，Theme Editor 可以显示内部配置提示，公开页面不能伪造素材。

### 发布

- 新开发默认先进入 Development 或 Unpublished Theme。
- 未经 Peter 明确授权，不得执行 Publish。
- 不得把访问令牌、验证码、Theme Access 密码或支付凭证写入文档、代码或 Git。
- 当前商品页 unpublished 主题包含远端增量修改，禁止从旧本地目录直接整主题覆盖推送。

---

## 4. 品牌与视觉系统

### 品牌

- 当前名称：`Rilavere`
- 状态：`Rilavere v0.1` 暂定工作版
- 不重新命名，不擅自重做 Logo。

### Logo 源文件

源文件保持不动：

`crystal-relief-theme/.worktrees/rilavere-logo-concepts/design/rilavere-logo/svg/`

- `rilavere-primary-logo.svg`：桌面页头和主要品牌区域。
- `rilavere-primary-mark.svg`：移动端、小图标和 favicon。
- `rilavere-original-seal.svg`：独立来源印章，用于重点品牌、商品真实性或包装区域。
- `rilavere-primary-original-lockup.svg`：仅用于同时强调品牌与来源的宣传区域，不用于普通页头。

主题运行时只使用 `assets/` 中透明、压缩的派生副本。不得改动设计源文件。

### ORIGINAL 含义

- `ORIGINAL` 只表示正版 Rilavere 来源。
- 不表示全球第一、唯一发明者或技术起源。
- 禁止：`EST.`、`FIRST`、`1ST`、`THE ORIGINAL`、`WORLD'S FIRST`、`invented by`。
- `Pioneer` 等领导性措辞只有在有业务批准和证据时才能使用；当前页面不要自行添加。

### 已批准视觉语言

```text
Mineral Canvas       #F2E8D8
Warm-White Surface   #FCF8F1
Near-Black Ink       #111111
Amber Edge Light     #DCA567
Stone Muted          #8E8375
Mineral Rule         #DED2C2
```

- 展示字体：Marcellus
- 正文 / UI：Karla
- 气质：editorial / gallery / premium / restrained / warm
- 图片和色块保持方正、平面；按钮可使用 12px 克制切面圆角。
- 不使用大圆角卡片、彩虹水晶渐变、无意义阴影、SaaS 式图标卡片或过度动画。

---

## 5. 工作区与 Git 拓扑

### 正式主题仓库

`crystal-relief-theme`

### 主仓库 `main`

- 当前 HEAD：`9cb4807` — `docs: plan Rilavere launch page implementation`
- 当前工作树是 **dirty**，不要 Reset、Checkout、Clean 或覆盖。

当前未提交内容：

```text
M  sections/main-product.liquid
M  templates/product.json
?? FRONTEND_DESIGN_WORKFLOW.md
?? snippets/rilavere-product-facts.liquid
?? g(['show'
```

说明：

- `sections/main-product.liquid`、`templates/product.json` 和 `snippets/rilavere-product-facts.liquid` 是商品 Metafields 事实折叠区增量实现。
- `FRONTEND_DESIGN_WORKFLOW.md` 是项目生效的前端流程约束，虽然未跟踪，但不能删除。
- `g(['show'` 是 0 字节异常文件，来源不明；下一位先确认后再决定是否删除，不要在未授权清理中处理。
- 这些改动属于已有工作，必须保留。

### 页面开发工作树

- 路径：`crystal-relief-theme/.worktrees/rilavere-launch-pages`
- 分支：`codex/rilavere-launch-pages`
- 当前 HEAD：`e7424b6` — `fix: match product detail prototype layout`
- 当前工作树：干净
- 该分支包含首页 v3、页脚、Film、其他页面基础与商品详情页 v2。
- 该分支尚未包含 `rilavere-product-facts.liquid` 的本地集成。

最近关键提交：

```text
e7424b6 fix: match product detail prototype layout
8c4f933 fix: refine product detail media and recommendations
08bdb1c feat: build Rilavere product detail v2
7e887e7 fix: start film after Dawn modal opens
f3227ee feat: open Rilavere film in editorial modal
f0c1e1b feat: rebuild Rilavere footer from reference
cf0452e fix: normalize New Arrivals media height
d3c277f fix: correct homepage gallery and footer rendering
fad050f feat: complete Rilavere homepage v3 close
```

### Logo 工作树

- 路径：`crystal-relief-theme/.worktrees/rilavere-logo-concepts`
- 分支：`codex/rilavere-logo-concepts`
- HEAD：`07f8f1a`
- 只用于保留品牌设计源文件，不在这里进行页面开发。

---

## 6. Shopify 当前主题状态

2026-08-28 使用 Shopify CLI 实时读回：

| Theme | ID | Role | 用途 |
|---|---:|---|---|
| Rilavere Homepage v3 2026-08-27 | `137538601057` | **live** | 当前线上首页与全站基础 |
| Rilavere Product Detail v2 2026-08-27 | `137544761441` | **unpublished** | 当前商品详情页 v2 内部预览 |
| Rilavere Internal Review 2026-08-26 | `137510551649` | unpublished | 旧内部审阅备份 |
| Horizon | `137411035233` | unpublished | 非当前开发主题 |
| Development (413c04-Estrella) | `137459859553` | development | CLI 开发预览 |

### 重要链接

- Live：`https://rilavere.com`
- 商品页 v2 通用预览：`https://wm32sa-md.myshopify.com?preview_theme_id=137544761441`
- 商品页 v2 Editor：`https://wm32sa-md.myshopify.com/admin/themes/137544761441/editor`
- 实例商品预览：`https://rilavere.com/products/a-night-of-winter-lights?preview_theme_id=137544761441`
- Development Theme：`https://wm32sa-md.myshopify.com?preview_theme_id=137459859553`

### 极重要：远端与本地不一致

当前 unpublished 商品主题 `137544761441` 是一个远端集成状态：

```text
codex/rilavere-launch-pages 的商品页 v2
+ 后续增量上传的 rilavere product facts 文件
```

2026-08-28 已从远端只读 Pull 并确认以下内容仍存在：

- `snippets/rilavere-product-facts.liquid`
- `sections/main-product.liquid` 中的 `rilavere_facts` block case 与 schema
- `templates/product.json` 中的 `rilavere_facts` block 和顺序

远端 Product 模板顺序为：

```text
title
rating
price
material
variant_picker
quantity_selector
buy_buttons
commitments
details
rilavere_facts
disclosures
```

因此：

> 下一位不得直接从 `codex/rilavere-launch-pages` 对 `137544761441` 执行整主题 Push，否则可能删除远端 facts 集成。

安全做法二选一：

1. 先将远端三个 facts 文件合并回 `codex/rilavere-launch-pages`，测试并提交，再 Push。
2. 把 `137544761441` Pull 到一个新的空目录 / 隔离工作树，以远端集成快照为新基线。

不要把远端文件直接 Pull 到现有 dirty `main` 或 launch 工作树中。

---

## 7. 首页当前状态

### 最终结构

```text
Header / Navigation
Hero
Selected Pieces
Art Changes as the Light Moves
New Arrivals
Footer + Newsletter
```

首页不再展示：Reviews、Art Finder、独立 Film、独立 Newsletter、Shop By、Featured Collections、Trust Band。

### Header

当前目标导航：

```text
Home / Catalog / Our Story / Contact
```

- Header 视觉目前保持现有 Rilavere 风格。
- 桌面使用主 Logo；移动端使用 primary mark。
- 普通页头不得使用 ORIGINAL lockup。

### Hero

- Hero 视觉已确认，未重新设计。
- 保留主标题、描述和两个 CTA。
- `Browse pieces` 指向 Selected Pieces / Catalog。
- `See the relief` 指向页面内 `Art Changes` 锚点。
- Hero 不放 ORIGINAL seal，避免挡图。

### Selected Pieces

- 标题和说明按内容区对齐。
- 商品轨道为 full-bleed 横向 Carousel。
- 使用真实 Collection 与 Dawn `card-product`。
- 支持 touch swipe、trackpad、鼠标拖拽、左右箭头、scroll snap。
- 每次箭头移动约一张商品卡。
- 屏幕边缘露出下一张卡片。

### Art Changes

- 左侧为非对称 editorial collage，右侧为品牌 / 工艺文案。
- 拼贴使用多个作品；侧面浮雕细节保留生命树素材。
- 保留独立 ORIGINAL seal。
- Proof Points：`DIMENSIONAL RELIEF`、`SHAPED BY LIGHT`、`ORIGINAL RILAVERE`。
- Film 已整合为点击海报后弹出大尺寸模态视频。
- 不在拼贴小角落内直接播放。
- Film 使用 Dawn 模态行为、用户触发、Reduced Motion 与离屏暂停。

### New Arrivals

- 桌面四列，图片比例较原始版本缩短，避免细长门板感。
- 作为 editorial / studio preview，不重复 Selected Pieces 的购买卡片逻辑。
- 默认显示作品图和名称，不强调价格与购买按钮。
- 移动端使用横向滑动。

### Footer

- 深色全宽背景，负责视觉收束。
- 桌面主要为 Brand / Explore / Newsletter。
- Newsletter 已整合进 Footer，不保留独立 Newsletter Section。
- 左侧品牌区使用带 ORIGINAL 的品牌宣传资产，但普通 Header 仍不用该组合版。
- 不显示国家 / 货币选择器，当前固定 USD 体验。
- 已放社媒图标并预留真实链接。
- 支付方式暂不公开堆叠，但保留未来接入位置。
- 付款图标最终必须来自真实启用渠道。

### 首页人工状态

- Peter 已认为整体方向基本可用，下一阶段是页面细化。
- 首页 Live 当前不要随意重做或换主题。
- 后续只根据 Peter 的具体问题做局部优化。

---

## 8. 商品详情页 v2 当前状态

### 独立原型

- 原型：`output/rilavere-product-detail-prototype-v0/index.html`
- 桌面截图：`output/rilavere-product-detail-prototype-v0/desktop.png`
- 移动截图：`output/rilavere-product-detail-prototype-v0/mobile.png`
- 原型只用于视觉和信息层级参照，不连接真实 Shopify 交易。

### 页面顺序

```text
商品主区：左图库 + 右购买信息
Explore related works
Material & Relief
Craft & Packaging
Art in the Room
ORIGINAL Provenance
```

### 商品主区

- 左侧：Dawn 原生商品媒体，桌面竖向缩略图＋主图，移动端保持 Dawn 媒体能力。
- 右侧：标题、真实评价区、价格、材质、真实变体、数量＋加购、动态购买、实际支付方式、承诺、描述 / 详情 / 政策。
- Stars 只在真实评价数据存在时显示。
- Size 只在 Shopify 后台有真实 Size 变体时显示。
- 当前大多数商品是 `Default Title` 单变体，因此 Size 缺失是数据状态，不是前端 Bug。
- Add to Cart / Sold out 与 Quantity 已统一横排和 54px 高度；420px 以下允许安全堆叠。
- Sold out 文案与按钮宽高统一，但商品是否可售仍由 Shopify 后台决定。

### Related Works

- 标题：`Explore related works.`
- 优先使用 Shopify Recommendations。
- 无推荐结果时回退到 `collections.all.products`，并排除当前商品。
- Dawn IntersectionObserver 延迟加载已修复；不能再使用 `display:none` 隐藏未加载组件，否则会阻断加载。
- 远端最后核对显示标题和 5 张真实商品卡。

### 编辑内容

- `Material & Relief`：完整作品、微距、侧光形成小叙事。
- `Craft & Packaging`：表面、框体和包装。没有经过验证的包装图时公开页面不伪造。
- `Art in the Room`：当前商品场景图。
- `ORIGINAL Provenance`：正版 Rilavere 来源说明，不做第一或发明者主张。
- 当前每款约 8 张商品媒体足够作为单商品图库；不要求扩展到 12 张。
- 后续要建立全店共用制作、包装、背面、认证 / ORIGINAL、Size Guide 素材库。

### 暖色与版心修正

最后一轮已修：

- 主区与编辑内容最大版心调整为 1440px，减少 Dawn 1200px 带来的过大左右空白。
- 主区、Relief、Room 使用 Warm-White Surface。
- Related、Craft、Provenance 使用 Mineral Canvas。
- 修正工艺图和房间图被 Liquid 高度属性拉伸的问题。
- 标题字号收紧，避免不必要的三到四行拆分。

### Product Facts 增量

远端 unpublished 主题还包含 Metafields 驱动的六个折叠事实区：

- About This Piece
- Dimensions
- Surface
- Light
- Materials & Construction
- Care

空字段不渲染。数据来自 `product.metafields.rilavere`。

注意：当前 `rilavere_details` 与 `rilavere_facts` 可能在 Dimensions / Care 等信息上产生重复。下一位在继续雕琢商品页时，应先在真实商品中评估信息重复，再决定合并层级；不要直接删除数据源或 Dawn 折叠能力。

### 当前人工待审

- Peter 需要按最新 unpublished 主题检查 1440px 版心、米白背景、购买行、Related Works 和下方编辑内容。
- 自动远端核对已确认 CSS 与 Related Works 数据存在，但最后一轮系统 Chrome 无头截图被本机环境阻止，因此没有新的全页截图证据。
- 遵循 Peter 要求：减少测试步骤，只做最低限度功能验证，最终画面由 Peter 审核。

---

## 9. 其他页面状态

### 已有主题模板

- `templates/collection.json`
- `templates/collection.art-finder.json`
- `templates/search.json`
- `templates/cart.json`
- `templates/page.about.json`
- `templates/page.contact.json`
- `templates/page.policy.json`
- `templates/page.json`

这些页面已有统一 Rilavere 基础样式和结构，但 Peter 认为 About 等页面仍偏平，后续需要继续深化，不要视为最终完成。

### Contact

当前默认公开信息：

```text
B1507, Haixi Jinrong Guangchang
Xiamen, Fujian, Zhongguo

info@rilavere.com
```

- 当前不公开商家电话号码。
- Contact 表单里的 Phone 是访客可选输入，不是 Rilavere 公开号码。

### 页面模板分配

Shopify Editor 中选择模板不会出现“应用”按钮。真正分配模板要在 Shopify Admin：

```text
Online Store / Content → Pages → 打开具体页面
→ Theme template 选择 about / contact / policy
→ Save
```

下一位必须确认每个已创建页面实际分配了对应模板，否则前台仍会显示普通 `page` 模板，导致“代码改了但看不出来”。

### Art Finder

- 首页当前隐藏 Art Finder。
- 独立 `collection.art-finder` 模板仍存在。
- RED 中的旧轻量 Art Finder 方向为桌面左筛选、右结果、五组语义滑杆、拖动结束刷新、软排序。
- 当前首页不展示未完成状态或占位提示。
- 后台分类和 Search & Discovery Filters 成熟后再决定继续实现深度。

### 政策页面

- 主题有结构，但正式 Privacy、Terms、Shipping、Returns 文案仍需业务确认。
- 不得从其他网站复制政策，也不得让 AI 无依据生成履约承诺。

---

## 10. Shopify 商品与数据基础

### 商品

- 当前共 20 款 Active 商品并发布到 Online Store。
- 首批 13 款：104 张图片。
- 新增 7 款：56 张图片。
- 合计：160 张商品媒体，每款 8 张。
- 每款第 1 张为 4:5 Card image，同时作为 featured image。
- Vendor：Rilavere。
- Product type：Framed Relief Artwork。
- 官方 Category：Visual Artwork。
- 当前每款一个 `Default Title` 变体。
- 价格、SKU、Handle、SEO、媒体顺序和英文 Alt 已读回验证。

证据：

- `docs/rilavere-shopify-upload-report-2026-08-26.md`
- `docs/rilavere-shopify-launch-report-2026-08-27-new-7.md`

### 结构化 Metafields

- Color Family Metaobject Definition：1 个。
- Color Family Entries：10 个。
- `rilavere` Product Metafield Definitions：23 个。
- 20 款商品每款已写入 19 个 Metafields，共 380 个值。
- 所有定义 Storefront access 为 PUBLIC_READ。
- Style、Subject、Room 已启用 Smart Collection Condition / Admin Filterable。

确认事实包括：

- Raised material：High-transparency resin
- Substrate：Glass
- Frame：Wood
- Care Instructions
- Package contents：已安装成品＋四个泡沫护角
- 20 × 20 cm：Tabletop + Wall，带 fold-out tabletop stand
- 大于 20 × 20 cm：Wall only，无 tabletop stand

未确认 / 不得写入：

- 产品净重
- 20 × 20 cm 临时 450g 包装重量
- 精确厚度
- 精确包装重量和尺寸
- 背板材质
- 悬挂件承重

证据：`docs/rilavere/catalog-data-migration-report-2026-08-27.md`

### 自动 Collections

- 已创建 16 个自动 Collections。
- 成员集合与本地矩阵 16/16 完全一致。
- 当前 published collection count：0。
- 未经 Peter 批准，不发布这些 Collections。

范围包括：

- Wildlife、Holiday、Landscape、Botanical & Floral、Coastal、Architecture
- Bedroom、Living Room、Office、Dining Room、Entryway
- Contemporary、Rustic、Botanical、Coastal Style、Traditional

证据：

- `docs/rilavere/collection-matrix-v1.json`
- `docs/rilavere/collection-create-report-2026-08-27.json`
- `docs/rilavere/collection-membership-verification.json`

### Search & Discovery Filters

尚需在 Shopify Admin 手工添加并按顺序保存：

1. Availability
2. Style → `rilavere.style`
3. Subject → `rilavere.subject`
4. Room → `rilavere.room`
5. Color → `rilavere.color_family`
6. Size → `rilavere.available_sizes`
7. Price

不添加 Mood。完整操作见：

`docs/rilavere/search-discovery-filter-checklist.md`

配置完成后截图保存到：

`docs/rilavere/evidence/search-discovery-filters.png`

### 商品 Listing Skill

- 可用 Skill：`creating-rilavere-shopify-listings`
- 用于从本地商品媒体和已批准事实创建、分类、验证、激活或发布 Rilavere Shopify Listing。
- Dry run 已验证会阻止重复 Handle / SKU，不会把 provisional 数据写入 Shopify。
- 后续创建商品时必须使用该 Skill 的事实边界，不要另起一套上架逻辑。

---

## 11. Theme Editor / Shopify Admin 待办

### 首页

- Main menu：Home / Catalog / Our Story / Contact。
- Footer menu：Catalog / Our Story / Contact。
- Selected Pieces：选择真实主 Collection、数量和 View All。
- Art Changes：检查四张图、ORIGINAL seal、Story link、Film override。
- New Arrivals：选择 Preview 或真实 Collection，并确认四张作品与名称。
- Footer：填写真实 Instagram / Pinterest；无链接的不显示。
- Newsletter：保留当前标题与说明，避免无依据折扣或频率承诺。

### 页面

- 为 About、Contact、Policy 页面分配正确 Theme template 并 Save。
- Our Story 指向 About 页面。
- Contact 指向 `page.contact`。
- Privacy / Terms 只有在 Shopify Settings → Policies 中存在真实内容时才显示。

### 商品

- 审核当前商品的 Online Store 可售状态。Peter 曾在预览中看到 `A Night of Winter Lights` 显示 Sold out；前端按钮样式已修正，但可售状态必须在后台解决，不能在主题里伪造。
- 真实多尺寸出现后，在 Shopify 后台增加 Size variants；不要复制商品或自定义一套尺寸系统。
- 评价 App / Metafields 建立后才显示 Stars。
- 确认真实支付渠道后检查 Dynamic Checkout 和支付图标。
- 补充公共制作、包装、背面、ORIGINAL 和 Size Guide 素材库。

### Collections / Filters

- 先配置 Search & Discovery 7 个 Filters。
- Peter 审核 16 个自动 Collections 后再单独批准发布。
- 发布后逐个验证筛选数量与清除筛选行为。

### 商务后台

- Settings → Payments：真实支付方式。
- Settings → Shipping and delivery：真实发货范围与运费。
- Settings → Policies：Privacy / Terms / Shipping / Returns。
- Markets：美国 / USD 与展示一致。
- 完成支付开通后，再做测试订单 / 小额订单与退款闭环。

---

## 12. 验证与证据

### 商品页 v2 分支

最后一轮：

- 产品页契约测试：10/10 通过。
- 设计机械检查：`[]`。
- `git diff --check`：通过。
- 提交后工作树干净。
- 远端 Theme Role：unpublished。
- 远端 CSS 核对：Warm Surface、1440px、Flex purchase row、54px control height 均存在。
- 远端 Related Works：标题存在，5 张真实商品卡。

### Product Facts 增量

报告记录：

- Rilavere PDP 静态测试通过。
- Collection Matrix 测试通过。
- Theme Check：0 error / 11 个 Dawn 既有 warning。
- 390 × 844 移动端折叠键盘操作与无横向溢出验证通过。
- 三类尺寸 / 方向商品实页验证通过。

截图：

- `docs/rilavere/evidence/pdp-rooted-in-light-desktop.png`
- `docs/rilavere/evidence/pdp-rooted-in-light-mobile.png`
- `docs/rilavere/evidence/pdp-wings-in-bloom-desktop.png`
- `docs/rilavere/evidence/pdp-where-we-gather-desktop.png`

### 注意

- 上述两批测试分别验证了本地商品页分支与 facts 增量。
- 因为当前远端是二者的集成状态，本地合并后必须至少重新运行产品页契约测试和 Theme Check。
- Peter 明确要求减少测试步骤，后续保留最低限度功能测试，画面由 Peter 审核。

---

## 13. 已知问题与风险

### P0 — 本地 / 远端基线分叉

远端 `137544761441` 比 launch 分支多 product facts 集成。未合并前禁止整主题 Push。

### P0 — 发布边界

商品页主题仍 unpublished；没有 Peter 新的明确指令不得 Publish。

### P1 — 商品信息可能重复

`rilavere_details` 与 `rilavere_facts` 都可能显示 Dimensions / Care，需要真实商品视觉审核后整合层级。

### P1 — 可售状态

至少有预览商品曾显示 Sold out。需要后台核对 Online Store availability / inventory / variant 状态。

### P1 — 页面模板分配

About / Contact 等页面如果未在 Admin 分配模板，前台不会显示定制布局。

### P1 — Search & Discovery

Filters 尚未配置；Collections 尚未发布，Catalog / Art Finder 的完整发现路径未闭环。

### P1 — 政策与支付

正式支付、配送、政策和购买流程没有最终验证，不能声称商店已具备完整收款闭环。

### P2 — 素材

包装、工艺、背面、ORIGINAL 与 Size Guide 公共素材库尚未完成。

### P2 — 评价与尺寸

Stars 和 Size 缺失是数据 / 变体状态，不要用假内容填补。

### P2 — 主仓库异常文件

`crystal-relief-theme/g(['show'` 是 0 字节异常文件；先确认归属再处理。

### 暂停项

- SEO/GEO：已登记，暂停开发。
- View in Room：不在当前首版。
- 完整 Art Finder 语义排序：后续阶段。
- 博客 / 社媒自动分发 / ERP：不在当前主题细化范围。

---

## 14. 推荐的下一步顺序

### 第一步：建立安全的本地集成基线

1. 不修改 Live。
2. Pull `137544761441` 到新的空目录或只 Pull 三个 facts 文件。
3. 对比 launch 分支的 `main-product.liquid`、`product.json`、`buy-buttons.liquid`、`rilavere-product-v2.css`。
4. 将 facts 集成合并回 `codex/rilavere-launch-pages` 或创建新的集成分支。
5. 保留 Theme Editor 远端 JSON 设置，不用旧 `product.json` 覆盖。
6. 运行最低限度产品契约测试与 Theme Check，提交一个明确的 integration commit。

### 第二步：让 Peter 审核商品页

重点只看：

- 1440px 版心和左右留白。
- 暖白 / 浅米色交替背景。
- Quantity + Add to Cart / Sold out 同行。
- 标题、价格、材质与购买路径层级。
- Related Works 标题和商品卡。
- facts 与 details 是否重复。
- Craft / Packaging / Room 图片是否符合叙事。

### 第三步：完成后台发现体系

1. Peter 在 Search & Discovery 配置 7 个 Filters。
2. 保存证据截图。
3. 验证 16 个 Collections。
4. Peter 单独批准后发布 Collections。
5. 再验证 Catalog、Collection、Search 和 Art Finder。

### 第四步：继续其他页面深化

建议顺序：

1. Catalog / Collection
2. Search
3. Cart / Checkout entry
4. About / Our Story
5. Contact
6. Policy pages
7. Art Finder

不要同时重做首页；首页只做 Peter 明确提出的局部修正。

### 第五步：最终发布前

- 检查 375 / 768 / 1024 / 1440。
- 检查键盘、焦点、表单、弹窗、Reduced Motion。
- 检查商品、变体、价格、库存、加购、购物车与 Checkout。
- 检查 Theme Editor 和 App Blocks。
- 检查支付、Shipping、Policies、Markets。
- 上传为 unpublished 并由 Peter / 老板预览。
- 只有 Peter 明确要求时才 Publish。

---

## 15. 关键文件地图

### 上位文档

- `docs/requirements/2026-08-24-crystal-relief-shopify-red.md`
- `docs/superpowers/specs/2026-08-23-shopify-theme-workflow-design.md`
- `crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md`

### 当前总交接

- `docs/2026-08-28-rilavere-complete-codex-handoff.md`

### 首页 / Theme Editor

- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/index.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/assets/rilavere-home.css`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/assets/rilavere-commerce.css`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/assets/rilavere-footer.css`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/rilavere-hero.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/rilavere-brand-story.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/rilavere-new-arrivals.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/footer.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/2026-08-27-rilavere-homepage-v3-theme-editor-handoff.md`

### 商品详情页

- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/main-product.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/snippets/buy-buttons.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/related-products.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/rilavere-product-editorial.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/sections/rilavere-product-provenance.liquid`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/assets/rilavere-product-v2.css`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/product.json`
- `crystal-relief-theme/snippets/rilavere-product-facts.liquid`（当前未提交本地增量）
- `output/rilavere-product-detail-prototype-v0/index.html`
- `docs/2026-08-27-rilavere-product-detail-media-notes.md`

### 商品数据

- `docs/rilavere/catalog-taxonomy-v1.json`
- `docs/rilavere/product-facts-v1.json`
- `docs/rilavere/product-classification-v1.json`
- `docs/rilavere/product-pdp-content-v1.json`
- `docs/rilavere/catalog-data-migration-report-2026-08-27.md`
- `docs/rilavere/collection-matrix-v1.json`
- `docs/rilavere/collection-membership-verification.json`
- `docs/rilavere/search-discovery-filter-checklist.md`

### 页面模板

- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/collection.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/collection.art-finder.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/search.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/cart.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/page.about.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/page.contact.json`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/templates/page.policy.json`

---

## 16. 常用命令与安全提示

在 launch 工作树执行：

```powershell
cd "[local-project-workspace]\crystal-relief-theme\.worktrees\rilavere-launch-pages"
git status --short
git branch --show-current
node --test tests/rilavere-commerce-pages.contract.test.mjs
shopify theme check --fail-level error
```

查看主题状态：

```powershell
shopify theme list --store wm32sa-md.myshopify.com --json
```

当前商品页 unpublished 主题 ID：

```text
137544761441
```

严禁直接执行：

```text
shopify theme push --live
shopify theme publish
git reset --hard
git clean -fd
```

在合并远端 facts 之前，也不要执行完整：

```text
shopify theme push --theme 137544761441
```

---

## 17. 给下一位 Codex 的开始清单

- [ ] 完整阅读本文和三份上位文档。
- [ ] 确认当前用户要求是继续商品页、其他页面还是后台筛选，不自行扩展范围。
- [ ] 查看 `crystal-relief-theme` 和 launch 工作树各自的 Git status。
- [ ] 保留 dirty `main` 的所有未提交内容。
- [ ] 先解决远端 product theme 与本地分支的基线分叉。
- [ ] 不直接覆盖 Push `137544761441`。
- [ ] 任何大页面任务按四 Skill 工作流执行。
- [ ] 保留 Dawn 交易、Theme Editor、App Blocks 和 Checkout。
- [ ] 不制造 Reviews、Size、库存、政策或物流事实。
- [ ] 视觉测试保持最低限度，画面交给 Peter 审核。
- [ ] 所有上传先确认目标 Theme ID 和 Role。
- [ ] 没有 Peter 的明确 Publish 指令，不发布主题或 Collections。

---

## 18. 一句话交接

当前 Live 是已基本确认的 Rilavere Homepage v3；下一主线是以 unpublished 主题 `137544761441` 为安全集成基线，先把远端 Product Facts 合并回本地，再由 Peter 审核商品详情页，随后完成 Search & Discovery、Collections 和其他页面深化，整个过程不得覆盖远端增量、虚构商品事实或未经授权 Publish。

