import {textbookTopic as topic} from './course-authoring.js';

const projects = {
 mongodb:[
  ['MongoDB · 聚合分组','https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/'],
  '交付按小组汇总的文档报表','从文档集合筛选已完成且时长有效的活动，再按组汇总。',[
   '原始文档保存每次活动。先用 $match 淘汰不参与计算的记录，这样后面的 $group 只处理有效数据。',
   '示例使用 $sum 聚合时长、用 $sum:1 统计行数，最后按组名排序，保证终端结果容易核对。',
   '本课使用独立练习实例，新建随机名称的集合，结束时仅删除这个集合。验收时确认未完成、负时长和空结果分支。'
  ],
  'const lab = db.getSiblingDB("xingkong_training");\nconst rows = lab.getCollection("project_" + new ObjectId().toHexString());\ntry {\n  rows.insertMany([{team:"A", minutes:15, done:true}, {team:"A", minutes:5, done:true}, {team:"B", minutes:7, done:true}, {team:"B", minutes:-1, done:true}, {team:"A", minutes:80, done:false}]);\n  rows.aggregate([\n    {$match:{done:true,minutes:{$gte:0}}},\n    {$group:{_id:"$team",minutes:{$sum:"$minutes"},count:{$sum:1}}},\n    {$sort:{_id:1}}\n  ]).forEach(row => print(row._id + " " + row.minutes + " " + row.count));\n} finally {\n  rows.drop();\n}','A 20 2\nB 7 1',
  [['$match','让合格记录进入继续计算。'],['$group','按指定字段合并记录。'],['$sum:1','给每条保留的记录计数。']],
  ['哪一步会看到未完成的 80 分钟？','只有过滤前的原始集合','$group 一定也会累计','$sort 会把它加回来','经过 $match 的记录才进入分组。'],
  ['把 B 组合法时长改成 8。','team:"B", minutes:7','team:"B", minutes:8','A 20 2\nB 8 1'],
  ['修复把未完成记录也纳入分组的问题。','done:true,minutes:{$gte:0}','minutes:{$gte:0}'],
  ['对同一组的两个合法活动生成计数，过滤掉未完成的一项。','const lab = db.getSiblingDB("xingkong_training");\nconst rows = lab.getCollection("project_" + new ObjectId().toHexString());\ntry {\n  rows.insertMany([{done:true},{done:true},{done:false}]);\n  const result = rows.aggregate([{$match:{done:true}},{$group:{_id:null,count:{$sum:1}}}]).toArray();\n  print(result[0].count);\n} finally { rows.drop(); }','2'],
 ],
 redis:[
  ['Redis · 消费组','https://redis.io/docs/latest/develop/use-cases/streaming/'],
  '核对待处理与已完成的两条队列记录','分两次确认事件，观察待确认列表如何变化。',[
   '待确认数能反映这批事件里还有多少尚未完成。刚入队的记录只有消费者领取之后才会出现在这里。',
   '例题让 worker 一次领两条。依次用 XACK 确认第一项和第二项，中间查看 XPENDING，就能观察 1 变成 0。',
   '实际记录应先完成业务操作再确认。练习在专用实例使用固定的教学键，每次开头删除这个练习键，确保重复操作结果一致。'
  ],
  'DEL study:project:queue\nXADD study:project:queue 1-0 title read\nXADD study:project:queue 2-0 title review\nXGROUP CREATE study:project:queue students 0\nXREADGROUP GROUP students learner COUNT 2 STREAMS study:project:queue >\nXACK study:project:queue students 1-0\nXPENDING study:project:queue students\nXACK study:project:queue students 2-0\nXPENDING study:project:queue students',
  '两次 XPENDING 的待确认数依次为 1、0。',
  [['XREADGROUP','由指定消费者领取事件。'],['XACK','告诉这一消费组事件已经处理。'],['XPENDING','查看已经领过但尚未确认的事件。']],
  ['刚写入一条新记录、还没有任何消费者领取，它算在待确认数里吗？','不算，待确认项先要被领取','算，所有队列条目永远在待确认里','只要编号不是 0 就算','待确认数量和消息总量含义不同。'],
  ['改为先确认第二项，观察第一次输出中的剩余编号。','XACK study:project:queue students 1-0\nXPENDING study:project:queue students\nXACK study:project:queue students 2-0','XACK study:project:queue students 2-0\nXPENDING study:project:queue students\nXACK study:project:queue students 1-0','第一次仅剩 1-0，第二次待确认数为 0。'],
  ['修复最终漏确认第二条记录的问题。','XACK study:project:queue students 2-0','PING'],
  ['用另外的练习键，领取一项但先不确认，核对 1；再确认，核对 0。','DEL study:project:single\nXADD study:project:single 1-0 action start\nXGROUP CREATE study:project:single study 0\nXREADGROUP GROUP study worker COUNT 1 STREAMS study:project:single >\nXPENDING study:project:single study\nXACK study:project:single study 1-0\nXPENDING study:project:single study','待确认数从 1 变为 0。'],
 ],
 kotlin:[
  ['Kotlin · 集合','https://kotlinlang.org/docs/collections-overview.html'],
  '做一个能丢开无效记录的学习汇总器','把文本记录解析成对象，统计已完成学习时间。',[
   '处理导入内容时，把解析和统计分开。每行先拆出标题、分钟和状态，再检查缺项或非法数据，最后生成类型清楚的对象。',
   '逐行先解析，再决定累加还是增加拒绝计数。命令行传入文件时，用 useLines 在读取块内消费数据，结束后关闭文件。',
   '格式约定要写清楚。这次三列以竖线分隔，输入不支持标题含竖线；后续需要支持任意标题时应接入规范文件格式。'
  ],
  'import java.io.File\nimport java.io.IOException\nimport kotlin.system.exitProcess\n\ndata class Entry(val title: String, val minutes: Int, val done: Boolean)\nfun parse(line: String): Entry? {\n    val parts = line.split("|")\n    if (parts.size != 3 || parts[0].isBlank()) return null\n    val minutes = parts[1].toIntOrNull() ?: return null\n    if (minutes < 0 || parts[2] !in listOf("yes", "no")) return null\n    return Entry(parts[0], minutes, parts[2] == "yes")\n}\nfun summarize(lines: Sequence<String>): Pair<Long, Int> {\n    var total = 0L\n    var rejected = 0\n    for (line in lines) {\n        val entry = parse(line)\n        if (entry == null) { rejected++; continue }\n        if (entry.done) total += entry.minutes\n    }\n    return total to rejected\n}\nfun main(args: Array<String>) {\n    val (total, rejected) = try {\n        if (args.isEmpty()) summarize(sequenceOf("Read|15|yes", "Code|10|yes", "Plan|30|no", "Broken|-1|yes"))\n        else File(args[0]).useLines(block = ::summarize)\n    } catch (_: IOException) {\n        System.err.println("cannot read input")\n        exitProcess(1)\n    }\n    println(total)\n    println(rejected)\n}','25\n1',
  [['toIntOrNull','不能解释为整数时返回 null。'],['useLines','只在读取块内取用行，块结束后会关闭文件。'],['Long','让多条合法 Int 时长相加时有更大的表示范围。']],
  ['哪一条会被计为无效行？','Broken|-1|yes','Plan|30|no','Read|15|yes','未完成记录合法，只是未参与已完成时间。'],
  ['把 Read 的时长改为 12。','Read|15|yes','Read|12|yes','22\n1'],
  ['修复把未完成任务计入实际时长的问题。','if (entry.done) total += entry.minutes','total += entry.minutes'],
  ['实现一个两列记录解析器，从 3 条记录找出价格合法的商品数。','fun isValid(row: String): Boolean {\n    val fields = row.split("|")\n    return fields.size == 2 && fields[0].isNotBlank() && (fields[1].toIntOrNull() ?: -1) >= 0\n}\nfun main() {\n    println(listOf("book|5", "lab|-1", "card|0").count(::isValid))\n}','2'],
 ],
 swift:[
  ['Apple · JSONDecoder','https://developer.apple.com/documentation/foundation/jsondecoder'],
  '交付一份带明确失败提示的 JSON 学习报告','读取实际 JSON 文件，汇总有效学习时间，并报告读不到文件、格式不对或总时长超出范围。',[
   '数据文件先解码成有字段和类型的 Swift 值。缺字段或者类型写错时，解码应该失败，而不是把缺失时长当成零。',
   '成功解码后先检查负时长。只累计已完成的记录。多条记录即使各自合法，总和也可能超出 Int 的范围，用带溢出检查的加法提前报告。',
   '无参数时运行内置验证样例。传入文件名时先读文件，再交给同一个报告函数。这样可以分别检查读文件失败和 JSON 格式不对。'
  ],
  'import Foundation\nstruct Entry: Decodable {\n    let minutes: Int\n    let done: Bool\n}\nfunc report(_ raw: String) -> String {\n    guard let rows = try? JSONDecoder().decode([Entry].self, from: Data(raw.utf8)) else { return "invalid JSON" }\n    guard rows.allSatisfy({ $0.minutes >= 0 }) else { return "negative minutes" }\n    var total = 0\n    for row in rows where row.done {\n        let (next, overflow) = total.addingReportingOverflow(row.minutes)\n        guard !overflow else { return "total too large" }\n        total = next\n    }\n    return "total: \\(total)"\n}\nif CommandLine.arguments.count == 2 {\n    do {\n        let raw = try String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8)\n        print(report(raw))\n    } catch {\n        print("cannot read file")\n    }\n} else if CommandLine.arguments.count == 1 {\n    print(report(#"[{"minutes":10,"done":true},{"minutes":5,"done":false}]"#))\n    print(report("[]"))\n    print(report(#"[{"minutes":"many","done":true}]"#))\n    print(report(#"[{"minutes":-1,"done":true}]"#))\n    print(report("[{\\"minutes\\":\\(Int.max),\\"done\\":true},{\\"minutes\\":1,\\"done\\":true}]"))\n} else {\n    print("usage: swift Study.swift [records.json]")\n}','total: 10\ntotal: 0\ninvalid JSON\nnegative minutes\ntotal too large',
  [['Decodable','说明这一类型可从数据解码。'],['JSONDecoder','把 JSON 转为指定类型。'],['guard','条件不满足时提前退出。'],['addingReportingOverflow','计算和，同时告诉调用者结果是否已经超出类型范围。']],
  ['文件里 minutes 是字符串 "many"，程序什么时候失败？','解码整型字段时','得到总时间以后','一定默认当成 0','类型不符合时解码就已失败。'],
  ['给第一个合法例子加一条已完成 5 分钟的记录。','{"minutes":5,"done":false}','{"minutes":5,"done":true}','total: 15\ntotal: 0\ninvalid JSON\nnegative minutes\ntotal too large'],
  ['修复把未完成时间也加入统计的问题。','for row in rows where row.done','for row in rows'],
  ['解码两个带 status 的条目，只统计为 done 的数量；空数组输出 0。','import Foundation\nstruct Item: Decodable { let status: String }\nfunc finished(_ raw: String) throws -> Int {\n    let items = try JSONDecoder().decode([Item].self, from: Data(raw.utf8))\n    return items.filter { $0.status == "done" }.count\n}\nprint(try finished(#"[{"status":"done"},{"status":"open"}]"#))\nprint(try finished("[]"))','1\n0'],
 ],
 dart:[
  ['Dart · dart:convert','https://dart.dev/libraries/dart-convert'],
  '把导入的任务清单转换成干净结果','读取 JSON 数组，分开报告合格与不合格条目。',[
   'JSON 解码后得到的数据还没有可信的业务类型。检查外层为列表，再逐项检查必要字段，才能做安全的计算。',
   '用 Dart 模式从 Map 取得标题与分钟。标题不能为空，分钟必须是非负整数；屏幕上分别显示合计和跳过行数。',
   '这里允许跳过单条坏记录。JSON 语法有错或外层不是列表时，应直接指出原因。空数组是合法结果，表示清单没有记录。命令行可以传入 JSON 路径，读文件失败会从标准错误给出提示。'
  ],
  'import "dart:convert";\nimport "dart:io";\nString summarize(String raw) {\n  final Object? parsed;\n  try {\n    parsed = jsonDecode(raw);\n  } on FormatException {\n    return "invalid JSON";\n  }\n  if (parsed is! List) return "invalid list";\n  var minutes = 0, skipped = 0;\n  for (final row in parsed) {\n    if (row case {"title": String title, "minutes": int value} when title.trim().isNotEmpty && value >= 0) {\n      minutes += value;\n    } else {\n      skipped++;\n    }\n  }\n  return "$minutes $skipped";\n}\nvoid main(List<String> args) {\n  if (args.isNotEmpty) {\n    try {\n      final result = summarize(File(args[0]).readAsStringSync());\n      print(result);\n      if (result.startsWith("invalid ")) exitCode = 1;\n    } on FileSystemException {\n      stderr.writeln("cannot read input");\n      exitCode = 1;\n    }\n    return;\n  }\n  print(summarize(\'[{"title":"read","minutes":10},{"title":"","minutes":2},{"title":"plan","minutes":5}]\'));\n  print(summarize("[]"));\n  print(summarize("{}"));\n  print(summarize("["));\n}','15 1\n0 0\ninvalid list\ninvalid JSON',
  [['jsonDecode','把 JSON 字符串转换为结构化值。'],['case','匹配值的结构并取得字段。'],['when','为已匹配的模式增加条件。']],
  ['导入规则要求标题去掉空格后非空、分钟为非负整数，单行不合格时继续读其他行。分钟为 20 但标题全是空格，应怎么处理？','跳过并增加拒绝计数','保留，因为字段类型正确','让所有记录都报错','结构合法之后仍需符合业务条件。'],
  ['把最后一条的时间从 5 改成 8。','"plan","minutes":5','"plan","minutes":8','18 1\n0 0\ninvalid list\ninvalid JSON'],
  ['修复把空标题条目也算进结果的问题。','title.trim().isNotEmpty && value >= 0','value >= 0'],
  ['解析一个含两份书籍的 JSON 列表，仅统计 count 为正整数的条目。','import "dart:convert";\nvoid main() {\n  final rows = jsonDecode(\'[{"count":2},{"count":-1}]\') as List;\n  var valid = 0;\n  for (final row in rows) {\n    if (row case {"count": int count} when count > 0) valid++;\n  }\n  print(valid);\n}','1'],
 ],
};

