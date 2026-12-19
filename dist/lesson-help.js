export function createLessonHelp(root,onPoint){
  const $=id=>root.querySelector('#'+id),scope=$('help-section'),question=$('help-question'),form=$('help-form'),submit=$('help-submit'),status=$('help-status'),replies=$('help-replies');
  let lesson=null,sequence=0,controller=null,pending=null,currentSection='0';
  const node=(tag,value,cls)=>{const item=document.createElement(tag);if(value!==undefined)item.textContent=value;if(cls)item.className=cls;return item;};
  const friendly=error=>error.name==='TypeError'?'连接中断，问题已保留，可以稍后恢复答疑。':error.message;
  async function read(response){if(!response.headers.get('content-type')?.includes('application/json'))throw new Error('暂时无法连接星伴，问题已保留，请稍后重试或恢复答疑。');try{return await response.json();}catch{throw new Error('星伴返回的内容不完整，问题已保留，请重试或恢复答疑。');}}
  const key=()=>lesson?'xingkong-help-'+lesson.id+'-'+currentSection:'';
  function save(){if(!lesson)return;try{sessionStorage.setItem(key(),JSON.stringify({question:question.value,requestId:pending?.question===question.value?pending.requestId:null}));}catch{}}
  function stop(){sequence++;controller?.abort();controller=null;submit.disabled=false;submit.dataset.unavailable='false';question.disabled=false;question.dataset.unavailable='false';submit.textContent='问星伴';}
  function draft(){pending=null;question.value='';try{const saved=JSON.parse(sessionStorage.getItem(key()));if(saved&&typeof saved.question==='string'){question.value=saved.question;if(/^[a-f0-9-]{36}$/i.test(saved.requestId||''))pending={lessonId:lesson.id,section:Number(scope.value),question:saved.question,requestId:saved.requestId};}}catch{}}
  function render(items){
    replies.replaceChildren();
    for(const [index,item] of items.entries()){
      const detail=node('details',undefined,'help-exchange');detail.open=index===items.length-1;detail.append(node('summary',item.question));
      if(item.content.qualityNote)detail.append(node('p',item.content.qualityNote,'help-evidence-note'));
      detail.append(node('p',item.content.answer));const steps=node('ol');for(const step of item.content.steps)steps.append(node('li',step));detail.append(steps);
      if(item.content.check){const check=node('p',undefined,'help-check');check.append(node('strong','自己想一想：'),document.createTextNode(item.content.check));detail.append(check);}
      const evidence=node('details',undefined,'help-evidence');evidence.append(node('summary','查看本次回答的依据'));
      if(!item.content.evidence.length)evidence.append(node('p','本次没有直接引用依据，请结合教材核对。'));
      for(const source of item.content.evidence){evidence.append(node('strong',source.label),node('blockquote',source.text));}
      if(!item.content.evidence.some(source=>source.kind==='material'))evidence.append(node('p','补充解释：依据为本节AI生成内容，尚无教材原文核对。','help-evidence-note'));
      detail.append(evidence);
      if(item.content.studentEvidence?.length){const work=node('details',undefined,'help-evidence');work.append(node('summary','这次参考了哪些作答'));for(const attempt of item.content.studentEvidence){work.append(node('strong',attempt.question),node('blockquote','你的作答：'+attempt.answer+'\n本次得分：'+attempt.score+'/'+attempt.maxPoints+'\n反馈：'+attempt.feedback));}detail.append(work);}
      const back=node('button','回到对应知识点','quiet help-return');back.type='button';back.addEventListener('click',()=>{const index=item.content.section??Number(scope.value),section=lesson?.content.sections[index];if(section)onPoint(section.knowledgePoint??index);});detail.append(back);replies.append(detail);
    }
  }
  async function restore(){
    if(!lesson)return;stop();const token=sequence;controller=new AbortController();status.textContent='正在恢复本节答疑…';
    try{const response=await fetch('/api/lesson/help?'+new URLSearchParams({lessonId:lesson.id,section:scope.value}),{signal:controller.signal});const data=await read(response);if(token!==sequence)return;if(!response.ok)throw new Error(data.message||'暂时无法恢复答疑。');render(data.items||[]);if(pending&&data.items?.some(item=>item.id===pending.requestId)){question.value='';pending=null;save();}status.textContent=data.items?.length?'本节追问记录已恢复，可以接着问。':'针对这一知识点，说说哪里还不明白。';}catch(error){if(token===sequence&&error.name!=='AbortError')status.textContent=friendly(error);}
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(!lesson||!question.value.trim()||submit.disabled)return;
    const text=question.value.trim();if(!pending||pending.question!==text)pending={lessonId:lesson.id,section:Number(scope.value),question:text,requestId:crypto.randomUUID()};question.value=text;save();
    const token=++sequence;controller?.abort();controller=new AbortController();submit.disabled=true;submit.dataset.unavailable='true';question.disabled=true;question.dataset.unavailable='true';submit.textContent='正在讲解…';status.textContent='正在结合这一节的内容组织讲解…';
    try{
      const response=await fetch('/api/lesson/help',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(pending),signal:controller.signal}),data=await read(response);if(token!==sequence)return;
      if(!response.ok){if(data.attemptStatus==='failed'){pending=null;save();}throw new Error(data.message||'这次答疑未能完成，问题已保留。');}
      render(data.items||[]);question.value='';pending=null;save();status.textContent='可以继续追问，也可以回到正文试着解释一遍。';
    }catch(error){if(token===sequence&&error.name!=='AbortError')status.textContent=friendly(error);}
    finally{if(token===sequence){submit.disabled=false;submit.dataset.unavailable='false';question.disabled=false;question.dataset.unavailable='false';submit.textContent='问星伴';}}
  });
  question.addEventListener('input',save);scope.addEventListener('change',()=>{save();stop();currentSection=scope.value;draft();replies.replaceChildren();if(root.open)restore();});
  root.addEventListener('toggle',()=>{if(root.open&&lesson&&submit.dataset.unavailable!=='true')restore();});$('help-restore').addEventListener('click',()=>{stop();restore();});
  for(const button of root.querySelectorAll('[data-help-prompt]'))button.addEventListener('click',()=>{question.value=button.dataset.helpPrompt;form.requestSubmit();});
  addEventListener('pagehide',()=>{save();stop();});
  function openSection(index){if(!lesson||!Number.isInteger(index)||index<0||index>=lesson.content.sections.length)return;save();stop();scope.value=String(index);currentSection=scope.value;draft();replies.replaceChildren();const wasOpen=root.open;root.open=true;if(wasOpen)restore();root.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});question.focus({preventScroll:true});}
  return {setLesson(record){if(lesson?.id===record.id)return;stop();lesson=record;currentSection='0';scope.replaceChildren();record.content.sections.forEach((item,index)=>scope.add(new Option(`${index+1} · ${item.title}`,String(index))));replies.replaceChildren();draft();if(root.open)restore();},selectPoint(point){if(!lesson)return;const index=lesson.content.sections.findIndex((item,index)=>(item.knowledgePoint??index)===point);if(index<0||scope.value===String(index))return;scope.value=String(index);scope.dispatchEvent(new Event('change'));},explainSelection(selected){if(!lesson||selected.lessonId!==lesson.id||!Number.isInteger(selected.sectionIndex)||!lesson.content.sections[selected.sectionIndex]||typeof selected.quote!=='string'||!selected.quote.trim())return;openSection(selected.sectionIndex);question.value='请用通俗的话解释以下选中的正文，先说它是什么意思，再用一个小例子讲清原因：\n「'+selected.quote.slice(0,1800)+'」'+(selected.quote.length>1800?'\n选中文字较长，本次先讲前1800字。':'');save();form.requestSubmit();},openPoint(point){if(!lesson)return;const index=lesson.content.sections.findIndex((item,index)=>(item.knowledgePoint??index)===point);openSection(index);},openSection,stop};
}
