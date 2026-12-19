import {topic,subject} from './course-authoring.js';
function n(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'nodejs-'+id,keyword:'console.log',lab:{title,steps:['将完整代码保存为UTF-8的main.cjs，使用Node.js20.17或更新版本执行node main.cjs。所有实验只操作程序创建的临时目录或127.0.0.1随机端口。',practice[0],project[0]],verify:'精确输出应为：'+result+'。再测试题目说明的失败或边界，程序应自行释放资源退出。'}};}
const asyncCode=body=>`(async()=>{\n${body}\n})().catch(error=>{console.error(error.message);process.exitCode=1;});`;
const fileCode=body=>asyncCode(`const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');\nconst base=path.resolve(os.tmpdir()),dir=await fs.mkdtemp(path.join(base,'xingkong-node-'));\ntry{\n${body}\n}finally{\n if(path.dirname(dir)!==base||!path.basename(dir).startsWith('xingkong-node-'))throw Error('临时目录边界不符');\n await fs.rm(dir,{recursive:true,force:true});\n}`);
const httpCode=(handler,client,setup='')=>asyncCode(`const http=require('node:http');const {once}=require('node:events');\n${setup}\nconst server=http.createServer(async(req,res)=>{try{\n${handler}\n}catch(error){if(!res.headersSent)res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'实验内部错误'}));}});\nserver.listen(0,'127.0.0.1');await once(server,'listening');\ntry{const base='http://127.0.0.1:'+server.address().port;\n${client}\n}finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}`);
const readJSONSource=`function readJSON(req,limit){return new Promise((resolve,reject)=>{let chunks=[],size=0,done=false;function fail(status,message){if(done)return;done=true;chunks=[];const error=Error(message);error.status=status;reject(error);}req.on('data',chunk=>{if(done)return;size+=chunk.length;if(size>limit){fail(413,'正文过大');return;}chunks.push(chunk);});req.on('end',()=>{if(done)return;done=true;try{resolve(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks))));}catch{const error=Error('JSON无效');error.status=400;reject(error);}chunks=[];});req.on('error',()=>fail(400,'读取失败'));req.on('aborted',()=>fail(400,'请求中断'));});}`;
const groups=[
['命令行、进程与配置',[
n(1,'Node与浏览器的边界','在没有DOM的进程里运行JavaScript。',[
'JavaScript是语言，Node是运行它的环境之一。Node提供进程、文件和网络等能力，普通脚本没有网页DOM，不能直接document.querySelector找到页面按钮。',
'同样一段求和代码可以在多个环境计算，但输出位置不同。这里console.log写向终端标准输出，不会自动变成学习网站上的一段正文。',
'把完整程序保存为main.cjs并执行node main.cjs。使用cjs扩展名明确CommonJS模式，避免外层项目type为module时误解require规则。',
'本课只统计两次学习时长，先理解输入、计算和输出。后面会单独建立HTTP，让浏览器通过请求取得结果，不把普通计算脚本叫作服务器。',
'先预测总数，再修改一项重新执行。编辑文件不等于已经运行，新旧进程和终端结果应清楚区分，错误时先看当前执行路径。'
],`const minutes=[20,30];const total=minutes.reduce((sum,n)=>sum+n,0);console.log(total);`,'50',
[['Node','JavaScript运行环境。'],['console.log','把结果写到标准输出。'],['进程','一次正在执行的程序。']],
['普通Node脚本默认提供document吗？','不提供，需区分环境','提供，JavaScript都一样','文件名长时提供','DOM不是语言本身保证的能力。'],
['第二次时长改为40。','[20,30]','[20,40]','60'],['修复输出了记录数量而非总时长。','console.log(total)','console.log(minutes.length)'],
['独立累计三次阅读：10、15、20分钟。',`const reading=[10,15,20];console.log(reading.reduce((sum,n)=>sum+n,0));`,'45']),
n(13,'命令行参数与显式解析','分开脚本路径、参数文字和业务数值。',[
'process.argv前两项通常分别是Node路径和脚本路径，用户参数从后面开始。参数进入程序时是文字，看起来像25也不等于已经验证的数字。',
'本课用固定数组演示等价输入，保证网页直接运行也有确定结果。本地可把argv改成process.argv.slice(2)，执行node main.cjs 25来观察真实参数。',
'先检查参数数量，再转换为数字并判断整数与范围。不要用parseInt让25abc悄悄变成25，这会让输入约定失去确定性。',
'缺失、空字符串和零是不同情况。下面要求一到一百二十整数分钟，只有符合约定才输出，失败不会被伪装成合法零分钟。',
'分别尝试25、0、1.5和25abc，再解释为什么拒绝。真实CLI使用者需要知道如何修正输入，而不只是看见无缘无故的undefined。'
],`const args=['25'];const raw=args[0];const n=raw===undefined||raw.trim()===''?NaN:Number(raw);console.log(args.length===1&&Number.isInteger(n)&&n>=1&&n<=120?n:'参数无效');`,'25',
[['process.argv','命令行参数来源。'],['Number','明确数值转换。'],['整数范围','按业务约束验证。']],
['25abc应默默解析为25吗？','不应，按完整约定拒绝','应该，前缀数字足够','所有文字都当0','宽松转换会掩盖输入错误。'],
['验证边界120分钟。',"args=['25']","args=['120']",'120'],['修复最低分钟比较方向写反。','n>=1','n<=1'],
['解析固定阅读参数12，要求1到50整数页。',`const args=['12'],raw=args[0],pages=raw===undefined||raw.trim()===''?NaN:Number(raw);console.log(args.length===1&&Number.isInteger(pages)&&pages>=1&&pages<=50?pages:'页数无效');`,'12']),
n(14,'标准输出、错误输出与返回值','把可供下游使用的数据和诊断信息分清。',[
'CLI程序可能被另一个程序调用，标准输出最好遵守明确格式。调试说明混在JSON前面，会让下游解析失败，即使人眼看起来仍能读懂。',
'本课只把一行JSON写到标准输出。console.error适合诊断信息，函数return则把值交还调用者，三者不是同一种输出通道。',
'JSON.stringify负责序列化，直接打印对象的调试格式不等于协议JSON。字段名称和类型应稳定，便于其他工具继续处理。',
'真实失败还可设置非零退出码，由调用者判断执行是否成功。不要仅写一行“失败”却仍以成功状态结束，后面会单独练退出约定。',
'将终端结果作为文本再次JSON.parse验证，确认没有夹杂提示。机器可读与人类可读可以兼顾，但要放在合适位置。'
],`function summary(){return {course:'Node',minutes:25};}console.log(JSON.stringify(summary()));`,'{"course":"Node","minutes":25}',
[['标准输出','按约定交付程序结果。'],['console.error','诊断信息通道。'],['return','把值交还调用者。']],
['函数return等于打印到终端吗？','不等于','永远相同','只有JSON相同','返回值与输出通道不同。'],
['分钟改为30。','minutes:25','minutes:30','{"course":"Node","minutes":30}'],['修复序列化了函数本身而非返回值。','JSON.stringify(summary())','JSON.stringify(summary)'],
['输出一行阅读JSON，书名星图，页数12。',`function book(){return {title:'星图',pages:12};}console.log(JSON.stringify(book()));`,'{"title":"星图","pages":12}']),
n(8,'环境变量与显式默认值','读取配置并校验，不把密钥写进源码。',[
'环境变量把部署配置和业务代码分开，但进程读到的通常仍是字符串。端口、数量和模式都需要解析与检查，名字大写不代表值一定正确。',
'本例临时设置一个不敏感教学模式，只影响当前进程。真实密钥由安全配置提供，不写进讲义、仓库、URL或调试输出，也不把process.env整体打印。',
'空字符串与缺失要分清。nullish默认只处理null或undefined，逻辑或则还会覆盖空串和零；应该按字段实际约定选择。',
'重要配置在生产中不宜猜默认，必要时阻止启动并给出明确诊断。教学模式可以有默认，数据库地址等则要另定义验证规则。',
'先运行practice，再改review观察。这里只演示读取方式，不会真正切换网站环境，更不会修改用户已有系统环境设置。'
],`process.env.STUDY_MODE='practice';const mode=process.env.STUDY_MODE??'read';console.log(mode);`,'practice',
[['process.env','当前进程环境配置。'],['??','仅缺失时采用默认值。'],['配置校验','环境文字也属于输入边界。']],
['环境中的数字是否无需验证？','仍需解析和验证','只要大写名字就正确','一定已是number','环境来源不消除输入边界。'],
['模式改为review。',"='practice'","='review'",'review'],['修复读取了拼错的配置名。','process.env.STUDY_MODE??','process.env.STUDY_MODES??'],
['读取演示阅读模式BOOK_MODE，设置为notes。',`process.env.BOOK_MODE='notes';const mode=process.env.BOOK_MODE??'read';console.log(mode);`,'notes']),
n(15,'错误传播与退出码','让调用者区分业务失败与正常结果。',[
'程序失败不能只靠一条红色文字判断，调用者通常读取退出码。0通常表示成功，非零表示失败，约定应与实际结果一致。',
'process.exit会立即终止进程，可能打断尚未完成的输出和清理。普通异步脚本优先设置exitCode并让资源自然释放，不用强制退出掩盖资源泄漏。',
'下面把失败映射成一个可测试的结果对象，最后输出映射，不在教学网页里故意把整个执行判成异常。真正CLI可在输出诊断后设置对应exitCode。',
'可恢复业务错误与编程缺陷要分开，不能catch所有异常后总返回0分钟。错误信息应足够定位但不泄露秘密或完整私有请求。',
'把ok切换为true比较状态码，再用本地子进程验证约定。清楚传播失败，后续自动化测试才不会把失败当作通过。'
],`function result(ok){return ok?{exitCode:0,message:'完成'}:{exitCode:1,message:'失败'};}console.log(JSON.stringify(result(false)));`,'{"exitCode":1,"message":"失败"}',
[['exitCode','进程结束状态约定。'],['process.exit','可能打断清理和输出。'],['失败传播','不能伪装成正常业务值。']],
['普通异步脚本失败后更稳妥的结束方式是什么？','设置exitCode并完成资源收尾','立刻强制exit无论任务状态','永远返回0','结束状态与资源清理都要可靠。'],
['观察成功状态。','result(false)','result(true)','{"exitCode":0,"message":"完成"}'],['修复失败被映射为成功退出码。',"{exitCode:1,message:'失败'}","{exitCode:0,message:'失败'}"],
['为阅读结果映射状态：完成返回0，未完成返回2，输出未完成案例。',`function status(done){return {exitCode:done?0:2,done};}console.log(JSON.stringify(status(false)));`,'{"exitCode":2,"done":false}'])
]],
['模块、工程与依赖',[
n(2,'CommonJS模块与职责','分清标准库导入和自有模块接口。',[
'模块把职责与局部变量组织起来，不能指望另一个文件自动读到这里的局部名称。CommonJS通过require导入，通过module.exports公开接口。',
'本例先导入node:path处理路径，标准库随Node提供，不需额外安装。自己的模块一般用相对路径引用，路径与包名承担不同定位规则。',
'path.join按平台组织路径，扩展名用extname读取，不靠手写固定反斜杠。本课只输出扩展名，避免跨平台分隔符造成无关差异。',
'保存为main.cjs可明确CommonJS模式。在type为module项目里的普通js文件采用另一套规则，遇到require不可用先检查文件与工程配置。',
'把文件名改为json再运行，检查是扩展名而非整个名称。模块边界清楚，后面才能拆分业务与HTTP处理。'
],`const path=require('node:path');const filename=path.join('notes','lesson.md');console.log(path.extname(filename));`,'.md',
[['require','CommonJS导入。'],['node:path','标准路径工具。'],['module.exports','公开模块接口。']],
['node:path需要先npm安装吗？','不需要','每次启动都需安装','中文路径才需安装','标准库随运行时提供。'],
['读取json扩展名。','lesson.md','lesson.json','.json'],['修复输出了文件名而非扩展名。','path.extname(filename)','path.basename(filename)'],
['为reading.txt输出扩展名。',`const path=require('node:path');const filename=path.join('books','reading.txt');console.log(path.extname(filename));`,'.txt']),
n(16,'module.exports与公开接口','明确导出对象，避免只改exports局部引用。',[
'CommonJS文件内部的变量默认局部。module.exports是require最终拿到的导出值，exports起初只是它的一个便捷引用，并非永远绑定的特殊变量。',
'给exports加属性与直接把exports换成新对象不同。后者只改局部引用，未必改变module.exports，这是初学拆文件时常见的迷惑点。',
'下面定义remaining并显式公开，再通过导出接口调用。示例在单文件内验证接口形状，实际拆分时另一个cjs文件通过require取得它。',
'业务函数返回值，外层决定输出，避免模块一导入就启动服务器或打印大量诊断。明确接口能减少导入时意外副作用。',
'分别测试剩余正数和超过目标归零，再拆成两个本地文件复现。不要把复制两个函数当作模块复用。'
],`function remaining(goal,done){return Math.max(0,goal-done);}module.exports={remaining};console.log(module.exports.remaining(30,18));`,'12',
[['module.exports','决定CommonJS公开值。'],['exports','最初指向导出对象的局部引用。'],['模块接口','公开必要能力而非所有局部实现。']],
['直接exports={remaining}一定改变module.exports吗？','不一定，只重设了局部引用','一定完全等价','会自动启动服务器','赋值和给原对象加属性不同。'],
['已完成改为20。','remaining(30,18)','remaining(30,20)','10'],['修复计算方向相反。','goal-done','done-goal'],
['导出阅读剩余页数函数，目标50、已读12。',`function pages(total,read){return Math.max(0,total-read);}module.exports={pages};console.log(module.exports.pages(50,12));`,'38']),
n(17,'ES模块与动态import','分清两种模块模式和异步导入结果。',[
'ES模块使用import和export，通常由mjs扩展名或package的type声明决定。不要在不匹配的文件环境中混写语法，再把报错当成依赖没安装。',
'本课从CommonJS内动态import标准库，导入返回Promise，等待后取得模块命名空间。这样保留当前单文件运行方式，也能观察ES模块的读取形式。',
'动态import不代表自动加载远程任意网址，Node模块解析仍有明确规则。真实按需加载要考虑导入失败和模块副作用。',
'ES模块没有CommonJS完全相同的__filename约定，需要按对应环境取得文件URL。当前例子只处理path工具，不为不需要的路径增加兼容层。',
'运行后观察扩展名，和require版本对照。先确定模块模式，再讨论组织风格，不能只把关键字换一下就认为迁移完成。'
],asyncCode(`const path=await import('node:path');console.log(path.extname('lesson.json'));`),'.json',
[['import()','异步导入模块。'],['命名空间','导入结果提供公开导出。'],['模块模式','由扩展名和工程配置等决定。']],
['动态import返回什么？','Promise','一定是同步字符串','浏览器DOM节点','调用者需处理异步结果。'],
['读取md扩展名。','lesson.json','lesson.md','.md'],['修复输出了文件名。','path.extname','path.basename'],
['用动态import读取reading.txt扩展名。',asyncCode(`const path=await import('node:path');console.log(path.extname('reading.txt'));`),'.txt']),
n(18,'package与npm脚本','读懂工程约定，不把安装依赖当运行程序。',[
'package.json记录工程元信息、脚本和依赖，npm install安装依赖，npm run某脚本执行约定命令，两者职责不同。标准库不因写入package才可使用。',
'本例用对象观察start与test命令，不实际访问包仓库或安装任何东西。脚本里的相对路径通常从工程目录理解，需要与真实文件对应。',
'lock文件帮助记录解析后的版本，npm ci适合按锁文件进行可重复安装。不要删除锁文件来掩盖依赖冲突，先解释版本约束与兼容性。',
'安装脚本可能执行代码，陌生依赖需要核对来源和必要性。当前课程尽量使用标准库，不为了几行功能引入一串包。',
'把start指向main.cjs，再在自己的独立练习目录建立package实际运行。项目声明和命令存在，不等于已经部署或自动开放接口。'
],`const pkg={name:'study-cli',private:true,scripts:{start:'node main.cjs',test:'node --test'}};console.log(pkg.scripts.start);`,'node main.cjs',
[['scripts','工程命令约定。'],['lock文件','记录依赖解析版本。'],['npm ci','按锁文件安装的常见方式。']],
['npm install与npm run start相同吗？','不同，安装与运行分工不同','完全相同','都自动部署公开网址','工程步骤需逐一验证。'],
['入口改为app.cjs。','node main.cjs','node app.cjs','node app.cjs'],['修复读取了测试脚本。','pkg.scripts.start','pkg.scripts.test'],
['声明阅读工具的start脚本为node reading.cjs并输出命令。',`const pkg={name:'reading-tool',private:true,scripts:{start:'node reading.cjs'}};console.log(pkg.scripts.start);`,'node reading.cjs']),
n(19,'模块缓存与共享状态','识别重复导入与重新创建对象的不同。',[
'同一个CommonJS模块通常按解析身份缓存，重复require不一定重新执行模块顶层代码。若模块顶层保存可变状态，多个调用者可能读到同一份事实。',
'本例两次导入同一个标准模块，比较引用是否一致。它帮助观察缓存与身份，不表示所有不同写法的路径都一定解析成同一模块。',
'业务数据若应按请求隔离，不宜无意存进进程全局模块对象。服务端长期运行时，这类共享尤其容易把不同用户记录混在一起。',
'需要独立实例时导出创建函数，在函数内建立状态。不要为重置业务数据反复手动清require缓存，那会引入更难理解的依赖行为。',
'运行引用比较，再在独立练习里导出工厂观察两个对象不同。明确何时共享，才能可靠设计后面的内存接口。'
],`const first=require('node:path'),second=require('node:path');console.log(first===second);`,'true',
[['模块身份','解析结果影响缓存。'],['共享状态','顶层可变数据可能被多处共用。'],['创建函数','按需求生成独立实例。']],
['每次require同一个模块都必定重新执行吗？','不一定，通常有缓存','一定','只有文件很大才缓存','缓存会影响顶层副作用和共享状态。'],
['比较不同标准库引用。',"second=require('node:path')","second=require('node:os')",'false'],['修复把同一模块误判为不同。','first===second','first!==second'],
['用工厂创建两份独立阅读计数并比较身份。',`function create(){return {pages:0};}const a=create(),b=create();a.pages=2;console.log(a===b);console.log(b.pages);`,'false\n0'])
]],
['异步执行与失败传播',[
n(3,'Promise与执行顺序','先预测同步和微任务，再实际验证。',[
'Promise表示未来结果及其处理，不等于每一步都新建线程。then登记的回调会在当前同步工作之后执行，不能插到尚未完成的语句中间。',
'下面先打印开始，登记已解决Promise的回调，再打印结束。Promise已经解决，也不意味着then立即同步调用。',
'本例没有真实网络等待，只观察调用栈和微任务。不要用一次输出推导所有定时器与I/O的相对顺序，它们还有自己的阶段和条件。',
'需要依赖结果时使用then或await组织，不用同步空循环等待。阻塞当前线程会让异步任务没有机会完成，并拖慢所有请求。',
'先写三行顺序预测再运行，改变结果文字复测。能够解释为什么结束先出现，比只背“异步”两个字更重要。'
],`console.log('开始');Promise.resolve('资料就绪').then(value=>console.log(value));console.log('结束');`,'开始\n结束\n资料就绪',
[['Promise','未来结果及其处理。'],['then','登记成功处理。'],['微任务','同步工作后处理的一类队列。']],
['已解决Promise的then会立即插入同步代码吗？','不会','一定会','只要回调短就会','回调登记与当前同步执行不同。'],
['结果改为课程就绪。','资料就绪','课程就绪','开始\n结束\n课程就绪'],['修复结束标记写错。',"console.log('结束')","console.log('资料就绪')"],
['写阅读准备顺序：进入、离开同步、阅读就绪。',`console.log('进入');Promise.resolve('阅读就绪').then(text=>console.log(text));console.log('离开同步');`,'进入\n离开同步\n阅读就绪']),
n(4,'async、await与失败路径','等待结果并保留明确失败原因。',[
'async函数总是返回Promise，await让当前异步函数等待依赖结果后继续，并不会把整个Node进程锁住。其他任务仍可有机会执行。',
'本例read对null抛出错误，正常数字则返回。调用方try/catch处理失败，不把所有异常悄悄变成合法的0分钟。',
'await遇到拒绝会沿当前控制流抛出，需要由合适边界处理。只写async不写处理，调用者仍可能收到未处理的拒绝。',
'异步返回和资源清理分别考虑，文件与服务器后面会用finally收尾。不能靠强制process.exit让尚未结束的工作看似消失。',
'先运行25，再改成null比较。成功与失败信息都能解释，才说明掌握依赖与错误路径。'
],`async function read(value){if(value===null)throw Error('缺少时长');return value;}(async()=>{try{console.log(await read(25));}catch(error){console.log(error.message);}})();`,'25',
[['async','返回Promise的函数。'],['await','等待依赖结果。'],['catch','在明确边界处理失败。']],
['await是否会自动让不可靠输入成功？','不会','会，错误都消失','仅数字会','等待不替代验证。'],
['改为读取30分钟。','read(25)','read(30)','30'],['修复传入了缺失值。','read(25)','read(null)'],
['写阅读页数异步读取，null报缺少页数，演示12页。',`async function pages(value){if(value===null)throw Error('缺少页数');return value;}(async()=>{try{console.log(await pages(12));}catch(e){console.log(e.message);}})();`,'12']),
n(20,'回调与promisify','把错误优先回调转换为可等待接口。',[
'部分Node接口使用回调，第一个参数表示错误，后面才是结果。promisify按这种约定转换成Promise，不能随意套在所有回调函数上。',
'下面演示函数通过queueMicrotask回调，正常给出二倍值，负数通过Error报告。转换后await读取结果，拒绝进入catch。',
'回调约定应该只完成一次，不能先报成功又报失败。真实第三方API若回调格式特殊，需要按其文档适配，不靠promisify猜业务参数。',
'同步抛出与异步回调错误也有差别，处理边界要清楚。当前例子保持确定输入，先验证转换是否保留原本失败原因。',
'修改为负数并检查错误，不应得到一个看起来正常的负时长。异步写法变了，业务规则不能跟着丢失。'
],asyncCode(`const {promisify}=require('node:util');function double(n,callback){queueMicrotask(()=>n<0?callback(Error('不能为负')):callback(null,n*2));}const read=promisify(double);try{console.log(await read(5));}catch(e){console.log(e.message);}`),'10',
[['promisify','转换错误优先回调接口。'],['错误优先','第一个回调参数代表错误。'],['一次完成','每次调用应有确定结果。']],
['promisify能不看约定转换任意回调吗？','不能，应符合相应回调约定','可以，所有回调一样','只看函数名','转换工具有适用边界。'],
['输入改为8。','read(5)','read(8)','16'],['修复二倍计算成三倍。','n*2','n*3'],
['用promisify包装页数加一的错误优先回调，读取9得到10。',asyncCode(`const {promisify}=require('node:util');function next(n,cb){queueMicrotask(()=>n<0?cb(Error('页数无效')):cb(null,n+1));}const read=promisify(next);console.log(await read(9));`),'10']),
n(21,'定时器与事件循环边界','不把延迟当作准点承诺。',[
'setTimeout指定的是可以执行前的最小等待门槛之一，不是精确时钟预约。当前线程忙碌或系统调度都会让实际回调更晚出现。',
'本例同时登记Promise微任务和零延迟计时器。只比较有明确约定的顺序：当前同步输出先结束，Promise回调再执行，计时器随后处理。',
'不要任意断言顶层setImmediate和setTimeout在所有情形都有固定顺序。I/O回调等执行位置会影响阶段，实验应明确自己的上下文。',
'计时器资源需要在不用时取消，持续interval尤其如此。测学习时间的业务应按时间戳计算差值，而不单纯数回调次数。',
'运行几次核对顺序，再把延迟调大观察等待。确定行为和不保证的时间应分别描述，避免把偶然速度当语言规则。'
],`console.log('同步');setTimeout(()=>console.log('计时器'),0);Promise.resolve().then(()=>console.log('微任务'));`,'同步\n微任务\n计时器',
[['setTimeout','延迟门槛，不是精确预约。'],['事件循环','组织不同异步阶段。'],['阻塞','长同步计算会延后其他任务。']],
['setTimeout(0)是否承诺立即执行？','不承诺','承诺先于同步代码','自动创建独立CPU核心','回调仍需等待相应调度。'],
['延迟改为10毫秒。',"'计时器'),0)","'计时器'),10)",'同步\n微任务\n计时器'],['修复微任务标记写错。',"console.log('微任务')","console.log('计时器')"],
['写阅读顺序，同步进入、微任务准备、计时提醒。',`console.log('阅读进入');Promise.resolve().then(()=>console.log('阅读准备'));setTimeout(()=>console.log('阅读提醒'),5);`,'阅读进入\n阅读准备\n阅读提醒']),
n(22,'拒绝处理与finally','清理等待状态，但不掩盖真实结果。',[
'Promise可能成功也可能拒绝，finally用于两种结果都需要执行的收尾。它不是catch，不会自动把错误转换成成功值。',
'下面任务拒绝，catch打印明确原因，finally记录清理。链式返回仍有传播规则，finally里再抛错会覆盖原本结果，不能随便写可能失败的大段业务。',
'等待状态、临时资源和订阅都要安排清理，但业务错误应该保留。无论成功失败都显示“完成全部学习”会误导实际状态。',
'不要只在then末尾清理，因为拒绝路径可能跳过它。异步函数中try/finally也表达同样收尾思想，可按结构选择。',
'运行失败与成功两条链，确认清理始终发生一次。收尾动作能可靠执行，后面的HTTP与文件例子才不会留下资源。'
],`Promise.reject(Error('读取失败')).then(()=>console.log('成功')).catch(e=>console.log(e.message)).finally(()=>console.log('已清理'));`,'读取失败\n已清理',
[['catch','处理拒绝。'],['finally','不论结果都执行收尾。'],['错误传播','收尾不能随意覆盖原因。']],
['finally等于catch吗？','不等于','相同，都会吞掉错误','只有无返回值才相同','收尾和处理失败职责不同。'],
['失败原因改为资料缺失。','读取失败','资料缺失','资料缺失\n已清理'],['修复清理标记重复报成功。',"console.log('已清理')","console.log('成功')"],
['写阅读失败链，输出书籍缺失并始终提示阅读收尾。',`Promise.reject(Error('书籍缺失')).catch(e=>console.log(e.message)).finally(()=>console.log('阅读收尾'));`,'书籍缺失\n阅读收尾'])
]],
['并发、回调与取消',[
n(23,'错误优先回调','先处理失败，再读取成功参数。',[
'错误优先回调通常约定callback(error,value)，error为空才继续使用value。把错误对象当业务数据计算，会让真正原因变成一串更难理解的异常。',
'本例read用queueMicrotask保持异步回调，负输入报错，合法输入返回分钟。调用方在错误分支输出提示并return，避免失败后还继续打印undefined。',
'成功和失败都只能完成一次。一个函数既调用callback又抛出无法关联的异步异常，会让调用者难以形成可靠结果约定。',
'回调并非过时就可以不学，现有接口与事件中仍会遇到。理解约定后再用promisify转换，先保证业务语义不变。',
'分别用合法与负数运行，核对一次调用只打印一条结果。异步接口的正确性包含失败路径，而不是只接收成功值。'
],`function read(n,cb){queueMicrotask(()=>n<0?cb(Error('无效时长')):cb(null,n));}read(25,(error,value)=>{if(error){console.log(error.message);return;}console.log(value);});`,'25',
[['callback','异步完成通知。'],['错误优先','先检查第一个参数。'],['return','失败处理后停止当前分支。']],
['回调第一个参数是Error时应先做什么？','处理错误并停止成功路径','继续计算value','把Error当分钟','失败不能继续当合法结果。'],
['改为读取40分钟。','read(25,','read(40,','40'],['修复把合法输入传成负数。','read(25,','read(-25,'],
['读取12页，负数报告页数无效，成功只输出页数。',`function pages(n,cb){queueMicrotask(()=>n<0?cb(Error('页数无效')):cb(null,n));}pages(12,(e,n)=>{if(e){console.log(e.message);return;}console.log(n);});`,'12']),
n(24,'Promise.all与结果顺序','并发等待独立任务，不按完成先后排列结果。',[
'两个互不依赖的读取可以同时发起，Promise.all等待全部成功。结果数组按传入顺序对应，而不是谁先完成就排第一。',
'下面HTML延迟二十毫秒，CSS延迟一毫秒，仍输出HTML、CSS。不要用时间先后猜结果身份，每项的来源应该明确。',
'任一Promise拒绝会让all拒绝，但其他任务不会因此自动取消。如果任务需要取消，要明确传递支持的信号，不能把拒绝理解成撤销全部工作。',
'只有依赖关系允许时才并发，第二步需要第一步结果就仍要等待。盲目一次发数千请求还会耗尽资源，后面单独限制并发数量。',
'调换输入数组顺序观察输出，再添加失败任务测试catch。性能优化不能牺牲结果归属与错误边界。'
],asyncCode(`const delay=(name,ms)=>new Promise(resolve=>setTimeout(()=>resolve(name),ms));const values=await Promise.all([delay('HTML',20),delay('CSS',1)]);console.log(values.join(','));`),'HTML,CSS',
[['Promise.all','等待全部成功。'],['输入顺序','结果按输入位置对应。'],['独立任务','没有依赖才适合并发。']],
['Promise.all结果默认按什么顺序？','传入顺序','完成先后','字符串长度','完成速度不改变输入位置身份。'],
['第一项改为Vue。',"delay('HTML',20)","delay('Vue',20)",'Vue,CSS'],['修复输出反转了来源顺序。','values.join','values.reverse().join'],
['并发取得星图与远行，星图更慢但输出仍先星图。',asyncCode(`const read=(title,ms)=>new Promise(resolve=>setTimeout(()=>resolve(title),ms));const books=await Promise.all([read('星图',15),read('远行',1)]);console.log(books.join(','));`),'星图,远行']),
n(25,'allSettled与部分成功','让独立结果保留自己的成功失败状态。',[
'若两份资料互不替代，一份失败不必抹掉另一份成功。Promise.allSettled等待全部结束，并为每项保留fulfilled或rejected状态。',
'下面一项成功、一项缺失，分别读取value和reason。不能把每项都当value，也不能把reason直接序列化后期待自动出现可读错误信息。',
'部分成功的界面应告诉用户缺了哪项，不能仅显示全部成功。业务要求全部满足时仍可选all，工具应该服从真实规则。',
'allSettled同样不会自动限流或取消任务。它组织的是结果，不代表资源请求已经得到合理控制。',
'将两项都改为成功再比较格式，检查每条状态。对失败有明确表示，比用空字符串填洞更利于后续修正。'
],asyncCode(`const results=await Promise.allSettled([Promise.resolve('HTML'),Promise.reject(Error('CSS缺失'))]);console.log(results.map(x=>x.status==='fulfilled'?x.value:x.reason.message).join('|'));`),'HTML|CSS缺失',
[['allSettled','保留每项成功或失败。'],['fulfilled','结果从value读取。'],['rejected','原因从reason读取。']],
['部分成功时应怎样表达？','保留各项实际状态','全部写成成功','全部删除不说明','结果应忠实于每项事实。'],
['缺失原因改为CSS超时。','CSS缺失','CSS超时','HTML|CSS超时'],['修复成功与失败分支条件反了。',"x.status==='fulfilled'","x.status==='rejected'"],
['组织两本书结果，一本星图成功，一本缺失并给出原因。',asyncCode(`const values=await Promise.allSettled([Promise.resolve('星图'),Promise.reject(Error('远行缺失'))]);console.log(values.map(x=>x.status==='fulfilled'?x.value:x.reason.message).join('|'));`),'星图|远行缺失']),
n(26,'限制并发数量','让独立工作有上限，保留输出顺序。',[
'Promise.all一次启动所有任务可能占满接口连接或文件资源。小型批处理可以使用固定数量worker，每个worker按索引领取下一项工作。',
'下面有四个任务，两个worker共享next编号，在await前同步领取索引。结果按原索引保存，不因为完成速度不同而乱序。',
'active与peak仅用于观察实验最大并发，finally保证任务结束后计数恢复。真实任务可能失败，需要明确整体终止还是逐项收集，本例先采用失败传播。',
'并发不是CPU并行，两个worker仍可能在同一事件循环中协作。计算密集任务不能靠堆Promise就自动使用多个核心。',
'运行后应得到双倍结果和峰值二。改成一个worker应峰值一；用实际峰值证明限流，而不是只看代码里写了数字二。'
],asyncCode(`const input=[1,2,3,4],output=[];let next=0,active=0,peak=0;async function worker(){while(next<input.length){const i=next++;active++;peak=Math.max(peak,active);try{await new Promise(r=>setTimeout(r,5));output[i]=input[i]*2;}finally{active--;}}}await Promise.all([worker(),worker()]);console.log(output.join(','));console.log(peak);`),'2,4,6,8\n2',
[['并发上限','限制同时进行的工作。'],['索引领取','在等待前分配任务身份。'],['结果归位','按输入索引保存输出。']],
['增加Promise数量会自动增加CPU核心吗？','不会','一定会','只有数组会','异步并发与CPU并行不同。'],
['只启动一个worker。','[worker(),worker()]','[worker()]','2,4,6,8\n1'],['修复任务计算成三倍。','input[i]*2','input[i]*3'],
['用一个worker顺序处理页码1到3，每项加10并保留顺序。',asyncCode(`const input=[1,2,3],out=[];async function worker(){for(let i=0;i<input.length;i++){await new Promise(r=>setTimeout(r,1));out[i]=input[i]+10;}}await worker();console.log(out.join(','));`),'11,12,13']),
n(27,'AbortController与可取消等待','给支持信号的异步操作传递取消意图。',[
'用户离开页面后，旧工作可能已经没有价值。AbortController发出取消信号，只有真正支持并接收该信号的操作才会响应，不会神奇终止任何任意函数。',
'Node的timers/promises提供支持signal的等待。下面创建等待后立即取消，catch识别AbortError，并打印已取消，不把用户主动取消当成业务损坏。',
'计时器Promise与普通setTimeout回调的接口不同，使用前应读参数约定。取消信号也可传给fetch，后面会结合请求超时验证。',
'取消等待不保证撤销服务器已执行写入。真实保存仍需幂等和业务协议，不能把abort当数据库回滚。',
'观察程序快速退出，不应等一秒后再打印完成。资源及时收尾能改善体验，也让测试不必依靠长时间睡眠。'
],asyncCode(`const {setTimeout:wait}=require('node:timers/promises');const controller=new AbortController();const task=wait(1000,'完成',{signal:controller.signal});controller.abort();try{console.log(await task);}catch(e){if(e.name!=='AbortError')throw e;console.log('已取消');}`),'已取消',
[['AbortController','发出取消意图。'],['signal','传递给支持取消的操作。'],['AbortError','常见取消错误名称。']],
['abort是否能撤销服务器已经完成的写入？','不能保证','一定能','仅小数据能','取消等待不同于业务回滚。'],
['取消提示改为本次等待取消。','已取消','本次等待取消','本次等待取消'],['修复没有真正调用abort。','controller.abort();','controller.abort;'],
['做可取消阅读等待，取消后只打印阅读已取消。',asyncCode(`const {setTimeout:wait}=require('node:timers/promises');const c=new AbortController();const task=wait(500,'阅读完成',{signal:c.signal});c.abort();try{console.log(await task);}catch(e){if(e.name!=='AbortError')throw e;console.log('阅读已取消');}`),'阅读已取消'])
]],
['文件、目录与安全路径',[
n(9,'文件读取与错误收尾','读取明确来源，区分不存在与其他错误。',[
'文件读取可能因路径、权限和编码失败，不能假定文件永远存在。异步readFile返回Promise，只有等待后才取得内容，失败需要保留可定位原因。',
'本例先在自己的临时目录准备一份已知文字，再读取它，不搜索用户其他资料。路径由程序创建并持有，实验结束前会核对范围再清理。',
'utf8明确把字节解码成文字，不指定编码常得到Buffer。读取后判断已知文本是否含readFile，用布尔结果避免不同机器的完整绝对路径暴露到输出。',
'catch中区分预期缺失与其他异常会更利于诊断。本课正常路径不需要先access检查再读取，因为检查与实际读取之间仍可能变化。',
'先运行已知文本读取，再把读取文件名改错练缺失路径。不要为了学习读取去修改不认识的文件，实验应有明确归属和收尾。'
],fileCode(`const file=path.join(dir,'source.txt');await fs.writeFile(file,'教学readFile片段','utf8');try{const text=await fs.readFile(file,'utf8');console.log(text.includes('readFile'));}catch(e){console.log('读取失败');}`),'true',
[['readFile','异步取得文件内容。'],['utf8','按UTF-8解码。'],['__filename','CommonJS当前文件路径。']],
['先access再read就能保证文件不会变化吗？','不能，中间仍可能变化','一定能','只在中文路径不能','直接操作并处理错误仍必要。'],
['检查一个肯定不存在的标记。',"includes('readFile')","includes('不存在的课程标记XYZ')",'false'],['修复只查开头导致遗漏中间标记。',"text.includes('readFile')","text.startsWith('readFile')"],
['准备阅读文本并读回，判断是否包含星图。',fileCode(`const file=path.join(dir,'reading.txt');await fs.writeFile(file,'今天阅读星图','utf8');const text=await fs.readFile(file,'utf8');console.log(text.includes('星图'));`),'true']),
n(28,'临时文件写入与清理','只操作实验自己创建的目录。',[
'练文件写入先建立专用临时目录，避免覆盖已有作业。mkdtemp创建独立目录，程序保存自己得到的绝对路径，不凭宽泛文件名猜测删除对象。',
'下面写入一份UTF-8学习笔记，再读回核对。路径通过path.join构造，跨平台不靠手工拼反斜杠，文本编码也保持一致。',
'finally清理实验目录前核对它直接属于临时根且带专用前缀。只清理程序创建的目录，不对用户提供的任意路径递归删除。',
'writeFile默认可能覆盖同名内容，需要拒绝覆盖时使用wx等明确选项。真实持久记录还涉及并发、崩溃恢复和备份，当前示例不冒充数据库。',
'运行后应读到同样中文并自然退出，再确认临时资源释放。文件内容正确与写入范围正确都需要验证。'
],fileCode(`const file=path.join(dir,'note.txt');await fs.writeFile(file,'理解事件循环','utf8');console.log(await fs.readFile(file,'utf8'));`),'理解事件循环',
[['mkdtemp','建立独立实验目录。'],['writeFile','写入指定文件。'],['finally','实验结束清理已确认范围。']],
['递归清理前最重要的范围是什么？','程序确实创建且已核对的目录','任何用户输入路径','所有旧文件','实验清理不能扩大范围。'],
['笔记内容改为理解模块边界。','理解事件循环','理解模块边界','理解模块边界'],['修复写入后读取了不存在的文件。',"path.join(dir,'note.txt')","path.join(dir,'missing','note.txt')"],
['在专用临时目录写入书名星图并读回，结束清理。',fileCode(`const file=path.join(dir,'book.txt');await fs.writeFile(file,'星图','utf8');console.log(await fs.readFile(file,'utf8'));`),'星图']),
n(29,'追加记录与换行约定','区分覆盖和追加，按完整行保存。',[
'writeFile默认写入整份内容，appendFile在末尾追加。日志与逐条记录需要先确定文件格式，不能把多个JSON对象直接黏在一起当一份合法JSON。',
'本例每条文字后保留换行，读取后按换行拆成记录。过滤空行只用于这种已约定格式，不用它掩盖真实正文中有意义的空白。',
'两个追加操作顺序await，避免同一文件并行写入造成不确定顺序。大量并发写入需要统一队列或存储系统，不是堆更多Promise。',
'所有操作仍在专用临时目录，finally核对后清理。它演示文件行为，不提供跨用户记录隔离、权限和账号持久化。',
'先追加两条，再读出顺序；把append误改覆盖会丢第一条。可复现的数据丢失比一段泛泛提醒更能帮助理解区别。'
],fileCode(String.raw`const file=path.join(dir,'notes.txt');await fs.writeFile(file,'HTML\n','utf8');await fs.appendFile(file,'CSS\n','utf8');const lines=(await fs.readFile(file,'utf8')).trim().split('\n');console.log(lines.join(','));`),'HTML,CSS',
[['appendFile','在末尾追加。'],['格式约定','每条记录如何分隔。'],['顺序等待','保证当前实验写入次序。']],
['把两个JSON对象直接拼接会自动成为合法JSON吗？','不会','会，JSON会自动分组','只要有中文就会','文件格式需明确设计。'],
['第二条改为Vue。',"'CSS\\n'","'Vue\\n'",'HTML,Vue'],['修复追加误写为覆盖。','fs.appendFile','fs.writeFile'],
['追加两条阅读记录星图与远行，再按行输出书名。',fileCode(String.raw`const file=path.join(dir,'books.txt');await fs.writeFile(file,'星图\n','utf8');await fs.appendFile(file,'远行\n','utf8');console.log((await fs.readFile(file,'utf8')).trim().split('\n').join(','));`),'星图,远行']),
n(30,'目录枚举与稳定排序','区分目录项类型，不依赖文件系统返回顺序。',[
'目录枚举返回顺序不应作为业务排序保证。需要按名称展示就明确排序，不能因为本机刚好有序就把偶然结果当作规范。',
'withFileTypes取得Dirent，可用isFile区分普通文件与目录。本例只统计自己创建的txt与json，额外子目录不算文件。',
'文件名不是完整安全路径，后续操作仍需放进已知实验根。来自外部目录的符号链接等还需要额外策略，不能因枚举成功就随意跟随。',
'本例在临时目录创建内容并在finally清理，确保不会扫描学生实际书库。学习重点是条目类型和排序，不是读取越多文件越专业。',
'核对输出固定为a.txt,b.json；增添一个目录不应混入文件清单。可重复输出让测试能真正发现过滤错误。'
],fileCode(`await fs.writeFile(path.join(dir,'b.json'),'{}');await fs.writeFile(path.join(dir,'a.txt'),'笔记');await fs.mkdir(path.join(dir,'folder'));const entries=await fs.readdir(dir,{withFileTypes:true});console.log(entries.filter(x=>x.isFile()).map(x=>x.name).sort().join(','));`),'a.txt,b.json',
[['Dirent','目录项及其类型信息。'],['isFile','区分普通文件。'],['显式排序','不依赖枚举偶然顺序。']],
['readdir默认顺序应当作业务保证吗？','不应，需要时明确排序','应该，所有系统一样','只有中文无序','输出约定由程序明确建立。'],
['把a.txt改为c.txt。','a.txt','c.txt','b.json,c.txt'],['修复过滤成了目录。','x.isFile()','x.isDirectory()'],
['创建两份阅读文件并按名称列出，不包含子目录。',fileCode(`await fs.writeFile(path.join(dir,'read.txt'),'阅读');await fs.writeFile(path.join(dir,'book.json'),'{}');await fs.mkdir(path.join(dir,'drafts'));const entries=await fs.readdir(dir,{withFileTypes:true});console.log(entries.filter(x=>x.isFile()).map(x=>x.name).sort().join(','));`),'book.json,read.txt']),
n(31,'路径边界与目录穿越','先限制允许的相对路径，不只检查字符串前缀。',[
'用户传入../可能让路径跳出预期目录，根目录字符串前缀也容易误认相邻目录。先resolve候选，再用relative检查边界，拒绝绝对或向上跳出的结果。',
'本例是词法路径检查，不实际读取文件。只允许根目录下的相对路径，绝对输入直接拒绝，空或根目录本身也不作为允许文件。',
'relative得到..或以分隔符连接的..开头表示越界，不能只看文件名是否带点号。Windows和其他平台的路径规则不同，应使用当前平台工具。',
'这个检查不解决符号链接穿透、并发替换或权限问题。真实文件服务需要受控目录、允许清单和相应文件系统策略，别把短函数叫完整沙箱。',
'分别测试note.txt和../secret，前者允许后者拒绝。准确说明保护边界，比给出一个看似万能的安全函数更可靠。'
],`const path=require('node:path');const root=path.resolve('study-files');function allowed(name){if(typeof name!=='string'||!name||path.isAbsolute(name))return false;const relative=path.relative(root,path.resolve(root,name));return relative!==''&&relative!=='..'&&!relative.startsWith('..'+path.sep)&&!path.isAbsolute(relative);}console.log(allowed('note.txt'));console.log(allowed('../secret'));`,'true\nfalse',
[['path.relative','比较候选与根目录关系。'],['目录穿越','相对路径可能跳出范围。'],['词法边界','不等于符号链接与权限隔离。']],
['词法路径检查解决所有符号链接问题吗？','不能','能，resolve会读取所有权限','只要字符串短就能','字符串路径与真实文件系统不同。'],
['合法文件改为reading.md。','note.txt','reading.md','true\nfalse'],['修复漏掉向上目录前缀判断。',"!relative.startsWith('..'+path.sep)","true"],
['写仅允许txt文件名的允许清单，不接受路径分隔与上跳。',`const names=new Set(['reading.txt','notes.txt']);function allowed(name){return typeof name==='string'&&names.has(name);}console.log(allowed('reading.txt'));console.log(allowed('../notes.txt'));`,'true\nfalse'])
]],
['Buffer、编码与流式处理',[
n(32,'Buffer与文字字节数','区分字符计数和网络字节长度。',[
'JavaScript字符串长度不等于UTF-8字节数，中文字符通常占多个字节。正文大小、文件协议和Buffer操作应按字节处理，不能用text.length替代所有长度检查。',
'下面一个学字在字符串中长度是一，按UTF-8编码为三字节。Buffer表示原始字节，解码需要知道编码，不是自动识别所有二进制文件。',
'字符串length本身也不是所有人类可见字符数量，代理对与组合字符还有额外规则。当前先明确字节与JS编码单元这两个边界。',
'分配Buffer时用from或alloc等安全方式，不把未初始化内存当作可公开数据。网络服务不能将意外旧内容输出给其他用户。',
'改成两个中文字符比较，再用ASCII对照。后续限制请求正文大小会复用字节概念，不能只按表面文字长度猜流量。'
],`const text='学';console.log(Buffer.byteLength(text,'utf8'));console.log(text.length);`,'3\n1',
[['Buffer','原始字节序列。'],['byteLength','计算指定编码字节数。'],['字符串长度','与UTF-8字节数不同。']],
['中文请求大小能直接用text.length作为字节数吗？','不能','永远可以','只在Windows可以','编码字节与字符串单位不同。'],
['把文字改为学习。',"text='学'","text='学习'",'6\n2'],['修复把字符长度当字节长度。',"Buffer.byteLength(text,'utf8')",'text.length'],
['比较星图的UTF-8字节数与字符串长度。',`const title='星图';console.log(Buffer.byteLength(title,'utf8'));console.log(title.length);`,'6\n2']),
n(33,'分块解码与StringDecoder','避免多字节字符被分块截断后损坏。',[
'网络和文件流按块到达，分块边界不保证刚好位于字符之间。把每块各自toString再拼接，可能让一个中文字符被解成替代符号。',
'StringDecoder会保留尚不完整的字节，等下一块补全后再解码。下面故意在第一个字符中间切块，完整输出仍应是学会。',
'最后用end处理剩余内容，不能丢掉结尾。若上游字节本来就损坏，正确解码工具也不能凭空恢复原始资料，需要报告真实质量。',
'也可让流设置合适编码，由其处理分块文字，但二进制数据不能乱转字符串。先确定输入是文字还是字节协议。',
'将切块位置改为一字节和两字节都试一次，确认结果一致。分块测试能揭露只用ASCII示例看不到的问题。'
],`const {StringDecoder}=require('node:string_decoder');const bytes=Buffer.from('学会','utf8'),decoder=new StringDecoder('utf8');const text=decoder.write(bytes.subarray(0,2))+decoder.end(bytes.subarray(2));console.log(text);`,'学会',
[['StringDecoder','跨块保留不完整字符字节。'],['subarray','取得字节视图。'],['end','完成解码收尾。']],
['流块边界是否保证在字符边界？','不保证','中文一定保证','只有第一块保证','传输块与文字编码边界不同。'],
['内容改为星图。','学会','星图','星图'],['修复逐块单独解码造成乱码。',"decoder.write(bytes.subarray(0,2))+decoder.end(bytes.subarray(2))","bytes.subarray(0,2).toString('utf8')+bytes.subarray(2).toString('utf8')"],
['把阅读两个字在第一字节处拆开，正确跨块解码。',`const {StringDecoder}=require('node:string_decoder');const data=Buffer.from('阅读'),d=new StringDecoder('utf8');console.log(d.write(data.subarray(0,1))+d.end(data.subarray(1)));`,'阅读']),
n(34,'Readable与异步遍历','逐块消费数据，不假设一次得到全部内容。',[
'大文件或网络正文可以分块读取，Readable提供统一流接口。for await能够等待下一块并在正常结束时完成，不必自己把事件拼成一堆状态。',
'本例用Readable.from创建确定的教学块，再逐块收集输出。它没有真实大文件，目的是先理解消费顺序与完成边界。',
'即使使用流，若最终仍把所有块拼进一个字符串，也没有降低最终内存占用。真正大数据处理应边读边转换或写出，并对累计量设上限。',
'流可能出错，异步遍历放在适合的try/catch或外层失败边界。不要只监听data不处理error，再把进程崩溃当网络随机问题。',
'运行后确认块顺序，再改成空块数组。流的结束是有意义状态，不能为了等“更多数据”让空输入永远不退出。'
],asyncCode(`const {Readable}=require('node:stream');const input=Readable.from(['HTML','CSS']);const chunks=[];for await(const chunk of input)chunks.push(chunk);console.log(chunks.join(','));`),'HTML,CSS',
[['Readable','可读数据流。'],['异步遍历','等待并逐块消费。'],['累计内存','流不自动消除全部缓冲。']],
['读流后把所有内容拼接是否一定省内存？','不一定，最终仍可能全部缓冲','一定','只要用await就零内存','处理方式决定实际内存边界。'],
['第二块改为Vue。',"['HTML','CSS']","['HTML','Vue']",'HTML,Vue'],['修复收集时反转顺序。','chunks.push(chunk)','chunks.unshift(chunk)'],
['用Readable逐块读取星图和远行并保留顺序。',asyncCode(`const {Readable}=require('node:stream');const names=[];for await(const part of Readable.from(['星图','远行']))names.push(part);console.log(names.join('|'));`),'星图|远行']),
n(35,'Transform与pipeline','把读取、转换、写出组成有错误传播的管道。',[
'流式加工可以分为来源、转换和目标三段。Transform接收块并生成新块，pipeline连接它们并帮助传播错误和完成信号。',
'本例把两块英文课程名转为大写，再交给Writable收集。转换回调要调用一次，目标写入回调同样要结束，否则整个管道可能一直等待。',
'await pipeline完成后才输出最终内容，不能在刚建立管道时就假定所有数据已到达。同步定义结构与异步处理完成是两件事。',
'转换中文编码时仍要考虑块边界，本课只处理ASCII大写，不把逐块toString的简写说成通用多字节文本解析器。',
'故意让转换回调报错，确认管道拒绝并由外层处理。可靠收尾让流处理可用于后面真实文件与HTTP。'
],asyncCode(`const {Readable,Transform,Writable}=require('node:stream');const {pipeline}=require('node:stream/promises');const chunks=[];const upper=new Transform({transform(chunk,encoding,callback){callback(null,chunk.toString('utf8').toUpperCase());}});const sink=new Writable({write(chunk,encoding,callback){chunks.push(chunk.toString());callback();}});await pipeline(Readable.from(['html','css']),upper,sink);console.log(chunks.join(','));`),'HTML,CSS',
[['Transform','处理输入块并输出新块。'],['pipeline','连接流并传播完成或错误。'],['callback','告知当前块已处理。']],
['什么时候读取最终管道结果？','等待pipeline完成后','刚创建Transform就一定完成','只看来源数组长度','建立管道不等于处理结束。'],
['第二块换为vue。',"['html','css']","['html','vue']",'HTML,VUE'],['修复未转换为大写。',"chunk.toString('utf8').toUpperCase()","chunk.toString('utf8')"],
['用管道把book和read转换大写并输出。',asyncCode(`const {Readable,Transform,Writable}=require('node:stream');const {pipeline}=require('node:stream/promises');const out=[];await pipeline(Readable.from(['book','read']),new Transform({transform(chunk,e,cb){cb(null,chunk.toString().toUpperCase());}}),new Writable({write(chunk,e,cb){out.push(chunk.toString());cb();}}));console.log(out.join('|'));`),'BOOK|READ']),
n(36,'写入背压与drain','让生产速度服从下游处理能力。',[
'Writable.write返回false时，表示当前缓冲需要让生产方暂停继续塞数据，而不是表示这块数据一定丢失。忽略它会让内存持续增长。',
'本例把highWaterMark设为一字节，写入abc触发false，等待drain后再结束。实际写入回调故意稍后完成，方便观察背压边界。',
'drain表示可以继续考虑写入，不等于整个流已经全部finish。end后再等待finish，才能说当前目标已完成所有写入。',
'多数管道场景优先使用pipeline自动协调，不必手工重写背压循环。本课单独展示机制，帮助读懂底层返回值和事件。',
'核对输出先false再abc，程序自然结束。返回false不是错误，真正失败仍通过error等路径处理。'
],asyncCode(`const {Writable}=require('node:stream');const {once}=require('node:events');let text='';const sink=new Writable({highWaterMark:1,write(chunk,e,cb){setImmediate(()=>{text+=chunk.toString();cb();});}});const canContinue=sink.write('abc');console.log(canContinue);if(!canContinue)await once(sink,'drain');sink.end();await once(sink,'finish');console.log(text);`),'false\nabc',
[['背压','下游处理能力约束生产速度。'],['drain','缓冲恢复后可继续写入。'],['finish','目标写入完成边界。']],
['write返回false表示什么？','应暂停继续写入等待合适信号','当前块一定被删除','程序必定异常退出','背压是流量协调而非直接错误。'],
['内容改为book。',"sink.write('abc')","sink.write('book')",'false\nbook'],['修复收集时没有保存内容。','text+=chunk.toString()','text+chunk.toString()'],
['用pipeline把两个阅读块送入小缓冲Writable，等待完成再输出。',asyncCode(`const {Readable,Writable}=require('node:stream');const {pipeline}=require('node:stream/promises');let text='';await pipeline(Readable.from(['read','book']),new Writable({highWaterMark:1,write(chunk,e,cb){setImmediate(()=>{text+=chunk.toString();cb();});}}));console.log(text);`),'readbook'])
]],
['URL、方法与真实HTTP',[
n(5,'URL与查询参数','使用标准解析器，分清缺失与空值。',[
'URL包含路径、查询和片段等部分，按问号等号手工切割容易误处理编码和重复参数。标准URL与searchParams让结构和数据分开。',
'下面把相对地址放在固定基址下，读取pathname和course。基址只用于解析，不会真的访问这个示例网站，所以无需外部网络。',
'get在缺失时返回null，参数存在但为空时返回空字符串。默认行为应按实际业务决定，不能把两种状态永远混成一个假值。',
'解析成功不代表课程id已合法，页码、范围和权限仍需进一步验证。URL解码也不是安全授权，不能直接把参数当文件路径读取。',
'分别试中文、空词和缺失，核对读取结果。先掌握结构再写HTTP路由，能减少看似随机的匹配失败。'
],`const url=new URL('/lessons?course=Java&page=2','https://study.example');console.log(url.pathname);console.log(url.searchParams.get('course'));`,'/lessons\nJava',
[['URL','解析地址结构。'],['searchParams','读取或组织查询参数。'],['null','参数缺失标记。']],
['缺失参数与空参数相同吗？','不同','永远相同','只取决于长度','以 URLSearchParams.get 为例，地址没有 q 参数时得到 null，含有 ?q= 时得到空字符串。若用简单的真假判断，两者都会落入同一分支；要区分“没传”和“传了空值”，先判断参数是否存在。'],
['课程参数改为Rust。','course=Java','course=Rust','/lessons\nRust'],['修复读取了错误参数名。',"get('course')","get('courses')"],
['解析reading路径并读取book=星图，不访问网络。',`const url=new URL('/reading?book='+encodeURIComponent('星图'),'https://study.example');console.log(url.pathname);console.log(url.searchParams.get('book'));`,'/reading\n星图']),
n(37,'重复参数与编码','按协议明确单值、多值和特殊字符。',[
'同一个查询键可能出现多次，get只取一个，getAll才能读出全部。接口若只允许单值，应明确拒绝重复，不能让不同层各自取不同值。',
'本例使用URLSearchParams添加两门课和一个包含加号的笔记。工具负责编码，读取后仍得到原始文字，不需要自己再拼百分号。',
'空格和加号在表单查询编码中有特定关系，手工替换容易把真正加号变空格。编码和解码应该由对应标准工具完成。',
'不要把敏感学习记录全部放URL，浏览器历史、日志和分享都可能携带它。可公开筛选与私密内容要用适合的通道。',
'核对两门课顺序和a+b原样恢复，再添加空参数。先明确协议允许什么，再让客户端和服务端使用同样规则。'
],`const params=new URLSearchParams();params.append('course','HTML');params.append('course','CSS');params.set('note','a+b');console.log(params.getAll('course').join(','));console.log(new URLSearchParams(params.toString()).get('note'));`,'HTML,CSS\na+b',
[['getAll','取得同键全部值。'],['编码','保留参数中的特殊字符。'],['重复键规则','接口应明确允许还是拒绝。']],
['仅允许单值参数时遇到重复键应如何？','按明确协议拒绝或处理','不同层随便取一个','自动当作权限通过','各层对输入解释必须一致。'],
['第二门课改为Vue。',"append('course','CSS')","append('course','Vue')",'HTML,Vue\na+b'],['修复多值读取只拿到第一个。',"params.getAll('course').join(',')","params.get('course')"],
['为两本中文书建立重复book参数并读回，验证加号不丢失。',`const q=new URLSearchParams();q.append('book','星图');q.append('book','远行');q.set('note','读+写');const parsed=new URLSearchParams(q.toString());console.log(parsed.getAll('book').join('|'));console.log(parsed.get('note'));`,'星图|远行\n读+写']),
n(38,'方法、幂等与状态决策','读取和修改用不同方法表达。',[
'HTTP方法表达操作语义，GET通常读取，POST通常提交创建。不能只看路径就修改数据，否则预取、刷新或重复访问都可能产生意外副作用。',
'本课用纯函数判断同一路径允许的方法，GET成功，POST按当前只读规则返回405，未知路径返回404。实际405还应提供Allow头，后面会接真实响应。',
'幂等指重复同一操作对服务器目标状态的影响约定，不等于响应文字永远完全一样。POST不能因为前端按钮禁用就自动变成服务端幂等。',
'方法、路径和权限是三层不同问题。GET方法合法仍可能无权访问某条私人学习记录，不能只匹配一个字符串就返回所有数据。',
'用GET、POST和未知路径逐项验证。协议决策能先独立测试，再由HTTP层负责实际接收和序列化。'
],`function status(method,path){if(path!=='/lessons')return 404;return method==='GET'?200:405;}console.log(status('GET','/lessons'));console.log(status('POST','/lessons'));console.log(status('GET','/missing'));`,'200\n405\n404',
[['GET/POST','方法表达操作意图。'],['405','路径存在但方法不允许。'],['幂等','重复操作的状态影响约定。']],
['只读路径不允许POST通常是什么状态？','405','永远200','必须伪装404所有场景','方法与路径错误可分开表达。'],
['把第二次请求改为GET。',"status('POST','/lessons')","status('GET','/lessons')",'200\n200\n404'],['修复方法判断反了。',"method==='GET'?200:405","method==='GET'?405:200"],
['为只读books路径写方法规则，验证GET成功和DELETE不允许。',`function status(method,path){if(path!=='/books')return 404;return method==='GET'?200:405;}console.log(status('GET','/books'));console.log(status('DELETE','/books'));`,'200\n405']),
n(7,'路由与状态码','先用可测试函数描述接口决策。',[
'路由需要共同检查方法与路径，已知读取返回课程清单，未匹配返回明确404。把决策抽成函数，便于先验证规则，不必每次都手工启动服务器。',
'下面函数只返回对象，不监听端口。状态码与数据分开组织，调用者可以检查是否成功，而不是从一段中文猜测业务结果。',
'这里按本课简单协议将未匹配组合都当404，上一课展示了更细405区分。真实接口选择哪种公开语义应一致，不应让不同客户端各猜一套。',
'错误不应全部包成200，否则空清单与没找到接口很难区分。鉴权、参数验证、序列化仍属于实际HTTP层后续工作。',
'先测试POST不匹配，再改GET验证200，最后试未知路径。结果清楚，才便于把函数接到真实HTTP请求。'
],`function route(method,path){if(method==='GET'&&path==='/lessons')return {status:200,data:['Java']};return {status:404,data:[]};}console.log(route('POST','/lessons').status);`,'404',
[['路由决策','根据方法和路径选择行为。'],['状态码','明确表达处理结果。'],['纯函数','便于独立验证协议。']],
['没有匹配的接口是否应伪装成功？','不应，应按协议返回错误','应全返回200','按钮绿色就成功','结果需要让调用者准确判断。'],
['验证GET正常路径。',"route('POST','/lessons')","route('GET','/lessons')",'200'],['修复忽略方法导致POST读取成功。',"method==='GET'&&path==='/lessons'","path==='/lessons'"],
['写books只读路由，返回星图并验证未知路径404。',`function route(method,path){if(method==='GET'&&path==='/books')return {status:200,data:['星图']};return {status:404,data:[]};}console.log(JSON.stringify(route('GET','/books')));console.log(route('GET','/missing').status);`,'{"status":200,"data":["星图"]}\n404']),
n(10,'HTTP服务器与实际请求','实际监听、请求、读取正文并停止服务。',[
'只写路由函数还不是实际HTTP服务。本课用node:http监听127.0.0.1随机端口，再由同一程序发起真实请求，读取正文后关闭服务器。',
'端口零表示让系统分配可用端口，address取得实际值。仅监听本机避免把教学实验随意公开，结果不依赖固定4175或其他用户正在使用的端口。',
'等待listening后才请求，等待正文读取后才收尾。server.close和连接处理必须明确，不能因为控制台输出正确就留下进程一直运行。',
'响应正文与状态码都可由客户端验证，监听成功只证明服务启动，不代表真实请求链路已通。实验不访问外部网址。',
'运行后应输出课程就绪并自然结束，修改正文再复测。后面扩展JSON接口，仍保留同样资源关闭边界。'
],httpCode(String.raw`res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});res.end('课程就绪');`,`const response=await fetch(base);console.log(await response.text());`),'课程就绪',
[['createServer','建立HTTP服务。'],['随机端口','避免固定端口冲突。'],['关闭资源','请求结束后释放连接与监听。']],
['仅监听成功等于请求链路已验证吗？','不等于，还需实际请求和读取','等于','打印端口就代表响应正确','启动和端到端结果是不同证据。'],
['响应正文改为练习就绪。','课程就绪','练习就绪','练习就绪'],['修复响应正文不符合约定。',"res.end('课程就绪')","res.end('尚未就绪')"],
['建立本机阅读服务，真实请求后输出阅读就绪并关闭。',httpCode(String.raw`res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});res.end('阅读就绪');`,`const r=await fetch(base);console.log(await r.text());`),'阅读就绪'])
]],
['请求正文与接口校验',[
n(39,'有上限的JSON正文读取','按字节限制内存，分开大小和语法错误。',[
'HTTP正文是流，不能假设一次data就收到全部JSON。先按字节累计，再解析完整内容，并在超过上限时停止继续保存，避免任意正文耗尽内存。',
'本课readJSON使用请求事件组织读取，超限后拒绝并丢弃已收集内容，后续块不再进入数组。请求错误和中断也通过同一失败边界返回。',
'无效UTF-8或JSON语法错误返回400，与正文过大413分开，成功仍需业务字段检查。Content-Type不符合约定时应拒绝，这一节只发送明确application/json的实验请求。',
'限制内存不代表可以无限接收流量，生产还要请求超时、代理限制与连接治理。本地实验每次都关闭本机随机端口，不公开接收外部请求。',
'依次发合法JSON、破损JSON和超限JSON，核对200、400、413。只测短英文成功，发现不了中文字节和大小边界。'
],httpCode(String.raw`try{await readJSON(req,40);res.writeHead(200);res.end('ok');}catch(e){res.writeHead(e.status||500);res.end(e.message);}`,`for(const body of ['{}','{',JSON.stringify({text:'a'.repeat(60)})]){const r=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body});console.log(r.status);await r.text();}`,readJSONSource),'200\n400\n413',
[['正文上限','按字节控制累计内存。'],['400/413','语法无效与内容过大不同。'],['流完成','完整正文后再解析。']],
['合法JSON就一定是合法业务记录吗？','不一定，还需结构校验','一定','只要不超过1KB就一定','语法和业务规则分层。'],
['将大小上限放宽到100字节。','readJSON(req,40)','readJSON(req,100)','200\n400\n200'],['修复超限保护被移除。','if(size>limit)','if(false)'],
['独立检查Buffer正文的字节上限，中文星图6字节，上限5拒绝。',`const body=Buffer.from('星图','utf8');console.log(body.length<=5?'允许':'正文过大');`,'正文过大']),
n(40,'响应头、状态与方法允许','响应正文与协议语义保持一致。',[
'接口返回JSON时要设置合适Content-Type，调用者才能准确解释正文。状态码表达结果，不能返回一段错误文字却仍固定200。',
'下面只允许GET，其他方法返回405并带Allow: GET。客户端真实发POST，核对状态、允许方法和JSON错误字段，三者共同表达规则。',
'响应头必须在正文发送之前设置，不能end之后再补。中文文本需要明确编码，JSON序列化也应保持稳定结构。',
'缓存策略、跨域和认证各自有用途，随意加Access-Control-Allow-Origin星号不等于修复权限。此例只验证本机请求，不提供跨域私人数据。',
'把请求改成GET检查成功，再用POST回归拒绝。实际协议可观察，学生才知道如何调试前后端协作。'
],httpCode(String.raw`res.setHeader('Content-Type','application/json; charset=utf-8');if(req.method!=='GET'){res.writeHead(405,{'Allow':'GET'});res.end(JSON.stringify({error:'方法不允许'}));return;}res.writeHead(200);res.end(JSON.stringify({ok:true}));`,`const r=await fetch(base,{method:'POST'});console.log(r.status);console.log(r.headers.get('allow'));console.log((await r.json()).error);`),'405\nGET\n方法不允许',
[['Content-Type','正文解释约定。'],['Allow','声明当前允许的方法。'],['响应顺序','先头部再正文。']],
['405响应可用什么头表达允许方法？','Allow','随意改标题','只加Cookie','让调用者理解协议。'],
['错误文字改为请使用GET。','方法不允许','请使用GET','405\nGET\n请使用GET'],['修复拒绝响应误报成功。',"res.writeHead(405,{'Allow':'GET'})","res.writeHead(200,{'Allow':'GET'})"],
['建只读阅读接口，对POST返回405与Allow，读取JSON错误。',httpCode(String.raw`res.setHeader('Content-Type','application/json');if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});res.end(JSON.stringify({error:'只读资料'}));return;}res.end(JSON.stringify({books:[]}));`,`const r=await fetch(base,{method:'POST'});console.log(r.status);console.log((await r.json()).error);`),'405\n只读资料']),
n(41,'内存清单的创建与读取','完成一次POST再GET，明确数据寿命。',[
'真正接口应把方法、正文、校验、状态和数据组织在一起。本课创建一条内存课程，再通过GET读回，验证两次真实请求共享同一个服务实例状态。',
'为了集中展示流程，正文限制一千字节，只接受非空标题，创建返回201。编号由服务端生成，不信任客户端随意提供的id。',
'GET返回序列化数组，所有数据只在当前进程。关闭服务后记录消失，不叫数据库保存，更不具备多用户隐私隔离。',
'完整生产接口还要数据库、鉴权、并发与错误日志等。本课明确是单进程练习，先让一条完整路径可运行，再逐步增加规则。',
'核对创建状态201和读回标题，改为空白确认400。若POST只返回成功却没真正加入列表，后续GET会揭露问题。'
],httpCode(String.raw`res.setHeader('Content-Type','application/json');if(req.method==='GET'){res.end(JSON.stringify(items));return;}if(req.method!=='POST'){res.writeHead(405,{Allow:'GET, POST'});res.end('{}');return;}let data;try{data=await readJSON(req,1000);}catch(e){res.writeHead(e.status||400);res.end('{}');return;}if(!data||typeof data.title!=='string'||!data.title.trim()){res.writeHead(400);res.end('{}');return;}const item={id:nextId++,title:data.title.trim()};items.push(item);res.writeHead(201);res.end(JSON.stringify(item));`,`const created=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:'HTML'})});console.log(created.status);await created.text();const r=await fetch(base);const list=await r.json();console.log(list.map(x=>x.title).join(','));`,`${readJSONSource}\nconst items=[];let nextId=1;`),'201\nHTML',
[['201','创建成功。'],['服务端id','由状态所有者分配身份。'],['内存寿命','进程停止后不会自动保留。']],
['内存列表写入成功等于数据库持久化吗？','不等于','等于，JSON会永久保存','只要状态201就等于','状态寿命需要明确。'],
['创建课程改为CSS。',"title:'HTML'","title:'CSS'",'201\nCSS'],['修复创建后没有加入列表。','items.push(item);','/* 未保存到内存 */'],
['写只读内存书单接口，真实GET取得星图。',httpCode(String.raw`res.setHeader('Content-Type','application/json');if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});res.end('{}');return;}res.end(JSON.stringify([{id:1,title:'星图'}]));`,`const r=await fetch(base);console.log((await r.json())[0].title);`),'星图']),
n(42,'结构验证与合法零','显式检查对象、字段类型和业务范围。',[
'接口输入可能是null、数组、字符串或对象，JSON合法不保证结构正确。验证应先检查容器，再检查字段类型，避免读取null.minutes直接抛出意外异常。',
'下面只允许普通非数组对象，minutes为有限非负数字，done为布尔值。零分钟合法，不应因为是假值就被当成缺失。',
'是否拒绝未知字段应按协议约定，本例只挑选并使用明确字段，不把任意输入展开写入内部状态。授权与数据类型也需要分别检查。',
'Number.isFinite不会像全局isFinite那样悄悄把字符串转成数字。输入类型要清楚，25这个字符串不自动等于数字25。',
'依次验证合法零、文字数字和null，得到true、false、false。失败应指向可修正规则，不应在catch里全部算成已完成零分钟。'
],`function valid(x){return !!x&&typeof x==='object'&&!Array.isArray(x)&&typeof x.minutes==='number'&&Number.isFinite(x.minutes)&&x.minutes>=0&&typeof x.done==='boolean';}console.log(valid({minutes:0,done:false}));console.log(valid({minutes:'25',done:true}));console.log(valid(null));`,'true\nfalse\nfalse',
[['容器检查','先确认能读取哪些字段。'],['有限数','拒绝NaN和无穷。'],['合法零','不与缺失混淆。']],
['0分钟是否必须当作缺失？','不，按本课规则是合法值','必须，所有假值都是缺失','只看字段名','合法值和存在性不同。'],
['将文字25改为数字25。',"minutes:'25'",'minutes:25','true\ntrue\nfalse'],['修复把零分钟也拒绝。','x.minutes>=0','x.minutes>0'],
['验证书籍页数为0到50整数，拒绝字符串和null。',`function valid(x){return !!x&&typeof x==='object'&&!Array.isArray(x)&&Number.isInteger(x.pages)&&x.pages>=0&&x.pages<=50;}console.log(valid({pages:0}));console.log(valid({pages:'12'}));console.log(valid(null));`,'true\nfalse\nfalse']),
n(6,'JSON解析与类型校验','把语法和业务字段错误分层。',[
'JSON.parse只负责把合法JSON文字转成值，数字、数组和null都是合法JSON。想要一条学习时长记录，还必须继续检查类型与范围。',
'下面解析负五分钟，再通过valid判断是否有限非负数字。容器检查放在字段访问前，避免某些合法JSON根值让验证函数自己崩溃。',
'语法错误应由解析边界处理，字段错误由业务验证说明。把所有失败变成0，会与真正零分钟混淆，破坏后续学习统计。',
'真实HTTP还应先限制正文大小，不要解析任意大字符串。此例固定输入，集中验证“能解析”和“符合约定”是两件事。',
'分别改成40、0、文字数字、缺失字段与null。只有正确类型和范围通过，才能进入后续接口处理。'
],`const value=JSON.parse('{"minutes":-5}');function valid(x){return !!x&&typeof x==='object'&&!Array.isArray(x)&&typeof x.minutes==='number'&&Number.isFinite(x.minutes)&&x.minutes>=0;}console.log(valid(value)?value.minutes:'无效时长');`,'无效时长',
[['JSON.parse','解析语法，不保证业务结构。'],['Number.isFinite','只接受有限数字。'],['校验','在输入边界确认约定。']],
['JSON解析成功后还需做什么？','验证结构和业务范围','立即信任所有字段','删除所有错误提示','合法语法不保证合法记录。'],
['改为合法40分钟。','"minutes":-5','"minutes":40','40'],['修复负数界限错误。','x.minutes>=0','x.minutes>=-100'],
['解析阅读JSON并验证0页合法，页数是非负整数。',`const value=JSON.parse('{"pages":0}');function valid(x){return !!x&&typeof x==='object'&&!Array.isArray(x)&&Number.isInteger(x.pages)&&x.pages>=0;}console.log(valid(value)?value.pages:'无效页数');`,'0'])
]],
['客户端请求、缓存与事件',[
n(43,'fetch超时与取消','让等待有结束边界，区分主动超时。',[
'请求可能一直没有完成，客户端应设置等待边界。AbortSignal.timeout可给支持signal的fetch提供超时，错误名称帮助区分等待超限与HTTP状态失败。',
'本例本机服务延迟一百毫秒，客户端二十毫秒超时。只访问127.0.0.1，最后关闭服务器和连接，程序不会把超时实验留成后台常驻服务。',
'超时取消的是客户端等待，不保证服务端业务没有执行。GET重试与POST重复写入要分开设计，不能看到超时就盲目重发所有请求。',
'真实项目还要区分DNS、连接、读取正文等阶段，当前先验证一条总等待边界。超时数值应按环境测量，不把课堂二十毫秒当生产默认。',
'运行应显示请求超时，再把等待阈值放宽观察成功。设置超时必须真的传入请求，创建一个controller不使用并不起作用。'
],httpCode(String.raw`await new Promise(resolve=>setTimeout(resolve,100));res.end('课程就绪');`,`try{const r=await fetch(base,{signal:AbortSignal.timeout(20)});console.log(await r.text());}catch(e){if(e.name!=='TimeoutError'&&e.name!=='AbortError')throw e;console.log('请求超时');}`),'请求超时',
[['AbortSignal.timeout','生成限时取消信号。'],['超时','与HTTP失败分开。'],['取消边界','不等于撤销服务端写入。']],
['客户端超时能证明服务端没执行吗？','不能','一定能','只要错误叫TimeoutError就能','等待结果未知与没有执行不同。'],
['超时放宽到500毫秒。','AbortSignal.timeout(20)','AbortSignal.timeout(500)','课程就绪'],['修复信号未传入fetch。','{signal:AbortSignal.timeout(20)}','{}'],
['建延迟阅读接口，使用10毫秒限时请求并报告阅读超时。',httpCode(String.raw`await new Promise(r=>setTimeout(r,80));res.end('阅读就绪');`,`try{const r=await fetch(base,{signal:AbortSignal.timeout(10)});console.log(await r.text());}catch(e){if(e.name!=='TimeoutError'&&e.name!=='AbortError')throw e;console.log('阅读超时');}`),'阅读超时']),
n(44,'客户端HTTP失败与格式错误','先检查状态，再解析并验证响应。',[
'fetch拿到HTTP500响应通常不会自动拒绝，调用者需要检查ok。若直接取JSON字段，可能把错误正文当课程数据，显示一片undefined。',
'下面服务故意返回500，客户端给出HTTP 500并读完正文释放连接。正常成功后仍需要验证字段类型，状态成功也不是结构正确的保证。',
'不要catch后无条件返回空清单，那会让用户把服务故障当作确实没有资料。错误应保留清楚原因，并允许按业务规则重试。',
'响应可能不是JSON，解析也会失败，真实客户端应统一处理这些边界。本例用固定失败先验证状态路径，避免混入外部服务不确定性。',
'把服务改成200再观察不同路径，确认检查由实际响应决定。服务启动、HTTP完成与业务可用是三层证据。'
],httpCode(String.raw`res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'教学失败'}));`,`const r=await fetch(base);if(!r.ok){await r.text();console.log('HTTP '+r.status);}else{const d=await r.json();console.log(d);}`),'HTTP 500',
[['response.ok','检查HTTP成功范围。'],['JSON解析','还可能存在格式错误。'],['错误保留','不能伪装成合法空列表。']],
['fetch遇500一定自动进入catch吗？','不一定，应检查ok','一定','仅中文错误会','传输和协议状态不同。'],
['失败状态改为503。','res.writeHead(500,','res.writeHead(503,','HTTP 503'],['修复失败状态未识别。','if(!r.ok)','if(r.ok)'],
['请求一个本机404阅读接口，输出状态错误并读完正文。',httpCode(String.raw`res.writeHead(404);res.end('没有书籍');`,`const r=await fetch(base);await r.text();console.log(r.ok?'成功':'HTTP '+r.status);`),'HTTP 404']),
n(45,'有限重试与幂等约束','只对适合的操作按上限重试。',[
'短暂失败可能通过重试恢复，但无限重试会放大流量并拖垮服务。先明确操作是否适合重试、哪些状态可重试以及总次数上限。',
'本例只重试GET的503，最多两次，中间等待五毫秒。服务第一次503第二次成功，客户端输出实际尝试次数和课程正文。',
'其他状态不盲目重试，POST写入更不能因为超时就重复执行。真实服务可约定幂等键，客户端仍需理解其保存和冲突规则。',
'每次读取或丢弃响应正文，避免连接资源长期滞留。失败重试也应受整体超时与取消影响，课堂短等待只用于确定实验。',
'改成一次上限应失败，恢复两次才成功。测试要能看出上限真正起作用，而不只是代码里写了retry变量。'
],httpCode(String.raw`attempts++;if(attempts===1){res.writeHead(503);res.end('稍后');return;}res.end('课程就绪');`,`let result='';let tries=0;for(let i=0;i<2;i++){tries++;const r=await fetch(base);const text=await r.text();if(r.ok){result=text;break;}if(r.status!==503||i===1)throw Error('无法读取');await new Promise(resolve=>setTimeout(resolve,5));}console.log(tries);console.log(result);`,`let attempts=0;`),'2\n课程就绪',
[['有限重试','次数和条件都有界限。'],['GET','通常更适合安全读取重试。'],['幂等键','真实写入去重需要协议。']],
['所有POST超时都应立即重发吗？','不应，可能已经写入','应该，前端没结果就没执行','次数多总更安全','未知结果需要业务去重约定。'],
['成功正文改为资料就绪。','课程就绪','资料就绪','2\n资料就绪'],['修复上限过小导致无法恢复。','i<2','i<1'],
['写只读阅读请求，第一次503第二次200，最多两次并输出阅读就绪。',httpCode(String.raw`attempts++;res.writeHead(attempts===1?503:200);res.end(attempts===1?'稍后':'阅读就绪');`,`for(let i=0;i<2;i++){const r=await fetch(base);const text=await r.text();if(r.ok){console.log(text);break;}if(r.status!==503||i===1)throw Error('失败');}`,`let attempts=0;`),'阅读就绪']),
n(46,'有界缓存与过期时间','缓存不替代事实来源与权限校验。',[
'重复读取同一份公开资料可以缓存，但缓存需要容量与过期规则。无上限Map会随查询增长，旧数据也不能永远当作当前事实。',
'本例使用传入的时间值，便于确定地测试过期，不用让测试真的等待一分钟。命中未过期项复用，超过寿命重新加载，最多保留两项。',
'真实缓存键需要包含影响结果的条件，私人记录还应包含用户身份边界。不能只用课程名让不同用户的成绩共用同一条缓存。',
'这个简单淘汰按插入顺序，范围仅两项教学缓存，不称作完整LRU或分布式一致性方案。需求增长后再选择实际存储。',
'同一键在0和5读取只加载一次，20时过期再次加载。把时间作为依赖能让边界测试快速且可重复。'
],`const cache=new Map();let loads=0;function get(key,now){const hit=cache.get(key);if(hit&&hit.expires>now)return hit.value;const value=key+':'+(++loads);if(cache.size>=2)cache.delete(cache.keys().next().value);cache.set(key,{value,expires:now+10});return value;}console.log(get('HTML',0));console.log(get('HTML',5));console.log(get('HTML',20));`,'HTML:1\nHTML:1\nHTML:2',
[['TTL','缓存有效时间。'],['容量上限','防止无限增长。'],['缓存键','必须包含真实结果身份。']],
['私人学情缓存只按课程名分组安全吗？','不安全，需考虑用户身份','安全，课程相同即成绩相同','只要Map很小就安全','缓存同样受权限边界约束。'],
['将键全部改为Vue。','HTML','Vue','Vue:1\nVue:1\nVue:2'],['修复过期判断方向相反。','hit.expires>now','hit.expires<now'],
['写一个只缓存一本书十个时间单位的读取函数，验证过期重新读取。',`let cache=null,reads=0;function get(now){if(cache&&cache.until>now)return cache.title;const title='星图:'+ ++reads;cache={title,until:now+10};return title;}console.log(get(0));console.log(get(5));console.log(get(11));`,'星图:1\n星图:1\n星图:2']),
n(47,'EventEmitter与监听清理','区分订阅、一次监听与移除。',[
'事件让一个来源通知多个接收者，EventEmitter的on登记监听，emit触发。默认监听回调在emit过程中同步调用，不应一看事件就当作另一个线程。',
'本例完成事件增加计数，两次触发后用off移除相同函数，再触发不应继续增加。移除时换一个新箭头函数不能匹配原监听。',
'once适合只处理第一次事件，但持续订阅仍要按资源拥有者清理。长期服务不断添加不移除会形成重复处理和内存问题。',
'error事件有特别约定，真实来源需明确监听或传播，不能把所有事件都按普通自定义名称处理。本节先验证一个受控完成事件。',
'核对最终计数二和监听数量零。清理是可观察行为，不是写一个空函数就算释放资源。'
],`const {EventEmitter}=require('node:events');const bus=new EventEmitter();let count=0;function done(){count++;}bus.on('done',done);bus.emit('done');bus.emit('done');bus.off('done',done);bus.emit('done');console.log(count);console.log(bus.listenerCount('done'));`,'2\n0',
[['EventEmitter','进程内事件通知。'],['off','移除相同监听引用。'],['once','仅一次处理。']],
['emit默认调用监听是否一定异步？','不一定，通常同步调用','永远新线程','只要名字是done就异步','事件通知和异步调度不同。'],
['移除前少触发一次。',"bus.emit('done');bus.emit('done');","bus.emit('done');",'1\n0'],['修复使用新函数无法移除原监听。',"bus.off('done',done)","bus.off('done',()=>count++)"],
['用once记录第一次阅读事件，重复emit仍只有一次。',`const {EventEmitter}=require('node:events');const bus=new EventEmitter();let reads=0;bus.once('read',()=>reads++);bus.emit('read');bus.emit('read');console.log(reads);console.log(bus.listenerCount('read'));`,'1\n0'])
]],
['服务端安全与错误边界',[
n(48,'业务错误类型与内部错误','公开可修正信息，内部细节留在受控诊断中。',[
'输入错误和程序缺陷不应对外给出同一种响应。业务错误可以携带明确代码，未知异常返回通用提示，避免把文件路径、数据库信息或秘密暴露给调用者。',
'下面InputError有固定业务代码，serialize只对已识别类型公开原因。普通Error里的内部细节不会直接写进对外JSON。',
'错误类型不能替代输入验证，只是让失败传播更清楚。不要catch所有异常后当作成功，也不要把error.stack完整展示给学生或公开页面。',
'真实日志应有访问控制并适度脱敏，外部响应可包含问题编号帮助关联。当前纯函数先验证信息边界，不搭未经需求的复杂日志平台。',
'分别传业务错误与含敏感路径的未知错误，核对外部输出。正确失败要兼顾可修正性和不泄露实现细节。'
],`class InputError extends Error{constructor(message){super(message);this.code='INVALID_INPUT';}}function serialize(error){return error instanceof InputError?{code:error.code,message:error.message}:{code:'INTERNAL',message:'暂时无法处理'};}console.log(JSON.stringify(serialize(new InputError('分钟无效'))));console.log(JSON.stringify(serialize(Error('内部路径和秘密'))));`,'{"code":"INVALID_INPUT","message":"分钟无效"}\n{"code":"INTERNAL","message":"暂时无法处理"}',
[['业务错误','可公开且可修正的失败。'],['未知异常','不直接暴露内部细节。'],['错误代码','便于调用方稳定判断。']],
['未知异常的完整stack应该直接公开吗？','不应','应该，越多越专业','只要JSON就安全','诊断与公开响应分工不同。'],
['业务说明改为页数无效。','分钟无效','页数无效','{"code":"INVALID_INPUT","message":"页数无效"}\n{"code":"INTERNAL","message":"暂时无法处理"}'],['修复内部错误泄露原始原因。',"message:'暂时无法处理'",'message:error.message'],
['为阅读业务区分缺少书名与通用内部错误。',`class BookError extends Error{}function response(e){return {message:e instanceof BookError?e.message:'阅读服务暂不可用'};}console.log(JSON.stringify(response(new BookError('缺少书名'))));console.log(JSON.stringify(response(Error('私密路径'))));`,'{"message":"缺少书名"}\n{"message":"阅读服务暂不可用"}']),
n(49,'配置与日志脱敏','只输出允许公开字段，不打印完整环境。',[
'调试时打印整个配置对象很方便，也很容易把密钥和学生资料带进日志。优先建立允许输出的字段列表，而不是猜测所有秘密可能叫什么名字。',
'本例配置包含演示token，只输出模式与端口。token是假示例，也不会在输出里出现，更不会读取或打印用户真实环境密钥。',
'脱敏不等于可以无限记录其他个人内容。学习问题、上传材料和账号信息同样需要按实际目的保留，日志范围应尽量短。',
'如果外部错误包含原始请求，不应直接JSON.stringify整段写日志。先选必要字段，诊断需要更多信息时再在受控环境查看。',
'检查输出键只有mode和port，再改变秘密值确认输出不变。安全边界的测试应能发现误把完整对象打印的缺陷。'
],`const config={mode:'practice',port:3000,token:'demo-secret'};const safe={mode:config.mode,port:config.port};console.log(JSON.stringify(safe));`,'{"mode":"practice","port":3000}',
[['允许列表','只输出明确需要公开的字段。'],['日志边界','不整体打印秘密和私人记录。'],['演示凭据','不使用真实密钥做教学输出。']],
['调试配置更稳妥的输出方式是什么？','选取允许公开字段','完整打印process.env','先放URL再截图','必要信息优先，减少泄露范围。'],
['公开端口改为4000。','port:3000','port:4000','{"mode":"practice","port":4000}'],['修复直接打印了含秘密的完整对象。','JSON.stringify(safe)','JSON.stringify(config)'],
['阅读工具配置只公开mode和limit，不输出演示password。',`const config={mode:'read',limit:20,password:'not-a-real-password'};console.log(JSON.stringify({mode:config.mode,limit:config.limit}));`,'{"mode":"read","limit":20}']),
n(50,'摘要、随机值与密码边界','区分内容校验摘要和密码存储。',[
'crypto提供摘要与安全随机等基础能力，但选用方式取决于目的。SHA-256适合内容摘要，不能因为输出看不懂就当成可靠密码存储方案。',
'本例计算相同内容两次摘要并比较，结果应一致。摘要不是加密，没有一个解密函数能把任意摘要恢复原文。',
'真实密码应使用带盐且成本可调的专用方案，并遵循成熟认证流程。令牌应由足够随机的字节生成，不用Math.random或课程名猜测。',
'比较秘密令牌还涉及等长字节与恒时比较等边界，不应把一个普通等号例子叫完整认证实现。本课只验证内容一致性。',
'把第二份内容换掉会不相同。用固定字符串验证摘要行为，不把用户密码或真实令牌写进练习代码。'
],`const {createHash}=require('node:crypto');function digest(text){return createHash('sha256').update(text,'utf8').digest('hex');}console.log(digest('lesson')===digest('lesson'));console.log(digest('lesson')===digest('other'));`,'true\nfalse',
[['摘要','内容一致性指纹，不是加密。'],['随机令牌','应使用安全随机来源。'],['密码存储','需要专门带盐和成本策略。']],
['普通SHA-256就适合直接存所有密码吗？','不适合，应使用专用密码方案','适合，越快越安全','只要转hex就适合','用途不同，安全要求不同。'],
['第二次比较也使用相同内容。',"digest('other')","digest('lesson')",'true\ntrue'],['修复相同摘要比较方向反了。',"digest('lesson')===digest('lesson')","digest('lesson')!==digest('lesson')"],
['比较两份星图内容摘要一致，另一份远行不同。',`const {createHash}=require('node:crypto');const hash=t=>createHash('sha256').update(t,'utf8').digest('hex');console.log(hash('星图')===hash('星图'));console.log(hash('星图')===hash('远行'));`,'true\nfalse']),
n(51,'记录所有权与服务端授权','以可信身份检查每条资源，不信任客户端自报。',[
'用户知道一个记录id，不代表有权读取这条记录。服务端应从已经验证的会话取得身份，再检查资源所有权，不能信任查询参数自报userId。',
'本例用固定身份模拟已经完成的身份验证，只比较record.owner与user.id。它是授权核心函数，不提供真实登录、密码或Cookie系统。',
'未登录、别人的记录和自己的记录是不同状态，应按实际协议响应。前端隐藏按钮或路由守卫不替代服务端每次请求的检查。',
'真实数据库查询还可以按用户范围取记录，减少先拿到全部私人数据再过滤的风险。所有者字段应来自服务端规则，不允许任意客户端覆盖。',
'核对本人true、他人false、缺失身份false。安全测试需要包含越权反例，不能只测试自己总能看见自己的数据。'
],`function canRead(user,record){return !!user&&!!record&&typeof user.id==='string'&&record.owner===user.id;}const record={id:'r1',owner:'alice'};console.log(canRead({id:'alice'},record));console.log(canRead({id:'bob'},record));console.log(canRead(null,record));`,'true\nfalse\nfalse',
[['可信身份','来自已验证会话而非自报参数。'],['资源所有权','逐条检查可访问范围。'],['授权','与身份验证分工不同。']],
['URL里写userId=alice就能视为alice吗？','不能，身份须验证','能，参数存在就可信','只要HTTPS就能','加密传输不等于自报身份真实。'],
['让记录属于bob。',"owner:'alice'","owner:'bob'",'false\ntrue\nfalse'],['修复允许所有非空身份。','record.owner===user.id','true'],
['为阅读笔记检查owner，只有本人能读，缺失身份拒绝。',`function canRead(user,note){return !!user&&!!note&&typeof user.id==='string'&&note.owner===user.id;}const note={owner:'reader'};console.log(canRead({id:'reader'},note));console.log(canRead({id:'visitor'},note));`,'true\nfalse']),
n(52,'固定窗口限流与适用范围','给单一教学来源设置有界请求次数。',[
'频繁请求会占用生成和服务器资源，限流给一定时间窗内的操作设上限。本课先展示单一来源固定窗口，不假装已经解决多机分布式流量治理。',
'通过传入now而非真实睡眠测试边界，同一十单位窗口最多两次，第三次拒绝，到新窗口恢复。状态只保存窗口起点与计数，内存有明确上限。',
'固定窗口边界附近可能短时间放过两组额度，这是已知限制。真实需求更严格时可采用滑动窗口或令牌桶，不应把课堂简化说成没有缺陷。',
'按用户限流需要可信身份，按IP还要理解代理配置。不能盲目信任任意X-Forwarded-For，也不能让无限不同键撑爆进程Map。',
'核对两次允许、第三次拒绝、下一窗口允许。限流失败应提供明确反馈，不让学生只觉得网站卡死。'
],`let start=0,count=0;function allow(now){if(now-start>=10){start=now;count=0;}if(count>=2)return false;count++;return true;}console.log(allow(0));console.log(allow(1));console.log(allow(2));console.log(allow(10));`,'true\ntrue\nfalse\ntrue',
[['固定窗口','按时间段限制次数。'],['可控时钟','快速验证时间边界。'],['范围上限','当前仅单一来源教学规则。']],
['固定窗口是否没有边界突发问题？','有边界突发限制','完全没有','只在中文请求有','简化规则要说明实际范围。'],
['额度改为一次。','count>=2','count>=1','true\nfalse\nfalse\ntrue'],['修复漏掉次数上限。','count>=2','count>=200'],
['为单一阅读来源做十单位窗口一次额度，验证恢复。',`let start=0,used=false;function allow(now){if(now-start>=10){start=now;used=false;}if(used)return false;used=true;return true;}console.log(allow(0));console.log(allow(1));console.log(allow(10));`,'true\nfalse\ntrue'])
]],
['规则、文件与接口的可重复测试',[
n(11,'独立测试与反例','用能揭露缺陷的输入检查规则。',[
'测试把输入和期望写清楚，再真正调用被测代码。assert不符合就失败，比只打印一个看起来差不多的数字更容易重复验证。',
'本例只累计正时长，混合数据期望三十，空清单期望零。断言表达业务结果，不把实现循环完整复制一遍当作另一份答案。',
'反例应能区分正确与错误：若删掉筛选，负五会被算入，三十断言失败。这种故意引入缺陷的验证能检查测试是否真的有用。',
'一次通过不证明所有情况，新增规则要补能区分新旧行为的输入。也不要为每个简单赋值堆一套框架，标准断言足以覆盖当前规则。',
'运行正确代码，再运行纠错起始代码，观察非零退出。测试不仅是输出检查完成，更要在实现错误时拒绝通过。'
],`const assert=require('node:assert/strict');function total(items){return items.filter(n=>n>0).reduce((sum,n)=>sum+n,0);}assert.equal(total([10,-5,20]),30);assert.equal(total([]),0);console.log('检查完成');`,'检查完成',
[['assert','结果不符即失败。'],['反例','能揭露目标缺陷的输入。'],['规则测试','针对可观察业务约定。']],
['怎样确认测试能抓目标缺陷？','引入缺陷并观察断言失败','只看文件行数','把期望写成实际结果','检查应区分正确和错误。'],
['增加全无效输入断言。',"console.log('检查完成')","assert.equal(total([0,-2]),0);console.log('检查完成')",'检查完成'],['修复没有过滤负数。','items.filter(n=>n>0)','items'],
['测试阅读剩余页数：普通差值、超读归零、零目标。',`const assert=require('node:assert/strict');const remaining=(goal,read)=>Math.max(0,goal-read);assert.equal(remaining(20,8),12);assert.equal(remaining(5,9),0);assert.equal(remaining(0,0),0);console.log('阅读规则通过');`,'阅读规则通过']),
n(53,'Node内置测试运行器','真实执行测试文件，检查失败退出。',[
'node:test可以组织命名测试，配合node:assert验证规则，不需要先安装第三方框架。通过node --test运行，输出测试报告并用退出状态表示是否失败。',
'本课在自己的临时目录创建一个test.cjs，再用当前Node子进程执行。这里只打印测试进程是否成功，避免把耗时等不稳定报告字段写成精确期望。',
'测试文件本身调用真正被测函数并断言结果。子进程失败不能只忽略stderr继续写通过，调用者必须检查status并保留诊断。',
'临时测试文件运行结束后按已核对范围清理，不扫描或运行用户其他目录。实际项目可把测试长期放tests并由npm脚本调用。',
'故意改变函数计算，测试子进程就应非零，外层显示失败。工具存在不代表测试有效，仍需有能够揭露规则错误的断言。'
],fileCode(`const {spawnSync}=require('node:child_process');const file=path.join(dir,'sum.test.cjs');await fs.writeFile(file,"const test=require('node:test');const assert=require('node:assert/strict');function total(a,b){return a+b;}test('累计',()=>assert.equal(total(2,3),5));",'utf8');const result=spawnSync(process.execPath,['--test',file],{encoding:'utf8',timeout:3000});if(result.error)throw result.error;console.log(result.status===0?'测试通过':'测试失败');`),'测试通过',
[['node:test','Node内置命名测试。'],['--test','实际执行测试文件。'],['退出状态','检测测试是否失败。']],
['看到测试文件就说明测试已运行吗？','不说明，应实际执行并检查结果','说明','只要文件名含test就通过','源文件与运行证据不同。'],
['测试名称改为时长累计。',"test('累计'","test('时长累计'",'测试通过'],['修复被测计算错误。','return a+b','return a-b'],
['创建阅读剩余页数测试文件并用node --test实际执行。',fileCode(`const {spawnSync}=require('node:child_process');const file=path.join(dir,'reading.test.cjs');await fs.writeFile(file,"const test=require('node:test');const assert=require('node:assert/strict');const left=(a,b)=>Math.max(0,a-b);test('阅读剩余',()=>{assert.equal(left(20,8),12);assert.equal(left(2,5),0);});");const r=spawnSync(process.execPath,['--test',file],{encoding:'utf8',timeout:3000});if(r.error)throw r.error;console.log(r.status===0?'阅读测试通过':'阅读测试失败');`),'阅读测试通过']),
n(54,'注入时钟与可测试边界','把不可控外部事实作为输入。',[
'测试依赖真实时间等待既慢又容易受调度影响。把当前时间作为函数参数，或注入一个取时钟的函数，就能快速测试过期边界。',
'本例判断计划是否到期，now默认Date.now，但测试传入固定时钟。到期规则明确使用大于等于，恰好截止时也到期。',
'这不是为了写一层庞大框架，而是把真正外部依赖从业务判断分开。文件读取、网络客户端也可以在确实需要时使用同样思路。',
'不能只注入一个永远成功的替身就声称真实接口通过，纯规则测试与集成验证分别保留。后面会实际发HTTP检查协议。',
'测试截止前一单位和恰好截止两条路径，不用任何sleep。可重复边界比碰运气的真实等待更可靠。'
],`const assert=require('node:assert/strict');function expired(deadline,now=Date.now){return now()>=deadline;}assert.equal(expired(10,()=>9),false);assert.equal(expired(10,()=>10),true);console.log('时间边界通过');`,'时间边界通过',
[['依赖输入','外部事实不写死在规则里。'],['可控时钟','不用真实等待测试边界。'],['恰好截止','边界需要明确大于或大于等于。']],
['测试到期边界必须真实等十分钟吗？','不必，可传固定时间','必须','只用随机数即可','确定输入能快速验证规则。'],
['截止改为20，测试同步调整。','expired(10,()=>9),false);assert.equal(expired(10,()=>10)','expired(20,()=>19),false);assert.equal(expired(20,()=>20)','时间边界通过'],['修复恰好截止被判为未到期。','now()>=deadline','now()>deadline'],
['测试阅读剩余时间，传时钟后截止前剩2，到期归零。',`const assert=require('node:assert/strict');function left(end,now){return Math.max(0,end-now());}assert.equal(left(10,()=>8),2);assert.equal(left(10,()=>12),0);console.log('阅读时钟通过');`,'阅读时钟通过']),
n(55,'真实HTTP集成断言','同时验证正常、缺页和方法不允许。',[
'路由纯函数通过还不能证明HTTP响应正确，集成测试要实际监听并发请求。端口零和本机地址让测试互不抢占，也避免公开服务。',
'本例检查GET成功JSON、POST的405与Allow、未知路径404。每个响应正文读完再继续，最后关闭所有连接和监听。',
'断言不仅看正文，还看状态与头。错误状态伪装200时，即使文字看起来有提示，也应被测试判为不符合协议。',
'本机集成通过不代表外网部署、TLS或真实数据库已经验证。记录证据范围，不把一个自测脚本叫线上全链路完成。',
'故意忽略方法匹配，405断言应失败。一个测试能发现协议缺陷，才值得留在课程工程里反复运行。'
],httpCode(String.raw`const url=new URL(req.url,'http://127.0.0.1');if(url.pathname!=='/lessons'){res.writeHead(404);res.end('{}');return;}if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});res.end('{}');return;}res.setHeader('Content-Type','application/json');res.end(JSON.stringify({title:'Node'}));`,`const assert=require('node:assert/strict');const ok=await fetch(base+'/lessons');assert.equal(ok.status,200);assert.deepEqual(await ok.json(),{title:'Node'});const wrong=await fetch(base+'/lessons',{method:'POST'});assert.equal(wrong.status,405);assert.equal(wrong.headers.get('allow'),'GET');await wrong.text();const missing=await fetch(base+'/missing');assert.equal(missing.status,404);await missing.text();console.log('HTTP检查完成');`),'HTTP检查完成',
[['集成断言','真实请求验证协议。'],['状态与头','正文以外也属于契约。'],['资源释放','测试结束不遗留监听。']],
['只看正文就足够验证接口吗？','不足，还要状态与必要响应头','足够','只看端口即可','协议有多项可观察约定。'],
['成功课程改为Java并同步断言。',"title:'Node'","title:'Java'",'HTTP检查完成'],['修复忽略POST方法限制。',"if(req.method!=='GET')","if(false)"],
['集成测试阅读接口GET返回星图、未知路径404，结束关闭。',httpCode(String.raw`if(req.url!=='/books'){res.writeHead(404);res.end('{}');return;}res.setHeader('Content-Type','application/json');res.end(JSON.stringify({title:'星图'}));`,`const assert=require('node:assert/strict');const r=await fetch(base+'/books');assert.equal(r.status,200);assert.equal((await r.json()).title,'星图');const missing=await fetch(base+'/none');assert.equal(missing.status,404);await missing.text();console.log('阅读HTTP通过');`),'阅读HTTP通过']),
n(56,'文件集成与数据不变性','真实写读并核对中文与结构。',[
'只测试JSON.stringify不代表文件可以正确写入。文件集成需要真实创建、写入、读取、解析，再核对记录内容，最后清理自己的临时目录。',
'下面使用UTF-8保存中文课程与分钟，读回后deepEqual检查结构。相同对象引用不是必要条件，持久化后得到新对象才是正常现象。',
'写入前后的原始对象也检查，确保序列化没有顺手修改业务数据。真实并发和崩溃恢复仍需额外策略，普通文件不自动成为事务数据库。',
'测试只操作程序创建的目录，清理前核对根与前缀。不要为了提高覆盖率去读写用户真实账号库，实验与真实资料隔离。',
'故意改变编码或字段值，断言应能失败。把真实I/O与规则断言连接，学习结果才能被别人复现。'
],fileCode(`const assert=require('node:assert/strict');const source={title:'星空课堂',minutes:25},file=path.join(dir,'lesson.json');await fs.writeFile(file,JSON.stringify(source),'utf8');const restored=JSON.parse(await fs.readFile(file,'utf8'));assert.deepEqual(restored,{title:'星空课堂',minutes:25});assert.deepEqual(source,{title:'星空课堂',minutes:25});console.log('文件检查完成');`),'文件检查完成',
[['文件集成','真实写读而非只检查字符串。'],['deepEqual','按内容比较结构。'],['不变性','外部操作不偷偷改原数据。']],
['文件读回对象必须是原来同一引用吗？','不必，应核对内容','必须，否则数据丢了','只比较地址就够','序列化跨越对象身份。'],
['分钟改为30并同步断言。','minutes:25','minutes:30','文件检查完成'],['修复保存时篡改了分钟值。','JSON.stringify(source)',"JSON.stringify({...source,minutes:0})"],
['真实写读阅读JSON，书名星图、已读12页，断言内容后清理。',fileCode(`const assert=require('node:assert/strict');const file=path.join(dir,'book.json');await fs.writeFile(file,JSON.stringify({title:'星图',pages:12}),'utf8');assert.deepEqual(JSON.parse(await fs.readFile(file,'utf8')),{title:'星图',pages:12});console.log('阅读文件通过');`),'阅读文件通过'])
]],
['完整CLI、文件与接口作品',[
n(12,'综合：可校验的学习记录接口核心','组合结构、完成状态、时长和状态码。',[
'先把接口核心写成独立函数：输入是否合法，是否完成，最终计入多少。HTTP层再负责读取、授权和序列化，业务规则不藏在一大段事件回调里。',
'本例要求非数组对象、有限非负分钟和布尔done。只有done严格为true才计入时长，计划了二十五分钟不等于已经实际完成二十五分钟。',
'无效记录返回400，不把错误伪装200或零成绩。当前函数不写文件、不监听端口，更没有保存到账号，证据只覆盖核心规则。',
'assert检查负数反例，示例输出完成二十五分钟的处理结果。独立题换成阅读记录，要求自己组织结构校验和完成统计。',
'测试已完成、未完成、零、文字数字和缺失字段。规则稳定后再接真实数据层，避免数据库只保存了一堆含糊错误的学习证据。'
],`const assert=require('node:assert/strict');function record(x){if(!x||typeof x!=='object'||Array.isArray(x)||typeof x.minutes!=='number'||!Number.isFinite(x.minutes)||x.minutes<0||typeof x.done!=='boolean')return {status:400};return {status:200,total:x.done===true?x.minutes:0};}assert.equal(record({minutes:-1,done:true}).status,400);console.log(JSON.stringify(record({minutes:25,done:true})));`,'{"status":200,"total":25}',
[['核心规则','不依赖HTTP即可验证。'],['完成证据','计划时间不同于完成时间。'],['持久化','成功处理不等于保存账号。']],
['核心函数返回200等于账号已保存吗？','不等于，还需真实存储链路','等于，变量永久存在','JSON就是数据库','处理、传输、持久化分别验证。'],
['验证未完成25分钟不计入。','minutes:25,done:true','minutes:25,done:false','{"status":200,"total":0}'],['修复无效记录被报告为成功。','return {status:400}','return {status:200}'],
['写阅读核心，页数非负整数、done为布尔，未读不计入，演示已读12页。',`function record(x){if(!x||typeof x!=='object'||Array.isArray(x)||!Number.isInteger(x.pages)||x.pages<0||typeof x.done!=='boolean')return {status:400};return {status:200,total:x.done?x.pages:0};}console.log(JSON.stringify(record({pages:12,done:true})));`,'{"status":200,"total":12}']),
n(57,'项目：命令行学习计划工具','把实际参数、验证、计算和JSON输出连起来。',[
'这个工具接收目标分钟和完成分钟，输出剩余量。不带参数使用课堂演示30与18，本地可执行node main.cjs 45 20观察真实命令行输入。',
'参数必须恰好两个，都是非空的零到一千四百四十整数。输入错误输出明确诊断并设置非零exitCode，不把坏输入转换成合法零。',
'业务计算把超出目标后的剩余限制为零，JSON字段稳定便于下游使用。实际完成超过目标仍是合法事实，不需要篡改完成值。',
'这里没有文件和数据库，运行一次结束。若接真实学情还需确认时间来源与能力证据，不能仅凭输入分钟就认证学习效果。',
'测试默认、合法参数、空白、小数和超界，核对stdout与退出码。CLI完整路径可复现，才能作为自己的小作品。'
],`const args=process.argv.slice(2);const raw=args.length?args:['30','18'];const values=raw.map(x=>x.trim()===''?NaN:Number(x));if(raw.length!==2||!values.every(n=>Number.isInteger(n)&&n>=0&&n<=1440)){console.error('需要两个0到1440的整数');process.exitCode=1;}else{const [goal,done]=values;console.log(JSON.stringify({goal,done,remaining:Math.max(0,goal-done)}));}`,'{"goal":30,"done":18,"remaining":12}',
[['实际argv','缺省演示和真实输入都有路径。'],['退出约定','非法输入非零状态。'],['完整CLI','验证、计算、输出连成作品。']],
['自己输入分钟就能证明真正掌握课程吗？','不能，还需学习与能力证据','能，数字越大越精通','只要输出JSON就能','时间记录与能力结论不同。'],
['默认目标改为45，完成仍18。',"['30','18']","['45','18']",'{"goal":45,"done":18,"remaining":27}'],['修复剩余计算误用加法。','Math.max(0,goal-done)','Math.max(0,goal+done)'],
['写阅读CLI，输入总页与已读，默认50与12，合法非负整数，输出剩余页。',`const args=process.argv.slice(2),raw=args.length?args:['50','12'];const numbers=raw.map(x=>x.trim()===''?NaN:Number(x));if(raw.length!==2||!numbers.every(x=>Number.isInteger(x)&&x>=0&&x<=10000)){console.error('页数参数无效');process.exitCode=1;}else{const [total,read]=numbers;console.log(JSON.stringify({total,read,left:Math.max(0,total-read)}));}`,'{"total":50,"read":12,"left":38}']),
n(58,'项目：文件学习记录汇总','真实写读，校验后只累计已完成记录。',[
'把学习清单保存成JSON文件后，读取者仍要验证结构。文件来自本机也可能被修改或损坏，不能因为自己曾写过一次就永久信任。',
'本例在专用目录写临时文件，再rename为正式实验文件。这样避免读取到只写一半的同名文件，但不宣称具备数据库事务或断电持久性保证。',
'读回数组逐条检查id、分钟和done，统计只计完成项。零和未完成分别按规则处理，非法数据则拒绝，不静默剔除导致报告失真。',
'实验结束清理专用目录，真实账号存储还要并发控制、备份、所有权与恢复流程。普通文件替换不是多用户数据库方案。',
'核对两条记录总数二、完成分钟二十五，再改变done或分钟复测。读写与业务计算都真实发生，学生可以据此扩展自己的工具。'
],fileCode(`const records=[{id:1,minutes:25,done:true},{id:2,minutes:15,done:false}];const temp=path.join(dir,'records.tmp'),file=path.join(dir,'records.json');await fs.writeFile(temp,JSON.stringify(records),{encoding:'utf8',flag:'wx'});await fs.rename(temp,file);const data=JSON.parse(await fs.readFile(file,'utf8'));if(!Array.isArray(data)||!data.every(x=>x&&Number.isInteger(x.id)&&typeof x.minutes==='number'&&Number.isFinite(x.minutes)&&x.minutes>=0&&typeof x.done==='boolean'))throw Error('记录格式错误');const total=data.filter(x=>x.done).reduce((sum,x)=>sum+x.minutes,0);console.log(JSON.stringify({records:data.length,total}));`),'{"records":2,"total":25}',
[['临时替换','减少半写文件暴露，不等于数据库事务。'],['读回校验','存储也可能损坏。'],['完成汇总','计划记录不混入实际完成。']],
['rename文件就具备完整数据库事务吗？','不具备','完全具备','只要是json就具备','文件替换与并发持久性范围不同。'],
['第一项完成分钟改为30。','minutes:25','minutes:30','{"records":2,"total":30}'],['修复累计了未完成项。','filter(x=>x.done)','filter(x=>!x.done)'],
['保存两本书的阅读记录，读回校验并统计已读页数。',fileCode(`const file=path.join(dir,'books.json');await fs.writeFile(file,JSON.stringify([{pages:12,done:true},{pages:8,done:false}]),'utf8');const books=JSON.parse(await fs.readFile(file,'utf8'));if(!Array.isArray(books)||!books.every(x=>x&&Number.isInteger(x.pages)&&x.pages>=0&&typeof x.done==='boolean'))throw Error('书籍记录无效');console.log(books.filter(x=>x.done).reduce((sum,x)=>sum+x.pages,0));`),'12']),
n(59,'项目：课程任务HTTP服务','完成创建、读取、切换与异常状态闭环。',[
'最终接口作品使用一份进程内任务清单，支持GET读取、POST创建和PATCH切换。它是教学内存服务，不带真实登录、数据库或公开部署。',
'正文读取按字节设上限并验证JSON，写入必须application/json。标题trim后非空且不超过一百字，id由服务端分配，找不到任务返回404。',
'方法、路径、媒体类型、大小、语法与字段错误分别处理，不能让任何POST都返回201。每个请求都只有一条明确响应路径，避免重复end。',
'本例客户端实际创建、切换，再读回完成数，finally释放本机随机端口。前端可以从这套协议练协作，生产还需逐用户授权与持久化等能力。',
'先走完整成功路径，再按实验要求测试空白标题、坏JSON、错误类型、超限和未知id。能验证反例的作品，比只有成功截图更可信。'
],httpCode(String.raw`res.setHeader('Content-Type','application/json; charset=utf-8');const path=new URL(req.url,'http://127.0.0.1').pathname;if(path==='/tasks'&&req.method==='GET'){res.end(JSON.stringify(tasks));return;}if(path==='/tasks'&&req.method==='POST'){if((req.headers['content-type']||'').split(';')[0]!=='application/json'){res.writeHead(415);res.end('{}');return;}let data;try{data=await readJSON(req,1024);}catch(e){res.writeHead(e.status||400);res.end('{}');return;}if(!data||typeof data.title!=='string'||!data.title.trim()||data.title.trim().length>100){res.writeHead(400);res.end('{}');return;}const item={id:nextId++,title:data.title.trim(),done:false};tasks.push(item);res.writeHead(201);res.end(JSON.stringify(item));return;}const match=/^\/tasks\/(\d+)$/.exec(path);if(match&&req.method==='PATCH'){const item=tasks.find(x=>x.id===Number(match[1]));if(!item){res.writeHead(404);res.end('{}');return;}item.done=!item.done;res.end(JSON.stringify(item));return;}res.writeHead(path==='/tasks'?405:404,path==='/tasks'?{Allow:'GET, POST'}:{});res.end('{}');`,`const created=await fetch(base+'/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:'理解HTTP'})});console.log(created.status);const item=await created.json();const changed=await fetch(base+'/tasks/'+item.id,{method:'PATCH'});await changed.text();const list=await (await fetch(base+'/tasks')).json();console.log(list.length);console.log(list[0].done);`,`${readJSONSource}\nconst tasks=[];let nextId=1;`),'201\n1\ntrue',
[['完整协议','成功和多种失败都有明确路径。'],['媒体类型','按约定接受JSON写入。'],['实验服务','内存、本机、无真实账号。']],
['接口只测创建201足够吗？','不够，还要读取、切换与反例','足够','按钮能点就足够','后续读取验证实际状态改变。'],
['创建标题改为理解模块。','理解HTTP','理解模块','201\n1\ntrue'],['修复切换只比较没有修改。','item.done=!item.done','item.done===!item.done'],
['独立写只读阅读清单接口，正确JSON头、GET、405和404，客户端验证一本书。',httpCode(String.raw`res.setHeader('Content-Type','application/json');const path=new URL(req.url,'http://127.0.0.1').pathname;if(path!=='/books'){res.writeHead(404);res.end('{}');return;}if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});res.end('{}');return;}res.end(JSON.stringify([{id:1,title:'星图'}]));`,`const assert=require('node:assert/strict');const r=await fetch(base+'/books');assert.equal(r.status,200);console.log((await r.json())[0].title);const bad=await fetch(base+'/books',{method:'POST'});assert.equal(bad.status,405);await bad.text();`),'星图']),
n(60,'服务关闭与交付验收','让正常结束和退出信号共用清理逻辑。',[
'服务能启动还要能关闭，不能让学习实验一直占着端口。关闭逻辑可由正常流程或SIGINT触发，并防止多次同时执行。',
'下面同一stop函数用于信号和正常结束，等待server.close后移除信号监听。示例不实际发送系统信号，只验证正常关闭与幂等调用路径。',
'真实服务还需停止接收新工作、等待在途请求并设截止时间，必要时中止长连接。本课只覆盖本机短请求，不把简单关闭称为生产高可用治理。',
'交付时同时附Node版本、运行命令、断言结果和已知限制。构建、测试、真实部署是不同证据，不能用一行监听成功代替。',
'运行后输出课程就绪和已关闭:true，进程自行结束。能留下可复现结果与资源收尾，才算完成这一门客户端到服务端基础课程。'
],asyncCode(`const http=require('node:http');const {once}=require('node:events');const server=http.createServer((req,res)=>res.end('课程就绪'));let closing;function stop(){return closing??=new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}const onSignal=()=>stop().catch(e=>{console.error(e.message);process.exitCode=1;});server.listen(0,'127.0.0.1');await once(server,'listening');process.once('SIGINT',onSignal);try{const r=await fetch('http://127.0.0.1:'+server.address().port);console.log(await r.text());await stop();await stop();console.log('已关闭:'+!server.listening);}finally{process.off('SIGINT',onSignal);server.closeAllConnections();if(server.listening)await stop();}`),'课程就绪\n已关闭:true',
[['关闭幂等','多次调用共用同一收尾结果。'],['信号监听','注册和移除成对。'],['交付范围','本机实验不等于生产部署。']],
['看到监听成功就算服务交付完整吗？','不算，还需请求、错误与关闭验证','算','只看代码长度','运行生命周期要覆盖结束边界。'],
['响应改为阅读就绪。','课程就绪','阅读就绪','阅读就绪\n已关闭:true'],['修复关闭状态判断反了。',"'已关闭:'+!server.listening","'已关闭:'+server.listening"],
['写本机阅读服务，请求取得书名后明确关闭并输出监听false。',asyncCode(`const http=require('node:http');const {once}=require('node:events');const server=http.createServer((req,res)=>res.end('星图'));server.listen(0,'127.0.0.1');await once(server,'listening');try{const r=await fetch('http://127.0.0.1:'+server.address().port);console.log(await r.text());}finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}console.log(server.listening);`),'星图\nfalse'])
]]
];
export const nodeDefinition=subject('nodejs','Node.js','从命令行、CommonJS/ES模块、异步并发到文件与流、真实HTTP、正文校验、安全边界、可重复测试和CLI/接口项目。','main.cjs',
'先学JavaScript。完整代码保存为UTF-8的main.cjs，使用Node.js20.17或更新版本执行node main.cjs；cjs明确CommonJS模式，避免外层type配置影响。网页沿用Node20.17真实在线运行，若在线环境限制临时文件、子进程或本机监听，请下载代码在本地实验，不把环境限制当作代码错误。示例只创建专用临时目录或127.0.0.1随机端口并自行清理；不读取真实学生数据库，不公开服务。文件、内存和HTTP练习分别说明数据寿命，成功处理不代表账号持久保存。',
'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',groups,{category:'后端开发',runtime:'remote',level:'系统基础与服务端项目',prerequisiteIds:['javascript'],stages:['进程、模块与异步','并发、文件与数据流','HTTP、输入与客户端','安全、测试与完整项目'],sources:[
{title:'Node · 学习主线',url:'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs'},
{title:'Node20 · CommonJS与模块',url:'https://nodejs.org/docs/latest-v20.x/api/modules.html'},
{title:'Node20 · 文件',url:'https://nodejs.org/docs/latest-v20.x/api/fs.html'},
{title:'Node20 · 流',url:'https://nodejs.org/docs/latest-v20.x/api/stream.html'},
{title:'Node20 · HTTP',url:'https://nodejs.org/docs/latest-v20.x/api/http.html'},
{title:'Node20 · 内置测试',url:'https://nodejs.org/docs/latest-v20.x/api/test.html'}]});
