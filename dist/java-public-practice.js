// Public problem sources and original transfer questions, indexed by the stable lesson ID.
export default {
  "J01": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-1/2-printing.md#L206",
    title: "赫尔辛基大学 · AdaLovelace",
    connection: "资料让你输出一个名字。这里把名字换成三段短文字，观察每次输出后光标停在哪里。",
    question: "先 print(\"A\")，再 println(\"B\")，最后 println(\"C\")，有几行？",
    explanation: "两行。前一次没有换行，第一行是 AB，第二行才是 C。"
  },
  "J05": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-1/4-variables.md#L121",
    title: "赫尔辛基大学 · VariousVariables",
    connection: "原练习让你修改变量并检查输出。这里把同一行分别写成变量名和带引号的文字。",
    question: "小明把 int n=6 改成 8，为什么打印 \"n\" 的一行没有改变？",
    explanation: "引号表示固定文字；打印 n 才会读取变量中的 8。"
  },
  "J06": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutStrings.java#L68",
    title: "Java Koans · stringConcatenation",
    connection: "资料用加号连接几段文字。这里把两个数放在文字的不同侧，比较每一步的结果。",
    question: "为什么 4+2+\"班\" 和 \"班\"+4+2 显示不同？",
    explanation: "前者先算出 6，得到“6班”。后者第一步就得到文字“班4”，再接成“班42”。"
  },
  "J07": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutArithmeticOperators.java#L49",
    title: "Java Koans · timesAndDivInPlace",
    connection: "资料让一个变量连续乘、除并写回。这里在写回前多留一份值，比较两个变量。",
    question: "a=6，b=a，再执行 a*=3，b 和 a 各是多少？",
    explanation: "赋值时复制 6，乘法只写回 a，因此 b=6、a=18。"
  },
  "J08": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutArithmeticOperators.java#L40",
    title: "Java Koans · plusPlusVariablePlusPlus",
    connection: "资料分别检查前置和后置自增。这里让两次自增出现在同一个表达式里。",
    question: "i 初值 3，求 i++ + ++i，结束时 i 是多少？",
    explanation: "左侧交出 3 后 i 为 4，右侧先增到 5 再交值，所以和为 8，i 为 5。"
  },
  "J03-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutPrimitives.java#L109",
    title: "Java Koans · singleCharactersAreOfTypeChar",
    connection: "资料问单引号包住的字母是什么类型。这里再考虑一串外观像数字的编号。",
    question: "要保存编号“007”和字母等级 A，各选什么类型？",
    explanation: "编号要保留前导零，用 String；单个字母用 char。"
  },
  "J03-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutArithmeticOperators.java#L23",
    title: "Java Koans · notSoSimpleOperations",
    connection: "资料比较不同除法表达式。这里加入负号，再把计算结果存入浮点变量。",
    question: "把 -7/2 存进 double，能得到 -3.5 吗？",
    explanation: "先做整数除法得到 -3，赋值后是 -3.0。要保留半个单位，先让一个操作数为 double。"
  },
  "J03-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutCasting.java#L23",
    title: "Java Koans · forceIntTypecast",
    connection: "资料把超出范围的 long 转为 int。这里换成更小的 byte，便于逐位检查。",
    question: "(byte)257 与 (byte)-1 哪个更大？",
    explanation: "257 的低 8 位为 00000001，结果 1；-1 的低 8 位全为 1，结果 -1，所以前者大。"
  },
  "J04-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-1/4-variables.md#L702",
    title: "赫尔辛基大学 · IntegerInput",
    connection: "原练习从键盘读入一个整数。这里特意先给一个不能按整数读的词，看下一次从哪儿开始。",
    question: "固定输入为“abc 7”。程序已处理第一次 nextInt 抛出的异常，未移走任何项就再调一次，能读到 7 吗？",
    explanation: "不能。不合格式的词还在原处，先用 next 取走 abc，才能读到 7。"
  },
  "J04-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-1/3-reading-input.md#L310",
    title: "赫尔辛基大学 · MessageThreeTimes",
    connection: "原练习把输入的一行文字重复显示。这里仍读一整行，但要把里面的数字拿来加一。",
    question: "一行是“  09  ”。要输出整数 10，按什么顺序处理？",
    explanation: "先读整行，去掉首尾空白，再按十进制转整数 9，最后加 1。"
  },
  "J04-3": {
    source: "https://stackoverflow.com/questions/13102045/scanner-is-skipping-nextline-after-using-next-or-nextfoo",
    title: "Stack Overflow · 数字之后的换行",
    connection: "讨论聚焦 nextInt 后紧跟 nextLine 的现象。这里让数字和姓名出现在同一行。",
    question: "输入“19 Li”再换行，读完 19 就丢弃这一行，姓名还在吗？",
    explanation: "不在。此时当前行的剩余内容是“ Li”；若姓名与数字同行，应保留并清理这次读取的文字。"
  },
  "J05-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-1/6-conditional-statements.md#L254",
    title: "赫尔辛基大学 · Orwell",
    connection: "原练习在输入恰好等于某个整数时输出文字。这里让一个边界值分别接受两次判断。",
    question: "两个独立 if 的条件依次为 n>=0 和 n<=0，n=0 会执行几处？",
    explanation: "两处。每个 if 都单独判断，0 同时满足两个含等号的边界。"
  },
  "J05-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutConditionals.java#L164",
    title: "Java Koans · shortCircuit",
    connection: "资料统计逻辑表达式中各项执行的次数。这里让右边的判断负责保护一次除法，再交换顺序。",
    question: "当 n 为 0，写成 12/n>1 && n!=0，保护有效吗？",
    explanation: "无效。先计算左侧，整数除零已抛异常；应先检查 n!=0。"
  },
  "J05-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutConditionals.java#L100",
    title: "Java Koans · switchStatementFallThrough",
    connection: "资料考察冒号式 switch 从命中处往下执行的情形。这里把 break 放在第二个分支末尾。",
    question: "冒号式 switch 依次为 case 1、case 2、default。仅 case 2 末尾有 break，没有其他跳转。输入 1 会执行 default 中的语句吗？",
    explanation: "不会。先执行 1 和 2，到第二个分支末尾就离开 switch。"
  },
  "J06-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutLoops.java#L98",
    title: "Java Koans · doLoop",
    connection: "资料把 do 循环的判断直接写成假。这里让同一个条件分别出现在入口和末尾。",
    question: "把 n 分别设为 5，比较 while (n<3) 与 do … while (n<3);。不看循环体，能断定各自会进入几次吗？",
    explanation: "前者一次也不进；后者至少一次。后续执行次数还取决于循环体怎样改变 n。"
  },
  "J06-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutLoops.java#L49",
    title: "Java Koans · basicForLoop5",
    connection: "资料用乘法更新计数器。这里同时换了起点和上界，请特别看最后一次比较。",
    question: "从 3 起，每轮乘 2，条件 i<24，循环体执行几次？",
    explanation: "进入时分别是 3、6、12，下一次为 24，已经不满足条件，共三次。"
  },
  "J06-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutLoops.java#L67",
    title: "Java Koans · nestedLoops",
    connection: "资料在两层循环中拼接文字。这里让内层上界跟随行号变化，并单独统计行末操作。",
    question: "三行中第 r 行输出 r 次，r 从 1 开始。一共有几项、几个行末？",
    explanation: "各行为 1、2、3 项，共 6 项。行末操作在内层之外，只运行 3 次。"
  },
  "J07-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-2/4-methods.md#L1041",
    title: "赫尔辛基大学 · NumberUno",
    connection: "原练习要求方法返回一个固定整数。这里把观察位置移到调用方法的那一行。",
    question: "f() 返回 4 且不打印，main 只写 f();，屏幕会有 4 吗？",
    explanation: "不会。返回值交还调用点，此处没有保存或打印它。"
  },
  "J07-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutMethodPreference.java#L29",
    title: "Java Koans · methodPreferenceInt",
    connection: "资料用不同类型的实参选择方法。这里让 double 变量保存一个没有小数部分的值。",
    question: "有 m(int) 和 m(double) 两个版本。double d = 2; 调用 m(d) 选谁？",
    explanation: "看调用处表达式的类型。d 装的是整值 2，但声明类型是 double，能精确匹配 m(double)。"
  },
  "J07-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutVarArgs.java#L42",
    title: "Java Koans · youCanPassInZeroArgumentsIfYouLike",
    connection: "资料用零个实参调用可变参数方法。这里把收到的项数交给另一个递归方法计算。",
    question: "方法 sum(int... xs) 返回 f(xs.length)。规定 f(0)=0，正整数 n 满足 f(n)=n+f(n-1)。sum() 和 sum(7,7,7) 各返回什么？",
    explanation: "sum() 收到空数组，长度为 0，直接得到 0。第二次传了三项，算的是 f(3)，不是把三个 7 相加。从 f(0) 开始逐层返回 0、1、3、6。"
  },
  "J08-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutArrays.java#L58",
    title: "Java Koans · arraysAreIndexedAtZero",
    connection: "资料从一个已填好数据的数组里按下标取数。这里把数组缩成一格，且不手动填值。",
    question: "new int[1] 的最后一个合法位置是多少，里面的初值是多少？",
    explanation: "长度减一是 0，新整型数组该格的默认值也是 0，两者分别表示位置和值。"
  },
  "J08-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-3/3-arrays.md#L545",
    title: "赫尔辛基大学 · SumOfArray",
    connection: "原练习求一维数组的和。这里把数据放进长短不同的两行，再从总和算平均数。",
    question: "两行分别是 [2] 与 [4,6,8]，所有元素的平均数是多少？",
    explanation: "总和 20、元素总数 4，平均为 5。两行的长度不同，不能直接平均两个行均值。"
  },
  "J08-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutArrays.java#L21",
    title: "Java Koans · cloneEqualityIsNotRespected",
    connection: "资料比较一维数组和它的克隆。这里换成二维数组，分开观察外层槽位和内层格子。",
    question: "从 int[][] a={{1},{2}}; int[][] b=a.clone(); 这个初始状态出发。执行 b[0][0]=9; 后，a[0][0] 是多少？若改为 b[0]=new int[]{9}; 呢？",
    explanation: "分别从原始状态出发。改格子时 a 也读到 9，因为两个外层数组仍引用同一行。换整行时只改了 b 的第一个槽，a 仍指向原行，读到 1。"
  },
  "J09-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutStrings.java#L123",
    title: "Java Koans · stringSubstring",
    connection: "资料给出固定位置后取子串。这里先查最后一个分隔符，再决定从哪里取。",
    question: "在“a/b/c”中取最后一个斜线之后的文字；如果没有斜线，仍想返回整串，起点怎么算？",
    explanation: "取 lastIndexOf('/')+1。有斜线时从最后一个斜线后开始，得到 c；没有时 −1 加 1 恰为 0，得到整串。若斜线在末尾，起点等于长度，结果为空串。"
  },
  "J09-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutStrings.java#L147",
    title: "Java Koans · stringBuilderCanActAsAMutableString",
    connection: "资料向 StringBuilder 追加文字。这里在追加前保存一次 toString 的结果，再比较新旧文字。",
    question: "b 原来含“甲”，s=b.toString() 后再 b.append(\"乙\")，s 是什么？",
    explanation: "仍是“甲”。取出的 String 记录当时的文字，后续追加修改的是缓冲区。"
  },
  "J09-3": {
    source: "https://stackoverflow.com/questions/6828076/how-to-correctly-compute-the-length-of-a-string-in-java",
    title: "Stack Overflow · 怎样计算文字长度",
    connection: "讨论中有几种不同的字符计数方式。这里选一个字母和一个表情，另外比较存储字节数。",
    question: "“A😀”要占几个 Java char、几个码点、几个 UTF-8 字节？",
    explanation: "A 各占 1，表情占 2 个 char、1 个码点、4 个字节；合计 3、2、5。"
  },
  "J10-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-4/1-introduction-to-object-oriented-programming.md#L646",
    title: "赫尔辛基大学 · Door",
    connection: "原练习先创建一个没有字段的门对象并调用它的方法。这里给对象添上状态，再比较两次创建。",
    question: "用两次 new 分别创建 Student，每个对象都有自己的实例字段 score，初值为 0。只给第二个加 7，第一个读到什么？",
    explanation: "读到 0。方法里的 this 指向接收调用的对象，两份实例字段彼此独立。"
  },
  "J10-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-4/1-introduction-to-object-oriented-programming.md#L701",
    title: "赫尔辛基大学 · Product",
    connection: "原练习在构造器里接收商品的属性。这里让形参和字段同名，逐个辨认赋值两侧的名字。",
    question: "形参和 double 实例字段都叫 price。没有其他初始化，构造器只写 price=price;，传入 8.5 后读到的字段值是多少？",
    explanation: "两侧都是同一形参，字段保持默认值 0.0。写 this.price=price 才给字段赋值。"
  },
  "J10-3": {
    source: "https://stackoverflow.com/questions/40480/is-java-pass-by-reference-or-pass-by-value",
    title: "Stack Overflow · 传给方法的是哪一个值",
    connection: "问题讨论调用方法时传递的究竟是什么。这里把交换形参和交换两本书的内容放在一起看。",
    question: "两本书 a、b 标题分别为“春”“秋”。方法 swap(Book x, Book y) 依次执行 Book t=x; x=y; y=t;。返回后 a.title 是什么？怎样才能只交换两本书的标题？",
    explanation: "仍是“春”。三次赋值都在方法内移动箭头，a 和 b 没有重新赋值。要交换标题，先暂存 x.title，再把 y.title 写入 x.title，最后把暂存的标题写入 y.title。两条外部箭头始终不动。"
  },
  "J11-1": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/README.md#L4003",
    title: "How Encapsulation concept implemented in JAVA?",
    connection: "资料从私有字段与访问方法解释封装。这里让访问方法交出一份可以被改动的数据。",
    question: "私有 int[] 经 getter 原样交出去，外部能否绕开校验？",
    explanation: "能。外部得到同一数组的引用，可以改格子；需要隔离修改时返回数组副本。"
  },
  "J11-2": {
    source: "https://stackoverflow.com/questions/267781/java-class-accessibility",
    title: "Stack Overflow · 类的可见范围",
    connection: "原讨论比较类的访问修饰符。这里只考察顶层类，并让使用方的包名多一段。",
    question: "包 school 中未写 public 的顶层类，school.ui 可通过 import 使用吗？",
    explanation: "不能。点号相同的前缀不代表同一个包，import 只简化名字。"
  },
  "J11-3": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/README.md#L517",
    title: "What is the final variable, final class, and final blank variable?",
    connection: "资料区分 final 变量与 final 类。这里专看一个数组变量，比较两种不同的写入目标。",
    question: "final int[] a={1} 后，a[0]=9 与 a=new int[1] 哪句可行？",
    explanation: "修改格子可行，重新给 a 赋引用编译失败。被固定的是变量中保存的引用。"
  },
  "J12-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutConstructors.java#L28",
    title: "Java Koans · simpleConstructorOrder",
    connection: "资料跟踪父子类构造的顺序。这里让父类只提供带参数的构造器，先检查调用能否成立。",
    question: "父类只声明了一个接收 int 的构造器。子类只有一个空的无参构造器，既没写 this(...) 也没写 super(...)。Java 17 能编译吗？",
    explanation: "不能。隐式调用要求父类有可访问的无参构造器，需要显式把 int 传给 super。"
  },
  "J12-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutCasting.java#L71",
    title: "Java Koans · upcastAndPolymorphism",
    connection: "资料观察同一个对象经父类变量调用方法的结果。这里把子类方法的形参改为更具体的类型。",
    question: "父类有 f(Object)，子类只新增 f(String)。Parent p=new Child() 后 p.f(\"x\") 选谁？",
    explanation: "编译先按 Parent 找签名，只选到 f(Object)。子类没有重写这个签名，所以运行父类版本。"
  },
  "J12-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/intermediate/AboutEquality.java#L88",
    title: "Java Koans · ownHashCode",
    connection: "资料把 equals 和 hashCode 放在一起。这里反过来，先固定哈希值，再判断能否据此认定相等。",
    question: "两个对象 hashCode 都是 17，可以直接让 equals 返回 true 吗？",
    explanation: "不能。相等要求同哈希，反向不成立；不同字段值可能碰撞。"
  },
  "J13-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-9/1-inheritance.md#L2054",
    title: "赫尔辛基大学 · DifferentKindsOfBoxes",
    connection: "原练习在抽象盒子里安排公共流程，由不同盒子实现其中一步。这里把流程简化成检查和保存。",
    question: "父类模板先调用 check 再调用 save，两步都正常完成。子类只重写 check，在这个子类对象上运行模板，调用的是哪些实现？",
    explanation: "check 会按实际对象调用子类实现，save 继续用继承实现，先后次序仍由模板决定。"
  },
  "J13-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-9/2-interfaces.md#L265",
    title: "赫尔辛基大学 · TacoBoxes",
    connection: "原练习让不同种类的盒子实现同一接口。这里把使用者写成接收接口参数的打印方法。",
    question: "两个无关类都实现 Printable，同一方法接收 Printable，能依次传入它们吗？",
    explanation: "能。参数要求的是约定的能力，两种对象均可交给它，各自执行自己的实现。"
  },
  "J13-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/java8/AboutMultipleInheritance.java#L32",
    title: "Java Koans · multipleInheritance",
    connection: "资料观察一个类同时实现多个接口时调用哪种行为。这里让两个接口都给出相同签名的默认实现。",
    question: "互不继承的直接父接口 A、B 各有 default int f()。类实现这两个接口，自己写 public int f(){ return 7; }，还必须调用两个父接口的实现吗？",
    explanation: "不需要。显式提供自己的公共实现就解决了冲突，调用父接口属于可选的复用。"
  },
  "J14-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutEnums.java#L25",
    title: "Java Koans · basicEnumsAccess",
    connection: "资料用 values() 取得枚举常量。这里比较两份不同声明顺序下同一个状态的位置。",
    question: "把一个新状态插在首位，用 ordinal 存过的数字还能稳定表示原状态吗？",
    explanation: "不能。顺序改变，原值的序号也移动。长期保存宜用稳定的业务编码。"
  },
  "J14-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/intermediate/AboutInnerClasses.java#L31",
    title: "Java Koans · creatingInnerClassInstanceWithOtherSyntax",
    connection: "资料展示从外部实例创建内部类实例的语法。这里先创建两份外部对象，再查字段来自哪一份。",
    question: "外部对象 a、b 的 n 各为 1、2。a.new Inner() 读取外部的 n，读哪一个？",
    explanation: "读 1。非静态成员内部类创建时就绑定到 a，跟之后变量 b 的值无关。"
  },
  "J14-3": {
    source: "https://stackoverflow.com/questions/62057172/meaning-of-shallowly-immutable-in-the-documentation-of-record-in-java-14",
    title: "Stack Overflow · 记录的浅不可变性",
    connection: "原问题问记录的浅不可变性。这里沿着同一条数组引用继续看自动生成的相等比较。",
    question: "record R(int[] a) 的两个实例分别拿到内容相同的两个新数组，自动生成的 equals 一定为真吗？",
    explanation: "为假。数组的 equals 看身份；两份内容虽同，分量引用指向不同数组。"
  },
  "J15-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutExceptions.java#L121",
    title: "Java Koans · catchOrder",
    connection: "资料按父子异常类型比较 catch 的匹配顺序。这里再加一段收尾，观察哪个返回值能交出去。",
    question: "try 中执行 return Integer.parseInt(\"x\")。先写 catch (NumberFormatException e) 返回 2，再写 catch (IllegalArgumentException e) 返回 3。finally 只记录一次并正常结束。结果是什么？两个 catch 能交换吗？",
    explanation: "数字格式不对，先匹配子类 NumberFormatException，记下 2；finally 记录完才把 2 交给调用方。不能交换：父类 IllegalArgumentException 若在前，会把子类一起接住，后一个 catch 编译不通过。"
  },
  "J15-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/beginner/AboutExceptions.java#L134",
    title: "Java Koans · failArgumentValidationWithAnIllegalArgumentException",
    connection: "资料用参数异常拒绝无效输入。这里另外声明一个受检异常，让调用者只捕获声明中的类型。",
    question: "方法声明 throws IOException。若 n<0 就 throw new IllegalArgumentException()，否则正常返回 n。调用方只捕获 IOException。分别传入 4 和 −1，会进入这个 catch 吗？",
    explanation: "都不会。4 正常返回，throws 不会主动制造异常；−1 真正抛出的是参数异常，它不是 IOException，若没有别的处理就继续向外传播。调用处仍须捕获或声明方法头列出的受检异常。"
  },
  "J15-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/java7/AboutTryWithResources.java#L90",
    title: "Java Koans · supressException",
    connection: "资料同时出现正文错误和关闭错误。这里把正文改为成功，改用两个关闭时出错的资源。",
    question: "资源 A、B 依次成功打开，正文正常，两者关闭时都失败。哪个异常是主异常？",
    explanation: "逆序关闭，先关 B。B 的错误最先出现，作为主异常，随后 A 的错误附在它上面。"
  },
  "J16-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-12/1-type-parameters.md#L417",
    title: "赫尔辛基大学 · Hideout",
    connection: "原练习设计一次容纳一个对象的泛型藏身处。这里先指定盒子的类型，再试放入另一种值。",
    question: "Box<String> 的 put(T) 能接受整数 8 吗？如果盒子当前为空会不同吗？",
    explanation: "编译阶段按 String 检查形参，拒绝整数，与运行时容器是否为空无关。"
  },
  "J16-2": {
    source: "https://docs.oracle.com/javase/tutorial/java/generics/QandE/generics-questions.html",
    title: "Oracle 泛型 · 第 2 题",
    connection: "原题检查能否直接用大于号比较两个泛型值。这里增加 Number 上界，并把运算符换成方法。",
    question: "在 <T extends Number> 声明的方法里，a、b 都是 T。能直接写 a.compareTo(b) 吗？",
    explanation: "不能。Number 只保证有数值转换等方法，不保证有 compareTo。若要求 T 还可以和同类型比较，可写 <T extends Number & Comparable<T>>，再调用 a.compareTo(b)。"
  },
  "J16-3": {
    source: "https://docs.oracle.com/javase/tutorial/java/generics/QandE/generics-questions.html",
    title: "Oracle 泛型 · 第 8 题",
    connection: "原题要写出区间最大值的泛型算法。这里用一个区间外的大数和一个空区间检查边界。",
    question: "区间 [1,3) 里的值是 2、5，紧接在区间外的是 9，最大值是多少？若区间为空呢？",
    explanation: "是 5，位置 3 不参与比较。空区间没有候选，应显式拒绝或约定空结果，不能直接读取 begin。"
  },
  "J17-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/intermediate/AboutCollections.java#L45",
    title: "Java Koans · usingABasicSet",
    connection: "资料把若干字符串加入集合。这里把重复签到也当作一次记录，并要求按位置读取。",
    question: "要保存两次相同签到，并能按第几条取记录，选 Set 还是 List？",
    explanation: "选 List。每次签到对应一个独立位置；用 Set 将把相同记录合并。"
  },
  "J17-2": {
    source: "https://stackoverflow.com/questions/31449819/illegalstateexception-when-removing-an-object-with-iterator",
    title: "Stack Overflow · 删除时的迭代器状态",
    connection: "原问题是在迭代中删除时报错。这里固定一次成功的 next，只变动询问 hasNext 的次数。",
    question: "ArrayList 的迭代器先成功 next，连续几次 hasNext，再 remove 一次。没有其他修改，hasNext 会消耗删除资格吗？",
    explanation: "不消耗。hasNext 只询问；资格来自上一次成功的 next，用过一次 remove 才耗尽。"
  },
  "J17-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/intermediate/AboutComparison.java#L65",
    title: "Java Koans · makeObjectsComparableWithoutComparable",
    connection: "资料用外部比较器给对象排序。这里直接检查比较器遇到跨度很大的两个整数时返回的符号。",
    question: "比较 int 最小值和正数 1，用 a-b 的符号决定顺序可信吗？",
    explanation: "不可信，减法可能溢出而翻转符号。Integer.compare(a,b) 按原数大小比较。"
  },
  "J18-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/intermediate/AboutAutoboxing.java#L21",
    title: "Java Koans · addPrimitivesToCollectionWithAutoBoxing",
    connection: "资料把基本类型的值加入包装类型列表。这里在列表里加一项缺考记录，继续检查取值过程。",
    question: "一个 ArrayList<Integer> 先 add(8)，再 add(null)。能逐个赋给 int 并求和吗？若缺考不计入平均分，该怎样处理？",
    explanation: "8 可装箱，列表也允许加入 null。用 int 接第二项会在进入这一轮循环体前拆箱失败。先用 Integer 接收，遇到 null 跳过，非空才加到总分并增加人数。这里只计一人，平均分为 8。"
  },
  "J18-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-12/3-randomness.md#L137",
    title: "赫尔辛基大学 · Die",
    connection: "原练习根据骰子的面数生成点数。这里保持候选数不变，移动最小值和最大值。",
    question: "用 java.util.Random 等可能地取 4 到 9 之间的整数（含两端），nextInt 的参数与偏移各是多少？",
    explanation: "六个候选，用 nextInt(6)+4。最小为 0+4，最大为 5+4。"
  },
  "J18-3": {
    source: "https://stackoverflow.com/questions/6787142/bigdecimal-equals-versus-compareto",
    title: "Stack Overflow · 十进制数的两种相等",
    connection: "原问题比较 BigDecimal 的 equals 和 compareTo。这里让两个值实际走一次集合去重。",
    question: "把十进制“3.0”“3.00”放入普通 HashSet<BigDecimal>，会有几项？",
    explanation: "两项。HashSet 用 equals 判断是否重复，不能把 compareTo 的结果套过来。"
  },
  "J19-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/java8/AboutLocalTime.java#L20",
    title: "Java Koans · localTimeMinus",
    connection: "资料在一个钟面时间上减去一段时间。这里选接近午夜的起点，另做一次带日期的对照。",
    question: "00:15 减 30 分钟，LocalTime 能单独告诉你日期吗？",
    explanation: "结果是 23:45，只表示钟面读数。要保留前一天的日期需要同时记录日期。"
  },
  "J19-2": {
    source: "https://stackoverflow.com/questions/30308122/datetimeformatter-auto-corrects-invalid-syntactically-possible-calendar-date",
    title: "Stack Overflow · 日期为什么被自动校正",
    connection: "原问题追问不合法的日子为何被校正。这里指定严格模式，用两个世纪年的二月末作比较。",
    question: "按 uuuu-MM-dd 严格解析 2100-02-29 与 2000-02-29，哪个成功？",
    explanation: "世纪年要能被 400 整除才是闰年。2100 失败，2000 成功。"
  },
  "J19-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/intermediate/AboutRegularExpressions.java#L41",
    title: "Java Koans · escapingMetaCharacters",
    connection: "资料把正则中的元字符改成字面字符。这里将一个真正的点和一个普通字母放进同一份输入。",
    question: "从“a.b axb”中找字面 a.b，模式用了未转义的点，会多命中什么？",
    explanation: "还会匹配 axb，因为模式中的点可匹配 x。字面点应转义，或整体按字面引用。"
  },
  "J20-1": {
    source: "https://stackoverflow.com/questions/4383504/convert-file-with-known-encoding-to-utf-8",
    title: "Stack Overflow · 将已知编码转成 UTF-8",
    connection: "原问题要把已知编码的文件转为 UTF-8。这里指定原编码，再用同一个字母对照转码前后的字节。",
    question: "已知原文按 UTF-16LE 保存，要得到 UTF-8 文本。读写两端各选哪种编码？原样复制能完成转码吗？",
    explanation: "按 UTF-16LE 读出字符，再按 UTF-8 写出。原样复制只搬字节，不执行这两步。比如 A 在这里原有两个字节，转为 UTF-8 只需一个字节。"
  },
  "J20-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-10/1-handling-collections-as-streams.md#L1334",
    title: "赫尔辛基大学 · ReadingFilesPerLine",
    connection: "原练习要按行读出文件。这里在两条数据间放两种空行，比较两条过滤规则。",
    question: "文件依次含 x、一行两个空格、空行、y，最后 y 没有换行。忽略 isEmpty() 为真的行与忽略 isBlank() 为真的行，各会保留几条？",
    explanation: "共读到四行。只忽略长度为零的行还会保留两个空格那一行，留下三条。忽略空白行会再去掉它，只剩 x 和 y 两条。"
  },
  "J20-3": {
    source: "https://docs.oracle.com/javase/tutorial/essential/io/QandE/questions.html",
    title: "Oracle 基本 I/O · Exercises 第 2 题",
    connection: "原练习让你读取配套文件开头的偏移，再取出整数。这里另造样本，数值不代表原文件的答案。",
    question: "自制二进制文件按 Java 数据流格式写入。开头的 long 存偏移量 17，从下标 17 起存了 int 值 −45。读完 long 已在位置 8，要朝文件末尾再走几字节？",
    explanation: "相对当前位置还差 9 字节；也可以直接 seek(17)，读出 -45。偏移是相对文件起点。"
  },
  "J21-1": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/java8/AboutLambdas.java#L76",
    title: "Java Koans · methodReference",
    connection: "资料把字符串的方法交给函数式接口。这里换成求长度，并分开看建立引用和传入文字的时刻。",
    question: "String::length 赋给从 String 到 Integer 的函数，何时才读取某个字符串的长度？",
    explanation: "创建方法引用时尚无具体字符串；调用 apply(\"abc\") 时才在该接收者上执行并得到 3。"
  },
  "J21-2": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/java8/AboutStreams.java#L26",
    title: "Java Koans · filteredCount",
    connection: "资料筛选元素后统计个数。这里先把数据分组，再看两条管道最终各在数什么。",
    question: "对 [[],[1,2],[3]]，先筛选非空的组再 count，与先展开各组、保留大于 1 的整数再 count，两个计数相同能说明数的是同一批东西吗？",
    explanation: "第一条数非空组，第二条数元素 2 和 3，结果都为 2，却不是同一个单位。往最后一组再加 4，组数不变，满足条件的元素数变为 3。"
  },
  "J21-3": {
    source: "https://github.com/matyb/java-koans/blob/b1b58914e2195b82f2c81c365366f0d9ad6b9a06/koans/src/java8/AboutOptional.java#L15",
    title: "Java Koans · isPresent",
    connection: "资料检查 Optional 中是否有值。这里从一次筛选得到 Optional，再记录备用函数是否调用。",
    question: "列表非空但没有及格者，过滤后 findFirst，再 orElseGet，备用计算会执行吗？",
    explanation: "会。判断依据是过滤后的 Optional 为空，跟原列表是否为空无关。"
  },
  "J22-1": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/multithreading-questions.md#L635",
    title: "What is difference between start() and run() method of thread class?",
    connection: "资料区分启动线程和直接调用 run。这里明确用 start，再加入等待结束这一步。",
    question: "主线程先 t.start()，再让 t.join() 正常返回，然后在同一输出流打印“结束”。这行可能抢在工作线程 t 自己打印的最后一行之前吗？",
    explanation: "若 t 的最后一行由它自己在结束前打印，则不能。join 成功返回意味着该线程已经终止。"
  },
  "J22-2": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/multithreading-questions.md#L1080",
    title: "What is race-condition?",
    connection: "资料说明多个线程竞争同一资源的现象。这里具体到同一字段的一次读、一次计算和一次写回。",
    question: "共享字段 volatile int n 的初值是 5。只有两个工作线程各做一次 n++，主线程等两个线程都结束后再读 n，可能读到什么？",
    explanation: "可能 6 或 7。都先读 5 会覆盖一次更新；串行读写则两次加一都生效。"
  },
  "J22-3": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/multithreading-questions.md#L308",
    title: "What is Deadlock?",
    connection: "资料说明多个线程如何互相等待。这里固定锁的获取顺序，比较相反方向的两次操作。",
    question: "A、B 有不同且固定的编号，所有线程先锁小编号再锁大编号。同时 A 转 B 与 B 转 A，还能只因这两把锁彼此等待吗？",
    explanation: "不能形成这个环。两条路径都会先争同一把小编号锁，拿不到它的一方尚未持有大编号锁。"
  },
  "J23-1": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/multithreading-questions.md#L394",
    title: "What is Thread Pool?",
    connection: "资料介绍线程池如何复用工作线程。这里固定一个线程和两个任务，检查关闭时队列里还有什么。",
    question: "单线程池里任务 A 正在运行，B 已入队，调用 shutdown 后 B 会被自动取消吗？",
    explanation: "不会。正常关闭拒绝后续提交，已提交的 B 仍可在 A 之后运行。"
  },
  "J23-2": {
    source: "https://github.com/learning-zone/java-basics/blob/3efcad42a45f6993efc57041379081f5398b5ab6/multithreading-questions.md#L1699",
    title: "What is atomic variable in Java?",
    connection: "资料解释原子变量能保证什么。这里让一笔业务跨两个变量，在两次更新之间读一次。",
    question: "库存与销量分别是 AtomicInteger，先减库存后增销量，读者可能看到只改一半吗？",
    explanation: "可能。两次更新之间可插入读取；若必须一起被观察，读写双方要遵守同一把锁或读取同一个不可分割快照。"
  },
  "J23-3": {
    source: "https://stackoverflow.com/questions/43019126/completablefuture-thenapply-vs-thencompose",
    title: "Stack Overflow · 两步异步计算怎样组合",
    connection: "原问题比较两种异步串接方式。这里固定第二步依赖第一步，再让第一步失败。",
    question: "查到订单号再异步查发货状态，使用 thenCompose。若第一步返回的阶段已经异常完成，接下来的查询还会发出吗？在链尾用 exceptionally 返回提示会怎样？",
    explanation: "不会。thenCompose 里的函数只在拿到正常的订单号时才执行。若链尾用 exceptionally 返回提示，得到的是提示值，不是一次成功的发货查询。"
  },
  "J24-1": {
    source: "https://stackoverflow.com/questions/32078437/is-bufferedreader-readline-over-a-socket-a-blocking-operation",
    title: "Stack Overflow · 套接字为何一直等待读行",
    connection: "原问题是在套接字上读一行时迟迟不返回。这里明确发送方写了什么、是否换行、是否关闭。",
    question: "客户端只写 OK 后 flush，保持连接，没有发换行。服务端对这条连接调用 readLine，未设置读取超时，为什么还在等？",
    explanation: "flush 把字节送出，没有补行结束符。连接也未结束，读方还没有收到协议规定的消息边界。"
  },
  "J24-2": {
    source: "https://stackoverflow.com/questions/23227576/datagrampacket-getdata-vs-getlength",
    title: "Stack Overflow · 数据报的真实长度",
    connection: "原问题区分数据报的底层数组和实际长度。这里再让有效区从非零位置开始。",
    question: "缓冲容量 100，本包 offset=4、length=3，应取下标 4 到几？",
    explanation: "4、5、6。终点 4+3=7 不包含，后面的字节不属于这次消息。"
  },
  "J24-3": {
    source: "https://stackoverflow.com/questions/67523816/how-where-to-check-for-java-net-http-httpclient-http-response-status-codes",
    title: "Stack Overflow · 在哪里检查响应状态码",
    connection: "原问题问应在哪里判断响应码。这里比较只认一个成功码与接受一段状态码的写法。",
    question: "某客户端对创建请求只判断 statusCode()==200。send 正常返回 201 时会进哪个分支？若接受所有 2xx，怎样修正且不放过 300？",
    explanation: "201 与 200 不相等，会误进失败分支。保存 int s=response.statusCode(); 然后判断 s>=200 && s<300。201 通过，300 不通过；还须按创建接口的约定检查结果。"
  },
  "J25-1": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-11/3-exceptions.md#L344",
    title: "赫尔辛基大学 · ValidatingParameters",
    connection: "原练习要求在创建对象时验证参数。这里增加从文件恢复的入口，检查两条路径是否遵守同一规则。",
    question: "任务簿要求标题去除首尾空白后非空。若导入时绕过构造校验，直接把文件里的文字当作标题，会遗漏什么？",
    explanation: "全空格可被导入。手动新建和导入都应走同一个构造校验，失败时不接纳对象。"
  },
  "J25-2": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-5/4-objects-and-references.md#L3332",
    title: "赫尔辛基大学 · Archive",
    connection: "原练习按标识管理收藏品。这里让任务经历新增、删除和再次新增，再看标识怎样分配。",
    question: "删掉编号 8 后，当前列表只剩两项，新增任务直接用 size()+1 作编号可靠吗？",
    explanation: "不可靠。剩下的编号可能已含 3，而且编号还可能被复用；持久保存独立的下一编号。"
  },
  "J25-3": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-8/4-grouping-data-using-hash-maps.md#L298",
    title: "赫尔辛基大学 · StorageFacility",
    connection: "原练习把仓库中保存的物品与查询结果联系起来。这里让页面临时只显示一种状态的任务。",
    question: "页面只显示未完成项，全部任务 4 项，隐藏 2 项，再点一次筛选，总记录数该是多少？",
    explanation: "仍为 4。筛选只改变显示视图，不能在原任务簿里删掉被隐藏项。"
  },
  "J25-4": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-8/1-recap.md#L387",
    title: "赫尔辛基大学 · TodoList",
    connection: "原练习用文字命令操作待办列表。这里给第一条命令一个不合法的编号，观察下一行能否正常处理。",
    question: "一行非法编号，下一行是合法的 list。能否在报错后继续，且不丢第二个命令？",
    explanation: "能。一次只解析一行，该行失败时不修改任务，再回到循环读取下一行。"
  },
  "J25-5": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-11/4-processing-files.md#L114",
    title: "赫尔辛基大学 · SaveableDictionary",
    connection: "原练习把词典内容写到文件再读回来。这里保留一份旧任务簿，试着载入一份含重复编号的文件。",
    question: "新文件的文件头和第一条记录合法，最后一条与第一条编号相同。载入失败后，正在使用的旧任务簿应该怎样处理？",
    explanation: "保留旧簿。新记录先进入临时结构，重复编号使整份输入无效，不提交临时状态。"
  },
  "J25-6": {
    source: "https://stackoverflow.com/questions/595631/how-to-atomically-rename-a-file-in-java-even-if-the-dest-file-already-exists",
    title: "Stack Overflow · 如何原子替换已有文件",
    connection: "原问题讨论目标已存在时的原子替换。这里专看文件系统不接受原子移动时如何保护原文件。",
    question: "旧表仍在 D 盘，临时文件写到另一块盘。若系统拒绝原子移动，能否先删除旧表再补救？",
    explanation: "不能。删除产生没有正式文件的空窗，复制中断还可能留下半份表。报告失败并留住旧表；临时文件宜建在目标目录。"
  },
  "J25-7": {
    source: "https://github.com/rage/java-programming/blob/28541c8fcc6c6116c03b7cb0e065a932eb399ac0/data/part-6/3-introduction-to-testing.md#L580",
    title: "赫尔辛基大学 · Exercises",
    connection: "原练习用测试驱动方式开发功能。这里故意改动一个等号，比较哪些输入能使检查失败。",
    question: "编号规则要求大于 0，有人把校验由 <=0 改成 <0。哪一个样本能揭出这个错误？",
    explanation: "输入 0 并断言拒绝。合法的 1 和非法的 -1 在新旧版本都表现相同。"
  },
  "J25-8": {
    source: "https://stackoverflow.com/questions/9689793/cant-execute-jar-file-no-main-manifest-attribute",
    title: "Stack Overflow · 启动 JAR 时找不到入口",
    connection: "原问题是 JAR 清单没有指定入口。这里补上该项，但让清单中的名字与类的包名不一致。",
    question: "一个 JAR 里只有 academy.Main 这个入口类。清单的 Main-Class 写成 Main，能用 java -jar 正常启动它吗？",
    explanation: "不能。启动器按二进制类名定位，带包名的类应写 academy.Main，不能只写简单类名。"
  },
  "J26-1": {
    source: "https://stackoverflow.com/questions/50587122/custom-annotation-not-found-while-unit-testing",
    title: "Stack Overflow · 匿名子类查不到注解",
    connection: "讨论中通过匿名子类查询类上的注解。这里把标记移到父类方法上，检查重写方法。",
    question: "注解可在运行时读取，且注解类型有 @Inherited。父类的公开方法标了这个注解。子类重写它但没再标，反射查询子类声明的这个方法，能自动查到父方法的注解吗？",
    explanation: "不会。@Inherited 只处理沿父类查找类上的注解，不能把父方法标记复制给重写方法。"
  },
  "J26-2": {
    source: "https://stackoverflow.com/questions/3205098/unboxing-and-reflection-in-java",
    title: "Stack Overflow · 反射查找整型参数",
    connection: "原讨论把 Integer 与 int 用在反射查找中。这里先用准确的形参查到方法，再把 null 传给它。",
    question: "对只有一个 int 形参的公开实例方法，接收者正确，使用 method.invoke(obj, (Object)null)。会进入方法体后才发生错误吗？",
    explanation: "不会。invoke 在传参阶段就无法把 null 转成 int，抛 IllegalArgumentException，目标方法体尚未执行。"
  },
  "J27-1": {
    source: "https://stackoverflow.com/questions/10332132/how-to-use-null-in-switch",
    title: "Stack Overflow · switch 怎样对待 null",
    connection: "旧讨论问 switch 能否单独写 null。这里明确用 Java 21，并继续检查其余分支的先后关系。",
    question: "Java 21 对 Object 写了 case null、case CharSequence cs，随后是 case String s when s.isEmpty() 和 default。既然 null 已处理，其余部分能编译吗？",
    explanation: "不能。String 也是 CharSequence，前面的无条件分支已经包括每个 String。后加的 when 不能改变先匹配前一项的事实。把带条件的 String 分支挪到 CharSequence 前面即可，null 仍走自己的分支。"
  },
};
