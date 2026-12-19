import { foundations } from './python-foundations.js';
// Original focused lessons. IDs stay stable independently of their reading order.
export const depthLessons = {};
// Insert prerequisites ahead of the existing follow-up lessons at the same anchor.
for (const [anchor, lessons] of Object.entries(foundations)) depthLessons[anchor] = [...lessons];
// Extra explanations for the original entry lessons; existing examples and saved IDs remain intact.
export const depthNotes = {
 'python-1':['print后面的小括号表示调用函数，引号把文字围起来，告诉Python这是一段内容而不是变量名。运行时引号本身不会显示；漏引号可能让程序把文字误当作名字。','先预测输出，再运行核对。只修改引号内的问候语，程序结构不用动；接着尝试连续写两次print，观察两行代码按从上到下的顺序执行。'],
 'python-2':['等号表示把右边计算结果绑定给左边的名字，不是数学里要求两边永远相等。更新quantity后，之前算出的total不会自动重新计算，需要再次执行相应表达式。','价格乘数量之前，先确认两者都是数值。文本"3"与数字3含义不同；先用简单整数核对过程，再尝试修改单价，解释哪个中间值和最终值会变化。'],
 'python-3':['下标从0开始，最后一个字符的位置是长度减1；负下标-1可以表示末尾字符。空字符串没有第0个字符，直接读取会报错，不能只用正常长度的文字测试。','字符串不能通过title[0]=新字符原地修改。需要变更时要构造新字符串；本课先练读取，后面的切片课再把取单个字符与取一段文字分开比较。'],
 'python-4':['if后写条件和英文冒号，缩进确定哪些语句属于这个分支。条件为假时跳过该块，不会把整段程序都取消；分支外的后续语句还会继续执行。','测试门槛时分别取刚好低于、等于、刚好高于三个值。大于与大于等于只差一个符号，却会改变边界结果；先用一句人话说清等于门槛时属于哪边。'],
 'python-5':['range的结束值不包含在结果里，range(1,4)依次产生1、2、3。循环变量每次绑定一个新值，缩进块执行一次；不要用猜测运行次数代替列出序列。','需要累计时先在循环外设初值，再在循环内更新；若把初值放进循环，每轮都会清零。先手算前两轮变量变化，再运行完整程序，更容易定位少加或重复加的问题。'],
 'python-6':['列表保存有序的一组元素，for value in values取到的是元素本身，而不是自动给出下标。若需要位置可以后续学习enumerate，不要把元素数字误当成访问位置。','求和的初值通常为0，空列表就保留0；最大值不能随意同样从0开始，否则全负数会出错。初值要服从具体计算目标，而不是所有循环都套同一个模板。'],
 'python-7':['形参是函数定义中接收数据的名字，实参是调用时传入的实际值。def只创建函数，不会立刻执行函数体；只有调用发生时，输入才进入这段可重复的过程。','return把结果交回调用位置并结束本次函数执行，print只显示内容。需要继续计算的函数应返回值；只在屏幕上看到了数字，不代表调用者已经拿到了那个数字。'],
 'python-8':['字典通过键读取含义明确的字段，列表通过位置读取有序元素。record["minutes"]里minutes是文本键，不是变量名；键的拼写与大小写都必须符合数据约定。','直接索引不存在的键会报KeyError，get可以提供备用值。真实的0与字段缺失不同，不要为了省事统一视为“没有数据”；后面的缺失键课会逐个比较。'],
 'python-9':['先把项目拆成输入记录、判断规则、输出汇总三部分，再逐个组合。每个函数只承担清楚的职责，既能单独测试，也方便解释哪一步把原始记录变成达标结果。','准备空清单、刚好达标、略低于门槛和多条混合记录，分别手算。项目完成的标准是换一组数据仍按同一规则工作，而不是恰好输出示例里的固定答案。'],
 'c-1':['main是本课完整程序的入口，花括号圈定函数体。stdio.h提供printf等函数的声明；包含头文件不是把输出文字写进去，而是让编译器知道调用约定。','字符串中的\\n表示换行，分号结束一条语句。先把编译错误和运行结果分开：语法不完整时可执行程序尚未成功生成，不能把旧程序的输出当作新代码的结果。'],
 'c-2':['scanf的格式应与目标类型匹配，%d对应int，&count提供可写变量的位置。去掉取地址符可能带来严重错误，本课的找错练习只调整安全的逻辑，不让你用偶然崩溃猜答案。','先检查scanf成功读入的项目数是否为1，再使用count。非法文字或输入结束都可能导致读取失败；未成功读取的数据不能当作有效数量继续计算。'],
 'c-3':['两个整数相除得到整数商，%求余数。把分钟拆成小时和剩余分钟时，两者正好配合；求平均值需要小数时则要另选浮点运算，不能混用两个目标。','先用59、60、61分钟手算边界：不足一小时、刚好一小时、多一分钟。除数不能为0，负数余数也有明确语言规则，本课日常分钟例子先限定为非负输入。'],
 'c-4':['比较表达式产生真假判断，==比较是否相等，=是赋值，两者不能混淆。花括号把分支中的多条语句放在一起；缩进帮助人阅读，真正控制范围的是语法结构。','if与else只选一条分支。先判断等于门槛时应该通过还是不通过，再决定使用>或>=；测试时不要只挑远离门槛的数，否则边界错误很难暴露。'],
 'c-5':['for的三个部分分别负责初始化、继续条件和每轮后的更新。先执行初始化，再判断条件，进入循环体，最后更新；这一顺序能解释为什么第一次迭代从哪个值开始。','累计变量放在循环外初始化，循环内只更新。逐行列出i与total前两轮的值，再检查最后一次迭代是否包含在范围里；少一次或多一次常常来自<与<=的选择。'],
 'c-6':['长度3的数组有效下标只有0、1、2。C通常不会自动拦住越界访问；即使某次打印出一个看似合理的数字，也不能说明越界合法或结果可靠。','循环上界应来自数组的有效长度，传入函数时还要显式传长度。数组会在许多表达式里转换为指针，不能在被调函数里对指针用sizeof猜出原数组有多少项。'],
 'c-7':['函数声明说明名字、参数和返回类型，调用把实参值传给形参。普通数值参数是值传递，函数内部改形参不会自动改调用者的变量；需要改变外部对象时再明确使用指针。','return返回计算结果并结束函数。先写一个输入很小、可手算的调用验证，再加第二组输入；不要把函数内部打印与返回值混作一件事。'],
 'c-8':['变量有内容，也占据一个有效存储位置。&value取得位置，*pointer经由位置访问内容；星号在声明里与在表达式里的角色不同，要结合上下文理解。','指针非NULL只是必要检查之一，还要保证对象仍存活、类型和访问范围正确。不要返回局部变量地址供函数退出后使用，也不要通过已释放指针验证“还能不能读”。'],
 'c-9':['结构体把同一对象的多个字段组织在一起，字段名让minutes和target的含义比孤立数字更清楚。结构体变量使用点访问字段，指针访问字段则会用到箭头。','先构造一条未达标记录，再构造刚好达标与超过目标的记录，核对剩余时长是否合理。数据组织、计算规则和输出形式分开写，后面添加字段时才不会牵动所有逻辑。'],
 'javascript-1':['console.log调用控制台输出方法，括号中可以放文字或计算表达式。引号包住的是文本，未加引号的名字会被当作变量查找，二者错误信息和运行含义不同。','页面上的文字与开发者控制台是不同输出位置。本工作台把程序标准输出呈现在运行区；先看自己运行的这段代码，再核对结果，不把网页其他提示当作程序输出。'],
 'javascript-2':['let声明局部变量，赋值用右侧的新结果更新绑定。count=count+1先取旧值加1，再保存新值；它是一步更新，不是数学上无法成立的恒等式。','const适合不需要重新赋值的名字，但对象内容能否变更还要单独分析。后面的引用课会比较修改对象字段和让变量指向另一对象，避免只背“const不可变”。'],
 'javascript-3':['模板字符串使用反引号，${表达式}把表达式的当前结果放到文字中。普通单引号或双引号字符串不会自动执行这种插值，要先区分使用了哪种定界符。','模板字符串得到的是一段新文字，不会随着变量后来变化而自动更新。先生成一次提醒，再改变量重新生成，比较两次结果；显示格式与数据本身要分开保存。'],
 'javascript-4':['===比较时不主动把文字与数字转换成相同类型。网页输入常是字符串，"3"与3并不严格相等；需要数值判断时先采用明确转换，并检查转换是否有效。','条件分支只执行被选中的代码块，else承接前一条件不成立的情况。门槛题至少测低于、等于和高于；复杂逻辑先拆成可以用人话解释的小条件。'],
 'javascript-5':['for先初始化，再检查条件，再执行循环体，最后更新计数器。把这四步写成一张小表，就能判断循环到底运行几次，而不需要靠反复试数字。','累计值应在循环外设置，若在循环内重置就只保留最后一轮。循环结束后再打印总计，与每轮打印中间过程用途不同，先分清要观察哪个阶段。'],
 'javascript-6':['数组位置从0开始，length是元素数量而不是最后位置。for...of直接取得值；如果手写下标循环，应使用i<items.length而不是<=，避免多读到undefined。','空数组仍然是合法数组，累计结果应有明确初值。访问缺失元素一般得到undefined，后续计算可能变NaN；不报错并不意味着运算正确。'],
 'javascript-7':['参数承接一次调用的输入，函数体在调用时执行。不同调用有自己的局部参数，函数应根据输入计算结果，而不是只返回示例中那个固定数字。','return把结果交回并结束函数，漏写时普通函数返回undefined。console.log只是输出，不代替return；把返回值交给另一次计算能检验你是否真正返回了结果。'],
 'javascript-8':['对象把同一记录的字段按名称保存，record.minutes和record["minutes"]可以访问固定字段。属性名拼错时可能得到undefined，不能把字段访问当成自动纠错的查表。','对象赋给新变量通常仍共享同一个对象，修改字段会被其他别名看到。需要独立草稿时要复制适当的层；后面的复制课会用原数据与草稿对照演示。'],
 'javascript-9':['先说明筛选规则，例如低于目标的记录才进入复习清单。filter的回调应返回真假，返回true保留原元素，返回false丢弃；回调里只打印不返回会筛掉所有元素。','测试空数组、全部达标、全部未达标和混合数据。filter返回新数组但元素对象未自动深复制；后续若修改保留对象的字段，仍要考虑是否影响原记录。'],
 'sql-1':['SELECT后面写想展示的列，FROM后面写数据来自哪张表。一行通常代表一条记录，一列代表一种属性；先明确一行代表什么，后面的统计与连接才不会口径混乱。','查询只是读取，不因为显示某一列就删掉其他列。表也没有承诺天然结果顺序，需要排序时明确ORDER BY；看过一次按编号排列，不代表永远会按编号返回。'],
 'sql-2':['WHERE为每一行计算条件，只保留结果为真的记录。数字与文字字面量写法不同，文字通常用单引号；列名、常量和比较符各自承担不同作用。','筛选练习先保留目标列和主键，便于看清选中了谁。等于门槛的记录必须单独测试；多个条件组合时，先用括号清楚表达且与或的分组。'],
 'sql-3':['ORDER BY明确按哪一列升序或降序，LIMIT限制最多返回多少行。二者配合才能表达最便宜的前两本；只有LIMIT没有排序，只能得到没有保证先后的若干行。','价格相同需要再按唯一编号规定先后，才能稳定取前几项。空结果和不足两条都合法，不需要强行补足；后面的分页课会比较并列值与偏移量。'],
 'sql-4':['聚合把一组输入记录计算成一个统计值。COUNT(*)数行，COUNT(某列)只数该列非NULL记录；0仍是有效值，不能和缺失混为一谈。','先用SELECT列出参与统计的记录，再手算数量，对照COUNT结果。聚合不能自动理解你想数的是书的种类、实体册数还是借阅次数，统计口径必须由查询表达。'],
 'sql-5':['GROUP BY把具有相同键的记录归为一组，每组单独计算聚合值。类别A和B各输出一行，与全表只得到一个总数是不同的问题。','SELECT优先展示分组键与明确的聚合列，不依赖未分组字段的含混取值。逐行条件放WHERE，合计门槛放HAVING；先看全部小计，再决定筛掉哪些组。'],
 'sql-6':['JOIN按ON规则把两张表的相关记录配成一行。编号是连接依据，不是两张表碰巧处于同一位置；缺少正确关联条件会让无关记录大量组合。','一条图书可能有多条借阅记录，连接后出现多行不一定是错误。调试时同时展示两侧主键，先确认匹配关系，再决定要数图书、借阅还是不同读者。'],
 'sql-7':['INSERT明确列清单，再为每列提供对应值，能减少字段顺序变更带来的错误。主键应唯一，外键和必填约束都可能拒绝不合法输入，失败不能当作成功写入。','本工作台每次运行会创建新的练习数据库，因此同一段代码必须包括它依赖的数据准备。运行后用SELECT核对新行字段，不把“没有报错”作为完整验证。'],
 'sql-8':['UPDATE修改已经存在的行，SET说明改什么，WHERE说明改谁。少了WHERE通常会影响整张表；先用相同条件SELECT预览目标主键和旧值，再执行修改。','验证既看目标行改对没有，也看其他行是否保持原值。多个同名记录不能靠标题猜出目标，单行修改应尽量采用唯一主键；需要撤销时在提交前用事务回滚。'],
 'sql-9':['事务把一组操作放在同一个提交边界，COMMIT确认，ROLLBACK撤销未提交的改动。事务不等于无限撤销，已经提交的操作不能再用普通ROLLBACK回到过去。','删除前先按相同WHERE查询确认范围，演练时优先在独立数据库进行。备份、权限和并发隔离仍有各自职责，不能因为用了BEGIN就忽略这些条件。'],
 'typescript-1':['TypeScript先做静态检查，再生成JavaScript运行，类型标注通常不会保留成运行时验证。标成number的变量不接受普通字符串，但as断言也不会真的转换数据。','先读懂JavaScript中的变量、对象与函数，再把类型约定加上去。编译错误是在运行之前提示结构问题，运行错误则来自实际执行，修复时先确认处在哪一个阶段。'],
 'typescript-2':['string | number表示值可能是两种之一，不代表同时具备两种类型的全部方法。先用typeof判断，分支内编译器才能把范围缩小到可以安全操作的那一种。','对联合值直接相加或调用字符串方法前，先说明希望如何处理每种输入。不要用any消掉提示；为每个分支准备一个实际例子，才能检查是否漏掉可能情况。'],
 'typescript-3':['number[]规定元素是数字，但不规定数组长度。空数组也符合这个类型，读取不存在的位置仍可能在运行时得到undefined，访问边界要由逻辑保证。','本课程strict不自动开启noUncheckedIndexedAccess，不能把编辑器显示为number当作元素存在的证明。累计前定好初值，并测试空数组与含0的数组。'],
 'typescript-4':['参数类型说明接收什么，返回类型说明调用者拿到什么。返回类型number不表示编译器替你计算或转换，只表示每条有效返回路径都应符合这个约定。','函数中的console.log不能代替return；需要后续计算的结果必须返回。改变一组参数再调用一次，验证输出随输入变化，而不是把答案写死在函数内部。'],
 'typescript-5':['对象类型按字段名约定结构，必需字段不能省略，字段类型也应符合要求。类型声明不是创建数据，声明了一个接口不会自动生成带默认值的对象。','外部JSON不因为写了对象类型就可信。内部已验证数据可以依赖类型协作；接收边界还要检查字段实际存在、类型和取值范围，避免用as掩盖问题。'],
 'typescript-6':['interface给一组对象结构起清楚的名字，多个函数可以共享同一约定。普通对象通常按结构兼容，不要求构造时带某个接口身份标签。','直接对象字面量可能触发额外属性检查，有助于发现拼错字段。变量里有更多字段常常仍兼容，不能把这两种情况简单理解成“接口会自动删除多余字段”。'],
 'typescript-7':['有限状态适合用字面量联合，例如ready或done，而不是允许任何string。拼写错误可以更早被发现，也让调用者清楚哪些值是正式支持的。','状态与数据有关联时，后面可以扩展成可辨识联合，让成功必须带结果、失败必须带原因。先把最简单的合法状态列清楚，再逐步加入关系。'],
 'typescript-8':['数组元素类型约束每条记录的形状，filter决定哪些记录保留。回调需要返回布尔含义的结果，只打印判断式并不会自动成为返回值。','筛选得到新数组，但内部对象通常仍是原引用。想修改结果作为独立草稿时，要复制需要独立修改的层；类型正确并不自动提供深复制。'],
 'typescript-9':['先为记录和结果定义清晰类型，再拆出筛选、计算和展示函数。类型帮助各部分保持约定，但业务是否正确仍要通过具体数据和边界测试验证。','用空清单、刚好达标和混合记录进行手算对照，检查每个阶段。不要因为编译无错误就宣称项目完成，真实输出与失败反馈同样需要核对。'],
 'go-1':['Go可执行程序从main包的main函数进入。fmt来自标准库导入，Println输出内容并换行；导入但未使用、变量声明后未使用等情况会影响编译。','花括号确定函数范围，gofmt可以统一排版但不会替你修正业务逻辑。先运行完整示例，再只改输出内容，区分包结构、调用语句和实际显示的文字。'],
 'go-2':[':=在函数内声明并初始化变量，=修改已有变量。同一作用域的短声明需要至少一个新变量，不能把所有更新语句都机械换成:=。','变量具有确定类型和零值，不会在后续赋值时自动变成任意其他类型。整数除法与浮点计算要先选好类型，不能指望输出格式自动恢复已经截掉的小数。'],
 'go-3':['Go的if条件必须是布尔表达式，不能把整数直接当真假条件。==用于比较，=用于赋值；花括号控制分支范围，else与前一分支要按Go语法衔接。','把等于门槛时的行为说清楚，再选择>或>=。用低于、等于、高于三组值验证；分支外的后续代码仍会执行，不要把跳过某分支误当成退出函数。'],
 'go-4':['Go使用for表达多种循环，典型三段分别是初始化、继续条件、每轮后更新。先列出前三次i的值，就能判断范围是否包含期望的最后一个数。','总计放在循环外初始化，每轮只追加本次贡献。无限循环或少一次累计通常来自条件与更新不一致；先手算两轮状态，再核对最终总值。'],
 'go-5':['切片保存对底层数组某段范围的描述，len是当前长度，不是最后一个下标。for range可以同时给出索引和值，只要值时用下划线明确忽略索引。','数组与切片不是同一种复制语义，切片赋值通常继续共享底层数据。后面的专课会画清共享与独立复制；本课先保证读取顺序和边界正确。'],
 'go-6':['函数签名说明参数和返回值类型，调用时按约定传入实参。函数体中的局部参数不会因为名字相同就自动关联调用者的变量，普通值参数接收的是值。','Go允许多返回值，常用于结果加error。先学会返回计算结果，再在输入转换时练习先检查err；屏幕打印只是展示，不等于已经把结果交给调用者。'],
 'go-7':['struct把一条学习记录的多个字段放在一起，字段名表达含义。值赋给另一个变量通常复制结构体字段；其中若含指针、切片或map，还要继续分析内部共享。','字段是否导出与首字母大小写有关，跨包使用需要明确公开接口。单包基础练习先按声明名称访问字段，不要把JSON键名与Go字段名自动当成同一种规则。'],
 'go-8':['map通过键查找值，不承诺遍历顺序。读取不存在的键得到值类型零值，想知道键是否真的存在，应使用value, ok这一接收形式。','nil map允许读取，但直接写入会panic，写入前先make或用字面量初始化。0也可能是合法记录，不要用value==0代替存在性判断。'],
 'go-9':['项目先定义输入记录，再把计算规则写成函数，最后负责展示。职责分开后可以单测规则，也能解释某个结果来自哪条输入，而不是把判断散落在输出语句里。','用空清单、刚好达标、未达标和多条混合记录检查结果。后续加文件或并发前，先保证这个同步版本计算正确，避免把数据问题与调度问题一起排查。']
};
const references = {
  python: 'https://docs.python.org/3.12/',
  c: 'https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf',
  javascript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/',
  sql: 'https://www.sqlite.org/',
  typescript: 'https://www.typescriptlang.org/docs/handbook/',
  go: 'https://go.dev/'
};
function add(anchor, slug, lesson) {
  const language = anchor.slice(0, anchor.lastIndexOf('-'));
  const { reference = '', ...content } = lesson;
  (depthLessons[anchor] ||= []).push({ ...content, id: language + '-focus-' + slug, duration: '约 20–35 分钟',
    sources: [{ title: lesson.title + (language === 'c' ? ' · C11委员会公开草案' : ' · 官方参考'), url: references[language] + reference }] });
}
const cProgram = (body, helpers = '', includes = '') => '#include <stdio.h>\n' + includes + '\n' + helpers + '\nint main(void) {\n' + body + '\n    return 0;\n}\n';

