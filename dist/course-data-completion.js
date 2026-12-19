import {textbookTopic as t} from './course-authoring.js';

export const dataCompletion = {
 matplotlib: [
  ['选图与比较分布', [
   t(['Matplotlib · Horizontal bar chart','https://matplotlib.org/stable/gallery/lines_bars_and_markers/barh.html'],
    '用水平条形图比较长名称','让类别沿纵轴排开，并核对类别与数值是否仍然对应。',[
     '类别名很长时，横着写标签更容易读。barh 接收类别与条形长度，二者要按同一个顺序排列。',
     '本例先按数值从大到小排列，再翻转纵轴，让最重要的一项出现在上面。它同时打印排序后的原始数据，便于对照图形。',
     '条形长度代表绝对大小，从零开始更容易准确比较比例。标签要照顾真实读者，名称和单位都应完整。'
    ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nrows = [("reading notes", 4), ("practice questions", 9)]\nrows.sort(key=lambda row: row[1], reverse=True)\nfig, ax = plt.subplots()\nbars = ax.barh([name for name, _ in rows], [count for _, count in rows])\nax.invert_yaxis()\nprint(rows[0][0], int(bars[0].get_width()), ax.yaxis_inverted())\nplt.close(fig)','practice questions 9 True',
    [['barh','画水平条形图。'],['reverse=True','把最大的数先排出来。'],['invert_yaxis','让第一项出现在上方。']],
    ['翻转纵轴会改变条形所代表的数量吗？','不会，只改变类别的视觉排列','会把数量变成负数','会重新计算平均值','排序与绘图使用同一份数据。'],
    ['把 reading notes 改成 10。','"reading notes", 4','"reading notes", 10','reading notes 10 True'],
    ['修复最大值排到了排序末尾的问题。','reverse=True','reverse=False'],
    ['画出 A 为 3、B 为 8 的两条水平条形，核对长度。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nbars = plt.barh(["A", "B"], [3, 8])\nprint([int(bar.get_width()) for bar in bars])','[3, 8]']),
   t(['Matplotlib · boxplot','https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.boxplot.html'],
    '用箱线图找中位数与离群点','比较两组观测的中间分布，并读回箱线图识别的离群值。',[
     '箱子中间的线表示中位数。箱体从第 25 百分位到第 75 百分位，这一段包含分布中间约一半的值。',
     '默认规则允许须延伸到距箱体 1.5 倍四分位距以内的最远观测值。超出这个范围的值单独绘制，本例打印其数值。',
     '离群点是复核线索。先确认记录和单位，再决定是否剔除。别仅凭一张小样本图下群体结论。'
    ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nparts = ax.boxplot([[1, 2, 3, 4, 30], [2, 3, 4, 5, 6]], whis=1.5)\nprint([int(line.get_ydata()[0]) for line in parts["medians"]])\nprint([line.get_ydata().tolist() for line in parts["fliers"]])\nplt.close(fig)','[3, 4]\n[[30], []]',
    [['中位数','排序后位于中间的数值。'],['四分位距','箱体两端的差。'],['fliers','须之外额外标出的观测。']],
    ['离群的 30 应自动删除吗？','先查原始记录和业务含义','一定删除','直接改成中位数','图形只说明该点与其余样本差异较大。'],
    ['将第一组的 30 改为 5。','[1, 2, 3, 4, 30]','[1, 2, 3, 4, 5]','[3, 4]\n[[], []]'],
    ['修复须过长导致离群点消失的问题。','whis=1.5','whis=100'],
    ['用单组数据 2、3、4 画箱线图并打印中位数。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nparts = plt.boxplot([2, 3, 4])\nprint(int(parts["medians"][0].get_ydata()[0]))','3']),
  ]],
  ['多系列图与交付', [
   t(['Matplotlib · Grouped bar chart','https://matplotlib.org/stable/gallery/lines_bars_and_markers/barchart.html'],
    '把同一类别的两个时期画在一起','为两组柱子安排左右偏移，保持标签与所在类别对齐。',[
     '对比同一类别的前后数据，可以把柱子放在共同中心的两侧。两组柱子使用相同的宽度，横轴标签仍放在类别中心。',
     '本例使用 0 和 1 作为两个类别中心，分别左右移动 0.2。左侧画旧记录，右侧画新记录，图例负责解释对应关系。',
     '不同组应在同一单位下比较。若缺少某个时期的数据，明确标注缺失，避免补零给人错误印象。'
    ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nx = [0, 1]\nleft = ax.bar([i - 0.2 for i in x], [2, 4], width=0.4, label="before")\nright = ax.bar([i + 0.2 for i in x], [3, 7], width=0.4, label="after")\nax.set_xticks(x, ["A", "B"])\nax.legend()\ncenter = lambda bar: round(bar.get_x() + bar.get_width() / 2, 1)\nprint(center(left[0]), center(right[0]))\nprint(int(right[1].get_height()))\nplt.close(fig)','-0.2 0.2\n7',
    [['width','指定条形宽度。'],['偏移','围绕类别中心移动各组。'],['set_xticks','保持标签位于类别中心。']],
    ['两个时期都从相同中心画起会怎样？','通常互相覆盖','会自动并排','纵轴会重新归零','条形中心与宽度要一同安排。'],
    ['把 B 的新记录改成 9。','[3, 7]','[3, 9]','-0.2 0.2\n9'],
    ['修复两组柱子挤在同一侧的问题。','i + 0.2','i - 0.2'],
    ['把单个类别的两根柱分别放在 -0.25 和 0.25，并打印新值减旧值。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nold = plt.bar(-0.25, 4, width=0.5)[0]\nnew = plt.bar(0.25, 6, width=0.5)[0]\nprint(int(new.get_height() - old.get_height()))','2']),
   t(['Matplotlib · Figure.savefig','https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html'],
    '给同一张图导出矢量版和位图版','为网页预览与文档放大导出不同格式，并检查文件真实内容。',[
     'PNG 保存一格格像素，适合快速预览。SVG 能保存图形的路径与文字样式，放大后线条仍然清楚。',
     '本例在临时目录同时保存两个图文件。扩展名决定默认输出格式，读回文件可以确认 SVG 标签和 PNG 标记都存在。',
     '交付前用目标工具打开。图中包含大量点时，矢量文件可能较大。涉及字体时，也要确认目标工具能正常显示。'
    ],'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nwith TemporaryDirectory() as tmp:\n    fig, ax = plt.subplots()\n    ax.plot([0, 1], [1, 3], label="progress")\n    ax.legend()\n    svg, png = Path(tmp) / "study.svg", Path(tmp) / "study.png"\n    fig.savefig(svg)\n    fig.savefig(png)\n    print("<svg" in svg.read_text(encoding="utf-8"), png.read_bytes()[1:4] == b"PNG")\n    plt.close(fig)','True True',
    [['savefig','把画布输出为文件。'],['SVG','以图形元素为主的矢量格式。'],['PNG','以固定像素保存的图像格式。']],
    ['希望在课件中放大折线图，哪份文件通常更适合？','SVG','固定大小的 PNG','把 PNG 改后缀的文件','矢量图形放大时可重新绘制路径。'],
    ['将 SVG 文件名改为 chart.svg。','"study.svg"','"chart.svg"'],
    ['修复 SVG 路径上误写 PNG 格式的问题。','fig.savefig(svg)','fig.savefig(svg, format="png")'],
    ['把一张散点图导出到内存 SVG，核对文件标记。','from io import BytesIO\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nbuffer = BytesIO()\nplt.scatter([1, 2], [3, 4])\nplt.savefig(buffer, format="svg")\nprint(b"<svg" in buffer.getvalue())','True']),
  ]],
 ],
 sklearn: [
  ['处理真实输入的常见边界', [
   t(['scikit-learn · Imputation','https://scikit-learn.org/stable/modules/impute.html'],
    '用训练集的统计量补缺失值','分清拟合补值规则和按规则转换，避免把测试信息带进训练。',[
     '缺失数据要先看原因。有些模型要求输入完整时，可以从训练集得到一个合适的补值，再原样应用给新数据。',
     '例题训练集可见值为 2 和 6，均值为 4。测试里的缺失值补成 4，测试中的 1000 不应该影响这条规则。',
     '把补值器放进 Pipeline，交叉验证就会让每轮仅使用当轮训练数据学规则。缺失本身有含义时，可以单独标记。'
    ],'import numpy as np\nfrom sklearn.impute import SimpleImputer\ntrain = [[2.0], [6.0], [np.nan]]\ntest = [[np.nan], [1000.0]]\nfill = SimpleImputer(strategy="mean").fit(train)\nprint(fill.transform(test).ravel().tolist())','[4.0, 1000.0]',
    [['fit','根据训练数据学习补值。'],['transform','使用已确定的规则处理新数据。'],['SimpleImputer','按指定统计规则补缺失值。']],
    ['为什么不能在测试集上再 fit 一次？','测试数据会改变补值规则','缺失值会自动被删除','模型会识别时间顺序','评估应保留训练时的转换规则。'],
    ['把 6 改成 8。','[6.0]','[8.0]','[5.0, 1000.0]'],
    ['修复在测试数据上重新拟合补值器的问题。','.fit(train)','.fit(test)'],
    ['用中位数补 [2, 4, 90] 的缺失值。','import numpy as np\nfrom sklearn.impute import SimpleImputer\nfill = SimpleImputer(strategy="median").fit([[2], [4], [90]])\nprint(fill.transform([[np.nan]]).item())','4.0']),
   t(['scikit-learn · OneHotEncoder','https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html'],
    '遇到训练时没见过的类别也能继续预测','固定类别列，让出现的新类别得到明确的编码。',[
     '类别编码在训练时决定列。例如读书和练习各占一列，随后新输入必须用相同的列表示。',
     'handle_unknown="ignore" 允许转换没见过的类别，新类别在这组列里全为零。本例同时打印已知和未知类型。',
     '系统接受未知类别后，还要观察它出现的频率。若新类别越来越常见，应考虑检查模型适用范围并重新训练。'
    ],'from sklearn.preprocessing import OneHotEncoder\ncoding = OneHotEncoder(handle_unknown="ignore", sparse_output=False)\ncoding.fit([["read"], ["code"]])\nprint(coding.categories_[0].tolist())\nprint(coding.transform([["read"], ["draw"]]).tolist())',"['code', 'read']\n[[0.0, 1.0], [0.0, 0.0]]",
    [['OneHotEncoder','给每个已知类别建立单独一列。'],['categories_','记录训练时识别的类别顺序。'],['handle_unknown','决定如何处理训练时未见过的类别。']],
    ['新类别会自动增加输入列吗？','不会，转换仍按已经拟合的列进行','会增加一列','会修改训练集','模型预测需要和训练时相同的输入结构。'],
    ['把第一项测试数据改为 code。','transform([["read"],','transform([["code"],',"['code', 'read']\n[[1.0, 0.0], [0.0, 0.0]]"],
    ['修复转换未知类别时直接报错。','handle_unknown="ignore"','handle_unknown="error"'],
    ['训练两种设备类别，验证新设备转换后仍只有两列。','from sklearn.preprocessing import OneHotEncoder\ncoder = OneHotEncoder(handle_unknown="ignore", sparse_output=False).fit([["phone"],["tablet"]])\nprint(coder.transform([["laptop"]]).shape)','(1, 2)']),
  ]],
  ['可解释、可复核的评估', [
   t(['scikit-learn · Permutation importance','https://scikit-learn.org/stable/modules/permutation_importance.html'],
    '打乱一列数据看模型依赖它多少','在保留样本上比较打乱前后的预测分数，区分信号列与常量列。',[
     '如果打乱某列后预测变差，说明这一列对当前模型的预测有帮助。应先确认模型本身在保留样本上有可用的表现。',
     '示例只有第一列与类别有关。第二列对所有样本都相同，打乱它不会改变任何输入。用固定随机种子可以复核这个实验。',
     '置换重要性反映当前模型与数据。若两列可以互相替代，单独打乱其中一列时下降可能很小，不能据此判定两列都没用。'
    ],'from sklearn.inspection import permutation_importance\nfrom sklearn.tree import DecisionTreeClassifier\ntrain = [[0, 1],[1, 1],[8, 1],[9, 1]]\ntest = [[2, 1],[3, 1],[6, 1],[7, 1]] * 3\ntruth = [0, 0, 1, 1] * 3\nmodel = DecisionTreeClassifier(max_depth=1, random_state=0).fit(train, [0,0,1,1])\nvalues = permutation_importance(model, test, truth, n_repeats=10, random_state=0)\nprint((values.importances_mean[0] > 0).item(), (values.importances_mean[1] == 0).item())','True True',
    [['permutation_importance','多次打乱一列并记录评分下降。'],['n_repeats','每列重复打乱的次数。'],['importances_mean','每列的平均下降。']],
    ['置换后分数下降能直接证明因果吗？','不能，只反映模型依赖的信号','能，打乱等于真实干预','只有常量列能证明因果','模型依赖和因果是两种问题。'],
    ['把重复次数改为 15，复核两个结论。','n_repeats=10','n_repeats=15'],
    ['修复把信号列与常量列的顺序写反。','[0] > 0','[1] > 0'],
    ['在一列信号和一列常量的模型上核对重要性结果有两列。','from sklearn.inspection import permutation_importance\nfrom sklearn.tree import DecisionTreeClassifier\nx = [[0,9],[1,9],[3,9],[4,9]]\ny = [0,0,1,1]\nmodel = DecisionTreeClassifier(random_state=0).fit(x,y)\nprint(permutation_importance(model,x,y,n_repeats=3,random_state=0).importances.shape)','(2, 3)']),
   t(['scikit-learn · Clustering','https://scikit-learn.org/stable/modules/clustering.html'],
    '用聚类找出相近样本并解释编号','聚合无标签记录，检查两类成员与中心是否符合数据分布。',[
     '聚类用相似程度分组，输入可以没有正确类别。KMeans 先约定组数，再找能让点靠近各自中心的分组。',
     '例题把 0 和 2 放在一起，把 10 和 12 放在一起。算法返回的 0、1 是分组编号，不代表好坏或先后。',
     '特征尺度影响距离。分钟和金额差很多时，应先审查单位。组数、随机初始化和解释都需要结合数据检查。'
    ],'from sklearn.cluster import KMeans\npoints = [[0.0],[2.0],[10.0],[12.0]]\nmodel = KMeans(n_clusters=2, random_state=0, n_init=10).fit(points)\nprint(sorted(model.cluster_centers_.ravel().tolist()))\nprint(bool(model.labels_[0] == model.labels_[1]), bool(model.labels_[0] == model.labels_[2]))','[1.0, 11.0]\nTrue False',
    [['KMeans','按到中心的距离给数据分组。'],['cluster_centers_','读取每组中心。'],['labels_','读取每条记录所属组的编号。']],
    ['两次运行把同一组分别叫 0 和 1，结果一定变了吗？','编号可能变，成员可以完全相同','一定变成另一种分组','会改变输入数据','评价时应比较成员和中心。'],
    ['把第二个高值改为 14。','[12.0]','[14.0]','[1.0, 12.0]\nTrue False'],
    ['修复任务要求分两组却只设一组。','n_clusters=2','n_clusters=1'],
    ['对 1、3、21、23 分两组，按升序打印组中心。','from sklearn.cluster import KMeans\nmodel = KMeans(n_clusters=2, random_state=0, n_init=10).fit([[1.0],[3.0],[21.0],[23.0]])\nprint(sorted(model.cluster_centers_.ravel().tolist()))','[2.0, 22.0]']),
  ]],
 ],
 pytorch: [
  ['分类与验证指标', [
   t(['PyTorch · CrossEntropyLoss','https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html'],
    '按每条样本核对分类损失','观察有把握且正确的预测，与把高分给错类别的预测有何差异。',[
     '分类层可以给每一类一个原始分数。交叉熵会检查正确类别的相对分数。正确类分数更高，单条损失通常更低。',
     '例题两条记录的正确类都为 0。第一条把高分给 0，第二条把高分给 1。用 reduction="none" 分开读出两个损失。',
     '查看单条损失有助于查找异常案例。训练时若直接反传，一般先对批次取平均得到一个标量，并说明实际采用的汇总方式。'
    ],'import torch\nfrom torch import nn\nscores = torch.tensor([[3.0, 0.0], [0.0, 3.0]])\ntarget = torch.tensor([0, 0], dtype=torch.long)\nloss = nn.CrossEntropyLoss(reduction="none")(scores, target)\nprint(loss.numel(), bool(loss[0] < loss[1]))\nprint(float(loss.mean()) > 0)','2 True\nTrue',
    [['scores','每行是单条记录给不同类别打的分。'],['target','各行对应的正确类别编号。'],['reduction','决定如何把各条损失汇总。']],
    ['需要定位哪条记录的损失更大，应使用哪项结果？','每条样本各自的损失','只看批次平均值','把两类分数相加','每条结果可对应到原样本。'],
    ['把第二条目标改成 1，两条损失将相等。','[0, 0], dtype','[0, 1], dtype','2 False\nTrue'],
    ['修复提前取平均后无法逐条查看的问题。','reduction="none"','reduction="mean"'],
    ['用两条相同预测与相同类别确认损失按行相等。','import torch\nloss = torch.nn.CrossEntropyLoss(reduction="none")(torch.tensor([[2.,0.], [2.,0.]]), torch.tensor([0,0]))\nprint(bool(torch.isclose(loss[0], loss[1])))','True']),
   t(['PyTorch · Optimization Loop','https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html'],
    '用总命中数计算整份验证集准确率','在两个大小不同的批次上累计命中数和样本数。',[
     '准确率是答对数量除以总数量。批次大小不一样时，两批准确率直接平均会给小批次过大的权重。',
     '用 argmax 找出每条样本得分最高的类别。本例第一批答对两条，第二批答对零条，整个数据集为三条。',
     '验证过程关闭梯度计算。模型有 Dropout 或 BatchNorm 时还要切换 eval。保存原计数比只保存一个四舍五入的小数更利于复核。'
    ],'import torch\nbatches = [(torch.tensor([[4,1],[1,5]]), torch.tensor([0,1])), (torch.tensor([[4,1]]), torch.tensor([1]))]\ncorrect = 0\ntotal = 0\nwith torch.inference_mode():\n    for logits, labels in batches:\n        correct += (logits.argmax(dim=1) == labels).sum().item()\n        total += labels.numel()\nprint(correct, total, f"{correct / total:.3f}")','2 3 0.667',
    [['argmax','选择得分最大的类别编号。'],['numel','统计张量有多少元素。'],['inference_mode','验证时不跟踪梯度。']],
    ['两批准确率为 1 和 0，为什么整份准确率不是 0.5？','两批样本数不相等','第一个类别的编号是 0','必须先取平均损失','应该给每个样本同等权重。'],
    ['把第二批标签改为 0。','torch.tensor([1]))]','torch.tensor([0]))]','3 3 1.000'],
    ['修复用批次数作分母的问题。','total += labels.numel()','total += 1'],
    ['对预测编号 1、0、1、0 与真实 1、1、1、0 计算命中数和样本数。','import torch\npred, truth = torch.tensor([1,0,1,0]), torch.tensor([1,1,1,0])\nprint((pred == truth).sum().item(), truth.numel())','3 4']),
  ]],
  ['卷积与训练稳定性', [
   t(['PyTorch · Conv2d','https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html'],
    '看懂灰度图进入卷积层时的四个维度','给一批灰度图增加通道维，核对卷积输出的形状。',[
     '卷积层通常接收批次、通道、高、宽四个维度。灰度图只有一个通道，但输入仍需要保留这个维度。',
     '本例两张 4×4 图经过 3×3 卷积。padding=1 在周围补一格，stride=1 每次只移动一格，因此输出宽高保持不变。',
     'out_channels 决定输出有多少张特征图。调整输入或步长之后先检查张量形状，再连接后面的池化或分类层。'
    ],'import torch\nfrom torch import nn\nimages = torch.zeros((2, 4, 4)).unsqueeze(1)\nlayer = nn.Conv2d(1, 3, kernel_size=3, padding=1)\nprint(tuple(images.shape), tuple(layer(images).shape))','(2, 1, 4, 4) (2, 3, 4, 4)',
    [['unsqueeze','在指定位置新增一个长度为 1 的维度。'],['padding','在图像外侧补上数据。'],['out_channels','卷积产生的输出通道数。']],
    ['图像由灰度换成 RGB 时应该增加哪一个维度的大小？','通道数','批次数','只改输出宽度','RGB 一般有三个输入通道。'],
    ['把输出通道数改为 2。','Conv2d(1, 3','Conv2d(1, 2','(2, 1, 4, 4) (2, 2, 4, 4)'],
    ['修复漏补边缘导致输出变小。','padding=1','padding=0'],
    ['把两张 RGB 图通过 1×1 卷积转换为一个输出通道。','import torch\nfrom torch import nn\nimages = torch.zeros((2, 3, 5, 6))\nprint(tuple(nn.Conv2d(3, 1, 1)(images).shape))','(2, 1, 5, 6)']),
   t(['PyTorch · Dropout','https://docs.pytorch.org/docs/stable/generated/torch.nn.Dropout.html'],
    '分清训练和验证时 Dropout 的行为','切换 train 与 eval，用可重复的边界例子观察输出。',[
     'Dropout 在训练时随机把部分输入变成零，让模型别只依赖某几个特征。普通验证时关闭这个随机过程。',
     '本例特意用 p=1 检查边界。训练时所有输入被清零，切到 eval 后会原样通过。真实训练一般选择小于 1 的概率。',
     'eval 只切换某些层的运行方式。这和是否记录梯度是两件事。推理时可以同时用 eval 和 inference_mode。'
    ],'import torch\nfrom torch import nn\nlayer = nn.Dropout(p=1.0)\nvalues = torch.tensor([1.0, 2.0])\nlayer.train()\nprint(layer(values).tolist())\nlayer.eval()\nwith torch.inference_mode():\n    print(layer(values).tolist())','[0.0, 0.0]\n[1.0, 2.0]',
    [['train','切到训练模式。'],['eval','切到评估模式。'],['p','训练时被置零的概率。']],
    ['只进入 inference_mode 会改变 Dropout 的训练模式吗？','不会，模式由 train 和 eval 控制','会自动固定所有状态','会把 p 设为 1','梯度记录和层的行为必须分别理解。'],
    ['将输入替换为 2、4。','[1.0, 2.0]','[2.0, 4.0]','[0.0, 0.0]\n[2.0, 4.0]'],
    ['修复验证时仍处于训练模式的问题。','layer.eval()','layer.train()'],
    ['验证 p=0 的 Dropout 在训练时保持单个输入 7。','import torch\nlayer = torch.nn.Dropout(p=0).train()\nprint(layer(torch.tensor([7.0])).item())','7.0']),
  ]],
 ],
};
