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
- 当前规则：`Layout` 负责 canonical、robots、Open Graph、Twitter Card、Organization/WebSite JSON-LD 及首页 hero 预加载。OG 图片按扩展名输出实际 MIME。noindex 页面不得进入 sitemap。机构标识固定为 `https://nixiafabric.com/#organization`，name 与 brand.name 为 Nixia Fabric，legalName 为 Guangzhou Jiahong Fabric Co., Ltd.，alternateName 为 [“nixiafabric”]。foundingDate 为字符串 2013，sameAs 与 SocialLinks 共用五个社交主页。销售联系点为 info@nixiafabric.com、+86-136-1689-9303，服务全球，语言为英语和中文。WebSite publisher、About mainEntity、Article author/publisher 使用同一名称和标识。保留品牌标题后缀。
- 验收条件：页面源代码能看到完整 head 信息，产品 PNG 主图的 `og:image:type` 输出为 `image/png`，且 `thank-you`、`privacy` 和 404 页面不进入 sitemap。
- 影响模块：`site-shell`
- 代码路径：`src/layouts/Layout.astro`、`src/components/SocialLinks.astro`、`src/pages/factory.astro`、`src/pages/blog/[slug].astro`、`astro.config.mjs`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261226-pinterest-social
- 待确认事项：无

### REQ-SHELL-003：导航与浮窗一致
- 状态：active
- 当前规则：桌面和移动主导航保持相同页面入口，Home 不作为独立菜单项；品牌 Logo 始终链接首页。移动导航收起时必须完全隐藏菜单内容，不得在 Header 下方残留菜单项。Footer 与桌面导航展示 REQ-SHELL-033 中确认的五个社媒入口；移动展开菜单中在询盘 CTA 前展示同一组社媒入口。浮动联系入口保留 WhatsApp / WeChat 两条主要通道，当前 WeChat ID 为 `merryou`。
- 有已选样品时，页头显示 My samples 和件数，可打开清单。
- 验收条件：桌面导航不显示 Home；品牌 Logo 可回首页。桌面 CTA 左侧展示 Facebook、Pinterest、LinkedIn、Instagram、YouTube；移动导航展开后 CTA 上方展示同一组入口，收起状态无残留。主导航路由一致，浮窗 WeChat 展示和复制值为 `merryou`。
- 影响模块：`site-shell`
- 代码路径：`src/components/Header.astro`、`src/components/FloatingContact.astro`、`src/components/Footer.astro`
- 测试路径：手动检查首页、联系页、产品页
- 最后变更编号：CHG-20261231-004-shared-samples
- 待确认事项：无

