import { sameOutput } from './engine.js';
import { snippetTokens } from './blank-check.js';

const endpoint = typeof location === 'object' && /^https?:$/.test(location.protocol) ? '/api/code/run' : 'https://wandbox.org/api/compile.ndjson';
// Compile the unmodified student source in a UTF-8 process for filenames and console I/O.
export const launcher = `class WeiguangRunner {
  static int start(String... args) throws Exception {
    ProcessBuilder process = new ProcessBuilder(args).inheritIO();
    process.environment().put("LC_ALL", "C.UTF-8");
    process.environment().put("LANG", "C.UTF-8");
    return process.start().waitFor();
  }
  public static void main(String[] args) throws Exception {
    String bin = System.getProperty("java.home") + "/bin/";
    int status = start(bin + "javac", "-encoding", "UTF-8", "Main.java");
    if (status != 0) { System.err.println("__WEIGUANG_COMPILE_ERROR__"); System.exit(status); }
    System.exit(start(bin + "java", "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8", "Main"));
  }
}`;
// Preserve the byte-identical default template for existing clients. A lesson
// may select the other fixed template, never arbitrary compiler options.
const launcher17 = launcher.replace('"UTF-8", "Main.java"', '"UTF-8", "--release", "17", "Main.java"');
export function needsJavaInput(code) {
  const tokens = snippetTokens(code).map(token => token.text);
  return tokens.some((token, index) => token === 'System' && tokens[index + 1] === '.' && tokens[index + 2] === 'in');
}
export function javaRequest(code, stdin = '', release = 21) {
  return { compiler: 'openjdk-jdk-21+35', code: release === 17 ? launcher17 : launcher, codes: [{ file: 'Main.java', code }], stdin, save: false };
}
const failure = (type, message, hint = '') => ({ ok: false, output: '', trace: [], error: { type, message, hint, line: null, column: 1 } });

