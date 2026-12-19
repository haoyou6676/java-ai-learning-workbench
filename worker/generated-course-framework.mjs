import {javaDirectory} from '../dist/course-directory-index.js';
import {courseFramework, isCourseFramework} from '../dist/course-framework.js';
import {javaKnowledge} from '../dist/java-knowledge.js';
import {javaReasoning} from '../dist/java-reasoning.js';

export {courseFramework, isCourseFramework};

export const planningRules = `按学生最终要完成的任务倒推阶段。逐项检查：每章要解释哪种机制？哪些最小概念、符号、输入约定和边界需要在此之前学过？依赖放在首次使用之前，复杂主题先拆成能验证的小问题，再按依赖组织成章。目录只列核心名称，细节留在对应知识点正文。用实际拿到的教材小节核对顺序、深度与遗漏，说明缺少哪些依据。学习的是本站 Java 课程的教学方法，不要照搬它的章数、例题和专用术语。`;
export const chapterRules = `四步学习：理论讲义 → 看例子 → 自己改 → 独立应用。previousChapters 是先前的目录，不表示读者已掌握。仅使用入门基础和已讲过的规则，必要时在原处用一句话复习先修。依知识点索引连续排列 sections，题目前在 text 讲细，不把解题条件藏在例子、提示、答案或后续章节。
逐段自查：名词首次出现用白话解释；小到符号读法、括号范围、单位、类型、初值、求值顺序、每一步谁改变谁不变都说明。讲规则也讲为什么成立、何时不成立。给一对只改变关键条件的正反例、容易弄错的中间值和判断办法。按实际内容取舍；概念课用材料和判断过程。example 给足输入、预期结果、步骤；代码注明版本和运行范围。javaMechanisms 是站内备课线索，不能当外部教材引用，不相关或超出本节基础的不要用。
每段 section 增加 microPoints 数组，逐条索引实际讲过的小知识。每条为 {"term":"正文中的短语或符号","kind":"含义","quote":"从本段 text 原样摘一句含 term 的独立讲解"}。kind 只填含义、过程、边界之一，分别表示是什么、怎样运行及原因、条件限制或反例。每个 section 至少一条，同一知识点各段合计必须涵盖这三类，条数按实际细节，不限于三条。term 在本知识点内唯一，quote 单行 8–160 字、不重复，不要只引用标题。每个知识点最后一段有 recap、selfCheck 和以下字段，selfCheck 同样加 basedOn：
"reasoning":{"question":"换个条件，预测差别或找反例","solution":"逐步核对关键变化和结果","basedOn":"本知识点某条 term 原文"},"drills":{"modify":{"prompt":"给原材料，只改变一个条件","solution":"改哪里、原因、结果","basedOn":"对应 term"},"apply":{"prompt":"不同情境下的完整任务，给足输入和验收目标","solution":"参考做法、中间结果和边界样本","basedOn":"对应 term"}}。四个任务使用不同问题，不把改人名、换数字当新题。先按正文作答，若卡住先补讲，再换题重试。反推要区分已知初值和只给终态；问能否唯一还原时说清可以观察哪些信息，不能还原请给两个不同初态得到同一终态的证据。变量覆盖并不能证明数据从内存永久消失。
chapterReview 只给两道四选一，分别检验关键规则与易错边界。格式 {"point":0,"rule":"从对应点 text 逐字引用一句已教规则","prompt":"条件完整的新题","options":["甲","乙","丙","丁"],"answer":0,"steps":["选用的规则","中间过程","结论与一个常见误选的具体错因"]}。answer 是 0–3 的整数；选项本身不带编号。解析只写具体内容或字母 A–D，不能用数字表示选项序号。不要增加第三题。只输出数据，不声称实际运行过代码或已有学生验证。`;

function reject(message, points=[], review=false) {
  throw Object.assign(new Error(message),{code:'MODEL_INVALID_STRUCTURE',
    ...(points.length?{repairKnowledgePoints:points}:{}),...(review?{repairChapterReview:true}:{})});
}
const valid = (s,max,min=1) => typeof s==='string' && s.trim().length>=min && s.length<=max;
const norm = s => s.trim().normalize('NFC').replace(/\r\n/g,'\n');
const kinds=['含义','过程','边界'];

