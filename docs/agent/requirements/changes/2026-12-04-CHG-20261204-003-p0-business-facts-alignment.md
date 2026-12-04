---
change_id: CHG-20261204-003-p0-business-facts-alignment
date: 2026-12-04
status: implemented
requirements:
  - REQ-SHELL-002
  - REQ-COMPANY-003
  - REQ-COMPANY-016
  - REQ-PRODUCT-029
  - REQ-PRODUCT-030
  - REQ-PRODUCT-031
  - REQ-PRODUCT-042
  - REQ-PRODUCT-043
  - REQ-PRODUCT-044
  - REQ-PRODUCT-061
  - REQ-BLOG-015
  - REQ-BLOG-016
  - REQ-BLOG-021
modules:
  - site-shell
  - company-pages
  - product-catalog
  - blog-knowledge
  - content-data
---

# P0：统一品牌、工厂、产品与采购政策事实

## 变更原因
用户逐项确认 P0 审核中的处理建议，并明确工厂、品牌、可选色、定制样计时、现货发货、按需生产、报告适用性与正式型号。避免买家和搜索/生成式检索系统从不同页面得到冲突事实。

## 变更前
- 首页、工厂、页脚和 Organization 未统一公司、品牌及自有生产关系。
- H2013120101 的选材建议写 nylon；底布文章将 H2013090101 蛇纹误归为 nylon。
- H2015030103 同时写 22 stock colors 和 made-to-order；按需生产页仍使用 Ready Stock 标题。
- 政策页笼统免费、3–7 天，两种底布；定制样自然日/工作日混用。文章和历史数据保留不同现货交期及 ≤500m 特例。
- 部分产品正文/Meta 残留厘米；两款 sku 为 P0002/P0005。
- 报告表述不区分已有适用资料与新增检测，部分质检和追溯承诺过宽。

## 变更后
- 工厂为广州家红布艺有限公司 / Guangzhou Jiahong Fabric Co., Ltd.；品牌为 nixiafabric。可见正文、页脚、隐私页和机构结构化数据一致，保留 Nixia Fabric 展示别名。Organization 固定 @id，WebSite/Article/About 引用一致。
- H2013120101 统一 92% polyester / 8% spandex；H2013090101 同为该成分，保持 58 英寸、160 GSM、微弹。此处斜杠仅用于说明，公开成分仍不使用斜杠。
- H2015030103 为 22 种可选色、按需生产。无现货页使用 Made-to-Order & Custom Development。
- 标准现货布样免费，准备 1–3 工作日；定制样收费，准备 3–5 自然日；买家付国际运费，运输另计。政策页可见 FAQ 与 JSON-LD 共用数据。
- 现货订单在订单及库存确认后 3–5 天发货；按需生产 7–15 天。生产交期卡保留，现货 B2B 表另列 Stock Dispatch，Full-Print 精简正文补充现货交期。原始站点 leadTime/Bulk Lead time 同步生产口径，取消旧例外。
- H2013120104 正文统一 57 英寸；H2015030101/0103 搜索描述统一 59 英寸。
- P0002 → H2013060101；P0005 → H2013120106；legacySkus 保留内部对照，不新增路由/表单别名处理。
- 认证页明确已有适用报告可提供，按具体产品、检测项目和市场确认范围；新增要求另行安排检测。不推断全产品已认证或每票成分/纯度必测及完整追溯。
- 四篇实质变更文章记录 updatedDate 2026-12-04，首次发布日期保留。相关 current 旧 MOQ、单位和交期表述同步现行规则。

## 验收条件
1. 公司与品牌在可见内容和 Organization 结构化数据中一致。
2. 上述成分、颜色、型号、幅宽在产品、选材建议、FAQ、文章及应用对比中无本次已识别冲突。
3. 样品费用/准备、现货发货、生产、运输时间明确区分，不出现旧 3–7 天、定制样工作日或旧订单量例外。
4. 仍为 18 款公开产品，9 款现货、9 款按需生产；无 URL、图片、核心规格或应用集合变更。
5. FAQ 正文与 JSON-LD 一致；产品页仍无 Product schema；报告承诺保持适用范围。

## 影响范围与实现位置
- 身份：`src/layouts/Layout.astro`、`src/components/Footer.astro`、首页、About、Factory、Privacy、Blog 详情模板。
- 产品与政策：`src/data/allProducts.js`、`src/data/productDecisionGuides.js`、`src/data/products.json`、`ProductDetail.astro`、`FullPrintBuyingDetails.astro`、`CheerleadingBuyerGuide.astro`、产品目录、样品与认证页。
- 文章：`src/data/blogArticles.js` 的 Full-Print 采购、美国买家 RFQ、底布比较、泳帽选料四篇公开文章。
- 文档：相关 current、requirements INDEX、company/product 模块说明、P0 核对报告；三份直接相关历史记录添加部分替代说明。

## 兼容性
保留现有产品 slug、素材路径、图片配置、MOQ、库存分组、Full-Print 精简卡与护理例外、表单接口和询盘产品名称传参。原始工作簿只读。原有首页及其他未提交工作保留；首次本地验收时未提交、未部署；后续发布状态以 Git 与部署平台记录为准。

## 验证结果
- `npm run build` 通过，包含产品校验（18 款）和 SEO 校验（60 HTML、57 sitemap URL、内部链接）。
- 对 60 个生成 HTML 逐页检查机构实体、旧文案残留及 FAQ：可见问答与 JSON-LD 一致。
- 对 18 款产品检查现货/按需生产样品准备、发货/生产交期、inch-only、无 Product schema、唯一正式型号；检查两项成分及碎玻璃颜色冲突已消除。
- 对 25 篇文章检查 author/publisher 机构引用及日期；只有上述 4 篇公开正文发生变化，首次发布日期不变。
- 与本轮修改前数据快照比较：产品 slug、库存状态、全部图库/详情图配置、幅宽/克重/成分/MOQ 和应用集合保持；sku 仅更正两项。
- `git diff --check` 通过。页面检查基于本地生成 HTML，未声称已验证线上部署、浏览器视觉布局、实际检测报告内容或运输履约。

## 来源
- 用户对主要差异 1–7、9–12 的逐项确认，以及“定制样是自然日；现货3–5天，按需生产交期7–15天”的补充，覆盖原核对第8项。
- `docs/agent/audits/2026-12-04-p0-business-facts-review.md`。
- 只读核对父目录 `products-data/面料独立站产品数据.xlsx`，sheet `Independent Site Product Data`：第2/8/12/17/21行。最新用户确认覆盖旧表的库存色及商业政策，不修改工作簿。

## 后续替代（2026-12-04）
- 中文公司名公开展示及 Organization alternateName 中的中文值由 CHG-20261204-005-public-company-name-english-only 部分替代。英文站仅输出英文公司名及品牌；其余 P0 事实统一规则保持。
