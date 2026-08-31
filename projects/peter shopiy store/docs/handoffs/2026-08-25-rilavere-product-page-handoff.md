# Rilavere 产品详情页开发交接

**日期：** 2026-08-25  
**主题：** `crystal-relief-theme`  
**品牌状态：** Rilavere v0.1 暂定工作版  
**当前状态：** 产品详情页完成后按 Peter 要求暂停；其余页面尚未继续开发。

## 1. 代码位置与发布状态

- 正式开发仓库：`crystal-relief-theme`
- 隔离工作树：`crystal-relief-theme/.worktrees/rilavere-launch-pages`
- 开发分支：`codex/rilavere-launch-pages`
- 当前 HEAD：`cd17134` — `fix: isolate Rilavere product detail styles`
- 基线分支：`main`，当前仍停留在 `9cb4807`
- 本批代码尚未合并到 `main`。
- 本批代码没有推送到 Shopify、没有上传主题，也没有 Publish。

恢复开发时应继续使用上述隔离工作树和分支，不要在 `main` 重新制作同一批改动。

## 2. 今天完成的内容

### 2.1 整站页面规格与计划

- 完成其余首发页面的整站设计规格，明确产品详情、集合、搜索、购物车、About、Contact、政策页和 Art Finder 的 Dawn 保护边界。
- 将实施拆分为交易页面、品牌/信息页面、Art Finder 与整站验收三份计划。
- SEO/GEO 继续保持“已提出、暂缓实施”，没有新增相关代码。

### 2.2 隔离开发环境

- 创建 `codex/rilavere-launch-pages` 分支和隔离工作树。
- 基线验证为 44/44 Node 测试通过；Theme Check 退出码 0，存在 Dawn 原有 11 条 warning。
- 没有修改 `shopify-dawn-original`，也没有触碰 Logo 设计源文件。

### 2.3 非首页页面共享基础

- 新增 `assets/rilavere-pages.css`，建立产品、集合、搜索、购物车和普通页面可复用的 Rilavere 视觉基础。
- 继续使用 Mineral Canvas、Warm-White Surface、Near-Black Ink、Amber Edge Light、Marcellus 与 Karla。
- 加入可见键盘焦点、减少动态效果和页面模板 suffix 样式挂载点。
- 样式没有覆盖当前首页视觉；首页仍沿用已经批准的实现。

### 2.4 产品详情页

- 继续使用 Dawn 的 `main-product`，没有重写商品购买逻辑。
- 保留商品标题、媒体画廊、放大、价格、比较价格、库存、变体、数量、加入购物车、动态结账、描述、分享、Disclosures、推荐商品和 App Blocks。
- 当前商品只有默认变体时，Dawn 不显示没有选择意义的尺寸控件；以后在 Shopify 后台增加真实 `Size` 变体后，原生变体选择会自动生效。
- 产品标题、价格、图库、购买按钮和推荐商品已统一为当前 Rilavere 视觉语言。
- 推荐商品使用方形媒体，并允许显示第二张商品图。

### 2.5 ORIGINAL 来源说明区

- 新增 `sections/rilavere-product-provenance.liquid`。
- 默认标题：`Authentic Rilavere provenance.`
- 默认说明只表达：`ORIGINAL` 表示正版 Rilavere 来源。
- 支持 Theme Editor 上传经过核验的产品细节图、控制印章显示、修改标题/正文和选择配色。
- 没有图片时，公开页面不会显示虚构占位图；仅在 Theme Editor 中显示配置提示。
- 该 Section 被限制为只能添加到 Product 模板，避免被误放到集合或普通页面。
- 没有使用 `EST.`、`FIRST`、`1ST`、`THE ORIGINAL`、`WORLD'S FIRST` 或 `invented by`。

## 3. 关键提交

- `9617c15` — `feat: establish Rilavere launch page foundation`
- `332698d` — `fix: strengthen Rilavere page foundation`
- `16afea2` — `feat: shape the Rilavere product detail journey`
- `cd17134` — `fix: isolate Rilavere product detail styles`

相对 `main` 的产品页开发改动为 5 个文件，新增约 398 行、删除 3 行：

