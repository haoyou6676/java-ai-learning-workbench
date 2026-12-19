import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {programmingCourses} from '../dist/programming-courses.js';
import {sqlProgram,gradeProgramming} from '../dist/programming-runner.js';
const python=process.env.PROGRAMMING_TEST_PYTHON||'C:/Users/lenovo/AppData/Local/Programs/Python/Python314/python.exe';
let references=0,starters=0;
const folder=mkdtempSync(join(tmpdir(),'programming-depth-'));
const zig=process.env.PROGRAMMING_TEST_ZIG||'C:/Users/lenovo/Apps/AgentTools/course-check/zig-windows-x86_64-0.13.0/zig.exe';
const go=process.env.PROGRAMMING_TEST_GO||'C:/Users/lenovo/Apps/AgentTools/course-check/go/bin/go.exe';
const checked=new Map();
const ts=createRequire(import.meta.url)(process.env.PROGRAMMING_TEST_TYPESCRIPT||'C:/Users/lenovo/AppData/Local/npm-cache/_npx/86d94b01348baaee/node_modules/typescript/lib/typescript.js');
const options={strict:true,target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS,skipLibCheck:true};
const base=ts.createCompilerHost(options),libraries=new Map();
function compileTypeScript(code){
 const path='C:/virtual-course-check/main.ts',source=ts.createSourceFile(path,code,ts.ScriptTarget.ES2020,true);let javascript='';
 const host={...base,getSourceFile(name,...args){if(name===path)return source;if(!libraries.has(name))libraries.set(name,base.getSourceFile(name,...args));return libraries.get(name);},writeFile(name,text){if(name.endsWith('/main.js'))javascript=text;}};
 const program=ts.createProgram([path],options,host),diagnostics=ts.getPreEmitDiagnostics(program).map(d=>ts.flattenDiagnosticMessageText(d.messageText,' '));program.emit();return{javascript,diagnostics};
}
function runCode(language,code,input=''){
 const key=language+'\0'+code+'\0'+input;if(checked.has(key))return checked.get(key);
 const env={...process.env,PYTHONIOENCODING:'utf-8',GOTOOLCHAIN:'local',GOPROXY:'off',GOSUMDB:'off',GOTELEMETRY:'off'};let result;
 if(language==='nodejs'){
  const source=join(folder,'lesson.cjs');writeFileSync(source,code);
  result=spawnSync(process.execPath,[source],{input,encoding:'utf8',timeout:7000,env});
 }else if(language==='typescript'){
  const compiled=compileTypeScript(code);result=compiled.diagnostics.length?{status:1,stdout:'',stderr:compiled.diagnostics.join('\n')}:spawnSync(process.execPath,['-e',compiled.javascript],{input,encoding:'utf8',timeout:3000,env});
 }else if(['c','cpp','go'].includes(language)){
  const source=join(folder,language==='go'?'lesson.go':language==='cpp'?'lesson.cpp':'lesson.c'),exe=join(folder,'lesson.exe');writeFileSync(source,code);
  const compile=spawnSync(language==='go'?go:zig,language==='go'?['build','-o',exe,source]:[language==='cpp'?'c++':'cc',language==='cpp'?'-std=c++17':'-std=c11','-Wall','-Wextra',source,'-o',exe],{encoding:'utf8',timeout:120000,env});
  result=compile.status===0?spawnSync(exe,[],{input,encoding:'utf8',timeout:3000,env}):compile;
 }else result=spawnSync(language==='javascript'?process.execPath:python,language==='javascript'?['-e',code]:['-I','-X','utf8','-c',language==='sql'?sqlProgram(code):code],{input,encoding:'utf8',timeout:3000,env});
 checked.set(key,result);return result;
}
try{
for(const course of programmingCourses.filter(c=>(process.argv[2]?c.id===process.argv[2]:true))){
 for(const lesson of course.lessons.filter(l=>process.argv.includes('--all')||l.id.includes('-focus-'))){
  const cases=[{answer:lesson.guidedSource||lesson.example,target:lesson.expectedOutput,stdin:lesson.exampleInput||''},lesson.practice,...lesson.checks,lesson.writing];
  const run=(code,input='')=>runCode(course.id,code,input);
  for(const item of cases){const r=run(item.answer,item.stdin);assert.equal(r.status,0,lesson.id+' '+r.stderr);assert.equal(r.stdout.replace(/\r\n/g,'\n'),item.target,lesson.id);if(item.requirements)assert.equal(gradeProgramming(course.id,item.answer,{ok:true,output:item.target},item).passed,true,lesson.id+' requirement');references++;if(item.starter){const s=run(item.starter,item.stdin);assert.ok(s.status!==0||s.stdout.replace(/\r\n/g,'\n')!==item.target||!gradeProgramming(course.id,item.starter,{ok:true,output:item.target},item).passed,lesson.id+' starter already passes');starters++;}}
  if(process.argv.includes('--all'))console.log('Checked '+lesson.id);
 }
}
}finally{rmSync(folder,{recursive:true,force:true});}
console.log(JSON.stringify({references,starters}));
