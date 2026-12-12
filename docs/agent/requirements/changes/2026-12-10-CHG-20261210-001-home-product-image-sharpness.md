---
change_id: CHG-20261210-001-home-product-image-sharpness
date: 2026-12-10
status: implemented
requirements:
  - REQ-SHELL-034
modules:
  - site-shell
  - content-data
---

# 首页推荐产品图清晰度优化

## 变更原因
首页推荐卡片此前直接引用固定尺寸的 `-card.webp` 缩略图。多数资源只有 640×360，部分源图更小；在桌面宽卡片和高 DPR 屏幕上被放大后，清晰度反而低于产品详情页。

## 变更前
首页六张推荐卡片使用 `toCardWebp()` 将产品主图路径转换成 `-card.webp`，图片固定声明为 640×360，浏览器没有可按视口和 DPR 选择的候选资源。

## 变更后
- 通过产品数据找到六款推荐产品的完整主图，构建时由 Astro `getImage()` 生成保留原图比例的 WebP 候选；显示裁切由现有卡片 CSS 的 `object-fit: cover` 完成。
- 为每张图生成不超过源尺寸的 480、720、1080px 候选，质量设置为 82；使用 `srcset` 和 `sizes` 覆盖移动端整宽、平板双列和桌面卡片宽度。
- 保留 `loading="lazy"`、`decoding="async"` 和现有卡片布局，图片不足时自动限制到源图尺寸，避免伪造更高分辨率。

## 验收条件
1. 首页六张推荐图都来自对应产品主图，并输出响应式 `srcset`。
2. 生产首页不再引用旧 `-card.webp` 资源；图片声明宽高与实际比例一致，卡片保持既有布局且图片不变形。
3. `npm run build`、产品校验、SEO 校验和 `git diff --check` 通过。
4. 线上部署后需复核 CDN 缓存、桌面/移动网络下实际请求尺寸和清晰度。

## 影响范围
仅影响首页 Featured Foil Fabrics 卡片的图片来源、裁切和构建产物；产品详情页、产品数据、路由、询盘和图片 alt 文本不变。

## 兼容性
不改变公开 URL、产品主图文件、卡片文案、布局断点或交互；源图尺寸不足时不会生成超过源图的候选图。

## 实现位置
`src/pages/index.astro`、`docs/agent/requirements/current/site-shell.md`、`docs/agent/requirements/INDEX.md`

## 验证结果
- 2026-12-12 发布前逐文件检查发现 Astro 4 默认图片服务只按宽度缩放并忽略裁切参数。移除无效的高度/fit 声明，让 img 内在尺寸与实际产物一致；沿用 CSS 显示裁切，避免把正方形产物误标为 16:9。
- 修正后 `npm run build` 通过：18 个产品、61 个 HTML 页面、58 个 sitemap URL 与全部内部链接通过校验。
- 六组候选文件逐一确认实际尺寸、描述符和源图比例一致；img 声明宽高与实际文件匹配，最大候选不超过源图。Full-Print 主图原始宽度为 522px，其清晰度上限仍受源图限制。
- 本地浏览器在 1280px 与 390px 视口检查：六张图均加载成功，使用响应式资源和 `object-fit: cover`，无横向溢出；移动卡片图文正常。
- `dist/index.html` 中六张推荐图均有响应式 `srcset`；未发现旧 `-card.webp` 引用；候选图宽度受源图尺寸限制。
- `git diff --check` 通过。
- 已检查生产构建的首页 HTML；正式域名 CDN 缓存和真实网络下的视觉复核待部署后完成。

## 来源
用户反馈“面料站首页的图片为什么都是比较模糊的，甚至比产品页的图片还要糊”，并要求说明和优化方案。
