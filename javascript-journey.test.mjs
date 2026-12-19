import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {programmingCourses} from './dist/programming-courses.js';
import {javascriptLessons,handout} from './dist/javascript-study.js';
import {journey,projectBase,checkpoint,restoreProject,projectHistory} from './dist/javascript-journey.js';
import {keepsake} from './dist/javascript-keepsake.js';
import {gradeProgramming} from './dist/programming-runner.js';
import {courseCoachContext} from './worker/course-coach.mjs';

const course = programmingCourses.find(c=>c.id==='javascript');
const lessons = javascriptLessons(course);
const courses = lessons.map(()=>({phases:{}}));
assert.deepEqual([...journey.keys()],lessons.map(l=>l.id));
assert.equal(journey.size,53);
const run = input => spawnSync(process.execPath,['--input-type=commonjs','-'],{input,encoding:'utf8',timeout:5000,windowsHide:true});
async function unpack() {
  const {blob,name}=keepsake(lessons,courses);
  const data=Buffer.from(await blob.arrayBuffer()),files=new Map();
  for(let i=0;data.readUInt32LE(i)===0x04034b50;) {
    const size=data.readUInt32LE(i+18),len=data.readUInt16LE(i+26),start=i+30+len;
    const path=data.toString('utf8',i+30,start);
    assert(!files.has(path));
    files.set(path,data.toString('utf8',start,start+size));
    i=start+size;
  }
  return {files,name};
}
assert.equal((await unpack()).files.has('main.js'),false);
assert.equal(projectBase(lessons,courses,49).parent,'reference');
assert.equal(projectBase(lessons,courses,49).code,journey.get(lessons[48].id).answer);
let extra=0;
for (const [i,l] of lessons.entries()) {
  const step=journey.get(l.id),base=projectBase(lessons,courses,i);
  assert.equal(base.code,i ? courses[i-1].phases.project.snapshot.code : '');
  assert.equal(base.parent,i ? courses[i-1].phases.project.snapshot.revision : 'start');
  assert.notEqual(step.answer,l.writing.answer);
  assert.equal(step.hints.length,3);
  assert(step.answer.length+step.extraCheck.length < 16000);
  const source=`// 自己的清单 ${i+1}\n`+step.answer;
  const result=run(source+step.extraCheck);
  assert.equal(result.status,0,l.id+': '+result.stderr);
  assert.equal(result.stdout.replaceAll('\r\n','\n'),step.target,l.id);
  const grade=code=>gradeProgramming('javascript',code,{ok:true,output:result.stdout},{...step,starter:base.code});
  const verdict=grade(source);
  assert(verdict.passed,l.id+': '+verdict.message);
  assert(!grade(base.code).passed);
  const ctx=courseCoachContext({courseId:'javascript',pointId:l.id,step:'write',track:'journey',code:'',output:''});
  assert.equal(ctx.task.description,step.description);
  assert.equal(ctx.task.target,step.target);
  assert(!('answer' in ctx.task || 'extraCheck' in ctx.task));
  const lines=handout(course,l,lessons).join('\n');
  assert(lines.indexOf('第四步 · 项目接写')>0 && lines.indexOf('第四步 · 项目接写') < lines.indexOf('## 独立应用'));
  assert(lines.lastIndexOf(step.answer)>lines.indexOf('## 做完再对照'));
  const phase=courses[i].phases.project={...base,code:source,edited:true,passed:true};
  checkpoint(phase);
  assert.equal(restoreProject(JSON.parse(JSON.stringify(phase)),16000).snapshot.code,source);
  if(step.extraCheck)extra++;
  if(i===30){
    const {files}=await unpack();
    assert.equal(files.get('main.js'),source);
    assert(!files.has('serve.mjs') && !files.get('README.txt').includes('node serve.mjs'));
  }
}
assert(projectHistory(lessons,courses).complete);
const final=courses.at(-1).phases.project;
const old=final.snapshot.code;
final.code='// 改动中的草稿';
courses[0].phases.write={code:'// 单独练习'};
const {name,files}=await unpack();
assert(name.includes('结课'));
assert.equal(files.get('main.js'),old);
assert(files.get('core.js').startsWith(old+'\n'));
assert(files.get('app.js').includes('remaining(state)'));
assert.equal(files.get('drafts/53-javascript-40.txt'),final.code);
assert.equal(files.get('exercises/01-javascript-1.txt'),'// 单独练习');
assert.equal([...files.keys()].filter(k=>k.startsWith('versions/') && k.endsWith('/main.js')).length,53);
const testModule=files.get('core.js').replace(/export \{[^}]+\};\s*$/,'')+files.get('core.test.mjs').replace(/^import .*from "\.\/core.js";$/gm,'');
const tests=spawnSync(process.execPath,['--input-type=module','-'],{input:testModule,encoding:'utf8',timeout:8000,windowsHide:true});
assert.equal(tests.status,0,tests.stdout+tests.stderr);
const last=journey.get('javascript-40');
const broken=last.answer.replace('Math.round','Math.floor').replace('done / total * 100','done / total * 99');
assert.equal(run(broken).stdout.trim(),last.target.trim());
assert.notEqual(run(broken+last.extraCheck).status,0);
const before=courses[1].phases.project;
courses[0].phases.project.code+='\n// 修订';
checkpoint(courses[0].phases.project);
assert.equal(projectHistory(lessons,courses).linked,1);
assert.notEqual(before.parent,projectBase(lessons,courses,1).parent);
assert.equal(final.code,'// 改动中的草稿');
assert((await unpack()).name.includes('阶段'));
console.log(`JavaScript journey: 53 runnable versions, ${extra} additional checks, lesson notes, coach, history, draft isolation and web archive passed.`);
