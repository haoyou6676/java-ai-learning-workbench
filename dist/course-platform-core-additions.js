import {textbookTopic as t} from './course-authoring.js';

const lessons = {
 mongodb:['文档建模与列表分页',['MongoDB · 文档建模实践','https://www.mongodb.com/docs/manual/data-modeling/best-practices/'],
  '把经常一起读取的信息放入同一份文档','读取内嵌地点的活动记录，并比较哪些数据适合独立维护。',[
   '建模先看程序如何读写。例如打开活动详情时总要显示地点和房间号，可以把当天的地点信息直接放在活动文档里。',
   '内嵌字段仍能用点号路径查询。示例两个活动各自保存地点，只找 room 为 A1 的活动，并从同一文档直接取出活动名称。',
   '地点信息这里只是这次活动的快照。若所有活动都要同步显示房间的实时状态，考虑保存房间编号并独立维护房间表。'
  ],'const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.events.insertMany([{title:"review", location:{room:"A1"}}, {title:"practice", location:{room:"B2"}}]);\nlab.events.find({"location.room":"A1"}).forEach(row => print(row.title));','review',
  [['内嵌文档','在一个字段里保存有结构的子文档。'],['location.room','查询 location 内部的 room 字段。'],['引用','保存另一个文档的标识，在需要时查询。']],
  ['活动需要保留报名当天的房间快照，房间以后改名也不变，哪种设计合适？','把当天地点作为活动记录的内嵌字段','每次都查询房间当前名称','只保存活动名称','快照要能复现历史。'],
  ['改为查找 B2 的活动。','"location.room":"A1"','"location.room":"B2"','practice'],
  ['修复把 room 错当成顶层字段的问题。','"location.room":"A1"','"room":"A1"'],
  ['在临时库保存两份订单，按内嵌的 pickup.point 查询到编号 2。','const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.orders.insertMany([{number:1,pickup:{point:"north"}},{number:2,pickup:{point:"south"}}]);\nlab.orders.find({"pickup.point":"south"}).forEach(row => print(row.number));','2']],
 redis:['事件分工与完成确认',['Redis · Streaming','https://redis.io/docs/latest/develop/use-cases/streaming/'],
  '让多个消费者分工，并确认已经处理完的事件','读取新事件，在处理完成后用 XACK 确认。',[
   '一个事件组可以有多个消费者。每个消费者领走事件时，Redis 会在该组记录它正在处理，避免同组的其他消费者把它当作新事件领取。',
   'XREADGROUP 尾部的 > 表示领取当前组尚未投递的新事件。用固定事件 ID 便于观察，处理完成后用 XACK 解除待确认状态。',
   '确认只代表这个消费组处理完成，事件仍保存在 Stream 中。消费者领取后若中断，实际系统还需要考虑未确认事件的重新领取和幂等处理。'
  ],'DEL course:consumer:demo\nXADD course:consumer:demo 1-0 event reviewed\nXGROUP CREATE course:consumer:demo graders 0\nXREADGROUP GROUP graders a COUNT 1 STREAMS course:consumer:demo >\nXACK course:consumer:demo graders 1-0\nXPENDING course:consumer:demo graders','XACK 返回 1，XPENDING 显示待确认数 0。',
  [['XGROUP CREATE','为一个 Stream 创建消费组。'],['XREADGROUP','以指定的组和消费者读取事件。'],['XACK','从当前组移除事件的待确认状态。']],
  ['确认同一条事件后，其他组还能独立读取这条事件吗？','能，XACK 只影响当前组','不能，事件被从 Stream 删除','只能用同一个消费者读取','确认与删除事件是两个操作。'],
  ['把最后的 XPENDING 改为 XRANGE，观察确认后的事件还在。','XPENDING course:consumer:demo graders','XRANGE course:consumer:demo - +','XACK 返回 1，XRANGE 仍能查到事件 1-0。'],
  ['修正确认了不存在的事件编号。','XACK course:consumer:demo graders 1-0','XACK course:consumer:demo graders 2-0'],
  ['在练习键写入两个事件，领走两条，只确认第一条并核对剩余待确认数。','DEL course:consumer:review\nXADD course:consumer:review 1-0 task A\nXADD course:consumer:review 2-0 task B\nXGROUP CREATE course:consumer:review group1 0\nXREADGROUP GROUP group1 worker COUNT 2 STREAMS course:consumer:review >\nXACK course:consumer:review group1 1-0\nXPENDING course:consumer:review group1','待确认数为 1，剩余事件 2-0。']],
 kotlin:['接口实现与组合',['Kotlin · Delegation','https://kotlinlang.org/docs/delegation.html'],
  '把接口的大部分行为交给已有对象','用 by 转交默认行为，仅重写当前场景需要改变的方法。',[
   '两个模块要提供相同的操作，其中一个只需要替换标题。可以组合一个现成实现，并把未修改的方法都交给它。',
   'Kotlin 的接口委托写作 Details by original。示例重写 title，因此标题采用当前版本，minutes 仍然由 original 提供。',
   '如果被委托对象的方法内部调用自己的 title，仍然会在那个对象上调用。希望拼接当前对象的标题时，可以把拼接逻辑写在委托对象外部。'
  ],'interface Details {\n    fun title(): String\n    fun minutes(): Int\n}\nclass Standard : Details {\n    override fun title() = "Plan"\n    override fun minutes() = 20\n}\nclass Review(private val original: Details) : Details by original {\n    override fun title() = "Review"\n}\nfun main() {\n    val entry: Details = Review(Standard())\n    println(entry.title() + ":" + entry.minutes())\n}','Review:20',
  [['Details','写下所有实现都要提供的能力。'],['by original','用 original 实现没有另行重写的接口成员。'],['override','用当前类型的方法替换指定行为。']],
  ['Review 使用 Details by original 委托给 Standard，只重写 title()。对 Review 实例调用 minutes()，由谁执行？','被委托的 Standard','Review 中的 title 方法','编译器返回默认的 0','Review 只重写了 title。'],
  ['把 Review 标题改成 Practice。','override fun title() = "Review"','override fun title() = "Practice"','Practice:20'],
  ['修复包装类错误沿用原来的标题。','override fun title() = "Review"','override fun title() = original.title()'],
  ['写一个校正过读数的包装类，单位继续交给旧对象，打印 5 pts。','interface Reading { fun points(): Int; fun unit(): String }\nclass Raw : Reading {\n    override fun points() = 3\n    override fun unit() = "pts"\n}\nclass Adjusted(private val base: Reading) : Reading by base {\n    override fun points() = base.points() + 2\n}\nfun main() {\n    val r = Adjusted(Raw())\n    println(r.points().toString() + " " + r.unit())\n}','5 pts']],
 swift:['保存可重复调用的行为',['The Swift Programming Language · Closures','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/closures/'],
  '让每一个闭包记住自己的累计值','创建两个独立的计数函数，观察它们保存的状态。',[
   '闭包是可以保存和传递的一段可调用代码。闭包还能读取它创建时所在作用域的变量，这个动作常叫捕获。',
   '示例在 makeCounter 内创建 total，返回的闭包每次调用都会增加它。调用 makeCounter 两次，得到的两个计数函数各有自己的 total。',
   '把同一个闭包赋给另一个名字，仍会引用同一份捕获状态。需要两份独立状态时，重新调用创建函数。'
  ],'func makeCounter(_ increment: Int) -> () -> Int {\n    var total = 0\n    return {\n        total += increment\n        return total\n    }\n}\nlet a = makeCounter(2)\nlet b = makeCounter(10)\nprint(a(), a(), b())','2 4 10',
  [['闭包','能存放和调用的一段代码。'],['捕获','在函数返回后继续使用原作用域中的变量。'],['() -> Int','不接收参数并返回整数的函数类型。']],
  ['两次调用 makeCounter 后，a 增加会影响 b 吗？','不会，两次创建各有一份 total','会，因为变量都叫 total','会，因为返回类型一样','独立状态取决于是否独立创建。'],
  ['将 a 的增量改成 3。','makeCounter(2)','makeCounter(3)','3 6 10'],
  ['修复让两个调用共用同一个计数器的写法。','let b = makeCounter(10)','let b = a'],
  ['写一个从指定整数开始每次减 1 的闭包，使用别名连续调用两次并观察共享状态。','func makeCountdown(_ start: Int) -> () -> Int {\n    var next = start\n    return {\n        let value = next\n        next -= 1\n        return value\n    }\n}\nlet first = makeCountdown(3)\nlet alias = first\nprint(first(), alias())','3 2']],
 dart:['明确枚举有限的页面状态',['Dart · Class modifiers','https://dart.dev/language/class-modifiers'],
  '让 switch 列出异步页面的所有状态','用 sealed 类表示等待、成功和失败，并通过模式提取结果。',[
   '页面状态往往只有少数几类，成功时有数据，失败时有说明。几个独立布尔变量可能产生同时成功又失败的组合。',
   'sealed 把可以直接继承或实现这个类型的声明限制在同一个库中。示例定义 Waiting、Done、Failure，switch 按类型分支，并取出相应字段。',
   '新增一种状态后，编译器会要求没有兜底分支的 switch 补齐。这样就能发现哪些页面忘了处理新增状态。'
  ],'sealed class StudyState {}\nclass Waiting extends StudyState {}\nclass Done extends StudyState {\n  final int count;\n  Done(this.count);\n}\nclass Failure extends StudyState {\n  final String message;\n  Failure(this.message);\n}\nString describe(StudyState state) => switch (state) {\n  Waiting() => "waiting",\n  Done(:final count) => "done: $count",\n  Failure(:final message) => "error: $message",\n};\nvoid main() {\n  print(describe(Waiting()));\n  print(describe(Done(3)));\n  print(describe(Failure("offline")));\n}','waiting\ndone: 3\nerror: offline',
  [['sealed','把可直接扩展或实现的类型限定在当前库。'],['switch','按状态选择对应结果。'],['Done(:final count)','在匹配 Done 时取出 count。']],
  ['加了一种暂停状态，怎样让忘记写处理分支时就报错？','保留没有兜底的穷尽 switch','统一返回 waiting','把状态全部换回布尔值','编译器可检查穷尽匹配。'],
  ['把完成计数改为 5。','Done(3)','Done(5)','waiting\ndone: 5\nerror: offline'],
  ['修复遗漏 Failure 分支导致的编译错误。','  Failure(:final message) => "error: $message",\n',''],
  ['为导入步骤建立 Empty 与 Imported 两类，并分别打印无结果和导入条数。','sealed class ImportState {}\nclass Empty extends ImportState {}\nclass Imported extends ImportState {\n  final int amount;\n  Imported(this.amount);\n}\nString label(ImportState state) => switch (state) {\n  Empty() => "empty",\n  Imported(:final amount) => "imported: $amount",\n};\nvoid main() {\n  print(label(Empty()));\n  print(label(Imported(2)));\n}','empty\nimported: 2']],
};

