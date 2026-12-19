import {textbookTopic as t} from './course-authoring.js';

export const toolsCompletion = {
 git: [['协作交接与本地核对',[
  t(['Pro Git · Distributed Git','https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project'],
   '把一条已经验证的提交带到另一条分支','用临时仓库复制单条文档修订，核对其他修订没有一起进入。',[
    '有时只需把一个修订带到发布分支。cherry-pick 会尝试把该提交引入的变化应用到当前分支。',
    '示例先记录第一条提交的编号，再追加第二条内容。回到 main 只复制被选中的提交，第二条变更不会自动过来。',
    '已有改动可能产生冲突。先检查状态并理解变化，再按照团队约定处理。练习只操作刚创建的临时仓库。'
   ],'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\ngit commit --allow-empty -qm start\ngit switch -qc notes\nprintf "ready\\n" > handout.txt\ngit add handout.txt\ngit commit -qm handout\nchosen=$(git rev-parse HEAD)\nprintf "later\\n" > future.txt\ngit add future.txt\ngit commit -qm later\ngit switch -q main\ngit cherry-pick "$chosen" >/dev/null\ncat handout.txt\ntest ! -e future.txt\nprintf "only chosen\\n"','ready\nonly chosen',
   [['cherry-pick','把选中提交的变更引入当前分支。'],['rev-parse HEAD','查看当前提交的编号。'],['git switch','切换当前分支。']],
   ['复制第一条提交后，第二条独立修订会自动过来吗？','不会，只应用选择的提交','一定会复制整条分支','会让 source 分支消失','应检查当前分支的实际文件和历史。'],
   ['把交付文字从 ready 改成 reviewed。','"ready\\n"','"reviewed\\n"','reviewed\nonly chosen'],
   ['修复选择了错误提交的问题。','git cherry-pick "$chosen"','git cherry-pick notes'],
   ['在一次新的临时实验把单项修订复制到 main，然后打印最新提交标题。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\ngit commit --allow-empty -qm start\ngit switch -qc edits\nprintf "checked\\n" > proof.txt\ngit add proof.txt\ngit commit -qm verify\ngit switch -q main\ngit cherry-pick edits >/dev/null\ngit log -1 --format=%s','verify']),
  t(['Git · git blame','https://git-scm.com/docs/git-blame'],
   '用一行的历史找到变更原因','找到最后修改指定一行的提交，再回看提交说明。',[
    '当某个说明看起来奇怪，可以从当前文字找到最后改动那一行的提交，然后阅读当时的完整上下文。',
    'blame 输出每一行对应的提交。-L 可缩小范围。示例只取第二行的提交编号，再用 git show 读取该提交标题。',
    '最后修改人不一定是最初作者。格式化、搬动代码都可能改变结果，继续查看历史才能判断原因。'
   ],'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "title\\nold\\n" > plan.txt\ngit add plan.txt\ngit commit -qm base\nprintf "title\\nnew\\n" > plan.txt\ngit commit -qam revise\nlast=$(git blame -L 2,2 --porcelain plan.txt | head -n 1 | cut -d" " -f1)\ngit show -s --format=%s "$last"','revise',
   [['blame','追踪每行最后一次修改。'],['-L','只查看指定行范围。'],['git show','读取指定提交的内容。']],
   ['查到一个变更编号后，下一步怎么判断修改动机？','阅读提交说明及上下文','仅凭提交作者判断','把原文件直接清空','编号提供历史入口。'],
   ['改查第一行，核对它仍属于 base。','-L 2,2','-L 1,1','base'],
   ['修复误显示当前分支标题，未检查被查询行的问题。','git show -s --format=%s "$last"','git show -s --format=%s HEAD~1'],
   ['用 git log 显示某个文件的两次提交，不依赖全仓库的其他改动。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "a\\n" > notes.txt\ngit add notes.txt\ngit commit -qm first\nprintf "b\\n" > notes.txt\ngit commit -qam second\ngit log --format=%s -- notes.txt','second\nfirst']),
  ]], ['核对提交与工作区的差别',[
  t(['Git · git diff','https://git-scm.com/docs/git-diff'],
   '分别查看还没暂存与已经暂存的改动','让同一文件先进入暂存区再编辑，分别核对两份差异。',[
    'Git 有当前提交、暂存区、工作区三个版本。普通 diff 比较暂存区和工作区，diff --cached 比较提交和暂存区。',
    '例题先提交 base，将 ready 暂存，再把工作区改成 draft。两个命令各自输出新增行，得到不同结果。',
    '提交前先看暂存区，因为这才是马上会提交的版本。确认还有未暂存改动时，要按实际需要决定是否加入本次提交。'
   ],'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "base\\n" > note.txt\ngit add note.txt\ngit commit -qm base\nprintf "ready\\n" > note.txt\ngit add note.txt\nprintf "draft\\n" > note.txt\ngit diff -- note.txt | sed -n "s/^+draft$/draft/p"\ngit diff --cached -- note.txt | sed -n "s/^+ready$/ready/p"','draft\nready',
   [['git diff','查看未暂存的改动。'],['--cached','查看已经准备提交的变化。'],['-- note.txt','将查看范围限定在这一个路径。']],
   ['下一次直接运行 git commit，写入的是哪个内容？','ready','draft','base','git commit 使用暂存区。'],
   ['把工作区文字改为 newer。','draft','newer','newer\nready'],
   ['修复误用普通 diff 去查看已暂存差异的问题。','git diff --cached -- note.txt','git diff -- note.txt'],
   ['在临时仓库暂存一份新文件，展示它确实出现在 git diff --cached 的文件列表。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\nprintf "data\\n" > draft.txt\ngit add draft.txt\ngit diff --cached --name-only','draft.txt']),
  ]]],
 linux: [['文件、路径和筛选',[
  t(['GNU Coreutils · sort','https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html'],
   '按数值而非字符顺序整理统计','使用固定数据验证 10 不会被排在 2 前面。',[
    '许多文本工具默认按字符排序。比较数字时应明确采用数值规则，否则第一位字符常常决定整个顺序。',
    '本例将 10、2、20 各放一行，sort -n 能按数值升序排列。需要从大到小时，再加 -r。',
    '排序前最好确认字段格式一致。首列有名字、第二列才是数字时，要显式指定数字所在字段。'
   ],'printf "%s\\n" 10 2 20 | LC_ALL=C sort -n','2\n10\n20',
   [['sort','重新排列文本行。'],['-n','将排序键当作数值。'],['-r','反转比较后的顺序。']],
   ['按数值排序 10 与 2，哪项在前？','2','10','取决于输入顺序','默认文本顺序和数值顺序有区别。'],
   ['改为降序。','sort -n','sort -nr','20\n10\n2'],
   ['修复丢掉数字排序标记。','sort -n','sort'],
   ['将 A 10、B 3 按第二列数值排序。','printf "%s\\n" "A 10" "B 3" | LC_ALL=C sort -k2,2n','B 3\nA 10']),
  t(['GNU Bash · Conditional Constructs','https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html'],
   '打开文件前检查它是否真的存在','区分普通文件、目录和缺失路径。',[
    '路径存在并不等于可以像普通文件一样读取。文件可能是目录，预期内容也可能还未生成。',
    '用测试表达式 -f 判断普通文件，-d 判断目录。本例只操作新建的临时目录，检查三种不同结果。',
    '变量引用可保护含空格的路径。检查通过后操作仍可能失败，生产脚本要检查实际读写命令结果。'
   ],'set -eu\nfolder=$(mktemp -d)\nprintf "hello\\n" > "$folder/notes.txt"\nfor path in "$folder/notes.txt" "$folder" "$folder/absent"; do\n if [ -f "$path" ]; then printf "file\\n";\n elif [ -d "$path" ]; then printf "directory\\n";\n else printf "missing\\n"; fi\ndone','file\ndirectory\nmissing',
   [['-f','检查是否为普通文件。'],['-d','检查是否为目录。'],['"$path"','保留路径变量的原始边界。']],
   ['想要验证目标是目录，用哪个操作？','-d','-f','-n','-n 只检查文字非空。'],
   ['把第三个测试项改为已存在的 notes.txt。','"$folder/absent"','"$folder/notes.txt"','file\ndirectory\nfile'],
   ['修复把普通文件条件写成了目录条件。','[ -f "$path" ]','[ -d "$path" ]'],
   ['创建名字含空格的文件并用 -f 输出 ready。','set -eu\nfolder=$(mktemp -d)\nprintf "data\\n" > "$folder/my notes.txt"\nif [ -f "$folder/my notes.txt" ]; then printf "ready\\n"; fi','ready']),
  ]], ['逐项核对可交付的文件',[
  t(['GNU Coreutils · comm','https://www.gnu.org/software/coreutils/manual/html_node/comm-invocation.html'],
   '对照两份清单找出缺失文件','排序后比较预期与实际文件名，区分缺失与多余。',[
    '交付之前可以准备一份预期清单，再从实际目录列出文件。各文件名应占一行，方便逐项比较。',
    'comm 要求两份输入按相同顺序排序。例题使用 LC_ALL=C sort 固定排序，再用 comm -23 只保留第一份有而第二份没有的文件。',
    '要找多余文件，可反过来使用 -13。结果应保留原始名称。真实项目应先约定文件名是否允许换行。'
   ],'set -eu\nfolder=$(mktemp -d)\ntrap \'rm -f -- "$folder/expected" "$folder/actual"\' EXIT\nprintf "%s\\n" index.html style.css README.md | LC_ALL=C sort > "$folder/expected"\nprintf "%s\\n" notes.txt style.css index.html | LC_ALL=C sort > "$folder/actual"\nLC_ALL=C comm -23 "$folder/expected" "$folder/actual"','README.md',
   [['comm','比较两份已排序的文本。'],['-23','只输出第一份独有的行。'],['LC_ALL=C','让排序和比较采用一致的区域规则。']],
   ['想找多余项 notes.txt，应使用哪个选项？','-13','-23','-12','-13 只留下第二份独有内容。'],
   ['改成查第二份独有的项。','comm -23','comm -13','notes.txt'],
   ['修复比较方向写反，输出多余文件而不是缺失文件。','comm -23','comm -13'],
   ['比较两个小清单，只打印共同项 code。','comm -12 <(printf "%s\\n" code read) <(printf "%s\\n" code write)','code']),
  ]]],
 docker: [['配置与有限范围验收',[
  t(['Docker · ENTRYPOINT and CMD','https://docs.docker.com/reference/dockerfile/'],
   '分清容器的固定程序和默认参数','保留固定的输出程序，在启动时换入新的参数。',[
    'ENTRYPOINT 可以指定这个镜像通常运行什么程序。CMD 提供默认参数，运行时可以在镜像名后输入新的参数替换。',
    '这个镜像固定执行 echo。默认运行输出 hello，带 review 参数运行输出 review。实验使用 JSON 数组形式，参数边界清晰。',
    '当想改变的是程序本身时，需要另外明确入口。这里固定程序与换参数分别验证。'
   ],'FROM busybox:1.36.1\nENTRYPOINT ["echo"]\nCMD ["hello"]','默认输出 hello，运行 docker run --rm study-entry review 时输出 review。',
   [['ENTRYPOINT','指定容器的入口程序。'],['CMD','在这个例子中提供默认参数。'],['exec 形式','用 JSON 数组把程序和参数分开。']],
   ['docker run 时在镜像名后加 review 会改变什么？','默认参数换成 review','镜像内部的 Dockerfile 被改写','容器变成常驻服务','运行参数取代这里的 CMD。'],
   ['默认消息改为 practice。','["hello"]','["practice"]','默认输出 practice，带 review 仍输出 review。'],
   ['修复没有设置固定入口导致自定义参数被当作程序执行。','ENTRYPOINT ["echo"]\nCMD ["hello"]','CMD ["echo", "hello"]'],
   ['创建一个固定打印程序，默认输出 start，启动时改成 done。','FROM busybox:1.36.1\nENTRYPOINT ["echo"]\nCMD ["start"]','默认输出 start，覆盖参数时输出 done。']),
  t(['Docker · Compose environment','https://docs.docker.com/compose/how-tos/environment-variables/set-environment-variables/'],
   '把环境变量传到容器内部','用 Compose 给容器一个自定义标题，核对进程读到的是运行配置。',[
    '运行环境可以给同一个应用提供不同设置。Compose 的 environment 将字段提供给容器进程。',
    '例题的 MESSAGE 只是一条教学文字，命令用 printenv 读取容器内的变量。改环境值后再运行，输出也应改变。',
    '环境设置文本不要写入真实密钥。练习只需要一条普通标题即可观察配置是否从 Compose 传入。'
   ],'services:\n  lesson:\n    image: busybox:1.36.1\n    environment:\n      MESSAGE: review\n    command: ["printenv", "MESSAGE"]','运行 docker compose run --rm lesson 后输出 review。',
   [['environment','在容器执行时设置环境变量。'],['command','指定服务启动后执行的指令。'],['printenv','读取进程可用的环境变量。']],
   ['改 MESSAGE 后需要重写镜像里的代码吗？','不需要，该值由容器运行配置提供','要重新编辑 BusyBox 源码','只能修改打印命令','镜像与本次运行配置可以分开调整。'],
   ['把 MESSAGE 改成 practice。','MESSAGE: review','MESSAGE: practice','输出 practice。'],
   ['修复变量名称与命令读取名称不一致的问题。','["printenv", "MESSAGE"]','["printenv", "NOTE"]'],
   ['新建 Compose 文件，为 named 服务设置 TITLE 并读取。','services:\n  named:\n    image: busybox:1.36.1\n    environment:\n      TITLE: study\n    command: ["printenv", "TITLE"]','运行 docker compose run --rm named，预期输出 study。']),
  ]], ['定位一次性任务的执行结果',[
  t(['Docker · docker container inspect','https://docs.docker.com/reference/cli/docker/container/inspect/'],
   '用容器退出码判断批处理是否成功','查看运行结束的练习容器，区分已退出和成功退出。',[
    '一次性任务结束后，容器停止是预期行为。是否成功要看进程退出码。',
    '例题让进程以指定状态结束。不要在 run 时使用 --rm，因为下一步仍要 inspect 该容器。检查完成后删除本课创建的记录。',
    '退出码 0 通常表示成功，其他值应结合应用文档及日志解释。完成与成功是两个信息。'
   ],'set -eu\ncontainer=$(docker create busybox:1.36.1 sh -c "exit 7")\ntrap \'docker rm "$container" >/dev/null\' EXIT\ndocker start -a "$container" || true\ndocker inspect --format "{{.State.Status}} {{.State.ExitCode}}" "$container"','exited 7',
   [['docker create','创建容器但暂不运行。'],['docker start -a','运行并等待当前容器结束。'],['State.ExitCode','容器主要进程退出时的状态码。']],
   ['看到 exited 能直接断定任务成功吗？','还需要看退出码','可以，完成就是成功','不能，必须检查容器的名字','状态和退出码分别回答两个问题。'],
   ['让进程正常结束。','exit 7','exit 0','exited 0'],
   ['修复只看容器状态、遗漏退出码的问题。','{{.State.Status}} {{.State.ExitCode}}','{{.State.Status}}'],
   ['让另一个专用练习容器以 3 结束，读取退出码并清理。','set -eu\ncontainer=$(docker create busybox:1.36.1 sh -c "exit 3")\ntrap \'docker rm "$container" >/dev/null\' EXIT\ndocker start -a "$container" || true\ndocker inspect --format "{{.State.ExitCode}}" "$container"','3']),
  ]]],
 'software-testing': [['从测试失败定位需求',[
  t(['Python · unittest','https://docs.python.org/3/library/unittest.html'],
   '用同一个规则检查多种输入','用 subTest 给常见与边界输入留出独立反馈。',[
    '同一个计算规则可能有多个边界，逐项比较能让测试报告指出哪一项出错。本例的时长规则允许 0，拒绝负数。',
    '在循环里给每项使用 subTest。条件不符时记录该项，继续检查其他数据，避免修一个问题后才看到另一个。',
    '这些用例源自业务约定。添加正数成功、零值成功和负数失败，才能检查边界含不含等号。'
   ],'import unittest\n\ndef allowed(minutes):\n    return minutes >= 0\n\nclass Minutes(unittest.TestCase):\n    def test_contract(self):\n        for value, expected in [(3, True), (0, True), (-1, False)]:\n            with self.subTest(value=value):\n                self.assertEqual(allowed(value), expected)\n\nresult = unittest.TestResult()\nMinutes("test_contract").run(result)\nprint(result.testsRun, len(result.failures))','1 0',
   [['subTest','给循环内各用例加上独立参数标签。'],['assertEqual','比较实际与预期的值。'],['failures','查看断言失败记录。']],
   ['只测 3 和 -1，能确认零被接收吗？','不能，要直接测试 0','能，正负覆盖了所有情况','测试框架会自动补 0','边界应有自己的输入和预期。'],
   ['把有效的 3 换成 5。','(3, True)','(5, True)'],
   ['修复不接受零的判断。','minutes >= 0','minutes > 0'],
   ['为必须超过 10 的规则测试 9、10、11。','import unittest\nclass Minimum(unittest.TestCase):\n    def test_values(self):\n        for n, expected in [(9, False), (10, False), (11, True)]:\n            with self.subTest(n=n):\n                self.assertEqual(n > 10, expected)\nresult = unittest.TestResult()\nMinimum("test_values").run(result)\nprint(result.wasSuccessful())','True']),
  t(['Python · TestLoader','https://docs.python.org/3/library/unittest.html#unittest.TestLoader'],
   '验收时发现没有运行到应有的测试','统计测试套件中真正发现的用例数，避免把空套件当作通过。',[
    '测试通过前先确认测试确实被执行。命名不符合发现约定时，可能得到零个测试。',
    '默认加载器会找 test 开头的方法。示例定义两个这样的测试，并核对实际运行数量和成功状态。',
    '持续集成里可记录预期的测试入口及实际用例数。修改文件或类名后，先确认发现机制仍能找到预期检查。'
   ],'import unittest\nclass Report(unittest.TestCase):\n    def test_first(self): self.assertEqual(2 + 3, 5)\n    def test_second(self): self.assertTrue("study".startswith("s"))\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(Report)\nresult = unittest.TestResult()\nsuite.run(result)\nprint(result.testsRun, result.wasSuccessful())','2 True',
   [['TestLoader','按照约定发现测试。'],['testsRun','记录实际执行的测试方法数。'],['wasSuccessful','检查执行结果有没有失败或报错。']],
   ['显示 0 True 时，能交付测试结果吗？','应先查为什么没有找到任何用例','可以，0 表示所有用例通过','必须把预期改成 0','空套件无法证明应有的行为已经验证。'],
   ['在类里加第三个测试，核对测试数量也增加。','    def test_second(self): self.assertTrue("study".startswith("s"))','    def test_second(self): self.assertTrue("study".startswith("s"))\n    def test_third(self): self.assertEqual(len("ok"), 2)','3 True'],
   ['修复用例命名导致只发现一项的问题。','def test_second','def check_second'],
   ['为一个类定义一个测试方法和一个辅助方法，核对默认加载器只找到一项。','import unittest\nclass Demo(unittest.TestCase):\n    def helper(self): return 10\n    def test_helper(self): self.assertEqual(self.helper(), 10)\nprint(unittest.defaultTestLoader.loadTestsFromTestCase(Demo).countTestCases())','1']),
  ]]],
};
const [entrypoint, environment] = toolsCompletion.docker[0][1];
entrypoint.sourceFile = 'Dockerfile';
entrypoint.lab.steps[0] = '将示例保存为 Dockerfile，运行 docker build -t study-entry .，再执行 docker run --rm study-entry 和 docker run --rm study-entry review。';
environment.sourceFile = 'compose.yaml';
environment.lab.steps[0] = '在独立目录保存 compose.yaml，再运行 docker compose run --rm lesson。';
const health = t(['Docker · Compose healthcheck','https://docs.docker.com/reference/compose-file/services/#healthcheck'],
 '为启动后的服务检查业务是否就绪','定义一个读得到网页才成功的容器健康检查。',[
  '启动进程和具备服务能力可能发生在不同时间。健康检查应该观察实际业务能力，比如能否对本机端口取得预期网页。',
  '容器里运行 healthcheck。示例用 wget 读取同一容器的 8080 端口，程序启动并提供页面后状态变为 healthy。',
  '排查时先区分检查命令写错和应用真的无法提供服务。查看日志及最近检查输出，可判断是端口错误、未启动或响应失败。'
 ],'services:\n  web:\n    image: busybox:1.36.1\n    command: ["sh", "-c", "mkdir -p /www && echo ready > /www/index.html && exec httpd -f -p 8080 -h /www"]\n    healthcheck:\n      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:8080"]\n      interval: 2s\n      timeout: 1s\n      retries: 3','网页开始响应后，健康状态为 healthy。',
 [['healthcheck','定义验证容器当前工作状态的命令。'],['interval','设置连续检查的间隔。'],['retries','设置确认失败所需的连续次数。']],
 ['健康检查用错端口时，即便网页服务正常会怎样？','检查仍会失败，要核对使用的地址','健康状态自动成功','容器会自动更新端口','检查只知道自己的结果。'],
 ['把程序监听和检查端口都改成 8082。','8080','8082','服务在 8082 响应后，健康状态为 healthy。'],
 ['修复健康检查指向未监听端口。','127.0.0.1:8080','127.0.0.1:8082'],
 ['为一次性健康探针指定 shell 命令，检查指定目录中的文件是否存在。','services:\n  worker:\n    image: busybox:1.36.1\n    command: ["sh", "-c", "touch /tmp/ready && sleep 120"]\n    healthcheck:\n      test: ["CMD", "test", "-f", "/tmp/ready"]\n      interval: 2s\n      timeout: 1s\n      retries: 3','准备标记存在后，worker 状态为 healthy。'],
);
health.sourceFile = 'compose.yaml';
health.lab.steps = [
 '在独立目录保存 compose.yaml，运行 docker compose -p study-health up -d，再多次执行 docker compose -p study-health ps。',
 '查看 healthy 后，将检查改成未监听端口并重新执行 up -d，等待状态变成 unhealthy。',
 '在另一处练习目录运行自己的文件探针。实验结束对每个启动过的练习项目执行对应的 docker compose down。',
];
toolsCompletion.docker[1][1].push(health);
