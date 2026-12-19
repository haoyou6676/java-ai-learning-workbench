import {journey} from './python-journey.js';
import { lessonMarkdown } from './lesson-markdown.js';
// Only the Python catalogue uses this adapter. The four study steps share UI
// with other subjects, but readings, programs and review routes are Python's.
import {contrasts} from './python-contrasts.js';
import {pages} from './python-pages.js';
import {details} from './python-details.js';
import {reviews} from './python-reviews.js';

const goals = {
  '1':'用 print 分两行显示算式和答案，再试着把它们放在同一行。',
  '2':'用变量记下单价，算出买 3 张票一共要花多少钱。',
  '3':'用下标取出字符串里的一个字，既可以从左数，也可以从右数。',
  'focus-slice-boundaries':'用切片取出一段文字，再试着隔一个字取一次，或者倒着读。',
  '4':'用 if 和 else 判断一条记录是否达标，给出不同的提示。',
  '5':'用 for 循环依次取出一串编号，让同一段代码重复执行。',
  '7':'把一段计算写成函数，再用 return 把算出的数交给下一步。',
  '8':'用字典保存一条记录，按字段名找到对应的值。',
  'focus-text-and-number':'把输入的文字转成能计算的数，像门牌号这样的编号则保留原来的写法。',
  'focus-boolean-short-circuit':'用 and 和 or 组合两个条件，让程序先检查数据能不能用，再做计算。',
  'focus-while-and-control':'用 continue 跳过这一轮剩下的步骤，用 break 提前结束整个循环。',
  'focus-list-alias':'给清单加一项，看看哪些名字能读到变化，再复制一份互不影响的单层清单。',
  'focus-arguments-return':'看一次函数调用里，数字怎样传进去，算出的值又怎样拿回来。',
  'focus-dictionary-missing':'用 get 查成绩，分清零分和没有成绩，再逐项读出姓名和分数。',
  '9':'写一个统计函数，数一数有几次学习达到规定时长。',
  '10':'把坐标装进一个元组，再把横坐标和纵坐标分别交给两个变量。',
  '12':'把循环里“挑出合格项、再做计算”两步写成列表推导式。',
  'focus-nested-copy':'复制一张有多行的表，比较替换整行和改动行内数字时，原表会不会跟着变。',
  '13':'用 * 和 ** 分别接收数量不固定的位置参数和关键字参数。',
  'focus-mutable-default':'找出上次调用留下的数据，改成每次没传清单时都新建一份。',
  '14':'让一个函数返回另一个函数，看看它怎样记住创建时用过的数。',
  'focus-nonlocal-binding':'用 nonlocal 更新外层的计数，看看两只计数器会不会互相影响。',
  '15':'给已有函数加一层记录功能，同时保留它原来的返回值和名字。',
  '16':'用 __init__ 给新对象设置初始值，再用 self 读写当前对象的数据。',
  '17':'用继承改写一项已有的功能，再用组合把几个对象放到一起。',
  '18':'用 @dataclass 定义一条记录，试试看填错字段类型时程序会不会拦住你。',
  '19':'用 next 一次取出一项，再给“已经取完”设置一个能认出的标记。',
  '20':'用 yield 每次交出一个值，跟着程序看它在哪里停下、从哪里继续。',
  '21':'用 with 安排好准备和收尾工作，看看中途出错时哪些代码仍会执行。',
  '22':'把输入的分钟数转成整数，分别处理“不是数字”和“数字不合要求”。',
  'focus-specific-exceptions':'只捕获数字转换时的错误，把负数检查单独写出来。',
  '23':'把计算函数放进一个文件，让另一个文件能用它，又不会顺带启动演示。',
  '24':'在临时目录里写入一段中文，再按同一种编码读回来。',
  'focus-file-text-boundary':'逐行读文件，去掉行尾换行，同时把正文里的空格留下。',
  '25':'把 JSON 文字读成 Python 数据，逐项检查，再把结果写回 JSON。',
  '26':'按表头取出 CSV 每行的字段，把数字列转成整数，保留名称里的逗号。',
  '27':'用正则表达式从一句话中找出数字，再判断整段文字是不是全由数字组成。',
  '28':'用日期和时间做减法，算出跨过午夜或月末的两次记录相隔多久。',
  '29':'用 Counter 统计出现次数，用 deque 让先来的任务先处理。',
  '30':'把几组输入和预期答案写进测试，让程序自动找出边界上的错误。',
  '31':'把几件互不依赖的事交给线程池，分清先做完的和先取回的结果。',
  '32':'让两个需要等待的任务一起推进，再按指定次序取回结果。',
  '33':'给运行记录标上级别，让调试信息和程序交付的结果各走各的出口。',
  '34':'按一条或多条规则排好记录，处理并列情况，保留原清单的顺序。',
  '35':'把原始文字整理成能参与统计的数据，留下有效的零，剔除不合格的记录。',
  '36':'把一批 JSON 学习记录做成按科目汇总的报告，用测试检查漏算和重复计算。'
};
const unique = texts => [...new Set(texts.filter(Boolean))];
const vocabulary = '读懂这几处写法';
const transfer = '换个条件再看';
// Each chapter question refers back to the part of its source lesson that
// explains the mistake, not necessarily the most recent section.
const returnTo = {
  1:['detail','terms'], 2:['detail','detail'], 3:['intro','intro'], 4:['intro','detail'],
  5:['detail','detail'], 6:['intro','detail'], 7:['rule','intro'], 8:['detail','intro'],
  9:['detail','intro'], 10:['intro','detail'], 11:['rule','rule'], 12:['intro','intro']
};
// The original diagnostic questions predate the new contrast tables. A
// question about aliases, for example, belongs with the second list example
// rather than the new comprehension syntax shown first.
const conceptReview = {
  'python-3':'intro', 'python-4':'intro', 'python-focus-arguments-return':'rule',
  'python-11':'detail','python-12':'rule','python-13':'detail','python-focus-mutable-default':'intro',
  'python-14':'intro','python-15':'rule','python-17':'intro','python-18':'detail',
  'python-19':'intro','python-22':'detail','python-focus-specific-exceptions':'intro',
  'python-24':'rule','python-26':'detail','python-28':'rule','python-29':'detail',
  'python-30':'detail','python-31':'intro','python-32':'intro','python-33':'detail',
  'python-34':'rule','python-35':'intro','python-36':'detail'
};
function destination(id, part) {
  return {intro:pages[id].term, terms:vocabulary, detail:contrasts[id].at(-1)[0], rule:transfer}[part];
}
function labFor(p,setup) {
  const change = !p.after ? `删去 ${p.before.trim()} 这一整行，保留其余行的缩进。`
    : p.after.includes('\n') ? '再运行下面这个版本，对比两次结果。' : `把「${p.before}」换成「${p.after}」，再运行一次。`;
  return {title:p.term, task:'先预测原程序的输出，再只改指定的地方。', source:p.source, setup, change,
    alternate:p.after.includes('\n') ? p.source.replace(p.before,p.after) : '',
    expected:`原程序：\n${p.expected}\n\n改动后：\n${p.changed}`,check:p.why};
}
function prepare(l, chapterEnd, setup) {
  const p = pages[l.id], contrast = contrasts[l.id];
  const [topic,lead] = contrast, [extra,detail] = contrast.at(-1);
  const opening = goals[l.id.slice('python-'.length)] || l.objective;
  const reading = {topic, opening, lead, columns:['对照','怎么理解'], rows:contrast.slice(2,-1), core:2};
  if (l.id === 'python-1') reading.compare = {columns:reading.columns, label:'换成乘法', observe:'换个符号试试。',
    note:'引号里的星号也是文字。', rows:[['print("2 * 5")','显示 2 * 5。星号和空格都是文字，引号本身不显示。'],['print(2 * 5)','显示 10。这里的 * 表示乘法，先算出 2 乘 5 的结果。']]};
  const paragraphs = [], concepts = [], knowledgePoints = [];
  function section(title, texts, terms = []) {
    const start = paragraphs.length;
    for (const text of unique(texts)) if (!paragraphs.includes(text)) paragraphs.push(text);
    for (const [term,detail] of terms) {
      knowledgePoints.push({term, detail, paragraph:paragraphs.length, anchor:title});
      paragraphs.push(term + '：' + detail);
    }
    concepts.push({title, definition:paragraphs[start], start, end:paragraphs.length});
  }
  const [word,caseStudy,...nudges] = details[l.id];
  const brief = l.paragraphs.filter(text => text !== l.transferRule);
  // Start with the worked explanation. Keep the catalogue's compact rules
  // for review alongside the example instead of repeating them in the lead.
  const first = l.id === 'python-1';
  const optional = first ? brief.slice(3) : brief.slice(0,2);
  section(p.term,p.paragraphs);
  section(vocabulary,[],l.terms);
  section(extra,[detail,...(first ? [] : brief.slice(2))]);
  section(transfer,[l.transferRule],[[word,caseStudy]]);
  const final = chapterEnd ? reviews[l.chapter] : [];
  const chapterRevisit = final.map(({lesson},i) => [lesson,destination(lesson,returnTo[l.chapter][i])]);
  const theoryChecks = [...l.theoryChecks,...final.map(q => q.check)];
  const revisit = l.theoryChecks.map(([type]) => destination(l.id,
    type === '迁移自测' ? 'rule' : type === '输出推演' ? 'detail' : conceptReview[l.id] || 'terms'));
  const choiceHints = theoryChecks.map(([, , choices], i) => {
    const source = final[i - revisit.length];
    const clue = source ? source.hint : nudges[i];
    return choices.map(() => clue);
  });
  const {description,starter,answer,stdin,target} = l.practice;
  const rows = [['改动前', starter],['一种改法',answer]];
  if (stdin) rows.push(['输入',stdin]);
  rows.push(['预期结果',target]);
  const exampleFocus = l.workedExplanation || l.exampleNote;
  const steps = unique([...l.extendedReading,...optional,l.readingNote]);
  const walkthrough = unique([exampleFocus,...steps,...l.exampleAnnotations.map(([,note])=>note)]);
  const bookLab = labFor(p,setup);
  const lab = l.lab.title !== '在自己的电脑巩固本课' ? l.lab : {
    title:p.term,steps:['在「代码示例」里打开教材实验。',setup,bookLab.change.replace('下面这个版本','实验里的第二个版本')],
    verify:`第一次应看到「${p.expected}」，改后应看到「${p.changed}」。${p.why}`
  };
  return {...l, python:true, objective:opening, reading, textbook:p.textbook, paragraphs, concepts, knowledgePoints,
    conceptOverview:false, knowledgeFirst:true, theoryChecks, choiceHints, chapterChallenge:chapterEnd, chapterRevisit,
    studyRoute:{requires:p.requires,revisit}, exampleFocus, walkthrough, variationNotes:{description,rows,steps}, bookLab, lab};
}
export function pythonLessons(course) {
  if (course.id !== 'python') throw Error('Python 讲义只适用于 Python 课程');
  return course.lessons.map((l,i,all) => prepare(l,all[i+1]?.chapter !== l.chapter,course.setup));
}

