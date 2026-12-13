---
change_id: CHG-20261213-002-home-hero-image-refresh
date: 2026-12-13
status: implemented
requirements:
  - REQ-SHELL-007
modules:
  - site-shell
  - content-data
---

# 替换首页面料主图

## 变更原因
用户将新的 home.png 放入 public/images/home/ 并明确要求替换首页顶部图片。

## 变更前
首页使用由 H2013120107 产品主图裁切并轻度柔化的粉色面料背景。

## 变更后
- 使用用户提供的 1672×941 蓝紫色面料主题图，居中裁切为 1440×720，quality 92 输出到现有 public/images/home/foil-fabric-background.webp。图片作为装饰背景，不作为特定 SKU 的实拍依据。
- 原 PNG 移至现有站外素材库 ../products-data/original-images/images/home/home.png，逐字节校验一致后移除公开目录原图，遵循 REQ-DATA-005。
- 首页继续通过现有 Astro getImage 输出 480/768/1080/1440px、quality 72 的 WebP，图片与预加载共享 srcset/sizes。沿用既有遮罩、标题、按钮和响应式布局。
- 本记录仅替代 CHG-20261204-004 的背景来源规则，其他首屏行为继续有效。

## 验收条件
首页首屏显示新蓝紫色图片；响应式资源全部存在且保持 2:1；预加载与 img 引用一致；页面不请求 home.png；构建、产品和 SEO 校验通过。

## 影响范围
仅首页背景素材及相关需求记录；模块调用和目录职责未改变，模块文档无需重写。

## 兼容性
沿用现有背景路径；Astro 生成新的内容哈希 URL。页面布局、导航、询盘、SEO 文案和产品数据不由本次变更修改。工作区已有其他未提交修改保持原状。

## 实现位置
- public/images/home/foil-fabric-background.webp
- 消费方：src/pages/index.astro、src/components/HomeHero.astro（本次无需修改代码）
- 原图归档：../products-data/original-images/images/home/home.png
- docs/agent/requirements/current/site-shell.md、docs/agent/requirements/INDEX.md

## 验证结果
- npm run build 通过，含 18 款产品、60 个 HTML 页面、57 个 sitemap URL 及内部链接校验。
- 检查生成首页：单张 Hero；eager/high 保持；preload 的 href/srcset/sizes 与 img 对应属性一致；各候选文件存在，尺寸为 480×240、768×384、1080×540、1440×720。
- 四档资源分别为 12,378、32,132、71,030、160,898 字节；首页未引用 home.png，dist 不含该 PNG。
- 原图与最终生成 WebP 已人工查看，裁切保留面料褶皱与反光。
- 本地 Astro 预览已启动；Work 设置禁用了本地浏览器控制，未完成浏览器内桌面/移动端视觉复核，不声明完整 UI 验收。
- 后续发布准备：在独立临时目录基于远程 main 7c950ea 构建仅包含主图及对应需求记录的版本，18 款产品、62 个 HTML 页面、59 个 sitemap URL 及内链校验通过；图片预加载与候选资源一致；git diff --check 通过。
- 发布前核对了官网与本地预览，官网当时仍在使用旧图。待发布版本的四档 WebP 与预览文件逐字节一致，仅首页引用这些资源。

## 来源
用户提供 home.png 并确认仅提交、推送首页主图和对应需求记录到 main 分支。
