---
change_id: CHG-20261212-001-foil-pattern-comparison-guide
date: 2026-12-12
status: implemented
requirements:
  - REQ-BLOG-014
  - REQ-BLOG-022
modules:
  - blog-knowledge
  - content-data
---

# 圆点、鳞片、蛇纹与渐变烫金面料采购对比

## 变更原因
每日博客发布任务要求轮换真实采购选题、兼顾 SEO/GEO 并完成提交推送。本篇覆盖已有 backlog 中的图案选料缺口。

## 变更前
公开博客 25 篇，尚无独立的 dot / scale / snakeskin / gradient 对比指南。

## 变更后
新增英文采购文章，发布日期 2026-12-12，独立 URL 为 `/blog/dot-scale-snakeskin-gradient-foil-fabric/`。包含直接回答、采购摘要、图案选择表、四款真实产品规格及来源、裁剪与灯光判断、样品检查表、RFQ 示例和六条 FAQ。沿用机构署名及现有 Article/FAQ Schema。公开文章数增至 26。

## 验收条件
- 一个图案选料搜索意图，Fabric Selection 分组可发现，主应用页为舞台服面料。
- 四款真实相关产品：H2013090104、H2013120105、H2013090101、H2013120102；规格有产品来源与核对日期。
- 不把图案名称当作成分、弹力或耐用性证明，不虚构测试、认证或排名保证。
- 构建及产品、SEO 校验成功；检查生成页的日期、元数据、结构化数据、内链和 sitemap。

## 影响范围
文章数据、博客列表主题分组、详情应用映射及对应需求文档。保留现有文章 URL 和公共组件。

## 兼容性
使用现有文章字段与模板；没有新增依赖、环境变量或部署配置。

## 实现位置
`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`。

## 验证结果
- `npm run build` 通过：18 个公开产品校验通过，61 个 HTML 页面、58 个 sitemap URL 与全部站内链接通过 SEO 门禁。
- 新文章最终 title 为 54 字符，description 为 145 字符；Article 发布/更新日期为 2026-12-12，署名为既有 Organization；六条 FAQ 与正文数据一致。
- 生成页包含三张表格、四个有效产品推荐、一个舞台服主应用入口，博客列表与 sitemap 均包含新 URL。
- 本地浏览器确认首屏标题、图片、发布日期、摘要、正文、规格表和产品入口正常呈现；未进行全站性能复测。

## 来源
本聊天每日博客任务及用户要求写完后提交推送；产品事实来自当前 `src/data/allProducts.js` 对应公开产品记录。
