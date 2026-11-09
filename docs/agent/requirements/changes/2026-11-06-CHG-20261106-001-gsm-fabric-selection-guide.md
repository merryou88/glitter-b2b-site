# CHG-20261106-001 GSM Fabric Selection Guide

- Date: 2026-11-06
- Status: implemented
- Requirements: REQ-BLOG-020, REQ-DATA-002
- Modules: blog-knowledge, content-data, product-catalog

## 变更原因

现有 GSM/oz 文章主要解决单位换算问题，缺少针对舞蹈服与舞台服装采购的 GSM 选料决策指南。

## 变更前

公开博客有 GSM 单位换算内容，但没有围绕服装版型、底布、表面效果和样布审核来选择面料克重的独立文章。

## 变更后

新增 `How to Choose GSM for Dancewear and Stage Costume Fabric`，使用现有产品数据中的真实规格作为不同产品示例，并说明 GSM 不能单独判断质量、厚度、遮盖度或适用性。文章关联舞台服装应用页、四款真实产品、GSM/oz 换算指南和样布比较指南，并加入询价清单、采购检查表及 FAQ。

## 验收条件

- 生成独立文章路由并出现在 Blog 资源分组。
- 文章只服务 GSM 选料这一搜索意图，不把规格示例写成服装适用承诺。
- 应用页与推荐产品均真实有效，推荐产品数量为 2–4 款。
- 构建、SEO 和产品数据校验通过。

## 影响范围

Blog 静态数据、列表分组、文章应用页优先级和内容需求文档。

## 兼容性

不改变既有文章 URL、页面模板、产品数据或询盘流程。

## 实现位置

- `src/data/blogArticles.js`
- `src/pages/blog/index.astro`
- `src/pages/blog/[slug].astro`
- `docs/agent/requirements/current/blog.md`
- `docs/agent/requirements/current/content-data.md`
- `docs/agent/requirements/INDEX.md`

## 验证结果

待验证。

## 来源

用户确认的大纲与当前产品数据。
