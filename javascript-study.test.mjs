import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {pages} from './dist/javascript-pages.js';
import {javascriptLessons,handout,modelHandout} from './dist/javascript-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';

function checkOutput(source,expected,label) {
  const run = spawnSync(process.execPath,['--input-type=commonjs','-'],{input:source,encoding:'utf8',timeout:4500,windowsHide:true});
  assert.equal(run.status,0,`${label}: ${run.error || run.stderr}`);
  assert.equal(run.stdout.replaceAll('\r\n','\n').trimEnd(),expected.trimEnd(),label);
}
const course = programmingCourses.find(c=>c.id==='javascript');
const lessons = javascriptLessons(course);
assert.throws(()=>javascriptLessons({id:'python'}));
assert.equal(lessons.length,53);
assert.deepEqual(lessons.map(l=>l.id), Object.keys(pages));
const prior = new Set();
const model = modelHandout(course,lessons);
let reviews = 0;
const comparisons = new Set();
for (const [i,l] of lessons.entries()) {
  const original = course.lessons[i];
  assert.equal(l.id,original.id);
  for (const key of ['practice','checks','writing','guidedSource','exampleInput']) assert.deepEqual(l[key],original[key]);
  const p = pages[l.id];
  assert.equal(l.reading.rows.length,2);
  assert.equal(l.reading.rules.length,1);
  assert.ok(l.paragraphs.includes(p.rule));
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
  assert.ok(l.bookLab.check && l.bookLab.check !== p.rule);
  assert.ok(l.bookLab.expected.endsWith(p.edit[2]));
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
  assert.ok(text.includes('````javascript\n'+l.guidedSource.trimEnd()+'\n````'));
  assert.ok(text.includes(l.bookLab.alternate.trimEnd()));
  if (p.compare) {
    assert.equal(p.compare.rows.length,2);
    assert.ok(p.compare.label && p.compare.observe && p.compare.note);
    assert.ok(text.includes(p.compare.note));
    assert.deepEqual(l.reading.compare,p.compare);
    comparisons.add(l.chapter);
  }
  assert.ok(text.indexOf('## 独立应用')<text.indexOf('## 做完再对照'));
  assert.ok(model.includes(l.title) && text.includes(l.textbook.url));
  assert.doesNotMatch(text,/Main\.java|本课重点|独立推导/);
  for(const step of ['learn','practice','check','write']) {
    const ctx=courseCoachContext({courseId:'javascript',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'JavaScript (Node.js)');
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.equal(!!ctx.experiment,step==='practice');
    assert.equal(!!ctx.task,['write','check'].includes(step));
    assert.ok(!ctx.task?.answer);
  }
}
assert.equal(reviews,24);
assert.equal(comparisons.size,12);
console.log('JavaScript: 53 readings, experiments, handouts and coach contexts; 24 chapter questions.');
