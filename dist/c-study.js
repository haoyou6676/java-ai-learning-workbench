import { pages } from './c-pages.js';
import { lessonMarkdown } from './lesson-markdown.js';

// Each chapter ends with two new situations. Link feedback to the lesson
// that introduced the relevant idea, including when it isn't the last one.
function question(id, prompt, choices, key, why, hint, deeper = false) {
  return {link:[id, deeper ? pages[id].extra : pages[id].head], hint,
    check:['章末练习',prompt,choices,key,why]};
}
const reviews = {
  1: [
    question('c-2','输入 0 后，scanf("%d", &count) 的返回值和 count 依次是多少？',['0、0','1、0','1、1'],1,'读到了一个合法整数，它的值恰好是 0。','分开数一数填了几项、填进了什么。'),
    question('c-focus-floating-division','5 本书平摊到两周，哪种写法得到每周 2.5 本？',['5 / 2','(double)(5 / 2)','5 / 2.0'],2,'2.0 使除法按浮点数计算，之后再转换就迟了。','先圈出除法发生时两个操作数的类型。')],
  2: [
    question('c-5','把 2、4、6 依次加进 total，初值为 0。i 从 2 开始，每次加 2，条件误写成 i < 6，最后得到多少？',['6','12','4'],0,'只执行了 i 为 2、4 的两轮。','把每次进入循环体时的 i 写出来。'),
    question('c-focus-array-capacity','数组容量 6，前三格录入了 8、0、4。只统计这三条的平均分，结果是多少？',['2','4','6'],1,'0 也是一条记录，所以 12 除以 3。','记录值为 0 和没有记录是一回事吗？',true)],
  3: [
    question('c-focus-value-and-address','void reset(int *p) { p = NULL; } 接收 &score，原来 score 是 8，调用后呢？',['0','8','没有值'],1,'变的是形参 p，函数没有写 *p。','找出赋值号左边到底是哪一个变量。',true),
    question('c-9','struct Study r = {.target=50, .minutes=35}; 按示例还差多久？',['0 分钟','35 分钟','15 分钟'],2,'按名称填入成员，目标减去已学为 15。','按点号后的名字认字段。',true)],
  4: [
    question('c-focus-string-capacity','char s[8]="sun"; 完整保留它和终止零，还能追加几个单字节字母？',['4','5','3'],0,'8 格减去现有 3 个字母和结束符，剩 4 格。','追加后仍要留出一格表示结束。'),
    question('c-12','用讲义的解析函数读 "0x"，为什么未通过？',['0 不合法','x 没有被读完','没有读到数字'],1,'十进制读取了 0，但停在 x 处。','看一看 end 停在什么字符上。')],
  5: [
    question('c-focus-pointer-end','int a[]={3,7,11}; int *p=a+3; 执行 --p 两次，再取 *p，结果是？',['3','11','7'],2,'起点是末尾后一位，先回到下标 2，再回到下标 1。','从终点向前一格才是最后一个元素。',true),
    question('c-15','int a=2,b=9; int *p=&a; int **q=&p; 执行 *q=&b 后，a 和 *p 各是多少？',['2 和 9','9 和 9','2 和 2'],0,'*q 指定的是 p，改指向没有改 a。','先找 q 指向的是整数还是指针。')],
  6: [
    question('c-16','把 next_id 的局部静态初值改成 8，每次先加 1 再返回。第三次返回多少？',['9','11','10'],1,'只设一次初值，三次依次是 9、10、11。','第二次调用时还保留什么值？'),
    question('c-18','递归每次把正偶数减 2，遇 0 返回 0，其余返回当前数加下一层结果。输入 6 得多少？',['6','10','12'],2,'回程依次得到 2、6、12。','只列真正经过的参数，不必把奇数算进去。')],
  7: [
    question('c-focus-realloc-ownership','扩容成功，另有一个指针曾指向旧空间第二项，下一步怎么访问第二项？',['沿用原来的指针','从新起点加 1 重新取得','释放旧起点再读'],1,'成功后旧分配的生命周期已结束，从新地址重新定位。','想一想扩容时数据能否移动。',true),
    question('c-focus-struct-copy','b 复制自 a。写 b.shared=&other 后再写 *b.shared=8，谁被改成了 8？',['other','a.score','a.shared 原先指向的整数'],0,'复制后两个指针字段各自独立，可以改指向。','按两次赋值的顺序画出地址。',true)],
  8: [
    question('c-23','用 4 格数组循环读文本 abc 和紧随其后的一个换行，fgets 成功几次？',['1','2','3'],1,'第一次只能装下 abc，第二次读到换行。','每次最多装几个内容字节？',true),
    question('c-24','fread 请求 3 项，每项 2 字节，返回 2。有多少字节属于完整读到的项？',['2','6','4'],2,'完整读到两项，每项 2 字节，共 4 字节。','返回值的单位是项。')],
  9: [
    question('c-focus-declaration-definition','main.c 已包含 total.h，定义在 total.c。只链接 main.o 报找不到 total，怎样补上？',['把 total.o 也链接进去','再包含一次头文件','修改命令行参数'],0,'还缺提供实现的目标文件。','声明与函数体分别在哪里？',true),
    question('c-27','按照示例以 study 9 启动，同时标准输入里有 3，会显示什么？',['6','18','24'],1,'程序使用启动参数 9，没有读标准输入。','找出 text 来自哪个通道。')],
  10: [
    question('c-28','flags 初始是 5，即末四位 0101。用掩码 1u 清掉最低位，结果是？',['0','1','4'],2,'清除最右边的一位，保留 0100。','只动掩码为 1 的那一位。',true),
    question('c-30','int a[3][2]={{2,4},{6,8},{10,12}}; a[2][0] 是多少？',['10','6','12'],0,'从 0 数到第三行，取第一列。','第一个下标决定哪一行。')],
  11: [
    question('c-32','升序数组有两个 5，按相同比较规则用 bsearch 查 5，能确定什么？',['一定是第一个','指向某一个 5','一定是第二个'],1,'有多项相等时，没有规定选其中哪一个。','查找匹配值和找首次出现的位置是两个任务。',true),
    question('c-focus-list-head','只有一个节点，next 为空。按示例对入口连续调用两次 advance，最后入口指向哪儿？',['原节点','新节点','NULL'],2,'第一次走到末尾，第二次检查发现为空，不再移动。','空链表是否还有 next 可以读？')],
  12: [
    question('c-34','定义 NDEBUG 后，还需要拒绝负库存。条件应写在哪里？',['普通 if 分支','只放在 assert 中','只在测试里判断'],0,'关闭断言后，普通分支仍会执行。','输入检查必须在哪些版本中生效？',true),
    question('c-36','原报告是总数 9、缺货 2。新记录依次为 4、0、-1，调用失败后两个输出变量呢？',['4、1','9、2','0、0'],1,'局部统计尚未交回，两项都保留旧值。','看赋值给输出指针的语句在循环内还是循环后。')]
};

