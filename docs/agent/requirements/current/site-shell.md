---
module: site-shell
status: current
---

### REQ-SHELL-001：全站壳统一挂载
- 状态：active
- 当前规则：所有页面都通过 `src/layouts/Layout.astro` 包装，并统一注入 `Header`、`Footer`、`RFQQuoteModal`、`FloatingContact` 和全局样式。
- 验收条件：任意页面都能看到同一套站点壳与导航行为。
- 影响模块：`site-shell`、`product-catalog`、`blog-knowledge`、`company-pages`
- 代码路径：`src/layouts/Layout.astro`、`src/components/Header.astro`、`src/components/Footer.astro`
- 测试路径：`npm run build`，再手动打开首页和几类子页
- 最后变更编号：待确认
- 待确认事项：无

### REQ-SHELL-002：站点级 SEO 规则
- 状态：active
- 当前规则：`Layout` 负责 canonical、robots、Open Graph、Twitter Card、Organization/WebSite JSON-LD，以及首页 hero 预加载。Open Graph 图片类型需要按实际图片扩展名输出 PNG、WebP 或 JPEG MIME。明确 `noindex` 的页面不得进入 sitemap，避免 sitemap 与 robots 信号冲突。Organization 使用固定 `https://nixiafabric.com/#organization`，name/brand 为 nixiafabric，legalName 为 Guangzhou Jiahong Fabric Co., Ltd.，alternateName 仅保留英文展示别名 Nixia Fabric，不输出中文公司名；WebSite publisher、About mainEntity、Article author/publisher 引用同一机构。保留现有 Nixia Fabric 标题后缀和视觉展示别名。
- 验收条件：页面源代码能看到完整 head 信息，产品 PNG 主图的 `og:image:type` 输出为 `image/png`，且 `thank-you`、`privacy` 和 404 页面不进入 sitemap。
- 影响模块：`site-shell`
- 代码路径：`src/layouts/Layout.astro`、`astro.config.mjs`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261204-005-public-company-name-english-only
- 待确认事项：无

### REQ-SHELL-003：导航与浮窗一致
- 状态：active
- 当前规则：桌面和移动主导航保持相同页面入口，Home 不作为独立菜单项；品牌 Logo 始终链接首页。移动导航收起时必须完全隐藏菜单内容，不得在 Header 下方残留菜单项。Footer 与桌面导航展示 REQ-SHELL-033 中确认的四个社媒入口；移动展开菜单中在询盘 CTA 前展示同一组社媒入口。浮动联系入口保留 WhatsApp / WeChat 两条主要通道，当前 WeChat ID 为 `merryou`。
- 验收条件：桌面导航不显示 Home；品牌 Logo 可回首页。桌面 CTA 左侧展示 Facebook、LinkedIn、Instagram、YouTube；移动导航展开后 CTA 上方展示同一组入口，收起状态无残留。主导航路由一致，浮窗 WeChat 展示和复制值为 `merryou`。
- 影响模块：`site-shell`
- 代码路径：`src/components/Header.astro`、`src/components/FloatingContact.astro`、`src/components/Footer.astro`
- 测试路径：手动检查首页、联系页、产品页
- 最后变更编号：CHG-20261216-003-header-social-navigation
- 待确认事项：无

### REQ-SHELL-004：首页首屏与推荐内容按当前市场重点展示
- 状态：active
- 当前规则：首页首屏使用静态面料背景、站点主题介绍和两个采购入口，按 REQ-SHELL-007 展示；Featured Foil Fabrics 展示当前六款 foil 产品，包括 Full-Print Hot-Stamping Spandex Milk-Silk Fabric；应用区以舞台服、表演服、舞蹈服等当前场景提供入口；首页经验描述统一使用 `10+ Years` 和 “more than 10 years”。首页 Full-Print 产品卡标题直接读取产品数据，描述使用已确认的 95% Polyester 5% Spandex、四面弹和 22 种现货色，不保留旧 Milk-Silk 底材定位。
- 验收条件：首页无轮播，六款推荐产品及应用入口链接和图片正常，经验描述不出现 `15+ Years`。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`
- 测试路径：`npm run build`，手动检查首页
- 最后变更编号：CHG-20261204-004-home-hero-release
- 待确认事项：无

### REQ-SHELL-011：首页与应用页 SEO 内链覆盖
- 状态：active
- 当前规则：首页热门产品区覆盖当前公开产品集合，并提供应用指南入口；应用索引页回链产品目录与博客知识中心。
- 验收条件：首页包含当前公开产品详情页入口和 `/applications/` 入口；`/applications/` 包含 `/products/` 与 `/blog/` 内链。
- 影响模块：`site-shell`、`product-catalog`、`blog-knowledge`
- 代码路径：`src/pages/index.astro`、`src/pages/applications/index.astro`
- 测试路径：`npm run build`，检查生成 HTML 内链
- 最后变更编号：CHG-20260916-002-seo-page-optimization
- 待确认事项：无

### REQ-SHELL-012：美国自然搜索聚焦当前 performance fabric 方向
- 状态：active
- 当前规则：公开 SEO 标题、描述、H1 和核心内链需要优先承接当前美国采购方向：`foil fabric supplier`、`holographic fabric wholesale`、`iridescent spandex fabric`、`dancewear fabric supplier` 和 `performance costume fabric`。`/products/` 作为当前产品总入口，必须强调 foil、holographic、iridescent、dancewear、performance costumes、samples、MOQ 和 custom support；`/applications/` 作为应用入口，必须强调 performance costume 与 dancewear fabric 应用。全息面料、舞台服面料和舞蹈服面料重点页应使用各自独立、自然且体现采购意图的 title、description、H1 与首屏介绍，并引导买家比较现有规格和申请样品。历史 glitter/leather 查询只做观察，不作为当前主推 SEO 方向。
- 验收条件：`/products/`、`/applications/` 和重点应用页的 title、description、H1 与内部链接聚焦当前采购词；上述三个重点应用页的首屏分别说明 holographic fabric wholesale、stage costume fabric sourcing、dancewear fabric wholesale/supplier 的适用方向及规格比较/索样路径；摘要需满足 REQ-SHELL-013 的长度门槛；首页和公开入口不重新主推 glitter/leather。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/products.astro`、`src/pages/applications/index.astro`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261210-002-core-application-page-search-intent
- 待确认事项：上线后需在 Google Search Console 观察美国查询、页面展示和“已发现 - 尚未编入索引”变化。

