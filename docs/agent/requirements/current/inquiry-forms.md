---
module: inquiry-forms
status: current
---

### REQ-FORM-001：联系表单字段与跳转保持固定
- 状态：active
- 当前规则：联系表单要求 `name`、`email`、`message` 必填，提交成功后跳转 `/thank-you/`。
- 验收条件：表单校验、错误提示和成功跳转都可用。
- 影响模块：`inquiry-forms`
- 代码路径：`src/components/ContactForm.astro`
- 测试路径：手动提交联系表单
- 最后变更编号：待确认
- 待确认事项：`WORKER_URL` 可覆盖默认主站接口

### REQ-FORM-002：RFQ 表单必须携带产品上下文
- 状态：active
- 当前规则：RFQ 表单要求 `fullName`、`email`；`message` 为选填，无留言时由询盘类型与采购字段生成说明。附带产品上下文、重量、宽度、数量和 honeypot；舞蹈服多选清单遵循 REQ-FORM-011。
- 已匹配单品按正式型号及品名分字段提交。
- 验收条件：从产品页或首页打开 RFQ 后，提交能把上下文送到 Worker。
- 影响模块：`inquiry-forms`、`product-catalog`
- 代码路径：`src/components/RfqQuoteForm.astro`、`src/components/RFQQuoteModal.astro`
- 测试路径：从产品页打开弹窗并提交
- 最后变更编号：CHG-20261231-004-shared-samples
- 待确认事项：无

### REQ-FORM-003：前端只负责转发，不直接发邮件
- 状态：active
- 当前规则：前端仅提交到 Cloudflare Worker。无图使用 JSON。Applications 的 Discuss Your Project、独立定制页和产品定制入口可选择或拖入 1–3 张 JPG、PNG、WebP，每张最多 5 MiB。可预览删除，附件仅随这些入口的 multipart 请求发出。普通询盘不携带图片。
- 验收条件：前端代码里看不到直接邮件 API 调用。
- 影响模块：`inquiry-forms`、`cloudflare-worker`
- 代码路径：`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`、`src/components/ProjectImages.astro`
- 测试路径：`npm run build`，再配合 Worker 联调
- 最后变更编号：CHG-20270101-005-project-images
- 待确认事项：无

### REQ-FORM-004：联系页不自动打开 RFQ 弹窗
- 状态：active
- 当前规则：访问 `/contact/` 时应直接显示页面内联系表单，不自动打开全站 RFQ 弹窗。
- 验收条件：从导航菜单或直接访问 `/contact/` 后，页面可见联系表单且无自动弹窗遮挡。
- 影响模块：`inquiry-forms`
- 代码路径：`src/pages/contact.astro`、`src/components/RFQQuoteModal.astro`
- 测试路径：`npm run build`，手动访问 `/contact/`
- 最后变更编号：CHG-20260916-008-contact-page-no-rfq-autoopen
- 待确认事项：无

### REQ-FORM-005：RFQ 弹窗移动端关闭按钮可见可用
- 状态：active
- 当前规则：RFQ 弹窗在移动端显示高对比度、固定在视口右上方的关闭按钮，按钮保持至少 44px 触控区域，不受弹窗滚动内容遮挡。
- 验收条件：移动端打开 RFQ 弹窗后始终能看到并点击关闭按钮，点击后关闭弹窗并恢复页面滚动；桌面端关闭按钮保持原有表现。
- 影响模块：`inquiry-forms`
- 代码路径：`src/components/RFQQuoteModal.astro`
- 测试路径：`npm run build`；手动在移动端打开、关闭 RFQ 弹窗
- 最后变更编号：CHG-20261011-020-mobile-rfq-close-button
- 待确认事项：无

### REQ-FORM-006：移动端左下方浮动询盘入口
- 状态：active
- 当前规则：除已有移动询盘底栏的页面外，首页及其他挂载 RFQQuoteModal 的页面在视口宽度不超过 640px 时显示左下方固定的纸张加笔 SVG 表单填写图标，背景复用 CTA 黄色变量，触控区域 50px，避让设备安全区。点击复用现有 RFQ 表单，默认 General fabric inquiry；保留已有 URL sku 上下文规则。弹窗打开时隐藏图标，关闭后恢复并返回触发按钮焦点。桌面端不显示；首页绑定浮动表单图标及首屏 `Request Samples & a Quote` 按钮；首屏按钮在桌面和移动端点击后直接打开现有 RFQ 弹窗，不滚动至内联表单，默认 General fabric inquiry 和 sample-and-quote；其他 CTA 链接和内联表单行为保留。
- 手机详情页使用底栏中已有的带产品上下文询盘入口，不叠加通用图标。
- 验收条件：移动端点击图标可打开、关闭现有表单；不遮挡右侧联系方式；桌面端无该入口。
- 影响模块：`inquiry-forms`
- 代码路径：`src/components/RFQQuoteModal.astro`
- 测试路径：`npm run build`；本地移动端与桌面端浏览检查
- 最后变更编号：CHG-20261231-008-mobile-buyer
- 待确认事项：无

