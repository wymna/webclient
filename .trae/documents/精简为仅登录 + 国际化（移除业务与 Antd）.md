## 目标与范围

* 保留 `React 18`、`@reduxjs/toolkit`、`react-redux`、`i18next`、`react-i18next`、`axios`

* 移除所有现有业务模块与页面，仅保留一个“登录页”+ 国际化

* 完全不使用 Ant Design（组件与样式），以 `src/modules/User/page.tsx` 的风格作为设计参考

* 登录调用前端伪数据（可日后替换为 .NET 后端），涉及 redux 状态管理

## 代码清理

* 移除业务模块与路由：`Recruitment`、`InterviewTask`、`Offer`、`BackgroundCheck`、`OnboardingInfo`、等相关模块及其路由、菜单

* 移除 RTK Query services 与其中间件：`src/store/index.ts:19-53` 中所有 `*Api` 的 `reducer` 与 `middleware.但是只保留用户信息查询api的reducer` 与 `middleware.`

* 移除 Ant Design 使用：

  * 组件引用与包裹：`src/App.tsx` 的 `ConfigProvider`、`src/component/*` 中的 `Layout/Menu/Modal/Drawer/...`

  * 登录页文件：`src/modules/Authertercate/Login.tsx:2` 的 `antd` 组件全部替换为自定义样式

  * 清理 Antd 样式覆盖：`src/main.css:34-51`（`.ant-*` 相关）

## 依赖调整

* 保留：`react`、`react-dom`、`@reduxjs/toolkit`、`react-redux`、`i18next`、`react-i18next`、`axios`

* 移除：`antd`、`@ant-design/icons`、过往与业务相关的依赖（如大批 RTK Query service 所需）

* 视需要移除：`styled-components`、`redux-logger`（若只保留最小状态，可暂时去掉）

## 国际化保留与文案

* 保留初始化：`src/i18n.js:14-23`（`ns`、`defaultNS`、`fallbackLng` 等）

* 保留资源目录：`public/locales/en/common.json` 与 `public/locales/zh/common.json`

* 新增登录页文案键：例如 `login.title`、`login.username`、`login.password`、`login.signInButton`、`login.errorMessage` 等

* 登录页用 `useTranslation` 读取文案，可提供语言切换（按钮或下拉）

## Redux 精简

* 新建 `src/store/authSlice.ts`：

  * state：`status`（'idle'|'loading'|'error'|'authenticated'）、`user`、`token`、`error`

  * reducer：`loginStart`、`loginSuccess`、`loginFailure`、`logout`

* `src/store/index.ts` 精简为只注册 `authSlice`；去掉所有 `*Api.middleware` 与自定义中间件

* 提供选择器：`selectIsAuthenticated`、`selectUser`

* 持久化：`localStorage` 写入 `token/user`（登录成功时），`logout` 清理

## 假数据登录 API

* 新建 `src/services/auth.ts`：`fakeLogin({ username, password })` 返回 `Promise<{ token, user }>`

* 校验规则：用户名/密码非空即返回固定 `token` 与 `user`；或针对演示账号（如 `admin/admin123`）返回

* 登录流程：页面点击提交 → `dispatch(loginStart)` → 调用 `fakeLogin` → 根据结果 `dispatch(loginSuccess|loginFailure)` → 跳转

## 登录页面实现

* 路径：`src/modules/Auth/Login.tsx`

* 样式参考：`src/modules/User/page.tsx:94-281` 容器、卡片、表单结构；保留视觉风格（如 `bg-gradient-to-br`、`card`、`form-input`、`btn` 类名）

* 字段：`username` + `password`；错误提示区；提交按钮 loading 态；语言切换（顶部或右上角）

* 行为：提交触发 redux；成功后跳转到占位页（`/dashboard`）或首页；失败显示错误

* 无注册与初始化区域，仅保留登录

## 路由与占位页

* 路由精简为两个：`/login`（公开）与 `/dashboard`（登录后访问）

* 提供一个极简受保护路由组件（若使用 React Router）：已登录则渲染儿童节点，未登录则重定向到 `/login`

* 若项目不需要路由，可登录后仅显示“已登录”占位组件

## 验证与交付

* 启动后验证：

  * 国际化：语言切换后文案与占位文本切换

  * 登录：空值校验、登录成功写入 `localStorage` 并跳转；失败错误提示

  * 确认无 Antd 组件与样式残留

* 保留后端接入接口：后续将 `fakeLogin` 替换为 `.NET` 后端地址即可（axios 封装）

## 关键参考位置

* 登录参考样式：`src/modules/User/page.tsx:94-281`

* i18n 初始化：`src/i18n.js:14-23`

* 现存登录页（需移除 Antd）：`src/modules/Authertercate/Login.tsx:2`

* 现有 Store（需精简）：`src/store/index.ts:19-53`

* Antd 样式覆盖（需清理）：`src/main.css:34-51`

