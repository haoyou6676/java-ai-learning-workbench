import {topic as t,subject as s} from './course-authoring.js';
const shell=body=>'set -eu\nwork="$(mktemp -d)"\ncd "$work"\n'+body+'\n';
const gitLab=body=>shell('git init -q -b main\ngit config --local user.name "Study Learner"\ngit config --local user.email "learner@example.invalid"\ngit config --local commit.gpgsign false\ngit config --local core.hooksPath /dev/null\n'+body);
const git=s('git','Git','用独立练习仓库理解快照、分支、合并和可追踪撤销。','lesson.sh','安装Git2.30及以上，在Git Bash、Linux或macOS的Bash执行。脚本创建新的临时目录并只配置练习仓库，不改变全局身份；练习仓库保留供你查看历史。请勿把示例改到已有作品仓库运行。','https://git-scm.com/docs/gittutorial',[
 ['快照与差异',[
 t('仓库、工作区与状态','先看当前变化，再决定记录什么。',[
 'Git仓库保存内容历史，工作区是当前看到的文件，暂存区决定下一次提交准备记录哪些内容。三者不是同一个文件夹，也不应该混成“保存按钮”。',
 '本例在新的练习目录建立仓库，再创建未跟踪笔记。status的短格式显示状态，而不是替你自动把文件放进历史。',
 '先确认当前目录与状态，再进行修改。提交不是远端发布，保存在本机的仓库也可能需要另外的备份，不能把有Git等同于万无一失。'
 ],gitLab('printf "first note\\n" > note.txt\ngit status --short'),'状态中出现未跟踪的note.txt。',[['git','在独立仓库操作版本历史。'],['工作区','当前可编辑文件。'],['暂存区','准备进入下一快照的内容。']],['本地提交等于已经公开发布吗？','不等于','等于','只要写了说明就等于','本地历史与远端传播是不同动作。'],['把文件换成review.txt。','note.txt','review.txt','状态中出现review.txt。'],['修复状态检查用了错误选项。','--short','--unknown-option'],['为project.txt查看初始状态。','note.txt','project.txt','新文件状态清楚可见。']),
 t('add与commit的准确范围','提交暂存快照，不猜工作区全部变化。',[
 'add把当前文件内容放到暂存区，commit记录这份快照。文件暂存后再次修改，后来的变化不会自动加入同一次提交，需要重新检查与暂存。',
 '本例只添加note.txt并创建一次提交，再数历史提交数量。明确文件范围比对陌生目录无条件add所有内容更便于审查。',
 '先查看暂存差异再提交，并检查是否带入密钥或无关产物。提交说明解释改变的目的，而不是只写“改了东西”。'
 ],gitLab('printf "first note\\n" > note.txt\ngit add -- note.txt\ngit commit -qm "Add study note"\ngit rev-list --count HEAD'),'提交数量为1，note.txt进入历史。',[['git','记录明确范围的快照。'],['add','把当前内容放入暂存。'],['commit','创建一次内容历史。']],['add之后再次改文件，新内容自动进入已暂存快照吗？','不会，需要重新核对','会','只要文件名没变就会','暂存保存的是当时的内容状态。'],['把提交目的改为Add review note。','Add study note','Add review note','历史中能读到新的目的说明。'],['修复没有暂存目标文件。','git add -- note.txt','git add -- missing.txt'],['记录project.txt而非note.txt。','note.txt','project.txt','只有明确指定的文件进入快照。']),
 t('diff与已暂存差异','看清下一次到底会提交什么。',[
 '普通diff主要比较工作区与暂存区，diff --cached比较暂存区与当前提交。两者各回答一个问题，不能看到一份空差异就认定所有地方都没变化。',
 '本例先提交基础笔记，再修改但不暂存，普通diff能发现变化。把新变化add后，再比较两类差异，观察快照边界。',
 '核对具体行而不是只看文件名。遇到换行与编码变化还应确认真实原因，不要为了让差异变少就丢掉本来需要的修改。'
 ],gitLab('printf "base\\n" > note.txt\ngit add note.txt\ngit commit -qm "Base"\nprintf "updated\\n" > note.txt\ngit diff --name-only'),'普通差异列出note.txt。',[['git','比较明确的版本边界。'],['diff','工作区相对暂存的变化。'],['--cached','暂存相对提交的变化。']],['diff为空就证明仓库所有区域都没变化吗？','不能证明','已经证明','只要文件很小就证明','不同差异命令比较不同边界。'],['改为检查review.txt变化。','note.txt','review.txt','普通差异列出review.txt。'],['修复错误地只查看尚无内容的暂存差异。','git diff --name-only','git diff --cached --name-only'],['独立检查project.txt的修改。','note.txt','project.txt','能定位明确文件的工作区变化。'])
 ]],
 ['分支与历史',[
 t('分支与switch','把探索保存在独立历史线上。',[
 '分支是指向提交的可移动引用，不是把整个项目手动复制一份。切换分支后工作区按对应提交呈现，未提交变化还可能影响切换。',
 '本例在lesson分支修改并提交，然后回到main读取原笔记。这样能理解新内容属于哪条历史，而不是看到文件变了就以为旧版本丢失。',
 '切换前检查未提交内容，避免把不同任务的修改混在一起。不要用强制覆盖作为日常切换方式，先保护自己的草稿与作品。'
 ],gitLab('printf "base\\n" > note.txt\ngit add note.txt\ngit commit -qm "Base"\ngit switch -qc lesson\nprintf "branch\\n" > note.txt\ngit commit -qam "Practice change"\ngit switch -q main\ncat note.txt'),'回到main后内容为base。',[['git','切换与检查历史引用。'],['分支','指向提交的引用。'],['switch','按指定分支呈现工作区。']],['创建分支等于手动复制整个文件夹吗？','不是','是','只要名字不同就是','分支组织提交关系，而非普通目录复制。'],['使用review作为探索分支。','lesson','review','回到main仍看到base。'],['修复最后仍停在探索分支。','git switch -q main','git switch -q lesson'],['以project命名独立探索分支。','lesson','project','两条历史职责仍清楚。']),
 t('合并与快进条件','让合并策略符合当前历史关系。',[
 '合并把不同分支的历史关系带到一起，能否快进取决于提交图。快进不是无条件覆盖另一边，存在分叉时需要明确如何处理。',
 '本例main没有额外提交，因此ff-only可以安全快进到lesson。若条件不成立，命令会停止而不是悄悄创造意料之外的合并。',
 '合并后检查日志与文件，不把命令退出成功当作业务逻辑一定正确。冲突需要理解两边意图后修复，再运行项目检查。'
 ],gitLab('printf "base\\n" > note.txt\ngit add note.txt\ngit commit -qm "Base"\ngit switch -qc lesson\nprintf "branch\\n" > note.txt\ngit commit -qam "Practice change"\ngit switch -q main\ngit merge --ff-only -q lesson\ngit rev-list --count HEAD'),'main快进后有2次提交。',[['git','组合并核对提交历史。'],['--ff-only','只接受可快进的关系。'],['冲突','需要理解意图并实际修正的内容差异。']],['合并成功就能证明程序功能正确吗？','不能，还需运行和验证','能','只要没有冲突就能','版本关系与业务行为需要分别核对。'],['把探索分支改为review。','lesson','review','仍可快进并得到2次提交。'],['修复合并了不存在的分支。','merge --ff-only -q lesson','merge --ff-only -q missing'],['以project分支练习快进。','lesson','project','明确分支合入main。']),
 t('gitignore与已跟踪文件','忽略规则不能抹掉历史秘密。',[
 'gitignore主要影响未跟踪文件的默认发现，不会自动从历史和已跟踪内容中删除资料。把泄漏密钥名字加进去，不等于密钥已经安全。',
 '本例忽略自己新建的tmp文件，再用check-ignore确认规则。忽略适合缓存和本地产物，但重要源代码不应为了让status干净就随意隐藏。',
 '先核对文件是否已跟踪，再选择处理方式。真实秘密若已泄漏需要轮换与历史治理，不能只靠一条规则给出虚假完成反馈。'
 ],gitLab('printf "*.tmp\\n" > .gitignore\nprintf "cache\\n" > notes.tmp\ngit check-ignore notes.tmp'),'notes.tmp被忽略。',[['git','核对实际忽略规则。'],['gitignore','未跟踪资料的发现规则。'],['已跟踪历史','不会因添加忽略规则自动消失。']],['把已泄漏密钥加入gitignore就彻底安全了吗？','没有','已经安全','只要后缀是env就安全','泄漏处理需要真实轮换与历史治理。'],['把缓存文件改为draft.tmp。','notes.tmp','draft.tmp','draft.tmp被忽略。'],['修复忽略后缀不匹配。','*.tmp','*.cache'],['独立忽略output.tmp。','notes.tmp','output.tmp','能说明哪条规则匹配。']),
 t('revert与可追踪撤销','用新提交表达撤销，而不篡改已共享历史。',[
 '撤销已经提交的变化可以创建反向提交，让前后过程仍可追溯。它与重写历史是不同选择，尤其在多人协作时应明确影响范围。',
 '本例先提交base，再提交updated，随后revert产生第三次提交并恢复base。只在新练习仓库操作，避免丢掉真实作品的未提交修改。',
 '撤销后仍要检查文件与测试，因为后续提交可能依赖被撤销内容。Git能记录文本变化，但不能替团队决定业务行为应该保留哪一版。'
 ],gitLab('printf "base\\n" > note.txt\ngit add note.txt\ngit commit -qm "Base"\nprintf "updated\\n" > note.txt\ngit commit -qam "Update"\ngit revert --no-edit HEAD >/dev/null\ncat note.txt\ngit rev-list --count HEAD'),'内容恢复base，历史共有3次提交。',[['git','记录并查看撤销。'],['revert','以新提交抵消指定变化。'],['可追踪','保留发生过什么的历史。']],['revert通常会删除所有旧提交吗？','不会，它创建反向提交','会','只要用了HEAD就会','撤销内容与删除历史不同。'],['将基础内容改为original。','base','original','撤销后恢复original且历史仍3次。'],['修复撤销的是上一次而非本次更新。','git revert --no-edit HEAD','git revert --no-edit HEAD~1'],['为baseline内容练习撤销。','base','baseline','可解释新提交如何抵消更新。'])
 ]],
 ['协作与交付',[
 t('remote与本地模拟协作','区分远端名称、地址和实际传播。',[
 'remote保存一个地址的便捷名称，origin只是常见约定，不是什么特殊服务器。fetch取得远端引用，push则发送本地提交，二者方向不同。',
 '本例在自己的练习目录创建裸仓库作本地远端，传输不离开电脑。这样能观察协作关系，不需要公开账号或把练习发给别人。',
 '真实推送前检查地址、分支和内容，权限与网络也需另行验证。获取历史不等于自动部署，网页是否更新仍需要发布流程。'
 ],gitLab('printf "base\\n" > note.txt\ngit add note.txt\ngit commit -qm "Base"\ngit init --bare -q remote.git\ngit remote add origin "$PWD/remote.git"\ngit push -q origin main\ngit --git-dir=remote.git rev-list --count main'),'本地裸仓库main收到1次提交，没有公网传输。',[['git','明确传输方向和对象。'],['remote','仓库地址的便捷名称。'],['裸仓库','不含普通工作区的历史仓库。']],['push成功等于网站已经部署了吗？','不等于','等于','只要分支叫main就等于','版本传播与产品发布需要分别验证。'],['把远端便捷名改为local。','origin','local','本地传输仍成功。'],['修复推送不存在的分支。','push -q origin main','push -q origin missing'],['把模拟裸仓库命名为practice.git。','remote.git','practice.git','地址与检查都指向自己的练习远端。']),
 t('标签与可复现版本','让作品能回到明确提交。',[
 '标签可以为某个提交提供稳定名称，适合记录可复现的作品版本。分支通常继续移动，标签则不应该被随意改指，否则同一名字不再代表同一产物。',
 '本例提交笔记后加v0.1标签，再从该版本读取文件。标签不自动打包依赖或数据，真正复现还需要运行环境、配置和实验资料。',
 '独立题为自己的版本写清变化与验证，再核对标签指向。不要把有一个版本号就当成完成测试，版本标识应关联真实可检查的结果。'
 ],gitLab('printf "release note\\n" > note.txt\ngit add note.txt\ngit commit -qm "First version"\ngit tag v0.1\ngit show v0.1:note.txt'),'从v0.1读取到release note。',[['git','定位与读取明确历史。'],['tag','给提交一个版本名称。'],['复现','还需环境与数据等条件。']],['有标签就自动包含全部依赖和数据吗？','不会','会','只要版本号有点就会','提交标识是复现条件之一。'],['使用v0.2标签。','v0.1','v0.2','可从v0.2读取同一笔记。'],['修复读取不存在标签。','git show v0.1:note.txt','git show v9.9:note.txt'],['为v1.0版本保留清楚标识。','v0.1','v1.0','标签与可读取内容对应。'])
 ]]
],{category:'工程工具',prerequisiteIds:[]});

