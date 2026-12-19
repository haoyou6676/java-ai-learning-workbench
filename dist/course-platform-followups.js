import {textbookTopic as t} from './course-authoring.js';

const specs={
 mongodb:[
 '跨集合查询与数据校验',['MongoDB · $lookup','https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/'],
 '关联报名表并检查漏配','把参与记录与报名名单关联，保留没匹配上的记录。',[
 '参与记录保存学生编号，报名名单维护学生姓名。用相同编号连接两个集合，就能在查看记录时补上姓名。',
 '查出来的对应项是数组，因为一个编号可能匹配多项。例题只有一名学生在名单里，查询后分别打印两条记录匹配到几项。',
 '如果预期每个编号只对应一份报名信息，先验证名单里没有重复。查不到报名项的记录仍保留，可以交给后续核对。'
 ],'const lab=db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.roster.insertOne({student: 1, name: "Ana"});\nlab.logs.insertMany([{student: 1}, {student: 2}]);\nconst pipeline = [{$lookup: {from: "roster", localField: "student", foreignField: "student", as: "matches"}}, {$sort: {student: 1}}];\nlab.logs.aggregate(pipeline).forEach(row => print(row.student + ":" + row.matches.length));','1:1\n2:0',
 [['$lookup','给每条记录附上匹配项数组。'],['localField','当前集合里用来配对的字段。'],['foreignField','另一集合里用来配对的字段。']],
 ['为名单补上编号 2 后，两条记录都匹配一项。','lab.roster.insertOne({student: 1, name: "Ana"});','lab.roster.insertMany([{student: 1, name: "Ana"}, {student: 2, name: "Bo"}]);','1:1\n2:1'],
 ['修复关联误用了不存在的名单字段。','foreignField: "student"','foreignField: "id"'],
 ['在独立临时库用 sku 关联出库记录和货品，输出匹配货品的数量。','const lab=db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.books.insertOne({sku: "A3", title: "Demo"});\nlab.loans.insertOne({sku: "A3"});\nconst row = lab.loans.aggregate([{$lookup: {from:"books",localField:"sku",foreignField:"sku",as:"books"}}]).toArray()[0];\nprint(row.books.length);','1']],
 redis:[
 '有条件的状态写入',['Redis · SET','https://redis.io/docs/latest/commands/set/'],
 '只在第一次写入默认值','用 SET NX 保护已保存的学习状态。',[
 '同一个学习页面可能执行多次初始化。若每次直接用 SET 写默认状态，之前保存的进度就会被覆盖。',
 'NX 表示只有键不存在才写入。第一次写入 ready 后，再次用 NX 写 running 不会成功，GET 仍读到 ready。',
 '练习应在独立的本地实例使用专用键。SET NX 只解决单条写入条件，不代表后面的多步操作也会一起完成。'
 ],'DEL course:progress:demo\nSET course:progress:demo ready NX\nSET course:progress:demo running NX\nGET course:progress:demo','ready',
 [['SET','给键存值。'],['NX','只有键不存在才写入。'],['GET','读回保存的状态。']],
 ['把初始值改成 draft。','ready NX','draft NX','draft'],
 ['修复重复初始化覆盖旧状态。','running NX','running'],
 ['用独立键保存初始主题 shell，尝试以 NX 改为 git，最后读取。','DEL course:topic:demo\nSET course:topic:demo shell NX\nSET course:topic:demo git NX\nGET course:topic:demo','shell']],
 kotlin:[
 '泛型接口与缺项处理',['Kotlin · 泛型','https://kotlinlang.org/docs/generics.html'],
 '用泛型返回一个可能缺失的首项','让同一函数保留不同列表的元素类型。',[
 '把元素类型写作 T 后，同一函数可以接收整数或字符串清单。调用者得到的类型仍跟输入元素对应，不必再手动转换。',
 '空列表没有第一项，函数以 T? 返回。例题对字符串列表和空整数列表各调用一次，后者用备用数值显示。',
 '可空返回值表达查询可能找不到数据。业务上应决定缺失是要报错、跳过，还是显示默认值，避免直接假定结果存在。'
 ],'fun <T> head(items: List<T>): T? = items.firstOrNull()\nfun main() {\n    println(head(listOf("review", "read")))\n    println(head(emptyList<Int>()) ?: 0)\n}','review\n0',
 [['<T>','声明函数的元素类型参数。'],['T?','结果可能为空。'],['?:','遇到空结果时使用备用值。']],
 ['把空列表的备用数字改为 -1。','?: 0','?: -1','review\n-1'],['修复空列表调用直接抛异常的问题。','firstOrNull()','first()'],
 ['实现泛型 tail 查询末项。分别用整数列表 [2,4] 和空字符串列表核对结果。','fun <T> tail(items: List<T>): T? = items.lastOrNull()\nfun main() {\n    println(tail(listOf(2, 4)))\n    println(tail(emptyList<String>()) ?: "empty")\n}','4\nempty']],
 swift:[
 '泛型查询与空值处理',['The Swift Programming Language · 泛型','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/generics/'],
 '按条件返回可能找不到的一项','让同一查找函数支持不同类型的清单。',[
 '泛型函数用 T 表示输入清单的一种元素类型。调用时可传入整数或字符串，判断函数也必须接收对应类型。',
 '本例返回最先符合规则的元素。若找遍清单也没有命中，用 nil 表示缺失，调用者根据当前任务决定怎样显示。',
 '自定义查找规则时，先明确需要第一个还是全部。若要保留全部符合项，可以用 filter，再为结果为空的情况设计提示。'
 ],'func firstMatch<T>(_ items: [T], _ accepts: (T) -> Bool) -> T? {\n    for item in items where accepts(item) { return item }\n    return nil\n}\nprint(firstMatch([1, 4, 6]) { $0 > 3 } ?? -1)\nprint(firstMatch(["go", "rust"]) { $0.count > 5 } ?? "none")','4\nnone',
 [['<T>','保留本次传入的元素类型。'],['(T) -> Bool','判断一项是否满足条件。'],['T?','找到元素或明确表示没有命中。']],
 ['整数条件改为大于 5。','$0 > 3','$0 > 5','6\nnone'],['修复遍历顺序反了导致返回最后一项。','for item in items where','for item in items.reversed() where'],
 ['从单词 a、sun、sky 中找到第一个长度为 3 的单词，并用 ?? 提供默认值。','let names = ["a", "sun", "sky"]\nprint(names.first(where: { $0.count == 3 }) ?? "none")','sun']],
 dart:[
 '数据解构与匹配边界',['Dart · Patterns','https://dart.dev/language/patterns'],
 '从事件中取出编号与时长','用模式匹配校验键与值类型，再使用数据。',[
 '外部记录可能缺字段，也可能给出错误类型。Dart 模式可在同一次判断里检查结构和字段类型，并取出需要的值。',
 '例题在 Map 模式中要求 id 是字符串、minutes 是整数。合法记录被用于显示，另一条因类型不符进入备用分支。',
 '通过类型检查以后还要验证业务范围。例如整数分钟可以是负数，需要按业务规则识别无效数据。'
 ],"String label(Map<String, Object?> row) {\n  if (row case {'id': String id, 'minutes': int minutes}) {\n    return '$id:$minutes';\n  }\n  return 'invalid';\n}\nvoid main() {\n  print(label({'id': 'A', 'minutes': 15}));\n  print(label({'id': 'B', 'minutes': '20'}));\n}",'A:15\ninvalid',
 [['case','尝试匹配指定结构。'],['String id','只接收字符串并绑定到 id。'],['int minutes','要求该字段是整数。']],
 ['把第二条分钟改成整数。',"'minutes': '20'","'minutes': 20",'A:15\nB:20'],['修复把分钟当成字符串的错误匹配。','int minutes','String minutes'],
 ['匹配库存 Map 中 name 为字符串且 count 为整数的场景，打印书名和数目。',"void main() {\n  final row = <String, Object?>{'name': 'Dart', 'count': 3};\n  if (row case {'name': String name, 'count': int count}) {\n    print('$name:$count');\n  }\n}",'Dart:3']],
 flutter:[
 '交互行为的自动验收',['Flutter · Widget 测试','https://docs.flutter.dev/cookbook/testing/widget/introduction'],
 '为按钮点击后的界面变化写测试','点击加号后，确认界面已经显示新计数。',[
 'Widget 测试可以在独立测试环境模拟点击和重绘。例题先确认原状态为 0，再触发一次点击，最后读取变化后的文字。',
 'tap 只发送点击事件，之后通常调用 pump 推进一帧，让新的界面出现。只检查点击前存在按钮，不能证明状态更新成功。',
 '把代码保存为 test/counter_test.dart，在 Flutter 项目中执行 flutter test。出现失败时先核对点击的元素与断言的实际文字。'
 ],"import 'package:flutter/material.dart';\nimport 'package:flutter_test/flutter_test.dart';\nvoid main() {\n  testWidgets('increments once', (tester) async {\n    var count = 0;\n    await tester.pumpWidget(MaterialApp(home: StatefulBuilder(\n      builder: (context, update) => Scaffold(body: Column(children: [\n        Text('Count: $count'),\n        TextButton(onPressed: () => update(() { count++; }), child: const Text('Add')),\n      ])),\n    )));\n    expect(find.text('Count: 0'), findsOneWidget);\n    await tester.tap(find.text('Add'));\n    await tester.pump();\n    expect(find.text('Count: 1'), findsOneWidget);\n  });\n}",'flutter test 显示一项测试通过。',
 [['testWidgets','运行一个界面测试。'],['tap','触发一次点击。'],['pump','推进界面重绘。']],
 ['把按钮名字改为 Plus，并更新测试的定位文字。',"'Add'","'Plus'"],
 ['修复点击后没有等待界面重绘。','    await tester.pump();','    // 这里缺少重绘'],
 ['写一个 Widget 测试，核对页面存在一条名为 Review 的文字。',"import 'package:flutter/material.dart';\nimport 'package:flutter_test/flutter_test.dart';\nvoid main() {\n  testWidgets('shows review', (tester) async {\n    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: Text('Review'))));\n    expect(find.text('Review'), findsOneWidget);\n  });\n}",'flutter test 显示一项测试通过。']],
};
const checks={
 mongodb:['名单找不到编号 2 时，查询会怎样？','保留学习记录，关联结果是空数组','直接删除该学习记录','为编号 2 新建名单','这里的关联会保留输入记录。'],
 redis:['键已经存着 ready，再执行 SET key running NX 会怎样？','保留 ready','改成 running','清空该键','NX 先检查键是否存在，只有不存在时才写值。这里旧值即使与 running 不同，键也已经存在，所以保留 ready。换成不存在的新键，结果才会变。'],
 kotlin:['空列表调用 firstOrNull() 会得到什么？','null','第一项的默认零值','抛出下标错误','Kotlin 用可空值表示这次没有结果。'],
 swift:['函数按数组顺序检查元素，一遇到满足条件的元素就 return。若有两个元素符合，返回哪一项？','按列表顺序出现的第一项','最后一项','把两项都返回','遇到符合条件的第一项时就返回。'],
 dart:['minutes 是字符串 "20"，它能通过 int minutes 匹配吗？','不能，Dart 不会替你转换类型','能，只要内容是数字','能，只要 id 存在','模式要求实际值已经是整数。'],
 flutter:['tap 之后需要观察更新后的文字，该怎么做？','调用 pump，再检查文字','只确认原先的按钮还在','重新创建一个计数器','pump 推进一帧，让已安排的重绘发生。'],
};
export const platformFollowups = Object.fromEntries(Object.entries(specs).map(([id,[chapter,book,title,goal,paragraphs,code,output,terms,practice,repair,transfer]])=> {
 const lesson=t(book,title,goal,paragraphs,code,output,terms,checks[id],practice,repair,transfer);
 if(id==='flutter'){
  lesson.sourceFile='counter_test.dart';
  lesson.lab.steps[0]='在 Flutter 项目中把课程文件保存为 test/counter_test.dart，执行 flutter test test/counter_test.dart。';
 }
 if(id==='redis')lesson.lab.steps[0]='只在专用的本地 Redis 实例中，把脚本逐行输入 redis-cli，再核对最后的 GET。';
 return [id,[[chapter,[lesson]]]];
}));
