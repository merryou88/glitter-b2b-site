---
change_id: CHG-20261227-001-holographic-info-faq
date: 2026-12-27
status: implemented
requirements: [REQ-PRODUCT-059]
modules: [product-catalog]
---

# 全息面料的表面效果说明与采购问答

## 变更原因
补充材料含义和服装用途，方便采购者结合款号判断。

## 变更前
全息页有四款对照和三条问答，验样区后没有单独的效果定义。

## 变更后与验收条件
全息页在验样区后说明光线和视角如何改变面料外观，区分表面效果与底布纤维，并说明 hologram 用法和实物比样方法。验样区后有 “What does holographic fabric mean?” 二级标题。保留原三问，追加服装材料定义和氨纶面料用途两问，五组可见问答与 FAQPage 逐项一致。

## 影响范围与兼容性
仅涉及`src/components/HolographicBuyerGuide.astro`、`src/pages/applications/[slug].astro`。保留原标题、描述、H1、自指 canonical、询盘与选样逻辑。未改变产品、业务条款或路由。不增加链接。

## 验证结果
本地 `npm run build`、`node scripts/check-internal-links.mjs` 和 `npm run validate:schema` 通过。生成 HTML 的标题、描述和唯一 H1 与 12 月 27 日线上改前版本相同。FAQ 正文与 JSON-LD 逐条一致。未部署。

## 来源
用户 2026-12-27 指令包 Batch 1，SEO-201。见 [执行说明](../../audits/2026-12-27-claude-codex-execution-brief.md)。
