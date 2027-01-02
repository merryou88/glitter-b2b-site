---
module: content-data
paths:
  - src/data/allProducts.js
  - src/data/blogArticles.js
  - src/legacy/[id].astro.bak
triggers:
  - 产品数据
  - 博客数据
  - article
  - sku
  - slug
  - image
  - gallery
depends_on:
  - product-catalog
  - blog-knowledge
requirement_docs:
  - requirements/current/content-data.md
---

# content-data

## 职责
站点当前有效的内容源。产品和博客页面都从这里读取静态业务数据，而不是从 CMS 或数据库读取。

## 不负责的范围
不负责页面布局、筛选交互、SEO 头部，也不负责邮件或 Worker 逻辑。

## 代码入口
- `src/data/allProducts.js`
- `src/data/blogArticles.js`
- `src/legacy/[id].astro.bak`

## 关键调用关系
- `allProducts.js` 提供产品列表、详情、图片路径、FAQ 和规格
- `blogArticles.js` 提供博客列表、分类、文章内容和关联产品
- `src/legacy/[id].astro.bak` 仍引用 `src/data/products.json`，但不在当前路由图里

## 数据与状态
- 当前产品数：65
- 当前博客文章数：25
- 当前博客分类数：6
- 产品 slug、文章 slug、图片路径都是强约束

## 外部依赖
- `public/images/**`
- `public/shots/**`
- `../products-data/original-images/**` stores archived JPG/PNG originals that should not be deployed
- `../products-data/original-videos/**` stores archived source videos that should not be deployed
- 本地文件系统图片命名

## 修改约束
- 新增/改名产品先改 `allProducts.js`
- 新增或修改产品详情页数据前，必须先读取 `products-data/面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet，并以目标 `Product ID` 行作为产品事实第一来源；图片目录只用于补充展示素材
- 新增产品必须符合当前 performance fabric 定位，不把 glitter leather、PU accessory、鞋材、手袋、工艺、玩具等退出定位产品写入当前主产品数据
- 新增产品必须同步写好 SEO 和采购字段：美国采购商搜索型 `metaTitle`、自然可读 H1/title、采购型 `metaDesc`、样品/定制/MOQ/库存信息、FAQ 和中美单位表达
- 新增博客先改 `blogArticles.js`
- 图片变更要同步检查线上 WebP 与归档原图是否对应；不要把已有 WebP 的 JPG/PNG 原图继续放在 `public`

## 验证方式
- `npm run build`
- `npm run validate:products`
- 手动核对引用图片和 slug 是否存在

## 常见问题
- 图片文件存在但路径拼错
- slug 改了但页面或导航没同步
- 误把 `products.json` 当成当前站点主数据源

REQ-DATA-008。三款使用各自 video/1.mp4，说明仅描述画面。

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