add('typescript-1','type-erasure',{
 title:'类型标签不会把文字变成数字',objective:'分清编译检查、类型断言与运行时转换。',keyword:'typeof',reference:'2/everyday-types.html',
 paragraphs:[
  'TypeScript像在运行前检查说明书的审阅员。number标签说明你打算保存数字，编译器据此检查使用方式；生成JavaScript后，这些类型标签通常会被擦除，不作为运行时验证器。',
  '示例给文本"20"写as unknown as number。编译器接受断言，运行时typeof仍是string；与1相加得到201而不是21。断言表达开发者的承诺，不执行转换。',
  '真正的转换需要调用Number等运行时函数。Number("20")得到20，但无效文字可能得到NaN，空字符串又有自己的转换规则；转换后仍需检查结果是否符合业务约束。',
  '类型标注、推断和断言是三件事：标注声明要求，推断从代码推测类型，断言要求编译器相信你。初学时优先写清输入并用判断缩小范围，避免用断言压住真实错误。',
  '从JSON、网页表单或接口收到的数据并不会因为你写了类型就自动可信。先看运行时实际类型，再决定转换或拒绝；后面会单独练习unknown与边界校验。',
  '排查问题时同时问两句：编辑器认为它是什么类型？运行时它实际是什么值？两者不一致常常来自不恰当的断言、any或未验证的外部输入。'
 ],example:'const raw = "20";\nconst claimed = raw as unknown as number;\nconsole.log(typeof claimed);\nconsole.log(claimed + 1);',expectedOutput:'string\n201\n',
 tokens:[['typeof','检查运行时值的类型。'],['as','类型断言，不转换值。'],['Number','运行时的数字转换函数。']],quiz:['"20" as unknown as number会转换内容吗？',['会转换成20','不会，值仍是字符串','会自动校验范围'],1,'断言不执行运行时转换。'],tip:'看见as，先问承诺有没有依据。',
 practice:['真的把文字转成数字，再输出类型与加1结果。','const raw = "20";\nconst n = raw as unknown as number;\nconsole.log(typeof n);\nconsole.log(n + 1);','const raw = "20";\nconst n = Number(raw);\nconsole.log(typeof n);\nconsole.log(n + 1);','number\n21\n'],
 check:['输出一个真实数字的类型，不用类型断言冒充转换。','const value = "8" as unknown as number;\nconsole.log(typeof value);','const value = Number("8");\nconsole.log(typeof value);','number\n'],
 write:['将字符串"12"转成数字，输出类型，再输出翻倍结果。','const minutes = Number("12");\nconsole.log(typeof minutes);\nconsole.log(minutes * 2);','number\n24\n']
});
add('typescript-2','literal-widening',{
 title:'字符串与固定字面量：值相同，类型范围不同',objective:'理解let的类型扩大，给有限状态使用明确的联合类型。',keyword:'const',reference:'2/everyday-types.html',
 paragraphs:[
  'string表示任何字符串，"ready"这种字面量类型只允许一个具体值。两者范围不同，就像“任意颜色”与“只能蓝色”；当前值一样，不代表允许的未来值一样。',
  'let phase="ready"通常推断成string，因为以后可能换成其他文字。const phase="ready"不能重新绑定，通常保留更窄的字面量类型；对象字段的推断还要单独看。',
  '示例用"ready"或"done"联合类型限制状态。一个拼错的"dnoe"不在范围内，编译器可以提前发现；把状态声明成普通string就失去这层约束。',
  '对象由const保存，不代表所有字段都自动变成固定字面量。可修改字段往往仍被扩大；可以给对象明确的类型，或在确实需要保留字面量时学习as const。',
  '不要用as把任何外部字符串硬塞进联合类型。接口输入先检查是否属于允许值，再交给业务函数；编译期的有限集合不能替代运行时验证。',
  '设计状态时先列出合法值，再考虑哪些转移允许发生。字面量类型可以限制候选集合，更复杂的状态与数据搭配会在可辨识联合中继续学习。'
 ],example:'type Phase = "ready" | "done";\nconst phase: Phase = "ready";\nconsole.log(phase);',expectedOutput:'ready\n',
 tokens:[['"ready" | "done"','两个合法字面量构成的联合。'],['const','固定绑定，常保留原始字面量类型。'],['string','所有字符串的宽类型。']],quiz:['类型"ready" | "done"允许"dnoe"吗？',['允许','不允许','只要用let就允许'],1,'拼写必须属于联合列出的候选。'],tip:'把有限状态写成有限集合。',
 practice:['修正状态拼写，保留类型检查。','type Phase = "ready" | "done";\nconst phase: Phase = "dnoe";\nconsole.log(phase);','type Phase = "ready" | "done";\nconst phase: Phase = "done";\nconsole.log(phase);','done\n'],
 check:['函数只接收这两个状态，修复宽类型参数。','function show(phase: "ready" | "done") { return phase; }\nlet phase = "ready";\nconst result = show(phase);\nconsole.log(result);','function show(phase: "ready" | "done") { return phase; }\nconst phase = "ready";\nconst result = show(phase);\nconsole.log(result);','ready\n'],
 write:['定义easy或hard难度类型，用常量保存hard并输出。','type Level = "easy" | "hard";\nconst level: Level = "hard";\nconsole.log(level);','hard\n']
});
add('typescript-3','array-missing',{
 title:'数组有元素类型，也可能没有这一项',objective:'检查越界与空数组，不把静态类型当成长度保证。',keyword:'undefined',reference:'2/narrowing.html',
 paragraphs:[
  'number[]说明数组中的元素应该是数字，不承诺数组至少有一个元素。空数组仍然是合法的number[]；访问空数组的第0项，运行时会得到undefined。',
  '本课程默认strict并不自动包含noUncheckedIndexedAccess这个额外选项。因此有些下标访问在编辑器里看似是number，实际仍可能缺失；需要主动考虑长度边界。',
  '示例读取首项后显式判断undefined。存在就翻倍，不存在就给出“暂无记录”。不能用if(first)代替，因为有效的0也会被当作假而误判。',
  '数组长度可能变化。先检查非空，再经过会修改数组的函数，旧判断未必仍有效；最好把要处理的项保存到局部变量，并就近判断后使用。',
  '非空断言感叹号只让编译器相信你，不会为缺失项补值。只有程序结构确实保证存在时才考虑它，读取未知输入时应优先用分支给出清晰反馈。',
  '测试数组逻辑至少用空数组、只有0、一个普通数字三种输入。类型正确与边界正确是两项检查，不能因为编译通过就跳过后者。'
 ],example:'const values: number[] = [];\nconst first = values[0];\nconsole.log(first === undefined ? "暂无记录" : first * 2);',expectedOutput:'暂无记录\n',
 tokens:[['number[]','约束元素种类，不保证长度。'],['undefined','下标不存在时可能得到的值。'],['noUncheckedIndexedAccess','额外的下标缺失检查选项。']],quiz:['strict下的number[]保证第0项存在吗？',['保证','不保证','只要声明const就保证'],1,'类型没有规定数组非空。'],tip:'存在性检查不能误伤0。',
 practice:['空数组时输出0，不输出NaN。','const values: number[] = [];\nconst first: number | undefined = values[0];\nconsole.log(Number(first) * 2);','const values: number[] = [];\nconst first: number | undefined = values[0];\nconsole.log(first === undefined ? 0 : first * 2);','0\n'],
 check:['0是有效记录，不要显示缺失。','const first: number | undefined = [0][0];\nconsole.log(first ? first : "缺失");','const first: number | undefined = [0][0];\nconsole.log(first === undefined ? "缺失" : first);','0\n'],
 write:['定义返回number或undefined的首项函数，空数组输出缺失，含5的数组输出5。','function firstOf(values: number[]): number | undefined { return values[0]; }\nconsole.log(firstOf([]) === undefined ? "缺失" : "存在");\nconsole.log(firstOf([5]));','缺失\n5\n']
});
add('typescript-6','structural-excess',{
 title:'对象按结构匹配，为什么多一个字段有时会报错',objective:'区分结构兼容与新鲜对象字面量的额外属性检查。',keyword:'interface',reference:'type-compatibility.html',
 paragraphs:[
  'interface描述对象至少需要哪些结构。若函数要求带title字符串的对象，一个同时带title和minutes的变量通常也能传入，因为它具备必需结构。',
  '但直接把多余字段写进对象字面量传给函数，通常会触发额外属性检查。它帮助发现拼错字段等问题，不代表整个类型系统突然变成“对象只能有这些字段”。',
  '示例先保存带额外字段的变量，再传给只需要title的函数，结果正常。不要通过先存变量来掩盖真实拼写错误；重点是理解两种检查的目的。',
  '必需字段不存在或类型不匹配时，存成变量也不能自动兼容。结构兼容检查关心字段和类型，不只看对象有没有起同一个接口名字。',
  '只读、可选以及函数参数的兼容规则还有各自细节。本课先处理普通数据对象，不把“鸭子类型”当成所有类型关系都可以随意互换的许可。',
  '设计函数时只要求实际使用的字段能减少耦合。如果确实需要禁止未知字段或校验接口输入，还需要运行时验证或明确的数据整理过程。'
 ],example:'interface Named { title: string }\nfunction show(item: Named) { return item.title; }\nconst full = {title: "星图", minutes: 20};\nconsole.log(show(full));',expectedOutput:'星图\n',
 tokens:[['interface','声明所需对象结构。'],['title: string','必需字段及其类型。'],['额外属性检查','直接对象字面量的一项额外检查。']],quiz:['带title与minutes的变量，能传给只要求title的函数吗？',['通常可以，必需结构满足','永远不可以','只有接口同名才可以'],0,'普通对象按结构进行兼容判断。'],tip:'额外属性检查不是运行时过滤器。',
 practice:['函数需要title字段，修正字段拼写。','interface Named { title: string }\nfunction show(item: Named) { return item.title; }\nconsole.log(show({titel: "课堂"}));','interface Named { title: string }\nfunction show(item: Named) { return item.title; }\nconsole.log(show({title: "课堂"}));','课堂\n'],
 check:['必需字段必须是字符串，不能靠存成变量绕过。','interface Named { title: string }\nconst item = {title: 20, minutes: 5};\nconst named: Named = item;\nconsole.log(named.title);','interface Named { title: string }\nconst item = {title: "20", minutes: 5};\nconst named: Named = item;\nconsole.log(named.title);','20\n'],
 write:['用接口要求 minutes 为数字。把 {title:"星图", minutes:25} 存为变量，传给只要求时长的函数并输出 25。','interface Timed { minutes: number }\nfunction read(item: Timed) { return item.minutes; }\nconst lesson = {title: "星图", minutes: 25};\nconsole.log(read(lesson));','25\n']
});
add('typescript-10','optional-versus-undefined',{
 title:'可选字段：缺席与写了undefined要分清',objective:'理解可选属性读取结果，正确保留0与空字符串。',keyword:'undefined',reference:'2/objects.html',
 paragraphs:[
  'minutes?: number表示这个字段可以缺席。读取它可能得到number，也可能得到undefined；使用之前要决定缺失时怎么办，而不是立即参与算术。',
  '字段缺席与字段存在但值为undefined，在读取时都可能得到undefined，但用in检查键是否存在时不同，JSON序列化也有自己的处理方式。业务若关心“用户有没有提交字段”，不能只读值。',
  '默认strict并不包含exactOptionalPropertyTypes。开启该额外选项后，可选属性是否允许显式赋undefined的规则会更精确；这里不假装两个选项已经同时启用。',
  '示例用??为缺失时长提供20。0应保留为0，若用||会把0也替换成默认值。默认值只在指定缺失语义下提供，不能任意覆盖有效输入。',
  '对象类型只负责静态约定，外部JSON仍可能把minutes传成字符串或负数。校验类型、范围和是否必填应在接收边界完成，后续计算才有可靠输入。',
  '练习分别传空对象、0、正常正数，观察输出。可选属性不是“可以随便忽略错误”，而是要求程序明确处理某项信息暂时不存在。'
 ],example:'interface Plan { minutes?: number }\nfunction read(plan: Plan) { const value: number | undefined = plan.minutes; return value ?? 20; }\nconsole.log(read({}));\nconsole.log(read({minutes: 0}));',expectedOutput:'20\n0\n',
 tokens:[['minutes?','允许字段缺席。'],['undefined','读取缺席属性时得到的值。'],['??','仅在null或undefined时使用备用值。']],quiz:['希望保留0，缺失时用20，应使用？',['value || 20','value ?? 20','value as number'],1,'??不会把0当成缺失。'],tip:'默认值不要覆盖合法的零。',
 practice:['保留显式设置的0。','const value: number | undefined = 0;\nconsole.log(value || 20);','const value: number | undefined = 0;\nconsole.log(value ?? 20);','0\n'],
 check:['没有时长时使用10。','const plan: {minutes?: number} = {};\nconst value: number | undefined = plan.minutes;\nconsole.log(Number(value));','const plan: {minutes?: number} = {};\nconst value: number | undefined = plan.minutes;\nconsole.log(value ?? 10);','10\n'],
 write:['函数读取可选title，缺失时显示未命名，空字符串保持为空，用方括号展示结果。','function label(item: {title?: string}) { const value: string | undefined = item.title; return "[" + (value ?? "未命名") + "]"; }\nconsole.log(label({}));\nconsole.log(label({title: ""}));','[未命名]\n[]\n']
});
add('typescript-13','assertion-not-validation',{
 title:'unknown输入先验证，不要用as跳过检查',objective:'从未知JSON中逐层读取并验证一个业务字段。',keyword:'typeof',reference:'2/narrowing.html',
 paragraphs:[
  '来自JSON的数据最初应当被视为未知。JSON.parse保证的是文字符合JSON语法，不保证minutes字段存在，更不保证它是非负有限数字；这些是业务约束。',
  'unknown要求你先检查，再使用。示例先排除null并确认是对象，再判断minutes键存在，最后检查字段类型、是否有限以及非负，任何一步不符都返回false。',
  'typeof null也是object，因此只写typeof value===object不够。对象检查与非空检查必须配合，才能安全地继续判断字段。',
  '把结果as成某个接口不会执行上述检查。遇到字符串"20"时，断言无法把它变成数字；是否接受数字字符串，应由明确转换规则决定，而不是默默相信。',
  '类型谓词可以把可靠验证结果反馈给编译器，但编译器不会证明你写的验证函数在逻辑上完整。谓词写错，同样会制造虚假的安全感，要用反例测试。',
  '至少测试null、空对象、字符串字段、负数和正常数字。程序能拒绝不合法输入并给出理由，比靠断言消掉红线更接近可用的软件。'
 ],example:'function valid(value: unknown): boolean {\n if (typeof value !== "object" || value === null || !("minutes" in value)) return false;\n return typeof value.minutes === "number" && Number.isFinite(value.minutes) && value.minutes >= 0;\n}\nconst raw: unknown = JSON.parse(\'{"minutes":"20"}\');\nconsole.log(valid(raw));',expectedOutput:'false\n',
 tokens:[['unknown','未经验证的输入。'],['typeof','运行时类型检查。'],['in','检查对象是否具有目标键。']],quiz:['JSON能解析成功，就代表字段符合接口吗？',['是','否，仍需验证字段和范围','只有英文键才是'],1,'语法有效与业务有效不同。'],tip:'验证在数据进入系统的边界完成。',
 practice:['非负数字才有效，文字20不算。','function valid(value: unknown) { return typeof value === "string"; }\nconsole.log(valid("20"));','function valid(value: unknown) { return typeof value === "number" && Number.isFinite(value) && value >= 0; }\nconsole.log(valid("20"));','false\n'],
 check:['null不能被当作有效对象。','function objectLike(value: unknown) { return typeof value === "object"; }\nconsole.log(objectLike(null));','function objectLike(value: unknown) { return typeof value === "object" && value !== null; }\nconsole.log(objectLike(null));','false\n'],
 write:['用 typeof 检查输入为去掉首尾空格后仍非空的字符串，分别测试星图和空字符串。','function validTitle(value: unknown): boolean { return typeof value === "string" && value.trim().length > 0; }\nconsole.log(validTitle("星图"));\nconsole.log(validTitle(""));','true\nfalse\n']
});
add('typescript-14','result-union',{
 title:'让成功带结果，让失败带原因',objective:'用可辨识联合表示互斥状态，避免字段随意组合。',keyword:'type',reference:'2/narrowing.html',
 paragraphs:[
  '如果一个对象同时有success布尔值、可选data和可选error，很容易出现success为真却没有data的状态。类型允许了本来不希望存在的组合，调用方就要反复补判断。',
  '可辨识联合把不同状态分成不同结构：ok为true时必须有value，ok为false时必须有message。共同的ok字段成为辨识标记，分支判断后编译器能缩小类型。',
  '示例在成功分支读取value，在失败分支读取message。错误原因没有被假装成0；若0本来是合法学习时长，就更不能用它代替失败。',
  '联合描述的是一项结果有哪些状态，不自动发起请求或处理异常。解析、网络失败和取消等情况是否分开，要根据调用者真正需要的行为决定。',
  '返回值改变时，应检查所有消费它的分支。状态越来越多可以使用明确的字符串标记与穷尽性检查，不要通过any让遗漏悄悄通过。',
  '练习同时调用成功与失败路径，确认每条路径都显示自己的信息。把状态设计清楚，通常比在页面四处写“如果有值就显示”更容易维护。'
 ],example:'type Result = {ok: true; value: number} | {ok: false; message: string};\nfunction label(result: Result): string { return result.ok ? "时长:" + result.value : result.message; }\nconsole.log(label({ok: true, value: 0}));\nconsole.log(label({ok: false, message: "输入无效"}));',expectedOutput:'时长:0\n输入无效\n',
 tokens:[['type','声明联合类型。'],['ok: true','成功状态的字面量标记。'],['message','失败分支必须提供的原因。']],quiz:['为什么要把成功与失败写成两种结构？',['让合法状态与必需数据对应','把异常自动修好','省略所有运行时检查'],0,'类型可以排除不合理的字段组合。'],tip:'不要用合法值0来伪装失败。',
 practice:['在失败分支显示原因。','type Result = {ok: true; value: number} | {ok: false; message: string};\nfunction label(r: Result) { return r.ok ? String(r.value) : "0"; }\nconsole.log(label({ok: false, message: "未找到"}));','type Result = {ok: true; value: number} | {ok: false; message: string};\nfunction label(r: Result) { return r.ok ? String(r.value) : r.message; }\nconsole.log(label({ok: false, message: "未找到"}));','未找到\n'],
 check:['成功值也可能为0，应依据标记区分状态。','type Result = {ok: true; value: number} | {ok: false; message: string};\nfunction label(r: Result) { return r.ok && r.value ? "成功" : "失败"; }\nconsole.log(label({ok: true, value: 0}));','type Result = {ok: true; value: number} | {ok: false; message: string};\nfunction label(r: Result) { return r.ok ? "成功" : "失败"; }\nconsole.log(label({ok: true, value: 0}));','成功\n'],
 write:['定义成功带 title、失败带 message 的联合，成功时标题为“星图”，失败原因为“稍后重试”，各输出一行。','type Load = {kind: "ready"; title: string} | {kind: "error"; message: string};\nfunction show(r: Load) { return r.kind === "ready" ? r.title : r.message; }\nconsole.log(show({kind: "ready", title: "星图"}));\nconsole.log(show({kind: "error", message: "稍后重试"}));','星图\n稍后重试\n']
});
add('typescript-18','generic-vs-any',{
 title:'泛型保留关系，any丢掉检查',objective:'用类型参数保留输入和输出之间的对应关系。',keyword:'function',reference:'2/generics.html',
 paragraphs:[
  '假设函数只负责把一个值装进数组，不改变它。输入数字应该得到数字数组，输入文字应该得到字符串数组。我们需要表达这种关系，而不是把所有东西都声明成any。',
  '泛型函数box<T>(value:T):T[]使用一个类型参数连接输入和输出。调用时通常由实参推断T；它不是运行时生成不同函数，也不是把T当作实际值使用。',
  'any会跳过许多检查，可能让你对数字调用字符串方法。unknown保留“还不知道”的约束，而泛型保留“虽然暂时抽象，但前后是同一种类型”的关系。',
  '函数内部不能随便假设T有length或name字段，因为T可能是数字。如果确实需要某种能力，应添加合适约束；约束不是强制把所有输入变成一个具体类型。',
  '示例分别装入数字与文字，再进行各自合法的运算。让编译器根据调用保留精确信息，比返回宽泛联合后让每个调用方重复判断更直接。',
  '不要为了显得高级给所有函数加类型参数。只有类型之间确实存在需要保留的关系时才使用；输入输出固定为number的普通函数已经足够清楚。'
 ],example:'function box<T>(value: T): T[] { return [value]; }\nconsole.log(box(5)[0] * 2);\nconsole.log(box("星图")[0].toUpperCase());',expectedOutput:'10\n星图\n',
 tokens:[['<T>','抽象类型参数，不是运行时变量。'],['T[]','元素类型与输入T对应。'],['any','会放弃许多编译期检查。']],quiz:['box<T>(value:T):T[]主要保留什么？',['输入类型与结果元素类型的关系','所有输入都转为字符串','每次自动下载新类型'],0,'同一T把输入输出联系起来。'],tip:'先找类型间的关系，再考虑泛型。',
 practice:['泛型函数应返回输入值，不应固定返回0。','function identity<T>(value: T): T { return 0; }\nconsole.log(identity("星图"));','function identity<T>(value: T): T { return value; }\nconsole.log(identity("星图"));','星图\n'],
 check:['装箱后应保持输入内容。','function box<T>(value: T): T[] { return []; }\nconsole.log(box(8)[0]);','function box<T>(value: T): T[] { return [value]; }\nconsole.log(box(8)[0]);','8\n'],
 write:['写泛型 pair，把同类型的两个值组成元组。传入 4 和 7，输出两项之和。','function pair<T>(left: T, right: T): [T, T] { return [left, right]; }\nconst numbers = pair(4, 7);\nconsole.log(numbers[0] + numbers[1]);','11\n']
});
add('typescript-20','key-value-pair',{
 title:'取哪个键，就返回那个键对应的类型',objective:'用keyof、泛型约束与索引访问类型连接键和值。',keyword:'keyof',reference:'2/indexed-access-types.html',
 paragraphs:[
  '对象的title是字符串，minutes是数字。读取函数若总返回string或number联合，调用方即使明确取minutes，也可能丢失具体类型信息；键与值之间应当建立关系。',
  'keyof T得到T允许的键类型。K extends keyof T限制调用者只能传合法键，T[K]则表示这个键对应的值类型。三个部分一起工作，不能只背一个keyof关键字。',
  '示例的read(item,"minutes")推断为number，可以乘2；read(item,"title")推断为string。拼错字段会在编译期被发现，不需要靠undefined输出才知道。',
  '这段函数仍是普通的JavaScript属性读取。类型约束被擦除，外部JSON若并不满足T，读取依旧可能失败；可靠的类型必须建立在可靠输入之上。',
  '当键本身是联合类型，返回值也可能是对应值的联合。这是信息不够具体的合理结果，不该通过断言强行缩窄成喜欢的某一种。',
  '先写死一个对象观察每个键的返回类型，再泛化为工具函数。需要时使用，不要为了包装一句属性访问，让简单代码反而更难理解。'
 ],example:'function read<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconst lesson = {title: "星图", minutes: 20};\nconsole.log(read(lesson, "minutes") * 2);\nconsole.log(read(lesson, "title"));',expectedOutput:'40\n星图\n',
 tokens:[['keyof T','对象允许的键类型。'],['K extends keyof T','键必须属于对象。'],['T[K]','所选键对应的值类型。']],quiz:['返回类型T[K]表达什么？',['固定为字符串','键K在T中对应的属性类型','对象的字段数量'],1,'键与返回值保持对应。'],tip:'合法键和字段值类型是一对关系。',
 practice:['修复拼错的属性名。','function read<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(read({minutes: 20}, "minute"));','function read<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(read({minutes: 20}, "minutes"));','20\n'],
 check:['应读取调用者指定的键。','function read<T, K extends keyof T>(item: T, key: K): T[K] { return item["title"]; }\nconsole.log(read({title: "星图", minutes: 15}, "minutes"));','function read<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(read({title: "星图", minutes: 15}, "minutes"));','15\n'],
 write:['用 keyof 约束泛型函数的键，读取 {label:"练习", score:80} 的 score，加 5 后输出。','function get<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(get({label: "练习", score: 80}, "score") + 5);','85\n']
});
add('typescript-28','readonly-boundary',{
 title:'readonly是静态约定，不是运行时深冻结',objective:'区分只读引用、浅层约束与复制，明确修改边界。',keyword:'readonly',reference:'2/objects.html',
 paragraphs:[
  'readonly约束通过某个类型视角进行的赋值，不自动复制对象，也不自动在运行时冻结数据。两个变量若引用同一个对象，通过可写别名修改，读者仍可能看到变化。',
  '示例把可写对象交给只读视角，再通过原对象把minutes改为20。只读视角读取也得到20；它禁止的是经由该视角写字段，不保证对象永远不会变化。',
  '普通readonly字段通常是浅层约束。字段本身不能重新赋值，不等于该字段指向对象的内部也只读；需要按实际层次声明，或采用明确的不可变数据更新方式。',
  'as const可以保留字面量并提供更深的只读推断，但仍是编译期机制，不会自动调用Object.freeze。运行时冻结也有浅层边界，要根据场景分别处理。',
  '只读数组禁止通过该数组视角push或覆盖元素，但如果元素是可变对象，内部字段仍可能改变。想生成独立草稿，应该复制需要独立修改的层，而不是只换一个类型标签。',
  '函数不需要修改输入时，可以接受只读参数，让意图更清楚。若输出需要变动，就生成新值；不要依靠断言去掉readonly，把约定悄悄破坏。'
 ],example:'const source = {minutes: 10};\nconst view: {readonly minutes: number} = source;\nsource.minutes = 20;\nconsole.log(view.minutes);',expectedOutput:'20\n',
 tokens:[['readonly','限制通过当前类型视角写入。'],['别名','多个名字引用同一个对象。'],['Object.freeze','运行时冻结机制，本层生效。']],quiz:['声明readonly后，其他可写别名还能改变原对象吗？',['可能可以','绝对不能','对象会自动复制'],0,'readonly没有自动复制或冻结原对象。'],tip:'类型视角、引用关系和运行时行为分开判断。',
 practice:['不修改只读输入，生成更新后的新对象。','const source: {readonly minutes: number} = {minutes: 10};\nsource.minutes = 20;\nconsole.log(source.minutes);','const source: {readonly minutes: number} = {minutes: 10};\nconst next = {...source, minutes: 20};\nconsole.log(next.minutes);','20\n'],
 check:['保留原值10，再生成20，不能改原对象。','const original = {minutes: 10};\nconst view: {readonly minutes: number} = original;\noriginal.minutes = 20;\nconsole.log(view.minutes);','const original = {minutes: 10};\nconst view: {readonly minutes: number} = original;\nconst next = {...original, minutes: 20};\nconsole.log(view.minutes);','10\n'],
 write:['函数接收只读数字数组 [2,3]，返回每项翻倍的新数组。先输出原数组，再输出结果，行内用逗号连接。','function double(values: readonly number[]): number[] { return values.map(value => value * 2); }\nconst original = [2, 3];\nconsole.log(original.join(","));\nconsole.log(double(original).join(","));','2,3\n4,6\n']
});
const goProgram = (body, helpers = '', imports = ['fmt']) => 'package main\n\nimport (\n' + imports.map(name => '\t"' + name + '"').join('\n') + '\n)\n\n' + helpers + '\nfunc main() {\n' + body + '\n}\n';

