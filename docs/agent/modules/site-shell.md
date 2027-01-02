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
- 首页四张推荐产品图从完整主图生成保留源图比例的 WebP 响应式候选，源图宽度限制最大输出尺寸；img 的宽高与产物匹配，既有卡片 CSS 使用 `object-fit: cover` 完成显示裁切。
- `Header` 依据 `Astro.url.pathname` 标记当前导航；Home 单独菜单项已移除，品牌 Logo 回首页，桌面 CTA 左侧和移动展开菜单 CTA 上方共享 `SocialLinks`
- `RFQQuoteModal` 在全站挂载，内部再用 `RfqQuoteForm`
- `Layout` 在普通页面挂载站点壳；`standalone` 页面可跳过公共导航、页脚和浮动联系组件。`/monitor/` 使用该模式，作为 noindex 的伪匿名访问监控页

## 数据与状态
- `siteUrl` 固定为 `https://nixiafabric.com`
- 默认 `description`、`keywords`、`og:image`、`robots`
- 首页通过 head 插槽预加载静态面料背景图；生产构建通过 `scripts/inline-home-styles.mjs` 内联全部静态 HTML 本地样式。页头 Logo 和 favicon 由 Astro 生成适配尺寸，页脚使用 public/footer-mark.webp 和白色品牌字样。首页、应用/文章页和全部公开产品画廊使用匹配的响应式首图预加载；scripts/audit-performance.mjs 记录全站桌面分数，并严格区分线上站点与本地构建。Analytics 无交互时在 load 后等待至少 10 秒再调度。Layout 还通过事件委托为全站行动按钮发送 `cta_click`，并保留已有业务细分事件。页面及共享组件把 `data-cta-location` 写在最终交互元素上。首页目录和询盘分别使用 `home_hero_primary`、`home_hero_rfq`。独立访问监控沿用原选择器。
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

## 采购清单
有已选样品时，页头显示 My samples 和件数，可打开清单。

## 首页和主导航采购入口
首页信任条提供精选款、现货、定制和用途链接。桌面及移动端保留 Products 和 Applications 原链接，旁边的独立展开控件展示系列、现货、样品政策和五个应用页。支持键盘、Escape 和外部点击关闭。（REQ-SHELL-046）

## 首页采购阅读顺序与页内导航
信任条后依次展示四款精选、应用和询盘。精选区标题旁只保留 View all fabrics，快捷导航保留应用入口，询盘区位于应用区之后。图片不添加调色滤镜。采购支持细节用原生 details，保留静态正文。普通页面页脚可返回主内容，键���聚焦保留滚动间距，尊重减少动态效果设置。（REQ-SHELL-047）

## 移动采购入口与列表图片
产品、应用和文章页在 768px 及以下保留一行询盘、WhatsApp 和更多联系方式。短屏联系弹层限高并允许内滚。应用列表使用响应式 WebP，首张正常加载、其余懒加载。（REQ-SHELL-048）

## 应用页按采购任务导航
4 个公开应用页展示采购场景、选材标准、款号推荐、规格对比、验样、起订条件与询盘。保留原专用表、选样入口、FAQ 和锚点，舞蹈页同样展示场景。（REQ-SHELL-049）

## 采购转化监控
私有监控按今日、7、28、90 天展示采购阶段和九项比率，分自然搜索、AI、直接、未知、付费和其他。按日会话独立统计，详情与表单完成要求两事件共现。率显示分母及零分母占位。目录搜索防抖 500ms，不记录输入；只记录新增选样和打开两款以上的对比。（REQ-SHELL-050）

## 首页推荐面料卡片（REQ-SHELL-051）
首页四款推荐面料在 960px 起四列，窄屏两列。4:3 图片标注供货状态，卡片展示款号、工艺短名、用途、克重及最低起订量。保留详情链接和追踪属性，独立选样按钮可增删样品。

## 首页采购入口（REQ-SHELL-007）
首页静态面料背景全宽铺开，唯一 H1 和推荐区左对齐。按钮前展示现货 50 米、定制 200 米起订、免费标准布样及 24 小时回复。下方四个单行图标入口直达推荐款、现货、定制及应用。移动端宽度不超过 640px 且主操作在可视区时隐藏未展开、未聚焦的浮钮。

### REQ-SHELL-052：独立定制页
桌面和移动主导航在 Products 后显示 Custom Fabric。/custom-fabric/ 作为独立服务页生成 Service 与 FAQPage。Applications 只生成五个应用子页。旧定制路径及历史别名由 public/_redirects 直接 301 到新页。首页、页脚、目录、工厂、样品政策、博客、产品和 llms.txt 使用新地址。

REQ-SHELL-055。按页面及款号记录视频开始与完播，博客正文到产品详情点击单列。

## REQ-SHELL-056 采购与验样入口

首页按采购需求分流，直达金属与幻彩分类、首件检查和英文索样邮件。

