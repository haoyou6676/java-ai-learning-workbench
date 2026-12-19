export const supportsTopic=topic=>typeof topic==='string'&&/经济|消费|价格|涨价|奶茶|店|生活费|预算|成本|市场|供需|供给|需求|收入|盈亏|赚钱|经营|咖啡|economics/i.test(topic);
export const startingFoundation=topic=>/零基础|第一次|从零|没学过|没接触过|没有基础|完全不懂|完全不会/.test(topic)?'beginner':/学过|一点基础|见过|听过/.test(topic)?'some':'';
export const directions=[
  {track:'consumption',label:'让日常消费更有判断',detail:'预算有限时，怎么选才更适合自己？'},
  {track:'prices',label:'看懂价格为什么会变化',detail:'奶茶涨价、门票打折，背后发生了什么？'},
  {track:'business',label:'弄懂一家小店怎么经营',detail:'卖得多，真的就赚得多吗？'}
];
export const foundationOptions=[
  {label:'第一次学，从生活例子开始',detail:'先把概念讲清楚，不默认你懂公式。',value:'beginner'},
  {label:'听过一些概念，想把它们串起来',detail:'看看你能否用概念解释一次具体选择。',value:'some'},
  {label:'学过基础，想用一个任务检验',detail:'仍可回看讲解，重点放在应用与边界。',value:'experienced'}
];
export function inferTrack(text){
  if(/店|经营|利润|创业|成本核算|生意|盈亏/.test(text))return 'business';
  if(/价格|涨价|供需|供给|需求|打折|市场/.test(text))return 'prices';
  if(/预算|消费|机会成本|沉没成本|取舍|生活费|花钱/.test(text))return 'consumption';
  return '';
}
export function sampleGuide({topic='',history=[],foundation=''}){
  const track=history.map(item=>directions.some(direction=>direction.track===item.track)?item.track:inferTrack(item.answer||'')).filter(Boolean).at(-1)||inferTrack(topic);
  foundation=foundation||history.map(item=>item.value||startingFoundation(item.answer||'')).filter(Boolean).at(-1)||startingFoundation(topic);
  if(!track)return {question:'经济学很大。你更想先看懂哪一类事情？',options:directions,ready:false,track:'',reason:'先找到与你有关的现实问题。'};
  if(!foundation)return {question:'先了解一点基础：遇到这类问题，你现在更像哪一种？',options:foundationOptions.map(item=>({...item,track})),ready:false,track,reason:'确定讲解起点，不再反复细分方向。'};
  const titles={consumption:'用预算、机会成本和沉没成本，分析日常选择',prices:'用需求与供给，解释价格变化',business:'用收入、成本和盈亏平衡，分析一家小店'};
  return {question:'这个方向已经足够具体，可以开始了。',options:[],ready:true,track,target:titles[track],reason:'学习对象和实际用途已明确，先用一组连贯例子学会分析，再动手改变条件。'};
}
// This pilot has three fixed courses: a selected course plus a starting level is enough to begin.
export function resolveGuide(input,proposal=null){
  const next=sampleGuide(input);
  if(next.track||!proposal||proposal.ready||(input.history||[]).some(item=>item.question===proposal.question))return next;
  return proposal;
}
