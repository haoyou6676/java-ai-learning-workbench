import { taskCore } from './javascript-project.js';

// Both downloads use the same shell. The keepsake supplies the learner's own module.
export const javascriptTaskFiles = taskFiles();
export function taskFiles(studentCore) {
  const personal = studentCore !== undefined;
  return {
    'core.js':personal ? studentCore : taskCore,
    'package.json':JSON.stringify({name:'learning-task-project',private:true,type:'module',scripts:{start:'node serve.mjs',test:'node --test'}},null,2)+'\n',
    'index.html':`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>我的学习清单</title><link rel="stylesheet" href="./style.css"></head>
<body><main><header><p class="eyebrow">JAVASCRIPT · 从规则到作品</p><h1>我的学习清单</h1><p>把下一次学习，落到一件具体的小事。</p></header>
<form id="form"><label for="title">下一件想完成的事</label><div class="entry"><input id="title" maxlength="80" autocomplete="off" placeholder="例如：自己写出数组筛选函数"><button type="submit">添加任务</button></div></form>
<p id="status" role="status">先添加一件小事。</p><p id="storage-note" role="alert" hidden></p>
<section aria-label="学习进度"><div class="overview"><strong id="summary">完成 0 / 0 · 0%</strong><label for="filter">显示 <select id="filter"><option value="all">全部</option><option value="open">未完成</option><option value="done">已完成</option></select></label></div><progress id="progress" max="100" value="0" aria-label="总完成进度"></progress></section>
<p id="empty">清单还是空的。</p><ul id="tasks" aria-label="学习任务"></ul><footer>数据只保存在当前浏览器与来源中，不会同步到账号。</footer></main><script type="module" src="./app.js"></script></body></html>
`,
    'style.css':`*{box-sizing:border-box}body{margin:0;background:#f3f7fb;color:#27374b;font:16px/1.7 system-ui,"Microsoft YaHei",sans-serif}main{width:min(760px,calc(100% - 32px));margin:48px auto;background:#fff;border:1px solid #e2e9f0;border-radius:24px;padding:36px}.eyebrow{font-size:12px;letter-spacing:.12em;color:#667d96}h1{font-size:30px;margin:8px 0}header p{color:#66758a}label{font-size:14px}.entry,.overview{display:flex;align-items:center;gap:12px}.entry{margin-top:8px}input,select,button{font:inherit;border:1px solid #cfdbe7;border-radius:10px;padding:10px 14px}input{flex:1;min-width:0}button{cursor:pointer;background:#edf4fc;color:#234f80}button:hover{background:#e2eefb}:focus-visible{outline:2px solid #4676aa;outline-offset:3px}.overview{justify-content:space-between;flex-wrap:wrap}progress{width:100%;height:12px;accent-color:#4776a5}#status{min-height:1.7em;font-size:14px}#storage-note{padding:12px;background:#fff4e8;color:#834d21;border-radius:10px}ul{padding:0;list-style:none}li{display:flex;align-items:center;gap:10px;padding:16px 0;border-bottom:1px solid #edf1f5}.task-title{flex:1;overflow-wrap:anywhere}.is-done .task-title{text-decoration:line-through;color:#7b8794}li button{font-size:13px;padding:7px 10px}.empty,footer,#empty{color:#748196;font-size:13px}footer{margin-top:28px}@media(max-width:520px){main{padding:22px 18px;margin:20px auto}.entry{flex-wrap:wrap}.entry input{flex-basis:100%}li{flex-wrap:wrap}.task-title{flex-basis:100%}}
`,
    'app.js':String.raw`import { createState, update, selectTasks, progress, encode, decode${personal ? ', displayTitle, buttonAction, remaining' : ''} } from "./core.js";
const KEY = "${personal ? 'my-learning-checklist:v1' : 'learning-task-project:v1'}";
const form = document.querySelector("#form"), input = document.querySelector("#title");
const list = document.querySelector("#tasks"), filter = document.querySelector("#filter");
const statusNode = document.querySelector("#status"), warning = document.querySelector("#storage-note");
let state = createState(), storage, canSave = true;
function pauseSaving(message) { canSave = false; warning.hidden = false; warning.textContent = message; }
try {
    storage = window.localStorage;
    state = decode(storage.getItem(KEY));
    if (state.tasks.length) statusNode.textContent = "已恢复 " + state.tasks.length + " 项任务。";
} catch (error) {
    pauseSaving("无法读取历史存档，已暂停本地保存。请先备份并检查原存档；本页临时操作不会覆盖它。");
}
function render() {
    list.replaceChildren();
    const visible = selectTasks(state, filter.value);
    for (const task of visible) {
        const row = document.createElement("li");
        row.classList.toggle("is-done", task.done);
        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = ${personal ? 'displayTitle(task)' : 'task.title'};
        row.append(title);
        for (const [action, label] of [["toggle", task.done ? "撤销完成" : "标为完成"], ["remove", "删除"]]) {
            const button = document.createElement("button");
            button.type = "button"; button.dataset.action = action; button.dataset.id = String(task.id);
            button.textContent = label; button.setAttribute("aria-label", label + "：" + task.title);
            row.append(button);
        }
        list.append(row);
    }
    document.querySelector("#empty").hidden = visible.length !== 0;
    document.querySelector("#empty").textContent = state.tasks.length ? "当前筛选下没有任务。" : "清单还是空的。";
    const value = progress(state);
    document.querySelector("#summary").textContent = "完成 " + value.done + " / " + value.total + " · " + value.percent + "%"${personal ? ' + " · 剩余 " + remaining(state) + " 项"' : ''};
    document.querySelector("#progress").value = value.percent;
}
function apply(action) {
    let next;
    try { next = update(state, action); }
    catch (error) { statusNode.textContent = error.message; return false; }
    if (canSave) {
        try { storage.setItem(KEY, encode(next)); }
        catch (error) { pauseSaving("本次保存失败，后续改动只在本页临时保留。刷新前请自行备份清单；未显示的旧存档不会被自动清空。"); }
    }
    state = next;
    render();
    statusNode.textContent = canSave ? "已保存。" : "当前改动仅在本页，尚未保存。";
    return true;
}
form.addEventListener("submit", event => {
    event.preventDefault();
    if (apply({ type: "add", title: input.value })) { input.value = ""; input.focus(); }
});
list.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button || !list.contains(button)) return;
    const visible = selectTasks(state, filter.value);
    const id = Number(button.dataset.id), action = button.dataset.action;
    const oldIndex = visible.findIndex(task => task.id === id);
    if (!apply(${personal ? 'buttonAction(action, button.dataset.id)' : '{ type: action, id }'})) return;
    const same = list.querySelector('button[data-id="' + id + '"][data-action="' + action + '"]');
    const rows = [...list.children];
    (same || rows[Math.min(oldIndex, rows.length - 1)]?.querySelector("button") || input).focus();
});
filter.addEventListener("change", render);
// ponytail: 单标签页教学工具；完整并发写入应使用数据库事务，而非依赖存储事件。
window.addEventListener("storage", event => {
    if (event.key === KEY || event.key === null)
        pauseSaving("其他标签页已修改存档，当前页暂停保存。请备份临时改动后刷新，避免覆盖较新的记录。");
});
render();
`,
    'serve.mjs':String.raw`import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
const types = {"index.html":"text/html; charset=utf-8", "style.css":"text/css; charset=utf-8",
    "app.js":"text/javascript; charset=utf-8", "core.js":"text/javascript; charset=utf-8"};
const server = createServer(async (request, response) => {
    if (!["GET", "HEAD"].includes(request.method)) { response.writeHead(405); response.end(); return; }
    try {
        const path = new URL(request.url, "http://127.0.0.1").pathname;
        const name = path === "/" ? "index.html" : path.slice(1);
        if (!Object.hasOwn(types, name)) { response.writeHead(404); response.end(); return; }
        const data = await readFile(new URL("./" + name, import.meta.url));
        response.writeHead(200, {"Content-Type":types[name],"Cache-Control":"no-store"});
        response.end(request.method === "HEAD" ? undefined : data);
    } catch (error) { response.writeHead(500); response.end("Unable to read project file"); }
});
server.on("error", error => { console.error(error.message); process.exitCode = 1; });
server.listen(Number(process.env.PORT || 4188), "127.0.0.1", () => {
    console.log("http://127.0.0.1:" + server.address().port);
});
`,
    'core.test.mjs':String.raw`import assert from "node:assert/strict";
import test from "node:test";
import { createState, update, selectTasks, progress, encode, decode } from "./core.js";

test("title validation, old state and stable IDs", () => {
    const original = createState();
    let state = update(original,{type:"add",title:"  阅读  "});
    assert.equal(original.tasks.length,0);
    assert.equal(state.tasks[0].title,"阅读");
    const before = state;
    state = update(state,{type:"toggle",id:1});
    assert.equal(before.tasks[0].done,false);
    assert.equal(state.tasks[0].done,true);
    state = update(state,{type:"remove",id:1});
    state = update(decode(encode(state)),{type:"add",title:"复习"});
    assert.equal(state.tasks[0].id,2);
    for (const title of [null,12," ","x".repeat(81),"a\nb"])
        assert.throws(()=>update(state,{type:"add",title}));
    assert.throws(()=>update(state,{type:"toggle",id:77}));
    assert.throws(()=>update(state,{type:"remove",id:"2"}));
    assert.throws(()=>update(state,{type:"unknown"}));
});
test("filter uses stable identity; progress uses all records", () => {
    let state=createState();
    for(const title of ["甲","乙","丙"])state=update(state,{type:"add",title});
    state=update(state,{type:"toggle",id:2});
    assert.deepEqual(selectTasks(state,"done").map(task=>task.id),[2]);
    assert.deepEqual(selectTasks(state,"open").map(task=>task.id),[1,3]);
    assert.deepEqual(progress(state),{done:1,total:3,percent:33});
    assert.deepEqual(progress(createState()),{done:0,total:0,percent:0});
    assert.throws(()=>selectTasks(state,"other"));
});
test("decode rejects corrupted shape instead of silently clearing", () => {
    assert.deepEqual(decode(null),createState());
    const task={id:1,title:"复习",done:false};
    for(const raw of ["", "{", "null", "[]", "1",JSON.stringify({version:2,nextId:2,tasks:[task]}),
        JSON.stringify({version:1,nextId:1,tasks:[task]}),
        JSON.stringify({version:1,nextId:2,tasks:[task,task]}),
        JSON.stringify({version:1,nextId:2,tasks:[{...task,done:"false"}]}),
        JSON.stringify({version:1,nextId:2,tasks:[{...task,title:" "}]}),
        JSON.stringify({version:1,nextId:2,tasks:[{...task,id:1.5}]}),
        JSON.stringify({version:1,nextId:2,tasks:null})])assert.throws(()=>decode(raw));
});
test("capacity and numeric exhaustion do not modify input", () => {
    let state=createState();
    for(let i=0;i<100;i++)state=update(state,{type:"add",title:String(i)});
    const saved=encode(state);
    assert.throws(()=>update(state,{type:"add",title:"超限"}));
    assert.equal(encode(state),saved);
    assert.throws(()=>update({nextId:Number.MAX_SAFE_INTEGER,tasks:[]},{type:"add",title:"超限"}));
});
`,
    'README.md':`# 我的学习清单 · JavaScript 课程项目

对应 javascript-37—40，使用原生JavaScript、HTML和CSS。无需框架、账号或npm安装。

## 运行
安装Node.js 20或更新版本，在解压目录运行 node --test，再运行 node serve.mjs，打开输出的本机网址。默认端口4188；端口占用时先停止旧实例，避免随意换端口后误以为存档丢失。
停止服务按Ctrl+C。不要双击index.html：ES模块需要通过本机HTTP加载。服务只绑定127.0.0.1，不是公网发布。

## 四节课怎样衔接
1. javascript-37：读core.js的createState、checkState和update。验证稳定编号、失败不改变旧状态，再独立做完成/删除任务。
2. javascript-38：读app.js的列表事件与render。尝试筛选后操作任务，观察data-id、dataset字符串与总进度；用键盘完成同样操作。
3. javascript-39：读encode/decode与app.js的存储try/catch。刷新读取同一存档，再用副本测试损坏数据；比较“首次使用”“读取失败”“写入失败”。
4. javascript-40：运行数据测试并做下面的页面验收；独立增加未完成数量，先写测试再改页面。

## 输入与保存规则
一条任务有id、title、done，标题去首尾空白，1—80个UTF-16单元，不含控制字符；最多100条。编号为正安全整数，删除后不复用。筛选不修改任务，进度按全部任务计算。
当前浏览器的localStorage键是 learning-task-project:v1。存档包含版本、下一编号和任务，解析后还会校验字段。刷新恢复发生在同一浏览器、协议、主机、端口中；它不是账号同步或数据库备份。
损坏/无法读取时停用写入并保留原存档；配额或权限导致写入失败时只临时保留当前页变化，提示会一直说明未保存。刷新前请自行备份这些临时文字。
这是单标签页、小清单的教学版本。其他标签页修改时暂停当前页保存，但存储事件不是事务，不能承诺同时写入绝不冲突；多人/多标签强一致应另学数据库事务。

## 页面验收
- 按Enter添加“阅读”，点击添加“练习”；页面不刷新，显示两项，输入框重新获得焦点。
- 提交空白、超长或控制字符，任务数和存档不变；maxlength只是第一层限制，核心函数也必须校验。
- 输入<b>复习</b>，应看到完整尖括号文字，页面不产生b元素或脚本。
- 完成一项，筛选未完成；列表缩小但总进度仍是1/2。操作筛选后的任务必须按原编号，不能误改其他行。
- 切回全部、删除任务，再添加；编号继续递增。刷新后标题、状态与下一编号均保留。
- Tab聚焦原生按钮，Enter完成或删除；重绘后焦点回到可操作控件。390px窄屏没有横向滚动。
- 在一个独立浏览器资料或站点数据副本中故意把存档改坏，再刷新：出现提醒，后续临时新增不覆盖原值。

数据测试只覆盖数据规则；浏览器事件、焦点、屏幕显示和存储必须真实操作。测试通过也不等于已经证明学生学习效果。
`
};
}
