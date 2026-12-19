import {textbookTopic as t} from './course-authoring.js';
const kotlinSeq=['Kotlin · Sequences','https://kotlinlang.org/docs/sequences.html'];
const kotlinClasses=['Kotlin · 数据类','https://kotlinlang.org/docs/data-classes.html'];
const swiftColl=['The Swift Programming Language · 集合','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/collectiontypes/'];
const swiftEnum=['The Swift Programming Language · 枚举','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/enumerations/'];
const dartExt=['Dart · 扩展方法','https://dart.dev/language/extension-methods'];
const dartAsync=['Dart · Future 与异步库','https://dart.dev/libraries/dart-async'];
const flutterLayout=['Flutter · 布局约束','https://docs.flutter.dev/ui/layout/constraints'];
const flutterLabels=['Flutter · 无障碍','https://docs.flutter.dev/ui/accessibility'];

export const mobileExtensions={
 kotlin: [['集合求值与状态更新',[
  t(kotlinSeq,'只计算需要的几个元素','用 Sequence 验证处理没有跑完整个列表。',[
   '列表的 map 通常先为每个元素算出结果，再做 take。Sequence 会延迟处理，到真正读取结果时才逐项运行变换。',
   '例题只取前两个结果。计数变量记录变换实际运行多少次，可直接观察两次计算就满足了这道题。',
   '延迟序列多次读取会重新计算。若只是处理很短的列表，普通集合也足够直接，应按数据与复用方式决定。'
  ],`fun main() {
    var calls = 0
    val result = listOf(1, 2, 3, 4).asSequence()
        .map { calls++; it * 2 }.take(2).toList()
    println(result)
    println(calls)
}`,'[2, 4]\n2',
  [['asSequence','把列表当作延迟序列访问。'],['take','只读取前几个结果。'],['toList','真正消费序列并把结果存成列表。']],
  ['去掉 asSequence 后，map 运行几次？','4 次','2 次','0 次','普通列表会先完成整段 map。'],
  ['取前三项，核对计算次数。','take(2)','take(3)','[2, 4, 6]\n3'],
  ['恢复为只计算所需元素。','.asSequence()',''],
  ['从 1 到 10 的序列中找前三个偶数并打印。',`fun main() {
    val even = (1..10).asSequence().filter { it % 2 == 0 }.take(3)
    println(even.toList())
}`,'[2, 4, 6]']),
  t(kotlinClasses,'用值复制保存操作前的状态','更新记录后仍可查看旧状态。',[
   'data class 为主构造方法里的字段生成 copy 等常用方法。命名参数可以仅修改这次操作涉及的字段。',
   '例题将 done 改为 true 时创建一个新值，同时持有当前与上一个状态，便于核对操作是否成功。',
   'copy 是浅复制。字段若指向可变列表，新旧记录仍可能共用同一列表。可选择保存不变的数据，或为独立修改创建副本。'
  ],`data class Study(val title: String, val done: Boolean)
fun main() {
    val before = Study("Kotlin", false)
    val after = before.copy(done = true)
    println(before.done)
    println(after.done)
}`,'false\ntrue',
  [['data class','按字段表示值。'],['copy','构造新的外层对象。'],['done = true','仅提供要改变的字段。']],
  ['更新后 before.done 是什么？','false','true','不存在','例题新建了 after，未改旧值。'],
  ['把两条输出顺序交换。','println(before.done)\n    println(after.done)','println(after.done)\n    println(before.done)','true\nfalse'],
  ['修复新状态未标记完成的问题。','done = true','done = false'],
  ['建一个有名称与分钟数的数据类，从 15 分钟更新到 25 分钟，依次打印新旧差值和旧分钟。',`data class Record(val name: String, val minutes: Int)
fun main() {
    val old = Record("复习", 15)
    val next = old.copy(minutes = 25)
    println(next.minutes - old.minutes)
    println(old.minutes)
}`,'10\n15']),
 ]]],
 swift: [['按键统计与状态建模',[
  t(swiftColl,'把字典默认值用在计数上','统计每项活动出现次数，并按约定顺序输出。',[
   '字典适合按名称累计数据。某个名称第一次出现时，可用默认值 0 参与加法，随后将更新写入字典。',
   '用同一个名称重复处理后，结果会反映累计次数。例题按固定顺序访问两个键，避免依赖字典的遍历顺序。',
   '查询不存在的活动时，先想清缺失是否视为零。统计访问次数一般可按零显示，真实缺失数据仍应保留缺失信息。'
  ],`let records = ["read", "write", "read"]
var counts: [String: Int] = [:]
for key in records {
    counts[key, default: 0] += 1
}
print(counts["read", default: 0])
print(counts["write", default: 0])`,'2\n1',
  [['[String: Int]','用字符串映射整数。'],['default: 0','若键缺失，取初始零。'],['+= 1','让同一键的累计值增加。']],
  ['第一次遇到 read 使用什么初始值？','0','1','空字符串','default 指定缺失键的初始值。'],
  ['多加一条 write 记录。','["read", "write", "read"]','["read", "write", "read", "write"]','2\n2'],
  ['修复从 1 开始计数导致每组多算一条。','counts[key, default: 0]','counts[key, default: 1]'],
  ['统计 ["math", "art", "art"]，先打印 art 次数，再打印不存在的 music 次数。',`var counts: [String: Int] = [:]
for key in ["math", "art", "art"] {
    counts[key, default: 0] += 1
}
print(counts["art", default: 0])
print(counts["music", default: 0])`,'2\n0']),
  t(swiftEnum,'把数据加载状态一起建模','区分等待、成功有数据和失败有原因。',[
   '枚举的不同分支可以携带不同数据。等待不需要携带结果，成功记录数量，失败则保存解释。',
   '例题用 switch 分别处理三类状态。只有匹配对应分支时才取得里面的数据，降低错误地访问空结果的机会。',
   '如果增加一种新状态，应同时补齐展示逻辑。明确写出当前所有分支，可以让编译器提醒缺少处理。'
  ],`enum LoadState {
    case loading
    case done(Int)
    case failed(String)
}
func text(_ state: LoadState) -> String {
    switch state {
    case .loading: return "Loading"
    case .done(let count): return "Count: " + String(count)
    case .failed(let message): return "Error: " + message
    }
}
print(text(.done(3)))
print(text(.failed("offline")))`,'Count: 3\nError: offline',
  [['done(Int)','成功时附带记录数。'],['failed(String)','保存失败原因。'],['let count','取出关联值。']],
  ['在哪个分支可以取到成功记录数？','done','loading','failed','关联值绑定在各自的 case 上。'],
  ['把成功记录数改为 5。','.done(3)','.done(5)','Count: 5\nError: offline'],
  ['修复成功分支未使用实际记录数。','String(count)','String(0)'],
  ['用枚举表示借阅结果 accepted(日期文字) 和 denied(原因)，输出成功日与失败原因。',`enum Loan {
    case accepted(String)
    case denied(String)
}
func label(_ item: Loan) -> String {
    switch item {
    case .accepted(let due): return "Due " + due
    case .denied(let reason): return "Denied " + reason
    }
}
print(label(.accepted("Friday")))
print(label(.denied("reserved")))`,'Due Friday\nDenied reserved']),
 ]]],
 dart: [['类型扩展与异步收束',[
  t(dartExt,'把显示规则写成类型扩展','复用一个整数分钟的显示方法。',[
   '扩展方法可以给已有类型添加便于阅读的调用形式。本例不修改 int 的定义，只提供用于显示学习时长的一种写法。',
   '扩展让格式约定集中在一个位置。输出两条记录时调用同一个方法，以后改单位或文案可以统一处理。',
   '扩展选择依赖静态类型。收到尚未验证的外部数据时，先明确类型，再决定能否使用相应扩展。'
  ],`extension MinuteLabel on int {
  String renderMinutes() => "$this min";
}
void main() {
  print(15.renderMinutes());
  print(25.renderMinutes());
}`,'15 min\n25 min',
  [['extension','为已有类型提供调用语法。'],['on int','声明扩展作用于整数。'],['this','当前调用所用的值。']],
  ['当前方法写在什么类型上？','int','List','所有动态数据','on int 限定了接收者。'],
  ['把第二条时长改为 30。','25.renderMinutes()','30.renderMinutes()','15 min\n30 min'],
  ['修复格式单位误写成小时。','min"','hour"'],
  ['为 int 写成记录次数的方法，输出 3 sessions。',`extension Sessions on int {
  String report() => "$this sessions";
}
void main() {
  print(3.report());
}`,'3 sessions']),
  t(dartAsync,'等两条异步结果一起返回','并行发起任务，再按输入次序得到结果。',[
   '两项互不依赖的读取，可以先创建两个 Future，再一起等待。Future.wait 按传入任务顺序给出结果。',
   '结果顺序和完成顺序可以不同。例题第一条故意晚一点完成，输出仍然先列第一条。',
   '任一任务出错时，Future.wait 的整体结果也会失败。如果页面要保留成功的一项，需要为各任务定义独立的错误处理。'
  ],`Future<String> load(String name, int ms) async {
  await Future<void>.delayed(Duration(milliseconds: ms));
  return name;
}
Future<void> main() async {
  final result = await Future.wait([load("reading", 10), load("review", 1)]);
  print(result.join(","));
}`,'reading,review',
  [['Future','代表稍后完成的结果。'],['Future.wait','合并等待多个任务。'],['join','按结果顺序拼接文字。']],
  ['review 先完成会不会先出现在结果数组？','不会','会','运行时随机决定','结果仍按传入 Future 的顺序。'],
  ['交换两项任务的传入次序。','load("reading", 10), load("review", 1)','load("review", 1), load("reading", 10)','review,reading'],
  ['修复误把输出以空格连接。','join(",")','join(" ")'],
  ['合并两个返回整数 4 与 6 的 Future，输出它们的和 10。',`Future<void> main() async {
  final values = await Future.wait([Future.value(4), Future.value(6)]);
  print(values.reduce((a, b) => a + b));
}`,'10']),
 ]]],
 flutter: [['布局边界与可操作性',[
  t(flutterLayout,'在窄屏保住一排元素的可读性','用 Wrap 让多个标签随可用宽度换行。',[
   'Row 把孩子安排在同一行，内容多到超过可用宽度时容易溢出。多个短标签更适合使用能够换行的 Wrap。',
   '例题在狭窄容器里显示三个标签。调大或调小 width，观察元素换行位置以及行间距有无变化。',
   '测试时要考虑文字缩放。换行应帮助人继续阅读内容，避免把重要文字一律缩小来硬塞进一行。'
  ],`import 'package:flutter/material.dart';
void main() => runApp(const MaterialApp(home: Scaffold(body: Center(
  child: SizedBox(width: 130, child: Wrap(
    spacing: 8,
    runSpacing: 8,
    children: [Chip(label: Text('Read')), Chip(label: Text('Practice')), Chip(label: Text('Review'))],
  )),
))));`,'窄屏上三个标签可自动换行，标签文字仍可见。',
  [['SizedBox','给子元素明确的宽度约束。'],['Wrap','沿方向摆放，放不下时换行。'],['runSpacing','设置行与行的间距。']],
  ['想让标签自动换行，用哪个容器？','Wrap','Row','Spacer','Wrap 会生成下一行。'],
  ['增大宽度至 280，再观察布局。','width: 130','width: 280','容器变宽，一行可放更多标签。'],
  ['修复换行后各行贴得太紧。','runSpacing: 8','runSpacing: 0'],
  ['从头做一个可以换行的标签区，标签为 Plan、Build、Check，行间距 12。在窄屏检查内容。',`import 'package:flutter/material.dart';
void main() => runApp(const MaterialApp(home: Scaffold(body: Center(
  child: SizedBox(width: 120, child: Wrap(
    runSpacing: 12,
    children: [Chip(label: Text('Plan')), Chip(label: Text('Build')), Chip(label: Text('Check'))],
  )),
))));`,'三个标签能换行，换行处有间距。']),
  t(flutterLabels,'给只有图标的操作加上可读说明','用 tooltip 区分图标所代表的实际动作。',[
   '没有文字的图标可能有多种解释，纯视觉识别也无法覆盖所有人。为真实操作提供简短而准确的名称可以改善理解。',
   '例题给加号按钮设置 tooltip。悬停或长按时可看到操作名称，同时可用系统的无障碍辅助工具核对按钮描述。',
   '先用有文字的按钮处理不容易猜到的操作。使用图标时，名称应该描述会发生什么，例如新增记录，而不是图标是什么形状。'
  ],`import 'package:flutter/material.dart';
void main() => runApp(MaterialApp(home: Builder(
  builder: (context) => Scaffold(body: Center(
    child: IconButton(
      icon: const Icon(Icons.add),
      tooltip: 'Add record',
      onPressed: () => ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Record added')),
      ),
    ),
  )),
)));`,'按钮提示为 Add record，点击后出现 Record added。',
  [['IconButton','只含图标的可点击按钮。'],['tooltip','文字化描述实际操作。'],['SnackBar','显示短暂的操作反馈。']],
  ['按钮说明更适合写成哪一句？','Add record','Plus sign','Button','说明动作比描述图形更有用。'],
  ['把说明改得更具体。','Add record','Add study record','按钮提示为 Add study record，点击仍出现 Record added。'],
  ['修复把图标样式当作动作说明。',"tooltip: 'Add record'","tooltip: 'Plus sign'"],
  ['做一个带刷新图标的按钮，提示 Reload list，按下后显示 List reloaded。',`import 'package:flutter/material.dart';
void main() => runApp(MaterialApp(home: Builder(
  builder: (context) => Scaffold(body: Center(child: IconButton(
    icon: const Icon(Icons.refresh),
    tooltip: 'Reload list',
    onPressed: () => ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('List reloaded')),
    ),
  ))),
)));`,'按钮有 Reload list 提示，按下后出现 List reloaded。']),
 ]]],
};
