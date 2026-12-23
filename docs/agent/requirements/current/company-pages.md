---
module: company-pages
status: current
---

### REQ-COMPANY-001：公司与政策页保持静态内容页形态
- 状态：active
- 当前规则：`about`、`factory`、`certifications`、`sample-policy`、`privacy`、`thank-you`、`404` 都是独立静态页，并统一使用 `Layout`。
- 验收条件：这些路由都可直接打开，且公共壳一致。
- 影响模块：`company-pages`、`site-shell`
- 代码路径：`src/pages/about.astro` 等对应页面
- 测试路径：`npm run build`
- 最后变更编号：待确认
- 待确认事项：无

### REQ-COMPANY-002：感谢页和 404 页必须保持 noindex
- 状态：active
- 当前规则：`/thank-you/` 使用 `robots="noindex, follow"`，`/404/` 使用 `robots="noindex"`。
- 验收条件：这两个页面不会被当成普通可索引内容页。
- 影响模块：`company-pages`、`site-shell`
- 代码路径：`src/pages/thank-you.astro`、`src/pages/404.astro`
- 测试路径：查看页面源代码
- 最后变更编号：待确认
- 待确认事项：无

### REQ-COMPANY-003：样品与认证文案必须贴合当前事实
- 状态：active
- 当前规则：`sample-policy` 明确现货标准布样免费、准备 1–3 个工作日；定制样收定制费、准备 3–5 个自然日；国际运费买家承担，运输时间另计，样品尺寸与可提供范围按所选产品确认。可见 FAQ 与 FAQ JSON-LD 从同一数组生成。`certifications` 明确已有适用报告可提供，按款号、检测项目和目的地确认覆盖范围；额外 SGS / REACH / buyer-specific testing 可另行安排。不得将已有报告扩张为全产品认证、每票成分/纯度必测或从原料到交付的完整追溯保证。样品页四步流程后提供舞蹈服选样、舞台服比较和全息效果比较三个入口。
- 验收条件：政策页、目录/应用页入口、产品页与文章无笼统全免费或 3–7 天承诺；不再统一承诺仅两种底布；报告说明区分已有适用资料与需新增检测。样品页三个入口分别定位到 dancewear-samples、stage-costume-fabric-comparison 和 holographic-effects。
- 影响模块：`company-pages`
- 代码路径：`src/pages/sample-policy.astro`、`src/pages/certifications.astro`
- 测试路径：手动打开对应页面
- 最后变更编号：CHG-20261223-002-week1-sourcing-links
- 待确认事项：无

### REQ-COMPANY-004：隐私页记录当前代码里可见的处理事实
- 状态：active
- 当前规则：`/privacy/` 记录当前收集项、用途、保留期和跨境传输说明；页面里写到 aggregate analytics/security monitoring，但仓库中没有独立分析脚本。
- 验收条件：隐私页内容与当前代码和页面结构一致。
- 影响模块：`company-pages`
- 代码路径：`src/pages/privacy.astro`
- 测试路径：手动打开 `/privacy/`
- 最后变更编号：待确认
- 待确认事项：分析能力是否真的上线，仍需单独确认

### REQ-COMPANY-005：Factory 页面不展示 glitter 专属内容
- 状态：active
- 当前规则：`/factory/` 以 foil、iridescent、stretch 和通用制造能力为主，不展示 glitter 专属产品、生产线、设备、工艺描述、SEO 关键词、图片替代文本或公共 Footer 中的 glitter 文案。
- 验收条件：Factory 页面专属主体内容、页面 SEO 元数据和该页面可见 Footer 不包含 `glitter`、`chunky` 或 `sparkle` 相关内容；foil 转印、质量管理、包装、定制订单和工厂参观内容保持可用。站点级 Organization 结构化数据和询盘产品数据不在本规则范围内。
- 影响模块：`company-pages`、`site-shell`
- 代码路径：`src/pages/factory.astro`
- 测试路径：`npm run build`；检查 `/factory/` 生成页面文本和源代码关键词
- 最后变更编号：CHG-20260912-002
- 待确认事项：无