add('go-2','zero-and-conversion',{
 title:'零值与显式转换：声明后究竟存着什么',objective:'识别常用零值，并在计算前选择正确的数值类型。',keyword:'float64',reference:'doc/effective_go#initialization',
 paragraphs:[
  'Go变量声明后有零值，不是未经初始化的随机内容。int通常为0，bool为false，string为空字符串，指针、切片、map、通道和接口有各自的nil零值；这些零值的可用操作并不都相同。',
  '示例先输出int零值，再计算5除以2。两个整数变量相除得到整数2；把已经算出的2转换成float64不会恢复丢掉的小数部分。',
  '想得到2.5，要在除法发生之前转换操作数。float64(total)/float64(count)先改变参与运算的值类型，再计算；括号位置决定转换发生在计算前还是计算后。',
  '不同数值类型通常不能直接混算，需要明确转换。转换不是自动的范围校验，大整数转换为更窄类型可能丢失信息，浮点数转整数会丢掉小数部分。',
  '零值不等于所有操作都安全。例如nil切片可append，nil map可读取但不能直接写入键。每种类型需要按自身规则理解，后续课程会分别练习。',
  '验证平均值时用不能整除的数，而不只用10除以2。只测试刚好整除的例子，会让错误的转换顺序看起来也完全正确。'
 ],example:goProgram('var count int\nfmt.Println(count)\ntotal, days := 5, 2\nfmt.Println(float64(total) / float64(days))'),expectedOutput:'0\n2.5\n',
 tokens:[['零值','变量未显式赋值时的确定初始值。'],['float64','双精度浮点数类型和显式转换写法。'],[':=','声明并初始化局部变量。']],quiz:['float64(5整数变量/2整数变量)能得到2.5吗？',['能','不能，除法先截去了小数','取决于输出字体'],1,'先整数除法后转换只能得到2。'],tip:'类型选择要发生在需要精度的运算之前。',
 practice:['修复平均值只得到2的问题。',goProgram('total, days := 5, 2\nfmt.Println(float64(total / days))'),goProgram('total, days := 5, 2\nfmt.Println(float64(total) / float64(days))'),'2.5\n'],
 check:['需要三分半钟，不能先截断。',goProgram('seconds := 210\nfmt.Println(float64(seconds / 60))'),goProgram('seconds := 210\nfmt.Println(float64(seconds) / 60)'),'3.5\n'],
 write:['将7分钟均分为2次，输出每次浮点分钟数。',goProgram('minutes, sessions := 7, 2\naverage := float64(minutes) / float64(sessions)\nfmt.Println(average)'),'3.5\n']
});
add('go-5','array-slice',{
 title:'数组复制，切片共享：别把两种容器看成一样',objective:'区分固定长度数组的值复制与切片的底层共享。',keyword:'fmt',reference:'doc/effective_go#slices',
 paragraphs:[
  '数组的长度属于类型，[2]int与[3]int是不同类型。切片[]int则描述一段可变长度的视图，包含对底层数组的引用、长度和容量；切片不是“长度可变的数组值复制”。',
  '把数组赋给另一个变量，会复制数组值。示例修改复制数组的第0项，原数组仍为1；若元素本身含引用，内部所指数据还要另行分析。',
  '把切片赋给另一个变量，只复制切片描述信息，通常仍共享底层数组。示例通过副本修改第0项，原切片也读到9，因为两者看的是同一格数据。',
  '想得到独立的元素容器，可以make同长度切片再copy。copy复制元素，不自动深复制元素内部的指针、map或其他切片，这个层次不能混淆。',
  '切片表达式的结束下标不包含在结果里，越界切片或访问会panic。先确认长度，再决定边界；容量与append的关系会在后面的专课单独分析。',
  '画两列变量名和底层格子，用箭头指出哪些名字共享数据。比起只背“切片是引用”，跟踪具体哪次写入会被谁看到更有用。'
 ],example:goProgram('a := [2]int{1, 2}\nb := a\nb[0] = 9\ns := []int{1, 2}\nt := s\nt[0] = 9\nfmt.Println(a[0], b[0])\nfmt.Println(s[0], t[0])'),expectedOutput:'1 9\n9 9\n',
 tokens:[['[2]int','固定长度数组类型。'],['[]int','切片类型。'],['copy','复制元素到另一个容器。']],quiz:['直接赋值切片后修改元素，原切片可能改变吗？',['可能，共享底层数组','绝不会','只有字符串切片会'],0,'赋值复制描述信息，不自动复制底层元素。'],tip:'先确定容器独立性，再修改。',
 practice:['修改副本，不改变原切片。',goProgram('original := []int{1, 2}\ndraft := original\ndraft[0] = 9\nfmt.Println(original[0])'),goProgram('original := []int{1, 2}\ndraft := make([]int, len(original))\ncopy(draft, original)\ndraft[0] = 9\nfmt.Println(original[0])'),'1\n'],
 check:['读取第二项，避免越界访问。',goProgram('items := []int{4, 8}\nfmt.Println(items[2])'),goProgram('items := []int{4, 8}\nfmt.Println(items[1])'),'8\n'],
 write:['复制含 3 和 5 的整数数组，把副本第二项改成 10，依次输出原数组和副本的第二项。',goProgram('original := [2]int{3, 5}\ndraft := original\ndraft[1] = 10\nfmt.Println(original[1], draft[1])'),'5 10\n']
});
add('go-6','multiple-results',{
 title:'多返回值：结果与错误分别接住',objective:'处理value、error约定，避免把失败结果当成有效值。',keyword:'err',reference:'doc/effective_go#multiple-returns',
 paragraphs:[
  'Go函数可以返回多个值。常见约定是结果在前、error在后；成功时err为nil，失败时调用者应先处理错误，再决定结果是否还能使用。具体可用性仍以函数文档为准。',
  '示例读取非法数字，strconv.Atoi返回错误。代码检查err并输出“格式错误”，没有把伴随返回的0当成用户真的输入了0；这能保留失败与合法零值的区别。',
  '短变量声明可以一次接住两个结果。用下划线丢弃错误虽然能编译，但也放弃了失败信息，输入转换、文件和网络操作一般不该这样处理。',
  '错误处理经常采用提前return，让成功路径继续向下。并不是每一层都应该打印错误；底层可以附加上下文返回，由负责交互的一层决定如何展示。',
  '返回多个值并不会把它们装成一个普通元组变量。调用处的接收数量要符合函数签名；不需要的返回值可以明确丢弃，但要有可解释的理由。',
  '至少测试合法正数、合法0和非法文字。只有“成功时能算对”还不够，错误路径能否停止后续处理，也是本课需要独立完成的部分。'
 ],example:goProgram('value, err := strconv.Atoi("abc")\nif err != nil { fmt.Println("格式错误"); return }\nfmt.Println(value)', '', ['fmt','strconv']),expectedOutput:'格式错误\n',
 tokens:[['value, err','分别接收结果和错误。'],['err != nil','检查是否失败。'],['return','错误处理后停止当前函数。']],quiz:['Atoi失败时返回0，可以当成用户输入0吗？',['可以','不可以，先看err','只要程序没有panic就可以'],1,'失败与合法0由错误返回值区分。'],tip:'先处理错误，再使用结果。',
 practice:['非法输入应输出格式错误，而不是0。',goProgram('value, err := strconv.Atoi("bad")\n_ = err\nfmt.Println(value)','',['fmt','strconv']),goProgram('value, err := strconv.Atoi("bad")\nif err != nil { fmt.Println("格式错误"); return }\nfmt.Println(value)','',['fmt','strconv']),'格式错误\n'],
 check:['合法的0应正常输出。',goProgram('value, err := strconv.Atoi("0")\nif err != nil || value == 0 { fmt.Println("错误"); return }\nfmt.Println(value)','',['fmt','strconv']),goProgram('value, err := strconv.Atoi("0")\nif err != nil { fmt.Println("错误"); return }\nfmt.Println(value)','',['fmt','strconv']),'0\n'],
 write:['解析文字12，检查错误，成功后输出翻倍结果。',goProgram('value, err := strconv.Atoi("12")\nif err != nil { fmt.Println("错误"); return }\nfmt.Println(value * 2)','','fmt,strconv'.split(',')),'24\n']
});
add('go-8','map-comma-ok',{
 title:'map的零值与缺失键：用ok分清',objective:'识别不存在的键与存在但值为0的键，正确初始化可写map。',keyword:'ok',reference:'doc/effective_go#maps',
 paragraphs:[
  '读取map中不存在的键会得到值类型的零值。对map[string]int来说就是0，但这不证明键一定存在；某个学生真实记录为0分钟时也会读到0。',
  'value, ok := records[key]同时返回值和存在性。ok为true表示键存在，与value是否为0无关；示例保留真实的0，并把不存在的键显示为缺失。',
  'nil map允许读取、len和delete，但不能直接写入新键。需要写入时用make或map字面量初始化；这与nil切片可以append的行为不同。',
  '遍历map的顺序没有保证。展示有序报表时先取键并排序，不能把一次运行的输出顺序当成语言契约；基础查询例子只访问明确的键。',
  'map赋值不会深复制记录，两变量通常操作同一份底层映射。需要独立草稿时逐项复制，并继续考虑值里是否包含其他引用。',
  '练习至少覆盖已存在的0、已存在的正数、不存在的键以及尚未初始化的map。每种情况分别说明能读什么、能否写入，而不把它们都叫作“空”。'
 ],example:goProgram('records := map[string]int{"A": 0}\nvalue, ok := records["A"]\nfmt.Println(value, ok)\n_, ok = records["B"]\nfmt.Println(ok)'),expectedOutput:'0 true\nfalse\n',
 tokens:[['value, ok','同时取得值和键存在性。'],['make','初始化可写的映射。'],['nil map','可以读，直接写会panic。']],quiz:['读到0足以判断键不存在吗？',['足够','不够，需要ok','只有英文键足够'],1,'0也可能是存在键的合法值。'],tip:'存在性与值的大小是两回事。',
 practice:['0是已记录，不能当作缺失。',goProgram('records := map[string]int{"A": 0}\nvalue, ok := records["A"]\n_ = ok\nfmt.Println(value > 0)'),goProgram('records := map[string]int{"A": 0}\n_, ok := records["A"]\nfmt.Println(ok)'),'true\n'],
 check:['初始化map后再写，输出存在标记。',goProgram('var records map[string]int\nrecords["A"] = 5\n_, ok := records["A"]\nfmt.Println(ok)'),goProgram('records := make(map[string]int)\nrecords["A"] = 5\n_, ok := records["A"]\nfmt.Println(ok)'),'true\n'],
 write:['检查缺失的B，输出值0与存在标记false。',goProgram('records := map[string]int{"A": 5}\nvalue, ok := records["B"]\nfmt.Println(value, ok)'),'0 false\n']
});
add('go-10','method-sets',{
 title:'指针接收者：能调用方法，不等于满足接口',objective:'分清值与指针的方法集，以及可寻址变量的调用便利。',keyword:'*Counter',reference:'doc/effective_go#pointers_vs_values',
 paragraphs:[
  '方法接收者决定函数操作什么。值接收者收到值的副本，指针接收者收到指向原对象的位置；希望增加原计数器时，通常使用指针接收者。',
  'Counter的方法集中不包含仅在*Counter上声明的方法，而*Counter可以拥有值与指针接收者的方法。接口赋值要看方法集是否满足，不只看你平时能否写出某次调用。',
  '可寻址的Counter变量调用指针方法时，语言允许自动取地址的便利写法。这个便利不代表Counter值就自动实现了要求该方法的接口；示例把&counter赋给接口。',
  '接口值内部保存动态类型和值。通过接口调用Add后，实际指针接收者修改原对象，随后读取原计数器得到1。把接收者改成值会改变修改效果。',
  '并不是所有临时值或表达式都能自动取地址。遇到方法集报错时先检查接收者类型和对象是否可寻址，避免到处加星号碰运气。',
  '指针不自动提供并发安全。多个goroutine同时改同一计数器，仍需要同步；本课先保证单线程下的修改与接口关系讲清楚。'
 ],example:goProgram('counter := Counter{}\nvar adder Adder = &counter\nadder.Add()\nfmt.Println(counter.N)','type Counter struct { N int }\nfunc (c *Counter) Add() { c.N++ }\ntype Adder interface { Add() }'),expectedOutput:'1\n',
 tokens:[['*Counter','指向Counter的指针类型。'],['方法集','决定一个类型可以满足哪些接口。'],['&counter','取得可寻址变量的位置。']],quiz:['只有*Counter声明Add时，赋给Adder通常应传？',['Counter值','*Counter指针','随便一个整数'],1,'接口匹配依据方法集。'],tip:'自动取地址的调用便利不是接口赋值规则。',
 practice:['接口需要指针接收者方法，修正传入类型。',goProgram('counter := Counter{}\nvar adder Adder = counter\nadder.Add()\nfmt.Println(counter.N)','type Counter struct { N int }\nfunc (c *Counter) Add() { c.N++ }\ntype Adder interface { Add() }'),goProgram('counter := Counter{}\nvar adder Adder = &counter\nadder.Add()\nfmt.Println(counter.N)','type Counter struct { N int }\nfunc (c *Counter) Add() { c.N++ }\ntype Adder interface { Add() }'),'1\n'],
 check:['指针应指向原计数器，而不是另一个副本。',goProgram('counter := Counter{N: 5}\ndraft := counter\npointer := (*Counter)(&draft)\npointer.Add()\nfmt.Println(counter.N)','type Counter struct { N int }\nfunc (c *Counter) Add() { c.N++ }'),goProgram('counter := Counter{N: 5}\npointer := (*Counter)(&counter)\npointer.Add()\nfmt.Println(counter.N)','type Counter struct { N int }\nfunc (c *Counter) Add() { c.N++ }'),'6\n'],
 write:['从2开始，经指针方法增加两次，输出4。',goProgram('counter := Counter{N: 2}\npointer := &counter\npointer.Add()\npointer.Add()\nfmt.Println(counter.N)','type Counter struct { N int }\nfunc (c *Counter) Add() { c.N++ }'),'4\n']
});
add('go-11','typed-nil-interface',{
 title:'接口里的nil指针，为什么不等于nil接口',objective:'理解接口的动态类型和值，正确返回无错误。',keyword:'nil',reference:'doc/faq#nil_error',
 paragraphs:[
  '接口可以粗略理解为携带动态类型和动态值的一对信息。只有这两部分都没有时，接口本身才是nil；一个接口装着某种指针类型与nil指针值，仍带着动态类型。',
  '示例先声明*Issue指针为nil，再赋给error接口。pointer==nil为true，err==nil却为false，因为error里已经装入了*Issue类型。',
  '函数返回error时，成功路径应直接return nil。若先声明一个具体错误指针，再把这个nil指针返回成error，调用者可能误以为失败，进入错误分支。',
  '这不意味着所有带nil指针的接口都不能调用方法。方法是否能够处理nil接收者由实现决定；若方法直接访问字段则可能panic，不能一概而论。',
  '不要为了判断所有接口是否“内部为空”到处使用反射。先把函数契约和返回值写清楚，明确返回nil接口通常就能消除这类错误来源。',
  '测试应直接比较函数返回的error与nil，同时覆盖成功和失败路径。只打印错误文字可能掩盖接口中仍携带动态类型这一事实。'
 ],example:goProgram('var pointer *Issue\nvar err error = pointer\nfmt.Println(pointer == nil)\nfmt.Println(err == nil)','type Issue struct{}\nfunc (*Issue) Error() string { return "失败" }'),expectedOutput:'true\nfalse\n',
 tokens:[['error','由Error方法约定构成的接口。'],['nil接口','没有动态类型与动态值。'],['typed nil','具体指针为nil，但赋给接口后仍保留动态类型。']],quiz:['nil的*Issue赋给error以后，error一定等于nil吗？',['一定','不一定，通常保留了动态类型','只取决于错误文字'],1,'接口带动态类型时不是nil接口。'],tip:'无错误直接return nil。',
 practice:['成功函数应返回真正的nil接口。',goProgram('fmt.Println(load() == nil)','type Issue struct{}\nfunc (*Issue) Error() string { return "失败" }\nfunc load() error { var issue *Issue; return issue }'),goProgram('fmt.Println(load() == nil)','type Issue struct{}\nfunc (*Issue) Error() string { return "失败" }\nfunc load() error { return nil }'),'true\n'],
 check:['识别携带nil指针的接口仍非nil。',goProgram('var pointer *Issue\nvar err error = pointer\nfmt.Println(err == nil)','type Issue struct{}\nfunc (*Issue) Error() string { return "失败" }'),goProgram('var pointer *Issue\nvar err error = pointer\nfmt.Println(err != nil)','type Issue struct{}\nfunc (*Issue) Error() string { return "失败" }'),'true\n'],
 write:['写 validate(n int) error，正数成功返回 nil，非正数返回错误。分行打印 validate(5) == nil 和 validate(0) != nil。',goProgram('fmt.Println(validate(5) == nil)\nfmt.Println(validate(0) != nil)','func validate(n int) error { if n <= 0 { return fmt.Errorf("必须为正数") }; return nil }'),'true\ntrue\n']
});
add('go-14','defer-arguments',{
 title:'defer何时算参数，何时执行函数',objective:'区分登记时的参数求值与退出时的逆序调用。',keyword:'defer',reference:'doc/effective_go#defer',
 paragraphs:[
  'defer把一次函数调用安排在当前函数返回之前执行。它不是等到程序结束才执行，也不是离开任意花括号代码块就执行；作用范围是当前函数。',
  '直接defer fmt.Println(n)时，参数n在登记这一刻就求值。示例登记时n是1，后来改成2并立即打印，最后延迟调用仍输出先前保存的1。',
  '延迟闭包若在执行时才读取外层变量，行为会不同。想明确保存当时的值，可以把它作为参数传给闭包，而不是依赖之后可能改变的变量。',
  '同一函数登记多个defer，执行时后登记的先执行。这适合先获取后释放的资源，但如果循环里大量登记，资源会到函数退出才释放，不是每次迭代自动释放。',
  '打开资源成功之后再登记关闭。失败时资源可能无效，不能还没检查错误就盲目defer访问它；需要时把每次处理提取成一个短函数。',
  '先在纸上分两列写“登记顺序”和“执行顺序”，再预测输出。把参数何时求值和函数何时执行分开，才能解释后面的清理与返回逻辑。'
 ],example:goProgram('n := 1\ndefer fmt.Println(n)\nn = 2\nfmt.Println(n)'),expectedOutput:'2\n1\n',
 tokens:[['defer','安排当前函数返回前执行。'],['参数求值','直接调用参数在登记时确定。'],['后进先出','多个延迟调用逆序执行。']],quiz:['n=1时登记defer打印n，后来n=2，直接调用的参数是？',['1','2','随机'],0,'登记defer时已经计算了参数值。'],tip:'参数求值时间与函数执行时间是两件事。',
 practice:['需要输出登记时的1，给延迟闭包显式传值。',goProgram('n := 1\ndefer func() { fmt.Println(n) }()\nn = 2'),goProgram('n := 1\ndefer func(value int) { fmt.Println(value) }(n)\nn = 2'),'1\n'],
 check:['先输出正文，再依次清理B、A。',goProgram('defer fmt.Println("B")\ndefer fmt.Println("A")\nfmt.Println("正文")'),goProgram('defer fmt.Println("A")\ndefer fmt.Println("B")\nfmt.Println("正文")'),'正文\nB\nA\n'],
 write:['函数先输出工作，退出时输出结束。',goProgram('defer fmt.Println("结束")\nfmt.Println("工作")'),'工作\n结束\n']
});
add('go-16','slice-capacity-append',{
 title:'append以后，切片还共享吗',objective:'区分长度、容量与扩容，不依赖未规定的增长倍率。',keyword:'append',reference:'blog/slices-intro',
 paragraphs:[
  'len是当前可访问元素数，cap是从切片起点到底层数组末尾可利用的容量。容量不是已经有的元素数，不能因为cap为3就直接访问len为1的切片下标2。',
  'append返回更新后的切片。容量足够时可以继续利用原底层数组，容量不足时分配新底层数组并复制元素；无论哪种情况都应接住返回值。',
  '示例让两个切片共享容量为2的底层数组。向长度1的视图追加9，会写到同一底层数组的第二格，因此另一视图原来的2也变成9。',
  '完整切片表达式s[:1:1]可以把新视图的容量限制为1，再append时就需要新底层数组。但修改追加前已有的第0项仍会共享，不要误认为限制容量等于立即复制。',
  '扩容的具体倍率属于实现细节，不应用“每次必翻倍”等假设写业务。需要独立元素容器时明确make与copy，代码意图比碰巧触发一次扩容更清楚。',
  '验证共享关系时分别构造容量足够和不足的情况，输出两个视图的元素，不只观察len。每次append都重新画出底层格子，说明哪次继续共享、哪次换了底层。'
 ],example:goProgram('base := []int{1, 2}\nview := base[:1]\nview = append(view, 9)\nfmt.Println(base)\nfmt.Println(view)'),expectedOutput:'[1 9]\n[1 9]\n',
 tokens:[['len','当前可访问的元素数量。'],['cap','可利用的底层容量。'],['append','返回更新后的切片，可能更换底层数组。']],quiz:['容量足够的append一定新建独立底层数组吗？',['一定','不一定，可能继续共享','只看变量名'],1,'容量充足时可以复用底层数组。'],tip:'总接住append返回值，别猜扩容倍率。',
 practice:['追加时不要覆盖原数组第二格，限制追加视图容量。',goProgram('base := []int{1, 2}\nview := base[:1]\nview = append(view, 9)\nfmt.Println(base)'),goProgram('base := []int{1, 2}\nview := base[:1:1]\nview = append(view, 9)\nfmt.Println(base)'),'[1 2]\n'],
 check:['接住append返回值，新切片应有两项。',goProgram('items := []int{1}\n_ = append(items, 2)\nfmt.Println(len(items))'),goProgram('items := []int{1}\nitems = append(items, 2)\nfmt.Println(len(items))'),'2\n'],
 write:['先复制切片 [1,2]，在副本上追加 3，打印原切片和新切片的长度。',goProgram('original := []int{1, 2}\ndraft := make([]int, len(original))\ncopy(draft, original)\ndraft = append(draft, 3)\nfmt.Println(len(original), len(draft))'),'2 3\n']
});
add('go-19','reader-eof',{
 title:'读取的n与EOF：先处理读到的数据',objective:'遵守io.Reader契约，避免丢失带结束标记返回的最后一段数据。',keyword:'Read',reference:'pkg/io/#Reader',
 paragraphs:[
  'io.Reader.Read把最多len(buffer)字节写入缓冲区，返回实际数量n和错误。n可以小于缓冲区长度，一次Read不保证填满，也不保证把整个输入读完。',
  'Reader允许同一次返回n>0并带io.EOF。调用方应先处理本次的buffer[:n]，再处理错误；如果先看到EOF就return，可能把最后一批有效字节丢掉。',
  '示例用一个可控Reader一次返回Hi与EOF，先打印读到的Hi，再输出结束标记。这个实现有意展示契约允许的边界，不把某个文件读取器的偶然行为当成全部规则。',
  '缓冲区中只有前n个字节是本次读到的数据。输出整个缓冲区可能混入零字节或上一轮遗留内容；不能用缓冲区容量代替本次实际长度。',
  'EOF通常表示正常结束，其他错误需要反馈。循环读取还要考虑Reader具体约定，不应把没有进展的读取无限忙等；实际任务可以优先使用io.ReadAll、io.Copy或Scanner等合适工具。',
  '字节不等于汉字数量。UTF-8字符可能跨越多次Read，按任意字节块当完整文字处理会截断字符；处理文本时应选择合适的解码与分行工具。'
 ],example:goProgram('buffer := make([]byte, 8)\nn, err := (LastReader{}).Read(buffer)\nif n > 0 { fmt.Println(string(buffer[:n])) }\nfmt.Println(err == io.EOF)','type LastReader struct{}\nfunc (LastReader) Read(p []byte) (int,error) { return copy(p, "Hi"), io.EOF }',['fmt','io']),expectedOutput:'Hi\ntrue\n',
 tokens:[['Read','可能同时返回数据和结束标记。'],['buffer[:n]','本次实际读到的字节。'],['io.EOF','输入结束标记。']],quiz:['Read返回n>0和EOF时应？',['先处理前n字节，再结束','直接丢弃缓冲区','把整个缓冲区都当有效数据'],0,'结束标记不抹掉同时返回的数据。'],tip:'先看n，再处理err。',
 practice:['EOF同时带来的最后字节也要输出。',goProgram('buffer := make([]byte, 8)\nn, err := (LastReader{}).Read(buffer)\nif err != nil { return }\nfmt.Println(string(buffer[:n]))','type LastReader struct{}\nfunc (LastReader) Read(p []byte) (int,error) { return copy(p, "Hi"), io.EOF }',['fmt','io']),goProgram('buffer := make([]byte, 8)\nn, err := (LastReader{}).Read(buffer)\nif n > 0 { fmt.Println(string(buffer[:n])) }\nif err != nil { return }','type LastReader struct{}\nfunc (LastReader) Read(p []byte) (int,error) { return copy(p, "Hi"), io.EOF }',['fmt','io']),'Hi\n'],
 check:['只输出实际读取的前n字节。',goProgram('buffer := make([]byte, 4)\nn, _ := strings.NewReader("OK").Read(buffer)\n_ = n\nfmt.Println(string(buffer))','',['fmt','strings']),goProgram('buffer := make([]byte, 4)\nn, _ := strings.NewReader("OK").Read(buffer)\nfmt.Println(string(buffer[:n]))','',['fmt','strings']),'OK\n'],
 write:['从文字Go读取两个字节，输出实际内容和数量。',goProgram('buffer := make([]byte, 8)\nn, err := strings.NewReader("Go").Read(buffer)\nif err != nil && n == 0 { fmt.Println("错误"); return }\nfmt.Println(string(buffer[:n]))\nfmt.Println(n)','','fmt,strings'.split(',')),'Go\n2\n']
});
add('go-25','goroutine-arguments',{
 title:'启动不代表完成：把参数传清，把任务等齐',objective:'用WaitGroup等待goroutine，并避免依赖调度与输出顺序。',keyword:'Wait',reference:'tour/concurrency/1',
 paragraphs:[
  'go调用会启动并发任务，当前函数继续往下走。main返回时程序不会自动等所有goroutine结束；用睡一会儿碰运气，既不可靠也可能白白拖慢程序。',
  'WaitGroup记录尚未结束的任务数。启动前Add，每个任务结束时Done，主流程Wait。先登记再启动，避免任务还没被计入就开始等待的时序错误。',
  '示例把循环中的数字显式作为参数传给任务，用缓冲通道收集平方，等待后再求和。结果14不依赖三个任务谁先完成，因此可稳定验证。',
  '本课程Go版本采用Go1.23；用:=声明的循环变量具有较新的逐次迭代语义，不能照搬旧版本闭包陷阱作为当前必然现象。显式参数仍能让数据来源更清楚，共享外部变量依然需要分析。',
  'WaitGroup只等待，不保护共享写入。多个任务直接total+=value仍可能产生数据竞争；示例让各任务发送结果，再由一个接收者累计，职责更明确。',
  '不要把并发输出的偶然顺序当标准答案。要展示有序记录，可以收集编号后排序；也不要一口气启动无限任务，数量较大时应进一步限制并发度。'
 ],example:goProgram('var wg sync.WaitGroup\nresults := make(chan int, 3)\nfor i := 1; i <= 3; i++ { wg.Add(1); go func(value int) { defer wg.Done(); results <- value * value }(i) }\nwg.Wait()\nclose(results)\ntotal := 0\nfor value := range results { total += value }\nfmt.Println(total)','','fmt,sync'.split(',')),expectedOutput:'14\n',
 tokens:[['Add','启动前登记任务数量。'],['Done','任务结束时抵消一次登记。'],['Wait','等待已登记任务全部完成。']],quiz:['WaitGroup会自动保护total的并发写入吗？',['会','不会，只负责等待','只有int会'],1,'等待完成与互斥访问是两件事。'],tip:'先登记，后启动；别把睡眠当同步。',
 practice:['每个任务应处理自己的输入，不固定算1。',goProgram('var wg sync.WaitGroup\nresults := make(chan int, 3)\nfor i := 1; i <= 3; i++ { wg.Add(1); go func(value int) { defer wg.Done(); results <- 1 }(i) }\nwg.Wait(); close(results)\ntotal := 0; for n := range results { total += n }; fmt.Println(total)','','fmt,sync'.split(',')),goProgram('var wg sync.WaitGroup\nresults := make(chan int, 3)\nfor i := 1; i <= 3; i++ { wg.Add(1); go func(value int) { defer wg.Done(); results <- value }(i) }\nwg.Wait(); close(results)\ntotal := 0; for n := range results { total += n }; fmt.Println(total)','','fmt,sync'.split(',')),'6\n'],
 check:['任务登记数量必须与Done次数一致。',goProgram('var wg sync.WaitGroup\nwg.Add(2)\ngo func() { defer wg.Done() }()\nwg.Wait()\nfmt.Println("完成")','','fmt,sync'.split(',')),goProgram('var wg sync.WaitGroup\nwg.Add(1)\ngo func() { defer wg.Done() }()\nwg.Wait()\nfmt.Println("完成")','','fmt,sync'.split(',')),'完成\n'],
 write:['启动两个任务分别发送5与7，等待完成，收集合计输出12。',goProgram('var wg sync.WaitGroup\nresults := make(chan int, 2)\nfor _, value := range []int{5, 7} { wg.Add(1); go func(n int) { defer wg.Done(); results <- n }(value) }\nwg.Wait(); close(results)\ntotal := 0; for n := range results { total += n }; fmt.Println(total)','','fmt,sync'.split(',')),'12\n']
});
add('go-26','channel-protocol',{
 title:'通道何时结束：关闭、缓冲与ok',objective:'明确发送者的关闭责任，区分合法零值与已关闭。',keyword:'chan',reference:'tour/concurrency/4',
 paragraphs:[
  '通道用于传递值与协调任务。无缓冲发送需要接收方配合，缓冲通道在未满时可先存值；它不是无限队列，容量用完后发送仍会阻塞。',
  '关闭通道表示不会再发送，不表示立即丢弃缓冲里的数据。示例先发送0再关闭，第一次接收仍得到0且ok为true，第二次才得到零值与false。',
  'value, ok := <-channel中的ok说明是否取到了实际发送的值。只判断value==0会把合法的0误认为结束；range通道则持续接收直到关闭且数据读完。',
  '通常由知道所有发送已完成的一方关闭通道。接收者不应随意关闭仍可能被写入的通道；向已关闭通道发送或重复关闭会panic。',
  '通道不一定都需要关闭。如果接收次数事先确定，并且没有人在等结束信号，可以通过其他协议结束；关闭是通信约定的一部分，不是释放内存的通用按钮。',
  'nil通道的发送和接收会阻塞。检查是否make、容量是否足够、关闭责任归谁，比遇到卡住就随便加buffer更可靠。'
 ],example:goProgram('values := make(chan int, 1)\nvalues <- 0\nclose(values)\nfirst, ok := <-values\nfmt.Println(first, ok)\nlast, ok := <-values\nfmt.Println(last, ok)'),expectedOutput:'0 true\n0 false\n',
 tokens:[['chan int','传递整数的通道。'],['close','声明发送结束。'],['ok','此次是否收到真实发送的值。']],quiz:['关闭有缓冲数据的通道，会立刻丢弃数据吗？',['会','不会，可继续读完','只保留负数'],1,'关闭禁止未来发送，不删除已发送数据。'],tip:'零值与结束由ok分清。',
 practice:['通道中需要容纳两个值，避免第二次发送阻塞。',goProgram('values := make(chan int, 1)\nvalues <- 2; values <- 3; close(values)\ntotal := 0; for n := range values { total += n }; fmt.Println(total)'),goProgram('values := make(chan int, 2)\nvalues <- 2; values <- 3; close(values)\ntotal := 0; for n := range values { total += n }; fmt.Println(total)'),'5\n'],
 check:['收到合法的0时，应显示true。',goProgram('values := make(chan int, 1)\nvalues <- 0; close(values)\nn, ok := <-values\n_ = ok\nfmt.Println(n != 0)'),goProgram('values := make(chan int, 1)\nvalues <- 0; close(values)\n_, ok := <-values\nfmt.Println(ok)'),'true\n'],
 write:['向容量2的通道发送4、6，关闭后range累计并输出10。',goProgram('values := make(chan int, 2)\nvalues <- 4; values <- 6; close(values)\ntotal := 0\nfor value := range values { total += value }\nfmt.Println(total)'),'10\n']
});
add('go-27','context-cancel',{
 title:'取消信号不是强行终止：让任务主动响应',objective:'使用context传递取消，并在工作边界检查信号。',keyword:'ctx',reference:'pkg/context/',
 paragraphs:[
  'context传递取消、截止时间和请求范围的信息。调用cancel只是发出信号，不会强行杀死goroutine；任务必须观察Done或Err，并让阻塞操作支持取消才能及时停止。',
  'WithCancel从父context派生子context并返回cancel函数。不再需要时调用cancel有助于释放相关资源；常见写法是创建成功后defer cancel。',
  '示例先取消，再在工作前检查ctx.Err。检测到取消就输出“已取消”并返回，没有继续产出成功结果。这是确定性的边界例子，不靠睡眠猜测信号是否到达。',
  '长任务不能只在开始时检查一次。循环中的合适边界、网络请求、通道等待等都应考虑取消；阻塞在不支持取消的操作里，外部信号本身无法自动解救。',
  '当select的多个分支同时就绪时，不能假定取消分支必然优先。如果要求进入关键操作前先确认未取消，应明确检查并理解检查之后仍可能发生的状态变化。',
  'context不适合装所有可选参数，也不替代WaitGroup等待退出。取消负责表达“请停止”，等待负责确认“已经结束”，两项责任要分别设计。'
 ],example:goProgram('ctx, cancel := context.WithCancel(context.Background())\ndefer cancel()\ncancel()\nif ctx.Err() != nil { fmt.Println("已取消"); return }\nfmt.Println("继续")','','fmt,context'.split(',')),expectedOutput:'已取消\n',
 tokens:[['ctx.Err()','观察是否已取消或超时。'],['cancel','发送取消信号。'],['Done','关闭后可供等待者观察的信号通道。']],quiz:['调用cancel会自动杀死所有相关goroutine吗？',['会','不会，需要任务配合响应','只有主函数会'],1,'取消是协作协议，不是强制终止。'],tip:'发出取消与确认退出要分别完成。',
 practice:['已取消时不继续执行工作。',goProgram('ctx, cancel := context.WithCancel(context.Background())\ndefer cancel(); cancel()\n_ = ctx\nfmt.Println("继续")','','fmt,context'.split(',')),goProgram('ctx, cancel := context.WithCancel(context.Background())\ndefer cancel(); cancel()\nif ctx.Err() != nil { fmt.Println("已取消"); return }\nfmt.Println("继续")','','fmt,context'.split(',')),'已取消\n'],
 check:['未取消时应继续，不能把条件写反。',goProgram('ctx, cancel := context.WithCancel(context.Background())\ndefer cancel()\nif ctx.Err() == nil { fmt.Println("已取消"); return }; fmt.Println("继续")','','fmt,context'.split(',')),goProgram('ctx, cancel := context.WithCancel(context.Background())\ndefer cancel()\nif ctx.Err() != nil { fmt.Println("已取消"); return }; fmt.Println("继续")','','fmt,context'.split(',')),'继续\n'],
 write:['创建子context并取消，确认Done可观察到关闭，输出收到取消。',goProgram('ctx, cancel := context.WithCancel(context.Background())\ndefer cancel(); cancel()\n<-ctx.Done()\nfmt.Println("收到取消")','','fmt,context'.split(',')),'收到取消\n']
});

