// Build the reference versions only. projectStart always prefers the learner's snapshot.
import {projectStart} from './project-history.js';
export {restoreProject,checkpoint,projectHistory} from './project-history.js';
export const journey = new Map();
export const projectBase = projectStart(journey);
const parts = new Map();
function keep(name,source) { parts.set(name,source); }
const tryAgain = {
  7:'换成 2 分钟和 6 分钟，应合计 8。再试空数组，应返回 0。',
  'focus-return-path':'把目标改为 9，实际时长为 2 和 3，应该还差 4。',
  8:'再创建一条练习任务。阅读完成时，这条新任务仍应该是 false。',
  9:'试两项都没做和空数组，分别应得到“甲、乙”和空字符串。',
  10:'再试 "0"、"-1" 和 "Infinity"，只有第一个能交回数字。',
  'focus-loop-bindings':'试着在循环结束后再点按钮。只放一个任务时，它应该读到第一个标题。',
  'focus-object-copy':'把副本第一条的 minutes 改为 0。检查原数组里那一项的时长有没有跟着变。',
  36:'试着在空清单上加“ 乙 ”。原清单仍为空，新清单的标题是乙，下一编号为 2。',
  37:'加两条同名任务，只完成第二条。删除第一条后，剩下的仍应是已完成的 2 号。',
  38:'加三项，只完成第二项，未完成列表应是 1 和 3，总进度 33%。再完成第一项，应为 67%。',
  39:'试两条编号相同的记录，再试 done 是文字 "false"。这两份存档都应该被拒绝。',
  40:'分别试同名任务、三项完成两项、空清单和错误存档。检查编号、67% 的进度、剩余数和恢复结果。'
};
function step(key,title,goal,why,skills,demo,output,check='') {
  const id = 'javascript-' + key;
  const requirements = skills.split(' ').map(skill=>({any:skill.split('/'),message:'请在程序中用到 '+skill.replaceAll('/',' 或 ')+'。'}));
  const description = (parts.size && key !== 7 ? '保留前面的函数，在 // 试跑 上方改代码，下方换成本次例子。\n' : '') + goal;
  const answer = [...parts.values(),parts.size ? '// 试跑\n'+demo : demo].join('\n\n')+'\n';
  const retry = tryAgain[key] || (check && check.length < 86 && !check.includes('=>') ? '试着让这条检查得到 true：\n'+check : '逐行对照本次输出，找出第一个不同的值：\n'+output);
  const extraCheck = check ? `\n;{\n  if (!(${check})) throw new Error(${JSON.stringify('换一组数据后结果不符：'+(tryAgain[key] || why))});\n}\n` : '';
  journey.set(id,{id,title,description,answer,track:'journey',requirements,stdin:'',target:output+'\n',explanation:why,extraCheck,
    retry,hints:[why,'对照本课的写法：'+skills.replaceAll(' ','、')+'。先单独试算，再接回清单。',retry]});
}

