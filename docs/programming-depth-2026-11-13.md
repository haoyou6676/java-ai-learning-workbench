# 编程课程细讲记录

2026-11-13。本轮依据“不要固定36课，把知识点讲细、讲好”调整六门近期新增课程，保留现有四步学习与页面位置。只修改本地，不提交、不推送、不发布。

## 内容安排

课时按内容需要安排，不再要求每门36课、每章3课。原216课的ID、相对顺序、示例及三项编程任务保留；在适合的位置插入70节细讲，并为六科最初的54节入门课各补充两段具体解释。没有把所有原课宣称为重新编写，也不以课数代替教学质量。

| 科目 | 原课数 | 插入细讲 | 现课数 | 主要补足内容 |
| --- | ---: | ---: | ---: | --- |
| Python | 36 | 12 | 48 | 文本与数字、切片边界、短路、循环控制、别名与复制、参数与返回、缺失键、嵌套复制、默认参数、闭包绑定、具体异常、文本文件边界 |
| C语言 | 36 | 14 | 50 | 浮点除法、逻辑条件、循环控制、数组容量、值与地址、指针有效性、字符串容量、尾后指针、realloc所有权、结构体复制、流状态、声明与定义、尺寸与下标、链表头 |
| JavaScript | 36 | 12 | 48 | const绑定、转换、假值与缺失、数组修改、返回路径、循环作用域、this绑定、reduce初值、对象复制、JSON验证、微任务顺序、并发结果 |
| SQL | 36 | 10 | 46 | 条件分组、稳定分页、COUNT口径、WHERE与HAVING、连接行数、修改范围、NULL逻辑、左连接过滤、窗口帧、联合索引 |
| TypeScript | 36 | 10 | 46 | 类型擦除、字面量扩大、数组缺失、结构兼容、可选字段、运行时验证、结果联合、泛型关系、键值类型、只读边界 |
| Go | 36 | 12 | 48 | 零值与转换、数组与切片、多返回值、map存在性、方法集、接口中的nil、defer参数、append容量、Reader与EOF、任务等待、通道协议、协作取消 |
| 六门合计 | 216 | 70 | 286 | 四阶段、每科12章，章节课数随内容变化 |

Java保留24章74课，七门合计360课。TypeScript继续以JavaScript为先修；范围是语言基础、核心知识、常用工具与工程起步，不代表所有框架或行业生态。

新增每课包含：目标、六段具体讲解、完整示例与输出、术语与代码拆解、三选一概念题、修改练习、纠错练习、空白独立任务、提示和参考资料。讲解先解释对象与问题，再跟踪示例、说明边界和易错点。C纠错起始代码避免通过真实越界或已释放指针读取来教学；Go并发结果不依赖随机输出顺序。

## 接入与旧记录

`dist/programming-depth.js`保存新增细讲与入门补充，`dist/programming-courses.js`在原课旁插入，继续复用既有渲染、判题与目录。原课如`python-9`不随新位置改名，新课使用`python-focus-...`等独立ID。首页和学院入口显示实际课数，删除统一36课的描述，未调整首页背景或布局。

旧进度原先只有数组下标，直接插入新课会让草稿与完成状态错位。因此在学习页与学院进度卡共用`dist/course-progress.js`：旧数组先对应原课ID，新保存记录包含`lessonIds`，再按当前目录恢复。新增课保持未学；旧九课、旧36课，以及带ID的新记录均有恢复验证。Java存储键保持独立。新增课程会使总完成百分比按新的总课数计算，已有完成项仍保留。

未增加数据库迁移或跨设备同步。固定课程草稿继续保存在当前浏览器，沿用原有输入清洗与失败反馈。

## 本轮验证

- `node scripts/verify-programming-depth.mjs`：70节细讲的280项参考用例、140项起始代码检查通过。覆盖示例与三个编程任务，检查真实编译/运行结果及判题要求；相同语言、代码和输入的重复用例复用本轮执行结果。起始代码须失败或产生不同结果，避免练习一打开就已完成。
- 本机Python为3.14.3；C用Zig 0.13.0所带编译器，指定C11与警告；Node为26.2.0；TypeScript真实5.6.2以strict、ES2020、CommonJS编译；Go为1.23.2，构建关闭模块下载。SQL使用Python标准库SQLite独立内存数据库。
- `npm test`全套通过。课程检查不再要求统一36课和每章3课，改为检查实际章节归属、原ID相对顺序、逐课来源、细讲结构及按ID恢复。Python、JavaScript、SQL全部142课的568项参考程序在该检查中实际运行通过；导图覆盖新增正文，未纳入练习答案。
- 对照本轮修改前快照，216节原课的标题、原正文前缀、示例、输出、概念题、修改题、纠错题和独立任务保持，见`output/programming-depth-preservation-20261113.json`。
- 浏览器覆盖全部70节新课与12节首尾旧课的四步渲染；六科分别完成一节新课的概念题、三项练习和草稿恢复；旧九课记录保持对应，新增课不继承错误完成状态，Java数据不受影响。另查课程切换、SQL数据说明、学院搜索、五种宽度及昼夜模式，未发现页面脚本异常或整页横向溢出。
- 浏览器运行按钮使用隔离响应检查请求与页面流程，没有把模拟响应当作真实程序执行；程序真实执行以本地编译器检查为准。本轮没有批量调用远端Wandbox或付费模型。
- `npm run build`成功，144个公开资源；`node scripts/start-local.mjs --check`确认本地服务及学习空间可访问。

证据：`output/programming-depth-runtime-20261113.log`、`output/programming-depth-tests-20261113.log`、`output/programming-depth-20261113-browser.json`；浏览器检查脚本为`output/programming-depth-browser.test.mjs`，可重跑的程序检查脚本为`scripts/verify-programming-depth.mjs`。

本机验证不等于所有远端目标版本均逐题验证，也不等于学生学习效果已获证实。正式教学效果仍需实际试用、独立任务与后续复检。

## 技术参考

例子与讲解为本平台编排，技术边界核对主资料：

- [Python 3.12教程](https://docs.python.org/3.12/tutorial/)、[函数与控制流](https://docs.python.org/3.12/tutorial/controlflow.html)。
- [C11委员会公开草案N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)，不将公开草案称为正式出版的ISO标准。
- [MDN Promise使用](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)、[reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)。
- [SQLite SELECT](https://www.sqlite.org/lang_select.html)、[窗口函数](https://www.sqlite.org/windowfunctions.html)、[查询计划](https://www.sqlite.org/queryplanner.html)。
- [TypeScript类型收窄](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[泛型](https://www.typescriptlang.org/docs/handbook/2/generics.html)、[结构兼容](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)、[可选属性精确检查](https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html)、[下标缺失检查](https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html)。
- [Effective Go](https://go.dev/doc/effective_go)、[接口nil常见问题](https://go.dev/doc/faq#nil_error)、[Go 1.22循环变量变化](https://go.dev/doc/go1.22)、[io.Reader契约](https://pkg.go.dev/io#Reader)。