add('sql-2', 'and-or-precedence', {
  title: '组合筛选：先把一句人话分成条件', objective: '用括号表达且与或的组合，不让运算优先级悄悄改变范围。', keyword: 'WHERE', reference: 'lang_expr.html',
  paragraphs: [
    '需求是“已完成，而且属于Java或Python的记录”。先写成两组：已完成；语言属于两个候选之一。两组之间是且，第二组内部是或。先理清人话，再写SQL。',
    'AND通常先于OR计算。done=1 AND lang=Java OR lang=Python会让所有Python记录进入结果，即使尚未完成；语法正确并不表示筛选范围符合需求。',
    '示例把语言条件放在括号里，再与done=1连接。括号不仅控制计算，也让审阅代码的人一眼看到业务分组；复杂条件不值得依赖读者背优先级。',
    '同一字段的多个候选值可以用IN表达，如lang IN两个名称。它适合有限名单，不等同模糊搜索；大小写、文本排序等规则还受具体数据库和列的排序规则影响。',
    '示例前面的WITH t(...) AS (VALUES...)用于准备一张只在本次查询中存在的小数据表，括号中是列名，每一组VALUES是一行。先把它看作练习输入，关注后面WHERE如何筛选。',
    'UPDATE和DELETE也常复用WHERE。先用相同条件SELECT出主键再检查范围，能减少误改；有NULL参与时还要考虑未知值，后面的NULL课会单独拆解。'
  ],
  example: "WITH t(id,lang,done) AS (VALUES(1,'Java',1),(2,'Python',0),(3,'Python',1)) SELECT id FROM t WHERE done=1 AND (lang='Java' OR lang='Python') ORDER BY id;", expectedOutput: '1\n3\n',
  tokens: [['AND','两侧条件同时成立。'],['OR','至少一个条件成立。'],['WHERE','筛选满足条件的行。']],
  quiz: ['“完成且属于A或B”怎样分组最明确？',['done=1 AND (A OR B)','(done=1 AND A) OR B','done=1 OR A OR B'],0,'先分语言候选，再与完成条件相交。'], tip: '写出反例，检查有没有误选。',
  practice: ['只选完成且编号1或2的行。','WITH t(id,done) AS (VALUES(1,1),(2,0),(3,1)) SELECT id FROM t WHERE done=1 AND id=1 OR id=2 ORDER BY id;','WITH t(id,done) AS (VALUES(1,1),(2,0),(3,1)) SELECT id FROM t WHERE done=1 AND (id=1 OR id=2) ORDER BY id;','1\n'],
  check: ['时长至少20，且语言为A或B。',"WITH t(id,lang,n) AS (VALUES(1,'A',10),(2,'B',30),(3,'C',40)) SELECT id FROM t WHERE n>=20 OR lang IN ('A','B') ORDER BY id;","WITH t(id,lang,n) AS (VALUES(1,'A',10),(2,'B',30),(3,'C',40)) SELECT id FROM t WHERE n>=20 AND lang IN ('A','B') ORDER BY id;",'2\n'],
  write: ['从1、2、3、4中选出大于1且小于4的数，升序输出。','WITH t(n) AS (VALUES(1),(2),(3),(4)) SELECT n FROM t WHERE n>1 AND n<4 ORDER BY n;','2\n3\n']
});
add('sql-3', 'stable-pagination', {
  title: '分页之前，先让排序稳定', objective: '给并列值添加唯一的第二排序键，理解LIMIT与OFFSET的边界。', keyword: 'ORDER', reference: 'lang_select.html',
  paragraphs: [
    '数据库表不是天然排好的一页纸。没有ORDER BY时，结果顺序没有保证；今天看到编号递增，不代表换索引、换执行计划后仍保持一样。',
    '只按分数倒序仍有问题：同分的两行谁在前没有被规定。分页切在同分处，可能出现顺序不稳定。加上唯一编号作第二排序键，才定义了完整的先后。',
    '示例先按score DESC，再按id ASC。同为90分时先取编号1，再取编号2。LIMIT 2 OFFSET 1表示跳过排好序的第一行，再最多取两行。',
    'LIMIT限制行数，不表示编号范围；OFFSET是跳过的行数，从0开始。最后一页不够指定数量时，数据库返回实际剩余行，不自动补空白记录。',
    '稳定排序解决同一数据集合的并列问题，却不能冻结变化中的数据。翻页期间若插入新记录，偏移分页仍可能重复或遗漏；持续变化的列表可进一步学习基于游标的分页。',
    '练习时同时准备并列分数、空结果和不足一页的数据。不要用没有ORDER BY的结果截图作为“正确顺序”的证据；查询要自己说清顺序。'
  ],
  example: 'WITH t(id,score) AS (VALUES(3,80),(2,90),(1,90)) SELECT id FROM t ORDER BY score DESC,id ASC LIMIT 2 OFFSET 1;', expectedOutput:'2\n3\n',
  tokens:[['ORDER BY','明确结果先后。'],['LIMIT','最多取多少行。'],['OFFSET','先跳过多少行。']], quiz:['两条记录同分，要稳定分页还需要？',['唯一的第二排序键','再增加LIMIT','依靠插入顺序'],0,'并列项也要有明确先后。'], tip:'分页必须与明确的排序一起设计。',
  practice:['按分数倒序取最高分的两行。','WITH t(id,score) AS (VALUES(1,60),(2,90),(3,80)) SELECT id FROM t ORDER BY score ASC,id LIMIT 2;','WITH t(id,score) AS (VALUES(1,60),(2,90),(3,80)) SELECT id FROM t ORDER BY score DESC,id LIMIT 2;','2\n3\n'],
  check:['每页2条，取第二页。','WITH t(id) AS (VALUES(1),(2),(3),(4),(5)) SELECT id FROM t ORDER BY id LIMIT 2 OFFSET 1;','WITH t(id) AS (VALUES(1),(2),(3),(4),(5)) SELECT id FROM t ORDER BY id LIMIT 2 OFFSET 2;','3\n4\n'],
  write:['用 VALUES 给出 t(id,n) 的三行 (3,20)、(2,30)、(1,30)。按时长 n 降序，同分按编号升序，输出前两行编号。','WITH t(id,n) AS (VALUES(3,20),(2,30),(1,30)) SELECT id FROM t ORDER BY n DESC,id ASC LIMIT 2;','1\n2\n']
});
add('sql-4', 'count-null', {
  title:'COUNT 数的是行还是有值的格子？', objective:'区分COUNT(*)、COUNT(列)与重复值，避免统计口径混淆。', keyword:'COUNT', reference:'lang_aggfunc.html',
  paragraphs:[
    '有三名学生，其中一人的成绩尚未录入。学生人数是3，有成绩的人数是2。这两个问题都可以计数，但口径不同；先说清“数什么”，再选择聚合函数。',
    'COUNT(*)统计结果集合中的行，包括某些列为NULL的行。COUNT(score)只统计score不为NULL的行，0分是一个真实数值，不能因为是假值就忽略。',
    'COUNT(DISTINCT score)还会去掉重复的非NULL成绩。两人都得80分时，成绩记录数是2，不同分数的种类只有1；去重不是默认行为。',
    '示例的四行包含0、80、80、NULL，所以人数4、有成绩3、不同成绩2。将这三个数字放在一起，更容易看出NULL、重复与0各自起的作用。',
    '没有任何输入行时，不带GROUP BY的COUNT仍产生一个结果0；分组查询则可能没有任何组。报表里的“零”与“没有这一行”，要根据展示需求分别处理。',
    '连接后的计数还取决于连接是否把一行变成多行。先确认输入行的粒度，再数人数或订单数；COUNT(*)不会自动知道你心里想数的是哪个实体。'
  ],
  example:'WITH t(score) AS (VALUES(0),(80),(80),(NULL)) SELECT COUNT(*),COUNT(score),COUNT(DISTINCT score) FROM t;',expectedOutput:'4\t3\t2\n',
  tokens:[['COUNT(*)','数结果行。'],['COUNT(score)','数该列非NULL的记录。'],['DISTINCT','在聚合前去掉重复的非NULL值。']],quiz:['COUNT(score)会忽略0分吗？',['会','不会，只忽略NULL','取决于正负号'],1,'0是非NULL的真实数值。'],tip:'人数、有效记录数、种类数是三种口径。',
  practice:['数出全部记录数，而不是已录入数量。','WITH t(score) AS (VALUES(10),(NULL),(20)) SELECT COUNT(score) FROM t;','WITH t(score) AS (VALUES(10),(NULL),(20)) SELECT COUNT(*) FROM t;','3\n'],
  check:['统计不同的有效成绩数量。','WITH t(score) AS (VALUES(80),(80),(90),(NULL)) SELECT COUNT(score) FROM t;','WITH t(score) AS (VALUES(80),(80),(90),(NULL)) SELECT COUNT(DISTINCT score) FROM t;','2\n'],
  write:['用 VALUES 准备 t(minutes)，四个值为 0、15、NULL、20。输出已记录时长的人数，0 分钟也算。','WITH t(minutes) AS (VALUES(0),(15),(NULL),(20)) SELECT COUNT(minutes) FROM t;','3\n']
});
add('sql-5', 'having-where', {
  title:'先筛记录，再筛分组：WHERE与HAVING', objective:'根据筛选发生的层次选择WHERE或HAVING。',keyword:'HAVING',reference:'lang_select.html',
  paragraphs:[
    '想找“本周总时长达到30分钟的语言”。输入是一条条学习记录，输出是一门门语言的总量。中间必须先按语言分组，才能知道各组加起来够不够。',
    'WHERE筛选原始行，在聚合前决定哪些记录参加计算。HAVING筛选聚合后的组，用SUM或COUNT表达对整组的要求；它们处理的层次不同。',
    '示例中A有10和25分钟，单条都不到30，但总和35达到要求。若用WHERE minutes>=30，会把A的两条记录都删掉，之后再也凑不出35。',
    'GROUP BY说明哪些行属于同一组。SELECT中展示分组键与明确聚合的列，避免依赖SQLite允许但语义容易含混的非分组列行为，也便于迁移到其他数据库。',
    '同一个查询可以同时使用WHERE和HAVING，例如先按日期挑本周记录，再按语言汇总，最后保留达到目标的组。阅读时沿着这个数据变化过程，而不只背书写顺序。',
    '校验分组查询可以先去掉HAVING看全部小计，再逐组手算筛选。结果出现少组、总量变小，先查是否把整组条件误放到逐行筛选中。'
  ],example:"WITH t(lang,n) AS (VALUES('A',10),('A',25),('B',20)) SELECT lang,SUM(n) FROM t GROUP BY lang HAVING SUM(n)>=30 ORDER BY lang;",expectedOutput:'A\t35\n',
  tokens:[['WHERE','在分组前筛行。'],['GROUP BY','把相同键的记录归组。'],['HAVING','按聚合结果筛组。']],quiz:['单条都不足30、合计35的一组，应如何筛出？',['WHERE n>=30','HAVING SUM(n)>=30','LIMIT 30'],1,'门槛针对合计，而不是单条。'],tip:'先判断需求针对一行还是一组。',
  practice:['保留合计至少20的组。',"WITH t(k,n) AS (VALUES('A',10),('A',15),('B',8)) SELECT k,SUM(n) FROM t WHERE n>=20 GROUP BY k HAVING SUM(n)>=20;","WITH t(k,n) AS (VALUES('A',10),('A',15),('B',8)) SELECT k,SUM(n) FROM t GROUP BY k HAVING SUM(n)>=20;",'A\t25\n'],
  check:['只要至少有两条记录的语言。',"WITH t(k,n) AS (VALUES('A',10),('A',20),('B',90)) SELECT k FROM t GROUP BY k HAVING SUM(n)>=50 ORDER BY k;","WITH t(k,n) AS (VALUES('A',10),('A',20),('B',90)) SELECT k FROM t GROUP BY k HAVING COUNT(*)>=2 ORDER BY k;",'A\n'],
  write:['用 VALUES 准备 t(k,n)：(A,20)、(A,-10)、(B,5)，组名是文本。先排除负时长，再输出有效合计至少 15 的组与合计。',"WITH t(k,n) AS (VALUES('A',20),('A',-10),('B',5)) SELECT k,SUM(n) FROM t WHERE n>=0 GROUP BY k HAVING SUM(n)>=15 ORDER BY k;",'A\t20\n']
});
add('sql-6', 'join-multiplicity', {
  title:'连接为何会变多行：先看一对多',objective:'预测连接后的行数，不用DISTINCT掩盖统计错误。',keyword:'JOIN',reference:'lang_select.html',
  paragraphs:[
    '学生表一人一行，练习记录表一次练习一行。一个学生做三次练习，按学生编号连接后就出现三行学生信息。这是匹配关系的自然结果，不是数据库复制坏了。',
    'JOIN为左边每行寻找满足ON条件的右边行，每个匹配组合成为一行。先判断一对一、一对多还是多对多，就能预估结果规模以及汇总是否会重复。',
    '示例中一名学生有两条练习，连接返回两行。数练习可以COUNT(*)，数参与学生应使用明确的学生主键去重，或先把练习聚合到一人一行再连接。',
    '两张明细表同时连到同一学生时，可能出现乘积。两次练习与三次签到会形成六个组合；此时直接SUM练习时长会把每次练习重复算三次。',
    '不要看到重复就立即加DISTINCT。两次真实练习时长恰好相同，SUM(DISTINCT minutes)反而会漏掉一次；应该先调整数据粒度，再连接。',
    '调试连接时暂时把双方主键都SELECT出来，观察哪一行匹配了谁。先对少量数据手算行数，再回到报表，比反复调整聚合函数更可靠。'
  ],example:'WITH s(id) AS (VALUES(1)), p(id,sid) AS (VALUES(10,1),(11,1)) SELECT s.id,p.id FROM s JOIN p ON p.sid=s.id ORDER BY p.id;',expectedOutput:'1\t10\n1\t11\n',
  tokens:[['JOIN','为每个匹配组合产生结果行。'],['ON','定义两表记录如何匹配。'],['COUNT(DISTINCT s.id)','按照学生实体去重计数。']],quiz:['一人匹配三条练习，内连接后通常有几行？',['1行','3行','只能0行'],1,'一条学生记录可以匹配多条练习。'],tip:'先确定一行代表什么，再做汇总。',
  practice:['统计参与学生数，不是练习数。','WITH s(id) AS (VALUES(1),(2)), p(sid) AS (VALUES(1),(1),(2)) SELECT COUNT(*) FROM s JOIN p ON s.id=p.sid;','WITH s(id) AS (VALUES(1),(2)), p(sid) AS (VALUES(1),(1),(2)) SELECT COUNT(DISTINCT s.id) FROM s JOIN p ON s.id=p.sid;','2\n'],
  check:['按学生编号匹配，不能让所有行任意组合。','WITH s(id) AS (VALUES(1),(2)), p(sid) AS (VALUES(1),(1)) SELECT COUNT(*) FROM s JOIN p ON 1=1;','WITH s(id) AS (VALUES(1),(2)), p(sid) AS (VALUES(1),(1)) SELECT COUNT(*) FROM s JOIN p ON s.id=p.sid;','2\n'],
  write:['用 VALUES 给 s(id) 填 1、2，给 p(sid,n) 填 (1,10)、(1,20)、(2,5)。连接两表，按学生汇总时长，按编号升序输出编号与合计。','WITH s(id) AS (VALUES(1),(2)), p(sid,n) AS (VALUES(1,10),(1,20),(2,5)) SELECT s.id,SUM(p.n) FROM s JOIN p ON p.sid=s.id GROUP BY s.id ORDER BY s.id;','1\t30\n2\t5\n']
});
add('sql-8', 'safe-update', {
 title:'修改之前先预览：缩小UPDATE的影响范围',objective:'让预览与修改使用同一主键条件，再复查相邻记录。',keyword:'UPDATE',reference:'lang_update.html',
 paragraphs:[
  'UPDATE语法很短，影响可能很大。忘写WHERE通常会修改所有行。练习先建立独立的演示表，明确要改哪条记录、改成什么、预计影响几行。',
  '先用SELECT与完全相同的WHERE条件预览主键和旧值，再执行UPDATE。示例只把编号2的时长改成30，编号1仍保留10；检查未修改的行同样重要。',
  '唯一主键比可能重名的标题更适合作为单行修改条件。标题匹配到两行时，数据库会照条件修改两行，不会自动替你挑“想改的那条”。',
  '在支持事务的上下文中，BEGIN后先修改、再查询验证，不符合预期就ROLLBACK，确认无误才COMMIT。回滚只撤销尚未提交的事务，不能把已提交的误操作当作可随时撤销。',
  '真实多人系统里，预览与更新之间数据可能变化，还需要事务隔离或版本条件等并发控制。这里练习的是最基本的范围检查，不把人工预览说成并发安全保证。',
  '应用接收用户输入时应绑定参数，不能直接拼接SQL字符串。本课代码里的固定常量用于演示；生产数据库还应有权限控制和备份策略。'
 ],example:'CREATE TABLE focus_edit(id INTEGER PRIMARY KEY,n INTEGER); INSERT INTO focus_edit VALUES(1,10),(2,20); SELECT id,n FROM focus_edit WHERE id=2; UPDATE focus_edit SET n=30 WHERE id=2; SELECT id,n FROM focus_edit ORDER BY id;',expectedOutput:'2\t20\n1\t10\n2\t30\n',
 tokens:[['WHERE id=2','限定目标记录。'],['UPDATE','修改已有记录。'],['SET n=n+5','在被选中的行上，将旧值加五再写回。']],quiz:['UPDATE忘写WHERE，通常会？',['只修改第一行','修改表中所有行','自动拒绝所有操作'],1,'没有WHERE通常作用于整表。'],tip:'先查主键与旧值，再改，再检查范围。',
 practice:['只修改编号2。','CREATE TABLE focus_edit(id INTEGER PRIMARY KEY,n INTEGER); INSERT INTO focus_edit VALUES(1,10),(2,20); UPDATE focus_edit SET n=30; SELECT n FROM focus_edit ORDER BY id;','CREATE TABLE focus_edit(id INTEGER PRIMARY KEY,n INTEGER); INSERT INTO focus_edit VALUES(1,10),(2,20); UPDATE focus_edit SET n=30 WHERE id=2; SELECT n FROM focus_edit ORDER BY id;','10\n30\n'],
 check:["预览查的是 3 号书，更新语句却指向另一本。只把预览的书改为 27 元，保留前后查询。","SELECT id,price FROM books WHERE id=3; UPDATE books SET price=27 WHERE id=2; SELECT id,price FROM books WHERE id IN (2,3) ORDER BY id;","SELECT id,price FROM books WHERE id=3; UPDATE books SET price=27 WHERE id=3; SELECT id,price FROM books WHERE id IN (2,3) ORDER BY id;","3\t25\n2\t48\n3\t27\n"],
 write:['建 focus_edit(id INTEGER PRIMARY KEY,n INTEGER)，填入 (1,10)、(2,20)。给编号 1 增加 5 分钟，保留编号 2 原值，按编号升序输出编号和时长。','CREATE TABLE focus_edit(id INTEGER PRIMARY KEY,n INTEGER); INSERT INTO focus_edit VALUES(1,10),(2,20); UPDATE focus_edit SET n=n+5 WHERE id=1; SELECT id,n FROM focus_edit ORDER BY id;','1\t15\n2\t20\n']
});
add('sql-10', 'null-logic', {
 title:'NULL不是空字符串：理解未知的筛选结果',objective:'用 IS NULL 和 IS NOT NULL 区分漏填、零和空文字。',keyword:'NULL',reference:'lang_expr.html',
 paragraphs:[
  'NULL表示缺失或未知，不等于数字0，也不等于空字符串。没有录入成绩，与真实考了0分，是两个不同事实；随意把NULL替成0会改变平均分等统计的含义。',
  '普通比较遇到NULL通常得到未知。NULL= NULL也不是真；WHERE只保留条件为真的行，因此WHERE score=NULL通常找不到缺失记录，应写IS NULL。',
  '示例同时放入NULL、0和空字符串，IS NULL只选出第一条。IS NOT NULL则取有值记录，不代表这些值已经通过格式、长度或业务有效性检查。',
  'NOT IN的候选集合若包含NULL，很容易让本应保留的行也消失。例如2 NOT IN (1,NULL)无法确知为真。排除缺失候选或用明确相关条件的NOT EXISTS更稳妥。',
  'COALESCE提供显示用的备用值，但不能代替数据规则。展示“暂未填写”可以，若把缺失时长当0参加考核，必须先确认业务就是这样定义的。',
  '排查NULL问题时分别测试缺失、0、空字符串和正常值。不要用一条通用“空值判断”把这些语义不同的情况全部混在一起。'
 ],example:"WITH t(id,v) AS (VALUES(1,NULL),(2,0),(3,'')) SELECT id FROM t WHERE v IS NULL;",expectedOutput:'1\n',
 tokens:[['IS NULL','专门判断缺失值。'],['NULL','未知或缺失，不是零。'],['IS NOT NULL','只选已经写入值的行，包括零和空文字。']],quiz:['查找尚未录入的值，应使用？',['v = NULL','v IS NULL',"v = ''"],1,'IS NULL专门检查缺失。'],tip:'缺失与真实的零要分开处理。',
 practice:['修复找不到缺失值的问题。','WITH t(id,v) AS (VALUES(1,NULL),(2,0)) SELECT id FROM t WHERE v=NULL;','WITH t(id,v) AS (VALUES(1,NULL),(2,0)) SELECT id FROM t WHERE v IS NULL;','1\n'],
 check:['找出没填时长的编号，不能把 0 当成没填。','WITH t(id,n) AS (VALUES(1,0),(2,NULL)) SELECT id FROM t WHERE n=0;','WITH t(id,n) AS (VALUES(1,0),(2,NULL)) SELECT id FROM t WHERE n IS NULL;','2\n'],
 write:['用 VALUES 准备 t(id,n)：(1,NULL)、(2,0)、(3,15)。按升序输出已记录时长的编号，0 也属于已记录。','WITH t(id,n) AS (VALUES(1,NULL),(2,0),(3,15)) SELECT id FROM t WHERE n IS NOT NULL ORDER BY id;','2\n3\n']
});
add('sql-12', 'left-join-filter', {
 title:'左连接的条件放哪：保留没有练习的人',objective:'区分ON中的匹配条件与WHERE中的结果筛选。',keyword:'LEFT',reference:'lang_select.html',
 paragraphs:[
  '要列出所有学生及其达标练习，即使没有达标练习也保留学生。LEFT JOIN先保留左表行，找不到匹配时用NULL填充右表字段。这个保留目标要贯穿整个查询。',
  'ON决定右表哪些记录可以匹配。把达标条件放在ON中，右侧不达标相当于没匹配，学生仍在；WHERE则在连接以后筛结果，可能把补出的NULL行删掉。',
  '示例中1号有20分钟练习，2号只有5分钟。ON要求至少10分钟，于是1号匹配20，2号显示NULL。两位学生都保留下来，恰好符合需求。',
  '若写WHERE p.n>=10，2号的NULL比较结果不是真，会被过滤。语句仍叫LEFT JOIN，实际结果却可能失去外连接想保留的行。',
  '统计练习次数时用COUNT(p.id)等右表非NULL标识；COUNT(*)会把没有匹配时补出的那一行也算作1。连接类型、条件位置与计数口径必须一起检查。',
  '测试不能只准备有匹配的人。至少要有无练习、仅有不达标练习、有多条达标练习三种情况，逐个判断应该保留多少行。'
 ],example:'WITH s(id) AS (VALUES(1),(2)), p(sid,n) AS (VALUES(1,20),(2,5)) SELECT s.id,p.n FROM s LEFT JOIN p ON p.sid=s.id AND p.n>=10 ORDER BY s.id;',expectedOutput:'1\t20\n2\tNULL\n',
 tokens:[['LEFT JOIN','保留左表未匹配记录。'],['ON','限制哪些右表行参与匹配。'],['WHERE','连接后继续筛结果。']],quiz:['要保留没有达标练习的学生，达标条件优先放哪里？',['ON中','WHERE中且不处理NULL','ORDER BY中'],0,'ON只控制匹配，不删左表未匹配行。'],tip:'说清“保留谁”，再放过滤条件。',
 practice:['仍保留没有练习的2号学生。','WITH s(id) AS (VALUES(1),(2)), p(sid,n) AS (VALUES(1,20)) SELECT s.id,p.n FROM s LEFT JOIN p ON p.sid=s.id WHERE p.n>=10 ORDER BY s.id;','WITH s(id) AS (VALUES(1),(2)), p(sid,n) AS (VALUES(1,20)) SELECT s.id,p.n FROM s LEFT JOIN p ON p.sid=s.id AND p.n>=10 ORDER BY s.id;','1\t20\n2\tNULL\n'],
 check:['没有练习的学生应记0次。','WITH s(id) AS (VALUES(1),(2)), p(id,sid) AS (VALUES(10,1)) SELECT s.id,COUNT(*) FROM s LEFT JOIN p ON s.id=p.sid GROUP BY s.id ORDER BY s.id;','WITH s(id) AS (VALUES(1),(2)), p(id,sid) AS (VALUES(10,1)) SELECT s.id,COUNT(p.id) FROM s LEFT JOIN p ON s.id=p.sid GROUP BY s.id ORDER BY s.id;','1\t1\n2\t0\n'],
 write:['用 VALUES 在 s(id) 写 1、2，在 p(sid,n) 写 (1,12)、(1,18)。保留全部学生，匹配时长至少 15 的练习，按学生编号输出编号和时长，无匹配显示 0。','WITH s(id) AS (VALUES(1),(2)), p(sid,n) AS (VALUES(1,12),(1,18)) SELECT s.id,COALESCE(p.n,0) FROM s LEFT JOIN p ON s.id=p.sid AND p.n>=15 ORDER BY s.id;','1\t18\n2\t0\n']
});
add('sql-23', 'rows-window-frame', {
 title:'累计到哪一行：明确窗口的ROWS边界',objective:'给累计值规定顺序和窗口范围，理解并列键的影响。',keyword:'ROWS',reference:'windowfunctions.html',
 paragraphs:[
  'GROUP BY把多行合成一行，窗口函数则保留每条明细，并为它计算一个范围内的结果。逐次累计学习时长，需要同时知道“先后顺序”和“累计到哪里”。',
  'SUM(n) OVER配合ORDER BY定义计算顺序。ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW表示从第一行累计到当前行；本行也包含在内。',
  '示例按唯一编号累计10、20、5，依次得到10、30、35。窗口内部的ORDER BY控制计算，查询末尾的ORDER BY控制展示；两者职责不同。',
  '只写ORDER BY而省略帧时，默认范围会涉及RANGE及并列项语义。两个相同排序值可能一起进入累计；逐条累加时写出ROWS，并添加唯一的第二排序键更清楚。',
  'PARTITION BY会为不同人重新开始累计。它不减少行数，也不意味着最终展示已经按人分好序，仍应根据报表需求指定外层排序。',
  '检查累计值可以先手算三行，再加入相同时间的两条记录。若出现一次跳了两笔的现象，应检查帧类型和并列顺序，而不是盲目给总和再加DISTINCT。'
 ],example:'WITH t(id,n) AS (VALUES(1,10),(2,20),(3,5)) SELECT id,SUM(n) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM t ORDER BY id;',expectedOutput:'1\t10\n2\t30\n3\t35\n',
 tokens:[['ROWS','按排好序的行位置定义范围。'],['UNBOUNDED PRECEDING','从分区第一行开始。'],['CURRENT ROW','范围到当前行。']],quiz:['逐条累计要避免同时间记录顺序不明，应？',['唯一排序键配合明确ROWS帧','去掉ORDER BY','只写LIMIT'],0,'顺序与帧范围都需要明确。'],tip:'计算顺序和展示顺序分开看。',
 practice:['需要累计到本行，不是每行显示全表总和。','WITH t(id,n) AS (VALUES(1,10),(2,20)) SELECT id,SUM(n) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) FROM t ORDER BY id;','WITH t(id,n) AS (VALUES(1,10),(2,20)) SELECT id,SUM(n) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM t ORDER BY id;','1\t10\n2\t30\n'],
 check:['不同学生各自累计。',"WITH t(id,who,n) AS (VALUES(1,'A',10),(2,'B',20),(3,'A',5)) SELECT id,SUM(n) OVER (ORDER BY id ROWS UNBOUNDED PRECEDING) FROM t ORDER BY id;","WITH t(id,who,n) AS (VALUES(1,'A',10),(2,'B',20),(3,'A',5)) SELECT id,SUM(n) OVER (PARTITION BY who ORDER BY id ROWS UNBOUNDED PRECEDING) FROM t ORDER BY id;",'1\t10\n2\t20\n3\t15\n'],
 write:['用 VALUES 准备 t(id,n)：(1,10)、(2,20)、(3,5)。按编号输出每条编号及它与上一条时长之和，第一条只算自己。','WITH t(id,n) AS (VALUES(1,10),(2,20),(3,5)) SELECT id,SUM(n) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) FROM t ORDER BY id;','1\t10\n2\t30\n3\t25\n']
});
add('sql-30', 'composite-index', {
 title:'联合索引：围绕查询设计，不是越多越快',objective:'理解联合索引列顺序，并用结果校验与查询计划分别检查正确性和性能。',keyword:'WHERE',reference:'queryplanner.html',
 paragraphs:[
  '索引像书后的检索目录，帮助缩小查找范围，但占存储且增加写入维护成本。没有对应查询就先建许多索引，不一定更快，反而可能让新增和修改变慢。',
  '常见查询是“某学生的记录，按日期排列”。可以考虑(student_id,day)联合索引：先按学生组织，再按日期组织。列顺序应从实际筛选和排序需求出发。',
  '联合索引通常最容易支持从左侧列开始的条件。只按day查全体学生，不应想当然认为它与以day开头的索引效果一样；数据库也可能采用其他策略，需看实际计划。',
  '示例先创建索引，再按学生筛选并明确ORDER BY。索引不改变查询需要表达的排序，也不应该改变正确结果；不要把刚好返回的索引顺序当作契约。',
  'EXPLAIN QUERY PLAN可观察SQLite如何访问表。小表、数据分布和统计信息会影响选择，因此练习不能把某一条计划文字或“必须使用索引”当作跨环境的正确答案。',
  '先用结果与边界数据验证正确性，再在足量代表性数据上测耗时、看计划。慢查询可能来自连接放大、返回过多行或索引不合适，不能只靠“再加一个索引”解决。'
 ],example:'CREATE TABLE focus_ix(id INTEGER PRIMARY KEY,student_id INTEGER,day INTEGER); INSERT INTO focus_ix VALUES(1,2,3),(2,1,2),(3,1,1); CREATE INDEX focus_ix_student_day ON focus_ix(student_id,day); SELECT id FROM focus_ix WHERE student_id=1 ORDER BY day,id;',expectedOutput:'3\n2\n',
 tokens:[['CREATE INDEX','增加用于查找的数据结构。'],['WHERE','明确筛选条件。'],['EXPLAIN QUERY PLAN','观察当前数据库选择的访问计划。']],quiz:['建好索引以后，可以省略ORDER BY并保证顺序吗？',['可以','不可以，展示顺序仍需明确指定','只有小表可以'],1,'索引是访问手段，不是结果排序契约。'],tip:'正确结果与性能证据分开验证。',
 practice:['查学生1，不应把学生2一起显示。','WITH t(id,sid) AS (VALUES(1,1),(2,2),(3,1)) SELECT id FROM t WHERE sid>=1 ORDER BY id;','WITH t(id,sid) AS (VALUES(1,1),(2,2),(3,1)) SELECT id FROM t WHERE sid=1 ORDER BY id;','1\n3\n'],
 check:['按日期从早到晚展示筛选结果。','WITH t(id,sid,day) AS (VALUES(1,1,3),(2,1,1)) SELECT id FROM t WHERE sid=1 ORDER BY day DESC,id;','WITH t(id,sid,day) AS (VALUES(1,1,3),(2,1,1)) SELECT id FROM t WHERE sid=1 ORDER BY day ASC,id;','2\n1\n'],
 write:['建 focus_ix(id INTEGER PRIMARY KEY, student_id INTEGER, day INTEGER)，填入 (1,2,2)、(2,2,4)、(3,1,5)。建立 (student_id,day) 索引，查询学生 2 在第 3 天以后的记录编号。','CREATE TABLE focus_ix(id INTEGER PRIMARY KEY,student_id INTEGER,day INTEGER); INSERT INTO focus_ix VALUES(1,2,2),(2,2,4),(3,1,5); CREATE INDEX focus_ix_student_day ON focus_ix(student_id,day); SELECT id FROM focus_ix WHERE student_id=2 AND day>3 ORDER BY day,id;','2\n'],
 lab:{title:'观察索引前后的计划',steps:['在本地SQLite创建本课表，写入足量学生和日期记录。','用EXPLAIN QUERY PLAN观察建立联合索引前后同一查询的访问方式。','分别尝试只按day过滤，以及按student_id和day过滤，记录计划与耗时。'],verify:'两种版本的查询结果应一致；计划和耗时要注明数据量与SQLite版本，不要求固定出现某个计划字符串。'}
});

