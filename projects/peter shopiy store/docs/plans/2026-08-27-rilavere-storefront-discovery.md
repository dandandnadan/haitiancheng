# Rilavere Collection、Filter 与 PDP 展示实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** 基于已回填的 Rilavere Metafields 创建受控自动 Collections、配置 Search & Discovery Filters，并在未发布主题中实现结构化 PDP 内容展示。

**Architecture:** Collections 由 Product Metafield Definition 条件驱动，Search & Discovery 读取同一数据源，避免 Tags 与 Metafields 双轨。PDP 使用一个专用 Liquid snippet 读取确认过的商品事实，并通过自定义 Section Block 接入现有 main-product。

**Tech Stack:** Shopify Admin GraphQL、Shopify Search & Discovery、Liquid、JSON templates、Shopify Theme Check

**Dependency:** 必须先完成 2026-08-27-rilavere-catalog-data-foundation.md。

**Version control:** 当前工作区不是 Git 仓库；使用主题副本、Theme Check 输出和截图作为检查点。

---

### Task 1: 生成 Collection Matrix

**Files:**
- Create: docs/rilavere/collection-matrix-v1.json
- Create: scripts/rilavere/Test-RilavereCollectionMatrix.ps1

- [ ] **Step 1: 统计 Style、Subject、Room 计数**

从 product-classification-v1.json 生成每个值对应的 product IDs。

- [ ] **Step 2: 应用三款门槛**

规则：

    navigation_collection = active_product_count >= 3

少于三款的值保留 Filter，不创建导航 Collection。

- [ ] **Step 3: 输出 Collection 对象**

每个对象必须包含：

    {
      "dimension": "style",
      "value": "Botanical",
      "title": "Botanical Wall Art",
      "handle": "botanical-wall-art",
      "product_count": 6,
      "product_ids": [],
      "metafield_key": "style",
      "sort_order": "MANUAL",
      "publish": false
    }

Room 标题使用 Wall Art for Living Rooms、Wall Art for Bedrooms 等自然语言。

- [ ] **Step 4: 编写验证脚本**

检查 handle 唯一、count 与 product_ids 一致、所有 Collection 均达到门槛、dimension 只允许 style/subject/room。

- [ ] **Step 5: 运行验证**

Expected:

    PASS: collection handles unique, all collections meet threshold

### Task 2: 创建未发布自动 Collections

**Files:**
- Create: docs/rilavere/collection-create-report-2026-08-27.json

- [ ] **Step 1: Schema 检查**

读取 Mutation.collectionCreate、CollectionInput、CollectionRuleSetInput、CollectionRuleInput。

- [ ] **Step 2: 查询 Style、Subject、Room Definition IDs**

conditionObjectId 必须使用实际 Metafield Definition GID。

- [ ] **Step 3: 验证 Collection Mutation**

Operation:

    mutation CreateRilavereCollection($input: CollectionInput!) {
      collectionCreate(input: $input) {
        collection {
          id
          title
          handle
          sortOrder
          productsCount { count }
        }
        userErrors { field message }
      }
    }

示例 Variables：

    {
      "input": {
        "title": "Botanical Wall Art",
        "handle": "botanical-wall-art",
        "descriptionHtml": "<p>Explore dimensional botanical artwork shaped by flowers, leaves, and natural forms.</p>",
        "sortOrder": "MANUAL",
        "ruleSet": {
          "appliedDisjunctively": false,
          "rules": [{
            "column": "PRODUCT_METAFIELD_DEFINITION",
            "relation": "EQUALS",
            "condition": "Botanical"
          }]
        }
      }
    }

- [ ] **Step 3A: 用真实 Definition ID 生成 Variables**

从 shopify-definition-audit-2026-08-27.json 按 metafield_key 读取真实 ID，并在提交前注入 rule：

    $definitionMap = Get-Content -LiteralPath "docs/rilavere/shopify-definition-audit-2026-08-27.json" -Raw | ConvertFrom-Json
    $definitionId = ($definitionMap.metafield_definitions | Where-Object key -eq $collection.metafield_key).id
    if ([string]::IsNullOrWhiteSpace($definitionId)) { throw "Missing definition ID for $($collection.metafield_key)" }
    $input.ruleSet.rules[0].conditionObjectId = $definitionId

- [ ] **Step 4: 创建时保持未发布**

collectionCreate 默认未发布。不得同时调用 publishablePublish。

- [ ] **Step 5: 创建后逐个读回**

验证 title、handle、ruleSet、product count 与 Collection Matrix 一致。

### Task 3: 验证 Collection Membership

**Files:**
- Create: docs/rilavere/collection-membership-verification.json

- [ ] **Step 1: 查询每个 Collection 的全部产品**

包含 pageInfo；当前数量小于 50，不自动分页。

- [ ] **Step 2: 与本地 Matrix 做集合对比**

报告 unexpected_ids 和 missing_ids。

- [ ] **Step 3: 阻断异常 Collection**

任何集合出现 unexpected 或 missing 时保持未发布，并检查 Metafield 值与条件。

Expected:

    0 unexpected products
    0 missing products

### Task 4: 配置 Search & Discovery Filters

**Files:**
- Create: docs/rilavere/search-discovery-filter-checklist.md

- [ ] **Step 1: 生成中文后台操作清单**

清单路径：

    Shopify Admin → Apps → Search & Discovery → Filters

添加顺序：

    Availability
    Style
    Subject
    Room
    Color
    Size
    Price

- [ ] **Step 2: 商家手工添加 Filter**

