---
change_id: CHG-20261217-003-internal-link-coverage
date: 2026-12-17
status: implemented
requirements:
  - REQ-PRODUCT-064
  - REQ-BLOG-007
modules:
  - product-catalog
  - blog-knowledge
---

# 补强产品和文章的内容内链

## 变更原因
用户确认优化线上内链审计发现的薄弱入口。原页面均可从首页两步内发现，但产品比较与文章回链分布不均。

## 变更前
18 个产品详情仅 14 个链接到具体应用页；Full-Print 关联数据在独立版式未输出，三款尼龙氨纶缺少关联。相关产品按目录顺序取前三项，仅 4 款收到其他产品推荐。美国买家 RFQ 清单和色牢度文章只有博客目录入口，另外五篇文章内容区来源较少。

## 变更后
- 三款尼龙氨纶链接已确认用途的舞蹈服应用页；Full-Print 显示已有应用关联并链接泳帽采购指南。
- 按 18 款正式 SKU 人工配置各三款比较对象，依据用途、底布和效果取舍；独立于目录顺序，跳过退出目录产品、重复和自身。标题改为 Compare Related Fabrics，说明按效果、底布和弹力比较，移除未经证实的“经常一起购买”文案。
- 定制与啦啦队应用页分别增加美国买家 RFQ 与色牢度指南；RFQ、SGS/REACH、出货质检文章在相关段落补充美国采购、订单版本、色牢度、报告范围及入库检验入口。补单文章关联批次颜色指南。
- 普通内链变动不更新文章日期，不修改产品规格、URL、SKU、MOQ 或表单。

## 来源与选择依据
核对 `products-data/面料独立站产品数据.xlsx` 的 Independent Site Product Data 表及当前产品配置、REQ-PRODUCT-061 的用户更正。三款 H2015030101/02/03 用途包含 Dancewear；相同用途并不代表同等性能。比较对象包含不同结构/效果以供选样，不宣称直接替代或现有购买记录。

## 验收条件
18 款产品都有具体应用页入口与三款有效比较对象，18 款均收到其他产品推荐。两个重点弱文章各有至少两个非目录内容来源。所有内链有效，保持页面数量与既有文章日期。

## 影响范围与实现位置
`src/data/productRecommendations.js`、`src/data/applicationClusters.js`、`src/components/ProductDetail.astro`、`src/components/FullPrintBuyingDetails.astro`、`src/pages/applications/[slug].astro`、`src/data/blogArticles.js`、`src/content/blog/08-dancewear-fabric-reorder.md`；相关模块/当前需求/索引文档。

## 验证结果
- `npm run build` 通过，18 款产品及 84 个 HTML / 81 个 sitemap URL 的 SEO 与站内链接校验通过。
- 用与线上审计相同的 main 内容区解析方法检查本地构建：产品到应用页覆盖从 14/18 提升到 18/18；获得其他产品页推荐的产品从 4/18 提升到 18/18，每款获得 1–5 个产品来源。
- 49 篇博客均有至少一个博客目录之外的内容页入口；美国买家 RFQ 与色牢度文章各由两个相关内容页回链，连同目录共 3 个来源。
- 直接调用推荐函数检查：18 款各三项有效推荐，无重复/自身/失效 SKU；倒序产品目录不改变推荐结果，退出公开目录的目标被过滤，未知产品不产生任意推荐。
- sitemap 页面集合、49 篇文章的 datePublished/dateModified 与线上审计基线一致；跨页片段锚点无缺失；`git diff --check` 通过。
- 未进行本轮浏览器视觉回归；未提交或发布，线上仍为审计基线版本。