add('javascript-2', 'const-object', {
  title: 'const固定的是绑定，不是对象里的全部内容', objective: '分清重新赋值与修改对象字段，避免把const当作深冻结。', keyword: 'const', reference: 'Reference/Statements/const',
  paragraphs: [
    'const像把某个名字固定指向一张记录卡。不能把这个名字重新指向另一张卡，但卡上允许修改的字段仍然可以变化；名字的绑定与对象内部内容要分开看。',
    '示例用const声明profile，再把minutes从10改为15，程序可以正常输出15。这里修改了字段，没有把profile这个名字重新赋给另一个对象。',
    'profile = {minutes:15}属于重新赋值，会失败。数组也一样：const items=[]以后可以push，但不能给items再赋一个新数组；这与列表是否只读没有直接关系。',
    'Object.freeze能限制一个对象本层的修改，但不是默认的深冻结。嵌套对象仍可能可变，是否需要递归处理取决于具体数据结构和业务约定。',
    'let用于需要重新绑定的名字；默认使用const有助于发现意外赋值，但不需要为了使用const把所有清晰的更新逻辑改得很绕。先明确哪一层会变化。',
    '观察代码时分别圈出等号左边是变量名还是对象字段。自己分别尝试修改字段与重新赋对象，解释哪一步改变绑定，哪一步改变内容，而不只背“const不能改”。'
  ],
  example: 'const profile = {minutes: 10};\nprofile.minutes = 15;\nconsole.log(profile.minutes);', expectedOutput: '15\n',
  tokens: [['const', '声明时给这个名字一个值，之后不能给它重新赋值。'], ['profile.minutes', '先找到 profile，再读写它的 minutes 字段。'], ['Object.freeze', '冻结当前对象的属性。里面如果还放着其他对象，那些对象不会一起被冻结。']],
  quiz: ['const items = []之后，items.push(1)一定报错吗？', ['一定', '不一定，const不禁止数组内部变化', '只在数字数组里报错'], 1, 'push改数组内容，没有重新给items赋值。'], tip: '问清改的是变量绑定，还是对象内部字段。',
  practice: ['更新原对象字段，不重新给const变量赋对象。', 'const record = {minutes: 10};\nrecord = {minutes: 20};\nconsole.log(record.minutes);', 'const record = {minutes: 10};\nrecord.minutes = 20;\nconsole.log(record.minutes);', '20\n'],
  check: ['应往原清单追加3，不要丢掉已有内容。', 'const items = [1, 2];\nconst next = [3];\nconsole.log(next.length);', 'const items = [1, 2];\nitems.push(3);\nconsole.log(items.length);', '3\n'],
  write: ['用const建立含name和done的任务对象，随后只把done改成true并输出。', 'const task = {name: "复习", done: false};\ntask.done = true;\nconsole.log(task.done);', 'true\n']
});
add('javascript-3', 'text-and-number', {
  title: '表单里的数字为什么先是字符串', objective: '显式转换并检查数字，避免加法变拼接。', keyword: 'Number', reference: 'Reference/Global_Objects/Number',
  paragraphs: [
    '网页输入框的value通常是字符串。用户写了12，并不意味着JavaScript已经拿到数字12；字符串里的数字外观，不能替代类型检查。',
    '示例先用Number把"12"变成数字，再加3得到15；直接"12" + 3则会连接成123。加号既能算数也能拼接，结果取决于参与运算的值。',
    'Number("abc")得到NaN，NaN不表示一个可用数值。用Number.isFinite检查转换结果，才能排除NaN和无穷值；不要拿NaN === NaN做成功判断。',
    'Number("")和只含空白的字符串会得到0，所以必填输入要先trim并检查非空。业务上没有填写与明确输入0，往往需要不同的反馈。',
    'parseInt可解析开头一段整数，Number则尝试转换整个字符串。例如"12px"不能被Number当作合法纯数字；解析策略应与输入格式的约定一致。',
    '把解析和业务校验分开：成功变成-5不代表允许负的商品数量。至少验证空文字、非法文字、零和正常正数，再把结果交给计算步骤。'
  ],
  example: 'const raw = "12";\nconst amount = Number(raw);\nconsole.log(amount + 3);\nconsole.log(raw + 3);', expectedOutput: '15\n123\n',
  tokens: [['Number', '显式尝试把整个值转换成数字。'], ['Number.isFinite', '排除NaN和无穷值。'], ['trim()', '先区分空输入与合法的零。']],
  quiz: ['Number("abc")的结果应怎样检查？', ['直接和NaN用===比较', '用Number.isFinite等明确检查', '结果一定等于0'], 1, '转换可能得到NaN，需要明确验证。'], tip: '先排除空输入，再转换、检查范围，最后计算。',
  practice: ['将文字数量和整数奖励相加，不做拼接。', 'const raw = "8";\nconsole.log(raw + 2);', 'const raw = "8";\nconsole.log(Number(raw) + 2);', '10\n'],
  check: ['空白不应被当成有效数字输入。', 'const raw = "  ";\nconst valid = Number.isFinite(Number(raw));\nconsole.log(valid);', 'const raw = "  ";\nconst valid = raw.trim() !== "" && Number.isFinite(Number(raw));\nconsole.log(valid);', 'false\n'],
  write: ['文字数量"4"、单价6，显式转换后求总价并输出。', 'const quantity = "4";\nconst price = 6;\nconsole.log(Number(quantity) * price);', '24\n']
});
add('javascript-4', 'falsy-nullish', {
  title: '假值、空值与短路的边界', objective: '保留合法的0和空文字，只在真正缺失时补默认值。', keyword: '??', reference: 'Reference/Operators/Nullish_coalescing',
  paragraphs: [
    '免费运费是0，缺少运费字段是undefined，这两种数据不能都替换成默认的8。选择默认值的操作符之前，要先说清楚哪些值真的代表缺失。',
    '示例中fee为0，fee || 8得到8，而fee ?? 8保留0。||会把所有假值当作需要备用值；??只在左边是null或undefined时使用右边。',
    'false、0、空字符串和NaN都属于常见假值，但未必是业务上的缺失。用户明确选择false、商品价格为0，都可能是必须保留的有效输入。',
    '&&与||也返回选中的操作数，不保证返回布尔值。需要明确的true或false时用Boolean；短路意味着某些右侧表达式根本不会执行。',
    '??与&&或||直接混写需要用括号明确组合。即使语法允许的复杂条件，也要保持可读；先计算缺省值，再判断业务条件往往更清楚。',
    '测试0、false、空字符串、null、undefined五种输入。逐项解释是否应触发默认值，才能证明你采用的是业务规则，而不是一次碰巧正确的结果。'
  ],
  example: 'const fee = 0;\nconsole.log(fee || 8);\nconsole.log(fee ?? 8);\nconsole.log(undefined ?? 8);', expectedOutput: '8\n0\n8\n',
  tokens: [['??', '仅对null与undefined提供备用值。'], ['||', '对所有假值使用备用值。'], ['短路', '左侧已经决定结果时，不计算右侧。']],
  quiz: ['想保留合法的0，应使用哪个默认值表达式？', ['value || 10', 'value ?? 10', 'value = 10'], 1, '??不会把0当成缺失。'], tip: '缺失值与假值不是同一集合，先列出需要保留的值。',
  practice: ['免费运费0应保留。', 'const fee = 0;\nconsole.log(fee || 8);', 'const fee = 0;\nconsole.log(fee ?? 8);', '0\n'],
  check: ['空昵称是本题允许的值，不应被替换成访客。', 'const nickname = "";\nconsole.log((nickname || "访客").length);', 'const nickname = "";\nconsole.log((nickname ?? "访客").length);', '0\n'],
  write: ['可选bonus没有提供，使用默认5；另一个bonus明确为0，保留0，分别输出。', 'const first = undefined;\nconst second = 0;\nconsole.log(first ?? 5);\nconsole.log(second ?? 5);', '5\n0\n']
});
add('javascript-6', 'array-mutation', {
  title: '数组的共享、原地修改与新数组', objective: '选对数组更新方式，避免无意修改原始列表。', keyword: 'slice', reference: 'Reference/Global_Objects/Array/slice',
  paragraphs: [
    '把清单赋给另一个变量，只是多了一个指向同一数组的名字。更新页面草稿时，如果希望原始记录不变，应先决定新数组和原数组各自的职责。',
    '示例用slice创建外层副本，再向副本push。original仍只有1、2，draft多了一项3；如果改成draft = original，原数组也会看到新项。',
    'push、pop、splice和sort会原地修改数组；slice、map、filter返回新的外层数组。方法返回什么，与是否改动原数组是两件事，不能混着记。',
    'sort默认按字符串方式比较元素，不是自动按数值从小到大。要保留原数据且按数字排序，可以先复制，再sort((a,b)=>a-b)，两步各有明确作用。',
    '这里的副本是浅复制。如果数组项是对象，副本中的那一项可能仍指向同一个对象；修改对象字段是否共享，下一阶段会单独展开。',
    '验证时同时查看original和draft，不要只看最终渲染出来的那一份。原始数据一旦在别处被偷偷改动，后续排序、撤销与对比都会更难解释。'
  ],
  example: 'const original = [1, 2];\nconst draft = original.slice();\ndraft.push(3);\nconsole.log(original.join(","));\nconsole.log(draft.join(","));', expectedOutput: '1,2\n1,2,3\n',
  tokens: [['slice()', '创建新的外层数组。'], ['push', '在当前数组末尾原地追加。'], ['join', '按指定分隔符展示结果。']],
  quiz: ['const b = a之后执行b.push(3)，a会怎样？', ['自动保持不变', '也能看到追加，因为指向同一数组', '变成字符串'], 1, '赋值不执行复制。'], tip: '每次修改后同时检查原数组与副本。',
  practice: ['复制以后再追加，保留原清单。', 'const original = [4, 5];\nconst draft = original;\ndraft.push(6);\nconsole.log(original.join(","));', 'const original = [4, 5];\nconst draft = original.slice();\ndraft.push(6);\nconsole.log(original.join(","));', '4,5\n'],
  check: ['只删除副本第一项，不删除原清单。', 'const original = [2, 3];\nconst draft = original;\ndraft.shift();\nconsole.log(original.length);', 'const original = [2, 3];\nconst draft = original.slice();\ndraft.shift();\nconsole.log(original.length);', '2\n'],
  write: ['排队号码是 [9,1,5]。复制后让第一位去队尾，分别输出原队和新队，每队一行，用逗号隔开。', 'const original = [9, 1, 5];\nconst queue = original.slice();\nconst first = queue.shift();\nqueue.push(first);\nconsole.log(original.join(","));\nconsole.log(queue.join(","));', '9,1,5\n1,5,9\n']
});
add('javascript-7', 'return-path', {
  title: '控制台打印与函数返回的两条路线', objective: '在调用处接住结果，保证每条必要分支都有返回值。', keyword: 'return', reference: 'Reference/Statements/return',
  paragraphs: [
    '函数里console.log了一次数字，不代表调用这个函数就拿到了这个数字。打印用于观察，return用于把计算结果交回调用者，后者才能继续参加其他计算。',
    '示例的square返回9，调用者把它保存在value，再加1打印10。函数内部不需要打印，代码仍然完成了工作，而且结果可以被其他函数复用。',
    '没有执行return时，普通函数的返回值是undefined。某些分支有return、某些分支忘了写，也会让调用者偶尔拿到undefined，需要完整检查分支。',
    'return会结束当前函数调用，后面的普通语句不会继续执行。返回对象时还要注意不要把return与对象字面量随意分成两行，自动分号插入可能改变含义。',
    '回调函数中的return结束的是这次回调，不会自动从外层函数返回。尤其在forEach里写return，不能把它当成跳出外层业务函数的方式。',
    '检查一个函数时，在调用处继续使用返回值，并给每条分支安排一次测试。只盯控制台里曾出现过正确数字，容易把调试输出误当成真正的数据接口。'
  ],
  example: 'function square(n) {\n  return n * n;\n}\nconst value = square(3);\nconsole.log(value + 1);', expectedOutput: '10\n',
  tokens: [['return', '结束当前调用并交回结果。'], ['undefined', '普通函数没有返回值时的结果。'], ['console.log', '显示信息，不替代业务函数的返回值。']],
  quiz: ['函数只打印5，没有return，其返回值是？', ['5', 'undefined', '字符串5'], 1, '打印是显示操作，返回是给调用者的数据。'], tip: '在调用处使用结果，并检查每一条需要返回的分支。',
  practice: ['让函数返回平方，供调用者加1。', 'function square(n) { console.log(n * n); }\nconsole.log(square(4) + 1);', 'function square(n) { return n * n; }\nconsole.log(square(4) + 1);', '17\n'],
  check: ['未达标时也应返回false，不要遗漏分支。', 'function passed(n) { if (n >= 20) return true; }\nconsole.log(passed(10));', 'function passed(n) { if (n >= 20) return true; return false; }\nconsole.log(passed(10));', 'false\n'],
  write: ['写remaining(total, used)，返回剩余预算。使用预算50、支出18，输出结果再加2的值。', 'function remaining(total, used) { return total - used; }\nconsole.log(remaining(50, 18) + 2);', '34\n']
});
add('javascript-12', 'loop-bindings', {
  title: '循环里的let与稍后才调用的函数', objective: '跟踪每轮绑定，解释回调为什么可能读到同一个最终值。', keyword: 'let', reference: 'Guide/Closures',
  paragraphs: [
    '给三个按钮分别准备一个函数，稍后点击时希望得到0、1、2。函数创建时和函数真正执行时可能不是同一个时刻，不能只看创建它的那一行代码。',
    '示例在for循环头使用let，每轮有自己的绑定。把函数保存到tasks后再逐个调用，它们分别读到对应的i，因此输出0,1,2。',
    '如果这里改成var，几个函数会引用同一个循环变量。循环结束时这个变量是3，之后再调用函数，往往看到3,3,3；不是函数按照按钮顺序记错了。',
    'let能解决这个循环头绑定问题，不代表所有闭包都自动保存对象的深复制。闭包读取共享对象时，对象后续的修改仍可能被所有读取者看到。',
    '也可以显式把当前值传给一个工厂函数，让每次调用建立独立参数绑定。先把闭包捕获什么说清楚，再选择语法，别把修复理解成所有var都机械替换。',
    '验证时务必先完成循环，再统一执行保存的函数。若在创建当下就立即调用，可能暂时看不出稍后读取共同绑定的问题。'
  ],
  example: 'const tasks = [];\nfor (let i = 0; i < 3; i++) {\n  tasks.push(() => i);\n}\nconsole.log(tasks.map(task => task()).join(","));', expectedOutput: '0,1,2\n',
  tokens: [['let i', '在 for 的括号里声明，每轮都有自己的 i。'], ['() => i', '保存一个函数，调用时才读当时那一轮的 i。'], ['稍后调用', '创建函数不等于已经读取并保存返回结果。']],
  quiz: ['在循环后统一调用保存的函数，var循环变量常导致什么？', ['每个函数总会自动保存深复制', '多个函数读到同一绑定的最终值', '函数按定义时间倒序执行'], 1, '关键是共享绑定以及读取发生的时机。'], tip: '把创建时刻与调用时刻分开画在时间线上。',
  practice: ['让三个函数分别返回0、1、2。', 'const tasks = [];\nfor (var i = 0; i < 3; i++) tasks.push(() => i);\nconsole.log(tasks.map(fn => fn()).join(","));', 'const tasks = [];\nfor (let i = 0; i < 3; i++) tasks.push(() => i);\nconsole.log(tasks.map(fn => fn()).join(","));', '0,1,2\n'],
  check: ['只创建两项0、1，修复循环多一次的错误。', 'const tasks = [];\nfor (let i = 0; i <= 2; i++) tasks.push(() => i);\nconsole.log(tasks.map(fn => fn()).join(","));', 'const tasks = [];\nfor (let i = 0; i < 2; i++) tasks.push(() => i);\nconsole.log(tasks.map(fn => fn()).join(","));', '0,1\n'],
  write: ['循环从1到3创建三个稍后调用的函数，每个返回该轮数的两倍，统一输出2,4,6。', 'const tasks = [];\nfor (let i = 1; i <= 3; i++) tasks.push(() => i * 2);\nconsole.log(tasks.map(fn => fn()).join(","));', '2,4,6\n']
});
add('javascript-15', 'method-binding', {
  title: '方法被拿出来以后，this还指向原对象吗', objective: '根据调用方式判断this，需要固定接收者时显式绑定。', keyword: 'bind', reference: 'Reference/Global_Objects/Function/bind',
  paragraphs: [
    '把对象的方法交给按钮处理或计时器，像把一张操作卡递给别人。函数对象可以被拿走，但原来的接收者不会总是跟着它一起传递。',
    '示例用counter.read.bind(counter)建立一个固定接收者的新函数。即使之后直接调用read，它仍通过counter读取value，所以输出7。',
    '普通函数的this由具体调用方式决定。obj.method()把obj作为接收者；把method保存为另一个变量再调用，不等于仍然执行obj.method()。严格模式下直接调用的this可为undefined。',
    'call让函数现在用指定接收者调用，apply用数组提供参数；bind返回一个以后再调用的绑定函数。bind本身并不会立刻完成那次业务计算。',
    '箭头函数没有自己的this，会沿外层词法环境读取。需要动态接收者的对象方法不能一律改成箭头函数；选择写法前先明确this应该来自哪里。',
    '测试直接方法调用、取出后调用和绑定后调用三种路径。真正的接口应说明它能否安全作为回调，不要让调用方靠猜测补绑定。'
  ],
  example: 'const counter = {value: 7, read() { return this.value; }};\nconst read = counter.read.bind(counter);\nconsole.log(read());', expectedOutput: '7\n',
  tokens: [['bind', '先选好 this，返回一个以后能单独调用的新函数。'], ['this', '普通方法里的 this 指向谁，要看是怎样调用的。'], ['call / apply', '都能指定 this 并立即调用。call 逐个传入参数，apply 可以用数组一起传。']],
  quiz: ['bind返回的通常是什么？', ['函数已经计算出的结果', '一个可以稍后调用的新函数', '原对象的深复制'], 1, 'bind固定接收者和可选参数，不是立即执行业务函数。'], tip: '先看调用点，再判断this；传递方法时明确是否需要绑定。',
  practice: ['绑定到原对象，使取出的方法仍返回8。', '"use strict";\nconst box = {value: 8, read() { return this.value; }};\nconst read = box.read;\nconsole.log(read());', '"use strict";\nconst box = {value: 8, read() { return this.value; }};\nconst read = box.read.bind(box);\nconsole.log(read());', '8\n'],
  check: ['绑定到保存值9的对象，不是临时的零值对象。', 'const box = {value: 9, read() { return this.value; }};\nconst read = box.read.bind({value: 0});\nconsole.log(read());', 'const box = {value: 9, read() { return this.value; }};\nconst read = box.read.bind(box);\nconsole.log(read());', '9\n'],
  write: ['普通函数label返回this.name，为它绑定{name:"星图"}，保存成新函数后调用并输出。', 'function label() { return this.name; }\nconst read = label.bind({name: "星图"});\nconsole.log(read());', '星图\n']
});
add('javascript-16', 'reduce-initial', {
  title: 'reduce的初始值与空数组', objective: '逐轮跟踪累计器，并让空输入也有明确结果。', keyword: 'reduce', reference: 'Reference/Global_Objects/Array/reduce',
  paragraphs: [
    '把一组分钟数合成总数，需要一个“到目前为止的累计值”。reduce会把每项与累计器交给回调，再把回调返回值作为下一轮的累计器。',
    '示例从显式初值0开始，处理2后得到2，处理3后得到5，处理4后得到9。回调里的return不能省略，否则下一轮可能拿到undefined。',
    '没有初值时，非空数组通常以第一个实际元素作为累计器，再从后面的元素开始；空数组没有这样的第一项，会抛出错误，而不是自动返回0。',
    '初值的类型同样重要。把0写成"0"会让后续加号可能执行字符串连接。累计金额、对象映射或清单时，都应选与预期结果匹配的初值。',
    '先用普通for循环理解累计，再考虑reduce是否更清楚。多层副作用、复杂异常和难读的嵌套，不应为了看起来简短全塞进一个回调表达式。',
    '至少测试空数组、单项和多项。每次都能解释初值、当前项、返回的新累计值，才说明你理解了这一轮数据怎样流向下一轮。'
  ],
  example: 'const values = [2, 3, 4];\nconst total = values.reduce((sum, value) => sum + value, 0);\nconsole.log(total);\nconsole.log([].reduce((sum, value) => sum + value, 0));', expectedOutput: '9\n0\n',
  tokens: [['初始值0', '没有数据时，和就是零；有数据时，加零也不改变总和。'], ['sum', '第一次是初值，之后是上一轮算出的和。'], ['reduce', '把多项数据归并成一个约定的结果。']],
  quiz: ['空数组不提供reduce初值，会自动得到0吗？', ['会', '不会，会抛出错误', '会得到空字符串'], 1, '没有初值，也没有元素可以作为初始累计器。'], tip: '选定累计器的类型与初值，再逐轮预测。',
  practice: ['提供数值初值，不要把结果连成文字。', 'const values = [2, 3];\nconsole.log(values.reduce((sum, value) => sum + value, "0"));', 'const values = [2, 3];\nconsole.log(values.reduce((sum, value) => sum + value, 0));', '5\n'],
  check: ['让空数组也返回0。', 'const values = [];\nconsole.log(values.reduce((sum, value) => sum + value));', 'const values = [];\nconsole.log(values.reduce((sum, value) => sum + value, 0));', '0\n'],
  write: ['记录为完成10分钟、未完成20分钟、完成5分钟，用reduce只累计完成记录。', 'const rows = [{minutes:10,done:true},{minutes:20,done:false},{minutes:5,done:true}];\nconsole.log(rows.reduce((sum, row) => sum + (row.done ? row.minutes : 0), 0));', '15\n']
});
add('javascript-18', 'object-copy', {
  title: '复制数组以后，对象字段为什么还共享', objective: '明确不可变更新的层次，复制真正需要修改的记录。', keyword: 'map', reference: 'Reference/Operators/Spread_syntax',
  paragraphs: [
    '数组里放的是任务对象时，只复制数组仍可能共用每一条任务。外层位置变新了，不代表记录对象本身也变新，这正是浅复制常见的边界。',
    '示例用map遍历原列表，并对每条简单记录使用对象展开创建新对象。给副本第一条的minutes赋30后，原记录仍为10，说明本课需要修改的那层已经分开。',
    '如果只写draft = [...original]，外层数组独立，但draft[0]与original[0]仍可能是同一个对象。往副本push新对象与修改共享对象字段，影响范围不同。',
    '对象展开也只复制本层可枚举的自有属性，不自动复制更深的对象。嵌套profile时，应沿准备修改的路径逐层建立新对象，不能把一次展开叫作彻底深复制。',
    'JSON序列化再解析有自己的数据限制，会改变或丢失一些值，不能当成所有对象的通用复制工具。正式应用应根据数据结构与运行环境选择明确的方案。',
    '验证时同时打印原记录和副本记录，并检查需要保留的其他字段。不可变更新是保护接口约定，不只是让代码里多出现几个展开符号。'
  ],
  example: 'const original = [{minutes: 10}];\nconst draft = original.map(item => ({...item}));\ndraft[0].minutes = 30;\nconsole.log(original[0].minutes);\nconsole.log(draft[0].minutes);', expectedOutput: '10\n30\n',
  tokens: [['map', '为每项建立本课需要的新记录。'], ['{...item}', '复制本层可枚举的自有属性。'], ['浅复制', '更深层对象仍可能共享。']],
  quiz: ['复制数组本身后，里面的对象一定独立吗？', ['一定', '不一定，可能仍是同一对象', '所有字段会自动冻结'], 1, '浅复制创建了新数组，复制进去的元素仍可能指向原对象。给副本增加一个元素只改变副本长度；通过副本修改那个共享对象的属性，两边都能读到新值。'], tip: '沿着本次准备修改的路径，明确复制到哪一层。',
  practice: ['副本改为20时，原值仍为5。', 'const original = [{value:5}];\nconst draft = original;\ndraft[0].value = 20;\nconsole.log(original[0].value);', 'const original = [{value:5}];\nconst draft = original.map(item => ({...item}));\ndraft[0].value = 20;\nconsole.log(original[0].value);', '5\n'],
  check: ['嵌套记录也需要沿修改路径复制。', 'const original = [{profile:{score:6}}];\nconst draft = original.map(item => ({...item}));\ndraft[0].profile.score = 9;\nconsole.log(original[0].profile.score);', 'const original = [{profile:{score:6}}];\nconst draft = original.map(item => ({...item, profile:{...item.profile}}));\ndraft[0].profile.score = 9;\nconsole.log(original[0].profile.score);', '6\n'],
  write: ['两条记录minutes为10和20，用map创建各自minutes增加5的新记录，分别输出原列表与新列表的分钟数。', 'const original = [{minutes:10},{minutes:20}];\nconst next = original.map(item => ({...item, minutes:item.minutes+5}));\nconsole.log(original.map(item => item.minutes).join(","));\nconsole.log(next.map(item => item.minutes).join(","));', '10,20\n15,25\n']
});
add('javascript-21', 'json-boundary', {
  title: 'JSON能解析，不代表数据结构就正确', objective: '分开处理格式解析和字段校验，防止把外部数据直接当成业务对象。', keyword: 'JSON', reference: 'Reference/Global_Objects/JSON/parse',
  paragraphs: [
    '从文件或接口拿到的是一段文字。JSON.parse负责把合法JSON文字转成JavaScript值，但不知道这个值是不是你的任务记录，也不知道分钟数能不能为负。',
    '示例解析后先排除null，再检查对象及minutes字段的类型。虽然文字是合法JSON，字段"20"仍是字符串，所以校验结果为false，而不是自动变成整数。',
    '解析结果可以是对象，也可以是数组、字符串、数字、布尔值或null。typeof null是object，所以只判断typeof value === "object"不够。',
    '语法错误会让JSON.parse抛出异常，应在合适边界提供明确反馈。不要捕获以后悄悄返回一份看起来成功的假记录，导致用户以为材料已经被正确读取。',
    '通过类型检查后还要验证业务范围，比如Number.isFinite、是否允许小数、是否大于等于0。缺少字段、值为0和格式错误，应当分开解释。',
    '测试非法JSON、合法null、错误字段类型和正常记录四组输入。每组都能说清楚失败在哪一步，才能把数据边界建立起来。'
  ],
  example: 'const value = JSON.parse(\'{"minutes":"20"}\');\nconst valid = value !== null && typeof value === "object" && typeof value.minutes === "number";\nconsole.log(valid);', expectedOutput: 'false\n',
  tokens: [['JSON.parse', '解析语法，不验证业务结构。'], ['value !== null', '在读取对象字段前排除null。'], ['typeof value.minutes', '确认字段本身具有预期类型。']],
  quiz: ['JSON.parse成功能证明minutes一定是合法数字吗？', ['能', '不能，仍需校验字段与范围', '只能证明字段大于0'], 1, '解析与业务校验是不同职责。'], tip: '先解析，再检查形状、类型和范围；不要让错误伪装成成功。',
  practice: ['解析文字后再读取count字段。', 'const raw = \'{"count":6}\';\nconsole.log(raw.count);', 'const raw = \'{"count":6}\';\nconst record = JSON.parse(raw);\nconsole.log(record.count);', '6\n'],
  check: ['非法JSON应有明确反馈，不应静默输出ok。', 'try { JSON.parse("bad"); } catch (error) { console.log("ok"); }', 'try { JSON.parse("bad"); } catch (error) { console.log("格式错误"); }', '格式错误\n'],
  write: ['解析{"minutes":-3}，检查minutes是有限且非负的数字，输出false。', 'const value = JSON.parse(\'{"minutes":-3}\');\nconsole.log(value !== null && typeof value === "object" && typeof value.minutes === "number" && Number.isFinite(value.minutes) && value.minutes >= 0);', 'false\n']
});
add('javascript-28', 'microtask-order', {
  title: 'Promise回调为什么在后面的同步代码之后执行', objective: '按执行栈与微任务的顺序预测输出。', keyword: 'then', reference: 'Guide/Using_promises',
  paragraphs: [
    '一个Promise已经成功，不代表then回调会在注册的那一行立刻执行。先把“现在运行的同步代码”和“安排稍后执行的回调”分开，是看懂异步顺序的起点。',
    '示例先打印A，随后注册打印C的回调，再同步打印B。当前同步执行结束以后才处理这个微任务，因此输出顺序是A、B、C。',
    '这里没有网络请求，也没有故意等待几秒。推迟的是回调的执行时机，不是Promise一定很慢；已经完成的Promise也遵守这条顺序。',
    'then应接收函数，而不是把函数立刻调用后的结果传进去。写then(console.log("C"))会当场打印C，并把返回的undefined作为处理器传入。',
    '回调里return的值会用于后续链；抛出的异常会使链转为拒绝。不要省掉return又期待下一步自动拿到本次计算的结果。',
    '本课只比较同步代码与Promise微任务，不把不同宿主的所有计时器和I/O顺序混在一张口诀里。先在这条简单时间线上预测，再逐步加入更多任务来源。'
  ],
  example: 'console.log("A");\nPromise.resolve().then(() => console.log("C"));\nconsole.log("B");', expectedOutput: 'A\nB\nC\n',
  tokens: [['then(callback)', '注册回调，不是立即调用这个函数。'], ['同步代码', '当前执行中的语句先完成。'], ['微任务', '本课Promise处理器所安排的后续工作。']],
  quiz: ['已兑现Promise的then处理器会抢在后面的同步语句前执行吗？', ['会', '不会', '由变量名决定'], 1, '当前同步执行先完成，再处理本课微任务。'], tip: '标出哪些代码是在注册函数，哪些是在当场调用。',
  practice: ['先打印start、end，再打印later，修复立即调用处理器的问题。', 'console.log("start");\nPromise.resolve().then(console.log("later"));\nconsole.log("end");', 'console.log("start");\nPromise.resolve().then(() => console.log("later"));\nconsole.log("end");', 'start\nend\nlater\n'],
  check: ['把翻倍结果传给下一个then，修复遗漏return。', 'Promise.resolve(3).then(value => { value * 2; }).then(value => console.log(value));', 'Promise.resolve(3).then(value => { return value * 2; }).then(value => console.log(value));', '6\n'],
  write: ['先同步输出ready，再用已兑现的Promise把4加1，在then里输出5。', 'Promise.resolve(4).then(value => console.log(value + 1));\nconsole.log("ready");', 'ready\n5\n']
});
add('javascript-30', 'parallel-results', {
  title: '一起等待独立任务与结果顺序', objective: '区分发起任务和等待结果，理解Promise.all的聚合约定。', keyword: 'Promise.all', reference: 'Reference/Global_Objects/Promise/all',
  paragraphs: [
    '两份互不依赖的数据，可以先都发起，再一起等待。若第二项必须依赖第一项返回的编号，就不能为了看起来并发而忽略先后依赖。',
    '示例先得到两个Promise，再用Promise.all等待。交回的结果数组按传入位置排列，不按任务谁先完成重新排序；因此可以按固定位置解构各自结果。',
    'Promise.all本身不会替你把未调用的函数变成任务。传入[loadA, loadB]只是两个函数值；需要先调用，或明确把工厂函数映射为调用结果。',
    '某一项拒绝时，聚合Promise会拒绝，但这不表示其他已经发起的工作自动取消。是否取消需要底层接口支持及明确的取消协议。',
    '一起等待不等于开了多个JavaScript线程。任务可能在宿主环境里等待I/O；本课用已兑现的值验证结果组织，不拿这个例子声称真实网络性能提升。',
    '先画出任务之间有没有数据箭头，再选择顺序await或聚合等待。验证结果归属、失败反馈和是否保留部分结果，比只比较代码行数更重要。'
  ],
  example: 'const first = Promise.resolve(7);\nconst second = Promise.resolve(2);\nPromise.all([first, second]).then(values => console.log(values.join(",")));', expectedOutput: '7,2\n',
  tokens: [['Promise.all', '聚合多个输入，结果按输入位置组织。'], ['已发起的任务', '聚合失败不会自动撤销它们。'], ['依赖关系', '后一步需要前一步结果时仍需明确先后。']],
  quiz: ['Promise.all的结果通常按什么顺序排列？', ['按输入顺序', '按完成快慢', '按数值大小'], 0, '位置用于保留每个结果对应哪个输入。'], tip: '先确认独立，再聚合；失败与取消需要分别设计。',
  practice: ['等待两个值后计算总数，不输出Promise数组的长度。', 'const pending = [Promise.resolve(2), Promise.resolve(3)];\nconsole.log(pending.length);', 'const pending = [Promise.resolve(2), Promise.resolve(3)];\nPromise.all(pending).then(values => console.log(values[0] + values[1]));', '5\n'],
  check: ['保留两个任务的输入顺序，不擅自按数值排序。', 'Promise.all([Promise.resolve(7), Promise.resolve(2)]).then(values => console.log(values.sort((a,b) => a-b).join(",")));', 'Promise.all([Promise.resolve(7), Promise.resolve(2)]).then(values => console.log(values.join(",")));', '7,2\n'],
  write: ['独立读取基础分20与奖励分5，用Promise.all接收后输出“总分:25”。', 'function loadScore() { return Promise.resolve(20); }\nfunction loadBonus() { return Promise.resolve(5); }\nPromise.all([loadScore(), loadBonus()]).then(([score, bonus]) => console.log("总分:" + (score + bonus)));', '总分:25\n']
});

