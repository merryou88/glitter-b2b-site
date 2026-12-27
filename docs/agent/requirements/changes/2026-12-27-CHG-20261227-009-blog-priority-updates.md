---
change_id: CHG-20261227-009-blog-priority-updates
date: 2026-12-27
status: implemented
requirements: [REQ-BLOG-007, REQ-BLOG-011]
modules: [blog-knowledge]
---

# 10 篇采购指南补充短答案与商业页入口

## 变更原因
让买家在开始阅读时就能找到具体的判断方法，并能从文章进入对应的选材、样品或资料页面。

## 变更前
三篇内联文章缺少本批指定的文末资源链接。七篇 Markdown 文章已有应用页与询盘入口。色差和条纹定位两篇在 SEO-301 中已补幻彩集合链接。

## 变更后与验收条件
十篇各增加一段 40–60 词的短答案，依据原文说明采购步骤。新增 12 条正文链接，目标在各自正文中由零次变为一次。对照时合并本站绝对和相对地址，单独核对模板导航、主应用卡片和通用按钮。文末已有应用页引导的文章沿用该段，不再追加。

## 影响范围与兼容性
前三篇位于 `src/data/blogArticles.js`，短答案放在首个 `section.body` 开头，链接使用 `section.links`。其余七篇位于 `src/content/blog/`。Markdown 加载器只取首段作为纯文本导语，后续正文从首个 H2 开始，因此短答案和对应链接放在首个 H2 下第一段。保留原有导语、日期、标题、描述、FAQ、推荐产品和 SEO-301 的链接。用户确认第 03 篇阅读时长随字数由 2 分钟变为 3 分钟。未修改阅读时长字段或计算规则。

## 验证结果
分步和最终 `npm run build` 均通过，包括产品、SEO 和结构化数据校验。最终 `node scripts/check-internal-links.mjs` 和 `npm run validate:seo` 通过。对照本地改前快照，99 个博客详情页的标题、描述、唯一 H1、canonical、robots、Article 和 FAQPage 数据未变。逐篇检查新增正文链接和短答案，所有目标均有生成页。未部署。

## 逐篇核验
下列词数不含 Short answer 标签。各篇短答案摘自生成页可见正文。

### 1. `what-is-foil-fabric-wholesale-buyer-guide`

完成，46 词。新增 `/products/`。第 6 节末新增产品目录入口。

> Foil fabric has a thin reflective layer bonded to a textile base. The finish gives the fabric its shine, while the base affects stretch, recovery and drape. For a fitted costume, sew a sample seam and check the reflection at working tension under the intended lights.

### 2. `how-to-test-stage-costume-fabric-samples`

完成，46 词。新增 `/applications/foil-fabric-for-stage-costumes/`、`/sample-policy/`。第 1 节链接舞台服页，第 6 节末新增样品政策入口。

> Mark a length on each swatch, stretch it in the direction the costume will move, then release it and measure again. Sew a panel with the planned lining and seams. Check opacity and surface appearance at working tension under show lighting from the expected audience distance.

### 3. `recycled-polyester-foil-fabric-sourcing-checklist`

完成，43 词。新增 `/certifications/`、`/applications/foil-fabric-for-stage-costumes/`。第 4 节链接检测资料页，第 8 节末新增舞台服选样入口。

> Ask which part of the fabric the recycled percentage covers. A percentage of the polyester alone can differ from a percentage of the whole textile base. Match the supporting documents to the finishing route and purchase order, then assess the sewn sample separately.

### 4. `19-fabric-shade-continuity-roll-lots.md`

完成，45 词。新增 `/collections/metallic-spandex-fabric/`。保留末节舞服选材和询盘段。

> For metallic spandex fabrics, line up labeled roll cuttings with the approved sample under the same light, at the same angle and distance. Record which rolls can supply adjacent panels, keep paired pieces together and hold any disputed roll until the reviewer documents a decision.

### 5. `48-fabric-roll-packing-list-reconciliation.md`

完成，45 词。新增 `/factory/`。保留末节定制发货和询盘段。

> Match each roll ticket to one packing list row. Check the product code, color, unit and length against the factory packing list. If two tickets show the same ID, hold both rolls and ask dispatch to check the loading record, even when the totals agree.

### 6. `06-compare-fabric-quotes.md`

完成，43 词。新增 `/products/`。保留末节舞服选材和比价询盘段。

> Divide each comparable order total by the number of complete costume sets you can use. For each fabric in the product catalog, confirm usable width and ask for a marker with the same size mix. Count a front and its matching back together.

### 7. `39-map-fabric-defects-to-marker.md`

完成，48 词。新增 `/factory/`。保留末节啦啦队选材和验卷询盘段。

> For a fabric inspection at the factory, record the roll ID and measure each defect from the roll start and the agreed edge. Overlay the approved marker to identify affected pieces. Before shifting the layout, check grain, stretch direction and motif placement, then record any change in yield.

### 8. `16-landed-cost-fabric-quote-comparison.md`

完成，43 词。新增 `/applications/custom-foil-fabric-development/`。保留末节舞服供应和报价询盘段。

> For custom foil fabric development, compare quotes for the same construction, quantity and delivery point. List freight, insurance and destination charges separately. Mark any unconfirmed charges as pending. Divide comparable totals by the complete garments expected from the same marker and size mix.

### 9. `11-fabric-usable-width-marker-yield.md`

完成，40 词。新增 `/products/`。保留末节舞服选材和规格询盘段。

> Start with the nominal width in the fabric catalog. Exclude unusable edges, then lay out the full size mix within the confirmed cutting width. Apply grain, stretch and motif rules before dividing marker length by the number of complete sets.

### 10. `03-cheer-uniform-stripe-placement.md`

完成，49 词。新增 `/collections/metallic-spandex-fabric/`。保留末节啦啦队选材和团队样品申请段。

> Choose one landmark, such as the lower edge of the team name, and specify which stripe edge must align with it. Check the smallest and largest sizes with the artwork in place. If you compare metallic spandex fabrics for a separate insert, check the added seams at the fitting.

## 来源
用户 2026-12-27 指令包 Batch 3，SEO-302。见 [执行说明](../../audits/2026-12-27-claude-codex-execution-brief.md) 和 [前序内链记录](2026-12-27-CHG-20261227-008-blog-internal-links.md)。
