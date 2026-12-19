import {journey} from './javascript-journey.js';
import {pages} from './javascript-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

function question(id,prompt,choices,key,why,hint,deeper=false) {
  return {link:[id, deeper ? pages[id].extra : pages[id].head], hint,
    check:['章末练习',prompt,choices,key,why]};
}
const reviews = {
  1: [
    question('javascript-focus-text-and-number','输入框给出 "09"，还有 2 张票。哪一项算出数字 11？',['"09" + 2','Number("09") + 2','Number("09" + 2)'],1,'先把 09 转成 9，再加 2。先拼接会得到 092。','先确定加号两侧分别是什么类型。'),
    question('javascript-3','n 现在是 6，先保存 `第 ${n} 页`，再把 n 更新为 7。已保存的文字是什么？',['第 6 页','第 7 页','第 n 页'],0,'保存时就算出了文字，更新变量不会重写旧字符串。','找出模板求值发生在哪一句。')],
  2: [
    question('javascript-focus-falsy-nullish','优惠券抵扣额可以为 0，没设置时默认 5。哪种写法合适？',['value || 5','value + 5','value ?? 5'],2,'0 是已设定的金额，只有空缺才补 5。','把合法的零代进去。'),
    question('javascript-focus-array-mutation','a 是 [3,4]，b 是 a.slice()。执行 b.push(5) 后遍历 a 求和，结果是？',['7','12','5'],0,'追加在副本上，原数组依旧只有 3、4。','找出 push 改的是哪份数组。')],
  3: [
    question('javascript-focus-return-path','报价函数只打印 8。把它的调用结果乘 2，会得到什么？',['16','NaN','8'],1,'调用结果为 undefined，参与乘法得到 NaN。','区分打印的内容和交回的值。',true),
    question('javascript-9','要显示未完成任务的标题，为什么先筛任务再取标题？',['map 会删除任务','join 会改写完成状态','只剩标题就读不到原记录的 done'],2,'要先用记录上的完成状态挑选，再把记录换成标题。','写下每一步之后数组里装的是什么。',true)],
  4: [
    question('javascript-11','配置存在，limit 是文字 "6"。执行 (config?.limit ?? 2) + 1 得到什么？',['文字 61','数字 7','数字 3'],0,'空值合并保留文字 6，接着加号拼接文字。','先判断有没有发生数字转换。',true),
    question('javascript-focus-loop-bindings','在循环外声明同一个 i，从 1 开始，i < 3 时每轮保存 () => i 再递增。结束后调用得到？',['1,2','3,3','2,2'],1,'两次都在最后一次检查失败后读取同一个 i。','数清创建了几份 i。',true)],
  5: [
    question('javascript-14','a 是从 5 起每次加一的闭包计数器，b = a。依次调用 a()、b() 得到？',['6、6','5、6','6、7'],2,'两个名字指向同一个函数，共用一份累计值。','实际创建了几次计数器？',true),
    question('javascript-15','f 已绑定到对象 a，方法返回 this.x。把 a.x 从 3 改成 9，f() 返回？',['9','3','undefined'],0,'绑定记住对象，取属性发生在执行时。','看读取 x 在修改之前还是之后。',true)],
  6: [
    question('javascript-17','查找第一个迟交作业的标题，哪一步保留了该作业记录？',['some','find','every'],1,'find 返回匹配的项，其他两种只返回真假。','下一步得能读 title。'),
    question('javascript-focus-object-copy','复制商品数组后要调价，原记录的 price 是数字。怎样让原价不变？',['把原数组另取名字','只展开数组','逐项展开为新对象再改价'],2,'价格属于里面的记录，所以这层也要复制。','沿着第一件商品找到 price 所属的对象。')],
  7: [
    question('javascript-19','编号要求恰好两位数字，清理首尾空白后，哪条规则会拒绝 A12？',['/^[0-9]{2}$/','/[0-9]{2}$/','/[0-9]{2}/'],0,'只有第一条同时限制开头和结尾。','数字前面能否多一个字符？'),
    question('javascript-focus-json-boundary','解析后的时长必须是正整数。哪一个能通过？',['"3"','3','3.5'],1,'3 同时满足数字、整数和大于 0。','把类型和范围分两次核对。',true)],
  8: [
    question('javascript-23','样式从原型继承了 color，自己没有这个键。读取成功时 hasOwn 会返回？',['true','颜色名','false'],2,'读取会沿原型查找，hasOwn 只问对象自身。','区分能读到和自己拥有。'),
    question('javascript-24','两个实例各从 1 开始。只让第一个走两步，第二个当前是多少？',['1','2','3'],0,'构造器给每个实例设置自己的数值。','看 new 实际执行几次。',true)],
  9: [
    question('javascript-25','函数在 try 中正常返回，带有打印“完成”的 finally。会打印吗？',['不会','会','只有报错才会'],1,'返回给调用者之前仍会执行 finally。','想想清理动作何时执行。',true),
    question('javascript-27','生成器只交出一次 8。取到 8 后又调一次 next()，done 是什么？',['false','8','true'],2,'第二次从暂停点继续，已到末尾。','区分最后一次产出和走到结尾。')],
  10: [
    question('javascript-focus-microtask-order','同步打印 1，登记一个已兑现 Promise 的 then 打印 2，再同步打印 3。顺序是？',['1,3,2','1,2,3','2,1,3'],0,'先执行两次同步打印，再运行微任务。','把登记动作和回调执行分开。'),
    question('javascript-30','两项已经开始，一项被拒绝。await Promise.all 的这一行会怎样？',['自动补零','抛出拒绝原因','只返回成功项'],1,'整体拒绝，await 在这里抛出，另一项并不因此取消。','检查成功数组是否还凑得齐。',true)],
  11: [
    question('javascript-32','测试折扣金额时，哪种方式能发现折扣函数算错？',['用同一函数重算一遍','只检查能打印','按折扣规则手算预期再比较'],2,'独立的期望值才能揭示函数里的计算偏差。','检查两边会不会犯完全相同的错误。'),
    question('javascript-33','两条都完成，时长分别是数字 0 和文字 "9"。按非负有限数字规则，条数与合计是？',['1:0','2:9','0:0'],0,'只有数字零满足要求，计入条数。','合计相同并不代表条数相同。')],
  12: [
    question('javascript-36','按回车提交三个空格，怎样让它和点击提交用相同的校验？',['监听表单 submit，清理后判断','只监听按钮按下鼠标','先增加任务，再看显示是否为空'],0,'表单统一接收提交，输入先 trim，再决定是否新增。','回车和点击都在提交哪个元素？'),
    question('javascript-38','原编号 10、20、30，筛选后只见 20、30。删可见第一项要传什么？',['0','10','20'],2,'可见位置 0 对应编号 20，不能拿它去定位原数组。','看看按钮上保存的 data-id。')]
};

