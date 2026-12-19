import assert from 'node:assert/strict';
import {journey} from './dist/sql-journey.js';
import {programmingCourses} from './dist/programming-courses.js';
import {sqlLessons} from './dist/sql-study.js';
import {sqlProgram} from './dist/programming-runner.js';
import {spawnSync} from 'node:child_process';
const course=programmingCourses.find(c=>c.id==='sql'); const lessons=sqlLessons(course); assert.equal(journey.size,61); assert.equal(lessons.length,61);
const py=process.env.PROGRAMMING_TEST_PYTHON || 'python';
for (const [i,l] of lessons.entries()) { const id=l.id, p=journey.get(id); assert.ok(p && p.answer.includes('-- 当前结果')); assert.ok(p.answer.length<16000); assert.ok(p.target.trim()); const r=spawnSync(py,['-I','-X','utf8','-'],{input:sqlProgram(p.answer,{project:true}),encoding:'utf8',timeout:5000}); assert.equal(r.status,0,`${id}: ${r.stderr}`); assert.equal(r.stdout.replaceAll('\r\n','\n').trimEnd(),p.target.trimEnd(),id); }
console.log('SQL journey: 61 cumulative project steps run and match their targets.');
