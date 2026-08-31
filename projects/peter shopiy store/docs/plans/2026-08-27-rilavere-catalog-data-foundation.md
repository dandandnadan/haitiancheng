# Rilavere 商品数据基础与 20 款迁移实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** 在不改变现有 20 款标题、SKU、价格、图片、状态和渠道的前提下，创建 Rilavere Metafields、Color Family Metaobjects，并完成受控分类和已确认商品事实回填。

**Architecture:** 以本地 JSON Manifest 作为唯一输入源，先用 PowerShell 验证分类、事实状态和商品 ID，再通过经 Schema 验证的 Shopify Admin GraphQL 写入。迁移分为定义、数据、验证三层；旧 Tags 暂时保留作为回滚基线。

**Tech Stack:** Shopify Admin GraphQL、PowerShell、JSON、Codex Shopify connector

**Version control:** 当前工作区不是 Git 仓库，因此每个任务以只读快照、验证输出和报告文件作为检查点，不执行 git commit。

---

### Task 1: 建立本地受控数据源

**Files:**
- Create: docs/rilavere/catalog-taxonomy-v1.json
- Create: docs/rilavere/product-facts-v1.json
- Create: docs/rilavere/product-classification-v1.json
- Create: docs/rilavere/product-pdp-content-v1.json
- Create: scripts/rilavere/Test-RilavereCatalogData.ps1

- [ ] **Step 1: 创建 Taxonomy JSON**

写入以下固定数组：

    {
      "version": "1.0",
      "style": ["Americana","Art Deco","Botanical","Coastal","Contemporary","Fantasy","Rustic","Traditional"],
      "subject": ["Americana & Western","Architecture","Botanical & Floral","Coastal","Faith & Spirituality","Holiday","Landscape","Myth & Fantasy","Symbolic & Inspirational","Wildlife"],
      "room": ["Bedroom","Dining Room","Entryway","Living Room","Office"],
      "color_family": ["Blue","Green","Gold","Red","White","Neutral","Warm Earth","Purple","Teal","Multicolor"],
      "size": ["20 × 20 cm","30 × 30 cm","30 × 40 cm","40 × 40 cm"],
      "orientation": ["Square","Portrait","Landscape"],
      "display_mode": ["Tabletop","Wall"],
      "mood": ["Bold","Brave","Calm","Cheerful","Comforting","Curious","Dramatic","Dreamy","Elegant","Festive","Fresh","Gentle","Graceful","Grounded","Hopeful","Inspiring","Joyful","Lively","Magical","Majestic","Mysterious","Nostalgic","Peaceful","Powerful","Proud","Radiant","Regal","Reverent","Serene","Uplifting","Vibrant","Warm"]
    }

- [ ] **Step 2: 创建 Product Facts JSON**

Confirmed 区必须包含：

    {
      "raised_material": "High-transparency resin",
      "substrate_material": "Glass",
      "frame_material": "Wood",
      "care_instructions": "Wipe gently with a dry, soft cloth. Do not use harsh or corrosive solvents. Keep away from damp environments and prolonged direct sunlight. Avoid contact with sharp objects, and handle with care to protect the glass substrate from impact or breakage.",
      "package_contents": ["Fully assembled framed artwork","Four foam corner protectors"],
      "construction_by_size": {
        "20 × 20 cm": {
          "display_modes": ["Tabletop","Wall"],
          "backing_description": "Black backing panel with an integrated wall-hanging bracket and fold-out tabletop stand."
        },
        "larger": {
          "display_modes": ["Wall"],
          "backing_description": "Black backing panel with an integrated wall-hanging bracket. No tabletop stand is included."
        }
      }
    }

Provisional 区只保存在此文件，不进入 Shopify Payload：

    {
      "20x20_packaged_weight_g": 450,
      "package_footprints_cm": {
        "20 × 20 cm": [25,25],
        "30 × 30 cm": [35,35],
        "30 × 40 cm": [45,35],
        "40 × 40 cm": [45,45]
      },
      "package_extra_depth_cm": [3,5]
    }

- [ ] **Step 3: 创建 20 款 Classification JSON**

