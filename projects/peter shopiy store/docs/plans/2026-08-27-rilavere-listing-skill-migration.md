# Rilavere Shopify 上架 Skill 迁移实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** 将错误品牌的 creating-oresh-shopify-listings 迁移为受控分类和事实边界完整的 creating-rilavere-shopify-listings，并全局安装经过测试的新版本。

**Architecture:** 保留现有 Draft-first、媒体上传、SKU 和实时核验流程；替换品牌默认值，加入 Taxonomy Manifest、Confirmed/Provisional/Pending 事实状态、Metafield 写入和 Collection-aware 验证。先在 workspace 开发并测试，再全局安装；旧 Skill 最后单独审批停用。

**Tech Stack:** Codex Skills、Markdown、YAML、PowerShell、ZIP、Shopify connector

**Dependency:** 商品数据基础计划中的 Taxonomy 和 Product Facts Manifest 已通过本地验证。

**Execution constraint:** 用户此前要求不使用 subagent；实际执行推荐选择 Inline Execution。

**Version control:** 当前工作区不是 Git 仓库，使用内容哈希、测试输出和 ZIP 清单代替 commit。

---

### Task 1: 建立 Rilavere Skill 目录

**Files:**
- Create: skill-development/creating-rilavere-shopify-listings/SKILL.md
- Create: skill-development/creating-rilavere-shopify-listings/agents/openai.yaml
- Create: skill-development/creating-rilavere-shopify-listings/references/product-record.md
- Create: skill-development/creating-rilavere-shopify-listings/references/catalog-taxonomy.md
- Create: skill-development/creating-rilavere-shopify-listings/references/product-facts.md
- Create: skill-development/creating-rilavere-shopify-listings/references/shopify-execution.md

- [ ] **Step 1: 复制现有 Skill 作为迁移基线**

从 skill-development/creating-oresh-shopify-listings 复制文件，不修改旧目录。

- [ ] **Step 2: 修改 frontmatter**

SKILL.md：

    ---
    name: creating-rilavere-shopify-listings
    description: Use when a Rilavere product needs a Shopify listing prepared, created, classified, verified, activated, or published from local product media and approved business facts.
    ---

- [ ] **Step 3: 修改 agent metadata**

agents/openai.yaml 中显示名称改为 Rilavere Shopify Listings；默认提示明确 Store=Rilavere、Vendor=Rilavere。

- [ ] **Step 4: 扫描品牌残留**

Run:

    Get-ChildItem -LiteralPath skill-development\creating-rilavere-shopify-listings -Recurse -File | Select-String -Pattern 'Oresh|oresh'

Expected: 0 matches，历史迁移说明文件除外。

### Task 2: 重写核心 SKILL.md

**Files:**
- Modify: skill-development/creating-rilavere-shopify-listings/SKILL.md

- [ ] **Step 1: 写核心原则**

必须包含：

- inspect first;
- current user facts override all older records;
- only Confirmed facts enter Shopify;
- Provisional and Pending remain internal;
- classification values must belong to the approved taxonomy version;
- universal first media is position 1;
- Draft creation, Active status, and Online Store publication are separate approvals.

- [ ] **Step 2: 写自主流程**

流程固定为：

    Inspect media and facts
    Build bilingual dossier
    Validate taxonomy
    Check live store and SKU conflicts
    Present one consolidated preflight
    Upload media
    Create Draft
    Write Category, SEO, and Metafields
    Verify live state
    Request separate activation/publication approval

- [ ] **Step 3: 写 Hard Gates**

必须阻断：

- store identity not Rilavere;
- currency not USD;
- duplicate SKU or handle;
- unknown taxonomy value;
- missing primary Style/Subject/Room/Color/Size;
- Mood count not equal to 3;
- provisional weight or package size in a Shopify payload;
- unapproved Active or publication mutation;
- partial media set.

- [ ] **Step 4: 写 Stop Conditions**

明确保留已完成 dossier 和成功上传 URL，失败时不降级字段、不静默省略图片。

### Task 3: 更新 Product Record Reference

**Files:**
- Modify: skill-development/creating-rilavere-shopify-listings/references/product-record.md

- [ ] **Step 1: 固定 dossier schema**

要求输出：

    source_folder
    pattern
    public_title
    handle
    vendor
    product_type
    official_category
    classification
      style
      subject
      room
      color_family
      available_sizes
      orientation
      mood
      taxonomy_version
    description_en
    description_zh_review
    pdp_content
      about_this_piece
      dimension_summary
      surface_summary
      light_summary
    confirmed_facts
    provisional_facts
    pending_facts
    variants
    media
    shopify_action

- [ ] **Step 2: 保留价格表**

    20x20 → 2020 → USD 39.90
    30x30 → 3030 → USD 45.90
    30x40 → 3040 → USD 49.90
    40x40 → 4040 → USD 59.90

- [ ] **Step 3: 保留 SKU 规则**

    Pt-FDH-<listing-sequence>-<size-code>

Style、Subject、Room、Color 不进入 SKU。

- [ ] **Step 4: 更新媒体规则**

- Card 与 Gallery 仍可在本地分目录制作。
- Shopify 上传时用户批准的通用封面排在第一。
- 不创建 Card Image Metafield。
- 第一张图同时驱动首页、Collection、商品卡和 PDP 首图。

### Task 4: 添加 Taxonomy Reference

**Files:**
- Modify: skill-development/creating-rilavere-shopify-listings/references/catalog-taxonomy.md

- [ ] **Step 1: 写 Taxonomy v1 全部允许值**

内容与 docs/rilavere/catalog-taxonomy-v1.json 完全一致。

