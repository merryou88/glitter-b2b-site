---
change_id: CHG-20261216-002-footer-social-links
date: 2026-12-16
status: implemented
requirements:
  - REQ-SHELL-003
  - REQ-SHELL-033
modules:
  - site-shell
---

# 页脚补充社媒入口

## 变更原因
用户要求在现有 Facebook 和 LinkedIn 旁增加 Instagram 与 YouTube，并提供 Instagram 主页和 YouTube 频道地址。

## 变更前
共享页脚只有 Facebook 和 LinkedIn。

## 变更后
已添加 Instagram 和 YouTube 图标；Instagram 使用 `https://www.instagram.com/ali20260603merry/`，YouTube 使用用户指定频道 `https://www.youtube.com/channel/UC4QJQjpX5iBIM8AilP6Dq-Q`。沿用圆形图标、可访问名称和新窗口打开方式，社媒行支持换行。社媒展示顺序为 Facebook、LinkedIn、Instagram、YouTube。

## 验收条件
全站页脚 Instagram 和 YouTube 链接与用户提供地址一致，具有可访问名称、title、隐藏装饰 SVG 和安全外链属性；原有社媒入口不变。两个新入口使用用户提供的完整地址。

## 影响范围与实现位置
- `src/components/Footer.astro`
- `docs/agent/requirements/current/site-shell.md`
- `docs/agent/requirements/INDEX.md`

## 验证结果
`npm run build` 通过：18 款公开产品校验、64 个 HTML 页面及 61 个 sitemap URL 的 SEO 校验通过。解析全部 64 个生成 HTML，确认四个页脚社媒入口的顺序、完整地址、可访问名称与新窗口安全属性正确；两个新增入口均有 title。`git diff --check` 通过。未进行浏览器视觉检查，未提交或发布。

## 来源
用户于 2026-12-16 的社媒入口要求及提供的 Instagram 主页和 YouTube 频道链接。
