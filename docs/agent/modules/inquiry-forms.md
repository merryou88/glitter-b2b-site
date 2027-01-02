---
module: inquiry-forms
paths:
  - src/components/SampleList.astro
  - src/lib/sampleList.ts
  - src/components/MoqAvailability.astro
  - src/components/ContactForm.astro
  - src/components/InquiryNextSteps.astro
  - src/pages/thank-you.astro
  - src/components/ProjectImages.astro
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
- `ContactForm` 和 `RfqQuoteForm` 都用 `FormData` 组装 JSON 后 `fetch()` 到 Worker。ProjectImages 在 Applications、定制页及产品详情定制模式使用，带图时改用 multipart，文件仅保存在当前页内存。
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
- `DancewearSampleGuide` 和 `ApplicationSampleSelector` 共用 `SampleRequest`，通过 `data-rfq-selected-products` 传正式型号清单，兼容 `data-rfq-sample-codes`。弹窗按清单或单款来源及目录校验后将最多三款解析到隐藏状态 `rfq-selected-products`，展示样品政策，支持返回改选及保留同页表单草稿。多款正式型号写入 productSku，名称与规格、样品条款及留言写入 message，以兼容现有 Worker 邮件模板。普通入口清除多选上下文。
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

## 跨页面选样
My samples 在同源 localStorage 中仅保存最多三个公开 SKU，目录、详情、系列和应用页共享并按选择顺序对比。可从有清单的公共页头查看、移除、索样。仅当选中款式均在当前应用表内时自动预填该用途。单款入口不自动带入清单。提交失败保留，受理后只移除本次已提交的选样。
姓名和邮箱必填。Applications 的 Discuss Your Project 固定定制类型，省略类型选择，桌面双列、移动单列。优先展示姓名、邮箱、公司、目的国、用途、数量和项目描述，电话、色号及交期折叠。交易条件位于桌面侧栏或手机顶部。其他普通入口公司和询盘类型保持可见。样品优先显示目的国和用途，报价优先显示数量和目的国，定制优先显示用途、数量、目的国、交期和留言。普通与多款颜色参考分开，其他选填项折叠。切换类型保留输入。

## 推荐卡片共享选样
首页精选、应用推荐和博客卡片按公开 SKU 复用 My samples，最多三款，同一款在不同入口状态同步。单款询样与多款清单分开。无脚本时隐藏选样按钮并保留详情链接。（REQ-FORM-017）

## 按采购意图展示交易条件
CTAButton 可指定询盘类型，工厂与样品页按索样或定制打开。RFQ 单款匹配目录 MOQ，多款分别展示，定制需求提示定制大货 MOQ。两类表单可展开费用、运费和交期。联系表单保留姓名、邮箱、留言必填和主题及型号预填，数量、公司、电话可展开，折叠不清空。原接口和校验保持不变。（REQ-FORM-018）

## 移动询盘可见性与焦点
已有移动询盘底栏时隐藏重复浮动图标。首页内联和联系页输入期间在 768px 及以下暂时隐藏浮钮。打开 RFQ 从顶部开始，聚焦关闭按钮，键盘循环包括折叠控件且跳过隐藏字段。不展示空白商品规格。（REQ-FORM-019）

## 询盘邮件核对编号
带监控上下文且未排除的正式站询盘在内部通知邮件中附 Inquiry ID，供业务人员对照判定。收件地址、用户表单、成功响应不变。（REQ-FORM-020）

## 标准样和定制样（REQ-FORM-021）

单款询盘、混合选样清单、表单与询盘正文共享样品说明，不按库存推断收费。统一政策见 src/data/samplePolicy.js。现货和按单生产款的标准色卡和小样均免费。仅定制样收费，如改色或换底布。买家承担国际运费。现货布样准备需 1–3 个工作日，其他标准样按款确认，定制样在确认后需 3–5 个自然日。

### REQ-FORM-022：定制项目询盘
RFQQuoteModal 与 RfqQuoteForm 在定制页和产品定制入口提供三种方式，支持切换。仅现有款提交货号，来样和来图可填性能要求。底布、颜色与图片可选，说明合并到 message。沿用 custom-development 和原图片限制，普通询盘不得携带隐藏字段或附件。