### REQ-FORM-007：RFQ 根据询盘意图显示相关字段
- 状态：active
- 当前规则：姓名和邮箱必填。Applications 的 Discuss Your Project 固定定制类型，省略类型选择，桌面双列、移动单列。优先展示姓名、邮箱、公司、目的国、用途、数量和项目描述，电话、色号及交期折叠。交易条件位于桌面侧栏或手机顶部。其他普通入口公司和询盘类型保持可见。样品优先显示目的国和用途，报价优先显示数量和目的国，定制优先显示用途、数量、目的国、交期和留言。普通与多款颜色参考分开，其他选填项折叠。切换类型保留输入。
- 验收条件：不同意图显示对应字段，其他项可展开收起；折叠后保留已填值，提交按钮始终不被折叠。
- 影响模块：`inquiry-forms`
- 代码路径：`src/components/RfqQuoteForm.astro`、`src/components/RFQQuoteModal.astro`
- 测试路径：`npm run build`；本地折叠交互检查
- 最后变更编号：CHG-20270101-004-project-inquiry
- 待确认事项：无

### REQ-FORM-008：移除 RFQ 左侧步骤标记
- 状态：active
- 当前规则：蓝色侧栏不显示数字 1 和 Contact Info 步骤标记；白色表单区域保留 Contact Info 表头。移动端移除步骤占位并将蓝色区上下内边距压缩至 1.25rem / 1rem。
- 验收条件：桌面和移动端均无左侧步骤标记，右侧表头保留；移动端蓝色内容区随内容收缩。
- 影响模块：`inquiry-forms`
- 代码路径：`src/components/RFQQuoteModal.astro`
- 测试路径：`npm run build`；弹窗布局检查
- 最后变更编号：CHG-20261012-005-rfq-sidebar-compact
- 待确认事项：无

### REQ-FORM-009：RFQ 弹窗使用当前站点 Logo
- 状态：active
- 当前规则：询盘弹窗左侧品牌区域复用页头从 `/logo.png` 生成的 104px WebP，不再显示旧版 `NF` 文字标识；Logo 保持可见且按比例缩放，移动端尺寸统一为 52×52px，与首页 Header Logo 一致。
- 验收条件：RFQ 弹窗品牌区域显示与 Header/Footer 一致的 Nixia Fabric Logo；不再渲染 `NF` 旧标识；表单打开、关闭和布局不受影响。
- 影响模块：`inquiry-forms`、`site-shell`
- 代码路径：`src/components/RFQQuoteModal.astro`、`public/logo.png`
- 测试路径：`npm run build`；桌面和移动端打开 RFQ 弹窗检查 Logo。
- 最后变更编号：CHG-20261226-007-images-guides-schema
- 待确认事项：无

### REQ-FORM-010：成功询盘必须可靠记录 GA4 潜在客户事件
- 状态：active
- 当前规则：联系表单、RFQ 弹窗和首页内联询盘表单仅在 Worker 返回成功后，将本次询盘的最小上下文保存到当前浏览器会话，并跳转 `/thank-you/`。感谢页在 Google tag 已配置后读取并立即删除该一次性标记，再发送一次 GA4 `generate_lead`。直接访问或刷新感谢页不得生成该事件。
- 验收条件：每个成功入口在 GA4 DebugView 中产生且只产生一次 `generate_lead`；提交失败和直接访问感谢页不产生该事件；原有 Google Ads 感谢页转化事件继续发送。
- 影响模块：`inquiry-forms`、`site-shell`、`company-pages`
- 代码路径：`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`、`src/pages/index.astro`、`src/pages/thank-you.astro`
- 测试路径：提交三个入口各一次并在 GA4 DebugView 验证；刷新感谢页验证不重复计数。
- 最后变更编号：CHG-20261023-002-reliable-lead-tracking
- 待确认事项：发布后需在正式站点验证 Google Ads 从同一 GA4 资源导入的 `generate_lead` 状态。

