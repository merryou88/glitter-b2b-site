---
change_id: CHG-20261231-009-scenario-selection
date: 2026-12-31
status: implemented
requirements: [REQ-SHELL-015, REQ-SHELL-049, REQ-PRODUCT-082, REQ-BLOG-033]
modules: [site-shell, product-catalog, blog-knowledge]
---

# 应用页场景采购与博客选品

## 来源及变更前
用户要求完成架构优化第八和第九项。原应用场景位于比较表后且舞蹈页未展示，100 篇指南中仅 5 篇有逐款说明。

## 变更后与验收条件
5 个公开应用页展示采购场景、选材标准、款号推荐、规格对比、验样、起订条件与询盘。保留原专用表、选样入口、FAQ 和锚点，舞蹈页同样展示场景。

每篇正文后提供 2–4 款实际产品，逐款说明选材依据或验样动作，保留原编辑说明和原推荐顺序，支持进入详情和跨页选样。避免承诺未验证的测试结果。

按 SKU 关联应用页产品和检查动作，样品时间、费用和起订量遵循样品政策，定制样使用 custom-development 询盘。

## 实现位置与兼容性
applicationBuying 和 guideFabricNotes 以页面 slug 和款号关联产品。保留 244 条原推荐，增加 19 条对照款，未改文章正文和公开路径。

## 验证结果
构建、内链、check-buyer-paths、test-sample-list 与移动端模拟询盘通过。5 个应用页、100 篇文章、263 条推荐、36 款面料。172 个 index.html 的标题、描述、H1、canonical、JSON-LD 保持一致。Chrome 在 320 与 375px 各检查 169 个站点地图页面，无页面横向溢出或脚本报错。未发布，未发送邮件，未测线上排名。
