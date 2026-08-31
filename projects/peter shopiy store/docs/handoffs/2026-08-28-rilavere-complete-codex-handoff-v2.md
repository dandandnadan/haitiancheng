# Rilavere 完整 Codex 交接文档 v2

**交接日期：** 2026-08-28（Asia/Shanghai）  
**项目负责人：** Peter  
**店铺：** `wm32sa-md.myshopify.com`  
**对外域名：** `rilavere.com`  
**目标市场 / 币种：** 美国 / USD  
**主题底座：** Shopify Dawn 16.0.0  
**品牌版本：** Rilavere v0.1 暂定工作版  
**当前阶段：** 全站 IA 页面骨架已经进入指定 unpublished 主题；页面最终视觉、正式内容、支付、库存与交易闭环尚未完成。  
**本地实施分支 HEAD：** `041b9ae`  
**远端承载主题：** `Rilavere Product Detail v2 2026-08-27` / `137544761441` / unpublished

> 本文档是当前唯一有效的完整总交接，替代 `docs/2026-08-28-rilavere-complete-codex-handoff.md`。旧文档保留为历史快照，其中关于 Filters、Collections、导航和 Product Facts 本地基线的多项结论已经过期。

---

## 1. 一句话现状

Rilavere 当前 Live 仍是已上线的 Homepage v3；商品、筛选器、Multicolor 色样、16 个自动 Collections 和 SHOP 导航已经进入真实 Shopify 数据层；基于 Dawn 的 SHOP Hub、Collection、Product Facts、Our Story、Journal、Article、Help、Contact、Policy 和 Footer **页面与内容架构** 已经完成并上传到 unpublished 主题 `137544761441`，但这不等于页面最终设计完成，也不等于支付、库存或购买闭环完成。

---

## 2. Peter 最新明确决定

以下决定高于旧 handoff、旧实施计划和通用电商建议：

1. **Handoff 只是状态交接，IA 才是长期规划。**
2. **当前优先搭页面整体架构和 IA 内容结构，不做完整交易闭环。**
3. 支付渠道尚未完成，库存尚未上架；商品真实显示 `Sold out` 是当前正确状态。
4. 不在主题层伪造库存、Add to Cart、支付方式、Shipping、Returns 或订单承诺。
5. 当前阶段“不做页面”指不做最终视觉和内容生产；只建立可持续填充的路由、模板、Section、内容来源和内部关系。
6. 技术规格由 Codex 自己保留和执行；日常向 Peter 汇报时应简短，并分成“页面 / 其他”。
7. 新实现只进入 Development / Unpublished Theme；未经 Peter 明确授权，不 Publish Live。

Peter 在本轮的关键原话方向：

```text
不做页面，先搭架构。
```

不要把“架构已搭好”汇报成“页面已完成”。

---

## 3. 文档优先级与必读文件

发生冲突时按以下顺序执行：

```text
Peter 最新明确决定
→ docs/requirements/2026-08-24-crystal-relief-shopify-red.md
→ crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md
→ docs/superpowers/specs/2026-08-23-shopify-theme-workflow-design.md
→ docs/Rilavere立体艺术家居装饰独立站_IA_v1.0.md
→ 本交接文档
→ 更早 handoff / plan / preview / prototype
```

下一位 Codex 开始前至少完整阅读：

1. `docs/2026-08-28-rilavere-complete-codex-handoff-v2.md`
2. `docs/Rilavere立体艺术家居装饰独立站_IA_v1.0.md`
3. `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/superpowers/specs/2026-08-28-rilavere-site-page-architecture-v1-design.md`
4. `docs/requirements/2026-08-24-crystal-relief-shopify-red.md`
5. `crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md`
6. `docs/superpowers/specs/2026-08-23-shopify-theme-workflow-design.md`

注意：

- IA v1.0 是长期页面职责和内容体系。
- Site Page Architecture v1 是 IA 在当前 Dawn / Shopify 条件下的结构落地方案。
- 本 handoff 是 2026-08-28 的执行状态快照，不替代 IA。
- `docs/superpowers/plans/` 中的 checkbox 是历史实施计划格式；即使仍显示未勾选，也不代表代码未完成，应以 Git、测试和本文状态为准。

---

## 4. 当前范围边界

### 4.1 已纳入本阶段

- Header / Navigation / Footer 的页面关系。
- SHOP Hub、Collection、Product 内容架构。
- Our Story、Journal Hub、Article 内容关系。
- Help / FAQ、Contact、Policy 支持架构。
- Shopify Menu、Collection、Product、Page、Blog、Article、Metafields 和 Theme Editor 的内容来源关系。
- 缺少真实内容时的隐藏逻辑和真实空状态。
- Dawn 原生功能的保留。

### 4.2 明确不在本阶段

- 支付渠道开通与配置。
- 虚构库存或强制把 Sold out 改成 Add to Cart。
- 真实下单、付款、退款和物流闭环。
- 正式 Shipping / Returns / Terms 文案生产。
- 批量 Journal 正文生产。
- 最终页面视觉、最终图片和最终文案定稿。
- View in Room。
- 完整语义 Art Finder 评分系统。
- SEO / GEO 深度开发。
- ERP、博客自动分发、社媒自动化。
- 直接修改或发布 Live Theme。

