import {mysqlFiles} from './mysql-practice-files.js';
import {topic,subject} from './course-authoring.js';
function m(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'mysql-'+id,lab:{title,steps:['连接自己独立的MySQL8.4 LTS练习库，新建会话执行完整lesson.sql。建议mysql --default-character-set=utf8mb4 --batch --raw --skip-column-names得到本课对照文本；不是网站SQLite执行器。',practice[0],project[0]],verify:'核对实际结果 '+result+'；再测本课指定的边界。临时表随会话结束，少数视图/外键/触发器课需独立练习库普通表，不在真实业务库运行。'}};}
const sql=body=>"SET NAMES utf8mb4 COLLATE utf8mb4_0900_as_cs;\nSET SESSION sql_mode='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';\n"+body+'\n';
const table=(name,fields,rows,query)=>sql(`CREATE TEMPORARY TABLE ${name}(${fields}) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;\nINSERT INTO ${name} VALUES ${rows};\n${query}`);
const groups=[
['连接、会话与第一条查询',[
m(12,'连接客户端与确认环境','先确认连接成功和当前数据库，再执行脚本。',[
'SQL是给数据库的指令，mysql是发送指令的客户端，mysqld是保管数据的服务端。装上一个图形编辑器，不代表已经有可连接的数据库。',
'本课先在自己独立实例创建练习库并连接，再运行SELECT。DATABASE不为空说明已经选择库，常量计算用来验证请求与返回确实完成。',
'连接参数包括主机、端口、用户名和库名。密码用交互提示或受保护配置，不直接写在共享命令、截图与课程代码里。',
'批处理输出使用制表符分隔，本例一行得到1和1。网页保留SQL草稿，不把现有SQLite运行器包装成MySQL。',
'先读懂连接失败、认证失败与语句失败的区别，再改表达式。后续所有实验使用隔离练习库，不执行真实学生数据上的管理操作。'
],sql('SELECT 1 AS connected,DATABASE() IS NOT NULL AS selected;'),'1\t1',
[['客户端','发送SQL指令。'],['服务端','执行与管理存储。'],['DATABASE()','当前选择的数据库。']],
['装好SQL编辑器就证明服务器可连接吗？','不能','能','编辑器有主题就能','需要真实连接与查询结果。'],
['第一列计算改为2。','SELECT 1 AS connected','SELECT 2 AS connected','2\t1'],['修复误判没有选择练习库。','DATABASE() IS NOT NULL','DATABASE() IS NULL'],
['阅读练习连接返回3与当前库已选择。',sql('SELECT 1+2 AS ready,DATABASE() IS NOT NULL AS selected;'),'3\t1']),

m(1,'临时表、会话与数据范围','理解连接结束后哪些数据会消失。',[
'临时表像本次讨论使用的草稿纸，只属于当前连接。普通表由数据库持久管理，临时表不能代替长期账号与学习记录。',
'本例在新会话创建lesson表，插入Java与25分钟，再只选需要的列。每条语句用分号结束，名称与列顺序应对应。',
'新连接看不到上一连接的临时表。重复执行整段脚本应重新连接，不能为解决表重名而删除真实业务表。',
'VARCHAR保存可变长度文字，INT保存整数，INSERT写行，SELECT读行。先把这四个动作串清楚，再学习更多筛选。',
'核对Java与25后修改分钟，再独立写读书记录。运行结果是当前会话的证据，不声称已经保存到学习网站账号。'
],table('lesson','name VARCHAR(80),minutes INT',"('Java',25)",'SELECT name,minutes FROM lesson;'),'Java\t25',
[['TEMPORARY','当前连接的临时表。'],['INSERT','添加行。'],['SELECT','查询结果。']],
['临时表能长期保存网站账号吗？','不能','能','名称含user就能','它随连接结束而消失。'],
['分钟改为40。',"('Java',25)","('Java',40)",'Java\t40'],['修复表名拼错。','FROM lesson','FROM lessons'],
['读书记录星图15分钟，显式选择两列。',table('reading','title VARCHAR(80),minutes INT',"('星图',15)",'SELECT title,minutes FROM reading;'),'星图\t15']),

m(13,'表达式、别名与结果列','让计算结果带有明确含义。',[
'SELECT既能读取字段，也能计算表达式。单价乘数量产生新结果，不会因为给它起了total别名就自动写回某个数据表。',
'本例计算三次每次25分钟的总量，并用AS写出结果列身份。别名让客户端清楚这个数字代表什么，避免显示一串难懂表达式。',
'普通乘除有运算优先级，括号可以表达期望顺序。金额另用DECIMAL或整数分，不能把所有浮点计算都当精确财务结果。',
'批处理无表头时只看到75，仍要理解列定义来自AS。阅读代码时把输入、表达式与输出位置逐项对应。',
'先手算再运行，把次数改为四，最后独立计算阅读目标。不能只背输出数字而不理解乘法含义。'
],sql('SELECT 25*3 AS total_minutes;'),'75',
[['表达式','用已有值进行计算。'],['AS','结果列别名。'],['括号','明确计算次序。']],
['SELECT计算会自动修改原记录吗？','不会','会','用了AS就会','读取计算与写入不同。'],
['次数改为4。','25*3','25*4','100'],['修复把累计写成相加。','25*3','25+3'],
['阅读每次15分钟，共4次。',sql('SELECT 15*4 AS reading_minutes;'),'60']),

m(14,'NULL与三值逻辑','区分未知值与真实零值。',[
'NULL表示缺失或未知，0可以是真实测量结果。把没有填写分钟的同学记成零分钟，会丢掉两种状态的区别。',
'比较NULL不能简单用等号，需要IS NULL或IS NOT NULL。本例选择真正缺失的记录，零分钟同学不会被误选。',
'涉及NULL的普通比较可能得到未知，WHERE只保留结果为真的行。这也是NOT IN遇到NULL时需要格外小心的原因。',
'COALESCE适合按业务约定提供显示默认值，但显示成零不代表原始数据真的为零。聚合时也要区分缺失计数。',
'先观察未知、零与正数三条，再只选已填写记录。解释为什么零不等于缺失，比背IS NULL更重要。'
],table('times','name VARCHAR(30),minutes INT',"('未知',NULL),('零',0),('完成',25)",'SELECT name FROM times WHERE minutes IS NULL ORDER BY name;'),'未知',
[['NULL','未知或缺失。'],['IS NULL','判断是否缺失。'],['三值逻辑','真、假与未知。']],
['真实0和NULL相同吗？','不同','相同','取决于字体','数值零与未知含义不同。'],
['改为只选真实零。','minutes IS NULL','minutes=0','零'],['修复用等号与NULL比较。','minutes IS NULL','minutes=NULL'],
['读书记录未知与已填写，统计未知数量。',table('books','id INT,pages INT','(1,NULL),(2,0),(3,20)','SELECT COUNT(*) FROM books WHERE pages IS NULL;'),'1']),

m(15,'列选择、注释与确定顺序','结果需要稳定时显式写列与排序。',[
'SELECT星号适合临时查看，正式接口最好只选确实需要的字段。新增私密列时，星号可能让不该公开的数据跟着进入响应。',
'本例明确选id与title，并按id排序。插入顺序与磁盘顺序不是查询合同，不能依赖一次偶然结果判断以后也如此。',
'SQL注释可以解释意图，双横线注释后需要空白。不要把密码、密钥和真实学生信息写进共享脚本注释。',
'结果使用两列制表符分隔，标题如果包含换行要采用更合适导出形式。显示格式与数据库实际列值是两层。',
'先核对1、2的顺序，再改为倒序。最终独立选择书籍标题，既控制字段范围也控制结果顺序。'
],table('titles','id INT,title VARCHAR(40)',"(2,'Python'),(1,'Java')",'-- 只公开课程身份和标题\nSELECT id,title FROM titles ORDER BY id;'),'1\tJava\n2\tPython',
[['投影','选择哪些列。'],['ORDER BY','明确最终顺序。'],['注释','解释原因而非存秘密。']],
['没有ORDER BY时应依赖插入顺序吗？','不应','应','小表永远可以','数据库不保证这种输出约定。'],
['按id倒序。','ORDER BY id;','ORDER BY id DESC;','2\tPython\n1\tJava'],['修复选择了错误的id列。','SELECT id,title','SELECT missing_id,title'],
['书籍按编号列出标题，省略私密备注。',table('books','id INT,title VARCHAR(40),note VARCHAR(40)',"(2,'远航','私人'),(1,'星图','私人')",'SELECT title FROM books ORDER BY id;'),'星图\n远航'])
]],
['字段、精度与身份约束',[
m(2,'字段类型、字符集与约束','把允许保存的数据范围写进表结构。',[
'字段类型决定数据怎样保存，约束决定哪些记录可接受。标题不能为空、分钟不能为负，都需要在存储边界有明确规则。',
'本例用utf8mb4保存中文与星星符号，分钟使用非空整数并CHECK非负。合法零必须保留，不能用大于零的判断偷偷排除。',
'约束不能代替用户界面解释错误。表单应先反馈易懂提示，数据库继续保护绕过表单的写入路径，两层职责不同。',
'严格模式会让一些无效类型和过长值明确报错，而不是悄悄截断。不要通过关闭严格模式掩盖数据质量问题。',
'先核对星空与零，再试负数、缺失和过长文字。看实际错误而不是认为定义了字段就一定有所有保护。'
],table('sessions','name VARCHAR(80) NOT NULL,minutes INT NOT NULL CHECK(minutes>=0)',"('星空🌟',0)",'SELECT name,minutes FROM sessions;'),'星空🌟\t0',
[['utf8mb4','完整Unicode字符集。'],['NOT NULL','不接受缺失。'],['CHECK','约束业务范围。']],
['应用校验后数据库约束还有用吗？','有','没有','只在页面好看时有','其他写入路径仍需约束。'],
['分钟改为25。',"('星空🌟',0)","('星空🌟',25)",'星空🌟\t25'],['修复错误排除零。','minutes>=0','minutes>0'],
['阅读记录复习零页合法，保留非负约束。',table('reading','title VARCHAR(40) NOT NULL,pages INT NOT NULL CHECK(pages>=0)',"('复习',0)",'SELECT title,pages FROM reading;'),'复习\t0']),

m(16,'DECIMAL与精确金额','为确定精度的小数选择合适类型。',[
'浮点数适合近似测量，金额通常需要确定的小数精度。DECIMAL按指定总位数与小数位保存十进制值，避免把近似误差当实际费用。',
'本例DECIMAL八位中两位是小数，0.10与0.20相加得到0.30。结果的尾零体现显示与类型，不是额外多出一分钱。',
'精确类型仍需业务舍入规则，税费或分摊不能只靠数据库类型决定。超范围、更多小数位也应按规则验证。',
'字段精度不是任意多位，值太大仍可能报错。正式账目要记录货币单位与舍入时机，不把本例当完整财务系统。',
'先核对0.30，再改第二项为0.40。独立计算两本书的费用时写清单位，避免把元与分混在一起。'
],table('money','amount DECIMAL(8,2)','(0.10),(0.20)','SELECT SUM(amount) FROM money;'),'0.30',
[['DECIMAL','指定精度十进制数。'],['精度','总位数与小数位。'],['舍入','需要明确业务规则。']],
['金额精确规则只靠FLOAT就足够吗？','不够','足够','数字短就足够','金额需精度与舍入约定。'],
['第二项改为0.40。','(0.20)','(0.40)','0.50'],['修复错误计算了平均金额。','SUM(amount)','AVG(amount)'],
['书费12.50加7.25。',table('fees','amount DECIMAL(8,2)','(12.50),(7.25)','SELECT SUM(amount) FROM fees;'),'19.75']),

m(17,'日期、时刻与无效值','分清日历日期和某个具体时刻。',[
'生日或考试日可以是DATE，某次提交则通常需要时间。把所有时间都当自由文字，会让排序、范围判断与无效日期校验变困难。',
'本例DATE保存明确考试日期，再用DATE_FORMAT按统一格式展示。数据类型与展示格式分开，不能因为页面显示中文就把列改成长段文字。',
'DATETIME与TIMESTAMP的时区行为不同，真实系统先定义时区合同。本课固定日期样本，避免测试结果依赖运行当天。',
'启用严格模式后，无效日期不能随意写成零日期。迁移旧数据时应先处理来源问题，不把关掉校验当长期修复。',
'先核对一月一日，再改为二月一日，随后试不合法日期。知道为什么选择DATE，比背日期函数更有用。'
],table('exams','day DATE',"('2026-01-01')","SELECT DATE_FORMAT(day,'%Y-%m-%d') FROM exams;"),'2026-01-01',
[['DATE','日历日期。'],['DATETIME','日期与钟点。'],['日期格式','展示方式不等于存储类型。']],
['考试日只有日期时一定要存自由文字吗？','不用，可用DATE','必须','只存月份就好','根据真实语义选择类型。'],
['改为二月一日。','2026-01-01','2026-02-01','2026-02-01'],['修复错误展示成次日。',"DATE_FORMAT(day,'%Y-%m-%d')","DATE_FORMAT(DATE_ADD(day,INTERVAL 1 DAY),'%Y-%m-%d')"],
['读书活动固定三月二日，输出标准日期。',table('reading_day','day DATE',"('2026-03-02')","SELECT DATE_FORMAT(day,'%Y-%m-%d') FROM reading_day;"),'2026-03-02']),

m(18,'主键与稳定身份','用稳定标识定位记录，不用标题猜对象。',[
'两门课程可能同名，标题也会修改，因此标题不适合总是承担记录身份。主键要求唯一且非空，为一条记录提供稳定定位。',
'本例两条同名Java分别有编号1和2，按id查第二条得到40分钟。标题重复不等于同一条记录被重复写入。',
'主键可以是代理编号，业务唯一规则可以另建唯一约束。编号不一定连续，也不代表用户有权访问该记录。',
'修改私人记录时，还要与可信owner条件一起查询。可猜的id只负责定位，不能当权限凭证。',
'先查第二条，再改为第一条，并尝试重复主键。理解身份、唯一性与访问权各自的职责。'
],table('courses','id INT PRIMARY KEY,title VARCHAR(40),minutes INT',"(1,'Java',25),(2,'Java',40)",'SELECT id,minutes FROM courses WHERE id=2;'),'2\t40',
[['PRIMARY KEY','唯一且非空的身份。'],['代理标识','不依赖可变标题。'],['访问权','不能由id独自决定。']],
['知道id就意味着有权访问吗？','不意味着','意味着','id小于10就意味着','身份与授权是两层。'],
['改查id1。','WHERE id=2','WHERE id=1','1\t25'],['修复查了不存在的编号。','WHERE id=2','WHERE id=3'],
['书籍标题相同，按编号7取指定12页记录。',table('books','id INT PRIMARY KEY,title VARCHAR(40),pages INT',"(6,'星图',5),(7,'星图',12)",'SELECT id,pages FROM books WHERE id=7;'),'7\t12']),

m(19,'唯一约束与重复规则','先决定什么组合才代表重复。',[
'业务重复不一定按一列判断。同一个学生不能重复加入同一门课，但两名学生都学Java是正常情况，应使用学生与课程的组合唯一规则。',
'本例UNIQUE约束user_id和course的组合，学生1与2都可以学Java。查询得到两行，不能误把不同学生的报名当重复删除。',
'包含NULL的唯一约束有特定语义，身份字段若必须存在应同时NOT NULL。索引与约束要对应业务，不靠页面按钮防止重复。',
'重复请求的处理还要明确报错、忽略还是覆盖。唯一键保护数据身份，不能自动决定时长应该累加还是替换。',
'先核对两人报名，再尝试重复同一组合。独立读书收藏也按用户和书籍建立组合约束。'
],table('enrollments','user_id INT NOT NULL,course VARCHAR(40) NOT NULL,UNIQUE KEY uq_user_course(user_id,course)',"(1,'Java'),(2,'Java')",'SELECT COUNT(*) FROM enrollments;'),'2',
[['UNIQUE','限制重复组合。'],['组合键','多列共同定义身份。'],['NOT NULL','明确必需字段。']],
['不同用户学同一课程必须算重复吗？','不必须','必须','标题相同就是同一行','重复标准应来自业务组合。'],
['新增第三名学生。',"(2,'Java')","(2,'Java'),(3,'Java')",'3'],['修复第二行重复同一学生课程。',"(2,'Java')","(1,'Java')"],
['两名用户收藏同一本星图，组合唯一且计数2。',table('favorites','user_id INT NOT NULL,book VARCHAR(40) NOT NULL,UNIQUE KEY uq_user_book(user_id,book)',"(7,'星图'),(8,'星图')",'SELECT COUNT(*) FROM favorites;'),'2'])
]],
['筛选、模式与条件表达式',[
m(3,'筛选、排序与LIMIT','把要哪几行、怎样排列和取几条分开。',[
'WHERE选择符合条件的行，ORDER BY安排结果顺序，LIMIT限制条数。这三步职责不同，不能只加LIMIT就认为取到最重要的两条。',
'本例分钟数降序，再按id处理相同分钟的并列，最后取两条。先手算Python40、Rust30，再对照实际输出。',
'没有并列规则时，两条同分记录可能换位。分页、排行榜和连续翻页都需要稳定排序，而不是依赖偶然执行计划。',
'LIMIT不会自动让查询高效，先扫描大量数据再取两条仍可能慢。后面的索引课会结合真实计划解释访问路径。',
'先取一条、两条和全部，再加空结果条件。理解结果范围后，再独立写阅读时长榜单。'
],table('scores','id INT,name VARCHAR(40),minutes INT',"(1,'Java',20),(2,'Python',40),(3,'Rust',30)",'SELECT name,minutes FROM scores WHERE minutes>=20 ORDER BY minutes DESC,id ASC LIMIT 2;'),'Python\t40\nRust\t30',
[['WHERE','选择符合条件的行。'],['ORDER BY','明确结果顺序。'],['LIMIT','限制返回条数。']],
['稳定取最高两条首先需要什么？','明确排序与并列规则','只写LIMIT','依赖插入顺序','条数限制不决定高低。'],
['只取最高一条。','LIMIT 2','LIMIT 1','Python\t40'],['修复最高榜写成升序。','minutes DESC','minutes ASC'],
['阅读时长取最高一本。',table('reading_logs','id INT,title VARCHAR(40),minutes INT',"(1,'星图',15),(2,'远航',35)",'SELECT title,minutes FROM reading_logs ORDER BY minutes DESC,id LIMIT 1;'),'远航\t35']),

m(20,'AND、OR与括号','用明确分组避免条件放宽。',[
'AND要求两项都成立，OR允许任一项成立。它们组合时有优先级，涉及用户范围或权限时，省略括号可能让别人的记录混进来。',
'本例要求owner等于1，同时课程是Java或Python。把两个课程条件放进括号，确保它们都受本人条件约束。',
'先把每行代入布尔条件再运行。第二人的Python虽然课程符合，但owner不同，因此仍应排除。',
'数据库不会知道你心里想先算哪一段，程序只按语法解释。安全条件应该清楚完整，不靠旁边注释保证执行顺序。',
'核对两条本人记录，再换成owner2观察结果。独立读书任务也把身份条件放在整个可选类别之外。'
],table('tasks','id INT,owner INT,course VARCHAR(40)',"(1,1,'Java'),(2,1,'Python'),(3,2,'Python')","SELECT id FROM tasks WHERE owner=1 AND (course='Java' OR course='Python') ORDER BY id;"),'1\n2',
[['AND','两侧都成立。'],['OR','至少一侧成立。'],['括号','表达条件分组。']],
['身份条件与多个OR选项组合需要明确分组吗？','需要','不用','文字课程不用','避免OR绕过身份范围。'],
['查询owner2。','owner=1 AND','owner=2 AND','3'],['修复OR绕过owner条件。',"owner=1 AND (course='Java' OR course='Python')","owner=1 AND course='Java' OR course='Python'"],
['阅读用户7的小说或科普，排除用户8。',table('reading_logs','id INT,owner INT,kind VARCHAR(20)',"(1,7,'科普'),(2,8,'小说')","SELECT id FROM reading_logs WHERE owner=7 AND (kind='小说' OR kind='科普') ORDER BY id;"),'1']),

m(21,'IN、BETWEEN与边界','用简洁集合表达规则，同时测试两端。',[
'IN表示属于给定集合，BETWEEN包含两端边界。它们可以让条件更清楚，但不能替代业务对范围和缺失值的定义。',
'本例选择Java或Python，并要求分钟在0到30之间。零分钟与30分钟都保留，Rust即使时长符合也不属于课程集合。',
'日期时间范围常适合左闭右开，而不是随意BETWEEN到某天午夜。当前整数练习明确包含两端，先按实际类型理解。',
'NOT IN集合中包含NULL可能产生未知结果，不能把它当永远简单的反选。排除关联记录时后面会使用NOT EXISTS。',
'先核对边界0与30，再把下限调为1。独立页数练习检查范围外和集合外两种失败。'
],table('logs','id INT,course VARCHAR(30),minutes INT',"(1,'Java',0),(2,'Python',30),(3,'Rust',20)","SELECT id FROM logs WHERE course IN ('Java','Python') AND minutes BETWEEN 0 AND 30 ORDER BY id;"),'1\n2',
[['IN','在集合之内。'],['BETWEEN','包括两端。'],['边界','明确零与上限是否允许。']],
['BETWEEN 0 AND 30包含0吗？','包含','不包含','仅文本时包含','对本题的非空整数，BETWEEN 0 AND 30 等价于大于等于 0 且小于等于 30。因此两个端点都算在内。若条件改成严格大于或小于，再分别检查哪一端会被排除。'],
['下限改为1。','BETWEEN 0 AND 30','BETWEEN 1 AND 30','2'],['修复错误排除上限30。','BETWEEN 0 AND 30','BETWEEN 0 AND 29'],
['阅读页数0到20，得到编号1和2。',table('pages','id INT,n INT','(1,0),(2,20),(3,21)','SELECT id FROM pages WHERE n BETWEEN 0 AND 20 ORDER BY id;'),'1\n2']),

m(22,'LIKE、通配符与转义','分清模糊匹配与字面符号。',[
'LIKE中的百分号匹配任意长度文字，下划线匹配单个字符。用户真的想查百分号时，需要转义，不然查询含义会被放宽。',
'本例使用显式ESCAPE等号，查含字面百分号的课程名，只有完成100%符合。这样避免依赖反斜线与客户端的额外转义层。',
'前缀匹配和任意位置匹配的索引利用不同。不是把等号换成LIKE就能获得又准又快的搜索，后面还要结合字符排序规则。',
'参数化查询仍需定义通配符语义：防SQL注入不等于自动把百分号当普通字符。二者解决的是不同边界。',
'先查字面百分号，再查字面下划线，最后独立做前缀搜索。解释匹配模式，而不只看结果有几行。'
],table('names','id INT,title VARCHAR(40)',"(1,'完成100%'),(2,'Java_入门'),(3,'Java基础')","SELECT id FROM names WHERE title LIKE '%=%%' ESCAPE '=' ORDER BY id;"),'1',
[['LIKE','模式匹配。'],['%和_','多字符与单字符通配符。'],['ESCAPE','明确字面转义标记。']],
['参数化会自动取消LIKE通配符含义吗？','不会','会','中文输入时会','注入保护与匹配语义不同。'],
['改查字面下划线。',"'%=%%'","'%=_%'",'2'],['修复忘记字面百分号转义。',"LIKE '%=%%' ESCAPE '='","LIKE '%%%' ESCAPE '='"],
['书名星开头，使用前缀模式。',table('books','id INT,title VARCHAR(40)',"(1,'星图'),(2,'远航')","SELECT title FROM books WHERE title LIKE '星%' ORDER BY id;"),'星图']),

m(23,'CASE与可解释标签','把展示分类建立在明确规则上。',[
'CASE根据条件返回结果，适合把分数或状态转为清楚标签。它不会自动验证原始值，也不会把数据库字段改成显示文字。',
'本例以60为通过门槛，59待复习、60已通过。条件从上往下判断，边界是否包含等号会影响恰好60分的人。',
'多个分段需要按逻辑顺序检查，先判断宽范围可能让后面的细分永远不生效。ELSE也要明确处理剩余情况。',
'如果字段允许NULL，缺失分数应有单独状态，不能轻率说成未通过。当前练习数据非空，后续真实报告要保留证据差异。',
'先核对门槛上下，再把通过线改为70。独立阅读进度分类也解释数字对应哪个标签。'
],table('scores','id INT,score INT','(1,59),(2,60)',"SELECT id,CASE WHEN score>=60 THEN '通过' ELSE '复习' END FROM scores ORDER BY id;"),'1\t复习\n2\t通过',
[['CASE','按条件计算结果。'],['WHEN','一个判定分支。'],['ELSE','其他情况的结果。']],
['恰好60分算通过应写什么？','score>=60','score>60','score<60','门槛需要包含等号。'],
['通过线改为70。','score>=60','score>=70','1\t复习\n2\t复习'],['修复漏掉恰好60。','score>=60','score>60'],
['阅读达到20页显示完成，否则继续。',table('reading','id INT,pages INT','(1,10),(2,20)',"SELECT id,CASE WHEN pages>=20 THEN '完成' ELSE '继续' END FROM reading ORDER BY id;"),'1\t继续\n2\t完成'])
]],
['文字、数字与日期计算',[
m(24,'CONCAT与文字组合','把结果组合成清楚句子，并处理缺失文字。',[
'CONCAT把多个值接成文字，适合生成简单展示标题。结果不再是可直接求和的数字，统计与展示应保留各自清楚的数据类型。',
'本例将Java与25分钟拼为一句话。显式空格来自字符串常量，函数不会自动知道中文句子怎样排版。',
'某项为NULL时CONCAT可能整体返回NULL，需要先判断是否真的允许缺失，再决定用COALESCE补什么。',
'展示组合不应该把所有列永久合成一个大文本字段。分开的分钟和名称才能继续排序、验证与分析。',
'先核对句子再改分钟，独立书籍题用同样方法组合页数。不要为了显示方便丢掉原始结构。'
],table('labels','name VARCHAR(30),minutes INT',"('Java',25)","SELECT CONCAT(name,' · ',minutes,'分钟') FROM labels;"),'Java · 25分钟',
[['CONCAT','拼接文字。'],['文字常量','明确标点和间隔。'],['结构化数据','保留可计算字段。']],
['拼接后的句子适合直接替代分钟数值列吗？','不适合','适合','只要能显示就适合','展示和数值统计职责不同。'],
['分钟改为40。',"('Java',25)","('Java',40)",'Java · 40分钟'],['修复误把分钟当固定文字。',"minutes,'分钟'","'minutes','分钟'"],
['书名星图与20页组合。',table('books','title VARCHAR(30),pages INT',"('星图',20)","SELECT CONCAT(title,' · ',pages,'页') FROM books;"),'星图 · 20页']),

m(25,'CHAR_LENGTH与字节长度','中文字符数与存储字节数不是一回事。',[
'一个中文字符在UTF8里常占多个字节。标题限制十个字符与上传限制十个字节是不同规则，函数选择必须对应业务含义。',
'本例星空是两个字符、六个UTF8字节，分别用CHAR_LENGTH和LENGTH检查。先确认连接字符集，再解释结果。',
'用户看到的一个图形也可能由多个Unicode码点组成，CHAR_LENGTH不是复杂字素簇计数器。不要把本课推广成所有Emoji显示宽度算法。',
'VARCHAR长度、索引限制与文件大小各有计算规则。截断多字节文本之前应采用对应字符工具，不能随意切原始字节。',
'先测中文再换成英文，最后独立测三个汉字。理解数据单位后，才知道报错里过长指的是什么。'
],sql("SELECT CHAR_LENGTH('星空'),LENGTH('星空');"),'2\t6',
[['CHAR_LENGTH','字符数量。'],['LENGTH','字节数量。'],['utf8mb4','连接与文本编码约定。']],
['两个汉字在UTF8里一定只有两字节吗？','不是','是','字体小就是','字符与字节单位不同。'],
['改为英文abc。',"'星空'","'abc'",'3\t3'],['修复两列都计算成字节。',"CHAR_LENGTH('星空')","LENGTH('星空')"],
['阅读题测星空图的字符与UTF8字节。',sql("SELECT CHAR_LENGTH('星空图'),LENGTH('星空图');"),'3\t9']),

m(26,'ROUND与舍入时机','先明确保留几位，以及何时舍入。',[
'ROUND将数字按指定位数舍入，但业务要先决定在单项还是总额阶段舍入。两个阶段可能得到不同结果。',
'本例使用精确十进制常量2.345，保留两位得到2.35。避免引入二进制近似后又以为所有舍入边界完全一样。',
'格式化显示与实际计算不同，页面显示两位小数不表示底层值已经按业务规则结算。必要时同时保留原始测量。',
'正式金额还涉及币种与税费规则，本课只解释函数行为。整数分钟若没有小数需求，不必为了看起来高级全部存小数。',
'先核对两位，再改一位，并独立计算阅读平均值的展示。写清精度才容易核对结果。'
],sql('SELECT ROUND(2.345,2);'),'2.35',
[['ROUND','按位数舍入。'],['精确常量','避免混淆近似类型。'],['舍入时机','由业务合同决定。']],
['只在页面显示两位就等于完成结算舍入吗？','不等于','等于','字体正常就等于','显示格式与结算规则不同。'],
['改为保留一位。','2.345,2','2.345,1','2.3'],['修复错误保留三位。','2.345,2','2.345,3'],
['阅读平均页数8.765保留两位。',sql('SELECT ROUND(8.765,2);'),'8.77']),

m(27,'日期间隔与日期加减','用日期函数表达计划，不手工拼天数。',[
'月份长度不同，闰年也会改变日历。给日期加一天，应该使用日期运算，不是把字符串最后两位当普通整数相加。',
'本例从一月三十一日加一天到二月一日，再计算起止日期差三天。固定样本便于学生手算与重测。',
'DATEDIFF比较日历日期部分，不等于精确秒数间隔。若任务有时区与时刻，必须选择对应类型和计算单位。',
'截止时间范围建议明确是否包含终点。日期差三天与有几次上课机会不一定相等，还要考虑课程安排。',
'先跨月测试再跨年，最后独立计算读书计划。把日历规则交给日期类型，但仍解释结果含义。'
],sql("SELECT DATE_ADD('2026-01-31',INTERVAL 1 DAY),DATEDIFF('2026-02-04','2026-02-01');"),'2026-02-01\t3',
[['DATE_ADD','增加日期间隔。'],['INTERVAL','明确单位。'],['DATEDIFF','日历日期差。']],
['DATEDIFF直接代表精确秒数吗？','不是','是','同月就是','函数单位是日历天。'],
['增加两天。','INTERVAL 1 DAY','INTERVAL 2 DAY','2026-02-02\t3'],['修复把加一天写成减一天。','DATE_ADD','DATE_SUB'],
['阅读计划十二月三十一日加一天。',sql("SELECT DATE_ADD('2026-12-31',INTERVAL 1 DAY);"),'2027-01-01']),

m(28,'COALESCE与明确默认值','补展示默认值时保留缺失的实际含义。',[
'COALESCE从左到右返回第一个非NULL值。适合为未填写的展示信息给出明确提示，但不应该把未知事实改造成真实测量。',
'本例缺失昵称显示未填写，真实空字符串仍是空字符串，因此额外使用NULLIF把业务认可的空文字转为缺失。',
'空字符串、NULL与数字零是三种状态。默认值只有在业务已经定义后才使用，不能因为想让界面整齐就全部替换成零。',
'查询结果改了展示，并没有更新原表。后续统计还需回到原始字段判断哪些记录实际存在。',
'先核对缺失与空文字，再改默认提示。独立阅读页数保留真实零，避免用真假判断吞掉它。'
],sql("SELECT COALESCE(NULL,'未填写'),COALESCE(NULLIF('',''),'未填写');"),'未填写\t未填写',
[['COALESCE','第一个非NULL值。'],['NULLIF','相等时返回NULL。'],['默认提示','不改变原始事实。']],
['COALESCE会自动更新原表吗？','不会','会','有中文提示就会','SELECT只计算当前结果。'],
['提示改为待补充。','未填写','待补充','待补充\t待补充'],['修复漏处理空字符串。',"COALESCE(NULLIF('',''),'未填写')","COALESCE('','未填写')"],
['阅读真实零页不应被缺失默认5覆盖。',sql('SELECT COALESCE(0,5),COALESCE(NULL,5);'),'0\t5'])
]],
['分组统计与正确口径',[
m(4,'分组统计与HAVING','分清原始行筛选与汇总后的筛选。',[
'GROUP BY把同一课程的记录放进一组，SUM累计每组分钟。WHERE在分组之前筛行，HAVING在汇总之后筛组。',
'本例Java两次20加15等于35，Rust只有10，HAVING至少30只保留Java。先手算总数，避免被看起来合理的数字误导。',
'严格分组模式要求返回列与分组有明确关系。不能顺手选一列随便的标题，期待数据库替你决定是哪条。',
'空结果与零总量不同，没有符合条件的组可以不返回行。报表需要显示零时，应结合课程表与LEFT JOIN。',
'先改变阈值，再增加零分钟与缺失记录。统计口径应能用一句话讲明白，才适合展示给学生。'
],table('logs','course VARCHAR(40),minutes INT',"('Java',20),('Java',15),('Rust',10)",'SELECT course,SUM(minutes) AS total FROM logs GROUP BY course HAVING SUM(minutes)>=30 ORDER BY course;'),'Java\t35',
[['GROUP BY','按课程分组。'],['SUM','累计每组数值。'],['HAVING','筛选汇总后的组。']],
['筛选累计至少30应使用什么？','HAVING与聚合','WHERE SUM任意拼接','只修改别名','分组结果条件在汇总后判断。'],
['门槛改为10。','SUM(minutes)>=30','SUM(minutes)>=10','Java\t35\nRust\t10'],['修复把总量写成最大一次。','SUM(minutes) AS total','MAX(minutes) AS total'],
['阅读星图10加15页，累计至少20保留。',table('reading_logs','book VARCHAR(40),pages INT',"('星图',10),('星图',15),('远航',5)",'SELECT book,SUM(pages) FROM reading_logs GROUP BY book HAVING SUM(pages)>=20 ORDER BY book;'),'星图\t25']),

m(29,'COUNT与缺失值计数','区分有多少行和有多少已填写值。',[
'COUNT星号统计行，COUNT字段统计该字段不是NULL的行。它们回答的问题不同，不能把未填写时长自动算成已填写零分钟。',
'本例三行包含NULL、0和25，因此行数3、已填分钟2、总量25。零分钟属于已填写，只有NULL被字段计数排除。',
'SUM在全部缺失或空输入时可能得到NULL，报表显示默认值要按约定处理。计数为零与未知总量应保留解释。',
'连接一对多后行数可能增大，COUNT星号也会改变含义。先明确一行代表什么，再讨论统计函数。',
'先核对三种值，再补一条真实零，独立阅读记录仍区分存在与测量。不能只记COUNT一定正确。'
],table('times','id INT,minutes INT','(1,NULL),(2,0),(3,25)','SELECT COUNT(*),COUNT(minutes),SUM(minutes) FROM times;'),'3\t2\t25',
[['COUNT(*)','输入行数。'],['COUNT(列)','非缺失值数量。'],['SUM','忽略NULL累计已知数值。']],
['COUNT(minutes)会排除真实零吗？','不会','会','取决于零的长度','它只排除NULL。'],
['增加一条真实零。','(3,25)','(3,25),(4,0)','4\t3\t25'],['修复把字段计数写成总行数。','COUNT(minutes)','COUNT(*)'],
['阅读三条中两条页数已填，总数30。',table('reading_logs','id INT,pages INT','(1,10),(2,NULL),(3,20)','SELECT COUNT(*),COUNT(pages),SUM(pages) FROM reading_logs;'),'3\t2\t30']),

m(30,'严格分组与多列维度','按真正需要的统计粒度分组。',[
'统计粒度是一行结果代表的对象。按课程汇总和按用户加课程汇总不同，少写一个维度可能把多人的记录混在一起。',
'本例按owner与course分组，学生1的Java累计35，学生2只有10。两名同学的结果不合并成45。',
'ONLY_FULL_GROUP_BY帮助发现没有明确分组关系的列。不要通过关闭它来让含义不清的报表碰巧执行。',
'维度过多又可能让每行都成单独一组。设计前先用普通语言写清统计目标，再选择需要的键。',
'核对每人每门课，再改成只看本人。独立阅读统计同样把用户维度保留在查询中。'
],table('logs','owner INT,course VARCHAR(30),minutes INT',"(1,'Java',20),(1,'Java',15),(2,'Java',10)",'SELECT owner,course,SUM(minutes) FROM logs GROUP BY owner,course ORDER BY owner,course;'),'1\tJava\t35\n2\tJava\t10',
[['粒度','每行结果代表什么。'],['维度','决定如何分组。'],['严格分组','拒绝含义不明列。']],
['按课程汇总一定等于每人每课汇总吗？','不等于','等于','只有Java时等于','用户维度决定是否合并。'],
['只看owner1。','FROM logs GROUP BY','FROM logs WHERE owner=1 GROUP BY','1\tJava\t35'],['修复遗漏owner分组维度。','GROUP BY owner,course','GROUP BY course'],
['阅读两人各自页数，按用户与书名汇总。',table('reading_logs','owner INT,book VARCHAR(30),pages INT',"(7,'星图',10),(8,'星图',20)",'SELECT owner,book,SUM(pages) FROM reading_logs GROUP BY owner,book ORDER BY owner;'),'7\t星图\t10\n8\t星图\t20']),

m(31,'DISTINCT与去重口径','去掉重复展示值，不掩盖关系错误。',[
'DISTINCT对所选列组合去重。只选课程名会得到课程集合，同时选择用户又会保留不同报名关系。',
'本例Java有两次、Rust一次，COUNT星号为3，COUNT DISTINCT课程为2。总事件数与不同课程数不能混成同一指标。',
'发现JOIN重复时先核对一对多关系，不能一律加DISTINCT消掉。真正需要多条明细时去重会丢失数据。',
'含NULL的DISTINCT显示与COUNT DISTINCT计数仍有差异。真实报表要注明未知课程是否被纳入。',
'先核对事件与课程两种计数，再增加一次Java。独立读书收藏统计不同书名，不把阅读次数抹掉。'
],table('logs','course VARCHAR(30)',"('Java'),('Java'),('Rust')",'SELECT COUNT(*),COUNT(DISTINCT course) FROM logs;'),'3\t2',
[['DISTINCT','所选列组合去重。'],['事件数','全部记录数量。'],['不同值数','去重后的非NULL数量。']],
['JOIN行数增多就应该无条件DISTINCT吗？','不应该','应该','小表都应该','先理解关系和统计粒度。'],
['再增加一次Java。',"('Rust')","('Rust'),('Java')",'4\t2'],['修复不同课程数也写成全部次数。','COUNT(DISTINCT course)','COUNT(course)'],
['阅读同书三次和另一书一次，次数4与不同书2。',table('reading_logs','book VARCHAR(30)',"('星图'),('星图'),('星图'),('远航')",'SELECT COUNT(*),COUNT(DISTINCT book) FROM reading_logs;'),'4\t2']),

m(32,'条件聚合与完成比例','在同一口径里计算完成量和总量。',[
'条件聚合用CASE决定哪些行贡献数值，适合同时计算完成数与总数。分子与分母必须来自一致的用户和时间范围。',
'本例三条任务两条完成，SUM CASE得到2，COUNT得到3。再算百分比时要处理分母为零，不把空班级算成满分。',
'BOOLEAN在MySQL里通常是小整数别名，若要严格只接受0和1，需要约束。不能假设字段名称叫done就会自动拒绝2。',
'完成勾选是本人记录，不能单独认证已经学会。能力还要看练习表现与独立任务证据，报告不要夸大数字。',
'先核对2比3，再完成最后一项。独立阅读计划按明确完成条件累计，不混入未完成页数。'
],table('tasks','id INT,done BOOLEAN NOT NULL CHECK(done IN(0,1))','(1,1),(2,0),(3,1)','SELECT SUM(CASE WHEN done=1 THEN 1 ELSE 0 END),COUNT(*) FROM tasks;'),'2\t3',
[['条件聚合','按行条件决定贡献。'],['分母','与分子范围一致。'],['本人记录','不能代替能力检测。']],
['完成勾选达到100%就证明精通吗？','不能证明','可以证明','任务多就能','仍需独立学习证据。'],
['第二项也完成。','(2,0)','(2,1)','3\t3'],['修复统计成未完成数。','WHEN done=1','WHEN done=0'],
['阅读三项仅一项完成，输出1与3。',table('reading_logs','id INT,done BOOLEAN','(1,0),(2,1),(3,0)','SELECT SUM(CASE WHEN done=1 THEN 1 ELSE 0 END),COUNT(*) FROM reading_logs;'),'1\t3'])
]],
['关联、子查询与存在性',[
m(5,'JOIN与重复行','保留没有记录的课程，并正确累计。',[
'课程和学习记录是一对多关系，一门课可以出现多次记录。连接后行数增多是关系的结果，不应该直接把它当重复数据删掉。',
'本例LEFT JOIN保留Rust空课程，Java两条记录合计35，Rust没有记录按展示约定显示零。原始缺失与展示默认仍不同。',
'ON说明怎样关联，WHERE说明最终筛选。把右表条件随意挪到WHERE，可能让没有匹配的左侧课程被排除。',
'统计前先查看连接明细，再手算总量。COUNT右侧非空id与COUNT星号在空关联时不同，需要按具体指标选择。',
'核对35与0，再改一次学习时长。独立书籍汇总也保留没有阅读记录的书，避免进度面板看不到它。'
],sql("CREATE TEMPORARY TABLE courses(id INT,name VARCHAR(40));\nCREATE TEMPORARY TABLE records(course_id INT,minutes INT);\nINSERT INTO courses VALUES (1,'Java'),(2,'Rust');\nINSERT INTO records VALUES (1,20),(1,15);\nSELECT c.name,COALESCE(SUM(r.minutes),0) FROM courses c LEFT JOIN records r ON r.course_id=c.id GROUP BY c.id,c.name ORDER BY c.id;"),'Java\t35\nRust\t0',
[['LEFT JOIN','保留左侧无匹配项。'],['ON','关联条件。'],['一对多','连接会扩展明细行。']],
['没有学习记录的课程一定要从列表删除吗？','不一定，应按业务保留','一定','只看标题','空状态也可能是重要信息。'],
['第二次改25分钟。','(1,15)','(1,25)','Java\t45\nRust\t0'],['修复内连接丢掉Rust。','LEFT JOIN','INNER JOIN'],
['星图有10页、远航没有记录，左连接显示10与0。',sql("CREATE TEMPORARY TABLE books(id INT,title VARCHAR(30));\nCREATE TEMPORARY TABLE reading_logs(book_id INT,pages INT);\nINSERT INTO books VALUES (1,'星图'),(2,'远航');\nINSERT INTO reading_logs VALUES (1,10);\nSELECT b.title,COALESCE(SUM(r.pages),0) FROM books b LEFT JOIN reading_logs r ON b.id=r.book_id GROUP BY b.id,b.title ORDER BY b.id;"),'星图\t10\n远航\t0']),

m(33,'INNER JOIN与关系检查','只返回真实匹配的关联，但仍核对连接条件。',[
'INNER JOIN只保留两边都匹配的行，适合查已经有学习记录的课程。条件写错或遗漏会得到放大的无关组合。',
'本例一门Java对应一条25分钟，Rust没有记录而不返回。课程id与记录course_id才是关联键，不能拿分钟数碰巧相等来连接。',
'表别名让同名字段来源清楚，SELECT里显式写c.name与r.minutes。不要只看到两表都有id就默认它们是一种身份。',
'如果要保留全部课程，应使用适当外连接。连接种类来自问题需求，不是哪个关键字看起来更高级。',
'先核对只有Java，再增加Rust记录。独立阅读练习从书籍和日志中取真实匹配标题。'
],sql("CREATE TEMPORARY TABLE courses(id INT,name VARCHAR(30));\nCREATE TEMPORARY TABLE logs(course_id INT,minutes INT);\nINSERT INTO courses VALUES (1,'Java'),(2,'Rust');\nINSERT INTO logs VALUES (1,25);\nSELECT c.name,l.minutes FROM courses c INNER JOIN logs l ON l.course_id=c.id ORDER BY c.id;"),'Java\t25',
[['INNER JOIN','只返回匹配行。'],['别名','明确字段来自哪张表。'],['关联键','表达真实关系。']],
['两表都有id就一定直接相等连接吗？','不一定','一定','列名短就可以','需要核对键的实际含义。'],
['新增Rust15分钟。','logs VALUES (1,25)','logs VALUES (1,25),(2,15)','Java\t25\nRust\t15'],['修复错误关联条件。','l.course_id=c.id','l.minutes=c.id'],
['书籍星图关联一次12页记录。',sql("CREATE TEMPORARY TABLE books(id INT,title VARCHAR(30));\nCREATE TEMPORARY TABLE reading_logs(book_id INT,pages INT);\nINSERT INTO books VALUES (7,'星图');\nINSERT INTO reading_logs VALUES (7,12);\nSELECT b.title,r.pages FROM books b JOIN reading_logs r ON r.book_id=b.id;"),'星图\t12']),

m(34,'自连接与上下级结构','用同一张表的两个角色表达关系。',[
'分类、员工或知识目录常有父子关系。自连接是把同一张表分别当孩子和父级使用，别名区分这两个角色。',
'本例Java目录的parent_id指向编程，输出Java与编程。这里使用独立练习库普通表，因为MySQL临时表不能在一个查询里重复打开。',
'顶级分类的parent_id为NULL，内连接不会返回它。若需要展示所有层级项与空父级，应该明确改用LEFT JOIN和空态提示。',
'单层自连接只处理一层关系，任意深度目录还需递归查询和循环保护。不能把本例当完整知识图谱算法。',
'先核对孩子和父级，再换孩子名称。脚本末尾只删除本课创建的专用练习表，不放到已有业务库运行。'
],sql("CREATE TABLE lab_tree(id INT PRIMARY KEY,title VARCHAR(30),parent_id INT);\nINSERT INTO lab_tree VALUES (1,'编程',NULL),(2,'Java',1);\nSELECT child.title,parent.title FROM lab_tree child JOIN lab_tree parent ON child.parent_id=parent.id ORDER BY child.id;\nDROP TABLE lab_tree;"),'Java\t编程',
[['自连接','同表的不同角色。'],['父键','指向上级标识。'],['普通练习表','需要隔离库运行。']],
['一次自连接就自动查询任意深度吗？','不会','会','表里有NULL就会','它只表达当前连接层次。'],
['孩子改为Python。',"(2,'Java',1)","(2,'Python',1)",'Python\t编程'],['修复把孩子连到自己。','child.parent_id=parent.id','child.id=parent.id'],
['阅读目录中科普的父级是图书。',sql("CREATE TABLE lab_book_tree(id INT PRIMARY KEY,title VARCHAR(30),parent_id INT);\nINSERT INTO lab_book_tree VALUES (1,'图书',NULL),(2,'科普',1);\nSELECT c.title,p.title FROM lab_book_tree c JOIN lab_book_tree p ON c.parent_id=p.id ORDER BY c.id;\nDROP TABLE lab_book_tree;"),'科普\t图书']),

m(35,'EXISTS与未开始课程','查询有没有相关记录，不把NULL混进反选。',[
'EXISTS判断子查询是否至少有一行，适合已经报名或尚未开始这类存在性问题。它不需要把所有相关明细拼成展示列表。',
'本例NOT EXISTS找没有日志的Rust，Java有记录而排除。子查询关联条件把日志明确限定到当前课程。',
'NOT IN列表含NULL可能让结果变成未知，与直觉反选不同。使用NOT EXISTS时仍要保留正确关联，不能只换关键字。',
'EXISTS不代表一定比所有JOIN都快，优化器会选择计划。先保证语义正确，再测实际数据与索引。',
'核对Rust后增加日志观察空结果，独立书籍练习找未读书。存在性与总时长是不同指标。'
],sql("CREATE TEMPORARY TABLE courses(id INT,title VARCHAR(30));\nCREATE TEMPORARY TABLE logs(course_id INT);\nINSERT INTO courses VALUES (1,'Java'),(2,'Rust');\nINSERT INTO logs VALUES (1),(NULL);\nSELECT c.title FROM courses c WHERE NOT EXISTS(SELECT 1 FROM logs l WHERE l.course_id=c.id) ORDER BY c.id;"),'Rust',
[['EXISTS','至少存在一行。'],['NOT EXISTS','不存在匹配行。'],['关联子查询','关联当前外层对象。']],
['NOT IN里含NULL可以忽略不管吗？','不能','能','小列表可以','三值逻辑会影响反选。'],
['改查已经开始的课程。','WHERE NOT EXISTS','WHERE EXISTS','Java'],['修复子查询没有关联当前课程。','l.course_id=c.id','1=1'],
['星图已读，找没有记录的远航。',sql("CREATE TEMPORARY TABLE books(id INT,title VARCHAR(30));\nCREATE TEMPORARY TABLE reading_logs(book_id INT);\nINSERT INTO books VALUES (1,'星图'),(2,'远航');\nINSERT INTO reading_logs VALUES (1);\nSELECT b.title FROM books b WHERE NOT EXISTS(SELECT 1 FROM reading_logs r WHERE r.book_id=b.id) ORDER BY b.id;"),'远航']),

m(36,'标量子查询与平均值比较','先计算一个整体值，再比较每条记录。',[
'标量子查询应返回一个值，可以用于与每行比较。若返回多行却放在单值位置，会报错，不能靠随便LIMIT掩盖问题。',
'本例计算平均分20，再选择高于平均的30分。使用隔离库普通练习表，避免重复引用MySQL临时表限制。',
'平均值可能包含小数，比较不应先随意取整。全部缺失或没有输入时平均可能为NULL，需要另定义业务行为。',
'子查询与外查询共享数据语义，真实并发还受事务隔离影响。当前固定数据只验证单次查询规则。',
'先手算平均，再把大于改成大于等于。独立阅读页数练习也用明确总体平均作门槛。'
],sql('CREATE TABLE lab_scores(id INT PRIMARY KEY,score INT);\nINSERT INTO lab_scores VALUES (1,10),(2,20),(3,30);\nSELECT id FROM lab_scores WHERE score>(SELECT AVG(score) FROM lab_scores) ORDER BY id;\nDROP TABLE lab_scores;'),'3',
[['标量子查询','返回单一值。'],['AVG','计算已知值平均。'],['比较','保留准确数值语义。']],
['标量位置可以无条件放多行子查询吗？','不可以','可以','加别名就可以','需要保证单值合同。'],
['包含恰好平均分。','WHERE score>','WHERE score>=','2\n3'],['修复错选低于平均分。','WHERE score>','WHERE score<'],
['阅读页数5、15、25，选高于平均的编号3。',sql('CREATE TABLE lab_pages(id INT PRIMARY KEY,pages INT);\nINSERT INTO lab_pages VALUES (1,5),(2,15),(3,25);\nSELECT id FROM lab_pages WHERE pages>(SELECT AVG(pages) FROM lab_pages) ORDER BY id;\nDROP TABLE lab_pages;'),'3'])
]],
['组合查询与窗口起步',[
m(37,'UNION ALL与集合合并','分清保留事件和合并重复值。',[
'UNION ALL将兼容列的结果接起来，保留重复行。UNION会去重，适合不同问题，不应把两个关键字随意交换。',
'本例两次Java和一次Rust合并后保留三条，外层按标题排序。重复学习事件是真实发生的次数，不一定该消掉。',
'各分支列数与类型需要兼容，第一分支通常影响结果列名。排序应放在最终需要的位置，不依赖分支偶然顺序。',
'重复很少也不意味着去重没有成本。先问用户要事件明细还是不同课程集合，再讨论性能。',
'先核对三条，再改为UNION看到两条。独立阅读把两天事件合并，保留每次阅读的事实。'
],sql("SELECT title FROM (SELECT 'Java' AS title UNION ALL SELECT 'Java' UNION ALL SELECT 'Rust') items ORDER BY title;"),'Java\nJava\nRust',
[['UNION ALL','合并并保留重复。'],['UNION','合并后去重。'],['兼容列','分支结构应对应。']],
['阅读事件合并一定要去重吗？','不一定','一定','文字相同就一定','事件与不同值集合含义不同。'],
['改为去重集合。','UNION ALL','UNION','Java\nRust'],['修复错误删掉重复事件。','UNION ALL','UNION'],
['两次星图阅读使用UNION ALL保留两条。',sql("SELECT title FROM (SELECT '星图' AS title UNION ALL SELECT '星图') items ORDER BY title;"),'星图\n星图']),

m(38,'CTE与分段查询','给中间结果命名，减少一大段嵌套。',[
'CTE使用WITH给一段查询结果取名，便于分步骤阅读。它不是永久新表，也不自动保证比子查询更快。',
'本例先按课程汇总，再从totals选择累计至少30的课程。分段后能先检查汇总，再检查外层门槛。',
'CTE只在当前语句有效，后面的另一条SELECT不能自动沿用。需要多次持久复用时再考虑视图或实际表。',
'优化器可能合并或物化中间结果，不能只凭WITH数量推断运行成本。查询计划仍需在实际数据下查看。',
'先核对Java35，再改门槛。独立阅读题也把汇总和筛选分开，保持每一段职责清楚。'
],table('logs','course VARCHAR(30),minutes INT',"('Java',20),('Java',15),('Rust',10)",'WITH totals AS (SELECT course,SUM(minutes) AS n FROM logs GROUP BY course) SELECT course,n FROM totals WHERE n>=30 ORDER BY course;'),'Java\t35',
[['WITH','声明当前语句的CTE。'],['中间结果','可命名分步阅读。'],['语句范围','不是永久表。']],
['CTE默认永久保存在数据库中吗？','不是','是','名称长就会','只在当前语句范围有效。'],
['门槛改为10。','WHERE n>=30','WHERE n>=10','Java\t35\nRust\t10'],['修复错选低于门槛。','WHERE n>=30','WHERE n<30'],
['阅读先汇总星图20页，再筛至少15。',table('reading_logs','book VARCHAR(30),pages INT',"('星图',8),('星图',12)",'WITH totals AS (SELECT book,SUM(pages) AS n FROM reading_logs GROUP BY book) SELECT book,n FROM totals WHERE n>=15 ORDER BY book;'),'星图\t20']),

m(39,'递归CTE与终止条件','每次向前推进，并明确何时停止。',[
'递归CTE由起点与递归分支组成，适合层级或有限序列。最重要的不是能重复，而是每次推进且有清楚终止条件。',
'本例从1开始，每次加1，只在当前值小于3时继续，最终1、2、3。先手动模拟三轮，再运行查询。',
'如果条件始终成立，数据库递归上限会中止错误，但上限不能代替正确算法。真实目录还要处理循环引用与深度。',
'起始表达式影响列类型，长路径字符串需要预留足够宽度。不要等报截断后随意放宽所有结构。',
'先把终点改为4，再独立生成三次复习编号。它是有限规划工具，不是凭空生成所有学习路径。'
],sql('WITH RECURSIVE steps(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM steps WHERE n<3) SELECT n FROM steps ORDER BY n;'),'1\n2\n3',
[['递归起点','第一批行。'],['递归分支','按规则产生下一批。'],['终止条件','确保有限推进。']],
['递归上限能代替正确终止条件吗？','不能','能','数据少就能','上限是保护，不是需求逻辑。'],
['终点改为4。','n<3','n<4','1\n2\n3\n4'],['修复没有向下一步推进。','SELECT n+1','SELECT n'],
['复习编号从2到4。',sql('WITH RECURSIVE reviews(n) AS (SELECT 2 UNION ALL SELECT n+1 FROM reviews WHERE n<4) SELECT n FROM reviews ORDER BY n;'),'2\n3\n4']),

m(10,'窗口函数与课程排名','保留明细，同时计算所在位置。',[
'分组聚合会折叠行，窗口函数可以保留每条课程明细再附加编号。先判断要的是每组一行，还是每条记录仍存在。',
'本例分钟降序，ROW_NUMBER为Rust与Java分配1和2，id用于打破同分并列。最终输出仍显式按position_no排序。',
'OVER中的顺序决定窗口计算，外层ORDER BY决定返回展示。二者作用位置不同，不该省略最终需要的顺序。',
'ROW_NUMBER不保留并列名次，RANK和DENSE_RANK另有规则。榜单需求不同，不能只因名字像排名就任选一个。',
'先预测编号，再改为升序。独立阅读题对每条书籍记录编号，不把明细误折叠掉。'
],table('ranks','id INT,course VARCHAR(30),minutes INT',"(1,'Java',20),(2,'Rust',30)",'SELECT course,ROW_NUMBER() OVER(ORDER BY minutes DESC,id ASC) AS position_no FROM ranks ORDER BY position_no;'),'Rust\t1\nJava\t2',
[['ROW_NUMBER','唯一行位置。'],['OVER','窗口计算规则。'],['外层排序','最终展示顺序。']],
['窗口中的排序自动承诺最终结果顺序吗？','不自动承诺','自动承诺','小表才承诺','需要显式最终ORDER BY。'],
['分钟改为升序编号。','minutes DESC','minutes ASC','Java\t1\nRust\t2'],['修复把编号序列改成反序展示。','ORDER BY position_no;','ORDER BY position_no DESC;'],
['书籍按页数降序编号。',table('books','id INT,title VARCHAR(30),pages INT',"(1,'星图',10),(2,'远航',30)",'SELECT title,ROW_NUMBER() OVER(ORDER BY pages DESC,id) AS n FROM books ORDER BY n;'),'远航\t1\n星图\t2']),

m(40,'RANK与DENSE_RANK','明确并列之后是否跳号。',[
'并列分数可以共享名次。RANK按前面实际行数跳号，DENSE_RANK按不同分数组连续编号，回答的排行合同不同。',
'本例两人90分、一人80分，RANK是1、1、3，DENSE_RANK是1、1、2。外层按id让对照表稳定。',
'窗口ORDER BY若再加入唯一id，两条90分就不再是完全相同的排序键，可能破坏期望并列。并列键与最终展示键分开。',
'名次不是能力认证，评分来源和测验范围仍需说明。一个短选择题榜不能证明学生在所有编程任务上同样熟练。',
'先手算两种名次，再改变80分观察并列变化。独立阅读记录也解释选择哪种排名规则。'
],table('scores','id INT,score INT','(1,90),(2,90),(3,80)','SELECT id,RANK() OVER(ORDER BY score DESC),DENSE_RANK() OVER(ORDER BY score DESC) FROM scores ORDER BY id;'),'1\t1\t1\n2\t1\t1\n3\t3\t2',
[['RANK','并列后按行数跳号。'],['DENSE_RANK','按分数组连续编号。'],['并列键','不要误加入唯一id。']],
['90、90、80的DENSE_RANK最后是几？','2','3','1','不同分数组依次编号。'],
['第三人也改为90。','(3,80)','(3,90)','1\t1\t1\n2\t1\t1\n3\t1\t1'],['修复RANK误加入id破坏并列。','RANK() OVER(ORDER BY score DESC)','RANK() OVER(ORDER BY score DESC,id)'],
['阅读页数20、20、10，用DENSE_RANK得到1、1、2。',table('reading_logs','id INT,pages INT','(1,20),(2,20),(3,10)','SELECT id,DENSE_RANK() OVER(ORDER BY pages DESC) FROM reading_logs ORDER BY id;'),'1\t1\n2\t1\n3\t2'])
]],
['窗口深入与稳定分页',[
m(41,'累计窗口与明细保留','在保留每次学习的同时计算累计量。',[
'累计窗口不会像GROUP BY一样合并记录，而是在每行旁边显示截至该行的总量。学习曲线既需要明细，也需要累计进展。',
'本例按id依次累计10、20、5分钟，得到10、30、35。ROWS从起点到当前行明确了每一步包含哪些记录。',
'时间相同的事件需要稳定并列键，否则截至当前的概念可能不清楚。本课用唯一id确定顺序。',
'不同用户的累计通常需要PARTITION BY owner，不能把全站进度加到每个人头上。窗口范围应与报告口径一致。',
'先手算三步，再改第二条时长。独立阅读累计页数仍保留三次事件，不能只输出最后总数。'
],table('logs','id INT,minutes INT','(1,10),(2,20),(3,5)','SELECT id,SUM(minutes) OVER(ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM logs ORDER BY id;'),'1\t10\n2\t30\n3\t35',
[['窗口SUM','保留行并累计。'],['ROWS','按物理行定义范围。'],['并列键','确定每步顺序。']],
['累计窗口一定会把三行合成一行吗？','不会','会','只有SUM会','窗口函数给每一条输入记录附上计算值。三行销售记录做累计和，通常仍有三行，只是各行的累计数不同；要把同一组压成一行，应另看 GROUP BY 等操作。'],
['第二次改为30。','(2,20)','(2,30)','1\t10\n2\t40\n3\t45'],['修复误算成当前行单次值。','UNBOUNDED PRECEDING','CURRENT ROW'],
['阅读5、10、5页逐次累计。',table('reading_logs','id INT,pages INT','(1,5),(2,10),(3,5)','SELECT id,SUM(pages) OVER(ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM reading_logs ORDER BY id;'),'1\t5\n2\t15\n3\t20']),

m(42,'LAG与前次变化','对照上一条观察变化，而不重新自连接。',[
'LAG取得窗口排序中前面的某行，适合比较本次与上次。它指前一个结果行，不一定是日历上的前一天。',
'本例分钟20、30、25，首行用零作对照，差值20、10、负5。这个默认值是明确课堂约定，真实报告也可保留首行未知。',
'跨用户时应先PARTITION BY身份，不能把另一个人的最后一次当作自己的前次。顺序仍需稳定。',
'变化下降不等于学习退步，时长只是行为记录。解释指标时还要结合任务难度与实际练习证据。',
'先核对三次差值，再改中间一次。独立阅读同样描述变化，不把它包装成完整能力诊断。'
],table('logs','id INT,minutes INT','(1,20),(2,30),(3,25)','SELECT id,minutes-COALESCE(LAG(minutes) OVER(ORDER BY id),0) FROM logs ORDER BY id;'),'1\t20\n2\t10\n3\t-5',
[['LAG','前一个窗口行。'],['变化量','本次减前次。'],['默认值','首行需明确约定。']],
['LAG前一行一定是前一天吗？','不是','是','id为整数就是','需要看数据与排序定义。'],
['第二次改40。','(2,30)','(2,40)','1\t20\n2\t20\n3\t-15'],['修复取成后一次。','LAG(minutes)','LEAD(minutes)'],
['阅读页数10、15，用前次差值得10与5。',table('reading_logs','id INT,pages INT','(1,10),(2,15)','SELECT id,pages-COALESCE(LAG(pages) OVER(ORDER BY id),0) FROM reading_logs ORDER BY id;'),'1\t10\n2\t5']),

m(43,'窗口分区与滑动范围','将各自累计和最近几次统计分开。',[
'PARTITION BY为不同对象分别开一个计算窗口，frame决定每行用分区里的哪部分数据。二者不是普通分组折叠。',
'本例最近两次求和，10、20、5分别得到10、30、25。ROWS一条之前到当前，明确只保留最近两个事件。',
'最近两次不等于最近两天，事件可能一天发生很多次。若需求是时间区间，必须按时间语义重新设计。',
'排序键有重复时ROWS与RANGE行为可能不同，不能依赖默认frame碰巧合适。本课显式写范围。',
'先手算每行窗口，再改为最近三次。独立阅读也把最近事件与全程累计分清楚。'
],table('logs','id INT,minutes INT','(1,10),(2,20),(3,5)','SELECT id,SUM(minutes) OVER(ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) FROM logs ORDER BY id;'),'1\t10\n2\t30\n3\t25',
[['frame','每行窗口计算范围。'],['PRECEDING','向前取若干行。'],['事件与天数','不能混为一种单位。']],
['最近两行一定等于最近两天吗？','不是','是','数字少就是','行代表事件而非固定日历跨度。'],
['改为最近三次。','1 PRECEDING','2 PRECEDING','1\t10\n2\t30\n3\t35'],['修复误算所有过去记录。','1 PRECEDING','UNBOUNDED PRECEDING'],
['阅读4、6、8页最近两次得到4、10、14。',table('reading_logs','id INT,pages INT','(1,4),(2,6),(3,8)','SELECT id,SUM(pages) OVER(ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) FROM reading_logs ORDER BY id;'),'1\t4\n2\t10\n3\t14']),

m(44,'每组前N与外层筛选','先计算组内编号，再筛选需要的行。',[
'每个学生最常学的课程不能只用一个全局LIMIT。需要先按用户分区排名，再从每个分区取前N。',
'本例owner1取30分钟、owner2取20分钟。CTE先算ROW_NUMBER，外层再筛rn等于1，每人都有自己的第一条。',
'窗口结果通常不能直接写到同层WHERE中筛选，计算阶段不同。分层让表达式位置和执行含义清楚。',
'如果需要并列全部保留，应选择对应排名规则，ROW_NUMBER只返回确定数量。需求先于函数选择。',
'先核对两人各一条，再取前两条。独立阅读题每名用户选页数最多的一本，不选全站唯一冠军。'
],table('scores','id INT,owner INT,minutes INT','(1,1,10),(2,1,30),(3,2,20)', 'WITH ranked AS (SELECT id,owner,minutes,ROW_NUMBER() OVER(PARTITION BY owner ORDER BY minutes DESC,id) AS rn FROM scores) SELECT owner,minutes FROM ranked WHERE rn<=1 ORDER BY owner,rn;'),'1\t30\n2\t20',
[['PARTITION BY','各对象独立计算。'],['外层筛选','窗口编号后再过滤。'],['组内前N','不是全局LIMIT。']],
['全局LIMIT1能保证每人一条吗？','不能','能','两人时能','需要组内排名。'],
['每人最多两条。','rn<=1','rn<=2','1\t30\n1\t10\n2\t20'],['修复没有按用户分区。','PARTITION BY owner ORDER BY','ORDER BY'],
['两名读者各选页数最高记录。',table('reading_logs','id INT,owner INT,pages INT','(1,7,5),(2,7,15),(3,8,10)','WITH ranked AS (SELECT owner,pages,ROW_NUMBER() OVER(PARTITION BY owner ORDER BY pages DESC,id) AS n FROM reading_logs) SELECT owner,pages FROM ranked WHERE n=1 ORDER BY owner;'),'7\t15\n8\t10']),

m(45,'游标分页与并列键','记住上页最后一条的完整排序位置。',[
'大量OFFSET翻页会跳过越来越多行，插入新数据也可能让页边界移动。游标分页使用上页末尾的排序键继续查询。',
'本例按分钟与id都倒序，上页结束位置30分钟id3，下一页取小于这个二元组的记录，保留同分id2和20分钟id4。',
'排序方向与比较方向必须对应，只比较分钟会漏掉同分记录。真实接口还要验证游标格式和访问范围。',
'游标不等于加密权限，用户即使知道位置也只能查询自己允许的数据。跨多次请求的一致视图另需业务约定。',
'先核对2与4，再从40分钟位置继续。独立阅读按页数和id组合翻页，解释为什么不能只存页数。'
],table('scores','id INT,minutes INT','(1,40),(3,30),(2,30),(4,20)','SELECT id,minutes FROM scores WHERE (minutes,id)<(30,3) ORDER BY minutes DESC,id DESC LIMIT 2;'),'2\t30\n4\t20',
[['游标','上页末尾完整位置。'],['二元比较','保留同分边界。'],['访问范围','仍需可信身份限制。']],
['排序有同分时只存分钟一定够吗？','不够','够','id短就够','应包含稳定并列键。'],
['从40分钟id1后继续。','<(30,3)','<(40,1)','3\t30\n2\t30'],['修复漏掉同分后续记录。','(minutes,id)<(30,3)','minutes<30'],
['阅读按页数和id倒序，从20页id3后取id2。',table('reading_logs','id INT,pages INT','(3,20),(2,20),(1,10)','SELECT id FROM reading_logs WHERE (pages,id)<(20,3) ORDER BY pages DESC,id DESC LIMIT 1;'),'2'])
]],
['可靠写入与记录身份',[
m(46,'INSERT列清单与默认值','插入时明确哪些值属于哪些列。',[
'INSERT最好写列名，不依赖表中所有列的固定顺序。以后增加字段时，明确列清单能减少悄悄写错位置的风险。',
'本例只写title，分钟采用默认25，done采用默认0。默认值处理省略，不代表非法文字或NULL都自动变成正常值。',
'必需字段没有默认值时应明确提供，失败不能靠关闭严格模式解决。业务默认也要考虑真实学生需求。',
'多行插入比每条单独往返更省通信，但仍需约束和事务。不能为了批量更快接受来源不明的数据。',
'先核对默认结果，再显式提供零分钟。独立阅读练习也保留明确列清单，不写位置猜谜。'
],sql("CREATE TEMPORARY TABLE tasks(title VARCHAR(40) NOT NULL,minutes INT NOT NULL DEFAULT 25,done BOOLEAN NOT NULL DEFAULT 0);\nINSERT INTO tasks(title) VALUES ('Java');\nSELECT title,minutes,done FROM tasks;"),'Java\t25\t0',
[['列清单','明确输入对应列。'],['DEFAULT','省略时采用值。'],['严格模式','不掩盖无效输入。']],
['默认值会把所有非法输入自动修好吗？','不会','会','字段短就会','省略与非法是两回事。'],
['默认分钟改为30。','DEFAULT 25','DEFAULT 30','Java\t30\t0'],['修复把未完成默认设成完成。','DEFAULT 0','DEFAULT 1'],
['阅读任务默认10页，插入星图。',sql("CREATE TEMPORARY TABLE reading_logs(title VARCHAR(40) NOT NULL,pages INT NOT NULL DEFAULT 10);\nINSERT INTO reading_logs(title) VALUES ('星图');\nSELECT title,pages FROM reading_logs;"),'星图\t10']),

m(47,'UPDATE与本人条件','更新前明确命中哪些行。',[
'UPDATE会修改所有满足WHERE的行，漏掉条件可能改掉整张表。练习先用SELECT核对范围，再写同样的身份条件。',
'本例只有owner1的任务1更新为完成，owner2仍未完成。可信用户范围与目标id同时约束，不能只相信用户提交的id。',
'受影响行数不是总表行数，也可能受客户端选项影响。核对最终状态，比只看到没有报错更可靠。',
'课堂临时表与真实业务表隔离，故障代码展示漏条件的后果。不要把纠错示例粘贴到常用数据库试验。',
'先核对两行状态，再换更新目标。独立阅读完成操作也保留所有权条件，避免跨用户修改。'
],table('tasks','id INT,owner INT,done BOOLEAN','(1,1,0),(2,2,0)','UPDATE tasks SET done=1 WHERE id=1 AND owner=1;\nSELECT id,done FROM tasks ORDER BY id;'),'1\t1\n2\t0',
[['UPDATE','修改符合条件行。'],['WHERE范围','同时包含身份与目标。'],['状态回读','核对实际结果。']],
['私人更新只靠可猜id就足够吗？','不够','足够','整数id足够','仍需可信所有权条件。'],
['改为更新owner2任务2。','id=1 AND owner=1','id=2 AND owner=2','1\t0\n2\t1'],['修复漏掉全部WHERE。',' WHERE id=1 AND owner=1',''],
['阅读用户7只完成自己的编号1。',table('reading_logs','id INT,owner INT,done BOOLEAN','(1,7,0),(2,8,0)','UPDATE reading_logs SET done=1 WHERE id=1 AND owner=7;\nSELECT id,done FROM reading_logs ORDER BY id;'),'1\t1\n2\t0']),

m(48,'DELETE、预览与事务','删除之前确认范围，保留可解释恢复策略。',[
'DELETE删除符合条件的行，TRUNCATE和DROP有不同结构与提交行为，不能为了清理一条记录随意替换。',
'本例在课堂临时表删除本人已完成任务，另一条未完成与他人记录都保留。条件组合必须完整。',
'正式操作先SELECT预览命中范围，必要时用事务与备份保护。事务不能恢复已经提交很久且没有备份的数据。',
'软删除可以保留历史，但也增加查询过滤和唯一约束复杂度。按业务需求选择，不为每个小练习预先堆完整审计系统。',
'核对剩余编号2、3，再只删除他人练习记录。所有故障演示只在独立临时数据上运行。'
],table('tasks','id INT,owner INT,done BOOLEAN','(1,1,1),(2,1,0),(3,2,1)','DELETE FROM tasks WHERE owner=1 AND done=1;\nSELECT id FROM tasks ORDER BY id;'),'2\n3',
[['DELETE','删除命中行。'],['预览','先查询要操作的范围。'],['恢复','需要事务与备份合同。']],
['DELETE与DROP可以不看含义随意替换吗？','不可以','可以','表小就可以','行删除与结构删除不同。'],
['练习改为删除owner2已完成项。','owner=1 AND done=1','owner=2 AND done=1','1\n2'],['修复遗漏完成条件。','owner=1 AND done=1','owner=1'],
['阅读只删除已完成记录，保留编号2。',table('reading_logs','id INT,done BOOLEAN','(1,1),(2,0)','DELETE FROM reading_logs WHERE done=1;\nSELECT id FROM reading_logs ORDER BY id;'),'2']),

m(7,'唯一键与冲突更新','明确重复到达是覆盖还是累计。',[
'同一记录重复到达时，要先定义身份和处理策略。唯一键可以防止重复身份，但不能自动决定数值应该覆盖、累计还是拒绝。',
'本例Java按名称唯一，第二次候选30分钟覆盖原20分钟，最终只有一行。使用候选行别名，不依赖过时的VALUES取候选值写法。',
'重复请求若每次都累加，会把重试误当新事件。幂等需要请求身份与业务规则共同设计，不能只见唯一键就宣布完成。',
'覆盖也可能丢掉并发修改，真实系统需明确版本和更新条件。本课固定两次写入只验证覆盖语义。',
'先核对一行30，再改候选值，最后独立阅读收藏覆盖页数。解释为什么最终不是50。'
],table('unique_course','name VARCHAR(40) PRIMARY KEY,minutes INT',"('Java',20)","INSERT INTO unique_course VALUES ('Java',30) AS incoming ON DUPLICATE KEY UPDATE minutes=incoming.minutes;\nSELECT name,minutes FROM unique_course;"),'Java\t30',
[['唯一键','稳定重复身份。'],['冲突更新','按合同处理候选值。'],['覆盖与累加','不同业务语义。']],
['冲突更新永远都应该累加吗？','不是','是','课程名长就应','必须定义业务合同。'],
['候选改为40。',"('Java',30)","('Java',40)",'Java\t40'],['修复冲突时写死为零。','minutes=incoming.minutes','minutes=0'],
['星图页数10覆盖为15，保持一行。',table('books','title VARCHAR(40) PRIMARY KEY,pages INT',"('星图',10)","INSERT INTO books VALUES ('星图',15) AS incoming ON DUPLICATE KEY UPDATE pages=incoming.pages;\nSELECT title,pages FROM books;"),'星图\t15']),

m(49,'AUTO_INCREMENT与本次标识','取得实际插入的id，不猜最大编号加一。',[
'自动增长标识让数据库为新增行生成身份。并发时先查MAX再加一可能冲突，不能当作可靠生成方案。',
'本例插入两门课，LAST_INSERT_ID返回当前连接最后一次插入生成的2，再按这个值查询Rust。',
'标识可能出现间隙，回滚和冲突都可能影响序列。它不是严格连续的账单号，也不是课程数量。',
'本次标识属于连接上下文，连接池使用时应在同一次操作范围取得。不要到别的连接再猜刚写的是哪一条。',
'先核对id2与Rust，再增加第三条。独立阅读写入后直接使用返回标识，不扫描最大值。'
],sql("CREATE TEMPORARY TABLE courses(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(40));\nINSERT INTO courses(title) VALUES ('Java');\nINSERT INTO courses(title) VALUES ('Rust');\nSELECT LAST_INSERT_ID();\nSELECT title FROM courses WHERE id=LAST_INSERT_ID();"),'2\nRust',
[['AUTO_INCREMENT','数据库生成标识。'],['LAST_INSERT_ID','当前连接本次生成值。'],['间隙','不代表数据必然丢失。']],
['自动id必须严格连续吗？','不必须','必须','主键就是业务计数','身份与连续编号不同。'],
['最后标题改Python。',"VALUES ('Rust')","VALUES ('Python')",'2\nPython'],['修复查成第一条而非本次id。','WHERE id=LAST_INSERT_ID()','WHERE id=1'],
['阅读插入星图后获取id1。',sql("CREATE TEMPORARY TABLE books(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(40));\nINSERT INTO books(title) VALUES ('星图');\nSELECT LAST_INSERT_ID(),title FROM books WHERE id=LAST_INSERT_ID();"),'1\t星图'])
]],
['事务、隔离与并发边界',[
m(6,'事务与ROLLBACK','失败时撤销同一事务内的修改。',[
'需要共同成功的多条写入应放在事务里。提交之前可以回滚，避免任务完成了但对应记录没有保存的半完成状态。',
'本例InnoDB临时表先有25分钟，事务内更新40后ROLLBACK，最后仍是25。建表放在业务事务之前，避免混淆DDL语义。',
'不是所有数据库操作和外部网络调用都能一起回滚。发出去的消息、文件或第三方操作需要另设计可靠流程。',
'只用一个连接验证回滚，不等于验证所有多用户并发。后续配套测试另开两个连接检查隔离与锁。',
'先观察更新后与回滚后，再改原始分钟。独立阅读任务也能解释为什么最后没有保留修改。'
],table('balance','id INT PRIMARY KEY,minutes INT','(1,25)','START TRANSACTION;\nUPDATE balance SET minutes=40 WHERE id=1;\nROLLBACK;\nSELECT minutes FROM balance WHERE id=1;'),'25',
[['START TRANSACTION','明确业务事务。'],['ROLLBACK','撤销未提交修改。'],['InnoDB','本课事务引擎。']],
['回滚能撤销所有已发出的外部消息吗？','不能','能','语句放一起就能','数据库事务有覆盖范围。'],
['原始分钟改30。','(1,25)','(1,30)','30'],['修复把回滚误写提交。','ROLLBACK;','COMMIT;'],
['阅读原始10页，改20后回滚仍10。',table('reading_logs','id INT PRIMARY KEY,pages INT','(1,10)','START TRANSACTION;\nUPDATE reading_logs SET pages=20 WHERE id=1;\nROLLBACK;\nSELECT pages FROM reading_logs WHERE id=1;'),'10']),

m(50,'SAVEPOINT与部分撤销','只撤销指定检查点之后的步骤。',[
'一个事务可以设置保存点，发生可处理问题时回到该位置。它不等于提前提交，整个事务仍可以继续或最终全部回滚。',
'本例先把25改30，设置keep_first，再改40，回到保存点后提交，最终30。先画出三步时间线再执行。',
'部分失败是否允许保留前面操作取决于业务，不能把所有异常都吞掉继续提交。关键一致性仍需整体合同。',
'保存点只在当前事务与连接有效，不是长期备份。提交结束后不能靠旧名字恢复过去的数据。',
'核对30，再改第一步为35。独立阅读例子保留第一次合法修改，撤销后续尝试。'
],table('balance','id INT PRIMARY KEY,minutes INT','(1,25)','START TRANSACTION;\nUPDATE balance SET minutes=30 WHERE id=1;\nSAVEPOINT keep_first;\nUPDATE balance SET minutes=40 WHERE id=1;\nROLLBACK TO SAVEPOINT keep_first;\nCOMMIT;\nSELECT minutes FROM balance WHERE id=1;'),'30',
[['SAVEPOINT','事务内检查点。'],['ROLLBACK TO','撤销检查点之后。'],['COMMIT','最终确认剩余修改。']],
['保存点就是长期备份吗？','不是','是','名字固定就是','只在当前事务有效。'],
['第一次修改为35。','SET minutes=30','SET minutes=35','35'],['修复漏掉部分回滚。','ROLLBACK TO SAVEPOINT keep_first;',''],
['阅读先改12页，再改20，回保存点后保留12。',table('reading_logs','id INT PRIMARY KEY,pages INT','(1,10)','START TRANSACTION;\nUPDATE reading_logs SET pages=12 WHERE id=1;\nSAVEPOINT first_ok;\nUPDATE reading_logs SET pages=20 WHERE id=1;\nROLLBACK TO SAVEPOINT first_ok;\nCOMMIT;\nSELECT pages FROM reading_logs;'),'12']),

m(51,'autocommit与连接状态','连接设置会影响后续事务行为。',[
'autocommit决定普通语句是否自动提交。连接池复用时，上一段代码留下的状态可能影响下一段，所以结束时应恢复约定配置。',
'本例关闭自动提交，修改为40后回滚，再恢复自动提交，最终仍25且设置为1。临时表准备放在状态切换之前。',
'显式START TRANSACTION也能建立业务边界，不必为一个操作随意改全局设置。SET SESSION仅作用当前会话。',
'异常时要确保回滚与连接归还，不能让未提交事务长期占锁。网页是否显示成功不是提交完成的证据。',
'先核对数据和状态两列，再将回滚改提交观察差异。独立阅读操作结束后也恢复连接状态。'
],table('balance','id INT PRIMARY KEY,minutes INT','(1,25)','SET SESSION autocommit=0;\nUPDATE balance SET minutes=40 WHERE id=1;\nROLLBACK;\nSET SESSION autocommit=1;\nSELECT minutes,@@autocommit FROM balance;'),'25\t1',
[['autocommit','自动提交设置。'],['SESSION','当前连接范围。'],['连接归还','不能遗留未完成事务。']],
['SET SESSION会永久修改所有连接吗？','不会','会','端口相同就会','会话设置有作用范围。'],
['改为提交后恢复设置。','ROLLBACK;','COMMIT;','40\t1'],['修复遗漏回滚造成恢复时提交。','ROLLBACK;',''],
['阅读改20页后回滚为10，恢复自动提交。',table('reading_logs','pages INT','(10)','SET SESSION autocommit=0;\nUPDATE reading_logs SET pages=20;\nROLLBACK;\nSET SESSION autocommit=1;\nSELECT pages,@@autocommit FROM reading_logs;'),'10\t1']),

m(52,'隔离级别与可见性','知道设置名称，还要用两连接验证行为。',[
'事务隔离约定并发事务之间怎样观察数据。READ COMMITTED和REPEATABLE READ不是界面标签，实际读取快照行为不同。',
'本例设置当前连接READ COMMITTED并读取变量，返回READ-COMMITTED。单连接只验证配置，配套双连接测试再核对可见性。',
'不能在事务已开始后随意改变本次事务的隔离规则。选择级别需要结合一致性、锁与业务，并理解InnoDB实际实现。',
'普通快照读、锁定读与写入行为不同，不能把一句不会脏读推广成所有并发都无问题。重试与约束仍重要。',
'先核对变量，再切换 REPEATABLE READ。独立练习验证下一次事务的默认设置是否仍然是 READ COMMITTED。'
],sql('SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;\nSELECT @@transaction_isolation;'),'READ-COMMITTED',
[['隔离级别','并发可见性合同。'],['快照','事务读取的数据视图。'],['双连接证据','实际验证并发行为。']],
['只读变量名能证明所有并发行为吗？','不能','能','名称够长就能','设置与实际行为证据不同。'],
['改为可重复读。','READ COMMITTED','REPEATABLE READ','REPEATABLE-READ'],['修复设置成错误级别。','READ COMMITTED','SERIALIZABLE'],
['把当前会话的默认级别设为 READ COMMITTED。只给下一次事务选择 REPEATABLE READ，提交后用变量核对默认级别仍为 READ COMMITTED。',sql('SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;\nSET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nSTART TRANSACTION;\nCOMMIT;\nSELECT @@transaction_isolation;'),'READ-COMMITTED']),

m(53,'FOR UPDATE与锁定读','先锁定再按规则修改，保持事务尽量短。',[
'需要根据当前值决定写入时，可以在事务里使用锁定读。FOR UPDATE取得相关锁，其他写入可能等待，直到事务结束。',
'本例普通隔离练习表先锁定25分钟，再减5提交，结果20。选择普通表便于配套另一连接实际验证锁等待。',
'事务里不要等待用户聊天或调用缓慢外部服务，否则锁长期占用。索引与条件范围也会影响实际锁的范围。',
'死锁是并发中可能出现的情况，数据库可能回滚其中一个事务。应用需要有界重试，而不是无限循环或吞掉错误。',
'先核对25到20，再调整减少量。单次输出不证明并发锁有效，配套测试会另起两连接观察NOWAIT拒绝与释放。'
],sql('CREATE TABLE lab_lock(id INT PRIMARY KEY,minutes INT);\nINSERT INTO lab_lock VALUES (1,25);\nSTART TRANSACTION;\nSELECT minutes FROM lab_lock WHERE id=1 FOR UPDATE;\nUPDATE lab_lock SET minutes=minutes-5 WHERE id=1;\nCOMMIT;\nSELECT minutes FROM lab_lock WHERE id=1;\nDROP TABLE lab_lock;'),'25\n20',
[['FOR UPDATE','事务内锁定读。'],['短事务','减少持锁等待。'],['死锁','需要明确失败与重试。']],
['持锁时让用户慢慢聊天合适吗？','不合适','合适','锁了一行就合适','事务应尽量短。'],
['减少量改10。','minutes-5','minutes-10','25\n15'],['修复把减少写成增加。','minutes-5','minutes+5'],
['阅读10页锁定后增加2页，提交12。',sql('CREATE TABLE lab_read_lock(id INT PRIMARY KEY,pages INT);\nINSERT INTO lab_read_lock VALUES (1,10);\nSTART TRANSACTION;\nSELECT pages FROM lab_read_lock WHERE id=1 FOR UPDATE;\nUPDATE lab_read_lock SET pages=pages+2 WHERE id=1;\nCOMMIT;\nSELECT pages FROM lab_read_lock;\nDROP TABLE lab_read_lock;'),'10\n12'])
]],
['索引、计划与优化判断',[
m(8,'索引与EXPLAIN','依据实际计划解释访问路径。',[
'索引帮助定位记录，但需要空间并增加写入成本。不是越多越好，也不是小表没走某个索引就说明数据库坏了。',
'本例按主键查询，EXPLAIN JSON保存到变量，再读取计划里的key，核对PRIMARY。计划内容来自真实优化器，而非手写答案。',
'EXPLAIN描述计划，不是所有形式都会实际执行查询。成本估算也不是毫秒数，不能直接拿来宣布提速百分比。',
'本课使用MySQL8.4支持的FORMAT JSON INTO语法，旧版本不一定兼容。遇到版本差异先查环境，不修改结果装通过。',
'先看完整变量，再核对主键路径。独立书籍查询同样解释计划与真实结果分别证明什么。'
],table('indexed','id INT PRIMARY KEY,title VARCHAR(40)',"(1,'Java'),(2,'Rust')","EXPLAIN FORMAT=JSON INTO @plan SELECT title FROM indexed WHERE id=1;\nSELECT JSON_UNQUOTE(JSON_EXTRACT(@plan,'$.query_block.table.key'));"),'PRIMARY',
[['索引','辅助定位的数据结构。'],['EXPLAIN','读取优化器计划。'],['JSON INTO','保存实际计划供核对。']],
['计划估算成本就是实际毫秒数吗？','不是','是','查询短就是','估算与运行测量不同。'],
['改查id2的计划。','WHERE id=1','WHERE id=2','PRIMARY'],['修复不存在字段。','WHERE id=1','WHERE ids=1'],
['阅读书籍按主键7定位，核对PRIMARY。',table('books','id INT PRIMARY KEY,title VARCHAR(40)',"(7,'星图'),(8,'远航')","EXPLAIN FORMAT=JSON INTO @plan SELECT title FROM books WHERE id=7;\nSELECT JSON_UNQUOTE(JSON_EXTRACT(@plan,'$.query_block.table.key'));"),'PRIMARY']),

m(54,'组合索引与左侧前缀','索引列的先后次序对应具体查询。',[
'组合索引按多列组织键值，先按owner再按minutes适合本人时长范围。只有第二列条件时，访问方式可能不同。',
'本例建立owner和minutes组合索引，课堂用FORCE INDEX固定观察对象，再从实际JSON计划读出索引名。',
'强制索引只是为了本课观察，生产默认不应为看到指定名称而随便强制。应比较真实规模、选择性和整体查询成本。',
'等值、范围与排序的组合会影响可利用部分，不能只记最左前缀四个字就认为所有后续列都无效或都有效。',
'先看索引列顺序与计划，再换owner条件。独立阅读索引也按可信用户与页数的查询需求安排。'
],table('logs','id INT PRIMARY KEY,owner INT,minutes INT,INDEX idx_owner_minutes(owner,minutes)','(1,1,10),(2,1,30),(3,2,20)',"EXPLAIN FORMAT=JSON INTO @plan SELECT minutes FROM logs FORCE INDEX(idx_owner_minutes) WHERE owner=1 AND minutes>=20;\nSELECT JSON_UNQUOTE(JSON_EXTRACT(@plan,'$.query_block.table.key'));"),'idx_owner_minutes',
[['组合索引','多列依次组织键值。'],['左侧前缀','查询与列次序的关系。'],['FORCE INDEX','课堂观察，非通用优化。']],
['为了让计划好看就强制索引合适吗？','不合适','合适','索引名字短就合适','需要真实成本与场景依据。'],
['改看owner2。','owner=1 AND','owner=2 AND','idx_owner_minutes'],['修复强制了不存在的索引。','FORCE INDEX(idx_owner_minutes)','FORCE INDEX(idx_missing)'],
['阅读owner与pages组合索引查询。',table('reading_logs','id INT PRIMARY KEY,owner INT,pages INT,INDEX idx_owner_pages(owner,pages)','(1,7,10),(2,8,20)',"EXPLAIN FORMAT=JSON INTO @plan SELECT pages FROM reading_logs FORCE INDEX(idx_owner_pages) WHERE owner=7 AND pages>=5;\nSELECT JSON_UNQUOTE(JSON_EXTRACT(@plan,'$.query_block.table.key'));"),'idx_owner_pages']),

m(55,'覆盖索引与需要的列','查询需要的字段决定是否还需访问其他数据。',[
'覆盖索引可以直接提供查询所需列，减少额外读取。它取决于索引结构与SELECT字段，不是给索引起名cover就会发生。',
'本例owner与minutes索引覆盖这两个字段，读取JSON计划using_index为true。额外的备注不在该索引内。',
'InnoDB二级索引包含主键信息，但不要因此把所有大文本也塞进去。更宽索引会增加空间和更新成本。',
'覆盖并不保证查询一定快，仍要看扫描多少行。合理字段投影与查询范围往往比堆更多索引更直接。',
'先核对计划，再把SELECT加入备注观察变化。独立阅读查询只选需要的页数与身份。'
],table('logs','id INT PRIMARY KEY,owner INT,minutes INT,note VARCHAR(80),INDEX idx_owner_minutes(owner,minutes)',"(1,1,25,'练习'),(2,2,30,'阅读')","EXPLAIN FORMAT=JSON INTO @plan SELECT owner,minutes FROM logs FORCE INDEX(idx_owner_minutes) WHERE owner=1;\nSELECT JSON_UNQUOTE(JSON_EXTRACT(@plan,'$.query_block.table.using_index'));"),'true',
[['覆盖索引','索引提供所需字段。'],['投影','SELECT需要哪些列。'],['读取成本','还需结合扫描量。']],
['所有大文本都加进索引总是更好吗？','不是','是','字段少就总是','空间与写入成本也需考虑。'],
['观察owner2的同类查询。','WHERE owner=1','WHERE owner=2','true'],['修复误加索引外备注字段。','SELECT owner,minutes FROM logs','SELECT owner,minutes,note FROM logs'],
['阅读owner与pages索引覆盖两列查询。',table('reading_logs','id INT PRIMARY KEY,owner INT,pages INT,INDEX idx_owner_pages(owner,pages)','(1,7,10),(2,8,20)',"EXPLAIN FORMAT=JSON INTO @plan SELECT owner,pages FROM reading_logs FORCE INDEX(idx_owner_pages) WHERE owner=7;\nSELECT JSON_UNQUOTE(JSON_EXTRACT(@plan,'$.query_block.table.using_index'));"),'true']),

m(56,'日期范围与可利用条件','让查询表达完整时间区间，并核对计划。',[
'按月份查询可以直接写起点包含、终点不包含的范围。这样保留完整边界，也更容易让日期索引参与范围定位。',
'本例二月一日到三月一日前保留两条，排除一月与三月。对比把列包进YEAR或MONTH，需查看具体版本计划而非凭口号。',
'本课用DATE，若是DATETIME还要考虑时区与精确终点。不要写到二月二十八日零点就以为包含整天。',
'索引有效与实际耗时还取决于数据规模。这里只验证范围与候选访问路径，不编造大数据提速倍数。',
'先核对两个边界，再改三月区间。独立阅读统计按日历范围表达，避免漏掉结束日前的事件。'
],table('logs','id INT PRIMARY KEY,day DATE,INDEX idx_day(day)',"(1,'2026-01-31'),(2,'2026-02-01'),(3,'2026-02-28'),(4,'2026-03-01')","SELECT id FROM logs WHERE day>='2026-02-01' AND day<'2026-03-01' ORDER BY id;"),'2\n3',
[['左闭右开','包含起点，不含终点。'],['范围条件','直接比较日期列。'],['执行计划','按实际版本核对。']],
['二月统计包含三月一日吗？','不包含','包含','全部月份都包含','区间终点应明确。'],
['改为三月区间。',"day>='2026-02-01' AND day<'2026-03-01'","day>='2026-03-01' AND day<'2026-04-01'",'4'],['修复把终点也包含。',"day<'2026-03-01'","day<='2026-03-01'"],
['阅读一月一日至二月一日前，保留编号1。',table('reading_logs','id INT,day DATE',"(1,'2026-01-31'),(2,'2026-02-01')","SELECT id FROM reading_logs WHERE day>='2026-01-01' AND day<'2026-02-01' ORDER BY id;"),'1']),

m(57,'实测、计划与优化边界','记录真实运行证据，不把小样本当性能结论。',[
'EXPLAIN给计划，EXPLAIN ANALYZE会实际执行并报告迭代器行为。分析写入或大查询前必须确认环境与副作用。',
'本例先记录微秒时间，再实际COUNT三行，输出行数与耗时非负。它证明发生了查询，不证明任何特定毫秒目标。',
'单次微小样本受缓存、时钟与系统调度影响，不能声称网站快了几十倍。性能比较应使用同样数据和重复测量。',
'配套验证另运行真实EXPLAIN ANALYZE并检查实际行数。不要拿优化器估算成本当实测时间，也不要把作者测量当学生能力认证。',
'先核对3和1，再改变行数。独立阅读统计保留查询结果与运行证据，知道测试能证明到哪一步。'
],table('logs','id INT','(1),(2),(3)','SET @began=NOW(6);\nSELECT COUNT(*) INTO @n FROM logs;\nSET @elapsed=TIMESTAMPDIFF(MICROSECOND,@began,NOW(6));\nSELECT @n,@elapsed>=0;'),'3\t1',
[['EXPLAIN ANALYZE','实际运行并显示计划行为。'],['重复测量','控制样本与环境。'],['证据边界','不编造性能倍数。']],
['一次三行查询能证明大规模生产性能吗？','不能','能','输出快就能','样本与实际负载不同。'],
['新增第四行。','(1),(2),(3)','(1),(2),(3),(4)','4\t1'],['修复把计数错误减一。','SELECT @n,@elapsed>=0','SELECT @n-1,@elapsed>=0'],
['阅读两条记录实际COUNT并检查耗时非负。',table('reading_logs','id INT','(7),(8)','SET @began=NOW(6);\nSELECT COUNT(*) INTO @n FROM reading_logs;\nSET @elapsed=TIMESTAMPDIFF(MICROSECOND,@began,NOW(6));\nSELECT @n,@elapsed>=0;'),'2\t1'])
]],
['JSON、生成列与关系完整性',[
m(9,'JSON字段与提取','关系字段与嵌套偏好各有适用范围。',[
'JSON适合部分结构变化的附加资料，不意味着把所有关系和约束都塞进一列。需要高频关联的课程身份仍适合明确字段。',
'本例JSON_OBJECT保存风格与分钟，JSON_EXTRACT按路径取风格，JSON_UNQUOTE将字符串结果转普通文本。',
'路径必须对应实际层级，缺失路径、JSON null与SQL NULL要分别理解。只看页面显示相近不代表语义相同。',
'JSON更新与索引需要具体设计，不能因为保存成功就认为查询与校验也自动完善。后续生成列提供一种索引结构。',
'先核对practice，再改story，并测试缺失路径。独立阅读偏好也明确对象层级，不拼接未经验证的JSON文字。'
],table('preferences','id INT,prefs JSON',"(1,JSON_OBJECT('style','practice','minutes',25))","SELECT JSON_UNQUOTE(JSON_EXTRACT(prefs,'$.style')) FROM preferences;"),'practice',
[['JSON_OBJECT','构造JSON对象。'],['JSON_EXTRACT','按路径取值。'],['JSON_UNQUOTE','JSON字符串转文本。']],
['有JSON就应该取消所有关系字段吗？','不应该','应该','字段少就应该','按约束和查询需求建模。'],
['风格改story。',"'style','practice'","'style','story'",'story'],['修复路径拼错。','$.style','$.styles'],
['阅读偏好language为zh并提取。',table('book_preferences','prefs JSON',"(JSON_OBJECT('language','zh'))","SELECT JSON_UNQUOTE(JSON_EXTRACT(prefs,'$.language')) FROM book_preferences;"),'zh']),

m(58,'JSON_SET与局部修改','只改目标路径，不丢掉对象其他资料。',[
'JSON_SET修改或新增指定路径，适合更新一项偏好。直接用只含新风格的对象覆盖整列，会丢掉原来的分钟等其他信息。',
'本例将style由practice改story，minutes仍25。查询两条路径，不能只检查新风格而忽略旧数据被清空。',
'局部更新仍需验证允许的路径和内容，不能把任意外部路径当权限。用户偏好与系统所有权应分开存放。',
'并发修改同一对象还需要明确覆盖策略，JSON不是自动解决所有冲突的文档协作系统。核心事实仍应适当建模。',
'先核对两项，再只改分钟。独立阅读偏好保持语言字段，验证局部修改的范围。'
],table('preferences','prefs JSON',"(JSON_OBJECT('style','practice','minutes',25))","UPDATE preferences SET prefs=JSON_SET(prefs,'$.style','story');\nSELECT JSON_UNQUOTE(JSON_EXTRACT(prefs,'$.style')),JSON_EXTRACT(prefs,'$.minutes') FROM preferences;"),'story\t25',
[['JSON_SET','修改指定路径。'],['局部更新','保留其他信息。'],['范围验证','不允许任意系统字段。']],
['只看新字段成功就能证明其他信息保留吗？','不能','能','JSON结构短就能','应回读相关原有字段。'],
['新风格改precise。',"'$.style','story'","'$.style','precise'",'precise\t25'],['修复整列覆盖丢掉分钟。',"JSON_SET(prefs,'$.style','story')","JSON_OBJECT('style','story')"],
['阅读偏好仅把pages改20，language仍zh。',table('preferences','prefs JSON',"(JSON_OBJECT('language','zh','pages',10))","UPDATE preferences SET prefs=JSON_SET(prefs,'$.pages',20);\nSELECT JSON_UNQUOTE(JSON_EXTRACT(prefs,'$.language')),JSON_EXTRACT(prefs,'$.pages') FROM preferences;"),'zh\t20']),

m(59,'JSON_TABLE与数组展开','将结构明确的数组转换成可查询的行。',[
'JSON_TABLE能把JSON数组投影成关系行，适合导入或分析嵌套资料。展开后仍要决定每一行代表什么，不能忽略数组重复项。',
'本例Java与Rust数组展开为name和minutes两列，再按名称排序。路径从数组元素开始，列类型明确为文字与整数。',
'缺字段与类型转换错误可以定义处理方式，正式导入应明确拒绝还是保留缺失。宽松转换不能替代业务校验。',
'展开不是持久保存，也没有自动建立外键。需要长期查询的事实可以在确认结构后写入关系表。',
'先核对两行再改分钟，独立书籍数组展开标题与页数。实际数据形状应与路径一一对应。'
],sql("SET @items=JSON_ARRAY(JSON_OBJECT('name','Java','minutes',25),JSON_OBJECT('name','Rust','minutes',15));\nSELECT name,minutes FROM JSON_TABLE(@items,'$[*]' COLUMNS(name VARCHAR(40) PATH '$.name',minutes INT PATH '$.minutes' ERROR ON ERROR)) AS items ORDER BY name;"),'Java\t25\nRust\t15',
[['JSON_TABLE','数组映射为行。'],['列路径','明确每列来源。'],['类型错误','按导入合同处理。']],
['JSON_TABLE展开就自动永久保存了吗？','没有','已经','有列名就已经','查询投影与持久写入不同。'],
['Java分钟改30。',"'name','Java','minutes',25","'name','Java','minutes',30",'Java\t30\nRust\t15'],['修复分钟路径拼错。',"PATH '$.minutes'","PATH '$.minute'"],
['阅读数组展开星图12页。',sql("SET @books=JSON_ARRAY(JSON_OBJECT('title','星图','pages',12));\nSELECT title,pages FROM JSON_TABLE(@books,'$[*]' COLUMNS(title VARCHAR(40) PATH '$.title',pages INT PATH '$.pages' ERROR ON ERROR)) AS books ORDER BY title;"),'星图\t12']),

m(60,'生成列与派生字段','由数据库按表达式维护可索引的派生值。',[
'生成列根据其他列计算，适合把常用JSON路径或简单派生值明确表达。它不是让用户随意写入第二份可能不一致的数据。',
'本例style从JSON表达式生成，更新原偏好后派生列同步变story。用普通独立练习表支持真实生成列索引。',
'VIRTUAL与STORED有不同存储方式，索引和表达式限制需要按版本核对。不是所有函数都能用在生成表达式里。',
'为了索引派生列仍需考察实际查询和更新成本，不要把每个JSON键都预先生成一列。先选已有需求。',
'先核对同步变化，再改风格。独立阅读生成语言列，理解数据源与派生结果的依赖。'
],sql("CREATE TABLE lab_preferences(id INT PRIMARY KEY,prefs JSON,style VARCHAR(40) GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(prefs,'$.style'))) STORED,INDEX idx_style(style));\nINSERT INTO lab_preferences(id,prefs) VALUES (1,JSON_OBJECT('style','practice'));\nUPDATE lab_preferences SET prefs=JSON_SET(prefs,'$.style','story') WHERE id=1;\nSELECT style FROM lab_preferences;\nDROP TABLE lab_preferences;"),'story',
[['生成列','由表达式维护。'],['STORED','实际保存计算结果。'],['派生值','不能当独立真实来源。']],
['生成列应该由用户随意写另一份值吗？','不应该','应该','内容短就应该','源字段与表达式维护一致性。'],
['更新风格改precise。',"'$.style','story'","'$.style','precise'",'precise'],['修复更新错误路径。',"'$.style','story'","'$.styles','story'"],
['阅读JSON语言派生为zh。',sql("CREATE TABLE lab_book_prefs(id INT PRIMARY KEY,prefs JSON,language VARCHAR(10) GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(prefs,'$.language'))) STORED);\nINSERT INTO lab_book_prefs(id,prefs) VALUES (1,JSON_OBJECT('language','zh'));\nSELECT language FROM lab_book_prefs;\nDROP TABLE lab_book_prefs;"),'zh']),

m(61,'外键与引用完整性','记录引用的课程必须实际存在。',[
'外键保护一张表对另一张表的引用，避免日志指向不存在课程。界面下拉框不会替所有写入路径保证关系存在。',
'本例普通课程表与日志表使用InnoDB外键，先插课程，再插对应日志。MySQL临时表不支持此处需要的外键，因此必须在独立练习库运行。',
'删除策略需要决定阻止、级联或其他处理，本例RESTRICT不允许随便删仍被引用课程。历史数据不应无意识级联清空。',
'外键只证明目标存在，不判断当前用户是否有权操作。身份范围与所有权仍要在应用查询中限制。',
'先核对Java25，再尝试缺失课程id的故障。脚本清理按先子表后父表，只操作本课创建的专用表。'
],sql("CREATE TABLE lab_parent(id INT PRIMARY KEY,title VARCHAR(40)) ENGINE=InnoDB;\nCREATE TABLE lab_child(id INT PRIMARY KEY,course_id INT NOT NULL,minutes INT,FOREIGN KEY(course_id) REFERENCES lab_parent(id) ON DELETE RESTRICT) ENGINE=InnoDB;\nINSERT INTO lab_parent VALUES (1,'Java');\nINSERT INTO lab_child VALUES (1,1,25);\nSELECT p.title,c.minutes FROM lab_parent p JOIN lab_child c ON c.course_id=p.id;\nDROP TABLE lab_child;\nDROP TABLE lab_parent;"),'Java\t25',
[['FOREIGN KEY','引用存在性约束。'],['RESTRICT','阻止破坏仍被引用关系。'],['权限','外键不能代替授权。']],
['外键能证明用户有权访问目标吗？','不能','能','id为整数就能','存在与授权不同。'],
['分钟改40。','(1,1,25)','(1,1,40)','Java\t40'],['修复引用不存在课程。','(1,1,25)','(1,2,25)'],
['书籍外键日志读12页。',sql("CREATE TABLE lab_books(id INT PRIMARY KEY,title VARCHAR(40)) ENGINE=InnoDB;\nCREATE TABLE lab_reads(book_id INT,pages INT,FOREIGN KEY(book_id) REFERENCES lab_books(id)) ENGINE=InnoDB;\nINSERT INTO lab_books VALUES (7,'星图');\nINSERT INTO lab_reads VALUES (7,12);\nSELECT b.title,r.pages FROM lab_books b JOIN lab_reads r ON r.book_id=b.id;\nDROP TABLE lab_reads;\nDROP TABLE lab_books;"),'星图\t12'])
]],
['视图、存储对象与维护',[
m(62,'视图与复用查询','复用稳定查询，不把视图当自动权限系统。',[
'视图保存查询定义，调用时按定义读取底层数据，通常不是另一份独立复制的数据。适合封装固定报表口径。',
'本例把已完成正分钟日志封装为视图，Java25返回、未完成40不返回。使用独立练习库普通表，视图不能引用本课临时表。',
'视图的SQL SECURITY与定义者权限需要认真设计，不能凭视图名private就认为自动按当前学生隔离。',
'底层结构变化可能使视图失效，迁移与测试应一起维护。复杂视图也不保证永远高效，计划仍需核对。',
'先核对25再改完成数据，独立阅读视图筛选已读页数。清理先视图后本课普通表，不改业务库。'
],sql("CREATE TABLE lab_logs(id INT PRIMARY KEY,course VARCHAR(40),minutes INT,done BOOLEAN);\nINSERT INTO lab_logs VALUES (1,'Java',25,1),(2,'Java',40,0);\nCREATE SQL SECURITY INVOKER VIEW lab_completed AS SELECT course,minutes FROM lab_logs WHERE done=1 AND minutes>0;\nSELECT course,minutes FROM lab_completed ORDER BY course;\nDROP VIEW lab_completed;\nDROP TABLE lab_logs;"),'Java\t25',
[['VIEW','保存查询定义。'],['INVOKER','按调用者权限执行。'],['口径复用','不等于身份自动隔离。']],
['视图叫private就自动按学生隔离吗？','不会','会','只有英文会','需要真实权限与条件。'],
['完成分钟改30。',"(1,'Java',25,1)","(1,'Java',30,1)",'Java\t30'],['修复视图筛了未完成。','WHERE done=1','WHERE done=0'],
['阅读视图只返回星图12页。',sql("CREATE TABLE lab_reads(id INT PRIMARY KEY,title VARCHAR(40),pages INT,done BOOLEAN);\nINSERT INTO lab_reads VALUES (1,'星图',12,1),(2,'远航',20,0);\nCREATE SQL SECURITY INVOKER VIEW lab_finished_reads AS SELECT title,pages FROM lab_reads WHERE done=1;\nSELECT title,pages FROM lab_finished_reads ORDER BY title;\nDROP VIEW lab_finished_reads;\nDROP TABLE lab_reads;"),'星图\t12']),

m(63,'存储过程与输入边界','把有限数据库流程封装成可验证入口。',[
'存储过程在数据库端执行一组语句，适合某些明确维护或数据流程。它不是所有业务逻辑都必须搬进数据库的理由。',
'本例输入非负次数，输出两倍数量，负数用SIGNAL明确拒绝。DELIMITER是mysql客户端指令，用于让过程体里的分号不提前结束定义。',
'IN与OUT分别说明输入与输出，调用后从会话变量取结果。参数名和列名应区分，避免条件不小心引用错对象。',
'过程权限与事务边界仍需审查。不要让客户端通过任意过程名执行管理员操作，课堂对象只建在独立练习库。',
'先核对三次对应六条，再测负数错误。独立阅读过程也有清楚输入与返回，不把静默默认值当验证。'
],sql("DELIMITER $$\nCREATE PROCEDURE lab_double(IN n INT,OUT answer INT) SQL SECURITY INVOKER\nBEGIN\n IF n<0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='次数不能为负'; END IF;\n SET answer=n*2;\nEND$$\nDELIMITER ;\nCALL lab_double(3,@answer);\nSELECT @answer;\nDROP PROCEDURE lab_double;"),'6',
[['PROCEDURE','数据库端过程。'],['DELIMITER','客户端定义边界。'],['SIGNAL','明确报告业务失败。']],
['DELIMITER是普通应用接口都可直接发送的SQL吗？','不是，是客户端指令','是','只在英文时是','驱动发送过程定义需按对应接口处理。'],
['输入次数改4。','lab_double(3,@answer)','lab_double(4,@answer)','8'],['修复改成负数输入。','lab_double(3,@answer)','lab_double(-1,@answer)'],
['阅读过程输入2本、输出每本10页合计20。',sql("DELIMITER $$\nCREATE PROCEDURE lab_read_pages(IN books INT,OUT pages INT) SQL SECURITY INVOKER\nBEGIN\n IF books<0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='本数不能为负'; END IF;\n SET pages=books*10;\nEND$$\nDELIMITER ;\nCALL lab_read_pages(2,@pages);\nSELECT @pages;\nDROP PROCEDURE lab_read_pages;"),'20']),

m(64,'触发器与隐藏副作用','理解写入时自动执行的逻辑。',[
'触发器在表写入事件时自动运行，能保护部分数据库规则，但也会让修改产生不在当前语句表面出现的动作。',
'本例BEFORE INSERT检查分钟负数并SIGNAL拒绝，合法零保留。过程体使用客户端分隔符，普通表只在隔离练习库创建。',
'简单范围优先考虑CHECK约束，通常比触发器更直接。本课学习触发机制，不建议为了每个非负字段都增加过程逻辑。',
'触发器没有替应用完成友好错误提示，也不会认证用户。上线前应把它与事务、复制和迁移行为一起验证。',
'先核对零，再运行负数观察明确失败。独立阅读页数例子同样不把非法值悄悄改零。'
],sql("CREATE TABLE lab_trigger_tasks(id INT PRIMARY KEY,minutes INT);\nDELIMITER $$\nCREATE TRIGGER lab_guard BEFORE INSERT ON lab_trigger_tasks FOR EACH ROW\nBEGIN\n IF NEW.minutes<0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='分钟不能为负'; END IF;\nEND$$\nDELIMITER ;\nINSERT INTO lab_trigger_tasks VALUES (1,0);\nSELECT minutes FROM lab_trigger_tasks;\nDROP TABLE lab_trigger_tasks;"),'0',
[['TRIGGER','写入事件自动执行。'],['NEW','候选写入行。'],['CHECK优先','简单规则用更直接约束。']],
['每个简单非负规则都必须用触发器吗？','不用，CHECK更直接','必须','名字短就必须','选择满足需求的直接机制。'],
['合法分钟改25。','VALUES (1,0)','VALUES (1,25)','25'],['修复把合法零也拒绝。','NEW.minutes<0','NEW.minutes<=0'],
['阅读触发器允许零页，拒绝负数。',sql("CREATE TABLE lab_trigger_reads(id INT PRIMARY KEY,pages INT);\nDELIMITER $$\nCREATE TRIGGER lab_read_guard BEFORE INSERT ON lab_trigger_reads FOR EACH ROW\nBEGIN\n IF NEW.pages<0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='页数不能为负'; END IF;\nEND$$\nDELIMITER ;\nINSERT INTO lab_trigger_reads VALUES (7,0);\nSELECT pages FROM lab_trigger_reads;\nDROP TABLE lab_trigger_reads;"),'0']),

m(65,'当前身份与最小权限','日常应用不应使用数据库管理员账号。',[
'数据库认证身份与网站学生身份是不同层。应用可能使用一个受限数据库账号连接，再在业务查询里限制当前学生范围。',
'本例核对已经有数据库认证身份，并在当前会话开启sql_safe_updates后读取状态。此设置是额外误操作保护，不是权限系统。',
'SHOW GRANTS可查看实际授权；只读账号需要真正拒绝INSERT才有证据。配套验证会在自己的隔离实例临时创建只读假账号并检查拒绝。',
'普通应用只授予业务需要的表操作，不应有建用户、删库等管理员权限。凭据放在受保护配置，不能打进浏览器脚本。',
'先分清当前身份、会话保护与真实授权三件事，再做只读实验。本课SQL不创建或修改主网站任何账号。'
],sql("SET SESSION sql_safe_updates=1;\nSELECT SUBSTRING_INDEX(CURRENT_USER(),'@',1)<>'',@@sql_safe_updates;"),'1\t1',
[['CURRENT_USER','数据库认证身份。'],['最小权限','只授予实际需要操作。'],['safe_updates','误操作保护而非授权。']],
['开启safe_updates就等于账号只读吗？','不是','是','设置为1就是','只读需要真实权限限制。'],
['仅关闭本课会话保护作对照。','sql_safe_updates=1','sql_safe_updates=0','1\t0'],['修复错误判断没有认证身份。',"CURRENT_USER(),'@',1)<>''","CURRENT_USER(),'@',1)=''"],
['阅读连接核对已选库并开启会话安全更新。',sql('SET SESSION sql_safe_updates=1;\nSELECT DATABASE() IS NOT NULL,@@sql_safe_updates;'),'1\t1']),

m(66,'结构核对与备份恢复','有备份文件还要实际恢复验证。',[
'备份的目标是可恢复，不是文件夹里看见一个.sql就算成功。需要确认结构、数据、对象与权限范围，并在独立目标库验证。',
'本例先从information_schema核对练习表确实三列，再检查两条记录。元数据来自真实数据库，而不是手写结构清单。',
'配套使用mysqldump导出，再恢复到另一个隔离库，比较数据与对象。不能把恢复演练直接覆盖正在使用的学生库。',
'InnoDB一致性导出可使用single-transaction，但并发DDL、非事务表和完整恢复时间仍有边界。备份文件也可能含私人信息。',
'先核对结构与行数，再实际运行配套备份流程。说明恢复成功的证据，别把查询表存在冒充完整备份验证。'
],sql("CREATE TABLE lab_backup(id INT PRIMARY KEY,title VARCHAR(40),minutes INT);\nINSERT INTO lab_backup VALUES (1,'Java',25),(2,'Rust',15);\nSELECT COUNT(*) FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='lab_backup';\nSELECT COUNT(*) FROM lab_backup;\nDROP TABLE lab_backup;"),'3\n2',
[['information_schema','实际结构元数据。'],['mysqldump','逻辑导出工具。'],['恢复演练','独立目标库验证。']],
['只看见备份文件就证明能恢复吗？','不能','能','文件大就能','应实际恢复并核对。'],
['新增第三条课堂记录。',"(2,'Rust',15)","(2,'Rust',15),(3,'Python',20)",'3\n3'],['修复核对了不存在表名。',"table_name='lab_backup'","table_name='lab_backups'"],
['阅读备份练习两列、一条记录，查询元数据核对。',sql("CREATE TABLE lab_read_backup(id INT PRIMARY KEY,title VARCHAR(40));\nINSERT INTO lab_read_backup VALUES (7,'星图');\nSELECT COUNT(*) FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='lab_read_backup';\nSELECT COUNT(*) FROM lab_read_backup;\nDROP TABLE lab_read_backup;"),'2\n1'])
]],
['参数化、重试与完整学习报表',[
m(11,'综合：只统计完成的课程记录','先说明口径，再组合正确查询。',[
'系统报表必须说明统计什么。计划分钟、实际完成分钟与缺失记录不是同一指标，不能把所有正数直接相加。',
'本例只累计已完成且为正的记录，Java25保留，未完成40与异常负数不计入。筛选之后再按课程汇总。',
'正式新表应有非负约束，本课故意使用导入练习数据说明旧资料清理口径。不能因为报表忽略坏数据就放弃修正来源。',
'没有符合条件的课程可以没有结果，若要显示全部课程的零进度应另用课程表左连接。报告应标明显示默认值。',
'先手算25，再改完成分钟，独立阅读只统计已完成页数。完成记录仍不是独立能力认证。'
],table('final_logs','course VARCHAR(40),minutes INT,done BOOLEAN',"('Java',25,1),('Java',40,0),('Rust',-5,1)",'SELECT course,SUM(minutes) FROM final_logs WHERE done=1 AND minutes>0 GROUP BY course ORDER BY course;'),'Java\t25',
[['统计口径','先定义计入条件。'],['完成条件','不能混入计划时长。'],['来源修正','不靠报表隐藏坏数据。']],
['未完成40分钟应计入已学总量吗？','不应','应','只看数字为正','完成与数值条件都需成立。'],
['完成记录改35分钟。',"('Java',25,1)","('Java',35,1)",'Java\t35'],['修复遗漏完成状态。','done=1 AND ',''],
['阅读已读12页与未读20页，只累计12。',table('reading_logs','book VARCHAR(40),pages INT,done BOOLEAN',"('星图',12,1),('星图',20,0)",'SELECT book,SUM(pages) FROM reading_logs WHERE done=1 AND pages>0 GROUP BY book ORDER BY book;'),'星图\t12']),

m(67,'参数化与含引号文字','把输入当值传入，不拼接成SQL结构。',[
'用户标题里可能有引号，也可能看起来像SQL。参数化把它当普通数据，不让内容改变语句结构。',
'本例PREPARE固定插入模板，EXECUTE USING传入含引号标题，最终只保存一条原文。问号代表值，不是任意表名或排序方向。',
'应用驱动通常提供更直接的参数绑定，不需每次自己拼PREPARE字符串。不要对用户值随意替换引号后宣称完全安全。',
'参数化不能替代所有权、范围与输入长度校验。动态标识符应从允许集合选择，不能把问号当万能SQL片段。',
'先核对原文完整保存，再换标题。独立阅读也使用固定模板与绑定值，不执行看起来像命令的书名。'
],sql("CREATE TEMPORARY TABLE notes(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(100) NOT NULL);\nSET @title='星图'' OR 1=1 --';\nPREPARE add_note FROM 'INSERT INTO notes(title) VALUES (?)';\nEXECUTE add_note USING @title;\nDEALLOCATE PREPARE add_note;\nSELECT id,title FROM notes ORDER BY id;"),"1\t星图' OR 1=1 --",
[['参数化','结构与值分开。'],['PREPARE','固定语句模板。'],['标识符','不能当普通值随意绑定。']],
['问号能直接替代任意表名吗？','不能','能','表名短就能','值参数与语句结构不同。'],
['绑定标题改为远航。',"SET @title='星图'' OR 1=1 --'","SET @title='远航'",'1\t远航'],['修复错误绑定了未定义变量。','USING @title','USING @missing_title'],
['阅读原样保存带引号书名。',sql("CREATE TEMPORARY TABLE books(title VARCHAR(100) NOT NULL);\nSET @book='小林''s书';\nPREPARE add_book FROM 'INSERT INTO books(title) VALUES (?)';\nEXECUTE add_book USING @book;\nDEALLOCATE PREPARE add_book;\nSELECT title FROM books;"),"小林's书"]),

m(68,'请求唯一键与幂等边界','重试同一事件不应自动多算一次。',[
'网络重试可能让同一学习事件到达两次。请求标识和唯一约束可以帮助识别重复，但仍要约定同标识不同内容如何处理。',
'本例event_key唯一，同样的e1重复提交按原有值保留，最后一行25分钟。它展示重复不累加，不是完整跨服务幂等系统。',
'不同事件必须用不同标识，否则真实新学习可能被误吞。同标识却变更内容，正式接口应比较载荷并反馈冲突。',
'数据库去重与响应缓存、请求期限、所有权需要一起设计。一个ON DUPLICATE不保证所有外部副作用也只执行一次。',
'先核对1与25，再提交e2观察两条。独立阅读事件明确相同请求与新的阅读活动区别。'
],table('events','event_key VARCHAR(40) PRIMARY KEY,minutes INT',"('e1',25)","INSERT INTO events VALUES ('e1',25) AS incoming ON DUPLICATE KEY UPDATE minutes=events.minutes;\nSELECT COUNT(*),SUM(minutes) FROM events;"),'1\t25',
[['事件键','识别同一次请求。'],['唯一约束','拒绝重复身份。'],['载荷冲突','相同键不同内容需定义。']],
['不同活动都用同一个事件键合适吗？','不合适','合适','同一天就合适','会误吞真实新事件。'],
['第二次改为新事件e2。',"INSERT INTO events VALUES ('e1',25) AS incoming","INSERT INTO events VALUES ('e2',25) AS incoming",'2\t50'],['修复重试错误累加。','minutes=events.minutes','minutes=events.minutes+incoming.minutes'],
['阅读r1重复12页只留一次。',table('reading_logs','event_key VARCHAR(40) PRIMARY KEY,pages INT',"('r1',12)","INSERT INTO reading_logs VALUES ('r1',12) AS incoming ON DUPLICATE KEY UPDATE pages=reading_logs.pages;\nSELECT COUNT(*),SUM(pages) FROM reading_logs;"),'1\t12']),

m(69,'条件更新与防止超扣','把业务条件和更新放在同一条语句。',[
'先读余额再减值，中间可能被其他事务改变。适合的场景可以把余额足够条件与扣减合在同一条UPDATE里。',
'本例25分钟额度首次减20成功，第二次因余额只有5而不再修改。核对ROW_COUNT和最终值，不只看语句是否报错。',
'条件更新不能包办所有复杂业务，跨表写入仍需要事务。若还需记录事件，要确保额度和记录共同成功。',
'重复请求还需要独立幂等规则，否则第二次若余额仍够仍可能再扣。并发安全与重试语义是不同问题。',
'先核对5与0，再减少扣量观察第二次成功。独立阅读名额也用条件更新，不让计数降为负。'
],table('quota','id INT PRIMARY KEY,minutes INT NOT NULL CHECK(minutes>=0)','(1,25)','UPDATE quota SET minutes=minutes-20 WHERE id=1 AND minutes>=20;\nUPDATE quota SET minutes=minutes-20 WHERE id=1 AND minutes>=20;\nSET @changed=ROW_COUNT();\nSELECT minutes,@changed FROM quota;'),'5\t0',
[['条件更新','判定与修改合并。'],['ROW_COUNT','检查本次是否命中。'],['幂等','仍需单独请求合同。']],
['条件更新就自动识别相同请求重试吗？','不会','会','余额为整数就会','并发与重试语义不同。'],
['每次扣10并同步调整足额条件。','minutes-20 WHERE id=1 AND minutes>=20','minutes-10 WHERE id=1 AND minutes>=10','5\t1'],['修复移除足够额度条件。',' AND minutes>=20',''],
['阅读名额1首次减1后，第二次不再扣。',table('seats','id INT PRIMARY KEY,n INT NOT NULL CHECK(n>=0)','(7,1)','UPDATE seats SET n=n-1 WHERE id=7 AND n>=1;\nUPDATE seats SET n=n-1 WHERE id=7 AND n>=1;\nSET @changed=ROW_COUNT();\nSELECT n,@changed FROM seats;'),'0\t0']),

m(70,'综合：课程、任务与可恢复报表','把结构约束、事务与统计连接成完整数据库项目。',[
'最终数据库项目需要能说明一行是什么、谁拥有它、哪些值合法，以及出错如何恢复。不能只堆很多表名当作系统已经完整。',
'本例独立普通表定义课程和任务外键，事务将Java任务完成，报表显示Java25与Rust0。全部课程保留，未完成不累计。',
'完整配套工程进一步分开学生、课程、任务、事件与报表，提供参数化写入、双会话锁实验和备份恢复步骤。',
'网页保持原四步与本人记录，不自动连接学生电脑或认证其数据库能力。示例使用假数据，不修改现有网站账号库。',
'完成后独立改变一个需求并重跑：例如保留真实零、拒绝缺失课程、重复事件不累加。用实际结果证明理解，再进入更深专题。'
],sql("CREATE TABLE lab_courses(id INT PRIMARY KEY,title VARCHAR(40));\nCREATE TABLE lab_tasks(id INT PRIMARY KEY,course_id INT NOT NULL,minutes INT NOT NULL CHECK(minutes>=0),done BOOLEAN NOT NULL CHECK(done IN(0,1)),FOREIGN KEY(course_id) REFERENCES lab_courses(id));\nINSERT INTO lab_courses VALUES (1,'Java'),(2,'Rust');\nINSERT INTO lab_tasks VALUES (1,1,25,0),(2,1,40,0);\nSTART TRANSACTION;\nUPDATE lab_tasks SET done=1 WHERE id=1;\nCOMMIT;\nSELECT c.title,COALESCE(SUM(CASE WHEN t.done=1 THEN t.minutes ELSE 0 END),0) FROM lab_courses c LEFT JOIN lab_tasks t ON t.course_id=c.id GROUP BY c.id,c.title ORDER BY c.id;\nDROP TABLE lab_tasks;\nDROP TABLE lab_courses;"),'Java\t25\nRust\t0',
[['关系约束','引用真实课程。'],['事务写入','确认完成修改。'],['报表口径','只累计完成任务。']],
['只列出很多数据表就等于完整系统验收吗？','不等于','等于','表名专业就等于','需要实际流程和失败证据。'],
['完成第一项分钟改30。','(1,1,25,0)','(1,1,30,0)','Java\t30\nRust\t0'],['修复漏掉完成操作。','UPDATE lab_tasks SET done=1 WHERE id=1;','UPDATE lab_tasks SET done=1 WHERE id=999;'],
['阅读项目书籍与日志外键，只累计已读12页并保留远航0。',sql("CREATE TABLE lab_books(id INT PRIMARY KEY,title VARCHAR(40));\nCREATE TABLE lab_reads(id INT PRIMARY KEY,book_id INT NOT NULL,pages INT NOT NULL CHECK(pages>=0),done BOOLEAN,FOREIGN KEY(book_id) REFERENCES lab_books(id));\nINSERT INTO lab_books VALUES (7,'星图'),(8,'远航');\nINSERT INTO lab_reads VALUES (1,7,12,1),(2,7,20,0);\nSELECT b.title,COALESCE(SUM(CASE WHEN r.done=1 THEN r.pages ELSE 0 END),0) FROM lab_books b LEFT JOIN lab_reads r ON r.book_id=b.id GROUP BY b.id,b.title ORDER BY b.id;\nDROP TABLE lab_reads;\nDROP TABLE lab_books;"),'星图\t12\n远航\t0'])
]]
];
for(const lesson of groups.flatMap(x=>x[1]))if([53,62,63,64,65,66,67,68,69,70].includes(Number(lesson.id.slice(6))))lesson.supportFiles=[['schema.sql',mysqlFiles['schema.sql']],['check.sql',mysqlFiles['check.sql']],['concurrency.md',mysqlFiles['concurrency.md']]];
export const mysqlDefinition=subject('mysql','MySQL','从连接、数据类型和完整查询，到关联与窗口、可靠写入、事务锁、索引计划、JSON、存储对象、备份和完整学习数据库。','lesson.sql',
'先学SQL。连接自己新建的MySQL8.4 LTS独立练习库，每课新建会话执行完整lesson.sql；批处理可加--default-character-set=utf8mb4 --batch --raw --skip-column-names核对文本。多数课用临时表；自连接、外键、视图、生成列、过程和触发器课使用独立库普通对象并清理本课对象，不能在已有业务库运行。配套工程说明参数化、双会话与备份恢复。网页保存代码和本人实验，不把SQLite执行器冒充MySQL。',
'https://dev.mysql.com/doc/refman/8.4/en/tutorial.html',groups,{category:'数据库',runtime:'local',editorLanguage:'sql',level:'系统基础与关系数据库项目',prerequisiteIds:['sql'],starterUrl:'/mysql-practice-starter.zip',stages:['连接、结构与基础查询','函数、统计与关联','组合、窗口与可靠写入','事务、计划与JSON结构','维护与完整数据库项目'],sources:[
{title:'MySQL8.4 · 官方教程',url:'https://dev.mysql.com/doc/refman/8.4/en/tutorial.html'},
{title:'MySQL · 查询语句',url:'https://dev.mysql.com/doc/refman/8.4/en/select.html'},
{title:'MySQL · 窗口函数',url:'https://dev.mysql.com/doc/refman/8.4/en/window-functions.html'},
{title:'MySQL · InnoDB事务',url:'https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-model.html'},
{title:'MySQL · EXPLAIN',url:'https://dev.mysql.com/doc/refman/8.4/en/explain.html'},
{title:'MySQL · 备份恢复',url:'https://dev.mysql.com/doc/refman/8.4/en/backup-and-recovery.html'}]});
