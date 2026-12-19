---
name: 仰望星空
description: 明亮简约的知识探索入口、清晰学习空间与可追溯运营界面
colors:
  entrance-ink: "#1d1d1f"
  entrance-muted: "#626268"
  entrance-line: "#d8d8de"
  entrance-paper: "#f5f5f7"
  entrance-link: "#0066cc"
  entrance-star: "#9b844f"
  entrance-particle: "#546d94"
  course-day-ink: "#25352e"
  course-day-muted: "#68766b"
  academy-day-muted: "#5b6a5e"
  course-day-paper: "#f5f6f2"
  course-day-line: "#dfe5da"
  green-action: "#315d48"
  green-soft: "#eaf0e4"
  surface: "#fff"
  course-night-ink: "#e5ebff"
  course-night-muted: "#a4b2d1"
  course-night-paper: "#070d20"
  course-night-line: "#2a355a"
  course-night-surface: "#111a32"
  course-night-action: "#4e64c8"
  course-night-accent: "#a2baff"
  course-night-star: "#e0c68e"
  student-ink: "#272724"
  student-muted: "#696962"
  student-paper: "#fcfcfa"
  student-line: "#deded6"
  student-accent: "#87734b"
  admin-ink: "#253447"
  admin-muted: "#617087"
  admin-paper: "#f7f8fc"
  admin-line: "#e0e6ee"
  admin-accent: "#4966a5"
  admin-action: "#415f9f"
  admin-soft: "#edf1fa"
  admin-field: "#fbfcff"
typography:
  display:
    fontFamily: '"Microsoft YaHei UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "88px"
    fontWeight: 650
    lineHeight: 1.13
    letterSpacing: "-0.035em"
  login-title:
    fontFamily: '"Microsoft YaHei UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "34px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  entrance-body:
    fontFamily: '"Microsoft YaHei UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "16px"
    lineHeight: 1.5
  admin-title:
    fontFamily: '"Microsoft YaHei UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "29px"
    fontWeight: 650
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Microsoft YaHei UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "14px"
    lineHeight: 1.6
  course-heading:
    fontFamily: '"Course Figures", Georgia, "Xingkong Reading Serif", "Songti SC", STSong, SimSun, serif'
    fontSize: "clamp(32px, 3.1vw, 42px)"
    fontWeight: 600
    lineHeight: 1.34
  course-reading:
    fontFamily: '"Course Figures", Georgia, "Xingkong Reading Serif", "Songti SC", STSong, SimSun, serif'
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.85
  student-body:
    fontFamily: '"Microsoft YaHei UI", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "14px"
    lineHeight: 1.7
  code:
    fontFamily: '"Cascadia Code", Consolas, "SFMono-Regular", monospace'
rounded:
  entrance-pill: "999px"
  entrance-field: "10px"
  entrance-form: "16px"
  control: "8px"
  surface: "12px"
  badge: "5px"
  pill: "20px"
spacing:
  compact: "8px"
  control: "12px"
  section: "24px"
  wide: "32px"
components:
  entrance-primary:
    backgroundColor: "{colors.entrance-ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.entrance-pill}"
    padding: "12px 24px"
    height: "48px"
  entrance-intent:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.entrance-ink}"
    rounded: "{rounded.entrance-form}"
    padding: "18px 22px"
  student-primary:
    backgroundColor: "{colors.student-ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.entrance-pill}"
    padding: "11px 18px"
    height: "46px"
  login-primary:
    backgroundColor: "{colors.entrance-ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.entrance-pill}"
    padding: "13px 22px"
    height: "52px"
  login-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.entrance-ink}"
    rounded: "{rounded.entrance-field}"
    padding: "15px 16px"
    height: "56px"
  admin-primary:
    backgroundColor: "{colors.admin-action}"
    textColor: "#fff"
    rounded: "{rounded.control}"
    padding: "9px 18px"
  admin-field:
    backgroundColor: "{colors.admin-field}"
    textColor: "{colors.admin-ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
---

# Design System: 仰望星空

## 作品广场（2026-11-12）

作品区沿用入口的仰望星空视觉，展示模式为 Experience，编辑与详情为 Operate / Read。参考 Apple Mac 页的大标题、宽幅留白，以及 Framer Gallery 的作品优先层级，不引入第三方页面代码、字体或图片。只调整作品页；首页的布局与主要课程生成入口保留。

