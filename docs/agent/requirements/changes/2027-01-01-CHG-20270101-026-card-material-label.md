---
change_id: CHG-20270101-026-card-material-label
date: 2027-01-01
status: implemented
requirements: [REQ-PRODUCT-022]
modules: [product-catalog]
---

# 产品卡片按材料内容显示标签

## 来源与变更
用户要求简化目录卡片中的 Composition / Base。src/pages/products.astro 根据 baseMaterial 是否含纤维百分比显示 Composition 或 Base Fabric。

## 影响与验收
仅调整卡片可见标签。保留原始材料值、搜索和筛选、商品顺序、询盘参数以及选样对比表的统一行名，以便混合比较两类商品。

## 验证结果
构建与选样测试通过。与上一版比对，仅 products/index.html 的标签有变化。线上版本 dd79e586 逐卡核对通过，63 款显示 Composition，H2015030107 与 H2015030120 显示 Base Fabric。全部卡片的数据属性及其他文字保持不变。
