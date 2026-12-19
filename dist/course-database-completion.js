import {textbookTopic as t} from './course-authoring.js';

const mongo = 'https://www.mongodb.com/docs/manual/';
const redis = 'https://redis.io/docs/latest/commands/';
export const databaseCompletion = {
 mongodb: [['导入、索引与分页报表进阶', [
  t(['MongoDB · Bulk Write',mongo+'core/bulk-write-operations/'],'用批量写入更新多条记录','在一次请求中提交多项按编号更新，并核对返回统计。',[
   '上传一批记录时可以把多项写入交给 bulkWrite。每项持有自己的筛选条件与更新，调试时应能追踪是哪条记录失败。',
   '本例两条记录都已存在，更新结束后 matchedCount 表示两条匹配了条件，读回成绩可核对实际结果。',
   '匹配到不一定表示数据发生修改，例如把已有字段写成同样的值。需要区分匹配数与修改数。'
  ],'const lab = db.getSiblingDB("xingkong_training");\nconst grades = lab.getCollection("bulk_" + new ObjectId().toHexString());\ntry {\n  grades.insertMany([{_id:"A",score:0},{_id:"B",score:0}]);\n  const report = grades.bulkWrite([\n    {updateOne:{filter:{_id:"A"},update:{$set:{score:4}}}},\n    {updateOne:{filter:{_id:"B"},update:{$set:{score:7}}}}\n  ]);\n  print(report.matchedCount);\n  print(grades.find().sort({_id:1}).toArray().map(r => r.score).join(","));\n} finally { grades.drop(); }','2\n4,7',
  [['bulkWrite','把多项写操作放入一个请求。'],['filter','指定单项操作影响哪些文档。'],['matchedCount','统计匹配更新条件的文档数量。']],
  ['记录原值已为 7，再设置为 7，可能怎样？','匹配计数增加，修改计数不一定增加','一定新增一条','匹配计数始终为零','是否匹配与是否实际改变是两件事。'],
  ['把 B 的分数改成 8。','score:7','score:8','2\n4,8'],
  ['修复第二条操作误指向缺失编号。','filter:{_id:"B"}','filter:{_id:"C"}'],
  ['用 bulkWrite 写入两个新编号并打印实际插入数。','const lab = db.getSiblingDB("xingkong_training");\nconst rows = lab.getCollection("bulk_" + new ObjectId().toHexString());\ntry {\n const result = rows.bulkWrite([{insertOne:{document:{_id:"x"}}}, {insertOne:{document:{_id:"y"}}}]);\n print(result.insertedCount);\n} finally { rows.drop(); }','2']),
  t(['MongoDB · Projection',mongo+'tutorial/project-fields-from-query-results/'],'为列表只取所需字段','用投影返回列表标题，并检查是否意外返回详情正文。',[
   '筛选决定哪些文档参与结果。投影决定这些文档的哪些字段出现在结果中。',
   '本例只返回 title，并将默认出现的 _id 排除。读回返回对象的键，可验证列表未取回正文。',
   '投影帮助保持清楚的数据契约。需要保护数据时，还应在接口层限制调用者可访问的文档和字段。'
  ],'const lab = db.getSiblingDB("xingkong_training");\nconst notes = lab.getCollection("projection_" + new ObjectId().toHexString());\ntry {\n notes.insertOne({title:"Plan", body:"Draft details"});\n const row = notes.findOne({}, {_id:0,title:1});\n print(Object.keys(row).sort().join(","));\n print(row.title);\n} finally { notes.drop(); }','title\nPlan',
  [['findOne','读取匹配的一份文档。'],['投影','指定结果需要哪些字段。'],['_id:0','从返回内容中去掉默认的标识字段。']],
  ['筛选和投影分别影响什么？','筛选影响行，投影影响字段','两者都只控制行数','投影会修改数据库字段','MongoDB 不会把返回的投影视为写入。'],
  ['把标题换成 Week plan。','title:"Plan"','title:"Week plan"','title\nWeek plan'],
  ['修复误把正文一起返回。','_id:0,title:1','_id:0,title:1,body:1'],
  ['只取一本书的页数，核对该对象只含 pages。','const lab = db.getSiblingDB("xingkong_training");\nconst books = lab.getCollection("projection_" + new ObjectId().toHexString());\ntry {\n books.insertOne({title:"Demo",pages:32});\n const result = books.findOne({}, {_id:0,pages:1});\n print(Object.keys(result).join(",") + " " + result.pages);\n} finally { books.drop(); }','pages 32']),
  t(['MongoDB · $facet',mongo+'reference/operator/aggregation/facet/'],'一次查询同时得到分页记录与总数','确保列表与总数来自同一批已筛选文档。',[
   '返回列表时，常需要知道总数。把共同条件放在 $facet 前，两支统计都会看到同一批符合条件的文档。',
   'items 分支先排序再取前两项，total 分支统计完整输入。本例保留 3 篇发布记录，只展示其中前两篇。',
   '没有匹配时，$count 分支会返回空数组，读取总数时用 0 作默认值。排序应包含可稳定区分记录的字段。'
  ],'const lab = db.getSiblingDB("xingkong_training");\nconst docs = lab.getCollection("facet_" + new ObjectId().toHexString());\ntry {\n docs.insertMany([{_id:1,live:true},{_id:2,live:false},{_id:3,live:true},{_id:4,live:true}]);\n const result = docs.aggregate([{$match:{live:true}},{$facet:{items:[{$sort:{_id:1}},{$limit:2}],total:[{$count:"n"}]}}]).toArray()[0];\n print(result.items.map(row => row._id).join(","));\n print(result.total[0]?.n ?? 0);\n} finally { docs.drop(); }','1,3\n3',
  [['$facet','让相同输入经过多条处理路径。'],['$count','统计当前分支收到的行数。'],['$limit','只保留指定数量的记录。']],
  ['把 limit 挪到 facet 之前，会发生什么？','总数也只统计已截短的数据','总数自动恢复真实值','只改列表排序','两个分支都会拿到提前截短的输入。'],
  ['把每页显示数量改为 1。','$limit:2','$limit:1','1\n3'],
  ['修复让总数跟着页大小一起截短的问题。','total:[{$count:"n"}]','total:[{$limit:2},{$count:"n"}]'],
  ['查询一条也不存在的 published:false 记录，核对 total 默认是 0。','const lab = db.getSiblingDB("xingkong_training");\nconst docs = lab.getCollection("facet_" + new ObjectId().toHexString());\ntry {\n docs.insertOne({published:true});\n const row = docs.aggregate([{$match:{published:false}},{$facet:{total:[{$count:"n"}]}}]).toArray()[0];\n print(row.total[0]?.n ?? 0);\n} finally { docs.drop(); }','0']),
 ]]],
 redis: [['批量缓存和有序数据进阶', [
  t(['Redis · MGET',redis+'mget/'],'批量读取时保留缺项的位置','一次查询三项内容，核对中间缺失不会移动后面的值。',[
   '当多个字符串键常一起读取时，MGET 可以在一个命令中请求。返回结果按键的输入顺序排列。',
   '本例第一个和第三个存在，中间缺失。返回的空值占据原本的位置，不能过滤后再按旧下标匹配。',
   '客户端处理缺项时应明确区分空字符串和缺失值。示例只使用寻找键时容易辨认的练习前缀。'
  ],'DEL study:mget:a study:mget:b study:mget:c\nMSET study:mget:a read study:mget:c write\nMGET study:mget:a study:mget:b study:mget:c','按顺序得到 read、空值、write。',
  [['MGET','一次读取多个字符串键。'],['MSET','一次给多项键写入字符串。'],['空值','保留缺失键在请求中的位置。']],
  ['中间键不存在，会影响后面的 write 所在位置吗？','不会，空值仍占据中间的位置','会，write 会补到第二位','会，MGET 将直接失败','返回顺序始终与输入键对应。'],
  ['给中间键写入 review 后再次读取。','MGET study:mget:a','SET study:mget:b review\nMGET study:mget:a','按顺序得到 read、review、write。'],
  ['修复请求顺序写反导致结果对应错误。','MGET study:mget:a study:mget:b study:mget:c','MGET study:mget:c study:mget:b study:mget:a'],
  ['批量比较一个空字符串和完全没设置的键。','DEL study:mget:known study:mget:missing\nSET study:mget:known ""\nMGET study:mget:known study:mget:missing','得到空字符串、空值两项。']),
  t(['Redis · ZRANK',redis+'zrank/'],'从有序集合取出成员的排名','区分排名下标和总分，并给缺席成员保留空值。',[
   '有序集合既存成员也存分数。排行榜可以按分数从高到低，排在第一的成员返回索引 0。',
   'ZREVRANK 返回降序排名。界面显示第几名时，要先检查不是空值，再把下标加一。',
   '同分也有确定顺序，但它不自动等于并列排名。需要并列时，应先决定展示规则。'
  ],'DEL study:rank:demo\nZADD study:rank:demo 5 A 12 B 9 C\nZREVRANK study:rank:demo B\nZREVRANK study:rank:demo C\nZREVRANK study:rank:demo D','依次得到 0、1、空值。',
  [['ZADD','设置成员和分数。'],['ZREVRANK','返回从高分到低分的下标。'],['空值','当前成员不存在。']],
  ['读到排名 0 能判断无人参加吗？','不能，它代表降序排名第一','能，0 代表缺席','能，0 就是该成员分数','排名下标和成员分数需要分别查询。'],
  ['把 C 提高到 15 分。','9 C','15 C','依次得到 1、0、空值。'],
  ['修复成了从低到高排列的问题。','ZREVRANK','ZRANK'],
  ['创建两个成员，验证降序第二名的索引是 1。','DEL study:rank:pair\nZADD study:rank:pair 10 alpha 8 beta\nZREVRANK study:rank:pair beta','返回 1。']),
  t(['Redis · SCAN',redis+'scan/'],'用游标分批查看练习键','按前缀遍历一组测试键，并理解何时结束。',[
   '键很多时可以用 SCAN 分批查看。第一笔从游标 0 开始，后续把响应中返回的游标传回去。',
   '样例用 redis-cli --scan 自动连续调用 SCAN。用前缀约束范围，排序只是为了让两项输出容易核对。',
   '单次响应为空也可能还有下一页。遍历过程中键变化时不能用扫描结果当成快照，程序要能容忍重复键。'
  ],'redis-cli MSET study:scan:alpha 1 study:scan:beta 2 >/dev/null\nredis-cli --scan --pattern "study:scan:*" | sort\nredis-cli DEL study:scan:alpha study:scan:beta >/dev/null','在专用空实例中输出 alpha、beta 对应的完整练习键。',
  [['游标','告诉下一次扫描从哪里继续。'],['MATCH','仅选择符合模式的键。'],['--scan','让 redis-cli 自动使用游标持续扫描。']],
  ['一次响应没有匹配项，应立即退出吗？','看到返回游标为 0 才结束','是，空响应必定结束','还应重置数据库','中间一批可能一个匹配项也没有。'],
  ['将模式改为只匹配 b 开头。','study:scan:*','study:scan:b*','只显示 study:scan:beta。'],
  ['修复错误前缀导致看不到练习键。','study:scan:*','study:unknown:*'],
  ['创建另一个练习键，并用具体前缀扫描出这一项。','redis-cli SET study:scanother:one book >/dev/null\nredis-cli --scan --pattern "study:scanother:*"\nredis-cli DEL study:scanother:one >/dev/null','输出 study:scanother:one。']),
 ]]],
};

for (const lesson of databaseCompletion.redis[0][1].slice(0, 2)) {
 lesson.lab.steps[0] = '在专用 Redis 实例打开 redis-cli，逐条输入例题命令并核对最后的观测。';
}
const scan = databaseCompletion.redis[0][1][2];
scan.sourceFile = 'lesson.sh';
scan.lab.steps[0] = '保存为 lesson.sh，在能访问专用 Redis 实例的 Bash 中执行 bash lesson.sh。';
