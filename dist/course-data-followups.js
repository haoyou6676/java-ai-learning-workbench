import {textbookTopic as t} from './course-authoring.js';

const sources={
 numpy:['NumPy · 分位数与统计','https://numpy.org/doc/stable/reference/generated/numpy.percentile.html'],
 pandas:['Pandas · 时间序列','https://pandas.pydata.org/docs/user_guide/timeseries.html'],
 matplotlib:['Matplotlib · 多图布局','https://matplotlib.org/stable/users/explain/axes/arranging_axes.html'],
 sklearn:['scikit-learn · 列级预处理','https://scikit-learn.org/stable/modules/compose.html'],
 pytorch:['PyTorch · 优化教程','https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html'],
 algorithms:['Runestone · 动态规划','https://runestone.academy/ns/books/published/pythonds3/Recursion/DynamicProgramming.html'],
 'software-testing':['Python · unittest','https://docs.python.org/3.13/library/unittest.html'],
};
const groups={
 numpy:['分布统计与质量核验',[
 ['用中位数抵抗个别极端值','比较单个极端值如何影响平均数与中位数。',[
 '平均数把每个值加入总和，某个极端值就能把平均数拉远。中位数只关心排序后的中间位置，适合与平均数并排观察。',
 '例题中间位置的值为 20，但最大的记录被录成 100。并排打印两个指标可以发现分布并不均匀。',
 '中位数也不能判断记录是否录错。先保留原数据和异常记录，再按明确规则决定怎样清洗。'
 ],'import numpy as np\nx = np.array([10, 20, 100])\nprint(f"{x.mean():.1f} {np.median(x):.1f}")','43.3 20.0','mean median',
 ['把最后一项改为 30。','100','30','20.0 20.0'],['修正把中位数算成最大值。','np.median(x)','x.max()'],
 ['计算 5、10、45 的中位数和平均数，按此顺序打印一位小数。','import numpy as np\nx = np.array([5, 10, 45])\nprint(f"{np.median(x):.1f} {x.mean():.1f}")','10.0 20.0']],
 ['用分位数核对分组阈值','按列分别找到两项指标的 75% 分位数。',[
 '分位数描述排序后的位置。例题每列是一项不同指标，应把两列分开计算，避免把不同单位混进同一个结果。',
 '沿 axis=0 计算会消去记录行，留下每一列的结果。这个示例使用 NumPy 默认的线性插值，两列的结果都可以手算。',
 '在报告里写清分位数算法、统计方向和缺失值规则。样本太少时，先避免把这一个数当成可靠的总体结论。'
 ],'import numpy as np\nx = np.array([[10, 100], [20, 200], [30, 300], [40, 400]])\nprint(np.percentile(x, 75, axis=0).tolist())','[32.5, 325.0]','percentile axis',
 ['改用 50% 分位数。','75, axis','50, axis','[25.0, 250.0]'],['修复统计方向写反。','axis=0','axis=1'],
 ['对两项各四次的读数 [[2,20],[4,40],[6,60],[8,80]] 分列计算中位数。','import numpy as np\nsamples = np.array([[2,20],[4,40],[6,60],[8,80]])\nprint(np.percentile(samples, 50, axis=0).tolist())','[5.0, 50.0]']],
 ['核验浮点数组的计算结果','用明确容差比较计算结果和预期数组。',[
 '浮点数计算可能带有很小的舍入误差。检验计算结果时，可以根据精度要求设置允许的绝对误差和相对误差。',
 '例题把小数相加，再用 assert_allclose 和手算目标比对。超过容差会抛出异常，所以通过提示只在检查完成后打印。',
 '容差取决于业务单位和准确度，不能只为了让测试通过就随意增大。对于整数计数，通常应直接检查完全相等。'
 ],'import numpy as np\nactual = np.array([0.1]) + 0.2\nnp.testing.assert_allclose(actual, [0.3], rtol=0, atol=1e-12)\nprint("ok")','ok','assert_allclose atol',
 ['改用 0.4 加 0.2，预期为 0.6。','actual = np.array([0.1]) + 0.2\nnp.testing.assert_allclose(actual, [0.3]','actual = np.array([0.4]) + 0.2\nnp.testing.assert_allclose(actual, [0.6]'],
 ['修正写错的手算目标。','[0.3]','[0.4]'],
 ['对标准值 2.0、4.0 核验实际读数 2.00001、4.0，允许 0.0001 的绝对误差。','import numpy as np\nnp.testing.assert_allclose([2.00001, 4.0], [2.0, 4.0], rtol=0, atol=0.0001)\nprint("checked")','checked'],
 ['NumPy · 浮点结果检查','https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html']],
 ]],
 pandas:['时间报表与结果验收',[
 ['按日汇总并保留空白日期','从多条时间记录生成连续的日统计。',[
 '时间记录转成真正的日期索引后，可以按固定窗口汇总。按天统计时，同一天的多条记录会进入同一组。',
 '例题首日有两条记录、次日没有记录、第三日有一条。resample 会保留中间的日期，使趋势图不会跳过这一天。',
 '分钟总量缺一天可按零显示，但这依赖采集记录的规则。如果是停机导致没采到数据，应保留缺失并单独标记。'
 ],'import pandas as pd\ndays = pd.to_datetime(["2026-01-01", "2026-01-01", "2026-01-03"])\nminutes = pd.Series([10, 20, 5], index=days)\nprint(minutes.resample("D").sum().tolist())','[30, 0, 5]','to_datetime resample',
 ['把最后一条记录提前一天。','2026-01-03','2026-01-02','[30, 5]'],['修复错用平均值完成合计。','.sum()','.mean()'],
 ['为 2 月 1 日和 3 日各 2、7 次访问生成连续日报。','import pandas as pd\nvisits = pd.Series([2, 7], index=pd.to_datetime(["2026-02-01", "2026-02-03"]))\nprint(visits.resample("D").sum().tolist())','[2, 0, 7]']],
 ['用预期表格检验整份报表','验证列、行索引和结果值都对应需求。',[
 '光看总量可能漏掉区域标签写反或行顺序错误。报表的测试应同时关心索引、列名、各格数值和数据类型。',
 '例题用手算数据建一份预期表，再用 assert_frame_equal 核对实际表。核对成功才输出完成，而不是只打印一张表供人猜。',
 '如果业务不关心顺序，可以先对两份表按相同字段排序。排序以前仍要确认分组名称或主键是否有重复。'
 ],'import pandas as pd\nrecords = pd.DataFrame({"group": ["A","B","A"], "value": [2,3,5]})\nactual = records.groupby("group", as_index=False)["value"].sum()\nexpected = pd.DataFrame({"group": ["A","B"], "value": [7,3]})\npd.testing.assert_frame_equal(actual, expected)\nprint("matched")','matched','groupby assert_frame_equal',
 ['改为统计每组最小值，并更新预期表。','sum()\nexpected = pd.DataFrame({"group": ["A","B"], "value": [7,3]})','min()\nexpected = pd.DataFrame({"group": ["A","B"], "value": [2,3]})'],
 ['修复预期报表中两组结果写反。','[7,3]','[3,7]'],
 ['对 A 的两笔计数 1、3 生成按组计数表，验证 count 为 2。','import pandas as pd\nrecords = pd.DataFrame({"group": ["A","A"], "count": [1,3]})\nactual = records.groupby("group", as_index=False)["count"].count()\nexpected = pd.DataFrame({"group": ["A"], "count": [2]})\npd.testing.assert_frame_equal(actual, expected)\nprint("count matched")','count matched'],
 ['Pandas · 整表断言','https://pandas.pydata.org/docs/reference/api/pandas.testing.assert_frame_equal.html']],
 ]],
 matplotlib:['统一尺度与多图验收',[
 ['让并排的两张图使用相同刻度','在并排小图上比较同一单位的数据。',[
 '自动计算坐标范围时，两个变化幅度不同的小图也可能画得一样高。比较真实变化时，应让两图使用同一单位和同一刻度。',
 '例题的两幅折线纵轴共享，第一幅设置的上下限也出现在第二幅。可以从对象读回范围，确认不是只看图形外观。',
 '如果两幅图的量纲不同，不宜强行共用纵轴。可以分开标清单位，或先用有意义的规则进行转换。'
 ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, sharey=True)\naxes[0].plot([1, 2], [1, 2])\naxes[1].plot([1, 2], [3, 7])\naxes[0].set_ylim(0, 10)\nprint(tuple(int(v) for v in axes[1].get_ylim()))\nplt.close(fig)','(0, 10)','subplots sharey',
 ['将统一上限改为 12。','ylim(0, 10)','ylim(0, 12)','(0, 12)'],['修复第二张图未共享刻度。','sharey=True','sharey=False'],
 ['建立两个纵向柱图，共享 0 至 20 的纵轴，核对第二张图的上限。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(2, 1, sharey=True)\naxes[0].bar([1], [5])\naxes[1].bar([1], [12])\naxes[0].set_ylim(0, 20)\nprint(int(axes[1].get_ylim()[1]))\nplt.close(fig)','20']],
 ]],
 sklearn:['预处理与独立验证',[
 ['分别处理数值列与类别列','使用列转换器，为两类输入选择各自的处理规则。',[
 '把类别编码成随意编号会引入原本没有的大小关系。可以让类别变成指示列，同时对单独的数值列保留数值含义。',
 'ColumnTransformer 可以按列分配不同转换。例题保留分钟数，分别为两种类型建立指示列，最后确认结果共有三列。',
 '真正验证模型时，把转换器和估计器放进同一个 Pipeline。训练数据用于拟合处理规则，验证数据只用它来转换。'
 ],'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import OneHotEncoder\nrows = [[20,"read"], [40,"code"]]\ntransform = ColumnTransformer([("type", OneHotEncoder(sparse_output=False), [1])], remainder="passthrough")\nprint(transform.fit_transform(rows).shape)','(2, 3)','ColumnTransformer OneHotEncoder',
 ['再增加一条 code 记录。','[40,"code"]]','[40,"code"], [15,"code"]]','(3, 3)'],
 ['修复最后误把时长列丢掉。','remainder="passthrough"','remainder="drop"'],
 ['对 [[1,"a"],[2,"b"],[3,"c"]] 保留数字列并展开类别，打印结果形状。','from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import OneHotEncoder\nrows = [[1,"a"],[2,"b"],[3,"c"]]\nsteps = ColumnTransformer([("category", OneHotEncoder(sparse_output=False), [1])], remainder="passthrough")\nprint(steps.fit_transform(rows).shape)','(3, 4)']],
 ]],
 pytorch:['优化过程的验收',[
 ['用一个小样本检查优化方向','对照参数更新前后误差，验证优化器真的更新了参数。',[
 '光看到梯度或损失数字不等于参数已经更新。训练时先算损失，再求梯度，最后由优化器按梯度调整参数。',
 '本例从权重 0 开始，希望输入 1 时得到 2。以 0.25 的学习率走一步后，权重变成 1，误差平方从 4 降到 1。',
 '小样本上的下降适合排查训练步骤是否接通。完整训练还应观察保留数据的表现，检查过拟合和数据分割。'
 ],'import torch\np = torch.nn.Parameter(torch.tensor(0.0))\noptimizer = torch.optim.SGD([p], lr=0.25)\nloss = (p - 2) ** 2\nloss.backward()\noptimizer.step()\nprint(int(loss.item()), int(((p - 2) ** 2).item()))','4 1','backward step',
 ['把目标变成 4，核对损失。','p - 2','p - 4','16 4'],['修复没有执行参数更新的问题。','optimizer.step()','optimizer.zero_grad()'],
 ['从参数 0 开始逼近 6，用相同的学习率走一步，输出调整后的参数。','import torch\np = torch.nn.Parameter(torch.tensor(0.0))\noptimizer = torch.optim.SGD([p], lr=0.25)\nloss = (p - 6) ** 2\nloss.backward()\noptimizer.step()\nprint(int(p.item()))','3']],
 ]],
 algorithms:['动态规划与状态定义',[
 ['存下较小答案再向前推进','计算只允许走一阶或两阶时的上楼方案数。',[
 '先定义状态：ways[k] 表示走到第 k 阶的方案数。最后一步只能来自前一阶或前两阶，可以把两处的方案数相加。',
 '起点第 0 阶有一种方案，也就是还没有走。第 1 阶只有走一步，之后可以用这两个基准向前递推。',
 '拿很小的输入列出所有方案再对照代码，可检查状态定义是否正确。如果只需要最后一个值，也可只留前两个状态。'
 ],'def ways(n):\n    counts = [1, 1]\n    for i in range(2, n + 1):\n        counts.append(counts[i - 1] + counts[i - 2])\n    return counts[n]\nprint(ways(5))','8','counts range',
 ['将目标楼梯改为四阶。','ways(5)','ways(4)','5'],['修复只计算一种来源的问题。',' + counts[i - 2]',''],
 ['只保留前两个状态，从头计算到第 6 阶的方案数，打印 13。','previous, current = 1, 1\nfor i in range(2, 7):\n    previous, current = current, previous + current\nprint(current)','13']],
 ]],
 'software-testing':['更有解释力的测试反馈',[
 ['验证异常说明的关键内容','检查拒绝非法输入时的异常类型和原因。',[
 '测试失败不仅要判断有没有抛出异常，还可以确认原因有没有解释清楚。例题明确要求负数时长被拒绝，并核对提示关键词。',
 'assertRaisesRegex 同时核对类型与错误消息的一部分。规则稳定时可检查必要信息，保留更换文案的空间。',
 '异常内容也要避免把真实凭据和个人资料打印出来。用于教材的输入应是虚构小样本，便于公开检查。'
 ],'import unittest\ndef minutes(n):\n    if n < 0:\n        raise ValueError("negative minutes")\n    return n\nwith unittest.TestCase().assertRaisesRegex(ValueError, "negative"):\n    minutes(-3)\nprint("checked")','checked','assertRaisesRegex ValueError',
 ['将拒绝的输入改成 -9。','minutes(-3)','minutes(-9)'],['修复错误信息没有说清负数。','"negative minutes"','"wrong value"'],
 ['测试空标题会抛 ValueError，并保证提示包含 title。','import unittest\ndef title(text):\n    if not text.strip():\n        raise ValueError("title required")\n    return text\nwith unittest.TestCase().assertRaisesRegex(ValueError, "title"):\n    title(" ")\nprint("title checked")','title checked']],
 ]],
};
const checks={
 mean:['求算术平均数。','找排序后的中间位置，偶数样本取中间两项的平均。','把 100 改为 1000 后，哪项仍为 20？','中位数','平均数','两项都会变','排序后中间仍是 20。'],
 percentile:['按指定百分比估计排序中的位置。','指定计算时消去的维度。','二维表每列有不同单位，怎样各算一项分位数？','用 axis=0','不写 axis','用 axis=1','axis=0 沿行计算，每列留下一个结果。'],
 assert_allclose:['实际值超出容差时让测试失败。','可接受的绝对误差。','误差上限固定为 0.01，怎么配置？','rtol=0, atol=0.01','rtol=0.01, atol=0','把两个数都转成整数','使用绝对容差，并关闭相对容差。'],
 to_datetime:['把文本日期转换为时间值。','把时间索引按指定周期重新分组。','某天空白是采集故障，能直接报为 0 吗？','不能，保留并标记缺失','能，所有空白都表示零','能，只要日期连续','零表示测到了零，缺失表示没有可靠读数。'],
 groupby:['先根据字段拆成组，再分别统计。','检查实际表和预期表的标签、值和类型。','两组结果对调，总量相同，哪种检查能发现？','核对完整的带标签表','只核对总计','只核对行数','总量和行数都不会揭露组名对应错误。'],
 subplots:['一次创建多幅小图及对应坐标轴。','让多个坐标轴共用纵轴尺度。','两个小图高度一样，能直接判断数值变化一样大吗？','只有单位和纵轴尺度一致时才适合比较','只要图的颜色相同就可以','任何情况下都可以','自动缩放可能把不同幅度都画满各自的小图。'],
 ColumnTransformer:['对不同列采用不同预处理。','把类别展开为指示列。','新的一行仍是已见类别，结果通常多出什么？','多一行，列数保持不变','多一个类别列','数值列被移除','已拟合的编码器决定有哪些特征列。再加入一条属于已知类别的样本，改变的是行数；已有类别列只在该行取相应的编码。先分清“新样本”和“新特征”再判断形状。'],
 backward:['为当前损失反向计算梯度。','使用已有梯度更新参数。','只执行 loss.backward() 后，参数更新了吗？','没有，还需要 optimizer.step()','已经更新','每次会重置为零','反向传播算梯度，更新操作单独执行。'],
 counts:['保存已求出的各阶方案数。','按顺序给出接下来要计算的阶数。','为什么起点 counts[0] 是 1？','原地没有走，也算一种方案','起点可以直接跨三阶','起点代表算错了','原地是后续计算的合法起点。'],
 assertRaisesRegex:['核验异常类型及消息是否匹配。','非法值引发的一种异常。','类型正确、消息缺少要求的词，测试通过吗？','不通过','通过','只有没抛异常才失败','这条测试同时要求异常类型正确、消息匹配约定的文字。类型匹配仅满足第一项，消息缺词仍会失败。换题时逐项列出断言真正检查的条件，不能只看有没有抛异常。'],
};
const thirdTerms={
 mean:['极端值','与多数观察值差距很大的值。'],
 percentile:['线性插值','位置落在相邻样本之间时按距离取值。'],
 assert_allclose:['rtol','根据预期值大小计算的相对误差比例。'],
 to_datetime:['D','把时间索引按天分组。'],
 groupby:['as_index=False','让分组字段保留为普通列。'],
 subplots:['set_ylim','设置纵轴的取值范围。'],
 ColumnTransformer:['remainder="passthrough"','保留没有指定转换方式的其他列。'],
 backward:['loss','衡量预测与目标差距的数。'],
 counts:['基准项','可直接确定、不需要继续拆解的状态结果。'],
 assertRaisesRegex:['with','在指定代码块内捕获并核验预期异常。'],
};
export const dataFollowups=Object.fromEntries(Object.entries(groups).map(([id,[chapter,lessons]])=>[id,[[chapter,lessons.map(([title,goal,text,code,output,terms,practice,repair,transfer,source])=>{
 const [keyword,second]=terms.split(' ');
 const [firstNote,secondNote,...quiz]=checks[keyword];
 return t(source||sources[id], title, goal, text, code, output,
 [[keyword,firstNote],[second,secondNote],thirdTerms[keyword]],quiz,
 practice,repair,transfer);
})]]]));
