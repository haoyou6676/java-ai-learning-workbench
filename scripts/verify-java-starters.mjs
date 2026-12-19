// Run the supplied (intentionally faulty) starters, not student submissions.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join,resolve} from 'node:path';
import {lessons} from '../dist/curriculum.js';
import {sameOutput,assessTask} from '../dist/engine.js';
import {gradeJava} from '../dist/java-runner.js';

const [, , bin, reportPath, ...ids]=process.argv;
assert.ok(bin,'Pass the bin directory of an installed JDK supporting releases 17 and 21.');
const root=mkdtempSync(join(tmpdir(),'xingkong-java-starters-'));
const rows=[];
function execute(program,args,cwd,input='') {
  const result=spawnSync(join(resolve(bin),program+(process.platform==='win32'?'.exe':'')),args,{cwd,encoding:'utf8',input,timeout:20000});
  if(result.error)throw result.error;
  assert.ok([0,1].includes(result.status),program+' '+result.stderr);
  return result;
}
try {
  assert.ok(ids.every(id=>lessons.some(l=>l.id===id)),'Unknown lesson.');
  for(const lesson of lessons.filter(l=>!ids.length||ids.includes(l.id))) {
    const {id,workshop}=lesson;
    for(const [index,t] of lesson.checks.entries()) {
      const cwd=join(root,`${id}-${index}`);
      mkdirSync(cwd);
      const source=workshop?t.starter:`public class Main { public static void main(String[] args) {\n${t.starter}\n} }`;
      writeFileSync(join(cwd,'Main.java'),source,'utf8');
      const compile=execute('javac',['-XDrawDiagnostics','-encoding','UTF-8','--release',String(lesson.javaVersion||17),'Main.java'],cwd);
      const row={id,index,title:t.title,target:t.target};
      const local=!workshop&&assessTask(t.starter,t);
      if(compile.status) {
        row.reason='compile';row.diagnostic=compile.stderr.match(/compiler\.err\.[\w.\-]+/)?.[0];
        assert.ok(row.diagnostic,id+' java compiler did not produce a diagnostic: '+compile.stderr);
        if(local)assert.equal(local.result.ok,false,id+' simulator missed an error');
      }else{
        const result=execute('java',['-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-Dstderr.encoding=UTF-8','Main'],cwd,t.stdin);
        row.output=result.stdout.replaceAll('\r\n','\n');
        if(result.status) {
          row.reason='runtime';row.diagnostic=result.stderr.match(/\b[\w.$]+(?:Exception|Error)\b/)?.[0];
          assert.ok(row.diagnostic,id+' unexpected runtime failure: '+result.stderr);
          if(local)assert.equal(local.result.ok,false);
        }else{
          if(local)assert.ok(local.result.ok&&sameOutput(local.result.output,result.stdout),id+' simulator vs JDK');
          const verdict=workshop?gradeJava(t.starter,{ok:true,output:result.stdout},t):local.verdict;
          row.reason=verdict.passed?'passed':verdict.status;
          if(verdict.message)row.message=verdict.message;
        }
      }
      rows.push(row);
    }
  }
  if(reportPath)writeFileSync(resolve(reportPath),JSON.stringify(rows,null,2)+'\n','utf8');
  console.log('Starter results:',rows.length,Object.entries(Object.groupBy(rows,r=>r.reason)).map(([k,v])=>`${k}: ${v.length}`).join(', '));
  assert.deepEqual(rows.filter(row=>row.reason==='passed'),[],'A repair exercise already passed without fixing anything.');
}finally{
  assert.equal(dirname(realpathSync(root)),realpathSync(tmpdir()));
  rmSync(root,{recursive:true});
}
