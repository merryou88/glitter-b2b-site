---
change_id: CHG-20261227-005-iridescent-collection-content
date: 2026-12-27
status: implemented
requirements: [REQ-PRODUCT-067]
modules: [product-catalog]
---

# 幻彩弹力集合页补充色变比较与供货说明

## 变更原因
帮助买家比较幻彩与全息效果，按款号核对供货方式并在实际灯光下选样。

## 变更前
H1 只显示分类名，导语一段。规格表与四条 FAQ 之间没有独立的供货说明。

## 变更后与验收条件
唯一 H1 为 `Iridescent Stretch Fabric for Costumes & Dancewear`。保留原导语，第二段说明如何比较色变效果。规格表后、FAQ 前说明目录中四款的现货 50 m 和定制 200 m 起订条件及备样政策。原四问后补充幻彩与全息效果的区别、现货供应两问，提醒下单前确认库存和颜色。

## 影响范围与兼容性
仅改 `src/data/fabricCollections.js` 的幻彩集合，复用 SEO-204 的模板。保留四个应用入口、四款八列规格表、标题、描述、分类原名及原条款。

## 验证结果
分步和最终 `npm run build` 均通过。整批完成后 `node scripts/check-internal-links.mjs`、`npm run validate:schema` 通过。对照本地改前 HTML，规格表、应用链接及前四问相同，六问与 FAQPage 逐条一致。CollectionPage、BreadcrumbList 和 ItemList 各一份，分类名仍为 `Iridescent Stretch Fabric`。未部署。

## 来源
用户 2026-12-27 指令包 Batch 2，SEO-205。见 [执行说明](../../audits/2026-12-27-claude-codex-execution-brief.md)。
