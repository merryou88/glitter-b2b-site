# P0 业务事实一致性核对——已确认并实施

核对日期：2026-12-04（Asia/Shanghai）
状态：原核对记录保留如下；用户已确认修正口径，实施与验证见文末和 CHG-20261204-003-p0-business-facts-alignment。原文中的“待确认”描述的是核对当时状态。

## 已由用户明确的身份

- 工厂：广州家红布艺有限公司。
- 面料品牌：nixiafabric。
- 不再把品牌和工厂当作两个无关联的身份；实际英文法律名称仍以公司认可写法为准。当前网站已使用 Guangzhou Jiahong Fabric Co., Ltd.，不能仅凭中文名称判断这个英文写法有误。

## 核对范围与验证

- 当前工作区：18 款公开产品、25 篇公开文章、6 个应用详情页、首页、目录、公司/工厂/认证/样品/联系/隐私等页面，以及渲染组件、元数据和 FAQ 结构化数据。
- 运行 npm run build 成功。内含产品校验通过（18 款），SEO 校验通过（60 个 HTML、57 个 sitemap URL、内部链接）。这些检查验证构建与结构，不证明业务事实正确。
- 只读抽查线上 9 页，全部 HTTP 200：首页、工厂、样品政策、H2013120101、H2013090101、H2015030103、底布对比文章、美国买家 RFQ 文章、Full-Print 采购指南。下面标记“线上确认”的差异已从返回 HTML 验证；其他项以本次构建为准，未声称全站线上逐页验证。
- 工作区未找到文档指定的 products-data/面料独立站产品数据.xlsx。材质/库存的真实值应由用户确认；本报告不根据照片、文件夹名或同类商品推断实际性能或库存。
- 原有用户修改保持不动；本次只新增此核对报告。

## 核心差异确认表

### 01 公司、品牌与生产角色没有统一表达（线上确认首页/工厂差异）

- 首页：From foil application to finished rolls, we work with experienced production partners ...
- 工厂页：We operate our own production facility ...
- About：描述与 qualified material partners 协作；这本身不否定自有工厂，但未说明与工厂的关系。
- 页脚版权、隐私页：Guangzhou Jiahong Fabric Co., Ltd.；多数页面和 Organization 使用 Nixia Fabric，缺少统一、明确的品牌—公司关系。
- 判断：属于身份表达和边界不清，不能仅凭“合作伙伴”文字认定工厂事实虚假。
- 建议：按本次用户确认统一工厂与品牌关系，以工厂生产能力为主；合作安排只有确实需要向买家解释时才保留准确范围。品牌按用户给出的 nixiafabric 使用；英文公司名先确认是否沿用。
- 位置：src/pages/index.astro:440；src/pages/factory.astro:298；src/pages/about.astro:188；src/components/Footer.astro:30、129；src/pages/privacy.astro:152；src/layouts/Layout.astro:86。
- 待确认：英文公司名是否继续使用 Guangzhou Jiahong Fabric Co., Ltd.？中文工厂名及品牌名无需重复确认。

### 02 H2013120101 同页出现涤纶氨纶与锦纶氨纶（线上确认）

- 产品规格及主要正文：92% Polyester 8% Spandex。
- 产品选材建议：Choose the nylon-spandex route for fitted swimwear；The nylon-spandex base ...
- 现有产品 URL 和部分资源文件名还含 nylon-spandex。
- 建议：按当前规格表及 REQ-PRODUCT-031，统一为 92% 涤纶、8% 氨纶，纠正选材建议。URL 暂时保持，避免在本次文案修正中夹带地址迁移；如以后更改需单独处理重定向、内链和 canonical。
- 位置：src/data/allProducts.js:463、471；src/data/productDecisionGuides.js:12。
- 页面：https://nixiafabric.com/products/rainbow-iridescent-laser-foil-nylon-spandex-fabric/
- 待确认：实际成分是否按 92% 涤纶、8% 氨纶统一？

