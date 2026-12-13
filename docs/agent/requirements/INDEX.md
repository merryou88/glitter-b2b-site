# 需求路由表

| 业务模块 | 当前需求文档 | 需求编号 | 最近变更 | 相关代码 |
|---|---|---|---|---|
| 站点壳 / SEO | `current/site-shell.md` | `REQ-SHELL-001~034` | CHG-20261210-002-core-application-page-search-intent | `src/layouts/Layout.astro`、`src/components/Header.astro`、`src/components/Footer.astro`、`src/components/FloatingContact.astro`、`src/components/HomeHero.astro`、`src/pages/index.astro`、`src/pages/products.astro`、`src/pages/products/[slug].astro`、`src/pages/applications/index.astro`、`src/pages/applications/[slug].astro`、`scripts/validate-seo.mjs`、`scripts/inline-home-styles.mjs` |
| 内容数据 | `current/content-data.md` | `REQ-DATA-001~006` | CHG-20261106-001-gsm-fabric-selection-guide | `src/data/allProducts.js`、`src/data/blogArticles.js`、`src/data/products.json`、`public/images/**`、`products-data/original-images/**`、`products-data/original-videos/**` |
| 产品目录 | `current/product-catalog.md` | `REQ-PRODUCT-001~062` | CHG-20261211-001-confirm-three-fabric-compositions | `src/data/allProducts.js`、`src/data/applicationClusters.js`、`src/data/productDecisionGuides.js`、`src/pages/products.astro`、`src/pages/products/[slug].astro`、`src/pages/applications/[slug].astro`、`src/components/ProductDetail.astro`、`scripts/inline-home-styles.mjs`、`workflows/next-product-candidate-plan.md` |
| 博客知识中心 | `current/blog.md` | `REQ-BLOG-001~023` | CHG-20261213-001-dancewear-fabric-consumption-guide | `src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/data/blogArticles.js`、`src/components/ProductDetail.astro` |
| 联系 / RFQ 表单 | `current/inquiry-forms.md` | `REQ-FORM-001~011` | CHG-20261205-001-dancewear-sample-path | `src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`、`src/components/RFQQuoteModal.astro`、`src/pages/index.astro`、`src/pages/thank-you.astro` |
| Cloudflare Worker | `current/cloudflare-worker.md` | `REQ-WORKER-001~004` | 待确认 | `rfq-worker/src/index.ts`、`rfq-worker/wrangler.toml` |
| 公司 / 政策页 | `current/company-pages.md` | `REQ-COMPANY-001~016` | CHG-20261204-005-public-company-name-english-only | `src/pages/about.astro`、`src/pages/factory.astro`、`src/pages/certifications.astro`、`src/pages/sample-policy.astro`、`src/pages/privacy.astro`、`src/pages/thank-you.astro`、`src/pages/404.astro` |
| 旧 Resend 端点 | `current/legacy-resend-api.md` | `REQ-LEGACY-001~002` | CHG-20260930-004-retire-legacy-rfq-submit | 已废弃，当前无代码入口 |
