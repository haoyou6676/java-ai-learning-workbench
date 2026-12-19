import {textbookTopic as topic} from './course-authoring.js';

const projects = {
 numpy: [
  ['NumPy · 多数组文件','https://numpy.org/doc/stable/reference/generated/numpy.savez.html'],
  '交付按列校准的测量表', '筛除不完整记录，按列减去校准量，保存可再次打开的测量包。', [
   '每行是一笔测量，每列对应不同传感器。只有两项数据都齐全的记录才能用于这份对照表。先用 isfinite 判断每格，再沿列检查每一行。',
   '形状为 (2,) 的校准量会按列广播到每一行。用 savez 同时保存校准后数组和被保留的原行编号，下次可以对应原始记录。',
   '验收时检查结果的形状、数值与来源编号。编号从 1 开始，按数据记录计，表头和空行不计。运行后测量包会保存在 output 文件夹，可交给下一段程序读取。'
  ],
  'from pathlib import Path\nimport sys\nimport numpy as np\n\nif len(sys.argv) > 1:\n    raw = np.genfromtxt(sys.argv[1], delimiter=",", skip_header=1, ndmin=2, comments=None)\nelse:\n    raw = np.array([[10., 21.], [np.nan, 7.], [14., 23.]])\nif raw.shape[1] != 2:\n    raise SystemExit("expected two measurement columns")\nkeep = np.isfinite(raw).all(axis=1)\nclean = raw[keep] - np.array([1., 2.])\npath = Path("output/measurements.npz")\npath.parent.mkdir(exist_ok=True)\nnp.savez(path, adjusted=clean, rows=np.flatnonzero(keep) + 1)\nwith np.load(path, allow_pickle=False) as saved:\n    print(saved["rows"].tolist(), saved["adjusted"].tolist())',
  '[1, 3] [[9.0, 19.0], [13.0, 21.0]]',
  [['np.isfinite','对每个数检查它是否有限。'],['all(axis=1)','要求同一行的所有列都通过检查。'],['np.savez','用名称把多个数组保存到一个文件。']],
  ['哪项信息能帮你找回第二条输出来自原表哪一行？','随数组一起保存的原行编号','两个列的平均值','文件扩展名','过滤后结果下标可能已经和原表不同。'],
  ['把最后一行改为 [16., 24.]。','[14., 23.]','[16., 24.]','[1, 3] [[9.0, 19.0], [15.0, 22.0]]'],
  ['修复误保留了只有一个有效值的行。','.all(axis=1)','.any(axis=1)'],
  ['把两校准值改成 2 和 5，再另存校准后的列均值。','import numpy as np\nfrom tempfile import TemporaryDirectory\nfrom pathlib import Path\nraw = np.array([[4.,10.],[6.,np.nan],[8.,12.]])\nvalid = raw[np.isfinite(raw).all(axis=1)] - [2, 5]\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "summary.npz"\n    np.savez(path, means=valid.mean(axis=0))\n    with np.load(path, allow_pickle=False) as saved:\n        print(saved["means"].tolist())','[4.0, 6.0]'],
 ],
 pandas: [
  ['Pandas · 分组汇总','https://pandas.pydata.org/docs/user_guide/groupby.html'],
  '把学习明细交付为可重读的周报', '读入 CSV，保留合格记录，按小组汇总并导出结果。',[
   '先检查组名、分钟和状态。无法转换成数字、负数或无穷大的时长都放进拒绝表，合法的零分钟仍然保留。',
   '示例按组计算总分钟数，用 to_csv 写出新报表，用 read_csv 验证列名和各组统计。index=False 避免内部行号变成报表列。',
   '未完成但合法的记录不进入周报，也不进入拒绝表。拒绝表保留原输入，方便找到写错的内容。'
  ],
  'from io import StringIO\nfrom pathlib import Path\nimport sys\nimport pandas as pd\n\nsource = sys.argv[1] if len(sys.argv) > 1 else StringIO(\n    "team,minutes,done\\nA,20,1\\nB,5,1\\nA,15,0\\nB,-6,1\\n"\n)\ntry:\n    original = pd.read_csv(source, dtype=str, keep_default_na=False)\nexcept (pd.errors.ParserError, pd.errors.EmptyDataError):\n    raise SystemExit("invalid CSV structure")\nif not isinstance(original.index, pd.RangeIndex):\n    raise SystemExit("invalid CSV structure")\nif not {"team", "minutes", "done"}.issubset(original.columns):\n    raise SystemExit("required columns: team,minutes,done")\nraw = original.assign(\n    team=original["team"].str.strip(),\n    minutes=pd.to_numeric(original["minutes"], errors="coerce"),\n    done=pd.to_numeric(original["done"], errors="coerce"),\n)\nusable = (raw["team"] != "") & raw["minutes"].between(0, float("inf"), inclusive="left") & raw["done"].isin([0, 1])\nvalid = raw.loc[(raw["done"] == 1) & usable]\nreport = valid.groupby("team", as_index=False)["minutes"].sum()\npath = Path("output/weekly.csv")\npath.parent.mkdir(exist_ok=True)\nreport.to_csv(path, index=False)\noriginal.loc[~usable].to_csv(path.with_name("rejected.csv"), index=False)\ncopy = pd.read_csv(path)\nprint(copy.columns.tolist())\nprint(copy.values.tolist())',
  "['team', 'minutes']\n[['A', 20], ['B', 5]]",
  [['read_csv','把 CSV 转换成表格。'],['groupby','按小组把行分开，然后分别计算。'],['to_csv','把结果写成其他工具可读取的文本表。']],
  ['B 组有已完成的 -6 分钟，这行应怎样处理？','标为无效，不计入时长','与正数相加，得到 -1','用绝对值补成 6','完成状态和时长合法性要同时通过。'],
  ['将 A 组已完成时长改为 25，再读回报表。','A,20,1','A,25,1',"['team', 'minutes']\n[['A', 25], ['B', 5]]"],
  ['修复把未完成记录也加入统计的问题。','(raw["done"] == 1) & usable','usable'],
  ['给另一份表生成每个小组的有效记录数，B 组应只有一条。','from io import StringIO\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport pandas as pd\nrows = pd.read_csv(StringIO("team,minutes\\nA,8\\nA,9\\nB,-1\\nB,2\\n"))\ncounts = rows.loc[rows.minutes >= 0].groupby("team").size().rename("count")\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "counts.csv"\n    counts.to_csv(path)\n    print(pd.read_csv(path).values.tolist())',"[['A', 2], ['B', 1]]"],
 ],
 matplotlib: [
  ['Matplotlib · 保存 Figure','https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html'],
  '交付一张别人单独打开也能读懂的图', '输出可直接查看的 PNG 与适合缩放的 SVG，并核对标题、数据与图例。',[
   '图离开整份报告后仍应看得懂。给横轴写时间，纵轴写清单位，为两组数据加不同标记和图例。',
   '例题给两组虚构数据画同一个坐标轴上的折线，写明标题后保存 PNG 和 SVG。用已生成的图对象读回标签和图例，并检查文件头。',
   '数据缺报和实际零值应在图中区分；这里的数据都完整。实际交付还要打开生成的文件检查排版、字体和遮挡。'
  ],
  'from pathlib import Path\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(layout="constrained")\nax.plot([1,2,3], [10,15,20], "o-", label="Group A")\nax.plot([1,2,3], [8,12,16], "s--", label="Group B")\nax.set(title="Practice minutes (demo)", xlabel="Week", ylabel="Minutes")\nax.legend()\npath = Path("output/weekly.png")\npath.parent.mkdir(exist_ok=True)\nfig.savefig(path, dpi=120)\nfig.savefig(path.with_suffix(".svg"))\nprint(ax.get_ylabel(), [line.get_label() for line in ax.lines])\nprint(path.read_bytes().startswith(bytes([137,80,78,71])))\nplt.close(fig)',
  "Minutes ['Group A', 'Group B']\nTrue",
  [['label','给曲线设置可辨别的名称。'],['legend','在图中显示曲线名称和样式。'],['fig.savefig','把当前整张画布输出为文件。']],
  ['交付图中的纵轴最好写什么？','Minutes，让数值的单位清楚','Group A，只写某一组名字','什么都不写，由读者猜','轴单位和数据系列名称承担不同作用。'],
  ['将 B 组标签改成 Practice B。','label="Group B"','label="Practice B"',"Minutes ['Group A', 'Practice B']\nTrue"],
  ['修复错误标注成 Hours 的纵轴。','ylabel="Minutes"','ylabel="Hours"'],
  ['把每周练习次数 4、6、3 输出为一张标注单位 Sessions 的柱状图，核对数据与文件。','from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nbars = ax.bar([1,2,3], [4,6,3])\nax.set(title="Sessions by week", xlabel="Week", ylabel="Sessions")\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "sessions.png"\n    fig.savefig(path)\n    print(ax.get_ylabel(), [int(bar.get_height()) for bar in bars], path.stat().st_size > 0)\nplt.close(fig)','Sessions [4, 6, 3] True'],
 ],
 sklearn: [
  ['scikit-learn · 衡量预测质量','https://scikit-learn.org/stable/modules/model_evaluation.html'],
  '用同一份保留数据交付模型对照结果', '同时运行一棵浅树与朴素基线，保存带标签的评价结果。',[
   '分类模型的价值要在它没见过的数据上比较。先固定训练集和测试集，再让两种方案预测同一批测试数据。',
   '本例用一维虚构特征进行比较。基线只猜训练集最常见的类别；浅树可以看到特征与类别的边界，报告同时记录准确率与召回率。',
   '把测试标签当作模型预测会产生虚假的高分。输出报告后读回、核对指标列和模型名。真实项目也应报告数据范围和不确定性。'
  ],
  'from pathlib import Path\nimport json\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\n\nx_train, y_train = [[0],[1],[2],[8],[9]], [0,0,0,1,1]\nx_test, y_test = [[1],[3],[7],[10]], [0,0,1,1]\nmodels = {"baseline": DummyClassifier(strategy="most_frequent"), "tree": DecisionTreeClassifier(max_depth=1, random_state=0)}\nreport = {}\nfor name, model in models.items():\n    prediction = model.fit(x_train, y_train).predict(x_test)\n    report[name] = {\n        "accuracy": accuracy_score(y_test, prediction),\n        "recall": recall_score(y_test, prediction),\n    }\npath = Path("output/metrics.json")\npath.parent.mkdir(exist_ok=True)\npath.write_text(json.dumps(report, indent=2), encoding="utf-8")\nrestored = json.loads(path.read_text(encoding="utf-8"))\nfor name, scores in restored.items():\n    print(name, scores["accuracy"], scores["recall"])',
  'baseline 0.5 0.0\ntree 1.0 1.0',
  [['fit','只根据训练数据建立规则。'],['predict','用已经拟合的规则处理测试特征。'],['recall_score','计算实际正类中被正确找出的比例。']],
  ['怎样让两个模型的分数真正可比？','使用同一份未参与拟合的测试集','给每个模型挑它最擅长的数据','把测试答案直接交给预测函数','模型用同样的评估输入，比较才公平。'],
  ['将第三项测试特征改成 4，保留原标签观察漏检。','[[1],[3],[7],[10]]','[[1],[3],[4],[10]]','baseline 0.5 0.0\ntree 0.75 0.5'],
  ['修复用测试答案代替模型预测的问题。','prediction = model.fit(x_train, y_train).predict(x_test)','prediction = y_test'],
  ['只构建恒猜 1 的基线，在 0、0、1 三个测试标签上计算混淆矩阵。','from sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import confusion_matrix\nmodel = DummyClassifier(strategy="constant", constant=1).fit([[1],[2]],[0,1])\npred = model.predict([[3],[4],[5]])\nprint(confusion_matrix([0,0,1], pred, labels=[0,1]).tolist())','[[0, 2], [0, 1]]'],
 ],
 algorithms: [
  ['Python · deque 队列','https://docs.python.org/3/library/collections.html#collections.deque'],
  '交付一个能检测循环的先修课排程器', '从 JSON 读入课程和先修关系，分别报告非法输入、循环依赖和可行顺序。',[
   '把课程看成节点，将先修课指向它解锁的课程。每门课还有几个未完成先修项，就是这个节点的入度。',
   '先完成所有入度为零的课；完成一门就更新它解锁的课程。示例传入正常关系和环，分别观察出课顺序与错误反馈。',
   '如果所有可学的课取完仍有课程没出来，就存在环。每条边的两端都要已登记，重复关系只计算一次。独立课程也进入结果；未排尽说明存在循环。'
  ],
  'from collections import deque\nfrom pathlib import Path\nimport json\nimport sys\n\ndef plan(courses, edges):\n    if not isinstance(courses, list) or any(not isinstance(c, str) or not c.strip() for c in courses):\n        raise ValueError("invalid course list")\n    remaining = dict.fromkeys(courses, 0)\n    if len(remaining) != len(courses):\n        raise ValueError("duplicate course")\n    if not isinstance(edges, list):\n        raise ValueError("invalid prerequisite list")\n    unlock = {course: [] for course in remaining}\n    seen = set()\n    for edge in edges:\n        if not isinstance(edge, (list, tuple)) or len(edge) != 2 or not all(isinstance(name, str) for name in edge):\n            raise ValueError("invalid prerequisite pair")\n        prior, course = edge\n        if prior not in remaining or course not in remaining:\n            raise ValueError("unknown course")\n        if (prior, course) in seen:\n            continue\n        seen.add((prior, course))\n        unlock[prior].append(course)\n        remaining[course] += 1\n    ready = deque(course for course in remaining if remaining[course] == 0)\n    result = []\n    while ready:\n        prior = ready.popleft()\n        result.append(prior)\n        for course in unlock[prior]:\n            remaining[course] -= 1\n            if remaining[course] == 0:\n                ready.append(course)\n    if len(result) != len(remaining):\n        return "cycle"\n    return " ".join(result)\n\nif len(sys.argv) > 1:\n    try:\n        payload = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))\n        if not isinstance(payload, dict) or not {"courses", "edges"}.issubset(payload):\n            raise ValueError("expected courses and edges")\n        result = plan(payload["courses"], payload["edges"])\n    except (OSError, ValueError) as error:\n        raise SystemExit(f"invalid input: {error}")\n    print(result)\n    if result == "cycle":\n        raise SystemExit(1)\nelse:\n    print(plan(["A","B","C"], [("A","B"),("B","C")]))\n    print(plan(["A","B"], [("A","B"),("B","A")]))','A B C\ncycle',
  [['入度','某门课当前还有多少先修项。'],['deque','保存当前可学习的课程，先进先出。'],['popleft','取出最早进入队列的一门课。']],
  ['队列已经空了，但还有课程没排进去，最可能是什么？','剩余部分有循环依赖','一定是课程名排序不对','每一门课都已经完成','只要无环，剩余图中总有入度为零的节点。'],
  ['给正常例子加一门没有先修要求的独立课程 D，核对它也在结果中。','["A","B","C"]','["A","B","C","D"]','A D B C\ncycle'],
  ['修复漏掉环检查的版本。','if len(result) != len(remaining):','if False:'],
  ['用图的入度统计找出最初可学习的两门课，输入 Python、Git、项目，项目有两门先修。','courses = ["Python","Git","Project"]\nedges = [("Python","Project"),("Git","Project")]\nremaining = dict.fromkeys(courses, 0)\nfor _, course in edges:\n    remaining[course] += 1\nprint(" ".join(c for c in courses if remaining[c] == 0))','Python Git'],
 ],
 'software-testing': [
  ['Python · unittest','https://docs.python.org/3/library/unittest.html'],
  '为一份可交付的清单写验收测试', '覆盖真实文件、空内容和非法记录，并证明测试能发现错误。',[
   '为程序写验收测试时，先定清楚输入和能观察到的结果。这里约定从文本文件读取分钟数，空文件累计为零，负值报告错误。',
   '临时目录给每个测试一份独立文件。用读回的结果和异常检查行为，不依赖原项目中的某份测试数据。',
   '取消负值检查后应出现一项失败，同时程序以非零状态退出。修复后再完整运行，确认成功时退出码为 0。'
  ],
  'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport unittest\n\ndef total(path):\n    numbers = [int(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]\n    if any(value < 0 for value in numbers):\n        raise ValueError("negative minutes")\n    return sum(numbers)\n\nclass ChecklistTest(unittest.TestCase):\n    def setUp(self):\n        folder = TemporaryDirectory()\n        self.addCleanup(folder.cleanup)\n        self.path = Path(folder.name) / "entries.txt"\n    def test_valid(self):\n        self.path.write_text("4\\n6\\n", encoding="utf-8")\n        self.assertEqual(total(self.path), 10)\n    def test_empty(self):\n        self.path.write_text("", encoding="utf-8")\n        self.assertEqual(total(self.path), 0)\n    def test_negative(self):\n        self.path.write_text("-1\\n", encoding="utf-8")\n        with self.assertRaisesRegex(ValueError, "negative"):\n            total(self.path)\n\nresult = unittest.TestResult()\nunittest.defaultTestLoader.loadTestsFromTestCase(ChecklistTest).run(result)\nprint(result.testsRun, len(result.failures), len(result.errors))\nraise SystemExit(0 if result.wasSuccessful() else 1)',
  '3 0 0',
  [['setUp','为每个用例创建独立资源。'],['assertRaisesRegex','核对异常类型和关键说明。'],['testsRun','确认测试确实被发现并执行。']],
  ['怎样证明负值测试能发现程序少写了检查？','暂时关闭负值判断并观察该测试失败','在测试后只打印成功','只统计代码行数','主动制造已知错误能验证测试判定确实生效。'],
  ['把正常录入改成 3 和 8，预期改为 11。','self.path.write_text("4\\n6\\n", encoding="utf-8")\n        self.assertEqual(total(self.path), 10)','self.path.write_text("3\\n8\\n", encoding="utf-8")\n        self.assertEqual(total(self.path), 11)'],
  ['修复负值未被拒绝的问题。','if any(value < 0 for value in numbers):','if False:'],
  ['写两条测试，验证输入空白时拒绝，前后带空格的合法标题能清洗。','import unittest\n\ndef title(text):\n    clean = text.strip()\n    if not clean:\n        raise ValueError("empty title")\n    return clean\nclass Titles(unittest.TestCase):\n    def test_empty(self):\n        with self.assertRaisesRegex(ValueError, "empty"):\n            title(" ")\n    def test_spaces(self):\n        self.assertEqual(title(" A "), "A")\nresult = unittest.TestResult()\nunittest.defaultTestLoader.loadTestsFromTestCase(Titles).run(result)\nprint(result.testsRun, result.wasSuccessful())','2 True'],
 ],
 pytorch: [
  ['PyTorch · 保存与加载模型','https://docs.pytorch.org/tutorials/beginner/basics/saveloadrun_tutorial.html'],
  '交付一份可以重新加载的训练结果','训练一个小回归模型，保存权重并用保留输入核对。',[
   '模型训练完成后，可以保存学到的参数。重新打开程序时，先建立同样结构的模型，再加载参数。',
   '这次把初始权重固定为零，用三次梯度更新拟合简单关系。随后从文件加载到新模型，保留输入 3 不参与训练，只用来检查结果。',
   '先用自己刚保存的权重核对加载前后的预测。再启动一个独立进程，用同样的模型结构读取权重，观察它能否重复得到同样的结果。'
  ],'from pathlib import Path\nimport torch\n\nmodel = torch.nn.Linear(1, 1, bias=False)\nwith torch.no_grad():\n    model.weight.zero_()\noptimizer = torch.optim.SGD(model.parameters(), lr=0.5)\nx = torch.tensor([[1.0]])\ny = torch.tensor([[2.0]])\nfor _ in range(3):\n    optimizer.zero_grad()\n    loss = (model(x) - y).square().mean()\n    loss.backward()\n    optimizer.step()\npath = Path("output/weights.pt")\npath.parent.mkdir(exist_ok=True)\ntorch.save(model.state_dict(), path)\n\nrestored = torch.nn.Linear(1, 1, bias=False)\nwith torch.no_grad():\n    restored.weight.zero_()\nrestored.load_state_dict(torch.load(path, weights_only=True))\nwith torch.inference_mode():\n    test = torch.tensor([[3.0]])\n    print(restored(test).item(), torch.equal(model(test), restored(test)))','6.0 True',
  [['state_dict','取得模型的参数字典。'],['load_state_dict','把参数放回同结构模型。'],['inference_mode','关闭推理过程中的梯度跟踪。']],
  ['重新加载前，新模型至少要满足什么条件？','参数名称和形状与保存时匹配','必须再次以相同速度训练','必须使用同一台电脑','权重对应模型自己的参数结构。'],
  ['把保留输入改为 4。','test = torch.tensor([[3.0]])','test = torch.tensor([[4.0]])','8.0 True'],
  ['修复新模型没有实际加载权重的问题。','restored.load_state_dict(torch.load(path, weights_only=True))','# 遗漏了权重加载'],
  ['为一个手工设定权重为 3 的线性层保存参数，重新加载后验证输入 2 得到 6。','from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport torch\nfirst = torch.nn.Linear(1, 1, bias=False)\nwith torch.no_grad(): first.weight.fill_(3)\nwith TemporaryDirectory() as directory:\n    path = Path(directory) / "linear.pt"\n    torch.save(first.state_dict(), path)\n    second = torch.nn.Linear(1, 1, bias=False)\n    second.load_state_dict(torch.load(path, weights_only=True))\n    with torch.inference_mode(): print(second(torch.tensor([[2.0]])).item())','6.0'],
 ],
};

