import {supportsTopic,resolveGuide,sampleGuide} from '../dist/workspace-guidance.js';
const tracks={consumption:'日常消费中的预算与选择',prices:'生活中的价格与供需',business:'小店经营的收入与成本'};
const failure=(status,message)=>Object.assign(new Error(message),{status});
function short(value,max,optional=false){if(optional&&(value===undefined||value===''))return '';if(typeof value!=='string'||!value.trim()||value.trim().length>max)throw failure(400,'输入格式不正确，请缩短内容后重试。');return value.trim();}

export function validateGuideInput(input){
  if(!input||typeof input!=='object'||Array.isArray(input))throw failure(400,'请填写想探索的内容。');
  const topic=short(input.topic,1000),source=input.history??input.choices??[];
  if(!Array.isArray(source)||source.length>12)throw failure(400,'这次探索较长，请返回重新选择一个方向。');
  const history=source.map(item=>{
    if(typeof item==='string')return {answer:short(item,600)};
    if(!item||typeof item!=='object'||Array.isArray(item))throw failure(400,'探索记录格式不正确。');
    const answer=short(item.answer??item.label,600),question=short(item.question,200,true),track=item.track;
    if(track!==undefined&&!Object.hasOwn(tracks,track))throw failure(400,'请选择测试版支持的方向。');
    return {answer,...(question?{question}:{}),...(track?{track}:{})};
  });
  if(!supportsTopic(topic))throw failure(422,'这一版先完整体验经济学引导。可输入“经济学”“消费预算”“为什么涨价”或“小店经营”；其他学科暂未接入。');
  const foundation=input.foundation??'',style=input.style??'plain';
  if(!['','beginner','some','experienced'].includes(foundation)||!['plain','story','rigorous','practical'].includes(style))throw failure(400,'请选择有效的基础与讲解方式。');
  return {topic,history,foundation,style};
}

export function validateGuideReply(data,input){
  const resolved=resolveGuide(input);if(resolved.track)return resolved;
  if(!data||typeof data!=='object'||Array.isArray(data)||typeof data.ready!=='boolean'||!Object.hasOwn(tracks,data.track))throw failure(503,'引导结果未能整理好，可重试，或先体验示例路线。');
  const ready=data.ready;
  const result={question:ready?'':short(data.question,120),options:[],ready,target:ready?short(data.target||tracks[data.track],100):'',reason:short(data.reason,200,true),track:data.track};
  if(!ready){
    if(!Array.isArray(data.options)||data.options.length<3||data.options.length>4)throw failure(503,'引导选项未能整理好，可重试，或先体验示例路线。');
    result.options=data.options.map(option=>{if(!option||!Object.hasOwn(tracks,option.track))throw failure(503,'引导方向暂不可用，请重试。');return {label:short(option.label,32),detail:short(option.detail,100),track:option.track};});
    if(new Set(result.options.map(option=>option.label)).size!==result.options.length)return sampleGuide(input);
  }
  return resolveGuide(input,result);
}

