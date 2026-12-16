---
change_id: CHG-20261216-001-factory-youtube-video
date: 2026-12-16
status: implemented
requirements:
  - REQ-COMPANY-010
  - REQ-DATA-006
modules:
  - company-pages
  - content-data
---

# 工厂页改用 YouTube 视频

## 变更原因
用户要求用 https://youtu.be/O6iGHwBm80g 替换服务器上的工厂视频。

## 变更前
Factory 页面用原生 video 播放本地品牌 MP4，展示本地 poster 和固定 00:59 时长。

## 变更后
使用 youtube-nocookie.com 的指定视频 iframe，原生懒加载、不自动播放、支持内联播放和全屏。保留 16:9 自适应布局与视频验厂联系入口；添加常驻 YouTube 外链，移除旧固定时长。显式设置 strict-origin-when-cross-origin referrer policy。本地品牌视频和封面文件保留，但页面不再引用。

## 验收条件
生成 HTML 包含 O6iGHwBm80g iframe、标题、懒加载、来源域 referrer 和 YouTube 外链，不引用旧 MP4/poster，无 autoplay 参数；播放器样式保持 16:9。

## 影响范围
工厂页视频、公司页模块文档、REQ-COMPANY-010、REQ-DATA-006 和需求索引。旧品牌化历史记录标记被替代，原始视频归档保持可用。

## 兼容性
实际播放需要访客可访问 YouTube，且视频允许站外嵌入。未新增播放器脚本；仓库现有安全头未设置阻止 YouTube 的 frame-src。

## 实现位置
- `src/pages/factory.astro`
- `docs/agent/modules/company-pages.md`
- `docs/agent/requirements/current/company-pages.md`
- `docs/agent/requirements/current/content-data.md`
- `docs/agent/requirements/INDEX.md`

## 验证结果
- `npm run build` 通过，18 款公开产品校验、64 个 HTML 页面与 61 个 sitemap URL 的 SEO 校验通过。
- 解析 `dist/factory/index.html` 确认指定视频 iframe 唯一，标题、懒加载、referrer、全屏权限、外链与 16:9 样式齐全，无旧 MP4/poster 引用和 autoplay 参数。
- `git diff --check` 通过。未部署、未进行浏览器实际播放和移动端视觉验证；视频允许嵌入与实际播放需在可访问 YouTube 的环境复核。

## 来源
用户在 2026-12-16 提供的视频链接与替换要求。
