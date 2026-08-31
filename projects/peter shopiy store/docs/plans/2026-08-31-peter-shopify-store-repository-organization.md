# Peter Shopify Store Repository Organization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Organize the approved Peter Shopify store source, documentation, and Peter-owned Skills into two isolated containers in `dandandnadan/haitiancheng`, excluding standalone media and all existing non-Peter repository content.

**Architecture:** Work in a fresh local clone and a dedicated `organize/peter-shopify-store` branch. Build the project from explicit source-to-target mappings and theme whitelists, then validate allowed paths, theme integrity, Skill links, sensitive data, and archive contents before pushing. Existing repository content remains outside the change set.

**Tech Stack:** PowerShell 7, Git, GitHub, Shopify Dawn/Liquid, Node.js test runner, Shopify Theme Check, ZIP/ SHA-256 tooling.

---

## Approved specification

Implement against:

`[local-project-workspace]\docs\superpowers\specs\2026-08-31-peter-shopify-store-repository-organization-design.md`

## File map

The target repository checkout is:

`[local-project-workspace]\.repo-staging\haitiancheng`

Create these project files:

- `projects/peter shopiy store/README.md` — project entry and operating instructions.
- `projects/peter shopiy store/PROJECT_REQUIREMENTS.md` — canonical product requirements copied from the approved local product document.
- `projects/peter shopiy store/PROJECT_IA.md` — canonical site information architecture.
- `projects/peter shopiy store/UI_DESIGN_WORKFLOW.md` — canonical UI design workflow.
- `projects/peter shopiy store/SKILL_INDEX.md` — Peter-owned project Skills only.
- `projects/peter shopiy store/DESIGN_SYSTEM.md` — canonical visual design system.
- `projects/peter shopiy store/crystal-relief-theme/` — clean theme source snapshot.
- `projects/peter shopiy store/docs/{requirements,specs,plans,handoffs,operations}/` — curated project history.
- `projects/peter shopiy store/scripts/validate-peter-project.ps1` — scope, safety, and integrity validation.
- `projects/peter shopiy store/scripts/build-packages.ps1` — reproducible theme and handoff packaging.

Create these Skill files:

- `skill/peter shopify skill/README.md` — Peter Skill collection entry.
- `skill/peter shopify skill/creating-rilavere-product-media/` — complete Peter-owned Skill.
- `skill/peter shopify skill/creating-rilavere-shopify-listings/` — complete Peter-owned Skill.

Do not modify any target-repository path outside:

- `projects/peter shopiy store/`
- `skill/peter shopify skill/`

### Task 1: Create a safe target-repository checkout

**Files:**

- Create directory: `[local-project-workspace]\.repo-staging\haitiancheng`
- Do not modify: the current working project or its nested `.git` directories.

- [ ] **Step 1: Verify the staging checkout does not already exist**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
if (Test-Path -LiteralPath $checkoutPath) {
  throw "Staging checkout already exists: $checkoutPath"
}
```

Expected: no output and exit code `0`. If the path exists, inspect it and stop rather than deleting it.

- [ ] **Step 2: Clone the existing repository**

Run:

```powershell
$stagingParent = '[local-project-workspace]\.repo-staging'
New-Item -ItemType Directory -Force -Path $stagingParent | Out-Null
git clone 'https://github.com/dandandnadan/haitiancheng.git' (Join-Path $stagingParent 'haitiancheng')
```

Expected: clone completes and checks out `main`.

- [ ] **Step 3: Verify repository identity and baseline cleanliness**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath remote get-url origin
git -C $checkoutPath branch --show-current
git -C $checkoutPath status --short
```

Expected:

```text
https://github.com/dandandnadan/haitiancheng.git
main
```

The status command must produce no file entries.

