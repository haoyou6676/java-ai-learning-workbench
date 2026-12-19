// Differential check for the small, local statement runner in chapters 1–2.
// Only curriculum fixtures and the fixed, human-reviewed probes below are run.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join,resolve} from 'node:path';
import {lessons} from '../dist/curriculum.js';
import {runStatements,assessTask} from '../dist/engine.js';
const [, , bin, reportPath] = process.argv;
assert.ok(bin,'Pass a JDK bin directory supporting --release 17.');
const cases=[];
for(const lesson of lessons.filter(l=>!l.workshop)) {
  const id=lesson.id;
  cases.push({id,code:lesson.example});
  for(const task of [...lesson.checks,lesson.writing]) {
    assert.ok(assessTask(task.answer,task).verdict.passed,id+task.title);
    cases.push({id,code:task.answer});
  }
}
for(const body of [
  'System.out.print("你好"); System.out.print("，Java"); System.out.println(); System.out.println("");',
  'System.out.print("//不是注释"); /* 一段 */ System /* . */ . out . println ( "/*中文*/" );',
  String.raw`System.out.print("\1013\477\s\t\b\f\n\"\\");`,
  'int 页数=5, $总=7, _数量=1; System.out.print(页数+$总+_数量);',
  'int record=1, yield=2, system=3;system++;System.out.println(record + yield + system);',
  'int a=12,b,c=a; b=c++; System.out.println(a+":"+b+":"+c);',
  'int a; { a=5; int b=a; a*=b; } { int b=7; System.out.println(a+b); }',
  'int a=4,b=5,copy=a; a=b; b=copy; System.out.println(a+":"+b);',
  'int i=2; System.out.println(i++ + ++i * i-- + --i); System.out.print(i);',
  'int i=7; int j=i++ + i; i=i++; System.out.println(i+":"+j);',
  'int i=7; ++i; --i; i++; i--; System.out.println(i);',
  'int i=2; i+=i++; i*=++i; i/=3; i%=5; i-=2; System.out.print(i);',
  'int a,b; a=b=5; System.out.println(a==b); System.out.println(a=b+1); System.out.println(a!=b);',
  'int a=1; a+=(a=3); System.out.println(a); System.out.println(a==4==true);',
  'int n=3; System.out.println(n+(n+=n)); System.out.println(n);',
  'int a=0___7,b=0x7fFF_FFFF,c=0B1_010; System.out.println(a+b-c);',
  'int a=037777777777,b=0x80000000,c=0xffffffff; System.out.println(a+":"+b+":"+c);',
  'System.out.println(0017); System.out.println("0017");',
  'int a=-2147483648;System.out.println(a / -1); System.out.println(a % -1);System.out.println(-a);',
  'int a=2_147_483_647; System.out.println(++a); System.out.println(--a); System.out.println(50000*50000);',
  'System.out.println(-7/3+":"+-7%3+":"+7/-3+":"+7%-3);',
  'String a="目标：",b=a+2+3; a+=2+3;System.out.print(a+"/"+b);',
  'System.out.println(8-2*3+5%2); System.out.println(24/4*2); System.out.println(5- -3);',
  'int n=3; System.out.print("比较："+(n==1)); System.out.println(n);',
  'int n=2;System.out.print(n+++n); System.out.println(n);',
  'int first=1; String second="甲"; {String text=second+first;System.out.print(text);} ;',
])cases.push({id:'boundary',code:body});
for(const code of ['System.out.print(5); System.out.println(4/0);','int n=2; n%=0;','System.out.println(2%(1-1));']) cases.push({id:'runtime',code});
for(const code of [
  'int i; i++;','int i; i+=2;','int i=i+1;','int n=3; {int n=4;}','{int n=1;}System.out.print(n);',
  'int a=3,b=a,a=4;','int _=0;','int switch=0;','int args=0;','System.out.print();','System.out.println("甲")',
  'int n=2147483648;','int n=-(2147483648);','int n=-2147483649;','int n=0x100000000;','int n=0x_f;',
  'int n=078;','int n=0b020;','int n=1_;','String s="甲";s++;','int n="1";',
  'int n=2; n==2;','int n=2; ++n++;','System.out.print(5--3);','int a; int b=a=2;System.out.print(A);',
])cases.push({id:'compile',code});
const root=mkdtempSync(join(tmpdir(),'xingkong-engine-'));
const results=[];
function execute(cwd,program,args){
  const result=spawnSync(join(resolve(bin),program+(process.platform==='win32'?'.exe':'')),args,{cwd,windowsHide:true,encoding:'utf8',timeout:20000});
  if(result.error)throw result.error;
  assert.ok([0,1].includes(result.status),result.stderr);
  return result;
}
try {
  for(const [index,{id,code}] of cases.entries()) {
    const cwd=join(root,String(index));mkdirSync(cwd);
    writeFileSync(join(cwd,'Main.java'),`public class Main { public static void main(String[] args) {\n${code}\n} }`,'utf8');
    const compiled=execute(cwd,'javac',['-XDrawDiagnostics','--release','17','-encoding','UTF-8','Main.java']);
    const actual=runStatements(code);
    const label=id+' '+code;
    assert.notEqual(actual.error?.type,'internal',label);
    const row={id,code};
    if(id==='compile') {
      assert.equal(compiled.status,1,label);
      assert.match(compiled.stderr,/compiler\.err\./,label);
      assert.equal(actual.ok,false,label);
      row.diagnostic=compiled.stderr.match(/compiler\.err\.[\w.-]+/)[0];
      row.engine=actual.error.type;
    }else{
      assert.equal(compiled.status,0,label+' '+compiled.stderr);
      const run=execute(cwd,'java',['-Dstdout.encoding=UTF-8','-Dstderr.encoding=UTF-8','Main']);
      if(id==='runtime'){
        assert.equal(run.status,1,label);
        assert.match(run.stderr,/ArithmeticException/,label);
        assert.equal(actual.error?.type,'runtime',label);
        row.diagnostic='ArithmeticException';
      }else{
        assert.equal(run.status,0,label+' '+run.stderr);
        assert.equal(actual.ok,true,label+' '+actual.error?.message);
      }
      row.output=run.stdout.replaceAll('\r\n','\n');
      assert.equal(actual.output,row.output,label);
    }
    results.push(row);
  }
  if(reportPath)writeFileSync(reportPath,JSON.stringify(results,null,2));
  const byId=Object.groupBy(results,row=>row.id.startsWith('J')?'course':row.id);
  console.log('前两章网页练习器对照 javac --release 17：',Object.fromEntries(Object.entries(byId).map(([id,list])=>[id,list.length])));
}finally{
  assert.equal(dirname(realpathSync(root)),realpathSync(tmpdir()));
  rmSync(root,{recursive:true,force:true});
}
