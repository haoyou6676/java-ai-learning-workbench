# 课程范围与交付审核 · 2026-11-15

本轮以“能理解、能独立完成作品”为目标，暂停新增编程科目。保留学习页面位置、四步流程、已有课程 ID 和草稿。未公开发布。

## 结论与范围

目前有34门编程方向课程，共1209节。目录和字段齐全不等于知识完整；下表只是当前真实库存。短专题仍是入门范围，不能因为出现“综合”两字就宣布已经覆盖该技术的全部能力。

本轮做了34门课程的目录、课数、四步数据和工程下载入口核对；深查并修补 Java、Python、C、JavaScript 与 SQL 的实际交付链路。其余科目尚未在本轮完成逐课语义复核，过去的程序检查记录见 course-teaching-refinement-2026-11-14.md。

## 已修问题

1. 去掉“每章固定三节”“讲解最多五段、每段最多若干字”的上限。按知识难度确定篇幅；仍要求清楚的知识列表、来源和可验证的任务，不用增加废话凑长度。
2. Java 八节补清：运算提升与除零；比较与短路；数组创建、默认值与越界；字符串边界与空值；泛型的基本类型和原始类型限制；集合增删改、缺失键和只读容器；迭代删除；HTTP 状态、格式和失败。
3. Java 增加第25章8节：数据校验、稳定编号、增删改查与统计、命令恢复、文件格式、原子替换、能发现错误的测试、完整交付。现为25章79节，前71节次序与 ID 不变。
4. Java 完整四源文件工程可从本章每节右侧下载。示例先显示入口流程，辅助实现可原地展开；运行和下载使用完整程序，避免学生先被大量辅助代码淹没。
5. Python 原有综合课只给出本地交付要求，缺少直接可运行的整合包。现补 report.py、真实输入、测试和 README；统计函数直接复用课内实现，并说明主入口、UTF-8 文件和退出码。课数仍为48，没有用重复课时增加数量。

6. C 补 inventory.h、inventory.c、main.c、check.c 和真实输入工程；复用课内统计函数，补有上限的逐行读取和 strtol 校验。实际检查4种有效文件、20种损坏输入、原文件不变、失败无半份报告，以及两份错误实现能被自检发现。

## 什么才算这一门课完成

- 先声明范围和先修知识，逐项核对核心概念、写法、限制与常见错误；复杂主题拆为连续小课，不能一句带过。
- 看例子解释关键流程；自己改有真实失败情形；独立应用换输入、边界或需求，不能只换一个名字。
- 最后能从文件或真实交互接收输入，做出可重新运行的作品；有运行命令、输入契约和失败反馈。
- 验收正常、空、边界、错误输入；涉及文件时检查原文件和重启，涉及界面时实际操作，涉及 HTTP 时真实请求，不能用固定输出替代。
- 改坏一个关键规则时，测试必须失败；修复后再通过。学生是否真的学会，还需要学生独立作业和试用证据。

## 当前库存

| 科目 | 章 | 节 | 整合工程 | 本轮状态 |
| --- | ---: | ---: | --- | --- |
| Java | 25 | 79 | 有，需结合本地验收 | 本轮补8节知识边界＋8节交付实战 |
| Python | 12 | 48 | 有，需结合本地验收 | 本轮补真实文件报告工程及运行说明 |
| C 语言 | 12 | 50 | 有，需结合本地验收 | 本轮补真实文件、多文件构建与边界自检工程 |
| JavaScript | 12 | 52 | 有，需结合本地验收 | 补四节连续实战与可操作、可恢复的浏览器工程 |
| SQL | 12 | 46 | 有，需结合本地验收 | 补真实文件库、跨进程查询、约束和提交回滚工程 |
| TypeScript | 12 | 46 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| Go | 12 | 48 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| C++ | 9 | 21 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| C# | 9 | 19 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| Rust | 9 | 20 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| HTML | 12 | 60 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| CSS | 12 | 72 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| React | 12 | 67 | 有，需结合本地验收 | 已统一讲解模板；完整性继续复核 |
| Vue 3 | 12 | 60 | 有，需结合本地验收 | 已统一讲解模板；完整性继续复核 |
| Node.js | 12 | 60 | 尚无整合工程下载 | 已统一讲解模板；完整性继续复核 |
| PHP | 12 | 60 | 有，需结合本地验收 | 待逐课精修 |
| FastAPI | 12 | 60 | 有，需结合本地验收 | 待逐课精修 |
| Django | 12 | 60 | 有，需结合本地验收 | 待逐课精修 |
| MySQL | 14 | 70 | 有，需结合本地验收 | 待逐课精修 |
| PostgreSQL | 12 | 60 | 有，需结合本地验收 | 待逐课精修 |
| MongoDB | 2 | 9 | 尚无整合工程下载 | 待逐课精修 |
| Redis | 2 | 10 | 尚无整合工程下载 | 待逐课精修 |
| NumPy | 3 | 11 | 尚无整合工程下载 | 待逐课精修 |
| Pandas | 3 | 12 | 尚无整合工程下载 | 待逐课精修 |
| Matplotlib | 2 | 9 | 尚无整合工程下载 | 待逐课精修 |
| scikit-learn | 3 | 10 | 尚无整合工程下载 | 待逐课精修 |
| PyTorch | 3 | 11 | 尚无整合工程下载 | 待逐课精修 |
| Kotlin | 3 | 13 | 尚无整合工程下载 | 待逐课精修 |
| Swift | 4 | 14 | 尚无整合工程下载 | 待逐课精修 |
| Dart | 3 | 13 | 尚无整合工程下载 | 待逐课精修 |
| Flutter | 3 | 12 | 尚无整合工程下载 | 待逐课精修 |
| Git | 3 | 9 | 尚无整合工程下载 | 待逐课精修 |
| Linux与Shell | 3 | 9 | 尚无整合工程下载 | 待逐课精修 |
| Docker | 3 | 9 | 尚无整合工程下载 | 待逐课精修 |

