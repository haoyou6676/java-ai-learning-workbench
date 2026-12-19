// Original lessons, targeting the platform's CPython 3.12 runtime.
const source = (page, title) => [{ title: 'Python 3.12 · ' + title, url: 'https://docs.python.org/3.12/' + page }];

export const pythonCore = [
  ['选择合适的数据容器', [
    { title: '元组、解包与不可变', objective: '用元组保存固定组合，并按位置解包。', keyword: 'tuple',
      paragraphs: ['一处观测点有两个坐标，它们应当一起传递。元组适合表达这种固定组合；列表适合后续增删的清单。这里用 tuple 把列表转换成元组，再给两个位置分别命名。', 'point = tuple([3, 5]) 先创建含两个整数的元组；x, y = point 同时把第一项交给 x、第二项交给 y。输出 x + y 时计算的是数值和，而不是拼接这两个名字。', '解包左边的名字数量必须与右边匹配；需要接住中间多项时可写 first, *middle, last。单元素元组写成 (3,)，关键是逗号，(3) 仍是一个整数。', '元组不能替换某个位置，但若位置里保存可变列表，那个列表仍可修改。“不可变”限制的是元组自己的元素引用，不等于嵌套数据全部冻结。', '先复核条件的取值：True、False 是布尔值，None 表示这里没有值；bool(0)、bool(空列表) 都为 False。判断“尚无记录”用 value is None，比较两个数的值用 ==，不要把零与没有记录混为一谈。'],
      example: `point = tuple([3, 5])
x, y = point
print(x + y)`, expectedOutput: '8\n',
      tokens: [['tuple', '将可迭代的数据组织成不可变的有序元组。'], ['x, y = point', '按顺序解包，名字数需要与元素数相符。'], ['(3,)', '逗号构成单元素元组，括号只负责分组。']],
      quiz: ['哪种写法是只含整数 3 的元组？', ['(3)', '(3,)', '[3]'], 1, '单元素元组需要逗号；方括号创建列表。'], tip: '先确定顺序，再解包；不可变限制元组中的位置，不能用下标赋值。',
      practice: ['把坐标改为 4、7，仍输出两项之和。', 'point = tuple([3, 5])\nx, y = point\nprint(x + y)', 'point = tuple([4, 7])\nx, y = point\nprint(x + y)', '11\n'],
      check: ['固定记录为姓名、分钟数，修复把姓名当分钟数的问题。', 'record = tuple(["阿宁", 20])\nminutes, name = record\nprint(minutes)', 'record = tuple(["阿宁", 20])\nname, minutes = record\nprint(minutes)', '20\n'],
      write: ['用 tuple 保存宽 6、高 9，解包为 width、height，输出面积。', 'size = tuple([6, 9])\nwidth, height = size\nprint(width * height)', '54\n'], sources: source('tutorial/datastructures.html#tuples-and-sequences', '元组与序列') },
    { title: '集合去重与成员判断', objective: '用集合统计不同项目，并比较两份名单。', keyword: 'set',
      paragraphs: ['签到表可能重复出现同一人。集合保存不同的元素，set(["林", "林", "宁"]) 只留下两名不同的人；它强调是否存在，不保存重复次数。', '先从名单创建集合，再用 len 统计人数。a & b 是双方都有的元素，a - b 是只在 a 中的元素；表达式返回新集合，不会自动改写原名单。', '集合没有可依赖的遍历顺序，也没有第零项。为了让报告每次一致，展示名单前用 sorted 排序；本课统计数量，因此不依赖随机的集合打印顺序。', '能放进集合的元素必须可哈希，整数、字符串通常可以，列表不能直接放进去。需要统计每项出现次数时，应选字典或后面的 Counter，而不是去重后的集合。'],
      example: `names = set(["林", "宁", "林"])
print(len(names))
print("宁" in names)`, expectedOutput: '2\nTrue\n',
      tokens: [['set', '创建不保存重复元素的集合。'], ['in', '检查一个元素是否存在。'], ['& 与 -', '分别计算交集和差集，结果仍是集合。']],
      quiz: ['需要保留每位同学签到次数时，单独用集合是否合适？', ['合适，集合会计数', '不合适，重复会丢失', '集合只接受数字'], 1, '集合只记是否存在，不记录重复次数。'], tip: '统计不同项目用 len(set(...))；展示具体元素时先 sorted，别依赖集合顺序。',
      practice: ['将名单改为林、宁、林、禾，统计不同人数。', 'names = set(["林", "宁", "林"])\nprint(len(names))', 'names = set(["林", "宁", "林", "禾"])\nprint(len(names))', '3\n'],
      check: ['统计只在第一组的项目数量，修复误用交集的问题。', 'first = set([1, 2, 3])\nsecond = set([2])\nprint(len(first & second))', 'first = set([1, 2, 3])\nsecond = set([2])\nprint(len(first - second))', '2\n'],
      write: ['两次借阅编号为 [2,4,4] 与 [4,6]，用集合输出共同编号的数量。', 'first = set([2, 4, 4])\nsecond = set([4, 6])\nprint(len(first & second))', '1\n'], sources: source('tutorial/datastructures.html#sets', '集合') },
    { title: '推导式、切片与复制', objective: '筛选并转换列表，分清复制和共享。', keyword: 'for',
      paragraphs: ['原始记录含有未达标时长，只想拿到达标记录的双倍数。列表推导式把“逐项取值、条件筛选、生成新值”写在一处，适合短而清楚的转换。', '[value * 2 for value in minutes if value >= 20] 先遍历 minutes，再判断门槛，通过后才把双倍值放进新列表。原来的 minutes 不变，新列表保持原数据的相对顺序。', '列表的 [start:stop:step] 切片包含起点、不含终点；[:] 创建浅复制。copy = original 只是第二个名字指向同一个列表，修改一方会影响另一方，不能当成复制。', '嵌套多层循环或复杂异常处理不适合挤在一条推导式里，写普通 for 更好读。浅复制也不会递归复制嵌套列表，需要独立嵌套数据时再了解 copy.deepcopy。', '字符串也能切片："Python"[1:4] 得到 "yth"，[-1] 取最后一个码点。文字与数字需要组合时，f"已学{minutes}分钟" 会插入变量当前值；小数可用 f"{ratio:.2f}" 显示两位，但显示舍入不等于金额计算精确。'],
      example: `minutes = [10, 20, 30]
doubled = [value * 2 for value in minutes if value >= 20]
print(doubled)
print(minutes[:2])`, expectedOutput: '[40, 60]\n[10, 20]\n',
      tokens: [['for value in minutes', '依次取出原列表的元素。'], ['if value >= 20', '只为条件成立的元素生成结果。'], ['minutes[:2]', '取下标零到二之前的部分，得到新列表。']],
      quiz: ['a = [1,2]；b = a；b.append(3) 后 a 是？', ['[1,2]', '[1,2,3]', '报错'], 1, 'a 和 b 指向同一个可变列表。'], tip: '按“遍历、筛选、转换”的顺序理解推导式；切片右端不包含。',
      practice: ['门槛改为 15，筛选 [10,15,20] 并将结果乘 2。', 'minutes = [10, 15, 20]\nprint([value * 2 for value in minutes if value >= 20])', 'minutes = [10, 15, 20]\nprint([value * 2 for value in minutes if value >= 15])', '[30, 40]\n'],
      check: ['只需要新列表中的前两项，修复把全部项都输出的问题。', 'values = [n * n for n in [2, 3, 4]]\nprint(values[:])', 'values = [n * n for n in [2, 3, 4]]\nprint(values[:2])', '[4, 9]\n'],
      write: ['从 [3,6,9,12] 中筛选大于 6 的数，生成各数减 1 的新列表并输出。', 'print([number - 1 for number in [3, 6, 9, 12] if number > 6])', '[8, 11]\n'], sources: source('tutorial/datastructures.html#list-comprehensions', '推导式') }
  ]],
  ['让函数表达清楚的接口', [
    { title: '接收不定数量的参数：* 和 **', objective: '用参数默认值和解包接收不同数量的输入。', keyword: 'def',
      paragraphs: ['多次学习时长需要统一相加，但每次记录数量不同。*values 把多余的位置参数收成元组；再提供一个有默认值的 bonus，调用者只在需要时写出它。', 'def total(*values, bonus=0) 中，bonus 位于星号参数之后，必须按名字传入。total(10, 20, bonus=5) 让 values 接到 (10,20)，bonus 接到 5，最后返回 35。', '默认参数只在定义函数时求值一次。不要用 [] 当作每次都应全新的默认列表，改用 None，再在函数体里创建列表；否则不同调用可能共享同一张清单。', '**options 接收额外的关键字参数，*items 则可以在调用处展开已有序列。接口只接受真正需要的参数，不因为这些语法方便就让所有错误拼写都悄悄通过。'],
      example: `def total(*values, bonus=0):
    return sum(values) + bonus

print(total(10, 20, bonus=5))`, expectedOutput: '35\n',
      tokens: [['*values', '在定义处收集位置参数，在调用处可展开序列。'], ['bonus=0', '提供可省略的默认值。'], ['**options', '在定义处收集额外的关键字参数。']],
      quiz: ['列表应在每次省略参数时重新创建，合适的默认值是？', ['[] 并直接追加', 'None，函数内新建列表', '所有调用共用一个列表'], 1, '默认列表只创建一次，None 能让函数体决定何时新建。'], tip: '区分定义处收集与调用处展开；星号之后的参数用名字提供。',
      practice: ['把额外奖励改为 8，仍累计 10 和 20。', 'def total(*values, bonus=0):\n    return sum(values) + bonus\nprint(total(10, 20, bonus=5))', 'def total(*values, bonus=0):\n    return sum(values) + bonus\nprint(total(10, 20, bonus=8))', '38\n'],
      check: ['总和还应包含 bonus，修复遗漏奖励的问题。', 'def total(*values, bonus=0):\n    return sum(values)\nprint(total(4, 6, bonus=3))', 'def total(*values, bonus=0):\n    return sum(values) + bonus\nprint(total(4, 6, bonus=3))', '13\n'],
      write: ['定义 label(name, **options)，从 options 读取 count，默认 1；调用 label("笔记", count=3) 并输出“笔记:3”。', 'def label(name, **options):\n    count = options.get("count", 1)\n    return f"{name}:{count}"\nprint(label("笔记", count=3))', '笔记:3\n'], sources: source('tutorial/controlflow.html#more-on-defining-functions', '函数参数') },
    { title: '闭包、作用域与独立状态', objective: '让函数记住创建时的配置，分清局部作用域。', keyword: 'def',
      paragraphs: ['不同读书活动有不同达标线，不必把门槛写进全局变量。工厂函数接收门槛，返回一个仍能读取该门槛的内部函数；这就是一个闭包。', 'make_checker(20) 执行后得到 check。虽然外层调用结束，check 仍记住 limit=20；之后 check(25) 返回 True，check(15) 返回 False。它记住的是被捕获的绑定。', '读取外层变量通常无需声明；若内部函数要重新赋值外层局部名字，要用 nonlocal。给局部变量赋值会使它成为本函数的局部名字，先读后赋可能出现 UnboundLocalError。', '循环中创建的闭包常在稍后才读取同一个循环变量，不能想当然地认为各自保存了当时的值。需要快照时显式传参或绑定默认值；本课每次调用工厂形成独立配置。'],
      example: `def make_checker(limit):
    def check(value):
        return value >= limit
    return check

check = make_checker(20)
print(check(25))
print(check(15))`, expectedOutput: 'True\nFalse\n',
      tokens: [['闭包', '内部函数可以继续读取外层作用域中的绑定。'], ['return check', '返回函数本身，之后由调用者执行它。'], ['nonlocal', '在嵌套函数中重新赋值外层函数的局部绑定。']],
      quiz: ['return check 与 return check(25) 的区别是？', ['没有区别', '前者返回函数，后者返回调用结果', '前者一定报错'], 1, '函数本身也是一个可以保存和传递的对象。'], tip: '先创建带配置的函数，再调用；不要把返回函数与立即调用混为一谈。',
      practice: ['达标线改为 30，检查 25。', 'def make_checker(limit):\n    def check(value):\n        return value >= limit\n    return check\ncheck = make_checker(20)\nprint(check(25))', 'def make_checker(limit):\n    def check(value):\n        return value >= limit\n    return check\ncheck = make_checker(30)\nprint(check(25))', 'False\n'],
      check: ['计数器应从 0 累计到 2，修复每次都把计数清零的问题。', 'def make_counter():\n    count = 0\n    def next_value():\n        nonlocal count\n        count = 1\n        return count\n    return next_value\ncounter = make_counter()\ncounter()\nprint(counter())', 'def make_counter():\n    count = 0\n    def next_value():\n        nonlocal count\n        count += 1\n        return count\n    return next_value\ncounter = make_counter()\ncounter()\nprint(counter())', '2\n'],
      write: ['创建 make_multiplier(factor)，返回乘以 factor 的函数；生成三倍函数并输出输入 7 的结果。', 'def make_multiplier(factor):\n    def multiply(value):\n        return value * factor\n    return multiply\ntriple = make_multiplier(3)\nprint(triple(7))', '21\n'], sources: source('tutorial/classes.html#python-scopes-and-namespaces', '作用域和命名空间') },
    { title: '装饰器与保留函数信息', objective: '在调用前后添加统一行为，并保留原函数元信息。', keyword: 'wraps',
      paragraphs: ['几种计算都要统一给结果加一个展示前缀，可以用包装函数完成。装饰器接收旧函数、返回新函数，@decorate 相当于定义之后执行 original = decorate(original)。', '下面 wrapper 接收原参数，调用 func 得到结果，再转换成文字。@wraps(func) 帮助新函数保留原来的名字和文档，方便调试；它并不会替你执行 func。', '包装函数通常用 *args 和 **kwargs 原样转交参数，并把结果 return 回去。若只调用而不 return，外面取得的就是 None；这也是本课纠错的重点。', '装饰器在函数定义被执行时应用，包装函数体则在每次调用时运行。这里只演示一次简单包装，不通过修改全局状态记录隐蔽副作用，也不把类型标注当成自动输入校验。'],
      example: `from functools import wraps

def labeled(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return "结果:" + str(func(*args, **kwargs))
    return wrapper

@labeled
def square(value):
    return value * value

print(square(4))
print(square.__name__)`, expectedOutput: '结果:16\nsquare\n',
      tokens: [['@labeled', '把下面定义的函数交给 labeled，并使用返回的新函数。'], ['wraps', '把原函数的常见元信息复制到包装函数。'], ['*args, **kwargs', '收集并转交位置参数与关键字参数。']],
      quiz: ['包装器调用原函数后忘记 return，调用者通常收到什么？', ['原结果', 'None', '函数名字'], 1, '调用包装器时，调用者拿到的是包装器自己的返回值。原函数算出了 3，包装器只调用它却没有把结果 return 出去，执行到末尾便返回 None。即便屏幕打印了 3，这个结论也不变。'], tip: '装饰器返回包装函数；包装函数应转交参数并返回结果，wraps 保留名字。',
      practice: ['把平方输入改成 5，仍保留原函数名。', 'from functools import wraps\ndef labeled(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return "结果:" + str(func(*args, **kwargs))\n    return wrapper\n@labeled\ndef square(value):\n    return value * value\nprint(square(4))', 'from functools import wraps\ndef labeled(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return "结果:" + str(func(*args, **kwargs))\n    return wrapper\n@labeled\ndef square(value):\n    return value * value\nprint(square(5))', '结果:25\n'],
      check: ['修复包装器遗漏返回值的问题，应得到 12。', 'from functools import wraps\ndef decorate(func):\n    @wraps(func)\n    def wrapper(value):\n        func(value)\n    return wrapper\n@decorate\ndef twice(value):\n    return value * 2\nprint(twice(6))', 'from functools import wraps\ndef decorate(func):\n    @wraps(func)\n    def wrapper(value):\n        return func(value)\n    return wrapper\n@decorate\ndef twice(value):\n    return value * 2\nprint(twice(6))', '12\n'],
      write: ['用装饰器把问候函数的返回字符串转成大写，保留 wraps；输出 greet() 的 HELLO。', 'from functools import wraps\ndef uppercase(func):\n    @wraps(func)\n    def wrapper():\n        return func().upper()\n    return wrapper\n@uppercase\ndef greet():\n    return "hello"\nprint(greet())', 'HELLO\n'], sources: source('library/functools.html#functools.wraps', 'functools.wraps') }
  ]],
  ['用对象组织数据和行为', [
    { title: '自动初始化和实例方法', objective: '让不同记录各自保存状态，并通过方法更新。', keyword: 'class',
      paragraphs: ['同一天有多个人学习，每个人的分钟数应各自保存。类描述共同结构，实例代表具体记录；创建两个实例，就得到两份独立的状态。', '__init__ 在实例创建时初始化字段，self 指向当前实例。调用 record.add(5) 时，Python 把 record 作为 self，5 作为 minutes；方法再修改 record.minutes。', '别把每个实例独有的可变清单放在类属性里，否则可能由多个实例共享。实例字段通常在 __init__ 中赋给 self；参数名字相同也不会自动成为字段。', '下划线前缀是一种接口约定，不是权限系统。先用清楚的方法维护规则，确实需要控制赋值时再了解 property；类并不自动保证分钟数非负。', '代码块语法上不能完全空着，class Marker: 后的缩进块可写 pass，表示暂时不做任何操作。pass 不会像 break 那样退出循环，也不会像 continue 那样跳过后半轮，它只是空语句。'],
      example: `class Session:
    def __init__(self, minutes):
        self.minutes = minutes
    def add(self, minutes):
        self.minutes += minutes

record = Session(15)
record.add(5)
print(record.minutes)`, expectedOutput: '20\n',
      tokens: [['class Session', '定义实例共同遵循的结构与方法。'], ['self', '指向本次方法调用正在操作的实例。'], ['__init__', '创建实例时设置初始字段。']],
      quiz: ['a 与 b 是两个实例，self.minutes 通常属于谁？', ['所有实例共享一个值', '当前实例', '只能属于类'], 1, '赋给 self 的字段保存在当前实例中。'], tip: '字段写成 self.名字；方法调用时点号前面的对象就是当前 self。',
      practice: ['初始 15 分钟，再增加 10 分钟。', 'class Session:\n    def __init__(self, minutes):\n        self.minutes = minutes\n    def add(self, minutes):\n        self.minutes += minutes\nrecord = Session(15)\nrecord.add(5)\nprint(record.minutes)', 'class Session:\n    def __init__(self, minutes):\n        self.minutes = minutes\n    def add(self, minutes):\n        self.minutes += minutes\nrecord = Session(15)\nrecord.add(10)\nprint(record.minutes)', '25\n'],
      check: ['方法应修改实例字段，修复只改局部参数的问题。', 'class Book:\n    def __init__(self, pages):\n        self.pages = pages\n    def read(self, count):\n        count += 5\nbook = Book(10)\nbook.read(5)\nprint(book.pages)', 'class Book:\n    def __init__(self, pages):\n        self.pages = pages\n    def read(self, count):\n        self.pages += count\nbook = Book(10)\nbook.read(5)\nprint(book.pages)', '15\n'],
      write: ['定义 Box，初始数量通过 __init__ 传入，提供 double 方法将数量翻倍；创建数量 7 的实例并输出翻倍后的数量。', 'class Box:\n    def __init__(self, count):\n        self.count = count\n    def double(self):\n        self.count *= 2\nbox = Box(7)\nbox.double()\nprint(box.count)', '14\n'], sources: source('tutorial/classes.html#class-objects', '类与实例') },
    { title: '继承、重写与组合', objective: '复用共同接口，并用明确的对象关系组织功能。', keyword: 'class',
      paragraphs: ['普通任务和限时任务都有标题，但显示提醒的规则不同。继承让子类沿用基础结构，再重写特定方法；调用者只需使用相同的方法名。', 'TimedTask(Task) 表示继承 Task。没有重写 __init__ 时沿用父类初始化；summary 的重写先用 super().summary() 取得父类文字，再追加本类信息。', '继承表达“是一种”关系；如果一个报告只是“拥有一份记录”，把记录保存为字段更自然，这叫组合。为了只复用两行代码而建立很深的继承链，会使行为更难追踪。', '重写方法应维护原接口的含义，别让子类突然返回不兼容的数据。Python 会在运行时查找方法，但不会替你证明子类满足业务约定，仍需要边界测试。'],
      example: `class Task:
    def __init__(self, title):
        self.title = title
    def summary(self):
        return self.title

class TimedTask(Task):
    def summary(self):
        return super().summary() + ":限时"

print(TimedTask("阅读").summary())`, expectedOutput: '阅读:限时\n',
      tokens: [['class TimedTask(Task)', '创建继承基础任务的子类。'], ['super()', '按方法解析顺序取得上层实现的入口。'], ['重写', '子类为同名方法提供新的实现。']],
      quiz: ['报告需要保存一份记录，通常更直接的关系是？', ['报告继承记录', '报告有一个记录字段', '复制记录类全部代码'], 1, '“拥有”关系优先用组合表达。'], tip: '需要父类行为时显式调用 super；“拥有”一种数据通常使用字段组合。',
      practice: ['任务标题改为“绘画”，保持限时标记。', 'class Task:\n    def __init__(self, title):\n        self.title = title\n    def summary(self):\n        return self.title\nclass TimedTask(Task):\n    def summary(self):\n        return super().summary() + ":限时"\nprint(TimedTask("阅读").summary())', 'class Task:\n    def __init__(self, title):\n        self.title = title\n    def summary(self):\n        return self.title\nclass TimedTask(Task):\n    def summary(self):\n        return super().summary() + ":限时"\nprint(TimedTask("绘画").summary())', '绘画:限时\n'],
      check: ['子类应在基础费用上加 2，修复忽略父类费用的问题。', 'class Fee:\n    def amount(self):\n        return 5\nclass DeliveryFee(Fee):\n    def amount(self):\n        return 2\nprint(DeliveryFee().amount())', 'class Fee:\n    def amount(self):\n        return 5\nclass DeliveryFee(Fee):\n    def amount(self):\n        return super().amount() + 2\nprint(DeliveryFee().amount())', '7\n'],
      write: ['定义 Record 类保存 minutes，再定义 Report 类通过字段持有 Record；summary 返回记录分钟数，输出 35。', 'class Record:\n    def __init__(self, minutes):\n        self.minutes = minutes\nclass Report:\n    def __init__(self, record):\n        self.record = record\n    def summary(self):\n        return self.record.minutes\nprint(Report(Record(35)).summary())', '35\n'], sources: source('tutorial/classes.html#inheritance', '继承') },
    { title: 'dataclass 与类型标注', objective: '用数据类减少重复初始化，并理解标注的实际边界。', keyword: 'dataclass',
      paragraphs: ['一条库存记录主要保存名字和数量，手写初始化方法容易重复。dataclass 根据带标注的字段生成初始化、展示和相等比较等常用方法。', '@dataclass 下的 name: str 和 count: int 描述两个字段；Item("铅笔", 6) 按字段顺序创建实例。随后读取 item.count 与普通实例字段相同，类型标注不会改变读取方式。', 'Python 默认不会因标注自动拒绝错误类型。name: str 是给读者和检查工具的信息，若外部输入必须为数字，仍需显式转换和验证，不能只给字段写 int 就当完成。', '可变默认值要用 field(default_factory=list)，保证每个实例独立创建列表。frozen=True 可阻止普通字段赋值，但也不代表所有嵌套对象深度不可变。'],
      example: `from dataclasses import dataclass

@dataclass
class Item:
    name: str
    count: int = 0

item = Item("铅笔", 6)
print(item.name)
print(item.count)`, expectedOutput: '铅笔\n6\n',
      tokens: [['dataclass', '依据字段定义生成常用的实例方法。'], ['name: str', '标注字段预期类型，本身不做运行时校验。'], ['default_factory', '为每个实例创建独立的可变默认数据。']],
      quiz: ['字段标注 count: int 是否自动校验所有传入值？', ['是', '否', '只校验字符串'], 1, '标准 Python 的类型标注本身不实施这种运行时检查。'], tip: '先导入 dataclass，再写字段；对外部数据仍要显式校验。',
      practice: ['将数量改为 9，输出新的数量。', 'from dataclasses import dataclass\n@dataclass\nclass Item:\n    name: str\n    count: int = 0\nprint(Item("铅笔", 6).count)', 'from dataclasses import dataclass\n@dataclass\nclass Item:\n    name: str\n    count: int = 0\nprint(Item("铅笔", 9).count)', '9\n'],
      check: ['字段顺序为名字、数量，修复实例参数传反的问题。', 'from dataclasses import dataclass\n@dataclass\nclass Item:\n    name: str\n    count: int\nprint(Item(5, "书").count)', 'from dataclasses import dataclass\n@dataclass\nclass Item:\n    name: str\n    count: int\nprint(Item("书", 5).count)', '5\n'],
      write: ['定义 Reading 数据类，字段 title:str、pages:int；创建“星图”42页的记录，输出“星图:42”。', 'from dataclasses import dataclass\n@dataclass\nclass Reading:\n    title: str\n    pages: int\nrecord = Reading("星图", 42)\nprint(f"{record.title}:{record.pages}")', '星图:42\n'], sources: source('library/dataclasses.html', '数据类') }
  ]],
  ['迭代器与生成器', [
    { title: '迭代器协议与 while', objective: '显式取下一项，处理耗尽，并理解循环停止。', keyword: 'iter',
      paragraphs: ['扫描器一次送来一条记录时，不一定先有完整列表。可迭代对象能交出迭代器，迭代器负责记住当前进度；for 正是在不断取得下一项。', 'iter([10,20]) 生成迭代器，next 每次前进一个位置。第三次已没有数据，next(iterator, 0) 使用默认值 0；不提供默认值时会抛出 StopIteration。', 'while 根据条件反复执行，不能忘记更新条件。本课用 while True 配合 break 在取完时退出；continue 则跳过当前轮剩下部分，继续检查下一项，不是结束整个循环。', '迭代器通常只能消费一次。再次遍历耗尽的迭代器不会回到开头；需要重复处理时重新调用 iter，或在数据量允许时保存成列表。'],
      example: `iterator = iter([10, 20])
while True:
    value = next(iterator, None)
    if value is None:
        break
    print(value)`, expectedOutput: '10\n20\n',
      tokens: [['iter', '从可迭代对象获得记录当前位置的迭代器。'], ['next(iterator, None)', '取得下一项，耗尽时使用 None。'], ['break', '立即结束当前最内层循环。']],
      quiz: ['同一个迭代器耗尽后，再继续 next(it, 0) 得到什么？', ['重新从第一项开始', '默认值 0', '列表长度'], 1, '迭代器不会自动重置，默认值用于处理耗尽。'], tip: 'while 循环必须有可达到的退出条件；哨兵 None 不应与正常数据混淆。',
      practice: ['依次输出 3、6、9 三条记录。', 'iterator = iter([3, 6])\nfor value in iterator:\n    print(value)', 'iterator = iter([3, 6, 9])\nfor value in iterator:\n    print(value)', '3\n6\n9\n'],
      check: ['需要第二项，修复只取一次的问题。', 'iterator = iter([8, 13])\nprint(next(iterator))', 'iterator = iter([8, 13])\nnext(iterator)\nprint(next(iterator))', '13\n'],
      write: ['创建 [0,4,0,7] 的迭代器，使用循环，遇到 0 用 continue 跳过，输出非零项各占一行。', 'iterator = iter([0, 4, 0, 7])\nfor value in iterator:\n    if value == 0:\n        continue\n    print(value)', '4\n7\n'], sources: source('tutorial/classes.html#iterators', '迭代器') },
    { title: '生成器与 yield', objective: '按需生成数据，理解暂停与继续的位置。', keyword: 'yield',
      paragraphs: ['长时间记录不一定要一次全部装进列表。包含 yield 的函数在调用时返回生成器，真正取数据时才开始执行，并可以在每次交出一项后暂停。', 'countdown(3) 还没有输出；for 开始取值，函数先 yield 3，下一次取值才从暂停位置继续并减为 2。直到 while 条件不成立，生成器结束。', 'return 结束生成器，yield 交出一个值后保留执行位置。把 yield 错写成 return 会只交回普通值或过早停止，无法逐项继续；生成器同样通常只能消费一次。', '惰性处理能减少同时保存的数据量，但并非所有算法都适合。需要随机下标、反复排序或多次扫描时，可以明确调用 list 收集结果，并承担相应内存开销。'],
      example: `def countdown(number):
    while number > 0:
        yield number
        number -= 1

print(list(countdown(3)))`, expectedOutput: '[3, 2, 1]\n',
      tokens: [['yield', '交出本项并暂停，下一次取值时继续。'], ['生成器', '记住暂停位置的迭代器。'], ['list(countdown(3))', '消费生成器，把所有结果收集成列表。']],
      quiz: ['执行到 yield 之后，下次取值从哪里继续？', ['永远从函数第一行', '从刚才暂停的位置继续', '从调用者的上一行'], 1, '生成器保留局部状态与执行位置。'], tip: 'yield 交一项，return 结束；每次恢复后都要向循环停止条件前进。',
      practice: ['从 4 开始倒数到 1。', 'def countdown(number):\n    while number > 0:\n        yield number\n        number -= 1\nprint(list(countdown(3)))', 'def countdown(number):\n    while number > 0:\n        yield number\n        number -= 1\nprint(list(countdown(4)))', '[4, 3, 2, 1]\n'],
      check: ['应生成每个数的平方，修复直接返回原值的问题。', 'def squares(values):\n    for value in values:\n        yield value\nprint(list(squares([2, 3])))', 'def squares(values):\n    for value in values:\n        yield value * value\nprint(list(squares([2, 3])))', '[4, 9]\n'],
      write: ['定义 even_numbers(limit)，使用 yield 生成 0 到 limit 之前的偶数，输出 limit=7 的列表。', 'def even_numbers(limit):\n    for number in range(limit):\n        if number % 2 == 0:\n            yield number\nprint(list(even_numbers(7)))', '[0, 2, 4, 6]\n'], sources: source('tutorial/classes.html#generators', '生成器') },
  ]],
  ['让程序面对真实输入', [
    { id: 'python-22', title: '异常、输入与主动校验', objective: '处理格式错误，并主动拒绝不符合业务规则的数据。', keyword: 'try',
      paragraphs: ['输入框里的内容首先是文字，"20" 需要转换成整数，"明天" 则不能。try 把可能失败的转换围起来，except ValueError 处理预期的格式错误。', 'input() 从程序输入读取一行且去掉末尾换行，再由 int 转换。转换成功后还要验证非负等业务条件；raise ValueError 可以主动说明数字格式正确、含义却不合适。', '只捕获自己能处理的异常，别用一个空的 except 掩盖所有错误。异常类型比错误提示文字更稳定；EOFError 表示没有输入，和 ValueError 表示格式无效是不同情况。', 'else 可放只在没有异常时运行的步骤，finally 负责不论成败的清理。本例把提示输出固定为两种结果，方便先用合法值和负数验证边界，再补空输入测试。', '多条规则用 and、or、not 连接：minutes >= 0 and minutes <= 120 要两边都真，minutes < 0 or minutes > 120 只要一边真，not valid 取反。and/or 从左到右短路求值，返回操作数本身；因此 value or 默认值 会把合法的零也替换掉。'],
      exampleInput: '20\n', example: `try:
    minutes = int(input())
    if minutes < 0:
        raise ValueError("negative minutes")
except (ValueError, EOFError):
    print("无效记录")
else:
    print(minutes + 5)`, expectedOutput: '25\n',
      tokens: [['try / except', '尝试执行并处理指定类型的异常。'], ['raise ValueError', '主动拒绝不符合规则的值。'], ['input()', '从标准输入读取一行文字。']],
      quiz: ['int("-3") 成功后，分钟数是否一定可接受？', ['一定可接受', '仍要检查非负规则', '转换会自动拒绝负数'], 1, '语言转换只检查整数表示，业务规则需要自己验证。'], tip: '先转换，再验证；只在成功分支使用转换结果，区分格式与业务边界。',
      practice: ['成功分支改成加 10，程序输入为 30。', 'try:\n    minutes = int(input())\n    if minutes < 0:\n        raise ValueError("negative")\nexcept (ValueError, EOFError):\n    print("无效记录")\nelse:\n    print(minutes + 5)', 'try:\n    minutes = int(input())\n    if minutes < 0:\n        raise ValueError("negative")\nexcept (ValueError, EOFError):\n    print("无效记录")\nelse:\n    print(minutes + 10)', '40\n', '30\n'],
      check: ['输入 -2 时应拒绝，修复遗漏非负检查的问题。', 'try:\n    minutes = int(input())\nexcept (ValueError, EOFError):\n    print("无效记录")\nelse:\n    print(minutes)', 'try:\n    minutes = int(input())\n    if minutes < 0:\n        raise ValueError("negative")\nexcept (ValueError, EOFError):\n    print("无效记录")\nelse:\n    print(minutes)', '无效记录\n', '-2\n'],
      write: ['读取一本书的页数并加倍；拒绝非整数、空输入和小于 1 的数，拒绝时输出“页数无效”。本题输入 12。', 'try:\n    pages = int(input())\n    if pages < 1:\n        raise ValueError("pages")\nexcept (ValueError, EOFError):\n    print("页数无效")\nelse:\n    print(pages * 2)', '24\n', '12\n'], sources: source('tutorial/errors.html', '异常与错误') },
    { id: 'python-21', title: 'with 与上下文管理', objective: '让资源清理随着代码块退出而执行。', keyword: 'contextmanager',
      paragraphs: ['借到一件工具后，正常结束或中途失败都应归还。with 为这类获取与清理定义明确边界，避免每个返回位置都手写一次清理。', '@contextmanager 把生成器函数变成上下文管理器。yield 前是进入步骤，yield 的值交给 as 后的变量；with 块结束后，函数继续执行 finally 中的离开步骤。', '这样的生成器必须恰好 yield 一次。清理放在 finally，正常结束、异常离开都能到达；若只是记录异常而不想吞掉它，需要重新抛出。', 'open 等标准资源已经支持 with，不必自己再包装一层。本课用固定输出展示生命周期，后面文件课直接使用标准资源；不能把 with 当成事务自动回滚。'],
      example: `from contextlib import contextmanager

@contextmanager
def borrowed():
    print("领取")
    try:
        yield "望远镜"
    finally:
        print("归还")

with borrowed() as tool:
    print(tool)`, expectedOutput: '领取\n望远镜\n归还\n',
      tokens: [['contextmanager', '把恰好 yield 一次的生成器包装成上下文管理器。'], ['with ... as tool', '进入资源块，把进入时交出的值绑定给 tool。'], ['finally', '离开时仍执行清理步骤。']],
      quiz: ['希望异常离开时也清理，清理语句应放在哪里？', ['只放在正常分支', 'finally 中', 'yield 之前全部清理'], 1, 'finally 表达无论如何离开都需要执行的清理。'], tip: '进入在 yield 前，块中的工作在暂停期间，finally 负责退出清理。',
      practice: ['把借用物品改为“相机”，保持领取和归还顺序。', 'from contextlib import contextmanager\n@contextmanager\ndef borrowed():\n    print("领取")\n    try:\n        yield "望远镜"\n    finally:\n        print("归还")\nwith borrowed() as tool:\n    print(tool)', 'from contextlib import contextmanager\n@contextmanager\ndef borrowed():\n    print("领取")\n    try:\n        yield "相机"\n    finally:\n        print("归还")\nwith borrowed() as tool:\n    print(tool)', '领取\n相机\n归还\n'],
      check: ['退出时应追加 close，修复写错清理标签的问题。', 'from contextlib import contextmanager\n@contextmanager\ndef managed():\n    try:\n        yield "open"\n    finally:\n        print("open")\nwith managed() as value:\n    print(value)', 'from contextlib import contextmanager\n@contextmanager\ndef managed():\n    try:\n        yield "open"\n    finally:\n        print("close")\nwith managed() as value:\n    print(value)', 'open\nclose\n'],
      write: ['定义临时状态上下文：进入打印 start，交出数值 6，退出打印 done；在 with 内输出数值的两倍。', 'from contextlib import contextmanager\n@contextmanager\ndef state():\n    print("start")\n    try:\n        yield 6\n    finally:\n        print("done")\nwith state() as number:\n    print(number * 2)', 'start\n12\ndone\n'], sources: source('library/contextlib.html#contextlib.contextmanager', '上下文管理') },
    { title: '模块、主入口与虚拟环境', objective: '分开可复用计算与直接运行入口，建立本地环境。', keyword: '__name__',
      paragraphs: ['一个统计函数既要被直接运行，也可能被别的程序导入。把计算写成函数，在 if __name__ == "__main__" 下放演示入口，可以防止导入模块时意外开始交互。', '直接运行 main.py 时，当前模块名字为 __main__，入口中的 main() 被调用；被 import 时通常是文件名对应的模块名，演示分支就不执行。不要把入口判断写成赋值。', '本课在线只提交一个文件；多文件练习要在自己的电脑新建 stats.py 和 main.py，再写 from stats import total。不要给文件命名为 json.py 等标准库名字，否则可能遮挡真正模块。', 'python -m venv .venv 创建隔离环境，Windows 可直接调用 .venv\\Scripts\\python.exe；用该解释器执行 -m pip 能确保包装进对应环境。标准库课程不需要安装第三方包，也不要把密钥或 .venv 交进版本库。'],
      example: `def total(values):
    return sum(values)

def main():
    print(total([10, 15]))

if __name__ == "__main__":
    main()`, expectedOutput: '25\n',
      tokens: [['__name__', '模块运行身份，直接执行脚本时为 __main__。'], ['import', '加载模块并使用它公开的定义。'], ['python -m venv .venv', '用选定的解释器创建独立环境。']],
      quiz: ['把演示入口放在主入口判断下，主要为了什么？', ['让所有导入立即执行演示', '导入时复用函数而不自动运行演示', '隐藏所有变量'], 1, '直接运行与导入时，模块名字不同。'], tip: '函数定义可复用，演示调用放主入口；多文件组织在本地实验完成。',
      practice: ['统计数据改为 20、30。', 'def total(values):\n    return sum(values)\nif __name__ == "__main__":\n    print(total([10, 15]))', 'def total(values):\n    return sum(values)\nif __name__ == "__main__":\n    print(total([20, 30]))', '50\n'],
      check: ['修复主入口名字拼错导致不输出的问题。', 'def main():\n    print("ready")\nif __name__ == "main":\n    main()', 'def main():\n    print("ready")\nif __name__ == "__main__":\n    main()', 'ready\n'],
      write: ['定义 remaining(target, done)，结果不能低于零；主入口输出目标 40、已完成 25 的剩余量。', 'def remaining(target, done):\n    return max(0, target - done)\nif __name__ == "__main__":\n    print(remaining(40, 25))', '15\n'],
      lab: { title: '建立可复用的本地两文件项目', steps: ['建立空练习目录，执行 python -m venv .venv；Windows 执行 .venv\\Scripts\\python.exe --version，确认实际解释器。', 'stats.py 只定义 total(values)；main.py 写 from stats import total，在主入口中输出 total([10,15])。', '使用虚拟环境解释器执行 main.py，再执行 -c "import stats"，确认导入不打印演示。用 -m pip --version 核对包安装位置，本课不安装外部包。'], verify: 'main.py 输出 25；只导入 stats 无额外输出。这是本地自查，网页只判定当前单文件程序。' }, sources: [...source('tutorial/modules.html', '模块'), ...source('tutorial/venv.html', '虚拟环境')] },
    { title: '文件、编码与 pathlib', objective: '安全读写文本，使用明确编码和临时目录。', keyword: 'Path',
      paragraphs: ['学习记录要跨运行保存时，需要文件。Path 描述路径，write_text 和 read_text 可以处理小文本；用 UTF-8 明确编码，避免中文在不同电脑上表现不同。', 'TemporaryDirectory 创建本次练习独用的目录，with 结束后清理。Path(folder) / "notes.txt" 拼接文件名，写入之后再读取，splitlines 按换行边界拆成列表并移除各行的换行符，最后统计列表元素数量。', 'write_text 会覆盖原文件，因此先在练习目录操作。大文件应使用 with path.open(...) 逐行处理，而非一次 read_text；需要保留末尾空行时也不应随手 strip。', '路径存在不等于一定有权限，读写可能抛 OSError。线上隔离环境的文件不会替你长期保存，本地实验才是持久化实践；不要在示例中读用户真实目录。'],
      example: `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "notes.txt"
    path.write_text("Python\\nC\\n", encoding="utf-8")
    lines = path.read_text(encoding="utf-8").splitlines()
    print(len(lines))`, expectedOutput: '2\n',
      tokens: [['Path', '以对象方式表示和拼接文件路径。'], ['encoding="utf-8"', '明确文本如何转换成字节。'], ['TemporaryDirectory', '创建练习专用临时目录，退出时清理。']],
      quiz: ['默认需要保留旧文件时，可以直接随意 write_text 吗？', ['可以，它自动追加', '不可以，它会覆盖', '只覆盖数字'], 1, 'write_text 以写入模式创建或截断文件。'], tip: '示例只操作自己创建的临时文件，读写都明确 UTF-8；线上文件不持久。',
      practice: ['写入 Python、C、Go 三行，再统计行数。', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "notes.txt"\n    path.write_text("Python\\nC\\n", encoding="utf-8")\n    print(len(path.read_text(encoding="utf-8").splitlines()))', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "notes.txt"\n    path.write_text("Python\\nC\\nGo\\n", encoding="utf-8")\n    print(len(path.read_text(encoding="utf-8").splitlines()))', '3\n'],
      check: ['想输出第一行，修复错误地取到第二行的问题。', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "book.txt"\n    path.write_text("星图\\n海风\\n", encoding="utf-8")\n    print(path.read_text(encoding="utf-8").splitlines()[1])', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "book.txt"\n    path.write_text("星图\\n海风\\n", encoding="utf-8")\n    print(path.read_text(encoding="utf-8").splitlines()[0])', '星图\n'],
      write: ['在临时目录写 totals.txt，内容为两行 12 与 18；读取后转为整数并输出总和。', 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "totals.txt"\n    path.write_text("12\\n18\\n", encoding="utf-8")\n    print(sum(int(line) for line in path.read_text(encoding="utf-8").splitlines()))', '30\n'],
      lab: { title: '在自己的练习目录保存记录', steps: ['新建单独的 file-lab 文件夹，进入后再运行程序；不要把测试路径设为已有作品。', '用 Path("notes.txt").write_text 写入两行课程名，读回并打印；确认编辑器里文件为 UTF-8。', '使用 with Path("notes.txt").open("a", encoding="utf-8") as file 追加一行，再逐行读取。另用不存在的文件名，捕获 FileNotFoundError 并给出说明。'], verify: '关闭程序后文件仍存在，追加后原来两行保留；不存在路径被明确处理。网页临时目录实验不检查本地文件。' }, sources: source('library/pathlib.html', 'pathlib') }
  ]],
  ['交换结构化数据', [
    { title: 'JSON 与记录校验', objective: '在文字和 Python 数据之间转换，并检查字段。', keyword: 'json',
      paragraphs: ['两个程序交换一条记录时，不能直接传 Python 变量。JSON 用通用文本描述对象、数组、文字等数据；json.loads 解析文本，json.dumps 把支持的数据编码成文本。', 'loads 后得到普通字典，仍需要检查字段和类型。本例取出 minutes，再把增加后的值存回去；dumps 使用 ensure_ascii=False 直接显示中文，sort_keys=True 保持字段显示顺序一致。', 'JSON 对象键是字符串，true、false、null 与 Python 的 True、False、None 对应。集合、自定义实例等不能默认直接编码，日期也需要约定明确格式。', '格式正确不代表业务合法。实际入口还要检查顶层结构、必要字段、数字范围，并处理 JSONDecodeError；不要用 eval 解析外部文本，解析数据不需要执行代码。'],
      example: `import json
record = json.loads('{"subject":"阅读","minutes":20}')
record["minutes"] += 5
print(json.dumps(record, ensure_ascii=False, sort_keys=True))`, expectedOutput: '{"minutes": 25, "subject": "阅读"}\n',
      tokens: [['json.loads', '把合法 JSON 文本解析成 Python 数据。'], ['json.dumps', '把支持的数据编码为 JSON 文本。'], ['JSONDecodeError', '输入文本不符合 JSON 语法时的异常。']],
      quiz: ['解析 JSON 文本应选哪个函数？', ['eval', 'json.loads', 'print'], 1, 'loads 解析数据；eval 会执行表达式，不应用于外部数据。'], tip: 'loads 负责语法，代码仍要检查字段；输出 JSON 时明确中文和排序策略。',
      practice: ['记录分钟数增加 10，输出新的数值。', 'import json\nrecord = json.loads(\'{"minutes":20}\')\nrecord["minutes"] += 5\nprint(record["minutes"])', 'import json\nrecord = json.loads(\'{"minutes":20}\')\nrecord["minutes"] += 10\nprint(record["minutes"])', '30\n'],
      check: ['缺失 minutes 应按默认 0 处理，修复读取不存在键的问题。', 'import json\nrecord = json.loads(\'{"subject":"阅读"}\')\nprint(record["minutes"])', 'import json\nrecord = json.loads(\'{"subject":"阅读"}\')\nprint(record.get("minutes", 0))', '0\n'],
      write: ['解析含三条记录 minutes=10、15、25 的 JSON 数组，输出分钟数总和。', 'import json\nrecords = json.loads(\'[{"minutes":10},{"minutes":15},{"minutes":25}]\')\nprint(sum(record["minutes"] for record in records))', '50\n'], sources: source('library/json.html', 'JSON') },
    { title: 'CSV 表格与列名', objective: '按列名读取表格，处理数字列与引号。', keyword: 'csv',
      paragraphs: ['表格导出常用 CSV，但字段里面也可能含逗号或引号。手写 split(",") 无法正确处理这些情况，应交给 csv 模块按规则解析。', 'StringIO 把文字当作内存文件，方便在线演示；DictReader 用第一行作为列名，每一行得到一个字典。minutes 列读出仍是字符串，int 转换后才能数值相加。', '真实文件使用 open(..., newline="", encoding="utf-8")，由 CSV 模块处理换行。写表格时用 writer 或 DictWriter 自动转义引号，不要自己拼接字段。', '列名重复、缺失字段、非数字单元格都需要入口验证。CSV 本身不携带强类型；把它导入电子表格时还要留意外部内容可能被当作公式解释，本课只用自己写的静态数据。'],
      example: `import csv
from io import StringIO
text = "subject,minutes\\nPython,20\\nC,15\\n"
rows = csv.DictReader(StringIO(text))
print(sum(int(row["minutes"]) for row in rows))`, expectedOutput: '35\n',
      tokens: [['csv.DictReader', '以表头为字典键读取每一行。'], ['StringIO', '把字符串当作可读写的文本流。'], ['int(row["minutes"])', '将表格中的文本数字明确转换成整数。']],
      quiz: ['CSV 中被引号包住的字段含逗号，应用什么读取？', ['直接 split(",")', 'csv 模块', '删除全部引号'], 1, 'CSV 解析器会识别带引号字段内的分隔符。'], tip: '表头负责名字，单元格仍是文字；使用 CSV 解析器处理引号与换行。',
      practice: ['给表格增加 Go,30 一行，重新统计总时长。', 'import csv\nfrom io import StringIO\ntext = "subject,minutes\\nPython,20\\nC,15\\n"\nprint(sum(int(row["minutes"]) for row in csv.DictReader(StringIO(text))))', 'import csv\nfrom io import StringIO\ntext = "subject,minutes\\nPython,20\\nC,15\\nGo,30\\n"\nprint(sum(int(row["minutes"]) for row in csv.DictReader(StringIO(text))))', '65\n'],
      check: ['应累加数字而不是拼接文字，修复得到 105 的问题。', 'import csv\nfrom io import StringIO\nrows = list(csv.DictReader(StringIO("name,minutes\\na,10\\nb,5\\n")))\nprint(rows[0]["minutes"] + rows[1]["minutes"])', 'import csv\nfrom io import StringIO\nrows = list(csv.DictReader(StringIO("name,minutes\\na,10\\nb,5\\n")))\nprint(int(rows[0]["minutes"]) + int(rows[1]["minutes"]))', '15\n'],
      write: ['用 csv.reader 读取一行带引号的 CSV："海,风",12；输出第一列文字和第二列乘 2 的数，各占一行。', 'import csv\nfrom io import StringIO\nrow = next(csv.reader(StringIO(\'"海,风",12\\n\')))\nprint(row[0])\nprint(int(row[1]) * 2)', '海,风\n24\n'], sources: source('library/csv.html', 'CSV') },
    { title: '正则校验与文本提取', objective: '区分整段校验和搜索，使用明确的字符范围。', keyword: 're',
      paragraphs: ['课程编号规定为两个大写英文字母和三位数字。正则表达式能集中描述这条格式规则，但它只检查格式，不会知道编号是否真的存在。', 're.fullmatch(r"[A-Z]{2}[0-9]{3}", code) 要求整段匹配，返回匹配对象或 None。bool 把“有匹配对象”变成 True；r 前缀让反斜线主要交给正则解释。', 'search 在文本里找第一个匹配，findall 返回所有匹配，不能把 search 的局部成功当成整段校验。这里用 [0-9] 明确限制 ASCII 数字，避免误以为 \\d 只匹配这十个字符。', '复杂嵌套重复可能消耗大量时间，不应直接接受任意外部正则。日期合法性、JSON 结构等已有专门解析工具，正则只承担适合它的有限格式任务。'],
      example: `import re
code = "PY012"
print(bool(re.fullmatch(r"[A-Z]{2}[0-9]{3}", code)))
print(re.findall(r"[0-9]+", "读12页，再读8页"))`, expectedOutput: "True\n['12', '8']\n",
      tokens: [['re.fullmatch', '只有整个字符串都符合模式才成功。'], ['[0-9]{3}', '恰好三个 ASCII 十进制数字。'], ['re.findall', '提取全部匹配结果，不负责整段合法性。']],
      quiz: ['要拒绝 PY012extra，应该选哪个接口？', ['search', 'fullmatch', 'findall'], 1, 'fullmatch 要求整段匹配，不能只接受一个合法前缀。'], tip: '校验整段用 fullmatch，提取片段用 findall；写清字符种类和数量。',
      practice: ['编号改为 GO123，验证仍符合规则。', 'import re\nprint(bool(re.fullmatch(r"[A-Z]{2}[0-9]{3}", "go123")))', 'import re\nprint(bool(re.fullmatch(r"[A-Z]{2}[0-9]{3}", "GO123")))', 'True\n'],
      check: ['应拒绝带后缀的编号，修复只检查局部匹配的问题。', 'import re\nprint(bool(re.search(r"[A-Z]{2}[0-9]{3}", "PY012extra")))', 'import re\nprint(bool(re.fullmatch(r"[A-Z]{2}[0-9]{3}", "PY012extra")))', 'False\n'],
      write: ['从“书12本，笔8支，纸30张”提取所有数字，转换为整数并输出总和。', 'import re\nvalues = re.findall(r"[0-9]+", "书12本，笔8支，纸30张")\nprint(sum(int(value) for value in values))', '50\n'], sources: source('library/re.html', '正则表达式') }
  ]],
  ['常用标准库与可重复测试', [
    { title: 'datetime 日期与时间差', objective: '使用日期对象计算跨度，避免手写月末规则。', keyword: 'date',
      paragraphs: ['借阅期限跨过月末时，不能只对“日”字段加数字。date 表示日历日期，timedelta 表示一段时长，库会处理月长和闰年等规则。', 'date.fromisoformat 把 YYYY-MM-DD 转为日期对象；两个 date 相减得到 timedelta，读取 days 得到相差天数。加 timedelta(days=3) 得到新的日期，原日期不变。', 'date 适合只关心哪一天的业务。准确时刻需要 datetime，并考虑时区；朴素时间与带时区时间不应混着比较，本课固定日期以保证每次输出相同。', '无效日期会抛 ValueError，不会把 2 月 30 日自动修成三月。计算“包含首尾的日历天数”时可能要另加一天，业务计数规则要先讲清，本例使用通常的差值。'],
      example: `from datetime import date, timedelta
start = date.fromisoformat("2024-02-28")
end = start + timedelta(days=2)
print(end.isoformat())
print((end - start).days)`, expectedOutput: '2024-03-01\n2\n',
      tokens: [['date', '表示不含时刻和时区的日历日期。'], ['timedelta', '表示日期或时间之间的跨度。'], ['isoformat()', '输出明确的 ISO 风格日期文本。']],
      quiz: ['2024-02-28 加两天得到哪一天？', ['2024-02-30', '2024-03-01', '2024-03-02'], 1, '2024 年有 2 月 29 日，之后是 3 月 1 日。'], tip: '让库处理日历边界；日期跨度与是否包含首尾是两种规则。',
      practice: ['在 2024-12-30 上增加 3 天，输出 ISO 日期。', 'from datetime import date, timedelta\nprint((date(2024, 12, 30) + timedelta(days=1)).isoformat())', 'from datetime import date, timedelta\nprint((date(2024, 12, 30) + timedelta(days=3)).isoformat())', '2025-01-02\n'],
      check: ['计算结束减开始的正向天数，修复方向相反的问题。', 'from datetime import date\nstart = date(2024, 5, 1)\nend = date(2024, 5, 6)\nprint((start - end).days)', 'from datetime import date\nstart = date(2024, 5, 1)\nend = date(2024, 5, 6)\nprint((end - start).days)', '5\n'],
      write: ['把 2025-01-01 解析为日期，减去 1 天并输出 ISO 日期。', 'from datetime import date, timedelta\nday = date.fromisoformat("2025-01-01")\nprint((day - timedelta(days=1)).isoformat())', '2024-12-31\n'], sources: source('library/datetime.html', '日期时间') },
    { title: 'collections 计数与队列', objective: '用 Counter 汇总次数，用 deque 实现先进先出。', keyword: 'Counter',
      paragraphs: ['统计重复科目不能用集合，因为次数会丢失。Counter 是字典的专用子类，用元素作键、次数作值；deque 则适合从两端增删的队列。', 'Counter(["C","Python","C"]) 自动将 C 记为 2，Python 记为 1。读取未出现项目返回 0；更新一批数据可用 update，而不是手动为每个新键初始化。', 'deque.append 在右侧加入，popleft 从左侧取出，形成先进先出顺序。空队列 popleft 会抛 IndexError；先判断是否有数据，或让调用者明确处理空的情况。', '计数的显示顺序应由需求决定。为了稳定报告，按 sorted(counter) 遍历键；不要仅凭并列频次时的偶然顺序作业务判断。deque 与 Counter 解决不同任务，不必强行互相替代。'],
      example: `from collections import Counter, deque
counts = Counter(["C", "Python", "C"])
print(counts["C"])
queue = deque(["先读", "再写"])
print(queue.popleft())`, expectedOutput: '2\n先读\n',
      tokens: [['Counter', '把不同元素出现的次数累计为映射。'], ['deque', '支持从两端高效增删的双端队列。'], ['popleft()', '从左端取走一项，空队列时需要处理。']],
      quiz: ['先进先出的队列从右边追加后，应从哪里取？', ['右边 pop', '左边 popleft', '随机位置'], 1, '左边是最早进入、尚未处理的元素。'], tip: '次数用 Counter，队列用 deque；缺失计数是零，空队列取值仍需保护。',
      practice: ['增加一条 C 记录，输出 C 的次数。', 'from collections import Counter\ncounts = Counter(["C", "Python", "C"])\nprint(counts["C"])', 'from collections import Counter\ncounts = Counter(["C", "Python", "C", "C"])\nprint(counts["C"])', '3\n'],
      check: ['队列应先处理 first，修复从右边取造成倒序的问题。', 'from collections import Counter, deque\ncounts = Counter()\nqueue = deque(["first", "second"])\ncounts[queue.pop()] += 1\nprint(counts["first"])', 'from collections import Counter, deque\ncounts = Counter()\nqueue = deque(["first", "second"])\ncounts[queue.popleft()] += 1\nprint(counts["first"])', '1\n'],
      write: ['统计 red、blue、red、green 中各项次数，按字母顺序输出“名字:次数”。', 'from collections import Counter\ncounts = Counter(["red", "blue", "red", "green"])\nfor name in sorted(counts):\n    print(f"{name}:{counts[name]}")', 'blue:1\ngreen:1\nred:2\n'], sources: source('library/collections.html', '容器') },
    { title: 'unittest 与边界用例', objective: '把预期行为写成可重复执行的测试。', keyword: 'TestCase',
      paragraphs: ['只试一个正常值，容易漏掉空记录和刚好达标的情况。自动测试把这些预期固定下来，之后修改实现时仍可重复运行，失败会指出实际值与预期值。', '继承 unittest.TestCase，方法名以 test_ 开头，就能被加载。assertEqual 比较结果，assertRaises 检查预期异常；测试的方法应独立，不依赖执行顺序留下的状态。', '本例运行两个边界测试，再打印 testsRun 和 wasSuccessful，输出不包含机器相关的耗时。完整测试报告写入内存流，若失败应查看报告；真实项目命令使用 python -m unittest -v。', '测试应来自需求，不能把实现逐行抄成另一份算法。至少检查正常、边界和非法输入，并试着故意改坏比较符，确认测试确实能发现错误，而不只是永远打印通过。'],
      example: `import unittest
from io import StringIO

def remaining(target, done):
    return max(0, target - done)

class RemainingTests(unittest.TestCase):
    def test_equal(self):
        self.assertEqual(remaining(20, 20), 0)
    def test_over(self):
        self.assertEqual(remaining(20, 25), 0)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(RemainingTests)
result = unittest.TextTestRunner(stream=StringIO()).run(suite)
print(result.testsRun)
print(result.wasSuccessful())`, expectedOutput: '2\nTrue\n',
      tokens: [['unittest.TestCase', '把独立测试方法组织成可运行的测试类。'], ['assertEqual', '比较实际结果与需求给出的预期值。'], ['wasSuccessful()', '报告是否没有失败或错误，不能代替检查覆盖范围。']],
      quiz: ['哪个测试最能发现把 >= 错写成 > 的问题？', ['远大于门槛', '恰好等于门槛', '只检查函数名字'], 1, '边界值能直接区分两个比较条件。'], tip: '用例描述需求中的边界；故意改坏代码确认测试会失败。',
      practice: ['在现有测试中增加未完成目标用例：remaining(20,5)==15，输出 2 和 True。', 'import unittest\nfrom io import StringIO\ndef remaining(target, done):\n    return max(0, target - done)\nclass Tests(unittest.TestCase):\n    def test_equal(self):\n        self.assertEqual(remaining(20, 20), 0)\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(Tests)\nresult = unittest.TextTestRunner(stream=StringIO()).run(suite)\nprint(result.testsRun)\nprint(result.wasSuccessful())', 'import unittest\nfrom io import StringIO\ndef remaining(target, done):\n    return max(0, target - done)\nclass Tests(unittest.TestCase):\n    def test_equal(self):\n        self.assertEqual(remaining(20, 20), 0)\n    def test_pending(self):\n        self.assertEqual(remaining(20, 5), 15)\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(Tests)\nresult = unittest.TextTestRunner(stream=StringIO()).run(suite)\nprint(result.testsRun)\nprint(result.wasSuccessful())', '2\nTrue\n'],
      check: ['测试要求达到 20 即通过，修复实现的边界比较，使测试成功。', 'import unittest\nfrom io import StringIO\ndef reached(value):\n    return value > 20\nclass Tests(unittest.TestCase):\n    def test_boundary(self):\n        self.assertTrue(reached(20))\nresult = unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(Tests))\nprint(result.wasSuccessful())', 'import unittest\nfrom io import StringIO\ndef reached(value):\n    return value >= 20\nclass Tests(unittest.TestCase):\n    def test_boundary(self):\n        self.assertTrue(reached(20))\nresult = unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(Tests))\nprint(result.wasSuccessful())', 'True\n'],
      write: ['定义 total(values)，返回总和；用 TestCase 分别检查空列表为 0、[3,7] 为 10，运行后输出测试数与是否全部成功。', 'import unittest\nfrom io import StringIO\ndef total(values):\n    return sum(values)\nclass Tests(unittest.TestCase):\n    def test_empty(self):\n        self.assertEqual(total([]), 0)\n    def test_values(self):\n        self.assertEqual(total([3, 7]), 10)\nresult = unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(Tests))\nprint(result.testsRun)\nprint(result.wasSuccessful())', '2\nTrue\n'],
      lab: { title: '运行能发现错误的本地测试', steps: ['把 remaining 放在 stats.py；test_stats.py 导入 unittest 和 remaining，编写正常、恰好完成、超额三项测试。', '在练习目录运行 python -m unittest -v，读每个测试名字与结果；不要只检查退出后有没有文本。', '临时删去 max(0, ...) 的边界保护，再运行，确认超额用例失败；恢复实现并再次运行。'], verify: '正确实现三项通过；故意改坏后至少一项失败。网页仅检查当前单文件里的测试执行摘要。' }, sources: source('library/unittest.html', '单元测试') }
  ]],
  ['并发起步与运行记录', [
    { title: '线程池与有序收集', objective: '提交独立任务并收集结果，理解并发适用范围。', keyword: 'ThreadPoolExecutor',
      paragraphs: ['多个独立文件需要读取时，一个任务等待期间可以让另一个推进。线程池管理有限数量的工作线程，适合有等待的工作；它不是让所有计算都自动变快的开关。', 'with ThreadPoolExecutor(max_workers=2) 创建两名工作者，map 把各输入交给 square。list 消费返回的结果迭代器，按输入次序收集，因此打印结果不会随任务完成先后改变。', '不要在工作线程里直接打印需要固定顺序的报告，先收集再统一输出。共享可变数据仍需要锁或其他协作方式；本例任务只返回自己的数值，不同时修改同一个计数器。', '在常见 CPython 3.12 中，GIL 使普通 Python 密集计算不因线程池就获得多核并行。真实 I/O 仍应设置超时；with 退出会等待任务结束，本例使用很短的纯计算演示接口而非速度承诺。'],
      example: `from concurrent.futures import ThreadPoolExecutor
def square(value):
    return value * value

with ThreadPoolExecutor(max_workers=2) as pool:
    results = list(pool.map(square, [2, 3, 4]))
print(results)`, expectedOutput: '[4, 9, 16]\n',
      tokens: [['ThreadPoolExecutor', '管理固定上限的工作线程。'], ['pool.map', '提交多个输入并按输入顺序取回结果。'], ['with', '离开时关闭线程池并等待已提交任务。']],
      quiz: ['想保证报告按输入顺序显示，应该怎样做？', ['各线程自行打印', '有序收集结果后统一打印', '假设先提交的永远先结束'], 1, '完成顺序不受保证，有序收集让输出确定。'], tip: '任务返回结果，主线程输出；线程池适合等待较多的工作，不承诺计算加速。',
      practice: ['输入改为 3、5，输出平方结果列表。', 'from concurrent.futures import ThreadPoolExecutor\ndef square(value):\n    return value * value\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(square, [2, 3]))\nprint(results)', 'from concurrent.futures import ThreadPoolExecutor\ndef square(value):\n    return value * value\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(square, [3, 5]))\nprint(results)', '[9, 25]\n'],
      check: ['每个值都应加倍，修复任务只加 2 的公式。', 'from concurrent.futures import ThreadPoolExecutor\ndef twice(value):\n    return value + 2\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(twice, [3, 7]))\nprint(results)', 'from concurrent.futures import ThreadPoolExecutor\ndef twice(value):\n    return value * 2\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(twice, [3, 7]))\nprint(results)', '[6, 14]\n'],
      write: ['用最多两条线程分别求 1、2、3 的立方，按输入顺序收集并输出总和。', 'from concurrent.futures import ThreadPoolExecutor\ndef cube(value):\n    return value ** 3\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(cube, [1, 2, 3]))\nprint(sum(results))', '36\n'], sources: source('library/concurrent.futures.html', '线程池') },
    { title: 'asyncio 与协程任务', objective: '显式运行和等待协程，按输入顺序取得结果。', keyword: 'asyncio',
      paragraphs: ['一次程序可能等待很多独立请求。asyncio 用事件循环在协程等待时调度其他工作；它要求操作主动让出执行机会，普通阻塞调用不会自动变成异步。', 'async def 创建协程函数，调用它先得到协程对象；asyncio.run(main()) 才运行顶层入口。main 中用 gather 等待多个协程，并按传入次序返回它们的结果。', 'await asyncio.sleep(0) 只为演示主动让出控制，不代表访问真实网络。不要在协程里用 time.sleep 模拟非阻塞等待，也不要忘记 await 后只打印协程对象地址。', '并发任务仍可能失败或被取消，真实项目要设置超时并安排清理。这里不输出耗时和完成顺序，只打印收集后的结果，因此输出可重复；本课也不宣称协程自动多核并行。'],
      example: `import asyncio
async def double(value):
    await asyncio.sleep(0)
    return value * 2

async def main():
    results = await asyncio.gather(double(3), double(5))
    print(results)

asyncio.run(main())`, expectedOutput: '[6, 10]\n',
      tokens: [['async def', '定义协程函数，调用后需要运行或等待。'], ['await', '等待可等待对象，并允许事件循环推进其他任务。'], ['asyncio.gather', '等待多个任务，按输入次序返回结果。']],
      quiz: ['只调用一个 async def 函数，会立即完整执行它吗？', ['一定会', '通常只得到协程对象', '会创建新进程'], 1, '协程需要被等待或交给事件循环运行。'], tip: '顶层用 run，内部用 await；结果先 gather 再统一打印。',
      practice: ['输入改为 4、6，收集双倍结果。', 'import asyncio\nasync def double(value):\n    await asyncio.sleep(0)\n    return value * 2\nasync def main():\n    print(await asyncio.gather(double(3), double(5)))\nasyncio.run(main())', 'import asyncio\nasync def double(value):\n    await asyncio.sleep(0)\n    return value * 2\nasync def main():\n    print(await asyncio.gather(double(4), double(6)))\nasyncio.run(main())', '[8, 12]\n'],
      check: ['需要计算三个输入的总和，修复遗漏最后一个结果的问题。', 'import asyncio\nasync def value(number):\n    await asyncio.sleep(0)\n    return number\nasync def main():\n    values = await asyncio.gather(value(2), value(3), value(5))\n    print(sum(values[:2]))\nasyncio.run(main())', 'import asyncio\nasync def value(number):\n    await asyncio.sleep(0)\n    return number\nasync def main():\n    values = await asyncio.gather(value(2), value(3), value(5))\n    print(sum(values))\nasyncio.run(main())', '10\n'],
      write: ['定义异步 square，先 await asyncio.sleep(0) 再返回平方；运行入口并收集 2、4 的结果，输出它们的总和。', 'import asyncio\nasync def square(value):\n    await asyncio.sleep(0)\n    return value * value\nasync def main():\n    results = await asyncio.gather(square(2), square(4))\n    print(sum(results))\nasyncio.run(main())', '20\n'], sources: source('library/asyncio-task.html', '协程与任务') },
    { title: 'logging 级别与固定格式', objective: '记录运行事件，区分日志级别与业务结果。', keyword: 'logging',
      paragraphs: ['程序处理了一批数据后，需要知道做了什么、哪里异常。日志记录运行事件，print 常用来展示业务结果；给日志设置级别，可以避免排查信息淹没正常输出。', 'getLogger("study") 取得记录器，StreamHandler(sys.stdout) 明确写入标准输出。Formatter("%(levelname)s:%(message)s") 固定格式，因此输出只有级别和消息，不含每次不同的时间戳。', '记录器级别设为 INFO 时，DEBUG 被过滤，WARNING 仍会显示。日志参数推荐 logger.info("count=%d", count)，让日志系统在真正需要输出时再格式化。', '别把凭据、私人记录或大量完整输入写进日志。重复为同一记录器添加 handler 会重复输出，本例在独立进程中只配置一次，并设置 propagate=False 防止再传给上层处理器。'],
      example: `import logging
import sys
logger = logging.getLogger("study")
logger.setLevel(logging.INFO)
logger.propagate = False
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s:%(message)s"))
logger.addHandler(handler)
logger.debug("details")
logger.info("count=%d", 3)`, expectedOutput: 'INFO:count=3\n',
      tokens: [['logging.getLogger', '按名字取得记录器。'], ['logging.INFO', '设置需要显示的最低日志严重级别。'], ['StreamHandler(sys.stdout)', '明确日志写入标准输出，便于本课判定。']],
      quiz: ['记录器最低级别为 WARNING 时，INFO 会显示吗？', ['会', '不会', '只在数字消息时显示'], 1, 'INFO 低于 WARNING，会被记录器过滤。'], tip: '级别决定是否显示，处理器决定去哪里，格式器决定显示成什么样。',
      practice: ['把记录数量改为 5，保持固定格式。', 'import logging\nimport sys\nlogging.basicConfig(level=logging.INFO, stream=sys.stdout, format="%(levelname)s:%(message)s", force=True)\nlogging.info("count=%d", 3)', 'import logging\nimport sys\nlogging.basicConfig(level=logging.INFO, stream=sys.stdout, format="%(levelname)s:%(message)s", force=True)\nlogging.info("count=%d", 5)', 'INFO:count=5\n'],
      check: ['应显示 INFO 消息，修复阈值设置过高的问题。', 'import logging\nimport sys\nlogging.basicConfig(level=logging.WARNING, stream=sys.stdout, format="%(levelname)s:%(message)s", force=True)\nlogging.info("ready")', 'import logging\nimport sys\nlogging.basicConfig(level=logging.INFO, stream=sys.stdout, format="%(levelname)s:%(message)s", force=True)\nlogging.info("ready")', 'INFO:ready\n'],
      write: ['配置标准输出、最低 WARNING、格式“级别:消息”；先记录 INFO 的 loaded，再记录 WARNING 的 empty，只有后者应显示。', 'import logging\nimport sys\nlogging.basicConfig(level=logging.WARNING, stream=sys.stdout, format="%(levelname)s:%(message)s", force=True)\nlogging.info("loaded")\nlogging.warning("empty")', 'WARNING:empty\n'], sources: source('library/logging.html', '日志') }
  ]],
  ['把积木连接成工具', [
    { title: '排序、key 与稳定顺序', objective: '按明确规则排序记录，保留原数据。', keyword: 'sorted',
      paragraphs: ['报告希望先显示学习时长较多的记录，相同分钟数再按名字排序。sorted 返回新列表，key 为每条记录生成排序依据，原始清单不会被直接改写。', 'key=lambda item: (-item["minutes"], item["name"]) 先比较负分钟数，使分钟多的排前；相等时再比较名字。元组按从左到右的顺序比较，第二项负责打破并列。', 'Python 排序稳定：key 相等时保持原有先后。list.sort 则原地修改并返回 None，不要写 values = values.sort()；key 每项求一次，适合从复杂对象提取简单依据。', '跨语言或跨地区的人名排序可能有不同规则，本例使用简单英文字母名并明确规则。空列表排序仍为空；缺失字段需在排序前校验，不能让缺失值随机排在某个位置。'],
      example: `records = [{"name": "Bo", "minutes": 20}, {"name": "An", "minutes": 30}, {"name": "Cy", "minutes": 20}]
ordered = sorted(records, key=lambda item: (-item["minutes"], item["name"]))
print([item["name"] for item in ordered])`, expectedOutput: "['An', 'Bo', 'Cy']\n",
      tokens: [['sorted', '返回排好顺序的新列表。'], ['key', '为每项提供排序比较依据。'], ['lambda', '在此定义简短的取排序键函数。']],
      quiz: ['list.sort() 的返回值是什么？', ['新列表', 'None', '最后一个元素'], 1, 'sort 原地修改列表；要新列表使用 sorted。'], tip: '先说清主次规则，再用元组 key 表达；sorted 不修改原列表。',
      practice: ['把 [12,5,20] 按从大到小排序。', 'print(sorted([12, 5, 20]))', 'print(sorted([12, 5, 20], reverse=True))', '[20, 12, 5]\n'],
      check: ['按文字长度排序，修复使用默认字母顺序的问题。', 'words = ["pear", "a", "to"]\nprint(sorted(words))', 'words = ["pear", "a", "to"]\nprint(sorted(words, key=len))', "['a', 'to', 'pear']\n"],
      write: ['将记录 [("B",2),("A",2),("C",1)] 按数量升序、同数量名字升序排序并输出列表。', 'records = [("B", 2), ("A", 2), ("C", 1)]\nprint(sorted(records, key=lambda item: (item[1], item[0])))', "[('C', 1), ('A', 2), ('B', 2)]\n"], sources: source('howto/sorting.html', '排序指南') },
    { title: '数据清洗管道与纯函数', objective: '分开解析、验证、计算，让错误数据有明确去向。', keyword: 'def',
      paragraphs: ['一列时长可能夹着空白、负数和无法转换的文字。先清洗再统计，比分散在每个打印语句里临时判断更清楚；每一步只承担一个明确职责。', 'parse_minutes 先 strip，再尝试 int；无效文字或负数返回 None，合法的 0 保留。clean 用显式循环调用它，只有 value is not None 才追加，避免把 0 当作假值丢掉。', 'total 等计算函数只接收已经验证的整数，不读取输入也不打印，这类依赖明确输入的函数更容易测试。返回新列表而不是悄悄修改调用者数据，可以减少调用顺序的影响。', '本例选择忽略无效项，真实系统也可以返回错误清单或直接拒绝整批。哪种策略都应明确记录，不要把转换失败默默写成 0，否则无法区分真实零值和损坏数据。'],
      example: `def parse_minutes(text):
    try:
        value = int(text.strip())
    except ValueError:
        return None
    return value if value >= 0 else None

def clean(texts):
    result = []
    for text in texts:
        value = parse_minutes(text)
        if value is not None:
            result.append(value)
    return result

values = clean([" 20 ", "bad", "-3", "0", "15"])
print(values)
print(sum(values))`, expectedOutput: '[20, 0, 15]\n35\n',
      tokens: [['strip()', '清除输入两端空白，不改变字符串内部内容。'], ['value is not None', '明确排除无效标记，保留有效零值。'], ['纯计算函数', '结果只依赖传入数据，不负责隐式输入输出。']],
      quiz: ['if value 会误删哪种合法分钟数？', ['20', '0', '15'], 1, '数字零的布尔值为假，应显式检查 None。'], tip: '解析、验证、计算分开；零值合法时用 is not None 判断。',
      practice: ['清洗数据改为“5”、“bad”、“-1”、“10”，输出合法整数列表。', 'def clean(texts):\n    result = []\n    for text in texts:\n        try:\n            value = int(text.strip())\n        except ValueError:\n            continue\n        if value >= 0:\n            result.append(value)\n    return result\nprint(clean([" 20 ", "bad", "0"]))', 'def clean(texts):\n    result = []\n    for text in texts:\n        try:\n            value = int(text.strip())\n        except ValueError:\n            continue\n        if value >= 0:\n            result.append(value)\n    return result\nprint(clean(["5", "bad", "-1", "10"]))', '[5, 10]\n'],
      check: ['合法值含零，修复把零误删的问题。', 'def keep(values):\n    return [value for value in values if value]\nprint(keep([0, None, 7]))', 'def keep(values):\n    return [value for value in values if value is not None]\nprint(keep([0, None, 7]))', '[0, 7]\n'],
      write: ['定义 summarize(values)，先筛选非负整数（排除布尔值），再返回总和与条数的元组；对 [5,-1,0,True,"8"] 输出结果。', 'def summarize(values):\n    valid = [value for value in values if type(value) is int and value >= 0]\n    return sum(valid), len(valid)\nprint(summarize([5, -1, 0, True, "8"]))', '(5, 2)\n'], sources: source('tutorial/errors.html#handling-exceptions', '异常处理') },
    { title: '综合项目：学习记录报告', objective: '将 JSON 解析、严格校验、分组统计和排序组成可测试的报告。', keyword: 'json', starterUrl:'/python-report-project.zip',
      paragraphs: ['输入是一批 JSON 学习记录，输出是每个科目的总分钟数。先规定数据契约：顶层是列表，每项是字典，subject 是非空字符串，minutes 是非负整数；不合法的整批数据明确拒绝。', 'build_report 先逐项检查，再用字典累计同科目。type(minutes) is int 刻意排除 bool，因为 Python 的布尔值也是整数的子类；subject.strip 后不应为空，不能用错误类型蒙混过去。', '统计结果用 sorted 固定科目顺序，再生成文字行。main 负责数据解析和输出，核心函数不直接读取文件，因而可以分别测试空列表、重复科目、零分钟和非法类型。', '本课只完成标准库命令行工具的核心。自己的电脑上还需把输入改为 UTF-8 文件、补错误信息和 unittest；线上参考解只读取题目内的固定数据，不宣称替用户保存历史或覆盖全部 Python 生态。'],
      example: `import json

def build_report(records):
    if not isinstance(records, list):
        raise ValueError("records must be a list")
    totals = {}
    for record in records:
        if not isinstance(record, dict):
            raise ValueError("invalid record")
        subject = record.get("subject")
        minutes = record.get("minutes")
        if not isinstance(subject, str) or not subject.strip() or type(minutes) is not int or minutes < 0:
            raise ValueError("invalid fields")
        subject = subject.strip()
        totals[subject] = totals.get(subject, 0) + minutes
    return [f"{subject}:{totals[subject]}" for subject in sorted(totals)]

data = '[{"subject":"C","minutes":10},{"subject":"Python","minutes":20},{"subject":"C","minutes":15}]'
for line in build_report(json.loads(data)):
    print(line)`, expectedOutput: 'C:25\nPython:20\n',
      tokens: [['json.loads', '读取输入文本为结构化数据，再交给核心函数验证。'], ['type(minutes) is int', '排除 True 等布尔值，只接受实际整数。'], ['totals.get(subject, 0)', '读取已有累计值，首次出现从零开始。']],
      quiz: ['JSON 格式合法后，还需要验证字段和范围吗？', ['需要', '不需要', '只需要排序'], 0, '解析只证明语法合法，不能证明数据满足报告契约。'], tip: '先验证再累计；固定排序让报告可重复，核心统计与输入输出分开。',
      practice: ['统计三条 C 记录 10、15、5，输出 C:30；保留非负整数验证。', 'import json\ndef report(records):\n    total = 0\n    for row in records:\n        minutes = row["minutes"]\n        if type(minutes) is not int or minutes < 0:\n            raise ValueError("minutes")\n        total += minutes\n    return total\ndata = \'[{"minutes":10},{"minutes":15}]\'\nprint(f"C:{report(json.loads(data))}")', 'import json\ndef report(records):\n    total = 0\n    for row in records:\n        minutes = row["minutes"]\n        if type(minutes) is not int or minutes < 0:\n            raise ValueError("minutes")\n        total += minutes\n    return total\ndata = \'[{"minutes":10},{"minutes":15},{"minutes":5}]\'\nprint(f"C:{report(json.loads(data))}")', 'C:30\n'],
      check: ['布尔值不属于合法分钟数，修复 True 被整数检查接受的问题，应输出 invalid。', 'import json\nrecord = json.loads(\'{"minutes":true}\')\nvalue = record["minutes"]\nif isinstance(value, int) and value >= 0:\n    print("valid")\nelse:\n    print("invalid")', 'import json\nrecord = json.loads(\'{"minutes":true}\')\nvalue = record["minutes"]\nif type(value) is int and value >= 0:\n    print("valid")\nelse:\n    print("invalid")', 'invalid\n'],
      write: ['解析读书 JSON 数组 [{"title":"A","pages":12},{"title":"B","pages":8},{"title":"A","pages":5}]；检查页数为非负整数，按标题排序输出总页数 A:17、B:8。', 'import json\ndata = \'[{"title":"A","pages":12},{"title":"B","pages":8},{"title":"A","pages":5}]\'\ntotals = {}\nfor record in json.loads(data):\n    title = record["title"]\n    pages = record["pages"]\n    if not isinstance(title, str) or not title.strip() or type(pages) is not int or pages < 0:\n        raise ValueError("invalid record")\n    title = title.strip()\n    totals[title] = totals.get(title, 0) + pages\nfor title in sorted(totals):\n    print(f"{title}:{totals[title]}")', 'A:17\nB:8\n'],
      lab: { title: '交付一个能重复运行的本地报告工具', steps: ['从右侧下载配套工程，解压后查看 report.py、records.json、test_report.py 和 README。运行 python -X utf8 report.py，再修改记录文件核对总量；build_report 只统计，main 负责读取与错误反馈。', '测试空批次、同科目合计、零分钟、负数、布尔值与缺失字段；执行 python -m unittest -v。为非法数据明确输出错误并使用非零退出状态。', '执行 python report.py，将固定输出与人工核对结果比较；把用法和输入契约写入 README，修改输入后再次运行，确认没有改坏原文件。'], verify: '合法记录稳定输出 C:25、Python:20；非法数据被明确拒绝，全部边界测试通过。此本地交付由本人检查，网页只验证当前程序。' }, sources: [...source('library/json.html', 'JSON'), ...source('library/unittest.html', '单元测试')] }
  ]]
];
