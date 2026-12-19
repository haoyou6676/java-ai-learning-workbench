import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {programmingCourses} from '../dist/programming-courses.js';
const {chromium}=await import(pathToFileURL(process.env.PROGRAMMING_TEST_PLAYWRIGHT||'C:/Users/lenovo/AppData/Local/npm-cache/_npx/cbf1b8a072280925/node_modules/playwright/index.mjs'));
const course=programmingCourses.find(c=>c.id==='html');
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--no-proxy-server']});
let references=0;
try{
 const context=await browser.newContext();
 // The authored media files are local exercises, not supplied production resources.
 await context.route('**/*',route=>route.abort());
 const page=await context.newPage();
 let fixture='';
 const fixtureUrl='http://127.0.0.1:4175/html-teaching-fixture';
 await page.route(fixtureUrl,route=>route.fulfill({contentType:'text/html; charset=utf-8',body:fixture}));
 const render=async source=>{fixture=source;await page.goto(fixtureUrl,{waitUntil:'domcontentloaded'});};
 const load=async id=>render(course.lessons.find(l=>l.id===id).guidedSource);
 for(const lesson of course.lessons){
  for(const source of [lesson.guidedSource,lesson.practice.answer,lesson.checks[0].answer,lesson.writing.answer]){
   await render(source);
   const state=await page.evaluate(()=>({
    mode:document.compatMode,lang:document.documentElement.lang,title:document.title,
    ids:[...document.querySelectorAll('[id]')].map(e=>e.id),
    brokenLabels:[...document.querySelectorAll('label[for]')].filter(e=>!e.control).map(e=>e.htmlFor),
    brokenDescriptions:[...document.querySelectorAll('[aria-describedby],[aria-labelledby]')].flatMap(e=>[e.getAttribute('aria-describedby'),e.getAttribute('aria-labelledby')].filter(Boolean).flatMap(s=>s.split(/\s+/)).filter(id=>!document.getElementById(id)))
   }));
   assert.equal(state.mode,'CSS1Compat',lesson.id);
   assert.equal(state.lang,'zh-CN',lesson.id);
   assert.ok(state.title,lesson.id+' title');
   assert.equal(new Set(state.ids).size,state.ids.length,lesson.id+' unique IDs');
   assert.deepEqual(state.brokenLabels,[],lesson.id+' label association');
   assert.deepEqual(state.brokenDescriptions,[],lesson.id+' description association');
   references++;
  }
 }
 await load('html-7');
 await page.locator('label[for="topic"]').click();
 assert.equal(await page.evaluate(()=>document.activeElement.id),'topic');
 assert.equal(await page.evaluate(()=>new FormData(document.querySelector('form')).get('q')),'HTML');
 await load('html-8');
 for(const [value,valid]of [['',false],['0',false],['1',true],['180',true],['181',false],['1.5',false]]){
  await page.locator('#minutes').fill(value);
  assert.equal(await page.locator('#minutes').evaluate(e=>e.checkValidity()),valid,'number '+value);
 }
 await load('html-37');
 assert.equal(await page.evaluate(()=>new FormData(document.querySelector('form')).get('pace')),'slow');
 await page.locator('#fast').check();
 assert.equal(await page.evaluate(()=>new FormData(document.querySelector('form')).get('pace')),'fast');
 await load('html-38');
 assert.equal(await page.locator('#goal').inputValue(),'完成个人首页');
 await page.locator('#tool').fill('自选工具');
 assert.equal(await page.locator('#tool').evaluate(e=>e.checkValidity()),true,'datalist is a suggestion');
 await load('html-41');
 const fields=await page.evaluate(()=>Object.fromEntries(new FormData(document.querySelector('form'))));
 assert.equal(fields.nickname,'阿宁');assert.equal(fields.oldCourse,undefined);assert.equal(fields.version,'1');
 await load('html-43');
 await page.locator('#goal').fill('修改后的值');
 await page.evaluate(()=>document.querySelector('form').reset());
 assert.equal(await page.locator('#goal').inputValue(),'完成首页');
 await load('html-9');
 assert.equal(await page.locator('details').evaluate(e=>e.open),false);
 await page.locator('summary').click();
 assert.equal(await page.locator('details').evaluate(e=>e.open),true);
 await page.keyboard.press('Enter');
 assert.equal(await page.locator('details').evaluate(e=>e.open),false);
 await load('html-49');
 assert.equal(await page.locator('dialog').evaluate(e=>e.matches(':modal')),false);
 await page.locator('dialog button').click();
 assert.equal(await page.locator('dialog').evaluate(e=>e.open),false);
 await page.locator('dialog').evaluate(e=>e.showModal());
 assert.equal(await page.locator('dialog').evaluate(e=>e.matches(':modal')),true);
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('dialog').evaluate(e=>e.open),false);
 await load('html-50');
 await page.locator('[popovertarget]').click();
 assert.equal(await page.locator('#meaning').evaluate(e=>e.matches(':popover-open')),true);
 await page.locator('h1').click();
 assert.equal(await page.locator('#meaning').evaluate(e=>e.matches(':popover-open')),false);
 await load('html-51');
 assert.equal(await page.locator('ul>li').count(),1,'template remains inert');
 await load('html-55');
 assert.equal(await page.locator('script').count(),0,'encoded example must stay text');
 assert.match(await page.locator('pre code').textContent(),/<script>/);
 console.log(JSON.stringify({lessons:course.lessons.length,references,nativeInteractions:'labels, constraints, form data, reset, details, dialog, popover, template and encoded source passed'}));
}finally{await browser.close();}