---

## 5. Shopify 当前主题状态

2026-08-28 使用 Shopify CLI 重新读回：

| Theme | ID | Role | 当前用途 |
|---|---:|---|---|
| Rilavere Homepage v3 2026-08-27 | `137538601057` | **live** | 当前线上首页与全站基础 |
| Rilavere Product Detail v2 2026-08-27 | `137544761441` | **unpublished** | 当前商品页 + 全站 IA 架构集成主题 |
| Rilavere Internal Review 2026-08-26 | `137510551649` | unpublished | 旧内部审阅备份 |
| Horizon | `137411035233` | unpublished | 非当前目标 |
| Development (413c04-Estrella) | `137459859553` | development | CLI 开发预览 |

重要链接：

- Live：`https://rilavere.com`
- Unpublished 通用预览：`https://wm32sa-md.myshopify.com?preview_theme_id=137544761441`
- Unpublished Theme Editor：`https://wm32sa-md.myshopify.com/admin/themes/137544761441/editor`
- Development Theme：`https://wm32sa-md.myshopify.com?preview_theme_id=137459859553`

硬规则：

- 不执行 `shopify theme publish`。
- 不执行 `shopify theme push --live`。
- 上传前必须重新运行 `shopify theme list --json` 并核对 Theme ID 与 Role。
- 默认只用 `--only` 增量上传本批文件；不要从旧目录整主题覆盖远端 Theme Editor 配置。

---

## 6. 工作区与 Git 拓扑

### 6.1 正式主题仓库 main

路径：

```text
crystal-relief-theme
```

状态：

- 分支：`main`
- HEAD：`9cb4807` — `docs: plan Rilavere launch page implementation`
- 工作树：**dirty，必须保留**

当前未提交内容：

```text
M  sections/main-product.liquid
M  templates/product.json
?? FRONTEND_DESIGN_WORKFLOW.md
?? snippets/rilavere-product-facts.liquid
?? g(['show'
```

补充：

- 两个 tracked 文件合计有 14 行 Product Facts 增量。
- `snippets/rilavere-product-facts.liquid` 是 Facts 实现副本。
- `FRONTEND_DESIGN_WORKFLOW.md` 是有效项目流程文件，不能删除。
- `g(['show'` 是 0 字节异常文件，时间为 2026-08-26；来源未确认，不得擅自删除。
- 禁止 `git reset --hard`、`git clean -fd`、`git checkout --` 清理这些内容。

### 6.2 当前页面与 IA 工作树

路径：

```text
crystal-relief-theme/.worktrees/rilavere-launch-pages
```

状态：

- 分支：`codex/rilavere-launch-pages`
- HEAD：`041b9ae` — `fix: prevent duplicate footer policy links`
- 工作树：干净
- 这是当前页面架构和 unpublished 远端集成的本地权威基线。

旧 handoff 中“launch 分支尚未包含 Product Facts”的结论已失效。Product Facts 已在 `09e5ee1` 及后续提交中正式合并、测试、提交并上传。

### 6.3 Logo 工作树

路径：

```text
crystal-relief-theme/.worktrees/rilavere-logo-concepts
```

- 分支：`codex/rilavere-logo-concepts`
- HEAD：`07f8f1a`
- 仅保存品牌设计源文件；页面任务不要在这里开发。

---

## 7. Shopify 数据与后台状态

### 7.1 商品

- 20 款 Active 商品已发布到 Online Store。
- 合计 160 张商品媒体，每款 8 张。
- Vendor：Rilavere。
- Product type：Framed Relief Artwork。
- Category：Visual Artwork。
- 当前大多数商品为单一 `Default Title` 变体。
- 库存尚未准备好，商品可真实显示 Sold out。
- 不要通过前端代码绕过库存。

### 7.2 Metafields / Metaobjects

- `rilavere` Product Metafield Definitions：23 个。
- 20 款商品已写入结构化事实。
- Color Family Metaobject Definition：1 个。
- Color Family Entries：10 个。
- Style、Subject、Room 已用于自动 Collection 与筛选。

已确认材料 / 结构事实包括：

- Raised material：High-transparency resin
- Substrate：Glass
- Frame：Wood
- Care Instructions
- Package contents：已安装成品＋四个泡沫护角
- 20 × 20 cm：Tabletop + Wall，带 fold-out tabletop stand
- 大于 20 × 20 cm：Wall only，无 tabletop stand

不得自行补写：

- 净重与包装重量
- 精确厚度
- 精确包装尺寸
- 背板材质
- 悬挂件承重
- 未确认的工艺、认证、交期或物流数据

### 7.3 Search & Discovery Filters

Peter 提供的本轮完成记录：

1. Availability
2. Style → `rilavere.style`
3. Subject → `rilavere.subject`
4. Room → `rilavere.room`
5. Color → `rilavere.color_family`
6. Size → `rilavere.available_sizes`
7. Price

状态：

- 7 个前台筛选器已配置并验收。
- 2026-08-28 重新只读检查 `contemporary-wall-art` 前台 HTML，7 个标签均存在。
- Mood 未加入，符合 IA。
- 本地尚没有 `docs/rilavere/evidence/search-discovery-filters.png` 截图；不要把“缺截图”误判为 Filters 未配置。

