---
change_id: CHG-20261210-002-core-application-page-search-intent
date: 2026-12-10
status: implemented
requirements:
  - REQ-SHELL-012
  - REQ-SHELL-013
  - REQ-SHELL-014
modules:
  - site-shell
  - product-catalog
---

# 核心应用页搜索意图优化

## 变更原因
用户提供近 3 个月的 Search Console 查询和页面数据，要求先优化优先项：全息面料、舞台服面料和舞蹈服面料三个应用页。查询截图与页面截图分别展示聚合数据，未提供查询与落地页的配对报表，因此本次不据此断言某个查询由某一页承接。

## 变更前
三个应用页虽有相关关键词和询盘入口，但部分首屏介绍较长，采购用途、规格比较和索样步骤出现较晚；舞蹈服 H1 的 “Wholesale & Supplier” 组合不够自然。

## 变更后
- 舞台服页突出 stage costume fabric supplier 的采购意图，并简化首屏说明。
- 全息面料页聚焦 holographic fabric wholesale，并说明可比较的表面效果、底布规格和 MOQ。
- 舞蹈服页采用自然的 supplier H1，标题与摘要覆盖 wholesale 意图；首屏说明三种面料比较及 1–3 款索样测试路径。
- 三页都保留现有产品数据和已确认的商务事实，不新增未经核实的性能或认证声明。

## 验收条件
1. 三个页面分别有清晰且互不重复的 title、meta description、H1 和首屏介绍。
2. 首屏在第一段内说明应用方向、采购比较项和样品下一步。
3. Title 不超过 60 个可见字符，meta description 不超过 160 个可见字符，页面 canonical 与公开 URL 一致。
4. 构建和 SEO 门禁通过；未将分开的 GSC 查询与页面聚合数据解释为查询—页面配对。

## 影响范围
仅影响三个应用页的搜索摘要和首屏文案，以及对应站点壳 SEO 需求记录；不更改 URL、产品数据、认证声明、选样组件或询盘逻辑。

## 兼容性
不改变公开路由、canonical、schema、内链目标或页面功能。

## 实现位置
`src/pages/applications/[slug].astro`、`docs/agent/requirements/current/site-shell.md`、`docs/agent/requirements/INDEX.md`

## 验证结果
- `npm run build` 通过，生成 60 个页面；产品校验 18 款产品通过；SEO 校验 60 个 HTML 页面、57 个 sitemap URL 和全部站内链接通过。
- 检查三个生成页面的 title、meta description、H1 与 canonical：title 分别为 44、43、50 个字符；description 分别为 135、147、136 个字符，均低于门槛；canonical 与各自公开 URL 一致。
- `git diff --check` 通过。
- 本次提交推送用于触发站点发布；实际搜索展现、点击和转化变化需上线后用 GSC/分析数据复核。

## 来源
用户提供的近 3 个月 Google Search Console 截图及“那先优化第 1 项”的要求。
