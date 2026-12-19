// Platform-authored exploration activities, informed by the RIASEC framework.
// Original campus activities stay separate from the explicitly attributed public forms.
import {publicCareerTests,scorePublicCareerTest} from './public-career-tests.mjs';
export const careerVersion='career-explore-v1';
export const careerDimensions=[
  {code:'R',name:'工程与动手',description:'愿意通过制作、测量和现场观察解决具体问题。',activities:['用纸板做一个小支架，试着让它更稳。','观察一件日常用品的结构，画出部件怎样配合。','参加一次有指导的制作活动，比较不同材料的效果。'],roles:['工程技术','产品制作','实验技术'],task:'用纸板做一个手机支架，记录两次改动及稳定性差异。',goal:'工程问题解决入门：需求、测量、结构、材料选择与小型原型验证'},
  {code:'I',name:'研究与数据',description:'愿意提出问题、寻找证据，解释事物背后的原因。',activities:['为一个校园现象设计小调查，比较不同解释。','整理一份公开数据，找出值得继续追问的规律。','阅读一项研究的方法，判断它的证据是否足够。'],roles:['数据分析','研究辅助','科学探索'],task:'用一份公开或去标识的数据，画一张图并写出一个结论和一个限制。',goal:'研究与数据分析入门：问题界定、数据质量、描述统计、图表与因果判断'},
  {code:'A',name:'设计与表达',description:'愿意尝试不同形式，把想法转化为别人能感受到的作品。',activities:['为一项校园活动做两种风格的海报草稿。','用文字、声音或影像表达同一个主题。','观察一个不好用的页面，提出更清楚的呈现方式。'],roles:['视觉与交互设计','内容创作','文化表达'],task:'为校园图书馆改一页信息说明，画两版草图，请同学找出更容易理解的一版并说明原因。',goal:'设计与表达入门：受众、信息层级、构图、叙事、原型与反馈改进'},
  {code:'S',name:'教学与支持',description:'愿意理解别人的需要，帮助对方学会或解决问题。',activities:['把自己熟悉的知识讲给同学，并听对方哪里不懂。','参加志愿活动，了解服务对象真正需要什么。','帮助刚加入团队的人熟悉流程，再根据反馈改进说明。'],roles:['教育与培训','用户支持','公共服务'],task:'把一个熟悉的知识点讲给同学，请对方用一个新例子解释，再记录讲解需要改进的地方。',goal:'教学与支持入门：需求倾听、目标设计、清楚讲解、练习反馈与效果核对'},
  {code:'E',name:'产品与协作',description:'愿意协调资源、沟通想法，推动一个可验证的小项目。',activities:['为一个校园需求组织讨论，推动大家约定下一步。','向同学介绍一个改进想法，收集反对意见再调整。','给一项小活动拟定目标、分工和可观察的结果。'],roles:['产品与运营','项目协调','市场研究'],task:'为校园二手书交换活动写一页方案，先访谈三位同学，再明确最小可行行动与验证指标。',goal:'产品与协作入门：用户访谈、问题定义、项目分工、最小方案与指标验证'},
  {code:'C',name:'信息与质量',description:'愿意整理信息、核对细节，让流程更可靠。',activities:['整理一份混乱的报名表，定义重复与缺失的检查规则。','把常见操作写成清楚的步骤，再检查容易出错的地方。','核对几份资料中的数字与来源，记录不一致之处。'],roles:['流程与质量管理','信息管理','运营支持'],task:'清理一份去标识的社团报名表，保留原表，标出重复与缺失，写清核对规则。',goal:'信息与质量管理入门：数据整理、校验规则、流程设计、异常处理与记录追踪'}
];
// Interleave areas so a single page of answers does not represent only one area.
export const interestQuestions=Array.from({length:3},(_,round)=>careerDimensions.map(d=>({id:`${d.code}${round+1}`,area:d.code,prompt:d.activities[round]}))).flat();
export const workValues=[{id:'autonomy',label:'自主安排'},{id:'rhythm',label:'稳定节奏'},{id:'team',label:'与人协作'},{id:'depth',label:'持续钻研'},{id:'creation',label:'创造表达'},{id:'impact',label:'看见帮助'}];
const tasks=[
  {id:'data-1',skill:'数据与证据判断',prompt:'一次讲座有80人报名、56人到场；上一次有40人报名、30人到场。关于到场率，哪种解释符合这些数据？',options:['这次到场人数更多，所以到场率一定更高。','这次为70%，上次为75%，本次到场率较低。','只凭报名人数和到场人数无法算出到场率。','这些数据已经证明本次宣传方式没有价值。'],answer:1,explanation:'到场率分别为56÷80=70%和30÷40=75%。人数与比例要分开比较；这两个比例也不足以单独解释宣传方式的价值。'},
  {id:'communication-1',skill:'表达与协作',prompt:'你需要请一位刚加入社团的同学整理活动资料。哪种安排最便于双方确认任务？',options:['发一句“尽快弄好”，让对方自己判断。','一次发很多资料，不说明哪些要处理。','只强调这件事很重要，不约定交付内容。','说明目标、资料范围、交付形式和截止时间，再确认对方的理解与困难。'],answer:3,explanation:'明确目标、范围、交付与时间，并核对理解，可以减少任务含糊造成的返工。还应给对方提出困难的机会。'},
  {id:'planning-1',skill:'任务规划与核验',prompt:'你准备两周后组织一场30人读书活动，场地尚未确认。以下哪项最适合作为先落实的关键约束？',options:['核对场地是否可用、容量与预约条件，再据此安排报名和分工。','先制作所有宣传物料，场地问题以后再说。','直接宣布报名人数不限。','把每一个细节都计划到分钟，再联系场地。'],answer:0,explanation:'场地可用性与容量会影响日期、报名和分工。先验证这类关键依赖，比在前提未定时大量制作更稳妥。'},
  {id:'data-2',skill:'数据与证据判断',prompt:'两个基础不同的班分别用了AI教学和原教学法，平均完成时间为45分钟和60分钟。若想判断教学方式的作用，下一步哪项更有帮助？',options:['直接把差异全部归因于AI。','只保留成绩最好的同学再比较。','尽量控制起点与任务差异，合理分组，并用相同的独立测验检验学习结果。','只比较两班对页面好不好看的评价。'],answer:2,explanation:'起点、任务和分组可能同时影响结果。需要尽量控制这些差异，并检查学会了什么；完成时间本身不足以给出因果结论。'},
  {id:'communication-2',skill:'表达与协作',prompt:'团队同学整理的资料有几处数字与来源不一致。哪种反馈更有利于修正？',options:['公开给对方贴上“不认真”的标签。','指出具体不一致、相关来源及影响，一起核对并约定修正。','为避免冲突，直接当作没有问题。','悄悄删除所有资料，不告诉对方。'],answer:1,explanation:'把反馈落在具体事实、来源与可修改的行动上，有助于协作修正；从一次问题推断人格或能力并不能代替核对。'},
  {id:'planning-2',skill:'任务规划与核验',prompt:'一份120行的报名表里可能有重复与缺失信息。哪种处理更便于核查与恢复？',options:['直接删除看起来可疑的行。','先覆盖原文件，再凭记忆记录修改。','把所有空白随意填满，让表格看起来完整。','保留原表，定义唯一性与必填规则，先标出异常，再逐项核实并记录修改。'],answer:3,explanation:'先保留原始记录、明确校验规则并标出异常，才能核实重复与缺失；可追踪的修改也便于恢复。'},
  {id:'data-3',skill:'数据与证据判断',prompt:'甲组20人中16人通过测验，乙组80人中48人通过。关于这次记录，哪项正确？',options:['甲组通过人数更多。','乙组通过率为80%。','甲组通过率80%、乙组60%；组别大小不同，不能只比人数。','甲组的方法已被证明更有效。'],answer:2,explanation:'甲组16÷20=80%，乙组48÷80=60%。这只能描述本次记录；尚不清楚起点、分组或任务是否相当，不能直接推断方法的作用。'},
  {id:'communication-3',skill:'表达与协作',prompt:'同伴说“报告更直观些”，明天要交稿，另一个同伴建议加入十页图表。你首先怎样推进？',options:['直接加入十页图表，满足“直观”。','请对方指出读者最需要看懂的结论，先做一张图核对理解，再决定取舍。','让每个人分别重做整份报告，最后选一份。','先统一字体字号，之后再讨论结论。'],answer:1,explanation:'先澄清读者与结论，再用最小样稿核对理解，能检验“直观”的具体含义，也减少截止前的返工；图表数量并不等于清楚。'},
  {id:'planning-3',skill:'任务规划与核验',prompt:'还剩4小时：清理数据需1小时，画图需1小时且依赖清理结果，撰写结论需1小时且依赖图表。排版需2小时。哪种安排更能保证交付有依据的核心结果？',options:['先排版2小时，再同时写结论和清理数据。','让画图与清理从同一未检查的文件同时开始。','先写结论，再挑支持结论的图。','按清理→画图→结论完成3小时关键链，剩余1小时核查并简化排版。'],answer:3,explanation:'依赖链至少需要3小时，4小时内无法再完成2小时排版。应保留有依据的核心交付与核查时间，明确减少非核心范围。'},
  {id:'data-4',skill:'数据与证据判断',prompt:'一组学习时长为20、25、30、35、190分钟。要描述多数人的典型耗时，同时保留异常信息，哪种汇报更合适？',options:['同时报告中位数30分钟、均值60分钟，并核查190分钟的记录和原因。','只报均值60分钟，说多数人约需60分钟。','直接删除190分钟，只报剩余结果。','只报最大值190分钟，说课程至少要这么久。'],answer:0,explanation:'排序后中位数为30，总和300÷5=60。极端值会拉动均值；应保留并核查，而不是未经依据删去。样本只有5人，也不能据此概括所有学生。'},
  {id:'communication-4',skill:'表达与协作',prompt:'两位同伴对“先做新功能还是先修登录错误”意见不同。你已知道部分同学无法进入网站。哪种做法更有助于决策？',options:['只按各自投票人数决定。','让两人各做一套完整方案，到最后再选。','核对登录错误影响范围与截止目标，约定优先级依据和验证办法，再分工。','把功能清单全部排到本周，不再讨论。'],answer:2,explanation:'把分歧转成共同目标、影响证据与可验证的优先级，才有决策依据；无法进入网站会阻断后续功能，但仍应核对具体影响和修复结果。'},
  {id:'planning-4',skill:'任务规划与核验',prompt:'你根据一段教材生成了练习题，准备分享给同学。怎样更便于发现并修正内容错误？',options:['只确认题目数量够多就发布。','逐题独立作答，核对教材出处和答案解释，保留版本并用少量试做反馈修订。','只让生成题目的同一次AI回答再给自己打分。','先分享，等有人报错再找原材料。'],answer:1,explanation:'独立作答、可追溯材料与小范围试做提供不同来源的核验；保留版本能追查修订。相同生成过程的自我肯定不能替代独立检查。'}

];
const invalid=message=>{throw Object.assign(new Error(message),{status:400,code:'invalid_career_input'});};
export function publicCareerCatalog(){return {version:careerVersion,instruments:[...publicCareerTests,{id:'campus18',name:'校园兴趣简版 · 18题（平台原创）',family:'riasec',pageSize:6,allowUnknown:true,choices:['很不愿意','不太愿意','一般','比较愿意','很愿意'],questions:interestQuestions}],questions:interestQuestions,values:workValues,directions:careerDimensions.map(({activities,...d})=>d),tasks:tasks.map(({answer,explanation,...t})=>t),method:{name:'职业探索方法说明',source:'https://ipip.ori.org/newORVISKey.htm',note:'ORVIS中文阅读版以八个分项呈现；校园简版参考RIASEC六类框架。不同题本分别解释，不互相换算；中文自译未经本地验证。'}};}