// 1–10: a paper plan becomes a list of study sessions.
let demo = `console.log("我的学习清单");
console.log(10 + 5);`;
const plan = s => '我的学习清单\n'+s;
step(1,'写下今天的计划','以后这份清单能在网页上添加、勾选和保存任务。今天只用两次 console.log：先显示“我的学习清单”，再算出阅读 10 分钟加练习 5 分钟的总时长。','第一行是文字，要加引号。第二行要让电脑做加法。','log +',demo,plan('15'));
demo = demo.split('\n')[0]+`\nlet minutes = 10;
minutes = minutes + 5;
console.log(minutes);`;
step(2,'给阅读加时','保留标题。把第二行的算式拆开：用 let 给 minutes 记下 10，追加 5 后再打印这个变量。','等号右边先读出旧的 10，算完才把 15 写回去。','let minutes +',demo,plan('15'),'minutes === 15');
demo=demo.split('\n')[0]+`\nconst task = { title: "阅读", minutes: 10 };
task.minutes += 5;
console.log(task.title);
console.log(task.minutes);`;
step('focus-const-object','把名称和时长放在一起','保留清单标题。把单独的分钟数换成 const task，里面放 title（阅读）和 minutes（10）。只给 minutes 加 5，然后分两行显示名称和时长。','像给计划表中的同一行改一个格子：task 仍指向原来的记录。','const task minutes',demo,plan('阅读\n15'),'task.title === "阅读" && task.minutes === 15');
demo=demo.slice(0,demo.indexOf('console.log(task'))+'console.log(`${task.title}：${task.minutes} 分钟`);';
step(3,'把一条计划排成一行','保留加时和标题。把最后两次输出合并为一个模板字符串，从 task 取名称和时长，中间用中文冒号。','反引号里面，把会变化的部分分别放在 ${} 里。','` title minutes',demo,plan('阅读：15 分钟'));
demo=demo.replace('task.minutes += 5;',`const extra = "05";
task.minutes += Number(extra);`);
step('focus-text-and-number','读懂输入框里的 05','现在加练时长来自输入框。先用 extra 保存文字 "05"，转成数字再加到 task.minutes。保留原来的两行输出。','直接把 10 和文字 05 相加会拼成 1005，先转成数字才是 15。','Number extra',demo,plan('阅读：15 分钟'),'extra === "05" && task.minutes === 15');
demo+=`\nif (task.minutes === 15) console.log("刚好达标");
else console.log("时长有变化");`;
step(4,'标出刚好达标的计划','在计划下面加一个判断：时长严格等于数字 15 就显示“刚好达标”，其他情况显示“时长有变化”。','试着把加练改为 6，再改回来；两个分支只会走一个。','if === else',demo,plan('阅读：15 分钟\n刚好达标'));
demo=demo.split('if (')[0]+`const pause = 0;
console.log(pause || 5);
console.log(pause ?? 5);`;
step('focus-falsy-nullish','让休息零分钟也算数','撤下达标判断，保留上面的计划。用 pause 记录休息 0 分钟，分别用 || 和 ?? 尝试补默认值 5，各输出一行。','0 表示不休息，只有没填才应该补 5。看看哪一行保住了 0。','?? ||',demo,plan('阅读：15 分钟\n5\n0'));
const heading='console.log("我的学习清单");\n';
demo=demo.split('const pause')[0]+`let total = 0;
for (let i = 0; i < 3; i++) total += task.minutes;
console.log(total);`;
step(5,'安排三轮阅读','把两行休息试算换成累计：total 从 0 开始，for 循环三次，每轮累加 task.minutes。只在循环结束后追加总时长。','i 取 0、1、2，对应三轮，不要把总数放到循环里面清零。','for total',demo,plan('阅读：15 分钟\n45'),'total === 45');
demo=heading+`const times = [15, 10, 5];
let total = 0;
for (const n of times) total += n;
console.log(total);`;
step(6,'每一轮可以不同','保留清单标题，把三轮相同的计划改成 times 数组，依次是 15、10、5。用 for…of 逐项累计，标题下只显示总分钟数。','每轮拿到的是一个时长，不是它在数组中的位置。','for of times',demo,plan('30'),'times.length === 3 && total === 30');
demo+=`\nconst draft = times.slice();
draft.push(8);
console.log(draft.length);
console.log(times.length);`;
step('focus-array-mutation','试加一轮，保留原计划','保留总时长。用 slice 复制 times 到 draft，再向草稿追加 8 分钟。最后分别显示草稿和原计划的轮数。','只给同一份清单起两个名字，往其中一份添加时另一份也会变。','slice push',demo,plan('30\n4\n3'),'draft[3] === 8 && times.length === 3');

// 11–19: reuse small functions. The tail is a replaceable demonstration, not a second library.
keep('total',`function total(times) {
  let sum = 0;
  for (const n of times) sum += n;
  return sum;
}`);
step(7,'让清单自己合计','把上一版的累计循环移进 total(times)，用 return 交回总分钟数。撤下草稿演示。在函数后另起一行写注释 // 试跑，之后把样例放在这行下面。先打印标题和 total([15, 10, 5])。','函数只算数，交给调用者决定怎么显示。','function return for',heading+'console.log(total([15, 10, 5]));',plan('30'),'total([2, 6]) === 8 && total([]) === 0');
keep('left',`function left(goal, times) {
  return goal - total(times);
}`);
step('focus-return-path','还差几分钟','新增 left(goal, times)，用目标减去 total 的返回值。试跑改成只打印 left(40, [15, 10, 5])，以后只输出当次结果。','打印的 30 不能拿去做减法，return 交回的 30 才能接着算。','left return -','console.log(left(40, [15, 10, 5]));','10','left(9,[2,3]) === 4');
keep('task',`function makeTask(title, minutes) {
  return { title, minutes, done: false };
}`);
step(8,'给每件事加一个完成标记','新增 makeTask(title, minutes)，返回含 title、minutes 和 done 的对象（同名字段 title: title 可以简写为 title），初始 done 为 false。用它创建“阅读”15 分钟，把 done 改为 true，分行显示标题和状态。','新任务默认还没做；完成时只改 done，标题和分钟数不用重写。','makeTask done',`const item = makeTask("阅读", 15);
item.done = true;
console.log(item.title);
console.log(item.done);`,'阅读\ntrue','makeTask("练习", 8).minutes === 8 && makeTask("练习", 8).done === false');
keep('titles',`const titleOf = task => task.title;`);
const pair=`const tasks = [makeTask("阅读", 15), makeTask("练习", 10)];`;
step('focus-pass-function','只拿出任务名','新增箭头函数 titleOf，接收一条任务并交回 title。用 makeTask 建立阅读 15、练习 10 两项，把 titleOf 交给 map，再用 .join("、") 把标题连成一行。','传 titleOf 时交出的是函数，map 会把每一条任务分别传给它。','=> map',pair+'\nconsole.log(tasks.map(titleOf).join("、"));','阅读、练习','titleOf(makeTask("复习", 1)) === "复习"');
keep('open',`function openTitles(tasks) {
  return tasks.filter(t => !t.done).map(titleOf).join("、");
}`);
step(9,'只看今天还没做的事','新增 openTitles(tasks)：先挑出没完成的，再借用 titleOf，用顿号连成文字。把上一版的阅读标为完成，输出剩余标题。','如果先拿出标题，就只剩文字，无法再看 done。','filter map join',pair+'\ntasks[0].done = true;\nconsole.log(openTitles(tasks));','练习','openTitles([makeTask("甲",1),makeTask("乙",2)]) === "甲、乙" && openTitles([]) === ""');
keep('minutes',`function readMinutes(text) {
  const n = Number(text);
  if (Number.isFinite(n) && n >= 0) return n;
  return null;
}`);
step(10,'把时长转换和判断放在一起','新增 readMinutes(text)，这次假定输入非空。用 Number 转换，有限且非负才返回数值，否则返回 null。分行试 "05" 和 "五"。','先转换，再问能不能参与计算。0 也是合法时长。','Number isFinite','console.log(readMinutes("05"));\nconsole.log(readMinutes("五"));','5\nnull','readMinutes("0") === 0 && readMinutes("-1") === null && readMinutes("Infinity") === null');
keep('limit',`function limit(config) {
  return config?.minutes ?? 30;
}`);
step(11,'没有设置时用半小时','新增 limit(config)，可选读取 minutes，缺失时用 30。分行试不传参数和传 {minutes: 0}。','?. 让没有配置的情况也能读完，?? 再处理空缺。','?. ??','console.log(limit());\nconsole.log(limit({minutes: 0}));','30\n0','limit(null) === 30 && limit({minutes: 8}) === 8');
step(12,'只临时预览周末计划','先用 let goal = limit() 设日常目标。在一对大括号内重新声明同名 goal，传入周末配置 60 分钟并打印。出块后再打印日常值。','块内重新声明一个名字，块外的 30 就不会被周末计划覆盖。','let goal',`let goal = limit();
{
  let goal = limit({minutes: 60});
  console.log(goal);
}
console.log(goal);`,'60\n30','goal === 30');
keep('readers',`function readers(tasks) {
  const list = [];
  for (let i = 0; i < tasks.length; i++) list.push(() => tasks[i].title);
  return list;
}`);
step('focus-loop-bindings','让每个按钮记住自己的标题','新增 readers(tasks)，用 for 循环的 let i 为每一项保存一个无参数函数（写成 () => 表达式），调用时才读标题。返回这些函数。用阅读、练习两项，先调用第二个，再调用第一个。','把 i 写在 for 的开头，每一轮才有各自的编号。','for let push',pair+'\nconst buttons = readers(tasks);\nconsole.log(buttons[1]());\nconsole.log(buttons[0]());','练习\n阅读','readers([{title:"新任务"}])[0]() === "新任务"');

