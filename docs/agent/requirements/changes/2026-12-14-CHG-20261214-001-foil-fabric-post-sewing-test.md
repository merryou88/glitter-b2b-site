---
change_id: CHG-20261214-001-foil-fabric-post-sewing-test
date: 2026-12-14
status: implemented
requirements:
  - REQ-BLOG-014
  - REQ-BLOG-024
modules:
  - blog-knowledge
  - content-data
  - product-catalog
---

# 缝制与拉伸后烫金面料测试指南

## 变更原因
面料采购方需要判断烫金、镭射或虹彩弹力面料在真实缝制和工作张力下是否仍符合设计要求。既有样品文章覆盖了批量前的样品筛选，但缺少一篇只聚焦“缝制后与拉伸后如何记录和放行”的操作指南。

## 变更前
REQ-BLOG-014 将 `How to Test Foil Fabric After Sewing and Stretching` 列为下一批优先内容缺口。公开博客没有独立页面说明代表性试片、工作拉伸、释放后观察和保留样记录之间的关系。

## 变更后
- 新增 `/blog/how-to-test-foil-fabric-after-sewing-stretching/`，说明如何按实际面料方向、针线、线迹、缝份、里布和边缘处理制作代表性试片。
- 用两张表分别记录缝制条件和放松/工作拉伸/释放后观察；明确最大拉伸不等于回复表现。
- 推荐 3 个公开产品作为对比起点，规格只引用当前产品数据；要求买方保留未缝制布样、缝制试片和验收记录。
- 将文章接入博客 Testing & Compliance 分组、舞台服应用页、舞蹈服应用页和 Related Buyer Guides；公开文章数更新为 28。

## 验收条件
1. 文章静态路由、SEO 元数据、canonical、发布日期、Article 与 FAQ Schema 可生成。
2. 正文包含缝制试片步骤、两张采购检查表、询价字段、决策清单和 5 项 FAQ。
3. 产品事实只反映公开产品数据；正文不把筛选建议描述为实测结果、认证耐久性或统一性能保证。
4. 文章只关联舞台服应用页及 2–4 个真实产品，博客分组和应用页入口可发现文章。
5. `npm run build`、`npm run validate:products` 和生成页检查通过。

## 影响范围
新增一篇测试/采购指南和对应入口；不改变既有文章 URL、产品规格、询盘规则或应用页核心文案。

## 实现位置
`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/pages/applications/[slug].astro`、`docs/agent/requirements/current/blog.md`、`docs/agent/modules/blog-knowledge.md`

## 验证结果
- `npm run build` 通过：18 个公开产品、63 个 HTML 页面、60 个 sitemap URL 及全部内部链接通过校验。
- 新文章生成页 title（51 字符）、canonical、2026-12-14 发布日期、Article 与 5 项 FAQ Schema、2 张采购表格、3 个产品链接和 3 条 Related Buyer Guides 内链通过检查。
- 博客首页、舞台服应用页和舞蹈服应用页均能发现文章；`git diff --check` 通过。
- Cloudflare Pages check for commit `c6cc157` completed successfully; formal article, blog index and homepage each returned HTTP 200. The deployed article title, canonical, date and structured data match the local build. Homepage latest Hero image is present.

## 来源
2026-12-14 每日 Blog 发布任务；REQ-BLOG-014 的真实采购内容缺口。