### 7.4 Multicolor 色样

- 多色色样已生成、上传并绑定。
- 本地文件：`docs/rilavere/assets/rilavere-multicolor-filter-swatch-v1.png`
- Shopify File ID：`gid://shopify/MediaImage/33122664874081`
- Multicolor Metaobject：`gid://shopify/Metaobject/186513096801`
- `swatch_color` 保持空值，不伪造成单一 hex。
- 详细证据：`docs/rilavere/multicolor-swatch-update-2026-08-28.md`

### 7.5 自动 Collections

- 16 个自动 Collections 已发布到 Online Store。
- `publishedOnPublication=true`：16/16。
- 16 个前台 Collection URL 均 HTTP 200。
- 成员关系与本地矩阵一致。

分组：

- Style：Contemporary、Rustic、Botanical、Coastal、Traditional。
- Subject：Wildlife、Holiday、Landscape、Floral & Botanical、Coastal Scenes、Architecture。
- Room：Living Room、Bedroom、Dining Room、Office、Entryway。

详细证据：

- `docs/rilavere/collection-publication-navigation-2026-08-28.md`
- `docs/rilavere/collection-matrix-v1.json`
- `docs/rilavere/collection-membership-verification.json`

### 7.6 主菜单

当前 Shopify Admin 主菜单：

```text
SHOP
├── Shop All
├── By Style
├── By Subject
└── By Room

JOURNAL
CONTACT
```

已完成：

- 删除文字 Home；Logo 承担返回 Home。
- Catalog 改为 SHOP。
- 添加 JOURNAL。
- Contact 改为 CONTACT。
- SHOP 子项按 Style、Subject、Room 整理。

当前 URL：

- SHOP 根项：`/collections/all`
- JOURNAL：`/blogs/news`
- CONTACT：`/pages/contact`

关键未闭环：

- 新 SHOP Hub 使用 `/collections`，但后台 SHOP 根项仍指向 `/collections/all`。因此点击 SHOP 根标题会进入 Shop All，而不是新 Hub。
- 调整主菜单会立即影响 Live，下一位不得在未确认时擅自改成 `/collections`。
- OUR STORY 暂未加入，因为 `/pages/about` 尚未公开存在。

---

## 8. Live 与 Unpublished 当前实际路由

2026-08-28 只读检查结果：

| 路由 | Live 当前状态 | Unpublished 架构状态 |
|---|---|---|
| `/` | 200；H1 `COLOR, HELD IN RELIEF.` | 复用 Homepage v3 |
| `/collections` | 200；H1 `Collections` | 200；H1 `Find a piece through what draws you in.` |
| `/collections/all` | 200；H1 `Collection: Products` | 使用扩展 Collection 模板 |
| `/blogs/news` | 200；H1 `News` | 200；H1 仍为 `News`；显示真实空态 |
| `/pages/contact` | 200；H1 `Tell us what you are looking for.` | Contact 新关联架构已在模板中 |
| `/pages/about` | 404 | 模板存在，但缺可公开 Page 资源 / 分配 |
| `/pages/help` | 404 | `page.help` 模板存在，但缺 Page 资源 |
| `/pages/faq` | 404 | 无 Page 资源 |

政策检查：

- 当前 Live Footer 只读检测到 `Privacy` → `/policies/privacy-policy`。
- 不应据此宣称 Terms、Shipping 或 Returns 已完成。

JOURNAL 注意：

- Blog 资源当前标题是 `News`，handle 是 `news`。
- 新 Journal Section 默认使用 `blog.title`，所以 unpublished H1 仍显示 `News`。
- 后续应在不破坏现有菜单 URL 的前提下，选择以下一种方式：
  1. 将 Blog 显示名称改为 `JOURNAL`，谨慎确认 handle 是否保留 `news`；或
  2. 在 unpublished Theme Editor 给 Journal heading override 填 `Journal`。
- 没有真实文章时，页面正确显示 `No articles published yet.`，不伪造文章卡。

---

## 9. 已完成的页面与内容架构

### 9.1 Homepage

当前结构保持稳定：

```text
Header / Navigation
Hero
Selected Pieces
Art Changes as the Light Moves
New Arrivals
Footer + Newsletter
```

状态：

- Live 已上线。
- 本轮没有重做首页。
- Hero、Selected Pieces、Film Modal、Art Changes、New Arrivals 和 Footer 继续作为视觉起点。
- 首页未来只做 Peter 指定的局部修改。

### 9.2 SHOP Hub

实现路由：

```text
/collections
templates/list-collections.json
```

模板顺序：

```text
shop-index = rilavere-shop-index
```

实现原则：

- 不维护第二份静态分类表。
- 读取 Shopify 主菜单中 `SHOP` 的真实子层级。
- 读取 Style / Subject / Room 下的真实 Collection links。
- 空组不公开输出。
- 无法读取目标菜单时使用安全 Shop All 回退。
- Desktop 为分组发现结构；Mobile 为受控横向轨道。
- 使用真实 Collection 图片 / 标题 / URL。
- 公开页面不显示 Theme Editor 配置提示。

当前预览：

