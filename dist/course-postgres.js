import {postgresFiles} from './postgres-practice-files.js';
import {topic,subject} from './course-authoring.js';
function p(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'postgresql-'+id,lab:{title,steps:['连接自己独立的PostgreSQL17练习库，新会话执行完整lesson.sql；psql -X -q -A -t -F 制表符可核对输出。不是网站SQLite运行器，不在业务库运行。',practice[0],project[0]],verify:'核对 '+result+'，并实测本课指定失败或边界。区分进程内描述、实际数据库、双会话与本人记录，不把单次成功当生产验收。'}};}
const sql=body=>"SET client_encoding='UTF8';\nSET client_min_messages='warning';\nSET timezone='UTC';\n"+body+'\n';
const table=(name,fields,rows,query)=>sql(`CREATE TEMP TABLE ${name}(${fields});\nINSERT INTO ${name} VALUES ${rows};\n${query}`);
const groups=[
['连接、类型与明确的数据表达',[
p(11,'psql、服务与当前练习库','分清终端客户端、服务端和实际连接。',[
'PostgreSQL是管理数据的服务，psql是发送SQL的客户端。装好编辑器或保存.sql文件，不表示数据库已经启动并接受请求。',
'本例连接独立练习库，核对当前库不为空并计算1加2。结果来自服务真实执行，网页没有把SQLite替换成PostgreSQL。',
'主机、端口、账号和库名需要对应自己的环境，密码不要写到共享命令或截图。psql元命令与普通SQL也不同。',
'psql的X选项不读取个人启动脚本，q隐藏命令标签，A与t便于精确核对结果。真实学习仍应知道列表示什么。',
'先确认连接再执行后续脚本，区分认证失败和SQL错误。所有课程使用假数据与独立库，不修改主网站账号。'
],sql('SELECT current_database() IS NOT NULL,1+2;'),'t\t3',
[['psql','实际数据库客户端。'],['服务端','执行SQL和管理存储。'],['当前库','连接所选择的数据库。']],
['保存SQL文件就证明数据库已运行吗？','不能','能','文件有后缀就能','需要真实连接与请求。'],
['计算改为1加4。','1+2','1+4','t\t5'],['修复错判没有选择数据库。','IS NOT NULL','IS NULL'],
['阅读连接核对已选库，计算2加3。',sql('SELECT current_database() IS NOT NULL,2+3;'),'t\t5']),

p(1,'临时表与明确的字段类型','用原生布尔和整数保存各自含义。',[
'课程名、分钟和完成状态有不同类型。PostgreSQL提供原生boolean，不必把所有数据变成没有约束的文字。',
'本例临时表保存Java25分钟和true，psql输出布尔t。这里的显示不是数字1，但真实字段仍是布尔语义。',
'临时表属于当前连接，结束后消失，不能保存长期账号。每课新会话执行，避免重名而随意删除业务表。',
'CHECK明确非负分钟，NOT NULL明确不得缺失。允许零和允许NULL不是一件事，应分别声明。',
'先核对三列，再改分钟和布尔状态。独立阅读记录同样把页数、标题与完成拆成清楚字段。'
],table('sessions','name text NOT NULL,minutes integer NOT NULL CHECK(minutes>=0),done boolean NOT NULL',"('Java',25,true)",'SELECT name,minutes,done FROM sessions;'),'Java\t25\tt',
[['TEMP TABLE','当前连接的临时表。'],['boolean','原生真假类型。'],['CHECK','数据库范围约束。']],
['临时表能代替长期账号存储吗？','不能','能','用了NOT NULL就能','生命周期随连接结束。'],
['分钟改40。',"('Java',25,true)","('Java',40,true)",'Java\t40\tt'],['修复合法记录被错误约束拒绝。','minutes>=0','minutes>=30'],
['阅读星图12页未完成，原生布尔false。',table('reads','title text,pages integer,done boolean',"('星图',12,false)",'SELECT title,pages,done FROM reads;'),'星图\t12\tf']),

p(12,'显式转换与整数除法','看清类型如何影响计算结果。',[
'同样两个数字相除，整数除法与数值小数除法结果不同。类型不仅影响存储，也会改变表达式语义。',
'本例5除2作为整数得到2，把5转numeric后得到2.5，再ROUND保留一位。双冒号是PostgreSQL常见显式转换写法。',
'CAST是另一种清楚写法，转换失败应反馈错误，不能把任意文字偷偷当零。正式输入还需范围和格式校验。',
'整数截断与金额舍入不能混淆，统计平均也不能先除成整数再补小数。先明确单位与所需精度。',
'先核对2与2.5，再换分子，独立阅读平均页数明确用numeric。解释为什么计算过程影响答案。'
],sql('SELECT 5/2,ROUND(5::numeric/2,1);'),'2\t2.5',
[['::numeric','显式转为精确数值。'],['整数除法','去掉小数部分。'],['CAST','另一种类型转换写法。']],
['5/2的整数结果自动等于2.5吗？','不是','是','有SELECT就是','操作数类型影响除法。'],
['分子改7。','5','7','3\t3.5'],['修复小数分支忘了转换。','5::numeric/2','5/2'],
['阅读7页分2次，整数3与小数3.5。',sql('SELECT 7/2,ROUND(CAST(7 AS numeric)/2,1);'),'3\t3.5']),

p(13,'Unicode文字、字符与字节','标题长度和文件大小用不同单位。',[
'中文字符在UTF8中通常占多个字节。用户标题限制十个字符，不等于上传文件最多十个字节，不能用同一数字混着判断。',
'本例星空两个字符、六字节，char_length和octet_length分别回答两种长度。连接编码明确为UTF8以保证含义。',
'复杂Emoji可能包含多个码点，字符长度也不一定等于视觉上几个图标。数据库函数不是完整文字排版测量器。',
'文本显示宽度、索引字节和存储单位也应区别。不要因为前端输入框看起来短，就跳过后端验证。',
'先核对中文，再换英文，独立阅读标题测三个汉字。用准确单位解释过长问题。'
],sql("SELECT char_length('星空'),octet_length('星空');"),'2\t6',
[['char_length','字符计数。'],['octet_length','字节计数。'],['UTF8','明确连接编码。']],
['两个汉字必然只有两个UTF8字节吗？','不是','是','字体小就是','单位不同。'],
['改成abc。',"'星空'","'abc'",'3\t3'],['修复第一项也算成字节。',"char_length('星空')","octet_length('星空')"],
['阅读标题星空图测字符3和字节9。',sql("SELECT char_length('星空图'),octet_length('星空图');"),'3\t9']),

p(14,'numeric与精确十进制','金额与确定精度数据不要混用近似类型。',[
'numeric可以保存确定精度十进制值，适合某些金额与精确计量。浮点适合近似数值，二者用途不同。',
'本例两项0.10与0.20按numeric八位两位小数保存，求和得到0.30。显示尾零不表示多出另一种金额。',
'类型仍不能替业务决定何时舍入、怎样分摊。超范围与小数位更多的输入需要明确处理，不靠字段名amount猜规则。',
'COUNT和SUM回答不同问题，精确数值也要按正确范围统计。不要把数据类型正确误认为整张报表都正确。',
'先核对0.30，再换第二项，独立阅读费用写清单位。精度与口径都明确，才能验证结果。'
],table('fees','amount numeric(8,2)','(0.10),(0.20)','SELECT SUM(amount) FROM fees;'),'0.30',
[['numeric','精确十进制类型。'],['精度','总位数与小数位。'],['单位','金额需明确元或分。']],
['使用numeric就不需要舍入规则了吗？','仍需要','不需要','金额小就不用','类型与业务合同不同。'],
['第二项改0.40。','(0.20)','(0.40)','0.50'],['修复总额错写平均。','SUM(amount)','AVG(amount)'],
['书费12.50与7.25相加。',table('book_fees','amount numeric(8,2)','(12.50),(7.25)','SELECT SUM(amount) FROM book_fees;'),'19.75'])
]],
['布尔、身份、缺失与时间',[
p(15,'原生布尔与未知状态','三种状态需要明确展示含义。',[
'boolean保存true或false，如果字段允许NULL还会有未知状态。尚未测验不能自动解释为答错，数据模型应保留证据差异。',
'本例true、false与NULL分别显示完成、继续和未记录。CASE先判断IS NULL，避免把未知直接塞进false分支。',
'IS TRUE等判断能明确处理三值逻辑。WHERE done只留下true，false和NULL都会不进入结果，但含义仍不相同。',
'正式完成状态若必填，应加NOT NULL与默认值。是否需要未知状态由业务决定，不因为支持NULL就到处放缺失。',
'先核对三种标签，再改一项。独立阅读也区分未开始与没有数据，避免误导学生。'
],table('tasks','id integer,done boolean','(1,true),(2,false),(3,NULL)',"SELECT id,CASE WHEN done IS NULL THEN '未记录' WHEN done THEN '完成' ELSE '继续' END FROM tasks ORDER BY id;"),'1\t完成\n2\t继续\n3\t未记录',
[['boolean','原生真假类型。'],['IS NULL','识别未知状态。'],['证据差异','未记录不等于失败。']],
['缺失状态一定等于false吗？','不是','是','有默认值就总是','需要区分真实真假与未知。'],
['第二项也完成。','(2,false)','(2,true)','1\t完成\n2\t完成\n3\t未记录'],['修复NULL被错标继续。',"WHEN done IS NULL THEN '未记录' ",''],
['阅读两项true与NULL，分别显示完成和未知。',table('reads','id integer,done boolean','(1,true),(2,NULL)',"SELECT id,CASE WHEN done IS NULL THEN '未知' ELSE '完成' END FROM reads ORDER BY id;"),'1\t完成\n2\t未知']),

p(2,'Identity与RETURNING','直接取得本次插入产生的记录。',[
'新增标识不应靠查询最大值再加一，并发时容易冲突。identity让数据库产生身份，RETURNING直接交回本次写入结果。',
'本例GENERATED ALWAYS AS IDENTITY生成id1，插入Java后返回id与标题。无需另开连接猜刚插入的是哪一条。',
'标识出现间隙并不表示数据必然丢失，序列与事务回滚有不同语义。不要把主键当严格连续业务计数。',
'ALWAYS与BY DEFAULT允许手动提供标识的规则不同，导入数据时要看清需求。不能为了导入方便随意移除身份约束。',
'先核对1与Java，再换标题，独立阅读插入也使用RETURNING。实际返回和最终提交仍需分别确认。'
],sql("CREATE TEMP TABLE courses(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,title text NOT NULL);\nINSERT INTO courses(title) VALUES ('Java') RETURNING id,title;"),'1\tJava',
[['IDENTITY','数据库生成标识。'],['RETURNING','本次写入返回结果。'],['间隙','不等于真实数据必然丢失。']],
['序列有间隙就能断定丢数据吗？','不能','能','主键都是连续的','标识生成与连续编号不同。'],
['标题改Rust。',"VALUES ('Java')","VALUES ('Rust')",'1\tRust'],['修复RETURNING用了不存在列。','RETURNING id,title','RETURNING id,titles'],
['阅读插入星图，返回id1和书名。',sql("CREATE TEMP TABLE books(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,title text NOT NULL);\nINSERT INTO books(title) VALUES ('星图') RETURNING id,title;"),'1\t星图']),

p(3,'排序、NULL与可解释结果','明确缺失值位置，不把未知当成零。',[
'NULL是未知，0是真实数值，排序时应明确两者含义。PostgreSQL与其他数据库默认缺失顺序可能不同，跨系统不能靠习惯。',
'本例分钟倒序并写NULLS LAST，Rust30、Java0、Python未知。COALESCE只用于当前展示，不会自动补写真实记录。',
'相同分钟再按名称排序，保证展示可解释。没有ORDER BY时不能保证插入顺序一直不变。',
'默认零适合某些聚合展示，不适合抹去所有测量缺失。界面需要数字与业务事实需要准确，应一起考虑。',
'先核对三种值，再增加Java时长，独立阅读也把缺失放在最后。解释每行为什么在这个位置。'
],table('times','name text,minutes integer',"('Java',0),('Rust',30),('Python',NULL)","SELECT name,COALESCE(minutes::text,'未知') FROM times ORDER BY minutes DESC NULLS LAST,name;"),'Rust\t30\nJava\t0\nPython\t未知',
[['NULLS LAST','明确缺失值位置。'],['COALESCE','当前展示默认。'],['稳定排序','补充并列规则。']],
['把未知显示零就代表真有零分钟记录吗？','不是','是','显示整齐就是','展示默认不改变原始事实。'],
['Java改40。',"('Java',0)","('Java',40)",'Java\t40\nRust\t30\nPython\t未知'],['修复缺失值跑到前面。','NULLS LAST','NULLS FIRST'],
['阅读远航20、星图未知，按页数倒序缺失最后。',table('reads','title text,pages integer',"('星图',NULL),('远航',20)","SELECT title,COALESCE(pages::text,'未知') FROM reads ORDER BY pages DESC NULLS LAST,title;"),'远航\t20\n星图\t未知']),

p(16,'日期与interval','跨月计划使用日期运算，不手工拼字符串。',[
'月份长度不固定，日期加减交给日期类型与interval处理。字符串最后两位加一，不能正确处理月末和跨年。',
'本例一月三十一日加一天转为二月一日，日期相减返回三天。用固定样本避免输出依赖运行当天。',
'date加整数天与timestamp加interval在返回类型上可能不同，选择时要看需要日期还是时刻。最后展示前可以明确转换。',
'interval的一天在涉及实际时区与夏令时时，不应盲目等同所有场景的固定秒数。日历计划与精确时长分开设计。',
'先核对跨月，再改两天，独立阅读计划跨年。掌握语义后再选择函数，不靠反复拼文字试到看起来对。'
],sql("SELECT (date '2026-01-31'+interval '1 day')::date,date '2026-02-04'-date '2026-02-01';"),'2026-02-01\t3',
[['date','日历日期。'],['interval','有单位的时间间隔。'],['类型转换','明确结果日期或时刻。']],
['日历加一天总能靠日期字符串末尾加一吗？','不能','能','同一年就能','需要处理月份与日历规则。'],
['改加两天。',"interval '1 day'","interval '2 days'",'2026-02-02\t3'],['修复把加一天写成减一天。',"+interval '1 day'","-interval '1 day'"],
['阅读十二月三十一日加一天得到次年。',sql("SELECT (date '2026-12-31'+interval '1 day')::date;"),'2027-01-01']),

p(17,'timestamptz与展示时区','同一时刻可以用不同地方钟点表示。',[
'timestamp with time zone表示一个时刻，输出受会话时区影响。它不会为每条记录永久保留用户原来输入的时区名称。',
'本例UTC零点转换上海时间八点，使用AT TIME ZONE表达展示。固定时刻方便核对，不需要猜今天电脑在哪个地区。',
'没有时区的timestamp与有时区的时刻不同，混用可能造成八小时等偏差。导入前先明确来源采用什么约定。',
'考试日可能只需要date，日志则可能需要timestamptz。不能为了统一字段外观把所有日历信息都变成同一种类型。',
'先核对八点，再改UTC三点，独立阅读日程观察跨天。展示改变不代表真实发生另一个时刻。'
],sql("SELECT to_char(timestamptz '2026-01-01 00:00:00+00' AT TIME ZONE 'Asia/Shanghai','YYYY-MM-DD HH24:MI');"),'2026-01-01 08:00',
[['timestamptz','明确的时刻。'],['AT TIME ZONE','转换展示时区。'],['timestamp','没有时区时需另定义约定。']],
['变换展示时区就是换了真实时刻吗？','不是','是','跨天就是','同一时刻有不同当地钟点。'],
['UTC钟点改03。','00:00:00+00','03:00:00+00','2026-01-01 11:00'],['修复误用UTC展示。',"AT TIME ZONE 'Asia/Shanghai'","AT TIME ZONE 'UTC'"],
['阅读UTC16点在上海显示次日00点。',sql("SELECT to_char(timestamptz '2026-01-01 16:00:00+00' AT TIME ZONE 'Asia/Shanghai','YYYY-MM-DD HH24:MI');"),'2026-01-02 00:00'])
]],
['约束、引用与延迟检查',[
p(18,'CHECK、NOT NULL与合法零','把核心范围规则放在数据库边界。',[
'CHECK约束值的范围，NOT NULL约束是否缺失，二者不能互相替代。分钟为NULL时比较可能未知，单独CHECK不一定拒绝缺失。',
'本例同时要求分钟必填且0到120，合法零保存成功。标题也必填，但空文字还需要另一个明确规则。',
'应用应先给用户清楚提示，数据库继续保护其他写入路径。不要因为表单看起来安全就删掉存储约束。',
'约束报错应反馈相关字段，不能把内部数据库堆栈直接给学生。作者测试另测负数、超限与NULL拒绝。',
'先核对零，再改25，最后独立阅读定义非负页数。说清允许什么，比只记CHECK名字更重要。'
],table('tasks','title text NOT NULL,minutes integer NOT NULL CHECK(minutes BETWEEN 0 AND 120)',"('Java',0)",'SELECT title,minutes FROM tasks;'),'Java\t0',
[['CHECK','合法范围。'],['NOT NULL','拒绝缺失。'],['零','明确允许的真实值。']],
['只有CHECK(minutes>=0)就一定拒绝NULL吗？','不一定','一定','数值列一定拒绝','未知比较与缺失约束不同。'],
['合法分钟改25。',"('Java',0)","('Java',25)",'Java\t25'],['修复错误排除零。','BETWEEN 0 AND 120','BETWEEN 1 AND 120'],
['阅读星图0页允许，页数不得缺失或为负。',table('reads','title text NOT NULL,pages integer NOT NULL CHECK(pages>=0)',"('星图',0)",'SELECT title,pages FROM reads;'),'星图\t0']),

p(4,'外键与关联完整性','引用的对象必须实际存在。',[
'学习日志引用课程时，数据库可以通过外键阻止不存在的课程编号。界面下拉选项不能替所有数据写入路径保证关系。',
'本例先建课程临时表，再建有外键的日志临时表，PostgreSQL支持这一教学结构。不要将MySQL临时表限制套到这里。',
'删除策略需要决定阻止或级联，不能因为方便就让删除一门课顺手抹掉所有历史。这里默认保护仍被引用的目标。',
'外键只保证存在，不能判断学生是否有权限访问。可信身份与查询条件需要另行限制。',
'核对Java25，再让日志引用缺失课程观察失败。独立阅读练习也先建真实书籍，再建对应记录。'
],sql("CREATE TEMP TABLE courses(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE logs(course_id integer REFERENCES courses(id),minutes integer);\nINSERT INTO courses VALUES (1,'Java');\nINSERT INTO logs VALUES (1,25);\nSELECT c.title,l.minutes FROM courses c JOIN logs l ON l.course_id=c.id;"),'Java\t25',
[['REFERENCES','声明引用。'],['外键','保证目标存在。'],['授权','与引用完整性不同。']],
['外键能保证用户有权访问目标吗？','不能','能','目标id小就能','存在与权限不同。'],
['分钟改40。','logs VALUES (1,25)','logs VALUES (1,40)','Java\t40'],['修复引用不存在课程。','logs VALUES (1,25)','logs VALUES (2,25)'],
['阅读星图12页与书籍真实关联。',sql("CREATE TEMP TABLE books(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE reads(book_id integer REFERENCES books(id),pages integer);\nINSERT INTO books VALUES (7,'星图');\nINSERT INTO reads VALUES (7,12);\nSELECT b.title,r.pages FROM books b JOIN reads r ON r.book_id=b.id;"),'星图\t12']),

p(19,'组合唯一与真实身份','重复标准来自用户和业务对象的组合。',[
'不同学生都可以选择Java，同一学生却不应重复报名同一课程。唯一性需要使用用户与课程的组合，而不是只限制标题。',
'本例两人各报Java成功，UNIQUE(owner,course)保护重复组合。两行并不表示数据错误。',
'如果身份字段必须存在，还需NOT NULL。唯一约束对NULL有自己的规则，后面另讲NULLS NOT DISTINCT。',
'唯一约束可以拒绝重复，至于报错、忽略还是覆盖需要业务决定。不能由一个索引自动推导所有重试语义。',
'先核对两行，再尝试重复第一组合。独立阅读收藏也以用户与书籍共同定义身份。'
],table('enrollments','owner integer NOT NULL,course text NOT NULL,UNIQUE(owner,course)',"(1,'Java'),(2,'Java')",'SELECT COUNT(*) FROM enrollments;'),'2',
[['UNIQUE','限制重复组合。'],['组合身份','多列共同决定重复。'],['NOT NULL','明确必需字段。']],
['不同用户同学一门课一定是重复吗？','不是','是','同标题就是','需要看业务组合。'],
['新增第三人。',"(2,'Java')","(2,'Java'),(3,'Java')",'3'],['修复重复同一用户课程。',"(2,'Java')","(1,'Java')"],
['阅读两人收藏星图，组合唯一且计数2。',table('favorites','owner integer NOT NULL,title text NOT NULL,UNIQUE(owner,title)',"(7,'星图'),(8,'星图')",'SELECT COUNT(*) FROM favorites;'),'2']),

p(20,'NULLS NOT DISTINCT与可空唯一','明确缺失标识是否也属于重复。',[
'普通唯一约束通常允许多个NULL，因为未知值不按普通相等处理。业务如果只允许一条未指定值，需要另一种清楚约定。',
'本例UNIQUE NULLS NOT DISTINCT让NULL也按同一身份处理，ON CONFLICT重复插入NULL不增加第二行，最终一条。',
'此能力需要对应PostgreSQL版本，本课使用17验证。不要把它当所有数据库都支持的通用语法。',
'是否应该允许缺失身份仍先由业务决定。必填字段直接NOT NULL可能比复杂可空唯一更符合需求。',
'先核对一条，再用真实新键增加第二条。独立阅读偏好也解释缺省配置应该有几份。'
],sql('CREATE TEMP TABLE preferences(code text UNIQUE NULLS NOT DISTINCT);\nINSERT INTO preferences VALUES (NULL);\nINSERT INTO preferences VALUES (NULL) ON CONFLICT(code) DO NOTHING;\nSELECT COUNT(*) FROM preferences;'),'1',
[['NULLS NOT DISTINCT','唯一性比较中NULL视为相同。'],['可空唯一','需明确业务含义。'],['版本边界','使用对应数据库能力。']],
['普通UNIQUE一定只允许一个NULL吗？','不一定','一定','列名叫id就一定','需要看具体约束语义。'],
['第二次改为真实新键。','VALUES (NULL) ON CONFLICT',"VALUES ('custom') ON CONFLICT",'2'],['修复约束退回允许多个NULL。',' UNIQUE NULLS NOT DISTINCT',' UNIQUE'],
['阅读缺省配置只留一条NULL标识。',sql('CREATE TEMP TABLE reading_settings(label text UNIQUE NULLS NOT DISTINCT);\nINSERT INTO reading_settings VALUES(NULL);\nINSERT INTO reading_settings VALUES(NULL) ON CONFLICT(label) DO NOTHING;\nSELECT COUNT(*) FROM reading_settings;'),'1']),

p(21,'延迟外键与事务最终一致','需要时在事务结束前补齐引用。',[
'部分导入会先到日志再到课程，普通即时外键会在第一步拒绝。可延迟约束允许在同一事务结束前补齐关系。',
'本例外键DEFERRABLE INITIALLY DEFERRED，事务先写course_id1日志，再建课程，提交时关系真实存在。',
'延迟不是关闭约束，如果最终仍缺目标，提交仍应失败。不能用它长期保存孤立日志。',
'不是所有约束类型都可延迟，使用前需核对具体能力。常规写入能先父后子时，不必为看起来灵活改全部检查。',
'先核对提交后关系，再移除父记录观察失败。独立阅读导入同一事务补齐书籍，而非永久忽略引用错误。'
],sql("CREATE TEMP TABLE courses(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE logs(course_id integer REFERENCES courses(id) DEFERRABLE INITIALLY DEFERRED,minutes integer);\nBEGIN;\nINSERT INTO logs VALUES (1,25);\nINSERT INTO courses VALUES (1,'Java');\nCOMMIT;\nSELECT c.title,l.minutes FROM courses c JOIN logs l ON c.id=l.course_id;"),'Java\t25',
[['DEFERRABLE','允许延迟检查。'],['最终一致','提交前关系必须补齐。'],['事务','不是永久关闭校验。']],
['延迟外键可以最终仍没有父记录吗？','不可以','可以','数据少就可以','提交时仍需满足约束。'],
['分钟改30。','logs VALUES (1,25)','logs VALUES (1,30)','Java\t30'],['修复遗漏补齐父记录。',"INSERT INTO courses VALUES (1,'Java');",''],
['阅读先日志后书籍，在同一事务补齐星图。',sql("CREATE TEMP TABLE books(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE reads(book_id integer REFERENCES books(id) DEFERRABLE INITIALLY DEFERRED,pages integer);\nBEGIN;\nINSERT INTO reads VALUES (7,12);\nINSERT INTO books VALUES (7,'星图');\nCOMMIT;\nSELECT b.title,r.pages FROM books b JOIN reads r ON r.book_id=b.id;"),'星图\t12'])
]],
['PostgreSQL查询表达能力',[
p(22,'ILIKE与文字匹配','按明确大小写规则查找标题。',[
'LIKE与ILIKE在大小写处理上不同，PostgreSQL用ILIKE表达某些不区分大小写的模式匹配。具体文字规则仍受区域与排序设置影响。',
'本例Java与JAVA都匹配java前缀，Rust不匹配。百分号是任意长度通配符，用户想查字面百分号需要另行转义。',
'参数化防止输入改变SQL结构，但不会自动取消通配符语义。搜索框要明确是前缀、包含还是字面查找。',
'复杂自然语言搜索不等于一个ILIKE，索引与全文检索另有适用范围。先定义要找什么，再讨论速度。',
'先核对两个大小写变体，再换Rust，独立阅读ASCII标题也观察大小写规则，不能只看函数名猜结果。'
],table('titles','id integer,title text',"(1,'Java'),(2,'JAVA'),(3,'Rust')","SELECT id FROM titles WHERE title ILIKE 'java%' ORDER BY id;"),'1\n2',
[['ILIKE','按对应规则不区分大小写匹配。'],['通配符','不自动变成字面输入。'],['匹配合同','前缀与包含不同。']],
['参数化会自动让百分号失去通配含义吗？','不会','会','英文时会','值绑定与模式语义不同。'],
['改查Rust前缀。',"ILIKE 'java%'","ILIKE 'rust%'",'3'],['修复错用大小写敏感LIKE。',' ILIKE ',' LIKE '],
['阅读Star与STAR两个标题都匹配star前缀。',table('books','id integer,title text',"(1,'Star'),(2,'STAR'),(3,'Moon')","SELECT id FROM books WHERE title ILIKE 'star%' ORDER BY id;"),'1\n2']),

p(23,'DISTINCT ON与每组代表行','用明确排序决定一组保留哪条。',[
'DISTINCT ON是PostgreSQL可用的每组代表行写法。保留哪条由排序决定，不能在没有规则时称它为最高或最新。',
'本例每门课保留分钟最高的一条，Java30、Rust15。ORDER BY先course对应DISTINCT ON，再按分钟降序和id打破并列。',
'这个语法不是所有数据库通用。窗口ROW_NUMBER也能表达类似需求，选择时考虑清楚程度与兼容范围。',
'如果想保留并列最高的全部记录，一条代表行不够，应该采用对应排名或连接规则。需求不能被方便语法偷换。',
'先核对最高值，再改成最低值，独立阅读每本书保留一次最大页数记录并解释排序。'
],table('logs','id integer,course text,minutes integer',"(1,'Java',20),(2,'Java',30),(3,'Rust',15)",'SELECT DISTINCT ON(course) course,minutes FROM logs ORDER BY course,minutes DESC,id;'),'Java\t30\nRust\t15',
[['DISTINCT ON','每组选择一条代表。'],['排序优先','决定具体保留哪条。'],['并列','需要稳定规则。']],
['每组代表行一定等于并列最高全部吗？','不等于','等于','分数相同就等于','代表行数量与并列需求不同。'],
['改为每组最低值。','minutes DESC','minutes ASC','Java\t20\nRust\t15'],['修复排序起点与DISTINCT ON不对应。','ORDER BY course,minutes DESC,id','ORDER BY id,minutes DESC'],
['阅读星图两次页数5和12，保留12。',table('reads','id integer,title text,pages integer',"(1,'星图',5),(2,'星图',12)",'SELECT DISTINCT ON(title) title,pages FROM reads ORDER BY title,pages DESC,id;'),'星图\t12']),

p(24,'FILTER与条件聚合','让每个统计项明确自己的计入条件。',[
'聚合FILTER可以给同一批数据的不同指标设置条件。全部记录、完成记录与完成分钟不是同一个数。',
'本例三条任务中两条完成，完成分钟25。零分钟完成任务仍计入完成数量，不会因为分钟为零被当作不存在。',
'WHERE会先过滤整批输入，而FILTER只影响对应聚合。把完成条件放WHERE后就不能再用同一个COUNT解释原始总任务数。',
'空输入的SUM可能为NULL，需要约定显示默认。完成数量也不认证精通，应结合独立练习证据解释。',
'先核对3、2、25，再改变零分钟任务状态。独立阅读统计也保留总数和完成数不同口径。'
],table('tasks','minutes integer,done boolean','(25,true),(40,false),(0,true)','SELECT COUNT(*),COUNT(*) FILTER(WHERE done),SUM(minutes) FILTER(WHERE done) FROM tasks;'),'3\t2\t25',
[['FILTER','只限定对应聚合输入。'],['WHERE','先限定整批记录。'],['零记录','存在但数值为零。']],
['完成零分钟任务一定不计入完成数吗？','不一定，本课计入','一定不计入','看字体','数量与分钟是不同指标。'],
['零分钟任务改未完成。','(0,true)','(0,false)','3\t1\t25'],['修复分钟聚合筛了未完成。','SUM(minutes) FILTER(WHERE done)','SUM(minutes) FILTER(WHERE NOT done)'],
['阅读两条一条完成12页，保留总数2和完成1。',table('reads','pages integer,done boolean','(12,true),(20,false)','SELECT COUNT(*),COUNT(*) FILTER(WHERE done),SUM(pages) FILTER(WHERE done) FROM reads;'),'2\t1\t12']),

p(25,'LATERAL与每行相关查询','为每个外层对象求一份相关结果。',[
'LATERAL允许右侧子查询引用左侧当前行，适合每门课程取最近一次记录。它不是忘记关联条件也能自动找到关系。',
'本例Java日志最近id2为30分钟，Rust无日志仍由LEFT JOIN LATERAL保留并显示零。最近以稳定id约定，不假称真实时间。',
'子查询LIMIT只作用每个课程的相关记录，不能与全局LIMIT混淆。需要索引时按course_id和排序键考虑。',
'查询允许按行相关，不等于一定逐行低效执行，具体计划由优化器决定。先看语义与实际数据，再测量性能。',
'先核对30与0，再改为最早记录。独立阅读每本书取最近页数，同时保留没有记录的书。'
],sql("CREATE TEMP TABLE courses(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE logs(id integer,course_id integer,minutes integer);\nINSERT INTO courses VALUES (1,'Java'),(2,'Rust');\nINSERT INTO logs VALUES (1,1,20),(2,1,30);\nSELECT c.title,COALESCE(last_log.minutes,0) FROM courses c LEFT JOIN LATERAL(SELECT minutes FROM logs WHERE course_id=c.id ORDER BY id DESC LIMIT 1) last_log ON true ORDER BY c.id;"),'Java\t30\nRust\t0',
[['LATERAL','右侧可引用左侧当前行。'],['每组LIMIT','每个对象分别选取。'],['LEFT JOIN','保留无相关记录对象。']],
['子查询LIMIT1一定只返回全站一条吗？','不是，这里每课一条','是','有JOIN就是','相关查询按外层对象求结果。'],
['改为最早日志。','ORDER BY id DESC LIMIT 1','ORDER BY id ASC LIMIT 1','Java\t20\nRust\t0'],['修复内连接丢失无日志课程。','LEFT JOIN LATERAL','INNER JOIN LATERAL'],
['阅读星图最近12页，远航无日志显示0。',sql("CREATE TEMP TABLE books(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE reads(id integer,book_id integer,pages integer);\nINSERT INTO books VALUES (7,'星图'),(8,'远航');\nINSERT INTO reads VALUES (1,7,5),(2,7,12);\nSELECT b.title,COALESCE(r.pages,0) FROM books b LEFT JOIN LATERAL(SELECT pages FROM reads WHERE book_id=b.id ORDER BY id DESC LIMIT 1) r ON true ORDER BY b.id;"),'星图\t12\n远航\t0']),

p(26,'VALUES与generate_series','为有限计划生成明确的行集合。',[
'VALUES可以直接提供少量结构化行，generate_series按边界生成有限序列。它们适合构造练习数据或简单复习编号。',
'本例生成1到3三个编号，显式按编号排序。终点、步长和方向必须匹配，不能凭页面需要就无限生成。',
'日期序列也要明确时间单位，日历日与精确时长不总一样。复杂学习规划还需要实际课程与负担约束。',
'返回三行不代表已经给学生保存三项任务，生成查询与持久INSERT不同。需要保存时再明确写入目标和事务。',
'先把终点改4，再用VALUES独立给出两本书。分清数据来源、查询结果和长期记录。'
],sql('SELECT n FROM generate_series(1,3) AS steps(n) ORDER BY n;'),'1\n2\n3',
[['VALUES','直接构造一组行。'],['generate_series','有限序列生成。'],['持久写入','不是生成结果就自动保存。']],
['生成序列就等于保存了学生任务吗？','不等于','等于','有编号就等于','查询与持久操作分开。'],
['终点改4。','generate_series(1,3)','generate_series(1,4)','1\n2\n3\n4'],['修复终点漏掉第三项。','generate_series(1,3)','generate_series(1,2)'],
['阅读VALUES提供两本编号标题并排序。',sql("SELECT id,title FROM (VALUES(8,'远航'),(7,'星图')) AS books(id,title) ORDER BY id;"),'7\t星图\n8\t远航'])
]],
['RETURNING、冲突与参数化写入',[
p(27,'UPDATE RETURNING与实际修改结果','直接取得本次成功修改的记录。',[
'UPDATE RETURNING把实际更新的行交回调用者，减少再次查询时混淆对象。它不能代替WHERE里的身份和目标范围。',
'本例只完成owner1的任务1，返回1和true。另一人的任务不修改，知道id不代表拥有权限。',
'没有命中可以返回零行，应用要明确区分不存在、无权访问和已完成条件。不把空返回随便当系统卡死。',
'返回行不一定代表外层事务已经提交，后续失败仍可能回滚。响应成功时机与事务边界应一致。',
'先核对本次记录，再换更新目标，独立阅读仍加可信owner条件。不能只看到返回一行就宣布完整权限系统。'
],table('tasks','id integer PRIMARY KEY,owner integer,done boolean','(1,1,false),(2,2,false)','UPDATE tasks SET done=true WHERE id=1 AND owner=1 RETURNING id,done;'),'1\tt',
[['RETURNING','当前实际修改结果。'],['WHERE','限定可信身份与目标。'],['提交','与返回行不是一层。']],
['拿到RETURNING就一定外层事务已提交吗？','不一定','一定','返回布尔就一定','仍要看事务边界。'],
['改完成owner2任务2。','id=1 AND owner=1','id=2 AND owner=2','2\tt'],['修复漏掉全部范围。',' WHERE id=1 AND owner=1',''],
['阅读owner7任务1完成并返回。',table('reads','id integer PRIMARY KEY,owner integer,done boolean','(1,7,false),(2,8,false)','UPDATE reads SET done=true WHERE id=1 AND owner=7 RETURNING id,done;'),'1\tt']),

p(5,'ON CONFLICT与重复请求','明确唯一冲突发生时采用哪种策略。',[
'重复身份可以拒绝、忽略或更新，ON CONFLICT需要明确的唯一规则。它不是让所有重复事件都自动合并成正确结果。',
'本例课程标题唯一，Java20遇到候选30后覆盖为30。EXCLUDED表示本次候选行，不是任意旧记录。',
'覆盖和累加不同，重试若每次累加可能重复计数。正式接口还需请求标识、载荷冲突和所有权约定。',
'冲突目标可以是相应约束或列组合，必须与真实唯一性对应。没有唯一约束就不能凭名字猜重复。',
'先核对一行30，再改候选值，独立阅读按书名覆盖页数。解释为什么不是旧值加新值。'
],table('courses','title text PRIMARY KEY,minutes integer',"('Java',20)","INSERT INTO courses VALUES ('Java',30) ON CONFLICT(title) DO UPDATE SET minutes=EXCLUDED.minutes;\nSELECT title,minutes FROM courses;"),'Java\t30',
[['ON CONFLICT','唯一冲突处理。'],['EXCLUDED','本次候选行。'],['业务语义','覆盖不等于累加。']],
['所有冲突都应该累计吗？','不是','是','分钟为正就应该','必须先定义重复合同。'],
['候选改40。',"('Java',30)","('Java',40)",'Java\t40'],['修复冲突时固定成零。','minutes=EXCLUDED.minutes','minutes=0'],
['阅读星图10页覆盖为15。',table('books','title text PRIMARY KEY,pages integer',"('星图',10)","INSERT INTO books VALUES ('星图',15) ON CONFLICT(title) DO UPDATE SET pages=EXCLUDED.pages;\nSELECT title,pages FROM books;"),'星图\t15']),

p(28,'冲突更新条件与保留规则','冲突时仍可以拒绝不符合条件的覆盖。',[
'ON CONFLICT DO UPDATE还可以有WHERE，限定哪些候选值得修改。这样规则在写入语句内表达，不必先查后猜。',
'本例只接受比当前分钟更大的候选，原20遇到15仍20。它是课堂最大值策略，不代表所有学习时长都该这样保存。',
'WHERE引用当前表与EXCLUDED候选，二者来源要清楚。写反比较会让旧数据被较小候选覆盖。',
'并发与重试仍要根据业务设计，最大值适合某些单调进度，不适合需要纠错下调的真实测量。',
'先核对20，再把候选改30，独立阅读保留较大页数。说清策略的适用范围，不把函数便利当普遍真理。'
],table('progress','id integer PRIMARY KEY,minutes integer','(1,20)','INSERT INTO progress VALUES (1,15) ON CONFLICT(id) DO UPDATE SET minutes=EXCLUDED.minutes WHERE progress.minutes<EXCLUDED.minutes;\nSELECT minutes FROM progress;'),'20',
[['更新条件','候选仍需符合规则。'],['当前表','旧行来源。'],['EXCLUDED','新候选来源。']],
['只增不减适合所有真实测量吗？','不是','是','数据少就适合','纠错可能需要合法下调。'],
['候选改30。','VALUES (1,15)','VALUES (1,30)','30'],['修复比较方向写反。','progress.minutes<EXCLUDED.minutes','progress.minutes>EXCLUDED.minutes'],
['阅读原10页，候选5页不覆盖。',table('pages','id integer PRIMARY KEY,n integer','(7,10)','INSERT INTO pages VALUES (7,5) ON CONFLICT(id) DO UPDATE SET n=EXCLUDED.n WHERE pages.n<EXCLUDED.n;\nSELECT n FROM pages;'),'10']),

p(29,'数据修改CTE与返回链路','将一次写入结果作为后续查询输入。',[
'WITH不仅能组织查询，还可以把带RETURNING的写入结果交给后续部分。需要明确同一语句内的数据流和可见性。',
'本例INSERT返回两条任务到added，外层统计本次新增数2与分钟总量40。它统计本次写入，不是整张表所有历史。',
'同一语句的多个数据修改部分不能靠文本顺序猜执行先后，要使用RETURNING表达依赖。不要对同一行安排相互冲突更新。',
'这类写法可以减少往返，但复杂到难以阅读时分开事务可能更清楚。先满足数据合同，再考虑合并语句。',
'先核对本次两条，再改一项分钟，独立阅读计算本次新增页数。区分写入返回与全表报表。'
],sql("CREATE TEMP TABLE tasks(id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,title text,minutes integer);\nWITH added AS (INSERT INTO tasks(title,minutes) VALUES ('Java',25),('Rust',15) RETURNING id,minutes) SELECT COUNT(*),SUM(minutes) FROM added;"),'2\t40',
[['修改CTE','用RETURNING传递写入结果。'],['本次范围','不是全部历史。'],['依赖','不靠文本位置猜顺序。']],
['added的COUNT一定是全表历史数吗？','不是，是本次返回行','是','表为空才有范围','来源决定统计口径。'],
['Rust分钟改20。',"('Rust',15)","('Rust',20)",'2\t45'],['修复总量算成最大值。','SUM(minutes)','MAX(minutes)'],
['阅读本次新增两条5和12页，返回2与17。',sql("CREATE TEMP TABLE reads(id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,pages integer);\nWITH added AS(INSERT INTO reads(pages) VALUES(5),(12) RETURNING pages) SELECT COUNT(*),SUM(pages) FROM added;"),'2\t17']),

p(30,'PREPARE与值参数','标题再像SQL也应该作为普通数据。',[
'参数化把固定语句结构与输入值分开，避免标题里的引号改变查询。它不自动校验长度，也不替代可信身份条件。',
'本例PREPARE声明text参数，EXECUTE传入含引号书名，表里只保存原文。美元一号表示值位置，不是任意表名片段。',
'应用驱动通常提供原生参数接口，不必手工拼PREPARE文本。动态排序和标识符从允许集合选择，而不是直接放用户文字。',
'会话预备语句需要对应连接生命周期，结束后可DEALLOCATE。查询复用与安全边界相关，但不是所有性能问题的自动答案。',
'先核对原文，再换普通标题，独立阅读也采用固定模板。不要用删除特殊字符代替正确参数绑定。'
],sql("CREATE TEMP TABLE notes(title text NOT NULL);\nPREPARE add_note(text) AS INSERT INTO notes(title) VALUES ($1);\nEXECUTE add_note('星图'' OR 1=1 --');\nDEALLOCATE add_note;\nSELECT title FROM notes;"),"星图' OR 1=1 --",
[['PREPARE','固定语句结构。'],['$1','第一个值参数。'],['动态标识符','不能当普通值随意替代。']],
['值参数可以无条件替代任意表名吗？','不能','能','表名短就能','语句结构与数据值不同。'],
['绑定标题改远航。',"add_note('星图'' OR 1=1 --')","add_note('远航')",'远航'],['修复引用不存在的第二参数。','VALUES ($1)','VALUES ($2)'],
['阅读保存小林带引号书名。',sql("CREATE TEMP TABLE books(title text NOT NULL);\nPREPARE add_book(text) AS INSERT INTO books(title) VALUES ($1);\nEXECUTE add_book('小林''s书');\nDEALLOCATE add_book;\nSELECT title FROM books;"),"小林's书"])
]],
['JSONB、局部修改与结构查询',[
p(7,'JSONB与结构化偏好','灵活资料与关系字段分工，而不是全部塞一列。',[
'JSONB适合某些结构变化的偏好和附加资料，提供结构化查询与索引能力。它不表示所有课程身份和约束都该取消。',
'本例对象保存style与minutes，箭头双大于取普通文字，得到practice与25。取JSON值和取文本有不同操作符。',
'缺失键、JSON null与SQL NULL需要区别，显示相似不表示语义相同。筛选数值时还需明确转换与无效输入处理。',
'JSONB会按内部表示处理对象，不保证原始文字格式或键顺序。若需要保留原文，不能误以为所有JSON存储类型一样。',
'先核对两个值，再改风格，独立阅读偏好也用结构构造函数。不手拼不受控的JSON文本。'
],table('preferences','prefs jsonb',"(jsonb_build_object('style','practice','minutes',25))","SELECT prefs->>'style',prefs->>'minutes' FROM preferences;"),'practice\t25',
[['JSONB','可查询的二进制JSON表示。'],['->>','提取普通文本。'],['结构化','不替代所有关系约束。']],
['JSONB承诺保留原始排版和键顺序吗？','不承诺','承诺','短对象承诺','内部结构表示与原文不同。'],
['风格改story。',"'style','practice'","'style','story'",'story\t25'],['修复提取路径拼错。',"prefs->>'style'","prefs->>'styles'"],
['阅读偏好language为zh、pages为12。',table('reading_settings','prefs jsonb',"(jsonb_build_object('language','zh','pages',12))","SELECT prefs->>'language',prefs->>'pages' FROM reading_settings;"),'zh\t12']),

p(31,'jsonb_set与其他字段保留','局部更新目标键，不覆盖整个对象。',[
'jsonb_set按路径替换或新增内容，适合只改变一种偏好。整列替换成只含style的新对象，会丢掉原minutes。',
'本例把风格改story后分钟仍25，两个字段一起回读。路径用text数组表达，新值必须是真正jsonb，不是任意未编码文字。',
'使用to_jsonb把普通文字编码成JSON值，避免随意加引号。嵌套缺失路径的处理也要根据函数实际规则检查。',
'局部更新仍需允许路径与身份验证，不能任用户修改系统字段。并发覆盖问题也不会因为采用JSONB就消失。',
'先核对两列，再换目标风格，独立阅读只改页数而保留语言。检查未修改的字段也是验证的一部分。'
],table('preferences','prefs jsonb',"(jsonb_build_object('style','practice','minutes',25))","UPDATE preferences SET prefs=jsonb_set(prefs,'{style}',to_jsonb('story'::text));\nSELECT prefs->>'style',prefs->>'minutes' FROM preferences;"),'story\t25',
[['jsonb_set','按路径局部更新。'],['to_jsonb','把值安全转JSON结构。'],['回读','检查其他信息保留。']],
['只看新风格出现就证明分钟仍在吗？','不能','能','对象短就能','还需核对相关原字段。'],
['新风格改precise。',"to_jsonb('story'::text)","to_jsonb('precise'::text)",'precise\t25'],['修复整对象覆盖。',"jsonb_set(prefs,'{style}',to_jsonb('story'::text))","jsonb_build_object('style','story')"],
['阅读偏好只改pages20，language仍zh。',table('reading_settings','prefs jsonb',"(jsonb_build_object('language','zh','pages',12))","UPDATE reading_settings SET prefs=jsonb_set(prefs,'{pages}',to_jsonb(20));\nSELECT prefs->>'language',prefs->>'pages' FROM reading_settings;"),'zh\t20']),

p(32,'JSONB包含与键存在','区分包含某值和只是有这个键。',[
'JSONB包含操作符检查结构中是否包含指定部分，键存在操作符只看键有没有。存在style不等于style恰好是story。',
'本例两条偏好都有style，但只有id2包含story，按包含条件选择2。先把问题写成结构关系再选择操作符。',
'数组与对象的包含语义不同，需要按实际资料形状验证。不要把文字搜索包含和JSON结构包含混成一回事。',
'GIN索引有不同操作符类，支持的查询范围各异。结构语义正确之后再决定索引，不是一列JSONB自动全部高效。',
'先核对story，再换practice，独立阅读language条件同样区分键存在与具体值匹配。'
],table('preferences','id integer,prefs jsonb',"(1,jsonb_build_object('style','practice')),(2,jsonb_build_object('style','story'))",`SELECT id FROM preferences WHERE prefs @> '{"style":"story"}'::jsonb ORDER BY id;`),'2',
[['@>','JSONB结构包含。'],['?','顶层键存在。'],['操作符类','索引支持范围不同。']],
['存在style键就代表值为story吗？','不是','是','只有两个键时是','存在与具体值匹配不同。'],
['改查practice。',`'{"style":"story"}'`,`'{"style":"practice"}'`,'1'],['修复误用键存在扩大结果。',`prefs @> '{"style":"story"}'::jsonb`,"prefs ? 'style'"],
['阅读语言zh只匹配编号7。',table('reading_settings','id integer,prefs jsonb',"(7,jsonb_build_object('language','zh')),(8,jsonb_build_object('language','en'))",`SELECT id FROM reading_settings WHERE prefs @> '{"language":"zh"}'::jsonb ORDER BY id;`),'7']),

p(33,'jsonb_to_recordset与数组展开','先定义结构，再将数组投影成可查的行。',[
'JSON数组可以包含多条课程资料，jsonb_to_recordset将对象数组映射为行。列名与类型必须对应真实键，不能只靠显示猜结构。',
'本例两项数组展开Java25与Rust15，按标题排序。展开只产生查询结果，没有自动永久保存课程或建立外键。',
'缺失字段和错误类型需要按实际函数与业务规则处理，不能把所有导入问题都悄悄当NULL。正式导入先验证来源。',
'如果后续频繁关联和约束，应考虑写入明确关系表。JSON的灵活入口与长期稳定模型可以共同使用。',
'先核对两行再改分钟，独立阅读展开书名页数。每个返回列都要能指出它来自哪个JSON键。'
],sql(`SELECT title,minutes FROM jsonb_to_recordset('[{"title":"Java","minutes":25},{"title":"Rust","minutes":15}]'::jsonb) AS items(title text,minutes integer) ORDER BY title;`),'Java\t25\nRust\t15',
[['jsonb_to_recordset','对象数组转行。'],['返回列定义','明确名称和类型。'],['导入验证','展开不是完整校验系统。']],
['数组展开就自动持久存储了吗？','没有','已经','有列名就已经','查询与写入分开。'],
['Java分钟改30。','"minutes":25','"minutes":30','Java\t30\nRust\t15'],['修复列名与JSON键不对应。','title text,minutes integer','titles text,minutes integer'],
['阅读数组展开星图12页。',sql(`SELECT title,pages FROM jsonb_to_recordset('[{"title":"星图","pages":12}]'::jsonb) AS books(title text,pages integer) ORDER BY title;`),'星图\t12']),

p(34,'JSONPath与嵌套条件','让路径条件对应真实嵌套结构。',[
'JSONPath可以描述嵌套数组与条件，比把整对象转文字后LIKE更能表达结构。路径仍需要和实际资料形状匹配。',
'本例topics数组包含Java和Python，通过路径条件只取Java，再计算匹配数组长度1。它不是按整个对象文字包含Java猜测。',
'JSONPath模式与错误处理有细节，缺路径、类型不符与合法空匹配要区别。用户可输入路径时也要限制复杂度和用途。',
'路径查询并不自动完成权限或完整教材检索，索引支持需按具体操作符核对。先验证语义再讨论性能。',
'先核对匹配数量，再换成没有的Rust得到零。独立阅读路径选择pages达到10的对象。'
],sql(`SELECT jsonb_array_length(jsonb_path_query_array('{"topics":["Java","Python"]}'::jsonb,'$.topics[*] ? (@ == "Java")'));`),'1',
[['JSONPath','嵌套结构路径语言。'],['路径条件','限定具体数组元素。'],['空匹配','不等于连接或语法失败。']],
['找不到路径一定是服务器连接失败吗？','不是','是','数组短就是','空匹配与执行失败不同。'],
['改查Rust。','@ == "Java"','@ == "Rust"','0'],['修复路径层级拼错。','$.topics[*]','$.topic[*]'],
['阅读数组中pages至少10有一本。',sql(`SELECT jsonb_array_length(jsonb_path_query_array('[{"pages":5},{"pages":12}]'::jsonb,'$[*] ? (@.pages >= 10)'));`),'1'])
]],
['数组、范围与包含语义',[
p(35,'数组类型与默认下标','数组方便表达小集合，但不是所有关联的替代。',[
'PostgreSQL原生数组保存同类型元素，可以表达少量标签等信息。需要独立身份、外键或频繁更新的关系仍应认真建模。',
'本例text数组有Java与Rust，默认下标从1开始，第一项Java，cardinality为2。不要沿用JavaScript从0开始的习惯。',
'PostgreSQL也允许自定义下界，正式通用程序可用array_lower核对。默认从1不是所有数组都绝对如此。',
'数组NULL、空数组和包含NULL元素不同，计数与筛选前需明确意义。不能把没有标签与未知标签一律混为一组。',
'先核对第一项与数量，再换下标，独立阅读保存两本书名。决定用数组前先问每个元素是否需要自己的关系身份。'
],table('tags','names text[]',"(ARRAY['Java','Rust'])",'SELECT names[1],cardinality(names) FROM tags;'),'Java\t2',
[['数组','同类型元素集合。'],['默认下标1','与部分语言不同。'],['cardinality','元素总数。']],
['默认数组第一项一定写下标0吗？','不是，通常1','是','文字数组是0','PostgreSQL 普通数组默认首下标为 1，两项的默认下标是 1、2。数组也可以显式设定其他下界；题目给了自定义下界时，先查实际范围再取首项。'],
['读取第二项。','names[1]','names[2]','Rust\t2'],['修复误从0读取。','names[1]','names[0]'],
['阅读两本星图与远航，取第二项并计数。',table('books','titles text[]',"(ARRAY['星图','远航'])",'SELECT titles[2],cardinality(titles) FROM books;'),'远航\t2']),

p(36,'unnest与WITH ORDINALITY','展开数组时保留明确的原始位置。',[
'unnest把数组元素展开成行，WITH ORDINALITY附加从1开始的位置，适合保留课程顺序或导入小型有序资料。',
'本例Java与Rust展开成位置1、2，最终按位置排序。展开后仍需ORDER BY表达输出合同，不依赖偶然执行次序。',
'数组重复元素会成为重复行，不能因为名称相同就默认删除。是否去重取决于它表示集合还是事件序列。',
'多个不同长度数组一起展开有额外缺失规则，需要单独核对。本课只有一个数组，不夸大成任意结构导入器。',
'先核对顺序，再交换数组内容，独立阅读保持两本书的指定先后。位置与书籍永久id不是同一种身份。'
],sql("SELECT position,title FROM unnest(ARRAY['Java','Rust']) WITH ORDINALITY AS items(title,position) ORDER BY position;"),'1\tJava\n2\tRust',
[['unnest','数组转行。'],['ORDINALITY','原始元素位置。'],['稳定输出','显式按位置排序。']],
['数组位置可以随意当永久书籍id吗？','不应该','应该','位置小就应该','序列位置与对象身份不同。'],
['交换课程顺序。',"ARRAY['Java','Rust']","ARRAY['Rust','Java']",'1\tRust\n2\tJava'],['修复倒序展示。','ORDER BY position;','ORDER BY position DESC;'],
['阅读先星图后远航，展开保留位置。',sql("SELECT position,title FROM unnest(ARRAY['星图','远航']) WITH ORDINALITY AS books(title,position) ORDER BY position;"),'1\t星图\n2\t远航']),

p(37,'ANY、ALL与空集合','先解释任一满足还是全部满足。',[
'ANY判断是否有一个元素满足比较，ALL判断所有元素是否都满足。选择错误会把允许条件变得过宽或过窄。',
'本例25在10和25中，25大于10和20，空数组不存在匹配，所以结果true、true、false。空集合的ALL也有逻辑规则。',
'数组含NULL时比较可能产生未知，不是只有真假两种结果。真实过滤条件必须决定缺失输入怎么处理。',
'ANY适合参数化小集合条件，不能把任意用户文字拼成ARRAY语法。通过驱动传类型正确的参数，保留结构和值分离。',
'先核对三个结果，再改集合，独立阅读判断目标页数是否在计划中。用普通话解释每个比较再写代码。'
],sql('SELECT 25=ANY(ARRAY[10,25]),25>ALL(ARRAY[10,20]),25=ANY(ARRAY[]::integer[]);'),'t\tt\tf',
[['ANY','任一元素比较成立。'],['ALL','全部元素比较成立。'],['空集合','需按逻辑规则解释。']],
['ANY与ALL在多个不同值时总能互换吗？','不能','能','整数时能','任一与全部是不同规则。'],
['第一集合改10和30。','ARRAY[10,25]','ARRAY[10,30]','f\tt\tf'],['修复存在性误用全部相等。','25=ANY(ARRAY[10,25])','25=ALL(ARRAY[10,25])'],
['阅读10页在5和10中存在。',sql('SELECT 10=ANY(ARRAY[5,10]);'),'t']),

p(38,'范围类型与边界包含','用类型表达起止，而不是两列随意比较。',[
'范围类型把起点、终点和包含规则组合起来，可以表达日期、整数区间等。它仍需要清楚说明业务里端点是否算入。',
'本例int4range从1包含到4不包含，3在里面，4不在。方括号与圆括号分别表达包含和不包含。',
'整数范围可能规范化为等价边界表示，不能只比较显示文字猜是否同一集合。应使用范围操作符判断实际语义。',
'排课冲突还可结合范围和排斥约束，但相关索引与扩展需要具体设计。本课先验证范围，不冒充完成预约系统。',
'先核对3与4，再扩大终点，独立阅读页码范围也明确包含规则。不把上限漏算称作神秘数据库问题。'
],sql("SELECT int4range(1,4,'[)') @> 3,int4range(1,4,'[)') @> 4;"),'t\tf',
[['range','明确起止与边界。'],['@>','包含某值。'],['[)','左包含右不包含。']],
['[1,4)包含4吗？','不包含','包含','整数一定包含','右圆括号明确排除。'],
['终点扩大到5。','int4range(1,4','int4range(1,5','t\tt'],['修复右端误写包含。',"'[)'","'[]'"],
['阅读页码10到20不含20，19在而20不在。',sql("SELECT int4range(10,20,'[)') @> 19,int4range(10,20,'[)') @> 20;"),'t\tf']),

p(39,'数组包含与索引适配','包含检查与数组顺序不是同一个问题。',[
'数组包含操作符可以判断标签集合是否含需要的元素。它不是普通文字LIKE，也不表示元素必须按指定次序相邻。',
'本例第一条同时有Java与SQL，第二条只有Java，查询只返回1。用真实数组而非逗号拼接字符串表达标签。',
'某些GIN索引适配数组包含操作，但索引选择要结合操作符、数据规模和计划。不是建了GIN所有查询都会变快。',
'数组包含不承担外键和元素身份约束，需要独立关系时应建立关联表。标签集合与课程报名关系不能一概混用。',
'先核对两项同时包含，再只查Java，独立阅读主题数组同样按集合语义判断。'
],table('tags','id integer,names text[]',"(1,ARRAY['Java','SQL']),(2,ARRAY['Java'])","SELECT id FROM tags WHERE names @> ARRAY['Java','SQL'] ORDER BY id;"),'1',
[['数组@>','元素集合包含。'],['GIN','适配部分包含操作的索引。'],['关系建模','不因数组存在就全部取消。']],
['包含数组元素就要求它们必须相邻有序吗？','不是','是','只有文本要求','这里是包含语义。'],
['查询条件只要求Java。',"names @> ARRAY['Java','SQL']","names @> ARRAY['Java']",'1\n2'],['修复误把集合包含写成任一重叠。',"names @> ARRAY['Java','SQL']","names && ARRAY['Java','SQL']"],
['阅读标签含科普与天文，选择编号7。',table('book_tags','id integer,tags text[]',"(7,ARRAY['科普','天文']),(8,ARRAY['科普'])","SELECT id FROM book_tags WHERE tags @> ARRAY['科普','天文'] ORDER BY id;"),'7'])
]],
['CTE、递归与窗口明细',[
p(8,'CTE与窗口累计','分段组织查询，同时保留事件明细。',[
'CTE让中间查询有名字，窗口累计为每条明细附加截至当前位置的总量。两者不意味着把所有记录折成一行。',
'本例先从日志提取id与minutes，再按id累计10、20、5，得到10、30、35。frame明确从第一行到当前行。',
'CTE只在当前语句有效，不是永久新表。优化器可能内联或物化，不能只按WITH数量猜性能。',
'不同用户应按可信身份分区，顺序也要有稳定并列键。学习时长累计是行为记录，不自动代表掌握程度。',
'先手算每步再改第二次时长，独立阅读也保持逐条累计。解释清楚结果每行代表哪次事件。'
],table('logs','id integer,minutes integer','(1,10),(2,20),(3,5)','WITH base AS(SELECT id,minutes FROM logs) SELECT id,SUM(minutes) OVER(ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM base ORDER BY id;'),'1\t10\n2\t30\n3\t35',
[['CTE','当前语句中间结果。'],['窗口SUM','保留明细累计。'],['frame','每行累计范围。']],
['窗口累计一定把明细合成一行吗？','不会','会','用了WITH就会','窗口仍保留每条输入。'],
['第二次改30。','(2,20)','(2,30)','1\t10\n2\t40\n3\t45'],['修复误算仅当前行。','UNBOUNDED PRECEDING','CURRENT ROW'],
['阅读5、10、5页逐次累计。',table('reads','id integer,pages integer','(1,5),(2,10),(3,5)','WITH base AS(SELECT id,pages FROM reads) SELECT id,SUM(pages) OVER(ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM base ORDER BY id;'),'1\t5\n2\t15\n3\t20']),

p(40,'排名与并列名次','明确唯一位置、跳号与连续组号的区别。',[
'ROW_NUMBER给唯一位置，RANK并列后跳号，DENSE_RANK按不同分数连续编号。榜单需求不同，不能任选一个名字像排名的函数。',
'本例90、90、80得到RANK为1、1、3，DENSE_RANK为1、1、2。外层按id让对照稳定。',
'在窗口排序里加入唯一id会改变并列条件，要把分数并列与展示次序分开。想稳定展示可以在最终ORDER BY加id。',
'排名来自本次评分口径，不证明整个编程能力。真实学情要说明测验范围与证据，不能用漂亮榜单掩盖样本小。',
'先手算三人，再把第三人改90，独立阅读也说明采用哪种名次定义。'
],table('scores','id integer,score integer','(1,90),(2,90),(3,80)','SELECT id,RANK() OVER(ORDER BY score DESC),DENSE_RANK() OVER(ORDER BY score DESC) FROM scores ORDER BY id;'),'1\t1\t1\n2\t1\t1\n3\t3\t2',
[['RANK','并列后跳号。'],['DENSE_RANK','不同分数组连续编号。'],['并列键','不能误加入唯一id。']],
['90、90、80的DENSE_RANK最后是几？','2','3','1','不同分数组连续编号。'],
['第三人也90。','(3,80)','(3,90)','1\t1\t1\n2\t1\t1\n3\t1\t1'],['修复RANK误加入唯一id。','RANK() OVER(ORDER BY score DESC)','RANK() OVER(ORDER BY score DESC,id)'],
['阅读20、20、10页，连续排名1、1、2。',table('reads','id integer,pages integer','(1,20),(2,20),(3,10)','SELECT id,DENSE_RANK() OVER(ORDER BY pages DESC) FROM reads ORDER BY id;'),'1\t1\n2\t1\n3\t2']),

p(41,'LAG与前次差值','比较上一条事件，别误说成上一天。',[
'LAG根据窗口顺序读取前一行，适合与前一次学习比较。前一行不一定是日历前一天，需要看数据代表什么。',
'本例分钟20、30、25，首行按默认零比较，差值20、10、负5。默认值只处理没有前一行，不随便覆盖已有NULL。',
'不同用户要各自分区，排序也要稳定。不能把他人最后一次记录当成本人的上一次。',
'时长下降不一定是退步，可能任务更简单或效率更高。能力诊断不能只读一个差值就下结论。',
'先核对三个差值，再改中间一次，独立阅读同样解释默认零与真实前次值的来源。'
],table('logs','id integer,minutes integer','(1,20),(2,30),(3,25)','SELECT id,minutes-LAG(minutes,1,0) OVER(ORDER BY id) FROM logs ORDER BY id;'),'1\t20\n2\t10\n3\t-5',
[['LAG','按窗口顺序读取前行。'],['默认值','没有前行时采用。'],['差值','本次减前次。']],
['LAG前一行必然是前一天吗？','不是','是','id为整数就是','需要看排序与事件含义。'],
['第二次改40。','(2,30)','(2,40)','1\t20\n2\t20\n3\t-15'],['修复取成后一条。','LAG(minutes,1,0)','LEAD(minutes,1,0)'],
['阅读10、15页与前次差值10、5。',table('reads','id integer,pages integer','(1,10),(2,15)','SELECT id,pages-LAG(pages,1,0) OVER(ORDER BY id) FROM reads ORDER BY id;'),'1\t10\n2\t5']),

p(42,'递归CTE与有限探索','向下一层推进时必须有终止条件。',[
'递归CTE包含起点和递归分支，可以表达有限序列或目录层级。关键是每次推进与明确停止，不能只追求无限展开。',
'本例从1到3，每次加1并在当前小于3时继续。先模拟三轮，理解为什么最终不是无穷结果。',
'真实目录可能有循环，需要路径检查或CYCLE等合适能力。简单最大深度可以保护运行，但不能代替正确关系。',
'查询范围与结果规模应受控，尤其用户可生成路径时。服务超时不是给错误递归兜底的唯一办法。',
'先改终点为4，再独立生成复习编号。明确有限探索与实际课程保存是不同流程。'
],sql('WITH RECURSIVE steps(n) AS(VALUES(1) UNION ALL SELECT n+1 FROM steps WHERE n<3) SELECT n FROM steps ORDER BY n;'),'1\n2\n3',
[['递归起点','第一批结果。'],['推进','每轮产生下一批。'],['停止','有限边界与循环检查。']],
['把递归分支改成原值不变仍能正确收束吗？','不能','能','数字小就能','需要真实推进。'],
['终点改4。','n<3','n<4','1\n2\n3\n4'],['修复终点错误漏第三项。','n<3','n<2'],
['阅读复习编号从2到4。',sql('WITH RECURSIVE reviews(n) AS(VALUES(2) UNION ALL SELECT n+1 FROM reviews WHERE n<4) SELECT n FROM reviews ORDER BY n;'),'2\n3\n4']),

p(43,'ROWS、RANGE与并列行','默认窗口边界会影响同分事件的累计。',[
'ROWS按行位置定义范围，RANGE按排序值的同伴关系定义范围。排序值相同的两条记录可能在RANGE中一起进入累计。',
'本例前两条同kind1，RANGE两行都显示30；ROWS加id确定次序，先10再30，最后35。两列故意一起对照。',
'只写ORDER BY而不理解默认frame，容易把同分事件同时算进去。需要逐条过程时应显式写稳定ROWS范围。',
'最近两条与最近两天也不同，不能把行数边界当时间边界。选择frame前先说明每条数据的业务单位。',
'先手算两列，再把ROWS改成最近两行，独立阅读也观察同日多事件为何累计不同。'
],table('logs','id integer,kind integer,minutes integer','(1,1,10),(2,1,20),(3,2,5)','SELECT id,SUM(minutes) OVER(ORDER BY kind RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW),SUM(minutes) OVER(ORDER BY kind,id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM logs ORDER BY id;'),'1\t30\t10\n2\t30\t30\n3\t35\t35',
[['ROWS','按行位置取范围。'],['RANGE','按排序值同伴取范围。'],['稳定并列键','逐事件累计的次序。']],
['同排序值时ROWS与RANGE一定相同吗？','不一定','一定','整数键一定相同','同伴范围与行位置不同。'],
['ROWS改为最近两行。','ROWS BETWEEN UNBOUNDED PRECEDING','ROWS BETWEEN 1 PRECEDING','1\t30\t10\n2\t30\t30\n3\t35\t25'],['修复RANGE误加入id破坏同伴。','ORDER BY kind RANGE','ORDER BY kind,id RANGE'],
['阅读两条同日2页和4页，RANGE都6，ROWS依次2与6。',table('reads','id integer,day_no integer,pages integer','(1,1,2),(2,1,4)','SELECT id,SUM(pages) OVER(ORDER BY day_no RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW),SUM(pages) OVER(ORDER BY day_no,id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM reads ORDER BY id;'),'1\t6\t2\n2\t6\t6'])
]],
['事务失败、可见性与锁',[
p(6,'事务、保存点与局部回滚','在明确业务边界内保留或撤销修改。',[
'多条写入需要共同成功时应放进事务，保存点允许撤销其中后续部分。保存点不是提前提交，也不是长期备份。',
'本例25改30后设保存点，再改40，回到保存点后提交，最后30。把步骤写成时间线，比盯着最终数字更好理解。',
'是否允许保留前半段由业务决定，不是所有失败都应该吞掉继续提交。整体一致性仍是首要合同。',
'事务不能回滚所有外部文件或网络副作用，生产流程需要另设计消息和重试。当前只验证隔离练习表。',
'先核对30，再改首次更新，独立阅读也保留第一次合法页数。知道回到哪一步，才能解释结果。'
],table('balance','id integer PRIMARY KEY,minutes integer','(1,25)','BEGIN;\nUPDATE balance SET minutes=30 WHERE id=1;\nSAVEPOINT first_ok;\nUPDATE balance SET minutes=40 WHERE id=1;\nROLLBACK TO SAVEPOINT first_ok;\nCOMMIT;\nSELECT minutes FROM balance;'),'30',
[['SAVEPOINT','事务内检查点。'],['ROLLBACK TO','撤销检查点之后。'],['COMMIT','确认保留修改。']],
['保存点就是一份长期备份吗？','不是','是','名字固定就是','只在当前事务范围有效。'],
['首次更新改35。','SET minutes=30','SET minutes=35','35'],['修复漏掉局部回滚。','ROLLBACK TO SAVEPOINT first_ok;',''],
['阅读10改12后设保存点，改20再撤销保留12。',table('reads','pages integer','(10)','BEGIN;\nUPDATE reads SET pages=12;\nSAVEPOINT first_ok;\nUPDATE reads SET pages=20;\nROLLBACK TO SAVEPOINT first_ok;\nCOMMIT;\nSELECT pages FROM reads;'),'12']),

p(44,'失败事务与异常范围','错误后恢复边界要明确，不盲目继续写入。',[
'PostgreSQL显式事务发生未处理错误后，后续普通语句通常会提示事务已失败，需要回滚到合适边界后继续。它与某些数据库的直觉不同。',
'本例用PL/pgSQL内部异常块演示局部撤销：负数插入触发CHECK，精确捕获check_violation，后续合法30继续，原25加30为55。',
'捕获预期异常不等于所有异常都无关紧要。不要WHEN OTHERS全部吞掉，让真实连接或结构错误变成假成功。',
'外部显式事务失败状态会在配套真实客户端测试中检查，内部异常块不是证明所有错误都能继续。两种范围分别理解。',
'先核对55，再换合法值，独立阅读也只捕获明确范围错误。报错原因、回滚范围与继续条件应能解释。'
],table('logs','minutes integer NOT NULL CHECK(minutes>=0)','(25)',"DO $$ BEGIN\n BEGIN INSERT INTO logs VALUES(-1); EXCEPTION WHEN check_violation THEN NULL; END;\n INSERT INTO logs VALUES(30);\nEND $$;\nSELECT SUM(minutes) FROM logs;"),'55',
[['失败状态','显式事务错误后需恢复。'],['异常块','局部回滚边界。'],['精确捕获','不吞掉所有错误。']],
['WHEN OTHERS吞掉所有异常总是好做法吗？','不是','是','能继续就是好','可能掩盖结构和系统问题。'],
['合法新值改35。','VALUES(30)','VALUES(35)','60'],['修复捕获了错误的异常类型。','WHEN check_violation','WHEN unique_violation'],
['阅读10页保留，负数被局部回滚，再加入5页得到15。',table('reads','pages integer NOT NULL CHECK(pages>=0)','(10)',"DO $$ BEGIN\n BEGIN INSERT INTO reads VALUES(-1); EXCEPTION WHEN check_violation THEN NULL; END;\n INSERT INTO reads VALUES(5);\nEND $$;\nSELECT SUM(pages) FROM reads;"),'15']),

p(45,'默认隔离与会话设置','先核对配置，再用两连接观察实际可见性。',[
'事务隔离约定并发事务能看到哪些已提交数据。PostgreSQL常用默认READ COMMITTED，不能照搬MySQL默认可重复读的习惯。',
'本例只设置当前会话之后事务采用REPEATABLE READ，并SHOW核对配置文字。这个输出只证明设置，不证明所有并发行为。',
'真正快照差异需两个独立连接，一边读取一边修改提交。配套实验会分别验证READ COMMITTED与REPEATABLE READ。',
'可重复读也不是不会出现任何冲突，序列化失败和重试需要按实际业务处理。更严格级别不是免费性能升级。',
'先核对会话设置，再改 READ COMMITTED。独立练习会比较当前事务内的隔离级别与它提交后的会话默认值。'
],sql('SET SESSION CHARACTERISTICS AS TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nSHOW transaction_isolation;'),'repeatable read',
[['隔离级别','并发可见性合同。'],['会话设置','当前连接之后的事务。'],['双连接','实际行为证据。']],
['SHOW隔离名称就证明并发流程正确吗？','不能','能','名称标准就能','设置与实际行为不同。'],
['改READ COMMITTED。','REPEATABLE READ','READ COMMITTED','read committed'],['修复改成错误级别。','REPEATABLE READ','SERIALIZABLE'],
['把会话默认级别设为 READ COMMITTED，开启一次 REPEATABLE READ 事务。分别在事务内和提交后核对两个级别。',sql('SET SESSION CHARACTERISTICS AS TRANSACTION ISOLATION LEVEL READ COMMITTED;\nBEGIN ISOLATION LEVEL REPEATABLE READ;\nSHOW transaction_isolation;\nCOMMIT;\nSHOW transaction_isolation;'),'repeatable read\nread committed']),

p(46,'FOR UPDATE、NOWAIT与短事务','根据当前值写入时明确持锁范围。',[
'FOR UPDATE锁定相关行，让并发修改按事务规则协调。NOWAIT遇到冲突立即失败，适合不希望请求长时间等待的场景。',
'本例单连接锁住25分钟，再减5提交得20，验证语句与写入链路。实际跨连接锁冲突需要配套普通表实验，临时表不跨连接共享。',
'事务里不要等待聊天、用户输入或慢外部接口，否则长时间占锁。索引条件与操作顺序也影响锁竞争。',
'死锁与序列化失败需要明确处理和有界重试，不能无限重试耗尽服务。数据库锁也不能代替请求幂等。',
'先核对25到20，再改减少量，独立阅读写入同样短事务。区分语法成功与真实并发证据。'
],table('balance','id integer PRIMARY KEY,minutes integer','(1,25)','BEGIN;\nSELECT minutes FROM balance WHERE id=1 FOR UPDATE NOWAIT;\nUPDATE balance SET minutes=minutes-5 WHERE id=1;\nCOMMIT;\nSELECT minutes FROM balance;'),'25\n20',
[['FOR UPDATE','事务内锁定行。'],['NOWAIT','冲突立即失败。'],['短事务','减少持锁时间。']],
['持锁后等待用户慢慢输入合适吗？','不合适','合适','只有一行就合适','应尽量缩短事务。'],
['减少10分钟。','minutes-5','minutes-10','25\n15'],['修复把减少写增加。','minutes-5','minutes+5'],
['阅读10页锁定后增加2页得12。',table('reads','id integer PRIMARY KEY,pages integer','(7,10)','BEGIN;\nSELECT pages FROM reads WHERE id=7 FOR UPDATE NOWAIT;\nUPDATE reads SET pages=pages+2 WHERE id=7;\nCOMMIT;\nSELECT pages FROM reads;'),'10\n12']),

p(47,'SKIP LOCKED与并发领取','跳过被其他事务锁住的候选。',[
'SKIP LOCKED常用于多个工作者领取任务，跳过当前无法锁住的行。它不适合需要完整一致展示全部记录的普通报表。',
'本例单连接从未完成任务按id取第一项并锁定，得到1。配套两连接会验证另一条被锁时实际跳过，不用静态结果冒充竞争。',
'领取后还要在同一事务里更新明确状态并提交，否则锁释放后别人还能再领。完整任务队列还需失败恢复与超时合同。',
'不保证公平，也不能自动避免饥饿或重复外部副作用。先理解应用需求，不因为语法方便就把所有查询加SKIP LOCKED。',
'先取一条再取两条，独立阅读待处理项按稳定编号领取。说明这只是任务领取片段而非完整后台队列。'
],table('tasks','id integer PRIMARY KEY,done boolean','(1,false),(2,false)','BEGIN;\nSELECT id FROM tasks WHERE NOT done ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;\nCOMMIT;'),'1',
[['SKIP LOCKED','跳过当前无法锁住行。'],['领取事务','选取与状态更新一起完成。'],['公平性','不自动保证。']],
['普通完整报表都应加SKIP LOCKED吗？','不应该','应该','任务少就应该','会跳过锁定行而漏展示。'],
['一次取两条。','LIMIT 1','LIMIT 2','1\n2'],['修复筛成已经完成。','WHERE NOT done','WHERE done'],
['阅读待处理编号7和8，领取7。',table('reads','id integer PRIMARY KEY,done boolean','(7,false),(8,false)','BEGIN;\nSELECT id FROM reads WHERE NOT done ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;\nCOMMIT;'),'7'])
]],
['执行计划与适用索引',[
p(9,'EXPLAIN与ANALYZE的边界','分清计划估算与真实执行。',[
'EXPLAIN展示数据库准备怎样执行，EXPLAIN ANALYZE会实际运行并报告行为。对写入和大查询使用前必须知道副作用。',
'本例常量表达式的计划是Result，再独立SELECT得到50。计划结果并没有替你运行任意完整应用流程。',
'COSTS OFF只隐藏估算成本，让本课输出稳定易读，不能因此认为代价不存在。估算cost也不等于真实毫秒。',
'索引课与配套验证会查看真实表的执行计划。小样本与单次时间不证明生产规模速度，也不编造提速倍数。',
'先核对Result与50，再改变表达式，独立阅读也分别观察计划与数据。每种证据只回答它实际验证的问题。'
],sql('EXPLAIN(COSTS OFF) SELECT 25*2;\nSELECT 25*2;'),'Result\n50',
[['EXPLAIN','计划而非完整执行证据。'],['ANALYZE','实际执行，需要考虑副作用。'],['cost','不是毫秒。']],
['估算cost就是实际运行毫秒吗？','不是','是','小查询就是','计划估算与时间测量不同。'],
['改成30乘2。','25*2','30*2','Result\n60'],['修复乘法错成加法。','25*2','25+2'],
['阅读12乘2，先计划后实际查询。',sql('EXPLAIN(COSTS OFF) SELECT 12*2;\nSELECT 12*2;'),'Result\n24']),

p(48,'部分索引与查询条件','只为确有需求的一部分记录建索引。',[
'部分索引用WHERE只保存符合条件的行，适合未完成任务占少数等场景。它不是所有查询都能使用的完整表索引。',
'本例为未完成任务id建idx_pending，核对索引确实存在，再查询未完成1和3。存在索引与优化器实际选用分别验证。',
'查询条件需要能支持索引谓词，参数化与表达式变化可能影响计划判断。不能只看索引名就认为一定加速。',
'小表全扫描可能更合理，配套计划实验仅在控制设置下观察路径，不把强制计划作为生产通用建议。',
'先核对状态与结果，再把第二项改未完成，独立阅读也按真实待处理需求定义部分索引。'
],table('tasks','id integer PRIMARY KEY,done boolean','(1,false),(2,true),(3,false)',"CREATE INDEX idx_pending ON tasks(id) WHERE NOT done;\nSELECT indexname FROM pg_indexes WHERE tablename='tasks' AND indexname='idx_pending';\nSELECT id FROM tasks WHERE NOT done ORDER BY id;"),'idx_pending\n1\n3',
[['部分索引','只索引符合谓词的行。'],['pg_indexes','真实索引元数据。'],['计划','存在不等于选用。']],
['部分索引一定适合表上所有查询吗？','不是','是','名字短就适合','取决于谓词与查询。'],
['第二项也未完成。','(2,true)','(2,false)','idx_pending\n1\n2\n3'],['修复查询误选已完成。','FROM tasks WHERE NOT done ORDER BY','FROM tasks WHERE done ORDER BY'],
['阅读仅编号7未完成，创建部分索引再查询。',table('reads','id integer PRIMARY KEY,done boolean','(7,false),(8,true)',"CREATE INDEX idx_read_pending ON reads(id) WHERE NOT done;\nSELECT indexname FROM pg_indexes WHERE tablename='reads' AND indexname='idx_read_pending';\nSELECT id FROM reads WHERE NOT done ORDER BY id;"),'idx_read_pending\n7']),

p(49,'表达式索引与统一条件','按常用表达式组织索引，而不是盲目套普通列。',[
'查询经常对标题lower后比较时，可以考虑表达式索引。普通标题索引不自动等同于所有经过函数处理的表达式索引。',
'本例索引lower(title)，查询java匹配原JAVA。既保留原始展示文字，也用明确归一化表达式查询。',
'字符规则与区域设置影响大小写处理，复杂语言搜索需要更具体设计。不要把lower当作所有文字都正确的搜索算法。',
'表达式索引有计算和维护成本，使用表达式还受不可变性等要求。实际建立前按真实查询核对，不为每个字段机械多建一份。',
'先核对JAVA，再改查rust，独立阅读也保留原始标题与归一化搜索条件的分工。'
],table('titles','id integer,title text',"(1,'JAVA'),(2,'Rust')","CREATE INDEX idx_lower_title ON titles(lower(title));\nSELECT title FROM titles WHERE lower(title)='java' ORDER BY id;"),'JAVA',
[['表达式索引','索引计算后的键。'],['lower','明确归一化表达式。'],['维护成本','不能无需求全量增加。']],
['普通列索引自动适配任意函数表达式吗？','不一定','一定','函数名短就一定','需看表达式和计划。'],
['改查询rust。',"lower(title)='java'","lower(title)='rust'",'Rust'],['修复查询错误字段。',"WHERE lower(title)","WHERE lower(titles)"],
['阅读原STAR标题按小写star查到。',table('books','id integer,title text',"(7,'STAR'),(8,'Moon')","CREATE INDEX idx_book_lower ON books(lower(title));\nSELECT title FROM books WHERE lower(title)='star' ORDER BY id;"),'STAR']),

p(50,'GIN与JSONB操作符适配','先选择查询语义，再匹配索引种类。',[
'GIN适合某些多值和包含查询，JSONB常用它支持结构检索。不同操作符类支持范围不同，不是所有JSON查询都自动适配。',
'本例prefs列使用默认GIN索引，再用结构包含选择story偏好，得到id2。查询语义与之前包含课一致，索引只是访问工具。',
'默认jsonb_ops与jsonb_path_ops有差异，选择前核对需要键存在还是包含等操作。不能只看更小更快的宣传。',
'索引存在不保证小表会选用，配套验证会读实际计划。大量更新还要考虑维护成本和真实工作负载。',
'先核对匹配项，再换成practice，独立阅读语言筛选仍用明确JSON结构。先正确，再在实际样本下优化。'
],table('preferences','id integer,prefs jsonb',"(1,jsonb_build_object('style','practice')),(2,jsonb_build_object('style','story'))",`CREATE INDEX idx_preferences_gin ON preferences USING gin(prefs);\nSELECT id FROM preferences WHERE prefs @> '{"style":"story"}'::jsonb ORDER BY id;`),'2',
[['GIN','适配部分多值检索。'],['操作符类','决定支持的查询范围。'],['实际计划','不凭名字宣布提速。']],
['有GIN就能保证每个JSON查询都走索引吗？','不能','能','数据短就能','需要操作符与真实计划匹配。'],
['改查practice。',`'{"style":"story"}'`,`'{"style":"practice"}'`,'1'],['修复误用键存在扩大结果。',`prefs @> '{"style":"story"}'::jsonb`,"prefs ? 'style'"],
['阅读JSON语言zh匹配7，并建立GIN。',table('reading_settings','id integer,prefs jsonb',"(7,jsonb_build_object('language','zh')),(8,jsonb_build_object('language','en'))",`CREATE INDEX idx_reading_gin ON reading_settings USING gin(prefs);\nSELECT id FROM reading_settings WHERE prefs @> '{"language":"zh"}'::jsonb ORDER BY id;`),'7']),

p(51,'clock_timestamp与真实测量','把执行证据与性能结论分开。',[
'性能比较要用实际查询和受控数据。一次微小计时很容易被缓存、系统调度和样本规模影响，不能据此宣称生产提速。',
'本例用clock_timestamp记录真实钟点，在DO里执行COUNT，最后输出3与耗时非负。它证明查询发生，不保证某个毫秒阈值。',
'current_timestamp在事务里通常表示事务开始时刻，不适合直接测每段实际经过时间。函数的时间语义也需要理解。',
'配套另运行EXPLAIN ANALYZE检查真实行数，不断言虚构耗时。优化要同时考虑响应、并发与写入代价。',
'先核对计数，再增加一行，独立阅读也保留测量样本和命令。作者验证不能当作学生自动能力认证。'
],table('logs','id integer','(1),(2),(3)',"CREATE TEMP TABLE measured(n bigint,elapsed interval);\nDO $$ DECLARE began timestamptz; total bigint; BEGIN\n began=clock_timestamp(); SELECT COUNT(*) INTO total FROM logs;\n INSERT INTO measured VALUES(total,clock_timestamp()-began);\nEND $$;\nSELECT n,elapsed>=interval '0 seconds' FROM measured;"),'3\tt',
[['clock_timestamp','实际钟点。'],['事务时间','不等于每段当前钟点。'],['测量边界','不编造性能倍数。']],
['一次三行计时能证明生产规模性能吗？','不能','能','输出快就能','需要实际工作负载与受控比较。'],
['增加第四行。','(1),(2),(3)','(1),(2),(3),(4)','4\tt'],['修复计数错误减一。','SELECT n,elapsed','SELECT n-1,elapsed'],
['阅读两条记录实际COUNT并检查经过时间非负。',table('reads','id integer','(7),(8)',"CREATE TEMP TABLE measured(n bigint,elapsed interval);\nDO $$ DECLARE began timestamptz; total bigint; BEGIN\n began=clock_timestamp(); SELECT COUNT(*) INTO total FROM reads;\n INSERT INTO measured VALUES(total,clock_timestamp()-began);\nEND $$;\nSELECT n,elapsed>=interval '0 seconds' FROM measured;"),'2\tt'])
]],
['模式、视图、函数与行级规则',[
p(52,'schema与search_path','名称解析也需要可信边界。',[
'schema是在一个数据库内组织对象的命名空间，不是另开一台数据库。相同表名可以在不同schema中有不同含义。',
'本例在独立练习库创建lab_class.tasks，再设置当前会话search_path读取它。显式限定名能减少对象来源猜测。',
'search_path中若有不可信用户可写的schema，函数或对象解析可能被干扰。不能把任何公共可写路径都当安全默认。',
'本课创建失败时应停止，不用IF NOT EXISTS接管未知旧对象。最后只清理本次新建schema，不在真实业务库试验。',
'先核对Java，再换标题，独立阅读也明确对象所在schema。数据库、命名空间和表三层不要混淆。'
],sql("CREATE SCHEMA lab_class;\nCREATE TABLE lab_class.tasks(title text);\nINSERT INTO lab_class.tasks VALUES('Java');\nSET search_path=lab_class,pg_catalog;\nSELECT title FROM tasks;\nDROP SCHEMA lab_class CASCADE;"),'Java',
[['schema','库内命名空间。'],['search_path','未限定名称的解析顺序。'],['可信路径','不能随意加入公共可写位置。']],
['schema就是另一台数据库服务器吗？','不是','是','名称不同就是','它是库内组织范围。'],
['标题改Rust。',"VALUES('Java')","VALUES('Rust')",'Rust'],['修复查错表名。','SELECT title FROM tasks','SELECT title FROM task'],
['阅读独立lab_reading中保存星图并限定名读取。',sql("CREATE SCHEMA lab_reading;\nCREATE TABLE lab_reading.books(title text);\nINSERT INTO lab_reading.books VALUES('星图');\nSELECT title FROM lab_reading.books;\nDROP SCHEMA lab_reading CASCADE;"),'星图']),

p(53,'视图与调用者权限','复用查询时明确谁的权限生效。',[
'视图保存查询定义，常用于稳定报表口径。它通常不是另一份独立复制数据，也不会按名字自动替当前学生过滤。',
'本例临时视图采用security_invoker，让底层访问按调用者权限检查，再只查询done为true的Java25。',
'普通视图和物化视图不同，后者有刷新与数据时效问题。当前查询定义复用不能冒充已经建立实时分析仓库。',
'视图仍可能暴露不合适字段，所有权和RLS也有对应规则。公开private名字不构成访问保护。',
'先核对25再改完成分钟，独立阅读也把调用者与筛选条件讲清楚，不用漂亮封装掩盖数据范围。'
],sql("CREATE TEMP TABLE tasks(title text,minutes integer,done boolean);\nINSERT INTO tasks VALUES('Java',25,true),('Rust',40,false);\nCREATE TEMP VIEW completed WITH(security_invoker=true) AS SELECT title,minutes FROM tasks WHERE done;\nSELECT title,minutes FROM completed ORDER BY title;"),'Java\t25',
[['VIEW','保存查询定义。'],['security_invoker','按调用者权限检查。'],['物化视图','另有刷新与时效规则。']],
['视图名叫private就自动按学生隔离吗？','不会','会','英文名会','需要实际权限和数据条件。'],
['完成分钟改30。',"('Java',25,true)","('Java',30,true)",'Java\t30'],['修复误筛未完成。','FROM tasks WHERE done','FROM tasks WHERE NOT done'],
['阅读调用者视图只返回已读星图12页。',sql("CREATE TEMP TABLE reads(title text,pages integer,done boolean);\nINSERT INTO reads VALUES('星图',12,true),('远航',20,false);\nCREATE TEMP VIEW finished_reads WITH(security_invoker=true) AS SELECT title,pages FROM reads WHERE done;\nSELECT title,pages FROM finished_reads ORDER BY title;"),'星图\t12']),

p(54,'SQL函数与纯计算声明','只给真正纯计算使用合适的不可变性。',[
'函数可以封装可复用的数据库计算，SQL语言适合简单表达式。是否应该放数据库执行，由真实使用需求决定。',
'本例在当前临时schema定义整数加倍函数，输入3得到6。先创建临时表确保pg_temp命名空间存在，不污染长期业务对象。',
'IMMUTABLE表示相同输入一直给同样结果，查询时间、其他表或当前用户等不能随意宣称不可变，否则可能被错误优化。',
'输入验证与计算也不同，当前函数只是加倍，不承诺非负数量校验。业务次数规则应在对应入口或约束里明确。',
'先核对6再换输入，独立阅读计算每本10页。理解函数返回与副作用，不为一次表达式堆一套框架。'
],sql('CREATE TEMP TABLE scope_marker(id integer);\nCREATE FUNCTION pg_temp.double_minutes(n integer) RETURNS integer LANGUAGE sql IMMUTABLE AS $$ SELECT n*2; $$;\nSELECT pg_temp.double_minutes(3);'),'6',
[['SQL函数','可复用表达式。'],['IMMUTABLE','必须真正由输入决定。'],['pg_temp','当前会话的临时命名空间。']],
['读取当前时间的函数可随意标IMMUTABLE吗？','不可以','可以','名字固定就可以','相同输入不保证结果永恒相同。'],
['输入改4。','double_minutes(3)','double_minutes(4)','8'],['修复把加倍写成加二。','SELECT n*2','SELECT n+2'],
['阅读函数每本10页，输入2本得20。',sql('CREATE TEMP TABLE scope_marker(id integer);\nCREATE FUNCTION pg_temp.read_pages(books integer) RETURNS integer LANGUAGE sql IMMUTABLE AS $$ SELECT books*10; $$;\nSELECT pg_temp.read_pages(2);'),'20']),

p(55,'触发函数与写入副作用','知道自动发生的动作在哪里定义。',[
'PostgreSQL触发器通常调用返回trigger的函数，写入时自动运行。它让规则不只存在于当前INSERT文本，所以更需要清楚记录。',
'本例BEFORE INSERT检查负分钟并抛check_violation，合法零保存。RETURN NEW把当前候选行继续交给插入。',
'简单非负范围优先CHECK更直接，不必为了使用触发器把每个字段规则都写成过程。这里主要理解触发机制。',
'异常会影响事务范围，应用仍需友好提示。触发器也不认证用户，不自动生成可靠外部消息。',
'先核对零，再试负数，独立阅读也保持明确拒绝，不把非法值偷偷改零后假装成功。'
],sql("CREATE TEMP TABLE tasks(minutes integer);\nCREATE FUNCTION pg_temp.guard_minutes() RETURNS trigger LANGUAGE plpgsql AS $$\nBEGIN\n IF NEW.minutes<0 THEN RAISE EXCEPTION '分钟不能为负' USING ERRCODE='23514'; END IF;\n RETURN NEW;\nEND $$;\nCREATE TRIGGER guard BEFORE INSERT ON tasks FOR EACH ROW EXECUTE FUNCTION pg_temp.guard_minutes();\nINSERT INTO tasks VALUES(0);\nSELECT minutes FROM tasks;"),'0',
[['触发函数','返回trigger并处理候选行。'],['NEW','当前候选写入行。'],['CHECK优先','简单规则使用直接机制。']],
['简单非负范围一定要触发器吗？','不需要，CHECK更直接','必须','名称短就必须','满足需求的直接机制优先。'],
['合法分钟改25。','VALUES(0)','VALUES(25)','25'],['修复错误拒绝零。','NEW.minutes<0','NEW.minutes<=0'],
['阅读触发函数允许零页并拒绝负数。',sql("CREATE TEMP TABLE reads(pages integer);\nCREATE FUNCTION pg_temp.guard_pages() RETURNS trigger LANGUAGE plpgsql AS $$\nBEGIN\n IF NEW.pages<0 THEN RAISE EXCEPTION '页数不能为负' USING ERRCODE='23514'; END IF;\n RETURN NEW;\nEND $$;\nCREATE TRIGGER guard BEFORE INSERT ON reads FOR EACH ROW EXECUTE FUNCTION pg_temp.guard_pages();\nINSERT INTO reads VALUES(0);\nSELECT pages FROM reads;"),'0']),

p(56,'RLS与普通角色的行范围','数据库行策略与网站学生身份需要明确映射。',[
'RLS在查询和写入时约束行范围，但超级用户与BYPASSRLS角色通常可绕过，表所有者也有特殊规则。测试必须使用普通角色。',
'本例普通实验角色创建两行，启用并强制RLS，用owner等于current_user限定本人，只返回本人标题。不要用超级用户期待同样结果。',
'这里按数据库角色区分，不等于共享一个数据库账号的网站已自动区分所有学生。应用需要可信身份传递和最小权限。',
'普通应用角色不应拥有关闭策略和改表权限，课堂所有者建表只是展示机制。配套另用受限角色验证不能读取他人和不能关闭策略。',
'先核对一行，再修改本人标题，独立阅读同样用普通角色。安全结论来自真实拒绝路径，不靠策略存在截图。'
],sql("CREATE TABLE lab_private(owner text NOT NULL,title text);\nINSERT INTO lab_private VALUES(current_user,'本人'),('other_student','他人');\nALTER TABLE lab_private ENABLE ROW LEVEL SECURITY;\nALTER TABLE lab_private FORCE ROW LEVEL SECURITY;\nCREATE POLICY own_rows ON lab_private USING(owner=current_user);\nSELECT title FROM lab_private ORDER BY title;\nDROP TABLE lab_private;"),'本人',
[['RLS','数据库行级规则。'],['BYPASSRLS','可绕过策略的特殊角色能力。'],['身份映射','数据库角色不等于网站学生。']],
['用超级用户看到全部就能证明RLS给普通用户无效吗？','不能','能','表小就能','超级用户具有绕过能力。'],
['本人标题改自己。',"current_user,'本人'","current_user,'自己'",'自己'],['修复策略错误允许所有行。','USING(owner=current_user)','USING(true)'],
['阅读普通角色只看自己收藏。',sql("CREATE TABLE lab_private_books(owner text NOT NULL,title text);\nINSERT INTO lab_private_books VALUES(current_user,'星图'),('other_reader','他人书');\nALTER TABLE lab_private_books ENABLE ROW LEVEL SECURITY;\nALTER TABLE lab_private_books FORCE ROW LEVEL SECURITY;\nCREATE POLICY own_books ON lab_private_books USING(owner=current_user);\nSELECT title FROM lab_private_books ORDER BY title;\nDROP TABLE lab_private_books;"),'星图'])
]],
['完整数据流程与恢复验收',[
p(10,'综合：分组统计与完成条件','让报表口径对应实际已完成记录。',[
'计划时长、完成时长与缺失信息不同，不能看到正数就全部加进已学报告。先用普通话说明计入条件。',
'本例Java25已完成、40未完成，Rust负数为导入异常，查询只累计完成且正数，所以Java25保留。',
'正式新表应在源头加非负约束，本课故意保留坏导入样本说明统计清理。过滤坏值不能代替修正来源。',
'没有符合条件的组可以不返回，若页面要显示全部课程零进度，应使用课程表与左连接。默认显示与原始事实分开。',
'先手算25再改数据，独立阅读累计已完成页数。本人完成记录仍需练习证据才能讨论掌握程度。'
],table('logs','course text,minutes integer,done boolean',"('Java',25,true),('Java',40,false),('Rust',-5,true)",'SELECT course,SUM(minutes) FROM logs WHERE done AND minutes>0 GROUP BY course ORDER BY course;'),'Java\t25',
[['统计口径','先定义计入条件。'],['分组','按真实目标汇总。'],['来源修正','不靠报表隐藏无效数据。']],
['未完成40分钟应该计入已学总量吗？','不应','应该','数值为正就应该','完成条件也需成立。'],
['已完成改35分钟。',"('Java',25,true)","('Java',35,true)",'Java\t35'],['修复遗漏完成条件。','WHERE done AND minutes>0','WHERE minutes>0'],
['阅读已读12与未读20，只累计12。',table('reads','book text,pages integer,done boolean',"('星图',12,true),('星图',20,false)",'SELECT book,SUM(pages) FROM reads WHERE done AND pages>0 GROUP BY book ORDER BY book;'),'星图\t12']),

p(57,'组合外键与已选课程','让任务属于真实学生的真实选课关系。',[
'任务指向存在课程还不够，也要确认这个学生确实选了这门课。组合外键可以保护学生与课程这对关系。',
'本例enrollments以owner和course_id作组合主键，tasks引用同一组合。owner1课程7的Java任务可以保存并返回标题。',
'如果只给course_id外键，其他人未选这门课也可能写入任务。关系完整性需要按业务组合定义。',
'组合外键不替应用认证owner，可信身份仍由服务器获取。数据库约束与访问权限共同保护，而非互相代替。',
'先核对成功组合，再改成不存在的owner，独立阅读收藏与日志也保证相关用户确实拥有对应关系。'
],sql("CREATE TEMP TABLE enrollments(owner integer,course_id integer,PRIMARY KEY(owner,course_id));\nCREATE TEMP TABLE tasks(owner integer,course_id integer,title text NOT NULL,minutes integer NOT NULL CHECK(minutes BETWEEN 0 AND 120),FOREIGN KEY(owner,course_id) REFERENCES enrollments(owner,course_id));\nINSERT INTO enrollments VALUES(1,7);\nINSERT INTO tasks VALUES(1,7,'Java',25) RETURNING title,minutes;"),'Java\t25',
[['组合外键','引用整对关系。'],['选课身份','不是课程存在就足够。'],['认证','仍需应用可信来源。']],
['课程存在就能证明任意用户都已选它吗？','不能','能','id小就能','需要用户和课程组合关系。'],
['分钟改30。',"(1,7,'Java',25)","(1,7,'Java',30)",'Java\t30'],['修复任务属于未选课用户。',"(1,7,'Java',25)","(2,7,'Java',25)"],
['阅读用户7收藏书8后才能建立12页日志。',sql("CREATE TEMP TABLE favorites(owner integer,book_id integer,PRIMARY KEY(owner,book_id));\nCREATE TEMP TABLE reads(owner integer,book_id integer,pages integer,FOREIGN KEY(owner,book_id) REFERENCES favorites(owner,book_id));\nINSERT INTO favorites VALUES(7,8);\nINSERT INTO reads VALUES(7,8,12) RETURNING pages;"),'12']),

p(58,'SET LOCAL与连接池身份上下文','事务结束后不要把上一个人的身份留给下一个请求。',[
'连接池会复用数据库连接，如果把学生身份设置成整个会话变量，后续请求可能沿用旧值。上下文应与实际请求事务范围对应。',
'本例SET LOCAL仅在事务内设置课堂learner_id1，读取本人Java，提交后检查该自定义值已不再保持1。',
'课堂固定值不是用户认证，真实应用必须从已验证登录身份设置，不能照抄外部请求参数。用户能直接执行任意SQL时也不能把自定义变量当安全凭证。',
'这种上下文可与设计合适的RLS结合，但还要最小权限和错误回滚。单独一行SET LOCAL不是完整账号隔离系统。',
'先核对Java和提交后空态，再换用户2，独立阅读也验证身份范围随事务结束而恢复。'
],table('tasks','owner integer,title text',"(1,'Java'),(2,'Rust')","BEGIN;\nSET LOCAL app.learner_id='1';\nSELECT title FROM tasks WHERE owner=current_setting('app.learner_id')::integer ORDER BY title;\nCOMMIT;\nSELECT NULLIF(current_setting('app.learner_id',true),'') IS NULL;"),'Java\nt',
[['SET LOCAL','当前事务有效。'],['连接复用','不能泄漏上个请求上下文。'],['可信身份','不是外部参数直接决定。']],
['用户任意提交learner_id就可以当认证身份吗？','不可以','可以','数字合法就可以','必须从可信登录状态获取。'],
['事务身份改2。',"app.learner_id='1'","app.learner_id='2'",'Rust\nt'],['修复误用整个会话设置。','SET LOCAL app.learner_id','SET app.learner_id'],
['阅读事务内用户7只读星图，提交后清空上下文。',table('reads','owner integer,title text',"(7,'星图'),(8,'远航')","BEGIN;\nSET LOCAL app.reader_id='7';\nSELECT title FROM reads WHERE owner=current_setting('app.reader_id')::integer ORDER BY title;\nCOMMIT;\nSELECT NULLIF(current_setting('app.reader_id',true),'') IS NULL;"),'星图\nt']),

p(59,'COPY导出与实际备份恢复','导出数据与完整可恢复备份不是同一层。',[
'COPY可将查询结果以CSV等格式输出，pg_dump则面向数据库对象和数据的逻辑备份。选择工具要先说明要保存什么。',
'本例COPY TO STDOUT把课堂记录交给客户端，标题带逗号时CSV正确加引号。没有使用服务器任意文件路径或超级用户文件权限。',
'导出一张表不代表角色、索引、视图与其他对象都可恢复。配套会用真实pg_dump导出并恢复到另一空库，再核对对象和记录。',
'Windows终端不要随意用可能改变编码的文本管道保存备份，优先pg_dump的文件选项。备份可能含个人资料，需控制访问。',
'先核对CSV标题与引号，再修改内容，独立阅读也有明确列头。只有实际恢复成功才算本次备份验收。'
],table('tasks','id integer,title text,minutes integer',"(1,'Java,入门',25)",'COPY(SELECT id,title,minutes FROM tasks ORDER BY id) TO STDOUT WITH(FORMAT csv,HEADER true);'),'id,title,minutes\n1,"Java,入门",25',
[['COPY STDOUT','结果交给客户端。'],['CSV','逗号与引号按格式编码。'],['pg_dump','对象与数据逻辑备份。']],
['一份表CSV就等于完整数据库恢复验收吗？','不是','是','文件大就是','还需要对象范围与实际恢复。'],
['标题改Rust基础。',"'Java,入门'","'Rust基础'",'id,title,minutes\n1,Rust基础,25'],['修复漏掉列头。','HEADER true','HEADER false'],
['阅读星图12页导出带列头CSV。',table('reads','id integer,title text,pages integer',"(7,'星图',12)",'COPY(SELECT id,title,pages FROM reads ORDER BY id) TO STDOUT WITH(FORMAT csv,HEADER true);'),'id,title,pages\n7,星图,12']),

p(60,'综合：课程、事务与本人报表','用可操作的数据流程连接所有知识点。',[
'完整数据库项目需要清楚的身份、字段规则、关系、事务和报表口径，不能只列很多表名就说已经建好教学生态。',
'本例课程与任务外键连接，事务完成Java25分钟，左连接报表保留Rust0。未完成40不计入，零进度也能被看见。',
'配套工程再加入学生选课、事件唯一键、参数化写入、普通角色RLS、双连接和实际备份恢复，用假数据完成失败路径检查。',
'网页仍保留四步与本人记录，不直接执行学生电脑SQL，不将自查包装为能力认证，也不修改网站实际用户数据库。',
'最后独立改一个需求并重测，例如拒绝未选课组合或重试不多算。课程覆盖系统基础与关系数据库项目，生产高可用另按实际需求学习。'
],sql("CREATE TEMP TABLE courses(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE tasks(id integer PRIMARY KEY,course_id integer NOT NULL REFERENCES courses(id),minutes integer NOT NULL CHECK(minutes>=0),done boolean NOT NULL);\nINSERT INTO courses VALUES(1,'Java'),(2,'Rust');\nINSERT INTO tasks VALUES(1,1,25,false),(2,1,40,false);\nBEGIN;\nUPDATE tasks SET done=true WHERE id=1;\nCOMMIT;\nSELECT c.title,COALESCE(SUM(t.minutes) FILTER(WHERE t.done),0) FROM courses c LEFT JOIN tasks t ON t.course_id=c.id GROUP BY c.id,c.title ORDER BY c.id;"),'Java\t25\nRust\t0',
[['关系约束','引用真实课程。'],['完成事务','确认状态修改。'],['报表口径','只统计已完成。']],
['很多表名就足以证明完整系统验收吗？','不够','足够','名称专业就够','需要实际流程与拒绝证据。'],
['第一项分钟改30。','(1,1,25,false)','(1,1,30,false)','Java\t30\nRust\t0'],['修复完成操作没命中。','WHERE id=1;','WHERE id=999;'],
['阅读书籍和日志外键，仅累计已读星图12页并保留远航0。',sql("CREATE TEMP TABLE books(id integer PRIMARY KEY,title text);\nCREATE TEMP TABLE reads(id integer PRIMARY KEY,book_id integer REFERENCES books(id),pages integer,done boolean);\nINSERT INTO books VALUES(7,'星图'),(8,'远航');\nINSERT INTO reads VALUES(1,7,12,true),(2,7,20,false);\nSELECT b.title,COALESCE(SUM(r.pages) FILTER(WHERE r.done),0) FROM books b LEFT JOIN reads r ON r.book_id=b.id GROUP BY b.id,b.title ORDER BY b.id;"),'星图\t12\n远航\t0'])
]]
];
for(const lesson of groups.flatMap(x=>x[1]))if([46,47,48,50,56,57,58,59,60].includes(Number(lesson.id.slice(11))))lesson.supportFiles=[['schema.sql',postgresFiles['schema.sql']],['security.sql',postgresFiles['security.sql']],['check.sql',postgresFiles['check.sql']],['concurrency.md',postgresFiles['concurrency.md']]];
export const postgresDefinition=subject('postgresql','PostgreSQL','从原生类型、引用与RETURNING，到JSONB、数组和范围、窗口、失败事务、锁、索引、RLS及可恢复数据库项目。','lesson.sql',
'先学SQL，连接自己新建的PostgreSQL17独立练习库，使用普通非超级用户、无BYPASSRLS的实验角色。每课新会话执行完整lesson.sql；多数使用临时表，少数schema/RLS课明确创建和清理本课专用普通对象，不在已有业务库运行。psql使用-X -q -A -t及制表符分隔可核对输出。第56课需普通角色才能实际观察FORCE RLS，不用超级用户证明普通访问。网页保存代码与本人实验，不把SQLite执行器冒充PostgreSQL。',
'https://www.postgresql.org/docs/17/tutorial.html',groups,{category:'数据库',runtime:'local',editorLanguage:'sql',level:'系统基础与PostgreSQL数据库项目',prerequisiteIds:['sql'],starterUrl:'/postgres-practice-starter.zip',stages:['连接、类型与约束','查询、写入与JSONB','数组、窗口与事务','计划、权限与完整项目'],sources:[
{title:'PostgreSQL17 · 官方教程',url:'https://www.postgresql.org/docs/17/tutorial.html'},
{title:'PostgreSQL · 数据类型',url:'https://www.postgresql.org/docs/17/datatype.html'},
{title:'PostgreSQL · 查询',url:'https://www.postgresql.org/docs/17/queries.html'},
{title:'PostgreSQL · JSON函数',url:'https://www.postgresql.org/docs/17/functions-json.html'},
{title:'PostgreSQL · 并发控制',url:'https://www.postgresql.org/docs/17/mvcc.html'},
{title:'PostgreSQL · 行级安全',url:'https://www.postgresql.org/docs/17/ddl-rowsecurity.html'},
{title:'PostgreSQL · 备份恢复',url:'https://www.postgresql.org/docs/17/backup.html'}]});
