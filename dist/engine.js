// ponytail: an intentionally limited teaching interpreter; use a sandboxed JDK for full Java.
const identifierPattern = /^[\p{L}\p{Nl}\p{Sc}\p{Pc}][\p{L}\p{Nl}\p{Sc}\p{Pc}\p{Mn}\p{Mc}\p{Nd}]*/u;
// Java 17 reserved keywords, plus the two boolean literals and null. Contextual
// words like record and yield are not reserved as local variable names.
const reservedNames = new Set((
  'abstract assert boolean break byte case catch char class const continue default do double else enum extends ' +
  'final finally float for goto if implements import instanceof int interface long native new package private ' +
  'protected public return short static strictfp super switch synchronized this throw throws transient try void ' +
  'volatile while _ true false null'
).split(' '));
export function runStatements(code, overrides = {}) {
  const trace = [], variables = new Map(), declarations = new Map(), reads = new Set();
  let i = 0, output = '', depth = 0;
  const position = offset => {
    const before = code.slice(0, offset).split('\n');
    return { line: before.length, column: before.at(-1).length + 1, offset };
  };
  function fail(message, hint, type = 'syntax', offset = i) { throw { message, hint, type, ...position(offset) }; }
  function space() {
    for (;;) {
      while (i < code.length && /[ \t\f\n\r]/.test(code[i])) i++;
      if (code.startsWith('//', i)) { while (i < code.length && code[i] !== '\n' && code[i] !== '\r') i++; }
      else if (code.startsWith('/*', i)) {
        const start = i, end = code.indexOf('*/', i + 2);
        if (end < 0) fail('这段注释没有结束。', '在注释末尾补上 */。', 'syntax', start);
        i = end + 2;
      } else return;
    }
  }
  function token(text, message, hint) {
    space();
    if (!code.startsWith(text, i)) fail(message, hint);
    i += text.length;
  }
  function semicolon() {
    const end = i;
    space();
    if (code[i] !== ';') fail('这条语句末尾缺少英文分号 ;。', '在上一段表达式或右括号后面补上 ;，不要用中文分号。', 'syntax', end);
    i++;
  }
  function identifier() {
    space();
    const name = code.slice(i).match(identifierPattern)?.[0];
    if (!name) fail('这里需要一个变量名。', '变量名可以用中文或英文字母开头，例如 数量、姓名 或 total；不要用数字开头。');
    i += name.length;
    return name;
  }
  function string() {
    const start = i++;
    let value = '';
    const escapes = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', s: ' ', '"': '"', "'": "'", '\\': '\\' };
    while (i < code.length) {
      const ch = code[i++];
      if (ch === '"') return { type: 'String', value };
      if (ch === '\n' || ch === '\r') fail('这段文字缺少同一行的右侧英文双引号。', '在文字末尾、右括号之前补上 "。', 'syntax', start);
      if (ch !== '\\') { value += ch; continue; }
      const escapeStart = i - 1, escaped = code[i++];
      if (escaped === undefined) fail('反斜杠后还缺少字符。', '先按示例直接填写文字。', 'syntax', escapeStart);
      if (Object.hasOwn(escapes, escaped)) value += escapes[escaped];
      else if (/[0-7]/.test(escaped)) {
        let digits = escaped;
        const max = /[0-3]/.test(escaped) ? 3 : 2;
        while (digits.length < max && i < code.length && /[0-7]/.test(code[i])) digits += code[i++];
        value += String.fromCharCode(parseInt(digits, 8));
      } else if (escaped === 'u') fail('本版练习器暂不支持 Unicode 转义。', '可以直接输入中文；这属于练习器支持范围的限制。', 'unsupported', escapeStart);
      else fail('这里的转义写法不正确。', '如果只是输出文字，先检查是否多写了反斜杠。', 'syntax', escapeStart);
    }
    fail('这段文字还缺少右侧英文双引号。', '在文字末尾补上 "。', 'syntax', start);
  }
  function unknownName(name, offset) {
    let closest = null, best = 3;
    for (const known of variables.keys()) {
      if (name.length > 40 || known.length > 40 || Math.abs(name.length - known.length) > 2) continue;
      let row = Array.from({ length: known.length + 1 }, (_, n) => n);
      for (let a = 0; a < name.length; a++) {
        const next = [a + 1];
        for (let b = 0; b < known.length; b++) next.push(Math.min(next[b] + 1, row[b + 1] + 1, row[b] + (name[a] === known[b] ? 0 : 1)));
        row = next;
      }
      if (row[known.length] < best) { closest = known; best = row[known.length]; }
    }
    fail(`变量 ${name} 还没有声明。`, closest ? `前面已经声明的是 ${closest}，这一行写成了 ${name}。如果要读取前面的变量，把这里改成 ${closest}，注意拼写和大小写。` : `先用 int 或 String 声明 ${name} 再读取；也可以检查变量名是否写错。`, 'name', offset);
  }
  function intValue(value) { return { type: 'int', value: BigInt.asIntN(32, value) }; }
  const updateOp = () => code.startsWith('++', i) || code.startsWith('--', i);
  // Carry the writes that reached each printed value through local copies
  // and expressions. An unused calculation is not evidence of printing it.
  function derived(result, ...values) {
    const sources = new Set();
    for (const value of values) for (const source of value.sources || []) sources.add(source);
    return {...result, sources};
  }
  function readVariable(name, at) {
    const variable = variables.get(name);
    if (!variable) unknownName(name, at);
    if (!variable.initialized) fail(`变量 ${name} 还没有保存任何值。`, `先用 ${name} = ...; 给它赋值，再读取。`, 'name', at);
    reads.add(name);
    // Preserve the operand before any later expression updates the same variable.
    return { type: variable.type, value: variable.value, sources: variable.sources };
  }
  function updateInt(name, at, op, prefix) {
    const old = readVariable(name, at);
    if (old.type !== 'int') fail('这里的自增、自减需要整数变量。', '不能把 ++ 或 -- 直接用于文字。', 'type', at);
    const next = assign(name, 'int', derived(intValue(old.value + (op === '++' ? 1n : -1n)), old), at);
    return prefix ? next : old;
  }
  // An octal/hex/binary literal names a 32-bit pattern. Decimal 2147483648
  // is allowed only as the direct operand of unary minus (JLS 3.10.1).
  function integerLiteral(negated = false) {
    const start = i;
    const raw = code.slice(i).match(/^[\w]+/)[0];
    if (code[i + raw.length] === '.' || /[lL]$/.test(raw) || (!/^0[xX]/.test(raw) && /[eEfFdD]/.test(raw))) {
      fail('本版练习器的数字只支持 int。', '小数和 long 请在后续完整 Java 环境中运行。', 'unsupported', start);
    }
    const hex = /^0[xX]/.test(raw), binary = /^0[bB]/.test(raw), octal = !hex && !binary && /^0[\d_]/.test(raw);
    const digits = raw.replaceAll('_', '');
    if (raw.endsWith('_') || /^0[bBxX]_/.test(raw)) fail('下划线只能放在数字之间。', '检查数字的开头、结尾和进制前缀。', 'syntax', start);
    if (octal && !/^[0-7]+$/.test(digits)) fail('以 0 开头的多位整数按八进制解释，不能出现 8 或 9。', '表示十进制数量时去掉前导 0；要保留编号时用双引号。', 'syntax', start);
    if (!(hex ? /^0[xX][\da-fA-F]+$/ : binary ? /^0[bB][01]+$/ : /^\d+$/).test(digits)) {
      fail('这个整数字面量的写法不正确。', '检查所用进制的数字范围；数字与变量之间要写运算符。', 'syntax', start);
    }
    i += raw.length;
    const value = BigInt(octal ? '0o' + digits : digits);
    if (hex || octal || binary) {
      if (value > 0xffffffffn) fail('这个整数超出了 32 位。', 'int 的二进制表示最多能占 32 位。', 'type', start);
    } else if (value > (negated ? 2147483648n : 2147483647n)) {
      fail('这个十进制数超出了 int 的范围。', 'int 范围是 -2147483648 到 2147483647。', 'type', start);
    }
    return intValue(negated ? -value : value);
  }
  function primary() {
    space();
    if (++depth > 64) fail('表达式嵌套太深。', '本课先把计算拆成几条简单语句。', 'limit');
    try {
      const start = i;
      if (code[i] === '"') return string();
      if (/[“”‘’]/.test(code[i] || '')) fail('这里用了中文或弯引号。', '包住文字的符号要改成英文双引号 "。');
      if (updateOp()) {
        const op = code.slice(i, i + 2); i += 2;
        return updateInt(identifier(), start, op, true);
      }
      if (code[i] === '+' || code[i] === '-') {
        const op = code[i++]; space();
        if (op === '-' && /\d/.test(code[i])) return integerLiteral(true);
        const operand = primary();
        if (operand.type !== 'int') fail('正负号需要放在整数前面。', '文字不参与这种数值运算。', 'type', start);
        return derived(intValue(op === '-' ? -operand.value : operand.value), operand);
      }
      if (code[i] === '(') {
        i++; const value = expression();
        token(')', '计算表达式还缺少右括号。', '检查成对的英文括号。');
        return value;
      }
      if (/\d/.test(code[i])) return integerLiteral();
      if (identifierPattern.test(code.slice(i))) {
        const name = identifier(), end = i;
        if (name === 'true' || name === 'false') return {type:'boolean', value:name === 'true'};
        space();
        if (updateOp()) {
          const op = code.slice(i, i + 2); i += 2;
          return updateInt(name, start, op, false);
        }
        i = end;
        return readVariable(name, start);
      }
      fail('这里缺少文字、整数或已经声明的变量。', '检查 =、运算符或左括号后面是否还没有填写内容。');
    } finally { depth--; }
  }
  function combine(left, op, right, at) {
    return derived(calculate(left, op, right, at), left, right);
  }
  function calculate(left, op, right, at) {
    if (op === '+' && (left.type === 'String' || right.type === 'String')) {
      const value = String(left.value) + String(right.value);
      if (value.length > 16000) fail('拼接的文字过长。', '先使用短一些的文字。', 'limit', at);
      return { type: 'String', value };
    }
    if (left.type !== 'int' || right.type !== 'int') fail('这种计算需要两边都是整数。', '检查是否把数字放进了双引号。', 'type', at);
    if ((op === '/' || op === '%') && right.value === 0n) fail('整数不能除以 0，也不能对 0 取余。', '把除数或取余数改成非零整数。', 'runtime', at);
    switch (op) {
      case '+': return intValue(left.value + right.value);
      case '-': return intValue(left.value - right.value);
      case '*': return intValue(left.value * right.value);
      case '/': return intValue(left.value / right.value);
      case '%': return intValue(left.value % right.value);
    }
  }
  function binary(operand, ops) {
    let left = operand();
    for (;;) {
      const end = i; space();
      const op = code[i];
      if (!ops.includes(op) || updateOp() || code[i + 1] === '=') { i = end; return left; }
      const at = i++;
      left = combine(left, op, operand(), at);
    }
  }
  function multiply() { return binary(primary, ['*', '/', '%']); }
  function addition() { return binary(multiply, ['+', '-']); }
  function equality() {
    let value = addition();
    for (;;) {
      const end = i; space();
      const op = code.slice(i, i + 2);
      if (op !== '==' && op !== '!=') { i = end; return value; }
      const at = i; i += 2;
      const right = addition();
      if (value.type !== right.type) fail('这里比较的两边不是同一类值。', '本课先比较两个 int 值。', 'type', at);
      if (value.type === 'String') fail('练习器不模拟字符串的引用比较。', '比较文字内容请在完整 Java 环境尝试 equals。', 'unsupported', at);
      value = derived({type:'boolean', value:(value.value === right.value) === (op === '==')}, value, right);
    }
  }
  function assignmentOp() { return code.slice(i).match(/^(?:=(?!=)|[+*/%\-]=)/)?.[0]; }
  function assignment(name, at, op) {
    if (++depth > 64) fail('赋值嵌套太深。', '本课先把赋值拆成几条简单语句。', 'limit');
    try {
      const variable = variables.get(name);
      if (!variable) unknownName(name, at);
      const pos = i; i += op.length;
      // Compound assignment saves the left value before evaluating the RHS.
      const value = op === '=' ? expression() : combine(readVariable(name, at), op[0], expression(), pos);
      return assign(name, variable.type, value, at);
    } finally { depth--; }
  }
  function expression() {
    space();
    const start = i, name = code.slice(i).match(identifierPattern)?.[0];
    if (name) {
      i += name.length; space();
      const op = assignmentOp();
      if (op) return assignment(name, start, op);
      i = start;
    }
    return equality();
  }
  function assign(name, type, value, start) {
    if (value && value.type !== type) fail(`${name} 声明为 ${type}，右边却是 ${value.type}。`, type === 'int' ? '整数不要加双引号，例如 int pages = 12;。' : '文字要加双引号，例如 String name = "小禾";。', 'type', start);
    if (value && !variables.get(name)?.initialized && Object.hasOwn(overrides, name)) {
      const replacement = overrides[name];
      if ((type === 'int' && Number.isInteger(replacement) && replacement >= -2147483648 && replacement <= 2147483647) || (type === 'String' && typeof replacement === 'string')) value = { type, value: type === 'int' ? BigInt(replacement) : replacement };
    }
    const previous = variables.get(name);
    if (value) {
      const slot = previous?.slot ?? start;
      const revision = (previous?.revision ?? 0) + 1;
      // Replacing the same variable supersedes its previous revision.
      const sources = new Set([...value.sources || []].filter(source => source.slot !== slot));
      sources.add({name, slot, revision});
      value = {...value, slot, revision, sources};
    }
    variables.set(name, value ? {...value, initialized:true} : {type, slot:start, initialized:false});
    return value;
  }
  try {
    if (typeof code !== 'string' || code.length > 16000) return { ok: false, output: '', trace, error: { type: 'limit', line: 1, column: 1, offset: 0, message: '每次最多支持 16000 个代码字符。', hint: '先保留与当前任务有关的语句。' } };
    space();
    const blocks = [];
    while (i < code.length) {
      const start = i;
      if (code[i] === '{') { blocks.push({ at:i++, names:[] }); space(); continue; }
      if (code[i] === '}') {
        const block = blocks.pop();
        if (!block) fail('多了一个右大括号。', '只需补全自己在编辑区创建的代码块。');
        for (const local of block.names) variables.delete(local);
        i++; space(); continue;
      }
      if (trace.length >= 200) fail('语句数量超过练习器限制。', '本课只需要几条简短语句。', 'limit');
      if (code[i] === ';') { i++; space(); continue; }
      const word = code.slice(i).match(identifierPattern)?.[0];
      if (['public', 'class', 'import'].includes(word)) fail('这里已经准备好程序框架。', '请只填写 main 中间的语句，不要重复粘贴 class 和 main。', 'unsupported');
      let type, name, value, kind;
      if (word === 'System' || (word === 'system' && !variables.has(word))) {
        token('System', '输出命令的第一个字母需要大写。', '把 system 改成 System。');
        token('.', 'System 后缺少英文句点。', '完整命令是 System.out.println。');
        token('out', '这里应当是小写 out。', '检查 System.out.println 的拼写。');
        token('.', 'out 后缺少英文句点。', '完整命令是 System.out.println。');
        const method = identifier();
        if (method !== 'println' && method !== 'print') fail('请检查输出方法的拼写和大小写。', 'print 不换行，println 在内容后换行。', 'syntax', start);
        token('(', method + ' 后缺少英文左括号。', '把输出内容放进括号中。');
        space();
        if (method === 'print' && code[i] === ')') fail('print 需要一个要输出的值。', '如果只想换行，用 System.out.println();。');
        value = code[i] === ')' ? { type: 'String', value: '' } : expression();
        token(')', '输出内容后缺少英文右括号，或使用了尚未支持的表达式。', '检查 println(...) 的右括号。');
        semicolon();
        kind = 'print';
        const outputStart = output.length;
        output += String(value.value) + (method === 'println' ? '\n' : '');
        if (output.length > 16000) fail('输出超过练习器限制。', '本课只需要几行简短输出。', 'limit');
        trace.push({ kind, ...position(start), end: i, source: code.slice(start, i), value: String(value.value), outputStart, outputEnd: output.length, sources:[...value.sources || []] });
      } else {
        const declaration = ['int', 'String'].includes(word) ? word : null;
        if (!declaration && (reservedNames.has(word) || (word === 'var' && !variables.has(word)))) fail('这条语句尚未在当前练习器开放。', '当前支持 int、String、赋值、整数运算和 print、println。', 'unsupported');
        if (!declaration && !word && !updateOp()) fail('这里的语句还不能识别。', '当前支持输出语句，或 int / String 变量声明和赋值。', 'unsupported');
        if (declaration) {
          // Declarators in one statement take effect from left to right.
          type = declaration; i += type.length;
          let more, at = start;
          do {
            space(); const nameStart = i;
            name = identifier();
            if (reservedNames.has(name)) fail(`${name} 不能用作变量名。`, '不要使用关键字、单独的下划线或 true、false、null；例如可以用 pages。', 'name', nameStart);
            if (name === 'args') fail('入口参数 args 已经占用了这个名字。', '灰色框架里的 main 声明了 args；请给局部变量换个名字。', 'name', nameStart);
            if (name === 'String' || name === 'System') fail('本版练习器保留了 String 和 System 作为类名。', '这不是关键字限制。请换个变量名，避免和示例中的类重名。', 'unsupported', nameStart);
            if (variables.has(name)) fail(`变量 ${name} 已经声明过了。`, `修改它的值时直接写 ${name} = ...;，不要再次写类型。`, 'name', nameStart);
            blocks.at(-1)?.names.push(name);
            declarations.set(name, type);
            // In its own initializer, the name is in scope but not yet assigned.
            assign(name, type, null, nameStart);
            space(); value = null;
            if (code[i] === '=') { i++; value = expression(); }
            const end = i; space(); more = code[i] === ',';
            if (more) i++;
            else { i = end; semicolon(); }
            const saved = assign(name, type, value, nameStart);
            trace.push({ kind:'declare', name, type, ...position(at), end:i, source:code.slice(at,i), value:saved ? String(saved.value) : '尚未赋值' });
            if (more) {
              if (trace.length >= 200) fail('声明的变量过多。', '先保留本题需要的变量。', 'limit');
              space(); at = i;
            }
          } while (more);
        } else {
          const prefix = updateOp() ? code.slice(i, i + 2) : '';
          if (prefix) i += 2;
          name = identifier(); space();
          const operator = assignmentOp();
          if (!prefix && !updateOp() && !operator) fail('这里的语句还不能识别。', '请使用赋值或输出语句。', 'unsupported', start);
          const variable = variables.get(name);
          if (!variable) unknownName(name, start);
          type = variable.type; kind = 'assign';
          if (prefix || updateOp()) {
            const op = prefix || code.slice(i, i + 2);
            if (!prefix) i += 2;
            updateInt(name, start, op, true);
          } else assignment(name, start, operator);
          semicolon();
          const saved = variables.get(name);
          trace.push({ kind, name, type, ...position(start), end:i, source:code.slice(start,i), value:String(saved.value) });
        }
      }
      space();
    }
    if (blocks.length) fail('代码块缺少右大括号。', '检查这对大括号。', 'syntax', blocks.at(-1).at);
    return { ok: true, output, count: trace.filter(t => t.kind === 'print').length, trace, reads: [...reads], declarations: Object.fromEntries(declarations) };
  } catch (error) {
    if (!error?.type) return { ok: false, output: '', trace, error: { type: 'internal', line: 1, column: 1, offset: 0, message: '练习器暂时没有完成这次检查。', hint: '请重试；这次不会记为答错。' } };
    return { ok: false, output: error.type === 'runtime' ? output : '', trace, error };
  }
}

