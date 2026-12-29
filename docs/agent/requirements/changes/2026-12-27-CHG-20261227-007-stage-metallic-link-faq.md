---
change_id: CHG-20261227-007-stage-metallic-link-faq
date: 2026-12-27
status: implemented
requirements: [REQ-PRODUCT-060]
modules: [product-catalog]
---

# 舞台服应用页增加金属氨纶入口与混用效果问答

## 变更原因
方便舞台服买家从选材说明进入金属氨纶集合，并按服装部位分别选样。

## 变更前
选材段落链接舞服和全息应用页，相关指南区链接幻���集合。页面有四条 FAQ。

## 变更后与验收条件
在 `Match the fabric to the costume` 第二段后添加一段，以 `metallic spandex fabrics` 链接至 `/collections/metallic-spandex-fabric/`。保留原四问，末尾新增 `Can I mix foil finishes in one stage costume?`，说明如何按部位记录款号和颜色，在相同灯光下比样。五问与 FAQPage 逐条一致。

## 影响范围与兼容性
仅改 `src/pages/applications/[slug].astro` 的舞台服问答和选材段落。保留标题、描述、H1、首段、选材标准和产品表。指令包所述 16 款与源码及 REQ-PRODUCT-060 不符，数量口径待确认。本次保留现有三组共四款。

## 验证结果
分步和最终 `npm run build` 均通过。整批完成后 `node scripts/check-internal-links.mjs`、`npm run validate:schema` 通过。对照本地改前 HTML，标题（含站名后缀）、描述、唯一 H1、首段、产品表和前四问相同。新增链接的锚文本和目标正确，五问与 FAQPage 逐条一致。未部署。

## 来源
用户 2026-12-27 指令包 Batch 2，SEO-207。见 [执行说明](../../audits/2026-12-27-claude-codex-execution-brief.md)。
