---
change_id: CHG-20261223-monitor-insights
date: 2026-12-23
status: implemented
requirements: [REQ-SHELL-037, REQ-SHELL-038, REQ-SHELL-039, REQ-WORKER-005, REQ-WORKER-006, REQ-FORM-013, REQ-COMPANY-004, REQ-COMPANY-019]
modules: [site-shell, cloudflare-worker, inquiry-forms, company-pages]
---

# 私有面料询盘监控升级

## 变更原因与来源
用户要求继续 SEO / AI 引荐和转化监控，不允许客户打开监控页，不提交 Google。历史搜索快照来自 audits/2026-12-23-week1-seo.md。

## 变更前
仅有浏览、意向及联系/询价点击。当天统计会受到 5,000 条滚动窗口影响，缺少表单与邮件结果。原 workers.dev 入口本机预检超时。

## 变更后及验收条件
三处表单附可选上下文，正式主站同域路径指向原 Worker。只为带可用上下文且通过校验、未命中蜜罐的提交记录受理。发信及监控独立异步执行，邮件服务接收不等于入箱。按北京时间、每日标签页会话去重，提供 1/7/28/90 天趋势及上期对比，首日可能不完整，旧事件只恢复当日可用数据。日报 180 天。事件详情 5,000 条，浏览器 500 条。无表单正文、联系方式或原始 IP 进入监控。支持内部浏览器排除、调试模式和 opt-out。

## 影响范围、兼容性与实现位置
src/layouts/Layout.astro、src/pages/{monitor,index,privacy}.astro、src/components/{ContactForm,RfqQuoteForm,RFQQuoteModal}.astro、rfq-worker/src/{index,monitor}.ts、rfq-worker/wrangler.toml。旧接口仍可用。Google 搜索报表为日期快照或本机 CSV 汇总；搜索和 AI 来源按首次引荐/营销标记归类，无法衡量无点击曝光。未改变登录凭证或发信对象。

## 验证结果
独立版本基于 a42c9bf，Pages 096491e6、Worker 93de1ac2-dc07-4560-ae04-e196dc528934。18 产品、125 HTML、121 sitemap URL、SEO 和 Worker dry-run 均通过。test-monitor、test-monitor-access、test-monitor-conversions 本地通过，三表单离线浏览器模拟成功跳转、归因、内部流量排除、CSV 导入和 320/390/1440 宽度通过。真实邮件未发送，仅模拟接受、失败和超时。
生产验证 7/28/90 日汇总、未登录四个主机 401/noindex/no-store、主站管理员 200、两个空表单 400、首页/联系/产品/集合/隐私正常。北京时间 2026-12-24 开始日报。主域 robots.txt 命中 CDN 旧缓存，未显示源站新增规则，权限保护及响应头已生效，站点地图无 monitor，未向 Google 提交。
