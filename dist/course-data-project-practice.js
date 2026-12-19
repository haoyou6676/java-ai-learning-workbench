import {textbookTopic as lesson} from './course-authoring.js';

export const dataProjectPractice = {
 mongodb: [['日期报表的分组边界', [lesson(
  ['MongoDB · $dateTrunc','https://www.mongodb.com/docs/manual/reference/operator/aggregation/dateTrunc/'],
  '按指定时区生成每日统计',
  '把三个带时刻的事件归入正确的本地日期，检查午夜前后的数据。',
  [
   '记录用统一时间保存，报表展示时再约定时区。同一个时刻可能在 UTC 属于前一天，在上海已经是新的一天。',
   '$dateTrunc 能从指定时区找到一天的开始。例题把 UTC 的 15:59 和 16:01 分别归到上海的 9 日与 10 日，最后再让 $dateToString 按同一时区显示日期。',
   '验收用跨午夜的输入。报表如果把日期分组和显示各用一套时区，名称和统计范围就可能对不上。',
  ],
  'const lab = db.getSiblingDB("xingkong_training");\nconst rows = lab.getCollection("daily_" + new ObjectId().toHexString());\ntry {\n  rows.insertMany([\n    {at: new Date("2026-05-09T15:59:00Z")},\n    {at: new Date("2026-05-09T16:01:00Z")},\n    {at: new Date("2026-05-10T00:30:00Z")}\n  ]);\n  const zone = "Asia/Shanghai";\n  rows.aggregate([\n    {$group: {_id: {$dateTrunc: {date: "$at", unit: "day", timezone: zone}}, count: {$sum: 1}}},\n    {$sort: {_id: 1}},\n    {$project: {_id: 0, day: {$dateToString: {date: "$_id", format: "%Y-%m-%d", timezone: zone}}, count: 1}}\n  ]).forEach(row => print(row.day + " " + row.count));\n} finally { rows.drop(); }',
  '2026-05-09 1\n2026-05-10 2',
  [['$dateTrunc','按指定单位和时区取区间起点。'],['timezone','说明按哪里的时间定义每天。'],['$dateToString','把分组起点格式化成可读日期。']],
  ['两条记录的 UTC 日期一样，为什么在上海可能分到不同日期？','它们跨过了上海的午夜','MongoDB 会随机分组','日期字段只支持本地时间','日期归属由实际报表时区决定。'],
  ['将报表时区换成 UTC，核对两天的数量对调。','"Asia/Shanghai"','"UTC"','2026-05-09 2\n2026-05-10 1'],
  ['修复显示时错误使用 UTC，导致分组标签比本地日期早一天的问题。','format: "%Y-%m-%d", timezone: zone','format: "%Y-%m-%d", timezone: "UTC"'],
  ['在 mongosh 用 $dateToString 确认 UTC 16:00 在上海显示为次日零点。','const lab = db.getSiblingDB("xingkong_training");\nlab.aggregate([{$documents:[{at:new Date("2026-05-09T16:00:00Z")}]},{$project:{_id:0,day:{$dateToString:{date:"$at",format:"%Y-%m-%d %H:%M",timezone:"Asia/Shanghai"}}}}]).forEach(row => print(row.day));','2026-05-10 00:00'],
 )]]],
 redis: [['事件保留与容量控制', [lesson(
  ['Redis · XTRIM','https://redis.io/docs/latest/commands/xtrim/'],
  '按保留长度清理教学事件流',
  '给独立流写入三条事件，精准保留最后两条并读取剩余编号。',
  [
   '事件流一直追加会不断占用空间。应用应决定保留多久或保留多少条，再让清理策略落实同一约定。',
   '本例用 MAXLEN = 2 精确裁剪。裁剪从最早的记录开始，先删第一条，剩下 2-0 与 3-0。',
   '裁剪会永久移除该流中的旧事件。练习只在新建的专用实例运行。正式数据在清理前，还要核对消费者需要的历史范围。',
  ],
  'set -eu\nkey=study:trim:example\ntest "$(redis-cli --raw EXISTS "$key")" = 0\ntrap \'redis-cli DEL "$key" >/dev/null\' EXIT\nredis-cli XADD "$key" 1-0 label first >/dev/null\nredis-cli XADD "$key" 2-0 label second >/dev/null\nredis-cli XADD "$key" 3-0 label third >/dev/null\nredis-cli --raw XTRIM "$key" MAXLEN = 2\nredis-cli --raw XLEN "$key"\nredis-cli --raw XRANGE "$key" - +',
  '1\n2\n2-0\nlabel\nsecond\n3-0\nlabel\nthird',
  [['XTRIM','按照容量等规则删除旧事件。'],['MAXLEN =','将此处的最大长度按精确规则应用。'],['XLEN','查看当前保留的事件条数。']],
  ['保留最近两条后，哪一条先消失？','最早的 1-0','最新的 3-0','最后读到的事件','精确裁剪从最旧的位置开始删除。'],
  ['把上限改为一条。','MAXLEN = 2','MAXLEN = 1','2\n1\n3-0\nlabel\nthird'],
  ['修复保留长度填反，导致未释放旧事件的问题。','MAXLEN = 2','MAXLEN = 3'],
  ['新建一个只含两条事件的流，精确删除旧的那条并读取剩余编号。','set -eu\nkey=study:trim:practice\ntest "$(redis-cli --raw EXISTS "$key")" = 0\ntrap \'redis-cli DEL "$key" >/dev/null\' EXIT\nredis-cli XADD "$key" 1-0 item old >/dev/null\nredis-cli XADD "$key" 2-0 item new >/dev/null\nredis-cli XTRIM "$key" MAXLEN = 1 >/dev/null\nredis-cli --raw XRANGE "$key" - +','2-0\nitem\nnew'],
 )]]],
 matplotlib: [['缺失观测在图上的表达', [lesson(
  ['Matplotlib · Masked and NaN values','https://matplotlib.org/stable/gallery/lines_bars_and_markers/masked_demo.html'],
  '用折线断点表示真正没有采到的数据',
  '保留原始时间坐标，让折线在缺失日期留下断点。',
  [
   '缺失值和观测值为零会让读者得出不同结论。缺失时把数值补成零，可能让图产生并未发生的下降。',
   '同一日期应保留横坐标，纵坐标用 NaN。Matplotlib 会在缺失值位置断开折线。若直接删除缺失的点，两边有效值会被连起来。',
   '检查有效点和缺失日是否仍一一对应。需要插补时，说明估计规则，并区分估计值与原始观测。',
  ],
  'import math\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nline, = ax.plot([1, 2, 3, 4], [2, math.nan, 0, 4], marker="o")\nprint([int(x) for x, y in zip(line.get_xdata(), line.get_ydata()) if math.isnan(y)])\nprint([int(x) for x, y in zip(line.get_xdata(), line.get_ydata()) if y == 0])\nplt.close(fig)',
  '[2]\n[3]',
  [['NaN','表示该位置没有可用数值。'],['断点','缺失处不连接两侧线段。'],['marker','让已实际记录的每个点清楚可见。']],
  ['第 2 天没有数据，第 3 天测到 0，应怎么画？','在第 2 天断开，第 3 天仍画出零值','两个都画成零','两个都直接去掉','缺失观测与有效零值需要区分。'],
  ['将第 4 天也改为缺失。','math.nan, 0, 4','math.nan, 0, math.nan','[2, 4]\n[3]'],
  ['修复把缺失值错误补零的问题。','2, math.nan, 0, 4','2, 0, 0, 4'],
  ['绘制三个时刻，第二个值缺失。读回所有有效观测。','import math\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nline, = ax.plot([1,2,3],[7,math.nan,9])\nprint([int(v) for v in line.get_ydata() if not math.isnan(v)])\nplt.close(fig)','[7, 9]'],
 )]]],
 sklearn: [['回归模型的误差', [lesson(
  ['scikit-learn · Regression metrics','https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics'],
  '在平均误差相近时找出更大的个别偏差',
  '对同一组预测比较 MAE 与 RMSE，说明不同指标强调的错误。',
  [
   'MAE 对每个误差取绝对值再平均。它与原量值单位相同，容易解释每条预测大致偏了多少。',
   'RMSE 先平方再平均，最后开方。较大的单条偏差影响更重。例题两份预测的 MAE 一样，但集中在一项的大误差会有更高的 RMSE。',
   '先根据实际用途选指标。用于预算或备货时，还应逐项输出最大的偏差，了解错误是否集中在某类记录。',
  ],
  'from sklearn.metrics import mean_absolute_error, mean_squared_error\ntruth = [10, 10, 10, 10]\nfor predicted in ([12, 12, 12, 12], [10, 10, 10, 18]):\n    mae = mean_absolute_error(truth, predicted)\n    rmse = mean_squared_error(truth, predicted) ** 0.5\n    print(f"{mae:.1f} {rmse:.1f}")',
  '2.0 2.0\n2.0 4.0',
  [['MAE','绝对误差的平均。'],['MSE','误差平方的平均。'],['RMSE','均方误差的平方根。']],
  ['总绝对误差相同，哪种情况通常得到更高 RMSE？','误差集中在一两条记录','误差均匀分布','预测与实际全部相等','平方会放大较大的误差。'],
  ['把第二份预测最后一项改成 14。','10, 10, 10, 18','10, 10, 10, 14','2.0 2.0\n1.0 2.0'],
  ['修复直接以 MSE 的数值冒充 RMSE 的问题。',' ** 0.5',''],
  ['核对真实值 1、3 与预测 1、7 的两个指标。','from sklearn.metrics import mean_absolute_error, mean_squared_error\ntruth, prediction = [1,3], [1,7]\nprint(f"{mean_absolute_error(truth,prediction):.1f} {mean_squared_error(truth,prediction)**0.5:.1f}")','2.0 2.8'],
 )]]],
 pytorch: [['离散编号与词向量', [lesson(
  ['PyTorch · Embedding','https://docs.pytorch.org/docs/stable/generated/torch.nn.Embedding.html'],
  '用嵌入层把编号变成可学习的向量',
  '给三个编号明确分配向量，观察重复编号查到同一行。',
  [
   '词、标签等类别常先换成编号。编号是查询位置，用 2 代表某个类别不意味着这个类别是 1 的两倍。',
   'Embedding 根据编号从权重表取出一行。例题只关注查表形状，手动设定三行权重，再输入两个相同编号和一个不同编号。',
   '每个有效编号须处于约定范围。实际训练会更新嵌入权重，仍需固定训练与推理使用的编号字典。',
  ],
  'import torch\nfrom torch import nn\nvectors = nn.Embedding(3, 2)\nwith torch.no_grad():\n    vectors.weight.copy_(torch.tensor([[0., 0.], [1., 2.], [3., 4.]]))\nresult = vectors(torch.tensor([2, 1, 2], dtype=torch.long))\nprint(tuple(result.shape))\nprint(result.tolist())',
  '(3, 2)\n[[3.0, 4.0], [1.0, 2.0], [3.0, 4.0]]',
  [['Embedding','按编号从二维权重表中选行。'],['num_embeddings','可用的编号总数。'],['embedding_dim','每个编号对应的向量长度。']],
  ['编号 2 连续出现两次时会有两份可独立训练的向量吗？','不会，都取权重表的同一行','会，每出现一次就新建一行','会，第二行自动清零','同一个编号共享参数。'],
  ['把中间编号换成 0。','[2, 1, 2]','[2, 0, 2]','(3, 2)\n[[3.0, 4.0], [0.0, 0.0], [3.0, 4.0]]'],
  ['修复输入编号误被当作小数的问题。','dtype=torch.long','dtype=torch.float32'],
  ['用四个编号与每项三维的嵌入表，核对两项查表的结果形状。','import torch\nlayer = torch.nn.Embedding(4, 3)\nprint(tuple(layer(torch.tensor([0,3])).shape))','(2, 3)'],
 )]]],
};

const trim = dataProjectPractice.redis[0][1][0];
trim.sourceFile = 'lesson.sh';
trim.lab.steps[0] = '在专用的 Redis 实例环境保存为 lesson.sh，再运行 bash lesson.sh，核对裁剪数、长度和剩余编号。';