这是当前唯一必须由商家在 Search & Discovery UI 中完成的步骤。Style/Subject/Room/Color/Size 的 Source 必须选择 rilavere namespace 下对应定义。

- [ ] **Step 3: 记录 Filter 截图**

截图需显示 7 个 Filter 和顺序，保存到 docs/rilavere/evidence/search-discovery-filters.png。

- [ ] **Step 4: 前台验证**

在 Shop All 中分别选择一个 Style、Subject、Room、Color、Size，记录预期与实际商品数量。

### Task 5: 创建 PDP 商品事实 Snippet

**Files:**
- Create: crystal-relief-theme/snippets/rilavere-product-facts.liquid
- Modify: crystal-relief-theme/sections/main-product.liquid
- Modify: crystal-relief-theme/templates/product.json

- [ ] **Step 1: 创建 snippet**

使用以下结构，空字段不输出：

    {%- assign rf = product.metafields.rilavere -%}
    <div class="rilavere-product-facts">
      {%- if rf.about_this_piece != blank -%}
        <details class="product__accordion accordion">
          <summary><h2 class="h4">About This Piece</h2></summary>
          <div class="accordion__content rte">{{ rf.about_this_piece | metafield_tag }}</div>
        </details>
      {%- endif -%}
      {%- if rf.dimension_summary != blank -%}
        <details class="product__accordion accordion">
          <summary><h2 class="h4">Dimension</h2></summary>
          <div class="accordion__content rte">{{ rf.dimension_summary | metafield_tag }}</div>
        </details>
      {%- endif -%}
      {%- if rf.surface_summary != blank -%}
        <details class="product__accordion accordion">
          <summary><h2 class="h4">Surface</h2></summary>
          <div class="accordion__content rte">{{ rf.surface_summary | metafield_tag }}</div>
        </details>
      {%- endif -%}
      {%- if rf.light_summary != blank -%}
        <details class="product__accordion accordion">
          <summary><h2 class="h4">Light</h2></summary>
          <div class="accordion__content rte">{{ rf.light_summary | metafield_tag }}</div>
        </details>
      {%- endif -%}
      {%- if rf.raised_material != blank or rf.substrate_material != blank or rf.frame_material != blank or rf.backing_description != blank -%}
        <details class="product__accordion accordion">
          <summary><h2 class="h4">Materials &amp; Construction</h2></summary>
          <div class="accordion__content rte">
            <ul>
              {%- if rf.raised_material != blank -%}<li>Raised accents: {{ rf.raised_material.value | escape }}</li>{%- endif -%}
              {%- if rf.substrate_material != blank -%}<li>Substrate: {{ rf.substrate_material.value | escape }}</li>{%- endif -%}
              {%- if rf.frame_material != blank -%}<li>Frame: {{ rf.frame_material.value | escape }}</li>{%- endif -%}
            </ul>
            {%- if rf.backing_description != blank -%}<p>{{ rf.backing_description.value | escape }}</p>{%- endif -%}
          </div>
        </details>
      {%- endif -%}
      {%- if rf.care_instructions != blank -%}
        <details class="product__accordion accordion">
          <summary><h2 class="h4">Care</h2></summary>
          <div class="accordion__content rte">{{ rf.care_instructions | metafield_tag }}</div>
        </details>
      {%- endif -%}
    </div>

- [ ] **Step 2: 增加 main-product block type**

在 case 中添加：

    {%- when 'rilavere_facts' -%}
      {% render 'rilavere-product-facts', product: product %}

在 schema blocks 添加：

    {
      "type": "rilavere_facts",
      "name": "Rilavere product facts",
      "limit": 1
    }

- [ ] **Step 3: 修改 product.json**

在 description 后增加：

    "rilavere_facts": {
      "type": "rilavere_facts",
      "settings": {}
    }

并在 block_order 中将 rilavere_facts 放在 description 后、share 前。

- [ ] **Step 4: 静态检查**

Run:

    shopify theme check --path crystal-relief-theme

Expected: 0 errors. Warnings 必须记录并确认不由本次修改引入。

### Task 6: Theme Preview 验证

**Files:**
- Create: docs/rilavere/theme-preview-verification-2026-08-27.md

- [ ] **Step 1: 推送到未发布主题**

禁止使用 live/MAIN theme ID。使用未发布测试主题。

- [ ] **Step 2: 检查三种商品**

选择 20 × 20、30 × 40 Portrait、30 × 40 Landscape 各一款。

- [ ] **Step 3: 验证 UI**

要求：

- 第一张产品媒体仍作为统一封面；
- About、Dimension、Surface、Light 显示；
- Materials 显示 Resin、Glass、Wood；
- 20 × 20 显示 tabletop stand；
- 大尺寸显示无 tabletop stand；
- Care 正确；
- 空 Article References 不显示空块；
- 移动端 details 可展开且键盘可访问。

- [ ] **Step 4: 截图留证**

保存桌面与移动端截图，记录测试 URL。

### Task 7: Collection 与主题发布审批

- [ ] **Step 1: 汇总未发布 Collection 和 Theme Preview**

- [ ] **Step 2: 商家审核**

明确批准 Collection publication 与 Theme publication；两项审批分开记录。

- [ ] **Step 3: 发布 Collections**

使用 publishablePublish 指向 Online Store Publication ID，逐个读回 onlineStoreUrl。

- [ ] **Step 4: 发布主题**

只在商家明确批准后通过 Shopify Admin 手工发布或允许的主题发布流程发布。

- [ ] **Step 5: 最终前台验证**

验证导航、Collection 商品数、7 个 Filters、PDP 分区和商品购买流程。

