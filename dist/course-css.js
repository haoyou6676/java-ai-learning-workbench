// Original practical CSS course. The initial thirteen topic identities remain stable.
import {topic,subject} from './course-authoring.js';
export const cssCards=`<main class="page" id="study">
  <h1 class="title">星空学习卡</h1>
  <p class="lead">先理解一个概念，再动手验证。</p>
  <section class="cards" aria-label="课程列表">
    <article class="card" data-level="start"><span class="badge">入门</span><h2 class="card-title">HTML</h2><p class="card-copy">用结构表达内容。</p><a class="card-link" href="#study">查看 HTML</a></article>
    <article class="card" data-level="core"><span class="badge">核心</span><h2 class="card-title">CSS</h2><p class="card-copy">让不同尺寸下的内容都清楚舒适。</p><a class="card-link" href="#study">查看 CSS</a></article>
    <article class="card" data-level="core"><span class="badge">核心</span><h2 class="card-title">JavaScript</h2><p class="card-copy">通过动作更新页面状态。</p><a class="card-link" href="#study">查看 JavaScript</a></article>
  </section>
  <button class="action" type="button">开始学习</button>
</main>`;
const text=`<main class="page"><h1 class="title">一份容易读的笔记</h1><article class="reading"><h2>先看内容，再定外观</h2><p class="para">学习网页样式，可以先观察标题、段落和列表之间的关系。每一条规则都应解决一个具体问题。</p><p class="para">长地址 <a href="#end">https://example.invalid/this-is-a-very-long-course-resource-name</a> 也需要在窄屏里保持可读。</p><pre class="code">const message = "先理解，再尝试";
console.log(message);</pre><ol class="steps"><li>读懂例子</li><li>修改条件</li><li>解释结果</li></ol><p id="end" class="note">重点不只依赖颜色，还要有文字说明。</p></article><button type="button" class="action">继续练习</button></main>`;
const form=`<main class="page"><h1 class="title">学习计划</h1><form class="study-form"><fieldset><legend>计划信息</legend><label for="goal">目标（必填）</label><input class="field" id="goal" name="goal" required aria-describedby="goal-help"><p class="help" id="goal-help">写一个可以完成的小目标。</p><label for="minutes">分钟数（10—120）</label><input class="field" id="minutes" name="minutes" type="number" min="10" max="120" value="30"><label class="choice"><input type="checkbox" name="notice" value="yes">接收学习提醒</label></fieldset><p class="error">示例提示：请先填写目标。</p><button class="action" type="submit">检查计划</button><button class="secondary" type="button" disabled>稍后开放</button></form></main>`;
const stage=`<main class="page"><h1 class="title">定位实验</h1><div class="stage"><div class="spacer">区域顶部</div><div class="marker">位置标记</div><p class="long">第一段内容</p><p class="long">第二段内容</p><p class="long">第三段内容</p><p class="long">第四段内容</p></div><button class="action" type="button">页面动作</button></main>`;
const dashboard=`<main class="page app-layout"><header class="site-header"><h1 class="title">我的学习空间</h1></header><aside class="sidebar"><nav aria-label="学习栏目"><a href="#lesson">课程</a><a href="#record">记录</a></nav></aside><section class="content" id="lesson"><h2>正在学习</h2><article class="card"><h3>CSS 布局</h3><p>先让内容自然排列，再选择合适的布局方式。</p></article><button class="action" type="button">继续学习</button></section><footer class="site-footer" id="record">本页是布局练习，不保存账号数据。</footer></main>`;
function c(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project,markup=cssCards){
 return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'css-'+id,previewHtml:markup,
  lab:{title,steps:['展开本课 HTML 结构，保存为 index.html；在 head 中用 link 关联 style.css，把编辑器中的 CSS 保存到该文件。',practice[0],project[0]],verify:result+' 换一个宽度或一组内容，说明结果为什么变化。'}};
}
const groups=[
 ['开始写样式并找到生效规则',[
 c(14,'HTML 和 CSS 怎样分工','先找到真实元素，再给它设置可观察的样式。',[
 'HTML 像文章的内容提纲，CSS 像排版规则。标题仍由 h1 表达，CSS 决定它的颜色、字号和间距；把段落变大并不会让它自动成为标题。',
 '下面 .title 选中 class 含 title 的元素，花括号里是一组声明。color 左边是属性名，右边是值，冒号连接它们，分号分隔不同声明。',
 '本课预览有主标题、三张课程卡和按钮。先展开 HTML 看元素的类名，再运行 CSS，避免对一个根本不存在的名字反复调样式。',
 'CSS 只改变外观，按钮不会因为变成蓝色就自动保存课程。本课程集中学习样式；业务逻辑、权限和数据保存仍属于脚本与后端。',
 '先预测标题和卡片分别发生什么变化，再运行验证。只改标题颜色时，其他元素不应跟着全部变化，逐项观察比一次复制几十条规则更容易理解。'
 ],'.title { color: #254c78; }\n.card { padding: 16px; border: 1px solid #9bb5cc; }','主标题变深蓝，课程卡有 16px 内边距与边框。',
 [['.title','选择带 title 类名的元素。'],['color','文字的前景颜色。'],['声明','属性名和值组成的一条样式规则。']],
 ['把 p 的字号调大，会自动变成语义标题吗？','不会，语义由 HTML 结构决定','会，只要大于 24px','会自动成为 h1','外观和内容角色是两件事。'],
 ['将标题改为深绿色，卡片规则不变。','#254c78','#1d6b55','只有标题的指定颜色变为深绿色。'],
 ['修复选中了不存在类名的问题。','.title {','.titel {'],
 ['给同一结构制作暖色版：标题深棕、卡片有 20px 留白和浅色底。','.title { color: #704324; }\n.card { padding: 20px; background: #fff4e6; }','标题和卡片的样式各自明确，HTML 内容保持原义。']),
 c(15,'外部样式与保存刷新','知道 style.css 如何与文档关联，排除文件加载问题。',[
 '实际项目可以把规则写在单独的 style.css，再在 HTML 的 head 放 link rel="stylesheet" href="style.css"。href 相对当前 HTML 文件的位置计算。',
 '内联 style、head 中的 style 元素和外部样式都能参与层叠，但维护一整张页面时通常把重复规则集中管理。不要同时在三处改同一颜色却不清楚谁生效。',
 '本页编辑器只接收 CSS，预览会自动把它关联到本课的固定 HTML。不要把完整的 <style> 标签或 link 标签也粘进纯 CSS 编辑器。',
 '本地修改后先保存 CSS，再刷新对应 HTML。若一点变化都没有，打开 Network 查样式地址与状态，再在 Elements 看是否匹配，区分加载失败与被覆盖。',
 '下面给页面明显的内边距，作为文件已加载的对照。确认这一步后再做细节，不用把所有颜色乱改来猜浏览器是不是卡住。'
 ],'.page { padding: 24px; }\n.title { color: #254c78; }','预览中的主区域有 24px 内边距；本地应检查 link 和真实文件加载。',
 [['link rel="stylesheet"','在 HTML 中关联外部样式，不写在纯 CSS 文件里。'],['href','相对 HTML 地址定位样式文件。'],['Network','查看样式是否实际加载。']],
 ['在纯 CSS 编辑器里应该填写什么？','选择器和声明规则','整段 HTML 文档','自己的 API 密钥','预览已经负责关联 HTML，不需要再包 style 标签。'],
 ['把页面内边距改为 32px 并保存刷新。','24px','32px','主区域留白变为 32px，标题色不变。'],
 ['修复声明的冒号误写成等号。','padding: 24px','padding = 24px'],
 ['为同一页写完整 CSS：主区域 20px 留白、正文行高 1.6、标题深蓝。','.page { padding: 20px; line-height: 1.6; }\n.title { color: #254c78; }','三条样式生效；本地另外验证外部文件关联。']),
 c(1,'选择器与层叠：谁在生效','按匹配、有效性和优先条件解释最后显示的值。',[
 '选择器决定规则是否涉及这个元素，层叠决定多个候选声明中哪个胜出。标题没变色时，先检查选没选中，再讨论哪条规则盖住哪条。',
 '同一元素可能同时匹配标签、类名和其他选择器。浏览器还会考虑声明来源、重要性、层和特异性等条件；不能只背“写在最后一定生效”。',
 '下面两条标题规则的选择器相同，来源与其他优先条件相同，所以后写的绿色生效。这个例子只控制一个条件，不代表所有冲突都按顺序解决。',
 '无效属性或值会被浏览器忽略，并不是把整份样式文件都判废。打开 Styles 面板看划掉的声明和无效提示，再到 Computed 核对实际值。',
 '调试时先指出生效的是哪一条、依据是什么，再修改。不断追加 !important 可能暂时压住问题，却让下一次维护更难，后面会单独学习它的边界。'
 ],'.title { color: #254c78; }\n.title { color: #1d6b55; }\n.page { padding: 24px; }','标题最终深绿，原因是其他优先条件相同而绿色声明后出现。',
 [['匹配','选择器能否选中当前元素。'],['层叠','按多种优先条件选择胜出声明。'],['Computed','开发者工具中查看实际计算样式的位置。']],
 ['同一张样式表先写 .title 的文字为蓝色，再写 .title 的文字为绿色。两条都是同层普通规则，为什么绿色生效？','选择器和其他优先条件相同，再比较顺序','所有 CSS 都永远只看最后一行','绿色天生比蓝色优先','只有前面的条件相同时，顺序才决定冲突。'],
 ['把最终生效颜色改为紫色。','#1d6b55','#644b8d','标题最终为紫色，第一条蓝色仍被覆盖。'],
 ['修复最后一条颜色值无效的问题。','#1d6b55','not-a-color'],
 ['先给标题灰色，再用相同选择器写深蓝，另给卡片 12px 留白，解释结果。','.title { color: #666666; }\n.title { color: #254c78; }\n.card { padding: 12px; }','标题深蓝由后写同条件声明决定，卡片有 12px 留白。']),
 c(16,'语法、注释与无效声明','看懂花括号、分号和属性值被忽略的原因。',[
 '一条规则用花括号圈住声明，属性与值之间用冒号。最后一条声明也建议保留分号，日后加规则时不容易把两条内容黏成一条无效值。',
 '注释使用 /* 与 */，不使用 HTML 的注释写法。注释可以解释某个尺寸为何这样选，但公开样式文件里不应保存密码、密钥和私密资料。',
 '普通长度 12px 要写单位，零在许多长度位置可以不写。font-size: 20 并不自动理解为 20px，单位规则要按属性要求阅读。',
 '下面同一条规则包含颜色、留白和边框。故意把某一属性拼错再观察：通常其余有效声明仍会工作，能帮助你把问题缩小到具体一条。',
 '样式解析失败时先检查最近的冒号、分号和括号。一次只改一个点并查看开发者工具提示，比整段替换更能知道自己修好了什么。'
 ],'/* 卡片留白让文字不贴边 */\n.card {\n  color: #17364d;\n  padding: 12px;\n  border: 1px solid #9bb5cc;\n}','卡片文字深色，12px 留白与边框同时生效。',
 [[';','分隔声明，减少后续编辑出错。'],['/* … */','CSS 注释。'],['px','CSS 像素单位，普通非零长度常需明确单位。']],
 ['一个属性名字拼错，一般会怎样？','忽略该声明，其他有效声明仍可能生效','删除整张网页','自动猜出所有正确属性','浏览器容错不是所有规则一起失效。'],
 ['把留白从 12px 调为 18px，保留单位。','padding: 12px','padding: 18px','卡片内边距为 18px。'],
 ['修复非零长度没有单位的问题。','padding: 12px','padding: 12'],
 ['为卡片写带说明注释的规则，使用 16px 留白、深色文字与实线边框。','/* 保留正文与边框之间的呼吸空间 */\n.card { padding: 16px; color: #17364d; border: 1px solid #b8cbdc; }','三条有效声明可观察，注释解释选择而不包含秘密。']),
 c(17,'用开发者工具验证假设','把选择器、声明来源和盒子尺寸一项项核对。',[
 '调样式像检查一道计算题，要先写出预期再看证据。Elements 找到实际元素，Styles 看匹配规则，Computed 看最终值，盒模型图看尺寸组成。',
 '在工具里临时改值通常只影响当前页面，刷新后可能消失。确定改法以后要回到真正的源文件保存，不把临时试验当作交付结果。',
 '下面卡片宽度为 220px，同时有留白和边框，但采用 border-box。先预测外边框宽度，再用 getBoundingClientRect 或盒模型面板核对。',
 '视口大小和字体会影响换行，测试时要记录环境。外边距不包含在边框宽度里，阴影也不按同一种方式计入尺寸，别混用多个测量口径。',
 '当结果不符时，先找到具体差别：没匹配、被覆盖还是尺寸计算不同。把这个结论写进实验记录，比只填“很好看”更有助于学习。'
 ],'.card { box-sizing: border-box; width: 220px; padding: 20px; border: 2px solid #9bb5cc; margin-bottom: 12px; }','卡片边框宽 220px，内容宽 176px，外边距另计。',
 [['Styles','检查匹配和覆盖的规则。'],['Computed','核对计算后的属性值。'],['盒模型','区分内容、内边距、边框和外边距。']],
 ['border-box 宽 220、左右留白各 20、边框各 2，内容宽多少？','176px','220px','264px','220 减去 40 留白和 4 边框得到 176。'],
 ['将边框宽度改为 240px，再预测内容宽度。','width: 220px','width: 240px','外边框 240px，内容宽 196px。'],
 ['恢复题目要求的尺寸计算方式。','border-box','content-box'],
 ['为同一张卡声明 200px border-box 宽、12px 留白、2px 边框，并写出内容宽度。','.card { box-sizing: border-box; width: 200px; padding: 12px; border: 2px solid #9bb5cc; }','外边框宽 200px，内容宽 172px，可用工具实测。'])
 ]],
 ['选择器：准确找到要改变的内容',[
 c(18,'标签、类名与 id 选择器','根据复用范围选择规则，不把所有样式绑到唯一编号。',[
 '标签选择器按元素类型匹配，例如 h2；类选择器以点开头，例如 .card；id 选择器以井号开头，例如 #study。它们选取对象的依据不同。',
 '一个元素可以有多个类，多个元素也可以共享一个类。id 在同一份文档中应唯一，所以一组课程卡通常更适合用类，而不是给三个元素重复写同一个 id。',
 '下面 .card 同时设置三张卡，.card-title 只改变每张卡内标题。规则复用的是共同外观，不要求每张卡的文字都相同。',
 '选择器复杂度会影响特异性，后面会比较冲突规则。刚开始先选最清楚的表达，不要为了“保证生效”把所有祖先和 id 全拼进去。',
 '练习先数实际匹配了多少个元素，再观察颜色。若想只改变标题，应调整选择器范围，而不是给其余全部元素补一条反向规则。'
 ],'.card { padding: 16px; background: #edf4fa; }\n.card-title { color: #254c78; }','三张卡共享留白和底色，卡内标题均深蓝。',
 [['h2','匹配该标签类型的元素。'],['.card','匹配 class 中包含 card 的元素。'],['#study','匹配 id 为 study 的元素。']],
 ['三张卡共享相同样式，通常怎样组织？','共享 .card 类','三个元素重复 id=card','用课程文字内容作 CSS 变量名','类可以复用，id 不能随意重复。'],
 ['只把卡内标题改成深绿色。','color: #254c78','color: #1d6b55','卡内 h2 变绿，页面主标题不被该规则选中。'],
 ['修复误把类选择器写成标签选择器的问题。','.card-title {','card-title {'],
 ['给三张卡统一加边框，同时让页面主标题和卡标题有不同颜色。','.card { padding: 12px; border: 1px solid #9bb5cc; }\n.title { color: #704324; }\n.card-title { color: #254c78; }','卡片复用边框，两个标题层级采用独立类规则。']),
 c(19,'后代、子代与兄弟关系','按真实 DOM 关系限制选择器范围。',[
 '空格表示后代，.page p 可以匹配很多层里的段落；大于号表示直接子代，.page > p 只匹配主容器直接包含的段落。',
 '加号选择紧接着的后续兄弟，波浪号选择后面所有满足条件的兄弟。它们不是“页面上看起来挨着”，而是要共享父节点且顺序符合。',
 '本例 .card > .card-copy 只针对卡片直接段落，.badge + .card-title 选择紧跟徽章的标题。展开本课结构，可以一一找到对应关系。',
 '组合关系不会增加额外语义，只让匹配更精确。过长的祖先链容易在 HTML 调整后失效，优先选择稳定的组件类名。',
 '先把某个标题外包一层容器再在本地测试，比较空格与 > 的差别。不要看颜色相似就认定选择了同样一组元素。'
 ],'.card > .card-copy { color: #325c86; }\n.badge + .card-title { margin-top: 8px; }\n.card { padding: 16px; border: 1px solid #9bb5cc; }','卡片直接段落变蓝，紧随徽章的标题上边距 8px。',
 [['空格','任意层级的后代关系。'],['>','直接子代关系。'],['+ / ~','紧邻后续兄弟与后续兄弟关系。']],
 ['.page > p 是否匹配卡片里面的 p？','不匹配，p 不是 page 直接子元素','一定匹配所有 p','只看 p 的文字','直接子代与后代不能混淆。'],
 ['将徽章后标题的间距增为 12px。','margin-top: 8px','margin-top: 12px','符合相邻关系的标题上边距为 12px。'],
 ['修复把子代方向写成不存在关系的问题。','.card > .card-copy','.card-copy > .card'],
 ['让 cards 的直接卡片有边框，卡片内所有链接深绿，声明两种不同关系。','.cards > .card { border: 1px solid #9bb5cc; padding: 16px; }\n.card a { color: #1d6b55; }','子代规则组织卡片，后代规则作用于卡内链接。']),
 c(20,'属性选择器与状态数据','根据实际属性匹配，而不是根据页面文字猜类别。',[
 '属性选择器写在方括号里。[data-level="core"] 按属性值匹配核心课程，不会搜索卡片中的文字“核心”。',
 '还可以判断属性是否存在，或匹配开头、结尾与某段内容。它们适合真正稳定的数据约定，不能用文件名后缀假装验证资源内容安全。',
 '下面只把两张核心卡加粗边框，入门卡保持普通边框。数据属于 HTML，样式按数据表现；修改文字不会自动修改 data-level。',
 '某些属性值的比较规则与属性本身相关，需要时可显式使用合适的大小写匹配标志。初学先让数据与选择器拼写完全一致，减少不必要歧义。',
 '练习通过修改选择器从核心切到入门，确认目标集合变化。不能靠随机给第二、三张卡上色来冒充理解了数据匹配。'
 ],'.card { padding: 16px; border: 1px solid #9bb5cc; }\n.card[data-level="core"] { border: 3px solid #254c78; }','CSS 与 JavaScript 两张核心卡的边框为 3px，HTML 卡为 1px。',
 [['[attr]','匹配存在某属性的元素。'],['[attr="value"]','匹配特定属性值。'],['data-level','本课自定义的课程层级数据。']],
 ['把卡片文字改成“入门”，会自动改 data-level 吗？','不会，数据属性和文字要分别更新','会自动同步','只有红色文字会同步','CSS 属性选择器按属性，不按文字含义工作。'],
 ['让强调边框只作用于入门卡。','[data-level="core"]','[data-level="start"]','HTML 卡变 3px，其他卡恢复 1px。'],
 ['修复属性名拼错导致无法匹配。','data-level="core"]','data-lvel="core"]'],
 ['核心卡使用浅蓝底，所有带 href 的卡内链接保留清楚下划线。','.card { padding: 16px; }\n.card[data-level="core"] { background: #e7eff7; }\n.card-link[href] { text-decoration: underline; color: #254c78; }','两张核心卡浅蓝，链接按实际 href 属性匹配。']),
 c(21,'结构伪类与 nth-child','用节点位置做交替样式，同时区分位置和数据身份。',[
 'first-child、last-child 与 nth-child 按兄弟节点位置选择。nth-child(2) 是第二个元素子节点，不一定是第二个具有某个类名的元素。',
 'odd 与 even 分别表示奇数和偶数位置，适合条纹清单。项目增删或排序后位置会变，所以它们不应承担“这条记录已经完成”这样的业务身份。',
 '下面第二张卡浅蓝，最后一张有较粗底边。当前位置恰好对应 CSS 和 JavaScript，不代表 nth-child 会记住课程名称。',
 'nth-of-type 按元素类型计算，和按类名计算也不同。先展开 HTML 数同一父元素下的真实元素，再决定使用哪一种。',
 '本地插入一张新卡后再次观察，解释为什么被强调的课程变了。如果希望强调核心课程，应回到数据属性而不是依赖位置。'
 ],'.card { padding: 16px; margin-bottom: 8px; }\n.card:nth-child(2) { background: #e7eff7; }\n.card:last-child { border-bottom: 3px solid #254c78; }','第二张卡浅蓝，最后一张卡有 3px 底边。',
 [[':nth-child(2)','按兄弟元素的位置选择第二个。'],['odd / even','奇数位与偶数位。'],[':last-child','最后一个元素子节点。']],
 ['在最前面插入一张卡，nth-child(2) 会继续跟随原课程吗？','不会，它仍指第二个位置','会，位置是永久身份','会按文字自动识别','结构位置与记录身份不同。'],
 ['把浅蓝强调改为所有奇数位置。','nth-child(2)','nth-child(odd)','第一和第三张卡浅蓝，第二张没有该底色。'],
 ['修复把第二个位置写成不存在第零个的问题。','nth-child(2)','nth-child(0)'],
 ['制作交替卡片底色，偶数卡浅绿，第一张有清楚边框。','.card { padding: 16px; }\n.card:nth-child(even) { background: #e7f4ed; }\n.card:first-child { border: 2px solid #1d6b55; }','偶数位置与第一张卡的规则各按结构生效。']),
 c(22,'伪元素、标记与生成内容','用 CSS 补充装饰，不把重要知识只藏在样式里。',[
 'before 和 after 可以生成元素前后的渲染内容，常用于装饰。需要 content 才会按常见写法生成，不是页面里真的增加了一段可提交的 HTML 数据。',
 'marker 可以调整列表标记，first-letter 等则作用于特定渲染片段。单冒号伪类表达状态，双冒号伪元素表达片段，阅读规则时先分清用途。',
 '下面给标题前加一个小星号，再给卡片徽章旁加装饰。正文的主题与课程难度仍在 HTML 中，去掉 CSS 后也应读得懂。',
 '不要把错误原因、价格或整段课程知识只放在 content 里，辅助工具处理与复制体验可能不一致。关键内容应回到真实文档。',
 '检查关掉样式后信息是否仍完整。若丢失的是重要文字，就应调整内容层，而不是继续给伪元素加更多特效。'
 ],'.title::before { content: "✦ "; color: #9a672d; }\n.badge::after { content: " ·"; }\n.card { padding: 16px; }','标题前显示装饰星号，徽章后显示装饰点，原文内容仍在 HTML。',
 [['::before / ::after','元素前后的生成渲染片段。'],['content','常用于指定生成内容。'],['::marker','列表标记的可样式片段。']],
 ['课程核心解释适合只写在 content 中吗？','不适合，应写进真实正文','适合，越难复制越好','只要字体够大就适合','装饰和必要信息应区分。'],
 ['把标题装饰换成一个箭头，保留原标题。','content: "✦ "','content: "→ "','箭头是装饰，主标题文字仍来自 HTML。'],
 ['修复 content 属性名拼错导致装饰不显示。','content: "✦ "','contents: "✦ "'],
 ['用伪元素给卡标题加短装饰线，用真实样式保留文字可读，不能覆盖原文。','.card-title::before { content: "— "; color: #9a672d; }\n.card-title { color: #17364d; }\n.card { padding: 16px; }','装饰线与原始标题并存，必要信息未搬进 CSS。']),
 c(23,'is、where、not 与 has','把选择条件写清，并知道哪些条件会影响特异性。',[
 'is 可以把多个选择条件合在一起，not 排除匹配项，has 按关系判断是否包含或关联某种元素。它们不是运行 JavaScript，也不按自然语言理解内容。',
 'where 的匹配能力类似一组条件，但其本身与参数不贡献特异性，适合容易被组件规则覆盖的基础样式。is、not、has 的特异性处理则与参数有关。',
 '下面先给所有卡片基础底色，再让非入门卡加边框。has 检查卡片确实含有链接后设置留白；浏览器支持需要在目标环境核对。',
 'has 不应被理解成万能的父选择器或状态数据库。它依赖实际 DOM 关系，不能因为一个请求还没完成就凭空知道后台状态。',
 '在开发者工具查看每条规则匹配了谁，再删掉一项条件比较变化。写得更短的选择器不一定更弱，特异性要按明确规则计算。'
 ],':where(.card) { background: #f2f6fa; }\n.card:not([data-level="start"]) { border: 2px solid #254c78; }\n.card:has(.card-link) { padding: 16px; }','所有卡有浅底和留白，非入门卡有深蓝边框。',
 [[':where()','不增加特异性的条件组合。'],[':not()','排除符合条件的元素。'],[':has()','根据相关元素是否匹配判断当前元素。']],
 ['where 的选择条件如何贡献特异性？','整体不贡献特异性','每个条件都变成 id 权重','只看文字长度','where 常用于容易覆盖的基础规则。'],
 ['将边框作用目标改为排除核心卡。','not([data-level="start"])','not([data-level="core"])','只有入门卡取得该边框，基础底色不变。'],
 ['修复 has 里面缺少类选择器符号的问题。',':has(.card-link)',':has(card-link)'],
 ['用低特异性基础规则设置卡片底色，再让拥有 badge 的卡片取得边框。',':where(.card) { background: #edf4fa; padding: 16px; }\n.card:has(.badge) { border: 1px solid #9bb5cc; }','基础规则易覆盖，带徽章的卡片按真实后代关系取得边框。'])
 ]],
 ['层叠、继承与可维护覆盖',[
 c(24,'特异性不是一串简单加分','在同一层叠条件下比较 id、类和类型选择器。',[
 '特异性只在其他层叠条件可比时参与决胜。常见比较先看 id，再看类、属性和伪类，最后看类型与伪元素；不能把所有数量混成一个十进制分数。',
 '组合符和通配符通常不增加特异性。多写几个祖先可能让规则更难维护，却没有修复样式架构问题；where 的零贡献也需要单独记住。',
 '下面 .page .title 有两个类条件，比后写的 .title 更具体，所以深蓝仍生效。顺序在这时没有机会推翻特异性。',
 '内联样式、重要声明和层叠层另有比较位置，不能只凭一个选择器算完整结果。本课先固定同一作者来源、普通声明、同一层来观察。',
 '先解释生效原因，再把规则简化到必要范围。避免为了盖住一个旧问题，不断新增更长的祖先链，最终谁都不敢动 HTML。'
 ],'.page .title { color: #254c78; }\n.title { color: #1d6b55; }','标题仍深蓝，同条件下两个类条件胜过一个类条件。',
 [['特异性','在相关层叠条件一致时比较选择器的具体程度。'],['类/属性/伪类','同一比较层级的条件。'],['类型选择器','如 h1，在类与 id 之后比较。']],
 ['同层普通规则先用 .page .title 指定深蓝，再用 .title 指定绿色。两个选择器都匹配同一标题，后写的绿色为什么没胜出？','深蓝选择器特异性更高','绿色值无效','浏览器不支持绿色','顺序不是所有比较中的第一条件。'],
 ['将高特异性规则改成紫色，预测最终颜色。','#254c78','#644b8d','标题紫色，后面的绿色仍不能覆盖。'],
 ['修复本课意在展示更具体规则却写了错误层级的问题。','.page .title {','.page > .cards > .title {'],
 ['写两条相同特异性的标题规则让绿色最终生效，再解释与原示例的区别。','.title { color: #254c78; }\n.title { color: #1d6b55; }','特异性相同后才比较顺序，因此后写绿色胜出。']),
 c(25,'继承、初始值与 unset','让父级传递合适的文字属性，不误以为所有值都继承。',[
 '文字颜色和字体等属性常会从父级继承，边框和内边距等通常不会。继承是没有更直接声明时的一条取值途径，不意味着父元素样式原封不动复制给孩子。',
 'inherit 明确要求取父级计算值，initial 取属性规范的初始值，unset 按属性是否自然继承选择前两者。它们不能都翻译成“恢复浏览器默认外观”。',
 'revert 会回退到更早的来源层叠结果，revert-layer 则与层叠层有关。真实重置要知道自己想回到哪里，而不是每次出问题就 all:initial。',
 '下面 page 设置文字颜色，卡片继承它，但按钮主动用 inherit 跟随字体。浏览器控件有自己的默认样式，不能凭感觉假设都一样。',
 '检查实际继承链，再为真正不同的组件写局部覆盖。删除重复的颜色声明通常比复制整段父级规则更容易维护。'
 ],'.page { color: #17364d; font-family: sans-serif; }\n.card { padding: 16px; }\n.action { color: inherit; font: inherit; }','卡片正文跟随父级深色，按钮显式继承字体与颜色。',
 [['inherit','取父级该属性的计算值。'],['initial','取该属性的规范初始值。'],['unset','按属性是否继承选择 inherit 或 initial。']],
 ['padding 会像 color 那样自动逐层继承吗？','通常不会','所有属性都继承','只要写中文就继承','是否继承是每个属性自己的规则。'],
 ['把父级文字色改为深绿，观察未局部覆盖的后代。','#17364d','#1d6b55','卡片与按钮颜色跟随父级变绿。'],
 ['修复按钮被强制白色而无法继承深色的问题。','color: inherit','color: white'],
 ['统一页面字体和深蓝正文，让按钮继承这些文字设置，卡片保留独立边框。','.page { color: #254c78; font-family: sans-serif; }\n.action { color: inherit; font: inherit; }\n.card { padding: 12px; border: 1px solid #9bb5cc; }','文字通过继承复用，边框仅作用于卡片。']),
 c(26,'层叠层与重要声明','提前安排样式来源的优先顺序，少用强行覆盖。',[
 'layer 可以把基础、组件、工具等样式分层，再按约定顺序比较。普通作者声明中，后声明的层通常优先于前层，同层内再比较特异性等条件。',
 '未分层的普通作者声明通常高于已分层的普通声明。重要声明还会反转层的优先顺序，因此不能把普通声明的口诀直接套到 !important 上。',
 '下面先声明 base、components 的顺序。即使 base 里的选择器更具体，components 的普通声明仍能在不同层之间胜出，标题变绿。',
 '来源、重要性与过渡等也属于完整层叠的一部分。此例固定在普通作者声明，不把 layer 当作一键压过用户设置的魔法。',
 '在多人项目里先约定层的用途，再加入样式。不要一半放层里一半随意放外面，最后又用重要声明互相争抢。'
 ],'@layer base, components;\n@layer base { .page .title { color: #254c78; } }\n@layer components { .title { color: #1d6b55; } }','标题绿色，components 普通层顺序优先于 base。',
 [['@layer','明确组织层叠层。'],['普通层顺序','后层通常优先于前层，先于选择器特异性比较。'],['!important','改变重要性比较，不是随意修复所有覆盖的常规工具。']],
 ['按 base、components 顺序声明两个层。base 用 .page .title，components 用 .title 设置同一属性，都匹配且没有 !important。为什么 base 的规则仍未胜出？','不同普通层先比较层顺序','类名太长导致无效','layer 会删除选择器','不要跨过层的比较直接只算特异性。'],
 ['将层顺序改为 components、base，保持每层内部规则不变。','@layer base, components;','@layer components, base;','标题变深蓝，因为 base 变成后面的普通层。'],
 ['修复 base 误写成未分层规则的问题。','@layer base { .page .title { color: #254c78; } }','.page .title { color: #254c78; }'],
 ['安排 foundation 与 theme 两层，主题层把标题设为紫色，基础层设深蓝。','@layer foundation, theme;\n@layer foundation { .title { color: #254c78; } }\n@layer theme { .title { color: #644b8d; } }','普通主题层胜出，标题紫色，能指出比较顺序。']),
 c(27,'简写、长写与意外重置','知道一次简写可能覆盖哪些已有设置。',[
 'padding、border、background、font 等有简写形式，能减少重复，却也可能重置没有写出的子属性。简写不是只补上你眼前看到的那个值。',
 'padding 写两个值时，第一个用于上下，第二个用于左右；四个值按上右下左。读复杂简写时先展开，避免把左右与上下理解反。',
 '下面先写 padding-left:32px，随后 padding:12px 16px 会把左侧改为 16px。浏览器没有忘记旧规则，而是后面的简写重新给四边赋值。',
 'background 简写可能重置已有图像等子属性，font 简写也会涉及多项字体设置。只想改背景色时优先直接写 background-color。',
 '调试时看 Computed 的具体子属性，再决定要长写还是简写。适量重复比一条难以猜出副作用的简写更清楚。'
 ],'.card { padding-left: 32px; padding: 12px 16px; border: 1px solid #9bb5cc; }','卡片上下留白 12px、左右 16px，左侧不是 32px。',
 [['两个 padding 值','上下、左右。'],['四个 padding 值','上、右、下、左。'],['简写重置','简写会按自身规则设置相关子属性。']],
 ['同一规则中先写 padding-left: 32px，再写 padding: 12px 16px。最终左内边距是多少？','16px','32px','12px','后面的 padding 简写重新设置左右为 16px。'],
 ['将上下留白改为 20px，左右仍 16px。','padding: 12px 16px','padding: 20px 16px','上下 20px，左右 16px，旧 left 值仍被覆盖。'],
 ['修复把左右留白误写为 6px 的简写。','padding: 12px 16px','padding: 12px 6px'],
 ['给卡片上右下左分别设置 8、12、16、20px，再单独把左侧改为 24px。','.card { padding: 8px 12px 16px 20px; padding-left: 24px; border: 1px solid #9bb5cc; }','最终四边 8、12、16、24px，能按顺序推导。']),
 c(28,'重置默认样式的尺度','只调整真正妨碍设计的默认行为，保留有用语义与反馈。',[
 '浏览器为标题、段落、列表和控件提供默认样式，页面不是从全零开始。重置前先知道要统一什么，比如外边距与盒模型，而不是一口气删除所有可用反馈。',
 '常见项目会统一 border-box、让图片不超过容器，并让控件继承字体。列表项目符号、链接下划线和焦点轮廓是否移除，都应有明确替代方案。',
 '下面只统一尺寸计算、正文边距与控件字体，标题仍是标题，按钮仍可操作。CSS 重置不能创造 HTML 里缺失的标签或提交逻辑。',
 '原生 CSS 嵌套等语法可以按当前目标环境逐步采用，但不等于必须先安装预处理器。本课程示例优先保持清楚的普通规则，复杂能力再按支持情况加上。',
 '验收时先用键盘走完整页，确认重置没有把当前位置删得看不见，再比较不同浏览器的实际外观。'
 ],'*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; }\n.page { padding: 24px; }\nbutton, input, textarea, select { font: inherit; }','页面移除 body 默认边距，元素统一 border-box，控件继承字体。',
 [['浏览器默认样式','没有作者规则时也会影响显示。'],['通配符 *','匹配元素，但伪元素要另行包括。'],['适度重置','统一差异同时保留可用交互。']],
 ['重置时可以无条件删除所有焦点轮廓吗？','不可以，需要清楚替代反馈','可以，越干净越高级','只有深色模式可以','键盘可用性不能为了视觉统一而删除。'],
 ['把主区域留白改为 16px，保持全局盒模型设置。','padding: 24px','padding: 16px','页面仍统一尺寸规则，区域留白为 16px。'],
 ['修复把元素统一成 content-box 的错误重置。','box-sizing: border-box','box-sizing: content-box'],
 ['写最小重置：body 无外边距、所有元素 border-box、页面留白 20px、按钮继承字体。','* { box-sizing: border-box; }\nbody { margin: 0; }\n.page { padding: 20px; }\nbutton { font: inherit; }','重置范围明确，按钮的原生角色与焦点能力保留。'])
 ]],
 ['盒模型、正常流与尺寸',[
 c(2,'盒模型与border-box','分清内容、内边距、边框与外边距的测量口径。',[
 '把课程卡想成一个纸盒：内容在里面，padding 是内容到盒壁的空隙，border 是盒壁，margin 是它和其他盒子的外部距离。',
 '默认 content-box 的 width 只限制内容宽度，左右留白和边框还要加上；border-box 则把内容、留白和边框都纳入声明宽度，margin 仍在外面。',
 '下面宽 220px，左右留白各 20px、边框各 2px，因此内容宽 176px。先手算，再用开发者工具核对，别把外边距也算进同一宽度。',
 'border-box 不会自动修复过长文字和所有最小尺寸约束。空间仍可能不足，需要结合内容、换行和布局检查，不能只背一个全局重置。',
 '修改尺寸时明确你希望改变外框还是内容。独立练习换一组数，保留计算过程，而不是看卡片似乎变大就结束。'
 ],'.card { box-sizing: border-box; width: 220px; padding: 20px; border: 2px solid #9bb5cc; margin-bottom: 12px; }','卡片外边框宽 220px，内容宽 176px，外边距不计入这两个值。',
 [['content-box','width 主要描述内容盒。'],['border-box','width 包含留白与边框。'],['margin','盒子外部间距，不属于 border-box 宽度。']],
 ['width=220、padding=20、border=2，border-box 内容宽多少？','176px','220px','264px','左右各减 20 和 2，总共减 44。'],
 ['把外框改为 240px，预测内容宽度。','width: 220px','width: 240px','外边框 240px，内容宽 196px。'],
 ['修复把尺寸计算规则改成 content-box 的问题。','border-box','content-box'],
 ['做外框 200px、左右 12px 留白、2px 边框的卡，独立推算内容宽度。','.card { box-sizing: border-box; width: 200px; padding: 12px; border: 2px solid #9bb5cc; }','卡片外框宽 200px，内容宽 172px。']),
 c(3,'正常流与块级排版','先让内容自然增长，再决定是否需要特殊布局。',[
 '浏览器默认会安排内容流：常见块级盒子沿垂直方向依次排列，文字在行内换行。很多文章和清单靠正常流就能保持清楚，不必一开始绝对定位。',
 '内容变长时，正常流里的后续元素会自然后移。固定 top 数值把每个区域钉死，往往只能适应一张截图，换一段文字就会重叠。',
 '下面每张 article 保持 block，用留白与边距分开。三张卡文字长短不同，实际高度可以不同，不要求为了对齐把正文裁掉。',
 'display 改变盒子参与布局的方式，不改变 HTML 原有语义。把 article 设置成 inline 也不会在语义上变成一段普通文字。',
 '用本地 HTML 增加一句说明，观察卡片高度与后续按钮位置。内容能正常推动布局，是判断页面是否稳健的第一步。'
 ],'.page { padding: 24px; }\n.card { display: block; margin-block: 12px; padding: 16px; background: #e7eff7; }','三张卡沿垂直方向排列，各自高度随内容自然增长。',
 [['正常流','按文档和布局规则自然排列内容。'],['display:block','产生块级外部布局行为。'],['内容增长','后续正常流元素会随前面高度变化而后移。']],
 ['正文多一行时，稳健的普通文章布局应该怎样？','后续内容自然后移','所有区域继续固定在原 top','隐藏新增文字','让布局服从内容比固定截图更可靠。'],
 ['把卡片上下间距改为 20px。','margin-block: 12px','margin-block: 20px','卡片之间留白增大，仍保持自然排列。'],
 ['修复卡片被隐藏的显示方式。','display: block','display: none'],
 ['为同一列表做紧凑版：卡片 block、8px 外边距、12px 内边距，允许自然高度。','.card { display: block; margin-block: 8px; padding: 12px; background: #edf4fa; }','列表自然排列且更紧凑，没有固定高度和绝对坐标。']),
 c(29,'宽高、最小值与最大值','把可用空间、内容与尺寸约束同时纳入考虑。',[
 'width 和 height 给出偏好尺寸，min-width、max-width 等限制取值范围。宽度不是唯一条件，父容器与布局模式也会影响最终使用尺寸。',
 '卡片希望最多 360px，但窄屏应跟随父容器收缩，可以用 width:100% 配合 max-width。加 border-box 后，留白与边框不会额外把总宽撑出。',
 '内容高度不固定时优先允许自动增长。height:80px 不会替你删掉多余文字，实际可能溢出或被裁切，所以正文不该为了整齐随意固定高度。',
 '百分比高度需要明确参照条件，父级没有可解析高度时不一定按直觉工作。先解决自然内容与宽度，再引入真正需要的高度约束。',
 '本例在宽屏保持较窄卡片，在窄屏不超过容器。实际测试至少两种宽度，再增加长标题，判断需要换行还是局部滚动。'
 ],'.page { padding: 16px; }\n.card { box-sizing: border-box; width: 100%; max-width: 360px; min-height: 80px; padding: 16px; border: 1px solid #9bb5cc; margin-bottom: 12px; }','卡片最多 360px，较窄时跟随容器收缩，高度至少 80px 但可增长。',
 [['max-width','限制最大宽度。'],['min-height','设置最低高度，不强制裁掉更多内容。'],['百分比参照','相对尺寸依赖具体布局中的参照尺寸。']],
 ['希望正文至少 80px 高且可继续增长，应优先用什么？','min-height:80px','height:80px 再隐藏所有溢出','把字号缩成 1px','最小高度与固定高度表达不同需求。'],
 ['把最大卡片宽度调整为 420px。','max-width: 360px','max-width: 420px','宽屏最大 420px，窄屏仍不超过容器。'],
 ['修复最小宽度强行撑开窄屏的问题。','width: 100%','width: 100%; min-width: 800px'],
 ['设置最大 320px 的卡片，窄屏占满可用宽度，至少高 100px，内容可自然增加。','.card { box-sizing: border-box; width: 100%; max-width: 320px; min-height: 100px; padding: 16px; border: 1px solid #9bb5cc; }','宽高约束与内容增长兼容，不以裁切冒充响应式。']),
 c(30,'行内、inline-block 与 display:none','根据盒子行为理解宽高、换行和隐藏。',[
 '行内内容参与一行文字的排版，普通非替换行内盒的 width、height 并不像块级盒那样直接决定尺寸。链接和 span 的默认行为要结合这一点观察。',
 'inline-block 可以在行内排列，同时使用类似块盒的尺寸规则。它不是 Flex 的另一个名字，元素之间的空白、基线与换行仍有自己的行为。',
 'display:none 不仅使内容不可见，也不保留原来的布局空间；visibility:hidden 通常保留空间。两者对辅助工具与交互的影响也不能只按透明度理解。',
 '下面徽章改为 inline-block，设置留白与最小宽度，仍留在文本流中。不要为了把一个词变成按钮，就认为它已经拥有真实按钮的键盘行为。',
 '试着改变徽章宽度，再比较普通 inline。需要隐藏重要内容时先明确需求，别让页面视觉干净了、知识却被删得找不到。'
 ],'.badge { display: inline-block; min-width: 48px; padding: 4px 8px; background: #e7eff7; }\n.card { padding: 12px; }','徽章在行内占据可设置留白和最小宽度的盒子，卡片仍是正常流。',
 [['inline-block','行内排列但可设置盒子尺寸的显示方式。'],['display:none','不产生原有布局盒。'],['visibility:hidden','通常保留空间但隐藏绘制与相关交互。']],
 ['想隐藏元素且不保留原布局空位，常用什么？','display:none','visibility:hidden 一定不留空间','只把颜色改透明就完全一样','不同隐藏方式对布局与可用性影响不同。'],
 ['把徽章最小宽度改为 64px。','min-width: 48px','min-width: 64px','徽章至少 64px 内容宽，仍可正常参与换行。'],
 ['修复徽章被完全移出布局的问题。','display: inline-block','display: none'],
 ['做一个行内标签：inline-block、左右 10px 留白、上下 4px 留白，保留真实文字。','.badge { display: inline-block; padding: 4px 10px; border: 1px solid #9bb5cc; border-radius: 4px; }','标签形成独立外观但未冒充额外按钮逻辑。']),
 c(31,'外边距折叠、浮动与 BFC','解释看起来没有相加的间距和包不住浮动的父盒。',[
 '普通块布局中，相邻垂直外边距在满足条件时会折叠，两个正值常取较大者而非相加。不是所有方向和所有布局都折叠，Flex 与 Grid 项目有不同规则。',
 '父子之间的外边距也可能在特定条件下折叠，看起来像孩子把父级推开。先检查边框、内边距与格式化上下文，别马上加负 margin 反向补偿。',
 '浮动最初用于让文字绕排图像，不是现代应用整页布局的首选。父盒只含浮动时，正常流高度可能包不住它；flow-root 可建立新的块格式化上下文。',
 '下面小色块浮动，父盒使用 flow-root 包含它，边框完整围住内容。overflow:hidden 有时也改变格式化环境，但可能把需要可见的内容一起裁掉。',
 '本地分别关闭 flow-root、增加文字，再观察父盒高度。理解原因后再选择方案，不把清浮动技巧当作所有布局问题的固定答案。'
 ],'.float-box { display: flow-root; padding: 12px; border: 2px solid #9bb5cc; }\n.float { float: left; width: 80px; height: 80px; margin-right: 12px; background: #cce7ff; }','flow-root 父盒包含 80px 浮动色块，边框不塌成只围短文字。',
 [['外边距折叠','满足条件时垂直 margin 合并而非简单相加。'],['float','使内容浮到一侧并允许文字绕排。'],['flow-root','建立新的块格式化上下文。']],
 ['两个普通正垂直 margin 折叠时，一般怎样计算？','常取较大值，需满足折叠条件','永远相加','永远取零','先确认布局条件，再讨论合并规则。'],
 ['把浮动色块尺寸统一改为 100px。','80px','100px','色块 100×100，父盒仍包含它。'],
 ['修复父盒不再建立独立块格式化上下文的问题。','display: flow-root','display: block'],
 ['为同一结构设置 60px 左浮动图块与 16px 文字间距，父盒明确包含浮动。','.float-box { display: flow-root; padding: 16px; border: 1px solid #9bb5cc; }\n.float { float: left; width: 60px; height: 60px; margin-right: 16px; background: #e7f4ed; }','父盒高度包住图块，文字绕排，间距可观察。'],'<main class="page"><h1 class="title">图文绕排</h1><div class="float-box"><div class="float" aria-label="示意色块"></div><p>这里是一段短说明。</p></div></main>'),
 c(32,'比例、替换元素与内容约束','把预期比例和内容是否装得下分开检查。',[
 'aspect-ratio 提供宽高比例，常用于图片框和视频框先保留位置。写 2/1 表示宽约为高的两倍，但内容、最小尺寸和明确宽高仍可能改变最终结果。',
 '如果宽高都已明确，比例通常不再替你重新计算。只给宽度、允许高度由比例决定，才能直接观察某一维如何推导。',
 '图片等替换元素有自己的固有尺寸，普通 div 没有同样来源。先区分外框比例与图片内部如何裁切，后者需要 object-fit 等规则。',
 '下面示意框宽 240px、比例 2:1，没有复杂内容干扰，预期高 120px。我们刻意用简单内容先理解规则，再在真实卡片中考虑溢出。',
 '不要为了符合封面比例裁掉需要阅读的正文。比例适合视觉资源区域，长文章应允许自然高度，最终仍按内容用途判断。'
 ],'.ratio-box { width: 240px; aspect-ratio: 2 / 1; background: #cce7ff; border: 0; }','示意框宽 240px、高 120px，文字在框内而非被当作整篇正文裁切。',
 [['aspect-ratio','偏好的宽高比例。'],['固有尺寸','图片等资源本身提供的尺寸信息。'],['内容约束','真实内容与最小尺寸也影响最终布局。']],
 ['宽 240px、比例 2:1 的简单空框预期多高？','120px','480px','240px','宽除以 2 得到高 120。'],
 ['把比例改为 3:2，宽度不变。','2 / 1','3 / 2','简单示意框宽 240px、高 160px。'],
 ['修复把宽高比例写反的问题。','2 / 1','1 / 2'],
 ['给同一示意框做宽 300px、比例 3:1 的横幅，背景浅绿。','.ratio-box { width: 300px; aspect-ratio: 3 / 1; background: #e7f4ed; }','框宽 300px、高 100px，不为正文设置固定裁切高度。'],'<main class="page"><h1 class="title">比例实验</h1><div class="ratio-box">示意框</div></main>')
 ]],
 ['长度、字体与舒适阅读',[
 c(7,'相对单位与可读宽度','按参照对象选择 px、rem、em 和百分比。',[
 'px 是 CSS 像素，不等于在所有设备上都占一个物理像素。rem 相对根元素字号，em 的参照与使用属性有关，百分比也需按对应属性规则理解。',
 'font-size 的 em 常相对父级字号，其他许多 em 长度相对元素自己的字号。嵌套多层后可能连乘增长，不应把 em 简单记成“都相对根字号”。',
 '下面明确根字号为 16px，主标题 2rem 即 32px。正文限制阅读宽度并居中，行高使用无单位数值，用户放大内容时也能自然增长。',
 '本例固定根字号只是为了演示计算，真实站点应尊重用户设置和缩放。不要为了保持截图比例禁用浏览器缩放。',
 '分别改根字号和标题的 rem 值，预测哪一部分跟着变化。较长文章不要横跨整个超宽屏，合适的行长能减少读行负担。'
 ],':root { font-size: 16px; }\n.page { max-width: 60rem; margin-inline: auto; padding: 1rem; line-height: 1.7; }\n.title { font-size: 2rem; }','根字号 16px 时主标题 32px，主区域最大 60rem 并居中。',
 [['rem','相对根元素字号。'],['em','根据属性相对父级字号或自身字号等参照。'],['无单位行高','以当前字号的倍率计算。']],
 ['根字号 16px 时，2rem 等于多少 CSS 像素？','32px','2px','16px','rem 与根字号相乘。'],
 ['只把根字号改成 20px，预测标题大小。','font-size: 16px','font-size: 20px','标题变 40px，rem 留白与最大宽度也按根字号变化。'],
 ['修复把标题单位改成几乎不可读的像素值。','font-size: 2rem','font-size: 2px'],
 ['为读书笔记设置最大 48rem 阅读宽度、1.5rem 留白、2rem 标题与 1.8 行高。','.page { max-width: 48rem; margin-inline: auto; padding: 1.5rem; line-height: 1.8; }\n.title { font-size: 2rem; }','文字和留白使用明确相对参照，阅读区不无限拉长。'],text),
 c(33,'calc、min、max 与 clamp','在明确边界之间表达弹性尺寸。',[
 'calc 可以在同一表达式里组合不同单位，例如 100% 减去 32px。加减号两侧应保留空格，不能随便把运算写成难以解析的连续字符。',
 'min 取较小值，max 取较大值，clamp 则给出最小、偏好和最大三项。它们是尺寸函数，不是随机挑一个看起来顺眼的数。',
 '下面标题在 1.5rem 到 2.5rem 之间按视口变化，页面宽度取 90% 与 60rem 中较小者。即使超宽屏也不会无限放大。',
 'clamp 的偏好表达式仍需实际测试，最小字号不应该小到难读。数学上可解析的尺寸，并不代表学习页面一定舒适。',
 '将窗口从窄变宽，记录标题最终值是否仍在边界内。选择这些函数是为了让内容更稳健，不是替代对长标题的检查。'
 ],'.page { width: min(90%, 60rem); margin-inline: auto; }\n.title { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n.card { padding: calc(8px + 1vw); }','阅读区有最大宽度，标题字号在 1.5—2.5rem 范围内变化。',
 [['calc()','组合可兼容的数值和单位进行计算。'],['min() / max()','按比较选择较小或较大值。'],['clamp()','最小、偏好、最大三项约束。']],
 ['clamp(1.5rem,4vw,2.5rem) 的最后一项是什么？','最大值','最小值','固定每秒变化量','偏好值变化也受到最小和最大值约束。'],
 ['把标题最大字号提高到 3rem，其他约束不变。','4vw, 2.5rem','4vw, 3rem','字号上限为 3rem，窄屏仍不低于 1.5rem。'],
 ['修复 calc 加法两侧缺少必要空格的问题。','calc(8px + 1vw)','calc(8px+1vw)'],
 ['设置页面宽度不超过 52rem 且窄屏占 92%，标题在 1.4—2.4rem 间变化。','.page { width: min(92%, 52rem); margin-inline: auto; }\n.title { font-size: clamp(1.4rem, 5vw, 2.4rem); }','页面与标题各有明确边界，可用不同窗口验证。']),
 c(34,'字体栈与真实字体加载','选择清楚的回退顺序，不把声明字体名当成已经下载。',[
 'font-family 可以列出一串候选，浏览器按字符和可用字体选择。中文、英文和符号可能由不同字体绘制，因此不能只看某个英文标题就断定整页采用同一文件。',
 '通用族如 sans-serif 提供最后回退，带空格的具体字体名通常用引号包住。系统里没有某个字体时，声明不会凭空创造该字体。',
 '网络字体可用 @font-face 声明地址和显示策略，仍需真实文件、授权、正确响应与加载验证。本站预览禁止外部字体请求，所以本课先用系统回退。',
 'font-display:swap 等策略影响加载期间显示，不保证没有字体切换和布局变化。写好后要用 Network 与实际渲染字体面板核对。',
 '下面优先系统界面字体，再尝试中文常见字体和通用无衬线。测试长段落与不同字符，不为了一个华丽字体牺牲读课的舒适感。'
 ],'.page { font-family: system-ui, "Microsoft YaHei", sans-serif; line-height: 1.7; }\n.title { font-family: inherit; }','页面使用可用的系统或中文回退字体，没有请求虚构的网络字体。',
 [['字体栈','按可用情况提供字体回退。'],['sans-serif','通用无衬线字体族。'],['@font-face','关联真实字体资源，不自动授予许可和下载成功。']],
 ['写上某个不存在的字体名，会自动生成它吗？','不会，会寻找后续可用回退','会，用 AI 自动补齐','只要加引号就会','字体声明与文件实际可用性不同。'],
 ['给页面改用等宽通用字体，比较文字占宽。','system-ui, "Microsoft YaHei", sans-serif','monospace','页面采用可用的等宽回退，实际字符表现需观察。'],
 ['修复缺少通用回退且只指定不存在字体的问题。','system-ui, "Microsoft YaHei", sans-serif','"Xingkong-Not-Installed"'],
 ['为笔记页建立系统无衬线字体栈，同时让代码块使用 monospace。','.page { font-family: system-ui, sans-serif; line-height: 1.7; }\n.code { font-family: monospace; }','正文与代码分别选择合适字体族，不依赖外部字体文件。'],text),
 c(35,'字号、字重与文字层级','用少量稳定层级突出主题，不让所有文字一样重。',[
 'font-size 控制字号，font-weight 控制字重。数值更大通常表示更粗，但实际可用粗细由字体资源决定，浏览器可能合成不具备的字重。',
 '标题、正文和辅助说明应有可区分又克制的层级。不要把每段都加粗加大，否则读者无法判断真正的重点。',
 '下面主标题 2rem、卡片标题 1.25rem，正文维持自然字号，徽章更小。大小只表达视觉层次，HTML 仍需保持正确标题结构。',
 'letter-spacing 可以影响字间距，但过密或过疏都可能伤害中文和长段落可读性。不要照搬展示海报的设置到整页讲义。',
 '放大页面并换长标题，确认没有固定高度挡住文字。比较是否能一眼区分主主题、各张课程名与普通解释。'
 ],'.title { font-size: 2rem; font-weight: 700; }\n.card-title { font-size: 1.25rem; font-weight: 600; }\n.badge { font-size: 0.875rem; }\n.card { padding: 16px; }','主标题、卡标题、徽章具有明确的视觉层级，语义结构未变。',
 [['font-size','字号，不创造标题语义。'],['font-weight','字重，可用效果取决于字体。'],['视觉层级','帮助读者区分主次而不让所有内容都抢眼。']],
 ['所有段落都设成最大最粗，重点一定更清楚吗？','不一定，容易失去主次','一定，越大越明确','会自动生成知识总结','有限而稳定的层级更利于阅读。'],
 ['将卡片标题调为 1.5rem，主标题不变。','font-size: 1.25rem','font-size: 1.5rem','卡标题增大但仍能与主标题区分。'],
 ['修复主标题被设成 0 字号的问题。','font-size: 2rem','font-size: 0'],
 ['做紧凑阅读层级：主标题 1.8rem/700、卡标题 1.2rem/600，徽章 0.8rem。','.title { font-size: 1.8rem; font-weight: 700; }\n.card-title { font-size: 1.2rem; font-weight: 600; }\n.badge { font-size: .8rem; }','三个层级不同，长文字仍可正常换行。']),
 c(36,'行高、空白与代码换行','区别文字行距、段落间距和保留源码格式。',[
 'line-height 决定一行文字的行框高度，不等于段落间距。正文可以用无单位倍率，让后代不同字号按自己的大小计算合适行高。',
 'margin-block 控制段落之间的距离。把行高设很大来分开段落，会让每一行都过分松散，不能替代这两个层次的安排。',
 'white-space 影响空白折叠和换行，pre 保留格式但可能很宽，pre-wrap 保留空白同时允许换行。代码要保格式还是横向滚动，应根据任务决定。',
 '下面正文行高 1.8、段落留白 1em，代码使用 pre-wrap。较长说明自然增加高度，而不是在固定行数里裁切重要信息。',
 '实际缩窄页面并放大字体，观察每行、段落与代码分别怎样变化。不要只在大屏看起来整齐，就把长课文判为可读。'
 ],'.reading { font-size: 1rem; line-height: 1.8; }\n.para { margin-block: 1em; }\n.code { white-space: pre-wrap; overflow-wrap: anywhere; background: #edf4fa; padding: 12px; }','正文行距与段落间距分开设置，代码保留换行且可在窄处继续折行。',
 [['line-height','行框高度规则。'],['margin-block','沿块方向的外边距。'],['white-space:pre-wrap','保留空白并允许换行。']],
 ['希望分开两段而不拉大每行距离，应主要调什么？','段落 margin','把所有行高设成 5','把文字变透明','行内与段落之间是不同层次的间距。'],
 ['把正文行高从 1.8 调为 1.6。','line-height: 1.8','line-height: 1.6','正文更紧凑，段落外边距不变。'],
 ['修复正文几乎重叠的行高。','line-height: 1.8','line-height: 0.5'],
 ['为同一笔记设置 1.75 行高、每段 0.8em 外边距，代码保留格式并独立横向滚动。','.reading { line-height: 1.75; }\n.para { margin-block: .8em; }\n.code { white-space: pre; overflow-x: auto; padding: 12px; background: #edf4fa; }','正文可读，代码长行在自己的区域滚动，不撑开整页。'],text),
 c(37,'文本装饰、对齐与列表标记','让链接、步骤和重点有清楚的视觉线索。',[
 '链接不应只靠颜色区分，可以保留下划线或其他可靠提示。text-decoration 控制文字装饰，不能代替 a 的真实 href 和键盘导航。',
 'text-align 表示行内内容的对齐方式，不会把整个块盒自动移到页面中央。整篇长文居中通常难以逐行阅读，应按内容用途选择。',
 '列表标记可以使用 list-style-type 和 marker 调整，但项目顺序与内容仍应在 HTML 中。去掉所有标记前先考虑步骤关系是否还清楚。',
 '下面正文靠起始侧对齐，资料链接带下划线，步骤使用十进制编号。重点 note 有文字与边框，不只依赖单一颜色。',
 '测试时暂时忽略颜色，看用户是否还能找到链接和步骤。不要用样式把一个普通 span 伪装成实际上无法访问的链接。'
 ],'.reading { text-align: start; line-height: 1.7; }\n.reading a { text-decoration: underline; text-underline-offset: .2em; color: #254c78; }\n.steps { list-style-type: decimal; }\n.note { border-inline-start: 3px solid #9a672d; padding-inline-start: 12px; }','正文自然对齐，链接有下划线，步骤保留编号，提醒有结构化强调。',
 [['text-align','对齐行内内容，不移动整个外部块盒。'],['text-decoration','文字装饰，例如下划线。'],['list-style-type','列表标记形式，不改变实际内容顺序。']],
 ['text-align:center 会自动把整个宽度固定的块盒居中吗？','不会，它主要对齐盒内行内内容','会，总能居中外框','会让元素脱离正常流','外框位置与内部文字对齐要分开。'],
 ['将编号从数字换成小写字母，仍保留有序含义。','list-style-type: decimal','list-style-type: lower-alpha','步骤视觉标记变成 a、b、c。'],
 ['修复资料链接完全移除可识别装饰的问题。','text-decoration: underline','text-decoration: none'],
 ['设计阅读页：正文起始对齐，链接保留下划线，提醒左侧边框，步骤用小写罗马数字。','.reading { text-align: start; line-height: 1.7; }\n.reading a { color: #1d6b55; text-decoration: underline; }\n.note { border-inline-start: 3px solid #1d6b55; padding-inline-start: 12px; }\n.steps { list-style-type: lower-roman; }','链接、提示与步骤各有易识别线索，语义仍由 HTML 提供。'],text)
 ]],
 ['颜色、图像与有节制的装饰',[
 c(38,'颜色、透明度与可辨认的信息','同时检查前景和背景，不只挑一个漂亮色值。',[
 '颜色可以用十六进制、rgb、hsl 等形式表达，都是对颜色的描述方式。选择哪一种不会自动决定可读性，文字必须与实际背景一起检查。',
 '带透明度的颜色会与后方内容混合，最终颜色取决于背景。opacity 则通常影响整个元素及其后代，可能把原本清楚的文字一起变淡。',
 '下面使用深色文字与浅色卡片底，徽章有边框和“入门/核心”文字。即使不靠颜色，也能知道它表达的是哪一种课程层级。',
 '使用对比度工具按适用标准检查真实组合，不凭“感觉够深”判定合格。背景图片或透明层变化时要重新核对，而不是只查一个静态色值。',
 '不要用红绿颜色单独表示对错，旁边仍应有文字或图标说明。教学重点应容易识别，而不是给学生再加一道猜颜色的题。'
 ],'.card { color: #17364d; background: #edf4fa; padding: 16px; }\n.badge { color: #17364d; border: 1px solid #325c86; padding: 2px 6px; }','卡片文字与浅底清楚分离，徽章保留文字和边框线索。',
 [['color / background','前景与背景应成对检查。'],['透明颜色','与后面的背景混合。'],['opacity','影响整体及后代，不能只当背景透明。']],
 ['只用红与绿表示对错，主要问题是什么？','信息依赖辨色，缺少其他线索','颜色名字太短','浏览器一定无法显示','状态应有文字等冗余表达。'],
 ['把卡片底色换成浅暖色，文字仍保持深色。','#edf4fa','#fff4e6','背景变暖，仍需实测前景对比。'],
 ['修复把正文改得与背景几乎同色的问题。','color: #17364d','color: #edf4fa'],
 ['设计清楚的浅绿色卡：深绿文字、浅绿底、带深边框徽章，保留原始层级文字。','.card { color: #174b39; background: #edf7f1; padding: 16px; }\n.badge { border: 1px solid #1d6b55; padding: 2px 6px; }','信息不只靠颜色，实际组合可用工具继续核对。']),
 c(39,'背景色、渐变与多层背景','把装饰放在内容后面，并知道哪一层在上面。',[
 'background-color 是底色，background-image 可以是图片或渐变。渐变是浏览器按规则绘制的图像，不需要额外下载照片，也不会自动成为可替代正文的信息。',
 '多层背景用逗号分隔，先写的图像层通常在后写图像层上面，背景色位于这些图像后方。不要把这个顺序与盒子 z-index 混在一起。',
 '下面卡片使用从浅蓝到白的线性渐变，仍给出底色。颜色变化保持轻微，避免背景的高反差抢走课程文字注意力。',
 '背景图没有 img 的 alt，不能承载唯一的流程或公式解释。知识图要放在有文字替代的内容层，装饰背景可以只负责氛围。',
 '修改渐变方向与颜色后，在正文最浅和最深位置都看一下对比。单看一块空背景好看，不代表铺上长文后仍舒服。'
 ],'.page { padding: 24px; }\n.card { padding: 20px; background-color: #edf4fa; background-image: linear-gradient(120deg, #e7eff7, #ffffff); margin-bottom: 12px; }','卡片由浅蓝渐变到白，正文不因装饰而消失。',
 [['linear-gradient()','生成线性渐变图像。'],['background-color','图像背后的底色。'],['背景与正文','装饰不应承担唯一的教学信息。']],
 ['一张重要流程图只做 CSS 背景就够了吗？','不够，需要内容层与文字替代','够，背景自带 alt','只要图片够大就够','背景缺少普通内容图像的替代语义。'],
 ['把渐变方向改为 180deg，比较起止方向。','120deg','180deg','颜色保持不变，渐变方向改为 180deg。'],
 ['修复渐变函数名拼错的问题。','linear-gradient','linear-gradent'],
 ['给卡片做从白到浅暖色的轻渐变，同时保留浅暖色底和深色文字。','.card { color: #513b2a; padding: 20px; background-color: #fff4e6; background-image: linear-gradient(180deg, #ffffff, #fff4e6); }','渐变辅助层次，文字与信息仍清楚。']),
 c(40,'object-fit 与图片框比例','区分图片外框尺寸和图像内部如何缩放裁切。',[
 '设置 img 的宽高决定外框，object-fit 决定图像怎样填进这个框。cover 尽量铺满并可能裁切，contain 尽量完整显示但可能留下空白。',
 'object-position 控制在框内的对齐位置，常用于保护主体。它不能把已经裁掉的内容变成另一张图片，也不是替代响应式图片素材选择。',
 '本例内置一张 2:1 示意图，放进 180×180 的方框。cover 会裁掉左右部分；改成 contain 后可看完整图像，上下可能留出区域。',
 '知识图含文字和箭头时通常要优先完整可读，不能为了统一卡片封面比例把关键节点裁掉。照片封面与教学流程图应采用不同取舍。',
 '示意资源是本地数据图像，不请求外网。测量外框与观察内部内容两件事都要做，不能只检查宽高属性就说构图正确。'
 ],'.photo { width: 180px; height: 180px; object-fit: cover; object-position: center; border: 1px solid #9bb5cc; }','2:1 图像放进方框，cover 铺满并裁切部分左右内容。',
 [['object-fit:cover','铺满框，可能裁切。'],['object-fit:contain','完整放入框，可能留白。'],['object-position','决定图像在框中的对齐位置。']],
 ['包含关键文字的完整知识图更应先考虑什么？','是否完整可读，而非一律 cover','所有图片一律裁成方形','把 alt 删除','图片用途决定裁切是否可接受。'],
 ['让示意图完整显示在方框中。','object-fit: cover','object-fit: contain','完整 2:1 示意图可见，方框可能有留白。'],
 ['修复图像被拉伸变形的问题。','object-fit: cover','object-fit: fill'],
 ['为同一图做 240×160 的框，完整显示并居中，保留边框。','.photo { width: 240px; height: 160px; object-fit: contain; object-position: center; border: 1px solid #9bb5cc; }','外框 240×160，原图比例不被扭曲，信息保持完整。'],'<main class="page"><h1 class="title">图片适配</h1><img class="photo" width="400" height="200" alt="宽图两侧各有一个节点" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22200%22%3E%3Crect width=%22400%22 height=%22200%22 fill=%22%23edf4fa%22/%3E%3Ccircle cx=%2270%22 cy=%22100%22 r=%2240%22 fill=%22%23254c78%22/%3E%3Ccircle cx=%22330%22 cy=%22100%22 r=%2240%22 fill=%22%231d6b55%22/%3E%3C/svg%3E"><p>两个节点都属于图像信息，按用途判断是否允许裁切。</p></main>'),
 c(41,'边框、圆角与阴影的尺度','用克制层次区分区域，不让装饰代替间距。',[
 'border 占盒模型空间，border-radius 圆滑角部，box-shadow 绘制阴影。它们改变外观的方式不同，阴影通常不计入普通布局占用尺寸。',
 '阴影常写水平偏移、垂直偏移、模糊与颜色，扩展半径也可参与。不是数值越大越高级，过重阴影会让每张卡都像浮起来的弹窗。',
 '下面用细边框、小圆角与轻阴影区分卡片，同时保留足够留白。真正的层次主要来自分组和距离，阴影只做辅助。',
 '圆角不一定自动裁掉所有后代内容，图片和溢出需要另外检查。不要为了圆角一律 overflow:hidden，可能裁掉焦点轮廓或弹出内容。',
 '尝试去掉阴影，看信息是否仍清楚。若只有浓重特效才能区分区域，应先回到结构、底色和留白。'
 ],'.card { padding: 20px; margin-bottom: 16px; border: 1px solid #b8cbdc; border-radius: 12px; box-shadow: 0 4px 12px rgb(23 54 77 / .08); }','卡片有细边框、12px 圆角与轻阴影，留白仍承担主要分组。',
 [['border','计入尺寸的边框。'],['border-radius','边角曲率，不自动等于所有内容都裁切。'],['box-shadow','通常不改变普通布局占用尺寸的阴影。']],
 ['阴影加大后，后面的正常流盒子一定自动让出同等空间吗？','不会，阴影通常不这样占布局空间','一定会','只有中文页面会','视觉延伸与盒子占用要分开。'],
 ['把圆角调为 8px，其他层次不变。','border-radius: 12px','border-radius: 8px','卡片圆角更克制，留白与边框不变。'],
 ['修复阴影颜色完全不透明导致过重的问题。','rgb(23 54 77 / .08)','rgb(23 54 77 / 1)'],
 ['做无阴影卡片：16px 留白、1px 边框、10px 圆角，仍能看清分组。','.card { padding: 16px; margin-bottom: 12px; border: 1px solid #9bb5cc; border-radius: 10px; box-shadow: none; }','通过边框和间距建立层次，不依赖浓重阴影。']),
 c(42,'outline 与不移动布局的强调','保留键盘提示，并区分轮廓和普通边框。',[
 'outline 常用于焦点提示，通常画在边框外而不占普通布局空间。border 则属于盒模型，状态切换时突然增加边框可能使尺寸或内容区域变化。',
 'outline-offset 可以把轮廓与元素边缘分开，减少与原边框混在一起。轮廓不一定完全矩形，具体绘制也依赖浏览器。',
 '下面按钮一直保留 1px 边框，键盘需要显示焦点时出现额外 3px 轮廓。操作位置能看见，又不靠把按钮推走制造反馈。',
 '父容器裁切可能把外侧轮廓截断，所以检查焦点时要看完整上下文。只给 hover 加阴影并不能帮助不用鼠标的人。',
 '用 Tab 到按钮，再继续移走，观察出现与消失。不要用全局 outline:none 把默认提示删掉后忘了替代。'
 ],'.action { padding: 12px 20px; border: 1px solid #325c86; background: white; }\n.action:focus-visible { outline: 3px solid #9a672d; outline-offset: 4px; }','键盘聚焦时有偏移 4px 的 3px 轮廓，按钮普通布局尺寸不因轮廓改变。',
 [['outline','常不参与盒模型占宽的外侧轮廓。'],['outline-offset','轮廓与元素边缘的距离。'],[':focus-visible','按浏览器判断显示合适的焦点反馈。']],
 ['为什么焦点提示常选择 outline？','容易显示又通常不挤占普通布局','可以替代所有键盘逻辑','它会自动保存课程','视觉提示不应让操作目标突然移动。'],
 ['把轮廓偏移改为 2px。','outline-offset: 4px','outline-offset: 2px','焦点轮廓更靠近按钮，仍清楚可见。'],
 ['恢复被移除的焦点轮廓。','outline: 3px solid #9a672d','outline: none'],
 ['为按钮做深蓝文字、细边框和绿色键盘轮廓，保持合适留白。','.action { color: #254c78; padding: 12px 18px; border: 1px solid #325c86; }\n.action:focus-visible { outline: 3px solid #1d6b55; outline-offset: 3px; }','按钮与焦点分别清楚，轮廓不被布局变化替代。']),
 c(43,'逻辑属性与书写方向','让起始和结束侧跟随语言方向，不把左边硬记成开头。',[
 'margin-left 把方向固定为物理左侧，margin-inline-start 表达行内起始侧。中文横排常从左开始，但阿拉伯语等方向可能不同，逻辑属性更贴近内容关系。',
 'block 方向沿块排列，inline 方向沿文字行展开；writing-mode 改变书写模式后，它们与上下左右的对应也会变化。不要把 block 永远等同于垂直。',
 '下面为卡片设置行内留白和块方向间距，提示线放在起始侧。切换 dir 时能观察提示线随方向变化，而不是永远钉在左侧。',
 '逻辑属性不自动解决翻译、图标朝向或所有国际化问题。语义方向应由合适的 HTML 语言和方向声明配合，不能只凭颜色推断。',
 '实际对照横排和右到左场景，确认文字与导航次序仍合理。用逻辑属性是为了减少方向假设，不是增加一套难记的新名字。'
 ],'.card { padding-inline: 20px; padding-block: 12px; margin-block-end: 12px; border-inline-start: 3px solid #254c78; background: #edf4fa; }','卡片行内留白 20px、块方向 12px，强调边框位于行内起始侧。',
 [['inline / block','随书写模式决定的两条布局方向。'],['padding-inline','沿行内轴两侧的留白。'],['border-inline-start','行内起始侧的边框。']],
 ['inline-start 在所有语言里永远是左侧吗？','不是，要看方向和书写模式','永远是左侧','只由窗口宽度决定','逻辑方向需要结合文档环境。'],
 ['把卡片行内留白改为 28px。','padding-inline: 20px','padding-inline: 28px','行内两侧留白为 28px，块方向不变。'],
 ['修复强调线不再跟随起始方向的问题。','border-inline-start: 3px','border-left: 3px'],
 ['给卡片块方向 16px、行内 24px 留白，结束侧放 2px 边框，保留内容自然排列。','.card { padding-block: 16px; padding-inline: 24px; margin-block-end: 12px; border-inline-end: 2px solid #1d6b55; }','尺寸按逻辑方向表达，强调线位于行内结束侧。'])
 ]],
 ['Flex：从轴向到空间分配',[
 c(4,'Flex：一条主轴上的布局','先明确父容器和直接项目，再观察主轴排列。',[
 'Flex 适合一行或一列中的布局，比如导航、按钮组和一排卡片。给父容器 display:flex 后，直接子元素成为项目，不是所有后代都自动平铺。',
 '主轴由 flex-direction 决定，交叉轴与它垂直。justify-content 沿主轴分配剩余空间，align-items 沿交叉轴对齐，不能永远把它们记成水平与垂直。',
 '下面三张卡允许换行，gap 提供统一间距。它们保留原来的内容顺序，窗口变窄时进入下一行，不靠固定绝对坐标。',
 '默认项目会受到自身内容最小尺寸影响，真正的弹性宽度还涉及 basis、grow 与 shrink。后续逐个实验，不让一条 flex 简写包办所有理解。',
 '先在窄宽之间切换，数卡片是否仍完整可见。若某项撑开页面，检查内容与最小宽度，而不急着隐藏整页溢出。'
 ],'.cards { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; }\n.card { padding: 16px; background: #e7eff7; min-width: 120px; }','直接卡片沿主轴排列，空间不足时可换行，项目间距 16px。',
 [['display:flex','在父容器启用弹性布局。'],['直接项目','父容器直接子元素参与该 Flex 布局。'],['flex-wrap','允许按空间换行。']],
 ['给 cards 设置 flex，卡片里的每个 p 都直接成为同一行项目吗？','不会，直接项目是三张 card','会，所有后代都平铺','只要 p 有文字就会','布局作用层级由 DOM 关系决定。'],
 ['将项目间距改为 24px。','gap: 16px','gap: 24px','项目间距 24px，仍可换行。'],
 ['恢复父容器的 Flex 布局。','display: flex','display: block'],
 ['把卡片做成纵向 Flex 列表，间距 12px，卡片保留 16px 留白。','.cards { display: flex; flex-direction: column; gap: 12px; }\n.card { padding: 16px; background: #edf4fa; }','主轴改为纵向，项目自然随内容增长。']),
 c(44,'Flex 主轴、交叉轴与对齐','方向改变后重新推导，而不是背固定方位。',[
 'row 的主轴通常沿文字行方向，column 的主轴沿块方向。方向还与书写环境有关，理解“沿主轴”比只背“左右排列”更稳妥。',
 'justify-content 需要主轴有剩余空间才有空间可分，align-items 控制项目在交叉轴的对齐。stretch 是常见默认行为，但有明确尺寸时结果要按约束判断。',
 '下面把卡片按列放进固定最低高度的容器，用 space-between 分配主轴余量，项目交叉轴起始对齐。增加内容后余量可能减少。',
 'align-content 处理多行整体在交叉轴上的分配，不是单行项目对齐的替身。容器没有多行或没有额外空间时不应期待同样效果。',
 '把 column 改为 row，再分别指出哪条轴变化。预测按钮与卡片的位置，比只看一张居中截图更能确认理解。'
 ],'.cards { display: flex; flex-direction: column; min-height: 700px; justify-content: space-between; align-items: flex-start; }\n.card { padding: 12px; background: #edf4fa; }','卡片纵向排列，主轴有余量时分散分布，交叉轴起始对齐。',
 [['flex-direction','决定主轴方向。'],['justify-content','沿主轴分配余量。'],['align-items','项目在交叉轴上的对齐。']],
 ['column 时 justify-content 仍固定控制水平吗？','不是，主轴已经变成纵向','是，属性名字决定水平','只由文字颜色决定','先定轴，再读对齐属性。'],
 ['将主轴分布改成紧靠开始位置。','justify-content: space-between','justify-content: flex-start','项目从纵向主轴起点依次排列，不再分散余量。'],
 ['修复列布局误写为行的问题。','flex-direction: column','flex-direction: row'],
 ['让卡片纵向排列、交叉轴拉伸、项目间 16px，不使用多余的固定坐标。','.cards { display: flex; flex-direction: column; align-items: stretch; gap: 16px; }\n.card { padding: 16px; background: #e7eff7; }','纵向自然排列，卡片在可用交叉方向拉伸。']),
 c(45,'basis、grow 与 shrink','从基准尺寸和剩余空间推导项目宽度。',[
 'flex-basis 是计算弹性分配的起点，grow 控制正剩余空间怎样分，shrink 参与空间不足时的收缩。三个值不是三个独立的最终宽度。',
 '下面容器 400px，三项基准各 100px，两段 gap 共 20px，剩余 80px。grow 都为 1 时每项平分余量，宽约 126.67px。',
 '缩小时还要结合基准尺寸计算收缩权重，并受最小尺寸等约束。只看 shrink 一样，不能保证不同基准项目最终减少相同像素。',
 '为了单独观察分配，本例取消默认最小内容宽约束且没有额外留白。真实卡片加 padding 和 border 后，要重新明确它们如何参与尺寸计算。',
 '先手算再测宽，允许浮点像素舍入。理解模型后再使用 flex:1 等简写，别把它记成“永远三等分所有东西”。'
 ],'.cards { display: flex; width: 400px; gap: 10px; }\n.card { flex: 1 1 100px; min-width: 0; overflow-wrap: anywhere; background: #edf4fa; }','400px 容器扣除 20px 间距后三项等分，每项约 126.67px。',
 [['flex-basis','弹性分配的基准。'],['flex-grow','正余量的分配比例。'],['flex-shrink','参与负余量收缩并结合基准尺寸。']],
 ['Flex 容器内容区宽 400px，一行排三项，相邻两项间 gap 为 10px，没有外边距。扣掉间距，三项一共可分多少宽度？','380px','400px','300px','三个并排项目之间只有两段间隙，可分宽度是 400−2×10＝380px。换成一行四项就有三段间隙；先数相邻间隔，再讨论每个项目怎样分剩余空间。'],
 ['把容器改成 460px，其他条件不变。','width: 400px','width: 460px','三项共 440px，每项约 146.67px。'],
 ['修复所有项目无法分配正余量的问题。','flex: 1 1 100px','flex: 0 1 100px'],
 ['设置 360px 容器、两段各 12px 间距，三项等分剩余空间并允许收缩。','.cards { display: flex; width: 360px; gap: 12px; }\n.card { flex: 1 1 0; min-width: 0; overflow-wrap: anywhere; background: #edf4fa; }','每项约 112px，项目总宽加间距等于 360px。']),
 c(46,'Flex 的最小尺寸与长内容','定位撑开布局的项目，而不是裁掉整个页面。',[
 'Flex 项目常有基于内容的自动最小尺寸，长单词、地址或代码可能使项目不肯继续缩小。设置 grow 并不保证它愿意缩到任意宽。',
 'min-width:0 可以在适用场景取消行向的自动最小宽约束，overflow-wrap:anywhere 则为长词提供换行机会，两者解决的问题不同。',
 '下面第三张卡故意放长标识符，三项按可用宽度分配。观察文字折行与外框尺寸，确认内容没把整页撑出横向滚动。',
 '如果是需要保持格式的代码，局部横向滚动可能比强行断词更合适。先按内容用途选择，不把任何长内容都变成一列单字。',
 '本地再换一个更长的字符串，检查假设是否仍成立。用 body overflow:hidden 掩盖问题会让内容无法访问，不应作为第一修复。'
 ],'.cards { display: flex; gap: 12px; }\n.card { flex: 1 1 0; min-width: 0; overflow-wrap: anywhere; padding: 8px; background: #edf4fa; }','长标识符在第三张卡内换行，项目可按空间收缩。',
 [['自动最小尺寸','内容可能限制项目的进一步收缩。'],['min-width:0','允许项目在适用布局中缩窄。'],['overflow-wrap:anywhere','为长词增加换行机会。']],
 ['为什么已经 flex:1，长网址仍可能撑开布局？','还有内容最小尺寸等约束','flex 完全不能调宽','中文网页不能换行','空间分配与最小尺寸要一起检查。'],
 ['把卡片间距改成 20px，再检查长内容。','gap: 12px','gap: 20px','留给项目的空间减少，但长标识符仍能折行。'],
 ['修复不允许换行与收缩的最小宽度。','min-width: 0','min-width: 800px'],
 ['给同一组卡做可缩小的纵向列表，文字可折行，卡间 8px。','.cards { display: flex; flex-direction: column; gap: 8px; }\n.card { min-width: 0; overflow-wrap: anywhere; padding: 12px; background: #edf4fa; }','纵向卡片不被长词撑出容器，内容仍可访问。'],cssCards.replace('通过动作更新页面状态。','CourseResource_ABCDEFGHIJKLMNOPQRSTUVWXYZ_0123456789_ABCDEFGHIJKLMNOPQRSTUVWXYZ')),
 c(47,'换行、gap 与视觉顺序','在空间不足时自然重排，同时保留可理解的阅读顺序。',[
 'flex-wrap:wrap 允许项目进入下一条主轴行，gap 在项目和行之间提供间距。外侧是否留白仍由父级 padding 等规则决定，gap 不自动补四周边缘。',
 '每一行会独立分配空间，Flex 换行后通常不会像 Grid 一样形成严格共享的列轨道。若任务需要横纵同时对齐，应考虑网格而非硬凑。',
 'order 和 reverse 可以改变视觉顺序，但不会简单同步改变文档阅读或键盘顺序。主要操作和课程顺序不要只靠视觉重排制造。',
 '下面卡片基准 180px，窄时换行，留白保持一致。仍沿 HTML、CSS、JavaScript 的文档顺序学习，避免看见的顺序与操作顺序不同。',
 '测试连续宽度，而不是只查两张截图。临界点处多一列少一列时，要保证没有卡片被裁掉、间距突变或按钮跑到不可预期位置。'
 ],'.cards { display: flex; flex-wrap: wrap; gap: 12px 20px; }\n.card { flex: 1 1 180px; min-width: 0; padding: 16px; background: #edf4fa; }','项目按空间换行，行间 12px、列间 20px，文档顺序不变。',
 [['flex-wrap','允许产生多行或多列。'],['gap 两值','在该布局中提供行与列间距。'],['order 风险','视觉重排可能与阅读、键盘顺序不同。']],
 ['Flex 换行后，每行的列一定像 Grid 共享同一套轨道吗？','不一定，各行分配可以独立','一定完全共享','只要有 gap 就共享','二维轨道对齐应按布局目标选择工具。'],
 ['把卡片基准改为 220px。','1 1 180px','1 1 220px','更早出现换行，原文档顺序保持。'],
 ['修复禁止换行导致窄屏挤压的问题。','flex-wrap: wrap','flex-wrap: nowrap'],
 ['让课程卡按 160px 基准换行，所有方向间距 16px，不使用 order 改顺序。','.cards { display: flex; flex-wrap: wrap; gap: 16px; }\n.card { flex: 1 1 160px; min-width: 0; padding: 12px; background: #edf4fa; }','卡片自适应换行，视觉与文档顺序一致。']),
 c(48,'阶段实践：可换行的工具栏','用自动外边距和自然换行组织主要操作。',[
 '工具栏常有标题、辅助链接和主要动作，宽屏希望分开，窄屏又不能重叠。先根据 DOM 顺序建立可用版本，再分配余量。',
 'Flex 中自动外边距可以吸收对应方向的剩余空间。给主要动作 margin-inline-start:auto，常能把它推向行内结束侧，比用一串空格可靠。',
 '允许换行并设置 gap 后，窄屏没有足够余量时会自然进入下一行。自动边距不会凭空创造空间，布局应在没有余量时仍可读。',
 '按钮保留原生语义和焦点，布局只负责位置。不因为按钮到了右边，就把它从正确阅读顺序中移走。',
 '在宽、窄和长按钮文字三种场景验收。目标是操作易找，而不是所有尺寸都强行保持一条横线。'
 ],'.toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }\n.action { margin-inline-start: auto; padding: 10px 16px; }','宽处主要动作吸收起始侧余量，窄处工具栏可换行。',
 [['自动 margin','可吸收布局中的相应余量。'],['flex-wrap','保证空间不足时仍可重排。'],['自然顺序','可用操作路线优先于强行视觉倒序。']],
 ['margin-inline-start:auto 会在没有余量时创造额外宽度吗？','不会','会，自动扩展浏览器','只要按钮是蓝色就会','它分配已有余量，不能凭空制造空间。'],
 ['让主要动作不再推向结束侧，而是紧跟其他内容。','margin-inline-start: auto','margin-inline-start: 0','按钮按文档顺序自然接在其他项后面。'],
 ['修复主要动作错误地在结束侧吸收余量。','margin-inline-start: auto','margin-inline-end: auto'],
 ['做紧凑工具栏：允许换行、8px 间距，主按钮推向结束侧并保留 12px 留白。','.toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }\n.action { margin-inline-start: auto; padding: 12px; }','工具栏适应可用宽度，主按钮与辅助项职责清楚。'],'<main class="page"><h1 class="title">学习工具栏</h1><div class="toolbar"><span>本周任务</span><a href="#help">查看说明</a><button class="action" type="button">继续学习</button></div><p id="help">这里是辅助说明。</p></main>')
 ]],
 ['Grid：轨道、放置与共享对齐',[
 c(5,'Grid：同时安排轨道与间距','把卡片放进二维轨道，理解 fr 不是视口百分比。',[
 'Grid 可以同时组织行和列，适合卡片阵列、页面分区和需要跨行列对齐的内容。父容器设置 grid 后，直接子元素成为网格项目。',
 'grid-template-columns 定义列轨道，gap 定义轨道间距。fr 分配可用的剩余空间，并不永远等于整个视口的某个百分比。',
 '下面三个 minmax(0,1fr) 轨道等分可用宽度，零最小值允许轨道必要时收缩。项目里的长内容仍需合适的换行策略。',
 '行高通常可以由内容决定，同一行项目可共享轨道高度。不要把所有正文都固定成相同高度再裁掉，多行知识解释应先保持完整。',
 '先改成两列，观察第三张卡如何自动进入下一行。再缩窄窗口检查是否需要响应式调整，而不是把字挤成难读的一列。'
 ],'.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }\n.card { min-width: 0; padding: 16px; background: #edf4fa; overflow-wrap: anywhere; }','三张卡三列等分，间距 16px，内容可换行。',
 [['grid-template-columns','定义列轨道。'],['fr','分配可用剩余空间的份额。'],['minmax(0,1fr)','允许轨道收缩的弹性尺寸。']],
 ['fr 的含义更接近什么？','剩余空间的分配份额','固定 100 像素','永远是视口的百分之一','还需结合容器、间距与其他约束。'],
 ['把网格改为两列等分。','repeat(3,','repeat(2,','第三张卡进入下一行，两列保持等宽。'],
 ['修复未启用 Grid 的布局方式。','display: grid','display: block'],
 ['做单列知识卡列表，16px 间距，卡片保留 20px 留白和长词换行。','.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 16px; }\n.card { min-width: 0; padding: 20px; overflow-wrap: anywhere; background: #edf4fa; }','单列按内容增长，间距统一且不把长词撑到页外。']),
 c(49,'轨道尺寸、minmax 与隐式网格','分清手写轨道和新增项目自动产生的轨道。',[
 '网格轨道可以使用固定长度、百分比、fr、auto 等表达。百分比与 gap 一起使用时可能超过容器，所以不要简单写三列各 33.33% 再加间距。',
 'minmax 给出轨道上下边界，1fr 的自动最小值可能受内容影响。使用 minmax(0,1fr) 可以取消这一特定最小轨道约束，但内容仍要处理。',
 '显式列之外出现更多项目时，会按自动放置规则生成隐式行；grid-auto-rows 可为这些行设置规则，不需要提前数清所有未来数据。',
 '下面左列 120px，右列占余量，行至少 100px 且可继续增长。第三张卡进入下一行，不被当成错误删除。',
 '先预测三张卡的位置，再追加第四张测试。区分“列没定义”和“隐式行正常出现”，有助于排查目录和卡片突然换行。'
 ],'.cards { display: grid; grid-template-columns: 120px minmax(0,1fr); grid-auto-rows: minmax(100px,auto); gap: 16px; }\n.card { padding: 12px; background: #edf4fa; overflow-wrap: anywhere; }','左列 120px，右列分余量，新增行至少 100px 并容纳内容。',
 [['显式轨道','通过模板声明的行列。'],['隐式轨道','放置更多项目时自动产生的轨道。'],['grid-auto-rows','规定隐式行的尺寸规则。']],
 ['第三张卡超出两列后一定是错误吗？','不一定，可以进入正常的隐式下一行','一定，应删除第三张','会自动变成绝对定位','自动放置和隐式轨道是 Grid 的正常能力。'],
 ['把左列改为 160px。','120px minmax','160px minmax','左列 160px，右列继续分配剩余空间。'],
 ['修复隐式行固定过小而无法随内容增长的问题。','grid-auto-rows: minmax(100px,auto)','grid-auto-rows: 10px'],
 ['做 1:2 的两列网格，隐式行最少 120px，间距 12px。','.cards { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,2fr); grid-auto-rows: minmax(120px,auto); gap: 12px; }\n.card { padding: 12px; overflow-wrap: anywhere; background: #edf4fa; }','右列按份额取得更多空间，行高允许内容增长。']),
 c(50,'auto-fit、auto-fill 与重复轨道','按可用空间建立列，观察空轨道是否保留。',[
 'repeat 可以重复轨道定义，auto-fit 和 auto-fill 则让浏览器根据容器能放几列来决定数量。它们不是按用户是谁或课程难度自动排版。',
 'auto-fill 常保留能容纳的空轨道，auto-fit 会在放置后折叠空轨道，使已有项目有机会扩展。项目正好填满时，两者外观可能相同。',
 '下面最多 480px 宽，每列至少 100px，三项在空间足够时能暴露空轨道差异。改为 auto-fill 后比较实际轨道，而不是只背两个英文名字。',
 '最小列宽大于容器时仍可能溢出，可结合 min(100%,...) 等规则约束。所谓自动布局也需要明确内容最小可读宽度。',
 '在不同容器宽度下检查长标题与按钮。省掉断点并不等于无需测试，自动轨道仍可能出现不合适的行长。'
 ],'.cards { display: grid; width: 480px; max-width: 100%; grid-template-columns: repeat(auto-fit,minmax(100px,1fr)); gap: 12px; }\n.card { min-width: 0; padding: 8px; background: #edf4fa; overflow-wrap: anywhere; }','足够宽时已有卡片扩展，auto-fit 折叠未占用的重复轨道。',
 [['repeat()','重复轨道规则。'],['auto-fit','放置后折叠空轨道。'],['auto-fill','通常保留可容纳的空轨道。']],
 ['为什么两种写法有时看起来一样？','可能没有空轨道可供差异显现','它们永远完全等价','浏览器不能处理 Grid','要构造有空轨道且宽度足够的场景。'],
 ['改用 auto-fill，并在足够宽时比较空位。','auto-fit','auto-fill','可能保留空轨道，已有卡片不再同样扩展。'],
 ['修复重复函数名拼错导致整条列定义无效。','repeat(auto-fit','repeet(auto-fit'],
 ['写自适应课程卡：最小 160px 但不大于容器，自动填充已有项目，间距 16px。','.cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,160px),1fr)); gap: 16px; }\n.card { min-width: 0; padding: 16px; background: #edf4fa; overflow-wrap: anywhere; }','窄处最小轨道不强行超过容器，宽处按空间增加列。']),
 c(51,'网格线、span 与自动放置','让重点卡片跨列，同时保留有意义的阅读顺序。',[
 '网格线给轨道边界编号，grid-column:1 / 3 表示从第一条线到第三条线，覆盖两列，不是从第一张卡到第三张卡。',
 'span 表示跨多少条轨道，grid-column:1 / span 2 更直接说明从第一线跨两列。负数线号等适合继续查参考，先把正向关系画清楚。',
 '下面第一张卡跨两列，其他项目按自动放置找位置。剩下的格子可能形成空洞，这是具体放置规则的结果，不是文字内容丢了。',
 'grid-auto-flow:dense 可以尝试填空，但可能改变视觉先后。课程步骤和键盘路线不应该仅为了拼满网格被随意重排。',
 '本地改变项目数量，先画格子再看结果。若显式放置意外创建额外列，要检查线号是否越过了原模板。'
 ],'.cards { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; }\n.card { padding: 12px; background: #edf4fa; overflow-wrap: anywhere; }\n.card:first-child { grid-column: 1 / span 2; }','第一张卡跨两列，其余卡按自动放置进入剩余位置。',
 [['网格线','轨道边界，不是项目编号。'],['span 2','跨两条轨道。'],['自动放置','未明确指定位置的项目按规则寻找位置。']],
 ['grid-column:1 / 3 通常跨几列？','两列','三列','一列','第一至第三条网格线之间有两列。'],
 ['让第一张卡横跨全部三列。','1 / span 2','1 / span 3','第一张卡占一整行，其他卡往后放置。'],
 ['修复起止线相同而失去明确两列跨度的问题。','1 / span 2','1 / 1'],
 ['做两列网格，让最后一张卡占满两列，其他卡自然放置。','.cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 16px; }\n.card { min-width: 0; padding: 12px; background: #edf4fa; }\n.card:last-child { grid-column: 1 / -1; }','最后一项从第一条线到最后一条线覆盖整行。']),
 c(52,'命名区域与页面骨架','用区域名称表达头部、侧栏、正文和页脚的关系。',[
 'grid-template-areas 可以把页面布局写成一张名称地图，同一行的名字数量应一致。重复名称必须形成合法矩形，不能弯成任意形状。',
 '项目通过 grid-area 选择区域，名称和地图拼写要相同。未匹配到的名字不会按自然语言自动找到“差不多的正文区”。',
 '下面头部和页脚跨两列，中间侧栏与正文并排。CSS 只安排外观，HTML 仍按自然阅读顺序给出标题、导航和主要内容。',
 '窄屏时可以换一张区域地图，让各部分纵向排列，不必复制整套内容。后面会结合媒体查询验证这个变化。',
 '检查区域名、矩形关系和每列最小尺寸。写一张清楚的地图，通常比给每个区域堆 top 和 left 更容易维护。'
 ],'.app-layout { display: grid; grid-template-columns: 140px minmax(0,1fr); grid-template-areas: "head head" "side main" "foot foot"; gap: 16px; }\n.site-header { grid-area: head; }\n.sidebar { grid-area: side; background: #edf4fa; }\n.content { grid-area: main; min-width: 0; }\n.site-footer { grid-area: foot; }','头部和页脚跨列，侧栏与正文分别落入 side 和 main 区域。',
 [['grid-template-areas','用名称构建矩形区域地图。'],['grid-area','把项目放进对应区域。'],['区域与语义','布局名称不替代 HTML 结构角色。']],
 ['同一个区域名字可以在地图里任意拼成 L 形吗？','不可以，命名区域需要形成合法矩形','可以，名称越长越好','只要是英文就行','区域地图有明确形状和列数规则。'],
 ['把侧栏轨道调为 180px。','140px minmax','180px minmax','侧栏 180px，正文继续使用余量。'],
 ['修复正文区域名与地图不一致。','grid-area: main','grid-area: mains'],
 ['为同一骨架做单列地图：头部、侧栏、正文、页脚依次排列，间距 12px。','.app-layout { display: grid; grid-template-columns: minmax(0,1fr); grid-template-areas: "head" "side" "main" "foot"; gap: 12px; }\n.site-header { grid-area: head; }\n.sidebar { grid-area: side; }\n.content { grid-area: main; min-width: 0; }\n.site-footer { grid-area: foot; }','全部区域纵向排列，名字与文档任务对应。'],dashboard),
 c(53,'网格项目对齐与内容对齐','区分格子里的项目和整张网格在容器中的位置。',[
 'Grid 中 justify-items 和 align-items 控制项目在各自网格区域内的对齐，justify-content 与 align-content 控制整组轨道在容器有余量时如何分布。',
 '两组属性看起来相近，但对象不同。把项目设窄后能看到格子内对齐；让轨道总宽小于容器后，才能明显观察整组轨道分布。',
 '下面两列各 140px，容器 420px，justify-content:center 把轨道组居中，justify-items:start 让卡片在自己的格子起始对齐。',
 '如果轨道已经用 fr 吃完所有空间，content 对齐可能没有额外余量可分。不要看到“没动”就认定浏览器不支持。',
 '先画外容器、轨道和项目三个框，再测位置。理解这三层后，居中不再需要尝试一堆互不相关的属性。'
 ],'.cards { display: grid; width: 420px; max-width: 100%; grid-template-columns: repeat(2,140px); gap: 12px; justify-content: center; justify-items: start; align-items: start; }\n.card { width: 100px; padding: 8px; background: #edf4fa; }','轨道组在较宽容器内居中，项目在各自格子的起始侧。',
 [['justify-items','项目在各自网格区域的行内对齐。'],['justify-content','整组轨道在容器中的行内分布。'],['余量','对齐分布是否可见的重要条件。']],
 ['justify-items 和 justify-content 总是同一个效果吗？','不是，作用对象不同','完全一样','只对按钮不同','先分清项目、轨道与外容器。'],
 ['把各格内项目改为结束侧对齐。','justify-items: start','justify-items: end','轨道组仍居中，项目移到各自格子结束侧。'],
 ['修复轨道组不再居中的对齐值。','justify-content: center','justify-content: start'],
 ['写两列 120px 轨道，在 360px 容器中居中，项目自己也在格内居中。','.cards { display: grid; width: 360px; max-width: 100%; grid-template-columns: repeat(2,120px); gap: 12px; justify-content: center; justify-items: center; }\n.card { width: 80px; padding: 8px; background: #edf4fa; }','轨道组和格内项目分别居中，能指出两个属性各管哪层。']),
 c(54,'子网格与可用的回退布局','让卡片内部共享轨道，同时保留不支持时的可读版本。',[
 '普通嵌套 Grid 有自己的一组轨道，不会自动与外层其他卡片里的标题行对齐。subgrid 可以让嵌套网格沿指定轴采用父级轨道。',
 '使用子网格前，项目需要跨过相应父级轨道。下面每张卡跨两行，内部标题和解释共享外层的两条行轨道。',
 '基础规则先提供正常网格，再用 supports 检查 grid-template-rows:subgrid 的解析支持。不支持时仍应看到完整标题与正文，而不是空白。',
 '本例只在两条内部内容上观察对齐，避免把不同功能的大页面全部塞成一张难维护的网格。复杂度应服从真实的共享关系。',
 '本地让其中一段文字更长，再检查标题线与正文线是否按预期共享。仅仅检测语法支持，不代表整套布局都已经验证。'
 ],'.cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 16px; }\n.card { display: grid; padding: 12px; background: #edf4fa; }\n@supports (grid-template-rows: subgrid) { .card { grid-row: span 2; grid-template-rows: subgrid; } }','支持子网格时卡片跨两行并共享行轨道，不支持时仍保留可读卡片。',
 [['subgrid','在指定轴复用父级轨道。'],['grid-row:span 2','提供相应父级行跨度。'],['@supports','按语法支持增强，不保证完整行为正确。']],
 ['普通嵌套 grid 会天然共享旁边卡片的内部行线吗？','不会，需要相应共享机制','一定会','只看文字是否中文','子网格解决的是明确的轨道共享问题。'],
 ['将外层列数改为三列，保留子网格回退。','repeat(2,','repeat(3,','列数变化，支持时仍共享对应行轨道。'],
 ['修复子网格行定义被写成独立轨道的问题。','grid-template-rows: subgrid','grid-template-rows: auto auto'],
 ['为同一结构做一列基础布局，在支持时仍让卡片跨两行采用子网格。','.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 12px; }\n.card { display: grid; padding: 16px; background: #edf4fa; }\n@supports (grid-template-rows: subgrid) { .card { grid-row: span 2; grid-template-rows: subgrid; } }','单列基础可读，子网格是逐步增强而不是唯一显示条件。'],'<main class="page"><h1 class="title">共享卡片行</h1><section class="cards" aria-label="课程"><article class="card"><h2>HTML</h2><p>表达结构。</p></article><article class="card"><h2>CSS 长标题</h2><p>这一段解释更长，用来比较不同卡片的内部行是否能对齐。</p></article><article class="card"><h2>JavaScript</h2><p>实现交互。</p></article></section></main>')
 ]],
 ['定位、层级与滚动区域',[
 c(55,'relative 与 absolute 的参照','明确脱离正常流之后，位置和预留空间怎样变化。',[
 'relative 保留元素原来的正常流位置，再按偏移绘制。absolute 通常脱离正常流，用包含块决定偏移参照，后面的内容不会自动给它原样预留空间。',
 '常见做法是在卡片父级设 position:relative，再让角标 absolute 到卡片一角。但包含块还可能受 transform 等影响，不能只记成“永远找最近 relative”。',
 '下面 stage 建立常见定位参照，marker 放在右上。父盒仍有自己的明确最小高度和普通内容，角标位置不靠整个页面的固定坐标猜。',
 '脱离流的内容若有较大体积，可能盖住正文。要检查留白和阅读顺序，不把整篇讲解都绝对定位成一张不可伸缩的海报。',
 '本地加长普通内容，观察父盒是否自然增长、角标是否仍相对正确区域。定位解决局部需求，不代替基础布局。'
 ],'.stage { position: relative; min-height: 220px; padding: 16px; border: 1px solid #9bb5cc; }\n.marker { position: absolute; top: 12px; right: 12px; background: #cce7ff; padding: 8px; }','marker 位于 stage 右上偏移 12px，普通内容仍按流布局。',
 [['relative','保留正常流位置，并可形成定位参照。'],['absolute','通常脱离正常流，依包含块定位。'],['包含块','决定位置与部分尺寸参照的区域。']],
 ['absolute 元素变高时，普通兄弟一定自动让出同样高度吗？','不一定，它已脱离正常流','一定自动避开','只要 top 很小就会','需要明确处理覆盖与空间预留。'],
 ['把角标的上方偏移调成 24px。','top: 12px','top: 24px','角标仍相对 stage，顶部偏移为 24px。'],
 ['恢复父级作为预期定位参照的声明。','position: relative','position: static'],
 ['让标记固定在 stage 左下 16px，父区域保留自然内容和至少 240px 高度。','.stage { position: relative; min-height: 240px; padding: 16px; border: 1px solid #9bb5cc; }\n.marker { position: absolute; left: 16px; bottom: 16px; padding: 8px; background: #e7f4ed; }','标记相对局部区域左下定位，未把整个页面脱离正常流。'],stage),
 c(56,'fixed 与视口固定元素','检查遮挡、参照变化和移动端可用空间。',[
 'fixed 常相对视口固定，页面滚动时仍出现在相同位置。但某些祖先变换等会建立不同包含块，不能不看上下文就认定永远相对浏览器窗口。',
 '固定工具条会覆盖正常流内容，页面需要为它留空间，也要检查键盘焦点和最后一段能否看见。位置看起来稳并不代表没有挡住任务。',
 '下面只把一个小标记固定在视口右下，主体底部留白。本站预览的视口是 iframe 内部，不是整个学习网站窗口，这是隔离预览的正常边界。',
 '窄屏和屏幕键盘会改变可用空间，固定区域不应占掉大半正文。能用自然流或 sticky 解决时，不必让所有操作都浮在顶层。',
 '滚动后核对标记位置，再到主体最后检查内容未被遮住。真正的固定布局要在目标设备上操作，而不是只测初始截图。'
 ],'.page { padding: 16px 16px 80px; }\n.marker { position: fixed; right: 12px; bottom: 12px; padding: 8px; background: #cce7ff; }\n.long { min-height: 100px; }','标记在预览视口右下固定，主体底部有空间以减少遮挡。',
 [['fixed','常相对视口固定，但包含块可受祖先影响。'],['iframe 视口','预览内部的固定参照，不是外层整站窗口。'],['遮挡检查','固定操作区不应覆盖最后内容和焦点。']],
 ['在隔离预览里 fixed 标记通常相对哪里？','预览 iframe 的视口','一定是整个操作系统桌面','自动跟随鼠标','嵌入上下文有自己的视口。'],
 ['把底部偏移改为 24px。','bottom: 12px','bottom: 24px','标记离预览底部 24px。'],
 ['修复标记变成正常流而无法固定的问题。','position: fixed','position: static'],
 ['在预览左下固定小标记，主体底部留 96px，不隐藏正文。','.page { padding: 16px 16px 96px; }\n.marker { position: fixed; left: 16px; bottom: 16px; padding: 8px; background: #e7f4ed; }\n.long { min-height: 100px; }','固定标记位于局部视口左下，正文仍可滚动访问。'],stage),
 c(57,'z-index 与层叠上下文','解释为什么一个巨大数值也盖不过另一个区域。',[
 'z-index 不是全网页统一的分数榜。元素先属于某个层叠上下文，不同上下文整体再排序，内部再大的数值也不一定越过外部更高的一组。',
 '定位元素的非 auto z-index、transform、opacity 小于 1 等都可能建立层叠上下文，具体条件需按属性查。排查时沿祖先向上找，不只盯着被遮住元素。',
 '下面 stage 建立隔离上下文，marker 的 z-index 只在相应范围比较。普通文字仍可以正常读，不靠给所有项目写 999999 来排列。',
 'isolation:isolate 可明确建立隔离上下文，有助于把组件内部层级限制在组件内。它不是跨过浏览器顶层 dialog 或 popover 的万能工具。',
 '先画祖先和上下文关系，再调局部层级。若层级其实来自错误的固定覆盖，应修布局，不能不断抬高所有东西。'
 ],'.stage { position: relative; isolation: isolate; min-height: 220px; background: #edf4fa; }\n.marker { position: absolute; top: 12px; left: 12px; z-index: 2; padding: 12px; background: #cce7ff; }','stage 建立隔离层叠范围，marker 在局部层级 2 中绘制。',
 [['层叠上下文','内部排序作为一个整体参与外部比较。'],['z-index','在相应层叠环境中的层级。'],['isolation:isolate','显式建立隔离层叠上下文。']],
 ['内部 z-index 写得无限大，就一定覆盖别的外部上下文吗？','不一定，要看上下文整体顺序','一定','只要是正数就一定','先比较所属上下文，再看内部排序。'],
 ['把局部标记层级改为 3，观察本例结构不会因此跑出组件。','z-index: 2','z-index: 3','层级改为 3，仍属于 stage 的隔离上下文。'],
 ['恢复组件明确的层叠隔离。','isolation: isolate','isolation: auto'],
 ['给 stage 建立隔离上下文，把标记放局部层级 1 并靠右上。','.stage { position: relative; isolation: isolate; min-height: 240px; background: #edf4fa; }\n.marker { position: absolute; top: 16px; right: 16px; z-index: 1; padding: 8px; background: #e7f4ed; }','层级与参照都在局部声明，不用任意巨大数值覆盖整站。'],stage),
 c(9,'定位、溢出与粘性元素','明确 sticky 的滚动容器、阈值和边界。',[
 'sticky 在正常流中保留位置，滚动达到阈值后在相关容器内表现为粘性定位。它适合目录标题等需要短暂留在视野中的内容。',
 '需要 top 或对应逻辑方向阈值，并受最近滚动机制和包含块边界限制。祖先的 overflow 可能改变参照，所以不一定跟随整张页面。',
 '下面 stage 形成 240px 高滚动区域，marker 在其顶部阈值 0 粘住。滚动的是内部区域，主体和其他按钮不必一起移动。',
 '如果没有足够内容产生滚动、项目几乎等于容器高或阈值缺失，看起来就可能“没有效果”。先检查这些条件，再处理视觉层级。',
 '实际拖动内部滚动条，观察标记何时粘住以及何时到边界。理解边界后再用于真实星伴栏或目录，不把 sticky 当无限跟随魔法。'
 ],'.stage { height: 240px; overflow: auto; border: 1px solid #9bb5cc; }\n.marker { position: sticky; top: 0; background: #cce7ff; padding: 12px; }\n.spacer, .long { min-height: 100px; }','在 stage 内滚动到阈值后，标记粘在其顶部而非外层整个窗口。',
 [['sticky','保留正常流位置，并受滚动阈值与边界约束。'],['top:0','本例的粘性阈值。'],['overflow:auto','形成实际需要检查的局部滚动区域。']],
 ['sticky 没动时，应该先检查什么？','滚动区域、阈值和容器空间','只把 z-index 再加几个零','把所有文字删除','先找定位成立的前提。'],
 ['把容器高度改为 300px。','height: 240px','height: 300px','滚动区更高，标记仍按同一阈值粘住。'],
 ['补回被改成 auto 的顶部阈值。','top: 0','top: auto'],
 ['为 stage 做 200px 局部滚动，标记从顶部 8px 处粘住，保留充足内容。','.stage { height: 200px; overflow: auto; border: 1px solid #9bb5cc; }\n.marker { position: sticky; top: 8px; padding: 8px; background: #e7f4ed; }\n.spacer, .long { min-height: 100px; }','标记在局部滚动中保持 8px 阈值，内容仍可访问。'],stage),
 c(12,'溢出排查与长文本','分别处理项目最小宽度、长词换行和代码滚动。',[
 '横向溢出常来自过长网址、代码行、固定宽度或 Flex/Grid 的最小尺寸。先找到超宽的具体元素，不能直接隐藏 body 溢出来假装问题解决。',
 'min-width:0 允许项目在适用场景收缩，overflow-wrap 提供断词机会，overflow-x:auto 则保留长行并在局部滚动，它们并不互相等价。',
 '下面网格轨道允许收缩，第三张卡里的长标识符可换行。卡片内容仍在，不把超出部分裁掉作为“适配完成”的证据。',
 '代码或数据表可能需要保持行列结构，可以让自己的区域横向滚动。长段普通解释则通常更适合自然折行，按任务选方案。',
 '换长字符串、窄窗口和较大字体一起验证。看到滚动条后先定位根因，比把所有字号缩小更有利于学习。'
 ],'.cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 16px; }\n.card { min-width: 0; overflow-wrap: anywhere; padding: 16px; background: #edf4fa; }','长标识符在卡片内换行，网格和项目允许收缩。',
 [['min-width:0','处理适用项目的自动最小宽约束。'],['overflow-wrap','给长内容提供换行机会。'],['局部滚动','保留需要完整行列的内容，而非裁掉。']],
 ['发现整页横向滚动，应优先怎样做？','定位具体超宽元素和约束','无条件隐藏 body 溢出','把所有正文缩成 6px','修根因比掩盖裁切更可靠。'],
 ['把网格改为三列，再验证长词。','repeat(2,','repeat(3,','三列仍允许收缩与长词换行。'],
 ['恢复允许卡片收缩的最小宽度。','min-width: 0','min-width: 800px'],
 ['用一列网格展示长词，24px 留白，内容自然折行而不整页滚动。','.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 12px; }\n.card { min-width: 0; overflow-wrap: anywhere; padding: 24px; background: #edf4fa; }','单列卡片可读，长词不强行撑开容器。'],cssCards.replace('通过动作更新页面状态。','CourseResource_ABCDEFGHIJKLMNOPQRSTUVWXYZ_0123456789_ABCDEFGHIJKLMNOPQRSTUVWXYZ')),
 c(58,'滚动间距与可控的吸附','避免锚点被固定头部盖住，不强迫用户观看动画。',[
 '页内链接定位到目标时，固定或粘性头部可能盖住目标标题。scroll-margin 给目标周围预留滚动定位空间，scroll-padding 则描述滚动容器内希望保留的空间。',
 'scroll-behavior:smooth 可以让某些程序或导航滚动平滑，用户的普通滚轮行为不一定按同一方式改变。平滑不等于更快，也不是每次学习跳转都必须动画。',
 'scroll-snap 可以让滚动停靠到项目位置，适合部分横向卡片，但强制吸附可能妨碍长内容阅读。先用温和方案，并保留用户对滚动的控制。',
 '下面仅给知识段落设置定位间距，并在用户允许动态时启用平滑。减少动态偏好下保持直接定位，信息同样完整。',
 '实际点击锚点检查标题位置，再用键盘与滚轮试一次。不要让高级滚动效果把用户拉回顶部或困在某张卡里。'
 ],'.stage { height: 240px; overflow: auto; scroll-padding-top: 24px; }\n.long { min-height: 160px; scroll-margin-top: 16px; }\n@media (prefers-reduced-motion: no-preference) { .stage { scroll-behavior: smooth; } }','滚动区预留定位间距，只在无减少动态偏好时启用平滑。',
 [['scroll-margin','目标在滚动定位时的外侧空间。'],['scroll-padding','滚动容器的有效观察内侧空间。'],['scroll-snap','按约定停靠位置，需谨慎验证可用性。']],
 ['用户要求减少动态时，学习锚点还必须平滑移动吗？','不必，应提供更直接的定位','必须，否则找不到知识点','必须播放两秒','信息可获取应独立于动画。'],
 ['把目标滚动外侧间距改为 24px。','scroll-margin-top: 16px','scroll-margin-top: 24px','目标定位外侧空间增大，内容结构不变。'],
 ['恢复容器的定位内侧空间。','scroll-padding-top: 24px','scroll-padding-top: 0'],
 ['设置 200px 滚动区与 20px 定位留白，保持默认非动画滚动。','.stage { height: 200px; overflow: auto; scroll-padding-top: 20px; }\n.long { min-height: 160px; scroll-margin-top: 12px; }','定位留白明确，没有强迫用户观看平滑动画。'],'<main class="page"><h1 class="title">滚动定位</h1><a href="#target">前往第三段</a><div class="stage"><p class="long">第一段</p><p class="long">第二段</p><p class="long" id="target">第三段目标</p><p class="long">最后一段</p></div></main>')
 ]],
 ['响应式、环境偏好与能力检测',[
 c(6,'响应式断点与可用宽度','从内容需要确定断点，实际测试临界宽度。',[
 '响应式设计关心不同空间下是否仍能阅读和操作，不是按手机型号复制几张固定截图。先观察内容什么时候挤，再决定布局何时变化。',
 '媒体查询的 width 条件通常针对当前视口，在本站预览中就是 iframe 内部宽度。外层网站很宽，不代表预览也有相同空间。',
 '下面默认三列，600px 及以下改成一列。测试 599、600、601px 等临界值，确认等号边界和实际内容都符合约定。',
 '列数减少后，字号和按钮不应被同时缩得难读。长中文、长地址和用户放大文字都要试，不用隐藏内容冒充适配。',
 '断点是当前内容策略，不是全行业固定答案。换一组更长课程名后可能需要调整，应根据观察修正而不是机械照抄。'
 ],'.cards { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 16px; }\n.card { min-width: 0; padding: 16px; background: #edf4fa; overflow-wrap: anywhere; }\n@media (max-width: 600px) { .cards { grid-template-columns: minmax(0,1fr); } }','600px 及以下单列，超过 600px 三列，边界需按预览实际宽度测。',
 [['@media','按环境条件启用规则。'],['max-width','包含上界的视口宽度条件。'],['断点验证','临界值、长内容和缩放一起检查。']],
 ['max-width:600px 在正好 600px 时会生效吗？','会，包含上界','不会，只到 599px','由课程名称决定','条件边界要明确测试。'],
 ['把断点调整为 700px。','600px','700px','700px 及以下单列，701px 开始三列。'],
 ['修复条件被反写的问题。','max-width: 600px','min-width: 600px'],
 ['默认两列，小于等于 480px 改一列，保留长词折行和 12px 间距。','.cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; }\n.card { min-width: 0; padding: 12px; overflow-wrap: anywhere; background: #edf4fa; }\n@media (max-width: 480px) { .cards { grid-template-columns: minmax(0,1fr); } }','480px 边界包含在单列内，内容仍完整。']),
 c(59,'移动优先与逐步增加列数','先写窄空间可用的基础，再为更宽环境增强。',[
 '移动优先是从受限空间的核心任务开始，而不是先删除桌面功能。基础版本要能读讲解、找到练习、完成操作，宽屏再增加并排结构。',
 '常见写法是先单列，再用 min-width 在足够宽时增加列。这样最简单的规则本身就是可用回退，避免大量互相覆盖的 max-width 补丁。',
 '下面 640px 起两列、960px 起三列。多个条件同时满足时，选择器等条件相同再由后写规则决定，因此最宽规则放在后面。',
 '断点应该跟内容关系一致，不能每增加一段文字就新增一个仅修某张截图的宽度条件。先寻找稳定的最小卡片宽度与间距。',
 '连续拖动窗口并保留较大字体，确认从一列到多列的过程都可用。最终评判是任务是否顺利，而不只是列数是否变了。'
 ],'.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 16px; }\n.card { min-width: 0; padding: 16px; background: #edf4fa; }\n@media (min-width: 640px) { .cards { grid-template-columns: repeat(2,minmax(0,1fr)); } }\n@media (min-width: 960px) { .cards { grid-template-columns: repeat(3,minmax(0,1fr)); } }','窄屏一列，640px 起两列，960px 起三列。',
 [['移动优先','先保证受限空间的主要任务可用。'],['min-width','达到下界后启用增强。'],['逐步增强','基础可用后增加宽屏布局能力。']],
 ['960px 时为什么最终是三列？','两个条件都满足，后写同条件优先级规则胜出','第一个条件自动失效','浏览器按文字长度随机决定','媒体条件和层叠顺序都要考虑。'],
 ['把两列起点改为 720px，三列起点不变。','640px','720px','720px 起两列，960px 起仍三列。'],
 ['修复三列条件误写成最大宽度。','min-width: 960px','max-width: 960px'],
 ['从单列开始，600px 起两列、900px 起三列，间距固定 12px。','.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 12px; }\n.card { padding: 12px; min-width: 0; background: #edf4fa; }\n@media (min-width: 600px) { .cards { grid-template-columns: repeat(2,minmax(0,1fr)); } }\n@media (min-width: 900px) { .cards { grid-template-columns: repeat(3,minmax(0,1fr)); } }','三个范围连续可用，没有只适配单张截图。']),
 c(60,'视口单位与移动浏览器界面','区分 vw、vh、svh、lvh 和 dvh 的参照。',[
 'vw 与 vh 根据视口尺寸计算，1vw 约为视口宽的百分之一。它们不相对父卡片，也不因为字体变大就自动跟随根字号。',
 '移动浏览器地址栏显示和收起会改变可见区域，传统 vh 不总等于用户眼前稳定可用的高度。svh、lvh、dvh 分别表达小、大和动态视口高度参照。',
 '下面先用 min-height:100vh 回退，再用 100dvh 增强。内容仍可继续增长，而不是 height 固定一屏后把下面的课文藏掉。',
 'dvh 可能随界面变化调整，适不适合频繁重排要按任务判断。固定宽度 100vw 也可能与滚动条和外部间距造成溢出，普通容器不一定需要它。',
 '桌面预览只能检查语法和基本尺寸，移动地址栏行为还需真实设备。不能因为桌面一张图正确就宣布所有手机环境已验证。'
 ],'.page { min-height: 100vh; min-height: 100dvh; box-sizing: border-box; padding: 24px; }\n.title { font-size: clamp(1.5rem,4vw,2.5rem); }','主区域至少达到当前适用视口高度，内容仍可自然增长。',
 [['vw / vh','视口宽高单位。'],['svh / lvh / dvh','小、大与动态视口高度参照。'],['min-height','保持最低高度但允许更长内容。']],
 ['想至少一屏高且内容可继续增长，更合适的是？','min-height 配合视口单位','height 一屏再裁掉下方内容','禁止所有滚动','最小高度与固定高度的业务含义不同。'],
 ['把最低高度改为 80 个动态视口单位，回退也保持一致。','100','80','回退 80vh、增强 80dvh，其他样式不变。'],
 ['修复把最低高度误写成固定高度的问题。','min-height: 100dvh','height: 100dvh'],
 ['设置至少 100svh 的阅读页，保留 100vh 回退、20px 留白，并说明真机仍需验证。','.page { min-height: 100vh; min-height: 100svh; box-sizing: border-box; padding: 20px; line-height: 1.7; }','内容不会被固定一屏裁切，移动地址栏行为不冒充桌面已验证。'],text),
 c(61,'打印、指针与用户环境','按实际媒介增强反馈，不让 hover 承担唯一信息。',[
 '媒体查询不只检测宽度，还能针对打印、指针精度和悬停能力。不同设备可能有多个输入方式，查询表达的是能力线索，不是给用户贴固定设备标签。',
 'hover:hover 适合只在具有悬停能力时增加鼠标反馈，但主要内容和按钮名称应始终可见。触屏用户不应该先猜哪里需要悬停。',
 '打印样式可以移除纯操作按钮、减弱装饰，并保留内容顺序和来源。不要因为背景不打印，就让依赖白字浅字的内容一起不可读。',
 '下面屏幕保留讲义与动作，打印时隐藏没有打印意义的按钮，讲义采用深字白底。打印预览还要检查分页，不只看媒体规则被解析。',
 '测试屏幕、模拟打印与键盘三条路线。高级体验是每种环境都容易完成任务，而不是某一种输入时出现更多闪动。'
 ],'.reading { padding: 16px; border: 1px solid #9bb5cc; }\n@media (hover: hover) { .action:hover { background: #e7eff7; } }\n@media print { .action { display: none; } .reading { color: black; background: white; break-inside: avoid; } }','屏幕动作可见，打印模式隐藏动作并保留讲义内容和清楚对比。',
 [['@media print','面向打印媒介的规则。'],['hover:hover','当前查询的悬停能力。'],['break-inside','分页等分片中的内部断开偏好。']],
 ['只有鼠标 hover 时才显示课程名称，适合所有设备吗？','不适合，核心信息应始终可用','适合，触屏会自动猜到','只要动画漂亮就适合','输入能力不能成为获取核心内容的门槛。'],
 ['打印时也保留动作按钮，观察它只是静态纸面文字而非可操作程序。','display: none','display: inline-block','打印预览出现按钮外观，但纸面不具备业务动作。'],
 ['修复打印模式被错写成 screen 的条件。','@media print','@media screen'],
 ['为阅读页写打印规则：深色正文、白底、隐藏继续按钮，并保留代码内容。','.reading { line-height: 1.7; }\n@media print { body { color: black; background: white; } .action { display: none; } .code { white-space: pre-wrap; } }','打印保留知识与代码，移除无意义操作入口。'],text),
 c(62,'容器查询与可复用组件','按组件得到的空间适配，而不是总看整张窗口。',[
 '同一个课程卡列表可能放在主栏、侧栏或弹窗，窗口很宽时侧栏仍可能很窄。容器查询让组件根据自己的相关容器尺寸改变布局。',
 '先在祖先声明 container-type:inline-size，再用 container 查询它的行内尺寸。被调整的通常是后代，不能用自己的尺寸查询又任意改变自己制造循环。',
 '下面 page 作为尺寸容器，cards 默认一列，容器至少 480px 时两列。改变父容器而不是整个屏幕，也能看到布局变化。',
 '建立尺寸容器会引入相应包含约束，可能影响基于内容的尺寸计算。不要为了支持查询给每个小标签都随意加 container-type。',
 '测试同一组件在宽栏和窄栏的表现，确认没有读错容器。基础一列保持可用，目标环境支持再获得增强。'
 ],'.page { box-sizing: border-box; width: min(100%,700px); container-type: inline-size; }\n.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 12px; }\n.card { min-width: 0; padding: 12px; background: #edf4fa; }\n@container (min-width: 480px) { .cards { grid-template-columns: repeat(2,minmax(0,1fr)); } }','卡片按 page 容器尺寸切换一列和两列，不只由外层窗口决定。',
 [['container-type:inline-size','建立行内尺寸查询容器。'],['@container','按相关容器条件增强后代样式。'],['组件空间','侧栏与主栏可能拥有不同实际宽度。']],
 ['窗口很宽就能保证所有侧栏组件也很宽吗？','不能，应看组件得到的空间','能，一定相同','只看屏幕分辨率','容器查询解决局部可用空间差异。'],
 ['把容器断点改为 560px。','min-width: 480px','min-width: 560px','容器至少 560px 才采用两列。'],
 ['恢复祖先的尺寸查询上下文。','container-type: inline-size','container-type: normal'],
 ['让同一列表在容器达到 600px 时三列，否则单列，明确设置容器。','.page { container-type: inline-size; }\n.cards { display: grid; grid-template-columns: minmax(0,1fr); gap: 16px; }\n.card { min-width: 0; padding: 12px; background: #edf4fa; }\n@container (min-width: 600px) { .cards { grid-template-columns: repeat(3,minmax(0,1fr)); } }','基础布局独立可用，三列随实际祖先容器宽度开启。']),
 c(63,'supports 与逐步增强','先有可靠基础，再检测某项语法能力。',[
 'supports 可以判断浏览器是否接受某个属性和值的组合，再启用增强。它是语法能力检测，不是完整兼容测试，也不证明你的布局没有错误。',
 'selector 条件还可以检查某种选择器语法是否支持。新特性不能只看网上一句“支持了”，应结合目标环境、回退方案和实际使用。',
 '下面基础版本是自然流卡片，支持 Grid 时变为两列。无论条件是否成立，课程内容与按钮都还在，不会因为增强失败整页空白。',
 '媒体查询回答环境条件，能力查询回答语法支持，容器查询回答局部空间。三者用途不同，不需要用浏览器名字字符串来猜一切。',
 '先确认基础版本完成主要任务，再开启增强观察。引入新语法是为了更好地解决问题，而不是让初学者复制一段无法解释的代码。'
 ],'.card { padding: 16px; margin-bottom: 12px; background: #edf4fa; }\n@supports (display: grid) { .cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; } }','基础自然流可读，支持 Grid 时增强为两列。',
 [['@supports','检查属性值或相关语法的解析支持。'],['回退','不具备增强时仍可完成任务。'],['实际测试','支持语法不等于具体布局一定正确。']],
 ['supports 成立能证明课程页面没有任何布局问题吗？','不能，仍需实际检查','能，所有设备都完全相同','能自动修正文案','能力检测与成品验证是两层工作。'],
 ['把增强列数改为三列。','repeat(2,','repeat(3,','支持 Grid 时三列，基础规则仍可用。'],
 ['修复能力条件拼错导致增强永不生效的问题。','@supports (display: grid)','@supports (display: gridd)'],
 ['基础卡片先可读，检测 Flex 支持后允许换行，项目基准 180px。','.card { padding: 12px; margin-bottom: 8px; background: #edf4fa; }\n@supports (display: flex) { .cards { display: flex; flex-wrap: wrap; gap: 12px; } .card { flex: 1 1 180px; min-width: 0; } }','增强按能力启用，未支持时不丢失知识内容。'])
 ]],
 ['主题、状态与有意义的动效',[
 c(11,'自定义属性与主题','集中可复用值，理解继承、覆盖和回退。',[
 '自定义属性以 -- 开头，用 var 读取。把颜色和间距集中定义，多个组件可以共享同一套选择，避免修改主题时遗漏一个角落。',
 '它们参与继承与层叠，不只是编译时替换常量。局部定义可以覆盖祖先的同名值，因此组件主题可以有自己的范围。',
 '下面根上定义强调色、底色与间距，标题和卡片共同使用。修改强调色会影响所有真正引用它的规则，不会自动改变未引用的其他颜色。',
 'var 的后备值主要应对缺失或相关无效情形，不保证解决所有属性值类型不合适的问题。变量存在但解析成当前属性不接受的值时，需要按计算值规则理解。',
 '更换颜色后仍要检查文字对比、焦点与不同背景。主题变量只是组织手段，不会自动让任意配色都可读。'
 ],':root { --accent: #254c78; --surface: #edf4fa; --space: 16px; }\n.title { color: var(--accent); }\n.card { padding: var(--space); background: var(--surface); margin-bottom: var(--space); }','标题和卡片共享根级变量，间距 16px。',
 [['--accent','参与层叠和继承的自定义属性。'],['var()','读取变量并可提供后备值。'],['局部覆盖','同一变量可在更局部的范围重新定义。']],
 ['改主题变量会自动改变所有没引用它的颜色吗？','不会，只影响实际引用关系','会，浏览器理解整个品牌','只要变量叫 accent 就会','变量不是自动主题设计服务。'],
 ['把共享间距改为 12px。','--space: 16px','--space: 12px','卡片内边距和下方外边距一起变为 12px。'],
 ['修复强调色变量名拼错。','var(--accent)','var(--acccent)'],
 ['做暖色主题：强调深棕、卡底浅暖、统一间距 20px，标题和卡片实际引用。',':root { --accent: #704324; --surface: #fff4e6; --space: 20px; }\n.title { color: var(--accent); }\n.card { padding: var(--space); background: var(--surface); margin-bottom: var(--space); }','颜色与留白集中表达，仍需按真实组合核对可读性。']),
 c(64,'深浅主题与原生控件配色','按用户偏好切换整套前景背景，而不是只反转一张底图。',[
 'prefers-color-scheme 可以反映用户的深浅配色偏好，color-scheme 则告知浏览器页面支持的配色方案，影响部分原生控件和默认绘制。',
 '切深色时应同时考虑正文、背景、边框和状态颜色。只把背景变黑，原来深色文字会看不见；也不能假设所有图片反相都合适。',
 '下面先给浅色变量，偏好深色时覆盖一组值。正文与阅读区都引用同一套变量，形成完整而克制的主题变化。',
 '产品中的手动开关还需要状态管理与保存，纯 CSS 媒体查询不等于已经记住账号偏好。本课只验证环境偏好驱动的样式。',
 '分别模拟浅深偏好，再用键盘检查控件。主题切换不应改变知识顺序，也不需要把所有元素都加过长的过渡。'
 ],':root { color-scheme: light dark; --ink: #17364d; --bg: #ffffff; --surface: #edf4fa; }\nbody { color: var(--ink); background: var(--bg); }\n.reading { padding: 16px; background: var(--surface); }\n@media (prefers-color-scheme: dark) { :root { --ink: #e5eef7; --bg: #112338; --surface: #203b54; } }','浅深环境分别使用成组的文字、底色和阅读区颜色。',
 [['prefers-color-scheme','检测相关用户配色偏好。'],['color-scheme','声明可支持的原生配色方案。'],['主题状态','手动切换和持久保存仍需脚本或系统支持。']],
 ['纯 CSS 媒体查询就等于已保存某个账号的手动主题选择吗？','不等于','等于，浏览器会建立账号数据库','只要变量够多就等于','环境查询和业务状态保存不同。'],
 ['将深色阅读区底改为更浅的 #2b4863。','#203b54','#2b4863','仅深色偏好下阅读区底色变化，浅色保持原值。'],
 ['修复深色偏好的文字仍是难辨认深色的问题。','--ink: #e5eef7','--ink: #112338'],
 ['设计浅深阅读配色：浅色深字白底，深色浅字深蓝底，正文与按钮都使用变量。',':root { color-scheme: light dark; --ink: #17364d; --bg: #ffffff; }\nbody { color: var(--ink); background: var(--bg); }\n.action { color: inherit; background: transparent; border: 1px solid currentColor; padding: 12px; }\n@media (prefers-color-scheme: dark) { :root { --ink: #e5eef7; --bg: #112338; } }','两种环境前景背景配套，按钮不因切换而消失。'],text),
 c(10,'过渡与减少动态偏好','只对需要的状态变化添加短反馈，并保留静态可用性。',[
 'transition 规定某个属性从旧值到新值怎样变化，本身不会触发改变。先写清 hover 或其他状态，再决定哪些变化需要过渡。',
 '用 all 会把后来新增的布局变化也纳入动画，可能导致意外迟滞。下面只过渡背景色，按钮的位置和尺寸保持稳定。',
 '180ms 表示时长，ease 表示速度曲线。延迟和持续时间不同，不应让普通操作先等几秒才出现反馈，容易被当成页面卡死。',
 '用户可能选择减少动态，相关媒体查询下关闭过渡，按钮仍通过颜色状态提供即时反馈。没有动画时，功能和信息应同样完整。',
 '实际悬停、移开和键盘走一遍，再模拟减少动态偏好。设计轻量反馈是为了更顺手，而不是让每个操作都表演一次。'
 ],'.action { padding: 12px 20px; background-color: #edf4fa; transition: background-color 180ms ease; }\n.action:hover { background-color: #c6dded; }\n@media (prefers-reduced-motion: reduce) { .action { transition: none; } }','仅背景色短过渡，减少动态偏好下没有过渡动画。',
 [['transition-property','哪些属性参与过渡。'],['duration / delay','持续时间与开始前等待。'],['prefers-reduced-motion','检测减少动态效果偏好。']],
 ['transition 写好后会自己不断播放吗？','不会，还需要属性状态发生改变','会永久循环','只对中文按钮会','过渡描述变化方式，不负责创造触发条件。'],
 ['把过渡时长缩短为 120ms。','180ms','120ms','正常偏好下过渡 120ms，减少动态仍关闭。'],
 ['修复减少动态规则仍保留过渡的问题。','transition: none','transition: background-color 180ms ease'],
 ['做 160ms 的边框色过渡，按钮悬停变深绿，减少动态时立即变化。','.action { padding: 12px; border: 1px solid #9bb5cc; transition: border-color 160ms ease; }\n.action:hover { border-color: #1d6b55; }\n@media (prefers-reduced-motion: reduce) { .action { transition: none; } }','只过渡明确属性，减少动态不妨碍状态辨认。']),
 c(65,'transform 与不推动邻居的变化','理解变换后的视觉位置和原布局位置可能不同。',[
 'transform 可以平移、旋转和缩放绘制内容，常见 translate、rotate、scale 都在这里。普通变换通常不让正常流中的兄弟重新占位。',
 '多个变换组合有顺序，先旋转再平移与反过来可能不同。transform-origin 指定变换参考点，不能只看最后一个函数的值猜整体结果。',
 '下面按钮在允许动态时悬停上移 2px，旁边内容不会因此像重新排版一样跟着上移。效果要轻微，避免操作目标在鼠标下逃跑。',
 '变换也可能建立层叠上下文或影响包含块，所以不只是视觉小玩具。将它随意加到整页祖先，可能改变固定子元素参照。',
 '减少动态时不位移仍保留清楚的按钮。检查鼠标、键盘和触屏，不让位移动画承担唯一反馈。'
 ],'.action { padding: 12px 20px; }\n@media (prefers-reduced-motion: no-preference) { .action:hover { transform: translateY(-2px); } }\n.action:focus-visible { outline: 3px solid #1d6b55; }','允许动态时悬停上移 2px，普通兄弟不因变换重新排位。',
 [['transform','改变绘制变换，不等于普通流重新布局。'],['transform-origin','变换的参考点。'],['变换顺序','组合函数顺序可能改变结果。']],
 ['按钮 translateY(-2px) 后，后面的正常流内容一定一起向上移吗？','不会按这种方式自动重排','一定同步移动','会重新生成 HTML','视觉变换与布局占位不同。'],
 ['把悬停上移幅度改为 1px。','translateY(-2px)','translateY(-1px)','变化更轻微，减少动态偏好仍不位移。'],
 ['修复按钮被大幅移出操作位置的问题。','translateY(-2px)','translateY(-200px)'],
 ['在允许动态时让按钮轻微放大到 1.02，键盘焦点保持清楚，减少动态无缩放。','.action { padding: 12px; }\n@media (prefers-reduced-motion: no-preference) { .action:hover { transform: scale(1.02); } }\n.action:focus-visible { outline: 3px solid #254c78; outline-offset: 3px; }','轻微缩放不改变原布局占位，不替代键盘提示。']),
 c(66,'keyframes 与有限的进入动画','给一次变化明确起终点，避免学习页持续闪动。',[
 'keyframes 命名一组关键状态，animation 将它应用到元素。它可以不依赖 hover 自己运行，因此要特别关注是否会反复打扰阅读。',
 '下面卡片从轻微透明到完全可见，持续 300ms、只播放一次。fill-mode:both 影响开始前后状态，不等于把内容永久从 DOM 隐藏。',
 '把名字拼错会导致没有对应关键帧可用；声明成功解析也不代表你看到的就是想要的时序。检查 animation-name、duration 和次数。',
 '减少动态时明确不播放，内容直接可见。不能先把基础 opacity 写成 0，再在关动画时忘记恢复，导致怕动画的人反而看不到课程。',
 '先检查完全静态版本，再加入这一次反馈。进入动画只辅助页面变化，不应让读者等动画结束才开始获取知识。'
 ],'@keyframes appear { from { opacity: .7; } to { opacity: 1; } }\n.card { padding: 16px; background: #edf4fa; animation: appear 300ms ease 1 both; }\n@media (prefers-reduced-motion: reduce) { .card { animation: none; } }','卡片一次 300ms 进入变化，结束完全可见，减少动态时直接显示。',
 [['@keyframes','声明命名的关键状态。'],['animation-iteration-count','播放次数，避免无必要无限循环。'],['fill-mode','动画前后如何应用关键状态。']],
 ['减少动态关闭动画时，基础内容应该怎样？','仍然直接可见','全部保持透明','等待学生刷新十次','功能和知识不能依赖动画才能出现。'],
 ['把进入时长改为 200ms。','300ms','200ms','正常偏好下只播放一次 200ms，减少动态仍关闭。'],
 ['修复动画引用不存在关键帧的名称。','animation: appear','animation: appears'],
 ['写一次 240ms 的淡入：从 .8 到 1，并为减少动态提供直接可见版本。','@keyframes settle { from { opacity: .8; } to { opacity: 1; } }\n.card { padding: 16px; background: #edf4fa; animation: settle 240ms ease 1 both; }\n@media (prefers-reduced-motion: reduce) { .card { animation: none; } }','关键帧名称对应，动画有限，静态版本内容可见。']),
 c(67,'动效性能与真实反馈','优先稳定操作目标，别用动画掩盖真正等待。',[
 '频繁改变宽高、位置等可能触发布局和绘制，transform、opacity 常更适合某些轻量效果，但具体性能仍取决于浏览器、内容和设备。',
 '不要为每个元素长期设置 will-change，它可能占用资源。先用性能工具确认真正卡顿在哪里，再做针对性优化，而不是把一个属性当万能加速器。',
 '下面只给按钮颜色和轻微位移短过渡，没有让整张卡不停摇动。操作目标保持稳定，减少动态时取消位移与过渡。',
 '生成课程的真实进度来自后台状态，CSS 装饰不能冒充实际完成百分比。动效可以说明“仍在处理”，但不能编造已经生成多少知识。',
 '验收时观察连续点击、滚动与较弱设备，确认没有明显卡顿和错位。宁可少一个特效，也不要让学习步骤因为视觉负担更难完成。'
 ],'.action { padding: 12px 20px; background: #edf4fa; transition: transform 160ms ease, background-color 160ms ease; }\n.action:hover { transform: translateY(-1px); background-color: #dcebf5; }\n@media (prefers-reduced-motion: reduce) { .action { transition: none; } .action:hover { transform: none; } }','按钮轻反馈，减少动态时无过渡无位移，不宣称代表后台真实进度。',
 [['布局与绘制','性能成本要按实际内容和设备观察。'],['will-change','需谨慎使用的优化提示，不应全局滥加。'],['真实状态','等待反馈与完成证据应有数据依据。']],
 ['能把循环动画直接标成真实生成进度 90% 吗？','不能，百分比需要真实依据','能，只要动画流畅','只要颜色高级就能','不能用装饰编造系统状态。'],
 ['把两种过渡时间统一缩短为 120ms。','160ms','120ms','颜色与位移都为 120ms，减少动态仍关闭。'],
 ['修复减少动态时仍发生位移的问题。','transform: none','transform: translateY(-1px)'],
 ['做只过渡颜色的 140ms 按钮，悬停不位移，减少动态立即变化。','.action { padding: 12px 20px; background: #edf4fa; transition: background-color 140ms ease; }\n.action:hover { background-color: #dcebf5; }\n@media (prefers-reduced-motion: reduce) { .action { transition: none; } }','反馈轻量、目标稳定，动画不承担真实进度含义。']),
 c(8,'焦点、悬停与按钮状态','把鼠标、键盘、禁用和输入状态分别做清楚。',[
 'hover 表示指针悬停，focus-visible 用于适合显示焦点的场景，disabled 表示控件不可用。它们不是同一个状态，不应只写一条 hover 就认为交互完整。',
 '原生按钮和输入框提供基础键盘行为，CSS 负责让状态看得见。普通 div 就算长得像按钮，也不会自动获得原生操作能力。',
 '下面可用按钮有悬停底色和键盘轮廓，禁用按钮有明确外观，输入框聚焦时也能辨认。HTML 标签继续说明每项要填什么。',
 'disabled 不应只靠很低透明度让文字难以辨认，旁边还要知道为什么暂不可用。错误提示也应包含文字，不只让边框变红。',
 '用 Tab、Shift+Tab、回车和空格分别操作。预览不提交到真实服务，但可以检查焦点路线；别把样式完成当作数据已经保存。'
 ],'.action, .secondary { padding: 12px 18px; border: 1px solid #9bb5cc; }\n.action:hover { background: #e7eff7; }\n.action:focus-visible, .field:focus-visible { outline: 3px solid #9a672d; outline-offset: 3px; }\n.secondary:disabled { color: #596b7b; background: #edf1f4; cursor: not-allowed; }','按钮和字段都有清楚键盘焦点，禁用控件状态可辨认。',
 [[':hover','指针悬停，不覆盖全部输入方式。'],[':focus-visible','清楚的焦点反馈。'],[':disabled','匹配真实禁用控件，不是仅改灰色。']],
 ['把普通按钮涂灰就等于真正 disabled 吗？','不等于，还要有实际禁用状态','等于，颜色决定能否提交','只有白天模式等于','真实状态来自元素，样式只是表达。'],
 ['把键盘轮廓改为深绿色。','#9a672d','#1d6b55','按钮和输入框焦点都变为绿色轮廓。'],
 ['修复可用按钮的焦点轮廓被移除的问题。','outline: 3px solid #9a672d','outline: none'],
 ['为表单控件和主按钮统一字体、留白与蓝色焦点轮廓，禁用按钮保留可读提示。','.action, .secondary, .field { font: inherit; padding: 10px 14px; border: 1px solid #9bb5cc; }\n.action:focus-visible, .field:focus-visible { outline: 3px solid #254c78; outline-offset: 2px; }\n.secondary:disabled { color: #596b7b; background: #edf1f4; }','键盘与禁用状态清楚，CSS 未冒充提交逻辑。'],form)
 ]],
 ['综合实践与独立验收',[
 c(68,'样式组织、命名与组件边界','让规则承担明确职责，减少局部修复影响整个站点。',[
 '课程页通常包含基础文字、卡片组件、表单组件和页面布局。把这些职责分清，比把所有规则按临时修改时间追加在文件底部更容易维护。',
 '类名可以描述组件和状态，不必把颜色或当前位置写死在名字里。状态应有真实数据依据，不能通过命名就宣称学生已经学会。',
 '下面用明确的层组织基础与组件，卡片只管理自己的外观，页面负责留白。它们之间通过变量复用颜色，而不是互相覆盖一长串祖先选择器。',
 '实际项目可以按模块拆文件；原生嵌套、预处理器和构建工具是否加入取决于规模。本课程先让普通 CSS 结构清楚，不为了三张卡搭整套复杂工具链。',
 '验收时修改一个卡片规则，观察是否误伤标题、按钮和其他区域。能说清影响范围，是独立编写样式的重要能力。'
 ],'@layer base, components;\n@layer base { :root { --ink: #17364d; } .page { padding: 24px; color: var(--ink); } }\n@layer components { .card { padding: 16px; border: 1px solid #9bb5cc; margin-block-end: 12px; } .badge { font-size: .875rem; } }','基础和卡片规则职责分明，共享文字变量但不使用过长覆盖链。',
 [['组件边界','规则尽量只影响自己负责的内容。'],['命名','描述用途而非短暂视觉位置。'],['维护验证','修改一处后检查相关区域。']],
 ['为什么不应每次修复都追加更长的选择器？','会让覆盖关系和 HTML 耦合越来越难维护','因为选择器只能写三个字符','会自动删除数据库','先修规则归属和层叠结构。'],
 ['将组件卡片留白调为 20px，基础页面留白不变。','padding: 16px','padding: 20px','只改变组件内部留白，页面仍 24px。'],
 ['修复卡片样式误选整个页面的问题。','.card { padding: 16px','.page { padding: 16px'],
 ['组织基础与卡片两层：页面 20px 留白和深色正文，卡片 12px 留白与边框。','@layer base, cards;\n@layer base { .page { padding: 20px; color: #17364d; } }\n@layer cards { .card { padding: 12px; border: 1px solid #9bb5cc; margin-bottom: 12px; } }','规则来源清楚，卡片修改不会意外接管页面职责。']),
 c(69,'项目：长篇讲义的阅读排版','把行宽、层级、长地址和代码区域组合为舒适正文。',[
 '讲义首先要便于连续理解。正文行宽、字号、行距和段落距离要配合，不能用每句话一个卡片把连贯解释拆得像仪表盘。',
 '下面限制阅读区宽度并居中，标题有少量层级，链接保留下划线。重点用文字和侧线辅助，避免所有知识都标成大红色。',
 '长地址可以换行，代码保持格式并在自身区域横向滚动。不能因为某一行源码很长，就让整张学习页一起横向拖动。',
 '使用相对单位并检查放大后的结构，正文不设固定高度。辅助说明可以由 HTML 折叠，但核心解释要直接可见。',
 '独立验收包括窄屏、较大字体、键盘链接与实际长内容。漂亮的头图不能替代下方每一段是否容易读。'
 ],'.page { box-sizing: border-box; max-width: 52rem; margin-inline: auto; padding: 1.5rem; font-family: system-ui,sans-serif; }\n.reading { line-height: 1.8; }\n.title { font-size: clamp(1.5rem,4vw,2.4rem); }\n.reading a { overflow-wrap: anywhere; text-decoration: underline; }\n.code { overflow-x: auto; padding: 12px; background: #edf4fa; }\n.note { border-inline-start: 3px solid #9a672d; padding-inline-start: 12px; }','讲义宽度受控，长链接折行、代码局部滚动，重点有克制提示。',
 [['阅读宽度','让长文不横跨整个超宽屏。'],['局部滚动','代码不拖着整页横向溢出。'],['验收场景','长内容、窄屏、放大与键盘。']],
 ['长代码撑开页面时应优先怎样处理？','给合适代码区局部滚动并检查约束','把整个 body 裁切','把所有字缩小到 6px','完整信息与可用布局应同时保留。'],
 ['把阅读区最大宽度改为 46rem。','max-width: 52rem','max-width: 46rem','长文更聚焦，代码仍局部滚动。'],
 ['修复阅读区最大宽度被写成最小宽度的问题。','max-width: 52rem','min-width: 52rem'],
 ['为同一讲义独立做紧凑版：48rem 最大宽、1rem 留白、1.75 行高、可读链接与局部代码滚动。','.page { box-sizing: border-box; max-width: 48rem; margin-inline: auto; padding: 1rem; }\n.reading { line-height: 1.75; }\n.reading a { color: #254c78; text-decoration: underline; overflow-wrap: anywhere; }\n.code { overflow-x: auto; padding: 12px; background: #edf4fa; }','排版支持真实长文，而非只适应短标题截图。'],text),
 c(70,'项目：简洁且可操作的表单','让标签、字段、状态和主要动作形成清楚路线。',[
 '表单先让用户知道填什么，再提供输入框和即时状态。标签不能用输入后消失的 placeholder 替代，控件留白和字号也应支持真实操作。',
 '下面让字段占满可用宽度但限制整个表单行宽，相关项目保持自然顺序。按钮与字段共享字体，焦点有清楚轮廓，不需要全屏都是大卡片。',
 'form:valid 可以按原生约束状态切换本例的提示显示，但不代表已发送或保存。服务端仍需校验，复杂错误文案和请求反馈通常还需脚本。',
 '原生无效状态可能在用户开始前就存在，产品设计还要考虑何时显示提示。user-invalid 等能力可按环境进一步采用，不应让学生刚打开就被一屏红框吓退。',
 '分别空表、填写有效目标、输入越界分钟并检查。CSS 能把状态表达清楚，不能冒充完整的账号业务与提交结果。'
 ],'.study-form { max-width: 32rem; font-family: system-ui,sans-serif; }\n.study-form label { display: block; margin-top: 12px; }\n.field { box-sizing: border-box; width: 100%; padding: 12px; font: inherit; border: 1px solid #9bb5cc; }\n.field:focus-visible, .action:focus-visible { outline: 3px solid #254c78; outline-offset: 2px; }\n.error { color: #9b352b; }\n.study-form:valid .error { display: none; }\n.action { padding: 12px 20px; margin-top: 16px; }','字段和标签有清楚路线，合法输入时示例提示隐藏，焦点可见。',
 [['form:valid','表单原生约束状态，不是服务端保存结果。'],['字段布局','宽度、字号、标签与间距共同支持输入。'],['错误反馈','真实规则与可见解释配合，而非只有颜色。']],
 ['表单变成 valid 是否意味着服务器已接受并保存？','没有，只说明相关原生约束状态','已经保存全部内容','已经证明用户身份','前端合法性和服务端处理不同。'],
 ['把表单最大宽度改为 28rem。','max-width: 32rem','max-width: 28rem','表单更紧凑，字段仍占内部可用宽。'],
 ['修复有效表单仍显示错误提示的反向条件。',':valid .error',':invalid .error'],
 ['独立做一版表单：最大 30rem、字段 10px 留白、标签分行、绿色焦点，合法时隐藏示例错误。','.study-form { max-width: 30rem; }\n.study-form label { display: block; margin-block: 12px 4px; }\n.field { box-sizing: border-box; width: 100%; padding: 10px; font: inherit; border: 1px solid #9bb5cc; }\n.field:focus-visible, .action:focus-visible { outline: 3px solid #1d6b55; outline-offset: 2px; }\n.study-form:valid .error { display: none; }\n.action { padding: 12px 18px; }','表单结构易读、操作易找，状态不被误当成提交成功。'],form),
 c(13,'综合：响应式学习卡片','组合主题、网格、长内容和清楚交互状态。',[
 '先让课程名和介绍完整可读，再给卡片建立统一间距与轻边框。主要按钮清楚即可，不需要每张卡都叠复杂高光和动效。',
 '下面网格采用可收缩的最小轨道，自适应列数。min(100%,180px) 避免最小列宽在极窄空间强行大于容器。',
 '强调色集中在变量中，按钮保留键盘轮廓，卡片长词允许换行。不同规则各解决一个问题，不是为了显得内容多而把所有属性都放上去。',
 '先做无动画也好用的版本，再按需要加短反馈。既有课程阅读目标不变，样式不能把课程顺序或正文信息隐藏掉。',
 '验收包括窄宽空间、较长课程名、键盘操作和用户偏好。写下每条规则的用途，比只说“高级感提升了”更具体。'
 ],':root { --accent: #254c78; }\n.page { box-sizing: border-box; padding: 24px; font-family: system-ui,sans-serif; line-height: 1.6; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,180px),1fr)); gap: 16px; }\n.card { min-width: 0; padding: 20px; border: 1px solid #b8cbdc; border-radius: 12px; overflow-wrap: anywhere; }\n.action { margin-top: 20px; padding: 12px 18px; color: var(--accent); }\n.action:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }','卡片按空间自适应，长内容不撑开，主要操作有清楚焦点。',
 [['auto-fit 网格','按可用空间安排已有项目。'],['主题变量','集中复用强调色。'],['独立验收','用真实场景判断组合规则是否稳健。']],
 ['成品是否只需检查一张宽屏截图？','不够，要查窄屏、长内容和操作','够，截图好看就完整','只要用了 Grid 就够','组合布局要验证多个实际条件。'],
 ['把卡片最小理想宽度改为 220px。','100%,180px','100%,220px','卡片列数可能减少，极窄空间仍不强行超宽。'],
 ['修复卡片无法收缩的最小宽度。','min-width: 0','min-width: 800px'],
 ['独立设计暖色卡片页：浅暖底、深棕强调、最小 200px 自动轨道、按钮可见焦点。',':root { --accent: #704324; }\n.page { padding: 20px; line-height: 1.7; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,200px),1fr)); gap: 16px; }\n.card { min-width: 0; padding: 20px; background: #fff4e6; border: 1px solid #dcc4aa; overflow-wrap: anywhere; }\n.action { padding: 12px 18px; color: var(--accent); }\n.action:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }','主题、布局与键盘反馈组成一页完整卡片样式，不只改一个标题颜色。']),
 c(71,'项目：侧栏与正文的响应式工作台','让阅读主区优先，窄屏自然回到单列。',[
 '工作台通常有页头、导航、正文和页脚，先按任务安排信息，再决定并排关系。主内容不应被过宽侧栏或一排同等重要按钮挤得难读。',
 '下面基础单列，760px 起用命名区域让侧栏 180px、正文分余量。正文列采用 minmax(0,1fr)，避免内容最小宽把整页撑开。',
 '侧栏导航仍按 DOM 的自然顺序，窄屏直接在正文前呈现。折叠交互与账号状态属于另外的功能，本例只写布局，不声称已接入工作台数据。',
 '长标题、较多导航和较大字号都应自然增加高度。不要为了模拟软件窗口，把所有区域定死高度而让文章无处可滚。',
 '验收时在 759、760、761px 附近操作，再检查 320px 窄屏。能轻松找到正文和返回入口，比维持某张设计图的固定像素更重要。'
 ],'.app-layout { display: grid; gap: 16px; padding: 16px; grid-template-columns: minmax(0,1fr); grid-template-areas: "head" "side" "main" "foot"; }\n.site-header { grid-area: head; }\n.sidebar { grid-area: side; background: #edf4fa; padding: 12px; }\n.sidebar a { display: block; padding: 8px; }\n.content { grid-area: main; min-width: 0; }\n.site-footer { grid-area: foot; }\n@media (min-width: 760px) { .app-layout { grid-template-columns: 180px minmax(0,1fr); grid-template-areas: "head head" "side main" "foot foot"; } }','窄屏单列，760px 起侧栏和正文并排，主内容可收缩。',
 [['任务优先','阅读和主要动作先明确，再设计布局。'],['minmax(0,1fr)','允许主列在布局约束下收缩。'],['布局与业务','排好位置不等于已接账号数据。']],
 ['把正文高度固定成一张截图大小，就能保证长文可用吗？','不能，要考虑内容增长和可访问滚动','能，截图比例永远相同','只要深色背景就能','真实内容长度比初始截图更重要。'],
 ['把并排布局起点改为 820px。','min-width: 760px','min-width: 820px','820px 起并排，以下保持单列。'],
 ['修复主区名与区域地图不一致的问题。','grid-area: main','grid-area: missing'],
 ['为同一骨架写单列基础布局，900px 起 200px 侧栏加正文，区域名称完整对应。','.app-layout { display: grid; gap: 12px; padding: 20px; grid-template-columns: minmax(0,1fr); grid-template-areas: "head" "side" "main" "foot"; }\n.site-header { grid-area: head; }\n.sidebar { grid-area: side; padding: 12px; background: #edf4fa; }\n.content { grid-area: main; min-width: 0; }\n.site-footer { grid-area: foot; }\n@media (min-width: 900px) { .app-layout { grid-template-columns: 200px minmax(0,1fr); grid-template-areas: "head head" "side main" "foot foot"; } }','布局按空间增强，正文与辅助区主次清楚。'],dashboard),
 c(72,'结课：解释、测量与改进','用独立作品和可复现观察验证 CSS 能力。',[
 '学完 CSS 不只是能复制一套样式。你应该能指出选择器匹配谁、冲突声明谁胜出、盒子为什么这么宽、长内容为何换行，以及窄屏怎样改变布局。',
 '先从空白样式文件做一页可用作品，再按结构、排版、布局、状态与适配逐项检查。功能正确和视觉舒适都要有具体证据，而不只给自己勾选完成。',
 '下面是一个克制的成品起点：阅读宽度受控，卡片自动排布，按钮焦点明确。把某条规则移除后，应该能说出它原本解决的问题。',
 'CSS 规范很大，字体细节、复杂遮罩、滤镜、三维变换等可继续按需查参考。当前主线覆盖现代页面的系统基础和项目实践，不冒称穷尽所有规范与浏览器差异。',
 '下一步用 JavaScript 把状态、网络请求与交互逻辑真正连起来。保留一个真实问题和改进前后记录，学习才从看懂样式走向能独立解决问题。'
 ],'.page { box-sizing: border-box; max-width: 64rem; margin-inline: auto; padding: 20px; line-height: 1.7; font-family: system-ui,sans-serif; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,200px),1fr)); gap: 16px; }\n.card { min-width: 0; padding: 16px; border: 1px solid #9bb5cc; overflow-wrap: anywhere; }\n.action { padding: 12px 18px; }\n.action:focus-visible { outline: 3px solid #254c78; outline-offset: 3px; }','成品起点可读、可缩放、有焦点，能解释每条规则的实际用途。',
 [['能力证据','独立写出代码并能解释实际结果。'],['可复现检查','记录宽度、输入方式与观察步骤。'],['课程边界','CSS 样式不等于已经完成全部前端业务。']],
 ['最能说明学会 CSS 的证据是什么？','独立作品、尺寸推导和真实适配检查','只记住 72 个标题','只用很多 !important','看懂、能改、能解释、能独立应用应相互对应。'],
 ['把最大阅读宽度调为 56rem，再描述内容行宽变化。','max-width: 64rem','max-width: 56rem','超宽屏阅读区更窄，卡片仍自适应。'],
 ['修复卡片长内容不再有换行机会的问题。','overflow-wrap: anywhere','overflow-wrap: normal; white-space: nowrap'],
 ['独立为同一页面做最小可用版：单列卡片、清楚段落、主标题层级和键盘焦点，并写一项后续改进。','.page { padding: 20px; line-height: 1.7; font-family: system-ui,sans-serif; }\n.title { font-size: 2rem; }\n.cards { display: grid; gap: 12px; }\n.card { min-width: 0; padding: 16px; border: 1px solid #9bb5cc; overflow-wrap: anywhere; }\n.action { padding: 12px 18px; }\n.action:focus-visible { outline: 3px solid #1d6b55; outline-offset: 3px; }','基础任务可完成，需另在自查记录写出实际观察和一项改进，不靠特效充当掌握证明。'])
 ]]
];
export const cssDefinition=subject('css','CSS','从选择器、层叠和盒模型，细讲文字、Flex、Grid、定位、响应式、主题与动效，最后独立完成课程页与工作台布局。','style.css',
 '先学 HTML 基础。每课可展开固定的 HTML 结构，编辑器只写 CSS；预览使用该结构且禁止脚本、外部资源和表单提交。本地练习将结构保存到 index.html，在 head 用 link 关联 style.css；真实设备、字体和打印效果仍需对应环境检查。',
 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Styling_basics',groups,
 {category:'前端开发',runtime:'browser',level:'系统基础与项目实践',prerequisiteIds:['html'],stages:['规则、选择与层叠','盒子、阅读与视觉','弹性、网格与滚动','响应式、动效与项目'],sources:[
  {title:'MDN · CSS 样式基础',url:'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Styling_basics'},
  {title:'MDN · CSS 布局',url:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout'},
  {title:'MDN · CSS 参考',url:'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference'}]});
