export { runStatements, sameOutput, grade, assessTask, recordAttempt, diagnose } from './engine.js';

export const lessons = [
  {
    id: 'J01', title: '让电脑说一句话', subtitle: '第一句代码，从一个小小的问候开始。', duration: '约 10 分钟', tag: '输出文字',
    objective: '用一条输出语句，让电脑显示你写的文字。',
    paragraphs: ['代码就是我们交给电脑的指令。今天只做一件事：让电脑在结果区显示一句问候。', 'System.out.println() 是这次要用的输出命令。把文字放在括号里的英文双引号中，在最后加一个英文分号 ;。', '运行时，双引号里的内容会显示出来，然后换行。命令和包住文字的双引号不会出现在结果里。'],
    tokens: [['System.out.println', '输出命令，大小写照着写'], ['"你好，小禾！"', '双引号里面是要显示的文字'], [';', '这条语句的结束标记']],
    example: 'System.out.println("你好，小禾！");',
    quiz: { question: '运行这句代码，结果区会显示什么？', choices: ['你好，小禾！', 'System.out.println', '"你好，小禾！"（包括引号）'], answer: 0, explanation: '双引号标记文字的范围。屏幕只显示里面的内容。' },
    practice: { title: '换一句新的问候', description: '只修改引号里面的名字，让电脑向阿青问好。标点也要与目标一致。', target: '你好，阿青！\n', starter: 'System.out.println("你好，小禾！");', hints: ['先找到双引号里的名字，命令暂时不用改。', '把“小禾”换成“阿青”，保留中文逗号和感叹号。', '引号里的内容应当是“你好，阿青！”。'], answer: 'System.out.println("你好，阿青！");' },
    checks: [
      { title: '这次，自己写一句', description: '编辑器留给你了。用刚才学到的输出命令，显示下面这句话。', target: '今天开始学Java。\n', starter: '', hints: ['需要用到刚才的 System.out.println 命令。', '先写命令、英文括号和双引号，再放进目标文字。', '把目标文字放进 System.out.println("这里"); 的引号中。'], answer: 'System.out.println("今天开始学Java。");' },
      { title: '换句话，再独立试试', description: '这是一道新题，试着不看提示，自己写出整条语句。', target: '我完成了第一节课。\n', starter: '', hints: ['使用本课的输出命令。', '记得英文双引号和句末的英文分号。', '在 System.out.println("这里"); 中换上题目文字。'], answer: 'System.out.println("我完成了第一节课。");' },
      { title: '一个新的开始', description: '独立输出这一句，巩固今天学到的写法。', target: '我能写出第一句代码。\n', starter: '', hints: ['目标仍然是输出一行文字。', '命令的拼写是 System.out.println。', '文字放进英文双引号，最后加英文分号。'], answer: 'System.out.println("我能写出第一句代码。");' }
    ],
    takeaway: '我能把文字放进输出语句，让电脑显示它。'
  },
  {
    id: 'J02', title: '让文字按顺序出现', subtitle: '一条接一条，电脑跟着你的顺序走。', duration: '约 12 分钟', tag: '执行顺序',
    objective: '写两条输出语句，理解代码从上往下执行。',
    paragraphs: ['上一课我们输出了一句话。想显示两行文字，只要再写一条输出语句。', '在今天这个简单程序里，电脑从上往下执行：先显示第一条语句的文字，再显示第二条的文字。', 'println 每执行一次，都会在输出后换行。把两条语句的位置交换，结果的顺序也会改变。'],
    tokens: [['第一条语句', '先执行，出现在结果的第一行'], ['第二条语句', '后执行，出现在结果的第二行'], ['println', '每条输出完成后换到下一行']],
    example: 'System.out.println("早上好！");\nSystem.out.println("今天也来写代码。");',
    quiz: { question: '运行示例后，结果的第一行是什么？', choices: ['今天也来写代码。', '早上好！', '两句话同时挤在一行'], answer: 1, explanation: '上面的语句先执行，而且 println 会在输出后换行。' },
    practice: { title: '整理出发前的顺序', description: '现在两条语句的顺序反了。把“吃早餐”放在第一行，“去上学”放在第二行。', target: '吃早餐\n去上学\n', starter: 'System.out.println("去上学");\nSystem.out.println("吃早餐");', hints: ['先看目标第一行，再看编辑器里哪条语句应该先执行。', '把输出“吃早餐”的整条语句移到上面。', '先写输出“吃早餐”的语句，下一行再写输出“去上学”的语句。'], answer: 'System.out.println("吃早餐");\nSystem.out.println("去上学");' },
    checks: [
      { title: '写一份两行的小计划', description: '按目标顺序写两条输出语句，每条都有自己的分号。', target: '先学一点\n再练一下\n', starter: '', hints: ['这次需要两条输出语句。', '先输出“先学一点”，再输出“再练一下”。', '每句话分别放在一条 System.out.println("文字"); 中。'], answer: 'System.out.println("先学一点");\nSystem.out.println("再练一下");' },
      { title: '换一份两行计划', description: '独立输出下面两行，注意顺序。', target: '打开编辑器\n写下新代码\n', starter: '', hints: ['仍然使用两条输出语句。', '第一行对应“打开编辑器”。', '每条语句分别使用双引号、括号和分号。'], answer: 'System.out.println("打开编辑器");\nSystem.out.println("写下新代码");' },
      { title: '新的两行练习', description: '让电脑依次显示这两行文字。', target: '认真尝试\n慢慢进步\n', starter: '', hints: ['目标有两行。', '代码的顺序与结果的顺序相同。', '分别输出“认真尝试”和“慢慢进步”。'], answer: 'System.out.println("认真尝试");\nSystem.out.println("慢慢进步");' }
    ],
    takeaway: '我能通过安排语句的先后，控制多行文字的顺序。'
  },
  {
    id: 'J03', title: '读懂第一条错误提示', subtitle: '出错是线索，修改也是编程的一部分。', duration: '约 12 分钟', tag: '修复错误',
    objective: '检查分号、英文双引号与大小写，修复输出语句。',
    paragraphs: ['程序出错，通常只是有个地方与语法要求不同。先读提示，再一次改一个地方。', '这几节课先检查三处：System 的 S 是否大写，文字两边是否是英文双引号，语句末尾是否有英文分号。', '代码外面的符号用英文。引号里面的中文和中文标点可以正常输出。下面的示例是正确写法，可以和自己的代码对照。'],
    tokens: [['System', '第一个字母 S 大写'], ['"文字"', '外面用英文双引号'], [';', '分号放在右括号后面']],
    example: 'System.out.println("我会根据提示修改代码。");',
    quiz: { question: '哪条语句的写法是正确的？', choices: ['system.out.println("你好");', 'System.out.println("你好")', 'System.out.println("你好");'], answer: 2, explanation: 'S 大写、引号成对、结尾有英文分号，第三条满足这些要求。' },
    practice: { title: '帮语句补上结尾', description: '这条语句漏了一个符号。先运行读提示，再把它修好。', target: '我找到了这个小错误。\n', starter: 'System.out.println("我找到了这个小错误。")', hints: ['文字和命令都没问题，看看这一行的最后。', '右括号后面还缺少一个结束标记。', '在右括号后补上英文分号 ;。'], answer: 'System.out.println("我找到了这个小错误。");' },
    checks: [
      { title: '找出大小写的小差别', description: '下面的代码有一个大小写问题。修复后输出目标文字。', target: '错误提示能帮我进步。\n', starter: 'system.out.println("错误提示能帮我进步。");', hints: ['Java 的名称区分大小写。', '看看命令最开头的字母。', '把小写 system 改成 System。'], answer: 'System.out.println("错误提示能帮我进步。");' },
      { title: '看看引号有什么不同', description: '这次要修复代码里的引号。中文文字本身不用改。', target: '我会检查每一个符号。\n', starter: 'System.out.println(“我会检查每一个符号。”);', hints: ['比较一下文字两边的引号和正确示例。', '代码需要英文的直双引号。', '把 “ 和 ” 都改成英文双引号 "。'], answer: 'System.out.println("我会检查每一个符号。");' },
      { title: '再修好一个小错误', description: '这一条输出语句还没有结束，试着自己修好。', target: '我能一步一步修好代码。\n', starter: 'System.out.println("我能一步一步修好代码。")', hints: ['看看语句结尾。', '右括号后要有结束标记。', '补上英文分号 ;。'], answer: 'System.out.println("我能一步一步修好代码。");' }
    ],
    takeaway: '我能根据错误位置，检查和修复输出语句的小问题。'
  },
  {
    id: 'J04', title: '做一张自己的文字名片', subtitle: '把前面学过的，变成第一个小作品。', duration: '约 15 分钟', tag: '综合练习',
    objective: '独立写出三条输出语句，生成一张文字名片。',
    paragraphs: ['这一课没有新的语法。我们把输出文字、执行顺序和检查符号放在一起，完成一个小作品。', '先把目标拆成三行：名字、学习方向、当前状态。每行对应一条输出语句。', '先运行观察，再对照目标检查内容和顺序。通过之后，你还可以在练习区把名片改成自己的信息。'],
    tokens: [['拆成小步', '先确定需要输出哪几行'], ['逐行编写', '一行目标对应一条输出语句'], ['运行检查', '检查文字、顺序和符号']],
    example: 'System.out.println("姓名：阿青");\nSystem.out.println("方向：编程");\nSystem.out.println("状态：出发");',
    quiz: { question: '目标有三行文字，按这几课的写法，需要几条输出语句？', choices: ['1 条', '2 条', '3 条'], answer: 2, explanation: '使用三条 println，每条输出一行，便于检查和修改。' },
    practice: { title: '先补全小禾的名片', description: '名字已经写好了，请补上学习方向和状态。', target: '姓名：小禾\n方向：Java\n状态：学习中\n', starter: 'System.out.println("姓名：小禾");', hints: ['第一行已完成，接下来需要两条输出语句。', '第二行是“方向：Java”，第三行是“状态：学习中”。', '为这两行各写一条 System.out.println("文字");。'], answer: 'System.out.println("姓名：小禾");\nSystem.out.println("方向：Java");\nSystem.out.println("状态：学习中");' },
    checks: [
      { title: '独立完成你的第一张名片', description: '这次从空白区域开始，按目标完成三行文字。完成后可以自由修改。', target: '姓名：星星\n目标：学会Java\n进度：第一章\n', starter: '', hints: ['先把目标拆成三行，各写一条语句。', '第一条显示“姓名：星星”，第二条显示目标。', '最后再写一条输出“进度：第一章”的语句。'], answer: 'System.out.println("姓名：星星");\nSystem.out.println("目标：学会Java");\nSystem.out.println("进度：第一章");' },
      { title: '给同伴做一张名片', description: '换一份内容，再独立完成一次。', target: '姓名：小林\n方向：Java\n心情：期待\n', starter: '', hints: ['每行对应一条输出语句。', '按姓名、方向、心情的顺序编写。', '注意三个中文冒号都在引号里面。'], answer: 'System.out.println("姓名：小林");\nSystem.out.println("方向：Java");\nSystem.out.println("心情：期待");' },
      { title: '再做一张学习卡', description: '独立输出这三行，完成本章检测。', target: '今天：开始练习\n语言：Java\n提醒：每天一点\n', starter: '', hints: ['使用三条输出语句。', '按目标从上往下编写。', '每条检查大写 S、英文双引号和英文分号。'], answer: 'System.out.println("今天：开始练习");\nSystem.out.println("语言：Java");\nSystem.out.println("提醒：每天一点");' }
    ],
    takeaway: '我能独立安排多条输出语句，制作一个简单的小作品。'
  },
  {
    id: 'J05', title: '用变量记住一个数字', subtitle: '给数字起个名字，代码就能再次找到它。', duration: '约 12 分钟', tag: 'int 整数变量',
    objective: '声明一个 int 变量，再用变量名输出保存的整数。',
    paragraphs: ['前面我们直接输出文字。现在让电脑先记住一本书的页数，再在需要时读取它。', 'int pages = 12; 表示创建一个叫 pages 的整数变量，把 12 保存进去。int 说明保存的是整数，pages 是你给它起的名字。', '输出变量时不要给变量名加双引号：println(pages) 显示里面保存的数字，println("pages") 显示名字本身。名字的大小写要保持一致。'],
    tokens: [['int', '整数类型'], ['pages', '变量的名字'], ['= 12', '把右边的值保存到左边'], ['println(pages)', '读取并显示变量的值']],
    example: 'int pages = 12;\nSystem.out.println(pages);',
    quiz: { question: 'pages 保存了 12，println("pages") 会显示什么？', choices: ['12', 'pages', '什么都不显示'], answer: 1, explanation: '有双引号时是文字。读取变量要写 println(pages)，不加引号。' },
    practice: { title: '更新书的页数', description: '把 int 变量 pages 改为 18，并输出 pages。不要直接写死输出 18。', target: '18\n', starter: 'int pages = 12;\nSystem.out.println(pages);', hints: ['先找变量保存数字的那一行。', '把等号右边的 12 改成 18，输出仍使用 pages。', '声明是 int pages = 18;，下一行读取 pages。'], answer: 'int pages = 18;\nSystem.out.println(pages);', requires: { pages: 'int' }, cases: [{ values: { pages: 23 }, output: '23\n' }] },
    checks: [
      { title: '记住书本数量', description: '用 int 变量 books 保存 6，然后输出 books。', target: '6\n', starter: '', hints: ['先声明变量，再输出它。', '变量名按题目要求写 books。', '第一行 int books = 6;，输出时不把 books 放进引号。'], answer: 'int books = 6;\nSystem.out.println(books);', requires: { books: 'int' }, cases: [{ values: { books: 9 }, output: '9\n' }] },
      { title: '记录练习天数', description: '用 int 变量 days 保存 7，并输出变量的值。', target: '7\n', starter: '', hints: ['需要一个整数变量 days。', '先给 days 赋值 7。', '声明后用 println(days) 读取它。'], answer: 'int days = 7;\nSystem.out.println(days);', requires: { days: 'int' }, cases: [{ values: { days: 14 }, output: '14\n' }] },
      { title: '记录完成题数', description: '用 int 变量 solved 保存 3，并输出 solved。', target: '3\n', starter: '', hints: ['用 int 保存整数。', '变量名是 solved。', '先声明并赋值，再输出变量名。'], answer: 'int solved = 3;\nSystem.out.println(solved);', requires: { solved: 'int' }, cases: [{ values: { solved: 8 }, output: '8\n' }] }
    ],
    takeaway: '我能用 int 保存整数，并通过变量名读取它。'
  },
  {
    id: 'J06', title: '让变量记住文字', subtitle: '把名字放进变量，让问候也能跟着变化。', duration: '约 12 分钟', tag: 'String 与拼接',
    objective: '用 String 保存文字，再把文字与变量拼接输出。',
    paragraphs: ['保存整数用 int，保存一段文字可以用 String。注意 String 的首字母 S 大写。', 'String name = "小禾"; 保存了一个名字。文字本身放在英文双引号中，变量名 name 不用加引号。', '加号 + 可以把文字拼接起来。例如 "你好，" + name 会把问候和名字连成一段文字。'],
    tokens: [['String', '文字的类型，S 大写'], ['name', '保存文字的变量'], ['"你好，" + name', '把固定文字和变量的内容拼起来']],
    example: 'String name = "小禾";\nSystem.out.println("你好，" + name);',
    quiz: { question: 'name 保存“小禾”，输出 "你好，" + name 的结果是什么？', choices: ['你好，name', '你好，小禾', 'name'], answer: 1, explanation: 'name 没有加引号，会读取它保存的“小禾”，再与前面的文字拼接。' },
    practice: { title: '换一个名字问好', description: '让 String 变量 name 保存“阿青”，再拼接输出问候。', target: '你好，阿青\n', starter: 'String name = "小禾";\nSystem.out.println("你好，" + name);', hints: ['先改变量中保存的名字。', '把声明里的“小禾”换成“阿青”。', '输出时保留 + name，才能读取变量。'], answer: 'String name = "阿青";\nSystem.out.println("你好，" + name);', requires: { name: 'String' }, cases: [{ values: { name: '小林' }, output: '你好，小林\n' }] },
    checks: [
      { title: '展示学习方向', description: '用 String 变量 language 保存“Java”，拼接输出“正在学习：Java”。', target: '正在学习：Java\n', starter: '', hints: ['先声明文字变量 language。', '固定前缀是“正在学习：”。', '用 "正在学习：" + language 拼接，不要把 language 写进引号。'], answer: 'String language = "Java";\nSystem.out.println("正在学习：" + language);', requires: { language: 'String' }, cases: [{ values: { language: '编程' }, output: '正在学习：编程\n' }] },
      { title: '做一个姓名标签', description: '用 String 变量 name 保存“小林”，拼接输出“姓名：小林”。', target: '姓名：小林\n', starter: '', hints: ['name 是文字变量。', '使用 String name = "小林";。', '固定前缀“姓名：”与 name 用 + 连接。'], answer: 'String name = "小林";\nSystem.out.println("姓名：" + name);', requires: { name: 'String' }, cases: [{ values: { name: '星星' }, output: '姓名：星星\n' }] },
      { title: '记录今天的心情', description: '用 String 变量 mood 保存“期待”，拼接输出“心情：期待”。', target: '心情：期待\n', starter: '', hints: ['先把文字保存到 mood。', '用 String 声明文字变量。', '输出 "心情：" + mood。'], answer: 'String mood = "期待";\nSystem.out.println("心情：" + mood);', requires: { mood: 'String' }, cases: [{ values: { mood: '开心' }, output: '心情：开心\n' }] }
    ],
    takeaway: '我能用 String 保存文字，并用加号拼接变量内容。'
  },
  {
    id: 'J07', title: '修改变量保存的值', subtitle: '名字不变，里面保存的内容可以更新。', duration: '约 12 分钟', tag: '重新赋值',
    objective: '给已有变量重新赋值，并观察修改前后的输出。',
    paragraphs: ['变量可以更新。int count = 2; 先声明变量，后面写 count = 5; 就把保存的值改成了 5。', '重新赋值时不用再写 int。相同作用范围内重复写 int count 会变成重复声明。', '语句仍然从上往下执行：修改前输出的是旧值，修改后输出的是新值。已经显示出来的旧结果不会跟着改变。'],
    tokens: [['int count = 2;', '第一次声明并保存值'], ['count = 5;', '修改已有变量，不重复写 int'], ['执行顺序', '在赋值前后读取，会得到不同结果']],
    example: 'int count = 2;\nSystem.out.println(count);\ncount = 5;\nSystem.out.println(count);',
    quiz: { question: '示例运行后，依次显示哪两个数字？', choices: ['2 和 5', '5 和 5', '2 和 2'], answer: 0, explanation: '第一条输出发生在修改之前，读取 2；第二条发生在修改之后，读取 5。' },
    practice: { title: '让库存更新', description: 'count 已保存 2。先输出旧值，再把 count 修改为 8，最后再次输出 count。', target: '2\n8\n', starter: 'int count = 2;\nSystem.out.println(count);\ncount = 5;\nSystem.out.println(count);', hints: ['不用修改第一次声明。', '找到 count = 5;，这是更新的位置。', '把这一句改成 count = 8;，保留前后的变量输出。'], answer: 'int count = 2;\nSystem.out.println(count);\ncount = 8;\nSystem.out.println(count);', requires: { count: 'int' }, updates: ['count'], cases: [{ values: { count: 4 }, output: '4\n8\n' }] },
    checks: [
      { title: '记录两次进度', description: 'int 变量 progress 先保存 1 并输出，再赋值为 3 并输出。', target: '1\n3\n', starter: '', hints: ['需要一次声明、两次输出和一次更新。', '更新时直接写 progress = 3;。', '先输出旧 progress，再更新，再输出新 progress。'], answer: 'int progress = 1;\nSystem.out.println(progress);\nprogress = 3;\nSystem.out.println(progress);', requires: { progress: 'int' }, updates: ['progress'], cases: [{ values: { progress: 2 }, output: '2\n3\n' }] },
      { title: '观察数量改变', description: 'int 变量 amount 先保存 4 并输出，再修改为 9 并输出。', target: '4\n9\n', starter: '', hints: ['第一次需要 int，第二次不需要。', '修改位置应当在两次输出之间。', '更新用 amount = 9;。'], answer: 'int amount = 4;\nSystem.out.println(amount);\namount = 9;\nSystem.out.println(amount);', requires: { amount: 'int' }, updates: ['amount'], cases: [{ values: { amount: 6 }, output: '6\n9\n' }] },
      { title: '记录前后的分数', description: 'int 变量 score 先保存 60 并输出，再修改为 80 并输出。', target: '60\n80\n', starter: '', hints: ['先声明 score 并输出。', '中间给 score 重新赋值。', '最后仍然输出变量 score，而不是固定数字。'], answer: 'int score = 60;\nSystem.out.println(score);\nscore = 80;\nSystem.out.println(score);', requires: { score: 'int' }, updates: ['score'], cases: [{ values: { score: 70 }, output: '70\n80\n' }] }
    ],
    takeaway: '我能更新已有变量，并根据执行顺序理解它的值。'
  },
  {
    id: 'J08', title: '让变量参与计算', subtitle: '把数字组合起来，写一个小小的计算器。', duration: '约 15 分钟', tag: '整数运算',
    objective: '用整数变量计算结果，并理解运算顺序。',
    paragraphs: ['变量保存的整数可以参与 +、-、*、/、% 运算。乘法用 *，除法用 /，% 求余数。', '先乘除、后加减；想先算某一部分，可以用英文括号括起来。整数除法会舍去小数部分，例如 7 / 2 得到 3。', '计算时先得到数值，再输出。例如 total = price * quantity。拼接文字时，"总价：" + (price * quantity) 会先算括号里的乘法。'],
    tokens: [['price * quantity', '单价乘以数量'], ['int total = ...;', '把计算结果保存到变量'], ['(2 + 3) * 4', '括号里的加法先算']],
    example: 'int price = 3;\nint quantity = 4;\nint total = price * quantity;\nSystem.out.println(total);',
    quiz: { question: '表达式 2 + 3 * 4 的结果是什么？', choices: ['20', '14', '24'], answer: 1, explanation: '先计算 3 * 4 得到 12，再加 2。需要先相加时写 (2 + 3) * 4。' },
    practice: { title: '计算新的总价', description: '整数单价 price 为 5，数量 quantity 为 3。用 total 保存两者乘积，再输出 total。本题按整元计算。', target: '15\n', starter: 'int price = 5;\nint quantity = 3;\nint total = price + quantity;\nSystem.out.println(total);', hints: ['单价乘数量才是总价。', '找到 total 声明中的运算符。', '把 price + quantity 改成 price * quantity。'], answer: 'int price = 5;\nint quantity = 3;\nint total = price * quantity;\nSystem.out.println(total);', requires: { price: 'int', quantity: 'int', total: 'int' }, cases: [{ values: { price: 7, quantity: 2 }, output: '14\n' }] },
    checks: [
      { title: '算出铅笔总数', description: '每盒有 6 支铅笔，一共有 4 盒。用 int 变量 perBox、boxes 分别记录每盒支数和盒数，把总支数存进 int 变量 total，再输出它。', target: '24\n', starter: '', hints: ['先声明 perBox 和 boxes。', '总支数是每盒支数乘盒数。', '用 int total = perBox * boxes; 保存结果，再输出 total。'], answer: 'int perBox = 6;\nint boxes = 4;\nint total = perBox * boxes;\nSystem.out.println(total);', requires: { perBox: 'int', boxes: 'int', total: 'int' }, cases: [{ values: { perBox: 5, boxes: 3 }, output: '15\n' }] },
      { title: '计算剩余数量', description: 'int 变量 stock 保存 12，sold 保存 5。用 int 变量 left 保存库存减售出数量的结果并输出。', target: '7\n', starter: '', hints: ['先声明 stock 与 sold。', '剩余数量是 stock - sold。', '把差保存到 left，再输出 left。'], answer: 'int stock = 12;\nint sold = 5;\nint left = stock - sold;\nSystem.out.println(left);', requires: { stock: 'int', sold: 'int', left: 'int' }, cases: [{ values: { stock: 20, sold: 8 }, output: '12\n' }] },
      { title: '把两天练习加起来', description: 'int 变量 first 保存 4，second 保存 7。用 int 变量 total 保存两者之和，并输出。', target: '11\n', starter: '', hints: ['使用两个整数变量。', 'total 保存 first + second。', '输出 total，才能跟着输入数值变化。'], answer: 'int first = 4;\nint second = 7;\nint total = first + second;\nSystem.out.println(total);', requires: { first: 'int', second: 'int', total: 'int' }, cases: [{ values: { first: 8, second: 3 }, output: '11\n' }, { values: { first: 2, second: 5 }, output: '7\n' }] }
    ],
    takeaway: '我能让整数变量参与计算，并用新数据检查计算方法。'
  }
];
