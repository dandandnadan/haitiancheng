# Rilavere Multicolor 筛选色样更新记录

**日期：** 2026-08-28  
**范围：** Search & Discovery 的 Color 筛选视觉样本

## 结果

- Shopify 已存在 `Rilavere Color Family.swatch_image` 单图片字段，无需修改元对象结构。
- 已生成并保存多色色样：`docs/rilavere/assets/rilavere-multicolor-filter-swatch-v1.png`。
- 已上传 Shopify Files。
- File ID：`gid://shopify/MediaImage/33122664874081`。
- CDN：`https://cdn.shopify.com/s/files/1/0650/5014/8961/files/rilavere-multicolor-filter-swatch-v1.png?v=1787886374`。
- 已绑定到 Multicolor Metaobject：`gid://shopify/Metaobject/186513096801`。
- Shopify 独立读回：`swatch_image` 引用正确，文件状态 `READY`，GraphQL userErrors 为 0。

## 不变内容

- Multicolor 的 `swatch_color` 保持空值，不用虚构单一十六进制颜色。
- 其他九个 Color Family 的单色色值保持不变。
- 商品对 Color Family 的引用未修改。

## Search & Discovery 设置

在 Color 筛选器中启用视觉样本：

- Label：`label`
- Visual style：`Swatch`
- Swatch color：`swatch_color`
- Swatch pattern / Use images when available：`swatch_image`

保存后，普通颜色使用色块，Multicolor 使用多色图片。

