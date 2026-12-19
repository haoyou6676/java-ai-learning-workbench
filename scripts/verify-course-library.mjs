import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {transformSync} from 'esbuild';
import {programmingCourses} from '../dist/programming-courses.js';
import {gradeProgramming} from '../dist/programming-runner.js';
const library=programmingCourses.filter(c=>c.runtime),report={subjects:library.length,lessons:0,nodeReferences:0,nodeStarters:0,jsxSyntax:0,shellSyntax:0,gitRuns:0,shellRuns:0};
assert.equal(library.length,24);
const unchanged=value=>JSON.parse(JSON.stringify(value,(key,value)=>['paragraphs','compact','guidedSource','guidedExample','exampleFocus'].includes(key)?undefined:value));
assert.deepEqual(unchanged(programmingCourses.filter(c=>!c.runtime)),unchanged(JSON.parse(readFileSync('output/programming-before-library-20261113.json'))),'teaching edits retain IDs, runnable examples, tasks, quizzes, sources and progress structure');
const folder=mkdtempSync(resolve('output/library-runtime-')),bash='C:/Program Files/Git/bin/bash.exe';
const unixFolder=folder.replaceAll('\\','/').replace(/^([A-Za-z]):/,(_,drive)=>'/'+drive.toLowerCase());
const env={...process.env,TMPDIR:unixFolder,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',GIT_TERMINAL_PROMPT:'0'};
const runShell=(code,syntax=false)=>spawnSync(bash,['--noprofile','--norc',...(syntax?['-n']:['-s'])],{input:'export PATH=/usr/bin:/mingw64/bin:$PATH\n'+code,encoding:'utf8',timeout:15000,env});
for(const course of library){
 assert.ok(['remote','local','browser'].includes(course.runtime));
 for(const prior of course.prerequisiteIds)assert.ok(programmingCourses.some(c=>c.id===prior),course.id+' prerequisite');
 for(const lesson of course.lessons){
  report.lessons++;
  for(const item of[{answer:lesson.guidedSource||lesson.example,target:lesson.expectedOutput},lesson.practice,...lesson.checks,lesson.writing]){
   if(course.id==='nodejs'){
    const path=resolve(folder,'main.cjs');writeFileSync(path,item.answer);const r=spawnSync(process.execPath,[path],{encoding:'utf8',timeout:7000});
    assert.equal(r.status,0,lesson.id+' '+r.stderr);assert.equal(r.stdout.replace(/\r\n/g,'\n'),item.target,lesson.id);report.nodeReferences++;
    if(item.starter){writeFileSync(path,item.starter);const s=spawnSync(process.execPath,[path],{encoding:'utf8',timeout:7000});assert.ok(s.status!==0||s.stdout.replace(/\r\n/g,'\n')!==item.target||!gradeProgramming(course.id,item.starter,{ok:true,output:item.target},item).passed,lesson.id+' starter requires work');report.nodeStarters++;}
   }
   if(course.id==='react'){transformSync(item.answer,{loader:'jsx'});report.jsxSyntax++;}
   if(['git','linux','docker'].includes(course.id)){
    const r=runShell(item.answer,true);assert.equal(r.status,0,lesson.id+' syntax '+r.stderr);report.shellSyntax++;
    if(course.id==='git'||course.id==='linux'&&lesson.id!=='linux-6'){
     const r=runShell(item.answer);assert.equal(r.status,0,lesson.id+' run '+r.stderr);assert.ok(r.stdout.trim(),lesson.id+' observable output');report[course.id==='git'?'gitRuns':'shellRuns']++;
    }
   }
  }
 }
}
writeFileSync('output/library-core-validation-20261113.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
