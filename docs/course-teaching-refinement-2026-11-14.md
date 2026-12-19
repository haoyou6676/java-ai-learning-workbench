# 官方课程讲解改造记录

本轮只在本地修改，未发布。沿用用户确认的 Java 样式与四步流程：学一点、看例子、自己改、独立应用。保留目录位置、星伴、课程 ID、原示例、题目、来源及按 ID 恢复的学习记录。

## 本轮完成范围

| 科目 | 改写课数 | 参考用例检查 | 主要补清的概念 |
| --- | ---: | --- | --- |
| JavaScript | 48 | 192 项 Node 执行 | 值与绑定、返回路径、this、浅复制、异步顺序 |
| SQL | 46 | 184 项 SQLite 执行 | NULL、聚合口径、连接行数、窗口范围、事务 |
| TypeScript | 46 | 184 项严格编译后执行；92 项起始代码检查 | 类型擦除、结构兼容、可选字段、外部输入、泛型关系 |
| Go | 48 | 192 项构建后执行；96 项起始代码检查 | 切片共享、接口 nil、defer、EOF、通道与协作取消 |
| C++ | 21 | 84 项 C++17 构建执行；42 项起始代码检查 | 引用、容器范围、RAII、所有权、切片与多态 |
| C# | 19 | 76 项 Mono 执行；38 项起始代码检查 | 引用赋值、解析标记、LINQ、可空值、任务等待 |
| Rust | 20 | 80 项 Rust 执行；40 项起始代码检查 | 移动、借用、Option、Result、迭代与清理 |
| HTML | 60 | 240 份页面及原生交互检查 | 表单提交、语义关联、原生验证、模态与非模态、媒体边界 |
| CSS | 72 | 288 份样式及计算结果检查 | 层叠、尺寸、Flex/Grid、粘性、容器查询、动态偏好 |
| Node.js | 60 | 240 项本机执行；120 项起始代码检查 | 异步结果、字节与流、正文上限、重试、真实文件及 HTTP |
| 合计 | 440 | 1760 项参考用例 | 不按固定课时或字数凑内容 |

Python 48 节与 C 语言 50 节的同类改造已在之前完成。以上是现有课程的逐课讲解改写，不宣称每种语言或框架的全部生态已经覆盖。React、Vue 的后续完成情况见下面的轮次记录；PHP、FastAPI、Django、数据库及其他专题仍待同标准逐科精修。

第一步集中列知识事实和必要限制，不把运行说明、练习指令和多个故事混进同一列表。第二步保留完整可运行源码，只在关键位置放少量注释；第三、四步保留原纠错与独立任务。注释使用实际语言语法，HTML 与 CSS 不插入 JavaScript 注释。

## 判题与检查修正

Node.js 的延迟修改题中，0ms 与 10ms 可产生相同输出。原来的输出及关键词检查会把未修改的起始代码视为通过。公共编程判题现拒绝原样提交起始代码，并提示按题目修改；CSS 的 calc 空格修正、Python 缩进修正仍可通过，不用跨语言的简化词法比较抹掉有意义的空白。这项检查不是对学生具体实现的完整形式化证明。

独立验证脚本改为同时检查运行结果与判题结论，不再断言“输出相同就没有修改”。旧快照核对只排除明确改写的五个教学字段，其他 ID、示例、题目、概念题、来源、章节与运行配置保持逐项相等。

`scripts/verify-popular-courses.mjs` 已复用网站的分块接收与有界恢复逻辑，移除旧的整包等待及四轮长重试。C#/Rust 本轮重新编译含新注释的参考程序，未改动的起始代码复用已有内容哈希缓存。C++ 使用本机 Zig 提供的编译器，指定 C++17；Go 使用本机 1.23.2；TypeScript 使用真实 5.6.2 strict 编译；JavaScript 与 Node.js 使用本机 Node 26.2.0；SQL 使用本机 Python 标准库 SQLite。这些结果不等于对所有远端版本的逐题保证。

## 可复查检查

