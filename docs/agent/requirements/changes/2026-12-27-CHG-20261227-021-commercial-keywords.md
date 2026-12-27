---
change_id: CHG-20261227-021-commercial-keywords
date: 2026-12-27
status: implemented
requirements: [REQ-SHELL-014, REQ-SHELL-017, REQ-PRODUCT-053, REQ-PRODUCT-077]
modules: [site-shell, product-catalog]
---

# 商业落地页和 23 款产品的采购文案

## 变更原因
买家按供货、材质、伸展方向或成衣用途寻找面料，需要在相应页面看到可比较的款式和具体的核样方法。

## 变更前
按扩池表的 114 个商业与规格候选，在指定主页面匹配到 31 条完整词组。部分产品介绍只列用途，五款的简介和搜索摘要仍以泳装为用途之一。详情模板对部分款式隐藏长描述。

## 变更后
目录补充批量询价信息和定制参考样要求。应用页按采购场景解释面料，集合页针对底布、反光和渐变位置选样。23 款产品在实际展示的段落中补充材质、重量、用途或验样步骤。五款简介与搜索摘要改以舞服、连体服和舞台服饰选样为主。

### 主承接页新增完整词组

| 页面 | 本轮新增匹配 |
|---|---|
| 全息面料 | hologram spandex fabric、holographic fabric material、4 way stretch holographic fabric、holographic spandex fabric supplier |
| 舞蹈服 | 4 way stretch dancewear fabric、wholesale dancewear fabric |
| 啦啦队服 | cheerleader fabric、cheerleader skirt fabric |
| 舞台服 | stage costuming fabric |
| 金属氨纶 | metallic fabrics、metallic foil fabric、shiny metallic fabric、metallic foil stretch fabric |
| 幻彩弹力 | laser foil fabric |
| 产品目录 | foil print fabric、4 way stretch fabric wholesale、stretch foil fabric |
| H2013120105 | mermaid costume fabric、holographic fish scale spandex fabric |
| H2015030105 | 4 way stretch mesh fabric、purple holographic fabric |
| H2015030106 | black foil fabric |

定制开发页另用 foil print fabric 和 metallic print fabric 说明参考样要求，不计作主承接页新增。金色渐变款不扩展成纯金色氨纶产品。

## 验收条件
使用关键词归属表中“是否本轮564”为“是”的 A、B、C、D 类，逐词检查“建议唯一主承接页”。比较页面标题、H1、摘要和主区可见文字，忽略大小写并将连字符和标点按分词边界处理，不跨段拼词。沿用表内独立记录，不合并不同拼写。新增词须能滚动到可见段落。保持规格、选样、询价、FAQ 和现有链接。

## 影响范围
- shortIntro 共 14 款，涉及 H2013060102、H2013120101、H2013120103、H2013120104、H2013120105、H2013060104、H2013060105、H2013060106、H2013090104、H2013120102、H2013090101、H2015030102、H2015030101、H2015030103。商品结构化描述和目录检索文字沿用原字段。
- fullDescription 共 8 款，涉及 H2013090102、H2013120107、H2013120106、H2015030105、H2015030106、H2015030107、H2015030108、H2015030109。H2013060101 使用专用首屏。
- metaDesc 涉及 H2013120101、H2013090101、H2015030102、H2015030101、H2015030103。没有调整其他产品的摘要。

## 兼容性
保留 URL、canonical、Title、H1、FAQ、表格、直接回答、产品代码、起订量及样品和库存规则。未改链接关系、图片、发布配置或新建路由。H2013090102 使用 REQ-PRODUCT-061 的已确认比例，H2013120106 不推断四面弹。回退时仅反向恢复上述段落和字段，保留同期新增的产品与其他工作。

## 实现位置
- src/pages/products.astro、src/pages/applications/[slug].astro、src/components/DancewearSampleGuide.astro、src/components/HolographicBuyerGuide.astro
- src/data/fabricCollections.js、src/data/allProducts.js、src/components/ProductDetail.astro

## 验证结果
- 在包含相同 36 款产品的前后版本运行 npm run build 均通过。最终 156 个 HTML、152 个站点地图网址、759 个 JSON-LD 数据块。单独运行 npm run validate:schema 和 git diff --check 通过。
- 114 条中从 31 条到 53 条，原有匹配全部保留。A 类 10 条保持不变，B 类从 5 到 17，C 类从 8 到 13，D 类从 8 到 13。97 条扩池新增候选从 16 到 37，10 条 P1 从 8 到 10。数据只反映文字匹配。
- 390 和 1440 像素宽度下，在 31 个页面逐段滚动核对新增文案，检查横向溢出。目录和舞服页另测 375、768、1024 像素。核实按款号搜索、清除、双款选样、满版款及全息网布询价弹窗，未提交表单。四个效果筛选的匹配款号集合保持一致。
- node scripts/check-internal-links.mjs 返回 1。相同 36 款对照版本逐行输出一致。H2015030111 至 H2015030122 共 12 款缺集合入口，其中 H2015030115 还缺应用入口。上述款式未纳入本轮。较早的 29 款快照也作了对照，其结构化校验脚本已按同期目录要求 36 款，最终采用相同 36 款进行完整验证。
- 未提交和部署，暂无自然搜索与询盘变化数据。

## 来源
用户确认执行第 1 项商业落地页和第 2 项产品详情页优化。参考 docs/agent/audits/2026-12-28-claude-keyword-ownership-v2.csv、同批产品页审计、产品原表 Independent Site Product Data、现行产品目录及 REQ-PRODUCT-061、066、071、072。
