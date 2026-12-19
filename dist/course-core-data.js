import {textbookTopic as t} from './course-authoring.js';

export const dataCore = {
 numpy: [['数值类型、排序与多维结果验收', [
  t(['NumPy · Data types','https://numpy.org/doc/stable/user/basics.types.html'],
   '累计前选足够大的整数类型','观察小整数数组溢出，再核对升位后的正确结果。',[
    '固定宽度的整数能表示的范围有限。uint8 只能保存 0 到 255，数组加法得到 260 时会回绕成 4。',
    'astype 可以转换表示类型。例题先把像素读数提升为 uint16，再逐项加 10，原数组不受影响。',
    '类型提升要在运算之前完成。先溢出再扩大类型，只会把已经算错的 4 变成更宽的 4。'
   ],'import numpy as np\nraw = np.array([250, 10], dtype=np.uint8)\nprint((raw + 10).tolist())\nprint((raw.astype(np.uint16) + 10).tolist())','[4, 20]\n[260, 20]',
   [['uint8','无符号 8 位整数。'],['astype','生成指定类型的数组。'],['回绕','超出表示范围后落回该类型的范围。']],
   ['想正确得到 260，应什么时候转换类型？','加法之前','加法之后','只在打印格式里标注','已经溢出的数无法仅靠扩大类型恢复。'],
   ['把第一项原值改为 251。','[250, 10]','[251, 10]','[5, 20]\n[261, 20]'],
   ['修复加完之后才升位的问题。','raw.astype(np.uint16) + 10','(raw + 10).astype(np.uint16)'],
   ['把 240、250 提升到 uint16 再乘 2，打印结果。','import numpy as np\nx = np.array([240,250], dtype=np.uint8)\nprint((x.astype(np.uint16) * 2).tolist())','[480, 500]']),
  t(['NumPy · take_along_axis','https://numpy.org/doc/stable/reference/generated/numpy.take_along_axis.html'],
   '读回每行最高分所在的原始位置','逐行选择一项，同时验证并列时使用第一项。',[
    '一张表每行可以表示一个学生，每列表示一次作答。axis=1 让比较发生在一行内部，于是每行各得到一个位置。',
    'argmax 返回位置而非分数。keepdims=True 保留列维度，随后 take_along_axis 可用同一批位置读回值。',
    '出现相同最高值时，argmax 返回第一次出现的位置。报告应说明并列处理规则。'
   ],'import numpy as np\nscores = np.array([[2,8,8],[9,1,4]])\npositions = scores.argmax(axis=1, keepdims=True)\nprint(positions.ravel().tolist())\nprint(np.take_along_axis(scores, positions, axis=1).ravel().tolist())','[1, 0]\n[8, 9]',
   [['argmax','返回最大值的一个位置。'],['keepdims','让结果保留被归约的维度。'],['take_along_axis','沿同一维度按位置取值。']],
   ['第一行第二项和第三项并列，argmax 返回哪个索引？','1','2','两个都返回','索引从零开始，首次最大值胜出。'],
   ['把第三项改为 10。','[2,8,8]','[2,8,10]','[2, 0]\n[10, 9]'],
   ['修复把整列的比较误用于逐行比较的问题。','argmax(axis=1','argmax(axis=0'],
   ['逐列选出最高分所在行，输入 [[1,8],[6,4]]。','import numpy as np\nscores = np.array([[1,8],[6,4]])\nprint(scores.argmax(axis=0).tolist())','[1, 0]']),
 ]]],
 pandas: [['输入契约与可追溯验收', [
  t(['Pandas · Categorical data','https://pandas.pydata.org/docs/user_guide/categorical.html'],
   '让报告按业务等级排序','按低、中、高的约定排列记录，保留未知等级。',[
    '文字按字母排序与业务先后未必相同。分类类型允许你给状态列设定明确的类别顺序。',
    '例题声明 low、medium、high。值超出已知类别会变为缺失项，请在转换前留存原值，便于说明是哪一项不认识。',
    '先确认业务是否准许未知类别出现。把缺失统一排到最后，比默默视作最低等级更容易复核。'
   ],'import pandas as pd\nstatus = pd.Series(["high","typo","low","medium"])\norder = pd.Categorical(status, categories=["low","medium","high"], ordered=True)\nreport = pd.DataFrame({"original":status,"priority":order})\nprint(report.sort_values("priority").original.tolist())\nprint(report.priority.isna().sum())',"['low', 'medium', 'high', 'typo']\n1",
   [['Categorical','定义某列允许的类别。'],['ordered','打开类别的业务顺序。'],['isna','找出未知或缺失项。']],
   ['无法识别的等级应直接当成 low 吗？','不应，保留原值并报告为待处理','一定要改成 low','只显示总数即可','缺失和已知低等级的含义各自独立。'],
   ['将 typo 改成已知的 low。','"typo"','"low"',"['low', 'low', 'medium', 'high']\n0"],
   ['修复优先级顺序写反的问题。','["low","medium","high"]','["high","medium","low"]'],
   ['将阶段标签 draft、done 排在未知值之后的规则改为显式未知先显示。','import pandas as pd\nrows = pd.Series(pd.Categorical(["done","unknown","draft"], categories=["draft","done"], ordered=True))\nprint(rows.sort_values(na_position="first").isna().tolist())','[True, False, False]']),
  t(['Pandas · Data types and missing data','https://pandas.pydata.org/docs/user_guide/missing_data.html'],
   '留存无效输入再验收整份报表','区分无法解析的时长与真实零值，保留原行号以供核对。',[
    '表格可能同时包含数字、无法识别的文字和空值。把所有行先转成整数会在第一处坏值停下，其他数据也没机会检查。',
    'to_numeric 使用 errors="coerce" 时，会把不能解析的文字改成缺失。保留原表，再用遮罩取出坏记录的原行号。',
    '确认统计范围后再计算合计。原始零值应该仍算有效，不应与无法解析的项一起剔除。'
   ],'import pandas as pd\nraw = pd.Series(["8","wrong","0"], index=[101,102,103])\nminutes = pd.to_numeric(raw, errors="coerce")\nprint(raw[minutes.isna()].index.tolist())\nprint(int(minutes.sum()), int(minutes.notna().sum()))','[102]\n8 2',
   [['to_numeric','将能识别的值转换为数值。'],['coerce','把解析失败标成缺失。'],['notna','选出已成功解释的数。']],
   ['第 103 行为 0，算有效吗？','算，零是已知数值','不算，和未知文字一样','只在统计总和时可用','合计为零与无法解析是不同信息。'],
   ['把最后一项从 0 改成 3。','"0"],','"3"],','[102]\n11 2'],
   ['修复解析失败后又误将无效数据计为有效的做法。','errors="coerce")','errors="coerce").fillna(0)'],
   ['检查 ["1.5","bad","2.5"]，输出坏项数量和有效合计。','import pandas as pd\nvalues = pd.to_numeric(pd.Series(["1.5","bad","2.5"]),errors="coerce")\nprint(int(values.isna().sum()), values.sum())','1 4.0']),
 ]]],
 matplotlib: [['出版布局与图形复查', [
  t(['Matplotlib · Constrained layout','https://matplotlib.org/stable/users/explain/axes/constrainedlayout_guide.html'],
   '在一张画布中给长标签留足空间','让自动布局照顾标题、坐标标签和两张子图的间距。',[
    '多图报告的尺寸固定时，标签和标题容易互相压住。用受约束布局时，Matplotlib 会参与计算这些空间。',
    '本例先声明 layout，再创建两个纵向子图。draw 会使最终位置更新。我们用位置检查上下图是否相交。',
    '布局是否容易阅读仍须看导出的图。运行验收时分别检查长标签、图例和输出尺寸是否符合用途。'
   ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, (upper, lower) = plt.subplots(2, 1, layout="constrained")\nupper.set(ylabel="Daily practice minutes", title="Training log")\nlower.set(xlabel="Date", ylabel="Records")\nfig.canvas.draw()\nprint(len(fig.axes), upper.get_position().y0 > lower.get_position().y1)\nprint(fig.get_layout_engine() is not None)\nplt.close(fig)','2 True\nTrue',
   [['layout','确定画布自动安排子图的方式。'],['canvas.draw','让布局与图形实际计算。'],['get_position','读取子图在画布中的范围。']],
   ['布局检查通过后，交付前还要看什么？','实际导出的文字和间距','只看代码能否运行','只看文件扩展名','一组位置判断无法代替具体阅读。'],
   ['把图标题改成 Weekly log 后重画。','"Training log"','"Weekly log"'],
   ['修复忘记启用布局引擎的问题。','layout="constrained"','layout="none"'],
   ['画一张有长横轴名称的柱形图，读回该名称。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots(layout="constrained")\nax.bar([1],[4])\nax.set_xlabel("Minutes of home practice")\nfig.canvas.draw()\nprint(ax.get_xlabel())\nplt.close(fig)','Minutes of home practice']),
 ]]],
 sklearn: [['多类别模型的结课核对', [t(
  ['scikit-learn · Classification metrics','https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics'],
  '类别失衡时分别看每类召回率','比较多类别的逐类、宏平均与加权召回率。',[
   '召回率问的是每一类真实记录中有多少被找到了。如果只看总准确率，小类可能被错误地忽视。',
   '例题有三条 A、两条 B、一条 C。macro 让每个类别同样重要，weighted 按实际类别条数加权。先逐类核对，再解释两种平均为何不同。',
   '报告注明标签顺序、样本支撑数及平均方式。不存在某类真值时，要明确如何报告该类的召回率。'
  ],'from sklearn.metrics import recall_score\nactual = ["A","A","A","B","B","C"]\npred = ["A","A","A","A","B","A"]\nprint(recall_score(actual,pred,labels=["A","B","C"],average=None).tolist())\nfor mode in ["macro","weighted"]:\n    print(f"{recall_score(actual,pred,average=mode):.3f}")','[1.0, 0.5, 0.0]\n0.500\n0.667',
  [['labels','固定每类展示顺序。'],['macro','对每个类别等权平均。'],['weighted','按各类实际样本数量加权。']],
  ['想问“小类有没有被准确找出”，先看什么？','逐类的召回率与样本数','只看加权平均','只看最常见类别','总体高分可能掩盖小类漏检。'],
  ['预测最后一条为正确的 C。','pred = ["A","A","A","A","B","A"]','pred = ["A","A","A","A","B","C"]','[1.0, 0.5, 1.0]\n0.833\n0.833'],
  ['修复错误地把宏平均与加权平均都算成宏平均。','average=mode','average="macro"'],
  ['类 0 两条全中，类 1 一条未中，输出宏平均召回率。','from sklearn.metrics import recall_score\nprint(recall_score([0,0,1],[0,0,0],average="macro"))','0.5']),
 ]]],
 pytorch: [['训练中断与恢复验收', [t(
  ['PyTorch · Saving and loading models','https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html'],
  '恢复训练时同时恢复优化器状态','用有动量的 SGD 验证连续训练与断点训练结果相同。',[
   '只加载模型参数，就能拿模型做预测。打算接着训练时，带动量的优化器还保存着上一轮的更新信息。',
   '本例先训练一步，复制模型与优化器两份状态，再建立新对象继续第二步。比较新旧训练结果，可以判断动量是否恢复。',
   '真实训练还要记录轮数、调度器、数据进度与可复现设置。状态只应从可信来源加载。'
  ],'from copy import deepcopy\nimport torch\n\ndef build():\n    model = torch.nn.Linear(1,1,bias=False)\n    with torch.no_grad(): model.weight.fill_(1)\n    return model, torch.optim.SGD(model.parameters(),lr=0.1,momentum=0.9)\n\ndef step(model,opt):\n    opt.zero_grad()\n    model(torch.tensor([[1.]])).square().sum().backward()\n    opt.step()\n\nmodel, opt = build()\nstep(model,opt)\nsaved = deepcopy((model.state_dict(),opt.state_dict()))\nrestored, resumed = build()\nrestored.load_state_dict(saved[0])\nresumed.load_state_dict(saved[1])\nstep(model,opt)\nstep(restored,resumed)\nprint(torch.allclose(model.weight,restored.weight), f"{restored.weight.item():.2f}")','True 0.46',
  [['state_dict','提取可用于恢复的组件状态。'],['momentum','把过去梯度积累进更新。'],['deepcopy','保存此刻状态，避免后续更新改变副本。']],
  ['恢复后首次更新不同，什么信息可能没加载？','优化器的动量缓存','模型变量名字','Python 打印精度','有动量时更新依赖过去步骤。'],
  ['把学习率改成 0.05。','lr=0.1','lr=0.05','True 0.72'],
  ['修复只恢复了模型，优化器从头开始的问题。','resumed.load_state_dict(saved[1])','# 遗漏优化器状态'],
  ['做一次带动量更新并证明优化器有一份参数状态。','import torch\nw = torch.nn.Parameter(torch.tensor([1.]))\noptimizer = torch.optim.SGD([w], lr=0.1, momentum=0.9)\nw.square().sum().backward()\noptimizer.step()\nprint(len(optimizer.state_dict()["state"]))','1']),
 ]]],
};

dataCore.pytorch[0][1].push(t(...[
  [
    "PyTorch · Tensor.to",
    "https://docs.pytorch.org/docs/stable/generated/torch.Tensor.to.html"
  ],
  "让模型和一批数据使用同一个设备",
  "分别安排特征与分类标签的数据类型，在前向计算前检查设备和形状。",
  [
    "模型参数、特征和标签需要约定放在哪个设备。本例把它们都显式放到 CPU，便于在没有显卡的环境复现。",
    "特征和模型参数使用浮点类型。对于交叉熵的索引标签，每项是类别编号，因此保留 torch.long；标签无需与特征使用同一浮点类型。",
    "迁移到 GPU 时也应移动模型和每批数据。先检查 device、dtype 和输出形状，再解释损失是否正常。"
  ],
  "import torch\n\ndevice = torch.device(\"cpu\")\nfeatures = torch.tensor([[1, 2], [2, 1]]).to(device=device, dtype=torch.float32)\nlabels = torch.tensor([0, 1]).to(device=device, dtype=torch.long)\nmodel = torch.nn.Linear(2, 2).to(device=device, dtype=torch.float32)\nwith torch.inference_mode():\n    logits = model(features)\n    loss = torch.nn.functional.cross_entropy(logits, labels)\nprint(features.device.type, features.dtype, labels.dtype)\nprint(logits.shape == (2, 2) and torch.isfinite(loss).item())",
  "cpu torch.float32 torch.int64\nTrue",
  [
    [
      "Tensor.to",
      "按指定设备和类型取得用于计算的张量。"
    ],
    [
      "torch.long",
      "分类标签保存类别编号时使用的整数类型。"
    ],
    [
      "logits",
      "模型给每个样本、每个类别的原始分数。"
    ]
  ],
  [
    "索引标签也应该转换成与特征相同的浮点类型吗？",
    "应保持整数类别编号",
    "一定要浮点",
    "应该改为字符串",
    "标签的表示规则由损失函数的输入约定决定。"
  ],
  [
    "把模型参数和特征都改成 float64。",
    "torch.float32",
    "torch.float64",
    "cpu torch.float64 torch.int64\nTrue"
  ],
  [
    "修复把索引标签误转成浮点类型的问题。",
    "labels = torch.tensor([0, 1]).to(device=device, dtype=torch.long)",
    "labels = torch.tensor([0, 1]).to(device=device, dtype=torch.float32)"
  ],
  [
    "把一个 1×3 的整数特征批次移到 CPU 并转成 float32，再检查大小和类型。",
    "import torch\nx = torch.tensor([[2, 4, 8]]).to(device=\"cpu\", dtype=torch.float32)\nprint(tuple(x.shape), x.dtype)",
    "(1, 3) torch.float32"
  ]
]));
