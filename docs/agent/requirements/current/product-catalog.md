---
module: product-catalog
status: current
---

### REQ-PRODUCT-001：产品列表页仅展示当前定位相关产品
- 状态：active
- 当前规则：`/products/` 只展示 `performanceProducts` 中适用于 foil、holographic、iridescent、stretch、舞台服装、舞蹈服、表演服、Performance & Party Wear、舞台道具、背景布、活动装饰、泳装、cosplay、dresses、tops、formalwear、lingerie、mermaid skirts、Halloween costumes 和服装网眼里料的产品；glitter leather、PU accessory、鞋材、手袋、工艺、玩具等退出定位产品不得出现在产品卡片、推荐排序、产品总数、场景入口、筛选结果或询盘选择中。产品列表页不再展示应用场景入口，场景导航由独立应用页面承担。
- 验收条件：当前目录页展示 65 个公开产品；筛选、排序和总数均基于这 65 个产品；页面不出现鞋材、手袋、工艺或玩具等退出行业产品入口。
- 影响模块：`product-catalog`
- 代码路径：`src/data/allProducts.js`、`src/pages/products.astro`
- 测试路径：`npm run build`，手动检查 `/products/`
- 最后变更编号：CHG-20261226-005-catalog-samples-llms
- 待确认事项：无

### REQ-PRODUCT-002：每个公开产品生成独立静态详情页
- 状态：active
- 当前规则：`/products/[slug]` 通过 `getStaticPaths()` 为 `performanceProducts` 中每个公开产品生成静态页，按 REQ-PRODUCT-016 输出 Product、FAQPage 和 BreadcrumbList 各一份。
- 验收条件：每个公开产品 slug 都能打开对应详情页；退出行业产品不生成新页面并通过 `_redirects` 迁移；元数据与产品事实一致。
- 影响模块：`product-catalog`
- 代码路径：`src/pages/products/[slug].astro`、`src/components/ProductDetail.astro`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261226-001-product-json-ld
- 待确认事项：无

### REQ-PRODUCT-003：询盘入口必须带着产品上下文
- 状态：active
- 当前规则：产品卡片和详情页的询盘入口要把产品名或 SKU 传给询盘流程，方便 Worker 和表单保留上下文。
- 验收条件：从产品页按款发起询盘时，表单里能带上当前产品信息。移动端详情页固定询样报价栏和 WhatsApp 链接可独立点击，更多联系方式位于底栏右侧，隐藏通用询盘浮钮（原上移规则 superseded，见 REQ-SHELL-048）。
- 影响模块：`product-catalog`、`inquiry-forms`
- 代码路径：`src/pages/products.astro`、`src/components/ProductDetail.astro`
- 测试路径：手动从产品页打开询盘弹窗并提交
- 最后变更编号：CHG-20261231-008-mobile-buyer
- 待确认事项：无

### REQ-PRODUCT-004：指定产品图片按原始高度自然展示
- 状态：active
- 当前规则：`full-print-hot-stamping-spandex-milk-silk` 的 Product Details 第一张图需要横向占满整行，后续图片按默认一行两列展示；application 第三张图需要横向占满整行。
- 验收条件：该产品详情页中 Product Details 首图全宽、其余图片两列展示，application 第三张图跨满两列，图片按原始比例展示。
- 影响模块：`product-catalog`
- 代码路径：`src/components/ProductDetail.astro`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20260908-010-full-print-first-image-fullwidth
- 待确认事项：无

### REQ-PRODUCT-009：Full-Print 产品 detail 图片需连续编号
- 状态：active
- 当前规则：`full-print-hot-stamping-spandex-milk-silk` 的 Product Details 图片需要按 `1.jpg` 到 `6.jpg` 连续编号展示，并保持 WebP 配对。
- 验收条件：该产品 detail 图片连续编号、WebP 成对存在、详情页正常渲染。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`
- 测试路径：`npm run build`、`npm run validate:products`
- 最后变更编号：CHG-20260908-009-full-print-detail-renumber
- 待确认事项：无

### REQ-PRODUCT-010：指定产品颜色数标签需同步更新
- 状态：retired
- 当前规则：该规则仅保留历史追溯；`non-woven-glitter-fabric` 与 `sparkle-glitter-surface-solid-leather-fabric` 已退出公开产品集合，不再生成列表卡片或详情页。
- 验收条件：两个历史产品不出现在公开产品集合和构建路由中，旧地址返回404。
- 影响模块：`product-catalog`
- 代码路径：`src/data/allProducts.js`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20260923-006-retired-products-404
- 待确认事项：无

### REQ-PRODUCT-011：Coarse Glitter 产品需使用 CNAS 对外展示
- 状态：retired
- 当前规则：该规则仅保留历史追溯；`coarse-glitter-pu-hot-stamping-fabric-cma-certified` 已退出公开产品集合，不再生成首页、列表页或详情页入口。
- 验收条件：该历史产品不出现在公开产品集合和构建路由中，旧地址返回404。
- 影响模块：`product-catalog`
- 代码路径：`src/data/allProducts.js`、`src/pages/index.astro`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20260923-006-retired-products-404
- 待确认事项：无

### REQ-PRODUCT-012：退出行业产品不再公开展示
- 状态：active
- 当前规则：非表演服装定位的历史产品不进入当前目录、详情静态路由、首页、应用页相关推荐或询盘产品列表；没有明确同类替代页面的旧产品地址不做栏目首页重定向，直接返回站点404。
- 验收条件：构建产物中不生成退出行业产品详情页；`non-woven-glitter-fabric`、`rainbow-gradient-glitter-synthetic-leather`、`coarse-glitter-pu-hot-stamping-fabric-cma-certified` 和 `sparkle-glitter-surface-solid-leather-fabric` 的带斜杠及不带斜杠旧地址均不匹配重定向规则，并由站点返回404。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/pages/products/[slug].astro`、`public/_redirects`
- 测试路径：`npm run build`；检查旧地址重定向规则
- 最后变更编号：CHG-20260923-006-retired-products-404
- 待确认事项：历史产品原始图片暂不删除

### REQ-PRODUCT-013：Iridescent Laser Stretch Ice-Silk 产品颜色信息需准确
- 状态：active
- 当前规则：`iridescent-laser-hot-stamping-stretch-ice-silk` 只有 1 个标准颜色；详情页 `Specifications Table for B2B Buyers` 的 `Available Colors` 必须显示为 `1 standard color`。
- 验收条件：该产品详情页不再显示 `31 colors`，并显示 `1 standard color`；其他产品的颜色信息不受影响。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20260912-003-iridescent-laser-color-count
- 待确认事项：无

### REQ-PRODUCT-014：Holographic Foil Stretch Spandex 产品列表颜色标签需准确
- 状态：active
- 当前规则：`iridescent-gradient-laser-ice-silk` 的产品列表卡片颜色标签显示为 `19 colors`，并使用 `colorCount: 19` 参与颜色数量排序；详情页颜色信息继续显示 19 色。
- 验收条件：`/products/` 中该产品不再显示 `Standard Color`，而显示 `19 colors`；按颜色数量排序时使用 19。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/pages/products.astro`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20260913-004-holographic-color-badge
- 待确认事项：无

### REQ-PRODUCT-015：两款 Iridescent 产品颜色信息需准确
- 状态：active
- 当前规则：`plain-iridescent-laser-spandex-4-way-stretch` 和 `iridescent-laser-hot-stamping-stretch-ice-silk` 均只有 1 个标准颜色。两款产品的产品列表角标、颜色排序值和详情页 `Available Colors` 均显示为 `1 standard color`。
- 验收条件：这两款产品列表页不显示 `31 colors`；详情页和列表页均显示 `1 standard color`，其他产品颜色信息不受影响。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/pages/products.astro`、`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20260913-005-iridescent-color-count-correction
- 待确认事项：无

### REQ-PRODUCT-016：每个询盘型产品详情页输出一个 Product 实体
- 状态：active
- 当前规则：每页通过 Layout 输出一个 `Product`。以 canonical 为 `url`，追加 `#product` 作为 `@id`。名称与 H1 一致，SKU 取自产品数据，描述优先用 `shortIntro`，缺失时用 `metaDesc`。品牌为 Nixia Fabric，制造商引用 `https://nixiafabric.com/#organization`，类别为 Foil fabric。禁止输出 `offers`、`price`、`aggregateRating`、`review`。
- 图片与规格：主图后附 2 至 3 张细节图，专用细节图不足时使用同款色样或图库近照。材质优先取 `specTable` 的 Base Fabric，兼容 Base Material、Material 和 Composition。将 Width、Weight、Stretch、MOQ、Color、Pattern / Construction 中有值的行逐项输出为 `additionalProperty` 中的 PropertyValue。
- 验收条件：全部详情页 JSON-LD 均可解析，Product、FAQPage 和 BreadcrumbList 每页各一份。产品标识唯一，SKU、标题、规格及 canonical 与来源一致，图片均为绝对 URL 且在 `dist/` 中存在。
- 影响模块：`product-catalog`
- 代码路径：`src/components/ProductDetail.astro`、`src/pages/products/[slug].astro`、`src/layouts/Layout.astro`
- 测试路径：`npm run build` 后用 `node -e` 逐页解析 `dist/products/*/index.html` 的 JSON-LD 并核对产品数据和图片。
- 最后变更编号：CHG-20261226-001-product-json-ld
- 待确认事项：生产部署及正式域名验证已完成，Google Search Console 抓取状态待确认

### REQ-PRODUCT-017：H2013060105 公开产品页聚焦 Performance & Party Wear
- 状态：active
- 当前规则：`shiny-foil-4-way-stretch-knit-fabric` 是 H2013060105 的公开详情页，H1 使用 `Shiny Foil 4-Way Stretch Knit Fabric for Performance & Party Wear`，SEO 标题和描述按当前 B2B Performance & Party Wear 定位输出。页面应用重点为 Stage Costumes、Dancewear、Performance Wear、Concert Outfits、Party Wear、Festival Costumes、Performance Bodysuits，不把 Shoes、Bags、Crafts 或 Hair Accessories 作为主要应用。详情页不展示独立 `Product Description` 模块，避免和统一详情页模板的信息层级冲突。产品规格只能使用已确认的 H2013060105 数据：57"、150 GSM、MOQ 50m、30 colors、100% Polyester、高弹/4-way stretch、90S、Hot-stamping foil。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Ready Stock & Custom Development、Sample CTA 和 FAQ；CTA 带当前产品上下文进入现有询盘流程；页面主要定位不出现退出应用方向；规格不编造 Composition、Width、Weight、MOQ 或颜色信息；`Specifications Table for B2B Buyers` 前不出现 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/shiny-foil-4-way-stretch-knit-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：无

