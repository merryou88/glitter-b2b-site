---
change_id: CHG-20261216-001-recycled-polyester-foil-sourcing
date: 2026-12-16
status: implemented
requirements:
  - REQ-BLOG-025
modules:
  - blog-knowledge
  - content-data
  - product-catalog
---

# 再生聚酯烫金面料采购证据指南

## 变更原因
按每周一三五上海时间 9:00 的博客任务轮换到可持续采购主题，填补再生成分与订单证据核对的独立搜索意图。

## 变更前
公开文章为 28 篇，已有图案选料、用量估算和缝制拉伸检查，但没有再生聚酯烫金面料的采购证据指南。

## 变更后
新增英文指南，说明纤维组成与再生来源、百分比分母、认证和加工范围、订单文件、独立样品验收及 RFQ。SGS 官方 2023 年 PDF 仅支撑 RCS/GRS 的基础范围区别，不将旧资料当作当前完整标准。两款真实产品仅作结构参考，不作再生或认证声明。公开文章更新为 29 篇。

## 验收条件
1. 独立文章路由、唯一元数据、真实日期、Article/FAQ 与 sitemap 有效。
2. 包含两张实用表、一个边界明确的假设计算、五项 FAQ 和可执行结论。
3. 真实产品链接与规格相符，明确供货及认证另行确认；文章只关联一个主应用页。
4. 博客分组和舞台服应用页可发现文章；构建、产品与内部链接检查通过。
5. commit、push 后验证对应 Cloudflare Pages 部署和正式域名。

## 影响范围
新增文章、博客与应用页入口及需求记录。不改变既有产品规格、认证状态或商业政策。

## 兼容性
使用现有文章字段与页面模板，不增加依赖、不修改共享样式。

## 实现位置
`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/pages/applications/[slug].astro`、`docs/agent/requirements/current/blog.md`、`docs/agent/modules/blog-knowledge.md`

## 验证结果
- `npm run build` 通过：18 个公开产品、64 个 HTML 页面、61 个 sitemap URL 与全部内链校验通过。
- 生成页检查通过：标题 51 字符、描述 151 字符、一个 H1、真实发布日期、Article/5 项 FAQ、两张表、两款产品来源链接、三条 Related Buyer Guides 和舞台服应用入口正确；当天仅一篇文章。
- 桌面 1280px 和移动 390px 预览通过；无页面横向溢出，表格容器可横向滚动，FAQ 可展开。`git diff --check` 通过。
- Cloudflare Pages 与正式域名检查将在推送后执行，最终结果保留于站外发布状态记录，避免为追加部署结果反复触发构建。

## 来源
2026-12-16 `blog-seo-geo` 周一三五发布任务；SGS 官方 Textile Exchange Standards Certification PDF（2023）；两款当前公开产品数据。
