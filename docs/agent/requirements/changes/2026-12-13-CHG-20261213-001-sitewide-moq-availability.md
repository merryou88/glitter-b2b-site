---
change_id: CHG-20261213-001-sitewide-moq-availability
date: 2026-12-13
status: implemented
requirements:
  - REQ-PRODUCT-042
  - REQ-PRODUCT-063
  - REQ-FORM-012
  - REQ-BLOG-026
modules:
  - product-catalog
  - inquiry-forms
  - blog-knowledge
  - content-data
---

# 全站 MOQ 与可售状态说明统一

## 变更原因
在询盘、博客草稿和旧模板中仍有过期或含糊的 MOQ 表述；新说明需清楚区分现货和定制，并为特殊定制保留按项目确认的边界。

## 变更前
联系与 RFQ 数量字段仅提供泛化数量示例；一个现货产品的 Meta Description 使用了未经确认的 `per colorway` 条件；博客数据中的定制 MOQ 描述没有列明当前规则；泳帽采购指南草稿仍包含 109 yd 与 219 yd；未使用的旧模板固定写 100 Meters。

## 变更后
新增 `MoqAvailability.astro`，在 Contact 和 RFQ 表单共用指定的 MOQ/Availability 英文说明。数量提示改为 `Example: 50m (in-stock) / 200m (custom)`。现货产品按主数据状态使用 50m stock / 200m custom，按需生产产品为 200m；特殊定制按底布、烫印效果、颜色和图案开发要求单独确认。删除 `per colorway` 字样，更新相关博客内容、草稿及 legacy 模板 MOQ。

## 验收条件
- 18 款产品保留原有库存分类，9 款现货、9 款按需生产。
- 两类询盘表单显示统一 MOQ 说明及指定示例，表单字段和提交逻辑不变。
- 首页、产品目录和文章推荐卡按产品数据展示完整 MOQ；当前构建页面、SEO 元数据、结构化数据、博客及推广草稿无旧 MOQ 或未经确认的每色/每图案 MOQ 条件。
- 联系表单桌面及移动布局可读，页面无横向溢出。

## 影响范围
产品数据描述、联系/RFQ 表单显示、博客采购事实、项目需求文档。

## 兼容性
不改产品库存状态、价格、规格、图片、路由、canonical、表单字段名、Worker API 或邮件逻辑。

## 实现位置
`src/components/MoqAvailability.astro`、`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`、`src/data/allProducts.js`、`src/data/products.json`、`src/data/blogArticles.js`、`src/pages/index.astro`、`src/pages/products.astro`、`src/components/CheerleadingBuyerGuide.astro`、`src/pages/applications/[slug].astro`、`src/pages/factory.astro`、`docs/content/fabric-swim-cap-sourcing-guide.md`、`docs/outreach/week1-five-email-drafts-2026-09-21.md`、`docs/outreach/organic-social-content-plan-2026-09-19.md`、`src/legacy/[id].astro.bak`。

## 验证结果
`npm run build` 通过（18 款产品、64 个 HTML 页面、61 个站点地图 URL 与内部链接校验）。生成产物未命中旧 MOQ；逐项检查 18 款数据为 9 款现货/9 款按需生产且均符合 MOQ。联系表单与 RFQ 表单已在 390px 和 1280px 宽度检查，无横向溢出；随后补充唯一无障碍名称及数量提示关联。两类表单的提交脚本与改动前完全一致、字段定义不变；13 个离线模拟场景通过，包括成功、服务端拒绝、网络失败、非 JSON、必填/邮箱校验及 RFQ 多款选样，payload 与改动前一致，未发送网络请求或真实询盘。剩余首页、目录、产品详情、博客、Factory 的桌面/移动端视觉复核待完成：补验时浏览器工具被 Work 设置禁用；静态构建和内容校验不能替代视觉验收。

## 来源
用户于 2026-12-13 确认的全站 MOQ 业务规则。
