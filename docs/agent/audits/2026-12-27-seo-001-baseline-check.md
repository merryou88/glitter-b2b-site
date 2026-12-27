# SEO-001｜重点应用页基线核查

核查日为 2026-12-27。GSC 资源为 `sc-domain:nixiafabric.com`，网页（基于文本），全球、全部设备。以下均为精确网址筛选后的页面汇总。口径来自各目录的 `过滤器.csv`，日期取自 `图表.csv`，指标取自 `网页.csv`。未合并查询明细，也未使用美国桌面子集。

[导出索引](2026-12-27-gsc-raw/manifest.csv)记录读取时间为 2026-12-26（UTC+08:00）。下列六行与[联表](2026-12-27-gsc-query-page-join.csv)的“页面汇总”逐项核对一致。7 天包含在 28 天内。

| 日期（含首尾） | 精确路径 | 展现 | 点击 | CTR | 平均排名 | 来源 |
|---|---|---:|---:|---:|---:|---|
| 2026-11-27 至 2026-12-24 | `/applications/foil-fabric-for-stage-costumes/` | 211 | 1 | 0.47% | 9.79 | [28d/p1/](2026-12-27-gsc-raw/28d/p1/网页.csv) |
| 2026-11-27 至 2026-12-24 | `/applications/holographic-fabric-wholesale/` | 209 | 0 | 0% | 19.64 | [28d/p2/](2026-12-27-gsc-raw/28d/p2/网页.csv) |
| 2026-11-27 至 2026-12-24 | `/applications/dancewear-fabric-supplier/` | 136 | 1 | 0.74% | 32.31 | [28d/p3/](2026-12-27-gsc-raw/28d/p3/网页.csv) |
| 2026-12-18 至 2026-12-24 | `/applications/foil-fabric-for-stage-costumes/` | 48 | 0 | 0% | 10.44 | [7d/p1/](2026-12-27-gsc-raw/7d/p1/网页.csv) |
| 2026-12-18 至 2026-12-24 | `/applications/holographic-fabric-wholesale/` | 36 | 0 | 0% | 22.72 | [7d/p2/](2026-12-27-gsc-raw/7d/p2/网页.csv) |
| 2026-12-18 至 2026-12-24 | `/applications/dancewear-fabric-supplier/` | 26 | 0 | 0% | 22.5 | [7d/p3/](2026-12-27-gsc-raw/7d/p3/网页.csv) |

舞服页 7 天原始导出为 **0 点击、0% CTR**，任务参考值为 1 点击，以原始文件为准。舞服页 28 天为 1 点击。

## 其他来源

- **Position Tracking**　[12 月 26 日快照](2026-12-26-semrush-position-tracking-baseline.md)记录美国全国、Google、Desktop、English，采集 0/20。首轮未完成，不作排名基线。未读取后续会话。
- **线上 H1**　2026-12-27 对 `https://nixiafabric.com/products/` 执行 GET，HTTP 200，H1 为 “Wholesale Foil & Metallic Fabrics”。与 [REQ-PRODUCT-053](../requirements/current/product-catalog.md) 原文一致。[REQ-SHELL-012](../requirements/current/site-shell.md) 要求产品入口强调面料与采购主题，未指定另一条逐字 H1。
- **对照时间**　[CHG-20261226-003](../requirements/changes/2026-12-26-CHG-20261226-003-quote-application-seo.md) 记录 2026-12-26（北京时间）发布，要求排除当天。按该记录的自然日，发布前 14 天为 12 月 12–25 日，发布后为 2026-12-27 至 2027-01-09。现有 GSC 数据截至 12 月 24 日，未覆盖完整对照期。

## GA4 事件

来源为 2026-12-27 只读打开的 GA4「报告 → 查看用户互动度和留存率 → 事件 → 事件名称」两页，2026-11-29 至 2026-12-26，按事件数列记录。

| 事件名 | 事件数 |
|---|---:|
| `page_view` | 586 |
| `session_start` | 264 |
| `user_engagement` | 253 |
| `first_visit` | 204 |
| `scroll` | 72 |
| `product_view` | 58 |
| `cta_click` | 54 |
| `floating_whatsapp_click` | 25 |
| `rfq_form_start` | 18 |
| `product_cta_click` | 13 |
| `rfq_open` | 13 |
| `ads_conversion__https_nixiafabric_com__1` | 10 |
| `form_start` | 9 |
| `generate_lead` | 8 |
| `click` | 4 |
| `floating_q_click` | 2 |
| `contact_form_start` | 1 |
| `sample_request_open` | 1 |
| `sample_selection_change` | 1 |