// 20–28: independent lists, totals and previews.
keep('estimate',`const estimate = (rounds = 1, ...times) => rounds * total(times);`);
step(13,'一次安排多轮计划','新增箭头函数 estimate(rounds = 1, ...times)，把所有时长交给 total，再乘轮数。分别试两轮各 15、10 分钟，以及不传任何参数。','第一个数表示轮数，剩余参数已经组成数组，可以直接交给 total。','... =>','console.log(estimate(2, 15, 10));\nconsole.log(estimate());','50\n0','estimate(undefined, 3, 4) === 7 && estimate(3, 4) === 12');
keep('sequence',`function sequence(start = 1) {
  let next = start;
  return () => {
    const id = next;
    next += 1;
    return id;
  };
}`);
step(14,'给两张清单分别发号','新增 sequence(start = 1)，返回一个发号函数。每次调用先交出当前编号，再加 1。创建 a 和 b 两个发号器，按 a、a、b 的顺序各打印一个编号。','同一张清单要一直用同一个发号器，另建一张才重新从 1 开始。','sequence =>',`const a = sequence(), b = sequence();
console.log(a());
console.log(a());
console.log(b());`,'1\n2\n1','sequence(7)() === 7');
keep('board',`function board(title) {
  return {title, name() { return this.title; }};
}`);
step(15,'给清单做一个标题按钮','新增 board(title)，返回有 title 和 name() 方法的对象。方法从 this 读标题。把“本周计划”的 name 绑定到原对象后单独调用，打印结果。','bind 记住的是哪一张清单，读取标题发生在调用时。','this bind',`const week = board("本周计划");
const show = week.name.bind(week);
console.log(show());`,'本周计划','board("周日").name() === "周日"');
keep('bind',`function bindName(list) {
  return list.name.bind(list);
}`);
step('focus-method-binding','改名以后按钮也要更新','把绑定动作放进 bindName(list)，返回绑定后的函数。创建“本周计划”，先保存按钮，再改名为“周五复习”。分别打印直接调用和按钮调用的结果。','如果保存的是第一次调用的文字，改名后就还会看到旧标题。','bind bindName',`const week = board("本周计划");
const show = bindName(week);
week.title = "周五复习";
console.log(week.name());
console.log(show());`,'周五复习\n周五复习','bindName(board("月计划"))() === "月计划"');
keep('sum',`function minutesOf(tasks) {
  return tasks.map(t => t.minutes).reduce((sum, n) => sum + n);
}`);
step(16,'直接合计整张清单','新增 minutesOf(tasks)，先用 map 从任务对象取出时长，再用 reduce 累加。这一版只考虑非空数组。打印阅读 15、练习 10 的合计。','先把两条记录变成 [15, 10]，第二步才是两个数相加。','map reduce',pair+'\nconsole.log(minutesOf(tasks));','25','minutesOf([makeTask("甲", 7),makeTask("乙", 8)]) === 15');
keep('sum',parts.get('sum').replace('sum + n)','sum + n, 0)'));
step('focus-reduce-initial','还没加任务时也能打开','只改 minutesOf 里的 reduce，给累计值一个起点。保留上次的 25，再打印空清单的总分钟数。','空数组没有第一项可以借用，直接从 0 起算就有了答案。','reduce',pair+'\nconsole.log(minutesOf(tasks));\nconsole.log(minutesOf([]));','25\n0','minutesOf([]) === 0 && minutesOf([makeTask("甲", 3)]) === 3');
keep('inspect',`function inspect(tasks) {
  return {first: tasks.find(t => !t.done)?.title,
    any: tasks.some(t => t.done), all: tasks.every(t => t.done)};
}`);
step(17,'找到下一件该做的事','新增 inspect(tasks)，返回 first（首个未完成的标题，找不到为 undefined）、any（是否有已完成）、all（是否全部完成）。把阅读标为完成，依次打印三个字段。','find 找到的是一条记录，some 和 every 才直接回答是或否。','find some every',pair+`\ntasks[0].done = true;
const info = inspect(tasks);
console.log(info.first);
console.log(info.any);
console.log(info.all);`,'练习\ntrue\nfalse','inspect([]).first === undefined && inspect([]).all && !inspect([]).any');
keep('sort',`function shortest(tasks) {
  return tasks.slice().sort((a, b) => a.minutes - b.minutes);
}`);
step(18,'先做最短的任务','新增 shortest(tasks)，在副本上按分钟数从小到大排序，返回新数组。输入阅读 15、练习 2，用 openTitles 分别打印排序后和原来的顺序。','比较 15 和 2 要比数值。先复制数组，排序就不会打乱原来的计划。','sort slice/...',pair.replace('10','2')+'\nconsole.log(openTitles(shortest(tasks)));\nconsole.log(openTitles(tasks));','练习、阅读\n阅读、练习','shortest([makeTask("甲", 10),makeTask("乙", 3)])[0].title === "乙"');
keep('copy',`function copyTasks(tasks) {
  return tasks.map(t => ({...t}));
}`);
step('focus-object-copy','在草稿中改时间','新增 copyTasks(tasks)，用 map 和展开语法为每一项建一个新对象。把阅读 15、练习 10 复制后，把草稿中阅读改成 5 分钟。分行打印草稿和原清单的总时长。','只复制数组，里面的任务对象还是同一份。要改的是时长，所以还要把装时长的对象复制出来。','map ...',pair+'\nconst draft = copyTasks(tasks);\ndraft[0].minutes = 5;\nconsole.log(minutesOf(draft));\nconsole.log(minutesOf(tasks));','15\n25','(() => {const a=[makeTask("甲", 1)]; const b=copyTasks(a); return a[0] !== b[0] && b[0].minutes === 1;})()');