- 实现：src/pages/index.astro
- 验证：npm run build、买家路径与双宽度浏览器测试
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-SHELL-057 正文来源和页内目标检查

- 状态：active
- 当前规则与验收条件：内链脚本默认按全页计数，--main 仅输出主内容来源数。两种模式都检查站点地图网址之间及同页的锚点。
- 实现：scripts/check-internal-links.mjs
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-commercial-links.cjs
- 最后变更编号：CHG-20270101-037-commercial-links

### REQ-SHELL-058 首页批发采购词与工厂入口

- 状态：active
- 当前规则与验收条件：首页保留既定首屏 H1 与按钮，搜索标题突出 Wholesale Foil Fabric Supplier。推荐区直达四向弹力筛选，金属和幻彩入口定位到对比段落，制造商介绍链接工厂。实现见 index.astro、HomeHero.astro。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-home-sourcing.cjs
- 最后变更编号：CHG-20270101-038-home-sourcing

### REQ-SHELL-059 公开搜索访问与采购问题验收

- 状态：active
- 首页 verified-factory 直达分色估算、实拍、工厂视频与报告范围。llms.txt 辅助索引保留产品及采购路径。问题表每行记录分类、英文问题、路径与正文核对词，锚点存在时只在目标段落核对。核对词不代表语义审核或实际引用。
- 验证运行 npm run build、node scripts/test-home-sourcing.cjs 和 python3 scripts/check-public-search.py。加 --live 只读检查生产站现有前缀规则与五个公开页面，不冒用机器人。规则语法变化时人工复核。防火墙日志需单独验证。
- 最后变更编号：CHG-20270101-040-search-questions

### REQ-SHELL-060 品牌信息与实拍视频

- 状态：active
- 全站组织引用同一品牌标识，广州工厂作为主地址，义乌展厅单列。首页与页脚使用统一的公司名称。
- 实现：Layout.astro、Footer.astro、index.astro、validate-schema.mjs
- 验证：npm run build、node scripts/test-fabric-videos.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-041-brand-scenes

### REQ-SHELL-061 面料对比与产品数据

- 状态：active
- llms.txt 在产品行末尾增加表面效果。以 validate-schema.mjs 核对 65 个独立货号、九列索引以及 Product 的七项采购属性。
- 验证：npm run build、node scripts/test-holographic-pairs.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-042-finish-comparison

### REQ-SHELL-062 GEO 抽测与询盘

- 状态：active
- monitor.astro 由 GeoReport.astro 展示当前周期 AI 渠道汇总。抽测模板取自 scripts/buyer-questions.tsv，按日期、平台与问题去重。提及和本站引用以完成数为分母，准确和推荐只统计填值记录。导入内容仅在浏览器解析。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-001-geo

### REQ-SHELL-063 ChatGPT 引荐分项

- 状态：active
- 当前规则与验收条件：监控页单列可识别的 ChatGPT 非广告会话、加入选样、打开表单、受理、待判和有效询盘。旧服务提示尚未统计，抽测独立。
- 实现：src/pages/monitor.astro、src/components/GeoReport.astro
- 验证：npm run build、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270102-003-supplier-quotes

### REQ-SHELL-064 采购问题与抽测模板

- 状态：active
- scripts/buyer-questions.tsv 增加半平方米重量和 100 件服装的用量两题，llms.txt 链接至对应正文。GeoReport.astro 的题数由题库生成，空白记录不参与统计。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-dancewear-order.cjs
- 最后变更编号：CHG-20270102-004-stock-weights

### REQ-SHELL-065 时装与舞台双入口

- 状态：active
- 当前规则与验收条件：首页优先呈现时装、舞台和全息。导航、应用索引、页脚、llms.txt 指向五个应用专题。保留舞服原地址。
- 实现：src/components/{HomeHero,Footer}.astro、src/pages/{index.astro,applications/,llms.txt.ts}
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-SHELL-066 面料目录入口

- 状态：active
- 当前规则与验收条件：首页采购段直达 /products/#foil-fabric。目录保留四面弹与现货快捷筛选，新增全息拼片入口。
- 实现：src/pages/index.astro、src/pages/products.astro
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-007-finish-pairs

### REQ-SHELL-067 面料采购指南及效果选样

- 状态：active
- /resources/foil-fabric-guide/ 按成衣部位组织底布、效果、核样及报价路径。目录、工厂、原有定义文章与 llms.txt 提供入口。四个新增采购问题覆盖工厂核实、三款效果、时装选样和团队补单。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-008-foil-guide

### REQ-SHELL-068 采购词搜索与效果筛选

- 状态：active
- 选料指南 #finish 静态输出三种效果的目录链接和实时构建款数，款式可跨组。scripts/buyer-questions.tsv 覆盖此入口。不新增索引页，不上报搜索原文。
- 验证：npm run build、node scripts/test-catalog-search.cjs、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-009-catalog-search
