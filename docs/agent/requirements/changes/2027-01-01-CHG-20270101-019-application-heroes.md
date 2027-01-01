# CHG-20270101-019-application-heroes 应用详情页首屏

- REQ-SHELL-036，active。取代原首段逐项重复采购词和规格的要求。
- src/pages/applications/[slug].astro 将长介绍、白色摘要框和标签调整为场景介绍、三列采购信息和双按钮，选料摘要置于导航后。保留四条现有路由，泳装草稿不发布。
- npm run build 通过。Chrome 在 1366、1024、901、768、390、320 px 下检查四页首屏按钮、主图和锚点，均通过。1366 和 390 px 实测询盘弹窗开关，未提交表单。