- REQ-FORM-022（CHG-20270101-013-sample-matching）：来样询盘提示等待工厂确认后再寄样，保留现有图片附件功能，不增加视频上传。

- REQ-FORM-022（CHG-20270101-015-inline-custom-inquiry）：定制页复用唯一的 RfqQuoteForm。姓名、邮箱必填，方式、适用的货号、用途、数量、描述和图片直接展示，公司、电话、底布、颜色、性能、目的地和交期可展开。通用询盘暂用同一表单，关闭后恢复定制方式，普通询盘不发送定制专属字段或图片。

REQ-FORM-023。仅同页同款已播放时给询盘附加 video_status，复用成功事件。

目录 Inquire 入口复用单款 RFQ，预选商品并将可编辑留言移到首要字段区，初始问题为 Could you please confirm the fabric weight (GSM) for this product? 同页按款号分别保留克重草稿，与普通询盘、选样留言分开。保持既有提交接口。（REQ-FORM-024）

### REQ-FORM-025 舞服批发用量估算

- 状态：active
- 当前规则与验收条件：估算有效时，按所选款号与供货方式预填可编辑的报价数量。无效时禁用，切换索样清除未改动的估算预填。复用原 RFQ 接口。
- 实现：DancewearOrderPlanner.astro、scripts/test-dancewear-order.cjs
- 验证：npm run build、scripts/test-dancewear-order.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-032-dancewear-order

### REQ-FORM-026 全息面料对照样

- 状态：active
- 当前规则与验收条件：全息页可直接申请两款对照样，分别为 H2013090102 与 H2013090101、H2013120102 与 H2013120105。复用多款询价，不覆盖已保存的样品。自行选样仍限三款。
- 实现：HolographicSamplePairs.astro、applications/[slug].astro、scripts/test-holographic-pairs.cjs
- 验证：npm run build、scripts/test-holographic-pairs.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-033-holographic-pairs

### REQ-FORM-027 啦啦队服用量与起订量核对

- 状态：active
- 当前规则与验收条件：换算报价预填货号、原始码数、换算米数及供货方式。保留实际需求和已编辑的留言。输入无效时禁止从换算入口发起报价。
- 实现：CheerYardage.astro、CheerleadingBuyerGuide.astro、scripts/test-cheer-yardage.cjs
- 验证：npm run build、scripts/test-cheer-yardage.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-034-cheer-yardage

### REQ-FORM-028 舞服分色采购与报价

- 状态：active
- 当前规则与验收条件：预填货号、供货方式、合计与逐色实际米数。重复色名、缺失或无效数量禁止预填。沿用 estimatedQuantity。
- 实现：DancewearOrderPlanner.astro、scripts/test-dancewear-order.cjs
- 验证：npm run build、node scripts/test-dancewear-order.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-039-dancewear-colors

### REQ-FORM-029 舞服现货双款询价

- 状态：active
- 当前规则与验收条件：舞服供应商比较按钮复用现有弹窗，准确带入 H2013060101 和 H2013120101，保留自选入口。
- 实现：src/components/DancewearSampleGuide.astro
- 验证：npm run build、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270102-003-supplier-quotes

### REQ-FORM-030 三款现货索样与尾版预填

- 状态：active
- RFQQuoteModal.astro 允许集合页展示的款号参与多款索样，三款为 H2013120107、H2013120101、H2015030102。舞服询价沿用原数量字段，剩余排版留空、负数或超过两位小数时清除预填并禁用报价入口。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-dancewear-order.cjs
- 最后变更编号：CHG-20270102-004-stock-weights

### REQ-FORM-031 系列页双款索样

- 状态：active
- 当前规则与验收条件：复用系列页已有款号校验，按固定顺序传入两款，类型为 sample。模拟提交验证 sampleSkus 和 productSku。
- 实现：src/pages/collections/[slug].astro、src/components/RFQQuoteModal.astro
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-007-finish-pairs

### REQ-FORM-032 面料采购指南及效果选样

- 状态：active
- RFQQuoteModal.astro 按 #finish-swatches 的可见款号允许三款联合索样。H2013060101、H2013120107、H2015030110 均应为 50m 现货，状态变化时需复核。沿用 sampleSkus。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-008-foil-guide
