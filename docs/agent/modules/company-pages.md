---
module: company-pages
paths:
  - src/data/companyLocations.js
  - src/pages/factory.astro
  - src/pages/certifications.astro
  - src/pages/sample-policy.astro
  - src/pages/privacy.astro
  - src/pages/thank-you.astro
  - src/pages/404.astro
triggers:
  - about
  - factory
  - certifications
  - sample policy
  - privacy
  - thank you
  - 404
depends_on:
  - site-shell
  - inquiry-forms
  - content-data
requirement_docs:
  - requirements/current/company-pages.md
---

# company-pages

## 职责
公司介绍、工厂、认证、样品政策、隐私、感谢页和 404 页等静态页面。

## 不负责的范围
不负责目录数据、Worker 代码或 Resend 旧端点。

## 代码入口
- `src/data/companyLocations.js` 供公司页、联系页和页脚使用。原 About 页面已合并至 /factory/。
- `src/pages/factory.astro`
- `src/pages/certifications.astro`
- `src/pages/sample-policy.astro`
- `src/pages/privacy.astro`
- `src/pages/thank-you.astro`
- `src/pages/404.astro`

## 关键调用关系
- 所有页面都通过 `Layout` 包装
- 多数页面共用 `CTAButton`
- `sample-policy.astro` 的可见 FAQ 与 FAQ JSON-LD 共用 faqData，样品政策和报告范围见 REQ-COMPANY-003；公司/品牌身份见 REQ-COMPANY-016
- `thank-you` 是表单成功后的落地页，与联系表单和 RFQ 成功态共用 `InquiryNextSteps.astro`。一次性转化标记按 REQ-COMPANY-015 处理，文案见 REQ-FORM-015。

## 数据与状态
- `privacy.astro` lastUpdated 为 December 2026，披露 GA4 和第一方伪匿名监控事件、浏览器存储、保留上限与 opt-out cookie
- `thank-you.astro` 使用 `robots="noindex, follow"`
- `404.astro` 使用 `robots="noindex"`
- `factory.astro` 点击实拍封面后通过 `youtube-nocookie.com` iframe 加载 YouTube 视频 `O6iGHwBm80g`，保持 16:9、进入页面不自动播放，并提供常驻 YouTube 外链；旧 MP4/poster 保留但页面不再引用
- `factory.astro` 负责说明通用生产、质量控制、定制订单、测试和包装流程；具体产品规格、MOQ 和交期继续由产品详情页及正式报价承载

## 外部依赖
- 现有静态页面和局部组件
- Factory 视频依赖 YouTube 嵌入播放器；播放需要视频允许嵌入且访客网络可访问 YouTube

## 修改约束
- 不要在这些页面里硬塞与当前事实无关的证书、政策或统计数值
- 隐私页和认证页改动要先核对是否有对应代码事实
- Factory 页面不得把可选第三方测试写成所有订单默认执行或默认通过，也不得虚构实验室、仪器和设备能力

## 验证方式
- `npm run build`
- 手动打开对应路由检查 canonical、noindex 和文案

## 常见问题
- 联系方式与表单流程不同步
- 404/thank-you 忘了保留 noindex
- 隐私文案写进了代码里但没有同步来源

## 404 性能
错误页短恢复区使用立即布局，避免通用 section 的 720px 延迟渲染占位推动可见页脚。直接访问错误页文档的性能检查与任意缺失 URL 的 HTTP 状态检查分开记录；全站性能目标见 REQ-SHELL-032。

## 采购内链（CHG-20261223-002-week1-sourcing-links）
样品页四步流程后提供舞蹈服选样、舞台服比较和全息效果比较三个入口。样品页三个入口分别定位到 dancewear-samples、stage-costume-fabric-comparison 和 holographic-effects。

## 工厂首件核对
factory.astro 从 teamFabricChecks.js 引用四种效果的检查方法和产品链接。#foil-approval 与 #check-款号 供分类、应用及产品页定位。规格及商业条件仍由产品和报价确认。见 REQ-PRODUCT-068。