### REQ-COMPANY-006：About 页面不展示 glitter 专属内容
- 状态：active
- 当前规则：`/about/` 的页面正文、结构化数据、SEO 标题、描述和关键词不展示 glitter 专属内容，页面聚焦 foil、iridescent、stretch、synthetic leather 和通用制造服务。
- 验收条件：About 页面源代码和生成页面的页面专属内容不包含 `glitter`；品牌故事、产品路线、材料重点、全球服务和既有 About 页面结构仍可用。
- 影响模块：`company-pages`
- 代码路径：`src/pages/about.astro`
- 测试路径：检查 `src/pages/about.astro` 与 `dist/about/index.html`；运行 `npm run build`
- 最后变更编号：CHG-20260912-003
- 待确认事项：公共 Footer 及共享产品数据不属于 About 页面专属内容，本次不调整

### REQ-COMPANY-007：公司与联系页面聚焦表演服装客户
- 状态：active
- 当前规则：`about`、`factory` 和 `contact` 的正文与 SEO 聚焦舞台服装制造商、舞蹈服品牌、表演服采购商以及 Cosplay/Carnival Costume 公司，不展示鞋材、手袋、泳装、泛时装、装饰、工艺或玩具行业定位。
- 验收条件：上述页面的可见文案、页面描述和关键词与表演服装市场一致。
- 影响模块：`company-pages`、`site-shell`
- 代码路径：`src/pages/about.astro`、`src/pages/factory.astro`、`src/pages/contact.astro`
- 测试路径：`npm run build`；检查生成页面文本与 meta
- 最后变更编号：CHG-20260912-018-public-copy-alignment
- 待确认事项：无

### REQ-COMPANY-008：Factory 页面展示自有生产与可核验制造流程
- 状态：active
- 当前规则：`/factory/` 明确展示 Nixia 拥有自有生产车间，页面聚焦 foil fabric processing、样品与效果匹配、质量检验、卷装包装和买家审厂支持；页面展示品牌化工厂实拍视频，并可安排项目相关的远程视频验厂。页面不得虚构未经确认的面积、设备数量、产能、员工数量、交期或证书归属。
- 验收条件：Factory 页面首屏和生产介绍不再使用会弱化自有工厂定位的 `production partners` 表述；页面包含工厂能力概览、生产流程控制点、质量管理、品牌化工厂视频、视频验厂联系入口和审厂支持；页面仍不展示 glitter 专属内容。
- 影响模块：`company-pages`、`site-shell`
- 代码路径：`src/pages/factory.astro`
- 测试路径：`npm run build`；检查 `/factory/` 生成页面文本、页面 SEO 元数据和移动端布局
- 最后变更编号：CHG-20260919-003-factory-procurement-workflow
- 待确认事项：可公开的具体工厂数据和测试标准

### REQ-COMPANY-009：Factory 地图使用稳定的懒加载与常驻备用入口
- 状态：active
- 当前规则：`/factory/` 的 Google Maps iframe 使用浏览器原生懒加载，不通过静态资源探测或固定超时判断地图是否可用；地图下方始终展示工厂地址和 Google Maps 外链，供网络受限或 iframe 加载失败时使用。
- 验收条件：页面不会在 iframe 尚未进入视口时误判加载失败并隐藏地图；地图 iframe 有可访问名称；桌面端和移动端都能看到工厂地址及外部地图入口。
- 影响模块：`company-pages`
- 代码路径：`src/pages/factory.astro`
- 测试路径：`npm run build`；检查 `/factory/` 生成页面不包含地图探测脚本，并检查移动端地图辅助信息布局
- 最后变更编号：CHG-20260918-005-factory-map-loading
- 待确认事项：中国大陆网络可能无法访问 Google Maps，此限制不由页面代码控制