add('c-3', 'floating-division', {
  title: '整数相除以后再转小数，还来得及吗', objective: '跟踪表达式的类型，明确小数运算从哪一步开始。', keyword: 'double',
  paragraphs: [
    '把3个苹果平均分给2个人，希望每人得到1.5个。C里先写3 / 2会执行整数除法，得到1；即使随后存进double，也只能把已经得到的1表示成1.0。',
    '示例在除法发生之前把total转为double，于是这一轮除法按浮点数计算，得到1.5。关键在运算时两个操作数的类型，不在接收结果的变量名字。',
    '写成(double)(total / count)就太晚了，括号内已经丢掉小数部分。应写(double)total / count，或在合适情况下使用浮点字面量，让表达式先进入浮点运算。',
    'printf里的%.2f控制显示两位小数，不会让整数除法重新算一次。显示格式、变量存储类型与表达式如何求值，要分成三件事检查。',
    '整数或浮点除法都应在运算前明确检查分母。浮点数也并非所有十进制小数都能精确表示，涉及金额不能简单认为double永远精确。',
    '先分别算出7 / 2、(double)7 / 2和(double)(7 / 2)，再核对输出。能解释三个结果的来历，比记住在某处补一个强制转换更有用。'
  ],
  example: cProgram('    int total = 3, count = 2;\n    double average = (double)total / count;\n    printf("%.2f\\n", average);'), expectedOutput: '1.50\n',
  tokens: [['double', '本课用于保存浮点计算结果。'], ['(double)total', '先转换操作数，再参加除法。'], ['%.2f', '按两位小数显示，不改变已经完成的运算。']],
  quiz: ['double x = 7 / 2;中的x是多少？', ['3.5', '3.0', '2.0'], 1, '右边先做整数除法，随后才转换存储。'], tip: '在运算之前确认操作数类型，不要指望显示格式补回已丢掉的小数。',
  practice: ['让7除以2保留小数。', cProgram('    int a = 7, b = 2;\n    double result = a / b;\n    printf("%.2f\\n", result);'), cProgram('    int a = 7, b = 2;\n    double result = (double)a / b;\n    printf("%.2f\\n", result);'), '3.50\n'],
  check: ['强制转换应发生在除法前。', cProgram('    int a = 5, b = 2;\n    double result = (double)(a / b);\n    printf("%.2f\\n", result);'), cProgram('    int a = 5, b = 2;\n    double result = (double)a / b;\n    printf("%.2f\\n", result);'), '2.50\n'],
  write: ['两个整数成绩为2与5，用浮点运算求平均值，以两位小数输出。', cProgram('    int first = 2, second = 5;\n    double average = (double)(first + second) / 2;\n    printf("%.2f\\n", average);'), '3.50\n']
});
add('c-4', 'logical-conditions', {
  title: '把同时满足与至少满足一个条件分清楚', objective: '用逻辑运算和短路写出安全的复合条件。', keyword: '&&',
  paragraphs: [
    '只有已经完成并且分钟数达标才发放奖励，表示两个条件必须同时满足。C用&&表达这种关系，用||表达至少一个条件满足，!用于把逻辑真假反过来。',
    '示例的done为0，即使minutes达到30，done && minutes >= 20仍为假。比较运算产生0或1；条件位置把0视为假，非零视为真。',
    '&&先计算左边，左边为假就不再计算右边。指针访问前可写p != NULL && *p > 0，让是否存在的检查保护后续读取，不能交换成先解引用再检查。',
    '注意&&与&不同，||与|也不同。单个符号用于位运算，不提供这里所依赖的短路保证；把逻辑条件写成位运算可能让本来不应执行的表达式仍然执行。',
    '复杂业务规则请用括号说明组合。例如(ready || reserved) && count > 0，先明确资格，再要求还有数量；不要让阅读者只靠背优先级来猜意思。',
    '把两个条件各设为真或假，共四组输入，逐组预测输出。尤其要测只有一边为真的情况，它最容易暴露把&&误写成||的问题。'
  ],
  example: cProgram('    int done = 0, minutes = 30;\n    printf("%d\\n", done && minutes >= 20);'), expectedOutput: '0\n',
  tokens: [['&&', '两边都为真才为真，左边为假则短路。'], ['||', '至少一边为真，左边为真则短路。'], ['!= NULL', '指针可用性的检查要放在解引用之前。']],
  quiz: ['两个条件必须同时满足应使用？', ['&&', '||', '单个|'], 0, '&&表达逻辑与，并具备短路语义。'], tip: '先把每个小条件读成一句话，再明确它们是同时满足还是任选其一。',
  practice: ['未完成不能达标，把或者改成同时满足。', cProgram('    int done = 0, minutes = 30;\n    printf("%d\\n", done || minutes >= 20);'), cProgram('    int done = 0, minutes = 30;\n    printf("%d\\n", done && minutes >= 20);'), '0\n'],
  check: ['需要已准备且仍有库存，两者缺一不可。', cProgram('    int ready = 1, count = 0;\n    printf("%d\\n", ready || count > 0);'), cProgram('    int ready = 1, count = 0;\n    printf("%d\\n", ready && count > 0);'), '0\n'],
  write: ['创建一个指向整数8的有效指针，使用短路同时检查非空与值大于5，输出判断结果。', cProgram('    int value = 8;\n    int *p = &value;\n    printf("%d\\n", p != NULL && *p > 5);'), '1\n']
});
add('c-5', 'while-control', {
  title: 'while与do while的检查时机', objective: '识别先检查和先执行，逐轮维护循环状态。', keyword: 'while',
  paragraphs: [
    '只要还有记录就继续处理，适合写成while。它在每轮开始前检查条件；如果初始条件已经不成立，循环体一次也不会执行。',
    '示例从n=0开始，在循环体里先加1再累计。三轮分别把1、2、3加入total，最后得到6。total要放在循环外建立，才能跨轮保留已有结果。',
    'do while先执行一次，再检查是否继续，因此即使条件最初为假也会执行一次。菜单至少显示一次时可能合适；读取可能为空的数据时则要防止不该执行的首轮。',
    '每条继续循环的路径都应推进状态。continue会直接转入下一次检查；若更新只放在它后面，就可能永远停留在同一个状态。break只结束当前最内层循环。',
    '把i < 3与i <= 3写混会改变执行次数。不要凭感觉记“循环三次”，应列出初值、每次更新后的值以及每次检查发生的时刻。',
    '这里的边界都很小，计算不会超出int范围。真实数据量很大时，还需要考虑累计溢出；循环能停下来，并不代表它计算出来的数值一定可靠。'
  ],
  example: cProgram('    int n = 0, total = 0;\n    while (n < 3) {\n        n++;\n        total += n;\n    }\n    printf("%d\\n", total);'), expectedOutput: '6\n',
  tokens: [['while', '每轮执行前检查条件。'], ['n++', '把状态推进一轮，避免一直停在原地。'], ['do while', '先执行一次，再检查是否继续。']],
  quiz: ['条件最初为假时，while循环体会执行几次？', ['至少一次', '零次', '无限次'], 1, 'while先判断；do while才保证先执行一次。'], tip: '把每轮的状态和累计值列成两列，检查更新位置。',
  practice: ['从1累计到4。', cProgram('    int n = 0, sum = 0;\n    while (n < 3) { n++; sum += n; }\n    printf("%d\\n", sum);'), cProgram('    int n = 0, sum = 0;\n    while (n < 4) { n++; sum += n; }\n    printf("%d\\n", sum);'), '10\n'],
  check: ['累计值不能在每轮清零。', cProgram('    int n = 0, sum = 0;\n    while (n < 3) { sum = 0; n++; sum += n; }\n    printf("%d\\n", sum);'), cProgram('    int n = 0, sum = 0;\n    while (n < 3) { n++; sum += n; }\n    printf("%d\\n", sum);'), '6\n'],
  write: ['从1开始每次乘2，直到值不小于20，输出共翻倍多少次。', cProgram('    int value = 1, times = 0;\n    while (value < 20) { value *= 2; times++; }\n    printf("%d\\n", times);'), '5\n']
});
add('c-6', 'array-capacity', {
  title: '数组容量与当前有效项数', objective: '分开保存容量和长度，只处理已经写入的记录。', keyword: 'sizeof',
  paragraphs: [
    '给班级准备五个座位，不代表已经来了五个人。数组容量是能放多少项，有效长度是现在实际用了多少项；程序通常需要同时知道这两个数。',
    '示例声明5个整数位置，只把前三项作为有效记录。sizeof values / sizeof values[0]得到容量5；累计时使用used=3，所以结果是10+20+30。',
    '局部数组剩余位置在这个初始化写法中为零，但零也可能是合法数据，不能靠“遇到零就结束”猜有效长度。容量、长度和结束标记是不同的接口设计。',
    '有效下标应当小于used，也必须小于容量。追加前先检查used < capacity，再写values[used]并增加used；先增加或使用<=可能走到数组之外。',
    '数组传给函数时，形参中的数组写法通常会调整为指针。函数内对这个形参做sizeof不能还原原数组容量，因此应该把有效长度作为另一个参数传入。',
    '验证空记录、刚好装满和还有空位三种情况。程序只处理有效区间，即使其他位置碰巧是0，也不把它们当成已经录入的项目。'
  ],
  example: cProgram('    int values[5] = {10, 20, 30};\n    size_t capacity = sizeof values / sizeof values[0];\n    size_t used = 3;\n    int sum = 0;\n    for (size_t i = 0; i < used; i++) sum += values[i];\n    printf("%zu %d\\n", capacity, sum);'), expectedOutput: '5 60\n',
  tokens: [['sizeof values', '这里的values是真数组，得到整个数组的字节数。'], ['used', '明确保存有效记录项数。'], ['i < used', '不把未使用的容量当作数据。']],
  quiz: ['容量为5、有效项为3，应该处理多少项？', ['5项', '3项', '看到零再决定'], 1, '有效长度由程序的记录约定维护。'], tip: '用容量检查能不能写，用有效长度决定需要读多少。',
  practice: ['数组容量5，但只输出有效项数2。', cProgram('    int values[5] = {7, 8};\n    size_t used = 2;\n    printf("%zu\\n", sizeof values / sizeof values[0]);'), cProgram('    int values[5] = {7, 8};\n    size_t capacity = sizeof values / sizeof values[0];\n    size_t used = 2;\n    printf("%zu\\n", used < capacity ? used : capacity);'), '2\n'],
  check: ['不要把后面用于别的用途的99也累计进去。', cProgram('    int values[4] = {2, 3, 99, 99};\n    size_t used = 2, capacity = sizeof values / sizeof values[0];\n    int sum = 0;\n    for (size_t i = 0; i < capacity; i++) sum += values[i];\n    printf("%d\\n", sum);'), cProgram('    int values[4] = {2, 3, 99, 99};\n    size_t used = 2, capacity = sizeof values / sizeof values[0];\n    int sum = 0;\n    for (size_t i = 0; i < used && i < capacity; i++) sum += values[i];\n    printf("%d\\n", sum);'), '5\n'],
  write: ['数组容量4，已用两项为6和7。检查仍有容量后追加8，输出有效项数与最后有效值。', cProgram('    int values[4] = {6, 7};\n    size_t used = 2, capacity = sizeof values / sizeof values[0];\n    if (used < capacity) values[used++] = 8;\n    printf("%zu %d\\n", used, values[used - 1]);'), '3 8\n']
});
add('c-7', 'value-and-address', {
  title: '传值与通过地址修改调用者', objective: '分清形参副本和它指向的对象，写清输入输出责任。', keyword: '&',
  paragraphs: [
    '把成绩交给函数时，普通整数形参拿到的是一个值的副本。函数给这个副本加分，并不会自动把原来的成绩也改掉；需要修改调用者时，要把可修改对象的地址交进去。',
    '示例在调用处写&score，传入score的位置。函数内的*p表示这个位置上的整数，*p += amount便更新了原score；函数返回后，调用处看到15。',
    '指针形参本身仍按值传递，函数收到的是地址值的副本。它可以通过副本找到原对象；给形参p重新赋另一个地址，却不会把调用者保存指针的变量也一起换掉。',
    '地址必须指向仍然存活、类型和使用方式正确的对象。这里先建立局部score，再在它存活期间调用；函数内也检查空指针，不随意把任何数字当作地址。',
    '不需要改动外部对象时，也可以让函数返回一个新值，再由调用者显式赋回。返回结果和输出参数是两种接口选择，重点是责任清楚，不是指针越多越高级。',
    '调试时在调用前后各查看原变量，并检查函数的参数声明、调用时的&和函数体的*是否成对表达同一含义。只在函数里打印副本，不能证明调用者已经被更新。'
  ],
  example: cProgram('    int score = 10;\n    add(&score, 5);\n    printf("%d\\n", score);', 'void add(int *p, int amount) { if (p != NULL) *p += amount; }'), expectedOutput: '15\n',
  tokens: [['&score', '取得这个仍存活的整数对象的地址。'], ['int *p', '接收指向整数的指针值。'], ['*p += amount', '通过地址修改它指向的整数。']],
  quiz: ['给普通int形参赋新值，会自动改动调用者的int变量吗？', ['会', '不会，它是形参副本', '只有正数会'], 1, '需要返回新值或通过有效地址修改调用者。'], tip: '观察调用者变量，不要把函数内的副本输出误当成外部状态。',
  practice: ['增加量改为7，仍修改原score。', cProgram('    int score = 10; add(&score, 5); printf("%d\\n", score);', 'void add(int *p, int n) { if (p != NULL) *p += n; }'), cProgram('    int score = 10; add(&score, 7); printf("%d\\n", score);', 'void add(int *p, int n) { if (p != NULL) *p += n; }'), '17\n'],
  check: ['修复只改动临时副本而没有写回原值的问题。', cProgram('    int score = 10; add(&score, 5); printf("%d\\n", score);', 'void add(int *p, int n) { if (p != NULL) { int copy = *p; copy += n; } }'), cProgram('    int score = 10; add(&score, 5); printf("%d\\n", score);', 'void add(int *p, int n) { if (p != NULL) *p += n; }'), '15\n'],
  write: ['编写reset接收有效整数地址，把原值清零；用值80验证。', cProgram('    int value = 80; reset(&value); printf("%d\\n", value);', 'void reset(int *p) { if (p != NULL) *p = 0; }'), '0\n']
});
add('c-8', 'pointer-validity', {
  title: '空指针与对象生命周期', objective: '在访问之前确认指针有目标，理解地址有效的时间边界。', keyword: 'NULL',
  paragraphs: [
    '指针像一张写着位置的卡片，卡片存在不代表那个位置永远可以使用。NULL明确表示没有可访问的目标；它与指向一个值为0的整数并不是同一回事。',
    '示例先让p为NULL，程序只报告它还没有目标；随后把仍然存活的value地址交给p，才执行*p并读取7。每一次解引用都要有有效对象作为前提。',
    '检查p不为NULL只能排除空指针，不能证明地址一定安全。已经释放的动态内存、函数返回后失效的局部对象，都可能留下非空但不再可用的地址。',
    '不要从函数中返回局部自动变量的地址。函数结束后那个对象的生命周期已结束；想交回一个数就返回数值，需要外部空间时由调用者提供或明确管理动态分配。',
    'free之后把自己持有的指针设为NULL，有助于避免继续误用这一个变量；但其他别名不会自动变空，所有权和共享关系仍需在接口中说清楚。',
    '本课错误练习使用安全的逻辑分支，不靠真的访问非法地址来观察现象。未定义行为可能表现为崩溃、看似正确或其他结果，不能拿一次没崩溃当作安全证据。'
  ],
  example: cProgram('    int *p = NULL;\n    printf("%d\\n", p == NULL);\n    int value = 7;\n    p = &value;\n    if (p != NULL) printf("%d\\n", *p);'), expectedOutput: '1\n7\n',
  tokens: [['NULL', '明确表示没有目标的空指针。'], ['&value', '取得生命周期尚未结束的对象地址。'], ['*p', '读取目标内容，前提是地址确实有效。']],
  quiz: ['p != NULL能单独证明指针仍然有效吗？', ['能', '不能，也可能指向已失效的对象', '只要能打印地址就能'], 1, '空值检查与生命周期管理是不同的问题。'], tip: '问清对象何时建立、由谁负责、何时失效，再决定能否解引用。',
  practice: ['指针获得value地址以后，才输出它的内容。', cProgram('    int value = 9; int *p = NULL;\n    if (p != NULL) printf("%d\\n", *p);'), cProgram('    int value = 9; int *p = &value;\n    if (p != NULL) printf("%d\\n", *p);'), '9\n'],
  check: ['缺失时输出missing，修复把空指针当作已找到的情况。', cProgram('    int *p = NULL;\n    printf("%s\\n", p == NULL ? "found" : "missing");'), cProgram('    int *p = NULL;\n    printf("%s\\n", p == NULL ? "missing" : "found");'), 'missing\n'],
  write: ['声明一个空指针，输出是否缺失；随后指向值12并安全输出该值。', cProgram('    int value = 12; int *p = NULL;\n    printf("%d\\n", p == NULL);\n    p = &value;\n    if (p != NULL) printf("%d\\n", *p);'), '1\n12\n']
});
add('c-10', 'string-capacity', {
  title: '字符串末尾的零与缓冲区容量', objective: '为结束符留出空间，分清字符数与数组大小。', keyword: 'sizeof',
  paragraphs: [
    '字符串不仅要存可见文字，还需要在末尾放一个值为0的字符作为结束标记。保存三个英文字母cat，至少需要四个char位置，最后一个位置留给结束符。',
    '示例中的char word[]="cat"会自动为结束符分配空间，所以sizeof word得到4，strlen(word)得到3。两者回答的问题不同，不能互相替代。',
    '字符\'\\0\'是一个值为零的字符，不是文字\'0\'。把数组中的结束符覆盖掉，再交给要求C字符串的函数，就可能让读取越过数组边界。',
    'snprintf需要接收目标缓冲区的容量，包括结束符的位置。它的返回值表示在空间足够时本应写入的字符数，不包括结束符；返回值达到或超过容量时，应识别截断。',
    '这里用ASCII文字解释字节计数。UTF-8中文可能由多个字节组成，strlen返回字节数，不等同于屏幕上看到的汉字数量，也不能随意按字节截断用户文字。',
    '测试刚好装下、需要多一个字符以及空字符串，确认结束符与容量约定。先验证写入是否成功，再把结果当成一条完整记录使用。'
  ],
  example: cProgram('    char word[] = "cat";\n    printf("%zu %zu\\n", sizeof word, strlen(word));', '', '#include <string.h>'), expectedOutput: '4 3\n',
  tokens: [['\\0', '字符串结束符，占用一个char位置。'], ['sizeof word', '本地数组总容量，以字节计。'], ['strlen', '结束符前的字节数，不包括结束符。']],
  quiz: ['保存ASCII文字dog并作为C字符串使用，至少需要几个char？', ['3', '4', '2'], 1, '还需要为末尾零字符保留一个位置。'], tip: '目标容量包含结束符；有效字符串长度不包含它。',
  practice: ['输出数组容量，不是可见文字长度。', cProgram('    char word[] = "book"; printf("%zu\\n", strlen(word));', '', '#include <string.h>'), cProgram('    char word[] = "book"; printf("%zu\\n", sizeof word);', '', '#include <string.h>'), '5\n'],
  check: ['识别格式化输出被截断，不能仅检查返回值大于0。', cProgram('    char text[4]; int written = snprintf(text, sizeof text, "%s", "hello");\n    printf("%d\\n", written > 0);'), cProgram('    char text[4]; int written = snprintf(text, sizeof text, "%s", "hello");\n    printf("%d\\n", written >= 0 && (size_t)written < sizeof text);'), '0\n'],
  write: ['用容量8的数组保存ASCII文字note，输出容量和字符串长度。', cProgram('    char text[8] = "note";\n    printf("%zu %zu\\n", sizeof text, strlen(text));', '', '#include <string.h>'), '8 4\n']
});
add('c-13', 'pointer-end', {
  title: '指针走到末尾以后还能读取吗', objective: '用半开区间遍历数组，分清末尾地址与最后一个元素。', keyword: 'end',
  paragraphs: [
    '遍历数组可以用下标，也可以让指针从第一项逐步向后移动。C允许构造同一数组末尾后一位置的指针，用它当边界标记，但不能读取这个位置的内容。',
    '示例把end设为values + 3。p从values开始，只在p < end时解引用；三轮读到2、4、6，得到总和12。end不是最后一项的地址。',
    '指针加1按它指向类型的一个元素移动，不是固定加一个字节。int指针和char指针的步长含义不同，不要手工把某台机器上的int字节数写死进算法。',
    '循环条件写成p <= end会多走一轮，试图读取数组末尾之外。错误即使没有立刻崩溃也不是合法访问；本课的错误练习通过漏算一项来观察边界，不执行越界读取。',
    '这里的大小比较发生在同一个数组范围内，包括其末尾后一位置。不能把两个互不相关对象的指针随意排序，并据此推断它们之间有可遍历的数据。',
    '空区间应满足起点等于终点，此时执行零次。写函数时一并约定起点、有效元素数以及空输入规则，别让调用者猜end是否包含在内。'
  ],
  example: cProgram('    int values[] = {2, 4, 6};\n    int *end = values + 3;\n    int sum = 0;\n    for (int *p = values; p < end; p++) sum += *p;\n    printf("%d\\n", sum);'), expectedOutput: '12\n',
  tokens: [['values + 3', '三个元素数组的末尾后一位置。'], ['p < end', '不读取不包含在区间内的终点。'], ['p++', '按当前指向类型前进一个元素。']],
  quiz: ['end指向数组末尾后一位置时，可以读取*end吗？', ['可以，它是最后一项', '不可以，它只用作边界', '只要值很小就可以'], 1, '能够构造边界指针不等于可以解引用。'], tip: '把end当成不包含的终点，空区间起点与终点相等。',
  practice: ['把终点从前两项扩展到全部三项。', cProgram('    int values[] = {2, 4, 6}; int *end = values + 2; int sum = 0;\n    for (int *p = values; p < end; p++) sum += *p;\n    printf("%d\\n", sum);'), cProgram('    int values[] = {2, 4, 6}; int *end = values + 3; int sum = 0;\n    for (int *p = values; p < end; p++) sum += *p;\n    printf("%d\\n", sum);'), '12\n'],
  check: ['遍历不能从第二项开始，修复漏掉第一项的错误。', cProgram('    int values[] = {3, 5}; int *end = values + 2; int sum = 0;\n    for (int *p = values + 1; p < end; p++) sum += *p;\n    printf("%d\\n", sum);'), cProgram('    int values[] = {3, 5}; int *end = values + 2; int sum = 0;\n    for (int *p = values; p < end; p++) sum += *p;\n    printf("%d\\n", sum);'), '8\n'],
  write: ['用起点指针和end边界累计[1,3,5,7]，输出总和。', cProgram('    int values[] = {1, 3, 5, 7}; int *end = values + 4; int sum = 0;\n    for (int *p = values; p < end; p++) sum += *p;\n    printf("%d\\n", sum);'), '16\n']
});
add('c-19', 'realloc-ownership', {
  title: '扩容时怎样保住原指针', objective: '用临时指针处理realloc成功与失败，明确释放责任。', keyword: 'realloc',
  paragraphs: [
    '清单装满后可能需要更大的动态数组。realloc尝试调整一块动态内存，成功后原来的内容会在可保留的范围内延续，但内存位置可能已经改变。',
    '示例先申请一项，保存7，再通过临时指针尝试扩到两项。确认成功后才更新values，然后写入第二项9，最后输出16并释放当前拥有的内存。',
    '不要直接把realloc返回值覆盖到唯一的原指针。扩容失败时返回NULL，而原来的内存仍由你负责；如果唯一地址被覆盖，就可能再也找不到该释放的对象。',
    '成功后应使用新的返回指针。此前保存的旧指针和指向旧元素的别名，都不能想当然地继续使用。容量改变后，也要分别维护当前有效项数。',
    '请求字节数由元素数量乘单项大小得到。真实容量来自外部输入时，还必须检查乘法溢出，并避免把零大小请求当成本课普通扩容路径处理。',
    '这里先处理非零的小数组，重点看每个分支由谁释放。失败分支释放原对象，成功分支最终只释放当前对象一次；释放后的地址不再用于读取或比较内容。'
  ],
  example: cProgram('    int *values = malloc(sizeof *values);\n    if (values == NULL) return 1;\n    values[0] = 7;\n    int *next = realloc(values, 2 * sizeof *values);\n    if (next == NULL) { free(values); return 1; }\n    values = next; values[1] = 9;\n    printf("%d\\n", values[0] + values[1]);\n    free(values);', '', '#include <stdlib.h>'), expectedOutput: '16\n',
  tokens: [['realloc', '尝试调整分配，成功后位置可能改变。'], ['next', '先保存返回值，确认成功后再替换拥有者指针。'], ['free(values)', '释放当前仍拥有的动态对象一次。']],
  quiz: ['非零扩容请求失败时，原来的内存通常怎样？', ['自动消失', '仍存在，调用者仍负责它', '变成全局数组'], 1, '所以要保留原指针并处理失败分支。'], tip: '先接临时指针，再检查，再更新；分别检查成功和失败的释放路径。',
  practice: ['扩容后保留原值4，并追加6。', cProgram('    int *p = malloc(sizeof *p); if (!p) return 1; p[0] = 4;\n    int *next = realloc(p, 2 * sizeof *p); if (!next) { free(p); return 1; }\n    p = next; p[1] = 5; printf("%d\\n", p[0] + p[1]); free(p);', '', '#include <stdlib.h>'), cProgram('    int *p = malloc(sizeof *p); if (!p) return 1; p[0] = 4;\n    int *next = realloc(p, 2 * sizeof *p); if (!next) { free(p); return 1; }\n    p = next; p[1] = 6; printf("%d\\n", p[0] + p[1]); free(p);', '', '#include <stdlib.h>'), '10\n'],
  check: ['新增位置应为9，不能误覆盖已有位置。', cProgram('    int *p = malloc(sizeof *p); if (!p) return 1; p[0] = 7;\n    int *next = realloc(p, 2 * sizeof *p); if (!next) { free(p); return 1; }\n    p = next; p[0] = 9; printf("%d\\n", p[0]); free(p);', '', '#include <stdlib.h>'), cProgram('    int *p = malloc(sizeof *p); if (!p) return 1; p[0] = 7;\n    int *next = realloc(p, 2 * sizeof *p); if (!next) { free(p); return 1; }\n    p = next; p[1] = 9; printf("%d\\n", p[0]); free(p);', '', '#include <stdlib.h>'), '7\n'],
  write: ['先申请一项存3，再安全扩到两项追加8，输出第二项并释放。', cProgram('    int *items = malloc(sizeof *items); if (!items) return 1; items[0] = 3;\n    int *next = realloc(items, 2 * sizeof *items); if (!next) { free(items); return 1; }\n    items = next; items[1] = 8; printf("%d\\n", items[1]); free(items);', '', '#include <stdlib.h>'), '8\n']
});
add('c-20', 'struct-copy', {
  title: '结构体复制了什么，指针字段又共享什么', objective: '区分字段值复制和指针指向对象的复制。', keyword: 'struct',
  paragraphs: [
    '给一条记录赋值到另一条记录，会复制结构体的字段值。普通整数可以随副本独立修改，但如果字段保存一个地址，复制过去的仍然是同一个地址值。',
    '示例把a复制给b，再把b.score改成20。a.score仍为10；随后通过b.shared写入9，a.shared也能读到9，因为两个指针字段指向同一个外部整数。',
    '这不是结构体赋值只复制一半，而是指针字段的值本来就是地址。复制地址没有自动申请另一个目标对象，也没有把目标对象的内容递归复印一遍。',
    '结构体可能有对齐填充，不能用所有字段字节数相加来保证它的大小；也不要把内存原样写入文件当成跨平台数据格式，布局和字节序都可能不同。',
    '如果每条记录必须独立拥有自己的动态数据，就要设计创建、复制和销毁规则。盲目复制拥有者指针，最后双方都free它，会引入重复释放问题。',
    '验证时分别检查普通字段和指针目标。先画出a与b各自的字段，再用箭头把共享目标标出来，能更直观地解释为什么两次修改的影响不同。'
  ],
  example: cProgram('    int shared = 5;\n    struct Record a = {10, &shared};\n    struct Record b = a;\n    b.score = 20; *b.shared = 9;\n    printf("%d %d %d\\n", a.score, b.score, *a.shared);', 'struct Record { int score; int *shared; };'), expectedOutput: '10 20 9\n',
  tokens: [['struct Record b = a', '把字段值复制到新结构体。'], ['b.score', '属于副本自己的普通整数字段。'], ['*b.shared', '沿复制的地址访问共享目标。']],
  quiz: ['复制结构体中的指针字段，会自动深复制目标吗？', ['会', '不会，只复制地址值', '会把地址转成整数0'], 1, '目标对象的所有权和复制规则需要另行设计。'], tip: '把字段本身与字段指向的对象分成两层观察。',
  practice: ['把b改为20，保留a原来的10。', cProgram('    struct Score a = {10}; struct Score b = a;\n    a.value = 20; printf("%d %d\\n", a.value, b.value);', 'struct Score { int value; };'), cProgram('    struct Score a = {10}; struct Score b = a;\n    b.value = 20; printf("%d %d\\n", a.value, b.value);', 'struct Score { int value; };'), '10 20\n'],
  check: ['需要修改指针目标，不能只修改读出来的临时副本。', cProgram('    int n = 4; struct Box a = {&n}; struct Box b = a;\n    int copy = *b.value; copy = 8; printf("%d\\n", *a.value);', 'struct Box { int *value; };'), cProgram('    int n = 4; struct Box a = {&n}; struct Box b = a;\n    *b.value = 8; printf("%d\\n", *a.value);', 'struct Box { int *value; };'), '8\n'],
  write: ['声明含x、y两个整数的Point，把(2,3)复制后只把副本x改为9，输出原x和副本x。', cProgram('    struct Point first = {2, 3}; struct Point second = first;\n    second.x = 9; printf("%d %d\\n", first.x, second.x);', 'struct Point { int x; int y; };'), '2 9\n']
});
add('c-22', 'stream-status', {
  title: '读到末尾、读取失败和关闭责任', objective: '根据读取操作的返回值驱动循环，区分EOF与错误。', keyword: 'fclose',
  paragraphs: [
    '文件像一条数据流，打开成功以后也可能读不到数据。程序应根据每次读取操作的结果决定是否继续，而不是只在最开始检查文件是否存在。',
    '示例用tmpfile建立临时流，写入note后rewind回开头，再用fgets读取。成功读到一行才输出，最后检查fclose返回值；没有依赖外部文件的现成内容。',
    'feof通常在某次读取试图越过末尾之后才成为真。先写while(!feof(stream))再假定读取成功，往往会多处理一次旧数据；应先读取，再判断返回值。',
    'fgets返回NULL说明没有取得这一行，接着可用feof与ferror区分正常到末尾和读错误。字符读取要用int接收fgetc结果，才能同时表示字符值与EOF。',
    '输出也会失败。重要文件需要核对写入和关闭结果；关闭可能刷新缓冲数据，不能因为前面的printf或fputs看起来执行过，就认定数据已经可靠保存。',
    '哪个函数打开流、哪个函数负责关闭，应当清楚约定。退出路径同样需要清理；这里用很小的临时流练习控制流程，不把业务原文件当成测试材料覆盖。'
  ],
  example: cProgram('    FILE *stream = tmpfile(); if (stream == NULL) return 1;\n    if (fputs("note\\n", stream) == EOF) { fclose(stream); return 1; }\n    rewind(stream);\n    char line[16];\n    if (fgets(line, sizeof line, stream) != NULL) printf("%s", line);\n    if (fclose(stream) != 0) return 1;'), expectedOutput: 'note\n',
  tokens: [['fgets', '读取成功后才使用这一轮的缓冲内容。'], ['feof / ferror', '区分到末尾与流错误状态。'], ['fclose', '结束使用并检查必要的刷新与关闭结果。']],
  quiz: ['feof为假是否保证下一次读取一定成功？', ['保证', '不保证，要看读取函数返回值', '只保证能读一行中文'], 1, 'EOF状态通常在读取触及末尾后才更新。'], tip: '让读取结果驱动循环，最后区分正常末尾和失败。',
  practice: ['写入后先回到开头，再读取首字符。', cProgram('    FILE *f = tmpfile(); if (!f) return 1;\n    fputs("A", f); int ch = fgetc(f);\n    printf("%d\\n", ch == \'A\'); fclose(f);'), cProgram('    FILE *f = tmpfile(); if (!f) return 1;\n    fputs("A", f); rewind(f); int ch = fgetc(f);\n    printf("%d\\n", ch == \'A\'); fclose(f);'), '1\n'],
  check: ['空文件需尝试读取后才能观察到EOF状态。', cProgram('    FILE *f = tmpfile(); if (!f) return 1;\n    printf("%d\\n", feof(f) != 0); fclose(f);'), cProgram('    FILE *f = tmpfile(); if (!f) return 1;\n    int ch = fgetc(f);\n    printf("%d\\n", ch == EOF && feof(f) != 0); fclose(f);'), '1\n'],
  write: ['向临时流写入ok和换行，回到开头，逐字符读取并计数，关闭后输出字符数3。', cProgram('    FILE *f = tmpfile(); if (!f) return 1;\n    if (fputs("ok\\n", f) == EOF) { fclose(f); return 1; }\n    rewind(f); int count = 0;\n    while (fgetc(f) != EOF) count++;\n    if (ferror(f)) { fclose(f); return 1; }\n    if (fclose(f) != 0) return 1;\n    printf("%d\\n", count);'), '3\n']
});
add('c-26', 'declaration-definition', {
  title: '声明、定义、编译和链接各做哪件事', objective: '根据错误发生阶段定位接口与实现问题。', keyword: 'return',
  paragraphs: [
    '调用另一个文件里的函数，需要先知道它叫什么、接收什么、返回什么。函数声明像接口说明，函数定义才是实际执行的函数体，两者的类型约定必须一致。',
    '示例先声明square，main便可以调用它；函数体在文件后面给出。在线练习仍是完整单文件程序，本地实践再把声明放进头文件、实现放进源文件。',
    '头文件通过#include提供声明，并不等于把另一个源文件自动编译链接进来。两个.c文件分别编译后，还需要在链接时一起提供，才能找到被调用的函数实现。',
    '拼错变量名或类型冲突通常在编译阶段发现；声明了函数却没有提供实现，通常会在链接阶段报告找不到定义。先看错误阶段，再决定该改哪份文件。',
    '不要把普通外部函数定义随意放进被多处包含的头文件，否则可能产生多重定义。头文件通常有包含保护，防止同一个翻译单元重复处理同一声明集合。',
    '修改函数参数时，要同时检查声明、定义和调用处。只把某一处改得能通过语法检查，并不能证明所有编译单元之间的接口仍然一致。'
  ],
  example: cProgram('    printf("%d\\n", square(4));', 'int square(int value);\nint square(int value) { return value * value; }'), expectedOutput: '16\n',
  tokens: [['声明', '告诉编译器函数名称和类型约定。'], ['定义', '提供实际函数体。'], ['链接', '把编译结果中的引用与实现连接起来。']],
  quiz: ['只写头文件声明，是否一定已经提供函数实现？', ['是', '否，还需要定义并参与链接', '取决于函数名字长度'], 1, '声明只描述接口，不会自动生成函数体。'], tip: '区分编译错误与链接错误，并让声明、定义、调用保持一致。',
  practice: ['square应返回平方，不是原值。', cProgram('    printf("%d\\n", square(5));', 'int square(int value);\nint square(int value) { return value; }'), cProgram('    printf("%d\\n", square(5));', 'int square(int value);\nint square(int value) { return value * value; }'), '25\n'],
  check: ['实现应返回两数之和，修复接口没错但实现相减的问题。', cProgram('    printf("%d\\n", add(3, 8));', 'int add(int a, int b);\nint add(int a, int b) { return a - b; }'), cProgram('    printf("%d\\n", add(3, 8));', 'int add(int a, int b);\nint add(int a, int b) { return a + b; }'), '11\n'],
  write: ['先给出double_value的声明，再实现该函数，用参数7验证输出14。', cProgram('    printf("%d\\n", double_value(7));', 'int double_value(int value);\nint double_value(int value) { return value * 2; }'), '14\n'],
  lab: {title:'把接口与实现拆成三个文件',steps:['建立calc.h，加入包含保护和int square(int value)声明。','建立calc.c包含calc.h并定义square；main.c包含stdio.h和calc.h，调用square(4)。','用C11编译器将main.c与calc.c一起编译链接；再暂时漏掉calc.c，观察链接阶段的错误。'],verify:'完整构建输出16；头文件只提供声明，漏掉实现文件不能通过链接。'}
});
add('c-29', 'size-and-index', {
  title: 'size_t、负下标与边界检查', objective: '用合适的类型保存数量，转换前先排除负值。', keyword: 'size_t',
  paragraphs: [
    '数组长度和sizeof结果通常用size_t表达。它是无符号整数类型，适合表示对象大小，但不能把一个可能为负的输入直接当作合法数组位置。',
    '示例的输入index为-1。先检查index >= 0，再把它转为size_t与count比较；结果为假，不会继续把这个无效位置拿去读取数组。',
    '有符号与无符号混合比较时，转换规则可能与直觉不同。写index < count并不能代替清楚的输入校验；先排除负值，再进行已经约定好的类型转换更容易审阅。',
    'size_t用%zu打印。格式说明与实参类型必须匹配，不能因为某台电脑上某次输出碰巧正确，就固定用%d打印任意长度值。',
    '无符号减法也要先检查。例如count为0时直接count - 1会回绕成很大的数，不是得到-1。倒序遍历可以先判断i > 0，再在循环内读取i - 1。',
    '测试负值、零、最后一个有效位置和刚好等于长度的位置。最后一项的下标是count - 1，但这一说法的前提是count确实大于0。'
  ],
  example: cProgram('    int index = -1;\n    size_t count = 3;\n    printf("%d\\n", index >= 0 && (size_t)index < count);'), expectedOutput: '0\n',
  tokens: [['size_t', '用于对象大小和数量的无符号整数类型。'], ['%zu', '与size_t匹配的输出格式。'], ['index >= 0', '在转换为无符号类型之前排除负值。']],
  quiz: ['长度为0时，能直接用无符号count - 1代表最后位置吗？', ['能，得到-1', '不能，会发生无符号回绕', '能，自动跳出循环'], 1, '先处理空数组，避免对不存在的最后一项计算下标。'], tip: '转换不能代替校验，先判断范围再访问数组。',
  practice: ['同时排除负下标。', cProgram('    int index = -1; size_t count = 3;\n    printf("%d\\n", index < (int)count);'), cProgram('    int index = -1; size_t count = 3;\n    printf("%d\\n", index >= 0 && (size_t)index < count);'), '0\n'],
  check: ['下标刚好等于长度也不合法，修复<=边界。', cProgram('    size_t count = 3, index = 3;\n    printf("%d\\n", index <= count);'), cProgram('    size_t count = 3, index = 3;\n    printf("%d\\n", index < count);'), '0\n'],
  write: ['数组为[2,4,6]，用size_t和sizeof取得长度，倒序输出6、4、2，不对0执行无符号减1作为循环条件。', cProgram('    int values[] = {2, 4, 6};\n    size_t count = sizeof values / sizeof values[0];\n    for (size_t i = count; i > 0; i--) printf("%d\\n", values[i - 1]);'), '6\n4\n2\n']
});
add('c-33', 'list-head', {
  title: '空链表与头指针的修改', objective: '分别检查头指针地址和首结点，正确更新调用者的入口。', keyword: 'NULL',
  paragraphs: [
    '链表的入口保存在哪里，决定了函数怎样修改它。要让调用者的head指向下一个结点，函数需要接收head变量的地址；仅修改自己的指针副本不够。',
    '示例用两个自动存储的结点连接成7到9。advance(&head)先检查参数地址和首结点，再把调用者的head改为head->next，因此之后看到9。',
    'Node **head中，head是保存入口的变量地址，*head才是首结点地址。head非空而*head为空，是完全合理的空链表状态，不能把两个检查混在一起。',
    '本课结点由局部对象提供，因此只解除链接，不执行free。若结点来自malloc，则应由约定的拥有者在断开后释放；结构修改与存储释放是两项不同责任。',
    '删除或移除首结点前，先保存后继；释放以后不能再从旧结点读取next。所有指向旧结点的其他别名也必须遵守生命周期规则。',
    '验证两项链表、单项链表和空链表。连续前进到空以后再调用一次，应安全保持空，而不是尝试解引用不存在的结点。'
  ],
  example: cProgram('    struct Node b = {9, NULL}, a = {7, &b};\n    struct Node *head = &a;\n    advance(&head);\n    printf("%d\\n", head->value);\n    advance(&head); advance(&head);\n    printf("%d\\n", head == NULL);', 'struct Node { int value; struct Node *next; };\nvoid advance(struct Node **head) { if (head != NULL && *head != NULL) *head = (*head)->next; }'), expectedOutput: '9\n1\n',
  tokens: [['Node **', '接收保存链表入口的变量地址。'], ['*head', '真正的首结点地址，可能为NULL。'], ['next', '在断开或释放之前确认后继。']],
  quiz: ['head非空而*head为NULL表示什么？', ['一定是非法内存', '入口变量存在，但链表为空', '有一个值为0的结点'], 1, '保存入口的变量与首结点是两层不同对象。'], tip: '先检查两层指针，再改入口；是否释放由结点的存储方式和所有权决定。',
  practice: ['让调用者head前进到第二项。', cProgram('    struct Node b = {9, NULL}, a = {7, &b}; struct Node *head = &a;\n    advance(&head); printf("%d\\n", head->value);', 'struct Node { int value; struct Node *next; };\nvoid advance(struct Node **head) { (void)head; }'), cProgram('    struct Node b = {9, NULL}, a = {7, &b}; struct Node *head = &a;\n    advance(&head); printf("%d\\n", head->value);', 'struct Node { int value; struct Node *next; };\nvoid advance(struct Node **head) { if (head != NULL && *head != NULL) *head = (*head)->next; }'), '9\n'],
  check: ['判断链表是否有首结点，不能只判断入口变量地址。', cProgram('    struct Node *head = NULL; struct Node **slot = &head;\n    printf("%d\\n", slot != NULL);', 'struct Node { int value; struct Node *next; };'), cProgram('    struct Node *head = NULL; struct Node **slot = &head;\n    printf("%d\\n", slot != NULL && *slot != NULL);', 'struct Node { int value; struct Node *next; };'), '0\n'],
  write: ['单个值5的局部结点作为链表，安全前进两次，输出head是否为空；不要释放这个局部结点。', cProgram('    struct Node only = {5, NULL}; struct Node *head = &only;\n    advance(&head); advance(&head); printf("%d\\n", head == NULL);', 'struct Node { int value; struct Node *next; };\nvoid advance(struct Node **head) { if (head != NULL && *head != NULL) *head = (*head)->next; }'), '1\n']
});

