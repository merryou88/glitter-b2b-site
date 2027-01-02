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

## 文章内推荐面料选样
文章有推荐产品时，导语后提供带款数的静态跳转链接。沿用 focusProducts 顺序与编辑备注，卡片显示款号、克重、门幅、起订量及供货状态，详情链接和选样按钮独立。（REQ-BLOG-030）

## 文章目录按需展开
文章目录用原生 details 和真实章节链接。首次加载时，900px 及以下有脚本则默认收起，桌面和无脚本保留展开。保留正文、推荐产品和文章结构化数据。（REQ-BLOG-031）

## 采购指南列表响应式封面
列表复用文章页响应式 WebP，保留图片替代文本、原始回退图与文章链接，首张正常加载，其余懒加载。列表使用 section，避免嵌套 main。（REQ-BLOG-032）

## 指南逐款选材说明
每篇正文后提供 2–4 款实际产品，逐款说明选材依据或验样动作，保留原编辑说明和原推荐顺序，支持进入详情和跨页选样。避免承诺未验证的测试结果。（REQ-BLOG-033）

## REQ-BLOG-036 采购与验样入口

采购指南按验样环节链接工厂。索样邮件保留换行并支持整段选中，示例区分大货起订量与小样费用。

- 实现：src/data/blogArticles.js、src/content/blog、src/pages/blog/[slug].astro
- 验证：npm run build、买家路径与双宽度浏览器测试
- 最后变更编号：CHG-20270101-029-supplier-links

### REQ-BLOG-037 幻彩布拉伸实拍

- 状态：active
- 当前规则与验收条件：五篇选料与测试文章按语境直达幻彩分类的 #stretch-demo。回弹测量与目视观察分开说明。
- 实现：blogArticles.js、42-foil-coverage-on-stretched-knit.md
- 验证：npm run build、scripts/test-fabric-videos.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-031-iridescent-demo

### REQ-BLOG-038 舞服批发用量估算

- 状态：active
- 当前规则与验收条件：用量、报价、可用幅宽、起订和库存五篇指南链接舞服页 #dancewear-order。
- 实现：blogArticles.js、src/content/blog/{06,11,15,36}-*.md
- 验证：npm run build、scripts/test-dancewear-order.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-032-dancewear-order

### REQ-BLOG-039 全息面料对照样

- 状态：active
- 当前规则与验收条件：规格、裆片、接缝指南直达 #holographic-spandex。裁片、罩层、配色指南直达 #holographic-panels。
- 实现：src/content/blog/{02,14,31,34,37,45}-*.md
- 验证：npm run build、scripts/test-holographic-pairs.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-033-holographic-pairs

### REQ-BLOG-040 啦啦队服用量与起订量核对

- 状态：active
- 当前规则与验收条件：啦啦队选材指南按胸前装饰、袖条、裙片及补单组织。起订量指南提供码米换算、整数码示例及分色核对。两篇与卷长、数量公差、计价文章直达换算区。
- 实现：blogArticles.js、src/content/blog/{27,46,69}-*.md
- 验证：npm run build、scripts/test-cheer-yardage.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-034-cheer-yardage

### REQ-BLOG-041 博客主题与询价内容对应

- 状态：active
- 当前规则与验收条件：根据每篇的采购问题编写侧栏和结尾提示。换算文章区分平方码与线性码，表面对比使用同规格货号，定制询价模板保留分段并可整段选中。常见问答与结构化数据一致。
- 实现：src/data/{editorialArticles,blogArticles}.js、src/pages/blog/[slug].astro、scripts/check-blog-content.mjs、package.json
- 验证：npm run build 包含 validate:blog。新增文章应分别设置 quoteAngle、ctaHeading、ctaText，并人工核对标题是否得到回答。
- 最后变更编号：CHG-20270101-035-blog-intent

### REQ-BLOG-042 选材段落直达商业页

- 状态：active
- 当前规则与验收条件：16 篇文章按具体选样任务链接到全息、金属、幻彩、舞服的对应段落。保留原有产品推荐和正文链接。
- 实现：src/content/blog/*.md、src/data/editorialArticles.js
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-commercial-links.cjs
- 最后变更编号：CHG-20270101-037-commercial-links

### REQ-BLOG-043 舞服分色采购与报价

- 状态：active
- 当前规则与验收条件：补单、卷间色差、分批交付、多色审批及留样五篇指南直达 #dancewear-order。
- 实现：src/content/blog、src/data/editorialArticles.js
- 验证：npm run build、node scripts/test-dancewear-order.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-039-dancewear-colors

### REQ-BLOG-045 三篇采购文章的选样入口

- 状态：active
- 当前规则与验收条件：起订量、留货、样衣用量文章分别链接 #supplier-quotes、#metallic-stock、#supplier-swatch。
- 实现：src/content/blog/{15,36,47}-*、src/data/editorialArticles.js
- 验证：npm run build、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270102-003-supplier-quotes

### REQ-BLOG-046 面料克重及用量指南

- 状态：active
- blogArticles.js 在原克重指南加入半平方米布片的重量计算和三款索样链接，在用量指南列明 100 件示例的整版、剩余排版和试样长度。数值均为假设，非工厂实测或报价。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-dancewear-order.cjs
- 最后变更编号：CHG-20270102-004-stock-weights

### REQ-BLOG-047 舞台与时装验样指南

- 状态：active
- 当前规则与验收条件：04、35、59 的正文链接到时装选料或选样，25 链接到演唱会灯光检查。新增段落须在 Markdown 二级标题之下以确保渲染。
- 实现：src/content/blog/{04,25,35,59}-*、src/data/editorialArticles.js
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-BLOG-048 从验样问题直达系列对比

- 状态：active
- 当前规则与验收条件：01、42、41、31 四篇正文分别进入幻彩、金属、全息和目录对应段落。
- 实现：src/content/blog/、src/data/editorialArticles.js
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-007-finish-pairs

### REQ-BLOG-049 面料采购指南及效果选样

- 状态：active
- 效果对比文章嵌入 FinishSwatches.astro。采用真实目录图并注明分开拍摄，三个 SKU 取自公开目录。工艺指南链接首件检查，泳装指南限定报告覆盖范围，定义指南链接采购导航。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-008-foil-guide
