---
module: product-catalog
paths:
  - src/pages/products.astro
  - src/data/fabricTaxonomy.ts
  - src/lib/catalog.ts
  - src/pages/products/[slug].astro
  - src/components/ProductDetail.astro
  - src/data/allProducts.js
  - src/data/fabricComparison.js
  - src/data/applicationClusters.js
  - src/data/productRecommendations.js
  - src/data/productDecisionGuides.js
  - docs/agent/workflows/next-product-candidate-plan.md
triggers:
  - product
  - products
  - sku
  - MOQ
  - sample
  - catalog
  - detail page
depends_on:
  - site-shell
  - content-data
  - inquiry-forms
requirement_docs:
  - requirements/current/product-catalog.md
---

# product-catalog

## 职责
产品目录和产品详情页。负责列表、筛选、排序、详情渲染和询盘入口。

## 不负责的范围
不负责博客、公司页、Worker 实现或 Resend 旧端点。

## 代码入口
- `src/pages/products.astro`
- `src/pages/products/[slug].astro`
- `src/components/ProductDetail.astro`
- `src/data/allProducts.js`

## 关键调用关系
- 列表页从 `allProducts` 生成卡片与筛选条件
- 目录主图按 `main/*-main-1.webp` 命名约定通过 `astro:assets` 在构建时生成 360/540/720px WebP，通过 `srcset/sizes` 适配屏幕；非约定命名回退原图。首卡以匹配的响应式预加载及 eager/high 优先获取，其余卡片保持懒加载；产品详情原图不变。生产构建内联目录 CSS，移除阻塞样式请求。
- 列表页首屏以 Wholesale Foil & Metallic Fabrics、B2B 介绍、MOQ/色卡/定制颜色四项事实和双 CTA 面向产品特性采购，优先露出产品；quote/sample 双 CTA 复用 `RFQQuoteModal` 的 `data-rfq-intent`，无 JavaScript 时分别回退到联系页与样品政策页；不将全部目录产品统一称为四面弹，长样品条件置于底部 CTA。
- fabricTaxonomy.ts 构建筛选分组，catalog.ts 负责交互及选样。默认按首次上架批次倒序展示全部产品，可按现货或最低 MOQ 优先排列。同组多选取并集，组间与多词搜索取交集。用途分八组并可展开细项，另有表面效果、供货、弹力、克重、纤维、底布。只依据已知规格分类，不推断弹性或换算未标明面积的盎司。≤968px 使用筛选抽屉。计数、移除条件及零结果恢复同步。清空筛选恢复默认排序，保留选样。不生成筛选 URL。
- 卡片展示正式 SKU 和完整短标题，幅宽、克重与 MOQ 同排，成分或底布、弹力各占一行。仅 inStock 为真时左上角标记 In stock，其他款不标记供货状态。图片不重复克重。颜色与用途收在默认折叠的 Colors & uses，保留选样、询价和详情入口。供货状态仍用于筛选、排序及选样对比。材料值含百分比时，卡片显示 Composition，否则显示 Base Fabric。选样对比表沿用统一的 Composition / Base 行。≥1280px 四列，1121–1279px 三列，769–1120px 两列，其余单列。保留单款询盘和静态详情链接。
- 详情页用 `getStaticPaths()` 为每个产品生成静态页面
- `ProductDetail` 在 H1 后渲染采购决策条和原有询盘入口。决策条读取 `stockStatus`、`productMoq`、`displayLeadTime` 和 `dispatchUnit`，样品摘要与 `displaySampleNote` 共用 `isMadeToOrder` 分支。桌面图库居左，单栏时排在询盘按钮后。详见 REQ-PRODUCT-069。
- 全部产品由动态路由按 REQ-PRODUCT-057 生成响应式候选和 160px 缩略图，通过 `optimizedGallery` 传给 `ProductDetail`。预加载与实际候选匹配，视频 poster 使用首张缩略图。
- `ProductDetail` 统一承载产品正文、图库、FAQ 和 CTA；Full-Print 样板正文由 `FullPrintBuyingDetails.astro` 渲染，也接收统一的应用页入口。`productRecommendations.js` 按正式 SKU 提供人工审核的三款比较对象，过滤退出目录和自身/重复产品；推荐不依赖目录顺序。