export function parseJavaResult(data, code) {
  if (!data || !['string', 'number'].includes(typeof data.status) || typeof data.program_output !== 'string') return failure('service', '在线运行服务没有返回完整结果。', '代码已保留，请稍后再试，也可以下载后在本地运行。');
  if (/(?:^|\n)(?:Error: )?OCI runtime error:/.test((data.compiler_error || '') + '\n' + (data.program_error || ''))) return failure('service', '在线运行环境暂时无法启动。', '代码已保留，这不是你的代码写错了。请稍后再运行。');
  const output = data.program_output;
  if (String(data.status) === '0' && !data.signal) return { ok: true, output, trace: [], warnings: data.compiler_error || '' };
  const childCompile = (data.program_error || '').includes('__WEIGUANG_COMPILE_ERROR__');
  const compile = childCompile || /\berror:/.test(data.compiler_error || '');
  const raw = (childCompile ? data.program_error.replace('__WEIGUANG_COMPILE_ERROR__', '').trim() : compile ? data.compiler_error : data.program_error || data.compiler_error || data.signal || '程序没有正常结束。');
  const sourceMatch = raw.match(/(?:\.\/)?Main\.java:(\d+):/) || raw.match(/Main\.java:(\d+)\)/);
  const line = sourceMatch ? Number(sourceMatch[1]) : null;
  const lines = raw.split('\n'), at = lines.findIndex(text => /Main\.java:\d+:/.test(text));
  const caret = at >= 0 && lines[at + 2]?.includes('^') ? lines[at + 2].indexOf('^') + 1 : 1;
  let message = compile ? 'Java 编译器发现了写法问题，程序还没有开始运行。' : '程序开始运行后遇到了问题。';
  let hint = '先检查标出的位置，再与本课示例和代码拆解对照。';
  const rules = [
    [/';' expected/, '这条语句末尾缺少英文分号 ;。', '检查提示行和它的上一行，在完整语句结尾补上英文分号。'],
    [/unclosed string literal/, '文字两边的英文双引号没有配成一对。', '把文字放在一对英文双引号中；一行内的文字不要直接换到下一行。'],
    [/illegal start of expression|not a statement/, '这一行的指令还没有写完整，或符号的位置不对。', '检查括号、等号、分号和大括号，按示例把一条指令写完整。'],
    [/class .* is public, should be declared in a file named/, '程序中的类名和文件名不一致。', '本课文件名是 Main.java，请先保留 public class Main 这一行。'],
    [/has private access|is not public in/, '这里尝试使用的成员没有向当前位置开放。', 'private 表示只在所属类的允许范围内使用。查看本课是否应通过公开方法读取或修改，而不是直接访问字段。'],
    [/non-static .* cannot be referenced from a static context/, '这里在没有具体对象的地方，使用了属于某个对象的成员。', 'main 带 static，不会自动拥有一个当前对象。先 new 创建对象，再通过对象调用需要的方法或字段。'],
    [/is abstract; cannot be instantiated/, '这个类还留着未完成的步骤，不能直接创建对象。', 'abstract 类不能直接 new；请创建已经补全这些步骤的具体子类。'],
    [/is not abstract and does not override abstract method|does not override or implement a method/, '这个方法还没有正确接上父类或接口的约定。', '核对方法名、参数类型和返回类型；实现接口的方法通常还需要 public。'],
    [/attempting to assign weaker access privileges/, '这个实现方法的可见范围比原约定更小。', '接口里的普通实例方法是 public，实现时也要写 public，不能缩小访问范围。'],
    [/call to (?:super|this) must be first statement/, '构造器调用父类或另一个构造器的位置不对。', '本课程的 Java 17 写法把 super(...) 或 this(...) 放在构造器的第一条语句，两者不能同时使用。'],
    [/unreported exception .*must be caught or declared/, '这个操作可能发出检查异常，还没有说明由谁接手。', '可以用 try / catch 在这里处理，或者在方法声明中用 throws 把处理责任继续交给调用者。'],
    [/exception .*has already been caught/, '前面的 catch 已经能接住这类异常，后面的处理到不了。', '先写较具体的异常，再写较宽的类型，例如 NumberFormatException 放在 IllegalArgumentException 前面。'],
    [/must be final or effectively final/, '内部类读取了外面的局部变量，但这个变量后来又被修改。', '捕获的局部变量需要 final 或有效 final，也就是初始化后不再重新赋值；检查自增和再次赋值。'],
    [/inherits unrelated defaults/, '两个接口给出了同名的默认做法，Java 无法自动选择。', '在实现类里重写这个方法，明确写出自己的做法；需要某个直接接口的默认方法时，用 接口名.super.方法名()。'],
    [/sealed, non-sealed or final modifiers expected/, 'sealed 类型的直接子类还没有说明能否继续被继承。', '本题若要求到此为止，就加 final；继续限制名单用 sealed，开放后续继承用 non-sealed。'],
    [/cannot inherit from final/, '这里试图继承一个已经声明不允许再有子类的类型。', 'final 类和 record 都不能再被继承。检查本课是否应通过保存另一个对象来组合功能。'],
    [/expression type .* is a subtype of pattern type|unconditional patterns in instanceof are not supported/, '按 Java 17 的规则，这个类型模式不能再绑定一个已知同型或更宽类型的变量。', '先看左边表达式的声明类型。若它已经是 Bus，只要判空再直接用它即可；若想演示类型筛选，请保留较宽的 Vehicle 声明。'],
    [/patterns in switch statements are (?:not supported|a preview feature)|case, default, or '}' expected.*when/s, '这种 switch 模式写法与当前编译版本不符。', '查看课时标注；本课程使用带 when 的类型模式时按 Java 21 编译。普通 switch 请先核对 case 和分支语句。'],
    [/variable .* is already defined/, '同一个作用范围内，变量名用重了。', '要更新旧变量，不要再写一次类型；要表示另一份数据，请换一个名字。内层代码块仍能看见外层的同名局部变量。'],
    [/cannot find symbol/, '这里使用的名字没有被 Java 找到。', '检查名字的大小写、拼写，以及它是否已经声明。变量名要与前面定义的一致。'],
    [/incompatible types|possible lossy conversion/, '这里两边的数据类型不合适，可能装不下或不是同一种数据。', '例如 String 是文字，int 是整数；double 的小数不能直接交给 int。对照本课的类型写法。'],
    [/might not have been initialized/, '这个变量还没有存入值，就被拿来使用了。', '先给变量赋一个合适的值，再读取它。'],
    [/reached end of file while parsing/, '程序读到结尾时，还有括号或代码块没有结束。', '从提示附近向上检查，每个左大括号 { 都需要对应的右大括号 }。'],
    [/illegal character/, '代码里出现了 Java 不认识的符号。', '优先检查引号、括号和分号是否使用英文符号；中文文字放在引号里面。'],
    [/does not cover all possible input values/, '这条 switch 还没有说明其他输入怎么办。', '检查是否需要 default 分支，给没有匹配到的值一个结果。'],
    [/missing return statement/, '这个需要交回结果的方法，有一条执行路线没有返回值。', '检查 return，确保需要的每条路线都会交回规定类型的结果。'],
    [/ArrayIndexOutOfBoundsException/, '读取数组时，下标超出了实际存在的位置。', '数组下标从 0 开始，最后一个位置是 length - 1。二维数组要检查当前行的长度。'],
    [/StringIndexOutOfBoundsException/, '截取文字的位置超出了字符串长度。', 'substring 的起点从 0 开始，终点不能超过 length()，并且终点本身不包含在结果中。'],
    [/ArithmeticException/, '整数运算出错，常见原因是除数为 0。', '检查 / 或 % 右边的值；需要先判断时，把保护条件放在 && 左边。'],
    [/NumberFormatException|InputMismatchException/, '读到的内容不能按要求变成数字。', '检查运行输入是否为数字、是否超出范围；文字转换前可先去掉首尾空格。'],
    [/NoSuchElementException/, '这里想取一项数据，但当前没有可取的内容。', '读取输入前检查是否还有内容；从集合或 Optional 取值前检查是否为空，也可以选择默认值。'],
    [/DateTimeParseException|DateTimeException/, '日期或时间不符合要求，可能是格式不匹配或日期本身不存在。', '核对日期文字与格式，例如 uuuu-MM-dd；严格解析不会接受 2 月 30 日。涉及时间差时也要区分日期、时刻与时区。'],
    [/PatternSyntaxException/, '正则表达式的写法不完整，或转义符的位置有误。', '先检查括号和方括号是否配对；Java 字符串和正则各有一层转义，数字匹配可以先用 [0-9] 表示。'],
    [/UnsupportedOperationException/, '这个对象不允许执行当前修改操作。', 'List.of 等方法创建的集合不能直接增加、删除或替换元素；需要修改时，先复制到 new ArrayList<>(原集合)。'],
    [/ClassCastException/, '程序把一个对象当成了不相容的类型。', '检查强制转换是否符合对象的实际类型；使用带类型参数的泛型可以提前发现许多此类问题。'],
    [/StackOverflowError/, '方法不断调用自己，还没有走到停止的位置。', '检查递归的停止条件，以及每次调用是否真的向停止条件靠近。'],
    [/\b(?:ExecutionException|CompletionException)\b/, '后台任务执行失败，等待结果时把任务中的异常带了回来。', '查看原始错误里的 Caused by，先修复任务内部的原因；get 或 join 只是取得结果的位置。'],
    [/RejectedExecutionException/, '线程池没有接收这个新任务。', '检查是否已经 shutdown，或线程池和等待队列是否达到容量；先提交需要的任务，再在 finally 中关闭线程池。'],
    [/IllegalMonitorStateException/, '当前线程没有持有所需的锁，却尝试释放锁或操作等待状态。', '核对加锁和解锁是否由同一个线程完成；lock 后用 try / finally 确保只释放自己持有的锁。'],
    [/SocketTimeoutException|Http(?:Connect)?TimeoutException/, '网络操作在指定时间内没有完成。', '检查对方是否已发送完整消息、是否需要换行或长度标记，并确认服务已经启动；超时与 HTTP 错误状态码是两种不同结果。'],
    [/ConnectException/, '连接没有建立成功。', '核对地址和端口，以及服务是否已开始监听；本课使用本机回环地址和程序自动分配的端口。'],
    [/BindException/, '程序没有绑定到指定的本机地址或端口。', '固定端口可能已被占用；保留示例的回环地址和端口 0，让系统分配空闲端口。'],
    [/NullPointerException/, '这里还没有实际的数据对象，却尝试读取它的内容。', '检查变量是否已经创建并赋值；空引用 null 表示当前没有指向任何对象。']
  ];
  for (const [pattern, text, advice] of rules) if (pattern.test(raw)) { message = text; hint = advice; break; }
  return { ok: false, output, trace: [], error: { type: compile ? 'syntax' : 'runtime', line: line && line <= code.split('\n').length ? line : null, column: caret, message, hint, raw } };
}

