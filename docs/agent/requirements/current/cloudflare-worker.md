---
module: cloudflare-worker
status: current
---

### REQ-WORKER-001：Worker 同时接收主路由和旧别名
- 状态：active
- 当前规则：`POST /api/contact`、`POST /api/rfq`、`POST /api/inquiry/contact`、`POST /api/inquiry/rfq` 都必须可用。
- 验收条件：四个路由都返回正确 JSON，非 POST 返回 405。
- 影响模块：`cloudflare-worker`
- 代码路径：`rfq-worker/src/index.ts`
- 测试路径：`wrangler dev`
- 最后变更编号：待确认
- 待确认事项：无

### REQ-WORKER-002：Worker 要做基础防滥用和校验
- 状态：active
- 当前规则：Worker 需要处理 CORS、Origin 白名单、JSON 解析、定制 RFQ multipart 请求体大小及附件数量、大小、类型与文件签名校验、honeypot `website`、必填字段和邮箱格式校验。
- RFQ 传入 sampleSkus 时验证 1–3 个不重复的公开 SKU，顺序和 productSku 必须一致，使用目录重建品名。旧请求不强制新增字段。邮件保留品名及款号。
- 验收条件：非法 Origin、坏 JSON、缺字段都能返回稳定错误 JSON。
- 影响模块：`cloudflare-worker`
- 代码路径：`rfq-worker/src/index.ts`、`rfq-worker/wrangler.toml`
- 测试路径：`wrangler dev`
- 最后变更编号：CHG-20270101-005-project-images
- 待确认事项：`TURNSTILE_SECRET` 已声明但当前逻辑未调用 Turnstile

### REQ-WORKER-003：邮件发送必须走 Cloudflare 原生 binding
- 状态：active
- 当前规则：Worker 通过 `env.EMAIL.send()` 发送邮件，无图通过 ctx.waitUntil() 后台发送。带图使用生成的安全文件名和二进制邮件附件，等待服务受理，不建公开图床。
- 验收条件：无图异步发信。带图受理成功后返回成功 JSON，拒收 502，超时 504。
- 影响模块：`cloudflare-worker`
- 代码路径：`rfq-worker/src/index.ts`
- 测试路径：`wrangler dev` 后观察日志
- 最后变更编号：CHG-20270101-005-project-images
- 待确认事项：`RECIPIENT_EMAIL` 需要是可投递收件箱

### REQ-WORKER-004：Worker 环境变量名必须稳定
- 状态：active
- 当前规则：当前代码和配置里稳定出现的环境名是 `TURNSTILE_SECRET`、`RECIPIENT_EMAIL`、`ALLOWED_ORIGINS` 和 `INQUIRY_API`。
- 验收条件：部署前后环境名不变，示例文件能对上代码。
- 影响模块：`cloudflare-worker`
- 代码路径：`rfq-worker/src/index.ts`、`rfq-worker/.dev.vars.example`、`rfq-worker/wrangler.toml`
- 测试路径：对照示例文件和 `wrangler dev`
- 最后变更编号：待确认
- 待确认事项：无

### REQ-WORKER-005：伪匿名实时监控事件接口
- 状态：active
- 当前规则：Worker 提供 `GET/POST /api/analytics`，使用 `AnalyticsDurableObject` 通过 SQLite 独立行与事务保存最近 5,000 条伪匿名事件。浏览器仅允许 `page_view`、`product_intent`、`quote_click`、`contact_click`、`form_open`、`form_start`、`catalog_filter`、`catalog_empty`、`sample_add`、`sample_compare`。询盘受理与邮件结果仅允许 Worker 内部记录，字段长度受限，不保存原始 IP；GET 返回当天与保留数据范围内的汇总、页面、来源及最近事件流。GET 必须提供 `MONITOR_ACCESS_TOKEN` Bearer 密钥；POST 继续接收公开站点发来的匿名浏览器事件。
- 排除规则：读取内部排除或 GA 退出 Cookie。通过来源和大小限制的已排除的浏览事件 POST 返回 204 且不写入存储。GET 的 200/401 响应使用 no-store 并以 X-Monitor-Excluded 返回本次请求的排除状态，未授权时不返回汇总。
- 验收条件：允许来源可以 POST 合法事件并以 204 返回；带有效密钥的 GET 返回 JSON 汇总；无效密钥、非法来源、事件类型或 JSON 返回稳定错误；主站未配置监控端点时页面仍使用本地事件缓冲。
- 影响模块：`cloudflare-worker`、`site-shell`
- 代码路径：`rfq-worker/src/index.ts`、`rfq-worker/wrangler.toml`、`.env.example`
- 测试路径：`cd rfq-worker && npm run deploy:dry-run`；本地 Worker GET/POST `/api/analytics`
- 最后变更编号：CHG-20261231-011-buyer-monitor
- 待确认事项：已配置生产 Worker secret 和 Pages production 变量；接口为 `https://nixiafabric.com/api/analytics`，GET 密钥保护、POST Origin 白名单、8 KB 上报限制、服务端时间、去重、UTC+8 汇总。Pages 变量通过官方单变量命令保存，旧配置保持不变。

### REQ-WORKER-006：服务端受理、邮件结果和独立日汇总
- 状态：active
- 当前规则：同一 Worker 接收正式站 /api/contact 和 /api/rfq。校验及蜜罐通过后仅对携带有效监控上下文的正式站请求异步计数。邮件服务返回成功、失败、超时（无图 10 秒，带图 25 秒）分别记录，不能推断收件箱送达。目录白名单映射型号。原始记录滚动 5000 条，日汇总 180 天，次日活动时清除前日会话去重表。
- 已排除的浏览器即使附带旧的监控上下文也不记录受理及邮件事件，保留校验和发信。
- 验收条件：公共统计 POST 不能写入受理和邮件事件。统计异常不阻止发信。日汇总不受原始记录滚动淘汰影响。
- 影响模块：cloudflare-worker
- 代码路径：rfq-worker/src/{index,monitor}.ts、rfq-worker/wrangler.toml
- 测试路径：node scripts/test-monitor.mjs、node scripts/test-monitor-conversions.mjs、npm run build、离线浏览器
- 最后变更编号：CHG-20270101-005-project-images
- 待确认事项：实际邮箱送达与 GSC 自动同步不在此验收范围。

### REQ-WORKER-007：采购事件与询盘判定
- 状态：active
- 当前规则及验收条件：新增日汇总与伪匿名判定记录，保留 180 天。仅持有监控密钥且来自正式站的管理 POST 可按原状态更新为 pending、qualified 或 invalid，过期状态返回 409。排除统计的管理员仍可判定。受理日期和渠道保持不变，发信结果按随机编号关联，禁止记录表单原文。
- 影响模块：cloudflare-worker
- 代码路径：rfq-worker/src/{buyerFunnel,monitor,index}.ts
- 测试路径：npm run build、node scripts/test-monitor-conversions.mjs、node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20261231-011-buyer-monitor

### REQ-WORKER-008 ChatGPT 来源去重

- 状态：active
- 当前规则与验收条件：仅在 AI 渠道内按来源匹配。按中国日及会话去重，受理编号关联人工判定，180 天清理，不新增上报字段，不重复累计渠道。
- 实现：rfq-worker/src/buyerFunnel.ts
- 验证：node scripts/test-monitor-conversions.mjs、npm run deploy:dry-run（rfq-worker）
- 最后变更编号：CHG-20270102-003-supplier-quotes
