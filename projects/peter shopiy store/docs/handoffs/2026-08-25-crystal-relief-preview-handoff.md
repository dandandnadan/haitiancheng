# Crystal Relief 本地预览交接文档

**交接日期：** 2026-08-25  
**项目负责人：** Peter  
**当前阶段：** Shopify 主题开发前的本地视觉确认  
**当前状态：** 单页开屏方向已形成可审阅版本；尚未移植到 Dawn，尚未上传或发布 Shopify 主题

## 1. 文档用途与优先级

本文用于交接 2026-08-24 至 2026-08-25 已完成的本地视觉探索、当前选定方向、资产来源、验证结果和下一步 Dawn 落地边界。

本文不替代以下上位文档：

1. `docs/requirements/2026-08-24-crystal-relief-shopify-red.md`
2. `crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md`
3. Peter 后续明确确认的范围、视觉和发布决定

发生冲突时，按以下顺序处理：

```text
Peter 的最新明确决定
→ RED 已确认业务与范围边界
→ FRONTEND_DESIGN_WORKFLOW.md
→ 本交接文档
→ 旧预览、旧截图和历史方案
```

## 2. 当前结论

当前选定的是一份独立的图片开屏本地预览：

- 入口：`crystal-relief-preview/video-hero-combined.html`
- 最终场景图：`crystal-relief-preview/assets/life-tree-scene-v1.png`
- 桌面截图：`crystal-relief-preview/review/video-hero-combined-desktop.png`
- 移动端截图：`crystal-relief-preview/review/video-hero-combined-mobile.png`
- 自动化约束：`crystal-relief-preview/video-hero-combined.test.mjs`
- 浏览器检查脚本：`crystal-relief-preview/review/verify-combined.mjs`

该页面是视觉原型，不连接 Shopify 商品、购物车、搜索、筛选、Checkout 或 Theme Editor。它的作用是确认首页开屏视觉，不是可发布店面。

本轮没有修改 `crystal-relief-theme` 的受 Git 跟踪文件，也没有修改 `shopify-dawn-original`。

## 3. 必须继续遵守的工作边界

- 不修改 `shopify-dawn-original`。
- 未经 Peter 明确确认，不把本地预览直接移植到 `crystal-relief-theme`。
- 未经 Peter 明确确认，不上传、发布或替换线上 Shopify 主题。
- 后续 Dawn 落地必须保留商品、变体、价格、库存、加购、购物车、搜索、集合筛选、推荐商品、Theme Editor、App Blocks、Markets、本地化和 Checkout 入口。
- 不得用静态 HTML 替换 Dawn 已有的动态交易能力。
- 不虚构产品参数、材料、销量、评价、认证、物流时效、退换货政策或公司承诺。
- 缺少资料时使用明确的内部预览提示，或直接省略，不得包装为正式事实。
- 参考网站只用于提炼结构、视觉和动效原则，不复制品牌资产、图片、文案或专有实现。
- 所有生成图必须以工作区实拍产品为产品外观依据。

## 4. 已确认视觉系统

### 4.1 色彩

```text
主背景米色：#F2E8D8
浅色表面：#FCF8F1
主黑色：#111111
浅琥珀强调色：#DCA567
灰褐辅助色：#B8AB9A
分隔线：#DED2C2
```

当前开屏以场景图为底，底部叠加黑色渐变保证白色标题可读。导航使用明确的黑色半透明毛玻璃，而不是无色玻璃。

### 4.2 字体

- 展示字体：Marcellus
- 正文字体：Karla
- 本地字体文件：
  - `crystal-relief-preview/assets/fonts/Marcellus-Regular.ttf`
  - `crystal-relief-preview/assets/fonts/Karla-Variable.ttf`
- 字体许可：
  - `crystal-relief-preview/assets/fonts/OFL-Marcellus.txt`
  - `crystal-relief-preview/assets/fonts/OFL-Karla.txt`