### REQ-FORM-011：跨页面选样清单接入现有 RFQ
- 状态：active
- 当前规则：选样入口通过 `data-rfq-selected-products` 传正式型号 JSON，兼容 `data-rfq-sample-codes`。清单入口接受公开目录中的型号，本页单款选样入口仅接受本表型号，去重并限制最多三款。展示每款型号、名称和样品政策，可填颜色/参考，可返回页面修改选择。同页关闭、重开、修改和提交失败均保留已填联系方式及留言；用途为空时按应用页预填，舞蹈服保留 Dancewear / stage costumes，买家手动更改后不再覆盖。普通入口清除多选上下文及未手动修改的自动用途，保持原单品提交兼容。
- 提交规则：复用 Worker 现有接口；多选时 `productSku` 为正式型号列表，`productName` 为名称列表，`message` 无论买家是否填留言都包含每款型号、名称、重量、幅宽、样品政策、运费说明、颜色参考、采购字段及买家留言，确保现有邮件模板可读取。页面上的 sku 查询参数不得覆盖明确选择的多款清单。普通询盘不带隐藏的选样颜色。
- 统计规则：选项变化记录 `sample_selection_change`，选样弹窗打开记录 `sample_request_open`；表单事件和成功后的 `generate_lead` 携带 sample_path、product_codes、selected_count，不包含联系方式/留言。成功仍以 Worker success 为准，不能据此声称邮箱已送达。
- My samples 在同源 localStorage 中仅保存最多三个公开 SKU，目录、详情、系列和应用页共享并按选择顺序对比。可从有清单的公共页头查看、移除、索样。仅当选中款式均在当前应用表内时自动预填该用途。单款入口不自动带入清单。提交失败保留，受理后只移除本次已提交的选样。
- 验收条件：1–3 款可提交，混合政策明确；修改清单不丢输入；失败可重试；成功只产生一次 lead；泛询盘和单品入口不串入旧清单；模拟请求与离线邮件模板均保留代码/名称及留言。
- 影响模块：`inquiry-forms`、`product-catalog`
- 代码路径：src/lib/sampleList.ts、src/components/SampleList.astro、`src/components/RFQQuoteModal.astro`、`src/components/RfqQuoteForm.astro`、`src/components/DancewearSampleGuide.astro`、`src/components/ApplicationSampleSelector.astro`、`src/components/SampleRequest.astro`
- 测试路径：本地浏览器拦截提交并模拟成功/失败，离线调用现有 Worker 邮件模板；不发送真实询盘。
- 最后变更编号：CHG-20261231-004-shared-samples
- 待确认事项：真实邮箱送达待独立验证；本变更不调整 Worker 异步发信机制。

### REQ-FORM-012：询盘表单说明库存与定制 MOQ
- 状态：active
- 当前规则：联系表单与 RFQ 表单复用 `MoqAvailability.astro` 的 `MOQ & Availability` 说明。`Estimated Quantity` 示例统一为 `Example: 50m (in-stock) / 200m (custom)`。仅修改提示文案和展示说明，不改变字段、校验、提交逻辑、Worker payload 或邮件接收逻辑。
- 验收条件：两种表单入口均显示统一英文 MOQ 说明和数量示例；原有 `estimatedQuantity` 字段及提交行为保持不变；移动端内容不横向溢出。
- 影响模块：`inquiry-forms`、`product-catalog`
- 代码路径：`src/components/MoqAvailability.astro`、`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`
- 测试路径：`npm run build`；检查两个静态表单入口及移动/桌面布局。
- 最后变更编号：CHG-20261213-001-sitewide-moq-availability
- 待确认事项：无

### REQ-FORM-013：三处询盘入口的伪匿名上下文
- 状态：active
- 当前规则：首页内联、联系表单、RFQ 弹窗记录可见或打开及首次输入，提交时附 monitor。遵守 opt-out、内部浏览器排除、调试模式和正式主机限制。未指定 WORKER_URL 时使用正式域名同站 Worker 路由。
- 验收条件：退出统计不影响表单。监控上下文无联系方式、自由文本、完整 URL 或查询参数。成功跳转和原有邮件不变。
- 影响模块：inquiry-forms
- 代码路径：src/components/{ContactForm,RfqQuoteForm,RFQQuoteModal}.astro、src/pages/index.astro
- 测试路径：node scripts/test-monitor.mjs、node scripts/test-monitor-conversions.mjs、npm run build、离线浏览器
- 最后变更编号：CHG-20261223-monitor-insights
- 待确认事项：实际邮箱送达与 GSC 自动同步不在此验收范围。

