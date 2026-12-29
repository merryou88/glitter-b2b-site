---
change_id: CHG-20261227-017-ai-spec-table-columns
date: 2026-12-27
status: implemented
requirements: [REQ-PRODUCT-075, REQ-SHELL-014, REQ-BLOG-016]
modules: [product-catalog, blog-knowledge, site-shell]
---

# 多产品规格对比统一八列

## 变更原因与来源
用户 AI-03 要求买家能在各个选料入口按同一组字段对比。

## 变更前
应用页部分表格合并幅宽、克重或询样操作。三张选样表缺少库存列，三篇采购指南只有五列。

## 变更后与验收条件
SKU、Effect、Base fabric、Width、GSM、Stretch、MOQ、Stock status 各占一列。保留比较理由、验样方法、图片、行序、按款链接、选样与询价属性。窄屏逐款堆叠或在表内滚动。

## 影响范围、实现位置与兼容性
应用页主表、CheerleadingBuyerGuide、DancewearSampleGuide、HolographicBuyerGuide 和 blogArticles.js 通过 src/data/fabricComparison.js 读取正式目录。ApplicationSampleSelector 补库存列，博客模板增加规格表列语义与键盘滚动。更新三篇增加规格的文章日期。集合表与产品数据保持原样。

## 验证结果
构建后逐行对照五个应用页、两个集合页和三篇采购指南的 13 张表、64 行、每行八项数据，全部一致。应用和集合的产品链接顺序、H2 和询样属性与改前一致。Chrome 在 320、375、768、901、1024、1440px 下无页面横向溢出，四个选样入口抽测通过。未发送询盘。
