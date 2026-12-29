---
change_id: CHG-20261226-003-quote-application-seo
date: 2026-12-26
status: implemented
requirements: [REQ-PRODUCT-070, REQ-FORM-016, REQ-SHELL-036, REQ-SHELL-040, REQ-SHELL-042, REQ-SHELL-002, REQ-BLOG-015, REQ-COMPANY-016]
modules: [product-catalog, inquiry-forms, site-shell, blog-knowledge, company-pages]
supersedes: [CHG-20261224-004-core-application-ctr]
---

# C-07 至 C-11 报价、应用页搜索摘要、内链与机构信息

## 变更原因
让买家按实际起订量询价，为三个重点应用页测试不同搜索摘要，补足采购指南入口和机构信息。

## 变更前
工作区已有快捷数量按钮和五篇博客的去金额修改。报价提示在主按钮之后，数量按库存状态写死。四个产品只链接一个应用，十个产品没有集合入口。啦啦队贴花衬底文章仅有博客目录一个入链来源。机构名称为 nixiafabric，缺少社交主页、成立年份和销售联系点。

## 变更后与验收条件
- C-07 全站不公开价格、区间或起售价。产品页在 MOQ 下说明影响报价的因素并按实际米数生成询价按钮。RFQ 的 50m、200m、Custom 快捷选项填写同一可编辑字段，随 estimatedQuantity 提交。
- C-08 三页的唯一 H1 和首段分别含 stage costume fabric、holographic fabric wholesale 和 dancewear fabric wholesale。原始标题最多 45 字符，含后缀最多 60 字符，摘要最多 160 字符。保留原有按钮、选样路径和啦啦队页摘要。
- C-09 舞蹈服首段与 H1 使用 dancewear fabric wholesale，问答覆盖 dancewear fabric suppliers、dancewear spandex fabric 和 dance costume fabric。全息页以 H2013090102、H2013090101 区分 holographic spandex fabric 与 hologram fabric。舞台服询价问题包含 costume fabric wholesale。每个短语在 H2 和 FAQ 问题中合计最多一次，正文最多两次。
- C-10 增加从啦啦队应用页和条纹定位文章到贴花衬底文章的链接。全息、舞蹈服、啦啦队应用页均链接两个集合。产品页至少链接两个应用与一个集合，集合页至少链接两个应用。对比入口不改变集合的实际收录款号。
- C-11 机构、品牌、WebSite 发布者、About 主体和 Article 作者及发布者使用 Nixia Fabric。保留英文法定名称及 nixiafabric 别名。成立年份为 2013。销售联系点面向全球，支持中英文。sameAs 与社交按钮使用同一组四个主页。

## C-08 搜索摘要对照
标题取自构建产物，已包含品牌后缀。排名和点击为本次需求提供的基线。

### 舞台服，排名 9.3，CTR 0.47%

`/applications/foil-fabric-for-stage-costumes/`

- 原标题（60 字符） `Stage Costume Fabric Supplier | Free Swatches | Nixia Fabric`
- 原摘要（154 字符） Wholesale foil and iridescent stretch fabric for stage costumes. Compare foil, gradient and holographic styles by GSM, width and MOQ. Free stock swatches.
- 新标题（56 字符） `Stage Costume Foil Fabric | Free Swatches | Nixia Fabric`
- 新摘要（155 字符） Foil, gradient and holographic stretch fabrics. 4-way stretch options. MOQ 50m stock / 200m custom. Free stock swatches in 1–3 days. Reply within 24 hours.

### 全息，排名 19.7，0 次点击

`/applications/holographic-fabric-wholesale/`

- 原标题（59 字符） `Holographic Fabric Wholesale | Free Swatches | Nixia Fabric`
- 原摘要（159 字符） Wholesale holographic stretch fabric for dancewear and stage costumes. Compare laser, gradient, snakeskin and scale by GSM, width and MOQ. Free stock swatches.
- 新标题（55 字符） `Holographic Fabric Wholesale | 4 Effects | Nixia Fabric`
- 新摘要（156 字符） Compare laser, gradient, snakeskin and scale finishes. Check 4-way stretch options and MOQ by fabric code. Request free stock swatches prepared in 1–3 days.

