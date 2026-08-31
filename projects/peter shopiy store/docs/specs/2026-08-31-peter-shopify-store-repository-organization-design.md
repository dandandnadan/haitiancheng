# Peter Shopify Store Repository Organization Design

## 1. 目标

把当前工作区内与 Peter 的 Rilavere Shopify 独立站直接相关、适合进入版本控制的内容，整理到现有 `haitiancheng` 仓库中。项目资料与 Peter 专属 Skills 分开存放；媒体素材、缓存、临时输出以及仓库原有非 Peter Skills 不进入本次迁移范围。

本次整理必须同时产出：

1. 可维护的 GitHub 目录结构；
2. 可上传 Shopify 的主题压缩包；
3. 不含媒体的完整项目交接压缩包；
4. 可复核的纳入、排除和验证结果。

## 2. 目标仓库结构

目标仓库继续沿用既有的 `projects/` 和 `skill/` 一级目录。本次只新增下面两个 Peter 专用容器：

```text
haitiancheng/
├── projects/
│   └── peter shopiy store/
│       ├── README.md
│       ├── PROJECT_REQUIREMENTS.md
│       ├── PROJECT_IA.md
│       ├── UI_DESIGN_WORKFLOW.md
│       ├── SKILL_INDEX.md
│       ├── DESIGN_SYSTEM.md
│       ├── crystal-relief-theme/
│       ├── docs/
│       │   ├── requirements/
│       │   ├── specs/
│       │   ├── plans/
│       │   ├── handoffs/
│       │   └── operations/
│       └── scripts/
└── skill/
    └── peter shopify skill/
        ├── README.md
        ├── creating-rilavere-product-media/
        └── creating-rilavere-shopify-listings/
```

目录名按用户给出的原始拼写保留：项目容器为 `peter shopiy store`，Skill 容器为 `peter shopify skill`。

## 3. 项目文档职责

### `README.md`

作为 Peter Shopify Store 项目的入口，说明项目定位、技术栈、目录导航、主题验证方式、压缩包用途以及各权威文档的链接。

### `PROJECT_REQUIREMENTS.md`

整合当前 `PRODUCT.md`、项目需求输入、已确认业务约束和前端反馈，形成一份权威需求文档。历史原始输入保留在 `docs/requirements/`，但 README 只指向权威版本，避免多个相互冲突的需求入口。

### `PROJECT_IA.md`

以现有 `docs/Rilavere立体艺术家居装饰独立站_IA_v1.0.md` 为主源，独立保存全站导航、页面职责、商品发现模型、内容层级、内部链接规则、用户路径和实施优先级。

### `UI_DESIGN_WORKFLOW.md`

以 `crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md` 为主源，独立保存设计系统、视觉方向、实现打磨、上线审查、Shopify Dawn 保护规则和验收视口。外部 UI Skills 仅作为工作流依赖被说明，不复制进 `skill/peter shopify skill/`。

### `SKILL_INDEX.md`

只列 Peter 为本项目开发并随本次迁移交付的 Skills，记录名称、用途、源目录、主要输入输出和当前状态。仓库原有非 Peter Skills 不出现在该清单中。

### `DESIGN_SYSTEM.md`

以当前根目录 `DESIGN.md` 为主源，保留品牌色、字体、布局、组件、层级、形状以及设计 Do/Don't 规则。

## 4. 主题源码边界

`crystal-relief-theme` 是 Shopify Dawn/Liquid 主题源码，不是单一 HTML 文件夹。仓库内保存可维护源码；Shopify 上传包从该源码生成。

主题源码白名单包括：

- `.github/`
- `.gitignore`
- `.prettierrc.json`
- `.shopifyignore`
- `.theme-check.yml`
- `LICENSE.md`
- `README.md`
- `release-notes.md`
- `assets/`
- `config/`
- `layout/`
- `locales/`
- `sections/`
- `snippets/`
- `templates/`
- `tests/`

主题内部的设计规格、计划与交接文档迁移到项目级 `docs/` 后，不在主题目录内保留重复副本。

主题源码明确排除：

- `.git/`
- `.worktrees/`
- `.impeccable/`
- 浏览器 profile、缓存和临时预览目录
- 审查截图与批量渲染输出
- 意外生成的空文件或异常文件名，例如 `g(['show'`
- 与主题运行、测试或维护无关的本地资料

用户要求不迁移媒体，指工作区内独立保存的实拍图片、商品轮播图、原始视频、媒体 ZIP 和设计预览。`crystal-relief-theme/assets/` 中被 Liquid、CSS、JavaScript 或 JSON 实际引用的图片、字体、SVG、WebP 和视频属于主题运行依赖，必须随主题源码保留；未被引用的媒体资产需要在整理时删除候选副本并通过引用检查确认不会破坏主题。

## 5. Peter 专属 Skills 边界

本次 Skill 容器只纳入本地 `skill-development/` 中直接服务于 Rilavere Shopify 独立站的 Peter 专属 Skills：