### 03 H2013090101 蛇皮纹面料在文章中被写成另一种成分（线上确认）

- 产品页、应用对比：92% Polyester 8% Spandex；58 英寸；160 GSM；Slight stretch。
- 底布对比文章：当前产品范围包含 80% nylon 20% spandex snakeskin foil fabric at 58" and 160 GSM。
- 判断：同样蛇皮纹、幅宽、克重的目录产品被归到不同成分。当前公开目录未找到另一款匹配这个文章描述的蛇皮纹产品。
- 建议：按当前产品规格和 REQ-PRODUCT-030 将该例子归入涤纶氨纶；锦纶示例改用真实已上架的 80% 锦纶、20% 氨纶款。不得顺带把蛇皮纹的微弹改为四面弹。
- 位置：src/data/allProducts.js:3021、3029；src/data/blogArticles.js:2942。
- 页面：https://nixiafabric.com/products/holographic-snakeskin-stretch-fabric/
- 文章：https://nixiafabric.com/blog/nylon-spandex-vs-polyester-spandex-foil-fabric/
- 待确认：实际成分是否按 92% 涤纶、8% 氨纶，弹性保持微弹？

### 04 H2015030103 同时承诺“22种现货色”和“按需生产”（线上确认）

- 颜色、卖点、供货类型、FAQ：22 stock colors。
- 库存状态：Made to Order；MOQ 200m；样品需定制费。
- 建议：当前已确认库存规则为 9 款现货、9 款按需生产，优先保持该款按需生产；若22只是可选颜色，统一改为22种可选色，删除现货暗示。
- 若实际已备货：应同步调整库存、MOQ、样品收费与时间，不能只改一个标签。
- 位置：src/data/allProducts.js:3710、3719、3734、3746、3769；src/components/ProductDetail.astro:91。
- 页面：https://nixiafabric.com/products/shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric/
- 待确认：22种是可选色还是可直接供货的现货色？

### 05 全部9款按需生产产品仍出现 Ready Stock & Custom Development 标题（本地构建确认）

- 状态和 FAQ 写 Made to Order，但中段通用标题包含 Ready Stock。
- 影响 SKU：H2013060102、H2013120103、H2013120104、H2013120105、H2013060104、H2013120102、H2013090101、H2015030101、H2015030103。
- 判断：主要是模板标题误导，不意味着9款库存数据都错了。
- 建议：按库存状态区分标题；无现货款使用 Made-to-Order & Custom Development 或相同含义的中性标题，不更改库存事实。
- 位置：src/components/ProductDetail.astro 的 ready-stock-custom-development 区域。
- 待确认：是否按此建议纠正标题？

### 06 样品收费条件不一致（线上确认政策页，产品/应用页本地与抽样线上确认）

- 样品政策页：Samples are free. You only pay for shipping；未明确限定现货色卡或布样。
- 产品页、啦啦队应用页：现货样品免费；按需生产样品收定制费；国际运费由买家承担。
- 样品政策页 FAQ 结构化数据也写成笼统免费；部分通用按钮为 Request Free Sample。
- 建议：明确“现货标准布样免费，定制打样收费，运费买家承担”，并使页面正文、FAQ 数据及入口文案一致。布样与试做用米样如有不同收费规则，应单独说明，不能自行假定所有样品尺寸都免费。
- 位置：src/pages/sample-policy.astro:28、157、177；src/components/ProductDetail.astro:94；src/components/CheerleadingBuyerGuide.astro:68；src/pages/certifications.astro:178。
- 页面：https://nixiafabric.com/sample-policy/
- 待确认：是否采用上述现货/定制区分？如免费仅限小布样，需明确这一边界。

### 07 样品时间混用，准备与送达没有分清（线上确认政策页和美国买家文章）

