import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
import {studentWorkspaceApi} from './student-workspace.mjs';
import {courses} from '../dist/workspace-course-data.js';
import {parseStudyJSON,runStudy} from './workspace-study.mjs';
import {moneyCents,websiteURL,focusRemaining,weekNumber,monthDates,weekDates,classesOnDate} from '../dist/student-tools.js';
assert.deepEqual(weekDates('2026-11-01'),['2026-10-26','2026-10-27','2026-10-28','2026-10-29','2026-10-30','2026-10-31','2026-11-01']);assert.equal(monthDates('2028-02').length,42);assert.ok(monthDates('2028-02').includes('2028-02-29'));assert.equal(monthDates('2027-01')[0],'2026-12-28');
const schedule={termStart:'2026-11-02',classes:[{weekday:1,start:'08:00',parity:'odd',name:'单周课'},{weekday:1,start:'10:00',parity:'even',name:'双周课'}]};assert.deepEqual(classesOnDate(schedule,'2026-11-02').map(x=>x.name),['单周课']);assert.deepEqual(classesOnDate(schedule,'2026-11-09').map(x=>x.name),['双周课']);assert.deepEqual(classesOnDate(schedule,'2026-10-26'),[]);
assert.deepEqual(parseStudyJSON('{"example":{"conclusion":"75元"],"items":[]}'),{example:{conclusion:'75元'},items:[]});assert.throws(()=>parseStudyJSON('{"unfinished":'));assert.equal(parseStudyJSON('{"text":"保留原文[1}不改"}').text,'保留原文[1}不改');
assert.equal(moneyCents('0.10')+moneyCents('0.20'),30);assert.throws(()=>moneyCents('1.001'));assert.throws(()=>moneyCents('-1'));assert.throws(()=>websiteURL('javascript:alert(1)'));assert.throws(()=>websiteURL('https://name:password@example.com'));assert.equal(websiteURL('example.com'),'https://example.com/');assert.equal(focusRemaining({endsAt:10000,remaining:1500},3500),7);assert.equal(focusRemaining({endsAt:null,remaining:35}),35);assert.equal(weekNumber('2026-09-07','2026-09-14'),2);
const fixture={...courses.consumption,application:{title:'比较一次真实选择',scenario:'预算有限，要在两个方案中取舍。',prompt:'列出可行方案并说明放弃什么。',checkpoints:['核对资源限制','比较最佳替代方案']}};let attempts=0;
const repaired=await runStudy({LESSON_API_KEY:'isolated-fixture-only'},'course',{target:'比例与复合运算',trail:[]},{complete:async()=>({reply:JSON.stringify(++attempts===1?{...fixture,units:fixture.units.slice(0,1)}:fixture)})});assert.equal(attempts,2);assert.equal(repaired.units.length,3);
const png='data:image/png;base64,'+Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),Buffer.alloc(20)]).toString('base64');let recognitionCalls=0;
const recognized=await runStudy({LESSON_API_KEY:'isolated-test-key'},'recognize',{image:png},{complete:async()=>({reply:JSON.stringify(++recognitionCalls===1?{text:'题目200元打八折',warnings:[{}]}:{text:'题目200元打八折',warnings:[]})})});assert.equal(recognitionCalls,2);assert.equal(recognized.requiresConfirmation,true);assert.match(recognized.text,/200/);
const sqlite=new DatabaseSync(':memory:');sqlite.exec('CREATE TABLE users(id TEXT PRIMARY KEY);INSERT INTO users(id) VALUES (\'one\'),(\'two\');');sqlite.exec(await readFile('drizzle/0006_student_workspace.sql','utf8'));
const db={prepare(sql){return {bind(...values){return {async first(){return sqlite.prepare(sql).get(...values)||null;},async run(){return {meta:{changes:sqlite.prepare(sql).run(...values).changes}};}};}};}};
const url=new URL('https://study.example/api/workspace/state'),get=user=>studentWorkspaceApi(new Request(url),{DB:db},{id:user},url,null),put=(user,version,data)=>studentWorkspaceApi(new Request(url,{method:'PUT'}),{DB:db},{id:user},url,{version,data});
try{
  assert.deepEqual(await(await get('one')).json(),{data:null,version:0});
  assert.equal((await(await put('one',0,{tools:{todos:[{title:'只属于一号账号'}]}})).json()).version,1);assert.equal((await(await get('two')).json()).data,null);
  await assert.rejects(put('one',0,{tools:{todos:[]}}),error=>error.status===409);assert.equal((await(await get('one')).json()).data.tools.todos[0].title,'只属于一号账号');
  assert.equal((await(await put('one',1,{tools:{entries:[{cents:30}]}})).json()).version,2);await assert.rejects(put('one',1,{tools:{}}),error=>error.status===409);await assert.rejects(put('two',9,{tools:{}}),error=>error.status===409);
  await assert.rejects(put('two',0,{photo:'data:image/png;base64,not-persisted'}),error=>error.status===413);
  console.log('Workspace: account isolation, CAS conflicts, no raw-photo persistence, task URL safety, integer money, focus clocks and term weeks passed.');
}finally{sqlite.close();}