### REQ-COMPANY-010：Factory 页面嵌入 YouTube 工厂视频
- 状态：active
- 当前规则：`/factory/` 使用 YouTube 隐私增强域名 `https://www.youtube-nocookie.com/embed/O6iGHwBm80g?playsinline=1` 嵌入用户指定的工厂视频，不再引用站内 MP4 或本地 poster。播放器原生懒加载，不自动播放，保留内联播放、全屏与画中画权限；显式发送来源域 referrer 以满足嵌入播放器要求。视频下方始终提供 “Watch on YouTube” 外链，并保留安排视频验厂的联系入口。移除旧视频的固定时长，避免与新视频不符。
- 验收条件：生成页面包含指定视频 ID 的 iframe、可访问标题、`loading="lazy"`、`referrerpolicy="strict-origin-when-cross-origin"` 与 YouTube 外链，不再引用旧 MP4/poster；播放器保持 16:9，桌面和移动端宽度自适应；无自动播放参数。
- 影响模块：`company-pages`、`content-data`
- 代码路径：`src/pages/factory.astro`
- 测试路径：`npm run build`；检查 Factory 页面生成 HTML；部署后通过可访问 YouTube 的网络复核实际播放、全屏和移动端布局
- 最后变更编号：CHG-20261216-001-factory-youtube-video
- 待确认事项：视频所有者需允许外部嵌入；实际播放受 YouTube 可用性和访客网络影响。本地原视频保留备份，页面不再使用。

### REQ-COMPANY-011：Factory 页面说明标准化质量控制与订单执行边界
- 状态：active
- 当前规则：`/factory/` 说明从订单规格确认、来料检查、首件确认、烫金转印、过程检验、成品卷检到包装放行的通用生产与质量控制方法，并说明定制订单的可行性评估、打样、买家确认、批量生产和出货流程。Composition、GSM、width、stretch、颜色、MOQ 和交期等产品或订单特定信息由产品详情页及正式报价承载，不在 Factory 页面给出统一数值。摩擦、洗涤、尺寸变化、化学合规等测试仅作为可按买家和产品要求约定的项目，测试方法、费用、判定标准和报告方须在生产前确认；包装形式、标签和唛头同样按订单确认。
- 验收条件：Factory 页面只保留一套生产流程和一套质量控制框架；采购商能看到定制订单、测试和包装如何执行；页面链接到产品、联系和认证支持页面；页面不声称具备未经确认的实验室、仪器、固定设备、默认证书或所有订单必过的测试，也不公开说明上游材料采购安排。
- 影响模块：`company-pages`、`product-catalog`
- 代码路径：`src/pages/factory.astro`、`src/pages/products/[slug].astro`、`src/data/allProducts.js`
- 测试路径：`npm run build`；检查 `dist/factory/index.html` 的流程、测试、MOQ、交期和包装文案；检查 Factory 页面关键词
- 最后变更编号：CHG-20260919-003-factory-procurement-workflow
- 待确认事项：单个产品的最终规格、MOQ、交期、测试判定值和包装细节以对应产品数据及正式订单文件为准

### REQ-COMPANY-012：About 页面作为产品与应用分流入口
- 状态：active
- 当前规则：`/about/` 不仅作为公司信任页，还需要在首屏和 Our Focus 区域提供明确入口，引导访客进入 `/products/`、`/applications/custom-foil-fabric-development/`、`/applications/foil-fabric-for-stage-costumes/` 和 `/applications/dancewear-fabric-supplier/`。
- 验收条件：About 首屏包含产品目录入口、定制开发入口和询盘入口；Our Focus 区域的核心能力项为可点击内链；底部 CTA 引导用户比较产品、浏览应用或提交定制报价；页面继续聚焦 foil、holographic、iridescent stretch fabrics 及 stage costumes、dancewear、performance apparel。
- 影响模块：`company-pages`、`product-catalog`、`blog-knowledge`
- 代码路径：`src/pages/about.astro`
- 测试路径：`npm run build`；检查 `/about/` 生成页面包含目标产品和应用页链接
- 最后变更编号：CHG-20260930-007-about-product-application-links
- 待确认事项：无

### REQ-COMPANY-013：About Hero 高度保持紧凑
- 状态：active
- 当前规则：About 页 Hero 保留完整标题、描述、三个 CTA 和三项信任信息，但桌面端与移动端均使用紧凑高度，避免 Hero 占用过多首屏空间。
- 验收条件：About 页桌面和移动端 Hero 高度明显低于原有版本；完整文案、按钮和背景图仍可见，下一内容区块更早进入首屏。
- 影响模块：`company-pages`
- 代码路径：`src/pages/about.astro`
- 测试路径：`npm run build`；检查桌面与移动端 `/about/` 首屏
- 最后变更编号：CHG-20261011-016-about-hero-compact
- 待确认事项：无

