import { topic, subject } from './course-authoring.js';

const docs = 'https://docs.python.org/3.13/';
function lesson(title, objective, paragraphs, example, output, terms, quiz, practice, repair, task, solution, target, line) {
  const item = topic(title, objective, paragraphs, example, output, terms, quiz, practice, repair, [task, example, solution, target]);
  return { ...item, annotations: [[line, paragraphs[0]]] };
}

export const softwareTestingDefinition = subject(
  'software-testing', '软件测试（Python）', '从边界用例和断言开始，学会组织自动测试、隔离文件与依赖，最后为学习记录工具写回归测试。',
  'main.py', '先完成 Python 函数、集合与异常。使用 Python 3.10 或更新版本，将代码保存为 UTF-8 的 main.py 后执行 python main.py（Windows 可用 py main.py）。示例仅使用标准库。',
  docs + 'library/unittest.html', [
    ['断言与边界用例', [
      lesson('用断言检查计算结果', '用一个可重复的用例检查完成率。', [
        '测试先写清输入和预期结果。两项完成一项应得 50%，预期值可以直接手算并写进断言。',
        'assert 后的条件为假时，程序会抛出 AssertionError，后面的成功消息不会执行。',
        '用错误的结果跑一次，确认断言真的会使测试失败。正式测试用 unittest 断言，普通 assert 在 Python 优化模式下可能被去掉。'
      ], `def progress(done, total):
    return 100 * done // total

assert progress(1, 2) == 50
print("用例通过")`, '用例通过', [['assert','条件不成立时使当前检查失败。'],['预期值','由需求或手算得到的目标。'],['用例','给定输入与预期行为。']],
      ['下面哪一项可以作为预期结果？','手算出 50','复制被测函数这次给出的值','只检查是否打印','预期要能独立于实现。'],
      ['改用四项完成三项，断言结果为 75。','progress(1, 2) == 50','progress(3, 4) == 75'],
      ['修正断言里写错的完成率。','== 50','== 51'],
      '给分钟转小时的函数写一道测试。90 分钟应为 1.5 小时，通过后输出“换算通过”。',
      `def hours(minutes):
    return minutes / 60

assert hours(90) == 1.5
print("换算通过")`, '换算通过', 4),
      lesson('用三个值夹住门槛', '分别验证及格线下方、等于及格线和上方。', [
        '当规则是 60 分起及格，59、60 和 61 分能分别检查临界值的下方、临界值本身和上方。',
        '如果把 >= 写成 >，59 和 61 的判断都可能正常。专门检查 60 才能发现这个差别。',
        '把用例放进清单统一执行。报错时带上原始输入，能直接看到哪个条件与需求不一致。'
      ], `def passed(score):
    return score >= 60

cases = [(59, False), (60, True), (61, True)]
for score, expected in cases:
    assert passed(score) == expected, score
print(len(cases))`, '3', [['>=','允许刚好等于门槛。'],['cases','列出输入和每项预期值。'],['边界值','行为可能发生改变的输入。']],
      ['哪个输入最容易发现误写成 >？','60','59','61','只有等于门槛时两种符号的结果不同。'],
      ['保持及格线 60，再加入一个 100 分的用例，预期共有 4 条。','(61, True)]','(61, True), (100, True)]','4'],
      ['修复等于及格线却判定不及格。','>=','>'],
      '测试书架最多放 12 本书。检查 11、12、13 本是否允许，最后输出通过的用例数。',
      `def fits(books):
    return books <= 12

cases = [(11, True), (12, True), (13, False)]
for books, expected in cases:
    assert fits(books) == expected, books
print(len(cases))`, '3', 4),
    ]],
    ['unittest 与错误路径', [
      lesson('让测试框架发现用例', '用 TestCase 管理检查项并读取通过数量。', [
        '继承 unittest.TestCase 后，用 test_ 开头的方法表示一个测试。测试加载器通过这个命名约定找到方法。',
        'assertEqual 在结果不同的时候记录失败；它可以报告预期和实际结果，方便追踪是哪一项不符。',
        '用 wasSuccessful() 检查失败或错误，另查 testsRun 严格确认预期数量。空套件也可能没有失败。'
      ], `import unittest

class StudyTest(unittest.TestCase):
    def test_total(self):
        self.assertEqual(sum([15, 20]), 35)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(StudyTest)
result = suite.run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`, '1 True', [['TestCase','承载一组相关用例。'],['assertEqual','比较实际值与预期值。'],['testsRun','实际运行的用例数量。']],
      ['为什么还要看 testsRun？','可以发现没收集到用例','它决定应当先写什么代码','它等于测试覆盖率','没运行用例也可能没有失败记录。'],
      ['增加一组值，把合计改为 40。','sum([15, 20]), 35','sum([15, 20, 5]), 40'],
      ['修复测试框架未发现用例的问题。','test_total','check_total'],
      '写两个测试分别检查空清单和两项清单，输出实际运行数量与是否都成功。',
      `import unittest

class ChecklistTest(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(len([]), 0)

    def test_two_items(self):
        self.assertEqual(len(["阅读", "练习"]), 2)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(ChecklistTest)
result = suite.run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`, '2 True', 4),
      lesson('把异常当作预期结果', '检查无效输入是否触发规定的异常。', [
        '输入校验需要同时测试允许的输入和拒绝的输入。函数用 ValueError 拒绝不合法的数字时，测试可以明确期待这个异常。',
        'with self.assertRaises(ValueError) 只把发生在块内的对应异常当作成功。完全没报错或报了别的异常，都说明行为与测试不同。',
        '把被检查的调用尽量单独放在块里，避免上一句因别的原因报出同一种异常，误让测试通过。'
      ], `import unittest

def minutes(text):
    value = int(text)
    if value < 0:
        raise ValueError("分钟不能为负")
    return value

case = unittest.TestCase()
with case.assertRaises(ValueError):
    minutes("-1")
case.assertEqual(minutes("0"), 0)
print("正确拦截")`, '正确拦截', [['assertRaises','检查代码块是否抛出指定异常。'],['ValueError','输入内容不符合函数约定。'],['合法边界','刚好满足规则的值。']],
      ['assertRaises 块里最好包含什么？','这次应当报错的调用','整个测试文件','只写成功消息','范围小便于判断异常确实来自指定调用。'],
      ['再检查无法转成数字的文字。','minutes("-1")','minutes("未知")'],
      ['修复负数没有被拦截的问题。','value < 0','value < -1'],
      '检查库存为负数时会抛出 ValueError，并检查库存为零时可以返回 0。',
      `import unittest

def stock(count):
    if count < 0:
        raise ValueError("库存不能为负")
    return count

case = unittest.TestCase()
with case.assertRaises(ValueError):
    stock(-2)
case.assertEqual(stock(0), 0)
print("库存规则通过")`, '库存规则通过', 10),
    ]],
    ['测试夹具与临时文件', [
      lesson('为每个用例准备新数据', '用 setUp 保证不同用例各自从空清单开始。', [
        '夹具是用例开跑前准备的数据和环境。TestCase 的 setUp 会在每个用例运行前执行。',
        '清单等可变对象放在 setUp 里新建。写在类上可能被不同测试实例共用，引起顺序依赖。',
        '用例应该既能单独执行，也可以和其他用例一起跑。观察如果删去准备步骤，哪些不必要的依赖就会暴露。'
      ], `import unittest

class IsolationTest(unittest.TestCase):
    def setUp(self):
        self.items = []

    def test_add(self):
        self.items.append("复习")
        self.assertEqual(len(self.items), 1)

    def test_empty(self):
        self.assertEqual(self.items, [])

suite = unittest.defaultTestLoader.loadTestsFromTestCase(IsolationTest)
result = suite.run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`, '2 True', [['setUp','每个用例运行前恢复所需条件。'],['夹具','准备好的数据、文件或对象。'],['隔离','一个用例的操作不会影响其他用例。']],
      ['哪里适合新建测试用的可变清单？','setUp','类共有的字段','另一个先执行的测试','setUp 会为每个用例重新执行。'],
      ['改用新的任务文字，重复执行同一套检查。','"复习"','"预习"'],
      ['修复测试开始时已含一项任务。','self.items = []','self.items = ["旧任务"]'],
      '为计数器写两个独立用例。一个加到 1，另一个验证计数最初为 0。',
      `import unittest

class CounterTest(unittest.TestCase):
    def setUp(self):
        self.count = 0

    def test_increment(self):
        self.count += 1
        self.assertEqual(self.count, 1)

    def test_initial(self):
        self.assertEqual(self.count, 0)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(CounterTest)
result = suite.run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`, '2 True', 4),
      lesson('在临时目录测试文件读写', '验证中文记录写入后可以原样读出。', [
        '临时目录能把测试文件和真实数据分开。通过 TemporaryDirectory 得到一个新目录，只把本次测试需要的文件写进去。',
        '写和读都指定 UTF-8，使同一份中文内容跨系统时也能按相同编码解释。',
        '在 with 代码块里完成内容检查，离开之后目录会被清理。不要把真实资料路径作为测试的默认目标。'
      ], `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "record.txt"
    path.write_text("复习", encoding="utf-8")
    assert path.read_text(encoding="utf-8") == "复习"
print("回读通过")`, '回读通过', [['TemporaryDirectory','创建本次测试专用的临时目录。'],['write_text','按指定编码写文本。'],['read_text','按指定编码读回文本。']],
      ['为何使用临时目录？','保护真实数据并避免上次结果遗留','让断言被自动省略','让文件复制到线上','临时目录让每次测试能独立准备和清理。'],
      ['用“预习”代替原来的任务内容，核对回读结果。','复习','预习'],
      ['修复写入编码与读取编码不一致的问题。','write_text("复习", encoding="utf-8")','write_text("复习", encoding="utf-16")'],
      '将两条中文记录写进临时文件，再逐行读回，验证原有顺序后输出“顺序正确”。',
      `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "tasks.txt"
    path.write_text("阅读\\n练习\\n", encoding="utf-8")
    assert path.read_text(encoding="utf-8").splitlines() == ["阅读", "练习"]
print("顺序正确")`, '顺序正确', 4),
    ]],
    ['一组数据与可替换依赖', [
      lesson('用 subTest 定位哪一条数据失败', '用一个测试方法逐项检查三种输入。', [
        '同一条规则应用到多种输入时，可以用循环准备测试。subTest 把当前输入加入失败信息，方便找到具体是哪一个子检查。',
        '没有包装子检查时，一次断言失败通常会结束当前方法。用了 subTest 后，同一方法中后面的数据还能继续验证。',
        '这里测试的是文字清理，比较空格清理、空字符串和原始中文。先挑不同性质的输入，再增加数量。'
      ], `import unittest

class CleanTest(unittest.TestCase):
    def test_names(self):
        for raw, expected in [(" 小雨 ", "小雨"), (" ", ""), ("星", "星")]:
            with self.subTest(raw=raw):
                self.assertEqual(raw.strip(), expected)

result = CleanTest("test_names").run()
print(result.testsRun, result.wasSuccessful())`, '1 True', [['subTest','子检查失败时标明本次输入。'],['strip','移除首尾的空白。'],['testsRun','计数测试方法，并非子检查数量。']],
      ['unittest 运行一个 test_names 方法，方法内用 subTest 核对三组输入，均通过。为什么 testsRun 显示 1？','这是一个测试方法','三组输入只检查第一组','subTest 自动跳过两组','一个方法内可以有三个子检查。'],
      ['给用例清单追加首尾带空白的“书”。','("星", "星")','("星", "星"), (" 书 ", "书")'],
      ['修复只清理开头空格、结果末尾仍有空格的问题。','raw.strip()','raw.lstrip()'],
      '用一个测试方法验证三项分钟数换算为秒，测试数量与是否成功都要输出。',
      `import unittest

class SecondsTest(unittest.TestCase):
    def test_seconds(self):
        for minutes, seconds in [(0, 0), (1, 60), (3, 180)]:
            with self.subTest(minutes=minutes):
                self.assertEqual(minutes * 60, seconds)

result = SecondsTest("test_seconds").run()
print(result.testsRun, result.wasSuccessful())`, '1 True', 6),
      lesson('用 Mock 给依赖固定的回答', '用可预测的外部数据测试计算，并核对调用次数。', [
        '如果规则要向别的组件取数据，可把取数函数当作参数传进来。测试提供一个 Mock，固定它返回的值。',
        '先确认功能输出，再核对必要的交互，例如查余额只应读取一次。只检查有没有调用，不代表最后结果正确。',
        'Mock 验证的是当前组件在给定回答下的行为。真正读文件或调用接口是否符合约定，需要另外再做集成测试。'
      ], `from unittest.mock import Mock

def add_minutes(read_total, extra):
    return read_total() + extra

read_total = Mock(return_value=20)
assert add_minutes(read_total, 5) == 25
read_total.assert_called_once_with()
print("依赖只读取一次")`, '依赖只读取一次', [['Mock','代替真实依赖并记录调用。'],['return_value','替代对象调用时给出的固定结果。'],['assert_called_once_with','检查调用仅一次且参数相符。']],
      ['Mock 固定返回 20 主要帮助验证什么？','当前加法规则在这种输入下的行为','真实接口一定可用','所有输入都通过了','模拟输入让当前规则在可预期的条件下运行。'],
      ['让额外时长为 10 分钟，核对加完后是 30。','add_minutes(read_total, 5) == 25','add_minutes(read_total, 10) == 30'],
      ['修复一次获取旧值之后又重复读取的错误。','return read_total() + extra','read_total()\n    return read_total() + extra'],
      '用 Mock 模拟读取某个书名的库存，再减去借出量，既检查剩余数量也核对书名参数。',
      `from unittest.mock import Mock

def remaining(read_stock, title, borrowed):
    return read_stock(title) - borrowed

read_stock = Mock(return_value=6)
assert remaining(read_stock, "Python", 2) == 4
read_stock.assert_called_once_with("Python")
print("库存计算通过")`, '库存计算通过', 6),
    ]],
    ['回归与小项目验收', [
      lesson('把修好的缺陷写进回归测试', '保留一条曾经失败的用例，保证零分钟记录仍被保留。', [
        '回归用例来自已经遇到的问题。这里报告用总量判断是否存在记录，零分钟被误判为没有数据。',
        '先用固定输入复现，再明确差别：空清单才表示没有记录，零分钟是有效值。用同一用例确认修复前后表现。',
        '把回归用例和普通用例一起保留。后面有人重写汇总逻辑时，仍能用它保护已经确认的规则。'
      ], `def report(minutes):
    return "无记录" if not minutes else f"{sum(minutes)} 分钟"

assert report([]) == "无记录"
assert report([0]) == "0 分钟"
assert report([15, 10]) == "25 分钟"
print("三种记录通过")`, '三种记录通过', [['回归','已修好的行为后来再次出错。'],['复现','用能稳定触发旧问题的数据记录错误。'],['空清单','没有任何记录，与记录值为 0 不同。']],
      ['哪一条测试能防止旧问题回来？','[0] 应显示 0 分钟','只检查 [15,10]','只测空清单','它直接保住曾经被误判的输入。'],
      ['给正常列表追加一条 5 分钟记录，改预期为 30。','report([15, 10]) == "25 分钟"','report([15, 10, 5]) == "30 分钟"'],
      ['修复零分钟记录被认为无记录。','if not minutes','if not sum(minutes)'],
      '判断图书的库存状态。None 表示“未录入”，0 表示“已借完”，正整数表示“可借”。给三种状态写回归检查。',
      `def availability(count):
    if count is None:
        return "未录入"
    return "已借完" if count == 0 else "可借"

assert availability(None) == "未录入"
assert availability(0) == "已借完"
assert availability(2) == "可借"
print("三种库存通过")`, '三种库存通过', 5),
      lesson('为学习清单做一套小验收', '同时测试规则处理、错误输入和读写后的结果。', [
        '先列出最重要的行为：合法记录转成分钟数，非数字要被拒绝。把单项转换的检查和文件入口的检查都安排上。',
        '测试好计算规则后，再准备临时输入文件，从磁盘读回并执行同样的规则。这样能验证多个组件连接后是否仍符合约定。',
        '能说明错误原因的检查比单纯输出“运行完成”更有用。交付时写明实际跑过哪条路径，以及还有哪些路径需要验证。'
      ], `from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase

def total(text):
    return sum(int(line) for line in text.splitlines() if line.strip())

assert total("0") == 0
with TestCase().assertRaises(ValueError):
    total("abc")
with TemporaryDirectory() as folder:
    path = Path(folder) / "log.txt"
    path.write_text("20\\n15\\n", encoding="utf-8")
    minutes = total(path.read_text(encoding="utf-8"))
    assert minutes == 35
print("学习清单验收通过")`, '学习清单验收通过', [['total','可独立核对的转换与汇总规则。'],['集成测试','核对文件和处理规则连接后的行为。'],['验收标准','项目必须满足的可执行检查。']],
      ['哪条检查覆盖文件和清单规则的连接？','把两行记录写入临时文件后再读回计算','只测试 total("0")','只打开一个空文件','需要通过完整路径核对结果。'],
      ['把第二条记录改成 25 分钟，并验证汇总仍符合预期。','"20\\n15\\n", encoding="utf-8")\n    minutes = total(path.read_text(encoding="utf-8"))\n    assert minutes == 35','"20\\n25\\n", encoding="utf-8")\n    minutes = total(path.read_text(encoding="utf-8"))\n    assert minutes == 45'],
      ['修复读取错编码导致无法解析文件的问题。','path.read_text(encoding="utf-8")','path.read_text(encoding="utf-16")'],
      '用临时文件验收库存记录工具。忽略空行，累计零与正整数，同时用断言检查负数会被拒绝。',
      `from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase

def inventory(text):
    values = [int(line) for line in text.splitlines() if line.strip()]
    if any(value < 0 for value in values):
        raise ValueError("库存不能为负")
    return sum(values)

assert inventory("") == 0
with TestCase().assertRaises(ValueError):
    inventory("-1")
with TemporaryDirectory() as folder:
    path = Path(folder) / "stock.txt"
    path.write_text("0\\n\\n3\\n", encoding="utf-8")
    assert inventory(path.read_text(encoding="utf-8")) == 3
print("库存工具验收通过")`, '库存工具验收通过', 12),
    ]],
  ], { category: '工程工具', level: '系统基础', prerequisiteIds: ['python'], editorLanguage: 'python', sources: [
    { title: 'Python unittest · 基本示例与断言', url: docs + 'library/unittest.html#basic-example' },
    { title: 'Python tempfile · 临时文件和目录', url: docs + 'library/tempfile.html' },
    { title: 'Python unittest.mock · 示例', url: docs + 'library/unittest.mock-examples.html' },
  ] }
);