- [ ] **Step 4: Create the working branch**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath switch -c 'organize/peter-shopify-store'
git -C $checkoutPath branch --show-current
```

Expected: `organize/peter-shopify-store`.

### Task 2: Create the canonical project entry documents

**Files:**

- Create: `projects/peter shopiy store/README.md`
- Create: `projects/peter shopiy store/PROJECT_REQUIREMENTS.md`
- Create: `projects/peter shopiy store/PROJECT_IA.md`
- Create: `projects/peter shopiy store/UI_DESIGN_WORKFLOW.md`
- Create: `projects/peter shopiy store/SKILL_INDEX.md`
- Create: `projects/peter shopiy store/DESIGN_SYSTEM.md`

- [ ] **Step 1: Create the project directories**

Run:

```powershell
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
$directories = @(
  $projectRoot,
  (Join-Path $projectRoot 'docs\requirements'),
  (Join-Path $projectRoot 'docs\specs'),
  (Join-Path $projectRoot 'docs\plans'),
  (Join-Path $projectRoot 'docs\handoffs'),
  (Join-Path $projectRoot 'docs\operations'),
  (Join-Path $projectRoot 'scripts')
)
$directories | ForEach-Object { New-Item -ItemType Directory -Force -Path $_ | Out-Null }
```

Expected: all seven directories exist.

- [ ] **Step 2: Copy the four approved canonical sources**

Run:

```powershell
$sourceRoot = '[local-project-workspace]'
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
Copy-Item -LiteralPath (Join-Path $sourceRoot 'PRODUCT.md') -Destination (Join-Path $projectRoot 'PROJECT_REQUIREMENTS.md')
Copy-Item -LiteralPath (Join-Path $sourceRoot 'docs\Rilavere立体艺术家居装饰独立站_IA_v1.0.md') -Destination (Join-Path $projectRoot 'PROJECT_IA.md')
Copy-Item -LiteralPath (Join-Path $sourceRoot 'crystal-relief-theme\FRONTEND_DESIGN_WORKFLOW.md') -Destination (Join-Path $projectRoot 'UI_DESIGN_WORKFLOW.md')
Copy-Item -LiteralPath (Join-Path $sourceRoot 'DESIGN.md') -Destination (Join-Path $projectRoot 'DESIGN_SYSTEM.md')
```

Expected: each target file exists and has non-zero length.

- [ ] **Step 3: Create the project README with this exact content**

Use `apply_patch` to create `projects/peter shopiy store/README.md`:

```markdown
# Peter Shopify Store

Peter 的 Rilavere 水晶浮雕画 Shopify 独立站项目归档。

## 权威入口

- [项目需求](PROJECT_REQUIREMENTS.md)
- [项目 IA](PROJECT_IA.md)
- [UI 设计工作流](UI_DESIGN_WORKFLOW.md)
- [设计系统](DESIGN_SYSTEM.md)
- [Peter 项目 Skill 清单](SKILL_INDEX.md)
- [Shopify 主题源码](crystal-relief-theme/)

## 目录说明

- `crystal-relief-theme/`：可维护的 Shopify Dawn/Liquid 主题源码。
- `docs/requirements/`：历史需求输入和内容要求。
- `docs/specs/`：系统设计规格。
- `docs/plans/`：批准后的实施计划。
- `docs/handoffs/`：阶段性交接记录。
- `docs/operations/`：Shopify 上传、迁移和上线验证记录。
- `scripts/`：项目验证与打包脚本。

## 媒体边界

本目录不保存独立实拍、商品轮播母版、设计预览、原始视频或媒体压缩包。主题运行所需且被主题引用的文件保留在 `crystal-relief-theme/assets/`。

## 验证

在仓库根目录运行：

```powershell
& '.\projects\peter shopiy store\scripts\validate-peter-project.ps1'
```

验证通过后再生成发布包或提交 Pull Request。
```

- [ ] **Step 4: Create the Peter-only Skill index with this exact content**

Use `apply_patch` to create `projects/peter shopiy store/SKILL_INDEX.md`:

```markdown
# Peter Shopify Store Skill Index

本清单只记录 Peter 为该独立站开发并随项目交付的 Skills。

## creating-rilavere-product-media

- 位置：`../../skill/peter shopify skill/creating-rilavere-product-media/`
- 用途：创建和修订 Rilavere Shopify 商品卡片场景、详情图库、尺寸与形状变体媒体以及一致化图片集。
- 入口：`SKILL.md`

## creating-rilavere-shopify-listings

- 位置：`../../skill/peter shopify skill/creating-rilavere-shopify-listings/`
- 用途：根据本地商品资料和已批准业务事实准备、创建、分类、验证、激活或发布 Rilavere Shopify 商品。
- 入口：`SKILL.md`
```

- [ ] **Step 5: Verify canonical documents**

Run:

```powershell
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
$required = @('README.md','PROJECT_REQUIREMENTS.md','PROJECT_IA.md','UI_DESIGN_WORKFLOW.md','SKILL_INDEX.md','DESIGN_SYSTEM.md')
$missing = $required | Where-Object { -not (Test-Path -LiteralPath (Join-Path $projectRoot $_)) }
if ($missing) { throw "Missing project files: $($missing -join ', ')" }
Get-Item ($required | ForEach-Object { Join-Path $projectRoot $_ }) | Select-Object Name,Length
```

Expected: six files with non-zero lengths.

- [ ] **Step 6: Commit the project entry documents**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath add -- 'projects/peter shopiy store/README.md' 'projects/peter shopiy store/PROJECT_REQUIREMENTS.md' 'projects/peter shopiy store/PROJECT_IA.md' 'projects/peter shopiy store/UI_DESIGN_WORKFLOW.md' 'projects/peter shopiy store/SKILL_INDEX.md' 'projects/peter shopiy store/DESIGN_SYSTEM.md'
git -C $checkoutPath commit -m 'docs: add Peter Shopify store project entry'
```

