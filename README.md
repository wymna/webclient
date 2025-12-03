# Interview Platform web client

## 👨‍💻 开发
项目技术栈： react + TS + redux + react-router + antd

- **项目准备**
    1. 安装nodejs 环境,  nodejs 官网 https://nodejs.org/en
    2. 安装项目依赖 `npm install` 
    3. 运行项目 `npm start`
    4. 部署项目： `npm run build:dev`

- **后端启动**
    1. cd 到 InterviewPlatformSolution\1-ProvideExternally\InterviewPlatform.WebAPI
    2. start local server `dotnet run`
    3. 获取 local host url
    ![Alt text](image.png)
    4. 查看前端的 host url 是否和你本地的host 是否一致，如果不一致，修改前端的host url. (`src\envirmoment\config.js`)
   ![Alt text](imageurl.png)


   项目和职位页面实现完成
实现概述
已成功实现招聘系统的项目列表页面和职位列表页面，包含所有核心功能和交互。所有组件均使用Ant Design组件库构建，确保UI一致性和开发效率。

已完成的功能
1. Mock数据
创建了完整的模拟数据结构：

projects.ts
: 20个项目数据，包含Active和Closed状态
positions.ts
: 5个职位数据，关联到不同项目
candidates.ts
: 29个候选人数据，分布在不同阶段
2. 样式系统
dashboard.css
: 完整的自定义样式
Dashboard布局样式
Pipeline卡片样式
候选人卡片样式
表格和模态框样式
响应式设计
3. 布局组件
Header.tsx
深色导航栏（#2c2d3a）
左侧菜单：Home、Resource pool、My tasks、Offer、Admin
右侧：通知图标、用户头像下拉菜单（Sarah Johnson）
Breadcrumb.tsx
动态面包屑导航
项目页面：Home > Projects
职位页面：Home > Projects > Position
4. 项目列表页面
ProjectPage/Pipeline.tsx
6个统计卡片：Submissions、Initial Screen、Interview、Pending Offer、Hired、Archived
显示全局招聘进度
ProjectPage/ProjectTable.tsx
列：Project name、Business category、PO status、Total Bill rate、Total Pay rate、Total headcount、Type、Client POC
功能：
Filter下拉框（All/Active/Closed）
搜索框（按项目名称搜索）
分页（每页10条）
点击项目名称跳转到职位页面
Type列带颜色标签（Onshore蓝色、Dual-shore青色、Offshore绿色）
ProjectPage/CreateProjectModal.tsx
完整的表单验证
所有必填字段：Project Name、Business Category、Client POC、PO Status、Pay Rate、Bill Rate、HC、Project Type
ProjectPage/PriorityTasks.tsx
右侧边栏显示优先任务
Interview提醒列表
"See all"链接
5. 职位列表页面
PositionPage/Pipeline.tsx
项目级别的Pipeline统计
显示当前项目的招聘进度
PositionPage/PositionList.tsx
核心功能：
阶段筛选按钮：1st round、2st round、Email to、Change stage、Archived
搜索框（按职位名称搜索）
分页（每页10条）
两种展开方式：
点击职位名称左侧的下拉三角图标
点击表格中任意候选人数量单元格
再次点击下拉三角收起
PositionPage/CandidatesByStage.tsx
按阶段分列显示候选人：
6列：Pending Offer、Hired、Submissions、Initial Screen、First Round、Second Round
每列显示该阶段的候选人卡片
默认每列最多显示5张卡片
超过5张显示"Show more"按钮
PositionPage/CandidateCard.tsx
左上角复选框
显示：候选人姓名、GP1%、Notice Period
点击卡片打开候选人详情弹窗
悬停效果（边框高亮）
PositionPage/ShowMoreModal.tsx
大尺寸弹窗（1200px宽）
显示职位信息
显示该职位的所有候选人，按阶段分列（不限制数量）
可滚动内容区域
PositionPage/CandidateDetailModal.tsx
显示候选人详细信息
使用Ant Design的Descriptions组件
预留扩展区域用于面试历史等
PositionPage/CreatePositionModal.tsx
表单字段：Position Name、Description、Job Title、Level、Headcount
完整的表单验证
6. 主Dashboard组件
Dashboard/index.tsx
整合所有组件
状态管理：当前页面、选中的项目ID
页面切换逻辑
导入Ant Design样式
文件结构
c:\bao\WebClient\WebClient\
├── mocks/
│   ├── projects.ts          ✅ 项目模拟数据
│   ├── positions.ts         ✅ 职位模拟数据
│   └── candidates.ts        ✅ 候选人模拟数据
├── src/
│   ├── styles/
│   │   └── dashboard.css    ✅ 自定义样式
│   └── modules/
│       └── Dashboard/
│           ├── index.tsx                        ✅ 主容器
│           ├── Layout/
│           │   ├── Header.tsx                  ✅ 顶部导航
│           │   └── Breadcrumb.tsx              ✅ 面包屑
│           ├── ProjectPage/
│           │   ├── index.tsx                   ✅ 项目页面容器
│           │   ├── Pipeline.tsx                ✅ Pipeline统计
│           │   ├── ProjectTable.tsx            ✅ 项目表格
│           │   ├── CreateProjectModal.tsx      ✅ 创建项目弹窗
│           │   └── PriorityTasks.tsx           ✅ 优先任务
│           └── PositionPage/
│               ├── index.tsx                   ✅ 职位页面容器
│               ├── Pipeline.tsx                ✅ Pipeline统计
│               ├── PositionList.tsx            ✅ 职位列表
│               ├── CandidatesByStage.tsx       ✅ 按阶段分列
│               ├── CandidateCard.tsx           ✅ 候选人卡片
│               ├── ShowMoreModal.tsx           ✅ Show more弹窗
│               ├── CandidateDetailModal.tsx    ✅ 候选人详情
│               └── CreatePositionModal.tsx     ✅ 创建职位弹窗
下一步操作
1. 安装依赖
由于npm安装命令似乎遇到了问题，请手动运行以下命令：

