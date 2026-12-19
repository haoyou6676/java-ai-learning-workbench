import {pages} from './sql-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

// Each pair returns to an explanation in the chapter, not to an answer page.
const reviews = [
  [
    ['sql-focus-distinct','四个座位分属两排。只列排号并去重，得到几行？',['四行','两行','一行'],1,'每排的座位共享排号，每个排号只留一次。','看看选出的列有没有座位号。'],
    ['sql-3','编号 1、2、3 的票价分别是 8、6、6。按价格升序、编号降序取第一张，编号是？',['3','2','1'],0,'最低价有两张，同价先选较大编号。','先排价格，再处理并列。']],
  [
    ['sql-focus-range','10、11、12 中，BETWEEN 10 AND 12 比 IN (10,12) 多选哪个？',['10','12','11'],2,'连续区间包含中间的 11，名单只列了两端。','想想两个端点中间的数。'],
    ['sql-focus-like','哪个模式只允许“馆”字前面恰有一个字，后面没有字？',['%馆','_馆','馆_'],1,'一个下划线对应一个字符，位置在馆之前。','对比东馆和图书馆。']],
  [
    ['sql-focus-null-logic','三个评分为 NULL、0、5。WHERE score <> 5 留下什么？',['只有 0','NULL 和 0','只有 NULL'],0,'缺失值比较为未知，只有 0 的判断为真。','真、假、未知中哪种能通过筛选？'],
    ['sql-focus-stable-pagination','编号已排成 8、6、3、5。LIMIT 2 OFFSET 2 返回？',['8、6','6、3','3、5'],2,'跳过两行，再读两行。','偏移量数的是行，不是编号。']],
  [
    ['sql-focus-count-null','三次打分 0、0、NULL，COUNT(*)、COUNT(score)、COUNT(DISTINCT score) 依次是？',['3、2、1','2、2、1','3、0、0'],0,'三行，有两次真实评分，只有一种分数。','零分算有值吗？'],
    ['sql-focus-ratio','五个位置坐了两人，哪种计算得到 0.4？',['2/5','CAST(2 AS REAL)/5','CAST(2/5 AS REAL)'],1,'要在除法执行前转成实数。','先计算括号内的操作。']],
  [
    ['sql-focus-having-where','某组有 12、18 两笔。先 WHERE n>=15，再 HAVING SUM(n)>=25，保留吗？',['保留，合计 30','保留，合计 18','不保留'],2,'先去掉 12，剩下的 18 不够 25。','哪一笔进不了分组？'],
    ['sql-focus-conditional','三人只有一人到场。SUM(CASE WHEN 到场 THEN 1 ELSE 0 END) 的值是？',['1','2','3'],0,'一票加两张零票。','先把每个人换成一个数。']],
  [
    ['sql-focus-left','甲有两笔订单，乙没有。按顾客左连接，乙的 COUNT(订单编号) 是？',['1','0','2'],1,'乙的占位行中订单编号为 NULL。','区分保留一行和有一笔订单。'],
    ['sql-focus-left-join-filter','展示所有老师及其及格学生，没有及格学生的老师也显示。分数限制放哪里？',['WHERE 分数>=60','ORDER BY','左连接的 ON'],2,'限定配对而不是事后排除空行。','想想没有及格学生的老师。']],
  [
    ['sql-focus-create','额度列允许为空且默认 5。插入时明确写 NULL，查到什么？',['NULL','5','0'],0,'显式提供了值，没有省略这列。','默认值什么时候生效？'],
    ['sql-13','数量必填而且要大于零，需要哪组约束？',['只有 CHECK(n>0)','只有 NOT NULL','NOT NULL CHECK(n>0)'],2,'非空和数值范围是两项独立规则。','分别代入 NULL 和 0。']],
  [
    ['sql-14','启用外键后，父表只有编号 7，子表引用 8 会怎样？',['自动创建 8','普通立即外键拒绝写入','自动改为 7'],1,'父表中找不到被引用的编号。','按引用方向查找父行。'],
    ['sql-15','组合主键是学生号和课程号。已有 (2,5)，哪一项会重复？',['(2,5)','(3,5)','(2,6)'],0,'组合的两个值同时相同才冲突。','把两列一起比较。']],
  [
    ['sql-focus-not-in','候选为 4 和 NULL，WHERE 7 NOT IN (4,NULL) 能通过吗？',['一定通过','会报语法错','不能通过'],2,'7 与未知值比较不能确认不相等。','排除名单要求排除每一个候选。'],
    ['sql-18','左表一个 A，右表两个 A。UNION ALL 输出几个 A？',['一个','三个','两个'],1,'原样保留两侧所有行。','是否要求去重？']],
  [
    ['sql-21','一个订单金额 50，连上三件商品后直接合计订单金额得到多少？',['150','50','3'],0,'相同的 50 在连接结果中出现三次。','把匹配行逐条列出来。'],
    ['sql-20','从 2 开始，每次加 2，当前 n<8 才继续。最后生成？',['6','10','8'],2,'6 仍满足条件，所以能生成 8。','判断发生在加二之前。']],
  [
    ['sql-focus-rows-window-frame','依次记录 3、8、2。只看当前行与前一行，最后一项的和是？',['13','10','8'],1,'最后一行只看 8 和 2。','先画出窗口左边界。'],
    ['sql-24','分数 9、9、7 降序，第三个人的 RANK 和 DENSE_RANK 是？',['3 和 2','2 和 3','都是 3'],0,'普通排名跳位，密集排名只数不同档。','第一档占了几个人？']],
  [
    ['sql-focus-dates','四月报表的结束条件选哪一个？',['不晚于四月三十日零点','不晚于五月一日零点','早于五月一日零点'],2,'要保留最后一日的白天，也要排除下月零点。','相邻两份月报不能重复。'],
    ['sql-27','输入为带空格的 A、小写 a 和一个空格。先 trim、lower，再排除空文字，剩几组？',['两组','一组','三组'],1,'前两项统一为 a，第三项清理后被排除。','写出清理后的三个格子。']],
  [
    ['sql-28','视图只选库存大于零的商品。库存从 1 改为 0，重新查视图会怎样？',['该商品不再出现','仍显示 1','自动删除商品'],0,'查询视图时会重新判断基础数据。','视图保存的是什么？'],
    ['sql-30','两次查询输出完全相同，能否说明第二次用了索引？',['能','还需查看查询计划','一定没用'],1,'查找路径不同也可以得到相同答案。','区分查询结果与执行方式。']],
  [
    ['sql-32','改为 40 后设保存点，再改 60，回到该点并提交，最终值是？',['60','原值','40'],2,'撤销的只是保存点以后的修改。','标记保存点当时的值。'],
    ['sql-33','要观察写入竞争，两个连接应打开什么？',['同一练习库文件','各自的内存库','两个文件副本'],0,'两个连接必须竞争同一数据库的写入权。','判断是否共用一份数据。']],
  [
    ['sql-34','同一书名两份副本同时外借，归还一本时应核对什么？',['副本与借阅编号','只有书名','只有类别'],0,'具体副本和借阅事件才能定位归还对象。','同名副本之间有什么差别？'],
    ['sql-36','事务内改价并触发同库日志，然后整体回滚，新增日志还有几条？',['一条','两条','零条'],2,'同一事务写入的日志也被撤销。','日志是否另行提交？']]
];