export async function runJava(code, stdin = '', signal, onProgress, release = 21, track) {
  const limit = track === 'journey' ? 30000 : 16000;
  if (typeof code !== 'string' || code.length > limit || typeof stdin !== 'string' || stdin.length > 2000) return failure('service', `代码最多 ${limit} 个字符，运行输入最多 2000 个字符。`);
  if (!code.trim()) return failure('syntax', '编辑区还是空的，先按题目写出程序。', '先写 Main 类和 main 入口，再把处理步骤放进 main；入口写法可以回到“学一点”的术语解释查看。');
  const request = javaRequest(code, stdin, release);
  if (track === 'journey' && endpoint === '/api/code/run') request.track = track;
  return runRemoteProgram(request, code, signal, parseJavaResult, onProgress);
}
export async function runJavaCases(code, assessment, signal, onProgress, release = 21) {
  return runCases(assessment,signal,onProgress,
    (stdin,runSignal,progress)=>runJava(code,stdin,runSignal,progress,release,assessment.track),
    (result,test)=>gradeJava(code,result,test).passed);
}
export async function runCases(assessment, signal, onProgress, run, passed) {
  const cases = [assessment, ...assessment.verificationCases.map(({stdin, target}) => ({ ...assessment, stdin, target }))];
  const controller = new AbortController();
  const runSignal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
  const runs = cases.map((test, index) => run(test.stdin, runSignal, index === 0 ? onProgress : undefined));
  try {
    const first = await runs[0];
    for (const [index, test] of cases.entries()) {
      const result = index === 0 ? first : await runs[index];
      if (!passed(result, test)) return { result, input: test.stdin, target: test };
    }
    return { result: first, input: assessment.stdin, target: assessment };
  } finally {
    controller.abort();
  }
}
export async function runRemoteProgram(request, code, signal, parse = parseJavaResult, onProgress = () => {}) {
  if (signal?.aborted) return failure('cancelled', '这次运行已取消。');
  // At most one retry, and never replay a program that already produced output.
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController(), abort = () => controller.abort();
    const data = { status: '', signal: '', compiler_output: '', compiler_error: '', program_output: '', program_error: '' };
    let reader, size = 0, pending = '', finished = false, retry = false, timedOut = false;
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, 30000);
    signal?.addEventListener('abort', abort, { once: true });
    try {
      if (signal?.aborted) return failure('cancelled', '这次运行已取消。');
      onProgress({ stage: attempt ? 'retry' : 'connecting', attempt });
      const response = await fetch(endpoint, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(request), signal: controller.signal });
      if (!response.ok) {
        retry = [502, 503, 504].includes(response.status);
        if (!retry || attempt) return failure('service', response.status === 429 ? '运行服务繁忙，请稍后再试。' : '在线运行服务暂时无法连接。', '草稿已保存，可以稍后重试。');
      } else {
        reader = response.body.getReader();
        const decoder = new TextDecoder();
        const channels = { CompilerMessageS: 'compiler_output', CompilerMessageE: 'compiler_error', StdOut: 'program_output', StdErr: 'program_error', ExitCode: 'status', Signal: 'signal' };
        const consume = line => {
          if (!line.trim()) return;
          const event = JSON.parse(line);
          if (typeof event.data !== 'string') throw new Error('Invalid runtime event');
          if (finished) throw new Error('Runtime event after completion');
          if (event.type === 'Control') {
            if (event.data === 'Start') onProgress({stage:'running',attempt});
            if (event.data === 'Finish') finished = true;
          } else if (channels[event.type]) {
            data[channels[event.type]] += event.data;
            onProgress({stage:'output',attempt,output:data.program_output});
          }
        };
        for (;;) {
          const {done, value} = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > 128000) return failure('service', '本次输出太多，已停止接收。', '减少循环次数或输出内容后再运行。');
          pending += decoder.decode(value, {stream:true});
          let newline;
          while ((newline = pending.indexOf('\n')) >= 0) {
            consume(pending.slice(0, newline));
            pending = pending.slice(newline + 1);
          }
        }
        consume(pending + decoder.decode());
        if (!finished || !data.status && !data.signal) throw new Error('Incomplete runtime result');
        if (!data.status && data.signal) data.status = '1';
        const result = parse(data, code);
        if (result.error?.type !== 'service' || data.program_output) return result;
        retry = true;
        if (attempt) return result;
      }
    } catch {
      if (signal?.aborted) return failure('cancelled', '这次运行已取消。');
      retry = !data.program_output && !data.program_error && !data.compiler_error && !data.compiler_output;
      if (attempt || !retry) {
        return {...failure('service', timedOut ? '运行等待超时，已停止等待。' : '运行连接中断，请稍后重试。', '草稿已保存，已收到的输出保留在下方。'), output:data.program_output};
      }
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      controller.abort();
      await reader?.cancel().catch(() => {});
    }
    if (!retry || signal?.aborted) return failure('cancelled', '这次运行已取消。');
  }
}
export function gradeJava(code, result, task, assisted = false) {
  if (!result.ok) return { passed: false, status: result.error.type };
  if (!sameOutput(result.output, task.target)) return { passed: false, status: 'different' };
  const tokens = snippetTokens(code).filter(token => !/^['"]/.test(token.text)).map(token => token.text);
  for (const group of task.requirements || []) {
    if (!group.any.some(word => tokens.includes(word))) return { passed: false, status: 'requirement', message: group.message, hint: task.hints?.[0] || '先检查题目要求使用的语句，写在注释和文字里的名字不会执行。' };
  }
  return { passed: true, status: assisted ? 'with-help' : 'independent' };
}
export function javaReport(code, result, task, verdict) {
  if (!result.ok) { const error = result.error; return { ...error, displayLine: error.line, source: error.line ? code.split('\n')[error.line - 1] || '' : '', suggestion: error.hint, trace: [] }; }
  const base = { line: null, displayLine: null, column: 1, source: '', trace: [] };
  if (verdict.passed) return { ...base, message: '程序已经编译并运行，本次结果符合要求。', suggestion: task.explanation || '可以修改一个值，再运行观察结果怎样变化。' };
  if (verdict.status === 'requirement') return { ...base, message: verdict.message, suggestion: verdict.hint };
  const actual = result.output.replace(/\r\n?/g, '\n'), expected = task.target.replace(/\r\n?/g, '\n');
  let offset = 0;
  while (offset < actual.length && offset < expected.length && actual[offset] === expected[offset]) offset++;
  const describe = char => char === undefined ? '缺少内容' : char === '\n' ? '换行' : char === ' ' ? '空格' : JSON.stringify(char);
  return { ...base, message: '输出第 ' + actual.slice(0, offset).split('\n').length + ' 行最先不同的位置：实际是' + describe(actual[offset]) + '，目标是' + describe(expected[offset]) + '。', suggestion: (task.hints?.[0] || '程序能运行。') + ' 对照这组输入，从第一处不同检查计算、判断和输出。' };
}