### REQ-SHELL-004：首页首屏与推荐内容按当前市场重点展示
- 状态：active
- 当前规则：首页首屏使用静态面料背景、站点主题介绍和两个采购入口，按 REQ-SHELL-007 展示；Featured Foil Fabrics 依次展示 H2013120107、H2015030116、H2013060101 和 H2015030118；应用区优先展示舞台服、时装和全息主题；首页经验描述统一使用 `10+ Years` 和 “more than 10 years”。首页 Full-Print Metallic 简介突出 22 种现货色。
- 验收条件：首页无轮播，四款推荐产品及应用入口链接和图片正常，经验描述不出现 `15+ Years`。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`
- 测试路径：`npm run build`，手动检查首页
- 最后变更编号：CHG-20270102-005-fashion-stage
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
- 当前规则：`npm run build` 在 Astro 构建和产品校验后必须运行全站 SEO 校验，以最终生成的 HTML 和 sitemap 为准检查 title、meta description、重复元数据、canonical、H1、站内页面链接、sitemap 索引状态和图片 alt。随后运行 `npm run validate:schema` 解析全部 HTML 的 JSON-LD，核对产品、应用、集合、机构及 llms.txt。最后按 REQ-SHELL-044 运行 npm run validate:ai。任何错误必须使构建返回失败状态，禁止带错误部署。
- 验收条件：title 必须存在且不超过 60 个可见字符；meta description 必须存在且不超过 160 个可见字符；sitemap 页面不得重复 title/description，必须使用唯一匹配自身 URL 的 canonical、恰好一个 H1 和 `index, follow`；所有 indexable 页面必须进入 sitemap；站内页面链接必须指向生成路由；所有 img 必须包含 alt 属性。`privacy`、`thank-you` 和 404 等 noindex 页面不得被误要求进入 sitemap。
- 结构化数据验收：所有公开产品页（当前 65 款）各含一个 Product，SKU 非空且匹配产品目录。5 个应用页及 3 个集合页各有一个 FAQPage。首页 Organization 须包含 LinkedIn、YouTube、Facebook、Instagram 四个指定主页，允许另有 Pinterest，并提供含电话和邮箱的 ContactPoint。llms.txt 产品列包含全部公开型号。
- 影响模块：`site-shell`、`product-catalog`、`blog-knowledge`
- 代码路径：`scripts/validate-seo.mjs`、`scripts/validate-schema.mjs`、`scripts/validate-ai-readiness.mjs`、`package.json`、`dist/**/*.html`、`dist/sitemap-*.xml`
- 测试路径：`npm run validate:seo`、`npm run validate:schema`、`npm run validate:ai`、`npm run build`，构建副本缺失字段时应非零退出
- 最后变更编号：CHG-20270102-005-fashion-stage
- 待确认事项：门禁验证静态构建产物，不替代部署后的 HTTP 状态、Core Web Vitals 或 Google Search Console 检查

### REQ-SHELL-014：应用页作为商业主题中心
- 状态：active
- 当前规则：4 个公开应用页必须围绕各自采购场景提供独立的选材标准、重点产品参数对比、样品验收清单、相关采购指南和带应用上下文的 RFQ 路径。内容不得只替换关键词形成重复模板，不得声明产品数据未确认的性能；泳装应用尤其不得默认声明抗氯、UV、盐水或湿态色牢度表现。重点产品与应用页之间保持双向主题内链。
- 采购文案分工：全息页说明 hologram spandex fabric、底布成分、伸展检查与按款确认供货。舞服页用 160 GSM 和 180 GSM 三款说明四面弹选样与批量下单前的试缝。舞台服页按观众距离比较图案，啦啦队页按裙褶和队色核样。定制页用 foil print fabric 和 metallic print fabric 说明现有样布和开发参考的区别，不承诺来料加工。
- 验收条件：每个应用页包含 4 项独立选材标准、有效产品对比表、4 项样品检查、3 篇有效 buyer guide 和询盘入口；表格在移动端可滚动或逐款展开；所有产品和博客链接通过 SEO 构建门禁；各页至少两个样品入口与一个报价入口。全息、啦啦队、舞台服按 productSlugs 生成选样表，列出 SKU、效果、基布、幅宽、GSM、弹力、MOQ 及供货状态，支持单款和 1–3 款选样。舞蹈服沿用三款比较。定制开发页保留代表款，首屏 Discuss Your Custom Fabric 使用 custom-development 并链接样品政策。应用选样入口以页面 slug 加 _sample_selection 标记。
- 影响模块：`site-shell`、`product-catalog`、`blog-knowledge`
- 代码路径：`src/pages/applications/[slug].astro`、`src/data/applicationClusters.js`、`src/components/ApplicationSampleSelector.astro`、`src/components/SampleRequest.astro`
- 测试路径：`npm run build`，检查 4 个生成应用页及其产品/博客内链
- 最后变更编号：CHG-20261227-021-commercial-keywords
- 待确认事项：上线后在 Google Search Console 按应用页观察非品牌查询、展示、点击与平均排名变化

### REQ-SHELL-015：应用页常见采购场景
- 状态：active
- 当前规则：4 个公开应用页（原 6 页范围 superseded，泳装页未公开）分别展示与该应用匹配的常见采购场景，说明买方需求、判断路径和 RFQ 准备方式。场景基于重复出现的采购需求总结，不得描述为具名客户案例，不得加入虚构成交结果、订单数据、客户评价或产品性能结果。
- 验收条件：每个应用页包含一个独立场景、3 项决策步骤和 RFQ 提示；页面明确显示场景不是具名客户案例或性能声明；泳装场景继续要求按具体材料确认湿态与色牢度标准。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`；检查 5 个应用页场景内容和免责声明
- 最后变更编号：CHG-20270102-005-fashion-stage
- 待确认事项：无

