---
module: content-data
status: current
---

### REQ-DATA-001：产品数据以 `allProducts.js` 为准
- 状态：active
- 当前规则：当前站点产品目录、详情页和产品相关图片路径都以 `src/data/allProducts.js` 为主数据源；新增或修改公开产品详情页前，必须先读取 `products-data/面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet，并以目标 `Product ID` 行作为产品事实第一来源，再写入 `allProducts.js`。图片素材只能补充展示图、应用图和细节图，不能替代表格中的标题、slug、SEO、应用、规格、MOQ、颜色和来源状态。
- 验收条件：新增或修改产品后，目录页和详情页都能同步展示；目标产品的公开字段可追溯到 `Independent Site Product Data` 中对应 `Product ID` 行，缺失字段才允许标注 `To be confirmed`。
- 影响模块：`content-data`、`product-catalog`
- 代码路径：`src/data/allProducts.js`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20261006-001-h2015030103-product-detail
- 待确认事项：无

### REQ-DATA-002：博客数据以 `blogArticles.js` 为准
- 状态：active
- 当前规则：博客列表、文章页和分类筛选都读取 `src/data/blogArticles.js`，分类枚举来自 `blogCategories`。
- 验收条件：新增文章后，列表页和详情页都能生成并显示对应内容。
- 影响模块：`content-data`、`blog-knowledge`
- 代码路径：`src/data/blogArticles.js`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261106-001-gsm-fabric-selection-guide
- 待确认事项：`src/data/products.json` 仅在 `src/legacy/[id].astro.bak` 出现，不属于当前主站数据链

### REQ-DATA-003：公开产品集合聚焦表演服装
- 状态：active
- 当前规则：`performanceProducts` 是当前公开产品集合，只包含适用于舞台服装、舞蹈服、表演服、Performance & Party Wear、舞台道具、背景布、活动装饰、泳装、cosplay、dresses、tops、formalwear、mermaid skirts、lingerie、Halloween costumes 和服装网眼里料的 65 个产品。其他历史产品数据保留在 `allProducts` 中供历史路由迁移参考，但不得进入公开目录、产品详情静态路由、询盘产品选择或相关推荐。
- 验收条件：公开产品目录、详情页、首页推荐、应用页相关推荐和询盘产品数据都只使用 `performanceProducts`，并包含已确认的 H2015030102、H2015030101、H2015030103、H2015030105 和 H2015030106。
- 影响模块：`content-data`、`product-catalog`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/pages/products/[slug].astro`、`src/components/ProductDetail.astro`、`src/components/RFQQuoteModal.astro`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20270101-024-foil-fabrics
- 待确认事项：历史产品图片和历史数据暂不删除

### REQ-DATA-004：指定产品展示图使用品牌水印
- 状态：active
- 当前规则：指定产品的主图 1 不使用水印；主图与 Product Details 图只在 WebP 展示版本添加域名水印，PNG/JPG 原图保持无水印，除每个产品首张主图（如 `main/1.webp` 或 `main/a1.webp`）外每张只放 3 个低透明度、逆时针 45 度倾斜域名水印 `nixiafabric.com`；3 个水印必须分散在不同画面区域，不得互相重叠或交叉遮挡；Application 图片的 PNG/JPG 与 WebP 均不加水印。
- 验收条件：指定产品主图 1 保持无水印；主图与 Product Details 图的 PNG/JPG 原图不加水印，除首张主图外的同名 WebP 每张包含且只包含 3 个低透明度、逆时针 45 度倾斜域名水印，且 3 个水印位置分散、不互相重叠；Application 图片的 PNG/JPG 与 WebP 均保持无水印；图片尺寸和展示路径不变，面料主体仍清晰可辨，且不使用 Logo 图标水印或固定水印背景框。
- 影响模块：`content-data`、`product-catalog`
- 代码路径：`public/images/products/H2013120107/`、`public/images/products/H2013060101/`、`public/images/products/H2013060102/`、`public/images/products/H2013060104/`、`public/images/products/H2013060105/`、`public/images/products/H2013060106/`、`public/images/products/H2013090101/`、`public/images/products/H2013120106/`、`public/images/products/H2013120102/`、`public/images/products/H2013090104/`、`public/images/products/H2013090102/`、`public/images/products/H2013120101/`、`public/images/products/H2013120103/`、`public/images/products/H2013120104/`、`public/images/products/H2013120105/`、`public/images/products/H2015030102/`、`public/images/products/H2015030101/`、`public/images/products/H2015030103/`
- 测试路径：`npm run validate:products`、`npm run build`、人工抽查图片
- 最后变更编号：CHG-20261006-001-h2015030103-product-detail
- 待确认事项：无