## 数据与状态
- 当前产品数据数：65；`/products/` 当前展示 `performanceProducts` 中的 65 个产品
- MOQ 以每款产品的 `inStock` 状态为准：现货款 `50m`，按需生产款 `200m`；特殊定制项目按底布、烫印效果、颜色和图案要求单独确认，不附加未经确认的每色起订条件
- `ProductDetail` 会根据产品对象读取 `specs`、`faqList`、`imageList`、`galleryImages`、`detailImages`
- `src/pages/products/[slug].astro` 调用 `ProductDetail.astro` 的 `buildProductSchema(product, productUrl)`，通过 `Layout` 的 `structuredData` 数组输出 Product、FAQPage 和 BreadcrumbList 各一份。
- 2026-09-19 至 2026-10-19 的下一批产品候选筛选记录在 `workflows/next-product-candidate-plan.md`；H2013060104、H2013060102、H2013090101、H2013120101、H2013120103、H2013120104 与 H2013120105 已由用户确认并进入公开产品集合，其余初筛对象仍按计划复核

## 外部依赖
- `public/images/products/**`
- `node:fs` 用于检查图片目录是否存在
- `Intl` 与浏览器原生 DOM 仅用于前端筛选交互

## 修改约束
- 先改 `allProducts.js`，再补图片和页面文案
- 保持 slug、图片路径、规格字段和 FAQ 字段一致
- 询盘型产品页的 Product 使用 canonical 加 `#product` 作为唯一标识。按 REQ-PRODUCT-016 读取现有产品资料，不输出报价、价格、评分或评论。
- 新增公开产品必须先确认符合当前 performance fabric 定位：foil、holographic、iridescent、stretch、stage costume、dancewear、cosplay、performance wear、props、backdrops 或 event decoration。glitter leather、PU accessory、鞋材、手袋、工艺、玩具等退出定位产品不得加入当前 `allProducts`
- 新增或修改公开产品详情页必须先读取 `products-data/面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet，并以目标 `Product ID` 行作为标题、slug、SEO、应用、规格、MOQ、颜色和来源状态的第一数据源；图片只能补充素材展示，不得替代表格字段
- 新增公开产品必须一次性写好美国采购商 SEO：`metaTitle` 使用买家搜索词和 `Wholesale Supplier`；H1/title 以材质、效果、弹性和用途开头；`metaDesc` 包含应用、wholesale/supplier、样品/定制/库存/MOQ 等已确认采购事实；`hot-stamping` 作为辅助工艺词，不作为主要搜索词
- 采购参数中 Width 只使用 inch 写法，例如 `59"`；MOQ 按现有库存状态展示：现货详情 `50m`、现货卡片 `50m`，无现货 `200m`；该用户指令覆盖原始表旧 MOQ；未知字段写 `To be confirmed` 或省略，不编造
- 统一采购展示规则：库存待确认或 `inStock !== true` 时显示 `Made to Order`，自定义样品收费、准备时间为 `3-5 calendar days`，批量生产交期为 `LEAD TIME`、`7-15 days`、`production`；所有产品包装显示 `Roll packing with paper tube inside, plastic bag outside; can follow customer requirement`；现货标准布样免费、准备 1–3 工作日；现货发货单独显示 3–5 天，国际运输另计；正式 sku 与内部 legacySkus 对照见 REQ-PRODUCT-061
- 候选产品必须先确认可供应、可寄样、可报价，并完成现有产品去重；用户确认前不得修改产品数据、处理上架图片或制作页面

## 验证方式
- `npm run build`
- `npm run validate:products`
- 手动打开 `/products/` 和一个或两个 `/products/{slug}/`

## 常见问题
- 动态路由 slug 与数据不一致
- 图片缺少 `.webp` 回退
- 详情页 schema 失真

## 啦啦队应用页采购对比
`CheerleadingBuyerGuide.astro` 仅在啦啦队应用页挂载，使用四款现有产品的规格与图片替代重复通用对比/产品网格。按款 sample/quote 复用 RFQ，上下文和买家草稿保留，见 REQ-PRODUCT-058。

## 全息应用页效果对比
`HolographicBuyerGuide.astro` 仅在全息应用页挂载，以四款实际目录照片和规格替代通用 shortlist，分离视觉效果与底布参数；响应式图片复用 `responsiveImage`，按款 sample 复用既有 RFQ。见 REQ-PRODUCT-059。

