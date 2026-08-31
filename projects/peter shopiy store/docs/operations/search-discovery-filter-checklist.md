# Rilavere Search & Discovery 筛选器配置清单

这一步需要在 Shopify 后台手工完成。当前自动 Collections 已创建，但保持未发布；以下筛选器配置不会改变商品内容。

## 后台路径

`Shopify Admin → Apps（应用）→ Search & Discovery → Filters（筛选器）`

## 添加顺序

请按下面顺序保留或添加 7 个筛选器：

1. **Availability**：Shopify 标准来源“可用性/库存状态”。
2. **Style**：产品 Metafield `rilavere.style`。
3. **Subject**：产品 Metafield `rilavere.subject`。
4. **Room**：产品 Metafield `rilavere.room`。
5. **Color**：产品 Metafield `rilavere.color_family`。
6. **Size**：产品 Metafield `rilavere.available_sizes`。
7. **Price**：Shopify 标准来源“价格”。

添加自定义筛选器时，Source（来源）要选择 **Product metafield / 产品元字段**，并确认 namespace 是 `rilavere`，不要选择同名的商品标签或其他应用字段。

## 保存前检查

- 7 个筛选器的顺序与上面一致。
- Style、Subject、Room、Color、Size 的来源均以 `rilavere.` 开头。
- 不添加 Mood：情绪词用于内容表达，不作为当前导航筛选。
- 不添加独立 Card Image：商品媒体第 1 张继续统一用于首页、商品卡和 PDP 首图。
- 若界面显示某字段不可用于筛选，请截图该提示，不要改字段类型或重新建同名字段。

## 保存后需要提供的证据

请截一张能同时看到 7 个筛选器名称和顺序的后台截图，放到：

`docs/rilavere/evidence/search-discovery-filters.png`

如果不方便自己保存文件，也可以直接把截图发到当前对话，我来整理。

## 后续前台验证

等 Collections 和主题获准发布后，在 Shop All 页面各选一次：

- Style：Contemporary
- Subject：Wildlife
- Room：Living Room
- Color：任一当前有商品的颜色
- Size：20 × 20 cm

逐项记录筛选前后的商品数量，并确认清除筛选后恢复全部商品。此验证应在发布后进行；当前不要提前发布 Collections 或主题。

