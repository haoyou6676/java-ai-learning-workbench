import { topic as t, subject } from './course-authoring.js';

const book = 'https://runestone.academy/ns/books/published/pythonds3/';

function lesson(title, goal, paragraphs, code, result, terms, quiz, practice, repair, [task, solution, output]) {
  return t(title, goal, paragraphs, code, result, terms, quiz, practice, repair, [task, code, solution, output]);
}

export const algorithmsDefinition = subject(
  'algorithms', '数据结构与算法', '从列表、映射和栈开始，练习查找、排序、图遍历与依赖规划。', 'main.py',
  '先完成 Python 中的循环、集合和函数。使用 Python 3.10 或更新版本，将代码保存为 UTF-8 的 main.py，执行 python main.py（Windows 可用 py main.py）。所有例题只使用标准库。',
  book, [
    ['列表、映射与成本', [
      t('列表下标与滑动窗口', '找出连续两天总时长最高的学习记录。', [
        '列表可以按下标读取。两天的窗口对应相邻的两个位置，窗口右端不超过最后一项时，这一对才完整。',
        '第一对先算好。窗口向右移动一格时减掉离开的数，再加上新进入的数，一次移动只需要两次加减。',
        '窗口长度固定以后，遍历一趟就能完成比较。若列表不足两项，应该直接返回 None，表示没有完整窗口。'
      ], `def best_pair(minutes):
    if len(minutes) < 2:
        return None
    window = minutes[0] + minutes[1]
    best = window
    for right in range(2, len(minutes)):
        window += minutes[right] - minutes[right - 2]  # 一项离开，一项进入
        best = max(best, window)
    return best

print(best_pair([15, 20, 10, 35]))
print(best_pair([12]))`, '45\nNone', [
        ['滑动窗口', '在相邻区间之间保留可以复用的计算结果。'],
        ['right - 2', '窗口右移时刚离开窗口的位置。'],
        ['None', '本题用它表示不存在完整窗口。']
      ], ['窗口从第二对移到第三对时，哪些项要变？', '减掉旧左端，加上新右端', '减掉旧右端，加上新左端', '原窗口内两项都保留', '两对之间有一项重叠，旧左端离开，新右端进入。'],
      ['把最后一天改为 50 分钟，核对最高两日总时长。', '10, 35', '10, 50', '60\nNone'],
      ['修复移动窗口时减错位置的问题，保留样例和输出格式。', 'minutes[right - 2]', 'minutes[right - 1]'],
      ['改做连续三天训练。对 [3, 20, 10, 35] 求最大的三项相邻之和，不足三项返回 None。', `def best_pair(minutes):
    if len(minutes) < 2:
        return None
    window = minutes[0] + minutes[1]
    best = window
    for right in range(2, len(minutes)):
        window += minutes[right] - minutes[right - 2]  # 一项离开，一项进入
        best = max(best, window)
    return best

print(best_pair([15, 20, 10, 35]))
print(best_pair([12]))`, `def best_three(values):
    if len(values) < 3:
        return None
    window = sum(values[:3])
    best = window
    for right in range(3, len(values)):
        window += values[right] - values[right - 3]
        best = max(best, window)
    return best

print(best_three([3, 20, 10, 35]))
print(best_three([2, 3]))`, '65\nNone']),
      t('字典保存每组的累计结果', '按课程名累计实际学习时长，并保持首次出现的顺序。', [
        '列表保留一连串记录，字典则能把每条记录按课程名归到相同的一组。同一课程重复出现时，原来的累计值应继续使用。',
        '读取不存在的键时，get(name, 0) 提供起始值零。写回后，下一次遇到这个名字就可以用已有总量继续累加。',
        'Python 字典按插入顺序遍历，所以这次会按第一次出现的课程顺序显示。如果要按分钟数排名，应先规定排序规则。'
      ], `totals = {}
for name, minutes in [("Python", 15), ("C", 20), ("Python", 25)]:
    totals[name] = totals.get(name, 0) + minutes  # 在原有总量上增加
for name, minutes in totals.items():
    print(name, minutes)`, 'Python 40\nC 20', [
        ['字典', '通过键寻找与之对应的值。'],
        ['get', '查找键，在键缺失时使用给定默认值。'],
        ['items', '按字典遍历顺序提供键和值。']
      ], ['第二条 Python 记录到来时，原有 15 分钟存在哪里？', '字典的 Python 键', '当前循环的 minutes', '字典的 C 键', '归组依据是课程名，累加前先按课程名读取旧值。'],
      ['把 C 的学习记录改为 35 分钟，验证 Python 的合计不受影响。', '("C", 20)', '("C", 35)', 'Python 40\nC 35'],
      ['修复同一课程再出现时覆盖之前累计值的问题。', 'totals.get(name, 0) + minutes', 'minutes'],
      ['写饮水记录汇总。数据依次为周一 200、周二 150、周一 250。按首次出现顺序输出日期、记录次数和总毫升数。', `totals = {}
for name, minutes in [("Python", 15), ("C", 20), ("Python", 25)]:
    totals[name] = totals.get(name, 0) + minutes  # 在原有总量上增加
for name, minutes in totals.items():
    print(name, minutes)`, `stats = {}
for day, volume in [("周一", 200), ("周二", 150), ("周一", 250)]:
    count, total = stats.get(day, (0, 0))
    stats[day] = count + 1, total + volume
for day, (count, volume) in stats.items():
    print(day, count, volume)`, '周一 2 450\n周二 1 150']),
      t('用集合过滤重复项', '保留签到记录的首次出现顺序，并统计重复签到次数。', [
        '集合适合回答一个标识见过没有。需要保留顺序时，用另一个列表收集有效记录，不要求集合自身按原顺序遍历。',
        '每读到一个签到编号，先检查它是否已经出现。首次出现就放到集合和结果列表里，否则只增加重复次数。',
        '集合的成员查询通常不需要把全部元素逐一比较。空输入会留下空结果，删除一条重复记录不应改变首次到达顺序。'
      ], `seen = set()
accepted = []
duplicates = 0
for student in ["B2", "A1", "B2", "C3", "A1"]:
    if student in seen:
        duplicates += 1
        continue
    seen.add(student)
    accepted.append(student)
print(" ".join(accepted))
print(duplicates)`, 'B2 A1 C3\n2', [
        ['set()', '创建空集合，用于成员查询和去重。'],
        ['in', '检查当前编号是否已经出现。'],
        ['continue', '跳过本轮剩下的操作，继续下一条。']
      ], ['为什么同时保留 seen 和 accepted？', '一个快速查重，一个保留首次顺序', '两个集合才能存放相同的编号', '集合必须有列表才能作成员判断', '集合和列表分别维持不同的要求。'],
      ['把最后一条记录换成新同学 D4，检查接受结果与重复次数。', '"C3", "A1"', '"C3", "D4"', 'B2 A1 C3 D4\n1'],
      ['修复集合未记住已经接受的编号。', 'seen.add(student)', 'seen.discard(student)'],
      ['统计设备编号 E1、E2、E1、E3、E2、E1。按第二次出现的顺序各输出一次曾重复的编号。', `seen = set()
accepted = []
duplicates = 0
for student in ["B2", "A1", "B2", "C3", "A1"]:
    if student in seen:
        duplicates += 1
        continue
    seen.add(student)
    accepted.append(student)
print(" ".join(accepted))
print(duplicates)`, `seen = set()
reported = set()
duplicates = []
for device in ["E1", "E2", "E1", "E3", "E2", "E1"]:
    if device in seen and device not in reported:
        duplicates.append(device)
        reported.add(device)
    seen.add(device)
print(" ".join(duplicates))`, 'E1 E2']),
    ]],
    ['栈、队列与优先级', [
      t('栈记录撤销顺序', '让学习便签只撤销最近的一次操作。', [
        '栈把元素放在同一端进行存取，因此最后放进去的动作会最先被取出来。编辑撤销需要这种顺序。',
        'Python 列表的 append 和不带下标的 pop 都作用在末尾。示例用两次 pop 撤销最后两次操作，再查看栈顶。',
        '空栈没有可取的动作。实际程序执行撤销前会检查长度，并将弹出的动作交给对应的恢复逻辑。'
      ], `history = []
for action in ["建笔记", "改标题", "加标签"]:
    history.append(action)
for _ in range(2):
    if history:
        print("撤销", history.pop())  # 从末尾取最近一次操作
print("保留", history[-1] if history else "无")`, '撤销 加标签\n撤销 改标题\n保留 建笔记', [
        ['栈', '按最后进入、最先取出的规则保存操作。'],
        ['append', '把新动作推入栈顶。'],
        ['pop()', '从末尾取出并删除一个动作。']
      ], ['谁应当被第一次撤销？', '加标签', '建笔记', '改标题', '加标签是最后入栈的编辑动作。'],
      ['只撤销一次，显示仍保留的最近操作。', 'range(2)', 'range(1)', '撤销 加标签\n保留 改标题'],
      ['修复程序总是撤销最早动作的问题。', 'history.pop()', 'history.pop(0)'],
      ['实现便签的撤销和重做。依次推入记录、画图；撤销画图，再重做它，最后输出两条动作的原顺序。', `history = []
for action in ["建笔记", "改标题", "加标签"]:
    history.append(action)
for _ in range(2):
    if history:
        print("撤销", history.pop())  # 从末尾取最近一次操作
print("保留", history[-1] if history else "无")`, `active = ["记录", "画图"]
redo = []
if active:
    redo.append(active.pop())
if redo:
    active.append(redo.pop())
print(" ".join(active))
print(len(redo))`, '记录 画图\n0']),
      t('用双端队列按到达顺序处理', '为新到达的打印任务排队，并查看一轮处理后谁还在等。', [
        '普通打印队列按先来先服务工作。右侧加入新任务，左侧取出最早还没处理的任务，这两处操作共同确定处理顺序。',
        'collections.deque 提供两端插入和删除。处理普通队列时固定用 append 和 popleft，就不会把队列写成栈。',
        '事件流可以混合加入和取出。队列空时应显示没有任务，不能让程序因空队列异常而中断后续事件。'
      ], `from collections import deque

waiting = deque()
events = ["报告", "图表", None, "清单", None]
for event in events:
    if event is None:
        print(waiting.popleft() if waiting else "空")
    else:
        waiting.append(event)
print("等待", " ".join(waiting) or "空")`, '报告\n图表\n等待 清单', [
        ['deque', '可在两端高效加入和取出元素的容器。'],
        ['popleft', '取出最左边、最早入队的任务。'],
        ['空队列', '取出之前先判断有没有可处理的元素。']
      ], ['报告和图表都已入队时，哪份先打印？', '报告', '图表', '根据名称字数决定', '普通队列按加入顺序取出。'],
      ['在事件最后加一次取出，检查清单被处理后队列是否为空。', '"清单", None]', '"清单", None, None]', '报告\n图表\n清单\n等待 空'],
      ['修复取出顺序错误导致新任务先被处理的问题。', 'waiting.popleft()', 'waiting.pop()'],
      ['做一轮轮值队列。初始为甲乙丙，每服务一人就将其追加到队尾，依次输出前四次轮值和下一位。', 'waiting = deque()\nevents = ["报告", "图表", None, "清单", None]\nfor event in events:\n    if event is None:\n        print(waiting.popleft() if waiting else "空")\n    else:\n        waiting.append(event)\nprint("等待", " ".join(waiting) or "空")', `waiting = deque(["甲", "乙", "丙"])
order = []
for _ in range(4):
    person = waiting.popleft()
    order.append(person)
    waiting.append(person)
print(" ".join(order))
print(waiting[0])`, '甲 乙 丙 甲\n乙']),
      t('用堆管理紧急任务', '按优先级取出任务，同级时按提交顺序处理。', [
        '优先队列先处理优先级更高的任务。这个例子规定分数越小越紧急，使用 Python 的最小堆来保存等待处理的任务。',
        '元组按从左到右的顺序比较字段。把优先级放第一项，把提交序号放第二项，同级任务就能按原先到达顺序处理。',
        '堆保证取出当前最小值，堆列表中的所有元素并不处处有序。需要查看处理次序时应逐个弹出，或对独立副本排序。'
      ], `from heapq import heappop, heappush

pending = []
for arrival, (priority, name) in enumerate([(2, "配图"), (1, "修正文档"), (1, "补示例")]):
    heappush(pending, (priority, arrival, name))
while pending:
    _, _, name = heappop(pending)
    print(name)`, '修正文档\n补示例\n配图', [
        ['heappush', '插入一个项目，同时维持堆的规则。'],
        ['heappop', '取出优先顺序最靠前的项目。'],
        ['arrival', '用提交序号解决优先级相同的情况。']
      ], ['优先级相同的两项为什么还要保存提交序号？', '让先到的一项先处理', '让堆列表始终完全有序', '让文字名称参与优先级计算', '序号明确了第二比较规则。'],
      ['把配图的优先级改为 0，再核对三项顺序。', '(2, "配图")', '(0, "配图")', '配图\n修正文档\n补示例'],
      ['修复优先级相同时反而晚到先处理的问题。', '(priority, arrival, name)', '(priority, -arrival, name)'],
      ['按分数从高到低取两个项目做演示。分数依次为灯光 80、字幕 95、旁白 95。分数相同按提交顺序取出。', `pending = []
for arrival, (priority, name) in enumerate([(2, "配图"), (1, "修正文档"), (1, "补示例")]):
    heappush(pending, (priority, arrival, name))
while pending:
    _, _, name = heappop(pending)
    print(name)`, `pending = []
for arrival, (score, name) in enumerate([(80, "灯光"), (95, "字幕"), (95, "旁白")]):
    heappush(pending, (-score, arrival, name))
for _ in range(2):
    score, _, name = heappop(pending)
    print(name, -score)`, '字幕 95\n旁白 95']),
    ]],
    ['查找与复杂度', [
      lesson('顺序查找与比较次数', '在没有排序的编号清单中找第一处目标，并数清比较次数。', [
        '顺序查找从第一项开始检查，找到第一处就能立即结束。目标若不在清单中，需要看过所有现有项目后才知道。',
        '用 enumerate 同时取得下标和内容。第一个项目下标是 0，但它是第 1 次比较，所以返回的两个数字含义不同。',
        '最坏情况下必须比较 n 次，把这种增长速度记为 O(n)。记录比较次数可以区分算法做了多少工作和一次运行碰巧花了多久。'
      ], `def scan(values, target):
    for index, value in enumerate(values):
        if value == target:
            return index, index + 1
    return -1, len(values)

values = [36, 11, 52, 11, 27]
print(*scan(values, 11))
print(*scan(values, 22))`, '1 2\n-1 5', [
        ['顺序查找', '挨个查看候选，找到后便可提前返回。'],
        ['enumerate', '同时取得正在检查的下标和该项的值。'],
        ['O(n)', '输入增加时，最坏比较次数随项目数量成比例增长。']
      ], ['清单长度为 n，完全找不到目标时要比较几次？', 'n 次', '1 次', 'log₂(n) 次', '未排序数据没有可以提前排除的区间。'],
      ['把要查的 11 换成 27，核对它的下标和比较次数。', 'scan(values, 11)', 'scan(values, 27)', '4 5\n-1 5'],
      ['修复下标与比较次数被错误地写成同一个数的问题。', 'return index, index + 1', 'return index, index'],
      ['用顺序查找找最后一个暂停记录，依次为暂停、进行、暂停、完成。倒着查，输出原清单下标和检查次数。', `def find_last(values, target):
    steps = 0
    for index in range(len(values) - 1, -1, -1):
        steps += 1
        if values[index] == target:
            return index, steps
    return -1, steps

print(*find_last(["暂停", "进行", "暂停", "完成"], "暂停"))`, '2 2']),
      lesson('二分查找缩小候选范围', '在有序编号中定位目标，并处理找不到的情形。', [
        '二分的前提是输入已经按同一个比较规则排序。中间值比目标小，那么中间位置及其左边都可以排除。',
        '用 left 和 right 表示候选区间的两个端点。每轮先比较中间项，若不相同，更新端点时要越过刚检查的中间位置。',
        '每次最多保留大约一半的候选，比较次数按 O(log n) 增长。端点相遇时仍应检查最后一项，只有 left 大于 right 才表示区间为空。'
      ], `def find(values, target):
    left, right = 0, len(values) - 1
    while left <= right:
        middle = (left + right) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            left = middle + 1
        else:
            right = middle - 1
    return -1

values = [15, 29, 41, 52, 70]
print(find(values, 70))
print(find(values, 32))`, '4\n-1', [
        ['有序清单', '用于确保能安全地排除中间位置一侧的全部候选。'],
        ['middle', '选择候选范围中间的一个位置来判断下一步。'],
        ['O(log n)', '每次大幅缩小候选时，步数增长比线性慢。']
      ], ['当中间编号小于目标时，可以删除哪些候选？', '中间位置及其左边', '中间位置右边', '候选区间两端', '升序排列保证左边的值也不足以达到目标。'],
      ['将第一个目标换为最小编号 15，验证第一项可以命中。', 'find(values, 70)', 'find(values, 15)', '0\n-1'],
      ['修复循环漏掉仅剩一项时的判断。', 'while left <= right:', 'while left < right:'],
      ['搜索从大到小的积分榜 [91, 73, 58, 22, 12]。按降序规则查 22 和 65，并处理空列表。', `def find_descending(values, target):
    left, right = 0, len(values) - 1
    while left <= right:
        middle = (left + right) // 2
        if values[middle] == target:
            return middle
        if values[middle] > target:
            left = middle + 1
        else:
            right = middle - 1
    return -1

print(find_descending([91, 73, 58, 22, 12], 22))
print(find_descending([91, 73, 58, 22, 12], 65))
print(find_descending([], 22))`, '3\n-1\n-1']),
      lesson('用左边界处理重复值', '找到第一个大于等于门槛的下标，再按需要核验是否相等。', [
        '列表允许有重复值。遇到中间值等于目标时可以认定目标存在，但要确定最左位置，还得继续检查左边。',
        '把 right 当成不属于候选范围的右端。遇到大于等于目标的项，把 right 移到这里，借边界保留这个结果的可能性。',
        '两个端点相遇时，下标就是第一个不小于目标的候选。所有项都小于目标时，结果等于长度，访问该下标前要先检查。'
      ], `def first_at_least(values, target):
    left, right = 0, len(values)
    while left < right:
        middle = (left + right) // 2
        if values[middle] < target:
            left = middle + 1
        else:
            right = middle
    return left

scores = [32, 60, 60, 60, 83]
print(first_at_least(scores, 60))
print(first_at_least(scores, 90))`, '1\n5', [
        ['左边界', '满足大于等于条件的最小下标。'],
        ['半开区间', '包含左端、排除右端的范围。'],
        ['len(values)', '作为末尾插入位置，可以标记没有满足条件的元素。']
      ], ['查 [10, 20, 30] 中第一个至少为 40 的位置，结果是什么？', '3', '2', '抛异常', '所有值不符合时，下标用列表长度标记。'],
      ['把第一道门槛改为 61，验证它跳过所有 60。', 'first_at_least(scores, 60)', 'first_at_least(scores, 61)', '4\n5'],
      ['修复条件写成小于等于导致重复值被跳过的问题。', 'if values[middle] < target:', 'if values[middle] <= target:'],
      ['对 [10, 20, 20, 20, 95] 统计 20 出现次数。依次找第一个至少 20 和第一个至少 21 的位置，相减得到数量。', `def first_at_least(values, target):
    left, right = 0, len(values)
    while left < right:
        middle = (left + right) // 2
        if values[middle] < target:
            left = middle + 1
        else:
            right = middle
    return left

scores = [10, 20, 20, 20, 95]
print(first_at_least(scores, 21) - first_at_least(scores, 20))
print(first_at_least(scores, 41) - first_at_least(scores, 40))`, '3\n0']),
    ]],
    ['排序与稳定性', [
      lesson('插入排序维护已排序前缀', '把每张新抽到的卡片插入前面已排好的位置。', [
        '插入排序先把第一项当成已经整理好的短列表，再一项项处理剩余元素。进入下一轮前，左边已经处理的部分应保持有序。',
        '先保存当前要插入的值，再把比它大的元素逐个向右挪，直到找到空位。最后把保存的值填回这个位置。',
        '列表接近有序时，要搬动的项目通常很少。完全逆序时，每一轮都要经过很多元素，最坏比较次数按 O(n²) 增长。'
      ], `def insertion_sort(cards):
    for index in range(1, len(cards)):
        value = cards[index]
        position = index - 1
        while position >= 0 and cards[position] > value:
            cards[position + 1] = cards[position]
            position -= 1
        cards[position + 1] = value

cards = [7, 3, 9, 2]
insertion_sort(cards)
print(*cards)`, '2 3 7 9', [
        ['已排序前缀', '每轮开始前，最左边已经排好的区域。'],
        ['移动', '把比较大的旧元素向右挪，留出插入空位。'],
        ['原地排序', '本例直接修改传入的列表内容。']
      ], ['挪动元素前为什么先保存 cards[index]？', '它的原位置可能被其他内容覆盖', '它会自动移动到最前面', '保存它可让列表变成元组', '挪位会写入旧下标，先保留要插入的值。'],
      ['在开头加入 14，观察这张卡片最终所在的位置。', '[7, 3, 9, 2]', '[14, 7, 3, 9, 2]', '2 3 7 9 14'],
      ['修复循环从下标 2 开始导致前两项未整理的问题。', 'range(1, len(cards))', 'range(2, len(cards))'],
      ['用插入排序整理积分 [4, 1, 7, 3, 7]，要求降序，并保留原列表供核对。依次输出结果与原列表。', `def ranked(values):
    cards = values.copy()
    for index in range(1, len(cards)):
        value = cards[index]
        position = index - 1
        while position >= 0 and cards[position] < value:
            cards[position + 1] = cards[position]
            position -= 1
        cards[position + 1] = value
    return cards

points = [4, 1, 7, 3, 7]
print(*ranked(points))
print(*points)`, '7 7 4 3 1\n4 1 7 3 7']),
      lesson('归并排序与合并两条有序清单', '先把记录分成可处理的小块，再按从小到大的顺序合起来。', [
        '合并两份有序清单时，只要比较每份尚未取出的第一项。较小的一项可以直接放入新清单，再将对应的指针往后移动。',
        '归并排序反复对列表切半，长度不足两项时可以直接返回。递归分别整理左右两份，最后调用 merge 得到完整结果。',
        '每层合并要处理约 n 项，切半大约产生 log₂(n) 层，总时间为 O(n log n)。示例切片和合并都创建新列表，所以会消耗额外空间。'
      ], `def merge(left, right):
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]

def merge_sort(values):
    if len(values) < 2:
        return values.copy()
    middle = len(values) // 2
    return merge(merge_sort(values[:middle]), merge_sort(values[middle:]))

print(*merge_sort([31, 8, 25, 12, 8]))`, '8 8 12 25 31', [
        ['分治', '拆小问题，分别求解后再合并。'],
        ['merge', '按顺序取走两个有序片段中应当成下一项的元素。'],
        ['递归终止', '清单不足两项时，直接交回其副本。']
      ], ['其中一份清单已经取空，另一份还有元素，下一步应该做什么？', '把剩余元素按顺序接上', '丢弃其余所有元素', '把剩余部分重新切半', '另一份是有序的，剩余部分就是最终后缀。'],
      ['把 25 改为 6，观察它在合并结果中的位置。', '31, 8, 25, 12, 8', '31, 8, 6, 12, 8', '6 8 8 12 31'],
      ['修复合并时只保留已经比较过的项、尾部数据丢失的问题。', 'return merged + left[i:] + right[j:]', 'return merged'],
      ['两个教室的预约号已经排好。把 [4, 9, 12] 与 [3, 8, 12, 18] 合并，用双指针保留每一条记录。', `def merge(left, right):
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]

print(*merge([4, 9, 12], [3, 8, 12, 18]))`, '3 4 8 9 12 12 18']),
      lesson('稳定排序与多级比较键', '按完成数从高到低排行，同分者保留报名顺序。', [
        '排序键决定程序实际比较哪个值。记录同时包含名字和分数，只取分数作键，程序就不会把名字当成另一条排序要求。',
        '稳定排序会保留相同键的原有次序。Python 的 sorted 即使设为降序仍然稳定，适合需要保留报名顺序的榜单。',
        '如果业务要求用另一列打破同分，可以把键写成元组。先定主规则，再选次规则，用同分的数据验证结果。'
      ], `records = [("小北", 5), ("小安", 8), ("小东", 8), ("小西", 3)]
ranked = sorted(records, key=lambda item: item[1], reverse=True)
for name, solved in ranked:
    print(name, solved)`, '小安 8\n小东 8\n小北 5\n小西 3', [
        ['key', '从一整条记录中取出用来排序的字段。'],
        ['reverse=True', '让较大的排序键排在前面。'],
        ['稳定', '相同键的记录保留相对次序。']
      ], ['同样完成了 8 道题的记录按什么顺序输出？', '小安在小东前', '姓名的拼音决定顺序', '小东在小安前', '两条记录键相同，按输入中的先后保留。'],
      ['把小北的完成数改为 8，验证三条同分记录的报名顺序。', '("小北", 5)', '("小北", 8)', '小北 8\n小安 8\n小东 8\n小西 3'],
      ['修复排行榜由低到高显示的问题。', 'reverse=True', 'reverse=False'],
      ['综合排行按分数从高到低，同分用时较短优先，用时仍相同按录入顺序。参赛记录为甲 6 分 25 分钟、乙 7 分 50 分钟、丙 7 分 45 分钟。', `records = [("甲", 6, 25), ("乙", 7, 50), ("丙", 7, 45)]
for name, score, minutes in sorted(records, key=lambda item: (-item[1], item[2])):
    print(name, score, minutes)`, '丙 7 45\n乙 7 50\n甲 6 25']),
    ]],
['图遍历与最短路径', [
      lesson('广度优先：求最少步数', '用队列按层访问地点，求不带权路径的最少步数。', [
        '邻接表记录从一个地点可以直接走到哪里。每条边都算一步时，用队列先处理较近的地点，再处理晚发现的地点。',
        '发现邻居就记录步数并放入队列。同一地点只进队一次，遇到环也不会不断把节点放回去。',
        '起点到自己是 0 步，结果中没有终点表示无法到达。若各路线的距离不同，应使用能够处理边权的算法。'
      ], `from collections import deque

def distances(graph, start):
    hops = {start: 0}
    queue = deque([start])
    while queue:
        place = queue.popleft()
        for neighbor in graph.get(place, []):
            if neighbor not in hops:
                hops[neighbor] = hops[place] + 1
                queue.append(neighbor)
    return hops

campus = {"宿舍": ["食堂"], "食堂": ["图书馆"], "图书馆": ["宿舍"]}
print(distances(campus, "宿舍").get("图书馆", "无法到达"))`, '2', [
        ['deque', '从队首取出，向队尾放入。'], ['hops', '保存首次发现时的步数。'], ['邻接表', '为每个地点列出直接相邻的地点。']
      ], ['哪个条件避免有环时反复访问？','邻居还不在 hops 时才进入队列','只检查第一条边','起点步数用 1','发现过的地点已经有记录。'],
      ['增加从宿舍直达图书馆的路线，预期为一步。','"宿舍": ["食堂"]','"宿舍": ["食堂", "图书馆"]','1'],
      ['修复把第一段路线记成两步的问题。','hops[place] + 1','hops[place] + 2'],
      ['为校内参观写一个广度优先搜索。校门到大厅、大厅到展厅，展厅到校门。输出从校门到展厅的步数，并报告能否到达闭馆的会议室。', `from collections import deque

links = {"校门": ["大厅"], "大厅": ["展厅"], "展厅": ["校门"]}
hops = {"校门": 0}
queue = deque(hops)
while queue:
    place = queue.popleft()
    for to in links.get(place, []):
        if to not in hops:
            hops[to] = hops[place] + 1
            queue.append(to)
print(hops["展厅"])
print(hops.get("会议室", "无法到达"))`, '2\n无法到达']),
      lesson('深度优先：找全相连的项目', '用栈从一个节点出发，找出能继续访问的全部节点。', [
        '深度优先用栈保存待访问项。每一次优先取最近压入的节点，沿当前分支继续探索。',
        '访问过的节点放入集合。当路线形成环，集合保证每个节点只处理一次。处理顺序可不同，但可达集合应相同。',
        '例题对结果排序后输出，便于核对这个集合。需要最少步数时，改用按层访问的广度优先。'
      ], `def reachable(graph, start):
    visited = set()
    stack = [start]
    while stack:
        key = stack.pop()
        if key in visited:
            continue
        visited.add(key)
        stack.extend(graph.get(key, []))
    return visited

graph = {"A": ["B", "C"], "B": ["D"], "D": ["A"], "X": []}
print(" ".join(sorted(reachable(graph, "A"))))`, 'A B C D', [
        ['stack', '保存之后还要访问的节点。'], ['visited', '标记已经处理过的节点。'], ['可达', '能沿已有边从起点走到。']
      ], ['深度优先中 visited 的作用是？','遇到旧节点就不再重复处理','保证最短路径','把结果按字母排列','排序用于显示，visited 用于防重复。'],
      ['从 B 出发时仍能绕回 A，确认结果不变。','reachable(graph, "A")','reachable(graph, "B")'],
      ['修复只访问起点，没把相邻节点放入栈的问题。','graph.get(key, [])','graph.get("", [])'],
      ['找出从模块 A 可间接访问的依赖。A 依赖 B，B 依赖 C 和 D，而 E 没有连接。输出可访问模块的个数并确认 E 不在其中。', `graph = {"A": ["B"], "B": ["C", "D"], "E": []}
seen = set()
todo = ["A"]
while todo:
    key = todo.pop()
    if key not in seen:
        seen.add(key)
        todo.extend(graph.get(key, []))
print(len(seen))
print("E" in seen)`, '4\nFalse']),
    ]],
    ['依赖图与综合应用', [
      lesson('用依赖表安排学习顺序', '安排一组学习任务，保证先修内容永远排在后续内容前。', [
        '每个任务保存尚未完成的先修任务集合。先修集合为空时，这项任务才可以排进计划。',
        '完成一项以后，从其他集合里去掉它。反复寻找可安排任务，直至全部排完，或发现没有可以前进的任务。',
        '若还有未排任务却找不到可以先做的项，先核对先修是否都列在计划中。依赖互相等待时，需要调整依赖规则。'
      ], `def plan(requirements):
    pending = {task: set(needs) for task, needs in requirements.items()}
    result = []
    while pending:
        ready = [task for task, needs in pending.items() if not needs]
        if not ready:
            return None
        for task in sorted(ready):
            result.append(task)
            del pending[task]
            for needs in pending.values():
                needs.discard(task)
    return result

courses = {"C": ["B"], "B": ["A"], "A": []}
print(" ".join(plan(courses) or ["未能排完"]))`, 'A B C', [
        ['依赖集合', '记录本任务仍需完成的先修项。'], ['ready', '确认先修均已满足的本轮任务。'], ['拓扑排序', '找出尊重所有先后约束的顺序。']
      ], ['什么时候可把一门课放进结果？','它剩余的先修任务为空时','它名称最短时','计划第一次拿到它时','在先修图里，一门课剩余的入边数表示还没满足的先修要求。每完成一门课就扣掉它对应的依赖；计数变成零才能排入计划。若还有正数，即使已完成其中一项也不够。'],
      ['让 A 也依赖 C，观察循环依赖无法安排。','"A": []','"A": ["C"]','未能排完'],
      ['修复完成任务后没有解除其他任务的先修依赖。','needs.discard(task)','needs.discard("")'],
      ['改用四项任务：A 和 B 无先修，C 要先做 A、B，D 要先做 C。按字母确定同一批的顺序，自行实现并显示完整安排。', `remaining = {"D": {"C"}, "C": {"A", "B"}, "B": set(), "A": set()}
order = []
while remaining:
    ready = sorted(task for task in remaining if not remaining[task])
    if not ready:
        break
    order.extend(ready)
    for task in ready:
        del remaining[task]
    for dependencies in remaining.values():
        dependencies.difference_update(ready)
print(" ".join(order))`, 'A B C D']),
      lesson('交付一个先修计划验证器', '检查计划有没有漏课、重复课程或违反先后关系。', [
        '算法可能给出多种合法顺序。验收时检查每个任务出现一次、每对先修满足顺序，比记住某一个答案更可靠。',
        '先核对计划长度和任务集合，然后把每项任务转成它在计划里的下标。先修任务下标较小时，这条约束成立。',
        '用两种合法顺序和一种非法顺序一起测试。计划中包含漏项时也应得到可解释的失败结果。'
      ], `def valid(order, prerequisites):
    if len(order) != len(prerequisites) or set(order) != set(prerequisites):
        return False
    positions = {task: index for index, task in enumerate(order)}
    return all(need in positions and positions[need] < positions[task]
               for task, needs in prerequisites.items() for need in needs)

data = {"A": [], "B": [], "C": ["A", "B"]}
print(valid(["A", "B", "C"], data))
print(valid(["B", "A", "C"], data))
print(valid(["C", "B", "A"], data))`, 'True\nTrue\nFalse', [
        ['positions', '用字典快速查询任务出现的位置。'], ['all', '检查所有先后约束均成立。'], ['验收', '按需求判断结果是否可用。']
      ], ['为什么不只比较 A B C？','B A C 也满足当前约束','应允许所有排列','课程可以重复','多种结果可以同样符合需求。'],
      ['把第三个计划改成少一门课，验证仍被判定不合法。','["C", "B", "A"]','["A", "C"]'],
      ['修复把先修位置比较符号写反的问题。','positions[need] < positions[task]','positions[need] > positions[task]'],
      ['为一次项目交付做依赖检查。设计、实现、交付顺序固定，另有一项独立任务“准备资料”。自行验证一条完整合法的计划和一条把交付提前的计划。', `needs = {"设计": [], "实现": ["设计"], "交付": ["实现"], "准备资料": []}
def accepts(order):
    if len(order) != len(needs) or set(order) != set(needs):
        return False
    location = {task: i for i, task in enumerate(order)}
    return all(location[before] < location[task]
               for task, entries in needs.items() for before in entries)

print(accepts(["准备资料", "设计", "实现", "交付"]))
print(accepts(["设计", "准备资料", "交付", "实现"]))`, 'True\nFalse']),
    ]],
  ], {
    category: '编程语言', level: '系统基础', prerequisiteIds: ['python'], editorLanguage: 'python',
    sources: [
      { title: 'Problem Solving with Algorithms and Data Structures using Python · 第三版', url: book + 'index.html' },
      { title: '基础结构：栈、队列与链表', url: book + 'BasicDS/toctree.html' },
      { title: '优先队列与二叉堆', url: book + 'Trees/PriorityQueueswithBinaryHeaps.html' },
      { title: '图算法：拓扑排序', url: book + 'Graphs/TopologicalSorting.html' },
    ],
  }
);
