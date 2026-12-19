import {textbookTopic as t} from './course-authoring.js';
import {releasePractice} from './course-release-practice.js';

export const engineeringCore = {
 git: [['交付前的团队检查', [t(
  ['Git · git diff','https://git-scm.com/docs/git-diff'],
  '提交前检查空白和冲突残留','用 git diff --check 找到一项有问题的文字改动。',[
   '合并时可能留下冲突标记，文档也可能带上多余空白。提交前可让 Git 检查这些容易漏看的问题。',
   '例题在独立仓库给一行添加空格，再检查暂存区。检查失败用退出码识别，不依赖 Git 的提示语言。',
   '这个检查只覆盖部分常见格式问题。实质性修改仍要读差异并运行项目测试。'
  ],'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\nprintf "ready \\n" > notes.txt\ngit add notes.txt\nif git diff --cached --check >/dev/null 2>&1; then printf "clean\\n"; else printf "needs review\\n"; fi\nprintf "ready\\n" > notes.txt\ngit add notes.txt\nif git diff --cached --check >/dev/null 2>&1; then printf "clean\\n"; else printf "needs review\\n"; fi','needs review\nclean',
  [['--check','检查冲突标记或异常空白。'],['--cached','检查准备提交的暂存区。'],['退出码','判断检查通过还是需要修正。']],
  ['想检查下一次提交会放进去的内容，应该检查哪里？','暂存区','只检查终端目录名','远程仓库中所有历史','暂存区就是即将提交的快照。'],
  ['把第一行的多余空格删掉，确认两次均通过。','"ready \\n"','"ready\\n"','clean\nclean'],
  ['修复只检查工作区变化、漏掉暂存区的写法。','--cached --check','--check'],
  ['在临时仓库把新增项目文件先暂存再检查，成功打印 ready。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\nprintf "hello\\n" > README.md\ngit add README.md\ngit diff --cached --check\nprintf "ready\\n"','ready'],
 )]]],
 linux: [['进程错误与退出清理', [t(
  ['GNU Bash · Job Control Builtins','https://www.gnu.org/software/bash/manual/html_node/Job-Control-Builtins.html'],
  '记录应用日志，并保留正确的失败状态','同时读取数据输出与诊断输出，避免状态被后续命令覆盖。',[
   '应用通常把结果写入 stdout，把诊断写入 stderr。分开保存后，上游程序可以读取数据，下游人员也能查看错误。',
   '命令结束后要立即保存退出状态。例题执行一个返回 4 的子命令，把两个流各写一份文件。',
   '不能靠看到一条消息猜测成功。交付脚本应记录各阶段结果，并按业务约定向调用方返回明确状态。'
  ],'set -eu\nfolder=$(mktemp -d)\ntrap \'rm -f -- "$folder/out" "$folder/err"; rmdir -- "$folder"\' EXIT\nstatus=0\n(printf "records\\n"; printf "invalid row\\n" >&2; exit 4) >"$folder/out" 2>"$folder/err" || status=$?\ncat "$folder/out" "$folder/err"\nprintf "%s\\n" "$status"','records\ninvalid row\n4',
  [['stdout','正常输出的数据流。'],['stderr','通常记录诊断和提示。'],['$?','当前 shell 最近执行的命令状态。']],
  ['为什么不能稍后再直接打印 $?？','后面的 cat 等命令会覆盖这个值','因为 $? 会一直记住第一次状态','因为所有失败状态都相同','需要立即保留目标命令的状态。'],
  ['把失败码改成 7。','exit 4','exit 7','records\ninvalid row\n7'],
  ['修复失败时写死状态 0 的做法。','status=$?','status=0'],
  ['捕获一个返回 2 的子命令，在继续打印 ready 前先打印错误码。','status=0\n(exit 2) || status=$?\nprintf "%s\\n" "$status" ready','2\nready'],
 )]]],
 docker: [['可重复部署和独立测试', [t(
  ['Docker · Compose profiles','https://docs.docker.com/compose/how-tos/profiles/'],
  '让测试服务仅在选中时启动','为辅助检查服务设置 profile，核对普通启动只列出必需服务。',[
   '应用通常包含常驻服务和偶尔运行的检查程序。如果把所有检查都默认启动，运行环境会变复杂。',
   'Compose 的 profiles 可以把服务放进按需分组。本例用 echo 代表两项工作。web 默认启用，check 加入 verify，启用该分组后才会列入生效配置。',
   '验收先读实际生效配置。服务被显式指定运行时也可以启用它，项目文档应写明直接运行和启用分组的区别。'
  ],'services:\n  web:\n    image: busybox:1.36.1\n    command: ["echo", "web"]\n  check:\n    image: busybox:1.36.1\n    command: ["echo", "verified"]\n    profiles: ["verify"]','默认只列 web，启用 verify 后列出 check 和 web。',
  [['profiles','将按需服务加入命名分组。'],['--profile','为当前 Compose 命令启用分组。'],['config --services','列出该配置生效的服务。']],
  ['想让辅助检查启动而默认服务继续启用，应该怎样操作？','用 --profile verify 启用这个分组','必须删除默认服务','修改镜像内容','启用分组会保留普通服务。'],
  ['把分组命名为 review，再按新名字核对。','["verify"]','["review"]','默认只出现 web，启用 review 后两项都出现。'],
  ['修复测试服务错误地总是跟随默认配置出现的问题。','    profiles: ["verify"]',''],
  ['为一个一次性 converter 服务设置 import 分组，验证未启用时只看到 app。','services:\n  app:\n    image: busybox:1.36.1\n    command: ["echo", "app"]\n  converter:\n    image: busybox:1.36.1\n    command: ["echo", "imported"]\n    profiles: ["import"]','默认只列 app，启用 import 后两项都出现。'],
 )]]],
 algorithms: [['有环与边界条件的算法验收', [t(
  ['Python · heapq','https://docs.python.org/3/library/heapq.html'],
  '从两条已排序记录流合并出一份日报','按优先级逐项读出日志，完整覆盖单边为空的情况。',[
   '已经排好序的输入可以逐项合并。只需比较每个输入当前的第一项，把较小的一项放到结果中。',
   'heapq.merge 接收各路有序数据，并按需给出结果。例题用元组的第一个元素作为时间，将两份日志整理为一条时间线。',
   '输入本身必须已排序。两条记录同一时刻时，提前约定是保持来源顺序还是用第二个键打破并列。'
  ],'from heapq import merge\nmorning = [(1,"read"),(4,"check")]\nlab = [(2,"code"),(5,"review")]\nprint([title for _,title in merge(morning,lab,key=lambda row: row[0])])\nprint(list(merge([],[(3,"single")],key=lambda row: row[0])))',"['read', 'code', 'check', 'review']\n[(3, 'single')]",
  [['merge','按排序规则逐项合并已有序输入。'],['key','指定比较记录时看的字段。'],['有序流','每路内部均已按约定比较规则排列。']],
  ['输入之一为空时，该返回什么？','另一份完整记录','空列表','最后一项','另一份记录仍能全部被读到。'],
  ['让 check 排到所有记录之后。','(4,"check")','(6,"check")',"['read', 'code', 'review', 'check']\n[(3, 'single')]"],
  ['修复只连接两份列表、没有交错合并。','merge(morning,lab,key=lambda row: row[0])','(morning + lab)'],
  ['合并三份小的有序列表，其中一份为空。','from heapq import merge\nprint(list(merge([1,4],[],[2,3])))','[1, 2, 3, 4]'],
 )]]],
 'software-testing': [['从输入范围验证规则', [t(
  ['Python · unittest subtests','https://docs.python.org/3/library/unittest.html#distinguishing-test-iterations-using-subtests'],
  '用整组输入验证格式转换能往返','对一组确定的边界值检查编码后再解码，检测单个示例容易漏掉的错误。',[
   '有两种相互对应的转换时，可以检查把数据转来再转回，是否拿回同一个值。这个条件能用于一整组输入。',
   '例题用 JSON 编码字符串，再解码成原样，尝试空串、引号、中文和换行。每个子测试都带有可定位的输入。',
   '往返成功只说明两次转换一致。还需单独检查对外格式，以及不符合约定的输入是否被拒绝。'
  ],'import json\nimport unittest\n\ndef round_trip(text):\n    return json.loads(json.dumps(text, ensure_ascii=False))\n\nclass RoundTrip(unittest.TestCase):\n    def test_samples(self):\n        for sample in ["", "中文", \'"quoted"\', "a\\nb"]:\n            with self.subTest(sample=sample):\n                self.assertEqual(round_trip(sample), sample)\n\nresult = unittest.TestResult()\nRoundTrip("test_samples").run(result)\nprint(result.testsRun, result.wasSuccessful())','1 True',
  [['往返检查','先编码再解码，与原值比较。'],['subTest','给失败输入附带可读参数。'],['边界样本','输入范围内容易漏测的类型和值。']],
  ['为什么要包含带换行的文本？','它可能暴露普通单行案例没发生的换行处理错误','换行一定不合法','可以替代所有其他测试','输入范围应包含真实可能发生的数据。'],
  ['给样本加入首尾有空格的字符串。','"a\\nb"]','"a\\nb", "  note  "]'],
  ['修复解码后只保留第一行的问题。','json.loads(json.dumps(text, ensure_ascii=False))','json.loads(json.dumps(text, ensure_ascii=False)).partition("\\n")[0]'],
  ['检查整数 0、-1、255 在编码与解码之间没有变化。','import json\nvalues = [0,-1,255]\nfor n in values:\n    assert json.loads(json.dumps(n)) == n\nprint("3 checked")','3 checked'],
 )]]],
};
const profiles = engineeringCore.docker[0][1][0];
profiles.sourceFile = 'compose.yaml';
profiles.lab.steps = [
 '把示例保存为 compose.yaml，执行 docker compose config --services，核对默认服务。',
 '运行 docker compose --profile verify config --services，确认工作列表出现 check。',
 '在 Docker 可运行时，执行 docker compose run --rm check。直接点名 check 就能单独运行它，终端应输出 verified。',
 '独立练习使用新目录与 import 分组，比较两次服务清单。',
];

