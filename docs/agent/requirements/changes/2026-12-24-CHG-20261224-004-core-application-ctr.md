---
change_id: CHG-20261224-004-core-application-ctr
date: 2026-12-24
status: superseded
superseded_by: CHG-20261226-003-quote-application-seo
requirements: [REQ-SHELL-036, REQ-SHELL-040]
modules: [site-shell, product-catalog]
---

# 核心应用页搜索摘要与询盘入口优化

## 变更原因
12 月 24 日 GSC 复盘显示：舞台服页 28 天 213 次展示、平均第 9.3、仅 1 次点击（CTR 0.47%）；全息页 212 次展示、0 点击；舞蹈服页排名 31–42；啦啦队服页样本更小。四个核心应用页的标题、摘要偏规格罗列，缺少索样条件和行动理由，首屏 CTA 也不够直接。

## 变更前
- 舞台服：meta title `Stage Costume Foil Fabric Supplier | Nixia Fabric`；首屏事实 2 项（无 MOQ 与索样时效）；首屏未说明回复时效。
- 全息：meta title `Holographic Fabric Wholesale Supplier | Nixia Fabric`；首屏主按钮为锚点 `Compare Holographic Fabric Samples`，次按钮才是打开询盘的 `Request Samples`。
- 舞蹈服：meta title `Wholesale Dancewear Fabric Supplier | Nixia Fabric`；首屏仅 1 个锚点按钮 `Request 1–3 Dancewear Fabric Samples`。
- 啦啦队服：meta title `Cheerleading Fabric Wholesale | Nixia Fabric`；无首屏事实。
- 四个页面首屏均未写 `We reply within 24 hours.`。

## 变更后
- 舞台服：meta title `Stage Costume Fabric Supplier | Free Swatches`；首屏事实改为 `Smooth foil, gradients and scales`、`MOQ 50m stock / 200m custom`、`Free stock swatches, 1–3 days`；按钮顺序不变。
- 全息：meta title `Holographic Fabric Wholesale | Free Swatches`；主按钮改为 `Request Holographic Fabric Samples`（打开样品询盘），次按钮改为 `Compare Holographic Effects`（定位 `#holographic-effects`）；首屏事实改为 `Width and GSM by fabric code`、`4-way stretch options`、`Free stock swatches, 1–3 days`。
- 舞蹈服：meta title `Dancewear Fabric Wholesale | 4-Way Stretch`；首屏新增主按钮 `Request Samples & Quote`（打开询盘），原选样入口改为次按钮 `Select 1–3 Dancewear Samples`（定位 `#dancewear-samples`）；首屏事实第三项改为 `Free stock swatches, 1–3 days`。
- 啦啦队服：meta title `Cheerleading Fabric Wholesale | Team Colors`；新增首屏事实 3 项；按钮沿用默认组合。
- 四个页面 description 均改为包含采购词、比较维度与 `Free stock swatches` 的表述，长度 154–159 字符；首屏介绍均补充 `We reply within 24 hours.`。
- 未改动 H1、产品数据、表单字段、提交逻辑、Worker、追踪事件名称或 `data-rfq-intent`。

## 验收条件
- 四个页面均有唯一 title、description 和 H1；title 计入 Layout 自动追加的 ` | Nixia Fabric` 后不超过 60 字符，description 不超过 160 字符。
- 生成 HTML 中首屏事实、按钮文案、顺序和跳转目标与 REQ-SHELL-040 一致。
- `npm run build` 通过产品校验与全站 SEO 门禁。

## 影响范围
`src/pages/applications/[slug].astro`、`docs/agent/requirements/current/site-shell.md`、`docs/agent/modules/product-catalog.md`、`docs/agent/requirements/INDEX.md`。

## 兼容性
URL、canonical、JSON-LD、产品比较组件、样品路径与追踪事件保持不变；全息与舞蹈服首屏主按钮改为打开询盘弹窗，原锚点路径保留为次按钮。

## 实现位置
`src/pages/applications/[slug].astro` 的 `applicationPages` 数据数组。

## 验证结果
`npm run build` 通过：18 款产品校验通过；SEO 校验通过 125 个 HTML 页面、121 个 sitemap URL 及全部站内链接。已核对四个页面的生成 HTML 标题、摘要、H1、首屏事实与按钮顺序。

## 来源
用户要求按 12 月 24 日诊断方案优先优化核心落地页标题、摘要与转化入口。
