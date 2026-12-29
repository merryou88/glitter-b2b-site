---
change_id: CHG-20261226-pinterest-social
date: 2026-12-26
status: implemented
requirements: [REQ-SHELL-002, REQ-SHELL-003, REQ-SHELL-033]
modules: [site-shell]
---

# 官方社交入口新增 Pinterest

## 变更原因与来源
用户希望买家从面料站现有的社交图标组进入 Nixia Fabric 的 Pinterest 主页。

## 变更前
导航与页脚展示 Facebook、LinkedIn、Instagram 和 YouTube。品牌结构化数据引用这四个主页。

## 变更后与验收条件
在 Facebook 右侧增加 Pinterest。桌面页眉、手机展开菜单和页脚共用同一地址 `https://www.pinterest.com/nixiafabric/`。新链接在新标签页打开，带可访问名称、标题和 `noopener noreferrer`。Organization.sameAs 包含该主页。

## 影响范围与兼容性
保留已有社媒的相对顺序、原有导航及询盘按钮。图标使用内联 SVG，沿用现有尺寸、配色和焦点样式。

## 实现位置
`src/components/SocialLinks.astro` 统一维护链接与图标，Header 和 Footer 复用该组件，Layout 读取其导出的 socialProfiles。

## 验证结果
工作区和独立发布包均通过 `npm run build`，覆盖 18 款产品、133 个 HTML 页面及 129 个站点地图网址。与生产版本 a7c9dc61 逐页对比，132 个使用共享导航的页面仅增加 Pinterest 链接、图标和 sameAs 信息，私有监控页面保持原样。离线 Chrome 检查 320、390、768、1100、1101、1440 像素宽度通过。

Cloudflare Pages 发布版本 6d7d4233。正式域名的首页、产品列表、产品详情、联系页、集合页、应用页及关于页均返回 200，三处社交入口和 sameAs 校验通过。正式域名和部署域名的监控页均对匿名请求返回 401。
