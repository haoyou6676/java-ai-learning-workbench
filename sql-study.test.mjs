import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {pages} from './dist/sql-pages.js';
import {sqlLessons,handout,modelHandout} from './dist/sql-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';

import {sqlProgram} from './dist/programming-runner.js';
import {courseProgress} from './dist/course-progress.js';
const python=process.env.PROGRAMMING_TEST_PYTHON || (process.platform==='win32' ? 'python' : 'python3');
function checkOutput(source,expected,label) {
  const run = spawnSync(python,['-I','-X','utf8','-'],{input:sqlProgram(source),encoding:'utf8',timeout:4500,windowsHide:true});
  assert.equal(run.status,0,`${label}: ${run.error || run.stderr}`);
  assert.equal(run.stdout.replaceAll('\r\n','\n').trimEnd(),expected.trimEnd(),label);
}
const course = programmingCourses.find(c=>c.id==='sql');
const lessons = sqlLessons(course);
assert.throws(()=>sqlLessons({id:'python'}));
assert.equal(lessons.length,61);
assert.deepEqual(lessons.map(l=>l.id), Object.keys(pages));
assert.ok(modelHandout(course,lessons).includes(course.seed));
const oldOrder='1 2 and-or-precedence 3 stable-pagination 4 count-null 5 having-where 6 join-multiplicity 7 8 safe-update 9 10 null-logic 11 12 left-join-filter 13 14 15 16 17 18 19 20 21 22 23 rows-window-frame 24 25 26 27 28 29 30 composite-index 31 32 33 34 35 36'.split(' ').map(k=>(Number(k)?'sql-':'sql-focus-')+k);
const saved={lessonIds:oldOrder,lesson:16,courses:oldOrder.map(draft=>({draft}))};
const restored=courseProgress(saved,lessons,'sql');
assert.equal(lessons[restored.lesson].id,oldOrder[16]);
for (const [i,{id}] of lessons.entries()) assert.equal(restored.courses[i]?.draft,oldOrder.includes(id)?id:undefined);
const prior = new Set();
const model = modelHandout(course,lessons);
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
  checkOutput(l.guidedSource,l.expectedOutput,l.id+' example');
  checkOutput(changed,p.edit[2],l.id+' change');
  for (const t of [l.practice,...l.checks,l.writing]) checkOutput(t.answer,t.target,l.id+' '+t.description);
  assert.notEqual(l.bookLab.alternate,l.practice.answer);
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
  assert.ok(text.includes('````sql\n'+l.guidedSource.trimEnd()+'\n````'));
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
    const ctx=courseCoachContext({courseId:'sql',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'SQLite');
    assert.equal(ctx.dataset,course.context);
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.equal(!!ctx.experiment,step==='practice');
    assert.equal(!!ctx.task,['write','check'].includes(step));
    assert.ok(!ctx.task?.answer);
  }
}
// Change the data rather than just the spelling of a query. Compare against hand-calculated rows.
const byId=new Map(lessons.map(l=>[l.id,l]));
for(const [id,setup,expected] of [
  ['sql-focus-left',"INSERT INTO loans VALUES(4,2,'小周');",'1\t1\n1\t3\n2\t4\n3\t2\n4\tNULL'],
  ['sql-focus-top',"INSERT INTO books VALUES(5,'新书','科学',32);",'1\t1\n2\t1\n4\t1\n5\t2'],
  ['sql-focus-conditional','UPDATE books SET price=30;','4\t0'],
  ['sql-focus-totals','DELETE FROM loans; DELETE FROM books;','NULL\tNULL\tNULL\tNULL'],
  ['sql-focus-distinct',"UPDATE books SET category='文学';",'文学'],
  ['sql-focus-range','UPDATE books SET price=33 WHERE price=32;','25'],
  ['sql-35',"INSERT INTO loans VALUES(4,3,'小周');",'星空手册\t2\t1\n编程起步\t0\t2\n观测笔记\t2\t1\n海边来信\t0\t2']
]) checkOutput(setup+'\n'+byId.get(id).example,expected,id+' changed dataset');
assert.equal(reviews,30);
assert.equal(comparisons.size,15);
console.log('SQL: 61 readings, experiments, handouts and coach contexts; 30 chapter questions.');