当前主标题为 `COLOR, HELD IN RELIEF.`。桌面端保持单行，平板和移动端允许换行。主标题字号保留，字距由早期紧缩值放宽到 `-0.015em`。

辅助文字已整体放大：桌面正文约 17.28px，导航和按钮约 14.08px；移动端保持相同的可读下限。

### 4.3 导航

- 品牌占位文字：`CRYSTAL / RELIEF`
- 结构：品牌左置、主导航居中、Search 与 Bag 右置
- 当前占位导航：Pieces、Art Finder、The Relief、Story
- 毛玻璃模糊：18px
- 黑色渐变：约 78% → 58% → 24% → 透明
- 移动端隐藏主导航，只保留品牌和 Bag

`CRYSTAL / RELIEF` 不是已确认的正式品牌名，不能直接作为正式发布标识。

### 4.4 按钮

当前按钮已经放弃早期的胶囊、强高光、扫光和鼓包阴影方案。

- 圆角：12px
- 主按钮：低对比、半透明浅琥珀切面
- 次按钮：烟黑毛玻璃与暖色细边
- 厚度表达：1px 上沿、2px 下沿和克制的外投影
- Hover：只上移 1px并轻微提亮边缘
- 不使用扫光、亮片、彩虹折射或塑料拟物效果

### 4.5 动效

当前图片开屏沿用从 Abstract House 实测得到的节奏：

- 场景图缩放：`scale(1.05) → scale(1)`，1500ms，`cubic-bezier(0, 0, 0.3, 1)`
- 场景图淡入：500ms，`cubic-bezier(0.3, 1, 0.3, 1)`
- 导航入场：500ms，延迟 220ms
- 标题和正文入场：500ms，延迟 350ms
- 按钮入场：500ms，延迟 450ms
- `prefers-reduced-motion: reduce` 下关闭缩放、位移和淡入动画，直接显示最终状态

当前最终页面已经删除视频、MP4 引用、播放/暂停控件和相关 JavaScript。

## 5. 场景图资产与来源

### 5.1 最终资产

- 文件：`crystal-relief-preview/assets/life-tree-scene-v1.png`
- 尺寸：1672 × 941
- 文件类型：PNG
- 生成方式：Codex 内置 `imagegen`
- 页面用途：首页开屏场景图
- 状态：内部视觉预览素材，仍需 Peter 最终确认后才能进入 Shopify 主题

### 5.2 实拍参考

场景图以以下工作区真实产品照片为身份和材质依据：

- 完整正面：
  - `产品的一些实拍图片/d0597256-4bc6-4aff-907c-8e1c793287c0.jpg`
  - `产品的一些实拍图片/4ad051b9-1172-4220-90c9-57522ac4433f.jpg`
- 浮雕与水晶细节：
  - `产品的一些实拍图片/cadac025-5ef4-4c23-b75a-0480caa91538.jpg`
  - `产品的一些实拍图片/667a75e0-7f03-4a13-a88f-3c9c2358e139.jpg`
  - `产品的一些实拍图片/56d30bcb-f49e-4220-8963-a0e86657c3a3.jpg`
- 画框背面审阅：
  - `产品的一些实拍图片/f3eeb2ab-c12a-4bc7-9b54-12eff219b3da.jpg`

这些文件虽然部分使用 `.jpg` 或 `.png` 扩展名，实际容器是 iPhone HEIC，不能假设浏览器可直接使用。原始文件不得覆盖或删除；如需网页资产，必须创建浏览器安全的派生文件。

### 5.3 生成约束

最终生成提示的核心约束为：

- 保留深色木框、原生命树轮廓和树枝结构。
- 保留红、橙、黄、绿、蓝、粉、紫透明水晶花叶的真实分布和手工不规则感。
- 保留浅色水彩背景、蝴蝶、金色碎屑和底部花地。
- 使用暖米色矿物墙面和少量深木家具。
- 产品置于中央安全区，兼容移动端中央裁切。
- 下方保持安静和较暗，以承载标题与按钮。
- 禁止人物、文字、水印、其他画作、额外产品、产品变形和塑料质感。