### REQ-COMPANY-014：About 移动端特性卡片双列展示
- 状态：active
- 当前规则：About 页 Brand Story 的四项特性数据在移动端使用两列网格展示，缩小卡片内边距、数字和标签字号；桌面端保持原有布局。
- 验收条件：移动端 `2013`、`4`、当前产品 SKU 数量和 `Custom` 四项特性以每行两项显示；四项内容完整可读；桌面端样式不变。
- 影响模块：`company-pages`
- 代码路径：`src/pages/about.astro`
- 测试路径：`npm run build`；检查 375px 和 768px `/about/` 视口
- 最后变更编号：CHG-20261011-017-about-mobile-stats-grid
- 待确认事项：无

### REQ-COMPANY-015：感谢页只记录真实成功询盘
- 状态：active
- 当前规则：感谢页仅在会话中存在一次性成功询盘标记时发送 GA4 `generate_lead`，发送后立即删除标记。不得发送页面加载型 `ads_conversion__https_nixiafabric_com__1` 事件，以防直接访问或刷新感谢页造成重复转化。感谢页继续保持 `noindex, follow`。
- 验收条件：成功提交表单后感谢页发送一条 `generate_lead`；直接访问或刷新感谢页不发送 lead；页面不包含 `ads_conversion__https_nixiafabric_com__1`。
- 代码路径：`src/pages/thank-you.astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；产物检查；发布后通过 Tag Assistant 完成一次表单提交并刷新感谢页验证。
- 最后变更编号：CHG-20261023-004-remove-page-load-conversion

### REQ-COMPANY-016：统一工厂与品牌身份
- 状态：active
- 当前规则：工厂为广州家红布艺有限公司，英文为 Guangzhou Jiahong Fabric Co., Ltd.，面料品牌为 nixiafabric。首页、About、Factory、页脚和隐私页明确公司与品牌关系，以自有生产设施为主，不再用笼统 production partners 作为生产主体。英文站公开正文、元数据与结构化数据仅使用英文公司名 Guangzhou Jiahong Fabric Co., Ltd. 和品牌 nixiafabric（展示别名 Nixia Fabric）；不得输出中文公司名。中文名称仅用于内部业务与需求记录。
- 验收条件：可见身份与 Organization JSON-LD 一致；所有生成 HTML（含 About、Factory、Privacy 与 Organization alternateName）无中文公司名；不虚构产能、人数、设备和检测覆盖。
- 代码路径：`src/pages/index.astro`、`src/pages/about.astro`、`src/pages/factory.astro`、`src/pages/privacy.astro`、`src/components/Footer.astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`，生成 HTML 正文与 JSON-LD 核对
- 最后变更编号：CHG-20261204-005-public-company-name-english-only
- 待确认事项：无；具体报告覆盖范围按款号与买家要求确认，不推断测试结果。

### REQ-COMPANY-017：采购证据说明

检测文件按型号、颜色、市场和测试项目索取，核对日期、样品说明和检测结果。

变更编号：CHG-20261220-002-product-evidence

### REQ-COMPANY-018：检测合规页搜索意图与采购资料说明
- 状态：active
- 当前规则：`/certifications/` 首段说明 fabric testing、SGS、REACH 和 buyer-specific testing。现有报告按款号、颜色、市场和检测范围确认适用性，缺项可另行安排检测。清单区列出申请时需提供的面料 SKU、颜色、目的市场和检测项目，以及收到报告后要核对的报告日期、样品说明和检测结果。链接至 SGS 与 REACH 指南、出货前质检清单。
- 验收条件：title、description 和 H1 体现面料检测与合规主题。首屏按钮可定位到七项清单。SGS、REACH 和通用资料申请均进入联系页并预填对应主题，样品申请打开 sample 询盘。报告适用性限定于受测样品与项目。
- 影响模块：`company-pages`、`site-shell`
- 代码路径：`src/pages/certifications.astro`
- 测试路径：`npm run build`、`npm run validate:seo`；检查生成 HTML 的 title、description、H1、报告范围和 CTA
- 最后变更编号：CHG-20261223-001-dancewear-testing
- 待确认事项：具体报告编号、日期和覆盖产品仍按实际文件确认后公开。
