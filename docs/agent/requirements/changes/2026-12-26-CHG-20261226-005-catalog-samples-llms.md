---
change_id: CHG-20261226-005-catalog-samples-llms
date: 2026-12-26
status: implemented
requirements: [REQ-PRODUCT-001, REQ-PRODUCT-040, REQ-FORM-011, REQ-SHELL-014, REQ-SHELL-043]
modules: [product-catalog, inquiry-forms, site-shell]
---

# C-03、C-05、C-12 目录筛选、应用选样与文本索引

## 变更原因与原状
产品列表只支持搜索与效果筛选。舞蹈服已有三款选样路径，但弹窗只识别这三个型号。其他应用页缺少统一的多选入口，站点也没有从公开目录生成的纯文本索引。

## 变更后和验收条件
- C-03 在 `src/pages/products.astro` 增加供货、弹力、应用三个可组合的按钮组，支持默认顺序、现货优先和最低 MOQ 优先。清除操作同步还原搜索、按钮、排序、空态及读屏计数。现货含 In-Stock Color Options。应用仅使用目录中的实际用途及匹配标签。
- C-05 在 `src/pages/applications/[slug].astro` 按 productSlugs 展示全息 3 款、啦啦队 14 款、舞台服 10 款的选样表。保留各页原有重点款比较和舞蹈服三款专用表。每个应用页至少有两个样品入口和一个报价入口。定制开发使用 custom-development 并链接样品政策。
- C-12 由 `src/pages/llms.txt.ts` 生成 UTF-8 文本。应用路由与文本索引共用 `src/data/applicationClusters.js` 的公开清单。产品、集合与指南分别读取目录、集合数据和博客记录。`public/_headers` 设置一天缓存。

## 影响范围和兼容性
`ApplicationSampleSelector.astro` 与 `DancewearSampleGuide.astro` 共用 `SampleRequest.astro`。弹窗与表单按本页选项校验正式 SKU，并按应用记录选样路径。保留旧型号属性和原有提交字段，普通报价入口清除选样上下文。更新全息和啦啦队原有按钮的位置标记。保留买家手写留言，避免切换后沿用啦啦队单款自动生成的草稿。无 Worker、产品源数据、推荐顺序或已有页面 URL 变更。

## 验证结果
- 本地 `npm run build`、产品校验、SEO、站内入链检查通过。共 18 款产品、133 个 HTML 页面和 129 个站点地图地址。
- Chrome 在 375px 和 1440px 各检查 2,100 种筛选组合。现货、四面弹、舞蹈服交集为 6 款。另在 320px、768px 检查组合、键盘、排序和清除操作。
- 在 320px、375px、1440px 检查全部五个应用页。手机与桌面逐个核对 27 个新增单款入口，复核多选上限、改选、普通报价及定制意向。12 次拦截提交的 SKU、产品名及颜色正确，未向真实接口提交。未发现控制台错误。
- `dist/llms.txt` 的 18 行数据与目录一致。37 个目标地址均有本地自规范页面，正式域名逐个返回 HTTP 200。新文本文件和缓存规则仅在构建包中检查，尚未部署。

## 来源
用户 C-03、C-05 和 C-12 需求。

目录布局和筛选部分已由 CHG-20261231-003-catalog-filters 替代，其他记录保留。
