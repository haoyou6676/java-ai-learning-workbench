import {textbookTopic as t} from './course-authoring.js';
import {releasePractice} from './course-release-practice.js';

export const platformCore = {
 mongodb: [['一致性、错误与重复提交', [t(
  ['MongoDB · Atomicity and transactions','https://www.mongodb.com/docs/manual/core/write-operations-atomicity/'],
  '同一条记录原子更新，拒绝超出余量的第二次申请','把库存条件写进更新本身，检查失败时已保存数量不变。',[
   '如果先读取余量，再单独保存新余量，其他请求可能在两步之间更改数据。把余量约束放入更新的筛选可减少这类冲突。',
   '本例只有一份库存记录。每次匹配 _id 与余量条件，使用 $inc 扣减，并通过 modifiedCount 判断是否真正成功。',
   '当前规则只影响一份文档。跨文档必须一起成功的流程，需要根据部署选择事务或重新设计数据模型。'
  ],'const dbx = db.getSiblingDB("xingkong_training");\nconst rows = dbx.getCollection("quota_" + new ObjectId().toHexString());\ntry {\n    rows.insertOne({_id:"A", left:3});\n    function reserve(count) {\n        if (!Number.isInteger(count) || count <= 0) return 0;\n        return rows.updateOne({_id:"A",left:{$gte:count}},{$inc:{left:-count}}).modifiedCount;\n    }\n    print(reserve(2) + " " + reserve(2) + " " + rows.findOne({_id:"A"}).left);\n} finally { rows.drop(); }','1 0 1',
  [['$gte','要求当前字段不低于阈值。'],['$inc','以增量修改一个字段。'],['modifiedCount','观察这次更新实际影响的文档数。']],
  ['余量只有 1，第二次申请 2，需要先扣减再撤销吗？','无需，条件不足时就不会匹配','必须一直扣到负数','应新写一份文档','筛选条件为更新操作的一部分。'],
  ['把初始余量改成 5。','left:3','left:5','1 1 1'],
  ['修复没检查余量就扣减的问题。','_id:"A",left:{$gte:count}','_id:"A"'],
  ['将单份文档的 counter 加 2，同时验证不存在的 _id 不创建记录。','const lab = db.getSiblingDB("xingkong_training");\nconst rows = lab.getCollection("counter_" + new ObjectId().toHexString());\ntry {\n    rows.insertOne({_id:"yes", counter:1});\n    const missing = rows.updateOne({_id:"no"}, {$inc:{counter:2}});\n    rows.updateOne({_id:"yes"}, {$inc:{counter:2}});\n    print(missing.modifiedCount + " " + rows.findOne({_id:"yes"}).counter);\n} finally { rows.drop(); }','0 3'],
 )]]],
 redis: [['有界队列与重复处理', [t(
  ['Redis · Subscription modes','https://redis.io/docs/latest/develop/interact/pubsub/'],
  '分清实时广播和可稍后补读的记录','用发布计数和历史读取，验证离线读者在两种机制中的行为。',[
   'Pub/Sub 适合在线通知。订阅者没在线时，稍后订阅无法补读之前发过的通知。',
   'Stream 保存带编号的事件，读者可以晚点查历史。本课专用实例没有订阅者，PUBLISH 返回 0，但 Stream 仍保留一条记录。',
   '选择数据结构要看是否允许漏消息。练习使用专属键，运行前要确保相同名称未被占用。'
  ],'set -eu\nstream=study:course:history\ntest "$(redis-cli --raw EXISTS "$stream")" = 0\ntrap \'redis-cli DEL "$stream" >/dev/null\' EXIT\nredis-cli --raw PUBLISH study:course:notice started\nredis-cli XADD "$stream" 1-0 action started >/dev/null\nredis-cli --raw XLEN "$stream"\nredis-cli --raw XRANGE "$stream" - +','0\n1\n1-0\naction\nstarted',
  [['PUBLISH','向在线订阅者发布一条消息。'],['Stream','能按编号补读的记录序列。'],['XRANGE','读取给定范围内保留的记录。']],
  ['学习记录需要离线之后补读，应选什么？','Stream 或有持久化能力的记录','只用 Pub/Sub','只看 PUBLISH 的返回值','在线广播只发给当前订阅者。'],
  ['把消息内容由 started 改成 finished。','started','finished','0\n1\n1-0\naction\nfinished'],
  ['修复把真实事件发成广播，导致流里无法补读的问题。','redis-cli XADD "$stream" 1-0 action started','redis-cli PUBLISH study:course:notice started'],
  ['在独立键写两条记录，只补读编号为 2-0 的一条。','set -eu\nkey=study:course:history2\ntest "$(redis-cli --raw EXISTS "$key")" = 0\ntrap \'redis-cli DEL "$key" >/dev/null\' EXIT\nredis-cli XADD "$key" 1-0 item old >/dev/null\nredis-cli XADD "$key" 2-0 item new >/dev/null\nredis-cli --raw XRANGE "$key" 2-0 2-0','2-0\nitem\nnew'],
 )]]],
 flutter: [['用一次刷新核对界面的异步状态', [t(
  ['Flutter · FutureBuilder','https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html'],
  '让同一页面显示加载、失败、重试和成功',
  '用可预测的本地数据源模拟首次失败，点击重试后恢复列表。',[
   '异步数据页至少准备四种状态：加载中、可用数据、空数据、失败。失败后的重试应重新创建任务。',
   'Future 存在 State 中，避免 rebuild 时反复发起加载。例题第一次返回错误，第二次返回一项 Review。点击重试时先创建新的 Future，再用同步的 setState 回调替换它。',
   '独立练习先从失败界面操作，再核对按钮触发的成功结果。实际网络可替换数据源，状态规则依旧适用。'
  ],'import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: ReviewPage()));\nclass ReviewPage extends StatefulWidget {\n  const ReviewPage({super.key});\n  @override State<ReviewPage> createState() => _ReviewPageState();\n}\nclass _ReviewPageState extends State<ReviewPage> {\n  int attempts = 0;\n  late Future<List<String>> future;\n  @override void initState() { super.initState(); future = load(); }\n  Future<List<String>> load() async {\n    attempts++;\n    if (attempts == 1) throw StateError("Offline");\n    return ["Review"];\n  }\n  void retry() {\n    final next = load();\n    setState(() { future = next; });\n  }\n  @override Widget build(BuildContext context) => Scaffold(body: Center(\n    child: FutureBuilder<List<String>>(future: future, builder: (context, snapshot) {\n      if (snapshot.connectionState != ConnectionState.done) return const CircularProgressIndicator();\n      if (snapshot.hasError) return TextButton(onPressed: retry, child: const Text("Retry"));\n      final items = snapshot.data ?? [];\n      return Text(items.isEmpty ? "No tasks" : items.first);\n    }),\n  ));\n}','首次显示 Retry，按下后显示 Review。',
  [['FutureBuilder','根据异步任务当前状态构建界面。'],['snapshot.hasError','检查任务是否失败。'],['setState','保存新的任务并安排更新。']],
  ['为什么不应该每次 build 都调用 load？','重建界面时会重复发起任务','Dart 不允许在 build 创建对象','按钮将无法显示','任务在初始化或明确行动时创建。'],
  ['把成功文字换成 Practice。','return ["Review"]','return ["Practice"]','首次显示 Retry，按下后显示 Practice。'],
  ['修复点击重试时复用了旧任务的问题。','onPressed: retry','onPressed: () => setState(() {})'],
  ['保留 lib/main.dart，写组件测试验证一次失败后重试成功。','import "package:flutter/material.dart";\nimport "package:flutter_test/flutter_test.dart";\nimport "../lib/main.dart";\nvoid main() {\n  testWidgets("retry after failure", (tester) async {\n    await tester.pumpWidget(const MaterialApp(home: ReviewPage()));\n    await tester.pumpAndSettle();\n    expect(find.text("Retry"), findsOneWidget);\n    await tester.tap(find.text("Retry"));\n    await tester.pumpAndSettle();\n    expect(find.text("Review"), findsOneWidget);\n  });\n}','运行 Flutter 测试后失败态和恢复态断言均通过。'],
 )]]],
};

const history = platformCore.redis[0][1][0];
history.sourceFile = 'lesson.sh';
history.lab.steps[0] = '在无其他使用者的 Redis 练习实例旁运行 bash lesson.sh，核对广播计数和历史条数。';
platformCore.flutter[0][1][0].lab.steps[2] = '将独立练习保存为 test/retry_test.dart，执行 flutter test test/retry_test.dart。';

const transaction = releasePractice.mongodb[0];
transaction.lab.steps.splice(0, 1,
 '新建空目录 mongo-lab，用 mongod --dbpath mongo-lab --replSet studyLab --bind_ip 127.0.0.1 --port 27018 启动单节点练习实例。',
 '在第二个终端运行 mongosh --port 27018，然后执行 rs.initiate({_id:"studyLab",members:[{_id:0,host:"127.0.0.1:27018"}]})。等 db.hello().isWritablePrimary 返回 true。',
 '把示例保存为 transfer.js，在该文件所在目录运行 mongosh --port 27018 --quiet --file transfer.js。先核对回滚后的 5 1，再核对提交后的 3 3。',
);
platformCore.mongodb[0][1].push(transaction);
