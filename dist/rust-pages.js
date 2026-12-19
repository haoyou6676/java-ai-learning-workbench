export const pages = {
  "rust-1": {
    topic: "两行欢迎词",
    lead: "学习次数要从 2 改成 5，改哪一处？",
    rows: [["引号内","保留“学习”和“次”，中间的大括号是留给数字的位置。"],["逗号后","把 2 换成 5，第一行问候不会变。"]],
    heading: "从 main 里面的第一行读起",
    edit: ["次\", 2","次\", 5","你好，星空\n学习5次"],
    opening: "本节学会让程序打印两行文字，并把数字放进句子。",
    requires: [],
    url: "https://doc.rust-lang.org/book/ch01-02-hello-world.html"
  },
  "rust-focus-bind": {
    topic: "给数字取名，再用它算出总价",
    lead: "一张票 8 元，两张票要多少钱？",
    rows: [["price","单价只写一次，右边的 8 交给左边的名字。"],["price * 2","星号表示乘法，先取出 8，再乘份数。"]],
    heading: "从右往左读赋值",
    edit: ["    let price = 8;","    let price = 9;","18"],
    opening: "本节学会用 let 给数字取名，再把名字放进算式。",
    requires: ["rust-1"],
    url: "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html"
  },
  "rust-focus-div": {
    topic: "算出整份、余数和平均数",
    lead: "7 米绳子分给 2 人，按整米分和允许半米有什么区别？",
    rows: [["7 / 2","每人先拿 3 米。"],["7 % 2","还剩 1 米，两人平分后各得 3.5 米。"]],
    heading: "转换要放在除法前",
    edit: ["    let n = 7;","    let n = 8;","4 0 4"],
    opening: "本节用同一对数字算三次，分清整数除法、取余和小数除法。",
    requires: ["rust-focus-bind"],
    url: "https://doc.rust-lang.org/book/ch03-02-data-types.html"
  },
  "rust-2": {
    topic: "给时长加五分钟",
    lead: "为什么明明写了加法，程序却说不能赋值？",
    rows: [["let mut","minutes 先保存 20，并允许稍后改写。"],["+= 5","先读当前值，再把加五后的结果 25 写回去。"]],
    heading: "改的是哪个变量",
    edit: ["+= 5","+= 8","28"],
    opening: "本节学习怎样修改已经保存的数字，并区分改值和重新取名。",
    requires: ["rust-focus-bind","rust-focus-div"],
    url: "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html"
  },
  "rust-focus-bool": {
    topic: "用两个条件判断能否入场",
    lead: "年龄满 12 岁，还有票，能入场吗？",
    rows: [["age >= 12","恰好 12 岁也算满足。"],["&&","再看有没有票，两项都满足才是 true。"]],
    heading: "把每个条件单独算一遍",
    edit: ["    let age = 12;","    let age = 11;","false"],
    opening: "本节学习写比较式，用布尔值表示一件事是否成立。",
    requires: ["rust-2"],
    url: "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  "rust-3": {
    topic: "恰好及格",
    lead: "60 分到底落在哪一边？",
    rows: [[">= 60","包含 60，产生“通过”。"],["> 60","只有超过 60 才通过，60 会走 else。"]],
    heading: "把选择结果交给变量",
    edit: [">= 60","> 60","继续"],
    opening: "本节用 if 按分数挑选一个结果，再把结果存起来。",
    requires: ["rust-focus-bool"],
    url: "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  "rust-focus-while": {
    topic: "让倒计时在零停下",
    lead: "还剩 3 秒，每秒减 1，最后一次会打印几？",
    rows: [["进入循环前","先看 n 是否大于 0，等于 0 就不进。"],["循环体内","从 1 减到 0 后还会打印 0，接着才重新判断。"]],
    heading: "一轮结束才回到条件",
    edit: ["    let mut n = 3;","    let mut n = 2;","1\n0"],
    opening: "本节用 while 重复执行一段代码，并找出它什么时候停。",
    requires: ["rust-3"],
    url: "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  "rust-focus-array": {
    topic: "按位置读取固定长度的数组",
    lead: "三次成绩分别是 6、8、9，第二次是哪一项？",
    rows: [["scores[0]","第一个位置的编号是 0，取出 6。"],["scores[1]","第二个位置的编号是 1，取出 8。"]],
    heading: "位置编号从零开始",
    edit: ["    println!(\"{}\", scores[1]);","    println!(\"{}\", scores[0]);","6"],
    opening: "本节学习把同一种数据排成数组，用下标取出指定的一项。",
    requires: ["rust-focus-bind"],
    url: "https://doc.rust-lang.org/book/ch03-02-data-types.html"
  },
  "rust-4": {
    topic: "从一加到三",
    lead: "为什么去掉一个等号就少加了 3？",
    rows: [["1..=3","依次取 1、2、3，总和依次为 1、3、6。"],["1..3","只取 1、2，所以停在 3。"]],
    heading: "每轮从上次的结果继续",
    edit: ["1..=3","1..3","3"],
    opening: "本节用 for 逐项取数，学会控制范围的终点和累计次数。",
    requires: ["rust-focus-while","rust-focus-array"],
    url: "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  "rust-7": {
    topic: "一次翻倍",
    lead: "main 里的 12 是怎样变成 24 的？",
    rows: [["double_minutes(12)","调用时把 12 交给函数里的 n。"],["n * 2","函数交回 24，外面的 println! 才把它显示出来。"]],
    heading: "从调用处读到函数末尾",
    edit: ["double_minutes(12)","double_minutes(9)","18"],
    opening: "本节把计算写成函数，弄清输入从哪里进、结果从哪里回。",
    requires: ["rust-focus-bind"],
    url: "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
  },
  "rust-focus-tuple": {
    topic: "把名称和数量放进同一条记录",
    lead: "一条库存记录里，哪一项是品名，哪一项是数量？",
    rows: [["(\"苹果\", 5)","圆括号内先放文字，再放整数。"],["(name, count)","按相同顺序接住两项，名字可以自己选。"]],
    heading: "按顺序拆开一对值",
    edit: ["    let pair = (\"苹果\", 5);","    let pair = (\"梨\", 5);","梨 5"],
    opening: "本节用元组把不同类型的值放在一起，再按位置拆开。",
    requires: ["rust-focus-array"],
    url: "https://doc.rust-lang.org/book/ch03-02-data-types.html"
  },
  "rust-5": {
    topic: "给标题加两个字",
    lead: "“星空日记”有四个字，为什么 len() 得到 12？",
    rows: [["push_str","在“星空”之后加“日记”，原内容保留。"],["chars().count()","这里四个汉字各算一个，按 UTF-8 存放则各占三个字节。"]],
    heading: "同一段文字的两种长度",
    edit: ["日记","图","星空图\n3"],
    opening: "本节学习给字符串追加内容，并分清字节数与文字的计数方式。",
    requires: ["rust-focus-bind","rust-7"],
    url: "https://doc.rust-lang.org/book/ch08-02-strings.html"
  },
  "rust-6": {
    topic: "清单多了一项",
    lead: "原来有两项，新值会落在哪个位置？",
    rows: [["push(30)","列表从两项变成三项，编号是 0、1、2。"],["items[2]","读出刚追加的 30，不能拿长度 3 当下标。"]],
    heading: "只数已经放进去的元素",
    edit: ["push(30)","push(40)","3\n40"],
    opening: "本节学习向 Vec 追加一项，再按下标读取新增的值。",
    requires: ["rust-focus-array","rust-4"],
    url: "https://doc.rust-lang.org/book/ch08-01-vectors.html"
  },
  "rust-focus-move": {
    topic: "把一份 String 交给新名字",
    lead: "把草稿交给 final_text 后，应该打印谁？",
    rows: [["let a = 10; let b = a;","整数会复制，两个名字都可以读。"],["let final_text = draft;","这里交出去的是 String，之后用新名字读。"]],
    heading: "跟着所有者走",
    edit: ["    let draft = String::from(\"初稿\");","    let draft = String::from(\"终稿\");","终稿"],
    opening: "本节看清一次赋值后，原来的名字还能不能继续用。",
    requires: ["rust-5"],
    url: "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
  },
  "rust-8": {
    topic: "原件和副本",
    lead: "改 second 时，first 会不会跟着变？",
    rows: [["first.clone()","先创建独立副本，原来的 Code 仍然能读。"],["second.push_str","只修改副本，第二行比第一行多出后缀。"]],
    heading: "什么时候值得复制",
    edit: [" Lab"," Book","Code\nCode Book"],
    opening: "本节用 clone 保留一份原文，并只在副本上追加文字。",
    requires: ["rust-focus-move"],
    url: "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
  },
  "rust-9": {
    topic: "读完还要再打印",
    lead: "函数拿到的到底是文字本身还是一次访问机会？",
    rows: [["letters(&title)","把对标题的引用传进去，函数只读。"],["打印 title","原来的名字仍然有效，第二行可以显示完整标题。"]],
    heading: "对照调用处和参数处",
    edit: ["星空","夜读会","3\n夜读会"],
    opening: "本节让函数借读字符串，数完字以后，调用者还能接着用原文。",
    requires: ["rust-8","rust-7"],
    url: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
  },
  "rust-10": {
    topic: "把修改带回外面",
    lead: "函数没有返回新字符串，为什么外面能看到变化？",
    rows: [["&mut title","把修改这份内容的权限暂时交给函数。"],["push_str","改的是借来的原文，所以回到 main 也看得到后缀。"]],
    heading: "三个 mut 分别在哪里",
    edit: ["笔记","课程","星空课程"],
    opening: "本节通过可变引用让函数在原字符串上追加文字。",
    requires: ["rust-9"],
    url: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
  },
  "rust-focus-end": {
    topic: "先读后改，找出借用结束的地方",
    lead: "已经借给 r 看了，还能给原文追加一个字吗？",
    rows: [["打印 r","使用这份只读引用，看到原来的“星”。"],["追加文字","之后不再使用 r，可以修改原文。"]],
    heading: "标出引用最后出现的行",
    edit: ["    s.push_str(\"空\");","    s.push_str(\"光\");","星\n星光"],
    opening: "本节通过调整两行代码的顺序，判断读取和修改会不会冲突。",
    requires: ["rust-9","rust-10"],
    url: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
  },
  "rust-focus-slice": {
    topic: "按字节边界借出一段文字",
    lead: "“A星B”只取中间的星，为什么右端写 4？",
    rows: [["A","占第 0 号字节，下一个字从 1 开始。"],["星","占编号 1、2、3 的三个字节，4 正好是 B 的开头。"]],
    heading: "把边界画在字的两侧",
    edit: ["    println!(\"{}\", &s[1..4]);","    println!(\"{}\", &s[0..4]);","A星"],
    opening: "本节用切片借出原文的一部分，找准起点和终点。",
    requires: ["rust-9"],
    url: "https://doc.rust-lang.org/book/ch04-03-slices.html"
  },
  "rust-12": {
    topic: "待办还是完成",
    lead: "为什么只有完成的任务才带分钟数？",
    rows: [["Pending","目前还没完成，这个分支直接给零。"],["Done(n)","把完成时存的数取名为 n，交给外面的 minutes。"]],
    heading: "一项状态对应一条分支",
    edit: ["State::Done(20)","State::Done(12)","12"],
    opening: "本节用枚举表示互斥的状态，再用 match 取出状态里带的数字。",
    requires: ["rust-3","rust-7"],
    url: "https://doc.rust-lang.org/book/ch06-02-match.html"
  },
  "rust-13": {
    topic: "零分与缺考",
    lead: "查到的成绩是 0，能当作没有记录吗？",
    rows: [["Some(0)","找到了记录，里面的数字恰好是零。"],["None","没有可取的值，这时才走未找到分支。"]],
    heading: "先看有没有，再取数字",
    edit: ["Some(0)","Some(7)","找到7"],
    opening: "本节用 Option 表示可能缺失的数据，保留真实的零。",
    requires: ["rust-12"],
    url: "https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html"
  },
  "rust-22": {
    topic: "从标题里取词",
    lead: "开头有两个空格，第一个词会是空字符串吗？",
    rows: [["split_whitespace","略过连续空白，得到“程序”和“设计”。"],["next()","只拿第一项。若根本没有词，就得到 None。"]],
    heading: "用现成的分词方法找边界",
    edit: ["程序 设计","学习 方法","[学习]\n[]"],
    opening: "本节按空白把文字分成词，借出第一个词，并处理一个词也没有的输入。",
    requires: ["rust-focus-slice","rust-13"],
    url: "https://doc.rust-lang.org/book/ch04-03-slices.html"
  },
  "rust-24": {
    topic: "借来的结果能用多久",
    lead: "函数可能交回左边，也可能交回右边，怎样安排打印的位置？",
    rows: [["比较长度","读书有两个标量值，read 有四个，选择右边。"],["打印位置","内层的 second 还在，两边的内容都可以读。"]],
    heading: "先找来源，再看使用位置",
    edit: ["读书","一起读好书","一起读好书"],
    opening: "本节学习标出返回引用和输入的关系，判断结果能在什么范围内使用。",
    requires: ["rust-22"],
    url: "https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html"
  },
  "rust-focus-fields": {
    topic: "给一条记录的各项取名字",
    lead: "只需要分钟数，怎样拿到它？",
    rows: [["struct Session","先约定每条记录都有哪些字段和类型。"],["item.minutes","用点号和字段名，从这一条记录里读取时长。"]],
    heading: "区分记录格式和实际数据",
    edit: ["        minutes: 12,","        minutes: 20,","20 true"],
    opening: "本节定义一个结构体，把一次学习的分钟数和完成状态放在一起。",
    requires: ["rust-focus-tuple","rust-focus-bool"],
    url: "https://doc.rust-lang.org/book/ch05-01-defining-structs.html"
  },
  "rust-11": {
    topic: "有效分钟数",
    lead: "写着 25 分钟的记录一定会被计入吗？",
    rows: [["done","先确认本次学习已经完成。"],["minutes > 0","再确认时长为正，否则方法返回零。"]],
    heading: "方法里的 self 指谁",
    edit: ["minutes: 25","minutes: 8","8"],
    opening: "本节用 impl 给记录添加方法，让它根据自己的字段算出有效时长。",
    requires: ["rust-focus-fields","rust-10"],
    url: "https://doc.rust-lang.org/book/ch05-03-method-syntax.html"
  },
  "rust-20": {
    topic: "逐条决定是否计入",
    lead: "三条记录里，为什么只有第一条算数？",
    rows: [["25 和 40","第一条已完成，第二条没完成，只加 25。"],["-5","即使已经完成，也因为时长不为正而略过。"]],
    heading: "先列两列判断，再做加法",
    edit: ["minutes: -5","minutes: 5","30"],
    opening: "本节把一组记录交给函数，只累计已完成且为正的学习时长。",
    requires: ["rust-11","rust-focus-slice","rust-4"],
    url: "https://doc.rust-lang.org/book/ch05-01-defining-structs.html"
  },
  "rust-14": {
    topic: "哪些文字能当数字",
    lead: "输入 abc 和输入 0，分别会走哪条路？",
    rows: [["Ok(n)","解析成功，里面的 n 就是能参加运算的整数。"],["Err(_)","解析失败，下划线表示这里不打算使用详细原因。"]],
    heading: "先标出成功时的类型",
    edit: ["\"abc\"","\"42\"","42"],
    opening: "本节用 Result 处理字符串转整数的两种结果。",
    requires: ["rust-13"],
    url: "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
  },
  "rust-focus-closure": {
    topic: "把一次换算写成闭包",
    lead: "每次都额外加 2 分，怎样复用这个规则？",
    rows: [["|n|","两条竖线之间写本次送来的数。"],["n + bonus","右侧还能读到外面已经定义的加分值。"]],
    heading: "把实参代入竖线后的式子",
    edit: ["    println!(\"{}\", add(5));","    println!(\"{}\", add(8));","10"],
    opening: "本节把一条计算规则保存到变量中，再像调用函数一样使用它。",
    requires: ["rust-7","rust-14"],
    url: "https://doc.rust-lang.org/book/ch13-01-closures.html"
  },
  "rust-focus-convert": {
    topic: "把解析错误换成读得懂的提示",
    lead: "输入 12a，用户该看到什么？",
    rows: [["parse::<i32>()","整段文字不能当整数，返回 Err。"],["map_err","把错误换成一句提示，仍然交回 Err。"]],
    heading: "只改失败的那条路",
    edit: ["    let r = \"12a\".parse::<i32>().map_err(|_| \"请输入整数\");","    let r = \"12\".parse::<i32>().map_err(|_| \"请输入整数\");","12"],
    opening: "本节用 map_err 改写失败的原因，同时保留成功时的数字。",
    requires: ["rust-focus-closure","rust-14"],
    url: "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
  },
  "rust-15": {
    topic: "两道不同的检查",
    lead: "负数和一串字母为什么会收到不同的提示？",
    rows: [["无法解析","问号把错误提前交出去，后面不再比较大小。"],["可以解析","拿到整数后才检查是否小于零，零可以通过。"]],
    heading: "把问号展开成两条路径",
    edit: ["minutes(\"-3\")","minutes(\"0\")","0"],
    opening: "本节用问号提前交回解析错误，再单独判断数字能否作为时长。",
    requires: ["rust-focus-convert","rust-3"],
    url: "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
  },
  "rust-focus-map": {
    topic: "把每项翻倍，收集到新列表",
    lead: "要保留原成绩，怎样另外得到双倍成绩？",
    rows: [["iter().copied()","先借读列表，再逐项取得整数副本。"],["map 和 collect","前者给出换算规则，后者逐个取出结果并装入新列表。"]],
    heading: "跟踪第一项再看第二项",
    edit: ["    let b: Vec<i32> = a.iter().copied().map(|n| n * 2).collect();","    let b: Vec<i32> = a.iter().copied().map(|n| n * 3).collect();","6 15"],
    opening: "本节用迭代器逐项换算，再把每次的结果装进新列表。",
    requires: ["rust-focus-closure","rust-6","rust-9"],
    url: "https://doc.rust-lang.org/book/ch13-02-iterators.html"
  },
  "rust-16": {
    topic: "只把正数加起来",
    lead: "为什么算完只用了两个数，原列表仍有三项？",
    rows: [["copied()","从借来的每项复制出一个整数，原列表不变。"],["filter","闭包检查 10、-2、20，只保留 10 和 20。"]],
    heading: "数一数引用有几层",
    edit: ["-2","2","32\n3"],
    opening: "本节先筛选再求和，并判断筛选时拿到的是数字还是引用。",
    requires: ["rust-focus-map"],
    url: "https://doc.rust-lang.org/book/ch13-02-iterators.html"
  },
  "rust-28": {
    topic: "给每个分数加一",
    lead: "哪一行之后不能再用原来的 scores？",
    rows: [["iter_mut()","用 *score 写回，三项成为 9、6、8，合计 23。"],["into_iter()","交出整个列表，随后得到的是格式化后的新标签。"]],
    heading: "顺着列表的三次使用读",
    edit: ["8, 5, 7","1, 5, 7","16\n#2 #6 #8"],
    opening: "本节比较三种遍历方式，决定是读原列表、改原列表，还是取走元素。",
    requires: ["rust-16","rust-10"],
    url: "https://doc.rust-lang.org/book/ch13-02-iterators.html"
  },
  "rust-17": {
    topic: "两笔时长归到哪里",
    lead: "第二次遇到 Rust，前一次的 10 会不会被清零？",
    rows: [["第一次","表里没有这个名字，先放一个零，再加 10。"],["第二次","直接拿到已有的 10，再加 15，得到 25。"]],
    heading: "从查找走到写回",
    edit: ["(\"Rust\", 15)","(\"Go\", 15)","10"],
    opening: "本节学习按名称累计多条记录，同名记录更新同一项。",
    requires: ["rust-28","rust-focus-tuple"],
    url: "https://doc.rust-lang.org/book/ch08-03-hash-maps.html"
  },
  "rust-focus-generic": {
    topic: "让同一个函数接收不同类型",
    lead: "第一次送整数，第二次送文字，需要写两次函数吗？",
    rows: [["fn keep<T>","先给暂时没定下来的类型取名 T。"],["x: T 和 -> T","这一次接到什么类型，就交回什么类型。"]],
    heading: "把每次调用分开看",
    edit: ["    println!(\"{} {}\", keep(7), keep(\"书\"));","    println!(\"{} {}\", keep(3), keep(\"书\"));","3 书"],
    opening: "本节用泛型写一个函数，让传入的值按原类型返回。",
    requires: ["rust-7","rust-8"],
    url: "https://doc.rust-lang.org/book/ch10-01-syntax.html"
  },
  "rust-18": {
    topic: "能读分数的类型",
    lead: "函数没写 Quiz，怎么知道可以调用 score？",
    rows: [["trait Score","列出要提供的方法和返回类型。"],["T: Score","限定这次传来的类型必须具备该能力。"]],
    heading: "分开读约定、实现和调用",
    edit: ["points: 20","points: 15","15"],
    opening: "本节用 trait 约定一项能力，让不同类型都能交给同一个函数打分。",
    requires: ["rust-focus-generic","rust-11"],
    url: "https://doc.rust-lang.org/book/ch10-02-traits.html"
  },
  "rust-19": {
    topic: "把三行输出排好顺序",
    lead: "还没有到 main 末尾，怎么就打印了释放？",
    rows: [["内层花括号","创建 Guard，随后打印处理中。"],["离开内层","Guard 在这里被清理，之后才打印外面的结束。"]],
    heading: "找出拥有者所在的那一层",
    edit: ["处理中","借阅中","借阅中\n释放\n结束"],
    opening: "本节观察值离开作用域时，Rust 在哪一步执行清理。",
    requires: ["rust-18","rust-focus-move"],
    url: "https://doc.rust-lang.org/book/ch15-03-drop.html"
  },
  "rust-25": {
    topic: "从模块外更新计数",
    lead: "为什么不能直接把计数器里的数字改成负数？",
    rows: [["new(-4)","与零比较，先选较大的零作为初值。"],["add(3)","通过公开方法修改，再调用 value() 读取 3。"]],
    heading: "分清公开方法和私有字段",
    edit: ["new(-4)","new(2)","2\n5"],
    opening: "本节用模块把计数器放在一起，控制外面可以读取或修改什么。",
    requires: ["rust-11","rust-10"],
    url: "https://doc.rust-lang.org/book/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html"
  },
  "rust-focus-assert": {
    topic: "用断言检查计算结果",
    lead: "计算结果不对时，后面那句“通过”还会出现吗？",
    rows: [["左边","实际计算，3 乘 2 得 6。"],["右边","手算的答案 6，一致才继续往下走。"]],
    heading: "先确定正确答案",
    edit: ["    let n = 3 * 2;\n    assert_eq!(n, 6);","    let n = 5 * 2;\n    assert_eq!(n, 10);","10"],
    opening: "本节用断言把手算的预期写进程序，让它自动检查结果。",
    requires: ["rust-7"],
    url: "https://doc.rust-lang.org/book/ch11-01-writing-tests.html"
  },
  "rust-21": {
    topic: "零和没有数据",
    lead: "两个零的平均值，与什么都没收到，结果一样吗？",
    rows: [["[0, 0]","有两项，合计为零，所以得到 Some(0)。"],["[]","没有可以做除数的项数，直接返回 None。"]],
    heading: "先检查长度，再相除",
    edit: ["[2, 6]);\n    assert_eq!(actual, Some(4)","[0, 0]);\n    assert_eq!(actual, Some(0)","Some(0)"],
    opening: "本节给求平均值的函数补上空输入分支，用两条断言验证它。",
    requires: ["rust-focus-assert","rust-13","rust-focus-map"],
    url: "https://doc.rust-lang.org/book/ch11-01-writing-tests.html"
  },
  "rust-focus-lines": {
    topic: "给每一行标上原来的行号",
    lead: "第二行是空行，最后的 B 应该排第几？",
    rows: [["lines()","按换行分开，位于中间的空行也会保留。"],["enumerate()","让每一行配上从零开始的编号。"]],
    heading: "先编号，再决定要不要显示",
    edit: ["    let s = \"A\\n\\nB\";","    let s = \"A\\nB\";","1:[A]\n2:[B]"],
    opening: "本节拆开多行文字，让每一行带着自己的编号。",
    requires: ["rust-focus-tuple","rust-focus-map"],
    url: "https://doc.rust-lang.org/book/ch12-03-improving-error-handling-and-modularity.html"
  },
  "rust-26": {
    topic: "坏数据在哪一行",
    lead: "前面已经加过 3，遇到 no 还该显示部分总数吗？",
    rows: [["3 和 5","两行都能解析，最后返回成功的 8。"],["3 和 no","第二行无法解析，问号让函数立即交回 line 2。"]],
    heading: "把行号带进错误提示",
    edit: ["3\\nno","3\\n4\\nno","8\nline 3"],
    opening: "本节逐行读整数，一旦出错就停止合计，报告出错的原行号。",
    requires: ["rust-focus-lines","rust-15"],
    url: "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
  },
  "rust-focus-thread": {
    topic: "等待后台计算完成",
    lead: "谁在做乘法，谁在等结果？",
    rows: [["spawn","让新线程执行闭包，主线程拿到一个句柄。"],["join","通过句柄等待，成功时拿到计算结果。"]],
    heading: "把开始和等待分开",
    edit: ["    let n = 4;","    let n = 5;","15"],
    opening: "本节把一道计算交给新线程，再等它把结果送回来。",
    requires: ["rust-focus-closure","rust-14"],
    url: "https://doc.rust-lang.org/book/ch16-01-threads.html"
  },
  "rust-27": {
    topic: "一发一收",
    lead: "拿到消息之后，还要不要等工作线程结束？",
    rows: [["send 和 recv","工作线程送出 21，主线程收到这个数。"],["join","单独检查线程有没有正常运行到结尾。"]],
    heading: "把消息和线程的结束分开",
    edit: ["7 * 3","7 * 2","14"],
    opening: "本节用通道让工作线程发送计算结果，主线程接收并打印。",
    requires: ["rust-focus-thread","rust-focus-tuple"],
    url: "https://doc.rust-lang.org/book/ch16-02-message-passing.html"
  },
  "rust-focus-args": {
    topic: "从命令中找到文件名和关键词",
    lead: "执行 study notes.txt test，关键词在第几项？",
    rows: [["第 0 项","通常是程序自己的名字或路径。"],["第 1、2 项","分别是文件名 notes.txt 和关键词 test。"]],
    heading: "对照命令逐项数",
    edit: ["    let args = [\"study\", \"notes.txt\", \"test\"];","    let args = [\"study\", \"notes.txt\", \"read\"];","read"],
    opening: "本节读懂命令行参数的顺序，学会先确认参数再取值。",
    requires: ["rust-focus-array","rust-13"],
    url: "https://doc.rust-lang.org/book/ch12-01-accepting-command-line-arguments.html"
  },
  "rust-focus-file": {
    topic: "区分读取失败和空文件",
    lead: "文件能打开但里面没有字，算失败吗？",
    rows: [["Ok(text)","读取成功，空字符串也可以是成功结果。"],["Err","读取没有完成，不能把它报成零行。"]],
    heading: "把文件读取和内容检查分开",
    edit: ["    let result: Result<&str, &str> = Ok(\"A\\nB\");","    let result: Result<&str, &str> = Err(\"打开失败\");","打开失败"],
    opening: "本节分别处理三种结果：读到文字、读到空文件、打开失败。",
    requires: ["rust-focus-args","rust-14","rust-focus-lines"],
    url: "https://doc.rust-lang.org/book/ch12-02-reading-a-file.html"
  },
  "rust-23": {
    topic: "查词时别丢了行号",
    lead: "输入 test 时，为什么第一条结果前面写的是 2？",
    rows: [["先编号","read 是第 1 行，未命中也占一行。"],["再筛选","test code 和 early test 保留原来的 2 和 3。"]],
    heading: "顺着一次查询读 find",
    edit: ["find(text, \"test\")","find(text, \"early\")","3 early test\nempty keyword"],
    opening: "本节把文件读取、按行查找和错误提示连起来，做一个保留原行号的搜索工具。",
    requires: ["rust-24","rust-26","rust-focus-args","rust-focus-file"],
    url: "https://doc.rust-lang.org/book/ch12-04-testing-the-librarys-functionality.html"
  },
  "rust-focus-verify": {
    topic: "用空行和重复词核对搜索报告",
    lead: "同一行出现两次 x，要报两次吗？",
    rows: [["x x","这一行含有关键词，行号只记一次。"],["中间空行","没有命中，但下一行仍然是第 3 行。"]],
    heading: "先在纸上列出期望行号",
    edit: ["        if line.contains(\"x\") {","        if line.contains(\"z\") {","[]"],
    opening: "本节给查找工具准备一组能暴露行号错误和重复计数的测试数据。",
    requires: ["rust-23","rust-focus-assert"],
    url: "https://doc.rust-lang.org/book/ch12-04-testing-the-librarys-functionality.html"
  }
};
