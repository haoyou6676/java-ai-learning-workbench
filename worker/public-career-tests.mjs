// Sources pinned to the public forms, not third-party commercial questionnaires.
// O*NET: original English Mini-IP items, Appendix A (2016), CC BY-ND 4.0.
// IPIP: public-domain items and key. Chinese glosses below are this platform's translation.
const onetByArea=[
  ['R','Realistic',['Build kitchen cabinets','Repair household appliances','Assemble electronic parts','Drive a truck to deliver packages to offices and homes','Test the quality of parts before shipment']],
  ['I','Investigative',['Develop a new medicine','Study ways to reduce water pollution','Conduct chemical experiments','Examine blood samples using a microscope','Develop a way to better predict the weather']],
  ['A','Artistic',['Write books or plays','Compose or arrange music','Create special effects for movies','Paint sets for plays','Write scripts for movies or television shows']],
  ['S','Social',['Help people with personal or emotional problems','Give career guidance to people','Perform rehabilitation therapy','Do volunteer work at a non-profit organization','Teach a high-school class']],
  ['E','Enterprising',['Manage a department within a large company','Start your own business','Negotiate business contracts','Market a new line of clothing','Sell merchandise at a department store']],
  ['C','Conventional',['Install software across computers on a large network','Operate a calculator','Keep shipping and receiving records','Inventory supplies using a hand-held computer','Stamp, sort, and distribute mail for an organization']]
];
export const onetMini30={
  id:'onet-mini30',name:'O*NET® Mini-IP · 公开30题（英文原题）',family:'riasec',pageSize:6,allowUnknown:false,
  source:'https://www.onetcenter.org/dl_files/Mini-IP.pdf',license:'https://creativecommons.org/licenses/by-nd/4.0/',
  note:'保留2016公开版本的30道英文原题、原顺序及五级选项，按六类分别求和（5—25）。平台另提供均值展示与独立的学习体验示例，未接入官方岗位匹配服务。',
  attribution:'This page includes information from the O*NET Career Exploration Tools by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). Used under CC BY-ND 4.0. O*NET® is a trademark of USDOL/ETA.',
  instructions:'Below are work activities. Rate how much you would like or dislike doing each activity. Consider your interest in the activity rather than current training or pay.',
  choices:['Strongly Dislike','Dislike','Unsure','Like','Strongly Like'],
  dimensions:onetByArea.map(([code,name])=>({code,name})),
  questions:Array.from({length:5},(_,i)=>onetByArea.map(([area,,items],j)=>({id:'onet-'+(i*6+j+1),area,prompt:items[i]}))).flat()
};
const miniItems=[
  ['E',false,'Am the life of the party.','我在聚会中常能带动气氛。'],
  ['A',false,"Sympathize with others’ feelings.",'我会体谅别人的感受。'],
  ['C',false,'Get chores done right away.','我会及时完成日常事务。'],
  ['N',false,'Have frequent mood swings.','我的情绪经常起伏。'],
  ['O',false,'Have a vivid imagination.','我的想象很生动。'],
  ['E',true,"Don’t talk a lot.",'我不太多话。'],
  ['A',true,"Am not interested in other people’s problems.",'我对别人的问题不太感兴趣。'],
  ['C',true,'Often forget to put things back in their proper place.','我常忘记把东西放回原处。'],
  ['N',true,'Am relaxed most of the time.','我大多数时候感到放松。'],
  ['O',true,'Am not interested in abstract ideas.','我对抽象的想法不太感兴趣。'],
  ['E',false,'Talk to a lot of different people at parties.','聚会时，我会和许多不同的人交谈。'],
  ['A',false,"Feel others’ emotions.",'我能感受到别人的情绪。'],
  ['C',false,'Like order.','我喜欢井然有序。'],
  ['N',false,'Get upset easily.','我容易感到烦乱。'],
  ['O',true,'Have difficulty understanding abstract ideas.','我觉得抽象的想法难以理解。'],
  ['E',true,'Keep in the background.','我通常不引人注意。'],
  ['A',true,'Am not really interested in others.','我对他人本身不太感兴趣。'],
  ['C',true,'Make a mess of things.','我会把事情或东西弄得杂乱。'],
  ['N',true,'Seldom feel blue.','我很少感到低落。'],
  ['O',true,'Do not have a good imagination.','我觉得自己的想象力不太好。']
];
export const miniIpip20={
  id:'mini-ipip20',name:'风格自述简版 · 20题（IPIP中文阅读版）',family:'personality',pageSize:5,allowUnknown:false,translated:true,
  source:'https://ipip.ori.org/MiniIPIPKey.htm',license:'https://ipip.ori.org/',
  note:'IPIP题目属于公共领域，可复制与翻译。保留20道英文原题并附平台自译中文，按官方计分键处理反向题。中文译文尚未做本地验证，显示1—5自述均值，不提供人群百分位、职业匹配或诊断。',
  attribution:'题目与计分键：IPIP公共领域题库；Mini-IPIP，Donnellan等（2006）。中文由仰望星空自译，未经本地验证。',
  instructions:'请根据平时的自己判断每条描述的符合程度。',
  choices:['很不符合','不太符合','中间','比较符合','很符合'],
  dimensions:[{code:'E',name:'外向互动'},{code:'A',name:'宜人性自述'},{code:'C',name:'尽责与条理'},{code:'N',name:'情绪反应自述'},{code:'O',name:'想象与抽象兴趣'}],
  questions:miniItems.map(([area,reverse,original,prompt],i)=>({id:'ipip-'+(i+1),area,reverse,original,prompt}))
};

