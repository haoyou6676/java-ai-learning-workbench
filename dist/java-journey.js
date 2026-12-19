// Only generate the teaching examples here. Never patch a learner's source:
// the next editor starts from their entire last successful submission.
const indent = text => text.split('\n').map(line => line && '    ' + line).join('\n');
export function mainFile(statements) {
  return `public class Main {\n    public static void main(String[] args) {\n${indent(indent(statements))}\n    }\n}\n`;
}
export const journey = new Map();
let body = '', members = '', imports = '', signature = '', sample = '', alternate = '';
const print = expr => `System.out.println(${expr});`;
const append = line => { body += '\n' + line; };
const add = code => { members += '\n\n' + indent(code); };
const edit = (before, after) => {
  if (body.includes(before)) body = body.replace(before, () => after);
  else if (members.includes(before)) members = members.replace(before, () => after);
  else throw Error('No such project line: ' + before);
};
function step(id, title, description, hint, token, output, other, options = {}) {
  const fragment = ['J01','J05','J06','J07','J08'].includes(id);
  const answer = fragment ? body : imports + mainFile(body).replace('args) {', `args)${signature} {`).replace(/\n}\n$/, () => members + '\n}\n');
  const target = output + '\n';
  const requirements = token ? token.split(' ').map(word => ({any:[word],message:`试着把 ${word} 用在「${title}」里，再运行一次。`})) : [];
  journey.set(id, { id, track:'journey', title, description, explanation:hint, answer, fragment, target, stdin:sample,
    requirements, hints:[hint, token ? `在上一版里找到需要改的地方。本次用到：${token}。` : description,
      other ? `再试一组输入：\n${alternate}应该看到：\n${other}` : `逐行检查，最后一行应该是：${output.split('\n').at(-1)}`],
    ...(other ? {verificationCases:[{stdin:alternate,target:other+'\n'}]} : {}), ...options });
}
const banner = '学习待办';
const heading = print('"学习待办"');
body = heading + '\n' + print('"读书"');
step('J01','写下清单的第一行','你要做一个每天都能用的学习待办。第一版只做一件事：用两条 println，先显示“学习待办”，下一行显示“读书”。','第一行是程序名，第二行才是任务。每条语句写完，都用英文分号收尾。','',banner+'\n读书',null,{printCount:2});
append('int minutes = 20;\n'+print('minutes'));
const timed = (title, n) => `${banner}\n${title}\n${n}`;
const variables = {minutes:'int',title:'String'};
step('J05','给读书留出 20 分钟','保留清单和任务，在下面用 int 变量 minutes 记住 20。第三行输出这个变量。','把 minutes 放在 println 的括号里，不要给变量名加引号。','',timed('读书',20),null,{requires:{minutes:'int'},cases:[{values:{minutes:35},output:timed('读书',35)}]});
edit(print('"读书"'),'String title = "读书";\n'+print('title'));
step('J06','让任务可以改名','把第二行的“读书”存进 String 变量 title，再用 title 输出。这样以后换任务就不用改打印语句了。','这次运行外观不变。把 title 的初值改成“画画”试试，第二行应该跟着变化。','',timed('读书',20),null,{requires:variables,cases:[{values:{title:'画画',minutes:8},output:timed('画画',8)}]});
append('minutes += 5;\n'+print('minutes'));
step('J07','多留 5 分钟复习','先保留原时长，再给同一个 minutes 增加 5 分钟。新起一行显示调整后的时长。','不是重新声明一个 minutes，而是取出旧值、加 5、再存回原处。','',timed('读书',20)+'\n25',null,{requires:variables,updates:['minutes'],cases:[{values:{minutes:9},output:timed('读书',9)+'\n14'}]});
append(print('minutes / 10')+'\n'+print('minutes % 10'));
step('J08','拆成十分钟一段','在末尾再输出两行：调整后的时间能排满多少个 10 分钟，还剩多少分钟？直接用 minutes 算。','25 分钟是 2 段加 5 分钟。整段用 / 算，零头用 % 算。','',timed('读书',20)+'\n25\n2\n5',null,{requires:variables,updates:['minutes'],cases:[{values:{minutes:35},output:timed('读书',35)+'\n40\n4\n0'}]});
append('boolean full = minutes % 10 == 0;\n'+print('full'));
const demo = timed('读书',20)+'\n25\n2\n5\nfalse';
step('J03-1','看看时间能否正好分完','现在外框也可以编辑了。保留 main 里的旧代码，在最后用 boolean 变量 full 表示余数是不是 0，并输出它。','5 和 0 并不相等，所以这一版最后显示 false。判断相等用两个等号。','boolean',demo);
append('double blocks = minutes / 10.0;\n'+print('blocks'));
step('J03-2','把半段也算进去','再算一个带小数的段数 blocks，用 double 保存并输出。上面的整数段数仍然保留。','先做整数除法再存入 double 已经丢了小数。让除数本身带小数。','double',demo+'\n2.5');
append('int whole = (int) blocks;\n'+print('whole'));
step('J03-3','从小数段数取出整段','用 (int) 把 blocks 转成 whole，再输出 whole，与之前的整数除法对照。','时长为正时去掉小数部分就是完整段数；2.5 不会四舍五入成 3。','whole',demo+'\n2.5\n2');
imports = 'import java.util.Scanner;\n\n';
const scan = 'Scanner in = new Scanner(System.in);';
edit('int minutes = 20;',scan+'\nint minutes = in.nextInt();');
sample='20\n'; alternate='35\n';
const raw = (title,n) => [timed(title,n),n+5,Math.floor((n+5)/10),(n+5)%10,(n+5)%10===0,((n+5)/10).toFixed(1),Math.floor((n+5)/10)].join('\n');
step('J04-1','从键盘接收时长','把固定的 20 换成 Scanner 读入的整数。先在文件最上面导入 java.util.Scanner，再在 main 里创建读取器 in。','读到的是原时长，复习的 5 分钟还是由你的程序加上。','Scanner nextInt',raw('读书',20),raw('读书',35));
edit('int minutes = in.nextInt();','int minutes = Integer.parseInt(in.nextLine());');
append(print('"原计划 " + (minutes - 5)'));
step('J04-2','从一整行取出原计划','改用 in.nextLine() 读整行，再用 Integer.parseInt 转成整数。末尾补一行“原计划 ”和最初的分钟数。','加过 5 分钟后，先用括号算回原值，再拼接文字。','parseInt nextLine',raw('读书',20)+'\n原计划 20',raw('读书',35)+'\n原计划 35');
const read = `${heading}\n${scan}\nint minutes = in.nextInt();\nin.nextLine();\nString title = in.nextLine();`;
body = `${read}\n${print('title')}\nminutes += 5;\n${print('minutes + " 分钟"')}`;
sample='20\n读书\n'; alternate='5\n练 Java\n';
const card=(t,n)=>`${banner}\n${t}\n${n} 分钟`;
let a=card('读书',25), b=card('练 Java',10);
step('J04-3','输入自己的任务','清理试算输出，只留程序名、任务名和加过 5 分钟的总时长。用 nextInt 读第一行，再用 nextLine 读第二行的完整任务名。','第一次 nextLine 收走数字所在行的尾巴，第二次才读到任务名。任务名中间可以有空格。','nextInt nextLine',a,b);
append('if (minutes >= 20) System.out.println("专注");\nelse System.out.println("短练");');
step('J05-1','判断要不要专注一阵','在卡片最后加一行。总时长至少 20 分钟就输出“专注”，否则输出“短练”。','判断放在加 5 分钟之后，等于 20 也走第一条路。','if else',a+'\n专注',b+'\n短练');
const level=`if (minutes >= 20 && minutes <= 40) System.out.println("专注");
else if (minutes > 40) System.out.println("分次");
else System.out.println("短练");`;
body=body.split('\nif (')[0]+'\n'+level;
alternate='40\n练 Java\n'; b=card('练 Java',45);
step('J05-2','给较长的任务安排休息','把专注区间限制在 20 到 40 分钟（含两端），用 && 同时检查。超过 40 输出“分次”，低于 20 仍输出“短练”。','先看是否落在区间内；不在区间时，再区分太长和太短。','&&',a+'\n专注',b+'\n分次');
append(`switch (minutes % 10) {
    case 0 -> System.out.println("整段");
    case 5 -> System.out.println("半段");
    default -> System.out.println("零头");
}`);
alternate='5\n练 Java\n';b=card('练 Java',10);
a+='\n专注\n半段'; b+='\n短练\n整段';
step('J05-3','给最后几分钟起个名字','保留时长建议。在末尾用 switch 看总分钟数除以 10 的余数：0 输出整段，5 输出半段，其余输出零头。','看的是余数，不是能分出的段数。25 的余数是 5。','switch',a,b);
append('int left = minutes;\nwhile (left >= 10) left -= 10;\n'+print('"剩余 " + left'));
step('J06-1','算出最后剩下多久','复制总分钟数到 left。每排满一段，就用 while 从 left 扣掉 10。最后输出“剩余 ”和余下分钟数。','恰好 10 分钟也能排一段。不要直接改 minutes，后面还要用它。','while',a+='\n剩余 5',b+='\n剩余 0');
append('for (int i = 1; i <= minutes / 10; i++) System.out.print(i);\nSystem.out.println();');
step('J06-2','给完整时间段编号','用 for 从 1 数到完整段数，在同一行紧挨着输出各段编号，再换行。零头不编号。','做两段时要看到 12，不是 01。循环内用 print，循环外用 println。','for',a+='\n12',b+='\n1');
const grid=`for (int i = 1; i <= minutes / 10; i++) {
    System.out.print(i + ":");
    for (int j = 0; j < 2; j++) System.out.print("+");
    System.out.println();
}`;
body=body.split('\nfor (')[0]+'\n'+grid;
a=a.slice(0,-2)+'1:++\n2:++'; b=b.slice(0,-1)+'1:++';
step('J06-3','画出五分钟刻度','把编号行改成时间表：外层每段占一行，先印编号和英文冒号；内层循环两次，每次印一个 +，代表 5 分钟。','换行应该在内层结束之后。第 2 段的两格仍从头开始画。','for',a,b);
add('static int total(int n) { return n + 5; }');
edit('minutes += 5;', 'minutes = total(minutes);');
step('J07-1','把复习时间交给方法','在 Main 内、main 外写 static int total(int n)，返回加上 5 之后的时长。用一次方法调用替代原来的 +=。','这次结果不变。方法返回的是新值，记得把它接回 minutes。','total return',a,b);
add('static int total(int n, int extra) { return n + extra; }');
edit('return n + 5;', 'return total(n, 5);');
append(print('"加练版 " + total(minutes - 5, 10)'));
step('J07-2','试算两种复习方案','重载 total(n, extra)，让旧方法转调它并默认加 5。在表末另算原时长加 10 的“加练版 ”，不要改变当前计划。','传入的是数字的副本。minutes 已经含有 5 分钟，比较前先扣回去。','extra',a+='\n加练版 30',b+='\n加练版 15');
add(`static int sum(int... parts) {
    int result = 0;
    for (int n : parts) result += n;
    return result;
}`);
edit('return n + extra;', 'return sum(n, extra);');
append(print('"加练两次 " + sum(minutes - 5, 5, 5)'));
step('J07-3','合计任意几段时长','写 sum(int... parts) 累加每一段，让双参数 total 调用它。末尾用原时长、5、5 三段算出“加练两次 ”。','用 for (int n : parts) 依次拿到每个分钟数。两次 5 应与一次 10 相同。','sum parts',a+='\n加练两次 30',b+='\n加练两次 15');
const table=body.slice(body.indexOf('minutes = total'));
add('static void schedule(int minutes) {\n'+indent(table)+'\n}');
const arr='int[] parts = {minutes, 5};';
body=read+'\n'+arr+'\n'+print('title + "：" + parts[0] + "+" + parts[1]');
a=banner+'\n读书：20+5'; b=banner+'\n练 Java：5+5';
step('J08-1','把两段计划放进数组','保留前面的输入和三个方法。把 main 里读完标题后的试算表整段移到 static void schedule(int minutes)，以后排计划会用到它。main 改成简版：把原时长、5 存入 int[] parts，用两个下标输出“任务：原时长+复习时长”。','0 是第一个位置，1 是第二个。用中文冒号和英文加号连接。','[ parts',a,b);
append('int[][] plans = {parts, {minutes, 10}};\nfor (int[] p : plans) System.out.println(sum(p));');
step('J08-2','比较普通版和加练版','增加二维数组 plans，第一行用刚才的 parts，第二行放原时长和 10。逐行调用 sum 输出总分钟数。','遍历取出的每一行本身就是 int[]，可以直接传给 sum。','plans sum',a+='\n25\n30',b+='\n10\n15');
imports=imports.replace('Scanner','*');
edit('int[][] plans = {parts, {minutes, 10}};',`int[] longer = Arrays.copyOf(parts, parts.length);
longer[1] = 10;
int[][] plans = {parts, longer};`);
append(print('"原版复习 " + parts[1]'));
step('J08-3','让两份方案互不影响','导入 java.util.Arrays。用 Arrays.copyOf 复制 parts，副本第二项改成 10，再放入 plans 第二行。最后输出“原版复习 ”和原数组第二项。','直接赋值会让两份方案指向同一个数组。改完副本，原版仍应是 5。','copyOf',a+='\n原版复习 5',b+='\n原版复习 5');
edit('String title = in.nextLine();','String title = in.nextLine().strip();\nif (title.isEmpty()) title = "未命名";');
sample='20\n  读书  \n'; alternate='5\n   \n';b=b.replace('练 Java','未命名');
step('J09-1','整理粘贴来的标题','读入标题后去掉两端的空白；如果整理后没有内容，就用“未命名”。保留标题中间的空格。','先 strip 再判断 isEmpty。只有空格的任务也要有名字。','strip isEmpty',a,b);
body=body.slice(0,body.indexOf(arr))+'System.out.println(plan(title, minutes));';
add(`static String plan(String title, int minutes) {
    int[] parts = {minutes, 5};
    int[] longer = Arrays.copyOf(parts, parts.length);
    longer[1] = 10;
    StringBuilder report = new StringBuilder(title);
    report.append("：").append(sum(parts)).append(" / ").append(sum(longer));
    return report.toString();
}`);
a=banner+'\n读书：25 / 30'; b=banner+'\n未命名：10 / 15';
step('J09-2','把计划装进一行报告','把建数组和计算移到 static String plan(String title, int minutes)。用 StringBuilder 拼出“标题：普通总时长 / 加练总时长”。main 读完标题只打印方法返回的报告。','两份数组都交给 sum。append 按顺序把片段接在一起，最后 return report.toString()。','StringBuilder append',a,b);
edit('return report.toString();','return report.append(" · ").append(title.codePointCount(0, title.length())).append(" 字").toString();');
alternate='5\n读🌙\n';b=banner+'\n读🌙：10 / 15';
step('J09-3','带上标题的码点数','在 plan 的报告后追加“ · N 字”。这里按 Unicode 码点数统计标题，试试“读🌙”，应当算 2。','codePointCount 的结束位置填 title.length()，它和最终计数不一定相同。','codePointCount',a+=' · 2 字',b+=' · 2 字');
// The original time table becomes the detailed view of the same plan.
const show = expression => { body=body.substring(0, body.lastIndexOf('\n')+1)+print(expression); };
const feature = (id,title,description,hint,token,expr,first,second) => {
  show(expr);
  step(id,title,description,hint,token,banner+'\n'+first,banner+'\n'+second);
};
add('static class Task {\n    String title;\n    int minutes;\n}');
edit('System.out.println(plan(title, minutes));',`Task t = new Task();
t.title = title;
t.minutes = minutes;
System.out.println(plan(t.title, t.minutes));`);
step('J10-1','把标题和时长装进一条任务','在 Main 里声明 static class Task，放入 String title 和 int minutes 两个字段。main 读完后新建 t，逐个填好字段，再从 t 取出它们生成原报告。','Task 描述每一条任务长什么样，t 是刚创建的那一条。先赋值再调用 plan。','Task new',a,b);
edit('int minutes;\n    }',`int minutes;
        Task(String title, int minutes) {
            this.title = title;
            this.minutes = minutes;
        }
    }`);