- 样品政策页：3–7 business days；流程写“发出”，FAQ 问的是“收到”，回答又提目的地。
- 产品页现货样：1–3 working days。
- 产品页定制样：3–5 days。
- 美国买家 RFQ 文章定制样：3–5 working days。
- 建议：按现有产品政策统一分开说明准备时间；国际运输另计。定制样使用 days 还是 working days，应先确认，不能把两者自动当成相同承诺。
- 位置：src/pages/sample-policy.astro:36、67、163、186；src/components/ProductDetail.astro:94；src/data/blogArticles.js:2387。
- 待确认：现货准备1–3工作日是否保持？定制准备3–5天的计时口径是自然日还是工作日？

### 08 现货发货时间、生产交期与时间单位口径未统一（线上确认两篇文章）

- 当前所有产品页核心采购展示：生产7–15 days；Full-Print 的短卡省略 production 单词，正文仍解释是生产时间。
- Full-Print 采购指南：付款和库存确认后，≤500m 订单1–3 working days；需要生产时7–15 working days。
- 美国买家 RFQ 指南：现货发货一般3–5 working days，按需生产7–15 working days。
- 工厂页明确说现货发货和生产是不同时间，按正式报价确认。
- 判断：不能把现货发货和生产时间简单视为数值矛盾；真正问题是现货1–3与3–5的适用边界不明，以及 days/working days 未统一。
- 建议：保留现货发货、定制生产、运输三个概念；生产展示继续遵循 REQ-PRODUCT-029 的7–15 days，除非用户本次改口径；现货期限需要用户决定是否保留 ≤500m 的产品专属例外。
- 位置：src/components/ProductDetail.astro:98；src/components/FullPrintBuyingDetails.astro:53；src/data/blogArticles.js:474、2387、2419；src/pages/factory.astro:229。
- 文章：https://nixiafabric.com/blog/how-to-choose-hot-stamping-spandex-fabric-for-dancewear-stage-costumes/
- 文章：https://nixiafabric.com/blog/china-foil-fabric-supplier-us-buyers-rfq-checklist/
- 待确认：现货发货采用1–3工作日、3–5工作日，还是保留产品/数量例外？生产7–15天按自然日还是工作日？

## 其他需统一或确认的表述

### 09 三款产品幅宽单位残留（非实质尺寸冲突）

- H2013120104：规格57英寸，正文及FAQ仍写145 cm。
- H2015030101、H2015030103：规格59英寸，搜索描述仍写150 cm。
- 这些数值基本是取整换算，不应误报为不同幅宽；但与当前 inch-only 规则不一致。
- 建议：按现有 REQ-PRODUCT-043 统一英寸；不擅自更改实际幅宽。
- 位置：src/data/allProducts.js:1005、1018、1083、3425、3654。

### 10 样品政策页残留“只有两种底布”的旧范围（线上确认）

- 政策页：We offer two backing types: Elastic Knitted ... and PU Coated ... Both options can be included in your sample package ...
- 当前公开目录包括多种涤纶/氨纶、锦纶/氨纶、针织、仿麂皮等结构，现有选样路径没有明确的PU涂层选项。
- 判断：不能据此认定工厂不能供应PU，但政策页对当前面料站的普遍承诺范围不清。
- 建议：改为“按所选产品确认底布和可提供样品”，不限定两种，也不默认承诺提供PU涂层样。
- 位置：src/pages/sample-policy.astro:202。

### 11 认证资料与检测能力的确定程度不同（本地构建确认，需业务核实）

- 认证页上部/工厂页：SGS、REACH等按产品、目的地和买家要求安排；已有报告可能仅覆盖部分材料。
- 认证页底部：Full test reports and certification documents are available upon request，容易被理解为都已备齐。
- 认证页还写来料必测成分、纯度和一致性，以及每票货都能从原料到交付完全追溯。其他页面的检测范围更有条件性。
- 判断：属于承诺边界需核实，不等于已证明检测或追溯不存在；例行质检与第三方检测不能混为一谈。
- 建议：报告明确分“现有且适用”和“需安排”；来料检测项目、批次追溯范围仅保留可证实的日常执行事实。
- 位置：src/pages/certifications.astro:23、39、51、173；src/pages/factory.astro:238。
- 待确认：哪些报告已有且适用当前产品？是否每票都执行所述成分/纯度检测与完整追溯？

