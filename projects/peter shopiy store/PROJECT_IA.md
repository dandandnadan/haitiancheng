# 立体艺术家居装饰独立站 IA v1.0

## 一、整站核心原则

网站不是单纯的“商品目录 + 品牌故事”，而是由四个主要入口组成：

**SHOP / OUR STORY / JOURNAL / CONTACT**

Logo 负责返回 **Home**。

其中：

- **SHOP**：商品发现与购买
- **OUR STORY**：解释品牌是谁、产品为什么特别
- **JOURNAL**：内容中心，同时承担 Blog 功能
- **CONTACT**：直接联系品牌，同时在 Footer 保留
- **FAQ / Shipping / Returns / Policies**：归入 Help / Footer，不占一级导航

整站内容围绕一个核心产品概念展开：

> **Dimension**

即作品不仅有二维图像，还有真实的立体层次、晶透表面与光线表现。

---

# 二、全站一级结构

```text
HOME
│
├── SHOP
│
├── OUR STORY
│
├── JOURNAL
│
└── CONTACT
│
└── Global Utilities
    ├── Search
    ├── Account
    └── Cart
```

移动端保持同样的信息结构，仅改变菜单呈现形式。

---

# 三、HOME

## 页面职责

Home 不承担大量知识解释。

它主要完成五件事：

1. 让用户第一眼觉得产品漂亮
2. 快速理解“这不是普通平面作品”
3. 建立品牌的核心产品概念
4. 帮助用户进入商品发现
5. 将用户分流至 Story / Journal / Collection / Product

## 内容框架

```text
HOME

Hero
↓
核心产品视觉 / 品牌主张

Featured / New Works
↓
直接进入商品

Product Difference
↓
Dimension / Surface / Light
只解释最核心的差异

Collection Discovery
↓
Style / Subject / Room 等入口

Featured Works / Best Sellers
↓
进一步商品发现

Our Story Teaser
↓
进入 OUR STORY

Journal Teaser
↓
Guides / Inspiration / Behind the Art

Newsletter
↓
Footer
```

首页保持**视觉优先、文字克制**。

完整解释交给 Story 和 Journal。

---

# 四、SHOP

SHOP 是商品体系的总入口。

## 一级结构

```text
SHOP

Shop All

By Style
├── Abstract
├── Modern
├── Minimalist
├── ...
└── 动态扩展

By Subject
├── Floral
├── Landscape
├── Architecture
├── Animals
├── ...
└── 动态扩展

By Room
├── Living Room
├── Bedroom
├── Dining Room
├── Office
└── ...

Discover
├── New Arrivals
├── Best Sellers
└── Trending
```

具体 Collection 不在 IA 阶段全部写死，根据未来商品结构和数据扩充。

---

# 五、商品发现六维模型

所有商品使用六个维度组织：

| 维度 | 网站定位 |
|---|---|
| Style | 核心 Collection |
| Subject | 核心 Collection |
| Room | 核心 Collection + 内容 |
| New / Trending / Best Sellers | 运营型 Collection |
| Color | Filter 为主 |
| Size | Filter 为主 |

## 原则

### Style

回答：

> 我喜欢什么风格？

例如 Abstract / Modern / Minimalist。

适合作为长期 Collection。

---

### Subject

回答：

> 我想看什么内容？

例如 Floral / Landscape / Architecture。

适合作为长期 Collection。

---

### Room

回答：

> 我的这个空间适合什么？

例如：

**Wall Art for Living Rooms**

Room 是商品体系与 Journal 之间最重要的连接点之一。

---

### Discover

回答：

> 现在有什么值得看？

主要服务运营和转化：

- New Arrivals
- Trending
- Best Sellers

---

### Color

首先作为筛选条件。

例如：

Neutral / Blue / Green / Colorful。

如果未来数据证明：

> Blue Wall Art

本身具有大量需求，同时商品数量足够，再升级成正式 Collection。

---

### Size

主要属于购买条件：

- 20 × 20 cm
- 30 × 40 cm
- 40 × 40 cm