### REQ-SHELL-016：全站 Applications 导航入口
- 状态：active
- 当前规则：桌面主导航在 `Products` 后展示 `Applications` 并链接 `/applications/`；由于右侧已有 `Request Samples & a Quote` 联系入口，桌面主导航不重复展示 `Contact`。移动导航同时保留 `Applications`、`Contact` 和询盘按钮；Footer 的独立 Applications 栏提供应用中心及四个子页入口。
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
- 当前规则：首页使用用户提供的蓝紫色 foil 面料主题图作为静态背景，不提供自动播放、滑动切换、箭头、分页点、隐藏幻灯片或轮播脚本。H1 为 `Foil Fabrics for Fashion & Stage`，介绍工厂直供的金属、全息与幻彩烫金面料；保留 Explore Fabrics 目录入口及 Request Samples & Quote 询盘弹窗入口。当前专用背景为从 1672×941 用户提供主图居中裁切并压缩的 `public/images/home/foil-fabric-background.webp`（1440×720，重编码后 149,538 字节），原始 PNG 归档在站点目录之外的 `../products-data/original-images/images/home/home.png`；构建时生成 480/768/1080/1440px 的 AVIF 与 WebP；首页通过 Layout 的 head 插槽预加载，与实际 img 的 srcset/sizes 一致；其他页面不预加载首页背景。背景必须清楚展示面料颜色、褶皱和反光；桌面遮罩集中于左侧文字区，右侧逐渐完全透明；移动端仅文字区适度压暗，上下边缘提亮，不使用整图高不透明度深色覆盖。首屏内容不依赖 JavaScript。首屏眉题使用 Nixia Fabric · Factory direct since 2013，介绍明确自有工厂生产；两个按钮按 REQ-SHELL-031 分别记录为 `home_hero_primary` 和 `home_hero_rfq`。
- 首页静态面料背景全宽铺开，唯一 H1 和推荐区左对齐。按钮前展示现货 50 米、定制 200 米起订、免费标准布样及 24 小时回复。下方四个单行图标入口直达推荐款、现货、定制及应用。移动端宽度不超过 640px 且主操作在可视区时隐藏未展开、未聚焦的浮钮。
- 验收条件：首页仅有一个 H1 和一张首屏图片；不请求旧 slide 图片和轮播脚本；375px、390px、768px、1440px 下介绍及按钮完整可见，无水平溢出；目录链接和询盘弹窗正常；预加载只请求当前选中的一张背景图。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`、`src/pages/index.astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；本地浏览器检查显示、请求与 CTA
- 最后变更编号：CHG-20270102-005-fashion-stage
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
- 当前规则：Layout 统一监听可见行动按钮的点击，包括通用 CTA、产品卡片行动按钮、样品入口、浮动询盘与联系入口、表单提交按钮及感谢页行动按钮。每次有效点击发送 GA4 `cta_click`，包含稳定定位用的 `cta_id`、按钮文案、目标链接、页面路径、模块位置及该模块内序号；不替代既有 `rfq_open`、`whatsapp_click`、`product_cta_click` 或 `generate_lead` 等细分事件。主要按钮在最终链接或按钮上显式设置 `data-cta-location`。点击和序号计算共用选择器，保留旧类名兼容。
- 询价按钮覆盖：首页目录和询盘分别为 `home_hero_primary` 和 `home_hero_rfq`。产品列表卡片为 `products_card_{slug}`，产品主按钮为 `product_primary`。应用首屏和选样表分别为 `{slug}_hero` 和 `{slug}_sample_selection`。集合卡片为 `collection_card_{slug}`。博客侧栏与页尾、移动栏、页头页脚和悬浮入口各自标记。位置只使用模板常量或公开目录数据。
- 验收条件：在 Tag Assistant/GA4 DebugView 点击任一覆盖范围内的行动按钮时，可看到一条带 `cta_id`、`cta_location`、`cta_position` 的 `cta_click`；已禁用按钮不发送；实际打开共享询盘弹窗时仅发送一条同位置的 `rfq_open`。普通跳转和 WhatsApp 点击不记录弹窗打开。保留适用的细分事件。
- 影响模块：`site-shell`、`inquiry-forms`、`product-catalog`、`company-pages`
- 代码路径：`src/layouts/Layout.astro`、`src/components/{CTAButton,RFQQuoteModal,ProductDetail,HomeHero,Header,Footer,FloatingContact,MobileInquiryBar}.astro` 和各页面模板
- 测试路径：`npm run build`；使用 Tag Assistant 点击通用 CTA、产品询盘按钮、WhatsApp 和表单提交按钮。
- 最后变更编号：CHG-20261226-006-cta-locations
- 待确认事项：发布后核对 GA4 接收与 `cta_location` 维度。跨版本比较 `rfq_open` 时须考虑新版本覆盖所有使用弹窗的页面。

### REQ-SHELL-037：伪匿名实时流量监控面板
- 状态：active
- 当前规则：全站在尊重 `nixia_ga_optout=true` 的前提下记录 `page_view`、`product_intent`、`quote_click`、`contact_click`、表单展示和开始填写；事件默认进入浏览器本地缓冲，并在配置 `PUBLIC_MONITOR_ENDPOINT` 时发送到 Worker。`/monitor/` 使用独立无导航壳的 noindex 页面，每 10 秒刷新当天浏览器标签页会话、产品意向、询盘点击、页面、来源和最近事件流；共享汇总需要 `MONITOR_ACCESS_TOKEN`，接口不可用时自动回落到本地事件。
- 内部访问：主站面板的排除勾选保存在 localStorage 并同步为同主机 Secure Cookie，兼容旧勾选。任一标记有效时公开页不写本地事件、不上报、不附询盘监控上下文。面板用同域请求回执区分浏览器排除与服务端确认，按北京时间显示到秒，用本地事件 ID 标识能匹配的本浏览器记录。取消后恢复采集，独立 GA 退出设置优先。
- 验收条件：公开页面产生伪匿名事件，监控页可在同一浏览器即时看到；配置 Worker 后以访问密钥解锁共享事件流；页面不显示原始 IP，且 `/monitor/` 不进入搜索索引。
- 影响模块：`site-shell`、`cloudflare-worker`
- 代码路径：`src/layouts/Layout.astro`、`src/pages/monitor.astro`、`rfq-worker/src/index.ts`
- 测试路径：`npm run build`；打开首页/产品页与 `/monitor/` 检查事件和 10 秒刷新
- 最后变更编号：CHG-20261230-001-monitor-browser-exclusion
- 待确认事项：共享统计已受 Worker 访问密钥保护。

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
- 当前规则：移动端及窄屏导航展开后显示 Home、Products、Applications、About Us、Blog 和 Contact；桌面和移动端 About Us 均指向 /factory/，页脚保留工厂视频与义乌展厅入口。Home 位于 Products 之前，并链接到 `/`。
- 验收条件：在移动端展开菜单时可看到 Home 菜单项，点击后返回首页；其他导航项和桌面导航不受影响。
- 影响模块：`site-shell`
- 代码路径：`src/components/Header.astro`
- 测试路径：`npm run build`；手动检查移动端菜单展开状态
- 最后变更编号：CHG-20261011-004-mobile-nav-home
- 待确认事项：无