const onet60Areas=[
 ['R','Realistic',['Build kitchen cabinets','Lay brick or tile','Repair household appliances','Raise fish in a fish hatchery','Assemble electronic parts','Drive a truck to deliver packages to offices and homes','Test the quality of parts before shipment','Repair and install locks','Set up and operate machines to make products','Put out forest fires']],
 ['I','Investigative',['Develop a new medicine','Study ways to reduce water pollution','Conduct chemical experiments','Study the movement of planets','Examine blood samples using a microscope','Investigate the cause of a fire','Develop a way to better predict the weather','Work in a biology lab','Invent a replacement for sugar','Do laboratory tests to identify diseases']],
 ['A','Artistic',['Write books or plays','Play a musical instrument','Compose or arrange music','Draw pictures','Create special effects for movies','Paint sets for plays','Write scripts for movies or television shows','Perform jazz or tap dance','Sing in a band','Edit movies']],
 ['S','Social',['Teach an individual an exercise routine','Help people with personal or emotional problems','Give career guidance to people','Perform rehabilitation therapy','Do volunteer work at a non-profit organization','Teach children how to play sports','Teach sign language to people who are deaf or hard of hearing','Help conduct a group therapy session','Take care of children at a day-care center','Teach a high-school class']],
 ['E','Enterprising',['Buy and sell stocks and bonds','Manage a retail store','Operate a beauty salon or barber shop','Manage a department within a large company','Start your own business','Negotiate business contracts','Represent a client in a lawsuit','Market a new line of clothing','Sell merchandise at a department store','Manage a clothing store']],
 ['C','Conventional',['Develop a spreadsheet using computer software','Proofread records or forms','Install software across computers on a large network','Operate a calculator','Keep shipping and receiving records','Calculate the wages of employees','Inventory supplies using a hand-held computer','Record rent payments','Keep inventory records','Stamp, sort, and distribute mail for an organization']]
];
export const onetShort60={
 ...onetMini30,id:'onet-short60',name:'O*NET® Interest Profiler · 60题职业兴趣（英文原题）',pageSize:10,
 source:'https://www.onetcenter.org/dl_tools/ipsf/Interest_Profiler.pdf',
 note:'60道官方英文活动，各类10项。活动文字与顺序取公开Short Form；五级作答依据官方60题网络施测说明，分项原始回答加总10—50，另显示均值。纸质版采用勾选计数，两种分数不可直接互换；此处未接入官方岗位匹配。',
 dimensions:onet60Areas.map(([code,name])=>({code,name})),
 questions:onet60Areas.flatMap(([area,,items],group)=>items.map((prompt,i)=>({id:'onet60-'+(group*10+i+1),area,prompt})))
};
const ipip50Items=[
 ['E',false,'Am the life of the party.','我在聚会中常能带动气氛。'],
 ['A',true,'Feel little concern for others.','我不太关心别人。'],
 ['C',false,'Am always prepared.','我总是提前做好准备。'],
 ['ES',true,'Get stressed out easily.','我容易感到压力。'],
 ['O',false,'Have a rich vocabulary.','我的词汇比较丰富。'],
 ['E',true,"Don't talk a lot.",'我不太多话。'],
 ['A',false,'Am interested in people.','我对了解别人感兴趣。'],
 ['C',true,'Leave my belongings around.','我会随处放置自己的物品。'],
 ['ES',false,'Am relaxed most of the time.','我大多数时候感到放松。'],
 ['O',true,'Have difficulty understanding abstract ideas.','我觉得抽象的想法难以理解。'],
 ['E',false,'Feel comfortable around people.','与人相处时，我感到自在。'],
 ['A',true,'Insult people.','我会用言语冒犯别人。'],
 ['C',false,'Pay attention to details.','我会留意细节。'],
 ['ES',true,'Worry about things.','我常为事情担忧。'],
 ['O',false,'Have a vivid imagination.','我的想象很生动。'],
 ['E',true,'Keep in the background.','我通常不引人注意。'],
 ['A',false,"Sympathize with others' feelings.",'我会体谅别人的感受。'],
 ['C',true,'Make a mess of things.','我会把事情或东西弄得杂乱。'],
 ['ES',false,'Seldom feel blue.','我很少感到低落。'],
 ['O',true,'Am not interested in abstract ideas.','我对抽象的想法不太感兴趣。'],
 ['E',false,'Start conversations.','我会主动开启交谈。'],
 ['A',true,"Am not interested in other people's problems.",'我对别人的问题不太感兴趣。'],
 ['C',false,'Get chores done right away.','我会及时完成日常事务。'],
 ['ES',true,'Am easily disturbed.','我容易感到不安。'],
 ['O',false,'Have excellent ideas.','我能想到出色的主意。'],
 ['E',true,'Have little to say.','我通常没太多话要说。'],
 ['A',false,'Have a soft heart.','我容易心软。'],
 ['C',true,'Often forget to put things back in their proper place.','我常忘记把东西放回原处。'],
 ['ES',true,'Get upset easily.','我容易感到烦乱。'],
 ['O',true,'Do not have a good imagination.','我觉得自己的想象力不太好。'],
 ['E',false,'Talk to a lot of different people at parties.','聚会时，我会和许多不同的人交谈。'],
 ['A',true,'Am not really interested in others.','我对他人本身不太感兴趣。'],
 ['C',false,'Like order.','我喜欢井然有序。'],
 ['ES',true,'Change my mood a lot.','我的心情经常变化。'],
 ['O',false,'Am quick to understand things.','我理解事情比较快。'],
 ['E',true,"Don't like to draw attention to myself.",'我不喜欢引起别人的注意。'],
 ['A',false,'Take time out for others.','我会抽出时间帮助别人。'],
 ['C',true,'Shirk my duties.','我有时会推脱自己应做的事。'],
 ['ES',true,'Have frequent mood swings.','我的情绪经常起伏。'],
 ['O',false,'Use difficult words.','我会使用比较难懂的词。'],
 ['E',false,"Don't mind being the center of attention.",'我不介意成为大家关注的中心。'],
 ['A',false,"Feel others' emotions.",'我能感受到别人的情绪。'],
 ['C',false,'Follow a schedule.','我会按日程安排做事。'],
 ['ES',true,'Get irritated easily.','我容易感到恼火。'],
 ['O',false,'Spend time reflecting on things.','我会花时间反思事情。'],
 ['E',true,'Am quiet around strangers.','在陌生人面前，我比较安静。'],
 ['A',false,'Make people feel at ease.','我能让别人感到自在。'],
 ['C',false,'Am exacting in my work.','我对自己的工作要求严格。'],
 ['ES',true,'Often feel blue.','我经常感到低落。'],
 ['O',false,'Am full of ideas.','我的想法很多。']
];
export const ipipBigFive50={
 ...miniIpip20,id:'ipip-bfm50',name:'风格自述 · 50题（IPIP中文阅读版）',pageSize:10,
 source:'https://ipip.ori.org/new_ipip-50-item-scale.htm',
 note:'使用IPIP公开50题示例的原顺序与计分键，每维10项，原分10—50。中文为平台自译，尚未经本地验证。第四维为情绪稳定性，方向与Mini-IPIP的情绪反应相反；第五维是抽象与想象自述，不是智力测试。不提供人群常模、诊断或岗位适配。',
 attribution:'题目与计分键：IPIP公共领域题库，Goldberg大五因子标记。中文由仰望星空自译，未经本地验证。',
 dimensions:[{code:'E',name:'外向互动'},{code:'A',name:'宜人性自述'},{code:'C',name:'尽责与条理'},{code:'ES',name:'情绪稳定性自述'},{code:'O',name:'想象与抽象兴趣'}],
 questions:ipip50Items.map(([area,reverse,original,prompt],i)=>({id:'ipip50-'+(i+1),area,reverse,original,prompt}))
};


