# 编程学院课程补全记录

> 本文保留上一轮每科36课版本的历史记录。后续已按知识深度扩充，当前目录、兼容方式和验证范围见[课程细讲记录](programming-depth-2026-11-13.md)。

2026-11-13，本地课程数据与现有学习台完成接入。本记录区分课程数量、真实程序执行与本地实验自查；整站回归与浏览器检查已经完成，界面整理另见同日UI记录。本轮不提交、不推送、不部署。

## 当前课程

| 科目 | 章节 | 课数 | 本轮范围 |
| --- | ---: | ---: | --- |
| Java | 24 | 74 | 保留既有课程 |
| Python | 12 | 36 | 增加容器、函数、对象、文件、结构化数据、标准库、测试与综合工具 |
| C 语言 | 12 | 36 | 增加文本与容量、指针接口、资源管理、文件、多文件构建、标准算法与综合工具 |
| JavaScript | 12 | 36 | 增加作用域、函数、集合、对象、异步、模块、测试与浏览器实验 |
| SQL | 12 | 36 | 增加 NULL、约束、组合查询、CTE、窗口函数、索引、事务与综合分析 |
| TypeScript | 12 | 36 | 增加对象约定、收窄、泛型、类型运算、工具类型、模块、严格配置与综合报告 |
| Go | 12 | 36 | 增加方法、错误、泛型、输入输出、模块、测试、并发与 HTTP |
| 合计 | 96 | 290 | 七门固定原创课程 |

六门扩展课程各保留最初 3 章 9 课，新增 9 章 27 课；共新增 162 课。每课继续使用“学一点 → 练一下 → 自己改 → 独立应用”，包含完整正文、示例及输出、代码拆解、三选一概念题、三级提示、修改题、纠错题和空白迁移题。

| 阶段 | 章节 | 课序 |
| --- | --- | --- |
| 零基础入门 | 1—3 | 1—9 |
| 核心语言能力 | 4—6 | 10—18 |
| 常用工具与数据 | 7—9 | 19—27 |
| 工程起步与综合实践 | 10—12 | 28—36 |

阶段名称表达共同学习顺序；具体知识以各科目录与逐课来源为准。课程覆盖语言核心、常用工具和工程起步，不代表全部框架、全部行业生态或能力认证。TypeScript 仍先修 JavaScript。

## 接入与兼容

`dist/programming-courses.js` 直接追加六个独立的 `course-*-core.js` 数据模块。课号按实际顺序累计，每三章归入一个阶段；逐课的 `sources`、`lab`、`duration` 优先于通用默认值，避免覆盖专项实验与参考资料。

旧课 ID、顺序和浏览器存储键保持：Java 使用 `weiguang-java-v1`，其他科目使用 `xingkong-course-<科目>-v1`。原学习台先按新课数建立状态，再恢复已有数组记录，因此旧九课草稿与完成记录继续对应原课程，新增课程保持未学状态。未增加数据库迁移或跨设备同步。

对原始快照及修改前聚合数据进行对照，六科 54 节旧课的正文、示例与任务保留；仅修复两道 C 纠错题的起始代码及对应题述、首条提示，并同步 TypeScript 默认本地实验中的编译命令：

- `c-2` 安全读取 `scanf("%d", &count)` 后错误地输出 `count * 2`，让学生修复计算逻辑。
- `c-6` 从合法下标 `values[1]` 改为题目要求的最后一项 `values[2]`。

两题的 ID、参考答案、程序输入与目标输出保持。首页与其他页面布局不在此次课程接入改动内。

## 已执行的验证

- `node programming.test.mjs` 通过：六科各 12 章 36 课、旧九课 ID、累计编号、四阶段、逐课来源、自定义实验与时长、四步练习结构、独立题空白、答案判定及两个安全 C 起始代码均有检查。Python、JavaScript、SQL 的全部 108 课共 432 份参考程序实际执行通过，修改题与纠错题的起始代码也实际运行并确认仍需修改。
- `node lesson-map.test.mjs` 通过：Java 与全部六科正文、代码说明均进入知识导图，节点引用真实正文，练习答案不泄漏至导图。
- 原 54 课对 `output/programming-before-completion-20261113.json` 的示例与任务快照核对通过；另从修改前 Git 版本加载原聚合，逐字段核对旧课，确认正文、示例与任务仅有上述两个 C 安全修正。之后统一的 TypeScript 编译命令同时更新默认本地实验说明。
- 两个修正后的 C 起始代码与原参考答案另用本机 C11 编译器实际编译运行：`c-2` 起始代码输出 14、答案输出 7；`c-6` 起始代码输出 8、答案输出 13，均正常退出。
- Python 与 C 的各 27 节新增课，本地各实际执行 108 份参考程序、54 份起始代码。证据为 `output/programming-new-python-core-check-20261113.json`、`output/programming-new-c-core-check-20261113.json`；Python 使用本机 3.14，C 使用 Zig 自带 C 编译器并指定 C11，不能当作全部目标版本测试。
- SQL 与 Go 的各 27 节新增课，本地各实际执行 108 份参考程序、54 份起始代码。证据为 `output/sql-core-verification-20261113.log`、`output/go-core-verification-20261113.log`；Go 用官方 `gofmt` 排版全部 161 份不同源码，排版后另复验 5 份代表程序通过，见 `output/go-format-verification-20261113.log`、`output/go-after-format-verification-20261113.log`。
- SQL 外键与日期约束、实际查询计划，以及 Go 两包模块、故障注入测试、边界 Example、进程内 HTTP 接口另有真实本地执行，见 `output/sql-labs-verification-20261113.log`、`output/go-labs-verification-20261113.log`。未声称已执行 Go 竞态检测。

