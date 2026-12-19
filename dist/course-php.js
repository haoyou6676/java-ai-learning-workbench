import {topic,subject} from './course-authoring.js';
import {phpFiles} from './php-practice-files.js';
function p(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'php-'+id,lab:{title,steps:['完整代码保存为UTF-8无BOM的main.php，启用PDO SQLite与mbstring，执行php main.php；Web专题另按配套工程说明启动仅本机开发服务。',practice[0],project[0]],verify:result+' 核对实际输出及题目指定的空值、失败或范围边界，保存本人实验记录。'}};}
const php=body=>'<?php\ndeclare(strict_types=1);\n'+body+'\n';
const disk=body=>php(`$base=rtrim(sys_get_temp_dir(),DIRECTORY_SEPARATOR);$dir=$base.DIRECTORY_SEPARATOR.'xingkong-php-'.bin2hex(random_bytes(8));if(!mkdir($dir,0700))throw new RuntimeException('无法建立实验目录');\ntry{\n${body}\n}finally{\n $db=null;if(dirname($dir)!==$base||!str_starts_with(basename($dir),'xingkong-php-'))throw new RuntimeException('清理范围无效');\n foreach(new DirectoryIterator($dir) as $entry){if($entry->isFile())unlink($entry->getPathname());}rmdir($dir);\n}`);
const groups=[
['运行、变量与基础表达',[
p(1,'变量、输出与字符串连接','区分数值计算、字符串连接与结果输出。',[
'PHP变量以美元符号开头，赋值把当前值存入名称。echo把内容写到当前输出通道，命令行是终端，Web环境则通常进入HTTP响应正文。',
'点号用于字符串连接，加号用于数值运算。本例先计算总分钟，再连成说明，不能把JavaScript里常见的字符串加法习惯直接搬过来。',
'declare开启严格类型调用约定，但不会代替范围验证，也不会让所有外部输入自动变成正确类型。语言类型和业务规则分别理解。',
'文件以PHP标签开始，纯PHP文件通常省略结尾标签，减少意外空白输出。保存为UTF-8无BOM，避免后面header与会话因提前输出发生问题。',
'先预测三十分钟再运行，改初值重新执行。终端结果来自实际程序，不是编辑器里的注释或网页上静态展示的参考答案。'
],php(`$minutes=20;$total=$minutes+10;echo '已学'.$total.'分钟'.PHP_EOL;`),'已学30分钟',
[['echo','输出内容。'],['.','连接字符串。'],['变量','名称保存当前值。']],
['PHP连接两段文字通常使用什么？','点号','永远是加号','数组下标','数值计算与文字连接分工不同。'],
['初始分钟改为25。','$minutes=20','$minutes=25','已学35分钟'],['修复连接误用数值加法。',"'已学'.$total","'已学'+$total"],
['独立计算阅读15分钟加20分钟，输出阅读35分钟。',php(`$first=15;$second=20;echo '阅读'.($first+$second).'分钟'.PHP_EOL;`),'阅读35分钟']),
p(12,'CLI、Web与入口文件','区分执行环境和请求生命周期。',[
'PHP可以作为命令行工具，也可以由Web服务器处理请求。直接执行php main.php与浏览器请求同一文件，环境变量、输入来源和输出解释并不完全相同。',
'本例通过PHP_SAPI识别CLI，输出当前模式；本地命令行应得到命令行模式。不要因为能打印HTML文字就说已经部署了网站。',
'Web请求一般重新建立本次脚本状态，普通变量不会自然跨请求保留。后面的会话和数据库专门解决不同范围的数据寿命。',
'php -S适合仅本机开发演示，不用于公开生产服务。服务器根目录只放允许访问的文件，真实配置和数据库不应随便置于公开目录。',
'先核对php -v和执行路径，再运行本课。找到自己的入口和环境，比安装一堆不理解的扩展更能帮助定位最初的问题。'
],php(`$mode=PHP_SAPI==='cli'?'命令行模式':'Web模式';echo $mode.PHP_EOL;`),'命令行模式',
[['PHP_SAPI','识别当前运行接口。'],['CLI','命令行执行。'],['请求寿命','普通变量不自动跨请求保留。']],
['CLI程序能执行就等于已公开部署吗？','不等于','等于，PHP自动开放公网','只要文件名main即可','运行环境与部署是不同证据。'],
['命令行提示改为CLI课堂。','命令行模式','CLI课堂','CLI课堂'],['修复环境判断反了。',"PHP_SAPI==='cli'","PHP_SAPI!=='cli'"],
['输出CLI中的阅读工具就绪，其他环境提示阅读页面。',php(`echo (PHP_SAPI==='cli'?'阅读工具就绪':'阅读页面').PHP_EOL;`),'阅读工具就绪']),
p(13,'整数、浮点与类型边界','理解实际类型，不靠外观猜测。',[
'整数25、浮点25.5和文字25是不同值类型。PHP存在自动转换场景，但输入边界最好明确要求，不能看见数字字符就假定已经是整数。',
'本例get_debug_type检查类型，再用intdiv表达整数除法。普通除法和整数商不是同一目标，尤其要注意零除数与负数边界。',
'浮点采用二进制表示，小数可能有精度误差。金额等需要精确小单位的场景可按分保存整数，而不是简单把任何浮点比较当绝对相等。',
'整数范围受平台影响，超大计算应使用合适方案，不凭一个小例子声称无限精确。当前练习保持清楚的小整数范围。',
'分别打印类型和计算结果，核对文字数字仍是string。先分清事实类型，后面的校验和数据库绑定才不会混乱。'
],php(`$text='25';$minutes=25;echo get_debug_type($text).PHP_EOL;echo get_debug_type($minutes).PHP_EOL;echo intdiv($minutes,10).PHP_EOL;`),'string\nint\n2',
[['get_debug_type','观察值实际类型。'],['intdiv','整数商运算。'],['浮点边界','二进制小数未必精确。']],
['文字25与整数25类型相同吗？','不同','永远相同','只在echo里不同','展示相似不等于类型相同。'],
['整数分钟改为35。','$minutes=25','$minutes=35','string\nint\n3'],['修复类型观察取错变量。','get_debug_type($text)','get_debug_type($minutes)'],
['观察书名为string，页数12为int，并计算除以5的整数商。',php(`$title='星图';$pages=12;echo get_debug_type($title).PHP_EOL;echo get_debug_type($pages).PHP_EOL;echo intdiv($pages,5).PHP_EOL;`),'string\nint\n2']),
p(14,'引号、插值与换行','按字符串规则构造可读文字。',[
'单引号和双引号的插值与转义行为不同。双引号可以读取变量并解释常见转义，单引号通常保留更多原样内容，不能随意互换后期待完全相同。',
'本课双引号输出课程变量，单引号配合点号也可明确连接。换行用PHP_EOL方便CLI观察，不把页面自动换行和HTML段落结构混为一谈。',
'变量名边界不清时可用花括号，避免后面文字被理解成另一变量名。模板输出还需要按HTML上下文转义，插值本身不提供Web安全。',
'多行长文字可用heredoc或nowdoc，但先把常见引号规则练清楚，不为了短提示引入难读格式。不要把真实密钥写在任何引号形式里。',
'修改课程名核对两行都更新，再比较单引号里的美元符号。观察语言实际行为，比记一句“双引号更高级”可靠。'
],php(`$course='PHP';echo "课程:{$course}".PHP_EOL;echo '学习:'.$course.PHP_EOL;`),'课程:PHP\n学习:PHP',
[['双引号','支持变量插值。'],['单引号','常用原样文字再明确连接。'],['PHP_EOL','当前平台换行。']],
['字符串插值会自动进行HTML安全转义吗？','不会','会，所有场景都安全','仅中文会','语言插值与输出上下文不同。'],
['课程改为SQL。',"$course='PHP'","$course='SQL'",'课程:SQL\n学习:SQL'],['修复第一行输出了变量名文字。','"课程:{$course}"',"'课程:{$course}'"],
['用书名变量输出书籍:星图和准备阅读:星图。',php(`$book='星图';echo "书籍:{$book}".PHP_EOL;echo '准备阅读:'.$book.PHP_EOL;`),'书籍:星图\n准备阅读:星图']),
p(15,'条件、真假与明确状态','不要把所有假值混成同一业务含义。',[
'if根据条件选择分支，但0、空字符串和null各自可能有不同业务意义。学习时长零可以合法，缺失则需要补资料，不能简单if($minutes)处理全部。',
'下面先用严格null判断缺失，再检查数字范围，最后区分零与正数。分支顺序体现业务约定，不靠提示文字反推状态。',
'条件中尽量使用明确比较，尤其是字符串零。复杂条件可拆成有意义的布尔变量，让同学能解释每一段为什么成立。',
'不要为了缩短一行套多层难读三元表达式。小型明确分支更容易测试，也更容易在规则变化时修改而不遗漏边界。',
'依次尝试null、0、20和负数，记录提示。能保留合法零，后面统计才不会把没有学习和数据丢失混为一谈。'
],php(`$minutes=0;if($minutes===null){echo '缺少时长';}elseif(!is_int($minutes)||$minutes<0){echo '时长无效';}elseif($minutes===0){echo '尚未开始';}else{echo '已经学习';}echo PHP_EOL;`),'尚未开始',
[['严格缺失检查','null与0分开。'],['分支顺序','先检查结构再处理业务值。'],['明确状态','提示对应真实事实。']],
['0分钟一定代表资料缺失吗？','不一定，可表示尚未开始','一定','只要是假值都是缺失','合法零和缺失不同。'],
['观察正数20分钟。','$minutes=0','$minutes=20','已经学习'],['修复把0误作缺失。','$minutes===null','!$minutes'],
['书籍页数先判断缺失，再输出零页或已阅读，演示0页。',php(`$pages=0;if($pages===null){echo '缺少页数';}elseif(!is_int($pages)||$pages<0){echo '页数无效';}else{echo $pages===0?'尚未阅读':'已经阅读';}echo PHP_EOL;`),'尚未阅读'])
]],
['严格比较、验证与控制流',[
p(2,'严格比较与边界条件','同时比较值和类型，避免隐式转换误判。',[
'外部输入经常是字符串，文字零看起来像数字但仍是string。===同时比较类型和值，==可能触发转换，输入边界应主动选择规则。',
'本例比较文字零和整数零，结果类型不同。这里不是说所有转换都错误，而是关键分支不能让未说明的转换替你决定业务含义。',
'false、null、空串和0应根据协议分别处理。验证函数用false表示失败时，必须使用严格比较保留合法整数零，下一课会实际练习。',
'严格比较不自动校验数值范围，整数负五仍可能类型正确却业务无效。类型、存在性和范围是相互配合的不同层。',
'把输入改成整数零、文字五和null，逐项核对。知道每次结果的原因，比一律把所有比较改成三个等号更有理解价值。'
],php(`$value='0';echo ($value===0?'整数零':'类型不同').PHP_EOL;`),'类型不同',
[['===','比较类型与值。'],['==','可能发生类型转换。'],['边界值','零与缺失按协议区分。']],
['文字零与整数零严格相同吗？','不同','相同','看变量名决定','类型是严格比较的一部分。'],
['输入改为整数零。',"$value='0'",'$value=0','整数零'],['修复误用宽松比较。','$value===0','$value==0'],
['比较文字12和整数12，输出不同类型。',php(`$pages='12';echo ($pages===12?'相同':'不同类型').PHP_EOL;`),'不同类型']),
p(6,'filter校验与合法零','区分失败false和合法数字0。',[
'filter_var可以按指定规则验证整数，失败返回false。合法0也是假值，所以不能用if(!$n)把零分钟误拒绝，必须明确比较失败标记。',
'本例输入文字零，设置最小值零，再判断$n===false。输入来源保持固定，集中观察验证工具的返回约定，不冒充已经接到浏览器表单。',
'范围规则由业务定义，语法能解析不等于负时长可接受。转换失败也不能用0填补，否则真实成绩与输入错误无法区分。',
'真实表单还可能传数组而非字符串，访问前要先验证输入形状。不能仅因控件设计成一个文本框就信任所有HTTP请求。',
'尝试0、25、负数和abc，记录每项结果。让验证边界明确，后续接口才知道应该返回成功还是请求错误。'
],php(`$raw='0';$n=filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0]]);echo ($n===false?'无效':$n).PHP_EOL;`),'0',
[['filter_var','按规则验证值。'],['===false','不误拒绝合法零。'],['min_range','整数下界约定。']],
['为何用===false检查失败？','0可能合法','所有字符串都空','false大于0','失败标记与合法值不同。'],
['验证25分钟。',"$raw='0'","$raw='25'",'25'],['修复零被当作失败。','$n===false','!$n'],
['验证阅读页数字母abc，输出页数无效。',php(`$raw='abc';$pages=filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0]]);echo ($pages===false?'页数无效':$pages).PHP_EOL;`),'页数无效']),
p(16,'null、isset与array_key_exists','区分键不存在与存在但为空。',[
'记录里可能完全没有note键，也可能明确把note设为null。isset在不存在或值为null时都返回false，array_key_exists则只关心键是否存在。',
'本例note存在但为null，所以两个检查结果不同。??也按缺失或null回退，不会把空字符串自动替换成默认值。',
'用户主动清空笔记是空字符串，不应刷新后又恢复默认文字。存在性、可空值和业务是否完整要分别定义，不能全用一个真假条件。',
'数组输入来自JSON或表单时先确认容器形状。工具函数的返回正确不代表字段内容就安全，后续输出仍需按上下文处理。',
'把null改为空字符串观察isset变true，再删除键观察存在性。三种状态都能解释，才能可靠处理学习草稿。'
],php(`$record=['note'=>null];echo (isset($record['note'])?'isset':'not-set').PHP_EOL;echo (array_key_exists('note',$record)?'key-exists':'no-key').PHP_EOL;echo ($record['note']??'默认笔记').PHP_EOL;`),'not-set\nkey-exists\n默认笔记',
[['isset','null也视作未设置。'],['array_key_exists','检查键是否存在。'],['??','缺失或null时回退。']],
['键存在且值null时array_key_exists如何？','true','一定false','随机','存在性与可空值不同。'],
['把笔记设为空字符串。',"'note'=>null","'note'=>''",'isset\nkey-exists\n'],['修复把键存在性误用isset。',"array_key_exists('note',$record)","isset($record['note'])"],
['书籍备注为空串，验证键存在并保留主动清空。',php(`$book=['note'=>''];echo (array_key_exists('note',$book)?'存在':'缺失').PHP_EOL;echo (($book['note']??'默认')===' '?'空格':($book['note']===''?'空文本':'其他')).PHP_EOL;`),'存在\n空文本']),
p(17,'match与穷尽分支','按严格匹配把状态转换成说明。',[
'match根据严格值匹配并返回结果，不会像宽松比较那样随意转换类型。它适合有限状态映射，不能把所有复杂流程都压成一段巨大的表达式。',
'下面todo与done对应待学习与已完成，其他状态走明确default。没有匹配且没有默认时会抛出错误，不能假定未知值会自动变空白。',
'match不依赖switch里常见的break穿透规则，每个分支返回结果。理解语义后再选择写法，不能只把switch关键字换成match。',
'未知状态通常需要按实际业务记录问题，而不是永远悄悄显示已完成。本例提示未知状态，避免学习证据被错误推断。',
'尝试todo、done和一个拼错值，核对三种说明。有限状态映射清楚，后续HTTP与数据库记录就更容易保持一致。'
],php(`$state='todo';$label=match($state){'todo'=>'待学习','done'=>'已完成',default=>'未知状态'};echo $label.PHP_EOL;`),'待学习',
[['match','严格匹配并产生值。'],['default','明确处理未匹配状态。'],['状态映射','代码值转成可读说明。']],
['match默认采用宽松比较吗？','不，采用严格匹配','是，所有文字自动转数字','只看分支长度','匹配类型和值都要对应。'],
['状态改为done。',"$state='todo'","$state='done'",'已完成'],['修复todo映射成完成。',"'todo'=>'待学习'","'todo'=>'已完成'"],
['阅读状态new映射未读、read映射已读，未知有提示，演示read。',php(`$state='read';echo match($state){'new'=>'未读','read'=>'已读',default=>'状态无效'}.PHP_EOL;`),'已读']),
p(18,'循环、continue与break','让过滤和提前结束各有明确含义。',[
'循环逐项处理清单，continue跳过本轮剩余部分，break结束当前循环。两者作用范围不同，混用会把后面的合法记录全部漏掉。',
'下面忽略非正时长，但仍继续读取后续二十分钟。若把continue换成break，碰到负数就提前停，总和只剩十。',
'累计变量在循环外初始化，避免每一轮归零。真实输入若包含字符串或对象，要先校验，当前固定整数数组先练控制流。',
'循环不应承担所有展示和存储职责，先把规则计算清楚再输出。嵌套循环更需要说明跳出哪一层，不能靠缩进猜语义。',
'用混合数据与空数组核对输出，解释为什么负值不影响后续合法项。能说明控制流才方便读懂后面的数组函数版本。'
],php(`$total=0;foreach([10,-5,20] as $n){if($n<=0)continue;$total+=$n;}echo $total.PHP_EOL;`),'30',
[['continue','只跳过当前一轮。'],['break','终止循环。'],['累计器','保留已经处理的结果。']],
['想忽略一个无效项继续后续应使用什么？','continue','break','停止整个PHP进程','过滤一项不等于结束全部。'],
['最后一项改为30。','[10,-5,20]','[10,-5,30]','40'],['修复误把跳过写成终止。','continue','break'],
['累计12、负2、18页，只跳过无效项。',php(`$pages=0;foreach([12,-2,18] as $n){if($n<=0)continue;$pages+=$n;}echo $pages.PHP_EOL;`),'30'])
]],
['数组、清单与引用',[
p(3,'数组与foreach累计','按每条记录计算，不在循环内丢掉累计结果。',[
'PHP数组可表示顺序清单或键值记录，foreach逐项取得值。本例只累计正时长，数组里的负五不计入，后面的二十仍继续处理。',
'累计器在循环外设为零，每次遇到合法值才增加。若每轮先清零，最后只留下当前一项，视觉上仍有数字却不符合总量规则。',
'真实接口应在输入边界报告非法数据，本例固定混合整数用于比较过滤行为。不要把忽略负数当成所有业务都应该默默丢数据。',
'foreach可以只读，也可以按引用修改原数组；当前采用只读值遍历，先把计算职责保持清楚。引用遍历下一章内会专门比较清理边界。',
'分别测试空清单、全无效和混合数据，核对结果。只有一组正数例子会掩盖累计位置和过滤条件的错误。'
],php(`$items=[10,-5,20];$total=0;foreach($items as $n){if($n>0)$total+=$n;}echo $total.PHP_EOL;`),'30',
[['foreach','逐项遍历。'],['数组','清单或键值数据。'],['累计器','保存已经处理的结果。']],
['累计器通常在哪里初始化？','循环前','每轮最后','只在echo里面','避免反复丢掉已处理结果。'],
['二十分钟改为三十。','[10,-5,20]','[10,-5,30]','40'],['修复每次合法项之前清零。','$total+=$n;','$total=0;$total+=$n;'],
['累计阅读12、18与负2页，负项不计。',php(`$total=0;foreach([12,18,-2] as $pages){if($pages>0)$total+=$pages;}echo $total.PHP_EOL;`),'30']),
p(19,'列表、关联数组与键','理解下标、记录字段和JSON形状。',[
'PHP的array既可作列表也可作关联映射，键的形状会影响JSON编码。顺序0到n的键通常编码成数组，带名称的键则通常成为对象。',
'本例课程记录使用name和minutes键，外层清单用数字键。读取字段与遍历清单分开，不能把整条数组直接当文字连接。',
'键可能被PHP按规则转换，例如某些数字字符串会作为整数键。需要稳定协议时明确字段结构，不靠看起来相同的键猜结果。',
'array_is_list可以检查是否连续列表，筛选或删除后可能不再连续，需要输出JSON数组时可明确array_values重新编号。',
'检查外层是否列表，再读取第一门课程名。理解结构，后续表单、JSON与数据库记录才能互相对应。'
],php(`$items=[['name'=>'PHP','minutes'=>25],['name'=>'SQL','minutes'=>20]];echo (array_is_list($items)?'列表':'映射').PHP_EOL;echo $items[0]['name'].PHP_EOL;`),'列表\nPHP',
[['关联数组','按名称组织字段。'],['array_is_list','检查连续数字键。'],['JSON形状','键结构影响数组或对象。']],
['删除或筛选后数字键一定连续吗？','不一定','一定自动归零','只要值是中文就连续','键与值是不同维度。'],
['第一门名称改为Java。',"'name'=>'PHP'","'name'=>'Java'",'列表\nJava'],['修复读取了时长而非名称。',"$items[0]['name']","$items[0]['minutes']"],
['建立两本书外层列表，输出是列表和首本星图。',php(`$books=[['title'=>'星图','pages'=>12],['title'=>'远行','pages'=>20]];echo (array_is_list($books)?'列表':'映射').PHP_EOL;echo $books[0]['title'].PHP_EOL;`),'列表\n星图']),
p(20,'筛选、映射与重新编号','保存来源清单，单独计算可见内容。',[
'array_filter选择满足条件的项，array_map把每项转换为另一表示。筛选会保留原键，输出列表时通常还要明确array_values重新编号。',
'下面从两门课程中筛出未完成项，再取名称。原清单仍有两项，显示范围变化不应删除已经完成的学习记录。',
'不要把筛选结果总数当整体进度分母，待学清单和全部清单职责不同。计算派生结果能减少相互矛盾的状态。',
'回调尽量保持只计算，不顺手写数据库或修改外层数组。副作用和展示变换混在一起，后面很难解释为什么一次显示改变了资料。',
'核对待学CSS、原清单二项，再把done改为true检查空结果。空数组仍是合法结果，不应该变成null或报错。'
],php(`$items=[['name'=>'HTML','done'=>true],['name'=>'CSS','done'=>false]];$todo=array_values(array_filter($items,fn($x)=>!$x['done']));echo json_encode(array_map(fn($x)=>$x['name'],$todo),JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).PHP_EOL;echo count($items).PHP_EOL;`),'["CSS"]\n2',
[['array_filter','保留符合条件项及原键。'],['array_map','逐项转换。'],['array_values','重新建立连续列表键。']],
['筛选后为何常用array_values输出列表？','让数字键连续','让所有文字变数字','自动保存数据库','协议数组形状需要明确。'],
['待学课程改为Vue。',"'name'=>'CSS'","'name'=>'Vue'",'["Vue"]\n2'],['修复筛出了已完成项。',"fn($x)=>!$x['done']","fn($x)=>$x['done']"],
['筛出未读书名，保留原书单总数。',php(`$books=[['title'=>'星图','read'=>false],['title'=>'远行','read'=>true]];$shown=array_values(array_filter($books,fn($b)=>!$b['read']));echo json_encode(array_column($shown,'title'),JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).PHP_EOL;echo count($books).PHP_EOL;`),'["星图"]\n2']),
p(21,'排序与比较器','需要保留原始顺序时先复制数组。',[
'sort和usort会修改传入数组，若排序只是展示，就应先复制。不要在统计或读取时偷偷改变来源清单，让其他使用者看到意料之外的顺序。',
'本例复制三项分钟，使用飞船运算符比较数字，输出升序副本和原序。比较器返回负、零、正表达先后，不是仅返回布尔真假。',
'PHP数组按值赋值通常有写时复制机制，这里足以隔开排序对原数组的修改。对象元素的内部可变状态仍需额外理解，不能概括成所有深层都独立复制。',
'相同值需要业务稳定规则时可增加明确次键，不用随机比较。排序算法不能补救数据身份或结构校验问题。',
'核对5、20、30与原来30、5、20都正确。分别展示来源和结果，能直接揭露错误的原地修改。'
],php(`$items=[30,5,20];$sorted=$items;usort($sorted,fn($a,$b)=>$a<=>$b);echo implode(',',$sorted).PHP_EOL;echo implode(',',$items).PHP_EOL;`),'5,20,30\n30,5,20',
[['usort','用比较器原地排序。'],['<=>','返回比较结果。'],['排序副本','展示变化不改来源。']],
['比较器只返回a大于b的布尔值合适吗？','不合适，应返回负零正约定','总是合适','值小就可以','比较器需完整表达先后关系。'],
['三十改为四十。','[30,5,20]','[40,5,20]','5,20,40\n40,5,20'],['修复比较方向相反。','$a<=>$b','$b<=>$a'],
['排序书籍页数80与20，保留原序。',php(`$pages=[80,20];$sorted=$pages;usort($sorted,fn($a,$b)=>$a<=>$b);echo implode(',',$sorted).PHP_EOL;echo implode(',',$pages).PHP_EOL;`),'20,80\n80,20']),
p(22,'引用遍历与unset','完成引用修改后解除循环变量关联。',[
'foreach按引用遍历时，循环变量会关联到原数组元素。循环结束后这种关联可能仍指向最后一项，下一次赋值就会意外改掉末项。',
'本例先用引用遍历，再unset循环变量，随后普通值遍历只输出结果。若省略unset，最后一项可能被第二轮循环当前值覆盖。',
'unset这里解除局部引用，并不是删除原数组最后一条记录。理解引用关系，比认为“循环结束变量自动失效”更符合实际行为。',
'如果任务只需计算，优先普通遍历或生成新数组，不为省一行随意加引用。引用带来的共享修改需要清楚拥有者和寿命。',
'运行正确与错误起始代码比较1、2、3和末项变化，再解释原因。这个小反例比泛泛地说引用危险更有指导作用。'
],php(`$items=[1,2,3];foreach($items as &$value){}unset($value);foreach($items as $value){}echo implode(',',$items).PHP_EOL;`),'1,2,3',
[['引用遍历','循环变量关联原元素。'],['unset','解除本地引用关系。'],['寿命边界','循环后仍可能残留关联。']],
['引用遍历后unset循环变量会删除最后记录吗？','不会，只解除变量关联','一定删除','会清空整个数组','变量引用和数组元素不是同一概念。'],
['数组改为2、4、6。','[1,2,3]','[2,4,6]','2,4,6'],['修复引用变量残留。','unset($value);',''],
['用普通遍历计算阅读页数和，不建立引用。',php(`$pages=[2,4,6];$sum=0;foreach($pages as $n)$sum+=$n;echo $sum.PHP_EOL;`),'12'])
]],
['函数、类型与作用域',[
p(4,'函数签名与返回值','让计算返回结果，由调用方决定展示。',[
'函数接收参数、按规则处理并返回结果，调用者再决定echo或保存。函数里打印一段文字不等于返回数值，后续组合需要明确返回契约。',
'本例用int参数与int返回表达整数分钟，剩余量下限为零。类型正确不代表范围一定正确，负目标等业务规则在真实输入边界还要验证。',
'严格类型约定对调用场景有具体规则，不会让所有运算停止转换。先让函数输入输出清楚，再补必要的业务限制。',
'函数职责保持单一，不在计算剩余量时顺手启动会话或发送HTTP。纯计算更容易用反例测试，也更便于不同界面复用。',
'用30与18得到12，再测完成超过目标返回0。结果由规则决定，而不是为了配合参考答案硬编码一个数字。'
],php(`function remaining(int $goal,int $done):int{return max(0,$goal-$done);}echo remaining(30,18).PHP_EOL;`),'12',
[['return','将结果交还调用方。'],['参数类型','约定接受的类型。'],['返回类型','约定结果类型。']],
['函数内echo就等于返回结果吗？','不等于','永远相同','仅整数相同','输出和返回服务不同目的。'],
['已完成改为20。','remaining(30,18)','remaining(30,20)','10'],['修复减法方向相反。','$goal-$done','$done-$goal'],
['独立定义阅读剩余页数，目标20已读8输出12。',php(`function pagesLeft(int $total,int $read):int{return max(0,$total-$read);}echo pagesLeft(20,8).PHP_EOL;`),'12']),
p(23,'默认参数与命名参数','明确调用意图，并知道参数名属于接口。',[
'默认参数适合确实有合理默认的配置，调用者不传时才使用。重要业务字段不应为了方便就猜默认值，否则缺资料会变成看似完成的记录。',
'命名参数让调用者按参数名说明含义，顺序可以不同。参数名因此成为调用契约的一部分，随意重命名会影响已有调用。',
'本例minutes默认二十五，title必须提供，调用时显式命名。不要把位置参数放在命名参数之后，也不要同一参数同时传两次。',
'只读一眼就能知道哪个数字是时长，比一串无意义位置值更好。过多可选参数也说明函数可能承担了过多职责，应按真实需求简化。',
'分别传默认分钟和显式三十分钟，核对结果。默认不是覆盖用户提供合法值，更不能把零分钟自动换二十五。'
],php(`function plan(string $title,int $minutes=25):string{return $title.':'.$minutes;}echo plan(title:'PHP').PHP_EOL;echo plan(minutes:30,title:'SQL').PHP_EOL;`),'PHP:25\nSQL:30',
[['默认参数','缺省时采用的明确值。'],['命名参数','按名称表达调用意图。'],['接口名称','参数名变更可能破坏调用。']],
['使用命名参数后重命名形参是否可能影响调用者？','可能','绝不可能','只影响注释','参数名已被调用直接使用。'],
['默认分钟改为20。','int $minutes=25','int $minutes=20','PHP:20\nSQL:30'],['修复返回值漏掉实际分钟。',"$title.':'.$minutes","$title.':25'"],
['定义阅读计划书名必填、页数默认10，命名调用星图和远行12页。',php(`function reading(string $book,int $pages=10):string{return $book.':'.$pages;}echo reading(book:'星图').PHP_EOL;echo reading(pages:12,book:'远行').PHP_EOL;`),'星图:10\n远行:12']),
p(24,'闭包、箭头函数与捕获','理解变量何时取值，避免误读共享状态。',[
'闭包可以携带定义位置的外部变量，箭头函数默认按值捕获用到的变量。定义后修改外部普通值，不会自动改掉已经捕获的那份值。',
'本例offset最初是二，创建箭头函数后再改成五，调用add(3)仍应得到五。不是三加五，捕获发生在函数创建时。',
'普通匿名函数通过use声明捕获，按引用捕获则会共享后续变化。是否共享应由需求决定，不用引用来掩盖不清楚的状态流。',
'闭包适合短小回调和组合逻辑，不应偷偷捕获整个巨大可变环境。函数依赖越明确，越容易写出能复现的测试。',
'先预测再运行，改变初始offset观察。理解捕获时机，后面的array_map和事件回调才不只是照着拼语法。'
],php(`$offset=2;$add=fn(int $n):int=>$n+$offset;$offset=5;echo $add(3).PHP_EOL;`),'5',
[['箭头函数','简洁闭包，自动按值捕获。'],['use','普通闭包显式声明外部依赖。'],['捕获时机','创建时的值可能不同于后续外部值。']],
['普通数值被箭头函数捕获后外部修改一定同步吗？','不一定，默认按值捕获','一定','会自动变数据库字段','捕获方式决定连接。'],
['初始offset改为4。','$offset=2','$offset=4','7'],['修复漏掉偏移量。','$n+$offset','$n'],
['普通闭包use捕获阅读步长2，外部改为5后调用3仍得5。',php(`$step=2;$next=function(int $page)use($step):int{return $page+$step;};$step=5;echo $next(3).PHP_EOL;`),'5']),
p(25,'联合类型、可空与显式失败','用类型表达允许范围，不把null强行算成零。',[
'联合类型允许明确的多种类型，可空类型则表达值可能缺失。它们让调用契约更清楚，但不能代替业务范围和输入结构检查。',
'本例?int表示整数或null，缺失返回未填写，合法零仍显示0。不要把null直接强制转int后当作真实学习记录。',
'函数返回string让展示由调用者处理，不在某个分支返回数组另一个分支返回数字而不说明。类型变化要符合清楚的接口目的。',
'外部字符串输入应先解析验证，再交给这类内部函数。严格类型报错提示类型不符，但用户仍需要可读的修正说明。',
'分别测试null、0和25，核对缺失与合法值。能明确表达不知道，比给任何问题都填一个0更可靠。'
],php(`function label(?int $minutes):string{return $minutes===null?'未填写':(string)$minutes;}echo label(null).PHP_EOL;echo label(0).PHP_EOL;`),'未填写\n0',
[['?int','整数或null。'],['联合类型','明确允许多种类型。'],['缺失语义','不把null冒充真实零值。']],
['缺失时直接转成0可靠么？','不可靠，会混淆未知和合法零','总可靠','只要strict_types就可靠','类型转换不能替你决定事实。'],
['第二次改为25分钟。','label(0)','label(25)','未填写\n25'],['修复把零也判为未填写。','$minutes===null','!$minutes'],
['用可空整数显示阅读页数，null未记录，0保留0页。',php(`function pagesLabel(?int $pages):string{return $pages===null?'未记录':$pages.'页';}echo pagesLabel(null).PHP_EOL;echo pagesLabel(0).PHP_EOL;`),'未记录\n0页']),
p(26,'局部、全局与静态状态','知道数据属于一次调用还是持续多次调用。',[
'函数内普通局部变量每次调用重新建立，static局部变量则在相应运行范围中保留。把计数放在哪里会改变业务含义，不能只为让数字增加就随意改global。',
'下面next在同一次CLI进程中依次返回一和二。Web常见请求生命周期不同，不应据此认定static变量能跨所有HTTP请求永久保存。',
'global让函数依赖外部可变名称，容易让调用顺序影响结果。优先明确参数和返回，确需共享时选择有范围的对象或存储。',
'长期运行进程与普通请求脚本也有区别，用户隔离不能依赖模糊全局状态。学习账号数据需要真实身份范围与持久化策略。',
'连续调用两次再重新启动程序，核对重新从一开始。状态寿命是功能的一部分，不能靠一次输出推断永久保存。'
],php(`function nextId():int{static $id=0;return ++$id;}echo nextId().PHP_EOL;echo nextId().PHP_EOL;`),'1\n2',
[['局部变量','属于当前函数调用。'],['static局部','当前运行范围中保留。'],['状态寿命','进程与请求需区分。']],
['CLI中的static计数能证明跨所有Web请求永久保存吗？','不能','能','只要函数名是nextId就能','运行生命周期不同。'],
['编号从5开始递增。','static $id=0','static $id=5','6\n7'],['修复每次调用重新初始化。','static $id=0','$id=0'],
['用显式对象保存阅读次数，不依赖global或静态。',php(`$state=['reads'=>0];function add(array $state):array{$state['reads']++;return $state;}$state=add($state);$state=add($state);echo $state['reads'].PHP_EOL;`),'2'])
]],
['对象、接口与命名空间',[
p(7,'类、构造与封装','让对象通过明确方法维护有效状态。',[
'类组织相关状态和行为，构造函数建立初值，private字段限制外部绕过规则直接修改。对象不因为看起来像记录就自动保存进数据库。',
'本例Session保存分钟，构造时按教学规则将负值限制为零。真实业务也可选择直接拒绝，关键是明确规则，不让无效值悄悄混入统计。',
'minutes方法公开必要读取接口，不把内部每个字段都暴露。封装的目的在于约束状态变化和降低依赖，不是为了制造更多文件。',
'两个new会建立独立实例，除非你主动共享对象引用。后面通过接口和组合复用行为，先理解单个对象自己的状态寿命。',
'分别创建正数和负数对象，核对约定。类型与可见性只能检查一部分结构，业务正确仍需实际测试。'
],php(`class Session{private int $minutes;public function __construct(int $n){$this->minutes=max(0,$n);}public function minutes():int{return $this->minutes;}}$s=new Session(25);echo $s->minutes().PHP_EOL;`),'25',
[['class','定义对象类型。'],['__construct','建立实例初始状态。'],['private','限制内部成员访问。']],
['private字段会自动保存到数据库吗？','不会','会','只要类名Session就会','封装与持久化分开。'],
['创建40分钟实例。','new Session(25)','new Session(40)','40'],['修复构造时没有保存输入。','$this->minutes=max(0,$n)','$this->minutes=0'],
['定义Book保存非负页数，创建12页并读取。',php(`class Book{private int $pages;public function __construct(int $pages){$this->pages=max(0,$pages);}public function pages():int{return $this->pages;}}echo (new Book(12))->pages().PHP_EOL;`),'12']),
p(27,'构造提升与只读数据','简化明确字段，同时理解readonly上限。',[
'构造属性提升把常见的字段声明和构造赋值写在参数处，减少重复。readonly适合创建后不再重新赋值的字段，不能用它替代所有数据验证。',
'本例readonly类表示一张课程信息卡，构造时检查分钟非负。只读约束保护字段赋值，不代表它是数据库事务或自动线程安全。',
'若只读字段里保存可变对象，内部对象仍可能发生变化，所以不要概括成所有深层数据永远冻结。当前使用字符串与整数，边界简单清楚。',
'PHP8.2及以上支持readonly类，课程会明确最低语法要求。旧环境报语法错误时先检查版本，而不是把关键字拼写不断改来改去。',
'创建后读取标题与分钟，尝试重新赋值应报错。练习主要看结构表达是否清楚，不为一张卡额外引入复杂DTO框架。'
],php(`readonly class Lesson{public function __construct(public string $title,public int $minutes){if($minutes<0)throw new InvalidArgumentException('分钟无效');}}$lesson=new Lesson('PHP',25);echo $lesson->title.':'.$lesson->minutes.PHP_EOL;`),'PHP:25',
[['构造提升','在构造参数声明属性。'],['readonly','约束字段重新赋值。'],['浅层边界','不自动冻结嵌套可变对象。']],
['readonly会自动深度冻结所有对象内部吗？','不会','会','仅中文字段会','属性重新赋值与内部对象变化不同。'],
['分钟改为30。',"new Lesson('PHP',25)","new Lesson('PHP',30)",'PHP:30'],['修复读取了错误字段作为时长。','$lesson->minutes','$lesson->title'],
['定义只读书籍卡，标题星图、页数12，构造拒绝负页数。',php(`readonly class BookCard{public function __construct(public string $title,public int $pages){if($pages<0)throw new InvalidArgumentException('页数无效');}}$book=new BookCard('星图',12);echo $book->title.':'.$book->pages.PHP_EOL;`),'星图:12']),
p(28,'接口与可替换实现','让调用方依赖必要能力而非全部内部细节。',[
'接口声明一组公开能力，不负责替所有实现保存数据。调用方按接口使用服务，可以在保持契约的前提下替换具体实现。',
'本例Clock只提供now，FixedClock返回可控时间，remaining依赖Clock。这样测试不必真的等待，业务计算也不用认识底层系统时钟。',
'不应为每个只有一行的函数都造接口，只有确实有替换或清楚边界时才有价值。这里用真实可控时钟说明用途，不搭多层空壳。',
'实现类的方法签名需要满足接口约定，不能返回另一个未说明类型。类型兼容只是底线，实现仍须遵守语义，比如时间单位一致。',
'将固定时间从8改成10，剩余应由2变0。替换依赖后结果可预测，才能验证接口帮助了实际测试。'
],php(`interface Clock{public function now():int;}class FixedClock implements Clock{public function __construct(private int $value){}public function now():int{return $this->value;}}function left(int $end,Clock $clock):int{return max(0,$end-$clock->now());}echo left(10,new FixedClock(8)).PHP_EOL;`),'2',
[['interface','声明必要能力契约。'],['implements','实现接口。'],['可替换依赖','提供真实测试边界。']],
['所有一行函数都必须有接口吗？','不必，按实际替换需求','必须越多越好','接口自动让代码并行','抽象应降低真实复杂度。'],
['固定时间改为10。','new FixedClock(8)','new FixedClock(10)','0'],['修复时间差方向。','$end-$clock->now()','$clock->now()-$end'],
['定义书名来源接口与固定来源，调用方只读取title。',php(`interface TitleSource{public function title():string;}class FixedBook implements TitleSource{public function title():string{return '星图';}}function label(TitleSource $source):string{return '阅读:'.$source->title();}echo label(new FixedBook()).PHP_EOL;`),'阅读:星图']),
p(29,'继承、重写与组合','按关系选择复用，避免只为省代码套继承。',[
'继承表达一种类型也是另一种类型，组合则让对象拥有另一个能力。只想复用几行文字时，不一定值得建立一条越来越深的父子链。',
'本例Formatter负责展示格式，LessonView通过构造拿到它并调用。页面与格式器职责分开，需要替换格式时不必让页面继承格式器。',
'继承重写需要遵守父类型约定，不能把原本可用的方法改成拒绝大多数合法输入。组合也要保持边界，不暴露无关内部字段。',
'优先写出能解释的关系，再决定语法。名字像某类不代表业务真的是那种类，不为显得面向对象把每个词都变成继承层。',
'运行后读到课程前缀，再把格式器换成阅读说明。理解谁拥有谁，才能把更大系统拆得清楚。'
],php(`class Formatter{public function format(string $name):string{return '课程:'.$name;}}class LessonView{public function __construct(private Formatter $formatter){}public function show(string $name):string{return $this->formatter->format($name);}}echo (new LessonView(new Formatter()))->show('PHP').PHP_EOL;`),'课程:PHP',
[['组合','对象持有需要的能力。'],['继承','表达类型关系并遵守约定。'],['职责边界','显示格式与页面分开。']],
['仅为复用几行格式是否必须继承？','不必，可用组合或函数','必须','继承自动解决所有依赖','关系应由业务含义决定。'],
['课程名改为SQL。',"->show('PHP')","->show('SQL')",'课程:SQL'],['修复格式器忽略传入名称。',"'课程:'.$name","'课程:固定'"],
['组合阅读格式器与页面，输出书籍:星图。',php(`class BookFormatter{public function format(string $title):string{return '书籍:'.$title;}}class ReadingView{public function __construct(private BookFormatter $formatter){}public function render(string $title):string{return $this->formatter->format($title);}}echo (new ReadingView(new BookFormatter()))->render('星图').PHP_EOL;`),'书籍:星图']),
p(30,'命名空间与类名边界','用空间区分同名类型，避免全局冲突。',[
'不同模块可能都叫Lesson，命名空间帮助区分完整类型身份。它不自动加载文件，也不是操作系统目录权限，类名和路径仍需要工程约定连接。',
'本例在Study空间声明Lesson，在全局空间创建完整类名。declare后再声明命名空间，避免在namespace前产生不允许的输出或普通语句。',
'use可以给类型导入简短名称或别名，它不是把文件执行进来。Composer自动加载是另一层工具，后面实际工程需要明确autoload映射。',
'当前单文件演示两个空间，方便直接运行。真正拆文件时仍要require或已配置自动加载，不能仅靠文件名和类名相似就期待自动找到。',
'观察完整类名与标题，再更换空间内标题。类型身份清楚，才便于组织后面的数据库与Web项目。'
],php(String.raw`namespace Study{class Lesson{public function title():string{return 'PHP';}}}namespace{echo (new \Study\Lesson())->title().PHP_EOL;}`),'PHP',
[['namespace','划分类名空间。'],['use','导入名称，不等于加载文件。'],['自动加载','按工程规则寻找类型文件。']],
['use语句是否自动执行任意对应文件？','不等于，需要加载机制','一定会','只看文件名大小写','名称导入与文件加载不同。'],
['标题改为SQL。',"return 'PHP'","return 'SQL'",'SQL'],['修复创建了不存在的完整类型名。','new \\Study\\Lesson()','new \\Study\\Missing()'],
['在Reading空间定义Book，全球空间用完整名称输出星图。',php(String.raw`namespace Reading{class Book{public function title():string{return '星图';}}}namespace{echo (new \Reading\Book())->title().PHP_EOL;}`),'星图'])
]],
['异常、生成器与现代类型',[
p(8,'异常与明确的失败原因','只处理已理解的失败，不伪装成功。',[
'异常将当前操作无法正常完成的原因交给调用方。throw和catch让失败控制流明确，但捕获后是否重试、提示或继续必须由真实业务决定。',
'本例minutes拒绝负数，合法值返回原数。catch只把已识别输入错误转成可读提示，不无条件吞掉所有程序缺陷并返回零。',
'异常类型和信息都应有用途，内部路径与秘密不应直接公开到Web响应。用户可修正的输入原因可以说明，未知内部错误则需受控诊断。',
'finally用于资源释放，不保证业务成功。文件、锁和事务后面会演示成对收尾，不能因为catch后能echo就忽略未释放资源。',
'尝试负数和25，比较成功失败路径。零合法时仍应保留零，不与出错后随便填的默认值混淆。'
],php(`function minutes(int $n):int{if($n<0)throw new InvalidArgumentException('时长不能为负');return $n;}try{echo minutes(-5).PHP_EOL;}catch(InvalidArgumentException $e){echo $e->getMessage().PHP_EOL;}`),'时长不能为负',
[['throw','传播失败原因。'],['catch','处理特定异常。'],['异常边界','业务失败与内部缺陷分开。']],
['catch后总返回0可靠吗？','不可靠，会掩盖失败','可靠，因为不报错','只要函数名minutes就可靠','失败信息不能伪装成真实记录。'],
['验证合法25分钟。','minutes(-5)','minutes(25)','25'],['修复负数未触发拒绝。','$n<0','$n<-100'],
['阅读页数拒绝负数，演示负2并输出页数不能为负。',php(`function pages(int $n):int{if($n<0)throw new InvalidArgumentException('页数不能为负');return $n;}try{echo pages(-2).PHP_EOL;}catch(InvalidArgumentException $e){echo $e->getMessage().PHP_EOL;}`),'页数不能为负']),
p(31,'try/finally与资源收尾','成功失败都释放当前操作拥有的资源。',[
'资源释放不应只放在成功分支。文件句柄、锁和事务若失败后仍占用，会让下一次操作卡住，问题看起来像随机故障。',
'本例用一组日志观察控制流，try故意抛已知错误，catch记录原因，finally始终记录收尾。没有真实文件，先让顺序可以确定验证。',
'finally中再抛异常可能覆盖原失败，return也可能改变传播结果，因此收尾保持短小。不能为隐藏错误在finally无条件返回成功。',
'真正资源释放时记录谁建立、谁关闭，避免多个层级都以为对方负责。后续临时文件和PDO事务将沿用这个边界。',
'核对开始、失败、收尾顺序，再改为正常完成观察收尾仍执行。可靠结束是功能的一部分，不是可选附加说明。'
],php(`$log=[];try{$log[]='开始';throw new RuntimeException('失败');}catch(RuntimeException $e){$log[]=$e->getMessage();}finally{$log[]='收尾';}echo implode(',',$log).PHP_EOL;`),'开始,失败,收尾',
[['finally','始终执行的收尾。'],['资源所有权','建立与释放职责对应。'],['错误覆盖','收尾也不应掩盖原因。']],
['清理只放在成功分支足够吗？','不够，失败同样需释放','足够','捕获异常会自动关所有资源','每项资源有明确生命周期。'],
['失败原因改为读取失败。',"RuntimeException('失败')","RuntimeException('读取失败')",'开始,读取失败,收尾'],['修复收尾遗漏记录。',"$log[]='收尾';",''],
['阅读流程开始后失败，也始终记录阅读结束。',php(`$log=[];try{$log[]='阅读开始';throw new RuntimeException('资料缺失');}catch(RuntimeException $e){$log[]=$e->getMessage();}finally{$log[]='阅读结束';}echo implode('|',$log).PHP_EOL;`),'阅读开始|资料缺失|阅读结束']),
p(32,'生成器与逐项消费','减少中间清单，不把惰性当自动并行。',[
'生成器通过yield逐项提供值，调用方遍历时才继续计算。它适合按需产生序列，不代表新建线程或自动将所有数据并行处理。',
'下面每次生成一个页码，一到三，foreach逐项消费。相比先建立巨大数组，可以减少某些中间数据，但最终全部收集仍会占内存。',
'生成器内部可能持有文件等资源，提前停止时也要考虑释放。当前用简单整数序列，不把复杂资源边界藏在最初例子里。',
'yield和return职责不同，return结束函数，yield暂停并交出当前值。只把普通循环关键字替换一下，不足以说明惰性消费行为。',
'改变上限核对序列，再只取前两项观察按需读取。使用工具前先确认确实有逐项处理需求，不为三个数字强行复杂化项目。'
],php(`function pages(int $end):Generator{for($n=1;$n<=$end;$n++)yield $n;}$out=[];foreach(pages(3) as $n)$out[]=$n;echo implode(',',$out).PHP_EOL;`),'1,2,3',
[['yield','交出一个值并暂停。'],['Generator','按需迭代结果。'],['逐项消费','不等于CPU并行。']],
['yield是否自动开启多线程？','不会','一定会','只有整数会','惰性与并行是不同概念。'],
['生成到4。','pages(3)','pages(4)','1,2,3,4'],['修复漏掉结束页。','$n<=$end','$n<$end'],
['用生成器给出页码2、4、6并逐项输出。',php(`function evenPages():Generator{for($n=2;$n<=6;$n+=2)yield $n;}echo implode(',',iterator_to_array(evenPages(),false)).PHP_EOL;`),'2,4,6']),
p(33,'日期、时区与不可变时间','使用明确时区和固定日期验证。',[
'日期文字需要按明确时区解释，服务器默认时区不一定等于学生本地。DateTimeImmutable返回修改后的新对象，原对象保持不变，适合减少意外共享修改。',
'本例固定上海时区和2026年11月14日，再增加一天，分别打印原日期和新日期。不使用当前真实时间，测试可以稳定复现。',
'业务日历和经过秒数不总是同一概念，涉及夏令时地区更要区分。当前只展示明确日期加一天，不把结果推广成所有时区永远二十四小时。',
'用户输入日期还需格式与存在性校验，不能把宽松解析自动修正当成用户原意。计划时间应保存清楚时区或统一时间戳策略。',
'核对原14日、新15日，再换月底测试跨月。时间边界不能只用永远不会跨日的例子验证。'
],php(`$start=new DateTimeImmutable('2026-11-14',new DateTimeZone('Asia/Shanghai'));$next=$start->modify('+1 day');echo $start->format('Y-m-d').PHP_EOL;echo $next->format('Y-m-d').PHP_EOL;`),'2026-11-14\n2026-11-15',
[['DateTimeImmutable','修改得到新对象。'],['时区','明确日期解释环境。'],['固定时间','避免测试依赖当前时刻。']],
['DateTimeImmutable的modify会直接改原对象吗？','不会，返回新对象','会，名字不影响','只在月底会','对象修改语义必须清楚。'],
['改为增加2天。',"modify('+1 day')","modify('+2 days')",'2026-11-14\n2026-11-16'],['修复新日期变量仍引用原对象。',"$next=$start->modify('+1 day')",'$next=$start'],
['固定阅读日2026-11-30，增加一天验证跨月。',php(`$day=new DateTimeImmutable('2026-11-30',new DateTimeZone('Asia/Shanghai'));echo $day->modify('+1 day')->format('Y-m-d').PHP_EOL;echo $day->format('Y-m-d').PHP_EOL;`),'2026-12-01\n2026-11-30']),
p(34,'枚举与有限状态','避免任意拼写混入学习状态。',[
'有限状态用enum可以表达允许集合，避免todo、to-do、todoes等拼写散落各处。枚举不是数据库表，仍需要输入解析与存储映射。',
'本例字符串backed enum提供Todo和Done，tryFrom把外部字符串映射为对应项，未知值返回null。from则在无对应值时抛出ValueError，按需求选择。',
'枚举case具有类型身份，不等同于随便一段字符串。输出或入库时读取value，业务判断可以直接比较具体case。',
'不要为每个临时布尔值都造复杂状态机，只有清楚有限集合才需要。真实状态流转规则仍要另外验证，枚举不自动限制任何转移。',
'核对todo成功和拼错状态无效，再尝试done。输入边界明确，后续数据库报告更容易保持一致。'
],php(`enum Progress:string{case Todo='todo';case Done='done';}$state=Progress::tryFrom('todo');echo ($state?->value??'无效').PHP_EOL;echo (Progress::tryFrom('wrong')===null?'无效':'有效').PHP_EOL;`),'todo\n无效',
[['enum','表达有限允许状态。'],['tryFrom','无匹配时返回null。'],['value','backed enum的存储表示。']],
['enum会自动定义所有合法状态转移吗？','不会，流转仍需规则','会','只要case多就会','允许集合与转移约束不同。'],
['输入状态改为done。',"tryFrom('todo')","tryFrom('done')",'done\n无效'],['修复错误状态误判为有效。',"===null?'无效':'有效'","===null?'有效':'无效'"],
['定义阅读枚举new/read，解析read并输出已读对应值。',php(`enum Reading:string{case NewBook='new';case Read='read';}$state=Reading::tryFrom('read');echo ($state?->value??'无效').PHP_EOL;`),'read'])
]],
['JSON、文字与输入边界',[
p(9,'JSON与可解释的编码失败','让错误显式抛出，不把false当成功正文。',[
'json_encode可能因数据不支持或文字不是合法UTF-8而失败。若忽略返回false，Web接口可能给出空白成功响应，让学生无法判断发生了什么。',
'本例使用JSON_THROW_ON_ERROR，成功得到稳定JSON，失败可由JsonException处理。中文保留可读形式不影响合法JSON结构，不必手工替换转义文字。',
'json_decode同样可以要求抛出错误，并明确是否需要关联数组。合法JSON的null、数字或列表还需业务结构验证，解析成功不等于记录正确。',
'不要用容错选项随意丢掉坏字节而不说明，这可能改变教材或学生答案。对错误给出可修正提示，再保留必要的受控诊断。',
'先运行正常中文记录，再用无效字节测试异常。输出协议和失败路径都清楚，前后端才能稳定协作。'
],php(`try{echo json_encode(['course'=>'PHP','minutes'=>25],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).PHP_EOL;}catch(JsonException $e){echo 'JSON编码失败'.PHP_EOL;}`),'{"course":"PHP","minutes":25}',
[['JSON_THROW_ON_ERROR','失败用异常表达。'],['JsonException','JSON处理的明确失败类型。'],['UTF-8','JSON文字需合法编码。']],
['json_encode返回false可以直接当合法JSON吗？','不可以','可以，表示空课程','只要HTTP200就可以','编码函数返回布尔值 false 是调用失败，成功编码布尔值 false 得到的则是含四个字符的 JSON 文本。先区分返回类型，再决定发响应或处理错误。HTTP 状态不能替代编码检查。'],
['分钟改为30。',"'minutes'=>25","'minutes'=>30",'{"course":"PHP","minutes":30}'],['修复错误地序列化了数组长度。',"json_encode(['course'=>'PHP','minutes'=>25],","json_encode(count(['course'=>'PHP','minutes'=>25]),"],
['编码一本中文书名星图与12页，失败有独立提示。',php(`try{echo json_encode(['title'=>'星图','pages'=>12],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).PHP_EOL;}catch(JsonException $e){echo '书籍编码失败'.PHP_EOL;}`),'{"title":"星图","pages":12}']),
p(5,'输出转义与UTF-8','让不可信文字在HTML文本位置安全显示。',[
'用户笔记可能包含尖括号和引号，直接拼进HTML会被浏览器当标记处理。输出到HTML文本或合适属性位置时，需要按上下文转义。',
'本例htmlspecialchars使用ENT_QUOTES与ENT_SUBSTITUTE并指定UTF-8，将课程尖括号转为实体。命令行看到实体源码，浏览器在正确位置显示原文字。',
'转义不是输入验证，不应该先把所有内容改成实体再存数据库，重复显示可能多次编码。保存原始合法文字，输出时按目的处理更清楚。',
'HTML转义也不替代SQL参数化、URL允许列表或JavaScript上下文处理。不同边界各用对应方法，不能一句“已转义”包办全部安全。',
'测试尖括号、单引号、双引号与中文，再检查页面没有生成用户指定标签。教材教代码时尤其应把源码作为文字展示。'
],php(`$text='<课程>';echo htmlspecialchars($text,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8').PHP_EOL;`),'&lt;课程&gt;',
[['htmlspecialchars','为HTML相关输出转义。'],['输出上下文','目的位置决定处理方式。'],['UTF-8','明确文字编码。']],
['HTML转义能代替SQL参数化吗？','不能','能','只要字符串短就能','展示与数据库是不同边界。'],
['文字改为<笔记>。','<课程>','<笔记>','&lt;笔记&gt;'],['修复直接输出了未转义文字。',"htmlspecialchars($text,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8')",'$text'],
['安全输出<星图>作为文字实体。',php(`$title='<星图>';echo htmlspecialchars($title,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8').PHP_EOL;`),'&lt;星图&gt;']),
p(35,'多字节长度与文字截取','先确认要测字节还是可见文本。',[
'strlen计算字节数，UTF-8中文一个字通常占多字节。标题字数限制若直接用strlen，两个汉字可能被当成六个单位，给人莫名其妙的长度错误。',
'mb_strlen按明确编码计算字符单位，mb_substr按对应方式截取。它们需要mbstring扩展，先用php -m核对环境，不把缺扩展当作学生逻辑写错。',
'人类可见字符还可能有组合与表情序列，mb字符计数也不是所有排版场景的最终答案。当前只验证普通中文，明确工具适用范围。',
'输入必须是合法UTF-8，必要时用mb_check_encoding拒绝无效文字。截取不能偷偷破坏教材或答案含义，用户需要知道限制规则。',
'核对星图六字节、两字符、首字星。用中文实际测试，能发现只靠英文示例看不见的问题。'
],php(`$text='星图';echo strlen($text).PHP_EOL;echo mb_strlen($text,'UTF-8').PHP_EOL;echo mb_substr($text,0,1,'UTF-8').PHP_EOL;`),'6\n2\n星',
[['strlen','按字节计数。'],['mb_strlen','按指定编码字符计数。'],['mb_substr','避免随意切断多字节文字。']],
['UTF-8中文标题限制能总用strlen当字数吗？','不能','能，所有字符一字节','只在Web不能','字节与字符单位不同。'],
['文字改为阅读。','星图','阅读','6\n2\n阅'],['修复截出了第二字而非首字。',"mb_substr($text,0,1,'UTF-8')","mb_substr($text,1,1,'UTF-8')"],
['测远行的字节、字符并取首字。',php(`$book='远行';echo strlen($book).PHP_EOL;echo mb_strlen($book,'UTF-8').PHP_EOL;echo mb_substr($book,0,1,'UTF-8').PHP_EOL;`),'6\n2\n远']),
p(36,'表单值形状与允许字段','先检查字符串或数组，再解析业务值。',[
'浏览器里一个输入框不保证HTTP提交就是一个字符串，攻击者或错误客户端可以发minutes[]=25。读取前要验证实际形状，避免函数收到数组时直接抛类型错误。',
'本例parseMinutes只接受字符串，再调用整数验证并限制零到一百二十。null、数组和字母都拒绝，不从其中猜第一个值。',
'返回null表示解析失败，合法零仍返回整数零。调用方必须用严格null判断，不用真假值再次把验证正确的零拒绝掉。',
'只挑选允许字段进入内部记录，不把完整用户输入直接展开成数据库字段。字段名、所有者、角色等由服务端规则控制。',
'测试文字零、数组二十五和超界一百二十一，核对0、无效、无效。验证要与真实输入协议一致，不靠控件外观提供安全保证。'
],php(`function parseMinutes(mixed $raw):?int{if(!is_string($raw))return null;$n=filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>120]]);return $n===false?null:$n;}foreach(['0',['25'],'121'] as $raw){$value=parseMinutes($raw);echo ($value===null?'无效':$value).PHP_EOL;}`),'0\n无效\n无效',
[['形状检查','HTTP输入可能不是预期字符串。'],['允许字段','只接收确实允许修改的数据。'],['失败标记','保留合法零。']],
['HTML只有一个文本框就能保证服务端收到字符串吗？','不能','能','仅中文值不能','客户端可以构造不同请求。'],
['最后输入改为合法25。',"'121'","'25'",'0\n无效\n25'],['修复合法零再次被当无效。',"$value===null?'无效'","!$value?'无效'"],
['解析阅读页数字符串0到50，数组和超界拒绝。',php(`function parsePages(mixed $raw):?int{if(!is_string($raw))return null;$n=filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>50]]);return $n===false?null:$n;}foreach(['12',['12'],'51'] as $raw){$n=parsePages($raw);echo ($n===null?'无效':$n).PHP_EOL;}`),'12\n无效\n无效']),
p(37,'路径与文件允许列表','不要把用户输入直接当服务器文件名。',[
'用户给出的../或绝对路径可能把读取范围扩到不应访问的地方。若只允许几份教材，最简单可靠的第一层是逻辑标识到固定文件名的允许列表。',
'下面resolve只接受lesson和notes两个id，返回预设名称。未知标识返回null，不把输入原样接到磁盘路径，也不靠删除几个点号伪装修复。',
'允许列表控制业务范围，真实文件系统仍需受控目录、权限和符号链接等策略。它不是让任意上传路径都安全的万能过滤器。',
'网址、文件路径和数据库键不能混作一回事。用户看到某个显示名称，不代表有权读取服务器所有同名文件，授权还需另外检查。',
'验证lesson允许、../secret拒绝，再换一个未知id。先收窄需求，往往比编写巨大路径清洗规则更清楚。'
],php(`function resolveFile(string $id):?string{$allowed=['lesson'=>'lesson.txt','notes'=>'notes.txt'];return $allowed[$id]??null;}echo (resolveFile('lesson')??'拒绝').PHP_EOL;echo (resolveFile('../secret')??'拒绝').PHP_EOL;`),'lesson.txt\n拒绝',
[['允许列表','逻辑标识映射固定资源。'],['目录范围','不接收任意外部路径。'],['授权边界','文件名存在不代表可读。']],
['仅删除输入里的../就一定安全么？','不能保证','一定安全','只要是txt就安全','收窄资源范围比猜所有危险拼写清楚。'],
['第一项读取notes。',"resolveFile('lesson')","resolveFile('notes')",'notes.txt\n拒绝'],['修复未知输入原样作为文件名。',"return $allowed[$id]??null","return $allowed[$id]??$id"],
['阅读资源只允许star映射star.txt，未知输入拒绝。',php(`function bookFile(string $id):?string{return ['star'=>'star.txt'][$id]??null;}echo (bookFile('star')??'拒绝').PHP_EOL;echo (bookFile('../data')??'拒绝').PHP_EOL;`),'star.txt\n拒绝'])
]],
['真实文件、CSV与资源清理',[
p(38,'独立实验目录与文件句柄','创建、使用、关闭自己拥有的资源。',[
'练写文件先建立程序自己的临时目录，避免覆盖已有作业。本课目录名带随机后缀，清理前核对父目录和专用前缀，范围始终明确。',
'fopen的x模式要求新建文件，已存在则失败，适合不希望覆盖的场景。取得句柄后fwrite写入，finally中fclose，不靠进程退出碰运气释放。',
'读取再核对内容，说明真实I/O完成。write返回值和读取失败要检查，不能把空字符串、写入零字节与false全部混为一谈。',
'外层finally只删除实验目录里的普通文件并移除目录，不递归扫描用户资料。若业务需要层级目录，再明确设计范围而不是顺手扩大清理。',
'运行应看到学习笔记并自然结束，再验证文件不被遗留锁住。资源生命周期与内容正确一起构成合格实验。'
],disk(`$file=$dir.DIRECTORY_SEPARATOR.'note.txt';$handle=fopen($file,'x');if($handle===false)throw new RuntimeException('无法创建');try{if(fwrite($handle,'学习笔记')===false)throw new RuntimeException('写入失败');}finally{fclose($handle);}$text=file_get_contents($file);if($text===false)throw new RuntimeException('读取失败');echo $text.PHP_EOL;`),'学习笔记',
[['fopen x','新建且拒绝覆盖。'],['句柄','需要明确关闭。'],['实验范围','只操作自行创建目录。']],
['清理实验可以顺手递归删任意输入目录吗？','不可以','可以，只要名字旧','临时目录都可以随便删','拥有者与范围必须核实。'],
['笔记内容改为阅读记录。','学习笔记','阅读记录','阅读记录'],['修复写入漏掉内容。',"fwrite($handle,'学习笔记')","fwrite($handle,'')"],
['在独立目录创建书名文件，写星图并读回，关闭句柄。',disk(`$file=$dir.DIRECTORY_SEPARATOR.'book.txt';$h=fopen($file,'x');if($h===false)throw new RuntimeException('创建失败');try{fwrite($h,'星图');}finally{fclose($h);}echo file_get_contents($file).PHP_EOL;`),'星图']),
p(39,'JSON文件读回与结构验证','存储位置可信也要检查实际内容。',[
'文件曾由自己写入，不代表以后永远不会损坏或被修改。读取JSON先处理I/O失败，再解析，再校验容器和业务字段，层次不能省。',
'本例在独立目录保存课程与分钟，再读回验证字符串标题和非负整数。成功处理后只输出明确字段，不把任意对象直接当网页内容。',
'写入长度为零未必是失败，file_put_contents返回false才表示错误。使用JSON_THROW_ON_ERROR让格式问题能进入明确异常边界。',
'普通文件不具备完整事务、并发或用户隔离，不能因为存成json就叫数据库。真实账号资料需另外设计权限、备份和冲突处理。',
'核对PHP:25，再故意改坏字段验证拒绝。内容正确、结构正确与实际保存分别提供证据。'
],disk(`$file=$dir.DIRECTORY_SEPARATOR.'lesson.json';$json=json_encode(['title'=>'PHP','minutes'=>25],JSON_THROW_ON_ERROR);if(file_put_contents($file,$json)===false)throw new RuntimeException('写入失败');$raw=file_get_contents($file);if($raw===false)throw new RuntimeException('读取失败');$data=json_decode($raw,true,512,JSON_THROW_ON_ERROR);if(!is_array($data)||!is_string($data['title']??null)||!is_int($data['minutes']??null)||$data['minutes']<0)throw new RuntimeException('记录无效');echo $data['title'].':'.$data['minutes'].PHP_EOL;`),'PHP:25',
[['读回校验','磁盘内容仍需验证。'],['JSON异常','格式失败不伪装空数据。'],['持久化范围','普通文件不等于多用户数据库。']],
['本机文件解析成功就可跳过结构验证吗？','不可以','可以','只要后缀json就可以','存储与业务约定不同。'],
['分钟改为30。',"'minutes'=>25","'minutes'=>30",'PHP:30'],['修复合法分钟被判无效。',"$data['minutes']<0","$data['minutes']>=0"],
['保存阅读书名星图与12页，读回验证再输出。',disk(`$file=$dir.DIRECTORY_SEPARATOR.'book.json';file_put_contents($file,json_encode(['title'=>'星图','pages'=>12],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR));$data=json_decode(file_get_contents($file),true,512,JSON_THROW_ON_ERROR);if(!is_array($data)||!is_string($data['title']??null)||!is_int($data['pages']??null)||$data['pages']<0)throw new RuntimeException('书籍无效');echo $data['title'].':'.$data['pages'].PHP_EOL;`),'星图:12']),
p(40,'CSV与引号转义','让标准工具处理逗号和引号。',[
'CSV字段本身可能含逗号或引号，不能用explode逗号解析所有文件。fputcsv与fgetcsv按对应规则写读，避免把一个书名拆成多列。',
'本例课程名含逗号，写出再读回仍是完整字段，第二列保持25。分隔符、包围符和escape显式传入，减少不同版本默认行为变化。',
'CSV读取结果通常是字符串字段，数字仍要按业务验证。电子表格公式注入属于另一个输出场景，导出给表格软件时还需适当策略。',
'句柄用finally关闭，外层清理自己的实验目录。先验证格式边界，不把任意远程CSV自动当成可信数据库。',
'把名称换成含双引号文字再复测，核对两列数量。一个包含分隔符的真实反例，比十个纯字母字段更能验证解析正确。'
],disk(`$file=$dir.DIRECTORY_SEPARATOR.'lessons.csv';$h=fopen($file,'w+');if($h===false)throw new RuntimeException('创建失败');try{fputcsv($h,['PHP,基础','25'],',','"','');rewind($h);$row=fgetcsv($h,0,',','"','');if($row===false)throw new RuntimeException('读取失败');echo $row[0].'|'.$row[1].PHP_EOL;}finally{fclose($h);}`),'PHP,基础|25',
[['CSV工具','按格式处理逗号和引号。'],['字段类型','读回通常仍是字符串。'],['显式参数','不依赖变化的默认行为。']],
['用explode逗号能解析所有CSV吗？','不能，字段本身可能有逗号','能','只有中文不行','格式引号规则必须被处理。'],
['课程改为SQL,进阶。','PHP,基础','SQL,进阶','SQL,进阶|25'],['修复只取了第二字段当名称。',"$row[0].'|'", "$row[1].'|'"],
['用CSV保存星图,第二版与12页，标准工具读回。',disk(`$h=fopen($dir.DIRECTORY_SEPARATOR.'books.csv','w+');if($h===false)throw new RuntimeException('创建失败');try{fputcsv($h,['星图,第二版','12'],',','"','');rewind($h);$row=fgetcsv($h,0,',','"','');echo $row[0].'|'.$row[1].PHP_EOL;}finally{fclose($h);}`),'星图,第二版|12']),
p(41,'文件锁与失败释放','协调同一文件的合作访问，不夸大事务能力。',[
'多个请求写同一文件可能互相覆盖，flock提供合作式文件锁。所有参与者都遵守锁约定才有意义，它不自动解决多文件事务或所有分布式存储问题。',
'下面打开自己的文件，取得排他锁后截断写入，再flush和释放。finally处理解锁与关闭，失败也不会一直占有句柄。',
'截断之前先成功取得锁，避免还没拥有写权限就破坏内容。读取者如果需要一致视图，也要按同一协议使用共享锁等机制。',
'文件锁在不同文件系统和部署形态有差异，生产数据库更适合复杂并发。当前本机实验只验证基本获取、写入、释放，不声称模拟多人压力。',
'核对读回内容，再改写另一段。锁的作用范围与资源收尾必须能解释，不能把一行LOCK_EX当作全部数据可靠性。'
],disk(`$file=$dir.DIRECTORY_SEPARATOR.'locked.txt';$h=fopen($file,'c+');if($h===false)throw new RuntimeException('打开失败');try{if(!flock($h,LOCK_EX))throw new RuntimeException('锁失败');try{ftruncate($h,0);rewind($h);fwrite($h,'记录完成');fflush($h);}finally{flock($h,LOCK_UN);}}finally{fclose($h);}echo file_get_contents($file).PHP_EOL;`),'记录完成',
[['flock','合作式文件锁。'],['先锁后改','避免未获锁先截断。'],['解锁收尾','失败也要释放。']],
['flock自动提供多文件数据库事务吗？','不提供','提供','只要flush就提供','锁范围和事务范围不同。'],
['内容改为阅读完成。','记录完成','阅读完成','阅读完成'],['修复写入了错误内容。',"fwrite($h,'记录完成')","fwrite($h,'尚未记录')"],
['对独立阅读文件加排他锁写星图，最后解锁关闭并读回。',disk(`$file=$dir.DIRECTORY_SEPARATOR.'read.txt';$h=fopen($file,'c+');if($h===false)throw new RuntimeException('打开失败');try{if(!flock($h,LOCK_EX))throw new RuntimeException('锁失败');try{fwrite($h,'星图');fflush($h);}finally{flock($h,LOCK_UN);}}finally{fclose($h);}echo file_get_contents($file).PHP_EOL;`),'星图']),
p(42,'上传元数据与真实文件验证','不信任客户端文件名、类型和路径。',[
'上传不是把客户端文件名接进服务器路径那么简单。先检查上传错误码、大小和服务器识别类型，真实移动还要验证确实是HTTP上传临时文件。',
'本课用固定元数据练规则，不真的移动文件。只有错误码成功、整数大小在上限内、服务器识别为允许文本类型才通过，客户端自报类型不能直接信任。',
'生产接收应使用is_uploaded_file或move_uploaded_file等适合边界，服务端生成名称并放非公开执行目录。文件扩展名不代表内容安全。',
'解压和教材解析另有资源、路径和格式风险，不能把普通上传校验说成能安全打开一切文件。当前不接收真实学生文件，避免混淆证据。',
'测试合法、超限和未知类型，核对规则结果。清楚区分元数据练习与实际HTTP上传集成，后续才能逐层验证。'
],php(`function allowed(int $error,int $size,string $detected):bool{return $error===UPLOAD_ERR_OK&&$size>=0&&$size<=1024&&$detected==='text/plain';}echo (allowed(UPLOAD_ERR_OK,100,'text/plain')?'允许':'拒绝').PHP_EOL;echo (allowed(UPLOAD_ERR_OK,2000,'text/plain')?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝',
[['上传错误码','先确认传输是否成功。'],['服务器识别类型','不信任客户端自报。'],['移动边界','真实上传临时文件需要专门验证。']],
['客户端声明text/plain就能信任文件吗？','不能，应服务器识别并检查上传来源','能','文件名短就能','元数据来源决定可信范围。'],
['第一个大小改为2048。',"UPLOAD_ERR_OK,100,","UPLOAD_ERR_OK,2048,",'拒绝\n拒绝'],['修复大小上限被放宽。','$size<=1024','$size<=10000'],
['阅读文本限制500字节，仅允许服务器识别text/plain，验证100与600。',php(`function bookUpload(int $error,int $size,string $type):bool{return $error===UPLOAD_ERR_OK&&$size>=0&&$size<=500&&$type==='text/plain';}echo (bookUpload(UPLOAD_ERR_OK,100,'text/plain')?'允许':'拒绝').PHP_EOL;echo (bookUpload(UPLOAD_ERR_OK,600,'text/plain')?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝'])
]],
['HTTP请求、会话与CSRF',[
p(43,'请求与响应的协议位置','正文、状态和响应头分别承担职责。',[
'Web脚本不仅输出正文，还要设置状态和必要响应头。header必须在正文发送前调用，UTF-8 BOM或文件开头空白都可能意外提前输出。',
'本例声明JSON与201状态，再输出ready对象。CLI运行只核对正文，实际状态和Content-Type需要通过本机开发服务器发HTTP检查，不能混成同一证据。',
'错误不应全部用200，客户端通常先看状态再解析正文。中文JSON用正确编码序列化，不能靠把所有异常原样拼到页面来解释失败。',
'内置php -S仅用于受控本机练习，不等于生产Web服务器。配套工程会把公开入口与数据目录分开，避免数据库文件直接暴露。',
'先运行CLI核对JSON，再按配套步骤请求实际Web入口检查头与状态。三项都明确，前后端协作才容易定位问题。'
],php(`http_response_code(201);header('Content-Type: application/json; charset=utf-8');echo json_encode(['status'=>'ready'],JSON_THROW_ON_ERROR).PHP_EOL;`),'{"status":"ready"}',
[['http_response_code','设置HTTP状态。'],['header','在正文前声明协议头。'],['分层验证','CLI正文与实际HTTP分别测。']],
['CLI打印JSON就能证明HTTP状态201吗？','不能，还需真实HTTP请求','能','只看文件名php即可','正文与协议状态不同。'],
['状态文字改为learning。',"'status'=>'ready'","'status'=>'learning'",'{"status":"learning"}'],['修复正文状态写成not-ready。',"'status'=>'ready'","'status'=>'not-ready'"],
['返回阅读JSON，状态200、正确Content-Type，正文title为星图。',php(`http_response_code(200);header('Content-Type: application/json; charset=utf-8');echo json_encode(['title'=>'星图'],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).PHP_EOL;`),'{"title":"星图"}']),
p(44,'表单POST与方法约束','从明确来源取值，保留合法零。',[
'同名参数可能出现在URL与正文，服务端应按接口约定明确来源。不要用宽泛REQUEST把Cookie、GET与POST混在一起，避免不同层解释不一致。',
'本课只接受POST表单分钟，CLI使用固定演示值0；Web环境读取$_POST并验证字符串形状和整数范围。GET会返回405与Allow，而不是执行写入。',
'表单编码和application/json不是同一读取方式，JSON通常从php://input读取后解析。不能所有请求都去$_POST里找值。',
'验证通过不等于已经保存记录，此例只返回解析结果。真实修改还需身份、CSRF等边界，后面会分别补齐。',
'CLI核对0，再用实际Web请求发POST 25、数组和GET检查分支。只看浏览器上一个输入框，不能证明服务端输入安全。'
],php(`$method=$_SERVER['REQUEST_METHOD']??'POST';header('Content-Type: application/json; charset=utf-8');if($method!=='POST'){http_response_code(405);header('Allow: POST');echo json_encode(['error'=>'method'],JSON_THROW_ON_ERROR).PHP_EOL;return;}$input=PHP_SAPI==='cli'?['minutes'=>'0']:$_POST;$raw=$input['minutes']??null;$n=is_string($raw)?filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>120]]):false;if($n===false){http_response_code(400);echo json_encode(['error'=>'minutes'],JSON_THROW_ON_ERROR).PHP_EOL;return;}echo json_encode(['minutes'=>$n],JSON_THROW_ON_ERROR).PHP_EOL;`),'{"minutes":0}',
[['明确来源','POST表单与JSON分开。'],['405/Allow','方法约束可观察。'],['服务端验证','不信任控件外观。']],
['JSON请求应无条件从$_POST取得正文吗？','不应，需按媒体类型读取解析','应，所有请求一样','只有数字字段应','编码协议决定读取方式。'],
['CLI演示值改为25。',"['minutes'=>'0']","['minutes'=>'25']",'{"minutes":25}'],['修复零被当作无效。','$n===false','!$n'],
['阅读POST表单解析0到50页，CLI演示12，Web拒绝其他方法。',php(`$method=$_SERVER['REQUEST_METHOD']??'POST';if($method!=='POST'){http_response_code(405);header('Allow: POST');echo '方法无效'.PHP_EOL;return;}$raw=PHP_SAPI==='cli'?'12':($_POST['pages']??null);$n=is_string($raw)?filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>50]]):false;echo ($n===false?'页数无效':$n).PHP_EOL;`),'12']),
p(45,'Session与请求之间的状态','让服务端会话保留少量明确状态。',[
'普通变量不会跨请求自动保留，Session用会话标识关联服务端状态。会话不是把学生全部资料塞进浏览器Cookie，标识与实际数据分工不同。',
'本例开启strict_mode和只使用Cookie标识，Cookie带HttpOnly与SameSite。Secure取决于真实HTTPS环境，本机HTTP练习不启用，生产HTTPS应正确设置。',
'会话建立在任何正文输出前，修改后session_write_close释放锁。长请求不应一直占住同一学生会话，阻塞其他页面操作。',
'CLI验证一次访问1次，实际Web要用同一Cookie连续请求验证递增。登录后还需重建会话id和完整认证，这节不把一个计数器叫安全登录系统。',
'核对两种运行范围和关闭边界。配套工程有本机会话演示，不使用用户真实账号，记录寿命与权限必须清楚。'
],php(`ini_set('session.use_strict_mode','1');ini_set('session.use_only_cookies','1');$secure=isset($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off';session_set_cookie_params(['httponly'=>true,'secure'=>$secure,'samesite'=>'Lax']);if(!session_start())throw new RuntimeException('会话启动失败');$_SESSION['visits']=($_SESSION['visits']??0)+1;$visits=$_SESSION['visits'];session_write_close();echo '访问'.$visits.'次'.PHP_EOL;`),'访问1次',
[['Session','服务端状态与会话标识关联。'],['session_write_close','及时释放会话锁。'],['Cookie策略','按HTTP/HTTPS环境正确设置。']],
['CLI访问1次就证明浏览器连续会话正确吗？','不能，还需同Cookie真实请求','能','只要session_start存在就能','会话集成有独立验证边界。'],
['每次访问增加2。',"($_SESSION['visits']??0)+1","($_SESSION['visits']??0)+2",'访问2次'],['修复第一次访问计数从0开始不增加。',"($_SESSION['visits']??0)+1","($_SESSION['visits']??0)+0"],
['建立阅读会话计数，及时关闭后输出阅读1次。',php(`ini_set('session.use_strict_mode','1');session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax']);if(!session_start())throw new RuntimeException('会话失败');$_SESSION['reads']=($_SESSION['reads']??0)+1;$n=$_SESSION['reads'];session_write_close();echo '阅读'.$n.'次'.PHP_EOL;`),'阅读1次']),
p(46,'Cookie与允许值','客户端偏好可以篡改，不当作权限来源。',[
'Cookie可以保存主题等小偏好，但客户端能够修改，不能直接相信其中role=admin或userId代表真实权限。认证标识需要服务端验证和相应协议。',
'本例theme只接受day和night，未知值回退day。setcookie发送响应头请求浏览器保存，CLI无法证明浏览器是否真的接收，所以另做实际HTTP检查。',
'Cookie设置必须在输出前，路径与SameSite等按实际场景配置。HttpOnly限制脚本读取，但不能自动解决所有跨站和服务端权限问题。',
'不要存真实密钥、完整成绩或大段教材在Cookie，大小、隐私与每次请求携带都有成本。偏好和敏感账户资料应分开。',
'CLI用未知偏好验证回退，Web观察Set-Cookie后再请求。能明确区分客户端输入与可信身份，才不会在权限上走错方向。'
],php(`$raw=PHP_SAPI==='cli'?'unknown':($_COOKIE['study_theme']??'day');$theme=is_string($raw)&&in_array($raw,['day','night'],true)?$raw:'day';setcookie('study_theme',$theme,['path'=>'/','httponly'=>true,'samesite'=>'Lax','secure'=>isset($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off']);echo $theme.PHP_EOL;`),'day',
[['Cookie','客户端可修改的请求输入。'],['允许值','偏好只接受明确集合。'],['Set-Cookie','响应头请求保存，不等于已验证接收。']],
['Cookie写role=admin就能授权管理员吗？','不能','可以','只要HttpOnly就可以','客户端字段不等于可信身份。'],
['CLI偏好改为night。',"PHP_SAPI==='cli'?'unknown'","PHP_SAPI==='cli'?'night'",'night'],['修复未知偏好跳过允许集合检查。',"in_array($raw,['day','night'],true)",'true'],
['阅读偏好只允许plain/story，未知值回退plain，不使用其判断身份。',php(`$raw='wrong';$style=is_string($raw)&&in_array($raw,['plain','story'],true)?$raw:'plain';echo $style.PHP_EOL;`),'plain']),
p(47,'CSRF令牌与修改请求','会话身份之外还检查请求来源意图。',[
'浏览器可能自动携带会话Cookie，攻击页面有时能诱导发出修改请求。CSRF令牌让服务器检查请求是否具有与当前会话相配的随机值，不能只检查登录状态。',
'本例生成足够随机的令牌，用hash_equals比较正确值与错误值。纯函数演示不提供完整表单，会话保存和实际提交在配套Web工程验证。',
'令牌应与相应会话关联，不硬编码一个全站相同秘密。缺失、数组或错误令牌应拒绝，不能因值看起来非空就放过。',
'SameSite有帮助但不是所有场景唯一防护，XSS和服务端授权仍需分别处理。CSRF校验也不证明学生有权修改别人的学习记录。',
'核对正确允许、错误拒绝，再通过实际HTTP测试无令牌403与匹配令牌成功。概念、纯规则和集成逐层提供证据。'
],php(`function validToken(string $expected,mixed $provided):bool{return is_string($provided)&&hash_equals($expected,$provided);}$token=bin2hex(random_bytes(16));echo (validToken($token,$token)?'允许':'拒绝').PHP_EOL;echo (validToken($token,'wrong')?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝',
[['CSRF','防止浏览器被诱导发修改请求。'],['随机令牌','按会话关联不可猜值。'],['hash_equals','适合秘密字符串比较。']],
['有CSRF令牌就自动有权修改所有记录吗？','没有，还需资源授权','有','只要Cookie存在就有','来源意图与权限是不同边界。'],
['第二次改为传正确令牌。',"validToken($token,'wrong')",'validToken($token,$token)','允许\n允许'],['修复只看非空而不比较令牌。','hash_equals($expected,$provided)',"$provided!==''"],
['验证阅读令牌，正确值允许，数组输入拒绝。',php(`function valid(string $token,mixed $input):bool{return is_string($input)&&hash_equals($token,$input);}$token=bin2hex(random_bytes(16));echo (valid($token,$token)?'允许':'拒绝').PHP_EOL;echo (valid($token,[$token])?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝'])
]],
['PDO、事务与查询边界',[
p(10,'PDO与参数化查询','把SQL结构与输入值分开。',[
'把用户文字直接拼进SQL会让数据被当查询结构解释。PDO参数化用占位符绑定值，SQL语法保持固定，不靠手工加引号猜转义规则。',
'本例使用内存SQLite建立课程表，预处理插入PHP名称，再按名称查询时长。每次程序都是新数据库，不读取用户账号库，也不持久化到网站。',
'PDO SQLite扩展需启用，缺少驱动属于环境问题。异常模式帮助明确处理失败，不把执行错误和合法查无记录都写成空字符串。',
'参数只能代替值，不自动代替表名、列名和排序方向，动态标识需要允许列表。数据库参数化也不代替HTML输出转义和所有权检查。',
'核对25，再用含引号的名称测试不会变SQL结构。数据库真实执行过，才证明查询示例不只是一段语法文字。'
],php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE lessons(name TEXT NOT NULL,minutes INTEGER NOT NULL)');$stmt=$db->prepare('INSERT INTO lessons(name,minutes) VALUES(:name,:minutes)');$stmt->execute(['name'=>'PHP','minutes'=>25]);$stmt=$db->prepare('SELECT minutes FROM lessons WHERE name=:name');$stmt->execute(['name'=>'PHP']);echo $stmt->fetchColumn().PHP_EOL;`),'25',
[['PDO','统一数据库访问接口。'],['占位符','输入值与SQL结构分开。'],['内存SQLite','真实执行但不持久保存。']],
['占位符可直接替代表名吗？','通常不能，标识需允许列表','可以替代所有语法','只要冒号就可以','数据值与SQL标识不同。'],
['插入分钟改为30。',"'minutes'=>25","'minutes'=>30",'30'],['修复查询了错误名称。',"$stmt->execute(['name'=>'PHP']);echo","$stmt->execute(['name'=>'SQL']);echo"],
['参数化插入星图12页，再按书名查询页数。',php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(title TEXT NOT NULL,pages INTEGER NOT NULL)');$stmt=$db->prepare('INSERT INTO books(title,pages) VALUES(:title,:pages)');$stmt->execute(['title'=>'星图','pages'=>12]);$stmt=$db->prepare('SELECT pages FROM books WHERE title=:title');$stmt->execute(['title'=>'星图']);echo $stmt->fetchColumn().PHP_EOL;`),'12']),
p(48,'事务与回滚','让一组相关写入共同成功或共同撤销。',[
'一组相关写入中途失败，不能只留下前半部分。事务在数据库支持的范围内把这些操作组织为一次提交，错误时回滚保持一致。',
'本例开始事务后插入一条课程，再故意抛已知错误，catch检查inTransaction后rollBack。最终查询条数应为零，证明写入确实撤销。',
'事务不自动覆盖外部文件、邮件或HTTP操作，跨系统需要另行协议。也不应在持锁事务中执行无界网络等待，避免阻塞其他请求。',
'异常要保留原始原因，不能为了结束事务在catch里commit失败状态。真实边界应决定哪些错误可重试，尤其注意重复写入。',
'改成正常路径可commit一条，再回归失败零条。实际数据库结果比只看beginTransaction存在更能证明理解。'
],php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT)');try{$db->beginTransaction();$db->exec("INSERT INTO lessons(title) VALUES('PHP')");throw new RuntimeException('教学中断');$db->commit();}catch(RuntimeException $e){if($db->inTransaction())$db->rollBack();}echo $db->query('SELECT COUNT(*) FROM lessons')->fetchColumn().PHP_EOL;`),'0',
[['事务','相关数据库写入的共同边界。'],['rollBack','撤销未提交修改。'],['inTransaction','确认当前事务状态。']],
['数据库事务自动撤销已发出的外部HTTP吗？','不会','会','只有GET会','数据库与外部副作用范围不同。'],
['插入标题改为SQL。',"VALUES('PHP')","VALUES('SQL')",'0'],['修复错误后反而提交。','$db->rollBack()','$db->commit()'],
['阅读事务插入后模拟失败，回滚验证无记录。',php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(title TEXT)');try{$db->beginTransaction();$db->exec("INSERT INTO books VALUES('星图')");throw new RuntimeException('中断');}catch(RuntimeException $e){if($db->inTransaction())$db->rollBack();}echo $db->query('SELECT COUNT(*) FROM books')->fetchColumn().PHP_EOL;`),'0']),
p(49,'数据库约束与错误恢复','让存储层也维护关键不变量。',[
'只在页面验证不能保证所有写入路径都正确。NOT NULL、UNIQUE和CHECK等约束可在数据库层守住关键规则，仍要向调用者提供可理解的错误。',
'本例书名唯一，分钟非负，第一次插入后再次插同名应被拒绝。捕获PDOException记录阻止结果，原表仍只有一条合法记录。',
'约束不代替权限，也不能把所有异常都解释成重复书名。生产应按驱动错误代码等区分已知冲突与内部失败，当前固定反例只验证唯一约束。',
'业务字段可能允许重复，不能为显得安全随意加UNIQUE。先定义真实不变量，再放到输入校验和数据库两层一致维护。',
'核对已阻止与条数一，删掉约束后反例应失败。测试数据库真实行为，比只检查建表SQL是否含单词更有价值。'
],php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE lessons(title TEXT UNIQUE NOT NULL,minutes INTEGER NOT NULL CHECK(minutes>=0))');$stmt=$db->prepare('INSERT INTO lessons(title,minutes) VALUES(:title,:minutes)');$stmt->execute(['title'=>'PHP','minutes'=>25]);$blocked=false;try{$stmt->execute(['title'=>'PHP','minutes'=>30]);}catch(PDOException $e){$blocked=true;}echo ($blocked?'已阻止':'未阻止').PHP_EOL;echo $db->query('SELECT COUNT(*) FROM lessons')->fetchColumn().PHP_EOL;`),'已阻止\n1',
[['UNIQUE','按业务要求限制重复。'],['CHECK','维护字段不变量。'],['恢复反馈','已知冲突与内部错误区分。']],
['数据库约束能代替资源授权吗？','不能','能','只要表有主键就能','结构与访问范围不同。'],
['课程名整体改为SQL。',"'title'=>'PHP'","'title'=>'SQL'",'已阻止\n1'],['修复漏掉唯一约束。','title TEXT UNIQUE NOT NULL','title TEXT NOT NULL'],
['书名唯一的阅读表重复插星图，验证冲突后仅一条。',php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(title TEXT UNIQUE)');$stmt=$db->prepare('INSERT INTO books VALUES(:title)');$stmt->execute(['title'=>'星图']);try{$stmt->execute(['title'=>'星图']);}catch(PDOException $e){echo '重复书名'.PHP_EOL;}echo $db->query('SELECT COUNT(*) FROM books')->fetchColumn().PHP_EOL;`),'重复书名\n1']),
p(50,'按id更新与影响范围','修改目标记录，避免漏掉WHERE。',[
'UPDATE没有WHERE可能修改所有记录，按钮只表示一项也不能保证SQL只作用一项。服务端应按稳定id和必要所有权范围约束更新。',
'本例两条课程初始待学，只把id一改为完成，再按id顺序读取done。正确输出一、零，第二条不能被顺带完成。',
'参数化保护值，动态SQL结构仍需明确写出WHERE。真实用户系统还需把owner纳入条件，不能只信任客户端传入他人id。',
'不同驱动rowCount语义有细节，不能把它直接当成所有场景的实际内容变化证明。本例读回两条状态，直接核对业务结果。',
'故意移除WHERE，测试应发现两条都完成。写操作验收要看影响范围，不只是数据库没报错。'
],php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE lessons(id INTEGER PRIMARY KEY,done INTEGER NOT NULL)');$db->exec('INSERT INTO lessons(id,done) VALUES(1,0),(2,0)');$stmt=$db->prepare('UPDATE lessons SET done=:done WHERE id=:id');$stmt->execute(['done'=>1,'id'=>1]);echo implode(',',$db->query('SELECT done FROM lessons ORDER BY id')->fetchAll(PDO::FETCH_COLUMN)).PHP_EOL;`),'1,0',
[['WHERE','限制修改范围。'],['稳定id','定位目标记录。'],['读回验证','检查真实影响而非只看无异常。']],
['前端只点一条就保证UPDATE只改一条吗？','不保证，SQL要限制范围','保证','只要表有两条就保证','界面意图需要服务端落实。'],
['改为完成id二。',"'id'=>1","'id'=>2",'0,1'],['修复WHERE绑定到了错误id。',"'id'=>1","'id'=>2"],
['阅读表两条未读，只更新id二并读回0、1。',php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(id INTEGER PRIMARY KEY,read INTEGER)');$db->exec('INSERT INTO books VALUES(1,0),(2,0)');$stmt=$db->prepare('UPDATE books SET read=:read WHERE id=:id');$stmt->execute(['read'=>1,'id'=>2]);echo implode(',',$db->query('SELECT read FROM books ORDER BY id')->fetchAll(PDO::FETCH_COLUMN)).PHP_EOL;`),'0,1']),
p(51,'分页、排序与绑定类型','稳定顺序下限制结果范围。',[
'分页需要明确排序，否则每次取到的记录可能不稳定。LIMIT和OFFSET也要先验证范围，并按驱动需要绑定整数类型，不能把任意用户字符串拼进SQL。',
'本例三门课按id排序，偏移一项、取一项，得到SQL。零偏移表示第一页，不应因为是假值就被改成其他默认。',
'排序列名通常不能用值占位符代替，需要允许列表。查询参数化不自动限制用户可以要求的任意超大limit，业务仍应设上限。',
'频繁变化的大列表可能需要游标分页，当前偏移方式有明确适用范围。不要在三条数据练习里预建复杂分布式检索。',
'分别改offset零和二核对PHP与Vue，超出应合法空结果。稳定排序和范围控制共同构成清楚的列表协议。'
],php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT)');$db->exec("INSERT INTO lessons VALUES(1,'PHP'),(2,'SQL'),(3,'Vue')");$stmt=$db->prepare('SELECT title FROM lessons ORDER BY id LIMIT :limit OFFSET :offset');$stmt->bindValue(':limit',1,PDO::PARAM_INT);$stmt->bindValue(':offset',1,PDO::PARAM_INT);$stmt->execute();echo implode(',',$stmt->fetchAll(PDO::FETCH_COLUMN)).PHP_EOL;`),'SQL',
[['分页','排序与结果范围一起确定。'],['PDO::PARAM_INT','明确数值绑定类型。'],['允许排序','标识名不能随意拼接。']],
['分页不写ORDER BY能保证稳定顺序吗？','不能','能','只要数据少就能','顺序约定应显式写出。'],
['偏移改为0。',"bindValue(':offset',1,","bindValue(':offset',0,",'PHP'],['修复单页条数超出一项。',"bindValue(':limit',1,","bindValue(':limit',2,"],
['三本书按id分页取第二本远行，绑定整数限制。',php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT)');$db->exec("INSERT INTO books VALUES(1,'星图'),(2,'远行'),(3,'阅读')");$stmt=$db->prepare('SELECT title FROM books ORDER BY id LIMIT :n OFFSET :start');$stmt->bindValue(':n',1,PDO::PARAM_INT);$stmt->bindValue(':start',1,PDO::PARAM_INT);$stmt->execute();echo $stmt->fetchColumn().PHP_EOL;`),'远行'])
]],
['安全、测试与可复现边界',[
p(52,'密码散列与验证','使用专用密码接口，不保存明文或普通摘要。',[
'密码不能明文保存，也不适合直接用快速SHA-256当存储方案。password_hash与password_verify提供专用接口，算法与成本要按实际部署能力维护。',
'本例只使用教学假密码，先生成散列，再验证正确与错误输入。不打印散列具体值，因为每次随机盐会变化，期望应核对验证行为。',
'PASSWORD_DEFAULT的具体选择可能随版本调整，不把当前散列长度硬编码成永恒规则。存储字段给足空间，并按需要考虑password_needs_rehash升级。',
'这不是完整登录系统，仍需限流、会话重建、账号恢复和服务端授权。不要把一个验证函数成功叫作已经具备生产认证安全。',
'核对正确允许、错误拒绝，再检查代码没有真实密钥。教材演示与用户凭据严格分开，测试看实际行为而非散列看起来复杂。'
],php(`$hash=password_hash('demo-password',PASSWORD_DEFAULT);echo (password_verify('demo-password',$hash)?'允许':'拒绝').PHP_EOL;echo (password_verify('wrong-password',$hash)?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝',
[['password_hash','专用密码散列。'],['password_verify','按相应散列约定验证。'],['随机盐','结果不同仍应正确验证。']],
['普通快速SHA-256能直接替代专用密码方案吗？','不应','一定可以','只要hex足够长即可','内容摘要与密码存储要求不同。'],
['第二次输入也使用正确演示密码。',"password_verify('wrong-password',$hash)","password_verify('demo-password',$hash)",'允许\n允许'],['修复验证错误输入时用了正确密码。',"password_verify('wrong-password',$hash)","password_verify('demo-password',$hash)"],
['用阅读演示密码生成散列，验证正确与错误两条路径，不打印秘密散列。',php(`$hash=password_hash('demo-reading',PASSWORD_DEFAULT);echo (password_verify('demo-reading',$hash)?'允许':'拒绝').PHP_EOL;echo (password_verify('bad-reading',$hash)?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝']),
p(53,'所有权与可信身份','记录id可见不代表有访问权限。',[
'用户能猜到记录编号，不代表可以读取或修改。服务端应从已验证会话取得身份，再按所有权检查目标，不能相信URL或Cookie自报userId。',
'本例只验证授权核心函数，身份用固定教学数组模拟已经完成认证。本人允许、其他人拒绝、缺失身份拒绝，不声称提供真实登录。',
'数据库查询可把owner条件与id一起加入，避免先取得所有私人记录再在页面过滤。所有者字段由服务端写入，不接受客户端任意覆盖。',
'CSRF检查和所有权检查目的不同，正确令牌不让你获得他人资料权限。参数化SQL也不替代授权，安全层需要按职责配合。',
'核对三种身份路径，再把owner改成另一人观察结果反转。越权反例必须存在，不能只验证自己正常访问。'
],php(`function canRead(?array $user,array $record):bool{return $user!==null&&is_string($user['id']??null)&&($record['owner']??null)===$user['id'];}$record=['owner'=>'alice'];echo (canRead(['id'=>'alice'],$record)?'允许':'拒绝').PHP_EOL;echo (canRead(['id'=>'bob'],$record)?'允许':'拒绝').PHP_EOL;echo (canRead(null,$record)?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝\n拒绝',
[['可信身份','来自已验证服务端会话。'],['所有权','逐条资源限制访问。'],['权限分层','令牌与SQL安全不替代授权。']],
['请求写userId=alice就能当作alice吗？','不能','能','只要HTTPS就能','传输安全不证明自报身份真实。'],
['记录改属bob。',"$record=['owner'=>'alice']","$record=['owner'=>'bob']",'拒绝\n允许\n拒绝'],['修复不检查所有权。',"($record['owner']??null)===$user['id']",'true'],
['阅读笔记只允许reader访问，visitor拒绝。',php(`function allowed(?array $user,array $note):bool{return $user!==null&&is_string($user['id']??null)&&($note['owner']??null)===$user['id'];}$note=['owner'=>'reader'];echo (allowed(['id'=>'reader'],$note)?'允许':'拒绝').PHP_EOL;echo (allowed(['id'=>'visitor'],$note)?'允许':'拒绝').PHP_EOL;`),'允许\n拒绝']),
p(54,'不会被配置关闭的规则检查','让失败真的中断测试，而非只输出通过。',[
'PHP的assert行为受配置影响，某些环境可能编译掉断言。课堂需要明确可运行检查时，可以用短check函数，条件不符就抛RuntimeException。',
'本例检查正时长汇总、空清单和全无效清单，只有全部满足才输出规则通过。测试期望直接表达业务结果，不复制另一份相同算法当参考。',
'故意移除正数过滤，混合输入会得到25而非30，检查应失败。这说明检查能区分目标缺陷，而不是文件再长都永远通过。',
'规则测试不证明HTTP、数据库和Cookie集成正确，后面会实际验证各层。也不必给每个简单常量建立庞大测试框架，标准异常足以覆盖当前需求。',
'先运行正确，再运行错误起始代码观察非零状态。报告应保留实际失败原因，不能把运行错误转成学生已经掌握。'
],php(`function check(bool $ok,string $message):void{if(!$ok)throw new RuntimeException($message);}function total(array $items):int{return array_sum(array_filter($items,fn($n)=>$n>0));}check(total([10,-5,20])===30,'混合数据错误');check(total([])===0,'空清单错误');check(total([0,-2])===0,'无效项错误');echo '规则通过'.PHP_EOL;`),'规则通过',
[['显式检查','配置不能悄悄关闭失败。'],['反例','区分正确与目标缺陷。'],['分层证据','规则不替代真实接口。']],
['只输出规则通过能证明执行过检查吗？','不能，必须真的验证条件','能','文件名test就能','输出应位于实际检查之后。'],
['加入一条40分钟合计检查。',"echo '规则通过'","check(total([15,25])===40,'新增规则错误');echo '规则通过'",'规则通过'],['修复未过滤负数。','array_sum(array_filter($items,fn($n)=>$n>0))','array_sum($items)'],
['测试阅读剩余页数普通、超读与零目标，显式失败抛异常。',php(`function check(bool $ok):void{if(!$ok)throw new RuntimeException('阅读规则错误');}function left(int $goal,int $read):int{return max(0,$goal-$read);}check(left(20,8)===12);check(left(5,9)===0);check(left(0,0)===0);echo '阅读规则通过'.PHP_EOL;`),'阅读规则通过']),
p(55,'真实文件测试与原始数据','检查实际I/O与中文内容，不只检查序列化函数。',[
'单独调用json_encode通过，不代表真实磁盘能保存和读回。文件测试应创建、写入、读取、解析并比较具体内容，最后只清理自己的目录。',
'本例保存中文课程和25分钟，读回后与独立期望严格比较，原数组也保持不变。不同对象身份不重要，内容与类型才是当前契约。',
'检查用if不符抛异常，不依赖可能关闭的assert配置。错误编码或字段篡改应让测试失败，而不是仍打印检查通过。',
'真实并发、断电与多用户权限另需对应环境，本机写读成功不夸大成生产可靠性。证据范围明确才方便老师复现。',
'故意把保存分钟改成0，看读回比较失败，再恢复。能发现错误的真实I/O检查比单纯截图更值得保留。'
],disk(`$source=['title'=>'星空课堂','minutes'=>25];$file=$dir.DIRECTORY_SEPARATOR.'test.json';if(file_put_contents($file,json_encode($source,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR))===false)throw new RuntimeException('写入失败');$restored=json_decode(file_get_contents($file),true,512,JSON_THROW_ON_ERROR);if($restored!==['title'=>'星空课堂','minutes'=>25]||$source!==['title'=>'星空课堂','minutes'=>25])throw new RuntimeException('文件内容不符');echo '文件测试通过'.PHP_EOL;`),'文件测试通过',
[['实际I/O','真实写读后检查。'],['严格比较','内容与字段类型一起核对。'],['范围声明','不等于生产并发验证。']],
['文件读写成功就证明所有生产并发安全吗？','不能','能','只要JSON中文可读即可','不同环境有不同验证范围。'],
['分钟改为30并同步独立期望。',"'minutes'=>25","'minutes'=>30",'文件测试通过'],['修复保存内容被改成空数组。','json_encode($source,','json_encode([],'],
['真实写读星图12页，严格比较后输出阅读文件通过。',disk(`$file=$dir.DIRECTORY_SEPARATOR.'book-test.json';file_put_contents($file,json_encode(['title'=>'星图','pages'=>12],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR));$data=json_decode(file_get_contents($file),true,512,JSON_THROW_ON_ERROR);if($data!==['title'=>'星图','pages'=>12])throw new RuntimeException('阅读文件错误');echo '阅读文件通过'.PHP_EOL;`),'阅读文件通过']),
p(56,'协议规则与真实HTTP验证','先测决策，再请求实际服务核对状态和会话。',[
'路由函数可以先独立验证200、405与404，但它不能证明Web服务器真的发送相同状态。本课明确区分纯协议规则与配套工程的真实HTTP检查。',
'下面route只处理GET /lessons，其他方法405，未知路径404。显式if抛错检查三条路径，只有都满足才输出协议规则通过。',
'配套本机Web项目另提供health、session和任务接口，可用浏览器或HTTP脚本实际请求。状态、Content-Type、Cookie、CSRF与数据库结果要一起核对。',
'不要把伪造的$_SERVER数组叫真实网络测试，也不因本机通过就声称外网部署成功。作者验证与学生本人操作记录分开。',
'故意移除方法判断，应被405检查发现，再恢复。等所有层有实际结果，才能解释完整请求从哪里进入、在哪里被拒绝或保存。'
],php(`function route(string $method,string $path):int{if($path!=='/lessons')return 404;return $method==='GET'?200:405;}if(route('GET','/lessons')!==200||route('POST','/lessons')!==405||route('GET','/missing')!==404)throw new RuntimeException('协议不符');echo '协议规则通过'.PHP_EOL;`),'协议规则通过',
[['纯协议规则','可独立重复检查。'],['真实HTTP','实际监听、请求与响应。'],['会话集成','同Cookie和令牌需要额外验证。']],
['修改$_SERVER后跑一次就算真实HTTP集成吗？','不算','算','只要调用header就算','模拟上下文与实际传输不同。'],
['将所有课程路径改为books。','/lessons','/books','协议规则通过'],['修复不允许方法误报成功。',"$method==='GET'?200:405","$method==='GET'?200:200"],
['写只读books协议检查，GET200、DELETE405、未知404。',php(`function route(string $method,string $path):int{if($path!=='/books')return 404;return $method==='GET'?200:405;}if(route('GET','/books')!==200||route('DELETE','/books')!==405||route('GET','/missing')!==404)throw new RuntimeException('阅读协议错误');echo '阅读协议通过'.PHP_EOL;`),'阅读协议通过'])
]],
['完整CLI、数据库与Web作品',[
p(11,'综合：有效学习时长统计','校验每条事实，只累计真正完成的分钟。',[
'一份清单同时含计划和完成项，不能把所有分钟直接加成已学时长。先定义有效记录结构，再只累计done严格为true的项目。',
'本例要求每项是数组，分钟为非负整数，done为布尔值。任何无效记录直接拒绝，不偷偷丢掉一半数据后输出看似完整报告。',
'二十五分钟已完成，十五分钟待做，结果总条数二、已学二十五。零分钟合法，空清单也应该返回零，而不叫读取失败。',
'这是一段核心计算，不读取真实学情，也不能仅凭学生手填done认证能力。接账号系统时还要记录作答证据与来源。',
'检查完成、未完成、零和非法类型，再把结果与数据库版本对照。完整统计规则要能解释每一项为什么计入或不计入。'
],php(`function total(array $items):int{$sum=0;foreach($items as $x){if(!is_array($x)||!is_int($x['minutes']??null)||$x['minutes']<0||!is_bool($x['done']??null))throw new InvalidArgumentException('记录无效');if($x['done']===true)$sum+=$x['minutes'];}return $sum;}$items=[['minutes'=>25,'done'=>true],['minutes'=>15,'done'=>false]];echo total($items).PHP_EOL;`),'25',
[['结构验证','每条输入符合相同约定。'],['完成事实','计划不等于实际完成。'],['统计范围','不冒充能力认证。']],
['计划了15分钟就应计成已学15分钟吗？','不应，需要完成事实','应','只要写在数组就应','计划与完成不同。'],
['第一项已完成分钟改为30。',"'minutes'=>25","'minutes'=>30",'30'],['修复累计了未完成项目。',"$x['done']===true","$x['done']===false"],
['独立统计两本书已读页数，完成12、未完成8，只计12。',php(`function readPages(array $books):int{$sum=0;foreach($books as $book){if(!is_array($book)||!is_int($book['pages']??null)||$book['pages']<0||!is_bool($book['read']??null))throw new InvalidArgumentException('书籍无效');if($book['read'])$sum+=$book['pages'];}return $sum;}echo readPages([['pages'=>12,'read'=>true],['pages'=>8,'read'=>false]]).PHP_EOL;`),'12']),
p(57,'项目：实际命令行阅读工具','把参数、范围、失败退出与JSON输出连起来。',[
'这个CLI读取总页数与已读页数，不带参数用课堂默认50与12。实际可以执行php main.php 80 20，观察真实argv进入验证再计算结果。',
'必须恰好两个字符串参数，都是零到一万整数。空白、小数、文字尾缀和缺失都拒绝，向STDERR输出说明并以非零状态结束。',
'超读时剩余归零，但保留实际已读值。输出一行稳定JSON，便于下游工具继续读取，不把调试文字混进结果。',
'本项目不保存账号，也不证明学会了多少知识。它演示一次完整进程输入到输出，进度事实仍要有真实来源。',
'用合法、零、超读和非法输入分别检查退出状态。只有失败也可解释，命令行作品才能可靠被别人使用。'
],php(`$args=array_slice($argv,1);$raw=$args?:['50','12'];$values=[];foreach($raw as $value){$n=filter_var($value,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>10000]]);if($n===false){fwrite(STDERR,'页数参数无效'.PHP_EOL);exit(1);}$values[]=$n;}if(count($values)!==2){fwrite(STDERR,'需要两个参数'.PHP_EOL);exit(1);}[$total,$read]=$values;echo json_encode(['total'=>$total,'read'=>$read,'left'=>max(0,$total-$read)],JSON_THROW_ON_ERROR).PHP_EOL;`),'{"total":50,"read":12,"left":38}',
[['argv','实际CLI参数。'],['STDERR','错误诊断通道。'],['退出状态','失败不伪装成功。']],
['错误提示混在成功JSON前合适吗？','不合适，诊断和结果分开','合适，机器会猜','只要换行就合适','输出协议应稳定。'],
['默认总页改为60。',"['50','12']","['60','12']",'{"total":60,"read":12,"left":48}'],['修复剩余误用加法。','max(0,$total-$read)','max(0,$total+$read)'],
['写分钟CLI，默认30与18，要求0到1440整数，输出剩余分钟。',php(`$args=array_slice($argv,1);$raw=$args?:['30','18'];if(count($raw)!==2){fwrite(STDERR,'参数数量无效'.PHP_EOL);exit(1);}$n=[];foreach($raw as $value){$x=filter_var($value,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>1440]]);if($x===false){fwrite(STDERR,'分钟无效'.PHP_EOL);exit(1);}$n[]=$x;}echo json_encode(['goal'=>$n[0],'done'=>$n[1],'left'=>max(0,$n[0]-$n[1])],JSON_THROW_ON_ERROR).PHP_EOL;`),'{"goal":30,"done":18,"left":12}']),
p(58,'项目：持久文件SQLite记录','真实落盘、重新连接、参数化读取。',[
'内存数据库关闭即消失，文件SQLite可以在重新连接后读取。本课只在自己的临时目录建立数据库，结束清理，不读取或迁移任何真实学生记录。',
'建表约束分钟非负和done为零或一，插入两项后关闭语句和连接，再重新打开同一文件。这样验证的不只是同一PDO对象里的状态。',
'查询只累计完成项，结果二十五。预处理参数化写入，事务让一组插入一起成功，异常时按状态回滚，资源关闭后才能安全清理文件。',
'真实多用户系统还需所有权、并发、备份和迁移策略，SQLite文件存在不等于已经完成全套数据库系统。这里范围是可复现的单机持久化实验。',
'核对重连后仍有两项且已学二十五，再改第二项完成观察总量。存储寿命和业务统计都要由实际结果证明。'
],disk(`$file=$dir.DIRECTORY_SEPARATOR.'study.sqlite';$db=new PDO('sqlite:'.$file,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE records(id INTEGER PRIMARY KEY,minutes INTEGER NOT NULL CHECK(minutes>=0),done INTEGER NOT NULL CHECK(done IN(0,1)))');try{$db->beginTransaction();$stmt=$db->prepare('INSERT INTO records(minutes,done) VALUES(:minutes,:done)');$stmt->execute(['minutes'=>25,'done'=>1]);$stmt->execute(['minutes'=>15,'done'=>0]);$db->commit();}catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}$stmt=null;$db=null;$db=new PDO('sqlite:'.$file,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);echo $db->query('SELECT COUNT(*) FROM records')->fetchColumn().PHP_EOL;echo $db->query('SELECT COALESCE(SUM(minutes),0) FROM records WHERE done=1')->fetchColumn().PHP_EOL;`),'2\n25',
[['文件SQLite','关闭重连后仍可读取。'],['真实重连','不只验证当前对象内存。'],['事务与关闭','一致性和资源释放各自处理。']],
['文件存在就等于多用户权限全部完成吗？','不等于','等于','只要sqlite后缀就等于','数据库功能与系统权限分开。'],
['第一项分钟改为30。',"'minutes'=>25","'minutes'=>30",'2\n30'],['修复查询累计了待做项。','WHERE done=1','WHERE done=0'],
['文件SQLite保存星图12页，关闭重连后参数化读取。',disk(`$file=$dir.DIRECTORY_SEPARATOR.'books.sqlite';$db=new PDO('sqlite:'.$file,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(title TEXT,pages INTEGER)');$stmt=$db->prepare('INSERT INTO books VALUES(:title,:pages)');$stmt->execute(['title'=>'星图','pages'=>12]);$stmt=null;$db=null;$db=new PDO('sqlite:'.$file,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$stmt=$db->prepare('SELECT pages FROM books WHERE title=:title');$stmt->execute(['title'=>'星图']);echo $stmt->fetchColumn().PHP_EOL;$stmt=null;`),'12']),
p(59,'项目：课程清单Web核心','连接校验、数据库、完成状态与实际Web入口。',[
'最终项目先把创建与汇总核心在真实SQLite上跑通，再通过配套Web入口验证请求、会话、CSRF和页面操作。不把一个静态表单叫完整系统。',
'下面创建两项任务，只把第一项切换完成，查询总数和完成数。标题trim、长度与分钟范围先校验，SQL参数化，数据库也守住基本不变量。',
'配套public/router.php提供实际本机页面与JSON接口，数据在非公开var目录，使用会话令牌保护修改。它是单机教学应用，不提供真实用户登录和多用户授权。',
'CLI验证核心输出二项一项完成；Web另测Cookie、403、400、413、415、405和真实读回。两层都有明确证据，不把一层替代另一层。',
'先走正常添加与切换，再测试空白、错误JSON和缺少令牌。完整作品的价值是能解释数据从输入到存储再到页面的路径。'
],php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE tasks(id INTEGER PRIMARY KEY,title TEXT NOT NULL,minutes INTEGER CHECK(minutes>=0),done INTEGER NOT NULL DEFAULT 0 CHECK(done IN(0,1)))');function add(PDO $db,string $title,int $minutes):void{$title=trim($title);if($title===''||mb_strlen($title,'UTF-8')>100||$minutes<0||$minutes>120)throw new InvalidArgumentException('任务无效');$stmt=$db->prepare('INSERT INTO tasks(title,minutes) VALUES(:title,:minutes)');$stmt->execute(['title'=>$title,'minutes'=>$minutes]);}add($db,'理解PHP',25);add($db,'练习SQL',15);$stmt=$db->prepare('UPDATE tasks SET done=1 WHERE id=:id');$stmt->execute(['id'=>1]);echo $db->query('SELECT COUNT(*) FROM tasks')->fetchColumn().PHP_EOL;echo $db->query('SELECT COUNT(*) FROM tasks WHERE done=1')->fetchColumn().PHP_EOL;`),'2\n1',
[['完整Web路径','请求、校验、存储和页面连接。'],['核心与集成','CLI和HTTP分别验证。'],['教学范围','单机演示不冒充真实账号系统。']],
['CLI数据库通过就能证明浏览器Cookie和CSRF吗？','不能，需要真实HTTP集成','能','只要PDO连接成功即可','不同层有不同证据。'],
['把第一项分钟改为30。',"add($db,'理解PHP',25)","add($db,'理解PHP',30)",'2\n1'],['修复只改了不存在任务。',"$stmt->execute(['id'=>1])","$stmt->execute(['id'=>99])"],
['独立建阅读任务表，插两本只标首本已读，输出总数与已读数。',php(`$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT NOT NULL,read INTEGER NOT NULL DEFAULT 0)');$stmt=$db->prepare('INSERT INTO books(title) VALUES(:title)');$stmt->execute(['title'=>'星图']);$stmt->execute(['title'=>'远行']);$stmt=$db->prepare('UPDATE books SET read=1 WHERE id=:id');$stmt->execute(['id'=>1]);echo $db->query('SELECT COUNT(*) FROM books')->fetchColumn().PHP_EOL;echo $db->query('SELECT COUNT(*) FROM books WHERE read=1')->fetchColumn().PHP_EOL;`),'2\n1']),
p(60,'运行命令与交付边界','检查扩展、核心测试、真实页面和数据寿命。',[
'交付PHP作品至少说明版本、必需扩展和启动命令。php -l检查语法，CLI规则检查业务，实际HTTP检查状态与会话，三者不能互相代替。',
'本例是一份本人核对数据，计算已完成的验收项。它只表达自己的记录，不会自动扫描机器或认证全部能力，不把勾选等同于真实测试证据。',
'配套Web只监听127.0.0.1，公开目录与var数据分开。内置开发服务器不用于公网生产，真实上线还需要合适服务器、TLS、权限与备份。',
'课程聚焦PHP系统基础、标准库Web和PDO项目，不声称涵盖所有Laravel等生态、异步服务器或部署治理。知道边界，后续学习才有明确方向。',
'最后附真实运行结果与仍未完成事项，让同学可以复现。能解释和修改完整作品，比只得到一张“精通证书”更有价值。'
],php(`$checks=[['name'=>'语法与扩展','done'=>true],['name'=>'核心与数据库','done'=>true],['name'=>'实际HTTP与会话','done'=>false]];$done=count(array_filter($checks,fn($x)=>$x['done']===true));echo '本人已核对'.$done.'/'.count($checks).PHP_EOL;echo '记录不等于自动认证'.PHP_EOL;`),'本人已核对2/3\n记录不等于自动认证',
[['分层验收','语法、规则、数据库与HTTP分别检查。'],['本人记录','不冒充自动执行或认证。'],['部署范围','开发服务器不等于公开生产环境。']],
['php -l通过等于数据库和会话都正确吗？','不等于','等于','只有中文页面不等于','语法检查覆盖范围有限。'],
['把HTTP核对项也标为完成。',"'实际HTTP与会话','done'=>false","'实际HTTP与会话','done'=>true",'本人已核对3/3\n记录不等于自动认证'],['修复统计了未完成项。',"$x['done']===true","$x['done']===false"],
['阅读作品三项本人核对仅第一项完成，明确不是自动认证。',php(`$items=[['done'=>true],['done'=>false],['done'=>false]];echo '阅读核对'.count(array_filter($items,fn($x)=>$x['done']===true)).'/'.count($items).PHP_EOL;echo '本人记录'.PHP_EOL;`),'阅读核对1/3\n本人记录'])
]]
];
for(const lesson of groups.flatMap(x=>x[1]))if([43,44,45,46,47,56,59].includes(Number(lesson.id.slice(4))))lesson.supportFiles=[['public/router.php',phpFiles['public/router.php']],['tests/check.php',phpFiles['tests/check.php']]];
export const phpDefinition=subject('php','PHP','从严格类型、数组函数与对象，到中文JSON、真实文件、HTTP会话、CSRF、PDO事务与可复现Web作品，逐点学懂并实践。','main.php',
'使用PHP8.2或更新版本，启用PDO SQLite和mbstring扩展；完整代码保存为UTF-8无BOM的main.php，执行php main.php。php -m检查扩展，php -l main.php检查语法。下载配套工程，按README在127.0.0.1启动本机开发服务器；公开目录与var数据分开，内置服务器不用于公开生产。CLI输出、真实HTTP、会话和数据库分别验证，网页保存代码与本人实验记录，不把静态文字当PHP执行。',
'https://www.php.net/manual/en/langref.php',groups,{category:'后端开发',runtime:'local',level:'系统基础与Web数据库项目',prerequisiteIds:['sql'],starterUrl:'/php-practice-starter.zip',stages:['运行、控制流与数组','函数、对象与现代类型','文字、文件与HTTP','数据库、安全与完整作品'],sources:[
{title:'PHP · 语言参考',url:'https://www.php.net/manual/en/langref.php'},
{title:'PHP · 输入与安全',url:'https://www.php.net/manual/en/security.php'},
{title:'PHP · Session安全',url:'https://www.php.net/manual/en/features.session.security.management.php'},
{title:'PHP · PDO参数化查询',url:'https://www.php.net/manual/en/pdo.prepared-statements.php'},
{title:'PHP · 本机开发服务器',url:'https://www.php.net/manual/en/features.commandline.webserver.php'}]});
