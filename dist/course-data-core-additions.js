import {textbookTopic as t} from './course-authoring.js';

const lessons = {
 numpy: ['数组文件与交付', ['NumPy · 读写数组文件', 'https://numpy.org/doc/stable/user/how-to-io.html'],
  '把数组保存成可以接着用的文件', '保存一份数字表，读回后检查形状、类型与内容。', [
   '把结果打印出来，下一段程序还得重新解析文字。数值数组可以保存为 .npy，形状和数据类型也会一起保存。',
   'np.save 把数组写入文件，np.load 把它读回。示例把文件放在临时目录，退出后自动清理。比较原表和读回表的形状，再核对每格数值。',
   '数值表直接用 allow_pickle=False。需要交给其他软件时先确认对方是否支持 .npy，再决定用二进制文件还是 CSV。'
  ],'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport numpy as np\n\nvalues = np.array([[12, 20], [8, 10]], dtype=np.int32)\nwith TemporaryDirectory() as directory:\n    path = Path(directory) / "minutes.npy"\n    np.save(path, values, allow_pickle=False)\n    restored = np.load(path, allow_pickle=False)\n    print(restored.shape, restored.dtype, np.array_equal(values, restored))','(2, 2) int32 True',
  [['np.save','保存一个带形状和类型的数组。'],['np.load','读取保存的数组。'],['np.array_equal','检查形状和每格内容是否相同。']],
  ['读回的数组和值相同，但形状被展平，array_equal 会通过吗？','不会，形状也要一致','会，只要总和相同','会，只要类型相同','检查数组时，结构和内容都重要。'],
  ['把数组类型改为 int16 后重新核对。','np.int32','np.int16','(2, 2) int16 True'],
  ['修复保存前意外把表格展平的问题。','np.save(path, values,','np.save(path, values.ravel(),'],
  ['保存并读回三个温度值 1.5、2.0、2.5，打印读回后的总和。','from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport numpy as np\nwith TemporaryDirectory() as directory:\n    path = Path(directory) / "temperature.npy"\n    np.save(path, np.array([1.5, 2.0, 2.5]), allow_pickle=False)\n    print(np.load(path, allow_pickle=False).sum())','6.0']],
 pandas: ['按时间关联相邻记录', ['Pandas · merge_asof', 'https://pandas.pydata.org/docs/reference/api/pandas.merge_asof.html'],
  '为每条事件匹配最近一次历史读数', '关联时间不完全相同的两张表，并限制允许的时间差。', [
   '两份记录的时间可能错开。想知道开课时最近一次签到设备读数，可以在每个开课时间之前寻找最近的一笔设备记录。',
   '两张表先按时间列升序排列。direction="backward" 只取当前时间或之前的读数，tolerance 指定时间差允许多大。',
   '找不到匹配时，该条事件仍保留，读数字段为空。应把缺项作为一种结果处理，直接补成零会混淆未测到与实际值为零。'
  ],'import pandas as pd\nlessons = pd.DataFrame({"minute": [5, 12, 20]})\nreadings = pd.DataFrame({"minute": [4, 10], "count": [7, 9]})\nresult = pd.merge_asof(lessons, readings, on="minute", direction="backward", tolerance=3)\nprint(result["count"].fillna(-1).astype(int).tolist())','[7, 9, -1]',
  [['merge_asof','按排序后的键查找时间相近的记录。'],['backward','只考虑当前时间和更早的候选值。'],['tolerance','最大允许的时间差。']],
  ['分钟 20 的事件为什么没有读数？','最近的 10 距离 20 超过容许值 3','20 必须恰好出现才可能匹配','最后一行会被自动忽略','容许值限制的是两笔时间的距离。'],
  ['把允许的时间差改成 1 分钟。','tolerance=3','tolerance=1','[7, -1, -1]'],
  ['修复误用了未来读数的问题。','direction="backward"','direction="forward"'],
  ['对第 3、8 分钟两条事件，匹配第 2、6 分钟最近历史信号，容许差 1 分钟。','import pandas as pd\nleft = pd.DataFrame({"minute":[3, 8]})\nright = pd.DataFrame({"minute":[2, 6], "signal":[4, 9]})\njoined = pd.merge_asof(left, right, on="minute", direction="backward", tolerance=1)\nprint(joined["signal"].fillna(-1).astype(int).tolist())','[4, -1]']],
 matplotlib: ['区间图与坐标尺度', ['Matplotlib · Axes.stairs', 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.stairs.html'],
  '画出随区间改变的阶梯图', '用区间边界表示状态保持不变的时间段。', [
   '有些数据在一个区间内保持不变。比如排班人数在 9 到 12 点一直是两人，到 12 点才变成三人。斜线会让读者误以为人数一直缓慢变化。',
   'ax.stairs 要分别提供区间高度和边界。N 个区间有 N+1 个边界，例如 9、12、17 两段分别对应高度 2、3。',
   '恢复原始状态分段以后，再画图和核对。练习使用无窗口后端，让终端脚本也能检查绘制对象的数据。'
  ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nstep = ax.stairs([2, 3], [9, 12, 17])\ndata = step.get_data()\nprint(data.values.tolist(), data.edges.tolist())\nplt.close(fig)','[2, 3] [9, 12, 17]',
  [['stairs','用一段水平线表示一个区间。'],['edges','按顺序保存区间边界。'],['get_data','读回图中实际使用的阶梯数据。']],
  ['想画 3 个连续区间，需要提供几个边界？','4 个','3 个','6 个','每增加一个区间，只增加一个结束边界。'],
  ['把中午换班时间改到 13 点。','[9, 12, 17]','[9, 13, 17]','[2, 3] [9, 13, 17]'],
  ['修复第二段高度错误。','stairs([2, 3]','stairs([2, 2]'],
  ['记录 0–10、10–20、20–30 秒的三档人数 0、5、2，并读回三段高度。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nstep = ax.stairs([0, 5, 2], [0, 10, 20, 30])\nprint(step.get_data().values.tolist())\nplt.close(fig)','[0, 5, 2]']],
 sklearn: ['概率校准与分类基线', ['scikit-learn · 概率校准', 'https://scikit-learn.org/stable/modules/calibration.html'],
  '看模型说的八成把握是否可信', '用同一概率区间内的真实比例检查预测概率。', [
   '模型能把正样本排在前面，并不保证它报的概率准确。比如一批都报八成把握的样本，真实发生率可能只有一半。',
   'calibration_curve 把预测概率分箱，分别算每箱的平均预测概率和真实正例比例。示例用两组数据手算，第二组预测八成，实际只中一半。',
   '校准检查用保留数据，并留意每组样本数。空箱没有真实比例，函数会跳过。需要调整模型时另留最终测试集。'
  ],'from sklearn.calibration import calibration_curve\ny = [0, 0, 1, 0]\np = [0.2, 0.2, 0.8, 0.8]\nactual, predicted = calibration_curve(y, p, n_bins=2)\nfor probability, rate in zip(predicted, actual):\n    print(f"{probability:.1f} -> {rate:.1f}")','0.2 -> 0.0\n0.8 -> 0.5',
  [['calibration_curve','按预测概率分组比较真实频率。'],['n_bins','希望划分的概率区间个数。'],['actual','每个非空区间里，真实为正的比例。']],
  ['模型说 0.8 的这一组实际只有 0.5，说明什么？','这一组预测概率比真实比例偏高','这一组没有任何正例','所有样本都可以自动判为负例','概率偏高与采用哪个分类阈值是两件事。'],
  ['把最后一个真实结果改为正例。','y = [0, 0, 1, 0]','y = [0, 0, 1, 1]','0.2 -> 0.0\n0.8 -> 1.0'],
  ['修复误把预测概率当作真实频率。','{rate:.1f}','{probability:.1f}'],
  ['对四个全部预测 0.6 的样本，核对真实结果 1、0、1、0 对应的概率与频率。','from sklearn.calibration import calibration_curve\nactual, predicted = calibration_curve([1,0,1,0], [0.6]*4, n_bins=3)\nprint(f"{predicted[0]:.1f} -> {actual[0]:.1f}")','0.6 -> 0.5']],
 pytorch: ['训练数据的输入约定', ['PyTorch · Datasets & DataLoaders', 'https://docs.pytorch.org/tutorials/beginner/basics/data_tutorial.html'],
  '写一个能逐条取出特征和标签的数据集', '让 DataLoader 按批次组装一组带标签的样本。', [
   '模型训练时要同时拿到输入和目标。自己写 Dataset 时，先约定每条记录返回什么，以及标签如何对应同一条记录。',
   '__len__ 给出总样本数，__getitem__ 按下标返回一条。本例每条含一个时长和一个类别，用 batch_size=2 看首批是否把特征和标签对齐。',
   '先用 shuffle=False 检查原顺序。以后启用打乱时，仍要在同一个 __getitem__ 中取出成对的特征和标签，避免两份数据各洗各的。'
  ],'import torch\nfrom torch.utils.data import DataLoader, Dataset\n\nclass Study(Dataset):\n    def __len__(self):\n        return 3\n    def __getitem__(self, index):\n        minutes = torch.tensor([5, 15, 25], dtype=torch.float32)\n        labels = torch.tensor([0, 1, 1])\n        return minutes[index], labels[index]\n\nx, y = next(iter(DataLoader(Study(), batch_size=2, shuffle=False)))\nprint(x.tolist(), y.tolist())','[5.0, 15.0] [0, 1]',
  [['Dataset','描述如何获取单条样本。'],['__getitem__','按下标同时取特征与标签。'],['DataLoader','把单条样本组装成批。']],
  ['打开 shuffle 后，标签会自己和特征错开吗？','同一条样本返回一对数据，两者一起换位置','标签一定保持原顺序','shuffle 会改变标签的原始值','数据加载器重排的是样本下标。'],
  ['把首批大小改为 3。','batch_size=2','batch_size=3','[5.0, 15.0, 25.0] [0, 1, 1]'],
  ['修复每条样本错误地返回同一个标签。','labels[index]','labels[0]'],
  ['为 3 条数字样本准备数据集，用两批验证最后一条没有被丢弃。','from torch.utils.data import DataLoader, Dataset\nclass Scores(Dataset):\n    def __len__(self): return 3\n    def __getitem__(self, index): return [40,60,80][index], [0,1,1][index]\nfor x, y in DataLoader(Scores(), batch_size=2):\n    print(x.tolist(), y.tolist())','[40, 60] [0, 1]\n[80] [1]']],
 algorithms: ['性能估算与实测', ['Python · bisect 二分查找', 'https://docs.python.org/3.13/library/bisect.html'],
  '用比较次数看懂两种查找的差距', '在同一份有序数据上比较顺序查找和二分查找的最慢情况。', [
   '运行耗时会受设备、后台程序影响。先数算法关键操作的次数，能看清输入翻倍会带来多少额外工作。',
   '在 32 个已排序的编号里寻找不存在的大编号，顺序查找要逐项比较。二分查找每轮去掉约一半候选，只比较 5 次就能确认不存在。',
   '二分查找依赖数据已排序；对只查一次的乱序数据，先排序也有成本。验证自己的比较器时，要同时测空表、存在和不存在的值。'
  ],'from bisect import bisect_left\n\nclass Counted:\n    def __init__(self, size):\n        self.size = size\n        self.reads = 0\n    def __len__(self): return self.size\n    def __getitem__(self, index):\n        self.reads += 1\n        return index\n\nitems = Counted(32)\nfor i in range(len(items)):\n    if items[i] == 100: break\nlinear = items.reads\nitems.reads = 0\nindex = bisect_left(items, 100)\nprint(linear, items.reads, index)','32 5 32',
  [['reads','记录读取候选元素的次数。'],['bisect_left','找到可维持升序的最靠左插入位置。'],['index','等于列表长度时，说明应插在末尾。']],
  ['待查范围从 32 增到 64 时，未命中查找的读数怎样变？','顺序查找翻倍，二分查找约多一次','两种都翻倍','两种都保持不变','二分每轮将范围减半，范围翻倍只多一轮。'],
  ['将数据范围改为 64 个编号。','Counted(32)','Counted(64)','64 6 64'],
  ['修复没有对找到的插入位置进行记录的问题。','index = bisect_left(items, 100)','index = 0'],
  ['对范围 0 至 15 的有序表，分别验证编号 8 存在、编号 17 不存在。','from bisect import bisect_left\nrows = list(range(16))\nfor key in [8, 17]:\n    index = bisect_left(rows, key)\n    print(index < len(rows) and rows[index] == key)','True\nFalse']],
 'software-testing': ['测试资源的可靠清理', ['Python · unittest.addCleanup', 'https://docs.python.org/3.13/library/unittest.html#unittest.TestCase.addCleanup'],
  '即使测试失败也把资源释放掉', '注册清理动作，再用一条故意失败的用例确认资源已释放。', [
   '测试可能在断言失败时提前结束。如果清理动作只写在测试最后一行，这一行就会被跳过。',
   '拿到临时文件或连接后，可以立即用 addCleanup 登记清理方法。示例用一份记录表模拟待释放资源，故意让断言失败，再看清理是否执行。',
   '先登记已经创建成功的资源。按登记顺序的反方向执行清理很适合有依赖的资源：先关文件，再删除目录。'
  ],'import unittest\nlog = []\n\nclass Example(unittest.TestCase):\n    def test_cleanup(self):\n        log.append("open")\n        self.addCleanup(log.append, "closed")\n        self.assertTrue(False)\n\nresult = unittest.TestResult()\nExample("test_cleanup").run(result)\nprint(len(result.failures), log)','1 [\'open\', \'closed\']',
  [['addCleanup','安排在测试执行之后做一项清理。'],['TestResult','记录测试通过、失败和错误等结果。'],['failures','保存断言失败的用例信息。']],
  ['登记清理之后断言失败，清理会执行吗？','会，框架仍然执行清理函数','不会，失败就停止所有步骤','只在正常退出时执行','清理由测试框架调度。'],
  ['把故意失败的断言改成通过，确认仍会清理。','assertTrue(False)','assertTrue(True)','0 [\'open\', \'closed\']'],
  ['修复在失败断言之后才登记清理的问题。','        self.addCleanup(log.append, "closed")\n        self.assertTrue(False)','        self.assertTrue(False)\n        self.addCleanup(log.append, "closed")'],
  ['登记先关闭目录、后关闭文件两个动作，验证清理时先关文件。','import unittest\nlog = []\nclass Sample(unittest.TestCase):\n    def test_order(self):\n        self.addCleanup(log.append, "directory")\n        self.addCleanup(log.append, "file")\nSample("test_order").run(unittest.TestResult())\nprint(log)','[\'file\', \'directory\']']],
};

export const dataCoreAdditions = Object.fromEntries(Object.entries(lessons).map(
 ([id, [chapter, ...lesson]]) => [id, [[chapter, [t(...lesson)]]]],
));

dataCoreAdditions.matplotlib[0][1].push(t(
 ['Matplotlib · Axis scales','https://matplotlib.org/stable/users/explain/axes/axes_scales.html'],
 '用对数坐标比较成倍增长','识别什么时候适合用对数纵轴，并明确处理零和负数。',[
  '普通纵轴用等距离表示等差。对数纵轴用等距离表示等倍。比如 1 到 10 与 10 到 100 都是十倍，在对数轴上看起来同样长。',
  '普通对数轴适用于正值。示例先筛出正值，再调用 set_yscale("log")，同时输出排除数量以便追溯。',
  '零和负数如果有实际含义，应明确保留它们的说明。可以换线性轴，或在理解含义后选适合的数据展示方式。'
 ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nvalues = [1, 10, 0, 100, -2]\npairs = [(i, value) for i, value in enumerate(values) if value > 0]\nfig, ax = plt.subplots()\nline, = ax.plot([i for i, _ in pairs], [value for _, value in pairs], "o")\nax.set_yscale("log")\nprint(ax.get_yscale(), line.get_ydata().tolist(), len(values) - len(pairs))\nplt.close(fig)','log [1, 10, 100] 2',
 [['set_yscale','更改纵轴的刻度规则。'],['log','相等的倍率对应相等的轴上距离。'],['get_ydata','读回真正送去绘图的值。']],
 ['10 与 100 的距离，在对数轴上与哪一组相同？','1 与 10','90 与 100','100 与 190','它们的倍率一样。'],
 ['把 -2 改为 5，确认只排除一项。','100, -2','100, 5','log [1, 10, 100, 5] 1'],
 ['修复忘记采用对数纵轴的问题。','set_yscale("log")','set_yscale("linear")'],
 ['给 2、20、200 三个读数画对数纵轴图，并确认数据没有被手工取对数。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nline, = ax.plot([2, 20, 200], "o")\nax.set_yscale("log")\nprint(ax.get_yscale(), line.get_ydata().tolist())\nplt.close(fig)','log [2, 20, 200]'],
));
dataCoreAdditions.sklearn[0][1].push(t(
 ['scikit-learn · DummyClassifier','https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html'],
 '给分类模型加一个多数类基线','对照准确率和正类召回，分辨模型是否只猜多数类。',[
  '当 90% 的记录属于同一类时，永远猜这一类也可能得到 90% 的准确率。朴素基线用来量化靠这种简单策略能做到什么。',
  'DummyClassifier 的 most_frequent 策略在训练集找出现最多的类别，再对所有测试项预测它。示例准确率为 0.75，少数正类却一个都没找到。',
  '要比较真实模型和基线，两者应使用同一份测试数据。类别不均衡时，应同时看与任务有关的指标，包括少数类的召回。'
 ],'from sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train = [[0], [1], [2], [3]]\ny_train = [0, 0, 0, 1]\nX_test = [[4], [5], [6], [7]]\ny_test = [0, 0, 1, 0]\nmodel = DummyClassifier(strategy="most_frequent")\nmodel.fit(X_train, y_train)\npred = model.predict(X_test)\nprint(f"{accuracy_score(y_test, pred):.2f} {recall_score(y_test, pred):.2f}")','0.75 0.00',
 [['DummyClassifier','给真实模型提供简单比较基线。'],['most_frequent','始终预测训练集的多数类。'],['recall_score','分母是真实正类数，衡量其中找到了多少。']],
 ['基线准确率 75%，召回 0，代表什么？','所有实际正类都被漏掉了','必须是测试集里没有正类','模型把正类全部判断正确','高的总体准确率可以掩盖少数类别的失误。'],
 ['让测试集中正类增加到两项，再同时输出两个指标。','y_test = [0, 0, 1, 0]','y_test = [0, 1, 1, 0]','0.50 0.00'],
 ['修复把真实标签误当成预测标签的问题。','pred = model.predict(X_test)','pred = y_test'],
 ['在多数类为 1 的训练数据上拟合基线，再对真实标签为 0、1 的两项测试。','from sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nmodel = DummyClassifier(strategy="most_frequent").fit([[0],[1],[2]],[1,1,0])\ny = [0,1]\npred = model.predict([[3],[4]])\nprint(f"{accuracy_score(y, pred):.2f} {recall_score(y, pred):.2f}")','0.50 1.00'],
));