该图是 AI 生成的场景合成，不得作为产品实际尺寸、真实安装方式、房间比例或交付内容的证据。

### 5.4 历史视频资产

以下文件仍被历史三方案预览使用，因此不要删除：

- `crystal-relief-preview/assets/life-tree-hero.mp4`
- `crystal-relief-preview/assets/life-tree-hero-poster.png`
- `crystal-relief-preview/video-hero-preview.html`

最终选定页面 `video-hero-combined.html` 已不再引用这些视频文件。

## 6. 当前预览文件说明

### 6.1 当前选定版本

- `video-hero-combined.html`：当前应优先审阅的开屏版本
- `video-hero-combined.test.mjs`：当前版本结构、资产、字号、按钮、动效和真实性边界测试
- `review/verify-combined.mjs`：浏览器控制台、尺寸、溢出、字体、图片和按钮计算样式检查
- `review/video-hero-combined-desktop.png`：1440 × 900 截图
- `review/video-hero-combined-mobile.png`：390 × 844 截图

### 6.2 历史方案

- `video-hero-preview.html`：BIG Wall Décor 结构与 Abstract House 动效的三套视频开屏探索
- `hero-preview.html`：更早的三套静态开屏探索
- `layout-preview.html`：布局探索
- `font-preview.html`：字体探索
- `palette-preview.html`：配色探索
- `index.html`、`styles.css`、`script.js`：最早的完整首页预览，已被 Peter 明确否定，不得作为当前视觉方向继续扩展

旧文件只用于追溯决策，不代表当前批准方向。

## 7. 本地运行与验证

### 7.1 打开方式

在工作区根目录运行：

```powershell
python -m http.server 4173 --directory crystal-relief-preview
```

访问：

```text
http://127.0.0.1:4173/video-hero-combined.html
```

不建议以 `index.html` 作为当前评审入口。

### 7.2 自动化测试

```powershell
node --test crystal-relief-preview\video-hero-combined.test.mjs
node --test crystal-relief-preview\video-hero-preview.test.mjs
```

2026-08-25 最近一次结果：

- 当前图片开屏：9/9 通过
- 历史三套视频开屏：7/7 通过
- 合计：16/16 通过

### 7.3 浏览器验证

最近一次实际渲染检查：

- 桌面：1440 × 900
- 平板：820 × 1180
- 移动：390 × 844

结果：

- 场景图自然尺寸为 1672 × 941，三个视口均成功加载。
- 无水平溢出。
- 标题和内容未越出视口。
- 桌面标题保持单行，平板与移动端允许换行。
- 本地字体成功加载。
- 18px 顶部毛玻璃生效。
- 浏览器页面控制台无错误或警告。
- 减少动态效果模式有静态回退。

### 7.4 主题目录状态

最近一次受跟踪文件检查：

```powershell
git -c safe.directory=* -C crystal-relief-theme diff --exit-code
git -c safe.directory=* -C shopify-dawn-original diff --exit-code
```

两条命令均返回 0，表示两个主题的受跟踪文件没有修改。

`crystal-relief-theme/FRONTEND_DESIGN_WORKFLOW.md` 当前显示为未跟踪文件；它是本项目已有的工作流约束，不属于本轮预览代码修改，不要误删。

## 8. 从预览移植到 Dawn 时的建议

只有在 Peter 明确批准开屏方向后再进入此阶段。

### 第一遍：整站完整

1. 先检查 Dawn 现有 Header、Image Banner、Slideshow、Rich Text、Product、Collection、Search、Cart 和 Footer 数据流。
2. 建立可配置的首页 Section，而不是把当前静态 HTML 原样复制进主题。
3. 首屏图片使用 Shopify `image_picker` 或真实店铺媒体，不把本地绝对路径写入 Liquid。
4. 标题、眉题、按钮文字、按钮链接、对齐、遮罩强度、桌面/移动图片和动效开关必须可通过 Theme Editor 配置。
5. 保留 Dawn Header、Search、Cart Drawer/Cart Page、Markets、App Blocks 和键盘交互。
6. 完成 RED 已确认的首页、集合、商品、Art Finder、搜索、购物车、About、Contact 和政策页面结构。