### REQ-SHELL-020：首页 Hero CTA 移动端自适应
- 状态：active
- 当前规则：首页两项主操作在手机上并排，文字可换行，触控高度至少 44px。
- 验收条件：两个入口均可点击且无水平溢出。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 首页 Hero
- 最后变更编号：CHG-20270101-021-home-wide-hero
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

### REQ-SHELL-021：首页 Hero 下方特点区的宽度和字号
- 状态：active
- 当前规则：首页下方快捷导航白底、金色线性图标、细分隔线，不带副标题。宽屏四列，768px 及以下两列。
- 验收条件：四个入口使用原链接和追踪标记。
- 影响模块：`site-shell`
- 代码路径：`src/pages/index.astro`
- 测试路径：`npm run build`；手动检查首页移动端 Hero 下方特点区块
- 最后变更编号：CHG-20270101-021-home-wide-hero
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
- 当前规则：静态 Hero 由标题、简介、采购条件和操作按钮自然撑开，桌面按视口高度适度调整上下内边距，背景使用 object-fit: cover。
- 验收条件：375px、390px、768px 和桌面视口下内容不重叠、截断或溢出；文字放大后内容仍可访问。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；手动检查首页移动端 Hero
- 最后变更编号：CHG-20270101-021-home-wide-hero
- 待确认事项：无

### REQ-SHELL-026：首页移动端 Hero 铺满屏幕宽度
- 状态：active
- 当前规则：首页背景在全部视口下占满可用宽度，无圆角。正文使用站点共用容器。
- 验收条件：首图与视口边缘对齐，正文与推荐区左边缘对齐。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；手动检查 375px、390px 和 768px 首页 Hero
- 最后变更编号：CHG-20270101-021-home-wide-hero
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

### REQ-SHELL-020：应用索引按服装用途选面料
- 状态：active
- 当前规则：`/applications/` 保持全站导航和容器，不重复显示面包屑。首屏采用深蓝渐变、舞台服装图、白色标题及金色强调，提供场景定位和索样。场景卡片按桌面、平板、手机分别显示三、二、一列。场景图按 16:9 原始横幅显示，文字在下方。有效图宽至少为最大显示宽度的两倍，避免低分辨率裁切放大、二次有损压缩及悬停放大。
- 验收条件：舞台、舞蹈、啦啦队进入指南，体操进入 H2013120102，节庆进入 H2013120106，时装进入 /applications/fashion-fabrics/。展示四款推荐面料、定制模块和底部询盘，保留批发、定制指南及产品和博客入口。
- 影响模块：site-shell
- 代码路径：src/pages/applications/index.astro、public/images/applications/
- 测试路径：npm run build，检查响应式布局和索样弹窗
- 最后变更编号：CHG-20270102-005-fashion-stage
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
- 当前规则：首页 Featured Foil Fabrics 四张推荐卡片使用对应产品的完整主图作为图片源，不再直接使用固定 640×360 的 `-card.webp` 缩略图。构建时保留主图比例生成 WebP 响应式候选图，由现有卡片 CSS 的 `object-fit: cover` 完成显示裁切；候选宽度按源图尺寸限制在 320、480、720、1080px 内，图片质量为 82。`srcset` 与 `sizes` 必须覆盖移动端和平板双列、桌面四列宽度，让浏览器按视口宽度和 DPR 选择资源；图片仍使用 lazy loading，源图不足时不通过放大文件伪造清晰度。
- 验收条件：首页四张推荐产品图均输出与主图对应的响应式 WebP 和 `srcset`；桌面、平板、移动端卡片不再请求旧 `-card.webp` 资源；img 声明宽高与实际产物比例一致，图片不拉伸（旧布局约束 superseded，见 REQ-SHELL-051），主图尺寸不足时不超过源图尺寸；产品页图片与首页图片的清晰度差异不再由首页固定缩略图造成。
- 影响模块：`site-shell`、`content-data`
- 代码路径：`src/pages/index.astro`、`src/data/allProducts.js`、`public/images/products/**/main/*-main-1.webp`
- 测试路径：`npm run build`；检查 `dist/index.html` 的四组 `srcset`、旧 `-card.webp` 请求为零，并在桌面与移动视口检查卡片裁切和清晰度
- 最后变更编号：CHG-20270101-020-home-four-finishes
- 待确认事项：线上 CDN 缓存刷新和正式域名下的真实网络清晰度需在部署后复核。
# REQ-SHELL-033：全站社交入口