- Unpublished `/collections` 返回 200。
- H1：`Find a piece through what draws you in.`

尚需决定：

- 是否将后台 SHOP 根链接由 `/collections/all` 改为 `/collections`。
- 这是 Admin 导航决定，改动会立即影响 Live，需 Peter 确认。

### 9.3 Collection

模板顺序：

```text
banner
→ product-grid
→ guide
→ related-collections
```

职责：

- Dawn `main-collection-banner` 继续拥有 Collection 标题和描述。
- Dawn `main-collection-product-grid` 继续拥有商品网格、7 Filters、排序和分页。
- `rilavere-collection-guide` 提供可选真实 Article Guide。
- `rilavere-featured-collections` 提供可选 Related Collections。
- 未配置 Article / Collection 时公开页面隐藏，不展示假卡片。
- Multicolor 继续来自 Search & Discovery / Metaobject。
- 移动端标题、横向轨道和超长标题已做结构性修复。

未完成：

- 尚未为每个真实 Collection 选择 Guide Article。
- Related Collections 尚未逐 Collection 配置。
- Room Collection 的深度内容仍是长期 IA，当前只提供可扩展槽位。
- 未做所有 16 个 Collection 的最终视觉逐页审核。

### 9.4 Product

Product 页面仍保留 Dawn 商品和交易底座。

模板顶层：

```text
main
→ related-products
→ editorial
→ provenance
```

`main` 当前 block 顺序：

```text
title
rating
price
material
variant_picker
quantity_selector
buy_buttons
commitments
rilavere_facts
details
disclosures
```

Facts 已正式整合：

1. About This Piece
2. Dimensions
3. Surface
4. Light
5. Materials & Construction
6. Care

所有 Facts：

- 来自 `product.metafields.rilavere`。
- 空字段不渲染。
- About Metafield 为空时才回退到 `product.description`。
- 使用统一的 Rilavere `<details>` Accordion。
- 支持键盘、可见焦点和 reduced motion。

Facts / Details 内容所有权已收敛：

- Facts 拥有作品叙事、Dimensions、Surface、Light、Materials、Care。
- Details 不再重复 Product Description 或 Care。
- Details 只保留 `Product reference`（Product type / SKU / approved details text）和真实 Delivery / Policy 信息。
- Facts 位于 Details 之前。

必须保留：

- Dawn Product Form。
- 真实价格、库存、变体、Quantity、Buy buttons。
- 动态 Checkout 能力和 App Blocks。
- Sold out / unavailable 的真实状态。

不得做：

- 用前端绕过无库存。
- 伪造 Size 变体或评价星级。
- 硬编码支付图标。

### 9.5 Our Story

模板顺序：

```text
hero
→ why_dimension
→ difference
→ process
→ selection
→ provenance
→ explore_more
```

实现：

- 复用 `rilavere-page-hero` 与 `rilavere-story-chapter`。
- 只保留一个 ORIGINAL provenance seal。
- 章节图片和 CTA 均可在 Theme Editor 替换。
- 未加入创立年份、发明历史、全球第一、工厂或材料参数主张。

重要：

- 这是内容章节架构，不是最终 Our Story 页面视觉。
- `/pages/about` 当前 Live 为 404。
- 后台需创建或发布 About Page 后，才可加入 OUR STORY 导航。

### 9.6 Journal Hub

模板顺序：

```text
journal-index
→ main
```

实现：

- `rilavere-journal-index` 拥有页面唯一 H1。
- `main-blog` 增加 `show_title`，模板设置为 `false`，避免重复 H1。
- 可选 Featured Article 只接受真实 Shopify Article。
- Guides、Inspiration、Behind the Art 通过真实 Article Tags 显示。
- 标签不存在时分类不公开输出。
- Dawn Article Grid、分页和 Blog 数据继续保留。
- 无文章时显示真实空态 `No articles published yet.`。

当前缺口：

- Blog 资源标题仍是 `News`，所以 H1 仍为 News。
- 当前没有真实 Article。
- Featured Article 未配置。
- 三个 Tag 分类因无文章而正确隐藏。

### 9.7 Article

模板顺序：

```text
main
→ related
```

实现：

- Dawn `main-article` 继续拥有正文、作者、日期、分享和评论能力。
- `rilavere-article-links` 提供可选真实 Product、Collection 和 Related Article。
- 不允许 Related Article 指向当前文章自身。
- 零关联资源时公开页面整段隐藏。
- Theme Editor 中显示内部配置提示。

这只是知识到商品的关系架构，不是 Article 正文生产。

### 9.8 Help / FAQ

新增模板：

```text
hero
→ content
→ topics
→ related
```

五个 Topic 槽位：

1. FAQ
2. Shipping
3. Returns
4. Order Support
5. Care

公开显示条件：

- 必须有 Heading；并且
- 必须有 approved summary 或选择真实 Shopify Page。

否则：

- 公开页面不显示。
- Theme Editor 只显示内部配置提示。

当前状态：

- `page.help` 模板已存在于 unpublished 主题。
- `/pages/help` 与 `/pages/faq` 当前 Live 均为 404。
- 五个默认 Block 只有标题，因此当前不会公开输出虚构政策内容。

### 9.9 Contact

模板顺序：