导航、首屏与内容外框最大1440px，桌面内边距48px。作品广场标题88px，平板68px、手机48—56px；编辑和详情使用48px及手机36px的紧凑标题。作品以宽幅介绍、真实知识说明和查看操作组织，长内容可换行，窄屏单列。正文16—18px，辅助与操作文字14px。

日间复用 `home-morning-v1.webp` 晨光云层，采用入口的纸白、石墨文字与暖金焦点；夜览复用 `workspace-galaxy-v3.webp`，以深靛蓝遮罩和渐隐保证文字清楚。图片站内加载，不增加生成费用或外部图床依赖。背景不转动、不自动平移。唯一的入场动作是首屏900ms轻微上移，系统减少动态效果时停用；原生跨页过渡、可见焦点和44px以上操作范围保留。

编辑字段为不透明主题表面，保存与发布状态不使用装饰动画。空列表、筛选无结果和读取错误分别显示对应说明与下一步，不用虚构作品填充版面。

## Overview

**Creative North Star: "仰望星空"**

首页与独立登录页采用用户指定的 Apple 官网及现代简约官网方向：明亮白底、石墨文字、大幅中文无衬线标题与充足留白。名称与简洁四角星标延续“仰望星空”；首页以真实问题输入和简洁的学科文字索引承载知识探索。

“我的学习”与首页、探索页统一为暖白纸面、石墨文字、细分隔线和柔金点缀。桌面左侧展示学习记录，右侧放置新目标、课程入口和折叠反馈表单；手机先展示记录。课程保留米白浅绿日间与深靛蓝夜览，运营后台保留蓝灰配色。

**Key Characteristics:**

- 入口以留白、大字、开放的问题输入与文字索引建立产品气质。
- 石墨实心主操作与蓝色文字链接形成明确层级。
- 阅读、填写与核查内容先于装饰。
- 学习空间与入口统一，课程日夜主题与后台蓝色保留各自作用域。

事实来源：`dist/entrance.css`、`dist/login.css`、`dist/brand.css`、`dist/style.css`、`dist/dashboard.css`、`dist/admin.css` 及对应 HTML。前置机器令牌记录当前实现，CSS 仍是运行时来源；不把尚未实现的设想记作令牌。此文件记录设计系统，不代表页面已通过全部验收。

## Colors

### Primary

入口与“我的学习”使用石墨实心主按钮；学习空间的链接、焦点和小图标采用柔金色。绿色行动色用于日间课程；后台采用蓝色行动色，课程夜览采用靛蓝行动色与较亮的蓝色链接。

**The Surface Scope Rule.** 先沿用所在界面的颜色作用域；入口与学习空间统一石墨主操作，学习空间使用柔金焦点；后台蓝色和课程日夜主题各自在本页面内一致。

### Secondary

柔金色用于课程夜空星点；首页输入聚焦采用克制的暖灰色轮廓。

### Neutral

入口以白色画布为主，浅灰纸面用于问题输入区与页脚；灰色辅助文字和细边线保持克制。学习空间使用暖白纸面、石墨文字和暖灰细边线；课程日间使用浅绿纸面与墨绿文字。后台使用冷白纸面、蓝灰文字及白色数据表面。夜览使用深靛蓝纸面与分层蓝色表面，正文保持明亮。

状态必须同时提供文字。后台已修正、待处理、异常、处理中分别使用绿色、琥珀色、红色和蓝色浅底徽标；颜色不能独自承担含义。

## Typography

首页与登录使用前置令牌中的系统中文 sans 字体栈，标题依靠字号、字重与留白建立层级。入口不再加载中文衬线字体。后台的“XingkongTitle”继续从本地 `dist/assets/login-noto-serif-sc.ttf` 加载 Noto Serif SC 字集，只承担后台标题和品牌文字。代码与原始记录使用对应页面的 monospace 字体栈。

首页展示标题从桌面 76px 依次在 1200、850、600、360px 断点降为 68、56、44、40px；桌面单行展示，手机分为两行；副标题桌面 18px，手机 14px。问题输入正文桌面为 18px，手机为 16px。学科区标题从 48px 在 850、600、360px 断点降为 39、35、32px。登录标题为 34px，手机 30px，小屏 28px。学生欢迎标题为 34px，分区标题约 18–21px；后台页面标题与正文使用前置令牌，二级标题为 17px。

