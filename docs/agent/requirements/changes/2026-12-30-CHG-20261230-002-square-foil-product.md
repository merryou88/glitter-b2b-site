---
change_id: CHG-20261230-002-square-foil-product
date: 2026-12-30
status: implemented
requirements: [REQ-PRODUCT-078, REQ-DATA-007]
modules: [product-catalog, content-data, site-shell]
---

# 新增密方块烫金弹力布并清理图片来源信息

## 来源与变更原因
用户指定 1688 商品 783105886377 继续上架，并要求图片中原有标签和中文通过裁剪去除。商品页记录 95% 涤纶、5% 氨纶、160 GSM、155/148 cm。

## 变更和验收
- 新增 H2015030123 Rainbow Square Foil Stretch Fabric，网站公开门幅为约 61 / 58 in，并提醒买家确认可用幅宽。
- H2015030112 珍珠丝圆点布公开门幅统一为 57 in，Excel 保留 145cm 原始登记。
- 生成 4 张主图与 1 张细节图，裁剪去除标签、中文、供应商和公司信息，单张 WebP 小于 150,000 bytes。
- 更新 Excel 两张表，保留 1688 来源链接仅作内部登记。公开页面不展示供应商信息。

## 影响范围
src/data/allProducts.js、相关推荐与应用入口、public/images/products/H2015030123/、products-data/original-images/H2015030123/、products-data/面料独立站产品数据.xlsx。

## 验证结果
本地 npm run build 通过，生成 158 个 HTML 页面、37 个产品和 37 个 SKU。内部链接检查无本次新增页面错误。正式部署 1cb593d1.glitter-b2b-site.pages.dev 已完成。带缓存参数回查正式站目录含 37 张产品卡，新产品页和珍珠丝圆点布页返回 200，询价字段为 200m，监控页仍返回 401。
