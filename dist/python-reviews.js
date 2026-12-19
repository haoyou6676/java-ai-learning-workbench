// Each chapter has two fresh programs. The link goes back to the specific
// Python lesson behind the error; these questions never block progression.
const question = (id, topic, prompt, code, choices, correct, why, hint) => ({
  lesson: 'python-' + id, hint, check: [topic, prompt, choices, correct, why, code]
});
export const reviews = {
  1: [
    question('focus-text-and-number','编号和数量','货架编号是 05。下面这行代码会显示什么？','s = "05"\nprint(s, int(s) + 2)', ['5 7','05 7','05 052'],1,'转换产生了一个整数，原来的 s 仍是两位文字。','先分清输出用的是原来的编号，还是转换以后的数。'),
    question('focus-slice-boundaries','找站名','站牌上的哪段文字会被取出来？','s = "东南西北"\nprint(s[1:-1])',['南西','南西北','东南西'],0,'起点是南。-1 指北，切片停在北之前。','把起点和终点分别标在站名下面，终点那一站不算。')],
  2: [
    question(6,'计数的位置','小卖部只收正数，最后的合计是多少？','total = 0\nfor n in [3, -1, 2]:\n    if n > 0:\n        total += n\nprint(total)',['4','2','5'],2,'3 和 2 才更新总数，-1 那轮总数不变。','分开标出初始化和累加的位置，看看哪些数真正参加了加法。'),
    question('focus-list-alias','共用的清单','两张清单最后各有几项？','a = [1]\nb = a.copy()\na.append(3)\nprint(len(a), len(b))',['2 1','2 2','1 2'],0,'复制完成后，新加的那一项只在 a 里。','两个名字背后有几张独立的表？逐次记录追加。')],
  3: [
    question('focus-dictionary-missing','备用值','两次调用各取到多少份？相加会得到多少？','def amount(r):\n    return r.get("n", 4)\nprint(amount({}) + amount({"n": 0}))',['8','4','0'],1,'第一个字典没记录 n，取 4；第二个明确记着 0。','逐个查键，只有缺少键的那一项才需要备用值。'),
    question(9,'提前返回','为什么第三条记录没有影响结果？先判断这段程序输出什么。','def first(data):\n    for x in data:\n        if x > 2:\n            return x\n    return 0\nprint(first([1, 3, 6]))',['6','9','3'],2,'第一次满足条件就离开了函数，后面的 6 没机会被处理。','观察 return 左边的空格，它与 for 对齐还是在循环内？')],
  4: [
    question(11,'名单交集','两场都有签到的人数是多少？','a = set([2, 3, 3, 6])\nb = set([3, 6, 7])\nprint(len(a & b))',['2','3','4'],0,'编号 3 和 6 都在两份名单里。3 重复出现也只算一次。','先把每场重复的名字划掉，再圈出两边都出现的名字。'),
    question('focus-nested-copy','替换一个位置','原分组现在是什么？','a = [[3], [4]]\nb = a.copy()\nb[1] = [8]\nprint(a)',['[[3], [8]]','[[3], [4]]','[3, 4]'],1,'这次是替换 b 外层的一个位置，没有修改原来的内层列表。','赋值换掉的是外层表的一行，还是那一行里面的格子？')],
  5: [
    question('focus-mutable-default','默认清单','第二次调用返回的清单有多长？','def put(x, bag=None):\n    if bag is None:\n        bag = []\n    bag.append(x)\n    return bag\nput(7)\nprint(len(put(8)))',['0','2','1'],2,'两次都省略了 bag，每次分别新建一份。','看清楚 [] 写在定义那一行，还是写在每次进入的函数体里。'),
    question(14,'两份配置','先调用 b，再调用 a。两个结果依次是多少？','def maker(n):\n    def plus(x):\n        return n + x\n    return plus\na = maker(1)\nb = maker(4)\nprint(b(2), a(2))',['6 3','3 6','6 6'],0,'先用 b 留下的 4，再用 a 留下的 1，各加 2。','把每次传给工厂的数字分别记在两个函数旁边。')],
  6: [
    question(16,'字段与实例','给第一张卡充值后，两张卡各剩多少？','class Card:\n    def __init__(self, n):\n        self.n = n\na = Card(2)\nb = Card(2)\na.n += 3\nprint(a.n, b.n)',['5 5','5 2','2 2'],1,'初始化执行两次，改变的是 a 的字段。','从每次新建对象的初始化开始，只给收到操作的卡记账。'),
    question(18,'标注与检查','页数交进来的是文字，打印的比较结果是什么？','from dataclasses import dataclass\n@dataclass\nclass Book:\n    pages: int\nb = Book("9")\nprint(b.pages == 9)',['True','9','False'],2,'类型标注不会自动给这个字段调用 int。文字和整数不是同一个值。','圈出页数外面的引号。字段标注会替你调用 int 吗？')],
  7: [
    question(20,'取走一项','最后还能收集到哪些数？','def stream():\n    yield 8\n    yield 6\n    yield 4\ns = stream()\nnext(s)\nprint(list(s))',['[6, 4]','[8, 6, 4]','[]'],0,'第一次 next 虽然没有打印，却已经取走了 8。','给已经被 next 拿走的值做个标记，余下的才收进列表。'),
    question(19,'结束标记','三次读取各得到什么？','it = iter([0, 5])\nprint(next(it, -1), next(it, -1), next(it, -1))',['-1 5 -1','0 5 -1','0 5 0'],1,'0 也是正常的一项。只有第三次读才需要备用值。','按顺序划掉已取出的值，最后一次读取时还有没有项目？')],
  8: [
    question(22,'格式与范围','输入文字 0，程序会显示什么？','try:\n    n = int("0")\nexcept ValueError:\n    print("格式")\nelse:\n    if n < 1:\n        print("范围")',['格式','0','范围'],2,'0 可以转换成整数，所以检查进入 else，发现数值太小。','先试着把输入转成数。成功之后才进入下一次判断。'),
    question('focus-file-text-boundary','保留空格','去掉行尾换行后，这个书名还剩几个字符？','s = " 星图 \\n"\nprint(len(s.rstrip("\\n")))',['4','2','5'],0,'左右各有一个空格，都没有被删掉。','保留最前面的空格，只把结尾换行划掉。')],
  9: [
    question(26,'带逗号的列','这一行有几列？第二列转成整数后是多少？','import csv\nrow = next(csv.reader([\'"林,宁",04\']))\nprint(len(row), int(row[1]))',['3 4','2 4','2 04'],1,'引号内的逗号不是分隔符。第二列读到 04，再转换成 4。','用一个方框框住引号中的整段姓名，再按列读。'),
    question(27,'一段还是一位','这里提取出的数字总和是多少？','import re\nparts = re.findall(r"[0-9]+", "A10 B3")\nprint(sum(int(x) for x in parts))',['4','103','13'],2,'加号把 1 和 0 放进同一个匹配，10 加 3 得 13。','先列出每次匹配到的整段数字，不要急着逐位相加。')],
  10: [
    question(28,'日历运算','月末的下一天是哪一天？','from datetime import date, timedelta\nprint(date(2025, 4, 30) + timedelta(days=1))',['2025-05-01','2025-04-31','2025-05-02'],0,'四月有 30 天，日期加一天进入五月。','先想想四月有几天，再把日历向后翻一天。'),
    question(29,'排队与计数','发走第一份后还剩几份蓝色材料？','from collections import Counter, deque\nq = deque(["蓝", "蓝", "白"])\nq.popleft()\nprint(Counter(q)["蓝"])',['2','0','1'],2,'取走的是队首的蓝色材料。计数只看剩下的两份。','先确定发走的颜色，再从剩下的清单里数蓝色。')],
  11: [
    question(31,'并发与顺序','这里收集的三个数按什么顺序出现？','from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(2) as pool:\n    print(list(pool.map(len, ["太阳", "月", "北极星"])))',['[1, 2, 3]','[2, 1, 3]','[3, 2, 1]'],1,'对应三个输入的长度分别为 2、1、3。map 不按长度或结束时间排序。','在每个输入下面写出对应的值。map 的结果是否需要按完成时间重排？'),
    question(32,'协程结果','gather 收到两个计算，打印出的列表是什么？','import asyncio\nasync def plus(n):\n    return n + 1\nasync def main():\n    print(await asyncio.gather(plus(5), plus(1)))\nasyncio.run(main())',['[6, 2]','[2, 6]','[5, 1]'],0,'plus(5) 在第一个位置，对应结果也是第一个。','从左到右给 gather 的参数编号，再写出每一项对应的值。')],
  12: [
    question(34,'稳定排序','按分钟数从少到多排，第二条是谁？','a = [("B", 7), ("C", 1), ("A", 7)]\nprint(sorted(a, key=lambda x: x[1])[1][0])',['A','C','B'],2,'C 最少，余下两项同分，B 先于 A。','先把并列项圈成一组，检查比较时有没有用到名字。'),
    question(35,'有效记录','只计非负整数，最后保留几条、合计多少？','xs = [0, 6, False, "3", 4]\na = [x for x in xs if type(x) is int and x >= 0]\nprint(len(a), sum(a))',['4 10','3 10','2 10'],1,'保留 0、6、4。布尔值和文字都排除。','先看类型，再看范围。把条数和总和分成两栏。')]
};
