// Build successive *examples*, never transform a student's text. The workbook
// hands the learner their previous checkpoint, not one of these examples.
export const journey = new Map();
let code = '';
const append = lines => { code += lines + '\n'; };
const replace = (old, next) => {
  if (!code.includes(old)) throw Error('Missing Python example: '+old);
  code = code.replace(old, () => next);
};
const sample = (input,output) => ({stdin:input ? input+'\n' : '',target:output+'\n'});
function step(key,title,description,why,patterns,first,...checks) {
  const id='python-'+key;
  const requirements=patterns.map(pattern=>({any:pattern.split('|'),message:`这一步要练习 ${pattern.replaceAll('|',' 或 ')}，请把它用在程序里。`}));
  const hints=[why, `先找出本次要动的几行。用到的写法：${patterns.join('、')}。`,
    checks.length ? `换一组输入试试：\n${checks[0].stdin}应得到：\n${checks[0].target}` : '对照目标检查换行和空格。引号内是要显示的文字，变量名不用加引号。'];
  journey.set(id,{id,title,description,explanation:why,requirements,hints,track:'journey',answer:code,...first,
    ...(checks.length ? {verificationCases:checks} : {})});
}
const book='我的学习记录';
const header=`print("${book}")\n`;
code=header+'print("阅读")\n';
step(1,'写下第一条学习记录','最后，你会有一个能把整周学习记录整理成报告的程序。今天只做第一件事：用两次 print，第一行写“我的学习记录”，第二行写“阅读”。','和在本子上写标题一样，先写清这是什么，再记学了什么。两次 print 会自动分两行。',['print'],sample('',book+'\n阅读'));
append('minutes = 20\nprint(minutes)');
step(2,'记下花了多少分钟','保留前两行。把 20 存入变量 minutes，再用这个变量显示学习时长。','下次只改赋值这一行，输出就会跟着变。',['minutes','='],sample('',book+'\n阅读\n20'));
replace('print("阅读")','subject = input()\nprint(subject)');
step('focus-read-line','把科目交给使用者填写','不再写死“阅读”。用 input() 读一行科目，存到 subject 后显示。仍然记 20 分钟，不打印输入提示。','input() 等你输入一行。即使科目中间有空格，读到的也是一整段文字。',['input'],sample('英语听力',book+'\n英语听力\n20'),sample('Python 基础',book+'\nPython 基础\n20'));
replace('minutes = 20','minutes = int(input())');
append('print(60 - minutes)');
const early=(subject,n,extra='')=>sample(`${subject}\n${n}`,`${book}\n${subject}\n${n}\n${60-n}${extra}`);
step('focus-text-and-number','离一小时还差多久','第二行输入本次分钟数（0 到 60）。用 int 转成整数，显示分钟数后，再显示离 60 分钟还差多少。','键盘输入的 05 是文字，转成整数后才是可以参与减法的 5。',['int','-'],early('阅读',25),sample('写作\n05',book+'\n写作\n5\n55'));
replace('print(60 - minutes)','print(minutes // 60)\nprint(minutes % 60)');
const parts=(s,n,extra='')=>sample(`${s}\n${n}`,`${book}\n${s}\n${n}\n${Math.floor(n/60)}\n${n%60}${extra}`);
step('focus-quotient-remainder','把总分钟数换算成小时和分钟','时长可以超过 60 了。删掉“还差多久”那一行，改成分两行输出整小时数和剩余分钟数。','每凑满 60 分钟才算一小时。125 分钟能凑满两次，还多 5 分钟。',['//','%'],parts('编程',125),parts('阅读',60));
append('print(minutes + 10)');
step('focus-read-errors','修好加练时长的计算','想在最后再显示加练 10 分钟后的总分钟数。先试一次 minutes + "10"，看报错最后一行。改成整数相加后再提交，不改变之前的时长。','TypeError 说的是两种值不能这样相加。保留 minutes 的整数类型，把十分钟也写成整数。',['int','+'],parts('编程',125,'\n135'),parts('写作',0,'\n10'));
append('print(subject[0])\nprint(len(subject))');
step(3,'给科目做一个短标签','输入的科目至少有一个字符。接着用下标取第一个字，再用 len 数出总字符数，各显示一行。','长度为 1 的名字只有下标 0，不能取下标 1。',['[','len'],parts('写作',35,'\n45\n写\n2'),parts('C',5,'\n15\nC\n1'));
code=header+`subject = input()
minutes = int(input())
print(f"{subject}：{minutes // 60} 小时 {minutes % 60} 分钟")
`;
const line=(s,n)=>`${s}：${Math.floor(n/60)} 小时 ${n%60} 分钟`;
const card=(s,n,t=s,extra='')=>sample(`${s}\n${n}`,`${book}\n${line(t,n)}${extra}`);
step('focus-format-string','把试算结果排成一张卡片','保留标题和两次输入，撤下试算用的输出。用一个 f 字符串把科目、整小时、余下分钟排成第二行。','把上一课能单独打印的表达式逐个放进花括号，单位和标点直接写在外面。',['f','input'],card('阅读',75),card('英语听力',4));
replace('minutes = int(input())','subject = subject[:4]\nminutes = int(input())');
step('focus-slice-boundaries','只在卡片上显示前四个字','标题太长会把时间挤到后面。在显示前取科目的前 4 个字符，短名字保持原样。','切片右端不包含在结果里。切到下标 4 之前，得到的正好是下标 0 到 3。',['[',':'],card('计算机网络',61,'计算机网'),card('C',0));
append(`if minutes >= 20:
    print("达标")
else:
    print("未达标")`);
const timed=(s,n,status,extra='')=>card(s,n,s.slice(0,4),'\n'+status+extra);
step(4,'这次学习达标了吗','卡片下方增加一句判断。满 20 分钟（包括 20）显示“达标”，否则显示“未达标”。','先把门槛本身拿来试，再减少一分钟，结果应该不同。',['if','else'],timed('写作',20,'达标'),timed('写作',19,'未达标'));
replace('if minutes >= 20:',`if minutes >= 60:
    print("满一小时")
elif minutes >= 20:`);
step('focus-elif-order','给长时间学习单独一档','满 60 分钟显示“满一小时”，20 至 59 分钟仍显示“达标”，更短显示“未达标”。只显示一个档位。','如果先判断满 20，60 也会被选中。先检查更高的门槛。',['elif'],timed('阅读',60,'满一小时'),timed('写作',20,'达标'),timed('写作',0,'未达标'));
append(`recent = [15, 25]
recent.append(minutes)
recent.pop(0)
print(recent)`);
const last=(n,status,extra='')=>timed('阅读',n,status,`\n[25, ${n}]${extra}`);
step('focus-list-edit','保留最近两次记录','之前两次是 15、25 分钟，按先后放在列表里。把本次时长追加到末尾，再移走最早的一次，最后打印更新后的列表。','append 把新数加在右边，pop(0) 取走左边第一个数。',['append','pop'],last(30,'达标'),last(0,'未达标'));
append(`if recent[0] >= 20 and recent[1] >= 20:
    print("连续达标")`);
