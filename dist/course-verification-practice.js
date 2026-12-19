import {textbookTopic as t} from './course-authoring.js';

export const verificationPractice={
 mongodb:[['查询范围与性能验收',[
  t(['MongoDB · 执行计划','https://www.mongodb.com/docs/manual/reference/explain-results/'],
   '让执行计划说明查询读了多少条记录','对照返回条数和检查过的文档条数。',[
    '查询返回一条结果，只能说明找到了一条。数据库可能逐条检查整个集合，也可能通过索引直接找到目标。',
    '本课用 15 条带唯一编号的记录做对照。先用 $natural 强制集合扫描，再明确指定编号索引。两次查询条件保持相同，才能比较扫描工作量。',
    '读 executionStats 时先看 nReturned，再看 totalDocsExamined。示例用 hint 控制对照条件，真实查询可以先查看优化器实际选择的计划。'
   ],'const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nconst notes = lab.notes;\nnotes.insertMany(Array.from({length: 15}, (_, id) => ({id, title: "lesson " + id})));\nnotes.createIndex({id: 1});\nconst filter = {id: 4};\nconst scan = notes.find(filter).hint({$natural: 1}).explain("executionStats").executionStats;\nconst indexed = notes.find(filter).hint({id: 1}).explain("executionStats").executionStats;\nprint(scan.totalDocsExamined + " " + indexed.totalDocsExamined + " " + indexed.nReturned);','15 1 1',
   [['explain','查看指定查询如何执行。'],['totalDocsExamined','执行时检查过的文档条数。'],['nReturned','查询返回的条数。']],
   ['两次都返回 1 条，为什么索引仍可能有用？','检查的文档量可以更少','它会额外增加一条结果','它能让每次查询耗时必然相同','返回条数是最终交给用户的结果量，检查文档数是查找过程中付出的工作量。找到同一条书目，可以是逐本扫描，也可以先定位索引；比较执行计划时要分别看这两个数。'],
   ['把测试集合扩大到 25 条。','length: 15','length: 25','25 1 1'],
   ['修正对照组误用了同一个索引。','hint({$natural: 1})','hint({id: 1})'],
   ['为课程编号建立索引，确认查询不存在的编号返回 0 条。','const lab = db.getSiblingDB("study_lab_" + new ObjectId().toHexString());\nlab.courses.insertMany([{code: 1}, {code: 2}]);\nlab.courses.createIndex({code: 1});\nconst stats = lab.courses.find({code: 9}).hint({code: 1}).explain("executionStats").executionStats;\nprint(stats.nReturned);','0']),
 ]]],
 redis:[['多人更新与冲突处理',[
  t(['Redis · Transactions','https://redis.io/docs/latest/develop/using-commands/transactions/'],
   '检测读写之间发生的变化','用 WATCH 避免覆盖别人已经写入的内容。',[
    '如果程序先读取旧值、再根据它写回，就要考虑两步之间其他人可能已改了值。两个命令单独执行成功也会丢失更新。',
    'WATCH 监视键。监视后发生修改时，EXEC 会放弃整个排队事务。示例使用同一连接上的 SET 制造已知变化，便于在一个本地终端看到结果。',
    'WATCH、MULTI 和 EXEC 需要在同一连接使用。事务被取消后，应重新读取最新值再决定是否有限重试，不能继续用之前的旧值。'
   ],'SET course:watch:demo pending\nWATCH course:watch:demo\nSET course:watch:demo reviewed\nMULTI\nSET course:watch:demo confirmed\nEXEC\nGET course:watch:demo','EXEC 返回空结果，GET 返回 reviewed。',
   [['WATCH','监控开始时的键状态。'],['MULTI','开始为事务排队。'],['EXEC','键未改变时执行事务。']],
   ['中途有人改键时，排队的写入会发生吗？','不会，整个事务取消','会，且新值会被覆盖','会，只是 EXEC 输出不同','监视到变化时 EXEC 放弃排队操作。'],
   ['把中途修改后的值改成 checked。','demo reviewed','demo checked','EXEC 返回空结果，GET 返回 checked。'],
   ['修复事务前漏设监视导致覆盖。','WATCH course:watch:demo','PING'],
   ['用独立的键验证没有冲突时事务能成功。','SET course:watch:review open\nWATCH course:watch:review\nMULTI\nSET course:watch:review done\nEXEC\nGET course:watch:review','EXEC 返回成功，GET 返回 done。']),
 ]]],
 matplotlib:[['数据图的阅读与核对',[
  t(['Matplotlib · 注释坐标','https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.annotate.html'],
   '给峰值加一条会跟随数据的说明','把箭头落点绑定在数据坐标，文字用相对偏移放置。',[
    '标注可以让读者直接看到哪一点值得留意。先让箭头指向真实数据，再决定说明文字放在哪里。',
    'xy 是被标注点的数据坐标。xytext 搭配 textcoords="offset points" 时，文字按相对于该点的距离定位，不需要猜另一套数据值。',
    '更换测量数据时，从数据求出峰值的位置。导出图前先检查标注指的是哪一条记录，也检查文字有没有遮住曲线。'
   ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nvalues = [4, 8, 5]\nax.plot(range(1, len(values) + 1), values)\npeak = max(values)\nnote = ax.annotate("peak", xy=(values.index(peak) + 1, peak), xytext=(8, 10), textcoords="offset points", arrowprops={"arrowstyle": "->"})\nprint(note.xy)\nplt.close(fig)','(2, 8)',
   [['annotate','添加文字与可选的箭头。'],['xy','选定要说明的实际数据点。'],['xytext','在指定坐标系中决定文字位置。']],
   ['希望文字离箭头落点始终相差 8 个排版点，应用哪个坐标系？','offset points','另一个日期的坐标','当前图像的数据坐标','先确定箭头指向的数据点，再确定文字相对它偏移多少。offset points 以排版点计量偏移，坐标轴范围改变时仍能保留 8 点间距；用数据坐标加 8 则会随缩放改变视觉距离。'],
   ['把第三天的数值改为 9。','[4, 8, 5]','[4, 8, 9]','(3, 9)'],
   ['修复把横轴日期错成数组下标。','values.index(peak) + 1','values.index(peak)'],
   ['画出 7、2、4 三笔读数，给最低点加标注并打印落点。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nvalues = [7, 2, 4]\nax.plot(range(1, 4), values)\nlow = min(values)\nnote = ax.annotate("low", xy=(values.index(low) + 1, low), xytext=(8, 10), textcoords="offset points", arrowprops={"arrowstyle": "->"})\nprint(note.xy)\nplt.close(fig)','(2, 2)']),
 ]]],
 linux:[['脚本参数与错误提示',[
  t(['GNU Bash · getopts','https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html'],
   '在脚本里读取可选参数和它的值','允许默认输出格式并明确拒绝不支持的参数。',[
    '命令行形如 -f csv 时，-f 是选项，csv 是值。脚本要先识别选项，再把值传给处理数据的部分。',
    'getopts 的规则 f: 表示 f 后要带值。选项内容通过 OPTARG 提供。示例使用 set -- 模拟命令行，这样可以直接在练习环境运行。',
    '在需要接受用户输入的脚本里，把 set -- 这一示例行删掉。参数无效时输出简短提示，使用非零退出码表示这次没有完成。'
   ],'set -- -f csv\nformat=txt\nwhile getopts ":f:" option; do\n    case "$option" in\n        f) format=$OPTARG ;;\n        *) printf "usage: -f FORMAT\\n" >&2; exit 2 ;;\n    esac\ndone\nprintf "%s\\n" "$format"','csv',
   [['getopts','逐个读取短选项。'],['f:','声明 f 必须带值。'],['OPTARG','保存当前选项的值。']],
   ['规则 f: 中 f 后的冒号有什么含义？','这个选项需要一个值','f 是默认值','f 只能放在最后','冒号表示这个选项需要接收一个参数。'],
   ['改用 -f json。','-f csv','-f json','json'],
   ['修复选项值未被读取的问题。','format=$OPTARG','format=txt'],
   ['写一个接受 -n 参数的脚本。模拟传入 -n 5，打印 limit=5。','set -- -n 5\nlimit=3\nwhile getopts ":n:" option; do\n    case "$option" in\n        n) limit=$OPTARG ;;\n        *) printf "usage: -n LIMIT\\n" >&2; exit 2 ;;\n    esac\ndone\nprintf "limit=%s\\n" "$limit"','limit=5']),
 ]]],
 'software-testing':[['依赖调用的验收',[
  t(['Python · unittest.mock','https://docs.python.org/3.13/library/unittest.mock.html'],
   '同时检查返回值和通知的发送次数','验证完成任务时仅通知一次，并核对通知对象。',[
    '函数可能返回正确值，却误发两次通知。需要同时核对主结果，以及应该发生的一次对外调用。',
    '用 Mock 代替实际通知服务，程序照常调用它，测试只读取它记下的参数和次数。assert_called_once_with 可以在一条语句里核对这两个条件。',
    '只检查业务要求的外部行为。内部怎样计算可以重构，只要最终结果和规定的通知行为保持正确。'
   ],'from unittest.mock import Mock\ndef finish(title, notify):\n    notify(title)\n    return "done"\nsend = Mock()\nassert finish("review", send) == "done"\nsend.assert_called_once_with("review")\nprint("checked")','checked',
   [['Mock','记录调用，不真的发送通知。'],['assert_called_once_with','检查调用次数为一且参数吻合。'],['assert','验证主函数的返回结果。']],
   ['收到了相同内容的两次通知，这条断言会通过吗？','不会，它要求恰好一次','会，只要文字相同','会，因为返回值是 done','测试会检查重复发送。'],
   ['改成通知 next，并更新对应断言。','"review"','"next"'],
   ['修复同一份通知被发送两次。','    notify(title)','    notify(title)\n    notify(title)'],
   ['实现保存空标题时返回 False，并确认通知对象完全没有被调用。','from unittest.mock import Mock\ndef save(title, notify):\n    if not title.strip():\n        return False\n    notify(title)\n    return True\nsend = Mock()\nassert save(" ", send) is False\nsend.assert_not_called()\nprint("no call")','no call']),
 ]]],
 git:[['协作冲突与合并检查',[
  t(['Pro Git · 分支与合并','https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging'],
   '合并两个分支对同一行的修改','查看冲突，保留双方需要的内容，并完成一次合并提交。',[
    '两个人改了同一行时，Git 通常无法判断两边哪种写法正确。合并会暂停，冲突文件里会显示当前分支和待合并分支的内容。',
    '这次双方分别给学习清单安排了 morning 和 evening。业务要求两个时段都保留，因此手工把冲突行改成一个包含两者的新值。',
    '处理完用 git add 告诉 Git 此文件已解决，再用 git commit 完成合并。最后检查内容和工作区状态。整个示例在临时仓库执行。'
   ],'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "slot=unset\\n" > plan.txt\ngit add plan.txt\ngit commit -qm base\ngit switch -qc morning\nprintf "slot=morning\\n" > plan.txt\ngit commit -qam morning\ngit switch -q main\nprintf "slot=evening\\n" > plan.txt\ngit commit -qam evening\nif git merge morning > merge.log 2>&1; then exit 1; fi\nrm merge.log\ngrep -qx "<<<<<<< HEAD" plan.txt\nprintf "slot=morning+evening\\n" > plan.txt\ngit add plan.txt\ngit commit -qm "combine both slots"\ntest -z "$(git status --porcelain)"\ncat plan.txt','slot=morning+evening',
   [['git merge','把另一分支的变更合进当前分支。'],['<<<<<<< HEAD','冲突文件开始显示当前分支的一侧。'],['git add','把修复后的文件标为已解决并暂存。']],
   ['解决冲突后，为什么还要 git add？','用最终版本更新暂存区并标记文件已解决','让 Git 再次生成冲突标记','删除这两个分支','修改工作区只改变文件，暂存最终版本才能继续合并。'],
   ['业务希望先显示晚间时段，最后一行配置应怎样改？','slot=morning+evening','slot=evening+morning','slot=evening+morning'],
   ['修正只保留上午、遗漏晚间的解决方式。','slot=morning+evening','slot=morning'],
   ['独立制造同一文件的冲突，将 read 和 code 两个标签合并并验证。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "tag=unset\\n" > label.txt\ngit add label.txt\ngit commit -qm base\ngit switch -qc read-label\nprintf "tag=read\\n" > label.txt\ngit commit -qam read\ngit switch -q main\nprintf "tag=code\\n" > label.txt\ngit commit -qam code\nif git merge read-label >/dev/null 2>&1; then exit 1; fi\ngrep -qx "<<<<<<< HEAD" label.txt\nprintf "tag=read,code\\n" > label.txt\ngit add label.txt\ngit commit -qm "preserve both tags"\ntest -z "$(git status --porcelain)"\ncat label.txt','tag=read,code']),
 ]]],
 docker:[['Compose 服务通信',[
  t(['Docker Compose · 网络','https://docs.docker.com/compose/how-tos/networking/'],
   '用服务名访问同一个项目的另一个容器','运行一个小型 HTTP 服务，并从客户端容器通过服务名访问它。',[
    '一个容器里的 localhost 指它自己。客户端和网页进程分在两个容器时，客户端需要使用对方的名字和容器内端口。',
    'Compose 默认让同项目的服务互相解析名字。这个例子把网页服务叫 web，由 probe 访问 http://web:8080，重试几次等网页启动。',
    '对同项目的容器通信，无需为网页服务发布宿主机端口。运行练习前请切换到单独目录，实验结束可执行 docker compose down。'
   ],'services:\n  web:\n    image: busybox:1.36.1\n    command: ["sh", "-c", "mkdir -p /www && echo READY >/www/index.html && httpd -f -p 8080 -h /www"]\n  probe:\n    image: busybox:1.36.1\n    depends_on: [web]\n    command: ["sh", "-c", "for i in 1 2 3 4 5; do wget -qO- http://web:8080 && exit 0; sleep 1; done; exit 1"]','READY',
   [['web','可作为同一网络中的主机名。'],['8080','网页监听的容器内端口。'],['wget -qO-','把网页响应正文写到终端。']],
   ['probe 要访问 web，应该使用哪个地址？','http://web:8080','http://localhost:8080','http://probe:8080','web 是目标服务名，localhost 和 probe 都指向客户端。'],
   ['将网页返回内容改为 HELLO。','echo READY','echo HELLO','HELLO'],
   ['修复客户端误用自己的 localhost。','http://web:8080','http://localhost:8080'],
   ['把网页服务名称改为 docs、端口改为 8081，从 probe 取回 GUIDE。','services:\n  docs:\n    image: busybox:1.36.1\n    command: ["sh", "-c", "mkdir -p /www && echo GUIDE >/www/index.html && httpd -f -p 8081 -h /www"]\n  probe:\n    image: busybox:1.36.1\n    depends_on: [docs]\n    command: ["sh", "-c", "for i in 1 2 3 4 5; do wget -qO- http://docs:8081 && exit 0; sleep 1; done; exit 1"]','GUIDE']),
 ]]],
};

verificationPractice.redis[0][1][0].lab.steps = [
 '打开专用本地实例的 redis-cli，在同一个窗口逐行执行示例，核对 EXEC 与最后一次 GET。',
 '更换中途写入的值，再观察事务取消之后保留的是哪个值。',
 '用另一个练习键运行没有冲突的事务，对照两次 EXEC 的结果。',
];
const compose = verificationPractice.docker[0][1][0];
compose.sourceFile = 'compose.yaml';
compose.lab.steps = [
 '在独立练习目录保存 compose.yaml，运行 docker compose run --rm probe，等终端输出 READY。',
 '把地址改成 localhost 后再运行，观察退出失败。恢复地址后，重新确认网页可读。',
 '改为 docs 服务和 8081 端口，确认取到 GUIDE，最后运行 docker compose down。',
];