### REQ-FORM-014：长内容页移动端固定询盘栏
- 状态：active
- 当前规则：应用页和博客文章页在视口宽度 ≤768px 时显示底部固定询盘栏（`MobileInquiryBar.astro`）：主按钮 `Request Samples & Quote` 复用 `data-rfq-open` 打开共享 RFQ 弹窗，`data-rfq-intent="sample-and-quote"`，`data-cta-location="mobile_inquiry_bar"`；次按钮为 WhatsApp 直达链接，位置为 `mobile_inquiry_bar_whatsapp`。点击与打开弹窗遵循 REQ-SHELL-031。桌面端不显示。带该栏的页面为底部栏预留滚动空间，隐藏重复询盘图标，并将联系菜单置于底栏右侧（原上移规则 superseded，见 REQ-FORM-019）；不改变页面原有 CTA、表单、弹窗逻辑和追踪事件名称。
- 验收条件：应用页和博客文章页移动端显示固定栏，主按钮可打开 RFQ 弹窗，WhatsApp 链接可点；桌面端不显示；不出现横向溢出或按钮遮挡；`npm run build` 通过。
- 影响模块：`inquiry-forms`、`site-shell`
- 代码路径：`src/components/MobileInquiryBar.astro`、`src/pages/applications/[slug].astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；生成 HTML 检查与 390/768/1440 视口检查。
- 最后变更编号：CHG-20261231-008-mobile-buyer
- 待确认事项：未做手机真机测试；上线后观察移动端询盘点击变化。

### REQ-FORM-015：询盘成功后的下一步提示
- 状态：active
- 当前规则：联系表单和 RFQ 仅在成功时显示共享的 What happens next，随后按原流程立即跳转感谢页。失败时不显示。三处统一使用下列文案。
  - We reply within 24 hours by email.
  - Need a faster answer? WhatsApp +86 136 1689 9303
  - Helpful to include: fabric code, color reference, quantity and destination country.
- 验收条件：WhatsApp 链接在新窗口打开 `https://wa.me/8613616899303`，位置标识为 `thank_you_whatsapp`。不改变表单提交、Worker 和 REQ-FORM-010 的一次性转化流程。
- 代码路径：`src/components/InquiryNextSteps.astro`、`src/components/ContactForm.astro`、`src/components/RfqQuoteForm.astro`、`src/pages/thank-you.astro`
- 测试路径：`npm run build` 和浏览器模拟成功、失败与感谢页刷新。
- 最后变更编号：CHG-20261226-002-inquiry-next-steps

### REQ-FORM-016：报价数量预填与快捷选择
- 状态：active
- 当前规则：产品页按量询价时设为 quote，直接显示并预填 estimatedQuantity。再次通过普通入口打开时清除未编辑的自动预填。手动输入或按钮选择允许继续修改。
- 验收条件：数量字段下 50m、200m、Custom 按钮只填值，不提交。Custom 可直接替换为具体数量。请求体保留字段最终值，原成功跳转和转化流程不变。
- 代码路径：`src/components/ProductDetail.astro`、`src/components/RfqQuoteForm.astro`
- 测试路径：`npm run build`、手机和桌面浏览器模拟提交。
- 最后变更编号：CHG-20261231-004-shared-samples

### REQ-FORM-017：推荐卡片共享选样
- 状态：active
- 当前规则及验收条件：首页精选、应用推荐和博客卡片按公开 SKU 复用 My samples，最多三款，同一款在不同入口状态同步。单款询样与多款清单分开。无脚本时隐藏选样按钮并保留详情链接。
- 影响模块：inquiry-forms
- 代码路径：src/components/SaveFabricButton.astro、src/lib/sampleList.ts
- 测试路径：npm run build、node scripts/check-internal-links.mjs，桌面及手机验证跳转和选样。
- 最后变更编号：CHG-20261231-005-buyer-paths

### REQ-FORM-018：按采购意图展示交易条件
- 状态：active
- 当前规则及验收条件：CTAButton 可指定询盘类型，工厂与样品页按索样或定制打开。RFQ 单款匹配目录 MOQ，多款分别展示，定制需求提示定制大货 MOQ。两类表单可展开费用、运费和交期。联系表单保留姓名、邮箱、留言必填和主题及型号预填，数量、公司、电话可展开，折叠不清空。原接口和校验保持不变。
- 影响模块：inquiry-forms
- 代码路径：src/components/CTAButton.astro、src/components/MoqAvailability.astro、src/components/RFQQuoteModal.astro、src/components/ContactForm.astro、src/pages/contact.astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs，浏览器验证工厂预约、政策页入口和模拟提交。
- 最后变更编号：CHG-20261231-006-sourcing-terms

