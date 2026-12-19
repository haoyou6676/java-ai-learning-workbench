import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {pages} from './dist/cpp-pages.js';
import {cppLessons,handout,modelHandout} from './dist/cpp-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';

import {createRequire} from 'node:module';
import {gradeProgramming} from './dist/programming-runner.js';
import {courseProgress} from './dist/course-progress.js';
const course = programmingCourses.find(c=>c.id==='cpp');
const lessons = cppLessons(course);
assert.throws(()=>cppLessons({id:'python'}));
assert.equal(lessons.length,54);
assert.deepEqual(lessons.map(l=>l.id), Object.keys(pages));
const oldOrder=Array.from({length:28},(_,i)=>`cpp-${i+1}`);
const saved={lessonIds:oldOrder,lesson:16,courses:oldOrder.map(draft=>({draft}))};
const restored=courseProgress(saved,lessons,'cpp');
assert.equal(lessons[restored.lesson].id,oldOrder[16]);
for (const [i,{id}] of lessons.entries()) assert.equal(restored.courses[i]?.draft,oldOrder.includes(id)?id:undefined);
assert.deepEqual(courseProgress({lesson:16,courses:saved.courses},lessons,'cpp'),restored);
const report = lessons.find(l=>l.id==='cpp-24');
const [[filename,checks]]=lessons.at(-1).lab.files;
assert.equal(filename,'verify.cpp');
assert.ok(checks.includes(report.example.split('int main(')[0]));
assert.ok(handout(course,lessons.at(-1),lessons).join('\n').includes(checks));
const prior = new Set();
const model = modelHandout(course,lessons);
assert.deepEqual([...model.matchAll(/^## 第 (\d+) 章 ·/gm)].map(m=>Number(m[1])),Array.from({length:12},(_,i)=>i+1));
let reviews = 0;
const comparisons = new Set();
for (const [i,l] of lessons.entries()) {
  const original = course.lessons[i];
  assert.equal(l.id,original.id);
  for (const key of ['practice','checks','writing','guidedSource','exampleInput']) assert.deepEqual(l[key],original[key]);
  for(const task of [l.practice,l.checks[0],l.writing]) {
    assert.ok(gradeProgramming('cpp',task.answer,{ok:true,output:task.target},task).passed,l.id);
  }
  const p = pages[l.id];
  assert.ok(l.writing.target.trim(),l.id+' needs observable evidence');
  assert.ok(l.concepts.every(c=>l.paragraphs[c.start] && c.end>c.start));
  assert.notEqual(l.reading.topic,l.concepts[0].title);
  assert.notEqual(l.expectedOutput.trimEnd(),p.edit[2].trimEnd(),l.id+' unchanged output');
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
  assert.ok(text.includes('````cpp\n'+l.guidedSource.trimEnd()+'\n````'));
  assert.ok(text.includes(l.bookLab.alternate.trimEnd()));
  if (l.id==='cpp-24') {
    assert.equal(l.starterUrl,'/cpp-course-project.zip');
    assert.equal(l.supportFiles[0][0],'minutes.txt');
    assert.ok(text.includes(l.supportFiles[0][1].trimEnd()));
  } else assert.equal(l.starterUrl,undefined);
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
    const ctx=courseCoachContext({courseId:'cpp',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'C++17');
    assert.deepEqual(ctx.sources,[l.textbook]);
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.equal(!!ctx.experiment,step==='practice');
    assert.equal(!!ctx.task,['write','check'].includes(step));
    assert.ok(!ctx.task?.answer);
  }
}
assert.equal(reviews,24);
assert.equal(comparisons.size,12);
console.log('C++: 54 readings, experiments, handouts and coach contexts; 24 chapter questions.');

