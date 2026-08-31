# Rilavere 商品数据基础迁移报告

> 2026-08-27 补充：预览验证发现旧 Windows 执行未可靠匹配尺寸中的 `×`，导致 7 款 20 × 20 cm 商品暂时写入了大尺寸背板规则。生成器与回归测试已改为编码安全的尺寸判断，并已将这 7 款的 `backing_description` 和 `display_modes` 修正为含折叠桌面支架、同时支持 Tabletop 与 Wall。详见 `compact-display-correction-report-2026-08-27.json`。

**日期：** 2026-08-27  
**店铺：** Rilavere（rilavere.com）  
**范围：** Color Family、Product Metafield Definitions、现有 20 款商品结构化数据回填

## 结果

- Color Family Metaobject Definition：1 个
- Color Family Entries：10 个
- Rilavere Product Metafield Definitions：23 个
- 已回填商品：20 款
- 每款已写入 Metafields：19 个
- 商品 Metafield 总值：380 个
- 写入批次：4 批，每批 5 款
- GraphQL userErrors：0
- 最终验证：20/20 通过

## Color Family

Definition：

- GID：gid://shopify/MetaobjectDefinition/13141377121
- Type：rilavere_color_family
- Storefront access：PUBLIC_READ
- Entries：Blue、Green、Gold、Red、White、Neutral、Warm Earth、Purple、Teal、Multicolor

10 个 Entry Handle 唯一，sort_order 为 1–10。

## Metafield Definitions

namespace：rilavere

已创建：

- style
- subject
- room
- color_family
- available_sizes
- orientation
- mood
- taxonomy_version
- about_this_piece
- dimension_summary
- surface_summary
- light_summary
- raised_material
- substrate_material
- frame_material
- backing_description
- display_modes
- care_instructions
- package_contents
- related_guide
- behind_the_art
- related_collections
- related_products

Style、Subject、Room 已启用 Smart Collection Condition 和 Admin Filterable。全部 Definitions 的 Storefront access 为 PUBLIC_READ。

## 商品事实

已写入的全局确认事实：

- Raised material：High-transparency resin
- Substrate：Glass
- Frame：Wood
- 已确认 Care Instructions
- Package contents：已安装成品＋四个泡沫护角
- 20 × 20 cm：Tabletop＋Wall，带 fold-out tabletop stand
- 大于 20 × 20 cm：Wall only，无 tabletop stand

未写入：

- 20 × 20 cm 临时 450 g 毛重
- 任何包装尺寸估算
- 产品净重
- 准确产品厚度
- 准确包装重量或三边尺寸
- 背板材质和悬挂件承重

## 分类与 PDP

20 款均已写入：

- Style
- Subject
- Recommended Room
- Color Family
- Available Size
- Orientation
- 恰好三个 Mood
- taxonomy_version 1.0
- About This Piece
- Dimension
- Surface
- Light

所有分类值均通过 Shopify Definition Choices 与本地 Manifest 双重验证。

## 不可变字段验证

以下字段与迁移前基线完全一致：

- Product title
- Handle
- Vendor
- Product type
- 官方 Product Category
- SKU
- Price
- Featured media ID 与 URL
- ACTIVE 状态
- Online Store URL

## 调试记录

1. Windows PowerShell 5.1 读取 UTF-8 JSON 时曾损坏乘号字符。所有脚本已改为显式 Encoding UTF8，并在 PowerShell 5.1 与 7 下通过。
2. Shopify 会规范化 JSON 中的 Unicode 转义。读回验证已改为解析 JSON 后做结构比较。
3. Definitions 首次读回传入 first=100，被 Connector 最大 50 限制拒绝。最终使用 first=50 成功读回全部 23 个 Definitions。
4. Provisional 扫描曾误命中 Metafield GID 中的数字 450。最终扫描范围限制为业务 key/value，20 款无临时物流内容。

## 证据文件

- docs/rilavere/catalog-taxonomy-v1.json
- docs/rilavere/product-facts-v1.json
- docs/rilavere/product-classification-v1.json
- docs/rilavere/product-pdp-content-v1.json
- docs/rilavere/color-family-create-report.json
- docs/rilavere/metafield-definition-create-report.json
- docs/rilavere/product-metafield-payloads-v1.json
- docs/rilavere/product-baseline-before-metafields-2026-08-27.json
- docs/rilavere/product-metafield-write-report-2026-08-27.json

## 下一阶段

1. 迁移并全局安装 creating-rilavere-shopify-listings。
2. 根据已写入数据创建达到门槛的自动 Collections。
3. 在 Search & Discovery 中启用 Filters。
4. 在未发布主题预览 PDP 结构化内容。