add('python-2', 'text-and-number', {
  title: '数字文字怎样变成可计算的数', objective: '分清文字、整数与小数，在计算前显式转换。', keyword: 'int', reference: 'library/functions.html#int',
  paragraphs: [
    '表单里填了18，不代表程序已经拿到整数。来自input的内容是字符串；"18"像写在纸上的字，18才是可以直接参加整数运算的数。先分清类型，再考虑怎么算。',
    '示例先把"18"交给int，得到整数18，再加2，结果是20。与之相对，"18" + "2"连接的是文字，得到182。两种输出都能运行，但表达的任务不同。',
    'int接收合法的整数字符串，float接收如"3.5"这样的小数。int("3.5")不会自动先转小数，而会报告ValueError；应根据输入约定选择转换，不要盲目套int。',
    '变量名不会决定类型。price="12"仍是字符串；可临时用type(price).__name__检查它。输入、转换、计算、输出是四件事，先把它们各写一行，更容易找错。',
    '转换前可以strip去掉首尾空白，但它不会把"十二"翻译成12。正式表单还需要处理空文字和非法数字；后面的异常课会专门处理这些失败路径。',
    '自己核对三个情境：正常整数、带空白的整数、小数文字。先预测哪种转换成功，再运行观察。看到结果正确，还应能解释为什么这里用加法而不是拼接。'
  ],
  example: 'raw = "18"\nnumber = int(raw)\nprint(number + 2)\nprint(raw + "2")', expectedOutput: '20\n182\n',
  tokens: [['int(raw)', '把合法整数文字转换为整数，失败时抛异常。'], ['"18"', '字符串，内容看起来像数字，类型仍是文字。'], ['number + 2', '两个整数相加，与字符串连接不同。']],
  quiz: ['int("18") + 2 与 "18" + "2" 的结果分别是？', ['20 和 182', '182 和 20', '都是20'], 0, '前者先转换再计算，后者直接连接字符串。'], tip: '先认类型，再转换；不要用结果恰好像数字来推断类型。',
  practice: ['把两份文字分钟数转成整数后相加。', 'first = "12"\nsecond = "8"\nprint(first + second)', 'first = "12"\nsecond = "8"\nprint(int(first) + int(second))', '20\n'],
  check: ['票数应加1，修复把1拼在票数后面的错误。', 'tickets = "9"\nprint(tickets + "1")', 'tickets = "9"\nprint(int(tickets) + 1)', '10\n'],
  write: ['文字数量为"3"，整数单价为7。转换数量，输出总价。', 'quantity = "3"\nprice = 7\nprint(int(quantity) * price)', '21\n']
});
add('python-3', 'slice-boundaries', {
  title: '把切片的起点、终点与步长弄清楚', objective: '按位置截取文字，并解释为什么右端不包含。', keyword: '[', reference: 'tutorial/introduction.html#strings',
  paragraphs: [
    '从"Python"中取出中间三个字母，不需要分别取三次下标再拼接。切片把一段位置写成[start:stop:step]，像在一排座位上划出需要的一段。',
    '下标从0开始。word[1:4]取下标1、2、3，得到yth；下标4是终点标记，不在结果里。长度可用终点减起点核对，这也是采用左闭右开的好处。',
    '省略起点表示从开头取，省略终点表示取到末尾。word[:2]得到Py，word[-2:]得到on；负下标从右边数，-1是最后一个字符。',
    '步长决定每隔几项取一次。word[::2]取下标0、2、4；word[::-1]反向得到新字符串。步长不能是0，也不要把负步长与负下标当成同一概念。',
    '字符串不可原地修改。word[0]="J"会失败，想换开头可以用"J" + word[1:]产生新字符串。切片终点超过长度通常会截到末尾，而单个越界下标会报错。',
    '这一课按Python字符串中的Unicode码点理解位置。带组合字符或复杂表情的用户可见字符可能由多个码点构成，不能用本课切片直接实现所有语言的排版截断。'
  ],
  example: 'word = "Python"\nprint(word[1:4])\nprint(word[-2:])\nprint(word[::2])', expectedOutput: 'yth\non\nPto\n',
  tokens: [['[1:4]', '包含下标1，不包含下标4。'], ['[-2:]', '从倒数第二项取到末尾。'], ['[::2]', '从开头每隔两项取一项。']],
  quiz: ['"ABCDE"[1:3]得到什么？', ['BCD', 'BC', 'ABC'], 1, '取下标1和2，终点下标3不取。'], tip: '先写出字符的下标，再沿起点、终点和步长取值。',
  practice: ['从ABCDE取出BCD，调整终点。', 'word = "ABCDE"\nprint(word[1:3])', 'word = "ABCDE"\nprint(word[1:4])', 'BCD\n'],
  check: ['需要最后两位编号，修复取成前两位的问题。', 'code = "A582"\nprint(code[:2])', 'code = "A582"\nprint(code[-2:])', '82\n'],
  write: ['课程编号为CS101。取前两个字母与后三位数字，分别输出。', 'code = "CS101"\nprint(code[:2])\nprint(code[2:])', 'CS\n101\n']
});
add('python-4', 'boolean-short-circuit', {
  title: '多个条件与短路判断', objective: '组合条件，并用短路避免在空列表上取值。', keyword: 'and', reference: 'library/stdtypes.html#boolean-operations-and-or-not',
  paragraphs: [
    '选出“已经完成而且不少于20分钟”的学习记录，需要两个条件同时成立。and表示同时满足，or表示至少一个满足，not把真假反过来。先把每个小条件分别读懂。',
    '例子先判断列表是否非空，再读第一个元素。空列表作为条件是假，and发现左边已假就停止，不会继续执行values[0]；这叫短路，不是程序漏算。',
    '把顺序反过来就失去保护。values[0] > 0 and values会先取不存在的第一个元素；写安全条件时，要把“有这个东西”的检查放在使用它之前。',
    'and和or在Python里返回选中的操作数，不保证结果一定是True或False。例如空列表and后面的表达式得到空列表；明确需要布尔值时，用bool包住整个表达式。',
    'not、and、or有不同优先级，复杂条件应加括号表达自己的意思。判断分钟数是否在区间内，可写10 <= minutes < 30；这不等于给变量连续赋值。',
    '自己列四种记录：未完成且短、未完成且长、完成且短、完成且长。逐行判断能否通过，比只拿一条满足条件的数据验证更容易看出and和or的区别。'
  ],
  example: 'values = []\nprint(bool(values and values[0] > 0))\nminutes = 25\ndone = True\nprint(done and minutes >= 20)', expectedOutput: 'False\nTrue\n',
  tokens: [['and', '左边为假时不再计算右边。'], ['or', '左边为真时不再计算右边。'], ['bool', '把结果明确转换成布尔值。']],
  quiz: ['空列表items上，哪种顺序能安全检查第一项？', ['items[0] > 0 and items', 'items and items[0] > 0', '先取第一项再判断长度'], 1, '先确认有元素，才可以读取第一项。'], tip: '先检查可用性，再访问内容；用四种真假组合核对条件。',
  practice: ['要求已完成且不少于20分钟，不是满足一个条件就算。', 'done = False\nminutes = 30\nprint(done or minutes >= 20)', 'done = False\nminutes = 30\nprint(done and minutes >= 20)', 'False\n'],
  check: ['列表为空，调整and两侧顺序，安全得到False。', 'values = []\nprint(bool(values[0] > 0 and values))', 'values = []\nprint(bool(values and values[0] > 0))', 'False\n'],
  write: ['age为19、agreed为True。只有满18岁且已同意才输出True。', 'age = 19\nagreed = True\nprint(age >= 18 and agreed)', 'True\n']
});
add('python-5', 'while-and-control', {
  title: '跳过一轮还是结束循环：continue 和 break', objective: '区分继续循环、结束本轮和结束整个循环。', keyword: 'while', reference: 'tutorial/controlflow.html#break-and-continue-statements',
  paragraphs: [
    'for适合依次拿出清单里的项目；while适合“只要条件仍满足，就继续做”。例如还剩多少次尝试，往往在运行过程中变化，不能只盯着固定次数。',
    '示例先令n为0，每轮开头给它加1。遇到2时continue跳过本轮输出，所以只打印1和3。回到循环开头时，会重新检查n < 3。',
    'continue不是重新从零开始，也不是退出循环。break则会直接离开当前最内层循环，之后执行循环后面的语句；嵌套循环中不会自动把外层也结束。',
    '更新循环变量的位置非常重要。如果n += 1放在continue后面，遇到跳过分支时可能永远不更新，条件也永远不变。先画出“检查、更新、分支、回到开头”的路线。',
    '需要累计时，累计变量一般在循环外初始化。放在循环内会每轮清零；循环次数从0开始还是从1开始，也决定了条件应写<还是<=。',
    '运行前先在纸上写出每轮n的值和是否输出。修改停止值再预测结果；面对用户输入的重复尝试，还要有明确退出条件，不能依赖用户一直提供正确数据。'
  ],
  example: 'n = 0\nwhile n < 3:\n    n += 1\n    if n == 2:\n        continue\n    print(n)', expectedOutput: '1\n3\n',
  tokens: [['while', '每轮开始前重新判断条件。'], ['continue', '跳过本轮剩余语句。'], ['break', '离开当前最内层循环。']],
  quiz: ['continue和break的区别是？', ['都退出整个程序', '前者跳过本轮，后者结束当前循环', '前者结束循环，后者跳过本轮'], 1, '它们控制的范围不同，都不是重新初始化所有变量。'], tip: '确保每条继续循环的路径都能更新状态或到达退出条件。',
  practice: ['把循环上限改为4，输出1、2、3、4。', 'n = 0\nwhile n < 3:\n    n += 1\n    print(n)', 'n = 0\nwhile n < 4:\n    n += 1\n    print(n)', '1\n2\n3\n4\n'],
  check: ['需要从1累计到3，修复每轮清零的问题。', 'n = 0\ntotal = 0\nwhile n < 3:\n    total = 0\n    n += 1\n    total += n\nprint(total)', 'n = 0\ntotal = 0\nwhile n < 3:\n    n += 1\n    total += n\nprint(total)', '6\n'],
  write: ['从1开始累加，累计值第一次达到或超过6时停止，输出最后累计值。', 'n = 0\ntotal = 0\nwhile total < 6:\n    n += 1\n    total += n\nprint(total)', '6\n']
});
add('python-6', 'list-alias', {
  title: '列表更新与两个名字指向同一份数据', objective: '区分追加、重新赋值与复制，保护原始清单。', keyword: 'copy', reference: 'tutorial/datastructures.html#more-on-lists',
  paragraphs: [
    '把作业清单交给另一个变量，并不等于复印一份。a和b可以只是同一张清单的两个名字；从其中一个名字追加内容，另一个名字也能看到变化。',
    '示例用copy创建独立的外层列表，再给副本append。original仍只有两项，draft有三项。如果改成draft = original，两个输出就都会包含新增的项目。',
    'append把一项放到末尾；extend把另一个可迭代对象逐项加入。append([3,4])会加入一个嵌套列表，extend([3,4])才会增加两个整数元素。',
    '列表自己的sort、append、extend会原地修改，通常返回None。不要写items = items.append(3)，那会把变量重新绑定为None，使后面的列表操作失败。',
    '删除某项可用remove，按位置取出并删除可用pop。找不到值或空列表取出都需要处理。这里的copy是浅复制，嵌套列表的独立性将在后面的专课继续说明。',
    '检查修改前后的两份数据，而不是只看副本。函数要不要改动传入清单也应事先约定；需要保留原始记录时，在边界上明确复制，避免悄悄影响别处。'
  ],
  example: 'original = [10, 20]\ndraft = original.copy()\ndraft.append(30)\nprint(original)\nprint(draft)', expectedOutput: '[10, 20]\n[10, 20, 30]\n',
  tokens: [['copy()', '产生新的外层列表。'], ['append', '原地追加一项，返回None。'], ['=', '给名字绑定对象，本身不执行复制。']],
  quiz: ['b = a之后，b.append(3)会不会影响a？', ['会，它们指向同一列表', '不会，赋值会深复制', '只会在整数列表中影响'], 0, '赋值绑定对象，复制必须另行明确进行。'], tip: '同时输出原清单与副本，确认原数据没有被修改。',
  practice: ['复制后给草稿追加3，原列表应保持不变。', 'original = [1, 2]\ndraft = original\ndraft.append(3)\nprint(original)', 'original = [1, 2]\ndraft = original.copy()\ndraft.append(3)\nprint(original)', '[1, 2]\n'],
  check: ['追加后还要使用列表，修复把append返回值当列表的问题。', 'items = [1]\nbackup = items.copy()\nitems = items.append(2)\nprint(items)', 'items = [1]\nbackup = items.copy()\nitems.append(2)\nprint(items)', '[1, 2]\n'],
  write: ['清单为[4,5]，复制后向副本追加6，分别输出两份清单长度。', 'original = [4, 5]\ndraft = original.copy()\ndraft.append(6)\nprint(len(original))\nprint(len(draft))', '2\n3\n']
});
add('python-7', 'arguments-return', {
  title: '实参传给谁，return又把什么交回来', objective: '跟踪函数的一次调用，区分打印和返回。', keyword: 'return', reference: 'tutorial/controlflow.html#defining-functions',
  paragraphs: [
    '把函数当成一间小加工房：参数是本次交进去的材料，return是交回调用者的结果。函数里面print一行，只是把信息显示出来，不会自动把这行文字变成返回值。',
    '示例调用amount(6,3)时，price接到6，count接到3，函数计算18并return。调用处把18保存在result，再用它加2，最终打印20。',
    '函数遇到return会立刻结束本次调用。没有执行任何return，或只写return而不跟值，结果就是None；这与返回数字0是两种不同含义。',
    '位置参数按顺序对应；关键字参数按名字对应。例如amount(count=3, price=6)仍有相同含义。名称写错、重复给同一参数传值，都会导致调用失败。',
    '形参在每次调用时建立本次的绑定。函数内部给参数换一个整数，不会把外部变量也改掉；若传入可变列表并原地修改，外面能看到变化，需要单独约定。',
    '用一句话说明函数输入什么、返回什么，再写调用。测试不要只看函数内部有没有打印；应在调用处接住结果，继续完成一次计算，证明数据真的交回来了。'
  ],
  example: 'def amount(price, count):\n    return price * count\n\nresult = amount(6, 3)\nprint(result + 2)', expectedOutput: '20\n',
  tokens: [['price, count', '每次调用接收这次传入的数据。'], ['return', '交回结果并结束本次函数调用。'], ['result', '调用者给返回值起的名字。']],
  quiz: ['函数只执行print(3)，没有return，它的返回值是？', ['3', 'None', '文字print'], 1, '打印与返回是两条不同的数据路径。'], tip: '在调用处接住返回值，验证它能否继续参与计算。',
  practice: ['让square返回平方，供调用处继续加1。', 'def square(n):\n    print(n * n)\nprint(square(3) + 1)', 'def square(n):\n    return n * n\nprint(square(3) + 1)', '10\n'],
  check: ['优惠金额应在返回前扣掉，修复过早返回。', 'def price(total):\n    return total\n    total -= 2\nprint(price(10))', 'def price(total):\n    total -= 2\n    return total\nprint(price(10))', '8\n'],
  write: ['写remaining(total, used)，返回剩余值；用预算30、支出12调用并输出。', 'def remaining(total, used):\n    return total - used\nprint(remaining(30, 12))', '18\n']
});
add('python-8', 'dictionary-missing', {
  title: '字典缺失的键与安全遍历', objective: '区分没有这个键和键的值为零，按键值对遍历记录。', keyword: 'get', reference: 'library/stdtypes.html#mapping-types-dict',
  paragraphs: [
    '成绩表中，零分与还没有录入不是同一种情况。字典用键查值，但数据里不一定有你要找的键；在读取之前，需要决定缺失意味着什么。',
    '示例用get读取minutes，存在时返回原值，不存在时返回提供的默认值。已有minutes=0不会被替换，而直接读取record["missing"]会抛出KeyError。',
    'get的默认值省略时是None。如果None本身也可能是合法值，想确认键是否存在，应写"minutes" in record；仅判断读取结果是不是None无法区分两种情况。',
    'for key in record默认遍历键；需要同时读取键和值时，用record.items()并解包。需要固定展示顺序时明确排序，而不是让用户自己猜输出为什么变了。',
    '遍历字典时不要直接增删它的键。可以先收集需要删除的键，再第二遍删除；修改某个已有键的值与改变字典大小是不同的操作。',
    '默认值应当服务业务含义：分钟数缺失可以暂按0统计，姓名缺失可能需要提示补填。不要在所有地方都返回空文字，把真正的数据问题悄悄藏起来。'
  ],
  example: 'record = {"minutes": 0}\nprint(record.get("minutes", 20))\nprint(record.get("bonus", 0))', expectedOutput: '0\n0\n',
  tokens: [['get(key, default)', '缺失时使用默认值，已有的0仍保留。'], ['in', '判断键是否存在。'], ['items()', '产生键和值，适合成对遍历。']],
  quiz: ['已有minutes为0，record.get("minutes", 20)得到什么？', ['20', '0', 'None'], 1, 'get只在键不存在时使用默认值。'], tip: '把“没录入”和“录入为零”分开测试。',
  practice: ['奖励字段可能缺失，按0处理。', 'record = {"minutes": 20}\nprint(record["bonus"])', 'record = {"minutes": 20}\nprint(record.get("bonus", 0))', '0\n'],
  check: ['零分钟应保留，去掉把0误当缺失的or。', 'record = {"minutes": 0}\nprint(record.get("minutes") or 15)', 'record = {"minutes": 0}\nprint(record.get("minutes", 15))', '0\n'],
  write: ['记录分别为{"minutes":12}和空字典，用get按0补缺，累计并输出分钟数。', 'records = [{"minutes": 12}, {}]\ntotal = 0\nfor record in records:\n    total += record.get("minutes", 0)\nprint(total)', '12\n']
});
add('python-12', 'nested-copy', {
  title: '浅复制为什么仍会改到嵌套数据', objective: '画出嵌套引用，选择合适的复制边界。', keyword: 'deepcopy', reference: 'library/copy.html',
  paragraphs: [
    '把一组学生名单复制给另一位同学编辑，外层列表变新了，不代表里面每个人的小名单也变新。理解“里面还装着另一个可变对象”，就能看懂浅复制的边界。',
    '示例用deepcopy复制嵌套列表，再修改副本第一项中的数字。原列表仍输出[[1,2]]，副本输出[[9,2]]，因为需要独立的内层列表也被复制了。',
    '如果使用original.copy()，只会复制外层。外层的第一个位置仍指向原来的内层列表；draft[0][0]=9会穿过两层引用，修改双方共享的对象。',
    '把draft[0]整体替换成一个新列表，又与修改draft[0][0]不同。前者改的是外层自己的一个位置，后者改的是这个位置指向的内层内容。',
    'deepcopy不是到处都该使用的保险开关。文件、网络连接、复杂自定义对象有各自的复制语义；数据很大时复制也有成本，应先确定哪些部分确实需要独立。',
    '用两次输出验证：修改副本后检查原数据，再检查副本。只比较两个外层是不是不同对象还不够，真正要确认的是你准备修改的那层有没有被共享。'
  ],
  example: 'from copy import deepcopy\noriginal = [[1, 2]]\ndraft = deepcopy(original)\ndraft[0][0] = 9\nprint(original)\nprint(draft)', expectedOutput: '[[1, 2]]\n[[9, 2]]\n',
  tokens: [['浅复制', '只建立新的外层容器，内层对象可能仍共享。'], ['deepcopy', '按对象的复制规则递归复制，适合本课嵌套列表。'], ['[0][0]', '先进入内层列表，再修改其中一个位置。']],
  quiz: ['只执行outer.copy()，内层列表一定独立吗？', ['一定', '不一定，通常仍共享', '内层会全部变成元组'], 1, '浅复制复制外层位置，不能当成递归复制。'], tip: '沿着每一层引用找出实际被修改的对象。',
  practice: ['修改嵌套副本时保留原记录。', 'from copy import deepcopy\noriginal = [[3]]\ndraft = original.copy()\ndraft[0][0] = 8\nprint(original)', 'from copy import deepcopy\noriginal = [[3]]\ndraft = deepcopy(original)\ndraft[0][0] = 8\nprint(original)', '[[3]]\n'],
  check: ['复印动作应发生在修改之前，修复改完原对象才复印的问题。', 'from copy import deepcopy\noriginal = [[4]]\noriginal[0][0] = 6\ndraft = deepcopy(original)\nprint(original)', 'from copy import deepcopy\noriginal = [[4]]\ndraft = deepcopy(original)\ndraft[0][0] = 6\nprint(original)', '[[4]]\n'],
  write: ['名单为[["林"],["宁"]]。深复制后向副本第一组追加"禾"，输出原第一组长度与副本第一组长度。', 'from copy import deepcopy\noriginal = [["林"], ["宁"]]\ndraft = deepcopy(original)\ndraft[0].append("禾")\nprint(len(original[0]))\nprint(len(draft[0]))', '1\n2\n']
});
add('python-13', 'mutable-default', {
  title: '默认列表为什么会记住上一次调用', objective: '用None区分未提供参数，每次需要时创建新列表。', keyword: 'None', reference: 'tutorial/controlflow.html#default-argument-values',
  paragraphs: [
    '函数接收一张可选清单，调用者不传时希望拿到一张新的空表。直接写items=[]看起来很自然，但默认对象在定义函数时创建，不会在每次调用时重新创建。',
    '示例把默认值写为None，在函数体里发现未提供清单时才建立[]。两次省略参数的调用分别得到只含本次项目的列表，后一位同学不会拿到前一位的记录。',
    '若改成def collect(value, items=[])并直接append，两次调用会操作同一个默认列表。这个现象不是随机缓存，也不是Python忘了清空变量，而是同一对象被反复使用。',
    '用is None判断是否真的未提供，别用if not items偷换概念。调用者明确传入空列表时，可能就是希望函数往这张表中追加；空列表并不表示参数没传。',
    'None方案仍需说清楚函数会不会修改显式传入的列表。这里约定会追加到它；如果要求不修改调用者数据，应另外复制输入，而不是把所有列表都当成新表。',
    '连续调用两次、显式传入一张空列表、再传入已有内容的列表，分别检查结果。这些测试能区分默认对象共享、空值误判和接口约定三类问题。'
  ],
  example: 'def collect(value, items=None):\n    if items is None:\n        items = []\n    items.append(value)\n    return items\nprint(collect("林"))\nprint(collect("宁"))', expectedOutput: '[\'林\']\n[\'宁\']\n',
  tokens: [['items=None', '用明确标记表示没有提供清单。'], ['is None', '检查这个标记，不会把空列表当成它。'], ['items = []', '在本次需要新清单时创建。']],
  quiz: ['默认参数里的[]通常何时创建？', ['每次调用都创建', '定义函数时创建', '退出程序时创建'], 1, '所以多次调用可能共享同一默认对象。'], tip: '至少连续省略参数调用两次，才有机会看出默认对象共享。',
  practice: ['每次未传列表时使用新表，两次输出应各有一项。', 'def collect(value, items=[]):\n    items.append(value)\n    return items\nprint(collect(1))\nprint(collect(2))', 'def collect(value, items=None):\n    if items is None:\n        items = []\n    items.append(value)\n    return items\nprint(collect(1))\nprint(collect(2))', '[1]\n[2]\n'],
  check: ['调用者传入的空列表也要被更新，修复用真假判断替代None检查的问题。', 'def collect(value, items=None):\n    if not items:\n        items = []\n    items.append(value)\n    return items\nshared = []\ncollect(3, shared)\nprint(shared)', 'def collect(value, items=None):\n    if items is None:\n        items = []\n    items.append(value)\n    return items\nshared = []\ncollect(3, shared)\nprint(shared)', '[3]\n'],
  write: ['写record(value, history=None)，按本课约定记录一次。分别省略history记录4和5，只输出两次结果的长度。', 'def record(value, history=None):\n    if history is None:\n        history = []\n    history.append(value)\n    return history\nprint(len(record(4)))\nprint(len(record(5)))', '1\n1\n']
});
add('python-14', 'nonlocal-binding', {
  title: '闭包捕获的绑定与nonlocal', objective: '让不同计数器保有各自状态，并辨认循环中的延迟读取。', keyword: 'nonlocal', reference: 'reference/simple_stmts.html#the-nonlocal-statement',
  paragraphs: [
    '每个学习计时器都要记住自己的累计次数。把次数放在创建函数内部，再让返回的函数继续使用它，比把所有人的次数放进同一个全局变量更清楚。',
    '示例在make_counter中创建count=0。next_value用nonlocal说明更新外层函数那一个count，第一次得到1，第二次得到2；新建另一个计数器时，又从自己的0开始。',
    '只读取外层名字时通常不用nonlocal。内部如果出现count += 1，这也是重新赋值；不声明时会被视为局部名字，尚未赋值就读取会引发错误。',
    '闭包不是自动保存每次循环当时的数值。循环结束以后才调用的一批函数，可能读到同一绑定的最后一个值。需要独立快照时，明确通过参数或默认参数绑定当前值。',
    'nonlocal找的是外层函数作用域中的绑定，不是任意全局名字。想更新全局名字有另一套规则，但本课的计数器不需要依赖全局状态。',
    '先创建两个计数器，让第一个连用两次，再用第二个一次。如果得到1、2、1，才说明各自状态独立；只测试一个计数器不足以验证隔离。'
  ],
  example: 'def make_counter():\n    count = 0\n    def next_value():\n        nonlocal count\n        count += 1\n        return count\n    return next_value\na = make_counter()\nb = make_counter()\nprint(a())\nprint(a())\nprint(b())', expectedOutput: '1\n2\n1\n',
  tokens: [['nonlocal', '重新绑定外层函数的变量。'], ['make_counter()', '每次创建独立的外层状态。'], ['return next_value', '交回函数本身，供以后调用。']],
  quiz: ['两个分别由工厂创建的计数器应怎样保存次数？', ['自动共用全局count', '各自保留本次创建的外层绑定', '每次调用都忘掉次数'], 1, '不同工厂调用建立不同的外层作用域。'], tip: '同时测一个实例连续调用，以及两个实例交替调用。',
  practice: ['计数器每次加2，连续两次输出2、4。', 'def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step\ncounter = make_counter()\nprint(counter())\nprint(counter())', 'def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 2\n        return count\n    return step\ncounter = make_counter()\nprint(counter())\nprint(counter())', '2\n4\n'],
  check: ['不要每次回到1，修复覆盖累计值的错误。', 'def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count = 1\n        return count\n    return step\nc = make_counter()\nc()\nprint(c())', 'def make_counter():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step\nc = make_counter()\nc()\nprint(c())', '2\n'],
  write: ['创建从10开始的倒计数工厂，每次减1；连续调用两次并输出9、8。', 'def make_down():\n    value = 10\n    def step():\n        nonlocal value\n        value -= 1\n        return value\n    return step\ndown = make_down()\nprint(down())\nprint(down())', '9\n8\n']
});
add('python-22', 'specific-exceptions', {
  title: '只处理预期异常，别把真正的错误藏起来', objective: '把数字解析与业务校验分开，准确限定try范围。', keyword: 'ValueError', reference: 'tutorial/errors.html',
  paragraphs: [
    '输入框可能出现abc，这属于可以预期的数字解析失败。程序应告诉用户发生了什么，而不是直接退出；但也不能把所有程序错误都伪装成“输入不正确”。',
    '示例只把int转换放在try里，转换失败时捕获ValueError，交回None。合法数字仍返回整数；调用处可以据此决定提示用户还是继续计算。',
    '转换成功不代表业务条件满足。int("-3")是合法转换，但学习分钟数通常不能为负；应在转换以后单独检查范围，别混淆语法合法与业务合法。',
    '不要用一个没有类型的except把整段程序包起来。字段拼错、变量没定义等编程错误也会被它吞掉，调试时只剩一条含糊的提示，原因反而更难找到。',
    'try的范围应尽量贴近可能失败的操作。清理资源用with或finally；需要把异常继续交给上层时使用raise，不能一边记录失败一边假装成功返回。',
    '至少测试合法数字、非法文字和合法但越界的数字。先解释失败属于哪一层，再决定反馈信息，这比“捕获以后统一返回0”更能保护真实数据。'
  ],
  example: 'def parse_count(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None\nprint(parse_count("12"))\nprint(parse_count("abc"))', expectedOutput: '12\nNone\n',
  tokens: [['try', '限定这里准备处理失败的操作。'], ['except ValueError', '只处理对应的数值转换失败。'], ['None', '明确表示本次未能解析成功。']],
  quiz: ['int("-3")成功后，还需要检查分钟数能否为负吗？', ['需要，转换和业务校验不同', '不需要，int保证业务正确', '只能用except判断负数'], 0, '解析只判断能否表示成整数，不知道业务规则。'], tip: '缩小try范围，并区分转换错误与范围错误。',
  practice: ['非法整数文字应返回None，保留合法整数。', 'def parse(text):\n    try:\n        return int(text)\n    except TypeError:\n        return None\nprint(parse("bad"))', 'def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None\nprint(parse("bad"))', 'None\n'],
  check: ['负数不是合格分钟数，修复只转换而不校验的错误。', 'def parse(text):\n    try:\n        value = int(text)\n    except ValueError:\n        return None\n    return value\nprint(parse("-3"))', 'def parse(text):\n    try:\n        value = int(text)\n    except ValueError:\n        return None\n    return value if value >= 0 else None\nprint(parse("-3"))', 'None\n'],
  write: ['写parse_age(text)，只接受0到120的整数，解析失败或越界返回None；输出"19"和"200"的处理结果。', 'def parse_age(text):\n    try:\n        age = int(text)\n    except ValueError:\n        return None\n    return age if 0 <= age <= 120 else None\nprint(parse_age("19"))\nprint(parse_age("200"))', '19\nNone\n']
});
add('python-24', 'file-text-boundary', {
  title: '文本文件的编码、换行与关闭', objective: '用明确编码逐行读取，保留真正的数据边界。', keyword: 'encoding', reference: 'tutorial/inputoutput.html#reading-and-writing-files',
  paragraphs: [
    '文件保存的是字节，文字需要按某种编码解释。写入与读取双方约定UTF-8，才能让中文跨环境保持一致；文件名正确并不能保证文字解释也正确。',
    '示例在临时目录写入两行中文，再按同一编码读出。with结束后文件会关闭，临时目录也会清理；没有依赖用户电脑上已经存在某个文件。',
    '遍历文本文件会逐行得到字符串，通常保留行末换行。rstrip("\\n")只去掉末尾换行；strip()会连首尾空格一起去掉，可能改掉原本有意义的缩进或姓名空白。',
    '模式w会截断已有文件，a是在末尾追加，r用于读取。保存作业前要先确认写入路径和覆盖意图；不要把测试代码随手指向唯一的一份原始材料。',
    'read()一次读完整个文件，适合小文件；逐行遍历更适合大文本。这里的上下文管理负责关闭资源，不代表读写永远不会失败，路径和权限错误仍需要恰当反馈。',
    '本课先只处理文本。图片、压缩包等二进制内容应以二进制模式读写，不通过UTF-8解码；把它们当文字读，会出现解码错误或内容损坏。'
  ],
  example: 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "notes.txt"\n    path.write_text("第一课\\n第二课\\n", encoding="utf-8")\n    with path.open(encoding="utf-8") as stream:\n        for line in stream:\n            print(line.rstrip("\\n"))', expectedOutput: '第一课\n第二课\n',
  tokens: [['encoding="utf-8"', '写和读使用相同的文字编码。'], ['with', '离开代码块时关闭文件。'], ['rstrip("\\n")', '去掉行末换行，不随意删除其他空白。']],
  quiz: ['保留一行开头的空格，只去掉末尾换行，应优先用？', ['strip()', 'rstrip("\\n")', 'replace(" ", "")'], 1, 'strip会删除首尾空白，可能改变原文。'], tip: '编码、模式、路径和换行都需要明确约定。',
  practice: ['写两行UTF-8文字，再按行数统计，不把末尾换行算成第三行。', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "a.txt"\n    path.write_text("甲\\n乙\\n", encoding="utf-8")\n    print(len(path.read_text(encoding="utf-8").split("\\n")))', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "a.txt"\n    path.write_text("甲\\n乙\\n", encoding="utf-8")\n    print(len(path.read_text(encoding="utf-8").splitlines()))', '2\n'],
  check: ['保留文字开头两个空格，只去除换行。', 'text = "  笔记\\n"\nencoding = "utf-8"\nprint(repr(text.strip()))', 'text = "  笔记\\n"\nencoding = "utf-8"\nprint(repr(text.rstrip("\\n")))', "'  笔记'\n"],
  write: ['在临时目录用UTF-8保存一行“星图”，读取并输出。', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "map.txt"\n    path.write_text("星图", encoding="utf-8")\n    print(path.read_text(encoding="utf-8"))', '星图\n']
});

add('javascript-8','pass-function',{
  title:'把函数交给数组：从函数名到箭头', objective:'把一组盒数换算成总件数，读懂 map 括号里的函数。', keyword:'map', reference:'Reference/Global_Objects/Array/map',
  paragraphs:['一盒装两件，先写 double 算出一笔订单有几件。','把 double 交给 map，它对每一笔订单调用一次这个函数。','箭头右边直接写表达式时，计算结果就是交回的新元素。'],
  example:'function double(n) { return n * 2; }\nconst boxes = [1, 2, 3];\nconst items = boxes.map(double);\nconsole.log(items.join(","));',expectedOutput:'2,4,6\n',
  tokens:[['回调','把函数交给另一段代码，让它在需要时调用。这里由 map 发起调用。'],['map','对于这份连续的数组，每项算一次，按原顺序收下每次的返回值。'],['n => n * 2','左边的 n 是这次读到的盒数，右边是要交回的件数。']],
  quiz:['想把 double 这条规则交给 map，应写什么？',['boxes.map(double(2))','boxes.map(double)','double(boxes)'],1,'double(2) 已经算出 4，数字不能当作函数调用。'],tip:'在纸上给第一项代入一个数，检查函数交回了什么。',
  practice:['把原本每盒一件的算法换成箭头回调，每盒按两件算。','function single(n) { return n; }\nconsole.log([2,4].map(single).join(","));','console.log([2,4].map(n => n * 2).join(","));','4,8\n'],
  check:['每盒三件。保留花括号，让每次计算都能交回件数。','console.log([2,5].map(n => { n * 3; }).join(","));','console.log([2,5].map(n => { return n * 3; }).join(","));','6,15\n'],
  write:['三张票原价依次为 12、25、16 元。用 map 给每张票减 2 元，先输出优惠价，再输出原价，行内用逗号分隔。','const prices = [12,25,16];\nconsole.log(prices.map(n => n - 2).join(","));\nconsole.log(prices.join(","));','10,23,14\n12,25,16\n']
});