edit('new Task();\nt.title = title;\nt.minutes = minutes;', 'new Task(title, minutes);');
feature('J10-2','让任务出生时就填好资料','把两次赋值移进 Task 的双参数构造器。main 用 new Task(title, minutes)，把报告暂时换成输出“标题 原时长”。','this.title 是对象里的字段，等号右边的 title 是传给构造器的参数。','this','t.title + " " + t.minutes','读书 20','读🌙 5');
edit('Task t = new Task(title, minutes);','Task t = new Task(title, minutes);\nTask selected = t;\nselected.minutes += 5;');
feature('J10-3','从选中的任务修改时间','让 selected 也指向 t。通过 selected 加 5 分钟，最后仍从 t 读出标题和时长。','只创建一次对象。两个名字都指向这条任务，改一处，另一处也看得到。','selected','t.title + " " + t.minutes','读书 25','读🌙 10');
edit('int minutes;\n        Task','private int minutes;\n        int duration() { return minutes; }\n        Task');
edit('this.minutes = minutes;', 'this.minutes = minutes > 0 && minutes <= 1440 ? minutes : 25;');
edit('\nTask selected = t;\nselected.minutes += 5;', '');
alternate='0\n练习\n';
feature('J11-1','给时长加一道检查','取消上次临时的加时操作。minutes 改成 private，构造时只接收 1 到 1440，其他值暂用 25。通过 duration() 输出时长，标题照旧。','一天最多 1440 分钟。判断原值是否在范围内，再把结果存入字段。','private duration','t.title + " " + t.duration()','读书 20','练习 25');
edit('String title;','private final String title;\n        public String name() { return title; }');
feature('J11-2','公开查看任务的入口','把 title 也设为 private final，提供 public String name()。把报告切回 plan，用两个读取方法拿数据。单文件练习不需要写 package。','Main 和内部类可以互访私有成员，但通过方法读取，今后拆文件更容易。','name private','plan(t.name(), t.duration())','读书：25 / 30 · 2 字','练习：30 / 35 · 2 字');
edit('static class Task {',`static class Task {
        static final int MAX = 1440;
        static int created;
        final int id = ++created;`);