// Narrow, deterministic diagnostics. This is a structural check, not proof
// that a proposed answer is true, or that an arbitrary problem is solvable.
export function exerciseIssue(prompt, solution) {
  if(/(?:永久|彻底|永远)(?:从内存(?:中)?(?:消失|删除)|丢失)|从内存(?:中)?(?:永久|彻底|永远)(?:消失|删除)/.test(solution)
     && !/(?:不能(?:证明|断言|说明)|不代表|并非|不意味着|不一定|不是说|未必)/.test(solution))
    return '请区分变量当前可读的值与物理内存，不要断言旧数据永久消失。';
  if(/(?:反推|还原|恢复).{0,24}(?:初值|初始值|原值)/s.test(prompt) && /(?:无法|不能|不可能|不能够)(?:唯一)?(?:反推|还原|恢复)/.test(solution)) {
    const assignment=prompt.match(/\b(?:int|long|short|byte)\s+([A-Za-z_]\w*)\s*=\s*-?\d+\b/);
    if(assignment && new RegExp(`\\b${assignment[1]}\\s*=\\s*[A-Za-z_]\\w*\\b`).test(prompt)
      && !/(?:只|仅|单)(?:能|凭|用|看|知道|根据|给出|观察)|看不到|未知|不知道/.test(prompt))
      return '题面已经给出初值。若考查终态能否唯一决定初态，须明确隐藏初值、日志和其他副本，说明观察范围。';
  }
  return '';
}

function readPoint(lesson, raw, point, used, explanations) {
  const indices=lesson.sections.flatMap((s,i)=>s.knowledgePoint===point?[i]:[]);
  const anchors=new Map(),quotes=new Set(),roles=new Set();
  const fail=message=>reject(`知识点 ${point}「${lesson.chapterPoints[point]}」：${message}`,[point]);
  if(!indices.length || indices.length>3) fail('需要 1–3 个连续小节。');
  for(const index of indices) {
    const section=lesson.sections[index], input=raw.sections[index];
    if(!Array.isArray(input?.microPoints) || !input.microPoints.length || input.microPoints.length>32)fail('在每小节补上与正文逐字对应的 microPoints。');
    section.microPoints=input.microPoints.map(m=>{
      if(!valid(m?.term,40)||!kinds.includes(m.kind)||!valid(m.quote,160,8)||/[\r\n]/.test(m.quote.trim()))
        fail('microPoints 需要短语 term、含义/过程/边界之一和 8–160 字的单行原句 quote。');
      const term=m.term.trim(),quote=m.quote.trim();
      if(!section.text.includes(quote)||!quote.includes(term))fail(`「${term}」必须出现在本小节 text 引用的原句中。`);
      if(anchors.has(term)||quotes.has(quote))fail('小知识的术语与原句不要重复。');
      anchors.set(term,quote);quotes.add(quote);roles.add(m.kind);
      return {term,kind:m.kind,quote};
    }).sort((a,b)=>section.text.indexOf(a.quote)-section.text.indexOf(b.quote));
    if(index!==indices.at(-1) && (input.drills || input.reasoning || input.selfCheck))fail('自测和练习放在本知识点的最后一节，以免先问后讲。');
  }
  const absent=kinds.filter(role=>!roles.has(role));
  if(absent.length) fail('正文缺少小知识索引：'+absent.join('、')+'。补讲后再关联原句。');
  const last=indices.at(-1), section=lesson.sections[last], input=raw.sections[last];
  if(!section.recap)fail('末段缺少 recap，需说明含义、原因、例子和边界。');
  const requests=[],solutions=[];
  function task(item,name,field='prompt',result='solution') {
    const question=item?.[field],solution=item?.[result],key=item?.basedOn;
    if(!valid(question,3000)||!valid(solution,3000)||norm(question)===norm(solution))fail(name+' 需要不同的题面、做法和结果。');
    if(!valid(key,40)||!anchors.has(key.trim()))fail(name+' 的 basedOn 必须指向该知识点已经讲过的 term。');
    if(used.has(norm(question))||requests.includes(norm(question)))fail(name+' 题面重复，请换题。');
    if(explanations.has(norm(solution))||solutions.includes(norm(solution)))fail(name+' 不能照搬其他题的完整解析。');
    const issue=exerciseIssue(question,solution);if(issue)fail(name+'：'+issue);
    requests.push(norm(question));solutions.push(norm(solution));
    return {[field]:question.trim(),[result]:solution.trim(),basedOn:key.trim()};
  }
  section.selfCheck=task(input.selfCheck,'selfCheck','question','answer');
  section.reasoning=task(input.reasoning,'reasoning','question');
  section.drills={modify:task(input.drills?.modify,'drills.modify'),apply:task(input.drills?.apply,'drills.apply')};
  for(const text of requests)used.add(text);
  for(const text of solutions)explanations.add(text);
}