Expected: one commit containing only the six project entry files.

### Task 3: Curate the project history

**Files:**

- Create: `projects/peter shopiy store/docs/requirements/*.md`
- Create: `projects/peter shopiy store/docs/specs/*.md`
- Create: `projects/peter shopiy store/docs/plans/*.md`
- Create: `projects/peter shopiy store/docs/handoffs/*.md`
- Create: `projects/peter shopiy store/docs/operations/*.md`

- [ ] **Step 1: Copy approved requirement-history files**

Run:

```powershell
$sourceRoot = '[local-project-workspace]'
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
$requirementNames = @(
  '2026-08-24-crystal-relief-shopify-red.md',
  '2026-08-29-boss-home-pdp-frontend-feedback-v1.md',
  '2026-08-29-rilavere-collection-content-audit-v1.md',
  '2026-08-29-rilavere-contact-copy-v1.md',
  '2026-08-29-rilavere-content-binding-map-v1.md',
  '2026-08-29-rilavere-help-faq-copy-v1.md',
  '2026-08-29-rilavere-journal-seed-v1.md',
  '2026-08-29-rilavere-our-story-copy-v1.md',
  '2026-08-29-rilavere-our-story-copy-v2.md',
  '2026-08-29-rilavere-policy-draft-v1.md',
  '2026-08-29-rilavere-policy-draft-v1.zh-CN.md'
)
foreach ($name in $requirementNames) {
  Copy-Item -LiteralPath (Join-Path $sourceRoot "docs\requirements\$name") -Destination (Join-Path $projectRoot "docs\requirements\$name")
}
```

Expected: 11 Markdown files. Do not copy policy template input, conversation exports, KYC material, Word documents, PDFs, images, or videos.

- [ ] **Step 2: Copy approved specifications and plans**

Run:

```powershell
$sourceRoot = '[local-project-workspace]'
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
$specPatterns = @('*rilavere*.md','*crystal-relief*.md','*shopify-theme-workflow*.md')
foreach ($pattern in $specPatterns) {
  Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'docs\superpowers\specs') -Filter $pattern -File | Where-Object Name -NotLike '*oresh*' | Copy-Item -Destination (Join-Path $projectRoot 'docs\specs')
}
Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'crystal-relief-theme\docs\superpowers\specs') -Filter '*.md' -File | Copy-Item -Destination (Join-Path $projectRoot 'docs\specs')

$planPatterns = @('*rilavere*.md','*crystal-relief*.md','*life-tree*.md')
foreach ($pattern in $planPatterns) {
  Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'docs\superpowers\plans') -Filter $pattern -File | Where-Object Name -NotMatch 'oresh|kyc' | Copy-Item -Destination (Join-Path $projectRoot 'docs\plans')
}
Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'crystal-relief-theme\docs\superpowers\plans') -Filter '*.md' -File | Copy-Item -Destination (Join-Path $projectRoot 'docs\plans')

Copy-Item -LiteralPath (Join-Path $sourceRoot 'docs\superpowers\specs\2026-08-31-peter-shopify-store-repository-organization-design.md') -Destination (Join-Path $projectRoot 'docs\specs\2026-08-31-peter-shopify-store-repository-organization-design.md')
Copy-Item -LiteralPath (Join-Path $sourceRoot 'docs\superpowers\plans\2026-08-31-peter-shopify-store-repository-organization.md') -Destination (Join-Path $projectRoot 'docs\plans\2026-08-31-peter-shopify-store-repository-organization.md')
```

Expected: only Rilavere, crystal-relief, Shopify-theme-workflow, and life-tree Markdown documents are copied.

- [ ] **Step 3: Copy approved handoff and operations history**

Run:

```powershell
$sourceRoot = '[local-project-workspace]'
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'docs') -Filter '*handoff*.md' -File |
  Where-Object Name -Match 'rilavere|crystal-relief' |
  Copy-Item -Destination (Join-Path $projectRoot 'docs\handoffs')

Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'docs') -Filter 'rilavere-shopify-*.md' -File |
  Copy-Item -Destination (Join-Path $projectRoot 'docs\operations')
Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'docs\rilavere') -Filter '*.md' -File |
  Where-Object Name -NotMatch 'kyc' |
  Copy-Item -Destination (Join-Path $projectRoot 'docs\operations')
```

Expected: Markdown-only project history; no KYC file.

- [ ] **Step 4: Normalize machine-specific paths in the archived Markdown**