### 舞蹈服，排名 33.1

`/applications/dancewear-fabric-supplier/`

- 原标题（57 字符） `Dancewear Fabric Wholesale | 4-Way Stretch | Nixia Fabric`
- 原摘要（154 字符） Wholesale foil and iridescent stretch fabric for dancewear, bodysuits and competition costumes. Check recovery, opacity, GSM and MOQ. Free stock swatches.
- 新标题（57 字符） `Dancewear Fabric Wholesale | 4-Way Stretch | Nixia Fabric`
- 新摘要（142 字符） Source dancewear fabric wholesale for bodysuits and competition costumes. Compare recovery, opacity, GSM and MOQ. Request free stock swatches.

### GSC 复核方法
从实际发布后首个完整自然日起，取连续 14 天与发布前 14 个完整自然日对比，排除发布当天。分别按上述 URL 筛选，保持搜索类型、地区和设备范围一致。记录展示、点击、CTR、平均排名、主要查询及重新抓取日期。全息页原点击为零，记录新增点击数和 CTR 百分点差值。

## 影响范围与兼容性
保持路径、canonical、Worker 及提交字段不变。未新增页面。手机首屏给浮动按钮留出空间。保留 C-02 产品标识和 C-06 成功提示。

## 实现位置
- C-07 使用 `ProductDetail.astro`、`RfqQuoteForm.astro` 及已有的博客去金额版本。
- C-08、C-09 使用 `src/pages/applications/[slug].astro` 的应用数据和共享 FAQ。
- C-10 使用应用页、产品页、`applicationClusters.js`、`fabricCollections.js`、`03-cheer-uniform-stripe-placement.md` 及 `scripts/check-internal-links.mjs`。
- C-11 使用 `Layout.astro`、`SocialLinks.astro`、`about.astro` 和 `src/pages/blog/[slug].astro`。

## 验证结果
- `npm run build` 通过。133 个 HTML 页面的可见文案、元数据及结构化数据扫描未发现公开价格。三页的标题、摘要、H1、首段及七个关键词通过检查。
- 离线 Chrome 在 375×667 和 1440×900 各检查 18 款的 27 个报价入口。12 次拦截提交覆盖两个预填值、三个按钮和手动改为 375m，数量及产品上下文正确。未发送真实询盘。
- `node scripts/check-internal-links.mjs` 统计 129 个 sitemap URL，排除自链与重复来源。128 个非首页地址均至少有两个独立来源。贴花衬底文章由一个增至三个。
- 解析 643 段 JSON-LD，核对 133 个 Organization、95 篇 Article 和 18 个 Product。全站未发现结构化价格字段。

## 生产发布
2026-12-26（北京时间）通过 Cloudflare Pages 直接上传生产版本 `a7c9dc61`，上一版为 `31793143`。C-07 与 C-01 首屏 MOQ 信息栏一同发布，保留 C-02 产品实体和监控页保护。未部署询盘 Worker。

- 正式域名 129 个站点地图地址、感谢页及隐私页均返回 200。单独处理 Cloudflare 邮箱保护标记后，131 页正文、标题、摘要、H1、canonical、站内链接、快捷数量与 JSON-LD 均与发布包一致。线上未检出公开价格。
- 正式页面共解析 638 段 JSON-LD，含 131 个 Organization、95 篇 Article 和 18 个 Product。18 个产品页共 27 个报价入口，68 个产品实体图片地址均返回 200 和图片类型。
- 线上站点地图的入链统计与构建产物一致，128 个非首页地址均有至少两个独立来源。正式域名和部署地址的监控页匿名请求均返回 401。
- 三个重点应用页的搜索摘要和七个关键词通过线上检查。GSC 收录与 CTR 变化留待发布后按上述方法复核。

## 来源
用户 C-07、C-08、C-09、C-10、C-11 需求及部署指令。
