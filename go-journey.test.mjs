import assert from 'node:assert/strict';
import {programmingCourses} from './dist/programming-courses.js';
import {goLessons} from './dist/go-study.js';
import {journey,projectLessonIds} from './dist/go-journey.js';
import {keepsake} from './dist/go-keepsake.js';
const course=programmingCourses.find(c=>c.id==='go');
const lessons=goLessons(course);
assert.equal(lessons.length,73);
assert.equal(journey.size,73);
assert.deepEqual(projectLessonIds,lessons.map(l=>l.id));
let previous='';
for (const lesson of lessons) {
  const step=journey.get(lesson.id);
  assert.ok(step.answer.length>previous.length);
  assert.ok(step.answer.includes(`// 第 ${lessons.indexOf(lesson)+1} 课：`));
  assert.equal(step.track,'journey');
  previous=step.answer;
}
const final=journey.get(lessons.at(-1).id).answer;
for (const token of ['type Session','type Store','ServeHTTP','http.NewServeMux','sync.Mutex','json.NewDecoder']) assert.ok(final.includes(token),token);
const result=keepsake(lessons,lessons.map(()=>({phases:{}})));
assert.match(result.name,/Go学习记录服务/);
const zipText = new TextDecoder().decode(new Uint8Array(await result.blob.arrayBuffer()));
for (const name of ['README.txt','go.mod','main.go']) assert.ok(zipText.includes(name),name);
console.log('Go journey: 73 cumulative versions and keepsake package verified.');

