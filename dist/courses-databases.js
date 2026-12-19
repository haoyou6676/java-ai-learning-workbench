import {topic as t,subject as s} from './course-authoring.js';
import {mysqlDefinition as mysql} from './course-mysql.js';
import {postgresDefinition as postgres} from './course-postgres.js';
const mongoCode=(body,seed='[{id:1,name:"Java",minutes:25,done:true},{id:2,name:"Java",minutes:40,done:false},{id:3,name:"Rust",minutes:15,done:true}]')=>'const c=db.getSiblingDB("xingkong_training").getCollection("lesson_"+new ObjectId().toHexString());\ntry {\n c.insertMany('+seed+');\n '+body+'\n} finally { c.drop(); }';
const mongo=s('mongodb','MongoDB','理解文档、嵌套数组与聚合，按真实记录组织学习数据。','lesson.js','安装MongoDB与mongosh并连接本机独立练习实例。脚本在xingkong_training库创建随机名称的新集合，finally仅清理本脚本创建的集合。复制完整脚本到mongosh运行，不交给普通Node解释器。','https://www.mongodb.com/docs/manual/tutorial/getting-started/',[
 ['文档与基本操作',[
 t('文档、BSON与集合','选择合适的字段类型而非全部存文字。',[
 'MongoDB使用文档组织记录，集合容纳相关文档。字段能有不同BSON类型，但灵活不等于没有结构约定，时长、日期和完成状态仍需一致表达。',
 '本例建立随机练习集合并统计三条虚构记录，最后只清理自己创建的集合。实际站点需要另外的验证规则和权限，不能随意把任意对象都保存为正式记录。',
 '先观察每条文档的字段与类型，再修改数据。mongosh提供数据库对象和方法，与浏览器或普通Node环境不同，不能因为都写JavaScript就认作同一运行器。'
 ],mongoCode('print(c.countDocuments({}));'),'记录数量为3。',[['countDocuments','统计符合条件的文档。'],['BSON','文档所用的数据类型系统。'],['集合','组织相关文档。']],['字段灵活是否意味着不需要约定类型？','不是','是','只要字段名相同就不需要','类型一致性仍影响查询与业务规则。'],['只统计Java记录。','countDocuments({})','countDocuments({name:"Java"})','数量为2。'],['修复集合中记录未计入的筛选。','countDocuments({})','countDocuments({name:"Python"})'],['独立统计Rust记录。','countDocuments({})','countDocuments({name:"Rust"})','数量为1。']),
 t('筛选与布尔类型','条件需要同时满足，类型也要匹配。',[
 '查询对象描述筛选规则，多个字段默认需要同时满足。完成状态true与字符串文字并非同一种值，混用会让看起来相同的数据进入不同路径。',
 '本例只统计已完成且时长至少20的记录，结果只有Java25。正时长不等于已完成，筛选必须表达业务事实，而不是只挑一个看着顺眼的字段。',
 '测试0、负数、未完成和类型不同的记录。查询成功返回0条也可能是正常结果，应区分“没有匹配”和服务根本没有连接成功。'
 ],mongoCode('print(c.countDocuments({done:true,minutes:{$gte:20}}));'),'符合完成与时长条件的记录只有1条。',[['countDocuments','对明确筛选条件计数。'],['$gte','大于或等于。'],['true','布尔完成状态。']],['布尔true与文字"true"一定匹配同一类数据吗？','不是','是','只看字段名','值的类型参与匹配。'],['把时长阈值改为10。','minutes:{$gte:20}','minutes:{$gte:10}','完成记录有2条。'],['修复忽略完成状态。','done:true,minutes','minutes'],['将阈值提高到30。','minutes:{$gte:20}','minutes:{$gte:30}','没有符合的已完成记录。']),
 t('投影、排序与数量限制','只取需要字段，并明确结果顺序。',[
 '投影决定返回哪些字段，排序决定顺序，limit限制数量。它们不应被混为一件事，少返回字段也不意味着已经做完访问授权。',
 '本例隐藏_id并只展示名称和时长，再按时长降序。数据量大时需要结合索引分析，小样本的结果好看并不证明生产查询高效。',
 '先核对字段集合，再核对排序与条数。普通投影的包含和排除有约束，不能无规则混写；不应把账号内部字段全部取回再寄望前端不展示。'
 ],mongoCode('printjson(c.find({},{_id:0,name:1,minutes:1}).sort({minutes:-1,id:1}).limit(2).toArray());'),'取到Java40与Java25，仅含name和minutes。',[['find','按条件查询并设置投影。'],['sort','明确排序。'],['limit','限制结果条数。']],['少返回几个字段是否等于完成权限检查？','不等于','等于','只要隐藏_id就等于','数据形状与访问权限要分别处理。'],['只返回最高时长的一项。','limit(2)','limit(1)','只返回Java40。'],['修复排序方向相反。','minutes:-1','minutes:1'],['取前三项并按降序观察。','limit(2)','limit(3)','Java40、Java25、Rust15。']),
 t('更新操作符与局部修改','避免把局部更新写成整份文档替换。',[
 '更新文档时要分清修改字段与替换整条资料。$set改变指定字段，$inc按数值累加，不应为了修改一分钟就丢掉名称和完成状态等其他字段。',
 '本例只给id1增加5分钟并改为完成，再查询结果。按稳定身份定位比用可能重复的课程名更新单条记录更清楚。',
 '先核对匹配数量与修改数量，再看文档其他字段是否保留。重复请求会重复累加，真实接口仍需幂等设计，不能把$inc当成所有重试问题的答案。'
 ],mongoCode('c.updateOne({id:1},{$inc:{minutes:5},$set:{done:true}});\n print(c.findOne({id:1}).minutes);'),'id1时长为30，其余字段保留。',[['updateOne','修改匹配的一条文档。'],['$set','设置指定字段。'],['$inc','按数值增加。']],['对同一请求重复执行$inc会自动保持幂等吗？','不会，会再次累计','会','只对整数会','累加与幂等重试需要分别设计。'],['将增量改为10。','minutes:5','minutes:10','id1时长35。'],['修复修改了错误记录。','updateOne({id:1}','updateOne({id:3}'],['将增量设为2并核对27分钟。','minutes:5','minutes:2','id1时长27。'])
 ]],
 ['数组、聚合与索引',[
 t('数组条件与elemMatch','让多个条件落在同一个数组元素上。',[
 '嵌套数组可能包含多条学科表现。分别检查学科和分数，可能由不同数组元素各满足一半，结果并不是你想找的同一条合格记录。',
 '本例使用$elemMatch，要求同一元素同时满足Java与至少60分。Java40、Rust90不能拼成“Java合格”，这个反例有助于理解条件的作用范围。',
 '先手工列出每个元素的事实，再对照查询结果。数组建模与索引还需结合查询模式，不能只因嵌套方便就把无限增长的记录都放进一份大文档。'
 ],mongoCode('print(c.countDocuments({scores:{$elemMatch:{subject:"Java",score:{$gte:60}}}}));','[{scores:[{subject:"Java",score:40},{subject:"Rust",score:90}]}]'),'匹配数量为0。',[['countDocuments','统计满足数组条件的文档。'],['$elemMatch','同一数组元素满足多个条件。'],['作用范围','明确条件针对哪个对象。']],['Java40与Rust90可以证明Java达到60吗？','不能','可以，因为存在90','只要在同一个文档就可以','多个条件必须落在同一个目标元素。'],['查询Rust是否达到60。','subject:"Java",score:{$gte:60}','subject:"Rust",score:{$gte:60}','匹配数量为1。'],['修复把Java门槛误写为30。','score:{$gte:60}','score:{$gte:30}'],['查询Java达到40的记录。','score:{$gte:60}','score:{$gte:40}','匹配数量为1。']),
 t('聚合管道与分组统计','按阶段组织筛选和累计。',[
 '聚合管道把转换拆成有顺序的阶段。$match筛选文档，$group按键累计，$sort明确结果顺序；阶段顺序改变时，统计含义也可能改变。',
 '本例先保留已完成记录，再按课程累计时长。若先把所有记录累加后再猜哪些完成，原始状态信息可能已经被折叠丢掉。',
 '先查看筛选后的中间结果，再核对每组总量。大数据场景还要考虑索引与内存，管道更长不代表规则更完整。'
 ],mongoCode('printjson(c.aggregate([{$match:{done:true}},{$group:{_id:"$name",total:{$sum:"$minutes"}}},{$sort:{_id:1}}]).toArray());'),'Java累计25，Rust累计15。',[['aggregate','执行分阶段数据处理。'],['$match','筛选进入后续阶段的数据。'],['$group','按键聚合。']],['需要只统计完成记录时，通常应在哪里保留条件？','折叠信息前先筛选','统计完再随便删一行','只改输出标题','阶段顺序要保留需要的业务事实。'],['只统计已完成且至少20分钟的记录。','{$match:{done:true}}','{$match:{done:true,minutes:{$gte:20}}}','仅Java累计25。'],['修复统计把未完成也计入。','{$match:{done:true}}','{$match:{}}'],['只统计已完成且至少10分钟的记录。','{$match:{done:true}}','{$match:{done:true,minutes:{$gte:10}}}','Java25、Rust15。']),
 t('unwind与记录放大','拆开数组前先理解统计粒度。',[
 '一条文档含多个标签时，$unwind会按元素把它展开成多行。展开后的行数不再等于原始课程数，统计前必须先说明现在一行代表什么。',
 '本例把两门课的标签展开后按标签计数，共同标签会有两次。若同时累加课程时长，可能因每门课的多个标签重复计算，不能忽略这个放大效应。',
 '先画出展开前后的清单，再核对计数。空数组和缺失字段的保留策略要另外指定，不能把它们的默认行为当成所有业务都合适。'
 ],mongoCode('printjson(c.aggregate([{$unwind:"$tags"},{$group:{_id:"$tags",count:{$sum:1}}},{$sort:{_id:1}}]).toArray());','[{name:"Java",tags:["backend","basic"]},{name:"Rust",tags:["basic"]}]'),'backend为1，basic为2。',[['aggregate','处理展开后的数据。'],['$unwind','将数组展开为逐元素记录。'],['统计粒度','说明一行代表课程还是标签。']],['unwind后的行数永远等于原课程数吗？','不是','是','只有标签短时是','数组展开会改变数据粒度。'],['把Rust标签改为systems。','tags:["basic"]','tags:["systems"]','backend、basic、systems各1。'],['修复展开字段名拼错。','$unwind:"$tags"','$unwind:"$tag"'],['将Rust的标签改为backend。','tags:["basic"]','tags:["backend"]','backend为2，basic为1。']),
 t('唯一索引与实际约束','让重复身份在存储边界被发现。',[
 '索引不仅服务查询，也可以声明唯一约束。唯一索引需要对应真正的业务身份，不能把可能重复的显示名称一律当作全系统唯一标识。',
 '本例为教学id建唯一索引，再尝试插入重复id并查看错误代码。真实数据库已有重复数据时建索引可能失败，应先调查而不是直接清空资料。',
 '验证重复失败后原记录仍存在，再插入新id。索引会增加写入与空间成本，查询性能也要结合explain，而非只看索引数量。'
 ],mongoCode('c.createIndex({id:1},{unique:true});\n try{c.insertOne({id:1,name:"重复"});}catch(e){print(e.code);}\n print(c.countDocuments({}));'),'出现重复键错误11000，原记录仍为3条。',[['createIndex','建立索引与约束。'],['unique','要求索引键唯一。'],['错误11000','本例的重复键错误。']],['业务库有重复数据导致建索引失败时应怎么办？','先调查与制定修正规则','直接清空所有资料','忽略错误宣称成功','结构修正必须保护真实数据。'],['为新id4插入记录。','id:1,name:"重复"','id:4,name:"新课程"','插入成功，记录为4条。'],['修复未启用唯一约束。','unique:true','unique:false'],['为新id5插入记录并核对数量。','id:1,name:"重复"','id:5,name:"新课程"','插入成功，记录为4条。']),
 t('综合：更新后统计有效学习','区分记录事实、重复动作与报表。',[
 '先维护记录，再按明确规则生成报表。完成状态与时长都要匹配，不能把未完成计划混进已学统计，也不能把显示名称当作稳定记录身份。',
 '本例先把id2设为完成，再按课程统计正时长。这里的更新和查询是独立操作，不宣称提供跨文档事务；真实并发一致性需要另外设计。',
 '独立题换记录状态并手算结果，检查空组与重复课程。平台保存的是你的实验记录，数据库的真实运行仍需在对应本地实例中验证。'
 ],mongoCode('c.updateOne({id:2},{$set:{done:true}});\n printjson(c.aggregate([{$match:{done:true,minutes:{$gt:0}}},{$group:{_id:"$name",total:{$sum:"$minutes"}}},{$sort:{_id:1}}]).toArray());'),'Java累计65，Rust累计15。',[['aggregate','根据更新后的事实生成统计。'],['updateOne','按稳定id修改一条记录。'],['一致性范围','明确单操作与跨文档保证的区别。']],['连续两个独立操作等于跨文档事务吗？','不等于','等于','只要在同一脚本就等于','原子性范围要由真实数据库机制决定。'],['保持id2未完成并核对原统计。','{$set:{done:true}}','{$set:{done:false}}','Java25、Rust15。'],['修复更新了错误的id。','updateOne({id:2}','updateOne({id:3}'],['把id1改为未完成，再统计。','updateOne({id:2},{$set:{done:true}})','updateOne({id:1},{$set:{done:false}})','只有Rust累计15。'])
 ]]
],{category:'数据库',prerequisiteIds:['javascript','sql']});