### REQ-PRODUCT-018：H2013060106 公开产品页聚焦舞台与活动装饰应用
- 状态：active
- 当前规则：`dense-dot-foil-suede-look-fabric` 是 H2013060106 的公开详情页，旧地址 `non-shedding-glitter-suede-look-laser-foil-fabric` 永久 301 重定向到新地址。H1 使用 `Dense Dot Foil Suede-Look Fabric`，标题下方描述使用已确认的 Soft suede-like base、subtle scattered metallic sparkles、wrinkle-resistant 和 flexible performance 文案，并将应用扩展为 evening dresses、fashion apparel、handbags、upholstery、stage decor 和 photo backdrops。详情页不展示独立 `Product Description` 模块。产品规格只能使用已确认数据：59"、130 GSM、MOQ 50m、16 colors、Slight Stretch、210T、75D*75DD、Foil、Foil embossing 和 Suede-look fabric；Availability 为 In-Stock，Stock Dispatch 为 3-5 days。
- 验收条件：详情页可生成并显示 Availability: In-Stock、Stock Dispatch: 3-5 days、Custom projects: MOQ 200m、Key Features、Recommended Applications、Why Choose、Ready Stock & Custom Development、Sample CTA 和 FAQ；详情图按内容顺序连续编号为 `x1`–`x12`，Application 拼图独立位于 `application/1`；PNG/JPG 原图保持无水印，主图首张 WebP 与 Application WebP 不加水印，其余主图和详情图 WebP 每张使用 3 个低透明度、逆时针 45 度倾斜域名水印。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013060106/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/dense-dot-foil-suede-look-fabric/`，并确认旧地址 301 到新地址
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：自定义项目的具体生产交期需按项目询价确认

### REQ-PRODUCT-019：H2013120102 公开产品页聚焦蓝紫渐变镭射弹力面料
- 状态：active
- 当前规则：`blue-purple-gradient-laser-foil-spandex-fabric` 是 H2013120102 的公开详情页，H1 使用 `Blue-Purple Gradient Laser Foil 4-Way Stretch Fabric`，SEO 标题、Meta Description、标题下方描述、应用和规格均以 `面料独立站产品数据.xlsx` 中 H2013120102 为准。详情页不展示独立 `Product Description` 模块。产品规格只能使用已确认数据：59"、180 GSM、MOQ 200m、1 standard color、4-way stretch、110T、120D*120D、Hot-stamping foil 和 98% Polyester 2% Spandex；库存为 Made to Order、交期按 REQ-PRODUCT-029，测试合规按项目确认。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；详情图按内容顺序连续编号为 `x1`–`x9`；Application 拼图独立位于 `application/1`；PNG/JPG 原图保持无水印，主图首张 WebP 与 Application WebP 不加水印，其余主图和详情图 WebP 每张使用 3 个低透明度、逆时针 45 度倾斜域名水印；`Specifications Table for B2B Buyers` 前不出现 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013120102/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/blue-purple-gradient-laser-foil-spandex-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：库存状态、批量交期和测试合规需按项目确认

### REQ-PRODUCT-020：新增公开产品必须自带美国买家 SEO 与采购参数
- 状态：active
- 当前规则：新增公开产品写入 `src/data/allProducts.js` 时必须同时完成产品定位、SEO 标题、详情页 H1、Meta Description、采购参数和 FAQ 的优化，不允许先新增再二次补 SEO。产品必须符合当前 performance fabric 定位；不符合定位的 glitter leather、PU accessory、鞋材、手袋、工艺、玩具等产品不得加入当前主产品数据。新增产品的 `metaTitle` 应使用美国采购商搜索习惯，优先表达 `holographic`、`iridescent`、`foil`、`stretch`、`spandex`、`knit`、`fabric`、应用场景和 `Wholesale Supplier`；`title`/H1 以买家识别的材质、效果、弹性和用途开头，不以内部工艺词或 slug 开头。`hot-stamping` 可作为工艺说明或规格项出现，但不作为主要搜索词。`metaDesc` 必须包含应用场景、wholesale/supplier 采购意图、样品/定制/库存/MOQ 等已确认事实。规格和 FAQ 中的 Width 必须只使用 inch 写法，例如 `59"`；MOQ 按 REQ-PRODUCT-042 使用米数：现货 50m，无现货 200m；未知字段必须写 `To be confirmed` 或省略，不能编造。
- 前置数据规则：新增或修改公开产品详情页必须先读取 `products-data/面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet，并以目标 `Product ID` 行作为标题、slug、SEO、应用、规格、MOQ、颜色和来源状态的第一数据源；图片只能补充素材展示，不得替代表格字段。`metaTitle` 优先使用表格中 `SEO Title`，`title`/H1 优先使用表格中 `English Product Name/H1`，`metaDesc` 必须以表格中 `Meta Description`、`Applications2`、规格、MOQ 和颜色政策为基础；未知字段才允许写 `To be confirmed`。
- 验收条件：新增产品在第一次提交时已经具备美国买家搜索习惯的 `metaTitle`、`metaDesc`、H1、采购型 FAQ、样品/定制/MOQ/库存信息和中美单位表达；`npm run validate:products` 与 `npm run build` 通过；公开目录和 sitemap 只包含当前定位产品。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/pages/products/[slug].astro`、`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：真实库存、MOQ、颜色数、测试合规和交期需以产品来源资料或业务确认信息为准

### REQ-PRODUCT-021：H2013090104 公开产品页聚焦彩虹圆点镭射针织面料
- 状态：active
- 当前规则：`rainbow-dot-laser-foil-knit-fabric` 是 H2013090104 的公开详情页，H1 使用 `Rainbow Dot Laser Foil Knit Fabric for Stage Costumes`，SEO 标题按美国采购商搜索习惯补充 `Wholesale Supplier`，标题下方描述、应用和规格以 `面料独立站产品数据.xlsx` 中 H2013090104 及业务确认信息为准。详情页不展示独立 `Product Description` 模块。产品规格只能使用已确认数据：59"、90 GSM、MOQ 50m、28 colors、stock dispatch 3-5 days / production 7-15 days、slight stretch、90S、hot-stamping foil、knit fabric 和 100% Polyester；测试合规未在来源数据确认时保持 to be confirmed。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Ready Stock & Custom Development、Sample CTA 和 FAQ；详情图按内容顺序连续编号为 `x1`–`x23`；PNG/JPG 原图保持无水印，主图首张 WebP 不加水印，其余主图和详情图 WebP 每张使用 3 个低透明度、逆时针 45 度倾斜域名水印；`Specifications Table for B2B Buyers` 前不出现 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013090104/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/rainbow-dot-laser-foil-knit-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：测试合规需按项目确认

### REQ-PRODUCT-022：产品列表 B2B 采购比较布局
- 状态：active
- 当前规则：卡片展示正式 SKU 和完整短标题，幅宽、克重与 MOQ 同排，成分或底布、弹力各占一行。仅 inStock 为真时左上角标记 In stock，其他款不标记供货状态。图片不重复克重。颜色与用途收在默认折叠的 Colors & uses，保留选样、询价和详情入口。供货状态仍用于筛选、排序及选样对比。材料值含百分比时，卡片显示 Composition，否则显示 Base Fabric。选样对比表沿用统一的 Composition / Base 行。≥1280px 四列，1121–1279px 三列，769–1120px 两列，其余单列。保留单款询盘和静态详情链接。目录可勾选 1–3 个公开款号，查看对比表并复用 RFQ 选样入口。My samples 在同源 localStorage 中仅保存最多三个公开 SKU，目录、详情、系列和应用页共享并按选择顺序对比。可从有清单的公共页头查看、移除、索样。仅当选中款式均在当前应用表内时自动预填该用途。单款入口不自动带入清单。提交失败保留，受理后只移除本次已提交的选样。
- 验收条件：65 个产品默认全部可见；搜索、分组筛选及清除可组合操作，默认按首次上线批次从新到旧排列，同批按提交顺序展示；375/390/768/1024/1440px 无横向溢出，材料与弹力可读；quote/sample 意图及产品上下文保留；既有响应式图片和预加载保留。
- 影响模块：`product-catalog`
- 代码路径：src/data/fabricTaxonomy.ts、src/lib/catalog.ts、`src/pages/products.astro`
- 测试路径：`npm run build`、`git diff --check`、本地浏览器响应式/筛选/RFQ 检查。
- 最后变更编号：CHG-20270101-028-stock-card
- 待确认事项：尚未部署；线上广告效果需发布后观察。

### REQ-PRODUCT-023：产品列表 List 视图图片与内容不得重叠
- 状态：active
- 当前规则：产品列表切换为 List 视图时，图片列使用明确的固定范围，产品内容列允许收缩但不得被图片覆盖；产品标题、规格、应用和 CTA 必须从图片右侧完整开始。
- 验收条件：桌面 List 视图中图片只占左侧图片列，标题与正文不被遮挡；平板和移动端继续按响应式单列规则显示；Grid 视图不受影响。
- 影响模块：`product-catalog`
- 代码路径：`src/pages/products.astro`
- 测试路径：`npm run build`；手动检查产品列表 Grid/List 视图
- 最后变更编号：CHG-20260918-001-products-list-image-overlap
- 待确认事项：无

### REQ-PRODUCT-024：产品卡片颜色数量与 MOQ 列对齐
- 状态：active
- 当前规则：产品卡片中的颜色数量与 MOQ 使用相同的两列规格网格，颜色数量从第二列左边界开始，不使用两端分布导致视觉偏移。
- 验收条件：Grid 和 List 视图中，颜色数量与 MOQ 左边界对齐；库存状态位于第一列；其他规格和 CTA 不受影响。
- 影响模块：`product-catalog`
- 代码路径：`src/pages/products.astro`
- 测试路径：`npm run build`；手动检查产品卡片 Grid/List 视图
- 最后变更编号：CHG-20260918-002-products-color-moq-alignment
- 待确认事项：无

### REQ-PRODUCT-025：产品详情页不显示复制产品链接按钮
- 状态：active
- 当前规则：所有产品详情页统一不显示 `Copy Product Link` 按钮，也不加载该按钮专用的复制事件、成功提示或样式；采购询盘、样品申请和 WhatsApp 联系入口继续保留。
- 验收条件：当前及后续通过公共 `ProductDetail` 组件生成的产品详情页均不出现复制产品链接按钮；页面不残留 `copy-product-link`、`rfq-toast` 或 `copy_product_link` 逻辑；其他 CTA 行为不受影响。
- 影响模块：`product-catalog`
- 代码路径：`src/components/ProductDetail.astro`
- 测试路径：`npm run build`；手动检查任一产品详情页 CTA 区域
- 最后变更编号：CHG-20260919-002-remove-product-copy-link
- 待确认事项：无

### REQ-PRODUCT-026：下一批产品必须经过真实资料筛选和用户确认
- 状态：active
- 当前规则：2026-09-19 至 2026-10-19 的下一批产品准备工作必须先盘点工厂供货、寄样、报价、规格、MOQ、交期、应用和素材，建立 3–5 款候选产品的优先级表，并区分 `可立即上架`、`待补资料`、`暂不上架`。候选必须对照 Search Console 查询、美国采购场景和现有公开产品完成搜索价值、询盘价值与定位去重。未知字段不得从同类产品推断。两个尚未满足正式上架条件的产品继续等待。只有获得用户明确确认的产品才能进入 `allProducts.js`、图片处理和页面制作。
- 验收条件：候选表记录每款产品的真实来源、缺失字段、差异说明和状态；未获用户确认时不新增产品数据、图片目录或页面；经确认产品发布后逐项检查 Search Console 索引、GA4 `product_view` 和 RFQ 产品/SKU 归因。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`docs/agent/workflows/next-product-candidate-plan.md`；经确认后才涉及 `src/data/allProducts.js`、`public/images/products/**` 和产品静态路由
- 测试路径：计划阶段检查候选表与资料来源；实施阶段运行 `npm run validate:products`、`npm run build`，并执行单款发布后检查
- 最后变更编号：CHG-20260919-004-next-product-candidate-plan
- 待确认事项：候选产品的工厂供货、样品、报价、交期、完整素材和 Search Console 数据需由用户或业务资料确认

### REQ-PRODUCT-027：H2013060104 公开产品页聚焦双层褶皱烫金针织面料
- 状态：active
- 当前规则：`double-layer-pleated-foil-knit-fabric` 是 H2013060104 的公开详情页，H1 使用 `Double-Layer Pleated Foil Knit Fabric for Performance Skirts`，SEO 标题按美国采购商搜索习惯聚焦 `Pleated Foil Knit Fabric` 与 `Performance Skirt Supplier`。产品规格以 `面料独立站产品数据.xlsx` 中 H2013060104 和用户上传图片为准，只使用已确认数据：58"、200 GSM、MOQ 200m、18 colors、slight stretch、90S、hot-stamping foil、double-layer pleated knit fabric、95% Polyester 5% Spandex。库存为 Made to Order，交期按 REQ-PRODUCT-029；密度和测试合规未确认时保持 `To be confirmed` 或报价确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013060104/main/a1.webp` 至 `a5.webp`；详情图读取 `x4.webp` 至 `x13.webp` 及 `x111.webp` 至 `x113.webp`；PNG 原图归档到 `products-data/original-images/images/products/H2013060104/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013060104/`、`products-data/original-images/images/products/H2013060104/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/double-layer-pleated-foil-knit-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：库存状态、批量交期、密度和测试合规需按项目确认；上线后需要复查 Search Console 索引、GA4 `product_view` 和 RFQ 产品归因

### REQ-PRODUCT-028：H2013060102 公开产品页聚焦彩虹条纹四面弹烫金面料
- 状态：active
- 当前规则：`rainbow-stripe-foil-4-way-stretch-fabric` 是 H2013060102 的公开详情页，H1 使用 `Rainbow Stripe Foil 4-Way Stretch Fabric for Stage Costumes`，SEO 标题聚焦 `Rainbow Stripe Foil 4-Way Stretch Fabric` 与 `Wholesale Supplier`。产品规格以 `面料独立站产品数据.xlsx` 中 H2013060102 和用户上传图片为准，只使用已确认数据：59"、180 GSM、MOQ 200m、2 colors、4-way stretch、80T、300D*10S、hot-stamping foil、full-print effect 和 95% Polyester 5% Spandex。库存为 Made to Order，样品与生产交期按 REQ-PRODUCT-029，包装按统一规则；贸易条款和测试合规未确认时保持 `To be confirmed` 或项目报价确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013060102/main/a1.webp` 至 `a5.webp`；详情图连续读取 `x1.webp` 至 `x7.webp`；应用拼图独立读取 `application/1.webp`；PNG 原图归档到 `products-data/original-images/images/products/H2013060102/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；应用图不加水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013060102/`、`products-data/original-images/images/products/H2013060102/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/rainbow-stripe-foil-4-way-stretch-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：样品、交期、库存和包装执行当前统一规则；贸易条款和测试合规按项目确认；上线后需要复查 Search Console 索引、GA4 `product_view` 和 RFQ 产品归因

### REQ-PRODUCT-029：产品页统一展示生产交期
- 状态：active
- 当前规则：所有产品详情页在 REQ-PRODUCT-069 决策条中显示 `LEAD TIME` 和 `7-15 days production`。B2B 表的 `Lead Time` 明确为生产 7–15 天，现货款另有 `Stock Dispatch` 3–5 天（订单与库存确认后）。Full-Print 精简正文和产品 FAQ 同步区分现货发货、按需生产及另计的运输时间。现货标准布样免费、准备 1–3 工作日；定制样收费、准备 3–5 自然日。
- 验收条件：65 款产品按上述规则展示；现货发货 3–5 天与生产 7–15 天不再写作工作日，不保留 ≤500m 的 1–3 工作日特例；定制样明确 calendar days；库存状态、URL、MOQ 与贸易条款保持。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/components/ProductDetail.astro`、`src/data/allProducts.js`、`src/pages/products.astro`
- 测试路径：`npm run validate:products`、`npm run build`，抽查待确认库存和现货产品详情页及 `/products/`
- 最后变更编号：CHG-20261225-001-product-decision-bar
- 待确认事项：具体订单的运费、排期和贸易条款按报价确认；站点数据 specs.leadTime 与 Bulk Lead time 同步为生产 7–15 天，历史原值只保留在历史变更中；原始工作簿不修改

### REQ-PRODUCT-030：H2013090101 公开产品页聚焦全息蛇皮纹弹力面料
- 状态：active
- 当前规则：`holographic-snakeskin-stretch-fabric` 是 H2013090101 的公开详情页，H1 使用 `Laser Foil Snakeskin Stretch Fabric`，SEO 标题聚焦 `Holographic Snakeskin Stretch Fabric` 与 `Swimwear & Dancewear`。产品规格以 `面料独立站产品数据.xlsx` 中 H2013090101 和用户提供图片为准，只使用已确认数据：58"、160 GSM、MOQ 200m、70 colors、slight stretch、90S 和 92% Polyester 8% Spandex。库存为 Made to Order，样品和交期按 REQ-PRODUCT-029；密度、后整理、花型结构和测试合规未确认时保持 `To be confirmed` 或项目报价确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013090101/main/1.webp`、`2.webp`、`a1.webp`、`a2.webp`、`a3.webp`；详情图读取 `1.webp` 至 `8.webp`；PNG/JPG 原图归档到 `products-data/original-images/images/products/H2013090101/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个分散、不重叠、低透明度、逆时针 45 度倾斜域名水印；所有公开 WebP 单张低于 500 KB；没有独立 application 素材时不生成虚构应用图；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013090101/`、`products-data/original-images/images/products/H2013090101/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/holographic-snakeskin-stretch-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：密度、后整理、花型结构、测试合规和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-031：H2013120101 公开产品页聚焦彩虹幻彩金属箔四面弹面料
- 状态：active
- 当前规则：`rainbow-iridescent-laser-foil-nylon-spandex-fabric` 是 H2013120101 的公开详情页，标题及相关命名以用户 2026-10-12 的纠正为准，其余产品事实必须以 `面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet 中 H2013120101 行为准。H1 使用 `Rainbow Iridescent Foil 4-Way Stretch Spandex Fabric`，SEO 数据标题使用 `Rainbow Iridescent Foil 4-Way Stretch Spandex`，站点自动追加品牌后缀以保持总长度不超过 60 字符，Meta Description、正文、图片 alt、标签、FAQ 和 CTA 同步去除错误的 Laser / Nylon 命名，底材使用已确认的 Polyester-Spandex；应用和规格以表格为准。保留现有 slug 和图片路径以兼容已收录链接。产品规格只能使用已确认数据：59"、180 GSM、MOQ 50m、15 colors、4-way stretch、110T、75D*70D、hot-stamping foil、hot-stamping foil construction 和 92% Polyester 8% Spandex。库存以用户 2026-10-21 确认为有现货（inStock: true，In-Stock），采用免费现货样品政策；不将 15 色全部视为已确认库存色。测试合规和贸易条款未在来源数据确认时保持 `To be confirmed` 或项目确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Ready Stock & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013120101/main/a1.webp` 至 `a5.webp`；详情图连续读取 `x1.webp` 至 `x12.webp`；应用拼图独立读取 `application/1.webp`；PNG 原图归档到 `products-data/original-images/images/products/H2013120101/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；应用图不加水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013120101/`、`products-data/original-images/images/products/H2013120101/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/rainbow-iridescent-laser-foil-nylon-spandex-fabric/`
- 最后变更编号：CHG-20261021-008-h2013120101-in-stock
- 待确认事项：测试合规、贸易条款和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-032：H2013120103 公开产品页聚焦渐变彩虹点箔针织提花面料
- 状态：active
- 当前规则：`gradient-rainbow-dot-foil-knit-fabric` 是 H2013120103 的公开详情页，产品事实必须以 `面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet 中 H2013120103 行为准。H1 使用 `Gradient Rainbow Dot Foil Knit Fabric for Stage Costumes`，SEO 标题使用 `Gradient Rainbow Dot Foil Knit Fabric for Stage Costumes | Nixia Fabric`，Meta Description、应用和规格均以表格为准。产品规格只能使用已确认数据：59"、90 GSM、MOQ 200m、15 colors、slight stretch、30D、hot-stamping foil、knit jacquard 和 92% Polyester 8% Spandex。库存为 Made to Order；密度、测试合规和贸易条款未在来源数据确认时保持 `To be confirmed` 或项目确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013120103/main/a1.webp` 至 `a5.webp`；详情图连续读取 `x1.webp` 至 `x11.webp`；应用拼图独立读取 `application/1.webp` 和 `application/2.webp`；PNG 原图归档到 `products-data/original-images/images/products/H2013120103/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；应用图不加水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013120103/`、`products-data/original-images/images/products/H2013120103/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/gradient-rainbow-dot-foil-knit-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：密度、库存状态、测试合规、贸易条款和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-033：H2013120104 公开产品页聚焦彩虹指纹点箔冰丝针织面料
- 状态：active
- 当前规则：`rainbow-fingerprint-dot-foil-ice-silk-fabric` 是 H2013120104 的公开详情页，产品事实必须以 `面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet 中 H2013120104 行为准。H1 使用 `Rainbow Fingerprint Dot Foil Stretch Knit Fabric`，SEO 标题使用 `Rainbow Fingerprint Dot Foil Ice Silk Stretch Knit Fabric | Nixia Fabric`，Meta Description、应用和已确认特点均以表格为准。产品规格只能使用已确认数据：57"、150 GSM、MOQ 200m、4-way stretch、30s、hot-stamping foil、hot-stamping foil construction 和 98% Polyester 2% Spandex。库存为 Made to Order；颜色数量、密度、测试合规和贸易条款未在来源数据确认时保持 `To be confirmed` 或项目确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013120104/main/a1.webp` 至 `a5.webp`；详情图连续读取 `x1.webp` 至 `x14.webp`；应用拼图独立读取 `application/1.webp`；PNG 原图归档到 `products-data/original-images/images/products/H2013120104/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；应用图不加水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013120104/`、`products-data/original-images/images/products/H2013120104/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/rainbow-fingerprint-dot-foil-ice-silk-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：颜色数量、密度、库存状态、测试合规、贸易条款和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-034：H2013120105 公开产品页聚焦全息鱼鳞牛奶丝四面弹面料
- 状态：active
- 当前规则：`holographic-mermaid-scale-milk-silk-stretch-fabric` 是 H2013120105 的公开详情页，产品事实必须以 `面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet 中 H2013120105 行为准。H1 使用 `Holographic Mermaid Scale Milk Silk 4-Way Stretch Fabric`，SEO 标题使用 `Holographic Mermaid Scale Milk Silk 4-Way Stretch Fabric for Stage Costumes | Nixia Fabric`，Meta Description、应用和规格均以表格为准。产品规格只能使用已确认数据：59"、180 GSM、MOQ 200m、11 colors、high stretch / 4-way stretch、86T、hot-stamping foil mermaid-scale pattern 和 92% Polyester 8% Spandex。库存为 Made to Order；纱支、测试合规和贸易条款未在来源数据确认时保持 `To be confirmed` 或项目确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA 和 FAQ；主图读取 `public/images/products/H2013120105/main/a1.webp` 至 `a5.webp`；详情图连续读取 `x1.webp` 至 `x9.webp`；没有独立 application 素材时不生成虚构应用图；PNG 原图归档到 `products-data/original-images/images/products/H2013120105/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图和详情图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013120105/`、`products-data/original-images/images/products/H2013120105/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/holographic-mermaid-scale-milk-silk-stretch-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：纱支、库存状态、测试合规、贸易条款和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-035：H2013120107 产品页统一使用海外采购商易懂定位
- 状态：active
- 当前规则：`iridescent-laser-hot-stamping-stretch-ice-silk` 保持现有 URL，但产品 H1 统一为 `Iridescent Laser Foil 4-Way Stretch Fabric`，不再把 `Ice-Silk` 或 `Hot-Stamping` 放在核心产品名称中。页面明确展示 `95% Polyester 5% Spandex` 和 `4-Way Stretch`，产品列表卡片 Material 只展示一份数据源成分文本 `95% Polyester 5% Spandex`；该产品 MOQ 显示为 `50m`，Lead Time 显示为 `7-15 days` / `production`；应用聚焦 `Stage Costumes`、`Performance Wear`、`Dancewear`、`Party Wear` 和 `Show Costumes`。产品页及首页对应产品卡片不得使用 Glitter、Shoes & Bags、Footwear 或 Synthetic Leather 等旧定位内容。
- 前置数据与确认：产品对应 `H2013120107`；`Independent Site Product Data` sheet 提供产品英文名，95% Polyester 5% Spandex、4-way stretch 及五类应用由用户本次确认后写入公开字段。
- 验收条件：详情页 H1、Meta、描述、规格、FAQ、应用和首页产品卡片均使用新定位；产品列表卡片 Material 不重复拼接成分文本，并显示为 `95% Polyester 5% Spandex`；产品列表 MOQ 显示 `50m`、详情页显示 `50m`；详情页 Lead Time 显示为 `7-15 days` / `production`；详情页核心文案不出现旧的 Ice-Silk 核心命名或退出行业应用；询盘上下文使用 `H2013120107`。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/pages/index.astro`、`src/pages/products.astro`、`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`，检查 `/products/iridescent-laser-hot-stamping-stretch-ice-silk/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：宽度、克重、颜色、库存和测试合规继续按现有业务资料与报价确认

### REQ-PRODUCT-036：H2015030102 公开产品页聚焦金色彩虹金属箔尼龙氨纶四面弹面料
- 状态：active
- 当前规则：`gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric` 是 H2015030102 的公开详情页，产品事实必须以 `面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet 中 H2015030102 行为准。H1 使用 `Gold Rainbow Gradient Metallic Foil 4-Way Stretch Fabric`，SEO 标题使用 `Glitter Holographic Foil Nylon Spandex Swimsuit Bikini Fabric | Nixia Fabric`，应用和规格均以表格为准。产品规格只能使用已确认数据：59"、200 GSM、MOQ 50m、41 stock colors or customized colors、4-way stretch、40D*40D、foil finish、foil construction 和 80% Nylon 20% Spandex。测试合规和贸易条款未在来源数据确认时保持 `To be confirmed` 或项目确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Ready Stock & Custom Development、Sample CTA、FAQ 和 Color Options；主图读取 `public/images/products/H2015030102/main/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric-main-1.webp` 至 `main-4.webp`；色卡读取 17 张 WebP 色卡作为 SKU Color Gallery；JPG 原图归档到 `products-data/original-images/images/products/H2015030102/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；色卡 WebP 不加水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2015030102/`、`products-data/original-images/images/products/H2015030102/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：测试合规、贸易条款和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-037：H2015030101 公开产品页聚焦幻彩金属箔尼龙氨纶四面弹面料
- 状态：active
- 当前规则：`iridescent-mystic-metallic-foil-nylon-spandex-fabric` 是 H2015030101 的公开详情页，产品事实必须以 `面料独立站产品数据.xlsx` 的 `Independent Site Product Data` sheet 中 H2015030101 行为准。H1 使用 `Iridescent Mystic Metallic Foil Nylon Spandex Fabric`，SEO 标题使用 `Shiny Metallic Foil 4 Way Stretch Nylon Spandex Fabric | Nixia Fabric`，应用和规格均以表格为准。产品规格只能使用已确认数据：59"、200 GSM、MOQ 200m、18 colors or customization、4-way stretch、40D*40D、foil finish、foil construction 和 80% Nylon 20% Spandex。库存状态、测试合规和贸易条款未在来源数据确认时保持 `Made to Order`、`To be confirmed` 或项目确认表述。
- 验收条件：详情页可生成并显示 Key Features、Recommended Applications、Why Choose、Made-to-Order & Custom Development、Sample CTA、FAQ 和 Color Options；主图读取 `public/images/products/H2015030101/main/iridescent-mystic-metallic-foil-nylon-spandex-fabric-main-1.webp` 至 `main-5.webp`；色卡读取 18 张 WebP 色卡作为 SKU Color Gallery；JPG 原图归档到 `products-data/original-images/images/products/H2015030101/`，线上目录只保留 WebP 展示图；主图首张 WebP 不加水印，其余主图 WebP 添加 3 个低透明度、逆时针 45 度倾斜域名水印；色卡 WebP 不加水印；`Specifications Table for B2B Buyers` 前不出现独立 `Product Description` 模块。
- 影响模块：`product-catalog`、`content-data`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2015030101/`、`products-data/original-images/images/products/H2015030101/`
- 测试路径：`npm run validate:products`、`npm run build`，手动检查 `/products/iridescent-mystic-metallic-foil-nylon-spandex-fabric/`
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：库存状态、测试合规、贸易条款和上线后 Search Console/GA4/RFQ 归因需按项目确认

### REQ-PRODUCT-005：重点产品 H2013090102 聚焦 Iridescent Spandex 搜索意图
- 状态：active
- 当前规则：`plain-iridescent-laser-spandex-4-way-stretch` 详情页产品标题为 `Iridescent Spandex Laser Foil 4-Way Stretch Fabric`，SEO 标题为 `Iridescent Spandex Fabric | 4-Way Stretch Foil Supplier`，用于承接美国 GSC 中接近当前方向的 `iridescent lycra` / `iridescent spandex fabric` 搜索意图。SKU 保持 `H2013090102`，图片统一读取 `public/images/products/H2013090102/`；详情页轮播图右上角的 `WHOLESALE` 标签需使用深蓝底、白色文字，并保持与站点 logo 图标一致的品牌感。
- 验收条件：该产品详情页 H1 显示 `Iridescent Spandex Laser Foil 4-Way Stretch Fabric`；`Product Name / SKU` 显示 `Iridescent Spandex Laser Foil 4-Way Stretch Fabric / H2013090102`；meta title 包含 `Iridescent Spandex Fabric`；图片从 `H2013090102` 目录读取；轮播角标显示为深蓝色背景与白字，视觉上与 header logo 的深蓝白字风格一致。
- 影响模块：`product-catalog`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`public/images/products/H2013090102/`
- 测试路径：`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20260920-001-us-search-baseline-seo-focus
- 待确认事项：无

### REQ-PRODUCT-006：Rainbow Gradient 产品标题与图片素材需同步更新
- 状态：retired
- 当前规则：该规则仅保留历史追溯；`rainbow-gradient-glitter-synthetic-leather` 已退出公开产品集合，不再生成列表页或详情页入口。
- 验收条件：该历史产品不出现在公开产品集合和构建路由中，旧地址返回404。
- 影响模块：`product-catalog`
- 代码路径：`src/data/allProducts.js`、`src/pages/products/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:products`
- 最后变更编号：CHG-20260923-006-retired-products-404
- 待确认事项：无

### REQ-PRODUCT-007：Sparkle 产品 detail 与 application 图片需同步更新
- 状态：retired
- 当前规则：该规则仅保留历史追溯；`sparkle-glitter-surface-solid-leather-fabric` 已退出公开产品集合，不再生成详情页。
- 验收条件：该历史产品不出现在公开产品集合和构建路由中，旧地址返回404。
- 影响模块：`product-catalog`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`
- 测试路径：`npm run build`、`npm run validate:products`
- 最后变更编号：CHG-20260923-006-retired-products-404
- 待确认事项：无

### REQ-PRODUCT-008：Sparkle 图片目录需统一连续编号并补齐 WebP
- 状态：retired
- 当前规则：该规则仅保留历史追溯；`sparkle-glitter-surface-solid-leather-fabric` 已退出公开产品集合，其历史图片目录不再参与公开页面构建。
- 验收条件：该历史产品不出现在公开产品集合和构建路由中，旧地址返回404。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/components/ProductDetail.astro`
- 测试路径：`npm run build`、`npm run validate:products`
- 最后变更编号：CHG-20260923-006-retired-products-404
- 待确认事项：无

### REQ-PRODUCT-038：第一批公开页面 SEO 元数据长度与主题校验
- 状态：active
- 当前规则：公开产品、产品列表、应用、博客和工厂页面的生成 title 控制在 60 个字符以内，meta description 控制在 160 个字符以内。产品 SEO title 必须与页面 H1 和实际产品主题一致；H2015030102 使用 `Gold Rainbow Metallic Foil Stretch Fabric | Nixia Fabric`，H2015030101 使用 `Iridescent Mystic Metallic Foil Fabric | Nixia Fabric`。
- 验收条件：生成 sitemap 中所有可索引页面通过 title/description 长度扫描；两个目标产品不存在旧产品主题 title；产品正文、H1、图片和样式不因元数据修复而改变。
- 影响模块：`product-catalog`、`site-shell`、`blog-knowledge`
- 代码路径：`src/data/allProducts.js`、`src/data/blogArticles.js`、`src/pages/products.astro`、`src/pages/applications/[slug].astro`、`src/pages/applications/index.astro`、`src/pages/factory.astro`
- 测试路径：`npm run build`、`npm run validate:products`、生成 sitemap 页面元数据扫描
- 最后变更编号：CHG-20261006-002-seo-metadata-first-batch
- 待确认事项：部署后需在 Google Search Console 观察摘要和查询点击率变化

### REQ-PRODUCT-039：产品页与应用页建立双向主题集群并提供差异化采购决策
- 状态：active
- 当前规则：应用页通过推荐材料链接到对应产品详情页；产品详情页必须根据产品用途回链到相关应用指南，形成产品与应用之间的双向主题集群。每个公开产品页同时提供至少两条针对该产品材质、表面效果、结构、用途、颜色、MOQ 或样品审批条件的独立采购决策内容，不使用所有相近产品通用的泛化卖点替代。
- 验收条件：公开产品页的应用集群链接不指向已移除或不存在的应用页；采购决策内容与当前产品事实一致，不新增未经确认的性能承诺。
- 影响模块：`product-catalog`、`site-shell`、`content-data`
- 代码路径：`src/components/ProductDetail.astro`、`src/data/applicationClusters.js`、`src/data/productDecisionGuides.js`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:products`，检查所有产品页和应用页的互链及生成内容
- 最后变更编号：CHG-20261006-003-topic-cluster-buyer-decisions
- 待确认事项：部署后观察应用页与产品页的自然搜索入口和页面路径表现

### REQ-PRODUCT-040：产品目录全端特性筛选
- 状态：active
- 当前规则：默认按首次上架批次倒序展示全部产品，可按现货或最低 MOQ 优先排列。同组多选取并集，组间与多词搜索取交集。用途分八组并可展开细项，另有表面效果、供货、弹力、克重、纤维、底布。只依据已知规格分类，不推断弹性或换算未标明面积的盎司。≤968px 使用筛选抽屉。计数、移除条件及零结果恢复同步。清空筛选恢复默认排序，保留选样。不生成筛选 URL。
- 验收条件：65 个产品默认全部可见；搜索、七类筛选及排序可组合操作，默认按首次上线批次从新到旧排列，同批按提交顺序展示；375/390/768/1024/1440px 无横向溢出，材料与弹力可读；quote/sample 意图及产品上下文保留；既有响应式图片和预加载保留。
- 影响模块：`product-catalog`
- 代码路径：src/data/fabricTaxonomy.ts、src/lib/catalog.ts、`src/pages/products.astro`
- 测试路径：`npm run build`、`git diff --check`、本地浏览器响应式/筛选/RFQ 检查。
- 最后变更编号：CHG-20261231-003-catalog-filters
- 待确认事项：尚未部署；线上广告效果需发布后观察。

### REQ-PRODUCT-041：公开产品 Weight 单位统一使用 GSM
- 状态：active
- 当前规则：公开产品规格、产品列表卡片、产品详情页、产品相关采购决策文案和博客中的产品参考规格，Weight 单位统一展示为 `GSM`，不得使用旧的每平方米克重符号写法。
- 验收条件：主产品数据、旧版产品摘要数据、产品决策文案和公开博客产品参考规格中不再出现旧的每平方米克重符号写法；列表页和详情页 Weight 字段显示 `GSM`。
- 影响模块：`product-catalog`、`content-data`、`blog-knowledge`
- 代码路径：`src/data/allProducts.js`、`src/data/products.json`、`src/data/productDecisionGuides.js`、`src/data/blogArticles.js`
- 测试路径：扫描公开数据、页面、组件和当前需求文档中的旧 Weight 单位写法；`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20261011-024-product-weight-gsm-unit
- 待确认事项：历史备份文件和站外 outreach 计划文档不属于当前公开页面展示链路，暂不要求同步。

### REQ-PRODUCT-042：全站 MOQ 按库存状态使用米数
- 状态：active
- 当前规则：以现有 `inStock` 状态为准：所有现货产品的规格表、对比表、详情参数、描述、FAQ、SEO 与 llms.txt 仅使用 `50m`；无现货/按需生产产品使用 `200m`。首页、列表和相关产品卡显示现货 `50m`、无现货 `200m`。特殊定制项目根据底布、烫印效果、颜色和图案开发要求单独确认；不得增加未经确认的颜色或图案维度起订门槛。博客产品引用、旧版摘要与询盘示例同步；不改变库存状态，不再自动换算为 yd。最新用户指令覆盖原始产品表的旧 MOQ，原始表不修改。
- 验收条件：65 款产品中 10 款现货、55 款无现货；参数、描述、B2B 表、FAQ、元数据及推荐内容无旧 MOQ 冲突；非 MOQ 的宽度、卷长和数量换算不受影响。
- 影响模块：`product-catalog`、`content-data`
- 代码路径：`src/data/allProducts.js`、`src/data/products.json`、`src/data/productDecisionGuides.js`、`src/data/blogArticles.js`、`src/pages/index.astro`、`src/pages/products.astro`、`src/components/ProductDetail.astro`、`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`
- 测试路径：定向文本扫描、`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20270102-002-stock-moq
- 待确认事项：无

### REQ-PRODUCT-043：公开产品 Width 只使用 inch 写法
- 状态：active
- 当前规则：公开产品规格、产品列表卡片、产品详情页、RFQ 产品上下文、旧版产品摘要数据和公开博客中的产品参考规格，Width 统一只展示 inch 写法，例如 `59"`、`58"`、`57"`、`55"`；不得再展示厘米与英寸并列的宽度写法。
- 验收条件：主产品数据、旧版产品摘要数据、产品详情页和公开博客产品参考规格中不再出现厘米与英寸并列的 Width；列表页、详情页和 RFQ 产品上下文中的 Width 显示为 `59"` 等 inch-only 格式。
- 影响模块：`product-catalog`、`content-data`、`blog-knowledge`
- 代码路径：`src/data/allProducts.js`、`src/data/products.json`、`src/data/blogArticles.js`、`docs/agent/modules/product-catalog.md`
- 测试路径：扫描公开数据、页面、组件和当前需求文档中的旧 Width 单位写法；`npm run validate:products`、`npm run build`
- 最后变更编号：CHG-20261011-027-product-width-inch-only
- 待确认事项：历史备份文件和站外 outreach 计划文档不属于当前公开页面展示链路，暂不要求同步。

### REQ-PRODUCT-044：B2B Specifications Table 避免重复生产交期行
- 状态：active
- 当前规则：所有公开产品详情页的 `Specifications Table for B2B Buyers` 只保留一行生产 `Lead Time`，删除重复的全大写 `LEAD TIME` 行；现货款按 REQ-PRODUCT-029 另列 `Stock Dispatch`，两者含义不同。页面其他位置的交期卡片、FAQ 和采购说明继续按现有规则展示。
- 验收条件：所有产品详情页的 B2B Specifications Table 中保留一行 `Lead Time`，不存在重复的 `LEAD TIME` 行；详情页其他交期展示不受影响。
- 影响模块：`product-catalog`
- 代码路径：`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`，检查生成的产品详情页 HTML
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：无

### REQ-PRODUCT-045：公开成分比例不使用斜杠分隔
- 状态：active
- 当前规则：公开页面中的成分比例统一不使用 `/` 分隔，写作 `95% Polyester 5% Spandex`、`98% polyester 2% spandex`、`80% Nylon 20% Spandex`。该规则适用于产品数据、首页产品卡片、产品详情页、产品目录页和公开博客正文中的成分描述。
- 验收条件：`src` 中不再出现带斜杠的百分比成分写法；成分比例真实值不变；历史变更记录可保留旧引用。
- 影响模块：`product-catalog`、`content-data`、`blog-knowledge`、`site-shell`
- 代码路径：`src/data/allProducts.js`、`src/pages/index.astro`、`src/data/blogArticles.js`
- 测试路径：定向文本扫描、`npm run build`
- 最后变更编号：CHG-20261011-032-composition-format-no-slash
- 待确认事项：无

### REQ-PRODUCT-046：B2B MOQ 与库存规则一致
- 状态：active
- 当前规则：所有产品详情页 B2B Specifications Table 的 MOQ 行与产品规格一致：有现货 `50m`，无现货 `200m`；不再用定制 MOQ 待确认文案覆盖已确认门槛。
- 验收条件：65 个详情页的 B2B MOQ 与产品参数一致。
- 影响模块：`product-catalog`
- 代码路径：`src/components/ProductDetail.astro`
- 测试路径：`npm run validate:products`、`npm run build`，检查生成的产品详情页 HTML
- 最后变更编号：CHG-20270102-002-stock-moq
- 待确认事项：无

### REQ-PRODUCT-047：移动端产品卡片库存提示样式统一
- 状态：active
- 当前规则：产品列表页移动端产品卡片中的 `Free swatch card available` 提示，字体、字号、行高和字重与同一卡片中的 `In-Stock` 文本保持一致；桌面端和产品详情页不受影响。
- 验收条件：移动端产品卡片中库存提示与 `In-Stock` 使用相同的文字尺寸和字重；库存提示颜色及其他卡片布局保持不变。
- 影响模块：`product-catalog`
- 代码路径：`src/pages/products.astro`
- 测试路径：`npm run build`；手动检查 `/products/` 移动端卡片
- 最后变更编号：CHG-20261011-034-mobile-swatch-note-style
- 待确认事项：无

### REQ-PRODUCT-048：移动端产品页 Hero 优点两列展示
- 状态：active
- 当前规则：产品列表页移动端 Hero 下方的四个采购优点以两列两行展示；桌面端继续使用原有横向排列。
- 验收条件：移动端产品页 Hero 中四个优点不再逐行排列，而是同一行展示两个；四项文案完整可见，桌面端布局不变。
- 影响模块：`product-catalog`
- 代码路径：`src/pages/products.astro`
- 测试路径：`npm run build`；手动检查 `/products/` 移动端布局
- 最后变更编号：CHG-20261011-035-mobile-products-hero-facts-grid
- 待确认事项：无

### REQ-PRODUCT-049：舞蹈服落地页收敛到三款选样路径
- 状态：active
- 当前规则：`/applications/dancewear-fabric-supplier/` 保留 URL、标题、canonical 和 BreadcrumbList，不展示可视 Breadcrumb。首屏说明三种效果及采购范围，主 CTA 定位到选样区；首屏之后只展示 REQ-PRODUCT-062 的三款，不再重复旧四款推荐、八款产品网格、通用场景及采购比较表。保留样品检验建议、相关指南和 FAQ。舞服页在验样确认段后补充定制开发条件和样品政策。第四条 FAQ 汇总现货 50 m、定制或按需生产 200 m 的起订量及布样安排。
- 验收条件：首屏有三个采购标签和一个选样入口。三款可在同一张表查看规格、进入详情和勾选。选样说明链接至弹力回弹、舞蹈服里布与遮透、烫金面料缝后测试三篇指南。其他应用页结构和单品询盘可用。三款选样表及原三问保留，新增 minimum order 问答，四问与 FAQPage 一致。标准现货布样免费，准备 1–3 工作日；定制样收费，准备 3–5 自然日。国际运费由买家承担。原发货及生产周期只在原段落说明。
- 影响模块：`product-catalog`、`inquiry-forms`
- 代码路径：`src/pages/applications/[slug].astro`、`src/components/DancewearSampleGuide.astro`
- 测试路径：构建、手机及桌面浏览检查
- 最后变更编号：CHG-20261227-002-dancewear-moq-faq
- 待确认事项：无

### REQ-PRODUCT-050：Full-Print 产品采购详情样板
- 状态：active
- 当前规则：仅 `full-print-hot-stamping-spandex-milk-silk` 使用精简采购详情；产品显示标题为 `Metallic Foil 4-Way Stretch Fabric for Swimwear`，保留原slug；主图库仅保留图1至图5，已删除的图6、图7不再配置；详情图保持原配置。首屏介绍按面料与工艺、160 GSM及59英寸规格、四面弹与光泽特点、客户应用、22种现货色与定制颜色的顺序描述；规格摘要不显示SKU。首屏展示用途、幅宽、克重、颜色、MOQ与生产交期，分别提供带产品上下文的 quote/sample RFQ 入口。首屏采用 REQ-PRODUCT-069 的采购决策条。MOQ 为 `50m`，不增加设计维度的起订条件或 `Minimum`。生产交期按 REQ-PRODUCT-029 展示。下方以原创 SVG 线条图标展示四面弹、烫金光泽、柔软手感、定制颜色，以及泳衣、泳帽、舞蹈服、舞台服和表演服饰紧身裤（Costume leggings）、派对吊带裙（Party slip dresses）用途；首屏介绍也补充Costume leggings和Party slip dresses作为可选用途，不表述为已有客户使用事实或运动健身性能承诺；用途图标区标题为 `Recommended Uses`；FAQ保留4条：抗氯/UV性能是否验证、烫金反复拉伸洗涤表现、定制样品确认、如何报价；未确认的性能明确无已验证测试结果，建议按实际成衣与护理流程测试样品；用户确认定制订单须客户确认样品后才开始大货；用途、MOQ、现货样品政策、通用定制范围、检测服务、库存和交期不重复为FAQ；该产品跳过通用FAQ自动补充，页面和FAQ结构化数据保持一致；用途图标按Swimwear、Swim caps、Dancewear、Stage costumes、Costume leggings、Party slip dresses排序，应用数据同步优先顺序，以已确认的泳装客户用途优先，不作为市场规模排名；护理采用用户确认的40°C机洗、低温滚筒烘干、低温熨烫、可干洗、不可漂白。合并重复规格和采购说明，保留详情图片、样品入口和FAQ。该产品成分由用户确认为95%涤纶、5%氨纶，首屏介绍、Fabric features及规格表的Composition和Base Material均展示此成分，Base Material不再显示Milk-silk；不得增加未确认的耐氯、UV等性能承诺。
- 验收条件：该产品出现三个图标分区和单一规格采购表；quote/sample 分别打开现有 RFQ 并带产品名；护理描述不再与旧版冷洗/自然晾干说明混用；移动端分区堆叠；其他产品继续原布局。
- 影响模块：`product-catalog`
- 代码路径：`src/components/ProductDetail.astro`、`src/components/FullPrintBuyingDetails.astro`、`src/data/allProducts.js`
- 测试路径：`npm run build`、`npm run validate:seo`、本地预览。
- 最后变更编号：CHG-20261225-001-product-decision-bar
- 待确认事项：工作区缺少产品数据工作簿，本次以当前代码及用户明确确认的泳衣/泳帽用途和护理要求为依据，不编造参数。

### REQ-PRODUCT-051：产品目录按首次上线时间倒序展示
- 状态：active
- 当前规则：桌面和移动端的 /products/ 默认使用 Newest first。按首次上线批次由新到旧排列，同批按用户提交顺序排列。编辑旧产品不改变其位置。早期缺少发布时间记录的产品按目录首次出现的先后顺序分组。
- 验收条件：最新一批位于全部旧产品之前，预加载图片与首卡一致。筛选保留排序，现货优先和最低 MOQ 优先在同值时保留上线顺序。Clear filters 恢复默认顺序。新增公开 SKU 必须登记首次上线批次，重复或缺失时构建失败。
- 代码路径：src/pages/products.astro 的 launchBatches、sortedProducts、applyFilters
- 测试路径：npm run build，检查目录卡片顺序和图片预加载，测试两种手动排序、搜索及清除。
- 最后变更编号：CHG-20261231-001-newest-foil-batch

### REQ-PRODUCT-052：移除目录视图切换及空操作行
- 状态：active
- 当前规则：全端移除 Grid/List 按钮和 catalog-summary 容器，固定网格展示，不再读取 catalogView 历史偏好；Clear filters 放入桌面筛选控件区。桌面缩小 Hero 顶部内边距至 1rem，移动端保持 0.75rem。
- 验收条件：筛选栏下方无独立视图操作行；移动端全部产品默认展示（REQ-PRODUCT-040）、桌面筛选和排序仍可用。
- 代码路径：src/pages/products.astro
- 测试路径：npm run build；页面交互模拟检查
- 最后变更编号：CHG-20261021-012-desktop-hero-gap-remove-view-switch

### REQ-PRODUCT-053：Products 广告落地页以产品特性和采购服务为主
- 状态：active
- 当前规则：仅 /products/ 使用 H1 Wholesale Foil & Metallic Fabrics；简介为 Compare stretch foil fabric for dancewear and stage costumes. Filter by stretch and stock status, then choose a holographic, iridescent or metallic finish. 保留已确认 Stock MOQ from 50m 和 Custom MOQ from 200m，另外两项为 Fabric Swatches Available、Custom Colors Available。不统一承诺四面弹。保留金色 Request Samples 在左、描边 Request Bulk Quote 在右，继续复用现有 quote/sample RFQ。首屏下全端按特性筛选，默认不限制应用；产品卡缩短图片并提前展示真实规格。其他页面、产品原始数据、RFQ 提交流程不变。
- 目录末尾的询价说明区分批量采购四面弹面料与定制烫金图案。前者提示款号、颜色、数量和目的地，后者提示花型尺寸、表面效果及参考样。
- 验收条件：目录内全部公开产品默认可见；搜索、特性快捷入口及清除可组合操作，默认按首次上线批次从新到旧排列，同批按提交顺序展示；375/390/768/1024/1440px 无横向溢出，材料与弹力可读；quote/sample 意图及产品上下文保留；既有响应式图片和预加载保留。
- 影响模块：`product-catalog`
- 代码路径：`src/pages/products.astro`
- 测试路径：`npm run build`、`git diff --check`、本地浏览器响应式/筛选/RFQ 检查。
- 最后变更编号：CHG-20261227-021-commercial-keywords
- 待确认事项：尚未部署；线上广告效果需发布后观察。

### REQ-PRODUCT-054：产品目录移动端加载速度
- 状态：active
- 当前规则：`/products/` 使用 Astro 构建期图片优化，将符合 `main/*-main-1.webp` 命名的目录主图生成 360/540/720px、质量 72 的 WebP，按实际容器宽度通过 `srcset/sizes` 供浏览器选择；不改产品详情原图。不符合命名约定的图片保留原图回退和加载失败占位。最新批次首卡图片在 head 使用匹配的 `imagesrcset/imagesizes` 预加载，并使用 `loading="eager"` 和 `fetchpriority="high"`，其余卡片懒加载。生产构建内联目录本地样式。性能优化保留；当前目录文案和筛选按 REQ-PRODUCT-022/040/053 展示，排序按 REQ-PRODUCT-051 执行，集合和 RFQ 逻辑不变。
- 验收条件：20 张目录图片均有响应式输出，首卡预加载与最终图片候选一致，不重复下载原图；生产 HTML 无本地外部 stylesheet；375/390/768/1024/1440px 无横向溢出，全端特性筛选、搜索/排序和 quote/sample 弹窗正常；构建与产品/SEO 校验通过。
- 影响模块：`product-catalog`、`site-shell`
- 代码路径：`src/pages/products.astro`、`scripts/inline-home-styles.mjs`
- 测试路径：`npm run build`、`git diff --check`；浏览器慢速网络模拟及响应式交互检查。
- 最后变更编号：CHG-20261023-001-products-mobile-loading
- 待确认事项：本地网络模拟不等于线上手机体验，发布后应在用户目标地区复测。

### REQ-PRODUCT-055：H2013120107 详情页移动端加载速度
- 状态：active
- 当前规则：H2013120107 的五张图按 REQ-PRODUCT-057 输出。视频 poster 复用首张缩略图，视频保持 preload="none"。切换时同步响应式候选和尺寸，产品文案与询盘流程不变。
- 验收条件：移动初始画廊请求不再下载五张完整原图，首图无重复下载；五个缩略图和视频入口均可切换，返回首图正常；不主动下载视频；375/390/768/1024/1440px 无横向溢出，quote/sample RFQ 正常；另一产品画廊切换回归通过；构建、产品与 SEO 校验通过。
- 影响模块：`product-catalog`、`site-shell`
- 代码路径：`src/pages/products/[slug].astro`、`src/components/ProductDetail.astro`、`scripts/inline-home-styles.mjs`
- 测试路径：`npm run build`、`git diff --check`；浏览器同条件慢网模拟与图库/RFQ 交互检查。
- 最后变更编号：CHG-20261226-007-images-guides-schema
- 待确认事项：尚未部署，本机慢网结果不能替代线上目标地区实测。

### REQ-PRODUCT-056：H2013120101 详情页移动端加载速度
- 状态：active
- 当前规则：H2013120101 的五张 800px 画廊图按 REQ-PRODUCT-057 提供 480px 与 800px 候选和 160px 缩略图。保留图片顺序、规格和询盘流程。
- 验收条件：首次加载不下载五张完整画廊原图，首图无重复请求；五张图片可切换并返回首图，无脚本错误；375/390/768/1024/1440px 无横向溢出，quote/sample 弹窗正常；图片候选宽度不超过原图且与实际输出匹配；原有优化及其他产品图库回归通过；构建及产品/SEO 校验通过。
- 影响模块：`product-catalog`、`site-shell`
- 代码路径：`src/pages/products/[slug].astro`、`scripts/inline-home-styles.mjs`；复用 `src/components/ProductDetail.astro`。
- 测试路径：`npm run build`、`git diff --check`；同条件浏览器慢网对比、响应式图库和询盘交互检查。
- 最后变更编号：CHG-20261226-007-images-guides-schema
- 待确认事项：尚未部署，本机模拟结果不能替代线上目标地区手机实测。

### REQ-PRODUCT-057：全部产品详情页画廊优化
- 状态：active
- 当前规则：65 个公开产品页均由动态路由生成 160px 缩略图和响应式主图。480、720、1080px 中只生成不超过源图宽度 80% 的候选，最大档直接使用源 WebP。首图预加载匹配实际 srcset 与 sizes。首屏图片和画廊候选均不超过 150,000 字节。
- 验收条件：65 个公开产品图库在手机和桌面均可切换并返回首图；首图无重复下载，不主动下载视频，无横向溢出，RFQ 正常；逐页实测记录与本地/线上环境明确区分。
- 代码路径：src/pages/products/[slug].astro；复用 src/components/ProductDetail.astro
- 测试路径：npm run build；官方 Lighthouse desktop 逐页复测；390/1350px 图库与 RFQ 检查
- 最后变更编号：CHG-20261226-007-images-guides-schema
- 待确认事项：发布后补做 Google PageSpeed 线上验收。


### REQ-PRODUCT-058：啦啦队应用页提供可核验的四款采购对比
- 状态：active
- 当前规则：仅 `cheerleading-performance-costume-fabric` 在 Hero 后展示四款采购对比、现有主图/细节图、按款 sample/quote 入口及采购确认边界，替代该页原通用 shortlist 与重复产品网格。规格动态引用现有产品数据，显示款号、成分或底材、克重、幅宽、弹力与 MOQ；未确认的成分比例明确说明待确认。现有图片不得表述为拉伸测试、逆面或真实啦啦队成衣实拍。保留标题、H1、canonical 和其他应用页。
- 验收条件：从 #cheerleading-shortlist 进入时固定导航不遮挡标题。四款产品均有有效详情链接和图片；询盘入口保留产品名，预填应用/款号/交期/邮编提示并展开现有可选信息，不覆盖买家已编辑草稿；样品费用与运输政策引用现有产品事实，不承诺未确认的性能、库存或美国交期。
- 影响模块：product-catalog、inquiry-forms
- 代码路径：`src/components/CheerleadingBuyerGuide.astro`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`；生成 HTML 检查；桌面与移动预览；RFQ 上下文检查（不发送真实表单）
- 最后变更编号：CHG-20270101-022-sample-links
- 待确认事项：额外拉伸/逆面/啦啦队服装应用实拍与实测数据尚未提供；上线后观察自然搜索及真实询盘。


### REQ-PRODUCT-059：全息应用页区分视觉效果与底布规格
- 状态：active
- 当前规则：全息对比表前提供 #stretch-demo 入口。四款卡片后单列幻彩镭射 H2013120107 的垂坠、手拉主图与按需播放的原视频，链接到该款详情，不将演示用作四款的测试结果。全息应用页在首屏后说明光面连续变色、渐变色带和蛇纹或鳞片图案的选用场景。以 holographic clothing material 引出四款对比表，列出产品名及款号、表面效果、底布成分、适用服装和验样重点。产品名进入详情，效果跳到同款实拍和询样卡片。表格与卡片复用同一组选款，卡片列明弹力、克重、幅宽和 MOQ。表后关联金属、幻彩与全息效果比较指南，更多产品区展示其他款式。全息页在验样区后说明光线和视角如何改变面料外观，区分表面效果与底布纤维，并说明 hologram 用法和实物比样方法。
- 验收条件：蛇纹明确为 Slight stretch；不把 holographic、milk-silk 或 ice-silk 当成成分/性能等级；未知成分比例说明待确认。现有静态照片不能声称同一样品受控角度或拉伸对比，提示按款申请相同色号的角度/拉伸视频与实物样品；不编造视频及测试结论。四款均有详情与按款样品 RFQ，图片响应式且移动端不溢出。验样区后有 “What does holographic fabric mean?” 二级标题。保留原三问，追加服装材料定义和氨纶面料用途两问，五组可见问答与 FAQPage 逐项一致。
- 影响模块：product-catalog
- 代码路径：`src/components/HolographicBuyerGuide.astro`、`src/pages/applications/[slug].astro`、`src/styles/application-comparison.css`
- 测试路径：npm run build；桌面与移动预览、按款 RFQ 检查（不提交）
- 最后变更编号：CHG-20270101-023-stretch-demo
- 待确认事项：同色同样角度变化及拉伸实拍视频尚未提供。

### REQ-PRODUCT-060：舞台服饰应用页选材与询样
- 状态：active
- 当前规则：按贴身裁片、半裙及罩层、远距可辨的舞台裁片，分别介绍光面烫金、幻彩渐变和全息图案的效果及验样方法。光面组比较 H2013120107 与 H2013060101，渐变组展示 H2013120106，图案组使用 H2013120105。图片和款号定位至规格行，产品名称链接至详情，按款申请样品及报价。结合连体衣回弹与舞台图案可见性，分别关联舞蹈服和全息应用页。
- 验收条件：桌面及移动端均可查阅四款的表面效果、底布、英寸幅宽、GSM、弹力及 MOQ，规格来自产品目录。询盘带入对应产品，提示按款确认样品、MOQ 和交期。更多产品区避免重复展示上述四款。
- 影响模块：`product-catalog`、`site-shell`
- 代码路径：`src/pages/applications/[slug].astro`、`src/styles/application-comparison.css`
- 测试路径：`npm run build`，桌面及移动端检查三个效果分组、四款规格、锚点与询盘预填。
- 最后变更编号：CHG-20261227-007-stage-metallic-link-faq

### REQ-PRODUCT-061：经确认的跨页产品事实与正式型号
- 状态：active
- 当前规则：用户最新确认 H2013090102 为 `92% Polyester, 8% Spandex`；H2013060106 和 H2013120106 均为 `95% Polyester, 5% Spandex`。三款的 specs.baseMaterial 与规格表统一使用上述英文成分；全息及啦啦队应用页不再显示 H2013090102 成分比例待确认。此确认优先于原始产品表的旧比例或缺失信息，不改变面料外观、弹力、库存与其他性能描述。H2013120101 在规格及选材建议统一为 92% Polyester 8% Spandex，旧 slug 与素材路径保留；H2013090101 为 92% Polyester 8% Spandex、Slight stretch、58 英寸、160 GSM，文章不得写成 nylon。H2015030103 为 22 种可选色、按需生产，不能承诺现货色。按需生产页标题使用 Made-to-Order & Custom Development。P0002 对应 H2013060101、P0005 对应 H2013120106；公开 sku 使用正式型号，legacySkus 只保留内部对应关系，不新增 URL/表单别名解析。样品和交期按 REQ-PRODUCT-029，幅宽正文/Meta/FAQ 也遵守 inch-only。
- 验收条件：65 款、10 现货/55 按需生产；无错成分、颜色库存、旧码公开展示和厘米残留；FAQ 与正文、应用对比同源。
- 代码路径：`src/data/allProducts.js`、`src/data/productDecisionGuides.js`、`src/components/ProductDetail.astro`、`src/components/FullPrintBuyingDetails.astro`、`src/components/CheerleadingBuyerGuide.astro`、`src/pages/products.astro`、`src/data/products.json`、`src/components/HolographicBuyerGuide.astro`
- 测试路径：`npm run build`，生成 HTML 正文与 JSON-LD 核对
- 最后变更编号：CHG-20270102-006-laser-composition
- 待确认事项：无；具体报告覆盖范围按款号与买家要求确认，不推断测试结果。

### REQ-PRODUCT-062：舞蹈服三款对比与样品选择
- 状态：active
- 当前规则：第一版以 H2013060101（金属亮面）、H2013120101（彩虹幻彩）、H2013060102（彩虹条纹）构成三种外观路径，不表示销售排名。图片、名称、正式型号、成分、克重、幅宽、弹性、颜色、MOQ 和样品说明来自当前产品目录。支持选 1–3 款、取消和清空；未选时禁用提交入口。现货标准布样免费、准备 1–3 工作日；定制样收费、准备 3–5 自然日，H2013060102 按定制样路线；国际运费由买家支付，运输时间另计。现货订单确认后 3–5 天发货，按需生产 7–15 天。不得把可选色写成全部现货，不得增加未验证性能。无 JavaScript 时显示单款联系页链接及型号提示，不承诺自动填充或多选提交。舞服页在验样确认段后补充定制开发条件和样品政策。第四条 FAQ 汇总现货 50 m、定制或按需生产 200 m 的起订量及布样安排。
- 验收条件：三款在同一张表展示实图、成分、英寸幅宽、GSM、弹力、回弹检查、遮透检查和 MOQ。每款列明样品费用与准备时间，回弹与遮透为验样方法。勾选后可定位到选样清单，混合清单分别说明现货与定制政策。选样按钮把清单交给 REQ-FORM-011。FAQ 可见内容与结构化数据一致，手机逐款显示全部字段。三款选样表及原三问保留，新增 minimum order 问答，四问与 FAQPage 一致。标准现货布样免费，准备 1–3 工作日；定制样收费，准备 3–5 自然日。国际运费由买家承担。原发货及生产周期只在原段落说明。
- 影响模块：`product-catalog`、`inquiry-forms`
- 代码路径：`src/components/DancewearSampleGuide.astro`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`；375/390/768/1440 视口的选样与表单交互检查
- 最后变更编号：CHG-20261227-002-dancewear-moq-faq
- 待确认事项：后续补充三款的背面、透光/拉伸和缝制实拍素材；当前不新增性能结论。

### REQ-PRODUCT-063：统一说明特殊定制项目的 MOQ 条件
- 状态：active
- 当前规则：询盘入口共用 `MOQ & Availability` 说明：`In-stock products: MOQ 50m.`、`Custom development: MOQ 200m, subject to fabric base, foil effect, color and design requirements.`、`Final stock availability and color options are confirmed before quotation.` 说明只通过共享组件维护；产品自身 MOQ 仍由 `inStock` 和产品数据驱动。
- 验收条件：联系表单与 RFQ 表单均显示同一说明；首页、产品目录、详情页、应用页与文章推荐卡从产品数据展示 MOQ；现货产品显示 50m 现货 / 200m 定制，按需生产产品显示 200m；任何说明不暗示颜色/图案维度的额外起订。
- 影响模块：`product-catalog`、`inquiry-forms`
- 代码路径：`src/components/MoqAvailability.astro`、`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`、`src/data/allProducts.js`、`src/data/products.json`、`src/pages/index.astro`、`src/pages/products.astro`、`src/pages/factory.astro`
- 测试路径：`npm run build`、`npm run validate:products`；核对 65 个产品与生成的 SEO/结构化数据。
- 最后变更编号：CHG-20261213-001-sitewide-moq-availability
- 待确认事项：无

### REQ-PRODUCT-064：产品关联推荐与应用页入口
- 状态：active
- 当前规则：产品详情的 Compare Related Fabrics 从 `productRecommendations.js` 的正式 SKU 配置读取最多三款相关比较对象，按真实用途、底布和表面效果人工选择；不按目录顺序截取，不以热卖或共同购买记录宣传推荐。仅渲染当前公开产品，排除自身和重复目标；新产品需审核推荐配置，未配置时不自动塞入不相关产品。`applicationClusters.js` 统一维护产品到应用页的链接；Full-Print 独立版式也展示对应入口，三款 H2015030101/02/03 按已确认用途链接舞蹈服应用页。
- 每款详情至少链接两篇应用指南和一处面料系列对比。compareFrom 仅补充对比入口，不改变系列成员。
- 验收条件：当前 65 款产品均有三款有效比较对象，65 款均被其他产品至少推荐一次；目录重排不影响推荐。65 个产品详情均有具体应用页入口，Full-Print 有泳帽采购指南链接。删除/退出公开产品不生成悬空推荐。不改变 SKU、URL、产品规格或采购条件。
- 影响模块：`product-catalog`、`blog-knowledge`
- 代码路径：`src/data/productRecommendations.js`、`src/data/applicationClusters.js`、`src/components/ProductDetail.astro`、`src/components/FullPrintBuyingDetails.astro`
- 测试路径：`npm run build`；推荐映射有效性/顺序独立性检查；生成 HTML 的应用页链接与产品推荐入链覆盖统计
- 最后变更编号：CHG-20261231-003-catalog-filters
- 待确认事项：上线后的抓取与流量效果需另行观察，覆盖率不等于排名保证。

### REQ-PRODUCT-065：采购证据说明

目录图片回退与颜色说明使用实际产品信息。首页派对和节庆入口指向适用款式。详情页按款说明定制范围，并说明如何用样布比较回弹。

变更编号：CHG-20261220-002-product-evidence

### REQ-PRODUCT-066：第一周三个产品页搜索意图优化
- 状态：active
- 当前规则：第一周产品详情页范围包含 H2013120107、H2013120106 和 H2013060105。三个页面保留现有 URL、SKU、询盘流程、FAQ、canonical 和应用页内链。页面首屏使用海外采购商易懂的产品名，并将已确认的成分、幅宽、克重、颜色、库存、MOQ、样品和定制范围放在可见采购上下文中。
- 验收条件：H2013120107 页面使用 `Iridescent Laser Foil 4-Way Stretch Fabric`，展示 95% Polyester 5% Spandex、4-Way Stretch、59 in、160 GSM、1 standard color、In-Stock 和 50m；H2013120106 页面使用 `Iridescent Gradient Foil Stretch Fabric for Dancewear & Costumes`，展示 95% Polyester 5% Spandex、19 colors、59 in、160 GSM、In-Stock 和 50m；H2013060105 页面使用 `Shiny Foil 4-Way Stretch Knit Fabric for Performance & Party Wear`，展示 100% Polyester、4-Way Stretch、57 in、150 GSM、30 colors、In-Stock 和 50m。三个页面均包含按款样品 CTA、应用说明和现有应用页内链，不新增未经确认的测试或性能结论。
- 选样规则：H2013120107 说明灯光下的变色及试缝回弹，H2013120106 说明沿幅宽渐变、拼缝对色和弹力方向，H2013060105 说明背光下的里布和覆盖检查。主图、详情和应用图按实际画面描述。三款都提供舞台服与舞蹈服入口，渐变款按已确认弹性描述。
- 询样及检测：按 REQ-PRODUCT-029 区分现货布样和收费定制样，注明国际运费承担及另计的运输时间。样品按钮关联当前产品，检测入口直达报告清单。现有报告适用范围按款号、颜色、市场及检测项目核对，必要时按项目安排补测。页面 FAQ 与 FAQPage 同源。
- 影响模块：`product-catalog`、`site-shell`、`inquiry-forms`
- 代码路径：`src/data/allProducts.js`、`src/data/productDecisionGuides.js`、`src/components/ProductDetail.astro`、`src/pages/products/[slug].astro`、`src/data/applicationClusters.js`
- 测试路径：`npm run build`、`npm run validate:products`、`npm run validate:seo`；检查三个生成 HTML 的 title、description、H1、首屏采购要点、样品 CTA 和应用页链接
- 最后变更编号：CHG-20261224-001-product-swatch-links
- 待确认事项：上线后的 GSC 抓取、排名和 CTR 需要在新的 28 天窗口中复核。

### REQ-PRODUCT-067：金属光泽和幻彩弹力面料分类
- 状态：active
- 当前规则：金属氨纶与幻彩弹力各一个静态分类，分别比较底布和金属纹理、变色与幅宽方向。每组四款，按正式 SKU 读取 performanceProducts，图、弹力或氨纶成分缺失以及组内重复必须阻断构建。保留 H2013120101 原路径和涤纶成分，H2013120106 不推断四面弹。卡片与八列规格表共用正式目录数据，表格展示 SKU、效果、基布、幅宽、克重、弹力、MOQ 和供货状态。H1 补充服装用途，面包屑和 CollectionPage 保留分类原名。原导语后增加选样说明，规格表与 FAQ 之间说明现货、定制和备样条件。保留原四问，金属页补充烫金术语与舞台服选样，幻彩页补充与全息面料的区别及供货状态。FAQ 与 FAQPage 使用同一组问答。样品报价按款预填，回退至带款号的联系页。
- 验收条件：两个自规范网址出现在地图，各输出一份 BreadcrumbList、一份含 ItemList 的 CollectionPage 和一份与正文六问逐条一致的 FAQPage。金属页链接舞服、啦啦队和舞台服三个应用页，幻彩页另含全息应用页。表格含至少四款，窄屏可在表内横向滚动。每页有目录、四个关联产品、两篇采购文章和另一分类页的入口。目录可搜索分类词与款号，清空恢复完整产品。
- H2015030110 详情页在 Compare Related Fabrics 区提供一次金属氨纶集合的比较入口，方便核对点状烫金效果和底布。仅通过 `compareFrom` 关联，保留两组各四款的正式选款、目录分类检索及集合结构化数据。
- 代码路径：src/data/fabricCollections.js、src/pages/collections/[slug].astro、src/pages/products.astro、src/components/ProductDetail.astro、src/data/blogArticles.js
- 测试路径：npm run build，检查两页各四个有效商品、配图和询样入口，解析 JSON-LD 并核对问答、规格和应用页互链，桌面与手机宽度下无横向溢出。
- 最后变更编号：CHG-20261227-016-foil-dot-comparison、CHG-20261227-005-iridescent-collection-content、CHG-20261227-004-metallic-collection-content

### REQ-PRODUCT-068：队服选料与工厂首件确认
- 状态：active
- 当前规则：工厂、队服、产品详情从 teamFabricChecks.js 关联四款在售面料，工厂按效果说明采购确认方法，规格与交期由详情和报价承载。队服页按裁片给出比较方法，列明用量示例、批次复核、按款询样及报价。两个分类链接到首件与用量区。
- 验收条件：每款详情可以定位到对应工厂检查和队服样品卡，弹窗保持品名、款号、意向，回退链接使用正式款号。延续 REQ-PRODUCT-058 及 REQ-COMPANY-011。
- 代码路径：src/data/teamFabricChecks.js、src/pages/factory.astro、src/components/CheerleadingBuyerGuide.astro、src/components/ProductDetail.astro、src/pages/collections/[slug].astro
- 测试路径：npm run build，核对四款双向链接和移动、桌面表单。
- 最后变更编号：CHG-20261224-002-team-fabric

### REQ-PRODUCT-069：产品详情首屏采购决策条
- 状态：active
- 当前规则：H1 下方、产品亮点和主询盘按钮之前展示采购决策条。桌面四列依次显示原始库存状态徽标、MOQ、样品摘要和生产交期，手机换为两列。下方通栏显示 `Reply within 24 hours`。缺失的产品字段不显示对应格。
- 样品摘要：现货和按单生产款的标准色卡和小样均免费。仅定制样收费，如改色或换底布。买家承担国际运费。现货布样准备需 1–3 个工作日，其他标准样按款确认，定制样在确认后需 3–5 个自然日。
- 普通页和满版页在主操作后提供款号、加入清单及按实际章节生成的静态跳转链接。普通页规格、实拍、色卡和用途优先，确认清单、样品审核、代工支持及报价提示用原生 details，全文保留。手机底栏保留产品询盘、WhatsApp 和更多联系方式。
- 验收条件：65 款的状态、MOQ、样品路线和生产交期与 `allProducts.js` 一致。375×667 和 1440×900 初次打开时 H1、完整决策条及主 CTA 同屏可见。桌面 H1 和图库保持原尺寸，原询盘意向与产品上下文不变。
- 代码路径：`src/components/ProductDetail.astro`
- 测试路径：`npm run build`，在两种视口逐页检查生成结果和主 CTA 可见性。
- 最后变更编号：CHG-20261231-004-shared-samples

### REQ-PRODUCT-070：按产品 MOQ 询价，商业页不展示金额
- 状态：active
- 当前规则：所有款式仅支持询价。详情页的询价区和采购规格表均不展示估算金额。原三款估价数据保留在目录中。说明报价取决于供货方式、数量、颜色、定制要求和运输，提示买家提供数量与目的地，24 小时内回复。商业页禁止公开金额，所有 JSON-LD 禁止 offers 与评分字段。
- 验收条件：从当前产品的 MOQ 提取米数。现货款显示 50m、200m 两个询价入口，按需生产款只显示 200m。入口按 REQ-FORM-016 打开 RFQ，保留当前产品。
- 代码路径：`src/components/ProductDetail.astro`、`src/components/RfqQuoteForm.astro`、`src/data/allProducts.js`
- 测试路径：构建后运行 validate:ai，核对商业页无金额、JSON-LD 无报价及询价弹窗预填值。提交测试使用模拟请求。
- 最后变更编号：CHG-20261227-018-ai-fact-validator

### REQ-PRODUCT-071：H2015030105 全息烫金尼龙氨纶四面弹网布
- 状态：active
- 当前规则：产品使用 200 GSM、55–56 in、75D/30D、针织网布（67% Nylon / 33% Spandex）、四面弹、黑蓝紫三色。按站内定制规则展示 200m 起订。纤维比例由用户确认，目录、详情页、常见问题和 Product 结构化数据须保持一致。密度未提供，不推算。供应商信息、公司宣传、证书、工厂照、平台价格、销量和来源链接均不发布。
- 验收条件：首图为重新构图的蓝色面料特写与三色样，另有一张应用参考图和一张色卡。目录、详情、询价、相关推荐和站点地图使用同一个产品标识。详情页链接舞蹈服、全息面料应用页和金属氨纶对比页。
- 代码路径：`src/data/allProducts.js`、`src/data/applicationClusters.js`、`src/data/productRecommendations.js`、`src/data/productDecisionGuides.js`、`src/data/fabricCollections.js`、`public/images/products/H2015030105/`、`scripts/validate-schema.mjs`
- 测试路径：`npm run build`、`node scripts/check-internal-links.mjs`、正式站详情和询价弹窗。
- 最后变更编号：CHG-20261226-009-foil-mesh-composition

### REQ-PRODUCT-072：H2015030106 亮黑烫金网眼里布
- 状态：active
- 当前规则：100% 涤纶、83 GSM、亮黑烫金、微弹、单层经编网眼布。幅宽待确认，纱支和密度未提供。按定制规则展示 200m 起订。仿石墨烯仅描述外观，不宣称含石墨烯或具有发热性能。
- 验收条件：首图包含实拍褶皱与网眼局部放大图。三张主图和一张细节图均不展示来源店铺、网址或联系方式。目录、详情、询价和结构化数据使用同一产品编号。可对比上一款四面弹网布，金属氨纶系列仅作对比入口。
- 代码路径：`src/data/allProducts.js`、`src/data/applicationClusters.js`、`src/data/productRecommendations.js`、`src/data/productDecisionGuides.js`、`src/data/fabricCollections.js`、`public/images/products/H2015030106/`、`scripts/validate-schema.mjs`
- 测试路径：`npm run build`、`node scripts/check-internal-links.mjs`、正式站详情、目录和询价弹窗。
- 最后变更编号：CHG-20261226-011-black-foil-mesh

### REQ-PRODUCT-073：应用页、集合页与全部产品页的直接回答
- 状态：active
- 当前规则：4 个公开应用页、3 个集合页及 全部公开产品的首屏各展示一个英文段落，按空白分词为 40–60 词。段落使用 `class="direct-answer"` 和 `data-answer="direct"`，位于唯一 H1 与正文第一个 H2 之间。使用浅色背景和左侧强调色边框，沿用所在区域的正文字号与行高，不加图标和链接，手机单列无横向溢出。
- 位置：`applicationPages` 与 `fabricCollections` 的 `directAnswer` 为必填字符串。应用页保留 `intro` 为原样首段，紧接答案，再显示已有的 `heroFacts` 或按钮。集合页在 `introExtra` 后、`Compare specifications ↓` 前显示。产品优先读取编辑答案，其余由 productAnswer 根据款号、品名、用途、成分、门幅、克重和供货状态生成。缺失的成分和克重明确要求确认。产品答案在 `.detail-cta` 后、`.detail-jumps` 前静态显示，保留 `detail-info__desc` 类。
- 事实口径：说明面料及用途、起订量和样品条件。规格、效果、库存和 MOQ 以 `allProducts.js` 为准，现货 50m 起，定制或按需生产 200m 起。标准色卡和小样均免费，现货布样准备需 1–3 个工作日，国际运费由买家承担。定制样收费，确认后需 3–5 个自然日。回复时限为 24 小时。H2013120106 的渐变沿幅宽方向，不推断四面弹。
- 验收条件：全部公开应用、集合和产品详情页各有一处标记（旧版仅三款产品的范围 superseded）。另有 REQ-SHELL-045 清单页使用同样的回答标记。泳装应用仍不生成。原导语、标题、描述、H1、采购事实、产品介绍、CTA、FAQ 和 JSON-LD 不变。
- 代码路径：`src/pages/applications/[slug].astro`、`src/data/fabricCollections.js`、`src/pages/collections/[slug].astro`、`src/data/allProducts.js`、`src/components/ProductDetail.astro`、`src/data/productAnswer.js`、`scripts/validate-ai-readiness.mjs`
- 测试路径：运行 `npm run build` 与 `node scripts/check-internal-links.mjs`，检查 `dist` 中标记的分布、词数和相邻元素，对照改前首段，复核桌面和移动端布局。
- 最后变更编号：CHG-20270101-003-product-overview

### REQ-PRODUCT-074：应用页问题式标题与 FAQ 答案标准
- 状态：active
- 当前规则：舞台服、全息、舞服、啦啦队四个公开应用页分别展示 5、5、4、4 条 FAQ。保留原有问题文字与顺序。啦啦队页第 3、4 问说明制服面料起订量与队色匹配。每条答案按空白分词为 40–60 个英文词，首句直接回答，保留原有限定和事实，不新增价格或性能承诺。
- 标题：适用区块使用买家问句，涵盖面料比较、服装部位、样品申请、采购评估、询价资料、验样和指南。舞服比较区正文保留 `Select 1–3 samples to compare.`，啦啦队说明按裁片比较四款。保留 `Compare holographic clothing material`、`What does holographic fabric mean?`、`How to shortlist fabric for this application`、`Frequently asked questions` 以及原有场景和选样标题。
- 验收条件：每个页面恰有一个 H1。应用页 `.application-faq` 内的 `details` 和唯一的 `FAQPage.mainEntity` 共用 `page.faqs`，数量、顺序、问题及答案逐条一致。询盘表单的可选项不计入 FAQ。保留原有 SEO 信息、导语、直接回答、选款与验样数据、CTA 和追踪属性。退役泳装页不生成。
- 代码路径：`src/pages/applications/[slug].astro`、`src/components/CheerleadingBuyerGuide.astro`、`src/components/DancewearSampleGuide.astro`、`src/components/HolographicBuyerGuide.astro`
- 测试路径：执行 `npm run build`，解析 `dist` 检查 H1、H2、可见问答的词数和 FAQPage 一致性，对照修改前的问句和选样入口。
- 最后变更编号：CHG-20261227-012-ai-question-headings-faq

### REQ-PRODUCT-075：多产品规格对比统一八列
- 状态：active
- 当前规则：五个应用页的主表与选样表、三个集合的规格表及三篇采购指南的 fabricComparison 表均包含 SKU、Effect、Base fabric、Width、GSM、Stretch、MOQ、Stock status。表头使用 th scope="col"。数据来自 allProducts.js 的对应产品，缺失信息不能手写推断。全息表缺失值显示 Confirm by sample，效果仍定位至实拍卡片。
- 验收条件：保留行序、产品链接、选样、询价与追踪属性。适用表格保留用途、比较理由、回弹、遮透和样品操作。移动端堆叠字段用 data-label，其他宽表在可聚焦区域内滚动。375px 下页面无横向溢出。此规则补充 REQ-PRODUCT-058、059、060、062、067。
- 代码路径：`src/data/fabricComparison.js`、`src/pages/applications/[slug].astro`、`src/components/{ApplicationSampleSelector,CheerleadingBuyerGuide,DancewearSampleGuide,HolographicBuyerGuide}.astro`、`src/styles/application-comparison.css`、`src/data/blogArticles.js`、`src/pages/blog/[slug].astro`
- 测试路径：npm run build，逐表对照目录规格、交互与手机布局。
- 最后变更编号：CHG-20261227-017-ai-spec-table-columns

### REQ-PRODUCT-076：应用与集合的结构化更新日期
- 状态：active
- 当前规则：五个公开 applicationPages 和两个 fabricCollections 记录按实际内容更新日维护 updatedDate，格式 YYYY-MM-DD。本次均为 2026-12-27。CollectionPage.dateModified 引用对应记录，无值时省略，不使用构建时间。发布范围内七个记录必须有日期。
- 验收条件：构建校验逐页比对两个日期。Product 不输出 dateModified。Article 沿用 REQ-BLOG-016 的 updatedDate 或发布日期。
- 代码路径：`src/pages/applications/[slug].astro`、`src/pages/collections/[slug].astro`、`src/data/fabricCollections.js`、`scripts/validate-ai-readiness.mjs`
- 测试路径：npm run validate:ai，检查日期不一致时失败。
- 最后变更编号：CHG-20261227-018-ai-fact-validator

### REQ-PRODUCT-077：按面料用途和选样条件编写商业页与产品文案
- 状态：active
- 当前规则：金属氨纶集合比较 160 GSM 涤氨与 200 GSM 尼氨、整面反光与分散光点。幻彩集合区分转动时的反光与沿幅宽分布的渐变。保留每组四款、采购条件、样品入口和问答。
- 产品详情按实际渲染字段写清款式、底布或克重，并说明成衣用途和取样方法。普通款按模板使用 shortIntro 或 fullDescription，满版款使用 REQ-PRODUCT-050 的专用首屏。搜索摘要按款说明效果与采购条件，商品名称、网址和规格以正式目录为准。涤氨款不按旧网址推断为尼龙，金色渐变不承诺纯金色，微弹里布与四面弹网布分开说明。测试步骤只描述如何核验。
- 验收条件：实际滚动到目标段落可读，手机无横向溢出。修改 shortIntro 后核对商品结构化描述、目录效果筛选与款号搜索。保留主标题、规范网址、FAQ、规格、MOQ、库存、选样及询价上下文。
- 代码路径：`src/data/fabricCollections.js`、`src/data/allProducts.js`、`src/components/ProductDetail.astro`
- 测试路径：npm run build、node scripts/check-internal-links.mjs、npm run validate:schema、生成页面正文与浏览器检查。
- 最后变更编号：CHG-20261227-021-commercial-keywords

### REQ-PRODUCT-078：新增密方块烫金弹力布并裁除来源标签
- 状态：active
- 当前规则：公开目录新增 H2015030123 Rainbow Square Foil Stretch Fabric。登记为 95% Polyester / 5% Spandex、160 GSM、约 61 / 58 in（来源为 155/148 cm），经向微弹且横向弹力更明显，颜色按色卡确认，200m 起订。可用幅宽和弹力方向应在样品阶段确认。H2015030112 珍珠丝圆点布的公开幅宽使用 57 in。
- 图片规则：下载素材中含标签、中文、品牌、工厂或供应商信息的画面不得直接公开，需裁剪至仅含面料主体。新增首图使用彩虹方格实拍，所有新增 WebP 小于 150,000 bytes。
- 验收条件：目录、详情、询价、llms.txt、结构化数据和 Excel 中的 Product ID、规格与链接一致。公开页面不出现 1688 地址、来源型号、供应商名称或中文宣传图。
- 影响模块：product-catalog、content-data、site-shell
- 代码路径：src/data/allProducts.js、src/data/applicationClusters.js、src/data/productDecisionGuides.js、src/data/productRecommendations.js、src/data/fabricCollections.js、scripts/validate-schema.mjs、public/images/products/H2015030123/、products-data/original-images/H2015030123/、products-data/面料独立站产品数据.xlsx
- 测试路径：npm run build、node scripts/check-internal-links.mjs、本地与正式站商品页、目录、询价和图片请求核对。
- 最后变更编号：CHG-20261230-002-square-foil-product

### REQ-PRODUCT-079：新增九款镜面、抽条、罗纹及幻彩烫金弹力布
- 状态：active
- 当前规则：按提交顺序上架 H2015030124 至 H2015030132，底布为 95% Polyester / 5% Spandex，按需生产，200m 起订。公开幅宽以英寸展示，登记表保留厘米。
- 规格：0124 大小块、0125 斑马纹、0131 豹纹为 200 GSM、144 cm。0126 抽条指纹点为 160 GSM、145 cm。0128 大地图、0129 青蛙皮纹、0130 小沼泽纹、0132 小水坑水波纹为 160 GSM、148 cm。0127 水序罗纹为 148 cm，标题与规格资料不一致，克重显示 To be confirmed。
- 验收条件：每款有 4 张主图和 1 张细节图，遵循 REQ-DATA-007。目录、产品页、询价入口、结构化数据、站点地图、llms.txt 与产品表中对应的 SKU、链接及规格保持一致。来源链接仅供内部登记。
- 影响模块：product-catalog、content-data
- 代码路径：src/pages/products.astro、src/data/allProducts.js、src/data/applicationClusters.js、src/data/fabricCollections.js、src/data/productDecisionGuides.js、src/data/productRecommendations.js、scripts/validate-schema.mjs、public/images/products/、products-data/面料独立站产品数据.xlsx
- 测试路径：npm run build、node scripts/check-internal-links.mjs、核对产品表与线上页面和图片。
- 最后变更编号：CHG-20261231-001-newest-foil-batch

### REQ-PRODUCT-080：上架麂皮绒、星点网纱、三色网纱、罗纹、玻璃片三角和七彩蛇皮纹
- 状态：active
- 当前规则：H2015030133 至 H2015030138 按提交顺序组成一个新批次。按 REQ-PRODUCT-051 显示。沿用按需生产 200m 起订，独立站以英寸显示幅宽，来源表保留厘米和来源起批量。
- 规格：0133 变色麂皮绒为全涤、118 GSM。0134 星点网纱和 0135 三色网纱为全锦纶、20 GSM。0136 单面满版烫金罗纹为 94% 涤纶、6% 氨纶、170 GSM。0137 玻璃片三角为 95% 涤纶、5% 氨纶、160 GSM。0138 七彩蛇皮纹为全涤、90 GSM。0136 门幅 148 cm，其余 145 cm。0133 与 0138 无弹，其他四款经向微弹、横向弹力较强。
- 验收条件：每款 4 张主图和 1 张细节图按 REQ-DATA-007 处理。来源链接和原始 ZIP 仅在内部保存。产品页、目录、询价参数及结构化数据与登记表一致。各款有三个比较对象及两个应用指南入口。
- 影响模块：product-catalog、content-data
- 代码路径：src/data/allProducts.js、src/data/applicationClusters.js、src/data/fabricCollections.js、src/data/productDecisionGuides.js、src/data/productRecommendations.js、src/pages/products.astro、scripts/validate-schema.mjs、public/images/products/、products-data/
- 测试路径：npm run build，node scripts/check-internal-links.mjs，回读工作簿并检查线上目录、图片、规格与询价字段。
- 最后变更编号：CHG-20261231-002-six-foil-fabrics

### REQ-PRODUCT-081：现货快捷筛选与应用选样
- 状态：active
- 当前规则及验收条件：/products/#in-stock 使用原目录的 In stock 供货条件，激活后回到 #catalog，允许清除。同页和跨页均生效，不生成参数页。无脚本时呈现完整目录。舞台、全息、啦啦队、定制按原推荐款号提供选样，舞蹈服保留原选择表。
- 影响模块：product-catalog
- 代码路径：src/pages/products.astro、src/lib/catalog.ts、src/pages/applications/[slug].astro、src/components/{Cheerleading,Holographic}BuyerGuide.astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs，桌面及手机验证跳转和选样。
- 最后变更编号：CHG-20261231-005-buyer-paths

### REQ-PRODUCT-082：应用场景选款与验样
- 状态：active
- 当前规则及验收条件：按 SKU 关联应用页产品和检查动作，样品时间、费用和起订量遵循样品政策，定制样使用 custom-development 询盘。
- 影响模块：product-catalog
- 代码路径：src/data/applicationBuying.js、src/pages/applications/[slug].astro
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs
- 最后变更编号：CHG-20261231-009-scenario-selection

### REQ-PRODUCT-083：精简产品详情和采购信息
- 状态：active
- 当前规则：款号、供货状态和加入选样在标题附近。首屏提供克重、门幅、材料、弹力、起订量、样品与交期。直接答案遵循 REQ-PRODUCT-073。常规款按面料规格和样品订货分栏，商业条款与测试信息分别展开，去除重复采购卡和重复的验样建议。保留各款 FAQ、测试限定条件及询盘意图。原工厂规格表的标题和呈现位置以本条为准，原款号对应的采购事实保持不变。
- 验收条件：详情图首组最多三张，其余原图可展开。满版款沿用专用采购正文。移动端规格表不横向滚动，保留底部询盘。所有产品原 URL、标题、描述、H1、canonical、JSON-LD、直接答案及站内目标保留。
- 影响模块：product-catalog
- 代码路径：src/components/ProductDetail.astro、FabricPhotos.astro、FullPrintBuyingDetails.astro
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、node scripts/test-sample-list.mjs，检查各屏宽、图库、选样、预填数量与折叠入口。
- 最后变更编号：CHG-20270101-003-product-overview

### REQ-PRODUCT-084：按样品需求区分收费
- 状态：active
- 当前规则及验收条件：现货和按单生产款的标准色卡和小样均免费。仅定制样收费，如改色或换底布。买家承担国际运费。现货布样准备需 1–3 个工作日，其他标准样按款确认，定制样在确认后需 3–5 个自然日。详情页、目录、集合页、应用页与采购答案按统一样品政策展示，库存与起订量按各款原数据保留。
- 影响模块：product-catalog
- 代码路径：src/data/samplePolicy.js、src/data/allProducts.js、src/components/ProductDetail.astro、src/pages/sample-policy.astro、src/lib/sampleList.ts、src/components/RFQQuoteModal.astro
- 测试路径：npm run build、node scripts/test-sample-list.mjs、桌面和手机验证两类样品入口及混合选样。
- 最后变更编号：CHG-20270101-006-standard-samples

### REQ-PRODUCT-085：产品首屏只展示一段采购答案
- 状态：active
- 当前规则及验收条件：所有产品首屏在 H1 后、首个 H2 前保留一段 40–60 词的采购答案。独有的面料表现、裁片和验样建议放在面料特点区。保留产品简介数据、结构化描述、应用页引用和采购条件。
- 影响模块：product-catalog
- 代码路径：src/components/ProductDetail.astro、src/components/FullPrintBuyingDetails.astro、src/data/allProducts.js、scripts/validate-ai-readiness.mjs
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、node scripts/test-sample-list.mjs，逐款核对首屏与详情锚点。
- 最后变更编号：CHG-20270101-007-product-intros

### REQ-PRODUCT-086：产品定制入口
- 状态：active
- 当前规则及验收条件：ProductDetail 在各款主操作下提供 Customize This Fabric，预填当前 SKU。应用关联中的定制链接直达 /custom-fabric/。
- 变更记录：CHG-20270101-009-custom-fabric

### REQ-PRODUCT-087：H2017030101 至 H2017030113 烫金面料
- 状态：active
- 当前规则：按用户指定的 H2017030101 起号，至 H2017030113 共十三款，同一上线批次内保留提交顺序。均按需生产，200m 起订。保留原有批次顺序。
- 规格：0102、0103、0106 的 75D 罗纹克重待确认，门幅登记 155/140 cm。0107、0109、0110、0112、0113 按规格卡登记 195 GSM、155/148 cm，其中 0107 和 0112 来源标题的 190g 仅在内部原始标题保留。0108 为 190 GSM、145 cm。0101、0104、0111 依次为 138、160、200 GSM，门幅 145 cm。0105 为 170 GSM、148 cm。
- 验收条件：公开门幅用英寸，保留成对数值并提醒确认可用门幅。克重缺失时同时提示确认克重。经纬向均有弹力的商品能单独筛选。每款四张主图和一张细节图遵循 REQ-DATA-007。登记、公开规格、询价和结构化数据一致。
- 影响模块：product-catalog、content-data
- 代码路径：src/data/allProducts.js、src/data/fabricTaxonomy.ts、src/data/productAnswer.js、src/data/applicationClusters.js、src/data/fabricCollections.js、src/data/productDecisionGuides.js、src/data/productRecommendations.js、src/pages/products.astro、scripts/validate-schema.mjs、public/images/products/、products-data/
- 测试路径：npm run build、采购路径、样品与内链检查、登记表及发布后页面回读。
- 最后变更编号：CHG-20270101-024-foil-fabrics

### REQ-PRODUCT-088：视频与索样
- 状态：active
- 当前规则与验收条件：三款图库视频排第二。舞台服及全息页展示对应视频。按需播放并支持同款索样。
- 实现：ProductDetail、VideoSample、HolographicBuyerGuide、applications/[slug].astro
- 测试：npm run build、node scripts/test-fabric-videos.cjs
- 最后变更编号：CHG-20270101-025-video-samples

### REQ-PRODUCT-089：新品选料与采购内链
- 状态：active
- 当前规则与验收条件：全息和金属分类各补三款经编选料区，复用真实资料、响应式图片和共享选样。舞服页按颜色询价并链接两组对比。
- 实现：WarpKnitComparison.astro、DancewearSampleGuide.astro、HolographicBuyerGuide.astro、collections/[slug].astro、fabricCollections.js
- 验证：npm run build、node scripts/check-buyer-paths.mjs、生成页内链与浏览器选样检查
- 最后变更编号：CHG-20270101-027-warp-knit-links

### REQ-PRODUCT-090：目录卡片的克重询盘
- 状态：active
- 当前规则与验收条件：克重未填或为 To be confirmed 的卡片在 Weight 下显示 Inquire，关联该款询盘。已知克重保留实际值和单位。详情、比较、筛选与原始数据继续使用真实规格。
- 实现：src/pages/products.astro、src/lib/catalog.ts
- 验证：npm run build、浏览器单款和多款询盘切换、离线拦截提交检查。
- 最后变更编号：CHG-20270101-030-weight-inquiry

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
