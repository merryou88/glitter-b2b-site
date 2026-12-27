---
change_id: CHG-20261227-003-products-sourcing-links
date: 2026-12-27
status: implemented
requirements: [REQ-SHELL-042]
modules: [site-shell]
---

# 产品目录补齐三个应用入口

## 变更原因
让目录访客直接进入其余三个应用页。

## 变更前
目录采购路径包含全息、舞服和样品政策，两个集合由独立导航渲染。

## 变更后与验收条件
产品目录采购路径在样品政策后依次增加舞台服、啦啦队制服、定制烫金开发入口。/products/ 正文中 sourcingLinks 指向五个不同应用页和 /sample-policy/，另有两个独立集合入口。八个路径均对应有效生成路由。

## 影响范围与兼容性
仅涉及`src/pages/products.astro`。保留原标题、描述、H1、自指 canonical、询盘与选样逻辑。未改变产品、业务条款或路由。保留原筛选、排序和卡片。

## 验证结果
本地 `npm run build`、`node scripts/check-internal-links.mjs` 和 `npm run validate:schema` 通过。生成 HTML 的标题、描述和唯一 H1 与 12 月 27 日线上改前版本相同。八个入口均在 dist 中有对应页面。未部署。

## 来源
用户 2026-12-27 指令包 Batch 1，SEO-203。见 [执行说明](../../audits/2026-12-27-claude-codex-execution-brief.md)。
