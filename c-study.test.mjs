import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {pages} from './dist/c-pages.js';
import {cLessons,handout,modelHandout} from './dist/c-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';

const course = programmingCourses.find(c=>c.id==='c');
const lessons = cLessons(course);
assert.throws(()=>cLessons({id:'python'}));
assert.equal(lessons.length,50);
assert.deepEqual(lessons.map(l=>l.id), Object.keys(pages));
const prior = new Set();
const model = modelHandout(course,lessons);
let reviews = 0;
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
  assert.notEqual(l.bookLab.alternate,l.example);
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
  assert.ok(text.includes('````c\n'+l.guidedSource.trimEnd()+'\n````'));
  assert.ok(text.includes(l.bookLab.alternate.trimEnd()));
  assert.ok(text.indexOf('## 独立应用')<text.indexOf('## 做完再对照'));
  assert.ok(model.includes(l.title) && text.includes(l.textbook.url));
  assert.doesNotMatch(text,/Java|Python|本课重点|独立推导|undefined/);
  for(const step of ['learn','practice','check','write']) {
    const ctx=courseCoachContext({courseId:'c',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'C11');
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.equal(!!ctx.experiment,step==='practice');
    assert.equal(!!ctx.task,['write','check'].includes(step));
    assert.ok(!ctx.task?.answer);
  }
}
assert.equal(reviews,24);
console.log('C11: 50 readings, experiments, handouts and coach contexts; 24 chapter questions.');