function reviewChoices(lesson,items,used,explanations){
  const fail=message=>reject(message,[],true);
  if(!Array.isArray(items)||items.length!==2)fail('chapterReview 应恰好为两道四选一。');
  return items.map((q,index)=>{
    const name='章末第'+(index+1)+'题：';
    if(!Number.isInteger(q?.point)||!valid(q.rule,500,8)||!lesson.sections.some(s=>s.knowledgePoint===q.point&&s.text.includes(q.rule.trim())))
      fail(name+'请逐字引用对应知识点正文的一条完整规则。');
    if(!valid(q.prompt,3000)||used.has(norm(q.prompt)))fail(name+'需使用与自测、练习和其他题面不同的新题。');
    used.add(norm(q.prompt));
    if(!Array.isArray(q.options)||q.options.length!==4||q.options.some(s=>!valid(s,600))||new Set(q.options.map(norm)).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3)
      fail(name+'需要四个不同选项及 0–3 的有效答案。');
    if(!Array.isArray(q.steps)||q.steps.length<3||q.steps.length>6||q.steps.some(s=>!valid(s,1000))||new Set(q.steps.map(norm)).size!==q.steps.length)
      fail(name+'至少分三步交代规则、推理与结果。');
    const text=q.steps.map(norm).join('');
    if(explanations.has(text))fail(name+'不能复用其他题的整段解析。');
    const issue=exerciseIssue(q.prompt,text);if(issue)fail(name+issue);
    if(/选项\s*[0-3](?![\d.])/.test(text))fail(name+'请用选项内容或字母 A–D 表示选项，不要写数字序号。');
    for(const match of text.matchAll(/(?:正确(?:选项|答案)(?:是|为|：)|故选|所以选)\s*([ABCD])(?![a-z])/gi)) {
      if(match[1].toUpperCase()!=='ABCD'[q.answer])fail(name+'答案字母与 answer 不一致。');
    }
    explanations.add(text);
    return {point:q.point,rule:q.rule.trim(),prompt:q.prompt.trim(),steps:q.steps.map(s=>s.trim()),options:q.options.map(s=>s.trim()),answer:q.answer};
  });
}

export function attachCourseFramework(lesson,raw) {
  if(lesson.sections.some((s,i)=>i>0 && s.knowledgePoint<lesson.sections[i-1].knowledgePoint))
    reject('sections 需要按知识点索引顺序连续排列。');
  const used=new Set(lesson.questions.map(q=>norm(q.question))), explanations=new Set();
  const missing=[],errors=[];
  for(const i of lesson.chapterPoints.keys()) {
    try{readPoint(lesson,raw,i,used,explanations);}catch(e){
      if(!e.repairKnowledgePoints)throw e;
      missing.push(i);errors.push(e.message);
    }
  }
  let review=false;
  try{lesson.chapterReview=reviewChoices(lesson,raw.chapterReview,used,explanations);}catch(e){
    if(!e.repairChapterReview)throw e;
    review=true;errors.push(e.message);
  }
  if(errors.length)reject(errors.join(' '),missing,review);
  lesson.courseFramework=courseFramework;
}

