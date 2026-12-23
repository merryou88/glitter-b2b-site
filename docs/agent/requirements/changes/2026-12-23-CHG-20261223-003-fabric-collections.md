---
change_id: CHG-20261223-003
date: 2026-12-23
status: implemented
requirements: [REQ-PRODUCT-067, REQ-BLOG-007]
modules: [product-catalog, blog-knowledge]
---

# 第二周面料分类与采购入口

## 变更前
目录通过客户端筛选表面效果，缺少按底布与反光方式比较的独立网址。

## 变更后
新增 /collections/metallic-spandex-fabric/ 与 /collections/iridescent-stretch-fabric/。目录、八款产品与三篇指南提供入口。规格沿用已确认产品主数据和 REQ-PRODUCT-061。标题、描述、自规范网址、面包屑和有序产品清单按集合生成，不修改原产品与文章 URL。

## 验收条件
每页四款，逐款核查图片、规格、起订量、详情及样品报价弹窗。目录按品类或 SKU 检索。应保留原有产品、文章日期和选样入口。

## 影响位置
src/data/fabricCollections.js、src/pages/collections/[slug].astro、src/pages/products.astro、src/components/ProductDetail.astro 和 src/data/blogArticles.js。

## 验证
隔离生产构建通过 18 款产品和 121 个地图网址。浏览器检查 390 与 1280 像素布局及八款弹窗，无真实发送。