**The Reading First Rule.** 入口使用中文 sans；后台保留既有衬线标题；表单、表格与长记录保持清楚的 sans，代码与数据标识使用 monospace。不将现存的极小辅助字号推广为新界面的正文标准。

## Layout

首页导航、学科区与页脚内容最大 1120px。首页主区最大 1040px，标题、说明与大输入框单栏居中，不再展示星系插画。输入区桌面最大 840px，850px 以下最大 680px；表单内部文字左对齐，手机首屏优先保留学习入口。输入区距离副标题 36px，手机为 28px；桌面与手机均为整行多行输入，按钮位于底部右侧，与左侧短提示形成工具栏。说明文字放在表单外下方。学科文字索引桌面两栏，600px 以下改为单栏；已有课程作为索引下方的紧凑文字入口。1200、850、600、360px 断点逐步压缩字号、间距和边距。

登录为独立单栏，表单最大 400px，页面保持开放白底，不包在浮起的卡片中。桌面主区上方留 76px，600px 以下缩为 48px，360px 以下为 36px；字段占满表单宽度。

学生空间最大 1320px，桌面左右留白 48px；内容采用目标与反馈、个人记录两栏。1100px 以下压缩留白，760px 以下堆叠；窄屏继续缩减边距。

后台桌面使用 230px 侧栏与可伸缩主区，主区最大 1640px。1180px 以下侧栏缩为 205px，850px 以下变为横向可滚动导航；560px 以下筛选与表单继续堆叠。宽表在自己的容器内横向滚动，不让整页溢出。修正抽屉在桌面并排显示原问题与修正说明，手机改为上下排列。

课程沿用固定目录、四步练习与底部下一步操作。现有间距以 8、12、24、32px 等重复值为主，各界面保留实际密度，不强行统一为一种栅格。

## Elevation & Depth

首页问题输入使用白色大框和低对比度、向下偏移的柔和阴影，包含焦点时显示暖灰轮廓。登录保持平面，按钮不加阴影。学生按钮使用轻微下投影，后台汇总区使用极淡环境阴影，修正抽屉使用横向阴影与遮罩。

准确阴影、焦点描边、动效与断点保存在 `.impeccable/design.json` 扩展字段；这些不属于前置令牌格式的组件属性。

## Shapes

入口主按钮使用完整胶囊，登录输入采用柔和圆角，问题输入区采用较大的表面圆角；手机问题输入区收为 14px。简洁四角星作为入口标志。既有学生与后台输入、按钮保留 8px 控件圆角，后台汇总区与导出表单保留 12px 表面圆角；状态徽标保持紧凑。课程自己的星空图形保留在课程作用域。

## Components

### Buttons

首页主按钮与登录提交使用石墨底白字，hover 稍亮、active 加深，无按钮投影；蓝色文字链接承担次要动作。登录与学生提交按钮占满表单宽度；学生与后台主要按钮继续使用各自行动色。主要交互目标保持至少 44px，并保留可见焦点。忙碌状态使用真实文字与禁用状态，避免重复提交。

### Inputs / Fields

使用原生 input、select 与 textarea，标签保持可见，提示置于字段附近，错误使用文字说明。首页 textarea 置于白色大框中，桌面最小高 112px、手机 120px，可垂直调整；正文桌面 18px、手机 16px，字段没有蓝色外描边，聚焦由整个表单的暖灰轮廓提示。登录输入高 56px，白底、灰色细边线，聚焦时边线与外描边转蓝；输入字号 16px。学生与后台沿用各自字段令牌。焦点描边必须保留。密码可见性按钮同时更新可访问名称与按下状态。

### Navigation

首页与登录共用轻量横向导航、四角星标与品牌名称，链接保留充足点击高度。登录与注册使用可键盘切换的标签页，石墨下划线表示当前状态。课程保留目录与日夜、动效开关。后台用侧栏当前项浅底突出，移动端保持同一导航顺序并允许横向滚动。

### Cards / Containers

首页问题输入区为白色大框，使用低对比度下投影，不添加窗口标题栏。学科分组以细顶边线和文字层级组织，示例按钮使用蓝色文字、充足点击高度与 hover 下划线。学生记录主要由细分隔线组织，后台汇总区、表格与导出表单使用白色表面。长记录可换行或展开，完整原文不因摘要裁切而丢失。