```text
hero
→ content
→ form
→ related
```

实现：

- 保留 Shopify 原生 Contact Form、验证、错误与成功状态。
- `rilavere-page-links` 只链接真实 Shopify Page。
- 没有选定 Page 时 Related 区公开隐藏。
- 不承诺响应时效。

当前 Live：

- `/pages/contact` 返回 200。
- 当前 H1：`Tell us what you are looking for.`

已确认公开信息边界：

```text
B1507, Haixi Jinrong Guangchang
Xiamen, Fujian, Zhongguo

info@rilavere.com
```

- 不公开商家电话号码。
- Contact Form 的 Phone 是访客可选输入，不是品牌公开电话。

### 9.10 Policy

模板顺序：

```text
hero
→ content
→ related
```

实现：

- 政策正文继续由 Shopify Page 或 `Settings → Policies` 管理。
- 主题只负责阅读结构和真实 Page 互链。
- 不生成法律文本或履约承诺。
- `related` 未配置时公开隐藏。

当前只读状态：

- Live Footer 检测到 Privacy。
- Terms、Shipping、Returns 不应视为已完成。

### 9.11 Footer

实现：

- Brand / About / Help / Explore / Newsletter 保持稀疏结构。
- Explore 优先读取 Theme Editor 选择的真实 Menu。
- 只有未选择 Menu 时才回退到 SHOP / Selected Pieces / New Arrivals。
- Help 自动查找 `pages['help']`，找不到时回退 `pages['faq']`。
- Contact 自动查找真实 Contact Page。
- Policies 来自 `shop.policies`，不硬编码政策 URL。

已修复问题：

- Review 发现 Rilavere Footer 的政策链接可能同时出现在 Help 区和版权底部。
- `041b9ae` 已修复：Rilavere Footer 只在 Help 区输出 policies；copyright policy list 只服务非 Rilavere、且无 Help block 的 Footer。
- 新增回归断言，独立复审 PASS。

---

## 10. 本轮关键提交

### 全站架构定义

```text
17b563d docs:define-rilavere-site-page-architecture-v1
```

### SHOP / Collection

```text
0dc1fc9 docs:plan-rilavere-shop-collection-architecture
a694ffd feat:build-menu-driven-rilavere-shop-hub
c8d416a feat:extend-rilavere-collection-content-architecture
aadb08b style:finish-rilavere-shop-and-collection-architecture
fd5d956 style:finish-rilavere-shop-and-collection-architecture
2d93a6a fix:harden-shop-collection-empty-states
4b4ff3c fix:contain-mobile-shop-rail
19f656d fix:close-shop-collection-review-findings
2f3912b fix:refine-mobile-collection-title
```

### Product Facts

```text
4213f8d docs:plan-rilavere-product-facts-integration
09e5ee1 feat:integrate-rilavere-product-facts
7bab986 fix:clarify-rilavere-product-fact-ownership
b2edaed style:unify-rilavere-product-fact-accordions
784a190 fix:harden-product-facts-accessibility
6bb78c7 fix:use-valid-liquid-fact-visibility
```

### Our Story / Journal / Article

```text
f435643 docs:plan-rilavere-editorial-architecture
d8b6731 feat:expand-rilavere-story-architecture
7d8844b feat:build-rilavere-journal-architecture
dd2b26f feat:add-rilavere-article-link-architecture
```

### Help / Contact / Policy / Footer

```text
5cd3f86 docs:plan-rilavere-support-architecture
e633e0c feat: build rilavere support architecture
041b9ae fix: prevent duplicate footer policy links
```

---

## 11. 本轮主要文件地图

### 架构 spec / plans

- `docs/Rilavere立体艺术家居装饰独立站_IA_v1.0.md`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/superpowers/specs/2026-08-28-rilavere-site-page-architecture-v1-design.md`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/superpowers/plans/2026-08-28-rilavere-shop-collection-architecture.md`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/superpowers/plans/2026-08-28-rilavere-product-facts-integration.md`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/superpowers/plans/2026-08-28-rilavere-editorial-architecture.md`
- `crystal-relief-theme/.worktrees/rilavere-launch-pages/docs/superpowers/plans/2026-08-28-rilavere-support-architecture.md`

### SHOP / Collection

- `templates/list-collections.json`
- `sections/rilavere-shop-index.liquid`
- `templates/collection.json`
- `sections/rilavere-collection-guide.liquid`
- `sections/rilavere-featured-collections.liquid`
- `assets/rilavere-pages.css`

### Product

- `templates/product.json`
- `sections/main-product.liquid`
- `snippets/rilavere-product-facts.liquid`
- `assets/rilavere-product-v2.css`
- `sections/related-products.liquid`
- `sections/rilavere-product-editorial.liquid`
- `sections/rilavere-product-provenance.liquid`
- `snippets/buy-buttons.liquid`

### Our Story / Journal / Article

- `templates/page.about.json`
- `sections/rilavere-page-hero.liquid`
- `sections/rilavere-story-chapter.liquid`
- `templates/blog.json`
- `sections/rilavere-journal-index.liquid`
- `sections/main-blog.liquid`
- `templates/article.json`
- `sections/rilavere-article-links.liquid`

### Help / Contact / Policy / Footer