edit('minutes <= 1440','minutes <= MAX');
feature('J11-3','按创建顺序给任务编号','把 1440 提成类常量 MAX。所有任务共用 static int created；每条任务用 final int id 记下前置自增后的值。改为显示“#编号 标题”。','计数器随类共享，id 各自保留。第一次 ++created 得到 1。','created MAX','"#" + t.id + " " + t.name()','#1 读书','#1 练习');
add(`static class Review extends Task {
    Review(String title, int minutes) { super(title, minutes); }
}`);
edit('Task t = new Task(title, minutes);','Task t = new Task(title, minutes);\nTask r = new Review(title, minutes);');
feature('J12-1','从同一条任务派生复习任务','新增 Review extends Task，构造时用 super 传入标题和时长。保留 t，接着创建一个 Task 类型的变量 r 指向新的 Review，改为输出 r 的编号和标题。','父类已经管理编号，子类不要再建一份计数器。','extends super','"#" + r.id + " " + r.name()','#2 读书','#2 练习');
edit('int duration() {', 'String label() { return name(); }\n        int duration() {');
edit('extends Task {','extends Task {\n        @Override String label() { return "复习：" + name(); }');
feature('J12-2','让复习任务自己加上前缀','给 Task 增加 label() 返回标题。Review 重写 label()，在标题前加“复习：”。并排输出 t 和 r 的标签，中间用空格分开。','r 虽然声明为 Task，实际对象却是 Review，所以会调用子类的版本。','Override label','t.label() + " " + r.label()','读书 复习：读书','练习 复习：练习');
edit('final int id = ++created;',`final int id = ++created;
        @Override public boolean equals(Object o) { return o instanceof Task x && id == x.id; }
        @Override public int hashCode() { return Integer.hashCode(id); }`);
feature('J12-3','同名不等于同一条任务','让 Task 的 equals 和 hashCode 只认编号。输出标题是否相同、两条任务是否相等、t 是否等于自己，空格分隔。','先用 instanceof 确认对方也是 Task，再比 id。哈希值也只由 id 决定。','equals hashCode','t.name().equals(r.name()) + " " + t.equals(r) + " " + t.equals(t)','true false true','true false true');
add(`abstract static class View {
    abstract String text(Task t);
    String row(Task t) { return "#" + t.id + " " + text(t); }
}
static class Compact extends View {
    String text(Task t) { return t.label() + " " + t.duration(); }
}`);
feature('J13-1','把清单每一行排整齐','新增抽象类 View，row(Task t) 负责“#编号 ”再接抽象方法 text(t)。实现 Compact 子类，让 text 返回标签、空格、分钟。改用 Compact 的 row 显示 r。','把每种视图都需要的编号放在父类，具体展示哪些字段留给子类。','abstract row','new Compact().row(r)','#2 复习：读书 20','#2 复习：练习 25');
add('interface Budget { default int cost() { return 5; } }');
edit('static class Task {','static class Task implements Budget {');
feature('J13-2','为每条任务留出复习时间','新增 Budget 接口，默认方法 cost() 返回额外的 5 分钟。Task 实现它。把最后的演示输出改成 t 的时长加 cost()。','接口给出默认值，调用者通过 t.cost() 取得它。','implements default','t.duration() + t.cost()','25','30');
add('interface Intensive { default int cost() { return 10; } }');
edit('implements Budget {','implements Budget, Intensive {\n        public int cost() { return Budget.super.cost(); }');
edit('extends Task {','extends Task {\n        public int cost() { return 10; }');
feature('J13-3','普通版和强化版选哪一个','再实现一个 Intensive 接口，默认 cost() 是 10。Task 明确选 Budget.super.cost()，Review 重写为 10。并排显示两种任务加时后的总分钟数。','同名默认方法需要主动做选择。用同一组原时长对比 t 与 r。','Intensive super','(t.duration()+t.cost()) + " " + (r.duration()+r.cost())','25 30','30 35');
add('enum State { TODO, DONE }');
edit('static int created;', 'static int created;\n        State state = State.TODO;');
feature('J14-1','给清单加上完成标记','声明枚举 State，只有 TODO 和 DONE 两种取值。每条 Task 初始 state 为 TODO。输出 t 的紧凑行，末尾加空格和状态。','用 State.TODO 初始化字段，而不是把字符串 "TODO" 写死在输出里。','enum TODO','new Compact().row(t) + " " + t.state','#1 读书 20 TODO','#1 练习 25 TODO');
edit('State state = State.TODO;',`State state = State.TODO;
        class Action { void finish() { state = State.DONE; } }`);