step('focus-boolean-short-circuit','两次都过线才提醒','仅当最近两次都不少于 20 分钟时，再显示“连续达标”。请检查列表里的两项，即使前一次的时长以后变了，判断仍然有用。','第一次未达标，第二次再长也不算连续。用 and 连接两次比较。',['and'],last(20,'达标','\n连续达标'),last(19,'未达标'));
const pair=`${header}subject = input()
recent = [25, int(input())]
`;
code=pair+`for i in range(2):
    print(f"第{i + 1}次：{recent[i]} 分钟")
`;
const two=(n,extra='')=>sample(`阅读\n${n}`,`${book}\n第1次：25 分钟\n第2次：${n} 分钟${extra}`);
step(5,'逐次列出学习时长','把卡片改为明细表。标题和输入不变，最近两次是 25 分钟和本次输入。暂时撤下档位提示，用 for 和 range 逐行打印两次记录。','下标从 0 开始，但读者习惯从第 1 次开始；显示时再加 1。',['for','range'],two(20),two(73));
append(`left = recent[1]
blocks = 0
while left >= 20:
    left -= 20
    blocks += 1
print(f"完整时段：{blocks}")`);
step('focus-while-update','本次能分成几个完整时段','保留明细。复制本次分钟数，用 while 每次扣 20，统计能排满几个 20 分钟。最后只显示完整时段数。','不要直接扣掉原始记录。每轮既要减去 20，也要把计数加 1。',['while'],two(45,'\n完整时段：2'),two(19,'\n完整时段：0'));
code=header+`subject = input()
recent = []
while True:
    n = int(input())
    if n < 0:
        break
    if n == 0:
        continue
    recent.append(n)
print(recent)
`;
let a='阅读\n25\n0\n15\n-1', b='听力\n0\n-1';
const rows=(s,out)=>sample(s,book+'\n'+out);
step('focus-while-and-control','让记录条数不再固定','保留标题和科目。把固定两次的读取与输出改成循环：每行一个整数，负数结束，0 跳过，正数加入空列表。循环结束后只打印列表。','每轮都先读新数。先判断是否结束，再决定要不要记录，结束标记不要算进去。',['while','break','continue'],rows(a,'[25, 15]'),rows(b,'[]'));
append('total = 0\nfor n in recent:\n    total += n\nprint(total)');
step(6,'算出实际学习总时长','在列表下面再显示一行总分钟数。用 for 走过已有的记录，逐个加到从 0 开始的总数里。','总数只在进入循环前清零，这样空列表也能正确得到 0。',['for'],rows(a,'[25, 15]\n40'),rows(b,'[]\n0'));
append('draft = recent.copy()\ndraft.append(10)\nprint(draft)\nprint(recent)');
step('focus-list-alias','试排一次加练，不改原记录','复制列表，在副本末尾追加 10 分钟。接着打印试排列表和原列表，确认之前统计的时长没有被改掉。','另取一个变量名不是复制。这里的元素都是整数，列表自己的 copy 就够用。',['copy'],rows(a,'[25, 15]\n40\n[25, 15, 10]\n[25, 15]'),rows(b,'[]\n0\n[10]\n[]'));
const input=`words = input().split()
subject = words[0]
recent = []
for word in words[1:]:
    recent.append(int(word))
`;
code=header+input+`total = 0
for n in recent:
    total += n
print("、".join(words[1:]))
print(total)
`;
a='阅读   25  15 20'; b='听力  8';
step('focus-split-join','一次粘贴一整行记录','把逐行输入改成一行：第一个词是科目，后面是若干非负分钟数，用空格隔开。保留累计，移走试排。先把分钟文字用顿号连接，再显示总数。','split() 会略过多余空白。先留着拆出的文字供 join 使用，计算时再逐个转成整数。',['split','join'],rows(a,'25、15、20\n60'),rows(b,'8\n8'));
const total=`def total(values):
    result = 0
    for n in values:
        result += n
    return result

`;
code=total+header+input+'print(f"{subject}：{total(recent)} 分钟")\n';
step(7,'把累计交给一个函数','把刚写的累计循环放进 total(values)，返回总数。保留标题和一行输入，最后只显示“科目：总数 分钟”。','累计函数只负责算，不负责显示。return 的结果可以直接放进上一章学过的 f 字符串。',['def','return','for'],rows(a,'阅读：60 分钟'),rows(b,'听力：8 分钟'));
const remaining=`def remaining(goal, done):
    if done >= goal:
        return 0
    return goal - done

`;
code=total+remaining+code.slice(total.length)+`print(f"还差 {remaining(60, total(recent))} 分钟")
`;
step('focus-arguments-return','算离目标还有多少分钟','在 total 旁边增加 remaining(goal, done)。用 60 作目标，传入累计结果，追加显示还差几分钟。已达标或超出时返回 0。','第一个位置接目标，第二个位置接实际时长。超出目标时不用显示负数。',['def','return','if'],rows(a,'阅读：60 分钟\n还差 0 分钟'),rows(b,'听力：8 分钟\n还差 52 分钟'));
const entry=`def entry(subject, minutes):
    return {"subject": subject, "minutes": minutes}

`;
code=total+remaining+entry+header+input+`record = entry(subject, total(recent))
print(record["subject"])
print(record["minutes"])
`;
step(8,'让科目和分钟数一起传递','新增 entry(subject, minutes)，把科目和累计分钟存进同一个字典并返回，键叫 subject 和 minutes。标题后分两行显示取出的值，先不显示差额。','把名字和时长放进同一份记录，后面合并多科目时就不容易配错。',['{','return'],rows(a,'阅读\n60'),rows(b,'听力\n8'));
const readRows=`records = []
for i in range(int(input())):
    words = input().split()
    records.append(entry(words[0], int(words[1])))
`;
const loop=`for name in totals:
    print(f"{name}：{totals[name]} 分钟")
`;
let group=`def group(records):
    totals = {}
    for record in records:
        name = record["subject"]
        if name not in totals:
            totals[name] = 0
        totals[name] += record["minutes"]
    return totals

`;
let lib=total+remaining+entry+group;
code=lib+header+readRows+'totals = group(records)\n'+loop;
a='3\n阅读 25\n听力 10\n阅读 15'; b='2\n绘画 20\n绘画 20';
const A='阅读：40 分钟\n听力：10 分钟',B='绘画：40 分钟';
const test=(x,y)=>[rows(a,A+x),rows(b,B+y)];
step('focus-dict-update','合并多次出现的科目','输入改为：首行是记录条数，之后每行一个无空格的科目和非负分钟数。逐条调用 entry 加入列表。\n用 group(records) 建一本总账。遇到新科目先记 0，再累加。标题下按首次出现顺序列出每科合计。','用 name not in totals 可以判断一个名字是不是第一次出现。循环结束后再逐个输出总账。',['for','in','['],...test('',''));
const simplified=group.replace('        if name not in totals:\n            totals[name] = 0\n        totals[name] += record["minutes"]','        totals[name] = totals.get(name, 0) + record.get("minutes", 0)');
replace(group,simplified); group=simplified; lib=total+remaining+entry+group;
replace('records.append(entry(words[0], int(words[1])))',`if len(words) == 1:
        records.append({"subject": words[0]})
    else:
        records.append(entry(words[0], int(words[1])))`);