### REQ-SHELL-013：全站 SEO 构建门禁
- 状态：active
- 当前规则：`npm run build` 在 Astro 构建和产品校验后必须运行全站 SEO 校验，以最终生成的 HTML 和 sitemap 为准检查 title、meta description、重复元数据、canonical、H1、站内页面链接、sitemap 索引状态和图片 alt。任何错误必须使构建返回失败状态，禁止带错误部署。
- 验收条件：title 必须存在且不超过 60 个可见字符；meta description 必须存在且不超过 160 个可见字符；sitemap 页面不得重复 title/description，必须使用唯一匹配自身 URL 的 canonical、恰好一个 H1 和 `index, follow`；所有 indexable 页面必须进入 sitemap；站内页面链接必须指向生成路由；所有 img 必须包含 alt 属性。`privacy`、`thank-you` 和 404 等 noindex 页面不得被误要求进入 sitemap。
- 影响模块：`site-shell`、`product-catalog`、`blog-knowledge`
- 代码路径：`scripts/validate-seo.mjs`、`package.json`、`dist/**/*.html`、`dist/sitemap-*.xml`
- 测试路径：`npm run validate:seo`、`npm run build`
- 最后变更编号：CHG-20261008-002-sitewide-seo-build-gate
- 待确认事项：门禁验证静态构建产物，不替代部署后的 HTTP 状态、Core Web Vitals 或 Google Search Console 检查

### REQ-SHELL-014：应用页作为商业主题中心
- 状态：active
- 当前规则：6 个公开应用页必须围绕各自采购场景提供独立的选材标准、重点产品参数对比、样品验收清单、相关采购指南和带应用上下文的 RFQ 路径。内容不得只替换关键词形成重复模板，不得声明产品数据未确认的性能；泳装应用尤其不得默认声明抗氯、UV、盐水或湿态色牢度表现。重点产品与应用页之间保持双向主题内链。
- 采购文案分工：全息页说明 hologram spandex fabric、底布成分、伸展检查与按款确认供货。舞服页用 160 GSM 和 180 GSM 三款说明四面弹选样与批量下单前的试缝。舞台服页按观众距离比较图案，啦啦队页按裙褶和队色核样。定制页用 foil print fabric 和 metallic print fabric 说明现有样布和开发参考的区别，不承诺来料加工。
- 验收条件：每个应用页包含 4 项独立选材标准、有效产品对比表、4 项样品检查、3 篇有效 buyer guide 和询盘入口；表格在移动端可横向滚动；所有产品和博客链接通过 SEO 构建门禁；定制开发页只展示经过筛选的代表产品。
- 影响模块：`site-shell`、`product-catalog`、`blog-knowledge`
- 代码路径：`src/pages/applications/[slug].astro`、`src/data/applicationClusters.js`
- 测试路径：`npm run build`，检查 6 个生成应用页及其产品/博客内链
- 最后变更编号：CHG-20261227-021-commercial-keywords
- 待确认事项：上线后在 Google Search Console 按应用页观察非品牌查询、展示、点击与平均排名变化

### REQ-SHELL-015：应用页常见采购场景
- 状态：active
- 当前规则：6 个公开应用页分别展示与该应用匹配的常见采购场景，说明买方需求、判断路径和 RFQ 准备方式。场景基于重复出现的采购需求总���，不得描述为具名客户案例，不得加入虚构成交结果、订单数据、客户评价或产品性能结果。
- 验收条件：每个应用页包含一个独立场景、3 项决策步骤和 RFQ 提示；页面明确显示场景不是具名客户案例或性能声明；泳装场景继续要求按具体材料确认湿态与色牢度标准。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`；检查 6 个应用页场景内容和免责声明
- 最后变更编号：CHG-20261008-008-common-sourcing-scenarios
- 待确认事项：无

### REQ-SHELL-016：全站 Applications 导航入口
- 状态：active
- 当前规则：桌面主导航在 `Products` 后展示 `Applications` 并链接 `/applications/`；由于右侧已有 `Request Sample & Quote` 联系入口，桌面主导航不重复展示 `Contact`。移动导航同时保留 `Applications`、`Contact` 和询盘按钮；Footer 的 Company 分组提供 `Applications` 入口。
- 验收条件：桌面、移动端和 Footer 均可直接进入应用中心；应用索引及详情页正确显示导航 active 状态；桌面导航在现有响应式断点内不溢出。
- 影响模块：`site-shell`
- 代码路径：`src/components/Header.astro`、`src/components/Footer.astro`
- 测试路径：`npm run build`；检查桌面与移动导航和 `/applications/` active 状态
- 最后变更编号：CHG-20261008-009-applications-navigation-entry
- 待确认事项：无

### REQ-SHELL-005：首页不展示 Glitter 相关内容
- 状态：active
- 当前规则：首页及其共享站点壳文案、SEO 元数据、替代文本、能力卡片与采购流程文案不使用 `glitter` 或 `sparkle` 表述；首页应用素材引用使用中性文件名。
- 验收条件：首页源码与生成页面的可见内容不再出现 `glitter` 或 `sparkle` 相关表述，剩余 foil、iridescent 与 holographic 内容正常展示。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`、`public/shots/application-costume-foil.webp`
- 测试路径：`npm run build`，检查首页源码关键字
- 最后变更编号：CHG-20260912-015-home-remove-glitter-content
- 待确认事项：无

