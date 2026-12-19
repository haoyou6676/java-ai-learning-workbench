const plans = {
  'J03-1': { wrong: ['int', "'B'"], targets: ['3000000000\n', 'A\n'], goals: ['访问次数是三十亿。修改保存它的类型，让程序能运行并输出这个数。', '保留 char 变量 grade，把等级改为字符 A，再把它输出。注意单引号与双引号的区别。'], words: [['long'], ['char']] },
  'J03-2': { wrong: ['total / count', '2000000000'], targets: ['2.5\n', '4000000000\n'], goals: ['总数为 5、份数为 2。修改平均值的计算，保留小数，输出 2.5。', '把两个 2000000000 相加。让加法按 long 计算，得到 4000000000。'], words: [['double'], ['long']] },
  'J03-3': { wrong: ['age', 'right'], targets: ['18\n', '2.25\n'], goals: ['年龄暂存为 18.8。明确去掉小数后输出整数 18。', '9 除以 4 应得到 2.25。让一个操作数以 double 类型参加除法。'], words: [['int'], ['double']] },
  'J04-1': { wrong: ['nextLine()', '"8"'], targets: ['6\n', '8\n'], goals: ['输入材料中有数字 6。选择合适的读取方式，把它作为整数输出。', '用 Scanner 从 System.in 读入十进制整数，再输出它的值。输入可能以 0 开头；换一组输入时，结果也要跟着变。'], words: [['nextInt'], ['in']], stdin: ['', '8\n'] },
  'J04-2': { wrong: ['(int) text', 'next()'], targets: ['22\n', 'learn Java\n'], goals: ['把带有首尾空格的文字 " 22 " 转成整数并输出 22。', '读取并输出完整一行 learn Java，保留中间的空格。'], words: [['parseInt'], ['nextLine']] },
  'J04-3': { wrong: ['', 'input.nextInt()'], targets: ['小周\n', '19:小王\n'], goals: ['数字在第一行、姓名在第二行。调整读取顺序，让程序输出小周。', '先运行，看看为什么只输出年龄和冒号。改成两次整行读取，把第一行转成 int，再与姓名一起输出 19:小王。'], words: [['nextLine'], ['nextLine']] },
  'J05-1': { wrong: ['score > 60', 'balance < price'], targets: ['及格\n', '可以买\n'], goals: ['分数是 60，规则是满 60 分及格。修改条件，让这一分数也输出及格。', '余额 30 元、书价 25 元。修改 if 条件，余额足够（包括刚好相等）时输出“可以买”，否则输出“余额不足”。'], words: [['if'], ['if']] },
  'J05-2': { wrong: ['&', 'temperature < 18 || temperature > 26'], targets: ['false\n', 'true\n'], goals: ['count 为 0。先判断再决定是否做除法，让程序安全输出 false。', '温度在 18 到 26 之间都算舒适，包含两端。用 && 连接两个条件，检查 23 并输出 true。'], words: [['&&'], ['&&']] },
  'J05-3': { wrong: ['case 2', 'return result'], targets: ['未知\n', '成年\n'], goals: ['编号 9 没有列在已知选项中。添加处理其他编号的分支，输出未知。', '保留 switch 的多行分支，把分支中的结果交回来，输出成年。'], words: [['default'], ['yield']] },
  'J06-1': { wrong: ['n += 2', 'n < 5'], targets: ['1\n2\n3\n', '15\n'], goals: ['用 while 依次输出 1、2、3。检查每轮结束时数字怎样变化。', '用循环把 1、2、3、4、5 都加进去，最后输出总和 15。'], words: [['while'], ['while', 'for']] },
  'J06-2': { wrong: ['i < 3', 'continue'], targets: ['0\n1\n2\n3\n', '1\n2\n3\n'], goals: ['用 for 从 0 开始输出四个数字，最后一个是 3。', '遇到 4 就结束整个循环，只输出前面的 1、2、3。'], words: [['for'], ['break']] },
  'J06-3': { wrong: ['System.out.print("")', 'int col = 0'], targets: ['***\n***\n', '1:1\n1:2\n2:1\n2:2\n'], goals: ['打印两行星号，每行三个。检查每一行结束时的换行位置。', '两行都从第 1 列开始，输出四对行列编号。'], words: [['for'], ['for']] },
  'J07-1': { wrong: ['return left - right', 'area(5, 4)'], targets: ['7\n', '25\n'], goals: ['让 add 方法交回两个整数的和。用 3 和 4 调用它，输出 7。', 'area 方法会把长和宽相乘。只改调用时传入的两个数，算出边长为 5 的正方形面积并输出 25。'], words: [['return'], ['area']] },
  'J07-2': { wrong: ['int', 'next(count)'], targets: ['3.0\n', '4\n'], goals: ['twice 接收小数并返回它的两倍。修改返回类型，用 1.5 调用后输出 3.0。', 'next 会返回比原数大 1 的结果。保存这个结果，让 count 从 3 变成 4。'], words: [['double'], ['next']] },
  'J07-3': { wrong: ['0', 'int[]'], targets: ['24\n', '9\n'], goals: ['修好阶乘的停止条件，计算 4 × 3 × 2 × 1，输出 24。', '保留 total(2, 3, 4) 的调用，把 total 的形参改成可变参数，输出总和 9。'], words: [['factorial'], ['total']] },
  'J08-1': { wrong: ['values.length', 'new int[4]'], targets: ['9\n', '5\n'], goals: ['从数组 {2, 5, 9} 中读取最后一项。修改下标，输出 9。', '创建能放五个整数的数组，再输出它的长度 5。'], words: [['length'], ['new']] },
  'J08-2': { wrong: ['col < grid.length', 'int value'], targets: ['1\n2\n3\n', '12\n'], goals: ['第一行一项、第二行两项。逐行读取所有数字，依次输出 1、2、3。', '保留增强 for 的写法，把 {2, 4, 6} 中每个值都加进总和，最后输出 12。'], words: [['for'], ['for']], checkEdit: ['sum += value', 'sum = value'] },
  'J08-3': { wrong: ['source', 'left == right'], targets: ['3\n', 'true\n'], goals: ['先复制数组，再修改副本。原数组的第一项应仍为 3。', '用 Arrays 的方法比较两个数组的内容，而非它们是否为同一个数组，输出 true。'], words: [['copyOf', 'clone'], ['equals']] },
  'J09-1': { wrong: ['compareTo', 'phrase.substring(0, 3)'], targets: ['true\n', 'Java\n'], goals: ['比较两个名字的文字内容是否相同，并输出 true。', '从 Java 学习的开头取出四个字母，只输出 Java。'], words: [['equals'], ['substring']] },
  'J09-2': { wrong: ['builder.append("item")', 'String.format("%s学习了%d天", name, days)'], targets: ['Java, 数组\n', '小禾学习了 5 天\n'], goals: ['在循环里追加当前项目，得到 Java, 数组。不要追加固定文字 item。', '修改 String.format 的格式串，使用名字和天数变量生成“小禾学习了 5 天”，按目标保留空格。'], words: [['append'], ['format']] },
  'J09-3': { wrong: ['StandardCharsets.US_ASCII', 'message.length()'], targets: ['6\n', '2\n'], goals: ['明确按 UTF-8 把你好转成字节，输出得到的字节数量 6。', '统计 A😀 的 Unicode 码点数量，输出 2；不要把它和 length() 混淆。'], words: [['UTF_8'], ['codePointCount']] }
};