### REQ-DATA-005：线上图片目录只保留必要展示资源
- 状态：active
- 当前规则：`public/images` 和 `public/shots` 中已有同名 WebP 展示版本的 JPG/PNG 原图不得继续随站点部署；这些原图按原 `public` 路径结构归档到仓库根目录的 `products-data/original-images/`。站点数据、页面和组件应优先引用 WebP，只有缺少 WebP 或确有兼容需求的图片才允许保留 JPG/PNG 在 `public`。新生成或重新处理的产品展示 WebP 单张必须低于 500 KB；首页与产品页首屏图片和画廊候选不超过 150,000 字节。工厂介绍图与本次超过 200 KB 的产品细节图同样执行该上限。保持路径、尺寸、构图和颜色观感。
- 验收条件：构建产物不引用已归档的 JPG/PNG；公开产品图片路径校验通过；归档目录保留原路径结构，便于后续回溯源素材；本次新增或更新的产品展示 WebP 逐张检查均低于 500 KB。首屏另按 150 KB 验收，检查移动、桌面实际请求和页面观感。
- 影响模块：`content-data`、`product-catalog`、`site-shell`、`blog-knowledge`
- 代码路径：`src/data/allProducts.js`、`src/data/blogArticles.js`、`src/data/products.json`、`src/pages/**`、`src/components/**`、`public/images/**`、`public/shots/**`、`products-data/original-images/**`
- 测试路径：`npm run validate:products`、`npm run build`，扫描生成页面中的缺失图片引用
- 最后变更编号：CHG-20261226-007-images-guides-schema
- 待确认事项：是否还需要为极旧浏览器保留少量 JPG/PNG fallback

### REQ-DATA-006：工厂原始视频不得随站点公开部署
- 状态：active
- 当前规则：工厂未品牌化原始视频归档在 `products-data/original-videos/`，不得保留在 `public/`。Factory 页面当前使用 YouTube 视频 `O6iGHwBm80g`（见 REQ-COMPANY-010），不再引用本地 MP4/poster；既有品牌化 MP4 和 poster 暂保留供回退使用，仍属于公开静态资源。
- 验收条件：未品牌化源视频保留在非公开归档目录；Factory 页面无旧 MP4/poster 引用，既有品牌版备份文件不在本次切换中删除。
- 影响模块：`content-data`、`company-pages`
- 代码路径：`products-data/original-videos/images/factory/factory.mp4`、`public/images/factory/nixia-factory-branded.mp4`、`public/images/factory/nixia-factory-poster.jpg`
- 测试路径：检查 `public/images/factory/` 文件清单；运行 `npm run build`
- 最后变更编号：CHG-20261216-001-factory-youtube-video
- 待确认事项：无

### REQ-DATA-007：新增产品图裁剪与归档
- 状态：active
- 当前规则：H2015030123 至 H2015030138 及 H2017030101 至 H2017030113 的公开展示图只保留裁剪后的面料主体。首图须重新选图或裁剪构图，避免与来源首图一致。源 ZIP 和登记 JSON 按 SKU 存放于内部 products-data/original-images/<SKU>/。公开 WebP 小于 150,000 bytes。
- 验收条件：图片路径可解析，详情图和首图不含标签、中文、供应商资料或公司信息。
- 最后变更编号：CHG-20270101-024-foil-fabrics

### REQ-DATA-008：视频与索样
- 状态：active
- 当前规则与验收条件：三款使用各自 video/1.mp4，说明仅描述画面。
- 实现：src/data/allProducts.js
- 测试：npm run build、node scripts/test-fabric-videos.cjs
- 最后变更编号：CHG-20270101-025-video-samples

### REQ-DATA-009 商品实拍描述

- 状态：active
- 当前规则与验收条件：H2013090102、H2013120103、H2013090104 按实拍描述颜色、折叠、花型和手拉动作。主图库每张图需有独立说明，详情图按文件名匹配非空说明。缺失规格不能从照片推断。
- 实现：src/data/allProducts.js、src/data/productRecommendations.js、src/components/ProductDetail.astro、scripts/validate-products.mjs
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs
- 最后变更编号：CHG-20270101-036-product-intent

### REQ-DATA-010 品牌信息与实拍视频

- 状态：active
- 企业名称及两处地址统一维护。三款面料按原始视频画面记录秒数和观察说明，不将手拉画面换算为性能数值。
- 实现：companyLocations.js、fabricVideoGuide.js
- 验证：npm run build、node scripts/test-fabric-videos.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-041-brand-scenes

### REQ-DATA-011 面料对比与产品数据

- 状态：active
- fabricComparison.js 共用表面效果取值，底布统一取 specs.baseMaterial。H2013090102 已确认为 92% Polyester, 8% Spandex，所有对比及选样表沿用该值。
- 验证：npm run build、node scripts/test-holographic-pairs.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270102-006-laser-composition

### REQ-DATA-012 按用途设置产品购买指南

- 状态：active
- 当前规则与验收条件：按已有应用、底布和弹力配置专题入口。通用舞台链接名称不再包含舞服。保留产品规格、原网址及库存事实。
- 实现：src/data/{allProducts,applicationClusters}.js
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-005-fashion-stage
