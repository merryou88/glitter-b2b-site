# CHG-monitor-private-access

用户要求客户不能打开监控界面，不提交 Google。此前仅 API 数据受密钥保护，HTML 公开。

新增 Pages Functions 服务器端 Basic 管理员验证。用户名 admin；独立 Pages Secret 复用用户现有监控密钥，不在代码/文档中保存值。配置缺失或错误均 fail-closed。路径覆盖监控子路径和编码/大小写别名；原始 API 采集和网站公开内容保持透传。

加 no-store、X-Robots-Tag noindex,nofollow,noarchive；robots 禁止 monitor/API 抓取，sitemap 继续排除 monitor，不提交 Google。当前 Cloudflare Access API 返回无权限，所以实施密码验证，不声称邮箱认证。

本地单元测试覆盖未登录、错误密码、未配置 Secret、编码路径、正常授权、HEAD、公开页面透传与响应头。构建通过 125 页、121 个 sitemap 地址校验。上线验收结果另附。

上线验证：主域名、www、pages.dev 和新部署别名未登录均 401，正确 admin 密码返回 200；公开首页/产品/专题仍 200。三个旧公开监控部署副本已撤下，部署元数据和 HTML 本地备份。robots 文件在 Pages origin 已更新，自有域名 Cloudflare 缓存尚有旧版本且当前凭据无清缓存权限；访问保护和页面 noindex 响应头已生效，不依赖 robots 缓存。

主域名额外 Worker 路由复用同一验证函数与现有监控密钥，避免 Pages 后续发布漏传函数时主域名裸露。该路由只覆盖 monitor，不改动客户页面。
