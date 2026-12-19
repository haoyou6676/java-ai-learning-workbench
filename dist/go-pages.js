// One observable change per example, linked to its prerequisites and official reading.
export const pages = {
  "go-1": {
    heading: "从 main 找到打印语句",
    opening: "写一个能运行的 Go 程序，用 fmt.Println 打印一句话，再换成自己的名字。",
    topic: "第一行输出",
    lead: "程序里有好几行英文，为什么屏幕上只出现一句中文？",
    rows: [["入口","先找到 func main()。它下面的花括号里只有一条打印指令。"],["改问候语","双引号标明文字从哪儿开始、到哪儿结束。换掉里面的字，外面的写法保持原样。"]],
    edit: ["你好，星空","晚上好","晚上好"],
    requires: [],
    url: "https://go.dev/tour/basics/1"
  },
  "go-2": {
    heading: "读懂短变量声明",
    opening: "用两个变量分别保存单价和数量，再把它们相乘，算出总价。",
    topic: "单价和数量",
    lead: "买三本书，只换单价，哪一行要跟着改？",
    rows: [["12 × 3","price 是单价，count 是数量。星号表示乘法，打印前先算出 36。"],["5 × 3","总价由两个变量算出来，只改 price 就能得到 15。"]],
    edit: ["price := 12","price := 5","15"],
    requires: ["go-1"],
    url: "https://go.dev/tour/basics/10"
  },
  "go-focus-assign": {
    heading: "先计算，再存回",
    opening: "用 := 创建变量，再用 = 把新算出的值存回原处。",
    topic: "更新页数",
    lead: "等号左右都写 pages，为什么还会多出三页？",
    rows: [["原有页数","右边读的是修改前的页数，左边指定新数放在哪里。"],["从零开始","第一天没读过也能累加：0 加 3 得 3。"]],
    edit: ["\tpages := 10","\tpages := 0","3"],
    requires: ["go-2"],
    url: "https://go.dev/ref/spec#Assignments"
  },
  "go-focus-divide": {
    heading: "用余数验算",
    opening: "用整数除法算能装满几盒，再用余数算剩多少。",
    topic: "装满和剩下",
    lead: "有 17 本书，每盒放 5 本，要用两个数怎样记清装箱结果？",
    rows: [["17 本","用 / 数满盒，用 % 数剩下的书。"],["15 本","满盒数量不变，最后两本去掉后余数恰好是 0。"]],
    edit: ["\tn := 17","\tn := 15","3 0"],
    requires: ["go-focus-assign"],
    url: "https://go.dev/ref/spec#Integer_operators"
  },
  "go-focus-zero-and-conversion": {
    heading: "转换应该放在哪一步",
    opening: "认识变量的默认值，再把整数转成浮点数，算出带小数的平均值。",
    topic: "把平均数算准",
    lead: "5 分钟分两天，怎样保住那半分钟？",
    rows: [["先除再转","两个整数先除，5 / 2 只得到 2，再转成小数也找不回那一半。"],["先转再除","把两个数都转成 float64，9 除以 2 就得到 4.5。前面没有赋初值的 count 仍为 0。"]],
    edit: ["5, 2","9, 2","0\n4.5"],
    requires: ["go-focus-divide"],
    url: "https://go.dev/tour/basics/13"
  },
  "go-focus-logic": {
    heading: "用真假组合条件",
    opening: "组合两个比较，判断一个数是否同时满足上下限。",
    topic: "同时满足两条线",
    lead: "分数过了及格线，就一定是有效成绩吗？",
    rows: [["下限","n >= 60 允许正好 60。"],["上限","101 虽然过了下限，却超过 100。用 && 连接时有一边为假就不通过。"]],
    edit: ["\tn := 60","\tn := 101","false"],
    requires: ["go-2"],
    url: "https://go.dev/ref/spec#Logical_operators"
  },
  "go-3": {
    heading: "看清相等归哪一边",
    opening: "用 if 和 else 把及格规则写成两条路径，让程序自己选一句反馈。",
    topic: "把边界写进条件",
    lead: "正好 60 分，应该打印哪句话？",
    rows: [["等于门槛",">= 把 60 也算在内，执行第一对花括号里的打印。"],["低于门槛","58 不满足条件，跳到 else，只打印再练一次。"]],
    edit: ["score := 60","score := 58","再练一次"],
    requires: ["go-focus-logic"],
    url: "https://go.dev/tour/flowcontrol/5"
  },
  "go-focus-scope": {
    heading: "同名变量的范围",
    opening: "区分在分支里另起一个名字和修改外面的值。",
    topic: "两张价签",
    lead: "店内临时打折，离开分支后拿到哪个价格？",
    rows: [["新建","内层的 := 定义临时价格，外层价格仍为 20。"],["更新","换成 = 后直接改原来的价格，离开分支也不会自动恢复。"]],
    edit: ["\t\tprice := 15","\t\tprice = 15","15\n15"],
    requires: ["go-3","go-focus-assign"],
    url: "https://go.dev/ref/spec#Declarations_and_scope"
  },
  "go-focus-switch": {
    heading: "匹配 case 的顺序",
    opening: "根据编号选择一种处理方式，把其余情况放到 default。",
    topic: "状态编号",
    lead: "一个编号有好几种含义，怎样只选中对应的那一种？",
    rows: [["匹配","每个 case 列出能匹配的编号，匹配之后执行对应语句。"],["未匹配","8 不在列出的编号里，执行 default，显示未知。"]],
    edit: ["\tn := 2","\tn := 8","未知"],
    requires: ["go-3"],
    url: "https://go.dev/tour/flowcontrol/9"
  },
  "go-4": {
    heading: "拆开 for 的三段",
    opening: "用 for 从 1 数到 3，学会控制起点、重复条件和每轮的变化。",
    topic: "循环的最后一轮",
    lead: "为什么只写了一条打印语句，却出现三行数字？",
    rows: [["从 1 开始","两个分号把循环头分成三段：先给 i 赋初值，每轮检查条件，打印后用 i++ 加一。"],["在 3 前停","条件改成 i < 3，轮到 3 时检查就失败，最后一次打印的是 2。"]],
    edit: ["i <= 3","i < 3","1\n2"],
    requires: ["go-3","go-focus-assign"],
    url: "https://go.dev/tour/flowcontrol/1"
  },
  "go-focus-flow": {
    heading: "追踪下一轮的编号",
    opening: "用 continue 略过一项，用 break 在指定位置停下。",
    topic: "跳过和停止",
    lead: "名单里跳过一个人，和从这个人起停止点名，有什么区别？",
    rows: [["跳过 2","continue 省掉这轮剩下的动作，循环仍会更新编号。"],["停在 5","把 break 的触发点往后移，4 也获得一次打印机会。"]],
    edit: ["\t\tif i == 4 {","\t\tif i == 5 {","1\n3\n4"],
    requires: ["go-4","go-focus-divide"],
    url: "https://go.dev/ref/spec#Continue_statements"
  },
  "go-6": {
    heading: "参数和返回值",
    opening: "把总价计算写成函数，传入单价和数量，在 main 里打印返回值。",
    topic: "计算交给函数",
    lead: "打印之前，amount(7, 6) 会先变成什么？",
    rows: [["传入","括号里的两个数按顺序交给函数，乘法得到 42。"],["交回","调用处用 return 交回的数继续工作。数量变成 0，打印的总价也变成 0。"]],
    edit: ["amount(7, 6)","amount(7, 0)","0"],
    requires: ["go-2"],
    url: "https://go.dev/tour/basics/4"
  },
  "go-focus-pair": {
    heading: "按位置接收返回值",
    opening: "让函数同时交回整组数和剩余数，在调用处按位置接住。",
    topic: "一对结果",
    lead: "装箱函数算完，怎样一次拿回整盒数和零散件数？",
    rows: [["第一个位置","第一个变量接商，表示整盒数。"],["第二个位置","换成 16 件可以正好装满 4 盒，第二个位置仍要交回余数 0。"]],
    edit: ["\tboxes, rest := pack(14)","\tboxes, rest := pack(16)","4 0"],
    requires: ["go-6","go-focus-divide"],
    url: "https://go.dev/tour/basics/6"
  },
  "go-focus-multiple-results": {
    heading: "先查错误，再用数字",
    opening: "用 strconv.Atoi 把文字读成整数，分别接住数值和错误，再决定打印什么。",
    topic: "数字与转换状态",
    lead: "把文字转成整数时，得到 0 就说明输错了吗？",
    rows: [["abc","Atoi 没法把字母当十进制数字，err != nil 成立，打印提示并提前返回。"],["数字 0","文字 0 可以正常转换。err 是 nil，表示没有错误，这次要保留数字 0。"]],
    edit: ["\"abc\"","\"0\"","0"],
    requires: ["go-focus-pair","go-3"],
    url: "https://pkg.go.dev/strconv#Atoi"
  },
  "go-focus-index": {
    heading: "写出起点与终点",
    opening: "从零开始定位数组元素，再用左右边界取出连续的一段。",
    topic: "下标从零开始",
    lead: "想取第二个和第三个座位号，方括号里为什么写 1:3？",
    rows: [["起点 1","下标 0 才是第一项，起点 1 从第二项开始取。"],["终点 4","终点本身不取。改成 4 后，原来排在最后的 14 也进入切片。"]],
    edit: ["\ts := a[1:3]","\ts := a[1:4]","[12 13 14] 3"],
    requires: ["go-2"],
    url: "https://go.dev/tour/moretypes/7"
  },
  "go-5": {
    heading: "取出每一项的值",
    opening: "把多次学习时长放进切片，用 range 逐项读取，再用一个变量累计。",
    topic: "按项累计",
    lead: "不知道有多少次学习记录，怎样算出总时长？",
    rows: [["每轮取值","range 依次交出位置和分钟数，用 _ 舍去位置。total += minutes 把分钟数加回总数。"],["中间为零","三轮后累计值依次为 15、15、40。第二项仍然被读到，只是没有增加总数。"]],
    edit: ["15, 20, 25","15, 0, 25","40"],
    requires: ["go-focus-index","go-4"],
    url: "https://go.dev/tour/moretypes/16"
  },
  "go-focus-array-slice": {
    heading: "找出共享的那一格",
    opening: "对比数组赋值和切片赋值，看清改动一个元素会不会影响原数据。",
    topic: "副本和共享",
    lead: "同样是赋值后改第一项，为什么只有一组原数据变了？",
    rows: [["数组","b 得到两格独立的整数，改成 4 后，a 的第一格还是 1。"],["切片","t 和 s 看到的是同一排格子。只改 b 不影响这组，t 写入的 9 两边都能看到。"]],
    edit: ["b[0] = 9","b[0] = 4","1 4\n9 9"],
    requires: ["go-focus-index","go-5"],
    url: "https://go.dev/tour/moretypes/8"
  },
  "go-16": {
    heading: "准备目标切片",
    opening: "用 make 和 copy 复制一份整数切片，让后续编辑只改到副本。",
    topic: "保留原稿",
    lead: "想改草稿，又想留住原来的分数，该先做哪一步？",
    rows: [["另开空间","用 make 建一个和原稿等长的新切片，再按 copy(目标, 来源) 复制整数。"],["改第一项","把副本第一项清零，原稿仍有 10，说明两项不再共用一个位置。"]],
    edit: ["cloned[0] = 99","cloned[0] = 0","10 0"],
    requires: ["go-focus-array-slice"],
    url: "https://pkg.go.dev/builtin#copy"
  },
  "go-focus-slice-capacity-append": {
    heading: "比较长度与容量",
    opening: "用长度和容量判断 append 会复用原数组，还是另开空间。",
    topic: "追加写到哪里",
    lead: "只看见第一格的切片，追加时怎么会把原来的第二格改掉？",
    rows: [["base[:1]","长度为 1，容量仍有 2。追加的 9 正好写进原来的第二格。"],["base[:1:1]","最后一个 1 把容量也限制到 1。追加要另找空间，原来的第二格保留 2。"]],
    edit: ["base[:1]","base[:1:1]","[1 2]\n[1 9]"],
    requires: ["go-16"],
    url: "https://go.dev/tour/moretypes/15"
  },
  "go-7": {
    heading: "给字段填入不同类型的值",
    opening: "定义一个结构体，把课名和学习时长放进同一条记录，再分别读出来。",
    topic: "一条学习记录",
    lead: "课名是文字，时长是数字，怎么把两者放在一起？",
    rows: [["建记录","用 Session{Title: …, Minutes: …} 填入两个字段，各自保留自己的类型。"],["读字段","点号后写字段名。只换 Title，第二行通过 session.Minutes 读到的仍是 20。"]],
    edit: ["变量","循环","循环\n20"],
    requires: ["go-2"],
    url: "https://go.dev/tour/moretypes/2"
  },
  "go-8": {
    heading: "用键取值",
    opening: "用 map 保存课程名和分钟数，通过名字查出时长和记录是否存在。",
    topic: "按名称查时长",
    lead: "记录里没有这门课，和有课但还没学，能区分吗？",
    rows: [["查 Go","方括号里填课程名。Go 对应的时长是 0，但确实有这个键。"],["查 C","查不到 C 时也得到 0，第二个结果却是 false，表示键不存在。"]],
    edit: ["records[\"Go\"]","records[\"C\"]","0 false"],
    requires: ["go-focus-pair"],
    url: "https://go.dev/tour/moretypes/19"
  },
  "go-focus-map-comma-ok": {
    heading: "区分缺失和零",
    opening: "练习用 ok 判断键是否存在，并分清空表、没建好的表和存着零的表。",
    topic: "查找结果的第二位",
    lead: "只关心名单里有没有这个人，哪一个返回值可以丢掉？",
    rows: [["忽略数值","用 _ 忽略第一个位置。ok 已经声明过，所以第二次用 = 更新。"],["再次查 A","A 的数值虽为 0，查找仍成功，最后一行从 false 变为 true。"]],
    edit: ["records[\"B\"]","records[\"A\"]","0 true\ntrue"],
    requires: ["go-8","go-focus-assign"],
    url: "https://go.dev/tour/moretypes/22"
  },
  "go-focus-update": {
    heading: "更新与删除键",
    opening: "用同一个键累计多笔数量，再删除已经撤销的记录。",
    topic: "合并同名商品",
    lead: "同一种书进货两次，表里要多一行吗？",
    rows: [["累计","按同一个键写回，只会更新那一项。"],["删除","第二笔加零时书还有 2 本。删掉笔之后，len 数到的是一种商品，不是两本书。"]],
    edit: ["\tm[\"书\"] += 3","\tm[\"书\"] += 0","2 1"],
    requires: ["go-focus-map-comma-ok"],
    url: "https://pkg.go.dev/builtin#delete"
  },
  "go-9": {
    heading: "先判断，再累计",
    opening: "把结构体、循环和判断连起来，写一个只合计已完成时长的统计函数。",
    topic: "按完成状态筛选",
    lead: "三条记录写着 20、40、15，为什么合计却只有 35？",
    rows: [["逐条判断","每次循环先看 Done。中间一条为 false，累计值停在 20，最后才加上 15。"],["补记完成","第二条改为 true 后，它的 40 分钟也被算进去，合计 75。"]],
    edit: ["40,false","40,true","75"],
    requires: ["go-7","go-5","go-focus-logic"],
    url: "https://go.dev/tour/moretypes/3"
  },
  "go-focus-pointer": {
    heading: "取地址与解引用",
    opening: "用 & 取得变量地址，再通过 * 读写这个位置上的数。",
    topic: "从地址找到原值",
    lead: "函数想直接改调用者的数字，传过去的应该是什么？",
    rows: [["取地址","&x 给出的地址指向原来的 x，把这个地址交给 p。"],["沿地址写入","把 0 交给 *p 就是给 x 写 0。两个读法得到同一个数。"]],
    edit: ["\t*p = 25","\t*p = 0","0 0"],
    requires: ["go-6"],
    url: "https://go.dev/tour/moretypes/1"
  },
  "go-focus-value": {
    heading: "值接收者拿到了什么",
    opening: "读懂方法名前面的接收者，比较方法里的副本和外面的原值。",
    topic: "方法中的副本",
    lead: "给分数加三分后，为什么屏幕上还有旧分数？",
    rows: [["看返回值","方法在自己的副本上做加法，可以交回新的结果。"],["看原字段","改成加零后两个数字都是 5。再试加一，就能看出哪个来自原记录。"]],
    edit: ["\tfmt.Println(box.Plus(3), box.N)","\tfmt.Println(box.Plus(0), box.N)","5 5"],
    requires: ["go-6","go-7"],
    url: "https://go.dev/tour/methods/1"
  },
  "go-10": {
    heading: "用指针接收者修改字段",
    opening: "给计数器写一个指针方法，让每次增加的分钟数都留在原记录里。",
    topic: "直接更新计数器",
    lead: "调用 c.Add(3) 没有接返回值，为什么分钟数变了？",
    rows: [["找接收者","方法名前的 *Counter 表示收到的是地址。通过它写 Minutes 会改到原记录。"],["反向调整","从 10 加上负数 −2 等于 8。方法结束后 c.Minutes 保留这次修改。"]],
    edit: ["c.Add(3)","c.Add(-2)","8"],
    requires: ["go-focus-value","go-focus-pointer"],
    url: "https://go.dev/tour/methods/4"
  },
  "go-focus-closure": {
    heading: "闭包记住了谁",
    opening: "把匿名函数交给一个变量，连续调用两次，跟踪它用到的外层数值。",
    topic: "两次调用之间",
    lead: "连续按两次累加键，第二次从哪个数开始？",
    rows: [["第一次调用","函数值保留了与外层 sum 的联系，第一次调用结束后 sum 为 13。"],["第二次调用","再加负三时从 13 开始计算，所以第二行回到 10。"]],
    edit: ["\tfmt.Println(add(4))","\tfmt.Println(add(-3))","13\n10"],
    requires: ["go-6","go-focus-assign"],
    url: "https://go.dev/tour/moretypes/25"
  },
  "go-focus-less": {
    heading: "比较下标对应的值",
    opening: "给 sort.Slice 一条比较规则，让它把大数排在小数前。",
    topic: "谁排在前面",
    lead: "排序函数怎么知道两个位置中谁应该靠前？",
    rows: [["看元素","用 a[i] 和 a[j] 取出要比的数字，返回 true 表示前者应排在前面。"],["遇到相同值","改成两个 3 后，5 仍排最前。两个相等的 3 之间用 > 比较，两边都为假。"]],
    edit: ["\ta := []int{3, 8, 5}","\ta := []int{3, 3, 5}","[5 3 3]"],
    requires: ["go-focus-closure","go-5"],
    url: "https://pkg.go.dev/sort#Slice"
  },
  "go-17": {
    heading: "先收集键，再排序",
    opening: "从 map 取出名称，排好序再查值，做出每次顺序一致的报告。",
    topic: "把顺序固定下来",
    lead: "同一张表打印两次，怎样保证课程顺序一样？",
    rows: [["只排键","先把所有键收进切片，调用 sort.Strings，再逐个用键取时长。"],["改名称","把 Python 换成 C，C 按字母顺序排到 Go 前面，原来的 20 分钟跟它一起走。"]],
    edit: ["\"Python\": 20","\"C\": 20","C 20\nGo 30"],
    requires: ["go-focus-less","go-focus-update","go-focus-slice-capacity-append"],
    url: "https://pkg.go.dev/sort#Strings"
  },
  "go-11": {
    heading: "核对方法签名",
    opening: "用接口规定调用者需要的方法，让不同记录都能交给同一个函数显示名称。",
    topic: "把行为约定下来",
    lead: "display 不知道课程有哪些字段，怎么打印课名？",
    rows: [["看要求","Named 要求一个没有参数、返回 string 的 Name 方法，Course 刚好提供了它。"],["换内容","display 调用 Name()，拿到的是这门课自己的 Title，换成星就打印星。"]],
    edit: ["Course{\"Go\"}","Course{\"星\"}","星"],
    requires: ["go-focus-value","go-10"],
    url: "https://go.dev/tour/methods/9"
  },
  "go-focus-method-sets": {
    heading: "区分值和指针的方法集",
    opening: "检查值和指针各自拥有哪些方法，判断哪一种能交给接口。",
    topic: "调用与满足接口",
    lead: "counter.Add() 能写，为什么给接口赋值却要加 &？",
    rows: [["直接调用","counter 是能取地址的变量，调用指针方法时 Go 可以代取地址。"],["通过接口","把 &counter 交给 Adder，方法改到原字段。让它从 8 开始，调用一次后得到 9。"]],
    edit: ["counter := Counter{}","counter := Counter{N: 8}","9"],
    requires: ["go-11","go-10"],
    url: "https://go.dev/tour/methods/7"
  },
  "go-12": {
    heading: "断言与类型分支",
    opening: "用类型断言取出接口中的文字，再用类型分支分别处理数字和文字。",
    topic: "取出接口里的文字",
    lead: "手里只有一个 any，怎么知道能不能把它当文字用？",
    rows: [["先试取","text, ok := value.(string) 同时给出文字和判断结果。"],["再换内容","星图换成月仍是 string，因此取出的文字变了，ok 还是 true。"]],
    edit: ["\"星图\"","\"月\"","月 true"],
    requires: ["go-11","go-focus-switch"],
    url: "https://go.dev/tour/methods/15"
  },
  "go-13": {
    heading: "用 %w 保留错误原因",
    opening: "返回错误时补上出错场景，再用 errors.Is 判断最初的原因。",
    topic: "找到原来的错误",
    lead: "错误前面多了记录失败几个字，还能认出时长不合法吗？",
    rows: [["输入 −1","%w 保留了原错误，errors.Is 能沿着这层说明找到 ErrMinutes。"],["输入 1","正数让函数交回 1 和 nil。没有发生时长错误，比较结果为 false。"]],
    edit: ["minutes(-1)","minutes(1)","false"],
    requires: ["go-11","go-focus-multiple-results"],
    url: "https://pkg.go.dev/errors#Is"
  },
  "go-focus-typed-nil-interface": {
    heading: "接口里的具体类型",
    opening: "区分空指针和空接口，避免成功时交回一个看起来像错误的值。",
    topic: "接口里的两部分",
    lead: "指针本身是 nil，把它交给 error 后为什么比较结果不同？",
    rows: [["装入指针","接口还记录着这个值的具体类型 *Issue，所以接口本身不为空。"],["直接给 nil","没有传入任何具体类型，第二个比较也为 true。表示成功时直接返回 nil。"]],
    edit: ["var err error = pointer","var err error = nil","true\ntrue"],
    requires: ["go-13","go-focus-pointer"],
    url: "https://go.dev/tour/methods/12"
  },
  "go-14": {
    heading: "登记清理动作",
    opening: "用 defer 安排函数退出前的清理工作，弄清多个清理动作的执行顺序。",
    topic: "离开函数前",
    lead: "清理写在第一行，为什么最后才打印？",
    rows: [["进入 work","遇见 defer 先记下调用，接着照常打印开始和结束。"],["退出 work","函数即将返回时才执行登记的打印。改成归还后，它依旧排在最后。"]],
    edit: ["清理","归还","开始\n结束\n归还"],
    requires: ["go-6"],
    url: "https://go.dev/tour/flowcontrol/12"
  },
  "go-focus-defer-arguments": {
    heading: "保存实参的时刻",
    opening: "追踪 defer 在哪一行取到参数、又在哪个时刻真正调用函数。",
    topic: "登记和执行",
    lead: "同一个 n 打印两次，为什么先看见新值？",
    rows: [["登记时","defer fmt.Println(n) 先记住当时传给它的数字。"],["返回前","开头改成 4，普通打印仍读后来写入的 2，最后才打印先前保存的 4。"]],
    edit: ["n := 1","n := 4","2\n4"],
    requires: ["go-14","go-focus-closure"],
    url: "https://go.dev/blog/defer-panic-and-recover"
  },
  "go-focus-named": {
    heading: "命名结果的赋值顺序",
    opening: "给返回值起名字，看看 return 和延迟调用谁先改它。",
    topic: "返回前的最后一步",
    lead: "写着 return 15，调用者怎么收到了 20？",
    rows: [["设置结果","函数签名给结果取名为 n，return 先把表达式的值写到 n。"],["延迟修改","改成 return 0，延迟函数仍给 n 加 5，最终收到 5。"]],
    edit: ["\treturn 15","\treturn 0","5"],
    requires: ["go-focus-defer-arguments","go-focus-pair"],
    url: "https://go.dev/ref/spec#Return_statements"
  },
  "go-15": {
    heading: "恢复执行的位置",
    opening: "看懂 panic 如何打断执行，以及延迟函数用 recover 恢复后从哪里继续。",
    topic: "异常后的下一步",
    lead: "run 中途出错，main 还能打印下一句吗？",
    rows: [["出现 panic","run 退出时执行已登记的函数。它直接调用 recover 接住异常，随后控制权回到 main。"],["正常返回","把 panic 换成 return，延迟函数仍会执行，但 recover 得到 nil，所以只打印 main 里的话。"]],
    edit: ["panic(\"异常\")","return","继续主程序"],
    requires: ["go-focus-named"],
    url: "https://go.dev/blog/defer-panic-and-recover"
  },
  "go-18": {
    heading: "约束允许哪些运算",
    opening: "用类型参数给求和函数留出位置，再用约束指明哪些类型可以相加。",
    topic: "一份求和逻辑",
    lead: "整数和小数都要相加，需要复制两份循环吗？",
    rows: [["替换 T","传入 []int 时，T 取 int。换成 []float64，累计变量也跟着使用浮点类型。"],["只改整数","−3 与 3 抵消，第一行是 0，小数那次仍是 4。若要用 == 比较，可以把约束写成 comparable。"]],
    edit: ["2, 3","-3, 3","0\n4"],
    requires: ["go-6","go-5","go-11"],
    url: "https://go.dev/tour/generics/1"
  },
  "go-focus-text": {
    heading: "字节位置与码点",
    opening: "分别按字节和 Unicode 码点数一遍中英文混合的文字。",
    topic: "两种长度",
    lead: "明明只写了三个字符，len 怎么得到 5？",
    rows: [["按字节","len 数存储用的字节，英文字母与汉字在 UTF-8 中占的字节数可能不同。"],["按码点","星空有两个码点，各占三字节，两个长度分别为 6 和 2。"]],
    edit: ["\ts := \"Go号\"","\ts := \"星空\"","6 2"],
    requires: ["go-focus-index"],
    url: "https://go.dev/blog/strings"
  },
  "go-focus-scan": {
    heading: "检查成功读入的项数",
    opening: "把空格隔开的数字读入变量，核对成功读了几项。",
    topic: "读入两项",
    lead: "想算两个数的乘积，怎样知道第二个数真的读到了？",
    rows: [["读取成功","Fscan 交回的 n 统计成功填入了几项，读满两项后再做乘法。"],["读到字母","第二项 x 填不进整数，只有第一项成功，因此错误分支打印 1。"]],
    edit: ["\tn, err := fmt.Fscan(strings.NewReader(\"6 3\"), &a, &b)","\tn, err := fmt.Fscan(strings.NewReader(\"6 x\"), &a, &b)","1"],
    requires: ["go-focus-pointer","go-focus-multiple-results"],
    url: "https://pkg.go.dev/fmt#Fscan"
  },
  "go-31": {
    heading: "按布局读日期",
    opening: "把带空格的文字转成数字，再解析日期并计算下一天。",
    topic: "清理和解析",
    lead: "带空格的数字和月底的日期，怎么变成能计算的值？",
    rows: [["读分钟","TrimSpace 去掉两端空白，Atoi 才能把剩下的 25 读成整数。"],["加一天","布局 2006-01-02 描述年月日的位置。2024 是闰年，2 月 28 日的下一天仍在 2 月。"]],
    edit: ["2026-01-31","2024-02-28","25 2024-02-29"],
    requires: ["go-focus-multiple-results","go-focus-text"],
    url: "https://pkg.go.dev/time#Parse"
  },
  "go-focus-writer": {
    heading: "数清空格和换行",
    opening: "用 Builder 收集一行文字，比较写入和显示的时机。",
    topic: "输出写到哪里",
    lead: "调用了 Fprintln，为什么没有直接看到分数？",
    rows: [["看第一个参数","&b 指定写入内存里的 Builder，真正打印的是这段内容的字节数。"],["换成一位数","95 换成 7 少一个字节，中间的空格和最后的换行仍然占位置。"]],
    edit: ["\tfmt.Fprintln(&b, \"score:\", 95)","\tfmt.Fprintln(&b, \"score:\", 7)","9"],
    requires: ["go-focus-text","go-focus-pointer"],
    url: "https://pkg.go.dev/strings#Builder"
  },
  "go-19": {
    heading: "检查循环结束的原因",
    opening: "用 Scanner 一行一行读文字，统计行数，并在循环结束后检查读取错误。",
    topic: "逐行读取",
    lead: "两门课中间多空一行，Scanner 会读到几行？",
    rows: [["逐行前进","Scan 每拿到一行就让计数加一。最后一个换行结束当前行，不自动再添一行。"],["插入空行","相邻两个换行之间有一行空文字，照样会计数。若只数有效行，就先去空白再判断。"]],
    edit: ["Go\\nSQL\\n","Go\\n\\nSQL\\n","3"],
    requires: ["go-focus-scan","go-focus-writer","go-31"],
    url: "https://pkg.go.dev/bufio#Scanner"
  },
  "go-focus-reader-eof": {
    heading: "先保留已读字节",
    opening: "练习同时处理 Read 返回的数量和状态，把最后一段数据也读完整。",
    topic: "最后一次读取",
    lead: "既然已经读到末尾，手里为什么还有数据？",
    rows: [["先看 n","自定义读取器把最后一段写进缓冲区，n 表示这次实际写入的字节数。"],["再看状态","换成 Hey 要取前三个字节；本次仍报告 EOF。若先退出，三个字节都会丢掉。"]],
    edit: ["\"Hi\"","\"Hey\"","Hey\ntrue"],
    requires: ["go-19","go-11"],
    url: "https://pkg.go.dev/io#Reader"
  },
  "go-20": {
    heading: "创建和清理临时目录",
    opening: "在独立的临时目录写一份笔记，读回核对，再让程序收尾。",
    topic: "临时笔记",
    lead: "程序写完一段笔记，怎样确认真的存进了文件？",
    rows: [["写入","先建本次专用目录，再把文件名接到路径末尾，写入文字对应的字节。"],["读回","改写为读书后，从同一路径读出并转回文字。退出时只清理刚才创建的临时目录。"]],
    edit: ["开始记录","读书","读书"],
    requires: ["go-14","go-19"],
    url: "https://pkg.go.dev/os#MkdirTemp"
  },
  "go-focus-json": {
    heading: "字段标签与数据类型",
    opening: "给导出字段加标签，把一条 JSON 价格读进结构体。",
    topic: "让键找到字段",
    lead: "输入里写的是 cost，程序里为什么读 Price？",
    rows: [["对照标签","结构体标签写出外部键名，字段类型规定它能接收什么值。"],["对照类型","给 88 加上双引号就变成文字。普通 int 字段不能直接接它，程序走到错误分支。"]],
    edit: ["\terr := json.Unmarshal([]byte(`{\"cost\":88}`), &item)","\terr := json.Unmarshal([]byte(`{\"cost\":\"88\"}`), &item)","错误"],
    requires: ["go-7","go-focus-pointer","go-focus-text"],
    url: "https://pkg.go.dev/encoding/json#Unmarshal"
  },
  "go-focus-csv": {
    heading: "引号决定如何分列",
    opening: "用 CSV 读取器区分分隔列的逗号和字段内的逗号。",
    topic: "字段里面的逗号",
    lead: "课程名中间有逗号，怎样让它还是一列？",
    rows: [["加引号","成对双引号包住整个字段，里面的逗号就是课程名的一部分。"],["去掉引号","两个逗号都成了分隔符，首列只剩 Go，整行分成三列。"]],
    edit: ["\trow, err := csv.NewReader(strings.NewReader(`\"Go,基础\",20`)).Read()","\trow, err := csv.NewReader(strings.NewReader(`Go,基础,20`)).Read()","Go 3"],
    requires: ["go-19","go-focus-index"],
    url: "https://pkg.go.dev/encoding/csv#Reader.Read"
  },
  "go-21": {
    heading: "编码、写入与刷新",
    opening: "把 JSON 里的课程和时长读进结构体，再按指定列序写成 CSV。",
    topic: "在两种格式间转换",
    lead: "一条 JSON 记录要变成表格里的一行，中间经过哪几步？",
    rows: [["读字段","先解码到 Session，再按标题、分钟的顺序组装两个字符串。strconv.Itoa 把整数写成文字。"],["写两列","分钟值换成 0 也要保留第二列。写完调用 Flush 把缓冲内容送出，再用 Error 检查。"]],
    edit: ["\"minutes\":25","\"minutes\":0","Go,0"],
    requires: ["go-focus-json","go-focus-csv","go-focus-writer"],
    url: "https://pkg.go.dev/encoding/csv#Writer"
  },
  "go-22": {
    heading: "目录、包名与模块路径",
    opening: "分清文件、包与模块，给可复用的统计函数取一个包外也能访问的名字。",
    topic: "包内与包外",
    lead: "统计函数要让别的包也能用，名字应该怎么写？",
    rows: [["函数名","Total 以大写字母开头。把它放进可导入的 stats 包，其他包就能写 stats.Total。"],["函数体","示例在 main 包内直接调用。换成 10 和 −5 仍会全部相加，导出与否不会改变计算规则。"]],
    edit: ["10, 20","10, -5","5"],
    requires: ["go-6","go-5"],
    url: "https://go.dev/doc/tutorial/create-module"
  },
  "go-23": {
    heading: "让每组用例独立比较",
    opening: "把多组输入和预期输出写成用例表，逐项比较，再了解 go test 怎样执行检查。",
    topic: "一行一个用例",
    lead: "一个函数有三组输入，怎样知道每一组都算对了？",
    rows: [["分开记录","每行放输入 in 和事先算好的答案 want。循环只在实际结果相同时加一。"],["故意写错","把 5 的预期改成 4，实际结果仍是 5。少通过一项，说明检查确实生效。"]],
    edit: ["[]int{5}, 5","[]int{5}, 4","2"],
    requires: ["go-22","go-7"],
    url: "https://go.dev/doc/tutorial/add-a-test"
  },
  "go-24": {
    heading: "选取临界值与相邻值",
    opening: "选择刚好到达和刚好越过限制的输入，验证边界两侧的行为。",
    topic: "检查分界线",
    lead: "限制最大值为 100，试过 100 后为什么还要试 101？",
    rows: [["刚好到线","100 本来就在范围内。只测这一项，看不出超出上限时程序会怎样处理。"],["越过上限","101 会被限制到 100。把期望错写为 101 后，四项里只有三项通过。"]],
    edit: ["101, 100","101, 101","3"],
    requires: ["go-23","go-focus-logic"],
    url: "https://pkg.go.dev/testing"
  },
  "go-32": {
    heading: "筛选、累计和排序",
    opening: "把过滤、按科目累计和排序拆成三步，做出可以逐项核对的报告。",
    topic: "统计结果的次序",
    lead: "同一科目有多笔记录，还有一笔负数，先做哪件事？",
    rows: [["先筛再合","只允许正分钟进入累计。两条 Go 合并成 35，SQL 原先只计 20。"],["最后排序","−5 改成 5，SQL 合计变成 25。排序只决定显示次序，不会再改变合计。"]],
    edit: ["\"SQL\", -5","\"SQL\", 5","Go 35\nSQL 25"],
    requires: ["go-17","go-9","go-24"],
    url: "https://pkg.go.dev/sort#Ints"
  },
  "go-34": {
    heading: "核对小计与总计",
    opening: "从 JSON 数组生成学习报告，同时核对分科目小计和全部科目的总计。",
    topic: "一份完整报告",
    lead: "有一笔 50 分钟的计划，为什么总计只有 45 分钟？",
    rows: [["看完成状态","计划还没有完成，那 50 分钟不进入报告。计入的两项分别是 25 和 20。"],["再看时长","把已完成的 25 分钟改成 0，它也不符合正数条件，只剩 SQL 的 20 分钟。"]],
    edit: ["\"minutes\":25","\"minutes\":0","SQL 20\n总计 20"],
    requires: ["go-32","go-21"],
    url: "https://pkg.go.dev/encoding/json#Marshal"
  },
  "go-25": {
    heading: "登记、启动和等待",
    opening: "用 go 启动几个独立任务，借助 WaitGroup 等它们都完成再读取结果。",
    topic: "把任务等齐",
    lead: "三个人分头计算，主程序什么时候才能安全地读答案？",
    rows: [["先分位置","启动前先登记任务。每个任务只往自己的位置写平方数，退出时用 Done 报到。"],["再汇总","Wait 返回后才开始求和。最后一个数改成 0，三个位置分别是 1、4、0，合计 5。"]],
    edit: ["1, 2, 3","1, 2, 0","5"],
    requires: ["go-focus-closure","go-focus-named","go-16"],
    url: "https://pkg.go.dev/sync#WaitGroup"
  },
  "go-focus-channel": {
    heading: "缓冲区能放几项",
    opening: "给通道留一个缓冲位，按发送和接收的顺序跟踪数值。",
    topic: "通道的方向",
    lead: "一个缓冲格子刚存入 42，取走一次后还剩多少项？",
    rows: [["发送","箭头指向 ch 时把值送进去，容量为 1 的空通道能先存一项。"],["接收","改成发送 0，第一个 0 是取出的数据，第二个 0 是当前剩余项数。"]],
    edit: ["\tch <- 42","\tch <- 0","0 0"],
    requires: ["go-25"],
    url: "https://go.dev/tour/concurrency/3"
  },
  "go-focus-channel-protocol": {
    heading: "接收操作的两个结果",
    opening: "用接收时的 ok 区分真实的零和结束信号，确定何时停止读取。",
    topic: "关闭和读完",
    lead: "收到 0 是真有一条数据，还是已经读完？",
    rows: [["第一次取","关闭后还能取出已发送的值。把数据换成 8，可以看到 8 和 true。"],["第二次取","通道已关闭且已空，才返回 0 和 false。用 for v := range ch 可以读到此时自动结束。"]],
    edit: ["values <- 0","values <- 8","8 true\n0 false"],
    requires: ["go-focus-channel","go-5"],
    url: "https://go.dev/tour/concurrency/4"
  },
  "go-26": {
    heading: "无缓冲通道的配对",
    opening: "让一个任务逐项发送数字，另一个任务接收并累计，发送结束后关闭通道。",
    topic: "边发边收",
    lead: "通道没有预留格子，发送方和接收方怎样把三个数交接完？",
    rows: [["分开执行","发送放在新的 goroutine 里，主流程进入 range 接收，两边一项项配对。"],["发送结束","末项改成 0 仍要接收它。发送者随后 close，循环结束，总数变成 5。"]],
    edit: ["2, 3, 4","2, 3, 0","5"],
    requires: ["go-focus-channel-protocol","go-25"],
    url: "https://go.dev/tour/concurrency/2"
  },
  "go-focus-goroutine-arguments": {
    heading: "让发送有地方落下",
    opening: "启动任务时传清每一份输入，再安排好等待、关闭和收集结果的次序。",
    topic: "传参和等候",
    lead: "任务先后顺序不固定，怎么保证每个数都算了一次？",
    rows: [["启动时传值","末尾的 (i) 把本轮的数字交给参数 value。三份结果可以先放进容量为 3 的通道。"],["只启动一次","条件改为只循环一次，只有 1 的平方被发送。等任务结束，关通道，再把它读出来。"]],
    edit: ["i <= 3","i <= 1","1"],
    requires: ["go-25","go-26"],
    url: "https://go.dev/tour/concurrency/1"
  },
  "go-focus-lock": {
    heading: "让更新轮流进行",
    opening: "给共享总分加锁，让并发的三次增加都能计入。",
    topic: "保护共同的分数",
    lead: "如果两人同时读到 0，各加 10，为什么最后可能只有 10？",
    rows: [["等待","等两个人做完，无法改变他们都从 0 起算的事实。"],["互斥","用同一把锁把读取、相加、写回连在一起。三个人各加 2，分数依次是 2、4、6。"]],
    edit: ["\t\t\tn += 10","\t\t\tn += 2","6"],
    requires: ["go-25","go-focus-pointer"],
    url: "https://go.dev/tour/concurrency/9"
  },
  "go-28": {
    heading: "把读改写放在同一把锁内",
    opening: "把共享计数器的一次完整更新放在锁内，再把这段操作封装成方法。",
    topic: "锁从哪里开始",
    lead: "一行 count++ 里面有几步要保护？",
    rows: [["上锁","先 Lock，再读旧数、加一、写回，最后 Unlock。大家用的是同一把锁。"],["等齐","换成 7 个任务，每个贡献一次。Wait 返回后再读总数，得到 7。"]],
    edit: ["i < 20","i < 7","7"],
    requires: ["go-focus-lock","go-10"],
    url: "https://pkg.go.dev/sync#Mutex"
  },
  "go-focus-select": {
    heading: "什么时候才走 default",
    opening: "用 select 尝试接收，眼下没有值时执行备用分支。",
    topic: "试着接收",
    lead: "通道暂时没有消息，程序还能先干点别的吗？",
    rows: [["已就绪","有数据就能立刻接收，即使值是 0 也会执行接收分支。"],["还要等","去掉发送语句，通道开着且没有值，default 让这一次尝试立即结束。"]],
    edit: ["\tch <- 7","\t/* 不发送 */","稍后再试"],
    requires: ["go-26","go-focus-switch"],
    url: "https://go.dev/tour/concurrency/6"
  },
  "go-27": {
    heading: "观察 Done 通道",
    opening: "创建一个可取消的 context，用 select 观察取消通知并决定是否继续。",
    topic: "把取消也当成消息",
    lead: "谁来告诉正在等待的任务，可以不用等了？",
    rows: [["立即取消","cancel 会使 Done 通道关闭。接收可以马上进行，就不会选 default。"],["延迟取消","把调用留到函数退出，先打印 ctx.Err() == nil，得到 true，说明此时还没有取消。随后 select 走继续分支。"]],
    edit: ["\tcancel()","\tdefer cancel()\n\tfmt.Println(ctx.Err() == nil)","true\n继续"],
    requires: ["go-focus-select","go-14"],
    url: "https://pkg.go.dev/context#WithCancel"
  },
  "go-focus-context-cancel": {
    heading: "读取取消原因",
    opening: "在任务中检查 ctx.Err()，区分接到取消通知和真正退出。",
    topic: "信号与响应",
    lead: "调用 cancel 后，为什么还要在任务里检查状态？",
    rows: [["主动检查","ctx.Err() 在取消后给出原因。任务读到它，才知道该提前返回。"],["只留清理","只保留 defer cancel()，检查时还没有取消，先打印继续，再执行清理。"]],
    edit: ["defer cancel()\ncancel()","defer cancel()","继续"],
    requires: ["go-27","go-13"],
    url: "https://pkg.go.dev/context#Context"
  },
  "go-35": {
    heading: "给每个任务分配位置",
    opening: "把逐项检查交给多个任务，等齐后再用一个循环统计合格数和总和。",
    topic: "并发检查后再统计",
    lead: "每个任务只看一个数字，不碰总数，最后怎么知道有多少项合格？",
    rows: [["分头检查","每项有一个位置，正数才写入。等全部结束，再按原顺序看哪些位置大于 0。"],["多一项合格","−5 改成 5 后，合格数从 2 变 3，总和从 30 变 35。"]],
    edit: ["10, -5, 20","10, 5, 20","35 3"],
    requires: ["go-25","go-9"],
    url: "https://go.dev/tour/concurrency/1"
  },
  "go-focus-pipeline": {
    heading: "先关入口，再关出口",
    opening: "用一条通道传任务，另一条收结果，按发送者的顺序安排关闭。",
    topic: "两条通道",
    lead: "入口已经关了，为什么出口还得继续收？",
    rows: [["入口","关闭 jobs 表示没有新任务，已放进去的数仍要处理。"],["出口","第二个数改为 0 后，它的结果也要发出。收到 4 和 0 后，出口关闭，合计为 4。"]],
    edit: ["\tjobs <- 3","\tjobs <- 0","4"],
    requires: ["go-26","go-35"],
    url: "https://go.dev/blog/pipelines"
  },
  "go-33": {
    heading: "最后一个发送者何时退出",
    opening: "让固定数量的 worker 分担任务，安排正常收尾和取消时的退出路径。",
    topic: "固定数量的处理者",
    lead: "任务比人多，怎样分批完成又不漏掉最后一份结果？",
    rows: [["分发","多个处理者从同一入口取任务，每个数只交给一个人，平方后再发回。"],["收尾","改为 1、2、4，结果顺序可能变，等所有发送者结束再关闭出口，平方和始终是 21。"]],
    edit: ["1, 2, 3","1, 2, 4","21"],
    requires: ["go-focus-pipeline","go-focus-context-cancel"],
    url: "https://go.dev/blog/pipelines"
  },
  "go-focus-request": {
    heading: "拆开方法、路径和参数",
    opening: "在内存里构造一条请求，读出方法、路径和查询参数。",
    topic: "一条请求",
    lead: "翻到下一页，地址里的哪部分会变？",
    rows: [["定位资源","方法表示要做的事，路径指向资源。这里用 httptest 在内存里构造请求。"],["定位页数","把 page 改成 10，读出的参数是文字 10，路径仍然是 /books。"]],
    edit: ["\tr := httptest.NewRequest(\"GET\", \"/books?page=2\", nil)","\tr := httptest.NewRequest(\"GET\", \"/books?page=10\", nil)","GET /books 10"],
    requires: ["go-31"],
    url: "https://pkg.go.dev/net/http/httptest#NewRequest"
  },
  "go-29": {
    heading: "用记录器接住响应",
    opening: "用 httptest 调用处理函数，分开检查一次请求的状态码和响应正文。",
    topic: "读取处理结果",
    lead: "没有启动服务器，怎样知道请求会收到什么答复？",
    rows: [["模拟请求","把请求和记录器交给处理函数。它往记录器写响应，我们再看状态码和正文。"],["换方法","只把请求端改成 PUT，处理函数仍只允许 GET，于是返回 405 并写出不支持的原因。"]],
    edit: ["httptest.NewRequest(http.MethodGet","httptest.NewRequest(http.MethodPut","405 方法不支持"],
    requires: ["go-focus-request","go-focus-writer"],
    url: "https://pkg.go.dev/net/http/httptest#NewRecorder"
  },
  "go-focus-decode": {
    heading: "检查下一次解码的结果",
    opening: "用两次 Decode 判断输入是否恰好包含一份合法的整数。",
    topic: "确认读到末尾",
    lead: "成功读到了 25，就能断定输入只有这个数吗？",
    rows: [["再读一次","若第二次还能读出 30，就说明后面还有另一份数据。"],["只留 25","第二次读到 io.EOF 才符合要求，布尔结果由 false 变为 true。"]],
    edit: ["\td := json.NewDecoder(strings.NewReader(\"25 30\"))","\td := json.NewDecoder(strings.NewReader(\"25\"))","25 true"],
    requires: ["go-focus-json","go-focus-reader-eof"],
    url: "https://pkg.go.dev/encoding/json#Decoder.Decode"
  },
  "go-30": {
    heading: "区分格式与取值范围",
    opening: "给接收学习时长的接口加上格式检查和数值检查，用错误响应说明失败原因。",
    topic: "两道检查",
    lead: "JSON 格式完全正确，为什么还可能返回 400？",
    rows: [["先看结构","检查方法和正文大小，解码字段，确认后面没有第二份 JSON。"],["再看数值","换成 −2，仍能解码成整数，却没有通过正分钟检查，响应明确指出 bad minutes。"]],
    edit: ["\"minutes\":25","\"minutes\":-2","400 bad minutes"],
    requires: ["go-29","go-focus-decode"],
    url: "https://pkg.go.dev/encoding/json#Decoder.DisallowUnknownFields"
  },
  "go-36": {
    heading: "只在校验通过后更新总数",
    opening: "把前面学过的校验、JSON、互斥锁和 HTTP 串成一份学习记录服务：先用 httptest 验证 POST/GET，再认识 --serve 如何启动真实本地接口。",
    topic: "从写入到查询",
    lead: "提交两条记录后，怎样证明被拒绝的那一条没有改变总数？",
    rows: [["同一份数据","两个 POST 和最后的 GET 都交给同一个 Store。25 被接受，−1 被拒绝，所以查到 25。"],["重新提交","把 −1 改成 5 后两次都返回 201，查询读到 30。锁保护的是读写总数，不用一直锁到响应写完。"]],
    edit: ["\"minutes\":-1","\"minutes\":5","201\n201\n{\"total\":30}"],
    requires: ["go-30","go-28","go-34"],
    url: "https://pkg.go.dev/net/http#Handler"
  }
};