const setup = '把示例保存为 UTF-8 的 main.js，在该目录用 Node.js 执行 node main.js。';
const revisitDepth = new Set(['javascript-1','javascript-2','javascript-4','javascript-5','javascript-7','javascript-8','javascript-10','javascript-13','javascript-14','javascript-15','javascript-18','javascript-20','javascript-24','javascript-30','javascript-31','javascript-32','javascript-33','javascript-38','javascript-40','javascript-focus-falsy-nullish','javascript-focus-loop-bindings','javascript-focus-return-path','javascript-focus-json-boundary']);
function prepare(l, index, all) {
  const p = pages[l.id];
  if (!p) throw Error(`缺少 JavaScript 讲义：${l.id}`);
  const reading = {layout:'pairs',topic:p.topic,compare:p.compare,opening:p.opening,lead:p.lead,rows:p.rows,core:2,rules:[p.rule]};
  const concepts = [], paragraphs = [], knowledgePoints = [];
  function section(title, texts, terms = []) {
    const start = paragraphs.length;
    paragraphs.push(...texts);
    for (const [term,detail] of terms) {
      knowledgePoints.push({term,detail,paragraph:paragraphs.length,anchor:title});
      paragraphs.push(term + '：' + detail);
    }
    concepts.push({title,start,end:paragraphs.length,definition:paragraphs[start]});
  }
  section(p.head,[p.text,p.rule]);
  const terms = p.more ? [...l.terms,...p.more] : l.terms;
  section('读懂代码里的写法',[],terms);
  section(p.extra,[p.depth]);
  const chapterEnd = l.chapter !== all[index+1]?.chapter;
  const final = chapterEnd ? reviews[l.chapter] : [];
  const theoryChecks = [...l.theoryChecks,...final.map(q => q.check)];
  const revisit = l.theoryChecks.map(([type],i) => {
    if (type === '迁移自测') return revisitDepth.has(l.id) ? p.extra : p.head;
    return i===2 || ['javascript-focus-loop-bindings','javascript-13','javascript-focus-reduce-initial','javascript-17','javascript-27','javascript-30','javascript-31','javascript-38'].includes(l.id) ? p.extra : p.head;
  });
  const choiceHints = theoryChecks.map(([, , choices],i) => choices.map(() => final[i - revisit.length]?.hint || l.tip));
  // Project lessons share a full core. Only replace the driver, not the definitions.
  const start = l.starterUrl ? l.example.lastIndexOf('let state =') : 0;
  if (start < 0) throw Error(`找不到项目示例入口：${l.id}`);
  const source = l.example.slice(start);
  const [before,after,changed] = p.edit;
  const change = `把「${before}」改成「${after}」，再运行一次。`;
  const bookLab = {title:p.topic,source,alternate:source.replace(before,()=>after),change,setup,
    task:start ? '保留完整示例上方的函数，只替换从 let state 开始的末尾片段。先预测改动后的输出。' : '先运行原例。改一处，预测结果，再运行核对。',
    expected:`原程序：\n${l.expectedOutput.trimEnd()}\n改动后：\n${changed}`,check:p.why};
  const lab = l.lab.title === '在自己的电脑巩固本课' ? {
    title:p.topic,steps:[setup,'使用代码示例中的原程序。',change],verify:bookLab.expected.replaceAll('\n',' / ')} :
    l.lab;
  const {description,starter,answer,target} = l.practice;
  const rows = [['改动前',starter],['一种改法',answer],['预期结果',target]];
  const steps = [...new Set([...l.exampleAnnotations.map(([,note])=>note),...l.paragraphs.slice(1,-1)])];
  const textbook = {title:`Eloquent JavaScript 第 4 版 · 第 ${parseInt(p.ref,10)} 章`,url:`https://eloquentjavascript.net/${p.ref}`};
  return {...l,reading,terms,tokens:terms,concepts,paragraphs,knowledgePoints,knowledgeFirst:true,conceptOverview:false,
    objective:p.opening,studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge:chapterEnd,
    chapterRevisit:final.map(q=>q.link),bookLab,lab,exampleFocus:l.exampleNote,walkthrough:steps,
    variationNotes:{description,steps,rows},textbook};
}
export function javascriptLessons(course) {
  if (course.id !== 'javascript') throw Error('此讲义只适用于 JavaScript 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if (line.startsWith('````') || line.startsWith('[Eloquent')) return line;
  if (line.includes('<!doctype html>')) {
    const offset = line.indexOf('<!doctype html>');
    return line.slice(0,offset)+'\n````html\n'+line.slice(offset)+'\n````';
  }
  if (line.startsWith('`') && line.includes('`：')) {
    const end = line.indexOf('`：');
    const code = line.slice(1,end);
    return (code.includes('`') ? '`` '+code+' ``' : '`'+code+'`') + markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g, '\\$&');
}
export function handout(course,l,lessons) {
  const lines = lessonMarkdown(course,l,lessons,'javascript',markdownText);
  const project = journey.get(l.id);
  lines.splice(lines.indexOf('## 独立应用'),0,'## 第四步 · 项目接写：'+project.title,
    markdownText(project.description),'目标输出','````text\n'+project.target+'````',
    ...(project.extraCheck ? ['再试一次：'+markdownText(project.retry)] : []),
    '下方独立题另存，不会替换你的项目。');
  lines.splice(lines.indexOf('## 对照阅读'),0,'### 学习清单 · 一种写法',
    markdownText(project.explanation),'````javascript\n'+project.answer+'````');
  return lines;
}
export function modelHandout(course,lessons) {
  const index = ['# JavaScript · 示范讲义与章节索引','## 怎样读一段 JavaScript',
    '1. 先看任务，拿一组输入，猜一猜应该看到什么。',
    '2. 逐句跟踪值和类型。遇到函数，分清定义、传递和真正调用的时间。',
    '3. 跑完原例，只改实验指定的一处。找到新旧结果第一次分开的地方。',
    '4. 第四步接写自己的学习清单；也可以切到另存的独立题。结课后解压纪念包，实际点击、输入和刷新。',setup];
  let chapter;
  for (const l of lessons) {
    if (chapter !== l.chapter) {
      chapter = l.chapter;
      index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`);
    }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} 接写：${journey.get(l.id).title}。[教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
