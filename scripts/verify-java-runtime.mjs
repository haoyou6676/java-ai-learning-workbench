// No remote requests or student data. Exercise the two accepted launchers,
// the browser grader and the worker relay using only the course fixtures.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join,resolve} from 'node:path';
import {lessons} from '../dist/curriculum.js';
import {javaRequest,runJava,runJavaCases,gradeJava,javaReport} from '../dist/java-runner.js';
import {streamCode} from '../worker/code-runner.mjs';

const [, , bin, reportPath] = process.argv;
assert.ok(bin,'Pass the bin directory of an installed JDK supporting releases 17 and 21.');
const root=mkdtempSync(join(tmpdir(),'xingkong-java-runtime-'));
const rows=[], errors=[];
const originalFetch=globalThis.fetch;
const lesson=id=>lessons.find(row=>row.id===id);
const version=id=>lesson(id).javaVersion || 17;
function start(dir,program,args,input='') {
  const exec=join(resolve(bin),program+(process.platform==='win32'?'.exe':''));
  const result=spawnSync(exec,args,{cwd:dir,encoding:'utf8',input,windowsHide:true,timeout:25000});
  if(result.error) throw result.error;
  assert.ok([0,1].includes(result.status),program+': '+result.stderr);
  return result;
}
function execute(payload,level,route){
  const cwd=join(root,'run '+rows.length);
  mkdirSync(cwd);
  const code=payload.codes[0].code;
  writeFileSync(join(cwd,'WeiguangRunner.java'),payload.code,'utf8');
  writeFileSync(join(cwd,'Main.java'),code,'utf8');
  const compiled=start(cwd,'javac',['--release','21','-encoding','UTF-8','WeiguangRunner.java']);
  assert.equal(compiled.status,0,compiled.stderr);
  const result=start(cwd,'java',['-Duser.language=en','-Dfile.encoding=UTF-8','-Dstderr.encoding=UTF-8','WeiguangRunner'],payload.stdin);
  const row={route,level,input:payload.stdin,output:result.stdout.replaceAll('\r\n','\n'),status:result.status};
  if(result.stderr.includes('__WEIGUANG_COMPILE_ERROR__')) {
    row.diagnostic=result.stderr.trim().split(/\r?\n/)[0];
  } else {
    row.major=readFileSync(join(cwd,'Main.class')).readUInt16BE(6);
    assert.equal(row.major,44+level,'compiled class file must use requested version');
  }
  rows.push(row);
  return new Response([['Control','Start'],['StdOut',result.stdout],['StdErr',result.stderr],
    ['ExitCode',String(result.status)],['Control','Finish']].map(([type,data])=>JSON.stringify({type,data})+'\n').join(''));
}
try {
  globalThis.fetch=async (_url,options)=>{
    try {
      const body=JSON.parse(options.body);
      if(body.code.includes('ToolProvider.getSystemJavaCompiler')) {
        assert.equal(body.save,false);
        const level=Number(body.code.match(/"--release", "(17|21)"/)?.[1]);
        assert.ok(level,'Fixed server release required');
        return execute(body,level,'worker');
      }
      return await streamCode(body,options.signal);
    }catch(error){errors.push(error);throw error;}
  };
  const expect=(value,why)=>assert.ok(value,errors[0]?.stack || why);
  const sample=lesson('J12-2').guidedSource;
  const bus=sample.replace('Vehicle vehicle =','Bus vehicle =');
  assert.notEqual(bus,sample);
  const fail=await runJava(bus,'',undefined,undefined,version('J12-2'));
  expect(fail.error?.type==='syntax',JSON.stringify(fail));
  expect(fail.error.line===bus.split('\n').findIndex(s=>s.includes('instanceof Bus bus'))+1,fail.error.raw);
  assert.match(fail.error.message,/Java 17/,fail.error.raw);
  const pass=await runJava(bus,'',undefined,undefined,21);
  expect(pass.ok && /座位：30/.test(pass.output),JSON.stringify(pass));
  const advanced=lesson('J27-1').writing;
  const switched=await runJava(advanced.answer,'',undefined,undefined,version('J27-1'));
  expect(gradeJava(advanced.answer,switched,advanced).passed,JSON.stringify(switched));
  const intro=lesson('J04-1').checks[0];
  const constant=intro.answer.replace('println(keyboard.nextInt())','println(keyboard.nextInt() * 0 + 8)');
  assert.notEqual(constant,intro.answer);
  const wrong=await runJavaCases(constant,intro,undefined,undefined,version('J04-1'));
  expect(wrong.input==='0042\n' && wrong.target.target==='42\n',JSON.stringify(wrong));
  const verdict=gradeJava(constant,wrong.result,wrong.target);
  assert.equal(verdict.status,'different');
  const hint=javaReport(constant,wrong.result,wrong.target,verdict);
  assert.ok(!hint.suggestion.includes(intro.explanation));
  for(const [id,task] of [['J04-1',intro],['J04-3',lesson('J04-3').writing],['J25-8',lesson('J25-8').writing]]){
    assert.ok(task.verificationCases?.length,id);
    const record=await runJavaCases(task.answer,task,undefined,undefined,version(id));
    expect(record.target===task && gradeJava(task.answer,record.result,record.target).passed,id+': '+JSON.stringify(record.result));
  }
  const duplicate=await runJava('public class Main { public static void main(String[] args){int n = 1;int n = 2;} }','',undefined,undefined,17);
  assert.match(duplicate.error.message,/变量名用重/);
  const runtime=await runJava('public class Main { public static void main(String[] args){System.out.println("小禾".substring(0,4));} }','',undefined,undefined,17);
  assert.equal(runtime.error.type,'runtime');
  assert.match(runtime.error.hint,/substring/);
  assert.equal(runtime.error.line,1);
  // file:// previews send this fixed client launcher directly to JDK 21.
  const client=execute(javaRequest(intro.answer,'0019\n',17),17,'direct');
  assert.match(await client.text(),/19/);
  assert.equal(rows.at(-1).output,'19\n');
  assert.deepEqual(errors,[]);
  if(reportPath)writeFileSync(reportPath,JSON.stringify(rows,null,2));
  console.log(`本地执行启动器 ${rows.length} 次：两个编译级别、实际 class 版本、同源跨版本诊断、两组输入与首错、中文控制台、运行异常通过。未访问线上服务。`);
} finally {
  globalThis.fetch=originalFetch;
  assert.equal(dirname(realpathSync(root)),realpathSync(tmpdir()));
  rmSync(root,{recursive:true,force:true});
}