### Status / Revision

状态徽标同时展示文字与色彩。修正面板保留原文、修正说明、当前版本和历史版本；发生版本冲突时提供重新读取。零数据、读取错误和加载中使用不同文字，不用示例数据替代真实状态。

### Motion

首页保留明亮留白，以 760px 上限、两行起始高度的白色输入区代替厚重的大面板。输入区常态为暖灰细边线，聚焦为暖金边线与轻轮廓，不使用大面积阴影。`motion.css` 由入口与旧课程的基础样式共同加载，主要按钮提供 140ms 按压、240ms 箭头反馈；悬浮位移仅用于鼠标设备。跨页采用原生 View Transitions，以 160ms 退出与 260ms 进入的淡化维持连续感，现代页面头部保留独立过渡；不拦截导航或增加等待。登录标签页切换用短暂的指示线反馈。`prefers-reduced-motion` 下关闭跨页动画与位移，保留正常颜色、焦点和状态；不支持跨页过渡的浏览器直接正常导航。课程原有夜空节奏保留，默认内容始终可见。

## Interest Discovery and Reading

兴趣页 `/explore.html` 延续暖白纸面 `#fcfcfa`、石墨文字 `#272724`、暖灰连线 `#c8c1b0` 与暖金焦点 `#87734b`。主区最大1200px，桌面导图保留上一级、当前方向、分支的连接关系，手机纵向连接。进入先看到导图，不放口号与大段介绍；图外只保留一个主要“下一步”，子方向提供返回。探索路径、自述和补充经历按需展开，首轮基础问题可选。长目标在图中限制显示行数，完整文字仍保留。

主流程为导图、教材、目录、学习。教材步骤展示一本主推荐或明确的未匹配状态，其他书目和讲解设置折叠。四种预设风格、自定义风格、情境互动及相关思政案例均可调整，不要求先完成配置问卷。教材显示真实作者、版本、语言和适用学科，无法载入原文时不画成已精讲。

目录以课程标题、一句话目标和单元／章标题为主，章节默认收起。先修、细知识点、练习、范围、参考依据与关联课程按需展开。正文一次生成一章，确认按钮在目录底部保持清楚可见，支持从所选章开始。阅读页保留知识点定位、逐点挑战、章测、迁移与复检；正文上方保留四种讲解风格与自定义选择；材料工具、目标、术语和语音按需展开。课程目录用原生details控制整栏开合，收起后在屏幕最左侧保留44px触控页签，正文居中扩宽；移动端展开为侧栏，点知识点后收起并定位。刷新、切章保留账号偏好，手动开合保持当前阅读位置。已生成／已练习不代表掌握，实际作答与反馈仍分别保存。

等待区使用真实状态、已等待时间、动态等待条与低频短提示，不虚构百分比。规划与生成正文时把等待区带入视口，必要时停留在视口顶部，不让重复状态文字叠在正文上。旧内容保留，失败后可恢复或重试。节点连线使用SVG，交互使用原生按钮；折叠与表单使用原生控件。动效、定位和等待均尊重减少动态效果。出处、版本、许可、原文节选与补充说明可查，书名不等于已核对全文。

## 首页：地平线与光轨（2026-11-13）

首页 `dist/index.html` 为 Persuade 面，使用独立样式 `dist/home.css` 与渲染模块 `dist/home-sky.js`；不再加载 `explore.css`、`projects.css`、`home-night.css`。其余页面沿用各自作用域。

**世界。** 夜色是一幅可观测的星野：靛蓝天穹自地平线起亮，银河斜贯右上方，两层远山剪影压在地平线上；一盏灯立在近山脊，一道金色光轨从灯升向目标星。日间是同构的晨光版本：灰蓝穹顶、暖白地平线、燕麦色山脊、琥珀光轨。两套外观只换色，不换结构。