export const platformProjects = Object.fromEntries(Object.entries(projects).map(
 ([id, lesson]) => [id, [['综合实操 · 从输入到验收', [topic(...lesson)]]]],
));
const redisQueue = platformProjects.redis[0][1][0];
redisQueue.lab.steps = [
 '已有独立 Redis 练习环境时，在 redis-cli 中逐条运行 lesson.redis。初次使用 Docker 时，运行 docker run --detach --rm --name xingkong-redis redis:8.4-alpine。',
 'Docker 路线先运行 docker exec xingkong-redis redis-cli PING，确认返回 PONG。用 docker cp lesson.redis xingkong-redis:/tmp/lesson.redis 复制脚本。',
 '运行 docker exec xingkong-redis sh -c "redis-cli --raw < /tmp/lesson.redis"。对照两次 XPENDING，确认待确认数从 1 变成 0。',
 '换成独立练习的命令复测。完成后可用 docker stop xingkong-redis 停止本次临时练习容器。',
];

const swiftReport = platformProjects.swift[0][1][0];
swiftReport.supportFiles = [['records.json', '[{"minutes":20,"done":true},{"minutes":5,"done":true},{"minutes":60,"done":false}]\n']];
swiftReport.lab.steps = [
 '执行 swift Study.swift，核对正常、空数组、字段类型错误、负数和总和溢出这五种输出。',
 '解压配套工程后运行 swift Study.swift records.json，核对两条已完成记录合计 25 分钟。',
 '把参数改成一个不存在的文件，观察 cannot read file。再把记录文件中的一个 minutes 改成字符串，观察 invalid JSON。',
 '独立练习改为统计已完成任务数量。补一条空数组测试，确认输出 0。',
];

const kotlinReport = platformProjects.kotlin[0][1][0];
kotlinReport.supportFiles = [['minutes.txt', 'Read|15|yes\nCode|10|yes\nPlan|30|no\nBroken|-1|yes\n']];
kotlinReport.lab.steps = [
 '编译后执行 java -jar lesson.jar，核对默认示例为 25 分钟、拒绝 1 行。',
 '执行 java -jar lesson.jar minutes.txt，核对与内置示例一致。',
 '再用空文件、未完成记录或不存在的文件运行，区分 0 分钟、无效行和无法读取。',
];
const dartImport = platformProjects.dart[0][1][0];
dartImport.supportFiles = [['tasks.json', '[{"title":"read","minutes":10},{"title":"","minutes":2},{"title":"plan","minutes":5}]\n']];
dartImport.lab.steps = [
 '运行 dart run main.dart，核对内置样本的正常、空列表、非列表和无效 JSON 四种结果。',
 '运行 dart run main.dart tasks.json，应输出 15 1。随后试试缺少 minutes、合法零值，以及错误文件名。',
 '在独立练习中换为库存清单，核对不是正整数的项目不会进入数量统计。',
];