const personalityReadings={
 E:['与人交流、主动表达和参与群体的自述。','分别试一次独立准备和结对讲解，比较投入感、理解效果与同伴反馈。'],
 A:['对他人感受、支持行为与相处方式的自述；不是品德评级。','和同伴共同完成一个小任务，先复述彼此需要，再记录协商中的具体反馈。'],
 C:['对安排、条理、细节和任务跟进的自述。','做一个三天学习计划，记录实际完成、打断原因和下一次怎样调整。'],
 N:['对烦乱、情绪变化与低落感受的自述；不是心理健康诊断。','完成一项难度适中的学习任务，记录当时感受、休息后的变化与实际完成情况。'],
 ES:['对放松程度与情绪稳定感的自述；不是心理健康诊断。','完成一项难度适中的学习任务，记录压力感受、恢复方式与完成情况，不只凭自述判断。'],
 O:['对想象、观点和抽象概念的自述；不是智力测验。','用具体例子和抽象原理各学一个相近概念，用独立练习核对理解，不把偏好当成学习效果。']
};
export function explainCareer(report,answers){
 const test=publicCareerTests.find(t=>t.id===report.instrument)||{questions:interestQuestions,choices:['很不愿意','不太愿意','一般','比较愿意','很愿意']};
 const available=Array.isArray(answers)&&answers.length===test.questions.length;
 const actual=available?answers.filter(a=>a!==null):[],notes=[];
 if(!available)notes.push('这条记录未带原问卷逐项回答，以下只解释已保存的分项汇总；可从探索记录打开对应问卷查看条目依据。');
 if(available&&!actual.length)notes.push('本轮还没有确定的活动选择，暂时没有足够回答解释偏好；先体验一件小事再回来选择。');
 if(actual.length>=10&&new Set(actual).size===1)notes.push('所有已答条目使用了同一个选项，暂时难以看出条目间差别；建议核对具体题意后再解释。这不用于判定是否认真。');
 if(available&&actual.length<test.questions.length)notes.push('有'+(test.questions.length-actual.length)+'项选择了不确定，未计入分项均值；未知不等于不喜欢。');
 if(report.total<50)notes.push('这份短版每个分项只有'+report.dimensions[0].total+'个条目，覆盖有限；适合作为探索起点，可按需要补充长版和实际体验。');
 if(report.instrument==='ipip-bfm50')notes.push('本量表第四维是情绪稳定性，与Mini-IPIP的情绪反应计分方向相反；两份量表不能直接比较原分。');
 if(report.family==='personality')notes.push('这些是当前自述，不是固定学习类型；请用实际练习检验学习安排是否合适。');
 const dimensions=report.dimensions.map(d=>{
  const direction=report.family==='orvis'?test.dimensions.find(x=>x.code===d.code):careerDimensions.find(x=>x.code===d.code),personality=personalityReadings[d.code];
  const items=available?test.questions.flatMap((q,i)=>q.area===d.code&&answers[i]!==null?[{id:q.id,prompt:q.prompt,original:q.original||'',choice:test.choices[answers[i]-1],value:q.reverse?6-answers[i]:answers[i]}]:[]):[];
  const supporting=items.filter(q=>q.value>=4).length,contrasting=items.filter(q=>q.value<=2).length;
  const ordered=[...items].sort((a,b)=>b.value-a.value),examples=[];
  if(ordered.length){examples.push(ordered[0]);const different=ordered.findLast(q=>q.value!==ordered[0].value);if(different)examples.push(different);else if(ordered[1])examples.push(ordered[1]);}
  const scope=report.family==='personality'?personality?.[0]:direction?.description;
  const reading=!d.n?'尚无确定回答，不能解释为低兴趣。':!available?'本分项保留了'+d.n+'项作答的均值，暂缺逐项依据。':report.family==='personality'?
   '按本量表正反向计分，'+supporting+'/'+d.n+'项落在4—5，'+contrasting+'项落在1—2。均值只概括这些自述，不代表在人群中的位置。':
   d.n+'项有效回答中，'+supporting+'项选择了较高的喜欢或意愿选项，'+contrasting+'项选择了较低选项。可先看具体活动差异，不把均值当成能力。';
  return {code:d.code,name:report.family==='personality'?d.name:direction?.name||d.name,scope,reading,examples:examples.map(({value,...q})=>q),nextStep:report.family==='personality'?personality?.[1]:'试一次具体体验：'+direction?.task};
 });
 if(report.family==='orvis')notes.push('八类题数不同，按1—5均值概括，不能直接按原分排名；这些分项不表示政治立场、宗教信仰或实际能力。');
 const means=report.dimensions.filter(d=>d.mean!==null).map(d=>d.mean);
 const summary=report.family==='personality'?'这份问卷观察五个方面的当前自述。请看每项回答依据和可验证的学习安排，不合成能力总分。':
  means.length?(report.family==='orvis'?'八类':'六类')+'活动的本轮均值范围为'+Math.min(...means).toFixed(1)+'—'+Math.max(...means).toFixed(1)+'。差异反映本次意愿；下一步要核对具体活动和实际体验。':'本轮还不能区分兴趣方向，可以先体验，再补充回答。';
 return {version:'career-reading-v1',summary,notes,dimensions};
}

