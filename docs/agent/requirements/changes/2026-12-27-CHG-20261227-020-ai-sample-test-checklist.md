---
change_id: CHG-20261227-020-ai-sample-test-checklist
date: 2026-12-27
status: implemented
requirements: [REQ-SHELL-043, REQ-SHELL-044, REQ-SHELL-045, REQ-COMPANY-003, REQ-PRODUCT-073]
modules: [site-shell, company-pages, product-catalog, blog-knowledge]
---

# 可打印面料样品测试清单

## 变更原因与来源
用户 AI-06 要求将舞台服样品测试与跨供应商比样指南中的方法整理成一份可打印的验样记录。

## 变更前
两篇文章提供检查方法，买家没有独立记录页。

## 变更后与验收条件
新增 /resources/sample-test-checklist/，包含 43 词直接回答、六个问题式标题、样品资料、五项判定、备注和大货确认步骤。可填后打印或打印空白页。结构化数据增加 BreadcrumbList 和 WebPage。打印隐藏站点导航及询盘控件。线上页面使用现有 sample 询盘入口，位置标记为 checklist_primary。

## 影响范围、实现位置与兼容性
src/pages/resources/sample-test-checklist.astro 复用 Layout，样品政策页、五个应用页及 blogArticles.js 中的两篇来源文章各加入口。llms.txt.ts 与 validate-ai-readiness.mjs 纳入清单。保留原政策、来源文章结论与日期。填写内容不向后台提交。

## 验证结果
构建、SEO、结构化数据、AI 校验与站内链接检查通过。清单有八个独立站内来源，列入站点地图和 llms.txt。Chrome 测试覆盖手机排版、输入、判定、打印调用和询样弹窗。A4 与 Letter 含短备注的测试页均为单页，未发出询盘。
