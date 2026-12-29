---
change_id: CHG-20261227-004-metallic-collection-content
date: 2026-12-27
status: implemented
requirements: [REQ-PRODUCT-067]
modules: [product-catalog]
---

# 金属氨纶集合页补充用途与选样说明

## 变更原因
让舞服和舞台服买家能按底布、克重及表面效果选样，并在规格表后核对起订和备样条件。

## 变更前
H1 只显示分类名，导语一段。规格表后直接展示四问，相关应用仅有舞服和啦啦队。

## 变更后与验收条件
唯一 H1 为 `Metallic Spandex Fabric for Dancewear & Stage Costumes`。保留原导语，第二段介绍烫金工艺和按款选样。规格表与 FAQ 之间新增现货、定制和样品说明。原四问之后补充金属氨纶与烫金的关系、舞台服选样两问。相关应用新增 `Choose finishes for stage costumes`，由 SEO-207 补齐回链。

## 影响范围与兼容性
`src/data/fabricCollections.js` 更新金属集合。`src/pages/collections/[slug].astro` 支持独立 H1、第二段导语和供货说明。未配置 H1 时沿用分类名。保留原条款、四款八列规格表、标题、描述和结构化数据字段。

## 验证结果
分步和最终 `npm run build` 均通过。整批完成后 `node scripts/check-internal-links.mjs`、`npm run validate:schema` 通过。对照本地改前 HTML，规格表及前四问相同，六问与 FAQPage 逐条一致。CollectionPage、BreadcrumbList 和 ItemList 各一份，分类名与面包屑末项仍为 `Metallic Spandex Fabric`。舞台服链接与回链均有效。未部署。

## 来源
用户 2026-12-27 指令包 Batch 2，SEO-204。见 [执行说明](../../audits/2026-12-27-claude-codex-execution-brief.md)。