const linux=s('linux','Linux与Shell','在自己的练习目录学习路径、管道、退出码、权限和可靠脚本。','lesson.sh','在Linux或WSL2的Bash中运行。脚本仅创建新的临时目录，保留文件用于回看；先理解pwd和引用。Git Bash可验证部分Shell语法，但不能替代Linux内核、权限与服务环境。','https://www.gnu.org/software/bash/manual/bash.html',[
 ['路径与文本',[
 t('pwd、路径与安全引用','先确认操作对象属于哪个目录。',[
 '相对路径从当前目录解释，绝对路径从根位置解释。学习命令前先确认pwd，可以减少把操作误用到另一个项目的风险。',
 '本例创建自己的临时目录和含空格的文件名，用双引号保留整个路径。空格是名称的一部分，不加引用可能变成多个参数。',
 '先查看文件再读取，不凭记忆猜当前目录。课程不会让你在陌生文件夹递归清理，修改与删除应限定到明确创建的练习对象。'
 ],shell('printf "study note\\n" > "my note.txt"\ncat "my note.txt"'),'读到study note。',[['cat','读取明确文件。'],['路径','定位文件的规则。'],['引用','保留空格等字符的参数含义。']],['含空格路径通常应该怎样传参？','使用合适引用','随意拆成两段','先删除所有空格','引用让一个名称保持为一个参数。'],['把内容改为review note。','study note','review note','读到review note。'],['修复读取文件名不一致。','cat "my note.txt"','cat "missing note.txt"'],['为project note保留原文件名。','study note','project note','输出project note。']),
 t('重定向与追加','区分覆盖、追加和错误输出。',[
 '重定向把命令输出交给文件，单个大于号会覆盖，双大于号追加。覆盖不是一种自动备份，操作前应清楚目标是否能被替换。',
 '本例先写第一条，再追加第二条，最终两行都存在。标准输出和标准错误是不同通道，隐藏错误并不等于命令已经成功。',
 '先核对文件内容，再观察写错路径的错误。不要对真实作业原件反复试覆盖，实验应在自己创建的目录内完成。'
 ],shell('printf "Java\\n" > notes.txt\nprintf "Rust\\n" >> notes.txt\ncat notes.txt'),'文件依次保留Java与Rust两行。',[['printf','按明确格式输出。'],['>','覆盖目标内容。'],['>>','追加到现有内容后。']],['>>与>的区别是什么？','追加与覆盖不同','完全相同','只影响文字颜色','数据写入方式需要明确。'],['把第二行改为Python。','Rust','Python','两行是Java、Python。'],['修复第二次写入覆盖了首行。','>> notes.txt','> notes.txt'],['把第一行改为Go。','Java','Go','两行是Go、Rust。']),
 t('管道、grep与计数','让一段处理的输出成为下一段输入。',[
 '管道把前一个命令的标准输出交给后一个命令，适合组织小而清楚的数据处理。它不是让任意错误都自动消失的连接符。',
 '本例筛选done开头的记录并计数。grep的模式有自己的语义，先明确要匹配整词、行首还是任意片段，避免看起来结果差不多。',
 '先单独运行每一段，再连接管道。没有匹配时grep的退出码有特定含义，可靠脚本需要理解状态而不是只盯输出有没有文字。'
 ],shell('printf "done Java\\nplan Rust\\ndone Python\\n" > logs.txt\ngrep "^done " logs.txt | wc -l'),'匹配数量为2。',[['grep','按模式选择行。'],['管道','连接标准输出与输入。'],['wc','按约定统计文本数量。']],['^done主要限制什么？','从行首匹配done','匹配文件扩展名','把文件重命名','模式位置决定匹配范围。'],['将plan Rust也改为done Rust。','plan Rust','done Rust','匹配数量为3。'],['修复模式匹配了计划而非完成。','grep "^done "','grep "^plan "'],['只保留一条done记录。','done Python','plan Python','匹配数量为1。'])
 ]],
 ['脚本与系统边界',[
 t('变量与参数展开','让数据作为数据进入命令。',[
 'Shell变量展开可能受到空格和通配符影响，因此引用习惯非常重要。把外部输入拼成命令再eval，会把数据边界变成代码执行边界。',
 '本例将含空格的课程名作为一个参数交给printf。格式字符串固定，变量作为单独参数提供，不让输入中的百分号改变格式含义。',
 '测试空值、空格与星号，观察参数数量是否如预期。不要为了方便去掉引用或使用eval，先确认数据究竟需要如何传递。'
 ],shell('course="Java basics"\nprintf "%s\\n" "$course"'),'整行显示Java basics。',[['printf','固定格式、分离参数。'],['变量展开','把保存的值交给命令。'],['eval','不应用来处理任意外部文字。']],['把不可信输入拼进eval通常安全吗？','不安全','安全','只要是英文就安全','外部文字不应被无意变成代码。'],['把课程名改为Rust basics。','Java basics','Rust basics','整行显示Rust basics。'],['修复读取了错误变量。','"$course"','"$courses"'],['显示Python practice作为一个参数。','Java basics','Python practice','空格保留在同一行内容中。']),
 t('退出码与条件判断','让成功失败由真实状态决定。',[
 '命令退出码0通常表示成功，非0表达不同失败或状态。具体含义由命令定义，不能把“没有输出”直接当成执行成功。',
 '本例用test检查自己创建的文件，再选择反馈。if能明确表达分支，比无条件打印成功更可靠；set-e也不能替代对全部情形的理解。',
 '分别测试存在与不存在文件，核对分支。错误反馈应保留原因和范围，不要为了让脚本继续把所有命令后面都加忽略失败。'
 ],shell('printf "note\\n" > notes.txt\nif test -f notes.txt; then printf "exists\\n"; else printf "missing\\n"; fi'),'输出exists。',[['test','检查文件或条件。'],['退出码','表达真实执行状态。'],['if','按状态选择处理。']],['没有输出是否一定表示成功？','不一定','一定','只要没有红字就一定','应检查命令约定的状态。'],['检查一个不存在的文件。','test -f notes.txt','test -f missing.txt','输出missing。'],['修复把普通文件当目录检查。','test -f notes.txt','test -d notes.txt'],['改为检查review.txt并创建它。','notes.txt','review.txt','输出exists。']),
 t('权限与最小访问','区分能读取、能修改与能执行。',[
 'Linux权限按用户、组与其他角色表达读写执行能力。执行位对文件和目录的意义不同，不能把所有权限都设成777当作修复问题。',
 '本例只给自己的练习笔记设置600，意味着拥有者可读写。这个实验必须在真正支持对应语义的Linux文件系统中观察，Windows映射盘可能不同。',
 '先查看拥有者和权限，再选择最小需要的访问。生产服务还涉及用户身份、ACL与容器配置，不能只背一个chmod数字。'
 ],shell('printf "private note\\n" > notes.txt\nchmod 600 notes.txt\nstat -c "%a" notes.txt'),'Linux本地文件系统显示600。',[['chmod','修改权限位。'],['600','本例仅拥有者可读写。'],['最小权限','只开放任务真正需要的能力。']],['权限问题应该一律用777解决吗？','不应该','应该','只要是练习文件就应该','访问能力应按实际需要限制。'],['改为拥有者只读400。','chmod 600','chmod 400','显示400并核对读写限制。'],['修复公开了其他角色权限。','chmod 600','chmod 666'],['改为拥有者读写、同组只读640。','chmod 600','chmod 640','显示640并解释各位。'])
 ]],
 ['整理与独立应用',[
 t('find与明确的搜索范围','搜索自己的资料而非扫描整个系统。',[
 'find遍历指定范围并按条件选择路径，目录、普通文件和符号链接应区别理解。先限定起点和深度，再增加名称或类型条件。',
 '本例只在自己的新目录里查找txt文件。模式在引号中交给find，而不是先由Shell对当前目录展开成一串文件名。',
 '测试不同后缀与子目录，核对结果。不要把搜索结果不经检查就拼进删除或移动命令，路径中的空格与特殊字符需要可靠处理。'
 ],shell('printf "a\\n" > a.txt\nprintf "b\\n" > b.log\nfind . -maxdepth 1 -type f -name "*.txt"'),'只列出./a.txt。',[['find','在明确范围查找路径。'],['-type f','只匹配普通文件。'],['引用模式','让模式由目标工具解释。']],['查找结果应该直接拼成删除命令吗？','不应，先核对范围与参数','应该','只要结果少就应该','路径处理需要明确边界。'],['改为查找log文件。','-name "*.txt"','-name "*.log"','只列出./b.log。'],['修复把普通文件条件写成目录。','-type f','-type d'],['为c.txt查找文本文件。','a.txt','c.txt','只列出./c.txt。']),
 t('归档与文件清单核对','先看归档包含什么，再考虑恢复。',[
 '归档把一组路径组织到文件中，压缩只是另一个维度。归档生成成功不代表内容范围正确，需要列出清单并核对是否带入无关资料。',
 '本例只归档自己创建的notes.txt，再查看清单，不向未知目录解包。恢复到已有目录前应检查路径、覆盖规则和备份。',
 '先核对成员，再把恢复放到另一个空目录做实验。压缩文件也可能来自不可信来源，不应因为扩展名熟悉就直接执行其中脚本。'
 ],shell('printf "note\\n" > notes.txt\ntar -cf study.tar notes.txt\ntar -tf study.tar'),'归档清单只包含notes.txt。',[['tar','组织并检查归档。'],['-t','列出成员。'],['恢复边界','解包前核对路径和覆盖范围。']],['归档生成成功就证明范围一定正确吗？','不能证明','已经证明','只要文件大就证明','还应核对成员与恢复结果。'],['把成员改为review.txt。','notes.txt','review.txt','归档只包含review.txt。'],['修复归档命令指定了缺失文件。','study.tar notes.txt','study.tar missing.txt'],['为project.txt制作明确归档。','notes.txt','project.txt','归档清单可解释且范围清楚。']),
 t('综合：可解释的日志统计','组合引用、筛选、排序与计数。',[
 '脚本应让处理范围、成功条件和产物都清楚。本例从自己的教学日志里选择完成记录，再按课程统计，不依赖外部系统或真实学生隐私。',
 '每个管道阶段都能独立查看，先过滤再取字段，排序后uniq计数。若格式变化，应先调整解析约定，不能用一串命令硬猜所有日志格式。',
 '独立题换数据并测试空结果，记录每步中间值。Shell脚本能提高整理效率，但不等于统计定义正确，也不能单靠行数评价学习能力。'
 ],shell('printf "done Java\\nplan Rust\\ndone Java\\ndone Python\\n" > logs.txt\ngrep "^done " logs.txt | cut -d " " -f 2 | sort | uniq -c'),'Java完成2条，Python完成1条。',[['sort','让同类项相邻。'],['uniq','对相邻重复项统计。'],['统计口径','只对约定完成记录计数。']],['uniq前不排序就一定汇总所有同类项吗？','不一定，只处理相邻项','一定','只要是文字就一定','管道各阶段的前提需要明确。'],['把计划Rust也改为完成。','plan Rust','done Rust','另外出现Rust1条。'],['修复筛选的是计划记录。','grep "^done "','grep "^plan "'],['将Python完成改为Rust完成。','done Python','done Rust','Java2条、Rust1条。'])
 ]]
],{category:'工程工具',prerequisiteIds:[]});
const docker=s('docker','Docker','理解镜像、容器、端口、卷与Compose，完成可检查的本机服务实验。','lesson.sh','先学Linux与Shell。安装Docker Engine或启用WSL2集成的Docker Desktop，确认docker version与docker compose version正常。在Linux或WSL2的Bash执行，使用Linux容器；镜像首次拉取需要网络。示例只管理自己新建的容器、卷和网络。','https://docs.docker.com/get-started/',[
 ['镜像与运行',[
 t('镜像与容器生命周期','区分程序模板和一次实际运行。',[
 '镜像提供文件与启动配置，容器是根据镜像建立的一次运行实例。同一镜像可以启动多个容器，它们不等于同一个进程或天然共享同一份可写资料。',
 '本例启动Python容器计算5，结束后由--rm清理这次容器。镜像仍可复用，容器退出也不意味着原镜像被删除。',
 '先核对实际输出和退出状态，再查看镜像与容器清单。容器隔离有明确边界，不是让任意不可信代码都绝对安全的万能承诺。'
 ],'docker run --rm python:3.13-slim python -c "print(2+3)"\n','输出5，当前练习容器执行后退出。',[['docker','与容器引擎交互。'],['镜像','可复用的运行模板。'],['容器','一次隔离运行实例。']],['容器退出一定删除原镜像吗？','不会','一定','只要用了rm就一定','容器生命周期与镜像保留不同。'],['计算2加4。','2+3','2+4','输出6。'],['修复计算式与目标不符。','2+3','2+30'],['独立计算5加7。','2+3','5+7','输出12。']),
 t('标签、摘要与可复现版本','明白一个名称可能随时间变化。',[
 '镜像标签是便捷名称，不一定永远指向同一内容。需要严格复现时，还应记录实际摘要和运行环境，不能只写一个latest就认为多年后完全相同。',
 '本例拉取指定系列的Python镜像并查看实际镜像id。id由真实内容决定，教材不会编一个固定值让所有机器照着匹配。',
 '先确认来源与标签，再记录摘要。版本更新、补丁与兼容测试都需要计划，固定版本不等于可以永久忽略维护。'
 ],'docker pull python:3.13-slim\ndocker image inspect python:3.13-slim --format "{{.Id}}"\n','得到本机实际拉取的镜像id，不要求固定摘要文字。',[['docker','获取并检查明确镜像。'],['标签','可变化的便捷名称。'],['摘要','标识实际内容的依据。']],['同一标签永远代表完全相同内容吗？','不一定','一定','只要没有数字就一定','复现需要记录实际内容标识。'],['改为检查3.14系列镜像。','3.13-slim','3.14-slim','记录对应真实镜像id。'],['修复inspect使用了未拉取的拼错标签。','inspect python:3.13-slim','inspect python:3.13-silm'],['检查3.12系列并记录差异。','3.13-slim','3.12-slim','能说明标签与实际内容的关系。']),
 t('端口映射与实际HTTP请求','明确容器内端口与本机入口。',[
 '容器服务监听的端口和宿主机暴露的端口不同。映射时还要决定绑定地址，本机实验只绑定回环地址，避免无意把练习服务开放给外部网络。',
 '本例分配随机宿主端口，实际curl请求成功后才结束，并在退出时关闭自己创建的容器。启动成功与请求成功是不同证据。',
 '检查docker port给出的真实端口，再观察响应。网络失败要核对服务状态和地址，而不是随意停止其他占用端口的用户程序。'
 ],String.raw`set -eu
cid=$(docker run --rm -d -p 127.0.0.1::80 nginx:stable-alpine)
trap 'docker stop "$cid" >/dev/null' EXIT
port=$(docker port "$cid" 80/tcp | sed 's/.*://')
curl --retry 10 --retry-connrefused --retry-delay 1 "http://127.0.0.1:$port/"
`,'从回环映射端口读到Nginx真实HTTP内容。',[['docker','建立并查询端口映射。'],['回环地址','仅允许本机直接访问的绑定。'],['curl','实际检验HTTP链路。']],['容器启动成功就证明客户端已读取正文吗？','不能证明','已经证明','只要端口是80就证明','服务、映射和请求需分别验证。'],['用IPv4显式请求。','curl --retry 10','curl -4 --retry 10','仍取得实际HTTP内容。'],['修复容器端口写错。','127.0.0.1::80','127.0.0.1::81'],['在请求中增加响应头观察。','curl --retry 10','curl -i --retry 10','同时看到状态头与正文。'])
 ]],
 ['存储与构建',[
 t('卷与跨容器资料','让数据生命周期独立于一次进程。',[
 '容器的可写层与独立卷生命周期不同，资料需要长期保留时不能只依赖某个临时容器。卷也不自动等于备份，丢失与恢复仍需设计。',
 '本例建立一个新卷，第一容器写入，第二容器读取，最后只清理这个新卷。没有挂载任何已有用户目录或业务卷。',
 '先确认两个容器读写的是同一个卷，再观察容器结束后资料是否仍可读。清理前检查标识与范围，不能使用全局prune替代明确管理。'
 ],String.raw`set -eu
volume=$(docker volume create)
trap 'docker volume rm "$volume" >/dev/null' EXIT
docker run --rm --mount "type=volume,src=$volume,dst=/data" alpine:3 sh -c 'printf "study note\n" > /data/note.txt'
docker run --rm --mount "type=volume,src=$volume,dst=/data,readonly" alpine:3 cat /data/note.txt
`,'第二个容器读到study note。',[['docker','管理本次创建的卷。'],['volume','独立于容器可写层的数据。'],['只读挂载','限制读取容器的修改能力。']],['有卷就等于已经完成备份吗？','不等于','等于','只要卷名很长就等于','持久化和可恢复备份不同。'],['把笔记内容改为review note。','study note','review note','第二个容器读到review note。'],['修复读取路径与写入文件不一致。','cat /data/note.txt','cat /data/missing.txt'],['用project note验证跨容器读取。','study note','project note','读取到project note。']),
 t('Dockerfile与构建上下文','只把需要的文件放进镜像。',[
 'Dockerfile描述镜像构建步骤，构建上下文决定COPY能够读取哪些文件。上下文不是越大越好，密钥、缓存和无关资料不应跟着作品一起进入镜像。',
 '本例在自己的临时目录建立一个Python文件和Dockerfile，再构建并运行。WORKDIR明确相对路径基础，CMD描述默认启动命令。',
 '先检查本次目录内容，再构建和运行实际产物。构建成功不等于服务已经可用，仍需执行、状态与请求检查。'
 ],String.raw`set -eu
work=$(mktemp -d)
cd "$work"
printf 'print("study ready")\n' > app.py
cat > Dockerfile <<'END'
FROM python:3.13-slim
WORKDIR /app
COPY app.py .
CMD ["python","app.py"]
END
image=$(docker build -q .)
docker run --rm "$image"
`,'构建的镜像运行后输出study ready。',[['docker','构建并运行实际产物。'],['COPY','只复制上下文中的明确文件。'],['CMD','镜像默认启动约定。']],['构建成功等于程序已经运行正确吗？','不等于','等于','只要镜像很小就等于','构建与运行验证需要分别完成。'],['把程序输出改为review ready。','study ready','review ready','实际镜像输出review ready。'],['修复COPY文件名拼错。','COPY app.py .','COPY missing.py .'],['构建project ready版本。','study ready','project ready','能运行并核对新镜像结果。']),
 t('非root与只读运行','给进程任务真正需要的能力。',[
 '容器内权限仍然重要，不应因为有隔离就把所有进程都当管理员运行。按任务选择用户、只读文件系统和能力限制，可以减少不必要的访问面。',
 '本例以uid1000运行一个只读Python进程并输出自身uid。它不代表所有应用加几个参数就自动安全，目录权限与运行需求还要逐项验证。',
 '测试真实应用能否写临时资料和读取配置，再给必要位置明确存储。不要为了让报错消失直接启用特权容器或挂载宿主根目录。'
 ],'docker run --rm --user 1000:1000 --read-only python:3.13-slim python -c "import os; print(os.getuid())"\n','Linux容器中进程uid为1000。',[['docker','指定本次运行权限。'],['--user','明确进程用户身份。'],['--read-only','限制容器根文件系统写入。']],['权限报错应该直接改成privileged吗？','不应，先确认实际需要','应该','只要是学习项目就应该','最小权限需要依据任务设计。'],['使用uid2000运行。','1000:1000','2000:2000','进程uid为2000。'],['修复误用root用户。','1000:1000','0:0'],['独立验证uid3000。','1000:1000','3000:3000','进程uid为3000。'])
 ]],
 ['观测与应用组合',[
 t('资源限制与可解释输出','把实验负载限定在合理范围。',[
 '容器不会自动知道一项课程实验应该用多少CPU和内存。限制有助于控制影响，但过低限制也可能让正常程序因资源不足失败。',
 '本例限制内存与CPU后运行一个很小的计算。它只验证这项小任务能够完成，不把一次结果当作性能基准或并发容量证明。',
 '实际项目要测量峰值、持续负载和失败行为，再设置上限。不要把资源错误误判成学生代码逻辑错误，也不应无边界增加配额掩盖问题。'
 ],'docker run --rm --memory=128m --cpus=0.5 python:3.13-slim python -c "print(sum([10,20]))"\n','在约定资源范围内输出30。',[['docker','安排受限运行。'],['资源限制','控制CPU与内存等范围。'],['性能测量','需要明确负载而非一次输出。']],['一个小计算成功就证明能承受千人并发吗？','不能','能','只要CPU限制大于0就能','容量需要独立负载测试。'],['计算10、20、30的总量。','[10,20]','[10,20,30]','输出60。'],['修复计算数据误写。','[10,20]','[10,200]'],['独立计算5与15。','[10,20]','[5,15]','输出20。']),
 t('Compose与健康检查','把服务配置和真正就绪区分开。',[
 'Compose用文件描述服务关系与运行配置，便于重复建立实验。容器进程存在不代表接口已经就绪，健康检查应验证真正需要的能力。',
 '本例在新目录生成单服务配置，使用标准库HTTP服务与实际健康检查。项目名随机且只清理本次项目，不停止其他已运行服务。',
 '核对端口、状态和日志，再解释启动过程。真实多服务还需权限、备份、网络与升级策略，不把一个compose文件叫作完整生产平台。'
 ],String.raw`set -eu
work=$(mktemp -d)
cd "$work"
project="study-$$-$RANDOM"
cat > compose.yaml <<'END'
services:
  web:
    image: python:3.13-slim
    working_dir: /tmp
    command: ["python","-m","http.server","8000"]
    ports: ["127.0.0.1:8087:8000"]
    healthcheck:
      test: ["CMD","python","-c","import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000')"]
      interval: 2s
      timeout: 2s
      retries: 10
END
trap 'docker compose -p "$project" down >/dev/null' EXIT
docker compose -p "$project" up -d --wait --wait-timeout 60
docker compose -p "$project" ps
`,'本次web服务达到健康状态；端口冲突或服务失败会明确报错。',[['docker','创建并检查约定项目。'],['健康检查','验证服务就绪而非仅进程存在。'],['Compose','声明服务配置关系。']],['容器进程存在就代表接口已经健康吗？','不代表','代表','只要服务叫web就代表','应检查真正需要的服务能力。'],['将宿主入口改为8088。','8087:8000','8088:8000','在8088提供本机入口。'],['修复健康检查访问错误端口。','127.0.0.1:8000','127.0.0.1:9999'],['为8089入口验证相同项目。','8087:8000','8089:8000','项目入口与容器端口关系可解释。']),
 t('综合：日志、退出码与交付证据','把实际结果留作可核对记录。',[
 '容器实验应留下命令、镜像标识、运行结果与失败原因，而不是只有一张启动截图。日志帮助解释行为，退出码说明本次进程如何结束。',
 '本例让一个短进程先输出任务结果，再正常退出。仅输出成功文字仍不证明真实数据已保存，应用级验证需要继续检查对应服务与存储。',
 '独立题换输入并保留失败对照，说明资源和权限范围。完成课程后再把镜像、配置、运行与验证步骤整理为自己的可复现作品。'
 ],'docker run --rm python:3.13-slim python -c "total=sum([25,15]); print(\'completed minutes:\',total)"\n','输出completed minutes: 40并正常退出。',[['docker','实际运行并观察进程。'],['退出码','本次进程的结束状态。'],['交付证据','命令、版本与真实结果。']],['打印成功文字就证明数据已经永久保存吗？','不能证明','已经证明','只要用了Docker就证明','输出、业务完成与持久化应分别核对。'],['统计30与15分钟。','[25,15]','[30,15]','输出completed minutes: 45。'],['修复输入误写导致错误总量。','[25,15]','[25,150]'],['独立统计10与20分钟。','[25,15]','[10,20]','输出completed minutes: 30。'])
 ]]
],{category:'工程工具',prerequisiteIds:['linux']});
export const engineeringCourses=[git,linux,docker];