每个对象必须包含：

    {
      "product_id": "gid://shopify/Product/...",
      "title": "Exact live title",
      "style": [],
      "subject": [],
      "room": [],
      "color_family": [],
      "available_sizes": [],
      "orientation": "",
      "mood": [],
      "taxonomy_version": "1.0"
    }

值逐行使用已批准规格 docs/superpowers/specs/2026-08-27-rilavere-product-data-model-design.md 第七节；Product ID 使用实时目录中的 20 个 GID。

- [ ] **Step 4: 编写验证脚本**

在编写脚本前创建 product-pdp-content-v1.json。每个商品必须包含：

    {
      "product_id": "gid://shopify/Product/...",
      "about_this_piece": "English customer content",
      "dimension_summary": "Observable depth for this exact artwork",
      "surface_summary": "Observable resin and surface behavior",
      "light_summary": "Observable response to light and viewing angle"
    }

内容从现有英文描述、制作记录和已审核媒体中提取；不得把全局模板机械复制到 20 款。

脚本必须：

    param(
      [string]$TaxonomyPath = "docs/rilavere/catalog-taxonomy-v1.json",
      [string]$FactsPath = "docs/rilavere/product-facts-v1.json",
      [string]$ClassificationPath = "docs/rilavere/product-classification-v1.json"
    )

    $taxonomy = Get-Content -LiteralPath $TaxonomyPath -Raw | ConvertFrom-Json
    $facts = Get-Content -LiteralPath $FactsPath -Raw | ConvertFrom-Json
    $products = Get-Content -LiteralPath $ClassificationPath -Raw | ConvertFrom-Json
    $pdpContent = Get-Content -LiteralPath "docs/rilavere/product-pdp-content-v1.json" -Raw | ConvertFrom-Json
    $errors = [System.Collections.Generic.List[string]]::new()

    if ($products.Count -ne 20) { $errors.Add("Expected 20 products, found $($products.Count)") }
    if (($products.product_id | Sort-Object -Unique).Count -ne 20) { $errors.Add("Product IDs are not unique") }
    if ($pdpContent.Count -ne 20) { $errors.Add("Expected 20 PDP content records") }
    if (($pdpContent.product_id | Sort-Object -Unique).Count -ne 20) { $errors.Add("PDP content IDs are not unique") }

    foreach ($product in $products) {
      if ($product.taxonomy_version -ne "1.0") { $errors.Add("$($product.title): invalid taxonomy version") }
      if ($product.style.Count -lt 1 -or $product.style.Count -gt 2) { $errors.Add("$($product.title): Style count must be 1-2") }
      if ($product.subject.Count -lt 1 -or $product.subject.Count -gt 3) { $errors.Add("$($product.title): Subject count must be 1-3") }
      if ($product.room.Count -lt 1 -or $product.room.Count -gt 3) { $errors.Add("$($product.title): Room count must be 1-3") }
      if ($product.mood.Count -ne 3) { $errors.Add("$($product.title): Mood count must be 3") }

      foreach ($v in $product.style) { if ($v -notin $taxonomy.style) { $errors.Add("$($product.title): unknown Style $v") } }
      foreach ($v in $product.subject) { if ($v -notin $taxonomy.subject) { $errors.Add("$($product.title): unknown Subject $v") } }
      foreach ($v in $product.room) { if ($v -notin $taxonomy.room) { $errors.Add("$($product.title): unknown Room $v") } }
      foreach ($v in $product.color_family) { if ($v -notin $taxonomy.color_family) { $errors.Add("$($product.title): unknown Color $v") } }
      foreach ($v in $product.available_sizes) { if ($v -notin $taxonomy.size) { $errors.Add("$($product.title): unknown Size $v") } }
      foreach ($v in $product.mood) { if ($v -notin $taxonomy.mood) { $errors.Add("$($product.title): unknown Mood $v") } }
      if ($product.orientation -notin $taxonomy.orientation) { $errors.Add("$($product.title): unknown Orientation") }
    }

    foreach ($content in $pdpContent) {
      foreach ($key in @("about_this_piece","dimension_summary","surface_summary","light_summary")) {
        if ([string]::IsNullOrWhiteSpace($content.$key)) { $errors.Add("$($content.product_id): missing $key") }
      }
    }

    if ($facts.provisional.PSObject.Properties.Name -contains "write_to_shopify") {
      $errors.Add("Provisional facts must not define write_to_shopify")
    }

    if ($errors.Count -gt 0) {
      $errors | ForEach-Object { Write-Error $_ }
      exit 1
    }

    Write-Output "PASS: 20 products, controlled values valid, PDP content complete, provisional facts isolated"