**色彩（夜 / 日）。** 页面 `#070a1c` / `#f3eee4`；正文 `#e9e7f4` / `#27211a`；次要 `#b3b3cc` / `#64594c`；细线 `rgb(233 231 244 / 14%)` / `rgb(48 36 22 / 16%)`；金色 `#e3b25e` / `#a9742b`，亮金 `#f2cd8a`；表单表面 `#0c1030` / `#fffbf3`。金色是唯一强调色，只用于光轨、目标星、灯与主操作；青色不在首页使用。天空与山脊的颜色在 shader 中，浏览器背景与表单用 CSS 变量，两者取自同一组值。

**字体。** 标题、品牌、课名与数字使用自托管子集 `dist/assets/noto-serif-sc-home.woff2`（思源宋体，wght 380，按本页文案裁剪，约 76KB）；正文、导航、表单与按钮使用既有系统中文无衬线栈。标题字重 300、字距 .04em，桌面 88px、手机 44px 起。不为正文引入衬线，也不为上榜数字使用装饰字体。

**布局。** 首屏满高，内容最大 1200px、左右 48px（手机 22px）；标题、说明、表单靠左，最大 640px；表单是多行输入加底部工具栏，圆角 6px，按钮圆角 4px。首屏之外依次为五站路线、七门课的账册（每格一节课的刻度）与收束区。桌面两栏，980px 以下单栏，760px 以下隐藏路线刻度与导航链接、只保留品牌与外观按钮。

**动效。** 唯一的主动效是天空：星点低幅闪烁、目标星缓慢呼吸、光轨朝指针平滑靠拢、聚焦或提交时轨道增亮并有光点上溯。1.6 秒淡入；指针静止 5.2 秒后光轨自行缓慢游移。全部由 `home-sky.js` 编排，`prefers-reduced-motion` 下只绘制一帧静态画面；无 WebGL2 时用同色静态天空与光轨覆盖层代替。滚动进入的段落只做一次 18px 上移淡入。

## Do's and Don'ts

### Do:

- **Do** 在入口保留“仰望星空”与简洁四角星标，让留白、中文大字与真实问题输入承担视觉重点。
- **Do** 让页面内的颜色、字级和操作顺序保持一致。
- **Do** 为长中文、键盘焦点、错误、加载与零数据保留空间。
- **Do** 用原文、状态和版本帮助用户判断实际发生了什么。

### Don't:

- **Don't** 用虚构人数、提效比例、学习结果或假记录填满页面。
- **Don't** 展示不存在的 OAuth、邮箱验证或找回密码入口。
- **Don't** 把已被替换的米绿渐变、中文衬线大标题与旋转星轨重新引入首页或登录页。
- **Don't** 把模型未接通的状态画成成功生成或已掌握。
- **Do** “我的学习”默认显示课程列表；学情、职业探索、反馈各占一个标签页，不在课程页堆放分析图表和完整表单。课程条目只保留一个主要进入按钮，背景与完整目标放进课程信息。
- **Do** 阅读正文保持17px左右、宽松行距和短段落；每知识点最多3处自动重点，用深红加粗，例题文字使用正文书体，仅代码使用等宽字体。
- **Do** 选中文字后才展示标记工具；个人下划线用金棕色，标红保持深红。笔记靠近原文编辑，笔记与课堂追问汇总通过独立“学习记录”侧栏打开，支持章节和版本切换；正文开头只保留一个折叠的阅读设置入口。操作失败保留草稿。
- **Do** 将模型、图片、视频收在阅读页的“学习实践室”，默认折叠；以知识点与观察目标组织任务，配件演示和真实生成作品明确区分。
- **Do** 学生知识图解沿用学习页的纸白、暖金和清晰表单，默认收起；通过猜想、制图、解释三个连续步骤组织。手机纵向显示图块，进入创作收起课程浮层；作品历史与未保存草稿分别保留。
- **Do** 三维内容按需加载，关闭后释放资源；提供键盘旋转、缩放、部件选择和归位，未提供语义分件时禁用拆解。

## 学习工作台字体与布局（2026-11-08）

按用户要求，全站中文优先系统无衬线字，正文400字重、标题约550—600，代码保留等宽字体。工作台继承浅绿纸白界面；侧栏导航、中央清单、轻量输入参考日序待办。正文14—16px，辅助信息12px，数字计时可放大，移动端按内容缩放；组件中的中间字号为响应式层级，不改动功能顺序。

### 工作台日历与星空外观（2026-11-09）