edit('Task r = new Review(title, minutes);','Task r = new Review(title, minutes);\nt.new Action().finish();');
feature('J14-2','只完成选中的那一条','在 Task 里加非静态内部类 Action，finish() 把所属任务标为 DONE。在 main 调用 t.new Action().finish()，再并排输出两条状态。','Action 绑定在 t 上，不会改动 r。','Action DONE','t.state + " " + r.state','DONE TODO','DONE TODO');
add('sealed interface Result permits Ok, Problem {}\nrecord Ok(Task task) implements Result {}\nrecord Problem(String reason) implements Result {}');
edit('t.new Action().finish();','Ok result = new Ok(t);');
feature('J14-3','给添加操作准备两种结果','用 sealed interface Result 限定结果：Ok 记录 Task task，Problem 记录 String reason，都用 record 实现。去掉刚才的完成动作，创建 Ok result 包装 t，打印包装里的任务标题。','record 的读取方法和分量同名。这个结果类型会在最后一课接入命令行。','sealed record','result.task().name()','读书','练习');
const input=`${heading}\n${scan}\nint minutes;\ntry { minutes = Integer.parseInt(in.nextLine()); }\ncatch (NumberFormatException e) { minutes = 25; }\nString title = in.nextLine().strip();`;
body=input+'\nTask t = new Task(title, minutes);\n';
alternate='半小时\n练习\n';
feature('J15-1','输入不是数字也能继续','把 main 的输入换成逐行读取，两行依次是时长和标题。第一行转整数时捕获 NumberFormatException，失败用 25。只创建 t，输出它的紧凑行。','nextLine 已吃掉换行符，不再需要额外跳过一行。','catch NumberFormatException','new Compact().row(t)','#1 读书 20','#1 练习 25');
edit('this.title = title;', 'if (title.isBlank()) throw new IllegalArgumentException("缺少标题");\n            this.title = title;');
const safe=`try {
    Task t = new Task(title, minutes);
    System.out.println(new Compact().row(t));
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage());
}`;
body=input+'\n'+safe;
alternate='5\n  \n';a=banner+'\n#1 读书 20'; b=banner+'\n缺少标题';
step('J15-2','拒绝空白任务','在 Task 构造器里检查空白标题，遇到时抛出 IllegalArgumentException，消息为“缺少标题”。main 在创建和打印的外层接住它，只显示异常消息。','用 isBlank 判断空白，getMessage 只取文字，不会打印整条异常栈。','throw isBlank',a,b);
body=heading+'\ntry (Scanner in = new Scanner(System.in)) {\n'+indent(body.split(scan+'\n')[1])+'\n}\n'+print('"录入结束"');
step('J15-3','结束录入时关掉读取器','把输入和建任务的代码整个放进 try (Scanner in = new Scanner(System.in)) 的大括号中，离开后统一输出“录入结束”。','不要在内部提早关闭 in。无论标题合不合格，最后都只输出一次结束语。','Scanner try',a+'\n录入结束',b+'\n录入结束');
const start=`${heading}\ntry (Scanner in = new Scanner(System.in)) {\n    int minutes = Integer.parseInt(in.nextLine());\n    String title = in.nextLine().strip();\n    Task t = new Task(title, minutes);`;
body=start+'\n    Box<Task> box = new Box<>(t);\n    System.out.println(box.value().name());\n}';
add('record Box<T>(T value) {}');
alternate='5\n练习\n';
step('J16-1','保留最近创建的任务','练习数据恢复为合法的两行。保留读取和建任务，暂时收起两个 catch 和结束语。写 record Box<T>(T value)，用 Box<Task> 包装 t，输出取出的任务标题。','把 Box 声明放在 Main 内、main 外。取出的 value() 已经是 Task。','Box value',banner+'\n读书',banner+'\n练习');
let setup=start+'\n    Box<Task> box = new Box<>(t);';
function tryStep(id,title,desc,hint,token,expr,one,two) {
  body=setup+'\n    '+print(expr)+'\n}';
  step(id,title,desc,hint,token,banner+'\n'+one,banner+'\n'+two);
}
add('static <N extends Number> double hours(N n) { return n.doubleValue() / 60; }');
sample='30\n读书\n';alternate='15\n练习\n';
tryStep('J16-2','分钟换算成小时','补一个泛型方法 hours(N n)，限定 N extends Number，先取 doubleValue 再除以 60。最后一行改为显示盒中任务对应的小时数。','整型分钟数会装箱。先变成浮点数，30 分钟才能算出 0.5。','Number doubleValue','hours(box.value().duration())','0.5','0.25');
add('static void copy(Box<? extends Task> from, List<? super Task> to) { to.add(from.value()); }');
setup+='\n    List<Task> tasks = new ArrayList<>();\n    copy(box, tasks);';
tryStep('J16-3','把最近任务送进清单','导入 java.util.*。写 copy，从 Box<? extends Task> 读出任务，添加到 List<? super Task>。main 新建 ArrayList 类型的 tasks，调用 copy 后打印首项标题。','from 是来源，to 是去处。用 tasks.get(0) 取第一项。','extends super List','tasks.get(0).name()','读书','练习');
setup+='\n    tasks.add(new Review(title, 10));\n    Map<Integer, Task> index = new LinkedHashMap<>();\n    Set<String> names = new HashSet<>();\n    for (Task x : tasks) { index.put(x.id, x); names.add(x.name()); }';
tryStep('J17-1','按编号找任务，按标题去重','再添加同名的 10 分钟 Review。用 LinkedHashMap 按编号索引两条任务，用 HashSet 收集原始标题。输出清单长度、标题种数和编号 2 的标签。','两条任务共享标题但编号不同。集合里放 name()，取出复习任务后用 label()。','Set Map','tasks.size()+" "+names.size()+" "+index.get(2).label()','2 1 复习：读书','2 1 复习：练习');
setup=setup.split('\n    Map<')[0]+'\n    t.new Action().finish();';
add(`static List<Task> pending(List<Task> tasks) {
    List<Task> result = new ArrayList<>(tasks);
    Iterator<Task> it = result.iterator();
    while (it.hasNext()) if (it.next().state == State.DONE) it.remove();
    return result;
}`);
tryStep('J17-2','单独查看未完成的任务','保留两条任务，暂时去掉建索引和去重的演示。把 t 标成完成。写 pending，复制列表再用迭代器移除已完成项。输出原列表长度和剩下第一项的标签。','改的是副本，原清单仍有两项。用同一个迭代器的 next 和 remove。','Iterator remove','tasks.size()+" "+pending(tasks).get(0).label()','2 复习：读书','2 复习：练习');
add('static void sort(List<Task> tasks) { tasks.sort(Comparator.comparingInt(Task::duration)); }');
setup+='\n    sort(tasks);';
tryStep('J17-3','空闲时先做短任务','写 sort 方法，按 duration 从小到大排列原清单。排序后输出首项标签和分钟数。','用 Comparator.comparingInt 提取分钟数。注意最短的任务不一定是最后加入的。','Comparator sort','tasks.get(0).label()+" "+tasks.get(0).duration()','复习：读书 10','复习：练习 10');
add('static int budget(Integer n) { return Objects.requireNonNullElse(n, 25); }');
tryStep('J18-1','没填预算时用默认时长','写 budget(Integer n)，用 Objects.requireNonNullElse 在空值时返回 25，否则返回传入时长。并排输出不填和传入 t 时长的结果。','Integer 可以表示缺失，默认值只在 null 时生效。','requireNonNullElse','budget(null)+" "+budget(t.duration())','25 30','25 15');
add('static Task pick(List<Task> tasks, Random rng) { return tasks.get(rng.nextInt(tasks.size())); }');
tryStep('J18-2','帮我选一件事','用 pick(List<Task> tasks, Random rng) 在非空列表里随机取一项。把排好序的两条任务和 new Random(1) 传进去，输出选中项的标签。','nextInt 的上限不包含在可能的结果里。固定种子是为了让检测可以重现。','Random nextInt','pick(tasks, new Random(1)).label()','读书','练习');
imports+='import java.math.BigDecimal;\n';
add('static BigDecimal points(int n) { return new BigDecimal("0.10").multiply(BigDecimal.valueOf(n)); }');
tryStep('J18-3','给每分钟记 0.10 分','用 BigDecimal 写 points(int n)，一分钟值 0.10 分，返回乘积。改为显示 t 对应的积分，保留两位小数。','用字符串 "0.10" 构造单价，再乘以整数对应的 BigDecimal，不经过 double。','BigDecimal multiply','points(t.duration())','3.00','1.50');
imports+='import java.time.*;\n';
add('static LocalTime end(LocalTime start, int n) { return start.plusMinutes(n); }');
tryStep('J19-1','算出几点能学完','写 end(LocalTime start, int n)，返回开始时间后 n 分钟的时刻。从 23:45 开始，打印完成 t 的时刻。','LocalTime.plusMinutes 会跨过午夜，记得返回计算得到的新对象。','LocalTime plusMinutes','end(LocalTime.of(23,45), t.duration())','00:15','00:00');
add(`static long until(String date, LocalDate today) {
    return LocalDate.parse(date).toEpochDay() - today.toEpochDay();
}`);
tryStep('J19-2','计算离截止日还有几天','写 until(String date, LocalDate today)，用 LocalDate.parse 读标准日期，以目标日减今天。打印从 2028-02-28 到 2028-03-01 的天数。','两个日期都用 toEpochDay 转为日序再相减。2028 年的二月多一天。','LocalDate parse','until("2028-03-01", LocalDate.of(2028,2,28))','2','2');
add('static int number(String s) { return s.matches("[1-9][0-9]*") ? Integer.parseInt(s) : -1; }');
tryStep('J19-3','只接受完整的任务编号','写 number(String s)，正整数且没有前导零才解析，否则返回 -1。先用 int 范围内的数据，分别打印 "2" 和 "02" 的结果。','matches 匹配整个字符串。首位只能是 1 到 9，其余位置才允许 0。','matches','number("2")+" "+number("02")','2 -1','2 -1');
imports+='import java.nio.file.*;\nimport java.io.*;\nimport static java.nio.charset.StandardCharsets.UTF_8;\n';
add('static byte[] encode(Task t) { return t.name().getBytes(UTF_8); }');
tryStep('J20-1','准备导出中文标题','静态导入 java.nio.charset.StandardCharsets.UTF_8。写 encode(Task t) 把标题变成 UTF-8 字节数组，输出字节数、空格和解码还原的标题。','先用 getBytes(UTF_8)，再用 new String(字节数组, UTF_8)。两个汉字在这里占 6 字节。','getBytes UTF_8','encode(t).length+" "+new String(encode(t), UTF_8)','6 读书','6 练习');
signature=' throws Exception';
add(`static List<String> read(Reader source) throws IOException {
    try (BufferedReader reader = new BufferedReader(source)) {
        List<String> lines = new ArrayList<>();
        String line;
        while ((line = reader.readLine()) != null) lines.add(line);
        return lines;
    }
}`);
tryStep('J20-2','按行读回两条记录','导入 java.io.*，给 main 加 throws Exception。写 read(Reader source) 返回 List<String>，用 try 自动关闭 BufferedReader。拿任务的标题、换行和时长构造 StringReader，打印读回的列表。','循环里每次只读一行。readLine 返回 null 才代表读完。','BufferedReader readLine','read(new StringReader(t.name()+"\\n"+t.duration()))','[读书, 30]','[练习, 15]');
add(`static List<String> load(Path file) throws IOException {
    if (Files.notExists(file)) return List.of();
    return read(Files.newBufferedReader(file, UTF_8));
}`);
setup+='\n    Path file = Files.createTempFile("study-", ".txt");\n    Files.write(file, List.of(t.name(), String.valueOf(t.duration())), UTF_8);';
tryStep('J20-3','第一次把任务存到文件','导入 java.nio.file.*。写 load(Path file)：文件不存在返回空列表，否则用 UTF-8 读取器交给 read。main 用 Files.createTempFile 建临时文件，用 Files.write 写入标题和分钟两行，输出读回的第一行。','用 List.of(t.name(), String.valueOf(t.duration())) 表示两行。检测只读取本次新建的临时文件。','Files load','load(file).get(0)','读书','练习');
setup=setup.split('\n    Path file')[0];
imports+='import java.util.function.*;\nimport java.util.stream.*;\n';
add('static boolean shortTask(Task t, Predicate<Task> rule) { return rule.test(t); }');
tryStep('J21-1','我只有 20 分钟','去掉 main 里临时文件的演示，保留 load。导入 java.util.function.*，写 shortTask(Task t, Predicate<Task> rule) 执行规则。用 lambda 判断 t 能否在 20 分钟内做完（含 20），输出布尔值。','把条件 x -> x.duration() <= 20 当作参数，方法里只负责 test。','Predicate ->','shortTask(t, x -> x.duration() <= 20)','false','true');
add('static List<String> names(List<Task> tasks) { return tasks.stream().filter(x -> x.state == State.TODO).map(Task::label).toList(); }');
tryStep('J21-2','列出还要做什么','写 names(List<Task> tasks)，用 stream 先筛 TODO，再把每个对象映射成 label，收集为列表。把最后的输出替换成这个列表。','先 filter 再 map，顺序反过来就只能拿到文字，看不到状态了。','filter map','names(tasks)','[复习：读书]','[复习：练习]');
add(`static int done(List<Task> tasks) {
    var totals = tasks.stream().collect(Collectors.groupingBy(x -> x.state, Collectors.summingInt(Task::duration)));
    return totals.getOrDefault(State.DONE, 0);
}`);
tryStep('J21-3','已完成多少分钟','导入 java.util.stream.*。写 done(List<Task> tasks)，用 groupingBy 按状态分组，summingInt 累加时长。返回 DONE 组总数，没有就返回 0。并排打印原列表和空列表的结果。','空清单里没有 DONE 这一项，用 getOrDefault 补 0。','groupingBy summingInt','done(tasks)+" "+done(List.of())','30 0','15 0');
add(`static String preview(Task t) throws InterruptedException {
    String[] result = new String[1];
    Thread worker = new Thread(() -> result[0] = plan(t.name(), t.duration()));
    worker.start();
    worker.join();
    return result[0];
}`);
tryStep('J22-1','在后台生成计划预览','写 preview(Task t) throws InterruptedException。启动一个线程计算 plan，把结果存进长度为 1 的 String 数组。等待线程结束后返回它。打印 t 的预览。','必须先 start，再 join，最后读 result[0]。只调用 run 不会启动新线程。','start join','preview(t)','读书：35 / 40 · 2 字','练习：20 / 25 · 2 字');
imports+='import java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n';
edit('static String preview(', 'static final AtomicInteger views = new AtomicInteger();\n    static String preview(');
edit('() -> result[0] = plan(t.name(), t.duration())','() -> { result[0] = plan(t.name(), t.duration()); views.incrementAndGet(); }');
setup+='\n    for (Task x : tasks) preview(x);';
tryStep('J22-2','数一数做了几次预览','导入 java.util.concurrent.atomic.*。给 Main 加一个共享的 AtomicInteger views，线程每成功生成一份预览就加一。对 tasks 里每项调用一次 preview，最后只输出计数。','计数放在线程里。即使以后同时生成多份，也不能把读、加、写分成三步。','AtomicInteger incrementAndGet','views.get()','2','2');
add(`static class Log {
    private int count, minutes;
    synchronized void record(Task t) { count++; minutes += t.duration(); }
    synchronized String summary() { return count + " 项 " + minutes + " 分钟"; }
}`);
setup=setup.split('\n    for (Task x')[0]+'\n    Log log = new Log();\n    for (Task x : tasks) log.record(x);';
tryStep('J22-3','让数量和总时长一起变化','新增 Log 类，用同一个对象的 synchronized 方法 record(Task t) 一起更新计数和时长，summary() 在同一把锁下返回“N 项 M 分钟”。把预览循环换成逐个记录，然后打印汇总。','两个字段要么都改完，要么都还没改。锁放在同一个 Log 实例上。','synchronized record','log.summary()','2 项 40 分钟','2 项 25 分钟');
add(`static String stats(List<Task> tasks) throws Exception {
    Log log = new Log();
    ExecutorService pool = Executors.newFixedThreadPool(2);
    try {
        List<Future<?>> jobs = new ArrayList<>();
        for (Task x : tasks) jobs.add(pool.submit(() -> log.record(x)));
        for (Future<?> job : jobs) job.get();
        return log.summary();
    } finally { pool.shutdown(); }
}`);
setup=setup.split('\n    Log log')[0];
tryStep('J23-1','批量生成汇总','导入 java.util.concurrent.*。将记录循环移入 stats(List<Task> tasks) throws Exception，用两个工作线程分别提交任务，收集 Future 并逐个等待，再返回 summary。main 打印 stats。','先全部 submit 再逐个 get。把 shutdown 放到 finally 中。','submit shutdown','stats(tasks)','2 项 40 分钟','2 项 25 分钟');
edit('Log log = new Log();','Log log = new Log();\n        AtomicInteger jobsDone = new AtomicInteger();');
edit('() -> log.record(x)','() -> { log.record(x); jobsDone.incrementAndGet(); }');
edit('return log.summary();','return log.summary() + " · 已统计 " + jobsDone.get();');
tryStep('J23-2','核对后台有没有漏项','在 stats 内用单独的 AtomicInteger jobsDone 统计已成功记录的任务数，不改 Log 的锁。汇总最后追加“ · 已统计 N”。','记录成功之后才递增计数，每次 stats 都要从 0 开始。','jobsDone','stats(tasks)','2 项 40 分钟 · 已统计 2','2 项 25 分钟 · 已统计 2');
add(`static String report(List<Task> tasks) {
    var value = CompletableFuture.supplyAsync(() -> points(done(tasks)));
    return value.thenApply(p -> "已获 " + p + " 分").join();
}`);
tryStep('J23-3','让完成时长变成积分报告','新增 report，用 CompletableFuture.supplyAsync 计算 points(done(tasks))，thenApply 组装“已获 N 分”，join 取结果。main 改为打印 report。这里选用后续 Java 17 也能运行的组合写法。','先得到积分再拼文字，不要在 thenApply 中重复计算时长。','thenApply supplyAsync','report(tasks)','已获 3.00 分','已获 1.50 分');
imports+='import java.net.*;\n';
add(`static String line(Task t) throws IOException {
    return read(new StringReader(t.name() + "\\n结束\\n")).get(0);
}`);
tryStep('J24-1','约定分享消息的边界','在本机模拟 TCP 连接里连续到达的两行，不用真的联网。写 line(Task t)，把标题、换行、结束、换行送入 StringReader，复用 read 只返回第一条消息。输出它。','连接是一串连续数据。这里约定换行才是消息终点，而不是碰到空格就结束。','StringReader line','line(t)','读书','练习');
add(`static String unpack(DatagramPacket p) {
    return new String(p.getData(), p.getOffset(), p.getLength(), UTF_8);
}`);
setup+='\n    byte[] data = encode(t);\n    DatagramPacket packet = new DatagramPacket(Arrays.copyOf(data, data.length+8), data.length);';
tryStep('J24-2','只解码数据报有效范围','导入 java.net.*。用 encode(t) 取得字节，复制到多 8 字节的缓冲区，创建有效长度仍为原长度的 DatagramPacket。写 unpack 按偏移和长度解码，输出还原的文字。无需发送。','调用 new String 时依次传入数据、偏移、有效长度和字符集，不能把填充区也解码。','getOffset getLength','unpack(packet)','读书','练习');
setup=setup.split('\n    byte[] data')[0];
add(`static String share(Task t, int status) throws IOException {
    if (status < 200 || status >= 300) return "未分享 " + status;
    byte[] data = encode(t);
    return line(t).equals(unpack(new DatagramPacket(data, data.length))) ? "格式正确" : "格式异常";
}`);
tryStep('J24-3','给分享功能做离线自检','把上一课的报文演示移入 share(Task t, int status)。用模拟 HTTP 状态码：非 2xx 返回“未分享 状态码”；成功时核对 line 和 unpack 还原的标题，返回“格式正确”或“格式异常”。并排打印 200 和 503 的结果。','这是处理响应的离线演练，不会上传任务。状态码不成功就直接返回，不必解码。','status unpack','share(t,200)+" "+share(t,503)','格式正确 未分享 503','格式正确 未分享 503');
// Bring the components together. From here on the sample is a real session.
edit('final int id = ++created;', 'final int id;');
edit('if (title.isBlank())', 'if (minutes < 1 || minutes > MAX || title.contains("\\t")) throw new IllegalArgumentException("任务无效");\n            if (title.isBlank())');
edit('this.minutes = minutes > 0 && minutes <= MAX ? minutes : 25;', 'this.minutes = minutes;\n            id = ++created;');
add(`static Result create(String text) {
    String[] p = text.strip().split(" ", 2);
    if (p.length < 2) return new Problem("缺少标题");
    try { return new Ok(new Task(p[1].strip(), number(p[0]))); }
    catch (IllegalArgumentException e) { return new Problem("任务无效"); }
}`);
edit('private final String title;', 'private String title;');
edit('enum State { TODO, DONE }', 'enum State { TODO, DONE, REMOVED }');
const newTask='Result result = create(in.nextLine());';
const session = code => { body=`${heading}\ntry (Scanner in = new Scanner(System.in)) {\n${indent(code)}\n}`; };
session(`${newTask}
if (result instanceof Ok ok) System.out.println(new Compact().row(ok.task()));
else System.out.println(((Problem) result).reason());`);
sample='20 读 Java\n';alternate='0 练习\n';
step('J25-1','从一行文字创建真实任务','为改名去掉 title 的 final，给 State 增加 REMOVED。清空 main 里那组演示数据，改读一行“分钟 标题”。写 create(String text) 返回 Ok 或 Problem，按第一个空格分开，标题可含空格。成功打印紧凑行，失败打印原因。','构造器先检查时长 1～1440、标题非空且不含制表符，再给 id 赋 ++created。没有第二段返回“缺少标题”，其他非法值返回“任务无效”。','create Problem',banner+'\n#1 读 Java 20',banner+'\n任务无效');
add(`static class Book {
    Map<Integer, Task> items = new LinkedHashMap<>();
    Result insert(String text) {
        Result result = create(text);
        if (result instanceof Ok ok) items.put(ok.task().id, ok.task());
        return result;
    }
    List<Task> all() {
        List<Task> tasks = new ArrayList<>();
        for (Task x : items.values()) copy(new Box<>(x), tasks);
        return tasks;
    }
}`);
const book='Book book = new Book();\nbook.insert(in.nextLine());\nbook.insert(in.nextLine());';
session(book+'\nSystem.out.println(new Compact().row(book.items.get(2)));');
sample='20 读 Java\n10 写笔记\n';alternate='5 练习\n30 复盘\n';
step('J25-2','把两次录入放进同一本清单','新增 Book，用 LinkedHashMap<Integer, Task> items 保存任务。insert 调用 create，成功才按 id 存入，返回原结果。all() 复用 Box 与 copy 返回值列表副本。main 连读两行，按编号 2 找并打印紧凑行。','第二条编号是 2，不是列表的下标 2。LinkedHashMap 会保留插入顺序。','LinkedHashMap insert',banner+'\n#2 写笔记 10',banner+'\n#2 复盘 30');
edit('List<Task> all()',`String change(int id, String name) {
            Task t = items.get(id);
            if (t == null || t.state == State.REMOVED) return "没有这项";
            if (name == null) t.state = State.REMOVED;
            else if (name.isBlank() || name.contains("\\t")) return "任务无效";
            else t.title = name;
            return "已更新 #" + id;
        }
        String finish(int id) {
            Task t = items.get(id);
            if (t == null || t.state == State.REMOVED) return "没有这项";
            t.new Action().finish();
            return "完成 #" + id;
        }
        List<Task> all()`);
