---
change_id: CHG-20261226-007-images-guides-schema
date: 2026-12-26
status: implemented
requirements: [REQ-DATA-005, REQ-SHELL-007, REQ-SHELL-013, REQ-PRODUCT-055, REQ-PRODUCT-056, REQ-PRODUCT-057, REQ-FORM-009, REQ-BLOG-013]
modules: [content-data, site-shell, product-catalog, inquiry-forms, blog-knowledge]
---

# C-14 至 C-16 首屏图片、重点采购指南与结构化数据校验

## C-14 首屏图片

原有九款面料的缩略图仍会请求整张图片，隐藏的 RFQ 弹窗提前下载单独的 PNG。现在 `src/pages/products/[slug].astro` 为全部产品生成 160px 缩略图与响应式主图。`RFQQuoteModal.astro` 复用页头使用的 Logo 文件。重编码了 37 张画廊图、51 张细节图、首页背景、工厂介绍图和 Logo。源图尺寸和路径保留，原文件另存于站点外。部分密集纹理的细节图放大时会有锐度损失。

四组视口下初始请求单张均不超过 150 KB。静态候选最大为 149,910 字节。桌面、手机对比首页和代表款的截图，页面尺寸未见明显失真。18 个产品页在两种宽度下切换并返回首图均通过。详见[首屏图片前十与各页数据](../../audits/2026-12-26-first-screen-images.md)。未测正式网站的 LCP。

## C-15 三篇采购指南

三篇文章已有通用采购表和 FAQ，但缺少可直接打开产品规格页的同类比较。`src/data/blogArticles.js` 按公开型号读取 `allProducts.js`，加入效果、基布、Width、GSM 与 MOQ 对比表。`src/pages/blog/[slug].astro` 渲染效果链接，窄屏按款展示。文章保留原 URL、canonical、H1 和发布日期，更新日期为 2026-12-26。

| 原文章 slug | GSC 展示 | 采购问题 | 导语词数 | 新增产品链接 | FAQ 总数 |
|---|---:|---|---:|---:|---:|
| metallic-vs-iridescent-vs-holographic-fabric | 39 | 设计师如何按舞台灯光与图案选效果 | 48 | 3 | 5 |
| what-is-foil-fabric-wholesale-buyer-guide | 31 | 批发买家如何按用途和起订量选样 | 48 | 3 | 6 |
| hot-stamping-foil-finish-guide | 28 | 服装工厂如何比较压烫、缝制与拉伸表现 | 50 | 4 | 4 |

曝光数据来自用户提供的 GSC 页面表，统计区间未提供。每篇新增两条问答。Chrome 390px 和 1440px 检查对比表字段、产品链接、FAQ 展开和询盘入口。可见问答逐条匹配唯一 FAQPage，无页面或表格横向溢出。

## C-16 构建校验

原构建在 SEO 校验后结束。现在 `package.json` 继续执行 `scripts/validate-schema.mjs`。本地 `npm run build` 通过，解析 133 个 HTML 文件中的 645 段 JSON-LD。核对 18 个 Product 与目录 SKU、5 个应用页及 2 个集合页的 FAQPage、首页 Organization 与 llms.txt。sameAs 要求原四个指定主页，保留已加入的 Pinterest。129 个站点地图地址通过站内链接检查。

在单独副本测试空 SKU、重复 Product、损坏 JSON、缺少 sameAs、缺少 contactPoint、应用及集合分别缺少 FAQPage、llms.txt 缺型号和文件缺失。九种情况均以状态码 1 退出，恢复后通过。未修改正式构建产物或发布线上版本。

## 新品加入后复测

[变更 008](2026-12-26-CHG-20261226-008-foil-mesh.md) 新增 H2015030105 后，构建和内链检查再次通过。共检查 134 个 HTML 文件、130 个站点地图地址和 650 段 JSON-LD。19 款产品的 Product 和 llms.txt 型号全部匹配，7 个应用及集合页的 FAQPage 和首页 Organization 均通过校验。复测上述九种故障，脚本均正确报错。

四组视口下复测首页、工厂页和 19 个产品页，首屏实际请求的最大单张图片为 149,896 字节。检查 182 个首屏与画廊候选文件，最大为 149,910 字节。19 款的画廊在 390px 和 1440px 下均可切换并返回首图。新增款的首图为 140,580 字节，压缩前后平均降幅仍以有完整基线的原 18 款计算。

## 来源与边界

用户 C-14、C-15、C-16。C-17 等待三条真实评价及公开引用授权，本次未增加评价或评分数据。