### 12 两款仍用临时代码，需核对正式型号映射（内部数据差异，不是已证实的产品错误）

- Full-Print：对外数据SKU为P0002，素材归档目录为H2013060101；部分应用页及询盘相关信息仍使用P0002。
- 渐变冰丝：对外数据SKU为P0005，素材归档目录为H2013120106。
- 文件夹名不能独立证明正确SKU，也不能据此自动替换。
- 建议：若这两组确实是同一产品，统一正式型号并保留旧码映射，避免销售核对困难。
- 位置：src/data/allProducts.js:1362、2368及各自galleryMainPath；src/components/CheerleadingBuyerGuide.astro读取产品sku。
- 待确认：P0002是否对应H2013060101？P0005是否对应H2013120106？

## 未列为错误的内容

- 18款产品的主要MOQ参数一致：9款现货50m Stock / 200m Custom，9款按需生产200m；卡片50m/200m是简写，不是数值冲突。Full-Print旧文章只写50m属于现货条件没有说全，后续可补全定制条件。
- 产品列表与应用对比大多引用同一数据，未发现本次核对中的克重主参数冲突。未知成分不自行补齐。
- 100% Polyester与4-way stretch可以同时成立，不能仅凭没有氨纶判为错误。
- Full-Print的40°C机洗、低温烘干等护理是REQ-PRODUCT-050记录的用户确认例外；不应与其他产品的通用护理强行统一。
- 现货发货、生产、国际运输以及样品准备是不同概念，本报告没有把它们合并比较。
- 网站内其他旧leadTime/包装字段有保留，但当前组件会按已确认规则覆盖；不能把所有原始字段都当作已对外显示的冲突。

## 实施时需要同步的内部文档

本次不改当前需求，以免把建议误记为用户确认。后续实施应同步：

- REQ-COMPANY-003的“样品免费”范围；公司/品牌关系的当前规则。
- REQ-PRODUCT-030、031及其他旧条目仍保留109 yd，需按已生效REQ-PRODUCT-042清理当前文档，历史记录继续保留。
- 现有REQ-PRODUCT-029允许保留旧交期字段，实施不能直接把这些字段当成未获批准的错误删掉；重点清理实际对外读取链路。
- 如用户改变库存、交期、样品收费或正式SKU，记录对应需求变更、验收与验证结果。

## 2026-12-04 用户确认与实施

- 01 英文公司名沿用 Guangzhou Jiahong Fabric Co., Ltd.；工厂为广州家红布艺有限公司，品牌 nixiafabric。
- 02、03 按当前规格修正 H2013120101/H2013090101 成分；蛇纹保持微弹。
- 04 H2015030103 为 22 种可选色，按需生产；05 按库存区分中段标题。
- 06 标准现货布样免费、定制样收费、国际运费买家承担。
- 07 定制样准备 3–5 自然日，现货布样仍 1–3 工作日；用户补充的现货 3–5 天与按需生产 7–15 天落实到原 08 交期项，运输另计。
- 09 英寸口径；10 样品底布按所选产品确认；11 已有适用报告，按产品/项目核对范围，不视为全产品认证或逐票完整追溯确认。
- 12 P0002 → H2013060101；P0005 → H2013120106。旧码保留为内部 legacySkus 对照。
- 补充来源：已在项目父目录 products-data/面料独立站产品数据.xlsx 找到并只读核对原始表。型号映射与已确认成分吻合；旧表 H2015030103 的现货色描述被本次用户确认覆盖。未修改工作簿。
- 验证结果见对应变更记录；首次本地验收时未提交或部署。
