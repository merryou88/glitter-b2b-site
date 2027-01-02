---
module: cloudflare-worker
paths:
  - rfq-worker/src/referenceImages.ts
  - rfq-worker/src/index.ts
  - rfq-worker/wrangler.toml
  - rfq-worker/.dev.vars.example
triggers:
  - api/contact
  - api/rfq
  - inquiry-worker
  - turnstile
  - email
  - CORS
  - send_email
depends_on:
  - inquiry-forms
  - site-shell
requirement_docs:
  - requirements/current/cloudflare-worker.md
---

# cloudflare-worker

## 职责
处理联系和 RFQ 询盘的 Cloudflare Worker。负责路由、校验、CORS、honeypot、邮件发送，以及伪匿名实时监控事件的接收和汇总。

## 不负责的范围
不负责前端 UI，也不负责产品/博客内容。

## 代码入口
- `rfq-worker/src/index.ts`
- `rfq-worker/wrangler.toml`
- `rfq-worker/.dev.vars.example`

## 关键调用关系
- `handleRequest()` 处理 `OPTIONS`、`POST`、路由分发和 JSON 响应
- `sendEmailWithTimeout()` 于无图后台发送与带图同步等待受理。readProjectUpload 限制定制参考图并生成邮件附件。
- `EMAIL.send()` 是唯一真实邮件通道
- `/api/analytics` 跳过标记为内部或已退出的浏览器事件，GET 响应确认排除状态，其余事件转发到 `AnalyticsDurableObject`；Durable Object 以 SQLite 独立行、事务和事件 ID 去重保留最近 5,000 条事件，用于监控页的当天汇总和最近事件流

## 数据与状态
- `Env` 里有 `EMAIL`、`TURNSTILE_SECRET`、`RECIPIENT_EMAIL`、`ALLOWED_ORIGINS`、`INQUIRY_API`
- 当前请求路径实际读取的是 `EMAIL`、`RECIPIENT_EMAIL` 和 `ALLOWED_ORIGINS`
- `TURNSTILE_SECRET` 已声明，但当前代码没有调用 Turnstile 校验

## 外部依赖
- Cloudflare `send_email` binding
- `wrangler` secrets
- 受限 CORS 原点列表

## 修改约束
- 保持 `success` / `message` JSON 形状稳定
- 兼容 `/api/contact`、`/api/rfq` 和旧别名
- 变更邮件模板时别改坏字段验证顺序

## 验证方式
- `cd rfq-worker && wrangler dev`
- `cd rfq-worker && wrangler deploy --dry-run`

## 常见问题
- 允许源漏写导致 403
- 收件箱未验证导致邮件发送失败
- 以为 TURNSTILE_SECRET 已接入，但其实当前逻辑没用到
- 监控页显示 Local preview 时，检查主站是否配置 `PUBLIC_MONITOR_ENDPOINT`，以及 Worker 是否已部署 Durable Object migration

- rfq-worker/src/monitor.ts 实现 AnalyticsDurableObject，保留 180 天日汇总。内部 inquiry 请求与公开浏览事件分离，表单原文不进入统计。

## 采购清单
RFQ 传入 sampleSkus 时验证 1–3 个不重复的公开 SKU，顺序和 productSku 必须一致，使用目录重建品名。旧请求不强制新增字段。邮件保留品名及款号。

## 采购事件与询盘判定
新增日汇总与伪匿名判定记录，保留 180 天。仅持有监控密钥且来自正式站的管理 POST 可按原状态更新为 pending、qualified 或 invalid，过期状态返回 409。排除统计的管理员仍可判定。受理日期和渠道保持不变，发信结果按随机编号关联，禁止记录表单原文。（REQ-WORKER-007）

### REQ-WORKER-008 ChatGPT 来源去重

- 状态：active
- 当前规则与验收条件：仅在 AI 渠道内按来源匹配。按中国日及会话去重，受理编号关联人工判定，180 天清理，不新增上报字段，不重复累计渠道。
- 实现：rfq-worker/src/buyerFunnel.ts
- 验证：node scripts/test-monitor-conversions.mjs、npm run deploy:dry-run（rfq-worker）
- 最后变更编号：CHG-20270102-003-supplier-quotes