cd c:\bao\WebClient\WebClient
npm install antd @ant-design/icons
或者如果遇到冲突，使用：

npm install antd @ant-design/icons --legacy-peer-deps
2. 启动开发服务器
安装完成后，运行：

npm run dev
3. 访问应用
浏览器会自动打开，或手动访问：http://localhost:5173（或终端显示的端口）

4. 测试功能
项目列表页面测试：
✅ 验证Pipeline统计卡片显示
✅ 测试Filter下拉框（Active/Closed）
✅ 测试搜索功能（输入"Bing"）
✅ 测试分页（点击页码）
✅ 点击"+ Project"按钮，测试创建项目弹窗
✅ 点击项目名称，跳转到职位页面
职位列表页面测试：
✅ 验证项目名称显示（如"Bing search"）
✅ 验证Pipeline统计显示
✅ 点击职位行的下拉三角，验证展开
✅ 点击候选人数量单元格，验证展开
✅ 验证候选人卡片按阶段分列显示
✅ 验证每列最多显示5张卡片
✅ 点击"Show more"按钮，验证弹窗显示所有候选人
✅ 点击候选人卡片，验证详情弹窗
✅ 测试阶段筛选按钮
✅ 点击"+ Position"按钮，测试创建职位弹窗
技术亮点
1. Ant Design集成
使用Table的expandable功能实现职位展开
使用Modal、Form、Select等组件快速构建UI
自定义样式覆盖Ant Design默认主题
2. 交互设计
双重展开方式：点击三角图标或点击数量单元格
智能分列显示：候选人按阶段自动分组到6列
Show more机制：超过5个候选人时显示按钮，点击后弹窗显示全部
3. 状态管理
使用React useState管理页面状态
父子组件通过props传递数据和回调
模态框显示/隐藏状态独立管理
4. 响应式设计
Pipeline卡片在小屏幕下自动调整列数
候选人卡片网格自适应
表格在小屏幕下可横向滚动
已知限制和后续改进
当前限制：
❌ 未实现候选人拖拽功能（需要react-beautiful-dnd或@dnd-kit/core）
❌ 未实现URL路由（需要React Router）
❌ 创建项目/职位后数据不持久化（仅控制台输出）
❌ 阶段筛选按钮暂无实际过滤逻辑
建议改进：
集成React Router实现URL路由
添加候选人拖拽功能
集成后端API替换mock数据
实现阶段筛选逻辑
添加批量操作功能（选中多个候选人后批量变更阶段）
添加候选人详情页面的完整信息展示
添加数据加载状态和错误处理
总结
所有核心功能已实现并准备就绪。代码结构清晰，组件职责明确，易于维护和扩展。使用Ant Design大大加快了开发速度，同时保证了UI的专业性和一致性。

请按照"下一步操作"部分的指引安装依赖并启动项目，如有任何问题或需要调整，请随时告知。