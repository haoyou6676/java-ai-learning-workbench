import {textbookTopic as t} from './course-authoring.js';

export const platformPractice = {
 kotlin: [['把规则作为参数', [t(
  ['Kotlin · 高阶函数与 Lambda','https://kotlinlang.org/docs/lambdas.html'],
  '让一个统计函数接收不同的筛选规则','写一个接收函数参数的统计器，用两条规则得到不同结果。',[
   '有些计算步骤相同，只有筛选条件改变。可以把条件作为参数传进去，统计函数只负责选出符合条件的记录并求和。',
   '在 Kotlin 中，(Int) -> Boolean 表示接收一个整数并返回真假的函数。大括号里的 it 代表本次收到的整数。',
   '调用处的规则应该读起来像业务要求。需要复用或解释规则时，可以给它命名；对空列表则应当自然得到零。'
  ],
  'fun total(values: List<Int>, include: (Int) -> Boolean): Int {\n    return values.filter(include).sum()\n}\nfun main() {\n    val minutes = listOf(10, 15, 25, -5)\n    println(total(minutes) { it >= 20 })\n    println(total(minutes) { it > 0 })\n    println(total(emptyList()) { it > 0 })\n}',
  '25\n50\n0',
  [['(Int) -> Boolean','类型为从一个整数得到真假值的函数。'],['filter(include)','逐项调用传入规则，保留返回 true 的项。'],['it','只有一个参数时，Lambda 默认参数名。']],
  ['想统计 15 分钟及以上，应该传什么规则？','{ it >= 15 }','{ it > 15 }','{ it <= 15 }','规定包含 15，应写大于或等于。'],
  ['让第一条规则包括 15 分钟。','it >= 20','it >= 15','40\n50\n0'],
  ['修复统计没有采用调用方规则的问题。','values.filter(include).sum()','values.sum()'],
  ['写 countMatching 统计满足规则的条数，数出 -2、1、8 中的正数。','fun countMatching(values: List<Int>, include: (Int) -> Boolean): Int = values.count(include)\nfun main() { println(countMatching(listOf(-2, 1, 8)) { it > 0 }) }','2'],
 )]]],
 swift: [['对象的持有关系', [t(
  ['The Swift Programming Language · ARC','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/'],
  '让观察引用随对象释放变成空值','用 weak 观察当前文档，比较对象释放前后的引用。',[
   'Swift 类实例通常由强引用保持存活。把对象交给另一个普通的变量时，两份强引用都可以保持它存在。',
   'weak 可以观察对象但不延长它的寿命。对象释放后，Swift 会自动把弱引用设为 nil，因此它必须是可选值。',
   '例题通过一个强引用维持当前文档，查看时先检查可选值。若把观察者的引用写成普通强引用，清空原变量后对象仍可能存活。'
  ],
  'final class Document {\n    let title: String\n    init(_ title: String) { self.title = title }\n}\nfinal class Preview {\n    weak var document: Document?\n}\nvar active: Document? = Document("Review")\nlet panel = Preview()\npanel.document = active\nprint(panel.document?.title ?? "empty")\nactive = nil\nprint(panel.document?.title ?? "empty")',
  'Review\nempty',
  [['weak','观察类实例，释放时自动置为 nil。'],['强引用','持有实例，会延长其寿命。'],['??','对象不可用时提供备用值。']],
  ['只剩弱引用时，实例能由该引用继续维持吗？','不能，实例释放后弱引用变为 nil','能，弱引用会转成强引用','能，直到程序退出','弱引用本身不持有对象。'],
  ['将初始文档的标题改成 Practice。','Document("Review")','Document("Practice")','Practice\nempty'],
  ['修复预览面板意外维持文档生存的问题。','weak var document','var document'],
  ['编写只观察一个 Session 的 Tracker：清空 Session 的强引用后打印 closed。','final class Session {}\nfinal class Tracker { weak var session: Session? }\nvar session: Session? = Session()\nlet tracker = Tracker()\ntracker.session = session\nsession = nil\nprint(tracker.session == nil ? "closed" : "open")','closed'],
 )]]],
 dart: [['复用小块对象行为', [t(
  ['Dart · Mixins','https://dart.dev/language/mixins'],
  '给不同类加上共同的显示规则','用 mixin 提供标签行为，让各类保留不同数据。',[
   '有时两个类需要同一种行为，例如把一段名字包装成屏幕标签，但它们不适合用同一个父类表示。',
   'mixin 可以为使用者提供公共方法。例题要求类实现 title getter，包装标签的规则在 mixin 中实现一次。',
   '使用 with 引入行为。新增一个类时只需提供符合约定的数据。不要为了复用几行代码，把彼此无关的数据也强行归在同一类型。'
  ],
  'mixin Labelled {\n  String get title;\n  String label() => "[$title]";\n}\nclass Course with Labelled {\n  @override\n  final String title;\n  Course(this.title);\n}\nclass Shortcut with Labelled {\n  @override\n  String get title => "Home";\n}\nvoid main() {\n  print(Course("Algorithms").label());\n  print(Shortcut().label());\n}',
  '[Algorithms]\n[Home]',
  [['mixin','定义可重复使用的一组成员。'],['with','把 mixin 的行为加入类。'],['getter','读取由类提供的属性。']],
  ['不实现 title 的类直接使用这个 mixin 会怎样？','具体类必须补齐 title','标签会固定为空','编译器会自动使用类名','mixin 的抽象成员需要具体实现。'],
  ['把第二个类的标题改成 Review。','=> "Home"','=> "Review"','[Algorithms]\n[Review]'],
  ['修复所有标签都变成相同内容的问题。','"[$title]"','"[Untitled]"'],
  ['写一个带抽象 points 的 mixin，给分数增加统一可读单位。','mixin ScoreText {\n  int get points;\n  String display() => "$points pts";\n}\nclass Badge with ScoreText {\n  @override\n  final int points;\n  Badge(this.points);\n}\nvoid main() => print(Badge(8).display());','8 pts'],
 )]]],
 flutter: [['把页面状态交给独立对象', [t(
  ['Flutter · Simple app state management','https://docs.flutter.dev/data-and-backend/state-mgmt/simple'],
  '让界面监听学习计数的改变','用 ChangeNotifier 和 ListenableBuilder 刷新同一个计数。',[
   '页面需要共享的数据可以放进单独对象，界面用当前值渲染。更新状态时，由这个对象发出变化提醒。',
   '例题让计数对象继承 ChangeNotifier。按一次按钮，increment 先修改数值，再调用 notifyListeners，页面中监听计数的部分重新渲染。',
   '创建计数对象的页面拥有它，退出时用 dispose 回收。若对象由更上层传入，销毁通常应由创建它的上层负责。'
  ],
  'import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: StudyPage()));\nclass Count extends ChangeNotifier {\n  int value = 0;\n  void increment() { value++; notifyListeners(); }\n}\nclass StudyPage extends StatefulWidget {\n  const StudyPage({super.key});\n  @override\n  State<StudyPage> createState() => _StudyPageState();\n}\nclass _StudyPageState extends State<StudyPage> {\n  final count = Count();\n  @override\n  void dispose() { count.dispose(); super.dispose(); }\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: ListenableBuilder(listenable: count, builder: (context, child) => Text("Count: \${count.value}")),\n    floatingActionButton: FloatingActionButton(onPressed: count.increment, child: const Icon(Icons.add)),\n  );\n}',
  '页面先显示 Count: 0，按一次加号以后显示 Count: 1。',
  [['ChangeNotifier','维护监听者并通知变化。'],['notifyListeners','通知依赖此状态的界面。'],['ListenableBuilder','收到通知时重建其包住的小部件。']],
  ['只增加 value，忘记调用 notifyListeners，会怎样？','数据已变化，监听部分可能仍显示旧值','value 不会增加','按钮自动消失','更新数据和通知界面是两步。'],
  ['把计数初始值设为 2。','int value = 0','int value = 2','页面先显示 Count: 2，按一次加号以后显示 Count: 3。'],
  ['修复没有通知界面刷新。','value++; notifyListeners();','value++;'],
  ['把计数对象换成名为 Minutes 的对象，按按钮每次增加 5 分钟。','import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: MinutePage()));\nclass Minutes extends ChangeNotifier {\n  int value = 0;\n  void add() { value += 5; notifyListeners(); }\n}\nclass MinutePage extends StatefulWidget {\n  const MinutePage({super.key});\n  @override\n  State<MinutePage> createState() => _MinutePageState();\n}\nclass _MinutePageState extends State<MinutePage> {\n  final minutes = Minutes();\n  @override\n  void dispose() { minutes.dispose(); super.dispose(); }\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: ListenableBuilder(listenable: minutes, builder: (context, child) => Text("\${minutes.value} min")),\n    floatingActionButton: FloatingActionButton(onPressed: minutes.add, child: const Icon(Icons.add)),\n  );\n}','连续按两次后显示 10 min。'],
 )]]],
 docker: [['控制镜像构建输入', [t(
  ['Docker · Build context','https://docs.docker.com/build/concepts/context/'],
  '让镜像只得到它真正需要的文件','在本地沙盒检查 COPY 的范围，并用 .dockerignore 排除临时记录。',[
   'docker build 最后接收一个构建目录。COPY 能从这个目录提供的内容读取文件。如果写 COPY .，会把未排除的文件一起放进镜像。',
   '这个实验在空目录放一份 app.txt 和一份 scratch.txt，并用 .dockerignore 排除 scratch.txt。构建后按名字核对容器内部只看到 app.txt。',
   '项目发布前应检查实际进入镜像的内容。这个练习用普通假数据演示，真实凭据应由应用的运行环境或构建的专用凭据机制提供。'
  ],
  'FROM busybox:1.36.1\nWORKDIR /lesson\nCOPY . /lesson/\nCMD ["ls", "-1", "/lesson"]',
  '使用提供的配套文件，运行镜像只输出 app.txt。',
  [['构建上下文','构建时可读的文件集合。'],['COPY','把上下文中的文件加入镜像。'],['.dockerignore','从构建上下文排除匹配的文件。']],
  ['想让构建上下文不包含 scratch.txt，把规则写在哪里？','构建目录的 .dockerignore','运行命令的终端标题','容器内新建的 README','Docker 准备上下文时会先应用排除规则。'],
  ['修改容器默认命令为读取 app.txt，预期打印配套文件里的文字。','["ls", "-1", "/lesson"]','["cat", "/lesson/app.txt"]','输出 study notes。'],
  ['修复仅复制了已经排除的临时文件导致构建失败。','COPY . /lesson/','COPY scratch.txt /lesson/'],
  ['只复制 app.txt，执行默认命令核对应用文件存在。','FROM busybox:1.36.1\nWORKDIR /lesson\nCOPY app.txt .\nCMD ["ls", "-1", "/lesson"]','输出 app.txt。'],
 )]]],
 git: [['整理个人分支的提交', [t(
  ['Pro Git · Rebasing','https://git-scm.com/book/en/v2/Git-Branching-Rebasing'],
  '把个人分支的修改接到最新基线上','在临时仓库练习 rebase，并验证自己的修改与主分支修改都在。',[
   '从旧版本分出个人分支后，主分支还会继续向前。变基会把个人分支上的提交重新应用到指定的新起点。',
   '这个实验让两个分支各增加一个文件。变基后检查 main 是当前提交的祖先，再打开两个文件确认内容都保留。',
   '重新生成的提交编号一般会变。这里处理的是独立实验中尚未分享的分支。已由别人基于它工作的分支，应先和协作者约定处理方式。'
  ],
  'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\ngit commit --allow-empty -qm base\ngit switch -qc notes\nprintf "draft\\n" > personal.txt\ngit add personal.txt\ngit commit -qm notes\ngit switch -q main\nprintf "published\\n" > shared.txt\ngit add shared.txt\ngit commit -qm shared\ngit switch -q notes\ngit rebase -q main\ngit merge-base --is-ancestor main HEAD\ncat shared.txt personal.txt',
  'published\ndraft',
  [['git rebase','把当前分支的提交重新应用到新起点。'],['祖先提交','顺着提交历史向前可以找到的提交。'],['HEAD','当前工作目录对应的提交。']],
  ['个人分支的提交重新应用后，原提交编号一定保持相同吗？','不会，提交的父节点变化会产生新编号','一定一样，因为文件名没变','编号由分支名决定','提交编号与它的内容和父提交有关。'],
  ['把个人文件内容换成 checklist。','"draft\\n"','"checklist\\n"','published\nchecklist'],
  ['修复忘记把个人分支接到最新主线的问题。','git rebase -q main','git status --short'],
  ['用一个新临时仓库复现变基，最后输出当前提交的标题。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\ngit commit --allow-empty -qm base\ngit switch -qc review\nprintf "notes\\n" > review.txt\ngit add review.txt\ngit commit -qm check\ngit switch -q main\ngit commit --allow-empty -qm release\ngit switch -q review\ngit rebase -q main\ngit merge-base --is-ancestor main HEAD\ngit log -1 --format=%s','check'],
 )]]],
 linux: [['后台任务与失败汇总', [t(
  ['GNU Bash · Job Control Builtins','https://www.gnu.org/software/bash/manual/html_node/Job-Control-Builtins.html'],
  '等待后台任务并保留各自的退出码','分别等待两项后台任务，区分全部完成和全部成功。',[
   '在命令后面加 & 会让 shell 继续往下执行，后台任务可能还没结束。启动后用 $! 记录该任务的进程编号。',
   '用 wait 和进程编号一起检查指定任务。示例放两个立即结束的子任务，一个返回 0，一个返回 3，最终能看见谁失败。',
   '程序需要在写汇总前确认所需任务都已结束。只写 wait 而不指定编号会等所有任务，却不能据此读出每个任务各自的失败原因。'
  ],
  'set -eu\n(exit 0) &\nfirst=$!\n(exit 3) &\nsecond=$!\nstatus_first=0\nstatus_second=0\nwait "$first" || status_first=$?\nwait "$second" || status_second=$?\nprintf "%s %s\\n" "$status_first" "$status_second"',
  '0 3',
  [['&','让这一项命令在后台执行。'],['$!','读取最近启动的后台任务编号。'],['wait','等待指定任务，并返回它的退出状态。']],
  ['程序打印 0 3，可以判断什么？','第一项成功、第二项没有成功','两个任务都成功','两个任务还都在运行','带编号的 wait 返回对应任务的状态。'],
  ['第二项改为成功后，核对两个状态。','(exit 3)','(exit 0)','0 0'],
  ['修复只等待第一项而忽略另一项状态的问题。','wait "$second" || status_second=$?','wait "$first" || status_second=$?'],
  ['在后台运行一个以 7 结束的检查，输出状态而且最终打印 checked。','set -eu\n(exit 7) &\njob=$!\nstatus=0\nwait "$job" || status=$?\nprintf "%s\\n" "$status"\nprintf "checked\\n"','7\nchecked'],
 )]]],
 'software-testing': [['替换当前代码实际使用的依赖', [t(
  ['Python · Where to patch','https://docs.python.org/3/library/unittest.mock.html#where-to-patch'],
  '在正确的位置替换读数函数','用 patch 替换调用处保存的名字，确认退出后原函数恢复。',[
   '两个名字可以暂时引用同一个函数。只替换名字 A 时，早先赋值的名字 B 仍可能引用旧函数。',
   '例题将 read_data 保存到 current_reader，report 使用 current_reader。测试需要替换 report 实际读取的名字，结果才会变成 demo。',
   'patch 提供的 with 代码块结束后原名称会恢复。跨模块测试同理，先找被测函数从哪个模块查找名字。'
  ],
  'from unittest.mock import patch\n\ndef read_data():\n    return "actual"\n\ncurrent_reader = read_data\n\ndef report():\n    return current_reader().upper()\n\nwith patch("__main__.current_reader", return_value="demo") as replacement:\n    print(report())\n    replacement.assert_called_once_with()\nprint(report())',
  'DEMO\nACTUAL',
  [['patch','暂时替换指定位置的名字。'],['调用处','被测代码真正查找依赖的位置。'],['assert_called_once_with','核对调用次数与参数。']],
  ['仅替换 read_data 后，report 会使用替身吗？','不会，它使用已保存的 current_reader','会，两个名字总是同步','会，patch 会替换当前文件的全部函数','应在实际查找名字的位置替换。'],
  ['把测试替身的结果换成 ready。','return_value="demo"','return_value="ready"','READY\nACTUAL'],
  ['修复替换了原始函数却遗漏调用处别名的问题。','"__main__.current_reader"','"__main__.read_data"'],
  ['在独立脚本暂时替换 count_now，让两次读数分别为 5 和恢复后的 2。','from unittest.mock import patch\n\ndef count_now():\n    return 2\n\ndef read():\n    return count_now()\n\nwith patch("__main__.count_now", return_value=5):\n    print(read())\nprint(read())','5\n2'],
 )]]],
};

const dockerContext = platformPractice.docker[0][1][0];
dockerContext.sourceFile = 'Dockerfile';
dockerContext.supportFiles = [['.dockerignore','scratch.txt\nDockerfile\n.dockerignore\n'],['app.txt','study notes\n'],['scratch.txt','temporary note\n']];
dockerContext.lab.steps = [
 '在空目录把代码存为 Dockerfile，并按本课配套文件原样创建 .dockerignore、app.txt、scratch.txt。',
 '运行 docker build -t study-context-demo .，再运行 docker run --rm study-context-demo，核对输出。',
 '移除 .dockerignore 中的 scratch.txt 规则后重新构建并对照输出，验证临时文件何时进入镜像。',
];
