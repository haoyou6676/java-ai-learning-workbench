import assert from 'node:assert/strict';
import { lessons, chapters, stages, reviewGameTask, lessonMarkdown } from './dist/game-course.js';
import { lessons as javaLessons } from './dist/curriculum.js';
import { editorKeyEdit } from './dist/editor.js';

assert.equal(stages.length, 6);
assert.equal(chapters.length, 6);
assert.equal(lessons.length, 24);
assert.deepEqual(lessons.map(l => l.id), Array.from({ length: 24 }, (_, i) => 'G' + String(i + 1).padStart(2, '0')));
assert.ok(stages.every((_, i) => lessons.filter(l => l.stage === i + 1).length === 4));
const gameIds = new Set(lessons.map(l => l.id)), javaIds = new Set(javaLessons.map(l => l.id));
for (const lesson of lessons) {
  assert.ok(lesson.paragraphs.length >= 3 && lesson.paragraphs.length <= 5, lesson.id);
  assert.ok(lesson.paragraphs.every(p => p.length > 8 && p.length <= 100), lesson.id + '/concise');
  assert.ok(lesson.terms.length >= 3 && lesson.terms.every(t => t.length === 2 && t[1].length > 10));
  assert.ok(lesson.example && lesson.exampleNote && lesson.objective && lesson.ai && lesson.deliverable);
  assert.equal(lesson.quiz.choices.length, 3);
  assert.ok(Number.isInteger(lesson.quiz.answer) && lesson.quiz.answer >= 0 && lesson.quiz.answer < 3);
  assert.ok(lesson.lab.steps.length >= 4 && lesson.lab.verify);
  assert.ok(lesson.sources.length > 0);
  for (const source of lesson.sources) assert.equal(new URL(source.url).protocol, 'https:');
  for (const prior of lesson.prerequisites || []) {
    const params = new URLSearchParams(prior.href.slice(1));
    assert.ok(prior.href.startsWith('#') && (params.get('course') === 'game' ? gameIds : javaIds).has(params.get('lesson')), lesson.id + '/prerequisite ' + prior.href);
  }
  assert.equal(lesson.writing.starter, '', lesson.id + '/blank writing');
  assert.notEqual(lesson.practice.answer, lesson.checks[0].answer, lesson.id + '/different practice and repair');
  assert.notEqual(lesson.checks[0].answer, lesson.writing.answer, lesson.id + '/transfer task');
  for (const task of [lesson.practice, lesson.checks[0], lesson.writing]) {
    assert.ok(['gdscript', 'markdown', 'json', 'text'].includes(task.format));
    assert.ok(['local', 'review'].includes(task.validation));
    assert.ok(task.title && task.description && task.answer && task.explanation);
    assert.equal(task.hints.length, 3);
    assert.equal(task.rubric.length, 3);
    assert.ok(task.hints.every(h => h.length > 5) && task.rubric.every(r => r.length > 8));
    assert.equal(reviewGameTask(task, { code: '', review: [] }).passed, false);
    const submission = { code: task.answer, assisted: false, probe: task.probe?.answer,
      review: task.rubric.map(() => ({ met: true, evidence: 'Fixture: a student-supplied observation, not engine execution.' })) };
    assert.equal(reviewGameTask(task, submission).passed, true, lesson.id + '/' + task.title);
    assert.equal(reviewGameTask(task, { ...submission, code: task.starter }).passed, false);
    assert.equal(reviewGameTask(task, { ...submission, review: submission.review.map(() => ({ met: true, evidence: ' ' })) }).passed, false);
    assert.equal(reviewGameTask(task, { ...submission, review: submission.review.map(() => ({ met: false, evidence: 'not yet tested' })) }).passed, false);
    assert.equal(reviewGameTask(task, { ...submission, assisted: true }).status, 'with-help');
    if (task.probe) {
      assert.equal(task.probe.choices.length, 3);
      assert.equal(reviewGameTask(task, { ...submission, probe: (task.probe.answer + 1) % 3 }).passed, false);
    }
  }
  const markdown = lessonMarkdown(lesson);
  assert.ok(markdown.includes(lesson.quiz.question) && markdown.includes(lesson.quiz.explanation));
  assert.match(markdown, /## 看例子/);
  assert.match(markdown, /自己改/);
  assert.match(markdown, /## 独立应用/);
  assert.match(markdown, /没有执行 Godot/);
}
const task = lessons[0].writing;
assert.equal(reviewGameTask(task, { code: '范围 验收 开始 失败 重开 AI 实际证据', review: [] }).passed, false, 'keywords do not grade design');
for (const code of ['func _ready():', '    if hp <= 0: # failure boundary']) {
  const edit = editorKeyEdit(code, code.length, code.length, 'Enter', 'gdscript');
  assert.equal(edit.text, '\n' + (/^ */.exec(code)[0]) + '    ');
}
const printCode = '    print("你好：")';
assert.equal(editorKeyEdit(printCode, printCode.length, printCode.length, 'Enter', 'gdscript').text, '\n    ');
console.log('通过：六阶段24课/72项练习、短讲解与词典、有效先修深链、不同修复与空白手写、量规和证据缺失检查、概念推演及GDScript缩进。未执行Godot。');