// The second task is the visible repair step. The first remains available
// for opening older, saved practice drafts.
const repairNotes = {
  "J03-1": {
    hints: ["先看 grade 的类型，再比较实际输出和目标差在哪。","改动的是一个字符，不需要换成一整段文字。","把单引号内的 B 改为 A。"],
    focus: "char",
    explanation: "'B' 和 'A' 都是 char，赋值后的 grade 决定打印哪个字母。若改成双引号的 \"A\"，右边就变成 String，不能直接交给 char。"
  },
  "J03-2": {
    hints: ["先遮住等号左边，只判断两个加数各是什么类型。","两个二十亿都能放进 int，但它们的和超出了 int 上限。","给任意一个二十亿加 L，让这一步加法就按 long 算。"],
    focus: "long",
    explanation: "两边原来都是 int，先得到溢出后的 −294967296，再扩大到 long，错误已经发生。提前把一个操作数变成 long，和才是 4000000000。"
  },
  "J03-3": {
    hints: ["对照 2.0 和 2.25，哪一步先丢掉了余数？","目标变量是 double，不能倒过来改变右边两个 int 的除法。","先把一个操作数转为 double，例如 left / (double) right。"],
    focus: "double",
    explanation: "先算整数 9 / 4 只得 2，再转为 2.0。先把 4 转为 4.0，另一边也按浮点数参与，9.0 / 4.0 才是 2.25。"
  },
  "J04-1": {
    hints: ["两种读法碰巧都能输出 8。输入换成 42，原程序会读哪个来源？","new Scanner(\"8\") 会一直读固定文本，nextInt() 没有负责选择输入源。","把构造时传入的 \"8\" 换成不带引号的 System.in。"],
    focus: "标准输入 System.in",
    explanation: "Scanner 在构造时就确定了读哪里。传入 System.in 才从当前标准输入读，nextInt() 再把第一个整数记号转成数值。只写固定的 \"8\" 就无法通过换值测试。"
  },
  "J04-2": {
    hints: ["先指出 learn 和 Java 之间的字符。","next() 在默认分隔规则下读一个记号；空格会把这行分成两块。","在读取 goal 的位置改用 nextLine()。"],
    focus: "nextLine()",
    explanation: "next() 到第一个空格前停下，只交回 learn。nextLine() 取这一行的内容，包括中间的空格，不把行结束符放进结果。"
  },
  "J04-3": {
    hints: ["年龄读完后，扫描位置在 9 后还是下一行开头？","nextInt() 没有吃掉行尾，紧跟着的 nextLine() 得到当前行剩下的空串。","先用 nextLine() 拿年龄整行，交给 Integer.parseInt；第二次 nextLine() 才读姓名。"],
    focus: "nextLine()",
    explanation: "第一行读成 \"19\" 并越过行结束符，parseInt 把它转成 19。第二次按行读到“小王”。若只多读一次去掉残留行尾，虽能得到相同输出，却不是本题要练的整行策略。"
  },
  "J05-1": {
    hints: ["拿余额和价格分别比较 30 对 25、25 对 25、20 对 25。","前两组都应能买，条件只允许大于是不够的。","判断 balance >= price，或写等价的反向比较。"],
    focus: "if",
    explanation: "当余额是 30，30 >= 25 成立，执行“可以买”。余额为 25 时仍需购买成功；比较写成 > 会漏掉刚好够的情况。"
  },
  "J05-2": {
    hints: ["先判断现有表达式到底在找区间内还是区间外。","温度不能低于 18，同时不能高于 26。把两个条件都写完整。","用 temperature >= 18 && temperature <= 26。"],
    focus: "短路与 &&",
    explanation: "23 同时满足两项比较，所以结果为 true；18 与 26 各有一项取等号，也应为 true。17 和 27 各有一项不成立。Java 不能写 18 <= temperature <= 26。"
  },
  "J05-3": {
    hints: ["这段 switch 是在给 text 赋值，哪个位置在等结果？","多句分支需要把局部变量交给 switch 表达式，而不是退出 main。","把分支末尾的 return result; 改为 yield result;。"],
    focus: "yield",
    explanation: "匹配到 18 后先在块内生成“成年”，再用 yield 交出这个值。赋值完成才会执行 println。不能用 return 跳出这个 switch 表达式。"
  },
  "J06-1": {
    hints: ["在纸上记下循环体每次看到的 n。","当 n 从 4 更新到 5，下一次检查会允许它进入吗？","把循环条件改为 n <= 5，保留每轮末尾的自增。"],
    focus: "while 或 for 循环",
    explanation: "原条件只加到 4，和为 10。允许 5 进入才能得到 15；下一次 n 是 6，循环停止，不再累加。"
  },
  "J06-2": {
    hints: ["实际输出里，4 后还有哪些本不该出现的数？","跳过这一轮仍会走到下一轮，题目要的是结束整个循环。","把 if 里的 continue 改成 break。"],
    focus: "break",
    explanation: "1、2、3 没有触发条件，会走到输出。n 为 4 时 break 直接离开循环，不会再处理 5 到 8；continue 只会跳过打印 4 的那次。"
  },
  "J06-3": {
    hints: ["逐行圈出第一对坐标，哪个编号从 0 开始了？","列号在每次进入内层循环时重新初始化，要让它恰好取两次值。","让 col 从 1 起步，仍然走到 2。"],
    focus: "for 循环",
    explanation: "原先 0、1、2 共有三列，所以两行会产生六对。改成每行都从 1 到 2，就依次得到 1:1、1:2、2:1、2:2。"
  },
  "J07-1": {
    hints: ["方法返回的是什么量？调用点分别给宽和高传了什么数？","area(5, 4) 计算的是长方形，方法内的乘法没有错。","边长都为 5，调用 area(5, 5)。"],
    focus: "area 方法",
    explanation: "第一个 5 交给 width，第二个 5 交给 height。方法内算出 25 并返回；调用处把它存进 square，才能打印 25。"
  },
  "J07-2": {
    hints: ["把方法里的 value 和外面的 count 分成两格。","next(count) 确实算出 4；检查调用点有没有接住这个返回值。","改为 count = next(count);，再读 count。"],
    focus: "next 方法",
    explanation: "实参 3 的副本交给 value。交回 4 不会自动把外面的 count 改成 4；赋值才会真正更新调用者的变量。"
  },
  "J07-3": {
    hints: ["数一数调用点给出了几个实参，方法签名又要求几个数组。","不要把三个实参改成一个数组；本题要由方法声明支持可变个数。","在最后一个参数位置写 int... values。"],
    focus: "total 方法",
    explanation: "普通 int[] 参数需要传入一个数组。可变参数声明允许传入分开的 2、3、4，这次调用把它们收进数组，方法内部仍能逐个累加到 9。"
  },
  "J08-1": {
    hints: ["分开记录数组长度和最后一个下标。","new int[4] 的 4 表示格数，不是最大下标。","创建 new int[5]，继续输出 counts.length。"],
    focus: "new 创建数组",
    explanation: "五个位置的下标是 0、1、2、3、4；创建时应该写格数 5，读取长度时也得到 5，而不是 4。"
  },
  "J08-2": {
    hints: ["每一轮结束后，sum 是截至当前的总和，还是只留下最后读到的值？","增强 for 已经逐个拿到 2、4、6；要让本轮同时读到旧 sum。","把覆盖写成累加：sum += value;。"],
    focus: "for 循环",
    explanation: "若每轮直接赋值，sum 依次变为 2、4、6。把旧和与本轮的值相加再保存，变化才是 0 → 2 → 6 → 12。value 是元素值，不是下标。"
  },
  "J08-3": {
    hints: ["两次写出的数组初值相同，是否意味着它们是同一个对象？","== 对两个数组引用比较身份，题目问的是长度和各个位置的值。","用 java.util.Arrays.equals(left, right) 比较。"],
    focus: "Arrays.equals",
    explanation: "两次创建得到两个数组，直接比较引用是 false。二者长度都是 2，且对应的值依次都为 1、2，所以按一维 int 数组内容比较为 true。"
  },
  "J09-1": {
    hints: ["从 0 标出 J、a、v、a 的位置。","substring 的第二个位置不属于结果；不要把它当成最后要保留的下标。","起点仍为 0，把终点从 3 改为 4。"],
    focus: "substring",
    explanation: "范围 [0,3) 只包含 J、a、v。[0,4) 多保留位置 3 上的 a，正好在后面的空格前停止。"
  },
  "J09-2": {
    hints: ["逐字符对照目标，把差异定位到数字前后。","%s 和 %d 负责插入数据，不会自动替你在两边留空格。","在格式串的 %d 前后各加一个英文空格。"],
    focus: "String.format",
    explanation: "%s 读取 name，%d 读取 days，两个实参顺序不变。把空格放在格式串里，结果才会是“小禾学习了 5 天”，只在源码逗号后空一格不影响输出。"
  },
  "J09-3": {
    hints: ["A 和表情符号在 UTF-16 中分别占多少个单元？","length() 得到的 3 可用作终点，却不是本题要统计的码点数。","调用 message.codePointCount(0, message.length())。"],
    focus: "codePointCount",
    explanation: "在 [0,3) 内，A 占一个单元，表情的高、低代理合起来只贡献一个码点。结果是 2；码点数量也不等于所有文字的可见字形数量。"
  },
};

