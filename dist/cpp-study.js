import {pages} from './cpp-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

const setup = '把当前版本单独保存为 UTF-8 的 main.cpp。在文件所在目录执行 g++ -std=c++17 main.cpp -o study，成功后在 PowerShell 运行 .\\study.exe，或在 Linux / macOS 运行 ./study。';
const bridges = {
  'cpp-1':['先把示例完整运行一次。下一次只改双引号里的字，重新编译再运行。示例中的 // 和它后面的说明是给人读的注释，不会显示在结果里。'],
  'cpp-2':['int pages = 6, days = 7; 是把两个整数写在同一条声明里。逗号隔开两个名字，行末的分号结束声明。先在纸上换成 6 × 7，就能看出乘号两边该放谁。'],
  'cpp-3':['double 是可以保存小数的类型。static_cast<double>(total) 可以读作“取出 total 的值，转成 double 参与这次计算”。原来的整数变量仍然是整数。'],
  'cpp-4':['只有一句话时可以省掉分支的花括号。刚开始建议写全，尤其是想多加一句输出时，先看这句话该放在哪一对括号里。'],
  'cpp-5':['先令 i 为 1，判断 i 是否还没超过 5，再把 i 加进 total。做完这轮才执行 ++i。每轮开始时，total 都恰好是此前各项的和，这个一直成立的关系就叫循环不变量。'],
  'cpp-6':['使用 string 时包含头文件 string。title += " course" 表示接在原文字后面；title.at(1) 读第二个位置。先拿 ABC 试，位置 0 存 A，位置 1 存 B。在 UTF-8 里，A 占一个字节，“云”占三个，所以 “A云” 的 size() 是 4。'],
  'cpp-7':['头文件 vector 提供这个容器。和 array 不同，尖括号只写元素类型。想提前给增长留空间，可以用 reserve(8)；它只保证容量至少为 8，不会填入八个值。'],
  'cpp-8':['读 int doubleMinutes(int n) 时，先看括号里的输入 n，再看开头的 int，那是输出给调用者的结果类型。这里函数写在 main 前面，调用处已经能看到它的定义。'],
  'cpp-9':['void 表示这次调用不返回一个供你接住的值。increment(count) 执行完，再到下一行读取 count。若只要计算新值而不打算动原数，上一节的只读写法更合适。'],
  'cpp-10':['花括号里的初值依次对应字段的声明顺序。向量里放两条记录时，外层括号表示整组，里面每一对括号只负责初始化一条。结构体定义末尾还有一个分号。'],
  'cpp-11':['Timer timer(20) 把 20 交给构造函数的参数 n。冒号后的 minutes(n) 就是用 n 给字段设初值。explicit 要求这里明确写出构造意图，避免整数悄悄被当作计时器。'],
  'cpp-12':['records.find("A") 是在表里按键查。位置有效时，it->second 就是那条记录的值。示例里的“条件 ? 甲 : 乙”会在条件成立时取甲，否则取乙。'],
  'cpp-13':['自定义比较时，两个参数 a、b 代表正在比较的两项。返回 a < b 表示较小的排在前面。拿两个 5 试，谁也不该排在自己前面，所以不能写成 <=。'],
  'cpp-14':['count_if 接受三个部分：起点、终点标记和判断规则。40 得到假，60 和 90 各得到一次真，所以计数从 0 变成 2。'],
  'cpp-15':['同一块里先构造完成 A，再构造完成 B，正常离开时就先清理 B，再清理 A。可以在内层多建一个 Guard，数一数“清理”会出现几次。'],
  'cpp-16':['头文件 memory 提供 make_unique。要把 source 交给另一个变量，还要包含 utility，再写 auto target = std::move(source);。交接后可以检查 source 是否为空，访问整数要用 target。'],
  'cpp-17':['把 T 换成 int 再读一遍：返回类型和两个参数都变成了 int。纠错题里的 T{} 对 int 来说是 0，它不等于调用时传进来的那个数。'],
  'cpp-18':['示例把异常对象交给 catch，e 是接住它的名字，e.what() 取出创建异常时写的说明。这里负数无效和练习里要求严格为正是两种不同的规则。'],
  'cpp-19':['包含 sstream 头文件后，给 istringstream 一段带空格的文字。每个 >> 都从上一次停下的位置接着取，右边的变量决定这次尝试读什么。'],
  'cpp-20':['virtual 后的方法可以由派生类重写。若声明末尾写 = 0，表示这个方法是纯虚函数，基类因此不能直接创建对象。练习中由 Reading 提供具体方法。'],
  'cpp-23':['auto 让编译器按元素推断类型，这里是 int。再加上 & 才会绑定到原来的那一格。第二次遍历只读结果，按值读取就够了。'],
  'cpp-24':['main 的 argc 是参数个数，程序名也占一项。执行 study minutes.txt 时，argv[1] 才是文件名。不给文件名就用内置样本，给了但打不开则向 cerr 报错并返回状态 1。','find_first_not_of 寻找第一个不是空格、制表或回车的位置。返回 string::npos 表示整行没有实际内容，直接跳过。long long 用来给总和留出比常见 32 位 int 更大的范围。','summarize 接收输入流引用，所以文件和字符串都能交给同一套逻辑处理。网页的对照实验改的是内置样本，运行时不要另外传文件名。'],
  'cpp-25':['if 里创建的 current 在这条 if 结束时就放手了。如果把它移到外层保存，即使 backup 也放手，对象仍会活到 current 放手为止。'],
  'cpp-27':['删除规则返回真的项会被排除。保留项仍按原来的相对顺序排列。调用 erase 以前，新的结尾之后不是可靠的“已删除清单”。'],
  'cpp-28':['单独写 std::move 并没有搬走整数。示例中是新指针接收这个结果，完成移动构造。整数仍在原处，变化的是以后由谁负责释放。']
};
const reviews = [
  [
    ["cpp-focus-assign","int a = 5; int b = a; a = 8; 最后 b 是几？",["8","5","13"],1,"创建 b 时存入的是 5，后面只改了 a。","找到最后一次写入 b 的位置。"],
    ["cpp-3","9 页平分两天，哪种写法直接得到 4.5？",["static_cast<double>(9 / 2)","9 / 2","static_cast<double>(9) / 2"],2,"左边先变成 double，除法才保留小数部分。","先算最里面那层括号。"]
  ],
  [
    ["cpp-focus-logic","n 为 0，n != 0 && 9 / n > 2 怎样求值？",["左边为假，跳过右边","先算出商 0","两边都执行"],0,"内置逻辑与在左边为假时就能结束。","找出先检查的条件。"],
    ["cpp-focus-flow","从 1 数到 6，跳过 3，在 5 处退出，其他数相加得到多少？",["10","12","7"],2,"实际参加求和的是 1、2、4。","写出真正执行加法的编号。"]
  ],
  [
    ["cpp-focus-line","输入只有一行 Red Sun，getline 读进字符串后长度是多少？",["7","6","3"],0,"三个字母、一个空格、三个字母。","空格在行内，换行在末尾。"],
    ["cpp-19","从文本 2 x 读两个整数，检查两次都成功才做乘法。会执行乘法吗？",["会，得到 0","不会","会，得到 2"],1,"第二项不符合整数格式，整个提取条件不成立。","把两次读取分开看。"]
  ],
  [
    ["cpp-focus-array","数组是 3、7、2，第一项和下标 2 的元素相加得到什么？",["5","10","9"],0,"下标 2 对应第三项，所以是 3 加 2。","把 0、1、2 写到元素下方。"],
    ["cpp-focus-index","空向量先追加 0 再追加 8，front 和 back 依次为多少？",["8 和 0","0 和 8","空和 8"],1,"零占据了一个位置，最后加入的是 8。","按追加的顺序画出元素。"]
  ],
  [
    ["cpp-focus-value","函数按值接收 n，返回 n 加 1。x 为 3，执行 x = f(x) 后 x 是多少？",["3","5","4"],2,"函数里的副本不直接修改 x，但调用者把返回值写回了 x。","留意函数调用左边的等号。"],
    ["cpp-23","向量 2、3 先用 auto 逐项加一，再用 auto& 逐项乘二，最终是什么？",["6、8","4、6","2、3"],1,"第一次修改副本，第二次才真正写入原向量。","把两轮循环分开画。"]
  ],
  [
    ["cpp-focus-method","计划 a 的目标 10、完成 4，复制给 b 后把 b 的完成量改成 7。a.left() 是几？",["3","7","6"],2,"读的是 a，副本 b 的改动不会影响它。","看点号前的名字。"],
    ["cpp-15","同一块中先建普通局部对象 A 再建 B，正常离开时谁先析构？",["B","A","同时"],0,"同一块中的这些局部对象按构造完成的相反顺序销毁。","从块末尾倒着看创建顺序。"]
  ],
  [
    ["cpp-12","表中只有 Kai 对应 0，查询 Kai 后 it 与 end 的关系是什么？",["相等","不能比较","不相等"],2,"判断的是键是否存在，和存的数是不是零无关。","先查名字，再看数字。"],
    ["cpp-22","optional 中存着 0，调用 value_or(80) 有什么结果？",["0","80","没有返回值"],0,"实际有值，备用值不起作用。","先判断有没有值。"]
  ],
  [
    ["cpp-focus-lambda","创建规则时按值捕获门槛 4，规则是大于门槛。外部改成 9 后传入 7，得到什么？",["假","真","无法编译"],1,"规则保存的是 4，7 大于 4。","找准捕获的时间点。"],
    ["cpp-27","向量 5、1、6、2 完成 remove_if 和 erase，删除小于 3 的项，留下什么？",["5、6","1、2","6、5"],0,"返回真的两项被删，保留项相对次序不变。","给满足删除条件的项画叉。"]
  ],
  [
    ["cpp-28","a 独占整数 8，移动构造 b 后给 *b 加 1。此时哪种说法成立？",["a 指向 8，b 指向 9","b 指向 9，a 为空","两个指针都指向 9"],1,"转移的是唯一所有权，接收方操作原来的整数。","先标明目前谁负责释放。"],
    ["cpp-25","共享对象只有一个拥有者，另有一个弱观察者。先把 lock 的成功结果保存在变量里，再重置原拥有者。对象还在吗？",["不在，观察者不拥有","不在，reset 总会立刻销毁","在，临时拥有者还在"],2,"保存下来的共享指针也持有一份所有权。","区分观察者和锁定的结果。"]
  ],
  [
    ["cpp-17","模板参数写成同一个 T，直接用 3 和 2.5 推断两个按值参数会怎样？",["自动都用 double","两次推断冲突","自动都用 int"],1,"一个实参推断为 int，另一个为 double。可以先统一成同一类型。","看两处 T 是否一致。"],
    ["cpp-20","基类虚函数返回 2，派生类重写返回 5。通过基类引用调用，再复制成基类对象调用，依次是多少？",["2 和 5","5 和 5","5 和 2"],2,"引用保留真实对象，复制成基类对象只留下基类部分。","两次操作有没有创建新的基类对象？"]
  ],
  [
    ["cpp-18","规则只拒绝负时长。传入 0 时会走哪条路？",["正常返回","抛出并捕获","重新请求输入"],0,"0 不小于 0，抛出语句不会执行。","把 0 放进判断式。"],
    ["cpp-focus-strict","一行是 3 个空格、9、2 个空格，按单个非负整数的规则怎样处理？",["拒绝尾部空格","当成空行","接收 9"],2,"提取整数跳过前导空格，后面也没有第二个词。","试着再读一个非空白词。"]
  ],
  [
    ["cpp-24","文件依次有空行、0、-3、5x、7。两列结果是什么？",["7 2","12 1","7 3"],0,"空行跳过，零合法，负数和带杂字的行各拒绝一次。","逐行列出对总数和拒绝数的贡献。"],
    ["cpp-focus-verify","错误程序把合法零也算成坏行。哪份单行数据可以发现这个问题？",["8","0","-1"],1,"零应该得到 0 0，错误程序得到 0 1。","找一条总和不变、拒绝数会变的输入。"]
  ]
];
function prepare(l,index,all) {
  const p=pages[l.id];
  const [before,after,changed]=p.edit;
  const rule=l.paragraphs.at(-1);
  const preview=text=>text.trimEnd().replaceAll('\n','；');
  const compare={label:'对照输出',observe:'只改这一处，控制台会怎样变化？',
    rows:[['原程序',preview(l.expectedOutput)],['改动后',preview(changed)]],note:'分号表示换行。完整程序见代码示例。'};
  const reading={layout:'pairs',topic:p.topic,opening:p.opening || l.objective,lead:p.lead,rows:p.rows,compare,core:2,rules:[rule]};
  const concepts=[],knowledgePoints=[],paragraphs=[];
  function section(title,body,terms=[]) {
    const start=paragraphs.length;
    paragraphs.push(...body);
    for (const [term,detail] of terms) {
      knowledgePoints.push({term,detail,paragraph:paragraphs.length,anchor:title});
      paragraphs.push(term+'：'+detail);
    }
    concepts.push({title,start,end:paragraphs.length,definition:paragraphs[start]});
  }
  const head=p.heading, deep='换个条件再想想';
  const hasOpening = l.paragraphs[0]===reading.opening;
  const [first,...more] = l.paragraphs.slice(hasOpening ? 1 : 0,-1);
  section(head,[first,...(bridges[l.id] || []),rule]);
  section('代码里的写法',[],l.terms);
  section(deep,more);
  const chapterChallenge=l.chapter!==all[index+1]?.chapter;
  const final=chapterChallenge ? reviews[l.chapter-1] : [];
  const theoryChecks=[...l.theoryChecks,...final.map(([,prompt,choices,key,why])=>['章末练习',prompt,choices,key,why])];
  const revisit=l.theoryChecks.map(()=>head);
  const chapterRevisit=final.map(([id])=>[id,pages[id].heading]);
  const choiceHints=theoryChecks.map(([, , choices],i)=>choices.map(()=>final[i-revisit.length]?.[5] || l.tip));
  const change=(before.includes('\n') || after.includes('\n') ? '↵ 表示换行。' : '')+`把「${before.trim().replaceAll('\n',' ↵ ')}」换成「${after.trim().replaceAll('\n',' ↵ ')}」，其余部分不动。`;
  const bookLab={title:p.topic,source:l.example,alternate:l.example.replace(before,()=>after),change,setup,
    task:(l.exampleInput ? '两个版本都输入 '+l.exampleInput.trim()+'。' : '')+'先预测哪一行输出会变，再单独运行改动版，核对变化的原因。',
    expected:`原程序：\n${l.expectedOutput.trimEnd()}\n改动后：\n${changed}`,check:p.rows[1][1]};
  const lab=l.id==='cpp-focus-verify' ? {
    title:'用真实的汇总函数跑四组检查',
    files:all.find(item=>item.id==='cpp-24').supportFiles.filter(([name])=>name==='verify.cpp'),
    steps:[
      '下载 verify.cpp，或使用上一课项目中的同名文件。它保留了上一课的汇总函数，把 main 换成了四组检查。只编译这一个文件。',
      '执行 g++ -std=c++17 verify.cpp -o verify，再运行 ./verify 或 PowerShell 中的 .\\verify.exe。每组会显示名称、实际的两列数和检查结果。',
      '把 verify.cpp 里拒绝负数的 value < 0 暂时改成 value <= 0。重新编译运行，找到误判零值的那一组，再改回去复测。'
    ],
    verify:'原版有四行 OK。改动后只有 zero 显示 FAIL，此时合计仍为 0，但拒绝数从 0 变成了 1。'
  } : l.lab.title==='在自己的电脑巩固本课' ? {title:p.topic,steps:[setup,bookLab.task,change],verify:bookLab.expected} : l.lab;
  const {description,starter,answer,target}=l.practice;
  const rows=[['改动前',starter],['一种改法',answer],['预期结果',target]];
  const steps=[...new Set([...l.exampleAnnotations.map(([,note])=>note),p.rows[0][1]])];
  const exampleFocus=steps.includes(l.exampleNote) ? p.lead : l.exampleNote;
  return {...l,reading,objective:reading.opening,concepts,paragraphs,knowledgePoints,conceptOverview:false,
    studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge,chapterRevisit,
    bookLab,lab,exampleFocus,walkthrough:steps,variationNotes:{description,steps,rows},textbook:{title:'Learn C++ · '+l.title,url:p.url}};
}
export function cppLessons(course) {
  if(course.id!=='cpp') throw Error('此讲义只适用于 C++ 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if(line.startsWith('````')||line.startsWith('[Learn C++')) return line;
  if(line.startsWith('`')&&line.includes('`：')) {
    const end=line.indexOf('`：');
    return line.slice(0,end+1)+markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g,'\\$&');
}
export function handout(course,l,lessons) {
  return lessonMarkdown(course,l,lessons,'cpp',markdownText);
}
export function modelHandout(course,lessons) {
  const index=['# C++ · 示范讲义与章节索引','## 从第一句输出到文件报告',
    '第一次接触编程可以直接从第一章开始。每一课都能单独运行，不要把两份完整示例放进同一文件。',
    '1. 先读问题，挑一个值，看它从哪里来，在哪一步发生变化。',
    '2. 对照原程序和改动版。遇到指针或引用，标出谁在改原对象，谁拿到的是副本。',
    '3. 先修复给出的程序，再换一组数据独立写一次。章末题可以帮你找到需要回看的那一课。',setup];
  let chapter;
  for(const l of lessons){
    if(l.chapter!==chapter){ chapter=l.chapter;index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`); }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
