// One implementation for the taught snippets and the downloadable browser app.
export const taskCore = String.raw`export function createState() { return { nextId: 1, tasks: [] }; }
function checkedTitle(value) {
    if (typeof value !== "string") throw new Error("任务名称必须是文字");
    const title = value.trim();
    if (!title || title.length > 80 || /[\u0000-\u001f\u007f]/.test(title))
        throw new Error("名称应为1—80个UTF-16单元，且不含控制字符");
    return title;
}
function checkState(state) {
    if (!state || !Number.isSafeInteger(state.nextId) || state.nextId < 1 ||
        !Array.isArray(state.tasks) || state.tasks.length > 100) throw new Error("清单结构无效");
    const ids = new Set();
    for (const task of state.tasks) {
        if (!task || !Number.isSafeInteger(task.id) || task.id < 1 || task.id >= state.nextId ||
            ids.has(task.id) || typeof task.done !== "boolean" || checkedTitle(task.title) !== task.title)
            throw new Error("任务记录无效");
        ids.add(task.id);
    }
}
export function update(state, action) {
    checkState(state);
    if (!action || typeof action !== "object") throw new Error("操作无效");
    if (action.type === "add") {
        const title = checkedTitle(action.title);
        if (state.tasks.length >= 100) throw new Error("此练习最多保存100项任务");
        if (state.nextId >= Number.MAX_SAFE_INTEGER) throw new Error("编号已用尽");
        const task = { id: state.nextId, title, done: false };
        return { nextId: state.nextId + 1, tasks: [...state.tasks, task] };
    }
    if (!["toggle", "remove"].includes(action.type)) throw new Error("未知操作");
    if (!Number.isSafeInteger(action.id) || !state.tasks.some(task => task.id === action.id))
        throw new Error("找不到任务");
    const tasks = action.type === "remove"
        ? state.tasks.filter(task => task.id !== action.id)
        : state.tasks.map(task => task.id === action.id ? { ...task, done: !task.done } : task);
    return { ...state, tasks };
}
export function selectTasks(state, filter = "all") {
    if (!["all", "open", "done"].includes(filter)) throw new Error("未知筛选条件");
    return state.tasks.filter(task => filter === "all" || task.done === (filter === "done"));
}
export function progress(state) {
    const done = state.tasks.filter(task => task.done).length;
    const total = state.tasks.length;
    return { done, total, percent: total ? Math.round(done / total * 100) : 0 };
}
export function encode(state) {
    checkState(state);
    return JSON.stringify({ version: 1, nextId: state.nextId, tasks: state.tasks });
}
export function decode(text) {
    if (text === null) return createState();
    const parsed = JSON.parse(text);
    if (!parsed || Array.isArray(parsed) || parsed.version !== 1) throw new Error("不支持的存档版本");
    checkState(parsed);
    return { nextId: parsed.nextId,
        tasks: parsed.tasks.map(({ id, title, done }) => ({ id, title, done })) };
}
`;

