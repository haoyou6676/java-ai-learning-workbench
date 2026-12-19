import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {programmingCourses} from '../dist/programming-courses.js';
const {chromium}=await import(pathToFileURL(process.env.PROGRAMMING_TEST_PLAYWRIGHT||'C:/Users/lenovo/AppData/Local/npm-cache/_npx/cbf1b8a072280925/node_modules/playwright/index.mjs'));
const course=programmingCourses.find(c=>c.id==='css');
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--no-proxy-server']});
let references=0;
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
 await page.route('**/*',route=>route.abort());
 const load=async(id,source)=>{
  const lesson=course.lessons.find(l=>l.id===id);
  await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body>'+lesson.previewHtml+'</body></html>',{waitUntil:'domcontentloaded'});
  await page.addStyleTag({content:source||lesson.guidedSource});
 };
 const computed=(selector,property)=>page.locator(selector).first().evaluate((e,p)=>getComputedStyle(e)[p],property);
 const rules=()=>page.evaluate(()=>[...document.styleSheets].flatMap(s=>[...s.cssRules].map(r=>r.cssText)));
 for(const lesson of course.lessons){
  await load(lesson.id,lesson.example);const original=await rules();
  assert.ok(original.length,lesson.id+' parsed rules');
  await load(lesson.id);assert.deepEqual(await rules(),original,lesson.id+' comments preserve CSS rules');
  references++;
  for(const task of [lesson.practice,lesson.checks[0],lesson.writing]){
   await load(lesson.id,task.answer);assert.ok((await rules()).length,lesson.id+' task stylesheet');references++;
  }
 }
 await load('css-1');assert.equal(await computed('.title','color'),'rgb(29, 107, 85)');
 await load('css-24');assert.equal(await computed('.title','color'),'rgb(37, 76, 120)');
 await load('css-26');assert.equal(await computed('.title','color'),'rgb(29, 107, 85)');
 await load('css-27');assert.equal(await computed('.card','paddingLeft'),'16px');
 await load('css-2');
 assert.equal(await computed('.card','boxSizing'),'border-box');
 assert.equal(await page.locator('.card').first().evaluate(e=>e.getBoundingClientRect().width),220);
 await load('css-32');assert.equal(await computed('.ratio-box','height'),'120px');
 await load('css-44');
 assert.equal(await computed('.cards','flexDirection'),'column');
 assert.equal(await computed('.cards','justifyContent'),'space-between');
 await load('css-50');
 const nonemptyTracks=async()=>Number((await computed('.cards','gridTemplateColumns')).split(' ').filter(s=>parseFloat(s)>0).length);
 assert.equal(await nonemptyTracks(),3,'auto-fit collapses the empty track');
 await page.addStyleTag({content:'.cards{grid-template-columns:repeat(auto-fill,minmax(100px,1fr));}'});
 assert.equal(await nonemptyTracks(),4,'auto-fill keeps the available empty track');
 await load('css-9');
 const before=await page.locator('.marker').evaluate(e=>e.getBoundingClientRect().top);
 await page.locator('.stage').evaluate(e=>{e.scrollTop=150;});
 const marker=await page.locator('.marker').evaluate(e=>e.getBoundingClientRect().top),stage=await page.locator('.stage').evaluate(e=>e.getBoundingClientRect().top);
 assert.ok(marker<before&&Math.abs(marker-stage)<=2,'sticky follows the local scroll threshold');
 for(const [width,columns]of [[599,1],[600,1],[601,3]]){
  await page.setViewportSize({width,height:900});await load('css-6');
  assert.equal((await computed('.cards','gridTemplateColumns')).split(' ').length,columns,'inclusive breakpoint '+width);
 }
 await page.setViewportSize({width:900,height:900});await load('css-62');
 assert.equal((await computed('.cards','gridTemplateColumns')).split(' ').length,2);
 await page.addStyleTag({content:'.page{width:400px;}'});
 assert.equal((await computed('.cards','gridTemplateColumns')).split(' ').length,1,'container query responds without viewport change');
 await load('css-10');assert.equal(await computed('.action','transitionDuration'),'0s','reduced motion');
 await page.emulateMedia({reducedMotion:'no-preference'});
 assert.equal(await computed('.action','transitionDuration'),'0.18s');
 await load('css-8');await page.locator('.action').focus();
 assert.equal(await computed('.action','outlineWidth'),'3px','keyboard focus remains visible');
 for(const id of ['css-13','css-69','css-70','css-71','css-72']){
  for(const width of [320,768,1440]){
   await page.setViewportSize({width,height:900});await load(id);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,id+' overflow at '+width);
  }
 }
 console.log(JSON.stringify({lessons:course.lessons.length,references,computedChecks:'cascade, layers, box model, sizing, flex, grid, sticky, breakpoints, container queries, reduced motion, focus and responsive projects passed'}));
}finally{await browser.close();}