- `node scripts/verify-js-ts-core.mjs` 重新执行通过：新增 JavaScript、TypeScript 共 54 课的 216 份参考程序与 108 份起始代码，使用真实 TypeScript 5.6.2 的严格 ES2020/CommonJS 编译与 Node.js 26.2 运行，见 `output/js-ts-core-verification-20261113.log`；旧九课 TypeScript 的 36 份参考程序另以相同选项实际编译运行通过，见 `output/ts-legacy-strict-verification-20261113.log`。本机 Node.js 版本不等同线上 Node.js 20.17。

`output/programming-new-js-sql-check-20261113.json` 是早期含 JSON 转义失败的历史记录，不能用作最终通过证据；最终本地结论以上述重新执行记录为准。

## 目标环境与整站收尾

Wandbox 保持现有隔离运行模式。Python 目标为 CPython 3.12.7，C 为 GCC 13.2，JavaScript 为 Node.js 20.17，TypeScript 为 5.6.2，Go 为 1.23.2；SQL 由 Python 标准库 SQLite 执行，每次建立独立内存练习库。单文件在线判定与本地多文件、浏览器、严格编译、并发测试分别说明。

TypeScript 的共享请求统一使用 `--strict --target ES2020 --module commonjs --skipLibCheck`，与本地验证和课程运行命令一致。依据 [Wandbox 官方请求类型](https://github.com/melpon/wandbox/blob/develop/feline/src/types.rs#L210-L225) 与 [参数拆分源码](https://github.com/melpon/wandbox/blob/develop/feline/src/jail.rs#L317-L340)，`compiler-option-raw` 每行对应一个 CLI 参数，因此选项名与选项值分别换行传递；实时 `https://wandbox.org/api/list.json` 已确认 TypeScript 5.6.2 支持此字段。选项含义见 [TypeScript 官方 CLI 文档](https://www.typescriptlang.org/docs/handbook/compiler-options.html)。

- `output/programming-target-python-c-smoke-20261113.json`：C 的 4 份代表程序、Python 的 2 份代表程序在配置的目标版本通过；这是代表抽样，不是全部新增程序的远端执行。
- 原 `output/programming-target-js-ts-before-options-20261113.json` 保留 JavaScript 两例通过、TypeScript 三例缺少现代 API/Promise 声明的真实编译失败。修复选项后，`output/programming-target-js-ts-smoke-20261113.json` 最终 5/5 通过：TypeScript 的 async、JSON 解码与综合报告三例，以及 JavaScript 的动态导入与表单数据逻辑两例。期间出现的容器启动失败、服务超时及后续顺序重试均保留在 `attempts`；`output/programming-target-js-ts-options-first-attempt-20261113.json` 保留修复后的首次报告，最后综合报告的真实 API 原始响应见 `output/programming-typescript-final-raw-20261113.json`。这是代表抽样，不能扩大为全部新增程序已在远端执行。
- `npm test` 全套通过，覆盖课程、导图、互动、教材阅读、账号权限、生成恢复、学情跟进、职业量表、笔记、创作、工作台及题库/院校目录；`npm run build` 成功。
- `output/programming-browser.test.mjs` 通过：216课逐课渲染四步，六科各36课目录、旧九课草稿与完成状态保留、新课初始状态、Java存储隔离、课程切换、SQL数据、五种宽度及昼夜模式。报告见 `output/programming-20261113-browser.json`。运行按钮流程在浏览器使用隔离响应；程序本身的真实执行证据见前文，两者不混用。
- 界面统一检查覆盖12页面、三种宽度与昼夜模式，共72组合；另核查后台30项标签切换与普通学生权限拦截。无页面脚本异常、缺失静态资源或整页横向溢出。正常动态与无脚本下的首页内容可见性、手机菜单另有专项检查，见 `docs/ui-unification-2026-11-13.md`。

本地实验勾选仍是学习者的自行记录。浏览器 DOM 实验在自己的 HTML 文件运行，在线 Node.js 题仅检查数据逻辑；未将静态检查、模拟接口或参考输出当作真实外部实验与学习效果证据。