const redis=s('redis','Redis','围绕计数、缓存、队列与排行榜，理解数据结构和一致性边界。','lesson.redis','使用独立的 Redis 7 或更新版本作为练习环境。普通命令可在 redis-cli 逐行执行；标有 lesson.sh 的课使用 Bash。练习键以 study: 或 course: 开头。遇到动态 ID 或过期秒数，按题目给出的范围核对。','https://redis.io/docs/latest/develop/data-types/',[
 ['值、时间与集合',[
 t('String与原子计数','区分不存在、文字零和可增加的数值。',[
 'Redis的String可以保存文本与可按命令解释的整数。GET缺失键和GET到文字零是不同结果，缓存逻辑不能只用一个真假判断把它们混在一起。',
 '本例先设置练习计数为0，再用INCRBY原子增加。原子命令避免客户端先读后写的竞争，但业务是否允许重复累计仍需要额外约定。',
 '只在独立练习实例使用study键，不操作其他资料。先看SET、INCRBY与GET各自返回什么，再测试非整数值，避免把类型错误当成网络断开。'
 ],'SET study:counter 0\nINCRBY study:counter 5\nGET study:counter','最终计数为5。',[['INCRBY','原子增加整数值。'],['String','保存文本或整数表示。'],['缺失键','没有该值，不等于真实零。']],['GET缺失与GET到0是同一事实吗？','不是','是','只看字体','存在性与数值内容需要分开。'],['把增加量改为8。','counter 5','counter 8','最终计数为8。'],['修复把增加命令误写为减少。','INCRBY','DECRBY'],['为12次练习增加计数。','counter 5','counter 12','最终计数为12。']),
 t('过期时间与缓存生命周期','把数据存在多久写成明确规则。',[
 '缓存适合可以重新取得的数据，过期策略决定旧值何时失效。设置过期不等于数据永远可靠，也不意味着它已经安全持久化到长期存储。',
 '本例用SET同时写入值和60秒过期，避免分成两条命令时中途失败留下无过期键。TTL会随真实时间变化，不能把每次输出都写死成60。',
 '立刻读值与TTL，再等待失效观察缺失状态。TTL中的负值有特定含义，真实缓存还要考虑穿透、击穿与一致性，不能只记一个EX参数。'
 ],'SET study:cache Java EX 60\nGET study:cache\nTTL study:cache','值为Java，未过期时TTL在0到60秒范围内。',[['TTL','剩余过期时间。'],['EX','设置秒级过期。'],['缓存','可按规则重建的临时数据。']],['TTL一定每次精确显示60吗？','不会，真实时间在流逝','一定','只要网络快就一定','动态结果应按范围与状态解释。'],['把过期时间改为90秒。','EX 60','EX 90','未过期TTL在0到90秒范围。'],['修复忘记设置过期。',' EX 60',''],['使用30秒的短缓存。','EX 60','EX 30','值可读，过期范围为0到30秒。']),
 t('Hash与一条记录的字段','按字段更新，不把整个对象反复编码。',[
 'Hash适合按字段组织一条资料，HSET更新指定字段，HGET读取单个字段。它与数据库关系表不是同一概念，不能自动提供任意复杂查询。',
 '本例在学习卡里保存课程名和时长，再按字段增加分钟。字段缺失与值为0要区分；读取到的文字还需由应用按约定解释类型。',
 '先核对单字段，再观察整个记录。不要把所有学生塞进一个无限增长的大Hash而忽略访问与失效粒度，键结构应围绕实际读取和更新设计。'
 ],'HSET study:card name Java minutes 20\nHINCRBY study:card minutes 5\nHGET study:card minutes','minutes为25。',[['HSET','设置Hash字段。'],['HINCRBY','增加数值字段。'],['字段粒度','按实际更新需求设计记录。']],['Hash会自动提供关系数据库的任意JOIN吗？','不会','会','只要字段超过两个就会','数据结构能力与数据库查询模型需要区分。'],['把增量改为10。','minutes 5','minutes 10','minutes为30。'],['修复修改了错误字段。','HINCRBY study:card minutes','HINCRBY study:card minute'],['为记录增加2分钟。','minutes 5','minutes 2','minutes为22。']),
 t('List与顺序队列','先确定从哪一端进出。',[
 'List支持两端操作，可以表达简单队列或栈。左入右出与左入左出对应不同顺序，先画出数据流再选择命令，而不是只记缩写。',
 '本例先清理自己的练习键，再从右边依次加入Java和Rust，从左边取出Java。简单取出会移除元素，不等于具备完整的失败重试与消息确认。',
 '测试空队列与连续取出。真实任务系统需要考虑消费者崩溃后的恢复，不能因为一对push和pop能工作就宣称已经有可靠消息服务。'
 ],'DEL study:queue\nRPUSH study:queue Java Rust\nLPOP study:queue\nLRANGE study:queue 0 -1','先取出Java，剩余Rust。',[['RPUSH','从右端追加。'],['LPOP','从左端取出并移除。'],['可靠队列','还需确认、重试与恢复等机制。']],['普通LPOP成功就代表任务已经可靠处理完成吗？','不代表','代表','只要内容是文本就代表','取走消息与完成业务处理是两回事。'],['将第二项改为Python。','Java Rust','Java Python','先取Java，剩余Python。'],['修复FIFO队列方向写反。','LPOP study:queue','RPOP study:queue'],['让Rust先进入队列。','Java Rust','Rust Java','先取Rust，剩余Java。']),
 t('Set与唯一成员','把去重与排序要求分别考虑。',[
 'Set表达不重复的成员，适合已学习知识点集合。成员再次加入不会自然增加一份，和List中的重复项语义不同。',
 '本例重复加入Java，最终只有两个不同成员。Set不保证SMEMBERS的展示顺序，不能把一次输出的顺序当作课程排序规则。',
 '先检查数量与成员存在性，再考虑交集等操作。若业务需要按时间或分数排列，应选择其他结构或单独维护排序信息。'
 ],'DEL study:known\nSADD study:known Java Java Rust\nSCARD study:known\nSISMEMBER study:known Java','唯一成员数为2，Java存在。',[['SADD','加入唯一成员。'],['SCARD','取得成员数量。'],['SISMEMBER','检查指定成员是否存在。']],['SMEMBERS结果顺序可以当作固定课程顺序吗？','不可以','永远按插入','永远按字母','唯一集合与有序列表职责不同。'],['加入新的Python成员。','Java Java Rust','Java Python Rust','唯一成员数为3。'],['修复统计了错误键。','SCARD study:known','SCARD study:unknown'],['改为Java与Python两种成员。','Java Java Rust','Java Java Python','唯一成员数仍为2。'])
 ]],
 ['排序与一致性',[
 t('Sorted Set与学习排行榜','把分数和成员身份分开。',[
 '有序集合为每个成员关联分数，适合排行榜与时间排序。相同成员更新分数而非新增一份，成员身份必须稳定，不能只用可能重复的昵称。',
 '本例用课程名作为教学成员，按分钟分数降序读取。分数相同会有约定的并列顺序，真实榜单需要明确规则与是否允许并列。',
 '测试分数更新、并列和空结果，再决定分页。排行榜只反映这个指标，不能把学习分钟直接等同于能力排名。'
 ],'DEL study:rank\nZADD study:rank 20 Java 30 Rust\nZRANGE study:rank 0 -1 REV WITHSCORES','降序为Rust30、Java20。',[['ZADD','设置成员及分数。'],['ZRANGE','按范围读取有序成员。'],['REV','反向读取排序结果。']],['学习分钟排行等于编程能力排行吗？','不等于','等于','只要数值很大就等于','指标需要按真实含义解释。'],['把Java分数改为40。','20 Java','40 Java','Java40排在Rust30前。'],['修复要求降序却忘记REV。',' REV WITHSCORES',' WITHSCORES'],['用Java15分钟核对排名。','20 Java','15 Java','Rust30仍在Java15前。']),
 t('MULTI与EXEC的保证范围','区分顺序执行与自动回滚。',[
 'Redis事务把一组命令排队后一起执行，客户端不能把它直接类比成关系数据库的全部事务行为。执行期某条命令错误，并不自动撤销其他已执行命令。',
 '本例先设置计数，再在MULTI中增加并写完成标记。观察QUEUED与EXEC的结果，分清排队成功和每条命令实际执行成功。',
 '额外实验可把计数改成非整数，观察执行错误与其他命令结果。不要在真实业务实例中用大范围清理命令“重来”，保持练习范围明确。'
 ],'SET study:tx:count 0\nMULTI\nINCRBY study:tx:count 5\nSET study:tx:done yes\nEXEC\nGET study:tx:count\nGET study:tx:done','计数为5，完成标记为yes。',[['MULTI','开始命令排队。'],['EXEC','执行已排队命令。'],['执行错误','需要逐条检查，不自动回滚全部结果。']],['EXEC中一条命令执行错误会自动撤销所有成功命令吗？','不会','一定会','只要写了MULTI就会','Redis事务与关系数据库回滚语义不同。'],['把事务增量改为8。','count 5','count 8','计数为8，标记仍为yes。'],['修复计数方向。','INCRBY','DECRBY'],['将增量设为12。','count 5','count 12','计数为12。']),
 t('Lua与原子规则','把短小的读改写规则放在服务器侧。',[
 '多条相关命令需要不中途被其他请求插入时，可以用短小Lua脚本表达原子规则。它不是让任意复杂计算都适合搬进Redis的理由。',
 '本例通过KEYS与ARGV传入键和值，不把外部输入拼接成脚本源码。脚本执行会占用服务器处理时间，必须避免无限循环和不受控的大数据扫描。',
 '先用固定小输入验证，再检查错误路径。原子执行不代表脚本出错时会自动回滚此前所有命令，设计时仍要尽量先校验再修改。'
 ],'SET study:lua 0\nEVAL "return redis.call(\'INCRBY\',KEYS[1],ARGV[1])" 1 study:lua 5\nGET study:lua','返回并保存计数5。',[['EVAL','执行短小Lua脚本。'],['KEYS','传入脚本访问的键。'],['ARGV','传入参数值而非拼接源码。']],['Lua脚本适合无界循环扫描全部数据吗？','不适合，会阻塞服务','最适合','只要代码短就适合','服务器侧执行仍需限制工作量。'],['将参数改为8。','study:lua 5','study:lua 8','返回并保存8。'],['修复脚本把增加改成减少。','\'INCRBY\'','\'DECRBY\''],['为12次计数验证相同原子规则。','study:lua 5','study:lua 12','返回并保存12。']),
 t('Stream与可追踪记录','保留事件标识而不只取走一段文字。',[
 'Stream记录带标识的事件，适合需要追踪读取位置的场景。消息写入、被读取和业务处理完成仍是不同事实，不能因为出现一个ID就宣称任务成功。',
 '本例写入课程与时长并读取事件。自动生成的ID取决于真实运行，讲义只约定字段和记录关系，不编造固定时间戳。',
 '真实可靠消费还需要消费者组、确认和待处理恢复。先理解最小记录与读取，再进入这些专题，避免把一个简单XADD例子包装成完整消息平台。'
 ],'DEL study:events\nXADD study:events * course Java minutes 25\nXRANGE study:events - +','得到动态事件ID，并读到course为Java、minutes为25。',[['XADD','追加事件。'],['XRANGE','按ID范围读取事件。'],['确认','与读取分开的业务处理步骤。']],['读到Stream记录就代表业务已经完成吗？','不代表','代表','只要有ID就代表','可靠消费还需确认与恢复设计。'],['把事件课程改为Rust。','course Java','course Rust','读到Rust及25分钟，ID仍动态生成。'],['修复读取了错误流键。','XRANGE study:events','XRANGE study:event'],['记录Python40分钟事件。','course Java minutes 25','course Python minutes 40','读到Python与40分钟。']),
 t('综合：临时学习状态与缓存边界','让缓存、计数和长期记录各有职责。',[
 '学习过程可以用Redis记录短期状态，但教材、账号和长期能力证据需要明确的持久化设计。缓存丢失后系统应能恢复，而不是把临时键当成唯一历史。',
 '本例保存短期课程状态和计数，设置过期并核对字段。相同客户端重试可能重复增加，实际接口应使用事件身份等方式设计幂等。',
 '独立题换课程并检查缺失、过期与重试。记录真实TTL范围和字段值，再解释哪些能重建、哪些必须长期保存，不仅是把命令执行一遍。'
 ],'HSET study:session course Java minutes 25\nEXPIRE study:session 60\nHGET study:session course\nHGET study:session minutes\nTTL study:session','短期状态为Java25分钟，未过期TTL在0到60之间。',[['EXPIRE','为已有键安排失效。'],['缓存边界','区分可重建状态与长期事实。'],['幂等重试','避免同一事件被重复累计。']],['临时缓存丢失后应该怎样设计系统？','能按约定从长期事实恢复','宣称学生全部学过','永久删除所有账号','缓存生命周期不能替代完整数据策略。'],['把课程改为Rust。','course Java','course Rust','短期状态为Rust25分钟。'],['修复TTL被设置得过长。','EXPIRE study:session 60','EXPIRE study:session 60000'],['记录Python40分钟的短期状态。','course Java minutes 25','course Python minutes 40','状态为Python40分钟并有明确过期。'])
 ]]
],{category:'数据库',prerequisiteIds:['sql']});
export const databaseCourses=[mysql,postgres,mongo,redis];