- `creating-rilavere-product-media/`
- `creating-rilavere-shopify-listings/`

每个 Skill 必须完整保留自身的 `SKILL.md`、`references/`、必要脚本和必要资源，并验证所有相对链接可解析。开发阶段生成的重复 ZIP 不进入 Git 历史；评估文档若对使用和维护有持续价值，统一整理到对应 Skill 的 `references/` 或 Peter Skill 容器的说明文档中。

下面内容不进入 `skill/peter shopify skill/`：

- `creating-oresh-shopify-listings/`
- 通用或第三方 UI Skills 的源码
- `haitiancheng` 仓库中已经存在的非 Peter Skills
- 与 Rilavere 项目无关的 Skill 草稿、缓存和打包副本

## 6. 媒体排除规则

以下工作区内容整体排除，不复制、不建立媒体清单、不写入项目交接包：

- `产品的一些实拍图片/`
- `商品轮播图/`
- `预览/`
- `design-previews/`
- `theme-previews/`
- `ui范例/`
- 独立的 JPG、PNG、WebP、GIF、MP4、MOV、HEIC、PDF 媒体或素材包
- 任何原始素材 ZIP

项目文档中如存在指向被排除媒体的本地绝对路径，需要改写为不依赖本机路径的文字说明，或在不影响理解时移除该引用。

## 7. 历史文档整理规则

文档按职责归档：

- 需求输入和前端反馈进入 `docs/requirements/`；
- 已批准的系统设计进入 `docs/specs/`；
- 可执行计划进入 `docs/plans/`；
- 阶段性交接记录进入 `docs/handoffs/`；
- Shopify 上传、发布、目录迁移和上线检查记录进入 `docs/operations/`。

重复版本不直接全部堆入入口目录。若较新版本完整取代旧版本，权威版本进入对应目录，旧版本只在确有审计价值时保留，并在文件头说明其历史状态。包含 KYC、个人信息、令牌、账号、客户资料、合同细节或内部商业敏感信息的文档不得进入公开仓库；只能提炼成脱敏后的项目要求或验证结论。

## 8. 打包策略

### Shopify 主题上传包

生成 `peter-shopify-theme-YYYY-MM-DD.zip`。压缩包根目录直接包含 Shopify 主题必需目录，不额外套一层项目文件夹。包内不包含 Git 元数据、项目文档、测试、工作流说明、缓存或未引用媒体。

### 完整项目交接包

生成 `peter-shopify-store-handoff-YYYY-MM-DD.zip`。压缩包包含：

- `projects/peter shopiy store/`
- `skill/peter shopify skill/`
- 一份文件清单与 SHA-256 校验值

交接包同样不包含独立媒体、仓库原有非 Peter Skills、Git 元数据、缓存或敏感资料。

两个 ZIP 作为本地或 GitHub Release 制品交付，不直接提交到普通 Git 历史。

## 9. GitHub 交付策略

目标是现有 `dandandnadan/haitiancheng` 仓库。执行时必须：

1. 克隆或更新目标仓库的独立本地副本；
2. 从最新 `main` 创建 `organize/peter-shopify-store` 分支；
3. 只新增 `projects/peter shopiy store/` 和 `skill/peter shopify skill/`；
4. 不修改、移动、标注或引用仓库原有非 Peter Skills；
5. 按项目文档、主题源码、Peter Skills、验证与打包说明分批提交；
6. 推送新分支并通过 Pull Request 审阅，不直接写入 `main`。

由于目标仓库当前公开，推送前必须完成敏感信息扫描和脱敏。不能安全公开的内容直接排除，而不是先提交后删除。

## 10. 验证标准

整理完成必须满足以下条件：

- 目标仓库只新增两个 Peter 专用容器；
- 独立媒体目录、原始媒体文件和媒体 ZIP 均未进入仓库或交接包；
- 仓库原有非 Peter Skills 未发生任何变更；
- `PROJECT_REQUIREMENTS.md`、`PROJECT_IA.md`、`UI_DESIGN_WORKFLOW.md`、`SKILL_INDEX.md` 和 `DESIGN_SYSTEM.md` 均存在且职责不重叠；
- 主题目录不存在嵌套 `.git/`、worktree、缓存、异常文件和本机绝对路径；
- Theme Check 和现有主题测试通过；
- Shopify 上传包具有正确根目录结构并可重新解压；
- 两个 Peter 专属 Skills 的 `SKILL.md` 与相对引用完整；
- 项目交接包只包含约定的项目与 Peter Skill 目录；
- 分支差异中不包含目标仓库其他现有内容的删除或修改；
- 提交前的敏感信息扫描无有效命中。

## 11. 非目标

本次不修改独立站功能、页面视觉、商品内容或业务逻辑；不重新设计主题；不整理媒体资产；不迁移 Oresh 内容；不安装或重写第三方 UI Skills；不更改目标仓库的可见性、默认分支或现有 Skill 结构。

