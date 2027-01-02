# 入口路由

| 任务关键词 | 必读文档 | 可能追加读取 | 需求文档 | 主要代码路径 |
|---|---|---|---|---|
| 面料定制 / Custom Fabric | `modules/company-pages.md`、`modules/inquiry-forms.md` | `modules/site-shell.md` | `requirements/current/company-pages.md`、`requirements/current/inquiry-forms.md` | `src/pages/custom-fabric.astro`、`src/components/ProductDetail.astro` |
| 时装与舞台面料专题 | `modules/product-catalog.md`、`modules/site-shell.md` | `modules/blog-knowledge.md` | REQ-SHELL-065、REQ-PRODUCT-104、REQ-DATA-012、REQ-BLOG-047 | `src/pages/applications/[slug].astro`、`src/data/applicationBuying.js`、`src/data/applicationClusters.js` |
| 新增/修改页面 | `architecture.md`、`modules/site-shell.md` | `modules/company-pages.md`、`modules/product-catalog.md`、`modules/blog-knowledge.md` | `requirements/current/site-shell.md`、相关业务页需求 | `src/pages/**` |
| Layout / Header / Footer | `modules/site-shell.md` | `workflows/page-rendering.md` | `requirements/current/site-shell.md` | `src/layouts/Layout.astro`、`src/components/Header.astro`、`src/components/Footer.astro` |
| Astro 组件 | `architecture.md`、`conventions.md` | 对应模块文档 | 对应 current 需求 | `src/components/**` |
| Tailwind / 全局样式 | `conventions.md`、`modules/site-shell.md` | `workflows/page-rendering.md` | `requirements/current/site-shell.md` | `src/styles/global.css` |
| 响应式问题 | `conventions.md`、相关模块文档 | `modules/site-shell.md`、`modules/product-catalog.md`、`modules/inquiry-forms.md` | 相关 current 需求 | 相关页面与组件 |
| 图片 / 静态资源 | `modules/content-data.md` | `modules/product-catalog.md`、`modules/blog-knowledge.md` | `requirements/current/content-data.md` | `public/**`、`src/data/**` |
| 联系表单 | `modules/inquiry-forms.md` | `workflows/contact-form-submit.md`、`workflows/worker-request-flow.md` | `requirements/current/inquiry-forms.md`、`requirements/current/cloudflare-worker.md` | `src/components/ContactForm.astro`、`src/pages/contact.astro` |
| Cloudflare Functions / Worker | `modules/cloudflare-worker.md` | `workflows/worker-request-flow.md` | `requirements/current/cloudflare-worker.md` | `rfq-worker/src/index.ts`、`rfq-worker/wrangler.toml` |
| Resend 邮件 | `modules/legacy-resend-api.md` | `workflows/legacy-resend-flow.md` | `requirements/current/legacy-resend-api.md` | 已废弃，当前无代码入口 |
| 样品测试清单 / 打印资源 | `modules/site-shell.md` | `modules/company-pages.md`、`modules/blog-knowledge.md` | `requirements/current/site-shell.md` REQ-SHELL-045 | `src/pages/resources/sample-test-checklist.astro` |
| 烫金面料采购指南与三款索样 | `modules/site-shell.md`、`modules/blog-knowledge.md` | `modules/inquiry-forms.md` | REQ-SHELL-067、REQ-BLOG-049、REQ-FORM-032 | `src/pages/resources/foil-fabric-guide.astro`、`src/components/FinishSwatches.astro` |
| GEO / 现货四面弹 / 引用抽测 | `modules/site-shell.md`、`modules/product-catalog.md` | `modules/company-pages.md` | REQ-SHELL-062、REQ-PRODUCT-101、REQ-COMPANY-028 | `src/components/GeoReport.astro`、`src/components/FabricChecks.astro`、`src/data/stockFourWay.js` |
| SEO / Meta / Schema | `modules/site-shell.md` | `workflows/seo-metadata.md` | `requirements/current/site-shell.md` | `src/layouts/Layout.astro`、相关页面 frontmatter |
| 候选产品 / 下一批上架 / 30 天产品计划 | `modules/product-catalog.md`、`modules/content-data.md` | `workflows/next-product-candidate-plan.md` | `requirements/current/product-catalog.md` | 用户确认后才涉及 `src/data/allProducts.js`、`public/images/products/**` |
| 构建 / 部署 | `architecture.md` | `workflows/build-deploy.md` | `requirements/current/content-data.md`、`requirements/current/cloudflare-worker.md` | `package.json`、`rfq-worker/package.json` |
| 测试 / 线上故障 | `conventions.md` | 相关 workflow 与模块文档 | 相关 current 需求 | 根目录脚本与目标代码 |
| 需求新增 / 需求变更 | `requirements/INDEX.md`、`requirements/CHANGE_TEMPLATE.md` | 对应模块文档 | 对应 current 需求 | 相关代码路径 |
| 博客选题 / 写作 / 审稿 / 发布 | `workflows/blog-editorial-standard.md`、`modules/blog-knowledge.md` | `requirements/current/blog.md`、博客关键词矩阵审计 | `requirements/current/blog.md` | `src/content/blog/**`、`src/data/editorialArticles.js`、`src/data/blogArticles.js`、`src/pages/blog/**` |
| 舞蹈服 / dancewear / 选样路径 | `modules/product-catalog.md`、`modules/inquiry-forms.md` | `workflows/worker-request-flow.md` | `requirements/current/product-catalog.md`、`requirements/current/inquiry-forms.md` | `src/components/DancewearSampleGuide.astro`、`src/pages/applications/[slug].astro`、`src/components/RFQQuoteModal.astro`、`src/components/RfqQuoteForm.astro` |

| 实时监控 / monitor / analytics | `modules/cloudflare-worker.md`、`modules/site-shell.md` | `workflows/build-deploy.md` | `requirements/current/site-shell.md` REQ-SHELL-037~039、050、`requirements/current/cloudflare-worker.md` REQ-WORKER-005~007、REQ-FORM-013、020 | `src/pages/monitor.astro`、`rfq-worker/src/index.ts`、`rfq-worker/src/monitor.ts`、`scripts/test-monitor.mjs` |

公司介绍与义乌展厅地址归入 /factory/，参见 modules/company-pages.md 和 REQ-COMPANY-024。