step('focus-dictionary-missing','漏记时间也能出总账','某行可能只有科目，遇到这种行只存 subject。让 group 用 get 读取 minutes，缺失时按 0 分钟处理；新科目的旧合计也用 get 取 0。','没填时间和填了 0 都要在报告里保留科目。先看拆出了几个词，再决定是否读取第二项。',['get'],rows('3\n阅读\n听力 8\n阅读 10','阅读：10 分钟\n听力：8 分钟'),rows('1\n听力','听力：0 分钟'));
const count=`def count_sessions(records):
    count = 0
    for record in records:
        if record.get("minutes", 0) >= 20:
            count += 1
    return count

`;
replace(header,count+header);append('print(f"达标 {count_sessions(records)} 次")');
step(9,'第一份多科目达标报告','保留缺失分钟按 0 处理的约定。在分科汇总下加一行，统计单次满 20 分钟的次数。让 count_sessions 接收原始记录列表并返回次数。','两次各 10 分钟，合计虽有 20，却没有一次达标；所以要遍历明细，不是总账。',['def','for','if','return'],...test('\n达标 1 次','\n达标 2 次'),rows('2\n阅读 10\n阅读','阅读：10 分钟\n达标 0 次'));
// A second view of the same ledger: freeze label/value pairs, then render them.
const tail='print(f"达标 {count_sessions(records)} 次")\n';
const pairLoop=`for name, minutes in pairs:
    print(f"{name}：{minutes} 分钟")
`;
lib+=count;
const read=code.slice(code.indexOf(header)+header.length,code.indexOf('totals = group(records)'));
const start=header+read+'totals = group(records)\n';
code=lib+start+`pairs = []
for name in totals:
    pairs.append((name, totals[name]))
`+pairLoop+tail+'print(f"汇总行数：{len(pairs)}")\n';
step(10,'把总账拆成可展示的行','将总账每个科目和合计打包成一个二元组，依次加入 pairs 列表。输出时用两个变量解包，保留达标次数，再追加汇总行数。','三条记录可能只对应两门科目。行数要数 pairs，不能数 records。',['append','for'],...test('\n达标 1 次\n汇总行数：2','\n达标 2 次\n汇总行数：1'));
const pairs=`names = list(totals)
values = []
for name in names:
    values.append(totals[name])
pairs = list(zip(names, values))
`;
const numbered=`for i, (name, minutes) in enumerate(pairs, start=1):
    print(f"{i}. {name}：{minutes} 分钟")
`;
code=lib+start+pairs+numbered+tail;
const view=(x='',y='',hits=['1','2'])=>[rows(a,`1. 阅读：40 分钟\n2. 听力：10 分钟\n达标 ${hits[0]} 次${x}`),rows(b,`1. 绘画：40 分钟\n达标 ${hits[1]} 次${y}`)];
step('focus-pair-items','给报告逐行编号','用 list(totals) 取得科目名，按同样次序收集时长。用 zip 把两列重新配成行，再用 enumerate 从 1 开始编号。末尾只保留达标次数。','每轮先得到编号和一对数据。可以在循环头写 i, (name, minutes)，内层括号解开那一对。',['zip','enumerate'],...view());
append(`subjects = set(names)
print(f"共 {len(subjects)} 科")
print("阅读" in subjects)`);
step(11,'找出有没有安排阅读','末尾追加两行：用 set 得到不同科目的数量，再判断其中有没有“阅读”。原有的编号仍按首次出现顺序，不按集合顺序。','集合适合回答“有没有”，而总账保留了你记录的先后。',['set','in'],...view('\n共 2 科\nTrue','\n共 1 科\nFalse'));
const cols=`names = list(totals)
values = [totals[name] for name in names]
pairs = list(zip(names, values))
`;
code=lib+start+cols+numbered+tail+`long_names = [name for name, n in pairs if n >= 30]
print("累计半小时：" + "、".join(long_names[:2]))
`;
step(12,'挑出累计半小时的科目','撤下查询阅读的两行。用列表推导式从 pairs 里选出合计至少 30 分钟的名字。用切片只展示前两个，之间用顿号分隔。没有就只显示前缀。','这次问的是一科总共学了多久，而不是某一次是否达标。筛选后再截取前两项。',['for','if',':','join'],...view('\n累计半小时：阅读','\n累计半小时：绘画'),rows('0','达标 0 次\n累计半小时：'));
let imports='import math\n\n';
const blocks='segments = math.ceil(total(values) / 20)\nprint(f"约需 {segments} 个时段")\n';
code=imports+lib+start+cols+numbered+tail+blocks;
step('focus-import-names','把总时长换成学习时段','撤下半小时名单。在开头导入 math，末尾用之前的 total 汇总所有分钟。每段最多 20 分钟，不足一段也占一段，输出需要的段数。','50 除以 20 是 2.5，排日程要留 3 段。math.ceil 可以把小数向上取整。',['import','ceil'],...view('\n约需 3 个时段','\n约需 2 个时段'));
imports='import math\nfrom copy import deepcopy\n\n';
code=imports+lib+start+cols+numbered+tail+blocks+`if records:
    draft = deepcopy(records)
    draft[0]["minutes"] = draft[0].get("minutes", 0) + 5
    print("试排", draft[0]["minutes"], "原来", records[0].get("minutes", 0))
`;
step('focus-nested-copy','在副本上试加五分钟','保留报告。若有记录，给第一条记录试加 5 分钟，再同时打印试排和原来的分钟数。导入 deepcopy，让修改只发生在试排里。','现在列表里装着字典。只复制外层列表，两边的第一项仍是同一份字典。',['deepcopy'],...view('\n约需 3 个时段\n试排 30 原来 25','\n约需 2 个时段\n试排 25 原来 20'));
imports='import math\n\n';
const goal=count.replace('count_sessions(records)','count_sessions(records, limit=20)').replace('>= 20','>= limit');
lib=lib.replace(count,goal);
const compare='print(f"满半小时 {count_sessions(records, limit=30)} 次")\n';
code=imports+lib+start+cols+numbered+tail+compare;
step('focus-defaults','让达标线可以调整','撤下试排、段数和 deepcopy 导入。为 count_sessions 增加默认值为 20 的 limit。原来的达标次数照常打印，再用关键字参数把门槛改成 30，显示第二行统计。','默认值只在没传参数时生效。选择每次调用的门槛，比把判断复制两遍好维护。',['limit','=','def'],view('\n满半小时 0 次')[0],rows('1\n写作 30','1. 写作：30 分钟\n达标 1 次\n满半小时 1 次'));
lib+=`def footer(*values, **options):
    label = options.get("label", "合计")
    return f"{label} {total(values)} 分钟"

`;
const foot='print(footer(*values, label="共计"))\n';
code=imports+lib+start+cols+numbered+tail+foot;
const sums=(x='',y='')=>view('\n共计 50 分钟'+x,'\n共计 40 分钟'+y);
step(13,'让页脚接收任意多门课','将半小时统计换成总分钟数。写 footer(*values, **options)，把位置参数交给 total，标题从 options 的 label 取，缺省为“合计”。调用时展开 values，指定 label 为“共计”。','定义时星号收集一组值，调用时星号把列表拆开传进去。即使一门课都没有，也要得到 0。',['*','**','get'],sums()[0],rows('0','达标 0 次\n共计 0 分钟'));
lib+=`def collect(name, items=None):
    if items is None:
        items = []
    items.append(name)
    return items

`;
code=imports+lib+start+cols+numbered+tail+foot;
append(`for name in names:
    print(collect(name))`);