function prepare(course, l, chapterEnd) {
  const p = pages[l.id];
  if (!p) throw Error(`缺少 C 语言讲义：${l.id}`);
  const reading = {layout:'pairs',topic:p.topic,opening:p.opening,lead:p.lead,rows:p.rows,core:2,rules:[p.rule]};
  const concepts = [], paragraphs = [], knowledgePoints = [];
  function section(title, texts, terms = []) {
    const start = paragraphs.length;
    paragraphs.push(...texts);
    for (const [term, detail] of terms) {
      knowledgePoints.push({term,detail,paragraph:paragraphs.length,anchor:title});
      paragraphs.push(term + '：' + detail);
    }
    concepts.push({title,start,end:paragraphs.length,definition:paragraphs[start]});
  }
  const terms = l.id === 'c-focus-logical-conditions' ? [...l.terms.slice(0,2),['!','把真变为假，把假变为真。']] : l.terms;
  section(p.head,[p.text,p.rule]);
  section('读懂代码里的写法',[],terms);
  section(p.extra,[p.depth]);
  const final = chapterEnd ? reviews[l.chapter] : [];
  const theoryChecks = [...l.theoryChecks,...final.map(q => q.check)];
  const revisit = l.theoryChecks.map(([type]) => {
    const deep = type === '迁移自测' ? deepChecks : deepConcepts;
    return deep.has(l.id) ? p.extra : p.head;
  });
  const choiceHints = theoryChecks.map(([, , choices],i) => choices.map(() => final[i - revisit.length]?.hint || l.tip));
  const [before,after,changed] = p.edit;
  const alternate = l.example.replace(before, () => after);
  const change = `把「${before.trim()}」改成「${after.trim()}」，再编译运行。`;
  const input = l.exampleInput ? `两次都输入 ${l.exampleInput.trim()}。` : '';
  const bookLab = {title:p.topic,source:l.example,alternate,change,setup:course.setup,
    task:`先试原程序，再预测第二个版本的输出。${input}`,
    expected:`原程序：\n${l.expectedOutput.trimEnd()}\n改动后：\n${changed}`,check:p.why};
  const lab = l.lab.title !== '在自己的电脑巩固本课' ? l.lab : {
    title:p.topic,steps:[course.setup,'使用代码示例中的原程序。'+input,change],verify:bookLab.expected.replaceAll('\n',' / ')};
  const {description,starter,answer,stdin,target} = l.practice;
  const rows = [['改动前',starter],['一种改法',answer]];
  if (stdin) rows.push(['输入',stdin]);
  rows.push(['预期结果',target]);
  const steps = [...new Set([...l.exampleAnnotations.map(([,note])=>note),...l.paragraphs.slice(1,-1)])];
  const textbook = {title:`Beej’s Guide to C Programming · ${p.topic}`,url:`https://beej.us/guide/bgc/html/split/${p.ref}`};
  return {...l,reading,terms,tokens:terms,concepts,paragraphs,knowledgePoints,knowledgeFirst:true,conceptOverview:false,
    objective:p.opening,studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge:chapterEnd,
    chapterRevisit:final.map(q=>q.link),bookLab,lab,exampleFocus:l.exampleNote,walkthrough:steps,
    variationNotes:{description,steps,rows},textbook};
}
const deepConcepts = new Set(['c-11','c-20','c-24','c-25','c-focus-size-and-index','c-30','c-31','c-34']);
const deepChecks = new Set(['c-2','c-6','c-focus-pointer-validity','c-focus-pointer-end',
  'c-18','c-focus-realloc-ownership','c-20','c-focus-stream-status','c-24','c-25','c-focus-size-and-index','c-30','c-34']);

