---
module: blog-knowledge
status: current
---

### REQ-BLOG-028：博客矩阵内容编写与发布标准
- 状态：active
- 当前规则：公开博客选题、关键词归属、内容写作、专业事实核验、SEO/GEO、内链、阅读验收和发布后复盘统一遵循 `docs/agent/workflows/blog-editorial-standard.md`。每篇文章立项时须明确读者、采购决策阶段、矩阵集群、主搜索意图、唯一优先主题 URL、现有内容差异、事实来源和商业下一步；无独立读者任务或新增信息价值时更新/合并已有页面，不为发布数量重复建文。
- 验收条件：新稿有可追溯的关键词数据来源与日期，区分 GSC、Keyword Planner、第三方数据和编辑假设；开篇直接回答主要问题；正文提供准确、可执行且适合制造商和采购商的专业信息；真实产品、政策、来源、测试与认证表述均可核验；关键词自然覆盖、不堆砌；内链与页面职责匹配；FAQ 不重复正文；桌面和移动端实读通过；构建、产品、SEO/内链校验和正式 URL 验收通过；发布后有复盘记录。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`、`inquiry-forms`
- 代码路径：`src/content/blog/**`、`src/data/editorialArticles.js`、`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 规范路径：`docs/agent/workflows/blog-editorial-standard.md`
- 测试路径：`npm run build`、`npm run validate:products`、`npm run validate:seo`；逐篇核实生成页、桌面/移动排版与正式 URL
- 最后变更编号：CHG-20261217-002-blog-editorial-standard
- 待确认事项：搜索表现、索引、有效询盘及 AI 搜索展示需使用实际数据按发布后复盘周期评估；规范不保证排名、流量或 AI 引用。

### REQ-BLOG-029：近期博客按编辑标准完成复核与优化
- 状态：active
- 当前规则：2026-12-15 至 2026-12-17 发布的公开博客按 `docs/agent/workflows/blog-editorial-standard.md` 审核。审核需记录日期范围、文章职责、事实/证据边界、现有页面重叠、关键词来源及数据日期；无直接查询到页面映射时不得宣称关键词已有排名或归属。正文修订聚焦可执行采购方法、双方交接和边界，不以固定字数或词频扩写。
- 验收条件：范围内全部文章均有审稿结论；需修改项在正文或元数据中落实；假设数字明确标识且不冒充产品实绩；产品与 MOQ 事实符合当前数据；更新后构建、产品验证、SEO/内链、生成页及正式 URL 检查通过；内部审计记录不进入公开站点。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/content/blog/**`、`src/data/editorialArticles.js`、`src/data/blogArticles.js`
- 审计记录：`docs/agent/audits/2026-12-17-recent-three-day-blog-review.md`
- 测试路径：`npm run build`、`npm run validate:products`、`npm run validate:seo`；检查 21 个生成页面和正式 URL
- 最后变更编号：CHG-20261217-003-recent-blog-editorial-review
- 待确认事项：搜索表现待新页面积累有效时间窗后使用 GSC 复核；该审稿不构成搜索排名、流量或 AI 引用承诺。

### REQ-BLOG-025：再生聚酯烫金面料采购证据指南
- 状态：active
- 当前规则：公开博客包含 `Recycled Polyester Foil Fabric: A Buyer's Evidence Checklist`，单独服务再生聚酯烫金面料采购证据核对意图，区分纤维组成、再生比例分母、认证范围、加工链与订单文件。Recycled Claim Standard 和 Global Recycled Standard 的基础区别须附可核查来源及其年份；实际版本、声明和文件要求由认证机构确认，不引用未核实的新规或统一阈值。
- 验收条件：生成 `/blog/recycled-polyester-foil-fabric-sourcing-checklist/`，发布日期 2026-12-16；包含速答、明确标为假设且仅限底布纤维质量的 95% × 60% = 57% 示例、两张采购表、RFQ、结论和五项 FAQ；只推荐两款真实产品作为结构对照，不暗示其再生成分、认证或再生版本可供货；关联舞台服应用页，并从博客 Testing & Compliance 分组和舞台服应用页导入；元数据、Article/FAQ、sitemap 与内链有效。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`；检查生成 HTML、真实产品规格、证据链接、部署状态和正式域名
- 最后变更编号：CHG-20261227-018-ai-fact-validator
- 待确认事项：具体采购项目的再生供货能力、认证范围和文件由供应方及认证机构另行确认；本文不构成产品认证声明。

### REQ-BLOG-001：博客文章由静态数据生成
- 状态：active
- 当前规则：博客列表页和文章页都由 `src/data/blogArticles.js` 生成；公开文章集合排除 glitter-focused 文章，列表数量与公开数据集合一致。
- 验收条件：新增文章后，列表页和 `/blog/[slug]` 都能生成。
- 影响模块：`blog-knowledge`
- 代码路径：`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`
- 最后变更编号：待确认
- 待确认事项：当前公开文章总数以 `blogArticles.js` 导出的过滤结果为准

### REQ-BLOG-002：文章必须能回链到真实产品
- 状态：active
- 当前规则：文章详情页的 `focusProducts` 必须映射到真实产品 slug，并展示相关产品卡和询盘 CTA。
- 验收条件：文章页里的推荐产品都能打开对应产品页。
- 影响模块：`blog-knowledge`、`product-catalog`、`inquiry-forms`
- 代码路径：`src/pages/blog/[slug].astro`
- 测试路径：手动打开任意文章页并检查推荐产品链接
- 最后变更编号：待确认
- 待确认事项：无

### REQ-BLOG-003：公开博客内容不推广 glitter 主题
- 状态：active
- 当前规则：博客列表、公开静态文章路由及博客 SEO 不展示以 glitter 为核心主题的文章或关键词；保留 foil、iridescent、stretch 和合规采购内容。没有明确同主题替代文章的旧 glitter 文章地址不重定向到博客首页，直接返回站点404。
- 验收条件：`/blog/` 仅显示非 glitter 主题文章；`cnas-certification-coarse-glitter-pu-hot-stamping-fabric`、`what-is-glitter-fabric`、`glitter-vs-foil-comparison` 和 `how-to-choose-glitter-surface-solid-leather-fabric` 的旧地址不生成静态文章、不匹配重定向规则并返回404；公开博客元数据不含 glitter 关键词。
- 影响模块：`blog-knowledge`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`public/_redirects`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20260923-007-retired-blogs-404
- 待确认事项：无

### REQ-BLOG-004：公开博客聚焦面料采购场景
- 状态：active
- 当前规则：公开博客文章围绕 hot-stamping foil、iridescent、stretch fabric 及已确认的服装应用采购与合规判断，包括舞台服装、舞蹈服、表演服、Cosplay/Carnival Costume 和泳装；不推广鞋包配件、工艺或玩具行业。
- 验收条件：博客列表、公开文章正文、SEO 和 RFQ 文案服务于上述面料及服装采购场景，不引导鞋包配件、工艺或玩具采购。
- 影响模块：`blog-knowledge`、`content-data`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；检查公开博客生成页面文本
- 最后变更编号：CHG-20261006-004-blog-application-product-links
- 待确认事项：已排除的历史文章继续保留在源数据中

### REQ-BLOG-005：Full-Print Hot-Stamping Spandex 采购指南
- 状态：active
- 当前规则：公开博客需要包含一篇围绕 `full-print-hot-stamping-spandex-milk-silk` 的采购指南，主题为如何为 dancewear、stage costumes、performance outfits 和 cosplay/carnival costume 选择 hot-stamping spandex fabric。
- 验收条件：博客列表页展示该文章；详情页可生成；文章回链到 `full-print-hot-stamping-spandex-milk-silk` 及相关 stretch/foil 产品；正文包含规格、样品、颜色确认、RFQ 信息和批量前测试建议。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20260913-002-hot-stamping-spandex-blog-guide
- 待确认事项：无

### REQ-BLOG-006：博客首页使用采购资料库布局
- 状态：active
- 当前规则：`/blog/` 需要以 B2B 采购资料库方式呈现：紧凑标题区、一个 Featured Buying Guide、其余文章为横向 Buyer Guide 列表、按采购问题浏览的辅助区，以及单一工厂询盘 CTA。文章数量较少时不得使用生硬的等宽两列卡片网格或空泛分类筛选。
- 验收条件：博客首页突出一篇主推指南；其余文章按列表展示；页面只保留一个主要询盘 CTA 区；移动端内容自然单列展示。
- 影响模块：`blog-knowledge`、`site-shell`
- 代码路径：`src/pages/blog/index.astro`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20260916-009-blog-resource-center-layout
- 待确认事项：无

### REQ-BLOG-007：博客内容集群、内链与采购模板
- 状态：active
- 当前规则：公开博客需要按 `Fabric Selection`、`Applications`、`Sample & RFQ`、`Testing & Compliance` 四类采购任务组织入口；文章详情页必须包含统一的采购动作模块、推荐产品和 Related Buyer Guides 内链。重要文章除博客目录外应有主题相关的内容区入链；美国买家 RFQ 清单与色牢度指南分别从定制/啦啦队应用页及相关采购/测试文章获得入口。底布和表面效果对比指南在相应段落指向金属氨纶或幻彩弹力分类页。段落资源链接使用能说明目标内容的锚文本，普通内链调整不刷新文章日期。公开集合继续排除 glitter、鞋包配件等不符合当前定位的内容，并保留 RFQ、样品、MOQ、GSM、合规和质检类高意图文章。舞服选样、舞台服对比、全息效果比较通过文章相关段落直达对应区域。检测范围、SGS 及出货质检指南提供报告清单入口，供应商比较与质检指南关联工厂流程。本批 22 篇指南在选材、打样和排料段落增加 23 条应用页与集合页链接。10 篇重点旧文在首个正文小节开头用 40–60 个英文单词回答采购问题，保留已有的文末应用页引导，缺少入口时在末节补充相关采购动作。渐变排料指南在腰缝定位示例中链接金彩渐变款 H2015030102，受拉遮盖指南在衬底对照示例中链接全息弹力网布 H2015030105。
- 验收条件：`/blog/` 展示四个资源主题分组；公开文章详情页展示 Sample & RFQ Next Steps、Recommended Products 和 Related Buyer Guides；公开 Blog 路由不生成 glitter/shoes/bags 主题文章；美国买家 RFQ 清单、色牢度指南均至少有两个非目录内容页入口；其他弱文章通过相关质检、批次、订单和泳帽用料上下文补链；构建成功。构建后核查正文片段链接及关联目标唯一 ID，保留原有文章发布日期和主应用卡片。按文章正文核对新增链接，站内绝对路径和相对路径指向同一页面时只计一次。每个新增目标在对应正文仅出现一次，生成页可见短答案和文末入口。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/content/blog/*.md`、`src/pages/applications/[slug].astro`、`src/components/FullPrintBuyingDetails.astro`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261227-008-blog-internal-links、CHG-20261227-009-blog-priority-updates、CHG-20261227-013-v2-202、CHG-20261227-014-v2-203
- 待确认事项：无

### REQ-BLOG-008：Custom Foil Fabric Development 决策文章
- 状态：active
- 当前规则：公开博客需要包含一篇围绕 `Custom Foil Fabric Development: When Buyers Should Choose Custom Instead of Stock` 的采购决策文章，用来解释 stock foil fabric 与 custom foil fabric development 的适用场景，并从文章详情页优先内链到 `/custom-fabric/`。
- 验收条件：`/blog/custom-foil-fabric-development-stock-vs-custom/` 可生成；文章聚焦 dancewear、stage costumes、performance apparel、cosplay/carnival costume；正文包含 stock vs custom 判断、可定制项目、样品流程、MOQ/lead time、常见错误和 FAQ；详情页展示指向 custom foil fabric development 应用页的内链模块。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；检查生成页包含 `/custom-fabric/`
- 最后变更编号：CHG-20260930-005-custom-foil-blog
- 待确认事项：无

### REQ-BLOG-009：Foil Stretch Fabric 出货前质检文章
- 状态：active
- 当前规则：公开博客保留 `Pre-Shipment Quality Control Checklist for Foil Stretch Fabric`，内容面向面料采购经理，必须覆盖 approved sample 对照、颜色与 foil 表面、usable width、数量与卷装、拉伸/缝制抽查、包装与文件、异常记录和放行决定。文章应提供可执行的表格或清单，不得使用无法验证的绝对质量承诺。
- 验收条件：文章使用独立 URL `/blog/pre-shipment-quality-control-checklist-foil-stretch-fabric/`；`/blog/what-to-include-in-a-custom-fabric-rfq/` 保留给 Custom Fabric RFQ 文章；标题、摘要和正文均围绕出货前质检；正文包含实际检查顺序、异常处理方式、FAQ 和询盘入口；构建成功。
- 影响模块：`blog-knowledge`、`content-data`
- 代码路径：`src/data/blogArticles.js`
- 测试路径：`npm run build`
- 最后变更编号：CHG-20261005-001-pre-shipment-qc-guide
- 待确认事项：无

### REQ-BLOG-010：三篇面料样品与批量前测试指南
- 状态：active
- 当前规则：公开博客新增三篇面向采购经理的实操指南：`How to Compare Foil Fabric Samples from Different Suppliers`、`Stretch Recovery vs. Stretch Amount: What Fabric Buyers Should Check` 和 `How to Evaluate Foil Adhesion Before Bulk Production`。文章必须围绕真实采购流程展开，提供样品对比、拉伸/回复、裁剪缝制、表面检查、过程测试、记录和批量放行建议，不得把内部筛查步骤描述为认证测试或绝对性能保证。
- 验收条件：三篇文章都能生成独立静态路由；每篇包含详细正文、至少一张采购表格或可执行清单、FAQ、真实产品回链和询盘 CTA；首页资源分组能找到三篇文章；公开文章不引入 glitter、鞋包或无关行业内容；构建或页面生成检查通过。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`
- 测试路径：`npm run build`；文章数据检查；公开产品校验
- 最后变更编号：CHG-20261005-002-sample-testing-buyer-guides
- 待确认事项：无

### REQ-BLOG-011：文章与应用页、产品页导流
- 状态：active
- 当前规则：每篇公开 Blog 文章配置一个语义匹配的主应用页入口，并推荐 2–4 个真实、相关的产品；不得把全部产品泛化地挂到所有文章。被文章关联的产品详情页可展示最多两条简短 Related Buyer Guides 延伸阅读入口，不复制 Blog 长篇正文。正文可按采购问题链接应用页、集合页、具体产品、产品目录、工厂、检测资料或样品政策。内联文章通过相应小节的 `links` 添加入口，Markdown 文章在正文使用描述性链接。
- 验收条件：文章详情页每篇最多展示一个主应用页入口和 2–4 个有效产品；文章关联产品页只出现简短 Blog 标题、分类与阅读时长链接；Blog 首页主题分组能发现新增文章。正文链接与模板的主应用卡片分别核对，保留原有主应用和产品推荐。渐变排料和受拉遮盖指南各用一条站内相对链接展示补充产品，保留各自原有的两张推荐卡。
- 影响模块：`blog-knowledge`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/components/ProductDetail.astro`、`src/content/blog/*.md`
- 测试路径：`npm run build`、`npm run validate:products`；检查公开 Blog 的产品 slug、应用页映射和图片资源
- 最后变更编号：CHG-20261227-008-blog-internal-links、CHG-20261227-009-blog-priority-updates、CHG-20261227-013-v2-202、CHG-20261227-014-v2-203
- 待确认事项：既有文章的应用页如缺少明确语义映射，应后续按文章主题补齐，不依赖默认排序选择

### REQ-BLOG-012：Blog 最终渲染标题长度校验
- 状态：active
- 当前规则：Blog SEO title 必须按 Layout 完成品牌名处理后的最终 `<title>` 计算长度，并控制在 60 个字符以内；压缩 title 时不修改文章 URL、canonical、H1 或正文主题。
- 验收条件：生成的公开 Blog 页面 title 均不超过 60 个字符；`metallic-vs-iridescent-vs-holographic-fabric` 与 `best-foil-fabric-for-swimwear-and-bikinis` 的 URL、canonical 和 H1 保持不变。
- 影响模块：`blog-knowledge`、`site-shell`
- 代码路径：`src/data/blogArticles.js`、`src/layouts/Layout.astro`
- 测试路径：`npm run build`；扫描生成 Blog 页面的最终 `<title>`
- 最后变更编号：CHG-20261008-001-blog-final-title-length
- 待确认事项：部署后 Google 可能短期保留旧标题或根据查询自行改写标题

### REQ-BLOG-013：核心 Blog 文章专业深度升级
- 状态：active
- 当前规则：核心公开 Blog 文章应采用面向美国 B2B fabric buyers 的深度采购指南结构，围绕材料/工艺原理、基布差异、应用判断、样品测试、商业采购信息和真实产品承接展开；不得为了增强专业感而虚构未确认性能、认证、测试结果或贸易承诺。
- 验收条件：`hot-stamping-foil-finish-guide`、`what-is-foil-fabric-wholesale-buyer-guide`、`metallic-vs-iridescent-vs-holographic-fabric` 和 `best-foil-fabric-for-swimwear-and-bikinis` 保持原 URL 不变；正文包含可执行的采购判断、表格或清单、真实产品回链和询盘 CTA；泳装类文章继续避免未经确认的 chlorine、UV、saltwater、colorfastness 等性能承诺。
- 烫金面料批发采购指南在表面效果、底布和光线检查段落提供六个描述性链接，直达舞台服对比、全息效果比较、舞蹈服选样以及 H2013060105、H2013120107、H2013120106 详情。保留既有推荐卡及文章日期。
- 上述前三篇使用 40–60 词的直接回答，通过公开 SKU 生成效果、基布、幅宽、克重及 MOQ 对比表，效果链接到对应产品。移动端逐款展示。每篇增加两条 FAQ，可见问答与同一个 FAQPage 保持一致，保留 URL、canonical、H1 和发布日期。
- 连体衣四面弹指南 `how-to-choose-4-way-stretch-fabric-for-bodysuits` 按弹向、实际拉伸下的回弹、里布与接缝试缝、封样和订货信息组织四节。分别记录臀围横向和肩至坐部纵向的松弛、拉伸及释放后尺寸，不设未经核实的合格值。首节链接卷布弹向指南一次，第二节保留舞服选样锚点。摘要与清单对应试样任务，原有两条问答、商品推荐和询价入口保持不变。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/data/allProducts.js`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`、公开 Blog 数据检查
- 最后变更编号：CHG-20261227-015-v2-601、CHG-20261226-007-images-guides-schema
- 待确认事项：后续可按同一结构继续升级其他薄内容文章

### REQ-BLOG-014：下一批 Blog 真实内容缺口选题
- 状态：active
- 当前规则：下一批优先 Blog 选题必须填补真实 B2B 面料采购缺口，每篇只服务一个搜索意图，并且每篇文章只链接一个语义匹配的应用页和 2–4 个真实相关产品。`How to Test Foil Fabric After Sewing and Stretching` 已由 REQ-BLOG-024 覆盖；舞蹈服与服装生产用量估算主题已由 REQ-BLOG-023 覆盖；图案对比主题已由 REQ-BLOG-022 覆盖，GSM 选料主题已由 REQ-BLOG-020 覆盖；Nylon Spandex vs Polyester Spandex 已有公开文章。
- 验收条件：新增文章时不得把多个搜索意图混写在一篇文章中；正文需围绕实际采购判断、样品测试或规格选择展开；每篇推荐产品必须来自真实公开产品 slug，并避免所有文章链接同一批产品。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`、公开 Blog 数据检查
- 最后变更编号：CHG-20261213-001-dancewear-fabric-consumption-guide
- 待确认事项：剩余选题的对应应用页和产品清单可在实际写作前逐篇确认

### REQ-BLOG-023：舞蹈服与服装生产面料用量估算指南
- 状态：active
- 当前规则：公开博客包含 `How Much Fabric Is Needed for Dancewear or Costume Production?`，服务于采购方估算舞蹈服或演出服生产用量的搜索意图。正文以经确认可用幅宽下的排料图长度和排料重复次数计算净用量；尺码配比、面料弹力方向、图案方向、里布及样衣/测试余量需分别说明。产品标注幅宽不得直接等同可用裁剪幅宽；不得把示例平均数写成行业用量标准，也不得把 MOQ 混作服装实际消耗量。
- 验收条件：文章生成 `/blog/how-much-fabric-needed-dancewear-costumes/`；包含采购速答、排料公式、清楚标为假设的数字示例、真实产品规格与来源链接、询价字段、决策清单和 FAQ；仅关联舞蹈服应用页及 2–4 个真实相关产品；产品数据、内链及结构化 FAQ 有效；不虚构统一用布量或排料损耗比例。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:products`；检查生成页的 title/description、FAQ Schema、示例公式、应用页和产品链接
- 最后变更编号：CHG-20261213-001-dancewear-fabric-consumption-guide
- 待确认事项：实际生产用量仍须按买方最终版型、尺码配比和工厂确认的可用幅宽制作排料图

### REQ-BLOG-024：缝制与拉伸后烫金面料测试指南
- 状态：active
- 当前规则：公开博客包含 `How to Test Foil Fabric After Sewing and Stretching`，服务于采购方在批量生产前评估烫金、镭射或虹彩弹力面料的缝制后表面变化、接缝表现、工作张力和释放后状态。文章必须区分平面布样、代表性缝制片、工作拉伸和释放后观察；检查建议不得写成产品实测结果、认证耐久性或统一拉伸/回复比例。
- 验收条件：文章生成 `/blog/how-to-test-foil-fabric-after-sewing-stretching/`；包含代表性试片步骤、至少两张采购检查表、真实产品规格与来源链接、询价字段、保留样与验收记录建议、五项 FAQ；只关联舞台服面料应用页和 2–4 个真实相关产品；博客 Testing & Compliance 分组、舞台服应用页、舞蹈服应用页和 Related Buyer Guides 可发现文章；title、description、canonical、Article/FAQ Schema、内链及 sitemap 有效。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`、`src/pages/applications/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:products`；检查生成页的 title/description、发布日期、Article 与 FAQ Schema、试片表格、产品规格和应用入口
- 内容表达：使用自然美式商务英语；产品事实只依据当前产品资料，测试步骤仅作为买家筛选方法；不声称已验证的 foil adhesion、洗涤耐久性、回复率、认证或批量性能保证。
- 最后变更编号：CHG-20261214-001-foil-fabric-post-sewing-test
- 待确认事项：实际验收阈值、正式测试方法及批次放行标准由买方与供应商按项目确认。

### REQ-BLOG-020：舞蹈服与舞台服装面料 GSM 选料指南
- 状态：active
- 当前规则：公开博客包含 `How to Choose GSM for Dancewear and Stage Costume Fabric`，聚焦如何把 GSM 与服装版型、底布、幅宽、弹力、表面效果和样布评估结合起来筛选舞蹈服及舞台服装面料。产品中不同 GSM 数值只可作为真实规格示例，不得将单一克重描述为某种服装的通用标准、质量等级或性能保证；可链接既有 GSM/oz 换算文章作补充。
- 验收条件：文章生成 `/blog/how-to-choose-gsm-dancewear-stage-costume-fabric/`；正文包含 GSM 边界说明、按服装用途选样、真实产品规格表、样布/试缝检查、询价字段、检查清单和 FAQ；只关联一个语义匹配的应用页和 2–4 个真实相关产品；产品规格、图片和内链有效；英文表达不编造未经确认的性能或测试结果。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`、`npm run validate:products`、检查生成页的 title/description、应用页和产品链接
- 最后变更编号：CHG-20261106-001-gsm-fabric-selection-guide
- 待确认事项：搜索表现上线后需用 Search Console 数据复核

### REQ-BLOG-015：公开 Blog 统一机构署名
- 状态：active
- 当前规则：公开 Blog 标题区显示 `Written by Nixia Fabric Editorial Team`。Article 作者与发布者均为 Nixia Fabric 机构，保留同一机构标识。不得虚构个人署名或审核关系。
- 验收条件：可见署名仅一次，author 和 publisher 的 @type 为 Organization，name 为 Nixia Fabric，@id 为 `https://nixiafabric.com/#organization`。
- 影响模块：`blog-knowledge`
- 代码路径：`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；检查生成 Blog 页面可见署名和 Article JSON-LD
- 最后变更编号：CHG-20261226-003-quote-application-seo
- 待确认事项：如未来公开真实个人作者，再单独增加 Person 资料与作者页

### REQ-BLOG-016：Blog 发布与实质更新日期
- 状态：active
- 当前规则：`date` 表示文章首次正式上线日期；可选 `updatedDate` 只在正文、规格、测试记录、图片证据或采购结论发生实质变化时设置。仅修改标点、样式或普通内链时不得刷新更新日期。一天发布多篇文章时保留真实日期，不人为错开或回填日期。
- 验收条件：Article Schema 的 `datePublished` 使用 `date`，`dateModified` 使用 `updatedDate` 或回退到 `date`；页面仅在 `updatedDate` 与发布日期不同时显示 `Updated`；未配置更新日期的既有文章视觉不变。
- 影响模块：`blog-knowledge`、`content-data`
- 代码路径：`src/pages/blog/[slug].astro`、`src/data/blogArticles.js`
- 测试路径：`npm run build`；检查生成 Article JSON-LD 和文章元信息
- 最后变更编号：CHG-20261008-007-blog-publication-update-dates
- 待确认事项：后续每次实质更新文章时由内容维护者同时填写 `updatedDate`

### REQ-BLOG-017：Blog 详情页 Hero 收紧上下间距
- 状态：active
- 当前规则：Blog 详情页 Hero 在桌面端和移动端均使用紧凑的上下间距，为正文内容保留更多首屏空间；Blog 列表页和其他页面不受影响。
- 验收条件：桌面端 Hero 上下 padding 使用紧凑尺寸，移动端进一步收紧；标题、摘要、标签、署名和 Hero 图片完整显示，正文内容更早进入首屏。
- 影响模块：`blog-knowledge`
- 代码路径：`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；手动检查桌面端和移动端任一 Blog 详情页
- 最后变更编号：CHG-20261011-036-blog-detail-hero-spacing
- 待确认事项：无


### REQ-BLOG-018：布泳帽面料采购指南
- 状态：active
- 当前规则：公开博客包含 `How to Choose Fabric for Swim Caps: A Sourcing Guide`，限定为 sewn fabric/textile swim caps，区分硅胶、乳胶成型泳帽；覆盖底布规格、拉伸回复、接缝与帽口、样帽确认、水用与护理测试、批量放行记录和 RFQ。不得把烫金外观或应用推荐描述为防水、耐氯或 UV 性能证明。
- 验收条件：`/blog/how-to-choose-fabric-for-swim-caps/` 与列表 Applications 入口可生成；正文含 3 张真实产品配图及准确图注、3 张采购表格、段落相关内链；推荐 2 款真实产品并分别说明泳帽打样与配套泳衣比较用途，不把后者描述为已验证泳帽用料；应用入口优先泳装；含 3 篇指定 Related Buyer Guides、FAQ、检查表及询盘入口。
- 影响模块：`blog-knowledge`、`content-data`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；检查生成文章、列表、产品链接与 Article Schema
- 内容表达：全文采用自然、直接的美式商务英语；产品事实仅依据当前产品资料，建议检查项不得描述为实测结果；不得编造性能、认证、客户案例或制造工艺结论。
- 最后变更编号：CHG-20261017-004-swim-cap-illustrated-guide
- 待确认事项：产品具体水用性能须以买家约定测试结果为准
# REQ-BLOG-019：舞台服饰面料样品检查文章

- 当前规则：发布舞台服饰面料样品检查指南，覆盖选样、伸缩、灯光、缝纫及批量采购确认，并关联实际产品和舞台应用页。
- 验收条件：文章生成独立 SEO 标题和描述，检查步骤不声称未经验证的性能，链接有效。


### REQ-BLOG-021：文章采购事实与当前产品政策一致
- 状态：active
- 当前规则：Full-Print 采购指南、美国买家 RFQ 指南、nylon/polyester 底布对比文章同步最新成分、现货发货 3–5 天、按需生产 7–15 天和定制样准备 3–5 自然日；取消 ≤500m 的旧发货特例。相关免费样品描述限定标准现货布样；泳帽选料文章同步该边界。四篇实质更改文章 updatedDate 为 2026-12-04，原 date 保留。
- 验收条件：文章正文/FAQ 与产品、样品政策一致；发布与更新日期区分，不虚构报告或已验证性能。
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`，生成 HTML 正文与 JSON-LD 核对
- 最后变更编号：CHG-20261204-003-p0-business-facts-alignment
- 待确认事项：无；具体报告覆盖范围按款号与买家要求确认，不推断测试结果。

### REQ-BLOG-022：圆点、鳞片、蛇纹与渐变烫金面料采购对比
- 状态：active
- 当前规则：公开博客包含 `Dot vs Scale vs Snakeskin vs Gradient Foil Fabric: A Buyer's Guide`，服务于舞台服与舞蹈服采购中的图案选料意图。区分 motif、gradient 与随角度变化的光学效果，按真实产品规格说明图案名称不能代表成分、弹力或耐用性；包含裁剪方向、拼缝、灯光与试缝判断。
- 验收条件：生成 `/blog/dot-scale-snakeskin-gradient-foil-fabric/`；发布日期为 2026-12-12；包含采购摘要、三张对比/检查表、六条 FAQ、真实产品配图及来源链接；只推荐 H2013090104、H2013120105、H2013090101、H2013120102 四款产品；主应用入口为舞台服面料；博客 Fabric Selection 分组可找到文章；title、description、canonical、Article/FAQ Schema、内链与 sitemap 有效。
- 内容表达：使用自然美式商务英语；产品表注明核对日期及产品来源；建议检查不描述为实测结果，不承诺搜索排名或生成式搜索引用，不编造性能、认证或客户案例。
- 影响模块：`blog-knowledge`、`content-data`、`product-catalog`
- 代码路径：`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；生成 HTML/JSON-LD、日期、产品规格及推荐入口核对
- 最后变更编号：CHG-20261212-001-foil-pattern-comparison-guide
- 待确认事项：上线后的搜索展示与引用表现需要真实数据复核。

### REQ-BLOG-026：博客 MOQ 示例遵守库存与定制规则
- 状态：active
- 当前规则：博客提到具体产品时，现货 MOQ 为 50m，按需生产/定制 MOQ 为 200m；特殊定制根据底布、烫印效果、颜色和图案开发要求单独确认。不得使用旧 yd 起订量或未经确认的颜色/图案维度起订条件。
- 验收条件：已发布文章数据和相关博客草稿中的 MOQ 事实与当前产品状态一致；通用单位换算示例不得伪装成产品 MOQ。
- 影响模块：`blog-knowledge`、`content-data`
- 代码路径：`src/data/blogArticles.js`、`docs/content/fabric-swim-cap-sourcing-guide.md`
- 测试路径：`npm run build`；扫描博客正文、SEO 元数据和生成页中的旧 MOQ。
- 最后变更编号：CHG-20261213-001-sitewide-moq-availability
- 待确认事项：无

### REQ-BLOG-027：第二批十篇采购决策文章
- 状态：active
- 当前规则：公开博客新增十篇针对颜色匹配、裁片图案定位、制服条纹、舞台裙动态、里布遮盖、报价比较、渐变定位、补单批次、色牢度问题调查和护理试样的采购决策指南。文章由 `src/content/blog/` 的 Markdown 源生成，需进入博客列表/主题分组、静态详情路由和 sitemap；正文保留可用的应用页、真实产品、既有指南和询盘链接。产品事实只来自 `allProducts.js`；建议测试不代表实测或认证结论。
- 验收条件：新增十篇唯一 slug，关联至少两款在册产品并链接相关应用页和询盘入口；所有 Markdown 链接有效；标题、摘要、Article Schema、博客索引和 sitemap 均通过站点 SEO 检查。
- 影响模块：`blog-knowledge`、`content-data`
- 代码路径：`src/content/blog/**`、`src/data/day2Articles.js`、`src/data/blogArticles.js`、`src/pages/blog/index.astro`、`src/pages/blog/[slug].astro`
- 测试路径：`npm run build`；抽查十篇生成 HTML、产品、应用/询盘链接与 sitemap。
- 最后变更编号：CHG-20261217-001-ten-buyer-guides
- 待确认事项：上线后的搜索索引与流量表现需用 GSC 后续核验。

### REQ-BLOG-030：文章内推荐面料选样
- 状态：active
- 当前规则及验收条件：文章有推荐产品时，导语后提供带款数的静态跳转链接。沿用 focusProducts 顺序与编辑备注，卡片显示款号、克重、门幅、起订量及供货状态，详情链接和选样按钮独立。
- 影响模块：blog-knowledge
- 代码路径：src/pages/blog/[slug].astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs，桌面及手机验证跳转和选样。
- 最后变更编号：CHG-20261231-005-buyer-paths

### REQ-BLOG-031：文章目录按需展开
- 状态：active
- 当前规则及验收条件：文章目录用原生 details 和真实章节链接。首次加载时，900px 及以下有脚本则默认收起，桌面和无脚本保留展开。保留正文、推荐产品和文章结构化数据。
- 影响模块：blog-knowledge
- 代码路径：src/pages/blog/[slug].astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs，浏览器检查宽度、锚点和模拟询盘。
- 最后变更编号：CHG-20261231-007-reading-flow

### REQ-BLOG-032：采购指南列表响应式封面
- 状态：active
- 当前规则及验收条件：列表复用文章页响应式 WebP，保留图片替代文本、原始回退图与文章链接，首张正常加载，其余懒加载。列表使用 section，避免嵌套 main。
- 影响模块：blog-knowledge
- 代码路径：src/pages/blog/index.astro
- 测试路径：npm run build、node scripts/check-internal-links.mjs、node scripts/test-mobile-buyer.cjs，检��列表图片请求。
- 最后变更编号：CHG-20261231-008-mobile-buyer

### REQ-BLOG-033：指南逐款选材说明
- 状态：active
- 当前规则及验收条件：每篇正文后提供 2–4 款实际产品，逐款说明选材依据或验样动作，保留原编辑说明和原推荐顺序，支持进入详情和跨页选样。避免承诺未验证的测试结果。
- 影响模块：blog-knowledge
- 代码路径：src/pages/blog/[slug].astro、src/data/guideFabricNotes.js
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs
- 最后变更编号：CHG-20261231-009-scenario-selection

### REQ-BLOG-034：采购指南直达选样和对比区
- 状态：active
- 当前规则及验收条件：七篇指南在相关小节提供八个链接，舞蹈服四处、全息两处、舞台及啦啦队各一处。保留原有推荐卡、换算链接，用量指南合并重复 MOQ 提示。 手机和桌面点击后目标标题可见。
- 代码路径：src/data/blogArticles.js
- 测试路径：npm run build、node scripts/check-buyer-paths.mjs、浏览器验证
- 最后变更编号：CHG-20270101-022-sample-links

### REQ-BLOG-035：新品选料与采购内链
- 状态：active
- 当前规则与验收条件：在选料案例中按纹样、裁剪或成衣测试关联新品，询价与选样链接指向对应决策区。保留原有推荐卡。
- 实现：src/content/blog、src/data/blogArticles.js
- 验证：npm run build、node scripts/check-buyer-paths.mjs、生成页内链与浏览器选样检查
- 最后变更编号：CHG-20270101-027-warp-knit-links

## REQ-BLOG-036 采购与验样入口

采购指南按验样环节链接工厂。索样邮件保留换行并支持整段选中，示例区分大货起订量与小样费用。

- 实现：src/data/blogArticles.js、src/content/blog、src/pages/blog/[slug].astro
- 验证：npm run build、买家路径与双宽度浏览器测试
- 最后变更编号：CHG-20270101-029-supplier-links

### REQ-BLOG-037 幻彩布拉伸实拍

- 状态：active
- 当前规则与验收条件：五篇选料与测试文章按语境直达幻彩分类的 #stretch-demo。回弹测量与目视观察分开说明。
- 实现：blogArticles.js、42-foil-coverage-on-stretched-knit.md
- 验证：npm run build、scripts/test-fabric-videos.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-031-iridescent-demo

### REQ-BLOG-038 舞服批发用量估算

- 状态：active
- 当前规则与验收条件：用量、报价、可用幅宽、起订和库存五篇指南链接舞服页 #dancewear-order。
- 实现：blogArticles.js、src/content/blog/{06,11,15,36}-*.md
- 验证：npm run build、scripts/test-dancewear-order.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-032-dancewear-order

### REQ-BLOG-039 全息面料对照样

- 状态：active
- 当前规则与验收条件：规格、裆片、接缝指南直达 #holographic-spandex。裁片、罩层、配色指南直达 #holographic-panels。
- 实现：src/content/blog/{02,14,31,34,37,45}-*.md
- 验证：npm run build、scripts/test-holographic-pairs.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-033-holographic-pairs

### REQ-BLOG-040 啦啦队服用量与起订量核对

- 状态：active
- 当前规则与验收条件：啦啦队选材指南按胸前装饰、袖条、裙片及补单组织。起订量指南提供码米换算、整数码示例及分色核对。两篇与卷长、数量公差、计价文章直达换算区。
- 实现：blogArticles.js、src/content/blog/{27,46,69}-*.md
- 验证：npm run build、scripts/test-cheer-yardage.cjs、全站正文锚点核查
- 最后变更编号：CHG-20270101-034-cheer-yardage

### REQ-BLOG-041 博客主题与询价内容对应

- 状态：active
- 当前规则与验收条件：根据每篇的采购问题编写侧栏和结尾提示。换算文章区分平方码与线性码，表面对比使用同规格货号，定制询价模板保留分段并可整段选中。常见问答与结构化数据一致。
- 实现：src/data/{editorialArticles,blogArticles}.js、src/pages/blog/[slug].astro、scripts/check-blog-content.mjs、package.json
- 验证：npm run build 包含 validate:blog。新增文章应分别设置 quoteAngle、ctaHeading、ctaText，并人工核对标题是否得到回答。
- 最后变更编号：CHG-20270101-035-blog-intent

### REQ-BLOG-042 选材段落直达商业页

- 状态：active
- 当前规则与验收条件：16 篇文章按具体选样任务链接到全息、金属、幻彩、舞服的对应段落。保留原有产品推荐和正文链接。
- 实现：src/content/blog/*.md、src/data/editorialArticles.js
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-commercial-links.cjs
- 最后变更编号：CHG-20270101-037-commercial-links

### REQ-BLOG-043 舞服分色采购与报价

- 状态：active
- 当前规则与验收条件：补单、卷间色差、分批交付、多色审批及留样五篇指南直达 #dancewear-order。
- 实现：src/content/blog、src/data/editorialArticles.js
- 验证：npm run build、node scripts/test-dancewear-order.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-039-dancewear-colors

### REQ-BLOG-044 面料对比与产品数据

- 状态：active
- 金属、幻彩和全息对比指南在同一规格表对比两款 160 GSM 面料。五篇裁剪和缝制指南直达配对区或实拍。
- 验证：npm run build、node scripts/test-holographic-pairs.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270101-042-finish-comparison

### REQ-BLOG-045 三篇采购文章的选样入口

- 状态：active
- 当前规则与验收条件：起订量、留货、样衣用量文章分别链接 #supplier-quotes、#metallic-stock、#supplier-swatch。
- 实现：src/content/blog/{15,36,47}-*、src/data/editorialArticles.js
- 验证：npm run build、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/check-internal-links.mjs --main
- 最后变更编号：CHG-20270102-003-supplier-quotes

### REQ-BLOG-046 面料克重及用量指南

- 状态：active
- blogArticles.js 在原克重指南加入半平方米布片的重量计算和三款索样链接，在用量指南列明 100 件示例的整版、剩余排版和试样长度。数值均为假设，非工厂实测或报价。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-dancewear-order.cjs
- 最后变更编号：CHG-20270102-004-stock-weights

### REQ-BLOG-047 舞台与时装验样指南

- 状态：active
- 当前规则与验收条件：04、35、59 的正文链接到时装选料或选样，25 链接到演唱会灯光检查。新增段落须在 Markdown 二级标题之下以确保渲染。
- 实现：src/content/blog/{04,25,35,59}-*、src/data/editorialArticles.js
- 验证：npm run build、node scripts/check-buyer-paths.mjs、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs
- 最后变更编号：CHG-20270102-005-fashion-stage

### REQ-BLOG-048 从验样问题直达系列对比

- 状态：active
- 当前规则与验收条件：01、42、41、31 四篇正文分别进入幻彩、金属、全息和目录对应段落。
- 实现：src/content/blog/、src/data/editorialArticles.js
- 验证：npm run build、node scripts/check-internal-links.mjs --main、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-007-finish-pairs

### REQ-BLOG-049 面料采购指南及效果选样

- 状态：active
- 效果对比文章嵌入 FinishSwatches.astro。采用真实目录图并注明分开拍摄，三个 SKU 取自公开目录。工艺指南链接首件检查，泳装指南限定报告覆盖范围，定义指南链接采购导航。
- 验证：npm run build、node scripts/check-internal-links.mjs --main、LOCAL_DIST=1 node scripts/test-buyer-monitor.cjs、node scripts/test-finish-pairs.cjs
- 最后变更编号：CHG-20270102-008-foil-guide
