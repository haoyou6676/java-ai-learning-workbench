import {textbookTopic as t} from './course-authoring.js';
const unittest = ['Python unittest · 测试发现','https://docs.python.org/3.13/library/unittest.html#test-discovery'];
const mocks = ['Python unittest.mock · 连续返回结果','https://docs.python.org/3.13/library/unittest.mock.html#unittest.mock.Mock.side_effect'];
const dijkstra = ['Problem Solving with Algorithms and Data Structures · Dijkstra','https://runestone.academy/ns/books/published/pythonds3/Graphs/DijkstrasAlgorithm.html'];

export const practiceExtensions = {
 'software-testing': [['可重复运行的回归实验', [
  t(unittest,'确认测试被发现并实际执行','核对测试加载数量与通过状态，发现空跑。',[
   '测试的成功标志必须与运行数量一起看。一个没有找到任何用例的套件也可能返回成功，所以验收脚本要明确至少跑了哪些内容。',
   'unittest 默认识别 test_ 开头的方法。本例加载同一个类中的两条检查，分别验证空清单和有数据的清单。',
   '可以把一个 test_ 名字暂时改掉，看看运行数量是否变少。恢复名称后，再用一份真实的失败输入验证失败信息。'
  ],`import unittest
class RecordsTest(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(sum([]), 0)
    def test_regular(self):
        self.assertEqual(sum([1, 2]), 3)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(RecordsTest)
result = suite.run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`,'2 True',
  [['test_','默认使用的用例名前缀。'],['TestLoader','找到要运行的用例。'],['testsRun','实际执行的用例数量。']],
  ['为什么除了成功状态还要核对数量？','避免没有运行测试也显示成功','数量可以替代检查结果','所有测试固定执行两次','需要同时验证发现与执行结果。'],
  ['增加一个验证负数合计的测试。','suite = unittest','    def test_negative(self):\n        self.assertEqual(sum([-1, 2]), 1)\n\nsuite = unittest','3 True'],
  ['修复普通记录的检查没有被发现。','test_regular','check_regular'],
  ['给 max 写两个用例，分别检查三个正数和三个负数，输出运行数量与成功状态。',`import unittest
class MaxTest(unittest.TestCase):
    def test_positive(self):
        self.assertEqual(max([1, 4, 2]), 4)
    def test_negative(self):
        self.assertEqual(max([-3, -1, -2]), -1)
result = unittest.defaultTestLoader.loadTestsFromTestCase(MaxTest).run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`,'2 True']),
  t(mocks,'让测试按顺序模拟两次依赖结果','验证一次暂时失败之后可以恢复。',[
   '网络或文件依赖可能第一次暂时失败，随后成功。用 Mock 的 side_effect 可以预先写好连续的异常和返回值，不需要访问真实服务。',
   '本例只重试一次，并在失败时捕获 TimeoutError。最后检查业务结果和调用次数，防止代码跳过请求却碰巧输出正确。',
   '重试应该有上限。业务返回数据非法时应走校验失败路线，不能把任何异常都当作可以无限重试的暂时故障。'
  ],`from unittest.mock import Mock
def read_again(read):
    try:
        return read()
    except TimeoutError:
        return read()

read = Mock(side_effect=[TimeoutError(), 12])
print(read_again(read), read.call_count)`,'12 2',
  [['side_effect','给连续调用指定返回或异常。'],['TimeoutError','例题选择重试的异常类型。'],['call_count','实际调用次数。']],
  ['第一次成功时应该调用几次？','一次','两次','不调用','只有超时才执行第二次调用。'],
  ['改成第一次直接返回 8。','[TimeoutError(), 12]','[8, 12]','8 1'],
  ['修复捕获错误异常类型的问题。','except TimeoutError:','except ValueError:'],
  ['编写读取名单的方法。模拟第一次超时，第二次得到两个人名，输出人数与调用次数。',`from unittest.mock import Mock
def count_names(read):
    try:
        return len(read())
    except TimeoutError:
        return len(read())
read = Mock(side_effect=[TimeoutError(), ["Ana", "Ben"]])
print(count_names(read), read.call_count)`,'2 2']),
 ]]],
 algorithms: [['有权路径与结果核验', [
  t(dijkstra,'比较总路程而非经过的路口数','用优先队列找权重非负图上的最短路。',[
   '每条边长度不一样时，边数最少并不一定对应总路程最短。例题中直接去终点要 8，经过图书馆只要 2 加 3。',
   '堆按已知总路程从小到大取候选。如果后来找到更短的路线，旧候选仍可能留在堆里，取出时对照当前最佳距离即可跳过。',
   '这套规则要求边权非负。路径无法到达时不应写成距离 0，零是起点到自己的距离。'
  ],`import heapq
def shortest(links, start):
    best = {start: 0}
    queue = [(0, start)]
    while queue:
        distance, place = heapq.heappop(queue)
        if distance != best[place]:
            continue
        for to, width in links.get(place, []):
            new = distance + width
            if to not in best or new < best[to]:
                best[to] = new
                heapq.heappush(queue, (new, to))
    return best

paths = {"A": [("C", 8), ("B", 2)], "B": [("C", 3)]}
print(shortest(paths, "A")["C"])`,'5',
  [['heapq','优先取当前距离最小的条目。'],['best','记录已发现的最短距离。'],['new < best[to]','只在出现更短路线时更新。']],
  ['从 A 到 C 为什么选经过 B？','经过 B 的总路程更短','因为 B 按字母排前','直达边不存在','两段费用一共为 5，小于 8。'],
  ['把直达距离改为 4，再运行。','("C", 8)','("C", 4)','4'],
  ['修复已有目的地被更短路径跳过的问题。','if to not in best or new < best[to]:','if to not in best:'],
  ['费用表为 A 到 B 为 3，B 到 C 为 2，A 到 C 为 7。输出最短费用，并输出到 D 是否可达。',`import heapq
links = {"A": [("B", 3), ("C", 7)], "B": [("C", 2)]}
best, queue = {}, [(0, "A")]
while queue:
    cost, item = heapq.heappop(queue)
    if item in best:
        continue
    best[item] = cost
    for other, amount in links.get(item, []):
        heapq.heappush(queue, (cost + amount, other))
print(best["C"])
print("D" in best)`,'5\nFalse']),
 ]]],
};
