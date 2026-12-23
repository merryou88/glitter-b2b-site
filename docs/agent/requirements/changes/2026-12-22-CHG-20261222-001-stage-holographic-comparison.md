---
change_id: CHG-20261222-001
date: 2026-12-22
status: implemented
requirements:
  - REQ-SHELL-036
  - REQ-PRODUCT-059
  - REQ-PRODUCT-060
modules:
  - site-shell
  - product-catalog
---

# 第一周第 2 天舞台服与全息面料应用页优化

## 变更原因

按第一周 GSC 计划，帮助舞台服买家按服装部位选样，帮助全息面料买家同时比较表面效果、底布和验样重点。

## 变更前

舞台服页分别列出四款面料，桌面端重复展示规格表，移动端隐藏表格。全息页首个按钮直接询样，买家需要逐张查看产品卡片才能比较四款。两个页面下方的推荐区重复列出部分主推款。

## 变更后

- 舞台服页更新搜索摘要和首段，首个按钮打开样品询盘。光面烫金对应贴身裁片，幻彩渐变对应裙摆及罩层，全息图案对应需要远距离辨识的舞台裁片。点击图片上的款号可定位到产品规格和询样入口。选材建议链接舞蹈服与全息应用页。
- 全息页首屏说明供应商、表面效果、底布、MOQ 与回弹验样。首个按钮进入四款比较表，次按钮打开样品询盘。表格与实拍卡片共用选款数据，效果链接定位到对应卡片，表后提供金属、幻彩与全息面料比较指南。
- 两页的更多产品区去除重复选款。宽度不超过 900 像素时，表格按款逐行展示带标签的字段。

## 验收条件

- 舞台服页展示三种效果和四款产品，可按款比较表面、底布、幅宽、克重、弹力和 MOQ，并申请样品及报价。
- 全息页四款产品均列出产品名、效果、底布、适用服装与验样重点。蛇纹款弹力标注为 Slight stretch，回弹提示为实物核验步骤。
- 标题、首屏、链接、结构化数据与可见内容一致。手机可读全部对比项，询样弹窗带入所选产品及对应规格。

## 影响范围

- `/applications/foil-fabric-for-stage-costumes/`
- `/applications/holographic-fabric-wholesale/`

## 兼容性

沿用现有 URL、canonical、比较区锚点、FAQ、产品目录与 RFQ 弹窗。舞台服按款使用 `sample-and-quote`，全息按款与两个页面首屏的询样按钮使用 `sample`。

## 实现位置

- `src/pages/applications/[slug].astro`
- `src/components/HolographicBuyerGuide.astro`
- `src/styles/application-comparison.css`

## 验证结果

- 本地 `npm run build` 通过，包含 18 款公开产品、121 个 HTML 页面、117 个站点地图网址及站内链接校验。
- 本地 Chrome 检查两页的 title、description、唯一 H1、canonical、CollectionPage、FAQ 与可见问答、内链、表格及款号规格。320、375、390、701、761、768、901、1024、1440 像素视口均通过横向溢出检查。
- 375 和 1440 像素下分别验证两页的首屏比较跳转、询样弹窗、各四个按款锚点及询盘的产品名、幅宽、克重和询盘类型。测试拦截外部请求与表单提交。

## 来源

用户确认的第一周 GSC 计划及第 2 天开发请求。产品规格取自 `src/data/allProducts.js`。
