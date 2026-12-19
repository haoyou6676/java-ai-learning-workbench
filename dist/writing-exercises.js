import foundations from './writing-foundations.js';
import oop from './writing-oop.js';

const intro = {
  J01: { title: '从零写一句问候', description: '自己写一条输出语句，向微光问好。文字和标点与目标一致。', target: '你好，微光！\n', answer: 'System.out.println("你好，微光！");', hints: ['使用本课的输出命令。', '要显示的文字放在英文双引号里。', '检查 System.out.println、括号和末尾的英文分号。'], explanation: '一条 println 输出一行文字，引号只标记文字范围。' },
  J02: { title: '从零写两步计划', description: '自己写两条输出语句，先显示“整理书桌”，再显示“开始练习”。', target: '整理书桌\n开始练习\n', answer: 'System.out.println("整理书桌");\nSystem.out.println("开始练习");', hints: ['目标有两行，需要两条语句。', '上面的语句先执行。', '每条 println 都有自己的括号、引号和分号。'], explanation: '按目标顺序书写，每条 println 结束后都会换行。' },
  J03: { title: '不看原代码，自己写正确', description: '从空白写一条输出语句，显示目标文字，再自己检查大小写和标点。', target: '我能自己检查代码。\n', answer: 'System.out.println("我能自己检查代码。");', hints: ['命令以大写 S 开头。', '文字放在成对的英文双引号里。', '完整语句以右括号和英文分号结束。'], explanation: 'System 大写 S，println 小写；双引号、括号配对，最后写分号。' },
  J04: { title: '从零写一张学习名片', description: '自己写三条输出语句，依次显示姓名、目标和计划。每条各占一行。', target: '姓名：小林\n目标：Java\n计划：每天练习\n', answer: 'System.out.println("姓名：小林");\nSystem.out.println("目标：Java");\nSystem.out.println("计划：每天练习");', hints: ['先数清需要三行输出。', '每行对应一条 println。', '检查姓名、目标、计划的先后与中文冒号。'], explanation: '把名片拆成三行，每行用一条完整的输出语句表示。' },
  J05: { title: '记录书的数量', description: '用 int 变量 books 保存 9。让输出语句读取 books，这样换一个数量也能用。', target: '9\n', answer: 'int books = 9;\nSystem.out.println(books);', requires: { books: 'int' }, cases: [{ values: { books: 4 }, output: '4\n' }], hints: ['先声明一个整数变量。', '用等号把 9 保存到 books。', '输出括号里写变量名，不加双引号。'], explanation: '变量先保存数量，输出时读取它；数量改变，输出也应跟着改变。' },
  J06: { title: '把地点填进一句话', description: '用 String 变量 city 保存“杭州”，再把它拼进“我在…学习。”这句话。', target: '我在杭州学习。\n', answer: 'String city = "杭州";\nSystem.out.println("我在" + city + "学习。");', requires: { city: 'String' }, cases: [{ values: { city: '成都' }, output: '我在成都学习。\n' }], hints: ['String 的 S 大写，城市文字放在双引号里。', '用加号连接前面的文字、变量和后面的文字。', 'city 是变量名，拼接时不要给它加双引号。'], explanation: 'city 保存城市；加号把固定文字与变量保存的文字连在一起。' },
  J07: { title: '比较两次记录', description: '用 int 变量 steps 保存 4 并输出。把同一个变量改成 9，再输出一次。', target: '4\n9\n', answer: 'int steps = 4;\nSystem.out.println(steps);\nsteps = 9;\nSystem.out.println(steps);', requires: { steps: 'int' }, updates: ['steps'], cases: [{ values: { steps: 2 }, output: '2\n9\n' }], hints: ['先声明变量，再输出第一次的值。', '重新赋值时只写变量名和等号。', '更新前后各输出一次，不要再次声明 steps。'], explanation: '同一个变量先存 4、后存 9；两次输出放在更新语句的前后。' },
  J08: { title: '计算总练习时间', description: '每天练习 15 分钟，连续练习 4 天。用 int 变量 minutes 和 days 分别保存这两个数，用 int 变量 total 保存算出的总分钟数，再按下方格式输出。', target: '累计：60\n', answer: 'int minutes = 15;\nint days = 4;\nint total = minutes * days;\nSystem.out.println("累计：" + total);', requires: { minutes: 'int', days: 'int', total: 'int' }, cases: [{ values: { minutes: 10, days: 3 }, output: '累计：30\n' }], hints: ['先准备每天的分钟数和天数。', '总时间是每天分钟数乘天数。', '把乘积保存到 total，再与“累计：”拼接输出。'], explanation: '先用变量做乘法，再把计算结果放进介绍文字；换数据后也要算对。' }
};

for (const task of Object.values(intro)) {
  task.starter = '';
  task.scaffoldNote = '在 main 的大括号里写语句。';
}