export const platformCoreAdditions = Object.fromEntries(Object.entries(lessons).map(
 ([id, [chapter, ...lesson]]) => [id, [[chapter, [t(...lesson)]]]],
));
platformCoreAdditions.redis[0][1][0].lab.steps[0] = '在专用的本地实例打开 redis-cli，逐条输入命令。先观察读取的事件，再核对确认数量。';

platformCoreAdditions.mongodb[0][1].push(t(
 ['MongoDB · 分页与范围查询','https://www.mongodb.com/docs/manual/reference/method/cursor.skip/'],
 '从上一页的最后一个编号继续查','用唯一、稳定的排序字段作为分页边界。',[
  '列表内容很多时，每次只读取一页。客户端记住上一页最后的编号，下一次从大于这个编号的记录开始查。',
  '示例用唯一编号建立索引，查询时按编号升序排列并取两条。第一页最后一项是 20，第二页用 $gt 只取 20 之后的记录。',
  '排序字段必须能稳定区分记录。若使用可能重复的时间字段，要加唯一编号作为第二排序字段，并在下一页一并比较这两个值。'
 ],'const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.entries.createIndex({seq:1}, {unique:true});\nlab.entries.insertMany([{seq:10},{seq:20},{seq:30},{seq:40}]);\nconst page = after => lab.entries.find({seq:{$gt:after}}).sort({seq:1}).limit(2).toArray().map(row => row.seq);\nconst first = page(0);\nprint(first.join(","));\nprint(page(first[first.length - 1]).join(","));','10,20\n30,40',
 [['$gt','只保留严格大于边界的值。'],['sort','明确页内顺序。'],['limit','限制本页最多返回多少条。']],
 ['用 $gte 代替 $gt 会发生什么？','上一页末尾的记录会再次出现','会漏掉所有编号大于边界的记录','下一页将没有顺序','大于或等于会保留边界自身。'],
 ['每页只返回一条，核对前两页。','.limit(2)','.limit(1)','10\n20'],
 ['修复分页边界未排除上一页末行的问题。','seq:{$gt:after}','seq:{$gte:after}'],
 ['找出编号大于 9 的最后一页，验证只剩编号 12。','const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.items.insertMany([{seq:4},{seq:9},{seq:12}]);\nconst last = lab.items.find({seq:{$gt:9}}).sort({seq:1}).limit(2).toArray();\nprint(last.map(row=>row.seq).join(","));','12'],
));
const recover = t(
 ['Redis · XAUTOCLAIM','https://redis.io/docs/latest/commands/xautoclaim/'],
 '捡回被中断的待处理事件','模拟消费者退出，让另一个消费者接管未完成的事件。',[
  '消费者领走事件之后如果退出，事件还挂在同一消费组的待确认列表。只读“新事件”的消费者不会自动取到它。',
  'XAUTOCLAIM 会将空闲时间达到门槛的待确认事件转给另一个消费者。示例是在独立实验中用门槛 0 毫秒模拟立即接管。',
  '正式服务应把门槛设得比通常处理时间长，并让处理逻辑能识别已完成的事件。处理成功后再使用 XACK，避免过早把事件从待确认列表移走。'
 ],'DEL course:recover:demo\nXADD course:recover:demo 1-0 job summarize\nXGROUP CREATE course:recover:demo graders 0\nXREADGROUP GROUP graders worker-a COUNT 1 STREAMS course:recover:demo >\nXAUTOCLAIM course:recover:demo graders worker-b 0 0-0 COUNT 1\nXPENDING course:recover:demo graders - + 10','XAUTOCLAIM 返回事件 1-0，XPENDING 显示由 worker-b 持有。',
 [['XAUTOCLAIM','接管超过指定空闲时间的事件。'],['0-0','从待确认列表的起点开始查找。'],['XPENDING','检查尚未确认的事件和持有者。']],
 ['被第一次领取但未确认的事件，需要靠哪个操作转给别人？','用 XAUTOCLAIM 接管空闲事件','只重复读取 >','用 XACK 来转移持有者','读取新事件和接管旧事件有不同用途。'],
 ['把接管者换成 worker-c，核对持有者。','worker-b 0','worker-c 0','XAUTOCLAIM 返回事件 1-0，XPENDING 显示由 worker-c 持有。'],
 ['修复命令把事件再次交还给原消费者的问题。','worker-b 0','worker-a 0'],
 ['在单独练习键领走一个事件，由另一个消费者接管再确认，核对待确认数量。','DEL course:recover:end\nXADD course:recover:end 2-0 job publish\nXGROUP CREATE course:recover:end reviewers 0\nXREADGROUP GROUP reviewers old COUNT 1 STREAMS course:recover:end >\nXAUTOCLAIM course:recover:end reviewers new 0 0-0 COUNT 1\nXACK course:recover:end reviewers 2-0\nXPENDING course:recover:end reviewers','确认成功，待确认数为 0。'],
);
recover.lab.steps[0] = '在专用的 Redis 6.2 或更新版本实例里打开 redis-cli，按顺序逐条输入这些命令。';
platformCoreAdditions.redis[0][1].push(recover);