- `npm test`：课程结构、按 ID 恢复、讲解与注释映射、判题、账号与原有业务回归。
- `npm run test:runner`：分块 UTF-8、一次恢复、取消、部分输出、结果结束边界及 Go 运行沙箱。
- `node scripts/verify-programming-depth.mjs go --all`，同样支持 `cpp`、`nodejs` 等现有本地运行科目。
- `node scripts/verify-popular-courses.mjs csharp`、`node scripts/verify-popular-courses.mjs rust`：参考答案与待修改代码。
- `node scripts/verify-html-teaching.mjs`：240 份 DOM，标签/说明关联，以及表单约束、字段提交、重置、details、dialog、popover、template 和编码文本。
- `node scripts/verify-css-teaching.mjs`：288 份 CSS，注释前后 CSSOM 相等，以及实际层叠、尺寸、轨道、粘性、断点、容器查询、焦点和响应式结果。
- `node scripts/verify-course-library.mjs`：24 门专题的结构兼容；240 项 Node 参考、120 项起始代码、268 项 JSX 语法、108 项 Shell 语法、36 项 Git 与32项 Shell 执行。

十科均逐课检查四步页面、右侧资料位置与 390/768/1440 宽度。HTML/CSS 所需外部媒体文件是明确说明的本地作业素材，DOM 检查不把占位资源当成已提供。浏览器中的整数指数使用真实上标元素展示，检查时保留其数值语义。

学习效果仍需学生试用与独立任务证据；程序和页面通过检查不代表已经证明学习提效。

## 第二轮：React 与 Vue

同日继续完成 React 67 节、Vue 60 节，共 127 节。知识列表集中说明概念、实际规则和必要限制；示例里只增加关键注释，练习仍沿用四步顺序。没有调整主页、侧栏位置或课程 ID，没有公开部署。

- React：明确区分状态快照与更新队列、稳定 key 与排序位置、ref 与 state、Effect 与事件、取消与过期结果、Action 等待与真实保存。
- Vue：明确区分脚本与模板解包、普通解构与 ref 连接、计算与副作用、隐藏与卸载、缓存停用与卸载、共享逻辑与共享实例、客户端导航与服务端授权。
- React 的防抖搜索补上 HTTP 和标题结构验证，避免 HTTP 500 返回合法错误 JSON 时进入空白显示。异常响应为 null 或数组时也提供明确格式反馈。
- Vue 的标题、列表、确认响应以及共享 store 补上容器检查，避免未先检查 null 就读取字段，导致学生看到底层 TypeError。同步更新下载工程中的 store；归档完整性与其余文件内容保持检查通过。

新增可复跑脚本：`node scripts/verify-framework-teaching.mjs react` 和 `node scripts/verify-framework-teaching.mjs vue`。复用已经安装的练习工程依赖，由本机 Vite 服务编译，使用 Edge 实际挂载组件；没有把 JSX/SFC 语法检查描述成组件运行。

| 检查 | React | Vue |
| --- | ---: | ---: |
| 逐课知识列表与注释位置 | 67 | 60 |
| 实际挂载：带注释示例、修改答案、纠错答案、独立答案 | 268 | 240 |
| 错误起始实现的行为反例 | 2 | 2 |
| 整站四步页面与资料位置 | 全部 67 节 | 全部 60 节 |

交互覆盖状态队列、输入同步、数值边界、空白校验、换序后草稿身份、对象字段保留、独立实例、定时器与标题清理、异步失败及恢复、请求竞态、表单等待、路由与浏览器返回、按需模块、纯文本和非模态浮层。Vue 还实测主动保存空草稿后刷新仍保留、Pinia 解构连接、KeepAlive 的局部状态，以及筛选不改变进度分母。错误反例分别证明旧快照未累计、未写回 ref 和位置 key 导致草稿错配，修复答案对照检查通过。

本机版本：React/ReactDOM 19.3.1，Vue 3.5.45，Pinia 3.0.4，Vue Router 4.6.4，Vite 8.3.8。React 保留 StrictMode；脚本只释放课程自己的计时器，不把 Vite 的内部计时器误判成泄漏。所有网络实验在本机教学 API 上运行，另用受控异常响应验证失败路径，不代表已逐项连接真实生产服务。

React 与 Vue 工程的规则测试、生产构建通过；整站 `npm test` 通过。结果保存在 `output/react-teaching-verification-20261114.json` 和 `output/vue-teaching-verification-20261114.json`。后续其他专题尚未按本轮标准全部改写。

核对主资料：[React 状态快照](https://react.dev/learn/state-as-a-snapshot)、[Effect 同步与清理](https://react.dev/learn/synchronizing-with-effects)、[Vue 响应式基础](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)、[组件 v-model](https://vuejs.org/guide/components/v-model.html)、[侦听器与清理](https://vuejs.org/guide/essentials/watchers.html)、[KeepAlive 生命周期](https://vuejs.org/guide/built-ins/keep-alive.html)。