## 舞蹈服选样路径
- `/applications/dancewear-fabric-supplier/` 首屏主按钮 `Request Samples & Quote` 打开询盘弹窗，次按钮 `Select 1–3 Dancewear Samples` 定位 `#dancewear-samples`；`DancewearSampleGuide.astro` 从目录读取 H2013060101、H2013120101、H2013060102，展示三款比较和选样清单。
- 选择由 src/lib/sampleList.ts 统一维护，按钮 `data-rfq-sample-codes` 将型号交给共享 RFQ；不增加路由、产品数据副本或 Worker API。
- 舞蹈页不再显示旧推荐网格/通用比较表；保留样品检验建议、指南和 FAQ。见 REQ-PRODUCT-049/062、REQ-FORM-011。

## 按面料效果比较

应用主表与博客多产品表通过 fabricComparison.js 从目录按款读取统一八列。选样表与集合表也遵守 REQ-PRODUCT-075。应用与集合页将 updatedDate 写入 CollectionPage，见 REQ-PRODUCT-076。
src/data/fabricCollections.js 维护分类选款、问答及相关应用。src/pages/collections/[slug].astro 按正式款号读取 allProducts.js，卡片与规格表共用产品数据，页面问答与 FAQPage 共用 faqs。产品目录和 ProductDetail 反向引用同一选款映射，筛选结果不生成新网址。具体规则见 REQ-PRODUCT-067。

## 队服选样与首件核对
teamFabricChecks.js 以正式款号查询 allProducts.js，供 CheerleadingBuyerGuide、ProductDetail 和 factory 共用。更换款号须同步核对队服用量段内链接与采购条件，详见 REQ-PRODUCT-068。

报价入口取自产品 MOQ。产品详情仅提供询价，不展示估价金额，见 REQ-PRODUCT-070。`comparisonCollectionsFor` 包含对比选项，`collectionsFor` 只算实际入选款。应用、集合与产品入口按 REQ-SHELL-042 校验。

## 详情页快速选样
普通页和满版页在主操作后提供款号、加入清单及按实际章节生成的静态跳转链接。普通页规格、实拍、色卡和用途优先，确认清单、样品审核、代工支持及报价提示用原生 details，全文保留。手机底栏保留产品询盘、WhatsApp 和更多联系方式。

## 现货快捷筛选与应用选样
/products/#in-stock 使用原目录的 In stock 供货条件，激活后回到 #catalog，允许清除。同页和跨页均生效，不生成参数页。无脚本时呈现完整目录。舞台、全息、啦啦队、定制按原推荐款号提供选样，舞蹈服保留原选择表。（REQ-PRODUCT-081）

## 应用场景选款与验样
按 SKU 关联应用页产品和检查动作，样品时间、费用和起订量遵循样品政策，定制样使用 custom-development 询盘。（REQ-PRODUCT-082）

## 产品采购答案（REQ-PRODUCT-073）
每个产品详情页输出一个可独立阅读的英文采购答案。productAnswer 优先使用编辑文案，默认使用目录规格与用途。新增面料时核对成分、单位、现货条件与 MOQ，并通过 validate-ai-readiness.mjs 校验。

## 产品详情阅读顺序（REQ-PRODUCT-083）

ProductDetail.astro 使用产品原始字段生成概览、规格及订货信息。商业条款与测试资料使用原生 details，测试锚点会展开目标。FabricPhotos.astro 供常规款和 FullPrintBuyingDetails.astro 共用，图片全部输出到静态 HTML。任何规格和样品变更需同步核对直接答案与 FAQ。

## 标准样和定制样（REQ-PRODUCT-084）

详情页、目录、集合页、应用页与采购答案按统一样品政策展示，库存与起订量按各款原数据保留。统一政策见 src/data/samplePolicy.js。现货和按单生产款的标准色卡和小样均免费。仅定制样收费，如改色或换底布。买家承担国际运费。现货布样准备需 1–3 个工作日，其他标准样按款确认，定制样在确认后需 3–5 个自然日。

## 详情页首屏简介（REQ-PRODUCT-085）

首屏只输出 productAnswer(product)。保留 shortIntro 供 Product JSON-LD 和应用页使用。面料表现与选样建议维护在 whyChoose 和 productDecisionGuides，满版款在 FullPrintBuyingDetails.astro 单独展示。构建校验排除报价回复时间后，首屏应只有采购答案一段正文。

### REQ-PRODUCT-086：产品定制入口
ProductDetail 在各款主操作下提供 Customize This Fabric，预填当前 SKU。应用关联中的定制链接直达 /custom-fabric/。

