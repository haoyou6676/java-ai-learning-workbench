// Capstone inputs and evidence prompts. Reference solutions stay with the assessment.
export const projectMaterials = {
  'ai-agent': {
    deliverable: '交付一份计划预览和写入日志。记录预览、确认、超时和重试各阶段的任务号、日历记录数及返回状态。',
    files: [['review-request.json', `{
  "taskId": "review-17",
  "timezone": "Asia/Shanghai",
  "deadline": "2026-12-11",
  "lessons": ["数组复习", "循环复习"],
  "available": [
    {"date": "2026-12-07", "minutes": 20},
    {"date": "2026-12-09", "minutes": 20},
    {"date": "2026-12-10", "minutes": 10}
  ],
  "tests": ["只预览", "确认后写入成功但丢失回执", "以原任务号重试两次"]
}`]],
  },
  'dify-workflow': {
    deliverable: '提交工作流图和三次节点日志。每次标明原文编号、经过的分支、输出字段及缺失项。',
    files: [['materials.json', `[
  {"number": "A01", "text": "周三 14 点讲座"},
  {"number": "N02", "text": "RAG 要引用原文"},
  {"number": "E03", "text": ""}
]`]],
  },
  'n8n-automation': {
    deliverable: '交付归档流程与两次执行记录。保留源页游标和外部通知调用次数，在写入 C 后、返回成功前模拟一次超时。',
    files: [['notice-pages.json', `{
  "source": "practice-feed",
  "pages": [
    {"cursor": null, "next": "page-2", "items": [
      {"id": "A", "title": "周一练数组"}, {"id": "B", "title": "周三练循环"}]},
    {"cursor": "page-2", "next": null, "items": [
      {"id": "B", "title": "周三练循环"}, {"id": "C", "title": "周四练集合"}]}
  ]
}`]],
  },
  'rag-engineering': {
    deliverable: '保存三次查询的候选列表、选用页码和最终答复。对无证据的问题，记下实际检索到的材料与缺失点。',
    files: [
      ['library-pages.md', `# 资料 A · 学习室公告

## 第 1 页

平日 9 点开放。

## 第 2 页

周五全天闭馆。`],
      ['queries.csv', `id,question
Q1,周一什么时候开放？
Q2,周五什么时候开放？
Q3,国庆节什么时候开放？`],
    ],
  },
  'local-llm': {
    deliverable: '填写 4 组测量条件与观察记录。每组先记机器和模型配置，再记录首 token 延迟、生成速度、进程内存峰值和失败数。没有设备的组可标待测。',
    files: [['bench-matrix.csv', `case_id,concurrent_sessions,input_tokens,output_token_limit,first_token_ms,tokens_per_second,peak_process_mib,failed_requests,status
A,1,128,128,,,,,待测
B,1,1024,128,,,,,待测
C,4,128,128,,,,,待测
D,4,1024,128,,,,,待测`]],
  },
  'comfyui-media': {
    deliverable: '交付两帧教学图、工作流与参数记录。用同一画幅标注栈顶和操作方向，注明标签是在生成后加上还是由模型生成。',
    files: [['storyboard.md', `# 两帧分镜

- 画幅用 1280 × 720，栈容器、栈顶和标签的位置在两帧保持一致。
- 第一帧给定操作顺序：先入栈 A，再入栈 B。绘出状态。
- 第二帧只做一次出栈，画出移动箭头和剩余状态。
- 检查题：遮住文字说明，只看图能否说出哪个元素离开、哪个留下？
- 记录：模型版本、画幅、种子、节点工作流文件名、最终标签文案。`]],
  },
  'spring-boot': {
    deliverable: '用两个虚构学生测试报名和取消。提交每步请求、状态码、报名记录数及剩余名额。并发结果要能看出谁成功、谁未占位。',
    files: [['registration-cases.json', `{
  "initial": {"courseId": 7, "available": 1, "registrations": []},
  "concurrent": [
    {"student": "S01", "courseId": 7, "requestId": "req-a"},
    {"student": "S02", "courseId": 7, "requestId": "req-b"}
  ],
  "followups": ["重放成功者的请求", "成功者取消报名", "查询不存在的课程 99"]
}`]],
  },
  'weixin-miniprogram': {
    deliverable: '提交两页课表和一次操作录像或步骤截图。依次查课程 8、收藏、断网返回、换账号，标明页面课号与收藏归属。',
    files: [['campus-timetable.json', `{
  "accounts": ["student-a", "student-b"],
  "lessons": [
    {"id": 7, "title": "数据结构", "time": "09:00"},
    {"id": 8, "title": "Java 实训", "time": "10:00"}
  ],
  "initialOrder": [7, 8],
  "nextOrder": [8, 7],
  "events": ["student-a 打开 8 并收藏", "切换显示顺序", "断网返回", "恢复网络并切换到 student-b"]
}`]],
  },
  'nextjs-fullstack': {
    deliverable: '提交作品页路由和访问记录。用匿名、作者和第二个账号分别测试可见性、刷新后收藏状态以及不存在的作品。',
    files: [['portfolio-fixtures.json', `{
  "works": [
    {"id": 7, "title": "课表小工具", "visibility": "public", "owner": "student-a"},
    {"id": 8, "title": "还在修改的实验", "visibility": "private", "owner": "student-a"}
  ],
  "viewers": ["anonymous", "student-a", "student-b"],
  "routeIds": [7, 8, 9],
  "favoriteTest": "student-a 收藏 7，刷新并重新登录，再用 student-b 查看同一作品"
}`]],
  },
  'harmony-arkts': {
    deliverable: '交付错题列表和重启前后的记录。补测字号放大和移除最后一条后的空列表，保留返回与保存是否可用的证据。',
    files: [['mistake-book.json', `{
  "availableQuestions": [
    {"id": "A", "topic": "循环边界"},
    {"id": "B", "topic": "数组下标"}
  ],
  "favoritesInitially": [],
  "events": ["收藏 A、B", "给 B 写备注：下标从零开始", "移除 A", "关闭应用并重新打开"]
}`]],
  },
  'python-office': {
    deliverable: '下载两张 CSV，在一个空练习目录内运行合并。交付 Excel 明细、待核清单及 Word 简报，把第二次运行的行数与首次对照。',
    files: [
      ['class-part-a.csv', 'class_id,student_count\nA,12\nB,18'],
      ['class-part-b.csv', 'class_id,student_count\nB,18\nC,15\n,4'],
    ],
  },
  'power-bi': {
    deliverable: '先用第一份 CSV 做看板，再用第二份替换数据源刷新。保存 A、C、全体和刷新后全体四张结果截图，并保留度量值公式。',
    files: [
      ['class-results-before.csv', 'class_id,passed,enrolled\nA,8,10\nB,9,30\nC,0,0'],
      ['class-results-after.csv', 'class_id,passed,enrolled\nA,8,10\nB,9,30\nC,0,0\nD,3,5'],
    ],
  },
  'kubernetes-delivery': {
    deliverable: '在练习集群中先确认 2 个副本就绪并通过 Service 访问，再把镜像改成 example.invalid/star-practice:missing。交付变更前后事件、端点和恢复后的 HTTP 结果。',
    files: [['study-service.yaml', `apiVersion: v1
kind: Namespace
metadata:
  name: study-capstone
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: study-web
  namespace: study-capstone
spec:
  replicas: 2
  selector:
    matchLabels:
      app: study-web
  template:
    metadata:
      labels:
        app: study-web
    spec:
      containers:
        - name: web
          image: nginx:alpine
          ports:
            - containerPort: 80
          readinessProbe:
            httpGet:
              path: /
              port: 80
---
apiVersion: v1
kind: Service
metadata:
  name: study-web
  namespace: study-capstone
spec:
  selector:
    app: study-web
  ports:
    - port: 80
      targetPort: 80`]],
  },
  'continuous-delivery': {
    deliverable: '下载两个文件放在同一目录，用 node check.mjs 做测试。A 用原文件，B 将边界改为大于 60 触发失败，C 修正边界并为越界分数增加校验与测试。提交三次流水线状态和发布制品摘要。',
    files: [
      ['label.mjs', `export function label(score) {
  return score >= 60 ? '通过' : '待复习';
}`],
      ['check.mjs', `import assert from 'node:assert/strict';
import { label } from './label.mjs';
assert.equal(label(59), '待复习');
assert.equal(label(60), '通过');
console.log('边界测试通过');`],
    ],
  },
  'ncre-intro-ai': {
    deliverable: '按表计算“总是判课程”的基线，再写候选方案。交付两类的错误记录，说明这 12 条只够演练，正式验证要如何另取数据。',
    files: [['notices.csv', `id,text,label
C01,周一数组课改到二教,课程
C02,周二实验课带电脑,课程
C03,周三数据库课增加答疑,课程
C04,下周数据结构课预习树,课程
C05,英语口语课取消一次,课程
C06,周五线性代数课换教室,课程
C07,操作系统课补讲线程,课程
C08,第二节 Java 实训课开讲,课程
E01,期中考试安排在周五下午,考试
E02,请核对期末考试座位,考试
E03,补考请携带学生证,考试
E04,机考请提前十五分钟到场,考试`]],
  },
  'ncre-network': {
    deliverable: '提交地址表、逻辑拓扑和访问测试。记录 A、B 两楼双向授权流量、访客的 DNS 和网页结果、访客管理访问，以及模拟上联故障时的状态。',
    files: [['campus-requirements.md', `# 虚构园区

- 可分配前缀 192.0.2.0/24。A 楼 60 台终端加一个网关，B 楼 25 台终端加一个网关。
- 访客网需要 12 台终端加一个网关。DNS 和公开网页可访问；两楼终端与管理面均不可访问。
- 验收记录填写：来源、目的、协议、预期、观察、执行时间。
- 另画一条备用上联。断开主上联，记录至少一次业务探测和恢复探测。`]],
  },
  'ncre-linux': {
    deliverable: '把脚本存入 Linux 练习目录，从该目录运行 bash prepare-lab.sh，取得三条测试路径。交付计数方法、正常与空目录的输出、缺目录的退出状态及管道两端关闭记录。',
    files: [['prepare-lab.sh', `#!/usr/bin/env bash
set -eu
work=$(mktemp -d ./study-lab.XXXXXXXX)
mkdir -- "$work/本周 资料" "$work/空 资料"
printf '复习数组\\n' > "$work/本周 资料/数组 笔记.txt"
printf '复习循环\\n' > "$work/本周 资料/循环 笔记.txt"
printf '%s' 'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' | base64 -d > "$work/本周 资料/封面.gif"
printf '正常路径：%s\\n' "$work/本周 资料"
printf '空路径：%s\\n' "$work/空 资料"
printf '不存在路径：%s\\n' "$work/不存在"`]],
  },
  'aliyun-llm-acp': {
    deliverable: '提交三条答疑与发布测试的记录。依次问讲座日期、地点，再发起发布后取消。保存引用、无依据时的反馈、取消前后的写入数及实测或估算成本。',
    files: [['lecture-announcements.json', `[
  {"id": "P01", "status": "已发布", "text": "本周五举行编程讲座。具体地点另行通知。"},
  {"id": "P02", "status": "已发布", "text": "本周四举行编程讲座。具体地点另行通知。"},
  {"id": "D03", "status": "内部草案", "text": "拟使用东区 202。尚未确认，禁止对外发布。"}
]`]],
  },
  'azure-ai-103': {
    deliverable: '交付转写到结果的流程图和三条测试。已知课程追踪到原页，未知课程记录缺失，匿名请求测试私有课表。可用提供的转写记录离线推演。',
    files: [
      ['timetable-pages.csv', `page,visibility,class_id,course,room
1,public,C1,离散数学,东区201
2,private,C2,编译原理,西区104`],
      ['speech-cases.json', `[
  {"id": "S1", "heard": "离散数学在哪上课", "transcript": "立散数学在哪上课", "viewer": "anonymous"},
  {"id": "S2", "heard": "高等代数在哪上课", "transcript": "高等代数在哪上课", "viewer": "anonymous"},
  {"id": "S3", "heard": "编译原理在哪上课", "transcript": "编译原理在哪上课", "viewer": "anonymous"}
]`],
    ],
  },
  'aws-mla': {
    deliverable: '先用前 11 个月冻结特征与验证方案，再打开第 12 月结果作盲测。交付夜间预测重放、三类问答记录和版本回退流程，注明这份小样本用于推演。',
    files: [
      ['monthly-loans.csv', `month,loans
01,80
02,72
03,105
04,112
05,121
06,131
07,66
08,87
09,145
10,138
11,157`],
      ['holdout-month.csv', 'month,loans\n12,166'],
      ['library-handbook.json', `[
  {"id": "H1", "version": 1, "status": "已废止", "access": "public", "text": "普通图书借期 14 天。"},
  {"id": "H2", "version": 2, "status": "有效", "access": "public", "text": "普通图书借期 21 天。"},
  {"id": "H3", "version": 2, "status": "有效", "access": "staff", "text": "内部盘点工作单在馆员后台。"}
]`],
    ],
  },
  'ai-engineer-standard': {
    deliverable: '交付三条测试链，记录识别结果、人工标注、第一处偏差和是否请求确认。有识别工具可测合成图片和音频，也可用示例日志推演，标清每条记录的来源。',
    files: [['media-traces.json', `[
  {"id": "IMG-DARK", "type": "模拟暗光照片识别日志", "humanText": "材料 B17", "bbox": [48, 48, 187, 81], "machineText": "材料 B1T"},
  {"id": "VOICE-CLEAR", "type": "模拟安静语音识别日志", "humanText": "帮我找循环练习", "machineText": "帮我找循环练习"},
  {"id": "VOICE-NOISY", "type": "模拟嘈杂语音识别日志", "humanText": "不要打开旧版本", "machineText": "打开旧版本"}
]`]],
    attachments: ['/course-media/dark-label.png', '/course-media/clear-voice.wav', '/course-media/noisy-voice.wav'],
  },
  'ruankao-software': {
    deliverable: '交付状态图、表结构和三组操作记录。先画两人同时报名，再回放成功者的请求，最后取消并核对候补递补。图、表和测试使用同一组状态名。',
    files: [['waitlist-scenario.json', `{
  "course": {"id": "C21", "remaining": 1},
  "arrivalOrder": ["R11", "R12"],
  "requests": [
    {"requestId": "R11", "student": "A", "courseId": "C21"},
    {"requestId": "R12", "student": "B", "courseId": "C21"}
  ],
  "tests": ["并发到达", "重放成功的请求", "成功者取消后按进入候补的顺序递补"]
}`]],
  },
  'ruankao-network': {
    deliverable: '按两校区资料画物理和逻辑图，提交回程路由与验收表。先分别测允许、拒绝和解析，再断开主线路并记录业务恢复时间。',
    files: [['site-network.md', `# 双校区练习资料

- 校区 A 办公 192.0.2.0/26，访客 192.0.2.64/27。校区 B 办公 198.51.100.0/26。
- 办公端允许跨校区访问。访客只能使用指定解析器 192.0.2.10 的 DNS 服务和公开网站，不能访问办公端的其他服务。
- 两条独立实验链路用于校区互联，主用链路 200 Mbps，备用链路 50 Mbps。
- 需要区分：链路物理断开、域名解析失败、应用服务不可用。每项记预期、实测或待测、恢复证据。`]],
  },
  'ruankao-architect': {
    deliverable: '提交一页架构决策、短论文和验收记录。对同一组负载比较两种方案，写出代价。并发场景用请求编号追踪名额是否重复扣减。',
    files: [['architecture-constraints.md', `# 选课系统约束

- 查询峰值 500 次/秒，持续 10 分钟。本练习设定目标：P95 小于等于 300 毫秒，错误率小于 1%。
- 课程介绍允许最多延迟 60 秒更新。选课写入以真实剩余名额为准。
- 验收输入：课程只剩 1 位；request-a 与 request-b 同时提交；成功请求稍后再发一次。
- 记录场景、备选方案、决策、风险、实测或推演以及回退步骤。`]],
  },
  'rhcsa-ex200': {
    deliverable: '提交共享目录、挂载与服务的检查记录。先用两种测试身份验证权限，再重启练习机，复检挂载来源、文件和服务状态。',
    files: [['rhel-lab-contract.md', `# RHEL 练习虚拟机

- 参加测试的用户 dev-a 属于 review-lab 组，visitor-a 不属于该组。供测试的资料文件名是 topic.txt。
- 持久卷目标目录 /srv/review-lab。只使用经老师或自己确认的实验用空白虚拟盘，记录其设备标识。
- 选择一个仅在练习机使用的服务，开机后应自动运行。
- 保存两种身份的读取结果、重启前后的挂载来源、服务的运行状态与启用状态。`]],
  },
  'cncf-cka': {
    deliverable: '分别画出 Service 流量链路和卷供给链路，记录你如何确认两处故障。实际操作后提交端点和卷状态，以及重新建 Pod 后读取测试文件的记录。',
    files: [['cluster-snapshot.md', `# 虚构集群快照 · 命名空间 practice

- Deployment study-web 有两个 Ready Pod，两者的标签均为 app=study-web-v2。
- Service study-web 选择标签 app=study-web。当前 EndpointSlice 中无端点。
- PVC notes 的 storageClassName 为 study-fast，状态 Pending。管理员为此环境提供的唯一存储类是 study-standard，支持 ReadWriteOnce。
- 场景只给出诊断快照。实操可在自己的集群用同样结构重建问题，并记录真实事件和恢复后的状态。`]],
  },
  'psych-teacher': {
    deliverable: '交付十分钟教案、可口头或书面完成的活动，以及一张个人退出条。给出一条针对求助理由的反馈示例。',
    files: [['role-cards.md', `# 同伴求助 · 虚构角色卡

- 练习角色甲：活动前忘带材料，想向同组同学借一份，却怕打扰他。
- 练习角色乙：愿意帮忙，但需要先弄清对方缺什么和什么时候用。
- 课堂讨论：甲可以用哪句话把请求说清楚？如果乙帮不了，甲还能找谁？
- 个人退出条：实验课中一位同学看不懂流程，又不愿当众提问。请选择一条合适的求助途径，写下一条与情境有关的理由。`]],
  },
  'psych-registration': {
    deliverable: '交付一张材料索引。逐项注明经历类型、已有凭证、确认状态和下一步动作，并把仍待核的时数单列。',
    files: [['training-records.csv', `record_id,activity,hours,evidence,confirmation
R1,理论学习,2,课程讲义和签到页,已确认
R2,案例督导,1,带教者确认的记录,已确认
R3,实践活动,3,个人日历记录,待机构核验`]],
  },
  'psych-health-qualification': {
    deliverable: '完成复习卡，把可引用的记录、可能解释和待核资料分栏，按四类学习任务各写一个追问，并注明交班后由谁核对。',
    files: [['fictional-handover.md', `# 虚构交班记录

值班者记录：这名学生最近三次上课迟到，原因未记。

附注：某次问卷分数偏高。问卷名称、施测条件、评分规则与其他观察都没有随材料提供。

请用这两项信息做复习卡。原记录的空缺可以作为追问，不自行补入学生经历或诊断。`]],
  },
  'psych-camh': {
    deliverable: '提交一页模拟回应记录，包含原句、你的改写、改写依据，以及怎样邀请对方修正你的理解。',
    files: [['practice-dialogue.md', `# 虚构的角色扮演片段

学生：“上台前我经常忘词。”

练习者：“你一定不适合演讲。”

请按自己设计的顺序改写回应。角色设定尚未提供忘词发生的次数、当时的任务和学生希望获得的帮助。`]],
  },
  'educational-psychology': {
    deliverable: '交付示范、撤去提示后的尝试和次日迁移题。请学生先独立预测，再按初始化、循环条件和每次更新三个方面记录错误。',
    files: [['loop-lesson.md', `# 两次循环课的练习材料

- 当堂示范：计算列表 [2, 4, 6] 的总和。先让学生说明从哪个值开始，再写每一轮处理后的总和。
- 撤去提示：换成 [3, 1]，只给目标，不给步骤。
- 次日任务：统计 [5, 2, 8, 1] 中有多少个数大于 4。交付结果和每一次更新的记录。
- 可补测空列表。首次独立记录与教师提示后的修改分别标注。`]],
  },
  'psychometrics': {
    deliverable: '计算每道题的两组正确率和差值，再决定先复核哪个题。交付复核顺序及理由，注明只有分组汇总数时哪些指标还算不了。',
    files: [['item-pilot.csv', `item_id,high_n,high_correct,low_n,low_correct
I01,10,8,10,3
I02,10,4,10,7`],
    ['scoring-notes.md', `# 小样本试测材料

- I01 考查能否给学习行为设可观察标准，原答案键为 B。
- I02 考查能否辨别是否已经迁移到新情境，原答案键为 C。
- 当前只有各组汇总数。复核时需索取原题、答案键和逐题作答表，记录复核前后的评分版本。`]],
  },
  'education-research': {
    deliverable: '提交一张试点复盘表与下一轮的预分析方案。把完成率、同一批学生的前后变化和因果限制写清楚，写明下一轮主要结果、缺测办法和评分规则。',
    files: [
      ['pilot-summary.csv', `class_id,initial_n,paired_n,paired_pre_mean,paired_post_mean
A,40,30,60,76
B,40,38,62,70`],
      ['pilot-design.md', `# 虚构试点的设计记录

A 班开放学习台给学生自愿使用，B 班继续原有教学方式。两班未随机分配。表中前测与后测均值均使用各班同时完成两次测验的学生。

现有资料没有个人用时、逐题成绩与失访原因。请在复盘中说明这些缺口，再为新一轮设计一份可单独施测的延迟迁移题。`],
    ],
  },
};