- [ ] **Step 5: 运行本地验证**

Run:

    powershell -ExecutionPolicy Bypass -File scripts/rilavere/Test-RilavereCatalogData.ps1

Expected:

    PASS: 20 products, controlled values valid, PDP content complete, provisional facts isolated

### Task 2: 只读审计 Shopify 现有定义

**Files:**
- Create: docs/rilavere/shopify-definition-audit-2026-08-27.json

- [ ] **Step 1: 使用 graphql_schema 检查 QueryRoot、MetafieldDefinition 和 MetaobjectDefinition**

确认读取字段存在后构造查询，不猜测字段。

- [ ] **Step 2: 验证只读查询**

使用 shopify_validate_graphql_codeblocks，API 选择 admin。

- [ ] **Step 3: 查询 namespace=rilavere 的 Product Metafield Definitions**

保存 ID、key、type、ownerType、access、capabilities。

- [ ] **Step 4: 查询 type=rilavere_color_family 的 Metaobject Definition**

保存 definition ID 和字段定义。

- [ ] **Step 5: 阻断冲突**

如果同 namespace/key 已存在但 type 不同，停止实施并生成冲突报告；不得建立新 key 绕过。

Expected audit result before first migration:

    {
      "conflicting_definitions": [],
      "existing_matching_definitions": [],
      "color_family_definition": null
    }

### Task 3: 创建 Color Family Metaobject

**Files:**
- Create: docs/rilavere/color-family-entries-v1.json
- Create: docs/rilavere/color-family-create-report.json

- [ ] **Step 1: Schema 检查**

检查 Mutation、MetaobjectDefinitionCreateInput、MetaobjectCreateInput。

- [ ] **Step 2: 验证 Definition Mutation**

Operation:

    mutation CreateColorFamilyDefinition($definition: MetaobjectDefinitionCreateInput!) {
      metaobjectDefinitionCreate(definition: $definition) {
        metaobjectDefinition { id name type displayNameKey }
        userErrors { field message }
      }
    }

Variables 核心内容：

    {
      "definition": {
        "name": "Rilavere Color Family",
        "type": "rilavere_color_family",
        "displayNameKey": "label",
        "access": {"storefront":"PUBLIC_READ"},
        "capabilities": {"translatable":{"enabled":true}},
        "fieldDefinitions": [
          {"key":"label","name":"Label","type":"single_line_text_field","required":true},
          {"key":"swatch_color","name":"Swatch color","type":"color","required":false},
          {"key":"swatch_image","name":"Swatch image","type":"file_reference","required":false},
          {"key":"sort_order","name":"Sort order","type":"number_integer","required":true}
        ]
      }
    }

- [ ] **Step 3: 创建 Definition**

只在审计确认不存在时执行。预期 userErrors 为空。

- [ ] **Step 4: 创建 10 个 Entries**

使用 metaobjectCreate，handles 为 blue、green、gold、red、white、neutral、warm-earth、purple、teal、multicolor；色值来自已批准规格。Multicolor 不写 swatch_color。

- [ ] **Step 5: 读回 Entries**

验证 10 个 handle 唯一、label 正确、sort_order 为 1–10。

### Task 4: 创建 Product Metafield Definitions

**Files:**
- Create: docs/rilavere/shopify-metafield-definitions-v1.json
- Create: docs/rilavere/metafield-definition-create-report.json

- [ ] **Step 1: 生成 Definition Manifest**