// Curated topic labels only: never use a test, a solution or a learner record as retrieval input.
const topics = {
  J01:'标准输出 输出语句 第一个程序 println print javac JVM 字节码',
  J05:'局部变量 变量声明 变量初始化 变量作用域 局部作用域 确定赋值',
  J06:'字符串拼接 字符串连接 拼接字符串 连接符',
  J07:'赋值 变量交换 交换变量 交换两个整数 更新变量 assignment swap',
  J08:'整除 取余 求余 余数 自增 自减',
  'J03-1':'浮点 精度损失 float double', 'J03-2':'整数溢出 运算提升 类型提升 整数运算 整数除法', 'J03-3':'截断 向零取整 浮点转整数 强制类型转换',
  'J04-1':'Scanner hasNextInt nextInt', 'J04-2':'parseInt 整数解析 数字转换', 'J04-3':'nextLine 混合读行 读行与读词',
  'J05-1':'if 条件分支 条件语句', 'J05-2':'else 多分支 短路逻辑 短路求值', 'J05-3':'switch 穿透 case',
  'J06-1':'while do-while 循环条件 哨兵值', 'J06-2':'for 循环变量 计数循环 continue break', 'J06-3':'嵌套循环 循环嵌套 双重循环',
  'J07-1':'方法返回值 返回值 return', 'J07-2':'重载 overload overloading', 'J07-3':'递归 可变参数 recursion varargs',
  'J08-1':'数组下标 数组长度 一维数组 数组越界', 'J08-2':'二维数组 多维数组', 'J08-3':'浅拷贝 深拷贝 浅复制 数组复制 Arrays 二分查找 binarySearch 插入排序',
  'J09-1':'substring 字符串截取 截取字符串', 'J09-2':'StringBuilder append 字符串构建', 'J09-3':'码点 代码点 代理对 UTF-16 字符串长度 codePointAt',
  'J10-1':'创建对象 实例化 类与对象 对象引用', 'J10-2':'构造方法 构造器 this constructor', 'J10-3':'传参 值传递 引用传递 参数传递 对象别名',
  'J11-1':'封装 setter getter 防御性复制', 'J11-2':'访问控制 访问权限 包可见性 private protected', 'J11-3':'静态成员 静态字段 类变量 static',
  'J12-1':'初始化顺序 构造链 类继承 父类构造', 'J12-2':'多态 重写 覆写 override overriding 动态分派', 'J12-3':'equals hashCode 哈希契约',
  'J13-1':'抽象类 抽象方法 abstract', 'J13-2':'接口设计 面向接口 接口实现 实现接口 implements interface', 'J13-3':'默认方法 接口冲突',
  'J14-1':'枚举 enum', 'J14-2':'内部类 匿名类 嵌套类', 'J14-3':'record sealed 记录类 密封类 不可变对象',
  'J15-1':'finally catch 异常捕获', 'J15-2':'throws throw 受检异常 检查型异常', 'J15-3':'资源关闭 自动关闭 压制异常 附带异常 try-with-resources AutoCloseable',
  'J16-1':'泛型 不变性 泛型擦除 generics', 'J16-2':'类型上界 类型参数上界 有界类型', 'J16-3':'通配符 PECS wildcard wildcards',
  'J17-1':'ArrayList LinkedList List Set Map HashSet HashMap Collection 扩容 集合框架 链表', 'J17-2':'迭代器 遍历删除 Iterator Deque ArrayDeque 先进先出', 'J17-3':'Comparator Comparable 比较器 TreeSet 二叉树',
  'J18-1':'装箱 拆箱 包装类 包装类型 autoboxing unboxing', 'J18-2':'Random 随机数 随机种子', 'J18-3':'BigDecimal BigInteger RoundingMode 舍入 精确小数',
  'J19-1':'时区 Instant LocalDate LocalTime ZonedDateTime', 'J19-2':'Duration Period 夏令时 严格日期 日期解析 DateTimeFormatter', 'J19-3':'正则表达式 Matcher Pattern regex 表达式解析',
  'J20-1':'字符编码 UTF-8 编解码 字符集', 'J20-2':'readLine 逐行读取 读写文本 BufferedReader BufferedWriter', 'J20-3':'ByteBuffer 字节缓冲区 NIO 文件路径 XML',
  'J21-1':'lambda 变量捕获 函数式接口 方法引用 Supplier Predicate', 'J21-2':'Stream 流式处理 流水线 筛选与映射 flatMap', 'J21-3':'groupingBy 分组求和 Optional orElseGet orElse 并行归约',
  'J22-1':'线程启动 线程中断 等待线程 Thread.join', 'J22-2':'volatile 可见性 happens-before', 'J22-3':'synchronized 互斥 监视器 同步块',
  'J23-1':'线程池 ExecutorService ThreadLocal', 'J23-2':'原子操作 原子类 阻塞队列 ReentrantLock AtomicInteger', 'J23-3':'虚拟线程 CompletableFuture',
  'J24-1':'TCP 粘包 套接字 ServerSocket', 'J24-2':'UDP 数据报 DatagramPacket', 'J24-3':'HttpClient HttpResponse HTTP请求',
  'J25-1':'任务校验 任务建模', 'J25-2':'编号分配 分配编号 自增编号', 'J25-3':'任务状态更新 更新任务 任务改名', 'J25-4':'命令解析 解析命令', 'J25-5':'读档 存档校验 文件校验',
  'J25-6':'原子替换 ATOMIC_MOVE', 'J25-7':'测试用例 边界测试 变异测试', 'J25-8':'工作目录 相对路径 JAR',
  'J26-1':'注解 Retention Inherited getAnnotation', 'J26-2':'反射 getMethod getDeclaredMethod invoke reflection', 'J27-1':'模式匹配 模式switch switch模式 类型模式 when 守卫条件',
};
function language(s='') {
  const java=/(?:^|[^a-z0-9_$])(?:java(?:\s*se)?|jdk)\s*(?:\d+(?:\.\d+)*)?(?![a-z0-9_$])/i.test(s.replace(/java\s+script/gi,'JavaScript'));
  const other=/(?:^|[^a-z0-9_$])(?:java\s*script|js|typescript|ts|python|kotlin|golang|rust|php|ruby|c#|c\+\+)\d*(?![a-z0-9_$])/i.test(s);
  return java && !other ? 'java' : other ? (java?'mixed':'other') : '';
}
function matches(label, text, words) {
  return /^[a-z0-9.-]+$/i.test(label) ? words.has(label.toLowerCase()) : text.includes(label);
}
// Keep the searchable index tied to the actual course rather than maintaining
// a second list of headings by hand. Only names & lesson IDs are indexed here.
const compactName = s => s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
const directory = javaDirectory.flatMap(stage => stage.chapters.flatMap(chapter => chapter.lessons));
const catalog = directory.map(({id,title}) => ({
  id, title:compactName(title), aliases:(topics[id] || '').toLowerCase().split(' ').filter(Boolean),
  names:javaKnowledge[id].map(([heading,term]) => ({heading:compactName(heading), name:compactName(term),term})),
}));
// Only use distinctive, whole Java identifiers from reading paragraphs as a
// fallback. Avoid e.g. MapReduce matching Map or matching words from solutions.
const identifiers = new Map();
for(const [id,entries] of Object.entries(javaKnowledge)) {
  for(const [,term,detail] of entries) {
    for(const key of detail.match(/[A-Za-z_$][A-Za-z0-9_$]*/g) || []) {
      if(key.length<5 || !/[a-z][A-Z]/.test(key))continue;
      const name=key.toLowerCase();
      if(!identifiers.has(name))identifiers.set(name,new Map());
      identifiers.get(name).set(id,term);
    }
  }
}
function candidates(text,version) {
  const compact=compactName(text);
  if(!compact)return [];
  const words=new Set(text.toLowerCase().match(/[a-z0-9_$]+(?:-[a-z0-9_$]+)*/g));
  if(/\bthread\.join\b/i.test(text))words.add('thread.join');
  const identifiersByLesson=new Map();
  for(const word of words){
    const references=identifiers.get(word);
    if(references && references.size<=3)for(const [id,term] of references)identifiersByLesson.set(id,term);
  }
  const found=[];
  // Short headings (e.g. 方法) are useful as exact lookups but make very
  // noisy substring matches. For identifiers, respect the original boundaries.
  const named = name => name===compact ? 100 : name.length>=4 && matches(name,compact,words) ? 20+Math.min(24,name.length) : 0;
  for(const {id,title,aliases,names} of catalog) {
    if(version && version<21 && ['J23-3','J27-1'].includes(id))continue;
    if(version && version<17 && id==='J14-3')continue;
    const hits=aliases.filter(tag=>matches(tag,compact,words));
    let score=Math.max(0,...hits.map(tag=>tag===compact?50:/^[a-z0-9_$.-]+$/i.test(tag)?7:tag.length*2))+hits.length;
    const titleScore=named(title);
    let rank=0,preferred;
    for(const {heading,name,term} of names) {
      const direct=named(name), headingRank=named(heading);
      const weight=Math.max(direct ? direct+2 : 0,headingRank);
      if(weight>rank){rank=weight;preferred=term;}
    }
    score=Math.max(score,titleScore,rank);
    const api=identifiersByLesson.get(id);
    if(api && !rank) {preferred=api;score=Math.max(score,5);}
    if(!score)continue;
    if(score<100 && id==='J17-1' && /\b(?:stream|flatmap|filter)\b|流式|流水线/i.test(text) && !/\b(?:list|set|hashmap|hashset)\b/i.test(text))continue;
    if(score<100 && id==='J05-3' && /模式|\bwhen\b/i.test(text)) continue;
    found.push({id,score,text,hits,preferred:preferred?[preferred]:[]});
  }
  const exact=found.filter(item=>item.score>=100);
  return (exact.length?exact:found).sort((a,b)=>b.score-a.score);
}
export function javaMechanisms({plan,currentStep,path}) {
  const title=String(currentStep?.title||''),planTitle=String(plan?.title||'');
  const trail=Array.isArray(path)?path.map(node=>typeof node==='string'?node:node?.label || ''):[];
  const hints=[title,planTitle,...trail.reverse()];
  const subject=hints.map(language).find(Boolean);
  if(language(title)==='other'||language(title)==='mixed')return;
  const version=Number(hints.join(' ').match(/(?:java(?:\s*se)?|jdk)\s*(\d+)/i)?.[1]);
  const points=Array.isArray(currentStep?.knowledgePoints)?currentStep.knowledgePoints.slice(0,12):[];
  // Reserve a first hit for every point, then spend the remaining space on
  // alternative matches. A long first topic must not crowd out later ones.
  const batches=[...points,title].map(text=>{
    if(typeof text!=='string'||(language(text)||subject)!=='java')return [];
    return candidates(text,version).slice(0,3);
  });
  // E.g. 默认值 can be a field initializer or an annotation element. An
  // explicitly named chapter can disambiguate it; without context keep both.
  const lead=batches.at(-1)[0];
  if(lead && lead.score>(batches.at(-1)[1]?.score || 0)){
    for(const batch of batches.slice(0,-1)) {
      if(batch.length<2 || batch[0].score<100)continue;
      const known=batch.find(item=>item.id===lead.id && item.score===batch[0].score);
      if(known)batch.splice(0,batch.length,known);
    }
  }
  const chosen=new Map();
  for(let rank=0;rank<3;rank++)for(const batch of batches){
    const item=batch[rank];
    if(!item)continue;
    const known=chosen.get(item.id);
    if(known){known.text+=' '+item.text;known.preferred.push(...item.preferred);}
    else if(chosen.size<Math.max(4,points.length+2))chosen.set(item.id,{...item});
  }
  const notes=[];
  for(const {id,text,hits,preferred} of chosen.values()){
    const [title,principle]=javaReasoning[id];
    const words=text.toLowerCase().match(/[a-z0-9_$-]+|[\u4e00-\u9fff]{2,}/g)||[];
    const terms=[...new Set([...hits,...words,...words.flatMap(s=>Array.from({length:Math.max(0,s.length-1)},(_,i)=>s.slice(i,i+2)))])];
    const relevance=([anchor,term,detail])=>terms.reduce((score,t)=>score+(term.toLowerCase().includes(t)?8:anchor.toLowerCase().includes(t)?3:detail.toLowerCase().includes(t)?1:0),0);
    // Cover named concepts before spending the three-detail budget on nearby examples.
    const priority=term=>preferred.includes(term)?preferred.indexOf(term):preferred.length;
    const details=[...javaKnowledge[id]].sort((a,b)=>priority(a[1])-priority(b[1]) || relevance(b)-relevance(a))
      .slice(0,3).map(([,term,detail])=>({term,detail}));
    notes.push({id,title,principle,details});
  }
  return notes.length ? notes : undefined;
}
