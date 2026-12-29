---
change_id: CHG-20261204-006-live-visitor-monitor
status: active
date: 2026-12-04
---

# 面料站伪匿名实时监控

## Before

站点只有 GA4 配置和 CTA 事件，没有站内可查看的实时访问面板，也没有用于展示访客流、产品意向和询盘点击的第一方事件接口。

## After

- 新增 `/monitor/` noindex 监控页，按截图的卡片、事件流、热门页面和来源布局展示数据。
- Layout 记录伪匿名 `page_view`、`product_intent`、`quote_click` 和 `contact_click` 事件。
- 事件默认写入浏览器本地缓冲；配置 `PUBLIC_MONITOR_ENDPOINT` 后同步发送到 Cloudflare Worker。
- Worker 新增 `/api/analytics`，使用 Durable Object 保留最近 5,000 条事件并返回当天和累计汇总。GET 汇总必须使用 `MONITOR_ACCESS_TOKEN` Bearer 密钥访问。
- 监控页每 10 秒刷新；Worker 不可用时自动回落到本地事件数据。
- 更新隐私页，披露事件字段、浏览器存储与保留上限。

## Acceptance criteria

1. 打开任意公开页面后，事件会在同一浏览器的 `/monitor/` 页面出现；会话统计按中国标准时间计算。
2. 监控页显示 Unique Visitors、Product Intent、Quote Clicks、事件流、Top Pages 和 Traffic Sources。
3. `/monitor/` 输出 `noindex, nofollow`，不进入 sitemap。
4. Worker 的监控接口拒绝未知事件、非白名单 Origin 和无效汇总密钥，且不将原始 IP 写入事件数据。
5. `npm run build` 和 `cd rfq-worker && npm run deploy:dry-run` 通过。

## Implementation

- `src/layouts/Layout.astro`
- `src/pages/monitor.astro`
- `src/pages/privacy.astro`
- `rfq-worker/src/index.ts`
- `rfq-worker/wrangler.toml`
- `.env.example`

## Verification

已通过：`npm run build`（产品与 SEO 校验通过）、Worker `npm run deploy:dry-run`（配置打包成功）。待执行：浏览器内打开公开页面和 `/monitor/` 检查事件刷新；生产启用还需设置 Worker secret 和 Pages 环境变量。

## Impact

这是一个新增的伪匿名分析能力，不改变现有表单字段、邮件路由或公开页面导航。共享汇总由 Worker access token 保护；生产发布后应设置 Worker secret `MONITOR_ACCESS_TOKEN` 和 Pages 构建变量 `PUBLIC_MONITOR_ENDPOINT`，并按适用地区复核隐私通知和同意要求。
