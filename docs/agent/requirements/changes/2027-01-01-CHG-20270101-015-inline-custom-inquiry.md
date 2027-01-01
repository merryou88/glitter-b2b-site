---
change_id: CHG-20270101-015
date: 2027-01-01
status: implemented
requirements: [REQ-COMPANY-025, REQ-FORM-022]
modules: [company-pages, inquiry-forms]
---

# 定制页直接填写询盘
## 变更原因及来源
用户希望减少页底按钮打开弹窗的操作。
## 变更前后与验收条件
页底按钮改为常驻表单，首屏和案例入口预选方式后直接定位。保留通用弹窗和产品详情页原入口。姓名与邮箱必填，选填信息可展开。手机填写时避免悬浮按钮遮挡。
## 影响范围与兼容性
custom-fabric.astro、RFQQuoteModal、RfqQuoteForm、ProjectImages 和 Layout 的曝光记录。使用已有接口、校验和附件约束。
## 验证结果
npm run build。Chrome 桌面与手机模拟三种方式提交、附件和通用弹窗切换，检查产品页入口。请求本地拦截，未实际发信。