const orvisAreas=[
 {code:'leadership',name:'领导与影响',description:'对带领团队、组织公共事务、沟通与影响活动的兴趣。',roles:['项目协调','活动组织','公共事务学习'],task:'组织一次三人学习讨论，约定目标和分工，记录大家是否理解下一步。',goal:'团队协作与项目协调：目标澄清、沟通、分工与反馈',indices:[1,9,17,25,33,41,49,57,65,73,81,86]},
 {code:'organization',name:'组织与管理',description:'对预算、资料、记录、安排和管理流程的兴趣。',roles:['信息管理','运营支持','流程协调'],task:'为一次社团活动整理时间表和预算，核对数字来源并保留修改记录。',goal:'组织与信息管理：预算、时间安排、数据记录与核验',indices:[2,10,18,26,34,42,50,58,66,74,82,87,90]},
 {code:'altruism',name:'助人与支持',description:'对教学、照顾、支持与帮助他人的职业活动的兴趣，不据此推断个人信仰。',roles:['教育与培训','志愿服务','同伴支持'],task:'给同学讲解一个熟悉的知识点，请对方用新例子复述，再根据反馈修改讲解。',goal:'教学与支持：需求倾听、讲解、练习设计与反馈核对',indices:[3,11,19,27,35,43,51,59,67,75,83,88,91]},
 {code:'creativity',name:'创造与表达',description:'对艺术、设计、写作、表演与创作活动的兴趣。',roles:['内容创作','视觉设计','文化表达'],task:'为图书馆的一则说明做两种版本，请同学找出更清楚的一版并说明原因。',goal:'创作与表达：受众、叙事、视觉层级、原型与反馈',indices:[4,12,20,28,36,44,52,60,68,76,84,85,89,92]},
 {code:'analysis',name:'研究与分析',description:'对科学、实验、数学、统计与程序等探究活动的兴趣。',roles:['科学探索','数据分析','研究辅助'],task:'用一份公开数据提出一个问题，画图并写出一个结论和一个不能确定的地方。',goal:'研究与分析：问题界定、实验思路、数据质量、图表与证据',indices:[5,13,21,29,37,45,53,61,69,77]},
 {code:'production',name:'制作与实作',description:'对种植、建造、修理和使用工具等实作活动的兴趣。',roles:['制作与维护','工程体验','自然观察'],task:'用纸板做两种手机支架，用相同条件比较稳定性并记录改进。',goal:'实作与原型：需求、材料、结构、测量与比较验证',indices:[6,14,22,30,38,46,54,62,70,78]},
 {code:'adventure',name:'户外与挑战',description:'对体育、户外、挑战和相关职业情境的兴趣，不表示身体条件或风险应对能力。',roles:['体育活动学习','户外教育学习','活动策划'],task:'规划一次校园步行观察，核对路线、时间和可达性，记录实际执行与计划的差异。',goal:'户外活动规划：目标、路线、资源、风险识别与复盘',indices:[7,15,23,31,39,47,55,63,71,79]},
 {code:'erudition',name:'语言与求知',description:'对阅读、语言、文字与知识传播活动的兴趣，不是智力或语言能力测验。',roles:['语言学习','文字编辑','知识传播'],task:'读一段自选材料，写出摘要与三个疑问，再用自己的话讲给同学听。',goal:'阅读与知识传播：理解、摘要、提问、表达与信息核对',indices:[8,16,24,32,40,48,56,64,72,80]}
];
const orvisItems=[
 ['Make important things happen','推动重要的事情取得进展'],
 ['Be the financial officer for a company','担任一家公司的财务负责人'],
 ['Help others learn new ideas','帮助别人学习新的观念'],
 ['Create works of art','创作艺术作品'],
 ['Be a chemist','从事化学研究工作'],
 ['Care for cattle or horses','照料牛或马'],
 ['Be a professional athlete','成为职业运动员'],
 ['Be a translator or interpreter','从事笔译或口译工作'],
 ['Lead other people','带领其他人开展工作'],
 ['Be an office manager','担任办公室负责人'],
 ['Care for sick people','照顾生病的人'],
 ['Create new fashion designs','设计新的时装款式'],
 ['Design a laboratory experiment','设计实验室实验'],
 ['Be a farmer','从事农业生产'],
 ['Engage in exciting adventure','参加令人兴奋的探险活动'],
 ['Be a librarian','从事图书馆管理工作'],
 ['Be a sales or marketing director','担任销售或市场负责人'],
 ['Plan budgets','编制预算'],
 ['Be an elementary-school teacher','担任小学教师'],
 ['Be a professional dancer','成为职业舞者'],
 ['Be a mathematician','从事数学研究工作'],
 ['Construct new buildings','建造新的建筑物'],
 ['Survive in the wilderness','在野外生存'],
 ['Be a professor of English','担任英语教授'],
 ['Be the chief executive of a large company','担任大型公司的首席执行官'],
 ['Prepare financial contracts','拟订财务合同'],
 ['Be a social worker','从事社会工作'],
 ['Write short stories or novels','创作短篇故事或小说'],
 ['Explain scientific concepts to others','向别人讲解科学概念'],
 ['Be a forest ranger','从事森林巡护工作'],
 ['Be a racing car driver','成为赛车手'],
 ['Make up word puzzles','编写文字谜题'],
 ['Organize a political campaign','组织政治竞选活动'],
 ['Develop an office filing system','建立办公室档案管理系统'],
 ['Be a minister, priest, rabbi, or other religious teacher','担任牧师、神父、拉比或其他宗教教师'],
 ['Play an instrument in a symphony','在交响乐团中演奏乐器'],
 ['Be a physicist','从事物理学研究工作'],
 ['Cultivate plants','栽培植物'],
 ['Face physical danger','面对人身危险的情境'],
 ['Edit a newspaper','从事报纸编辑工作'],
 ['Be the master of ceremonies at a meeting','担任会议主持人'],
 ['Supervise the work of others','监督和指导别人的工作'],
 ['Counsel persons who need help','为需要帮助的人提供咨询'],
 ['Redecorate one’s house','重新装饰自己的房子'],
 ['Carry out medical research','开展医学研究'],
 ['Go on nature walks','在自然环境中步行观察'],
 ['Be a military officer','担任军官'],
 ['Know many languages','掌握多种语言'],
 ['Plan an advertising campaign','策划广告宣传活动'],
 ['Plan investment strategies','规划投资策略'],
 ['Instruct parents on child care','指导父母照料孩子'],
 ['Select art works for a museum','为博物馆挑选艺术作品'],
 ['Be a scientific reporter','从事科学报道工作'],
 ['Do woodworking','做木工'],
 ['Compete in athletic events','参加体育竞赛'],
 ['Be a foreign correspondent','担任驻外记者'],
 ['Debate topics in a public meeting','在公开会议上辩论议题'],
 ['Establish time schedules','制订时间安排表'],
 ['Be a doctor or nurse','从事医生或护士的工作'],
 ['Sing professionally','从事专业演唱'],
 ['Solve complex puzzles','解答复杂的谜题'],
 ['Raise flowers','种植花卉'],
 ['Be a bounty hunter','从事赏金追捕工作（原题中的职业情境）'],
 ['Speak fluently on any subject','围绕任何话题都能流畅地表达'],
 ['Persuade others to change their views','说服别人改变看法'],
 ['Monitor business expenses','跟踪和核查业务支出'],
 ['Be a physical therapist','从事物理治疗师的工作'],
 ['Be an actor or actress','从事演员工作'],
 ['Develop a computer program','编写计算机程序'],
 ['Repair cars or trucks','修理汽车或卡车'],
 ['Be a long-distance bicycle rider','进行长距离骑行'],
 ['Read many books','阅读大量书籍'],
 ['Be a state governor or senator','担任州长或参议员（原题中的公职角色）'],
 ['Be a purchasing agent','从事采购工作'],
 ['Provide comfort and support to others','为别人提供安慰和支持'],
 ['Be an artist or architect','从事艺术家或建筑师的工作'],
 ['Be a statistician','从事统计学工作'],
 ['Work with tools and machinery','使用工具和机械开展工作'],
 ['Be a police officer','担任警察'],
 ['Keep a diary or journal','写日记或日志'],
 ['Run for political office','竞选公职'],
 ["Keep track of a company's inventory",'跟踪和记录公司的库存'],
 ['Participate in charity events','参加慈善活动'],
 ['Act in a play','参加戏剧演出'],
 ['Design Internet web pages','设计互联网网页'],
 ['Make decisions that affect a lot of people','作出会影响许多人的决定'],
 ['Manage a computer data base','管理计算机数据库'],
 ['Help people make career decisions','帮助别人作出职业选择'],
 ['Write songs','创作歌曲'],
 ['Keep detailed records','保存详细的记录'],
 ['Be a counselor or therapist','从事咨询师或治疗师的工作'],
 ['Paint or draw','进行绘画或素描']
];
export const orvis92={
 id:'orvis92-zh',name:'职业兴趣 · 92题（ORVIS中文阅读版）',family:'orvis',pageSize:10,allowUnknown:false,translated:true,
 source:'https://ipip.ori.org/newORVISSurvey.htm',keySource:'https://ipip.ori.org/newORVISKey.htm',license:'https://ipip.ori.org/',
 note:'ORVIS题目与量表属于公共领域，可复制与翻译。本中文阅读版由平台自译，保留92题顺序及八类计分归属，尚未做本地验证。各类题数为10—14题，显示原分和1—5均值，按同显示均值保留并列。不将八类当成RIASEC六类，也不提供人群百分位、岗位适配或能力诊断。',
 attribution:'题目与计分键：IPIP公共领域题库，ORVIS；Pozzebon、Visser、Ashton、Lee与Goldberg（2010）。中文由仰望星空自译，未经本地验证。',
 instructions:'请按自己对这些职业活动的喜欢程度作答，不按是否已经具备相应能力判断。原题含部分海外职业情境，表示活动兴趣，不代表政治立场、宗教信仰、身体能力或岗位资格。',
 choices:['很不喜欢','不太喜欢','一般','比较喜欢','很喜欢'],
 dimensions:orvisAreas.map(({indices,...dimension})=>dimension),
 questions:orvisItems.map(([original,prompt],i)=>({id:'orvis-'+(i+1),area:orvisAreas.find(d=>d.indices.includes(i+1)).code,original,prompt}))
};

