import {topic as t,subject as s} from './course-authoring.js';
const kt=(body,helpers='')=>helpers+'\nfun main() {\n'+body+'\n}\n';
const kotlin=s('kotlin','Kotlin','为Android与JVM开发打基础，练习空安全、集合、对象与挂起边界。','Main.kt','安装JDK与Kotlin JVM编译器，保存Main.kt，执行kotlinc Main.kt -include-runtime -d lesson.jar，再执行java -jar lesson.jar。本课为语言与标准库核心入门，不把JVM控制台程序说成已运行Android应用。','https://kotlinlang.org/docs/kotlin-tour-welcome.html',[
 ['值、空与控制流',[
 t('val、var与静态类型','区分不可重新赋值与对象完全不可变。',[
 'Kotlin用val声明不能重新赋值的绑定，var允许更新绑定。val并不保证引用对象的内部完全不能变化，是否可修改还要看对象提供什么操作。',
 '本例先保存课程名，再增加分钟数。类型可以推断，但推断后不会因为想换一种值就自动变成另一种类型，var也不是任意动态类型。',
 '先改数值，再尝试修改课程绑定，观察编译反馈。业务若不允许负时长仍需另加规则，语言类型不会自动理解所有教学约定。'
 ],kt('val course="Java"\nvar minutes=20\nminutes+=5\nprintln("$course:$minutes")'),'Java:25',[['println','输出当前计算结果。'],['val','不能重新赋值的绑定。'],['var','允许重新赋值的绑定。']],['val一定保证对象内部不能改变吗？','不一定','一定','只有名字短时一定','绑定是否可重赋值与对象可变性不同。'],['把初始分钟改为30。','minutes=20','minutes=30','Java:35'],['修复需要修改的分钟绑定。','var minutes','val minutes'],['为Rust课程计算同样时长。','course="Java"','course="Rust"','Rust:25']),
 t('空安全与Elvis','把缺失与合法空值分开处理。',[
 'String?允许字符串或null，普通String不直接接受缺失。安全调用只在有值时继续，Elvis操作符提供缺失时的明确默认值。',
 '本例名称缺失时长度显示0，存在的空字符串本身长度也为0，但两者事实不同。需要保留存在性时，不应只看最后的数字。',
 '分别测试null、空串和中文，不要为了少写判断到处使用非空断言。运行时断言失败会中断程序，不能把它当作真正消除缺失。'
 ],kt('val title:String?=null\nprintln(title?.length ?: 0)'),'0',[['println','输出处理后的结果。'],['?.','缺失时不继续调用。'],['?:','仅在缺失时使用备用值。']],['使用!!就代表数据一定存在了吗？','没有，只是运行时断言','已经证明','只对String成立','断言不能创造缺失的数据。'],['把标题改为Code。','title:String?=null','title:String?="Code"','4'],['修复缺失时默认成100的规则。','?: 0','?: 100'],['用Rust字符串验证长度。','title:String?=null','title:String?="Rust"','4']),
 t('when与表达式结果','穷尽条件，清楚处理等号边界。',[
 'when可以按多种条件选择结果，适合把状态或范围列清楚。作为表达式时，各分支提供值，不必到处修改同一个临时变量。',
 '本例60分属于通过，0到59属于继续，其他输入属于无效。先约定范围与边界，再写分支，避免把越界值也塞进正常成绩。',
 '测试59、60、100和101，观察分支。不要为了省一个else忽略真实输入范围，复杂业务也可以先封装校验，再处理已经合法的值。'
 ],kt('val score=60\nval label=when(score){in 0..59->"继续";in 60..100->"通过";else->"无效"}\nprintln(label)'),'通过',[['when','按条件选择结果。'],['..','包含端点的范围。'],['表达式','可以产生一个值。']],['Kotlin 的 when 用 0..59 匹配“继续”，用 60..100 匹配“通过”。60 分会走哪个分支？','通过','继续','缺失','范围边界需要与业务约定一致。'],['验证59分。','score=60','score=59','继续'],['修复通过区间把60排除。','in 60..100','in 61..100'],['验证越界101。','score=60','score=101','无效']),
 t('循环、范围与累计','区分包含终点与排除终点。',[
 'Kotlin范围能表达包含端点的序列，也能用until排除右端点。循环之前先列出实际遍历的值，能避免少一轮或多一轮的边界错误。',
 '本例累计1到4得到10，累计器放在循环外。集合遍历和按下标遍历也不同，优先选择能直接表达任务的方式。',
 '测试单项和空范围，再换终点。不要在每轮重新初始化累计状态，也不要把循环的最后一个值误认为全部累计结果。'
 ],kt('var total=0\nfor(n in 1..4){total+=n}\nprintln(total)'),'10',[['for','逐项执行操作。'],['until','排除右端点的范围形式。'],['累计器','保存已经处理的数据结果。']],['1 until 4包含4吗？','不包含','包含','只看循环体','范围写法决定终点是否参与。'],['累计1到5。','1..4','1..5','15'],['修复少算终点。','1..4','1 until 4'],['独立累计1到3。','1..4','1..3','6'])
 ]],
 ['集合、函数与对象',[
 t('List与MutableList','区分只读接口和真正独立副本。',[
 'List提供只读访问接口，MutableList提供修改操作。只读接口不一定代表底层对象永远不会被其他引用修改，复制与可见能力要分开理解。',
 '本例创建可修改清单，再复制为另一份可修改列表。修改草稿首项后原列表保留原值，便于理解容器复制；元素若为对象还可能共享对象。',
 '先核对两份列表，再尝试嵌套对象。不要用一个新的变量名冒充深复制，真正需要哪一层独立就检查哪一层。'
 ],kt('val original=mutableListOf(10,20)\nval draft=original.toMutableList()\ndraft[0]=99\nprintln(original)'),'[10, 20]',[['mutableListOf','建立可修改列表。'],['toMutableList','建立新的可修改容器。'],['只读接口','限制通过当前接口可做的操作。']],['只读List保证内部元素全都深度不可变吗？','不保证','保证','只要用了val就保证','接口、引用和元素对象的可变性不同。'],['把草稿首项改为88。','draft[0]=99','draft[0]=88','[10, 20]'],['修复草稿与原列表共用同一容器。','original.toMutableList()','original'],['独立使用5与15的原清单。','mutableListOf(10,20)','mutableListOf(5,15)','[5, 15]']),
 t('filter、map与明确规则','先筛选，再转换需要的值。',[
 '集合操作把逐项规则写在使用处，filter保留元素，map转换元素。两者职责不同，不能只因为最后都返回列表就随意互换。',
 '本例排除非正时长，再把每项翻倍。it代表当前元素，复杂条件应使用有意义名字或函数，避免嵌套lambda后分不清在处理谁。',
 '先手算中间筛选结果，再核对转换。大量数据还需要考虑中间集合与惰性Sequence的差别，但简单清楚通常优先于过早微优化。'
 ],kt('val values=listOf(10,-5,20)\nprintln(values.filter{it>0}.map{it*2})'),'[20, 40]',[['filter','保留满足条件的项。'],['map','转换每项的结果。'],['it','单参数lambda的常见默认名称。']],['filter主要做什么？','保留符合条件的原元素','自动排序','把所有值变成文字','筛选与转换是不同步骤。'],['把倍数改为3。','it*2','it*3','[30, 60]'],['修复只保留了负数。','filter{it>0}','filter{it<0}'],['使用5、0、15的清单。','listOf(10,-5,20)','listOf(5,0,15)','[10, 30]']),
 t('函数、默认参数与命名调用','用清楚签名说明输入与返回。',[
 '函数签名表达需要什么、返回什么。默认参数适合稳定的常见约定，命名调用让多个同类型参数更容易核对，不用背它们恰好排第几。',
 '本例计算目标还剩多少，结果不小于0。函数返回数值，由main输出，避免把业务计算和界面展示绑成一段无法复用的代码。',
 '测试未开始、完成和超过目标三种情况。默认值并不意味着任意非法输入都能接受，输入范围仍由业务校验决定。'
 ],kt('println(remaining(goal=30,done=18))','fun remaining(goal:Int,done:Int=0):Int=maxOf(0,goal-done)'),'12',[['remaining','职责明确的计算函数。'],['命名参数','让调用含义清楚。'],['默认参数','缺省输入采用的约定。']],['函数内部输出就等于返回数值吗？','不等于','等于','只有Int等于','返回值供调用方继续使用。'],['把已完成改为20。','done=18','done=20','10'],['修复计算方向相反。','goal-done','done-goal'],['用目标20和已完成8验证。','goal=30,done=18','goal=20,done=8','12']),
 t('data class与值拷贝边界','让记录字段与相等关系清楚。',[
 'data class为主要数据字段提供相等、解构与copy等支持，适合表达记录。它减少重复代码，但不会自动解决可变嵌套对象共享问题。',
 '本例copy生成新的记录并改分钟，原记录保留25。若字段本身是MutableList等对象，copy通常仍是浅复制，不能据此断言所有层都独立。',
 '分别比较原记录和副本，再用嵌套字段思考共享。记录id与整个对象值相等也不同，真实数据库身份需要明确字段与约束。'
 ],kt('val original=Session("Java",25)\nval draft=original.copy(minutes=40)\nprintln(original.minutes)\nprintln(draft.minutes)','data class Session(val name:String,val minutes:Int)'),'25\n40',[['copy','建立修改指定字段的新记录。'],['data class','为数据记录提供常用行为。'],['浅复制','嵌套引用可能仍共享。']],['data class的copy自动深复制所有对象吗？','不会','会','只要字段多就会','嵌套对象的复制语义仍需检查。'],['把副本时长改为50。','copy(minutes=40)','copy(minutes=50)','25\n50'],['修复副本没有采用新时长。','copy(minutes=40)','copy(minutes=25)'],['为原始15分钟生成40分钟副本。','Session("Java",25)','Session("Java",15)','15\n40']),
 t('类、init与有效状态','在建立对象时落实业务约定。',[
 '类可以用属性与方法维护状态，init用于对象建立时的检查。类型正确的整数仍可能是非法时长，因此构造边界也需要明确规则。',
 '本例要求时长非负，负数会被require拒绝。约束应在对外可见状态改变之前执行，不要先把对象改坏再抛出错误。',
 '先测试合法0与负数，观察错误路径。封装是为了让修改有清楚入口，不是给所有字段机械加一层空方法。'
 ],kt('val session=Session(25)\nprintln(session.minutes)','class Session(val minutes:Int){init{require(minutes>=0){"时长不能为负"}}}'),'25',[['require','检查调用方输入约定。'],['init','建立对象时执行初始化检查。'],['封装','维护有效状态与访问入口。']],['Int类型就表示时长一定有效吗？','不是，还要检查范围','是','只要val就一定','语言类型不理解全部业务限制。'],['建立0分钟对象。','Session(25)','Session(0)','0'],['修复构造时用了负数。','Session(25)','Session(-5)'],['为15分钟建立对象。','Session(25)','Session(15)','15'])
 ]],
 ['状态、失败与综合',[
 t('sealed状态与穷尽when','把可能状态列成可检查的集合。',[
 '页面常见加载、成功和失败三种状态，几个独立布尔值容易组合出矛盾。sealed类型限制变体范围，让when可以按实际状态分别处理。',
 '本例Success携带课程名，Loading没有成功数据。编译器能检查分支覆盖，但业务提示是否清楚仍需用具体场景验证。',
 '新增状态后观察哪些when需要更新。不要在所有地方都用一个默认分支吞掉变化，否则会失去穷尽检查带来的帮助。'
 ],kt('val state:State=Success("Java")\nval text=when(state){Loading->"加载中";is Success->state.name}\nprintln(text)','sealed interface State\nobject Loading:State\ndata class Success(val name:String):State'),'Java',[['when','逐一处理受限状态。'],['sealed','限定可知的状态范围。'],['携带数据','成功状态含有自己的结果。']],['多个独立布尔值总能避免矛盾状态吗？','不能','能','只要变量名短就能','状态模型应表达真实互斥关系。'],['把成功课程改为Rust。','Success("Java")','Success("Rust")','Rust'],['修复成功分支没有读取结果。','is Success->state.name','is Success->"加载中"'],['独立展示Python成功状态。','Success("Java")','Success("Python")','Python']),
 t('异常与Result式处理','失败应保留原因而非伪装成0。',[
 '可能失败的操作需要明确谁接手错误。runCatching把成功与失败放进Result，再由调用方决定显示结果或反馈，不等于悄悄忽略所有异常。',
 '本例只演示文字解析，合法0与无效文字不同。复杂系统应只在合适边界捕获异常，不能把程序缺陷都改成“用户没填好”。',
 '分别测试正常整数、0和字母，核对失败文案。真实协程取消等特殊控制流还需要遵循对应库的规则，本课不把通用捕获当作万能处理。'
 ],kt('val result=runCatching{"abc".toInt()}\nprintln(result.fold(onSuccess={it.toString()},onFailure={"输入无效"}))'),'输入无效',[['runCatching','把结果或异常包装为Result。'],['fold','分别处理成功与失败。'],['解析','把文字按约定变成数值。']],['把任何异常都返回0有什么风险？','把失败和合法0混淆','永远提高准确度','自动恢复所有错误','错误原因不应伪造为有效结果。'],['解析文字25。','"abc".toInt()','"25".toInt()','25'],['修复失败提示错误地写成成功。','onFailure={"输入无效"}','onFailure={"保存成功"}'],['独立验证合法零。','"abc".toInt()','"0".toInt()','0']),
 t('suspend与调用边界','不要把挂起函数等同于新线程。',[
 'suspend表示函数可以参与挂起调用链，不保证自动创建线程，也不说明每次调用都会真正等待。执行环境与结构化并发需要由具体协程工具组织。',
 '本例用挂起main调用一个立即返回的挂起函数，不需要外部库。它只演示调用边界，未实现网络并发或Android生命周期管理。',
 '先让类型与调用关系清楚，再进入kotlinx.coroutines专题。真实异步工作需要超时、取消和作用域，不能用一个suspend修饰词代替完整设计。'
 ],'suspend fun readMinutes():Int=25\nsuspend fun main(){println(readMinutes())}\n','25',[['suspend','可参与挂起调用链。'],['main','本例的挂起入口。'],['执行环境','决定实际调度和生命周期。']],['suspend一定会启动一个新线程吗？','不一定','一定','只要返回整数就一定','挂起能力与线程调度不是同一概念。'],['让读取结果为40。','Int=25','Int=40','40'],['修复调用不存在的函数。','println(readMinutes())','println(readMinute())'],['独立返回15分钟。','Int=25','Int=15','15']),
 t('综合：有效学习记录汇总','组合数据类、过滤与独立验证。',[
 '最终把完成状态和时长组织成记录，再只累计已完成的正时长。业务规则要同时成立，不能把计划时间算成实际投入。',
 '本例使用filter和sumOf，保留原始清单不修改。输出是教学统计，不直接评价真实学生能力，也没有保存到数据库。',
 '独立题换数据并补空清单、零和全未完成。把自己的运行命令、结果和边界验证记录下来，作为之后Android应用逻辑的基础。'
 ],kt('val items=listOf(Session(25,true),Session(40,false),Session(-5,true))\nprintln(items.filter{it.done&&it.minutes>0}.sumOf{it.minutes})','data class Session(val minutes:Int,val done:Boolean)'),'25',[['filter','保留符合业务规则的记录。'],['sumOf','累计指定数值。'],['数据类','组织记录字段。']],['未完成40分钟应计入已学总量吗？','不应','应','只要数字大就应','先用完成状态筛记录，再对符合要求的正时长求和。这条记录虽然写着 40 分钟，却在筛选时被排除，对已学总量贡献为零；若题目改问计划总量，就要重新定义筛选条件。'],['把完成记录改为30分钟。','Session(25,true)','Session(30,true)','30'],['修复忽略完成状态。','it.done&&it.minutes>0','it.minutes>0'],['用完成15分钟验证统计。','Session(25,true)','Session(15,true)','15'])
 ]]
],{category:'移动开发',prerequisiteIds:[]});
const swift=s('swift','Swift','从值语义、可选值到协议、Codable与异步入口，为Apple开发打基础。','Study.swift','安装官方Swift5.9及以上工具链。普通示例可用swift Study.swift运行；带@main的异步示例使用swiftc -parse-as-library Study.swift -o study再运行。iOS界面与发布需另外的Xcode环境，本课控制台结果不冒充手机应用。','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/',[
 ['值、文本与控制',[
 t('let、var与明确类型','先区分常量绑定和需要变化的状态。',[
 'Swift用let表示不能重新赋值的绑定，var表示可更新变量。类型通常可以从初值推断，推断后不会因为后续希望换内容就自动变成另一类型。',
 '本例保存课程名称并增加学习分钟。print展示多个值并指定分隔符，不是拼接一段可执行脚本。',
 '先只改初始数据再运行，观察哪些是状态、哪些是固定标签。业务上不允许负数仍需校验，语言类型本身不理解完整学习规则。'
 ],'let course="Java"\nvar minutes=20\nminutes+=5\nprint(course,minutes,separator:":")\n','Java:25',[['print','输出当前值。'],['let','不可重新赋值的绑定。'],['var','允许更新的绑定。']],['var代表变量以后可以随意换类型吗？','不是','是','只要初值是数字就可以','静态类型约定在推断后仍然存在。'],['把初始分钟改为30。','minutes=20','minutes=30','Java:35'],['修复需要更新的变量误用let。','var minutes','let minutes'],['为Rust课程显示学习时长。','course="Java"','course="Rust"','Rust:25']),
 t('String与字符边界','不要把字节下标直接当字符位置。',[
 'Swift的String按扩展字形簇组织常见字符访问，字符数量不等于UTF-8字节数。复杂表情与组合字符提醒我们先说明长度单位。',
 '本例把短文字转成Character数组，读取第二个常见汉字。String本身不能随意用整数下标，这样做会忽略文本编码与字符边界。',
 '先用常见汉字理解规则，再比较带组合符号的文本。为便于教学转换数组可以接受，长文本处理还要考虑额外复制成本。'
 ],'let title="星空"\nlet letters=Array(title)\nprint(title.count)\nprint(letters[1])\n','2\n空',[['Array','将短文本转换为字符集合。'],['count','这里是字符数量。'],['字符边界','不能简单等同于字节位置。']],['String的字符数总等于UTF-8字节数吗？','不等于','永远等于','只看变量名','文本有多种长度单位。'],['将标题换为学习。','"星空"','"学习"','2\n习'],['修复第二个字符的下标。','letters[1]','letters[0]'],['用代码二字核对第二个字符。','"星空"','"代码"','2\n码']),
 t('Optional与安全取值','让缺失状态被明确处理。',[
 'Optional表示一个值可能缺失，nil与合法0不同。可选链让操作只在存在时继续，默认值则表达缺失时采用的业务约定。',
 '本例标题缺失时长度显示0。若后续需要知道是否真实存在，应保留Optional本身，不能只凭最终数字判断有无数据。',
 '分别测试nil、空字符串和正常文字。强制解包不能创造缺失资料，只会在不满足条件时使程序失败，使用前必须有可靠依据。'
 ],'let title:String?=nil\nprint(title?.count ?? 0)\n','0',[['print','展示处理结果。'],['Optional','明确可能缺失。'],['??','在缺失时采用默认值。']],['强制解包是否等于证明数据存在？','不是','是','只对String是','断言存在与实际存在需要区分。'],['用Code作为标题。','title:String?=nil','title:String?="Code"','4'],['修复缺失默认值不符。','?? 0','?? 100'],['用Rust测试字符数量。','title:String?=nil','title:String?="Rust"','4']),
 t('范围与循环边界','分清闭区间和半开区间。',[
 'Swift的闭区间包含两端，半开区间不包含右端。循环要先列出真实参与的数据，避免少算最后一项或在数组访问时超过有效下标。',
 '本例把1到4累计为10，累计器在循环外初始化。循环变量不是总量，打印最后一个n不能替代完整计算。',
 '测试只含一个数和不同终点，再检查数组长度边界。不要在每轮重新设置total，否则前面的处理结果会被覆盖。'
 ],'var total=0\nfor n in 1...4 {total+=n}\nprint(total)\n','10',[['for','逐项执行。'],['...','包含两端的范围。'],['..<','排除右端的范围。']],['1..<4是否包含4？','不包含','包含','只要循环体短就包含','区间形式决定终点是否参与。'],['累计1到5。','1...4','1...5','15'],['修复少算终点。','1...4','1..<4'],['独立累计1到3。','1...4','1...3','6'])
 ]],
 ['集合、函数与语义',[
 t('集合变换与只读原数据','用清楚的处理步骤筛选和累计。',[
 '数组保存有序数据，filter筛选元素，map转换元素，reduce把多项归并。先说明每一步做什么，比把全部写成一行但无法解释更重要。',
 '本例只累计正时长，保留原数组。闭包里的简写参数适合短规则，复杂逻辑应给参数命名或提取函数，让读者知道当前处理谁。',
 '手算筛选结果，再测试空数组与全部无效情况。集合处理正确不等于输入可信，正式接口仍要先处理缺失、类型和范围。'
 ],'let values=[10,-5,20]\nlet total=values.filter{$0>0}.reduce(0,+)\nprint(total)\n','30',[['filter','保留符合条件的元素。'],['reduce','把多项归并为结果。'],['闭包','在使用位置表达小规则。']],['filter主要做什么？','保留符合条件的原元素','总是排序','自动转换成JSON','筛选与映射的职责不同。'],['把最后20改为30。','[10,-5,20]','[10,-5,30]','40'],['修复筛选成了负时长。','filter{$0>0}','filter{$0<0}'],['统计5、0、15的有效时长。','[10,-5,20]','[5,0,15]','20']),
 t('guard与提前返回','把缺失路径从正常路径中清楚分开。',[
 'guard适合先检查进入后续逻辑的条件，不成立时必须离开当前作用域。这样正常路径可以直接使用已经取出的值，减少多层嵌套。',
 '本例Optional为nil时返回未知，有整数时转成文字。0是存在的值，应显示0而不是误判成缺失。',
 '先测试nil、0和正数，再检查提前返回覆盖的范围。guard不会自动校验全部业务，取出值之后仍可能需要范围或权限判断。'
 ],'func display(_ value:Int?)->String {\n guard let minutes=value else {return "未知"}\n return String(minutes)\n}\nprint(display(0))\n','0',[['guard','先检查条件并在失败时离开。'],['Optional','存在性与具体值分开。'],['return','明确退出当前函数。']],['Optional中的0属于缺失吗？','不是','是','只要用了guard就是','0是一个存在的数值。'],['显示25分钟。','display(0)','display(25)','25'],['修复把0当作缺失。','guard let minutes=value else','guard let minutes=value, minutes>0 else'],['独立验证nil返回未知。','display(0)','display(nil)','未知']),
 t('struct与值语义','修改副本时保留原记录。',[
 'struct通常采用值语义，赋值后从使用者角度看是各自的值。实现可以使用写时复制等优化，但不应因此把行为理解成普通共享引用。',
 '本例复制一条记录后修改副本分钟，原记录仍为25。字段若引用类对象，嵌套共享还需另行分析，值类型不自动让所有对象层都独立。',
 '分别输出原值和副本，核对变化。选择struct还是class取决于身份与共享需求，不是哪个关键字看起来更高级。'
 ],'struct Session {var minutes:Int}\nlet original=Session(minutes:25)\nvar draft=original\ndraft.minutes=40\nprint(original.minutes)\nprint(draft.minutes)\n','25\n40',[['struct','常用的值类型声明。'],['值语义','修改副本不改变原值的使用约定。'],['嵌套引用','仍可能共享类对象。']],['值类型内含类对象时一定全部深复制吗？','不一定','一定','只看字段名','需要逐层核对引用与值的关系。'],['把副本改为50。','draft.minutes=40','draft.minutes=50','25\n50'],['修复原始记录初值与约定不符。','Session(minutes:25)','Session(minutes:0)'],['用原始15分钟建立独立副本。','Session(minutes:25)','Session(minutes:15)','15\n40']),
 t('class与引用身份','分清两个变量和两个对象。',[
 'class采用引用语义，两个变量可以指向同一个对象。改其中一个引用看到的对象字段，另一个引用也会看到变化，这不等于复制失败。',
 '本例需要独立草稿，因此明确新建对象并复制分钟值。对象包含更复杂的引用字段时，还需要定义哪一层应该共享、哪一层应该独立。',
 '先运行独立对象，再改为直接赋值比较。长期对象关系还要考虑引用循环与生命周期，不能靠更换变量名称自动解决。'
 ],'final class Session {var minutes:Int;init(minutes:Int){self.minutes=minutes}}\nlet original=Session(minutes:25)\nlet draft=Session(minutes:original.minutes)\ndraft.minutes=40\nprint(original.minutes)\n','25',[['class','具有引用身份的对象类型。'],['init','建立对象。'],['共享引用','多个变量访问同一对象。']],['把类对象赋给新变量会自动深复制吗？','不会','会','只要用了let就会','赋值引用与新建对象不同。'],['把独立草稿时长改为50。','draft.minutes=40','draft.minutes=50','25'],['修复草稿直接共享原对象。','let draft=Session(minutes:original.minutes)','let draft=original'],['为原始15分钟建立独立草稿。','Session(minutes:25)','Session(minutes:15)','15'])
 ]],
 ['状态、协议与数据',[
 t('枚举关联值与穷尽switch','让状态携带自己需要的数据。',[
 '枚举可以表达互斥状态，并让每种状态携带对应信息。加载中没有成功数据，成功状态有结果，失败状态有原因，比多个独立布尔标记更不容易矛盾。',
 '本例逐一处理三种状态，从loaded中取出分钟。switch的覆盖检查有助于在新增状态时发现遗漏，但业务提示仍需要实际验证。',
 '分别构造加载、成功与失败，核对输出。不要在所有位置加一个吞掉任何变化的default，只为让编译器不再提醒。'
 ],'enum State {case loading;case loaded(Int);case failed(String)}\nlet state=State.loaded(25)\nswitch state {\ncase .loading: print("加载中")\ncase .loaded(let n): print(n)\ncase .failed(let reason): print(reason)\n}\n','25',[['switch','按实际变体处理。'],['关联值','状态携带相关数据。'],['穷尽','考虑全部已知情况。']],['多个独立布尔值一定不会产生矛盾状态吗？','不能保证','一定不会','只要名字有is就不会','状态类型应表达真实互斥关系。'],['展示40分钟的成功状态。','State.loaded(25)','State.loaded(40)','40'],['修复成功分支没有读取数据。','case .loaded(let n): print(n)','case .loaded: print("加载中")'],['为15分钟成功状态输出。','State.loaded(25)','State.loaded(15)','15']),
 t('协议与泛型约束','让调用方依赖需要的能力。',[
 '协议描述类型提供的能力，具体类型负责实现。泛型约束让函数在保留类型关系的同时使用这些能力，不必把所有对象转成一个宽泛容器再猜。',
 '本例Scored要求score方法，Practice给出实际分数。函数只借用这个行为约定，不需要知道对象内部所有字段。',
 '用第二种实现验证调用是否仍成立。签名符合不等于业务规则正确，测试仍需核对实际返回值与边界。'
 ],'protocol Scored {func score()->Int}\nstruct Practice:Scored {let points:Int;func score()->Int{return points}}\nfunc read<T:Scored>(_ task:T)->Int{return task.score()}\nprint(read(Practice(points:20)))\n','20',[['protocol','约定共同能力。'],['泛型约束','保留类型关系并限制可用行为。'],['实现','提供实际业务规则。']],['实现协议就自动获得正确算法吗？','不会','会','只要类型名短就会','行为约定与业务正确性需要分别验证。'],['读取30分任务。','points:20','points:30','30'],['修复实现写死0分。','return points','return 0'],['独立读取15分任务。','points:20','points:15','15']),
 t('throws与明确失败','不要把非法值伪装成正常结果。',[
 'throws声明函数可能失败，调用方用try进入对应处理。可预期的错误应该在合适边界说明原因，不是无论发生什么都显示保存成功。',
 '本例拒绝负时长，合法0仍通过。错误类型表达失败情况，do和catch决定如何给用户可理解反馈，而不是直接暴露全部内部堆栈。',
 '分别用负数、0和正数测试。不要把try?或强制try当作通用修复，它们会改变失败表达或在不满足假设时终止程序。'
 ],'enum InputError:Error {case negative}\nfunc validate(_ n:Int)throws->Int {if n<0 {throw InputError.negative};return n}\ndo {print(try validate(-1))} catch {print("不能为负")}\n','不能为负',[['throws','声明可能失败。'],['try','调用抛错操作。'],['catch','接手失败路径。']],['吞掉全部错误返回0有什么风险？','混淆失败和真实0','保证所有数据正确','自动修好存储','错误不应被伪造成合法业务值。'],['验证合法0。','validate(-1)','validate(0)','0'],['修复负数没有被拒绝。','if n<0','if n<-100'],['验证15分钟。','validate(-1)','validate(15)','15']),
 t('Codable与数据结构校验','把JSON解析和业务验证分开。',[
 'Codable帮助类型与编码格式之间转换，字段结构仍应与接口约定一致。解码成功只说明结构能够匹配，时长范围和权限不是自动完成。',
 '本例从内存JSON解码一条Session，不读取真实用户文件。UTF-8把文字变成数据，JSONDecoder按类型产生记录，再由调用方继续检查业务。',
 '测试缺失字段、错误类型和非法数值，分别解释结果。接口变化需要版本和兼容策略，不能把解码失败统一归咎于学生操作。'
 ],'import Foundation\nstruct Session:Codable {let minutes:Int}\nlet data=Data(#"{"minutes":25}"#.utf8)\ndo {let value=try JSONDecoder().decode(Session.self,from:data);print(value.minutes)} catch {print("数据无效")}\n','25',[['JSONDecoder','按类型解码JSON。'],['Codable','声明可编码与解码的类型。'],['业务验证','结构正确后仍需检查含义。']],['解码成功是否证明时长范围一定有效？','不能证明','已经证明','只要字段是Int就证明','解码成功说明输入能转换成声明的字段类型。−5 也是可解码的整数，却未必是有效学习时长。程序还需按业务规定检查允许的取值范围。'],['把JSON时长改为40。','minutes\":25','minutes\":40','40'],['修复JSON字段名不匹配。','minutes\":25','minute\":25'],['独立解码0分钟。','minutes\":25','minutes\":0','0'])
 ]],
 ['异步与独立应用',[
 t('async与await调用边界','区分异步能力和实际并发。',[
 'async表示函数可以参与异步调用，await标出可能挂起的位置。它不保证一定创建新线程，也不代表一个立即返回函数已经完成真实网络请求。',
 '本例使用异步入口调用读取函数，只演示语言边界。保存带@main代码时按课程说明使用parse-as-library编译，避免与顶层入口规则冲突。',
 '真实异步服务还需要取消、错误与线程或Actor隔离。先理解调用关系，再进入Task与结构化并发专题，不用一个修饰词宣称全部并发安全。'
 ],'func readMinutes() async -> Int {return 25}\n@main struct LessonApp {\n static func main() async {print(await readMinutes())}\n}\n','25',[['async','可参与异步调用。'],['await','标记可能挂起的调用。'],['@main','明确程序入口类型。']],['async一定代表后台新线程吗？','不一定','一定','只要返回Int就一定','异步调用与线程调度不同。'],['读取40分钟。','return 25','return 40','40'],['修复调用名称不一致。','await readMinutes()','await readMinute()'],['独立读取15分钟。','return 25','return 15','15']),
 t('综合：只累计实际完成的记录','组合值类型、筛选与边界测试。',[
 '现在把记录类型、集合操作和统计规则组合起来。已完成与正时长同时满足才计入，计划中的40分钟不能算成实际学习。',
 '本例保持原记录不变，通过filter和reduce计算结果。输出是一个可核对的小统计，没有自动连接账号、云存储或手机界面。',
 '独立题换数据并测试空数组、0与全未完成。把真实运行过程记录下来，再将同样逻辑放到应用中，界面好看不能代替规则验证。'
 ],'struct Session {let minutes:Int;let done:Bool}\nlet items=[Session(minutes:25,done:true),Session(minutes:40,done:false),Session(minutes:-5,done:true)]\nlet total=items.filter{$0.done && $0.minutes>0}.reduce(0){$0+$1.minutes}\nprint(total)\n','25',[['filter','保留真实有效记录。'],['reduce','累计结果。'],['值类型','表达记录的字段事实。']],['未完成时长应该计入已学吗？','不应该','应该','只要字段存在就应该','统计定义应符合真实学习事实。'],['把完成时长改为35。','minutes:25,done:true','minutes:35,done:true','35'],['修复未检查完成标记。','$0.done && $0.minutes>0','$0.minutes>0'],['用15分钟完成记录验证。','minutes:25,done:true','minutes:15,done:true','15'])
 ]]
],{category:'移动开发',prerequisiteIds:[]});
const dartCode=(body,helpers='')=>helpers+'\nvoid main(){\n'+body+'\n}\n';
const dart=s('dart','Dart','掌握空安全、集合、对象、Future与Stream，为Flutter实操做准备。','main.dart','安装Dart3或使用Flutter附带的Dart，保存main.dart后执行dart run main.dart。各课为完整独立示例；语言运行结果不是手机界面预览。','https://dart.dev/language',[
 ['类型、空与集合',[
 t('var、final与const','区分推断类型、单次赋值和编译期常量。',[
 'var让编译器从初值推断类型，不表示之后可以随意更换类型。final限制绑定只赋值一次，const还要求值符合编译期常量规则。',
 '本例课程名不变，分钟数可以增加。final保存可变对象时，对象内部仍可能修改，所以不能把final一律解释成深度不可变。',
 '先改数据再尝试修改绑定，观察类型检查。需要变化的状态和稳定配置应分别表达，避免为了省心把所有东西都写成dynamic。'
 ],dartCode('final course="Java";\nvar minutes=20;\nminutes+=5;\nprint("$course:$minutes");'),'Java:25',[['print','输出当前值。'],['final','绑定只赋值一次。'],['const','编译期常量。']],['var意味着可以随意换成其他类型吗？','不是','是','只要第一次是整数就可以','推断后的静态类型仍然存在。'],['把初始分钟改为30。','minutes=20','minutes=30','Java:35'],['修复需要修改的分钟误用final。','var minutes','final minutes'],['显示Rust课程的同样计算。','course="Java"','course="Rust"','Rust:25']),
 t('空安全与默认值','缺失必须在类型和控制流中被考虑。',[
 'Dart的可空类型用问号表示，String和String?接受的值不同。安全调用和缺省运算帮助处理缺失，但不能替业务猜测真正不存在的数据。',
 '本例缺失标题长度显示0，存在空字符串也是0，但事实不同。若后续需要判断是否填过标题，应保留原来的可空状态，而不是只保存长度。',
 '分别试null、空串和普通文字，避免到处加非空断言。断言只能要求一个假设成立，假设错误时仍会失败，并不增加数据可靠性。'
 ],dartCode('String? title=null;\nprint(title?.length ?? 0);'),'0',[['print','显示处理后的值。'],['String?','可能缺失的字符串。'],['??','缺失时才使用备用值。']],['使用!就自动修复了缺失吗？','没有','已经修复','只要在Flutter里就修复','断言存在与实际存在不是一回事。'],['把标题改为Code。','title=null','title="Code"','4'],['修复缺失默认值错误。','?? 0','?? 100'],['用Rust验证长度。','title=null','title="Rust"','4']),
 t('条件与范围边界','让等于门槛时的行为明确。',[
 'if根据布尔条件选择分支，条件表达式也可以产生值。满60分通过意味着包含等号，不能只试一个远离边界的正常输入。',
 '本例根据分数生成说明。真实成绩还要先限制允许范围，若输入超过100，不应因为>=60就直接当作一份合法成绩。',
 '先测试59、60与61，再补超范围情况。逻辑组合时用括号说明关系，不要把只满足其中一项的记录误判成全部条件满足。'
 ],dartCode('final score=60;\nprint(score>=60 ? "通过" : "继续");'),'通过',[['print','展示条件结果。'],['>=','包含相等边界。'],['布尔条件','决定进入哪条路径。']],['满10次包含10时用什么比较？','>=10','>10','<10','边界属于哪一侧要先由业务确定。'],['用59分验证继续。','score=60','score=59','继续'],['修复排除了60分。','score>=60','score>60'],['用75分验证通过。','score=60','score=75','通过']),
 t('List复制与可修改对象','新变量不一定对应新容器。',[
 'List保存有序元素，final只限制变量绑定，不阻止列表本身执行add等修改。需要独立草稿时应明确复制容器，而不是仅换一个变量名。',
 '本例用List.of复制后修改草稿，原列表仍是10与20。若元素是类对象，容器复制仍可能共享元素，是否需要深层独立要继续核对。',
 '分别输出原表和草稿，再测试嵌套对象。不要把const列表与普通final列表混为一谈，它们允许的修改行为不同。'
 ],dartCode('final original=<int>[10,20];\nfinal draft=List<int>.of(original);\ndraft[0]=99;\nprint(original);'),'[10, 20]',[['List','有序集合类型。'],['List.of','建立新的容器。'],['浅复制','元素对象可能仍共享。']],['final列表就一定不能增加元素吗？','不一定','一定','只要名称大写就一定','绑定限制与对象可变性不同。'],['把草稿首项改为88。','draft[0]=99','draft[0]=88','[10, 20]'],['修复草稿共享原容器。','List<int>.of(original)','original'],['独立使用5与15作为原清单。','<int>[10,20]','<int>[5,15]','[5, 15]'])
 ]],
 ['函数、对象与数据',[
 t('集合if与for','把列表构造规则写在结构中。',[
 'Dart集合语法可以在创建清单时包含条件和循环，适合按数据生成一组内容。它描述的是构造规则，不是让所有业务都必须写成一个大表达式。',
 '本例筛选正时长并翻倍。保留原输入不修改，输出顺序跟随遍历顺序；如果业务需要排序，要另外明确写出。',
 '先手算筛选，再核对转换结果。空输入应自然得到空清单，复杂逻辑可以提取函数，避免为了简短而失去可读性。'
 ],dartCode('final values=[10,-5,20];\nfinal result=[for(final n in values) if(n>0) n*2];\nprint(result);'),'[20, 40]',[['for','遍历输入构造结果。'],['集合if','有条件地加入元素。'],['原数据','处理时保留的输入事实。']],['过滤后结果会自动按大小排序吗？','不会','会','只要结果都是整数就会','筛选、转换与排序职责不同。'],['把倍数改为3。','n*2','n*3','[30, 60]'],['修复只保留负时长。','if(n>0)','if(n<0)'],['独立处理5、0、15。','[10,-5,20]','[5,0,15]','[10, 30]']),
 t('命名参数与required','让函数输入约定清楚。',[
 '命名参数让调用更容易读懂，required表示必须显式提供该参数。非空类型与必须传入是相关但不同的约束，需要在签名中分别表达。',
 '本例计算剩余分钟，done有默认0，goal必须提供。返回值再由调用方显示，避免把通用规则和某一种界面文案绑死。',
 '测试未开始、完成和超过目标，核对结果不为负。默认值不代表非法输入也该悄悄改成0，业务边界仍需检查。'
 ],dartCode('print(remaining(goal:30,done:18));','int remaining({required int goal,int done=0})=>goal>done?goal-done:0;'),'12',[['remaining','职责明确的计算函数。'],['required','要求命名参数必须提供。'],['默认值','缺省时采用的明确规则。']],['required主要表示什么？','调用时必须提供参数','数值必须大于100','函数一定异步','输入是否必填与业务范围不同。'],['把已完成改为20。','done:18','done:20','10'],['修复计算方向相反。','goal-done','done-goal'],['用目标20与完成8验证。','goal:30,done:18','goal:20,done:8','12']),
 t('类、构造与getter','让对象从建立时就满足规则。',[
 '类可以把状态与行为组织在一起，构造器负责有效初值。final字段限制后续重新赋值，但非法初值仍需在构造边界拒绝。',
 '本例时长必须非负，getter提供两倍分钟的派生值。getter不意味着免费计算，复杂派生逻辑仍要考虑成本与可读性。',
 '测试0、正数和负数，确保失败有清楚原因。不要仅用开发期assert保护正式业务规则，因为断言在不同运行模式下可能被关闭。'
 ],dartCode('final session=Session(25);\nprint(session.doubled);','class Session{final int minutes;Session(this.minutes){if(minutes<0)throw ArgumentError("不能为负");}int get doubled=>minutes*2;}'),'50',[['class','组织对象状态与行为。'],['getter','按属性形式读取派生结果。'],['ArgumentError','输入不符合约定。']],['正式输入约束可以只靠assert吗？','不应，断言可能关闭','可以','只要是移动端就可以','业务规则需要可靠的运行时边界。'],['建立15分钟对象。','Session(25)','Session(15)','30'],['修复getter计算错为加法。','minutes*2','minutes+2'],['独立建立40分钟对象。','Session(25)','Session(40)','80']),
 t('接口能力与implements','依赖行为契约，而不是猜具体类型。',[
 '调用方通常只需要某种能力，例如读取分数，不需要知道对象所有内部字段。abstract class与implements可以表达这种契约和实现关系。',
 '本例Reading实现Scored，再通过接口类型调用。接口规定方法形状，不会自动替你生成正确算法，实际分数仍由实现决定。',
 '增加第二种实现，检查调用方是否仍清楚。不要为了形式给每个小类都加一层空接口，确有替换或协作需要时再使用。'
 ],dartCode('final Scored task=Reading(15);\nprint(task.score());','abstract class Scored{int score();}\nclass Reading implements Scored{final int points;Reading(this.points);@override int score()=>points;}'),'15',[['implements','实现能力契约。'],['abstract class','声明共同接口。'],['score','调用方需要的行为。']],['实现接口就自动得到正确业务结果吗？','不会','会','只要加override就会','结构检查与业务正确性需要分别验证。'],['读取20分任务。','Reading(15)','Reading(20)','20'],['修复实现返回固定0。','score()=>points','score()=>0'],['独立读取30分任务。','Reading(15)','Reading(30)','30']),
 t('JSON与动态数据边界','解析之后继续核对结构和类型。',[
 'jsonDecode得到动态值，合法JSON可以是对象、数组或数字。把返回值直接强转成需要的结构，可能把外部数据问题拖到更深处才报错。',
 '本例先检查对象结构，再检查minutes是非负整数。语法解析、类型检查和业务约束分别发生，任一步失败都不能继续假装保存成功。',
 '测试负数、文字数字、缺少字段与数组根节点。移动端也不能信任远端所有字段永远不变，应提供可解释的失败状态。'
 ],'import "dart:convert";\nvoid main(){\n final data=jsonDecode(\'{"minutes":25}\');\n if(data is! Map<String,dynamic>){print("结构无效");return;}\n final n=data["minutes"];\n print(n is int && n>=0 ? n : "时长无效");\n}\n','25',[['jsonDecode','把JSON文字解析成值。'],['is','先检查动态值的类型。'],['边界校验','确认范围与业务结构。']],['JSON能解析就能直接信任字段吗？','不能','能','只要来自网址就能','外部结构与值都需校验。'],['把输入改为40分钟。','"minutes":25','"minutes":40','40'],['修复字段名不匹配。','"minutes":25','"minute":25'],['独立验证合法0。','"minutes":25','"minutes":0','0'])
 ]],
 ['异步与独立应用',[
 t('Future、await与失败处理','等待结果时保留成功与错误路径。',[
 'Future表示未来的结果，async函数返回Future，await组织对结果的依赖。等待不等于阻塞全部界面，更不意味着自动在新隔离区执行复杂计算。',
 '本例读取时长并明确拒绝负数，catch显示对应反馈。这里只用确定性函数理解调用，不假装已经连接真实服务器。',
 '先测正数、0和负数，再考虑超时和取消。界面结束后仍可能有结果回来，Flutter中还需核对生命周期，不能无条件更新已销毁界面。'
 ],'Future<int> readMinutes(int n)async{if(n<0)throw ArgumentError("无效");return n;}\nFuture<void> main()async{try{print(await readMinutes(-1));}catch(e){print("时长无效");}}\n','时长无效',[['Future','未来完成的结果。'],['await','等待依赖结果。'],['catch','接手失败反馈。']],['async一定把重计算放到新隔离区吗？','不一定','一定','只要返回整数就一定','异步等待与并行计算不同。'],['读取25分钟。','readMinutes(-1)','readMinutes(25)','25'],['修复负数没有被拒绝。','if(n<0)','if(n<-100)'],['独立读取合法0。','readMinutes(-1)','readMinutes(0)','0']),
 t('Stream与连续事件','区分一个未来结果和一串事件。',[
 'Future通常表示单次结果，Stream表示随时间到来的多个事件。监听者需要考虑错误、结束和取消，不能把所有持续订阅都留到应用退出。',
 '本例用内存数据建立Stream，再通过await for累计。它不连接真实设备或网络，只帮助理解事件按序被消费的过程。',
 '测试空流和提前停止，观察结果。真实界面中的订阅应有明确拥有者，在组件结束时清理，避免重复监听和旧事件继续修改状态。'
 ],'Future<void> main()async{\n final values=Stream<int>.fromIterable([10,20]);\n var total=0;\n await for(final n in values){total+=n;}\n print(total);\n}\n','30',[['Stream','一串异步事件。'],['await for','按事件消费流。'],['订阅取消','结束不再需要的持续工作。']],['离开界面后不需要的订阅应如何处理？','按生命周期取消','一直保留直到手机关机','只隐藏文字','持续工作必须有明确结束时机。'],['把第二个事件改为30。','[10,20]','[10,30]','40'],['修复每个事件前重置总量。','total+=n;','total=0;total+=n;'],['独立累计5与15事件。','[10,20]','[5,15]','20']),
 t('Record与命名结果','用轻量结构返回几项相关数据。',[
 'Dart3的Record可以组合固定形状的几个值，适合函数临时返回多个相关结果。命名字段让调用方更容易看清每一项含义，而不是猜第一个数字代表什么。',
 '本例把课程名与分钟组织成一个命名记录。它不是有共享身份的可变业务对象，是否需要类、方法和长期演化仍取决于领域需求。',
 '先读取各字段，再改变结构观察类型检查。不要为复杂长期实体强行用匿名小记录替代全部模型，也不要把记录内的对象引用误当自动深复制。'
 ],dartCode('final session=(course:"Java",minutes:25);\nprint(session.course);\nprint(session.minutes);'),'Java\n25',[['print','展示命名记录字段。'],['Record','固定形状的轻量组合值。'],['命名字段','让含义不依赖位置猜测。']],['Record适合无条件替代所有复杂业务类吗？','不适合，按职责选择','适合','只要字段少于10就适合','结构便利与长期领域模型是不同考虑。'],['把分钟改为40。','minutes:25','minutes:40','Java\n40'],['修复读取了不存在的字段。','session.minutes','session.minute'],['为Rust15分钟建立记录。','course:"Java",minutes:25','course:"Rust",minutes:15','Rust\n15']),
 t('综合：有效学习清单','把记录模型与统计规则组合成可检验程序。',[
 '学习清单需要同时保留完成状态和分钟。只有已完成且时长为正才计入统计，显示一个总数之前应能说清每条记录为何被计入或排除。',
 '本例用where筛选，再fold累计，不修改原记录。结果是一个语言实验，不等于已经有手机界面或账号同步。',
 '独立题换数据并测试空清单、0和全未完成。下一门Flutter会把类似逻辑连接到可操作界面，先保证规则在没有界面时也能解释清楚。'
 ],dartCode('final items=[Session(25,true),Session(40,false),Session(-5,true)];\nfinal total=items.where((x)=>x.done&&x.minutes>0).fold<int>(0,(sum,x)=>sum+x.minutes);\nprint(total);','class Session{final int minutes;final bool done;Session(this.minutes,this.done);}'),'25',[['where','筛选符合条件的记录。'],['fold','累积指定结果。'],['模型','组织每条学习事实。']],['计划40分钟应直接计入已学吗？','不应，还需完成事实','应','只要记录存在就应','先确定要统计“计划”还是“已经完成”。40 分钟是计划量，必须有符合规则的完成记录才进入已学合计。若实际只完成 15 分钟并有记录，就应按题目的实际时长口径计数。'],['把完成记录改为35。','Session(25,true)','Session(35,true)','35'],['修复忽略完成状态。','x.done&&x.minutes>0','x.minutes>0'],['用完成15分钟验证。','Session(25,true)','Session(15,true)','15'])
 ]]
],{category:'移动开发',prerequisiteIds:[]});
const flutterPage=(body,helpers='')=>'import "package:flutter/material.dart";\n'+helpers+'\nvoid main()=>runApp(const StudyApp());\nclass StudyApp extends StatelessWidget{\n const StudyApp({super.key});\n @override Widget build(BuildContext context)=>MaterialApp(home:Scaffold(appBar:AppBar(title:const Text("学习清单")),body:Builder(builder:(context)=>'+body+')));\n}\n';
const flutterState=(body,fields)=>'import "package:flutter/material.dart";\nvoid main()=>runApp(const StudyApp());\nclass StudyApp extends StatefulWidget{const StudyApp({super.key});@override State<StudyApp> createState()=>_StudyState();}\nclass _StudyState extends State<StudyApp>{\n'+fields+'\n@override Widget build(BuildContext context)=>MaterialApp(home:Scaffold(appBar:AppBar(title:const Text("学习清单")),body:Builder(builder:(context)=>'+body+')));\n}\n';
const flutter=s('flutter','Flutter','把Dart逻辑连接到可操作界面，完成输入、清单、导航与状态反馈。','main.dart','先完成Dart与基本编程。安装Flutter当前稳定版并执行flutter doctor，运行flutter create study_demo，把示例替换lib/main.dart，再用flutter run在本机Web或模拟器运行。网页不会伪装成Flutter执行器；目标平台还需对应SDK。','https://docs.flutter.dev/learn/pathway',[
 ['界面与布局',[
 t('Widget与声明式界面','描述当前应显示什么，而非保存旧屏幕。',[
 'Flutter用Widget描述界面配置，build可以被多次调用。它应根据当前数据快速返回描述，不应在每次构建中随意写文件、发请求或重复建立订阅。',
 '本例使用MaterialApp、Scaffold和Text建立完整页面。Widget并不是长期保存的像素截图，布局与渲染还由框架的其他对象负责。',
 '先在自己的Flutter项目中运行，再修改文案观察热重载。看到一张页面不等于所有平台都已经测试，Web、Android与iOS还需要分别验证。'
 ],flutterPage('const Center(child:Text("今天学一个知识点"))'),'出现学习清单页面，中央显示今天学一个知识点。',[['Text','表达当前文字内容。'],['Widget','界面配置描述。'],['build','根据当前状态生成描述。']],['build每次运行都适合无条件请求网络吗？','不适合，应按生命周期组织','适合','只要请求快就适合','构建应保持轻量且避免重复副作用。'],['把中央文字改为先理解再动手。','今天学一个知识点','先理解再动手','中央显示新的学习提醒。'],['修复正文意外为空。','Text("今天学一个知识点")','Text("")'],['制作复习页面的主提示。','今天学一个知识点','用一道题检验理解','中央清楚显示复习提示。']),
 t('约束、Row与Expanded','让布局在可用空间内分配。',[
 'Flutter布局的核心是父层给约束、子层决定尺寸、父层定位。不能只凭CSS经验为每个子组件写一个超大固定宽度，布局必须符合约束关系。',
 '本例在Row中用Expanded分配两张卡的宽度，再用Padding留下呼吸空间。Expanded应放在合适的Flex结构中，不是任意位置都能用。',
 '缩小窗口并放大文字，检查是否出现溢出提示。长内容应允许换行或滚动，不用裁切错误区域来掩盖实际操作不可用。'
 ],flutterPage('Padding(padding:const EdgeInsets.all(24),child:Row(children:[Expanded(child:Card(child:Padding(padding:const EdgeInsets.all(16),child:Text("Java课程")))),Expanded(child:Card(child:Padding(padding:const EdgeInsets.all(16),child:Text("Rust课程"))))]))'),'两张卡在可用宽度内分配空间，长文字不应横向溢出。',[['Expanded','在Flex主轴中分配剩余空间。'],['约束','父层允许子层使用的尺寸范围。'],['Padding','留出明确内部间距。']],['Expanded适合无条件放在任何父组件下吗？','不适合，需要正确Flex关系','适合','只看卡片颜色','布局组件需要满足其父子约定。'],['把卡片留白从16改为20。','EdgeInsets.all(16)','EdgeInsets.all(20)','两张卡内边距为20并在窄屏检查。'],['修复外侧留白被放大到1000。','EdgeInsets.all(24)','EdgeInsets.all(1000)'],['把两张课程卡换成复习主题。','Java课程','Java复习','复习卡仍按约束分配空间。']),
 t('LayoutBuilder与响应式列数','根据实际容器宽度安排内容。',[
 '响应式布局应该依据组件实际可用空间，而不总是假定拥有整个屏幕。LayoutBuilder提供父约束，适合让内容区决定自己的列数。',
 '本例在600以下使用一列，否则三列。GridView提供滚动，不需要把所有卡片硬压进一个固定高度的Column。',
 '分别检查断点前后和文字缩放。跨平台适配还涉及输入方式和安全区域，不能只通过一张手机尺寸截图就宣称全面适配。'
 ],flutterPage('LayoutBuilder(builder:(context,constraints){final columns=constraints.maxWidth<600?1:3;return GridView.count(crossAxisCount:columns,children:const [Card(child:Center(child:Text("Java"))),Card(child:Center(child:Text("Rust"))),Card(child:Center(child:Text("Python")))]);})'),'小于600宽度为一列，宽屏三列且可以滚动。',[['LayoutBuilder','读取当前父约束。'],['GridView','可滚动网格。'],['断点','布局规则变化的条件。']],['组件适配应总是假设拥有整屏宽度吗？','不应该','应该','只要是手机就应该','布局应以真实父约束为依据。'],['把断点改为700。','maxWidth<600','maxWidth<700','700以下使用一列。'],['修复宽度分支反了。','maxWidth<600?1:3','maxWidth<600?3:1'],['为更紧凑容器设置480断点。','maxWidth<600','maxWidth<480','480以下使用一列。'])
 ]],
 ['输入与状态',[
 t('StatefulWidget与setState','让界面变化来自清楚的状态更新。',[
 '状态放在State对象中，setState通知框架需要根据新数据重新构建。它不把数据自动存进账号，也不是让任何异步操作都变安全的万能入口。',
 '本例按钮点击后次数增加，Text读取同一份count。只改变普通字段却没有对应更新通知，界面可能继续显示旧值。',
 '先连续点击，再热重载并观察状态。热重载、重新启动与持久化是不同过程，不能因为开发时次数保留就以为关闭应用后永远存在。'
 ],flutterState('Center(child:Column(mainAxisSize:MainAxisSize.min,children:[Text("$count次"),ElevatedButton(onPressed:()=>setState(()=>count++),child:const Text("完成一次"))]))','int count=0;'),'初始0次，点击后递增显示。',[['setState','通知框架重建当前状态界面。'],['State','保存组件实例状态。'],['持久化','需另行设计长期保存。']],['setState会自动把计数保存到服务器吗？','不会','会','只要接入网络就会','界面状态与账号存储是不同能力。'],['把初始次数改为3。','int count=0','int count=3','初始3次，点击仍递增。'],['修复没有通知界面更新。','()=>setState(()=>count++)','()=>count++'],['建立从10开始的练习记录。','int count=0','int count=10','初始10次，可继续增加。']),
 t('TextEditingController与dispose','输入控制器也有生命周期。',[
 '文本控制器提供当前文本和编辑控制能力，适合需要读取或管理输入状态的场景。创建后应在组件结束时dispose，不要在每次build里重新建立。',
 '本例在State字段中持有控制器，输入变化更新可见目标。控制器与另一个独立文本副本需要保持关系清楚，避免互相循环覆盖。',
 '输入中文、空串和长文本，离开页面再回来检查。释放资源不是把用户笔记随意清空，数据保存与控制器结束仍是两项设计。'
 ],flutterState('Padding(padding:const EdgeInsets.all(24),child:Column(children:[TextField(controller:controller,decoration:const InputDecoration(labelText:"学习目标"),onChanged:(value)=>setState(()=>goal=value)),Text(goal)]))','final controller=TextEditingController();\nString goal="";\n@override void dispose(){controller.dispose();super.dispose();}'),'输入变化时目标文本同步显示，结束时释放控制器。',[['TextEditingController','管理文本编辑状态。'],['dispose','释放当前实例资源。'],['生命周期','建立、使用与结束的边界。']],['控制器适合在每次build里重新创建吗？','不适合','适合','只要没有初始文字就适合','资源应该有明确拥有者与生命周期。'],['把标签改为复习目标。','学习目标','复习目标','输入框有复习目标标签，仍可同步。'],['修复未释放控制器。','controller.dispose();',''],['把标签改为项目目标。','学习目标','项目目标','项目目标可编辑并同步显示。']),
 t('Form与可解释校验','验证不通过时保留输入并说明原因。',[
 '表单校验应帮助用户修正问题，不是点按钮后什么都不发生。Form和TextFormField可以组织字段验证，错误说明要贴近输入含义。',
 '本例拒绝空目标，成功只记录在当前页面。表单通过不代表服务器已保存，也不能代替后端权限和输入校验。',
 '测试空串、全空格和正常中文，确认错误后输入不丢失。成功反馈应对应真实发生的步骤，不把“校验通过”说成“账号已同步”。'
 ],flutterState('Padding(padding:const EdgeInsets.all(24),child:Form(key:formKey,child:Column(children:[TextFormField(decoration:const InputDecoration(labelText:"目标"),validator:(value)=>(value==null||value.trim().isEmpty)?"请填写目标":null),ElevatedButton(onPressed:(){if(formKey.currentState?.validate()??false){setState(()=>message="已在本页记录");}},child:const Text("检查目标")),Text(message)])))','final formKey=GlobalKey<FormState>();\nString message="";'),'空目标出现提示，合法目标显示已在本页记录。',[['Form','组织字段校验。'],['validator','返回错误说明或null。'],['反馈','准确说明当前操作结果。']],['表单验证通过等于服务器保存成功吗？','不等于','等于','只要按钮变色就等于','验证、发送和持久化分别需要证据。'],['把空值提示改为先写一个小目标。','请填写目标','先写一个小目标','空输入显示更具体提示。'],['修复全空格也被放行。','value.trim().isEmpty','value.isEmpty'],['把成功反馈改为目标校验通过。','已在本页记录','目标校验通过','成功只说明校验，不虚构同步。']),
 t('ListView与稳定Key','让长清单可滚动且项目身份清楚。',[
 'ListView.builder按需要构建清单项目，适合较长列表。Key用于帮助框架识别项目身份，记录id通常比当前下标或重复名称更稳定。',
 '本例使用命名Record保存id和课程名，再按id提供ValueKey。只显示几条数据也应保留身份设计，为后续插入、重排和项目状态做好正确基础。',
 '改变顺序并放大字体，检查项目是否仍对应自身。列表性能还要结合真实数量测量，不把使用builder当作已经完成全部优化。'
 ],flutterPage('ListView.builder(itemCount:items.length,itemBuilder:(context,index){final item=items[index];return ListTile(key:ValueKey(item.id),title:Text(item.name));})','const items=[(id:1,name:"Java"),(id:2,name:"Rust"),(id:3,name:"Python")];'),'三条课程可滚动，使用稳定id作为Key。',[['ListView','可滚动列表。'],['ValueKey','以稳定值表达项目身份。'],['Record','本例的轻量课程资料。']],['可重排列表应该优先用什么Key？','稳定记录id','每次生成的随机值','全部使用同一值','身份应跟随记录而非当前位置。'],['把第二门课程改为SQL。','name:"Rust"','name:"SQL"','第二项为SQL且id不变。'],['修复所有项目用相同Key。','ValueKey(item.id)','const ValueKey(1)'],['把第一门改为复习任务。','name:"Java"','name:"Java复习"','清单显示复习任务，身份仍稳定。'])
 ]],
 ['异步、导航与完整应用',[
 t('FutureBuilder与完整等待状态','别在每次build里重新请求。',[
 '异步数据需要加载、失败与成功三条路径。FutureBuilder根据当前状态构建界面，但Future来源应按生命周期管理，不要每次build都创建一个新请求。',
 '本例在initState中建立本地Future，完成后显示两门课程。它没有访问真实服务器，只用于验证异步界面流程，不把演示数据当在线教材库。',
 '实际请求还需取消、过期结果和重试设计。组件结束后仍可能有结果回来，手动更新State时需要核对mounted等生命周期边界。'
 ],flutterState('FutureBuilder<List<String>>(future:courses,builder:(context,snapshot){if(snapshot.hasError)return const Text("读取失败");if(snapshot.connectionState!=ConnectionState.done)return const Center(child:CircularProgressIndicator());final values=snapshot.data??[];return ListView(children:values.map((name)=>ListTile(title:Text(name))).toList());})','late final Future<List<String>> courses;\n@override void initState(){super.initState();courses=Future.value(["Java","Rust"]);}'),'等待时有反馈，完成后显示Java与Rust。',[['FutureBuilder','根据异步状态构建界面。'],['initState','建立当前实例所需的初始工作。'],['hasError','明确失败路径。']],['Future适合无条件在每次build中重新创建吗？','不适合','适合','只要网络快就适合','重复重建不能变成重复请求的来源。'],['把演示第二门课改为Python。','["Java","Rust"]','["Java","Python"]','完成后显示Java和Python。'],['修复Future返回空清单。','["Java","Rust"]','<String>[]'],['用SQL与Rust作为演示数据。','["Java","Rust"]','["SQL","Rust"]','显示SQL与Rust。']),
 t('Navigator与正确上下文','让导航操作发生在对应导航树内。',[
 'Navigator管理页面栈，push进入新页，pop返回前页。调用所用的BuildContext需要位于相应导航器之下，不能拿MaterialApp外层上下文随意导航。',
 '本例在页面内部Builder提供的上下文发起跳转，目标页自带返回入口。页面内容并没有因此自动保存，学习状态是否保留仍需明确数据拥有者。',
 '反复进入和返回，检查焦点、状态与返回路径。需要网页深链接等能力时再选择合适路由方案，不把一个push例子宣称为完整跨平台路由系统。'
 ],flutterPage('Center(child:ElevatedButton(onPressed:()=>Navigator.of(context).push(MaterialPageRoute<void>(builder:(_)=>Scaffold(appBar:AppBar(title:const Text("知识点")),body:const Center(child:Text("变量讲解"))))),child:const Text("进入知识点")))'),'按钮进入变量讲解页，可通过应用返回入口回到清单。',[['Navigator','管理页面栈。'],['BuildContext','查找对应祖先能力的位置。'],['MaterialPageRoute','本例的页面切换。']],['任何位置拿到的context都一定能找到目标Navigator吗？','不一定','一定','只要变量叫context就一定','上下文所属树位置决定能找到的祖先。'],['将目标讲解改为函数。','变量讲解','函数讲解','进入后显示函数讲解。'],['修复按钮跳到了空正文。','Text("变量讲解")','Text("")'],['为数组知识点设置目标内容。','变量讲解','数组讲解','可进入数组讲解再返回。']),
 t('主题与系统文字缩放','让风格一致，也让内容可读。',[
 '主题集中表达颜色、文字和组件风格，减少每个角落手写不一致常量。主题只是基础，实际对比、焦点和触控尺寸仍需要在界面中检查。',
 '本例用同一色彩种子生成Material主题，卡片和按钮遵循统一规则。文字应尊重用户缩放，不应为了固定截图高度把所有内容裁掉。',
 '分别测试亮暗环境与大字号，检查长内容是否可读。颜色不应成为唯一状态线索，完成与错误也需要文字或图标说明。'
 ],flutterPage('const Padding(padding:EdgeInsets.all(24),child:Card(child:Padding(padding:EdgeInsets.all(20),child:Text("理解后再做一道题"))))').replace('MaterialApp(','MaterialApp(theme:ThemeData(colorSchemeSeed:Colors.blue,useMaterial3:true),'),'统一蓝色种子主题，卡片文字能随系统设置缩放。',[['ThemeData','集中管理主题。'],['色彩种子','统一组件配色基础。'],['文字缩放','尊重用户阅读需求。']],['颜色应该成为完成与错误的唯一线索吗？','不应该','应该','只要颜色够亮就应该','状态应有多种清楚的可辨认反馈。'],['把色彩种子改为teal。','Colors.blue','Colors.teal','主题采用teal种子并核对对比。'],['修复主题种子误为过浅颜色。','Colors.blue','Colors.white'],['制作indigo种子主题。','Colors.blue','Colors.indigo','主题一致并保留清楚文字。']),
 t('隐式动画与减少动态偏好','让反馈服务于理解，不干扰操作。',[
 'AnimatedContainer等隐式动画把属性变化平滑呈现，但状态本身仍由程序决定。动画不应该遮住主任务，也不能让用户必须追逐移动的按钮。',
 '本例切换卡片高度，并按系统disableAnimations偏好关闭过渡。先完成没有动画也能理解的反馈，再添加短而克制的变化。',
 '连续点击、减少动态与大字号都要检查。动画流畅需要实际设备测量，不能只凭代码里写了duration就宣称高级或不卡顿。'
 ],flutterState('Center(child:Column(mainAxisSize:MainAxisSize.min,children:[AnimatedContainer(duration:MediaQuery.of(context).disableAnimations?Duration.zero:const Duration(milliseconds:180),height:expanded?140:80,width:220,color:Colors.blue.shade50,child:const Center(child:Text("知识卡片"))),TextButton(onPressed:()=>setState(()=>expanded=!expanded),child:const Text("展开或收起"))]))','bool expanded=false;'),'卡片可展开收起，减少动态偏好下不播放过渡。',[['AnimatedContainer','属性变化的隐式过渡。'],['duration','过渡时长。'],['disableAnimations','用户减少动态的偏好。']],['写了动画时长就能证明所有设备流畅吗？','不能','能','只要小于200毫秒就能','流畅度和可用性需要真实测试。'],['把普通过渡改为120毫秒。','milliseconds:180','milliseconds:120','普通过渡120ms，偏好下仍为零。'],['修复点击没有切换展开状态。','expanded=!expanded','expanded=expanded'],['为更从容的卡片使用220毫秒。','milliseconds:180','milliseconds:220','普通过渡220ms且保留简化路径。']),
 t('综合：可操作的学习清单','让选择、完成与统计来自同一份状态。',[
 '把布局、清单、交互与派生统计组合成一个小应用。每项用稳定id识别，已完成集合是事实来源，统计直接由集合长度得到，避免维护矛盾副本。',
 '本例可以逐项勾选并实时显示完成数。数据只在当前应用实例中保留，关闭后恢复和账号同步需要后续存储设计，不在这里虚构。',
 '独立题换成复习任务，检查勾选、取消、长标题与窄屏。保留真实操作记录，再做同类新题，完成一个能用而且规则清楚的小作品。'
 ],flutterState('Column(children:[Expanded(child:ListView.builder(itemCount:items.length,itemBuilder:(context,index){final item=items[index];return CheckboxListTile(key:ValueKey(item.id),title:Text(item.name),value:done.contains(item.id),onChanged:(value)=>setState((){if(value==true){done.add(item.id);}else{done.remove(item.id);}}));})),Padding(padding:const EdgeInsets.all(20),child:Text("已完成${done.length}/${items.length}"))])','final done=<int>{};\nfinal items=[(id:1,name:"变量"),(id:2,name:"循环"),(id:3,name:"函数")];'),'三个知识点可勾选与取消，完成统计同步变化。',[['setState','使状态变化进入界面更新。'],['稳定id','让记录和勾选身份对应。'],['派生统计','从同一事实来源计算完成量。']],['当前实例的勾选状态自动等于账号同步吗？','不等于','等于','只要有完成百分比就等于','当前小组件的状态能让此刻的勾选显示出来。重启后恢复需要持久化，跨设备继续还需要与账号关联并同步。判断一道题时先问它要求保持到多久、在哪些设备可见。'],['把第一项改为变量复习。','name:"变量"','name:"变量复习"','复习项仍可独立勾选。'],['修复勾选操作总是清空而不更新对应项。','done.add(item.id)','done.clear()'],['把第二项改为数组任务。','name:"循环"','name:"数组"','三个任务可分别完成，统计正确。'])
 ]]
],{category:'移动开发',prerequisiteIds:['dart']});
export const mobileCourses=[kotlin,swift,dart,flutter];