Run:

```powershell
$projectRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store'
$sourcePrefix = '[local-project-workspace]'
$codexSkillPrefix = '[local-codex-skills]'
$codexRuntimePrefix = '[local-codex-runtime]'
$markdownFiles = Get-ChildItem -LiteralPath (Join-Path $projectRoot 'docs') -Filter '*.md' -File -Recurse
foreach ($file in $markdownFiles) {
  $content = Get-Content -Raw -LiteralPath $file.FullName
  $content = $content.Replace($sourcePrefix, '[local-project-workspace]')
  $content = $content.Replace($codexSkillPrefix, '[local-codex-skills]')
  $content = $content.Replace($codexRuntimePrefix, '[local-codex-runtime]')
  Set-Content -LiteralPath $file.FullName -Value $content -Encoding utf8
}
```

Expected: archived commands remain understandable but no longer expose or depend on one Windows user profile.

- [ ] **Step 5: Reject excluded and non-text files**

Run:

```powershell
$docsRoot = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\docs'
$bad = Get-ChildItem -LiteralPath $docsRoot -File -Recurse | Where-Object {
  $_.Extension -ne '.md' -or $_.Name -match 'oresh|kyc|doubao|policy-template-input'
}
if ($bad) { $bad.FullName; throw 'Excluded project-history files were copied' }
```

Expected: no output and exit code `0`.