export const publicCareerTests=[orvis92,ipipBigFive50,miniIpip20,{...onetShort60,archived:true,name:'历史职业兴趣 · 60题（O*NET英文原版）'},{...onetMini30,archived:true,name:'历史职业兴趣 · 30题（O*NET英文原版）'}];
export function scorePublicCareerTest(id,answers){
  const test=publicCareerTests.find(t=>t.id===id);
  if(!test)throw Object.assign(new Error('请选择现有的公开测试。'),{status:400});
  if(!Array.isArray(answers)||answers.length!==test.questions.length||answers.some(a=>!Number.isInteger(a)||a<1||a>5))throw Object.assign(new Error('公开量表需要完成全部1—5级选择；未完成时可先保留草稿。'),{status:400});
  const dimensions=test.dimensions.map(d=>{const items=test.questions.map((q,i)=>({...q,value:answers[i]})).filter(q=>q.area===d.code);const raw=items.reduce((sum,q)=>sum+(q.reverse?6-q.value:q.value),0);return {code:d.code,name:d.name,n:items.length,total:items.length,raw,mean:Math.round(raw/items.length*10)/10};});
  let topCodes=[],headline='以下为本轮风格自述。可结合真实任务和学习经历继续了解自己。';
  if(test.family==='orvis'){const highest=Math.max(...dimensions.map(d=>d.mean));topCodes=dimensions.filter(d=>d.mean===highest).map(d=>d.code);headline=topCodes.length===dimensions.length?'本轮八类兴趣均值并列，可结合具体活动继续探索。':'本轮均值相对较高的兴趣分项：'+dimensions.filter(d=>topCodes.includes(d.code)).map(d=>d.name).join('、')+'。';}
  if(test.family==='riasec'){const highest=Math.max(...dimensions.map(d=>d.raw));topCodes=dimensions.filter(d=>d.raw===highest).map(d=>d.code);headline=topCodes.length===6?'六类兴趣分数并列，可以结合实际体验选择起点。':'本轮原始分最高的兴趣分项：'+dimensions.filter(d=>topCodes.includes(d.code)).map(d=>d.name).join('、')+'。';}
  return {instrument:id,instrumentName:test.name,family:test.family,dimensions,topCodes,headline,answered:answers.length,total:answers.length,method:{source:test.source,license:test.license,note:test.note,attribution:test.attribution}};
}