原则上作为 Filter，不大量制造独立 Collection。

---

# 六、COLLECTION 页面模板

不同 Collection 内容深度不同。

## 基础结构

```text
Collection Title

Short Introduction

Product Grid

Filters
├── Style
├── Subject
├── Color
├── Room
└── Size

Relevant Editorial Content

Related Guide

Related Collections
```

## Style / Subject Collection

以商品发现为核心。

例如：

**Abstract Wall Art**

结构保持：

> 简短定义 → 商品 → 相关风格 → Guide

不在商品底部堆大量 SEO 文字。

---

## Room Collection

内容属性更强。

例如：

**Wall Art for Living Rooms**

可以同时包含：

> 空间介绍  
> ↓  
> Featured Works  
> ↓  
> Style Discovery  
> ↓  
> Buying / Styling Guide  
> ↓  
> Products

因此 Room 页面同时承担：

**商品发现 + SEO/GEO 内容入口。**

---

# 七、PRODUCT 页面

Product 是最终购买决策页面，也是全站最具体的“产品事实节点”。

## 页面结构

```text
Product Media
├── 正面图
├── 斜视图
├── 侧面图
├── Macro Detail
└── Video / Light Movement

Product Information
├── Title
├── Price
├── Size
├── Availability
└── Add to Cart

About This Piece
↓
这一幅作品本身

Dimension
↓
这一幅具体的立体层级

Surface
↓
晶透表面的表现

Light
↓
不同光线 / 角度下的视觉效果

Details
├── Material
├── Dimensions
├── Construction
└── Care

Behind the Art
↓
相关 Journal

Related Guide
↓
例如尺寸 / 光线 / 空间

Related Collection

Related Products

FAQ / Shipping / Returns
```

## 核心原则

Product 不只是：

> 图片 + SKU + 尺寸 + 价格。

而应该让机器和消费者都可以明确理解：

**这幅画是什么 → 哪里立体 → 表面有什么特点 → 光线下如何表现 → 什么尺寸 → 属于什么风格和题材。**

---

# 八、OUR STORY

Our Story 第一阶段只做**一个完整页面**。

不为了导航层级强行拆成多个独立页面。

## 页面职责

回答：

> 这个品牌到底在做什么？  
> 为什么这种作品会存在？  
> 为什么它跟普通二维作品的视觉体验不同？

## 建议结构

```text
OUR STORY

Opening
↓
品牌是什么

Why Dimension
↓
为什么我们选择这种立体表现方式

What Makes It Different
↓
真实高度 + 晶透表面 + 光线表现

From Image to Dimension
↓
Design / Selection
→ Factory Process
→ Sample
→ Review
→ Adjustment

What We Look For
↓
画面本身成立
+
适合立体表现
+
最终实物效果成立

Explore More
↓
Behind the Art / Journal
↓
Shop
```

## Story 的内容原则

Story **讲判断和品牌逻辑，不讲完整技术知识。**

比如：

Story 可以告诉用户：

> 光线会进一步表现作品的立体表面。

但不会在这里完整解释：

> 什么光线、什么角度、为什么产生高光、怎么摆放。

这些属于 Journal。

---

# 九、JOURNAL

**Journal = 网站的 Blog / Content Hub。**

前台使用 Journal 这个名称保持品牌感，底层就是文章系统。

一级导航不再额外增加 Blog。

## Journal 首页

```text
JOURNAL

Featured Article

All Articles

Guides

Inspiration

Behind the Art

Latest Articles
```

---

# 十、Journal 三大内容分类

## 1. GUIDES

解决用户实际问题。

未来内容方向例如：

- How to Choose Wall Art Size
- Choosing Art for Different Spaces
- How Lighting Affects Dimensional Art
- How to Display Dimensional Artwork
- Choosing Art for a Living Room

Guide 是主要的**问题型 SEO/GEO 内容**。

典型链路：

```text
Google / AI / Social
↓
Guide
↓
Collection
↓
Product
↓
Buy
```

---

