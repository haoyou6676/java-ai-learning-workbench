import {textbookTopic as lesson} from './course-authoring.js';

export const appProjectPractice = {
 kotlin: [['从文件读取与核对数据', [lesson(
  ['Kotlin · useLines','https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.io/use-lines.html'],
  '分行读取文件并在结束后关闭它',
  '用 useLines 只在有效期内处理文本文件，检查坏记录和汇总结果。',
  [
   '日志和清单可能很长。逐行读取可以边读边处理，每次只需要保留当前行及累加结果。',
   'useLines 给代码块提供按需读取的序列，并在代码块结束时关文件。例题把非法数字排除，返回的只是最终合计。',
   '如果把序列直接返回，后续读取时文件已经关闭。需要让结果离开代码块时，先计算合计或读取确实需要的记录。',
  ],
  'import java.nio.file.Files\n\nfun main() {\n    val file = Files.createTempFile("study-", ".txt").toFile()\n    try {\n        file.writeText("10\\nbad\\n20\\n", Charsets.UTF_8)\n        val total = file.useLines(Charsets.UTF_8) { rows ->\n            rows.mapNotNull { it.toIntOrNull() }.sum()\n        }\n        println(total)\n    } finally {\n        file.delete()\n    }\n}',
  '30',
  [['useLines','在文件打开期间逐行处理并自动关闭。'],['mapNotNull','转换每行，并跳过得到 null 的行。'],['UTF_8','让读取与写入使用同一编码。']],
  ['useLines 返回以后还能继续遍历传入的 rows 吗？','不能，文件已经关闭','能，它自动把整个文件保存到内存','只有在 Windows 上可以','需要在回调内完成序列读取。'],
  ['新增一行 5，核对输出 35。','20\\n",','20\\n5\\n",','35'],
  ['修复把坏记录当成 100 加进合计的问题。','rows.mapNotNull { it.toIntOrNull() }.sum()','rows.map { it.toIntOrNull() ?: 100 }.sum()'],
  ['写入三行文本，只计算非空行数量。','import java.nio.file.Files\nfun main() {\n    val file = Files.createTempFile("study-", ".txt").toFile()\n    try {\n        file.writeText("a\\n\\nb\\n", Charsets.UTF_8)\n        println(file.useLines(Charsets.UTF_8) { rows -> rows.count { it.isNotBlank() } })\n    } finally { file.delete() }\n}','2'],
 )]]],
 dart: [['管理持续的数据订阅', [lesson(
  ['Dart · Creating streams','https://dart.dev/libraries/async/creating-streams'],
  '结束监听后停止接收新事件',
  '将数据交给订阅者，取消订阅后检查后续数据没有继续进入。',
  [
   '持续运行的界面不一定要一直收事件。调用 listen 会返回一个订阅对象，可以在离开当前界面时取消它。',
   '例题先添加一项数据，等收到它后取消订阅。随后再发送一项，列表仍然只有已经收到的内容。使用一个完成信号来等待实际收到第一项。',
   '关闭流和取消订阅各有职责。拥有控制器的一方负责 close。取消以后还应等待异步清理结束。',
  ],
  'import "dart:async";\nFuture<void> main() async {\n  final controller = StreamController<int>.broadcast();\n  final received = <int>[];\n  final first = Completer<void>();\n  final subscription = controller.stream.listen((value) {\n    received.add(value);\n    if (!first.isCompleted) first.complete();\n  });\n  controller.add(1);\n  await first.future;\n  await subscription.cancel();\n  controller.add(2);\n  await controller.close();\n  print(received);\n}',
  '[1]',
  [['listen','登记事件回调并返回订阅对象。'],['cancel','停止接收后续事件。'],['close','通知流的拥有者不会再发送事件。']],
  ['要让页面停止收到事件，应保存哪个对象？','listen 返回的订阅','第一次收到的数据','流的文字名字','持有订阅对象才能对它执行 cancel。'],
  ['把已收到的项改为 3。','controller.add(1)','controller.add(3)','[3]'],
  ['修复页面离开后仍接收第二个事件的问题。','await subscription.cancel();','// 漏掉了取消订阅'],
  ['为本地广播流收集第一项，在取消后核对第三方事件不再改变列表。','import "dart:async";\nFuture<void> main() async {\n  final controller = StreamController<String>.broadcast();\n  final values = <String>[];\n  final ready = Completer<void>();\n  final subscription = controller.stream.listen((value) {\n    values.add(value);\n    if (!ready.isCompleted) ready.complete();\n  });\n  controller.add("note");\n  await ready.future;\n  await subscription.cancel();\n  controller.add("later");\n  await controller.close();\n  print(values);\n}','[note]'],
 )]]],
 flutter: [['保留一次操作的撤销机会', [lesson(
  ['Flutter · Display a SnackBar','https://docs.flutter.dev/cookbook/design/snackbars'],
  '删除学习任务后给用户撤销机会',
  '在界面更新清单，并用 SnackBarAction 恢复刚才删除的一项。',
  [
   '列表移除一项前，先保存它的内容和原始位置。撤销时再把这项放回去，用户可以在同一个界面纠正误操作。',
   '例题限制每次只保留最近的撤销动作。点击删除后清单变空，点击 Undo 会把原任务准确恢复。',
   '较复杂的列表可保存稳定编号并处理删改冲突。本例可通过删除、撤销、再次删除三个动作核对最短流程。',
  ],
  'import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: TaskPage()));\nclass TaskPage extends StatefulWidget {\n  const TaskPage({super.key});\n  @override State<TaskPage> createState() => _TaskPageState();\n}\nclass _TaskPageState extends State<TaskPage> {\n  final items = ["Review"];\n  void removeTask(int index) {\n    final removed = items[index];\n    setState(() => items.removeAt(index));\n    final messages = ScaffoldMessenger.of(context);\n    messages.removeCurrentSnackBar();\n    messages.showSnackBar(SnackBar(content: const Text("Removed"), action: SnackBarAction(\n      label: "Undo", onPressed: () => setState(() => items.insert(index, removed)),\n    )));\n  }\n  @override Widget build(BuildContext context) => Scaffold(body: items.isEmpty\n    ? const Center(child: Text("No tasks"))\n    : ListView.builder(itemCount: items.length, itemBuilder: (context, index) => ListTile(\n        title: Text(items[index]),\n        trailing: IconButton(tooltip: "Delete task", onPressed: () => removeTask(index), icon: const Icon(Icons.delete)),\n      )));\n}',
  '删除 Review 后显示 No tasks，点击 Undo 后重新看到 Review。',
  [['SnackBarAction','给反馈消息加一个可执行按钮。'],['removeAt','从清单中删除指定位置的元素。'],['insert','把先前保存的元素插回相应位置。']],
  ['撤销时需要哪些内容？','被删任务及它在原列表的位置','只需要显示一条完成提示','只需要保存任务总数','保留内容和位置才能恢复该次改动。'],
  ['把初始标题改成 Practice。','["Review"]','["Practice"]','删除 Practice 后显示 No tasks，点击 Undo 后重新看到 Practice。'],
  ['修复撤销键没有把原任务写回清单的问题。','onPressed: () => setState(() => items.insert(index, removed))','onPressed: () {}'],
  ['将例题保留为 lib/main.dart，编写组件测试验证一次实际删除和撤销。','import "package:flutter/material.dart";\nimport "package:flutter_test/flutter_test.dart";\nimport "../lib/main.dart";\n\nvoid main() {\n  testWidgets("restores a removed task", (tester) async {\n    await tester.pumpWidget(const MaterialApp(home: TaskPage()));\n    await tester.tap(find.byTooltip("Delete task"));\n    await tester.pumpAndSettle();\n    expect(find.text("No tasks"), findsOneWidget);\n    await tester.tap(find.text("Undo"));\n    await tester.pumpAndSettle();\n    expect(find.text("Review"), findsOneWidget);\n    expect(find.text("No tasks"), findsNothing);\n  });\n}','执行 flutter test 后删除和撤销断言均通过。'],
 )]]],
};
const undo = appProjectPractice.flutter[0][1][0];
undo.lab.steps[2] = '保留例题为 lib/main.dart，把独立练习保存为 test/undo_test.dart，运行 flutter test test/undo_test.dart。';