// 29–38: title rules, storage shape, and an iterable list.
keep('title',String.raw`function validTitle(value) {
  if (typeof value !== "string") return false;
  const s = value.trim();
  return s.length > 0 && s.length <= 80 && !/[\u0000-\u001f\u007f]/.test(s);
}`);
step(19,'挡住空标题和换行','新增 validTitle(value)。只接受文字，trim 后长度为 1 到 80，且中间没有控制字符。用 /[\\u0000-\\u001f\\u007f]/.test(s) 检查这些字符。依次试“ 阅读 ”、空格、甲乙中间有换行。','先看是不是文字，再去两端空白。正则找到的是要排除的字符，所以最后把结果取反。','trim test',`console.log(validTitle(" 阅读 "));
console.log(validTitle(" "));
console.log(validTitle("甲\\n乙"));`,'true\nfalse\nfalse','!validTitle(1) && validTitle("a".repeat(80)) && !validTitle("a".repeat(81))');
keep('names',`function countNames(tasks) {
  const names = tasks.map(titleOf);
  const counts = new Map();
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  return {counts, size: new Set(names).size};
}`);
step(20,'同名的两件事也要保留','新增 countNames(tasks)，用 Map 按标题计次，用 Set 数不同标题，返回 {counts, size}。给阅读、练习再加一次阅读，打印阅读次数和不同标题数。','两次阅读可以是两件事。去重只用来数名称，清单仍有三行。','Map Set',pair+'\ntasks.push(makeTask("阅读", 8));\nconst info = countNames(tasks);\nconsole.log(info.counts.get("阅读"));\nconsole.log(info.size);','2\n2','countNames([]).size === 0 && countNames([makeTask("甲",1)]).counts.get("甲") === 1');
keep('valid',`function validTask(t) {
  return typeof t?.done === "boolean" && validTitle(t.title);
}`);
step(21,'读入一条保存的任务','新增 validTask(t)，检查 done 是布尔值且标题通过 validTitle。用 JSON.parse 分别读入标题为“阅读”、done 为 false 和文字 "false" 的两条记录，分行打印判断结果。','能从 JSON 读出来，只说明标点和引号符合格式。读出的文字 false 仍是文字。','JSON.parse typeof',`console.log(validTask(JSON.parse('{"title":"阅读","done":false}')));
console.log(validTask(JSON.parse('{"title":"阅读","done":"false"}')));`,'true\nfalse','!validTask(null) && !validTask({title:" ",done:true})');
keep('valid',`function validTask(t) {
  return t !== null && typeof t === "object" && !Array.isArray(t) &&
    typeof t.done === "boolean" && validTitle(t.title) && t.title === t.title.trim() &&
    Number.isSafeInteger(t.id) && t.id > 0;
}`);
step('focus-json-boundary','给存档补上编号检查','升级 validTask：只收非空、非数组的对象。保留原检查，要求标题已经去掉两端空白，id 是正安全整数（Number.isSafeInteger）。用 id 为 1 的有效记录、null、文字编号 "1" 依次验证。','输入时可以帮人清理空格，存档里则应该已经是整理好的标题。数字 1 和文字 1 不能混用。','isSafeInteger isArray',`const t = {id: 1, title: "阅读", done: false};
console.log(validTask(t));
console.log(validTask(null));
console.log(validTask({...t, id: "1"}));`,'true\nfalse\nfalse','!validTask({id:0,title:"甲",done:false}) && !validTask({id:1,title:" 甲",done:true})');
keep('plain',`function plain(task) {
  const {id, title, done} = task;
  return {id, title, done};
}`);
step(22,'只保存网页需要的字段','新增 plain(task)，用解构取 id、title、done，返回只含这三项的新记录。给阅读任务加上临时字段 color，用 Object.hasOwn 分别检查副本的 title 和 color。','只取约定好的字段。颜色属于界面，关掉页面再打开时不需要恢复它。','plain Object.hasOwn',`const row = plain({...makeTask("阅读", 15), id: 1, color: "蓝"});
console.log(Object.hasOwn(row, "title"));
console.log(Object.hasOwn(row, "color"));`,'true\nfalse','JSON.stringify(plain({id:5,title:"乙",done:false,extra:7})) !== undefined && Object.keys(plain({id:5,title:"乙",done:false,extra:7})).length === 3');
keep('label',`function label(task) {
  const row = Object.create({name() { return this.id + ". " + this.title; }});
  return Object.assign(row, plain(task));
}`);
step(23,'让记录借用显示方法','新增 label(task)。用 Object.create 创建一个从原型获得 name() 的对象，再用 Object.assign(row, plain(task)) 放入自己的字段。方法返回“编号. 标题”。打印编号 2 的练习标签，再检查 name 是否是自有属性。','找 name 时会沿原型向上看，执行方法时 this 却是这条记录。','Object.create this',`const row = label({id: 2, title: "练习", done: false});
console.log(row.name());
console.log(Object.hasOwn(row, "name"));`,'2. 练习\nfalse','label({id:7,title:"甲",done:false}).name() === "7. 甲"');
keep('list',`class List {
  constructor(tasks) { this.tasks = tasks; }
  titles() { return this.tasks.map(titleOf).join("、"); }
}
class OpenList extends List {
  titles() { return openTitles(this.tasks); }
}`);
step(24,'同一份数据，两种视图','新增 List 类，构造时保存 tasks，titles() 用顿号拼出全部标题。OpenList 继承它，只把 titles() 改为调用 openTitles。完成阅读后，分别打印全部和未完成视图。','两种视图共用同一批记录，差别只在展示哪些标题。','class extends',pair+'\ntasks[0].done = true;\nconsole.log(new List(tasks).titles());\nconsole.log(new OpenList(tasks).titles());','阅读、练习\n练习','new OpenList([]).titles() === ""');
keep('checked',`function checkedTitle(value) {
  if (!validTitle(value)) throw new Error("请填写有效标题");
  return value.trim();
}`);
step(25,'提交失败时说明原因','新增 checkedTitle(value)：调用 validTitle，无效就抛出 Error("请填写有效标题")，有效则交回清理后的文字。用空格试跑，在 catch 里显示错误消息，finally 显示“检查结束”。','校验函数决定哪里有问题，调用它的地方决定怎样提示用户。','throw catch finally',`try { checkedTitle(" "); }
catch (error) { console.log(error.message); }
finally { console.log("检查结束"); }`,'请填写有效标题\n检查结束','checkedTitle(" 复习 ") === "复习"');
keep('date',`function tomorrow(iso) {
  const ms = new Date(iso).getTime() + 24 * 60 * 60 * 1000;
  return new Date(ms).toISOString().slice(0, 10);
}`);
step(26,'给复习安排下一天','新增 tomorrow(iso)，给 UTC 时刻加 24 小时，按 YYYY-MM-DD 返回 UTC 日期。试 2026-12-31T08:00:00Z。','先按毫秒加一天，让 Date 处理跨年。取 ISO 文字的前十位就是 UTC 日期。','Date toISOString','console.log(tomorrow("2026-12-31T08:00:00Z"));','2027-01-01','tomorrow("2024-02-28T00:00:00Z") === "2024-02-29"');
keep('pending',`function* pending(tasks) {
  for (const task of tasks) if (!task.done) yield task;
}`);
step(27,'一次取一件没做完的事','新增生成器 pending(tasks)，只交出未完成的任务对象。标记阅读完成后，用 next() 取出练习并打印标题，再取一次，打印这次的 done。','任务的 done 是是否已完成。next() 的 done 是还有没有下一项，两者不是同一个标记。','yield next',pair+'\ntasks[0].done = true;\nconst it = pending(tasks);\nconsole.log(it.next().value.title);\nconsole.log(it.next().done);','练习\ntrue','[...pending([{done:true},{done:false},{done:false}])].length === 2');

