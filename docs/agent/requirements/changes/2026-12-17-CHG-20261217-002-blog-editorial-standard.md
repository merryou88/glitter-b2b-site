# CHG-20261217-002：建立博客内容编写与发布标准

- 日期：2026-12-17
- 需求：REQ-BLOG-028
- 状态：implemented

## 变更原因

近期博客矩阵扩展后，需要把选题、关键词归属、专业内容、页面体验和发布复盘要求统一固化，减少主题重叠、模板化重复和内容事实无法核验等问题。

## 变更前

博客需求散落于模块说明、历史需求和审计报告中，缺少一份从选题立项到发布后复盘都可直接执行的编辑规范。

## 变更后

新增 `docs/agent/workflows/blog-editorial-standard.md`，规定选题立项卡、关键词与矩阵分配、写作结构、专业事实和来源、SEO/GEO 与可读性、发布前验收、发布后复盘和质量等级。新增 `REQ-BLOG-028`，并接入 Agent 路由、博客模块说明和需求索引。

## 验收条件

- [x] 标准覆盖制造商与采购商读者、矩阵职责、关键词归属及数据口径。
- [x] 标准覆盖事实核验、专业深度、SEO/GEO、内链、响应式实读、构建和发布后评估。
- [x] Agent 入口、博客模块、当前需求和变更索引均可找到该标准。
- [x] 文档改动无空白符错误。

## 影响范围

仅更新内部编辑标准和 Agent 需求文档，不改网站公开页面、博客正文、定时任务或部署配置。

## 兼容性

规范用于后续选题和编辑流程；既有文章不因该规范自动改写。历史关键词报告继续按其快照日期和限制解读。

## 实现位置

- `docs/agent/workflows/blog-editorial-standard.md`
- `docs/agent/INDEX.md`
- `docs/agent/modules/blog-knowledge.md`
- `docs/agent/requirements/INDEX.md`
- `docs/agent/requirements/current/blog.md`

## 验证结果

`git diff --check` 通过；已核实 Agent 路由、博客模块、需求索引、REQ-BLOG-028 与本变更记录均指向同一规范文件。该变更只涉及内部文档，不需要网站构建或部署。
