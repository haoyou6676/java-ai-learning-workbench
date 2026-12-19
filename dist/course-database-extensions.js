import {textbookTopic as t} from './course-authoring.js';
const schema=['MongoDB · JSON Schema 验证','https://www.mongodb.com/docs/manual/core/schema-validation/specify-json-schema/'];
const index=['MongoDB · 复合索引','https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/'];
const score=['Redis · 有序集合','https://redis.io/docs/latest/develop/data-types/sorted-sets/'];
const stream=['Redis · Stream','https://redis.io/docs/latest/develop/data-types/streams/'];

function mongo(body) {
 return 'const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\n' + body + '\n';
}

export const databaseExtensions = {
 mongodb: [['表结构约束与索引顺序', [
  t(schema,'用类型和范围保护学习记录','让集合拒绝负数时长。',[
   'MongoDB 文档结构可以灵活变化，集合仍能规定哪些字段必填以及允许哪些类型。新建集合时在 validator 中声明这些条件。',
   '例题先写入一条整数时长，再尝试写入负数。服务器返回验证错误时，记录不会被写入。只检查具体的错误编号，其他问题继续抛出。',
   '脚本为每次实验选用新的数据库名。把约束带进实际项目之前，应检查已有记录是否符合新规则。'
  ],mongo(`lab.createCollection("logs", {validator: {$jsonSchema: {
  bsonType: "object", required: ["minutes"],
  properties: {minutes: {bsonType: "int", minimum: 0}}
}}});
lab.logs.insertOne({minutes: NumberInt(30)});
try {
  lab.logs.insertOne({minutes: NumberInt(-2)});
  print("accepted");
} catch (e) {
  if (e.code !== 121) throw e;
  print("rejected");
}
print(lab.logs.countDocuments({}));`),'rejected\n1',
  [['validator','定义写入约束。'],['minimum','允许的最小值。'],['121','文档验证失败。']],
  ['输入负时长时集合怎样处理？','拒绝写入','用空值替换','自动改为绝对值','验证失败会报告错误。'],
  ['将第二笔调整为 2 分钟，确认写入成功。','NumberInt(-2)','NumberInt(2)','accepted\n2'],
  ['修复范围限制过宽的问题。','minimum: 0','minimum: -10'],
  ['为借阅记录建立整数库存约束，下限为零。尝试写入 0 后打印记录数。',mongo(`lab.createCollection("books", {validator: {$jsonSchema: {
  required: ["stock"], properties: {stock: {bsonType: "int", minimum: 0}}
}}});
lab.books.insertOne({stock: NumberInt(0)});
print(lab.books.countDocuments({}));`),'1']),
  t(index,'先观察复合索引的字段顺序','用索引信息核对查询设计。',[
   '复合索引由多个字段按顺序组成。学习记录常先按学生筛选，再按日期读取，此时应明确哪个字段排在前面。',
   '例题建成 student、day 的索引，再从索引信息里取得字段列表。这个检查只能证明索引定义与计划一致。',
   '要判断数据库实际有没有选择它，再按真实查询运行 explain。数据极少时，查询计划的选择也可能不同。'
  ],mongo(`lab.logs.createIndex({student: 1, day: -1}, {name: "by_student_day"});
const chosen = lab.logs.getIndexes().find(item => item.name === "by_student_day");
print(Object.keys(chosen.key).join(","));
print(chosen.key.day);`),'student,day\n-1',
  [['createIndex','按给定顺序建立索引。'],['getIndexes','列出实际索引定义。'],['-1','字段按降序索引。']],
  ['读取结果可以证明什么？','索引字段顺序已经创建正确','所有查询必用这个索引','不必再检查执行计划','创建成功和实际选择是两件事。'],
  ['把 day 改为升序并核对。','day: -1','day: 1','student,day\n1'],
  ['修复 student 和 day 排列颠倒。','student: 1, day: -1','day: -1, student: 1'],
  ['为 category、quantity 建复合索引，输出两个字段的顺序。',mongo(`lab.books.createIndex({category: 1, quantity: -1}, {name: "stock"});
print(Object.keys(lab.books.getIndexes().find(i => i.name === "stock").key).join(","));`),'category,quantity']),
 ]]],
 redis: [['统计区间与事件恢复', [
  t(score,'按分值区间统计参与人数','设定是否包含下界并核对条数。',[
   '有序集合给每个成员保存一份分值。想知道某个分值区间内的人数，可用 ZCOUNT，结果是区间内成员数。',
   '区间端点默认包含本身。左括号标成开区间时，刚好达到下界的分值会被排除。例题 20 到 30 分共有两项。',
   '练习命令使用专用的本地 Redis 实例和独立学习键。重复运行前应确认这些键只用于这次实验。'
  ],`DEL course:unit:score
ZADD course:unit:score 10 ana 20 ben 30 cam
ZCOUNT course:unit:score 20 30`,'2',
  [['ZADD','写入成员及分值。'],['ZCOUNT','数出分值区间内的成员。'],['20 30','默认包含两个端点。']],
  ['刚好 20 分会算在 20 到 30 里吗？','会','不会','只有字符串类型才算','默认是闭区间。'],
  ['改成 10 至 30 分。','score 20 30','score 10 30','3'],
  ['修复范围只统计到 20 分的问题。','score 20 30','score 20 20'],
  ['用独立练习键写入 60、70、80 三位同学，统计大于 60 且不超过 80 的人数。',`DEL course:unit:passing
ZADD course:unit:passing 60 a 70 b 80 c
ZCOUNT course:unit:passing (60 80`,'2']),
  t(stream,'从上次处理的事件编号继续读','用 XRANGE 读严格晚于检查点的消息。',[
   '事件流为消息保存有序的 ID。记录已经处理到的 ID 后，下次可以从这个位置继续读，减少重复处理。',
   '例题用显式 ID 建立两条消息。XRANGE 的左端使用开区间，所以从 1-0 之后读取只会得到 2-0。',
   '要做到断线恢复，检查点应在外部操作成功后保存。接收端可能重读消息，更新业务状态时要考虑幂等。'
  ],`DEL course:unit:stream
XADD course:unit:stream 1-0 name read
XADD course:unit:stream 2-0 name review
XRANGE course:unit:stream (1-0 +`,'只返回 2-0，即 name=review。',
  [['XADD','向流写入一条事件。'],['XRANGE','按编号范围读取。'],['(1-0','排除检查点自身。']],
  ['从 (1-0 到 + 读取，会包含 1-0 吗？','不会','会','只返回它','左括号表示排除边界。'],
  ['读取包含第一条在内的所有事件。','(1-0 +','1-0 +','依次返回 1-0 和 2-0。'],
  ['修复重新读到检查点的问题。','(1-0 +','1-0 +'],
  ['写两条编号为 5-0、6-0 的通知，读出 5-0 之后的事件。',`DEL course:unit:notices
XADD course:unit:notices 5-0 title soon
XADD course:unit:notices 6-0 title now
XRANGE course:unit:notices (5-0 +`,'只返回 6-0，即 title=now。']),
 ]]],
};
for (const lesson of databaseExtensions.redis[0][1]) {
 lesson.lab.steps[0] = '只在专用的练习 Redis 实例中，把代码逐行输入 redis-cli。核对最后一条命令的结果，前两条是准备数据。';
}