### REQ-SHELL-006：公开站点聚焦表演服装市场
- 状态：active
- 当前规则：公开页面以舞台服装、舞蹈服、表演服、Cosplay 与 Carnival Costume 为主；泳装应用页退出公开路由，相关入口移除，旧地址返回404。
- 验收条件：首页、应用索引及其他页面不链接泳装应用页；该页面不生成，旧地址返回404。已有泳装产品和文章不受本次变更影响。
- 影响模块：`site-shell`、`product-catalog`、`company-pages`、`blog-knowledge`
- 代码路径：`src/layouts/Layout.astro`、`src/components/HomeHero.astro`、`src/components/Footer.astro`、`src/pages/index.astro`、`src/pages/applications/**`
- 测试路径：`npm run build`；检查生成页面文本与内部链接
- 最后变更编号：CHG-20261027-003-retire-swimwear-application
- 待确认事项：无

### REQ-SHELL-007：首页静态背景与站点主题介绍
- 状态：active
- 当前规则：首页使用用户提供的蓝紫色 foil 面料主题图作为静态背景，不提供自动播放、滑动切换、箭头、分页点、隐藏幻灯片或轮播脚本。H1 为 `Foil Fabrics for Stage & Dancewear`，介绍面向服装制造商的现货选款和来样定制；保留 Explore Foil Fabrics 目录入口及 Request Sample & Quote 询盘弹窗入口。当前专用背景为从 1672×941 用户提供主图居中裁切并压缩的 `public/images/home/foil-fabric-background.webp`（1440×720，quality 92），原始 PNG 归档在站点目录之外的 `../products-data/original-images/images/home/home.png`；构建时生成 480/768/1080/1440px、quality 72 的 WebP；首页通过 Layout 的 head 插槽预加载，与实际 img 的 srcset/sizes 一致；其他页面不预加载首页背景。背景必须清楚展示面料颜色、褶皱和反光；桌面遮罩集中于左侧文字区，右侧逐渐完全透明；移动端仅文字区适度压暗，上下边缘提亮，不使用整图高不透明度深色覆盖。首屏内容不依赖 JavaScript。首屏眉题使用 nixiafabric · FACTORY DIRECT，介绍明确自有工厂生产；两个按钮以 home_hero 标识纳入既有 cta_click，分别记录位置 1/2。
- 验收条件：首页仅有一个 H1 和一张首屏图片；不请求旧 slide 图片和轮播脚本；375px、390px、768px、1440px 下介绍及按钮完整可见，无水平溢出；目录链接和询盘弹窗正常；预加载只请求当前选中的一张背景图。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；本地浏览器检查显示、请求与 CTA
- 最后变更编号：CHG-20261213-002-home-hero-image-refresh
- 待确认事项：无

### REQ-SHELL-008：全站统一加载 Google Analytics
- 状态：active
- 当前规则：所有通过 `src/layouts/Layout.astro` 渲染的页面，在 `<head>` 开标签后统一配置 Google tag，Measurement ID 为 `G-VDYGZBSQ62`；不得在单独页面重复添加同一 Google tag。若访问者浏览器存在 `nixia_ga_optout=true` Cookie，则不请求 `googletagmanager.com`，也不发送 GA4 配置事件。
- 验收条件：每个公开页面源码包含一次 `googletagmanager.com/gtag/js?id=G-VDYGZBSQ62` 和一次 `gtag("config", "G-VDYGZBSQ62")` 配置；页面之间不重复注入；设置 `nixia_ga_optout=true` Cookie 后，页面运行时跳过 GA4 加载。
- 影响模块：`site-shell`
- 代码路径：`src/layouts/Layout.astro`
- 测试路径：`npm run build`，检查生成页面源码
- 最后变更编号：CHG-20260913-001-ga-cookie-optout
- 待确认事项：无

### REQ-SHELL-009：首页制造能力卡片铺满整行
- 状态：active
- 当前规则：首页 `In-House Production, Full Control` 区块的 4 个制造能力卡片在桌面端使用 4 列等宽布局，占满内容区域；平板和移动端继续按响应式断点排列。
- 验收条件：桌面端四张卡片均匀铺满整行，没有多余空列；平板和移动端布局正常。
- 影响模块：`site-shell`
- 代码路径：`src/pages/index.astro`
- 测试路径：`npm run build`，手动检查首页制造能力区块
- 最后变更编号：CHG-20260912-022-home-capability-cards-full-width
- 待确认事项：无