- `layout/theme.liquid`
- `assets/rilavere-pages.css`
- `sections/rilavere-product-provenance.liquid`
- `templates/product.json`
- `tests/rilavere-commerce-pages.contract.test.mjs`

## 4. Dawn 功能保护结果

以下能力仍由 Dawn / Shopify 原生代码提供：

- 商品媒体与 Lightbox。
- 商品标题、价格、比较价格和库存。
- 变体选择与变体联动。
- 数量选择、加入购物车和错误反馈。
- 动态结账按钮。
- Disclosures、推荐商品和 App Blocks。
- Shopify Cart 与托管 Checkout 入口。

产品页样式已经限制在主 `MainProduct` 实例，不会误作用到 Quick Add 克隆内容或 Featured Product Section。

## 5. 验证与审查记录

- 产品页完成后的 Node 契约测试：48/48 通过。
- Shopify Theme Check：退出码 0；174 个文件中仍为 Dawn 原有 11 条 warning，没有新增阻断错误。
- `git diff --check`：通过。
- 隔离工作树：干净。
- 规格符合性审查：通过。
- 代码质量审查：通过；所有 Critical 和 Important 问题均已修复。

保留两个非阻断优化项，后续做产品页实机微调时处理：

- 宽屏下来源图片的 `sizes` 可以进一步按 Dawn 最大页面宽度收紧，减少选择过大图片资源的可能。
- 当后台图片没有填写 alt 时，目前回退到本区标题；后续可增加独立 alt 设置或采用明确的空 alt 策略。

## 6. Shopify Theme Editor 手动配置

代码合并并通过 Shopify CLI 打开开发主题后，在一个真实产品页中检查 `Rilavere provenance` Section：

- 上传经过核验的浮雕微距、斜侧或细节图。
- 检查并批准标题与正文。
- 决定是否显示独立 ORIGINAL provenance seal。
- 选择与产品页相符的 Color scheme。
- 检查 Related products 的真实商品与第二张图片。

如果不希望某个产品模板显示来源说明，可在对应产品模板中移除该 Section；不要删除 Dawn 的 `main-product`。

## 7. Shopify Admin 手动配置

主题代码不会替代以下后台数据，预览前需要逐项确认：

- 商品名称、描述、价格、比较价格和币种。
- 商品主图、正面图、斜侧图、浮雕微距和场景图。
- SKU、库存、重量、可售状态和真实规格。
- 如果商品只有一个规格，保留单默认变体即可。
- 只有确认同一商品存在多个真实尺寸后，才增加 `Size` 变体。
- 推荐商品数据与 Search & Discovery 配置。

未经核实的 USD 39.99、20/30 规格、约 6 mm 浮雕高度、发货时效和退换承诺不得写入正式商品数据或页面文案。

## 8. 当前暂停边界与下一步

Peter 已要求“做完产品页面就暂停”，因此以下内容仍未开始实现：

- 集合 / All Products 页面深化。
- 搜索结果页深化。
- 购物车页面深化。
- About、Contact 和政策页面。
- 独立 Art Finder 页面。
- 整站响应式最终检查与 Theme Editor 总交接。

恢复时按以下顺序继续：

1. 在 `codex/rilavere-launch-pages` 工作树继续集合与搜索页面。
2. 完成购物车页面并验证 Checkout 入口。
3. 完成 About、Contact 与政策页面。
4. 完成独立 Art Finder。
5. 做 375 / 768 / 1024 / 1440 响应式检查和 Shopify CLI 实机验证。
6. 经 Peter 确认后再决定是否合并到 `main`、上传为 Unpublished Theme；不得自动 Publish。

## 9. 今日简要总结

今天先把首页之后的整站页面方向、Dawn 功能边界和实施计划完整确定下来；随后建立隔离工作树，完成非首页页面的共享视觉基础和产品详情页。产品页现在已经延续 Rilavere v0.1 风格，同时保留 Dawn 的真实交易能力，并新增了可配置、不过度宣称的 ORIGINAL 来源说明区。经过测试、Theme Check、规格审查和代码质量审查后，按 Peter 要求在产品页完成节点暂停。