const setup = '网页运行会重新准备 books 和 loans。在本机请每次新开 SQLite 内存库，先运行示范讲义中的建表脚本，再运行一份完整示例。';
const display = out => out.trimEnd() || '（没有结果行）';
const preview = out => display(out).replaceAll('\t',' · ').replaceAll('\n','；');
function prepare(l,index,all) {
  const p=pages[l.id];
  const [before,after,changed]=p.edit;
  const rule=l.paragraphs.at(-1);
  const compare={label:'核对结果',observe:'只换这一处，哪一行会变？',
    rows:[['原查询',preview(l.expectedOutput)],['改动后',preview(changed)]],note:'分号分隔各行，圆点分隔同一行的列。'};
  const reading={layout:'pairs',topic:p.topic,opening:p.opening,lead:p.lead,rows:p.rows,compare,core:2,rules:[rule]};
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
  const hasWorkedExample=!!p.text;
  const head='跟着数据走一遍', deep='换个条件再看';
  // New lessons put the worked example and its boundary case in the teaching file.
  section(head,[p.text || l.paragraphs[1],rule]);
  section('语句里的写法',[],l.terms);
  // Keep closely related details together rather than repeating the whole summary below the example.
  const detail = p.details || l.paragraphs.slice(0,-1);
  section(deep,hasWorkedExample ? [p.depth,...detail] : [l.paragraphs[2],p.depth]);
  const chapterChallenge=l.chapter!==all[index+1]?.chapter;
  const final=chapterChallenge ? reviews[l.chapter-1] : [];
  const theoryChecks=[...l.theoryChecks,...final.map(([,prompt,choices,key,why])=>['章末练习',prompt,choices,key,why])];
  const revisit=l.theoryChecks.map(([type])=>type==='迁移自测' && hasWorkedExample ? deep : head);
  const chapterRevisit=final.map(([id])=>[id,['sql-24','sql-34','sql-focus-not-in','sql-focus-create','sql-30','sql-33'].includes(id)?deep:head]);
  const choiceHints=theoryChecks.map(([, , choices],i)=>choices.map(()=>final[i-revisit.length]?.[5] || l.tip));
  const change=`把「${before}」换成「${after}」，其余部分不动。`;
  const bookLab={title:p.topic,source:l.example,alternate:l.example.replace(before,()=>after),change,setup,
    task:'分别运行两个版本。先预测行数，再按列核对每一行的值。',
    expected:`原查询：\n${display(l.expectedOutput)}\n改动后：\n${display(changed)}`,check:p.depth};
  const lab=l.lab.title==='在自己的电脑巩固本课'?{title:p.topic,steps:[setup,bookLab.task,change],verify:bookLab.expected}:l.lab;
  const {description,starter,answer,target}=l.practice;
  const rows=[['改动前',starter],['一种改法',answer],['预期结果',display(target)]];
  const steps=[...l.exampleAnnotations.map(([,note])=>note),p.text || l.paragraphs[1]];
  const textbook={title:'SQLite 官方手册 · '+l.title,url:'https://www.sqlite.org/'+p.ref};
  return {...l,reading,objective:p.opening,concepts,paragraphs,knowledgePoints,conceptOverview:false,
    studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge,chapterRevisit,
    bookLab,lab,exampleFocus:l.exampleNote,walkthrough:steps,variationNotes:{description,steps,rows},textbook};
}
export function sqlLessons(course) {
  if(course.id!=='sql') throw Error('此讲义只适用于 SQL 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if(line.startsWith('````')||line.startsWith('[SQLite')) return line;
  if(line.startsWith('`')&&line.includes('`：')) {
    const end=line.indexOf('`：');
    return line.slice(0,end+1)+markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g,'\\$&');
}
export function handout(course,l,lessons) {
  return lessonMarkdown(course,l,lessons,'sql',markdownText);
}
export function modelHandout(course,lessons) {
  const index=['# SQL · 示范讲义与章节索引','## 从一张书单学会查表',
    '1. 先说清楚每行表示什么：books 的一行是一本书，loans 的一行是一次借阅。',
    '2. 在纸上列出预期书号，按条件划去行，再看每行要显示哪些列。',
    '3. 分别运行原例和改动版，核对行数、列值与顺序。独立应用完成后再对答案。',
    '入门对读：[CS50 SQL · Querying](https://cs50.harvard.edu/sql/notes/0/)',
    '## 练习库（SQLite）',setup,'在 sqlite3 命令行里可先执行 .mode tabs 和 .nullvalue NULL（各占一行）；网页不要输入这些命令。',
    '````sql\n'+course.seed+'\n````'];
  let chapter;
  for(const l of lessons){
    if(l.chapter!==chapter){ chapter=l.chapter;index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`); }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
