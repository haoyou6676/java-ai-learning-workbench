export const pages = {
  "csharp-1": {
    topic: "第一行问候",
    lead: "代码这么多，屏幕上为什么只有一句话？",
    rows: [["入口","先找到 Main 的大括号，里面的语句从上往下执行。"],["文字","换掉双引号里的问候，输出跟着变，外面的括号和分号不会显示。"]],
    heading: "从哪一行开始读",
    edit: ["你好，星空","今晚好","今晚好"],
    requires: [],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.console.writeline",
    opening: "这节课从 Main 开始，用 Console.WriteLine 把一句问候显示在控制台上。"
  },
  "csharp-focus-assign": {
    topic: "剩余页数",
    lead: "读掉的 8 页，应该从哪个数里减？",
    rows: [["起点","left 最初记着整本书剩下的 30 页。"],["换本书","换成 40 页，读掉同样的 8 页，剩下 32 页。"]],
    heading: "读懂等号两边",
    edit: ["        int left = 30;","        int left = 40;","32"],
    requires: ["csharp-1"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/declarations"
  },
  "csharp-focus-rem": {
    topic: "商和余数",
    lead: "每人分到几颗，还剩几颗没分？",
    rows: [["17 颗","每人 3 颗，5 人一共分掉 15 颗。"],["20 颗","正好每人 4 颗，第二行的余数变成 0。"]],
    heading: "把分出去的和剩下的加回来",
    edit: ["        int total = 17;","        int total = 20;","4\n0"],
    requires: ["csharp-focus-assign"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/operators/arithmetic-operators"
  },
  "csharp-2": {
    topic: "平均每天的用时",
    lead: "同样是 5 除以 2，为什么一次得到 2.5，另一次只有 2？",
    rows: [["先转换","先把 5 看成可以带小数的数，除以 2 得 2.5。"],["先相除","括号里的整数运算先算完，后面的转换拿到的已经是 2。"]],
    heading: "小数在哪一步丢了",
    edit: ["(double)total / days","(double)(total / days)","2"],
    requires: ["csharp-focus-rem"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/builtin-types/numeric-conversions",
    opening: "这节课用平均用时来比较整数除法和浮点除法，学会把类型转换放在正确的位置。"
  },
  "csharp-focus-bool": {
    topic: "座位是否已满",
    lead: "为什么输出的是 True 而不是 6？",
    rows: [["人数","used 保存人数，是整数。"],["判断","改成 5 后，与 6 比较得到假，full 保存的是这个答案。"]],
    heading: "给一个问题起名字",
    edit: ["        int used = 6;","        int used = 5;","False"],
    requires: ["csharp-focus-assign"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/builtin-types/bool"
  },
  "csharp-3": {
    topic: "及格线",
    lead: "恰好考了 60 分，应该走哪一边？",
    rows: [["含等号","60 满足至少 60，执行通过那一行。"],["去掉等号","只接受高于 60 的分数，60 就走到 else。"]],
    heading: "先用临界值试一次",
    edit: ["score >= 60","score > 60","继续"],
    requires: ["csharp-focus-bool"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/selection-statements",
    opening: "这节课用 if 和 else 让程序按成绩选择一条提示，并检查刚好及格的情况。"
  },
  "csharp-focus-logic": {
    topic: "判断的先后",
    lead: "没有人参加，程序还会算每人几本书吗？",
    rows: [["有人","3 人分 12 本，第二个条件也成立。"],["无人","人数为零时第一个条件就不成立，右边的除法不会执行。"]],
    heading: "先判断能不能算",
    edit: ["        int people = 3;","        int people = 0;","False"],
    requires: ["csharp-3","csharp-focus-rem"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/operators/boolean-logical-operators"
  },
  "csharp-focus-choice": {
    topic: "库存提示",
    lead: "能把两种提示写在同一行里吗？",
    rows: [["有库存","数量是正数，取问号后面的第一段文字。"],["提高门槛","把条件换成库存必须大于 2，现有的 2 件就要显示补货。"]],
    heading: "从两个选项里取一个值",
    edit: ["        string label = stock > 0 ? \"有货\" : \"补货\";","        string label = stock > 2 ? \"有货\" : \"补货\";","补货"],
    requires: ["csharp-3"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/operators/conditional-operator"
  },
  "csharp-5": {
    topic: "首尾空格",
    lead: "为什么把名字放进方括号里再显示？",
    rows: [["处理后","两端的空格被去掉，括号贴着名字。"],["处理前","直接打印原变量，两边空格还在，说明原文没有被改写。"]],
    heading: "保留处理后的新文字",
    edit: ["+ clean +","+ title +","[ C# ]"],
    requires: ["csharp-focus-choice"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.string.trim",
    opening: "这节课用 Trim 去掉文字两端的空白，再比较处理前后的两个字符串。"
  },
  "csharp-focus-input": {
    topic: "输入区和输出区",
    lead: "要换一个名字，应该改程序还是改输入？",
    rows: [["输入区","输入 Ada，名字来自用户写的这一行。"],["程序里","只把 Hello 换成 Hi，读到的仍然是 Ada。"]],
    heading: "把输入接到问候后面",
    edit: ["        Console.WriteLine(\"Hello \" + name);","        Console.WriteLine(\"Hi \" + name);","Hi Ada"],
    requires: ["csharp-5"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.console.readline"
  },
  "csharp-7": {
    topic: "能不能读成整数",
    lead: "同样拿到数字 0，怎么知道对方真的输入了零？",
    rows: [["格式错","bad 不能转成整数，取反后进入提示分支。"],["格式对","换成文字 42，转换成功，跳过提示，最后显示数字 42。"]],
    heading: "把成功标志和数字分开读",
    edit: ["\"bad\"","\"42\"","42"],
    requires: ["csharp-focus-input","csharp-focus-logic"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.int32.tryparse",
    opening: "这节课用 int.TryParse 把文字转成整数，分清输入了零和输入格式不对。"
  },
  "csharp-14": {
    topic: "还没有记录",
    lead: "没打卡和打卡零分钟，显示的数应该一样吗？",
    rows: [["缺失","null 表示还没填，用备用值 20。"],["已填","把备用值换成 30，只有第一行变化；已经填的 0 保留下来。"]],
    heading: "给缺失值一个选择",
    edit: ["missing ?? 20","missing ?? 30","30\n0"],
    requires: ["csharp-7","csharp-focus-choice"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/builtin-types/nullable-value-types",
    opening: "这节课用 int? 表示可能缺失的数字，再用 ?? 为没填的情况提供默认值。"
  },
  "csharp-focus-while": {
    topic: "剩余张数",
    lead: "最后一张取完后还会报数吗？",
    rows: [["取之前","显示当前票数，再扣一张。"],["只剩一张","显示 1 后扣到 0，下次检查就退出。"]],
    heading: "跟着条件走一圈",
    edit: ["        int left = 3;","        int left = 1;","1"],
    requires: ["csharp-3","csharp-focus-assign"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/iteration-statements"
  },
  "csharp-focus-for": {
    topic: "按顺序编号",
    lead: "小括号里的三段代码分别在什么时候运行？",
    rows: [["起点","初始化只做一次，显示后再增加编号。"],["换起点","从 2 开始仍到 3 结束，所以只显示两行。"]],
    heading: "把一次循环拆成三步",
    edit: ["        for (int i = 1; i <= 3; i++)","        for (int i = 2; i <= 3; i++)","2\n3"],
    requires: ["csharp-focus-while"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/iteration-statements"
  },
  "csharp-focus-array": {
    topic: "最后一次成绩",
    lead: "成绩增加一项之后，还要手动改下标吗？",
    rows: [["原数组","第三次成绩所在的下标是 2。"],["多一次","追加到初始化清单里的 88 处在下标 3，长度减一仍指向末项。"]],
    heading: "位置比项数少一",
    edit: ["        int[] scores = { 70, 82, 96 };","        int[] scores = { 70, 82, 96, 88 };","88"],
    requires: ["csharp-focus-for"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/builtin-types/arrays"
  },
  "csharp-4": {
    topic: "三次用时合计",
    lead: "第三轮开始时，前两次的结果还在吗？",
    rows: [["逐项读","total 从 0 变成 10，再变成 30，最后加 5。"],["换一项","末项改成 7，前两轮仍得到 30，最后是 37。"]],
    heading: "让总数留到下一轮",
    edit: ["10, 20, 5","10, 20, 7","37"],
    requires: ["csharp-focus-array"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/iteration-statements",
    opening: "这节课用 foreach 依次读取数组里的时长，把它们加成一个总数。"
  },
  "csharp-focus-flow": {
    topic: "跳过和停止",
    lead: "同样遇到特殊数字，为什么一次还往下看，一次直接停了？",
    rows: [["负数","跳过 -1，下一次仍会拿到 3。"],["移除零","用 4 替换零后不再触发停止，最后的 8 也会显示。"]],
    heading: "画出下一步去向",
    edit: ["        int[] data = { 2, -1, 3, 0, 8 };","        int[] data = { 2, -1, 3, 4, 8 };","2\n3\n4\n8"],
    requires: ["csharp-4"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/jump-statements"
  },
  "csharp-6": {
    topic: "方法的输入和返回",
    lead: "12 传进去后，24 是谁打印的？",
    rows: [["计算","进入 DoubleMinutes，参数 n 取值 12，方法交回 24。"],["调用","改传 7，调用处拿到 14，由外面的 WriteLine 显示。"]],
    heading: "从调用处走进去，再回来",
    edit: ["DoubleMinutes(12)","DoubleMinutes(7)","14"],
    requires: ["csharp-4"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/programming-guide/classes-and-structs/methods",
    opening: "这节课把翻倍计算写成一个方法，学会传入数字、接住返回值并打印。"
  },
  "csharp-focus-value": {
    topic: "两个整数的位置",
    lead: "花了 3 个币，为什么钱包还是原数？",
    rows: [["副本","方法更新的是 coins，钱包里的 10 没有被写回。"],["换起点","钱包改为 13，第一行还是原数 13，第二行才是 10。"]],
    heading: "画出两个独立的数",
    edit: ["        int wallet = 10;","        int wallet = 13;","13\n10"],
    requires: ["csharp-6"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/keywords/method-parameters"
  },
  "csharp-focus-out": {
    topic: "一次带回两个数",
    lead: "调用结束后，哪一个变量装着散件数？",
    rows: [["整箱","每箱装 4 件，11 件能装满 2 箱。"],["散件","把总数换成 12，恰好满 3 箱，rest 得到 0。"]],
    heading: "沿两个出口找结果",
    edit: ["        int boxes = Pack(11, out rest);","        int boxes = Pack(12, out rest);","3\n0"],
    requires: ["csharp-focus-value","csharp-7"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/keywords/out-parameter-modifier"
  },
  "csharp-focus-overload": {
    topic: "一个名字，两种算法",
    lead: "为什么两次都写 Cost，第二次却多收了钱？",
    rows: [["一项","只提供数量时，调用单参数版本。"],["两项","配送费即使是 0，也仍然调用双参数版本，只是这次结果相同。"]],
    heading: "按参数找到对应版本",
    edit: ["        Console.WriteLine(Cost(2, 3));","        Console.WriteLine(Cost(2, 0));","10\n10"],
    requires: ["csharp-6"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/methods"
  },
  "csharp-focus-object": {
    topic: "两只杯子",
    lead: "同一份类定义能记住两份水量吗？",
    rows: [["分开加水","每次创建都得到自己的杯子。"],["只给第一只加","两次都调用 a 的方法，a 共有 250，b 仍为 0。"]],
    heading: "类和实例有什么区别",
    edit: ["        b.Fill(50);","        a.Fill(50);","250\n0"],
    requires: ["csharp-6"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/fundamentals/types/classes"
  },
  "csharp-8": {
    topic: "原件和草稿",
    lead: "改了草稿，原件怎么也变了？",
    rows: [["复制引用","赋值后两个变量都指向同一条记录。"],["另建对象","让草稿指向另一个对象，改它的时长就不影响原来的 10。"]],
    heading: "数一数创建过几个对象",
    edit: ["draft = original","draft = new Lesson()","10"],
    requires: ["csharp-focus-object"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/keywords/reference-types",
    opening: "这节课比较复制引用和新建对象，学会让草稿的改动不影响原件。"
  },
  "csharp-focus-ctor": {
    topic: "初始化一只杯子",
    lead: "拿到对象时，它怎么已经有水了？",
    rows: [["带入参数","创建时的 200 传给构造函数，再存进字段。"],["空杯","改传 0 仍然会运行构造函数，只是保存的起始量不同。"]],
    heading: "对象刚创建时做什么",
    edit: ["        Cup cup = new Cup(200);","        Cup cup = new Cup(0);","0"],
    requires: ["csharp-8"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/programming-guide/classes-and-structs/constructors"
  },
  "csharp-16": {
    topic: "时长校验",
    lead: "传进负数时，外面的 WriteLine 为什么没有打印数字？",
    rows: [["负数","Validate 在交回数字前抛出异常，执行转到 catch。"],["零值","换成 0，判断不再成立，方法正常返回 0。"]],
    heading: "顺着错误走到处理处",
    edit: ["Validate(-1)","Validate(0)","0"],
    requires: ["csharp-6","csharp-3"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/fundamentals/exceptions/",
    opening: "这节课用 throw 拒绝负时长，再用 try 和 catch 接住异常并显示原因。"
  },
  "csharp-9": {
    topic: "计时器的修改权限",
    lead: "为什么外面能看分钟数，却要通过 Add 增加它？",
    rows: [["创建","构造函数先检查输入，再把初值设为 10。"],["更新","传入 8 后先做检查，计时器内部把 10 加到 18。"]],
    heading: "谁能改动属性",
    edit: ["timer.Add(5)","timer.Add(8)","18"],
    requires: ["csharp-focus-ctor","csharp-16"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/programming-guide/classes-and-structs/properties",
    opening: "这节课用属性控制分钟数的读写，让增加时长的操作都经过检查。"
  },
  "csharp-10": {
    topic: "在末尾添加一次记录",
    lead: "加一项以后，循环还会漏掉最后一次吗？",
    rows: [["追加","列表从两项增加到三项，遍历会读到后来加的 5。"],["换一个值","改为追加 12，项数仍是 3，合计变成 42。"]],
    heading: "比较列表的项数和总和",
    edit: ["values.Add(5)","values.Add(12)","42"],
    requires: ["csharp-4","csharp-8"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.collections.generic.list-1",
    opening: "这节课用 List 保存数量会变的记录，再比较复制列表和共用列表的区别。"
  },
  "csharp-11": {
    topic: "按名字找记录",
    lead: "查到零分和根本没有记录，程序怎么分辨？",
    rows: [["查 A","能找到 A，返回真，即使它的值是 0。"],["改名","把表里的 A 换成 B 后，第一个查找失败，第二个成功。"]],
    heading: "先确认有没有这个键",
    edit: ["\"A\", 0","\"B\", 0","缺失\n存在"],
    requires: ["csharp-10","csharp-focus-out"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.collections.generic.dictionary-2.trygetvalue",
    opening: "这节课用字典按名字查值，通过 TryGetValue 判断有没有这条记录。"
  },
  "csharp-focus-count": {
    topic: "给每个名字单独计数",
    lead: "B 出现一次，会改变 A 的次数吗？",
    rows: [["两个键","两个名字各自累加，只有两次更新落在 A 上。"],["同一个键","把中间的 B 也换成 A，三次都更新同一处。"]],
    heading: "取出旧值再写回",
    edit: ["        foreach (string name in new[] { \"A\", \"B\", \"A\" })","        foreach (string name in new[] { \"A\", \"A\", \"A\" })","3"],
    requires: ["csharp-11"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.collections.generic.dictionary-2.item"
  },
  "csharp-12": {
    topic: "方法里的类型空位",
    lead: "同一个方法为什么既能接数字，又能接文字？",
    rows: [["第一次","传入 5，这次 T 就是 int。"],["第二次","把星图改成月亮，T 依旧是 string，第一次的整数不受影响。"]],
    heading: "把 T 换成具体类型",
    edit: ["\"星图\"","\"月亮\"","5\n月亮"],
    requires: ["csharp-10","csharp-6"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/programming-guide/generics/generic-methods",
    opening: "这节课用泛型方法处理不同类型的输入，同时让编译器检查返回值的类型。"
  },
  "csharp-24": {
    topic: "同一调用，不同实现",
    lead: "明明都写 item.Title()，怎么显示两种标题？",
    rows: [["允许替换","父类把 Title 声明为 virtual，两个子类分别重写。"],["只隐藏","把 Review 的 override 换成 new，通过父类变量调用时会显示父类的 notice。"]],
    heading: "先看变量，再看实际对象",
    edit: ["override string Title() { return \"review\"","new string Title() { return \"review\"","notice\npractice"],
    requires: ["csharp-9"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/fundamentals/object-oriented/inheritance",
    opening: "这节课用继承和重写，让同一个父类方法在不同对象上给出不同结果。"
  },
  "csharp-15": {
    topic: "一种计分约定",
    lead: "调用者怎么知道这道题能算分？",
    rows: [["约定","IScored 声明 Score 必须交回一个整数。"],["实现","把 Quiz 里的分数换成 15，调用方式不变，结果随之变成 15。"]],
    heading: "只依赖需要的行为",
    edit: ["return 20;","return 15;","15"],
    requires: ["csharp-24"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/fundamentals/types/interfaces",
    opening: "这节课用接口约定计分方法，把不同题型放在一起算总分。"
  },
  "csharp-focus-lambda": {
    topic: "可重复使用的公式",
    lead: "一条公式如何算出两笔订单的价格？",
    rows: [["单价","把每件 2 元这件事写在箭头右边。"],["数量","只换调用处的数字，7 件就是 14 元。"]],
    heading: "把变化的部分留作参数",
    edit: ["        Console.WriteLine(price(4));","        Console.WriteLine(price(7));","14"],
    requires: ["csharp-12","csharp-6"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/operators/lambda-expressions"
  },
  "csharp-focus-action": {
    topic: "稍后再执行",
    lead: "只写一个方法名，会立刻显示数字吗？",
    rows: [["记录","把 Show 交给 send，尚未显示任何内容。"],["触发","第一次调用改传 2，第二次仍传 9，只有第一行改变。"]],
    heading: "保存方法，再调用",
    edit: ["        send(5);","        send(2);","2\n9"],
    requires: ["csharp-focus-lambda"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.action-1"
  },
  "csharp-23": {
    topic: "停止接收通知",
    lead: "进度报告了三次，为什么只看见两行？",
    rows: [["订阅时","前两次报告交给 Show，分别显示 10 和 20。"],["继续订阅","若删去取消订阅的那一句，第三次报告的 30 也能看到。"]],
    heading: "沿着订阅时间看通知",
    edit: ["progress.Changed -= Show;","// 保留订阅","10\n20\n30"],
    requires: ["csharp-focus-action","csharp-9"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/programming-guide/events/",
    opening: "这节课用 event 发布进度变化，让显示进度的方法可以订阅和退出。"
  },
  "csharp-21": {
    topic: "逐个取值",
    lead: "程序明明写了两个数字，为什么只取到第一个？",
    rows: [["暂停","先打印 produce 2，然后把 2 交给循环，显示 read 2。"],["继续取","去掉 break，循环再要一项，才会执行生成 4 的语句。"]],
    heading: "一次只看一次请求",
    edit: ["break;","// 继续读取","produce 2\nread 2\nproduce 4\nread 4"],
    requires: ["csharp-focus-flow","csharp-12","csharp-15"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/yield",
    opening: "这节课用 yield return 写一个按需提供数字的迭代器，看清它何时暂停和继续。"
  },
  "csharp-13": {
    topic: "筛出符合条件的成绩",
    lead: "先筛选再翻倍，和先翻倍再筛选一样吗？",
    rows: [["先筛选","原来 40 分的记录被过滤掉，后面就不会对它翻倍。"],["先翻倍","40 变成 80，另外两项也先翻倍再过线，结果就有三项。"]],
    heading: "区分留下谁和变成什么",
    edit: ["scores.Where","scores.Select(x => x * 2).Where","80\n120\n180"],
    requires: ["csharp-21","csharp-focus-lambda"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/linq/standard-query-operators/filtering-data",
    opening: "这节课用 Where 挑出达标成绩，再用 Select 把每一项变成新的数值。"
  },
  "csharp-focus-snapshot": {
    topic: "两份名单",
    lead: "晚加入的数字能出现在昨天保存的名单里吗？",
    rows: [["先存","存下的是 8 和 12，之后加入的 15 只出现在第二行。"],["再试","追加 4 后两行相同，因为重新查询时 4 也没有通过筛选。"]],
    heading: "确定真正读取的时刻",
    edit: ["        a.Add(15);","        a.Add(4);","8,12\n8,12"],
    requires: ["csharp-13","csharp-10"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.linq.enumerable.tolist"
  },
  "csharp-19": {
    topic: "有效学习时间",
    lead: "三条记录里，究竟哪一条算进了总数？",
    rows: [["先判断","25 已完成，40 未完成，负数不是有效时长。"],["再求和","把 40 那条也标成完成，它就会被算进去，合计 65。"]],
    heading: "为每一项说明去留",
    edit: ["Done = false","Done = true","65"],
    requires: ["csharp-13","csharp-8","csharp-focus-logic"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.linq.enumerable.sum",
    opening: "这节课把完成状态和时长放在一起判断，只累计已经完成的正时长记录。"
  },
  "csharp-focus-sort": {
    topic: "按值排序",
    lead: "让最小的数字排第一，原数组也会跟着换位置吗？",
    rows: [["首项","原数组第一项是 9，排出来的第一项是 3。"],["换起点","把原来第一项改成 2，这一次两边的首项碰巧一样。"]],
    heading: "比较结果与原始位置",
    edit: ["        int[] a = { 9, 3, 6 };","        int[] a = { 2, 3, 6 };","2,3,6\n2"],
    requires: ["csharp-focus-snapshot"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.linq.enumerable.orderby"
  },
  "csharp-25": {
    topic: "各科用时",
    lead: "隔着一条记录的两次数学学习，如何合到一起？",
    rows: [["按名称分组","两条 math 放到同一组，4 加 2 得 6。"],["换组","最后的 2 分钟改归 code，code 合计 10，math 剩 4。"]],
    heading: "先分组，再在组里求和",
    edit: ["Topic=\"math\", Minutes=2","Topic=\"code\", Minutes=2","code 10\nmath 4"],
    requires: ["csharp-19","csharp-focus-sort"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.linq.enumerable.groupby",
    opening: "这节课按科目把学习记录分组，分别求出总时长，再按科目名称输出。"
  },
  "csharp-17": {
    topic: "任务和任务结果",
    lead: "ReadAsync 交回来的是数字，还是一项任务？",
    rows: [["等待前","方法先交回一个带整数结果的任务。"],["等待后","换成返回 35 的任务，await 得到的整数就是 35。"]],
    heading: "分开读任务和结果",
    edit: ["FromResult(20)","FromResult(35)","35"],
    requires: ["csharp-12","csharp-16"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/asynchronous-programming/",
    opening: "这节课用 Task 表示一项工作，再用 await 取出它完成后交回的整数。"
  },
  "csharp-20": {
    topic: "合并两项工作",
    lead: "如果第二项先完成，会占据数组的第一个位置吗？",
    rows: [["原顺序","先传 3 再传 5，合计是 8。"],["对调","对调传入位置，第一行变为 5,3，第二行的总和不变。"]],
    heading: "按传入位置找结果",
    edit: ["Measure(3), Measure(5)","Measure(5), Measure(3)","5,3\n8"],
    requires: ["csharp-17","csharp-focus-array"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.threading.tasks.task.whenall",
    opening: "这节课用 Task.WhenAll 等待两项独立的工作，按传入的顺序读取结果。"
  },
  "csharp-focus-finally": {
    topic: "离开方法之前",
    lead: "提前返回会不会跳过最后的关闭提示？",
    rows: [["提前返回","跳过 work，仍然显示 close。"],["正常完成","stop 改成假，work 出现在两条提示之间。"]],
    heading: "检查两条退出路径",
    edit: ["        bool stop = true;","        bool stop = false;","start\nwork\nclose"],
    requires: ["csharp-16"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/exception-handling-statements"
  },
  "csharp-18": {
    topic: "用完就释放",
    lead: "关闭提示为什么出现在处理和结束之间？",
    rows: [["块内","处理时对象还在使用。"],["提前结束","在块内返回也要先释放资源，最后的结束提示却不再执行。"]],
    heading: "在大括号结束处看释放",
    edit: ["WriteLine(\"处理\");","WriteLine(\"处理\"); return;","处理\n关闭"],
    requires: ["csharp-focus-finally","csharp-15"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/csharp/language-reference/statements/using",
    opening: "这节课用 using 管理实现了 IDisposable 的对象，看清 Dispose 在什么时候被调用。"
  },
  "csharp-focus-split": {
    topic: "一行两列",
    lead: "只有科目没有逗号时，能去读第二项吗？",
    rows: [["完整行","逗号把科目和时长分成两项。"],["不完整","只写 math 会得到一项，程序显示 bad，不去读第二项。"]],
    heading: "检查形状，再取字段",
    edit: ["        string line = \"math,12\";","        string line = \"math\";","bad"],
    requires: ["csharp-5","csharp-7","csharp-focus-array"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.string.split"
  },
  "csharp-focus-file": {
    topic: "一个临时文件",
    lead: "文字写到文件里后，能逐行读回来吗？",
    rows: [["写入","数组的两项各占一行，读取时计数两次。"],["再写一项","把 C 加进写入清单，遍历会多读一行，计数变成 3。"]],
    heading: "跟着路径读写",
    edit: ["            File.WriteAllLines(path, new[] { \"A\", \"B\" });","            File.WriteAllLines(path, new[] { \"A\", \"B\", \"C\" });","3"],
    requires: ["csharp-18","csharp-21"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.io.file.writealllines"
  },
  "csharp-22": {
    topic: "学习时长报告",
    lead: "两行都是整数，为什么 8 被接受，-1 却被拒绝？",
    rows: [["格式","bad 不是整数；-1 可以读成整数，只是时长不合理。"],["范围","把 -1 改成 0 后合计仍然是 20，但少拒绝了一行。"]],
    heading: "把文件问题和数据问题分开",
    edit: ["\"-1\"","\"0\"","20 1"],
    requires: ["csharp-focus-file","csharp-7","csharp-focus-flow"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/api/system.io.file.readlines",
    opening: "这节课做一个逐行统计器，读入分钟数，报告有效总时长和被拒绝的行数。"
  },
  "csharp-focus-verify": {
    topic: "用反例检验规则",
    lead: "总时长正确，就能断定程序接收了零分钟吗？",
    rows: [["原规则","只拒绝 bad 和 -1，实际拒绝数等于预期的 2。"],["误拒零","多拒绝一行变成 3，保留预期不变，程序才能显示 FAIL。"]],
    heading: "让错误真正暴露出来",
    edit: ["            if (!int.TryParse(row, out n) || n < 0)","            if (!int.TryParse(row, out n) || n <= 0)","3\nFAIL"],
    requires: ["csharp-22"],
    url: "https://learn.microsoft.com/zh-cn/dotnet/core/testing/unit-testing-best-practices"
  }
};