export const dataProjects = Object.fromEntries(Object.entries(projects).map(
 ([id, lesson]) => [id, [['综合实操 · 从输入到验收', [topic(...lesson)]]]],
));

const numpy = dataProjects.numpy[0][1][0];
numpy.supportFiles = [["measurements.csv","sensor_a,sensor_b\n10,21\n,7\n14,23\n"]];
numpy.lab.steps = [
 "在解压目录执行 python main.py，核对默认示例输出原记录 1、3 和两行校准后的数值。",
 "执行 python main.py measurements.csv，确认 output/measurements.npz 仍保留相同的行号和数值。",
 "在 CSV 里添加一个不完整记录或只有一条完整记录，再运行核对行号。每次运行都会刷新 output 里的测量包。",
];

const pandas = dataProjects.pandas[0][1][0];
pandas.supportFiles = [["study.csv","team,minutes,done\nA,20,1\nB,5,1\nA,15,0\nB,-6,1\nC,0,1\nC,unknown,1\n"]];
pandas.lab.steps = [
 "在解压目录执行 python main.py，核对默认样例的 A 组 20、B 组 5 分钟。",
 "执行 python main.py study.csv。打开 output/weekly.csv，确认它保留 C 组的零分钟，A 组 15 分钟的未完成记录不计入。",
 "打开 output/rejected.csv，找到 -6 和 unknown 两条原始记录。修改其中一条后重跑，检查两张表如何变化。",
];

