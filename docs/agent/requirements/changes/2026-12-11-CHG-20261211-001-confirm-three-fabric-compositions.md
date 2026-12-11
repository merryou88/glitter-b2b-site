---
change_id: CHG-20261211-001-confirm-three-fabric-compositions
date: 2026-12-11
status: implemented
requirements:
  - REQ-PRODUCT-061
modules:
  - product-catalog
  - content-data
---

# 三款面料英文成分确认

## 变更原因
用户明确提供三款面料的纤维比例，确认英文表达后要求部署。

## 变更前
H2013090102 的底材及规格表为 Spandex / stretch fabric；H2013060106 为 Suede-look fabric；H2013120106 为 Stretch ice-silk。全息和啦啦队应用页仍提示 H2013090102 纤维比例待确认。

## 变更后
- H2013090102：92% Polyester, 8% Spandex。
- H2013060106、H2013120106：95% Polyester, 5% Spandex。
- 三款 specs.baseMaterial 与规格表同步；目录、产品详情和应用对比通过现有数据源读取。移除两处应用组件中的过时成分待确认提示，保留样品性能验证说明。

## 验收条件
1. 三款详情页与相关应用对比展示用户确认的英文成分。
2. 全息及啦啦队页不再将 H2013090102 成分比例写为待确认。
3. 产品、SEO 校验与构建通过；提交仅包含本次成分更新和对应记录。

## 影响范围
产品数据、全息与啦啦队对比组件；不更改 URL、认证声明、供货条件或询盘流程，不增加检测结论。

## 兼容性
保留既有字段与标签以及产品标题、素材和外观描述。未改变模块职责或调用关系。

## 实现位置
`src/data/allProducts.js`、`src/components/HolographicBuyerGuide.astro`、`src/components/CheerleadingBuyerGuide.astro`、`docs/agent/requirements/current/product-catalog.md`、`docs/agent/requirements/INDEX.md`。

## 验证结果
- `npm run build` 通过；18 款产品校验、60 个 HTML 页面与 57 个 sitemap URL 的 SEO 校验通过。
- 已检查三款生成产品页的英文成分与数据一致；全息及啦啦队应用页显示 92% Polyester, 8% Spandex 且无旧的成分待确认提示。
- `git diff --check` 通过；通过提交推送触发发布，上线后复核公开页面。

## 来源
用户本次确认优先于历史表格。已只读检查原始 `Independent Site Product Data`：H2013090102 旧表为 95% 涤纶 5% 氨纶，H2013060106 仅写麂皮绒，H2013120106 成分为空。本次更新网站数据并记录最新规则，未修改原始表格。