主页 `index.html` 的夜览同步使用同一张 `workspace-galaxy-v3.webp`。日间使用内置生图制作的 `home-morning-v1.webp`，约44KB，呈现奶油白、浅杏金的晨光云层，中央留出低对比阅读区；前景为深棕灰，页脚与滚动条相应改为暖色。两种图片均在站内托管。右上角外观按钮复用 `theme.js` 和全站偏好；`home-night.css` 仅在主页加载，保留原布局。日间与夜览的顶部菜单栏均去掉整条底板和边框，让导航融入天空；品牌星标暖金，外观按钮使用轻量圆形悬停反馈。输入框保留原尺寸、可见标签与工具栏，白天使用白底，夜间使用深蓝底确保阅读。手机切换按钮与标志同排，原导航单独一排，避免缩小文字挤占宽度。

工作台为 Operate / Read。桌面保持分组导航、中央周课表与学习安排、右侧月历与当天安排；中央及手机主顺序为课表、待办、正在学习、快捷入口，手机月历接在主功能之后。已有课程用真实标题与进入链接，当前知识点的练习完成数单独标明，不作为掌握分。课表主体先于添加表单，添加课程默认折叠；窄屏只在课表内部横向滚动。

日间保留纸白浅绿，以冷蓝、浅青的边缘光增加层次。按用户指定，夜览已换为内置生图制作的实际星河图片 `dist/workspace-galaxy-v3.webp`，约200KB，本地托管，背景使用cover保持比例。云气、银河与星尘来自图片，正文区域通过深蓝遮罩保证阅读；去掉旧山形、星座连线与CSS模拟云光。日夜与星点动效偏好继续复用 `theme.js` 和 `sky.js`。正文面 `#2b405b`，文字 `#eef3fc`、辅助文字 `#bdc9dd`、细线 `#526680`、操作色 `#c0dcee`。支持暂停、后台暂停与系统减少动态效果。其他页面的Java星河素材不变。导航按颜色和一致的线形图标区分；普通功能文字不低于11px。


## 内页统一与可见性（2026-11-13）

以已经接入的首页“地平线与光轨”为当前视觉基准。`site-system.css` 为全部12个页面提供同源昼夜颜色、导航品牌、表单焦点、选择文本、按钮与外观切换。夜间为靛蓝 `#070a1c`、正文面 `#11152d`、暖金 `#e3b25e`；日间为晨光暖纸 `#f3eee4`、正文面 `#fffbf3`、操作色 `#8c5e1d`。保留首页已有字体和天空，品牌使用自托管的同款中文衬线子集；内页标题、阅读及操作使用系统中文无衬线，代码继续等宽。此前描述旧米绿内页的段落为历史实现，以本节和当前代码为准。

首页标题、目标表单、说明及示例统一靠左。正常滚动及脚本不可用时，流程说明与课程账册默认可见，不依赖未接通的显示动画。手机保留原生“菜单”展开入口，键盘可操作，登录与继续学习入口可达；天空仍是主要动态效果。

登录、我的学习、编程学院、作品、工作台、Java/固定课程学习、探索/生成教材、旧自主学习、教材精讲、互动练习与后台共享品牌与主题。功能页以完成任务和阅读为主，不复制首页的巨大标题或天空动效。已有左右栏、课程四步、进度、笔记和跟进功能的位置继续保留。

探索初始页提供三条具体编程项目起点，只填入目标，不自动发起生成；进入导图后起点区随输入入口收起。零课程提供生成课程和编程学院链接，加载或网络失败时不误报“没有课程”。所有空态只描述真实数据，不用示例人数或假记录填空。知识图解及学习跟进状态沿用主题文字色，夜览避免金底白字和暗色提示。

验收与截图见 `docs/ui-unification-2026-11-13.md`。


### 首页下半页的连续天空（2026-11-13）

路线、固定课程和星伴收束区共用 `home-continuation`，以已有站内 `workspace-galaxy-v3.webp` / `home-morning-v1.webp` 延续夜间星河与日间晨光。普通动态下使用原生CSS sticky背景随滚动形成连续空间，细金光轨属于同一世界；不增加第二套天空渲染器。文字区域以主题色遮罩确保可读，课程账册上降低图像强度，结束处用暖光与渐变衔接页脚。小屏加强遮罩，减少动态偏好使用静态背景。保留首屏、文字、课程数量与各个功能入口。实机检查桌面1440px、390/320px昼夜，证据在 `output/home-continuation-20261113/`。