## 后续顺序与明确缺口

先复核已改课程：TypeScript → Go → C++ → C# → Rust → HTML → CSS → React → Vue → Node.js，再逐课精修 PHP、FastAPI、Django、MySQL、PostgreSQL，以及其余入门专题。

- TypeScript、Go 等虽然有综合任务，仍需把“学生照说明整合”与“实际可下载交付”区分，补齐从独立文件、输入到可复跑工具的连续验收。
- C++、C#、Rust 现有19—21节覆盖核心入门，不能当作该语言全部知识；继续按核心语言、标准库、工程组织和可用作品扩展，不用三章或固定课数封顶。
- MongoDB、Redis、数据与AI、移动开发、Git/Linux/Docker 目前9—14节，仍是核心入门。需按各自范围建立缺口清单，再逐课扩展；Flutter 的界面描述不能替代实际启动，AI 模型也不能只展示训练代码而不检查保留集结果。
- Java 此轮补的是核心知识和单机命令行交付，不包含 JDBC、构建与依赖管理、JVM诊断、反射/注解的完整专题和 Web框架；不能据此标记成“Java 全生态已完成”。后续按明确先修另设专题。
- Python 此轮交付小型文件报告，不包含完整数据科学、Web开发或生产部署；这些应在对应专题完成。

## 可重复验证

- 整站：npm test、npm run build。
- Java：node scripts/verify-java-explanations.mjs <JDK21或更新版本的bin目录>。本轮实际通过79节、324份编译运行程序（包括比较例子与独立答案）。可在末尾附课程 ID 做有针对性的复核。
- Java 下载及失败路线：python scripts/verify-java-project.py <JDK-bin>。需要更新归档时附 --build；检查下载内容与课程实现一致、真正分进程重启、十种损坏文件、保存失败、编号耗尽，以及八份错误起始代码。
- Python：node scripts/verify-programming-depth.mjs python --all，48节192项参考运行、96项起始代码；python scripts/verify-python-report.py 检查真实下载、5个测试方法、13组非法记录、实际命令行和两份错误实现。
- C：node scripts/verify-programming-depth.mjs c --all 复核全部50节（200项参考运行、100项错误起始代码）；python scripts/verify-c-inventory.py <C编译器路径> 直接构建和运行多文件下载工程，使用 -std=c11 -Wall -Wextra -Werror。需要更新归档时附 --build。
- 页面：本轮在 Edge 隔离环境逐课检查 Java79节、Python48节与C50节的四步流程、右侧资料和390/768/1440宽度；Java另外检查完整代码原地展开和归档下载。未使用真实学生账号或更改其学习数据。

机器结果：output/java-project-verification-20261115.json、output/java-project-browser-20261115.json、output/python-report-verification-20261115.json、output/c-inventory-verification-20261115.json。

临时文件均写 D:/CodexData/temp；现有工程在 D:/CodexProjects/java-ai-learning-workbench，原 C 盘位置保留兼容映射。

资料核对：[Oracle Files](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html)、[LinkedHashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html)、[Python 主入口](https://docs.python.org/3.12/library/__main__.html)、[Python unittest](https://docs.python.org/3.12/library/unittest.html)。

## 本次续审：JavaScript 与 SQL

JavaScript 从48节扩为52节，只在原有最后一章追加 javascript-37—40，前48节ID与位置保留；补安全整数、浮点近似、JSON字段丢失及ES模块运行方式。四节连续项目讲任务身份、事件委托与筛选、本地存档校验与失败、工程测试与交付。保持原四步与侧栏位置；代码较长时先展示本节入口片段，完整代码可原地展开。项目不增加账号或网络服务依赖。

下载 javascript-task-project.zip 后无需npm安装，node serve.mjs启动本机页面。核心逻辑和课堂示例共用同一实现；数据测试4组，三种错误实现（漏trim、放过文字done、用筛选数作分母）均会失败。真实Edge检查鼠标、Enter、筛选后稳定身份、总进度、删除、刷新、编号不复用、键盘焦点、390/768/1440宽度、坏存档保护、读取拒绝、写入配额失败以及其他标签页修改后暂停保存。单标签页是明确边界，存储事件不等于多标签事务。

SQL保持46节，为sql-34—36提供同一个sql-library-project.zip。复用课堂种子、完整报表、审计触发器和调价脚本，在文件库中执行并跨进程检查。补清“日期先后CHECK不等于真实日历校验”“回滚当前事务不会清空旧日志”。工程增加非负整数价格和非空借阅人的业务约束。已有库拒绝初始化，普通查询不自动创建新库。

验证：node scripts/verify-javascript-project.mjs（更新归档加--build）；node scripts/verify-programming-depth.mjs javascript --all通过52节208项参考执行、104项错误起始代码。python scripts/verify-sql-library.py（更新归档加--build）检查7种失败事务、同价更新、零借阅报表、关闭进程后持久化、原库保护、引号/分号和末尾注释；node scripts/verify-programming-depth.mjs sql --all通过46节184项参考执行、92项错误起始代码。主网站已逐课核对两科四步页面与三个视口宽度。

机器记录：output/javascript-project-verification-20261115.json、output/sql-library-verification-20261115.json。资料核对：[HTML Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html)、[Node ES模块](https://nodejs.org/api/esm.html)、[SQLite外键](https://www.sqlite.org/foreignkeys.html)、[SQLite事务](https://www.sqlite.org/lang_transaction.html)。本次只在本地修改，未公开部署。
