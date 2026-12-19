// Each explanation follows the actual lesson example. Variations change one named
// part of that program so the learner can compare results without a new setup.
export default {
  J01: {
    expectedOutput: '姓名：小禾\n正在学习：Java\n',
    paragraphs: [
      '先读第一行。括号里的 "姓名：林川" 是一段文字，Java 把它叫作字符串。println 把这段文字显示到屏幕上，然后换行。所以“正在学习：Java”会从下一行开始。两边的英文双引号只标出文字的范围，不会显示出来。',
      '这里每条语句做一件事。程序按从上到下的顺序执行，交换上面的两条语句，学习方向就会排在姓名前面。每条语句都用英文分号结束，分号放在右圆括号后面。',
      '如果名片没显示出来，先看第一条错误信息里的行号。对照开头的写法，依次检查 System 的大小写、成对的英文双引号、圆括号和最后的分号。提示在下一行开头时，也看看上一条语句有没有写完。'
    ],
    walkthrough: ['第一条显示姓名，println 输出后换行。', '第二条接着显示学习方向。双引号圈住文字，分号结束语句。'],
    variation: { from: '姓名：小禾', to: '姓名：小林', output: '姓名：小林\n正在学习：Java\n', explanation: '只改第一行引号里的姓名，第二行仍显示正在学习：Java。' }
  },
  J02: {
    expectedOutput: '早上好！\n今天也来写代码。\n',
    paragraphs: [
      '要输出两行文字，可以写两条 println，每条负责一行。',
      '这里的语句从上到下执行。交换两条完整语句，结果的两行也会交换。',
      'println 会在输出后换行。代码里留空行只是排版，想输出空行可以单独写 println()。'
    ],
    walkthrough: ['先执行第一条 println，第一行出现“早上好！”。这条语句结束后，输出位置已经换到第二行。', '再执行第二条 println，把“今天也来写代码。”放在第二行。两句话的先后由语句位置决定。'],
    variation: { from: 'System.out.println("早上好！");\nSystem.out.println("今天也来写代码。");', to: 'System.out.println("今天也来写代码。");\nSystem.out.println("早上好！");', output: '今天也来写代码。\n早上好！\n', explanation: '把两条完整语句交换位置后，输出的两行也交换先后。每条 println 仍在显示完自己的文字后换行，可以直接核对书写顺序与执行顺序。' }
  },
  J03: {
    expectedOutput: '我会根据提示修改代码。\n',
    paragraphs: [
      "报错先看行号，再检查附近的语句。",
      "Java 区分大小写。System 的 S 要大写，括号、引号和分号用英文符号。",
      "提示缺分号时也检查上一行末尾。",
      "每次改一处再运行，便于确认原因。"
    ],
    walkthrough: ['正确示例的 System 首字母为大写，文字两边各有一个英文双引号，右括号后有分号。先用这三处对照自己的代码。', '如果提示缺少分号，就先只补分号再运行。把多处一起改掉，反而不容易知道是哪一处起了作用。'],
    variation: { from: '我会根据提示修改代码。', to: '我能输出中文，和中文标点！', output: '我能输出中文，和中文标点！\n', explanation: '引号里的中文和中文标点可以正常显示。需要按 Java 语法书写的是包住文字的英文双引号、英文括号和分号。' }
  },
  J04: {
    expectedOutput: '姓名：阿青\n方向：编程\n状态：出发\n',
    paragraphs: [
      "先列出要显示的姓名、方向和状态。",
      "一行内容写一条 println，按输出顺序排列。",
      "改某一栏时只动对应引号里的文字，运行后逐行核对。"
    ],
    walkthrough: ['这张名片有三行，所以顺次写三条 println。第一条负责姓名，第二条负责方向，第三条负责状态。', '每一条语句都完整地包住自己的文字。想改其中一栏，只需找对应那行的引号内容。'],
    variation: { from: '方向：编程', to: '方向：Java', output: '姓名：阿青\n方向：Java\n状态：出发\n', explanation: '只改第二条语句里的方向，姓名和状态仍各自按原来的代码输出。这能帮助你把一份输出拆成几个明确的小任务。' }
  },
  J05: {
    expectedOutput: '12\n',
    paragraphs: [
      '在程序里，页数会变，名字可以一直用 pages。像这样有名字、能存放某一类值的位置，叫变量。这里挑的类型是 int，它用来存整数。',
      '告诉 Java“我要用一个叫 pages 的整数变量”，叫声明。第一次给它一个值，叫初始化。可以先写 int pages;，再写 pages = 12;，也可以把这两步合成开头的一行。',
      '去掉双引号，程序就会查找这个名字。把页数从 12 改成 20，println(pages) 会跟着显示 20，println("pages") 显示的仍是 pages。',
      "查找名字时还会区分大小写。声明的是 pages，使用时也要写小写的 p。"
    ],
    walkthrough: ['执行 int pages = 12 时，创建名为 pages 的整数变量，并把 12 存进去。以后读 pages，就能取得当前保存的数字。', 'println(pages) 先取到 12，再把 12 显示出来。这里没有给 pages 加引号，因为这次要读取变量。'],
    variation: { from: 'System.out.println(pages);', to: 'System.out.println("pages");', output: 'pages\n', explanation: '加上双引号后，括号里就是一段固定文字，结果显示 pages 这五个字母。拿掉引号，才会使用变量保存的 12。' }
  },
  J06: {
    expectedOutput: '你好，小禾\n',
    paragraphs: [
      '存页数用 int，存姓名用 String。String 表示字符串类型，开头的 S 要大写。在双引号里写下姓名，等号会把这段文字交给左边的变量。',
      '"你好，" + name 里的加号做的是拼接：先取出 name 里的文字，再接到逗号后面。把 name 一起放进引号，程序就会照原样显示这四个字母。',
      '如果问候和落款都要用到同一个人名，两处都写 name。改掉开头存入的姓名，重新运行，问候和落款就一起变了。'
    ],
    walkthrough: ['String name = "小禾" 先保存姓名。String 表示这里存的是一段文字，name 是给这份数据起的名字。', '遇到 "你好，" + name，先取出姓名，再与前面的问候连接，得到“你好，小禾”，最后才执行输出。'],
    variation: { from: 'String name = "小禾";', to: 'String name = "阿青";', output: '你好，阿青\n', explanation: '问候的写法没有变化，只把姓名换为阿青，输出就能向另一位同学问好。这是用变量复用同一段处理方式。' }
  },
  J07: {
    expectedOutput: '2\n5\n',
    paragraphs: [
      "给已有的变量再存一次值，叫重新赋值。count 先存 2，再存 5，下一次使用 count 就读到 5。",
      "第一次写 int count = 2; 是声明一个变量并给它初值。后来写 count = 5; 是更新它。在同一对大括号里，第二次给 count 存数时直接写变量名就好，再写 int 就成了重复声明。",
      "把 println(count) 放在更新之前，会看到原来的 2；放在更新之后，会看到 5。已经显示的那一行会留在屏幕上。",
      "在 count = count + 3; 里，先把右边的 count 换成它现在的值 2，算出 5，再把 5 写回左边的 count。"
    ],
    walkthrough: ['第一条赋值把 count 设为 2，所以第一次输出得到 2。', '执行 count = 5 时，count 保存的值改为 5。第二次输出发生在更新之后，因此得到 5，已经显示的第一行不会被改写。'],
    variation: { from: 'count = 5;', to: 'count = count + 3;', output: '2\n5\n', explanation: '先读取旧值 2，算出 2 + 3 = 5，再把 5 存回 count。赋值号右边先计算，左边再接收，因此变量可以在原值基础上更新。' }
  },
  J08: {
    expectedOutput: '12\n',
    paragraphs: [
      "数字换成变量名，算式照样成立。把 7 存进 books，把 2 存进 size，写 books / size 就能算出装满的盒数。",
      "Java 里用星号 * 表示乘法。如果一盒的单价是 price，买了 count 盒，那么 int total = price * count; 就把总价存进了 total。",
      "+ 和 - 分别做加减，* 做乘法。两边都是整数时，用 / 求整数商，去掉小数部分；用 % 求余数。比如 7 / 2 得到 3，能装满 3 盒；7 % 2 得到 1，还剩 1 本。做这两种整数运算时，除数都要避开 0。",
      "先乘除，后加减，取余和乘除同一级。所以 2 + 3 * 4 先算 3 * 4，得到 12，再加 2 得到 14。想让加法先算，就用英文括号把它括起来：(2 + 3) * 4 得到 20。"
    ],
    walkthrough: ['price 保存单价 3，quantity 保存数量 4。它们的名字让计算所用的两份数据有明确含义。', '计算 total 时，先读取两个变量，再做 3 × 4，得到 12 并存入 total。最后输出的是 total 当前的值 12。'],
    variation: { from: 'int quantity = 4;', to: 'int quantity = 5;', output: '15\n', explanation: '把数量换成 5，总价重新按 3 × 5 算出 15。可以先手算，再运行核对，检查自己是否理解了变量怎样进入算式。' }
  },
  'J03-1': {
    compact: true,
    guidedExample: true,
    expectedOutput: '3:120\n360:3000000000\n26.5:88.25\nA:true\n',
    paragraphs: [
      '记人数通常用 int。若数值很小，还有两种整数可选：byte 能存 −128 到 127，short 能存 −32768 到 32767。比如 120 间教室，这三种类型都装得下。',
      'int 的范围是 −2³¹ 到 2³¹ − 1，最大约 21 亿。访问量达到 30 亿时，可以写 long visits = 3000000000L;。long 的范围更大，从 −2⁶³ 到 2⁶³ − 1。末尾大写的 L 告诉编译器把这个数当作 long 来读。',
      '要记 26.5 度，可以写 double temperature = 26.5;。Java 默认把这样的带小数点的数当作 double。要直接写一个 float 值，可以在末尾加 F，写成 26.5F。',
      '这两种类型都叫浮点数。float 大约能保留 7 位有效数字，最大约 3.4×10³⁸；double 大约能保留 16 位，最大约 1.8×10³⁰⁸。平时计算小数，用 double 更容易保留细微差别。',
      '等级只用一个英文字母，写成 char grade = \'A\';，这里用英文单引号。开放状态用 boolean，值只有 true（真）和 false（假），两边都不用加引号。'
    ],
    walkthrough: ['byte、short、int、long 都存整数，只是范围不同。这里用 byte 存等级 3、short 存房间数 120、int 存人数 360；访问量 3000000000 超过 int 的上限，所以写 long visits = 3000000000L;。类型后面是变量名，等号右边是初始值。', '温度 26.5F 用 float 保存，F 不能漏；平均分 88.25 用 double 保存，通常不必写后缀。等级字母写成 char grade = \'A\';，用单引号；开关状态写成 boolean open = true;，true 不加引号。', '输出从上往下执行。level + ":" + rooms 中的冒号是文字，+ 把两边的值连接起来，第一行得到 3:120，而不是把两个数相加。其余三行同理，最后得到 A:true。'],
    variation: { from: 'boolean open = true;', to: 'boolean open = false;', output: '3:120\n360:3000000000\n26.5:88.25\nA:false\n', explanation: '活动改成关闭状态后，只需把 open 设为 false。最后一行相应变为 A:false，其余数据仍由各自的变量提供。' }
  },
  'J03-2': {
    compact: true,
    guidedExample: true,
    expectedOutput: '2.0\n2.5\n2.0\n4000000000\n',
    paragraphs: [
      "斜杠 / 两边都是整数时，商只取整数部分。5 / 2 得 2，−5 除以 2 得 −2。把 5 / 2 的结果存进 double，存进去的是已经算好的 2，写成小数就是 2.0。",
      "设 total 是整数 5，count 是整数 2。写 (double) total / count，就先把 total 的值转成 5.0。除法看到一边是 double，也把另一边当作 2.0 来算，结果就是 2.5。",
      "加法和乘法也需要看参与计算的两个数。担心两个 int 相加会超出范围时，写数值可以用 2_000_000_000L + 2_000_000_000。若是两个变量相加，就写 (long) a + b。两种写法都让加法这一步按 long 来算。",
      "两个 short 相加时，Java 先把这两个值当作 int 来算。这叫数值提升。byte 和 char 也有同样的规则，所以两个小整数相加的结果通常是 int。",
      "例如算人均页数，人数为 0 时可以直接显示“暂无读者”。换成浮点除法虽然能继续算，得到的无穷或 NaN 也没有人均页数的意义。"
    ],
    walkthrough: ['total 和 count 都是 int，所以 first 右边的 5 / 2 先按整数除法得到 2，再存进 double，显示为 2.0。接收结果的变量能存小数，不代表前面的除法就会保留小数。', 'second 先把 total 转成 double，实际按 5.0 / 2 计算，得到 2.5。third 则先算括号里的 5 / 2，得到 2，再转成 2.0。区别只在转换的时机：运算前转换，才能保住这次除法的小数。', '最后一条加法的数值都带 L，两个二十亿按 long 相加，得到 4000000000。如果删掉两个 L，加法会先按 int 运算并溢出；事后再把结果存进 long，也恢复不了正确值。下一步请自己修复这样的加法。'],
    variation: { from: 'int total = 5;', to: 'int total = 7;', output: '3.0\n3.5\n3.0\n4000000000\n', explanation: '总数改为 7 后，整数除法先得到 3，浮点除法得到 3.5。first、second、third 依次显示 3.0、3.5、3.0，可以再次核对转换的位置。' }
  },
  'J03-3': {
    compact: true,
    guidedExample: true,
    expectedOutput: '120\n89\n-126\nfalse\n',
    paragraphs: [
      '已经有 int items = 120;，接下来直接写 long total = items; 就行。long 能精确表示每一个 int 值，Java 会自动完成这次转换，total 里仍然是 120。',
      '读 (int) 89.9，可以理解为“取这个数的整数部分”。对这里落在 int 范围内的数，去掉小数点和后面的数字就行。89.9 变 89，−89.9 变 −89，这叫向零截断。',
      'byte 从 −128 数到 127，一共有 256 个位置。把整数转成 byte 时，从 127 再往上走就回到 −128。于是 128 变 −128，129 变 −127，130 变 −126。想原样保存人数，先确认它在范围内，或者直接用 int。',
      '在十进制里，写有限位小数只能近似表示三分之一。在二进制里，0.1 和 0.2 也有同样的问题。用 double 算 0.1 + 0.2，打印出 0.30000000000000004，和直接写下的 0.3 用 == 比较，结果是 false。'
    ],
    walkthrough: ['long expanded = items; 把 int 的 120 放进 long。这次目标类型能准确保存原值，不必写括号转换，第一行仍然是 120。', 'int truncated = (int) score; 明确要求把 89.9 转成 int。它直接去掉小数部分，得到 89，不会四舍五入成 90；负数也朝零截断，例如 -12.8 会变成 -12。', '130 比 byte 上限 127 大。强制转成 byte 只保留最低的 8 位，130 的二进制为 10000010，按有符号 byte 解释就是 -126。因此能强制转换，不代表转换后数值仍正确。', 'double 不能精确保存这里的 0.1 和 0.2，相加后通常显示为 0.30000000000000004。== 检查两边是否完全相等，所以最后输出 false。判断小数接近与否通常要允许误差；金额等需要十进制精确计算的情况，会在后续学习专门的处理方式。'],
    variation: { from: 'double score = 89.9;', to: 'double score = -89.9;', output: '120\n-89\n-126\nfalse\n', explanation: '只把待转换分数改成负数，第二行变为 -89。沿着数轴看，它向零靠近，这能帮助你区别截去小数与向下取整。' }
  },
  'J05-1': {
    expectedOutput: '成年票\n请核对证件\n判断完成\n',
    paragraphs: [
      "读 age >= 18 时，可以在心里问一句“年龄满 18 岁了吗？”程序的答案只有两种：true 表示是，false 表示否。因为符号里带了等号，刚满 18 岁也算。",
      "一起看这句：if (age >= 18) { price = 30; } else { price = 15; }。假设已经声明了 int price;，条件为真就把票价设成 30，否则设成 15。一次只选一个价格。",
      "大括号圈起来的几条语句合称代码块。把打印票价的语句放到这两个代码块后面，买哪种票都会打印。放在第一对大括号里，就只有买成年票时才打印。",
      "检查票价时，选 17、18、19 三个年龄。它们刚好落在分界线的左边、线上和右边。按上面的定价，应该依次得到 15、30、30。"
    ],
    walkthrough: ['age 保存 18。先计算 age >= 18，等号包括正好 18 岁的情况，因此 adult 收到 true。', 'if (adult) 的条件成立，进入紧随其后的大括号，依次输出成年票、请核对证件。else 这一段被跳过。', '执行到整段 if/else 后面的语句，继续显示判断完成。它处在分支外，因此无论刚才选哪条路都会执行。'],
    variation: { from: 'int age = 18;', to: 'int age = 17;', output: '未成年票\n判断完成\n', explanation: '17 没达到 18，adult 变成 false，转而执行 else 里的输出。放在整个判断外面的“判断完成”依然会出现。' }
  },
  'J05-2': {
    expectedOutput: '达标\nfalse\n',
    paragraphs: [
      "把 if、else if、else 连在一起，就能从几种结果中选一种。程序先看第一项，不成立就往下看。如果前面都没选中，才轮到最后的 else。",
      "95 分既满足“至少 60”，也满足“至少 90”。我们希望它评为优秀，就把 90 这档放在前面。若先写 score >= 60，95 分就会在“达标”这里停下。",
      "比较数字大小用 <、<=、>、>=，判断相等和不相等用 == 和 !=。这些比较都能得到真假值。单个 = 用来赋值。第 9 章会用 equals 来比较字符串内容。",
      "判断人数 n 大于 0，并且平均分达标，可以写 n > 0 && sum / n >= 60。n 是 0 时，左边已经是 false，两边就不可能同时成立。程序到这里停下，右边的除法一次也没做。",
      "像这样，一边就能决定结果，另一边直接跳过，叫短路。&& 遇到 false 就停；|| 表示“或者”，遇到 true 就停。! 表示“不是”，例如 !paid 是“还没付款”。"
    ],
    walkthrough: ['score 保存 85，先检查 >= 90，不成立，再检查 >= 60，成立，选择达标分支。执行后离开这条分支链。', '接着计算 count != 0 && 100 / count > 80。count 为 0，左边的 count != 0 已经为 false。', '&& 要求两边都成立，左边失败就能确定整项为 false，所以不会执行右边的除法。highAverage 收到 false，最后显示它。'],
    variation: { from: 'int score = 85;', to: 'int score = 95;', output: '优秀\nfalse\n', explanation: '95 在第一个条件就满足优秀，因此跳过后面的达标分支。第二行仍取决于 count，继续得到 false。' }
  },
  'J05-3': {
    expectedOutput: '休息日\n',
    paragraphs: [
      "switch 先算出括号里的值，再去找匹配的 case。比如 day 是 6，就去找写有 6 的那一行，得到“休息日”。前面按成绩范围分类适合用 if，这里按固定编号分类，用 switch 看起来更直观。",
      "要把名称记下来，先写 String kind = switch (day) {，接上表中的三条规则，最后用 }; 收尾。每次只走选中的箭头分支，箭头右边的值就是要存进 kind 的文字。",
      "如果要先做几步计算，箭头右边就换成一个代码块。比如 case 6, 7 -> { String label = \"休息日\"; yield label; }。读到 yield label;，就把 label 的值交给整个 switch，最后存进 kind。",
      "day 如果是 8，前两条都选不中，就走 default。这一次，接收结果的变量 kind 里就存着“无效编号”。"
    ],
    walkthrough: ['switch 先读 day 的 6，再找到 case 6, 7，进入对应的大括号。其他编号的分支跳过。', '分支里先给 label 保存休息日，再由 yield label 把这份文字交给整个 switch 表达式。', 'kind 接收 switch 算出的休息日，最后 println(kind) 显示它。可以沿“编号、匹配分支、分支结果、kind”这条顺序阅读。'],
    variation: { from: 'int day = 6;', to: 'int day = 9;', output: '无效编号\n', explanation: '9 与前面的 case 都不匹配，于是选择 default。kind 这次收到“无效编号”，程序仍有明确结果。' }
  },
  'J06-1': {
    expectedOutput: '加入：1\n加入：2\n加入：3\n加入：4\n总和：10\n结束时：5\n至少一次：1\n',
    paragraphs: [
      "先让 number 等于 1。读到 while (number <= 4) 时，程序先比较 1 和 4。条件成立，才进入大括号。如果一开始 number 就是 5，里面的语句一次也不会执行。",
      "用 sum 记住已经加过的数的总和。开始时一个数也没加，所以在 while 前面写 int sum = 0;。如果放进循环里，每一轮都会把上次的计算结果清零。",
      "循环体里先写 sum = sum + number;，再写 number++;。加完 4，sum 变成 10，number 变成 5。回到循环头时 5 <= 4 为假，所以 5 只参加了判断，没参加求和。",
      "假如要让用户至少试一次，再决定要不要重试，可以把判断放在后面。例如 int attempts = 0; do { attempts++; } while (false); 这里的 attempts++ 把尝试次数加 1。执行后才看条件，虽然条件是 false，次数仍是 1。"
    ],
    walkthrough: ['开始时 sum 为 0、number 为 1。检查 1 <= 4 成立，进入第一轮。sum += number 算出 0 + 1，sum 变成 1，随后 number++ 使 number 变成 2。', '第二轮加入 2，总和变成 3。第三轮加入 3，总和变成 6。第四轮加入 4，总和变成 10。每轮还打印本轮加入的数字。', '第四轮末尾 number 已经变成 5，再检查 5 <= 4 得到 false，循环结束。因此后面输出总和 10，以及结束时的 number 值 5。', 'do 块先将 attempts 从 0 加到 1，再检查 false。条件不成立，停止重复，最后输出“至少一次：1”。'],
    variation: { from: 'while (number <= 4)', to: 'while (number <= 2)', output: '加入：1\n加入：2\n总和：3\n结束时：3\n至少一次：1\n', explanation: '上限改为 2 后，只加入 1 和 2，总和是 3。第二轮末尾仍会把 number 增到 3，下一次判断才停止。' }
  },
  'J06-2': {
    expectedOutput: '12\n',
    paragraphs: [
      "想象自己正从左到右读这个 for。第一次先把 i 设为 1，再检查 1 <= 6。下一步就去执行大括号里的语句，等做完才回来执行 i++。所以第一轮用的是 1。",
      "要把这几个数加起来，和上节一样，在循环前写 int sum = 0;，在循环体里写 sum += i;。每次走到这句，才把当前的 i 算进去。",
      "这次约定：遇到 3 就跳过，遇到 6 就收工。把 if (i == 3) { continue; } 和 if (i == 6) { break; } 放在累加之前，看看这两句分别把程序带到哪儿。",
      "1 和 2 加进去了。走到 3，continue 直接去做 i++，下一轮是 4。加上 4 和 5，再走到 6，break 直接离开循环。真正加进去的是 1、2、4、5，总和为 12。"
    ],
    walkthrough: ['int i = 1 只在循环开始前执行一次。每轮先判断 i <= 6，通过才进入大括号，执行完这一轮后再做 i++。', 'i 为 1 时把 1 加入 sum，得到 1。i 为 2 时再加 2，得到 3。i 为 3 时执行 continue，跳过本轮的累加，再通过 i++ 进入下一轮。', 'i 为 4 时，sum 由 3 变成 7。i 为 5 时，再由 7 变成 12。i 为 6 时执行 break，立即离开整个循环，6 没有加入总和。', '最后 println 读取累计的 12。可以把实际加入的编号写成 1、2、4、5，手算一次就能核对结果。'],
    variation: { from: 'if (i == 3)', to: 'if (i == 4)', output: '11\n', explanation: '现在跳过 4，并在遇到 6 时结束。实际加入的编号变成 1、2、3、5，合计为 11，说明是否执行累加取决于本轮经过的分支。' }
  },
  'J06-3': {
    expectedOutput: '1,1 1,2 \n2,1 2,2 \n3,1 3,2 \n完成\n',
    paragraphs: [
      "看第一行：row 固定为 1，column 从 1 走到 2，于是依次得到 1,1 和 1,2。让这段小循环住在管行号的大循环里，就叫嵌套循环。",
      "第一次走出内层大括号时，只完成了第一行。接下来先换行，再由外层把 row 加到 2。轮到第二行，列号又从 1 开始。",
      "现在可以数了：外层有三行。每进一行，内层就从头走两次。六次打印坐标，三次整行换行，最后的“完成”放在两个循环外，只打印一次。",
      "要让一行的两个坐标挨着显示，内层用 System.out.print(...)。在内层右大括号之后、外层右大括号之前，单独写 System.out.println();，让下一行另起一行。"
    ],
    walkthrough: ['外层先令 row 为 1。内层 column 从 1 开始，依次用 print 显示 1,1 和 1,2，中间的空格来自文字 " "。', 'column 增加到 3 后超出 columns，内层结束。紧随其后的 println() 没有文字，只把输出位置移到下一行。', '外层把 row 增加到 2，内层重新从 column=1 开始，打印第二行。row 为 3 时重复同样过程，形成第三行。', 'row 增加到 4 时外层结束，再执行外面的 println，显示完成。三行各两项，一共是 6 个坐标。'],
    variation: { from: 'int columns = 2;', to: 'int columns = 1;', output: '1,1 \n2,1 \n3,1 \n完成\n', explanation: '每行只剩一列，外层仍然处理三行，所以一共出现三个坐标。用行数乘列数，可以先预测输出数量。' }
  },
  'J07-1': {
    expectedOutput: '12\n10\n22\n',
    paragraphs: [
      "我们已经在用方法了：println 把内容写到屏幕上。现在自己写一个名叫 area 的方法，把“宽乘高”这件事交给它。以后每算一块长方形，只要告诉它这次的宽和高。",
      "从 area 这个名字往右读，括号里是它需要的两个整数，分别叫 width 和 height。这两个接收输入的变量叫参数。再往左看，紧挨着 area 的 int 表示它会交回一个整数。",
      "调用 area(3, 4) 时，width 得到 3，height 得到 4。遇到 return，方法把乘积 12 交回去，这次调用就结束了。现在把原来那行里的 area(3, 4) 换成 12，剩下的是不是很熟悉？",
      "再算一块长方形：int second = area(2, 5);。这次的参数是新的一份，方法里临时存乘积的 result 也是新的一份。第二块面积是 10，先前保存的第一块面积仍然是 12。",
      "单独写 area(3, 4);，面积照样算过，只是结果没人接，屏幕上也没有字。想看到它，就把调用放进 println 的括号里。return 管交回，println 管显示。"
    ],
    walkthrough: ['从 main 进入 int first = area(3, 4)。first 先等待结果，程序带着 width=3、height=4 进入 area。', '在 area 中算 3 * 4 得到 12，return 将 12 交回。first 接收 12，程序继续执行下一行。', 'area(2, 5) 再次执行同样的步骤，把 10 交给 second。两个变量现在分别保存 12 和 10。', '最后三条 println 按顺序显示 12、10，再计算 12 + 10，显示 22。'],
    variation: { from: 'int first = area(3, 4);', to: 'int first = area(5, 4);', output: '20\n10\n30\n', explanation: '只把第一次传入的宽改为 5，first 变为 20，second 仍为 10，最终合计变成 30。同一个方法可以使用不同输入完成多次计算。' }
  },
  'J07-2': {
    expectedOutput: '3\n8\n3.0\n',
    paragraphs: [
      "画两个格子，左边写 number，右边写 value。调用 change(number) 时，先读出左边的 3，再把 3 写进右边。Java 传给方法的是值的副本，这叫值传递。",
      "方法里的 value = 99; 只擦掉右边的 3。等方法结束，右边这格用完了。回到 main，打印的是左边的 number，所以看到的还是 3。",
      "翻倍这件事，整数和小数都要用。可以在同一个类里分别写 twice(int value) 和 twice(double value)，让名字相同、参数列表不同的两个方法各自处理一种输入。这叫重载。",
      "调用 twice(4)，4 是 int，选整数版，结果是 8。调用 twice(1.5)，1.5 是 double，选小数版，结果是 3.0。编译时就能根据括号里的信息选好。"
    ],
    walkthrough: ['number 先保存 3。调用 change(number) 时，把这个 3 复制给参数 value，现在 number 和 value 是两个各自保存 3 的变量。', 'change 内把 value 改成 99，然后结束。main 里的 number 没有接到新的赋值，因此第一行仍显示 3。', '调用 twice(4) 时，4 的类型是 int，使用 int 参数的那一个方法，计算 4 * 2 得 8。调用 twice(1.5) 时使用 double 参数版本，计算得到 3.0。'],
    variation: { from: 'System.out.println(twice(4));', to: 'System.out.println(twice(4.0));', output: '3\n8.0\n3.0\n', explanation: '给 4 加上小数点后，它成为 double，因此选中小数版本，第二行显示 8.0。数值相近，传入类型却决定了重载选择。' }
  },
  'J07-3': {
    expectedOutput: '24\n9\n0\n',
    paragraphs: [
      "让 factorial 在自己的方法体里再调用 factorial，这就叫递归。读 return n * factorial(n - 1); 时，把它拆成两步：等小一号的阶乘算好，再乘上这一层的 n。",
      "什么时候不用再等呢？写 if (n == 0) { return 1; }。从 4 开始，依次去算 3、2、1、0 的阶乘。到 0 就拿到了第一个确定的答案，再从 1 的阶乘往回乘，正好就是表里的四步。",
      "这段程序用 int 装乘积，适合算 0 到 12 的阶乘。再多乘一个 13，结果就超出 int 的范围了。所以即使步骤都对，也要留意结果有多大。",
      "写 sum(int... values)，就能让调用者给出任意个整数。调用 sum(2, 3, 4)，方法里拿到那一排数。示例中的 for (int value : values) 可以念成“依次把每一格的数取出来，叫它 value”。",
      "每取一个数就执行 total += value;，依次得到 2、5、9。调用 sum() 时，拿到的是长度为 0 的数组，循环一次也不做，所以交回初值 0。"
    ],
    walkthrough: ['factorial(4) 等待下一层的答案，依次进入参数为 3、2、1、0 的调用。每次调用都有自己的 n。', 'n 为 0 的调用直接返回 1，结束继续向下调用。', '逐层返回时依次算出 1 × 1、2 × 1、3 × 2、4 × 6，得到第一行的 24。', 'sum(2,3,4) 让 total 依次变成 2、5、9，输出 9。sum() 没有数据可加，输出初始总和 0。'],
    variation: { from: 'System.out.println(factorial(4));', to: 'System.out.println(factorial(3));', output: '6\n9\n0\n', explanation: '从 3 开始时，递归少一层，结果为 3 × 2 × 1 = 6。结束条件仍是 n 为 0，两次 sum 调用也按原来的输入计算。' }
  },
  'J08-1': {
    expectedOutput: '3\n80\n95\n75\n0\n',
    paragraphs: [
      'int 表示每格放整数，[] 表示这些整数排在一个数组里。知道成绩就写 int[] scores = {80, 90, 70};。只知道有三次考试，也可以先写 int[] scores = new int[3];。两种写法都创建了长度固定的三格数组。',
      '只给出长度时，Java 帮你填好每一格的初值。int 数组里先是 0，boolean 数组里先是 false。用来存放对象引用的格子，初值是 null，意思是还没有指向任何对象。',
      '方括号里的位置编号叫下标。第一格的下标是 0，第三格的下标是 2。想把第三次成绩从 70 改成 75，写 scores[2] = 75;。再读 scores[2]，拿到的就是 75。',
      '对于已经创建好的数组，合法位置从 0 开始，到 scores.length - 1 为止。也就是说，i >= 0 并且 i < scores.length。空数组的长度是 0，连第一格也没有。',
      '写 int[] same = scores;，现在两个名字指向同一排成绩。接着写 same[1] = 95;，再读 scores[1] 也是 95。这里始终只有一排格子。'
    ],
    walkthrough: ['scores 保存三项成绩 [80, 90, 70]，length 为 3。下标从 0 开始，所以 scores[0] 是第一项 80，前两行依次显示 3、80。', 'scores[2] = 75 把第三项更新为 75。int[] same = scores 让两个名字访问同一份数组，随后 same[1] = 95 把第二项更新为 95。此时数组为 [80, 95, 75]。', '再读取 scores[1] 和 scores[2]，因此显示 95、75。new int[2] 则创建另一份长度为 2 的数组，两个位置的默认值都是 0，最后显示 0。'],
    variation: { from: 'same[1] = 95;', to: 'same[1] = 88;', output: '3\n80\n88\n75\n0\n', explanation: '通过 same 写入 88，scores 的第二项也显示 88。两个名字访问的是同一份内容，改动从哪一个名字进入都能被另一个看到。' }
  },
  'J08-2': {
    expectedOutput: '5\n420\n84.0\n',
    paragraphs: [
      "把两组成绩写成 int[][] groups = {{80, 90}, {70, 85, 95}};。外面的大括号装着两行，每行自己又是一个数组。这就是二维数组。排成两行不代表每行要一样长。",
      "外层用 row < groups.length，依次访问第 0 行和第 1 行。内层用 col < groups[row].length，第一行走两次，第二行走三次。若一直照第一行的长度走，就会漏掉 95。",
      "遍历就是让每一项都轮到一次。先在两个循环外面把 total 和 count 设成 0。每走到一个格子，就执行 total += groups[row][col]; 和 count++;。换组时保留已经记好的两笔数。",
      "有成绩时，写 (double) total / count，让除法从一开始就能算出小数。如果这次没人参加，count 是 0，可以直接显示“暂无成绩”，没有可计算的平均分。"
    ],
    walkthrough: ['row=0 选择第一组 [80, 90]。col=0 时加入 80，total 为 80、count 为 1。col=1 时再加 90，得到 total=170、count=2。', 'row=1 选择第二组 [70, 85, 95]，这组按自己的长度处理三项。total 依次变成 240、325、420，count 依次变成 3、4、5。', '全部处理后显示人数 5、总分 420，再用 (double) total / count 算 420.0 / 5，得到平均分 84.0。'],
    variation: { from: '{{80, 90}, {70, 85, 95}}', to: '{{80, 90}, {70, 85, 100}}', output: '5\n425\n85.0\n', explanation: '只把最后一项从 95 改为 100，人数仍为 5，总分增加到 425，平均分变成 85.0。按累计过程能直接说明这次变化。' }
  },
  'J08-3': {
    expectedOutput: '[7, 2, 5]\n[2, 5, 7]\n1\nfalse\n7\n',
    paragraphs: [
      "写 int[] sorted = Arrays.copyOf(original, original.length);。先看括号，第一项说从哪儿复制，第二项说新数组有多长。填入原数组的长度，就能把整数原样复制一份。",
      "Arrays.sort(sorted); 直接把 sorted 里的数从小到大排好。想看看整排内容，可以写 System.out.println(Arrays.toString(sorted));，这次会看到 [2, 5, 7]。",
      "现在找 5，写 Arrays.binarySearch(sorted, 5)，得到 1，也就是第二格的下标。这种找法叫二分查找，每回看中间的数，决定该往左找还是往右找。找不到时结果是负数。",
      "Arrays.equals(original, sorted) 要看长度，还要逐个位置比较。两份数组虽然都有 2、5、7，第一项却一个是 7、一个是 2，所以结果是 false。"
    ],
    walkthrough: ['original 为 [7, 2, 5]。copyOf 创建独立的 sorted，开始时内容相同。sort 调整 sorted 后，original 仍是 [7, 2, 5]，sorted 成为 [2, 5, 7]。', 'binarySearch 在已排序的 sorted 中找 5，5 位于第二项，下标为 1。equals 再逐项比较两份数组，第一项就不同，所以显示 false。', '把 sorted[0] 改成 99，只改变副本。最后从 original[0] 读到的仍是 7，表明这次复制后的两份整数数组可以各自修改。'],
    variation: { from: 'Arrays.binarySearch(sorted, 5)', to: 'Arrays.binarySearch(sorted, 7)', output: '[7, 2, 5]\n[2, 5, 7]\n2\nfalse\n7\n', explanation: '在 [2,5,7] 里查找 7，它位于第三个位置，所以下标是 2。先按从零编号的方式写出位置，再核对搜索结果。' }
  },
  'J09-1': {
    expectedOutput: 'false\ntrue\nJava 学习\nJava\nJava 练习\ntrue\n',
    paragraphs: [
      '用户输入了课程名 value，想知道他选的是不是 Java，可以写 "Java".equals(value)。只要文字逐个相同，结果就是 true，至于这段文字是怎么创建的，并不影响比较。',
      '设 String text = " Java 学习 ";。写 text.strip() 会得到去掉首尾空白的 "Java 学习"。原字符串本身不会被改动，这就是“不可变”。要接着用整理后的内容，可以写 text = text.strip();。',
      '整理好的 "Java 学习" 里，J 在下标 0，最后一个 a 在下标 3。写 text.substring(0, 4)，从 0 开始，到 4 的前面停，取出的正好是 "Java"。',
      '想问有没有某段文字，用 text.contains("学习")。想知道它从哪儿开始，用 text.indexOf("学习")，得到第一次出现的位置 5。找不到时结果是 −1，先判断是否找到，再用它截取。'
    ],
    walkthrough: ['a 和 b 指向不同对象，但都保存 Java。a == b 检查对象是否同一个，得到 false；a.equals(b) 检查文字内容，得到 true。', 'text 原有首尾空格。text = text.strip() 接收整理后的 Java 学习。substring(0, 4) 取下标 0、1、2、3 的四个字母，显示 Java。', 'replace 产生 Java 练习并立即输出，text 没有接收这个新结果，仍保存 Java 学习。contains("Java") 检查原有内容包含 Java，最后显示 true。'],
    variation: { from: 'text.substring(0, 4)', to: 'text.substring(0, 2)', output: 'false\ntrue\nJava 学习\nJa\nJava 练习\ntrue\n', explanation: '终点改为 2 后，只取下标 0 和 1 的 J、a，第四行显示 Ja。右边界不包含在结果里，可以用终点减起点检查这段长度。' }
  },
  'J09-2': {
    expectedOutput: '已学 3 项：变量、循环、数组\n',
    paragraphs: [
      "用 StringBuilder report = new StringBuilder(); 准备一份空草稿。report.append(\"变量\"); 就是在草稿末尾写下“变量”。后面继续 append，新文字会跟在原来的内容后面。",
      "顿号应该落在两项之间。给第一项也加，开头就会多一个；每写完一项就加，结尾又会多一个。让下一项负责带来它前面的顿号，正好两头都干净。",
      "数组从下标 0 开始，第二项起就满足 i > 0。所以循环里先写 if (i > 0) { report.append(\"、\"); }，然后每轮都执行 report.append(topics[i]);。",
      "最后把数量和主题放进模板：String.format(\"已学 %d 项：%s\", topics.length, report.toString())。%d 先填整数 3，%s 再填刚刚拼好的文字，得到“已学 3 项：变量、循环、数组”。"
    ],
    walkthrough: ['report 开始为空，长度为 0。第一轮不加顿号，直接 append 变量，内容成为变量。', '第二轮下标为 1，先 append 顿号，再 append 循环，成为变量、循环。第三轮按同样规则接上数组，得到完整主题串。', 'topics.length 得到 3，对应格式中的 %d。report.toString() 取得主题文字，对应 %s，两份内容按顺序填好，最后显示一行报告。'],
    variation: { from: '{"变量", "循环", "数组"}', to: '{"变量", "循环"}', output: '已学 2 项：变量、循环\n', explanation: '删去第三个主题后，循环只执行两轮。项数由数组长度取得，因此会自动显示 2，主题之间仍只有一个顿号。' }
  },
  'J09-3': {
    expectedOutput: '3\n2\n5\ntrue\n',
    paragraphs: [
      "把 Java 字符串的下标画成一排格子，每格放一个 char，叫一个 UTF-16 代码单元。A 用第 0 格，😀 要合用第 1 和第 2 格。length() 数的是格子，所以一共有 3 格。",
      "换个问题：这里用了几个 Unicode 编号？A 对应 U+0041，😀 对应 U+1F600，各有一个编号。按这种单位数就叫数码点，用 text.codePointCount(0, text.length()) 得到 2。",
      "要发给另一台电脑，先按约定把文字变成字节，这一步叫编码。选 UTF-8，A 占 1 字节，😀 占 4 字节。如果接口限制发送大小，就该拿总共的 5 字节去比较。",
      "接收方按照同一套规则把字节还原成文字，叫解码。new String(bytes, StandardCharsets.UTF_8) 就是在说“请按 UTF-8 读这份字节”。拿还原的结果和原文做 equals 比较，本例得到 true。"
    ],
    walkthrough: ['text 保存 A😀。length() 按 Java 内部的 UTF-16 位置计数，A 用 1 个位置，表情用 2 个，因此 units 为 3。', 'codePointCount 按 Unicode 编号数这一段内容，A 与这个表情各算 1 个，所以 points 为 2。不同计数方式处理的是同一段文字。', '按 UTF-8 转成字节时，A 占 1 字节、表情占 4 字节，共 5 字节。再按同一编码还原，equals 核对与原文相同，显示 true。'],
    variation: { from: 'String text = "A😀";', to: 'String text = "A中";', output: '2\n2\n4\ntrue\n', explanation: '换成 A中 后，两者各占一个 UTF-16 代码单元，因此前两行都是 2。UTF-8 中 A 占 1 字节，中占 3 字节，第三行为 4，往返还原后仍相等。' }
  },
  'J10-1': {
    paragraphs: [
      "先看示例末尾的 class Student。String name; 表示这一栏放姓名，int score; 表示另一栏放整数分数。直接写在类里的这些变量叫字段。再登记一名同学，他会有自己的一份姓名和分数。",
      "回到 main，看 Student student = new Student();。先做等号右边的事：new 创建一个学生对象。再做左边的事：让变量 student 记住怎样找到这名学生。",
      "变量里保存的、能找到对象的值叫引用。可以画一支箭头：student → 小禾。读到 student.score = 86; 时，沿着箭头找到小禾，在她的 score 栏填入 86。",
      "report 的做法是把姓名和分数拼成一句话。谁来调用，就读谁的那一行。这种要通过具体对象来调用的方法叫实例方法。student.report() 交回文字，再由外面的 println 显示出来。",
      "只把 student.score 改成 90，再调用一次 report()，这次得到“小禾的成绩：90”。方法的写法没变，读到的字段是新的。"
    ],
    walkthrough: ['程序从 main 开始，new Student() 创建一份学生对象，student 指向它。', 'student.name = "小禾" 存好姓名，student.score = 86 存好成绩。两项数据都属于刚创建的同一个学生。', '调用 student.report() 后进入 report，读取小禾和 86，拼出介绍并 return。', 'println 接到这份文字后，结果区才显示“小禾的成绩：86”。改动成绩再运行，就能看到同一条介绍规则使用了新的数据。'],
    variation: { from: 'student.score = 86;', to: 'student.score = 92;', output: '小禾的成绩：92\n', explanation: '只更新这个学生的成绩，report 读取到的新值就是 92。生成介绍的规则仍能复用，不需要再写一套输出逻辑。' }
  },
  'J10-2': {
    paragraphs: [
      "写一个接收书名的构造方法：Book(String title) { this.title = title; }。它和类同名，前面不写任何返回类型。构造方法也常叫构造器。",
      "执行 Book named = new Book(\"小河\"); 时，Java 创建一本新书，调用接收 String 的构造器。等书名填好，named 就能找到这本书了。",
      "看 this.title = title;，先从右往左读：从参数 title 拿到“小河”，把它存进这本新书的字段 this.title。两个 title 各有分工。",
      "没给书名时，也想沿用刚才的填写方法。再写一个 Book() { this(\"未命名\"); }。这里 this(...) 让同一个对象转去调用接收书名的构造器，跟用 this.title 找字段是两种用法。",
      "试着只保留 Book(String title)。这时 new Book(\"小河\") 仍可用，new Book() 却找不到对应的构造器。希望两种写法都成立，就把刚才的 Book() 也写上。"
    ],
    walkthrough: ['new Book("小河") 选择接收 String 的构造方法，参数 title 收到小河。', '执行 this.title = title，把小河存进新书自己的字段。构造完成，named 指向这本书。', 'new Book() 进入无参构造，再通过 this("未命名") 调用另一个构造，把未命名存进第二本书。', '两个 println 各读一本书的字段，分别显示小河、未命名。第二次创建得到的是另外一份对象数据。'],
    variation: { from: 'Book named = new Book("小河");', to: 'Book named = new Book("远山");', output: '远山\n未命名\n', explanation: '第一次创建时换一个参数，第一本书就保存远山。第二次仍走无参入口，继续使用默认标题，说明每个对象各自完成初始化。' }
  },
  'J10-3': {
    paragraphs: [
      "把变量名写在左边，每次遇到 new 就在右边另画一个方框，框里填上书名。为方便追踪，把第一本书叫甲，第二本叫乙。甲、乙只用来标图，和书名无关。",
      "Book first = new Book(\"旧标题\"); 画出 first → 甲。执行 Book alias = first;，再画一根 alias → 甲。现在有两根箭头、一本书，alias 就是这本书的另一个名字。",
      "看等号左边。alias.title = \"新标题\"; 改的是甲的书名，所以 first 也看得到。alias = new Book(\"另一本\"); 改的则是 alias 这根箭头。它移向乙，first 仍然指向已经改过名的甲。",
      "现在回到表格的第一行，alias 还指向甲。示例程序在这一步调用 rename(alias)。刚进入方法，参数 book 得到一份相同的引用。这时 first、alias、book 三根箭头都指向甲。",
      "rename 里的 book.title = \"新标题\"; 修改甲。接着调用 replace，新的参数 book 也先指向甲，但 book = new Book(\"另一本\"); 只移动这个参数的箭头。回到 main，两个变量看到的仍是甲的“新标题”。"
    ],
    walkthrough: ['first 创建并指向旧标题这本书。alias 接收同一引用，两者都找到原书。', 'rename 的 book 也指向原书，通过 book.title 把原书改为新标题。此时 first 读到的标题已经更新。', 'replace 的 book 改为指向另一本新书，但 main 中两个变量仍指向原书，所以第一行显示新标题。', 'missing 为 null，条件检查成立，进入提示分支，显示还没有书。这个分支没有尝试读取一个不存在的对象。'],
    variation: { from: 'rename(alias);', to: '// 本次先不修改标题', output: '旧标题\n还没有书\n', explanation: '暂时不调用 rename，只调用 replace，原书标题仍为旧标题。这可以单独验证，让方法参数指向新对象不会自动换掉调用者的引用。' }
  },
  'J11-1': {
    paragraphs: [
      "上一章能直接写 student.score = 120;。现在把字段改成 private int score;，让外面的 Main 通过公开的 setScore 方法交成绩。这样每次录入都要经过同一处检查。",
      "setScore 先检查 if (score < 0 || score > 100) return false;。收到 120 时，右边的比较成立，方法在这里就结束了，下面那句写入根本没有执行。",
      "检查通过后才执行 this.score = score;，然后 return true;。问“这次存好了吗”看返回的真假，问“现在是多少分”就调用 getScore() 读字段。",
      "把分数和处理分数的规则放进 Student，让外面通过约定好的方法来用，这叫封装。以后分数上限改为 150，主要改这个类里的检查就行了。"
    ],
    walkthrough: ['Student 对象创建时，字段 score 为 0。调用 setScore(85)，参数 score 收到 85，与对象字段是两个不同的位置。', '85 小于 0 或大于 100 都不成立，继续执行 this.score = score，将对象字段更新为 85，再返回 true。', '调用 setScore(120)，120 > 100 成立，立即返回 false。方法已经结束，下面的赋值不会执行，因此保留原来的 85。', 'getScore 只读取对象字段，最后显示当前分数为 85。合法和非法两次输入连起来看，能检查失败时是否保住已有数据。'],
    variation: { from: '保存120：" + student.setScore(120)', to: '保存100：" + student.setScore(100)', output: '保存85：true\n保存100：true\n当前分数：100\n', explanation: '上限本身也合法，因为检查写的是 > 100。换成 100 后第二次保存成功，当前分数随之更新到 100，可以据此核对边界条件。' }
  },
  'J11-2': {
    paragraphs: [
      "把相关的类放进同一个包，像给它们加上共同的姓。java.util.Arrays 是完整的类名。写了 import java.util.Arrays;，后面就能直接写 Arrays。缩短的是名字，能用的功能并没变。",
      "把两个类各写在自己的文件里。字段写 private，只有本类内部能直接读；省掉访问修饰符，同一个包里的另一个类也能读；写 public，只要另一个类能访问这个类，就可以读这个字段。",
      "第四种是 protected。同包代码可以用它。到了别的包，还为继承这个类的子类留了一条路。下一章学继承时，再看这条路为什么和 public 不一样。",
      "示例里，Main 和 ScoreSheet 在同一个包，能读 school 和 course。score 是 private，就改用 sheet.values()。这个公开方法在 ScoreSheet 内部读分数，把它和 90 放进一个新数组返回。"
    ],
    walkthrough: ['new ScoreSheet() 创建成绩单，其私有 score 为 85。Main 调用公开的 values()，方法在 ScoreSheet 内读取该字段，返回 [85, 90] 这份数组。', 'import 让 Main 可以直接写 Arrays。Arrays.toString 把刚取得的数组整理成可读的 [85, 90]，由 println 显示。', 'Main 和 ScoreSheet 都在同一个未命名包里，因此本例能读取 protected 的 school 与不写权限的 course，拼出第二行学校和课程。'],
    variation: { from: 'private int score = 85;', to: 'private int score = 88;', output: '[88, 90]\n微光/Java\n', explanation: '在 ScoreSheet 内部修改字段初始值，公开方法得到的数组就相应更新。Main 仍通过 values 取得数据，可以观察对象内部与外部调用怎样协作。' }
  },
  'J11-3': {
    paragraphs: [
      "在 ReadingDesk 里写 static int count;，就是给整个类设一个计数。它从 0 开始，每次构造书桌时执行 count++;。先建第一张，再建第二张，计数从 0 变成 1，再变成 2。",
      "final Book book; 要求给 book 赋值以后，这张桌子就一直指向这一本。书名是否能改则取决于 Book。示例允许改 title，所以 first.book.title = \"修订版\"; 可以执行。",
      "ReadingDesk 里还有一个 Book 类型的字段 book。通过一个对象的字段找到另一个对象，把“桌上有一本书”这样的关系写进程序，叫组合。",
      "看 first.book.title，从左往右走两步：先找到第一张桌上的书，再找到书名。每建一张桌子都执行一次 new Book(title)，所以即使书名相同，也有两本可以分别改名的书。"
    ],
    walkthrough: ['创建 first 时，类共享的 count 从 0 加到 1，构造方法还为这张桌创建一本初版书。创建 second 后，共享 count 成为 2，并为第二桌另建一本初版书。', 'first.book.title = "修订版" 找到第一桌的书，修改它的标题。final 限定的是 book 字段不能改指向，书内部的 title 仍可修改。', '最后读取共享桌数为 2，第一桌标题为修订版，第二桌仍为初版。count 在类上共享，book 在每张桌里各有一份。'],
    variation: { from: 'first.book.title = "修订版";', to: 'second.book.title = "修订版";', output: '桌数：2\n第一桌：初版\n第二桌：修订版\n', explanation: '把修改目标换为 second，只有第二桌的书变更。桌数是类共享的统计，书则是每个对象各自保存的字段，比较这两类输出就容易区分。' }
  },
  'J12-1': {
    paragraphs: [
      "写 class Bus extends Vehicle，就是说 Bus 在 Vehicle 的基础上增加自己的内容。两者共有的 name 写在 Vehicle 里，座位数 seats 单独写在 Bus 里。这种关系叫继承。",
      "Vehicle 叫父类，Bus 叫子类。上节说过 protected 会给子类留一条路。这里 Bus 的 describe() 就可以直接读到继承来的 name，再把座位数拼上去。",
      "读 Bus(String name, int seats) 的第一句 super(name);。它把“公交”交给 Vehicle(String name)。父类先存名字，再打印“交通工具准备：公交”。",
      "父类构造器结束后，才轮到 Bus 的字段初值 10。接着执行构造器剩下的赋值，把传入的 30 存进 this.seats，再打印“公交准备：30”。最后调用 describe() 时，座位数已经是 30。",
      "继承能带来字段和方法，却不会把父类的构造器也搬过来。Vehicle 有一个接收名字的构造器，能否写 new Bus(\"公交\")，还得看 Bus 自己有没有能接住这一个参数的构造器。"
    ],
    walkthrough: ['new Bus("公交", 30) 把公交和 30 交给 Bus 的两个参数。先执行 super(name)，进入 Vehicle 的构造方法。', 'Vehicle 保存 name，打印交通工具准备。父类构造返回后，Bus 的 seats 先按字段声明设为 10。', 'this.seats = seats 用参数 30 覆盖字段的 10，再打印公交准备。因此对象最终保存名称公交、座位数 30。', 'bus.describe() 读取这两项数据，组成说明并返回，最后一行显示公交座位为 30。'],
    variation: { from: 'new Bus("公交", 30)', to: 'new Bus("公交", 40)', output: '交通工具准备：公交\n公交准备：40\n公交座位：40\n', explanation: '把座位参数改为 40，父类负责的名称仍为公交，子类座位数则变为 40。可以沿构造调用顺序分别追踪这两项数据。' }
  },
  'J12-2': {
    paragraphs: [
      "给 Vehicle 类型的变量交一辆 Bus，这叫向上转型，Java 会自动完成。车还是原来那辆公交车。通过 vehicle 能做的事，先看 Vehicle 提供了哪些可用的方法和字段。",
      "Vehicle 有一个 move()，Bus 保留相同的名字和参数，写了自己的做法，这叫重写。调用 vehicle.move() 时，实际是公交车，就执行 Bus 的做法。同一句调用能随对象不同而表现不同，这就是多态。",
      "把括号去掉，看 vehicle.label。字段按变量声明的类型来找，所以拿到 Vehicle 的“交通工具”。静态方法也按编译时的类型选。示例故意写 vehicle.kind() 做对照，平时写 Vehicle.kind() 更清楚。",
      "再看重载。这里有 choose(Vehicle) 和 choose(Bus) 两个版本。传入 vehicle 时，这个表达式的类型是 Vehicle，所以编译器选定前者。不会等到运行时看到公交车再改选一次。",
      "怎么从 vehicle 读到公交车独有的 seats？写 if (vehicle instanceof Bus bus) { System.out.println(bus.seats); }。判断成功，Java 就给这辆车一个 Bus 类型的名字 bus。把父类引用按子类使用叫向下转型。"
    ],
    walkthrough: ['vehicle 声明为 Vehicle，实际对象是 Bus。调用重写的 move，进入 Bus 的方法，第一行显示公交行驶。', '读取 vehicle.label 时，按 vehicle 的声明类型找 Vehicle 字段，显示交通工具。调用 vehicle.kind() 也选 Vehicle 静态方法，显示父类静态。', 'choose(vehicle) 在两个重载中选择接收 Vehicle 的版本，显示交通工具参数。选择重载时使用的是变量的声明类型。', 'instanceof 检查实际对象为 Bus，于是 bus 可以作为 Bus 使用，最后读出 seats 为 30。'],
    variation: { from: 'choose(vehicle)', to: 'choose(new Bus())', output: '方法：公交行驶\n字段：交通工具\n静态：父类静态\n重载：公交参数\n座位：30\n', explanation: '只把重载调用的实参换为 new Bus()，其表达式类型明确是 Bus，因此选中公交参数版本。第一行的实例方法重写仍按原来的对象发生。' }
  },
  'J12-3': {
    paragraphs: [
      "对照两张学生证，先定一条规则：只要年级 grade 和序号 serial 都相同，就算同一个学号。要让 Java 按这个意思比较，在 StudentNumber 类里重写 equals。",
      "示例先看 this == other，若确实是同一份，直接交回 true。然后看对方是否也是学号。最后才逐项比较 grade 和 serial，两项都相同才算相等。",
      "示例用 31 * grade + serial 算散列值。相等的学号，两项数据都一样，算出的结果自然相同。这就满足了要求：equals 判为相等的对象，hashCode 也要相同。",
      "两个整数都用 private final 保存，学号建好就固定了。再写一个 toString()，把它显示成“学号：7-12”。这样调用 System.out.println(first); 就能直接看到有意义的文字。"
    ],
    walkthrough: ['两次 new 分别创建对象，因此 first == second 为 false。它们的 grade 都是 7，serial 都是 12。', 'first.equals(second) 进入自定义方法。对方是 StudentNumber，两项数字都相等，返回 true。', '两次 hashCode 都算 31 * 7 + 12，得到 229，所以哈希相同为 true。不同数据也可能算出相同哈希值，还需要 equals 确认。', 'println(first) 使用 toString 生成可读的学号说明。first.equals(null) 无法通过类型检查，因此最后为 false。'],
    variation: { from: 'StudentNumber second = new StudentNumber(7, 12);', to: 'StudentNumber second = new StudentNumber(7, 13);', output: '同一对象：false\n内容相等：false\n哈希相同：false\n学号：7-12\n与空相等：false\n', explanation: '第二个学号的序号改为 13，两项内容不再全部相同，所以 equals 为 false。本例公式算出的哈希码也不同，不过一般判断相等仍须使用 equals。' }
  },
  'J13-1': {
    paragraphs: [
      "光说“做一份报告”，还不知道正文写什么。因此把 Report 声明成 abstract class Report，叫抽象类。它可以保存标题、写构造器、安排流程，但要创建对象，我们选具体的成绩报告 new ScoreReport()。",
      "父类里写 abstract void writeBody();，意思是“展示报告需要这一步，具体内容留给子类”。没有方法体的这一步叫抽象方法。ScoreReport 把它实现为打印平均分。",
      "Report 的 show() 先打印标题，遇到 writeBody() 时，请正在展示的这份报告写正文。成绩报告就打印平均分，换成读书报告就可以写书评。正文写完，show() 接着打印“结束”。",
      "如果所有报告都必须先显示标题、最后显示“结束”，把入口写成 final void show()。子类可以调用这套流程，却不能另写一个 show() 改掉顺序。"
    ],
    walkthrough: ['new ScoreReport() 调用父类构造，给 title 存入成绩。report 指向这份具体报告，按 Report 类型使用。', 'report.show() 先执行共同流程的第一条语句，输出标题。接着调用 writeBody()，实际对象为 ScoreReport，于是执行它补充的正文。', '子类正文输出平均分 88，执行完回到 show，继续输出结束。title、正文、收尾组成按顺序出现的三行结果。'],
    variation: { from: '平均分：88', to: '平均分：92', output: '标题：成绩\n平均分：92\n结束\n', explanation: '只改子类提供的正文，标题和收尾依然由父类 show 按原顺序完成。它展示了共同流程与具体内容怎样组合。' }
  },
  'J13-2': {
    paragraphs: [
      "写 interface Notifier { void send(String text); }，就是约定凡是能当作 Notifier 用的对象，都能接收一段文字。接口先说清楚能做什么，至于怎么送达，留给不同的实现。",
      "写 class ConsoleNotifier implements Notifier，表示这个类愿意按约定办事。接着实现 public void send(String text)，把收到的 text 交给 System.out.println。",
      "每种通知都要加前缀，可以在接口里写 default void remind(String name) { send(\"提醒：\" + name); }。这一次有了现成的做法。只实现 send 的类也能沿用这个 remind。",
      "Reminder 里放一个 Notifier 类型的字段。创建时传入 ConsoleNotifier，就从屏幕看到提醒。将来改传邮件实现，判断什么时候该还书的代码仍然可以照用。这和第 11 章在书桌里放一个 Book 字段一样，用的是组合。"
    ],
    walkthrough: ['先创建 ConsoleNotifier，它提供用 println 发送消息的 send 方法。再把这个对象传给 Reminder，保存在 notifier 字段。', 'reminder.run() 调用 notifier.remind("小林还书")，进入接口提供的默认方法。这个方法先给消息加上提醒文字，再调用 send。', '实际发送对象是 ConsoleNotifier，因此进入它的 send，结果区显示一行还书提醒。Reminder 只按 Notifier 的约定使用这个对象。'],
    variation: { from: '小林还书', to: '阿青复习', output: '提醒：阿青复习\n', explanation: '换一条提醒内容，公共的加前缀步骤和实际发送步骤仍然顺次执行。沿 run、remind、send 的调用顺序，能追踪这句话是怎样出现的。' }
  },
  'J13-3': {
    paragraphs: [
      "BorrowLabel 和 ReminderLabel 彼此独立，却各有一个无参的默认方法 label()。CombinedLabel 同时实现这两个接口。光在 implements 后面列出两个名字，编译器就不知道该沿用哪一份默认实现。",
      "在 CombinedLabel 里重写 public String label()。此后调用者只管问这个对象要标签，由这个方法决定用借阅、用提醒，还是把它们组合起来。",
      "想复用现成文字，在自己的实例方法中写 BorrowLabel.super.label()，就是点名调用借阅接口那一版。再用相同的写法取提醒接口的文字。两次调用都在同一个对象上完成。",
      "假设借阅和提醒分别有自己的配置，还要能随时替换。与其把两份行为都写进一个类，也可以让它保存两个对象，分别请它们生成标签。"
    ],
    walkthrough: ['CombinedLabel 同时实现两个接口，而两个接口都有默认的 label 方法，所以这个类自己重写 label，明确规定最终做法。', '进入这个方法，BorrowLabel.super.label() 取得借阅，ReminderLabel.super.label() 取得提醒。', '中间连接一个与，得到借阅与提醒，再 return 给外层 println 显示。用接口名指明调用目标，结果便有明确来源。'],
    variation: { from: ' + "与" + ', to: ' + "／" + ', output: '借阅／提醒\n', explanation: '两个来源仍各自提供原来的标签，只把组合规则改为斜杠连接。最终表现由 CombinedLabel 明确写出的实现决定。' }
  },
  'J14-1': {
    paragraphs: [
      "最短的写法是 enum LoanState { AVAILABLE, BORROWED }。enum 创建一个枚举类型，大括号里列出它的全部常量。用 LoanState 声明变量时，Java 就能帮你检查有没有拼错状态名。",
      "示例让每个常量都带一句中文。LoanState(String label) 把那句中文存进字段。以后调用 state.label() 就能读出“可借”或“已借出”。显示给读者的文字和程序里的名字可以不同。",
      "action 方法里，switch 先看 state。选中 AVAILABLE 时交回“办理借阅”，选中 BORROWED 时交回“登记归还”。这样更改中文标签时，也不用跟着修改分支条件。",
      "想把两种情况都展示一遍，可以写 for (LoanState state : LoanState.values())。循环先取到声明在前的 AVAILABLE，再取到 BORROWED。每轮都能读标签、查动作。"
    ],
    walkthrough: ['LoanState 的两个固定选项分别保存中文标签，AVAILABLE 保存可借，BORROWED 保存已借出。values() 按声明顺序提供这两个选项。', '第一轮 state 为 AVAILABLE，label() 读出可借，action(state) 在 switch 中匹配这一项，得到办理借阅，再拼成第一行。', '第二轮换成 BORROWED，读出已借出，并匹配到登记归还，组成第二行。循环用相同代码处理了两种状态。'],
    variation: { from: 'case AVAILABLE -> "办理借阅";', to: 'case AVAILABLE -> "提交借阅申请";', output: '可借：提交借阅申请\n已借出：登记归还\n', explanation: '允许的状态仍只有两种，只更新可借状态对应的业务操作。数据名称、展示文字和处理规则可以分别查看，修改也更容易定位。' }
  },
  'J14-2': {
    paragraphs: [
      "在 Main 的大括号内、各方法之外，写一个没有 static 的 class MemberLabel。它是成员内部类。每份标签都和一个具体的 Main 对象关联，所以 text() 可以直接取到那个人的姓名。",
      "LocalLabel 只在 show() 里用，就把它写在这个方法里，这叫局部类。它用到了外面声明的局部变量 limit，这叫捕获。这里 limit 赋成 2 后就没再变，所以局部类可以使用它。",
      "还有一段小任务只用一次，连类名也省了。示例用 new Runnable() { … } 当场写出实现，这叫匿名类。里面的 this 是新建的任务对象；要明确读外层的姓名，就写 Main.this.name。",
      "现在按执行顺序读：先创建 task，接着打印书架标签，最后调用 task.run()，才依次出现经办人和上限。把任务写好和开始执行它，是两个时刻。"
    ],
    walkthrough: ['new Main() 创建外层对象，name 为小林，show() 开始执行。它先保存 limit 为 2，再准备局部类和匿名类对象，此时还没有运行 task 的方法。', 'new MemberLabel().text() 读取当前外层对象的 name，先显示小林的书架。task.run() 随后才进入匿名类的 run。', 'run 内通过 Main.this.name 找到外层姓名，显示经办信息。再创建 LocalLabel，读取保持不变的 limit，得到上限 2。三行按这条调用顺序出现。'],
    variation: { from: 'int limit = 2;', to: 'int limit = 3;', output: '小林的书架\n经办：小林\n上限：3\n', explanation: '初始化时把上限改为 3，局部类随后读取到的就是 3。它依然满足初始化后没有重新赋值的条件，可以被局部类使用。' }
  },
  'J14-3': {
    paragraphs: [
      "先看短的那一种：record Rejected(String reason) {}。它描述一条只需记下原因的记录。创建时写 Rejected r = new Rejected(\"名额已满\");，想知道原因就读 r.reason()。",
      "这里的成绩要像拍下的照片一样，保留登记时的样子。record 让 scores 字段指向固定的数组，可外面若也握着同一份数组，就仍能改里面的分数。",
      "第一处复制放在接收时：scores = scores.clone();，留给记录一份独立的成绩。第二处放在读取时：给来查询的人一份副本。这样原数组和取出去的数组都可以随意改，快照仍是 80、90。",
      "用 sealed interface Result permits ScoreSnapshot, Rejected 把两种结果列在一起。sealed 叫密封，permits 后面列出谁能直接实现这个接口。调用者拿到 Result，就能用共同的 describe() 看结果。",
      "直接实现者还要交代自己能否继续派生。普通类写 final 表示到此为止，sealed 表示下一层也有名单，non-sealed 表示从这条分支起重新开放。record 天生是 final，所以不用再写。"
    ],
    walkthrough: ['original 是 [80, 90]。创建 snapshot 时先 clone，内部成绩和 original 成为两份数组。', 'original[0] = 0 只改输入数组。scores() 再 clone 出 received，received[0] = 1 只改读出的副本。内部第一项始终为 80。', 'equals 和 hashCode 按姓名、数组内容共同计算。调用 describe 时并不会自动比较或计算散列。result 指向这份快照，describe() 读取内部姓名和分数，显示小林及 80。另建的 Rejected 则用自己的 describe() 显示拒绝原因。'],
    variation: { from: 'int[] original = {80, 90};', to: 'int[] original = {85, 90};', output: '小林：85\n拒绝：名额已满\n', explanation: '最初成绩改为 85，快照就保存创建时复制下来的 85。后续两次外部修改仍无法越过这两处复制去改变内部内容。' }
  },
  'J15-1': {
    paragraphs: [
      "try 抛出异常后跳过余下语句，转入匹配的 catch。",
      "多个 catch 按顺序匹配，所以先写具体类型，再写宽泛类型。",
      "finally 用来收尾。避免在里面 return 或再抛异常，覆盖本来的结果。",
      "用异常类型区分处理方式，用消息说明失败原因。"
    ],
    walkthrough: ['read("abc") 先尝试转成整数，转换失败，进入 NumberFormatException 对应的 catch，显示请输入整数。再执行 finally，显示校验结束。', 'read("-1") 成功读到 -1，但数量检查发现负数，抛出 IllegalArgumentException。对应 catch 显示数量不能为负，再执行 finally。', 'read("2") 转换和检查都通过，显示数量 2，随后也显示校验结束。按三次输入各对应两行，就能核对成功和失败分别走了哪条路线。'],
    variation: { from: '"abc"', to: '"12"', output: '数量：12\n校验结束\n数量不能为负\n校验结束\n数量：2\n校验结束\n', explanation: '把无法转换的 abc 改成合法数字 12，第一项就输出数量 12，再执行 finally。第二项 -1 仍因数量为负进入相应 catch，第三项 2 正常通过，可以分别对应三次处理。' }
  },
  'J15-2': {
    paragraphs: [
      "先检查数量和库存是否合法，再判断够不够借。",
      "throw 实际抛异常，throws 写在方法声明里说明要交给调用方处理的异常。",
      "受检异常要捕获或继续声明，RuntimeException 的子类不强制捕获。",
      "先验证再修改库存，避免失败后留下改了一半的数据。"
    ],
    walkthrough: ['第一轮传入 count=0、stock=2，数量检查立即抛出 BorrowRequestException，离开 borrow，由对应 catch 显示数量必须大于 0。', '第二轮 count=3，数量本身有效，但超过库存 2，于是抛出 StockException。对应 catch 读出库存只有 2 本的消息。', '第三轮 count=1，通过全部检查，才执行借阅成功的输出。这三轮只演示各自的校验结果，示例方法没有实际扣减库存。'],
    variation: { from: 'borrow(count, 2);', to: 'borrow(count, 3);', output: '参数错误：数量必须大于0\n借阅成功：3本\n借阅成功：1本\n', explanation: '只把可用库存从 2 改为 3，数量为 3 的请求就能成功。数量为 0 仍先被参数规则拒绝，说明两类检查负责的条件不同。' }
  },
  'J15-3': {
    paragraphs: [
      "AutoCloseable 资源写在 try 括号里，退出时自动调用 close。",
      "多个资源按相反顺序关闭，先开的后关。",
      "业务和关闭都失败时，业务异常是主要异常。",
      "getSuppressed 可以读取关闭时发生的附带失败。"
    ],
    walkthrough: ['try 括号里先创建甲、再创建乙，分别打印打开消息。进入处理部分后，显示处理借阅，再抛出数量超限。', '离开时按相反顺序先 close 乙，再 close 甲。两次都会先显示关闭消息，本例又特意让它们各自抛出关闭失败。', 'catch 收到的主要异常仍是数量超限。getSuppressed() 再依次读出乙、甲的关闭失败，所以业务原因与两次收尾问题都保留下来。'],
    variation: { from: 'new DemoResource("乙", true)', to: 'new DemoResource("乙", false)', output: '打开：甲\n打开：乙\n处理借阅\n关闭：乙\n关闭：甲\n主要：数量超限\n附带：关闭失败：甲\n', explanation: '让乙关闭成功后，关闭消息依然按乙、甲出现，但只有甲产生附带失败。主要的数量超限仍被保留，可以逐项对应每个异常来源。' }
  },
  'J16-1': {
    paragraphs: [
      "假设只做文字盒子，字段写 String value，取值方法写 String get()。想让盒子也能装别的东西，就把两处 String 都换成同一个记号 T。把类型留下来等使用时再指定，这种写法叫泛型。",
      'class Box<T> 里的 T 代表一种类型。看到 Box<String> 就把字段、构造参数和 get 返回值里的 T 都读作 String。换成 Box<Integer>，这三处就都按 Integer 读。',
      '让编译器提前知道盒子要装什么，就能在写错时指出来。比如 Box<String> 的构造器需要一段文字，给它 42，错误会在编译时出现。',
      'Box<String> box = new Box<>("Java"); 左边已经指定 String，右边尖括号留空即可。构造器把收到的文字存进字段。调用时写 String title = box.get();，直接用 String 接住。',
      '如果给这个盒子另加 void set(T value)，写 box.set("课程"); 就是换一段文字。引用也可以是 null，所以取值后若要调用 length()，还得知道盒子里确实装着文字。',
      '方法也可以有自己的一份类型参数。读 static <T> T echo(T value) { return value; }：给我一个 T，我原样还一个 T。调用 echo(42) 时，Java 会把整数 42 包装成对应的 Integer 对象，这叫自动装箱。这里推断出的 T 就是 Integer。'
    ],
    walkthrough: ['Box<String> 把本次 T 定为 String，new 把文字 Java 交给构造方法，再保存到字段 value。', 'box.get() 读取 value，返回 Java。title 接收后，第一条 println 显示 Java。', 'echo(42) 使用方法自己声明的 T，这次按 Integer 处理输入并原样返回，因此第二行显示 42。类的类型参数和方法的类型参数各自确定。'],
    variation: { from: 'new Box<>("Java")', to: 'new Box<>("Python")', output: 'Python\n42\n', explanation: '把装入的文字换成 Python，盒子的类型仍为 String，取出和赋值的步骤照常完成。第二次独立调用 echo 仍返回 42。' }
  },
  'J16-2': {
    paragraphs: [
      "上节的 echo 只要把收到的东西交回去，无论 T 代表什么都能做。现在要写 value.doubleValue()，光有一个 T 不够。假如 T 是 String，编译器上哪儿找这个方法呢？",
      "写 <T extends Number>，就约定 T 可以是 Number 本身，也可以是它的子类。这个范围叫类型上界。所有这些类型都提供 doubleValue()，因此方法体里可以放心写这次调用。",
      "调用 twice(3)，先把 3 装箱为 Integer。执行 value.doubleValue() 就拿到 3.0，乘 2 得到 6.0。调用 twice(1.5)，装箱的是 Double，同样能按 double 做计算。",
      "若收到的是 \"12\"，先用 Integer.parseInt 等方法读出数值，再交给 twice。转换成 double 适合这两个例子；遇到很大的整数时，要先考虑能否保住每一位。"
    ],
    walkthrough: ['twice(3) 接收的整数按 Integer 对象使用。Integer 属于 Number，符合 <T extends Number>，可以调用 doubleValue()，得到 3.0。', '方法计算 3.0 * 2，交回 double 结果 6.0，第一行显示它。twice(1.5) 对 Double 做同样转换，再算 1.5 * 2，显示 3.0。', '两次输入类型不同，都遵守 Number 提供的数值转换约定。若传入文字 "3"，它属于 String，不符合这里的类型要求。'],
    variation: { from: 'twice(3)', to: 'twice(4)', output: '8.0\n3.0\n', explanation: '把整数输入改为 4，仍可通过 Number 的能力取得 4.0，再乘二为 8.0。上界约定的能力与这次具体数值可以分别理解。' }
  },
  'J16-3': {
    paragraphs: [
      "Integer 是 Number 的子类，所以单个整数可以交给 Number 变量。可 Box<Integer> 不能直接当成 Box<Number>。这里要把“一件东西的类型”和“整个盒子的类型”分开看。",
      "Box<Number> 可以用 set(2.5) 存小数。若能把一个只装整数的盒子交给它，这个小数就会混进原来的整数盒。写 Box<? extends Number>，便能接收多种数值盒，同时保留各自的写入限制。",
      "示例的 read 接收 Box<? extends Number>。不论实际是整数盒还是小数盒，box.get() 的结果都可以用 Number 接住。值非空时，就能调用 doubleValue()。本例读到整数 3，输出 3.0。",
      "写 Box<? super Integer>，表示盒子的类型是 Integer 或它的某个父类型，这叫下界。整数盒、数值盒、对象盒都能接住 7。所以 putSeven 里可以直接写 box.set(7);。",
      "为什么 main 里能把结果读成 Number？因为它自己的 target 声明为 Box<Number>。方法内部只知道参数符合 ? super Integer，读出来能普遍保证的就只有 Object。"
    ],
    walkthrough: ['source 是保存 Integer 的盒子，当前值为 3。read 接收它后，通过 ? extends Number 保证取出的值可以按 Number 使用。', 'get() 取得 3，再调用 doubleValue() 得 3.0，所以第一行显示 3.0。read 没有尝试向未知具体类型的盒子写入其他数值。', 'target 是 Box<Number>，可以接收 Integer。putSeven 通过 ? super Integer 接收它，写入整数 7。main 再读取 target，第二行显示 7。'],
    variation: { from: 'Box<Integer> source = new Box<>(3);', to: 'Box<Integer> source = new Box<>(8);', output: '8.0\n7\n', explanation: '源盒子的值改为 8，读取结果就变为 8.0。写目标盒子的操作仍固定放入 7，两项任务使用各自明确的类型约定。' }
  },
  'J17-1': {
    paragraphs: [
      "List 保留顺序和重复项，Set 去重，Map 按键保存值。",
      "LinkedHashSet 去重后保留首次出现顺序。",
      "同键再次 put 会更新其值，get 按键读取。",
      "LinkedHashMap 保留插入顺序，普通 HashMap 和 HashSet 不承诺这种顺序。",
      "List 常用 add 添加、get(index) 读取、set(index, value) 替换、size() 取数量。List<Integer>.remove(1) 删下标1，remove(Integer.valueOf(1)) 才是删值1。",
      "Map.get 找不到键返回 null；若允许保存 null，用 containsKey 区分没有键与键值为空。哈希 Set、Map 按 equals 和 hashCode 判断相等，自定义键应保持参与比较的字段稳定。",
      "List.of、Set.of、Map.of 创建的容器不能增删改，也不接收 null。需要修改时再创建 ArrayList、HashSet 等可变实现，不能只看变量写了 List 就断定能 add。"
    ],
    walkthrough: ['visits 按先后加入小禾、小禾、小雨，List 三条都保留，size() 得 3。这里记录的是签到次数。', '用 visits 创建 LinkedHashSet，第一次放入小禾，第二次重复不再增加，接着放入小雨。因此显示 [小禾, 小雨]，表示出现过的两个人。', 'scores 第一次把小禾对应到 80，第二次同一个键对应到 90，就更新原值。get("小禾") 按姓名读出最终的 90。'],
    variation: { from: 'scores.put("小禾", 90);', to: 'scores.put("小雨", 90);', output: '3\n[小禾, 小雨]\n80\n', explanation: '第二次写入改用小雨这个键，就会新增另一人的成绩，小禾原来的 80 保留下来。最后仍查询小禾，所以输出 80。' }
  },
  'J17-2': {
    paragraphs: [
      "从队尾加入、队首取出，就是先来先处理。",
      "从同一端加入和取出，则后放先取。pollFirst 遇到空队列返回 null。",
      "hasNext 只检查还有没有下一项，next 才取出并前移。",
      "遍历时用 iterator.remove 删除当前项。先调用 next 才有当前项，同一次 next 后只能 remove 一次，底层集合也必须支持删除。",
      "增强 for 遍历 ArrayList 时，不要直接调用列表的 remove 删除当前项，可能触发 ConcurrentModificationException。按条件删除也可用可变集合的 removeIf，不能靠是否碰巧报错判断写法正确。"
    ],
    walkthrough: ['queue 先从尾部加入领书，再加入还书。从头部 pollFirst()，取到最早加入的领书，作为第一行，队列还留有还书。', 'tasks 起初有已完成、待复习。迭代器第一次 next() 取到已完成，条件成立，用 iterator.remove() 删除刚取到的这一项。', '第二次 next() 取到待复习，条件不成立，保留。之后 hasNext() 为 false，循环结束，列表显示 [待复习]。'],
    variation: { from: 'System.out.println(queue.pollFirst());', to: 'System.out.println(queue.pollLast());', output: '还书\n[待复习]\n', explanation: '改为从队尾取，得到后来放入的还书。列表迭代部分没有改变，借这个单点变化可以直接比较队列两端操作的顺序。' }
  },
  'J17-3': {
    paragraphs: [
      "Comparator 返回负数让左项排前，正数让右项排前，零表示并列。",
      "Integer.compare(left, right) 用于升序，交换参数可改成降序。",
      "sort 会按需要调用比较方法，不必自己控制次数。",
      "不用 left - right，整数相减可能溢出并改变符号。"
    ],
    walkthrough: ['scores 开始是 [90, 72, 85]。sort 在需要比较两项时调用 compare，比较器给出谁排在前面的规则。', '例如 Integer.compare(72, 90) 返回负数，表示 72 排在 90 前面。比较 85 和 90 时，85 也排前，比较 72 和 85 时，72 排前。这里说明比较规则，实际调用顺序由排序实现安排。', '排序完成后，scores 自身的顺序已调整为 [72, 85, 90]。交换 compare 中的两个参数，就会采用相反的先后规则。'],
    variation: { from: 'Integer.compare(left, right)', to: 'Integer.compare(right, left)', output: '[90, 85, 72]\n', explanation: '只交换比较方法的两个参数，负数和正数对应的先后就反过来，最终得到降序。仍由同一个 sort 根据新规则完成排序。' }
  },
  'J18-1': {
    paragraphs: [
      "int 直接存整数，Integer 用对象表示一个整数，叫 int 的包装类型。像 List<Integer> 这样的集合需要对象。用支持空值的 ArrayList，还能留一个位置给缺考的同学。",
      "在 Integer count = 12; 里，Java 自动把 12 包成对象，叫装箱。接着写 int next = count + 1;，加法需要数字，Java 又从对象里取出 12，叫拆箱。算出的 next 是 13。",
      "导入 java.util.Objects，就能把“没有填写时显示什么”也写在一句里。比如 Objects.toString(nickname, \"未填写\")，有昵称就显示昵称，没有就显示“未填写”。",
      "拿到一个 Integer，若它是 null，就没有整数可取。拿它做加法、赋给 int，或写 score == 0，都会在拆箱时抛出 NullPointerException。要比较两份 Integer 的分数，直接用 Objects.equals 就能兼顾空值。"
    ],
    walkthrough: ['Integer.valueOf("12") 把合法数字文字转成 Integer 对象。count + 1 先取出其中的整数 12，再加 1，next 保存 13。', 'nickname 为 null，Objects.toString 使用提供的备用文字未填写，所以第一行显示它，第二行显示 next 的 13。', 'Objects.equals(count, 12) 将右边的整数按对象使用，再比较数值内容，两边都是 12，显示 true。包装对象为空时，要先处理空值再做需要数值的运算。'],
    variation: { from: 'String nickname = null;', to: 'String nickname = "阿青";', output: '阿青\n13\ntrue\n', explanation: '昵称有实际文字时，toString 直接使用阿青，备用的未填写便用不上。后面的数字运算与比较仍得到原来的结果。' }
  },
  'J18-2': {
    paragraphs: [
      "Java 把常用计算放进了 Math 类。直接写 Math.abs(-8) 取绝对值得 8，Math.max(3, 7) 选较大的 7，Math.sqrt(81) 算平方根得 9.0。它们都是静态方法，用类名就能调用。",
      "导入 java.util.Random，写 Random random = new Random(1);。nextInt(6) 里的 6 是可选数字的个数，最小从 0 起，最大是 5。统一加 1 相当于把每个数字向右挪一格，六个点数各有一个来源。",
      "new Random(1) 中的 1 叫种子，可以把它想成一串数的起点。另建一个同样的 Random，种子相同，接下来每一步调用的方法和参数相同，就能重新得到同一串数。",
      "能重放正适合调试练习，比如比较两种算法怎样处理同一批输入。密钥和验证码需要难以预测的随机数，这时应换用 SecureRandom。"
    ],
    walkthrough: ['Math.abs(-8) 得到离零的距离 8。Math.max(3, 7) 得到两数中较大的 7。Math.sqrt(81) 得到平方后为 81 的非负数 9.0，形成前三行。', 'new Random(1) 用种子 1 准备随机序列。这次第一次 nextInt(6) 得到 3，再加 1，骰子点数成为 4。', 'nextInt(6) 本身只能给 0 到 5，加 1 后才是 1 到 6。相同种子配合同样的调用顺序，便于练习反复得到可核对的结果。'],
    variation: { from: 'Math.abs(-8)', to: 'Math.abs(-12)', output: '12\n7\n9.0\n4\n', explanation: '绝对值输入改为 -12，第一行变成 12。随机对象的种子与调用顺序都相同，因此骰子示例仍得到 4。' }
  },
  'J18-3': {
    paragraphs: [
      "遇到比 long 还大的整数，可以用 BigInteger。比如 9223372036854775808 已经比最大的 long 多 1。金额这类需要按十进制精确计算的小数则可以用 BigDecimal。两个类都来自 java.math 包。",
      "a.add(b) 把和交还给调用者。要留着结果，写 BigDecimal sum = a.add(b);。若只写 a.add(b);，算过以后 a 和 b 都还是原值。",
      "new BigDecimal(\"0.1\") 直接读十进制文字。去掉引号，0.1 就先被当作 double，二进制只能近似表示这个数。构造器会把那个近似值完整地带进来，所以你会看到一长串小数。",
      "10 元分成 3 份，写 ten.divide(three, 2, RoundingMode.HALF_UP)，商保留两位是 3.33。比较 0.3 和 0.30，compareTo 返回 0，表示数值相等；equals 还看表示形式，所以这里是 false。"
    ],
    walkthrough: ['用字符串创建超过 long 上限的大整数，再用 add(BigInteger.ONE) 得到加一后的新结果，显示 9223372036854775809。', '用字符串分别创建十进制 0.1 和 0.2，add 交回精确的 0.3，存到 amount。', '10 除以 3 有无限循环小数，本例明确保留两位，按 HALF_UP 规则得到 3.33。最后 amount.compareTo(new BigDecimal("0.30")) 得到 0，表示数值大小相同，所以输出 true。'],
    variation: { from: '.divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP)', to: '.divide(new BigDecimal("3"), 1, RoundingMode.HALF_UP)', output: '9223372036854775809\n0.3\n3.3\ntrue\n', explanation: '只把除法保留位数改为 1，第三行就显示 3.3。舍入发生在明确指定的这次除法里，其他运算与数值比较继续使用各自的规则。' }
  },
  'J19-1': {
    paragraphs: [
      "先看身边的日历和钟。只记借书日期用 LocalDate，只记每天几点开门用 LocalTime。“1 月 2 日早上 7 点半”再补上年份，就可以存成 LocalDateTime。这几种类型都没有写明地点。",
      "在日历上翻一天，1 月 31 日的下一天是 2 月 1 日。写 LocalDate tomorrow = date.plusDays(1);，跨月、跨年都由日历处理，date 还记着原来的日期。",
      "回到这场直播。写 Instant.parse(\"2026-01-01T23:30:00Z\") 就能读出开始的时刻。末尾的 Z 表示按协调世界时 UTC 记录。无论哪台电脑读到这串文字，指的都是同一个瞬间。",
      "把这个时刻叫 moment。用 moment.atZone(ZoneId.of(\"Asia/Shanghai\")) 去看，得到带地区信息的 ZonedDateTime。这里需要加八小时，先用半小时走到午夜，再走七个半小时，就到了第二天早上。"
    ],
    walkthrough: ['date 保存 2026-01-31，plusDays(1) 计算跨月后的新日期 2026-02-01，交给 tomorrow。原 date 仍为 1 月 31 日，因此前两行显示这两个日期。', 'moment 保存 2026 年 1 月 1 日 UTC 零点这一刻。按照 Asia/Shanghai 的时区规则，同一刻在当地显示为早上 8 点。', 'shanghai 转回 Instant 后仍是原来的一刻，用 equals 比较为 true。这里改变的是显示地区，时间线上的时刻没有移动。'],
    variation: { from: 'LocalDate tomorrow = date.plusDays(1);', to: 'LocalDate tomorrow = date.plusDays(2);', output: '2026-01-31\n2026-02-02\n2026-01-01T08:00\ntrue\n', explanation: '把偏移改为两天，新日期变成 2 月 2 日，date 自身仍为 1 月 31 日。后面的时区换算针对另一份 moment，照常执行。' }
  },
  'J19-2': {
    paragraphs: [
      "把输入的文字读成 LocalDate 叫解析；把日期重新写成文字叫格式化。同一份格式说明既可以告诉程序怎么读，也可以告诉程序怎么写。",
      "想让填错日期的人有机会更正，就把带有严格规则的格式器传给 parse。这样 2 月 30 日会被拒绝，程序可以提示重新填写，而不会悄悄改成别的日期。",
      "借书一个月，关心日历翻到哪天。2026 年 2 月 28 日加一个月是 3 月 28 日，再加一个月是 4 月 28 日。两段都是一个月，实际天数却不同。Period 记录的就是这样的年、月、日间隔。",
      "页面加载花了多久，关心的是计时器走了多少秒。用 Duration.between(start, end) 比较两个 Instant，可以得到实际经过的时长，精确到纳秒。"
    ],
    walkthrough: ['format 规定年月日用斜杠分隔，并严格检查日期。LocalDate.parse 按这个规则把 2026/02/28 转成日期对象。', 'start.plusMonths(1) 得到 3 月 28 日，再按 format 显示为 2026/03/28。Period.between 按日历比较，取得月部分 1。', '另外一组 Instant 从同一时刻增加 90 秒，Duration.between 再计算实际间隔，取得秒数 90。日历月份和经过的秒数各用相应工具表达。'],
    variation: { from: 'first.plusSeconds(90)', to: 'first.plusSeconds(120)', output: '2026/03/28\n1\n120\n', explanation: '把两个时刻间的增加量改为 120 秒，Duration 就显示 120。日历日期那组计算使用另外的 start 与 end，仍得到一个月。' }
  },
  'J19-3': {
    paragraphs: [
      "不必把所有编号一一列出来。写 [A-Z]{2}[0-9]{3}，前半要求两个大写英文字母，后半要求三位数字。用一段文字描述许多字符串共同的样子，这就是正则表达式。",
      "从 java.util.regex 导入 Pattern 和 Matcher。用 Pattern.compile 把规则准备好，存成 id。写 id.matcher(\"AB123\").matches()，整段符合，结果为 true。前后哪怕多一个字母，也会变成 false。",
      "要从通知中找出每个编号，就写 Matcher m = id.matcher(text);。每调用一次 m.find()，就试着找下一处。只在返回 true 时用 m.group() 取出这次找到的文字。",
      "搜索 \"a+b\" 时，加号本来表示前面的字母可以重复。写 Pattern.quote(\"a+b\")，整段就按字面理解，找的正是夹着加号的三个字符。"
    ],
    walkthrough: ['规则要求两个大写字母接三个数字。AB123 整段满足，matches() 为 true。xAB123y 含有额外前后文字，整段检查为 false。', 'find() 在较长说明中先找到 AB123，group() 取出这次匹配。下一轮再找到 CD456，再往后没有匹配，循环结束。', 'Pattern.quote("a+b") 把加号也作为要匹配的普通字符，所以最后的 a+b 可以匹配成功。'],
    variation: { from: 'id.matcher("xAB123y").matches()', to: 'id.matcher("xAB123y").find()', output: 'true\ntrue\nAB123\nCD456\ntrue\n', explanation: '只把第二次检查从整段匹配改为寻找子串，xAB123y 内确实含有 AB123，所以第二行变为 true。对比这两种需求，就能决定用 matches 还是 find。' }
  },
  'J20-1': {
    paragraphs: [
      "程序把文字写进文件时，先按一套约定把它变成字节，这一步叫编码。读回来时，按同一套约定从字节还原文字，叫解码。UTF-8 就是这样一套约定。",
      "“小禾Java”的 text.length() 是 6，按 UTF-8 编码后 data.length 是 10。前者数 Java 字符串里有多少个 char 位置，后者数数组里有多少个字节。",
      "所以要发送多少字节，就实际编码一次，再看数组长度。若字节数完全对得上，收到的字却变了样，先查发送和接收两边用的字符集是否相同。",
      "复制一张 PNG，要让每个字节原样过去，用字节流。要从文件里逐字读出一篇笔记，用字符流。两者都像一条可以连续取数据的通道，区别在于每次取到的是什么。"
    ],
    walkthrough: ['text 为小禾Java，包含两个常见汉字和四个英文字母，length() 得到 6。', 'getBytes(UTF_8) 把文字变为字节，两个汉字各 3 字节，四个字母各 1 字节，合计 3 + 3 + 4 = 10。', '再按 UTF-8 从这 10 字节恢复文字，得到小禾Java。显示恢复结果后，与原文 equals 比较相同，最后输出 true。'],
    variation: { from: 'String text = "小禾Java";', to: 'String text = "Java";', output: '4\n4\nJava\ntrue\n', explanation: '只保留四个英文字母后，本例代码单元数和 UTF-8 字节数碰巧都为 4。它们相同来自这组具体字符，不能据此认定任何文字都一字占一字节。' }
  },
  'J20-2': {
    paragraphs: [
      "写文件时，BufferedWriter 先把多次写入的文字攒在一块，再一起交给下层。读文件时，BufferedReader 也可以一次多读一些，接下来慢慢取用。这样减少了直接访问文件的次数。",
      "本例先写后读。第一段 try 结束时会关闭写入器，把还在缓冲区里的文字写出去。等这一步成功，再打开读取器，就能读到刚写完的笔记。",
      "写 String line;，再看 while ((line = reader.readLine()) != null)。每次先读一行，存进 line，再问这次是否读到了内容。只要返回的不是 null，就进入循环，空字符串也算一行。",
      "把打开的写入器、读取器分别写在 try 后面的圆括号里，这种写法叫 try-with-resources。无论代码正常结束还是遇到异常，离开时都会尝试关闭已经打开的资源。关闭只是结束这次读写，文件仍在原处。示例最后还用 finally 删除了练习用的临时文件，自己的笔记可以留下来。"
    ],
    walkthrough: ['先创建本课临时文件，依次写入 Java、换行、文件、换行。第一个 try 结束会关闭写入器，待写出的缓冲内容也交给文件。', '再打开读取器，第一次 readLine() 得到 Java，不含行尾，println 显示它。第二次得到文件，用同样方法显示。', '第三次读到末尾返回 null，条件不成立，循环结束。关闭读取器后，finally 删除本课临时文件，完成整个读写过程。'],
    variation: { from: 'writer.write("文件");', to: 'writer.write("笔记");', output: 'Java\n笔记\n', explanation: '把第二行写入内容换为笔记，逐行读取也就得到 Java、笔记。写入与读取的顺序、编码和结束判断仍是同一套。' }
  },
  'J20-3': {
    paragraphs: [
      "要把笔记存进临时目录，先用 root.resolve(\"notes\") 算出子目录的位置，再用 folder.resolve(\"note.txt\") 算出文件的位置。得到的都是 Path。等执行到 Files.createDirectories(folder)，程序才真正建立目录。",
      "写 Files.writeString(file, \"Java\", StandardCharsets.UTF_8) 把内容写进文件，再用 Files.copy(file, copy) 复制一份。copy 是另一个文件的路径。默认情况下，如果那里已经有另一个普通文件，复制就会失败。",
      "用 java.nio.ByteBuffer 暂存从备份读来的字节。每次顺着 put 写一个字节，位置就前进一步。写完调用 flip()，当前位置变成新的上限，位置回到 0。这样第一次 get() 正好读到最先写下的字节。",
      "remaining() 的算法一直是 limit 减 position。写入时，它告诉你还能放多少字节；翻到开头准备读以后，它告诉你还能取多少。示例用这个数量来创建刚好装得下有效数据的数组。"
    ],
    walkthrough: ['resolve 先描述 notes/note.txt 的位置，createDirectories 才真正创建目录。写入 Java，再复制到 copy.txt。', 'allocate(16) 准备 16 字节空间，put 写入 Java 的 4 字节，位置来到 4。flip 把读取上限设为 4，并把当前位置退到 0，准备读这次写入的数据。', 'remaining() 此时为 4，用它创建刚好够用的数组。get 读出这 4 字节后，位置来到上限，remaining 变成 0，最后解码显示 Java，再清理临时文件和目录。'],
    variation: { from: 'Files.writeString(file, "Java",', to: 'Files.writeString(file, "Java学习",', output: 'Java学习\n0\n', explanation: '换成 Java学习 后，UTF-8 共 10 字节，仍能放进 16 字节缓冲区。flip 与 remaining 会按实际写入长度工作，因此完整读出后仍剩 0。' }
  },
  'J21-1': {
    paragraphs: [
      "写 Predicate<Integer> passed = score -> score >= 60;。箭头左边的 score 是等着接收的分数，右边写拿到分数以后怎么算。这样写出来的表达式叫 Lambda。把规则赋给 passed 时，右边的判断还没有执行。",
      "为什么调用时写 test？左边的 Predicate<Integer> 就是一种专做判断的函数式接口，约定用 test 接收一个 Integer，交回 boolean。执行 passed.test(75) 时，75 才交给 score。",
      "选接口时，先用一句话说出想做的事。把书名变成长度，用 Function 的 apply；拿书名去打印，用 Consumer 的 accept；什么也不传就提供一个书名，用 Supplier 的 get。",
      "已有方法刚好能完成这件事，就用双冒号引用它。Function<String, Integer> length = String::length; 跟写 s -> s.length() 做的是同一件事。直到 length.apply(\"Java\")，才真正算出 4。",
      "还可以把及格线写在外面：int limit = 60;，判断改成 score -> score >= limit。这个 Lambda 用到外面的局部变量 limit，叫捕获。这里的 limit 初次赋值以后就要保持不变。"
    ],
    walkthrough: ['前四行声明判断、取长度、输出和提供问候四条规则。此时还没有把结果显示出来。', 'greeting.get() 先得到 Java，再交给 print.accept 执行输出，因此第一行显示 Java。', 'length.apply("Java") 调用这段文字的 length，得到 4。passed.test(75) 计算 75 >= 60，得到 true，形成后两行。'],
    variation: { from: 'passed.test(75)', to: 'passed.test(59)', output: 'Java\n4\nfalse\n', explanation: '判断规则仍是至少 60，把这次输入换成 59，最后结果就变为 false。Lambda 定义规则，test 提供本次数据并真正执行判断。' }
  },
  'J21-2': {
    paragraphs: [
      "对保存名单的列表调用 names.stream()，就能把去空格、筛选、收集结果这些步骤接起来。这一串操作叫流水线。示例把清理结果交给新变量，原名单仍能用来统计最初的空名字。",
      "map 让每个输入对应一个输出。交给它 String::trim，带空格的 \" 小禾 \" 就变成 \"小禾\"，只含一个普通空格的 \" \" 则变成 \"\"。到这里仍有三项，只是第二项没字了。",
      "filter 负责决定去留。条件 s -> !s.isEmpty() 读作“名字不为空就留下”。若在去空格之前就筛选，\" \" 长度还是 1，也会留下来。示例里另有一个本来就空的名字，它会被筛掉。",
      "刚接好 map 和 filter 时，只是写好了处理步骤。最后调用 toList() 要一份名单，或者调用 count() 要一个数量，才会触发计算。这类收尾的方法叫终止操作。算完想再统计，就从 names.stream() 重新开始。",
      "用 toList() 收到的结果可以查、可以遍历。若还希望增删、换值或原地排序，先把它交给 new ArrayList<>(cleaned)，得到一份能修改的列表。"
    ],
    walkthrough: ['原名单为带空格的小禾、空串、带空格的小雨。map 逐项执行 trim，得到小禾、空串、小雨。', 'filter 保留不为空的文字，所以留下两人。toList 收集结果，第一行显示 [小禾, 小雨]。', '第二次从原 names 新建流，直接用 isEmpty 检查原来的三项。只有中间一项为空，count 得 1。原数据中带首尾空格的姓名仍有内容。'],
    variation: { from: 'List.of(" 小禾 ", "", " 小雨 ")', to: 'List.of(" 小禾 ", "   ", " 小雨 ")', output: '[小禾, 小雨]\n0\n', explanation: '中间项改为三个空格后，第一条先 trim，仍把它变为空串后过滤。第二条直接检查原文字 isEmpty，三个空格长度不为零，所以原始空串数变成 0。' }
  },
  'J21-3': {
    paragraphs: [
      "可以先画两列。左边是书名长度，右边是出现次数。读到 Java，长度 4 的次数从 0 变成 1；又读到 Java，就变成 2。groupingBy 负责找到它属于哪一组，counting 负责在组内计数。",
      "本例的结果是 {2=2, 4=2}。等号左边是分组的键，右边是数量。虽然先遇到长度 4，最后长度 2 却在前面，因为选用的 TreeMap 会把整数键从小到大排好。",
      "接下来用 filter 筛出以 K 开头的书，再用 findFirst() 找其中第一本。书单里没有这样的书，所以返回一个空的 Optional<String>。这个类型让调用方知道，查找可能成功，也可能一本都没找到。",
      "只想显示一句话，用 first.orElse(\"未找到\") 即可。若备用内容要去别处查，就把查询写进 orElseGet(() -> load())，只有缺少结果时才去查。对空结果直接调用 get() 会抛出 NoSuchElementException。"
    ],
    walkthrough: ['按输入顺序看，Java 长度为 4，JS 为 2，另一个 Java 为 4，Go 为 2。groupingBy 用长度作为分组依据。', 'counting 给每一组计数，长度 2 有两项，长度 4 有两项。TreeMap 按键从小到大显示，因此第一行是 {2=2, 4=2}。', '第二次处理寻找 K 开头的词，四项都不符合，findFirst 得到空的 Optional。orElseGet 在缺失时执行备用规则，显示未找到。'],
    variation: { from: 'word.startsWith("K")', to: 'word.startsWith("J")', output: '{2=2, 4=2}\nJava\n', explanation: '条件换为 J 开头时，按原始顺序第一项 Java 就符合，Optional 里已有值，所以直接显示 Java，备用文字不再使用。' }
  },
  'J22-1': {
    paragraphs: [
      "以前的程序大多从 main 开始，沿着一条执行路线往下走。这样的路线叫线程。用 new Thread(job) 准备好另一条路线，再调用 start()，就能让它独立地执行 job，主线程也能继续往下走。",
      "主线程负责打印，工作线程负责求和。谁执行得更快很难预料。哪怕只加四个数，主线程也有可能在工作线程动手前就走到了打印语句。",
      "在打印前写 worker.join();。对已经启动的 worker，这个无参数的调用正常返回时，工作线程已经结束。此时主线程也能看见它结束前写下的 total。",
      "若只想在原来的线程依次做两件事，直接调用任务的 run() 即可。若确实启动了新线程并依赖它的结果，要等结束就用 join。Thread.sleep(100) 只能让当前线程暂停一段时间，醒来时对方未必算完。",
      "希望任务提前结束，可以向它发出 interrupt() 请求。正在循环的任务可以在每一轮开始时检查中断标志，收到请求就 break。正在 sleep 或 join 中等待的线程则可能收到 InterruptedException。"
    ],
    walkthrough: ['main 创建工作线程，把要做的事写在 Lambda 里，并起名合计线程。new 只准备对象，start() 才开始另一条执行流程。', '工作线程记录自己的名称，随后把 1、2、3、4 加入 total，总和依次为 1、3、6、10。', 'main 调用 join() 等待工作线程完成，再读取名称和 total，因此按顺序显示合计线程、10。这个等待也保证本例能读到完成后的写入。'],
    variation: { from: 'number <= 4', to: 'number <= 3', output: '合计线程\n6\n', explanation: '工作上限改为 3，任务算出 1 + 2 + 3 = 6。主线程仍先等待完成，再读取这次结果，所以最终合计稳定为 6。' }
  },
  'J22-2': {
    paragraphs: [
      '甲把新值写进共享字段，乙能否看到这次写入，说的是可见性。甲从旧值算到新值的整个操作，别人看来能否当作不可拆开的一步，说的是原子性。两件事需要分别判断。',
      'volatile 很适合发送一个简单通知。示例先写 result = 42，再把 volatile 字段 ready 置为 true。读者看到这次写入的 true 后再读 result，就能拿到 42。若主线程像示例那样用 join 等到写入线程结束，随后也能看到这个结果。两种用法的区别是，等 ready 通知时，发送通知的线程还可以接着做别的事。',
      '读到这个例子里的 count++，可以在旁边写上 int old = count;，然后写 count = old + 1;。谁先拿到 old、谁先写回 count，都会影响最后的数值。',
      '示例用两个局部变量 firstRead、secondRead 代表两人各读了一次。先让两次读取都发生，再依次写回，就能稳定地复现开头的结果。这是用顺序代码演示一种可能的交错，方便看清每一步。',
      '每点一次都要算数，就要让整次加一成为一个整体。可以换用原子计数器，也可以让两人轮流拿同一把锁，拿到锁以后才开始读，写完再交给下一个人。'
    ],
    walkthrough: ['writer 依次写 result=42、ready=true。main 用 join() 等待它结束后读取，因此前两行显示 true、42。本例的 join 也提供读取保证，单看这个结果还无法比较去掉 volatile 的效果。', '下面用顺序语句模拟两次更新的交错。count 原来为 0，firstRead 和 secondRead 都在写回前读到这个 0。', '第一次写回 0 + 1，count 为 1。第二次也按自己之前读到的 0 写回 1，最终仍是 1。这样能稳定看清丢失一次更新的原因，真实并发还要用锁或原子操作保护。'],
    variation: { from: 'int secondRead = count;\n        count = firstRead + 1;', to: 'count = firstRead + 1;\n        int secondRead = count;', output: 'true\n42\n2\n', explanation: '让第一次写回发生在第二次读取之前，secondRead 就读到 1，再写回 2。这是按顺序安排的对照，用来理解读写交错，本身没有实现多线程原子更新。' }
  },
  'J22-3': {
    paragraphs: [
      "把检查和扣减写进同一个 synchronized 方法，就能让使用同一把锁的线程轮流进行这两步。示例中的 Counter 也是这个道理：让一次加一全部做完，下一次再开始。",
      "在实例方法前写 synchronized，用的是正在调用方法的这个对象的锁。示例只创建一个 Counter，两个工作线程都对它调用 increment()，每人加 1000 次，最后就能得到 2000。",
      "读数的 get() 也锁住同一个计数器。读者在写者交还这把锁后再拿到它，就能看见更新。若方法还写了 static，锁住的则是定义这个静态方法的类所对应的 Class 对象。",
      "如果一次操作需要两把锁，甲先拿 A 等 B，乙先拿 B 等 A，两人就都无法继续，这叫死锁。让所有人都先拿 A 再拿 B，就能避免这一对相反的等待。"
    ],
    walkthrough: ['main 只创建一份 counter，两个线程的 job 都使用它。每人各调用 increment 1000 次。', 'increment 是对象的同步方法，进入它要先获取同一个 counter 的锁。一人完成一次加一、离开方法后，另一人才可以进入自己的一次更新。', '两个 join 等待全部工作结束，共有 1000 + 1000 次有效加一。最后 get 也按同一把对象锁读取，显示 2000。'],
    variation: { from: 'index < 1000', to: 'index < 500', output: '1000\n', explanation: '每个线程改为加 500 次，仍是两个线程使用同一对象锁，所以总数为 500 + 500 = 1000。可以先按任务次数计算预期，再运行核对。' }
  },
  'J23-1': {
    paragraphs: [
      "事情多了，逐个创建线程也要花时间。线程池可以把任务排好，交给已有的工作线程。示例用 Executors.newSingleThreadExecutor()，只有一条工作线程，做完一件再接下一件。",
      "用 pool.submit(任务) 提交后，先拿到一个 Future，可以把它看成稍后用来取结果的凭据。写 first.get() 时，若任务还没做完，调用者就在这里等。成功完成后，get() 就把结果交回来。",
      "让订单处理中的几个方法都能读到同一个编号，可以用 ThreadLocal<String>。它把值跟当前线程关联起来。两条线程用同一个 context，各自存下的编号可以不同。",
      "假如甲的任务存了 A01 就返回，接手乙的还是这条工作线程，它再读就可能读出 A01。把 context.remove() 放进甲的任务自己的 finally，正常返回或中途报错都会走到这里。",
      "整批工作结束，创建线程池的一方在外层 finally 调用 pool.shutdown()。从这里起，线程池不再接新任务，已经交进去的任务，包括还在排队的，都可以继续完成。"
    ],
    walkthrough: ['单线程池只有一名工作线程。第一个任务给这个线程的 context 设置 A01，读取后组成处理文字，离开时用 finally 执行 remove。', '第二个任务随后在复用的线程上执行，检查 context.get() 是否为 null。上一项已经清理，因此得到 true。', 'main 通过两个 Future.get() 等待并取得各自结果，按调用顺序显示处理文字、true，最后 shutdown 停止线程池接收新任务。'],
    variation: { from: 'context.remove();', to: '// 对照实验暂时省去清理', output: '处理：A01\nfalse\n', explanation: '仅在这份小实验里暂时省掉 remove，第二个任务就会读到遗留的 A01，检查结果变成 false。观察后应恢复清理，理解任务结束与线程结束的区别。' }
  },
  'J23-2': {
    paragraphs: [
      "上一章用 synchronized，这次用 ReentrantLock，自己写明什么时候拿锁、什么时候归还。示例先拿锁，再把 stock[0] 减一、stock[1] 加一。两个任务共用一把锁，这两次修改就能成对地完成。",
      "读这段代码时，把 lock.lock() 和 lock.unlock() 配成一对。拿到锁以后才进入 try，把归还锁写在 finally。这样即使中途抛异常，其他任务也有机会继续。",
      "若只是记录次数，一个 AtomicInteger 就够了。每个任务调用一次 incrementAndGet()，两次加一就不会丢。若按栏目计数，用 ConcurrentHashMap 的 merge 把同一个键的这次变化一次做完。",
      "库存只剩 1 件。甲乙若各自先问一次库存够不够，都可能答“够”。接下来即使每次减一都是原子操作，两人先后各减一次仍会得到 −1。要合在一起的是检查和扣减这两步。"
    ],
    walkthrough: ['stock 开始为 [2, 0]，分别表示剩余量、完成量。第一次进入同一把锁时，两项一起更新为 [1, 1]，离开后下一次才能更新为 [0, 2]。', '每项任务还调用 incrementAndGet() 计一次任务，并用 hits.merge 将 Java 对应的次数加一。这些操作分别保护各自的一次更新。', '两份 Future 都完成后，显示剩余 0、完成 2，随后任务总数和 Java 次数各为 2。多份独立原子操作之间若还需保持共同规则，要另外统一保护。'],
    variation: { from: 'int[] stock = {2, 0};', to: 'int[] stock = {4, 0};', output: '剩余：2，完成：2\n2\n2\n', explanation: '初始库存改成 4，但仍只提交两个任务，最终剩 2、完成 2。任务统计与词频依然各为 2，说明每个输出对应不同的业务量。' }
  },
  'J23-3': {
    paragraphs: [
      "上一节用 Future.get() 等任务结束，再拿结果往下做。换成 CompletableFuture，可以事先写好“结果出来以后接着干什么”，让前一步的值自动传到下一步。",
      "若下一步只是把 20 变成 21，接 thenApply。若下一步要交给另一个异步任务，写 thenCompose，让后续代码等那个任务产生的值。示例的最后一步就是异步拼出回执。",
      "这几步先后怎样衔接已经定了，接下来再选谁来执行。在 Java 21 中，Executors.newVirtualThreadPerTaskExecutor() 可以为提交的每项任务安排一条新的虚拟线程。",
      "示例里 virtual.get(5, TimeUnit.SECONDS) 给这一次等待设了时限；report.join() 等最后的回执。另一个例子故意创建失败的结果，再用 exceptionally 把失败转换成可以显示的“暂无”。",
      "很多任务大部分时间都在等网络回复时，虚拟线程能让大量等待任务共存。若全程都在算数字，能同时算多少仍受 CPU 核心等限制，换用虚拟线程不会自动缩短单次计算时间。"
    ],
    walkthrough: ['执行器为任务创建虚拟线程，第一项检查当前线程的类型，得到 true。supplyAsync 另起一项任务，交回数字 20。', 'initial 完成后，thenApply 将 20 加一得到 21。thenCompose 再接上生成文字的异步任务，最终结果为完成：21。', '另一份结果被明确设置为失败，exceptionally 为它提供备用文字暂无。main 按写好的输出顺序分别等待并显示 true、完成文字、暂无，最后关闭执行器。'],
    variation: { from: '() -> 20, executor', to: '() -> 30, executor', output: 'true\n完成：31\n暂无\n', explanation: '把异步起始数换为 30，后续加一与生成文字的规则继续使用，最终得到完成：31。备用分支仍对应另一份失败结果，输出暂无。' }
  },
  'J24-1': {
    paragraphs: [
      "这次一台电脑同时扮演两方。服务端先用 ServerSocket 监听，等人来连。客户端用 Socket 发起连接，服务端再用 accept() 取出这条连接。此后两端都有自己的 Socket，可以收发数据。",
      "TCP 把字节按顺序送过来，但发送时写了几次，接收方从字节里看不出来。即使先写 hi 再写 ok，一次 read 也可能只读到 h，或者一下读到 hiok。于是双方要自己约定怎样分消息。",
      "两边都按 UTF-8 处理文字。客户端写完每一条，用 newLine() 补上行尾。两条都准备好以后，再用 flush() 把缓冲里的内容交给下层。服务端调用两次 readLine() 就能分别读回两行。",
      "看哪一句在等，再决定给谁设超时。连接尚未建立，限的是 connect；监听端还没接到人，限的是 accept；已经连好却读不到数据，限的是会话的读取。示例用带资源的 try 关闭这些连接。"
    ],
    walkthrough: ['服务端在本机监听一个可用端口。client 连接这个地址和端口，accept() 得到服务端用于这次通信的 peer。两端各有自己的连接对象。', 'writer 依次写你好、Java，每条后面补一个换行，再 flush() 把待发内容交给底层。两端约定一行就是一条消息。', 'peer 的 reader 用 readLine() 连续取出两条文字，去掉传输的行尾，再由 println 按两行显示。接收方靠换行识别消息边界。'],
    variation: { from: 'String[] messages = {"你好", "Java"};', to: 'String[] messages = {"开始", "学习"};', output: '开始\n学习\n', explanation: '替换两条消息的内容，发送与读取仍按逐行约定进行。边界来自每条消息后补的换行，不能只按字节碰巧怎样分段来判断。' }
  },
  'J24-2': {
    paragraphs: [
      "用 UDP 发送消息时，每一份消息自成一包，叫作数据报。发送端调用一次 send 发出一份，接收端一次 receive 最多取到一份。收到了哪几份、先后次序如何，网络并不保证。",
      "发送前先把“你好”按 UTF-8 编码，得到一个 6 字节的数组。要送的是这 6 个字节。若把字符串长度 2 填到发送长度的位置，连第一个汉字都发不完整。",
      "接收成功后，用 getData() 拿到整块数组。再从 getOffset() 指出的起点，向后取 getLength() 个字节。这里从下标 2 开始读 6 个，最后一个下标就是 2 + 6 − 1 = 7。",
      "若接收区域只留了 4 格，这份 6 字节的消息就会被截短。后面两字节会丢掉，下次 receive 等的是下一份。若业务需要确定对方收到了完整内容，还要约定怎样确认和处理等待超时。"
    ],
    walkthrough: ['你好按 UTF-8 编码，每个汉字占 3 字节，data 共 6 字节。sender 以这份长度发往 receiver 的本机端口。', 'receiver 预留较大的数组，从偏移 2 开始接收。getOffset() 给出起点 2，getLength() 给出本次实际收到的 6 字节。', 'new String 只从这个起点解码这 6 字节，因此显示你好，再显示实际长度 6。数组其他空闲位置没有当作消息内容读取。'],
    variation: { from: 'byte[] data = "你好".getBytes', to: 'byte[] data = "Java".getBytes', output: 'Java\n4\n', explanation: '换成四个 ASCII 字母后，UTF-8 消息长度变为 4 字节。接收缓冲区仍有更大容量，但 getLength 只报告本次收到的四字节。' }
  },
  'J24-3': {
    paragraphs: [
      "想把一次 HTTP 请求读清楚，先找三个名字。HttpRequest 写明要找什么，HttpClient 负责把请求送出去，HttpResponse 是收到的回信。里面有状态码、响应头，还可能有正文。",
      "先看 response.statusCode()。200 表示这里请求成功，404 表示没有找到资源，500 表示服务端发生错误。再看 response.body()，里面可能是要找的内容，也可能是一段错误说明。",
      "服务端回了 404，通信本身已经有了结果，所以 send 仍可以正常返回。拿到 500 也是一样。要决定显示课程还是显示失败提示，得由程序主动检查状态码。",
      "建立新连接愿意等多久，用客户端的 connectTimeout 设置。本次请求愿意等多久，用请求的 timeout 设置。示例把超时、其他 I/O 故障和当前线程被中断分开提示，这样就知道该先看哪一步。",
      "BodyHandlers.ofString(StandardCharsets.UTF_8) 负责把收到的字节解码为文字。遇到 JSON，得到的仍是字符串。可以先看响应头里的 Content-Type 确认格式，再交给对应的解析器。"
    ],
    walkthrough: ['先启动本机 HTTP 服务，让 /course 路径返回 UTF-8 编码的你好HTTP，并把状态设置为 200。请求对象保存访问这个路径所需的信息。', 'client.send() 发出请求，等待响应。HttpResponse 中分别保存状态码与正文，前者说明处理情况，后者是返回的数据。', '第一条 println 读取 statusCode()，显示 200，第二条读取 body()，显示你好HTTP。finally 再关闭本例创建的服务。更改状态码后要在业务代码中自行判断响应含义。'],
    variation: { from: 'exchange.sendResponseHeaders(200, body.length);', to: 'exchange.sendResponseHeaders(404, body.length);', output: '404\n你好HTTP\n', explanation: '把服务端状态改为 404，但仍明确写回同一段正文，客户端就能收到这两项内容。它会正常取得响应，调用方需要按状态码决定后续业务如何处理。' }
  }
};
