# Worker 请求流程

## 触发入口
来自前端表单或外部客户端的 `POST /api/contact`、`POST /api/rfq`，以及旧别名 `/api/inquiry/contact`、`/api/inquiry/rfq`。

## 调用顺序
1. 处理 `OPTIONS` 预检。
2. 检查 method 是否为 `POST`。
3. 校验 `Origin` 是否在允许列表。
4. 解析 JSON，或由 readProjectUpload 解析 RFQ multipart 的 payload 和 images，限制总大小、数量、单图大小、MIME 和文件签名。
5. 检查 honeypot `website`。
6. 按路由分发到 contact 或 RFQ 验证。RFQ 传入 sampleSkus 时验证 1–3 个不重复的公开 SKU，顺序和 productSku 必须一致，使用目录重建品名。旧请求不强制新增字段。邮件保留品名及款号。
7. 构建邮件，无图后台发送，有图等待服务确认。仅对未排除且有有效监控上下文的正式站请求异步记录受理与邮件服务结果。

## 涉及模块
- `cloudflare-worker`
- `inquiry-forms`

## 输入和输出
- 输入：询盘 JSON 或带图 multipart
- 输出：`{ success: true }` 或带 `message` 的错误 JSON

## 环境变量
- `ALLOWED_ORIGINS`
- `RECIPIENT_EMAIL`
- `TURNSTILE_SECRET`（当前代码声明了，但未实际使用）

## 失败处理
- 非法 Origin 返回 403
- 非 POST 返回 405
- 路由不匹配返回 404
- JSON 解析失败或字段缺失返回 400
- 邮件失败记日志，有有效监控上下文时异步计入失败或超时。统计失败不阻塞发信，无图不回滚成功响应，有图失败返回 502、超时返回 504。

## 验证方法
- `cd rfq-worker && wrangler dev`
- 查看控制台日志和返回码
