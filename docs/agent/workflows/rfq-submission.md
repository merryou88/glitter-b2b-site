# RFQ 提交流程

## 触发入口
`src/components/RfqQuoteForm.astro`，以及首页和产品卡片上的 `data-rfq-open` 询盘入口。

## 调用顺序
1. `RFQQuoteModal` 打开并注入当前产品信息。
2. `RfqQuoteForm` 校验姓名、邮箱、消息。
3. 组装 `productSku`、`productName`、`productWeight`、`productWidth` 和 `website`。
4. 无图按 JSON 发送。Applications、定制页及产品详情的项目表单可附图，按 multipart 发送 payload（原 JSON）和重复的 images 字段。由 `fetch()` 到 `${WORKER_URL}/api/rfq`。
5. 带图等待邮件服务确认，失败保留所选图片供修改。成功则跳转 `/thank-you/`。

## 涉及模块
- `inquiry-forms`
- `product-catalog`
- `cloudflare-worker`

## 输入和输出
- 输入：联系人字段 + 产品上下文
- 输出：Worker JSON 响应和成功跳转

## 环境变量
- `WORKER_URL`

## 失败处理
- 校验失败时停留在当前表单并保留输入
- 非 JSON 或网络错误时显示错误条
- 选中产品信息缺失时会回退到通用询盘文案

## 验证方法
- 从产品页或首页打开 RFQ 弹窗，提交一次有效请求

## Custom Fabric 页内询盘
定制入口使用页内锚点，按 data-custom-method 预选方式。通用弹窗打开时借用表单，关闭后清空选样上下文并归位。可见时记录页内表单曝光，不记录输入内容。带图仍通过 multipart 提交，无图使用 JSON。