- 状态：active
- 当前规则：共享页脚及全站桌面 Header 右侧操作区依次展示 Facebook、Pinterest、LinkedIn、Instagram 和 YouTube 图标入口。移动菜单展开后在询盘 CTA 上方展示同一组入口。Pinterest 指向 `https://www.pinterest.com/nixiafabric/`，LinkedIn 指向 `https://www.linkedin.com/company/nixia-fabric/`，Instagram 指向用户指定的 `https://www.instagram.com/ali20260603merry/`，YouTube 使用用户指定的频道 `https://www.youtube.com/channel/UC4QJQjpX5iBIM8AilP6Dq-Q`；入口沿用圆形图标样式，新标签打开并包含 `noopener noreferrer`、可访问名称和标题。社媒行允许窄屏换行。
- 验收条件：全站 Footer、桌面 Header 和移动展开菜单均呈现五个一致的社媒入口；链接与 REQ-SHELL-033 中记录的真实主页地址一致；图标有可访问名称，SVG 对辅助技术隐藏，外链新标签安全打开。
- 代码路径：`src/components/SocialLinks.astro`、`src/components/Header.astro`、`src/components/Footer.astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；检查桌面和手机导航、页脚链接属性及 Organization.sameAs。
- 最后变更编号：CHG-20261226-pinterest-social
- 待确认事项：无


### REQ-SHELL-035：旧地址与邮箱保护入口
- 已迁移的美国买家 RFQ 模板和定制开发应用入口，两种尾斜杠写法均永久跳转到对应新页。退出的泳装及装饰应用路径保留 404。
- robots.txt 限制抓取 Cloudflare 邮箱保护入口。公开产品、文章和联系页继续允许抓取。
- 验收检查覆盖公开地图、生成的跳转配置和 robots.txt。生产边缘响应需在发布后核验。

### REQ-SHELL-036：应用详情页首屏和采购入口
- 状态：active
- 当前规则：舞台服、全息、舞蹈服、啦啦队服四页的唯一 H1 保留各自采购主题。首屏分别突出灯光下的烫金、全息表面变化、四面弹与回弹遮蔽性、队服配色。保留原 URL、比较与选样路径。舞台服、全息、舞蹈服的核心短语在 H2 与 FAQ 问句中合计最多一次，正文最多两次。FAQPage 与可见问答共用数据。
- 桌面图文等宽，移动端先展示采购信息与操作，再展示主图。现货 50 m、定制 200 m、标准小样免费及 24 小时内回复各展示一次。采购摘要放在页内导航后、首个 H2 前。详细供货与费用说明保留在订单条款。
- 验收条件：首屏可见索样及比较或选样按钮，保留询盘意图和追踪标记。移动端无按钮文字溢出。保留舞台服批发、全息术语区别和舞蹈服采购 FAQ，不新增性能、库存或认证声明。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:seo`，检查生成 HTML 的 title、description、H1、首屏事实、CTA 顺序与跳转目标。
- 最后变更编号：CHG-20270101-019-application-heroes
- 待确认事项：上线满两周后按 REQ-SHELL-040 对比 GSC 数据。

### REQ-SHELL-040：核心应用页搜索摘要与询盘入口优化
- 状态：active
- 当前规则：舞台服、时装、全息、舞蹈服和啦啦队服五个应用页的 meta title 与 description 采用已确认采购词，并加入可核验的索样条件；title 计入 Layout 自动追加的 ` | Nixia Fabric` 后不超过 60 字符，description 不超过 160 字符。
- 舞台服页 meta title `Stage Costume Foil Fabric | Free Swatches`，摘要说明演唱会灯光、近景、金属光、渐变和镜面方块，以及免费现货样布准备期。主按钮 Request Samples，次按钮 Compare Stage Fabrics。
- 全息页 meta title `Holographic Fabric Wholesale | 4 Effects`，摘要列出 laser、gradient、snakeskin、scale、四面弹选项、MOQ 和免费现货布样准备期。主按钮 Request Holographic Fabric Samples，次按钮 Compare Holographic Effects。
- 舞蹈服页 meta title `Dancewear Fabric Wholesale | 4-Way Stretch`，摘要覆盖 recovery、opacity、GSM、MOQ 和 free stock swatches。主按钮 Request Samples & Quote，次按钮 Select 1–3 Dancewear Samples。
- 啦啦队服页 meta title `Cheerleading Fabric Wholesale | Team Colors`，description 说明 wholesale stretch foil fabric、cheerleading uniforms/performance costumes、recovery、shine、GSM、MOQ 和 team color matching。新增首屏事实 `MOQ 50m stock / 200m custom`、`Free stock swatches, 1–3 days`、`Team color matching for bulk orders`；首屏按钮沿用默认 `Request Samples & Quote` 与 `Compare Fabrics`。
- 四个页面首屏介绍均补充 `We reply within 24 hours.`；样品与回复时效沿用 sample-policy 和询盘弹窗已确认口径，不新增性能、库存或认证声明。
- 验收条件：四个页面均有唯一 title、description 和 H1，三张测试页 metaTitle 最多 45 字符。title 计入品牌后缀不超过 60 字符，description 不超过 160 字符；首屏事实、按钮顺序与跳转目标与本节一致；`npm run build` 通过全站 SEO 门禁。
- 影响模块：`site-shell`、`product-catalog`
- 代码路径：`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:seo`，检查生成 HTML 的 title、description、H1、首屏事实与 CTA 顺序。
- 最后变更编号：CHG-20270102-005-fashion-stage
- 待确认事项：新旧摘要见本次变更记录。上线后满两周按 URL 对比 GSC 点击、展示、CTR 和排名。