session(book+'\nbook.finish(1);\nSystem.out.println(names(book.all()));\nSystem.out.println(report(book.all()));');
step('J25-3','划掉一项，让清单和积分同时更新','给 Book 写 finish(int id)：找到就调用 Action.finish 并返回“完成 #编号”，找不到返回“没有这项”。再写 change(id, name)，name 为 null 就标 REMOVED，否则改名，成功返回“已更新 #编号”。两种操作都忽略已移除的任务。录两条后完成第 1 条。依次打印 names 和 report，不再单独打印第 2 条。','改名拒绝空白和制表符，返回“任务无效”。只改 Map 中任务的状态。未完成标题和积分都从 book.all() 重新计算，别维护第二份状态。','finish report',banner+'\n[写笔记]\n已获 2.00 分',banner+'\n[复盘]\n已获 0.50 分');

const loop=`while (in.hasNextLine()) {
    String cmd = in.nextLine().strip();
    if (cmd.equals("quit")) break;
    try { dispatch(book, cmd); }
    catch (IllegalArgumentException e) { System.out.println("命令无效"); }
}`;
const inserted = `if (result instanceof Ok ok) System.out.println("已添加 #" + ok.task().id);
            else System.out.println(((Problem) result).reason());`;
add(`static void dispatch(Book book, String cmd) throws Exception {
    String[] p = cmd.split(" ", 2);
    String arg = p.length == 2 ? p[1].strip() : "";
    List<Task> tasks = new ArrayList<>(book.all());
    tasks.removeIf(x -> x.state == State.REMOVED);
    switch (p[0]) {
        case "add" -> {
            Result result = book.insert(arg);
            ${inserted}
        }
        case "remove" -> System.out.println(book.change(number(arg), null));
        case "rename" -> {
            String[] v = arg.split(" ", 2);
            System.out.println(v.length == 2 ? book.change(number(v[0]), v[1].strip()) : "命令无效");
        }
        case "done" -> System.out.println(book.finish(number(arg)));
        case "list" -> System.out.println(names(tasks));
        case "score" -> System.out.println(report(tasks));
        default -> System.out.println("命令无效");
    }
}`);
session('Book book = new Book();\n'+loop);
const basic='add 20 读 Java\nadd 10 写笔记\ndone 1\nlist\nscore\n';
const reply='已添加 #1\n已添加 #2\n完成 #1\n[写笔记]\n已获 2.00 分';
const changes='add 8 读书\nrename 1 写字\nlist\nremove 1\nadd 6 跑步\nlist\n';
const changed='已添加 #1\n已更新 #1\n[写字]\n已更新 #1\n已添加 #2\n[跑步]';
const wrong='add 0 读书\nadd 5 练习\ndone 9\n?\nlist\nquit\nlist\n';
const recovery='任务无效\n已添加 #1\n没有这项\n命令无效\n[练习]';
function consoleStep(id,title,desc,hint,token,commands,first,more=wrong,second=recovery) {
  sample=commands; alternate=more;
  step(id,title,desc,hint,token,banner+'\n'+first,banner+'\n'+second,{console:true});
}
consoleStep('J25-4','让清单听懂连续命令','用 hasNextLine 循环读命令，quit 或输入结束就退出。dispatch(Book book, String cmd) 按首个空格拆命令：add 分钟 标题、done 编号、rename 编号 新标题、remove 编号、list、score。统计时滤掉 REMOVED。每次都在同一本清单上操作。','add 成功输出“已添加 #编号”，失败输出原因。done 输出 finish 的返回值。list、score 沿用 names、report。未知命令或数字溢出输出“命令无效”，接着读下一行。','dispatch hasNextLine',basic+'quit\n',reply,changes,changed);
edit('List<Task> all()',`List<String> lines() {
            List<String> out = new ArrayList<>();
            out.add("V1 " + Task.created);
            for (Task x : all()) out.add(x.id+"\\t"+x.state+"\\t"+x.duration()+"\\t"+x.name());
            return out;
        }
        static Book restore(List<String> lines) {
            int old = Task.created;
            try {
                Task.created = 0;
                Book book = new Book();
                for (String row : lines.subList(1, lines.size())) {
                    String[] p = row.split("\\t", -1);
                    if (p.length != 4) throw new IllegalArgumentException();
                    Task t = new Task(p[3], number(p[2]));
                    t.state = State.valueOf(p[1]);
                    book.items.put(t.id, t);
                }
                if (!book.lines().equals(lines)) throw new IllegalArgumentException();
                return book;
            } catch (RuntimeException e) {
                Task.created = old;
                throw new IllegalArgumentException("存档无效");
            }
        }
        List<Task> all()`);