- [ ] **Step 6: Commit the curated project history**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath add -- 'projects/peter shopiy store/docs'
git -C $checkoutPath commit -m 'docs: archive Peter Shopify store project history'
```

Expected: one documentation-only commit.

### Task 4: Copy a clean theme source snapshot

**Files:**

- Create: `projects/peter shopiy store/crystal-relief-theme/**`
- Exclude: nested Git metadata, worktrees, review artifacts, temporary output, and the source theme's standalone workflow document.

- [ ] **Step 1: Verify the destination theme directory is absent**

Run:

```powershell
$themeTarget = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\crystal-relief-theme'
if (Test-Path -LiteralPath $themeTarget) { throw "Theme target already exists: $themeTarget" }
```

Expected: no output.

- [ ] **Step 2: Copy the approved theme whitelist**

Run:

```powershell
$themeSource = '[local-project-workspace]\crystal-relief-theme'
$themeTarget = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\crystal-relief-theme'
New-Item -ItemType Directory -Path $themeTarget | Out-Null

$themeDirectories = @('.github','assets','config','layout','locales','sections','snippets','templates','tests')
foreach ($name in $themeDirectories) {
  Copy-Item -LiteralPath (Join-Path $themeSource $name) -Destination (Join-Path $themeTarget $name) -Recurse
}

$themeFiles = @('.gitignore','.prettierrc.json','.shopifyignore','.theme-check.yml','LICENSE.md','README.md','release-notes.md')
foreach ($name in $themeFiles) {
  Copy-Item -LiteralPath (Join-Path $themeSource $name) -Destination (Join-Path $themeTarget $name)
}
```

Expected: only whitelist entries exist at the theme root.

- [ ] **Step 3: Verify theme root and banned-path absence**

Run:

```powershell
$themeTarget = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\crystal-relief-theme'
$allowed = @('.github','assets','config','layout','locales','sections','snippets','templates','tests','.gitignore','.prettierrc.json','.shopifyignore','.theme-check.yml','LICENSE.md','README.md','release-notes.md')
$unexpected = Get-ChildItem -LiteralPath $themeTarget -Force | Where-Object Name -NotIn $allowed
if ($unexpected) { $unexpected.FullName; throw 'Unexpected theme-root entries found' }
$banned = Get-ChildItem -LiteralPath $themeTarget -Force -Recurse | Where-Object Name -In @('.git','.worktrees','.impeccable','tmp','.tmp','output','outputs',"g(['show'")
if ($banned) { $banned.FullName; throw 'Banned theme entries found' }
```

Expected: no output and exit code `0`.

- [ ] **Step 4: Run existing Node theme tests**

Run:

```powershell
$themeTarget = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\crystal-relief-theme'
$testFiles = Get-ChildItem -LiteralPath (Join-Path $themeTarget 'tests') -Filter '*.test.mjs' -File
if (-not $testFiles) { throw 'No Node theme tests found' }
node --test $testFiles.FullName
```

Expected: all tests pass with exit code `0`.

- [ ] **Step 5: Run Shopify Theme Check**

Run:

```powershell
$themeTarget = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\crystal-relief-theme'
$shopifyCommand = Get-Command shopify -ErrorAction Stop
& $shopifyCommand.Source theme check --path $themeTarget
```

Expected: Theme Check finishes without errors. Warnings must be recorded and reviewed before completion.

- [ ] **Step 6: Commit the theme snapshot**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath add -- 'projects/peter shopiy store/crystal-relief-theme'
git -C $checkoutPath commit -m 'feat: add Peter Shopify theme source snapshot'
```

Expected: one commit whose paths are all inside the theme target.

### Task 5: Add only Peter-owned project Skills

**Files:**

- Create: `skill/peter shopify skill/README.md`
- Create: `skill/peter shopify skill/creating-rilavere-product-media/**`
- Create: `skill/peter shopify skill/creating-rilavere-shopify-listings/**`

- [ ] **Step 1: Create the Peter Skill container**

Run:

```powershell
$skillRoot = '[local-project-workspace]\.repo-staging\haitiancheng\skill\peter shopify skill'
if (Test-Path -LiteralPath $skillRoot) { throw "Peter Skill target already exists: $skillRoot" }
New-Item -ItemType Directory -Path $skillRoot | Out-Null
```

Expected: an empty `skill/peter shopify skill/` directory.

- [ ] **Step 2: Copy exactly the two approved Skills**

Run:

```powershell
$sourceRoot = '[local-project-workspace]\skill-development'
$skillRoot = '[local-project-workspace]\.repo-staging\haitiancheng\skill\peter shopify skill'
$skillNames = @('creating-rilavere-product-media','creating-rilavere-shopify-listings')
foreach ($name in $skillNames) {
  Copy-Item -LiteralPath (Join-Path $sourceRoot $name) -Destination (Join-Path $skillRoot $name) -Recurse
}
```

Expected: exactly two Skill directories. Do not copy ZIP files, evaluation siblings, Oresh content, or repository-existing Skills.

- [ ] **Step 3: Create the Peter Skill README with this exact content**

Use `apply_patch` to create `skill/peter shopify skill/README.md`:

```markdown
# Peter Shopify Skills

Peter 为 Rilavere Shopify 独立站开发并随项目维护的 Skills。

## Skills

- `creating-rilavere-product-media/`：制作和修订 Rilavere 商品媒体。
- `creating-rilavere-shopify-listings/`：准备、创建、分类、验证和发布 Rilavere Shopify 商品。

每个 Skill 的使用范围、输入、输出和依赖以其目录内的 `SKILL.md` 为准。
```

- [ ] **Step 4: Verify Skill structure and allowed names**

Run:

```powershell
$skillRoot = '[local-project-workspace]\.repo-staging\haitiancheng\skill\peter shopify skill'
$allowed = @('README.md','creating-rilavere-product-media','creating-rilavere-shopify-listings')
$unexpected = Get-ChildItem -LiteralPath $skillRoot -Force | Where-Object Name -NotIn $allowed
if ($unexpected) { $unexpected.FullName; throw 'Unexpected Peter Skill content found' }
foreach ($name in @('creating-rilavere-product-media','creating-rilavere-shopify-listings')) {
  $entry = Join-Path $skillRoot "$name\SKILL.md"
  if (-not (Test-Path -LiteralPath $entry)) { throw "Missing Skill entry: $entry" }
}
```

Expected: no output and exit code `0`.

- [ ] **Step 5: Commit the Peter Skills**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath add -- 'skill/peter shopify skill'
git -C $checkoutPath commit -m 'feat: add Peter Shopify project skills'
```

Expected: one commit containing only the Peter Skill container.

### Task 6: Add repository-scope and safety validation

**Files:**

- Create: `projects/peter shopiy store/scripts/validate-peter-project.ps1`

- [ ] **Step 1: Create the validation script with this exact implementation**

Use `apply_patch` to create `projects/peter shopiy store/scripts/validate-peter-project.ps1`:

```powershell
[CmdletBinding()]
param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path,
  [string]$BaseRef = 'main'
)

$ErrorActionPreference = 'Stop'
$projectRelative = 'projects\peter shopiy store'
$skillRelative = 'skill\peter shopify skill'
$projectRoot = Join-Path $RepoRoot $projectRelative
$skillRoot = Join-Path $RepoRoot $skillRelative
$themeRoot = Join-Path $projectRoot 'crystal-relief-theme'

$required = @(
  (Join-Path $projectRoot 'README.md'),
  (Join-Path $projectRoot 'PROJECT_REQUIREMENTS.md'),
  (Join-Path $projectRoot 'PROJECT_IA.md'),
  (Join-Path $projectRoot 'UI_DESIGN_WORKFLOW.md'),
  (Join-Path $projectRoot 'SKILL_INDEX.md'),
  (Join-Path $projectRoot 'DESIGN_SYSTEM.md'),
  (Join-Path $skillRoot 'README.md'),
  (Join-Path $skillRoot 'creating-rilavere-product-media\SKILL.md'),
  (Join-Path $skillRoot 'creating-rilavere-shopify-listings\SKILL.md')
)
$required += @('assets','config','layout','locales','sections','snippets','templates','tests') |
  ForEach-Object { Join-Path $themeRoot $_ }

$missing = $required | Where-Object { -not (Test-Path -LiteralPath $_) }
if ($missing) { throw "Missing required paths:`n$($missing -join "`n")" }

$bannedNames = @('.git','.worktrees','.impeccable','tmp','.tmp','output','outputs','node_modules')
$banned = Get-ChildItem -LiteralPath $projectRoot,$skillRoot -Force -Recurse |
  Where-Object Name -In $bannedNames
if ($banned) { throw "Banned paths found:`n$($banned.FullName -join "`n")" }

$standaloneMediaExtensions = @('.jpg','.jpeg','.png','.webp','.gif','.mp4','.mov','.heic','.zip','.7z','.rar','.pdf','.doc','.docx')
$standaloneMedia = Get-ChildItem -LiteralPath $projectRoot,$skillRoot -File -Recurse | Where-Object {
  $_.Extension.ToLowerInvariant() -in $standaloneMediaExtensions -and
  -not $_.FullName.StartsWith((Join-Path $themeRoot 'assets'), [StringComparison]::OrdinalIgnoreCase) -and
  -not $_.FullName.StartsWith($skillRoot, [StringComparison]::OrdinalIgnoreCase)
}
if ($standaloneMedia) { throw "Standalone media found:`n$($standaloneMedia.FullName -join "`n")" }

$textFiles = Get-ChildItem -LiteralPath $projectRoot,$skillRoot -File -Recurse |
  Where-Object Extension -In @('.md','.liquid','.json','.js','.mjs','.css','.yml','.yaml','.ps1','.txt','.svg')
$absolutePathHits = $textFiles | Select-String -Pattern '[A-Za-z]:\\Users\\' -CaseSensitive:$false
if ($absolutePathHits) { throw "Local absolute paths found:`n$($absolutePathHits -join "`n")" }

$secretPatterns = @(
  '-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----',
  'ghp_[A-Za-z0-9]{30,}',
  'github_pat_[A-Za-z0-9_]{40,}',
  'AKIA[0-9A-Z]{16}',
  'shpat_[A-Fa-f0-9]{20,}',
  'sk-[A-Za-z0-9_-]{20,}'
)
foreach ($pattern in $secretPatterns) {
  $hits = $textFiles | Select-String -Pattern $pattern
  if ($hits) { throw "Sensitive value pattern found:`n$($hits -join "`n")" }
}

$skillEntries = @(
  (Join-Path $skillRoot 'creating-rilavere-product-media\SKILL.md'),
  (Join-Path $skillRoot 'creating-rilavere-shopify-listings\SKILL.md')
)
foreach ($entry in $skillEntries) {
  $content = Get-Content -Raw -LiteralPath $entry
  $matches = [regex]::Matches($content, '\[[^\]]+\]\(([^)]+)\)')
  foreach ($match in $matches) {
    $link = $match.Groups[1].Value.Split('#')[0]
    if (-not $link -or $link -match '^(https?://|mailto:)') { continue }
    $resolved = Join-Path (Split-Path -Parent $entry) $link
    if (-not (Test-Path -LiteralPath $resolved)) { throw "Broken Skill link in $entry`: $link" }
  }
}

$changed = git -C $RepoRoot diff --name-only "$BaseRef...HEAD"
$outsideScope = $changed | Where-Object {
  $_ -notlike 'projects/peter shopiy store/*' -and
  $_ -notlike 'skill/peter shopify skill/*'
}
if ($outsideScope) { throw "Changes outside approved scope:`n$($outsideScope -join "`n")" }

$testFiles = Get-ChildItem -LiteralPath (Join-Path $themeRoot 'tests') -Filter '*.test.mjs' -File
if (-not $testFiles) { throw 'No Node theme tests found' }
node --test $testFiles.FullName

$shopifyCommand = Get-Command shopify -ErrorAction Stop
& $shopifyCommand.Source theme check --path $themeRoot
if ($LASTEXITCODE -ne 0) { throw 'Shopify Theme Check failed' }

Write-Output 'Peter project validation passed.'
```

- [ ] **Step 2: Run validation before committing the script**

Run:

```powershell
$validator = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\scripts\validate-peter-project.ps1'
& $validator
```

Expected: `Peter project validation passed.` and exit code `0`.

- [ ] **Step 3: Commit validation automation**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath add -- 'projects/peter shopiy store/scripts/validate-peter-project.ps1'
git -C $checkoutPath commit -m 'test: validate Peter Shopify repository package'
```

Expected: one commit containing the validator.

### Task 7: Add reproducible packaging and verify both archives

**Files:**

- Create: `projects/peter shopiy store/scripts/build-packages.ps1`
- Create outside Git: `[local-project-workspace]\.repo-staging\releases\peter-shopify-theme-2026-08-31.zip`
- Create outside Git: `[local-project-workspace]\.repo-staging\releases\peter-shopify-store-handoff-2026-08-31.zip`
- Create outside Git: `[local-project-workspace]\.repo-staging\releases\SHA256SUMS.txt`

- [ ] **Step 1: Create the packaging script with this exact implementation**

Use `apply_patch` to create `projects/peter shopiy store/scripts/build-packages.ps1`:

```powershell
[CmdletBinding()]
param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path,
  [string]$OutputDirectory = ''
)

$ErrorActionPreference = 'Stop'
$releaseDate = '2026-08-31'
$validator = Join-Path $PSScriptRoot 'validate-peter-project.ps1'
& $validator -RepoRoot $RepoRoot

if (-not $OutputDirectory) {
  $OutputDirectory = Join-Path (Split-Path -Parent $RepoRoot) 'releases'
}
New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$themeZip = Join-Path $OutputDirectory "peter-shopify-theme-$releaseDate.zip"
$handoffZip = Join-Path $OutputDirectory "peter-shopify-store-handoff-$releaseDate.zip"
$checksumFile = Join-Path $OutputDirectory 'SHA256SUMS.txt'
foreach ($path in @($themeZip,$handoffZip,$checksumFile)) {
  if (Test-Path -LiteralPath $path) { throw "Release output already exists: $path" }
}

$systemTempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$stageRoot = Join-Path $systemTempRoot ("peter-shopify-packages-" + [guid]::NewGuid().ToString('N'))
$themeStage = Join-Path $stageRoot 'theme'
$handoffStage = Join-Path $stageRoot 'handoff'
New-Item -ItemType Directory -Path $themeStage,$handoffStage | Out-Null

try {
  $themeSource = Join-Path $RepoRoot 'projects\peter shopiy store\crystal-relief-theme'
  foreach ($name in @('assets','config','layout','locales','sections','snippets','templates')) {
    Copy-Item -LiteralPath (Join-Path $themeSource $name) -Destination (Join-Path $themeStage $name) -Recurse
  }

  $handoffProjects = Join-Path $handoffStage 'projects'
  $handoffSkills = Join-Path $handoffStage 'skill'
  New-Item -ItemType Directory -Path $handoffProjects,$handoffSkills | Out-Null
  Copy-Item -LiteralPath (Join-Path $RepoRoot 'projects\peter shopiy store') -Destination (Join-Path $handoffProjects 'peter shopiy store') -Recurse
  Copy-Item -LiteralPath (Join-Path $RepoRoot 'skill\peter shopify skill') -Destination (Join-Path $handoffSkills 'peter shopify skill') -Recurse

  Compress-Archive -Path (Join-Path $themeStage '*') -DestinationPath $themeZip -CompressionLevel Optimal
  Compress-Archive -Path (Join-Path $handoffStage '*') -DestinationPath $handoffZip -CompressionLevel Optimal

  $hashLines = Get-FileHash -Algorithm SHA256 -LiteralPath $themeZip,$handoffZip |
    ForEach-Object { "$($_.Hash.ToLowerInvariant())  $(Split-Path -Leaf $_.Path)" }
  Set-Content -LiteralPath $checksumFile -Value $hashLines -Encoding utf8
}
finally {
  $resolvedStage = [IO.Path]::GetFullPath($stageRoot)
  if ($resolvedStage.StartsWith($systemTempRoot, [StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $resolvedStage)) {
    Remove-Item -LiteralPath $resolvedStage -Recurse -Force
  }
}

Get-Item -LiteralPath $themeZip,$handoffZip,$checksumFile | Select-Object Name,Length
```

- [ ] **Step 2: Commit the packaging script**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath add -- 'projects/peter shopiy store/scripts/build-packages.ps1'
git -C $checkoutPath commit -m 'build: package Peter Shopify deliverables'
```

Expected: one commit containing the packaging script only.

- [ ] **Step 3: Generate both release archives**

Run:

```powershell
$builder = '[local-project-workspace]\.repo-staging\haitiancheng\projects\peter shopiy store\scripts\build-packages.ps1'
& $builder
```

Expected: two non-empty ZIP files and `SHA256SUMS.txt` in `.repo-staging\releases`.

- [ ] **Step 4: Verify Shopify ZIP root structure**

Run:

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
$themeZip = '[local-project-workspace]\.repo-staging\releases\peter-shopify-theme-2026-08-31.zip'
$archive = [IO.Compression.ZipFile]::OpenRead($themeZip)
try {
  $roots = $archive.Entries | ForEach-Object { $_.FullName.Split('/')[0] } | Sort-Object -Unique
  $expected = @('assets','config','layout','locales','sections','snippets','templates')
  $unexpected = $roots | Where-Object { $_ -and $_ -notin $expected }
  $missing = $expected | Where-Object { $_ -notin $roots }
  if ($unexpected -or $missing) { throw "Theme ZIP roots invalid. Missing=$missing Unexpected=$unexpected" }
}
finally { $archive.Dispose() }
```

Expected: no output and exit code `0`.

- [ ] **Step 5: Verify handoff ZIP scope and media exclusion**

Run:

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
$handoffZip = '[local-project-workspace]\.repo-staging\releases\peter-shopify-store-handoff-2026-08-31.zip'
$archive = [IO.Compression.ZipFile]::OpenRead($handoffZip)
try {
  $entries = $archive.Entries.FullName
  $outside = $entries | Where-Object {
    $_ -and $_ -notlike 'projects/peter shopiy store/*' -and $_ -notlike 'skill/peter shopify skill/*'
  }
  $banned = $entries | Where-Object {
    $_ -match '(^|/)(\.git|\.worktrees|\.impeccable|tmp|\.tmp|output|outputs|node_modules)(/|$)' -or
    ($_ -match '\.(zip|7z|rar|mov|heic|doc|docx|pdf)$' -and $_ -notlike 'projects/peter shopiy store/crystal-relief-theme/assets/*')
  }
  if ($outside) { throw "Handoff ZIP contains outside-scope paths: $($outside -join ', ')" }
  if ($banned) { throw "Handoff ZIP contains banned paths: $($banned -join ', ')" }
}
finally { $archive.Dispose() }
```

Expected: no output and exit code `0`.

### Task 8: Final review, push the branch, and open a Pull Request

**Files:**

- Review all changes in `organize/peter-shopify-store`.
- Do not edit `main` directly.

- [ ] **Step 1: Run the complete validator from a clean commit state**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
$validator = Join-Path $checkoutPath 'projects\peter shopiy store\scripts\validate-peter-project.ps1'
& $validator -RepoRoot $checkoutPath -BaseRef 'main'
git -C $checkoutPath status --short
```

Expected: `Peter project validation passed.` followed by no Git status entries.

- [ ] **Step 2: Verify every changed path is inside the two approved containers**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
$changed = git -C $checkoutPath diff --name-only 'main...HEAD'
$outside = $changed | Where-Object {
  $_ -notlike 'projects/peter shopiy store/*' -and
  $_ -notlike 'skill/peter shopify skill/*'
}
$changed
if ($outside) { throw "Outside-scope changes found: $($outside -join ', ')" }
```

Expected: every printed path starts with one of the two approved prefixes.

- [ ] **Step 3: Review the branch summary and commit history**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath diff --stat 'main...HEAD'
git -C $checkoutPath log --oneline --decorate 'main..HEAD'
```

Expected: commits are separated into project entry, history, theme, Peter Skills, validation, and packaging.

- [ ] **Step 4: Push only the feature branch**

Run:

```powershell
$checkoutPath = '[local-project-workspace]\.repo-staging\haitiancheng'
git -C $checkoutPath push -u origin 'organize/peter-shopify-store'
```

Expected: the remote branch is created without changing `main`.

- [ ] **Step 5: Create a draft Pull Request through the GitHub connector**

Call `mcp__codex_apps__github_create_pull_request` with:

```json
{
  "repository_full_name": "dandandnadan/haitiancheng",
  "head": "organize/peter-shopify-store",
  "base": "main",
  "draft": true,
  "maintainer_can_modify": true,
  "title": "Organize Peter Shopify store project and skills",
  "body": "## Summary\n- adds the Peter Shopify store under `projects/peter shopiy store/`\n- adds Peter-owned project Skills under `skill/peter shopify skill/`\n- adds validation and reproducible packaging\n- excludes standalone media and leaves existing repository content unchanged\n\n## Verification\n- Node theme tests passed\n- Shopify Theme Check passed\n- repository scope and sensitive-value validation passed\n- both release archives passed structure checks"
}
```

Expected: a draft Pull Request URL targeting `main`.

- [ ] **Step 6: Deliver the review evidence**

Report all of the following to the user:

- draft Pull Request URL;
- branch name and commit count;
- exact paths added;
- Node test and Theme Check results;
- validator result;
- ZIP filenames, byte sizes, and SHA-256 values;
- explicit confirmation that standalone media and existing non-Peter repository content were not included.

