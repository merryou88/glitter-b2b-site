---
change_id: CHG-20270101-007-application-images
date: 2027-01-01
status: implemented
requirements: [REQ-SHELL-020]
modules: [site-shell]
---

# 应用场景图片清晰度
## 变更原因
竖版裁切的有效分辨率不足，部分图片还经过二次压缩。
## 变更前
六张竖版卡片覆盖渐变文字，悬停放大。
## 变更后
从项目原始素材重新导出五张横图，舞台服保留原横图。文字独立放在下方，悬停只移动箭头。更新缓存版本。
## 验收条件
六张图片在最大显示宽度下至少提供双倍像素。无横向溢出。
## 影响范围
仅 Applications 索引页场景区。
## 兼容性
六个入口链接、标题和各端列数不变。
## 实现位置
src/pages/applications/index.astro、public/images/applications/
## 验证结果
站点构建及四项校验通过。浏览器在 390、820、1440px 视口实测图片宽度 358、377、382px，源图宽 765–1672px。
## 来源
用户要求大小图均优先保证清晰度。