### 第二遍：重点页面打磨

1. 首页：移植当前图片开屏方向并精修响应式裁切。
2. 商品页：重点表现浮雕厚度、透明材质、细节媒体和变体购买路径。
3. Art Finder：按 RED 已冻结方向实现桌面双栏、五组语义滑杆、拖动结束刷新和软排序。
4. 最后按 `FRONTEND_DESIGN_WORKFLOW.md` 依次完成设计系统、视觉实现、打磨和上线审查。

### Dawn 落地特别注意

- 不要硬编码 `CRYSTAL / RELIEF` 为正式品牌名。
- 不要硬编码当前内部提示文案为正式营销文案。
- 不要把场景图中的画作比例解释为真实产品尺寸。
- 不要使用静态 `Bag 0` 替代 Dawn 实际购物车计数。
- 不要使用静态按钮替代真实集合链接、商品链接或 Shopify 路由。
- 图片应通过 Shopify CDN 响应式输出，设置宽高、候选尺寸、加载优先级和移动端裁切。
- 首屏图片当前为约 2.28MB PNG；进入主题前应评估 Shopify CDN 输出、WebP/AVIF 转换和 LCP，不要直接按原始 PNG 体积发布。
- 场景图在主题中使用前仍需 Peter 对产品还原度和场景真实性做最终确认。

## 9. 仍缺失或待确认的资料

- 正式品牌名、Logo 和品牌一句话定位。
- 首发语言最终口径；当前目标市场已确认美国，币种已确认 USD。
- 首页正式标题、眉题、正文和 CTA 文案。
- `Browse pieces` 与 `Explore by mood` 的真实 Shopify 目标链接。
- 三款首发商品的最终名称、售价、规格、SKU、库存、重量、材料和工艺说明。
- 物流范围、处理时间、运输时间、退换货、隐私和条款的正式文本。
- About、品牌故事、工艺故事、作品故事和对外联系邮箱。
- Art Finder 商品标注数据、权重、同分排序和移动端筛选交互。
- Shopify 店铺权限和内部预览流程；目标店铺为 `wm32sa-md.myshopify.com`。
- 2026-08-28 的具体截止时刻。
- 内部验收通过后的正式公开时间和发布条件。

## 10. 下一位执行者的开始清单

- [ ] 完整阅读 RED、`FRONTEND_DESIGN_WORKFLOW.md` 和本文。
- [ ] 打开 `video-hero-combined.html`，不要从旧 `index.html` 判断当前方向。
- [ ] 确认 Peter 是否正式批准场景图和当前开屏。
- [ ] 未获批准时，只继续修改本地预览。
- [ ] 获批后先审查 Dawn 对应 Section、Header 和全局样式，不从零重写 Shopify 功能。
- [ ] 移植前列出预计修改文件、复用组件和功能保护清单。
- [ ] 每批修改后运行 Theme Check、浏览器控制台检查、响应式检查和 Git diff。
- [ ] 上传主题前再次获得 Peter 明确授权。
- [ ] 不执行 `theme publish`，除非 Peter 单独明确要求发布。

## 11. 交接摘要

当前应继续围绕“暖米色场景图 + 黑色毛玻璃导航 + Marcellus/Karla + 大幅居中标题 + 哑光矿物切面按钮 + 克制开屏动效”推进。

本地预览已经足够用于确认首页开屏方向，但它仍不是 Dawn Section，也没有 Shopify 交易能力。下一步的关键不是继续扩展静态页面，而是先由 Peter确认当前视觉，然后按“两遍交付”策略把已批准方向安全移植到 Dawn，并完成整站基础结构。

