---
module: inquiry-forms
paths:
  - src/components/MoqAvailability.astro
  - src/components/ContactForm.astro
  - src/components/InquiryNextSteps.astro
  - src/pages/thank-you.astro
  - src/components/RfqQuoteForm.astro
  - src/components/RFQQuoteModal.astro
  - src/pages/contact.astro
  - src/pages/index.astro
triggers:
  - contact form
  - RFQ
  - inquiry
  - quote modal
  - data-rfq-open
  - thank-you
depends_on:
  - site-shell
  - cloudflare-worker
  - content-data
requirement_docs:
  - requirements/current/inquiry-forms.md
---

# inquiry-forms

## 职责
前端询盘入口。负责联系表单、RFQ 表单、RFQ 弹窗和到 Worker 的请求参数整理。

## 不负责的范围
不负责邮件送达本身，也不负责 Resend 旧端点。

## 代码入口
- `src/components/MoqAvailability.astro` 为联系表单和 RFQ 表单共享 MOQ/可售状态说明；提示内容在此统一维护
- `src/components/ContactForm.astro`
- `src/components/RfqQuoteForm.astro`
- `src/components/RFQQuoteModal.astro`
- `src/pages/contact.astro`
- `src/pages/index.astro`

## 关键调用关系
- `ContactForm` 和 `RfqQuoteForm` 都用 `FormData` 组装 JSON 后 `fetch()` 到 Worker
- `RFQQuoteModal` 在按钮实际打开弹窗时统一发送 `rfq_open`。它与 Layout 的 `cta_click` 读取同一触发元素的 `data-cta-location`。产品页保留原产品与路径参数，ProductDetail 仅单独记录产品专属事件。
- `RFQQuoteModal` 提供移动端左下方浮动询盘按钮，复用 `data-rfq-open`；首页也挂载该弹窗，但通过 floatingOnly 绑定浮动表单图标及首屏 `Request Sample & Quote`（`data-rfq-home-open`）入口，其他 CTA 链接与内联表单保留原行为。
- `MobileInquiryBar` 在应用页和博客文章页 ≤768px 显示底部固定询盘栏，主按钮复用 `data-rfq-open` 打开共享 RFQ 弹窗，`data-cta-location="mobile_inquiry_bar"`，WhatsApp 为次入口；产品页继续使用 ProductDetail 自带的 `mobile-inquiry-bar`。
- `InquiryNextSteps.astro` 供联系表单、RFQ 成功态与感谢页共用。成功后立即跳转，感谢页保留完整提示，详见 REQ-FORM-015。
- 成功后将一次性 GA4 lead 上下文写入 sessionStorage，并统一跳转到 `/thank-you/`；感谢页在 Analytics 就绪后发送 `generate_lead`，避免跳转取消事件请求。

## 数据与状态
- 当前前端真正消费的是 `WORKER_URL`
- `TURNSTILE_SITE_KEY` 在当前前端代码里没有被读取
- 隐藏字段 `website` 是 honeypot
- `RfqQuoteForm` 还会带上产品名、重量、宽度等上下文
- `DancewearSampleGuide` 和 `ApplicationSampleSelector` 共用 `SampleRequest`，通过 `data-rfq-selected-products` 传正式型号清单，兼容 `data-rfq-sample-codes`。弹窗按当前页选样项及目录校验后将最多三款解析到隐藏状态 `rfq-selected-products`，展示样品政策，支持返回改选及保留同页表单草稿。多款正式型号写入 productSku，名称与规格、样品条款及留言写入 message，以兼容现有 Worker 邮件模板。普通入口清除多选上下文。
- 多选路径记录选样变化/打开事件，并为成功 lead 附加 sample_path、product_codes、selected_count；实际邮箱送达不是前端成功事件的验证范围。

## 外部依赖
- 浏览器 `fetch`
- Cloudflare Worker 的 `POST /api/contact` 与 `POST /api/rfq`

## 修改约束
- 前端字段名要和 Worker 端 payload 保持一致
- 改成功/失败文案时同步检查跳转和错误区块
- 不要删 honeypot 或 `data-rfq-open`

## 验证方式
- 本地跑前端后提交表单，确认成功跳转和错误提示
- 配合 `wrangler dev` 或已部署 Worker 测试

## 常见问题
- 只改前端没改 Worker payload
- `WORKER_URL` 为空时误走备用地址
- 按钮禁用状态和输入校验不同步

- 三处入口附带 Layout 生成的可选 monitor 上下文，关闭统计时完全省略。RFQ 弹窗只上报已匹配的目录型号。未指定 WORKER_URL 时使用主站域名。

产品页的 `data-rfq-quantity` 预填 RFQ 数量。三个按钮与手动编辑共用 `estimatedQuantity`，见 REQ-FORM-016。