REQ-PRODUCT-088。三款图库视频排第二。舞台服及全息页展示对应视频。按需播放并支持同款索样。

REQ-PRODUCT-089。全息和金属分类各补三款经编选料区，复用真实资料、响应式图片和共享选样。舞服页按颜色询价并链接两组对比。

克重未填或为 To be confirmed 的卡片在 Weight 下显示 Inquire，关联该款询盘。已知克重保留实际值和单位。详情、比较、筛选与原始数据继续使用真实规格。（REQ-PRODUCT-090）

### REQ-PRODUCT-091 幻彩布拉伸实拍

- 状态：active
- 当前规则与验收条件：幻彩弹力面料分类首屏可直达 H2013120107 垂放、手拉实拍与按需加载的视频。与全息页共用实拍组件，保留全息页原锚点和询盘来源。手拉演示仅说明外观。
- 实现：IridescentStretchDemo.astro、HolographicBuyerGuide.astro、DancewearSampleGuide.astro、collections/[slug].astro、fabricCollections.js
- 验证：npm run build、scripts/test-fabric-videos.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-031-iridescent-demo

### REQ-PRODUCT-092 舞服批发用量估算

- 状态：active
- 当前规则与验收条件：舞服采购页首屏直达单色排料估算器。排料长度乘整数份数，再加额外用量。三款按现货、定制或按单生产核对起订量，不自动增加采购米数。
- 实现：DancewearOrderPlanner.astro、DancewearSampleGuide.astro、applications/[slug].astro
- 验证：npm run build、scripts/test-dancewear-order.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-032-dancewear-order

### REQ-PRODUCT-093 全息面料对照样

- 状态：active
- 当前规则与验收条件：全息批发页保留四款规格和实拍，首屏链接至两组对照样。光面与蛇纹按弹力比较，渐变与鳞片按裁片可见范围比较。选样表合并四款与原三款并按 SKU 去重。
- 实现：HolographicSamplePairs.astro、HolographicBuyerGuide.astro、applications/[slug].astro
- 验证：npm run build、scripts/test-holographic-pairs.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-033-holographic-pairs

### REQ-PRODUCT-094 啦啦队服用量与起订量核对

- 状态：active
- 当前规则与验收条件：啦啦队服页在手机上按款纵向展示规格，保留四款实拍和询价入口。首屏直达 #cheer-yardage，按货号和供货方式核对码数与米制起订量。
- 实现：CheerYardage.astro、CheerleadingBuyerGuide.astro、applications/[slug].astro
- 验证：npm run build、scripts/test-cheer-yardage.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-034-cheer-yardage

### REQ-PRODUCT-095 同类产品选样对比

- 状态：active
- 当前规则与验收条件：本批 23 款以具体花型、克重和裁片场景区分搜索摘要。9 款更新搜索标题，保留 H1、网址和原采购参数。对比说明提到的款号须出现在当前三张相关卡片中。H2013090102 与 H2013120107 直达幻彩集合拉伸实拍区。
- 实现：src/data/allProducts.js、src/data/productRecommendations.js、src/components/ProductDetail.astro、scripts/validate-products.mjs
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs
- 最后变更编号：CHG-20270101-036-product-intent

### REQ-PRODUCT-096 跨页比较与选样

- 状态：active
- 当前规则与验收条件：产品的对比入口按款号配置。金属和全息经编区双向直达，样品列表保留两款微点货号。全息页可进入舞服选样区。集合对比标题定位时留出固定页头高度。
- 实现：productRecommendations.js、ProductDetail.astro、WarpKnitComparison.astro、HolographicBuyerGuide.astro、collections/[slug].astro
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-commercial-links.cjs
- 最后变更编号：CHG-20270101-037-commercial-links

### REQ-PRODUCT-097 四向弹力筛选与全息询价

- 状态：active
- 当前规则与验收条件：目录搜索标题为 Wholesale Stretch Fabric & Foil Fabric，保留 H1，简介覆盖裙装、外套与舞台服。#four-way-stretch 使用现有 Stretch 分类，清除后可恢复完整目录，保留 #in-stock 逻辑。全息页摘要和 FAQ 说明询价所需信息，H2013090102 成分已确认为 92% Polyester, 8% Spandex。实现见 products.astro、catalog.ts、applications/[slug].astro。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-home-sourcing.cjs
- 最后变更编号：CHG-20270101-038-home-sourcing

### REQ-PRODUCT-098 舞服分色采购与报价