- 隐私页披露表单阶段、受理、发送状态和 180 天汇总。

## 采购清单
披露浏览器样品清单的用途、字段、移除及清除方式。

## 工厂审核与样品条件
工厂页首屏提供询盘和视频入口，下方展示花型数量、现货与定制起订量、标准生产时间。保留工序、样品确认、质量和定制锚点。四款审核示例可选样。视频和到厂预约分别预填主题。样品政策页区分免费标准现货样与收费定制样，展示备样时间、运费承担、运输另计和大货起订量。标准大货生产为 7–15 天，现货发货日期及最终排期按订单确认。（REQ-COMPANY-021）

## 采购监控披露
隐私页披露筛选结果、选样、对比、随机询盘编号、审核状态与 180 天保留范围。保留退出监控说明。（REQ-COMPANY-022）

## 标准样和定制样（REQ-COMPANY-023）

沿用 /sample-policy/，分别展示免费标准样和收费定制样入口，可见问答与 FAQPage 同源。统一政策见 src/data/samplePolicy.js。现货和按单生产款的标准色卡和小样均免费。仅定制样收费，如改色或换底布。买家承担国际运费。现货布样准备需 1–3 个工作日，其他标准样按款确认，定制样在确认后需 3–5 个自然日。

工厂页使用 material、produce、checking 三张 WebP 和 tour-cover 实拍封面。超过 3,000 种花型可公开，24 小时静置仅适用于部分工艺。卷装尺寸为示例，纸箱按订单确认。

### REQ-COMPANY-025：定制服务内容
src/pages/custom-fabric.astro 按现有款换色或换底布、寄样匹配、设计图开发展示入口、实例、流程、样品政策和 FAQ。来样客户先发面料正反面照片和视频，工厂确认能生产后再寄实物，工厂据此打样并寄给客户，客户确认后才开始大货生产，检测及环保要求需评估。验样照片仅说明流程。

- REQ-COMPANY-025 首屏（CHG-20270101-012）：使用蓝紫烫金面料横图和目录入口。现有款、来样、来图三种选项在参数前展示，各有预选方式询盘与案例锚点。桌面三列，手机单列。

- REQ-COMPANY-025（CHG-20270101-013-sample-matching）：来样详情保留上述四步顺序，三种定制方式统一使用圆点列表（CHG-20270101-014-custom-list），不限定照片和视频的联系渠道。

- REQ-COMPANY-025（CHG-20270101-015-inline-custom-inquiry）：Custom Fabric 页底直接展示定制询盘，首屏和三个案例的定制入口定位到 #custom-inquiry 并选中对应方式。手机先展示表单，再展示交易条件。

## REQ-COMPANY-026 采购与验样入口

工厂页直接展示四款首件检查与渐变复单示例，验样清单仅在屏幕导航中增加回链。

- 实现：src/pages/factory.astro、src/pages/resources/sample-test-checklist.astro
- 验证：npm run build、买家路径与双宽度浏览器测试
- 最后变更编号：CHG-20270101-029-supplier-links

### REQ-COMPANY-027 品牌信息与实拍视频

- 状态：active
- 工厂、联系页正文及结构化信息引用同一组地址。联系页说明品牌与公司的关系，并指向工厂和展厅介绍。
- 实现：factory.astro、contact.astro、companyLocations.js
- 验证：npm run build、node scripts/test-fabric-videos.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-041-brand-scenes

### REQ-COMPANY-028 供应商采购事实

- 状态：active
- factory.astro 的 #supplier-facts 汇总品牌主体、工厂和展厅、现货与按单门槛、样品费用和时效。生产、发货与运输分开说明，llms.txt 提供入口。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-001-geo

### REQ-COMPANY-029 面料采购指南及效果选样

- 状态：active
- factory.astro 的 #verify-supplier 分别说明广州工厂及义乌展厅、指定颜色与报告范围、首件比对，支持预约、样布选型和定制。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-008-foil-guide
