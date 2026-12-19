export default [
  {
    id: 'G01', stage: 1, title: '把想法缩成能验收的小游戏',
    objective: '写出一个两周内可完成、别人能按步骤验收的小游戏范围。',
    subtitle: '第 1 周 · 约 5 小时：先定义完成，再让 AI 协作。',
    paragraphs: [
      '先选一个动作、一个失败条件和一次重开。课程建议默认用 Godot 2D；如果你已选好引擎，先保留它，不同时学习多套。',
      '验收条件要能照着操作：按什么、看到什么、多久发生。把“手感好”换成可观察的反应。',
      '让 AI 帮你质疑遗漏、解释已有代码；核心规则由你先写，并用实际运行的证据判断修改是否有效。',
      '本课不要求先学完 Java 或 408。阅读约半小时，主要时间用于运行起始项目、裁剪范围和完成一轮验收。'
    ],
    terms: [
      ['范围', '这次承诺交付的边界。例如只做单人躲避，不包含账号、联网或排行榜。'],
      ['验收条件', '别人能重复检查的完成标准。例如碰到障碍后出现失败提示，并且角色停止移动。'],
      ['核心循环', '玩家不断重复的行动与结果。例如观察障碍 → 移动躲避 → 存活时间增加。'],
      ['证据', '支持结论的实际材料。例如录屏中的失败到重开过程，而不是 AI 说代码没问题。']
    ],
    example: '项目：30 秒躲避\n输入：方向键；Enter 开始或重开\n成功：存活满 30 秒显示“完成”\n失败：碰到障碍显示“失败”，停止计时\n重开：Enter 后时间归零、角色回出生点\n不做：联网、商店、关卡编辑器\n验收：启动不移动 → Enter → 主动碰撞 → Enter → 再玩一局',
    exampleNote: '这是待实现的验收规格，不代表项目已经运行。起步 ZIP 只有开始、失败和重开，30 秒成功由你后续补上；先用简单图形。',
    quiz: {question: '哪条最适合作为这周的验收条件？', choices: ['游戏要高级、好玩', '失败后按 Enter，时间归零并能再次操作', '尽量使用最新 AI 工具'], answer: 1, explanation: '第二条说明操作和预期结果，两个人能用同一流程检查。'},
    prerequisites: [],
    ai: '把你写的范围交给 AI，请它只找三个无法验收的句子。你独立改写验收条件，实际运行后记录符合和不符合的项目。',
    deliverable: '一页范围说明、6 条可操作的验收条件、一次启动到重开的录屏或实际测试记录。',
    lab: {
      title: '建立你的 12 周项目',
      steps: [
        '安装 Godot 官方稳定版，课程建议默认 Godot 2D；已有明确引擎选择时不要同时换学另一套。下载本站起始项目 /game-project.zip，解压后用项目管理器导入其中的 project.godot。',
        '先直接运行项目，记下可见按钮、操作方式、开始/失败/重开行为。尚不理解的脚本先列问题，不批量重写。',
        '选一个单屏小游戏方向，写清玩家动作、输赢条件和本期不做的内容；第一版只保留一个核心机制。',
        '把启动、无输入、正常游玩、主动失败、重开、再次失败写成 6 条“操作 → 预期”并逐条实际尝试。',
        '用剩余时间删去一项非必要功能、修正一个与规格不一致的地方，保存截图/录屏和一条未解决问题。'
      ],
      verify: '本地自查：另一位同学能按你的 6 条步骤执行，并得到相同结果。网页只记录作答和自评，不替你运行 Godot。'
    },
    sources: [{title: 'Godot：你的第一个 2D 游戏', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html'}],
    practice: {
      title: '给躲避游戏写一份最小范围', format: 'markdown', validation: 'review',
      description: '补全 30 秒躲避的范围，必须包含动作、输赢、重开、明确不做的内容，以及至少 4 条操作与预期。允许不同设计，按量规逐条自查。',
      starter: '游戏名：\n唯一核心动作：\n成功/失败：\n重开重置：\n本期不做：\n验收步骤：',
      answer: '游戏名：30 秒躲避\n唯一核心动作：方向键移动，避开红色方块\n成功：存活 30 秒；失败：碰到红方块\n重开：Enter 后时间为 0，玩家回中心，清除上局障碍\n不做：联网、背包、装备\n验收：启动时等待；Enter 后开始计时；碰撞后停止计时并显示失败；再次 Enter 后从 0 开始。',
      explanation: '可接受答案可以选别的动作，但必须有可操作的起止和完整的重开状态。此题没有唯一措辞答案。',
      hints: ['先写玩家唯一需要反复做的动作。', '失败后哪些数据不能保留？至少考虑位置、时间和障碍。', '用“按 Enter → 时间为 0”替代“支持重开”这种不够具体的表达。'],
      rubric: ['核心动作只有一项，本期不做的内容至少两项。', '成功、失败、重开都能从具体输入和画面变化判断。', '至少 4 条操作与预期覆盖首局和第二局。']
    },
    check: {
      title: '修正一份无法验收的需求', format: 'markdown', validation: 'review',
      description: '修订下面的错误规格：不要增加系统，改成同学可重复检查的小项目；指出原规格的两个问题。',
      starter: '用 AI 做一个很厉害的游戏。手感必须好。第一版有联网、开放世界、交易和十种武器。死了能重新玩，所有东西都不用明确重置。让 AI 判断完成即可。',
      answer: '问题：范围过大；“手感好/AI 判断完成”没有可重复验收条件。\n修订：单屏躲避，只用方向键移动。碰红块后玩家停止、显示失败。按 Enter 后玩家回 (320,180)，计时归零并清除障碍。第一版不做联网、开放世界、交易和武器。由同学按启动→开始→碰撞→重开→再碰撞流程验收，保留录屏和问题记录。',
      explanation: '修改把模糊承诺变成可观察行为，也让项目规模适合两周。让 AI 审查遗漏可以，验收还需要实际证据。',
      hints: ['圈出无法直接观察的形容词。', '把第一版缩到一个屏幕和一个核心动作。', '给重开列出位置、时间、障碍三个检查项，并让真人执行。'],
      rubric: ['解释至少两项原规格缺陷，并对应修改。', '第一版只有一个核心机制，无联网或开放世界扩张。', '重开有明确重置项，完成判定包含真人实际验证。']
    },
    writing: {
      title: '从头定义一个接物小游戏', format: 'markdown', validation: 'review', starter: '',
      description: '换成“左右移动篮子接 5 个星星，漏掉 3 个失败”的新题，从空白写范围、6 条验收和 AI 分工；不要沿用躲避的输赢。',
      answer: '动作：左右移动篮子接星星。接到 5 个成功，漏掉 3 个失败，结束后停止生成。Enter 开始/重开，得分和漏接归零，篮子回中间，旧星星清空。不做商店和联网。\n验收：启动等待；Enter 后开始；接住一颗得分加 1；第 5 颗显示成功；第 3 次漏接显示失败；两种结局重开后都从 0 开始。\nAI 负责审查遗漏和解释代码；我独立写计分与结局逻辑，用录屏证明两个边界。',
      explanation: '新题练习迁移：先写自己的规则，再决定代码；成功与失败的边界都需要测试。',
      hints: ['先列得分、漏接数和当前是否结束三个状态。', '第 5 次接住和第 3 次漏接是两个关键边界。', '六条验收中保留两条结局测试和一条重开测试。'],
      rubric: ['规则符合接 5 个成功、漏 3 个失败，没有复用躲避计时条件。', '6 条验收覆盖两类结局、结束后停止和重开清空。', 'AI 分工保留独立核心逻辑与实际证据。']
    }
  },
  {
    id: 'G02', stage: 1, title: '看懂场景、节点和第一段脚本',
    objective: '从场景树找到脚本，解释入口、数据和输出，并独立写出一个小计分脚本。',
    subtitle: '第 1 周 · 约 5 小时：先读一小段，再改一小处。',
    paragraphs: [
      '场景由一棵节点树组成，每个节点负责一件事。先找主场景，再找玩家节点和它挂的脚本，沿输入 → 数据 → 画面阅读。',
      'GDScript 用 var 保存变量，用 func 定义函数；冒号后的缩进表示函数包含哪些行，同级代码保持同样缩进。',
      'extends Node 说明脚本基于哪种节点；_ready() 在节点准备好时被调用，print() 把值输出到编辑器。',
      '= 是赋值，+= 是在原值上增加；# 后是给人看的注释。先手算结果，再运行对照，不要一次读完整个项目。'
    ],
    terms: [
      ['节点', '场景中的一个组成部分。例如 Label 节点显示文字，Node2D 保存二维位置。'],
      ['场景', '保存的一棵节点树，通常是 .tscn 文件。例如 Main 场景包含玩家和界面。'],
      ['变量与赋值', '变量给数据起名字，赋值更新这个名字保存的值。例如 var score = 0 先保存 0。'],
      ['函数与回调', '函数是一组可调用的步骤；回调是引擎在约定时机调用的函数。例如 _ready 在节点准备好时执行。'],
      ['缩进', '行首的空白表示代码归属。例如 print 前的一层缩进表示它属于 _ready。不要混用不一致的层级。']
    ],
    example: 'extends Node\n\nvar score = 0\n\nfunc _ready():\n    score += 2\n    print("得分：", score)',
    exampleNote: '新建 Node 根节点，挂载脚本并保存为 read_code.tscn，运行当前场景。输出应为“得分：2”；这里不依赖起始项目内部结构。',
    quiz: {question: '变量 score 保存当前得分。下面哪条 GDScript 语句会把它增加 2？', choices: ['extends Node', 'score += 2', 'print("得分：", score)'], answer: 1, explanation: '+= 改数据，print 只把当前值显示在输出面板。'},
    prerequisites: [{label: 'G01：范围与验收', href: '#course=game&lesson=G01', note: '已有自己的小游戏范围即可。'}],
    ai: '让 AI 逐行解释你选出的 10～20 行，并要求标出数据在哪一行改变。关闭答案后，你独立手算输出、改写计分函数，再对照运行。',
    deliverable: '一张主场景到脚本的阅读路线图、一个独立编写且输出符合预期的计分场景。',
    lab: {
      title: '画出阅读路线，运行第一段脚本',
      steps: [
        '在 Godot 新建空场景，选择 Node 为根并命名 ReadCode；附加空脚本，保存为 read_code.tscn。不要把练习脚本覆盖到原项目主脚本。',
        '手敲示例，运行当前场景，确认输出“得分：2”；再把增加值改为 3，运行并检查输出跟着变化。',
        '打开小游戏的主场景，在场景树点击节点，找到脚本图标；记下主场景文件、玩家逻辑所在脚本和一个修改数据的函数。起始包用 Main 根节点脚本管理图形，不要求已有 Player 子节点。',
        '用箭头画输入、变量更新、显示结果的路线。暂时读不懂的引擎调用查官方文档，每次只解释一条链。',
        '完成三个练习，每次先写预测再实际运行；保存输出截图和一个你曾预测错误的原因。'
      ],
      verify: '本地自查：练习脚本无错误运行，输出与手算相同；能够指着场景树说明脚本挂在哪个节点。网页不执行 GDScript。'
    },
    sources: [
      {title: 'Godot：节点与场景', url: 'https://docs.godotengine.org/en/stable/getting_started/step_by_step/nodes_and_scenes.html'},
      {title: 'Godot：GDScript 语法', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html'}
    ],
    practice: {
      title: '先读后改一次计分', format: 'gdscript', validation: 'local',
      description: '在起始代码中增加第二次得分 3，最后只输出一次“得分：5”。先预测再在本地 Node 场景运行。',
      starter: 'extends Node\n\nvar score = 0\n\nfunc _ready():\n    score += 2\n    print("得分：", score)',
      answer: 'extends Node\n\nvar score = 0\n\nfunc _ready():\n    score += 2\n    score += 3\n    print("得分：", score)',
      explanation: '同一级缩进按顺序执行。第二次在已有的 2 上增加 3，最后读取结果。',
      hints: ['不要只把输出文字改成 5，要改变变量。', '第二次更新放在第一次后、print 前。', '新增同级缩进的 score += 3。'],
      rubric: ['保留初始 score 为 0，并通过两次加法得到 5。', '只输出一次“得分：5”，不把结果硬写进 print。', '脚本在本地 Node 场景运行，记录实际输出。']
    },
    check: {
      title: '修好第二次消费后余额不对的钱包', format: 'gdscript', validation: 'local',
      description: '钱包初始 10，先消费 4，再消费 2，应输出“余额：4”。错误实现却输出 2，请修复更新原因。-= 表示在原值上减去。',
      starter: 'extends Node\n\nvar wallet = 10\n\nfunc _ready():\n    wallet -= 4\n    wallet = 2\n    print("余额：", wallet)',
      answer: 'extends Node\n\nvar wallet = 10\n\nfunc _ready():\n    wallet -= 4\n    wallet -= 2\n    print("余额：", wallet)',
      explanation: '= 2 会覆盖剩下的 6；-= 2 才是继续消费 2，得到 4。输出仍应读取变量，不能硬写答案。',
      hints: ['逐行写出 wallet 的值：10、6、下一步应是多少？', '消费要在现有余额上扣除，不能直接赋成花掉的金额。', '把 wallet = 2 改成 wallet -= 2。'],
      rubric: ['指出错误在第二次赋值覆盖了余额。', '通过两次消费得到 4，保留输出读取变量。', '本地输出“余额：4”，能解释 = 与 -= 的区别。']
    },
    writing: {
      title: '从空白写一个扣票脚本', format: 'gdscript', validation: 'local', starter: '',
      description: '新建 Node 场景脚本：tickets 初始为 10，分两次消费 2 和 3，最后只输出一次“剩余：5”。extends、变量、入口和输出全部手写；-= 表示在原值上减去。',
      answer: 'extends Node\n\nvar tickets = 10\n\nfunc _ready():\n    tickets -= 2\n    tickets -= 3\n    print("剩余：", tickets)',
      explanation: '这次迁移为减法，仍然是初始化 → 顺序更新 → 读取结果。-= 与 += 的写法对应。',
      hints: ['先写 extends Node 和 var tickets = 10。', '在 func _ready(): 下缩进写两次减法。', '两次更新为 tickets -= 2、tickets -= 3，最后 print 变量。'],
      rubric: ['从空白写完整可挂载 Node 的脚本，入口和缩进正确。', '用两次减法改变 tickets，不直接赋最终值。', '本地只输出一次“剩余：5”，并保留运行记录。']
    }
  },
  {
    id: 'G03', stage: 1, title: '复现、定位，再做一次最小修复',
    objective: '用最短复现、变量证据和一次回归检查定位并修复错误。',
    subtitle: '第 2 周 · 约 5 小时：先证明错在哪里，再请 AI 帮忙。',
    paragraphs: [
      '先写环境、操作、预期、实际四项；能稳定复现的小问题比“偶尔不对”更容易定位。',
      '在怀疑的更新前后打印变量，或在脚本行号旁设断点查看值。先确认第一处偏离预期的位置。',
      'if 条件成立才执行下面缩进的代码；else 处理另一种情况。>= 表示大于或等于，return 返回计算结果。',
      '每次只改一个原因，重跑原复现和相邻边界。记录修复前后证据，不能用“现在没报错”代替行为正确。'
    ],
    terms: [
      ['复现', '用相同步骤再次触发问题。例如初始 2 分，连续加两次 2 分，第二次没有结束。'],
      ['日志', '程序主动输出的观察信息。例如更新前 2、更新后 4，帮助确认数据在哪里变了。'],
      ['断点', '运行到指定行时暂停的标记，可以查看当时变量；例如停在 if 前观察 score 是否为 4。'],
      ['边界与回归', '边界是规则刚好变化的位置，如满 4 分；回归是修复后重测旧行为，防止改好一处又坏一处。']
    ],
    example: 'extends Node\n\nfunc reached_goal(score):\n    return score >= 4\n\nfunc _ready():\n    print(reached_goal(3)) # false\n    print(reached_goal(4)) # true\n    print(reached_goal(5)) # true',
    exampleNote: '函数参数 score 是每次调用传入的数据，return 返回布尔值 true/false。先用 3、4、5 三个固定输入隔离问题，不依赖整局游戏。',
    quiz: {question: '规则是“至少 4 分结束”。3 分正常、4 分不结束、5 分结束，首先检查哪里？', choices: ['重装引擎', '是否把 >= 写成 >', '增加更多特效'], answer: 1, explanation: '只有刚好达到边界时出错，优先检查比较条件，并用 3/4/5 复测。'},
    prerequisites: [{label: 'G02：读脚本与变量', href: '#course=game&lesson=G02', note: '需要会运行 Node 场景和阅读变量更新。'}],
    ai: '向 AI 提供最小复现、相关十几行和实际日志，请它列两个可验证原因。你先选一个检查变量，再独立写修复；不接受整段重写来掩盖原因。',
    deliverable: '一份带复现步骤、错误行、前后变量和 3 个边界结果的修复记录。',
    lab: {
      title: '做一次有证据的排错',
      steps: [
        '新建 Node 练习场景，在脚本中手写示例并运行；对照 false、true、true 三行结果。',
        '把 >= 故意改成 >，写下只需运行一次就能复现的步骤、预期和实际；不要先让 AI 改。',
        '在 return 行号旁点击添加断点，运行并查看 score；逐次继续检查 3、4、5。也可以临时 print(score) 查看日志。',
        '仅修复比较条件，重新运行三个输入；确认 3 仍未达标，4 和 5 均达标，然后移除临时断点。',
        '在自己的小游戏选择一个可稳定复现的小问题，用同样四步修复；记录仍无法证明的部分，不把猜测写成结论。'
      ],
      verify: '本地自查：修复记录包含修前失败输入、错误原因和修后边界输出。网页内选择题只检查推理，不证明本地项目已经运行。'
    },
    sources: [
      {title: 'Godot：调试器与断点', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/debug/debugger_panel.html'},
      {title: 'Godot：GDScript 条件与函数', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html'}
    ],
    practice: {
      title: '补齐边界观察', format: 'gdscript', validation: 'local',
      description: '当前只测了 3 分。补上 4 分与 5 分的调用，每个输入打印一行；本地确认输出 false、true、true。',
      starter: 'extends Node\n\nfunc reached_goal(score):\n    return score >= 4\n\nfunc _ready():\n    print(reached_goal(3))',
      answer: 'extends Node\n\nfunc reached_goal(score):\n    return score >= 4\n\nfunc _ready():\n    print(reached_goal(3))\n    print(reached_goal(4))\n    print(reached_goal(5))',
      explanation: '阈值下面、刚好达到、超过阈值各一个输入，能发现只测正常值遗漏的问题。',
      hints: ['现有一行只覆盖阈值下面。', '复制调用并分别传入 4 与 5，不改函数规则。', '三行输出应为 false、true、true；在断点处观察对应参数。'],
      rubric: ['测试输入完整覆盖 3、4、5，顺序明确。', '本地输出依次为 false、true、true。', '能用观察到的参数解释刚好 4 分为什么达标。']
    },
    check: {
      title: '修正漏掉刚好达标的实现', format: 'gdscript', validation: 'local',
      description: '至少 6 枚金币才能开门，当前刚好 6 枚时失败。修复条件并保留三项回归测试，不直接改测试数据绕过问题。',
      starter: 'extends Node\n\nfunc can_open(coins):\n    return coins > 6\n\nfunc _ready():\n    print(can_open(5))\n    print(can_open(6))\n    print(can_open(7))',
      answer: 'extends Node\n\nfunc can_open(coins):\n    return coins >= 6\n\nfunc _ready():\n    print(can_open(5))\n    print(can_open(6))\n    print(can_open(7))',
      explanation: '错误在 > 排除了相等；最小修复为 >=。5 不够，6 刚好，7 超过，三者共同验证规则。',
      hints: ['在 coins 为 6 时手算 coins > 6。', '“至少”包括等于，不需要改变金币数量。', '只把 > 改为 >=，再运行 5、6、7。'],
      rubric: ['修复比较运算而非输出或输入。', '5/6/7 的本地结果分别为 false/true/true。', '说明原来的错误为何只在等于阈值时出现。']
    },
    writing: {
      title: '从头写生命值判断及其测试', format: 'gdscript', validation: 'local', starter: '',
      description: '新题：hp 小于或等于 0 时失败。完整写 Node 脚本，定义 is_defeated(hp)，测试 1、0、-1，依次输出 false、true、true。<= 表示小于或等于。',
      answer: 'extends Node\n\nfunc is_defeated(hp):\n    return hp <= 0\n\nfunc _ready():\n    print(is_defeated(1))\n    print(is_defeated(0))\n    print(is_defeated(-1))',
      explanation: '把达标规则迁移为失败规则，独立建立函数和阈值两侧测试；负数也应判定失败。',
      hints: ['先写函数参数 hp，并返回一个比较结果。', '死亡包含 0 和负数，所以比较符号指向较小的一侧。', 'return hp <= 0；在 _ready 中按顺序打印三个调用。'],
      rubric: ['从空白写出入口、判断函数和三个调用。', '没有漏掉 0 或负数，实际输出 false/true/true。', '解释 0 为什么是必要测试点，并记录本地运行结果。']
    }
  },
  {
    id: 'G04', stage: 1, title: '小步提交，交付第一份可玩包',
    objective: '把开始、失败、重开的小游戏做成可回退、可独立启动的版本。',
    subtitle: '第 2 周 · 约 5 小时：阶段一交付，不再扩大范围。',
    paragraphs: [
      '一次提交只放一个能说明白的修改。先看差异、运行相关测试，再提交；让 AI 同时改很多系统会让定位和回退更困难。',
      'Git 保存源码历史；导出包给玩家运行。提交前检查忽略规则，Godot 的 .godot 缓存和含密钥的文件不要提交。',
      '已分享的错误提交可用 git revert 创建一个反向提交。先保证工作区干净，不把删除历史当成日常回退。',
      '开始、失败、重开是一条闭环：第二局不能继承上局时间或障碍。导出后离开编辑器再次验证。'
    ],
    terms: [
      ['提交 commit', '把一组源码修改存成一个有说明的历史点。例如“修复失败后仍增加分数”。'],
      ['差异 diff', '修改前后具体变动的行。提交前读它，能发现 AI 顺手改了不相关文件。'],
      ['回退 revert', '增加一个抵消旧提交的新提交，保留可追踪历史。例如撤销速度改动，同时保留它曾发生的记录。'],
      ['导出包', '给目标平台运行的构建产物。例如 Windows 文件夹或 Web 导出文件，不等于整个 Godot 源项目。']
    ],
    example: '一次小步修改：失败后停止计时\n1. git status；git diff：确认只有目标脚本改动\n2. 在编辑器测启动 → 开始 → 失败 → 重开 → 再失败\n3. git add main.gd；git commit -m "Stop timer after failure"\n4. 若这次修改有问题：先保存其他工作，再 git revert <该提交的完整 ID>\n5. 安装匹配版本导出模板，导出到项目目录之外并启动验证',
    exampleNote: '示例文件名 main.gd 需要替换成你真实修改的路径。revert 可能冲突；出现冲突先查看提示和差异，不使用未知的强制命令。',
    quiz: {question: '队友已经拿到的错误提交，想保留协作历史，应优先选择哪种做法？', choices: ['git revert 对应提交，再验证', '直接删除整个仓库', '不看差异，让 AI 重写项目'], answer: 0, explanation: 'revert 记录反向修改，便于队友理解；执行前仍需工作区干净并选择正确提交。'},
    prerequisites: [{label: 'G01～G03：范围、读码与排错', href: '#course=game&lesson=G01', note: '带上范围说明和上节修复记录，直接用于交付。'}],
    ai: '让 AI 解释 git diff 中你不懂的几行，并指出潜在回归点。你独立检查开始/失败/重开状态，亲自选择暂存文件和执行回退演练。',
    deliverable: '带至少 3 个有意义提交的源码、一次 revert 演练记录、一个可独立启动的小包及 5 项验收证据。',
    lab: {
      title: '给第一阶段收尾',
      steps: [
        '安装 Git，在项目目录打开终端；新项目执行 git init，已有仓库直接使用。创建 .gitignore，写入 .godot/ 和导出目录；保留 project.godot、脚本、场景和资源，检查没有密钥。',
        '先确认 ZIP 已有的开始、失败停计时、重开清空行为，提交起始基线；再选一项真实改动（如速度或操作说明），每次看 diff、实测两局并单独提交。',
        '在练习分支做一次不影响主线的速度修改并提交；记录 ID，工作区干净后 git revert 该提交，运行确认速度恢复。不要对队友的未提交工作操作。',
        '按 Godot 官方导出步骤安装匹配版本模板，选择你实际使用的平台，导出到源码目录之外。',
        '关闭编辑器，启动导出包；依次检查启动等待、开始、主动失败、重开、再次失败。让一位同学再走一遍，记录版本和未解决问题。'
      ],
      verify: '本地自查：导出包能够离开编辑器启动；第二局数据干净；Git 历史能解释每个修改。网页只记录你的自查，不能证明包能运行。'
    },
    sources: [
      {title: 'Git：git revert', url: 'https://git-scm.com/docs/git-revert'},
      {title: 'Godot：版本控制', url: 'https://docs.godotengine.org/en/stable/tutorials/best_practices/version_control_systems.html'},
      {title: 'Godot：导出项目', url: 'https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html'}
    ],
    practice: {
      title: '拆成三个可验证的提交', format: 'markdown', validation: 'review',
      description: '把“失败后停计时、加新皮肤、重开清时间、修复第二局残留障碍”拆成小步。先交付闭环，不做皮肤；每步写修改、测试和提交说明。',
      starter: '第 1 步：修改 / 测试 / 提交说明\n第 2 步：修改 / 测试 / 提交说明\n第 3 步：修改 / 测试 / 提交说明\n暂缓：',
      answer: '1. 失败时禁止计时更新；失败后等 3 秒，数值不变；提交 Stop timer after failure。\n2. 重开时计时归零；玩 5 秒失败再重开，显示 0；提交 Reset timer on restart。\n3. 重开清除旧障碍；失败时留 3 个障碍，重开不见旧障碍；提交 Clear old obstacles on restart。\n暂缓皮肤。每步提交前查看 diff 并重测首局和第二局。',
      explanation: '每步都有独立目的和验证方法；皮肤不影响闭环，可以在可玩包完成后再排期。',
      hints: ['先把不影响开始/失败/重开的改动移出本期。', '停计时与重置计时不是同一个时机，分别测试。', '第三步专测旧障碍清除，并为三步各写一句提交说明。'],
      rubric: ['三步分别对应停止计时、重置计时、清旧障碍。', '每步有具体操作与预期，至少一次覆盖第二局。', '皮肤暂缓，提交前包含查看差异和运行检查。']
    },
    check: {
      title: '修正一份危险的发布流程', format: 'markdown', validation: 'review',
      description: '修订下面流程，逐项对应风险；保留协作历史，并要求导出包实际测试。',
      starter: '发布流程：所有改动一次提交，说明写 update；把 .godot 缓存和本机密钥一起上传；队友拿到错误提交后直接删掉历史；只在编辑器里看过首局，就宣布导出包通过；重开不需要复测。',
      answer: '先移出密钥并检查暴露情况，.gitignore 排除缓存和导出目录。按单一目的拆提交，提交说明写实际行为；每次先看 diff 和测试。已分享的错误提交用 revert 记录反向修改，先保存其他工作并检查工作区。安装匹配模板导出后关闭编辑器，启动导出包测试开始、失败、重开和第二次失败。保留版本、结果、未解决问题，未测项写未测。',
      explanation: '源码安全、历史可追踪和实际可玩是不同检查；编辑器能运行不能替代导出包验证。',
      hints: ['先处理不应进入仓库的文件，再检查提交粒度。', '已分享历史的回退优先考虑新建反向提交。', '发布前要求离开编辑器运行，并覆盖第二局与未测项。'],
      rubric: ['排除缓存与密钥，提交具有单一目的和具体说明。', '用保留历史的方式撤销已分享修改，并保护未提交工作。', '明确导出包独立运行和第二局回归，未测试项没有伪称通过。']
    },
    writing: {
      title: '从空白写接物游戏交付单', format: 'markdown', validation: 'review', starter: '',
      description: '为 G01 的接物游戏写一份首个可玩版交付单：3 个小提交、回退演练、目标平台、5 条导出包验收和未解决项格式。',
      answer: '提交：Start from waiting screen；Count caught and missed stars；Reset round and clear falling stars。每步读 diff 并测对应规则。\n回退演练：练习分支修改落速后提交，工作区干净时 revert 该 ID，确认落速恢复。\n平台：Windows，匹配模板导出到源码外，关闭编辑器运行。\n验收：启动等待；开始后星星下落；接第 5 颗成功；漏第 3 颗失败；两种结局均可重开且得分、漏接、星星重置。\n未解决项：编号/版本/复现步骤/影响/暂行处理/是否阻塞发布。',
      explanation: '将流程迁移到另一套输赢规则，交付单必须能让别人实际复验，不能只有文件名。',
      hints: ['提交围绕开始、规则、重开三个目的拆分。', '发布平台写你真正能测试的一个平台。', '验收包含接 5、漏 3 和双结局重开；未解决项写清影响。'],
      rubric: ['3 个提交可区分目的，并有保护工作区的回退演练。', '写明一个目标平台、导出位置和离开编辑器启动。', '5 条验收覆盖接物新规则，未解决项有可复现记录结构。']
    }
  },
  {
    id: 'G05', stage: 2, title: '用向量、速度和帧时间移动',
    objective: '解释二维坐标，写出不因帧数翻倍而速度翻倍的移动逻辑。',
    subtitle: '第 3 周 · 约 5 小时：先算出位置，再观察画面。',
    paragraphs: [
      'Godot 2D 的 x 向右、y 向下。Vector2(x, y) 保存两个分量，既可表示位置，也可表示方向；含义由你决定。',
      '速度以像素/秒表示，位移 = 速度 × 时间。_process(delta) 每帧执行，delta 是这一帧经过的秒数。',
      'Node2D 的 position 是相对父节点的位置。position += direction * speed * delta 先算本帧位移，再更新位置。',
      '给函数加参数和 return 可把计算单独验证。数值先测零时间、半秒、一秒，再在场景看移动。'
    ],
    terms: [
      ['向量 Vector2', '带 x、y 的一对数字。例如 Vector2(1, 0) 可表示向右，Vector2(0, -1) 可表示向上。'],
      ['速度与位移', '速度描述每秒走多远，位移描述这次走了多远。例如 120 像素/秒乘 0.5 秒等于 60 像素。'],
      ['delta 帧时间', '两次帧更新之间经过的秒数。例如约 60 帧/秒时一帧约 1/60 秒，不能把它当帧数。'],
      ['局部坐标', '相对于父节点的位置。例如父节点右移 100，子节点的局部 position 不变但画面位置会跟着移动。']
    ],
    example: 'extends Node2D\n\nvar speed = 120.0\n\nfunc _process(delta):\n    position += Vector2(1, 0) * speed * delta',
    exampleNote: '挂到 Node2D 根节点，给它加一个可见 Polygon2D 子节点。根节点从 x=100 出发，约 1 秒后到 x=220；父节点保持原点，不混用局部与全局坐标。',
    quiz: {question: '向右 120 像素/秒，经过 0.25 秒，位移是多少？', choices: ['30 像素', '120 像素', '480 像素'], answer: 0, explanation: '120 × 0.25 = 30；乘秒数得到本次位移。'},
    prerequisites: [{label: 'G02：变量、函数与脚本入口', href: '#course=game&lesson=G02', note: '不会向量也可以直接开始本课。'}],
    ai: '让 AI 检查单位是否一致，并解释你不懂的一个表达式。你独立手算位移，手写核心更新式，用不同帧率的实际位置证据验证。',
    deliverable: '一个可见移动场景、0/0.5/1 秒的计算记录、两种帧率下的位移对照。',
    lab: {
      title: '把每帧走多少改成每秒走多远',
      steps: [
        '创建 Node2D 根节点命名 Mover，位置设为 (100,180)；添加 Polygon2D 子节点，在 2D 编辑器画一个约 20×20 的方块，保存场景。',
        '给 Mover 挂示例脚本，运行当前场景，确认方块向右走。运行前先手算半秒、1 秒的位置。',
        '另建 Node 测试场景，完成本课计算题；用固定输入证明 0 秒不动、0.5 秒走一半、一秒走完整距离。',
        '在测试用脚本的 _ready 中临时分别设置 Engine.max_fps = 30 和 120，单独运行比较相同约 2 秒内的位移。手动计时存在误差，记录区间，不宣称完全相等。',
        '把 delta 故意移除观察帧率差异，再恢复；拍下修前修后结果，最后移除临时帧率限制，保持原项目其他设置不变。'
      ],
      verify: '本地自查：固定输入计算正确，约相同时间内不同帧率的移动距离接近。网页只可核对算术题，不运行场景或测量真实帧率。'
    },
    sources: [
      {title: 'Godot：2D 移动', url: 'https://docs.godotengine.org/en/stable/tutorials/2d/2d_movement.html'},
      {title: 'Godot：Node2D 坐标', url: 'https://docs.godotengine.org/en/stable/classes/class_node2d.html'},
      {title: 'Godot：Engine.max_fps', url: 'https://docs.godotengine.org/en/stable/classes/class_engine.html#class-engine-property-max-fps'}
    ],
    practice: {
      title: '改成向下每秒 80 像素', probe: { question: '向下80像素/秒，持续0.5秒，位移应是多少？', choices: ['(0, 40)', '(40, 0)', '(0, 80)'], answer: 0, explanation: '位移是方向×速度×秒数，所以y增加40。这只验证推演，代码仍要本地运行。' }, format: 'gdscript', validation: 'local',
      description: '把示例改成向下 80 像素/秒，保留 delta。挂到方块的 Node2D 根节点，在相同时间内对照实际移动方向与距离。',
      starter: 'extends Node2D\n\nvar speed = 120.0\n\nfunc _process(delta):\n    position += Vector2(1, 0) * speed * delta',
      answer: 'extends Node2D\n\nvar speed = 80.0\n\nfunc _process(delta):\n    position += Vector2(0, 1) * speed * delta',
      explanation: '向下是正 y；方向设为 (0,1)，每秒 80 再乘本帧秒数，保持单位一致。',
      hints: ['二维屏幕向下是 y 增加，不是 x。', '方向写成 Vector2(0, 1)，并改每秒速度。', '保留 speed * delta，运行约 1 秒应向下约 80 像素。'],
      rubric: ['使用向下的 Vector2(0,1)，速度为每秒 80。', '位置更新包含且只包含一次 delta。', '本地方向正确，并记录约 1 秒的位移观察。']
    },
    check: {
      title: '修正帧数越高跑得越快', probe: { question: '修复后每秒90像素，30帧/秒下持续1秒，理论向右移动多少？', choices: ['2700像素', '90像素', '3像素'], answer: 1, explanation: '30次更新各走90/30像素，总计90；120帧时理论总距离仍为90。这只核对单位推演。' }, format: 'gdscript', validation: 'local',
      description: '目标向右 90 像素/秒，错误实现却每帧走 90 像素。修复单位，并比较 30 与 120 帧/秒下约同样时长的移动。',
      starter: 'extends Node2D\n\nvar speed = 90.0\n\nfunc _process(delta):\n    position += Vector2(1, 0) * speed',
      answer: 'extends Node2D\n\nvar speed = 90.0\n\nfunc _process(delta):\n    position += Vector2(1, 0) * speed * delta',
      explanation: '缺少时间使“每秒速度”被当作“每帧位移”。补上 delta 后，帧数变化不再线性放大移动速度。',
      hints: ['先给 speed 和每次 position 增量标单位。', '像素/秒要乘秒，才得到像素。', '在表达式结尾乘 delta，别把 speed 除以某个固定帧率。'],
      rubric: ['用真实 delta 修复，没有硬写 60 或固定帧长。', '修前和修后各有不同帧率的观察记录。', '能解释速度单位与位移单位，最后恢复测试帧率设置。']
    },
    writing: {
      title: '从空白写向左移动的计算测试', format: 'gdscript', validation: 'local', starter: '',
      description: '完整写 Node 测试脚本。定义 next_position(start, seconds)，从传入位置向左以 60 像素/秒移动并返回结果；_ready 从 (100,40) 分别传 0、0.5、1 秒，预期 (100,40)、(70,40)、(40,40)。',
      answer: 'extends Node\n\nfunc next_position(start, seconds):\n    return start + Vector2(-1, 0) * 60.0 * seconds\n\nfunc _ready():\n    print(next_position(Vector2(100, 40), 0.0))\n    print(next_position(Vector2(100, 40), 0.5))\n    print(next_position(Vector2(100, 40), 1.0))',
      explanation: '新题把引擎帧更新提取为可固定输入验证的计算。每个调用都从同一起点开始，不能把三次结果连加。',
      hints: ['向左的方向是 Vector2(-1,0)。', '返回值是 start 加方向、速度、时间的乘积。', '写完整 extends Node、函数和 _ready；三个调用都传 Vector2(100,40)。'],
      rubric: ['从空白写出可运行脚本和返回位置的函数。', '三组数值结果依次为 (100,40)/(70,40)/(40,40)，无累积误用。', '实际运行固定输入测试，解释零时间不移动。']
    }
  },
  {
    id: 'G06', stage: 2, title: '输入、碰撞与及时反馈',
    objective: '接入方向输入，用物理角色移动，并验证撞墙、松手和斜向速度。',
    subtitle: '第 3 周 · 约 5 小时：让一次操作得到可预期的响应。',
    paragraphs: [
      '在 Input Map 给动作绑定按键。Input.get_vector(左,右,上,下) 得到长度最多为 1 的方向，斜向不会自动更快。',
      'CharacterBody2D 的 velocity 用像素/秒表示；_physics_process(delta) 中设置它后调用 move_and_slide()，这里不要再乘 delta。',
      '墙用 StaticBody2D，角色和墙都要有 CollisionShape2D。碰撞层表示“我属于哪类”，遮罩表示“我检测哪类”。',
      'Input.get_axis(左,右) 返回 -1 到 1。反馈先做按下就移动、松手就停、撞墙不穿透，再添加声音和粒子。'
    ],
    terms: [
      ['输入动作', '给操作起的名字，与具体按键解耦。例如 move_left 可同时绑定 A 和左方向键。'],
      ['物理角色', '由代码控制移动、由引擎计算碰撞的角色节点，例如 CharacterBody2D。'],
      ['碰撞形状', '物理检测使用的范围，不由可见图片自动决定。例如方块图片需要配套 RectangleShape2D。'],
      ['碰撞层与遮罩', '层标记对象身份，遮罩选择要检测的层。例如玩家遮罩包含墙所在层，才能按预期挡住。'],
      ['反馈', '玩家操作后能察觉的反应。例如松手立即停下、撞墙不穿过，比先加特效更能说明控制是否可靠。']
    ],
    example: 'extends CharacterBody2D\n\nvar speed = 180.0\n\nfunc _physics_process(_delta):\n    var direction = Input.get_vector("move_left", "move_right", "move_up", "move_down")\n    velocity = direction * speed\n    move_and_slide()',
    exampleNote: '与上一课手动改 position 不同，move_and_slide 内部按物理帧时间处理 velocity。参数名前的下划线表示本函数暂不使用该参数。',
    quiz: {question: 'move_and_slide() 前 velocity 已表示像素/秒，应怎样设置？', choices: ['direction * speed', 'direction * speed * delta', 'direction * speed / delta'], answer: 0, explanation: 'CharacterBody2D 的 velocity 已按每秒定义，move_and_slide 负责物理帧时间；再乘 delta 会让角色异常缓慢。'},
    prerequisites: [{label: 'G05：速度与 delta', href: '#course=game&lesson=G05', note: '本课对比手动位移和物理角色的时间处理。'}],
    ai: '让 AI 帮你核对节点类型、动作名和碰撞配置，要求解释每项原因。你独立写移动式，实测松手、斜向和贴墙移动，不能凭代码外观判碰撞正常。',
    deliverable: '一个有墙的移动场景、5 个输入/碰撞测试结果、一条根据试玩修正的操作反馈。',
    lab: {
      title: '建一个只用于控制测试的小房间',
      steps: [
        '新建 Node2D 场景；添加 CharacterBody2D 命名 Player，子节点加 Polygon2D 可见方块和 CollisionShape2D，给形状创建 RectangleShape2D。',
        '添加 StaticBody2D 命名 Wall，子节点加 Polygon2D 与 RectangleShape2D；玩家放在墙外，确认二者形状在 2D 编辑器中不重叠。',
        '在项目设置 Input Map 创建 move_left/right/up/down 并绑定方向键；保持玩家遮罩能检测墙所在层。给 Player 挂示例脚本，运行。',
        '分别测单方向、松手、两键斜向、正面撞墙、贴墙继续沿墙移动；用调试菜单显示碰撞形状，核对图片和物理范围。',
        '根据一个真人的操作记录调整速度或形状中的一项，再跑同一组测试。把“感觉怪”改写成具体观察，如松手后仍移动。'
      ],
      verify: '本地自查：无输入时停止、斜向不明显更快、撞墙不穿透、沿墙可移动。网页内答案不代表物理碰撞已运行。'
    },
    sources: [
      {title: 'Godot：Input.get_vector 与 get_axis', url: 'https://docs.godotengine.org/en/stable/classes/class_input.html'},
      {title: 'Godot：CharacterBody2D', url: 'https://docs.godotengine.org/en/stable/classes/class_characterbody2d.html'},
      {title: 'Godot：2D 物理介绍', url: 'https://docs.godotengine.org/en/stable/tutorials/physics/physics_introduction.html'}
    ],
    practice: {
      title: '接通四个方向动作', format: 'gdscript', validation: 'local',
      description: '为已有 CharacterBody2D 脚本接入四向输入，速度 150。动作名采用本课的 move_left/right/up/down，使用 move_and_slide，别直接改位置。',
      starter: 'extends CharacterBody2D\n\nvar speed = 150.0\n\nfunc _physics_process(_delta):\n    var direction = Vector2(0, 0)\n    velocity = direction * speed\n    move_and_slide()',
      answer: 'extends CharacterBody2D\n\nvar speed = 150.0\n\nfunc _physics_process(_delta):\n    var direction = Input.get_vector("move_left", "move_right", "move_up", "move_down")\n    velocity = direction * speed\n    move_and_slide()',
      explanation: '输入映射名称和代码必须一致；无输入返回零方向，每帧重新赋 velocity 才能松手停止。',
      hints: ['先确认四个动作已在 Input Map 创建。', 'get_vector 参数按负 x、正 x、负 y、正 y 排列。', '用 Input.get_vector("move_left", "move_right", "move_up", "move_down") 替换零向量。'],
      rubric: ['四个动作与 Input Map 一致，四向和斜向均能操作。', '每个物理帧设置 velocity 并调用 move_and_slide，无额外 delta。', '本地松手停止，撞墙被挡住，并记录测试结果。']
    },
    check: {
      title: '修正物理角色的二次时间缩放', format: 'gdscript', validation: 'local',
      description: '角色速度设为 180 却移动很慢。检查单位并修复这一处；不要把 speed 调成极大数掩盖问题。',
      starter: 'extends CharacterBody2D\n\nvar speed = 180.0\n\nfunc _physics_process(delta):\n    var direction = Input.get_vector("move_left", "move_right", "move_up", "move_down")\n    velocity = direction * speed * delta\n    move_and_slide()',
      answer: 'extends CharacterBody2D\n\nvar speed = 180.0\n\nfunc _physics_process(_delta):\n    var direction = Input.get_vector("move_left", "move_right", "move_up", "move_down")\n    velocity = direction * speed\n    move_and_slide()',
      explanation: 'move_and_slide 使用每秒速度并处理物理帧时间；把速度先乘 delta 等于重复缩放。上一课手改 position 则需要乘 delta。',
      hints: ['比较 velocity 的单位与 position 增量的单位。', '本课调用的移动方法已按物理时间处理。', '移除 velocity 右侧的 * delta，参数可改名 _delta 表明未使用。'],
      rubric: ['保留 speed 为 180，修掉多余 delta。', '解释与 Node2D 直接更新 position 的差别。', '本地修前后对照，并复测松手和撞墙，未通过改大速度掩盖问题。']
    },
    writing: {
      title: '从头写只能左右移动的篮子', format: 'gdscript', validation: 'local', starter: '',
      description: '新建 CharacterBody2D 篮子场景并配形状。完整手写脚本：用 move_left/right 以 220 像素/秒左右移动，y 速度始终为 0，使用物理碰撞；向上/下按键不应改变位置。',
      answer: 'extends CharacterBody2D\n\nvar speed = 220.0\n\nfunc _physics_process(_delta):\n    var direction = Input.get_axis("move_left", "move_right")\n    velocity = Vector2(direction * speed, 0)\n    move_and_slide()',
      explanation: '把四向角色迁移为一维篮子。get_axis 返回左右方向值，Vector2 的第二项明确设为 0。',
      hints: ['extends 使用 CharacterBody2D，不是 Node2D。', 'get_axis 只需要左、右两个动作名。', 'velocity = Vector2(direction * speed, 0)，随后调用 move_and_slide。'],
      rubric: ['从空白写完整脚本，只接入左右轴，速度为 220。', '上下输入不移动，松手停止，左右都能被墙挡住。', '节点有实际碰撞形状和可见图形，记录本地运行结果。']
    }
  },
  {
    id: 'G07', stage: 2, title: '核心循环、选择与难度',
    objective: '用可观察的玩家选择设计一轮玩法，只调一个变量检验难度。',
    subtitle: '第 4 周 · 约 5 小时：先让选择成立，再加内容。',
    paragraphs: [
      '核心循环描述玩家反复做什么、得到什么反馈、为什么再做一次。玩法原型先检验这个循环，不急着补美术和剧情。',
      '有意义的选择需要收益与代价。例如靠近危险多拿分，远离危险更安全；只有唯一正确操作时，先检查是否缺少权衡。',
      '难度由速度、间隔、空间等共同影响。每次只调一个参数，用相同起点和同样时长对比，才知道改变来自哪里。',
      '先写希望玩家做出的行为，再观察实际动作。少玩一次也能发现问题，但不能把一个人的感受推成所有人的结论。'
    ],
    terms: [
      ['玩法原型', '用于检验一个玩法问题的简化作品。例如只有方块和计分，也足以测试靠近危险拿分是否有趣。'],
      ['风险与收益', '选择带来的代价和奖励。例如接近障碍更易失败，同时能增加分数。'],
      ['难度曲线', '挑战随时间或进度怎样变化。例如前 20 秒慢，之后每段缩短生成间隔，但有最短间隔。'],
      ['控制变量', '比较时只改一个因素。例如只把障碍间隔从 1.2 秒改为 1.0 秒，其余设置相同。']
    ],
    example: '循环：观察落点 → 选择近危险拿 2 分或远离拿 1 分 → 看到得分/失败 → 重试\n问题：玩家是否真的在两条路线间权衡？\nA：障碍间隔 1.2 秒；B：间隔 1.0 秒，其余相同\n观察：每局 60 秒内的路线选择、失败时刻、主动重试\n结论格式：看见了什么 / 能支持什么 / 还不能证明什么',
    exampleNote: '测试目标是观察选择，不是强迫玩家认可设计。分数和间隔只是示例参数，实际采用前应先试玩确认可用。',
    quiz: {question: '为了知道缩短生成间隔是否更难，哪种比较更有效？', choices: ['同时加速、缩小地图并换操作', '只改间隔，保留相同测试时长和初始条件', '先让 AI 说哪版更好'], answer: 1, explanation: '只改变一个因素，才比较容易把观察到的变化对应到该因素。'},
    prerequisites: [{label: 'G06：可操作的控制场景', href: '#course=game&lesson=G06', note: '有一个可移动、可失败、可重开的小游戏即可。'}],
    ai: '请 AI 提出两种互相竞争的解释，例如“不懂奖励”或“危险太高”。由你选择一次只改一个变量的实验，观察玩家并写有限度结论。',
    deliverable: '一张核心循环图、一个有代价的选择、一组单变量难度对照记录。',
    lab: {
      title: '把“好玩一点”改成可检验问题',
      steps: [
        '复制当前小游戏为玩法实验分支，画出观察、操作、结果、再次行动四个环节，删去与循环无关的待做项。',
        '加入或重新配置一个风险收益选择，如安全区普通得分、危险区较高得分；先用文字明确两者代价，避免只有更优选项。',
        '选择一个难度参数做 A/B 两个版本，例如生成间隔 1.2/1.0 秒；其他速度、地图、起点和测试时长保持一致。',
        '找 2 位同学各玩短局，交替体验顺序，记录每局版本、选择次数、失败原因和原话。不要边玩边教他们选哪边。',
        '根据实际记录决定保留或回退一个改动。写清样本很少、顺序与熟练度可能影响结果，保留下一次要验证的问题。'
      ],
      verify: '本地自查：两个版本只改一个参数，记录能看出玩家实际选择；结论引用观察而不是形容词。本课为设计评审，不自动判定“好玩”。'
    },
    sources: [{title: 'Godot：你的第一个 2D 游戏（可用作轻量原型基础）', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html'}],
    practice: {
      title: '给接物游戏增加一个真正的选择', format: 'markdown', validation: 'review',
      description: '接物游戏目前只有左右接星星。设计两种可选择路线，写收益、代价、玩家怎样得知规则，以及你要观察的行为。不要加装备或商店。',
      starter: '安全选择：\n冒险选择：\n如何让玩家看懂：\n预期观察：\n可能的另一种解释：',
      answer: '安全：篮子待在中间接普通星，每颗 1 分，落点宽。冒险：去边缘接亮星，每颗 3 分，但需要离开中间，容易漏掉另一侧。亮星用形状和“+3”文字区分，不只靠颜色。观察玩家是否在亮星出现时改变路线、失败后是否改策略。另一解释：没人去边缘可能是没看懂 +3，而不是讨厌风险。',
      explanation: '选项必须同时有收益和机会成本；观察能区分玩家没有理解与理解后不愿承担风险。',
      hints: ['别只让同一颗星变成更多分而没有代价。', '可以用去边缘换更多分、但放弃中间机会形成权衡。', '给出路线改变次数或失败后策略变化等可观察行为，并列一个替代解释。'],
      rubric: ['两种选择各有清晰收益与代价，无一项完全压倒另一项。', '规则信息可被玩家看见，不只靠设计者口头解释。', '至少一个可观察行为和一个替代解释，未扩张为新系统堆叠。']
    },
    check: {
      title: '修正不能说明问题的难度实验', format: 'markdown', validation: 'review',
      description: '下面报告同时改多项、使用不同玩家，还提前解释了正确玩法。重写为一次能执行的比较，并限制结论范围。',
      starter: 'A 版速度 100、间隔 2 秒、大地图，让新手玩 20 秒。B 版速度 300、间隔 0.5 秒、小地图，先教高手最优路线再玩 5 分钟。高手说刺激，所以证明所有玩家喜欢 B。',
      answer: '问题：变量、玩家、时长、说明方式都不同，且结论超过样本。\n修订：A 间隔 1.2 秒，B 间隔 1.0 秒，其他速度、地图、起点相同。两位目标玩家各玩两版 60 秒，一位先 A 一位先 B，不解释路线。记录版本、失败时刻、选择次数和原话。若 B 更常早败，只能说明这两位在本轮的表现变化，仍需更多玩家验证是否过难。',
      explanation: '控制条件和交替顺序降低混杂；小样本只支持有限结论，不能证明所有玩家偏好。',
      hints: ['把唯一变化收缩到生成间隔。', '同一位玩家都体验两版，统一时长和说明。', '记录实际动作，结论限定在本轮样本；交替先后顺序。'],
      rubric: ['至少指出变量、样本或测试条件不同导致的两项问题。', '新实验只有一个参数变化，并统一时长和说明、交替顺序。', '结论由实际记录支持，明确小样本不能代表所有人。']
    },
    writing: {
      title: '从头设计一个追逐玩法实验', format: 'markdown', validation: 'review', starter: '',
      description: '新题：单屏追逐中，玩家可短路线经过危险区，或走更长的安全路线。写核心循环、两种代价、只改一个参数的对照测试和结论记录模板。',
      answer: '循环：观察追兵 → 选路线 → 接近出口/受伤 → 下一次选择。短路线节省距离但经过追兵巡逻区；长路线更安全但消耗时间。\n测试：A 追兵速度 80，B 速度 90，其余布局、角色速度、起点与 60 秒时长相同；2 位同学交替顺序玩两版，不提示路线。记录每版路线、被追上时刻和改道次数。\n结论模板：观察事实及记录编号 / 支持的解释 / 可能混杂（如第二局更熟）/ 下一轮只验证的问题。',
      explanation: '用新机制迁移“循环、权衡、单变量、有限结论”，无需依赖新的引擎工具。',
      hints: ['不要把安全路线也设得更短，否则没有权衡。', '选择追兵速度或危险区宽度之一，别同时修改。', '测试模板写实际路线和时间，再区分事实与推断。'],
      rubric: ['循环完整，短路与长路有明确取舍。', '测试可执行且只有一个变量，测试条件和顺序有安排。', '结论模板区分证据、解释和不确定性，包含下一轮问题。']
    }
  },
  {
    id: 'G08', stage: 2, title: '做两个单机制原型，再选一个',
    objective: '交付两个可玩原型，用试玩证据和工期约束选择后续主项目。',
    subtitle: '第 4 周 · 约 5 小时：阶段二交付，让体验参与决策。',
    paragraphs: [
      '两个原型各检验一个问题，不是两个大项目。共享已写的移动与重开框架，每个原型只增加一个主要机制。',
      '给原型设时间盒：到点保留可运行版本，记录欠缺。没能开始、失败、重开的方案，先修闭环再评价潜力。',
      '比较操作是否被理解、玩家是否主动再试、主要问题能否在剩余时间修复；把原始观察和个人偏好分开。',
      '选定后只把一个原型继续做完，另一个归档。未验证的联网、开放世界和 AI 训练留在后续选修，不挤进主线。'
    ],
    terms: [
      ['单机制原型', '只突出一条主要交互规则的简版游戏。例如躲障碍，或移动篮子接物，而不同时加入战斗和建造。'],
      ['时间盒', '先固定投入上限，到点就检查产出。例如每个原型 90 分钟，避免一个方案吃光全部实验时间。'],
      ['决策依据', '选择方案时引用的事实和约束。例如两人都能独立重开、控制问题两小时内可修，比“我觉得火”更可靠。'],
      ['归档', '保存代码、版本和结论后停止主线投入。例如保留原型 B 的 Git 分支和演示，不继续同步扩功能。']
    ],
    example: 'A：躲避，检验“贴近危险换高分”\nB：接物，检验“去边缘接高分星是否值得”\n共同要求：方向输入、开始/失败/重开、简单图形、60 秒内能理解\n试玩记录：版本 / 玩家动作 / 卡住位置 / 原话 / 是否主动重试\n选择：A 的风险信息不清；B 两人能独立理解且剩余工作更小，因此选 B\n保留疑问：样本仅 2 人，不等于证明 B 一定更好玩',
    exampleNote: '原型用来作决定，不能把“写了计划”算成“已有两个可玩版本”。参考答案中的试玩数据是格式示例，自己的记录必须来自实际试玩。',
    quiz: {question: '两个原型比较之后，哪种下一步最符合本阶段目标？', choices: ['把两者所有功能合成一个更大的项目', '根据证据和工期选一个，归档另一个', '重新换引擎，暂不验证'], answer: 1, explanation: '本阶段需要收敛为一个可交付项目，避免原型同时成长造成范围失控。'},
    prerequisites: [
      {label: 'G04：可玩包与 Git', href: '#course=game&lesson=G04', note: '复用开始、失败、重开和小步提交。'},
      {label: 'G05～G07：移动、碰撞与玩法比较', href: '#course=game&lesson=G05', note: '按需回看，不要求再完成 Java 或 408。'}
    ],
    ai: '让 AI 帮你列出两个方案的技术未知项和时间风险，但不要让它虚构玩家反馈。你独立写每个机制的核心判断，亲自观察试玩并做最后选择。',
    deliverable: '两个可启动的原型版本、至少 2 位玩家的原始记录、一页选择与归档说明。',
    lab: {
      title: '用同一个下午完成原型选择',
      steps: [
        '从已完成框架复制两个实验分支或项目文件夹；给 A/B 各写一句问题和 3 条验收，限制为单屏、单机制、无外部美术依赖。',
        '给 A 90 分钟完成核心机制，保留可运行版本并提交；给 B 同样时间，复用输入、失败、重开，不为新工具延长时间。',
        '各自运行启动→开始→正常操作→失败→重开，修复阻塞测试的错误；没跑通的明确标记未完成，不能计为可玩。',
        '找至少 2 位同学各玩两个原型，交替顺序。不要解释最佳操作，记录实际动作、卡住位置和原话，保留版本号。',
        '用约 1 小时整理证据、修复成本与剩余周数，选一个主项目；为另一个保留分支、演示和停止原因，写下一阶段只做的 3 项。'
      ],
      verify: '本地自查：确实有两个可玩版本，选择说明能追溯到试玩记录和工期。网页只评审材料完整性，不替代运行或真人试玩。'
    },
    sources: [
      {title: 'Godot：首个 2D 游戏的项目组织', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html'},
      {title: 'Godot：导出项目', url: 'https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html'}
    ],
    practice: {
      title: '给两个原型划清边界', format: 'markdown', validation: 'review',
      description: '设计 A 躲避、B 接物两个 90 分钟原型卡。每个写唯一问题、核心机制、3 条可执行验收和不做项，说明共享哪些框架。',
      starter: '共享框架：\nA：问题 / 机制 / 验收 3 条 / 不做\nB：问题 / 机制 / 验收 3 条 / 不做\n到点处理：',
      answer: '共享方向输入、开始/失败/重开和简单图形。\nA 问题：靠近危险拿分是否让人主动冒险；机制：移动躲避。验收：开始后障碍出现；碰撞后失败；重开清时间和障碍。不做武器和商店。\nB 问题：边缘高分星是否改变路线；机制：左右接物。验收：接到加分；漏 3 次失败；重开清分数、漏接和星星。不做背包和联网。\n每个 90 分钟，到点保存版本并标记未完成项，先修阻塞闭环问题再试玩。',
      explanation: '两个原型共用框架，把时间放在不同的玩法问题上；验收先确保能玩，再收集设计证据。',
      hints: ['每个问题用玩家会不会做某种动作来表达。', '三个验收至少覆盖开始、规则、重开。', '写明到点保存并标未完成，不继续加额外系统。'],
      rubric: ['两个原型各只有一个核心机制和一个可观察问题。', '每个都有 3 条操作与预期，包含重开清状态。', '共享框架、90 分钟上限和不做项明确。']
    },
    check: {
      title: '修正把计划当成完成的评审', format: 'markdown', validation: 'review',
      description: '下面结论缺乏实际证据。重写评审状态与补测步骤，不能虚构试玩结果或直接宣称选型已被证明。',
      starter: 'A 只有截图，B 只写了需求，但两个原型都已完成。AI 猜玩家会喜欢 A，所以不必试玩；接下来把 B 的背包、联网和 A 合并。虽然没测重开，也可以发布。',
      answer: '状态：A 仅静态展示、B 仅需求，两个都未达到可玩验收。先各限定 90 分钟补到开始/核心操作/失败/重开，实际运行并记录版本；未通过的继续标未完成。再让至少 2 位同学各玩两版，交替顺序，不解释玩法，记录动作与原话。根据理解情况、主动重试和修复成本选一个，另一归档。背包、联网不进本期，未测重开不发布。',
      explanation: '只有可运行且闭环的版本才算可玩原型。玩家行为需要观察，AI 推测不能替代；选型目标是收敛。',
      hints: ['把截图和需求分别标成它们真实的状态。', '补测先确认可玩闭环，再进行真人观察。', '选定一个归档另一个，删除本期的联网和背包扩张。'],
      rubric: ['明确 A/B 尚未可玩，未捏造运行或测试结果。', '给出实际补做、验收和至少 2 位玩家的观察流程。', '根据证据与成本只选一个，不合并扩张，未测重开不发布。']
    },
    writing: {
      title: '从头写追逐与节拍原型的决策单', format: 'markdown', validation: 'review', starter: '',
      description: '新题：A 是单屏追逐选路线，B 是只用一个按键在光标进入区域时确认的节拍原型。写制作边界、同条件试玩计划、决策表和归档方案。没有实测数据的栏位写“待测”。',
      answer: 'A 只做追兵、两条路线、出口与失败重开；B 只做移动光标、确认命中/未中和重开。不做剧情、歌曲库或联网。各 90 分钟，共用开始/结果/重开界面。\n两位玩家各玩 A/B 每版 60 秒，交替顺序，不口头教策略；先验证输入、结局、重开。\n决策表：版本/理解是否受阻/实际选择或按键行为/主动重试/主要问题/修复估时；当前均待测。按证据和剩余 8 周能否完成选择一个，若都未测暂不宣布结论。\n未选项目保存分支、录屏和停止原因；主项目只列下一阶段 3 项修复。',
      explanation: '最后一步迁移到两种新机制，关键是可执行计划和真实状态，而不是替未来填写漂亮结果。',
      hints: ['节拍原型只验证单键时机，不需要完整歌曲或音游系统。', '统一时长与说明方式，交替顺序，预先写观察栏。', '未测栏写待测；归档保存版本、证据和停止原因。'],
      rubric: ['两个新机制边界各自明确，包含闭环和时间上限。', '试玩和决策表能记录真实行为、修复成本，没有伪造数据。', '选择规则收敛到一个项目，未选项有具体归档方式。']
    }
  }
];