const command = code => edit('default -> System.out.println("命令无效");',code.split('\n').join('\n            ')+'\n            default -> System.out.println("命令无效");');
command('case "export" -> book.lines().forEach(System.out::println);');
const fileText='V1 2\n1\tDONE\t20\t读 Java\n2\tTODO\t10\t写笔记';
consoleStep('J25-5','为下一次打开保存编号和状态','给 Book 写 lines()：第一行是 V1、空格、已发编号数。每条按编号、状态、分钟、标题写一行，用制表符隔开。export 命令逐行输出。再写静态 restore(List<String> lines) 还原一本清单。','本版只追加不删除。还原时从 0 重新计数，依次构造并恢复状态；把新清单再转成行，与原文逐行比较，连编号也要一致。失败恢复旧计数并抛“存档无效”。','restore lines',basic+'export\n',reply+'\n'+fileText,'export\n','V1 0');
add(`static void save(Book book, Path file) throws IOException {
    Path tmp = Files.createTempFile(file.toAbsolutePath().getParent(), "study-", ".tmp");
    Files.write(tmp, book.lines(), UTF_8);
    Files.move(tmp, file, StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
}`);
command(`case "verify" -> {
    Path temp = Files.createTempFile("check-", ".txt");
    try {
        save(book, temp);
        Book loaded = Book.restore(load(temp));
        System.out.println(loaded.lines().equals(book.lines()) ? "存档一致" : "存档不同");
    } finally { Files.deleteIfExists(temp); }
}`);
consoleStep('J25-6','保存后重新读一遍','新增 save(Book book, Path file)：先在同目录新建临时文件，用 UTF-8 写入 lines，再用 Files.move 原子替换。新增 verify 命令，实际存到测试文件，再用 load 和 restore 读回并比较。','用 file.toAbsolutePath().getParent() 找目录。移动选 ATOMIC_MOVE 和 REPLACE_EXISTING，不支持就报告异常。verify 比较两份 lines，最后清理本次测试文件。','move ATOMIC_MOVE',basic+'verify\n',reply+'\n存档一致','verify\nadd 5 散步\nverify\n','存档一致\n已添加 #1\n存档一致');
command(`case "test" -> {
    try {
        Book.restore(List.of("V1 2", "1\\tTODO\\t5\\t读书"));
        System.out.println("漏检");
    } catch (IllegalArgumentException e) { System.out.println("已拦截损坏存档"); }
}`);
consoleStep('J25-7','主动试一次坏存档','新增 test 命令：让 restore 读取声称有两项却只有一行的存档。如果没有抛错就打印“漏检”，接到预期异常才打印“已拦截损坏存档”。后续添加编号不能被测试影响。','用 List.of("V1 2", "1\\tTODO\\t5\\t读书")。测试前后比较连续添加的编号，失败分支也必须还原计数器。','restore catch','add 5 练习\ntest\nadd 8 散步\nverify\n','已添加 #1\n已拦截损坏存档\n已添加 #2\n存档一致');
const help='add 分钟 标题 | done 编号 | list | all | rename 编号 新标题 | remove 编号 | today | pick | plan 编号 | stats | score | quit';
const allRows='tasks.forEach(x -> System.out.println(new Compact().row(x)+" "+x.state));';
command(`case "help" -> System.out.println("${help}");
case "all" -> ${allRows}
case "stats" -> System.out.println(stats(tasks));
case "today" -> {
    int limit = budget(arg.isEmpty() ? null : number(arg));
    List<Task> left = pending(tasks);
    left.removeIf(x -> !shortTask(x, y -> y.duration() <= limit));
    sort(left);
    System.out.println(names(left));
}
case "pick" -> {
    var left = pending(tasks);
    System.out.println(left.isEmpty() ? "清单已空" : pick(left, new Random()).label());
}
case "plan" -> {
    Task t = book.items.get(number(arg));
    if (t == null || t.state == State.REMOVED) System.out.println("没有这项");
    else { System.out.println(preview(t)); schedule(t.duration()); }
}`);
session(`Path file = args.length == 0 ? null : Path.of(args[0]);
Book book = file == null || Files.notExists(file) ? new Book() : Book.restore(load(file));
${loop}
if (file != null) save(book, file);`);
const checkPlan='add 10 写作\nplan 1\nquit\n';
const timetable='已添加 #1\n写作：15 / 20 · 2 字\n15 分钟\n短练\n半段\n剩余 5\n1:++\n加练版 20\n加练两次 20';
const allOutput='#1 读 Java 20 DONE\n#2 写笔记 10 TODO';
consoleStep('J25-8','交付第一版可以每天用的待办',`main 有文件参数时，启动从该文件恢复（不存在就新建清单），退出时调用 save。没有参数时只在内存运行。新增 all、stats 和 plan 编号。today [分钟] 用 budget、pending、shortTask、sort、names 按时长升序列出预算内未完成标题，默认 25。pick 随机显示待办标签，空则提示“清单已空”。help 输出：${help}`,'all 按插入顺序逐行打印紧凑行和状态。stats 调用线程池汇总。plan 找不到就输出“没有这项”，否则先打印 preview，再调用第 8 章留下的 schedule。下载后试两次 java Main tasks.txt。','args schedule preview',basic+'all\nstats\nverify\nquit\n',reply+'\n'+allOutput+'\n2 项 30 分钟 · 已统计 2\n存档一致',checkPlan,timetable);
imports+='import java.lang.annotation.*;\n';
add(`@Retention(RetentionPolicy.RUNTIME)
@interface Version { String value(); }`);
edit('static class Book {','@Version("1.0")\n    static class Book {');
command('case "about" -> System.out.println("学习待办 v" + Book.class.getAnnotation(Version.class).value());');
consoleStep('J26-1','给自己的程序签上版本','导入 java.lang.annotation.*。在 Main 里定义运行时保留的 @interface Version，带 String value()。为 Book 标上 @Version("1.0")。新命令 about 读取注解显示版本。','从 Book.class.getAnnotation(Version.class) 读出 value，不要把版本写死在输出语句中。','getAnnotation Retention','about\nquit\n','学习待办 v1.0',checkPlan,timetable);
edit('List<Task> all()', 'public int size() { return (int) all().stream().filter(t -> t.state != State.REMOVED).count(); }\n        List<Task> all()');
command('case "count" -> System.out.println(Book.class.getMethod("size").invoke(book));');
consoleStep('J26-2','让程序查到清单大小','在 Book 公开无参方法 size()，返回未移除的任务总数。增加 count 命令，用反射只查找固定的 size 方法，在当前 book 上调用并输出。','getMethod 只查公开方法。调用时把接收对象 book 交给 invoke，不要从命令行读取方法名。','getMethod invoke','count\nadd 5 读书\ndone 1\ncount\n','0\n已添加 #1\n完成 #1\n1',checkPlan,timetable);
edit(inserted.split('\n').join('\n    '),`System.out.println(switch (result) {
                    case Ok ok -> "已添加 #" + ok.task().id;
                    case Problem error -> error.reason();
                });`);
