import assert from 'node:assert/strict';
import {writeFileSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {programmingCourses} from '../dist/programming-courses.js';
const id=process.argv[2]||'react';
assert.ok(['react','vue'].includes(id),'choose react or vue');
const course=programmingCourses.find(c=>c.id===id);
const runtime=resolve(process.env.PROGRAMMING_TEST_FRAMEWORK_RUNTIME||('output/'+(id==='react'?'react-runtime-20261113':'vue-runtime-20261114')));
const extension=id==='react'?'jsx':'vue',folder=join(runtime,'src',...(id==='react'?['cases']:[]));
for(const lesson of course.lessons){
 for(const [name,source]of lesson.supportFiles||[]){assert.match(name,/^src\/(components|pages|stores|composables)\/|^src\/(main|router|summary)\.js$|^tests\//);writeFileSync(join(runtime,name),source);}
 for(const [kind,source]of [['example',lesson.guidedSource],['practice',lesson.practice.answer],['check',lesson.checks[0].answer],['write',lesson.writing.answer],['wrong',lesson.checks[0].starter]])writeFileSync(join(folder,lesson.id+'-teaching-'+kind+'.'+extension),source);
}
const {createServer}=await import(pathToFileURL(join(runtime,'node_modules/vite/dist/node/index.js')));
const {chromium}=await import(pathToFileURL(process.env.PROGRAMMING_TEST_PLAYWRIGHT||'C:/Users/lenovo/AppData/Local/npm-cache/_npx/cbf1b8a072280925/node_modules/playwright/index.mjs'));
const server=await createServer({root:runtime,configFile:join(runtime,'vite.config.js'),server:{host:'127.0.0.1',port:0},logLevel:'error'});
let browser,references=0;
try{
 await server.listen();const base='http://127.0.0.1:'+server.httpServer.address().port;
 browser=await chromium.launch({channel:'msedge',headless:true,args:['--no-proxy-server']});
 const context=await browser.newContext();
 await context.addInitScript(()=>{
  if(!sessionStorage.getItem('teaching-check')){localStorage.clear();sessionStorage.setItem('teaching-check','1');}
  const start=window.setInterval,stop=window.clearInterval;window.__lessonIntervals=new Set();
  window.setInterval=(...args)=>{const timer=start(...args);window.__lessonIntervals.add(timer);return timer;};
  window.clearInterval=timer=>{window.__lessonIntervals.delete(timer);return stop(timer);};
 });
 const page=await context.newPage();
 const load=async(number,kind='example')=>{
  await page.goto(base+'/harness.html?case='+id+'-'+number+'-teaching-'+kind,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.__caseMounted,{timeout:10000});
  assert.equal(await page.evaluate(()=>window.__caseError),'',id+'-'+number+'/'+kind);
 };
 for(const lesson of course.lessons){
  for(const kind of ['example','practice','check','write']){
   await load(lesson.id.slice(id.length+1),kind);
   assert.ok((await page.locator(id==='react'?'#root':'#app').innerText()).trim(),lesson.id+'/'+kind+' visible content');
   references++;
  }
  if(references%40===0)console.log(id+': mounted '+references+' reference components');
 }
 if(id==='react'){
  await load(4);await page.getByRole('button').click();await page.getByRole('button').click();await assertText(page,'button','完成4次');
  await load(22);await page.getByRole('button').click();await assertText(page,'main','当前:1');await assertText(page,'main','点击前:0');
  await load(3);await page.getByRole('textbox',{name:'变量笔记'}).fill('自己的变量笔记');await page.getByRole('button',{name:'换序'}).click();assert.equal(await page.getByRole('textbox',{name:'变量笔记'}).inputValue(),'自己的变量笔记');
  await load(24);await page.getByRole('button',{name:'A:0',exact:true}).click();await assertText(page,'main','A:1');await assertText(page,'main','B:0');
  await load(5);await page.getByLabel('目标',{exact:true}).fill('读懂异步');await assertText(page,'main','当前:读懂异步');
  await load(27);await page.getByRole('spinbutton').fill('0');await assertText(page,'main','请输入1到120的整数');await page.getByRole('spinbutton').fill('120');await assertText(page,'main','有效:120');
  await load(26);await page.getByRole('button').click();await assertText(page,'form','请写一个具体目标');await page.getByLabel('目标').fill('  写清一个函数  ');await page.getByRole('button').click();await assertText(page,'form','本页已记录:写清一个函数');
  await load(29);await page.getByLabel('目标').fill('临时改动');await page.getByRole('button',{name:'恢复初始'}).click();assert.equal(await page.getByLabel('目标').inputValue(),'完成首页');
  await load(33);await page.getByRole('button').click();await assertText(page,'main','5分钟/3天');await assertText(page,'h1','阿宁');
  await load(36);await page.getByRole('textbox').fill('本课草稿');await page.getByRole('button').click();assert.equal(await page.getByRole('textbox').inputValue(),'');
  await load(38);await page.getByRole('button',{name:'内部加一'}).click();await assertText(page,'p','已读取:0');await page.getByRole('button',{name:'读取次数'}).click();await assertText(page,'p','已读取:1');
  await load(39);await page.getByRole('textbox').fill('状态');await page.waitForFunction(()=>document.title==='课程:状态');await page.evaluate(()=>window.__caseRoot.unmount());assert.equal(await page.title(),'React 学习实验');
  await load(9);const timers=await page.evaluate(()=>window.__lessonIntervals.size);assert.ok(timers>=1);await page.evaluate(()=>window.__caseRoot.unmount());assert.equal(await page.evaluate(()=>window.__lessonIntervals.size),timers-1,'StrictMode clears its interval without removing Vite timers');
  await load(42);await page.getByRole('combobox').selectOption('http-error');await assertText(page,'[role=status]','HTTP 500');await page.getByRole('combobox').selectOption('bad-data');await assertText(page,'[role=status]','课程数据格式不符');await page.getByRole('combobox').selectOption('ok');await assertText(page,'[role=status]','React');
  await load(43);await page.getByRole('button',{name:'选CSS'}).click();await assertText(page,'p','CSS');await page.waitForTimeout(250);await assertText(page,'p','CSS');
  await load(45);await page.getByRole('combobox').selectOption('empty');await assertText(page,'main','没有课程');await page.getByRole('combobox').selectOption('http-error');await assertText(page,'main','读取失败，可重试');await page.getByRole('combobox').selectOption('ok');await assertText(page,'li','HTML');
  await load(46);await page.getByRole('button').click();assert.equal(await page.getByRole('button').isDisabled(),true);await assertText(page,'[role=status]','模拟接口已确认');assert.equal(await page.getByRole('button').isEnabled(),true);
  await load(48);await page.getByRole('button').click();await assertText(page,'p','主题:dark');
  await load(12);await page.getByRole('button',{name:'A:0',exact:true}).click();await assertText(page,'main','A:1');await assertText(page,'main','B:0');
  await load(51);await page.getByRole('button',{name:'增加',exact:true}).click();await page.getByRole('button',{name:'隐藏',exact:true}).click();await page.getByRole('button',{name:'显示',exact:true}).click();await assertText(page,'p','1');
  await load(56);await page.getByRole('textbox').fill('完整验证');await page.getByRole('button').click();await assertText(page,'[role=status]','实验已确认:完整验证');
  await load(58);await page.getByRole('checkbox').check();await page.getByRole('button').click();await assertText(page,'[role=status]','实验失败，已回退');await assertText(page,'button','支持:0');
  await load(59);assert.equal(await page.locator('input').evaluateAll(a=>new Set(a.map(x=>x.id)).size),2);
  await load(60);await page.getByRole('button',{name:'打开说明'}).click();assert.equal(await page.locator('body>aside').count(),1);await page.getByRole('button',{name:'关闭说明'}).click();assert.equal(await page.locator('body>aside').count(),0);
  await load(61);await page.getByRole('button',{name:'模拟故障'}).click();await assertText(page,'[role=alert]','讲解区域暂时出错');await page.getByRole('button',{name:'恢复',exact:true}).click();await assertText(page,'main','正常讲解内容');
  await load(62);await page.getByRole('link',{name:'笔记'}).click();await assertText(page,'p','我的笔记');
  await load(63);await page.getByRole('button').click();await assertText(page,'h2','按需加载的讲解细节');
  await load(65);assert.equal(await page.locator('#root b').count(),0);await assertText(page,'p','<b>学习笔记</b>');
  await load(66);await page.getByLabel('新任务').fill('写独立作品');await page.getByRole('button',{name:'添加任务'}).click();await assertText(page,'main','完成1/3');await page.getByRole('button',{name:'待做',exact:true}).click();await assertText(page,'li','写独立作品');await page.getByRole('button',{name:'全部',exact:true}).click();assert.equal(await page.locator('li').count(),3);
  // A valid JSON error body must not become a blank successful search.
  await page.route('**/api/lesson?**',route=>route.fulfill({status:500,contentType:'application/json',body:'{"error":"fixture failure"}'}));
  await load(44);await assertText(page,'p','HTTP 500');
  await page.unroute('**/api/lesson?**');
  await page.route('**/api/lesson?**',route=>route.fulfill({status:200,contentType:'application/json',body:'null'}));
  await load(42);await assertText(page,'[role=status]','课程数据格式不符');
  await load(44);await assertText(page,'p','课程数据格式不符');
  await load(4,'wrong');await page.getByRole('button').click();await assertText(page,'button','完成1次');
  await load(3,'wrong');await page.getByRole('textbox',{name:'变量笔记'}).fill('属于变量的草稿');await page.getByRole('button',{name:'换序'}).click();assert.notEqual(await page.getByRole('textbox',{name:'变量笔记'}).inputValue(),'属于变量的草稿','the faulty key must demonstrate state mismatch');
 }else{
  await load(1);await page.getByRole('button').click();await page.getByRole('button').click();await assertText(page,'button','完成2课');
  await load(2);assert.equal(await page.getByRole('button',{name:'开始练习'}).isEnabled(),true);await page.getByRole('button',{name:'切换锁定'}).click();assert.equal(await page.getByRole('button',{name:'开始练习'}).isDisabled(),true);
  await load(14);await page.getByRole('button').click();assert.equal(await page.getByRole('button').evaluate(e=>e.classList.contains('ready')),true);
  await load(17);await page.getByRole('button').click();await assertText(page,'#app','原计划:5');await assertText(page,'button','解构后:5');
  await load(3);await page.getByRole('button').click();await assertText(page,'p','已完成2课');
  await load(19);await page.getByRole('button').click();await assertText(page,'#app','已读:次数:1');
  await load(4);await page.getByRole('button').click();assert.equal(await page.locator('[data-if]').count(),0);assert.equal(await page.locator('[data-show]').count(),1);assert.equal(await page.locator('[data-show]').isVisible(),false);
  await load(5);await page.getByRole('textbox',{name:'变量笔记'}).fill('自己的变量笔记');await page.getByRole('button',{name:'换序'}).click();assert.equal(await page.getByRole('textbox',{name:'变量笔记'}).inputValue(),'自己的变量笔记');
  await load(20);await page.getByRole('textbox').fill('不存在');await assertText(page,'#app','没有匹配课程');await page.getByRole('textbox').fill('');assert.equal(await page.locator('li').count(),2);
  await load(21);await page.getByRole('button',{name:'添加',exact:true}).click();await assertText(page,'p','共0项');await page.getByRole('textbox').fill('独立任务');await page.getByRole('button',{name:'添加',exact:true}).click();await assertText(page,'p','共1项');await page.getByRole('button',{name:'删除'}).click();await assertText(page,'p','共0项');
  await load(6);await page.getByRole('button').click();await assertText(page,'[role=status]','请填写目标');await page.getByRole('textbox').fill('  理解组件  ');await page.getByRole('button').click();await assertText(page,'[role=status]','本页记录:理解组件');
  await load(24);await page.getByRole('spinbutton').fill('0');await assertText(page,'p','请输入1到120的整数');await page.getByRole('spinbutton').fill('120');await assertText(page,'p','有效:120');
  await load(25);await page.getByRole('textbox').fill('父子同步');await assertText(page,'p','父级:父子同步');await page.getByRole('button',{name:'重置'}).click();assert.equal(await page.getByRole('textbox').inputValue(),'');
  await load(8);await page.getByRole('button',{name:'完成HTML'}).click();await assertText(page,'#app','已完成:HTML');
  await load(26);await page.getByRole('button',{name:'确认课程'}).click();await assertText(page,'p','确认1次');await page.getByRole('button',{name:'切换锁定'}).click();assert.equal(await page.getByRole('button',{name:'确认课程'}).isDisabled(),true);
  await load(9);await page.getByRole('textbox').fill('旧');await page.getByRole('textbox').fill('最新关键词');await assertText(page,'[role=status]','延迟结果:最新关键词');
  await load(29);await page.getByRole('textbox').fill('清理检查');await page.waitForFunction(()=>document.title==='课程:清理检查');await page.evaluate(()=>window.__caseRoot.unmount());assert.equal(await page.title(),'Vue runtime check');
  await load(30);await page.getByRole('button',{name:'改名字'}).click();await assertText(page,'#app','尚无变化');await page.getByRole('button',{name:'加5分钟'}).click();await assertText(page,'#app','0→5');
  await load(10);const timers=await page.evaluate(()=>window.__lessonIntervals.size);await page.evaluate(()=>window.__caseRoot.unmount());assert.equal(await page.evaluate(()=>window.__lessonIntervals.size),timers-1);
  await load(31);await page.getByRole('button').click();assert.equal(await page.getByRole('textbox').evaluate(e=>document.activeElement===e),true);
  await load(32);await page.getByRole('button').click();await assertText(page,'[role=status]','Vue');assert.equal(await page.getByRole('button').isEnabled(),true);
  await load(33);for(const [mode,text]of [['empty','没有课程'],['http-error','HTTP 500'],['bad-data','课程格式不符'],['ok','读取完成']]){await page.getByRole('combobox').selectOption(mode);await page.getByRole('button',{name:'读取',exact:true}).click();await assertText(page,'[role=status]',text);}
  await load(34);await page.getByRole('button',{name:'选CSS'}).click();await assertText(page,'[role=status]','CSS');await page.waitForTimeout(350);await assertText(page,'[role=status]','CSS');
  await load(35);await page.getByRole('textbox').fill('旧搜索');await page.getByRole('textbox').fill('当前搜索');await assertText(page,'[role=status]','当前搜索');
  await load(36);await page.getByRole('button').click();await assertText(page,'[role=status]','请填写目标');await page.getByRole('textbox').fill('检查提交');await page.getByRole('button').click();assert.equal(await page.getByRole('button').isDisabled(),true);await assertText(page,'[role=status]','模拟接口已确认');assert.equal(await page.getByRole('button').isEnabled(),true);
  await load(37);await page.getByRole('button',{name:'A:0',exact:true}).click();await assertText(page,'#app','A:1');await assertText(page,'#app','B:0');
  await load(38);await page.getByRole('textbox').fill('');await page.waitForFunction(()=>localStorage.getItem('xingkong-vue-practice-goal')==='');await page.reload();await page.waitForFunction(()=>window.__caseMounted);assert.equal(await page.getByRole('textbox').inputValue(),'','saved empty string must survive reload');
  await load(40);await page.getByRole('button').click();await assertText(page,'#app','解构:1');await assertText(page,'#app','原值:1');
  await load(41);await page.getByRole('button').click();await assertText(page,'[role=status]','共2课');await page.getByRole('combobox').selectOption('http-error');await page.getByRole('button').click();await assertText(page,'[role=status]','HTTP 500');assert.equal(await page.getByRole('button').isEnabled(),true);
  await load(43);await page.getByRole('link',{name:'选HTML'}).click();await assertText(page,'#app','当前参数:html');await page.getByRole('link',{name:'选CSS'}).click();await assertText(page,'#app','当前参数:css');await page.goBack();await assertText(page,'#app','当前参数:html');
  await load(44);await page.getByRole('textbox').fill('CSS');await assertText(page,'li','CSS');await page.waitForFunction(()=>location.hash.includes('q=CSS'));assert.equal(await page.locator('li').count(),1);
  await load(46);await page.getByRole('link',{name:'进入练习'}).click();await assertText(page,'[role=status]','请先准备');assert.ok(!page.url().includes('#/practice'));await page.getByRole('button',{name:'准备',exact:true}).click();await page.getByRole('link',{name:'进入练习'}).click();await page.waitForFunction(()=>location.hash==='#/practice');
  await load(47);await page.getByRole('button',{name:'页内:0',exact:true}).click();await page.getByRole('button',{name:'切换面板'}).click();await page.getByRole('button',{name:'切换面板'}).click();await assertText(page,'button','页内:1');
  await load(50);await page.getByRole('button',{name:'打开说明'}).click();assert.equal(await page.locator('body>aside').count(),1);await page.getByRole('button',{name:'关闭说明'}).click();assert.equal(await page.locator('body>aside').count(),0);
  await load(51);await page.getByRole('button').click();await assertText(page,'p','按需加载的课程细节');
  await load(52);await page.getByRole('button',{name:'模拟故障'}).click();await assertText(page,'[role=alert]','课程区域暂时出错');await page.getByRole('button',{name:'恢复',exact:true}).click();assert.equal(await page.locator('[role=alert]').count(),0);
  await load(53);await page.getByRole('textbox').focus();assert.equal(await page.getByRole('textbox').evaluate(e=>e.selectionEnd-e.selectionStart),await page.getByRole('textbox').evaluate(e=>e.value.length));
  await load(55);assert.equal(await page.locator('#app b').count(),0);await assertText(page,'[role=status]','<b>学习笔记</b>');
  await load(56);await page.getByRole('button').click();await assertText(page,'p','完成2/2');
  await load(12);await page.getByRole('button',{name:'待做',exact:true}).click();await assertText(page,'#app','完成1/2');assert.equal(await page.locator('li').count(),1);await page.getByRole('button',{name:'全部',exact:true}).click();assert.equal(await page.locator('li').count(),2);
  await load(57);await page.getByRole('button').click();await assertText(page,'[role=status]','请填写目标和1到120整数分钟');await page.getByRole('textbox').fill('验证练习');await page.getByRole('button').click();await assertText(page,'[role=status]','实验确认:验证练习/25分钟');
  await load(58);await page.getByRole('button').click();await assertText(page,'#app','原清单2项');await page.getByRole('textbox').fill('CSS');assert.equal(await page.locator('li').count(),1);await assertText(page,'#app','原清单2项');
  await load(60);await page.getByRole('checkbox').first().check();await assertText(page,'#app','已核对1/4');await page.getByRole('checkbox').first().uncheck();await assertText(page,'#app','已核对0/4');
  await page.route('**/api/lesson?**',route=>route.fulfill({status:200,contentType:'application/json',body:'null'}));
  await load(32);await page.getByRole('button').click();await assertText(page,'[role=status]','课程格式不符');
  await page.route('**/api/lessons?**',route=>route.fulfill({status:200,contentType:'application/json',body:'null'}));
  await load(33);await page.getByRole('button',{name:'读取',exact:true}).click();await assertText(page,'[role=status]','课程格式不符');
  await load(41);await page.getByRole('button').click();await assertText(page,'[role=status]','课程格式不符');
  await load(1,'wrong');await page.getByRole('button').click();await assertText(page,'button','完成0课');
  await load(5,'wrong');await page.getByRole('textbox',{name:'变量笔记'}).fill('属于变量的草稿');await page.getByRole('button',{name:'换序'}).click();assert.notEqual(await page.getByRole('textbox',{name:'变量笔记'}).inputValue(),'属于变量的草稿','the faulty key must demonstrate state mismatch');
 }
 const pkg=JSON.parse(readFileSync(join(runtime,'package.json'),'utf8'));
 const report={subject:id,lessons:course.lessons.length,references,framework:pkg.dependencies[id],negativeCases:2,interactions:'passed'};
 writeFileSync(resolve('output/'+id+'-teaching-verification-20261114.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify(report));
}finally{await browser?.close();await server.close();}
async function assertText(page,selector,text){await page.waitForFunction(({selector,text})=>[...document.querySelectorAll(selector)].some(e=>e.textContent.includes(text)),{selector,text},{timeout:5000});}