- 状态：active
- 当前规则与验收条件：舞服批发页保留排料估算，新增同款一至三色米数核对。逐色提示差额，不承诺拼色或库存。
- 实现：DancewearOrderPlanner.astro、DancewearSampleGuide.astro、src/pages/applications/[slug].astro
- 验证：npm run build、node scripts/test-dancewear-order.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-039-dancewear-colors

### REQ-PRODUCT-099 品牌信息与实拍视频

- 状态：active
- 65 款产品的品牌与制造商关联一致。三款视频详情页支持按时间跳转，切换回照片暂停视频。幻彩及全息页可直达 H2013120107 视频分段。
- 实现：ProductDetail.astro、IridescentStretchDemo.astro、test-fabric-videos.cjs
- 验证：npm run build、node scripts/test-fabric-videos.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-041-brand-scenes

### REQ-PRODUCT-100 面料对比与产品数据

- 状态：active
- 全息配对区标明门幅与现货或按单门槛，蛇纹链接到实拍。Product 的门幅、克重、颜色可回退到同款现有页面数据，增加表面效果与供货方式。
- 验证：npm run build、node scripts/test-holographic-pairs.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-042-finish-comparison

### REQ-PRODUCT-101 现货四面弹及面料检查

- 状态：active
- fabricCollections.js 与 stockFourWay.js 生成 /collections/in-stock-4-way-stretch-fabric/。仅收录有现货且明确四面弹的款式，按目录逐款验证，无氨纶成分要求。舞服与啦啦队页提供回链。ProductDetail 引入 FabricChecks.astro，按型号及弹力提供用途限制和取样方法。fabricTests.ts 仅录入可公开且已核实的批次、日期、颜色、方法、指标、结果与证据路径，无记录时隐藏结果。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-001-geo

### REQ-PRODUCT-102 舞服比价与反光样布核对

- 状态：active
- 当前规则与验收条件：舞服用单色 60 m 解释 50 m 现货和 200 m 按单生产的差异。金属页两款现货直达对应款号，全息页区分实拍与同条件测试。
- 实现：src/components/DancewearSampleGuide.astro、src/components/HolographicBuyerGuide.astro、src/pages/collections/[slug].astro、src/data/fabricCollections.js
- 验证：npm run build、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270102-003-supplier-quotes

### REQ-PRODUCT-103 三种现货克重与尾版用量

- 状态：active
- 现货四面弹集合在 #stock-weights 对比三种克重，StockWeightComparison.astro 核对目录克重、库存与专题归属。重量仅为按面积计算的示例。DancewearOrderPlanner.astro 在整版和额外用量之外单列剩余尺码用量，默认 0，按厘米精度累计。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-dancewear-order.cjs
- 最后变更编号：CHG-20270102-004-stock-weights

### REQ-PRODUCT-104 按服装部位比较六款时装面料

- 状态：active
- 当前规则与验收条件：时装专题用六款图片和共用选样表展示拟用部位，支持混选三款。舞台页用 H2015030116 与 H2013120107 对比测试方式，避免宣传未验证的成衣效果。
- 实现：src/pages/applications/[slug].astro、src/data/{applicationBuying,applicationClusters,fabricCollections}.js
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-PRODUCT-105 同克重烫金选样

- 状态：active
- 当前规则与验收条件：现有金属、幻彩系列分别对比 200 和 160 GSM 两款。构建核对系列成员、克重、成分、幅宽和库存。保留单款规格、库存与起订量。
- 实现：src/data/fabricCollections.js、src/pages/collections/[slug].astro、src/components/HolographicBuyerGuide.astro
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-007-finish-pairs

### REQ-PRODUCT-106 面料采购指南及效果选样

- 状态：active
- 舞台服 #concert-costumes 直达三款索样。CheerleadingBuyerGuide.astro 用 H2013090102 和 H2013060101 说明补单饰边复核。目录入口指向选料指南。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-008-foil-guide

### REQ-PRODUCT-107 采购词搜索与效果筛选

- 状态：active
- src/lib/catalog.ts 使用目录属性匹配效果、纤维、现货、四面弹及常用成衣用途。GSM 只比对克重，采购修饰词与具体条件组合时不限制结果。指南片段由 fabricTaxonomy.ts 共享，products.astro 为各效果首款提供无脚本定位。有脚本时激活对应筛选，可清空并继续选样。
- 验证：npm run build、node scripts/test-catalog-search.cjs、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-009-catalog-search
