---
change_id: CHG-20261226-home-trust-background
date: 2026-12-26
status: implemented
requirements: [REQ-SHELL-021]
modules: [site-shell]
---

# 首页深蓝背景与页头内容区对齐

## 来源与改动
用户明确要求首页四项特点的深蓝背景与菜单内容区等宽。此前文字网格已对齐，深蓝背景仍铺满视口。在 `src/pages/index.astro` 中将背景、上下内边距和底边框移到 `.hero-trust__grid`，保留上一项调整后的桌面黄色标题 24px，手机字号和两列布局保持原样。其他区块、菜单和询盘功能均未调整。

## 验收与验证
独立发布包构建、SEO、结构化数据与内链检查通过。Chrome 在 1508、1280、969、768、390、375 和 320px 宽度下测得深蓝背景边缘与页头内容左右边缘一致，文字未溢出。1508px 下背景宽 1232px，两侧各留 138px。390px 下背景宽 358px，两侧各留 16px。

生产版本 `18b7f4de` 只更新首页 HTML 与样式。正式域名 Chrome 复测 1508px 和 390px，背景边缘、字号和列数均与预览一致。
