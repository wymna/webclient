3.1 Hiring Manager 页面
页面跳转路径：
页面名称	功能描述	跳转目标页面	跳转条件
登陆成功Home页面
	展示所有Project的招聘节奏、进度。展示Active的Project list	创建Project页面	点击 ’+Project’ 按钮
		Position List页面	点击Project name的超链接
Position List页面
	展示当前Project下面的岗位招聘进度。展示Position List	创建Position页面	点击 ‘+Position’按钮
		Position的详细信息页面	点击Position name的超链接
		展开某个Position的候选人信息	点击Position name后面的小三角或者点击List的数据行
		某个候选人详细信息	点击Position list展开页面的候选人小卡片,弹出候选人信息
创建Position页面	填写position详细信息。创建新的Position	草稿箱页面	点击创建position页面的草稿箱icon
3.1.1 登录后的主页面
•	页面布局：
页面分为三部分：
o	上部分：Pipeline
o	下部分：Project List
o	右边部分：Todo List 和备忘录
•	Pipeline部分：
o	描述：在页面的上1/3部分展示各个状态下简历数或候选人数量的汇总，展示各阶段的进度。
o	字段：submissions | Initial Screen | Interview | Pending Offer | Hired | Archive
submissions	展示 recruiter推荐的所有简历数
Initial Screen	筛选通过的所有简历数 / 等待筛选的简历数
Interview 	所有面试进程中的人数（包含等待和进行中的）
Pending Offer/HC	Interview通过之后， hired步骤之前的所有数量, 以及需要展示HC，方便对进度做快速的了解
Hired/HC	成功入职的人数
Archived	前面每个步骤筛选掉的人数全部流入到Archive

•	Project List 部分：
o	描述：
•	在页面的下2/3部分，展示当前hiring manager名下所有的Project List。
•	默认情况下， Project List 展示Active状态的项目, 用户可以使用Filter来添加展示Closed状态的项目
o	字段：Project Name | Business Category | Client POC | PO info/Status | Total Pay Rate | Total Bill Rate | Total HC | Project Type

Project Name	文本框自己输入
Business Category	下拉菜单（具体的项目大类需要确认）
Client POC	文本框自己输入（具体的客户联系人）
PO Status	下拉菜单 [WithPO | Without PO]
Total Pay Rate 	Number
Total Bill Rate 	Number
Total HC 	总的招聘人数（目标）
Project Type	下拉菜单 [Onshore | Dual-shore | Offshore]

o	交互方式：
过滤器： 用户可以通过Project List左上角的Filter选项来选择显示不同状态的项目
Active：展示正在进行中的项目
Closed：展示已经关闭或者结束的项目
分页：如果项目数量较多，页面会分页显示项目，每页展示 10 个项目。
搜索：可以通过搜索框对项目名称进行搜索，也可以在每列的Title上进行简单搜索。 
•	右边部分：Todo List 和备忘录
Todo List: 计划的是做一个通知提醒。eg: 针对某个岗位，recruiter绑定简历了，收到提醒通知；或者有个候选人长时间在某个阶段等待，hiring manager也会收到通知等等。
（这部分需要确认一下，具体需要展示哪些信息）
备忘录：日历形式的备忘录，鼠标悬停到某天的时候，展示当天的备忘。 如果需要查看当天全部备忘，点击弹出较大的框显示所有的备忘信息。可以做编辑、删除或者添加新备忘的操作。
3.1.2 创建Project
•	创建Project 按钮
	位置：Project List的右上角
按钮文本：+Project
功能描述：用户点击此按钮后，弹出创建项目页面，可以通过该页面创建新项目。
•	创建项目页面（详细描述）
页面字段：Project Name | Business Category | Client POC | PO Status | Total Pay Rate | Total Bill Rate | Total HC | Project Type

