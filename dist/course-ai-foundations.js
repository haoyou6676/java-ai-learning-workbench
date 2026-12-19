import {subject, textbookTopic} from './course-authoring.js';

const hf = ['Hugging Face · 大模型课程', 'https://huggingface.co/learn/llm-course/chapter1/1'];
const tokens = ['Hugging Face · 分词器课程', 'https://huggingface.co/learn/llm-course/chapter6/1'];
const ml = ['Google · 机器学习速成课程', 'https://developers.google.com/machine-learning/crash-course'];
const api = ['DeepSeek · API 入门', 'https://api-docs.deepseek.com/'];
const py = (source, ...args) => textbookTopic(source, ...args);

const foundation = [
  ['用样本理解模型', [
    py(ml, '规则、模型与检验样本', '用同一批标注样本比较两个分类方案。', [
      '判断一段反馈是否需要人工回复，可以写固定规则，也可以让模型通过带标签的样本学习。只要输入一样，固定规则就按你写下的条件走。',
      '一起评估的两个方案要看同一批独立样本。例题只用简单名单做基线，让你先看懂衡量办法，后面的模型可以与它对比。',
      '准确率等于猜对的个数除以样本数。若四条中有三条都是“不用回复”，全部猜不用也能拿到 75%，所以还要单看漏判的反馈。'
    ],'truth = [1, 0, 0, 0]\npredicted = [0, 0, 0, 0]\nhits = sum(a == b for a, b in zip(truth, predicted))\nprint(hits / len(truth))','0.75',
    [['基线','最简单的可复现对照。'],['标签','样本的人工参考答案。'],['准确率','预测正确数除以总数。']],
    ['样本比例偏斜时全猜多数类有什么风险？','漏掉少数类','准确率不会显示','预测一定全错','总分较高时也可能漏掉全部关键样本。'],
    ['修正第一条预测，观察准确率。','predicted = [0, 0, 0, 0]','predicted = [1, 0, 0, 0]','1.0'],
    ['修复用错分母导致准确率超过 1 的错误。','len(truth)','len(truth) - 2'],
    ['检查五条预测：[1,0,1,0,0] 对 [1,1,0,0,0]。输出准确率和漏掉的正样本数，各占一行。','truth = [1, 0, 1, 0, 0]\npredicted = [1, 1, 0, 0, 0]\nprint(sum(a == b for a, b in zip(truth, predicted)) / len(truth))\nprint(sum(a == 1 and b == 0 for a, b in zip(truth, predicted)))','0.6\n1']),
    py(ml, '训练数据和检验数据为什么分开', '通过样本 ID 发现训练集和测试集混用的问题。', [
      '训练集用来学习规律，验证集用来选方案，测试集用于最后核对。反复用测试结果选方案，相当于提前看过试卷。',
      '例题检查两个列表是否有重叠。只检查编号还不够，同一用户或同一段文本有时会复制成多个编号，需要按来源或分组再检查一次。',
      '处理发生在不同日期的数据时，可以按时间顺序切分，早期训练，晚期检验。需要从数据算出来的标准化参数也只用训练集拟合。'
    ],'train = {"A", "B", "C"}\ntest = {"C", "D"}\nprint(",".join(sorted(train & test)) or "clean")','C',
    [['训练集','参与参数学习的样本。'],['测试集','最终用于检验的新样本。'],['数据泄漏','训练环节提前获得了测试信息。']],
    ['应该用哪一部分拟合归一化参数？','训练集','全部样本','测试集','拟合预处理也是训练的一部分。'],
    ['把测试记录 C 换成 E，核对交集。','test = {"C", "D"}','test = {"E", "D"}','clean'],
    ['修复把并集误当重叠的错误。','train & test','train | test'],
    ['检查训练来源 u1、u2 与验证来源 u3、u1 是否重叠，输出泄漏的来源编号。','train_users = {"u1", "u2"}\nvalidation_users = {"u3", "u1"}\nprint(",".join(sorted(train_users.intersection(validation_users))))','u1']),
    py(ml, '让程序从标签样本学出分类阈值', '用训练样本选出分界线，再预测一条没见过的记录。', [
      '一个只看提交时长的模型可以用阈值来分类。比阈值大或相等就提醒，较短就不提醒。本例让程序从若干候选里选训练错误最少的阈值。',
      '每个样本由时长和标签组成，逐个候选阈值统计错了几条。用 min 选出错误数最少的候选；如果并列，本例再选较小的阈值，保证规则可复现。',
      '阈值选好之后才看新样本 5。它刚好处在分界线上，因此被标为需要提醒。这个单输入模型只能反映训练样本所表达的规则。'
    ],'train = [(2, False), (4, False), (6, True), (8, True)]\ncandidates = [3, 5, 7]\n\ndef errors(limit):\n    return sum((minutes >= limit) != label for minutes, label in train)\n\nlimit = min(candidates, key=lambda value: (errors(value), value))\nprint(limit)\nprint(5 >= limit)','5\nTrue',
    [['特征','模型做判断时收到的输入，本例是时长。'],['训练目标','用可量化的规则比较不同候选分界线。'],['阈值','把连续数值分成不同类别的临界值。']],
    ['训练后用哪个样本检验表现？','没参与选阈值的新样本','只看用于选阈值的样本','先告诉模型新样本标签再预测','独立样本才能检验是否能迁移到新输入。'],
    ['用候选 7、6、3 重新训练，观察同一个新样本怎样被分类。','candidates = [3, 5, 7]','candidates = [7, 6, 3]','6\nFalse'],
    ['修复选中错误最多的阈值，而非最少的错误。','limit = min(','limit = max('],
    ['用训练对 (1,假)、(3,假)、(5,真)、(7,真) 在 2、4、6 中选阈值，输出阈值和 3、4 各自的预测。','train = [(1, False), (3, False), (5, True), (7, True)]\ncandidates = [2, 4, 6]\nlimit = min(candidates, key=lambda candidate: sum((value >= candidate) != label for value, label in train))\nprint(limit)\nfor value in [3, 4]:\n    print(value >= limit)','4\nFalse\nTrue']),
  ]],
  ['大模型如何处理与生成文本', [
    py(tokens, '分词与上下文的长度', '用简化分词规则观察同一句话怎样变成编号。', [
      '模型先把输入拆成标记，再把每个标记转成词表编号。一个 token 可能是一个词、一个字、一个词片段，具体取决于模型的分词器。',
      '例题用空格当边界，再把已知词替换为编号。这是用于看清流程的简化分词器；真实分词结果应使用目标模型配套的分词器检查。',
      '上下文预算通常与标记数有关。需要保留的指令和证据要优先放进去，较长的材料可以分段处理并保留段落编号。'
    ],'vocab = {"AI": 1, "学习": 2}\ntext = "AI 学习 计划"\nprint([vocab.get(word, 0) for word in text.split()])','[1, 2, 0]',
    [['token','分词器产生的基本片段。'],['词表','片段与编号之间的对应表。'],['上下文','模型本次可以参考的输入。']],
    ['文字长度能直接当作所有模型的 token 数吗？','不能','每个汉字恒等于一个','每个词恒等于一个','分词规则因模型而异。'],
    ['换成“AI AI 学习”。','"AI 学习 计划"','"AI AI 学习"','[1, 1, 2]'],
    ['修复逐字符遍历带空格短语的问题。','text.split()','text'],
    ['用词表 hi=4、bye=5，提交“bye hello hi”，逐个给出编号，未知为 -1。','vocab = {"hi": 4, "bye": 5}\nfor token in "bye hello hi".split():\n    print(vocab.get(token, -1))','5\n-1\n4']),
    py(hf, '下一个标记、采样与结果变化', '区别最高分选择与随机采样，理解 Transformer 的上下文作用。', [
      'Transformer 会在当前位置利用前文，估计下一段文字可能是什么。例题直接给出三个候选分数，用来观察选择过程；真实模型的分数来自计算。',
      '总拿最高分叫贪心选择，随机采样则按概率选择。采样温度改变分布的集中程度，较随机的输出适合想点子，但真实性仍由证据检验。',
      '模型把本轮新生成的标记接回上下文，继续生成下一轮。早一步选了不同的词，后面整句话有可能随之改变。'
    ],'scores = {"复习": 0.55, "练习": 0.35, "休息": 0.10}\nprint(max(scores, key=scores.get))','复习',
    [['候选分数','用于比较下一标记的模型输出。'],['贪心选择','每一步选当前分数最高的候选。'],['采样','按概率抽取候选标记。']],
    ['提高采样温度可以核实事实吗？','不能','只要高于 1 就可以','对短文一定可以','采样控制选择，证据需要另外核查。'],
    ['把“练习”的分数改为 0.75。','0.35','0.75','练习'],
    ['修复错误选择最低分。','max(scores, key=scores.get)','min(scores, key=scores.get)'],
    ['对 rain=0.2、wind=0.5、sun=0.3 输出由高分到低分的前两项。','scores = {"rain": 0.2, "wind": 0.5, "sun": 0.3}\nprint(",".join(sorted(scores, key=scores.get, reverse=True)[:2]))','wind,sun']),
  ]],
  ['从模型输出到可验证的应用', [
    py(api, '认识 API 请求和 JSON 回复', '把请求字段与程序实际读取的回复字段分开。', [
      '聊天软件把输入发给模型服务，程序也能用 API 发请求。典型聊天请求会包含模型标识和 messages；软件界面的名称不能直接当成 API 模型名。',
      '例题离线读取一份模拟回复。先找到 choices 中的第一项，再取出其中的 message.content；实际调用前还要检查 HTTP 状态、回复结构与空结果。',
      'API 密钥属于账号凭据。实际接入时由服务端读取环境变量，示例、截图和前端页面都用虚构值。接口出错应给出可读说明。'
    ],'import json\nresponse = json.loads(\'{"choices":[{"message":{"content":"先核对来源"}}]}\')\nprint(response["choices"][0]["message"]["content"])','先核对来源',
    [['messages','按角色保存本轮请求的消息。'],['JSON','程序之间常用的结构化交换格式。'],['HTTP 状态','说明请求成功或失败的数字编码。']],
    ['输入框里填的提示词通常放在哪？','messages','HTTP 状态','服务端密钥','在这节课使用的消息式聊天接口中，用户输入进入 messages 中的用户消息。密钥验证调用者，状态码描述请求结果。换一个问题先问这个字段承载的是内容、身份还是响应状态。'],
    ['改成回复“用样例验证”。','先核对来源','用样例验证','用样例验证'],
    ['修复误把列表当字典访问的错误。','["choices"][0]','["choices"]["0"]'],
    ['处理 choices 为空的模拟回复，显示“没有回复”。','import json\nresponse = json.loads(\'{"choices":[]}\')\nchoices = response.get("choices", [])\nprint(choices[0]["message"]["content"] if choices else "没有回复")','没有回复']),
    py(hf, '资料切片与检索增强生成', '从资料中取出能支持答案的一小段文字。', [
      '检索增强生成通常先从资料取回相关片段，再把这些片段交给模型作答。索引更新通常可以换资料，模型权重无需随每份资料重训。',
      '例题用关键字查找，保留片段编号，方便读者回查。语义检索可以为文本计算向量再找相似内容，但也会漏掉资料或拿到不相关片段。',
      '切片要保留标题、出处或页码，否则拿到一句话也不知道前提是什么。找不到支撑答案的片段时，先说明缺失，再决定要补哪份材料。'
    ],'docs = {"A1": "图书室周三开放", "B1": "社团活动周五举行"}\nword = "图书室"\nprint(next((key for key, text in docs.items() if word in text), "无资料"))','A1',
    [['片段','资料中可单独检索的一段内容。'],['检索','根据问题取回候选资料。'],['向量','用于表示文本特征的一组数。']],
    ['检索结果没有支持答案的原文时怎么办？','说明资料不足','用编号随便配一条','给原文改个数字','编号应该关联实际证据。'],
    ['改查社团。','word = "图书室"','word = "社团"','B1'],
    ['修复把查询词和整段正文做全等比较。','if word in text','if word == text'],
    ['对两条课程资料“周一讲分词”“周二讲评测”查“向量”，没有匹配时输出“资料不足”。','docs = ["周一讲分词", "周二讲评测"]\nword = "向量"\nmatches = [text for text in docs if word in text]\nprint(matches[0] if matches else "资料不足")','资料不足']),
    py(hf, '把相似度用在资料检索里', '用两维向量理解相似度排序与空结果。', [
      '向量可以把资料中的特征保存成一组数字。例题的两维分别表示“代码”和“测验”的出现次数；真实嵌入模型自动学表示，不要求每一维有一个可命名的词。',
      '点积把对应位置乘起来再相加。余弦相似度进一步除以两个向量的长度，使长文重复许多次某个词时，分数不会只因为数值大而变大。',
      '资料编号和原文要与向量一起保存。例题过滤零分结果，说明只找到了候选片段；排序高低本身不能保证片段足以支持最终答案。'
    ],'from math import hypot\n\nquery = (1, 0)\ndocs = {"A1": (2, 1), "B1": (1, 4)}\n\ndef similarity(left, right):\n    scale = hypot(*left) * hypot(*right)\n    return sum(a * b for a, b in zip(left, right)) / scale if scale else 0\n\nranked = sorted(docs, key=lambda key: similarity(query, docs[key]), reverse=True)\nprint(",".join(key for key in ranked if similarity(query, docs[key]) > 0) or "资料不足")','A1,B1',
    [['点积','对应位置的乘积相加。'],['余弦相似度','以向量方向比较文本特征。'],['排序','按相似程度组织候选片段。']],
    ['空查询会产生零向量，怎样处理？','返回低分或资料不足','除以零继续运行','认定所有资料都匹配','零向量没有可比较的方向。'],
    ['把查询改成只关注测验维度。','query = (1, 0)','query = (0, 1)','B1,A1'],
    ['修复把低分资料排在前面的排序。','reverse=True','reverse=False'],
    ['对 query=(1,0) 分别比较文档 (8,0) 和 (8,6)，输出两位小数，再验证零向量不会报错。','from math import hypot\nquery = (1, 0)\nfor doc in [(8, 0), (8, 6), (0, 0)]:\n    scale = hypot(*query) * hypot(*doc)\n    score = sum(a * b for a, b in zip(query, doc)) / scale if scale else 0\n    print(f"{score:.2f}")','1.00\n0.80\n0.00']),
    py(ml, '用已知答案评测和比较设置', '区分答对、漏答与无依据作答，并记录结果。', [
      '评测题应确定题目、参考答案和证据来源。只收集能答的问题会看不到模型编造的情况，所以还要有资料没覆盖的问题。',
      '用同一批题对照两份输出，才能判断改变来自设置还是数据。例题用严格匹配，真实长文可用分项标准记录答对、遗漏和不支持的事实。',
      '输入格式、模型设置与资料版本要一起保存。调整规则后再用未见题做一次检验，避免只把演示题调到满分。'
    ],'expected = ["A1", "资料不足"]\nactual = ["A1", "猜是周五"]\nfor want, got in zip(expected, actual):\n    print("通过" if want == got else "复核")','通过\n复核',
    [['参考答案','写明预期输出或评测标准。'],['拒答样本','资料没有提供可靠答案的题。'],['回归','修改后之前通过的样本出现失败。']],
    ['资料库评测应该加入哪类问题？','没有证据的问题','仅有固定答案的演示题','只要最短的问题','检查是否会在缺证据时乱答。'],
    ['让第二题按资料不足回答。','"猜是周五"','"资料不足"','通过\n通过'],
    ['修复把比较方向写反。','want == got','want != got'],
    ['给出三条预期与实际比较，统计首两条正确、最后一条错误的通过数。','expected = ["A", "B", "资料不足"]\nactual = ["A", "B", "C"]\nprint(sum(want == got for want, got in zip(expected, actual)))','2']),
  ]],
];