### REQ-SHELL-038：监控页面仅管理员可打开且不收录
- 状态：active
- 当前规则：Pages Functions 在服务器端验证 `/monitor`、其子路径、大小写/编码别名；用户名 `admin`，密码来自 Pages Secret `MONITOR_PAGE_PASSWORD`。错误密码、未配置 Secret 均返回 401 和登录挑战，绝不返回监控 HTML。通过验证的响应也使用 no-store 与 X-Robots-Tag noindex,nofollow,noarchive。保留统计接口独立访问密钥；机器人抓取规则禁止 monitor，sitemap 排除 monitor，不向 Google 提交该页。
- 验收条件：正式域名、www、pages.dev 和新部署别名未授权均不能获得面板；正常公开页面可访问；授权可获得面板。
- 代码路径：`functions/_middleware.js`、`public/_routes.json`、`public/_headers`、`public/robots.txt`、`astro.config.mjs`
- 测试路径：`node scripts/test-monitor-access.mjs`；构建与部署后 HTTP 401/200 验证
- 最后变更编号：CHG-monitor-private-access
- 边界：这是管理员密码保护，不是 Cloudflare Access 邮箱验证；当前 OAuth 不具备 Access 管理权限。

### REQ-SHELL-039：询盘趋势和搜索归因
- 状态：active
- 当前规则：私有面板按 UTC+8 显示今天、7/28/90 天的每日会话、表单阶段、受理、邮件服务接收/失败/超时，按渠道、来源、首次落地页、目录型号和表单统计。分子为受理会话，分母为相关会话，跨日重新去重。多选每款计入一次。基于来源识别搜索、AI 引荐与广告标记。单独展示注明日期的 GSC 审计快照，可导入日期 CSV，汇总只留本机。
- 验收条件：首日标不完整；缺失天不补零，上期未完整不对比。离线隐藏共享趋势。监控页不加载 GA，不提交 Google，保留 REQ-SHELL-038。
- 影响模块：site-shell
- 代码路径：src/pages/monitor.astro、src/layouts/Layout.astro
- 测试路径：node scripts/test-monitor.mjs、node scripts/test-monitor-conversions.mjs、npm run build、离线浏览器
- 最后变更编号：CHG-20261223-monitor-insights
- 待确认事项：实际邮箱送达与 GSC 自动同步不在此验收范围。

### REQ-SHELL-041：首页首屏采购事实
- 状态：active
- 当前规则：按钮前展示 50 m Stock MOQ、200 m Custom MOQ、Free Standard swatches、24 h Response time。600px 及以下两列，较宽屏幕一行。买家承担国际运费。
- 验收条件：四项采购条件不重叠不溢出，保留两个 CTA 追踪标识。
- 影响模块：`site-shell`
- 代码路径：`src/components/HomeHero.astro`
- 测试路径：`npm run build`；检查生成首页 HTML 与 375/390/768/1440 视口显示。
- 最后变更编号：CHG-20270101-021-home-wide-hero
- 待确认事项：上线后观察首页 CTA 点击与询盘变化。

### REQ-SHELL-042：站内入链与采购指南覆盖
- 状态：active
- 当前规则：除首页外，每个 sitemap 地址至少有两个不同的 sitemap 来源页面。仅统计站内锚点链接，排除自链，同一来源的重复链接、参数和片段只计一次。产品目录采购路径在样品政策后依次增加舞台服、啦啦队制服、定制烫金开发入口。
- 验收条件：每款产品有至少两个应用或定制服务入口与一个集合页。每个集合页链接至少两个应用页，所链接的应用页均须回链。金属氨纶链接舞蹈服、啦啦队和舞台服，幻彩弹力还链接全息。五个应用页全部链接金属氨纶及幻彩弹力两个集合。定制开发页同时链接两个集合与全息应用页。商业页之间最多三次点击可达。啦啦队贴花衬底文章有来自应用页及条纹定位文章的正文入口。/products/ 正文中 sourcingLinks 指向五个应用页、定制页和 /sample-policy/，另有三个独立集合入口。九个路径均对应有效生成路由。
- 代码路径：`src/pages/products.astro`、`src/data/applicationClusters.js`、`src/data/fabricCollections.js`、`src/components/ProductDetail.astro`、`src/pages/collections/[slug].astro`、`scripts/check-internal-links.mjs`、`src/pages/applications/[slug].astro`、`src/content/blog/03-cheer-uniform-stripe-placement.md`
- 测试路径：`npm run build` 后运行 `node scripts/check-internal-links.mjs`。
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-SHELL-043：公开面料与采购信息文本索引
- 状态：active
- 当前规则：构建时生成 UTF-8 纯文本 /llms.txt。应用路由和索引共用 applicationTitles。产品与集合从正式目录读取，采购指南使用已发布文章。列出品牌简介、关键页面、全部在售产品八列信息、起订量、样品、运费、回复时效和批量生产交期。
- 验收条件：含 Since 2013、五个应用、独立定制页、三个集合、样品测试清单和三至五篇采购指南。每款产品一行，全部 URL 为本站有效目标地址。缓存为 public, max-age=86400。
- 代码路径：`src/pages/llms.txt.ts`、`src/data/applicationClusters.js`、`src/pages/applications/[slug].astro`、`public/_headers`
- 测试路径：`npm run build` 后由 validate:ai 核对全部在售 SKU 和必需地址，逐行对照产品数据。
- 最后变更编号：CHG-20261227-020-ai-sample-test-checklist

