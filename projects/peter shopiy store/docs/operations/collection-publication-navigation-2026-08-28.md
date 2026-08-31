# Rilavere Collection 发布与主导航更新记录

**日期：** 2026-08-28  
**店铺：** Rilavere（rilavere.com）

## Collection 发布结果

- Online Store Publication ID：`gid://shopify/Publication/140511772769`
- 已发布自动 Collection：16 个
- `publishedOnPublication=true`：16/16
- 每个 Collection 的已发布渠道数：1
- GraphQL userErrors：0
- 16 个前台 Collection URL：全部 HTTP 200
- Collection 页面已输出 Shopify Filter/Facets 标记

| 分组 | Collection | Handle | 商品数 |
|---|---|---|---:|
| Style | Contemporary Wall Art | `contemporary-wall-art` | 5 |
| Style | Rustic Wall Art | `rustic-wall-art` | 3 |
| Style | Botanical Wall Art | `botanical-wall-art` | 5 |
| Style | Coastal Style Wall Art | `coastal-style-wall-art` | 3 |
| Style | Traditional Wall Art | `traditional-wall-art` | 6 |
| Subject | Wildlife Wall Art | `wildlife-wall-art` | 8 |
| Subject | Holiday Wall Art | `holiday-wall-art` | 6 |
| Subject | Landscape Wall Art | `landscape-wall-art` | 7 |
| Subject | Floral & Botanical Wall Art | `floral-botanical-wall-art` | 7 |
| Subject | Coastal Scene Wall Art | `coastal-scenes-wall-art` | 3 |
| Subject | Architecture Wall Art | `architecture-wall-art` | 4 |
| Room | Wall Art for Living Rooms | `wall-art-for-living-rooms` | 15 |
| Room | Wall Art for Bedrooms | `wall-art-for-bedrooms` | 11 |
| Room | Wall Art for Dining Rooms | `wall-art-for-dining-rooms` | 5 |
| Room | Wall Art for Offices | `wall-art-for-offices` | 11 |
| Room | Wall Art for Entryways | `wall-art-for-entryways` | 18 |

## Main menu 更新

- Menu ID：`gid://shopify/Menu/213190901857`
- Handle：`main-menu`
- 更新前：Home / Catalog / Contact
- 更新后：SHOP / JOURNAL / CONTACT
- `SHOP` 指向 `/collections/all`，并包含 Shop All、By Style、By Subject、By Room。
- `JOURNAL` 指向现有 Blog：`/blogs/news`。
- `CONTACT` 保留并指向已发布页面：`/pages/contact`。

```text
SHOP
├── Shop All
├── By Style
│   ├── Contemporary
│   ├── Rustic
│   ├── Botanical
│   ├── Coastal
│   └── Traditional
├── By Subject
│   ├── Wildlife
│   ├── Holiday
│   ├── Landscape
│   ├── Floral & Botanical
│   ├── Coastal Scenes
│   └── Architecture
└── By Room
    ├── Living Room
    ├── Bedroom
    ├── Dining Room
    ├── Office
    └── Entryway
```

独立读回确认：菜单层级、标题、URL 与 Collection Resource ID 全部一致；首页 HTML 已包含 SHOP、JOURNAL、CONTACT 和首尾 Collection 链接。

## 暂未加入

- OUR STORY：现有 About 页面仍为未发布草稿，未加入导航，避免产生不可用链接。
- New Arrivals / Best Sellers / Trending：尚未建立明确、可验证的运营规则，不创建空 Collection。
- Color / Size Collection：根据 IA，继续作为 Filter 使用，不创建导航 Collection。

## 后续

1. About 页面内容审核并发布后，将 OUR STORY 插入 JOURNAL 之前。
2. 验证 SHOP 在当前主题中以 Mega Menu 或可接受的三级下拉形式显示。
3. 完成 7 个 Search & Discovery Filters 的最终截图验收。
4. 处理商品页 Sold out 问题后，再做加入购物车和结账验证。

