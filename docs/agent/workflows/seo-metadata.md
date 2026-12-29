# SEO 元数据流程

## 触发入口
任何使用 `Layout.astro` 的页面。

## 调用顺序
1. 页面先准备 `title`、`description`、`canonical`、`image`、`robots` 和 `structuredData`。
2. `Layout` 补齐 Organization / WebSite JSON-LD。
3. 页面级 JSON-LD 再追加到 `<head>`。
4. 首页在 `index.astro` 生成静态面料背景的响应式 WebP，并通过 `Layout` 的 head 插槽预加载；srcset/sizes 与 `HomeHero` 内的图片一致。
5. `astro.config.mjs` 生成站点级 sitemap。
6. SEO 校验后由 `scripts/validate-schema.mjs` 解析静态 HTML 中的 JSON-LD，对照公开清单检查产品、应用、集合、首页机构与 llms.txt。
7. `scripts/validate-ai-readiness.mjs` 对照目录与源数据校验必需回答、表头、更新日期、机构、电话、禁用表述、结构化数据和文本索引，见 REQ-SHELL-044。

## 涉及模块
- `site-shell`
- `product-catalog`
- `blog-knowledge`
- `company-pages`

## 输入和输出
- 输入：页面 frontmatter 与 `Astro.url`
- 输出：canonical、OG/Twitter tags、JSON-LD、sitemap

## 环境变量
- 无运行时环境变量

## 失败处理
- title/canonical/slug 不一致会直接影响分享和索引结果
- `thank-you` 被 sitemap 过滤

## 验证方法
- `npm run build`
- 查看页面源代码和 `/sitemap-index.xml`