// Keep dunder names and unpacking operators visible in Markdown. Fenced
// programs, output and the official reference URLs must stay byte-for-byte.
function markdownText(line) {
  if (line.startsWith('````') || line.startsWith('[Python 3.12')) return line;
  return line.replace(/`[^`]*`|__[a-zA-Z_]+__|\*{1,2}[a-zA-Z_]\w*|\*\*/g, token => token.startsWith('`') ? token : '`' + token + '`');
}

export function handout(course,l,lessons) {
  const lines = lessonMarkdown(course,l,lessons,'python',markdownText);
  const task = journey.get(l.id);
  const block = text => '````text\n'+text.trimEnd()+'\n````';
  lines.splice(lines.indexOf('## 独立应用'),0,'## 第四步 · 项目接写：'+task.title,
    l.id==='python-1'?'从空白的 main.py 开始。':'接着上次通过的 main.py 写。独立题另外保存。',
    markdownText(task.description),...(task.stdin ? ['示例输入',block(task.stdin)] : []),'预期输出',block(task.target));
  return lines;
}
export function modelHandout(course,lessons) {
  const index = ['# Python · 示范讲义与章节索引','每节先用一个具体例子解释代码怎样得到结果，再拆开讲其中的写法。文末附第一节完整讲义。'];
  index.push('## 一节 Python 课怎么学',
    '1. 读讲义：先说清输入是什么、想得到什么。对照例子，找出哪一个值或符号改变了结果。',
    '2. 跑示例：原样运行一次。翻开教材实验，预测改动后的输出，再运行核对。',
    '3. 纠错：找到实际结果第一次偏离预期的那一步，改完用原数据重试。',
    '4. 项目接写：每次改进上一版，最后带走能读 CSV 和 JSON 的学习周报。也可以切换到独立应用，另起一份代码。',
    course.setup);
  let chapter;
  for (const l of lessons) {
    if (chapter !== l.chapter) {
      chapter = l.chapter;
      index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`);
    }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [${l.textbook.title}](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