export function gradeInterests(answers,values=[],context='',instrument='campus18'){
  if(instrument!=='campus18'){
    const report=scorePublicCareerTest(instrument,answers);
    if(!Array.isArray(values)||values.length>2||new Set(values).size!==values.length||values.some(v=>!workValues.some(item=>item.id===v)))invalid('工作偏好最多选择两项。');
    if(typeof context!=='string'||context.trim().length>500)invalid('补充方向请控制在500字以内。');
    const result={...report,version:careerVersion,values,context:context.trim()};return {...result,insights:explainCareer(result,answers)};
  }
  if(!Array.isArray(answers)||answers.length!==interestQuestions.length||answers.some(a=>a!==null&&(!Number.isInteger(a)||a<1||a>5)))invalid('请完成18项选择；不确定的活动可以明确选择“不确定”。');
  if(!Array.isArray(values)||values.length>2||new Set(values).size!==values.length||values.some(v=>!workValues.some(item=>item.id===v)))invalid('工作偏好最多选择两项。');
  if(typeof context!=='string'||context.trim().length>500)invalid('补充方向请控制在500字以内。');
  const dimensions=careerDimensions.map(d=>{const selected=answers.filter((a,i)=>interestQuestions[i].area===d.code&&a!==null);return {code:d.code,name:d.name,n:selected.length,total:3,mean:selected.length?Math.round(selected.reduce((sum,a)=>sum+a,0)/selected.length*10)/10:null};});
  const topCodes=dimensions.filter(d=>d.n>=2&&d.mean>=4).map(d=>d.code),answered=answers.filter(a=>a!==null).length;
  const headline=!answered?'还缺少活动体验，可以先选一个小任务。':topCodes.length===6?'你对多个方向都愿意尝试，可以按实际体验机会选择起点。':topCodes.length?`目前较愿意尝试：${dimensions.filter(d=>topCodes.includes(d.code)).map(d=>d.name).join('、')}。`:'当前还没有清楚的高偏好方向，可以先体验，也可以补充自己想做的事情。';
  const result={version:careerVersion,instrument:'campus18',instrumentName:'校园兴趣简版 · 18题（平台原创）',family:'riasec',dimensions,topCodes,answered,total:18,values,context:context.trim(),headline};return {...result,insights:explainCareer(result,answers)};
}
export function gradeCareerTasks(answers){
  if(!Array.isArray(answers)||![6,tasks.length].includes(answers.length)||answers.some(a=>a!==null&&(!Number.isInteger(a)||a<0||a>3))||answers.every(a=>a===null))invalid('请至少尝试一个情境任务，其余可以选择“暂不作答”。');
  const selectedTasks=tasks.slice(0,answers.length);
  const results=selectedTasks.map((task,index)=>({id:task.id,skill:task.skill,prompt:task.prompt,options:task.options,answer:answers[index],expected:answers[index]===null?null:task.answer,score:answers[index]===null?null:Number(answers[index]===task.answer),explanation:answers[index]===null?'本题尚未尝试。':task.explanation}));
  const skills=[...new Set(tasks.map(t=>t.skill))].map(name=>{const items=results.filter(r=>r.skill===name&&r.score!==null);return {name,attempted:items.length,total:selectedTasks.filter(t=>t.skill===name).length,points:items.reduce((sum,item)=>sum+item.score,0)};});
  return {version:answers.length===6?'career-tasks-v1':'career-tasks-v2',results,skills,attempted:results.filter(r=>r.score!==null).length,total:selectedTasks.length};
}
