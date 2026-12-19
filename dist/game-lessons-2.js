export default [
  {
    id: 'G09', stage: 3, title: '用状态机整理敌人行为',
    objective: '独立写出巡逻、追击、停止的转换规则，并用边界输入验证敌人不会同时做两件事。',
    subtitle: '第 5 周 · 约 5 小时，其中至少 3 小时修改你的原型',
    paragraphs: [
      '先列出敌人此刻只能处于哪一种状态，再写什么事件让它切换。不要先让 AI 生成一整套敌人系统。',
      '把“决定下一状态”写成不访问场景的函数，移动和动画再读取结果。这样可以单独验证规则。',
      '追击距离和脱离距离可以不同，例如小于 80 开始追、大于 120 才离开，减少边界反复切换。',
      '死亡优先于追击；新一局必须重置状态。先测输入序列，再观察实际场景。'
    ],
    terms: [
      ['状态机', '把行为分成有限几种情况，并规定转换。例如敌人只能在巡逻、追击、停止中的一种。'],
      ['枚举 enum', '给一组固定选项命名。State.PATROL 比数字 0 更能说明正在巡逻。'],
      ['迟滞', '进入和离开的门槛不同。例如 80 像素内追击、120 像素外才退出，避免边界抖动。'],
      ['纯函数', '只根据参数计算结果，不改场景或外部变量。例如 next_state(巡逻, 60, 存活) 返回追击。']
    ],
    example: `enum State { PATROL, CHASE, STOP }

func next_state(current: int, distance: float, alive: bool) -> int:
    if not alive:
        return State.STOP
    if current == State.PATROL and distance < 80.0:
        return State.CHASE
    if current == State.CHASE and distance > 120.0:
        return State.PATROL
    return current`,
    exampleNote: '片段可放在继承 Node 的脚本内。STOP 不会自动复活；新一局由重置流程明确设为 PATROL。网页只检查理解题，不运行敌人。',
    quiz: { question: '敌人在距离小于 80 时开始追击，大于 120 时退出。它已经在追击，距离从 70 变到 100，此时怎么行动？', choices: ['继续追击', '立刻巡逻', '同时巡逻和追击'], answer: 0, explanation: '追击状态超过 120 才离开。100 落在保持当前状态的区间。' },
    prerequisites: [{ label: 'G05：坐标与距离', href: '#course=game&lesson=G05', note: '需要理解距离和帧时间；可按需返回，不必先学完 Java。' }, { label: 'G08：选定原型', href: '#course=game&lesson=G08', note: '把状态机加到已经选定的单机制游戏。' }],
    ai: '先自己列转换表，请 AI 只找遗漏的输入和优先级。自己实现 next_state，并逐项核对 AI 提议的测试结果。',
    deliverable: '一个只有巡逻/追击/停止三种状态的敌人、转换表、至少 6 条断言和一次死亡后重开录屏。',
    lab: { title: '把规则接回你的敌人', steps: [
      '先建独立测试场景：根节点 Node 命名 StateTest，挂上练习答案，运行当前场景查看断言；失败要读报错行。',
      '在原型中建 Enemy（Node2D），子节点 Polygon2D 画三角形；另放 Player（Node2D）。把测试过的枚举和函数复制到 Enemy 脚本。',
      '在 Enemy 的 _physics_process(delta) 中计算 global_position.distance_to(player.global_position)，先更新 state，再按 state 移动；player 用 Inspector 导出引用赋值，空引用时暂停并报错。',
      '巡逻先用固定左右往返；追击用 global_position.direction_to(player.global_position) * speed * delta；STOP 不移动。暂不加碰撞，避免混淆规则和物理问题。',
      '观察 79/80/100/120/121 像素及死亡输入；用日志只记录“旧状态 → 新状态”，避免每帧刷屏。',
      '接入 G08 的失败和重开流程，显式重置 alive、state 和初始位置；连续重开 5 次，保存转换日志与录屏。'
    ], verify: '在 Godot 本地运行：断言无错误、转换顺序符合表格、死亡不再移动、重开后恢复巡逻。填入实际观察，网页不会代替引擎验收。' },
    sources: [{ title: 'Godot：GDScript 枚举与 match', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html' }, { title: 'Godot：Node2D', url: 'https://docs.godotengine.org/en/stable/classes/class_node2d.html' }],
    practice: {
      title: '补完状态转换并写断言', format: 'gdscript', validation: 'local',
      description: '补完 next_state，规则沿用示例；再补充至少三条边界断言。场景只需一个 Node，把整份脚本挂上后运行。',
      starter: `extends Node
enum State { PATROL, CHASE, STOP }

func next_state(current: int, distance: float, alive: bool) -> int:
    return current # 在这里补全

func _ready() -> void:
    assert(next_state(State.PATROL, 79.0, true) == State.CHASE)
    assert(next_state(State.CHASE, 100.0, true) == State.CHASE)`,
      answer: `extends Node
enum State { PATROL, CHASE, STOP }

func next_state(current: int, distance: float, alive: bool) -> int:
    if not alive:
        return State.STOP
    if current == State.PATROL and distance < 80.0:
        return State.CHASE
    if current == State.CHASE and distance > 120.0:
        return State.PATROL
    return current

func _ready() -> void:
    assert(next_state(State.PATROL, 79.0, true) == State.CHASE)
    assert(next_state(State.PATROL, 80.0, true) == State.PATROL)
    assert(next_state(State.CHASE, 100.0, true) == State.CHASE)
    assert(next_state(State.CHASE, 120.0, true) == State.CHASE)
    assert(next_state(State.CHASE, 121.0, true) == State.PATROL)
    assert(next_state(State.CHASE, 10.0, false) == State.STOP)
    print("状态规则检查完成")`,
      explanation: '保留当前状态也是一条规则；边界等号归属要先约定，再用断言固定。',
      hints: ['先写死亡分支，它应覆盖所有距离。', '两个距离判断分别限定 current，其他情况返回 current。', '逐项测试 80 和 120 恰好相等；本题使用严格小于/大于。'],
      rubric: ['函数不读场景节点，只使用三个参数。', '6 条断言覆盖进入、离开、两个等号、保持和死亡，并记录本地结果。', '能解释为什么追击状态在距离 100 时保持追击。']
    },
    check: {
      title: '修复死亡后仍追击', format: 'gdscript', validation: 'local',
      description: '错误函数先判断距离，死亡时仍可能返回 CHASE；还丢掉迟滞。修复后放进练习脚本，补上能让旧实现失败的断言。',
      starter: `func next_state(current: int, distance: float, alive: bool) -> int:
    if distance < 80.0:
        return State.CHASE
    if not alive:
        return State.STOP
    return State.PATROL`,
      answer: `func next_state(current: int, distance: float, alive: bool) -> int:
    if not alive:
        return State.STOP
    if current == State.PATROL and distance < 80.0:
        return State.CHASE
    if current == State.CHASE and distance > 120.0:
        return State.PATROL
    return current

# 加在已有 _ready() 内：
# assert(next_state(State.CHASE, 20.0, false) == State.STOP)
# assert(next_state(State.CHASE, 100.0, true) == State.CHASE)`,
      explanation: '先返回的分支会让后面的分支无法执行。最小修复必须同时恢复死亡优先级和保持区间。',
      hints: ['用 current=CHASE、distance=20、alive=false 手动走一遍。', '再用追击且距离 100 的输入检查是否误回巡逻。', '把死亡放第一条；两个转换后用 return current 收尾。'],
      rubric: ['明确指出两个反例在旧实现中的实际返回值。', '修复后这两个反例和原有边界断言都在本地执行。', '没有通过禁用死亡或修改测试期望来掩盖错误。']
    },
    writing: {
      title: '从头写一个宝箱状态机', format: 'gdscript', validation: 'local', starter: '',
      description: '换成 LOCKED/CLOSED/OPEN 宝箱：有钥匙可从 LOCKED 变 CLOSED；CLOSED 收到 interact 才 OPEN；OPEN 保持 OPEN。一条输入只走一次转换。完整手写 Node 脚本、函数和至少 4 条断言。',
      answer: `extends Node
enum Chest { LOCKED, CLOSED, OPEN }

func next_chest(current: int, has_key: bool, interact: bool) -> int:
    if current == Chest.LOCKED and has_key:
        return Chest.CLOSED
    if current == Chest.CLOSED and interact:
        return Chest.OPEN
    return current

func _ready() -> void:
    assert(next_chest(Chest.LOCKED, false, true) == Chest.LOCKED)
    assert(next_chest(Chest.LOCKED, true, true) == Chest.CLOSED)
    assert(next_chest(Chest.CLOSED, false, true) == Chest.OPEN)
    assert(next_chest(Chest.OPEN, false, false) == Chest.OPEN)
    print("宝箱规则检查完成")`,
      explanation: '新题检验能否独立定义状态及每次调用的边界。解锁和打开分两次调用，避免一次交互跨越两个状态。',
      hints: ['先写状态表，特别说明“拿钥匙同时互动”的结果。', '第一条转换立即返回，下一次调用才可能打开。', '测试无钥匙、有钥匙且互动、关闭后互动、已经打开四种输入。'],
      rubric: ['从空白写出枚举、函数、入口，没有沿用敌人变量名。', '至少 4 条本地断言包含同一输入有钥匙且互动的情况。', '用两次调用说明 LOCKED → CLOSED → OPEN 的过程。']
    }
  },
  {
    id: 'G10', stage: 3, title: '用数组、字典和队列组织游戏数据',
    objective: '为背包顺序、物品数量和待处理事件选择合适容器，处理空队列与共享数据。',
    subtitle: '第 5 周 · 约 5 小时，其中至少 3 小时接入背包或事件',
    paragraphs: [
      '数组按位置存数据，适合背包槽位；字典按名字找数据，适合查询某种物品的数量。',
      '队列先到先处理，例如先结算拾取，再结算开门。小原型可用数组 append 和 pop_front。',
      '取队头之前检查是否为空；消费数量先验证，再修改，防止失败请求也扣物品。',
      '数组和字典赋给另一个变量时可能共享同一份容器。需要独立快照时明确复制，并验证嵌套数据。'
    ],
    terms: [['数组 Array', '一列有先后位置的数据，下标从 0 开始。例如 slots[0] 是背包第一格。'], ['字典 Dictionary', '通过键查值的数据。例如 counts.get("key", 0) 在没有钥匙时返回 0。'], ['队列 FIFO', '先放进来的先取出。append 添加、pop_front 取出最早事件。'], ['深复制', '连容器内部的容器也复制。例如 duplicate(true) 可分开嵌套数组/字典；Resource 对象仍需另行考虑。']],
    example: `var counts: Dictionary = {"key": 1}
var pending: Array[String] = ["pickup", "open_door"]

func take_item(item: String, amount: int) -> bool:
    if amount <= 0 or int(counts.get(item, 0)) < amount:
        return false
    counts[item] = int(counts.get(item, 0)) - amount
    return true

func next_event() -> String:
    if pending.is_empty():
        return ""
    return pending.pop_front()`,
    exampleNote: '数量字典由程序内部维护为非负整数；从存档读入时仍需 G12 的类型校验。小队列先求清楚，大量事件时再测量 pop_front 的搬移成本。',
    quiz: { question: '有 1 把钥匙，take_item("key", 2) 失败后数量应为多少？', choices: ['-1', '0', '1'], answer: 2, explanation: '先检查库存，再修改；拒绝请求不应改变状态。' },
    prerequisites: [{ label: 'G09：规则与边界测试', href: '#course=game&lesson=G09', note: '把数据变更也写成可单独测试的函数。' }],
    ai: '给 AI 你的事件序列，让它提出空队列、未知物品和数量不足的反例。容器选择和扣除逻辑由你写，再用断言验证。',
    deliverable: '能拾取和消耗的简易背包、可按顺序处理的事件队列，以及重复消费/空队列测试记录。',
    lab: { title: '给单机制原型加一把钥匙', steps: [
      '建 InventoryTest（Node）场景，挂练习脚本，运行当前场景，先验证库存规则；不要一开始就连 UI。',
      '在原型根节点脚本保留一份 counts 字典，不让 UI 自己另存数量；显示时只读取它。',
      '拾取物件用已有 Area2D body_entered 信号添加 "pickup_key"；同一物件先设 collected=true，再隐藏并 queue_free，防止多次入队。',
      '每次交互从队列取一个事件：拾取则加 1；开门则调用 take_item("key", 1)，成功才开门。队列为空时不处理。',
      '测试无钥匙开门、拾取后开门、连续互动、同时拾取两个物件；记录每次事件和库存变化。',
      '重开时明确清空队列、重设库存；截图证明上一局的钥匙和待处理事件不会带入新局。'
    ], verify: '本地运行断言，再观察事件处理顺序和库存。验证“失败不扣除”“一次拾取一次入队”“重开清空”；网页自评不等于运行通过。' },
    sources: [{ title: 'Godot：Array', url: 'https://docs.godotengine.org/en/stable/classes/class_array.html' }, { title: 'Godot：Dictionary', url: 'https://docs.godotengine.org/en/stable/classes/class_dictionary.html' }],
    practice: {
      title: '让库存不足的请求安全失败', format: 'gdscript', validation: 'local',
      description: '补完 take_item；保留原有断言，再增加未知物品和负数请求的测试。完整代码挂在 Node 场景。',
      starter: `extends Node
var counts: Dictionary = {"key": 2}

func take_item(item: String, amount: int) -> bool:
    return false

func _ready() -> void:
    assert(take_item("key", 1))
    assert(counts["key"] == 1)
    assert(not take_item("key", 2))
    assert(counts["key"] == 1)`,
      answer: `extends Node
var counts: Dictionary = {"key": 2}

func take_item(item: String, amount: int) -> bool:
    var stock: int = int(counts.get(item, 0))
    if amount <= 0 or stock < amount:
        return false
    counts[item] = stock - amount
    return true

func _ready() -> void:
    assert(take_item("key", 1))
    assert(counts["key"] == 1)
    assert(not take_item("key", 2))
    assert(counts["key"] == 1)
    assert(not take_item("potion", 1))
    assert(not counts.has("potion"))
    assert(not take_item("key", -1))
    assert(counts["key"] == 1)
    print("库存检查完成")`,
      explanation: 'get 的默认值表示没有该物品；只有确认合法且足够，才写入字典。',
      hints: ['先读 stock，再判断是否能扣。', '数量不大于 0 也要拒绝，否则负数会变成加库存。', '拒绝分支直接 return false；成功分支才写 counts[item]。'],
      rubric: ['不足、未知、负数三种请求都返回 false，且不改变库存。', '合法消费返回 true，数量精确减少。', '在 Godot 本地执行断言，并保留结果或失败行记录。']
    },
    check: {
      title: '修复“预览背包”改掉真实背包', format: 'gdscript', validation: 'local',
      description: 'preview 与 bag 共享嵌套数组。让预览修改后真实背包仍为 key；同时保留预览变为 potion 的行为。',
      starter: `extends Node

func _ready() -> void:
    var bag: Dictionary = {"slots": ["key"]}
    var preview: Dictionary = bag
    preview["slots"][0] = "potion"
    assert(bag["slots"][0] == "key")`,
      answer: `extends Node

func _ready() -> void:
    var bag: Dictionary = {"slots": ["key"]}
    var preview: Dictionary = bag.duplicate(true)
    preview["slots"][0] = "potion"
    assert(bag["slots"][0] == "key")
    assert(preview["slots"][0] == "potion")
    print("预览与真实数据已分开")`,
      explanation: '仅复制外层仍可能共享里面的数组。本题元素是字符串，duplicate(true) 足够；涉及 Resource 时不能据此断言对象也独立。',
      hints: ['在修改前后打印 bag，确认错误发生在共享数据。', '查 duplicate 的 deep 参数，并注意 slots 是嵌套数组。', '改为 bag.duplicate(true)，再同时断言两份数据。'],
      rubric: ['解释赋值和独立复制的区别。', '保留两个相反的断言，证明预览确实改了而真实背包未改。', '没有通过删掉预览修改来让测试变绿。']
    },
    writing: {
      title: '从头写任务事件队列', format: 'gdscript', validation: 'local', starter: '',
      description: '独立写 Node 脚本，依次加入 "accept" 和 "finish"；next_event 在空队列返回空字符串。用三次调用证明顺序与空队列行为。',
      answer: `extends Node
var pending: Array[String] = []

func next_event() -> String:
    if pending.is_empty():
        return ""
    return pending.pop_front()

func _ready() -> void:
    pending.append("accept")
    pending.append("finish")
    assert(next_event() == "accept")
    assert(next_event() == "finish")
    assert(next_event() == "")
    assert(pending.is_empty())
    print("事件队列检查完成")`,
      explanation: '从队尾放、队头取就是先进先出。事件数量少时无需另建复杂队列类。',
      hints: ['画出两次加入后的数组顺序。', '取出前先判断 is_empty。', '使用 append 和 pop_front，第三次调用应返回约定的空值。'],
      rubric: ['完整手写声明、函数和入口，不使用示例的背包扣除代码。', '连续调用输出/断言 accept、finish、空字符串，顺序正确。', '说明小数组队列的适用范围，大量事件时先测量再换实现。']
    }
  },
  {
    id: 'G11', stage: 3, title: '划清模块边界，保留最小验证',
    objective: '把伤害规则从界面中拆出来，用一份配置和几条断言防止 AI 修改破坏行为。',
    subtitle: '第 6 周 · 约 5 小时，其中至少 3 小时整理一个真实系统',
    paragraphs: [
      '先按职责拆：规则算结果，界面显示结果，输入决定何时请求。不要为了“架构”给每个函数建一个类。',
      '一条规则只保留一个来源。最大生命等可调数值放在明确的配置处，避免脚本里出现多个不同版本。',
      '最小验证要检查外部能观察到的结果，例如伤害后生命不小于 0，而不是检查函数内部写了某个词。',
      '请 AI 改模块时同时给它输入、输出和不变量；自己阅读调用位置，并运行原有验证。'
    ],
    terms: [['模块边界', '说明一块代码负责什么、对外提供什么。例如生命模块负责扣血，HUD 只展示数值。'], ['不变量', '每次操作后都应成立的条件。例如生命始终在 0 到最大生命之间。'], ['接口约定', '调用双方认可的输入和输出。例如 apply_damage(current, amount) 接受非负伤害并返回新生命。'], ['配置', '集中存放可调整的数据。例如 @export var max_hp 让设计者在 Inspector 修改上限。']],
    example: `extends Node
@export var max_hp: int = 5

func hp_after_damage(current: int, damage: int) -> int:
    var limit: int = maxi(max_hp, 1)
    return clampi(current - maxi(damage, 0), 0, limit)

func _ready() -> void:
    assert(hp_after_damage(5, 2) == 3)
    assert(hp_after_damage(2, 8) == 0)
    assert(hp_after_damage(3, -2) == 3)`,
    exampleNote: '函数只计算数值，不查 HUD。当前生命由一个明确的拥有者保存；本课先不引入全局管理器或插件框架。',
    quiz: { question: '生命值最低为 0。当前有 2 点生命，受到 8 点伤害。只改了 HUD 的颜色后，怎样验证扣血规则仍正常？', choices: ['检查脚本包含“模块”两个字', '运行扣血规则，确认伤害 8 后生命为 0', '删除规则测试以免耽误 UI 调整'], answer: 1, explanation: '可观察行为才能证明规则没有被无关修改破坏；关键词不能证明正确性。' },
    prerequisites: [{ label: 'G09：独立规则函数', href: '#course=game&lesson=G09', note: '沿用“决定结果”和“执行表现”分开。' }, { label: 'G10：数据拥有者', href: '#course=game&lesson=G10', note: '避免 UI 和规则各持有一份不同的状态。' }],
    ai: '请 AI 先列出待改函数的全部调用者和可能影响，再让它提出最小改动。你负责读差异、执行边界断言，拒绝无实际调用的新抽象。',
    deliverable: '一张含输入/规则/表现三个职责的图、一处配置来源、可运行的边界断言和一次小步提交。',
    lab: { title: '整理你的生命或得分系统', steps: [
      '在当前原型搜索生命或得分变量的全部读写，记下脚本路径；先录制当前正常行为并提交 Git。',
      '选一个拥有者保存状态，例如 Player 保存 hp。把 HUD 中偷偷修改 hp 的代码移回拥有者。',
      '把数值计算写成独立函数；在一个 Node 测试场景内调用它，覆盖正常、零值、超上限、负数请求。',
      '将上限或速度设为 @export 配置，Inspector 中调整一次，确认所有调用都使用该配置，而非旧常量。',
      '已有信号就继续使用信号通知 HUD；没有则先明确调用一次刷新函数。只改一个系统，不引入新的全局框架。',
      '复跑失败、重开和正常流程，查看 Git 差异，只提交本次整理；把“改前/改后相同的行为”和测试结果写进提交说明。'
    ], verify: '本地断言加一次实际 UI 流程；检查调用者也已迁移。网页只能记录你的证据，不会推断整个工程正确。' },
    sources: [{ title: 'Godot：场景组织与依赖', url: 'https://docs.godotengine.org/en/stable/tutorials/best_practices/scene_organization.html' }, { title: 'Godot：GDScript 导出属性', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_exports.html' }],
    practice: {
      title: '补全一条可独立验证的规则', format: 'gdscript', validation: 'local',
      description: '补完 hp_after_damage。负伤害按 0 处理；结果限制在 0..max(1,max_hp)。增加上限配置为 3 时的测试。',
      starter: `extends Node
@export var max_hp: int = 5

func hp_after_damage(current: int, damage: int) -> int:
    return current

func _ready() -> void:
    assert(hp_after_damage(5, 2) == 3)
    assert(hp_after_damage(2, 8) == 0)
    assert(hp_after_damage(3, -2) == 3)`,
      answer: `extends Node
@export var max_hp: int = 5

func hp_after_damage(current: int, damage: int) -> int:
    return clampi(current - maxi(damage, 0), 0, maxi(max_hp, 1))

func _ready() -> void:
    assert(hp_after_damage(5, 2) == 3)
    assert(hp_after_damage(2, 8) == 0)
    assert(hp_after_damage(3, -2) == 3)
    max_hp = 3
    assert(hp_after_damage(9, 0) == 3)
    print("生命规则检查完成")`,
      explanation: '两次限制解决不同问题：先拒绝负伤害，再把结果放入合法范围；配置变了，规则也应跟着变。',
      hints: ['先把 damage 变为不小于 0 的数。', 'clampi(value, minimum, maximum) 可限制整数范围。', '上限用 maxi(max_hp, 1)，不要在函数里写死 5。'],
      rubric: ['函数没有 HUD 路径或界面修改。', '原有三条断言与配置变化测试全部本地执行。', 'max_hp 只有一处配置来源，函数没有复制一个上限常量。']
    },
    check: {
      title: '修复界面脚本越过边界', format: 'markdown', validation: 'review',
      description: '修正这份错误改动计划，指出每个职责应该在哪里；给出两个能发现回归的具体操作。只写“解耦”不算证据。',
      starter: `错误计划：
1. Player.hp 初始为 5；HUD 再维护 display_hp 初始为 5。
2. 受击时 HUD.display_hp -= 1，不修改 Player.hp。
3. Player 在 hp == 0 时失败；重开只恢复 Player.hp。
4. 为灵活起见再加三个全局 Manager。
5. 只看一次生命数字，正确就合并。`,
      answer: `修正计划：
- Player 唯一保存 hp 和 max_hp，受击调用其伤害函数；结果为 0 时触发失败。
- HUD 只把收到的 hp 显示成文字，不再自己扣血或决定死亡。
- 重开由 Player 恢复 hp，再用相同刷新入口通知 HUD。
- 本次只整理生命系统，保留现有通信方式。
回归操作：
1. 从 5 连续受击 5 次：显示 4、3、2、1、0，仅失败一次。
2. 失败后重开：Player.hp 与显示都为 5；再受击显示 4。
证据：附两条流程的本地日志或录屏，并标明提交号。`,
      explanation: '状态有两个拥有者就容易分叉；职责分清后，重开与受击都经过同一条更新路径。计划可参考，证据必须来自自己的工程。',
      hints: ['先找谁保存真实生命，谁只是显示它。', '沿“受击 → 扣血 → 显示 → 失败”逐项检查数据是否一致。', '重开也必须通知显示；用连续受击和重开后再受击验证。'],
      rubric: ['明确唯一状态拥有者、更新入口和 HUD 的只读职责。', '两个回归操作有输入顺序、期望数值和自己的运行证据。', '修改范围有理由，没有用更多全局变量掩盖双份状态。']
    },
    writing: {
      title: '从头写可配置的能量恢复规则', format: 'gdscript', validation: 'local', starter: '',
      description: '新题：能量上限默认 10；恢复量小于 0 当 0；结果不超过合法上限 max(1,limit)。完整写 Node 脚本、energy_after_gain 函数和正常/负数/超过上限/配置变化四条断言。',
      answer: `extends Node
@export var limit: int = 10

func energy_after_gain(current: int, amount: int) -> int:
    return clampi(current + maxi(amount, 0), 0, maxi(limit, 1))

func _ready() -> void:
    assert(energy_after_gain(3, 2) == 5)
    assert(energy_after_gain(3, -2) == 3)
    assert(energy_after_gain(9, 5) == 10)
    limit = 6
    assert(energy_after_gain(5, 5) == 6)
    print("能量规则检查完成")`,
      explanation: '能独立把同一种边界思路迁移到恢复规则，才说明理解了配置和不变量。',
      hints: ['先写输入、输出和合法区间。', '恢复使用加法，但负恢复量仍需先归零。', '四条断言的期望依次为 5、3、10、6。'],
      rubric: ['完整代码可挂到空 Node，规则不依赖 UI。', '四类断言本地执行且期望值由自己解释。', '调小 limit 后测试仍读取配置，没有写死上限。']
    }
  },
  {
    id: 'G12', stage: 3, title: '存档先验证，再恢复',
    objective: '处理缺失、损坏和类型错误的存档，保留可恢复的数据，并给失败提供可理解的反馈。',
    subtitle: '第 6 周 · 约 5 小时，其中至少 3 小时制作并破坏测试存档',
    paragraphs: [
      '存档是不可信的输入：能解析成 JSON 不代表字段合法。先检查类型、版本和范围，再一次性应用状态。',
      'JSON 的数字读回时可能是浮点数。整数分数应确认有限、没有小数且在范围内，再转换为 int。',
      '读取失败时保留当前游戏或安全默认值，并尝试已验证的备份；不要用损坏内容覆盖好存档。',
      '写入先检查打开和写入结果；备份也要验证。两个文件便于恢复，但不保证断电时原子提交。'
    ],
    terms: [['序列化', '把运行中的数据变成可保存的文本或字节。例如把分数字典变成 JSON 字符串。'], ['输入校验', '在使用外部数据前检查类型和范围。例如 "20" 是字符串，不能直接当数字 20。'], ['user://', 'Godot 给当前项目使用的可写用户数据目录；通常用来保存存档，不是源码的 res://。'], ['恢复策略', '失败后明确下一步。例如主档损坏就读已校验备份，两者都坏则提示并保留默认值。']],
    example: `func decode_score(text: String) -> Dictionary:
    var parser := JSON.new()
    if parser.parse(text) != OK or not parser.data is Dictionary:
        return {}
    var data: Dictionary = parser.data
    var version = data.get("version")
    if typeof(version) != TYPE_INT and typeof(version) != TYPE_FLOAT:
        return {}
    if version != 1:
        return {}
    var value = data.get("score")
    if typeof(value) != TYPE_INT and typeof(value) != TYPE_FLOAT:
        return {}
    var number: float = float(value)
    if not is_finite(number) or number < 0 or number > 9999 or number != floor(number):
        return {}
    return {"version": 1, "score": int(number)}`,
    exampleNote: '示例只接受约定版本 1，拒绝数字字符串、负数、小数及未知版本。空字典代表读取失败，不能直接当成正常存档覆盖当前状态。',
    quiz: { question: '存档格式规定 score 必须是数字，校验失败时可以恢复备份。JSON 能解析，但 score 是字符串 "20"。读取器应怎么处理？', choices: ['自动转整数并静默使用', '拒绝该档，再尝试备份或默认值', '把当前得分设成字符串'], answer: 1, explanation: '类型校验是契约的一部分；自动转换会隐藏格式错误。' },
    prerequisites: [{ label: 'G10：字典与数据', href: '#course=game&lesson=G10', note: '存档先解码为字典，再验证每个字段。' }, { label: 'G11：不变量与最小验证', href: '#course=game&lesson=G11', note: '把存档校验写成可以单独调用的函数。' }],
    ai: '请 AI 为你的存档格式生成坏输入列表，不提供私人真实数据。你自己实现验证与回退，逐个破坏测试文件，确认不会静默清空好档。',
    deliverable: '带版本的分数存档、经校验的备份、至少六种坏输入记录和一次恢复录屏；明确双文件方案的断电限制。',
    lab: { title: '主动把存档弄坏，再恢复', steps: [
      '建 SaveTest（Node）独立场景，挂 decode_score 和练习断言；仅在测试项目的 user:// 使用 score.json、score.backup.json，先复制自己要保留的数据。',
      '组合自己改答案的 read_valid/load_score：先验证主档，再验证备份，二者都坏才返回默认 0；只在全部校验成功后更新游戏分数。',
      '写保存函数时先 read_valid 主档；有效才把它的 JSON 写到备份并检查 get_error，备份成功后才用 WRITE 写主档；所有 open 都检查 null，关闭文件后再重读校验。',
      '主档不存在视为首次运行；主档损坏且备份有效时，只提示恢复并读取备份，本次不覆盖备份。写入失败显示失败提示，不能显示“已保存”。',
      '通过 Project > Open User Data Folder 找测试文件，依次试缺失、半截 JSON、数组、缺字段、字符串分数、小数、负数、未来版本；保存每次输入和恢复来源。',
      '先存 20，再存 30，确认备份为 20；把主档截断后重启，确认恢复 20。此练习未提供事务存储，写到一半断电仍可能损坏主档，发布前要按风险再设计。'
    ], verify: '真实在本地写文件并重启恢复；把具体文件内容、提示和恢复来源记录下来。网页不会读取你的 user://，也不会显示存档运行通过。' },
    sources: [{ title: 'Godot：JSON 类型与解析错误', url: 'https://docs.godotengine.org/en/stable/classes/class_json.html' }, { title: 'Godot：FileAccess 读写与错误', url: 'https://docs.godotengine.org/en/stable/classes/class_fileaccess.html' }, { title: 'Godot：保存游戏', url: 'https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html' }],
    practice: {
      title: '写出拒绝坏分数的解码器', format: 'gdscript', validation: 'local',
      description: '根据示例补完解码器，再本地执行这些测试。无效输入返回空字典，有效输入返回含整数 score 的规范数据。',
      starter: `extends Node

func decode_score(text: String) -> Dictionary:
    return {}

func _ready() -> void:
    assert(decode_score('{"version":1,"score":20}').get("score") == 20)
    assert(decode_score('{"version":1,"score":"20"}').is_empty())
    assert(decode_score('{"version":1,"score":2.5}').is_empty())`,
      answer: `extends Node

func decode_score(text: String) -> Dictionary:
    var parser := JSON.new()
    if parser.parse(text) != OK or not parser.data is Dictionary:
        return {}
    var data: Dictionary = parser.data
    var version = data.get("version")
    if typeof(version) != TYPE_INT and typeof(version) != TYPE_FLOAT:
        return {}
    if version != 1:
        return {}
    var value = data.get("score")
    if typeof(value) != TYPE_INT and typeof(value) != TYPE_FLOAT:
        return {}
    var number: float = float(value)
    if not is_finite(number) or number < 0 or number > 9999 or number != floor(number):
        return {}
    return {"version": 1, "score": int(number)}

func _ready() -> void:
    assert(decode_score('{"version":1,"score":20}').get("score") == 20)
    assert(decode_score('{"version":1,"score":"20"}').is_empty())
    assert(decode_score('{"version":1,"score":2.5}').is_empty())
    assert(decode_score('{"version":1,"score":-1}').is_empty())
    assert(decode_score('{"version":2,"score":20}').is_empty())
    assert(decode_score('{"version":true,"score":20}').is_empty())
    assert(decode_score('[]').is_empty())
    assert(decode_score('{').is_empty())
    assert(decode_score('{"version":1}').is_empty())
    print("存档格式检查完成")`,
      explanation: 'parse 处理文本格式，typeof 和范围处理业务契约。两层检查都需要；JSON 数值先确认是整数值再转型。',
      hints: ['先保证解析成功且顶层是 Dictionary，才能读取字段。', '不能先 int(value)：字符串、小数可能被悄悄转换。', '检查数字类型、is_finite、0..9999、number == floor(number)，最后构造规范结果。'],
      rubric: ['坏文本、顶层数组、缺字段、未知版本都被拒绝。', '拒绝字符串、负数和小数；合法数值输出为整数。', '本地执行全部断言，并解释格式检查和业务检查的不同。']
    },
    check: {
      title: '修复读档先清空文件', format: 'gdscript', validation: 'local',
      description: '以下代码用 WRITE 打开存档会截断文件，而且未经校验就应用分数。修复为主档→备份→默认值。沿用已写好的 decode_score，补入同一 Node 脚本。',
      starter: `func load_score() -> int:
    var file = FileAccess.open("user://score.json", FileAccess.WRITE)
    var data = JSON.parse_string(file.get_as_text())
    return int(data["score"])`,
      answer: `func read_valid(path: String) -> Dictionary:
    if not FileAccess.file_exists(path):
        return {}
    var file := FileAccess.open(path, FileAccess.READ)
    if file == null:
        push_warning("无法读取：" + path)
        return {}
    var text: String = file.get_as_text()
    var read_error: Error = file.get_error()
    file.close()
    if read_error != OK:
        return {}
    return decode_score(text)

func load_score() -> int:
    var data: Dictionary = read_valid("user://score.json")
    if not data.is_empty():
        print("使用主档")
        return int(data["score"])
    data = read_valid("user://score.backup.json")
    if not data.is_empty():
        push_warning("主档不可用，已读取备份")
        return int(data["score"])
    push_warning("无有效存档，使用默认分数 0")
    return 0`,
      explanation: '读取要用 READ，且先检查打开失败。恢复过程只读文件，不把坏主档复制到好备份；应用状态发生在读取验证之后。',
      hints: ['查 WRITE 的行为：它会把已有文件清空。', '抽出 read_valid，让所有来源都经过同一个解码器。', '按主档、备份顺序返回有效分数，最后才用默认值；保留恢复提示。'],
      rubric: ['读取不再截断文件，且 open 为 null 时有处理。', '破坏主档、保留分数 20 的备份后，本地重启确实恢复 20。', '主备都无效时返回默认值并提示，原备份没有被错误读取流程改写。']
    },
    writing: {
      title: '从头写独立的音量设置校验', format: 'gdscript', validation: 'local', starter: '',
      description: '换题为设置：{"version":1,"volume":0.5,"muted":false}。完整写 Node 脚本与 decode_settings，volume 必须为有限数字且在 0..1，muted 必须布尔值；非法返回空字典。至少测试合法值、音量字符串、越界、错误 muted 类型。',
      answer: `extends Node

func decode_settings(text: String) -> Dictionary:
    var parser := JSON.new()
    if parser.parse(text) != OK or not parser.data is Dictionary:
        return {}
    var data: Dictionary = parser.data
    var version = data.get("version")
    if typeof(version) != TYPE_INT and typeof(version) != TYPE_FLOAT:
        return {}
    if version != 1 or typeof(data.get("muted")) != TYPE_BOOL:
        return {}
    var value = data.get("volume")
    if typeof(value) != TYPE_INT and typeof(value) != TYPE_FLOAT:
        return {}
    var volume: float = float(value)
    if not is_finite(volume) or volume < 0.0 or volume > 1.0:
        return {}
    return {"version": 1, "volume": volume, "muted": data["muted"]}

func _ready() -> void:
    assert(decode_settings('{"version":1,"volume":0.5,"muted":false}').get("volume") == 0.5)
    assert(decode_settings('{"version":1,"volume":"0.5","muted":false}').is_empty())
    assert(decode_settings('{"version":1,"volume":1.5,"muted":false}').is_empty())
    assert(decode_settings('{"version":1,"volume":0.5,"muted":"false"}').is_empty())
    print("设置格式检查完成")`,
      explanation: '这次允许小数，不应照搬分数的整数限制。校验遵循新契约，不能只是替换变量名。',
      hints: ['把设置字段的类型和合法区间先写下来。', 'volume 允许小数；muted 使用 TYPE_BOOL 严格检查。', '复用解析顺序，删除整数性检查，保留有限性和范围检查。'],
      rubric: ['从空白完成脚本，音量 0.5 可接受，小数不被误拒绝。', '四类测试在本地执行，字符串 false 不被当成布尔值。', '解释设置与分数校验规则的差别，并保留无效数据不应用的边界。']
    }
  },
  {
    id: 'G13', stage: 4, title: '安排关卡节奏，让玩家自己学会',
    objective: '围绕同一机制安排安全练习、组合挑战和休息，观察玩家能否不听讲解完成第一目标。',
    subtitle: '第 7 周 · 约 5 小时，其中至少 3 小时搭建和试玩关卡',
    paragraphs: [
      '先让玩家在低风险环境做出一次核心动作，再把同一动作放进有选择的场景。新增元素一次只引入一个。',
      '引导不是一屏说明书：让目标可见、操作可尝试、结果有反馈。失败后应知道下一次可以怎么改。',
      '节奏可以交替紧张与恢复。不要把等待或重复走路当作延长时长的主要办法。',
      '写下预期，再不解释地观察一位玩家；记录停顿和误解，不能只问“好不好玩”。'
    ],
    terms: [['引导', '通过场景和反馈帮助玩家学习。例如先放一枚安全可收集物，再出现带危险的收集路线。'], ['节奏', '体验中紧张、练习和恢复的安排。例如挑战后给一个安全出口，而非连续堆敌人。'], ['可供性', '物体外观暗示可能的操作。例如像按钮的形状让人愿意点击，但仍需测试是否看得懂。'], ['灰盒', '先用简单几何形状搭可玩关卡，验证路径与机制，暂不投入精细美术。']],
    example: `60 秒引导草案（收集并撤离）：
0–15 秒：安全起点可见第一枚晶体，尝试移动和拾取。
15–35 秒：出口亮起，并显示“还差 1 枚”；第二枚旁有慢速危险。
35–60 秒：玩家选择短而危险或长而安全的路线，到达出口。
观察点：第一次移动、第一次拾取、第一次理解出口条件的时间。
若观察者开口提示，记录提示位置；不把该段计为独立学会。`,
    exampleNote: '时间是设计假设，不是强制把玩家锁在关卡里。实际游玩比草案快或慢都要记录原因。',
    quiz: { question: '玩家第一次接触机制就连续失败，优先怎么改？', choices: ['先加更多说明文字', '移除所有失败条件直到结尾', '先提供可观察结果的低风险练习，再逐步加挑战'], answer: 2, explanation: '先建立动作和结果的联系，再增加负担；改动仍需实际玩家验证。' },
    prerequisites: [{ label: 'G07：核心循环与难度', href: '#course=game&lesson=G07', note: '以已选定核心机制为关卡中心。' }, { label: 'G12：失败与恢复', href: '#course=game&lesson=G12', note: '失败后保留清晰重试路径，不让恢复本身阻挡学习。' }],
    ai: '让 AI 从草案中找一次引入过多规则的位置，并提出两种较小修改。由你选一项搭灰盒，依据玩家行为而不是 AI 评价决定是否保留。',
    deliverable: '一段约 60–90 秒可独立理解的开场、三段节奏图、一次无口头引导观察记录和一个基于证据的改动。',
    lab: { title: '做一个无需你站旁边解释的开场', steps: [
      '复制当前选定原型的关卡场景作为 tutorial.tscn，保留开始、失败和重开。用 Polygon2D、Area2D 和已有物件搭灰盒。',
      '在纸上标三个区域：安全练习、单一挑战、选择与出口。为每区写“玩家要做什么”和“系统如何反馈”，每区只教一个新增要点。',
      '把第一目标放到起点视野内；用已有 Label 显示一个短目标，操作成功后更新，不连续堆教程弹窗。',
      '自己按从未玩过的顺序检查路径、回退和失败重试，再请一位未参与开发的人试玩；开始后不解释玩法，卡住时记录再决定是否帮助。',
      '记录带时间的位置/动作/结果；选一个可复现误解，只改一个引导线索，保存改前后的场景差异。',
      '让另一位未看过版本的人试改后开场，比较同一观察点；样本少只报告观察，不宣称已普遍有效。'
    ], verify: '本地实际试玩，提供开场录屏和带时间的行为记录。自评依据目标是否可见、动作是否有反馈和玩家证据，不靠关键词判设计正确。' },
    sources: [{ title: 'Godot：场景和节点', url: 'https://docs.godotengine.org/en/stable/getting_started/step_by_step/nodes_and_scenes.html' }, { title: 'Godot：2D 游戏中的界面', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/06.heads_up_display.html' }],
    practice: {
      title: '把一个核心动作拆成三段体验', format: 'markdown', validation: 'review',
      description: '为自己的已选机制写三段开场，每段填场景、玩家动作、反馈、可能误解和观察办法。不要增加第二个核心机制。',
      starter: `核心动作：
第一段（安全尝试）：场景 / 动作 / 反馈 / 可能误解 / 观察办法
第二段（单一挑战）：场景 / 动作 / 反馈 / 可能误解 / 观察办法
第三段（有选择的应用）：场景 / 动作 / 反馈 / 可能误解 / 观察办法
暂不加入的功能：`,
      answer: `核心动作：收集两枚晶体后撤离。
第一段：起点旁一枚晶体；移动接触；计数变为 1/2；可能误认背景装饰；记录是否主动走向它和首次拾取时间。
第二段：慢速危险守着第二枚；等待空隙再进入；受击文字和生命变化；可能不知道危险节奏；记录受击前后是否改变动作。
第三段：回出口有短危险路/长安全路；选择并撤离；出口开启、结算；可能不理解还差几枚；记录看目标和到出口的动作顺序。
暂不加入：商店、技能树、第二种敌人。
这只是草案，需在本地关卡和玩家记录中检验。`,
      explanation: '动作、反馈和观察点要连起来，才知道关卡究竟教会了什么。答案没有唯一布局，量规关注可检验关系。',
      hints: ['先写一句核心动作，不要从美术主题开始。', '第一段去掉伤害，第二段只增加一种风险。', '每段补“看到什么动作才说明学会”，避免只写“玩家理解了”。'],
      rubric: ['三个段落围绕同一机制，第一段能安全尝试。', '每段明确可观察动作、系统反馈和潜在误解。', '有能在自己场景执行的观察点，而非抽象评价词。']
    },
    check: {
      title: '修复开场一次教六件事', format: 'markdown', validation: 'review',
      description: '下面的引导计划会增加认知负担，也没有可检验证据。重排成三段，并明确如何判断改动有用。',
      starter: `错误开场：
进入即弹窗讲移动、冲刺、背包、合成、闪避、连击。
关闭弹窗后立刻出现三种敌人，失败从长走廊起点重来。
为了凑够十分钟，每次重试强制走 90 秒。
验收：作者自己通关，并询问朋友“是不是很酷”。`,
      answer: `修订：
1. 先只保留移动和拾取，在安全区域完成一次，其他系统本版本不出现。
2. 引入一种慢速危险，失败可在本区域 5 秒内重试，保留目标提示。
3. 用熟悉机制提供两条路线和出口，通关后结束开场。
不以重复路程补时长；后续长度来自 G16 的完整关卡与选择。
验证：请未参与开发者不听讲解地玩，记录首次拾取、第一次失败后重试和出口理解的时间/动作。
若需作者提示，记录提示前的卡点；修改后由另一位新玩家复测同一点。
附自己的两次观察记录，不能用本示例代替证据。`,
      explanation: '修复内容量、失败成本和验证方式三个问题。让作者能通关不能证明新玩家能理解。',
      hints: ['区分本版本必须掌握的动作和可推迟的系统。', '把重试位置放近，让玩家能马上验证下一次尝试。', '将“酷不酷”改成时间、动作和是否求助的记录。'],
      rubric: ['删除或推迟多余系统，并写出三段具体安排。', '失败重试成本有明确上限，未用等待凑时长。', '提供自己的无口头讲解观察证据，并承认提示影响。']
    },
    writing: {
      title: '从空白设计另一种开场', format: 'markdown', validation: 'review', starter: '',
      description: '换题：游戏核心是“按住蓄力、松开发射”。从空白设计 60–90 秒开场，含三段、失败恢复、一个可观察误解和一项复测。不要照搬收集晶体布局。',
      answer: `目标：让玩家独立做出短蓄力和长蓄力，并据距离选择。
安全段：近处大靶，无失败；按住时显示蓄力条，松开后显示落点。
挑战段：远处大靶，需要更长蓄力；未命中立即补弹，可原地重试。
选择段：近大靶低分、远小靶高分，有限弹药但可重开本段。
可能误解：玩家一直点按，以为长距离来自连点。观察其按住时长和看蓄力条的动作。
复测：若两次都只连点，在安全段加“按住→松开”的动态提示；保留其他条件，请新玩家试，看是否主动长按。
证据：保存自己的场景截图、试玩动作记录及改动前后差异；时间仅为目标范围。`,
      explanation: '设计迁移关注新的动作和反馈关系。相同三段方法服务不同机制，并不要求一种固定美术或路线。',
      hints: ['先找这个机制最容易被误解的操作：按住与点击。', '安全段让蓄力时间与落点关系可见。', '第三段给风险收益选择，失败可快速恢复；复测只改一项。'],
      rubric: ['完整三段体现蓄力机制，包含近远或风险收益选择。', '失败恢复和一个具体误解都能在场景中复现。', '复测有改动、观察指标和自己的证据，不只说“更有趣”。']
    }
  },
  {
    id: 'G14', stage: 4, title: '用界面、声音和反馈说明结果',
    objective: '让一次操作得到清晰反馈，并保证静音、键盘操作和非颜色线索仍能理解游戏。',
    subtitle: '第 7 周 · 约 5 小时，其中至少 3 小时接入并测试反馈',
    paragraphs: [
      '反馈先回答“发生了什么”：受击显示生命变化和短文字，成功显示结果。音效是补充，不应成为唯一线索。',
      '界面与游戏状态使用同一份数据；暂停、失败和重开后都调用同一个刷新入口。',
      '按钮要能用键盘聚焦和触发；提供静音，避免只靠红绿区分状态，闪烁与屏幕震动保持可关闭。',
      '先测试窗口大小、静音和不用鼠标三种条件，再细调装饰。收集真实问题，不许用“看着不错”代替验收。'
    ],
    terms: [['HUD', '游戏进行时显示的信息，例如生命、剩余时间和当前目标。'], ['焦点', '当前会接收键盘操作的界面控件。例如按钮 grab_focus 后可用确认键触发。'], ['冗余反馈', '同一结果用不同渠道表达。例如受击同时显示数字和文字，静音仍能理解。'], ['可访问性', '减少不同使用条件下的障碍。例如可调声音、清晰文字和键盘导航，让更多玩家能操作。']],
    example: `extends Control
@onready var status_label: Label = $VBoxContainer/Status
@onready var restart: Button = $VBoxContainer/Restart
@onready var sound: AudioStreamPlayer = $HitSound
var muted: bool = false

func _ready() -> void:
    restart.grab_focus()

func show_hit(hp: int) -> void:
    status_label.text = "受到伤害，剩余生命：%d" % hp
    if not muted and sound.stream != null:
        sound.play()`,
    exampleNote: '本例需要 Control 根节点、VBoxContainer 下的 Label（Status）和 Button（Restart），根下 AudioStreamPlayer（HitSound）。静音仍保留文字。声音素材必须自制或确认许可。',
    quiz: { question: '玩家关闭声音后无法知道受伤，哪项修复最合适？', choices: ['禁止玩家静音', '再加一个更大的受击音效', '同时显示生命变化和简短受伤文字'], answer: 2, explanation: '关键信息应有可见替代；提高音量不能解决静音条件下的信息缺失。' },
    prerequisites: [{ label: 'G11：状态与显示分工', href: '#course=game&lesson=G11', note: 'HUD 读取结果，不独立维护一份生命值。' }, { label: 'G13：动作与反馈', href: '#course=game&lesson=G13', note: '反馈帮助玩家理解自己的操作。' }],
    ai: '请 AI 按静音、仅键盘、较小窗口列出检查项。你在本地逐项操作，自己判断信息是否仍能理解，不让 AI 凭截图宣称可访问性已完成。',
    deliverable: '可键盘操作的结果界面、独立静音选项、非颜色状态提示，以及三种条件的实测记录。',
    lab: { title: '让一次失败始终说得清楚', steps: [
      '建 FeedbackTest：Control 根，VBoxContainer 下放 Status（Label）、Restart（Button）、Mute（CheckButton），根下放 HitSound（AudioStreamPlayer）。按钮文字分别写“重开”“静音”。',
      '使用示例路径与 show_hit；给 HitSound 指定一段自己录制或明确可用的短音效，记录来源。没有素材时先验证文字，不冒充已测声音。',
      '在 _ready 连接 Mute.toggled 到设置 muted 的函数，连接 Restart.pressed 到已有重开流程；用 show_hit(2) 测试，静音开启后应没有播放但仍显示文字。',
      '把 VBoxContainer 放在适应窗口的容器内，给根 Control 设 Full Rect；缩小窗口，检查文字不被裁掉、按钮不重叠。',
      '放下鼠标，用 Tab/Shift+Tab 和确认键遍历并触发全部按钮；失败界面出现时给重开按钮 grab_focus。',
      '接回真实失败流程，分别录制正常、静音、仅键盘情况；为受击/成功加入不同文字或形状，不只区分红绿。'
    ], verify: '本地测试输入、声音和窗口布局。网页只记录代码/自查，未打开 Godot 时不会显示运行通过；若未配音效，明确标记该项尚未完成。' },
    sources: [{ title: 'Godot：Control 焦点与布局', url: 'https://docs.godotengine.org/en/stable/classes/class_control.html' }, { title: 'Godot：AudioStreamPlayer', url: 'https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html' }, { title: 'Godot：UI 键盘与手柄导航', url: 'https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html' }],
    practice: {
      title: '让受击反馈支持静音', format: 'gdscript', validation: 'local',
      description: '在指定 FeedbackTest 节点结构中补完 show_hit 和 _ready：勾选 Mute 时更新 muted；调用 show_hit(2) 时文字始终显示，声音仅在未静音且有素材时播放。',
      starter: `extends Control
@onready var status_label: Label = $VBoxContainer/Status
@onready var restart: Button = $VBoxContainer/Restart
@onready var mute_box: CheckButton = $VBoxContainer/Mute
@onready var sound: AudioStreamPlayer = $HitSound
var muted: bool = false

func _ready() -> void:
    pass

func show_hit(hp: int) -> void:
    pass`,
      answer: `extends Control
@onready var status_label: Label = $VBoxContainer/Status
@onready var restart: Button = $VBoxContainer/Restart
@onready var mute_box: CheckButton = $VBoxContainer/Mute
@onready var sound: AudioStreamPlayer = $HitSound
var muted: bool = false

func _ready() -> void:
    muted = mute_box.button_pressed
    mute_box.toggled.connect(_on_mute_toggled)
    restart.grab_focus()
    show_hit(2)

func _on_mute_toggled(value: bool) -> void:
    muted = value
    if muted:
        sound.stop()

func show_hit(hp: int) -> void:
    status_label.text = "受到伤害，剩余生命：%d" % hp
    if not muted and sound.stream != null:
        sound.play()`,
      explanation: '文字不放在声音条件里；静音开启时停止已经在播放的音效。再次测试 show_hit 可通过调试器调用或临时连接测试按钮。',
      hints: ['先无条件更新 Label，再写声音条件。', 'toggled 发出的布尔值可以直接保存到 muted。', '在静音回调中 stop；初始化要读取 CheckButton 的当前值。'],
      rubric: ['静音前后调用 show_hit(2) 都显示明确生命和受击文字。', '有合法音效时未静音可播放；勾选静音会停止，后续调用不播放。', '本地检查节点路径、初始静音状态和键盘初始焦点，记录尚未实测的项。']
    },
    check: {
      title: '修复一个不能靠键盘理解的失败界面', format: 'markdown', validation: 'review',
      description: '给这份错误 UI 方案做最小修订，并列出实际操作验收。不要把可访问性简化成“换个颜色”。',
      starter: `失败方案：
受击只把边框变红，失败只播放一段语音。
重开按钮没有文字，且 focus_mode = FOCUS_NONE。
静音按钮只隐藏图标，声音仍在播放。
窗口按 1920×1080 固定摆放，低分辨率不测。
验收：作者用鼠标玩一遍即可。`,
      answer: `最小修订：
- 受击显示“剩余生命：n”和受伤短文字；失败显示“本局失败”与重开说明。
- 重开按钮标注“重开”，允许键盘焦点；失败界面显示后 grab_focus。
- 静音开关实际更新声音开关并 stop 当前音效，文字反馈保留。
- 使用 Container 与锚点布局；检查小窗口和较长中文目标。
实测：
1. 关闭全部声音，仍能知道受击、失败和如何重开。
2. 不用鼠标，Tab/Shift+Tab 可到达每个控件，确认键可重开。
3. 将窗口缩到项目支持的最小大小，按钮和目标不重叠、不裁切。
附自己的三项操作记录；截图只证明外观，不能证明键盘或声音行为。`,
      explanation: '每个修订对应一项障碍和可操作的验收；不能只用截图证明声音与输入正确。',
      hints: ['先找声音、颜色、鼠标三种唯一渠道。', '每种关键结果至少提供文字，按钮要有语义和焦点。', '验收写成具体输入和观察结果，并在自己的工程执行。'],
      rubric: ['为受击、失败提供非颜色且静音可用的信息。', '写出并实测焦点到达、确认触发和静音实际停止行为。', '有小窗口记录，未用一张截图替代全部操作证据。']
    },
    writing: {
      title: '从头写胜利结算提示', format: 'gdscript', validation: 'local', starter: '',
      description: '新建 Control 场景，子节点 VBoxContainer 下放 Summary（Label）和 Again（Button）。从空白写脚本：show_result(coins, seconds) 显示“收集 n 枚，用时 s 秒”；每次显示结果时把焦点给 Again，按按钮把提示改为“准备下一局”。声音非必要，不需要新框架。',
      answer: `extends Control
@onready var summary: Label = $VBoxContainer/Summary
@onready var again: Button = $VBoxContainer/Again

func _ready() -> void:
    again.text = "再来一局"
    again.pressed.connect(_on_again_pressed)
    show_result(3, 42.5)

func show_result(coins: int, seconds: float) -> void:
    summary.text = "收集 %d 枚，用时 %.1f 秒" % [coins, seconds]
    again.grab_focus()

func _on_again_pressed() -> void:
    summary.text = "准备下一局"`,
      explanation: '新题独立组合节点引用、格式化文字、信号和焦点。实际重开场景由已有游戏流程接入，本题不假装已完成场景切换。',
      hints: ['先核对节点树与路径，按钮文字不能只靠图标。', '用 %d 和 %.1f 格式化两个数据，用数组传入。', '在 show_result 设置焦点，pressed 回调更新提示；用键盘验证。'],
      rubric: ['完整手写脚本，数值 3 与 42.5 按要求显示。', '再次调用 show_result 后焦点回到 Again，确认键可触发提示变化。', '静音和不用鼠标仍能完成本题；没有声称尚未接入的重开已成功。']
    }
  },
  {
    id: 'G15', stage: 4, title: '管理资源和场景的生命周期',
    objective: '区分节点与资源，避免反复创建却不释放；用可复现的循环观察资源与节点数量。',
    subtitle: '第 8 周 · 约 5 小时，其中至少 3 小时测量自己的场景',
    paragraphs: [
      '节点负责场景行为，资源保存纹理、声音、场景等数据。同一资源可能被多个节点引用，不必每个对象复制一份。',
      'preload 在脚本加载时准备固定资源，load 在调用时加载；不要把重复 load 放进每帧函数。',
      'remove_child 只是移出树；不用的节点通常要 queue_free。清掉一个节点不等于所有共享纹理也立刻释放。',
      '先做重复进入、退出的测量。若确有加载卡顿再学后台加载，未完成时不要立刻取结果造成阻塞。'
    ],
    terms: [['Resource', '引擎使用的数据对象，例如 Texture2D、AudioStream 和 PackedScene。多个节点可共享同一个资源。'], ['PackedScene', '保存好的场景资源。instantiate() 创建节点实例，加载资源本身并不等于把节点加进场景。'], ['引用', '某处仍然持有对象。纹理仍被 Sprite2D 或变量持有时，删掉另一个节点不代表纹理已无人使用。'], ['生命周期', '从创建、使用到释放的过程。queue_free 把节点安排到帧末删除，而非立即移除。']],
    example: `extends Node2D
const ENEMY_SCENE = preload("res://enemy.tscn")
@onready var enemies: Node2D = $Enemies

func spawn_enemy() -> void:
    var enemy = ENEMY_SCENE.instantiate()
    enemies.add_child(enemy)

func clear_enemies() -> void:
    for child in enemies.get_children():
        child.queue_free()`,
    exampleNote: '先在根节点下创建名为 Enemies 的 Node2D。清理只遍历这个容器，界面和玩家仍然保留。场景资源仍由 ENEMY_SCENE 持有，节点清空后，贴图内存可能继续被共享使用。',
    quiz: { question: '对敌人调用 remove_child(enemy) 后，哪个说法正确？', choices: ['敌人已被销毁且所有纹理释放', '敌人离开场景树，但对象可能仍存在', '所有引用会自动变成 null'], answer: 1, explanation: '移出树和释放对象是两件事。需要销毁的节点应明确 queue_free，并考虑其他资源引用。' },
    prerequisites: [{ label: 'G02：场景和节点', href: '#course=game&lesson=G02', note: '先分清保存的场景与运行中的实例。' }, { label: 'G10：共享数据与引用', href: '#course=game&lesson=G10', note: '复制容器不代表所有资源都已独立。' }],
    ai: '让 AI 列出资源从哪里加载、由谁持有、何时释放。你用 Remote 场景树和监视器观察 20 次循环，不接受“用了 queue_free 所以一定无泄漏”的结论。',
    deliverable: '一段可重复生成/清理的场景、20 次循环的节点/资源监视记录，以及有证据的一个修复或“暂不优化”的判断。',
    lab: { title: '重复生成和清理，观察真实变化', steps: [
      '新建 enemy.tscn：Node2D 根，子 Polygon2D 画一个小三角形。再建 LifecycleTest（Node2D）根，子 Enemies（Node2D），测试脚本只操作该容器。',
      '将 practice 答案挂在 LifecycleTest，连接已有 UI 按钮或用 Input Map 添加 spawn_test/clear_test，按键调用生成和清理函数；不要在 _process 中持续创建。',
      '运行后切到 Remote 场景树，生成 10 个节点，清理后等至少下一帧确认 Enemies 为空；记录清理前后的节点数。',
      '打开 Debugger > Monitors，记录首次进入稳定后的对象/资源数量及 20 次循环后数值。缓存和常量可能保留资源，不能要求所有读数立刻回到零。',
      '查找每帧 load、只 remove_child 不 free、残留数组引用等问题；只修一个已观察到的问题，再以相同循环复测。',
      '在真实原型重复进入/退出关卡，确认加载资源路径在导出包仍有效。若未观察到卡顿或持续增长，记录证据后停止，不提前加对象池或后台加载框架。'
    ], verify: '本地 Remote 树和监视数据才是证据；网页不能测量游戏内存。清理后的节点数、资源数和进程内存不是同一指标，应分别描述。' },
    sources: [{ title: 'Godot：Resources', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html' }, { title: 'Godot：Node 释放与移出树', url: 'https://docs.godotengine.org/en/stable/classes/class_node.html' }, { title: 'Godot：后台加载', url: 'https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html' }],
    practice: {
      title: '补完专用敌人容器的清理', format: 'gdscript', validation: 'local',
      description: '按实验节点结构补齐代码：每次生成 10 个 Enemy，清理时仅释放 Enemies 内的节点。清理后至少等下一帧，再观察容器数量。',
      starter: `extends Node2D
const ENEMY_SCENE = preload("res://enemy.tscn")
@onready var enemies: Node2D = $Enemies

func spawn_batch() -> void:
    pass

func clear_batch() -> void:
    pass`,
      answer: `extends Node2D
const ENEMY_SCENE = preload("res://enemy.tscn")
@onready var enemies: Node2D = $Enemies

func spawn_batch() -> void:
    for index in range(10):
        var enemy = ENEMY_SCENE.instantiate()
        enemy.position = Vector2(20 + index * 25, 100)
        enemies.add_child(enemy)

func clear_batch() -> void:
    for enemy in enemies.get_children():
        enemy.queue_free()

func _ready() -> void:
    spawn_batch()
    assert(enemies.get_child_count() == 10)
    clear_batch()
    await get_tree().process_frame
    assert(enemies.get_child_count() == 0)
    print("节点生成与清理检查完成")`,
      explanation: '专用容器防止误删 HUD 或玩家；queue_free 是帧末操作，不在调用后立刻断言数量为零。',
      hints: ['instantiate 得到节点后必须 add_child 到 Enemies。', '遍历 enemies.get_children，而非根节点所有子节点。', '清理用 queue_free；测试中 await 下一 process_frame 再检查。'],
      rubric: ['正常生成 10 个节点，位置不同且属于 Enemies。', '下一帧后容器为 0，同时 HUD/其他根下节点未被删除。', '本地断言执行，并说明场景资源常量仍然存在，不把节点释放等同全部内存归零。']
    },
    check: {
      title: '修复看似清空却留下对象', format: 'gdscript', validation: 'local',
      description: '错误实现只移出节点，old_enemies 又一直持有它们。改成真正安排销毁并清掉无用引用，连续运行 20 轮观察。沿用已有 enemies 容器。',
      starter: `var old_enemies: Array[Node] = []

func clear_batch() -> void:
    for enemy in enemies.get_children():
        enemies.remove_child(enemy)
        old_enemies.append(enemy)`,
      answer: `var old_enemies: Array[Node] = []

func clear_batch() -> void:
    for enemy in enemies.get_children():
        enemy.queue_free()
    for enemy in old_enemies:
        if is_instance_valid(enemy) and not enemy.is_queued_for_deletion():
            enemy.queue_free()
    old_enemies.clear()

# 旧列表清理完成并重启测试后，可删掉不再使用的变量和迁移清理分支。`,
      explanation: 'Node 不靠普通引用计数自动释放。旧代码已制造的孤立节点也需要显式清理；最小修复是停止保留并销毁不再使用的对象。',
      hints: ['Remote 树看不到，并不证明对象已销毁。', 'remove_child 不负责释放 Node，保留列表也没有后续用途。', '新实现 queue_free；已产生的旧列表要逐个检查有效性并释放，再清空。'],
      rubric: ['指出移出树与销毁的差别，以及 old_enemies 的残留问题。', '修复为销毁不再使用的节点，并说明如何处理已产生的旧列表。', '附相同 20 轮循环的本地观测，不仅凭容器为空断言不存在泄漏。']
    },
    writing: {
      title: '从头写只保留一个预览图的界面', format: 'gdscript', validation: 'local', starter: '',
      description: '准备 res://preview_a.png 与 preview_b.png 两张自制图片。新建 Node2D 根，子 Sprite2D 命名 Preview。完整手写脚本：show_preview(path) 加载 Texture2D 并替换同一个 Sprite；无效资源返回 false 且保留旧图；clear_preview 清空纹理。不在每帧加载。',
      answer: `extends Node2D
@onready var preview: Sprite2D = $Preview

func show_preview(path: String) -> bool:
    if not ResourceLoader.exists(path, "Texture2D"):
        return false
    var candidate = load(path)
    if not candidate is Texture2D:
        return false
    preview.texture = candidate
    return true

func clear_preview() -> void:
    preview.texture = null

func _ready() -> void:
    assert(show_preview("res://preview_a.png"))
    var previous = preview.texture
    assert(not show_preview("res://missing.png"))
    assert(preview.texture == previous)
    assert(show_preview("res://preview_b.png"))
    assert(get_child_count() == 1)
    previous = null
    clear_preview()
    assert(preview.texture == null)
    print("预览替换检查完成")`,
      explanation: '复用一个显示节点即可，不必每次创建新 Sprite。只在选择变化时加载；清引用不保证进程内存读数立刻下降，仍要观察实际数据。',
      hints: ['先验证资源存在和加载后的类型，成功后再替换旧纹理。', '复用 $Preview，不用 add_child 创建更多显示节点。', '测试无效路径时保留 previous 对比，最后清掉测试临时引用。'],
      rubric: ['从空白写出加载、替换、清空和错误处理，场景始终只有一个 Preview。', '有效/无效/切换/清空四个流程在本地验证；坏路径不会清掉旧图。', '无每帧 load，并区分纹理引用被清除与所有缓存立即释放。']
    }
  },
  {
    id: 'G16', stage: 4, title: '合并团队工作，完成十分钟体验',
    objective: '用清楚的交付边界、小步合并和完整流程测试，把团队成果变成一个能从头玩到尾的版本。',
    subtitle: '第 8 周 · 约 5 小时，其中至少 3 小时集成与完整游玩',
    paragraphs: [
      '分工按可验收成果，例如“失败后重开保留音量设置”，而不只写“甲负责代码、乙负责美术”。',
      '共同修改场景前先约定拥有者和接口；短分支、小提交、频繁集成，比最后一天合并整套工程更容易排错。',
      '约十分钟是完整体验的目标，不是用等待凑时间。开始、引导、挑战、结算、失败与重开都要连通。',
      '合并后从干净工作副本启动，再完整玩一次。记录实际时长和中断点；没测的项目明确标记待测。'
    ],
    terms: [['集成', '把各人的改动放到同一个可运行版本，并检查它们能一起工作。单独能运行不代表合并后能运行。'], ['合并冲突', '两个改动触及同一部分时，Git 需要人决定最终内容。例如两人都改了同一个场景节点。'], ['冒烟测试', '快速检查最关键流程是否还通。例如启动、开始、失败、重开和退出，先发现明显阻断。'], ['完成定义', '团队事先约定什么证据算完成。例如有提交号、可打开工程和一段完整流程录屏。']],
    example: `交付卡：失败后可重开
拥有者：队员 A；影响：game.gd、result.tscn。
输入：本局生命降到 0；输出：结果界面可键盘聚焦重开。
状态归属：Game 保存局内得分；Settings 保存音量，不被重开清除。
验收：失败→重开 5 次，每次得分归零、音量不变、无重复敌人。
合并顺序：先约定结果信号，再接 UI，最后由未编写此卡的人验证。
证据：记录本队提交号、运行版本及实际录屏位置。`,
    exampleNote: '交付卡是可执行约定，不是已经完成的测试。独立学习者可以用两条短分支模拟团队修改，仍要从干净副本验证。',
    quiz: { question: '两位队员分别演示功能正常，合并后应怎样验收？', choices: ['直接认定整局已经通过', '只检查没有 Git 冲突', '运行合并版本并完成关键流程和一整局'], answer: 2, explanation: '接口、场景路径和状态可能在合并后相互影响；无文本冲突也不代表行为一致。' },
    prerequisites: [{ label: 'G04：Git 与打包', href: '#course=game&lesson=G04', note: '沿用小提交和可回退版本。' }, { label: 'G13：开场与节奏', href: '#course=game&lesson=G13', note: '完整体验从已经实测的开场开始。' }, { label: 'G14：结果与重开 UI', href: '#course=game&lesson=G14', note: '核心流程必须支持失败和恢复。' }, { label: 'G15：反复进入与清理', href: '#course=game&lesson=G15', note: '检查多次重开没有残留对象。' }],
    ai: '让 AI 阅读小范围差异，列出可能受影响的场景路径和信号连接。合并决策、冲突含义与完整游玩由人负责，不能让 AI 只选“全部保留”。',
    deliverable: '一个约 10 分钟完整体验版本、团队交付卡、干净副本启动记录、完整游玩时长与阻断清单；未完成项如实标记。',
    lab: { title: '交付一个别人能从头玩完的版本', steps: [
      '冻结本轮范围：列开始→开场→挑战→结算和失败→重开的流程图；选择约 10 分钟目标，先不加联网、商店或额外引擎。',
      '每个成果写交付卡，指定文件/场景拥有者、输入输出、状态归属和验收；同一 .tscn 尽量由一人编辑，跨文件接口先约定。',
      '建立小分支，每完成一张卡就提交和集成。合并冲突时用编辑器打开最终场景，核对节点、信号、资源路径；不要把两段冲突文本一起留下。',
      '从新的干净工作副本检出该提交，用约定的 Godot 版本导入，执行启动/失败/重开/退出冒烟测试；忽略 .godot 缓存，但保留应跟踪的 .uid、场景和源资源。',
      '由未编写该系统的人从头玩到结尾，记录真实时长、求助、重复路程和中断；修阻断后重新跑受影响流程，不靠空等补足十分钟。',
      '打包里程碑版本并标提交号、引擎版本、启动方式、操作和已知问题；保存完整游玩证据。若尚不足十分钟或仍有阻断，清楚标记实际范围，下一轮继续修。'
    ], verify: '必须检查合并后的同一版本，而非每人各自演示。验收含可启动包、干净导入和实际完整游玩；网页不把计划或提交说明当作运行通过。' },
    sources: [{ title: 'Godot：版本控制', url: 'https://docs.godotengine.org/en/stable/tutorials/best_practices/version_control_systems.html' }, { title: 'Godot：导出项目', url: 'https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html' }, { title: 'Godot：暂停与处理模式', url: 'https://docs.godotengine.org/en/stable/tutorials/scripting/pausing_games.html' }, { title: 'Git：处理基本合并冲突', url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging' }],
    practice: {
      title: '把模糊分工写成可验收交付卡', format: 'markdown', validation: 'review',
      description: '为本队选一个具体成果写交付卡，至少包含拥有者、影响文件、输入输出、状态归属、验收操作和证据位置。独立学习可自己承担两个角色，但不要伪造队员或测试。',
      starter: `成果：
拥有者与协作人：
影响文件/场景：
输入 → 输出：
状态归属与接口：
验收操作与期望：
证据位置 / 待测项：`,
      answer: `成果：结算界面重开。
拥有者：负责 UI 的同学；协作：负责 Game 的同学，提交前填真实姓名。
文件：result.tscn、result.gd、game.gd；result.tscn 只由 UI 拥有者修改。
输入→输出：Game 发 round_finished(score)；UI 显示分数并发 restart_requested。
状态：Game 重置局内分数和敌人；音量由既有 Settings 保留，UI 不私自清空它。
验收：失败后键盘重开 5 次，分数每次归零、音量不变、敌人数不累积。
证据：在实际执行后填写提交号和录屏路径；执行前状态为待测。
先约定信号参数再分别修改，每张卡合并后运行冒烟测试。`,
      explanation: '交付卡让别人知道接什么、怎么检查、哪里不能随便改。示例是填写方法，自己的证据和负责人需要真实补齐。',
      hints: ['把“做 UI”缩成一个用户能够完成的动作。', '把输入输出具体到信号或函数参数，并指定谁保存状态。', '验收要能由另一位同学按步骤重复，证据写真实位置，未测就写待测。'],
      rubric: ['卡片对应一个具体成果，含真实文件、拥有者和明确输入输出。', '状态归属与接口约定足以让两个贡献分别实现后接上。', '验收可重复，实际证据与待测状态分开，没有用示例数据冒充完成。']
    },
    check: {
      title: '修复最后一天才合并的计划', format: 'markdown', validation: 'review',
      description: '找出下列计划的风险并重写最小集成顺序。必须包含冲突核对和合并后实测，不能只写“加强沟通”。',
      starter: `错误计划：
所有人从同一个旧压缩包开始，各自改 project.godot 和 main.tscn。
第 8 周最后一天，把最大的文件夹覆盖到主项目。
冲突一律选保留双方，不开编辑器检查。
每人说自己的功能能跑，就算合并版完成。
上传 .godot 缓存，其他资源到时缺了再找。
不足十分钟就加三分钟等待动画。`,
      answer: `修订顺序：
1. 用同一仓库和约定引擎版本，先提交当前可玩基线；本轮不按文件夹大小覆盖。
2. 明确主场景拥有者，其余人按交付卡修改小分支；先合并共同接口，再接各功能。
3. 有冲突时逐段理解双方意图；打开最终场景核对节点、信号、资源路径和项目设置。
4. 每次合并运行启动/失败/重开冒烟测试，阻断未解决不继续堆新功能。
5. 新副本导入源资源和场景，不跟踪 .godot 生成缓存，按官方规则保留 .uid。
6. 完整玩合并版本并记录真实时长；长度不足就报告范围和下一步可玩内容，不加空等。
证据：自己的提交号、冲突处理说明、干净副本结果和完整游玩记录；未执行的仍标待测。`,
      explanation: '小步集成让问题靠近产生它的改动。保留双方文本可能破坏场景结构，必须验证最终含义和实际运行。',
      hints: ['先避免多人同时大改同一场景，再固定共同基线。', '按接口到调用者的顺序合并，每次跑最短关键流程。', '干净副本可发现缺资源；完整一局可发现单功能演示看不到的状态问题。'],
      rubric: ['给出小步合并顺序、场景拥有者和冲突后的具体核对项。', '包含干净副本与合并版完整流程实测，记录实际版本。', '没有上传生成缓存代替源资源，也未用强制等待伪造十分钟体验。']
    },
    writing: {
      title: '从空白交付“暂停后继续”增量', format: 'markdown', validation: 'review', starter: '',
      description: '新题：在现有完整版本加入“暂停→继续”，由两位协作者分工。独立写交付卡、接口、合并顺序及验证表，覆盖计时/移动/静音设置与重开。实际在本地接入并补证据；不要求新造暂停框架。',
      answer: `增量：暂停后继续，保留本局进度。
卡 A（Game）：负责暂停状态；暂停时停止玩法移动与关卡计时，继续后恢复，不清空分数。
卡 B（UI）：负责暂停层与继续按钮；显示后键盘聚焦继续，静音仍可操作；UI 发 resume_requested 给 Game。
接口：Game 控制 paused；UI 只显示状态并发继续请求。若使用 SceneTree.paused，暂停层设 Process Mode=When Paused，切换入口必须在暂停时仍能接收输入。
顺序：提交可玩基线→约定接口→Game 最小实现与测试→接 UI→干净副本验证。
验证表：
- 移动途中暂停 3 秒：位置/关卡计时不变；继续后恢复。
- 暂停时只用键盘可继续；静音值在暂停和继续前后相同。
- 失败重开后无残留暂停状态，仍能开始新局。
- 连续暂停/继续 10 次，无重复信号回调。
交付：填写自己的提交号、引擎版本、每项实际结果和录屏；未执行项标待测，不宣称通过。`,
      explanation: '新成果仍依赖状态归属、接口和合并后的真实流程。暂停涉及处理模式，要查官方暂停文档并实际验证，不只把变量改为 true。',
      hints: ['先列暂停时哪些停止、哪些必须仍能操作。', '把 UI 请求与 Game 状态分开；注意暂停层自身的 Process Mode。', '验证除了正常继续，还要覆盖重开和连续切换，最后写真实证据。'],
      rubric: ['从空白给出两张职责清楚的卡、暂停/继续接口和合并顺序。', '验证表覆盖玩法冻结、可操作 UI、设置保留、重开和重复切换。', '按官方暂停处理模式实现后提供本地证据，未实测不标完成。']
    }
  }
];