### REQ-FORM-019：移动询盘可见性与焦点
- 状态：active
- 当前规则及验收条件：已有移动询盘底栏时隐藏重复浮动图标。首页内联和联系页输入期间在 768px 及以下暂时隐藏浮钮。打开 RFQ 从顶部开始，聚焦关闭按钮，键盘循环包括折叠控件且跳过隐藏字段。不展示空白商品规格。
- 影响模块：inquiry-forms
- 代码路径：src/components/RFQQuoteModal.astro、src/components/MobileInquiryBar.astro、src/styles/global.css
- 测试路径：npm run build、node scripts/check-internal-links.mjs、node scripts/test-mobile-buyer.cjs，检��列表图片请求。
- 最后变更编号：CHG-20261231-008-mobile-buyer

### REQ-FORM-020：询盘邮件核对编号
- 状态：active
- 当前规则及验收条件：带监控上下文且未排除的正式站询盘在内部通知邮件中附 Inquiry ID，供业务人员对照判定。收件地址、用户表单、成功响应不变。
- 影响模块：inquiry-forms
- 代码路径：rfq-worker/src/index.ts
- 测试路径：npm run build、node scripts/test-monitor-conversions.mjs、node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20261231-011-buyer-monitor

### REQ-FORM-021：按样品需求区分收费
- 状态：active
- 当前规则及验收条件：现货和按单生产款的标准色卡和小样均免费。仅定制样收费，如改色或换底布。买家承担国际运费。现货布样准备需 1–3 个工作日，其他标准样按款确认，定制样在确认后需 3–5 个自然日。单款询盘、混合选样清单、表单与询盘正文共享样品说明，不按库存推断收费。
- 影响模块：inquiry-forms
- 代码路径：src/data/samplePolicy.js、src/data/allProducts.js、src/components/ProductDetail.astro、src/pages/sample-policy.astro、src/lib/sampleList.ts、src/components/RFQQuoteModal.astro
- 测试路径：npm run build、node scripts/test-sample-list.mjs、桌面和手机验证两类样品入口及混合选样。
- 最后变更编号：CHG-20270101-006-standard-samples

### REQ-FORM-022：定制项目询盘
- 状态：active
- 当前规则及验收条件：RFQQuoteModal 与 RfqQuoteForm 在定制页和产品定制入口提供三种方式，支持切换。仅现有款提交货号，来样和来图可填性能要求。底布、颜色与图片可选，说明合并到 message。沿用 custom-development 和原图片限制，普通询盘不得携带隐藏字段或附件。
- 变更记录：CHG-20270101-009-custom-fabric

- REQ-FORM-022（CHG-20270101-013-sample-matching）：来样询盘提示等待工厂确认后再寄样，保留现有图片附件功能，不增加视频上传。

- REQ-FORM-022（CHG-20270101-015-inline-custom-inquiry）：定制页复用唯一的 RfqQuoteForm。姓名、邮箱必填，方式、适用的货号、用途、数量、描述和图片直接展示，公司、电话、底布、颜色、性能、目的地和交期可展开。通用询盘暂用同一表单，关闭后恢复定制方式，普通询盘不发送定制专属字段或图片。

### REQ-FORM-023：视频与索样
- 状态：active
- 当前规则与验收条件：仅同页同款已播放时给询盘附加 video_status，复用成功事件。
- 实现：RFQQuoteModal、RfqQuoteForm
- 测试：npm run build、node scripts/test-fabric-videos.cjs
- 最后变更编号：CHG-20270101-025-video-samples

### REQ-FORM-024：按款号预填克重问题
- 状态：active
- 当前规则与验收条件：目录 Inquire 入口复用单款 RFQ，预选商品并将可编辑留言移到首要字段区，初始问题为 Could you please confirm the fabric weight (GSM) for this product? 同页按款号分别保留克重草稿，与普通询盘、选样留言分开。保持既有提交接口。
- 实现：src/pages/products.astro、src/lib/catalog.ts
- 验证：npm run build、浏览器单款和多款询盘切换、离线拦截提交检查。
- 最后变更编号：CHG-20270101-030-weight-inquiry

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
