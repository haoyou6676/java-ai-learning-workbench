import {textbookTopic as t} from './course-authoring.js';
export const mobileCompletion = {
 kotlin: [['类型检查与集合建模',[
  t(['Kotlin · Type checks and casts','https://kotlinlang.org/docs/typecasts.html'],'判断对象类型之后再取专属信息','用 is、as? 区分可用对象、缺失对象和其他类型。',[
   '从外部收到 Any? 时，只知道它可能存着各种对象，也可能是 null。先判断实际类型，再使用该类型特有的方法。',
   'is 判断成立后，Kotlin 能在该分支把稳定的变量视为更具体的类型。as? 在类型不匹配时返回 null，可和 Elvis 表达式配合。',
   '示例对文字打印长度，对数字打印其值，对 null 打印 missing。直接强转不适合还没有验证类型的输入。'
  ],'fun show(value: Any?): String = when (value) {\n    is String -> "text:" + value.length\n    is Int -> "int:" + value\n    else -> "missing"\n}\nfun main() {\n    val values = listOf("study", 4, null)\n    for (value in values) println(show(value))\n    println((values[1] as? String) ?: "not text")\n}','text:5\nint:4\nmissing\nnot text',
  [['is','判断对象是否具有目标类型。'],['智能转换','类型判断后自动应用更具体的类型。'],['as?','安全转换，类型不一致时返回 null。']],
  ['对整数执行 as? String 会怎样？','返回 null','自动变成字符串','在运行时一定崩溃','as? 检查类型，不转换数值含义。'],
  ['把 study 换成 book。','"study", 4','"book", 4','text:4\nint:4\nmissing\nnot text'],
  ['修复把安全转换错写成强制转换。','as? String','as String'],
  ['从 [1, "read", null, "code"] 中取出字符串，打印总长度。','fun main() {\n    val values: List<Any?> = listOf(1, "read", null, "code")\n    println(values.mapNotNull { it as? String }.sumOf { it.length })\n}','8']),
  t(['Kotlin · Grouping','https://kotlinlang.org/docs/collection-grouping.html'],'对每类记录求条数','先选出可用记录，再按组计数，输出稳定顺序。',[
   '按类别统计时，分类键决定每条记录归到哪里。本例只统计已完成任务，再用 groupingBy 配合 eachCount 按科目计数。',
   '统计结果是 Map，键是科目。为便于对照输出，最后按键排序。过滤规则和分组规则分别写清楚。',
   '某科目没有已完成记录就不会出现。需要展示零项时，应另用完整科目名单提供默认值。'
  ],'data class Task(val subject: String, val done: Boolean)\nfun main() {\n    val rows = listOf(Task("math", true), Task("code", true), Task("code", false), Task("math", true))\n    val counts = rows.filter { it.done }.groupingBy { it.subject }.eachCount().toSortedMap()\n    for ((subject, count) in counts) println("$subject $count")\n}','code 1\nmath 2',
  [['groupingBy','定义每项所属分组。'],['eachCount','求各组成员的总数。'],['toSortedMap','按键排序后遍历。']],
  ['code 的第二项未完成，结果会怎样？','code 计数仍为 1','code 计数增至 2','所有 code 项被清除','只排除未完成的那一项。'],
  ['把 code 的未完成记录改为已完成。','Task("code", false)','Task("code", true)','code 2\nmath 2'],
  ['修复把未完成项也统计进来的问题。','.filter { it.done }',''],
  ['对 red、blue、red 求各名字的出现次数，按名字打印。','fun main() {\n val counts = listOf("red", "blue", "red").groupingBy { it }.eachCount().toSortedMap()\n for ((name, count) in counts) println("$name $count")\n}','blue 1\nred 2']),
 ]]],
 dart: [['值相等与异步错误',[
  t(['Dart · Operators','https://dart.dev/language/operators'],'用相等规则让集合识别重复对象','为编号对象实现 == 与 hashCode，比较去重前后的数量。',[
   '两个单独创建的对象可代表同一个编号。决定业务相等时，应按稳定字段比较，而不是只看它们是不是同一实例。',
   '同时实现 == 和 hashCode。两个相等对象必须具有同样的哈希值。本例将编号相同的两个 Tag 放进 Set，最后只保留一份。',
   '参与相等判断的字段若在加入集合后改变，查找结果可能失效。示例用 final 保存编号。'
  ],'class Tag {\n  final int id;\n  Tag(this.id);\n  @override\n  bool operator ==(Object other) => other is Tag && other.id == id;\n  @override\n  int get hashCode => id.hashCode;\n}\nvoid main() {\n  final tags = {Tag(1), Tag(1), Tag(2)};\n  print(tags.length);\n  print(tags.contains(Tag(1)));\n}','2\ntrue',
  [['operator ==','定义两个对象何时被认为相等。'],['hashCode','给哈希集合提供定位用的值。'],['Set','按相等规则保留唯一成员。']],
  ['为什么相等的两项必须有相同哈希值？','集合用哈希找到可能相同的成员','哈希必须等于存入位置','相等项必须是同一个变量','对应的候选位置应该一致。'],
  ['把最后一个编号也改为 1。','Tag(2)}','Tag(1)}','1\ntrue'],
  ['修复只按实例身份比较编号对象的问题。','other is Tag && other.id == id','identical(this, other)'],
  ['建一个按房间名去重的 Room 集合，核对重复名称只留下一个。','class Room {\n  final String name;\n  Room(this.name);\n  @override\n  bool operator ==(Object other) => other is Room && other.name == name;\n  @override\n  int get hashCode => name.hashCode;\n}\nvoid main() => print({Room("A"), Room("A")}.length);','1']),
  t(['Dart · Async await','https://dart.dev/libraries/async/async-await'],'用 try 和 finally 给异步任务完整收尾','观察正常结果、预期失败和最终清理的输出顺序。',[
   'await 等待 Future 完成，任务失败时也会把异常传给当前函数。把等待放进 try，调用方就能在一处处理这次任务的结果。',
   '本例用 FormatException 表示无效输入。成功时返回数值，失败时打印提示。不管走哪个分支，finally 都用于收尾。',
   '只捕获当前层能解释的异常。界面中可把 finally 用于结束加载状态，实际释放的资源应由取得资源的一方管理。'
  ],'Future<int> read(String value) async => int.parse(value);\nFuture<void> show(String value) async {\n  try {\n    print(await read(value));\n  } on FormatException {\n    print("bad number");\n  } finally {\n    print("finished");\n  }\n}\nFuture<void> main() async {\n  await show("8");\n  await show("abc");\n}','8\nfinished\nbad number\nfinished',
  [['await','等待任务结果，失败时在此抛出异常。'],['on','按异常类型选择处理分支。'],['finally','无论成功或失败都执行。']],
  ['finally 会在 read 失败时执行吗？','会，处理完可识别失败后执行','不会，任务已结束','只在下一次读取时执行','finally 负责共同的收尾逻辑。'],
  ['把成功输入改为 12。','show("8")','show("12")','12\nfinished\nbad number\nfinished'],
  ['修复失败时没有收尾提示的问题。','} finally {\n    print("finished");\n  }','}\n  if (value == "8") print("finished");'],
  ['等待一次返回 6 的任务和一次失败的任务，并在两次结束时各输出 done。','Future<void> check(Future<int> task) async {\n  try { print(await task); }\n  on StateError { print("error"); }\n  finally { print("done"); }\n}\nFuture<void> main() async {\n  await check(Future.value(6));\n  await check(Future.error(StateError("demo")));\n}','6\ndone\nerror\ndone']),
 ]]],
 flutter: [['空列表和任务编辑',[
  t(['Flutter · Lists','https://docs.flutter.dev/cookbook/lists/basic-list'],'让空学习清单也有明确入口','使用条件渲染表现空列表、现有任务和按钮动作。',[
   '视图应解释当前状态。没任务时在主体里显示 empty 文案，有任务时显示相同容器里的列表。',
   '本例由状态持有任务数组。点 Add 后通过 setState 添加一项，框架重新 build，界面进入列表分支。',
   '临时演示的清单保存在内存中。真实项目还需要读写持久化数据，并考虑加载和错误状态。'
  ],'import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: Tasks()));\nclass Tasks extends StatefulWidget {\n  const Tasks({super.key});\n  @override State<Tasks> createState() => _TasksState();\n}\nclass _TasksState extends State<Tasks> {\n  final items = <String>[];\n  @override Widget build(BuildContext context) => Scaffold(\n    body: items.isEmpty ? const Center(child: Text("No tasks yet")) : ListView(children: items.map((title) => ListTile(title: Text(title))).toList()),\n    floatingActionButton: FloatingActionButton(onPressed: () => setState(() => items.add("Review")), child: const Text("Add")),\n  );\n}','初始显示 No tasks yet，点 Add 后显示 Review。',
  [['isEmpty','检查当前列表有没有元素。'],['setState','提交变化，安排界面重建。'],['ListTile','提供一行常用列表布局。']],
  ['空白提示应该在添加一项后继续出现吗？','应由任务列表替代','应始终保留','由字体大小决定','界面取决于当前列表状态。'],
  ['将添加的任务名改为 Practice。','items.add("Review")','items.add("Practice")','点 Add 后显示 Practice。'],
  ['修复视图条件写反导致列表和空状态颠倒。','body: items.isEmpty','body: items.isNotEmpty'],
  ['为已有一项的清单增加 Clear 按钮，点击后退回空状态。','import "package:flutter/material.dart";\nvoid main() => runApp(MaterialApp(home: StatefulBuilder(builder: (context, update) => const ClearList())));\nclass ClearList extends StatefulWidget {\n const ClearList({super.key});\n @override State<ClearList> createState() => _ClearListState();\n}\nclass _ClearListState extends State<ClearList> {\n final items = ["Review"];\n @override Widget build(BuildContext context) => Scaffold(body: Column(children: [\n  Text(items.isEmpty ? "No tasks yet" : items.first),\n  TextButton(onPressed: () => setState(items.clear), child: const Text("Clear")),\n ]));\n}','点击 Clear 后显示 No tasks yet。']),
  t(['Flutter · SnackBar','https://docs.flutter.dev/cookbook/design/snackbars'],'向用户确认一项任务已经保存','在页面内提交一次操作，并用简短消息确认操作结果。',[
   '用户点击保存后应立即看到明确反馈。SnackBar 可以提示一件刚完成的事情，文本尽量短。',
   'ScaffoldMessenger 根据当前上下文找到负责显示消息的 Scaffold。本例点击按钮出现 Saved，而按钮仍可使用。',
   '重要错误应该在对应字段或页面中显示并允许修正。短暂提示适合确认已完成动作。'
  ],'import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: SavePage()));\nclass SavePage extends StatelessWidget {\n  const SavePage({super.key});\n  @override Widget build(BuildContext context) => Scaffold(\n    body: Center(child: FilledButton(\n      onPressed: () => ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Saved"))),\n      child: const Text("Save"),\n    )),\n  );\n}','点 Save 后页面短暂显示 Saved。',
  [['SnackBar','显示一条附属于页面的短消息。'],['ScaffoldMessenger','找到所在页面并展示消息。'],['BuildContext','提供组件所在的位置关系。']],
  ['哪里适合显示会短时间消失的消息？','确认刚完成的保存','长期展示输入错误的原因','详细说明多条错误边界','不需要用户记住的短反馈可以消失。'],
  ['把反馈改为 Draft saved。','Text("Saved")','Text("Draft saved")','点 Save 后显示 Draft saved。'],
  ['修复点击按钮却未调用反馈的问题。','() => ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Saved")))','() {}'],
  ['写一个选择按钮，按下显示 Selected，保留原按钮。','import "package:flutter/material.dart";\nvoid main() => runApp(MaterialApp(home: Scaffold(body: Builder(builder: (context) => Center(child: TextButton(\n onPressed: () => ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Selected"))),\n child: const Text("Select"),\n))))));','点 Select 后出现 Selected。']),
 ]]],
};