step('focus-mutable-default','每张科目便签都从空白开始','新增 collect(name, items=None)，省略第二个参数时新建列表，追加科目并返回。页脚后逐科调用，每次省略列表，打印各自的单项列表。','如果把 [] 写在默认值里，第二张便签可能还记着第一门课。测试时至少传入两门不同科目。',['None','append'],...sums("\n['阅读']\n['听力']","\n['绘画']"));
lib+=`def reached(n):
    return n >= 30

def select(pairs, rule):
    chosen = []
    for name, n in pairs:
        if rule(n):
            collect(name, chosen)
    return chosen

`;
const chosen='print("达成：" + "、".join(select(pairs, reached)))\n';
const goals=(x='',y='')=>sums('\n达成：阅读'+x,'\n达成：绘画'+y);
code=imports+lib+start+cols+numbered+tail+foot+chosen;
step('focus-pass-function','把筛选条件当作参数','去掉单项便签的输出。定义 reached(n) 判断累计是否满 30 分钟。把函数本身交给 select(pairs, rule)，内部用 rule(n) 判断并用 collect 收集名字。页脚后显示达成名单。','传 reached 是把判断方法交给别人；写 reached(30) 只会传一个判断结果。',['def','for','if'],...goals());
const factory=`def make_rule(limit):
    def check(n):
        return n >= limit
    return check

`;
lib=lib.replace('def reached(n):\n    return n >= 30\n\n',factory);
const goalLine='reached = make_rule(30)\n'+chosen;
code=imports+lib+start+cols+numbered+tail+foot+goalLine+'print("满一小时：" + "、".join(select(pairs, make_rule(60))))\n';
step(14,'让两条达标线各记各的','把 reached 改成由 make_rule(limit) 返回的内部函数，它记住自己的门槛。原名单仍用 30 分钟，在下一行再显示累计满 60 分钟的名单。','先得到两个不同的判断函数，再分别交给同一个 select。没有达成的科目时保留冒号。',['def','return','>='],goals('\n满一小时：')[0],rows('1\n绘画 60','1. 绘画：60 分钟\n达标 1 次\n共计 60 分钟\n达成：绘画\n满一小时：绘画'));
lib+=`def counter():
    number = 0
    def next_number():
        nonlocal number
        number += 1
        return number
    return next_number

`;
const serial=`next_number = counter()
for name, minutes in pairs:
    print(f"{next_number()}. {name}：{minutes} 分钟")
`;
code=imports+lib+start+cols+serial+tail+foot+goalLine+'print(f"共 {next_number() - 1} 科")\n';
step('focus-nonlocal-binding','给每份报告单独编号','移走满一小时名单。把 enumerate 换成一个由 counter() 创建的编号器，内层函数用 nonlocal 更新编号，每调用一次返回下一个数。末尾用下一个编号减 1 显示科目总数。','在循环外创建编号器，在循环里多次调用。同一份报告要用同一个编号器。',['nonlocal'],...goals('\n共 2 科','\n共 1 科'));
imports='import math\nfrom functools import wraps\n\n';
lib=lib.replace('def footer',`def framed(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return "— " + func(*args, **kwargs) + " —"
    return wrapper

@framed
def footer`);
const summary=(x='',y='')=>[rows(a,`1. 阅读：40 分钟\n2. 听力：10 分钟\n达标 1 次\n— 共计 50 分钟 —\n达成：阅读${x}`),rows(b,`1. 绘画：40 分钟\n达标 2 次\n— 共计 40 分钟 —\n达成：绘画${y}`)];
code=imports+lib+start+cols+serial+tail+foot+goalLine+'print(footer.__name__)\n';
step(15,'给页脚加装饰，不动计算','在 footer 定义前写装饰器 framed。包装函数转交所有参数，在结果左右分别加“— ”和“ —”。使用 functools.wraps 保留原名。末行不再数科目，改为显示 footer.__name__。','装饰器决定外观，原函数负责总数。只给 footer 加 @framed，不要把计算也复制进包装函数。',['@','wraps','__name__'],...summary('\nfooter','\nfooter'));
const simple=`class Session:
    pass

`;
lib+=simple;
code=imports+lib+start+cols+serial+tail+foot+goalLine+`for name, n in pairs:
    item = Session()
    item.subject = name
    item.minutes = n
    print(item.subject, remaining(60, item.minutes))
`;
step('focus-instances','每门科目有自己的进度','移走页脚函数名的输出。定义空类 Session，在达成名单后给每科新建一个实例，分别存入 subject 和 minutes，借助 remaining 打印科目和离 60 分钟的差额。','每轮都用 Session() 生成新实例，赋值时在属性前写上所属对象。',['class','.'],...summary('\n阅读 20\n听力 50','\n绘画 20'));
const session=`class Session:
    def __init__(self, subject, minutes):
        self.subject = subject
        self.minutes = minutes

    def gap(self):
        return remaining(60, self.minutes)

`;
lib=lib.replace(simple,session);
const items='items = [Session(name, n) for name, n in pairs]\n';
code=imports+lib+start+cols+serial+tail+foot+goalLine+items+'for item in items:\n    print(f"{item.subject} 还差 {item.gap()} 分钟")\n';
step(16,'让科目自己计算差额','把两次属性赋值搬进 Session 的 __init__，再给它写 gap() 方法调用 remaining。用列表保存这些实例，逐项输出“科目 还差 … 分钟”。','实例方法里的 self 指当前这一科。算差额时，取它自己的 self.minutes。',['__init__','self'],...summary('\n阅读 还差 20 分钟\n听力 还差 50 分钟','\n绘画 还差 20 分钟'));
lib+=`class Row:
    def __init__(self, item):
        self.item = item

    def text(self):
        return f"{self.item.subject}：{self.item.minutes} 分钟"

class Detail(Row):
    def text(self):
        base = super().text()
        return f"{base}，还差 {self.item.gap()} 分钟"

`;
const detail=`next_number = counter()
for item in items:
    print(f"{next_number()}. {Detail(item).text()}")
`;
const detailed=(x='',y='')=>[rows(a,'1. 阅读：40 分钟，还差 20 分钟\n2. 听力：10 分钟，还差 50 分钟\n达标 1 次\n— 共计 50 分钟 —\n达成：阅读'+x),rows(b,'1. 绘画：40 分钟，还差 20 分钟\n达标 2 次\n— 共计 40 分钟 —\n达成：绘画'+y)];
code=imports+lib+start+cols+items+detail+tail+foot+goalLine;
step(17,'把差额合进编号行','定义 Row，构造时保存一个 Session，text() 返回科目和时长。让子类 Detail 重写 text()，用 super() 取原文，再接上差额。每科只显示一行，页脚不变。','Detail 是一种展示行，但行里的 Session 只是它持有的数据。两者分别对应继承和组合。',['class','super'],...detailed());
imports='from dataclasses import dataclass\n'+imports;
lib=lib.replace(session,`@dataclass
class Session:
    subject: str
    minutes: int

    def gap(self):
        return remaining(60, self.minutes)

`);
const size='print(f"科目数：{len(items)}")\n';
code=imports+lib+start+cols+items+detail+tail+foot+goalLine+size;
step(18,'用数据类声明报告要存什么','为 Session 加 dataclass，声明 subject 为 str、minutes 为 int，移去手写构造方法，保留 gap。报告末尾显示实例数。','两个字段的顺序要和创建实例时的参数顺序一致。类型标注不是输入校验。',['dataclass','str','int'],...detailed('\n科目数：2','\n科目数：1'));
const focus=`def next_focus(items):
    it = iter(items)
    while True:
        item = next(it, None)
        if item is None:
            return "无"
        if item.gap() > 0:
            return item.subject

`;
lib+=focus;
code=imports+lib+start+cols+items+detail+tail+foot+goalLine+size;
const firstFocus='print("下次先学：" + next_focus(items))\n';
replace(size,firstFocus);
step(19,'找到第一门还没学满一小时的课','将科目数换成“下次先学”。写 next_focus(items)，用 iter 和 next 依次取出实例，返回第一门仍有差额的科目，取完仍没有就返回“无”。','把 None 用作耗尽标记。先判断是不是 None，再调用实例的方法。',['iter','next','while'],detailed('\n下次先学：阅读')[0],rows('0','达标 0 次\n— 共计 0 分钟 —\n达成：\n下次先学：无'));
const generator=`def unfinished(items):
    for item in items:
        if item.gap() > 0:
            yield item

def next_focus(items):
    first = next(unfinished(items), None)
    return "无" if first is None else first.subject

`;
lib=lib.replace(focus,generator);
const waiting='print("待继续：" + "、".join([item.subject for item in unfinished(items)]))\n';
const body=cols+items+detail+tail+foot+goalLine+firstFocus+waiting;
code=imports+lib+start+body;
const continued=(x='',y='')=>detailed('\n下次先学：阅读\n待继续：阅读、听力'+x,'\n下次先学：绘画\n待继续：绘画'+y);
step(20,'用同一条规则列出所有未完成科目','把发现未满一小时的逻辑放进生成器 unfinished(items)，逐个 yield 实例。next_focus 取第一个；末尾再用新生成器展示完整名单。','生成器只向前走。要重新包含第一项，就再调用一次 unfinished，而不是接着上次的位置读。',['yield','next'],...continued());


