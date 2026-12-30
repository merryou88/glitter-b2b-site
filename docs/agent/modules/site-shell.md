---
module: site-shell
paths:
  - src/components/HomeHero.astro
  - src/pages/index.astro
  - src/layouts/Layout.astro
  - src/components/Header.astro
  - src/components/SocialLinks.astro
  - src/components/Footer.astro
  - src/components/FloatingContact.astro
  - src/components/RFQQuoteModal.astro
  - src/styles/global.css
  - scripts/validate-seo.mjs
  - scripts/validate-ai-readiness.mjs
  - src/pages/resources/sample-test-checklist.astro
triggers:
  - layout
  - header
  - footer
  - navigation
  - modal
  - canonical
  - schema
depends_on:
  - content-data
  - inquiry-forms
requirement_docs:
  - requirements/current/site-shell.md
---

# site-shell

## 职责
全站壳层。负责公共 head、Header、Footer、RFQ 弹窗、浮动联系入口、skip link 和全局样式 token。

## 不负责的范围
不负责产品/博客/表单业务内容本身，也不负责邮件发送或数据源维护。

## 代码入口
- `src/layouts/Layout.astro`
- `src/components/Header.astro`
- `src/components/SocialLinks.astro` (shared social links in header and footer)
- `src/components/Footer.astro`
- `src/components/FloatingContact.astro`
- `src/components/RFQQuoteModal.astro`
- `src/pages/monitor.astro`
- `src/styles/global.css`

## 关键调用关系
- `Layout` 包住 HTML 页面。纯文本端点 `src/pages/llms.txt.ts` 直接读取产品、集合、应用路由与指南数据，缓存规则见 `public/_headers`。
- `Layout` 注入站点级 JSON-LD、canonical、robots，并提供 head 插槽
- 首页生成响应式面料背景，通过 head 插槽输出匹配的预加载，传给无客户端脚本的 `HomeHero` 展示主题介绍、三项采购事实与目录/RFQ 入口
- 首页六张推荐产品图从完整主图生成保留源图比例的 WebP 响应式候选，源图宽度限制最大输出尺寸；img 的宽高与产物匹配，既有卡片 CSS 使用 `object-fit: cover` 完成显示裁切。
- `Header` 依据 `Astro.url.pathname` 标记当前导航；Home 单独菜单项已移除，品牌 Logo 回首页，桌面 CTA 左侧和移动展开菜单 CTA 上方共享 `SocialLinks`
- `RFQQuoteModal` 在全站挂载，内部再用 `RfqQuoteForm`
- `Layout` 在普通页面挂载站点壳；`standalone` 页面可跳过公共导航、页脚和浮动联系组件。`/monitor/` 使用该模式，作为 noindex 的伪匿名访问监控页

## 数据与状态
- `siteUrl` 固定为 `https://nixiafabric.com`
- 默认 `description`、`keywords`、`og:image`、`robots`
- 首页通过 head 插槽预加载静态面料背景图；生产构建通过 `scripts/inline-home-styles.mjs` 内联全部静态 HTML 本地样式。页头/页脚 Logo 和 favicon 由 Astro 生成适配尺寸。首页、应用/文章页和全部公开产品画廊使用匹配的响应式首图预加载；scripts/audit-performance.mjs 记录全站桌面分数，并严格区分线上站点与本地构建。Analytics 无交互时在 load 后等待至少 10 秒再调度。Layout 还通过事件委托为全站行动按钮发送 `cta_click`，并保留已有业务细分事件。页面及共享组件把 `data-cta-location` 写在最终交互元素上。首页目录和询盘分别使用 `home_hero_primary`、`home_hero_rfq`。独立访问监控沿用原选择器。
- 移动菜单和桌面菜单共享同一组路由语义
- Layout 的伪匿名监控事件在 opt-out Cookie、内部排除 Cookie 或本地排除设置生效时跳过，面板通过同域 GET 确认后端状态；事件优先写入本地缓冲，并可通过 `PUBLIC_MONITOR_ENDPOINT` 发送到 Worker

## 外部依赖
- `astro.config.mjs` 的 `site`、`trailingSlash` 和 `@astrojs/sitemap`
- 浏览器原生 DOM/CSS

## 修改约束
- 改 head 相关内容时同步检查所有页面的 `Layout` props
- 改导航时同时检查桌面与移动菜单
- 改全局 token 优先动 `src/styles/global.css`

## 验证方式
- `npm run build`
- `npm run validate:seo`
- `npm run validate:schema`
- `npm run validate:ai`，覆盖公开事实与样品清单入口，见 REQ-SHELL-044、045。
- 手动检查首页、产品页、博客页、联系页的头尾一致性

## 常见问题
- 重复 title 或漏掉 trailing slash
- 移动菜单与桌面菜单不一致
- 新页面忘记传 `structuredData`

## 性能检测边界
全站验收目标见 REQ-SHELL-032。Google 在线结果、本机 Lighthouse 检查线上地址、本机 Lighthouse 检查 dist 三者分开保存；429/超时明确保留。404 短恢复区不使用通用延迟渲染占位。

## 私有监控页面
`functions/_middleware.js` 在 Pages 服务器端验证管理员登录；未授权不返回 monitor HTML。`noindex`、X-Robots-Tag、robots 禁止抓取与 sitemap 排除共同避免主动提交/索引。统计 API 继续使用 Worker 密钥。

- 监控按首次来源、落地路径及目录型号显示日趋势与转化。私有页内 GSC 日期 CSV 只在浏览器本地处理，历史基线见 audits/2026-12-23-week1-seo.md。

`SocialLinks.astro` 导出 Facebook、Pinterest、LinkedIn、Instagram 和 YouTube 主页地址供 Layout 的 Organization.sameAs 使用。应用页和站内入链检查见 REQ-SHELL-036、040、042。