### 首页去除光轨（2026-11-13）

按用户新要求，去掉首屏鼠标跟随、目标光点与光轨，移除下半页的两根金色光轨。删除对应指针监听、自动游移、SVG和shader光轨计算；保留银河、远山、晨光、昼夜切换和下半页连续背景。最新要求覆盖上文有关光轨的视觉描述。


### 居中入口、自然远山与阅读配色（2026-11-13）

最新用户反馈优先：首屏标题、说明、840px目标输入区及示例居中；手机随可用宽度缩放。输入保留明显边线、可见标签，右下主按钮。单束柔光从右上角向左下散开，无鼠标跟随，无细线光轨。

首屏替换为内置生图制作的两张实际远山景观：`assets/home-dawn-mountains-v2.webp`（晨雾浅蓝远山，约31KB）、`assets/home-night-mountains-v2.webp`（星空深蓝远山，约27KB）。山脉仅在低处，中央留给标题与输入；删除旧首页WebGL山形脚本，用站内静态图片与CSS光照，减少图形计算。下半页课程区单独的深色渐变与固定背景上下黑带已去除，三个区块连续呈现星河/晨光，只保留文字对比所需的均匀遮罩及末尾短过渡。

Java与固定课程学习台的功能和布局保留。用户认可的日间配色为蓝灰与纸白：页面`#f3f5f7`、正文白、浅蓝选中、操作`#425f76`；夜间按反馈改深蓝：页面`#102137`、正文`#1a3048`、编辑`#13273c`、浅蓝操作`#b8d3e6`。少量金色只用于品牌标志，移除旧绿色/蓝紫与大面积米黄；学习、练习、纠错与独立应用的位置及星伴跟随保持。

验证：12组合（首页/Java×1440/390/320px×昼夜）、关键文字控件对比>=4.5:1、Java74课四步与五种宽度回归通过。图解测试使用现有本地合成账号读取，不调用生图服务。证据：`output/home-java-design-after/` 和 `output/home-continuation-20261113/`。

### 首页四景滚动与学习图解（2026-11-13）

最新用户要求移除列车贴纸。首页不再显示列车，也不再有发车动画或等待。保留清新、大气、有希望和开拓向往的背景构图。日间首屏明确保留上传确认的 `assets/home-dawn-mountains-v2.webp`，不额外放大，中心白色遮罩45%。日间后续为暖云、高空薄云、远处云海；夜间为清爽云海与微光、云隙、疏星、山谷天际。夜间首图继续使用不含载具的 `home-train-night-v1.webp` 背景。

每种外观四景。第一段随前85%视口滚动叠化，后两段跟随课程区和收束区进入视口25%—100%的进度，段落间保留停留区间；只有透明度改变，无脚本也能换景。保留输入、标题位置和课程入口。提交目标保存成功后直接进入课程引导；防连续提交，返回首页恢复，错误保留输入。素材与历史实现见 `docs/home-departure-2026-11-13.md`。

按最新反馈，首屏输入区在电脑下移32px、手机下移16px，通过增加说明到输入框的间距并同步收回底部空白实现；标题位置与输入框尺寸保持。首屏14组昼夜/尺寸检查通过。

首页移除分章生成与账号保存两句说明，放入生成进度轮播。学习图解移至知识点讲解末尾、代码卡之前；思维导图与代码执行流程图/继承结构图分别命名，大图用原生页内对话框，关闭恢复阅读位置。内页共享返回入口，直接进入时有站内返回目标。布局与课程内容不变。当前验证证据见 `docs/ui-unification-2026-11-13.md` 末尾。

### 固定课程学习页 · 讲义字体（2026-12-15）

`learn.html` 的讲义和目录共用站内托管的 Noto Serif SC 可变字体子集；英文字母优先 Georgia，数字优先 Cambria，代码与品牌沿用各自字体。宽屏课名最高 42px，讲义主题 26px，分节标题 24px，字重 600。正文宽屏 20px、窄屏 18px、放大阅读 22px，行高 1.85。仅学习页预载。新增课程用字后，用 `scripts/build-course-reading-font.py` 更新字集；与课名字库共用 `dist/assets/course-title-font-license.txt`。
