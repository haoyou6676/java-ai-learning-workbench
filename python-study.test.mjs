import {courseProgress} from './dist/course-progress.js';
import assert from 'node:assert/strict';
import {courseCoachContext} from './worker/course-coach.mjs';
import {spawnSync} from 'node:child_process';
import {programmingCourses} from './dist/programming-courses.js';
import {knowledgeMatch} from './dist/java-study.js';
import {gradeProgramming} from './dist/programming-runner.js';
import {pages} from './dist/python-pages.js';
import {contrasts} from './dist/python-contrasts.js';
import {pythonLessons,handout,modelHandout} from './dist/python-study.js';

const course = programmingCourses.find(c => c.id === 'python');
const lessons = pythonLessons(course);
assert.equal(lessons.length,64);
assert.equal(lessons.filter(l=>l.chapterChallenge).length,12);
const ids = lessons.map(l=>l.id);
// Simulate an existing learner resuming a draft saved before the expansion.
const priorIds = [
  'python-1', 'python-2', 'python-focus-text-and-number', 'python-3', 'python-focus-slice-boundaries',
  'python-4', 'python-focus-boolean-short-circuit', 'python-5', 'python-focus-while-and-control', 'python-6', 'python-focus-list-alias',
  'python-7', 'python-focus-arguments-return', 'python-8', 'python-focus-dictionary-missing', 'python-9',
  'python-10', 'python-11', 'python-12', 'python-focus-nested-copy',
  'python-13', 'python-focus-mutable-default', 'python-14', 'python-focus-nonlocal-binding', 'python-15',
  'python-16', 'python-17', 'python-18',
  'python-19', 'python-20', 'python-21',
  'python-22', 'python-focus-specific-exceptions', 'python-23', 'python-24', 'python-focus-file-text-boundary',
  'python-25', 'python-26', 'python-27',
  'python-28', 'python-29', 'python-30',
  'python-31', 'python-32', 'python-33',
  'python-34', 'python-35', 'python-36',
];
const prior = priorIds.map(id => ({
  step:'write', phases:{write:{code:`# draft ${id}`}}, finished:id === 'python-21' ? null : 'independent'
}));
const restored = courseProgress({lessonIds:priorIds, lesson:priorIds.indexOf('python-21'), courses:prior},lessons,'python');
assert.equal(ids[restored.lesson],'python-21');
for(const [i,id] of priorIds.entries()) assert.deepEqual(restored.courses[ids.indexOf(id)],prior[i]);
assert.equal(restored.courses.filter(Boolean).length,48);
assert.deepEqual(course.chapters.map(c => c.lessons.length),[9, 9, 7, 6, 7, 4, 2, 6, 4, 4, 3, 3]);
const added = lessons.filter(l => !priorIds.includes(l.id));
assert.equal(added.length,16);
for(const l of added) {
  assert.equal(restored.courses[ids.indexOf(l.id)],undefined);
  assert.ok(l.studyRoute.requires.length && l.studyRoute.revisit.length===2,l.id);
  assert.notEqual(l.bookLab.source,l.guidedSource);
  for(const exercise of [l.practice,l.checks[0]]) {
    assert.notEqual(exercise.answer,exercise.starter);
    assert.equal(gradeProgramming('python',exercise.starter,{ok:true,output:exercise.target},exercise).passed,false);
  }
}
const division = lessons.find(l=>l.id==='python-focus-quotient-remainder').writing;
const gradeDivision = code => gradeProgramming('python',code,{ok:true,output:division.target},division).passed;
assert.equal(gradeDivision('print(125 // 60, 125 % 60, sep="\\n")'),true);
assert.equal(gradeDivision('print(2)  # //\nprint(125 % 60)'),false);
assert.equal(gradeDivision('print(125 // 60)\nprint(5)  # %'),false);
assert.ok(course.completionRoute.acceptance.includes('records.json'));
assert.deepEqual(ids,course.lessons.map(l=>l.id));
for (const dataset of [pages,contrasts]) assert.deepEqual(new Set(Object.keys(dataset)),new Set(ids));
assert.throws(()=>pythonLessons({id:'other'}),/Python/);
const model = modelHandout(course,lessons);
const programs = [];
for (const [i,l] of lessons.entries()) {
  const original = course.lessons[i];
  const p = pages[l.id];
  assert.deepEqual(l.checks,original.checks);
  assert.deepEqual(l.writing,original.writing);
  assert.deepEqual(l.theoryChecks.slice(0,l.studyRoute.revisit.length),original.theoryChecks);
  assert.equal(l.chapterChallenge,lessons[i+1]?.chapter!==l.chapter);
  assert.equal(l.chapterRevisit.length,l.chapterChallenge ? 2 : 0);
  assert.ok(l.reading.topic && l.reading.lead && l.reading.opening && l.reading.rows.length>=2,l.id);
  assert.match(l.textbook.url,/^https:\/\/docs\.python\.org\/zh-cn\/3\.12\/.+\.html(?:#.+)?$/);
  assert.ok(model.includes(l.title) && model.includes(l.textbook.url));
  for (const id of l.studyRoute.requires) assert.ok(ids.slice(0,i).includes(id),`${l.id}: ${id}`);
  assert.ok(p.paragraphs.length >= 2 && p.paragraphs.every(text => text.trim()),l.id);
  assert.deepEqual(l.paragraphs.slice(0,l.concepts[0].end),p.paragraphs,l.id);
  assert.ok(l.reading.rows.every(([example,result]) => example.trim() && result.trim()),l.id);
  assert.equal(new Set(l.concepts.map(c=>c.title)).size,l.concepts.length);
  let from=0;
  for (const c of l.concepts) {
    assert.equal(c.start,from); assert.ok(c.end>from && c.definition===l.paragraphs[from]); from=c.end;
  }
  assert.equal(from,l.paragraphs.length);
  assert.ok(l.knowledgePoints.length>=4);
  for (const point of l.knowledgePoints) {
    assert.equal(knowledgeMatch(l,point.term).paragraph,point.paragraph);
    assert.ok(l.paragraphs[point.paragraph].includes(point.detail));
  }
  const routes = [...l.studyRoute.revisit.map(title=>[l.id,title]),...l.chapterRevisit];
  assert.equal(routes.length,l.theoryChecks.length);
  for (const [n,[id,title]] of routes.entries()) {
    const target = lessons[ids.indexOf(id)];
    assert.ok(target.chapter===l.chapter && target.concepts.some(c=>c.title===title),`${l.id} → ${id} ${title}`);
    const [,,choices,correct,why,code] = l.theoryChecks[n];
    assert.ok(why && choices[correct] && choices.every((_,j)=>l.choiceHints[n][j]));
    if (n>=l.studyRoute.revisit.length) {
      assert.ok(code); programs.push([l.id,'章末',code,choices[correct]+'\n']);
    }
  }
  for (const step of ['learn','practice','check','write']) {
    const ctx = courseCoachContext({courseId:'python',pointId:l.id,step,code:'',output:''});
    assert.equal(ctx.release,'3.12');
    assert.equal(ctx.editor,'main.py');
    assert.deepEqual(ctx.paragraphs,l.paragraphs);
    assert.deepEqual(ctx.readingIndex.flatMap(x => x.terms),l.knowledgePoints.map(x=>x.term));
    assert.deepEqual(ctx.sources,[l.textbook]);
    assert.equal(ctx.prior.length,l.studyRoute.requires.length);
    if (step==='practice') {
      assert.equal(ctx.example,l.guidedSource);
      assert.equal(ctx.experiment.source,p.source);
    }
    if (ctx.task) assert.ok(!('answer' in ctx.task) && !('hints' in ctx.task));
    assert.doesNotMatch(JSON.stringify(ctx),/Main\.java|"theoryChecks"|"answer"/);
  }
  const text = handout(course,l,lessons).join('\n\n');
  assert.doesNotMatch(text,/\b(?:undefined|Java|javac|JVM)\b|本课重点|独立推导|Main\.java/i);
  const opening = text.slice(0,text.indexOf('### ' + p.term));
  assert.ok(!opening.includes('````'),l.id);
  for (const [example,result] of l.reading.rows) {
    assert.ok(opening.replaceAll('`','').includes(`${example}：${result}`),l.id);
  }
  for (const part of p.paragraphs) assert.ok(text.replaceAll('`','').includes(part),l.id);
  assert.ok(text.includes(l.textbook.url) && text.includes(l.guidedSource) && text.includes(l.writing.answer));
  assert.ok(text.indexOf('## 独立应用') < text.indexOf('## 做完再对照'));
  for (const note of l.extendedReading) assert.ok(text.replaceAll('`','').includes(note),l.id);
  if (l.id==='python-16') assert.ok(text.includes('`__init__`'));
  if (l.id==='python-13') assert.ok(text.includes('`**options`'));
  assert.ok(l.bookLab.setup.includes('main.py') && p.before && p.before!==p.after);
  assert.equal(p.source.split(p.before).length,2,l.id);
  const alternate = p.source.replace(p.before,p.after);
  if (p.after.includes('\n')) assert.equal(l.bookLab.alternate,alternate);
  programs.push([l.id,'实验',l.bookLab.source,p.expected+'\n'],[l.id,'实验改动',alternate,p.changed+'\n'],
    [l.id,'示例',l.guidedSource,l.expectedOutput,l.exampleInput]);
  for (const t of [l.checks[0],l.writing]) assert.notEqual(t.answer.trim(),l.practice.answer.trim());
  for (const t of [l.practice,l.checks[0],l.writing]) programs.push([l.id,t.title,t.answer,t.target,t.stdin,t]);
}
assert.equal(programs.length,408);
// Optional full integration check, using a local Python interpreter rather
// than uploading examples. CI without Python still checks all material above.
const interpreter = process.env.PROGRAMMING_TEST_PYTHON;
if (interpreter) {
  // A broken exercise must actually fail or produce a different output before editing.
  for(const lesson of added) for(const exercise of [lesson.practice,lesson.checks[0]]) {
    const result = spawnSync(interpreter,['-I','-B','-X','utf8','-c',exercise.starter],{encoding:'utf8',input:exercise.stdin,timeout:5000});
    assert.ifError(result.error);
    assert.ok(result.status !== 0 || result.stdout.replace(/\r\n/g,'\n')!==exercise.target,lesson.id+' starter');
  }
  for (const [id,label,code,expected,input,task] of programs) {
    const result = spawnSync(interpreter,['-I','-B','-X','utf8','-c',code],{encoding:'utf8',input:input||'',timeout:10000});
    const context = `${id} ${label}`;
    assert.equal(result.status,0,context+': '+(result.error||result.stderr));
    const output = result.stdout.replace(/\r\n/g,'\n');
    assert.equal(output,expected,context);
    if (task?.requirements) assert.ok(gradeProgramming('python',code,{ok:true,output},task).passed,context);
  }
}
console.log(`Python: ${lessons.length} handouts, 12 chapter reviews${interpreter ? ', '+programs.length+' programs executed' : ' (structure only)'}.`);
