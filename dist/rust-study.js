import {pages} from './rust-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

const setup = '网页按 Rust 2021 运行。要在本地试，请把一份完整程序存为 UTF-8 的 main.rs，执行 rustc --edition=2021 main.rs -o study。编译成功后，PowerShell 执行 .\\study.exe，其他常见终端执行 ./study。';
const bridges = {
  "rust-1": ["控制台就是显示结果的地方。先保留 fn main() 和它的外层花括号，每要另起一行，就在里面加一句 println!。注意区分包住程序的花括号和引号里等着填内容的 {}。"],
  "rust-2": ["把 minutes += 5; 展开看就是 minutes = minutes + 5;。如果再写一个 let minutes = minutes + 5;，则是用同一个名字声明新变量，旧变量并没有被改写，这叫遮蔽。"],
  "rust-3": ["把 if 到 else 的整段暂时换成“通过”，就只剩一条熟悉的 let。每个分支最后的文字保留双引号，不在它后面加分号；整条声明的分号放在最后一个右花括号外。"],
  "rust-4": ["范围还可以换成数组。for n in [3, 0, 5, -2] 会依次拿到四个数。若问有几个正数，就在 if n > 0 内写 count += 1，增加的是次数，不是 n 本身。"],
  "rust-5": ["双引号写下的文字可以直接用来读；需要在末尾继续写时，用 String::from 建立可增长的字符串，给变量加上 mut。调用方法时，点号左边就是这一次要处理的对象。"],
  "rust-6": ["想把列表里的数加起来，先在循环外写 let mut sum = 0;，再用 for n in items { sum += n; }。这个写法会把列表交给循环，因此本题把读长度、取单项的操作放在遍历前。"],
  "rust-7": ["如果要算剩余量，可以写两个参数 target: i32, done: i32。调用 remaining(30, 18) 时按位置配对，函数末尾的 target - done 就是 12。这里 i32 表示带正负号的整数。"],
  "rust-8": ["如果交出原件后不再用它，直接移动就够了。这里需要两份能分开改的内容，才先复制。只想看一眼原文时，还有下一课的借用办法。"],
  "rust-9": ["调用处的 & 表示借给函数看。参数处写 &str，既能接收借来的 String 内容，也能接收引号里的文字。判断是否全是空白时，text.trim() 先略过两端空白，再用 is_empty() 看有没有内容。"],
  "rust-10": ["先用 let mut title 让原变量可改，调用处写 &mut title 借出去，参数处写 text: &mut String 表明函数需要修改。若在副本上追加又丢掉副本，原文自然不变。"],
  "rust-11": ["item.active_minutes() 的点号左边是当前记录，方法里面的 self 就指这条记录。&self 只借读它。换一条记录调用时，同一套判断会读到另一组字段。"],
  "rust-12": ["enum 列出可能状态。State::Done(20) 选中 Done 这一种，并带上 20。match 逐个对照左侧的模式，找到符合的那行，执行 => 右边的表达式。"],
  "rust-13": ["Option 就是标准库提供的两种状态。把 Some(n) 看成上一课的 Done(n)，匹配成功时拿到里面的数字。需要默认值时，value.unwrap_or(5) 对 Some(0) 仍会交回零。"],
  "rust-14": ["Result<i32, _> 的第一项写明成功时要得到 i32，第二项留给编译器推断。文字里只要混入一个多余的字母，整段就不能按整数处理。保留分支，别把失败一律改成零。"],
  "rust-15": ["读到 ? 时，可以先在纸上写两行：Ok(n) 就继续用 n，Err(e) 就返回错误。输入 -3 时第一关成功，第二关才执行 return Err(...)。两关都通过才走到末尾的 Ok(n)。"],
  "rust-16": ["filter 为了决定是否留下当前项，会把它借给判断函数。前面已经 copied，闭包拿到的是 &i32，所以用 *n 读数字。不写 copied 时，iter 给的是 &i32，判断时又借一次，对应 **n。"],
  "rust-17": ["entry(name) 找到这个键对应的位置。or_insert(0) 只在缺失时填零，然后交回可变引用。开头的 * 让 += 改到那一格里。读取时 get 返回 Option，这里没有查到才借用备用的零。"],
  "rust-18": ["先看 impl Score for Quiz 里面如何从字段读出分数，再回到 read_score。后者只要求能调用 score，不要求一定有 points 字段。另一种记录只要实现相同约定，也能传入。"],
  "rust-19": ["Guard 不用存字段，只为了让我们看见清理的时机。_guard 仍然是一个绑定。若想提前归还，可以调用 drop(_guard)，它会接走这个值；之后不能再拿它使用。"],
  "rust-20": ["&[Session] 表示借用一段学习记录。循环里 item 指向当前那一条，用点号读两个字段。先让 sum 从零开始，如果传入 &[]，循环一轮都不进，结果自然是零。"],
  "rust-21": ["示例只算小整数。sum::<i32>() 求和，len() 给出 usize 类型的长度，转成 i32 后再做整数除法。用 {:?} 就能把 Some 和里面的值一起打印出来。换成求最大值时，iter().copied().max() 直接给出 Option，空输入也是 None。"],
  "rust-22": ["这里 first 返回的 &str 借自输入，原来的 String 仍在 main 里。unwrap_or(\"\") 给没有词的情况补空串，所以空白输入打印为 []。想取最后一个词，把 next() 换成 last()，再设置需要的备用文字。"],
  "rust-23": ["返回的每一对数据由行号和借自 text 的一行组成，所以只有 text 和返回行共享 'a。错误提示是程序里的固定文字，写成 &'static str。无匹配返回 Ok 包着的空列表，空白关键词则返回 Err。命令行用 eprintln! 写错误，ExitCode 表明执行成败。独立题直接用 for 和 push 就行；参考解用 then_some 把命中行号包成 Some，再用 filter_map 只收集有值的项。"],
  "rust-24": ["签名中的 'a 把两份输入和返回值联系起来。调用者要在两边都有效的那段时间里用完结果。若把结果存起来，等内层的 String 被释放后才打印，编译器不会放行。加一个标注并不会让字符串活得更久。"],
  "rust-25": ["progress::Counter::new 从模块走到类型再调用创建函数。Self 在这里就是 Counter。外面没有直接写字段的权限，因此更新都会经过 add。saturating_add 超出整数范围时停在边界，max(0) 再守住下限。"],
  "rust-26": ["format! 和 println! 都能填入数字，但 format! 生成 String，不会自己打印。示例确定两组样本的走向，分别用 unwrap() 和 unwrap_err() 取出成功值和错误。只查第一行时，可用 next().ok_or(\"empty\") 把 None 转成 Err，后面再用问号处理。"],
  "rust-27": ["channel() 交回一对端点，tx 发送，rx 接收。move 把 tx 交给新线程。若消息还没到且发送端还在，recv 会等；所有发送端都已离开且没有剩余消息时，它返回错误。"],
  "rust-28": ["先改，再用 iter 只读求和，最后才把 scores 交给 into_iter。format! 把每个数字写成一段带前缀的文字，join(\" \") 在相邻标签之间补一个空格。写练习时，*n *= 3 左边的星号取出可写位置，后面的 *= 表示乘完写回。"]
};
const reviews = [
  [
    ["rust-focus-div","11 厘米剪成每段 4 厘米，整段数和余量是多少？",["3 段余 2","2 段余 3","2 段余 0"],1,"两段用去 8 厘米，余下 3 厘米。","把总长写成段长乘段数加余量。"],
    ["rust-2","let mut n = 3; n += 4; n += 2; 最后是几？",["6","5","9"],2,"先把 7 写回，再加 2。","每次写回后都记下新值。"]
  ],
  [
    ["rust-3","免票条件是年龄小于 6 岁，恰好 6 岁会走哪条路？",["else","免票分支","两边都执行"],0,"严格小于不含等于。","把年龄代入比较式。"],
    ["rust-4","只数 1..5 里的偶数，计数器从零加到几？",["3","4","2"],2,"范围内只有 2 和 4 是偶数。","列出范围，再用取余判断。"]
  ],
  [
    ["rust-7","函数末行是 n + 1;，声明返回 i32，没有其他返回语句，结果呢？",["编译报错","交回 n + 1","交回零"],0,"分号让末行不再提供需要的整数。","观察最后一个分号。"],
    ["rust-6","列表原有 3 项，追加一项，新增值的下标是多少？",["4","3","2"],1,"此前的下标是 0、1、2。","从第一个位置开始编号。"]
  ],
  [
    ["rust-8","b 从 a.clone() 得到 String，只给 b 追加 !，a 有什么变化？",["不变","也多一个 !","不能再读"],0,"两份字符串可以分别修改。","确认 b 是移动来的还是复制来的。"],
    ["rust-focus-end","借读 r，修改原文，最后还要再打印 r。怎样只靠调顺序消除冲突？",["把修改重复两次","把修改移到最后","先给原文加 mut 即可"],1,"旧引用最后一次读完后再修改。","圈出两次借用重叠的位置。"]
  ],
  [
    ["rust-focus-slice","给“书A”取 0..3 的切片，得到什么？",["书A","A","书"],2,"书占三个字节，右端不取。","标出 A 的起点。"],
    ["rust-24","两个本地 String 中的一个即将离开作用域，如何使用可能借自它的结果？",["离开之后再打印","在它离开前打印","只需改标注的名字"],1,"标注不会让所有者存活更久。","找两个所有者都还在的那段代码。"]
  ],
  [
    ["rust-11","只借读一条记录并计算剩余时长，方法接收者应优先选哪个？",["&mut self","必须消费 self","&self"],2,"只读就够了，无需写入或取走。","判断方法要不要改变字段。"],
    ["rust-20","已完成 8、未完成 9、已完成 -2，按本章规则合计几分钟？",["8","6","17"],0,"只有第一条满足两个条件。","先查状态再查数字。"]
  ],
  [
    ["rust-focus-convert","合法的“0”解析后再 map_err，结果是什么？",["Err(0)","None","Ok(0)"],2,"成功时不进入改写错误的闭包。","先判断解析是否成功。"],
    ["rust-15","先解析再排除负数，输入 -2 会在哪一步被拒绝？",["检查非负时","解析时","不会被拒绝"],0,"负数仍是合法的带符号整数。","分开考虑格式和业务条件。"]
  ],
  [
    ["rust-16","给 0、3、-1 先筛出不小于零的值再数个数，得到几？",["1","2","3"],1,"0 和 3 都留下来。","不小于包括零。"],
    ["rust-17","新表按名称累计，A 记 4，B 记 1，A 再记 2，A 合计几？",["6","2","7"],0,"第二笔 A 接着 4 累加。","给每个键单独列一行。"]
  ],
  [
    ["rust-18","新类型有 points 字段，却没有实现 Score，可以传给要求 T: Score 的函数吗？",["可以","不可以","字段非空就可以"],1,"需要满足声明的约束，只靠同名字段不够。","看函数签名里的冒号。"],
    ["rust-25","模块公开了结构体，却没公开字段，外部要读字段该怎么办？",["直接读私有字段","加 mut 就能读取","调用提供的公开读取方法"],2,"可变性和可见性是两个问题。","找一找哪些项写了 pub。"]
  ],
  [
    ["rust-21","样本只有一个零，mean 应该返回什么？",["None","Some(0)","除零错误"],1,"样本数是 1，除数不是零。","先数输入有几项。"],
    ["rust-26","数据依次是 2、bad、5，要求全部有效才合计，返回什么？",["7","2","第 2 行错误"],2,"遇到第一条错误就停止。","沿问号追踪错误。"]
  ],
  [
    ["rust-focus-thread","线程正常返回 9，调用 join 得到的是什么？",["Ok(9)","直接是 9","None"],0,"等待操作也可能失败，结果有外层 Result。","区分 join 与后续的 unwrap。"],
    ["rust-27","所有发送端都已释放，通道里仍有一条消息，第一次 recv 会怎样？",["立刻报错","永远等待","收到剩余消息"],2,"只有消息取完且发送端全关闭时才报告断开。","先查有没有排队的消息。"]
  ],
  [
    ["rust-23","文件正常读取，查询词合法但一次也没有命中，结果是什么？",["成功且列表为空","读取失败","关键词错误"],0,"查找顺利完成，只是没有行可显示。","依次检查文件、关键词和匹配情况。"],
    ["rust-focus-verify","第 1 行出现两次关键词，第 2 行空白，第 3 行出现一次，应记录哪些行号？",["1、1、3","1、3","1、2"],1,"每行只记录一次，跳过空行时保留原编号。","先给完整输入标号。"]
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
  const lab=l.id==='rust-focus-verify' ? {
    title:'用真实文件复查搜索结果',
    steps:[
      '使用上一课项目。新建 UTF-8 的 rows.txt，第一行写 x x，第二行留空，第三行写 x。',
      '编译后执行 ./study rows.txt x，PowerShell 使用 .\\study.exe rows.txt x。再把关键词换成 z。',
      '另存一份代码，临时把 index + 1 改成 index，重新编译，查 x。恢复原式后再次编译、运行。'
    ],verify:'查 x 时输出 1 x x 和 3 x 各一行。查 z 没有结果行。改错后编号是 0、2，恢复后应重新变回 1、3。'
  } : l.lab.title==='在自己的电脑巩固本课' ? {title:p.topic,steps:[setup,bookLab.task,change],verify:bookLab.expected} : l.lab;
  const {description,starter,answer,target}=l.practice;
  const rows=[['改动前',starter],['一种改法',answer],['预期结果',target]];
  const steps=l.exampleAnnotations.map(([,note])=>note);
  const exampleFocus=steps.includes(l.exampleNote) ? p.lead : l.exampleNote;
  return {...l,reading,objective:reading.opening,concepts,paragraphs,knowledgePoints,conceptOverview:false,
    studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge,chapterRevisit,
    bookLab,lab,exampleFocus,walkthrough:steps,variationNotes:{description,steps,rows},textbook:{title:'The Rust Programming Language · '+l.title,url:p.url}};
}
export function rustLessons(course) {
  if(course.id!=='rust') throw Error('此讲义只适用于 Rust 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if(line.startsWith('````')||line.startsWith('[The Rust Programming Language')) return line;
  if(line.startsWith('`')&&line.includes('`：')) {
    const end=line.indexOf('`：');
    return line.slice(0,end+1)+markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g,'\\$&');
}
export function handout(course,l,lessons) {
  return lessonMarkdown(course,l,lessons,'rust',markdownText);
}
export function modelHandout(course,lessons) {
  const index=['# Rust · 示范讲义与章节索引','## 从第一句输出到按行查找',
    '第一次接触编程可以直接从第一章开始。每一课都能单独运行，不要把两份完整示例放进同一文件。',
    '1. 先读问题，挑一个值，看它从哪里来，在哪一步发生变化。',
    '2. 对照原程序和改动版。遇到引用时，标出数据的所有者和引用最后一次使用的位置。',
    '3. 先修复给出的程序，再换一组数据独立写一次。章末题可以帮你找到需要回看的那一课。',setup];
  let chapter;
  for(const l of lessons){
    if(l.chapter!==chapter){ chapter=l.chapter;index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`); }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
