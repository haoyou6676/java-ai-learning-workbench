import { runCases, runRemoteProgram, parseJavaResult, gradeJava } from './java-runner.js?v=cases2';
import { sqlSeed } from './programming-courses.js';
import {snippetTokens} from './blank-check.js';

export function sqlProgram(code, options = {}) {
  // SQLite runs in the same remote sandbox as Python. Each run creates a fresh fictional database.
  return `import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript(${JSON.stringify(sqlSeed)})
db.set_progress_handler(lambda: 1, 100000)
source = ${JSON.stringify(code)}
active = source.rfind("-- 当前结果") if ${options.project ? "True" : "False"} else -1
prefix = "" if active < 0 else source[:active]
suffix = source if active < 0 else source[active:]
if prefix.strip():
    db.executescript(prefix)
buffer = ""
for ch in suffix:
    buffer += ch
    if ch == ";" and sqlite3.complete_statement(buffer):
        cursor = db.execute(buffer)
        if cursor.description:
            for row in cursor:
                print("\t".join("NULL" if value is None else str(value) for value in row))
        buffer = ""
if buffer.strip():
    raise ValueError("SQL 语句末尾需要英文分号 ;")
db.close()
`;
}

export const programmingCompilers = { python: 'cpython-3.12.16', c: 'gcc-13.2.0-c', javascript: 'nodejs-20.17.0', nodejs: 'nodejs-20.17.0', sql: 'cpython-3.12.16', typescript: 'typescript-5.6.2', go: 'go-1.23.2', cpp: 'gcc-13.2.0', csharp: 'mono-6.12.0.199', rust: 'rust-1.82.0' };
export function programmingRequest(language, code, stdin = '', options = {}) {
  if (!Object.hasOwn(programmingCompilers, language)) throw new Error('Unsupported programming course');
  return { compiler: programmingCompilers[language], code: language === 'sql' ? sqlProgram(code, options) : code, stdin, save: false,
    ...(language === 'typescript' ? { 'compiler-option-raw': '--strict\n--target\nES2020\n--module\ncommonjs\n--skipLibCheck' } : language === 'cpp' ? { 'compiler-option-raw': '-std=c++17' } : language === 'rust' ? { 'compiler-option-raw': '--edition=2021' } : {}) };
}
export function parseProgrammingResult(language, data, code) {
  const result = parseJavaResult(data?.compiler_output&&!data.compiler_error?{...data,compiler_error:data.compiler_output}:data, code);
  if (result.ok || result.error.type === 'service') return result;
  const error = result.error, raw = String(error.raw || '');
  if(language==='typescript'&&/error TS\d+/.test(raw)||language==='go'&&data?.compiler_error)error.type='syntax';
  if(language==='csharp'&&/error CS\d+/.test(raw)||language==='rust'&&/\berror(?:\[E\d+\])?:/.test(raw))error.type='syntax';
  const match = raw.match(/(?:prog|main|example)\.(?:py|c|cc|cpp|cs|js|ts|go|rs):(?:\()?(\d+)/i) || raw.match(/(?:prog|main)\.(?:ts|cs)\((\d+),/i) || raw.match(/File "[^"]+\.py", line (\d+)/);
  const line = match ? Number(match[1]) : null;
  error.line = language !== 'sql' && line > 0 && line <= code.split('\n').length ? line : null;
  error.column = 1;
  error.message = language === 'sql' ? 'SQL 没有执行完成，请检查语句、字段与约束。' : '程序没有运行完成，请先检查提示位置。';
  error.hint = language === 'python' ? '检查英文冒号、缩进、变量名与数据类型；原始错误可以展开查看。' : language === 'c' ? '检查分号、类型、数组边界与输入格式；原始错误可以展开查看。' : language === 'sql' ? '核对练习数据的表名、字段名、约束，以及语句末尾的分号。每次运行的数据都会重置。' : '检查变量名、括号、属性与函数调用；原始错误可以展开查看。';
  if(language==='typescript')error.hint='检查类型标签、对象属性与可能缺失的值；先处理类型错误，再运行。';
  if(language==='go')error.hint='检查变量是否已使用、字段大小写、花括号与导入；声明新变量用 :=，修改已有变量用 =。';
  if(language==='cpp')error.hint='检查类型、分号、头文件与引用的有效期；本课使用 C++17，先修复第一处编译错误。';
  if(language==='csharp')error.hint='检查类型、分号、方法签名与缺失值；网页使用 Mono，最新 .NET 或 Unity 的专用接口需在对应环境运行。';
  if(language==='rust')error.hint='检查 mut、所有权移动与借用冲突，再看 match 和返回类型；网页按 Rust 2021 版语法编译。';
  return result;
}
export async function runProgramming(language, code, stdin = '', signal, onProgress, options = {}) {
  if (typeof code !== 'string' || code.length > 16000 || typeof stdin !== 'string' || stdin.length > 2000) return { ok: false, output: '', trace: [], error: { type: 'service', message: '代码最多 16000 字，输入最多 2000 字。', hint: '精简后重试。' } };
  if (!code.trim()) return { ok: false, output: '', trace: [], error: { type: 'syntax', message: '先按本课目标写下代码，再运行。', hint: '需要时可以逐级查看本课提示。', line: null, column: 1 } };
  return runRemoteProgram(programmingRequest(language, code, stdin, options), code, signal, (data, source) => parseProgrammingResult(language, data, source), onProgress);
}
export function gradeProgramming(language, code, result, task, assisted = false) {
  const verdict=language==='sql'?gradeJava(code.toUpperCase(),result,{...task,requirements:task.requirements.map(group=>({...group,any:group.any.map(word=>word.toUpperCase())}))},assisted):gradeJava(code,result,{...task,requirements:[]},assisted);
  if(!verdict.passed)return verdict;
  // ponytail: reject untouched starters; task-specific checks still determine correctness, not a cross-language tokenizer.
  if(task.starter?.trim()&&code===task.starter)return {passed:false,status:'requirement',message:'输出正确，请先按题目要求修改起始代码。',hint:task.description||task.explanation};
  if(language==='sql')return verdict;
  // The shared Java tokenizer treats // as a comment. In Python it is floor
  // division; only a # outside a string starts a line comment.
  const tokensFor = text => language !== 'python' ? snippetTokens(text) : snippetTokens(
    text.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\/\//g, part =>
      part.startsWith('#') ? '' : part === '//' ? ' / / ' : part));
  const tokens=tokensFor(code).filter(token=>!/^['"]/.test(token.text)).map(token=>token.text);
  for(const group of task.requirements||[]){
    if(!group.any.some(word=>{const pattern=tokensFor(word).map(token=>token.text);return pattern.length&&tokens.some((_,index)=>pattern.every((token,offset)=>tokens[index+offset]===token));}))return {passed:false,status:'requirement',message:group.message,hint:task.explanation};
  }
  return verdict;
}

export function runProgrammingCases(language, code, assessment, signal, onProgress) {
  return runCases(assessment,signal,onProgress,
    (stdin,runSignal,progress)=>runProgramming(language,code,stdin,runSignal,progress),
    (result,test)=>gradeProgramming(language,code,result,test).passed);
}