### REQ-SHELL-010：移动端优先加载与渲染
- 状态：active
- 当前规则：全站 Analytics 在页面底部初始化，并按 REQ-SHELL-029 延迟加载；移动端关闭导航的高成本模糊效果；首页静态首屏按 REQ-SHELL-007 展示，不包含轮播计时器或后续幻灯片图片加载；首屏以下区块允许浏览器延迟渲染；首页首屏预加载响应式 WebP，热门产品卡片使用专用小尺寸 WebP。
- 验收条件：移动端首屏不等待 Analytics；首页静态图、导航、询盘入口和滚动正常。
- 影响模块：`site-shell`
- 代码路径：`src/layouts/Layout.astro`、`src/components/Header.astro`、`src/components/HomeHero.astro`、`src/pages/index.astro`、`src/styles/global.css`、`public/_headers`
- 测试路径：`npm run build`，移动端检查首页首屏、导航和滚动
- 最后变更编号：CHG-20261204-001-static-home-hero
- 待确认事项：需用真实手机网络和 Lighthouse/Chrome DevTools 采集优化前后指标

### REQ-SHELL-031：全站行动按钮点击事件
- 状态：active
- 当前规则：Layout 统一监听可见行动按钮的点击，包括通用 CTA、产品卡片行动按钮、样品入口、浮动询盘与联系入口、表单提交按钮及感谢页行动按钮。每次有效点击发送 GA4 `cta_click`，包含稳定定位用的 `cta_id`、按钮文案、目标链接、页面路径、模块位置及该模块内序号；不替代既有 `rfq_open`、`whatsapp_click`、`product_cta_click` 或 `generate_lead` 等细分事件。静态首页 HomeHero 的两个按钮纳入统一选择器，data-cta-location 为 home_hero，点击各产生一条 cta_click，RFQ 继续使用现有弹窗打开与关闭流程。
- 询价按钮覆盖：分类卡、舞台服比较表和产品移动底栏采用已有 sample-button 入口，分别标为 fabric_collection、stage_comparison、product_mobile_bar，继续保留原有各页细分事件，点击不代表提交成功。
- 验收条件：在 Tag Assistant/GA4 DebugView 点击任一覆盖范围内的行动按钮时，可看到一条带 `cta_id`、`cta_location`、`cta_position` 的 `cta_click`；已禁用按钮不发送；同一次点击仍保留适用的细分事件。
- 影响模块：`site-shell`、`inquiry-forms`、`product-catalog`、`company-pages`
- 代码路径：`src/layouts/Layout.astro`
- 测试路径：`npm run build`；使用 Tag Assistant 点击通用 CTA、产品询盘按钮、WhatsApp 和表单提交按钮。
- 最后变更编号：CHG-20261224-003-rfq-click-coverage
- 待确认事项：发布后在 GA4 将 `cta_click` 注册为自定义事件维度时，可按 `cta_id`、`cta_location`、`cta_position`、`cta_label` 和 `cta_destination` 做探索报告。

### REQ-SHELL-017：Products 页目录首屏与产品卡片局部优化
- 状态：active
- 当前规则：仅 Products 页 Hero 压缩上下内边距，桌面端顶部为 1rem，底部保持 1.5rem；移动端（≤768px）顶部内边距为 0.75rem，底部为 1rem。首屏采用短 H1 `Wholesale Foil & Metallic Fabrics`、一条 B2B 介绍、四项采购事实及 quote/sample 双入口，不展示重复 eyebrow 与长促销段落；样品运费及定制费用说明放在产品网格后的底部 CTA，具体按 REQ-PRODUCT-053 展示；Hero 描述文字铺满容器可用宽度，不使用窄栏最大宽度限制。产品目录不显示 Showing N products 数量提示，全端移除 Grid / List 切换及其操作行占位，固定网格展示；保留筛选、排序和空结果提示，Clear filters 置于桌面筛选栏内；桌面 Hero 与目录筛选框外边框直接贴齐，catalog 顶部 padding 为 0；移动端保留原标签栏顶部间距，分类标签与首张产品卡之间仅保留标签栏底部 0.75rem 间距。保留原有深蓝渐变背景；Buyer Guide 卡片位于产品网格之后，卡片样式、文字和颜色保持不变。首页 Hero 不修改；首页前三张 Featured Foil Fabrics 卡片保留既有移动端缩略图与辅助链接规则。产品目录移动端完整显示 `95% Polyester 5% Spandex`，并在 In-Stock 标签旁显示 `✅ Free swatch card available`。
- 验收条件：访问 `/products/` 时，Hero 显示 REQ-PRODUCT-053 的采购标题、条件和双 CTA 后直接进入产品目录；滚动经过产品列表后才出现 Buyer Guide 卡片；Products 页桌面和移动端均满足该顺序；首页 Hero、其他页面和产品卡片既有样式不受影响。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/products.astro`、`src/pages/index.astro`、`src/styles/global.css`、`public/images/products/H2013120107/main/iridescent-laser-hot-stamping-stretch-ice-silk-main-1.webp`
- 测试路径：`npm run build`；桌面与 375px/768px 视口手动检查首页和 `/products/`
- 最后变更编号：CHG-20261227-021-commercial-keywords
- 待确认事项：当前源码未发现字面量 `<h2>Products</h2>`，因此仅保留可恢复的 CSS 选择器，不添加或删除该标题。

### REQ-SHELL-018：首页热销产品卡片移动端单列展示
- 状态：active
- 当前规则：仅首页 Popular Products 卡片在 `max-width: 768px` 下切换为图片在上、文字在下的单列布局；图片容器宽度为 100%，使用 `aspect-ratio: 4 / 3`、`object-fit: cover` 和居中裁切；桌面端左右分栏、图片、文字和按钮保持不变。
- 验收条件：移动端首页热销卡片图片不变形并完整填满卡片宽度，产品描述完整展示，MOQ 与 View Details 的样式和顺序保持不变，卡片间距和圆角保持原有表现。
- 影响模块：`site-shell`
- 代码路径：`src/pages/index.astro`
- 测试路径：`npm run build`；检查 375px、768px 和桌面端首页热销产品卡片
- 最后变更编号：CHG-20261011-003-home-mobile-popular-cards
- 待确认事项：无

### REQ-SHELL-019：移动端导航显示 Home
- 状态：active
- 当前规则：移动端及窄屏导航展开后显示 Home、Products、Applications、Factory、About Us、Blog 和 Contact；Home 位于 Products 之前，并链接到 `/`。
- 验收条件：在移动端展开菜单时可看到 Home 菜单项，点击后返回首页；其他导航项和桌面导航不受影响。
- 影响模块：`site-shell`
- 代码路径：`src/components/Header.astro`
- 测试路径：`npm run build`；手动检查移动端菜单展开状态
- 最后变更编号：CHG-20261011-004-mobile-nav-home
- 待确认事项：无

### REQ-SHELL-020：首页 Hero CTA 移动端自适应
- 状态：active
- 当前规则：仅首页 Hero 在移动端 `max-width: 768px` 下，CTA 按钮按内容自适应宽度并居中显示，不强制铺满整行；按钮允许长文案换行，保留不低于 44px 的触控高度。
- 验收条件：移动端 Hero CTA 不再被拉伸为整行宽度，按钮在 Hero 内容区域内完整显示且不会溢出；桌面端按静态首屏布局展示。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 首页 Hero
- 最后变更编号：CHG-20261011-005-home-mobile-hero-cta
- 待确认事项：无

### REQ-SHELL-022：移动端展开菜单控制在视口约 45%
- 状态：active
- 当前规则：移动端 `max-width: 768px` 下，展开的站点导航面板最大高度约为视口高度的 45%；菜单项和询盘按钮使用紧凑间距与响应式字号，内容超出时在面板内部滚动。
- 验收条件：手机端展开菜单后，面板约占视口 45%，Home 至 Contact 和询盘按钮仍可访问；菜单文字不溢出，桌面导航不受影响。
- 影响模块：`site-shell`
- 代码路径���`src/components/Header.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 视口的菜单展开状态
- 最后变更编号：CHG-20261011-013-mobile-nav-45vh
- 待确认事项：无

