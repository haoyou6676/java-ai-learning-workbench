import {topic,subject} from './course-authoring.js';
import {vueFiles} from './vue-practice-files.js';
function v(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project,files=[]){
 return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'vue-'+id,
 supportFiles:files.map(name=>[name,vueFiles[name]]),
 lab:{title,steps:['下载 Vue 配套工程，npm install 后 npm run dev；完整示例替换 src/App.vue，配套文件保留原路径。',practice[0],project[0]],verify:result+' 同时检查连续操作、空输入或卸载边界，记录真实页面与控制台结果。'}};
}
const groups=[
['从工程到响应式页面',[
v(13,'工程入口与单文件组件','分清入口挂载和组件三部分的职责。',[
'Vue 单文件组件像一张分区明确的学习卡：script 管数据和行为，template 描述界面，style 设置样式。它需要构建转换，浏览器不能直接把 App.vue 当普通网页执行。',
'配套工程的 index.html 提供 app 根节点，main.js 创建并挂载应用。先运行 npm install，再运行 npm run dev，使用终端给出的本地地址，不要双击源文件。',
'这一节只替换 src/App.vue，不修改入口。script setup 中的顶层变量可以被模板读取，插值负责显示文字；文件拆分不意味着需要在每次点击时重新挂载应用。',
'先确认标题出现，再改介绍段落并观察热更新。若终端出现路径或依赖错误，先修工程启动；看见代码文本并不能证明组件已真正运行。',
'课程中的配套文件会单独展示，也包含在练习工程中。网页负责保存代码和本人实验记录，组件交互在本地 Vue 环境中验证，避免把模板文字当运行结果。'
],`<script setup>const title='我的 Vue 课堂';</script>
<template><main><h1>{{title}}</h1><p>组件已经挂载。</p></main></template>`, '显示我的 Vue 课堂和组件已经挂载。',
[['SFC','单文件组件，需构建转换。'],['createApp','入口建立应用实例。'],['script setup','组件组合式 API 的简洁语法。']],
['App.vue 应直接双击运行吗？','不，应通过开发服务转换和挂载','是，所有浏览器原生认识.vue','只要没有style就可以','单文件组件与普通HTML文件的运行边界不同。'],
['把介绍换为准备学习响应式。','组件已经挂载。','准备学习响应式。','页面介绍更新，标题仍保留。'],['修复标题显示变量名而非变量内容。','{{title}}','title'],
['写阅读卡：标题星图，介绍每次理解一个概念。',`<script setup>const name='星图';</script><template><main><h1>{{name}}</h1><p>每次理解一个概念。</p></main></template>`,'出现可读标题和介绍。'],['src/main.js']),
v(1,'ref与模板：数据变化推动界面','分清脚本中的 value 与模板自动解包。',[
'把完成课数想成一个会被修改的小盒子。ref 创建这个响应式盒子；脚本通过 count.value 取出或修改内容，Vue 会追踪变化并安排更新界面。',
'模板中常见的顶层 ref 会自动解包，所以写 count 就能显示数字。脚本里的 count 则仍是盒子本身，不可把这两个位置的规则混为一谈。',
'按钮收到点击事件后调用 add，函数修改 value。只计算 count+1 而不把结果写回，不会改变完成课数；普通变量也不等同于响应式状态。',
'连续点击两次，应该依次看见一课、两课，再调整初值复测。真正理解更新，需要核对事件、状态、模板这条路径，而不是手动改屏幕文字。',
'初始零课是合法学习记录。后面会用 computed 计算汇总，当前先只保存一个事实，避免同时维护两个容易相互矛盾的计数。'
],`<script setup>import {ref} from 'vue';const count=ref(0);function add(){count.value+=1;}</script>
<template><button @click="add">完成{{count}}课</button></template>`,'初始完成0课，连续点击逐次增加。',
[['ref','包装会变化的值。'],['value','在脚本中读写ref内容。'],['自动解包','模板常见顶层ref读取规则。']],
['脚本如何给 ref 中的课数加一？','count.value+=1','count+1且不保存','覆盖const count','修改的是包装中的内容。'],
['初始设为2课。','ref(0)','ref(2)','初始2课，点击后3课。'],['修复函数只计算没有修改值。','count.value+=1','count+1'],
['制作从5页开始的阅读按钮，每次增加2页。',`<script setup>import {ref} from 'vue';const pages=ref(5);</script><template><button @click="pages+=2">阅读{{pages}}页</button></template>`,'初始5页，点击7页、9页。']),
v(2,'绑定属性与文本插值','按位置选择文字插值与动态属性。',[
'文字与 HTML 属性承担不同职责。双花括号显示按钮上的文字，冒号是 v-bind 的简写，用表达式设置 disabled、title 等属性，不能把插值塞进属性字符串。',
'disabled 是布尔属性，disabled="false" 仍然写上了它，通常会禁用按钮。动态绑定 :disabled="locked" 才会按布尔值决定是否禁用。',
'下面先保留可操作按钮，再用另一个按钮切换 locked。观察颜色之外，还要检查按钮真实 disabled 属性，视觉变灰不能替代行为约束。',
'模板会把普通插值当文本处理，不会执行输入的 HTML。标题来自用户时仍应该显示为文字，不能为了省一次绑定就随意改成 v-html。',
'依次检查初始可用、切换后禁用、再切回可用。文字和状态都由明确数据控制，减少界面显示可以操作而实际无法操作的困惑。'
],`<script setup>import {ref} from 'vue';const title=ref('开始练习'),locked=ref(false);</script>
<template><main><button :disabled="locked">{{title}}</button><button @click="locked=!locked">切换锁定</button></main></template>`,'开始练习初始可用，切换锁定后禁用，再切换恢复。',
[['v-bind','把表达式结果绑定到属性。'],['布尔属性','是否启用由布尔值控制。'],['插值','在文本位置显示内容。']],
['disabled="false" 一定能让按钮可用吗？','不能，布尔属性仍然存在','能，字符串false等于布尔false','仅短标题可用','应该用动态布尔绑定。'],
['把按钮名称改为继续学习。','开始练习','继续学习','名称改变，锁定切换仍有效。'],['修复按钮始终被禁用。',':disabled="locked"','disabled="false"'],
['做一个初始禁用的复习按钮，并提供解锁控制。',`<script setup>import {ref} from 'vue';const locked=ref(true);</script><template><button :disabled="locked">开始复习</button><button @click="locked=false">解锁</button></template>`,'开始复习初始禁用，解锁后可用。']),
v(14,'动态 class 与 style','由状态决定类名和样式，保持语义状态一致。',[
'完成状态可以同时影响文字和颜色。class 绑定对象时，键是类名，值决定是否添加；style 绑定对象则直接提供样式值，不必手动拼一长段字符串。',
'下面 done 决定 ready 类与文字，padding 通过对象设置。scoped 样式限制本组件常见选择器的影响范围，但不是把内容隐藏或加密。',
'先点击按钮比较 class 变化，再检查文字是否也正确更新。只依靠绿色传达完成状态会让部分用户难以判断，所以同时保留明确可读文字。',
'静态 class 和动态 class 可以共同使用；动态颜色适合少量状态，大量重复样式宜放在 CSS。不要把业务数据塞进不可信样式或链接后期待框架替你审核。',
'练习时保留原生按钮的键盘操作。样式只是学习反馈的一部分，点击、焦点和状态说明都应一起核对，不能用好看代替功能。'
],`<script setup>import {ref} from 'vue';const done=ref(false);</script>
<template><button :class="{ready:done}" :style="{padding:'16px'}" @click="done=!done">{{done?'已完成':'待学习'}}</button></template>
<style scoped>.ready{background:#d9f4e4;color:#174c35}</style>`,'按钮有16px内边距，点击后出现ready类和已完成文字。',
[['class对象','按真假切换类名。'],['style对象','按属性设置内联样式。'],['scoped','限制常见样式选择器作用范围。']],
['仅用绿色表示完成是否充分？','不充分，应同时有文字状态','充分，所有人都能区分颜色','必须把按钮移除','可读文字让状态更明确。'],
['把内边距改为20px。',"padding:'16px'","padding:'20px'",'按钮留白增大，状态逻辑不变。'],['修复ready类与完成状态相反。','{ready:done}','{ready:!done}'],
['写收藏按钮，收藏后类名saved并显示已收藏，仍可取消。',`<script setup>import {ref} from 'vue';const saved=ref(false);</script><template><button :class="{saved}" @click="saved=!saved">{{saved?'已收藏':'收藏'}}</button></template><style scoped>.saved{font-weight:700;text-decoration:underline}</style>`,'文字、类名同时切换，可重复取消。']),
v(15,'两种 API 风格与组件实例','读懂 Options API，并与组合式写法区分。',[
'Vue 3 同时支持 Options API 和 Composition API。前者按 data、methods 等选项组织，后者按逻辑组织响应式数据和函数；不是新旧浏览器的两个版本。',
'这一节故意使用普通 script 的默认导出。data 必须返回每个实例自己的数据，methods 中通过 this 访问；不要直接把 script setup 的顶层变量规则套进来。',
'下面按钮通过 add 修改 this.count。方法不要随意改成箭头函数，否则 this 的来源变化，可能不再指向当前组件实例。',
'两种风格都能完成这项任务，课程后续主要使用 script setup 便于组合逻辑。读旧项目时先识别当前文件风格，再决定数据从哪里来。',
'比较两版计数器的相同点：都有状态、事件和模板。判断掌握程度看能否解释更新路径，而不是仅能背出 data 或 ref 的名字。'
],`<script>export default {data(){return {count:0};},methods:{add(){this.count++;}}};</script>
<template><button @click="add">选项计数:{{count}}</button></template>`,'初始选项计数:0，点击逐次增加。',
[['data()','为组件实例返回数据。'],['methods','组织实例方法。'],['this','在选项方法中访问实例成员。']],
['Options API 的 data 应怎样提供实例状态？','用函数返回数据对象','所有实例共享一个全局变量就够','必须写ref.value','不同API组织方式需要对应理解。'],
['把初值调为3。','count:0','count:3','初始3，点击4。'],['修复方法没有更新当前实例字段。','this.count++','this.count+1'],
['用选项式API写初始10分钟、每次增加5分钟的按钮。',`<script>export default {data(){return {minutes:10};},methods:{add(){this.minutes+=5;}}};</script><template><button @click="add">{{minutes}}分钟</button></template>`,'初始10分钟，点击15分钟。'])
]],
['理解响应式与派生数据',[
v(16,'reactive 对象与嵌套修改','修改代理对象字段，避免丢失响应式连接。',[
'个人计划有姓名和分钟等多个字段，可以用 reactive 包装对象。返回的代理会追踪属性读写，模板读取 plan.minutes 后，对该字段的修改能触发相关更新。',
'这里改变字段，而不是把整个 plan 换成一个普通对象。把代理引用丢掉后，后续代码可能仍读旧对象；需要频繁整体替换时，ref 通常更直观。',
'嵌套对象也能被深层响应式处理，修改 profile.name 可以更新显示。不要因此认为浏览器外部对象或所有类型都适合任意代理，先从普通业务数据开始。',
'点击增加五分钟，姓名保持不变，分钟逐次增加。记录多个字段时只改变目标字段，避免错误覆盖造成其他信息丢失。',
'reactive 与 ref 是组织状态的工具，不应为了显得高级到处转换。同一小功能先确定哪些事实会变，再选择最容易读懂的表达。'
],`<script setup>import {reactive} from 'vue';const plan=reactive({profile:{name:'阿宁'},minutes:0});</script>
<template><p>{{plan.profile.name}}:{{plan.minutes}}分钟</p><button @click="plan.minutes+=5">增加5分钟</button></template>`,'初始阿宁:0分钟，点击后5分钟、10分钟。',
[['reactive','为对象提供响应式代理。'],['代理字段','通过代理读写受追踪属性。'],['嵌套状态','对象内部数据也可能参与响应式。']],
['修改reactive计划分钟宜先做什么？','修改代理对象的minutes字段','覆盖const plan','直接修改页面innerHTML','保持状态和模板连接。'],
['把初始分钟改为10。','minutes:0','minutes:10','初始10分钟，点击15分钟。'],['修复只计算却没有写回分钟。','plan.minutes+=5','plan.minutes+5'],
['写书籍状态对象，书名星图、已读2页，每次增加3页。',`<script setup>import {reactive} from 'vue';const book=reactive({name:'星图',pages:2});</script><template><p>{{book.name}}:{{book.pages}}页</p><button @click="book.pages+=3">读3页</button></template>`,'书名保留，页数2、5、8。']),
v(17,'解构、toRef 与 toRefs','避免把响应式对象字段解成失去连接的普通值。',[
'从 reactive 对象直接解构一个数字，得到的是当时的数字副本，后续改变原字段不会让副本自动跟着变。像抄下成绩单上的分数，并不等于订阅新的成绩。',
'toRefs 为可枚举字段建立关联 ref，解构后仍能跟原对象连接。只取一个字段时也可以用 toRef，字段名必须对应真实业务数据。',
'下面 minutes 从 toRefs 取得，按钮修改它的 value，原对象和模板读到的是同一项事实，不需要手动维护第二份分钟。',
'别把所有对象都先转一圈才开始写功能。只有确实需要解构而又保留响应式连接时才用这些工具，减少难以解释的数据流。',
'先连续增加，再把初值改为非零复测。若画面不更新，检查当前变量到底是普通值、ref，还是 reactive 的字段，不能只靠重刷页面掩盖问题。'
],`<script setup>import {reactive,toRefs} from 'vue';const plan=reactive({minutes:0});const {minutes}=toRefs(plan);function add(){minutes.value+=5;}</script>
<template><p>原计划:{{plan.minutes}}</p><button @click="add">解构后:{{minutes}}</button></template>`,'原计划与解构后数值同步增加5。',
[['解构副本','普通数字解构后不自动连接。'],['toRefs','为对象字段保留ref连接。'],['toRef','为指定字段建立ref连接。']],
['普通数字字段直接解构后会怎样？','可能失去与原响应式对象的连接','自动变成双向ref','永远编译失败','要保留连接可用toRefs或直接读取字段。'],
['让每次增加改为2。','minutes.value+=5','minutes.value+=2','两处数值同步加2。'],['修复更新了临时数字没有保存。','minutes.value+=5','minutes.value+5'],
['用toRef关联页数，初始1，每次增加1，显示原对象与ref。',`<script setup>import {reactive,toRef} from 'vue';const book=reactive({pages:1});const pages=toRef(book,'pages');</script><template><p>原书:{{book.pages}}</p><button @click="pages++">已读:{{pages}}</button></template>`,'两处由1同步变2。']),
v(3,'computed：派生值不重复存','从原始清单计算完成数，保持统计一致。',[
'清单里每条记录已经保存 done，完成数量就能从清单推导出来。computed 像随数据更新的汇总格，避免还要额外加减一个容易漏更新的计数。',
'计算函数应只计算，不在 getter 中删除记录、发送请求或改 done。把副作用混进去，读一个统计就可能偷偷改变原始事实，难以排查。',
'下面一项完成、一项待学，初始汇总是一。点击切换第二项后变成二，再切回是一，统计来自同一个清单。',
'computed 会根据响应式依赖缓存，相关依赖改变后再重新计算。不要把没有响应式依赖的当前时间计算，误当成自动每秒更新的时钟。',
'空数组的完成数应为零，零不是未加载。后面讲请求时会单独区分加载、错误和空结果，避免一条笼统提示代表所有状态。'
],`<script setup>import {ref,computed} from 'vue';const items=ref([{id:1,done:true},{id:2,done:false}]);const completed=computed(()=>items.value.filter(x=>x.done).length);</script>
<template><p>已完成{{completed}}课</p><button @click="items[1].done=!items[1].done">切换第二课</button></template>`,'初始1课，切换第二课后2课，再切回1课。',
[['computed','根据依赖计算和缓存派生值。'],['getter','读取时计算结果，不随意修改状态。'],['filter','筛出符合条件的记录。']],
['完成数应该优先怎样得到？','从清单done字段计算','到处手动维护第二个计数','从按钮颜色猜测','事实只有一份，更容易保持一致。'],
['初始两课都完成。','id:2,done:false','id:2,done:true','初始2课，切换后1课。'],['修复统计了待做而非完成。','filter(x=>x.done)','filter(x=>!x.done)'],
['统计三本书已读数，支持切换第一本状态。',`<script setup>import {ref,computed} from 'vue';const books=ref([{done:false},{done:true},{done:true}]);const total=computed(()=>books.value.filter(b=>b.done).length);</script><template><p>已读{{total}}本</p><button @click="books[0].done=!books[0].done">切换第一本</button></template>`,'初始2本，切换变3本，再切回2本。']),
v(18,'可写 computed 与输入转换','用明确的 getter/setter 协调显示值和原始数据。',[
'有些输入展示的是原始值的另一种表达，例如分钟输入对应内部秒数。可写 computed 同时提供 get 和 set，把两种表示之间的转换集中在一个地方。',
'下面 minutes 读秒数除以六十，写入时先确认是非负有限数字，再换算回秒。输入框清空时要有明确约定，不让 NaN 混进后续计算。',
'v-model.number 可能在空输入时给出空字符串，所以 setter 不能盲目相信它永远是数字。本例明确把空输入按零处理，非法值则不写入。',
'不要为普通只读汇总强行加 setter。可写计算值适用于真实的双向转换，其他时候直接改事实或调用动作更好理解。',
'输入两分钟应得到一百二十秒；再清空应回零。检查边界能揭露单位混乱，不能只看输入框有数字就认为转换正确。'
],`<script setup>import {ref,computed} from 'vue';const seconds=ref(60);const minutes=computed({get:()=>seconds.value/60,set:value=>{const n=value===''?0:Number(value);if(Number.isFinite(n)&&n>=0)seconds.value=n*60;}});</script>
<template><label>分钟<input type="number" min="0" v-model.number="minutes"></label><p>{{seconds}}秒</p></template>`,'初始1分钟60秒，输入2变120秒，清空变0秒。',
[['get/set','定义两种表示之间的读写转换。'],['单位换算','写入和读出方向需要对应。'],['空输入','必须明确处理，不等于总是数字。']],
['可写computed适合什么场景？','显示值与原始值需要双向转换','所有统计必须能手动覆盖','在getter中直接保存服务器','转换逻辑要有清楚边界。'],
['把初始秒数改为120。','ref(60)','ref(120)','初始2分钟120秒。'],['修复写入时分钟未换算成秒。','seconds.value=n*60','seconds.value=n'],
['做元与分的转换输入，空输入归零，拒绝负数。',`<script setup>import {ref,computed} from 'vue';const cents=ref(100);const yuan=computed({get:()=>cents.value/100,set:v=>{const n=v===''?0:Number(v);if(Number.isFinite(n)&&n>=0)cents.value=Math.round(n*100);}});</script><template><label>元<input type="number" min="0" step="0.01" v-model.number="yuan"></label><p>{{cents}}分</p></template>`,'输入2.5显示250分，清空显示0分。']),
v(19,'更新队列与 nextTick','需要读取更新后的 DOM 时等待提交完成。',[
'改变响应式值之后，数据已经变了，但 Vue 通常把相关 DOM 更新放进队列合并处理。立刻读取元素文字，可能读到上一次界面，不能误以为状态修改无效。',
'nextTick 让代码等待本次相关 DOM 更新完成。它不是网络请求等待器，也不会让尚未结束的计时器或服务器任务自动完成。',
'下面按钮先加一，再等待 nextTick，最后读取 p 的 textContent 保存到另一行。模板 ref 指向真实元素，挂载前它可能为空，所以不要无条件在顶层读取。',
'大多数展示无需手动读 DOM，直接让模板使用响应式数据即可。此例为了理解更新时机；滚动到新内容或测量尺寸时才可能需要这样的读取。',
'连续点击核对数值与已读文字一致。若去掉等待，已读文字通常落后一拍，这提供了可以亲手复现的时序差异。'
],`<script setup>import {ref,nextTick} from 'vue';const count=ref(0),node=ref(null),read=ref('未读取');async function add(){count.value++;await nextTick();read.value=node.value.textContent;}</script>
<template><p ref="node">次数:{{count}}</p><button @click="add">增加并读取</button><p>已读:{{read}}</p></template>`,'点击后次数1，已读:次数:1；再点击两处同步到2。',
[['更新队列','合并相关DOM提交。'],['nextTick','等待本次DOM更新完成。'],['模板ref','取得挂载后的元素引用。']],
['nextTick 会自动等完HTTP请求吗？','不会，它等待DOM更新','会，所有异步都归它管','只有请求少于一秒才会','不同异步边界要分别处理。'],
['初始次数设为2。','count=ref(0)','count=ref(2)','第一次点击后已读次数3。'],['修复读取DOM时机太早。','await nextTick();','/* 未等待DOM */'],
['写添加清单后读取真实li数量的实验。',`<script setup>import {ref,nextTick} from 'vue';const items=ref([]),list=ref(null),read=ref(0);async function add(){items.value.push(items.value.length+1);await nextTick();read.value=list.value.children.length;}</script><template><ul ref="list"><li v-for="id in items" :key="id">条目{{id}}</li></ul><button @click="add">添加并读取</button><p>已读{{read}}项</p></template>`,'增加后真实li数量与已读项数一致。'])
]],
['条件、列表与稳定身份',[
v(4,'v-if与v-show：存在还是显示','比较删除节点和仅隐藏节点。',[
'v-if 像把一张卡片从桌上拿走，条件不满足时相关分支不存在；v-show 像把卡片盖住，节点通常还在，只是 display 被切换。',
'下面用同一个开关控制两条提示，方便比较。先看页面，再用元素检查器确认节点数量，不能把看不见直接等同于已经卸载。',
'条件组件若有输入和内部状态，卸载再创建可能重置它们；v-show 保留组件通常也保留状态。频繁切换与初始开销要结合真实需求考虑。',
'v-else 必须紧跟对应条件分支；v-show 不提供同样的分支组合。不要把加载中和加载后为空都压成一个含糊布尔值。',
'先关闭再打开两次，确认两条文字显示一致、DOM存在性不同。练习记录要写实际观察，而不是只复述指令名称。'
],`<script setup>import {ref} from 'vue';const open=ref(true);</script><template><button @click="open=!open">切换说明</button><p data-if v-if="open">条件说明</p><p data-show v-show="open">显示说明</p></template>`,'关闭时data-if节点移除，data-show保留但隐藏。',
[['v-if','条件不满足时移除分支。'],['v-show','切换已有节点显示。'],['卸载','可能同时释放组件资源。']],
['哪种方式通常保留隐藏节点？','v-show','v-if总是保留','二者始终一样','存在与可见不是同一个概念。'],
['初始隐藏说明。','ref(true)','ref(false)','初始不显示，点击后出现。'],['修复条件说明与开关状态相反。','v-if="open"','v-if="!open"'],
['写一个空书单提示，添加一本书后切换为可阅读。',`<script setup>import {ref} from 'vue';const books=ref([]);</script><template><p v-if="books.length===0">暂无图书</p><p v-else>可以阅读</p><button @click="books.push('星图')">添加书籍</button></template>`,'初始暂无图书，添加后可以阅读。']),
v(5,'v-for与稳定身份','在排序后保持每条记录自己的输入状态。',[
'列表的 key 表示记录身份，而不是当前排在第几个位置。数组反转后，同一本书仍应带着自己的输入和局部状态移动，不能让位置冒充身份。',
'下面每行使用独立子组件，子组件内用ref和v-model保存草稿。先修改变量笔记，再反转列表，草稿应该仍属于同一条变量记录。',
'使用记录稳定id作key。索引在固定静态展示中可能看似可用，但删除、插入和换序会暴露身份问题；每次随机生成key同样会破坏稳定性。',
'v-for 与 v-if 在同一元素上存在优先级和作用域问题。需要筛选时先计算显示清单，不把复杂过滤条件硬塞在同一行。',
'检查的是输入框里的真实草稿，不只是两行标题位置。只有让状态跟对记录移动，才能证明已经理解稳定身份。'
],`<script setup>import {ref} from 'vue';import EditableRow from './components/EditableRow.vue';const items=ref([{id:1,name:'变量'},{id:2,name:'循环'}]);</script><template><button @click="items.reverse()">换序</button><ul><EditableRow v-for="item in items" :key="item.id" :item="item"/></ul></template>`,'修改变量笔记后换序，草稿仍跟随变量。',
[['key','稳定的记录身份。'],['索引','位置会随排序和删除变化。'],['DOM状态','输入草稿也需要跟对身份。']],
['可重排列表优先用什么key？','记录稳定id','每次Math.random()','当前索引永远正确','身份应独立于位置。'],
['将第二项名称改为数组。',"name:'循环'","name:'数组'",'出现数组笔记，换序保留对应输入。'],['修复按位置复用导致草稿串行。',':key="item.id"',':key="items.indexOf(item)"'],
['写两本书的可换序输入列表，使用固定书籍id。',`<script setup>import {ref} from 'vue';import EditableRow from './components/EditableRow.vue';const books=ref([{id:'a',name:'星图'},{id:'b',name:'远行'}]);</script><template><button @click="books.reverse()">反转书单</button><ul><EditableRow v-for="book in books" :key="book.id" :item="book"/></ul></template>`,'书籍顺序改变，手写输入仍跟随各自书籍。'],['src/components/EditableRow.vue']),
v(20,'筛选列表与空结果','保留原清单，用computed得到可见项目。',[
'搜索框应该改变当前看见哪些课程，不应该删除未匹配的原始课程。把原清单和搜索条件作为事实，可见清单交给computed计算。',
'下面去掉关键词首尾空格，并统一大小写比较。输入css可以匹配CSS，清空后恢复全部，空关键词不是请求失败。',
'没有匹配结果时单独说明，而不是留下空白让学生猜测。记录id仍用作key，筛选不能顺手改变项目身份。',
'先测试匹配、无结果、清空三条路径。只试一个正确关键词，发现不了原数据被覆盖而无法恢复的问题。',
'数据较多时再考虑索引或服务器搜索；当前两条课程用清楚的本地筛选就足够，不需要先搭复杂检索系统。'
],`<script setup>import {ref,computed} from 'vue';const query=ref('');const items=[{id:1,name:'HTML'},{id:2,name:'CSS'}];const visible=computed(()=>items.filter(x=>x.name.toLowerCase().includes(query.value.trim().toLowerCase())));</script><template><label>搜索<input v-model="query"></label><ul><li v-for="x in visible" :key="x.id">{{x.name}}</li></ul><p v-if="!visible.length">没有匹配课程</p></template>`,'css匹配CSS，未知词显示空提示，清空恢复两课。',
[['筛选条件','决定当前显示范围。'],['原清单','不因搜索而丢失。'],['空结果','与请求错误分开表达。']],
['搜索应直接覆盖原清单吗？','不应，保留原数据计算显示清单','应该，否则不能清空','只保留最后匹配即可','清空搜索需要恢复完整数据。'],
['初始搜索设为css。',"query=ref('')","query=ref('css')",'初始只显示CSS。'],['修复大小写匹配不一致。','x.name.toLowerCase().includes','x.name.includes'],
['写两本中文书的关键词筛选，空结果有提示。',`<script setup>import {ref,computed} from 'vue';const q=ref('');const books=[{id:1,name:'星图'},{id:2,name:'远行'}];const found=computed(()=>books.filter(x=>x.name.includes(q.value.trim())));</script><template><label>书名<input v-model="q"></label><p v-if="!found.length">未找到图书</p><ul><li v-for="b in found" :key="b.id">{{b.name}}</li></ul></template>`,'输入星只显示星图，清空恢复全部。']),
v(21,'新增删除与唯一标识','添加合法记录，按id删除指定项目。',[
'数组下标会变化，不适合作长期记录标识。这里用组件内递增编号生成练习记录id，删除后也不重复使用旧编号，避免新记录继承旧状态。',
'添加前先trim，空白目标不进入清单。删除函数接收目标id，用filter得到剩余项目，不依赖按钮当前排在第几行。',
'新增成功后清空输入，数量从数组长度计算。这个练习的数据只在当前页面内存中，刷新会重置，不声称已经保存到学习账号。',
'依次添加两项、删除第一项、再添加第三项，核对名字和id对应。练习中的递增id只用于单页，服务器协作需要由真实数据层约定标识。',
'列表操作之后还要检查空状态。能处理最后一项被删除，才算覆盖完整操作闭环，而不是只展示添加成功的画面。'
],`<script setup>import {ref} from 'vue';const name=ref(''),items=ref([]);let nextId=1;function add(){const title=name.value.trim();if(!title)return;items.value.push({id:nextId++,title});name.value='';}function remove(id){items.value=items.value.filter(x=>x.id!==id);}</script><template><form @submit.prevent="add"><label>新任务<input v-model="name"></label><button>添加</button></form><p>共{{items.length}}项</p><ul><li v-for="x in items" :key="x.id">{{x.title}}<button @click="remove(x.id)">删除</button></li></ul></template>`,'空白不添加；可连续新增、删除指定项，数量准确。',
[['唯一id','与位置分开的记录身份。'],['trim','过滤仅含空白的输入。'],['filter删除','保留不属于目标id的记录。']],
['删除项目应优先传什么？','稳定记录id','按钮颜色','当前总数','id直接指向目标记录。'],
['初始输入设置为练习数组。',"name=ref('')","name=ref('练习数组')",'点击添加出现练习数组并清空输入。'],['修复删除时反而只留下目标项。','x.id!==id','x.id===id'],
['做阅读计划新增列表，每本书有唯一id，拒绝空名。',`<script setup>import {ref} from 'vue';const title=ref(''),books=ref([]);let id=1;function add(){const name=title.value.trim();if(name){books.value.push({id:id++,name});title.value='';}}</script><template><form @submit.prevent="add"><label>新书<input v-model="title"></label><button>加入书单</button></form><ul><li v-for="b in books" :key="b.id">{{b.name}}</li></ul><p>共{{books.length}}本</p></template>`,'空名无效，添加后清空且数量递增。']),
v(22,'排序副本与原始顺序','派生排序不修改来源数组。',[
'排序视图通常只是展示方式变化，不能因为读了一次computed就把原始顺序改掉。sort会原地修改数组，先复制再排序才能保持来源事实。',
'下面默认保留录入顺序，开启升序后显示按分钟排序的副本。原清单顺序始终可读，方便直接对照有没有被意外修改。',
'比较器返回数值差，用来决定前后关系，不是返回“是否更大”的布尔值。即使只有三项，也应该明确比较器的含义。',
'相同时长可用额外字段作稳定业务规则，但不要每次随机排序。key仍然使用记录id，排序不能把输入或子组件状态串给别的项目。',
'反复切换排序，原始顺序应保持三十、五、二十。将读操作和改操作分清，是后续共享状态与测试的重要基础。'
],`<script setup>import {ref,computed} from 'vue';const sorted=ref(false);const items=[{id:1,n:30},{id:2,n:5},{id:3,n:20}];const visible=computed(()=>sorted.value?[...items].sort((a,b)=>a.n-b.n):items);</script><template><button @click="sorted=!sorted">切换升序</button><p>原序:{{items.map(x=>x.n).join(',')}}</p><ul><li v-for="x in visible" :key="x.id">{{x.n}}</li></ul></template>`,'升序为5、20、30，原序一直30、5、20。',
[['sort','原地修改数组。'],['展开复制','先生成副本再排序。'],['比较器','用数值表达先后。']],
['派生排序为什么先复制？','避免修改原始顺序','sort无法处理数字','复制会自动保存数据库','展示变化不应偷偷改变原数据。'],
['把30分钟改为40。','n:30','n:40','升序5、20、40，原序40、5、20。'],['修复升序比较方向相反。','a.n-b.n','b.n-a.n'],
['写页数排序书单，原数据保持录入顺序。',`<script setup>import {computed} from 'vue';const books=[{id:1,pages:80},{id:2,pages:20}];const sorted=computed(()=>[...books].sort((a,b)=>a.pages-b.pages));</script><template><p>原序:{{books.map(x=>x.pages).join(',')}}</p><ul><li v-for="b in sorted" :key="b.id">{{b.pages}}页</li></ul></template>`,'显示原序80,20及排序20页、80页。'])
]],
['事件、表单与输入边界',[
v(6,'事件与修饰符','让表单行为与提交目标清楚对应。',[
'表单提交既可点击按钮，也可按回车。把处理函数放在submit事件上，两条操作路径就能共用同一逻辑，不必给每个输入再绑定一次按键。',
'.prevent阻止默认跳转，避免页面刷新丢失本页练习状态；它不等于停止冒泡。需要停止传播时再使用.stop，不要把修饰符当万能开关。',
'下面输入目标，提交后显示本页记录。先trim并拒绝空白，原生表单语义保留，button默认提交类型在这里是有意使用。',
'在网页工作台中运行此例需要配套Vue工程，安全HTML预览不负责执行脚本。不要因为静态预览没有变化就把表单处理改成页面跳转。',
'分别用鼠标和回车提交，再输入全空格验证提示。只看一次点击成功，无法证明键盘和错误边界也通畅。'
],`<script setup>import {ref} from 'vue';const goal=ref(''),message=ref('等待提交');function submit(){message.value=goal.value.trim()?'本页记录:'+goal.value.trim():'请填写目标';}</script><template><form @submit.prevent="submit"><label>目标<input v-model="goal"></label><button>确认目标</button></form><p role="status">{{message}}</p></template>`,'空白显示请填写目标；合法内容可按回车提交且不刷新。',
[['@submit','统一表单提交事件。'],['.prevent','阻止默认动作。'],['.stop','阻止传播，与prevent不同。']],
['.prevent主要做什么？','阻止默认动作','自动验证服务器权限','总是停止事件传播','默认动作和传播属于不同机制。'],
['把成功前缀改为练习记录。','本页记录:','练习记录:','提交后显示新前缀。'],['修复空白判断颠倒。',"goal.value.trim()?'本页记录:'", "!goal.value.trim()?'本页记录:'"],
['写书名提交表单，支持回车并拒绝空白。',`<script setup>import {ref} from 'vue';const name=ref(''),result=ref('');function save(){const title=name.value.trim();result.value=title?'准备阅读:'+title:'请填写书名';}</script><template><form @submit.prevent="save"><label>书名<input v-model="name"></label><button>确认书籍</button></form><p role="status">{{result}}</p></template>`,'鼠标与回车走同一逻辑，空白有提示。']),
v(7,'v-model与输入边界','把输入作为状态，再检查业务合法性。',[
'v-model把常见输入元素与状态连接，省去重复写value和input事件。它解决数据同步，不会自动知道“目标至少两个字”这种业务规则。',
'下面保存原始输入，提交时trim再验证长度。不要边输入边粗暴删除用户文字，否则光标和中文输入法体验容易受到影响。',
'输入框显示当前值，状态提示只在提交时改变。清空或输入空格仍是正常编辑过程，需要可理解的反馈，不能产生无法恢复的异常。',
'v-model.trim可以在适合时帮助处理空白，但完整验证仍应放在明确边界。服务端也必须自行验证，浏览器规则不能代替服务器约束。',
'测试一个字、两个字和前后空格，确认合法值是处理后的结果。本例保存只在当前页，刷新即重置，不宣称已经入库。'
],`<script setup>import {ref} from 'vue';const goal=ref(''),result=ref('');function confirm(){const value=goal.value.trim();result.value=value.length>=2?'已确认:'+value:'目标至少两个字';}</script><template><label>学习目标<input v-model="goal"></label><p>当前:{{goal}}</p><button @click="confirm">确认</button><p role="status">{{result}}</p></template>`,'少于两字被拒绝，合法目标去掉首尾空格后确认。',
[['v-model','同步输入与状态。'],['业务验证','按实际规则检查输入。'],['原始输入','编辑过程不等于最终合法值。']],
['v-model会自动验证目标是否足够具体吗？','不会，需要业务规则','会，所有输入都能推断','仅中文会','同步和验证是两层职责。'],
['把最少长度改为3，并同步提示。',"value.length>=2?'已确认:'+value:'目标至少两个字'","value.length>=3?'已确认:'+value:'目标至少三个字'",'少于三个字提示，三个字可确认。'],['修复长度条件方向反了。','value.length>=2','value.length<2'],
['写阅读主题输入，trim后非空才能确认。',`<script setup>import {ref} from 'vue';const topic=ref(''),message=ref('');function confirm(){const value=topic.value.trim();message.value=value?'阅读主题:'+value:'请填写主题';}</script><template><label>阅读主题<input v-model="topic"></label><button @click="confirm">确认主题</button><p role="status">{{message}}</p></template>`,'空白被拒绝，主题正确显示。']),
v(23,'复选框、选择框与多行输入','根据控件类型组织状态形状。',[
'不同表单控件对应的数据不一定都是字符串。单个复选框常对应布尔值，多个同组复选框可以对应数组，选择框和多行输入各有自己的同步方式。',
'本例课程为字符串、提醒为布尔值、笔记为字符串。下拉框显式关联label，避免标签文字把所有option拼成难以查找的控件名称。',
'界面直接显示当前组合，让每次操作都有清楚反馈。checkbox应读checked语义，不能把value当作是否选中；v-model帮助统一常见写法。',
'测试切换课程、输入多行和勾选后取消。若实际项目有多个提醒渠道，先确定是否需要数组，不要把一个布尔值硬塞进多选需求。',
'标签、键盘和原生控件优先使用，不为普通表单引入复杂组件。正确的数据类型比花哨控件更能保证后续提交可靠。'
],`<script setup>import {ref} from 'vue';const course=ref('HTML'),notice=ref(false),note=ref('');</script><template><label for="course">课程</label><select id="course" v-model="course"><option>HTML</option><option>CSS</option></select><label><input type="checkbox" v-model="notice">提醒</label><label>笔记<textarea v-model="note"></textarea></label><p>{{course}}|{{notice?'提醒开':'提醒关'}}|{{note}}</p></template>`,'修改课程、提醒、笔记后组合结果同步更新。',
[['checkbox','选中状态通常对应布尔值。'],['select','选择值应与选项约定一致。'],['textarea','多行文字使用状态同步。']],
['单个提醒复选框最自然的状态是什么？','布尔值','按钮下标','固定字符串false','选中和未选中是两种状态。'],
['初始提醒打开。','notice=ref(false)','notice=ref(true)','初始提醒开，可取消。'],['修复提醒文字与状态相反。',"notice?'提醒开':'提醒关'","notice?'提醒关':'提醒开'"],
['写阅读方式下拉框、收藏复选框和备注框。',`<script setup>import {ref} from 'vue';const mode=ref('精读'),saved=ref(false),note=ref('');</script><template><label for="mode">方式</label><select id="mode" v-model="mode"><option>精读</option><option>浏览</option></select><label><input type="checkbox" v-model="saved">收藏</label><label>备注<textarea v-model="note"></textarea></label><p>{{mode}}|{{saved?'已收藏':'未收藏'}}|{{note}}</p></template>`,'三种控件各自同步且可以反复修改。']),
v(24,'数字、空值与范围','显式验证整数，不让空输入冒充零分钟。',[
'数字输入框的编辑过程仍可能包含空字符串。v-model.number提供常见数值转换，但不能保证所有时刻都是合法业务数字，清空就是一个容易忽略的边界。',
'下面先排除空字符串，再检查有限数、整数和一到一百二十的范围。0、1.5和121都无效，1与120是有效边界。',
'min、max和step帮助浏览器提示和操作，不应成为唯一业务验证。其他调用路径或被修改的页面仍可能传入不合要求的数据。',
'把是否合法写成computed，模板只负责显示结果。这里只展示校验，不会自动生成番茄时钟或写入学情，避免把输入示例夸大成功能。',
'逐项尝试空、零、一、小数、一百二十和一百二十一。能说明每个结果的原因，才算理解类型转换与范围的关系。'
],`<script setup>import {ref,computed} from 'vue';const minutes=ref('');const valid=computed(()=>minutes.value!==''&&Number.isFinite(minutes.value)&&Number.isInteger(minutes.value)&&minutes.value>=1&&minutes.value<=120);</script><template><label>分钟<input type="number" min="1" max="120" step="1" v-model.number="minutes"></label><p>{{valid?'有效:'+minutes:'请输入1到120的整数'}}</p></template>`,'空、0、1.5、121无效，1与120有效。',
[['空字符串','编辑状态，不自动等于合法零。'],['Number.isInteger','检查整数。'],['范围验证','同时检查上下界。']],
['只写min和max足够验证业务输入吗？','不够，还要显式检查输入','足够，浏览器不可绕过','只要按钮是绿色即可','类型、空值和范围均需明确。'],
['初始设为25分钟。',"minutes=ref('')",'minutes=ref(25)','初始有效:25。'],['修复接受小数分钟。','Number.isInteger(minutes.value)&&',''],
['做1到50整数页数校验，空输入无效。',`<script setup>import {ref,computed} from 'vue';const pages=ref('');const ok=computed(()=>Number.isInteger(pages.value)&&pages.value>=1&&pages.value<=50);</script><template><label>页数<input type="number" v-model.number="pages"></label><p>{{ok?'有效:'+pages:'请输入1到50整数页'}}</p></template>`,'1和50有效，空、小数、超界无效。']),
v(25,'组件 v-model 与 defineModel','让父输入状态和子控件通过明确协议协作。',[
'自定义输入组件需要和父组件约定如何读写值。defineModel是Vue3.4及以上的编译宏，帮助声明模型prop及更新事件，不是普通运行时导入函数。',
'配套ModelField.vue在子组件中把模型绑定原生input，父组件通过v-model提供状态。先阅读两个文件，不能把两份script setup拼进同一个App.vue。',
'父状态从空字符串开始，子模型要求传入，避免一边有默认值一边没传值造成不同步。多个模型也能具名，这里先把单一输入连接讲清楚。',
'输入后父段落立即变化，点击父级重置后输入框也清空。这是双向协议产生的同步，不代表子组件可以任意修改所有父状态。',
'组件封装应该降低重复，不是把每个标签都包一层。只有输入确实要重复使用或统一行为时，才需要自定义表单组件。'
],`<script setup>import {ref} from 'vue';import ModelField from './components/ModelField.vue';const goal=ref('');</script><template><ModelField v-model="goal" label="目标"/><p>父级:{{goal}}</p><button @click="goal=''">重置</button></template>`,'子输入更新父级文字，父级重置同步清空输入。',
[['defineModel','声明模型prop与更新事件的编译宏。'],['父级状态','最终事实保存在父组件。'],['组件协议','父子协商读写方式。']],
['defineModel需要从vue导入吗？','不需要，它是script setup编译宏','需要从pinia导入','只能写在main.js','与ref等运行时函数区分。'],
['把初始目标设为理解组件。',"goal=ref('')","goal=ref('理解组件')",'初始输入及父级文字一致。'],['修复父级没有接收子模型更新。','v-model="goal"',':model-value="goal"'],
['用同一个模型组件编辑书名，父级提供恢复星图按钮。',`<script setup>import {ref} from 'vue';import ModelField from './components/ModelField.vue';const title=ref('星图');</script><template><ModelField v-model="title" label="书名"/><p>书籍:{{title}}</p><button @click="title='星图'">恢复书名</button></template>`,'输入可编辑，恢复后父子均为星图。'],['src/components/ModelField.vue'])
]],
['组件边界与协作',[
v(8,'Props与Emits：组件协作','父级提供数据，子级发出明确事件。',[
'把课程卡看成一个独立小面板。父组件通过props告诉它课程名和时长，子组件通过emit报告完成，不需要偷偷修改父组件内部变量。',
'配套LessonCard.vue声明name与minutes，并在按钮点击时发出done事件携带课程名。App只负责接收和记录，每个文件只有自己的组件结构。',
'props是单向数据流。对象prop内部字段在技术上可能仍可修改，但这会让数据流难追踪；通常让子组件报告意图，再由父级修改事实。',
'事件名和参数要有明确约定，声明事件有助于区分组件事件和原生透传监听。不要依靠按钮文字猜测应修改哪条记录。',
'先点击一张卡，再点击另一张，核对父级收到的是对应名称。网页下方配套文件可展开，下载工程也包含原文件，不再需要拆解拼接代码。'
],`<script setup>import {ref} from 'vue';import LessonCard from './components/LessonCard.vue';const message=ref('尚未完成');function done(name){message.value='已完成:'+name;}</script><template><LessonCard name="HTML" :minutes="20" @done="done"/><LessonCard name="CSS" :minutes="30" @done="done"/><p>{{message}}</p></template>`,'点击完成HTML或完成CSS，父级显示对应课程名。',
[['props','父级传入数据。'],['emit','子级报告事件及参数。'],['单向数据流','由状态所有者修改事实。']],
['子组件宜怎样通知父级完成课程？','发出约定事件','直接改父级私有变量','修改所有卡片标题','事件清楚表达意图。'],
['把HTML时长改为25。',':minutes="20"',':minutes="25"','HTML显示25分钟，事件仍正确。'],['修复第一个卡片没有监听完成事件。','name="HTML" :minutes="20" @done="done"','name="HTML" :minutes="20"'],
['复用课程卡显示JavaScript，接收完成事件并显示复习确认。',`<script setup>import {ref} from 'vue';import LessonCard from './components/LessonCard.vue';const result=ref('待复习');</script><template><LessonCard name="JavaScript" :minutes="15" @done="name=>result='复习确认:'+name"/><p>{{result}}</p></template>`,'点完成后出现复习确认:JavaScript。'],['src/components/LessonCard.vue']),
v(26,'透传属性与组件根节点','把属性和监听明确交给真正交互元素。',[
'父级给组件写的属性不一定都是props。没有被声明消费的class、aria-label和监听等可能作为透传属性，默认行为还受根节点结构影响。',
'本课ForwardButton关闭自动继承，通过v-bind="$attrs"明确把剩余属性交给内部button。外层section用于布局，不应该接走原本要给按钮的disabled。',
'多根节点组件没有唯一的自动继承目标，需要自己决定放在哪里。不要靠不断加wrapper碰运气，先弄清谁承担点击、焦点和禁用语义。',
'App切换锁定后内部按钮真实禁用，且保留无障碍名称。仅让外层变灰，不会阻止内部按钮操作，数据也可能被重复提交。',
'练习时检查原生button属性和键盘焦点，确认事件只触发一次。抽象组件有价值的前提是没有丢掉原生控件的基本行为。'
],`<script setup>import {ref} from 'vue';import ForwardButton from './components/ForwardButton.vue';const locked=ref(false),count=ref(0);</script><template><ForwardButton :disabled="locked" aria-label="确认课程" @click="count++">继续</ForwardButton><button @click="locked=!locked">切换锁定</button><p>确认{{count}}次</p></template>`,'确认课程可累计，锁定后内部按钮真实禁用。',
[['$attrs','未被props或声明事件消费的属性。'],['inheritAttrs','控制自动属性继承。'],['透传目标','实际承担交互语义的元素。']],
['disabled应落在哪个元素？','真正可操作的原生button','任意外层section都等效','只放在CSS中','语义属性必须作用在合适元素。'],
['初始锁定按钮。','locked=ref(false)','locked=ref(true)','确认课程初始禁用，解锁后可累计。'],['修复没有向组件传入真实禁用属性。',':disabled="locked"',':data-disabled="locked"'],
['用透传按钮做初始锁定的阅读确认，解锁后记录一次操作。',`<script setup>import {ref} from 'vue';import ForwardButton from './components/ForwardButton.vue';const lock=ref(true),message=ref('未确认');</script><template><ForwardButton :disabled="lock" @click="message='阅读已确认'">确认阅读</ForwardButton><button @click="lock=false">允许确认</button><p>{{message}}</p></template>`,'解锁前不能确认，解锁后显示阅读已确认。'],['src/components/ForwardButton.vue']),
v(11,'插槽与可复用容器','容器管理外壳，父级提供有语义的内容。',[
'课程提示和阅读提示可能需要同样的卡片外观，但内部内容不同。插槽让容器提供外壳，父级把标题、段落等内容放进约定位置。',
'配套StudyCard有title具名插槽和默认插槽。App使用template #title填写标题，其余内容进入默认位置；两个组件文件分别保存，不能合并成一个SFC。',
'插槽内容在父级作用域中编写，可以直接读取父级变量。它不是把子组件内部变量全部公开，也不等同于传入一段不可信HTML。',
'未提供内容时可显示插槽后备文本。后备内容帮助空容器保持可读，但不应掩盖真正必须提供的业务数据。',
'先运行标题和正文组合，再修改父级主题。确认外壳保持稳定、内容准确变化，再考虑是否还有值得复用的容器职责。'
],`<script setup>import {ref} from 'vue';import StudyCard from './components/StudyCard.vue';const topic=ref('组件协作');</script><template><StudyCard><template #title><h1>{{topic}}</h1></template><p>先理解数据从哪里来。</p></StudyCard><button @click="topic='响应式复习'">换主题</button></template>`,'卡片显示组件协作与正文，换主题后仅标题更新。',
[['slot','容器预留内容位置。'],['具名插槽','通过名称区分内容区域。'],['作用域','普通插槽内容读取父级上下文。']],
['普通插槽内容通常在哪个作用域编写？','父级作用域','自动获得子级全部私有变量','全局window','父级负责传入内容。'],
['把初始主题改为表单练习。',"topic=ref('组件协作')","topic=ref('表单练习')",'标题表单练习，正文保持。'],['修复标题没有进入具名插槽。','#title','#unknown'],
['用卡片容器做读书建议标题和两条阅读步骤。',`<script setup>import StudyCard from './components/StudyCard.vue';</script><template><StudyCard><template #title><h1>读书建议</h1></template><ol><li>读例子</li><li>用自己的话复述</li></ol></StudyCard></template>`,'标题和两条步骤出现在同一卡片。'],['src/components/StudyCard.vue']),
v(27,'作用域插槽与列表展示','子级暴露必要数据，父级决定具体呈现。',[
'通用列表组件知道每条记录和当前位置，却不一定知道应该显示书名、时长还是完成按钮。作用域插槽让它把必要数据交给父级提供的展示模板。',
'ScopedList逐项渲染，并通过slot传出item和index。父级用解构取得这些插槽参数，不要误以为普通父级变量天然能访问子级循环变量。',
'下面按课程展示名称和分钟，列表仍由子级负责稳定key。数据没有被复制成另一份事实，父级只选择字段和格式。',
'插槽参数属于约定接口，暴露越多内部细节越难维护。先提供确实需要的数据，不让页面依赖列表组件所有实现细节。',
'修改一条时长并检查输出，再用空列表测试没有多余行。理解谁循环、谁展示，比堆几个缩写标签更重要。'
],`<script setup>import ScopedList from './components/ScopedList.vue';const items=[{id:1,name:'HTML',minutes:20},{id:2,name:'CSS',minutes:30}];</script><template><ScopedList :items="items" v-slot="{item,index}"><span>{{index+1}}.{{item.name}}:{{item.minutes}}分钟</span></ScopedList></template>`,'两行显示1.HTML:20分钟和2.CSS:30分钟。',
[['作用域插槽','子级向展示模板提供参数。'],['插槽props','显式暴露的数据接口。'],['职责分离','列表循环和内容格式可分开。']],
['父级如何得到子级循环中的item？','通过插槽参数','任意访问子级变量名','写成window.item','跨作用域需要明确接口。'],
['把CSS时长改为35。',"name:'CSS',minutes:30","name:'CSS',minutes:35",'第二行35分钟。'],['修复序号少加一。','{{index+1}}','{{index}}'],
['用通用列表显示两本书及页数，序号从1开始。',`<script setup>import ScopedList from './components/ScopedList.vue';const books=[{id:1,name:'星图',pages:24},{id:2,name:'远行',pages:36}];</script><template><ScopedList :items="books" v-slot="{item,index}">{{index+1}}.{{item.name}}/{{item.pages}}页</ScopedList></template>`,'序号1、2，对应书名及页数正确。'],['src/components/ScopedList.vue']),
v(28,'provide/inject 与只读状态','跨层共享服务，把修改动作留在提供方。',[
'当多个深层组件需要同一项进度时，逐层传props可能冗长。provide在祖先提供数据，inject在后代读取，适合有明确范围的共享依赖。',
'下面祖先提供readonly后的count与add动作。后代可以读取计数并调用add，修改事实仍集中在拥有状态的地方，避免各层随意写入。',
'被提供的是对象，其中count是ref，所以后代脚本按ref规则读取。不要把嵌套ref误以为在所有位置都自动解包，配套文件明确写count.value。',
'provide必须在相应组件设置阶段调用，后代依赖祖先上下文。跨应用或服务端请求共享的全局可变对象会带来其他问题，不应随意提升作用域。',
'两个后代都应看到相同数字，每次任一按钮增加后同时更新。共享只发生在这一棵应用树内，不意味着已经跨设备同步。'
],`<script setup>import {ref,readonly,provide} from 'vue';import ProgressReader from './components/ProgressReader.vue';const count=ref(0);provide('progress',{count:readonly(count),add:()=>count.value++});</script><template><h1>本页共享进度</h1><ProgressReader/><ProgressReader/></template>`,'两个后代初始共享0课，任意共享加一后两处同步。',
[['provide/inject','祖先与后代共享明确依赖。'],['readonly','约束接收方直接修改。'],['动作','由提供方负责更新事实。']],
['怎样让共享数据修改路径更清楚？','提供只读状态和明确动作','每个后代随意改任意字段','全部放到window','让状态所有者负责规则。'],
['共享计数初始为3。','count=ref(0)','count=ref(3)','两处初始3，增加后4。'],['修复共享动作只计算未保存。','count.value++','count.value+1'],
['为阅读活动提供初始2课共享进度，只放一个读取组件。',`<script setup>import {ref,readonly,provide} from 'vue';import ProgressReader from './components/ProgressReader.vue';const count=ref(2);provide('progress',{count:readonly(count),add:()=>count.value++});</script><template><h1>阅读活动</h1><ProgressReader/></template>`,'初始2课，动作后3课。'],['src/components/ProgressReader.vue'])
]],
['侦听、副作用与生命周期',[
v(9,'watch与过期工作清理','输入改变时取消旧工作，避免旧结果覆盖。',[
'watch用于响应明确数据源的变化执行副作用，例如延迟搜索。它不是computed的替代品，纯汇总优先使用计算值，不必额外维护同步状态。',
'下面输入改变后等三百毫秒才更新结果，再次输入时通过onCleanup清除上次计时器。旧任务失效，最终只采用最后一次输入。',
'回调参数包含新值、旧值和清理注册函数。清理跟随这次侦听工作，在重新执行或停止时释放相关资源，而不是等出错后再补一层页面刷新。',
'本课延迟只是演示，不是真实网络请求。后面会单独处理HTTP与取消，不能把setTimeout结果当成已从服务器获取资料。',
'快速输入HTML再改CSS，最终应显示CSS。清空后有明确提示，检查空值和快速连续输入两条路径。'
],`<script setup>import {ref,watch} from 'vue';const query=ref(''),result=ref('等待输入');watch(query,(value,old,onCleanup)=>{const timer=setTimeout(()=>{result.value=value.trim()?'延迟结果:'+value.trim():'请输入关键词';},300);onCleanup(()=>clearTimeout(timer));});</script><template><label>关键词<input v-model="query"></label><p role="status">{{result}}</p></template>`,'快速连续输入只保留最后一次三百毫秒后的结果。',
[['watch','响应指定数据源变化执行副作用。'],['onCleanup','释放本次过期工作。'],['计时器','异步演示，不等于HTTP。']],
['新输入到来时旧计时器宜怎样处理？','取消旧计时器','同时保留全部并随机展示','直接修改输入框DOM','旧工作不应覆盖新意图。'],
['把等待时间改为200毫秒。','},300)','},200)','最后输入在约200毫秒后出现。'],['修复结果始终使用固定旧文字。',"'延迟结果:'+value.trim()","'延迟结果:旧内容'"],
['写书名延迟提示，清空显示未选择，变化时取消上次工作。',`<script setup>import {ref,watch} from 'vue';const name=ref(''),message=ref('未选择');watch(name,(v,o,cleanup)=>{const timer=setTimeout(()=>message.value=v.trim()?'准备阅读:'+v.trim():'未选择',200);cleanup(()=>clearTimeout(timer));});</script><template><label>书名<input v-model="name"></label><p>{{message}}</p></template>`,'只显示最后输入的书名，清空后未选择。']),
v(29,'watchEffect与依赖边界','理解自动追踪的同步读取范围。',[
'watchEffect会立即执行，并追踪执行过程中同步读取的响应式依赖。适合依赖和副作用紧密对应的小逻辑，不适合不加思考地包住整个应用。',
'下面课程名一改变，浏览器标题随之更新。初始就执行一次，不需要为了相同行为再手动调用一次设置函数。',
'清理时恢复原来的标题，组件卸载后不留下本课的页面副作用。保存原值放在开始处，不把每次变化后的新标题当成最初标题。',
'异步函数在await之后才读取的值，不应想当然地认为都被自动追踪。需要明确来源时使用watch，代码比猜测依赖更可靠。',
'修改标题再卸载组件，核对标题恢复。这里强调同步外部系统，不要为了计算一个大写字符串而滥用副作用。'
],`<script setup>import {ref,watchEffect} from 'vue';const name=ref('Vue');const original=document.title;watchEffect(cleanup=>{document.title='课程:'+name.value;cleanup(()=>{document.title=original;});});</script><template><label>课程名<input v-model="name"></label><p>标题已同步</p></template>`,'初始浏览器标题课程:Vue，修改后同步，卸载恢复原标题。',
[['watchEffect','立即运行并自动追踪同步依赖。'],['外部副作用','如document.title。'],['清理','停止后恢复外部资源。']],
['watchEffect主要自动追踪什么？','执行期间同步读取的响应式依赖','所有await后的任意变量','全站全部字段','异步边界要单独理解。'],
['初始课程改为CSS。',"name=ref('Vue')","name=ref('CSS')",'浏览器标题课程:CSS。'],['修复标题写成固定内容。',"'课程:'+name.value","'课程:固定'"],
['把阅读主题同步到浏览器标题并在清理时恢复。',`<script setup>import {ref,watchEffect} from 'vue';const topic=ref('星图'),old=document.title;watchEffect(cleanup=>{document.title='阅读:'+topic.value;cleanup(()=>document.title=old);});</script><template><label>阅读主题<input v-model="topic"></label></template>`,'主题变化同步标题，卸载恢复。']),
v(30,'watch数据源与对象字段','用getter侦听字段，避免把当前数字当数据源。',[
'watch需要可观察的数据源。reactive对象中的数字字段直接取出后只是当时数字，传给watch不会自动保留它与对象字段之间的连接。',
'使用getter函数返回plan.minutes，watch才知道每次需要读取哪个响应式字段。也可以提供ref或数据源数组，按需求明确观察边界。',
'下面只观察分钟，修改姓名不会被当作分钟变化。无需为了一个字段开深度侦听；深层遍历可能带来额外开销，也不自动提供完整历史快照。',
'回调显示旧值和新值，便于解释每次操作。观察对象引用与观察对象内部字段是两件事，先确定自己真正想响应哪种变化。',
'点击增加两次，记录0到5和5到10，再改名字确认没有额外记录。清楚的数据源能减少重复请求和难以理解的副作用。'
],`<script setup>import {reactive,ref,watch} from 'vue';const plan=reactive({name:'阿宁',minutes:0}),log=ref('尚无变化');watch(()=>plan.minutes,(n,o)=>log.value=o+'→'+n);</script><template><button @click="plan.minutes+=5">加5分钟</button><button @click="plan.name='小禾'">改名字</button><p>{{plan.name}}</p><p>{{log}}</p></template>`,'加5分钟显示0→5、5→10，改名字不改分钟日志。',
[['getter数据源','函数返回被观察字段。'],['deep','深层侦听有明确用途和成本。'],['旧新值','帮助追踪状态变化。']],
['侦听reactive数字字段宜传什么？','返回该字段的getter','字段当前数字','随便一个字符串','保持响应式读取连接。'],
['每次增加改为2分钟。','plan.minutes+=5','plan.minutes+=2','日志0→2、2→4。'],['修复观察了姓名而非分钟。','watch(()=>plan.minutes','watch(()=>plan.name'],
['侦听书籍页数字段，显示上一页数到当前页数。',`<script setup>import {reactive,ref,watch} from 'vue';const book=reactive({pages:1}),log=ref('未翻页');watch(()=>book.pages,(n,o)=>log.value=o+'→'+n);</script><template><button @click="book.pages++">翻一页</button><p>{{log}}</p></template>`,'首次1→2，再次2→3。']),
v(10,'生命周期与订阅清理','挂载后启动资源，卸载时停止。',[
'组件不仅计算界面，也可能订阅计时器或外部事件。onMounted在挂载后执行，onUnmounted负责移除这次组件拥有的资源，避免页面离开后继续消耗。',
'本例每秒递增学习秒数，在卸载时clearInterval。计时器句柄单独保存，不把句柄数字误当成业务秒数。',
'开发环境热更新可能触发重新创建，缺少清理会让一个计数越来越快。不要用刷新页面掩盖重复订阅，应该查资源建立与释放是否成对。',
'生命周期钩子应在设置阶段同步注册。等某次任意异步回调结束后才调用，可能已经脱离对应组件上下文。',
'等待两秒观察正常速度，再卸载确认不再运行。浏览器后台可能节流计时器，本例是练习计数，不适合直接当精确考试计时依据。'
],`<script setup>import {ref,onMounted,onUnmounted} from 'vue';const seconds=ref(0);let timer;onMounted(()=>{timer=setInterval(()=>seconds.value++,1000);});onUnmounted(()=>clearInterval(timer));</script><template><p>学习{{seconds}}秒</p></template>`,'每秒增加，卸载后清理计时器。',
[['onMounted','挂载后启动需要DOM或外部环境的工作。'],['onUnmounted','释放当前组件拥有资源。'],['成对清理','避免重复订阅与资源泄漏。']],
['setInterval对应的释放操作是什么？','clearInterval','再创建一个interval','只把文字改为空','必须释放实际计时器。'],
['初始秒数改为5。','seconds=ref(0)','seconds=ref(5)','初始5秒，再逐秒增加。'],['修复计时回调只计算未更新。','seconds.value++','seconds.value+1'],
['做每秒翻一页的演示，从1开始，卸载时清理。',`<script setup>import {ref,onMounted,onUnmounted} from 'vue';const pages=ref(1);let timer;onMounted(()=>timer=setInterval(()=>pages.value++,1000));onUnmounted(()=>clearInterval(timer));</script><template><p>演示页{{pages}}</p></template>`,'从1递增，卸载清理，明确只是演示。']),
v(31,'模板引用与焦点','在需要时操作真实元素，并处理尚未挂载。',[
'自动聚焦、测量和滚动需要访问真实元素，模板ref提供这条连接。它不同于保存业务数字的ref，初始值通常为空，挂载后才有节点。',
'下面点击开始输入后调用input.focus，标签仍然通过原生label关联输入。焦点操作只在用户明确触发时发生，不抢走正在操作其他区域的焦点。',
'条件分支移除输入后，引用可能重新变空，读取前应该检查。不要在所有渲染中反复focus，否则输入法与键盘导航容易被打断。',
'通常让模板负责内容变化，直接DOM操作只用于声明式数据难以表达的必要交互。用ref取得节点，不等于鼓励到处innerHTML修改正文。',
'分别点击标签和开始输入检查焦点，再使用Tab离开。能自然进入也能离开，才是完整的输入体验。'
],`<script setup>import {ref} from 'vue';const input=ref(null);function focus(){input.value?.focus();}</script><template><label>学习目标<input ref="input"></label><button @click="focus">开始输入</button></template>`,'点击开始输入，学习目标输入框获得焦点。',
[['模板ref','取得真实挂载节点。'],['focus','原生元素焦点操作。'],['可空引用','节点未挂载或已移除时可能为空。']],
['模板ref在挂载前一定有元素吗？','不一定，需要考虑空值','一定，编译器已创建DOM','等于元素id字符串','声明和实际挂载有时间差。'],
['更改输入标签为复习目标。','学习目标','复习目标','新标签可识别，焦点操作保持。'],['修复没有真正调用focus方法。','input.value?.focus();','input.value?.focus;'],
['写书名输入和继续填写按钮，按钮把焦点送到书名。',`<script setup>import {ref} from 'vue';const field=ref(null);</script><template><label>书名<input ref="field"></label><button @click="field?.focus()">继续填写</button></template>`,'点击继续填写后书名输入获得焦点。'])
]],
['真实本地HTTP与异步状态',[
v(32,'请求课程与HTTP状态','分开处理等待、成功与HTTP失败。',[
'fetch拿到响应并不表示业务成功，HTTP500通常仍会得到Response对象。先检查response.ok，再解析JSON，失败时给出可重试的信息。',
'配套开发服务提供本地/api/lesson，数据是教学模拟，不连接真实学生数据库。只有用npm run dev启动该工程才有此接口，静态构建不会自动携带它。',
'下面按钮启动请求，等待时禁用并显示读取中，结束后恢复。try处理结果，catch提供错误，finally清理等待状态，避免失败后按钮永远卡住。',
'接口中的title还要验证类型，合法JSON不等于合法课程。网络、HTTP、数据结构分别有自己的边界，不能靠一次成功截图证明所有情况都正确。',
'点击读取，观察等待再出现Vue。通过浏览器网络面板核对真实HTTP，再断开服务测试错误，明确本课实际验证的范围。'
],`<script setup>import {ref} from 'vue';const pending=ref(false),message=ref('尚未读取');async function load(){if(pending.value)return;pending.value=true;message.value='读取中';try{const r=await fetch('/api/lesson?topic=Vue');if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();if(!data||typeof data!=='object'||Array.isArray(data)||typeof data.title!=='string')throw Error('课程格式不符');message.value=data.title;}catch(e){message.value=e.message;}finally{pending.value=false;}}</script><template><button :disabled="pending" @click="load">读取课程</button><p role="status">{{message}}</p></template>`,'点击后短暂读取中，再显示Vue，按钮恢复。',
[['response.ok','判断HTTP成功状态。'],['finally','成功失败都清理等待状态。'],['开发模拟API','真实本地HTTP，不是线上数据库。']],
['fetch遇到HTTP500一定自动throw吗？','不一定，应检查response.ok','一定无需判断','只要返回JSON就成功','服务器返回 500 时，浏览器已经收到了 HTTP 响应，fetch 通常会兑现 Promise。先查 response.ok 或状态码判断业务请求是否成功；网络中断才是另一类可能让 Promise 拒绝的错误。'],
['请求主题改为CSS。','topic=Vue','topic=CSS','读取后显示CSS。'],['修复成功状态判断反了。','if(!r.ok)','if(r.ok)'],
['写读取Python课程按钮，处理等待与错误，重复点击被拦住。',`<script setup>import {ref} from 'vue';const busy=ref(false),text=ref('待查询');async function load(){if(busy.value)return;busy.value=true;try{const r=await fetch('/api/lesson?topic=Python');if(!r.ok)throw Error('读取失败');const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.title!=='string')throw Error('格式错误');text.value=d.title;}catch(e){text.value=e.message;}finally{busy.value=false;}}</script><template><button :disabled="busy" @click="load">查询Python</button><p>{{text}}</p></template>`,'真实本地请求后显示Python，等待结束恢复按钮。']),
v(33,'错误、空列表与格式验证','让每种结果都对应清楚的界面。',[
'没有课程、服务器失败和数据格式错误不是同一回事。学生看到空白无法判断原因，所以状态提示应该准确说明当前发生了什么。',
'下面提供教学模式选择，切换后点击读取。正常得到两门课，empty得到合法空数组，http-error返回500，bad-data返回不符合清单约定的对象。',
'验证不仅看Array.isArray，还检查每条记录的id和title类型。来自网络的数据是信任边界，不因为接口地址来自自己的工程就省略结构检查。',
'开始新请求先清空旧列表，避免错误提示下还残留上次成功数据造成误解。也可设计保留旧数据模式，但必须明确告诉用户正在显示旧结果。',
'依次走四种模式，再恢复正常确认可继续使用。错误处理要能恢复，不能让一次失败把页面永远锁死。'
],`<script setup>import {ref} from 'vue';const mode=ref('ok'),items=ref([]),message=ref('等待读取'),busy=ref(false);async function load(){if(busy.value)return;busy.value=true;items.value=[];message.value='读取中';try{const r=await fetch('/api/lessons?mode='+mode.value);if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||!Array.isArray(d.items)||!d.items.every(x=>x&&typeof x.id==='string'&&typeof x.title==='string'))throw Error('课程格式不符');items.value=d.items;message.value=d.items.length?'读取完成':'没有课程';}catch(e){message.value=e.message;}finally{busy.value=false;}}</script><template><label for="mode">接口模式</label><select id="mode" v-model="mode"><option value="ok">正常</option><option value="empty">空列表</option><option value="http-error">HTTP失败</option><option value="bad-data">格式错误</option></select><button :disabled="busy" @click="load">读取</button><p role="status">{{message}}</p><ul><li v-for="x in items" :key="x.id">{{x.title}}</li></ul></template>`,'正常两课、empty没有课程、失败HTTP500、错误结构课程格式不符。',
[['空状态','合法结果中没有项目。'],['结构校验','检查字段类型和容器。'],['恢复路径','错误后仍能重新读取。']],
['合法空数组应该显示什么？','没有课程','一定是网络断开','课程格式不符','空结果并非异常。'],
['初始选择空列表模式。',"mode=ref('ok')","mode=ref('empty')",'第一次读取显示没有课程。'],['修复空结果提示颠倒。',"d.items.length?'读取完成':'没有课程'","d.items.length?'没有课程':'读取完成'"],
['读取课程清单并提供重试，空结果显示暂无资料。',`<script setup>import {ref} from 'vue';const text=ref('尚未读取'),items=ref([]),busy=ref(false);async function load(){if(busy.value)return;busy.value=true;try{const r=await fetch('/api/lessons?mode=empty');if(!r.ok)throw Error('请求失败');const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||!Array.isArray(d.items)||!d.items.every(x=>x&&typeof x.id==='string'&&typeof x.title==='string'))throw Error('格式错误');items.value=d.items;text.value=d.items.length?'已读取':'暂无资料';}catch(e){text.value=e.message;}finally{busy.value=false;}}</script><template><button :disabled="busy" @click="load">重试读取</button><p>{{text}}</p><ul><li v-for="x in items" :key="x.id">{{x.title}}</li></ul></template>`,'本地空清单返回暂无资料，可再次请求。']),
v(34,'请求竞态与取消','只让当前选择的结果更新界面。',[
'先选HTML再选CSS，HTML请求可能更慢。若所有响应都直接写同一个结果，最后界面可能被旧HTML覆盖，与用户最新选择不一致。',
'下面watch在选择变化时建立AbortController，清理时取消旧请求，同时用active标记阻止失效任务提交结果。取消信号与结果有效性检查一起形成明确边界。',
'HTML故意延迟三百毫秒，CSS只延迟二十毫秒。这个差异帮助稳定复现竞态，不靠手速猜测是否存在问题。',
'旧请求被取消不应显示成用户可见错误，新请求仍需处理真实失败和格式问题。catch先检查这次工作是否还有效，再更新提示。',
'快速选择CSS并等旧请求原本结束的时间，界面仍应保持CSS。请求取消是前端工作清理，不等于撤销服务器已经完成的写入。'
],`<script setup>import {ref,watch} from 'vue';const topic=ref('HTML'),message=ref('');watch(topic,async(value,old,cleanup)=>{const controller=new AbortController();let active=true;cleanup(()=>{active=false;controller.abort();});message.value='读取中';try{const r=await fetch('/api/lesson?topic='+value+'&delay='+(value==='HTML'?300:20),{signal:controller.signal});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.title!=='string')throw Error('格式不符');if(active)message.value=d.title;}catch(e){if(active&&e.name!=='AbortError')message.value=e.message;}},{immediate:true});</script><template><button @click="topic='HTML'">选HTML</button><button @click="topic='CSS'">选CSS</button><p role="status">{{message}}</p></template>`,'迅速选CSS后显示CSS，旧慢请求不能覆盖。',
[['竞态','完成顺序不同于发起顺序。'],['AbortController','取消支持信号的请求。'],['有效性标记','防止过期任务写结果。']],
['取消前端请求能保证撤销服务器写入吗？','不能','一定能','仅HTML请求能','取消等待和撤销业务不是一回事。'],
['把快速选项改为Vue，按钮也同步。','CSS','Vue','迅速选Vue后保持Vue。'],['修复CSS请求错误读取HTML。',"'/api/lesson?topic='+value","'/api/lesson?topic=HTML'"],
['写书名请求切换，星图慢、远行快，过期结果不能覆盖。',`<script setup>import {ref,watch} from 'vue';const name=ref('星图'),text=ref('');watch(name,async(v,o,cleanup)=>{let active=true;const c=new AbortController();cleanup(()=>{active=false;c.abort();});try{const r=await fetch('/api/lesson?topic='+encodeURIComponent(v)+'&delay='+(v==='星图'?300:20),{signal:c.signal});if(!r.ok)throw Error('请求失败');const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.title!=='string')throw Error('格式错误');if(active)text.value=d.title;}catch(e){if(active&&e.name!=='AbortError')text.value=e.message;}},{immediate:true});</script><template><button @click="name='远行'">选远行</button><p>{{text}}</p></template>`,'迅速选择远行后旧星图不能覆盖。']),
v(35,'防抖搜索与卸载清理','减少无效请求，同时保留正确结果。',[
'连续敲四个字就发四次请求，通常没有学习价值。防抖先等待一小段输入暂停，只为最后意图发请求，节省计算也减少界面闪动。',
'下面每次输入设置二百毫秒计时器，新输入清理旧计时器和已启动请求。清空时显示请输入关键词，不为了空词发无意义请求。',
'防抖和竞态不同：前者减少发起，后者保证结果归属。即使已经防抖，较慢的旧请求仍可能晚返回，所以仍保留有效性和取消边界。',
'encodeURIComponent用于把关键词编码进查询参数，避免空格和特殊符号破坏URL。编码不是安全授权，也不代替服务器验证。',
'快速输入HTML再改CSS，用网络面板核对最终请求关键词。结果正确且不发过期输入请求，才验证了这一节的主要目标。'
],`<script setup>import {ref,watch} from 'vue';const query=ref(''),text=ref('请输入关键词');watch(query,(value,old,cleanup)=>{const c=new AbortController();let active=true;const word=value.trim();if(!word){text.value='请输入关键词';return;}const timer=setTimeout(async()=>{text.value='搜索中';try{const r=await fetch('/api/lesson?topic='+encodeURIComponent(word),{signal:c.signal});if(!r.ok)throw Error('请求失败');const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.title!=='string')throw Error('格式错误');if(active)text.value=d.title;}catch(e){if(active&&e.name!=='AbortError')text.value=e.message;}},200);cleanup(()=>{active=false;clearTimeout(timer);c.abort();});});</script><template><label>搜索<input v-model="query"></label><p role="status">{{text}}</p></template>`,'停输入约200毫秒后请求最后关键词，清空不请求。',
[['防抖','等待输入暂停后执行。'],['编码','保留查询参数结构。'],['清理','取消计时器与过期请求。']],
['防抖是否自动解决所有请求竞态？','不会，还要防止过期结果提交','会，永远只可能一个请求','仅慢网不需要','发起频率和结果归属不同。'],
['等待时间改为300毫秒。','},200)','},300)','停输入约300毫秒后发请求。'],['修复把输入编码函数本身当关键词。','encodeURIComponent(word)','encodeURIComponent("固定关键词")'],
['写阅读主题防抖查询，空白不请求，失败可继续改词。',`<script setup>import {ref,watch} from 'vue';const q=ref(''),result=ref('等待主题');watch(q,(v,o,cleanup)=>{let active=true;const c=new AbortController(),word=v.trim();if(!word){result.value='等待主题';return;}const timer=setTimeout(async()=>{try{const r=await fetch('/api/lesson?topic='+encodeURIComponent(word),{signal:c.signal});if(!r.ok)throw Error('失败');const d=await r.json();if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.title!=='string')throw Error('格式错误');if(active)result.value=d.title;}catch(e){if(active&&e.name!=='AbortError')result.value=e.message;}},200);cleanup(()=>{active=false;clearTimeout(timer);c.abort();});});</script><template><label>主题<input v-model="q"></label><p>{{result}}</p></template>`,'只请求最后的非空主题，过期结果不提交。']),
v(36,'提交等待与重复点击','界面禁用与函数守卫共同约束重复提交。',[
'提交后按钮还可连续点击，容易产生重复请求。只修改按钮文字不够，应同时有真实disabled和函数内部pending守卫，覆盖同一时刻的多次调用。',
'本地/api/save只模拟接收JSON并确认，不持久保存。界面明确写模拟接口已确认，不把确认响应描述成真实学习账号已经入库。',
'提交前验证目标，发送时Content-Type与JSON正文对应。response.ok和确认字段都检查，finally恢复按钮，使失败后仍有重试路径。',
'前端拦截不代替服务端幂等、鉴权和校验。本课先把单页交互做正确，真实业务还要按后端协议处理重复提交。',
'测试空白、正常提交和快速双击，用网络面板确认一次等待期间只发一次POST。学习证据来自真实请求数量，不来自按钮看起来忙碌。'
],`<script setup>import {ref} from 'vue';const goal=ref(''),pending=ref(false),message=ref('');async function send(){if(pending.value)return;const value=goal.value.trim();if(!value){message.value='请填写目标';return;}pending.value=true;message.value='发送中';try{const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({goal:value})});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(!d||d.acknowledged!==true)throw Error('未得到确认');message.value='模拟接口已确认';}catch(e){message.value=e.message;}finally{pending.value=false;}}</script><template><label>目标<input v-model="goal"></label><button :disabled="pending" @click="send">实验提交</button><p role="status">{{message}}</p></template>`,'空白不发送；等待中禁用且重复调用只发一次，成功显示模拟接口已确认。',
[['pending守卫','函数内部也拦住重复操作。'],['POST JSON','按约定提交结构化数据。'],['模拟确认','不等于持久化保存。']],
['只在前端禁用按钮就能保证服务端不重复处理吗？','不能，还需服务端机制','能，所有请求都来自这一个按钮','只要文字写提交中就能','各层承担各自约束。'],
['预填目标理解组件。',"goal=ref('')","goal=ref('理解组件')",'可直接提交预填目标，等待边界不变。'],['修复服务器已确认却报告失败。','d.acknowledged!==true','d.acknowledged===true'],
['做阅读计划模拟提交，拒绝空书名、等待中拦重复并显示确认。',`<script setup>import {ref} from 'vue';const title=ref('星图'),busy=ref(false),message=ref('');async function save(){if(busy.value||!title.value.trim())return;busy.value=true;try{const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({book:title.value.trim()})});if(!r.ok)throw Error('提交失败');const d=await r.json();if(!d||d.acknowledged!==true)throw Error('未确认');message.value='阅读模拟确认';}catch(e){message.value=e.message;}finally{busy.value=false;}}</script><template><label>书名<input v-model="title"></label><button :disabled="busy" @click="save">提交阅读计划</button><p>{{message}}</p></template>`,'等待时禁用，模拟确认后恢复。'])
]],
['复用逻辑与Pinia状态',[
v(37,'组合式函数与独立实例','提取可复用逻辑，同时明确状态是否共享。',[
'两个计数器需要同样的增加规则，可以抽出useCounter组合式函数。它复用逻辑，不代表每次调用都必须共享同一个计数。',
'配套函数把ref创建在函数内部，每次调用得到独立状态。若移到模块顶层，所有调用可能共享一个值，那是另一种设计，不能无意间发生。',
'下面调用两次，分别用a和b保存返回对象。嵌套ref在模板中显式读取value，避免把所有嵌套访问都误认为顶层自动解包。',
'组合式函数通常保持use前缀便于识别。若内部使用生命周期，需要在有组件上下文的设置阶段调用，不能任意在事件里创建一批订阅。',
'先只点A两次，B必须仍为零。用独立状态的可观察差异，验证抽取没有改变功能含义。'
],`<script setup>import {useCounter} from './composables/useCounter.js';const a=useCounter(),b=useCounter();</script><template><button @click="a.add">A:{{a.count.value}}</button><button @click="b.add">B:{{b.count.value}}</button></template>`,'点击A只改变A，B保持独立。',
[['composable','复用有状态逻辑。'],['函数内状态','每次调用可独立创建。'],['模块状态','可能被所有调用共享。']],
['复用组合式函数是否一定共享状态？','不一定，取决于状态创建位置','一定共享','一定不共享','先确定需要复用逻辑还是共享事实。'],
['A从3开始。','a=useCounter()','a=useCounter(3)','A初始3，B仍0。'],['修复B错误调用A动作。','@click="b.add"','@click="a.add"'],
['复用计数函数做已读和收藏两组独立计数。',`<script setup>import {useCounter} from './composables/useCounter.js';const read=useCounter(2),saved=useCounter();</script><template><button @click="read.add">已读:{{read.count.value}}</button><button @click="saved.add">收藏:{{saved.count.value}}</button></template>`,'已读从2增加，收藏从0增加，相互独立。'],['src/composables/useCounter.js']),
v(38,'本机草稿与存储失败','区分未保存与主动保存空文本。',[
'刷新后保留草稿可以先用localStorage，但它只属于当前浏览器当前来源，不会自动同步到账号或其他设备，也不适合保存密码等敏感数据。',
'读取null表示没有记录，空字符串表示用户保存了空内容。若用逻辑或把空字符串替换成默认值，用户清空后刷新会莫名恢复旧提示。',
'存储可能因浏览器策略或空间限制失败，读取和写入都使用try/catch。失败时给出可读提醒，不让一个辅助功能把整个学习页弄崩。',
'本例只保存短文本，不解析JSON。复杂对象需要额外结构校验与版本策略，当前没有需求就不引入更重的持久化方案。',
'输入草稿、刷新、清空、再刷新，四步都验证。最后应保留空内容，不能把空值和从未使用混为一谈。'
],`<script setup>import {ref,watch} from 'vue';const key='xingkong-vue-practice-goal';let initial='完成一题';try{const saved=localStorage.getItem(key);if(saved!==null)initial=saved;}catch{}const text=ref(initial),message=ref('本机草稿');watch(text,value=>{try{localStorage.setItem(key,value);message.value='已保存到本机';}catch{message.value='本机保存失败，请复制备份';}});</script><template><label>本机草稿<input v-model="text"></label><p role="status">{{message}}</p></template>`,'保存后刷新保留文字，主动清空后刷新仍为空。',
[['localStorage','当前来源的本机存储。'],['null与空串','未保存和主动清空不同。'],['存储异常','不能导致正文不可用。']],
['保存空字符串后应该怎样恢复？','保留空字符串','当作从未保存','自动生成旧草稿','尊重主动清空。'],
['默认草稿改为理解响应式。','完成一题','理解响应式','未保存过时用新默认，已保存内容不覆盖。'],['修复保存时错误覆盖用户草稿。','localStorage.setItem(key,value)','localStorage.setItem(key,"固定草稿")'],
['写书名本机草稿，区分未保存和空文本，写入失败有提示。',`<script setup>import {ref,watch} from 'vue';const key='xingkong-vue-book';let init='星图';try{const v=localStorage.getItem(key);if(v!==null)init=v;}catch{}const title=ref(init),message=ref('仅存本机');watch(title,v=>{try{localStorage.setItem(key,v);message.value='本机已记录';}catch{message.value='无法保存，请复制';}});</script><template><label>书名草稿<input v-model="title"></label><p>{{message}}</p></template>`,'文字与空值刷新后均按实际存储恢复。']),
v(39,'Pinia的状态、getter与action','在应用范围组织共享事实与修改规则。',[
'当多个不相邻页面需要同一项状态时，Pinia提供清楚的store组织方式。state保存事实，getter推导结果，action组织修改和异步行为。',
'配套main.js已经app.use(createPinia())，progress store用defineStore声明。没有安装插件就直接调用store，会丢失相应应用上下文。',
'下面通过store.count显示计数，用store.add统一增加。store对象本身可以响应式读取，不必为了显示再复制一份count到另一个ref。',
'应用内共享不等于持久保存。刷新会重新建立state，跨设备同步仍需要真实后端；服务端渲染还要避免把每个请求状态混在一起。',
'先连续增加，再刷新确认重置。清楚说明状态寿命，能避免学生把演示计数误认为账户学习记录。'
],`<script setup>import {useProgressStore} from './stores/progress.js';const store=useProgressStore();</script><template><p>共享计数:{{store.count}}</p><button @click="store.add">增加</button><p>清单项数:{{store.total}}</p></template>`,'增加后共享计数递增，刷新重新初始化，不宣称同步账号。',
[['state','保存原始事实。'],['getter','从状态推导。'],['action','集中组织更新规则。']],
['Pinia本身会自动同步账号数据库吗？','不会','会，创建store自动建表','只要字段叫count就会','状态管理和数据服务不同。'],
['按钮文字改为完成一课。','>增加<','>完成一课<','新按钮调用相同action。'],['修复按钮引用action却没有调用。','@click="store.add"','@click="()=>store.add"'],
['使用进度store写阅读活动计数页。',`<script setup>import {useProgressStore} from './stores/progress.js';const progress=useProgressStore();</script><template><h1>阅读活动</h1><p>已读{{progress.count}}次</p><button @click="progress.add">完成阅读</button></template>`,'完成阅读推动共享计数增加。'],['src/main.js','src/stores/progress.js']),
v(40,'storeToRefs保留连接','解构store状态时保持响应式。',[
'Pinia store是响应式对象，直接解构count可能只拿到当时数字。按钮确实更新store，而局部count不变，就会出现看似更新失效的界面。',
'storeToRefs为状态和getter建立ref连接，再解构即可保持更新。action可以直接从store获取，不需要把函数也当状态ref处理。',
'下面同时显示解构后的count与原store.count。每次增加两处应该一致，这是判断连接是否保留的直接证据。',
'不要为了修复解构问题再加一个watch手动复制数字，那会制造第二份事实。修复数据连接比维护额外同步逻辑更简单可靠。',
'连续点击与恢复页面都要检查。解构是语言语法，响应式连接是框架行为，两者需要配合理解。'
],`<script setup>import {storeToRefs} from 'pinia';import {useProgressStore} from './stores/progress.js';const store=useProgressStore();const {count}=storeToRefs(store);</script><template><p>解构:{{count}}</p><p>原值:{{store.count}}</p><button @click="store.add">增加</button></template>`,'增加后解构与原值同步为1、2。',
[['storeToRefs','为状态和getter保留ref连接。'],['解构','普通取值可能失去响应式连接。'],['单一事实','避免再加手工同步副本。']],
['解构Pinia状态优先用什么？','storeToRefs','JSON.stringify','额外setInterval','保留原状态连接。'],
['把原值标签改为store值。','原值:','store值:','两处数值仍同步。'],['修复直接解构导致不更新。','const {count}=storeToRefs(store)','const {count}=store'],
['解构count和total，显示阅读次数与条目数，按钮调用action。',`<script setup>import {storeToRefs} from 'pinia';import {useProgressStore} from './stores/progress.js';const store=useProgressStore();const {count,total}=storeToRefs(store);</script><template><p>阅读{{count}}次/条目{{total}}项</p><button @click="store.add">记一次阅读</button></template>`,'次数响应更新，total来自getter。'],['src/stores/progress.js']),
v(41,'异步action与恢复状态','把请求规则集中在store，页面清楚展示过程。',[
'多个页面需要同样的课程清单时，可以把加载规则放在store action中，避免每个组件复制HTTP检查、结构验证和等待处理。',
'配套load支持正常、空清单和HTTP失败模式，pending守卫防重复，finally恢复状态。页面只负责传入模式和展示items、error、pending。',
'开始加载时清空旧items与error，防止新失败下出现旧结果。错误后可换模式再次读取，不能因为store共享就让错误永远粘在所有页面。',
'状态越共享，边界越要清楚。本课是一份应用级清单；若同时有多个独立查询，需要按查询身份区分状态，而不是全部抢写同一个items。',
'验证正常、失败、恢复和空结果，观察按钮禁用。真实本地HTTP通过不等于线上API已经接入，这个练习不使用用户模型额度。'
],`<script setup>import {ref} from 'vue';import {useProgressStore} from './stores/progress.js';const store=useProgressStore(),mode=ref('ok');</script><template><label for="mode">模式</label><select id="mode" v-model="mode"><option value="ok">正常</option><option value="empty">空清单</option><option value="http-error">失败</option></select><button :disabled="store.pending" @click="store.load(mode)">加载清单</button><p role="status">{{store.pending?'读取中':store.error||('共'+store.total+'课')}}</p><ul><li v-for="x in store.items" :key="x.id">{{x.title}}</li></ul></template>`,'正常2课，失败显示HTTP500，恢复正常可重新加载，空清单0课。',
[['异步action','集中请求和更新规则。'],['共享等待','多处界面读同一状态。'],['状态归属','独立查询不应无意混写。']],
['共享action失败后还需要恢复路径吗？','需要，应能重新加载','不需要，刷新电脑即可','错误只能永久保存','共享状态也要可恢复。'],
['初始模式为空清单。',"mode=ref('ok')","mode=ref('empty')",'初次加载0课。'],['修复加载按钮没有调用action。','@click="store.load(mode)"','@click="()=>store.load"'],
['写固定读取正常清单的阅读资料页，呈现等待、错误和总数。',`<script setup>import {useProgressStore} from './stores/progress.js';const store=useProgressStore();</script><template><h1>阅读资料</h1><button :disabled="store.pending" @click="store.load()">读取资料</button><p role="status">{{store.pending?'读取中':store.error||('资料'+store.total+'项')}}</p><ul><li v-for="x in store.items" :key="x.id">{{x.title}}</li></ul></template>`,'读取后两项资料，等待与失败都可见。'],['src/stores/progress.js'])
]],
['路由与页面组织',[
v(42,'RouterLink与RouterView','把网址、页面组件和导航对应起来。',[
'单页应用的路由把URL映射到组件，导航时不必重新下载整个HTML。RouterLink负责站内导航，RouterView展示当前匹配的页面，两者各有职责。',
'配套router.js已经注册主页、课程、空间和兜底页面，main.js安装router。下面App只显示导航和出口，文件之间的连接可在配套源码里核对。',
'本工程使用hash模式，地址中#后面表示客户端路径，方便本地静态环境练习。history模式通常还需服务器回退规则，不能只改名字就保证部署成功。',
'浏览器前进后退也应该更新页面，不要只在点击时手动改一个active字符串。路由状态与显示组件应由路由器统一协调。',
'点击课程、返回主页、使用浏览器后退，再输入不存在的路径。能走通正常和兜底路径，才覆盖基本导航闭环。'
],`<script setup>import {RouterLink,RouterView} from 'vue-router';</script><template><nav><RouterLink to="/">首页</RouterLink> <RouterLink to="/lesson/html">HTML课程</RouterLink></nav><RouterView/></template>`,'首页显示课程首页，点HTML课程显示课程:html，后退恢复。',
[['RouterLink','客户端站内导航。'],['RouterView','当前匹配页面的出口。'],['hash历史','使用URL片段表示路径。']],
['RouterView负责什么？','展示当前路由匹配组件','直接创建数据库','替代所有按钮','路由匹配与展示出口对应。'],
['HTML导航改为CSS并同步文字。','to="/lesson/html">HTML','to="/lesson/css">CSS','课程路径css，页面对应更新。'],['修复课程链接误指主页。','to="/lesson/html"','to="/"'],
['写阅读站导航，提供主页和学习空间计划页。',`<script setup>import {RouterLink,RouterView} from 'vue-router';</script><template><h1>阅读站</h1><nav><RouterLink to="/">阅读首页</RouterLink> <RouterLink to="/workspace/plan">阅读计划</RouterLink></nav><RouterView/></template>`,'计划导航显示空间和本周计划。'],['src/main.js','src/router.js','src/pages/HomeView.vue','src/pages/LessonView.vue']),
v(43,'动态参数与组件复用','参数变化时读取最新route，不依赖重新挂载。',[
'/lesson/:id用一个路由规则表示多门课程。HTML切到CSS时，路由组件可能被复用，不保证重新执行一次所有设置代码。',
'useRoute得到响应式路由对象，computed或watch读取具体params.id。只在初始化抄一份字符串，后续导航可能还显示旧课程。',
'下面上方直接显示当前参数，RouterView显示配套课程页。二者应始终一致，借此核对页面身份和URL是否同步。',
'URL参数是外部输入，不应直接当文件系统路径或服务端权限依据。真实课程读取需要校验允许的id并处理不存在的记录。',
'反复在HTML和CSS间切换，确认未刷新也能更新。理解复用后的参数变化，比强制给所有页面随机key更可靠。'
],`<script setup>import {computed} from 'vue';import {useRoute,RouterLink,RouterView} from 'vue-router';const route=useRoute();const id=computed(()=>route.params.id||'无');</script><template><RouterLink to="/lesson/html">选HTML</RouterLink> <RouterLink to="/lesson/css">选CSS</RouterLink><p>当前参数:{{id}}</p><RouterView/></template>`,'切换路由后当前参数与课程标题同步。',
[['动态参数','一条规则对应不同记录。'],['组件复用','参数变化未必重新挂载。'],['响应式route','读取最新路由事实。']],
['参数变化是否一定重建组件？','不一定，应响应参数变化','一定，什么都不用管','只有标题大写才重建','复用是常见行为。'],
['默认无参数提示改为首页。',"||'无'","||'首页'",'主页显示当前参数:首页。'],['修复参数只在初始化读取一次。',"const id=computed(()=>route.params.id||'无')","const id=route.params.id||'无'"],
['做两门阅读课程链接及当前课程id显示。',`<script setup>import {computed} from 'vue';import {useRoute,RouterLink} from 'vue-router';const route=useRoute(),id=computed(()=>route.params.id||'未选');</script><template><RouterLink to="/lesson/reading">阅读课</RouterLink> <RouterLink to="/lesson/writing">写作课</RouterLink><p>当前:{{id}}</p></template>`,'切换后分别reading与writing。'],['src/router.js','src/pages/LessonView.vue']),
v(44,'查询参数作为筛选事实','让筛选可以分享并随浏览器历史恢复。',[
'搜索条件放在URL查询中，复制网址就能恢复相同筛选。此时URL是事实来源，不应再维护一个永远不同步的独立query状态。',
'下面computed从route.query.q读字符串，写入时router.replace更新查询。只接受字符串，数组或其他异常形状按空值处理，避免隐式类型混乱。',
'replace适合不希望每次敲字都新增历史记录的场景。提交式搜索也可用push保留每次明确查询，需要按真实导航体验选择。',
'把现有query展开再更新q，避免无意删除其他参数。URL只能表达可公开分享的条件，不要把密码或敏感个人记录写进去。',
'输入css核对URL与列表，再清空恢复。刷新页面应保持同一筛选，这就是可分享状态与单页临时输入的区别。'
],`<script setup>import {computed} from 'vue';import {useRoute,useRouter} from 'vue-router';const route=useRoute(),router=useRouter();const q=computed({get:()=>typeof route.query.q==='string'?route.query.q:'',set:value=>router.replace({query:{...route.query,q:value||undefined}})});const found=computed(()=>['HTML','CSS'].filter(x=>x.toLowerCase().includes(q.value.toLowerCase())));</script><template><label>查询<input v-model="q"></label><ul><li v-for="name in found" :key="name">{{name}}</li></ul></template>`,'输入css只显示CSS，URL含q=css，刷新仍保留。',
[['query','可分享的查询条件。'],['replace','替换当前历史条目。'],['单一来源','URL与显示状态保持一致。']],
['为何不再复制一份永不同步的查询ref？','避免与URL事实冲突','ref无法保存字符串','所有输入必须联网','让一个来源决定当前筛选。'],
['课程列表增加Vue。',"['HTML','CSS']","['HTML','CSS','Vue']",'空查询显示三课，vue能匹配。'],['修复写入了错误查询字段。','q:value||undefined','keyword:value||undefined'],
['用URL的q筛选星图与远行，输入时replace更新。',`<script setup>import {computed} from 'vue';import {useRoute,useRouter} from 'vue-router';const route=useRoute(),router=useRouter();const q=computed({get:()=>typeof route.query.q==='string'?route.query.q:'',set:v=>router.replace({query:{q:v||undefined}})});const books=computed(()=>['星图','远行'].filter(x=>x.includes(q.value)));</script><template><label>查书<input v-model="q"></label><ul><li v-for="b in books" :key="b">{{b}}</li></ul></template>`,'查书条件与URL一致，刷新恢复。'],['src/router.js']),
v(45,'嵌套路由与未找到页面','用父布局承载子页面，明确缺失路径反馈。',[
'学习空间有共同标题，下面又有计划等子页面。嵌套路由让父组件保留外壳，通过自己的RouterView显示当前子页面，不必每页重复布局。',
'配套workspace的children包含相对路径plan，组合后是/workspace/plan。子路径和完整路径不要混淆，App里的顶层出口与父页出口也各自存在。',
'兜底:pathMatch规则为未知路径提供明确未找到页面。没有匹配不等于网络断开，应该让用户知道是网址范围问题。',
'父路由不一定必须自动显示某个子页，需要默认子项或重定向时再明确配置。不要让空白区域承担含糊的导航意义。',
'点击计划应同时看到学习空间与本周计划，未知页应有反馈。然后用正常链接返回，确认异常路径不会困住用户。'
],`<script setup>import {RouterLink,RouterView} from 'vue-router';</script><template><nav><RouterLink to="/workspace/plan">计划</RouterLink> <RouterLink to="/missing">未知页</RouterLink> <RouterLink to="/">回首页</RouterLink></nav><RouterView/></template>`,'计划页同时有父标题与子标题，未知页显示未找到页面。',
[['children','嵌套路由声明。'],['父级出口','承载子路由组件。'],['兜底路由','处理未匹配路径。']],
['嵌套路由父组件通常需要什么？','自己的RouterView出口','另一份完整HTML文档','删除所有子路由','匹配后还需要地方展示。'],
['把计划链接文字改为本周安排。','>计划<','>本周安排<','新文字仍打开相同子页面。'],['修复计划链接缺少父路径。','to="/workspace/plan"','to="/plan"'],
['写含学习计划、首页与找不到页面导航的阅读站。',`<script setup>import {RouterLink,RouterView} from 'vue-router';</script><template><h1>读书导航</h1><RouterLink to="/workspace/plan">安排阅读</RouterLink> <RouterLink to="/">起点</RouterLink> <RouterLink to="/unknown-book">测试缺页</RouterLink><RouterView/></template>`,'三条导航各有清楚反馈，可返回。'],['src/router.js','src/pages/WorkspaceView.vue','src/pages/PlanView.vue','src/pages/NotFoundView.vue']),
v(46,'导航守卫与前后端权限边界','用守卫辅助流程，但不把它当安全授权。',[
'有些练习要求先确认准备再进入，导航守卫可以做前端流程提示。它运行在浏览器里，用户可以修改，不能用来保护真实收费内容或私人数据。',
'下面beforeEach检查目标meta，未准备时返回false取消导航并显示提醒。准备状态只是本页练习变量，与登录身份、服务器权限完全分开。',
'守卫返回的移除函数在组件卸载时调用，避免热更新或重复进入后叠加多个守卫。共享路由资源同样需要清理。',
'真实授权必须在服务端每次请求检查身份和资源权限。隐藏按钮、阻止导航和修改URL，都不能代替后端规则。',
'先尝试进入看到提示，再准备并进入，最后返回。记录前端引导成功，不夸大为已完成安全鉴权系统。'
],`<script setup>import {ref,onUnmounted} from 'vue';import {useRouter,RouterLink,RouterView} from 'vue-router';const router=useRouter(),ready=ref(false),message=ref('');const remove=router.beforeEach(to=>{if(to.meta.needsReady&&!ready.value){message.value='请先准备';return false;}});onUnmounted(remove);</script><template><button @click="ready=true;message='已准备'">准备</button><RouterLink to="/practice">进入练习</RouterLink> <RouterLink to="/">首页</RouterLink><p role="status">{{message}}</p><RouterView/></template>`,'未准备被阻止，准备后可进入练习；明确只是前端流程。',
[['beforeEach','导航前检查流程。'],['meta','路由附加约定信息。'],['服务端授权','不能被浏览器守卫代替。']],
['前端守卫可以保护服务器私人数据吗？','不能，服务端仍须检查权限','可以，取消导航就绝对安全','改链接颜色即可','客户端受用户控制。'],
['把未准备提醒改为先确认学习材料。','请先准备','先确认学习材料','被阻止时显示新提醒。'],['修复未准备时反而允许进入。','return false;','return true;'],
['写阅读前准备流程，未准备不能进入练习，卸载移除守卫。',`<script setup>import {ref,onUnmounted} from 'vue';import {useRouter,RouterLink,RouterView} from 'vue-router';const r=useRouter(),ok=ref(false),text=ref('');const off=r.beforeEach(to=>{if(to.meta.needsReady&&!ok.value){text.value='请先阅读说明';return false;}});onUnmounted(off);</script><template><button @click="ok=true">读过说明</button><RouterLink to="/practice">进入阅读练习</RouterLink><p>{{text}}</p><RouterView/></template>`,'先提示阅读说明，确认后才进入前端练习页。'],['src/router.js','src/pages/PracticeView.vue'])
]],
['内置组件与按需呈现',[
v(47,'KeepAlive与状态保留','区分缓存组件、隐藏元素和普通卸载。',[
'切换学习面板时，有时希望保留面板内部计数。KeepAlive可以缓存符合条件的组件实例，使它离开可见位置后不按普通方式立即销毁。',
'下面PageCounter的count属于子组件，增加后隐藏再显示应保持。没有KeepAlive时v-if移除再创建，计数通常会回到初值。',
'缓存不是资源暂停。需要在停用时停止订阅、激活时恢复的组件，应使用onDeactivated和onActivated；仅写onUnmounted可能不足以覆盖缓存期间。',
'缓存有数量与内存成本，长期动态页面可设置max并控制include等范围。不要把每个页面都缓存，先说明需要保留什么状态。',
'点击增加、隐藏、显示核对计数，再刷新观察状态重置。缓存只在当前应用生命周期内，不等于账号永久保存。'
],`<script setup>import {ref} from 'vue';import PageCounter from './components/PageCounter.vue';const show=ref(true);</script><template><button @click="show=!show">切换面板</button><KeepAlive :max="2"><PageCounter v-if="show"/></KeepAlive></template>`,'页内计数增加后隐藏再显示仍保留。',
[['KeepAlive','缓存组件实例。'],['activated/deactivated','缓存实例激活与停用边界。'],['max','限制缓存数量。']],
['缓存组件停用时一定已卸载吗？','不一定，可使用停用钩子管理资源','一定，所有计时器自动销毁','永远不存在内存成本','缓存与卸载不同。'],
['缓存上限改为1。',':max="2"',':max="1"','单面板保留行为不变，上限明确。'],['修复移除了缓存导致状态重置。','<KeepAlive :max="2"><PageCounter v-if="show"/></KeepAlive>','<PageCounter v-if="show"/>'],
['做阅读练习面板切换，使用缓存保留页内次数。',`<script setup>import {ref} from 'vue';import PageCounter from './components/PageCounter.vue';const open=ref(true);</script><template><h1>阅读练习</h1><button @click="open=!open">开关练习</button><KeepAlive :max="1"><PageCounter v-if="open"/></KeepAlive></template>`,'开关练习后子计数保留。'],['src/components/PageCounter.vue']),
v(48,'Transition与减少动态效果','把进入离开动画作为反馈而非操作障碍。',[
'界面内容突然出现容易显得生硬，Transition为一个条件切换节点提供进入和离开阶段。先保证不带动画也能完整操作，再加轻量反馈。',
'本例淡入淡出只用透明度，持续一百八十毫秒。v-if仍然决定节点存在，动画只是连接过程，不应挡住用户继续阅读或制造假进度。',
'CSS类名与Transition的name对应，enter-active和leave-active定义持续时间，from或to定义透明状态。名称写错可能没有动画，但业务条件仍需正确。',
'使用prefers-reduced-motion减少动态效果，为容易受动画影响的用户保留舒适体验。不是所有交互都需要飞入、旋转和长时间等待。',
'反复开关提示，核对文字和按钮始终可用。把动画关闭后也应能理解状态，这样动态效果才是辅助而非唯一信息。'
],`<script setup>import {ref} from 'vue';const open=ref(false);</script><template><button @click="open=!open">查看提示</button><Transition name="fade"><p v-if="open">先预测，再运行。</p></Transition></template><style scoped>.fade-enter-active,.fade-leave-active{transition:opacity .18s}.fade-enter-from,.fade-leave-to{opacity:0}@media(prefers-reduced-motion:reduce){.fade-enter-active,.fade-leave-active{transition:none}}</style>`,'点击后提示淡入，再点击淡出；减少动态模式不做过渡。',
[['Transition','单节点进入离开反馈。'],['过渡类','对应进入离开不同阶段。'],['减少动态','尊重系统动画偏好。']],
['动画关闭后还能正常使用吗？','应当可以','不能，否则不高级','只保留空白','动画是辅助反馈。'],
['提示改为读懂一处，再改一处。','先预测，再运行。','读懂一处，再改一处。','内容更新，开关仍有效。'],['修复提示与开关条件相反。','v-if="open"','v-if="!open"'],
['写阅读建议淡入提示，保留减少动态样式。',`<script setup>import {ref} from 'vue';const show=ref(false);</script><template><button @click="show=!show">阅读建议</button><Transition name="hint"><p v-if="show">读完后说出自己的理解。</p></Transition></template><style scoped>.hint-enter-active,.hint-leave-active{transition:opacity .15s}.hint-enter-from,.hint-leave-to{opacity:0}@media(prefers-reduced-motion:reduce){.hint-enter-active,.hint-leave-active{transition:none}}</style>`,'提示可反复切换，减少动态时直接变化。']),
v(49,'TransitionGroup与列表移动','用稳定key连接列表身份和移动反馈。',[
'列表添加删除或换序时，TransitionGroup可以为多条记录提供过渡。它需要每项有稳定key，动画不能弥补错误的记录身份。',
'下面三个时长反转顺序，每条li保留自己的id。move类负责位置变化过渡，进入离开类负责增删阶段，职责不同。',
'tag指定实际列表容器，保持ul与li语义。为了动效随便套无意义div可能破坏列表结构，视觉和语义应该一起检查。',
'只用轻量transform过渡，并尊重减少动态设置。不要为了流畅把整页数据复制多份或隐藏真实操作状态。',
'反转两次应回到原序，列表数量不变。先验证数据和顺序，再观察过渡，避免被看起来会动的错误结果迷惑。'
],`<script setup>import {ref} from 'vue';const items=ref([{id:1,n:5},{id:2,n:20},{id:3,n:30}]);</script><template><button @click="items.reverse()">反转列表</button><TransitionGroup name="list" tag="ul"><li v-for="x in items" :key="x.id">{{x.n}}分钟</li></TransitionGroup></template><style scoped>.list-move{transition:transform .18s}@media(prefers-reduced-motion:reduce){.list-move{transition:none}}</style>`,'反转后30、20、5，三条记录身份保留，再反转恢复。',
[['TransitionGroup','多项目过渡。'],['move类','控制位置变化反馈。'],['列表语义','容器与子项正确对应。']],
['列表动画可以代替稳定key吗？','不能','可以，只要颜色相同','随机key更顺滑','身份正确是动画和状态的基础。'],
['把30分钟改为40。','n:30','n:40','反转后40、20、5。'],['修复按钮没有真正反转数组。','items.reverse()','items.slice()'],
['用过渡列表展示两本书并支持反转，尊重减少动态。',`<script setup>import {ref} from 'vue';const books=ref([{id:1,name:'星图'},{id:2,name:'远行'}]);</script><template><button @click="books.reverse()">换序书单</button><TransitionGroup tag="ul" name="books"><li v-for="b in books" :key="b.id">{{b.name}}</li></TransitionGroup></template><style scoped>.books-move{transition:transform .15s}@media(prefers-reduced-motion:reduce){.books-move{transition:none}}</style>`,'书单交换位置且语义保持。']),
v(50,'Teleport与浮层边界','改变实际DOM位置，不改变组件逻辑归属。',[
'侧栏或提示有时会被父容器的裁剪和层级限制。Teleport把内容送到指定DOM位置，而组件的props、事件和依赖关系仍留在原逻辑树中。',
'下面把非模态说明aside放到body下，打开与关闭由App的open控制。目标节点必须存在，不能把to理解成另一个网页网址。',
'这个示例不是完整模态对话框，因此不宣称具有焦点圈定或阻止背景操作。真实模态优先考虑原生dialog并验证键盘与焦点恢复。',
'浮层关闭后节点应移除，不能只把文字变透明留下不可见遮罩。布局技巧也有交互边界，不能因看起来脱离容器就忽略可操作性。',
'用元素检查器核对aside直接位于body，点击关闭后消失。内容仍由当前组件状态控制，不需要再创建第二个Vue应用。'
],`<script setup>import {ref} from 'vue';const open=ref(false);</script><template><button @click="open=true">打开说明</button><Teleport to="body"><aside v-if="open" aria-label="课程说明"><p>这是非模态课程说明。</p><button @click="open=false">关闭说明</button></aside></Teleport></template>`,'打开后aside直接在body下，关闭后移除。',
[['Teleport','移动实际DOM挂载位置。'],['逻辑归属','组件上下文不因此改变。'],['非模态','不冒充完整模态焦点管理。']],
['Teleport会创建独立的组件应用吗？','不会，逻辑树归属仍保留','会，必须重新装Pinia','自动跳转网站','移动DOM不等于拆开逻辑树。'],
['说明文字改为先完成一题再继续。','这是非模态课程说明。','先完成一题再继续。','浮层显示新文字。'],['修复关闭动作仍将open设为true。','@click="open=false"','@click="open=true"'],
['做可关闭的非模态阅读提示，发送到body。',`<script setup>import {ref} from 'vue';const show=ref(false);</script><template><button @click="show=true">阅读提示</button><Teleport to="body"><aside v-if="show" aria-label="阅读提示"><p>先阅读例子。</p><button @click="show=false">收起提示</button></aside></Teleport></template>`,'提示位于body，收起后移除。']),
v(51,'异步组件与代码拆分','按需加载组件模块，区分模块与数据请求。',[
'课程细节不一定首屏就用到，可以通过defineAsyncComponent与动态import按需加载模块。它处理组件代码，普通HTTP数据仍需另行管理状态。',
'配套AsyncDetail.vue是独立文件，构建工具会为动态导入组织产物。只写一个延迟字符串不等于真的完成模块拆分。',
'下面点击后才呈现异步组件，配置加载与错误提示，并设置超时。超时提示不会自动撤销所有底层工作，仍要按实际资源设计恢复策略。',
'本课使用稳定的异步组件能力，不把其他实验性功能当作必需前提。先把普通加载、错误和按需边界讲清楚，再按项目需要研究更复杂方案。',
'运行开发服务观察真实模块请求，再做生产构建确认存在独立资源。只看示例字符串通过语法检查，不能证明模块可以加载。'
],`<script setup>import {ref,defineAsyncComponent,h} from 'vue';const open=ref(false);const Detail=defineAsyncComponent({loader:()=>import('./components/AsyncDetail.vue'),loadingComponent:{render:()=>h('p','模块读取中')},errorComponent:{render:()=>h('p','模块读取失败，请重新进入')},delay:0,timeout:5000});</script><template><button @click="open=true">打开细节</button><Detail v-if="open"/></template>`,'点击后加载真实AsyncDetail组件并显示按需加载的课程细节。',
[['动态import','按需读取模块。'],['defineAsyncComponent','组织组件模块加载状态。'],['加载边界','模块代码与业务数据不同。']],
['异步组件会自动处理所有fetch数据吗？','不会，它主要加载组件模块','会，所有API自动缓存','无需真实模块文件','代码加载和数据请求分开。'],
['按钮改为展开课程细节。','打开细节','展开课程细节','新按钮仍加载同一模块。'],['修复按钮没有打开条件。','@click="open=true"','@click="open=false"'],
['做阅读细节的按需模块入口，加载同一配套细节组件。',`<script setup>import {ref,defineAsyncComponent,h} from 'vue';const show=ref(false);const Detail=defineAsyncComponent({loader:()=>import('./components/AsyncDetail.vue'),errorComponent:{render:()=>h('p','细节暂不可用')}});</script><template><h1>阅读详情</h1><button @click="show=true">读取详情</button><Detail v-if="show"/></template>`,'点击后真实模块显示，错误有独立反馈。'],['src/components/AsyncDetail.vue'])
]],
['错误恢复、样式、安全与测试',[
v(52,'onErrorCaptured与局部恢复','处理后代渲染故障，让其他区域仍可操作。',[
'一个课程子区域渲染出错，不应让整页都无法继续。祖先的onErrorCaptured可以捕获后代部分运行错误，并展示局部恢复界面。',
'配套BrokenLesson用computed在broken为true时故意抛出错误，便于真实复现。App提供模拟故障与恢复，不需要靠编辑错误语法来测试运行恢复。',
'捕获后设置failed并返回false阻止继续传播这次已处理错误。恢复时清掉故障条件再重建子区域，否则只是不断重试同一个错误。',
'这不能代替HTTP的try/catch，也不捕获所有异步来源和语法错误。理解错误边界比把所有故障都归为网络问题更有价值。',
'依次正常、故障、恢复，标题和按钮应该一直可用。生产项目还应适度记录问题，但不要把私人学习内容完整写进公开错误日志。'
],`<script setup>import {ref,onErrorCaptured} from 'vue';import BrokenLesson from './components/BrokenLesson.vue';const broken=ref(false),failed=ref(false);onErrorCaptured(()=>{failed.value=true;return false;});function recover(){broken.value=false;failed.value=false;}</script><template><h1>局部恢复</h1><button @click="broken=true">模拟故障</button><p v-if="failed" role="alert">课程区域暂时出错</p><BrokenLesson v-else :broken="broken"/><button @click="recover">恢复</button></template>`,'正常内容可见，模拟故障显示局部提示，恢复后正常。',
[['onErrorCaptured','祖先捕获后代部分运行错误。'],['局部降级','保留其他可用操作。'],['恢复条件','先移除故障原因再重建。']],
['局部错误边界能替代所有HTTP异常处理吗？','不能','能，所有异步自动到这里','只要返回false就能','不同来源要按各自边界处理。'],
['故障提示改为本段暂不可用，可以恢复。','课程区域暂时出错','本段暂不可用，可以恢复','模拟故障显示更明确提示。'],['修复恢复操作没有消除故障原因。','broken.value=false;failed.value=false','broken.value=true;failed.value=false'],
['用故障子组件做阅读区局部恢复，标题保持可用。',`<script setup>import {ref,onErrorCaptured} from 'vue';import BrokenLesson from './components/BrokenLesson.vue';const fail=ref(false),broken=ref(false);onErrorCaptured(()=>{fail.value=true;return false;});function retry(){broken.value=false;fail.value=false;}</script><template><h1>阅读区</h1><button @click="broken=true">测试故障</button><p v-if="fail">本段需要重试</p><BrokenLesson v-else :broken="broken"/><button @click="retry">重新阅读</button></template>`,'故障局部提示，重新阅读恢复。'],['src/components/BrokenLesson.vue']),
v(53,'自定义指令与DOM职责','只为必要底层DOM行为封装指令。',[
'组件负责界面结构，组合函数负责状态逻辑，自定义指令适合重复的底层DOM行为。不是所有函数都应该写成指令，先选与职责最贴近的工具。',
'本课vSelect在输入挂载时监听focus，聚焦后全选内容。设置阶段把指令变量命名为vSelect，模板使用v-select，保持可解释对应关系。',
'事件处理函数通过WeakMap与元素对应，卸载时移除相同函数引用。removeEventListener换一个新箭头函数不会移除原监听，这是常见资源清理错误。',
'这里不自动抢焦点，只有用户聚焦输入才选择文本。指令不能绕开原生表单语义，也不应把不可信内容塞进innerHTML。',
'点击输入并检查选择范围，再切换页面验证没有遗留工作。小功能保持短小，确有多处复用时再抽独立文件。'
],`<script setup>const handlers=new WeakMap();const vSelect={mounted(el){const select=()=>el.select();handlers.set(el,select);el.addEventListener('focus',select);},unmounted(el){el.removeEventListener('focus',handlers.get(el));handlers.delete(el);}};</script><template><label>快速修改<input value="完成一题" v-select></label></template>`,'聚焦输入后完整选中完成一题，卸载移除监听。',
[['自定义指令','封装必要的底层DOM行为。'],['相同函数引用','移除监听必须与注册相对应。'],['WeakMap','按元素关联处理函数。']],
['removeEventListener需要什么？','对应注册时的函数引用','任意新函数都行','只写事件名称即可','资源清理必须指向同一个监听。'],
['初始文本改为阅读一页。','完成一题','阅读一页','聚焦选中新文本。'],['修复指令未应用到输入。',' v-select',''],
['写挂载后添加title提示的指令，不修改用户输入值。',`<script setup>const vHint={mounted(el,binding){el.title=binding.value;},updated(el,binding){el.title=binding.value;}};</script><template><label>阅读目标<input v-hint="'写一个具体目标'" value="读懂案例"></label></template>`,'输入保留原值，title为写一个具体目标。']),
v(54,'scoped样式与可读布局','限制样式影响，同时保证窄屏可阅读。',[
'课程卡样式不应该顺手改坏整个网站。SFC的scoped通过编译生成选择器约束常见匹配范围，适合组件自己的排版，不是浏览器安全隔离沙箱。',
'下面用最大宽度限制正文、自动边距居中、grid排列卡片。minmax中的最小值受容器宽度限制，窄屏不会因为固定大卡片产生横向滚动。',
'文本行高和间距服务阅读，不能只追求密度。长链接和代码等内容仍需额外溢出策略，当前示例先覆盖普通文字卡片。',
'scoped对组件根和插槽等有特定规则，跨子组件内部样式要谨慎使用deep等方式。先通过组件props或约定样式接口解决，避免强行穿透所有实现。',
'把浏览器缩窄，确认卡片从并排到单列，标题和段落不裁切。样式的验收是实际阅读与操作，不是只看到一张桌面截图。'
],`<template><main><h1>清楚的学习卡</h1><section><article><h2>先理解</h2><p>用自己的话解释一个概念。</p></article><article><h2>再练习</h2><p>修改例子，观察真实结果。</p></article></section></main></template><style scoped>main{max-width:800px;margin:auto;padding:20px;line-height:1.7}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:16px}article{padding:16px;border:1px solid #cad7e5;border-radius:12px;overflow-wrap:anywhere}</style>`,'宽屏卡片并排，窄屏单列无横向裁切。',
[['scoped','编译约束样式范围。'],['minmax','结合容器安排卡片宽度。'],['阅读布局','行宽、行高和留白共同作用。']],
['scoped是否等于安全沙箱？','不是','是，任何脚本都被隔离','会自动消除所有溢出','样式约束与安全隔离不同。'],
['卡片间距改为24px。','gap:16px','gap:24px','卡片留白增加，窄屏仍可读。'],['修复正文固定超宽造成窄屏溢出。','max-width:800px','width:1200px'],
['做最大宽度700px的阅读页，两段内容有清楚间隔。',`<template><main><h1>阅读手记</h1><section><h2>概念</h2><p>先说清是什么。</p></section><section><h2>案例</h2><p>再解释为什么这样用。</p></section></main></template><style scoped>main{max-width:700px;margin:auto;padding:20px;line-height:1.8;overflow-wrap:anywhere}section+section{margin-top:24px}</style>`,'正文行宽适中，窄屏不横向溢出。']),
v(55,'文字安全与原生语义','把用户内容当文字，不随意解释为HTML。',[
'笔记可以包含尖括号，例如学生记录一段标签。普通插值会把它显示为文本，不应因为想保留排版就直接改成v-html执行任意内容。',
'下面初始笔记包含b标签，页面应该原样显示字符而非生成加粗节点。输入其他标签也保持文字，清楚区分代码学习与HTML注入。',
'表单保留可见label，反馈使用role=status。按钮与输入使用原生元素，能够被键盘自然操作，不需要用div模拟所有交互。',
'若业务确实展示富文本，需要可信来源、严格清洗和独立安全策略。Vue的文本转义不代表任意URL、样式或第三方脚本都自动安全。',
'用元素检查器确认没有根据输入创建b或i节点，再用Tab操作。安全与可访问性都要落在实际元素行为上。'
],`<script setup>import {ref} from 'vue';const note=ref('<b>学习笔记</b>');</script><template><label>笔记<input v-model="note"></label><p role="status">{{note}}</p></template>`,'标签字符原样显示，不产生输入内容对应的HTML节点。',
[['文本插值','默认按文字转义。'],['v-html风险','不可信内容不能直接执行为HTML。'],['原生语义','标签和控件支持基本辅助操作。']],
['未知来源笔记宜怎样展示？','普通文本插值','直接v-html','先写进script标签','用户文字不应变成可执行内容。'],
['初始笔记改为i标签文字。','<b>学习笔记</b>','<i>课堂记录</i>','原样显示i标签字符，不生成i元素。'],['修复把不可信文字当HTML。','<p role="status">{{note}}</p>','<p role="status" v-html="note"></p>'],
['写阅读摘要输入，初始含em标签，原样安全显示。',`<script setup>import {ref} from 'vue';const text=ref('<em>阅读摘要</em>');</script><template><label>摘要<input v-model="text"></label><p role="status">{{text}}</p></template>`,'标签文字可见，不生成em元素。']),
v(56,'纯函数规则与可运行测试','把业务计算从组件中分开，用Node断言检查边界。',[
'界面能点不代表统计一定正确。把清单汇总写成普通函数，输入记录返回总数和完成数，就能不依赖浏览器先验证核心规则。',
'配套summary.js明确要求数组且done为布尔值，错误形状直接抛出TypeError。真实输入边界要校验，不把字符串yes悄悄当true。',
'测试使用Node自带assert，不增加测试框架。正常清单、空数组、非法输入和不修改原数据都能用短断言检查，运行npm run test:logic取得真实结果。',
'本课页面调用同一个函数展示统计，避免测试一份逻辑、界面另写一份逻辑。纯规则通过仍需另测真实组件事件和请求。',
'故意把过滤条件反过来，确认断言能失败，再恢复。会发现错误的检查，比永远打印通过更能提供信心。'
],`<script setup>import {computed,ref} from 'vue';import {summarize} from './summary.js';const items=ref([{done:true},{done:false}]);const summary=computed(()=>summarize(items.value));</script><template><p>完成{{summary.completed}}/{{summary.total}}</p><button @click="items[1].done=!items[1].done">切换第二项</button></template>`,'初始完成1/2，切换2/2；npm run test:logic验证规则边界。',
[['纯函数','输入决定输出，不修改原数据。'],['assert','Node标准断言。'],['证据分层','规则、组件、真实接口分别验证。']],
['规则测试通过能证明所有界面正确吗？','不能，还要测组件与集成','能，按钮无需再试','只要截图漂亮即可','不同检查覆盖不同问题。'],
['初始两项都未完成。','{done:true},{done:false}','{done:false},{done:false}','初始0/2，切换后1/2。'],['修复汇总取了永远为空的切片。','summarize(items.value)','summarize(items.value.slice(0,0))'],
['用汇总函数统计三本书，支持切换第一本。',`<script setup>import {computed,ref} from 'vue';import {summarize} from './summary.js';const books=ref([{done:false},{done:true},{done:true}]);const sum=computed(()=>summarize(books.value));</script><template><p>已读{{sum.completed}}/{{sum.total}}</p><button @click="books[0].done=!books[0].done">切换首本</button></template>`,'初始2/3，切换3/3。'],['src/summary.js','tests/summary.test.mjs'])
]],
['完整客户端作品与交付检查',[
v(12,'综合：学习清单与派生统计','把新增、筛选、切换与统计组成完整学习清单。',[
'把前面知识连起来，学习清单至少需要添加任务、切换完成、筛选和统计。四个部分共享同一份原始记录，不各自维护一套互相漂移的数据。',
'新增trim后拒绝空白，成功后分配唯一id并清空输入。完成数从原清单计算，待做筛选只决定可见项，不会改变总进度。',
'每行按钮明确显示课程名与当前状态，便于理解也便于测试。切换后筛选结果和完成数一起变化，key让身份保持稳定。',
'本例状态在当前页内存，不宣称已保存到账号。若要本机持久化，应复用前面的异常与数据验证边界，而不是直接信任任何JSON。',
'验收时走空白、新增、切换、筛选、再回全部的完整路径。作品价值是学生能解释并改写这套数据流，不只是复制一个会动的清单。'
],`<script setup>import {ref,computed} from 'vue';const name=ref(''),mode=ref('all'),items=ref([{id:1,title:'理解响应式',done:true},{id:2,title:'练习组件',done:false}]);let id=3;const completed=computed(()=>items.value.filter(x=>x.done).length);const visible=computed(()=>mode.value==='todo'?items.value.filter(x=>!x.done):items.value);function add(){const title=name.value.trim();if(!title)return;items.value.push({id:id++,title,done:false});name.value='';}</script><template><main><h1>我的学习清单</h1><form @submit.prevent="add"><label>新任务<input v-model="name"></label><button>添加任务</button></form><p>完成{{completed}}/{{items.length}}</p><button @click="mode='all'">全部</button><button @click="mode='todo'">待做</button><ul><li v-for="x in visible" :key="x.id"><button @click="x.done=!x.done">{{x.title}}:{{x.done?'完成':'待做'}}</button></li></ul><p v-if="!visible.length">当前没有任务</p></main></template>`,'初始完成1/2；空白不新增，筛选不改变总数，切换实时更新。',
[['综合数据流','状态、计算、事件和列表共同工作。'],['进度分母','来自完整清单，不来自筛选结果。'],['完整路径','成功、边界与恢复都检查。']],
['待做筛选后的进度总数应来自哪里？','完整原清单','当前可见项数量','按钮总数','筛选不改变整体学习范围。'],
['添加默认目标阅读源码。',"name=ref('')","name=ref('阅读源码')",'点击添加后总数3，输入清空。'],['修复完成统计反成待做统计。','filter(x=>x.done).length','filter(x=>!x.done).length'],
['独立写阅读清单：空名拒绝、唯一id、切换已读、统计已读总数。',`<script setup>import {ref,computed} from 'vue';const title=ref(''),books=ref([]);let id=1;const read=computed(()=>books.value.filter(x=>x.done).length);function add(){const name=title.value.trim();if(name){books.value.push({id:id++,name,done:false});title.value='';}}</script><template><h1>阅读清单</h1><form @submit.prevent="add"><label>新书<input v-model="title"></label><button>加入</button></form><p>已读{{read}}/{{books.length}}</p><button v-for="b in books" :key="b.id" @click="b.done=!b.done">{{b.name}}:{{b.done?'已读':'未读'}}</button></template>`,'新增、清空、切换、统计形成完整闭环。']),
v(57,'项目：表单与接口确认','把合法输入、提交等待和结果反馈连在一起。',[
'小项目不是再堆几个组件，而是把完整用户路径做顺。这里输入课程目标和时长，只有规则通过才发送请求，等待时给出清楚反馈。',
'目标trim后非空，分钟必须是一到一百二十整数。输入边界复用已学规则，不因进入综合项目就省掉空值和小数检查。',
'提交体包含目标和分钟，HTTP状态与确认字段都验证。模拟服务只确认接收，不会创建课程或永久保存，所以成功文字明确限制为实验确认。',
'失败后保留用户输入，方便修正和重试，而不是一出错就清空所有内容。不要让节省代码变成学生重新填写的负担。',
'用空目标、0、小数、有效值和连续双击逐项验收。最后把自己的真实请求和结果写进实验记录，不能靠勾选自动证明能力。'
],`<script setup>import {ref} from 'vue';const goal=ref(''),minutes=ref(25),busy=ref(false),message=ref('');async function submit(){if(busy.value)return;const title=goal.value.trim(),n=minutes.value;if(!title||!Number.isInteger(n)||n<1||n>120){message.value='请填写目标和1到120整数分钟';return;}busy.value=true;message.value='正在提交';try{const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({goal:title,minutes:n})});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(!d||d.acknowledged!==true)throw Error('没有确认');message.value='实验确认:'+title+'/'+n+'分钟';}catch(e){message.value=e.message;}finally{busy.value=false;}}</script><template><h1>学习计划实验</h1><form @submit.prevent="submit"><label>目标<input v-model="goal"></label><label>分钟<input type="number" v-model.number="minutes"></label><button :disabled="busy">提交计划</button></form><p role="status">{{message}}</p></template>`,'非法输入不发请求，有效提交一次并显示实验确认，输入保留。',
[['完整表单','验证、等待、结果、重试连成路径。'],['保留输入','失败不造成重新填写。'],['接口确认','仅模拟接收，不等于课程生成。']],
['提交失败后为什么保留输入？','便于修正和重试','因为Vue不能清空','可以假装已经成功','减少无意义重复操作。'],
['默认分钟改为30。','minutes=ref(25)','minutes=ref(30)','有效目标按30分钟提交。'],['修复漏掉最低分钟限制。','n<1||','n<0||'],
['写阅读计划实验表单，书名非空、页数1到50整数，提交JSON并显示模拟确认。',`<script setup>import {ref} from 'vue';const book=ref(''),pages=ref(10),busy=ref(false),text=ref('');async function save(){if(busy.value)return;const name=book.value.trim(),n=pages.value;if(!name||!Number.isInteger(n)||n<1||n>50){text.value='请填写书名和1到50整数页';return;}busy.value=true;try{const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({book:name,pages:n})});if(!r.ok)throw Error('请求失败');const d=await r.json();if(!d||d.acknowledged!==true)throw Error('未确认');text.value='阅读模拟确认';}catch(e){text.value=e.message;}finally{busy.value=false;}}</script><template><form @submit.prevent="save"><label>书名<input v-model="book"></label><label>页数<input type="number" v-model.number="pages"></label><button :disabled="busy">提交阅读</button></form><p role="status">{{text}}</p></template>`,'空名和非法页数拒绝，有效值发送一次。']),
v(58,'项目：共享清单与本地筛选','把远程清单和临时视图状态分开。',[
'课程清单可能多页共享，当前搜索词却只服务这一页。把列表放在Pinia，把query放在组件内，避免所有字段都不加区分塞进全局store。',
'加载规则复用store action，页面通过computed筛选title。搜索不改store.items，清空后可以恢复原始列表，其他页面也不会丢数据。',
'等待、失败、尚未读取和没有匹配应区分。下面通过loaded记录是否已尝试，避免尚未请求就提示没有匹配课程。',
'失败后可以再次加载，成功后筛选应基于最新列表。真实多查询协作需要更细的数据身份，本项目先明确只维护这一份课程清单。',
'加载后输入css只剩CSS，输入未知词显示空结果，再清空恢复两项。共享与本地状态各有边界，能解释这个分工才是项目收获。'
],`<script setup>import {ref,computed} from 'vue';import {useProgressStore} from './stores/progress.js';const store=useProgressStore(),q=ref(''),loaded=ref(false);const visible=computed(()=>store.items.filter(x=>x.title.toLowerCase().includes(q.value.trim().toLowerCase())));async function load(){await store.load();loaded.value=true;}</script><template><h1>课程资料</h1><button :disabled="store.pending" @click="load">读取资料</button><label>筛选<input v-model="q"></label><p role="status" v-if="store.pending">读取中</p><p v-else-if="store.error">{{store.error}}</p><p v-else-if="!loaded">尚未读取</p><p v-else-if="!visible.length">没有匹配课程</p><ul><li v-for="x in visible" :key="x.id">{{x.title}}</li></ul><p>原清单{{store.total}}项</p></template>`,'未读取有提示，加载后可筛选，清空恢复且原清单总数不变。',
[['共享事实','远程清单由store保存。'],['本地视图','关键词只属于当前页面。'],['状态区分','尚未读取与空结果不同。']],
['页面搜索词必须放全局store吗？','不必，只在本页用可放组件内','必须，否则computed不可用','所有字段都必须放URL','状态范围按实际使用决定。'],
['初始筛选css。',"q=ref('')","q=ref('css')",'加载后只显示CSS，原清单2项。'],['修复筛选采用相反条件。','.includes(q.value.trim().toLowerCase())',' .includes("不存在")'],
['做共享资料页，加载后仅显示关键词匹配项，空词恢复全部。',`<script setup>import {ref,computed} from 'vue';import {useProgressStore} from './stores/progress.js';const s=useProgressStore(),word=ref('');const shown=computed(()=>s.items.filter(x=>x.title.toLowerCase().includes(word.value.trim().toLowerCase())));</script><template><h1>阅读资料检索</h1><button :disabled="s.pending" @click="s.load()">读取</button><label>关键词<input v-model="word"></label><p>{{s.error||('原始'+s.total+'项')}}</p><ul><li v-for="x in shown" :key="x.id">{{x.title}}</li></ul></template>`,'筛选不修改共享来源，失败可再次请求。'],['src/stores/progress.js']),
v(59,'项目：多页课程阅读器','用导航和复用组件组织连续阅读。',[
'一个完整客户端作品需要课程首页、具体课程与学习空间，不只是孤立的小计数器。先用已有路由与组件串起连续浏览，再补真实业务内容。',
'本课导航用命名路由传课程id，避免到处手工拼字符串。课程页面读取响应式参数，HTML到CSS的切换无需刷新仍能更新标题。',
'公共阅读说明放在App，具体页由RouterView呈现。不要把每个页面都复制一份导航，也不要把所有页面正文挤在一个巨大条件表达式里。',
'当前配套页只验证客户端结构，不声称已生成完整教材。接真实课程API时还要处理加载、失效id、权限和错误恢复，沿用前面边界。',
'从首页到两门课程，再到本周计划和返回，检查浏览器历史。页面组织清楚，才便于后续把知识点、练习和进度接成真实学习产品。'
],`<script setup>import {RouterLink,RouterView} from 'vue-router';</script><template><main><h1>我的课程阅读器</h1><nav aria-label="课程导航"><RouterLink to="/">首页</RouterLink> <RouterLink :to="{name:'lesson',params:{id:'html'}}">HTML</RouterLink> <RouterLink :to="{name:'lesson',params:{id:'css'}}">CSS</RouterLink> <RouterLink to="/workspace/plan">本周计划</RouterLink></nav><p>每次读懂一个知识点，再动手验证。</p><RouterView/></main></template><style scoped>main{max-width:800px;margin:auto;padding:20px;line-height:1.8}nav{display:flex;flex-wrap:wrap;gap:16px}</style>`,'首页、HTML、CSS、嵌套计划都能导航，窄屏导航换行。',
[['命名路由','按路由名和参数表达目标。'],['公共布局','导航与具体页面职责分开。'],['连续路径','跨页与浏览器历史一起验证。']],
['当前路由演示能证明已生成真实教材吗？','不能，还需内容与接口','能，标题就是完整教材','只要有导航就能','结构验证与教学内容不同。'],
['读者提示改为先预测结果，再执行代码。','每次读懂一个知识点，再动手验证。','先预测结果，再执行代码。','公共提示更新，各页导航不变。'],['修复CSS链接参数仍指向HTML。',"params:{id:'css'}","params:{id:'html'}"],
['独立搭一个阅读导航壳：主页、reading课程、学习计划与统一提示。',`<script setup>import {RouterLink,RouterView} from 'vue-router';</script><template><main><h1>阅读空间</h1><nav><RouterLink to="/">起点</RouterLink> <RouterLink :to="{name:'lesson',params:{id:'reading'}}">阅读课程</RouterLink> <RouterLink to="/workspace/plan">安排</RouterLink></nav><p>先读例子，再自己解释。</p><RouterView/></main></template><style scoped>main{max-width:760px;margin:auto;padding:20px;line-height:1.8}nav{display:flex;flex-wrap:wrap;gap:12px}</style>`,'导航、参数页、嵌套页与统一说明连通。'],['src/router.js','src/pages/HomeView.vue','src/pages/LessonView.vue','src/pages/WorkspaceView.vue','src/pages/PlanView.vue']),
v(60,'生产构建与学习作品验收','区分构建、规则、交互和真实服务的验证范围。',[
'npm run build把源代码打包为生产静态产物，能发现部分模块或编译问题。它不等于已经部署，也不会自动提供开发服务里的模拟API。',
'先运行规则断言，再执行生产构建，最后用实际页面验证按钮、窄屏、键盘和错误恢复。不同检查覆盖不同层，缺一层就应记录其限制。',
'下面清单是本人验收记录，勾选只表示自己记录完成，不能冒充自动能力认证。总数由清单计算，取消勾选会同步减少。',
'本课程聚焦Vue客户端系统基础与项目，SSR、复杂类型工程和服务端授权需要后续专题与真实环境。明确范围比把一个前端演示叫全栈精通更负责。',
'交付作品时附上运行命令、依赖版本、实际结果和仍未完成项。让同学能复现，比只分享漂亮截图更有学习价值。'
],`<script setup>import {ref,computed} from 'vue';const items=ref([{id:1,name:'规则测试通过',done:false},{id:2,name:'生产构建通过',done:false},{id:3,name:'键盘与窄屏检查',done:false},{id:4,name:'真实服务另行验证',done:false}]);const done=computed(()=>items.value.filter(x=>x.done).length);</script><template><h1>本人交付核对</h1><p>已核对{{done}}/{{items.length}}</p><label v-for="x in items" :key="x.id"><input type="checkbox" v-model="x.done">{{x.name}}</label><p>本人记录，不代表自动认证或已经公开发布。</p></template>`,'初始0/4，勾选与取消正确统计，并说明本人记录范围。',
[['生产构建','打包静态资源，不等于部署服务。'],['分层验收','规则、交互、构建和接口分别检查。'],['范围声明','不夸大自动认证或精通程度。']],
['开发模拟API会自动跟静态构建上线吗？','不会','会，build自动建数据库','只要文件夹叫dist就会','静态资源和服务端是不同交付。'],
['第一项改为规则与边界测试通过。','规则测试通过','规则与边界测试通过','验收文字更明确，初始仍0/4。'],['修复统计了未核对项。','filter(x=>x.done)','filter(x=>!x.done)'],
['为阅读作品写三项本人核对：规则、构建、真实接口，统计完成并说明未自动认证。',`<script setup>import {ref,computed} from 'vue';const checks=ref([{id:1,name:'规则',done:false},{id:2,name:'构建',done:false},{id:3,name:'真实接口',done:false}]);const n=computed(()=>checks.value.filter(x=>x.done).length);</script><template><h1>阅读作品核对</h1><p>已核对{{n}}/3</p><label v-for="x in checks" :key="x.id"><input type="checkbox" v-model="x.done">{{x.name}}</label><p>本人记录，未自动认证，未公开发布。</p></template>`,'三项勾选与取消更新统计。'])
]]
];
export const vueDefinition=subject('vue','Vue 3','从工程与响应式、模板表单到组件、异步HTTP、组合逻辑、Pinia、路由、错误恢复、测试与完整客户端作品，逐点学懂并动手验证。','App.vue',
'先学HTML、CSS、JavaScript。下载Vue配套练习工程，使用Node.js22.12或更新版本，npm install后npm run dev，将本课完整代码替换src/App.vue，配套文件保留原路径。工程锁定Vue3.5.45、Vue Router4.6.4与Pinia3.0.4；这是本课验证版本，并非要求升级已有项目。npm run test:logic运行规则断言，npm run build验证生产构建。/api/lesson、/api/lessons和/api/save只在开发服务中提供教学模拟，不保存真实学生记录，不随静态产物自动部署。网页保存代码与本人实验记录，不执行任意Vue脚本。',
'https://cn.vuejs.org/guide/introduction.html',groups,{category:'前端开发',runtime:'local',level:'系统基础与客户端项目',prerequisiteIds:['html','css','javascript'],starterUrl:'/vue-practice-starter.zip',stages:['模板、响应式与列表','表单、组件与副作用','HTTP、共享状态与路由','内置组件、工程与项目'],sources:[
{title:'Vue · 学习主线',url:'https://cn.vuejs.org/guide/introduction.html'},
{title:'Vue · 组件与模型协议',url:'https://cn.vuejs.org/guide/components/v-model.html'},
{title:'Vue · 侦听与清理',url:'https://cn.vuejs.org/guide/essentials/watchers.html'},
{title:'Vue Router · 导航和页面',url:'https://router.vuejs.org/guide/'},
{title:'Pinia · 状态组织',url:'https://pinia.vuejs.org/core-concepts/'}]});