const projectTokens={
    37:[['id','稳定的任务身份，删除或筛选不会重新编号。'],['nextId','下一次成功新增使用的编号，失败时不推进。'],['不可变更新','新数组加上必要的新对象，保留旧状态。'],['Number.isSafeInteger','检查数值是否为可精确区分的安全整数。']],
    38:[['dataset','读取data-*属性，得到的值仍是字符串。'],['closest','从被点击元素向外寻找符合选择器的按钮。'],['textContent','把任务名称写成文字，不解析成HTML。'],['总进度','从完整状态统计，不受当前筛选影响。']],
    39:[['JSON.parse','只解析JSON语法，随后仍要校验字段。'],['getItem / setItem','按键读取和写入字符串，两者都可能失败。'],['存档版本','说明这份数据遵循哪种结构，未知版本明确拒绝。'],['来源','协议、主机、端口共同决定本地存储区域。']],
    40:[['core.js','可同时在Node和浏览器使用的数据规则。'],['ES模块','通过import和export明确文件之间的接口。'],['node --test','实际执行断言，失败时用非零退出状态反馈。'],['页面验收','真实操作事件、焦点、显示和刷新恢复。']]
};
const projectTrials = {
    37: {task:'添加两条同名任务，完成第二条，删除第一条，再添加一条不同名称的任务。',
        verify:'保留下来的同名任务仍是已完成，新任务未完成。对照 core.js，确认第三次新增使用的编号是 3。'},
    38: {task:'添加甲、乙、丙，只完成甲。选择“未完成”，删除可见的第一项，再切回“全部”。',
        verify:'筛选时进度仍为 1/3。删除的是乙，留下甲和丙，进度变成 1/2。'},
    39: {task:'添加一条任务并完成，在同一标签页刷新。再读 core.test.mjs 的 decode 测试，查看无效数据如何被拒绝，不用改动真实存档。',
        verify:'刷新后标题和完成标记都还在。能解释为什么没有存档与内容无效要分开处理。'},
    40: {task:'先用回车提交空格，再用回车添加甲、用按钮添加乙。完成乙，筛选到未完成并删除甲。回到全部，刷新。',
        verify:'空格没有生成任务，刷新后只剩已完成的乙。进度为 100%，再次添加任务时仍能正常输入。'}
};
function unit(number, title, objective, points, body, output, anchor, note, practice, check, write, quiz, keyword = 'update') {
    const example = taskCore.replaceAll('export ', '') + '\n' + body + '\n';
    const line = example.split('\n').findIndex(text=>text.includes(anchor)) + 1;
    const bodyLines = body.split('\n');
    const excerpt = bodyLines.map(text=>text.includes(anchor) ? '// '+note+'\n'+text : text).join('\n');
    return {title,objective,keyword,paragraphs:points,example,expectedOutput:output,
        exampleExcerpt:excerpt, starterUrl:'/javascript-task-project.zip',
        tokens:projectTokens[number],
        quiz, tip:objective, practice, check, write,
        sources:[{title:'MDN：JavaScript 对象与数组',url:'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Working_with_objects'},
            {title:'HTML 标准：Web Storage',url:'https://html.spec.whatwg.org/multipage/webstorage.html'}],
        lab:{title:'任务清单实践：'+title,
            steps:['下载配套工程并解压。打开工程目录，在终端执行 node --test，先核对数据规则。',
                '再执行 node serve.mjs，用新的隐私窗口打开终端显示的本机网址，使用测试任务。',
                projectTrials[number].task],
            verify:projectTrials[number].verify},
        _teaching:{paragraphs:points,notes:[[line,note]]}};
}
const run = body => taskCore.replaceAll('export ', '')+'\n'+body+'\n';
export const javascriptProjectLessons = [
    unit(37,'让任务有身份，再完成和删除','从文字数组升级为有稳定编号的任务，保持旧状态不被改写。',[
        '一条任务保存 id、title、done。id 是身份，title 是展示文字，done 是是否完成；不能用第几行代替编号，因为筛选、删除都会改变显示位置。',
        'createState 返回 nextId 与 tasks。新增成功后才把 nextId 加1；删除不回退编号。编号必须是安全整数，超过 Number 的精确整数范围就拒绝新增，避免两个编号被当成同一个数。',
        'update 接收旧状态和操作。add 校验并去掉首尾空白，toggle 按编号把真假取反，remove 按编号移除；未知编号与非法标题抛错，不能悄悄操作其他行。',
        '数组用展开、map、filter 得到新结果。toggle 还要为被改的任务创建新对象；只复制数组再改原对象，会让旧状态也跟着改变。未修改的对象可以继续共享。',
        '这个工具最多100条，名称最多80个UTF-16单元。字符串length按这个单位计数，常见汉字占1个、许多表情占2个。还要拒绝空白和控制字符；表单maxlength不能替代数据函数本身的校验。'
    ],'let state = createState();\nstate = update(state, { type: "add", title: "阅读集合" });\nstate = update(state, { type: "add", title: "写两个例子" });\nstate = update(state, { type: "remove", id: 1 });\nstate = update(state, { type: "add", title: "复盘错题" });\nconsole.log(state.tasks.map(task => task.id).join(","));','2,3\n',
        'state = update(state, { type: "remove"','删除任务1不回收编号，下一条仍用3。',
        ['把任务2标为完成，输出true。',run('let state = update(createState(), {type:"add",title:"读代码"});\nstate = update(state,{type:"add",title:"写代码"});\nconsole.log(state.tasks[1].done);'),run('let state = update(createState(), {type:"add",title:"读代码"});\nstate = update(state,{type:"add",title:"写代码"});\nstate = update(state,{type:"toggle",id:2});\nconsole.log(state.tasks[1].done);'),'true\n'],
        ['删除编号1而不是删除第2条任务，修正操作中的编号。',run('let state = update(createState(), {type:"add",title:"读书"});\nstate = update(state,{type:"add",title:"练习"});\nstate = update(state,{type:"remove",id:2});\nconsole.log(state.tasks[0].title);'),run('let state = update(createState(), {type:"add",title:"读书"});\nstate = update(state,{type:"add",title:"练习"});\nstate = update(state,{type:"remove",id:1});\nconsole.log(state.tasks[0].title);'),'练习\n'],
        ['新增任务后保留旧状态，再把新状态的任务1完成。输出旧任务仍为false、新任务为true。',run('const before = update(createState(), {type:"add",title:"自己写函数"});\nconst after = update(before,{type:"toggle",id:1});\nconsole.log(before.tasks[0].done);\nconsole.log(after.tasks[0].done);'),'false\ntrue\n'],
        ['删除任务1后再新增，编号为什么不应回到1？',['旧编号代表曾经存在的任务身份','编号必须等于当前行号','所有任务都应共用1'],0,'身份不跟显示位置变化；nextId只在成功新增后推进。']),

    unit(38,'筛选后的按钮，也要找对任务','把事件交给列表容器，通过稳定编号完成操作并正确计算进度。',[
        'app.js 在列表容器登记一次click处理器。事件从按钮向外冒泡，容器用event.target.closest("button[data-action]") 找到实际操作按钮；不是按钮的点击直接忽略。重新渲染列表后仍由同一个容器处理。',
        '按钮的data-id保存在dataset中时是字符串。先用Number转为数字，再交给update核对编号；不要用筛选结果中的下标去修改总列表，也不要从按钮显示的标题猜是哪条任务。',
        'selectTasks只改变本次显示范围，原tasks保留全部任务。progress按全部任务统计完成数与总数，空列表显示0%；选择只看未完成后，进度分母也不能跟着缩小。',
        'render用createElement建立节点、textContent写任务名称。输入<b>复习</b>时显示这段文字，不创建标签；任务内容不进入innerHTML。按钮使用原生button，保留Tab与Enter操作。',
        '重新渲染会移除旧按钮。完成后尽量把焦点还给同一任务的按钮；该项被筛掉或删除时，焦点移到下一项，列表空了再回到输入框，避免键盘使用者丢失位置。'
    ],'let state = update(createState(), { type: "add", title: "看讲解" });\nstate = update(state, { type: "add", title: "做练习" });\nstate = update(state, { type: "toggle", id: 1 });\nconsole.log(selectTasks(state, "open").map(task => task.title).join("、"));\nconst result = progress(state);\nconsole.log(`${result.done}/${result.total}:${result.percent}%`);','做练习\n1/2:50%\n',
        'const result = progress','统计使用完整state，不把筛选后的数量当分母。',
        ['改为查看已完成任务，应只显示“看讲解”。',run('let state=update(createState(),{type:"add",title:"看讲解"});\nstate=update(state,{type:"add",title:"做练习"});\nstate=update(state,{type:"toggle",id:1});\nconsole.log(selectTasks(state,"open").map(t=>t.title).join("、"));'),run('let state=update(createState(),{type:"add",title:"看讲解"});\nstate=update(state,{type:"add",title:"做练习"});\nstate=update(state,{type:"toggle",id:1});\nconsole.log(selectTasks(state,"done").map(t=>t.title).join("、"));'),'看讲解\n'],
        ['dataset读出"2"是字符串，修正传入操作前的编号类型。',run('let state=update(createState(),{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nstate=update(state,{type:"toggle",id:"2"});\nconsole.log(state.tasks[1].done);'),run('let state=update(createState(),{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nstate=update(state,{type:"toggle",id:Number("2")});\nconsole.log(state.tasks[1].done);'),'true\n'],
        ['新增三项，只完成任务2；筛选后只显示编号2，同时总进度仍为1/3，按四舍五入显示33%。',run('let state=createState();\nfor(const title of ["甲","乙","丙"]) state=update(state,{type:"add",title});\nstate=update(state,{type:"toggle",id:2});\nconsole.log(selectTasks(state,"done")[0].id);\nconst value=progress(state);\nconsole.log(`${value.done}/${value.total}:${value.percent}%`);'),'2\n1/3:33%\n'],
        ['显示两条任务中的未完成一条后，进度的分母应是什么？',['全部两条任务','当前显示的一条','按钮个数'],0,'筛选控制显示范围，进度来自完整状态。']),

    unit(39,'刷新恢复，不能只相信JSON能解析','为本地存档定义结构，遇到损坏或保存失败时明确反馈。',[
        'localStorage保存字符串。encode先验证状态，再用JSON.stringify写入版本、nextId和tasks；decode用JSON.parse还原后继续验证结构与字段。格式合法的JSON仍可能是null、数组或错误版本。',
        '每条存档任务都要有唯一正整数id、清理过的合法title和布尔done，且id小于nextId。不能把"false"当作false，也不能在刷新后按当前条数重新分配身份。',
        'getItem找不到这个键时返回null，这才表示首次使用；空字符串或解析失败是另一种情况。读到坏存档时页面暂停写入，保留原值，让用户先备份和检查，不能自动用空清单覆盖。',
        '访问localStorage属性、读取和写入都可能失败，应分别捕获。只有setItem成功返回才显示已保存；失败后仍可临时操作，但提示必须一直说明当前数据未保存。',
        '存储按来源区分。本机服务更换端口、换浏览器或清理站点数据，都可能看不到原记录；localStorage不是账号同步。本练习面向一个标签页，其他标签页变更时停用当前页写入，需刷新后再继续。'
    ],'let state = update(createState(), { type: "add", title: "刷新后复习" });\nstate = update(state, { type: "toggle", id: 1 });\nconst restored = decode(encode(state));\nconsole.log(restored.tasks[0].title);\nconsole.log(restored.tasks[0].done);','刷新后复习\ntrue\n',
        'const restored = decode','先编码成字符串再恢复，新对象也要通过完整校验。',
        ['删除唯一任务后保存并恢复，再新增应使用编号2。',run('let state=update(createState(),{type:"add",title:"原任务"});\nstate=update(state,{type:"remove",id:1});\nconsole.log(decode(encode(state)).tasks.length);'),run('let state=update(createState(),{type:"add",title:"原任务"});\nstate=update(state,{type:"remove",id:1});\nstate=update(decode(encode(state)),{type:"add",title:"新任务"});\nconsole.log(state.tasks[0].id);'),'2\n'],
        ['读坏JSON时必须捕获异常，不能让程序直接退出；捕获后输出“拒绝损坏存档”。',run('decode("{");\nconsole.log("拒绝损坏存档");'),run('try { decode("{"); } catch (error) { console.log("拒绝损坏存档"); }'),'拒绝损坏存档\n'],
        ['分别验证首次使用null返回空清单，字符串null被拒绝；然后验证done为文字"false"也被拒绝。输出0和两行“拒绝”。',run('console.log(decode(null).tasks.length);\nfor(const text of ["null",JSON.stringify({version:1,nextId:2,tasks:[{id:1,title:"复习",done:"false"}]})]) {\n    try { decode(text); } catch(error) { console.log("拒绝"); }\n}'),'0\n拒绝\n拒绝\n'],
        ['读到损坏存档时，为什么不立即保存空清单？',['那会覆盖尚待恢复的旧数据','因为JSON不能保存数组','因为空清单没有合法表示'],0,'先保留原存档并说明失败，不能把读取失败当作首次使用。'],'decode'),

    unit(40,'把数据测试与真实页面验收接起来','交付一个可操作、能恢复状态的学习清单，并留下能发现错误的检查。',[
        '下载工程有core.js数据规则、app.js页面事件、index.html、样式、core.test.mjs与本机启动脚本。core不访问DOM或存储，因此能由Node断言直接检查，也能被浏览器模块导入。',
        '执行node --test检查规则；执行node serve.mjs打开本机HTTP页面。ES模块通过HTTP加载，不能把双击HTML失败误认为代码逻辑错误。这个服务只读取工程内明确允许的页面资源，不接收上传。',
        '先新增、完成、筛选和删除，再刷新核对编号与状态；空白、超长和带尖括号的标题另测。刷新后数据仍存在才能说明写入成功，单次console.log正确不能替代交互和恢复检查。',
        '故意去掉标题trim、把筛选数量当进度分母、放过字符串done等错误，测试应失败。正常代码修回后再通过；不要只在测试末尾打印通过却不比较真实结果。',
        '独立扩展先做一项明确需求，例如显示未完成数量。写出正常、空清单和全完成时的预期，再改函数与页面；暂不加入登录、同步或复杂UI，以免未掌握的依赖掩盖JavaScript本身。'
    ],'let state = createState();\nfor (const title of ["看讲解", "独立做题"]) state = update(state, { type: "add", title });\nstate = update(state, { type: "toggle", id: 2 });\nstate = decode(encode(state));\nconst result = progress(state);\nif (result.done !== 1 || result.total !== 2 || selectTasks(state, "open")[0].id !== 1) throw new Error("未通过");\nconsole.log("通过：状态、筛选与恢复");','通过：状态、筛选与恢复\n',
        'if (result.done !==','先检查真实结果，不符合就抛错；最后才打印通过。',
        ['增加一条未完成任务后，总进度应为1/3。',run('let state=update(createState(),{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nstate=update(state,{type:"toggle",id:1});\nconsole.log(`${progress(state).done}/${progress(state).total}`);'),run('let state=update(createState(),{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nstate=update(state,{type:"toggle",id:1});\nstate=update(state,{type:"add",title:"丙"});\nconsole.log(`${progress(state).done}/${progress(state).total}`);'),'1/3\n'],
        ['完整流程的总进度为1/2，修正错误的预期值。',run('let state=update(createState(),{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nstate=update(state,{type:"toggle",id:1});\nstate=decode(encode(state));\nif(progress(state).total!==1) throw new Error("未通过");\nconsole.log("通过");'),run('let state=update(createState(),{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nstate=update(state,{type:"toggle",id:1});\nstate=decode(encode(state));\nif(progress(state).total!==2) throw new Error("未通过");\nconsole.log("通过");'),'通过\n'],
        ['独立实现remaining(state)返回未完成数量：验证空清单为0、两条未完成为2、完成一条后为1，输出三个数字。',run('function remaining(state) { return selectTasks(state,"open").length; }\nlet state=createState();\nconsole.log(remaining(state));\nstate=update(state,{type:"add",title:"甲"});\nstate=update(state,{type:"add",title:"乙"});\nconsole.log(remaining(state));\nstate=update(state,{type:"toggle",id:1});\nconsole.log(remaining(state));'),'0\n2\n1\n'],
        ['哪种证据才能说明表单和刷新恢复都可用？',['只看示例输出','在浏览器新增并操作，再刷新读取同一存档','只检查JS文件存在'],1,'数据、DOM事件和本地存储是不同层次，要分别验证。'])
];
export const javascriptProjectTeaching = Object.fromEntries(javascriptProjectLessons.map((lesson,index)=>['javascript-'+(37+index),lesson._teaching]));