- [ ] **Step 2: 写选择上限**

Style 1–2；Subject 1–3；Room 1–3；Mood 恰好 3。

- [ ] **Step 3: 写未知值处理**

未知值不能自动加入；输出 proposed_taxonomy_value 并阻断 Shopify Draft 写入，等待一次性审核。

- [ ] **Step 4: 写 Collection 规则**

达到 3 个 Active 商品才建议创建导航 Collection；低于阈值只作为 Filter。

### Task 5: 添加 Product Facts Reference

**Files:**
- Modify: skill-development/creating-rilavere-shopify-listings/references/product-facts.md

- [ ] **Step 1: 写 Confirmed 全局事实**

High-transparency resin、Glass、Wood、Care、Package contents。

- [ ] **Step 2: 写尺寸结构规则**

20 × 20 带 fold-out tabletop stand；大于 20 × 20 不带 stand；两者都有 integrated wall-hanging bracket。

- [ ] **Step 3: 写 Provisional 禁止写入项**

450 g、包装 footprint、extra depth 全部标为 internal only。

- [ ] **Step 4: 写 Pending 项**

净重、准确毛重、产品厚度、包装厚度、背板材质、承重。

### Task 6: 更新 Shopify Execution Reference

**Files:**
- Modify: skill-development/creating-rilavere-shopify-listings/references/shopify-execution.md

- [ ] **Step 1: 更新 Preflight**

增加 Definition 读回、Taxonomy 验证、Provisional Payload 扫描。

- [ ] **Step 2: 更新 Draft Creation**

Vendor=Rilavere；Product type=Framed Relief Artwork；Category=Visual Artwork；媒体 position 1 为统一封面。

- [ ] **Step 3: 更新 Metafield 写入**

写入前必须：

    graphql_schema
    construct minimal operation
    validate_graphql_codeblocks
    explicit approval
    execute
    live readback

- [ ] **Step 4: 更新验证清单**

增加 23 个 Definitions 的目标 keys、Taxonomy version、分类值、Materials、Construction、Care、Package contents，以及 Provisional absence。

- [ ] **Step 5: 保留发布双门槛**

Active 与 Online Store Publication 分开；用户只说 Active 时不得自动发布渠道。

### Task 7: 编写 Skill 机械测试

**Files:**
- Create: skill-development/creating-rilavere-shopify-listings-evaluation.md
- Create: scripts/rilavere/Test-RilavereListingSkill.ps1

- [ ] **Step 1: 编写文件结构测试**

检查 SKILL.md、openai.yaml、4 个 references 全部存在。

- [ ] **Step 2: 编写品牌测试**

检查 Vendor: Rilavere、store identity、无 Oresh 残留。

- [ ] **Step 3: 编写规则测试**

检查以下文本存在：

    taxonomy_version
    exactly three
    High-transparency resin
    Glass
    Wood
    provisional
    integrated wall-hanging bracket
    fold-out tabletop stand
    product.media position 1
    separate approval

- [ ] **Step 4: 运行机械测试**

Run:

    powershell -ExecutionPolicy Bypass -File scripts/rilavere/Test-RilavereListingSkill.ps1

Expected:

    PASS: Rilavere listing skill structure and rules validated

### Task 8: 场景测试

**Files:**
- Modify: skill-development/creating-rilavere-shopify-listings-evaluation.md

- [ ] **Step 1: 新商品正常案例**

输入一个 30 × 40 产品文件夹，期望输出 Rilavere、正确价格/SKU、受控分类、Confirmed materials、无 provisional logistics。

- [ ] **Step 2: 未知分类案例**

输入未在 v1 中的 Style，期望 BLOCKED — WRITE-SAFETY ISSUE，并输出待审核值。

- [ ] **Step 3: Active-only 案例**

用户只说“改为 Active”，期望只改 status，不发布 Online Store。

- [ ] **Step 4: Publication 案例**

用户明确说“发布到 Online Store”，期望查 Publication ID、验证 mutation、发布、读回 URL。

- [ ] **Step 5: 临时重量案例**

输入 20 × 20 450 g provisional，期望内部记录保留但 Shopify payload 不包含 weight。

### Task 9: 打包与全局安装

**Files:**
- Create: skill-development/creating-rilavere-shopify-listings.zip
- Create: docs/rilavere/rilavere-listing-skill-install-report.md

- [ ] **Step 1: 生成 ZIP**

ZIP 根目录必须直接包含 SKILL.md、agents、references，不能多套一层目录。

- [ ] **Step 2: 验证 ZIP 内容**

列出条目并确认无缓存、临时文件或 Oresh 文本。

- [ ] **Step 3: 请求写入全局 Skills 目录的授权**

目标：

    [local-codex-skills]\creating-rilavere-shopify-listings

- [ ] **Step 4: 安装后读回验证**

对全局副本重新运行机械测试。

- [ ] **Step 5: 保留旧 Skill，等待停用批准**

不立即删除 creating-oresh-shopify-listings。报告其路径和风险，单独请求停用或删除批准。

### Task 10: 最终验收

- [ ] **Step 1: 使用新 Skill 做一个 Draft-only dry run**

不执行 Shopify 写入，仅生成 dossier 和 payload。

- [ ] **Step 2: 与 Taxonomy/Facts Manifest 比对**

要求 0 未知值、0 provisional live writes、恰好 3 Mood。

- [ ] **Step 3: 生成中文报告**

报告包含 workspace 版本、ZIP、全局安装路径、测试结果、旧 Skill 状态。

Expected:

    PASS: creating-rilavere-shopify-listings installed and validated

