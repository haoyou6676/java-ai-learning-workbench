import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {pages} from './dist/go-pages.js';
import {goLessons,handout,modelHandout} from './dist/go-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';

import {createRequire} from 'node:module';
import {gradeProgramming} from './dist/programming-runner.js';
import {courseProgress} from './dist/course-progress.js';
const course = programmingCourses.find(c=>c.id==='go');
const lessons = goLessons(course);
assert.throws(()=>goLessons({id:'python'}));
assert.equal(lessons.length,73);
assert.deepEqual(lessons.map(l=>l.id), Object.keys(pages));
const oldOrder=["go-1","go-2","go-focus-zero-and-conversion","go-3","go-4","go-5","go-focus-array-slice","go-6","go-focus-multiple-results","go-7","go-8","go-focus-map-comma-ok","go-9","go-10","go-focus-method-sets","go-11","go-focus-typed-nil-interface","go-12","go-13","go-14","go-focus-defer-arguments","go-15","go-16","go-focus-slice-capacity-append","go-17","go-18","go-19","go-focus-reader-eof","go-20","go-21","go-22","go-23","go-24","go-25","go-focus-goroutine-arguments","go-26","go-focus-channel-protocol","go-27","go-focus-context-cancel","go-28","go-29","go-30","go-31","go-32","go-33","go-34","go-35","go-36"];
const saved={lessonIds:oldOrder,lesson:16,courses:oldOrder.map(draft=>({draft}))};
const restored=courseProgress(saved,lessons,'go');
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
  assert.ok(text.includes('````go\n'+l.guidedSource.trimEnd()+'\n````'));
  assert.ok(text.includes(l.bookLab.alternate.trimEnd()));
  if (['go-22','go-23','go-24'].includes(l.id)) {
    assert.equal(l.lab.files.length,2);
    for(const [path,source] of l.lab.files) {
      assert.ok(text.includes(path.replaceAll('_','\\_')) && text.includes('````go\n'+source+'\n````'));
    }
  }
  if (l.id==='go-36') {
    assert.equal(l.supportFiles[0][0],'main_test.go');
    assert.ok(text.includes(l.supportFiles[0][1].trimEnd()));
  }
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
    const ctx=courseCoachContext({courseId:'go',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'Go 1.23.8');
    assert.deepEqual(ctx.sources,[l.textbook]);
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.equal(!!ctx.experiment,step==='practice');
    assert.equal(!!ctx.task,['write','check'].includes(step));
    assert.ok(!ctx.task?.answer);
  }
}
assert.equal(reviews,30);
assert.equal(comparisons.size,15);
console.log('Go: 73 readings, experiments, handouts and coach contexts; 30 chapter questions.');