export function cLessons(course) {
  if (course.id !== 'c') throw Error('C11 讲义只适用于 C 语言课程');
  return course.lessons.map((l,i,all) => prepare(course,l,l.chapter !== all[i+1]?.chapter));
}
function markdownText(line) {
  if (line.startsWith('````') || line.startsWith('[Beej')) return line;
  // Protect C pointers, header names and subscript syntax from Markdown.
  return line.replace(/`[^`]+`|[\\*_<\[\]]/g, token => token.startsWith('`') ? token : '\\' + token);
}
export function handout(course,l,lessons) {
  const lines = lessonMarkdown(course,l,lessons,'c',markdownText);
  const w = l.writing;
  if (w) {
    const block = text => '````c\n' + String(text || '').trimEnd() + '\n````';
    const at = lines.indexOf('## 独立应用');
    if (at >= 0) lines.splice(at,0,
      '## 第四步 · 项目接写：' + l.title,
      l.id === 'c-1' ? '从空白的 main.c 开始。' : '接着上一课通过的 main.c 写，独立题另存。',
      w.description || '把本课新学的写法接到库存汇总工具上。',
      '预期输出', block(w.target || w.answer || '')
    );
  }
  return lines;
}
export function modelHandout(course,lessons) {
  const index = ['# C 语言 · 示范讲义与章节索引','## 怎样读一段 C 程序',
    '1. 先找 main，分清哪些数据来自输入，哪些写在程序里。',
    '2. 对照两种写法，跟踪每次赋值。遇到指针，分开记录地址和它指向的内容。',
    '3. 编译并运行原例。只换实验指定的一处，再次编译，核对输出和退出状态。',
    '4. 找到纠错题里第一处偏差，再独立写一个新程序。用正常值和边界值分别试一次。',course.setup];
  let chapter;
  for (const l of lessons) {
    if (chapter !== l.chapter) {
      chapter = l.chapter;
      index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`);
    }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}


