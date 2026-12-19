import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {javascriptTaskFiles} from '../dist/javascript-project-files.js';

const root=fileURLToPath(new URL('../',import.meta.url));
const python=process.env.PROGRAMMING_TEST_PYTHON||'C:/Users/lenovo/AppData/Local/Programs/Python/Python314/python.exe';
const archive=join(root,'dist/javascript-task-project.zip');
if(process.argv.includes('--build')){
    const built=spawnSync(python,['-X','utf8','-c','import sys,json,zipfile\nfiles=json.load(sys.stdin)\nwith zipfile.ZipFile(sys.argv[1],"w",zipfile.ZIP_DEFLATED) as z:\n for name,text in files.items(): z.writestr(name,text.encode("utf-8"))',archive],{input:JSON.stringify(javascriptTaskFiles),encoding:'utf8'});
    assert.equal(built.status,0,built.stderr);
}
const unpack=spawnSync(python,['-X','utf8','-c','import sys,json,zipfile\nwith zipfile.ZipFile(sys.argv[1]) as z: print(json.dumps({name:z.read(name).decode("utf-8") for name in z.namelist()}))',archive],{encoding:'utf8'});
assert.equal(unpack.status,0,unpack.stderr);
const files=JSON.parse(unpack.stdout);
assert.deepEqual(files,javascriptTaskFiles,'Download must exactly match taught implementation; use --build after changing it.');
const temporary=process.env.CODEX_TASK_TEMP||(process.platform==='win32'?'D:/CodexData/temp':tmpdir());
mkdirSync(temporary,{recursive:true});
const folder=mkdtempSync(join(temporary,'javascript-task-'));
let server,browser,serverClosed;
const KEY='learning-task-project:v1';
const checks=[];
try{
    for(const [name,content]of Object.entries(files)){
        assert.equal(resolve(folder,name),join(folder,name));
        writeFileSync(join(folder,name),content);
    }
    const test=()=>spawnSync(process.execPath,['--test','--test-reporter=tap','core.test.mjs'],{cwd:folder,encoding:'utf8',timeout:10000});
    const good=test();assert.equal(good.status,0,good.stdout+good.stderr);
    for(const broken of [files['core.js'].replace('value.trim()','value'),
        files['core.js'].replace('typeof task.done !== "boolean"','false'),
        files['core.js'].replace('const total = state.tasks.length;','const total = selectTasks(state, "open").length;')]){
        assert.notEqual(broken,files['core.js']);writeFileSync(join(folder,'core.js'),broken);
        const result=test();assert.notEqual(result.status,0,'Mutation passed');assert.match(result.stdout,/# fail [1-9]/,result.stdout+result.stderr);
    }
    writeFileSync(join(folder,'core.js'),files['core.js']);
    checks.push('4 data test groups; 3 broken implementations detected');

    server=spawn(process.execPath,['serve.mjs'],{cwd:folder,env:{...process.env,PORT:'0'},windowsHide:true,stdio:['ignore','pipe','pipe']});
    serverClosed=new Promise(resolve=>server.once('close',resolve));
    const base=await new Promise((resolve,reject)=>{
        let output='';const timeout=setTimeout(()=>reject(Error('Project server startup timed out')),10000);
        server.once('error',error=>{clearTimeout(timeout);reject(error);});
        server.stdout.on('data',chunk=>{output+=chunk;const match=output.match(/http:\/\/127\.0\.0\.1:\d+/);if(match){clearTimeout(timeout);resolve(match[0]);}});
        server.once('exit',code=>{clearTimeout(timeout);reject(Error('Project server exited '+code));});
    });
    const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'file:///C:/Users/lenovo/AppData/Local/npm-cache/_npx/cbf1b8a072280925/node_modules/playwright/index.mjs');
    browser=await chromium.launch({channel:'msedge',headless:true,args:['--no-proxy-server']});
    const context=await browser.newContext({viewport:{width:1440,height:960}}),page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base);await page.waitForSelector('#title');
    const state=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
    const add=async title=>{await page.locator('#title').fill(title);await page.locator('#title').press('Enter');};
    await add('  阅读  ');
    await page.locator('#title').fill('练习');await page.getByRole('button',{name:'添加任务',exact:true}).click();
    assert.equal(await page.locator('#tasks li').count(),2);assert.equal(await page.locator('#title').evaluate(el=>el===document.activeElement),true);
    const saved=await state();await add('   ');assert.deepEqual(await state(),saved);
    await page.evaluate(()=>{document.querySelector('#title').value='x'.repeat(81);document.querySelector('#form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));});
    assert.deepEqual(await state(),saved);
    await add('<img src=x onerror="window.unwanted=1">');
    assert.equal(await page.locator('#tasks img').count(),0);assert.equal(await page.evaluate(()=>window.unwanted),undefined);
    await page.locator('button[data-id="2"][data-action="toggle"]').click();
    await page.locator('#filter').selectOption('open');
    assert.equal(await page.locator('#summary').textContent(),'完成 1 / 3 · 33%');
    assert.deepEqual(await page.locator('#tasks button[data-action="toggle"]').evaluateAll(nodes=>nodes.map(node=>node.dataset.id)),['1','3']);
    await page.locator('button[data-id="3"][data-action="toggle"]').click();
    assert.equal((await state()).tasks.find(task=>task.id===3).done,true);
    await page.locator('#filter').selectOption('done');
    await page.locator('button[data-id="2"][data-action="remove"]').click();
    await add('复盘');await page.locator('#filter').selectOption('all');
    assert.deepEqual((await state()).tasks.map(task=>task.id),[1,3,4]);
    await page.reload();assert.equal(await page.locator('#tasks li').count(),3);
    assert.equal(await page.locator('#summary').textContent(),'完成 1 / 3 · 33%');
    for(const id of [1,3,4])await page.locator('button[data-id="'+id+'"][data-action="remove"]').click();
    await page.reload();await add('新一轮');assert.equal((await state()).tasks[0].id,5);
    await page.locator('#filter').selectOption('open');
    await page.locator('button[data-id="5"][data-action="toggle"]').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#tasks li').count(),0);
    assert.equal(await page.locator('#title').evaluate(el=>el===document.activeElement),true);
    for(const width of [390,768,1440]){
        await page.setViewportSize({width,height:960});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'overflow '+width);
    }
    checks.push('mouse and Enter submission; validation; text-only rendering; filtered identity; global progress; deletion; reload; no ID reuse; keyboard focus; 3 viewport widths');
    assert.deepEqual(errors,[]);

    for(const mode of ['corrupt','read-denied','write-denied']){
        const isolated=await browser.newContext();
        await isolated.addInitScript(({mode,key})=>{
            if(mode==='corrupt')localStorage.setItem(key,'{bad');
            if(mode==='read-denied')Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denied','SecurityError');}});
            if(mode==='write-denied')Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError');};
        },{mode,key:KEY});
        const probe=await isolated.newPage(),probeErrors=[];probe.on('pageerror',e=>probeErrors.push(e.message));
        await probe.goto(base);await probe.locator('#title').fill('临时任务');await probe.locator('#title').press('Enter');
        assert.equal(await probe.locator('#tasks li').count(),1,mode);
        assert.equal(await probe.locator('#storage-note').isVisible(),true,mode);
        assert.match(await probe.locator('#status').textContent(),/尚未保存/,mode);
        if(mode!=='read-denied')assert.equal(await probe.evaluate(key=>localStorage.getItem(key),KEY),mode==='corrupt'?'{bad':null);
        assert.deepEqual(probeErrors,[]);await isolated.close();
    }
    checks.push('corrupt storage preserved; getter denial and write quota failures explicitly unsaved');
    await page.locator('#filter').selectOption('all');
    const second=await context.newPage();await second.goto(base);
    await second.locator('#title').fill('另一个页面');await second.locator('#title').press('Enter');
    await page.waitForFunction(()=>!document.querySelector('#storage-note').hidden);
    const latest=await state();await add('当前页临时操作');assert.deepEqual(await state(),latest);
    checks.push('other-tab change pauses writes');
    for(const path of ['/package.json','/README.md','/core.test.mjs','/not-a-resource'])assert.equal((await fetch(base+path)).status,404);
    assert.equal((await fetch(base,{method:'POST'})).status,405);
    assert.equal(await(await fetch(base,{method:'HEAD'})).text(),'');
    checks.push('local server allowlist, method limits and HEAD');
    const report={course:'javascript',addedLessons:4,dataTestGroups:4,mutationsDetected:3,pageErrors:errors,checks};
    writeFileSync(join(root,'output/javascript-project-verification-20261115.json'),JSON.stringify(report,null,2));
    console.log(JSON.stringify(report,null,2));
}finally{
    if(browser)await browser.close();
    if(server){server.kill();await serverClosed;}
    rmSync(folder,{recursive:true,force:true});
}
