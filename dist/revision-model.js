export const chinaDay=(now=Date.now())=>new Date(now+8*3600000).toISOString().slice(0,10);
export const dateOffset=(day,offset)=>new Date(Date.parse(day+'T12:00:00Z')+offset*86400000).toISOString().slice(0,10);
export function elapsedTime(clock,now=Date.now()){const seconds=Math.max(0,Math.floor((clock.elapsed+(clock.startedAt?now-clock.startedAt:0))/1000));return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');}
export function daysBetween(from,to){
  for(const day of [from,to])if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(Date.parse(day+'T12:00:00Z'))||dateOffset(day,0)!==day)throw Error('请填写有效的日期。');
  return Math.round((Date.parse(to+'T12:00:00Z')-Date.parse(from+'T12:00:00Z'))/86400000);
}
export function scheduleTasks(tasks,{start=chinaDay(),examDate,dailyMinutes}){
  const days=daysBetween(start,examDate);
  if(days<0||days>730)throw Error('目标日期请设在今天至两年以内。');
  if(!Number.isInteger(dailyMinutes)||dailyMinutes<15||dailyMinutes>360)throw Error('每日学习时间请填写15至360分钟的整数。');
  const completed=new Map();for(const t of tasks)if(t.done&&t.due)completed.set(t.due,(completed.get(t.due)||0)+t.minutes);
  let day=0,used=0;
  return tasks.map(task=>{
    if(task.done)return {...task};
    if(!Number.isInteger(task.minutes)||task.minutes<1||task.minutes>dailyMinutes)throw Error('有任务超过每日可用时间，请调高时间或重新生成计划。');
    while(day<=days&&used+task.minutes+(completed.get(dateOffset(start,day))||0)>dailyMinutes){day++;used=0;}
    const due=day<=days?dateOffset(start,day):null;used+=task.minutes;
    return {...task,due};
  });
}
export function makePlan({title,source,points,examDate,dailyMinutes},today=chinaDay()){
  if(typeof title!=='string'||!title.trim()||title.length>160)throw Error('请填写160字以内的计划名称。');
  if(!points.length)throw Error('请先选择一门已有目录的课程，或填写复习章节。');
  if(points.length>600)throw Error('这一份目录较大，请先按学科或阶段分成不超过600项的计划。');
  if(points.some(p=>typeof p.title!=='string'||!p.title.trim()||p.title.length>500))throw Error('每个章节或知识点请用500字以内的名称。');
  const minutes=Math.min(25,dailyMinutes),tasks=points.map(p=>({id:crypto.randomUUID(),point:p.key,title:(p.percentage!==null&&p.percentage<80?'巩固：':'学习与练习：')+p.title,url:p.url||'',minutes,done:false}));
  for(const p of points)tasks.push({id:crypto.randomUUID(),point:p.key,title:'回顾与自测：'+p.title,url:p.url||'',minutes:Math.min(10,dailyMinutes),done:false});
  return {id:crypto.randomUUID(),title,source,examDate,dailyMinutes,createdAt:new Date().toISOString(),tasks:scheduleTasks(tasks,{start:today,examDate,dailyMinutes})};
}
export function questionKey(q){return JSON.stringify([q.prompt,q.options||[],q.answer]);}
export function rememberWrong(state,q,attempt,source={}){
  if(!q?.prompt)return;
  const key=questionKey(q),previous=state.tools?.revision?.wrongs?.find(x=>x.key===key);
  if(previous){
    const signature=a=>JSON.stringify([a.at,a.selected,a.correct,a.submitted,a.score,a.maxPoints]);
    if(typeof attempt.at==='string'&&signature(attempt)!==signature(previous.first)&&!previous.attempts.some(a=>signature(a)===signature(attempt)))previous.attempts.push({...attempt});
    return;
  }
  if(attempt.correct)return;
  state.tools||={};state.tools.revision||={};const records=state.tools.revision.wrongs||=[];
  records.push({id:crypto.randomUUID(),key,prompt:q.prompt,options:q.options||null,answer:Number.isInteger(q.answer)?q.answer:null,explanation:q.explanation||attempt.explanation||'',first:{...attempt},source,attempts:[]});
}
export function validatePaper(input){
  const text=(v,max,required=false)=>{if(typeof v!=='string'||v.length>max||(required&&!v.trim()))throw Error('题目字段缺失或过长，请核对导入格式。');return v.trim();};
  const title=text(input?.title,160,true),source=text(input.source,1000,true);let url;
  try{url=new URL(source);}catch{throw Error('请填写题目的来源网址。');}
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password)throw Error('来源只支持普通http或https网址。');
  const questions=input.questions;if(!Array.isArray(questions)||!questions.length||questions.length>100)throw Error('每次请导入1至100道选择题。');
  return {id:crypto.randomUUID(),title,source:url.href,year:text(String(input.year||''),20),kind:input.kind==='past'?'past':'personal',createdAt:new Date().toISOString(),questions:questions.map(q=>{
    if(!Array.isArray(q.options)||q.options.length<2||q.options.length>6||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)throw Error('每题需2至6个选项，answer为从0开始的正确选项序号。');
    return {id:crypto.randomUUID(),prompt:text(q.prompt,5000,true),options:q.options.map(o=>text(o,1200,true)),answer:q.answer,explanation:text(q.explanation||'',5000)};
  })};
}
