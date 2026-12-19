import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync,writeFileSync,existsSync,statSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {programmingCourses} from './dist/programming-courses.js';
import {cLessons,handout} from './dist/c-study.js';
import {journey,projectBase,restoreProject,checkpoint,projectHistory} from './dist/c-journey.js';
import {keepsake} from './dist/c-keepsake.js';
import {gradeProgramming} from './dist/programming-runner.js';
import {courseCoachContext} from './worker/course-coach.mjs';

const course=programmingCourses.find(c=>c.id==='c');
const lessons=cLessons(course), courses=lessons.map(()=>({phases:{}}));
assert.equal(lessons.length,50);
assert.deepEqual([...journey.keys()],lessons.map(l=>l.id));
assert.equal(projectBase(lessons,courses,1).parent,'reference');
let last='', cases=0;
for (const [index,l] of lessons.entries()) {
  const t=journey.get(l.id), base=projectBase(lessons,courses,index);
  assert.equal(base.code,last,l.id);
  assert.equal(t.hints.length,3);
  assert.ok(t.answer.length<=16000 && t.answer!==journey.get(lessons[index-1]?.id)?.answer,l.id);
  const text=handout(course,l,lessons).join('\n');
  assert.ok(text.includes('项目接写：'+t.title) && text.includes('## 独立应用'),l.id);
  const ctx=courseCoachContext({courseId:'c',pointId:l.id,step:'write',track:'journey',code:last,output:''});
  assert.equal(ctx.task.description,t.description);
  assert.ok(!('answer' in ctx.task));
  last=t.answer+'\n/* 我的学习记录 */';
  for(const c of [t,...t.verificationCases||[]]) {
    const task={...t,starter:base.code,target:c.target};
    assert.ok(gradeProgramming('c',last,{ok:true,output:c.target},task).passed,l.id);
    assert.ok(!gradeProgramming('c',last,{ok:true,output:'错误'},task).passed);
    if(base.code) assert.ok(!gradeProgramming('c',base.code,{ok:true,output:c.target},task).passed);
    cases++;
  }
  const p={...base,code:last,edited:true,passed:true}; checkpoint(p); courses[index].phases.project=restoreProject(p,16000);
}
assert.ok(projectHistory(lessons,courses).complete);
const first=courses[0].phases.project; first.code+='\n/* 未验证 */'; assert.ok(!restoreProject(first).passed);
assert.equal(projectBase(lessons,courses,1).code,first.snapshot.code);
courses[2].phases.write={code:'/* 独立练习 */'};
const zip=keepsake(lessons,courses); assert.match(zip.name,/C库存汇总工具-结课/);
const contents=await zip.blob.text();
for(const path of ['main.c','inventory.h','inventory.c','check.c','inventory.tsv','versions/50-c-36/main.c','exercises/03-c-3.c']) assert.ok(contents.includes(path),path);

const zig=process.env.PROGRAMMING_TEST_ZIG||'D:/CodexData/temp/c50-1215/ziglang/zig.exe';
const root='D:/CodexData/temp/cjourney-test-1219'; rmSync(root,{recursive:true,force:true}); mkdirSync(root,{recursive:true});
const exes=[];
for(const [i,l] of lessons.entries()) {
  const src=join(root,`${String(i+1).padStart(2,'0')}.c`), exe=join(root,`${String(i+1).padStart(2,'0')}.exe`);
  writeFileSync(src,journey.get(l.id).answer,'utf8');
  const r=spawnSync(zig,['cc','-std=c11','-Wall','-Wextra','-Werror','-pedantic',src,'-o',exe],{encoding:'utf8',timeout:20000});
  assert.equal(r.status,0,`${l.id}\n${r.stderr||r.stdout}`); exes.push(exe);
}
for(const exe of exes) { for(let n=0;n<20&&!existsSync(exe);n++) await new Promise(r=>setTimeout(r,100)); assert.ok(existsSync(exe),exe); }
console.log(`C journey: ${lessons.length} lessons, ${cases} grading checks, all snippets compiled with Zig C11, checkpoints, coach, archive.`);