### REQ-SHELL-044：构建期 AI 可读性与事实一致性校验
- 状态：active
- 当前规则：npm run build 在 validate:schema 后执行 validate:ai。解析 dist 静态 HTML、JSON-LD、llms.txt，与公开产品目录、应用及集合数据核对。输出统计或逐文件报错并返回非零状态。
- 页面验收：REQ-PRODUCT-073 的十页与样品清单各有唯一直接回答，在 H1 后、首个 H2 前，按空白分词 40–60 词。应用与集合所有表格及博客多产品规格表满足 REQ-PRODUCT-075，日期符合 REQ-PRODUCT-076。文本索引遵守 REQ-SHELL-043。
- 事实验收：全站禁用超过十五年等年限宣传、非 2013 年的成立年份、未授权认证词以及 SGS 或 REACH 已认证或批准等说法。日后确有新资质时先同步脚本与需求。首页机构名称、法定名、成立年和销售联系方式按 REQ-SHELL-002 核对，地址含 No.63 Chuangqi Road 与 Panyu District。全站手机号去除分隔符后为 8613616899303。Product 品牌及 Article 作者、发布者均为 Nixia Fabric。JSON-LD 任何层级不得含 aggregateRating、reviewCount、ratingValue、offers。
- 商业页验收：首页、产品目录及详情、应用及集合、公司、工厂、认证和样品政策页禁止美元金额、最低价或第一名等宣传、全天服务、免费运输和退款保证表述。博客采购计算示例不属于商品报价。
- 代码路径：`package.json`、`scripts/validate-ai-readiness.mjs`
- 测试路径：运行 npm run build。对临时副本分别插入 SGS certified 和 $12，确认定位文件、退出码 1，恢复后通过。
- 最后变更编号：CHG-20261227-018-ai-fact-validator

### REQ-SHELL-045：可打印样品测试清单
- 状态：active
- 当前规则：/resources/sample-test-checklist/ 的标题与唯一 H1 为 Foil Fabric Sample Test Checklist，标题追加品牌。自规范地址进入站点地图，含直接回答、六个问题式 H2、BreadcrumbList 与 WebPage，初始 dateModified 为 2026-12-27，不输出 FAQPage、HowTo 或 Product。
- 内容：依据舞台服样品测试及跨供应商比样指南，记录样品标识与规格、拉伸回弹、灯光、试缝、遮透和裁剪用量。五行记录表可选择 Pass、Compare 或 Reject 并填写备注。保留确认样及大货询价步骤，不设新阈值或承诺性能。填写内容仅在当前页使用。
- 验收条件：顶部 Print this checklist 调用 window.print()。打印为白底黑字，各节避免跨页，保留表格边框，隐藏页头、页脚、浮动控件、弹窗与 CTA。询样按钮按 sample 打开 RFQ，位置为 checklist_primary，回退到带样品清单参数的联系页。正文链接样品政策、产品目录、联系页和两篇来源文章。
- 入链：样品政策、两篇来源指南及五个应用页的验样区均提供清单入口，llms.txt 的 Key pages 也包含该页。
- 代码路径：`src/pages/resources/sample-test-checklist.astro`、`src/pages/sample-policy.astro`、`src/data/blogArticles.js`、`src/pages/applications/[slug].astro`、`src/pages/llms.txt.ts`
- 测试路径：npm run build、node scripts/check-internal-links.mjs，核对打印预览、询样弹窗及八个来源页。
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-SHELL-046：首页和主导航采购入口
- 状态：active
- 当前规则及验收条件：首页信任条提供精选款、现货、定制和用途链接。桌面及移动端保留 Products 和 Applications 原链接，旁边的独立展开控件展示系列、现货、样品政策和五个应用页。支持键盘、Escape 和外部点击关闭。
- 影响模块：site-shell
- 代码路径：src/components/Header.astro、src/pages/index.astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs，桌面及手机验证跳转和选样。
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-SHELL-047：首页采购阅读顺序与页内导航
- 状态：active
- 当前规则及验收条件：信任条后依次展示四款精选、应用和询盘。精选区标题旁只保留 View all fabrics，快捷导航保留应用入口，询盘区位于应用区之后。图片不添加调色滤镜。采购支持细节用原生 details，保留静态正文。普通页面页脚可返回主内容，键���聚焦保留滚动间距，尊重减少动态效果设置。
- 影响模块：site-shell
- 代码路径：src/pages/index.astro、src/components/Footer.astro、src/styles/global.css
- 测试路径：npm run build、node scripts/check-internal-links.mjs，浏览器检查宽度、锚点和模拟询盘。
- 最后变更编号：CHG-20270101-020-home-four-finishes