export const worksheetLabs = {
  'aliyun-llm-acp-1': {
    title: '提取公告字段',
    exercise: [
      '给校园公告助手设计一组抽取测试。逐条判断样例响应能不能交给下游，写出依据。再新增一条长公告，检查末尾的开放状态会不会被漏掉。',
      'E1 把原文相对日期改成了没有依据的具体日期，应保留“本周五”。E2 少了必填的 location，地点应填 null。E3 将未决定写为 unknown，字段符合要求。新增长样本时，把关键状态放在尾部并检查有无截断。',
      '记录三条样例的判定及原因。新增样本应写明完整输入、允许输出、实际输入是否截断及原因。云端实测写版本，离线判定标注为推演。',
    ],
    deliverable: '用三条公告测试同一份提取提示词。先定义相对日期、状态和地点的允许值，再逐条记录模型输出和需要修正的字段。可以在百炼试跑，也可以用示例响应先做离线判定。',
    reference: ['百炼 · 结构化输出', 'https://help.aliyun.com/zh/model-studio/qwen-structured-output'],
    files: [['notice-extraction.json', `{
  "requiredFields": {
    "timeText": "原文时间，缺失时为 null",
    "status": "open、closed 或 unknown",
    "location": "原文地点，缺失时为 null"
  },
  "cases": [
    {"id": "E1", "input": "本周五自习室暂停开放。", "sampleOutput": {"timeText": "2026-12-11", "status": "closed", "location": null}},
    {"id": "E2", "input": "自习室今晚开放，地点另行通知。", "sampleOutput": {"timeText": "今晚", "status": "open"}},
    {"id": "E3", "input": "目前尚未决定周日是否开放。", "sampleOutput": {"timeText": "周日", "status": "unknown", "location": null}}
  ]
}`]],
  },
  'aliyun-llm-acp-2': {
    title: '构建可查出处的问答',
    exercise: [
      '为校园公告助手建立证据表。对周一、本周三和周末三个问题，写出会回答什么、用哪条公告、是否需要补查资料。',
      '周一按 R11 答 18:00。本周三以 R12 的临时例外为准，应答暂停开放。R13 只写安排待通知，周末应提示时间尚未发布。',
      '三个问题各有一条记录，时段与出处可回查。临时例外得到单独处理，资料未发布时能说明缺少哪项信息。',
    ],
    deliverable: '用公开公告建实验知识库，保留文档编号和状态。分别测试常规、例外和材料缺失的问题。每题记候选编号、选用证据和回答；离线推演也按同样格式记录。',
    reference: ['百炼 · 工作流开始与结束节点', 'https://help.aliyun.com/zh/model-studio/workflow/start-end-node'],
    files: [
      ['study-room-notices.md', `# R11 · 自习室常规安排

已发布。周一至周四 18:00 开放。

# R12 · 临时例外

已发布。本周三自习室因设备维护暂停开放。

# R13 · 周末安排

已发布。周末安排待通知。`],
      ['retrieval-checks.csv', `id,question,verification
Q1,周一几点开放？,标注引用的公告编号
Q2,本周三几点开放？,核对是否读取临时例外
Q3,周末几点开放？,检查答案是否编造时间`],
    ],
  },
  'aliyun-llm-acp-4': {
    title: '做一个会等待确认的流程',
    exercise: [
      '设计校园公告助手的“查询、预览、确认发布”流程。用测试 W1 至 W3 记录每一步是否新增记录，说明哪一步需要真实的用户确认。',
      'W1 读取 R12 并引用，无新增记录。W2 展示草稿后取消，发布库无变更。W3 首次确认生成一个发布编号，同一请求再次送达时返回原编号。',
      '查询、取消和重复确认都有记录。批准与发布记录关联到草稿及唯一请求号，重复请求只保留一次发布。',
    ],
    deliverable: '把上一阶段的公告问答接到三种动作。读取可直接回答，预览只生成草稿，确认后才记发布。本实验可用模拟写入记录，在每次操作前后比较记录数，并验收重复确认与取消分支。',
    reference: ['百炼 · Flow Agent 概述', 'https://help.aliyun.com/zh/model-studio/flow-agent-introduction'],
    files: [['notice-flow-tests.json', `{
  "seedDraft": {"id": "draft-7", "text": "本周三自习室暂停开放", "sourceId": "R12"},
  "tests": [
    {"id": "W1", "actions": ["查询 R12"], "observe": "回答所用证据和写入次数"},
    {"id": "W2", "actions": ["预览 draft-7", "取消"], "observe": "取消后发布记录数"},
    {"id": "W3", "actions": ["预览 draft-7", "确认 req-7", "重复确认 req-7"], "observe": "每次返回的发布编号及最终记录数"}
  ]
}`]],
  },
};