export function programForFragment(fragment, id, kind) {
  const imports = [];
  fragment = fragment.replace(/^import [^\n]+;\s*$/gm, line => { imports.push(line.trim()); return ''; }).trim();
  let helpers = '', body = fragment;
  if (id === 'J07-1' && kind === 'practice') { helpers = fragment; body = 'System.out.println(add(3, 4));'; }
  if (id === 'J07-1' && kind === 'check') helpers = 'static int area(int width, int height) {\n    return width * height;\n}';
  if (id === 'J07-2' && kind === 'practice') { helpers = fragment; body = 'System.out.println(twice(1.5));'; }
  if (id === 'J07-2' && kind === 'check') { [helpers, body] = fragment.split('// 以下放入 main'); }
  if (id === 'J07-3') { helpers = fragment; body = kind === 'practice' ? 'System.out.println(factorial(4));' : 'System.out.println(total(2, 3, 4));'; }
  const indent = (text, spaces) => String(text).trim().split('\n').map(line => ' '.repeat(spaces) + line).join('\n');
  return (imports.length ? imports.join('\n') + '\n\n' : '') + 'public class Main {\n' + (helpers ? indent(helpers, 4) + '\n\n' : '') + '    public static void main(String[] args) {\n' + indent(body, 8) + '\n    }\n}';
}
export function codeExercise(task, id, kind, objective) {
  const plan = plans[id], position = kind === 'practice' ? 0 : 1;
  const guidance = position === 1 ? repairNotes[id] : null;
  const solution = task.template.replace('___', task.answers[0]);
  let starter = task.template.replace('___', plan.wrong[position]);
  if (position === 1 && plan.checkEdit) starter = starter.replace(...plan.checkEdit);
  return {
    title: task.title.replace(/^补齐/, '修改'),
    description: plan.goals[position],
    target: plan.targets[position],
    starter: programForFragment(starter, id, kind),
    answer: programForFragment(solution, id, kind),
    stdin: plan.stdin?.[position] || '',
    ...(id === 'J04-1' && guidance ? { verificationCases: [{stdin:'0042\n',target:'42\n'}] } : {}),
    requirements: [{ any: plan.words[position], message: '输出符合目标。请再检查是否使用了本题要求的' + (guidance?.focus || plan.words[position].join(' 或 ')) + '。' }],
    hints: guidance?.hints || [objective, plan.goals[position], task.explanation],
    explanation: guidance?.explanation || task.explanation,
    legacyTemplate: task.template,
    legacyKind: kind,
    lessonId: id
  };
}
export function migrateCode(task, code) {
  if (!code.trim()) return task.starter;
  if (/\bclass\s+Main\b/.test(code) || !task.legacyTemplate) return code;
  return programForFragment(task.legacyTemplate.replace('___', code), task.lessonId, task.legacyKind);
}