// 39–46: simulate imports without network access, then check real data rules.
keep('load',`function loadTitle(text) {
  return Promise.resolve(text).then(checkedTitle);
}`);
step(28,'等标题读完再检查','新增 loadTitle(text)，用 Promise.resolve 模拟取回文字，再用 then 交给 checkedTitle。先打印清理后的“ 阅读 ”，接着试空格，用链末尾的 catch 打印错误消息。','把第二次调用的 Promise 返回给链，末尾的 catch 才能接住它的失败。','Promise then catch',`loadTitle(" 阅读 ").then(title => {
  console.log(title);
  return loadTitle(" ");
}).catch(error => console.log(error.message));`,'阅读\n请填写有效标题');
step('focus-microtask-order','看清页面为什么先显示等待','保留 loadTitle，试跑改成：打印“开始”，调用 loadTitle("阅读") 并登记打印标题的回调，最后同步打印“等待中”。先猜哪一行最晚出现。','登记回调只是在安排稍后做的事，当前这段同步代码要先跑完。','then loadTitle',`console.log("开始");
loadTitle("阅读").then(title => console.log(title));
console.log("等待中");`,'开始\n等待中\n阅读');
keep('preview',`async function preview(text) {
  try { return await loadTitle(text); }
  catch (error) { return "标题无效"; }
}`);
step(29,'给导入失败的标题留提示','新增 async 函数 preview(text)。在 try 中 await loadTitle，失败时返回“标题无效”。用空格试跑，把等到的结果打印出来。','写成 return await 才会在这里等到拒绝，让本地 catch 有机会处理。','async await catch','preview(" ").then(value => console.log(value));','标题无效');
keep('batch',`async function batch(first, second) {
  return Promise.all([first, second]);
}`);
step(30,'等两件任务都准备好','新增 batch(first, second)，用 Promise.all 一次等两个结果并返回数组。把 preview(" 阅读 ") 和 preview("练习") 交给它，等结果齐了再用顿号连接输出。','两件事互不依赖，可以先都发起，再一起等。','Promise.all',`batch(preview(" 阅读 "), preview("练习"))
  .then(names => console.log(names.join("、")));`,'阅读、练习');