// Three different reasons to revisit each task, not three changes of a digit.
// Keep titles, expected results, answer code and saved variant indices stable.
const introRepairs = {
  J05: [
    ['int books = 7;\nSystem.out.println(books);',
      ['先确定是保存时就错了，还是读取时才错。','括号里读的是 books，往前找最后一次写入。','把右侧的初值 7 改成 6，保留变量输出。'],
      '声明先把 6 存进 books；println(books) 取出当时的数值。若把输出直接改成 6，换成另一批书就不对了。'],
    ['int days = 7;\nSystem.out.println("days");',
      ['运行时看见的是数字还是字母？','双引号里的 days 是四个固定字符，不会查找变量。','保留 days，去掉输出括号里的双引号。'],
      'days 和 "days" 不是同一个表达式。前者读取变量里的 7，后者只会显示字母 days。'],
    ['int solved;\nSystem.out.println(solved);\nsolved = 3;',
      ['找到程序第一次读取 solved 的那一行。','声明给出了名字和类型，但这个局部变量还没拿到值。','把最后的赋值移到输出之前，也可以在声明时直接写初值。'],
      '声明本身没有提供初值。必须在读取之前把 3 存进去；后面的赋值不能补救前面那次读取。']
  ],
  J06: [
    ['String language = "Java";\nSystem.out.println("正在学习：language");',
      ['结果中哪四个字应该固定，哪部分应该随变量变化？','引号包住的内容都按文字输出，变量名要放在引号外。','冒号后结束双引号，再用 + 接上 language。'],
      '先把固定文字“正在学习：”写到冒号，再连接 language 的值。换成其他课程，输出只变后半部分。'],
    ['String name = 小林;\nSystem.out.println("姓名：" + name);',
      ['先看报错中的名字是 name 还是小林。','小林没有双引号时，编译器会把它当作另一个名字去找。','给声明右侧的文字加英文双引号，拼接处的 name 不加引号。'],
      '“小林”是要保存的数据，不是另一个已声明的变量。用 "小林" 给 name 初值，后面的表达式才有文字可以读取。'],
    ['String mood = "期待";\nSystem.out.println(mood + "心情：");',
      ['比较结果的第一处不同，不是少字而是顺序变了。','拼接保留左右顺序，交换操作数可能改变结果。','把固定的 "心情：" 放在 + 左边，变量放在右边。'],
      '两个字符串的 + 是拼接。先取固定前缀再取 mood 的值，得到“心情：期待”；调换两项会得到“期待心情：”。']
  ],
  J07: [
    ['int progress = 1;\nprogress = 3;\nSystem.out.println(progress);\nSystem.out.println(progress);',
      ['在每次输出前写下当时格子里的数。','两次读取之间有没有写入？改早了会读到两次新值。','把 progress = 3; 移到两次 println 中间。'],
      '原来的 1 在第一次读取之前就被覆盖了。先读 1，再写 3，第二次读到的才是 3。'],
    ['int amount = 4;\nSystem.out.println(amount);\nint amount = 9;\nSystem.out.println(amount);',
      ['数一数本题需要几个变量，程序又声明了几次。','同一范围内不能重复声明 amount；更新不用再写类型。','只去掉第三行开头的 int。'],
      '第二次写 amount 是给原变量赋新值，不是新建另一格。打印 4 后更新，下一次读取才会得到 9。'],
    ['int score = 60;\nint old = score;\nSystem.out.println(score);\nscore = 80;\nSystem.out.println(old);',
      ['最后一行实际读的是哪一格？','old 存的是复制时的 60，不会跟着 score 更新。','最后读 score。题目不需要保留副本，可以删去 old 的声明。'],
      '复制发生在 score 还是 60 时。只更新 score 不会更新 old；前后两次都读 score，才能看到 60、80。']
  ],
  J08: [
    ['int perBox = 6;\nint boxes = 4;\nint total = perBox + boxes;\nSystem.out.println(total);',
      ['总数的单位是“支”，不是“支加盒”。','画四个盒子，每个盒子数六次。','把盒数乘每盒支数，使用 *。'],
      '把每盒的 6 重复 4 次是 6 + 6 + 6 + 6，而不是 6 + 4。计算 perBox * boxes，把 24 交给 total。'],
    ['int stock = 12;\nint sold = 5;\nint left = sold - stock;\nSystem.out.println(left);',
      ['库存足够时，剩余数量应该是哪种符号？','减法交换左右操作数会改变结果。','从原库存 stock 中减去 sold。'],
      '12 − 5 为 7，而 5 − 12 为 −7。减号左边放原有的库存，右边放这一次拿走的数量。'],
    ['int first = 4;\nint second = 7;\nint total = first + second;\nSystem.out.println(second);',
      ['算出来的数和打印出来的数，是否在同一个变量里？','逐行列出 first、second、total 三个名字对应的数。','保留求和那一行，最后打印 total。'],
      '加法的结果写入 total，并不会同时改动 second。读取第二天只能得到 7，读取 total 才是两天合计的 11。']
  ]
};
export function repairIntroTask(task, id, index) {
  const [starter, hints, explanation] = introRepairs[id][index];
  return { ...task, starter, hints, explanation };
}

export default { ...intro, ...foundations, ...oop };