// Read and validate everything before presenting any totals.
const indent=text=>text.trimEnd().split('\n').map(l=>l && '    '+l).join('\n')+'\n';
const show=`def show(records):
${indent(header+'totals = group(records)\n'+body)}
`;
lib+=show;
const readStrict=`def read_records():
    records = []
    for i in range(int(input())):
        subject, raw = input().split()
        n = int(raw)
        if n < 0:
            raise ValueError("负数")
        records.append(entry(subject, n))
    return records

`;
const normal=continued()[0].target.trimEnd(), other=continued()[1].target.trimEnd();
const empty=book+'\n达标 0 次\n— 共计 0 分钟 —\n达成：\n下次先学：无\n待继续：';
const error='记录格式有误';
const safe=`try:
    records = read_records()
except ValueError:
    print("记录格式有误")
else:
    show(records)
`;
code=imports+lib+readStrict+safe;
step(22,'坏记录不再变成一张假报告','把已有的打印部分收进 show(records)，包括标题。用 read_records() 读取条数和明细。现在每条都必须有科目和整数分钟，用两个变量解包 split 的结果，负数主动抛 ValueError。\n捕获 ValueError 时只显示“记录格式有误”。全部读完才调用 show。','先收齐记录再打印，否则最后一条有错时，前面已经打印了半份报告。',['try','raise','ValueError','except'],sample(a,normal),sample('2\n阅读 30\n编程 -1',error));
const short='2\n阅读 20';
const catchShort=safe.replace('except ValueError:', 'except EOFError:\n    print("缺少记录")\nexcept ValueError:');
code=imports+lib+readStrict+catchShort;
step('focus-specific-exceptions','分清漏了一行和写错数字','如果首行说有两条记录，实际只给了一条，input 会读到结尾。单独捕获 EOFError 并显示“缺少记录”。写了 two 这样的时长仍按原格式错误处理。','没有下一行和下一行的内容不对，需要给用户两种不同的提示。只包住读取部分。',['EOFError','ValueError'],sample(short,'缺少记录'),sample('1\n听力 two',error),sample(b,other));
imports='from contextlib import contextmanager\n'+imports;
const framed=`@contextmanager
def page():
    print("学习报告")
    try:
        yield
    finally:
        print("报告结束")

`;
const framedRun='with page():\n'+indent(catchShort);
const page=text=>`学习报告\n${text}\n报告结束`;
const frameSamples=[sample(a,page(normal)),sample(short,page('缺少记录'))];
code=imports+lib+readStrict+framed+framedRun;
step(21,'给报告加上统一的起止行','用 contextmanager 写 page()。进入时打印“学习报告”，yield 交出控制权，finally 打印“报告结束”。把之前的 try 语句整体放进 with page()。','把进入和离开放在同一个地方维护。无论正常显示还是只显示错误，最后一行都一样。',['with','yield','finally','contextmanager'],...frameSamples);
const main=run=>`def main():
${indent(run)}
if __name__ == "__main__":
    main()
`;
code=imports+lib+readStrict+framed+main(framedRun+'print("已生成 1 份报告")');
step(23,'让统计函数可以被别的脚本导入','把 with 及其内部步骤搬进 main，退出 with 后打印“已生成 1 份报告”。仅在作为主程序运行时调用 main，导入模块不应询问输入或打印。','函数定义可以放在入口判断之前；需要加保护的是调用 main() 的那一行。',['__name__','def main','if'],...frameSamples.map(c=>({...c,target:c.target+'已生成 1 份报告\n'})));
imports='from pathlib import Path\nfrom tempfile import TemporaryDirectory\n'+imports;
const saveRound=`with TemporaryDirectory() as folder:
    path = Path(folder) / "记录.txt"
    path.write_text(input(), encoding="utf-8")
    text = path.read_text(encoding="utf-8")
subject, raw = text.split()
show([entry(subject, int(raw))])`;
const one=other.replace('达标 2 次','达标 1 次');
const zero='我的学习记录\n1. 阅读：0 分钟，还差 60 分钟\n达标 0 次\n— 共计 0 分钟 —\n达成：\n下次先学：阅读\n待继续：阅读';
code=imports+lib+framed+main('with page():\n'+indent(saveRound));
step(24,'让一条记录走一遍文件','保留入口、page 和 show，拿掉条数读取与末行计数。本次只给一行合法的“科目 分钟”。在 TemporaryDirectory 中用 Path 写入 UTF-8 的记录.txt 再读回。用读回的文字生成一条 entry，放进列表交给 show。','网页的运行目录不能作为你的长期存档；在 with 内完成读回，退出后仍然可以使用已经读出的文字。',['Path','write_text','read_text','TemporaryDirectory'],sample('绘画 40',page(one)),sample('阅读 0',page(zero)));
const fileRound=`with TemporaryDirectory() as folder:
    path = Path(folder) / "记录.txt"
    with path.open("w", encoding="utf-8") as out:
        for i in range(int(input())):
            out.write(input() + "\\n")
    records = []
    with path.open(encoding="utf-8") as source:
        for line in source:
            subject, raw = line.split()
            records.append(entry(subject, int(raw)))
show(records)`;
code=imports+lib+framed+main('with page():\n'+indent(fileRound));
step('focus-file-text-boundary','把多次记录分行保存','恢复首行条数，后面每行一条合法记录。用两段 with 分开写和读：每写一条都补换行。再逐行拆分，转成记录列表并生成报告。','第一段 with 结束后再开始读，缓冲区里的文字才已写完。条数不是记录，不要把第一行也写进去。',['with','open','write'],sample(a,page(normal)),sample('0',page(empty)));
const valid=`def valid(n):
    return type(n) is int and n >= 0

`;
lib+=valid;
code=imports+lib+framed+main(fileRound.replace('show(records)',`for n in [records[0]["minutes"], raw, True, -1]:
    print(valid(n))
print("通过检查的记录", sum(1 for row in records if valid(row["minutes"])))`));
step('focus-value-type','给分钟数装一道类型检查','沿用文件写入和读回，至少输入一条记录，分钟写成整数，这次可能出现负数。先不出报告，单独检查新函数 valid(n)：只有非负整数才返回 True。依次检查首条记录的整数分钟、末条未转换的文字、True、-1。最后调用同一个函数，统计读回的记录里有几条分钟数合格。','True 不能算成 1 分钟。用 type(n) is int 先检查类型，再用 and 检查范围。',['type','is','and'],sample('1\n阅读 0','True\nFalse\nFalse\nFalse\n通过检查的记录 1'),sample('3\n阅读 -2\n听力 20\n绘画 5','False\nFalse\nFalse\nFalse\n通过检查的记录 2'));
imports='import json\nimport sys\n'+imports.replace('from tempfile import TemporaryDirectory\n','');
const validate=`def clean(raw):
    if not isinstance(raw, list):
        raise ValueError()
    records = []
    for data in raw:
        if not isinstance(data, dict):
            raise ValueError()
        name = data.get("subject")
        n = data.get("minutes")
        if not isinstance(name, str) or not name.strip() or not valid(n):
            raise ValueError()
        records.append(entry(name.strip(), n))
    return records

`;
const source=`def source_text():
    if len(sys.argv) > 1:
        return Path(sys.argv[1]).read_text(encoding="utf-8-sig")
    return sys.stdin.read()

`;
const fromText=`def parse(text):
    return json.loads(text)

`;
const content=`with page():
    try:
        records = clean(parse(source_text()))
    except (ValueError, OSError):
        print("记录格式有误")
    else:
        show(records)`;
