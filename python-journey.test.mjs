import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {programmingCourses} from './dist/programming-courses.js';
import {pythonLessons,handout} from './dist/python-study.js';
import {journey,projectBase,restoreProject,checkpoint,projectHistory} from './dist/python-journey.js';
import {keepsake} from './dist/python-keepsake.js';
import {gradeProgramming} from './dist/programming-runner.js';
import {courseCoachContext} from './worker/course-coach.mjs';

const course=programmingCourses.find(c=>c.id==='python');
const lessons=pythonLessons(course), courses=lessons.map(()=>({phases:{}}));
const interpreter=process.env.PROGRAMMING_TEST_PYTHON;
const run=(code,input)=>{
  const r=spawnSync(interpreter,['-I','-B','-X','utf8','-c',code],{encoding:'utf8',input,timeout:8000});
  assert.equal(r.status,0,r.stderr);
  return r.stdout.replaceAll('\r\n','\n');
};
assert.equal(journey.size,64);
assert.deepEqual([...journey.keys()],lessons.map(l=>l.id));
assert.equal(projectBase(lessons,courses,1).parent,'reference');
let last='',cases=0;
for (const [index,l] of lessons.entries()) {
  const t=journey.get(l.id), base=projectBase(lessons,courses,index);
  assert.equal(base.code,last,l.id);
  assert.equal(t.hints.length,3);
  assert.ok(t.answer.length<=16000 && t.answer!==journey.get(lessons[index-1]?.id)?.answer,l.id);
  assert.ok(!index || index===1 || t.verificationCases?.length,l.id);
  const text=handout(course,l,lessons).join('\n');
  assert.ok(text.includes('项目接写：'+t.title) && text.includes('## 独立应用'),l.id);
  const ctx=courseCoachContext({courseId:'python',pointId:l.id,step:'write',track:'journey',code:last,output:''});
  assert.equal(ctx.task.description,t.description);
  assert.ok(!('answer' in ctx.task));
  last=t.answer+'\n# 我的学习记录';
  for(const c of [t,...t.verificationCases||[]]) {
    assert.ok(c.stdin.length<=2000);
    const output=interpreter ? run(last,c.stdin) : c.target;
    assert.equal(output,c.target,l.id);
    const task={...t,starter:base.code,target:c.target};
    const result={ok:true,output};
    assert.ok(gradeProgramming('python',last,result,task).passed,l.id);
    assert.ok(!gradeProgramming('python',last,{ok:true,output:'错误'},task).passed);
    if (base.code) assert.ok(!gradeProgramming('python',base.code,result,task).passed);
    cases++;
  }
  const p={...base,code:last,edited:true,passed:true};
  checkpoint(p);
  courses[index].phases.project=restoreProject(p,16000);
}
assert.ok(projectHistory(lessons,courses).complete);
const first=courses[0].phases.project;
first.code+='# 未验证';
assert.ok(!restoreProject(first).passed);
assert.equal(projectBase(lessons,courses,1).code,first.snapshot.code);
assert.ok(projectHistory(lessons,courses).rows[0].draft);
courses[2].phases.write={code:'# 单独的练习'};
const zip=keepsake(lessons,courses);
assert.match(zip.name,/Python学习周报-结课/);
const contents=await zip.blob.text();
for (const path of ['main.py','records.csv','records.json','versions/64-python-36/main.py','drafts/01-python-1.txt','exercises/03-']) assert.ok(contents.includes(path),path);
// Check the exported sample files, not just the in-lesson fixtures. In particular,
// the dated CSV header must start with date rather than following JS object order.
if (interpreter) {
  for (const end of [52,53,54,55,58,64]) {
    const partial=courses.map((c,i)=>i<end?c:{phases:{}});
    const packed=keepsake(lessons,partial);
    const probe=spawnSync(interpreter,['-I','-B','-X','utf8','-c',`
import io, sys, zipfile, json
with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())) as z:
    assert z.testzip() is None
    print(json.dumps([z.read(name).decode('utf-8') for name in ['records.json','records.csv'] if name in z.namelist()]))
`],{input:Buffer.from(await packed.blob.arrayBuffer()),encoding:'utf8'});
    assert.equal(probe.status,0,probe.stderr);
    const samples=JSON.parse(probe.stdout);
    assert.equal(samples.length,end===52?1:2);
    const reports=samples.map(input=>run(courses[end-1].phases.project.snapshot.code,input));
    assert.equal(reports[0],reports.at(-1));
    assert.ok(reports[0].includes(end<55?'共计 65 分钟':'共计 45 分钟'));
  }
}
checkpoint(first);
assert.equal(projectHistory(lessons,courses).linked,1);
assert.match(keepsake(lessons,courses).name,/阶段/);
assert.equal(restoreProject({...first,code:'a'.repeat(16001)},16000),undefined);
if(interpreter){
  assert.match(run(last,'--test'),/自检 2 True/);
  for(const bad of ['date,subject,minutes\n2025-02-29,A,3','subject,minutes\nA,5\nB,-1','[{"subject":"A","minutes":true}]']){
    assert.equal(run(last,bad),'学习报告\nWARNING:记录格式有误\n报告结束\n');
  }
}
console.log(`Python journey: ${lessons.length} lessons, ${cases} checks (${interpreter?'executed with Python':'grading fixtures only'}), checkpoints, coach, archive.`);
