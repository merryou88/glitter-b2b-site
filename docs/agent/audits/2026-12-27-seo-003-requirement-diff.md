# SEO-003｜需求文字与页面差异

2026-12-27，Batch 1 修改前快照。公开站点 https://nixiafabric.com 的产品目录、啦啦队、舞服、全息、舞台服页面均通过 GET 返回 200。需求原文见 [site-shell.md](../requirements/current/site-shell.md) 和 [product-catalog.md](../requirements/current/product-catalog.md)。行号以修改前工作区为准。“待确认”项未在本次核查中改动。

| 需求编号 | 文档原文摘录 | 线上或源码事实 | 差异 | 建议归属 |
|---|---|---|---|---|
| REQ-PRODUCT-053 | 仅 /products/ 使用 H1 Wholesale Foil & Metallic Fabrics | 线上 H1 和 `src/pages/products.astro:161` 解码后均为 Wholesale Foil & Metallic Fabrics | 当前需求与线上一致。旧对标材料的 Wholesale Metallic Fabrics for Dance & Stage Costumes 不适用 | 改文档（仅历史对照引用，现行条款无需改） |
| REQ-SHELL-012 | 公开 SEO 标题、描述、H1 和核心内链需要优先承接当前美国采购方向 | 目录标题为 Foil Fabric Supplier &#124; Nixia Fabric，H1 如上。两类集合入口由 `products.astro:210–212` 生成 | 主题要求未指定替代 H1，不能据此判定逐字冲突 | 待确认（保留现状） |
| REQ-SHELL-013 | title 必须存在且不超过 60 个可见字符 | 啦啦队页线上 title 为 Cheerleading Fabric Wholesale &#124; Team Colors &#124; Nixia Fabric，H1 为 Cheerleading & Performance Costume Fabric。见 `src/pages/applications/[slug].astro:429–430` | H1 没有 Wholesale，标题与 H1 不要求相同。该条未强制 H1 出现此词 | 待确认（如需改页面，另行确认） |
| REQ-SHELL-014 | 每个应用页包含 4 项独立选材标准 | `[slug].astro:739` 的 `!isDancewear` 包住第 776 行 `page.selectionCriteria.map`。舞服页有数据但不输出该列表 | 通用验收与舞服实际分支存在差异 | 待确认（补页面或明确文档例外） |
| REQ-PRODUCT-049 | 不再重复旧四款推荐、八款产品网格、通用场景及采购比较表 | `[slug].astro:639` 挂载 DancewearSampleGuide，跳过通用块 | 符合三款收敛要求，但文字未明确豁免四项标准 | 待确认（与 SHELL-014 一起核定） |
| REQ-PRODUCT-062 | 三款在同一张表展示实图、成分、英寸幅宽、GSM、弹力、回弹检查、遮透检查和 MOQ | `src/components/DancewearSampleGuide.astro` 独立生成三款选样表 | 三款比较与选材标准列表是不同内容 | 待确认（保留现有表） |
| REQ-SHELL-042 | 除首页外，每个 sitemap 地址至少有两个不同的 sitemap 来源页面 | 目录 `sourcingLinks` 仅含全息、舞服、样品政策，另有两个集合入口 | 舞台服、啦啦队、定制开发未在该数组出现。单看此数组无法判断全站来源数 | 改页面（SEO-203 的已授权入口） |
| REQ-PRODUCT-067 | 金属氨纶与幻彩弹力各一个静态分类 | `products.astro:210–212` 独立遍历 fabricCollections | 两个集合不在 sourcingLinks 中，入口已独立渲染 | 待确认（无须重复增加） |
| REQ-PRODUCT-016 | 每页通过 Layout 输出一个 `Product` | 目录 `products.astro:117–123,150` 使用 CollectionPage，应用页由 `page.faqs` 生成 FAQPage | 该条适用于商品详情，不能据此要求目录或应用页增加报价字段 | 待确认（不改页面） |

本次核查未修改页面、需求或线上设置。标题和 H1 以当日公开 HTML 为准，源码路径从仓库根目录起算。
