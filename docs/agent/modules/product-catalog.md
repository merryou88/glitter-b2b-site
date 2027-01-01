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
- 卡片展示正式 SKU、完整短标题、幅宽、克重、成分、原始弹力、MOQ、供货、颜色和用途。≥1280px 四列，1121–1279px 三列，769–1120px 两列，其余单列。保留单款询盘和静态详情链接。
- 详情页用 `getStaticPaths()` 为每个产品生成静态页面
- `ProductDetail` 在 H1 后渲染采购决策条和原有询盘入口。决策条读取 `stockStatus`、`productMoq`、`displayLeadTime` 和 `dispatchUnit`，样品摘要与 `displaySampleNote` 共用 `isMadeToOrder` 分支。桌面图库居左，单栏时排在询盘按钮后。详见 REQ-PRODUCT-069。
- 全部产品由动态路由按 REQ-PRODUCT-057 生成响应式候选和 160px 缩略图，通过 `optimizedGallery` 传给 `ProductDetail`。预加载与实际候选匹配，视频 poster 使用首张缩略图。
- `ProductDetail` 统一承载产品正文、图库、FAQ 和 CTA；Full-Print 样板正文由 `FullPrintBuyingDetails.astro` 渲染，也接收统一的应用页入口。`productRecommendations.js` 按正式 SKU 提供人工审核的三款比较对象，过滤退出目录和自身/重复产品；推荐不依赖目录顺序。

## 数据与状态
- 当前产品数据数：52；`/products/` 当前展示 `performanceProducts` 中的 52 个产品
- MOQ 以每款产品的 `inStock` 状态为准：现货款 `50m Stock / 200m Custom`，按需生产款 `200m`；特殊定制项目按底布、烫印效果、颜色和图案要求单独确认，不附加未经确认的每色起订条件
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
- 采购参数中 Width 只使用 inch 写法，例如 `59"`；MOQ 按现有库存状态展示：现货详情 `50m Stock / 200m Custom`、现货卡片 `50m`，无现货 `200m`；该用户指令覆盖原始表旧 MOQ；未知字段写 `To be confirmed` 或省略，不编造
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