step('focus-parallel-results','晚到的标题排在哪里','继续用 batch。先创建 slow = Promise.resolve().then(() => "阅读")，再创建已兑现的 fast = Promise.resolve("练习")。分别传 slow、fast 和 fast、slow，两次按顺序等待并分行打印，标题之间用顿号。','哪怕后面的任务先完成，结果数组仍按传入顺序排好。','Promise.all await',`async function compare() {
  const slow = Promise.resolve().then(() => "阅读");
  const fast = Promise.resolve("练习");
  console.log((await batch(slow, fast)).join("、"));
  console.log((await batch(fast, slow)).join("、"));
}
compare();`,'阅读、练习\n练习、阅读');
step(31,'从存档路径取文件名','试跑改成动态导入 node:path，用 path.posix.basename 取出 /plans/week.json 的文件名。只把这次 Node 专用的导入放在末尾，下一课换掉，网页就不用加载它。','这里只处理路径文字，电脑上不用真的有这个文件。','import basename',`import("node:path").then(path => console.log(path.posix.basename("/plans/week.json")));`,'week.json');
keep('assert',`function expect(actual, expected) {
  if (actual !== expected) throw new Error("结果不符");
}`);
step(32,'把手算的答案留下来','新增 expect(actual, expected)，两者不严格相等就抛出错误。替换上次的导入，检查空清单时长为 0，阅读 15 和练习 10 合计 25，都对才打印“时长通过”。','先自己算出 25。把预期故意改成 26，程序应该在打印成功之前停下。','expect !== throw',pair+'\nexpect(minutesOf([]), 0);\nexpect(minutesOf(tasks), 25);\nconsole.log("时长通过");','时长通过','(() => {try {expect(1,"1");} catch {return true;} return false;})()');
keep('summary',`function summary(tasks) {
  const done = tasks.filter(t => t.done === true && Number.isFinite(t.minutes) && t.minutes >= 0);
  return {count: done.length, minutes: minutesOf(done)};
}`);
step(33,'只合计有效的已完成记录','新增 summary(tasks)，仅统计 done 严格为 true、minutes 为有限非负数字的任务，返回 {count, minutes}。输入已完成 15、0、文字 "8" 和未完成 10，按“条数:分钟”打印。','0 分钟算一条，文字 8 暂不计入。条数和总时长要用同一批记录。','isFinite filter minutesOf',`const result = summary([{done:true, minutes:15}, {done:true, minutes:0},
  {done:true, minutes:"8"}, {done:false, minutes:10}]);
console.log(result.count + ":" + result.minutes);`,'2:15','summary([{done:true,minutes:-3},{done:true,minutes:0},{done:1,minutes:8}]).count === 1 && summary([]).minutes === 0');

