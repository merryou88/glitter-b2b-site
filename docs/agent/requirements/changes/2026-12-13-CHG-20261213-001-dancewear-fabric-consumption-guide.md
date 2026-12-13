---
change_id: CHG-20261213-001-dancewear-fabric-consumption-guide
date: 2026-12-13
status: implemented
requirements:
  - REQ-BLOG-014
  - REQ-BLOG-023
modules:
  - blog-knowledge
  - content-data
  - product-catalog
---

# 舞蹈服与演出服生产用布量估算指南

## 变更原因
采购方需要依据实际裁剪排料、尺码配比与面料条件估算生产用量。通用的“每件用布量”无法可靠覆盖不同版型、可用幅宽与图案方向。

## 变更前
博客选题 backlog 中仍列有用量估算缺口；公开博客没有围绕舞蹈服或演出服生产排料量提供单独采购指南。

## 变更后
- 新增 `/blog/how-much-fabric-needed-dancewear-costumes/`，提供按排料长度与重复次数计算净用量的方法。
- 使用明确标为假设的 8 件/4.2 米排料示例估算 24 件同配比生产所需的 12.6 米净排料用料；说明该平均值不是行业标准，并将样衣、测试和双方确认的其他余量单列。
- 说明可用幅宽、尺码组合、弹力方向、图案方向、里布与供应 MOQ 的影响，并链接 3 个公开产品及舞蹈服应用页。
- 从 REQ-BLOG-014 待办列表中移除已覆盖的用量选题，公开文章数更新为 27。

## 验收条件
1. 文章静态路由、博客首页 Applications 分组和舞蹈服应用页相关阅读均可发现该指南。
2. Article 与 FAQ 结构化数据、标题/摘要、产品和应用页链接有效。
3. 产品规格只反映各公开产品页所列数据；示例不被描述为通用用量或标准损耗率。
4. `npm run build` 与 `npm run validate:products` 通过。

## 影响范围
新增一篇采购指南和对应的博客/应用页入口；不改变既有文章 URL、产品规格或询盘规则。

## 兼容性
新增独立静态文章路由；产品 MOQ 与成衣排料用量分别展示。

## 实现位置
`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/pages/applications/[slug].astro`、`docs/agent/requirements/current/blog.md`、`docs/agent/modules/blog-knowledge.md`

## 验证结果
- `npm run build` 通过：18 个公开产品、62 个 HTML 页面、59 个 sitemap URL 及全部内部链接通过校验。
- 新文章的 title（45 字符）、description、发布日期、Article 与 5 项 FAQ Schema、3 张表格及排料示例通过产物检查。
- 3 个推荐产品 slug、规格来源、舞蹈服主应用页及博客/应用页反向入口有效。
- 本地浏览器检查文章标题、首图、正文、表格和内链的实际渲染，桌面首屏排版正常。
- `git diff --check` 通过；正式发布结果记录在站外每日发布状态文件中。

## 来源
2026-12-13 每日 Blog 发布任务；REQ-BLOG-014 中的真实采购内容缺口。