## 2. INSPIRATION

解决：

> 我不知道自己想买什么，但我想看看。

内容可以包括：

- Interior Trends
- Art Styles
- Color Inspiration
- Floral Art
- Abstract Art
- Seasonal Ideas
- Styling Inspiration

主要承担发现与审美内容。

---

## 3. BEHIND THE ART

解释：

> 这些作品到底是怎么来的？

内容可以包括：

- From Image to Dimension
- Understanding Dimensional Surfaces
- How We Select Designs
- Sampling and Refinement
- The Role of Light
- Making a New Piece

这是 OUR STORY 与产品之间的重要连接层。

---

# 十一、ARTICLE 页面模板

所有 Journal Article 使用统一基础结构：

```text
Category

Article Title

Introduction

Main Content

Relevant Images / Video

Related Products

Related Collection

Related Article

CTA
```

文章不应该成为单纯的“SEO 文章”。

每一篇都要能连接：

> **Knowledge → Product**

或者：

> **Product → Knowledge**

---

# 十二、核心内容主题地图

目前品牌内容围绕：

## 核心概念

### DIMENSION

整个产品体系最重要的概念。

它下面包含：

```text
DIMENSION

├── Depth
│   └── 真实的前后、高低和层次

├── Surface
│   └── 晶透表面、颜色映射、亮度与通透感

└── Light
    └── 光线进一步表现表面的高光与立体层次
```

三个部分不是独立产品卖点，而是共同形成最终视觉体验。

---

## 支撑内容

### ARTWORK

作品首先必须在视觉上成立。

品牌可以包含多种：

- Style
- Subject
- Color
- Expression

品牌统一性不依赖统一画风。

---

### MAKING

说明产品如何从二维图像进入立体表现：

> Design → Process → Sample → Review

---

### SELECTION

数据帮助判断：

> 什么作品可能被消费者喜欢。

但最终是否适合这种立体呈现，需要设计和生产判断。

这一部分属于**内部产品逻辑**，对消费者不需要过度强调“数据驱动”。

---

# 十三、同一主题在不同页面讲不同深度

以 **Light** 为例：

| 页面 | Light 承担什么 |
|---|---|
| Home | 一个视觉概念 |
| Our Story | 解释光为什么是体验的一部分 |
| Journal | 完整解释光与立体表面的关系 |
| Collection | 作为该类作品的共性描述 |
| Product | 描述这一幅实际的光线表现 |

因此：

> **主题可以重复，内容不能机械重复。**

每个页面负责回答不同层级的问题。

---

# 十四、整站内容串联方式

网站不是：

```text
Home
Shop
Story
Journal
```

四个孤岛。

正确关系应该是：

```text
                     HOME
                       │
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
      SHOP         OUR STORY       JOURNAL
        │              │              │
        │              ├──────────────┤
        │              │              │
        ↓              ↓              ↓
   COLLECTION      BRAND LOGIC     KNOWLEDGE
        │                             │
        ├──────────────┬──────────────┘
        ↓              ↓
      PRODUCT ←──── ARTICLE
        │
        ↓
       BUY
```

---

# 十五、核心内部链接规则

## Home

链接到：

- Featured Collection
- Product
- Our Story
- Journal

负责全站内容分发。

---

## Our Story

链接到：

- Behind the Art
- Relevant Journal Article
- Shop / Collection

---

## Journal

每篇文章尽量链接：

- 至少一个相关 Collection
- 相关 Product
- 另一篇相关 Article

---

## Collection

链接：

- Product
- Related Collection
- Relevant Guide

---

## Product

链接：

- Parent Collection
- Related Product
- Relevant Guide
- Behind the Art / Story

---

# 十六、典型用户路径

## 路径 A：产品驱动

```text
Home
↓
看到作品很漂亮
↓
Collection
↓
Product
↓
看到侧视 / 光线 / 细节
↓
Buy
```

---

## 路径 B：差异化驱动

```text
Home
↓
“为什么它看起来这么立体？”
↓
Our Story
↓
Behind the Art
↓
Collection
↓
Product
↓
Buy
```