### REQ-SHELL-048：移动采购入口与列表图片
- 状态：active
- 当前规则及验收条件：产品、应用和文章页在 768px 及以下保留一行询盘、WhatsApp 和更多联系方式。短屏联系弹层限高并允许内滚。应用列表使用响应式 WebP，首张正常加载、其余懒加载。
- 影响模块：site-shell
- 代码路径：src/styles/global.css、src/components/FloatingContact.astro、src/pages/applications/index.astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs、node scripts/test-mobile-buyer.cjs，检��列表图片请求。
- 最后变更编号：CHG-20261231-008-mobile-buyer

### REQ-SHELL-049：应用页按采购任务导航
- 状态：active
- 当前规则及验收条件：4 个公开应用页展示采购场景、选材标准、款号推荐、规格对比、验样、起订条件与询盘。保留原专用表、选样入口、FAQ 和锚点，舞蹈页同样展示场景。
- 影响模块：site-shell
- 代码路径：src/pages/applications/[slug].astro、src/pages/applications/index.astro
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs
- 最后变更编号：CHG-20261231-009-scenario-selection

### REQ-SHELL-050：采购转化监控
- 状态：active
- 当前规则及验收条件：私有监控按今日、7、28、90 天展示采购阶段和九项比率，分自然搜索、AI、直接、未知、付费和其他。按日会话独立统计，详情与表单完成要求两事件共现。率显示分母及零分母占位。目录搜索防抖 500ms，不记录输入；只记录新增选样和打开两款以上的对比。
- 影响模块：site-shell
- 代码路径：src/pages/monitor.astro、src/layouts/Layout.astro、src/lib/{catalog,sampleList}.ts
- 测试路径：npm run build、node scripts/test-monitor-conversions.mjs、node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20261231-011-buyer-monitor

### REQ-SHELL-051：首页推荐面料卡片
- 状态：active
- 当前规则及验收条件：首页四款推荐面料在 960px 起四列，窄屏两列。4:3 图片标注供货状态，卡片展示款号、工艺短名、用途、克重及最低起订量。保留详情链接和追踪属性，独立选样按钮可增删样品。
- 影响模块：site-shell
- 代码路径：src/pages/index.astro、src/components/SaveFabricButton.astro、src/lib/sampleList.ts
- 测试路径：npm run build、node scripts/test-sample-list.mjs，验证窄屏及桌面布局、选样和详情链接。
- 最后变更编号：CHG-20270101-020-home-four-finishes

### REQ-SHELL-052：独立定制页
- 状态：active
- 当前规则及验收条件：桌面和移动主导航在 Products 后显示 Custom Fabric。/custom-fabric/ 作为独立服务页生成 Service 与 FAQPage。Applications 只生成五个应用子页。旧定制路径及历史别名由 public/_redirects 直接 301 到新页。首页、页脚、目录、工厂、样品政策、博客、产品和 llms.txt 使用新地址。
- 变更记录：CHG-20270101-009-custom-fabric

### REQ-SHELL-053：采购导航与页脚
- 状态：active
- 当前规则及验收条件：宽屏展示品牌、产品、应用、公司与联系五栏。700px 及以下三个导航组独立折叠，无脚本时展开。保留品牌归属、社媒、广州工厂与义乌展厅，邮箱、WhatsApp、电话和询盘可直接点击。版权年份按构建时间生成。
- 首页首屏使用 Request Samples & Quote。页脚、页头、产品通用询盘、定制页末尾及通用弹窗使用 Request Samples & a Quote。专项询盘保留原意图。
- 变更记录：CHG-20270101-011-footer

### REQ-SHELL-054：首页应用卡直达选样和对比区
- 状态：active
- 当前规则及验收条件：舞蹈服、全息和舞台服卡片分别直达 #dancewear-samples、#holographic-effects 和 #stage-costume-fabric-comparison，保留 home_applications 统计。 手机和桌面点击后目标标题可见。
- 代码路径：src/pages/index.astro
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、浏览器验证
- 最后变更编号：CHG-20270101-022-sample-links

### REQ-SHELL-055：视频与索样
- 状态：active
- 当前规则与验收条件：按页面及款号记录视频开始与完播，博客正文到产品详情点击单列。
- 实现：src/layouts/Layout.astro
- 测试：npm run build、node scripts/test-fabric-videos.cjs
- 最后变更编号：CHG-20270101-025-video-samples

## REQ-SHELL-056 采购与验样入口

首页按采购需求分流，直达金属与幻彩分类、首件检查和英文索样邮件。

- 实现：src/pages/index.astro
- 验证：npm run build、买家路径与双宽度浏览器测试
- 最后变更编号：CHG-20270101-029-supplier-links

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
