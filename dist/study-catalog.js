const normalize=value=>String(value||'').normalize('NFKC').replace(/[\s（）()·]/g,'').toLowerCase();
const aliases={'北大':['北京大学'],'清华':['清华大学'],'人大':['中国人民大学'],'上交':['上海交通大学'],'浙大':['浙江大学'],'武大':['武汉大学'],'华科':['华中科技大学'],'中科大':['中国科学技术大学'],'哈工大':['哈尔滨工业大学'],'北航':['北京航空航天大学'],'北理':['北京理工大学'],'川大':['四川大学'],'山大':['山东大学','山西大学'],'南大':['南京大学','南昌大学'],'东大':['东北大学','东南大学']};
export function findUniversities(items,{query='',province='',level='',page=1,size=20}={}){
  const word=normalize(query).slice(0,60),names=aliases[word]||[];
  const matched=items.filter(s=>(!province||s.province===province)&&(!level||s.level===level)&&(!word||(names.length?names.includes(s.name):normalize([s.name,s.code,s.city,s.province,s.owner].join(' ')).includes(word))));
  const total=matched.length,pages=Math.max(1,Math.ceil(total/size)),current=Math.min(pages,Math.max(1,Number(page)||1));
  return {items:matched.slice((current-1)*size,current*size),total,page:current,pages};
}
export function schoolAdmissionURL(name){return 'https://yz.chsi.com.cn/sch/search.do?'+new URLSearchParams({yxmc:name});}
export function latestPracticeAttempts(groups={}){
  const result={};for(const group of Object.values(groups))for(const [id,history]of Object.entries(group||{}))for(const attempt of Array.isArray(history)?history:[]){if(!result[id]||(attempt.at||'')>=(result[id].at||''))result[id]=attempt;}
  return result;
}
export function filterPractice(questions,{subject='',chapter='',level='',query='',mode='all',attempts={}}={}){
  const word=normalize(query).slice(0,100);return questions.filter(q=>(!subject||q.subject===subject)&&(!chapter||q.chapter===chapter)&&(!level||q.level===level)&&(!word||normalize(q.prompt+' '+q.chapter+' '+q.subject+' '+q.explanation).includes(word))&&(mode!=='unseen'||!attempts[q.id])&&(mode!=='wrong'||attempts[q.id]?.correct===false));
}
export function practiceSet(questions,{size=10,random=false}={}){
  const selected=[...questions];if(random)for(let i=selected.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[selected[i],selected[j]]=[selected[j],selected[i]];}
  return selected.slice(0,Math.min(selected.length,Math.max(1,Number(size)||10)));
}
