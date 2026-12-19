import assert from 'node:assert/strict';
import {writeFileSync,readFileSync,mkdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {programmingCourses} from '../dist/programming-courses.js';
import {programmingRequest,gradeProgramming,parseProgrammingResult} from '../dist/programming-runner.js';
import {runRemoteProgram} from '../dist/java-runner.js';
const subjects=programmingCourses.filter(c=>['cpp','csharp','rust'].includes(c.id)&&(!process.argv[2]||c.id===process.argv[2]));
const report={references:0,starters:0,requests:0,subjects:{}};
mkdirSync('output/popular-runtime-cache',{recursive:true});
function bundle(language,cases){
 const begin=i=>'__COURSE_CASE_'+i+'_BEGIN__',end=i=>'__COURSE_CASE_'+i+'_END__';
 if(language==='cpp'){
  const headers=[...new Set(cases.flatMap(c=>c.code.match(/^#include[^\n]*/gm)||[]))].join('\n');
  return headers+'\n'+cases.map((c,i)=>'namespace Case'+i+' {\n'+c.code.replace(/^#include[^\n]*\n?/gm,'').replace(/int main\(\)/,'int run()')+'\n}').join('\n')+'\nint main(){\n'+cases.map((_,i)=>'std::cout<<"'+begin(i)+'\\n";try{Case'+i+'::run();}catch(...){std::cout<<"__THREW__\\n";}std::cout<<"'+end(i)+'\\n";').join('\n')+'\n}';
 }
 if(language==='csharp')return cases.map((c,i)=>'namespace Case'+i+' {\n'+c.code.replace('public static void Main()','public static void Run()')+'\n}').join('\n')+'\npublic class Verification{public static void Main(){\n'+cases.map((_,i)=>'System.Console.WriteLine("'+begin(i)+'");try{Case'+i+'.Program.Run();}catch(System.Exception){System.Console.WriteLine("__THREW__");}System.Console.WriteLine("'+end(i)+'");').join('\n')+'\n}}';
 return cases.map((c,i)=>'#[allow(dead_code,unused_variables,unused_mut,unused_assignments)]\nmod case'+i+' {\n'+c.code.replace('fn main()','pub fn run()')+'\n}').join('\n')+'\nfn main(){\n'+cases.map((_,i)=>'println!("'+begin(i)+'");if std::panic::catch_unwind(case'+i+'::run).is_err(){println!("__THREW__");}println!("'+end(i)+'");').join('\n')+'\n}';
}
async function compile(language,code){
 const cache='output/popular-runtime-cache/'+createHash('sha256').update(language+'\0'+code).digest('hex')+'.json';
 if(existsSync(cache))return JSON.parse(readFileSync(cache,'utf8'));
 report.requests++;
  const data=await runRemoteProgram(programmingRequest(language,code),code,undefined,data=>{
   const parsed=parseProgrammingResult(language,data,code);
   return parsed.error?.type==='service'?parsed:data;
  });
  assert.ok(data.status!==undefined&&typeof data.program_output==='string',language+': '+(data.error?.message||'incomplete compiler response'));
  assert.doesNotMatch((data.compiler_error||'')+(data.program_error||''),/OCI runtime error|File size limit exceeded/,'compiler service available');
  writeFileSync(cache,JSON.stringify(data));return data;
}
async function verify(language,cases,starter){
 const code=bundle(language,cases),data=await compile(language,code);
 if(String(data.status)!=='0'||data.signal){
  if(cases.length>1){const mid=Math.floor(cases.length/2);await verify(language,cases.slice(0,mid),starter);await verify(language,cases.slice(mid),starter);return;}
  assert.ok(starter,cases[0].id+' reference did not compile: '+(data.compiler_error||data.program_error));
  const direct=await compile(language,cases[0].code);
  assert.notEqual(String(direct.status),'0',cases[0].id+' starter failed only in test wrapper');
  assert.equal(parseProgrammingResult(language,direct,cases[0].code).ok,false);
  report.starters++;return;
 }
 for(const [i,item] of cases.entries()){
  const begin='__COURSE_CASE_'+i+'_BEGIN__\n',end='__COURSE_CASE_'+i+'_END__\n';
  const output=data.program_output.replace(/\r\n/g,'\n');const start=output.indexOf(begin),finish=output.indexOf(end,start+begin.length);
  assert.ok(start>=0&&finish>=0,item.id+' complete output markers');const actual=output.slice(start+begin.length,finish);
  if(starter){assert.notEqual(actual,item.target,item.id+' starter already solves task');report.starters++;}
  else{assert.equal(actual,item.target,item.id+' reference output');if(item.requirements)assert.equal(gradeProgramming(language,item.code,{ok:true,output:actual},item).passed,true,item.id+' grading');report.references++;}
 }
}
try{
 for(const course of subjects){
  const references=[],starters=[];
  for(const lesson of course.lessons){
   const items=[{answer:lesson.guidedSource||lesson.example,target:lesson.expectedOutput},lesson.practice,...lesson.checks,lesson.writing];
   for(const [i,item] of items.entries()){
    assert.ok(item.answer.length<=16000,lesson.id+' source limit');assert.ok(!item.stdin,'batch verifier expects no stdin');
    references.push({...item,id:lesson.id+'/'+i,code:item.answer});
    if(item.starter)starters.push({...item,id:lesson.id+'/'+i,code:item.starter});
   }
  }
  await verify(course.id,references,false);
  console.log(course.id+': '+references.length+' reference programs passed');
  await verify(course.id,starters,true);
  report.subjects[course.id]={lessons:course.lessons.length,references:references.length,starters:starters.length};console.log(course.id+': '+starters.length+' starters require changes');
 }
}finally{writeFileSync('output/popular-courses-runtime-20261113'+(process.argv[2]?'-'+process.argv[2]:'')+'.json',JSON.stringify(report,null,2));}
console.log(JSON.stringify(report));
