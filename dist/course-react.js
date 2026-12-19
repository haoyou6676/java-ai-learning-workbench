// Original React lessons. Existing react-1..12 identities stay attached to their topics.
import {topic,subject} from './course-authoring.js';
function r(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){
 return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'react-'+id,
  lab:{title,steps:['下载 React 练习起步工程，先 npm install 再 npm run dev；将本课完整代码替换 src/App.jsx，保留 main.jsx 的根节点与严格模式。',practice[0],project[0]],verify:result+' 另测一组边界或连续操作，记录真实界面与控制台结果。'}};
}
const groups=[
 ['启动工程并理解 JSX',[
 r(13,'从工程入口到第一个组件','分清 HTML 根节点、main.jsx 和 App.jsx 的职责。',[
 'React 页面不是把 JSX 直接放进浏览器地址栏运行。先由 HTML 提供挂载位置，再由入口模块创建根并渲染 App，构建工具负责转换模块和 JSX。',
 '配套练习工程已经准备 index.html、src/main.jsx 和 src/App.jsx。先安装依赖、启动本地开发服务，再替换 App.jsx；不要把所有文件都粘进同一个编辑器。',
 '下面只负责 App 组件，返回一张简单的学习页。入口的 createRoot 只建立一次，不应在每次 App 渲染时重新创建，否则状态和资源管理都可能混乱。',
 '开发服务能打开不等于已经公开发布。终端地址、浏览器界面和控制台分别检查，命令报错时先读具体路径和依赖问题，不把旧截图当作新代码结果。',
 '先让标题出现，再只修改介绍段落，观察热更新。网页工作台保存代码和本人实验记录，不把静态 JSX 文字当成实际执行过的组件。'
 ],'export default function App(){\n  return <main><h1>我的 React 课堂</h1><p>组件已经挂载。</p></main>;\n}','真实 React 页面显示标题和“组件已经挂载”。',
 [['App.jsx','当前学习页的组件代码。'],['createRoot','入口中建立客户端渲染根。'],['Vite','本地开发与构建工具，不等于公开服务器。']],
 ['App 每次渲染时都应该重新 createRoot 吗？','不应该，根通常由入口建立','应该，否则按钮不能用','只要 JSX 很短就应该','入口挂载与组件计算承担不同职责。'],
 ['把介绍改为“准备学习组件与状态”，保留主标题结构。','组件已经挂载。','准备学习组件与状态。','页面显示新的介绍，控制台没有组件运行错误。'],
 ['修复把 JSX 当作普通字符串返回的问题。','return <main><h1>我的 React 课堂</h1><p>组件已经挂载。</p></main>;','return "<main><h1>我的 React 课堂</h1><p>组件已经挂载。</p></main>";'],
 ['从空白写一页阅读活动：主标题、活动介绍和一个带两条项目的清单。','export default function App(){return <main><h1>周末读书角</h1><p>每次读懂一个小问题。</p><ul><li>阅读例子</li><li>记录自己的解释</li></ul></main>;}','标题、介绍和两条清单真实渲染，不是标签源码文字。']),
 r(1,'组件与JSX：描述当前界面','用函数返回界面，区分表达式和普通文字。',[
 '函数组件像一张根据输入填写的页面说明。React 调用它取得本次界面描述，再把需要的变化提交到页面；不是每写一个标签就立即手动操作 DOM。',
 '组件名首字母大写，普通 HTML 标签小写。JSX 看起来接近 HTML，但它是 JavaScript 的语法扩展，需要构建转换，返回时也要遵守表达式和括号规则。',
 '花括号把当前位置交给 JavaScript 表达式，subject 读取变量，2+1 计算数字。引号里的 subject 则是普通文字，浏览器不会按自然语言猜你的意思。',
 '多个相邻 JSX 节点通常用共同父节点或 Fragment 包起来，空元素也要正确闭合。语法报错时先看具体行，不把缺括号误认为模型连接失败。',
 '下面先预测主标题和课程数量，再改一次计算式核对。把代码讲清楚，比只看到一个漂亮标题更能证明理解了 JSX 的边界。'
 ],'export default function App(){\n  const subject="Java";\n  return <main><h1>{subject}学习卡</h1><p>计划{2+1}课</p></main>;\n}','页面显示 Java学习卡、计划3课。',
 [['JSX','经构建工具转换的界面表达语法。'],['{}','在 JSX 的相应位置读取 JavaScript 表达式。'],['return','返回本次组件的界面描述。']],
 ['JSX 的 {2+1} 会显示什么？','3','原样的 2+1','自动生成三门课程','表达式会计算，显示值不等于创建业务数据。'],
 ['把计划改为 4+2，观察结果而不是直接填文字 6。','2+1','4+2','页面显示计划6课，仍通过表达式计算。'],
 ['修复主标题把变量名当作固定文字的问题。','{subject}学习卡','subject学习卡'],
 ['写一个书单组件，保存 pages=12 和 days=3，主标题“读书计划”，段落显示乘积页数。','export default function App(){const pages=12,days=3;return <main><h1>读书计划</h1><p>共阅读{pages*days}页</p></main>;}','显示读书计划和共阅读36页，计算过程保留。']),
 r(14,'表达式、对象与可渲染的值','读取数据字段，避免把整个对象塞进正文。',[
 'JSX 可以显示字符串和数字，数组可以展开成多个可渲染项。普通对象本身不是一段人类可读的内容，需要选择具体字段或明确格式化。',
 'null、undefined 和布尔值在常见子节点位置不直接显示可见文字，但数字 0 会显示。这影响条件表达式，不能把所有假值都当作相同空白。',
 '下面 record 是对象，标题读取 record.name，段落读取 record.minutes。对象里有多个属性，不意味着 React 会自动生成一张说明表。',
 '调试可以用明确的 JSON 格式化观察结构，但给真实用户的教材应按语义挑选字段，不能把原始对象转成一大段难读数据就算讲解完成。',
 '分别把分钟设为 0 和 30，确认零仍可见。字段缺失时要约定提示，不应因空值就把整个课程页面弄成无法理解的错误。'
 ],'export default function App(){\n  const record={name:"HTML",minutes:0};\n  return <main><h1>{record.name}</h1><p>已学{record.minutes}分钟</p></main>;\n}','显示 HTML 和已学0分钟，零不是缺失记录。',
 [['对象字段','用点或下标读取需要的数据。'],['0','合法数字，常见子节点位置会显示。'],['null','常用来表达不渲染一段内容。']],
 ['想显示 record 的课程名，应写什么？','{record.name}','{record} 就会自动排好表格','"record.name"','显示字段与显示普通对象不是一回事。'],
 ['把已学分钟由 0 调为 30。','minutes:0','minutes:30','显示已学30分钟，课程名不变。'],
 ['修复把整个对象直接作为标题内容。','<h1>{record.name}</h1>','<h1>{record}</h1>'],
 ['用对象保存书名“星图”和页数 24，分别渲染标题与阅读页数，不直接显示对象。','export default function App(){const book={title:"星图",pages:24};return <main><h1>{book.title}</h1><p>已读{book.pages}页</p></main>;}','可读标题和数字各自呈现，没有对象子节点错误。']),
 r(15,'属性、className 与内联样式','区分文字属性、表达式属性和样式对象。',[
 'JSX 中很多属性接近 HTML，但常用 className 指定 CSS 类，htmlFor 关联表单标签。无障碍所需的 aria-* 和 data-* 仍保留相应写法。',
 '字符串属性用引号，动态属性用花括号，例如 disabled={locked}。布尔属性不是把 false 写成字符串就自动关闭，需要传递正确类型。',
 'style 接收对象而不是整段 CSS 字符串，属性常用驼峰名。数字长度在许多属性上按像素处理，但 lineHeight 等存在无单位情况，要按属性理解。',
 '下面 label 关联 topic，框内有可见说明，示例区域用对象设置留白。真实项目的大量样式仍可放在独立 CSS 中，不必每行都复制对象。',
 '点击标签检查焦点，再观察样式。写对属性不代表已经接入提交逻辑，本例先使用不提交的普通按钮保持职责明确。'
 ],'export default function App(){\n  const locked=false;\n  return <main className="lesson" style={{padding:16,lineHeight:1.6}}><h1>属性练习</h1><label htmlFor="topic">学习主题</label><input id="topic" defaultValue="CSS"/><button type="button" disabled={locked}>继续</button></main>;\n}','区域有16px留白，点击标签聚焦输入，继续按钮可用。',
 [['className','指定元素 CSS 类。'],['htmlFor','对应 HTML label 的 for 关联。'],['style 对象','用 JavaScript 对象表达内联样式。']],
 ['动态禁用状态应该怎样传入？','disabled={locked}','disabled="false" 代表关闭','把按钮颜色改灰就够','真正状态与视觉颜色不能混淆。'],
 ['把 locked 改为 true，观察真实禁用。','locked=false','locked=true','继续按钮处于 disabled，不能正常激活。'],
 ['修复标签指向不存在输入框的问题。','htmlFor="topic"','htmlFor="topics"'],
 ['写主题输入和一个禁用的稍后按钮，标签关联正确，外层20px留白、1.7行高。','export default function App(){return <main style={{padding:20,lineHeight:1.7}}><h1>计划设置</h1><label htmlFor="goal">目标</label><input id="goal" defaultValue="完成首页"/><button type="button" disabled>稍后开放</button></main>;}','标签、样式和真实禁用状态都可检查。']),
 r(16,'组件拆分与文件边界','按可解释职责拆组件，避免在渲染里重新定义组件类型。',[
 '组件是可复用界面单元，通常按职责拆分，比如标题区、课程卡和统计区。不是每一行文字都需要单独一个组件，也不必把整站写成一个巨大函数。',
 '组件函数通常声明在模块顶层，再由 App 使用。每次渲染都在 App 内新定义一个组件类型，可能导致内部状态被重置，后面会专门比较身份。',
 '下面 Heading 和 Tip 分别负责标题与提示，App 只组合它们。都放在同一文件便于首次运行，项目变大后再按默认或具名导出拆文件。',
 '导入名称和文件路径必须对应，首字母大小写还会影响 JSX 判断组件还是原生标签。浏览器报组件不存在时，先查导出与导入约定。',
 '先让两个子组件各自展示清楚内容，再组合。拆分的价值是更好理解与复用，而不是把简单页面拆成几十个难找的小文件。'
 ],'function Heading(){return <h1>组件组合</h1>;}\nfunction Tip(){return <p>先理解职责，再决定拆分。</p>;}\nexport default function App(){return <main><Heading/><Tip/><Tip/></main>;}','一个主标题和两段相同提示，子组件可以复用。',
 [['模块顶层','在 App 函数外声明组件类型。'],['组合','由组件构成较大页面。'],['导出/导入','跨文件复用时对应名称与路径。']],
 ['什么时候值得拆一个组件？','有清楚职责或复用需求时','每个标点都要拆','文件数量越多越专业','拆分应降低理解和维护成本。'],
 ['再使用一次 Tip，检查复用结果。','<Tip/><Tip/>','<Tip/><Tip/><Tip/>','标题一个，提示共三段。'],
 ['修复把组件名写成小写原生标签的问题。','<Heading/>','<heading/>'],
 ['用顶层 Header 和 Note 组合读书页，Note 显示两次，App 只负责组合。','function Header(){return <h1>读书记录</h1>;}\nfunction Note(){return <p>记录一个具体发现。</p>;}\nexport default function App(){return <main><Header/><Note/><Note/></main>;}','子组件定义在模块顶层，页面组合关系清楚。']),
 r(17,'纯渲染与重复计算','让相同输入得到可解释的界面，不在渲染中修改外部系统。',[
 '渲染阶段像根据题目算答案，应主要读取输入并返回界面。不要在这里发请求、改浏览器标题、向外部数组追加记录或直接触发状态更新。',
 'React 可能重复调用组件来检查或准备界面，开发严格模式也会帮助暴露问题。若一次渲染就向外部记账，重复调用就可能把副作用做多次。',
 '下面函数只根据每天分钟数和天数计算总量，每次相同输入都得到同一结果。实际点击造成的数据变更放在事件中，外部同步放在合适的 Effect。',
 '读取当前时间或随机数会让重复渲染结果变化，是否适用要明确设计；初始状态和事件中生成身份与在每次列表渲染时随机 key 并不一样。',
 '把公式换一组输入并手算，再观察页面。纯渲染不是没有计算，而是计算与对外部世界的动作保持清楚边界。'
 ],'function total(minutes,days){return minutes*days;}\nexport default function App(){return <main><h1>每周计划</h1><p>计划{total(20,3)}分钟</p></main>;}','重复渲染都显示计划60分钟，没有渲染期外部写入。',
 [['纯计算','按输入计算结果，不顺手修改外部系统。'],['严格模式','开发检查，不代表用户真的重复点击。'],['副作用边界','把事件处理与外部同步放在对应位置。']],
 ['渲染函数被重复调用时，最应避免什么？','顺手向服务器提交一笔记录','读取 props 计算文字','返回 JSX','外部写入不应依赖渲染恰好只发生一次。'],
 ['把计划改成每天20分钟、5天。','total(20,3)','total(20,5)','显示计划100分钟，计算函数可复用。'],
 ['修复把总时长乘法写成加法的问题。','return minutes*days','return minutes+days'],
 ['写纯函数计算 pages*days，组件用12页、4天生成阅读计划。','function reading(pages,days){return pages*days;}\nexport default function App(){return <main><h1>阅读安排</h1><p>共{reading(12,4)}页</p></main>;}','显示48页，计算不修改外部数据或 DOM。'])
 ]],
 ['Props、条件与列表身份',[
 r(2,'Props：由父组件传入资料','复用界面结构，保留零值并明确输入修改责任。',[
 'Props 像组件收到的参数，父层传什么，子层按约定显示什么。同一张卡可以展示不同课程，不需要复制整段结构再逐个修改。',
 '解构默认值只在缺失或 undefined 时生效，不会把合法的 0 替换成别的数字。null 与缺失也不同，真实业务要明确它表示未知还是无记录。',
 '下面第一张卡20分钟、第二张0分钟，两者都是真实数据。不要用 minutes||30 把零变成默认30，这样页面看起来完整却讲错事实。',
 '子组件不应直接修改收到的对象。需要更新时由拥有状态的组件处理，子组件通过回调表达意图，后续会用实际操作演示。',
 '先把一张卡的时长改掉，确认另一张不受影响，再尝试省略参数。复用的是结构，数据的来源与含义仍要分别核对。'
 ],'function Card({name,minutes=0}){return <article><h2>{name}</h2><p>{minutes}分钟</p></article>;}\nexport default function App(){return <main><Card name="Java" minutes={20}/><Card name="Python" minutes={0}/></main>;}','Java20分钟，Python0分钟，零不会被默认值覆盖。',
 [['Props','父组件传入的只读输入约定。'],['默认参数','缺失或 undefined 时采用的值。'],['零值','合法数据，不等于缺失。']],
 ['minutes=0 时 minutes||30 会得到什么？','30，会误覆盖合法零值','0，永远保留','自动请求真实时长','真假回退未必符合数据语义。'],
 ['将 Java 改为30分钟，Python仍为0。','minutes={20}','minutes={30}','两张卡分别30和0分钟。'],
 ['修复把数据字段当固定文字显示的问题。','{minutes}分钟','minutes分钟'],
 ['写 Book 组件接收名称与页数，显示“星图”24页、“海边”0页。','function Book({title,pages=0}){return <article><h2>{title}</h2><p>{pages}页</p></article>;}\nexport default function App(){return <main><Book title="星图" pages={24}/><Book title="海边" pages={0}/></main>;}','两本书复用结构，分别保留24与0页。']),
 r(18,'children 与内容组合','让外壳统一结构，让调用者决定里面的内容。',[
 '有些组件主要负责标题、边框和留白，里面可能是段落、清单或表单。children 接收调用位置写在组件标签之间的内容，适合这种外壳复用。',
 '内容仍由提供它的一侧决定，不因为放进子组件就能直接读取子组件内部变量。需要数据时应显式用 props 或明确的函数约定传递。',
 '下面 Panel 统一标题结构，第一块放解释，第二块放步骤。父组件不必给每一种内容都增加一个特殊的布尔参数。',
 '不是所有组件都要成为万能容器，明确输入的课程卡仍可以只接收名称和时长。组合应使职责更清楚，不是消除所有参数约定。',
 '独立练习换成读书页，保留外壳并更换内部语义内容。检查标题层级和内容顺序，不只改一段可见文字。'
 ],'function Panel({title,children}){return <section><h2>{title}</h2>{children}</section>;}\nexport default function App(){return <main><h1>组合内容</h1><Panel title="概念"><p>组件接收输入。</p></Panel><Panel title="步骤"><ol><li>观察</li><li>修改</li></ol></Panel></main>;}','两个面板共享结构，内部段落与清单各不相同。',
 [['children','调用者写在组件标签之间的内容。'],['组合','外壳与具体内容分别负责。'],['作用域','表达式读取提供内容一侧可见的数据。']],
 ['children 最适合解决什么？','复用结构并接受不同内容','自动读取子组件全部状态','替代所有业务参数','结构和具体内容分工可以减少无意义选项。'],
 ['给步骤增加第三项“解释结果”。','<li>修改</li>','<li>修改</li><li>解释结果</li>','步骤面板有三项，概念面板不变。'],
 ['修复外壳忘记渲染传入内容。','{children}</section>','</section>'],
 ['用 Box 外壳做“书籍”和“计划”两区，分别放书名段落与两项有序计划。','function Box({title,children}){return <section><h2>{title}</h2>{children}</section>;}\nexport default function App(){return <main><h1>读书角</h1><Box title="书籍"><p>星图</p></Box><Box title="计划"><ol><li>读一章</li><li>写一个问题</li></ol></Box></main>;}','外壳一致，两个区域的具体内容由调用者提供。']),
 r(19,'条件渲染与空状态','区分空列表、合法零值和布尔判断。',[
 '条件渲染是按当前数据选择一段界面，可以用 if、三元表达式或有明确布尔条件的短路表达式。界面应告诉用户为什么此处没有内容。',
 'items.length&&某段界面 在长度为0时可能显示数字0，因为0本身是可渲染值。需要布尔判断时写 items.length>0，比靠隐式真假更清楚。',
 '下面空列表显示“还没有课程”，非空时才生成清单。空并不总等于加载中，实际请求阶段后面会用独立状态区分。',
 '不要把未登录、无权限、数据为空和请求失败混成同一句提示。它们允许的下一步不同，具体反馈才能减少用户反复点击。',
 '先测试空，再放入两门课，检查分支只出现一份。条件表达式应反映真实状态，不用隐藏样式掩盖错误分支。'
 ],'export default function App(){const items=[];return <main><h1>课程清单</h1>{items.length>0?<ul>{items.map(x=><li key={x}>{x}</li>)}</ul>:<p>还没有课程</p>}</main>;}','空列表明确显示还没有课程，没有多余数字0。',
 [['条件分支','根据当前数据选择界面。'],['空状态','数据已知为空时的解释。'],['length>0','明确得到布尔条件。']],
 ['空列表的 length&&JSX 可能留下什么？','数字0','自动生成一门课程','一定触发登录','0与false在子节点中的表现不同。'],
 ['加入 HTML 和 CSS，观察空状态被清单替代。','const items=[]','const items=["HTML","CSS"]','显示两项课程，不再显示还没有课程。'],
 ['修复空与非空分支条件写反。','items.length>0?','items.length===0?'],
 ['有书名数组时显示列表，空时提示“先添加一本书”，先以空数组运行。','export default function App(){const books=[];return <main><h1>我的书单</h1>{books.length>0?<ul>{books.map(title=><li key={title}>{title}</li>)}</ul>:<p>先添加一本书</p>}</main>;}','空与非空分支明确，初始显示添加提示。']),
 r(3,'条件渲染与稳定key','让项目身份跟随数据，重排后输入仍属于原来的记录。',[
 'key 帮助 React 在一组兄弟项目之间识别身份。它应来自稳定记录id，而不是每次渲染新造随机数或把当前位置当作永远不变的身份。',
 '下面每行有自己的输入框，输入内容可以临时修改。点击换序后，稳定key让这一行的DOM与内部输入继续跟随同一课程，而不是留在原位置。',
 '序号适合显示当前位置，不总适合可插入、删除和排序列表的key。key 只在对应兄弟集合里需要唯一，也不会自动作为普通props传给子组件。',
 '示例先用两条不同id记录，状态用文字表达已学或待学。标题内容和完成状态都来自记录，不由位置猜测。',
 '先改第一行输入，再换序，确认文字随原课程移动。这个操作比只检查控制台没有key警告更能验证身份是否正确。'
 ],'import {useState} from "react";\nexport default function App(){const [items,setItems]=useState([{id:1,name:"变量",done:true},{id:2,name:"循环",done:false}]);return <main><button onClick={()=>setItems(old=>[...old].reverse())}>换序</button><ul>{items.map((item,index)=><li key={item.id}><label>{item.name}<input aria-label={item.name+"笔记"} defaultValue={item.name}/></label><span>{item.done?"已学":"待学"}</span></li>)}</ul></main>;}','两条课程有各自输入，换序后输入继续跟随原记录。',
 [['key','兄弟项目间稳定的身份标记。'],['记录id','与当前排序位置分开的身份。'],['重排验证','输入或状态应跟随记录而非原位置。']],
 ['可换序记录优先用什么key？','稳定记录id','每次 Math.random()','当前数组下标永远最好','身份应在重排前后保持同一含义。'],
 ['把首条记录初始完成状态改成待学。','name:"变量",done:true','name:"变量",done:false','两条都待学，换序仍保留各自输入身份。'],
 ['修复使用当前位置作key，导致输入可能错配。','key={item.id}','key={index}'],
 ['做两个书籍输入行，id为a/b，支持逆序并让临时编辑跟随书籍。','import {useState} from "react";\nexport default function App(){const [books,setBooks]=useState([{id:"a",name:"星图"},{id:"b",name:"海边"}]);return <main><h1>书籍备注</h1><button onClick={()=>setBooks(old=>[...old].reverse())}>逆序</button>{books.map(book=><label key={book.id}>{book.name}<input aria-label={book.name+"备注"} defaultValue={book.name}/></label>)}</main>;}','逆序后输入值随a/b对应书籍移动，身份未被位置替代。']),
 r(20,'筛选、映射与派生清单','从已有数据得到显示内容，避免重复维护同一事实。',[
 'filter 保留满足条件的记录，map 把每条记录转成界面。它们可以先后组合，先决定哪些要显示，再决定怎样显示。',
 '筛选结果通常能由当前数据和条件计算，不必再保存一份完全相同的状态。多存一份就多一处需要同步，容易出现数字和清单互相矛盾。',
 '下面只展示未学课程，并由结果长度给出待学数量。原数组没有被删除或修改，切换条件后仍能得到其他视图。',
 '排序会涉及原数组修改，后面将单独处理。现在先用明确的布尔字段过滤，避免用课程名字的某个字来猜是否完成。',
 '先手算哪条留下，再改一条done验证数量与清单一起变化。空结果也应有解释，不能让用户以为页面没加载。'
 ],'export default function App(){const items=[{id:1,name:"HTML",done:true},{id:2,name:"CSS",done:false}];const pending=items.filter(x=>!x.done);return <main><h1>待学{pending.length}课</h1><ul>{pending.map(x=><li key={x.id}>{x.name}</li>)}</ul></main>;}','待学1课，只列出 CSS，原始记录仍保留。',
 [['filter','从已有数据筛选结果。'],['map','把每条结果映射为界面。'],['派生值','由已有事实计算，不必重复存储。']],
 ['待学数量与待学清单最稳妥的关系是？','由同一筛选结果计算','各写一个固定数字','根据标题颜色推测','同一事实单一来源可避免不同步。'],
 ['将 HTML 也设为待学。','name:"HTML",done:true','name:"HTML",done:false','待学2课，两门课程都显示。'],
 ['修复筛选条件误保留已完成课程。','filter(x=>!x.done)','filter(x=>x.done)'],
 ['有三本书页数12、0、8，只列出页数大于0的书，并显示筛选后的本数。','export default function App(){const books=[{id:1,name:"星图",pages:12},{id:2,name:"海边",pages:0},{id:3,name:"远山",pages:8}];const read=books.filter(b=>b.pages>0);return <main><h1>读过{read.length}本</h1><ul>{read.map(b=><li key={b.id}>{b.name}:{b.pages}页</li>)}</ul></main>;}','显示2本及对应两条记录，零页记录未被删除。'])
 ]],
 ['事件、状态与组件身份',[
 r(21,'事件处理与默认行为','在用户动作发生时更新，不在渲染时提前执行。',[
 'onClick 通常传一个函数，React 在点击发生时再调用。onClick={handle()} 会先执行函数，再把返回值作为处理器，这往往不是你要的行为。',
 '需要传参数时可以包一层箭头函数，例如()=>choose(id)。事件参数描述当前动作，但不必把所有浏览器事件细节一开始全部记住。',
 '表单提交可以由onSubmit处理并preventDefault，阻止默认导航。stopPropagation 是阻止传播，不等于阻止默认行为，两者要按问题区分。',
 '下面按钮只在点击后把提示设为开始，页面初始不应该自动执行。按钮type明确为button，避免以后放进表单时意外提交。',
 '分别鼠标点击与键盘激活，检查只发生一次对应动作。动作反馈应真实说明本页变化，不宣称已经写入账号或服务器。'
 ],'import {useState} from "react";\nexport default function App(){const [message,setMessage]=useState("等待操作");function start(){setMessage("开始练习");}return <main><p>{message}</p><button type="button" onClick={start}>开始</button></main>;}','初始等待操作，点击开始后变为开始练习。',
 [['事件函数','交给 React 在动作发生时调用。'],['preventDefault','阻止事件的默认浏览器动作。'],['stopPropagation','阻止继续传播，不等于取消默认动作。']],
 ['不希望渲染时立即调用，应传什么？','函数引用或包装函数','handle() 的立即执行结果','一个任意颜色','先执行和交给事件系统稍后执行是两回事。'],
 ['把动作后的提示改为“可以动手了”。','开始练习','可以动手了','只有点击后才出现新提示。'],
 ['修复只引用setter而没有调用更新的问题。','onClick={start}','onClick={()=>start}'],
 ['写一个初始“未选择”的界面，两个按钮分别选择HTML或CSS并显示当前选择。','import {useState} from "react";\nexport default function App(){const [name,setName]=useState("未选择");return <main><p>{name}</p><button onClick={()=>setName("HTML")}>选HTML</button><button onClick={()=>setName("CSS")}>选CSS</button></main>;}','每个动作只在激活后更新当前选择。']),
 r(22,'状态是当前渲染的快照','理解setter安排更新，不把旧变量当作即时改写的盒子。',[
 'useState 返回本次渲染的值与安排更新的函数。调用setter后，当前函数里已经取得的变量不会立刻被改成下一次渲染值。',
 '事件处理器也属于某次渲染，会读取那次快照。异步回调可能继续持有旧值，这不是React忘了数据，而是闭包与渲染模型共同作用。',
 '下面点击时设置新count，再把当前count写入另一条提示，所以提示记录的是点击前的数。页面下一次渲染的计数则已经增加。',
 '需要基于前一个待更新值计算时使用函数式更新；需要记录某次事件的快照时保留当前值。先明确语义，别为了让数字相同随便写Effect同步。',
 '连续点击两次，把每次前值与新值列在纸上。理解快照后，再看定时器与请求回调里“旧数据”的问题会更容易。'
 ],'import {useState} from "react";\nexport default function App(){const [count,setCount]=useState(0),[before,setBefore]=useState("尚未点击");function add(){setCount(count+1);setBefore("点击前:"+count);}return <main><p>当前:{count}</p><p>{before}</p><button onClick={add}>增加</button></main>;}','第一次点击后当前1，提示点击前:0。',
 [['快照','本次渲染读到的状态值。'],['setter','安排后续状态更新。'],['闭包','回调可以持有创建时作用域里的值。']],
 ['刚执行setCount(count+1)，同一处理器里的count会马上被改写吗？','不会，它仍是本次快照','会，所有变量都同步改变','会直接修改DOM属性','事件处理器读的是本次渲染给它的 count。setter 把更新排到后续渲染，不会改写这个处理器手里的局部值。因此同一处理器紧接着读仍得到旧值，下一次渲染才读到更新后的值。'],
 ['把初始计数改为5，预测第一次点击前后。','useState(0)','useState(5)','第一次点击后当前6，提示点击前:5。'],
 ['修复把下一值错误标成点击前值。','"点击前:"+count','"点击前:"+(count+1)'],
 ['初始页数10，点击增加2页，同时显示这次操作前的页数，不用Effect维护它。','import {useState} from "react";\nexport default function App(){const [pages,setPages]=useState(10),[last,setLast]=useState(null);function add(){setLast(pages);setPages(pages+2);}return <main><p>当前{pages}页</p><p>操作前{last===null?"暂无":last}</p><button onClick={add}>读2页</button></main>;}','第一次后12页，操作前10，快照含义准确。']),
 r(4,'useState与更新队列','用函数式更新累计多次变化，理解批处理。',[
 '同一次事件里连续安排状态更新，React通常会将相关工作批量处理。setter并不是立即把当前变量改写，再让下一行读到新值。',
 '如果两次都写setCount(count+1)，它们可能都依据同一个旧快照得到相同下一值。想累计两次，应把如何从待处理值得到下一值交给函数。',
 '下面两次n=>n+1依次进入更新队列，一次点击从0到2。更新函数应保持纯粹，不在里面再提交网络请求或修改外部记录。',
 '多个状态可以共同描述一次用户动作，但不要为每个派生结果都额外建状态。批处理解决调度，不会自动纠正重复存储和错误公式。',
 '先比较函数式与快照式写法，再点三次核对累计6。计数题简单，理解后可迁移到多项任务、购物数量和连续编辑。'
 ],'import {useState} from "react";\nexport default function App(){const [count,setCount]=useState(0);function add(){setCount(n=>n+1);setCount(n=>n+1);}return <button onClick={add}>完成{count}次</button>;}','一次点击增加2，三次点击累计6。',
 [['更新队列','按次序处理安排的状态更新。'],['函数式更新','从待处理的前值计算下一值。'],['批处理','合并相关渲染工作，不改变业务规则。']],
 ['一次事件中要可靠累计两次，优先怎样写？','两次setCount(n=>n+1)','两次都只读旧count写count+1','直接修改count而不调用setter','函数接收队列里的待处理值。'],
 ['将每一步增加量改为2，仍排入两次更新。','n=>n+1','n=>n+2','一次点击增加4。'],
 ['修复两次都读取旧快照导致只增加一次。','setCount(n=>n+1)','setCount(count+1)'],
 ['初始3张卡，一次点击按前值连续增加1和2，显示正确总数。','import {useState} from "react";\nexport default function App(){const [cards,setCards]=useState(3);return <main><p>{cards}张</p><button onClick={()=>{setCards(n=>n+1);setCards(n=>n+2);}}>增加三张</button></main>;}','第一次后6张，再次9张，更新过程保持纯粹。']),
 r(23,'事件中的批处理与状态分组','让同一次动作改变相关事实，不维护矛盾标志。',[
 '一个保存流程可能有等待、处理中、成功、失败等状态。多个布尔值容易同时出现保存中和保存成功，需要明确允许的状态组合。',
 '相关事实可以用一个status字符串表达，再由它推导按钮是否禁用和提示文字。这样不必每次手动把三个标志逐一设回正确值。',
 '下面用idle和done表示本页示范动作，不假装真实网络保存。点击后状态一次改变，按钮与提示都从同一个status读取。',
 '真正异步保存还要有pending与error分支，后面会练习。批处理可以减少不必要中间显示，但不会自动消除本身矛盾的数据模型。',
 '先列出允许状态，再设计界面。不要因为可以同时保存很多useState，就让每一句提示都拥有一份独立事实。'
 ],'import {useState} from "react";\nexport default function App(){const [status,setStatus]=useState("idle");return <main><p>{status==="done"?"本页已确认":"等待确认"}</p><button disabled={status==="done"} onClick={()=>setStatus("done")}>确认</button></main>;}','初始可确认，点击后提示本页已确认且按钮禁用。',
 [['状态模型','先约定合法状态再表达界面。'],['派生显示','按钮和提示读取同一事实。'],['批处理边界','不会替你修正矛盾业务状态。']],
 ['一个status为何可能比多个互斥布尔值清楚？','能减少同时出现矛盾组合','变量名更长就更正确','会自动接入服务器','模型直接表达允许的状态。'],
 ['将完成后的提示改为“本次目标已确认”。','本页已确认','本次目标已确认','确认后按钮仍禁用，状态与提示一致。'],
 ['修复初始阶段就禁用确认按钮的问题。','disabled={status==="done"}','disabled={status==="idle"}'],
 ['用idle/done表示阅读确认，确认后显示“已阅读”并提供回到idle的重置按钮。','import {useState} from "react";\nexport default function App(){const [status,setStatus]=useState("idle");return <main><p>{status==="done"?"已阅读":"待阅读"}</p><button disabled={status==="done"} onClick={()=>setStatus("done")}>确认阅读</button><button onClick={()=>setStatus("idle")}>重新开始</button></main>;}','确认与重置走明确状态，未声称保存到账号。']),
 r(24,'状态属于组件位置和身份','比较两个实例的独立状态，不用模块变量共享计数。',[
 '同一个组件可以渲染多次，每个实例通常拥有自己的状态。复用函数不等于所有调用都共享同一个计数器。',
 'React根据树中位置、组件类型和key等决定状态身份。组件被移除或换成不同身份时，旧状态不会凭名字自动回到新实例。',
 '下面两个Counter各自点击，A不会顺便增加B。若把数字放在组件外并手动修改，还会遇到未安排渲染和实例混淆问题。',
 '需要共享时将状态提升到共同祖先，而不是随意改模块全局变量。身份与共享是不同设计问题，后面会分别实践。',
 '先给A点两次、B点一次，再观察重新挂载。能解释每份状态属于谁，是做多个表单和课程卡的基础。'
 ],'import {useState} from "react";\nfunction Counter({name}){const [count,setCount]=useState(0);return <button onClick={()=>setCount(n=>n+1)}>{name}:{count}</button>;}\nexport default function App(){return <main><Counter name="A"/><Counter name="B"/></main>;}','两个按钮各自从0开始，点击A不改变B。',
 [['实例状态','同组件不同位置可各有一份状态。'],['身份','位置、类型与key共同参与。'],['共享设计','需要共享时明确状态拥有者。']],
 ['A和B都用Counter，就一定共用同一个count吗？','不一定，通常各自独立','一定共用','只由按钮颜色决定','函数复用与状态共享不是同一件事。'],
 ['把每个实例初始计数改为2。','useState(0)','useState(2)','A/B都从2开始，后续各自更新。'],
 ['修复按钮更新为固定1、无法继续累计的问题。','setCount(n=>n+1)','setCount(1)'],
 ['写两个独立的读书计数器，各从0页开始，每次分别增加2页，显示不同书名。','import {useState} from "react";\nfunction Book({name}){const [pages,setPages]=useState(0);return <button onClick={()=>setPages(n=>n+2)}>{name}:{pages}页</button>;}\nexport default function App(){return <main><Book name="星图"/><Book name="海边"/></main>;}','两个实例相互独立，各自按2页累计。'])
 ]],
 ['表单、输入与验证边界',[
 r(5,'事件与受控输入','让输入值和界面说明来自同一份状态。',[
 '受控输入把value绑定到状态，再在onChange中读取新值并更新。输入框和旁边说明因此共享同一事实，不需要手动查DOM再改段落。',
 '文字输入初始保持字符串，避免先undefined后字符串造成受控与非受控切换。defaultValue则设置非受控初始值，不会承担同样的持续控制。',
 '下面标签关联goal，输入时取e.target.value。事件对象中有很多信息，此处只需要这次输入的文本，不必把整个事件存成状态。',
 '即时显示内容不等于校验通过，也不等于已保存到服务器。后面再加入长度、空白与请求处理，别把数据绑定和业务流程混淆。',
 '分别输入中文、空字符串和空格，观察状态与显示一致。只会替换默认文案还不够，要能解释每次输入怎样产生下一次渲染。'
 ],'import {useState} from "react";\nexport default function App(){const [goal,setGoal]=useState("学习Java");return <main><label htmlFor="goal">目标</label><input id="goal" value={goal} onChange={e=>setGoal(e.target.value)}/><p>当前:{goal}</p></main>;}','输入的每次变化都反映到当前目标说明。',
 [['value','受控输入的当前值。'],['onChange','读取新值并安排状态更新。'],['defaultValue','非受控控件的初始值，不是持续绑定。']],
 ['value有值但不更新状态会怎样？','输入可能被旧状态重新覆盖','会自动永久保存','会自动请求后端','受控值需要对应更新路径。'],
 ['将默认目标改为“复习函数”。','学习Java','复习函数','默认目标改变，后续编辑仍同步显示。'],
 ['修复处理器没有实际调用setter。','onChange={e=>setGoal(e.target.value)}','onChange={e=>setGoal}'],
 ['制作书名受控输入，初始“星图”，显示“正在阅读:”加当前书名。','import {useState} from "react";\nexport default function App(){const [title,setTitle]=useState("星图");return <main><label htmlFor="book">书名</label><input id="book" value={title} onChange={e=>setTitle(e.target.value)}/><p>正在阅读:{title}</p></main>;}','编辑后说明立即对应书名，空值仍保持受控字符串。']),
 r(25,'复选框、选择框和多行文本','按控件类型读取checked或value，不套同一个公式。',[
 '文本和select通常读value，checkbox读checked布尔值。复选框的value是选中后提交的数据含义，不等于当前是否勾选。',
 '受控select在父元素上设置value，而不是给每个option单独加selected。多行textarea也通过value与onChange保持状态来源一致。',
 '下面课程、备注与提醒各有一份适合的状态，读到页面摘要就能核对输入。它们的类型不同，不能统一改成一串真假文本。',
 '大量字段可以组织成对象，但仍需保持各字段类型正确。真实多选select通常用数组，和单选字符串也不同。',
 '来回勾选两次，再改课程和备注，检查互不覆盖。边界测试要覆盖撤销选择，而不是只测从没选到选中一次。'
 ],'import {useState} from "react";\nexport default function App(){const [course,setCourse]=useState("HTML"),[note,setNote]=useState(""),[notice,setNotice]=useState(false);return <main><label htmlFor="course">课程</label><select id="course" value={course} onChange={e=>setCourse(e.target.value)}><option>HTML</option><option>CSS</option></select><label>备注<textarea value={note} onChange={e=>setNote(e.target.value)}/></label><label><input type="checkbox" checked={notice} onChange={e=>setNotice(e.target.checked)}/>提醒</label><p>{course}|{note}|{notice?"提醒开":"提醒关"}</p></main>;}','课程、备注、提醒独立更新，复选框可以正常来回切换。',
 [['checked','复选框的布尔选中状态。'],['select value','受控单选值。'],['textarea value','受控多行文字。']],
 ['读取复选框是否勾选应主要使用什么？','e.target.checked','e.target.value一定是布尔值','按钮的颜色','value和checked分工不同。'],
 ['让提醒初始开启。','useState(false)','useState(true)','初始勾选，仍能正常取消与重新勾选。'],
 ['修复用value代替checked，导致无法正确取消。','setNotice(e.target.checked)','setNotice(e.target.value)'],
 ['写阅读方式选择与提醒开关，方式为纸书/电子书，摘要明确显示是否开启提醒。','import {useState} from "react";\nexport default function App(){const [mode,setMode]=useState("纸书"),[notice,setNotice]=useState(false);return <main><label htmlFor="reading-mode">方式</label><select id="reading-mode" value={mode} onChange={e=>setMode(e.target.value)}><option>纸书</option><option>电子书</option></select><label><input type="checkbox" checked={notice} onChange={e=>setNotice(e.target.checked)}/>阅读提醒</label><p>{mode}:{notice?"开启":"关闭"}</p></main>;}','选择和布尔状态类型正确，来回操作不互相覆盖。']),
 r(26,'提交、空白校验与错误文字','把原生提交、客户端规则与真实保存分开。',[
 '处理表单通常监听onSubmit，这样按钮与回车都能走同一条路径。preventDefault阻止默认页面导航，之后再按业务规则检查输入。',
 '只有空格的目标往往不算有效内容，可先trim再判断。校验失败要有具体文字，不只显示红边框，让用户知道下一步该怎么改。',
 '下面在空目标时给出提示，有有效目标时只记录到当前页面的message。它不访问服务器，反馈必须写清这个范围。',
 '客户端检查可以绕过，服务端仍需复核权限、长度和内容。输入状态合法不等于用户身份可靠，更不等于数据库已写入。',
 '测试空值、空格和真实短目标，并分别按回车与点击提交。错误恢复后应能继续操作，不需要刷新整个网站。'
 ],'import {useState} from "react";\nexport default function App(){const [goal,setGoal]=useState(""),[message,setMessage]=useState("");function submit(e){e.preventDefault();const text=goal.trim();setMessage(text?"本页已记录:"+text:"请写一个具体目标");}return <form onSubmit={submit}><label htmlFor="goal">目标</label><input id="goal" value={goal} onChange={e=>setGoal(e.target.value)}/><button>确认目标</button><p role="status">{message}</p></form>;}','空白显示具体提示，有效目标显示本页已记录，不声称服务器保存。',
 [['onSubmit','覆盖按钮和回车提交路径。'],['trim','去掉首尾空白，不能代替所有业务校验。'],['状态反馈','说明真实完成范围。']],
 ['只监听按钮click会漏掉什么？','部分键盘提交路径','所有CSS颜色','浏览器默认字体','使用表单语义统一处理提交。'],
 ['将空目标提示改为“请先填写要完成的小目标”。','请写一个具体目标','请先填写要完成的小目标','空白路径提示更明确，有效路径不变。'],
 ['修复没有trim导致空格被接受。','const text=goal.trim()','const text=goal'],
 ['写书名表单，空白提示“请输入书名”，有效值显示“本页书单:”加去空白后的书名。','import {useState} from "react";\nexport default function App(){const [name,setName]=useState(""),[result,setResult]=useState("");return <form onSubmit={e=>{e.preventDefault();setResult(name.trim()?"本页书单:"+name.trim():"请输入书名");}}><label>书名<input value={name} onChange={e=>setName(e.target.value)}/></label><button>确认</button><p role="status">{result}</p></form>;}','空与有效输入有明确反馈，提交不整页跳转。']),
 r(27,'数字输入仍要处理字符串','区分空值、零、有限数字与整数范围。',[
 '输入框的value通常是字符串，即使type是number也要明确转换。空字符串Number后会变0，若0不代表未填，就不能省略空值判断。',
 '下面约定1到120的整数分钟，先排除空，再转换并检查Number.isInteger与范围。parseInt可能截断不符合预期的内容，不能把它当通用验证。',
 '状态保留原始输入字符串，派生出校验结果，不在每次输入时强行把空值改成0。用户删除内容时仍能正常编辑。',
 'HTML的min/max/step可提供原生限制和提示，服务端仍要同规则检查。金额与精密测量还涉及其他表示问题，不直接套用本例整数分钟。',
 '分别测试空、0、1、120、121和1.5。每个结果都能说明原因，才算理解输入边界，而不只是看到一种正常值。'
 ],'import {useState} from "react";\nexport default function App(){const [raw,setRaw]=useState("");const n=raw===""?null:Number(raw);const valid=n!==null&&Number.isInteger(n)&&n>=1&&n<=120;return <main><label>分钟<input type="number" value={raw} onChange={e=>setRaw(e.target.value)}/></label><p>{valid?"有效:"+n:"请输入1到120的整数"}</p></main>;}','空、0、121、1.5无效；1与120有效。',
 [['原始输入','先保留用户编辑中的字符串。'],['Number.isInteger','检查有限整数，不替代范围约束。'],['空值边界','空字符串转换与业务缺失值不能混同。']],
 ['空字符串直接Number后是什么？','0，所以应先区分未填写','自动是null','一定抛异常','类型转换结果未必符合业务语义。'],
 ['把上限和提示同步改成90分钟。','120','90','1和90有效，91无效，提示与规则一致。'],
 ['修复把0也当作合法分钟的下界。','n>=1','n>=0'],
 ['做1到30的整数页数输入，允许暂时清空，显示有效页数或明确提示。','import {useState} from "react";\nexport default function App(){const [raw,setRaw]=useState("");const n=raw===""?null:Number(raw);const valid=Number.isInteger(n)&&n>=1&&n<=30;return <main><label>页数<input type="number" value={raw} onChange={e=>setRaw(e.target.value)}/></label><p>{valid?"有效页数:"+n:"请输入1到30的整数页数"}</p></main>;}','清空可编辑，边界与整数规则一致。']),
 r(28,'非受控表单与FormData','需要时从表单读取数据，不为每个字符都创建状态。',[
 '不是每个字段都必须受控。如果只在提交时需要值，可以使用name、defaultValue和FormData，让浏览器管理编辑中的内容。',
 'FormData的字段名来自name，不是id。多个同名复选项应使用getAll，直接转成普通对象可能丢掉重复字段。',
 '下面选择资料类型，提交时读取选中值并在页面显示。未选中的checkbox通常不进入数据，空结果需要明确提示。',
 '在异步等待前读取当前表单和所需数据，别指望事件currentTarget在回调结束后仍有原先含义。文件对象也不能随意当成普通JSON。',
 '测试两个都选、只选一个和都不选，说明三种结果。受控或非受控按真实交互需求决定，不是越多Hook越专业。'
 ],'import {useState} from "react";\nexport default function App(){const [result,setResult]=useState("尚未提交");function submit(e){e.preventDefault();const data=new FormData(e.currentTarget);setResult(data.getAll("resource").join(",")||"未选择资料");}return <form onSubmit={submit}><label><input type="checkbox" name="resource" value="图解"/>图解</label><label><input type="checkbox" name="resource" value="文字"/>文字</label><button>检查选择</button><p>{result}</p></form>;}','提交时读取全部选中值，未选择时明确提示。',
 [['name','FormData使用的字段名。'],['getAll','取得同名字段的全部值。'],['非受控','浏览器管理编辑值，需要时统一读取。']],
 ['两个同名checkbox都选中，想保留两项应使用什么？','getAll','只用get就能拿全','把id写一样','重复字段需要按多值处理。'],
 ['让图解初始选中，文字仍未选中。','value="图解"/>','value="图解" defaultChecked/>','首次提交有图解，用户仍可取消。'],
 ['修复读错字段名导致永远为空。','getAll("resource")','getAll("resources")'],
 ['用非受控表单收集书名和备注，提交时读name字段并显示，不为每次输入建状态。','import {useState} from "react";\nexport default function App(){const [text,setText]=useState("待提交");return <form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);setText(String(data.get("book")).trim()+":"+String(data.get("note")));}}><label>书名<input name="book" defaultValue="星图"/></label><label>备注<textarea name="note" defaultValue="先读第一章"/></label><button>读取</button><p>{text}</p></form>;}','提交得到实际编辑值，字段名和读取名称一致。']),
 r(29,'恢复初始值与清空输入','区分浏览器重置、受控状态重置和身份重建。',[
 '原生reset把控件恢复到初始值，不一定变成空字符串。受控输入还要让React状态回到相应值，否则DOM重置与状态可能不同步。',
 '下面onReset显式恢复goal，按钮type是reset。它只作用于当前表单，不能让整个账号历史自动清空。',
 '清空与恢复也不同：一个可能设空字符串，另一个回到“完成首页”。产品按钮名称应说明真实动作，避免用户丢失输入后才明白。',
 '需要重置一整棵独立表单时可考虑key身份，后面会比较。不要为每次输入变化都更换key，那会造成失焦和状态不断丢失。',
 '先输入新内容再恢复，核对摘要与输入框一致。测试重复重置，确认没有越重置越奇怪的额外状态。'
 ],'import {useState} from "react";\nexport default function App(){const [goal,setGoal]=useState("完成首页");return <form onReset={()=>setGoal("完成首页")}><label>目标<input value={goal} onChange={e=>setGoal(e.target.value)}/></label><button type="reset">恢复初始</button><p>{goal}</p></form>;}','编辑后恢复初始，输入框和摘要都回到完成首页。',
 [['reset','恢复初始值，不一定清空。'],['受控重置','同时更新实际状态来源。'],['身份重建','通过key等方式建立新实例，适用时再使用。']],
 ['恢复初始与清空一定是同一个动作吗？','不是，初始值可能不为空','永远相同','只看按钮颜色','按钮名称应对应真实数据变化。'],
 ['把默认目标及重置目标同步改成“读完第一章”。','完成首页','读完第一章','初始与重置结果一致。'],
 ['修复重置时把状态留在当前编辑值。','onReset={()=>setGoal("完成首页")}','onReset={()=>setGoal(goal)}'],
 ['书名初始星图，同时提供清空和恢复两种明确按钮，摘要同步。','import {useState} from "react";\nexport default function App(){const [book,setBook]=useState("星图");return <form onReset={()=>setBook("星图")}><label>书名<input value={book} onChange={e=>setBook(e.target.value)}/></label><button type="button" onClick={()=>setBook("")}>清空</button><button type="reset">恢复星图</button><p>当前:{book}</p></form>;}','清空变空，恢复回星图，两种动作可区分。'])
 ]],
 ['不可变更新与数据结构',[
 r(30,'对象更新与引用身份','创建下一份对象，保留不变字段。',[
 '状态对象应当视为本次渲染的快照，修改字段后再传回同一个引用，可能无法触发期望更新，也会破坏旧快照。',
 '展开语法先复制需要保留的字段，再覆盖变化字段。它是浅复制，不会自动把所有深层对象都复制一遍。',
 '下面每次增加5分钟，姓名继续保留。函数式setter读待处理旧状态，再返回新对象，便于连续操作时正确累计。',
 '只返回minutes而忘记name，会让姓名丢失；直接改旧对象又会让引用与历史关系混乱。两种错误需要分别识别。',
 '连续点击两次检查10分钟，再核对姓名。不可变不是禁止变化，而是用明确下一份数据表达变化。'
 ],'import {useState} from "react";\nexport default function App(){const [record,setRecord]=useState({name:"阿宁",minutes:0});return <main><h1>{record.name}</h1><p>{record.minutes}分钟</p><button onClick={()=>setRecord(old=>({...old,minutes:old.minutes+5}))}>增加5分钟</button></main>;}','姓名保留，每次增加5分钟，连续两次为10。',
 [['对象展开','复制一层字段并覆盖变化项。'],['新引用','表达下一份状态身份。'],['快照','不要原地破坏旧渲染读过的状态。']],
 ['展开语法会自动深复制所有层吗？','不会，通常是浅复制','会，任意对象都完全隔离','只要字段名中文就会','嵌套层需要按更新路径处理。'],
 ['把每次增加量改为10，并同步按钮文字。','5','10','每次10分钟，姓名仍保留。'],
 ['修复原地修改后返回同一引用。','old=>({...old,minutes:old.minutes+5})','old=>{old.minutes+=5;return old;}'],
 ['用对象保存书名和页数，初始星图0页，每次增加3页并保留书名。','import {useState} from "react";\nexport default function App(){const [book,setBook]=useState({title:"星图",pages:0});return <main><h1>{book.title}</h1><p>{book.pages}页</p><button onClick={()=>setBook(old=>({...old,pages:old.pages+3}))}>读3页</button></main>;}','连续更新页数时书名不丢失，旧对象不被原地修改。']),
 r(6,'不可变更新数组','只替换目标记录，同时保留其他记录的内容。',[
 '数组状态也要当作快照，不能改一个字段后把同一个数组塞回去。map适合为目标项生成新对象，其余项保持原值。',
 '目标由稳定id决定，不由当前下标或显示文字猜测。列表排序后id不变，点击第二条仍应该改变第二条对应的记录。',
 '下面toggle按id切换done，再由done显示完成或待做。两次点击同一项会回到原状态，其他项不应被顺手一起改变。',
 '新数组不代表里面对象都已复制，若还原地修改其中一项，旧快照仍可能受影响。需要变化的层与记录应明确复制。',
 '按第一条、第二条、再第一条的顺序操作，检查最终状态。测试只有一条记录时往往发现不了误改别项的问题。'
 ],'import {useState} from "react";\nexport default function App(){const [items,setItems]=useState([{id:1,name:"变量",done:false},{id:2,name:"循环",done:false}]);const toggle=id=>setItems(old=>old.map(x=>x.id===id?{...x,done:!x.done}:x));return <ul>{items.map(x=><li key={x.id}><button onClick={()=>toggle(x.id)}>{x.name}:{x.done?"完成":"待做"}</button></li>)}</ul>;}','各项按id独立切换，反复点击可恢复原状态。',
 [['map','生成下一份数组。'],['目标id','决定更新哪一项。'],['对象复制','变化记录也需保持快照边界。']],
 ['新数组里直接改旧对象就一定安全了吗？','不一定，旧快照仍可能被修改','一定，新数组自动深复制','只要用了map就永远安全','数组和内部对象是不同引用层。'],
 ['让变量初始完成，循环仍待做。','name:"变量",done:false','name:"变量",done:true','初始状态不同，后续仍可独立切换。'],
 ['修复判断反了、更新所有非目标记录。','x.id===id?','x.id!==id?'],
 ['制作两本书的收藏切换，按id更新，每本书反复点击能独立收藏与取消。','import {useState} from "react";\nexport default function App(){const [books,setBooks]=useState([{id:"a",name:"星图",saved:false},{id:"b",name:"海边",saved:false}]);function toggle(id){setBooks(old=>old.map(b=>b.id===id?{...b,saved:!b.saved}:b));}return <main>{books.map(b=><button key={b.id} onClick={()=>toggle(b.id)}>{b.name}:{b.saved?"已收藏":"未收藏"}</button>)}</main>;}','收藏状态跟随各书id，不由位置决定。']),
 r(31,'新增、删除与身份生成','在动作发生时创建id，不用长度复用旧身份。',[
 '新增可用展开创建新数组，删除可用filter保留其他记录。状态更新描述下一份集合，不直接push或splice破坏旧快照。',
 'id应在记录创建时确定，不能每次渲染随机生成。也不要简单用数组长度作id，删除后再添加很容易重复。',
 '下面添加一条任务时调用crypto.randomUUID，浏览器本地安全上下文中可用。它表达界面记录身份，不是服务器权限凭证。',
 '删除按钮携带当前记录id，只移除对应项。真实服务还需确认删除权限和结果，此处明确只操作本页内存。',
 '测试新增两项、删除第一项、再新增，检查没有重复key与误删。空集合也应给出明确状态。'
 ],'import {useState} from "react";\nexport default function App(){const [items,setItems]=useState([]);function add(){const item={id:crypto.randomUUID(),name:"新任务"};setItems(old=>[...old,item]);}return <main><button onClick={add}>添加任务</button><p>共{items.length}项</p>{items.map(x=><p key={x.id}>{x.name}<button onClick={()=>setItems(old=>old.filter(y=>y.id!==x.id))}>删除</button></p>)}</main>;}','可新增与按id删除，删后再添仍具有新身份。',
 [['创建时id','记录产生时确定，不在每次渲染重造。'],['filter删除','创建只包含应保留项目的新数组。'],['本页内存','刷新前的演示状态，不冒充服务器保存。']],
 ['用数组当前长度当永久id有什么风险？','删除后再添加可能重复','一定能证明权限','会自动同步账号','身份不能只依赖会变化的集合长度。'],
 ['将新项目名称改为“复习任务”。','name:"新任务"','name:"复习任务"','新加记录显示复习任务，各有独立id。'],
 ['修复删除条件写反、只留下被删项。','y.id!==x.id','y.id===x.id'],
 ['做一个书单，按钮添加“待读书籍”，每条有唯一id和独立移除按钮，显示总数。','import {useState} from "react";\nexport default function App(){const [books,setBooks]=useState([]);return <main><button onClick={()=>setBooks(old=>[...old,{id:crypto.randomUUID(),name:"待读书籍"}])}>添加书籍</button><p>{books.length}本</p>{books.map(b=><p key={b.id}>{b.name}<button onClick={()=>setBooks(old=>old.filter(x=>x.id!==b.id))}>移除</button></p>)}</main>;}','新增、删除与数量由同一集合驱动。']),
 r(32,'排序前复制与数值比较','避免原地排序状态，分清数字和字典序。',[
 'sort默认会修改数组本身，状态中不应直接对旧数组调用后就当作安全更新。先复制再排序，或使用目标环境支持的不修改原数组的方法。',
 '默认排序按字符串相关顺序比较，不一定符合数字大小。分钟数5、20、30需要明确比较函数，而不是看一次结果恰好顺眼。',
 '下面点击后按分钟升序，id仍用于key。排序只改变展示位置，不把同一个课程变成另一条记录。',
 '如果排序只是视图选择，还可以从原状态派生排序结果，不必让数据原顺序丢失。先明确业务是永久重排还是临时浏览。',
 '先预测5、20、30，再改成降序。测试重复值和新增记录，说明比较函数返回值的意义。'
 ],'import {useState} from "react";\nexport default function App(){const [items,setItems]=useState([{id:1,minutes:30},{id:2,minutes:5},{id:3,minutes:20}]);return <main><button onClick={()=>setItems(old=>[...old].sort((a,b)=>a.minutes-b.minutes))}>按时长升序</button><ol>{items.map(x=><li key={x.id}>{x.minutes}</li>)}</ol></main>;}','点击后顺序5、20、30，旧数组未原地排序。',
 [['sort','默认原地修改数组。'],['比较函数','明确数值的排序依据。'],['稳定身份','排序后key仍跟随记录id。']],
 ['数字排序只用默认sort总能正确吗？','不能，需要明确数值比较','一定正确','只要数字少于100就正确','默认比较不等于数值大小。'],
 ['改成按时长降序，按钮文字也同步。','a.minutes-b.minutes))}>按时长升序','b.minutes-a.minutes))}>按时长降序','点击后30、20、5，按钮名称为按时长降序。'],
 ['修复比较函数按错误字符串字段排序。','a.minutes-b.minutes','String(a.minutes).localeCompare(String(b.minutes))'],
 ['做页数排序，初始12、3、20，复制后按数值降序显示，保留id。','import {useState} from "react";\nexport default function App(){const [books,setBooks]=useState([{id:1,pages:12},{id:2,pages:3},{id:3,pages:20}]);return <main><button onClick={()=>setBooks(old=>[...old].sort((a,b)=>b.pages-a.pages))}>页数降序</button><ol>{books.map(b=><li key={b.id}>{b.pages}</li>)}</ol></main>;}','点击后20、12、3，未直接排序旧数组。']),
 r(33,'嵌套对象与更新路径','逐层复制变化路径，保留同层其他事实。',[
 '对象里再放对象时，顶层展开不会自动复制深层。更新stats.minutes时，应在需要变化的路径上创建新对象。',
 '下面学生有姓名，stats里还有分钟和天数。只替换stats为minutes，会让days消失；只改旧stats字段又会破坏旧快照。',
 '正确做法保留外层学生字段，再保留stats的其他字段，最后覆盖minutes。层层写出后，谁变化谁保留就清楚了。',
 '结构过深时可以考虑更平坦的数据模型，或在真实复杂度需要时使用辅助工具。初学先理解引用与更新路径，不为了两层对象引入大型状态库。',
 '连续更新两次，同时核对姓名和天数未变。只看分钟增加，发现不了同级数据被误删。'
 ],'import {useState} from "react";\nexport default function App(){const [student,setStudent]=useState({name:"阿宁",stats:{minutes:0,days:3}});return <main><h1>{student.name}</h1><p>{student.stats.minutes}分钟/{student.stats.days}天</p><button onClick={()=>setStudent(s=>({...s,stats:{...s.stats,minutes:s.stats.minutes+5}}))}>加5分钟</button></main>;}','分钟每次加5，姓名和3天均保留。',
 [['浅复制','复制当前层，不自动复制所有深层。'],['更新路径','对变化路径上的层逐层复制。'],['数据建模','过深结构可考虑适当扁平化。']],
 ['只写stats:{minutes:新值}可能丢掉什么？','stats里原有的days等字段','一定自动补齐全部字段','只会改变CSS','替换对象不等于自动合并所有层。'],
 ['把每次增加量改成10并更新按钮说明。','5','10','分钟每次加10，姓名和天数不变，按钮显示加10分钟。'],
 ['修复深层复制漏掉days。','stats:{...s.stats,minutes:','stats:{minutes:'],
 ['保存书名及reading里的pages和days，每次加2页，保持书名和阅读天数。','import {useState} from "react";\nexport default function App(){const [book,setBook]=useState({title:"星图",reading:{pages:0,days:4}});return <main><h1>{book.title}</h1><p>{book.reading.pages}页/{book.reading.days}天</p><button onClick={()=>setBook(b=>({...b,reading:{...b.reading,pages:b.reading.pages+2}}))}>读2页</button></main>;}','页数累计，4天与书名持续保留。'])
 ]],
 ['共享状态与组件边界',[
 r(7,'状态提升与单一来源','让相关视图读取同一状态，由共同祖先统一更新。',[
 '两个区域要一起显示课程总数，就不能各自保存一份互不关联的count。把这份事实放到它们最近的共同拥有者，再通过props向下传递。',
 '子组件通过回调表达增加意图，父组件真正更新状态。这样统计与按钮不必互相查DOM，也不需要一个Effect把两份数字来回复制。',
 '下面Add只有操作入口，Summary只负责显示，App持有count。点击后两个摘要读取同一事实，因此同时变化。',
 '提升到合适祖先即可，不是所有字段都提升到全站最顶层。越局部的状态越容易隔离，真正共享时才扩大范围。',
 '连续增加并比较两处摘要，确认没有一处停在旧值。状态来源清楚后，后续接入账号数据也更容易判断该更新哪里。'
 ],'import {useState} from "react";\nfunction Add({onAdd}){return <button onClick={onAdd}>增加一课</button>;}\nfunction Summary({count}){return <p>共{count}课</p>;}\nexport default function App(){const [count,setCount]=useState(0);return <main><Summary count={count}/><Add onAdd={()=>setCount(n=>n+1)}/><Summary count={count}/></main>;}','两处总数共享同一count，点击后一起增加。',
 [['共同祖先','共享事实的合适拥有者。'],['回调','子组件表达动作意图。'],['单一来源','避免重复维护同一事实。']],
 ['两个摘要需要同步，最直接结构是什么？','读取同一份父级状态','各存一份再随机同步','互相改对方DOM','共享事实应有清楚拥有者。'],
 ['把共享初始总数改成3。','useState(0)','useState(3)','两处从3开始，点击后同时为4。'],
 ['修复其中一处摘要写死为0。','<Summary count={count}/><Add','<Summary count={0}/><Add'],
 ['两处显示书籍总数，一个子按钮负责增加，状态只在App保存。','import {useState} from "react";\nfunction AddBook({onAdd}){return <button onClick={onAdd}>增加书籍</button>;}\nexport default function App(){const [count,setCount]=useState(0);return <main><p>顶部:{count}</p><AddBook onAdd={()=>setCount(n=>n+1)}/><p>底部:{count}</p></main>;}','两个视图随同一事实变化，子组件不另存总数。']),
 r(34,'受控组件接口','明确value和onChange，避免父子各保存一份真相。',[
 '受控不只用于原生input，也可以描述业务组件。父层传当前值，子层在动作时调用onChange，接口清楚说明谁拥有状态。',
 '如果子层先复制props到useState，后续父层变化不一定同步；再加Effect来回同步又容易制造两个来源。能直接受控时先保持简单。',
 '下面Switch不保存自己的enabled，它只显示父层值并提出反向值。页面摘要与开关因此始终对应。',
 '有些组件合理拥有本地草稿，但要明确提交、取消和外部更新的规则。不是所有草稿都要立即推到全局，也不是所有输入都可无条件复制。',
 '来回切换三次，比较按钮与摘要。判断组件好不好复用，先看状态契约是否清楚，而不是参数数量多不多。'
 ],'import {useState} from "react";\nfunction Switch({value,onChange}){return <button aria-pressed={value} onClick={()=>onChange(!value)}>{value?"提醒开":"提醒关"}</button>;}\nexport default function App(){const [enabled,setEnabled]=useState(false);return <main><Switch value={enabled} onChange={setEnabled}/><p>{enabled?"将提醒":"不提醒"}</p></main>;}','开关和摘要共享父级布尔值，反复切换一致。',
 [['受控业务组件','输入值和更新意图通过接口传递。'],['aria-pressed','表达切换按钮当前状态。'],['草稿边界','本地草稿需要明确提交与取消约定。']],
 ['为何不应无条件把props再复制成另一份状态？','容易产生不同步的双来源','因为不能使用useState','会自动提高性能','先明确事实拥有者再设计草稿。'],
 ['让提醒初始开启。','useState(false)','useState(true)','按钮提醒开，摘要将提醒，两处对应。'],
 ['修复开关每次传回原值、无法切换。','onChange(!value)','onChange(value)'],
 ['做受控收藏按钮，父层保存saved，子层通过onChange提出切换，摘要同步。','import {useState} from "react";\nfunction Save({value,onChange}){return <button aria-pressed={value} onClick={()=>onChange(!value)}>{value?"已收藏":"收藏"}</button>;}\nexport default function App(){const [saved,setSaved]=useState(false);return <main><Save value={saved} onChange={setSaved}/><p>{saved?"书籍已收藏":"尚未收藏"}</p></main>;}','状态契约明确，没有隐藏的第二份收藏事实。']),
 r(35,'减少冗余状态与派生统计','由记录计算数量，避免清单变了而统计没变。',[
 '已完成数量可以从课程记录计算，不必额外再维护doneCount。两个状态都表示同一事实时，每条修改路径都要记得同步，很容易遗漏。',
 '先保存最少必要事实，再在渲染中计算便宜的派生值。不是看到计算就要useMemo，正确性与性能优化是不同问题。',
 '下面toggle只更新记录，完成数量和总数都从items得到。添加或删除后也能按同一计算规则得到一致结果。',
 '需要缓存昂贵计算时再按测量考虑，不能用Effect保存一个本可直接计算的计数，造成额外渲染与短暂旧显示。',
 '按两条不同顺序切换，核对摘要与列表一致。统计最有说服力的证据是换一条路径仍正确，而不是初始显示一个对的数字。'
 ],'import {useState} from "react";\nexport default function App(){const [items,setItems]=useState([{id:1,name:"HTML",done:false},{id:2,name:"CSS",done:false}]);const completed=items.filter(x=>x.done).length;return <main><p>完成{completed}/{items.length}</p>{items.map(x=><button key={x.id} onClick={()=>setItems(old=>old.map(y=>y.id===x.id?{...y,done:!y.done}:y))}>{x.name}:{x.done?"完成":"待学"}</button>)}</main>;}','每次切换后完成数量直接对应记录，不另存计数。',
 [['必要状态','不能由其他事实直接推导的输入。'],['派生统计','从现有记录计算。'],['冗余风险','多个来源需要额外同步。']],
 ['便宜的完成数量计算通常先怎么做？','渲染时由items计算','无条件再用Effect存一份','直接固定写2','避免不必要的重复状态。'],
 ['让HTML初始完成。','name:"HTML",done:false','name:"HTML",done:true','初始完成1/2，之后统计仍随记录变化。'],
 ['修复统计成了未完成数量。','filter(x=>x.done)','filter(x=>!x.done)'],
 ['两本书有saved字段，按真实收藏记录计算收藏数，并允许独立切换。','import {useState} from "react";\nexport default function App(){const [books,setBooks]=useState([{id:1,name:"星图",saved:false},{id:2,name:"海边",saved:false}]);return <main><p>收藏{books.filter(b=>b.saved).length}本</p>{books.map(b=><button key={b.id} onClick={()=>setBooks(old=>old.map(x=>x.id===b.id?{...x,saved:!x.saved}:x))}>{b.name}:{b.saved?"已收藏":"未收藏"}</button>)}</main>;}','收藏统计始终由书籍事实计算。']),
 r(36,'用key明确重置范围','切换学习对象时决定草稿保留还是重新开始。',[
 '组件在相同位置和类型时通常保留状态，即使props换了。切换课程后仍显示上一门的临时草稿，有时是保留规则而不是输入框失灵。',
 '给独立表单使用课程id作为key，可以让课程变化时建立新身份，明确重置局部状态。key不应随每次输入变化，否则会不断重建并失焦。',
 '下面切换HTML/CSS时，Note以subject作为key重新开始空草稿。若业务需要跨课程保留，应把草稿按课程id保存到更合适的结构中。',
 '重置不是数据备份，已经丢掉的本地输入不会凭key自动找回。产品应在合适时机提示，不能悄悄丢失重要内容。',
 '先写HTML草稿再切CSS，观察清空范围只在Note。随后再决定实际学习产品应保存还是重置，不把所有场景套一个策略。'
 ],'import {useState} from "react";\nfunction Note({subject}){const [text,setText]=useState("");return <label>{subject}草稿<input value={text} onChange={e=>setText(e.target.value)}/></label>;}\nexport default function App(){const [subject,setSubject]=useState("HTML");return <main><button onClick={()=>setSubject(s=>s==="HTML"?"CSS":"HTML")}>切换课程</button><Note key={subject} subject={subject}/></main>;}','切换课程时只重建对应草稿组件，新课程输入从空开始。',
 [['key身份','可用于明确组件状态的重置边界。'],['保留策略','按业务决定保留、保存或重置。'],['稳定性','不要把每个输入字符当作新身份。']],
 ['把input的每次输入文字都用作key有什么风险？','不断重建导致状态和焦点丢失','会自动备份所有内容','能替代账号同步','key应该表示稳定对象身份。'],
 ['默认先打开CSS，切换时仍按课程身份重置。','useState("HTML")','useState("CSS")','初始CSS草稿，切HTML获得新的空草稿。'],
 ['修复固定key使跨课程草稿意外保留。','key={subject}','key="same"'],
 ['为星图/海边两本书切换备注，书名作为独立身份，切换后备注从空开始。','import {useState} from "react";\nfunction Note({book}){const [note,setNote]=useState("");return <label>{book}备注<input value={note} onChange={e=>setNote(e.target.value)}/></label>;}\nexport default function App(){const [book,setBook]=useState("星图");return <main><button onClick={()=>setBook(b=>b==="星图"?"海边":"星图")}>换书</button><Note key={book} book={book}/></main>;}','重置边界是书籍备注，不把临时清空当作持久保存。']),
 r(37,'先组合，再考虑全局共享','用显式内容和接口减少不必要的上下文耦合。',[
 '中间组件只是把内容包一层时，不一定要让它知道所有业务字段。可以把已经组合好的头部或正文作为props传入，减少无意义逐层传递。',
 'Context适合多个后代真正读取同类共享事实，后面会实践。但不是一发现两层嵌套就需要全局仓库，局部组合往往更清楚。',
 '下面Frame接收header和children，只负责结构；Counter仍自己拥有本地计数。外壳不知道计数怎样更新，也不会代替它保存状态。',
 '清楚的组件边界还能让测试单独检查外壳和业务内容。不要为了通用把每个细节都变成难懂配置，保留实际需要的几个接口。',
 '替换头部和正文再运行，确认外壳不用改。能复用且不耦合业务，是这类组合的价值。'
 ],'import {useState} from "react";\nfunction Frame({header,children}){return <main><header>{header}</header><section>{children}</section></main>;}\nfunction Counter(){const [n,setN]=useState(0);return <button onClick={()=>setN(x=>x+1)}>练习{n}次</button>;}\nexport default function App(){return <Frame header={<h1>组合边界</h1>}><Counter/></Frame>;}','外壳只组织结构，内部计数独立工作。',
 [['组合接口','传入已组织的界面内容。'],['局部状态','与业务子组件一起保持局部。'],['Context尺度','真正共享时再扩大依赖范围。']],
 ['仅为包一层布局的Frame必须知道计数更新细节吗？','不必，接收内容即可','必须复制全部业务状态','必须创建全局数据库','职责可以通过组合保持边界。'],
 ['把计数初值设为3，外壳不用修改。','useState(0)','useState(3)','内部从3开始，Frame结构不变。'],
 ['修复外壳漏掉正文children的问题。','<section>{children}</section>','<section/>'],
 ['用Layout接收标题与内容，里面放一个独立的页数计数器，每次加2页。','import {useState} from "react";\nfunction Layout({title,children}){return <main><h1>{title}</h1>{children}</main>;}\nfunction Pages(){const [n,setN]=useState(0);return <button onClick={()=>setN(x=>x+2)}>阅读{n}页</button>;}\nexport default function App(){return <Layout title="阅读空间"><Pages/></Layout>;}','结构和局部逻辑分工清楚，没有不必要的全局状态。'])
 ]],
 ['Ref、Effect与外部同步',[
 r(8,'useRef与命令式聚焦','只在需要操作浏览器能力时使用DOM引用。',[
 '有些动作不能只靠声明文字完成，例如把焦点放进输入框。useRef可以保存DOM节点，等真实挂载后在事件中调用focus。',
 'ref.current的变化不会像状态setter一样自动安排重新渲染，所以不要用它存放需要立即驱动界面的事实。它适合节点、计时器编号等命令式信息。',
 '下面点开始输入后，焦点进入有可访问名称的字段。可见标签仍需要保留，不能用聚焦动作代替告诉用户这一格要填什么。',
 '渲染时节点可能尚未建立，所以事件里使用可选访问。业务数据流仍用状态与props，不把整棵DOM都交给手写修改来管理。',
 '点击后直接键入中文，检查是否真的进入输入框。能输入才是行为证据，不是按钮颜色变了就算聚焦成功。'
 ],'import {useRef} from "react";\nexport default function App(){const field=useRef(null);return <main><label>学习目标<input ref={field} aria-label="学习目标"/></label><button onClick={()=>field.current?.focus()}>开始输入</button></main>;}','点击开始输入后目标字段获得真实焦点。',
 [['useRef','保留跨渲染引用，不自动触发界面更新。'],['DOM引用','访问已挂载节点的命令式能力。'],['focus()','把键盘焦点转到目标控件。']],
 ['修改ref.current会自动触发组件重新渲染吗？','不会','一定会','只有中文输入时会','界面事实通常应使用状态。'],
 ['把按钮名称改为“去填写目标”。','开始输入','去填写目标','按钮仍真实聚焦字段，而不只更换文案。'],
 ['修复处理器没有实际调用focus。','field.current?.focus()','field.current?.focus'],
 ['用ref让按钮聚焦书名字段，保留清楚标签，点击后可直接输入。','import {useRef} from "react";\nexport default function App(){const book=useRef(null);return <main><label>书名<input ref={book} aria-label="书名"/></label><button onClick={()=>book.current?.focus()}>填写书名</button></main>;}','点击后书名字段成为活动元素。']),
 r(38,'Ref与State分别保存什么','区分立即保留的引用和需要重新显示的状态。',[
 'ref适合保存不直接参与显示的可变信息，state适合驱动界面的事实。两者都能跨渲染保留，但改变后的调度行为不同。',
 '下面内部点击数放在ref，只有按读取时才把它复制到显示状态。增加内部次数不会自动改变屏幕摘要，这是本课刻意观察的结果。',
 '不要在渲染过程中随意读写ref来绕开状态模型。读取或修改放在事件等合适位置，显示用明确state表达。',
 '异步取消标记、外部实例与计时器id也常用ref，但它不是隐藏的全局仓库。每个组件实例仍应清楚拥有自己的引用。',
 '先增加两次再读取，确认显示2；再增加一次，摘要仍2直到读取变3。这个顺序能直接区分两者。'
 ],'import {useRef,useState} from "react";\nexport default function App(){const count=useRef(0);const [shown,setShown]=useState(0);return <main><p>已读取:{shown}</p><button onClick={()=>count.current++}>内部加一</button><button onClick={()=>setShown(count.current)}>读取次数</button></main>;}','内部增加不立即更新摘要，读取后显示实际累计值。',
 [['引用变化','不会自动安排渲染。'],['显示状态','setter安排下一次界面更新。'],['事件读取','在合适动作里读取引用并决定显示。']],
 ['内部ref加两次但没有读取，摘要应怎样？','仍显示旧shown值','自动变2','页面必须报错','修改 ref.current 会留住新数值，却不会单独触发重新渲染。摘要显示的是上一次写进 shown 的值，所以无论 ref 自增一次还是两次，摘要都要等将新值写入显示状态才会相应变化。'],
 ['把内部每次增加改为2。','count.current++','count.current+=2','增加两次后读取为4，未读取前摘要不变。'],
 ['修复读取按钮没有安排界面更新。','setShown(count.current)','count.current'],
 ['内部累加页数每次3，读取按钮再把累计页数显示出来，用ref和state各承担正确角色。','import {useRef,useState} from "react";\nexport default function App(){const pages=useRef(0);const [shown,setShown]=useState(0);return <main><p>已读取{shown}页</p><button onClick={()=>pages.current+=3}>内部加3页</button><button onClick={()=>setShown(pages.current)}>显示页数</button></main>;}','内部与显示的更新时间明确分开。']),
 r(39,'Effect依赖与同步目标','让外部系统跟随当前数据，并处理重新同步。',[
 'Effect用于与React外部的系统同步，例如浏览器标题、订阅和第三方实例。单纯由状态计算另一段文字通常不需要Effect。',
 '依赖数组描述同步代码实际读取的响应式值，不能为了少执行就随意删掉。数据变化后若Effect不重新运行，外部系统可能停在旧信息。',
 '下面课程状态改变后同步document.title，并在清理时恢复之前标题。它是外部文档属性，不是组件里另一段普通派生文字。',
 '清理通常在下一次重新同步前和卸载时执行，开发严格模式还会检查建立与撤销能否成对。不要只记“卸载时运行一次”。',
 '编辑课程名并观察浏览器标签栏，再离开组件看是否恢复。同步目标和界面内容都要验证，不能只看输入框变了。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [subject,setSubject]=useState("React");useEffect(()=>{const old=document.title;document.title="课程:"+subject;return()=>{document.title=old;};},[subject]);return <main><label>课程名<input value={subject} onChange={e=>setSubject(e.target.value)}/></label><p>当前:{subject}</p></main>;}','输入变化后浏览器标题同步为课程:当前值，清理恢复旧标题。',
 [['依赖数组','体现同步读取的响应式值。'],['外部系统','DOM属性、订阅等React状态之外的对象。'],['重新同步','旧同步先清理，再建立对应新数据的同步。']],
 ['读取subject却把依赖强行改为空，有什么风险？','标题停在旧课程','自动提高正确性','React会替你补全部依赖','依赖不是随意选择执行频率的开关。'],
 ['把标签栏前缀改为“正在学习:”。','课程:','正在学习:','前缀变化，后续课程编辑仍同步。'],
 ['修复依赖遗漏导致后续不同步。','},[subject])','},[])'],
 ['把书名输入同步到document.title，前缀阅读:，清理时恢复旧标题。','import {useEffect,useState} from "react";\nexport default function App(){const [book,setBook]=useState("星图");useEffect(()=>{const old=document.title;document.title="阅读:"+book;return()=>{document.title=old;};},[book]);return <label>书名<input value={book} onChange={e=>setBook(e.target.value)}/></label>;}','标题随书名更新，外部属性有明确恢复逻辑。']),
 r(9,'Effect与清理：对称地建立和撤销','让定时器只保留当前需要的一份。',[
 '建立计时器是持续的外部工作，应该安排对应清理。Effect返回函数，在重新同步或卸载时撤销旧计时器，避免多份工作叠加。',
 '下面定时器每秒按前值加一，不依赖某次旧seconds快照。更新函数是纯计算，计时器只负责安排它。',
 '开发严格模式会额外检查建立与清理，正确代码不应因此计时翻倍。没有清理时，反复进入页面也可能越走越快。',
 '计时只演示界面行为，不代表严谨考试计时或跨设备真实学习时长。后台挂起、设备休眠和系统时间问题需要另外设计。',
 '先观察两秒，再卸载并重新挂载，确认没有旧计时器继续更新。一次显示正常不足以证明资源生命周期正确。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [seconds,setSeconds]=useState(0);useEffect(()=>{const id=setInterval(()=>setSeconds(n=>n+1),1000);return()=>clearInterval(id);},[]);return <p>学习{seconds}秒</p>;}','每秒增加一次，卸载时旧计时器被清除。',
 [['setInterval','持续外部工作。'],['清理函数','撤销上一轮建立的资源。'],['函数式更新','避免计时回调一直读取旧快照。']],
 ['严格模式检查后计时翻倍，优先看什么？','旧计时器是否正确清理','关闭全部开发检查即可','把字体调小','对称建立撤销是首要检查点。'],
 ['把计时步长改为每秒加2。','n=>n+1','n=>n+2','每秒增加2，仍只有当前计时器。'],
 ['修复清理函数没有撤销定时器。','return()=>clearInterval(id)','return()=>{}'],
 ['每500ms增加1个练习节拍，组件卸载时取消，明确只是演示计数。','import {useEffect,useState} from "react";\nexport default function App(){const [beats,setBeats]=useState(0);useEffect(()=>{const id=setInterval(()=>setBeats(n=>n+1),500);return()=>clearInterval(id);},[]);return <p>演示节拍:{beats}</p>;}','节拍按指定间隔增长，旧外部工作能清理。']),
 r(40,'不需要Effect的派生结果','把纯计算留在渲染，把用户动作留在事件。',[
 '如果没有外部系统，只是把文本大写或计算完成数量，通常直接在渲染中得到结果。先建另一份状态再用Effect同步，会增加冗余和额外更新。',
 '用户点击购买、确认等动作通常应在对应事件处理，不要通过某个状态变化的Effect猜用户到底做了什么，否则重试和重新挂载可能触发意外动作。',
 '下面word是必要输入，upper只是派生结果。每次输入变化重新计算即可，无需为了保持两段文字一致另外写Effect。',
 '昂贵计算可以在测量后考虑缓存，但优化不应改变数据事实来源。先把模型写对，再讨论渲染成本。',
 '输入java与css，观察原文和大写同时对应。删除不必要同步代码，常比加入更多生命周期技巧更稳健。'
 ],'import {useState} from "react";\nexport default function App(){const [word,setWord]=useState("java");const upper=word.toUpperCase();return <main><label>关键词<input value={word} onChange={e=>setWord(e.target.value)}/></label><p>大写:{upper}</p></main>;}','输入java显示JAVA，变化直接派生，无额外Effect状态。',
 [['派生计算','从输入直接计算结果。'],['事件责任','具体用户动作在具体事件中处理。'],['同步边界','有外部系统时才考虑Effect。']],
 ['只把word转为大写，优先怎样写？','渲染时直接计算','再建状态和Effect同步','每个字符发一次请求','不必重复存储可以推导的事实。'],
 ['把默认输入改成css。','useState("java")','useState("css")','初始显示CSS，后续输入仍同步。'],
 ['修复忘记转换、仍显示原文的问题。','word.toUpperCase()','word'],
 ['输入昵称，直接派生去空白后的欢迎语，空白时显示请填昵称，不建第二份派生状态。','import {useState} from "react";\nexport default function App(){const [name,setName]=useState("");const text=name.trim()?"你好，"+name.trim():"请填昵称";return <main><label>昵称<input value={name} onChange={e=>setName(e.target.value)}/></label><p>{text}</p></main>;}','输入与派生欢迎语一致，空白边界明确。']),
 r(41,'本地存储与初始化边界','保留本机草稿，同时处理空值和存储失败。',[
 'localStorage可以保存同源浏览器本地文字，不自动同步账号或其他设备。实验使用独立练习键，不能随意清除整个站点的其他数据。',
 '状态惰性初始化可以读取已存草稿，读取失败要有回退。空字符串是用户合法清空的结果，应与没有记录的null分开。',
 '下面Effect只负责把当前goal同步到存储，异常时显示无法写入提示。初始化只读，不在渲染或初始化过程中偷偷写数据。',
 '存储可能因隐私设置、容量或环境限制失败，不应导致整页崩溃。也不要在其中放密码、密钥和不应向页面发送的敏感资料。',
 '输入草稿后刷新，再清空并刷新，核对两种结果都保留。这个验证只说明本地持久化，不代表账号后台已经搭建。'
 ],'import {useEffect,useState} from "react";\nconst KEY="xingkong-react-practice-goal";\nfunction read(){try{return localStorage.getItem(KEY)??"学习React";}catch{return "学习React";}}\nexport default function App(){const [goal,setGoal]=useState(read),[error,setError]=useState("");useEffect(()=>{try{localStorage.setItem(KEY,goal);}catch{setError("当前无法写入本地草稿");}},[goal]);return <main><label>本机草稿<input value={goal} onChange={e=>setGoal(e.target.value)}/></label><p>{error||"仅保存于当前浏览器"}</p></main>;}','本机草稿刷新可恢复，合法空字符串不被默认内容覆盖。',
 [['惰性初始化','初始读取时调用函数，而非每次渲染重做。'],['??','只为null或undefined提供回退，保留空字符串。'],['存储异常','需要处理且不冒充跨设备同步。']],
 ['localStorage保存成功就等于所有设备账号同步吗？','不等于','等于，React自动建云数据库','只要键名相同就跨设备','本地持久化和账号同步不是同一能力。'],
 ['把缺省目标改为“每天练习一题”。','学习React','每天练习一题','无记录时用新默认；已有草稿应继续保留。'],
 ['修复用真假回退覆盖合法空字符串。','getItem(KEY)??','getItem(KEY)||'],
 ['使用独立键xingkong-react-book-note保存书籍备注，初始空文字，处理读写失败，不清除其他键。','import {useEffect,useState} from "react";\nconst KEY="xingkong-react-book-note";\nfunction read(){try{return localStorage.getItem(KEY)??"";}catch{return "";}}\nexport default function App(){const [note,setNote]=useState(read),[error,setError]=useState("");useEffect(()=>{try{localStorage.setItem(KEY,note);}catch{setError("无法保存本机备注");}},[note]);return <main><label>书籍备注<input value={note} onChange={e=>setNote(e.target.value)}/></label><p>{error||"本机备注"}</p></main>;}','备注与空值都可本地恢复，异常有可见说明。'])
 ]],
 ['异步数据与恢复流程',[
 r(10,'异步读取与过期结果','把真实HTTP读取、取消和显示范围说清楚。',[
 '请求是异步外部工作，组件先显示加载状态，响应后再更新。配套工程提供本地/api/lesson模拟接口，是真实HTTP请求，但不连接真实学生数据库。',
 'fetch遇到HTTP错误状态不一定拒绝Promise，需要检查response.ok，再读取JSON。客户端还应核对预期数据字段，不能相信所有成功响应形状都正确。',
 '下面建立AbortController，把signal传给请求，清理时取消。开发严格模式或离开页面时，旧请求不应继续当作当前工作。',
 'AbortError代表这次取消，不必向用户显示成课程失败；其他错误给明确说明。取消读取和撤销服务器写入不是一回事。',
 '启动配套工程后观察加载与结果，再切换失败模式练习。没有接口的普通静态预览不能当作已执行HTTP，必须在真实开发环境验证。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [text,setText]=useState("加载中");useEffect(()=>{const c=new AbortController();fetch("/api/lesson?topic=HTML",{signal:c.signal}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(x=>setText(x.title)).catch(e=>{if(e.name!=="AbortError")setText(e.message);});return()=>c.abort();},[]);return <p>{text}</p>;}','本地接口实际返回HTML，取消不显示为课程失败。',
 [['response.ok','检查HTTP状态是否成功。'],['AbortController','安排可取消的读取。'],['模拟接口','用于实验的真实本地HTTP，不等于生产数据库。']],
 ['fetch收到HTTP500会保证自动进入catch吗？','不会，通常需检查response.ok','一定自动处理全部业务错误','只要返回JSON就一定成功','网络请求完成和HTTP成功应分开。'],
 ['将请求课程改为CSS。','topic=HTML','topic=CSS','本地接口返回CSS。'],
 ['修复成功判断反了、正常响应被当作错误。','if(!r.ok)','if(r.ok)'],
 ['从本地接口读取Python，显示加载、结果或错误，并在卸载时取消请求。','import {useEffect,useState} from "react";\nexport default function App(){const [text,setText]=useState("读取中");useEffect(()=>{const c=new AbortController();fetch("/api/lesson?topic=Python",{signal:c.signal}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(x=>setText("课程:"+x.title)).catch(e=>{if(e.name!=="AbortError")setText("读取失败:"+e.message);});return()=>c.abort();},[]);return <p>{text}</p>;}','加载后课程:Python，HTTP错误和取消分别处理。']),
 r(42,'错误状态与响应结构检查','把HTTP失败和数据不符合约定分开反馈。',[
 '状态200不代表返回内容一定符合组件需要。可能返回了错误结构、字段类型不同或一段无法解析的内容，应用不能直接把任意对象塞进界面。',
 '本课本地接口支持ok、http-error和bad-data三种模式，方便可复现地测试。它们只是练习条件，不是线上服务实际发生的错误统计。',
 '下面先检查HTTP，再检查title是否为字符串。成功、失败与取消走明确路径，用户可以切回正常模式继续读取。',
 '错误文字应说明当前步骤失败，但不向普通用户暴露密钥、完整内部响应或堆栈。开发时可用工具定位，产品反馈仍保持可理解。',
 '逐个切换三种模式，记录对应结果。只测成功路径会漏掉真正使用中最容易让人以为卡死的情况。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [mode,setMode]=useState("ok"),[text,setText]=useState("加载中");useEffect(()=>{const c=new AbortController();setText("加载中");fetch("/api/lesson?topic=React&mode="+mode,{signal:c.signal}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(x=>{if(!x||typeof x!=="object"||Array.isArray(x)||typeof x.title!=="string")throw Error("课程数据格式不符");setText(x.title);}).catch(e=>{if(e.name!=="AbortError")setText(e.message);});return()=>c.abort();},[mode]);return <main><label htmlFor="api-mode">接口模式</label><select id="api-mode" value={mode} onChange={e=>setMode(e.target.value)}><option value="ok">正常</option><option value="http-error">HTTP失败</option><option value="bad-data">格式错误</option></select><p role="status">{text}</p></main>;}','正常显示React，失败显示HTTP500，格式错误显示课程数据格式不符。',
 [['结构检查','验证组件真正依赖的字段类型。'],['错误分类','网络、HTTP与数据格式不是同一个步骤。'],['恢复入口','允许用户回到可工作的条件。']],
 ['HTTP200足以证明x.title一定是字符串吗？','不足以，需要结构检查','足以，JSON只有字符串','只看网址长度','响应状态与数据契约要分别验证。'],
 ['默认以格式错误模式开始。','useState("ok")','useState("bad-data")','初始提示格式不符，切正常后可恢复React。'],
 ['修复格式检查方向反了，合法字符串反而失败。','typeof x.title!=="string"','typeof x.title==="string"'],
 ['默认测试HTTP失败，提供正常/失败切换，验证title字符串后显示“读取:”前缀。','import {useEffect,useState} from "react";\nexport default function App(){const [mode,setMode]=useState("http-error"),[text,setText]=useState("读取中");useEffect(()=>{const c=new AbortController();fetch("/api/lesson?topic=CSS&mode="+mode,{signal:c.signal}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(x=>{if(!x||typeof x!=="object"||Array.isArray(x)||typeof x.title!=="string")throw Error("格式错误");setText("读取:"+x.title);}).catch(e=>{if(e.name!=="AbortError")setText(e.message);});return()=>c.abort();},[mode]);return <main><label htmlFor="mode">模式</label><select id="mode" value={mode} onChange={e=>setMode(e.target.value)}><option value="ok">正常</option><option value="http-error">失败</option></select><p>{text}</p></main>;}','失败可见，切正常恢复读取:CSS，不信任任意响应形状。']),
 r(43,'竞争请求与旧结果回写','快速切换时只接受当前这次读取的结果。',[
 '先发出的请求不一定先完成。用户从HTML切CSS时，较慢的HTML可能最后回来，如果直接覆盖状态，页面就会显示用户已经不选的课程。',
 '取消旧请求可以节省工作，忽略标记或请求身份则明确谁有权写当前结果。两者关注点不同，不能只靠“网速通常很快”来保证顺序。',
 '本地接口让HTML延迟200ms、CSS延迟20ms，刻意制造可复现竞争。Effect清理同时标记旧工作无效并取消它，结果更新前再检查有效性。',
 '真实服务可能已经完成某些步骤，取消不一定撤销所有服务器行为。这里仅是读取，写操作还需要明确幂等和确认规则。',
 '快速从HTML切CSS，等待超过200ms后仍应显示CSS。若短暂正确但稍后跳回旧值，就是需要追查的竞争问题。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [topic,setTopic]=useState("HTML"),[text,setText]=useState("加载中");useEffect(()=>{let ignore=false;const c=new AbortController();setText("加载中");fetch("/api/lesson?topic="+topic+"&delay="+(topic==="HTML"?200:20),{signal:c.signal}).then(r=>{if(!r.ok)throw Error("读取失败");return r.json();}).then(x=>{if(!ignore)setText(x.title);}).catch(e=>{if(!ignore&&e.name!=="AbortError")setText(e.message);});return()=>{ignore=true;c.abort();};},[topic]);return <main><button onClick={()=>setTopic("HTML")}>选HTML</button><button onClick={()=>setTopic("CSS")}>选CSS</button><p>{text}</p></main>;}','快速切CSS后，即使旧HTML更晚返回也不覆盖当前结果。',
 [['竞争','完成顺序可能与发出顺序不同。'],['忽略标记','旧工作失效后不再写当前结果。'],['取消','撤销客户端读取，与业务撤销不同。']],
 ['只因为HTML先请求，就能保证它先返回吗？','不能','可以，HTTP严格按发出顺序显示','只在中文名称时可以','并发完成顺序需要专门处理。'],
 ['把HTML延迟增加为300ms，CSS仍20ms。','?200:20','?300:20','更明显的延迟差仍不会回写旧结果。'],
 ['修复清理函数既未标记失效也未取消旧请求。','return()=>{ignore=true;c.abort();}','return()=>{}'],
 ['做Python/SQL切换，Python延迟180ms、SQL20ms，旧结果不得覆盖当前选择。','import {useEffect,useState} from "react";\nexport default function App(){const [topic,setTopic]=useState("Python"),[text,setText]=useState("读取中");useEffect(()=>{let ignore=false;const c=new AbortController();fetch("/api/lesson?topic="+topic+"&delay="+(topic==="Python"?180:20),{signal:c.signal}).then(r=>r.json()).then(x=>{if(!ignore)setText(x.title);}).catch(e=>{if(!ignore&&e.name!=="AbortError")setText("读取失败");});return()=>{ignore=true;c.abort();};},[topic]);return <main><button onClick={()=>setTopic("Python")}>Python</button><button onClick={()=>setTopic("SQL")}>SQL</button><p>{text}</p></main>;}','快速切SQL后最终保持SQL，旧读取失效。']),
 r(44,'防抖搜索与双重清理','减少无用请求，同时防止旧定时器和旧读取继续工作。',[
 '防抖是在连续变化停下一段时间后再做工作，适合某些搜索输入。它会增加一点等待，所以时长应合理，不能用很长延迟让用户怀疑页面卡住。',
 '本例输入立即更新，150ms后才读取。清理既要clearTimeout撤销尚未发出的工作，也要取消已经发出的旧请求，两者缺一可能留下多余工作。',
 '输入与结果是不同节奏，不能把输入框本身也延迟更新。查询值需要正确编码，避免用户内容破坏URL结构。',
 '防抖不等于所有竞争问题都消失，已发请求仍可能有不同完成顺序。复杂情况可结合请求身份、取消或框架的数据读取工具。',
 '快速输入几次再停止，观察请求次数和最后结果。不是只看屏幕最后碰巧正确，还应核对中间没有为每个字符都发送不必要请求。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [query,setQuery]=useState("React"),[text,setText]=useState("等待输入稳定");useEffect(()=>{const c=new AbortController();const id=setTimeout(()=>{fetch("/api/lesson?topic="+encodeURIComponent(query),{signal:c.signal}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(x=>{if(!x||typeof x!=="object"||Array.isArray(x)||typeof x.title!=="string")throw Error("课程数据格式不符");setText(x.title);}).catch(e=>{if(e.name!=="AbortError")setText(e.message);});},150);return()=>{clearTimeout(id);c.abort();};},[query]);return <main><label>搜索<input value={query} onChange={e=>setQuery(e.target.value)}/></label><p>{text}</p></main>;}','输入即时变化，停止150ms后才请求，旧定时器与请求可清理。',
 [['防抖','连续变化稳定一段时间后执行。'],['定时器清理','撤销尚未发送的工作。'],['encodeURIComponent','编码动态查询值。']],
 ['防抖输入应把输入框显示也一起延迟吗？','不应，输入反馈应即时','必须延迟每个字符','只要动画足够多就行','输入响应与结果工作可分开调度。'],
 ['把防抖时长改为250ms。','},150)','},250)','输入仍即时，读取在稳定250ms后开始。'],
 ['修复旧定时器和请求都没有清理。','return()=>{clearTimeout(id);c.abort();}','return()=>{}'],
 ['做书籍关键词输入，停止200ms后请求本地课程接口作为搜索实验，清理计时器与请求。','import {useEffect,useState} from "react";\nexport default function App(){const [q,setQ]=useState("星图"),[text,setText]=useState("等待");useEffect(()=>{const c=new AbortController();const id=setTimeout(()=>fetch("/api/lesson?topic="+encodeURIComponent(q),{signal:c.signal}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(x=>{if(!x||typeof x!=="object"||Array.isArray(x)||typeof x.title!=="string")throw Error("课程数据格式不符");setText(x.title);}).catch(e=>{if(e.name!=="AbortError")setText(e.message);}),200);return()=>{clearTimeout(id);c.abort();};},[q]);return <main><label>实验关键词<input value={q} onChange={e=>setQ(e.target.value)}/></label><p>{text}</p></main>;}','输入与延后结果节奏明确，实验接口不冒充真实书库检索。']),
 r(45,'加载、空结果与重试','给失败可恢复的下一步，不把所有状态都显示成空白。',[
 '读取中、读取失败、成功但为空、成功且有内容是不同状态。把它们都用一个空数组表达，用户无法知道该等待、重试还是添加数据。',
 '下面本地接口支持正常、空列表与HTTP失败，状态对象把当前阶段说清。重试计数改变Effect依赖，显式重新发起同一模式读取。',
 '失败后重复尝试不保证服务会恢复，因此重试按钮不能承诺下一次一定成功。用户也可切回正常练习模式，观察恢复过程。',
 '重试时清理上一轮请求，并显示当前处理中，避免旧结果残留被误认为新请求成功。数据结构也要检查是不是预期数组。',
 '逐项测试三种模式，记录提示和请求次数。明确下一步比再添一段泛泛安慰文字更有帮助。'
 ],'import {useEffect,useState} from "react";\nexport default function App(){const [mode,setMode]=useState("ok"),[attempt,setAttempt]=useState(0),[state,setState]=useState({status:"loading",items:[]});useEffect(()=>{const c=new AbortController();setState({status:"loading",items:[]});fetch("/api/lessons?mode="+mode,{signal:c.signal}).then(r=>{if(!r.ok)throw Error("失败");return r.json();}).then(x=>{if(!Array.isArray(x.items))throw Error("格式");setState({status:"success",items:x.items});}).catch(e=>{if(e.name!=="AbortError")setState({status:"error",items:[]});});return()=>c.abort();},[mode,attempt]);return <main><label htmlFor="mode">模式</label><select id="mode" value={mode} onChange={e=>setMode(e.target.value)}><option value="ok">正常</option><option value="empty">空</option><option value="http-error">失败</option></select><button onClick={()=>setAttempt(n=>n+1)}>重试</button>{state.status==="loading"?<p>读取中</p>:state.status==="error"?<p>读取失败，可重试</p>:state.items.length===0?<p>没有课程</p>:<ul>{state.items.map(x=><li key={x.id}>{x.title}</li>)}</ul>}</main>;}','正常有清单、空有说明、失败可见且能重新请求。',
 [['请求阶段','加载、失败和成功分开表达。'],['空结果','成功返回但没有数据。'],['重试','重新尝试，不保证外部条件已经恢复。']],
 ['空数组能同时准确代表读取中和失败吗？','不能，阶段需要另外表达','能，用户会自动明白','只要按钮够大就能','不同状态对应不同的下一步。'],
 ['默认打开空结果模式。','useState("ok")','useState("empty")','读取完成后明确显示没有课程，而不是一直加载。'],
 ['修复空结果条件反了。','state.items.length===0?','state.items.length>0?'],
 ['做读取列表与重新读取按钮，明确加载/失败/空/有内容，使用本地/api/lessons。','import {useEffect,useState} from "react";\nexport default function App(){const [run,setRun]=useState(0),[data,setData]=useState(null),[error,setError]=useState("");useEffect(()=>{const c=new AbortController();setData(null);setError("");fetch("/api/lessons",{signal:c.signal}).then(r=>{if(!r.ok)throw Error("读取失败");return r.json();}).then(x=>{if(!Array.isArray(x.items))throw Error("格式错误");setData(x.items);}).catch(e=>{if(e.name!=="AbortError")setError(e.message);});return()=>c.abort();},[run]);return <main><button onClick={()=>setRun(n=>n+1)}>重新读取</button>{error?<p>{error}</p>:data===null?<p>加载中</p>:data.length===0?<p>暂无内容</p>:<ul>{data.map(x=><li key={x.id}>{x.title}</li>)}</ul>}</main>;}','状态含义明确，重试会真正重新发起本地HTTP。']),
 r(46,'提交中的锁与重复操作','即时挡住重复动作，同时理解服务端幂等仍然必要。',[
 '提交按钮禁用有助于减少重复点击，但业务还应考虑同一时刻多次调用和请求重试。state更新的调度与ref即时变化不是同一个保证。',
 '下面用ref锁在处理器开始就挡住重复入口，用pending驱动按钮反馈。finally释放锁，失败也能恢复下一次操作，不能永远卡在处理中。',
 '本地/api/save只返回模拟确认，不持久保存学生数据。成功文字明确是实验确认，不把一次JSON响应夸大成完整账号系统。',
 '真实写操作需要服务端权限、校验和幂等键等设计，客户端锁不是唯一防线。用户关闭页面也不代表服务端事务已撤销。',
 '连续快速点击，核对请求次数和按钮恢复。再模拟失败后重试，验证错误路径也能解锁。'
 ],'import {useRef,useState} from "react";\nexport default function App(){const lock=useRef(false);const [pending,setPending]=useState(false),[message,setMessage]=useState("等待实验提交");async function save(){if(lock.current)return;lock.current=true;setPending(true);try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal:"完成示例"})});if(!r.ok)throw Error("实验提交失败");setMessage("模拟接口已确认");}catch(e){setMessage(e.message);}finally{lock.current=false;setPending(false);}}return <main><button disabled={pending} onClick={save}>{pending?"处理中":"实验提交"}</button><p role="status">{message}</p></main>;}','提交中禁用，响应后恢复，反馈明确只是模拟接口确认。',
 [['即时锁','ref在本次动作入口立即生效。'],['finally','无论成功失败都执行必要恢复。'],['幂等边界','客户端防重复不替代服务端保证。']],
 ['客户端禁用按钮就能完全代替服务端幂等吗？','不能','能，所有请求都来自这个按钮','只要按钮变灰就能','其他入口、重试和恶意请求仍存在。'],
 ['将请求体目标改为“完成读书练习”。','goal:"完成示例"','goal:"完成读书练习"','模拟接口收到新目标，锁与反馈逻辑不变。'],
 ['修复成功或失败后pending一直不恢复。','setPending(false);','setPending(true);'],
 ['为模拟读书提交做pending反馈与ref防重复，POST书名到/api/save，成功写明实验确认。','import {useRef,useState} from "react";\nexport default function App(){const lock=useRef(false);const [busy,setBusy]=useState(false),[text,setText]=useState("待提交");async function submit(){if(lock.current)return;lock.current=true;setBusy(true);try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({book:"星图"})});if(!r.ok)throw Error("失败");setText("书籍实验已确认");}catch{setText("实验失败，可重试");}finally{lock.current=false;setBusy(false);}}return <main><button disabled={busy} onClick={submit}>{busy?"处理中":"提交书籍实验"}</button><p>{text}</p></main>;}','忙碌状态可恢复，模拟提交不冒充生产保存。'])
 ]],
 ['Reducer与Context的共享尺度',[
 r(11,'Reducer：集中表达状态转移','用动作描述发生了什么，让更新规则保持纯粹。',[
 '状态变化路径多时，可以把规则集中到reducer。它接收旧状态和动作，返回下一状态，不负责发请求、显示弹窗或修改外部变量。',
 'dispatch传的是发生了什么，不是直接操作DOM的指令。动作名和数据应有明确约定，复杂项目也要处理未知或不合法动作的策略。',
 '下面add增加计数、reset归零，更新逻辑在组件外可单独推导。App只负责显示和触发动作，避免多个按钮各写一份不同公式。',
 'useReducer不会自动提供深复制、服务端同步或永久存储。对象与数组的不可变原则仍然适用，纯计算边界也没有消失。',
 '按增加、增加、重置、增加的顺序检查结果。流程越多，越应先把状态转移讲成可以手算的小表。'
 ],'import {useReducer} from "react";\nexport function reducer(n,action){if(action.type==="add")return n+1;if(action.type==="reset")return 0;return n;}\nexport default function App(){const [count,dispatch]=useReducer(reducer,0);return <main><p>{count}</p><button onClick={()=>dispatch({type:"add"})}>增加</button><button onClick={()=>dispatch({type:"reset"})}>重置</button></main>;}','增加累计，重置回0，未知动作按本例约定保留旧值。',
 [['reducer','旧状态加动作得到下一状态。'],['dispatch','提交动作给状态更新规则。'],['纯更新','不在reducer中进行外部副作用。']],
 ['reducer里适合顺便提交服务器记录吗？','不适合，更新规则应保持纯粹','适合，重复调用也没关系','只要请求免费就适合','副作用应放在合适的事件或同步流程。'],
 ['把增加动作改为每次加2。','return n+1','return n+2','每次增加2，重置仍为0。'],
 ['修复重置动作返回1的问题。','return 0','return 1'],
 ['写页数reducer，read加3、clear归零，两个按钮触发明确动作。','import {useReducer} from "react";\nexport function reducer(n,a){if(a.type==="read")return n+3;if(a.type==="clear")return 0;return n;}\nexport default function App(){const [pages,dispatch]=useReducer(reducer,0);return <main><p>{pages}页</p><button onClick={()=>dispatch({type:"read"})}>读3页</button><button onClick={()=>dispatch({type:"clear"})}>清空页数</button></main>;}','动作与状态规则分离，可独立手算和测试。']),
 r(47,'动作数据与边界规则','把合法变化写在一个地方，边界也可重复验证。',[
 'reducer可以处理对象状态，动作附带本次变化所需数据。不要让不同按钮各自决定不同的下界和合并方式。',
 '下面分钟数不能为负，decrease动作在零处保持零。边界属于规则本身，按钮是否禁用可以改善体验，但不是唯一保证。',
 '下一状态保留name字段，更新对象仍需不可变。函数返回值可以直接用旧状态和动作测试，不依赖浏览器截图。',
 '未知动作在本例保留原状态，这是明确选择；其他系统可采用不同策略，但不要默默产生undefined让界面随后崩溃。',
 '先减、再加、再减两次，检查零边界和姓名。测试应覆盖反方向操作，不能只看增加那条成功路径。'
 ],'import {useReducer} from "react";\nexport function reducer(s,a){if(a.type==="increase")return {...s,minutes:s.minutes+5};if(a.type==="decrease")return {...s,minutes:Math.max(0,s.minutes-5)};return s;}\nexport default function App(){const [s,dispatch]=useReducer(reducer,{name:"阿宁",minutes:0});return <main><h1>{s.name}</h1><p>{s.minutes}分钟</p><button onClick={()=>dispatch({type:"increase"})}>增加5</button><button onClick={()=>dispatch({type:"decrease"})}>减少5</button></main>;}','分钟不会低于0，姓名保持，动作规则可独立测试。',
 [['动作类型','明确发生的业务变化。'],['边界规则','不只依赖按钮外观保护。'],['规则测试','直接传旧状态和动作验证下一状态。']],
 ['分钟不低于0的规则只放在按钮disabled就足够吗？','不够，状态转移也应守住约定','足够，任何调用都来自按钮','只看字体颜色','规则需要覆盖其他入口和直接调用。'],
 ['把增减步长同时改为10，并同步按钮文字。','5','10','增减10，零下界和姓名保持。'],
 ['修复减少后可变负数。','Math.max(0,s.minutes-5)','s.minutes-5'],
 ['为书籍页数写规则：read加2、undo减2但不低于0，保留书名。','import {useReducer} from "react";\nexport function reducer(s,a){if(a.type==="read")return {...s,pages:s.pages+2};if(a.type==="undo")return {...s,pages:Math.max(0,s.pages-2)};return s;}\nexport default function App(){const [s,d]=useReducer(reducer,{title:"星图",pages:0});return <main><h1>{s.title}</h1><p>{s.pages}页</p><button onClick={()=>d({type:"read"})}>读2页</button><button onClick={()=>d({type:"undo"})}>撤回2页</button></main>;}','正反路径都守住页数边界。']),
 r(48,'Context的读取与提供范围','让后代读取最近提供者，不把它误当永久全局变量。',[
 'Context适合跨层共享某类事实，例如主题或当前项目。组件读取的是上方最近匹配提供者的值，不是整台电脑唯一的一份永久变量。',
 'createContext放在模块层，useContext在组件顶层读取。React19可以直接把Context作为提供者元素使用，当前配套工程使用相应版本。',
 '下面主题在App保存，Viewer从最近Theme读取，按钮更新拥有者。Context本身不负责决定怎样修改，也不建立账号或持久化。',
 '提供范围应按真实共享需求决定。把每个输入字符都放到巨大Context，可能扩大更新影响，不能以为用了Context就自动更快。',
 '点击切换，检查后代跟随；把提供者移除再观察默认值含义。清楚范围后再处理多个主题区域，不随意共享所有字段。'
 ],'import {createContext,useContext,useState} from "react";\nconst Theme=createContext("light");\nfunction Viewer(){const theme=useContext(Theme);return <p>主题:{theme}</p>;}\nexport default function App(){const [theme,setTheme]=useState("light");return <Theme value={theme}><Viewer/><button onClick={()=>setTheme(x=>x==="light"?"dark":"light")}>切主题</button></Theme>;}','后代读取当前提供主题，切换后从light到dark。',
 [['提供者范围','后代读取最近同类Context值。'],['useContext','订阅并读取相应上下文。'],['默认值','没有对应提供者时的回退，不是自动状态更新。']],
 ['Context会自动把数据保存到云端吗？','不会','会，只要名字叫User','会自动加密所有字段','共享读取与持久化是不同职责。'],
 ['让初始主题是dark。','useState("light")','useState("dark")','后代初始dark，按钮仍可切回light。'],
 ['修复提供者写死light、无视当前状态。','<Theme value={theme}>','<Theme value="light">'],
 ['用Context共享当前书名，App切星图/海边，远处Reader读取最近提供的值。','import {createContext,useContext,useState} from "react";\nconst Book=createContext("未选书");\nfunction Reader(){return <p>阅读:{useContext(Book)}</p>;}\nexport default function App(){const [book,setBook]=useState("星图");return <Book value={book}><Reader/><button onClick={()=>setBook(x=>x==="星图"?"海边":"星图")}>换书</button></Book>;}','共享范围明确，后代不另存第二份书名。']),
 r(49,'分离状态与动作的上下文','把需要读事实和只发动作的接口说清。',[
 '共享状态与共享dispatch不是同一用途。一个组件只需要发动作，不一定需要读取整份记录，可以把两个Context分别表达。',
 '拆开并不保证所有组件永不渲染，父组件更新、props和自身状态仍有影响。这里先强调接口职责，不把它包装成无需测量的性能魔法。',
 '下面Summary读计数，Add读dispatch，App用reducer持有事实。动作组件不需要知道当前总数怎样存储。',
 '真正复杂状态还应限制提供范围，避免一个Context塞入所有页面的可变对象。简单两层props足够时也可以继续用props。',
 '点击并观察摘要，再检查组件代码各自依赖什么。依赖更明确，比一开始就安装多套状态管理库更有帮助。'
 ],'import {createContext,useContext,useReducer} from "react";\nconst Count=createContext(0),Dispatch=createContext(()=>{});\nfunction Summary(){return <p>共{useContext(Count)}课</p>;}\nfunction Add(){const dispatch=useContext(Dispatch);return <button onClick={()=>dispatch({type:"add"})}>新增</button>;}\nexport default function App(){const [count,dispatch]=useReducer((n,a)=>a.type==="add"?n+1:n,0);return <Count value={count}><Dispatch value={dispatch}><Summary/><Add/></Dispatch></Count>;}','读状态与发动作各有接口，新增后摘要更新。',
 [['状态Context','提供需要显示的事实。'],['动作Context','提供修改意图入口。'],['更新范围','性能仍需结合完整组件树测量。']],
 ['拆两个Context能保证所有子组件永远不重渲染吗？','不能，仍有其他更新来源','能，这是绝对保证','只要名字不同就能','职责拆分不等于万能性能保证。'],
 ['把初始计数改为2。','n,0)','n,2)','初始共2课，新增后3课。'],
 ['修复动作类型名不符合reducer约定。','type:"add"','type:"append"'],
 ['用两个Context分别提供阅读页数与增加动作，摘要和按钮分别读取对应接口。','import {createContext,useContext,useReducer} from "react";\nconst Pages=createContext(0),Dispatch=createContext(()=>{});\nfunction Total(){return <p>{useContext(Pages)}页</p>;}\nfunction Read(){const d=useContext(Dispatch);return <button onClick={()=>d({type:"read"})}>读3页</button>;}\nexport default function App(){const [pages,d]=useReducer((n,a)=>a.type==="read"?n+3:n,0);return <Pages value={pages}><Dispatch value={d}><Total/><Read/></Dispatch></Pages>;}','两个接口各自明确，更新规则仍集中。']),
 r(50,'Reducer与Context组合的小应用','把状态、动作和读取组件串成可追踪的数据流。',[
 '当多个区域都要读课程并触发动作，可以由一个提供者组合reducer与Context。先画出谁拥有事实、谁读取、谁提出动作。',
 '下面记录清单和完成统计共享一个集合，toggle动作按id创建下一状态。统计从记录推导，不另存一个容易忘记更新的数字。',
 'Reader不直接改Context对象，而是dispatch明确动作。Context让动作跨层可达，纯reducer负责真实规则，两者分工仍然存在。',
 '这是本页内存应用，不具备账号持久化与后端权限。扩大系统之前还需定义数据加载、错误与服务端契约。',
 '交替切换不同课程，核对摘要和每行状态。把一次动作从按钮追到规则再回到显示，能帮助定位复杂页面的错误。'
 ],'import {createContext,useContext,useReducer} from "react";\nconst State=createContext([]),Dispatch=createContext(()=>{});\nexport function reducer(items,a){return a.type==="toggle"?items.map(x=>x.id===a.id?{...x,done:!x.done}:x):items;}\nfunction Reader(){const items=useContext(State),d=useContext(Dispatch);return <main><p>完成{items.filter(x=>x.done).length}</p>{items.map(x=><button key={x.id} onClick={()=>d({type:"toggle",id:x.id})}>{x.name}:{x.done?"完成":"待学"}</button>)}</main>;}\nexport default function App(){const [items,d]=useReducer(reducer,[{id:1,name:"HTML",done:false},{id:2,name:"CSS",done:false}]);return <State value={items}><Dispatch value={d}><Reader/></Dispatch></State>;}','多个区域从同一清单读取，按id更新并正确统计。',
 [['组合提供者','共享范围集中但职责仍分离。'],['动作路径','按钮到dispatch到reducer再到显示。'],['派生统计','从同一集合计算完成数。']],
 ['Reader想改变完成状态，应怎样做？','发送带id的toggle动作','直接改Context里的对象','只改按钮颜色','共享事实仍通过约定更新入口改变。'],
 ['让CSS初始完成。','name:"CSS",done:false','name:"CSS",done:true','初始完成1，后续独立切换统计正确。'],
 ['修复reducer更新了所有非目标记录。','x.id===a.id?','x.id!==a.id?'],
 ['用Reducer和Context做两本书的收藏清单，统计收藏数，动作按书籍id切换。','import {createContext,useContext,useReducer} from "react";\nconst Books=createContext([]),Actions=createContext(()=>{});\nfunction reducer(s,a){return a.type==="save"?s.map(b=>b.id===a.id?{...b,saved:!b.saved}:b):s;}\nfunction Shelf(){const books=useContext(Books),d=useContext(Actions);return <main><p>收藏{books.filter(b=>b.saved).length}本</p>{books.map(b=><button key={b.id} onClick={()=>d({type:"save",id:b.id})}>{b.name}:{b.saved?"已收藏":"未收藏"}</button>)}</main>;}\nexport default function App(){const [s,d]=useReducer(reducer,[{id:1,name:"星图",saved:false},{id:2,name:"海边",saved:false}]);return <Books value={s}><Actions value={d}><Shelf/></Actions></Books>;}','事实、动作和派生数量组成清楚闭环。'])
 ]],
 ['自定义Hook与性能边界',[
 r(12,'综合与自定义Hook：复用状态逻辑','让多个组件复用做法，但保留各自的状态。',[
 '自定义Hook以use开头，把有实际复用需要的状态逻辑整理成函数。它不是全局单例，每次调用通常都有自己的一份状态。',
 '下面usePractice接收初值并返回count和add，两块Practice分别调用，因此A增加不影响B。共享的是做法，不是自动共享所有数据。',
 'Hook接口应描述用途而不是包装每一行代码。只有一次简单使用不必急着抽象，先确认重复与职责，再决定整理范围。',
 'Hook内部仍要遵守常规Hook规则，Effect也需正确清理。抽进一个函数不会自动解决依赖、竞争与对象引用问题。',
 '分别给两块点击不同次数，核对独立性。能说清逻辑复用与状态共享差别，才算真正掌握这个组合。'
 ],'import {useState} from "react";\nfunction usePractice(initial){const [count,setCount]=useState(initial);return {count,add:()=>setCount(n=>n+1)};}\nfunction Practice({name}){const p=usePractice(0);return <button onClick={p.add}>{name}:{p.count}</button>;}\nexport default function App(){return <main><h1>练习记录</h1><Practice name="A"/><Practice name="B"/></main>;}','A/B复用Hook但计数独立，各自从0开始。',
 [['自定义Hook','按用途复用状态逻辑。'],['独立调用','共享实现不等于共享同一状态。'],['接口尺度','先有实际复用再抽取。']],
 ['A/B都用同一自定义Hook，就一定共享count吗？','不一定，通常各自一份','一定是全局同一个','只要名字use开头就同步','Hook复用逻辑，状态身份仍依组件调用。'],
 ['让两块初始都从3开始。','usePractice(0)','usePractice(3)','A/B初始3，后续仍独立。'],
 ['修复add把计数固定为1。','setCount(n=>n+1)','setCount(1)'],
 ['自定义usePages每次增加2页，两本书分别调用，初值为0。','import {useState} from "react";\nfunction usePages(initial){const [pages,setPages]=useState(initial);return {pages,read:()=>setPages(n=>n+2)};}\nfunction Book({title}){const p=usePages(0);return <button onClick={p.read}>{title}:{p.pages}页</button>;}\nexport default function App(){return <main><Book title="星图"/><Book title="海边"/></main>;}','逻辑复用且每本书页数独立。']),
 r(51,'常规Hook的调用顺序','保持顶层调用，不在条件分支中随机改变Hook数量。',[
 'useState、useEffect等常规Hook需要在组件或自定义Hook顶层按稳定顺序调用。React依赖对应调用位置关联状态，不是靠变量名字猜哪一份。',
 '不能把某个Hook移到可能提前return的分支后面。条件变化时Hook数量或顺序不同，会出现状态错配或运行错误。',
 '下面先声明显示状态与计数，再根据visible返回不同界面。隐藏时组件实例仍存在，因此再次显示会保留计数。',
 '需要条件处理时，可以把条件放进Effect内部，或按职责拆一个组件。React的use等特殊API另有规则，不能反过来套到所有常规Hook。',
 '增加一次、隐藏、再显示，核对计数保留。把调用顺序画出来，比看到报错后随意挪动Hook更可靠。'
 ],'import {useState} from "react";\nexport default function App(){const [visible,setVisible]=useState(true);const [n,setN]=useState(0);if(!visible)return <button onClick={()=>setVisible(true)}>显示</button>;return <main><p>{n}</p><button onClick={()=>setN(x=>x+1)}>增加</button><button onClick={()=>setVisible(false)}>隐藏</button></main>;}','隐藏再显示不破坏Hook顺序，计数保留。',
 [['稳定顺序','每次渲染保持对应常规Hook位置。'],['提前返回','Hook不要放在可能跳过的分支后。'],['组件与Hook','常规Hook调用必须处于合适函数。']],
 ['条件不满足就跳过某个useState，可靠吗？','不可靠，会改变调用顺序','可靠，变量名会自动对上','只要页面短就可靠','稳定顺序是常规Hook的核心约定。'],
 ['把初始计数改为5。','const [n,setN]=useState(0)','const [n,setN]=useState(5)','隐藏再显示后仍保留当前计数。'],
 ['修复提前return后才调用第二个Hook。','const [n,setN]=useState(0);if(!visible)return <button onClick={()=>setVisible(true)}>显示</button>;','if(!visible)return <button onClick={()=>setVisible(true)}>显示</button>;const [n,setN]=useState(0);'],
 ['常规Hook先声明，做隐藏/显示的页数组件，隐藏期间保留已增加的页数。','import {useState} from "react";\nexport default function App(){const [show,setShow]=useState(true),[pages,setPages]=useState(0);if(!show)return <button onClick={()=>setShow(true)}>显示阅读</button>;return <main><p>{pages}页</p><button onClick={()=>setPages(n=>n+2)}>读2页</button><button onClick={()=>setShow(false)}>隐藏阅读</button></main>;}','Hook数量稳定，局部返回空或简化界面不自动重置实例。']),
 r(52,'useMemo与测量后的缓存','缓存派生计算，不把它当永久事实或正确性保证。',[
 'useMemo按依赖缓存计算结果，适合经过测量确有成本的派生工作。廉价的三条记录筛选通常不需要它，本例只是用小数据理解接口。',
 '计算函数仍应纯粹，不能顺手提交请求或修改原记录。缓存可能受开发检查等影响，业务正确性不应依赖它一定只算一次。',
 '下面query改变时重新筛选，不相关计数改变时依赖未变。若依赖写空，搜索结果可能停在初始条件。',
 '对象和函数依赖如果每次新建，也可能让缓存失效。先减少无意义重建，再按实际耗时判断，不用到处加memo制造复杂性。',
 '输入CSS后点不相关计数，再切HTML，检查筛选一直正确。性能讨论不能牺牲真实数据一致性。'
 ],'import {useMemo,useState} from "react";\nconst courses=["HTML","CSS","React"];\nexport default function App(){const [query,setQuery]=useState(""),[n,setN]=useState(0);const found=useMemo(()=>courses.filter(x=>x.toLowerCase().includes(query.toLowerCase())),[query]);return <main><label>查询<input value={query} onChange={e=>setQuery(e.target.value)}/></label><button onClick={()=>setN(x=>x+1)}>其他:{n}</button><ul>{found.map(x=><li key={x}>{x}</li>)}</ul></main>;}','搜索随query更新，其他状态不改变筛选事实。',
 [['useMemo','按依赖缓存纯计算结果。'],['依赖','体现计算真正读取的响应式输入。'],['测量','先确认成本，再考虑优化收益。']],
 ['业务正确性应该依赖memo永远只执行一次吗？','不应该','应该，缓存就是数据库','只要数组很小就应该','缓存是优化手段，不是永久状态保证。'],
 ['默认查询CSS。','useState("")','useState("CSS")','初始只显示CSS，后续查询仍可更改。'],
 ['修复遗漏query依赖导致筛选停在旧条件。',',[query])',',[])'],
 ['按输入筛选三本书，使用正确依赖的memo，并明确小数据只是接口演示。','import {useMemo,useState} from "react";\nconst books=["星图","海边","远山"];\nexport default function App(){const [q,setQ]=useState("");const found=useMemo(()=>books.filter(b=>b.includes(q)),[q]);return <main><label>书名<input value={q} onChange={e=>setQ(e.target.value)}/></label><ul>{found.map(b=><li key={b}>{b}</li>)}</ul><p>小数据用于理解缓存接口。</p></main>;}','依赖与输入对应，不以缓存替代必要状态。']),
 r(53,'useCallback、memo与闭包','稳定函数身份时仍保留正确的状态更新。',[
 'useCallback缓存函数引用，memo可让某些组件在相关输入未变时跳过工作。它们都不是保证组件永不重新渲染的开关。',
 '函数捕获哪些值仍要理解闭包。空依赖的回调如果读取旧count再加一，可能永远围绕初始快照更新，引用稳定不代表逻辑正确。',
 '下面回调用函数式setter，不需要读取count，按钮作为memo子组件接收稳定onAdd。另一输入的变化与计数动作分别处理。',
 '上下文、自身状态与框架优化等仍会影响渲染。真实项目先用工具测量，再决定缓存，不能为每个三行函数都增加依赖维护成本。',
 '连续点三次应显示3，再编辑备注后继续点。若只能变1，先查闭包与依赖，而不是继续给更多组件套memo。'
 ],'import {memo,useCallback,useState} from "react";\nconst Add=memo(function Add({onAdd}){return <button onClick={onAdd}>增加</button>;});\nexport default function App(){const [count,setCount]=useState(0),[note,setNote]=useState("");const add=useCallback(()=>setCount(n=>n+1),[]);return <main><p>{count}</p><Add onAdd={add}/><label>备注<input value={note} onChange={e=>setNote(e.target.value)}/></label></main>;}','多次点击持续累计，编辑备注不破坏计数逻辑。',
 [['useCallback','按依赖保留函数引用。'],['memo','可能跳过部分输入未变的渲染工作。'],['闭包正确性','稳定引用仍需正确读取和更新状态。']],
 ['回调引用稳定就一定不会读到旧快照吗？','不一定','一定，自动补依赖','只要函数名短就一定','函数身份与闭包内容是不同问题。'],
 ['把每次增加改为2。','n=>n+1','n=>n+2','连续三次得到6。'],
 ['修复空依赖回调读取初始count的问题。','setCount(n=>n+1)','setCount(count+1)'],
 ['做memo读页按钮，稳定回调按前值加3，连续操作能累计。','import {memo,useCallback,useState} from "react";\nconst Read=memo(function Read({onRead}){return <button onClick={onRead}>读3页</button>;});\nexport default function App(){const [pages,setPages]=useState(0);const read=useCallback(()=>setPages(n=>n+3),[]);return <main><p>{pages}页</p><Read onRead={read}/></main>;}','稳定回调不依赖旧页数快照，重复点击持续累计。']),
 r(54,'Transition与更新优先级','让非紧急界面工作可让路，不把它误当网络延迟器。',[
 'useTransition可以把某些状态更新标成非紧急，让更重要的输入与交互先得到响应。它不是让CPU计算自动去另一个线程，也不是减少HTTP次数。',
 '受控输入本身应即时更新，不能把它的value更新整个延后。适合延后的通常是较重的结果区域或视图切换。',
 '下面用按钮切换概要与细节，startTransition包住视图状态变化。例子很小，pending可能短到看不明显，不应人为编造一段真实进度。',
 '异步Action还有相应状态与错误处理，后面单独学习。此处先观察同步状态调度，不把一次界面切换说成已完成服务器任务。',
 '快速切换视图仍应最终显示最新选择。先保证正确性，再在真实重任务下测量调度是否改善体验。'
 ],'import {useState,useTransition} from "react";\nexport default function App(){const [view,setView]=useState("summary");const [pending,startTransition]=useTransition();function choose(v){startTransition(()=>setView(v));}return <main><button onClick={()=>choose("summary")}>概要</button><button onClick={()=>choose("detail")}>细节</button><p>{pending?"正在切换":"当前视图"}</p><section>{view==="summary"?"先看整体目标":"逐项检查输入、过程与结果"}</section></main>;}','可切概要/细节，pending只是调度状态，不代表网络完成百分比。',
 [['Transition','给部分状态更新较低紧急度。'],['输入优先','受控输入应保持即时。'],['pending','当前相关更新尚待完成，不是固定时长动画。']],
 ['Transition会自动把搜索请求变成防抖吗？','不会','会自动只发最后一次HTTP','会把全部代码送GPU','调度更新与请求控制是不同机制。'],
 ['默认从细节视图开始。','useState("summary")','useState("detail")','初始细节，按钮仍能切回概要。'],
 ['修复细节按钮仍选择概要的问题。','choose("detail")','choose("summary")'],
 ['做简介/实践两视图，用Transition更新当前视图，反馈只描述切换状态。','import {useState,useTransition} from "react";\nexport default function App(){const [tab,setTab]=useState("intro");const [pending,start]=useTransition();return <main><button onClick={()=>start(()=>setTab("intro"))}>简介</button><button onClick={()=>start(()=>setTab("practice"))}>实践</button><p>{pending?"切换中":"可继续操作"}</p><section>{tab==="intro"?"理解一个知识点":"动手验证一个变化"}</section></main>;}','视图选择正确，未虚构网络请求或生成进度。']),
 r(55,'DeferredValue与可延后结果','让输入保持即时，较重结果可以稍后跟上。',[
 'useDeferredValue提供可延后的值，适合结果区域较重时仍让输入迅速响应。它不会按固定毫秒计时，也不等于防抖或请求取消。',
 '下面输入用query，清单用deferred。两者暂不同时可以轻微提示旧结果，但结果最终仍需对应最新查询。',
 '小清单通常很快，可能看不到明显延后，这是正常现象。不能为了展示Hook就故意让教材计算卡住几秒。',
 '如果用deferred发请求，仍要处理HTTP数量、缓存和竞争。调度机制没有代替网络数据层。',
 '快速输入再停止，确认输入不丢字、清单最终一致。性能优化应通过真实任务验证，而不是只看是否写了一个高级Hook。'
 ],'import {useDeferredValue,useState} from "react";\nconst items=["HTML","CSS","React"];\nexport default function App(){const [query,setQuery]=useState("");const deferred=useDeferredValue(query);const found=items.filter(x=>x.toLowerCase().includes(deferred.toLowerCase()));return <main><label>查询<input value={query} onChange={e=>setQuery(e.target.value)}/></label><ul aria-busy={query!==deferred}>{found.map(x=><li key={x}>{x}</li>)}</ul></main>;}','输入即时更新，清单最终按最新查询显示。',
 [['useDeferredValue','提供可延后参与渲染的值。'],['非固定延迟','没有约定一个毫秒防抖时钟。'],['最终一致','结果需要最终对应最新用户输入。']],
 ['DeferredValue能保证150ms内只发一次请求吗？','不能，它不是防抖计时器','能，固定就是150ms','只要列表少就能','渲染调度与网络发送策略分开设计。'],
 ['默认查询React。','useState("")','useState("React")','初始React，后续输入仍即时变化。'],
 ['修复结果一直用空文字筛选、无视延后值。','includes(deferred.toLowerCase())','includes("")'],
 ['为三本书做即时输入和可延后的筛选值，清单最终跟随最新书名。','import {useDeferredValue,useState} from "react";\nconst books=["星图","海边","远山"];\nexport default function App(){const [q,setQ]=useState("");const value=useDeferredValue(q);return <main><label>书名<input value={q} onChange={e=>setQ(e.target.value)}/></label><ul aria-busy={q!==value}>{books.filter(b=>b.includes(value)).map(b=><li key={b}>{b}</li>)}</ul></main>;}','输入与结果分开调度，未声称自动减少请求。'])
 ]],
 ['React19表单与扩展能力',[
 r(56,'useActionState与异步表单动作','把结果和处理中状态交给明确的Action流程。',[
 'React19的useActionState把一次动作产生的状态、动作入口和pending联系起来。动作函数先接收前一次状态，再接收本次表单等载荷，不要把参数位置读反。',
 '下面form的action接收这个入口，FormData字段来自name。空目标直接返回可理解提示，有效目标才调用本地模拟接口。',
 'pending表示相关动作尚待完成，不是固定动画秒数。提交按钮据此禁用，成功反馈说明只是实验确认，没有持久化学生数据。',
 '客户端Action不自动成为服务器函数，服务端权限和校验也不会凭Hook产生。真正Server Function需要支持的框架与部署环境。',
 '先空提交，再填写目标，观察处理中与最终结果。失败时仍应可继续，不让用户只能刷新页面。'
 ],'import {useActionState} from "react";\nasync function save(previous,data){const goal=String(data.get("goal")||"").trim();if(!goal)return {text:"请填写目标"};try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal})});return {text:r.ok?"实验已确认:"+goal:"模拟接口失败"};}catch{return {text:"实验请求失败，可重试"};}}\nexport default function App(){const [state,action,pending]=useActionState(save,{text:"待提交"});return <form action={action}><label>目标<input name="goal"/></label><button disabled={pending}>{pending?"处理中":"实验确认"}</button><p role="status">{state.text}</p></form>;}','空值提示，提交中禁用，完成显示实验确认及真实输入。',
 [['useActionState','组合动作结果、入口与pending。'],['前一次状态','Action第一个参数，不是FormData。'],['客户端Action','不自动拥有服务端身份与权限。']],
 ['useActionState的动作第一个参数通常是什么？','前一次动作状态','一定是当前点击事件','浏览器窗口宽度','表单载荷在相应后续参数位置。'],
 ['把成功前缀改为“本地接口确认:”。','实验已确认:','本地接口确认:','成功说明更具体，仍不宣称生产保存。'],
 ['修复传给form的是普通状态而非动作入口。','<form action={action}>','<form action={state.text}>'],
 ['用useActionState提交书名到本地模拟接口，空白提示，pending禁用，成功说明书籍实验确认。','import {useActionState} from "react";\nasync function submit(old,data){const book=String(data.get("book")||"").trim();if(!book)return {text:"请输入书名"};try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({book})});return {text:r.ok?"书籍实验确认:"+book:"实验失败"};}catch{return {text:"请求失败"};}}\nexport default function App(){const [s,action,busy]=useActionState(submit,{text:"等待书名"});return <form action={action}><label>书名<input name="book"/></label><button disabled={busy}>{busy?"处理中":"确认书籍"}</button><p>{s.text}</p></form>;}','结果与pending来自同一动作流程，字段读取正确。']),
 r(57,'useFormStatus与后代提交按钮','从真正的父表单读取状态，而非在同组件凭空获取。',[
 'useFormStatus由react-dom提供，读取上方表单的提交状态。按钮组件要实际位于form的后代，不能在产生form的同一个组件里调用就期待读取它。',
 '这使可复用Submit按钮不用层层传pending，但它仍属于具体表单。页面有多个表单时，各自状态不应该意外混在一起。',
 '下面Submit在form内渲染，action等待本地模拟接口，pending期间显示处理中。返回后按钮恢复，状态文案说明实验结果。',
 'Hook不会自动处理所有错误，Action依然要检查HTTP和异常。它也不是永久保存或自动生成验证码服务。',
 '点击后马上观察按钮，再等结果恢复。若pending从不变化，先查组件位置与Action连接，而不是给按钮额外加固定延时。'
 ],'import {useState} from "react";\nimport {useFormStatus} from "react-dom";\nfunction Submit(){const {pending}=useFormStatus();return <button disabled={pending}>{pending?"处理中":"发送实验"}</button>;}\nexport default function App(){const [text,setText]=useState("待发送");async function action(){try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});setText(r.ok?"模拟接口确认":"模拟接口失败");}catch{setText("请求失败");}}return <form action={action}><Submit/><p role="status">{text}</p></form>;}','后代按钮能读取该表单pending，响应后恢复并给出实验反馈。',
 [['useFormStatus','读取上方表单提交状态。'],['后代组件','必须处在对应form内部。'],['Action连接','表单状态需要真实动作流程。']],
 ['在App里先调用Hook再return一个form，就能读取自己创建的form吗？','不能，应让读取组件处于表单后代','一定能','只要组件叫Submit就能','组件树中的实际位置决定读取范围。'],
 ['把发送按钮文案改为“确认练习”。','发送实验','确认练习','pending仍显示处理中，完成后恢复新文案。'],
 ['修复初始阶段按钮反而禁用的条件。','disabled={pending}','disabled={!pending}'],
 ['创建独立Confirm按钮读取父表单状态，Action等待本地模拟接口并反馈，别从外部表单读错状态。','import {useState} from "react";\nimport {useFormStatus} from "react-dom";\nfunction Confirm(){const s=useFormStatus();return <button disabled={s.pending}>{s.pending?"处理中":"确认阅读实验"}</button>;}\nexport default function App(){const [text,setText]=useState("待确认");async function action(){try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});setText(r.ok?"阅读实验已确认":"实验失败");}catch{setText("请求失败");}}return <form action={action}><Confirm/><p>{text}</p></form>;}','读取范围与提交动作明确，失败也能结束pending。']),
 r(58,'useOptimistic与失败回退','临时显示意图，最终仍以真实确认状态为准。',[
 '乐观更新先让用户看到操作意图，但临时显示不等于服务器已经成功。useOptimistic把待定动作中的显示与已确认事实分开。',
 '更新应处于Action或Transition等合适上下文，不能渲染时直接调用。基础事实改变后，乐观结果会按相应动作重新协调。',
 '下面点击支持时临时加一，本地接口成功才真正增加基础数量。勾选模拟失败可观察回退，并出现可理解错误文字。',
 '多次并发、重试和服务端身份仍需系统设计，乐观界面不替代事务与幂等。这个实验不连接真实点赞数据库。',
 '分别测成功和失败，等待请求结束后再核对数字。只看立即出现的加一，会把虚假的完成感当成真实成功。'
 ],'import {useOptimistic,useState} from "react";\nexport default function App(){const [likes,setLikes]=useState(0),[fail,setFail]=useState(false),[error,setError]=useState("");const [optimistic,add]=useOptimistic(likes,(n,d)=>n+d);async function action(){add(1);setError("");try{const r=await fetch("/api/save?mode="+(fail?"http-error":"ok"),{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(!r.ok)throw Error("实验失败，已回退");setLikes(n=>n+1);}catch(e){setError(e.message);}}return <main><label><input type="checkbox" checked={fail} onChange={e=>setFail(e.target.checked)}/>模拟失败</label><form action={action}><button>支持:{optimistic}</button></form><p role="status">{error}</p></main>;}','成功最终加一，失败临时显示结束后回退并有提示。',
 [['乐观值','待定意图的临时显示。'],['基础事实','真实确认后才更新。'],['回退','失败后不保留虚假成功数量。']],
 ['按钮立刻显示+1能证明服务器保存成功吗？','不能，还要等实际确认','能，乐观更新就是成功','只要没有动画就能','临时反馈必须与确认事实区分。'],
 ['默认先开启模拟失败。','useState(false)','useState(true)','可先观察临时变化与失败回退。'],
 ['修复失败分支也错误增加基础事实。','catch(e){setError(e.message);}','catch(e){setLikes(n=>n+1);setError(e.message);}'],
 ['做一次收藏实验，先乐观显示已收藏，本地接口确认后才持久于本页基础状态，失败显示错误。','import {useOptimistic,useState} from "react";\nexport default function App(){const [saved,setSaved]=useState(false),[error,setError]=useState("");const [value,setValue]=useOptimistic(saved);async function action(){setValue(true);try{const r=await fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(!r.ok)throw Error("收藏实验失败");setSaved(true);}catch(e){setError(e.message);}}return <main><form action={action}><button disabled={saved}>{value?"已收藏":"收藏实验"}</button></form><p>{error}</p></main>;}','临时收藏与已确认状态分开，本页状态不冒充账号云同步。']),
 r(59,'useId与可访问字段关联','为重复组件生成关联id，不替代数据记录身份。',[
 '多个相同字段组件一起出现时，固定id容易重复。useId适合生成标签、说明等关联用的身份，使每个实例有自己的字段关系。',
 'label的htmlFor与input的id要对应，补充说明也可用相应id关联。随机字符串并不是唯一思路，框架提供的身份机制还能适配相应渲染过程。',
 '下面两个Field都调用useId，各自标签只聚焦自己的输入。它们的可见名称来自props，关联身份不是靠文字猜。',
 'useId不是列表记录key的替代品，数据已有稳定id时继续用记录身份。不要为了一列数据在循环中随意调用Hook。',
 '分别点击两个标签并输入，检查焦点与值没有混在一起。无障碍关联要看真实DOM行为，不只看字段排得整齐。'
 ],'import {useId} from "react";\nfunction Field({label}){const id=useId();return <div><label htmlFor={id}>{label}</label><input id={id}/></div>;}\nexport default function App(){return <main><h1>独立字段</h1><Field label="学习目标"/><Field label="复习目标"/></main>;}','两个字段id不同，点击各自标签会聚焦对应输入。',
 [['useId','生成适合关联属性的组件身份。'],['htmlFor / id','建立标签和输入的真实关系。'],['列表key','继续来自记录稳定身份，不用此Hook替代。']],
 ['useId最适合作为什么？','标签与输入等可访问关联','每次列表循环的随机key','数据库权限凭证','它与业务记录id用途不同。'],
 ['把第二个字段名称改为“项目目标”。','复习目标','项目目标','名称改变，两个字段仍有独立关联。'],
 ['修复所有标签指向不存在固定id。','htmlFor={id}','htmlFor="same"'],
 ['用独立Field组件做书名与作者输入，使用useId保持每个标签对应自己的字段。','import {useId} from "react";\nfunction Field({name}){const id=useId();return <div><label htmlFor={id}>{name}</label><input id={id}/></div>;}\nexport default function App(){return <main><Field name="书名"/><Field name="作者"/></main>;}','重复组件没有重复id，两个标签聚焦各自输入。']),
 r(60,'Portal与DOM位置','把补充内容放到适合位置，不误称已经实现完整模态框。',[
 'createPortal可以把React管理的内容放到另一个DOM容器，常用于浮层。它改变实际DOM位置，但内容仍属于原来的React组件树。',
 '事件与Context等关系不会简单变成DOM祖先关系，调试时要分清两棵树。Portal也不会自动处理所有焦点、滚动锁定和模态可访问行为。',
 '下面点开补充说明，将aside放在document.body下，关闭由状态控制。它是非模态补充区，不能宣称用户焦点已经被锁进对话框。',
 '渲染目标必须实际存在，服务端环境也不一定有document。当前实验是浏览器客户端组件，不冒充服务端渲染方案。',
 '打开后在Elements检查父节点，再关闭，确认内容被移除。DOM摆放正确只是起点，真实复杂弹窗还需要完整交互设计。'
 ],'import {useState} from "react";\nimport {createPortal} from "react-dom";\nexport default function App(){const [open,setOpen]=useState(false);return <main><h1>补充资料</h1><button onClick={()=>setOpen(true)}>打开说明</button>{open&&createPortal(<aside aria-label="补充说明" style={{position:"fixed",right:20,bottom:20,background:"white",padding:16,border:"1px solid"}}><p>这是非模态说明。</p><button onClick={()=>setOpen(false)}>关闭说明</button></aside>,document.body)}</main>;}','打开后aside位于body下，关闭移除，不声称完整模态焦点管理。',
 [['createPortal','改变实际DOM挂载位置。'],['React树','事件与上下文仍按相应组件关系处理。'],['模态边界','Portal本身不实现完整模态交互。']],
 ['用了Portal就自动获得焦点锁定和完整模态行为吗？','不会','一定会','只要position固定就会','挂载位置与交互模式是不同职责。'],
 ['将浮层右侧偏移改为32px。','right:20','right:32','位置改变，打开和关闭逻辑不变。'],
 ['修复关闭按钮仍保持打开。','onClick={()=>setOpen(false)}>关闭说明','onClick={()=>setOpen(true)}>关闭说明'],
 ['用Portal做非模态阅读提示，目标是body，提供打开与关闭，文字说明不锁定其他内容。','import {useState} from "react";\nimport {createPortal} from "react-dom";\nexport default function App(){const [open,setOpen]=useState(false);return <main><h1>阅读提示</h1><button onClick={()=>setOpen(true)}>查看提示</button>{open&&createPortal(<aside aria-label="阅读提示"><p>先读一段，再写一个问题。本区非模态。</p><button onClick={()=>setOpen(false)}>收起提示</button></aside>,document.body)}</main>;}','Portal内容实际放到body，开关与范围说明准确。']),
 r(61,'错误边界与局部恢复','让一个渲染区域失败时保留可操作的其他部分。',[
 '错误边界可以捕获后代某些渲染和生命周期错误，给出局部回退界面。它不自动包办事件处理器、任意Promise和所有服务器错误。',
 'React错误边界通常用class相关API实现，其他课程以函数组件为主，这里为了具体能力保留这一必要形式。',
 '下面Lesson在故障开关开启时抛出练习错误，Boundary显示回退，外部恢复按钮仍在。恢复时重建明确身份，重新渲染正常子树。',
 '开发控制台仍可能报告被捕获错误，这是帮助定位，不代表回退没有工作。产品不应向普通用户泄露内部堆栈或敏感响应。',
 '先触发再恢复，检查页面没有整个失去操作。错误处理的目标是可解释和可恢复，不是悄悄吞掉所有问题。'
 ],'import {Component,useState} from "react";\nclass Boundary extends Component{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<p role="alert">讲解区域暂时出错</p>:this.props.children;}}\nfunction Lesson({broken}){if(broken)throw Error("练习渲染错误");return <p>正常讲解内容</p>;}\nexport default function App(){const [broken,setBroken]=useState(false);return <main><button onClick={()=>setBroken(true)}>模拟故障</button><button onClick={()=>setBroken(false)}>恢复</button><Boundary key={broken?1:0}><Lesson broken={broken}/></Boundary></main>;}','故障只影响讲解区，外部恢复按钮可恢复正常内容。',
 [['错误边界','处理后代相应渲染错误。'],['回退界面','失败时仍提供可理解内容。'],['恢复身份','明确重建范围，而非无限重试同一故障。']],
 ['错误边界能自动捕获所有事件与异步请求错误吗？','不能，需要按相应流程处理','能，放一个就解决所有失败','只看组件名字','不同阶段的错误有不同处理机制。'],
 ['把回退文字改为“本区暂不可读，请尝试恢复”。','讲解区域暂时出错','本区暂不可读，请尝试恢复','触发故障后出现具体提示，恢复入口仍有效。'],
 ['修复恢复按钮仍把故障保持为true。','onClick={()=>setBroken(false)}>恢复','onClick={()=>setBroken(true)}>恢复'],
 ['实现书单区域错误边界，触发错误显示回退，外部重置按钮能恢复正常书单。','import {Component,useState} from "react";\nclass Guard extends Component{state={bad:false};static getDerivedStateFromError(){return {bad:true};}render(){return this.state.bad?<p role="alert">书单区域失败</p>:this.props.children;}}\nfunction Shelf({bad}){if(bad)throw Error("练习错误");return <p>星图、海边</p>;}\nexport default function App(){const [bad,setBad]=useState(false);return <main><button onClick={()=>setBad(true)}>故障</button><button onClick={()=>setBad(false)}>重置</button><Guard key={String(bad)}><Shelf bad={bad}/></Guard></main>;}','局部回退和恢复都可实际操作，未吞掉其他类型错误。'])
 ]],
 ['应用结构、测试与综合项目',[
 r(62,'URL状态与路由基础','让地址变化有可订阅来源，保留浏览器前进后退。',[
 '路由把URL与当前页面选择对应起来，不只是用两个按钮切换一段文字。浏览器前进后退、直接访问和未知地址都需要定义行为。',
 '下面以hash练习为例，用useSyncExternalStore订阅hashchange，快照返回稳定的字符串。外部地址变化需要通知React，不是读一次location就永远自动更新。',
 'subscribe返回取消监听，getSnapshot在没有变化时应保持同一结果。每次返回新对象可能造成不必要更新甚至错误循环。',
 '这是最小路由原理实验，不替代完整路由框架的嵌套、数据加载和权限设计。服务器渲染也需要对应的快照与部署支持，本工程只做客户端。',
 '点首页、笔记、浏览器后退，并输入未知片段检查回退。地址与界面应一致，不把所有路径都显示同一课程掩盖问题。'
 ],'import {useSyncExternalStore} from "react";\nfunction subscribe(cb){window.addEventListener("hashchange",cb);return()=>window.removeEventListener("hashchange",cb);}\nfunction read(){return location.hash||"#home";}\nexport default function App(){const route=useSyncExternalStore(subscribe,read,()=>"#home");return <main><nav><a href="#home">首页</a> <a href="#notes">笔记</a></nav><p>{route==="#home"?"课程首页":route==="#notes"?"我的笔记":"未找到页面"}</p></main>;}','URL片段、前进后退与界面对应，未知片段有说明。',
 [['useSyncExternalStore','订阅外部数据源并读取一致快照。'],['取消订阅','离开时清理事件监听。'],['路由边界','最小实验不等于完整框架与权限系统。']],
 ['只在第一次渲染读一次location，后退就一定自动同步React吗？','不一定，需要对应订阅或路由机制','一定自动更新所有状态','只要有链接就一定','外部地址变化需要明确进入组件更新流程。'],
 ['把笔记页面提示改为“我的学习记录”。','我的笔记','我的学习记录','导航仍指向#notes，地址和显示保持一致。'],
 ['修复订阅了错误事件，hash变化不通知。','addEventListener("hashchange",cb)','addEventListener("click",cb)'],
 ['实现#books与#plan两页的hash实验，未知片段显示未找到，使用外部存储订阅并清理。','import {useSyncExternalStore} from "react";\nfunction subscribe(cb){addEventListener("hashchange",cb);return()=>removeEventListener("hashchange",cb);}\nconst read=()=>location.hash||"#books";\nexport default function App(){const route=useSyncExternalStore(subscribe,read,()=>"#books");return <main><a href="#books">书单</a> <a href="#plan">计划</a><p>{route==="#books"?"阅读书单":route==="#plan"?"阅读计划":"未找到"}</p></main>;}','地址变化可订阅，浏览器导航不被任意点击事件替代。']),
 r(63,'lazy、Suspense与按需模块','实际加载另一个模块，同时给等待一个有意义的界面。',[
 'lazy可以延后加载组件模块，通常结合动态import。模块需要提供相应默认组件导出，加载器应稳定声明在模块层，而不是每次渲染重造。',
 '配套工程提供src/Detail.jsx，示例真正import它，不用一段静态文字冒充代码拆分。只替换App.jsx即可保留这份实验文件。',
 'Suspense为相应等待提供fallback，不是自动处理所有HTTP错误。普通Effect中的fetch不会因为旁边写了Suspense就获得完整数据边界。',
 '网络很快或模块已缓存时，fallback可能很短甚至看不明显，这不代表没有拆分。可用Network与构建产物检查实际模块请求。',
 '首次点开与再次点开分别观察，记录模块和界面。按需加载减少初始工作，不能以一段假进度承诺所有内容马上就好。'
 ],'import {lazy,Suspense,useState} from "react";\nconst Detail=lazy(()=>import("./Detail.jsx"));\nexport default function App(){const [open,setOpen]=useState(false);return <main><h1>按需讲解</h1><button onClick={()=>setOpen(true)}>打开细节</button>{open&&<Suspense fallback={<p>正在加载讲解模块</p>}><Detail/></Suspense>}</main>;}','点击后真实加载Detail模块，等待区有明确fallback。',
 [['lazy','延后获取相应组件模块。'],['动态import','产生真实模块加载边界。'],['Suspense','处理相应可挂起内容的等待，不包办所有请求。']],
 ['普通Effect里fetch会因写了Suspense就自动被它管理吗？','不会','会，所有Promise都自动接入','只要URL很短就会','数据读取机制与边界支持要明确连接。'],
 ['把首次打开按钮文案改为“查看完整解释”。','打开细节','查看完整解释','按钮仍真正加载独立模块。'],
 ['修复按钮始终保持关闭。','onClick={()=>setOpen(true)}','onClick={()=>setOpen(false)}'],
 ['写一个可展开/收起的阅读细节，实际lazy导入配套Detail.jsx，保留加载反馈。','import {lazy,Suspense,useState} from "react";\nconst Detail=lazy(()=>import("./Detail.jsx"));\nexport default function App(){const [open,setOpen]=useState(false);return <main><h1>延伸阅读</h1><button onClick={()=>setOpen(x=>!x)}>{open?"收起":"展开阅读细节"}</button>{open&&<Suspense fallback={<p>读取模块中</p>}><Detail/></Suspense>}</main>;}','模块按需获取，展开与收起可操作，不重复创建lazy类型。']),
 r(64,'规则测试与交互测试的分工','既验证纯计算，也检查用户真正的操作路线。',[
 '纯规则可以用小输入直接断言，例如空清单和完成数量。界面交互则需要实际点击、输入与等待，二者不能互相冒充。',
 '配套src/summary.js与tests/summary.test.mjs提供可运行规则测试，npm run test:logic使用Node标准测试能力，不要求另外安装大型测试框架。',
 '下面App使用同一规则计算数量，并能切换记录。规则测试通过还不证明按钮有正确绑定、标签能聚焦或失败后能恢复，所以仍需真实界面检查。',
 '不要让测试只是把实现文字重新写一遍，应选择能暴露错误的空、边界、混合和重复动作。测试夹具不是学生真实成绩。',
 '先运行规则测试，再切换两项核对统计。错误起始代码故意显示错字段，观察为什么纯规则正确也挡不住所有界面接线错误。'
 ],'import {useState} from "react";\nimport {summarize} from "./summary.js";\nexport default function App(){const [items,setItems]=useState([{id:1,done:true},{id:2,done:false}]);const summary=summarize(items);return <main><h1>规则与界面</h1><p>完成{summary.done}/{summary.total}</p>{items.map(x=><button key={x.id} onClick={()=>setItems(old=>old.map(y=>y.id===x.id?{...y,done:!y.done}:y))}>切换{x.id}</button>)}</main>;}','规则测试可执行，界面切换后统计仍与记录对应。',
 [['纯规则测试','用输入和预期结果直接核对。'],['交互测试','检查按钮、输入、等待与恢复。'],['接线错误','规则正确也可能显示或绑定错误。']],
 ['规则测试通过就证明所有按钮都接对了吗？','不能，还需真实交互','能，函数正确页面一定正确','只要截图好看就能','数据规则和界面连接是不同层次。'],
 ['让第二条记录初始也完成。','id:2,done:false','id:2,done:true','初始完成2/2，切换后统计仍正确。'],
 ['修复把total错当完成数显示。','完成{summary.done}','完成{summary.total}'],
 ['用配套summarize统计两本书，提供切换按钮，显示读完数量与总数，并运行规则测试。','import {useState} from "react";\nimport {summarize} from "./summary.js";\nexport default function App(){const [books,setBooks]=useState([{id:1,title:"星图",done:false},{id:2,title:"海边",done:false}]);const s=summarize(books);return <main><p>读完{s.done}/{s.total}</p>{books.map(b=><button key={b.id} onClick={()=>setBooks(old=>old.map(x=>x.id===b.id?{...x,done:!x.done}:x))}>{b.title}</button>)}</main>;}','规则与界面共同验证，测试结果不冒充真实学习成效。']),
 r(65,'可访问交互与不可信文本','让标签、状态和文字显示既能用又不随意执行标记。',[
 'React不会替你自动补上所有可访问语义。输入仍需label，动作要用真实button，状态变化要有合适文字，不能只用颜色或动画表示成功。',
 'JSX文本插值会把普通字符串作为文字处理，适合展示用户笔记。dangerouslySetInnerHTML改变了边界，不应把不可信输入直接当HTML执行。',
 '下面笔记里故意包含标签写法，页面应显示尖括号文字，而不是创建一个加粗元素。输入内容变化时也保持相同规则。',
 '确实需要富文本时应有明确许可与可靠清理流程，沙箱与CSP也不能替代权限和输入输出处理。密钥更不应出现在公开前端。',
 '用键盘编辑笔记，再检查Elements是否真的出现了用户写入的标签。视觉上好看与内容边界正确都要验证。'
 ],'import {useState} from "react";\nexport default function App(){const [note,setNote]=useState("<b>学习笔记</b>");return <main><label htmlFor="note">笔记</label><textarea id="note" value={note} onChange={e=>setNote(e.target.value)}/><h2>文字预览</h2><p>{note}</p></main>;}','标签写法作为普通文字显示，未创建笔记中的b元素。',
 [['文本插值','按文字显示字符串。'],['富文本边界','直接解释为HTML需要专门处理不可信内容。'],['原生语义','标签和按钮仍需主动正确设计。']],
 ['用户笔记直接拼到dangerouslySetInnerHTML安全吗？','不能无条件这样做','安全，因为React会全部自动清理','只要文字少就安全','文本与可执行标记需要明确边界。'],
 ['把初始笔记换成“<em>复习记录</em>”，仍按文字展示。','<b>学习笔记</b>','<em>复习记录</em>','显示标签文字，不生成em元素。'],
 ['修复把原始笔记直接解释成HTML。','<p>{note}</p>','<p dangerouslySetInnerHTML={{__html:note}}/>'],
 ['做书籍摘记文本输入和文字预览，默认包含<strong>例句</strong>，保留标签关联而不解释为HTML。','import {useState} from "react";\nexport default function App(){const [text,setText]=useState("<strong>例句</strong>");return <main><label htmlFor="excerpt">摘记文字</label><textarea id="excerpt" value={text} onChange={e=>setText(e.target.value)}/><h2>纯文字预览</h2><p>{text}</p></main>;}','标签字符可见，用户文本不变成可执行HTML。']),
 r(66,'综合项目：本页课程任务台','把新增、切换、筛选和统计组织成一条清楚的数据流。',[
 '先明确需求：添加具体学习任务、切换完成、查看全部或待做、知道总完成数。当前项目只在本页内存运行，不虚构账号保存能力。',
 'reducer管理任务事实，输入草稿和筛选条件各有自己的状态。id在创建动作时生成，reducer保持纯计算，统计与可见清单从事实派生。',
 '空标题先trim并拒绝，添加成功清空输入。筛选只改变视图，不删除已完成记录，切回全部应该还能看到它们。',
 '组合项目不用把每项能力都强行塞进来，Context、缓存和Portal没有真实需求就可以省略。简单结构也应覆盖空值、重复操作和恢复路径。',
 '按添加、完成、筛选、取消完成的顺序验收，再换一条任务试一次。作品精致来自可解释、可使用与细节正确，而不是只堆很多Hook。'
 ],'import {useReducer,useState} from "react";\nexport function reducer(s,a){if(a.type==="add")return [...s,a.item];if(a.type==="toggle")return s.map(x=>x.id===a.id?{...x,done:!x.done}:x);return s;}\nexport default function App(){const [items,d]=useReducer(reducer,[{id:"a",title:"理解组件",done:false},{id:"b",title:"完成表单",done:true}]);const [title,setTitle]=useState(""),[filter,setFilter]=useState("all");const shown=items.filter(x=>filter==="all"||!x.done);function add(e){e.preventDefault();const text=title.trim();if(!text)return;d({type:"add",item:{id:crypto.randomUUID(),title:text,done:false}});setTitle("");}return <main><h1>本页学习任务台</h1><form onSubmit={add}><label>新任务<input value={title} onChange={e=>setTitle(e.target.value)}/></label><button>添加任务</button></form><button onClick={()=>setFilter("all")}>全部</button><button onClick={()=>setFilter("pending")}>待做</button><p>完成{items.filter(x=>x.done).length}/{items.length}</p>{shown.length===0?<p>当前没有任务</p>:<ul>{shown.map(x=><li key={x.id}><button onClick={()=>d({type:"toggle",id:x.id})}>{x.title}:{x.done?"完成":"待做"}</button></li>)}</ul>}<p>本页实验，刷新不保留账号数据。</p></main>;}','可新增、完成、筛选、统计，筛选不删除记录，空任务不能添加。',
 [['事实与视图','筛选不等于删除记录。'],['创建动作','id在事件发生时产生。'],['项目验收','用完整操作序列检查闭环。']],
 ['切换到待做后已完成任务消失，应该意味着什么？','只是不在当前视图，切全部仍能看到','已经永久删除','已经提交后台','视图选择与数据修改不能混淆。'],
 ['让两条初始任务都待做。','title:"完成表单",done:true','title:"完成表单",done:false','初始完成0/2，后续全部流程仍有效。'],
 ['修复待做筛选错误地保留已完成记录。','filter==="all"||!x.done','filter==="all"||x.done'],
 ['独立做本页读书任务：空书名不可添加，记录有稳定id，可切换读完，显示读完数量和全部列表。','import {useReducer,useState} from "react";\nfunction reducer(s,a){if(a.type==="add")return [...s,a.book];if(a.type==="toggle")return s.map(b=>b.id===a.id?{...b,done:!b.done}:b);return s;}\nexport default function App(){const [books,d]=useReducer(reducer,[]),[title,setTitle]=useState("");function add(e){e.preventDefault();if(!title.trim())return;d({type:"add",book:{id:crypto.randomUUID(),title:title.trim(),done:false}});setTitle("");}return <main><h1>本页读书任务</h1><form onSubmit={add}><label>书名<input value={title} onChange={e=>setTitle(e.target.value)}/></label><button>加入书单</button></form><p>读完{books.filter(b=>b.done).length}/{books.length}</p>{books.length===0?<p>先添加一本书</p>:books.map(b=><button key={b.id} onClick={()=>d({type:"toggle",id:b.id})}>{b.title}:{b.done?"读完":"待读"}</button>)}</main>;}','新增与切换形成独立应用，空状态与数据范围说明准确。']),
 r(67,'生产构建与下一阶段边界','分清开发服务、静态产物和真实后端部署。',[
 'npm run dev提供本地开发体验，npm run build生成生产静态产物，npm run preview查看构建结果。这三件事不等于已经向公众发布完整系统。',
 '配套模拟API只在开发服务中运行，生产静态目录不会自动带上数据库与接口。打包成功后还需接真实后端、配置正确资源路径和验证访问。',
 '下面把发布前核对做成当前页面清单，统计只表达本人逐项检查，不是平台自动证明安全或性能达标。不要默认全部勾选来制造完成感。',
 'React还涉及更完整路由、数据框架、SSR、服务端组件和部署架构，应按项目阶段继续学习。当前课是系统基础与客户端应用实践，不冒称穷尽全部生态。',
 '最后用自己的作品运行规则测试、生产构建并检查浏览器交互，记录仍未完成的环节。真实证据比一句“已精通”更有价值。'
 ],'import {useState} from "react";\nconst initial=[{id:1,title:"规则测试通过",done:false},{id:2,title:"生产构建通过",done:false},{id:3,title:"窄屏和键盘已检查",done:false},{id:4,title:"真实接口另行验证",done:false}];\nexport default function App(){const [checks,setChecks]=useState(initial);return <main><h1>发布前本人核对</h1><p>已核对{checks.filter(x=>x.done).length}/{checks.length}</p>{checks.map(x=><label key={x.id}><input type="checkbox" checked={x.done} onChange={()=>setChecks(old=>old.map(y=>y.id===x.id?{...y,done:!y.done}:y))}/>{x.title}</label>)}<p>勾选是本人记录，不是自动认证；此页面也未公开发布。</p></main>;}','四项初始未完成，逐项勾选正确统计，不夸大部署能力。',
 [['开发与构建','不同阶段，分别验证。'],['静态产物','不会自动包含开发模拟服务。'],['证据范围','本人勾选不等于自动检测和能力认证。']],
 ['Vite生产构建会自动把本地模拟API变成线上数据库吗？','不会','会，build会创建学生账号表','只要目录叫dist就会','前端产物与真实服务端是不同交付。'],
 ['把第一项说明改为“规则和边界测试通过”。','规则测试通过','规则和边界测试通过','清单要求更明确，初始仍未勾选。'],
 ['修复核对数量统计了未完成项。','filter(x=>x.done)','filter(x=>!x.done)'],
 ['为个人阅读作品做三项本人验收清单：测试、构建、真实接口，统计已勾选数并明确未公开发布。','import {useState} from "react";\nexport default function App(){const [items,setItems]=useState([{id:1,name:"测试",done:false},{id:2,name:"构建",done:false},{id:3,name:"真实接口",done:false}]);return <main><h1>阅读作品验收</h1><p>已核对{items.filter(x=>x.done).length}/3</p>{items.map(x=><label key={x.id}><input type="checkbox" checked={x.done} onChange={()=>setItems(old=>old.map(y=>y.id===x.id?{...y,done:!y.done}:y))}/>{x.name}</label>)}<p>本人记录，不代表已公开发布或自动验证。</p></main>;}','验收项和证据范围清楚，勾选可撤回。'])
 ]]
];
export const reactDefinition=subject('react','React','从工程与JSX，系统学习组件、状态、表单、不可变更新、Effect、真实本地HTTP、Reducer/Context、React19表单、测试与客户端项目。','App.jsx',
 '先学 JavaScript、HTML、CSS。下载配套React练习工程，使用Node.js22.12或更新版本，运行npm install、npm run dev，再将完整代码替换src/App.jsx。保留main.jsx严格模式；Detail.jsx、summary.js及本地模拟API由工程提供。网页保存本人实验记录，不在安全HTML预览中执行任意React脚本。npm run test:logic检查规则，npm run build检查生产构建；开发模拟API不会自动随静态产物上线。',
 'https://react.dev/learn',groups,{category:'前端开发',runtime:'local',level:'系统基础与客户端项目',prerequisiteIds:['javascript','html','css'],starterUrl:'/react-practice-starter.zip',stages:['组件、数据与状态','表单、结构与共享','外部同步与状态组织','复用、现代能力与项目'],sources:[
 {title:'React · 学习主线',url:'https://react.dev/learn'},
 {title:'React · 状态管理',url:'https://react.dev/learn/managing-state'},
 {title:'React · 副作用与同步边界',url:'https://react.dev/learn/you-might-not-need-an-effect'},
 {title:'React · API参考',url:'https://react.dev/reference/react'}]});
