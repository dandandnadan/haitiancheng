# Rilavere Dawn 首页交接

**交接日期：** 2026-08-25  
**品牌状态：** Rilavere v0.1 暂定工作版  
**主题目录：** `crystal-relief-theme`  
**当前状态：** 首页代码已在本地完成本轮修订，等待 Peter 使用 Shopify CLI 做真实主题预览；未上传、未发布、未替换线上主题。

## 1. 本轮范围

本轮只修改 Dawn 主题中的首页呈现、首页页头状态和必要的品牌资源接入。Dawn 的商品、集合、搜索、账户、本地化、购物车、结账入口、Theme Editor 和 App Blocks 继续作为真实功能来源，不用静态 HTML 替代。

首页顺序为：

1. Hero
2. ORIGINAL 品牌来源短带
3. Explore Rilavere 发现索引
4. Dawn Featured Collection 编辑式商品区
5. Relief 工艺细节区
6. Art Finder 语言预览
7. Newsletter

## 2. 已落实的反馈

- Hero 已移除 ORIGINAL provenance seal；印章只保留在紧凑品牌来源区。
- 桌面导航按五个顶层目的地设计：Shop、Collections、Art Finder、The Relief、Our Story。实际记录仍由 Shopify `main-menu` 管理。
- 导航字号为 16px；990–1099px 使用 15.5px 紧凑单行状态。选中项使用 Rilavere Amber，不使用黑色选中态。
- Logo 桌面端靠左并使用 `rilavere-primary-logo.svg`；移动端使用 `rilavere-primary-mark.svg`。
- 首页滚动超过实测页头高度的一半后，页头固定在顶部，并在向上、向下滚动时都保持可见和半透明。
- Hero 两个按钮已清除 Dawn 默认伪元素黑圈，统一为 12px 圆角，并用上沿、下沿和柔和外投影提供克制的立体感。
- Hero 标题在 990px 及以上保持单行；移动端允许按安全宽度换行。
- ORIGINAL 品牌来源区保留左右双栏，但移除整屏高度，改为内容驱动的紧凑短带。
- 下半页不再重复相似的米色双栏：加入深色发现索引、非对称商品网格、错位工艺特写和五组 Art Finder 语言轴。
- 固定页头对应的链接、锚点和键盘焦点增加滚动留白，避免定位后被页头遮住。

## 3. 品牌资源层级

- `assets/rilavere-primary-logo.svg`：桌面页头和品牌区域主 Logo。
- `assets/rilavere-primary-mark.svg`：移动端、小尺寸图标和 favicon。
- `assets/rilavere-original-seal.svg`：独立来源印章；当前首页只在品牌来源短带使用。
- `assets/rilavere-primary-original-lockup.svg`：组合宣传资产；不用于普通页头。

源文件仍保留在 `.worktrees/rilavere-logo-concepts/design/rilavere-logo/svg/`，未被覆盖。主题副本为透明 SVG。ORIGINAL 只表示正版 Rilavere 来源；首页运行时没有加入 `EST.`、`FIRST`、`THE ORIGINAL`、`WORLD’S FIRST` 或 `invented by` 等未经证实表述。

## 4. Shopify CLI 预览前需要配置的数据

1. 在 Shopify Navigation 的 `main-menu` 中建立五个有效顶层目的地：Shop、Collections、Art Finder、The Relief、Our Story。
2. `Nature` 与 `Holiday` 当前临时指向全部商品集合；专属集合建立后，在 Theme Editor 中替换链接和图片。
3. Featured Collection 当前读取 `all` 集合并显示 3 个真实 Dawn 商品卡；以店铺真实商品数据检查标题、价格、图片比例、售罄和空集合状态。
4. `Our approach` 链接目前留空，因此不会渲染；品牌故事页面完成后再配置。
5. Art Finder 目前明确是语言预览，不是可拖动筛选器；独立页面完成前 CTA 回到全部商品。
6. Hero、发现索引和两个 Relief 图片位都可在 Theme Editor 中替换；缺图时保留受控的主题回退资产。

## 5. SEO / GEO 登记

SEO 与 GEO 状态为“已提出、暂缓实施”，不是取消。登记位置为 `docs/requirements/2026-08-24-crystal-relief-shopify-red.md` 的 Q32。

本轮没有新增或重构专项 Schema、`robots.txt.liquid`、AI 爬虫规则、Agentic Storefronts 配置或生成式搜索内容模块；Dawn 现有标题、描述、canonical、社交元数据和基础结构化数据保持不变。恢复时另立实施与验收计划，并只使用已经确认的品牌、商品、工艺和政策事实。

## 6. 本地验证入口

- 契约测试：`node --test tests/rilavere-home.contract.test.mjs`
- Dawn 检查：`shopify theme check`
- 本地视觉夹具：`tests/fixtures/rilavere-home-preview.html`
- 本地截图与浏览器临时文件：`.impeccable/`，已通过 `.shopifyignore` 排除，不进入 Shopify 上传。

2026-08-25 本轮最终本地结果：

- 首页契约测试：24 / 24 通过。
- `shopify theme check`：退出码 0；共 11 个 Dawn 基线 warning，分布在 8 个既有文件中；没有 Rilavere 自定义区块 warning 或 error。
- `git diff --check`：退出码 0，仅提示 Windows 工作区后续可能进行 LF / CRLF 转换。
- `templates/index.json`、`sections/header-group.json` 和 `.impeccable/design.json`：JSON 解析通过。
- `shopify-dawn-original`：只读检查无改动。

## 7. Shopify CLI 可视化验收清单

- 1440px：Hero 标题单行；五项导航单行；Logo 左对齐；两个按钮没有黑圈。
- 1024px：五项导航仍保持单行，Search 与 Bag 不挤压；标题不溢出。
- 749px、390px、375px：抽屉 Menu、主标记和购物袋可操作；按钮堆叠；页面无横向滚动。
- 向下滚动超过半个页头高度、继续向下、再向上：页头始终固定可见，透明材质不突变。
- 点击 See the relief、Art Finder、Our Story 等锚点：目标内容不被固定页头遮住。
- 使用键盘依次访问菜单、CTA、商品、Newsletter 和页脚：焦点清晰、顺序合理、无键盘陷阱。
- 检查真实搜索、商品卡、价格、购物车、账户、本地化和 Checkout 入口仍由 Dawn 正常驱动。
- 只运行开发预览，不执行发布；视觉确认后再进入其他页面。

## 8. 发布边界

本交接不授权上传、推送或发布 Shopify 主题，也不授权重新命名品牌、重做 Logo、添加来源优越性或工艺发明者声明。下一阶段由 Peter 先完成 Shopify CLI 可视化预览并反馈，再决定商品页、集合页、品牌故事页或 Art Finder 页的开发顺序。

