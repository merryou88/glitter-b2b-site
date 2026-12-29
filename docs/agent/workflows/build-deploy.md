# 构建和部署流程

## 触发入口
本地发布、Cloudflare Pages 构建、Worker 发布。

## 调用顺序
1. 根目录 `npm run build`。
2. Astro 输出静态站点。
3. `scripts/inline-home-styles.mjs` 内联全部静态 HTML 的本地 CSS；目录图、首页桌面首图、应用/文章首图和全部公开产品画廊由 Astro 构建期生成响应式 WebP，图库同时生成缩略图。
4. `npm run validate:products` 检查产品数据，`npm run validate:seo` 检查 SEO 与内部链接，随后 `npm run validate:schema` 检查 JSON-LD 和 llms.txt，最后 `npm run validate:ai` 核对直接回答、规格表、日期、商业表述及机构信息。任一校验失败均中止构建。
5. Cloudflare Pages 部署静态产物。
6. 需要询盘后端时，进入 `rfq-worker/` 独立部署 Worker。

## 涉及模块
- `site-shell`
- `content-data`
- `product-catalog`
- `cloudflare-worker`
- `legacy-resend-api`

## 输入和输出
- 输入：源代码、数据文件、图片、环境变量
- 输出：静态站点、sitemap、Worker 发布包

## 环境变量
- `WORKER_URL`
- `TURNSTILE_SITE_KEY`
- Worker 侧的 `TURNSTILE_SECRET`、`RECIPIENT_EMAIL`、`ALLOWED_ORIGINS`

## 失败处理
- 产品数据校验失败会让构建失败
- Worker 发布失败与站点构建失败彼此独立

## 验证方法
- `npm run build`
- `cd rfq-worker && npm run deploy:dry-run`

## 全站性能复测
- 将 Lighthouse 13.5.0 安装到站外隔离目录：`npm install --prefix /tmp/nixia-performance-tools lighthouse@13.5.0`。不改生产依赖。
- `LIGHTHOUSE_DIR=/tmp/nixia-performance-tools/node_modules node scripts/audit-performance.mjs live` 检查线上；`local` 检查已生成的 dist，必要时设置 CHROME_PATH。
- 默认使用官方 desktop 预设，40ms RTT / 10240Kbps / CPU 1x / 1350×940，冷缓存、顺序执行，不屏蔽请求。可通过 AUDIT_PATH 仅复测指定路由；传入新的输出文件名创建独立一轮，已有 measured 页会跳过以便续跑。
- local 服务压缩 HTML/CSS/JS，但不代表 Cloudflare 网络、注入脚本和 Google 在线运行环境；不得将两种分数当作严格受控前后提升。Google 在线服务不可用时，保留失败原因并在发布后补验。

## 实时监控发布
- `PUBLIC_MONITOR_ENDPOINT=https://nixiafabric.com/api/analytics` 为 Pages production 构建变量；网址是公开配置，即使后台以 Secret 类型存储也会进入构建页面。
- Worker `MONITOR_ACCESS_TOKEN` 是真正的秘密，只用于读取统计，不能进入前端构建变量。
- Worker 路由 `nixiafabric.com/api/analytics*` 使用现有询盘 Worker；其余路由不变。
- 本地验证 `node scripts/test-monitor.mjs` 覆盖授权、CORS、无效请求、并发写入、去重、保留上限和采集 opt-out。
- 从当前线上 Git 版本加本次监控文件构建独立发布包，避免把其他未提交内容发布。此次使用 Pages direct upload；源代码仍保存在当前工作区，未来 Git 发布必须包含本次监控改动，否则可能覆盖监控页面。

## 监控页访问保护
- Pages production 的 `MONITOR_PAGE_PASSWORD` Secret 为页面登录密码，不带 PUBLIC_ 前缀、不放入静态构建。用户名 admin。
- 部署目录需含根目录 `functions/_middleware.js`；本地 `wrangler pages deploy dist` 会编译并上传它。
- `_routes.json` 必须让监控路径（包括编码别名）进入 Functions，其他页面由中间件透传。Preview 未配置 Secret 时保持拒绝访问，不回退到公开页。
- 旧的、不带中间件且仍可访问监控页的部署别名，须在新版本上线和验证后撤下，保留代码及配置备份。
- 当前 Access API 无权限，不能声称已启用邮箱白名单。

- 自有域名 `/monitor*` 同时由现有 Worker 做入口验证，避免后续 Pages 发布漏传 Functions 时主站面板意外公开。Worker `MONITOR_ACCESS_TOKEN` 与 Pages `MONITOR_PAGE_PASSWORD` 必须同步；密钥轮换需两处一起更新。

- 先发布 Worker（保留生产变量），核对同域 /api/contact 与 /api/rfq 对空请求返回 400，再发布 Pages。此次同域入口使用未配置 WORKER_URL 的构建。Worker 构建需要仓库内 src/data/allProducts.js 和 functions/_middleware.js。使用 Node 24 运行 node scripts/test-monitor-conversions.mjs 离线验证发信结果。
