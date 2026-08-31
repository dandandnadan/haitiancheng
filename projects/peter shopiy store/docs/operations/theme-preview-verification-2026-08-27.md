# Rilavere 商品详情主题预览验证

> 2026-08-28 更新：16 个自动 Collections 已发布到 Online Store，并已按 IA 分组加入主菜单 SHOP。详见 `collection-publication-navigation-2026-08-28.md`。本文件中“Collections 未发布”的原始结论仅代表 2026-08-27 预览时点。

**日期：** 2026-08-27  
**主题：** Rilavere Product Detail v2 2026-08-27  
**Theme ID：** `137544761441`  
**状态：** 未发布（UNPUBLISHED）  
**预览入口：** https://wm32sa-md.myshopify.com?preview_theme_id=137544761441

## 本次变更

在远端未发布主题的真实版本上增量合并以下三个文件，未覆盖主题中已有的材质卡、购买区、承诺区和详情结构：

- `snippets/rilavere-product-facts.liquid`
- `sections/main-product.liquid`
- `templates/product.json`

远端读回的 3 个文件 MD5 与本地预览副本完全一致；主题角色读回仍为 `UNPUBLISHED`。

## 自动检查

- Rilavere PDP 静态测试：通过。
- Collection Matrix 测试：通过。
- Shopify Theme Check：0 error；11 warning。
- 11 个 warning 均位于原主题已有文件或已有代码行，本次新增 snippet 为 0 warning。
- 界面机械检测仅报告 `main-product.liquid` 中原有的 3 个库存状态 RGB 颜色提示，本次没有新增检测问题。

## 三种商品实页验证

| 商品 | 尺寸 / 方向 | 首图 | 六个事实分区 | 材质 | 背板规则 | 保养 | 空引用 |
|---|---|---|---|---|---|---|---|
| Rooted in Light | 20 × 20 cm / Square | 通过 | 通过 | Resin / Glass / Wood | 含 fold-out tabletop stand | 通过 | 未渲染 |
| Wings in Bloom | 30 × 40 cm / Portrait | 通过 | 通过 | Resin / Glass / Wood | 明确无 tabletop stand | 通过 | 未渲染 |
| Where We Gather | 30 × 40 cm / Landscape | 通过 | 通过 | Resin / Glass / Wood | 明确无 tabletop stand | 通过 | 未渲染 |

六个分区为：About This Piece、Dimensions、Surface、Light、Materials & Construction、Care。

## 移动端与可访问性

- 390 × 844 视口验证通过。
- `<summary>` 可以获得键盘焦点。
- 按 Enter 可展开对应 `<details>`。
- 折叠内容在移动端无横向溢出。

## 截图证据

- `docs/rilavere/evidence/pdp-rooted-in-light-desktop.png`
- `docs/rilavere/evidence/pdp-rooted-in-light-mobile.png`
- `docs/rilavere/evidence/pdp-wings-in-bloom-desktop.png`
- `docs/rilavere/evidence/pdp-where-we-gather-desktop.png`
- `.impeccable/review/desktop.png`
- `.impeccable/review/mobile.png`

## 审查结论

本轮使用单对话内的降级完成审查（未使用 subagent）。结论为 `ship`：该增量区块沿用现有主题的字体、矿物色背景、分隔线和折叠交互，不引入新的视觉体系；商品事实、材料、尺寸背板规则和保养说明均来自已确认数据。

## 尚未执行

- 未发布 16 个自动 Collections。
- 未发布主题。
- 未在 Search & Discovery 后台添加 7 个 Filters。
- 未执行最终线上购买流程验证。

以上操作需先完成筛选器后台配置，并由商家分别批准 Collection 发布与主题发布。

