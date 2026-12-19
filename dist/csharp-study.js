import {pages} from './csharp-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

const setup = '网页上每次运行一份完整程序。本地请安装 .NET SDK，在新目录执行 dotnet new console，用当前版本完整替换 Program.cs，保存为 UTF-8，再执行 dotnet run。';
const bridges = {
  'csharp-1':['控制台就是这段程序显示文字的地方。先只看 Main 里面的 WriteLine：括号里放要显示的内容，英文双引号把文字的起点和终点标出来。要另起一行，再写一条 WriteLine。','Main 前的 static 表示启动时不用先创建对象，void 表示这个方法不交回结果。现在可以保留这行，把注意力放在两层大括号中靠里的那一层。'],
  'csharp-2':['把式子遮住一半看：写 (double)total，相当于这一次拿 5.0 去除，total 本身还是整数。写 (double)(total / days)，最里面先算出 2，外面只能接到这个 2。'],
  'csharp-3':['如果还要检查作业有没有完成，就再问一句：done && score >= 60。两个问题都回答“是”才通过。只要有一个不满足，就走另一条路。'],
  'csharp-5':['先把两个英文单词拼成一行。"A" + "B" 得到 AB，"A" + " " + "B" 才得到 A B，长度是 3。需要全大写时，和 Trim 一样，要用上 ToUpper() 返回的新文字。'],
  'csharp-7':['把两条输入并排看："0" 得到 true 和 0，"0元" 得到 false 和 0。示例中感叹号把失败的 false 变成 true，于是进入提示分支。这里的 return 表示到此结束 Main。'],
  'csharp-14':['问号有三个不同的位置。贴在 int 后面，表示允许缺失；两个连写，表示缺失时用右边的值；写在条件后面并配上冒号，才是在两项中选一个。'],
  'csharp-4':['total += n 在这里等同于 total = total + n。第二轮从上一轮留下的 10 开始，不是从 0 开始。若把初始化搬进循环体，每轮都会丢掉前面的合计。'],
  'csharp-6':['把 DoubleMinutes(12) 暂时替换成它交回的 24，外层就只剩熟悉的 Console.WriteLine(24)。多一个参数时用逗号隔开，按位置传，例如 Subtract(50, 15) 把 50 和 15 依次交给两个形参。'],
  'csharp-focus-overload':['方法名后面小括号里依次写参数，比如 int n, int fee。两个 int 都要写，每个名字各接收一个值。'],
  'csharp-8':['new Lesson { Title = "阅读", Minutes = 10 } 会创建一条记录并设置两个字段。要给草稿一份独立数据，可以再创建一次，把原件的 Title 和 Minutes 分别填进去。'],
  'csharp-16':['ArgumentException 用来说明传来的参数不合要求。new 创建一个带说明的异常对象，throw 把它交给外层。catch 括号里的 e 接住这个对象，用 e.Message 就能读出原来的说明。'],
  'csharp-9':['get 让别人能读到 Minutes，private set 把写入权限留给 Timer。外面调用 timer.Add(5)，加法和写回都发生在类里面。要算剩余量，可以写一个只读属性，每次读取都返回目标减去已学时长。'],
  'csharp-10':['先在文件开头写 using System.Collections.Generic;。List<int> 的尖括号填元素类型。new List<int>(values) 会按原顺序复制当前元素；直接写 var copy = values 则只有一份列表。列表的项数叫 Count，数组的项数叫 Length。'],
  'csharp-11':['Dictionary<string, int> 表示用文字找整数。初始化时，内层花括号里的 "A", 0 是一对键和值，外层大括号负责装下多对。查不存在的键时，直接读下标会抛异常。'],
  'csharp-focus-count':['new[] { "A", "B", "A" } 省略了元素类型。编译器看到这三项都是字符串，就推断这是 string[]。'],
  'csharp-12':['试着用 string 替换三处 T：返回类型是 string，方法这次接收的参数也是 string。若返回 List<T>，传入文字就应得到字符串列表，可以用 new List<T> { value } 装入这一项。'],
  'csharp-24':['冒号左边的 Review 是更具体的一种通知，右边的 Notice 是它的父类。数组按 Notice 接收两种通知，循环里不必再问“它是哪一种”，直接调用 Title 即可。'],
  'csharp-15':['和继承写法对照：这里冒号右边是一份约定。只要某个类承诺实现 IScored，就要按规定的名称、参数和返回类型提供方法。这样一个 IScored 数组里就能同时放阅读和练习任务。'],
  'csharp-23':['进度对象里保存了要通知的方法。外面通过 += 加入 Show，再用 -= 移除。Changed?.Invoke(value) 表示有订阅者才把数字传过去，没人订阅就略过。'],
  'csharp-21':['IEnumerable<int> 可以先读成“一串可以逐个取出的整数”。执行 foreach 时，调用方每要一个数，方法就运行到下一个 yield return。屏幕上的 produce 来自提供数据的一方，read 来自接收的一方。'],
  'csharp-13':['比如 40、60、90 先经过 Where(n => n >= 60)，剩下 60、90。后面接 .Select(n => n * 2) 才得到 120、180。只想知道有几项时，可以接 .Count()。'],
  'csharp-19':['Sum(x => x.Minutes) 可以拆成两个动作：从每条留下的记录里取出 Minutes，再用前面学过的累计办法相加。比较 0 和负数时，还要看报告要求的是正时长还是非负时长。'],
  'csharp-25':['new { Topic = "math", Minutes = 4 } 是临时组合出的对象，编译器替它确定类型。分组时只看 Topic；分好后 group.Key 是这一组的科目名，group 本身还能遍历。要算次数用 Count()，要算分钟数用 Sum。'],
  'csharp-17':['Task<int> 表示成功时可以交回整数的工作，Task 则不带这样的结果。这里用 FromResult 造一项已经完成的任务，所以 await 可以直接拿到数，不需要真的等几秒。','为了让网页里的普通 Main 也能运行异步代码，示例只在控制台入口用 GetAwaiter().GetResult() 等待整个流程结束。异步方法里面继续用 await。'],
  'csharp-20':['先调用两次 Measure，取得两项任务，再交给 WhenAll。Task.Yield() 让后面的代码稍后继续，不决定哪项先完成。想象第二项先交卷，收齐后仍然按原来的座位号放回。'],
  'csharp-18':['文件开头的 using System 是引入名字；这里带括号的 using 划出资源的使用范围。Guard 实现 IDisposable 接口，退出这个范围时会调用它的 Dispose，所以能看到关闭提示。'],
  'csharp-22':['从命令行传来的文件名在 args[0]。没有参数就用内置样本；给出文件名才逐行读取。long 比 int 能保存更大的合计。最后一行正常返回 0，读文件失败时把提示写到错误输出并返回 1，方便调用方区分。'],
};
const reviews = [
  [
    ["csharp-focus-assign","余额 12，先扣 5，再把余额翻倍，最后是多少？",["19","14","7"],1,"第一次写回 7，下一步从 7 开始乘 2。","在两次赋值中间写下余额。"],
    ["csharp-2","两个 int 分别是 9 和 4，哪种写法得到 2.25？",["(double)(9 / 4)","9 / 4","(double)9 / 4"],2,"先转换一个操作数，除法才保留小数。","找出最先执行的运算。"]
  ],
  [
    ["csharp-3","低于 60 才提醒，恰好 60 应怎样？",["不提醒","提醒一次","提醒两次"],0,"严格小于不含等号。","先把“低于”翻译成符号。"],
    ["csharp-focus-logic","座位数 n 为 0，n > 0 && 10 / n > 1 会怎样？",["抛出除零异常","得到 true","得到 false"],2,"左边为假，右边不运行。","从左读到第一个能确定答案的条件。"]
  ],
  [
    ["csharp-5","执行 s.Trim() 却不接结果，s 原本两端的空格呢？",["仍在","只剩左边","都被去掉"],0,"原字符串不会因调用而改变。","看处理结果有没有赋回去。"],
    ["csharp-7","用 int.TryParse 读取文字 0 和 0元，哪一个返回真？",["两个都真","只有 0","两个都假"],1,"0 是整数，带单位的文字不能直接解析。","分开记录成功标志和输出参数。"]
  ],
  [
    ["csharp-focus-array","数组有 4 项，从 0 开始逐项读，哪种条件合适？",["i < 4","i <= 4","i < 3"],0,"最后一个可访问位置是 3。","把有效下标全部写出来。"],
    ["csharp-focus-flow","遍历 3、-1、4、0、8，跳过负数，遇零停止，可累计多少？",["15","7","3"],1,"负数不累加，零后面的 8 不参与。","标出会提前结束的位置。"]
  ],
  [
    ["csharp-focus-value","方法内给普通 int 参数加一，外面的 n 为 6，未接返回值。n 现在是多少？",["7","0","6"],2,"只修改了传进去的副本。","检查是否有写回调用者的语句。"],
    ["csharp-focus-out","用 Pack 把 18 件按每箱 4 件装好，返回整箱数并用 out 交回余数，两个结果依次是？",["2 和 4","4 和 2","4 和 0"],1,"装满 4 箱用掉 16 件，散件剩 2 件。","标记 return 和 out 各自交给谁。"]
  ],
  [
    ["csharp-8","先让 b 引用 a 的杯子，再把 b 换成新杯子。此后给 b 加水会影响 a 吗？",["会","两个变量都失效","不会"],2,"重新赋值后两个变量各自指向不同对象。","数最后一次赋值之后有几只杯子。"],
    ["csharp-9","属性是 public int Minutes { get; private set; }，外部能做什么？",["读取分钟数","直接给属性赋值","不能读取"],0,"公开读取，写入只在类内部开放。","观察 private 修饰了哪一部分。"]
  ],
  [
    ["csharp-10","列表里有 4、9，复制成新列表后只给副本追加 6，原列表有几项？",["3","1","2"],2,"复制了新的列表结构，追加只影响副本。","区分新建列表和复制变量。"],
    ["csharp-11","字典里 A 的值是 0，查询不存在的 B 也得到 0。看什么才能区分？",["TryGetValue 的返回值","两个整数相减","字典总项数"],0,"存在性由返回的布尔值表示。","把查询结果拆成两列。"]
  ],
  [
    ["csharp-24","通过父类变量调用虚方法，子类只用 new 隐藏，选哪个版本？",["子类版本","父类版本","两个依次执行"],1,"隐藏没有替换这个虚方法的实现。","比较 override 和 new。"],
    ["csharp-23","先订阅一次，再通知两次，取消后又通知一次，处理器运行几次？",["2","3","1"],0,"只有前两次通知在订阅期内。","把订阅和取消标在时间线上。"]
  ],
  [
    ["csharp-21","生成第一项就停止遍历，第二个 yield 前的普通打印语句会执行吗？",["会执行一次","不会","会执行两次"],1,"调用者没有请求下一项。","找出暂停时的位置。"],
    ["csharp-focus-snapshot","对列表 2、6、9 筛选大于 4 的数并存成新列表，随后原列表追加 10。已存列表有几项？",["3","4","2"],2,"当时保存的是 6 和 9。","在追加动作之前画一条线。"]
  ],
  [
    ["csharp-19","记录有已完成 0、已完成 9、未完成 8，按已完成且为正的条件筛选，余几条？",["2","1","3"],1,"只有 9 同时满足两个条件。","逐条写出两项判断结果。"],
    ["csharp-25","按科目分组，A 有两次各 5 分钟，B 有一次 10 分钟，会有几组？",["1","3","2"],2,"组由科目决定，与合计是否相等无关。","找到 GroupBy 看到的键。"]
  ],
  [
    ["csharp-20","先传返回 8 的慢任务，再传返回 3 的快任务，成功后结果首项是？",["8","3","11"],0,"结果位置和参数位置相对应。","写下传入顺序而非完成顺序。"],
    ["csharp-18","在 using 块里提前返回，已经取得的资源会怎样？",["必须等程序退出","重新创建一次","离开时调用 Dispose"],2,"提前返回也会执行释放操作。","把 using 想成带有收尾的 try。"]
  ],
  [
    ["csharp-22","输入有空行、0、5、abc 和 -2，合计和拒绝数分别是？",["5 和 2","5 和 3","3 和 1"],0,"空行跳过，0 和 5 接收，另外两行拒绝。","将每行归入跳过、接收或拒绝。"],
    ["csharp-focus-verify","误把非负条件改成严格正数，哪一行最能单独发现问题？",["1","0","-1"],1,"零的归类改变，拒绝数会不同。","只测试让两个条件结果不同的输入。"]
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
  const lab=l.id==='csharp-focus-verify' ? {
    title:'回到上一课的统计器，检查真实文件',
    steps:[
      '使用上一课的配套项目，保持 Program.cs 不变。在项目旁新建 zero.txt，只写一行 0。',
      '执行 dotnet run -- zero.txt，预期得到 0 0。再追加一行 -1，重跑应为 0 1。',
      '临时把统计器的 value >= 0 改成 value > 0，重跑同一份文件，观察第二列。恢复原条件，再用 minutes.txt 复验。'
    ],verify:'改坏后得到 0 2，恢复后 zero.txt 得到 0 1，原样本得到 20 2。'
  } : l.lab.title==='在自己的电脑巩固本课' ? {title:p.topic,steps:[setup,bookLab.task,change],verify:bookLab.expected} : l.lab;
  const {description,starter,answer,target}=l.practice;
  const rows=[['改动前',starter],['一种改法',answer],['预期结果',target]];
  const steps=[...new Set([...l.exampleAnnotations.map(([,note])=>note),p.rows[0][1]])];
  const exampleFocus=steps.includes(l.exampleNote) ? p.lead : l.exampleNote;
  return {...l,reading,objective:reading.opening,concepts,paragraphs,knowledgePoints,conceptOverview:false,
    studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge,chapterRevisit,
    bookLab,lab,exampleFocus,walkthrough:steps,variationNotes:{description,steps,rows},textbook:{title:'Microsoft Learn · '+l.title,url:p.url}};
}
export function csharpLessons(course) {
  if(course.id!=='csharp') throw Error('此讲义只适用于 C# 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if(line.startsWith('````')||line.startsWith('[Microsoft Learn')) return line;
  if(line.startsWith('`')&&line.includes('`：')) {
    const end=line.indexOf('`：');
    return line.slice(0,end+1)+markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g,'\\$&');
}
export function handout(course,l,lessons) {
  return lessonMarkdown(course,l,lessons,'csharp',markdownText);
}
export function modelHandout(course,lessons) {
  const index=['# C# · 示范讲义与章节索引','## 从第一句输出到文件报告',
    '第一次接触编程可以直接从第一章开始。每一课都能单独运行，不要把两份完整示例放进同一文件。',
    '1. 先读问题，挑一个值，看它从哪里来，在哪一步发生变化。',
    '2. 对照原程序和改动版。遇到查询时，标出何时写下规则、何时真正取值。',
    '3. 先修复给出的程序，再换一组数据独立写一次。章末题可以帮你找到需要回看的那一课。',setup];
  let chapter;
  for(const l of lessons){
    if(l.chapter!==chapter){ chapter=l.chapter;index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`); }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