- `templates/page.help.json`
- `sections/rilavere-help-index.liquid`
- `sections/rilavere-page-links.liquid`
- `templates/page.contact.json`
- `templates/page.policy.json`
- `sections/footer.liquid`

### Tests

- `tests/rilavere-shop-collection-architecture.contract.test.mjs`
- `tests/rilavere-product-facts-integration.contract.test.mjs`
- `tests/rilavere-editorial-architecture.contract.test.mjs`
- `tests/rilavere-journal-architecture.contract.test.mjs`
- `tests/rilavere-support-architecture.contract.test.mjs`
- `tests/rilavere-editorial-pages.contract.test.mjs`
- `tests/rilavere-home.contract.test.mjs`
- `tests/rilavere-commerce-pages.contract.test.mjs`

---

## 12. Unpublished 远端同步记录

目标主题：

```text
Theme ID: 137544761441
Name: Rilavere Product Detail v2 2026-08-27
Role: unpublished
```

### 12.1 已同步的架构

- SHOP Hub / Collection 架构。
- Product Facts / Product Detail 内容层级。
- Our Story。
- Journal Hub / Article relationships。
- Help / Contact / Policy / Footer。

最近一批明确上传的 12 个文件：

```text
templates/page.about.json
sections/rilavere-journal-index.liquid
sections/main-blog.liquid
templates/blog.json
sections/rilavere-article-links.liquid
templates/article.json
sections/rilavere-help-index.liquid
sections/rilavere-page-links.liquid
templates/page.help.json
templates/page.contact.json
templates/page.policy.json
sections/footer.liquid
```

### 12.2 上传时遇到的平台行为

- 第一批同时上传 `sections/main-blog.liquid` 与 `templates/blog.json` 时，Shopify 先处理了 Template，暂时把当时未知的 `show_title: false` 从 `blog.json` 删除。
- Section Schema 生效后，单独再次 Push `templates/blog.json`，远端才保留 `show_title: false`。
- 下一位同时新增 Section setting 与 Template setting 时，建议分两次上传：先 Section，再 Template；或上传后必须 Pull 读回验证。

### 12.3 远端读回验证

最近一批上传后：

- 6 个 Liquid 文件与本地 SHA256 完全一致。
- 6 个 JSON Template 通过结构断言。
- Shopify 会为 JSON Template 自动添加说明注释、重新格式化，并可能为 Block 增加空 `settings: {}`；不要用纯字节哈希误判 JSON。
- 已确认远端 `blog.json` 的 `main.settings.show_title == false`。
- 已确认远端各模板 Section 顺序正确。
- 主题角色读回仍为 unpublished。

### 12.4 推送规则

- 不执行整主题 Push。
- Theme Editor 修改后，先 Pull 到临时目录比对，不直接 Pull 覆盖工作树。
- 对 JSON Template 做结构比较，不只看哈希。
- 对 Liquid / CSS 可做 SHA256 精确比较。
- 使用 `--nodelete --strict --only ...`。
- 上传结束后再次检查 Theme Role。

---

## 13. 验证证据

### 13.1 自动测试

最终实现与 Footer 去重修复后：

```text
node --test --test-concurrency=1
123 tests
123 pass
0 fail
```

覆盖：

- Homepage / Footer。
- SHOP / Collection / Filters / responsive architecture。
- Product / Product Facts / Dawn purchase hooks。
- Our Story / Journal / Article。
- Help / Contact / Policy。
- Search / Cart / Art Finder 基础。
- Carousel browser / CDP interaction tests。

### 13.2 Shopify Theme Check

```text
191 files inspected
0 errors
11 warnings
```

11 条均为既有 Dawn / 旧代码 warning：

- `layout/password.liquid`：`scheme_classes` UndefinedObject。
- `layout/theme.liquid`：`scheme_classes` UndefinedObject。
- `sections/main-article.liquid`：`anchorId` VariableName。
- `sections/main-list-collections.liquid`：`moduloResult` VariableName。
- `sections/main-product.liquid`：`seo_media` UnusedAssign。
- `sections/main-product.liquid`：`continue` UndefinedObject。
- `sections/main-search.liquid`：`product_settings` UnusedAssign。
- `snippets/header-drawer.liquid`：3 条 `section` UndefinedObject。
- `snippets/quick-order-product-row.liquid`：OrphanedSnippet。

不要为了本轮架构交接顺手修改这些无关 warning。

### 13.3 UI / Design 机械检查

```text
Impeccable detector: []
```

### 13.4 独立复核

- Code Review 最初发现 Footer policies 重复输出风险。
- 修复后再次复审：PASS。
- 完成度验收：SHIP，仅限上传 unpublished，不代表可以发布 Live。

### 13.5 尚未做的视觉验收

- 本轮 Our Story、Journal、Help、Contact / Policy 只做结构，没有最终页面设计。
- 没有针对这些新架构页面做完整 375 / 768 / 1024 / 1440 截图审美审核。
- 不应把 Contract Tests 通过描述成 Peter 已经批准最终画面。

---

## 14. Shopify Admin / Theme Editor 的关键限制

### 14.1 Alternate Template 分配限制