edit('@Version("1.0")','@Version("1.1")');
command(`case "info" -> {
    Task t = book.items.get(number(arg));
    if (t == null || t.state == State.REMOVED) System.out.println("没有这项");
    else {
        System.out.println(hours(t.duration())+" 小时 · 复习 +"+t.cost()+" · "+share(t, 200));
    }
}
case "end" -> {
    String[] v = arg.split(" ", 2);
    System.out.println(end(LocalTime.parse(v[0]), number(v[1])));
}
case "due" -> System.out.println(until(arg, LocalDate.now()));`);
edit('catch (IllegalArgumentException e) { System.out.println("命令无效"); }', 'catch (RuntimeException e) { System.out.println("命令无效"); }');
const finishInput='about\nadd 0 测试\n'+basic+'all\ncount\nverify\ntest\nquit\n';
const finishOutput='学习待办 v1.1\n任务无效\n'+reply+'\n'+allOutput+'\n2\n存档一致\n已拦截损坏存档';
consoleStep('J27-1','完成你的学习待办 1.1','最后一次改造：把 add 分支里的 instanceof 判断改成 Java 21 的 switch 表达式，按 Ok 和 Problem 两种结果生成原来的提示。把 Book 的版本改为 1.1。把早先的工具接到新命令：info 编号用 hours、cost 和 share(t, 200) 显示“0.5 小时 · 复习 +5 · 格式正确”（以 30 分钟为例）；end 23:45 30 用 end 算结束时间；due 年-月-日 用 until 算离今天的天数。命令解析出错时捕获 RuntimeException 并提示“命令无效”。','switch (result) 里用 case Ok ok 和 case Problem error。两种结果都处理后，试着给自己添加一条明天要做的任务。','switch case Ok Problem -> getAnnotation invoke save load schedule preview',finishInput,finishOutput,checkPlan,timetable);
journey.get('J27-1').verificationCases.push({stdin:'help\nadd 5 练习\nstats\nexport\ntoday\nend 23:45 30\nrename 1 看书\nremove 1\nadd 30 读书\ninfo 2\nverify\nquit\n',target:banner+'\n'+help+'\n已添加 #1\n1 项 5 分钟 · 已统计 1\nV1 1\n1\tTODO\t5\t练习\n[练习]\n00:15\n已更新 #1\n已更新 #1\n已添加 #2\n0.5 小时 · 复习 +5 · 格式正确\n存档一致\n'});

import {projectStart} from './project-history.js';
export {restoreProject,checkpoint,projectHistory} from './project-history.js';
export const projectBase=projectStart(journey,mainFile);