### REQ-SHELL-021：首页 Hero 特点移动端两列展示
- 状态：active
- 当前规则：首页 Hero 下方的 4 个特点在移动端使用两列等宽布局，每行展示 2 个特点；数值和说明文字使用响应式字号并保持在各自网格单元内，桌面端四列布局保持不变。
- 验收条件：移动端 375px、390px 和 768px 宽度下，四个特点按两行两列展示，文字不溢出或重叠；桌面端布局不变。
- ��响模块：`site-shell`
- 代码路径：`src/pages/index.astro`
- 测试路径：`npm run build`；手动检查首页移动端 Hero 下方特点区块
- 最后变更编号：CHG-20261011-012-home-mobile-hero-trust-grid
- 待确认事项：无

### REQ-SHELL-023：首页 Hero 与特点区移动端高度优化
- 状态：active
- 当前规则：首页 Hero 下方四个特点按移动端两列展示，使用紧凑的上下内边距、列间距、数值和说明字号；Hero 高度按 REQ-SHELL-025 随内容自适应。
- 验收条件：特点区域紧凑且文字不溢出；Hero 介绍和按钮完整显示。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 首页
- 最后变更编号：CHG-20261204-001-static-home-hero
- 待确认事项：无

### REQ-SHELL-024：首页移动端 Hero 与特点区高度比例
- 状态：superseded
- 当前规则：由 `REQ-SHELL-025` 替代。
- 验收条件：由 `REQ-SHELL-025` 替代。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 首页
- 最后变更编号：CHG-20261011-016-home-mobile-hero-trust-ratio
- 待确认事项：已被用户后续要求替代。

### REQ-SHELL-025：首页 Hero 随内容自适应高度
- 状态：active
- 当前规则：首页静态 Hero 不再固定高度或绝对定位正文。桌面正文上下内边距 4rem，移动端为 2.5rem；高度由标题、介绍和按钮自然撑开，允许文字放大或按钮换行；背景图 object-fit: cover，不拉伸。Hero 下方特点区继续保持两列和紧凑字号。
- 验收条件：375px、390px、768px 和桌面视口下内容不重叠、截断或溢出；文字放大后内容仍可访问。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；手动检查首页移动端 Hero
- 最后变更编号：CHG-20261204-001-static-home-hero
- 待确认事项：无

### REQ-SHELL-026：首页移动端 Hero 铺满屏幕宽度
- 状态：active
- 当前规则：首页 Hero 在移动端 `max-width: 768px` 下取消组件左右内边距与圆角，使用完整视口宽度展示；高度按 REQ-SHELL-025 自适应，桌面端保持 1280px 最大容器、左右 24px 内边距和 8px 圆角。
- 验收条件：手机端 Hero 左右边缘与视口对齐，不再出现两侧留白；Hero 图片正常覆盖，桌面端布局不受影响。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 首页 Hero
- 最后变更编号：CHG-20261204-001-static-home-hero
- 待确认事项：无