const js='[{"subject":" 阅读 ","minutes":25},{"subject":"听力","minutes":10},{"subject":"阅读","minutes":15}]';
const bad='[{"subject":"阅读","minutes":true}]';
code=imports+lib+framed+source+fromText+validate+main(content);
step(25,'用真正的 JSON 文件生成报告','保留 valid 和 show，替换临时文件试验。将读入、解析、检查分成三个函数。传文件名时，Path(sys.argv[1]).read_text(encoding="utf-8-sig") 读取文件；网页没有文件参数，用 sys.stdin.read() 一次读完。用 json.loads 解开数组。\n每项应是字典。subject 必须是去掉两端空白后非空的字符串，minutes 必须通过 valid。用 entry 建新记录。还原 page 外框，解析、校验或读取失败时，框内只显示“记录格式有误”。','先用 isinstance 检查外层列表和每个字典，确认名字是字符串后再 strip。读取异常用 OSError，格式问题用 ValueError。',['json','loads','isinstance','read_text','valid'],sample(js,page(normal)),sample(bad,page(error)),sample('[]',page(empty)));
imports='import csv\nfrom io import StringIO\n'+imports;
let parser=`def parse(text):
    if text.lstrip().startswith("["):
        return json.loads(text)
    table = csv.DictReader(StringIO(text), strict=True)
    if table.fieldnames != ["subject", "minutes"]:
        raise ValueError()
    rows = []
    for data in table:
        raw = data.get("minutes")
        if None in data or raw is None:
            raise ValueError()
        data["minutes"] = int(raw)
        rows.append(data)
    return rows

`;
const run=content.replace('ValueError, OSError','ValueError, OSError, csv.Error');
const csv='subject,minutes\n绘画,20\n绘画,20';
const quoted='subject,minutes\n"绘画,素描",40';
const textCode=(runner=run)=>imports+lib+framed+source+parser+validate+main(runner);
code=textCode();
step(26,'也能处理表格导出的 CSV','如果去掉左侧空白后以 [ 开头，沿用 JSON；否则把文字交给 StringIO 和 csv.DictReader，按顺序要求 subject,minutes 两列。CSV 分钟是文字，先转整数，再走同一套校验。\n多列或缺列要报错。使用 strict=True 并把 csv.Error 也纳入原来的错误提示。','带引号的名称里也可能有逗号。不要自己 split(",")。多出的列会出现在 None 键下，缺少的值会是 None。',['DictReader','StringIO','loads'],sample(quoted,page(one.replaceAll('绘画','绘画,素描'))),sample(js,page(normal)),sample('subject,minutes\n听力,2,5',page(error)));
imports='import re\n'+imports;
parser=parser.replace('raw is None:', 'raw is None or not re.fullmatch(r"[0-9]+", raw):');
code=textCode();
step(27,'把含糊的分钟数拦在导入前','CSV 的 minutes 只接收一串半角数字，可以有前导零。用 re.fullmatch 在 int 之前检查整格。+20、20分、空格都拒绝。JSON 仍按原来规则。','搜索到 20 不代表整格合法。匹配整个字段可以把额外的符号也检查出来。',['fullmatch','DictReader'],sample(csv,page(other)),sample('subject,minutes\n阅读,+20',page(error)),sample('subject,minutes\n阅读,00',page(zero)));
imports='from datetime import date, timedelta\n'+imports;
parser=parser.replace('!= ["subject", "minutes"]','not in (["subject", "minutes"], ["date", "subject", "minutes"])').replace('if None in data','if ("date" in data and data["date"] is None) or None in data');
const dated=validate.replace('        records.append(entry(name.strip(), n))',`        item = entry(name.strip(), n)
        if "date" in data:
            text = data["date"]
            if not isinstance(text, str) or not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", text):
                raise ValueError()
            day = date.fromisoformat(text)
            item["week"] = (day - timedelta(days=day.weekday())).isoformat()
        records.append(item)`);