// 47–53: the browser imports these same functions from the last checkpoint.
keep('row',`function displayTitle(task) {
  return task.id + ". " + task.title;
}`);
step(34,'给网页每一行准备文字','新增 displayTitle(task)，返回“编号. 标题”。用编号 2、标题 <b>复习</b> 打印一行，保留尖括号。结课网页会把返回值交给 textContent。','控制台先核对要显示的文字。到网页上应看到尖括号本身，而不是加粗的复习。','displayTitle',`console.log(displayTitle({id: 2, title: "<b>复习</b>"}));`,'2. <b>复习</b>','displayTitle({id:9,title:"乙"}) === "9. 乙"');
keep('action',`function buttonAction(type, id) {
  return {type, id: Number(id)};
}`);
step(35,'把按钮点击变成一次操作','新增 buttonAction(type, id)，返回 {type, id}，把按钮传来的文字编号转为数字。模拟点击 toggle、编号 "2"，打印操作名，再打印编号是否严格等于数字 2。','按钮的 dataset.id 是文字。把转换集中在点击入口，后面就能按数字查找。','buttonAction Number',`const action = buttonAction("toggle", "2");
console.log(action.type);
console.log(action.id === 2);`,'toggle\ntrue','buttonAction("remove", "12").id === 12 && buttonAction("remove","12").type === "remove"');
keep('start',`function createState() {
  return {nextId: 1, tasks: []};
}`);
keep('add',`function add(state, value) {
  const title = checkedTitle(value);
  if (state.tasks.length >= 100 || state.nextId >= Number.MAX_SAFE_INTEGER)
    throw new Error("清单容量或编号已用尽");
  const task = {id: state.nextId, title, done: false};
  return {nextId: state.nextId + 1, tasks: [...state.tasks, task]};
}`);
const first=`let state = add(createState(), " 阅读 ");`;
step(36,'接住表单交来的第一项','新增 createState()，返回 {nextId: 1, tasks: []}。新增 add(state, value)：先用 checkedTitle 清理标题，已有 100 条或 nextId 达到 Number.MAX_SAFE_INTEGER 就抛错。\n返回新状态：把 {id: nextId, title, done: false} 追加到新数组，nextId 加一。添加“ 阅读 ”，再试空格。依次显示首行文字、失败时的“未添加”和下一编号。','只有成功提交才换掉旧状态。标题不合格时，编号和数组都留在原处。','createState checkedTitle add',first+`\nconsole.log(displayTitle(state.tasks[0]));
try { state = add(state, " "); } catch { console.log("未添加"); }
console.log(state.nextId);`,'1. 阅读\n未添加\n2','(() => {const a = createState(), b = add(a, " 乙 "); return !a.tasks.length && b.tasks[0].title === "乙" && b.tasks[0].done === false && b.nextId === 2;})()');
keep('update',`function update(state, action) {
  if (action.type === "add") return add(state, action.title);
  const {type, id} = action;
  if (!["toggle", "remove"].includes(type) || !state.tasks.some(t => t.id === id))
    throw new Error("操作或编号无效");
  const tasks = type === "remove" ? state.tasks.filter(t => t.id !== id)
    : state.tasks.map(t => t.id === id ? {...t, done: !t.done} : t);
  return {...state, tasks};
}`);
const two = first+'\nstate = update(state, {type:"add", title:"练习"});\nstate = update(state, buttonAction("toggle", "2"));';
const checkUpdate=`(() => {const a=add(add(createState(),"同名"),"同名"), b=update(a,buttonAction("toggle","2")), c=update(b,buttonAction("remove","1")); return !a.tasks[1].done && !b.tasks[0].done && c.tasks.length===1 && c.tasks[0].done && c.tasks[0].id===2 && add(c,"甲").tasks[1].id===3;})()`;
step(37,'勾选和删除都认编号','新增 update(state, action)。add 调用上一课的 add；toggle 用 map 复制目标记录并翻转 done；remove 用 filter 排除目标。遇到未知操作或找不到的编号就抛错。返回新状态，删除不回退 nextId。\n添加阅读、练习，完成 2，删除 1，再添加复习。依次打印剩下两行的 displayTitle 和第一行的完成状态。','删掉第一行后，原来的第二行移到了最上面，编号仍是 2。不要按位置重新发号。','update filter map',two+`\nstate = update(state, buttonAction("remove", "1"));
state = add(state, "复习");
for (const task of state.tasks) console.log(displayTitle(task));
console.log(state.tasks[0].done);`,'2. 练习\n3. 复习\ntrue',checkUpdate);
keep('filter',`function selectTasks(state, filter = "all") {
  if (filter === "open") return [...pending(state.tasks)];
  if (filter === "done") return state.tasks.filter(t => t.done);
  if (filter === "all") return state.tasks.slice();
  throw new Error("未知筛选条件");
}`);
keep('progress',`function progress(state) {
  const done = selectTasks(state, "done").length;
  const total = state.tasks.length;
  return {done, total, percent: total ? Math.round(done / total * 100) : 0};
}`);
const checkFilter=`(() => {const s=update(add(add(add(createState(),"甲"),"乙"),"丙"), buttonAction("toggle","2")); return progress(createState()).percent===0 && selectTasks(s,"open").map(t=>t.id).join() === "1,3" && selectTasks(s,"done")[0].id === 2 && selectTasks(s).length===3 && progress(s).percent===33 && progress(update(s,buttonAction("toggle","1"))).percent===67 && progress(s).total===3 && progress(s).done===1;})()`;
step(38,'筛选改变列表，不改变总进度','新增 selectTasks(state, filter = "all")，分别为 all、open、done 返回全部、未完成、已完成的数组，其余抛错。open 可以用 [...pending(state.tasks)]。\n再写 progress(state)，返回 {done, total, percent}；百分比用 Math.round 四舍五入，空清单为 0。阅读、练习中只完成 2，打印未完成项的 displayTitle，再打印总进度。','只剩一行可见，清单里仍有两项。算进度时先看总数，避免空清单用 0 除以 0。','selectTasks progress round',two+`\nconsole.log(displayTitle(selectTasks(state, "open")[0]));
const p = progress(state);
console.log(p.done + "/" + p.total + ":" + p.percent + "%");`,'1. 阅读\n1/2:50%',checkFilter);
keep('storage',`function checkState(state) {
  if (!Number.isSafeInteger(state?.nextId) || state.nextId < 1 ||
      !Array.isArray(state.tasks) || state.tasks.length > 100) throw new Error("清单无效");
  const ids = new Set();
  for (const t of state.tasks) {
    if (!validTask(t) || t.id >= state.nextId || ids.has(t.id)) throw new Error("任务无效");
    ids.add(t.id);
  }
}
function encode(state) {
  checkState(state);
  return JSON.stringify({version: 1, nextId: state.nextId, tasks: state.tasks.map(plain)});
}
function decode(text) {
  if (text === null) return createState();
  const data = JSON.parse(text);
  if (data?.version !== 1) throw new Error("存档版本无效");
  checkState(data);
  return {nextId: data.nextId, tasks: data.tasks.map(plain)};
}`);
const checkStorage=`(() => {const s=add(createState(),"甲"), raw=encode(s), t=s.tasks[0]; for (const bad of ["null","{",JSON.stringify({...s,version:2}),JSON.stringify({...s,version:1,tasks:[t,t]}),JSON.stringify({...s,version:1,tasks:[{...t,done:"false"}]})]) {try {decode(bad); return false;} catch {}} return decode(null).nextId===1 && JSON.parse(raw).version===1 && decode(raw).tasks[0].title==="甲";})()`;
step(39,'刷新时恢复上一次的清单','新增 checkState(state)：nextId 是正安全整数，tasks 是至多 100 项的数组。逐条用 validTask 检查，编号须小于 nextId，并用 Set 排除重复，失败抛错。\nencode(state) 先检查再转 JSON，保存 version: 1、nextId 和 tasks.map(plain)。decode(text) 仅对 null 返回空清单，其余解析后检查版本和结构，交回 {nextId, tasks}。\n保存并恢复上次两项，打印已完成项的标题和下一编号，再捕获字符串 "null" 的错误，打印“存档无效”。','第一次打开时根本没有存档；读到一份损坏的存档则要让页面暂停写入，避免把原记录覆盖掉。','encode decode Set JSON.parse JSON.stringify',two+`\nconst restored = decode(encode(state));
console.log(selectTasks(restored, "done")[0].title);
console.log(restored.nextId);
try { decode("null"); } catch { console.log("存档无效"); }`,'练习\n3\n存档无效',checkStorage);
keep('remaining',`function remaining(state) {
  return selectTasks(state, "open").length;
}`);
const checkFinal=`${checkUpdate} && ${checkFilter} && ${checkStorage} && remaining(createState())===0 && remaining(add(createState(),"乙"))===1 && displayTitle({id:7,title:"甲"})==="7. 甲"`;
step(40,'把自己的清单装进网页','新增 remaining(state)，返回未完成数量。在 if (typeof document === "undefined") { … } 内做控制台自检，网页加载时不跑样例。\n用 expect 核对空清单剩 0、添加阅读和练习后剩 2、完成第二项再保存恢复后剩 1。全部符合才打印“通过：剩余 1 项”，数字来自 remaining。\n通过后下载纪念包。页面会调用你写的函数，HTML 和事件连接由配套工程提供。添加两项、勾选第二项、筛选并刷新，看看剩余数和勾选状态还在不在。','先用断言核对数据，再刷新网页核对保存。只看点按钮那一刻，不能判断关掉页面后能否找回任务。','remaining expect typeof document',`if (typeof document === "undefined") {
  let state = createState();
  expect(remaining(state), 0);
  state = add(add(state, "阅读"), "练习");
  expect(remaining(state), 2);
  state = update(state, buttonAction("toggle", "2"));
  state = decode(encode(state));
  expect(remaining(state), 1);
  console.log("通过：剩余 " + remaining(state) + " 项");
}`,'通过：剩余 1 项',checkFinal);
