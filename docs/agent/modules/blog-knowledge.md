---
module: blog-knowledge
paths:
  - src/pages/blog/index.astro
  - src/pages/blog/[slug].astro
  - src/data/blogArticles.js
  - src/data/allProducts.js
  - src/content/blog/**
  - src/data/editorialArticles.js
triggers:
  - blog
  - article
  - guide
  - material guide
  - compliance
  - sourcing guide
depends_on:
  - site-shell
  - content-data
  - inquiry-forms
requirement_docs:
  - requirements/current/blog.md
  - workflows/blog-editorial-standard.md
---

# blog-knowledge

## 职责
买家知识中心。负责文章列表、文章详情、分类筛选、关联产品和文章级 SEO 信息。

## 不负责的范围
不负责 CMS、评论、搜索服务或动态内容同步。

## 代码入口
- `src/pages/blog/index.astro`
- `src/pages/blog/[slug].astro`
- `src/data/blogArticles.js`
- `src/data/allProducts.js`

## 关键调用关系
- 列表页用 `blogCategories` 渲染筛选按钮
- 详情页用 `getStaticPaths()` 按文章 slug 生成静态页
- 详情页把 `focusProducts` 映射到产品数据，生成推荐产品卡，并按文章分类、标签和关联产品生成 Related Buyer Guides

## 数据与状态
- 当前公开文章数：29
- 具体产品 MOQ 按 `allProducts.js` 的库存状态核对：现货 50m、按需生产/定制 200m；特殊定制项目需按底布、烫印效果、颜色和图案要求单独确认
- 当前公开分类数：4
- `buyerSummary` 只有部分文章有
- `sectionNav` 由文章 headings 派生，不是手写目录
- 重要指南从相关应用/产品或文章获得内容区入口，补链不刷新文章日期。
- 三篇重点采购指南通过 `fabricComparison` 复用 `src/data/fabricComparison.js` 生成八列规格表。效果列使用可点击的产品链接，移动端按款展示。
- 可选 `sections[].links` 渲染段落相关资源链接，`imageFit: contain` 保留配图完整比例；既有图片裁剪默认不变
- 可选 `relatedGuideSlugs` 明确指定最多 3 篇相关文章，未配置时继续自动匹配
- 可选 `productNotes` 按产品 slug 在推荐卡展示选样用途说明

## 外部依赖
- `Intl.DateTimeFormat`
- `CTAButton`
- `allProducts` 作为推荐产品映射表

## 修改约束
- 改标题/slug/分类时同步检查列表页和详情页
- `focusProducts` 必须指向真实产品 slug
- 文章结构改动要注意 section 锚点生成规则
- 新选题、关键词归属、事实核验、内容审稿和发布验收遵循 `workflows/blog-editorial-standard.md`

## 验证方式
- `npm run build`
- 手动打开 `/blog/` 和一篇 `/blog/{slug}/`

## 常见问题
- 分类按钮值和文章分类不一致
- 推荐产品 slug 失效
- 标题层级变化导致目录锚点坏掉

## 首屏图片性能
文章首图通过 src/lib/responsive-image.ts 在构建时生成响应式 WebP，候选不超过源图宽度；head 预加载与图片 srcset/sizes 匹配，保留原图片语义、alt 和 OG/schema 引用。全站逐页检测遵循 REQ-SHELL-032。

## 采购内链（CHG-20261223-002-week1-sourcing-links）
舞服选样、舞台服对比、全息效果比较通过文章相关段落直达对应区域。检测范围、SGS 及出货质检指南提供报告清单入口，供应商比较与质检指南关联工厂流程。构建后核查正文片段链接及关联目标唯一 ID，保留原有文章发布日期和主应用卡片。

## 分类页内链
底布比较、舞台服效果比较与三类表面效果指南通过 section.links 链接到对应的 /collections/ 选料页。保留主应用入口与原发布日期。

Article 机构署名见 REQ-BLOG-015。采购算例使用报价变量与实物用量，遵守 REQ-PRODUCT-070 的全站价格规则。站内入链按 REQ-SHELL-042 检查。