lib+=framed+source+parser+dated;
const weekly=`def weeks(records):
    groups = {}
    for row in records:
        key = row.get("week", "未标日期")
        if key not in groups:
            groups[key] = []
        groups[key].append(row)
    return groups

`;
lib+=weekly;
const dates='date,subject,minutes\n2026-01-05,阅读,0\n2025-12-31,绘画,20\n2026-01-04,绘画,20';
const week1='周一 2025-12-29\n'+other,week2='周一 2026-01-05\n'+zero;
const invalidDate='date,subject,minutes\n2026-02-29,绘画,20';
const weekHeader=`def heading(key):
    if key == "未标日期":
        return key
    return "周一 " + key

`;
lib+=weekHeader;
let reports=`def report(records):
    groups = weeks(records)
    for key in groups:
        print(heading(key))
        show(groups[key])

`;
const reportRun=run.replace('show(records)','report(records)');
const compose=()=>imports+lib+reports+main(reportRun);
code=compose();
step(28,'把同一周的记录放在一起','新增可选的 date 字段。CSV 有日期时表头为 date,subject,minutes。先检查是 YYYY-MM-DD 文字，再用 date.fromisoformat 检查真实日期。\n每个日期减去 timedelta(days=day.weekday()) 就是那周的周一。以它的 isoformat() 为键分组，按首次遇到的顺序逐组输出“周一 日期”和原报告。没有 date 键的统一放在“未标日期”，空列表只显示外框。','同一周可能跨年，用周一的完整日期就不会混淆。周一的 weekday() 是 0，周日是 6。',['fromisoformat','timedelta','weekday'],sample(dates,page(week2+'\n'+week1)),sample(invalidDate,page(error)),sample(csv,page('未标日期\n'+other)));
reports=reports.replace('in groups:', 'in sorted(groups):');
code=compose();
step('focus-sort-copy','把周报按先后排列','记录可以乱序导入。改用 sorted 排列分组键，先显示最早一周，“未标日期”排在末尾。不要修改每周记录的输入顺序。','年月日都补齐了位数，按文本顺序排就和日期顺序一致。周内谁先出现暂时保持不变。',['sorted'],sample(dates,page(week1+'\n'+week2)),sample(js,page('未标日期\n'+normal)));
imports='from collections import Counter, deque\n'+imports;
const extras=`def activity(rows):
    counts = Counter(row["subject"] for row in rows)
    recent = deque(maxlen=2)
    for row in rows:
        recent.append(row["subject"])
    print(f"记录 {total(counts.values())} 次，{len(counts)} 科")
    print("最近录入：" + "、".join(recent))

`;
lib+=extras;
reports=reports.replace('show(groups[key])','show(groups[key])\n        activity(groups[key])');
const w1=week1+'\n记录 2 次，1 科\n最近录入：绘画、绘画',w2=week2+'\n记录 1 次，1 科\n最近录入：阅读';
const both=w1+'\n'+w2, noDate='未标日期\n'+normal+'\n记录 3 次，2 科\n最近录入：听力、阅读';
code=compose();
step(29,'显示每周的记录次数和最近两条','每份周报末尾再加两行。把明细里的科目交给 Counter，输出次数之和与不同科目数。再建一个 maxlen=2 的 deque，按录入顺序逐个追加科目，用顿号显示最后两条。','同一科可以出现两次。这里说的最近是最后录入，并不是按学习日期重新排列。每周都要新建队列。',['Counter','deque'],sample(dates,page(both)),sample(js,page(noDate)));
imports='import unittest\n'+imports;
const tests=`class Checks(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(group([]), {})

    def test_boolean(self):
        with self.assertRaises(ValueError):
            clean([entry("阅读", True)])

def self_check():
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(Checks)
    result = unittest.TestResult()
    suite.run(result)
    print("自检", result.testsRun, result.wasSuccessful())

`;
lib+=tests;
const checked=reportRun.replace('with page():','if sys.argv[1:] == ["--test"]:\n    self_check()\n    return\nwith page():').replace('records = clean(parse(source_text()))','text = source_text()\n        if text.strip() == "--test":\n            self_check()\n            return\n        records = clean(parse(text))');
const render=(start=checked)=>imports+lib+reports+main(start);
const testCase=sample('--test',page('自检 2 True'));
code=render();
step(30,'给自己的报告装上自检','写两个 unittest 测试：空列表的总账是空字典；布尔分钟会让 clean 抛 ValueError。用 TestResult 接住 suite.run 的结果，显示测试个数和是否成功。\n网页输入 --test 时在 page 内运行自检；本机命令行传 --test 时直接运行自检。两种情况都不再解析记录。','用 assertEqual 比较空字典，with self.assertRaises(ValueError) 检查应抛出的异常。测试数从 result.testsRun 读取。',['TestCase','assertRaises','TestResult'],testCase,sample(dates,page(both)));
imports='from concurrent.futures import ThreadPoolExecutor\n'+imports;
const groupParallel=`def week_total(rows):
    return total(row["minutes"] for row in rows)

`;
lib+=groupParallel;
reports=`def report(records):
    groups = weeks(records)
    keys = sorted(groups)
    with ThreadPoolExecutor(max_workers=2) as pool:
        totals = list(pool.map(week_total, [groups[k] for k in keys]))
    for key, minutes in zip(keys, totals):
        print(heading(key))
        show(groups[key])
        activity(groups[key])
        print("周合计", minutes)

`;
const combined=(x,y)=>w1+'\n'+x+'\n'+w2+'\n'+y;
code=render();
step(31,'让不同周的统计各自完成','写 week_total(rows) 算一周的总分钟。按排好的周顺序把各周记录交给最多两个线程的线程池，用 map 取回结果。主线程用 zip 配回周名，追加“周合计 数字”。','工作线程只算数，不直接打印。这里练的是如何按提交顺序收结果，小报告不一定算得更快。',['ThreadPoolExecutor','map','zip'],sample(dates,page(combined('周合计 40','周合计 0'))),sample(js,page(noDate+'\n周合计 50')));
imports='import asyncio\n'+imports;
lib+=`async def advice(n):
    await asyncio.sleep(0)
    blocks = math.ceil(n / 20)
    return f"20 分钟时段：{blocks}"

async def suggestions(totals):
    return await asyncio.gather(*(advice(n) for n in totals))

`;
reports=reports.replace('    for key, minutes in zip(keys, totals):','    notes = asyncio.run(suggestions(totals))\n    for key, minutes, note in zip(keys, totals, notes):').replace('print("周合计", minutes)','print("周合计", minutes)\n        print(note)');
const totals=(n)=>`周合计 ${n}\n20 分钟时段：${Math.ceil(n/20)}`;
const allWeeks=combined(totals(40),totals(0));
const single=noDate+'\n'+totals(50);
code=render();
step(32,'按周收集学习时段建议','把第 30 课的向上取整用回来。写一个协程，先 await asyncio.sleep(0) 模拟等待，再返回“20 分钟时段：段数”。在另一个协程中用 gather 按周收集建议，主程序用 asyncio.run 执行。每周合计下方显示对应建议。','gather 要接收各个协程，可以用星号展开。这里没有实际网络请求，只用一次让步来练习等待和收集。',['async','await','gather','ceil'],sample(dates,page(allWeeks)),sample(js,page(single)));
imports='import logging\n'+imports;
const logged=checked.replace('with page():',`logging.basicConfig(level=logging.WARNING, stream=sys.stdout, format="%(levelname)s:%(message)s")
with page():`).replace('print("记录格式有误")','logging.warning("记录格式有误")');
const warning='WARNING:记录格式有误';
code=render(logged);
step(33,'把导入失败写成一行日志','将导入异常时的 print 改为 logging.warning。用 basicConfig 指定 stream=sys.stdout、最低级别 WARNING，格式为 %(levelname)s:%(message)s。成功的报告没有多余日志。','只说明是哪类问题，不要把用户输入的整份记录写进日志。保持 page 的结束行。',['logging','warning','basicConfig'],sample(bad,page(warning)),sample(dates,page(allWeeks)));
lib=lib.replace('items = [Session(name, n) for name, n in pairs]',`pairs = sorted(pairs, key=lambda pair: (-pair[1], pair[0]))
    items = [Session(name, n) for name, n in pairs]`);
