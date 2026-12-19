// Run only the published local experiments, directly against their downloaded
// sources. All compilation, generated data and failures stay in a fresh temp tree.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {lessons} from '../dist/curriculum.js';

import {projectFiles} from '../dist/java-project-files.js';

const projectSources = Object.fromEntries(Object.entries(projectFiles).filter(([file])=>file.endsWith('.java')));
const cli = '学习待办：add 标题 / list / done 编号 / rename 编号 标题 / remove 编号 / stats / quit\n';
const projectProbe = statements => ({...projectSources,'Main.java': `public class Main {
  public static void main(String[] args) throws Exception {
${statements}
  }
}`});
const [, , bin, report, ...ids] = process.argv;
assert.ok(bin, 'Usage: node scripts/verify-java-labs.mjs <JDK-bin> [results.json] [lesson ids...]');
assert.ok(ids.every(id => lessons.some(l => l.id === id)), 'Unknown lesson id.');
const rows = [];
const tempRoot = mkdtempSync(join(tmpdir(), 'xingkong-local-labs-'));
function runTool(name, args, cwd, input = '') {
  const result = spawnSync(join(resolve(bin), name + (process.platform === 'win32' ? '.exe' : '')), args,
    {cwd, input, timeout: 20000, encoding: 'utf8', windowsHide: true});
  if (result.error) throw result.error;
  assert.ok([0,1].includes(result.status), `${name} stopped unexpectedly: ${result.stderr}`);
  return result;
}
function change(source, ...edits) {
  for (const [find, replacement] of edits) {
    const matches = typeof find === 'string' ? source.split(find).length - 1 : Array.from(source.matchAll(new RegExp(find,'g'))).length;
    assert.equal(matches,1, 'Not a unique edit: ' + find);
    source = source.replace(find, replacement);
  }
  return source;
}
const print = value => `System.out.println(${value});`;
function checkLesson(lesson) {
  const {id, guidedSource: src, lab, variation, expectedOutput: original} = lesson;
  const version = String(lesson.javaVersion || 17);
  const edit = (...edits) => change(src,...edits);
  const after = (line, extra) => edit([line, line+'\n'+extra+'\n']);
  const prepend = extra => edit(['public class Main {', extra+'\npublic class Main {']);
  const direct = statements => `public class Main { public static void main(String[] args) throws Exception {\n${statements}\n} }`;
  function test(label, code, expected, {stdin = '',error,exception,main='Main',args=()=>[],setup,verify,failure,release=version} = {}) {
    const name = `${id} ${label}`;
    const cwd = join(tempRoot,id+'-'+rows.length);
    mkdirSync(cwd);
    const files = typeof code === 'string' ? {'Main.java':code} : code;
    const hash = createHash('sha256');
    for (const [file, text] of Object.entries(files)) {
      assert.ok(resolve(cwd,file).startsWith(cwd+ (process.platform==='win32'?'\\':'/')));
      mkdirSync(dirname(join(cwd,file)),{recursive:true});
      writeFileSync(join(cwd,file),text,'utf8');
      hash.update(file+'\0'+text+'\0');
    }
    const row = {id,label,version:release,sourceHash:hash.digest('hex')};
    const build = runTool('javac',['-encoding','UTF-8','-XDrawDiagnostics','--release',release,'-d','out',...Object.keys(files)],cwd);
    if (error) {
      assert.equal(build.status,1,name+' should not compile');
      const diagnostic = build.stderr.match(/compiler\.err\.[\w.-]+/)?.[0];
      assert.ok(diagnostic && error.test(build.stderr),name+' '+build.stderr);
      rows.push({...row, diagnostic});
      return;
    }
    assert.equal(build.status,0,name+' '+build.stderr);
    if (setup) setup(cwd);
    const inputs = Array.isArray(stdin) ? stdin : [stdin];
    for (const input of inputs) {
      const result = runTool('java',['-Djava.io.tmpdir='+cwd,'-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-Dstderr.encoding=UTF-8','-Duser.language=en','-cp','out',main,...args(cwd)],cwd,input);
      const output = result.stdout.replaceAll('\r\n','\n');
      if (failure) {
        assert.equal(result.status,1,name+' should stop on invalid data');
        assert.ok(result.stderr.includes(failure),name+' '+result.stderr);
        row.rejected = failure;
      } else if (exception) {
        assert.equal(result.status,1,name+' should throw '+exception);
        assert.ok(result.stderr.includes(exception),name+' '+result.stderr);
        row.exception = exception;
      } else assert.equal(result.status,0,name+' '+result.stderr);
      if (expected !== undefined) assert.equal(output, expected, name+' '+result.stderr);
      if (verify) verify(cwd);
      if (/^J20-/.test(id)) assert.deepEqual(readdirSync(cwd).sort(),['Main.java','out'],name+' left temporary data');
      rows.push({...row,...(input ? {input} : {}),output});
    }
  }
  const reject = (label,code,error) => test(label,code,undefined,{error});
  const throws = (label,code,exception) => test(label,code,undefined,{exception});
  const before = rows.length;
  switch (id) {
    case 'J01': case 'J05': case 'J06': case 'J07': case 'J08':
      test('按实验说明仅替换示例中的一处',edit([variation.from,variation.to]),variation.output);
      break;
    case 'J03-1': {
      const valid = edit(['3000000000L','4000000000L'],['open = true','open = false']);
      test('长整数和布尔值', valid, '3:120\n360:4000000000\n26.5:88.25\nA:false\n');
      reject('字符串不能赋给 char', change(valid,["grade = 'A'",'grade = "A"']),/prob.found.req/);
      break;
    }
    case 'J03-2':
      test('负数除法',edit(['total = 5','total = -5']),'-2.0\n-2.5\n-2.0\n4000000000\n');
      test('去掉两处 L',edit(['2000000000L + 2000000000L','2000000000 + 2000000000']),'2.0\n2.5\n2.0\n-294967296\n');
      break;
    case 'J03-3':
      for(const [n,result] of [[127,127],[128,-128]])test(`byte 边界 ${n}`,edit(['(byte) 130','(byte) '+n]),`120\n89\n${result}\nfalse\n`);
      test('截断与向下取整',edit(['score = 89.9','score = -89.9'],[print('truncated'),print('truncated')+print('Math.floor(score)')]),'120\n-89\n-90.0\n-126\nfalse\n');
      break;
    case 'J04-1':
      throws('格式不符',edit(['"18 3"','"18 三"']),'InputMismatchException');
      throws('输入已耗尽',edit(['"18 3"','"18"']),'NoSuchElementException');
      test('标准输入：同一行和两行',edit(['"18 3"','System.in'],['int age =',print('"输入年龄和张数"')+'int age =']),'输入年龄和张数\n'+original,{stdin:['18 3\n','18\n3\n']});
      break;
    case 'J04-2':
      test('姓名内的空格',edit(['"Lin Mei','"Xiao Lin Wang']),'Xiao Lin Wang\n21\n13\n');
      throws('非数字年龄', edit([' 21 ',' 二十二 ']),'NumberFormatException');
      break;
    case 'J04-3': {
      const missing = edit(['String remaining = input.nextLine();',''],[print('"剩余长度：" + remaining.length()'),'']);
      test('只读到换行前的空串',missing,'18\n\n');
      test('整行读出带空格的姓名',change(missing,['input.nextInt()','Integer.parseInt(input.nextLine().strip())'],['\\n小林\\n','\\nXiao Lin\\n']),'18\nXiao Lin\n');
      break;
    }
    case 'J05-1': {
      let n=0;
      const labeled = src.replaceAll('System.out.println("',()=>'System.out.println("'+'ABCD'[n++]);assert.equal(n,4);
      for (const age of [17,18,19])test(`分支前缀 ${age}`,change(labeled,['age = 18','age = '+age]),age<18?'C未成年票\nD判断完成\n':'A成年票\nB请核对证件\nD判断完成\n');
      break;
    }
    case 'J05-2': {
      for(const [n,r] of [[59,'继续练习'],[60,'达标'],[89,'达标'],[90,'优秀']])test(`分级 ${n}`,edit(['score = 85','score = '+n]),r+'\nfalse\n');
      throws('取消短路',edit(['count != 0 &&','count != 0 &']),'ArithmeticException');
      test('互换条件与输出后提前命中',edit(['score = 85','score = 95']).replace(/>= 90|>= 60|"优秀"|"达标"/g,x=>({'>= 90':'>= 60','>= 60':'>= 90','"优秀"':'"达标"','"达标"':'"优秀"'}[x])),'达标\nfalse\n');
      break;
    }
    case 'J05-3':
      for (const [day,r] of [[1,'工作日'],[6,'休息日'],[9,'无效编号']])test('编号 '+day,edit(['day = 6','day = '+day]),r+'\n');
      test('代码块 yield',edit(['day = 6','day = 1'],['-> "工作日";','-> { System.out.println("第一个分支"); yield "工作日"; }']),'第一个分支\n工作日\n');
      break;
    case 'J06-1':
      test('循环零次',edit(['number = 1','number = 5']),'总和：0\n结束时：5\n至少一次：1\n');
      test('不含上界',edit(['number <= 4','number < 4']),'加入：1\n加入：2\n加入：3\n总和：6\n结束时：4\n至少一次：1\n');
      break;
    case 'J06-2':
      test('把 continue 改成 break',edit(['continue;','break;']),'3\n');
      test('去掉两个分支',edit([/if \(i == 3\)[\s\S]*?(?=sum \+= i;)/,'']),'21\n');
      break;
    case 'J06-3': {
      const stars=edit(['row + "," + column + " "','"*"']);
      for(const [r,c] of [[3,2],[1,4],[0,4]])test(`${r} 行 ${c} 列`,change(stars,['rows = 3','rows = '+r],['columns = 2','columns = '+c]),('*'.repeat(c)+'\n').repeat(r)+'完成\n');
      break;
    }
    case 'J07-1':
      test('零面积和合计',edit([print('first + second'),'int third = area(0, 8);'+print('third')+print('first + second + third')]),'12\n10\n0\n22\n');
      break;
    case 'J07-2':
      test('参数变化与重载可观察标签',edit(['value = 99;','value = 99;'+print('value')],['static int twice','static long twice(long value) { System.out.println("long"); return value * 2; }\nstatic int twice'],[print('twice(4)'),print('twice(4)')+print('twice(4L)')]),'99\n3\n8\nlong\n8\n3.0\n');
      break;
    case 'J07-3':
      test('递归进入、回退和可变参数',edit(['factorial(int n) {','factorial(int n) {'+print('"进入" + n')],['return 1;',print('"返回0"')+'return 1;'],['return n * factorial(n - 1);','int r = n * factorial(n - 1); System.out.println("返回" + n); return r;'],[print('sum()'),print('sum()')+print('sum(7)')+print('sum(1,2,3,4,5)')]),'进入4\n进入3\n进入2\n进入1\n进入0\n返回0\n返回1\n返回2\n返回3\n返回4\n24\n9\n0\n7\n15\n');
      break;
    case 'J08-1':
      test('独立数组',edit(['int[] same = scores;','int[] same = {80,90,75};']),'3\n80\n90\n75\n0\n');
      throws('上界越界',after(print('scores.length'),print('scores[3]')),'ArrayIndexOutOfBoundsException');
      break;
    case 'J08-2':
      test('空行',edit(['85, 95}}','85, 95}, {}}']),original);
      test('再加单项行',edit(['85, 95}}','85, 95}, {}, {100}}']),'6\n520\n86.66666666666667\n');
      break;
    case 'J08-3':
      test('别名不是副本',edit(['Arrays.copyOf(original, original.length)','original']),'[2, 5, 7]\n[2, 5, 7]\n1\ntrue\n99\n');
      test('6 的插入位置为 2',edit(['binarySearch(sorted, 5)','binarySearch(sorted, 6)']),'[7, 2, 5]\n[2, 5, 7]\n-3\nfalse\n7\n');
      break;
    case 'J09-1': {
      const name = edit(['"  Java 学习  "','"  小禾  "']);
      throws('沿用原例的截取范围会越界',name,'StringIndexOutOfBoundsException');
      test('短姓名与大小写', change(name,[/text = text\.strip\(\);[\s\S]*?(?=\n\s*\})/,print('"[" + text.strip() + "]"')+print('"[" + text + "]"')+'text = text.strip();'+print('text.equals("小禾")')+print('"Lin".equals("lin")')]),'false\ntrue\n[小禾]\n[  小禾  ]\ntrue\nfalse\n');
      break;
    }
    case 'J09-2':
      for(const [array,line] of [['','已学 0 项：'],['"循环"','已学 1 项：循环'],['"", "循环"','已学 2 项：、循环']])test('清单 '+(array||'空'),edit(['"变量", "循环", "数组"',array]),line+'\n');
      test('自定义模板',edit(['"变量", "循环", "数组"','"方法", "递归"'],['已学 %d 项：%s','%d 课：%s']),'2 课：方法、递归\n');
      break;
    case 'J09-3':
      test('英文',edit(['"A😀"','"Java"']),'4\n4\n4\ntrue\n');
      test('中文',edit(['"A😀"','"你好"']),'2\n2\n6\ntrue\n');
      test('三种单位和 UTF-8 往返',edit(['String text = "A😀";',`StringBuilder report = new StringBuilder(); for (String text : new String[]{"Java", "你好", "A😀"}) {`],[/System.out.println\(units\);[\s\S]*?System.out.println\(text.equals\(restored\)\);/,'report.append(String.format("%s %d/%d/%d %b%n",text,units,points,bytes.length,text.equals(restored))); } System.out.print(report);']),'Java 4/4/4 true\n你好 2/2/6 true\nA😀 3/2/5 true\n');
      break;
    case 'J10-1':
      test('两份对象独立保存字段',after(print('student.report()'),`Student another = new Student();
        another.name = "小雨"; another.score = 92;
        System.out.println(another.report()); student.score = 90;
        System.out.println(student.report()); System.out.println(another.report());`),original+'小雨的成绩：92\n小禾的成绩：90\n小雨的成绩：92\n');
      break;
    case 'J10-2': {
      const saved=after('this.title = title;',print('"正在保存：" + title'));
      test('委托构造两次保存', saved, '正在保存：小河\n正在保存：未命名\n'+original);
      const call='this("未命名");', out=print('"无参"');
      reject('Java 17 中 this 之前不能打印', change(saved,[call,out+call]),/call.must.be.first.stmt.in.ctor|feature.not.supported.in.source/);
      test('改为委托之后打印',change(saved,[call,call+out]),'正在保存：小河\n正在保存：未命名\n无参\n'+original);
      break;
    }
    case 'J10-3':
      test('取消字段修改',edit(['book.title = "新标题";','// 不改标题']),'旧标题\n还没有书\n');
      test('参数重新赋值不替换调用方引用',after('book = new Book("另一本");',print('book.title')),'另一本\n'+original);
      break;
    case 'J11-1': {
      const point=print('"当前分数：" + student.getScore()');
      reject('跨顶层类读私有字段',after(point,print('student.score')),/report.access/);
      test('边界与拒绝后的旧值',after(point,[0,100,-1].map(n=>print(`student.setScore(${n})`)+print('student.getScore()')).join('\n')),original+'true\n0\ntrue\n100\nfalse\n100\n');
      break;
    }
    case 'J11-2': {
      const [card,app]=lab.steps.slice(0,2).map(s=>s.match(/package [\s\S]+?\n}/)[0]);
      const files={'school/Card.java':card,'app/Main.java':app};
      test('原样复制两个包',files,'小禾\n微光\n',{main:'app.Main'});
      for(const [label,add] of [['包访问',print('card.internal()')],['私有方法',print('card.secret()')],['跨包 protected 接收者','Card other = new Card();'+print('other.school()')]]) {
        reject(label,{...files,'app/Main.java':change(app,[print('card.school()'),print('card.school()')+add])},label.startsWith('跨包') ? /report.access/ : /cant.resolve.location.args|report.access|not.def.public/);
      }
      break;
    }
    case 'J11-3':
      test('新增第三张桌',after('first.book.title = "修订版";','new ReadingDesk("第三本");'),original.replace('桌数：2','桌数：3'));
      reject('final 引用不能重复赋值',after('first.book.title = "修订版";','first.book = new Book("替换");'),/cant.assign.val.to.(final.)?var/);
      break;
    case 'J12-1': {
      const call='super(name);',out=print('"赋值前座位：" + this.seats');
      test('父类返回后读字段初值', after(call,out),'交通工具准备：公交\n赋值前座位：10\n公交准备：30\n公交座位：30\n');
      reject('Java 17 中不能先读子类字段',edit([call,out+call]),/call.must.be.first.stmt.in.ctor|feature.not.supported.in.source|cant.ref.before.ctor.called/);
      break;
    }
    case 'J12-2': {
      test('声明不变，改实际对象',edit(['new Bus();','new Vehicle();']),'方法：移动\n字段：交通工具\n静态：父类静态\n重载：交通工具参数\n');
      const bus=edit(['Vehicle vehicle =','Bus vehicle =']);
      reject('Java 17 已知 Bus 时不能绑定同类型模式变量',bus,/instanceof.pattern.no.subtype|unconditional.patterns.in.instanceof/);
      test('同一份模式绑定改用 Java 21 编译',bus,'方法：公交行驶\n字段：公交\n静态：子类静态\n重载：公交参数\n座位：30\n',{release:'21'});
      test('声明与对象都为 Bus，直接读字段',change(bus,[/if \(vehicle instanceof Bus bus\) \{[^}]*}/,print('"座位：" + vehicle.seats')]),'方法：公交行驶\n字段：公交\n静态：子类静态\n重载：公交参数\n座位：30\n');
      break;
    }
    case 'J12-3': {
      const checks='StudentNumber third = new StudentNumber(7, 12);'+['first.equals(first)','first.equals(second)','second.equals(first)','second.equals(third)','first.equals(third)','first.equals("7-12")'].map(print).join('');
      const three=after(print('"与空相等：" + first.equals(null)'),checks);
      test('自反、对称、传递与类型不同',three,original+'true\n'.repeat(5)+'false\n');
      test('只改第二个序号', change(three,['second = new StudentNumber(7, 12);','second = new StudentNumber(7, 13);']),original.replace('内容相等：true','内容相等：false').replace('哈希相同：true','哈希相同：false')+'true\nfalse\nfalse\nfalse\ntrue\nfalse\n');
      break;
    }
    case 'J13-1': {
      const pair=change(prepend('class BorrowReport extends Report { BorrowReport(){super("借阅");} @Override void writeBody(){System.out.println("借书：3");} }'),['report.show();','report.show(); new BorrowReport().show();']);
      for(const n of [3,4])test('只改借阅报告正文 '+n,change(pair,['"借书：3"',`"借书：${n}"`]),original+`标题：借阅\n借书：${n}\n结束\n`);
      reject('不能实例化抽象类',edit(['new ScoreReport();','new Report("测试");']),/abstract.cant.be.instantiated/);
      reject('不能重写 final 方法',edit(['class ScoreReport extends Report {','class ScoreReport extends Report { @Override void show(){}']),/override.meth|cant.override/);
      break;
    }
    case 'J13-2':
      test('同一个提醒流程换发送方式',change(prepend('class Inbox implements Notifier { @Override public void send(String text){System.out.println("站内信："+text);} }'),['reminder.run();','reminder.run(); new Reminder(new Inbox()).run();']),original+'站内信：'+original);
      break;
    case 'J13-3':
      test('两个默认实现与组合对象',change(prepend('class Display { private final CombinedLabel value=new CombinedLabel(); void show(){System.out.println(value.label());} }'),['"借阅"','"可借"'],['"提醒"','"可预约"'],[print('new CombinedLabel().label()'),'new Display().show();']),'可借与可预约\n');
      break;
    case 'J14-1': {
      const added=edit(['BORROWED("已借出");','BORROWED("已借出"), MAINTENANCE("维护");']);
      reject('新增枚举后遗漏分支',added,/not.exhaustive/);
      test('补齐维护状态',change(added,['case BORROWED ->','case MAINTENANCE -> "暂停服务"; case BORROWED ->']),original+'维护：暂停服务\n');
      break;
    }
    case 'J14-2':
      test('外层姓名、局部常量与 run 顺序',edit(['name = "小林"','name = "小周"'],['limit = 2','limit = 3']),'小周的书架\n经办：小周\n上限：3\n');
      reject('局部类捕获的变量不能再赋值',after('int limit = 2;','limit = 3;'),/cant.ref.non.effectively.final.var/);
      break;
    case 'J14-3':
      test('只取消读取时的复制',edit(['return scores.clone();','return scores;']),original.replace('：80','：1'));
      test('只取消构造时的复制',edit(['scores = scores.clone();','']),original.replace('：80','：0'));
      reject('名单之外不能直接实现 sealed 接口',prepend('record Extra() implements Result { public String describe(){return "其他";} }'),/cant.inherit.from.sealed/);
      test('防御性复制、数组内容与散列',after(print('result.describe()'),'ScoreSnapshot copy=new ScoreSnapshot("小林",new int[]{80,90});'+print('snapshot.equals(copy)')+print('snapshot.hashCode()==copy.hashCode()')),original.replace('：80\n','：80\ntrue\ntrue\n'));
      break;
    case 'J15-1':
      test('零合法，三种路径都执行 finally', edit(['read("2");','read("0");']),original.replace('数量：2','数量：0'));
      break;
    case 'J15-2':
      test('参数错误、超过库存、等于库存', edit(['{0, 3, 1}','{0, 3, 2}']),original.replace('成功：1本','成功：2本'));
      test('负数量与负库存',edit(['{0, 3, 1}','{-1, 1}'],['borrow(count, 2);','borrow(count, -1);']),'参数错误：数量必须大于0\n参数错误：库存不能为负\n');
      break;
    case 'J15-3': {
      const book=lab.solution;
      test('借、重复借、还、再借和另一册',book,'小禾借到Java 入门\n借阅失败：Java 入门已借出\n归还Java 入门\n小禾借到Java 入门\n数据结构：可借\n关闭记录\n');
      test('空白姓名触发关闭',change(book,['new Student("小禾")','new Student("  ")']),'关闭记录\n流程中止：缺少姓名\n');
      test('空书名触发关闭',change(book,['new Book("Java 入门")','new Book("")']),'关闭记录\n流程中止：缺少书名\n');
      break;
    }
    case 'J16-1':
      reject('Box<String> 不能用 42 构造',edit(['new Box<>("Java")','new Box<>(42)']),/prob.found.req|cant.apply/);
      test('另一个整数盒子',after(print('echo(42)'),'Box<Integer> nums = new Box<>(18);'+print('nums.get()')),original+'18\n');
      break;
    case 'J16-2':
      reject('文字不是 Number',after(print('twice(3)'),print('twice("3")')),/cant.apply/);
      test('Long 满足上界',after(print('twice(1.5)'),print('twice(4L)')),original+'8.0\n');
      break;
    case 'J16-3':
      test('换来源与目标',edit(['Box<Integer> source = new Box<>(3);','Box<Double> source = new Box<>(2.5);'],['Box<Number> target','Box<Object> target']),'2.5\n7\n');
      break;
    case 'J17-1': {
      const extra='visits.add("小风"); visits.add("小雨");',point='Set<String> people = new LinkedHashSet<>(visits);';
      const map=after(print('scores.get("小禾")'),'scores.put("小雨", 75);'+print('scores'));
      for(const early of [true,false])test(early?'先加列表再拷贝':'拷贝后再加列表',change(map,[point,early?extra+point:point+extra]),'5\n[小禾, 小雨'+(early?', 小风':'')+']\n90\n{小禾=90, 小雨=75}\n');
      break;
    }
    case 'J17-2':
      test('换到队头、删除连续匹配',edit(['queue.addLast("还书");','queue.addFirst("还书");'],['tasks.add("待复习");','tasks.add("待复习"); tasks.add("已完成"); tasks.add("已完成");']),'还书\n[待复习]\n');
      break;
    case 'J17-3':
      test('降序、负数与重复分数',edit(['Integer.compare(left, right)','Integer.compare(right, left)'],['scores.add(85);','scores.add(85); scores.add(-1); scores.add(90);']),'[90, 90, 85, 72, -1]\n');
      break;
    case 'J18-1':
      test('真实昵称',edit(['nickname = null','nickname = "小风"']),'小风\n13\ntrue\n');
      throws('数字格式错误',edit(['Integer.valueOf("12")','Integer.valueOf("十二")']),'NumberFormatException');
      break;
    case 'J18-2':
      test('同种子重放前三项',after(print('die'),print('random.nextInt(6)+1').repeat(2)+'Random second = new Random(1);'+print('second.nextInt(6)+1').repeat(3)),original+'5\n2\n4\n5\n2\n');
      break;
    case 'J18-3':
      test('小数位数、比较与舍入',edit(['new BigDecimal("10").divide(new BigDecimal("3")','new BigDecimal("1").divide(new BigDecimal("8")'],[print('share'),print('share')+'BigDecimal a=new BigDecimal("2.0"),b=new BigDecimal("2.00");'+print('a.equals(b)')+print('a.compareTo(b)')]),original.replace('3.33','0.13\nfalse\n0'));
      break;
    case 'J19-1': {
      const london=edit(['"Asia/Shanghai"','"Europe/London"']);
      test('伦敦一月显示时刻',london, original.replace('08:00','00:00'));
      test('伦敦七月显示时刻',change(london,['2026-01-01T00:00:00Z','2026-07-01T00:00:00Z']),original.replace('2026-01-01T08:00','2026-07-01T01:00'));
      break;
    }
    case 'J19-2':
      throws('平年拒绝二月二十九日',edit(['"2026/02/28"','"2026/02/29"']),'DateTimeParseException');
      test('闰年、不同输出格式和 150 秒',edit(['"2026/02/28"','"2028/02/29"'],['LocalDate end =',print('start.format(DateTimeFormatter.ofPattern("uuuu-MM-dd"))')+'LocalDate end ='],['first.plusSeconds(90)','first.plusSeconds(150)'],[print('Duration.between(first, second).getSeconds()'),print('Duration.between(first, second).getSeconds()')+print('Duration.between(first, second).toMinutes()')]),'2028-02-29\n2028/03/29\n1\n150\n2\n');
      break;
    case 'J19-3':
      test('捕获两组，跳过少一位的编号',edit(['"[A-Z]{2}\\\\d{3}"','"([A-Z]{2})([0-9]{3})"'],['任务 AB123 和 CD456','任务 AB123 和 CD456、EF12'],['found.group()','found.group(1) + ":" + found.group(2)']),'true\nfalse\nAB:123\nCD:456\ntrue\n');
      break;
    case 'J20-1': {
      for(const [text,chars,bytes] of [['Java',4,4],['春天',2,6],['😀',2,4]])test(`长度 ${text}`,edit(['"小禾Java"',`"${text}"`]),`${chars}\n${bytes}\n${text}\ntrue\n`);
      for(const [text,tail] of [['Java','4\n4\nJava\ntrue\n'],['春天','2\n6\n'+Buffer.from('春天').toString('latin1')+'\nfalse\n']])test('错用 ISO-8859-1：'+text,edit(['"小禾Java"',`"${text}"`],['new String(data, StandardCharsets.UTF_8)','new String(data, StandardCharsets.ISO_8859_1)']),tail);
      test('Reader 读回新文本',change(lesson.checks[0].answer,['"小雨"','"秋天"']),'秋天\n');
      break;
    }
    case 'J20-2': {
      const third=edit(['writer.write("文件");','writer.write("文件"); writer.newLine(); writer.write("练习完成");'],['String line;','int count = 0; String line;'],[print('line'),print('line')+'count++;'],[/count\+\+;\s*}/, 'count++; } System.out.println(count);']);
      test('三行计数与关闭清理',third,'Java\n文件\n练习完成\n3\n');
      test('空行也计入行数',change(third,['writer.write("文件");','writer.write("");']),'Java\n\n练习完成\n3\n');
      break;
    }
    case 'J20-3': {
      const info=print('buffer.position()+"/"+buffer.limit()+"/"+buffer.capacity()');
      const trace=edit(...['buffer.put(Files.readAllBytes(copy));','buffer.flip();','buffer.get(data);'].map(line=>[line,line+info]));
      test('写入、翻转和读取',trace,'4/16/16\n0/4/16\n4/4/16\nJava\n0\n');
      test('容量刚好',change(trace,['allocate(16)','allocate(4)']),'4/4/4\n0/4/4\n4/4/4\nJava\n0\n');
      throws('少一个字节',change(trace,['allocate(16)','allocate(3)']),'BufferOverflowException');
      test('中文按字节计算容量',change(trace,['allocate(16)','allocate(8)'],['"Java"','"中文"']),'6/8/8\n0/6/8\n6/6/8\n中文\n0\n');
      break;
    }
    case 'J21-1': {
      const shared=`static void select(List<Integer> nums, Predicate<Integer> test, Consumer<Integer> output) {
        for(int n:nums) if(test.test(n)) output.accept(n);
      }`;
      const code=edit(['import java.util.function.*;','import java.util.List; import java.util.function.*;'],['public class Main {','public class Main { '+shared],[print('passed.test(75)'),print('passed.test(75)')+`List<Integer> nums = List.of(2, 11, 12);
        select(nums,n->n%2==0,System.out::println); select(nums,n->n>10,System.out::println);`]);
      test('同一条遍历，偶数和大于 10',code,original+'2\n12\n11\n12\n');
      break;
    }
    case 'J21-2': {
      const pending = 'List<Integer> nums = List.of(1, 2, 3); var pending = nums.stream().filter(n -> { System.out.println(n); return true; }); '+print('"准备收集"');
      test('无终止操作',after(print('count'),pending),original+'准备收集\n');
      test('终止、重新创建流和计数',after(print('count'),pending+'pending.toList();'+print('nums.stream().count()')),original+'准备收集\n1\n2\n3\n3\n');
      throws('已消费的流不能重用',after(print('count'),pending+'pending.toList();pending.count();'),'IllegalStateException');
      break;
    }
    case 'J21-3':
      test('分组求和与自定义缺失提示',edit(['Map<Integer, Long> counts','Map<Integer, Integer> counts'],['Collectors.counting()','Collectors.summingInt(String::length)'],[print('first.orElseGet(() -> "未找到")'),'try { System.out.println(first.orElseThrow(() -> new IllegalArgumentException("没有K开头的词"))); } catch(IllegalArgumentException e){System.out.println(e.getMessage());}']),'{2=4, 4=8}\n没有K开头的词\n');
      break;
    case 'J22-1':
      test('扩大求和范围',edit(['number <= 4','number <= 6']),'合计线程\n21\n');
      test('自中断退出后由主线程读结果', edit(['number <= 4','number <= 8'],['total += number;',`total++;
          if (total == 4) Thread.currentThread().interrupt();
          if (Thread.currentThread().isInterrupted()) break;`]),'合计线程\n4\n');
      break;
    case 'J22-2':
      test('主线程顺序读新值', edit(['count = firstRead + 1;','count = count + 1;'],['count = secondRead + 1;','count = count + 1;']),'true\n42\n2\n');
      test('跟踪两次写回同一旧值',edit(['count = firstRead + 1;',print('"读"+firstRead')+print('"读"+secondRead')+'count = firstRead + 1;'+print('"写"+count')],['count = secondRead + 1;','count = secondRead + 1;'+print('"写"+count')]),'true\n42\n读0\n读0\n写1\n写1\n1\n');
      break;
    case 'J22-3': {
      const block=edit(['synchronized void increment()', 'void increment()'],['value++;','synchronized(this){value++;}']);
      for(const n of [1000,1500])test('同一实例锁、每线程 '+n+' 次',change(block,['index < 1000','index < '+n]),`${2*n}\n`);
      break;
    }
    case 'J23-1': {
      const failed=edit(['return "处理：" + context.get();','throw new IllegalArgumentException("任务失败");'],[print('first.get()'),'try { System.out.println(first.get()); } catch(ExecutionException e) { System.out.println(e.getCause().getMessage()); }']);
      test('失败任务仍执行 remove',failed,'任务失败\ntrue\n');
      test('同一线程遗漏清理的反例',change(failed,['context.remove();','context.get();']),'任务失败\nfalse\n');
      break;
    }
    case 'J23-2': {
      const methods=`static void update(ReentrantLock lock,int[] stock) {
        lock.lock(); try {stock[0]--;stock[1]++;} finally {lock.unlock();}
      }
      static String report(ReentrantLock lock,int[] stock) {
        lock.lock(); try {
          if (stock[0]+stock[1]!=2) throw new IllegalStateException();
          return "剩余：" + stock[0] + "，完成：" + stock[1];
        } finally {lock.unlock();}
      }`;
      const code=edit([/lock.lock\(\);[\s\S]*?lock.unlock\(\);\s*}/,'update(lock,stock); report(lock,stock);'],[print('"剩余：" + stock[0] + "，完成：" + stock[1]'),print('report(lock,stock)')],['public class Main {','public class Main { '+methods]);
      test('同锁保护一对更新和组合读取',code,original);
      break;
    }
    case 'J23-3':
      test('另一个虚拟线程任务与 main',after(print('fallback.join()'),`Future<Boolean> another = executor.submit(()->Thread.currentThread().isVirtual());
        System.out.println(another.get(5, TimeUnit.SECONDS)); System.out.println(Thread.currentThread().isVirtual());`),original+'true\nfalse\n');
      break;
    case 'J24-1': {
      const three=edit(['{"你好", "Java"}','{"甲", "乙", "丙"}']);
      test('TCP 三个完整行尾',three,'甲\n乙\n丙\n');
      const two=change(three,['writer.newLine();','if (!message.equals("乙")) writer.newLine();']);
      test('TCP 合并两行后第三次读取超时',two,'甲\n乙丙\n',{exception:'SocketTimeoutException'});
      test('关闭发送方向后读到 EOF',change(two,['for (int i = 0;', 'client.shutdownOutput(); for (int i = 0;']),'甲\n乙丙\nnull\n');
      break;
    }
    case 'J24-2': {
      const word=edit(['"你好"','"JavaUDP"']);
      test('UDP 完整数据报',word,'JavaUDP\n7\n');
      for(const value of ['Java','JavaUDP'])test('UDP 可接收 4 字节，发送 '+value,change(word,['buffer.length - 2','4'],['"JavaUDP"',`"${value}"`]),'Java\n4\n');
      break;
    }
    case 'J24-3':
      for(const [status,text] of [[503,'稍后重试'],[404,'未找到'],[200,'你好HTTP']])test(`HTTP 状态码 ${status}`,edit(['"你好HTTP"',`"${text}"`],['sendResponseHeaders(200,',`sendResponseHeaders(${status},`]),`${status}\n${text}\n`);
      break;
    case 'J26-1': {
      const moved=edit(['@Track("practice")',''],['class Other {}','@Track("practice") class Other {}']);
      test('把 RUNTIME 注解移到 Other',moved,'none\ntrue\n');
      const compileTime=change(moved,[/@Retention\(RetentionPolicy.RUNTIME\).*/, '']);
      test('删除 Retention 的默认值',compileTime,'none\nfalse\n');
      reject('仅限 METHOD 时标在类上',change(compileTime,['ElementType.TYPE','ElementType.METHOD']),/annotation.type.not.applicable/);
      break;
    }
    case 'J26-2': {
      const logged=edit(['return n + 2;',print('"进来了"')+'return n + 2;']);
      test('合法调用进入方法体',logged,'进来了\n7\n');
      test('反射参数错误还未进入方法体',change(logged,['add.invoke(new Score(), 5)','add.invoke(new Score(), (Object)null)'],['catch (NoSuchMethodException error)','catch (IllegalArgumentException e) { System.out.println("参数错误"); } catch (NoSuchMethodException error)']),'参数错误\n');
      test('方法内部异常有包装',change(logged,['return n + 2;','throw new IllegalStateException();']),'进来了\nmethod failed: IllegalStateException\n');
      break;
    }
    case 'J27-1': {
      const calls=edit([/System.out.println\(describe\(-1\)\);[\s\S]*?System.out.println\(describe\(true\)\);/,['0','0L','""','null'].map(value=>print(`describe(${value})`)).join('\n')]);
      test('Integer、Long、空串与 null',calls,'页数：0\n不支持的类型\n说明：\n未填写\n');
      test('无 case null 时遇到空引用', change(calls,['case null -> "未填写";','']),'页数：0\n不支持的类型\n说明：\n',{exception:'NullPointerException'});
      reject('普通分支挡住后续负数分支',change(calls,[/(case Integer pages when[^\n]+)\n\s*(case Integer pages ->[^\n]+)/,'$2\n$1']),/pattern.dominated|dominated/);
      break;
    }
    case 'J25-1':
      test('逐项构造、标题保真与值比较', projectProbe(String.raw`
        for (String name: new String[]{"  读书  ","读  书","读\t书"}) {
          try { System.out.println(new Task(1, name,false).title()); }
          catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        }
        System.out.println(new Task(1,"读书",false).equals(new Task(1,"写字",false)));`),'读书\n读  书\n标题不能含控制字符\nfalse\n');
      break;
    case 'J25-2':
      test('先取快照，再删最大编号和新增',projectProbe(`TaskBook book=new TaskBook(); book.add("甲");book.add("乙");
        var old=book.all(); book.remove(2); book.add("丙");
        for(Task item:old)System.out.println(item.display());
        for(Task item:book.all())System.out.println(item.display());`),'1 [ ] 甲\n2 [ ] 乙\n1 [ ] 甲\n3 [ ] 丙\n');
      break;
    case 'J25-3':
      test('重复完成、未知编号、插入顺序',projectProbe(`TaskBook book=new TaskBook();book.add("甲");book.add("乙");
        book.rename(1,"新甲");book.rename(2,"新乙");
        for(int i=0;i<3;i++) book.complete(2);
        try {book.rename(99,"不存在");} catch(IllegalArgumentException e){System.out.println(e.getMessage());}
        System.out.println(book.completed());for(Task item:book.all())System.out.println(item.display());`),'找不到任务：99\n1\n1 [ ] 新甲\n2 [x] 新乙\n');
      break;
    case 'J25-4':
      test('两条无效命令后仍能改名和列出',projectSources,cli+'已保存\n输入有误：用法：rename 编号 新标题\n输入有误：list 不需要参数\n已保存\n1 [ ] 读  书\n',{stdin:'add 读书\nrename 1\nlist 多余内容\nrename\t1\t读  书\nlist\nquit\n'});
      break;
    case 'J25-5': {
      const header='STAR-TASKS\t1\t2\n';
      const valid=header+'1\tfalse\t读书\n';
      const emptyCells=valid.slice(0,-1)+'\t\n';
      for(const [label,text,expected] of [['原档',valid,'1 [ ] 读书'],['仅保留头行',header,'暂无任务'],['第二行末尾多一栏',emptyCells,null]]) {
        test('读取'+label,projectSources,expected===null?'':cli+expected+'\n',{
          stdin:'list\nquit\n', failure:expected===null?'第2行格式错误':null,
          setup:cwd=>writeFileSync(join(cwd,'tasks.tsv'),text),
          verify:cwd=>assert.equal(readFileSync(join(cwd,'tasks.tsv'),'utf8'),text)
        });
      }
      break;
    }
    case 'J25-6':
      test('同一文件两份读入，后写覆盖',projectProbe(`var file=java.nio.file.Path.of("实验.tsv");
        TaskBook original=new TaskBook();original.add("读书");TaskStore.save(file,original);
        TaskBook a=TaskStore.load(file);TaskBook b=TaskStore.load(file);
        a.rename(1,"读完一章");TaskStore.save(file,a);b.complete(1);TaskStore.save(file,b);
        System.out.println(TaskStore.load(file).all().get(0).display());`),'1 [x] 读书\n');
      break;
    case 'J25-7':
      throws('去掉过滤条件，失败定位在完成之前', edit(['.filter(Task::done)','']),'IllegalStateException: 未通过：未完成的任务不能计数');
      throws('改名静默拒绝也不能通过',change(lesson.writing.answer,['tasks.put(id, require(id).rename(title));','if (title.isBlank()) return; tasks.put(id,require(id).rename(title));']),'IllegalStateException: 未通过：确实拒绝空标题');
      break;
    case 'J25-8':
      test('重启、切换目录、删除最大编号、新编号不复用',projectSources,cli+'已保存\n'.repeat(4),{
        stdin:'add 甲\nadd 乙\nrename 1 读书\ndone 1\nquit\n', args:cwd=>[join(cwd,'学习 记录.tsv')],
        verify:cwd=>{
          const other=join(cwd,'另一目录');mkdirSync(other);
          const file=join(cwd,'学习 记录.tsv');
          const launch=(commands,expected)=>{
            const result=runTool('java',['-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-cp',join(cwd,'out'),'Main',file],other,commands);
            assert.equal(result.status,0,result.stderr);assert.equal(result.stdout.replaceAll('\r\n','\n'),cli+expected);
          };
          launch('list\nstats\nremove 2\nquit\n','1 [x] 读书\n2 [ ] 乙\n完成：1/2\n已保存\n');
          launch('add 丙\nlist\nstats\nquit\n','已保存\n1 [x] 读书\n3 [ ] 丙\n完成：1/2\n');
          assert.equal(readFileSync(file,'utf8'),'STAR-TASKS\t1\t4\n1\ttrue\t读书\n3\tfalse\t丙\n');
          assert.equal(readdirSync(other).length,0);
        }
      });
      break;
    default: throw Error(id + ': missing experiment');
  }
  assert.ok(rows.length>before,id+' no cases');
  console.log(id,rows.length-before,'local experiment checks passed');
}
try {
  for (const lesson of lessons.filter(l=>!ids.length || ids.includes(l.id))) checkLesson(lesson);
  if (report) writeFileSync(resolve(report),JSON.stringify(rows,null,2)+'\n','utf8');
  const summary={lessons:new Set(rows.map(x=>x.id)).size,checks:rows.length,compileRejected:rows.filter(x=>x.diagnostic).length,runtimeRejected:rows.filter(x=>x.exception).length};
  console.log('Local experiments',JSON.stringify(summary));
} finally {
  assert.equal(dirname(realpathSync(tempRoot)),realpathSync(tmpdir()));
  rmSync(tempRoot,{recursive:true});
}