Project Name	用户输入项目名称
Business Category	选择具体的项目大类 (下拉菜单)（需要确认）
Client POC	用户输入具体的客户联系人(Display)
PO Status	下拉菜单 [WithPO | Without PO]
Total Pay Rate 	根据Position的Expected pay rate*HC汇总的数据
Total Bill Rate 	根据Position的Hourly bill rate*HC汇总的数据
Total HC 	用户输入总的招聘人数（目标）
Project Type	选择项目类型（下拉菜单） [Onshore | Dual-shore | Offshore]

交互方式：
•	用户填写完毕后，可以点击 Save 保存项目，或者点击 Cancel 取消创建操作，关闭弹窗页面。
•	表单验证：所有字段均为必填项，若用户未填写完整，系统会提示用户填写所有必要字段。
3.1.3 Position List页面
•	页面布局
•	上面Pipeline部分为：当前Project所有候选人的汇总
•	下面为当前Project下的Position List
•	Pipeline部分：
•	描述：在页面的上1/3部分展示当前Project下所有候选人的汇总
•	字段：submissions | Initial Screen | Interview | Pending Offer | Hired | Archived

submissions	展示 recruiter推荐的所有简历数
Initial Screen	筛选通过的所有简历数 / 等待筛选的简历数
Interview 	所有面试进程中的人数（包含等待和进行中的）
Pending Offer/HC	Interview通过之后， hired步骤之前的所有数量, 以及需要展示HC，方便对进度做快速的了解
Hired/HC	成功入职的人数
Archived	前面每个步骤筛选掉的人数全部流入到Archive

•	Position List部分:
o	描述：
1. 在页面的下2/3部分，展示当前Project下所有的Position List.
2. 如果当前Project下面的Position隶属不同Hiring manager， 则先展示当前hiring manager 负责的Position, 再展示其他人的Position。 且当前manager 对别人的Position只有Read 权限。 
o	字段：Position Name | Job Title - Level | HC | Pending Offer | Hired | Submissions | Initial Screen | First Round | Second Round 

Job Title - Level	展示具体的职级
HC 	当前Position的Headcount
Pending Offer	Second Round通过之后， hired步骤之前的所有候选人数量
Hired 	当前Position成功入职的人数
Submissions 	展示 recruiter推荐给当前Position的所有简历数
Initial Screen	筛选通过的所有简历数
First Round	简历筛选通过， 推到第一轮等待分配面试官、等待面试、开始面试
Second Round 	第一轮面试通过/简历筛选通过，推到第二轮等待预约客户、和客户预约好等待面试、开始面试

o	交互：
1.	2种方式展开Position查看候选人详情：a. 点击Position name后面的下拉小三角  b. 点击表格中的候选人数量行。 展开后，展示此Position下面所有阶段的候选人卡片列表。
2.	收起详情卡片的操作： 再次点击Position name后面的下拉小三角  ， 即可收起候选人详细信息。
3.	展开后默认最大显示5张卡片，如果想要展示更多候选人卡片， 点击’More‘按钮，弹出新页面，position list展示内容不变， 但是展示此Position的更多候选人卡片。
4.	分页：如果项目数量较多，页面会分页显示项目，每页展示 10 个项目。
5.	搜索：可以通过搜索框对Position名称进行搜索。
o	Position展开候选人卡片区域：
1.	每个候选人信息以卡片形式展示，卡片包括: 左上角的复选框和三个字段：Candidate Name | GP1% | Notice Period 
2.	每个阶段的数字，展开时候当前列会显示与之对应数量的候选人卡片。
3.	点击卡片会弹出候选人的详情页。
o	候选人变更阶段的操作：（变更候选人阶段的操作仅限Hiring manager)
1.	卡片拖拽: 用户可以将某个候选人的卡片从当前阶段拖放到下一阶段； 或者使用卡片左上角的复选框，选中多个候选人卡片， 批量将候选人拖放到下一阶段。
2.	按钮操作: 选中一个或者多个候选人， 使用Position List 左上角的按钮（1st Round | 2nd Round | Email to | Change Stage | Archive），确认将候选人变更到另一个阶段。
