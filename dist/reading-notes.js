import {paragraphSpans,readingStructure} from './reading-content.js';
const node=(tag,cls,text)=>{const item=document.createElement(tag);if(cls)item.className=cls;if(text!==undefined)item.textContent=text;return item;};
function paragraph(text,start,index,field,focus,tag='p'){
  const item=node(tag,'reading-paragraph');item.tabIndex=-1;Object.assign(item.dataset,{readingSection:String(index),readingField:field,sourceStart:String(start),sourceText:text,focus:JSON.stringify(focus)});paintParagraph(item,[]);return item;
}
function paintParagraph(item,annotations){
  const text=item.dataset.sourceText,base=Number(item.dataset.sourceStart),end=base+text.length;
  const marks=annotations.filter(row=>row.section_index===Number(item.dataset.readingSection)&&row.field===item.dataset.readingField&&row.start_offset<end&&row.end_offset>base);
  const focus=JSON.parse(item.dataset.focus||'[]'),cuts=new Set([0,text.length]);
  for(const range of [...focus.map(([start,end])=>({start_offset:start,end_offset:end})),...marks]){if(range.start_offset<end&&range.end_offset>base){cuts.add(Math.max(0,range.start_offset-base));cuts.add(Math.min(text.length,range.end_offset-base));}}
  const offsets=[...cuts].sort((a,b)=>a-b),fragment=document.createDocumentFragment();
  for(let i=0;i<offsets.length-1;i++){
    const start=base+offsets[i],finish=base+offsets[i+1],own=marks.filter(row=>row.start_offset<finish&&row.end_offset>start),important=focus.some(([a,b])=>a<finish&&b>start);
    let content=document.createTextNode(text.slice(offsets[i],offsets[i+1]));
    if(important){const strong=node('strong','teaching-emphasis');strong.append(content);content=strong;}
    if(own.length){const mark=node('mark','student-mark'+(own.some(row=>row.style==='red')?' student-red':'')+(own.some(row=>row.style==='underline')?' student-underline':''));mark.dataset.annotationId=own.find(row=>row.note)?.id||own[0].id;mark.tabIndex=0;mark.setAttribute('role','button');mark.setAttribute('aria-label',text.slice(offsets[i],offsets[i+1])+(own.some(row=>row.note)?'，有笔记，可按回车查看':'，已标记，可按回车编辑'));mark.title=own.find(row=>row.note)?.note||'我的标记';mark.append(content);content=mark;}
    fragment.append(content);
  }
  item.replaceChildren(fragment);
}
export function renderReadingContent(section,index,terms=[]){
  const {keySentence,subheadings}=readingStructure(section),focus=[],result=[];
  if(keySentence){const start=section.text.indexOf(keySentence);focus.push([start,start+keySentence.length]);}
  const concepts=terms.filter(term=>typeof term.name==='string'&&typeof term.explanation==='string'&&(section.title+' '+section.text).includes(term.name)).slice(0,6);
  if(concepts.length||keySentence){
    const overview=node('section','reading-concepts'),list=node('dl');overview.append(node('h3','','本节知识点'));
    for(const concept of concepts.length?concepts:[{name:section.title,explanation:keySentence}]){
      const row=node('div');row.append(node('dt','',concept.name),node('dd','',concept.explanation));list.append(row);
    }
    overview.append(list);result.push(overview);
  }
  for(const term of terms.map(item=>item.name).filter(name=>typeof name==='string'&&name.length>=2&&name.length<=24).sort((a,b)=>b.length-a.length)){
    if(focus.length>=3)break;const start=section.text.indexOf(term);if(start>=0&&!focus.some(([a,b])=>start<b&&start+term.length>a))focus.push([start,start+term.length]);
  }
  const explanation=node('div','reading-explanation');
  explanation.append(node('h3','reading-subheading','知识点讲解'));
  // The index refers to prose already on screen. It must not rewrite the text
  // nodes or change offsets of saved highlights and notes.
  function termButton(term,caption){
    const button=node('button','quiet reading-return-rule',caption);
    button.type='button';button.dataset.readingTerm=term;
    return button;
  }
  if(section.microPoints?.length) {
    const entries=node('details','reading-micro-index');
    entries.append(node('summary','',`本段索引 · ${section.microPoints.length} 个细节`));
    const items=node('div','');
    for(const row of section.microPoints)items.append(termButton(row.term,row.kind+' · '+row.term));
    entries.append(items);explanation.append(entries);
  }
  for(const span of paragraphSpans(section.text)){const heading=subheadings.find(item=>item.offset===span.start);if(heading)explanation.append(node('h3','reading-subheading',heading.title));explanation.append(paragraph(span.text,span.start,index,'text',focus));}
  if(section.reasoning?.question && section.reasoning.solution){
    const exercise=node('div','lesson-reasoning'), answer=node('details');
    answer.append(node('summary','','核对推导'),node('p','',section.reasoning.solution));
    if(section.reasoning.basedOn)answer.append(termButton(section.reasoning.basedOn,'回看：'+section.reasoning.basedOn));
    exercise.append(node('strong','','换个条件'),node('p','',section.reasoning.question),answer);
    explanation.append(exercise);
  }
  result.push(explanation);
  const example=node('section','worked-example');example.append(node('h3','','跟着例子走一遍'));
  const text=section.example,code=/```[^\r\n`]*\r?\n([\s\S]*?)```/g,matches=[...text.matchAll(code)];
  function prose(value,base){for(const span of paragraphSpans(value))example.append(paragraph(span.text,base+span.start,index,'example',[]));}
  if(matches.length){let cursor=0;for(const match of matches){prose(text.slice(cursor,match.index),cursor);example.append(paragraph(match[1],text.indexOf(match[1],match.index),index,'example',[],'pre'));cursor=match.index+match[0].length;}prose(text.slice(cursor),cursor);}
  else if(/(?:^|\n)\s*(?:public\s+(?:class|static)|import\s+[\w.*]+;|def\s+\w+\(|#include\s*[<"]|class\s+\w+\s*[{:])/.test(text))example.append(paragraph(text,0,index,'example',[],'pre'));
  else prose(text,0);
  result.push(example);if(section.selfCheck){const check=node('section','reading-self-check'),answer=node('details');check.append(node('h3','','先自己想一想'),node('p','',section.selfCheck.question));answer.append(node('summary','','展开核对'),node('p','',section.selfCheck.answer));if(section.selfCheck.basedOn)answer.append(termButton(section.selfCheck.basedOn,'回看：'+section.selfCheck.basedOn));check.append(answer);result.push(check);}return result;
}
const targetOf=row=>({id:row.id,lessonId:row.lesson_id,sectionIndex:row.section_index,field:row.field,start:row.start_offset,end:row.end_offset,quote:row.quote,style:row.style,note:row.note,version:row.version});
export function createReadingNotes(root,content,{beforeNavigate=()=>{},onNotice=()=>{},onExplain=()=>{}}={}){
  root.innerHTML='<summary>我的划线与笔记 <span class="reading-notes-count">0</span></summary><div class="reading-notes-body"><p class="reading-notes-message" role="status" aria-live="polite"></p><div class="reading-notes-actions"><button type="button" class="quiet" data-reload>刷新笔记</button><button type="button" class="quiet" data-restore hidden>继续未保存笔记</button><button type="button" class="quiet" data-undo hidden>撤销移除</button></div><div class="reading-notes-list"></div></div>';
  const toolbar=node('div','reading-selection');toolbar.setAttribute('popover','manual');toolbar.setAttribute('role','toolbar');toolbar.setAttribute('aria-label','选中文字的操作');toolbar.hidden=true;
  toolbar.innerHTML='<button type="button" data-explain>讲解</button><button type="button" data-underline>划线</button><button type="button" data-red>标红</button><button type="button" data-note>记笔记</button><button type="button" data-close>取消</button>';
  document.body.append(toolbar);
  const editor=node('form','reading-note-editor');editor.hidden=true;editor.innerHTML='<h3>写下你的理解</h3><blockquote></blockquote><label>我的笔记<textarea rows="3" maxlength="3000" placeholder="用自己的话解释，或写下还不明白的地方"></textarea></label><div class="reading-editor-actions"><button class="solid" type="submit">保存笔记</button><button class="quiet" type="button" data-cancel>稍后再写</button></div><p role="status" aria-live="polite"></p>';
  const message=root.querySelector('.reading-notes-message'),list=root.querySelector('.reading-notes-list'),textarea=editor.querySelector('textarea'),editorMessage=editor.querySelector('[role=status]'),restoreButton=root.querySelector('[data-restore]'),undoButton=root.querySelector('[data-undo]');
  let lesson=null,annotations=[],pending=null,editing=null,removed=null,busy=false,epoch=0,loadSequence=0,selectionTimer=null,controller=new AbortController(),drafts={};
  const key=()=>`xingkong-reading-notes:${lesson.id}`;
  function remember(target){if(!lesson||!target)return;drafts[target.id]={...target};try{sessionStorage.setItem(key(),JSON.stringify(drafts));}catch{message.textContent='浏览器暂存空间不足，请及时保存到账号。';}restoreButton.hidden=!Object.keys(drafts).length;}
  function forget(id){delete drafts[id];try{sessionStorage.setItem(key(),JSON.stringify(drafts));}catch{}restoreButton.hidden=!Object.keys(drafts).length;}
  function controls(){for(const item of [...root.querySelectorAll('button'),...editor.querySelectorAll('button,textarea'),...toolbar.querySelectorAll('button')]){item.disabled=busy;item.dataset.unavailable=String(busy);}}
  function say(value,announce=false){message.textContent=value;if(announce)onNotice(value);}
  async function api(path,options={}){
    try{const response=await fetch('/api/lesson/annotations'+path,{...options,credentials:'same-origin',headers:{'Content-Type':'application/json'},signal:AbortSignal.any([controller.signal,AbortSignal.timeout(15000)])});const data=await response.json();if(!response.ok){const error=Error(data.message||'笔记操作未完成，请稍后重试。');error.status=response.status;throw error;}return data;}catch(error){if(error.name==='AbortError'||/[\u4e00-\u9fff]/.test(error.message))throw error;throw Error('连接暂时中断，草稿已保留。可稍后重试保存。');}
  }
  function paint(){const valid=annotations.filter(row=>lesson?.content.sections[row.section_index]?.[row.field]?.slice(row.start_offset,row.end_offset)===row.quote);for(const item of content.querySelectorAll('[data-source-text]'))paintParagraph(item,valid);}
  function hideToolbar(){clearTimeout(selectionTimer);if(toolbar.matches(':popover-open'))toolbar.hidePopover();toolbar.hidden=true;}
  function hideEditor(){if(editing){editing.note=textarea.value;remember(editing);}editor.hidden=true;editor.remove();editing=null;}
  function locate(target){if(lesson.content.sections[target.sectionIndex]?.[target.field]?.slice(target.start,target.end)!==target.quote)return null;return [...content.querySelectorAll('[data-source-text]')].find(item=>Number(item.dataset.readingSection)===target.sectionIndex&&item.dataset.readingField===target.field&&Number(item.dataset.sourceStart)<=target.start&&Number(item.dataset.sourceStart)+item.dataset.sourceText.length>target.start);}
  function openEditor(target){
    if(busy)return;beforeNavigate(target);hideToolbar();hideEditor();const current=annotations.find(row=>row.id===target.id),draft=drafts[target.id];
    editing={...(current?targetOf(current):target),...(draft?{note:draft.note,style:draft.style}:{})};
    const anchor=locate(editing);if(!anchor){say('这条草稿对应的原文暂时不可见，请返回原章节后继续。');editing=null;return;}
    anchor.after(editor);editor.querySelector('blockquote').textContent=editing.quote;textarea.value=editing.note||'';
    editorMessage.textContent=draft?.version&&current&&draft.version!==current.version?'输入框保留了本地草稿。账号笔记已有更新，请与“我的划线与笔记”中的内容核对后保存。':'笔记保存到当前账号；未保存内容会在本浏览器暂存。';
    editor.hidden=false;remember(editing);editor.scrollIntoView({block:'nearest',behavior:'instant'});textarea.focus({preventScroll:true});
  }
  function render(){
    root.querySelector('.reading-notes-count').textContent=String(annotations.length);list.replaceChildren();
    if(!annotations.length)list.append(node('p','reading-notes-empty','选中文字即可划线、标红或记笔记。'));
    let group=null;
    for(const row of [...annotations].sort((a,b)=>a.section_index-b.section_index||a.start_offset-b.start_offset)){
      const item=node('article','reading-note-row'),heading=lesson.content.sections[row.section_index]?.title||'本章笔记';if(group!==row.section_index){list.append(node('h3','reading-note-group-title',heading));group=row.section_index;}item.append(node('blockquote','',row.quote));if(row.note)item.append(node('p','reading-note-text',row.note));
      const actions=node('div','reading-notes-actions');for(const [label,action] of [['回到原文',()=>{const target=targetOf(row);beforeNavigate(target);const anchor=locate(target);anchor?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});anchor?.focus({preventScroll:true});}],['编辑笔记',()=>openEditor(targetOf(row))],['移除',()=>remove(row)]]){const button=node('button','quiet',label);button.type='button';button.addEventListener('click',action);actions.append(button);}item.append(actions);list.append(item);
    }
    restoreButton.hidden=!Object.keys(drafts).length;undoButton.hidden=!removed;paint();controls();
  }
  async function load(){if(!lesson)return;const token=epoch,sequence=++loadSequence;say('正在读取账号笔记…');try{const data=await api('?lessonId='+lesson.id);if(token!==epoch||sequence!==loadSequence)return;annotations=data.items;render();say('划线与笔记已同步到当前账号。');}catch(error){if(token===epoch)say(error.message);}}
  async function save(target){
    if(busy)return;remember(target);busy=true;const token=epoch;loadSequence++;controls();if(editing)editorMessage.textContent='正在保存到账号…';else say('正在保存标记…');
    try{const data=await api(target.version?'/'+target.id:'',{method:target.version?'PATCH':'POST',body:JSON.stringify(target)});if(token!==epoch)return;const index=annotations.findIndex(row=>row.id===data.annotation.id);if(index<0)annotations.push(data.annotation);else annotations[index]=data.annotation;forget(target.id);if(editing?.id===target.id){editing=null;editor.hidden=true;editor.remove();}hideToolbar();window.getSelection()?.removeAllRanges();render();say(target.note?'笔记已保存到当前账号。':'标记已保存到当前账号。',true);}catch(error){if(token===epoch){say(error.message,true);if(editing)editorMessage.textContent=error.message;if(error.status===409)await load();}}finally{if(token===epoch){busy=false;controls();}}
  }
  async function remove(row){if(busy)return;busy=true;const token=epoch;loadSequence++;controls();removed=row;try{await api('/'+row.id+'?version='+row.version,{method:'DELETE'});if(token!==epoch)return;annotations=annotations.filter(item=>item.id!==row.id);if(editing?.id===row.id)hideEditor();render();say('已移除，可撤销这次操作。');}catch(error){if(token===epoch){say(error.message);undoButton.hidden=false;}}finally{if(token===epoch){busy=false;controls();}}
  }
  function selected(){
    if(!lesson||busy||!editor.hidden||document.activeElement?.closest('.reading-selection'))return;
    const selection=window.getSelection();if(!selection||selection.isCollapsed||!selection.rangeCount){hideToolbar();return;}
    const range=selection.getRangeAt(0),closest=value=>(value.nodeType===Node.ELEMENT_NODE?value:value.parentElement)?.closest('[data-source-text]'),first=closest(range.startContainer),last=closest(range.endContainer);
    if(!first||!last||!content.contains(first)||!content.contains(last)||first.dataset.readingSection!==last.dataset.readingSection||first.dataset.readingField!==last.dataset.readingField){hideToolbar();return;}
    function offset(element,container,value){const part=document.createRange();part.selectNodeContents(element);part.setEnd(container,value);return Number(element.dataset.sourceStart)+part.toString().length;}
    let start=offset(first,range.startContainer,range.startOffset),end=offset(last,range.endContainer,range.endOffset),sectionIndex=Number(first.dataset.readingSection),field=first.dataset.readingField;const source=lesson.content.sections[sectionIndex][field];while(start<end&&/\s/.test(source[start]))start++;while(end>start&&/\s/.test(source[end-1]))end--;
    if(end<=start||end-start>2000){hideToolbar();if(end-start>2000)say('每次请选择不超过2000字的内容。');return;}
    const previous=annotations.find(row=>row.section_index===sectionIndex&&row.field===field&&row.start_offset===start&&row.end_offset===end);
    pending=previous?targetOf(previous):{id:crypto.randomUUID(),lessonId:lesson.id,sectionIndex,field,start,end,quote:source.slice(start,end),style:'underline',note:''};
    toolbar.hidden=false;if(toolbar.showPopover&&!toolbar.matches(':popover-open'))toolbar.showPopover();
    const rect=range.getBoundingClientRect(),width=toolbar.getBoundingClientRect().width,height=toolbar.getBoundingClientRect().height;if(rect.bottom<90||rect.top>innerHeight){hideToolbar();return;}
    toolbar.style.left=Math.max(12,Math.min(innerWidth-width-12,rect.left+(rect.width-width)/2))+'px';toolbar.style.top=Math.max(90,Math.min(innerHeight-height-12,rect.bottom+10))+'px';
  }
  document.addEventListener('selectionchange',()=>{clearTimeout(selectionTimer);selectionTimer=setTimeout(selected,160);});
  toolbar.addEventListener('pointerdown',event=>event.preventDefault());
  toolbar.querySelector('[data-explain]').addEventListener('click',()=>{if(!pending)return;const selected={...pending};hideToolbar();window.getSelection()?.removeAllRanges();onExplain(selected);});
  toolbar.querySelector('[data-underline]').addEventListener('click',()=>{if(pending)save({...pending,style:'underline'});});toolbar.querySelector('[data-red]').addEventListener('click',()=>{if(pending)save({...pending,style:'red'});});toolbar.querySelector('[data-note]').addEventListener('click',()=>{if(pending)openEditor(pending);});toolbar.querySelector('[data-close]').addEventListener('click',()=>{hideToolbar();window.getSelection()?.removeAllRanges();});
  content.addEventListener('click',event=>{const mark=event.target.closest('[data-annotation-id]');if(mark&&window.getSelection()?.isCollapsed){const row=annotations.find(item=>item.id===mark.dataset.annotationId);if(row)openEditor(targetOf(row));}});
  content.addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key)&&event.target.matches('[data-annotation-id]')){event.preventDefault();const row=annotations.find(item=>item.id===event.target.dataset.annotationId);if(row)openEditor(targetOf(row));}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){hideToolbar();if(!editor.hidden)hideEditor();}if(event.altKey&&event.key.toLowerCase()==='m'){selected();if(!toolbar.hidden){event.preventDefault();toolbar.querySelector('button').focus();}}});
  document.addEventListener('pointerdown',event=>{if(!toolbar.contains(event.target)&&!content.contains(event.target))hideToolbar();});function reposition(){hideToolbar();selectionTimer=setTimeout(selected,180);}window.addEventListener('scroll',reposition,{passive:true});window.addEventListener('resize',reposition);
  textarea.addEventListener('input',()=>{if(editing){editing.note=textarea.value;remember(editing);}});editor.addEventListener('submit',event=>{event.preventDefault();if(editing)save({...editing,note:textarea.value});});editor.querySelector('[data-cancel]').addEventListener('click',()=>{hideEditor();say('未保存笔记已在本浏览器暂存，可在“我的划线与笔记”中继续。');});
  root.querySelector('[data-reload]').addEventListener('click',load);restoreButton.addEventListener('click',()=>{const draft=Object.values(drafts).at(-1);if(draft)openEditor(draft);});undoButton.addEventListener('click',async()=>{if(!removed)return;const target=targetOf(removed);delete target.version;await save(target);if(annotations.some(row=>row.id===target.id)){removed=null;undoButton.hidden=true;}});
  window.addEventListener('pagehide',()=>stop());
  function stop(){hideEditor();hideToolbar();epoch++;controller.abort();controller=new AbortController();busy=false;controls();}
  return {stop,dismissSelection(){hideToolbar();window.getSelection()?.removeAllRanges();},setLesson(record){const changed=lesson?.id!==record.id;if(changed){stop();lesson=record;annotations=[];removed=null;try{drafts=JSON.parse(sessionStorage.getItem(key())||'{}');}catch{drafts={};}render();load();}else{paint();if(editing&&!editor.hidden){const anchor=locate(editing);anchor?.after(editor);}}}};
}