Shopify Admin 中 Page / Blog 的 `Theme template` 下拉选项通常基于当前 **Live Theme** 中存在的模板。

因此：

- `page.help`、新 `page.about` 等模板只在 unpublished 主题时，后台资源编辑页可能看不到这些模板。
- 这不是模板上传失败。
- 当前可在 unpublished Theme Editor 顶部 Template Selector 中选择模板，并通过 `Preview → Change` 选择 Hidden 或 Visible 资源进行预览。
- 真正上线前，在模板进入 Live 后再给 Page / Blog / Article 分配对应 Template。

官方参考：

`https://help.shopify.com/en/manual/online-store/themes/theme-structure/templates`

### 14.2 后台对象与主题配置的影响范围

- 新建 Hidden Page：通常不会影响 Live 导航，可安全作为预览资源。
- 修改 Main menu：会立即影响 Live。
- 发布 Page：可能通过直接 URL 被访问。
- 修改 Blog title / handle：可能影响 Live 标题、URL 和已有菜单。
- 修改 `Settings → Policies`：会影响真实店铺政策与 Footer。
- 修改 unpublished Theme Editor：不发布 Live，但会改变远端 JSON 配置；下一次 CLI Push 前要同步。

---

## 15. 当前缺口与风险

### P0 — 发布边界

- 架构主题仍 unpublished。
- 未经 Peter 明确指令，不 Publish。
- 不把架构完成解释成可上线。

### P0 — 支付 / 库存 / 交易闭环未完成

- 支付渠道未配置完成。
- 库存尚未上架。
- Sold out 是真实状态。
- 不执行伪造库存、假支付图标或虚假测试订单。

### P1 — SHOP 根链接与 Hub 不一致

- Admin SHOP 根链接：`/collections/all`。
- 新 Hub：`/collections`。
- 点击 SHOP 根标题目前不会进入新 Hub。
- 改菜单会影响 Live，需要 Peter 明确确认。

### P1 — JOURNAL 名称和内容未配置

- 菜单显示 JOURNAL，但 Blog 资源仍叫 News。
- Live `/blogs/news` 是 Dawn 默认 News 页面。
- Unpublished 有 Journal 架构和真实空态，但 H1 仍是 News。
- 无 Article、Tags、Featured Article。

### P1 — About / Help 资源缺失

- `/pages/about` 404。
- `/pages/help` 404。
- `/pages/faq` 404。
- Templates 已存在，但没有可公开资源。

### P1 — Template 未分配

- Unpublished-only alternate templates 不能直接从当前 Live 的资源下拉中分配。
- 先用 Theme Editor 预览；上线前再分配。

### P1 — Policies 不完整

- 当前只检测到 Privacy。
- Terms、Shipping、Returns 未确认。
- 不允许 AI 自行生成业务承诺或法律文本。

### P1 — 全站视觉尚未完成

- Our Story、Journal、Help 等只有结构。
- 不要直接开始全站视觉重做；一次只处理 Peter 指定的页面。

### P2 — 内容关系未绑定

- Collection Guide 未逐 Collection 绑定。
- Related Collections 未配置。
- Article Related Product / Collection / Article 未配置。
- Contact / Help / Policy 的 Page links 未配置。
- 这些内容为空时当前代码会正确隐藏。

### P2 — 公共素材库未完成

- 制作过程、包装、背面、ORIGINAL、Size Guide 的全店公共素材仍不足。
- 不用生成图伪装成真实包装或结构事实。

### P2 — 主仓库 dirty

- `crystal-relief-theme/main` 仍有未提交 Product Facts 副本和异常 0 字节文件。
- 不要因为 launch 工作树已有正式实现，就擅自清理 main。

---

## 16. 推荐下一步顺序

### 阶段 A：建立可预览的后台内容容器

目标：让 unpublished 架构能绑定真实 Shopify 资源，但仍不发布页面。

1. 创建或确认 Hidden Page：
   - Our Story，建议 handle `about`。
   - Help，建议 handle `help`。
   - Contact 已存在，不重复创建。
2. 不填虚假品牌历史、Shipping、Returns 或响应时效。
3. 在 unpublished Theme Editor 中选择：
   - Pages → about
   - Pages → help
   - Pages → contact
   - Pages → policy
   - Blogs → default / news
   - Blog posts → default
4. 使用 `Preview → Change` 选择真实或 Hidden 资源。
5. 保存 Theme Editor 后，先把远端 JSON Pull 到临时目录，记录配置差异。

如果下一位没有 Shopify Admin / 浏览器能力，应给 Peter 一份简短点击路径，不要假装已完成后台操作。

### 阶段 B：收敛两个全局路由决定

必须先征得 Peter 确认：

1. SHOP 根项是否从 `/collections/all` 改为 `/collections`。
2. Blog 显示名称是否从 `News` 改为 `JOURNAL`，还是只在 Theme Editor 设置 Heading Override。

注意：这两项会影响 Live 导航或 Live 内容标题，不能自行决定。

### 阶段 C：绑定真实关系

有真实资源后再做：

