# Shopify 主题开发与发布流程设计

日期：2026-08-23  
负责人：Peter（泉州部门）

## 目标

以 Shopify Dawn 16.0.0 为功能底座，在不重写标准电商能力的前提下完成水晶浮雕画独立站的视觉重构，并通过 Shopify CLI 安全预览、验证和发布。

## 技术结构

- VS Code：浏览和编辑主题文件。
- Dawn：保留产品、变体、购物车、搜索、筛选、推荐商品、客户账户、App Blocks 与 Checkout 入口等基础能力。
- Codex CLI：在主题根目录中分析和修改 Liquid、JSON、CSS 与 JavaScript。
- Shopify CLI：连接商店、启动 Development Theme、实时预览、运行 Theme Check、上传和发布主题。
- Git：保存基准版本、审查差异和回退修改。

## 仓库与目录约定

- `shopify-dawn-original` 永久保留为未修改的官方参考仓库。
- 正式开发前建立独立工作目录 `crystal-relief-theme`。
- 所有视觉重构只在 `crystal-relief-theme` 中进行。
- 不在 Shopify 的线上正式主题上直接开发。

## 开发流程

1. 获取目标商店的 `myshopify.com` 地址和主题管理权限。
2. 从 Dawn 建立 `crystal-relief-theme` 工作副本并记录 Git 基准版本。
3. 在 VS Code 中打开工作副本。
4. 在终端一运行 Shopify CLI，并连接 Development Theme 开启实时预览。
5. 在终端二从同一主题根目录启动 Codex CLI。
6. Codex 修改主题文件，Shopify CLI 实时刷新浏览器预览。
7. 每批修改后运行 Theme Check，并审查 Git diff。
8. 将通过验证的版本上传为 Unpublished Theme。
9. 在桌面端和移动端完成购买流程测试。
10. 最终确认后再发布为线上主题。

## 保留的功能边界

- Shopify Liquid 商品和系列数据对象。
- 产品表单、变体选择、动态价格和库存状态。
- 加入购物车、购物车修改与删除。
- 预测搜索、系列筛选和排序。
- 推荐商品。
- Shopify Checkout 跳转和动态结账按钮。
- 新版客户账户。
- App Blocks、Sections、Blocks 和后台可编辑能力。
- Shopify 必需的脚本、路由和平台注入点。

## 允许重构的范围

- 色彩、字体、网格、间距和按钮系统。
- 页头、导航和页脚视觉。
- 首页模块顺序和品牌叙事。
- 商品卡片、系列页和产品详情页布局。
- 图片、视频和浮雕工艺展示。
- 响应式布局和克制的微动效。
- 水晶浮雕画专用 Sections 和 Blocks。

## 独立配置与后续系统

以下内容不属于主题代码，需要在 Shopify 后台配置或单独开发：

- 商品、价格、库存和产品系列数据。
- 付款渠道、运费、税费、Markets、域名和通知邮件。
- GA4、Meta Pixel/CAPI 和商品 Feed。
- 工厂生产中台、ERP、订单 Webhook 和物流回传。
- AI 图片、视频、自动上架、社媒分发和数据报表。

## 发布与安全规则

- 任何开发版本先上传为 Unpublished Theme。
- 禁止在未审查差异的情况下执行正式发布。
- 登录凭证、访问令牌和 Theme Access 密码不得写入提示词、主题代码或 Git。
- 不同时在 Codex、本地文件和 Shopify Theme Editor 中修改同一配置；确需同时编辑时启用 Theme Editor 同步。
- 保留原版 Dawn 和每个稳定节点，确保可以回退。

## 验收标准

- Theme Check 无阻断错误。
- 商品、变体、价格和库存显示正确。
- 加购、购物车、搜索、筛选和 Checkout 入口正常。
- App Blocks 和后台编辑能力未被破坏。
- 桌面、平板和手机端无明显错位、溢出或不可操作区域。
- 页面无失效链接，浏览器控制台无阻断错误。
- 正式付款启用后完成真实小额下单与退款测试。

## 当前不做

- Headless/Hydrogen 重构。
- 从零重写购物车和 Checkout。
- 为视觉效果更换 Shopify 交易底座。
- 在网站基础上线前同步建设完整 ERP 或全渠道自动化系统。

