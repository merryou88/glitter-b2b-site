---
change_id: CHG-20261204-005-public-company-name-english-only
date: 2026-12-04
status: implemented
requirements:
  - REQ-COMPANY-016
  - REQ-SHELL-002
modules:
  - company-pages
  - site-shell
---

# 英文站删除中文公司名

## 变更原因
用户指出 Factory 页出现中文公司名称，要求删除并提交部署。

## 变更前
About、Factory、Privacy 正文包含中文公司名；共享 Organization alternateName 也包含中文名称，随 Layout 输出到全站。

## 变更后
公开网站只保留 Guangzhou Jiahong Fabric Co., Ltd.、nixiafabric 及英文展示别名 Nixia Fabric。删除三页正文的中文括注，以及全站 Organization alternateName 的中文值。内部文档仍可记录中文法律主体，不作为对外页面内容。

## 验收条件
所有生成 HTML（含可见正文、meta、JSON-LD）均无中文公司名，英文公司名及品牌关系保留；首页静态改版、产品政策和询盘逻辑不变。

## 影响范围与实现位置
`src/pages/about.astro`、`src/pages/factory.astro`、`src/pages/privacy.astro`、`src/layouts/Layout.astro`；对应 current 需求、requirements INDEX 与 P0 历史记录的部分替代说明。

## 兼容性
不改 URL、公司英文名、品牌、联系方式、工厂身份、产品事实、布局或询盘接口。保留已发布的 P0 与首页改版。

## 验证结果
`npm run build` 通过：18 款产品、60 HTML、57 sitemap URL 和站内链接校验通过；全部 60 页生成 HTML 无中文公司名，英文公司/品牌及 JSON-LD 保留；`git diff --check` 通过。正式域名的发布结果以 Cloudflare 记录及上线复核为准。

## 来源
用户：“网站上怎么把公司中文名称带出来了，需要删除，并提交部署”，并提供 Factory 页截图。