---

## 路径 C：SEO / GEO 内容驱动

```text
Google / ChatGPT / Gemini
↓
How to Choose Wall Art for a Living Room
↓
Journal Guide
↓
Living Room Collection
↓
Product
↓
Buy
```

---

## 路径 D：审美发现

```text
Journal Inspiration
↓
Abstract / Floral / Trend
↓
Relevant Collection
↓
Product
↓
Buy
```

---

# 十七、CONTACT

保留一级导航。

同时存在于 Footer。

## 内容保持简单

```text
CONTACT

Short Introduction

Contact Form

Email / Support Information

Response Expectations

Help Links
├── FAQ
├── Shipping
└── Returns
```

Contact 不承担品牌内容和 SEO 主任务。

它主要解决：

> 信任 + 售前售后联系。

---

# 十八、HELP / FAQ

不放一级导航。

通过 Footer、Product、Contact 等页面进入。

```text
HELP

FAQ

Shipping

Returns

Order Support

Care

Policies
```

FAQ 同时可以作为**页面组件**存在。

例如 Product 页面可以直接显示：

- Shipping
- Returns
- Product Care

但完整内容进入 Help。

---

# 十九、FOOTER

建议结构：

```text
SHOP
├── Shop All
├── New Arrivals
├── Best Sellers
└── Collections

ABOUT
├── Our Story
├── Journal
└── Contact

HELP
├── FAQ
├── Shipping
├── Returns
└── Order Support

LEGAL
├── Privacy
├── Terms
└── Other Policies

Newsletter

Social

Copyright
```

Contact 同时出现在：

**一级导航 + Footer**

两者保留。

---

# 二十、Shopify 内容结构建议

如果继续使用 Shopify：

## Collection

使用 Shopify Collection 承载：

- Style
- Subject
- Room
- Discover

Color / Size 使用 Product Metafields + Filter。

---

## Journal

建议先维持一个统一的：

**Journal**

底层使用 Shopify Blog / Article 系统。

再通过 Category / Tag / Metafield 区分：

- Guides
- Inspiration
- Behind the Art

不必一开始建立三个彼此隔离的 Blog。

---

# 二十一、SEO / GEO 页面职责

## Home

建立：

> Brand + Dimensional Wall Art + 核心差异

---

## Our Story

建立：

> 品牌身份 + 产品逻辑 + 可被机器理解的品牌事实

---

## Collection

承接：

> 明确商品购买需求

例如：

- Abstract Wall Art
- Floral Wall Art
- Wall Art for Living Rooms

---

## Product

提供：

> 最细粒度商品事实

包括：

- Style
- Subject
- Size
- Surface
- Dimension
- Material
- Light
- Product images

---

## Journal

建立：

> 主题知识与自然语言问题答案

这是长期 SEO / GEO 内容资产的核心。

---

## FAQ / Help

提供：

> 清晰、直接、结构化的购买与服务事实。

---

# 二十二、现阶段前端实施优先级

前端现在可以先开始搭结构，不需要等所有文案完成。

## Phase 1

先完成：

```text
Global Navigation

Footer

SHOP Mega Menu

Collection Template

Product Template

Our Story Template

Journal Hub

Journal Category

Article Template

Contact

Help / FAQ
```

首页现有视觉结构继续保留并调整链接位置。

---

## Phase 2

我们同步完成：

```text
Home Copy

Our Story Copy

Collection Intro Copy

Product Information Framework

Journal Seed Content

SEO / GEO Metadata

Internal Linking

Structured Data
```

---

# 最终一级导航

```text
LOGO

SHOP
OUR STORY
JOURNAL
CONTACT

SEARCH
ACCOUNT
CART
```

这是当前 IA v1.0 的基线。

它允许未来不断增加商品、Collection 和 Journal 内容，但不需要改变一级导航结构。

核心目标是：

> **用户可以发现作品，机器可以理解作品，内容可以解释作品，而所有路径最终能够自然回到商品。**