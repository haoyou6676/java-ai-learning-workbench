import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {pages} from './dist/typescript-pages.js';
import {typescriptLessons,handout,modelHandout} from './dist/typescript-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';

import {createRequire} from 'node:module';
import {gradeProgramming} from './dist/programming-runner.js';
import {courseProgress} from './dist/course-progress.js';
const course = programmingCourses.find(c=>c.id==='typescript');
const lessons = typescriptLessons(course);
assert.throws(()=>typescriptLessons({id:'python'}));
assert.equal(lessons.length,62);
assert.deepEqual(lessons.map(l=>l.id), Object.keys(pages));
const oldOrder=["typescript-1","typescript-focus-type-erasure","typescript-2","typescript-focus-literal-widening","typescript-3","typescript-focus-array-missing","typescript-4","typescript-5","typescript-6","typescript-focus-structural-excess","typescript-7","typescript-8","typescript-9","typescript-10","typescript-focus-optional-versus-undefined","typescript-11","typescript-12","typescript-13","typescript-focus-assertion-not-validation","typescript-14","typescript-focus-result-union","typescript-15","typescript-16","typescript-17","typescript-18","typescript-focus-generic-vs-any","typescript-19","typescript-20","typescript-focus-key-value-pair","typescript-21","typescript-22","typescript-23","typescript-24","typescript-25","typescript-26","typescript-27","typescript-28","typescript-focus-readonly-boundary","typescript-29","typescript-30","typescript-31","typescript-32","typescript-33","typescript-34","typescript-35","typescript-36"];
const saved={lessonIds:oldOrder,lesson:16,courses:oldOrder.map(draft=>({draft}))};
const restored=courseProgress(saved,lessons,'typescript');
assert.equal(lessons[restored.lesson].id,oldOrder[16]);
for (const [i,{id}] of lessons.entries()) assert.equal(restored.courses[i]?.draft,oldOrder.includes(id)?id:undefined);
const prior = new Set();
const model = modelHandout(course,lessons);
assert.deepEqual([...model.matchAll(/^## 第 (\d+) 章 ·/gm)].map(m=>Number(m[1])),Array.from({length:15},(_,i)=>i+1));
let reviews = 0;
const comparisons = new Set();
for (const [i,l] of lessons.entries()) {
  const original = course.lessons[i];
  assert.equal(l.id,original.id);
  for (const key of ['practice','checks','writing','guidedSource','exampleInput']) assert.deepEqual(l[key],original[key]);
  const p = pages[l.id];
  assert.ok(l.writing.target.trim(),l.id+' needs observable evidence');
  assert.ok(l.concepts.every(c=>l.paragraphs[c.start] && c.end>c.start));
  assert.equal(l.reading.rows.length,2);
  assert.equal(l.reading.rules.length,1);
  assert.ok(l.paragraphs.includes(l.reading.rules[0]));
  assert.ok(l.reading.opening && l.reading.lead.endsWith('？'));
  assert.equal(l.concepts.length,3);
  assert.ok(!l.walkthrough.includes(l.exampleFocus),l.id+' repeats the example introduction');
  assert.deepEqual(l.concepts.flatMap(s=>l.paragraphs.slice(s.start,s.end)),l.paragraphs);
  for (const k of l.knowledgePoints) {
    const section = l.concepts.find(c=>c.title===k.anchor);
    assert.ok(k.paragraph>=section.start && k.paragraph<section.end);
    assert.equal(l.paragraphs[k.paragraph],k.term+'：'+k.detail);
  }
  for (const id of l.studyRoute.requires) assert.ok(prior.has(id));
  prior.add(l.id);
  assert.equal(l.example.split(p.edit[0]).length,2,l.id);
  assert.ok(l.example.endsWith(l.bookLab.source));
  assert.notEqual(l.bookLab.source,l.bookLab.alternate);
  const changed = l.example.slice(0,-l.bookLab.source.length)+l.bookLab.alternate;
  assert.equal(changed,l.example.replace(p.edit[0],()=>p.edit[1]));
  assert.notEqual(l.bookLab.alternate,l.practice.answer,l.id);
  assert.ok(l.bookLab.check && l.bookLab.check !== l.reading.rules[0]);
  assert.ok(l.bookLab.expected.endsWith(p.edit[2].trimEnd() || '（没有结果行）'));
  assert.equal(l.studyRoute.revisit.length,original.theoryChecks.length);
  assert.equal(l.chapterChallenge, l.chapter!==lessons[i+1]?.chapter);
  assert.equal(l.chapterRevisit.length,l.chapterChallenge?2:0);
  reviews+=l.chapterRevisit.length;
  const links = [...l.studyRoute.revisit.map(title=>[l.id,title]),...l.chapterRevisit];
  assert.equal(links.length,l.theoryChecks.length);
  for (const [j,[id,title]] of links.entries()) {
    const src = lessons.find(x=>x.id===id);
    assert.ok(prior.has(id) && src.chapter===l.chapter && src.concepts.some(c=>c.title===title));
    const [,prompt,options,correct,why]=l.theoryChecks[j];
    assert.ok(prompt && options[correct] && why && l.choiceHints[j].every(Boolean));
    assert.equal(options.length,l.choiceHints[j].length);
  }
  const text = handout(course,l,lessons).join('\n\n');
  assert.ok(text.includes('````typescript\n'+l.guidedSource.trimEnd()+'\n````'));
  assert.ok(text.includes(l.bookLab.alternate.trimEnd()));
  const compare=l.reading.compare;
  if (compare) {
    assert.equal(compare.rows.length,2);
    assert.ok(compare.label && compare.observe && compare.note);
    assert.ok(text.includes(compare.note));
    assert.equal(compare.rows[1][1],p.edit[2].trimEnd().replaceAll('\t',' · ').replaceAll('\n','；') || '（没有结果行）');
    comparisons.add(l.chapter);
  }
  assert.ok(text.indexOf('## 独立应用')<text.indexOf('## 做完再对照'));
  assert.ok(model.includes(l.title) && text.includes(l.textbook.url));
  assert.doesNotMatch(text,/Main\.java|本课重点|独立推导/);
  for(const step of ['learn','practice','check','write']) {
    const ctx=courseCoachContext({courseId:'typescript',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'TypeScript 5.6.2 (strict)');
    assert.deepEqual(ctx.sources,[l.textbook]);
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.equal(!!ctx.experiment,step==='practice');
    assert.equal(!!ctx.task,['write','check'].includes(step));
    assert.ok(!ctx.task?.answer);
  }
}
assert.equal(reviews,30);
assert.equal(comparisons.size,15);
console.log('TypeScript: 62 readings, experiments, handouts and coach contexts; 30 chapter questions.');

// Opt in with the path to the matching TypeScript compiler, just as in verify-programming-depth.mjs.
if(process.env.PROGRAMMING_TEST_TYPESCRIPT){
  const ts=createRequire(import.meta.url)(process.env.PROGRAMMING_TEST_TYPESCRIPT);
  assert.equal(ts.version,'5.6.2');
  const options={strict:true,target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS,skipLibCheck:true};
  const base=ts.createCompilerHost(options),libraries=new Map();
  function compileTypeScript(code,opts={}){
    const path=ts.sys.resolvePath('virtual-course-check/main.ts').replaceAll('\\','/');
    const source=ts.createSourceFile(path,code,ts.ScriptTarget.ES2020,true);
    let javascript='';
    const host={
      ...base,
      getSourceFile(name,...args){
        if(name.replaceAll('\\','/')===path) return source;
        if(!libraries.has(name)) libraries.set(name,base.getSourceFile(name,...args));
        return libraries.get(name);
      },
      writeFile(name,text){if(name.endsWith('main.js')) javascript=text;}
    };
    const program=ts.createProgram([path],{...options,...opts},host);
    const diagnostics=ts.getPreEmitDiagnostics(program).map(d=>d.code+':'+ts.flattenDiagnosticMessageText(d.messageText,' '));
    program.emit();
    assert.ok(javascript,'Compiler did not emit the virtual main.ts');
    return {javascript,diagnostics};
  }
  let total=0,bad=0;
  for(const l of lessons){
   const [x,y,target]=pages[l.id].edit;
   for(const [idx,t] of [{answer:l.example,target:l.expectedOutput},{answer:l.guidedSource,target:l.expectedOutput},{answer:l.example.replace(x,()=>y),target},l.practice,l.checks[0],l.writing].entries()){
    for(const start of t.starter?[false,true]:[false]){
     const src=start?t.starter:t.answer;
     const {javascript,diagnostics}=compileTypeScript(src);
     const r=diagnostics.length?null:spawnSync(process.execPath,['-e',javascript],{encoding:'utf8',timeout:4000,windowsHide:true});
     const ok=r?.status===0&&r.stdout.trimEnd()===t.target.trimEnd();
     if(ok===start || ok && t.requirements && !gradeProgramming('typescript',src,{ok:true,output:r.stdout},t).passed){console.log(l.id,idx,start,diagnostics,r?.stdout,t.target,src);bad++}
     total++;
    }
   }
  }
  assert.equal(bad,0);console.log(`${total} strict compiler, runtime and starter checks passed.`);

  const sample=id=>lessons.find(l=>l.id==='typescript-focus-'+id).example;
  for (const [src,option,diagnostic] of [
    [sample('config').replace('number | undefined','number'), 'noUncheckedIndexedAccess',2322],
    [sample('optional-versus-undefined').replace('minutes: 0','minutes: undefined'), 'exactOptionalPropertyTypes',2379]
  ]) {
    assert.deepEqual(compileTypeScript(src).diagnostics,[]);
    assert.ok(compileTypeScript(src,{[option]:true}).diagnostics.some(s=>s.startsWith(diagnostic+':')));
  }
} else console.log('Set PROGRAMMING_TEST_TYPESCRIPT to run TypeScript 5.6.2 compiler checks.');