- SHOP / Collection：选择真实 Guide Article 与 Related Collections。
- Journal：真实 Article 使用精确 Tags：`Guides`、`Inspiration`、`Behind the Art`。
- Article：选择真实 Product、Collection、Related Article。
- Help：只有 approved summary 或真实 Page 才显示 Topic。
- Contact / Policy：选择真实 Page links。
- Footer：选择专用 Explore Menu 比直接修改全局 `footer` menu 更安全。

### 阶段 D：架构预览 QA

不做最终审美，只验证：

- 路由 200 / 404 是否符合预期。
- 页面只有一个 H1。
- 空 Section 是否正确隐藏。
- Menu / Article / Product / Collection 链接是否指向真实资源。
- Dawn Filters、Sorting、Pagination、Product Form、Search、Cart 未被破坏。
- 375 / 768 / 1024 / 1440 无横向溢出。
- 键盘焦点、Accordion、Contact Form 可用。

### 阶段 E：再由 Peter 选择下一张页面

架构确认后再问 Peter 哪个页面进入视觉阶段。

推荐优先级：

1. SHOP Hub
2. Collection
3. Our Story
4. Journal
5. Help / Contact / Policy

不要一次性设计全部页面。

### 阶段 F：交易条件准备好以后

仅在业务后台准备完成后：

1. Settings → Payments 配置真实渠道。
2. Settings → Shipping and delivery 配置真实范围与费用。
3. Settings → Policies 填入已批准内容。
4. 上架真实库存和变体。
5. 验证 Product → Cart → Checkout。
6. 再做真实测试订单、退款与通知。

这不是当前下一步。

---

## 17. 安全操作命令

在 launch 工作树执行：

```powershell
Set-Location "[local-project-workspace]\crystal-relief-theme\.worktrees\rilavere-launch-pages"

git status --short
git branch --show-current
git log -5 --oneline

node --test --test-concurrency=1
shopify theme check --fail-level error --no-color
shopify theme list --json
```

定向测试：

```powershell
node --test tests\rilavere-shop-collection-architecture.contract.test.mjs
node --test tests\rilavere-product-facts-integration.contract.test.mjs
node --test tests\rilavere-editorial-architecture.contract.test.mjs tests\rilavere-journal-architecture.contract.test.mjs
node --test tests\rilavere-support-architecture.contract.test.mjs
```

安全增量 Push 模式：

```powershell
shopify theme push `
  --theme 137544761441 `
  --nodelete `
  --strict `
  --only <本批明确文件>
```

如果同时新增 Section Schema 和 Template Setting：

```text
先 Push Section
→ 再 Push Template
→ Pull 到临时目录
→ 校验 JSON 结构
→ 再确认 Theme Role
```

严禁：

```text
shopify theme push --live
shopify theme publish
对 137544761441 做未经比对的整主题 Push
把远端 Pull 直接覆盖 dirty main
git reset --hard
git clean -fd
```

---

## 18. 下一位 Codex 开始清单

- [ ] 完整阅读本文、IA 和 Site Page Architecture v1。
- [ ] 明确当前用户要的是后台资源配置、架构 QA，还是某一页面视觉；不要自行扩张。
- [ ] 检查 main 和 launch worktree 的 Git status。
- [ ] 保留 main 的所有 dirty 内容。
- [ ] 确认 launch 分支 HEAD 不低于 `041b9ae`。
- [ ] 重新 `shopify theme list --json`，确认 `137544761441` 仍为 unpublished。
- [ ] 不修改 Live Theme。
- [ ] 不发布 Theme、Page、Collection 或 Policies，除非 Peter 明确授权。
- [ ] 不伪造支付、库存、评价、尺寸、物流或退货事实。
- [ ] 记住 SHOP 根链接与 Hub 当前不一致。
- [ ] 记住 Blog 资源仍叫 News。
- [ ] 记住 About / Help 当前为 404。
- [ ] Theme Editor 保存后先同步远端配置，再做下一次 CLI Push。
- [ ] 如果开始视觉工作，按项目 Frontend Design Workflow 一页一页执行。
- [ ] 向 Peter 汇报时默认简短，分“页面 / 其他”。

---

## 19. 交接终态

当前可以安全继续的本地基线是：

```text
crystal-relief-theme/.worktrees/rilavere-launch-pages
branch: codex/rilavere-launch-pages
HEAD: 041b9ae
status: clean
```

当前可以安全继续预览和增量上传的远端目标是：

```text
Rilavere Product Detail v2 2026-08-27
Theme ID: 137544761441
Role: unpublished
```

当前真正完成的是：

```text
长期 IA 已被翻译成 Dawn / Shopify 可持续填充的页面骨架；
SHOP、Collection、Product Facts、Story、Journal、Article、Help、Contact、Policy、Footer 的结构已进入 unpublished；
Filters、Multicolor、16 Collections 和 SHOP 导航已进入真实 Shopify 数据层。
```

当前没有完成的是：

```text
最终页面视觉与内容；
About / Help 等公开资源与模板分配；
Journal 正式命名与文章；
SHOP 根链接到 Hub 的决策；
完整 Policies；
支付、库存和交易闭环；
Live 发布。
```

下一位 Codex 应先建立 Hidden Page / Blog 预览资源并确认两个全局路由决定，再由 Peter 指定哪个页面进入视觉阶段；不得把 handoff 当成 IA，也不得把架构完成当成页面或交易闭环完成。