engineeringCore.algorithms[0][1].push(...releasePractice.algorithms);
engineeringCore['software-testing'][0][1].push(...releasePractice['software-testing']);

engineeringCore.algorithms[0][1].push(t(...[
  [
    "MIT 6.006 · Dynamic Programming",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/"
  ],
  "有限预算下选择只用一次的物品",
  "用一维动态规划求最高总价值，理解为什么容量需要倒序更新。",
  [
    "每种练习都有时长和价值，预算有限，每项最多选一次。best[c] 表示在容量 c 内可以取得的最高价值。",
    "处理一件物品时，选择不拿它，或从少掉这件物品重量的旧状态转移。两个方案中保留价值较大的一项。",
    "倒序更新容量能让来源状态仍属于上一轮。正序更新时来源可能刚被本轮修改，相当于同一个物品被拿了多次。"
  ],
  "def choose(items, budget):\n    best = [0] * (budget + 1)\n    for cost, value in items:\n        for c in range(budget, cost - 1, -1):\n            best[c] = max(best[c], best[c-cost] + value)\n    return best[budget]\n\nprint(choose([(2, 4), (3, 5), (4, 6)], 6))\nprint(choose([(2, 4)], 6))",
  "10\n4",
  [
    [
      "best[c]",
      "容量为 c 时能得到的最高价值。"
    ],
    [
      "倒序更新",
      "先处理较大的容量，让本轮读取的较小容量仍是旧值。"
    ],
    [
      "状态转移",
      "用旧的子问题结果计算本轮答案。"
    ]
  ],
  [
    "只有一件价值 4、重量 2 的物品，容量 6 时最多得到多少？",
    "4",
    "12",
    "6",
    "每件物品只能选择一次。"
  ],
  [
    "把第一个例子的预算减为 5。",
    "(4, 6)], 6",
    "(4, 6)], 5",
    "9\n4"
  ],
  [
    "修复让单件物品被重复选择的更新方向。",
    "range(budget, cost - 1, -1)",
    "range(cost, budget + 1)"
  ],
  [
    "分别计算预算 3、7 下，在 (3,5) 和 (4,8) 两项中可取得的最好结果。",
    "def choose(items, budget):\n    best = [0] * (budget + 1)\n    for cost, value in items:\n        for c in range(budget, cost - 1, -1):\n            best[c] = max(best[c], best[c-cost] + value)\n    return best[budget]\nprint(choose([(3, 5), (4, 8)], 3))\nprint(choose([(3, 5), (4, 8)], 7))",
    "5\n13"
  ]
]));
