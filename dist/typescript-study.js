import {pages} from './typescript-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

// Each review points back to the explanation in its own chapter.
const reviews = [
  [
    ["typescript-focus-diagnostic","把 \"09\" 存进 number 报错。要原样打印座位编号，改哪里？",["只去掉引号","把变量类型改为 string","先乘 1"],1,"保留前导零需要文字。","想一想 09 和 9 是否允许看起来一样。"],
    ["typescript-4","面积函数承诺返回 number，却只用 console.log 打印 12。外面怎样才能把面积乘 2？",["用 return 交回面积","再打印一次","把函数名换成数字"],0,"调用处收到返回值才能继续算。","检查函数体有没有把值交给调用者。"]
  ],
  [
    ["typescript-2","传入文字 \" 5 \"，先判断为字符串再调用 trim，拿到什么？",["数字 5","数字 6","文字 5"],2,"去空格不会转换类型。","先确定分支，再看它做了什么。"],
    ["typescript-focus-params","参数 rate = 3，传入 undefined、0、2，分别用哪个倍数？",["3、3、2","3、0、2","0、0、2"],1,"只有第一次要补默认值。","哪次是真的给了数字零？"]
  ],
  [
    ["typescript-7","只允许 red 和 blue 的参数能接收大写 RED 吗？",["自动转成小写","能，都是文字","不能"],2,"固定值连大小写也要一致。","比较允许的两个原值。"],
    ["typescript-10","nickname 是空字符串，用 ?? 补“新同学”，得到什么？",["空字符串","新同学","undefined"],0,"空字符串不是空值。","哪些值会启用后备文字？"]
  ],
  [
    ["typescript-focus-structural-excess","函数要求 name:string，已有变量 {name:\"海\",id:1} 传入后会怎样？",["通过，自动删 id","必然报错","通过，变量仍有 id"],2,"原变量具备所需字段，没有发生复制或删除。","这是新写的字面量还是现成的变量？"],
    ["typescript-12","一边要求 code 为数字，一边要求 code 为文字，交叉后能填哪个？",["两者都不行","8","\"8\""],0,"必须同时达到两个互斥要求。","交叉要求同时成立。"]
  ],
  [
    ["typescript-focus-array-missing","空的 number[] 取下标 0，运行时读到什么？",["0","undefined","NaN"],1,"元素类型没有为数组填值。","数一数实际放入的元素。"],
    ["typescript-9","已完成 3 分钟、未完成 9 分钟、已完成 0 分钟，总完成时长是多少？",["12","3","9"],1,"加 3 和 0，跳过 9。","先划去没有完成的记录。"]
  ],
  [
    ["typescript-focus-type-erasure","把文字 6 连续断言为数字，再用加号连上 2，运行结果是？",["数字 8","文字 62","数字 62"],1,"断言没有执行数值转换。","去掉 as 后再读表达式。"],
    ["typescript-focus-has-key","甲对象可选 x，乙对象只有 y。没有 x 就一定是乙吗？",["不一定","一定","一定是甲"],0,"甲也可以省略这个键。","想想可选属性缺席时的对象。"]
  ],
  [
    ["typescript-focus-result-union","库存查询成功，数量为零。凭哪个字段显示成功？",["数量是否大于零","是否含错误文字中的某个字","ok 标记"],2,"成功也可以没有库存。","区分状态和业务数值。"],
    ["typescript-15","加入第三种动作后，原来传给 never 的值报错，先查什么？",["是否少打印一行","是否漏写新动作的分支","文件名是否太短"],1,"新增成员仍能走到默认分支。","列出每个 return 后还剩的动作。"]
  ],
  [
    ["typescript-focus-void","一个函数被当作 (s:string) => void 使用，调用者可以怎样做？",["直接把结果乘二","默认得到文字","调用它并忽略结果"],2,"签名没有承诺可供运算的结果。","回调需要交回什么？"],
    ["typescript-18","first<boolean>([]) 的实际结果是什么？",["undefined","false","true"],0,"空数组没有首项。","把元素类型和实际长度分开。"]
  ],
  [
    ["typescript-focus-keys","类型只有 id:number 和 done:boolean，keyof 对应什么？",["number 或 boolean","任意数字","\"id\" 或 \"done\""],2,"keyof 取出名字。","先遮住冒号右边。"],
    ["typescript-focus-key-value-pair","用泛型读取 {code:\"7\",qty:2} 的 code，再加 1 得到？",["文字 71","数字 8","数字 3"],0,"code 对应的是文字，加号会拼接。","确认传入的键是哪一个。"]
  ],
  [
    ["typescript-22","把 {x:number,y:number} 每格映射为 boolean，结果保留几个键？",["1","2","0"],1,"改的是类型，键仍为 x 和 y。","看映射有没有删键。"],
    ["typescript-23","ElementOf<string[][]> 只解开最外层，得到？",["string","string[]","string[][]"],1,"外层每项本身还是数组。","一层方括号代表一层数组。"]
  ],
  [
    ["typescript-25","旧值 limit 为 6，补丁为 2，先展开补丁再展开旧值，最终是？",["2","6","8"],1,"同名属性以后写的为准。","最后一次写入来自谁？"],
    ["typescript-26","把含三列的变量赋给只挑一列的 Pick 类型，运行时会少两列吗？",["不会","一定会","只少一列"],0,"没有创建只含那一列的新对象。","检查有没有真正挑出字段。"]
  ],
  [
    ["typescript-focus-implements","接口有 read，类只提供 get。写了 implements 会自动补 read 吗？",["会自动复制","会自动改名","不会，还要实现"],2,"检查不能代替实现。","回想方法体写在哪里。"],
    ["typescript-30","两个独立的 Store，只有第一个放入文字。第二个的 first() 得到？",["第一个的文字","undefined","空字符串"],1,"每个实例有独立的数组。","数第二个实例自己的记录。"]
  ],
  [
    ["typescript-focus-config","命令 tsc -p . 使用 noEmit:true，成功后本次会生成 main.js 吗？",["总会","只要有导出就会","不会"],2,"只检查不写文件。","关注输出选项。"],
    ["typescript-27","load 返回 Promise<number>，Awaited<ReturnType<typeof load>> 是？",["number","Promise<number>","函数本身"],0,"先取函数返回类型，再取兑现值类型。","从最里面的 typeof 读起。"]
  ],
  [
    ["typescript-focus-parse","一段合法的 JSON 文字内容为 null，会直接进解析失败的 catch 吗？",["会","只有空对象才不会","不会"],2,"null 是合法的 JSON 值。","分清格式和内容。"],
    ["typescript-focus-batch","收到数字 0、字符串 4、数字 -3 和 5，只保留非负有限数，共几项？",["2","1","3"],0,"保留 0 和 5。","先按类型筛，再按范围筛。"]
  ],
  [
    ["typescript-35","旧清单有两项，调用 clear 得到新状态，旧清单还剩几项？",["0","2","1"],1,"返回新空数组，没有抹掉旧数组。","看看函数操作的是哪份数组。"],
    ["typescript-focus-tests","满 30 分钟算达标，哪个输入能发现误写成大于 30？",["29","30","31"],1,"相等时两种写法才有差异。","检查临界值。"]
  ]
];
const setup = '单独保存一个版本为 main.ts，使用 TypeScript 5.6.2 执行 tsc --strict --target ES2020 --module commonjs --skipLibCheck --noEmitOnError main.ts。检查通过后执行 node main.js。';
const config = '{"compilerOptions":{"strict":true,"strictNullChecks":true,"noImplicitAny":true,"strictPropertyInitialization":true,"target":"ES2020","module":"commonjs","noEmit":true,"noUncheckedIndexedAccess":true},"files":["main.ts"]}';
const refs = {
  '1':'2/everyday-types','infer':'2/everyday-types','diagnostic':'2/everyday-types','4':'2/functions','params':'2/functions',
  '32':'2/narrowing','optional-versus-undefined':'2/objects','rest':'2/functions','keys':'2/keyof-types',
  '21':'2/typeof-types','20':'2/indexed-access-types','key-value-pair':'2/indexed-access-types',
  '22':'2/mapped-types','conditional':'2/conditional-types','23':'2/conditional-types','24':'2/template-literal-types',
  'dictionary':'2/objects','27':'utility-types','33':'2/functions','31':'2/modules','18':'2/generics',
  'generic-vs-any':'2/generics','28':'release-notes/typescript-4-9', 'type-erasure':'2/everyday-types',
};
function readingFor(l) {
  const key = l.id.replace(/^typescript-(focus-)?/,'');
  const option = {'config':'noEmit','array-missing':'noUncheckedIndexedAccess','optional-versus-undefined':'exactOptionalPropertyTypes'}[key];
  const url = option ? `https://www.typescriptlang.org/tsconfig/${option}.html` : refs[key] ?
    `https://www.typescriptlang.org/docs/handbook/${refs[key]}.html` : l.textbook.url;
  return {title:(option ? 'TSConfig' : 'TypeScript Handbook')+' · '+l.title,url};
}
function prepare(l,index,all) {
  const p=pages[l.id];
  const [before,after,changed]=p.edit;
  const rule=l.paragraphs.at(-1);
  const preview=text=>text.trimEnd().replaceAll('\n','；');
  const compare={label:'对照输出',observe:'只改这一处，控制台会怎样变化？',
    rows:[['原程序',preview(l.expectedOutput)],['改动后',preview(changed)]],note:'分号表示换行。完整程序见代码示例。'};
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
  const head='按顺序读一遍', deep='再看类型和实际值';
  section(head,[p.text || l.paragraphs[1],rule]);
  section('代码里的写法',[],l.terms);
  const more = p.text ? l.paragraphs.slice(0,-1) : [l.paragraphs[2]];
  if(l.id==='typescript-focus-config') more.push('tsconfig.json 的完整内容：'+config);
  section(deep,more);
  const chapterChallenge=l.chapter!==all[index+1]?.chapter;
  const final=chapterChallenge ? reviews[l.chapter-1] : [];
  const theoryChecks=[...l.theoryChecks,...final.map(([,prompt,choices,key,why])=>['章末练习',prompt,choices,key,why])];
  const revisit=l.theoryChecks.map(([type])=>type==='原理自测' || type==='类型边界' ? deep : head);
  const chapterRevisit=final.map(([id])=>[id,['typescript-32','typescript-26','typescript-focus-config','typescript-focus-has-key','typescript-focus-implements'].includes(id)?deep:head]);
  const choiceHints=theoryChecks.map(([, , choices],i)=>choices.map(()=>final[i-revisit.length]?.[5] || l.tip));
  const change=`把「${before}」换成「${after}」，其余部分不动。`;
  const bookLab={title:p.topic,source:l.example,alternate:l.example.replace(before,()=>after),change,setup,
    task:'先检查改动后的写法是否满足类型要求，再预测每一行的输出。',
    expected:`原程序：\n${l.expectedOutput.trimEnd()}\n改动后：\n${changed}`,check:p.rows[1][1]};
  const lab=l.lab.title==='在自己的电脑巩固本课'?{title:p.topic,steps:[setup,bookLab.task,change],verify:bookLab.expected}:l.lab;
  const {description,starter,answer,target}=l.practice;
  const rows=[['改动前',starter],['一种改法',answer],['预期结果',target]];
  const steps=[...new Set([...l.exampleAnnotations.map(([,note])=>note),p.text || l.paragraphs[1]])];
  const exampleFocus=steps.includes(l.exampleNote) ? p.lead : l.exampleNote;
  return {...l,reading,objective:p.opening,concepts,paragraphs,knowledgePoints,conceptOverview:false,
    studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge,chapterRevisit,
    bookLab,lab,exampleFocus,walkthrough:steps,variationNotes:{description,steps,rows},textbook:readingFor(l)};
}
export function typescriptLessons(course) {
  if(course.id!=='typescript') throw Error('此讲义只适用于 TypeScript 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if(line.startsWith('````')||line.startsWith('[TypeScript')||line.startsWith('[TSConfig')) return line;
  if(line.startsWith('`')&&line.includes('`：')) {
    const end=line.indexOf('`：');
    return line.slice(0,end+1)+markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g,'\\$&');
}
export function handout(course,l,lessons) {
  return lessonMarkdown(course,l,lessons,'typescript',markdownText);
}
export function modelHandout(course,lessons) {
  const index=['# TypeScript · 示范讲义与章节索引','## 从能运行到能解释',
    '先修：会用 JavaScript 写函数、判断、数组循环和对象。若不熟悉回调，可先读 JavaScript 第三章《把函数交给数组：从函数名到箭头》。',
    '1. 圈出输入，写下允许的类型。把一个数字改成带引号的文字，先看类型检查会不会通过。',
    '2. 对通过检查的程序，按 JavaScript 实际执行顺序计算。类型标注本身不会转换值。',
    '3. 用改动版验证预测，再做纠错和独立应用。输出相同，也要核对是否满足了题目对类型的要求。',setup];
  let chapter;
  for(const l of lessons){
    if(l.chapter!==chapter){ chapter=l.chapter;index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`); }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
    if(l.id==='typescript-focus-config') {
      index.push('### 另建目录做配置实验',
        '把这一课的数组示例保存为 `main.ts`，在同一目录创建 `tsconfig.json`，运行 `tsc -p .`。这次只做检查，不生成脚本。',
        '````json\n'+JSON.stringify(JSON.parse(config),null,2)+'\n````',
        '先检查原程序，再把 next 的类型从 `number | undefined` 改成 `number`。第二次报错时，回到数组里数一数：下标 1 对应的第二项真的存在吗？');
    }
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