const matplotlib = dataProjects.matplotlib[0][1][0];
matplotlib.lab.steps = [
 "执行 python main.py，打开 output/weekly.png，核对标题、横纵轴和分组图例。",
 "在浏览器打开 output/weekly.svg 并放大，核对两组曲线依然清晰。修改一组标签后重新生成两份图。",
 "完成独立柱状图练习后，核对柱高 4、6、3 和纵轴单位 Sessions。",
];

const modelComparison = dataProjects.sklearn[0][1][0];
modelComparison.lab.steps = [
 "执行 python main.py，查看 output/metrics.json。分别核对 baseline 和 tree 的 accuracy 与 recall。",
 "把测试输入 7 改成 4，重新生成报告，核对树模型的准确率 0.75 和召回率 0.5。",
 "完成独立练习，检查恒猜 1 的模型把两条实际为 0 的记录都误判为 1。",
];

const trainedModel = dataProjects.pytorch[0][1][0];
trainedModel.supportFiles = [["predict.py","from pathlib import Path\nimport torch\n\npath = Path(\"output/weights.pt\")\nif not path.is_file():\n    raise SystemExit(\"run python main.py first\")\nmodel = torch.nn.Linear(1, 1, bias=False)\nmodel.load_state_dict(torch.load(path, weights_only=True))\nmodel.eval()\nwith torch.inference_mode():\n    print(model(torch.tensor([[3.0]])).item())\n"]];
trainedModel.lab.steps = [
 "执行 python main.py。核对输出 6.0 True，并确认 output/weights.pt 存在。",
 "打开新终端，回到解压目录，运行 python predict.py。它直接读取同一份权重，应打印 6.0。",
 "把 predict.py 的输入 3 改成 4 再运行，继续使用同一份权重，核对输出 8.0。",
];

const coursePlan = dataProjects.algorithms[0][1][0];
coursePlan.supportFiles = [['plan.json', '{"courses":["Python","Git","Project","Review"],"edges":[["Python","Project"],["Git","Project"],["Python","Project"]]}\n']];
coursePlan.lab.steps = [
 '先运行 python main.py，核对内置样本的可行顺序和 cycle 提示。',
 '运行 python main.py plan.json。结果应为 Python Git Review Project，独立课程 Review 也在顺序中。',
 '给 Project 加一条指回 Python 的边，再记录 cycle 和非零退出。把边换成未登记的课程，比较两种失败提示。',
];