### REQ-SHELL-027：首页 Hero 特点说明移动端单行显示
- 状态：active
- 当前规则：首页 Hero 下方四个特点的说明文字在移动端保持单行，不设置字符宽度限制；使用响应式小字号和紧凑行高，适配两列布局。
- 验收条件：移动端 375px、390px 和 768px 下，四个特点说明不换行、不重叠、不溢出；桌面端说明文字保持原有样式。
- 影响模块：`site-shell`
- 代码路径：`src/pages/index.astro`
- 测试路径：`npm run build`；手动检查首页移动端特点区块
- 最后变更编号：CHG-20261011-019-home-mobile-hero-trust-label-nowrap
- 待确认事项：无

### REQ-SHELL-020：应用索引页 Hero 保持紧凑
- 状态：active
- 当前规则：`/applications/` 页面依赖全站头部导航，不在 Hero 内重复显示 `Home / Applications` 面包屑；Hero 使用本站主色深蓝背景，标题使用白色、eyebrow 使用金色强调色、正文使用高对比度浅色；Hero 保持原有容器宽度，桌面端使用较紧凑的上下内边距，移动端进一步压缩上下内边距、标题间距和正文行高。
- 验收条件：访问 `/applications/` 时，Hero 内不出现 `Home / Applications`; 页面头部导航仍提供 Applications 入口；桌面端和移动端 Hero 内容宽度保持不变，整体高度均较原来降低。
- 影响模块：`site-shell`
- 代码路径：`src/pages/applications/index.astro`
- 测试路径：`npm run build`；检查 `/applications/` 桌面和移动端 Hero
- 最后变更编号：CHG-20261011-016-applications-hero-primary-color
- 待确认事项：无