export function sameOutput(actual, expected) {
  const normalize = text => text.replace(/\r\n?/g, '\n').replace(/\n$/, '');
  return normalize(actual) === normalize(expected);
}

export function grade(result, expected, assisted) {
  if (!result.ok) return { passed: false, status: 'error' };
  if (!sameOutput(result.output, expected)) return { passed: false, status: 'different' };
  return { passed: true, status: assisted ? 'with-help' : 'independent' };
}

export function assessTask(code, task, assisted = false) {
  const result = runStatements(code), verdict = grade(result, task.target, assisted);
  if (!verdict.passed) return { result, verdict };
  const prints = result.trace.filter(t => t.kind === 'print');
  if (task.printCount && prints.length !== task.printCount) return {result, verdict:{passed:false, status:'requirement', message:`结果正确，但这道题要练习写 ${task.printCount} 条输出语句。`, hint:'把每行放进各自的输出语句；字符串里的换行不会另算一条语句。'}};
  for (const [name, type] of Object.entries(task.requires || {})) {
    if (result.declarations[name] !== type || !prints.some(t => t.sources.some(source => source.name === name))) return { result, verdict: { passed: false, status: 'requirement', message: `结果正确，但本题要声明 ${type} 变量 ${name} 并让它的值参与输出。`, hint: `把值保存到 ${name}，输出时使用变量名，不要只输出固定答案。` } };
  }
  for (const name of task.updates || []) {
    const usedTwice = prints.some((first, index) => first.sources.some(before => before.name === name &&
      prints.slice(index + 1).some(next => next.sources.some(after => after.slot === before.slot && after.revision > before.revision))));
    if (!usedTwice) return { result, verdict: { passed: false, status: 'requirement', message: `本题要输出同一个 ${name} 更新前和更新后的值。`, hint: `在两次输出之间，用 ${name} = 新的值; 更新变量。第二次输出也要读取这个变量，不要直接写数字。` } };
  }
  for (const scenario of task.cases || []) {
    const alternative = runStatements(code, scenario.values);
    if (!alternative.ok || !sameOutput(alternative.output, scenario.output)) return { result, verdict: { passed: false, status: 'requirement', message: '当前数值的结果正确，但换一组数值后结果不符合要求。', hint: '检查输出和计算是否真正使用了题目要求的变量，而不是写死结果。' } };
  }
  return { result, verdict };
}

