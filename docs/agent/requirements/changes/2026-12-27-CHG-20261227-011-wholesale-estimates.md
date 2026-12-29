---
change_id: CHG-20261227-011-wholesale-estimates
date: 2026-12-27
status: superseded
superseded_by: CHG-20261227-018-ai-fact-validator
requirements: [REQ-PRODUCT-070]
modules: [product-catalog]
---

# 三款面料显示批发参考价

## 变更原因与来源
用户选择沿用三档示例，便于买家询价前估算采购预算。款号与品名对照独立站产品表第 6、23、17 行。报价取自本次对话，未经实际成交记录核验。

## 变更前
所有款均按 MOQ 询价。此次仅取代 CHG-20261226-003-quote-application-seo 中 C-07 对这三款详情页公开金额的限制。

## 变更后与验收条件
询价区与采购规格表均注明每米美元估价，保留原起订量和按数量询价功能。

| 款号 | 美元/米 | 询价数量 |
|---|---|---|
| H2013060105 | 2.50–4.50 | 50m、200m |
| H2015030105 | 3.50–6.50 | 200m |
| H2013120106 | 4.00–8.00 | 50m、200m |

## 影响范围与兼容性
其余款继续按需询价。Product JSON-LD、表单及邮件流程保持不变。参考区间不生成 Offer 或 AggregateOffer，本次展示调整不解决 GSC 产品摘要缺项。

## 实现位置
`src/data/allProducts.js` 保存区间，`src/components/ProductDetail.astro` 统一格式化和展示。

## 验证结果
本地构建、产品、SEO 和结构化数据检查通过。142 份 HTML 中只有指定三款各展示两处金额。Chrome 在 320、390 和 1440 像素宽度检查三款页面，无横向溢出。15 次弹窗检查的产品、米数均正确，未提交表单，未部署或发起 GSC 验证。