### REQ-SHELL-028：浮动 Q 与 WhatsApp 点击事件
- 状态：active
- 当前规则：移动端浮动 Q 按钮点击发送 GA4 自定义事件 `floating_q_click`；右下角 WhatsApp 浮动入口打开联系弹窗时发送 `floating_whatsapp_click`，点击弹窗内 WhatsApp 链接时发送 `whatsapp_click`。事件通过统一的 `window.__nixiaTrack` 发送，并记录交互位置参数。
- 验收条件：Q 按钮和 WhatsApp 浮动入口各产生对应事件；同一次点击不重复绑定；启用 GA4 调试模式时可在 DebugView 看到事件及 `interaction_location` 参数；原有弹窗和外链行为不受影响。
- 影响模块：`site-shell`、`inquiry-forms`
- 代码路径：`src/components/RFQQuoteModal.astro`、`src/components/FloatingContact.astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；GA4 DebugView 使用 `?ga_debug=1` 手动点击验证
- 最后变更编号：CHG-20261014-001-floating-contact-events
- 待确认事项：GA4 中如需用于 Google Ads 转化，还需在 GA4 管理后台将相应事件标记为 Key event，并在 Google Ads 中导入。

### REQ-SHELL-029：全站加载关键路径
- 状态：active
- 当前规则：生产构建将全部静态 HTML 引用的本地 Astro CSS 内联，消除首次访问的样式阻塞往返，包括 noindex 页面。共享导航和页脚 Logo 使用适配 2 倍像素密度的构建期 WebP，favicon 使用 48px PNG；Organization schema 保留原 Logo。首页桌面首图、应用页及文章页首图生成不超过源尺寸的响应式 WebP，预加载候选和实际图片一致。Analytics 默认在首次交互时加载（感谢页按 REQ-SHELL-030 立即加载），或在 load 事件后至少等待 10 秒再进入空闲调度，保留原有事件队列和归因。
- 验收条件：全部生产 HTML 不含本地外部 stylesheet 请求；首屏预加载匹配 srcset/sizes；图片、静态首页首屏、菜单和询盘交互正常；无交互时 Analytics 不得在 10 秒延迟前加载；构建及产品/SEO 校验通过。
- 代码路径：`scripts/inline-home-styles.mjs`、`package.json`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；构建产物检查和统计脚本调度检查
- 最后变更编号：CHG-20261023-009-site-performance-audit
- 待确认事项：部署后需在相同 Lighthouse 手机节流条件下复测 LCP；本地构建结果不能替代线上性能结果。

### REQ-SHELL-032：全站逐页性能验收
- 状态：active
- 当前规则：按用户提供的 PageSpeed 桌面报告口径，HTML 页以 Performance ≥ 93 为目标；覆盖所有生成页面，包括 privacy/thank-you 和可直接访问的错误页文档；真正返回非 2xx 状态、无法评分时明确记录失败，不伪造分数。每页保存分数、环境、时间和诊断，未成功检测的页面不得算通过。Google 在线服务不可用时可用官方 Lighthouse 桌面预设诊断，但必须区分 Google PageSpeed、本机测试线上站点与本地构建测试，禁止将本地通过描述为线上通过。404 页短内容区域立即布局，避免通用 720px 延迟渲染占位引起页脚跳动。
- 验收条件：页面清单与构建一致；低分页有优化记录；构建后逐页复测；发布后在 Google PageSpeed 补验，服务或发布未完成时明确标记待验收。
- 影响模块：site-shell、product-catalog、blog-knowledge、company-pages
- 代码路径：scripts/audit-performance.mjs、docs/agent/audits/、src/lib/responsive-image.ts、共享壳层与首屏图片组件
- 测试路径：npm run build；官方 Lighthouse 13.5.0 desktop 逐页检测；生产 PageSpeed 桌面补验
- 最后变更编号：CHG-20261023-009-site-performance-audit
- 待确认事项：原 PageSpeed 报告失效，重新检测遭遇 Google HTTP 429；优化代码发布和 Google 在线复测后才能确认线上达标。

### REQ-SHELL-030：页面 head 插槽与立即加载统计
- 状态：active
- 当前规则：Layout 提供 head 命名插槽和默认 false 的 loadAnalyticsImmediately 属性；感谢页设为 true，在共享统计脚本执行时立即配置 Google tag 并执行 ready callbacks；其他页面保留原延迟加载策略。nixia_ga_optout=true 时仍跳过加载及回调。
- 验收条件：构建通过；事件仅存在于感谢页 head，config 先于 event，opt-out 不发送事件。
- 代码路径：`src/layouts/Layout.astro`、`src/pages/thank-you.astro`
- 测试路径：`npm run build`；产物检查及脚本模拟
- 最后变更编号：CHG-20261020-001-thank-you-google-conversion

### REQ-SHELL-034：首页推荐产品图清晰度与响应式加载
- 状态：active
- 当前规则：首页 Featured Foil Fabrics 六张推荐卡片使用对应产品的完整主图作为图片源，不再直接使用固定 640×360 的 `-card.webp` 缩略图。构建时保留主图比例生成 WebP 响应式候选图，由现有卡片 CSS 的 `object-fit: cover` 完成显示裁切；候选宽度按源图尺寸限制在 480、720、1080px 内，图片质量为 82。`srcset` 与 `sizes` 必须覆盖移动端整宽、平板双列和桌面卡片宽度，让浏览器按视口宽度和 DPR 选择资源；图片仍使用 lazy loading，源图不足时不通过放大文件伪造清晰度。
- 验收条件：首页六张推荐产品图均输出与主图对应的响应式 WebP 和 `srcset`；桌面、平板、移动端卡片不再请求旧 `-card.webp` 资源；img 声明宽高与实际产物比例一致，现有卡片布局不变且图片不拉伸，主图尺寸不足时不超过源图尺寸；产品页图片与首页图片的清晰度差异不再由首页固定缩略图造成。
- 影响模块：`site-shell`、`content-data`
- 代码路径：`src/pages/index.astro`、`src/data/allProducts.js`、`public/images/products/**/main/*-main-1.webp`
- 测试路径：`npm run build`；检查 `dist/index.html` 的六组 `srcset`、旧 `-card.webp` 请求为零，并在桌面与移动视口检查卡片裁切和清晰度
- 最后变更编号：CHG-20261210-001-home-product-image-sharpness
- 待确认事项：线上 CDN 缓存刷新和正式域名下的真实网络清晰度需在部署后复核。
# REQ-SHELL-033：页脚社交入口

- 状态：active
- 当前规则：共享页脚及全站桌面 Header 右侧操作区依次展示 Facebook、LinkedIn、Instagram 和 YouTube 图标入口。移动菜单展开后在询盘 CTA 上方展示同一组入口。LinkedIn 指向 `https://www.linkedin.com/company/nixia-fabric/`，Instagram 指向用户指定的 `https://www.instagram.com/ali20260603merry/`，YouTube 使用用户指定的频道 `https://www.youtube.com/channel/UC4QJQjpX5iBIM8AilP6Dq-Q`；入口沿用圆形图标样式，新标签打开并包含 `noopener noreferrer`、可访问名称和标题。社媒行允许窄屏换行。
- 验收条件：全站 Footer、桌面 Header 和移动展开菜单均呈现四个一致的社媒入口；链接与 REQ-SHELL-033 中记录的真实主页地址一致；图标有可访问名称，SVG 对辅助技术隐藏，外链新标签安全打开。
- 代码路径：`src/components/Footer.astro`
- 测试路径：`npm run build`；解析生成 HTML 的页脚链接与属性。
- 最后变更编号：CHG-20261216-003-header-social-navigation
- 待确认事项：无；两个新增链接均由用户明确提供。


### REQ-SHELL-035：旧地址与邮箱保护入口
- 已迁移的美国买家 RFQ 模板和定制开发应用入口，两种尾斜杠写法均永久跳转到对应新页。退出的泳装及装饰应用路径保留 404。
- robots.txt 限制抓取 Cloudflare 邮箱保护入口。公开产品、文章和联系页继续允许抓取。
- 验收检查覆盖公开地图、生成的跳转配置和 robots.txt。生产边缘响应需在发布后核验。

### REQ-SHELL-036：第一周应用页搜索意图优化
- 状态：active
- 当前规则：舞台服、全息面料和舞蹈服三个应用页的公开标题、H1、首屏介绍、采购事实和主 CTA 需要分别承接 stage costume foil fabric、holographic fabric wholesale 和 wholesale dancewear fabric supplier 的采购意图。保留现有 URL、结构化数据、产品比较组件、样品路径和已确认产品事实。摘要、首屏事实与 CTA 顺序的后续调整见 REQ-SHELL-040。
- 舞台服页首段说明 wholesale foil fabric、stage costumes、samples 和底布、幅宽、GSM、弹力、表面效果及 MOQ。主按钮 `Request Stage Costume Fabric Samples` 打开样品询盘，次按钮定位到三组面料与四款规格。
- 全息页首段包含 holographic fabric supplier、表面效果、底布和 MOQ，回弹通过实物样品检查。主按钮与次按钮的当前顺序见 REQ-SHELL-040。
- 舞蹈服页首段面向 dancewear brands，说明 bodysuits 和 competition costumes 的三种面料效果及验样重点。首屏 CTA 的当前组合见 REQ-SHELL-040。
- 验收条件：三个页面均有唯一 title、description 和 H1；首屏能看到应用、材质效果、关键规格或采购条件以及样品/比较入口；CTA 文字明确对应页面用途；页面不新增未经确认的性能、库存或认证声明。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:seo`，检查生成 HTML 的 title、description、H1、首屏事实、CTA 顺序与跳转目标。
- 最后变更编号：CHG-20261224-004-core-application-ctr
- 待确认事项：上线后的 GSC 抓取、排名和 CTR 需要在新的 28 天窗口中复核。

### REQ-SHELL-040：核心应用页搜索摘要与询盘入口优化
- 状态：active
- 当前规则：舞台服、全息、舞蹈服和啦啦队服四个应用页的 meta title 与 description 以已确认采购词开头，并加入可核验的索样条件；title 计入 Layout 自动追加的 ` | Nixia Fabric` 后不超过 60 字符，description 不超过 160 字符。
- 舞台服页 meta title `Stage Costume Fabric Supplier | Free Swatches`，description 说明 wholesale foil and iridescent stretch fabric、stage costumes、foil/gradient/holographic styles、GSM、width、MOQ 和 free stock swatches。首屏事实为 `Smooth foil, gradients and scales`、`MOQ 50m stock / 200m custom`、`Free stock swatches, 1–3 days`；主按钮仍为 `Request Stage Costume Fabric Samples`，次按钮 `Compare Stage Fabrics`。
- 全息页 meta title `Holographic Fabric Wholesale | Free Swatches`，description 说明 wholesale holographic stretch fabric、laser/gradient/snakeskin/scale、GSM、width、MOQ 和 free stock swatches。首屏事实为 `Width and GSM by fabric code`、`4-way stretch options`、`Free stock swatches, 1–3 days`；主按钮 `Request Holographic Fabric Samples` 打开样品询盘，次按钮 `Compare Holographic Effects` 定位到 `#holographic-effects`。
- 舞蹈服页 meta title `Dancewear Fabric Wholesale | 4-Way Stretch`，description 说明 wholesale foil and iridescent stretch fabric、dancewear/bodysuits/competition costumes、recovery、opacity、GSM、MOQ 和 free stock swatches。首屏事实为 `4-way stretch`、`Stock and made-to-order fabrics`、`Free stock swatches, 1–3 days`；主按钮 `Request Samples & Quote` 打开询盘，次按钮 `Select 1–3 Dancewear Samples` 定位到 `#dancewear-samples`。
- 啦啦队服页 meta title `Cheerleading Fabric Wholesale | Team Colors`，description 说明 wholesale stretch foil fabric、cheerleading uniforms/performance costumes、recovery、shine、GSM、MOQ 和 team color matching。新增首屏事实 `MOQ 50m stock / 200m custom`、`Free stock swatches, 1–3 days`、`Team color matching for bulk orders`；首屏按钮沿用默认 `Request Samples & Quote` 与 `Compare Fabrics`。
- 四个页面首屏介绍均补充 `We reply within 24 hours.`；样品与回复时效沿用 sample-policy 和询盘弹窗已确认口径，不新增性能、库存或认证声明。
- 验收条件：四个页面均有唯一 title、description 和 H1；title 计入品牌后缀不超过 60 字符，description 不超过 160 字符；首屏事实、按钮顺序与跳转目标与本节一致；`npm run build` 通过全站 SEO 门禁。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:seo`，检查生成 HTML 的 title、description、H1、首屏事实与 CTA 顺序。
- 最后变更编号：CHG-20261224-004-core-application-ctr
- 待确认事项：上线后需在新的 GSC 28 天窗口中复核展示、点击与 CTR；本次未改动 H1、产品数据和表单提交逻辑。

### REQ-SHELL-041：首页首屏采购事实
- 状态：active
- 当前规则：首页 Hero 在介绍段落与按钮之间展示三项采购事实：`Free stock swatches`、`MOQ 50m stock / 200m custom`、`Reply within 24 hours`。桌面左对齐，移动端居中换行；不改变 H1、介绍、两个按钮及 `home_hero` 追踪标识。事实口径沿用 sample-policy（标准现货布样免费，买家承担国际运费）、REQ-PRODUCT-063 和 24 小时回复说明。
- 验收条件：`/` 首屏包含以上三项事实，桌面与移动端完整显示且无水平溢出；不新增未确认的性能、库存或认证声明。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；检查生成首页 HTML 与 375/390/768/1440 视口显示。
- 最后变更编号：CHG-20261224-005-mobile-inquiry-bar
- 待确认事项：上线后观察首页 CTA 点击与询盘变化。

### REQ-SHELL-042：站内入链与采购指南覆盖
- 状态：active
- 当前规则：产品目录采购路径在样品政策后依次增加舞台服、啦啦队制服、定制烫金开发入口。
- 验收条件：/products/ 正文中 sourcingLinks 指向五个不同应用页和 /sample-policy/，另有两个独立集合入口。八个路径均对应有效生成路由。
- 代码路径：`src/pages/products.astro`
- 测试路径：`npm run build` 后运行 `node scripts/check-internal-links.mjs`。
- 最后变更编号：CHG-20261227-003-products-sourcing-links