export function recordAttempt(phase, code, passed) {
  if (passed) { phase.failedEdits = 0; phase.lastFailedCode = null; return false; }
  if (phase.lastFailedCode !== code) phase.failedEdits = (phase.failedEdits || 0) + 1;
  phase.lastFailedCode = code;
  return phase.failedEdits >= 2;
}

export function diagnose(code, result, expected = '', verdict = {}) {
  let line = 1, column = 1, message, suggestion;
  if (!result.ok) {
    ({ line, column, message } = result.error);
    suggestion = result.error.hint;
  } else if (verdict.passed) {
    line = result.trace[0]?.line || 1;
    message = '这些语句目前可以执行，下面按代码顺序解释每一步。';
    suggestion = '留意变量保存的值和每条输出的内容，再与本节目标对照。';
  } else if (verdict.status === 'requirement') {
    line = result.trace.find(t => t.kind === 'print')?.line || 1;
    message = verdict.message; suggestion = verdict.hint;
  } else {
    const actual = result.output.replace(/\r\n?/g, '\n'), target = expected.replace(/\r\n?/g, '\n');
    let offset = 0;
    while (offset < actual.length && offset < target.length && actual[offset] === target[offset]) offset++;
    const statement = result.trace.find(t => t.kind === 'print' && t.outputStart <= offset && t.outputEnd > offset) || result.trace.filter(t => t.kind === 'print').at(-1);
    line = statement?.line || 1;
    const outputLine = actual.slice(0, offset).split('\n').length;
    const describe = char => char === undefined ? '没有字符' : char === '\n' ? '换行' : char === ' ' ? '空格' : `“${char}”`;
    message = `输出第 ${outputLine} 行最先不同的位置：实际是${describe(actual[offset])}，目标是${describe(target[offset])}。`;
    suggestion = statement ? `检查编辑器第 ${line + 2} 行。这条语句实际输出 ${JSON.stringify(statement.value)}；对照目标修改文字，或检查表达式与变量的值。` : '当前没有输出语句。先用 System.out.println(...) 显示题目要求的内容。';
  }
  return { line, column, displayLine: line + 2, source: code.split('\n')[line - 1] || '', message, suggestion, trace: (result.trace || []).slice(-12) };
}
