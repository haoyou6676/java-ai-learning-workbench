export const pages = {
  "cpp-1": {
    topic: "第一行问候",
    lead: "屏幕上的字来自哪一部分？",
    rows: [["原句","双引号圈住问候语，末尾换行。"],["换个称呼","只换星空二字，其他文字和行数都不变。"]],
    heading: "程序从哪里开始",
    edit: ["星空","明月","你好，明月"],
    requires: [],
    url: "https://www.learncpp.com/cpp-tutorial/statements-and-the-structure-of-a-program/",
    opening: "这节课写一个能运行的 C++ 程序，用 cout 显示文字并换行。"
  },
  "cpp-2": {
    topic: "一周的页数",
    lead: "每天读 6 页，读 7 天怎么写成算式？",
    rows: [["每天 6 页","pages 乘 days 得到 42。"],["每天 4 页","天数仍为 7，乘积变成 28。"]],
    heading: "把数值交给名字",
    edit: ["pages = 6","pages = 4","28"],
    requires: ["cpp-1"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-objects-and-variables/",
    opening: "这节课用 int 保存整数，再用变量算出一周的阅读量。"
  },
  "cpp-focus-assign": {
    topic: "余额变化",
    lead: "付款后，原来的 100 去哪了？",
    rows: [["扣 15","计算时用 100，写回的是 85。"],["扣 30","仍从 100 开始，余额变成 70。"]],
    heading: "先读旧值再写回",
    edit: ["    const int fee{15};","    const int fee{30};","70"],
    requires: ["cpp-2"],
    url: "https://www.learncpp.com/cpp-tutorial/variable-assignment-and-initialization/"
  },
  "cpp-focus-rem": {
    topic: "拆分时间",
    lead: "135 分钟可以分成几小时几分钟？",
    rows: [["135 分钟","先取两整小时，再算剩余 15 分钟。"],["120 分钟","小时数没变，余数刚好变成零。"]],
    heading: "用乘法核对商和余数",
    edit: ["    int minutes = 135;","    int minutes = 120;","2 0"],
    requires: ["cpp-2"],
    url: "https://www.learncpp.com/cpp-tutorial/arithmetic-operators/"
  },
  "cpp-3": {
    topic: "计算平均值",
    lead: "5 分成 2 份，为什么有时只得到 2？",
    rows: [["先转小数","把 5 转成 double，除完得到 2.5。"],["先做整数除法","商已经是 2，再用 double 保存也补不回那半份。"]],
    heading: "转换要赶在除法前面",
    edit: ["static_cast<double>(total) / days","static_cast<double>(total / days)","2"],
    requires: ["cpp-focus-rem"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-type-conversion-and-static_cast/",
    opening: "这节课用 static_cast 计算带小数的平均值，弄清转换应该写在哪里。"
  },
  "cpp-focus-bool": {
    topic: "还有空位吗",
    lead: "数字 0 出现在结果区，是在数座位吗？",
    rows: [["没有座位","比较不成立，显示 0。"],["三个座位","比较成立，显示 1 而非 3。"]],
    heading: "把真假和数量分开看",
    edit: ["    int seats = 0;","    int seats = 3;","1"],
    requires: ["cpp-2"],
    url: "https://www.learncpp.com/cpp-tutorial/boolean-values/"
  },
  "cpp-4": {
    topic: "分数线",
    lead: "恰好 60 分该走哪一条路？",
    rows: [["60 分","大于或等于包含相等，显示通过。"],["59 分","少了 1 分，选择另一条分支。"]],
    heading: "判断相等的情况",
    edit: ["score = 60","score = 59","继续"],
    requires: ["cpp-focus-bool"],
    url: "https://www.learncpp.com/cpp-tutorial/if-statements-and-blocks/",
    opening: "这节课用 if 和 else 选择不同的输出，学会把临界值算进正确的分支。"
  },
  "cpp-focus-logic": {
    topic: "分书条件",
    lead: "没人来领书时，需要算每人几本吗？",
    rows: [["0 人","第一个判断就没通过，不会做除法。"],["4 人","每人恰好 3 本，两个条件都成立。"]],
    heading: "什么时候跳过右边",
    edit: ["    int n = 0;","    int n = 4;","yes"],
    requires: ["cpp-4","cpp-focus-rem"],
    url: "https://www.learncpp.com/cpp-tutorial/logical-operators/"
  },
  "cpp-focus-while": {
    topic: "练习轮数",
    lead: "剩余时间在哪一刻不够再做一次？",
    rows: [["14 分钟","扣两次后只剩 4 分钟。"],["4 分钟","从一开始就不够一次。"]],
    heading: "沿着每轮余量找出口",
    edit: ["    int left = 14, count = 0;","    int left = 4, count = 0;","0"],
    requires: ["cpp-4","cpp-focus-assign"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-loops-and-while-statements/"
  },
  "cpp-5": {
    topic: "连续求和",
    lead: "把 1 加到 5，怎么知道有没有漏掉最后一项？",
    rows: [["含 5","前四项和为 10，加 5 得到 15。"],["只到 3","加完 3 后停止，总和是 6。"]],
    heading: "跟踪计数器与总数",
    edit: ["i <= 5","i <= 3","6"],
    requires: ["cpp-focus-while"],
    url: "https://www.learncpp.com/cpp-tutorial/for-statements/",
    opening: "这节课用 for 控制起点、终点和步长，让每一轮都接着上一次的总数往下加。"
  },
  "cpp-focus-flow": {
    topic: "报号规则",
    lead: "为什么编号 2 和 5 都没打印，原因却不同？",
    rows: [["遇到 2","跳过一次，下一次还能报 3。"],["提前到 4 停止","刚遇到 4 就退出，最后一个报出的是 3。"]],
    heading: "两个出口的区别",
    edit: ["        if (i == 5)","        if (i == 4)","1\n3"],
    requires: ["cpp-5","cpp-focus-rem"],
    url: "https://www.learncpp.com/cpp-tutorial/break-and-continue/"
  },
  "cpp-6": {
    topic: "标题拼接",
    lead: "两个单词之间的空格是程序自动加的吗？",
    rows: [["带空格","追加内容的第一个字符就是空格。"],["不带空格","两个部分会紧贴在一起。"]],
    heading: "空格也是内容",
    edit: ["\" course\"","\"course\"","C++course"],
    requires: ["cpp-focus-assign"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-stdstring/",
    opening: "这节课用 string 保存并拼接文字，学会读出指定位置的字符和字符串长度。"
  },
  "cpp-19": {
    topic: "从文字取数",
    lead: "两个数中有一个读不出来，还能直接求和吗？",
    rows: [["12 18","两次读取都成功，合计 30。"],["12 x","第二次没读到整数，显示格式错误。"]],
    heading: "判断两次提取的结果",
    edit: ["12 18","12 x","格式错误"],
    requires: ["cpp-4","cpp-6"],
    url: "https://www.learncpp.com/cpp-tutorial/stream-classes-for-strings/",
    opening: "这节课把一串文字当作输入，读出两个整数，只有都读成功才计算。"
  },
  "cpp-focus-line": {
    topic: "标题里的空格",
    lead: "Blue Sky 后面还有一行，读取会停在哪里？",
    rows: [["第一行","遇到换行才停，两个词都保留。"],["换标题","改为 New Moon 仍能完整读出，后一行 End 不受影响。"]],
    heading: "找准一行的结束位置",
    edit: ["    std::istringstream in(\"Blue Sky\\nEnd\");","    std::istringstream in(\"New Moon\\nEnd\");","New Moon"],
    requires: ["cpp-19"],
    url: "https://www.learncpp.com/cpp-tutorial/input-with-istream/"
  },
  "cpp-focus-input": {
    topic: "从键盘取值",
    lead: "同样输入 6 4，程序怎样决定要算什么？",
    rows: [["做乘法","数量乘单价，结果是 24。"],["换成加法","两个数仍照原顺序读入，结果改为 10。"]],
    heading: "分开输入和计算",
    edit: ["        std::cout << n * price << \"\\n\";","        std::cout << n + price << \"\\n\";","10"],
    requires: ["cpp-19","cpp-focus-rem"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-iostream-cout-cin-and-endl/"
  },
  "cpp-focus-array": {
    topic: "固定的三个读数",
    lead: "从开头走一步会到哪一格？",
    rows: [["下标 1","第一格是 8，下一格才是 5。"],["下标 0","不向后走，读到 8。"]],
    heading: "从零开始数位置",
    edit: ["    std::cout << a.at(1) << \"\\n\";","    std::cout << a.at(0) << \"\\n\";","8"],
    requires: ["cpp-2"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-stdarray/"
  },
  "cpp-focus-range": {
    topic: "逐项累计",
    lead: "循环变量拿到的是位置还是数字本身？",
    rows: [["第二项是 5","先加 3 再加 5，最后加 2。"],["第二项是 0","仍然走三轮，只是中途总数没增加。"]],
    heading: "冒号两边分别表示什么",
    edit: ["    std::array<int, 3> a{3, 5, 2};","    std::array<int, 3> a{3, 0, 2};","5"],
    requires: ["cpp-focus-array","cpp-5"],
    url: "https://www.learncpp.com/cpp-tutorial/range-based-for-loops-for-each/"
  },
  "cpp-7": {
    topic: "追加一条记录",
    lead: "清单变长后，求和循环也要改吗？",
    rows: [["追加 5","原先合计 30，加上新项得到 35。"],["追加 8","范围循环自动读到新项，总和变成 38。"]],
    heading: "让容器管理长度",
    edit: ["push_back(5)","push_back(8)","38"],
    requires: ["cpp-focus-range"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-stdvector-and-list-constructors/",
    opening: "这节课用 vector 保存长度会变的清单，追加一项后遍历求和。"
  },
  "cpp-focus-index": {
    topic: "最后一项",
    lead: "刚建好的空清单有最后一项吗？",
    rows: [["有两项","跳过空表分支，直接取出末项 9。"],["没有数据","先发现为空，输出 none。"]],
    heading: "先判空再读值",
    edit: ["    std::vector<int> v{4, 9};","    std::vector<int> v{};","none"],
    requires: ["cpp-7"],
    url: "https://www.learncpp.com/cpp-tutorial/stdvector-and-the-unsigned-length-and-subscript-problem/"
  },
  "cpp-8": {
    topic: "函数调用",
    lead: "12 送进函数后，24 从哪儿出来？",
    rows: [["传入 12","参数乘二，函数返回 24。"],["传入 7","计算规则不变，这次返回 14。"]],
    heading: "分清计算和显示",
    edit: ["doubleMinutes(12)","doubleMinutes(7)","14"],
    requires: ["cpp-2"],
    url: "https://www.learncpp.com/cpp-tutorial/function-return-values-value-returning-functions/",
    opening: "这节课写一个接收整数并返回结果的函数，再从 main 调用它。"
  },
  "cpp-focus-scope": {
    topic: "两个同名的 n",
    lead: "为什么同一行输出语句能先读到 9 再读到 4？",
    rows: [["新建变量","内外各存一个数，外层仍是 4。"],["直接赋值","修改了外层的数，两次都读到 9。"]],
    heading: "沿花括号找声明",
    edit: ["        int n = 9;","        n = 9;","9\n9"],
    requires: ["cpp-focus-assign"],
    url: "https://www.learncpp.com/cpp-tutorial/variable-shadowing-name-hiding/"
  },
  "cpp-focus-value": {
    topic: "调用前后",
    lead: "函数已经加了 3，为什么外面还是 5？",
    rows: [["传 5","外面保留 5，返回结果 8。"],["传 7","原数 7 不变，另一个变量接住 10。"]],
    heading: "跟踪实参和形参",
    edit: ["    int x = 5;","    int x = 7;","7 10"],
    requires: ["cpp-8","cpp-focus-scope"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-function-parameters-and-arguments/"
  },
  "cpp-focus-readonly": {
    topic: "读取首项",
    lead: "只读一项，有必要复制整张清单吗？",
    rows: [["两项数据","引用绑定向量，读取 7。"],["传入空表","提前返回约定的 0。"]],
    heading: "给原对象一个只读名字",
    edit: ["    std::vector<int> a{7, 4};","    std::vector<int> a{};","0"],
    requires: ["cpp-8","cpp-focus-index","cpp-focus-value"],
    url: "https://www.learncpp.com/cpp-tutorial/pass-by-const-lvalue-reference/"
  },
  "cpp-9": {
    topic: "改动原计数",
    lead: "函数没有交回一个新数字，计数怎么变了？",
    rows: [["引用参数","函数里的 n 和外面的 count 是同一个整数。"],["去掉引用","函数只增加了副本，原数仍是 2。"]],
    heading: "对比两种参数声明",
    edit: ["int& n","int n","2"],
    requires: ["cpp-focus-readonly","cpp-focus-value"],
    url: "https://www.learncpp.com/cpp-tutorial/pass-by-lvalue-reference/",
    opening: "这节课用可写引用让函数直接修改外面的变量，分清什么时候该用它。"
  },
  "cpp-23": {
    topic: "整组修正",
    lead: "给循环变量赋值，向量里的分数也会变吗？",
    rows: [["逐项引用","低于 60 的两项都被改成 60。"],["逐项复制","改的只是临时副本，第二遍仍读到原分数。"]],
    heading: "让每轮修改留下来",
    edit: ["auto& value","auto value","55\n65\n40"],
    requires: ["cpp-9","cpp-focus-range"],
    url: "https://www.learncpp.com/cpp-tutorial/range-based-for-loops-for-each/",
    opening: "这节课用 auto& 逐项修改向量，再遍历一次核对哪些元素确实变了。"
  },
  "cpp-10": {
    topic: "一条学习记录",
    lead: "标题和时长怎样放在同一条记录里？",
    rows: [["按名字读","标题是阅读，分钟数是 20。"],["只改分钟数","标题和完成状态都没变。"]],
    heading: "为每一列命名",
    edit: ["20, true","35, true","阅读:35"],
    requires: ["cpp-6","cpp-23"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-structs-members-and-member-selection/",
    opening: "这节课用 struct 把不同类型的字段组合成一条记录，再用点号读取它们。"
  },
  "cpp-focus-method": {
    topic: "计算剩余量",
    lead: "同一个方法怎么知道读哪份计划？",
    rows: [["已做 12","从目标 30 中扣掉 12。"],["全部完成","已做数量和目标相同，剩余为零。"]],
    heading: "从点号左边找对象",
    edit: ["    Plan a{30, 12};","    Plan a{30, 30};","0"],
    requires: ["cpp-10","cpp-8"],
    url: "https://www.learncpp.com/cpp-tutorial/member-functions/"
  },
  "cpp-11": {
    topic: "创建计时器",
    lead: "传进去的 20 是什么时候存起来的？",
    rows: [["创建时","初始化列表把 20 存入字段。"],["改传 45","方法仍读取同一字段，得到新的初值 45。"]],
    heading: "从参数到成员初值",
    edit: ["timer(20)","timer(45)","45"],
    requires: ["cpp-focus-method"],
    url: "https://www.learncpp.com/cpp-tutorial/constructor-member-initializer-lists/",
    opening: "这节课用构造函数设置对象的初值，再通过公开方法读取私有字段。"
  },
  "cpp-15": {
    topic: "退出代码块",
    lead: "清理信息会出现在工作前面还是后面？",
    rows: [["原顺序","内层代码块结束，清理先于之后。"],["换工作内容","仍按开始、记录、清理、之后的顺序显示。"]],
    heading: "找到对象寿命的终点",
    edit: ["工作","记录","开始\n记录\n清理\n之后"],
    requires: ["cpp-focus-scope","cpp-11"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-destructors/",
    opening: "这节课跟踪对象创建和销毁的顺序，弄清析构函数为什么能自动收尾。"
  },
  "cpp-focus-iter": {
    topic: "查找位置",
    lead: "找不到数字时，怎么避免读错位置？",
    rows: [["找 7","位置在范围内，可以读取。"],["找 8","到达末尾标记，显示 none。"]],
    heading: "位置与元素的区别",
    edit: ["    auto it = std::find(v.begin(), v.end(), 7);","    auto it = std::find(v.begin(), v.end(), 8);","none"],
    requires: ["cpp-focus-index"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-iterators/"
  },
  "cpp-12": {
    topic: "查询成绩表",
    lead: "查到 0 和没有记录是一回事吗？",
    rows: [["查询 A","有这个键，存的是 0。"],["查询 B","找不到，返回末尾标记。"]],
    heading: "按键而不是按值判断",
    edit: ["find(\"A\")","find(\"B\")","缺失"],
    requires: ["cpp-focus-iter","cpp-6"],
    url: "https://www.learncpp.com/cpp-tutorial/stl-containers-overview/",
    opening: "这节课用 map 的 find 查记录，既识别合法的零，也不往表里误加新键。"
  },
  "cpp-focus-update": {
    topic: "按名累计",
    lead: "第二笔数量会不会挤掉第一笔？",
    rows: [["同一个键","已有的 3 累加到 5，仍只有一项。"],["两个键","Li 保留 3，Bo 另占一项。"]],
    heading: "第一次写入和再次更新",
    edit: ["    m[\"Li\"] += 2;","    m[\"Bo\"] += 2;","3 2"],
    requires: ["cpp-12"],
    url: "https://www.learncpp.com/cpp-tutorial/stl-containers-overview/"
  },
  "cpp-22": {
    topic: "缺考与零分",
    lead: "没人交卷时，应该返回什么？",
    rows: [["用 -1 兜底","有成绩的 Ana 得 0，缺记录的 Bo 显示 -1。"],["换成 99","只有 Bo 那一行会变。"]],
    heading: "让空结果有自己的表示",
    edit: ["\"Bo\").value_or(-1)","\"Bo\").value_or(99)","0\n99"],
    requires: ["cpp-12","cpp-focus-readonly"],
    url: "https://www.learncpp.com/cpp-tutorial/stdoptional/",
    opening: "这节课用 optional 区分没有结果和真实的零，只在缺失时使用备用值。"
  },
  "cpp-focus-lambda": {
    topic: "判断规则",
    lead: "同一把尺子怎样量两个分数？",
    rows: [["门槛 60","55 没过，60 刚好过。"],["门槛 55","两个分数都达标。"]],
    heading: "区分捕获和调用",
    edit: ["    int limit = 60;","    int limit = 55;","1 1"],
    requires: ["cpp-8","cpp-focus-value","cpp-9"],
    url: "https://www.learncpp.com/cpp-tutorial/lambda-captures/"
  },
  "cpp-13": {
    topic: "排序前后",
    lead: "排序结束后，原向量的第一项还是 3 吗？",
    rows: [["原数据","最小的 1 排到了第一位。"],["把 1 换成 6","最小值换成 2，后面依次是 3 和 6。"]],
    heading: "比较谁应该在前",
    edit: ["3, 1, 2","3, 6, 2","2\n3\n6"],
    requires: ["cpp-focus-lambda","cpp-focus-iter"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-standard-library-algorithms/",
    opening: "这节课用 sort 重排一组数，学习写比较规则和保留原顺序的方法。"
  },
  "cpp-14": {
    topic: "达标人数",
    lead: "分数恰好等于门槛，该不该算进去？",
    rows: [["含等号","60 和 90 都被计入。"],["去掉等号","只剩 90 符合要求。"]],
    heading: "从每次判断到最终计数",
    edit: ["n >= 60","n > 60","1"],
    requires: ["cpp-focus-lambda","cpp-focus-iter"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-lambdas-anonymous-functions/",
    opening: "这节课让 count_if 对每项调用一次判断规则，数出符合条件的项。"
  },
  "cpp-27": {
    topic: "清理无效记录",
    lead: "保留的值已移到前面，为什么长度没变？",
    rows: [["只删负数","留下 12、0、5 三项。"],["零也删除","这次只剩 12 和 5。"]],
    heading: "把逻辑结尾变成实际结尾",
    edit: ["n < 0","n < 1","12 5 | 2"],
    requires: ["cpp-14"],
    url: "https://www.learncpp.com/cpp-tutorial/stl-algorithms-overview/",
    opening: "这节课先用 remove_if 把保留项移到前面，再用 erase 真正缩短向量。"
  },
  "cpp-focus-pointer": {
    topic: "沿地址找整数",
    lead: "通过 p 改了一个数，为什么输出 n 就能看见？",
    rows: [["指向 n","沿地址找到 5，再加 2。"],["不指向对象","条件不成立，原数仍为 5。"]],
    heading: "两个符号的方向",
    edit: ["    int* p = &n;","    int* p = nullptr;","5"],
    requires: ["cpp-9"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/"
  },
  "cpp-focus-growth": {
    topic: "空间与长度",
    lead: "提前留八格，再追加一项，长度是几？",
    rows: [["预留空间","原有两项加一项，长度为 3。"],["调整长度","先扩成八项，再追加，长度为 9。"]],
    heading: "追加后重新定位",
    edit: ["    v.reserve(8);","    v.resize(8);","9 7"],
    requires: ["cpp-focus-pointer","cpp-7"],
    url: "https://www.learncpp.com/cpp-tutorial/stdvector-resizing-and-capacity/"
  },
  "cpp-16": {
    topic: "唯一的拥有者",
    lead: "谁负责释放创建出来的整数？",
    rows: [["创建整数","value 负责管理，星号读到 20。"],["换初值","读到 13，退出作用域时仍自动释放。"]],
    heading: "把资源交给对象管理",
    edit: ["<int>(20)","<int>(13)","13"],
    requires: ["cpp-focus-pointer","cpp-15"],
    url: "https://www.learncpp.com/cpp-tutorial/stdunique_ptr/",
    opening: "这节课用 make_unique 创建独占资源，学习通过指针读值和交接所有权。"
  },
  "cpp-28": {
    topic: "资源交接",
    lead: "交出去后，原来的指针还能用来读这个数吗？",
    rows: [["交接后","新拥有者读到 48，旧指针为空。"],["初值改为 6","第一列变为 6，第二列仍为 1。"]],
    heading: "谁拥有，谁为空",
    edit: ["(48)","(6)","6 1"],
    requires: ["cpp-16"],
    url: "https://www.learncpp.com/cpp-tutorial/stdmove/",
    opening: "这节课用 move 把独占指针交给新拥有者，分别检查新旧两边的状态。"
  },
  "cpp-focus-share": {
    topic: "两份所有权",
    lead: "a 放手以后，为什么 b 还能读到数？",
    rows: [["初值 8","通过 b 加 2，读到 10。"],["初值 4","操作相同，读到 6。"]],
    heading: "只复制指针，不复制整数",
    edit: ["    auto a = std::make_shared<int>(8);","    auto a = std::make_shared<int>(4);","6"],
    requires: ["cpp-16","cpp-28"],
    url: "https://www.learncpp.com/cpp-tutorial/stdshared_ptr/"
  },
  "cpp-25": {
    topic: "观察对象是否存活",
    lead: "哪一次放手以后，观察者就取不到对象了？",
    rows: [["只剩备份","第一次锁定成功，读出 12。"],["保留备份","不重置备份，第二次也能取得对象。"]],
    heading: "从观察到临时持有",
    edit: ["backup.reset();","// 保留备份","12\navailable"],
    requires: ["cpp-focus-share"],
    url: "https://www.learncpp.com/cpp-tutorial/circular-dependency-issues-with-stdshared_ptr-and-stdweak_ptr/",
    opening: "这节课用 weak_ptr 观察共享对象，在访问前用 lock 尝试取得临时所有权。"
  },
  "cpp-focus-overload": {
    topic: "两种计价法",
    lead: "3 和 3.0 明明一样大，为什么费用不同？",
    rows: [["按件与称重","整数按件算 6，小数按重量算 4.5。"],["换成 2.0","第二次仍然走称重版本，结果是 3。"]],
    heading: "由参数列表选函数",
    edit: ["    std::cout << cost(3) << \" \" << cost(3.0) << \"\\n\";","    std::cout << cost(3) << \" \" << cost(2.0) << \"\\n\";","6 3"],
    requires: ["cpp-8","cpp-3"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-function-overloading/"
  },
  "cpp-17": {
    topic: "一套比较规则",
    lead: "整数和小数能共用同一份代码吗？",
    rows: [["整数比较","3 和 7 中较大的是 7。"],["改为 9 和 7","第一行变成 9，小数比较仍返回 2.5。"]],
    heading: "让编译器推断类型",
    edit: ["larger(3, 7)","larger(9, 7)","9\n2.5"],
    requires: ["cpp-focus-overload"],
    url: "https://www.learncpp.com/cpp-tutorial/function-templates/",
    opening: "这节课写一个函数模板，把比较规则保留，只让数字类型随调用改变。"
  },
  "cpp-26": {
    topic: "不同类型的盒子",
    lead: "两个盒子里的字段一定要是同一种类型吗？",
    rows: [["各自指定","整数盒里是 7，文字盒里是 notes。"],["换一段文字","另一个整数盒的内容不变。"]],
    heading: "把类型参数用在成员上",
    edit: ["\"notes\"","\"plan\"","7\nplan"],
    requires: ["cpp-17","cpp-11"],
    url: "https://www.learncpp.com/cpp-tutorial/class-templates-with-member-functions/",
    opening: "这节课写一个类模板，让同一种容器设计分别保存整数和字符串。"
  },
  "cpp-focus-inherit": {
    topic: "学生票定价",
    lead: "学生票没有重写原价，价格是从哪来的？",
    rows: [["优惠 5","沿用原价 20，实际付 15。"],["不打折","优惠为零，实际付 20。"]],
    heading: "派生类型沿用哪些成员",
    edit: ["    int discount = 5;","    int discount = 0;","20"],
    requires: ["cpp-focus-method"],
    url: "https://www.learncpp.com/cpp-tutorial/basic-inheritance-in-c/"
  },
  "cpp-20": {
    topic: "同一个调用",
    lead: "通过 Task 查看一份测验，调用的是谁的评分方法？",
    rows: [["保留引用","仍然指向测验对象，返回 20。"],["复制基类部分","只剩普通任务，评分变成 0。"]],
    heading: "由实际对象决定实现",
    edit: ["const Task& task","const Task task","0"],
    requires: ["cpp-focus-inherit","cpp-9","cpp-15"],
    url: "https://www.learncpp.com/cpp-tutorial/virtual-functions/",
    opening: "这节课用基类引用调用虚函数，比较保留引用和复制对象对结果的影响。"
  },
  "cpp-18": {
    topic: "校验时长",
    lead: "负数被发现后，程序还会照常打印它吗？",
    rows: [["传入负数","跳到捕获分支，打印错误说明。"],["传入零","零符合约定，正常返回并打印。"]],
    heading: "找到抛出点和接收点",
    edit: ["validate(-1)","validate(0)","0"],
    requires: ["cpp-8","cpp-focus-readonly"],
    url: "https://www.learncpp.com/cpp-tutorial/basic-exception-handling/",
    opening: "这节课用 throw 报告不合法的时长，用 try 和 catch 在调用处处理它。"
  },
  "cpp-focus-strict": {
    topic: "检查一整行",
    lead: "能读到 12 就说明整行都是整数吗？",
    rows: [["带单位","还能读出 min，所以拒绝。"],["只剩空格","再也读不到额外的词，接收 12。"]],
    heading: "第二次试读的用处",
    edit: ["    std::istringstream row(\"12min\");","    std::istringstream row(\"12   \");","12"],
    requires: ["cpp-19","cpp-focus-logic"],
    url: "https://www.learncpp.com/cpp-tutorial/stream-states-and-input-validation/"
  },
  "cpp-21": {
    topic: "筛选后求和",
    lead: "40 分钟比 25 长，为什么没计入？",
    rows: [["尚未完成","只有 25 既完成又为正。"],["改成已完成","40 也通过筛选，合计 65。"]],
    heading: "先看两道条件再累加",
    edit: ["40, false","40, true","65"],
    requires: ["cpp-10","cpp-23","cpp-focus-logic"],
    url: "https://www.learncpp.com/cpp-tutorial/passing-and-returning-structs/",
    opening: "这节课综合运用结构体、向量和条件判断，只合计已完成的正时长记录。"
  },
  "cpp-focus-rows": {
    topic: "逐行处理",
    lead: "第二行读坏了，第三行还能算进去吗？",
    rows: [["中间为 x","跳过这一行，首尾合计 8。"],["换成 2","三行都读成功，合计 10。"]],
    heading: "分清负责分行和取数的流",
    edit: ["    std::istringstream in(\"3\\nx\\n5\");","    std::istringstream in(\"3\\n2\\n5\");","10"],
    requires: ["cpp-focus-line","cpp-focus-strict","cpp-focus-while"],
    url: "https://www.learncpp.com/cpp-tutorial/stream-classes-for-strings/"
  },
  "cpp-24": {
    topic: "文件里的学习记录",
    lead: "四行记录分别会进入合计还是拒绝数？",
    rows: [["原始四行","12 和 8 合计 20，负数和带杂字的行被拒绝。"],["负数改正","多收下 2 分钟，拒绝数从 2 变 1。"]],
    heading: "从输入文件到两列报告",
    edit: ["12\\n-2\\n8","12\\n2\\n8","22 1"],
    requires: ["cpp-focus-rows","cpp-focus-strict","cpp-21","cpp-focus-pointer"],
    url: "https://www.learncpp.com/cpp-tutorial/basic-file-io/",
    opening: "这节课把逐行校验用在真实文件上，生成总分钟数和拒绝行数两列报告。"
  },
  "cpp-focus-verify": {
    topic: "验收报告",
    lead: "总时长正确，拒绝数错了也算通过吗？",
    rows: [["少算一次拒绝","第二次检查只对一列，返回 0。"],["两次都对","修正第二组预期后，两次都返回 1。"]],
    heading: "为每一列安排一次反例",
    edit: ["    std::cout << check(20, 2, 20, 2) << \" \" << check(20, 2, 20, 1) << \"\\n\";","    std::cout << check(20, 2, 20, 2) << \" \" << check(20, 2, 20, 2) << \"\\n\";","1 1"],
    requires: ["cpp-24","cpp-focus-logic"],
    url: "https://www.learncpp.com/cpp-tutorial/introduction-to-testing-your-code/"
  }
};