const tie='subject,minutes\nB,20\nA,20';
const tied='未标日期\n我的学习记录\n1. A：20 分钟，还差 40 分钟\n2. B：20 分钟，还差 40 分钟\n达标 2 次\n— 共计 40 分钟 —\n达成：\n下次先学：A\n待继续：A、B\n记录 2 次，2 科\n最近录入：B、A\n'+totals(40);
code=render(logged);
step(34,'学习时间最多的科目排在最前面','在 show 创建 Session 列表之前，按总分钟从多到少排列 pairs，同分钟的按科目名升序。编号、达成名单和待继续名单都跟随新顺序，最近录入仍按原始记录。','让 key 返回 (-分钟, 科目名) 这个元组。不能把整个排序反转，否则并列时名字也会倒过来。',['sorted','key'],sample(tie,page(tied)),sample(dates,page(allWeeks)));
lib=lib.replace('        if not isinstance(data, dict):','        if data is None:\n            continue\n        if not isinstance(data, dict):');
const cleaned=logged.replace('        records = clean(parse(text))','        raw = parse(text)\n        records = clean(raw)').replace('        report(records)','        print("忽略空行", len(raw) - len(records))\n        report(records)');
const mixed='[null,{"subject":"  绘画  ","minutes":20},{"subject":"绘画","minutes":20}]';
const mixedOut='未标日期\n'+other+'\n记录 2 次，1 科\n最近录入：绘画、绘画\n'+totals(40);
code=render(cleaned);
step(35,'清洗空记录，给出处理数量','导出数据中有时会出现 JSON 的 null，读进来是 None。让 clean 跳过这种整行空值，仍返回全新的列表。不要修改输入，也不要跳过错误字段。\n在 main 中用清洗前后的长度差显示“忽略空行 数量”，再出报告。其他错误仍然只输出警告。','整行 null 可以忽略，某条记录的 minutes 为 null 则是数据错误。不要把 0 误当空值。',['None','continue','len'],sample(mixed,page('忽略空行 1\n'+mixedOut)),sample(bad,page(warning)),sample('[null]',page('忽略空行 1')));
const finalRun=cleaned.replace('        report(records)',`        if not records:
            print("暂无记录")
        else:
            report(records)
        print(footer(*(row["minutes"] for row in records), label="全部"))`);
code=render(finalRun);
// The finished report names the three different thresholds explicitly.
replace('达标 {count_sessions(records)} 次','单次满 20 分钟：{count_sessions(records)} 次');
replace('"达成：" + "、".join(select(pairs, reached))','"累计满 30 分钟：" + ("、".join(select(pairs, reached)) or "无")');
replace('"待继续：" + "、".join([item.subject for item in unfinished(items)])','"未满 60 分钟：" + ("、".join([item.subject for item in unfinished(items)]) or "无")');
const named=text=>text.replaceAll('达标 ','单次满 20 分钟：').replaceAll('达成：\n','达成：无\n')
  .replaceAll('达成：','累计满 30 分钟：').replaceAll('待继续：','未满 60 分钟：');
const finish=(text,n,ignored=0)=>page(`忽略空行 ${ignored}\n${text}\n— 全部 ${n} 分钟 —`);
step(36,'交付我的学习周报','这次要让没上过这门课的人也能读懂周报。先把 show 里的三个标签写明白：“单次满 20 分钟”数次数，“累计满 30 分钟”和“未满 60 分钟”列科目。名单为空就写“无”。\n保留原有的分周报告。末尾用 footer 算出所有周的总分钟数，标签改为“全部”，每次学习只算一次。\n空数组或清洗后没有记录时，显示“暂无记录”和 0 分钟的总计。数据有错时照旧只警告，不打印半份报告。保留 --test 自检和文件入口。\n通过后下载自己的纪念包。试着修改 records.csv 里的一条记录，运行 python -X utf8 main.py records.csv，看看周合计和全部时长是否一起变了。','用原始明细清洗后的 records 计算总数，不要把周合计再加一次。命令行传文件名时读文件；网页只粘贴内容，不填文件路径。',['DictReader','loads','fromisoformat','group','footer','read_text','unittest','warning'],sample(dates,finish(named(allWeeks),40)),sample(mixed,finish(named(mixedOut),40,1)),sample('[]',finish('暂无记录',0)),sample(bad,page(warning)));

import {projectStart} from './project-history.js';
export {restoreProject,checkpoint,projectHistory} from './project-history.js';
export const projectBase=projectStart(journey);
