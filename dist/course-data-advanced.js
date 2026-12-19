import {textbookTopic as t} from './course-authoring.js';

export const dataAdvanced = {
 mongodb: [['按业务条件约束数据',[
  t(['MongoDB · Partial Indexes','https://www.mongodb.com/docs/manual/core/index-partial/'],
   '只要求有效记录的编号唯一','用部分唯一索引保留历史记录，同时拒绝重复的有效编号。',[
    '报名记录可以分为有效和已取消。允许重复使用已取消记录的编号时，只需要对有效记录执行唯一约束。',
    'partialFilterExpression 决定哪些文档进入索引。例题插入一条已取消记录和一条有效记录，两者可以同名。再提交一条同名有效记录时应被拒绝。',
    '查询能用这个索引的前提是查询条件包含相应范围。例题在独立练习实例运行，只清理自己创建的集合。'
   ],'const lab = db.getSiblingDB("xingkong_training");\nconst rows = lab.getCollection("partial_" + new ObjectId().toHexString());\ntry {\n  rows.createIndex({code:1}, {unique:true, partialFilterExpression:{active:true}});\n  rows.insertMany([{code:"A",active:false},{code:"A",active:true}]);\n  try {\n    rows.insertOne({code:"A",active:true});\n    print("inserted");\n  } catch (error) {\n    if (error.code !== 11000) throw error;\n    print("duplicate");\n  }\n  print(rows.countDocuments({code:"A"}));\n} finally { rows.drop(); }','duplicate\n2',
   [['partialFilterExpression','限定进索引的文档。'],['unique','对进索引的键执行唯一约束。'],['11000','MongoDB 重复键错误码。']],
   ['能同时保留同编号的已取消记录与有效记录吗？','可以，只有有效记录参与这个唯一索引','不能，两条都参与索引','必须先删除取消的数据','约束范围由部分索引的筛选条件决定。'],
   ['让第三条记录也处于停用状态。','rows.insertOne({code:"A",active:true})','rows.insertOne({code:"A",active:false})','inserted\n3'],
   ['修复忘了施加唯一约束导致重复有效编号被接受。','unique:true','unique:false'],
   ['只允许在架商品的同一 SKU 出现一次，验证两条下架记录能共存。','const lab = db.getSiblingDB("xingkong_training");\nconst stock = lab.getCollection("partial_" + new ObjectId().toHexString());\ntry {\n  stock.createIndex({sku:1}, {unique:true,partialFilterExpression:{available:true}});\n  stock.insertMany([{sku:"P",available:false},{sku:"P",available:false}]);\n  print(stock.countDocuments({sku:"P",available:false}));\n} finally { stock.drop(); }','2']),
 ]]],
 redis: [['批量发命令与执行边界',[
  t(['Redis · Pipelining','https://redis.io/docs/latest/develop/using-commands/pipelining/'],
   '发送一批命令并按顺序核对回应','用同一连接提交若干命令，理解往返成本与结果边界。',[
    '数个相互独立的命令可以经同一连接连续发送，随后按发送顺序读取结果。流水线的实际收益通常来自节省等待每次网络往返的时间。',
    '例题用 redis-cli --pipe 把两条命令连续发送。先设为 0，再增加 3。批量发送成功后，用普通 GET 读回最终值。',
    '批量发送本身没有事务隔离。若业务要求一组操作按明确事务规则处理，要另外选择合适机制。实验只访问专用 Redis 实例。'
   ],'set -eu\nprintf "%s\\r\\n" "SET study:pipeline:count 0" "INCRBY study:pipeline:count 3" | redis-cli --pipe >/dev/null\nredis-cli --raw GET study:pipeline:count\nredis-cli DEL study:pipeline:count >/dev/null','3',
   [['流水线','连续发命令再按顺序收回应。'],['INCRBY','给整数键增加指定数值。'],['--pipe','以批量方式发送输入的 Redis 命令。']],
   ['流水线能保证别的客户端不会在中间写入吗？','不能，它主要减少等待网络的次数','能，它等同事务','能，它会锁住所有相关键','发送方式和并发执行规则需要分别考虑。'],
   ['将增加值改成 6。','count 3','count 6','6'],
   ['修复把归零命令放到增加之后的问题。','"SET study:pipeline:count 0" "INCRBY study:pipeline:count 3"','"INCRBY study:pipeline:count 3" "SET study:pipeline:count 0"'],
   ['流水线写入两项值，再用 MGET 按顺序核对。','set -eu\nprintf "%s\\r\\n" "SET study:pipeline:one read" "SET study:pipeline:two code" | redis-cli --pipe >/dev/null\nredis-cli --raw MGET study:pipeline:one study:pipeline:two\nredis-cli DEL study:pipeline:one study:pipeline:two >/dev/null','read\ncode']),
 ]]],
 matplotlib: [['展示范围与缺失项',[
  t(['Matplotlib · fill_between','https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.fill_between.html'],
   '给趋势线加上明确的上下界','用带状区域表示观察范围，并核对支撑这条带的数据。',[
    '一条折线只显示中心值。上下界来自已知规则时，可以用半透明区域表达报告里的范围，帮助读者看到波动。',
    'fill_between 接收横坐标和上下两条边界。所有数组按相同位置对齐。例题把三天的范围与中心画在一张图上，并打印每一天间距。',
    '图例应说明带表示什么。这里是观测范围，不能直接称为置信区间。核对边界是否颠倒，以及单位是否一致。'
   ],'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\ndays = [1, 2, 3]\nlow = [2, 4, 5]\nhigh = [4, 8, 7]\nax.plot(days, [(a+b)/2 for a,b in zip(low, high)], label="midpoint")\nax.fill_between(days, low, high, alpha=0.25, label="range")\nax.legend()\nprint([b-a for a,b in zip(low, high)])\nprint(len(ax.collections), ax.get_legend().get_texts()[1].get_text())\nplt.close(fig)','[2, 4, 2]\n1 range',
   [['fill_between','给两条边界曲线之间填色。'],['alpha','设定填色透明度。'],['范围','已确定的单点下限到上限。']],
   ['只有最低和最高观测值时，带应叫什么？','观测范围','95% 置信区间','测试集平均值','上下界含义来自计算方式。'],
   ['把第二天的上界改为 9。','[4, 8, 7]','[4, 9, 7]','[2, 5, 2]\n1 range'],
   ['修复只添加了中心线却漏画范围的问题。','ax.fill_between(days, low, high, alpha=0.25, label="range")','ax.plot(days, low, label="range")'],
   ['画两天的上下界，并核对图中确实有填色区域。','import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.fill_between([1,2],[0,2],[2,6])\nprint(len(ax.collections))\nplt.close(fig)','1']),
 ]]],
 sklearn: [['压缩特征后再评估',[
  t(['scikit-learn · PCA','https://scikit-learn.org/stable/modules/decomposition.html#principal-component-analysis-pca'],
   '将高度相关的两列压缩到一列','从训练数据拟合 PCA，核对新数据的形状与保留比例。',[
    '两列记录总按固定比例变化时，可能重复表达了同一种变化。PCA 会寻找样本变化最大的方向，并把数据投影过去。',
    '例题中的点排成一条线，因此一个主成分就能保留全部变化。只用训练数据确定方向，随后用 transform 处理新样本。',
    '遇到单位或量级差很多的列，应先决定是否标准化，并和 PCA 一起放入训练流程。压缩是否有价值还需要模型评估。'
   ],'from sklearn.decomposition import PCA\ntrain = [[0,0],[1,2],[2,4],[3,6]]\nnew = [[4,8],[5,10]]\nmodel = PCA(n_components=1).fit(train)\nprint(model.transform(new).shape)\nprint(f"{sum(model.explained_variance_ratio_):.2f}")','(2, 1)\n1.00',
   [['PCA','用主成分表达样本的主要变化。'],['n_components','决定输出列数。'],['explained_variance_ratio_','记录各成分保留的变化比例。']],
   ['为什么应先拟合训练集再转换测试集？','保持测试数据独立，且使用同一个方向','测试必须有更多特征','主成分只能转换一个样本','评估数据不参与规则学习。'],
   ['加入第三个待转换的样本。','[[4,8],[5,10]]','[[4,8],[5,10],[6,12]]','(3, 1)\n1.00'],
   ['修复输出维度没有降到一列。','n_components=1','n_components=2'],
   ['拟合这个共线数据，验证投影后还保留三行，但只有一列。','from sklearn.decomposition import PCA\nx = [[0,0],[2,1],[4,2]]\nprint(PCA(n_components=1).fit_transform(x).shape)','(3, 1)']),
 ]]],
 pytorch: [['掌控每轮训练的步长',[
  t(['PyTorch · StepLR','https://docs.pytorch.org/docs/stable/generated/torch.optim.lr_scheduler.StepLR.html'],
   '逐轮核对学习率有没有按计划变化','让调度器在每轮训练末尾更新学习率，区分初始值与下一轮的值。',[
    '学习率控制一次更新迈多大的步。试验中可以让它在若干轮之后降低，观察后续训练是否更稳定。',
    'StepLR 每过 step_size 轮把当前学习率乘 gamma。例题先运行参数更新，再在轮末推进调度器，并打印每轮开始时实际使用的学习率。',
    '首先确保训练流程正确。调度器不会替你选择合理曲线，记录设置和每轮数值才能复核。'
   ],'import torch\nparam = torch.nn.Parameter(torch.tensor([1.0]))\noptimizer = torch.optim.SGD([param], lr=0.1)\nstepper = torch.optim.lr_scheduler.StepLR(optimizer, step_size=2, gamma=0.5)\nfor _ in range(4):\n    print(f"{optimizer.param_groups[0][\'lr\']:.3f}")\n    optimizer.zero_grad()\n    (param.square().sum()).backward()\n    optimizer.step()\n    stepper.step()','0.100\n0.100\n0.050\n0.050',
   [['StepLR','每隔指定轮数按比例调整学习率。'],['step_size','触发下降前经过的轮数。'],['gamma','学习率缩放比例。']],
   ['每轮调用一次 stepper.step()，step_size=2 时首轮结束会降低吗？','不会，第二轮结束才第一次降低','会，首轮结束立刻减半','会增加一倍','学习率下降按指定轮数推进。'],
   ['把调整间隔改成一轮。','step_size=2','step_size=1','0.100\n0.050\n0.025\n0.013'],
   ['修复从未推进调度器，导致学习率一直相同的问题。','    stepper.step()','    # 未推进调度器'],
   ['从 0.2 开始每轮乘 0.1，验证更新一次后学习率为 0.02。','import torch\nweight = torch.nn.Parameter(torch.tensor([1.0]))\nopt = torch.optim.SGD([weight], lr=0.2)\nschedule = torch.optim.lr_scheduler.StepLR(opt,1,gamma=0.1)\nweight.sum().backward()\nopt.step()\nschedule.step()\nprint(f"{opt.param_groups[0][\'lr\']:.2f}")','0.02']),
 ]]],
};
const pipeline = dataAdvanced.redis[0][1][0];
pipeline.sourceFile = 'lesson.sh';
pipeline.lab.steps[0] = '在独立练习 Redis 实例的环境中保存为 lesson.sh，再通过 Bash 运行。终端的 redis-cli 必须连接该练习实例。';