const projectSource = 'from pathlib import Path\nimport json\nimport sys\n\n\ndef answer(question, sources):\n    word = question.strip().casefold()\n    if not word:\n        return "资料不足"\n    for item in sources:\n        if word in item["text"].casefold():\n            return item["id"] + " " + item["text"]\n    return "资料不足"\n\n\ndef main():\n    sources = json.loads(Path(__file__).with_name("sources.json").read_text(encoding="utf-8"))\n    questions = sys.argv[1:] or ["图书室", "停车", ""]\n    for question in questions:\n        print(answer(question, sources))\n\n\nif __name__ == "__main__":\n    main()';
const ragProject = py(hf, '小项目：能给出出处的资料问答', '交付一个离线检索原型，验证命中、未知和空输入。', [
  '这个原型用 Python 标准库读取本地 JSON。词命中时返回来源编号和原文，未命中时回复“资料不足”。命令行也允许把自己的查询词作为参数。',
  '这一步实现的是资料检索和原文返回，是完整 RAG 的检索部分。下一步若接入模型，应把命中的片段和编号一同提供给模型，再核对生成的回答。',
  '使用下载包时，把 main.py 与 sources.json 留在同一文件夹。先验证配套样例，再换成自己的公开资料。规则只找文字子串，无法自动识别所有同义写法。'
],projectSource,'A1 图书室周三开放\n资料不足\n资料不足',
[['原文证据','答复使用、读者可复查的资料。'],['拒答','无证据时给出明确的不足说明。'],['检索原型','先验证能稳定取回正确片段。']],
['答案看起来合理但没有片段支持时该怎样？','返回资料不足','直接补全事实','删去来源信息','无证据时保留缺失状态。'],
['将默认第一项改查“社团”，核对编号。','["图书室", "停车", ""]','["社团", "停车", ""]','B1 社团活动周五举行\n资料不足\n资料不足'],
['修复把来源编号从命中结果丢掉的问题。','item["id"] + " " + item["text"]','item["text"]'],
['扩展程序，让同一个词命中多条资料时输出全部匹配编号，无匹配仍返回资料不足。用两条含“周三”的不同资料实测。','def matching_ids(word, sources):\n    word = word.strip().casefold()\n    return [item["id"] for item in sources if word and word in item["text"].casefold()]\n\nsources = [{"id": "A1", "text": "图书室周三开放"}, {"id": "C1", "text": "自习室周三开放"}]\nprint(",".join(matching_ids("周三", sources)) or "资料不足")\nprint(",".join(matching_ids("周四", sources)) or "资料不足")','A1,C1\n资料不足']);
ragProject.supportFiles = [['sources.json', '[{"id":"A1","text":"图书室周三开放"},{"id":"B1","text":"社团活动周五举行"}]\n']];
ragProject.lab.steps[1] = '解压配套工程，在同一目录执行 python main.py，再执行 python main.py 社团 停车，核对命中和未知问题。';

export const aiFoundation = subject('ai-foundations','人工智能与大模型实战','用 Python 理解数据、分词、模型接口、检索和评测，做出能返回出处的资料问答。','main.py','先学 Python 的列表、字典和函数。使用 Python 3 保存示例后，在终端执行 python main.py；本课的练习使用标准库和样例数据，不需要模型账号、API 密钥或 GPU。',hf[1],[...foundation,['综合实操 · 从输入到验收',[ragProject]]],{
  category:'数据与AI',level:'Python 入门之后',prerequisiteIds:['python'],editorLanguage:'python',stages:['模型与语言','项目与评测'],
  sources:[{title:hf[0],url:hf[1]},{title:ml[0],url:ml[1]},{title:api[0],url:api[1]}],
});
