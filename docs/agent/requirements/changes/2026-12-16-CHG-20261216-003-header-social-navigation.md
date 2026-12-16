---
change_id: CHG-20261216-003-header-social-navigation
date: 2026-12-16
status: implemented
requirements:
  - REQ-SHELL-003
  - REQ-SHELL-033
modules:
  - site-shell
---

# Header 导航加入社媒入口并移除 Home 菜单项

## 变更原因
用户要求在导航中展示四个社媒入口、将它们放在询盘 CTA 左侧，并取消 Home 菜单项；品牌图标继续作为首页入口。

## 变更前
桌面和移动导航均有 Home 菜单项；四个社媒入口只出现在 Footer。

## 变更后
桌面操作区将共享的 Facebook、LinkedIn、Instagram、YouTube 图标组放在询盘 CTA 左边。移动菜单展开时在询盘 CTA 上方展示同一组入口。桌面和移动主导航移除 Home 项，Header 品牌 Logo 仍链接 `/`。新增 `SocialLinks.astro` 统一渲染社媒链接和图标，Footer 复用该组件。

## 验收条件
- 全站桌面 Header 和 Footer 含四个社媒入口，移动展开菜单含同一组入口。
- 社媒链接顺序、地址、可访问名称和新窗口安全属性一致。
- 桌面和移动导航不单列 Home；Logo 链接 `/`。
- 移动菜单保持原有展开/收起控制，询盘 CTA 在社媒组之后。

## 影响范围
Header、Footer 社媒组件复用、主导航与需求文档。

## 实现位置
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/components/SocialLinks.astro`
- `docs/agent/modules/site-shell.md`
- `docs/agent/requirements/current/site-shell.md`
- `docs/agent/requirements/INDEX.md`

## 验证结果
- `npm run build` 通过，18 款产品校验及 64 个 HTML / 61 个 sitemap URL 的 SEO 校验通过。
- 解析全部 64 个生成 HTML，确认桌面导航、移动菜单和页脚各含四个一致社媒地址、安全外链属性和可访问名称；Home 菜单项已移除，Logo 仍指向首页。
- 本机浏览器检查：1280px 桌面四个社媒在 CTA 左侧，无重叠；768px 移动菜单展开后显示四图标和 CTA，收起后无菜单残留；375px 无横向溢出，社媒触控区域为 44px。
- `git diff --check` 通过。未提交或发布。

## 来源
用户于 2026-12-16 提出的导航和首页入口要求。
