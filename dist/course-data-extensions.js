import {textbookTopic as lesson} from './course-authoring.js';
const source=(title,url)=>[title,url];
const numpy=source('NumPy · 索引与数组组合','https://numpy.org/doc/stable/user/basics.indexing.html');
const numpyJoin=source('NumPy · concatenate','https://numpy.org/doc/stable/reference/generated/numpy.concatenate.html');
const pandas=source('Pandas · 合并与关联','https://pandas.pydata.org/docs/user_guide/merging.html');
const pandasWide=source('Pandas · 长宽表转换','https://pandas.pydata.org/docs/user_guide/reshaping.html');
const plots=source('Matplotlib · 图例指南','https://matplotlib.org/stable/users/explain/axes/legend_guide.html');
const plotSave=source('Matplotlib · savefig','https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html');
const cv=source('scikit-learn · 交叉验证','https://scikit-learn.org/stable/modules/cross_validation.html');
const metrics=source('scikit-learn · 模型评估','https://scikit-learn.org/stable/modules/model_evaluation.html');
const batch=source('PyTorch · 数据与批次','https://docs.pytorch.org/tutorials/beginner/basics/data_tutorial.html');
const state=source('PyTorch · 保存和载入模型','https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html');
const L=lesson;

export const dataExtensions = {
 numpy: [
  ['索引重排与分组取样', [
   L(numpy,'用整数下标重新组织样本','按指定顺序选行，并核对重复下标的结果。',[
    '整数数组可以保存要读取的行号，返回行的顺序与下标的排列一致。同一个下标写两次，就会读取同一行两次。',
    '例题用三行记录模拟三位同学，索引 [2, 0, 2] 会先取第三行、再取第一行、最后再次取第三行。',
    '高级索引会产生一份新数组，适合按名单重新排序。它与连续切片的视图行为不同，修改选出的数组不会改动原数组。'
   ],`import numpy as np
scores = np.array([[10, 1], [20, 2], [30, 3]])
order = np.array([2, 0, 2])
picked = scores[order]
print(picked[:, 0].tolist())`,'[30, 10, 30]',
   [['order','要读取的行号。'],['scores[order]','按顺序读取指定行。'],['[:, 0]','取每行的第一列。']],
   ['重复下标会发生什么？','结果中也会重复对应行','数组自动去重','只复制列名','整型下标数组是一份取行清单，会按顺序执行每一次选择。下标 [2, 2, 0] 取三行，前两行都来自原数组的第 2 号位置。是否重复取决于清单本身。'],
   ['把顺序改为先第二行再第一行。','[2, 0, 2]','[1, 0]','[20, 10]'],
   ['修正误把第二列当作第一列输出的问题。','picked[:, 0]','picked[:, 1]'],
   ['从分数 70、80、90 中按顺序取第三和第二项，输出清单。',`import numpy as np
scores = np.array([70, 80, 90])
print(scores[np.array([2, 1])].tolist())`,'[90, 80]']),
   L(numpy,'避免重复下标少加一次','比较切片式增量和逐次累加。',[
    '有重复下标的更新要先统一计数语义。给第零组加两次、第二区加一次，应得到 2、0、1。',
    'a[ids] += 1 会先取值到临时数组，再写回各位置。重复下标可能覆盖同一位置，无法保证把每个事件都加上。',
    'np.add.at 会逐次把增量写回。它适用于按事件累加，换成很大量数据时可根据分组形式考虑 bincount。'
   ],`import numpy as np
counts = np.zeros(3, dtype=int)
np.add.at(counts, [0, 0, 2], 1)
print(counts.tolist())`,'[2, 0, 1]',
   [['np.zeros','创建从零开始的计数。'],['np.add.at','每个下标都执行一次加法。'],['dtype','指定结果保存为整数。']],
   ['下标 0 出现两次时计数多少？','2','0','1','每个索引对应一次增量。'],
   ['将两次事件都放入分组 1。','[0, 0, 2]','[1, 1, 2]','[0, 2, 1]'],
   ['修复计数一次加了 2 的问题。',', 1)',', 2)'],
   ['统计 0、2、2、2 四条分组事件，输出每组计数。',`import numpy as np
counts = np.zeros(3, dtype=int)
np.add.at(counts, [0, 2, 2, 2], 1)
print(counts.tolist())`,'[1, 0, 3]']),
  ]],
  ['组合批次与结果核验', [
   L(numpyJoin,'确认轴之后再拼接两批记录','沿行方向合并两批同列数据。',[
    '两批样本的列有相同含义时，沿第零轴拼接，得到更多行。两批列数不相等时，先修正数据结构再合并。',
    '例题把同一天的两批时长和任务数合并，再分别统计每一列的总量。拼接前后两列的意义一致。',
    '同形状的数组需要保留来源时，可用 stack 增加一条表示批次的轴。先看结果形状，再选择统计在哪一轴发生。'
   ],`import numpy as np
morning = np.array([[10, 1], [20, 2]])
evening = np.array([[15, 3], [30, 4]])
joined = np.concatenate([morning, evening], axis=0)
print(joined.shape)
print(joined.sum(axis=0).tolist())`,'(4, 2)\n[75, 10]',
   [['concatenate','沿已有轴连接。'],['axis=0','增加样本行。'],['sum','沿指定轴合计。']],
   ['沿已有行方向合并两批数据后会增加什么？','样本行数','数据的轴数','每批的列数','轴保持原样，行数相加。'],
   ['把晚间第一条时长调整到 25。','[15, 3]','[25, 3]','(4, 2)\n[85, 10]'],
   ['修复把两批数据横着拼起来的问题。','evening], axis=0','evening], axis=1'],
   ['合并两批一维分数 [80,90] 和 [70,60]，打印长度和最低分。',`import numpy as np
joined = np.concatenate([np.array([80,90]), np.array([70,60])])
print(len(joined))
print(joined.min())`,'4\n60']),
  ]],
 ],
 pandas: [
  ['跨表核对与整表重塑', [
   L(pandas,'用合并状态发现漏匹配','找出活动记录里没有报名信息的人。',[
    '关联之前先明确哪张表要完整保留。例题以参加记录为左表，左连接让未找到报名信息的人仍出现在结果里。',
    'indicator=True 增加来源列。筛出 left_only 就能逐条检查漏配，而不必靠合并前后数量碰运气。',
    '报名表按学号只有一行时，可加 validate="many_to_one"。右表误录重复学号会尽早报错，防止汇总数据被合并放大。'
   ],`import pandas as pd
visits = pd.DataFrame({"id": [1, 3, 1], "minutes": [20, 15, 10]})
roster = pd.DataFrame({"id": [1, 2], "name": ["A", "B"]})
joined = visits.merge(roster, on="id", how="left", indicator=True, validate="many_to_one")
print(joined.loc[joined["_merge"].eq("left_only"), "id"].tolist())`,'[3]',
   [['merge','按键关联两张表。'],['indicator','标记每行来自哪边。'],['validate','检查关联所需的基数。']],
   ['找未匹配的左表记录应该看哪种标记？','left_only','both','right_only','左连接保留缺失配对的左表行。'],
   ['让编号 2 来参加活动，观察无人漏配。','[1, 3, 1]','[1, 2, 1]','[]'],
   ['修复只保留双方都有记录的连接方式。','how="left"','how="inner"'],
   ['左表提供编号 4、7；右表只提供 7。用 indicator 找出缺少匹配的编号。',`import pandas as pd
a = pd.DataFrame({"id": [4, 7]})
b = pd.DataFrame({"id": [7], "value": [3]})
result = a.merge(b, on="id", how="left", indicator=True)
print(result.loc[result["_merge"] == "left_only", "id"].tolist())`,'[4]']),
   L(pandasWide,'把每周列转换为明细记录','把周次数值化成可以按周分组的长表。',[
    '宽表把不同周放在分开的列里，便于人工并排比较。做跨周统计时，可转换成长表，每行表示一人一周。',
    'melt 的 id_vars 是要保留的身份列，value_vars 是要拆成多行的数据列。输出两列分别指明来自哪周、这周的数值。',
    '检查转换后的总行数，应等于原始人数乘周数。空值会随行保留，需要在汇总前明确它代表缺报还是零。'
   ],`import pandas as pd
wide = pd.DataFrame({"name": ["A", "B"], "week1": [10, 20], "week2": [30, 40]})
long = wide.melt(id_vars="name", value_vars=["week1", "week2"], var_name="week", value_name="minutes")
print(len(long))
print(long.groupby("week")["minutes"].sum().tolist())`,'4\n[30, 70]',
   [['melt','把选定的列拆成行。'],['id_vars','每条记录保留的身份字段。'],['value_name','数值列的新名称。']],
   ['两人分别有两周的数值，转换后为几行？','4','2','8','每人有两个周记录。'],
   ['把 B 第二周的数据调整为 50。','[30, 40]','[30, 50]','4\n[30, 80]'],
   ['修复漏掉第二周的长表转换。','["week1", "week2"]','["week1"]'],
   ['把同一座城市早、晚的读数 12、18 转成长表，然后输出数值列的列表。',`import pandas as pd
wide = pd.DataFrame({"city": ["A"], "morning": [12], "evening": [18]})
long = wide.melt(id_vars="city", var_name="time", value_name="value")
print(long["value"].tolist())`,'[12, 18]']),
  ]],
  ['报表中的缺组与验收', [
   L(pandas,'补齐缺报月份的行','按约定月份对齐合计，并为未出现月份填零。',[
    '按月分组只能得到确实出现过的月份。提供固定月份表后，reindex 会补上未出现的索引。',
    '例题约定没有提交记录就记为零，适合统计次数或活动总时长。如果原始数据缺失代表未知，就应保留空值并报告。',
    '月份的排序和取值类型要先统一。这里使用简单月号列表，避免把文字 2 月和整数 2 当成两个分组。'
   ],`import pandas as pd
records = pd.DataFrame({"month": [1, 1, 3], "minutes": [20, 10, 15]})
observed = records.groupby("month")["minutes"].sum()
complete = observed.reindex([1, 2, 3], fill_value=0)
print(complete.tolist())`,'[30, 0, 15]',
   [['groupby','按月合计现有记录。'],['reindex','按照给定索引重新对齐。'],['fill_value','为新补上的位置指定值。']],
   ['原记录里完全没有第 2 月时会怎样？','补上这一月并填 0','删除第一月','把 3 月的值借给它','reindex 用显式月份表补位置。'],
   ['把报表覆盖范围扩展到第 4 月。','[1, 2, 3]','[1, 2, 3, 4]','[30, 0, 15, 0]'],
   ['修复输出漏报月份的问题。','print(complete.tolist())','print(observed.tolist())'],
   ['用周次 1、3 与总次数 2、5 制作四周清单，输出零补位结果。',`import pandas as pd
observed = pd.Series([2, 5], index=[1, 3])
print(observed.reindex([1, 2, 3, 4], fill_value=0).tolist())`,'[2, 0, 5, 0]']),
  ]],
 ],
 matplotlib: [
  ['图例、标注与稳定导出', [
   L(plots,'让颜色和标记都能区分曲线','给两条折线分别设置数据标签和可识别标记。',[
    '每条折线先写自己的 label，再用 legend 显示数据含义。这样图右上角的标签会和真实绘图对象对应。',
    '仅靠颜色时，打印或辨色困难会让两条线难以区分。例题同时使用不同线型与标记，读者还能通过圆点和方块辨认。',
    '想确认图例是否出齐，可以读取每条线上的标签进行核对，再打开图片看不同线型是否能被认出来。'
   ],`import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.plot([1, 2, 3], [2, 4, 6], "-o", label="Group A")
ax.plot([1, 2, 3], [1, 3, 4], "--s", label="Group B")
ax.legend()
print(ax.get_legend_handles_labels()[1])
plt.close(fig)`,"['Group A', 'Group B']",
   [['label','给单条曲线命名。'],['legend','在图中呈现标签。'],['--s','用虚线和方形标记。']],
   ['怎样让黑白打印也容易辨认两条线？','同时用不同线型和标记','去掉全部标签','仅换一种颜色','线型和标记提供额外识别线索。'],
   ['把第二组名字改为 Group C。','Group B','Group C',"['Group A', 'Group C']"],
   ['修复第二条曲线缺少独立标签的问题。',', label="Group B"',''],
   ['用两个标签为 Reading 和 Practice 的柱图系列检查图例。输出两个标签。',`import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.bar([1, 2], [3, 4], label="Reading")
ax.bar([1, 2], [1, 2], label="Practice")
ax.legend()
print(ax.get_legend_handles_labels()[1])
plt.close(fig)`,"['Reading', 'Practice']"]),
   L(plotSave,'导出图片并核验像素尺寸','用画布英寸数与 DPI 算出 PNG 像素尺寸。',[
    '保存图片时，像素宽高由英寸尺寸乘 DPI 得到。四英寸宽、三英寸高、100 DPI 的画布输出为 400×300 像素。',
    '例题把图片存进内存缓冲区，再用 Matplotlib 读回数组读取宽高。PNG 数组的第一个维度是高度、第二个是宽度。',
    '先确定使用场景要多大的图，再设置对应尺寸。显式裁边会改变像素范围，若交付有固定要求，保存后要重新核对。'
   ],`import io
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(4, 3))
ax.plot([1, 2], [4, 5])
data = io.BytesIO()
fig.savefig(data, format="png", dpi=100)
data.seek(0)
image = plt.imread(data, format="png")
print(image.shape[1], image.shape[0])
plt.close(fig)`,'400 300',
   [['figsize','画布英寸宽高。'],['dpi','每英寸像素。'],['savefig','保存整个图。']],
   ['四英寸宽、100 DPI 的图有多宽？','400 像素','4 像素','100 像素','四乘以一百。'],
   ['把 DPI 调到 150。','dpi=100','dpi=150','600 450'],
   ['修复输出时把宽度和高度写反的问题。','image.shape[1], image.shape[0]','image.shape[0], image.shape[1]'],
   ['制作 5×2 英寸的柱图，并导出 80 DPI 的 PNG。读回图片后打印像素宽高。',`import io
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(5, 2))
ax.bar([1, 2], [3, 5])
data = io.BytesIO()
fig.savefig(data, format="png", dpi=80)
data.seek(0)
height, width = plt.imread(data, format="png").shape[:2]
print(width, height)
plt.close(fig)`,'400 160']),
  ]],
 ],
 sklearn: [
  ['按组验证与选择评价指标', [
   L(cv,'按学生分组切分样本','让同一学生的多条记录落在同一侧。',[
    '同一学生有多次记录时，一部分进训练、一部分进验证，分数会受到重复信息影响。需要按学生标识分组切分。',
    'GroupKFold 把完整分组分配给各折。代码输出每折两侧共有多少学生，正确结果应该始终为零。',
    '评估分割方式应对应真实用途。预测新学生用按人分组，预测既有学生未来的记录则需要考虑时间先后。'
   ],`from sklearn.model_selection import GroupKFold
rows = [[0], [1], [2], [3], [4], [5]]
groups = ["A", "A", "B", "B", "C", "C"]
for train, test in GroupKFold(n_splits=3).split(rows, groups=groups):
    left = {groups[i] for i in train}
    right = {groups[i] for i in test}
    print(len(left & right))`,'0\n0\n0',
   [['groups','标出每条记录所属学生。'],['GroupKFold','按完整分组切分各折。'],['&','计算两侧的共有学生。']],
   ['哪个现象表明按学生分组切分正确？','训练和验证没有同一个学生','每个分数都是 1','每组只保留一条记录','分组约束限制了记录所在一侧。'],
   ['改成两折，确认每折重叠数仍为零。','n_splits=3','n_splits=2','0\n0'],
   ['修复把共有学生误写成所有学生的问题。','len(left & right)','len(left | right)'],
   ['把四条记录按 X、X、Y、Y 两组分成两折，然后打印每折两个集合是否互斥。',`from sklearn.model_selection import GroupKFold
records = [[1], [2], [3], [4]]
group = ["X", "X", "Y", "Y"]
for train, test in GroupKFold(n_splits=2).split(records, groups=group):
    print({group[i] for i in train}.isdisjoint(group[i] for i in test))`,'True\nTrue']),
   L(metrics,'在同一份样本里对照准确率与召回率','识别多数类预测掩盖的漏报。',[
    '准确率统计所有预测中有多少正确。若绝大多数属于正常类，把所有样本判正常也能取得很高准确率。',
    '召回率关注实际为正的样本被识别了多少。例题唯一的正例漏掉，尽管九个负例全对，召回率仍为零。',
    '选指标前先明确什么是正例、错过它的代价是什么。保留样本数和混淆矩阵，便于解释小样本分数的变化。'
   ],`from sklearn.metrics import accuracy_score, recall_score
truth = [0] * 9 + [1]
pred = [0] * 10
print(f"{accuracy_score(truth, pred):.2f}")
print(f"{recall_score(truth, pred):.2f}")`,'0.90\n0.00',
   [['accuracy_score','总体对了多少。'],['recall_score','实际正例识别了多少。'],['正例','本次需要重点检测的类别。']],
   ['为什么准确率高而召回率为零？','正例全部漏报','准确率不统计负例','数据没有任何标签','这组预测只识别了九个负例。'],
   ['让最后一个样本正确判为正例。','pred = [0] * 10','pred = [0] * 9 + [1]','1.00\n1.00'],
   ['修复错用准确率函数计算召回率。','recall_score(truth, pred)','accuracy_score(truth, pred)'],
   ['真实标签 0、1、1，预测 0、1、0。分别计算准确率与召回率并输出两位小数。',`from sklearn.metrics import accuracy_score, recall_score
truth = [0, 1, 1]
pred = [0, 1, 0]
print(f"{accuracy_score(truth, pred):.2f}")
print(f"{recall_score(truth, pred):.2f}")`,'0.67\n0.50']),
  ]],
 ],
 pytorch: [
  ['批次边界与模型交付', [
   L(batch,'验证最后一批样本有没有被丢掉','统计批次大小并核对总样本数。',[
    '当样本数不能整除 batch_size 时，默认保留最后不足一批的样本。本例五条数据分成 2、2、1 三批。',
    '如果开启 drop_last，最后短批次会被丢掉。需要固定批次大小的训练可能用到它，验证集通常要保留每条样本。',
    '计算整个数据集平均损失时按样本数加权，较短的一批不应和满批次贡献相同权重。先统计真实处理的总数。'
   ],`import torch
from torch.utils.data import DataLoader
values = torch.arange(5)
loader = DataLoader(values, batch_size=2, shuffle=False)
sizes = [len(batch) for batch in loader]
print(sizes)
print(sum(sizes))`,'[2, 2, 1]\n5',
   [['DataLoader','把数据划分成批。'],['batch_size','每个满批次的大小。'],['drop_last','控制是否丢掉最后的短批次。']],
   ['默认情况下，五条数据以 2 为批量会读取几条？','5','4','2','最后一批一条也会读到。'],
   ['把批量改为 3。','batch_size=2','batch_size=3','[3, 2]\n5'],
   ['修复开关导致少处理一条样本的问题。','shuffle=False','shuffle=False, drop_last=True'],
   ['将七条数据按批量 3 读取，打印各批次的大小及其合计。',`import torch
from torch.utils.data import DataLoader
sizes = [len(x) for x in DataLoader(torch.arange(7), batch_size=3)]
print(sizes)
print(sum(sizes))`,'[3, 3, 1]\n7']),
   L(state,'对照回载前后的推理结果','确认训练参数可以还原到同结构模型中。',[
    '用 state_dict 保存权重，再对相同结构的模型调用 load_state_dict。载入以后用固定输入对照原模型。',
    '例题预先设置线性层参数，使结果可以手算。重新创建模型时初值不同，载入参数后才应得到与原模型一样的结果。',
    '只用自己生成或来源可信的权重。真正交付时还要记录特征顺序和模型结构，才能在另一个程序里得到同样的预测。'
   ],`import io
import torch
model = torch.nn.Linear(1, 1)
with torch.no_grad():
    model.weight.fill_(2)
    model.bias.fill_(1)
sample = torch.tensor([[3.0]])
buffer = io.BytesIO()
torch.save(model.state_dict(), buffer)
buffer.seek(0)
copy = torch.nn.Linear(1, 1)
copy.load_state_dict(torch.load(buffer, weights_only=True))
with torch.no_grad():
    print(int(model(sample).item()), int(copy(sample).item()))`,'7 7',
   [['state_dict','记录模型参数。'],['load_state_dict','把参数载入现有结构。'],['weights_only','使用受限的权重载入模式。']],
   ['怎样检查模型已正确恢复？','在相同固定输入上对照输出','只检查文件名字','只查看文件写入时间','用同一模型结构、相同预处理和固定输入，在评估模式下比较恢复前后的输出。文件存在只能说明有文件，输出一致才检验到这条预测路径。随机行为或输入不一致会干扰比较。'],
   ['让输入改为 4，核对两个结果均为 9。','[[3.0]]','[[4.0]]','9 9'],
   ['修复权重回载后又归零的问题。','    print(int(model(sample).item()), int(copy(sample).item()))','    copy.weight.zero_()\n    copy.bias.zero_()\n    print(int(model(sample).item()), int(copy(sample).item()))'],
   ['把一个参数为 3、偏差为 2 的线性层权重复制到新层，检查输入 2 时结果为 8。',`import torch
layer = torch.nn.Linear(1, 1)
with torch.no_grad():
    layer.weight.fill_(3)
    layer.bias.fill_(2)
copy = torch.nn.Linear(1, 1)
copy.load_state_dict(layer.state_dict())
print(int(copy(torch.tensor([[2.0]])).item()))`,'8']),
  ]],
 ],
};
