---
change_id: CHG-20261226-004-collection-faq-comparison
date: 2026-12-26
status: implemented
requirements: [REQ-PRODUCT-067, REQ-SHELL-042]
modules: [product-catalog, site-shell]
---

# C-04 集合页问答、规格对比和应用互链

## 变更原因
买家需要按款号比较面料规格、确认起订量和样品条件，并能从应用指南返回集合。

## 变更前
每页有四张产品卡和两条选样问答，缺少统一规格表和 FAQPage。幻彩集合与舞台服之间缺少双向入口，幻彩集合未链接舞蹈服。

## 变更后与验收条件
每页的四条可展开问答与唯一 FAQPage 共用数据。保留原选样问题，新增起订量和样品政策。规格表按卡片顺序展示四款的 SKU、效果、基布、幅宽、GSM、弹力、MOQ 和供货状态。窄屏表内滚动时固定 SKU。金属氨纶与舞蹈服、啦啦队互链，幻彩弹力另与全息、舞台服互链。

## 影响范围与兼容性
两个集合页及舞台服应用页。保留原路径、产品卡、询盘入口、CollectionPage 和 BreadcrumbList。未修改产品数据，H2013120106 沿用原弹力描述。

## 实现位置
`src/data/fabricCollections.js` 维护问答与应用入口。`src/pages/collections/[slug].astro` 读取目录并渲染表格和 FAQ。`src/pages/applications/[slug].astro` 增加舞台服到幻彩集合的链接。`scripts/check-internal-links.mjs` 校验应用页回链。

## 验证结果
本地 `npm run build` 通过，覆盖 18 款产品、133 个 HTML 页面及 129 个站点地图网址。Node 解析两页结构化数据，确认每页一份 FAQPage，均四问。内链脚本通过，六组集合与应用互链完整。离线 Chrome 在 320、375、768、1024、1440 像素宽度逐页核对问答、八列目录数据、产品地址、表内滚动及 SKU 固定位置。两页均无整页横向溢出。

## 来源
用户 C-04（P0）需求。
