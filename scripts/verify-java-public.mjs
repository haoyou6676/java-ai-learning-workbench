// Exercise the site's own extensions, never external code. A public discussion
// is a topic reference, not the authority for the answer or the Java version.
import assert from 'node:assert/strict';
import { lessons } from '../dist/curriculum.js';
import { imports, runProbes } from './java-probe-tools.mjs';
import { publicCases } from './java-public-cases.mjs';

const controls = {
  'J06-1':'固定入口；换两个循环体，不把一次运行当作次数上限。',
  'J18-2':'固定种子举例，不以有限样本证明均匀性。',
  'J22-2':'用屏障拆开读写再对照串行 n++，不是随机调度下的出现频率。',
  'J22-3':'两条相反方向的调用记录锁序，无环的理由见正文，单次运行不能排除死锁。',
  'J23-1':'用门闩阻止首个任务在关闭前退出。',
  'J23-2':'用门闩让观察发生在两次原子更新中间。',
  'J23-3':'本地异常完成的阶段，以调用次数代替发货查询。',
  'J24-1':'本机 TCP 回环；用限时观察代替无限等，另测换行与写端 EOF。',
  'J24-2':'构造本地 DatagramPacket 检查有效区，未发送数据报。',
  'J24-3':'本机 HTTP 服务分别返回 201 和 300，未访问业务服务。',
  'J25-4':'用两行固定输入调用配套工程的 Main.execute。',
  'J25-6':'只在临时副本的移动处注入 AtomicMoveNotSupportedException，不跨真实磁盘。',
  'J25-7':'对照真实构造器与放宽一位的判断。',
  'J25-8':'同一份带包名的类构建两个 JAR，实际检查启动器的失败与成功。'
};
const repairs = {
  'J11-3':['a=new int[1];', '', '9'],
  'J12-1':['Child(){}', 'Child(){super(7);}', '7'],
  'J16-1':['put(8)', 'put("8")', '8'],
  'J16-2':['T extends Number>', 'T extends Number & Comparable<T>>', 'true'],
  'J27-1':['case CharSequence cs -> 1;case String s when s.isEmpty() -> 2;', 'case String s when s.isEmpty() -> 2;case CharSequence cs -> 1;', '0 2 1 3']
};
function swap(text, from, to) {
  assert.equal(text.split(from).length,2,from);
  return text.replace(from,()=>to);
}
assert.deepEqual(publicCases.map(t=>t.id),lessons.map(l=>l.id));
runProbes('公开资料延伸题', publicCases, ({id,question,code,expected}, lesson, {project,write,exec,compile,launch,verify}) => {
  assert.equal(question,lesson.publicPractice.question,id);
  const row = {question, control:controls[id]};
  if (id === 'J25-8') {
    write('Main.java',code);
    compile(['Main.java']);
    const jar = (name, entry) => {
      const made=exec('jar','--create','--file',name,'--main-class',entry,'academy/Main.class');
      assert.equal(made.status,0,made.stderr);
      return launch('-jar',name);
    };
    const bad=jar('wrong.jar','Main');
    assert.equal(bad.status,1);
    assert.match(bad.stderr,/ClassNotFoundException: Main\b/);
    const good=jar('correct.jar','academy.Main');
    assert.equal(good.status,0,good.stderr);
    assert.equal(good.stdout,'OK');
    row.output='wrong->error correct->'+good.stdout;
    assert.equal(row.output,expected);
    return row;
  }
  const files=['Check.java'];
  let unit='Check';
  let source;
  if (id==='J11-2') {
    source=code;
    files.push('Helper.java');
    unit='school.ui.Check';
    write('Helper.java','package school; class Helper {public static int number(){return 2;}}');
  } else {
    const [members,body] = code.includes('§') ? code.split('§') : ['',code];
    source=`${imports}
import java.lang.annotation.*;
public class Check {
    static final StringJoiner output = new StringJoiner(" ");
    static void show(Object... fields){ for (Object f:fields) output.add(String.valueOf(f)); }
    ${members}
    public static void main(String[] args) throws Exception {
      ${body}
      System.out.print(output);
    }
}`;
  }
  if (id.startsWith('J25-')) {
    files.push(...project((file,text) => file==='TaskStore.java' && id==='J25-6'
      ? swap(text, 'Files.move(temporary, target, StandardCopyOption.ATOMIC_MOVE);', 'throw new AtomicMoveNotSupportedException(temporary.toString(), target.toString(), "forced");')
      : text));
  }
  write('Check.java',source);
  const diagnostic = compile(files, expected.startsWith('!') && expected.slice(1));
  if (diagnostic) {
    row.diagnostic=diagnostic;
    if(id==='J11-2'){
      write('Helper.java','package school; public class Helper {public static int number(){return 2;}}');
      expected='2';
    }else{
      const [from,to,target] = repairs[id];
      write('Check.java',swap(source,from,to));
      expected=target;
    }
    compile(files);
    row.repaired=verify(unit,expected).output;
    return row;
  }
  if(id==='J15-1') {
    const child='catch(NumberFormatException e){return 2;}';
    const parent='catch(IllegalArgumentException e){return 3;}';
    write('Check.java',swap(source,child+parent,parent+child));
    row.diagnostic=compile(files,'except.already.caught');
    write('Check.java',source);
    compile(files);
  }
  return {...row,...verify(unit,expected)};
});
