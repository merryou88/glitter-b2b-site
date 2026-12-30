---
change_id: CHG-20261230-001-monitor-browser-exclusion
date: 2026-12-30
status: implemented
requirements: [REQ-SHELL-037, REQ-WORKER-005, REQ-WORKER-006]
modules: [site-shell, cloudflare-worker]
---

# 监控排除本浏览器访问

## 来源与变更原因
用户反馈在主域名 Chrome 勾选且刷新后仍有产品访问记录。旧版只检查本地设置，服务端无法独立过滤。事件时间在一分钟内统一显示为刚刚。独立浏览器未复现同配置下的新上报，无法据此认定原记录来源。

## 变更和验收
- 面板同步原有本地偏好与同主机排除 Cookie。公开页任一标记生效均停止本地及远端采集。勾选不改变 GA4 设置。
- Worker 不存储带排除标记的访问，也不统计对应询盘及邮件结果。正常询盘继续发送。监控 GET 回传该请求的排除状态，原鉴权不变。
- 面板显示服务端确认状态和北京时间。仅在本地缓存有相同事件编号时标注本浏览器。历史数据不变，其他浏览器独立设置。

## 影响范围、兼容性和实现
src/pages/monitor.astro、src/layouts/Layout.astro、rfq-worker/src/index.ts。旧面板勾选在重新打开新版面板时自动迁移。无需变更数据库、密钥和路由。

## 验证结果
构建、Worker 部署预检、test-monitor、test-monitor-access、test-monitor-conversions 均通过。隔离 Chrome 配合本地 Worker 与内存数据库验证勾选、刷新、产品点击、旧页面上报、取消勾选和旧设置迁移。测试无真实发信。