包含规格第五节的 19 个 keys：style、subject、room、color_family、available_sizes、orientation、mood、taxonomy_version、about_this_piece、dimension_summary、surface_summary、light_summary、raised_material、substrate_material、frame_material、backing_description、display_modes、care_instructions、package_contents，以及四个 Editorial Reference keys。

- [ ] **Step 2: 为 Style、Subject、Room 启用 Smart Collection Capability**

Definition input 包含：

    "capabilities": {
      "smartCollectionCondition": {"enabled": true},
      "adminFilterable": {"enabled": true}
    }

Product Metafield Definitions 的 Storefront 访问设置：

    "access": {
      "storefront": "PUBLIC_READ"
    }

- [ ] **Step 3: 为 Color Family 添加 Definition Validation**

color_family type 为 list.metaobject_reference。执行脚本从 color-family-create-report.json 读取真实 GID 并构造 validation：

    $definitionReport = Get-Content -LiteralPath "docs/rilavere/color-family-create-report.json" -Raw | ConvertFrom-Json
    $colorDefinitionId = $definitionReport.metaobject_definition.id
    if ([string]::IsNullOrWhiteSpace($colorDefinitionId)) { throw "Missing Color Family definition ID" }
    $validation = @{
      name = "metaobject_definition_id"
      value = $colorDefinitionId
    }

把 $validation 加入 color_family Definition input，再进行 GraphQL 验证。

- [ ] **Step 4: 逐个创建 Definitions**

每次 Mutation 只创建一个定义；记录成功 ID。失败时停止后续创建，避免未知部分状态。

- [ ] **Step 5: 读回并核验**

要求 key、type、namespace、capabilities 与 Manifest 完全一致。

### Task 5: 生成并审计 20 款写入 Payload

**Files:**
- Create: docs/rilavere/product-metafield-payloads-v1.json
- Create: scripts/rilavere/Test-RilavereShopifyPayloads.ps1

- [ ] **Step 1: 将 Classification 转成 Shopify 值**

List text values 使用 JSON 数组字符串；Color 使用 Metaobject GID 数组；Rich Text 从 product-pdp-content-v1.json 转成 Shopify rich_text_field JSON AST。

- [ ] **Step 2: 写 Payload 安全检查**

脚本必须拒绝 keys 包含 weight、package_length、package_width、package_height、provisional、estimated。

- [ ] **Step 3: 运行检查**

Expected:

    PASS: 20 product payloads, 0 provisional keys, 0 unknown taxonomy values

- [ ] **Step 4: 再次读回实时商品基线**

保存 title、handle、SKU、price、status、onlineStoreUrl、featured media，作为不可变对照。

### Task 6: 批量回填 20 款

**Files:**
- Create: docs/rilavere/product-metafield-write-report-2026-08-27.json

- [ ] **Step 1: Schema 检查 ProductUpdateInput.metafields**

确认 id、namespace、key、type、value 结构。

- [ ] **Step 2: 验证批量 ProductUpdate Mutation**

每个 alias 对应一个 productUpdate，variables 来自审核后的 Payload Manifest。

- [ ] **Step 3: 分 4 批执行**

每批 5 款。每批成功后立即读回；任何 userError 阻断下一批。

- [ ] **Step 4: 记录每批结果**

报告包含 product ID、title、written keys、userErrors、before/after immutable fields。

### Task 7: 完成迁移验收

**Files:**
- Create: docs/rilavere/catalog-data-migration-report-2026-08-27.md

- [ ] **Step 1: 读回 20 款全部目标 Metafields**

- [ ] **Step 2: 运行 Manifest 对比**

要求 20/20 商品值与本地 Manifest 相同。

- [ ] **Step 3: 验证不可变字段**

标题、Handle、SKU、价格、Featured media、ACTIVE 状态、Online Store URL 必须与迁移前一致。

- [ ] **Step 4: 验证事实边界**

Shopify 中不得出现 450 g、临时包装尺寸或任何 Provisional 字段。

- [ ] **Step 5: 生成中文报告**

报告列出 20 款通过状态、Definition IDs、Color Entry IDs、失败项和下一阶段入口。

Expected final result:

    20/20 products passed
    0 unknown taxonomy values
    0 provisional logistics values written
    0 immutable field changes

