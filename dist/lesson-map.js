const sentences=text=>String(text||'').split(/\r?\n/).flatMap(paragraph=>[...new Intl.Segmenter('zh-CN',{granularity:'sentence'}).segment(paragraph)].map(item=>item.segment.trim())).filter(Boolean);
const label=text=>Array.from(String(text).replace(/\s+/g,' ').trim()).slice(0,24).join('')+(Array.from(String(text).replace(/\s+/g,' ').trim()).length>24?'…':'');
export function buildLessonMap(lesson,selectedSection=0){
  const branches=[],generated=Array.isArray(lesson.sections);
  const item=(text,source,title=label(text))=>({title,text,source});
  if(generated){
    const points=new Map((lesson.chapterPoints||[]).map((title,index)=>[index,{title,items:[],point:index}]));
    lesson.sections.forEach((section,index)=>{
      const point=section.knowledgePoint??index;if(!points.has(point))points.set(point,{title:section.title,items:[],point});
      const branch=points.get(point);
      for(const quote of sentences(section.text))branch.items.push(item(quote,{field:'text',sectionIndex:index,point,quote}));
      if(section.example)branch.items.push(item(section.example,{field:'example',sectionIndex:index,point,quote:section.example},'对应示例 · '+section.title));
      for(const [key,title]of [['meaning','知识提炼'],['reason','原理解释'],['example','案例分析'],['boundary','适用与易错']])if(section.recap?.[key])branch.items.push(item(section.recap[key],{field:'recap',sectionIndex:index,point,quote:section.recap[key]},title+' · '+section.title));
    });
    branches.push(...points.values());
  }else{
    if(lesson.concepts?.length)branches.push({title:'本课知识点',items:lesson.concepts.map(concept=>item(concept.definition,{field:'term',quote:concept.title},concept.title))});
    branches.push({title:'核心知识',items:(lesson.paragraphs||[]).flatMap((paragraph,index)=>sentences(paragraph).map(quote=>item(quote,{field:'text',paragraphIndex:index,quote})))});
    if(lesson.readingNote)branches.at(-1).items.push(item(lesson.readingNote,{field:'text',quote:lesson.readingNote},'教材对读补充'));
    if(!lesson.guidedExample&&!lesson.compact&&lesson.walkthrough?.length)branches.push({title:'示例怎样执行',items:lesson.walkthrough.map(quote=>item(quote,{field:'walkthrough',quote}))});
    if(!lesson.guidedExample&&!lesson.compact&&lesson.variation)branches.push({title:'对比例子',items:[item(lesson.variation.explanation,{field:'comparison',quote:lesson.variation.explanation},'改动与原因'),item(lesson.variation.code,{field:'comparison',quote:lesson.variation.code},'对比完整代码'),item(lesson.variation.output,{field:'output',quote:lesson.variation.output},'改动后的结果')]});
    const tokens=(lesson.tokens||[]).map(([name,meaning],index)=>item(name+'：'+meaning,{field:'token',tokenIndex:index,quote:meaning},name));
    if(tokens.length)branches.push({title:'代码写法',items:tokens});
    const example=lesson.guidedSource||lesson.example;
    if(example)branches.push({title:'对应示例',items:[item(example,{field:'example',quote:example},'本节完整示例'),...(lesson.exampleNote?[item(lesson.exampleNote,{field:'note',quote:lesson.exampleNote},'示例说明')]:[]),...(lesson.expectedOutput?[item(lesson.expectedOutput,{field:'output',quote:lesson.expectedOutput},'示例运行结果')]:[])]});
  }
  const terms=(lesson.terms||[]).map(term=>Array.isArray(term)?{name:term[0],explanation:term[1]}:term).filter(term=>term?.name&&term.explanation);
  const existing=new Set((lesson.tokens||[]).map(([name,meaning])=>name+'：'+meaning));
  const definitions=terms.filter(term=>!existing.has(term.name+'：'+term.explanation)).map(term=>item(term.name+'：'+term.explanation,{field:'term',quote:term.name},term.name));
  if(definitions.length)branches.push({title:'术语解释',items:definitions});
  if(lesson.pitfalls?.length)branches.push({title:'易错边界',items:lesson.pitfalls.map(pitfall=>item([pitfall.mistake,pitfall.reason,pitfall.correction].filter(Boolean).join('\n'),{field:'pitfall',quote:pitfall.mistake},pitfall.mistake))});
  const goals=[...new Set([...(lesson.objectives||[lesson.objective].filter(Boolean)),lesson.takeaway].filter(Boolean))];if(goals.length)branches.unshift({title:'目标与小结',items:goals.map(goal=>item(goal,{field:'goal',quote:goal}))});
  return {title:lesson.title,scope:generated?'本章':'本节',selectedPoint:generated?(lesson.sections[selectedSection]?.knowledgePoint??selectedSection):null,branches};
}

export function renderLessonMap(map,onLocate){
  const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
  const root=el('section','lesson-knowledge-map'),heading=el('div','knowledge-map-heading'),title=el('h3','',map.scope+'全部知识点思维导图'),expand=el('button','knowledge-map-expand','展开全部'),zoom=el('button','knowledge-map-zoom','放大思维导图'),actions=el('div','knowledge-map-actions');expand.type='button';zoom.type='button';zoom.setAttribute('aria-haspopup','dialog');actions.append(expand,zoom);heading.append(title,actions);
  const hint=el('p','knowledge-map-hint','节点依据'+map.scope+'教材整理。点击节点查看原文，可定位到对应讲解。');
  const viewport=el('div','knowledge-map-viewport');viewport.tabIndex=0;viewport.setAttribute('aria-label',map.scope+'知识点思维导图，可滚动查看');
  const tree=el('div','knowledge-map-tree'),canvas=el('div','knowledge-map-canvas'),center=el('strong','knowledge-map-root',map.title),list=el('div','knowledge-map-branches');
  const directions=['north','south','west','east'],arms=directions.map(direction=>{const arm=el('ul','knowledge-map-arm');arm.dataset.direction=direction;list.append(arm);return arm;});
  const links=document.createElementNS('http://www.w3.org/2000/svg','svg');links.classList.add('knowledge-map-links');links.setAttribute('aria-hidden','true');tree.append(links,center,list);canvas.append(tree);viewport.append(canvas);
  const source=el('div','knowledge-map-source');source.hidden=true;const quote=el('pre',''),locate=el('button','knowledge-map-locate','定位正文');locate.type='button';source.append(el('strong','','教材原文'),quote,locate);
  const content=el('div','knowledge-map-content'),dialog=el('dialog','knowledge-map-dialog'),viewerHeader=el('div','knowledge-map-viewer-header'),viewerBody=el('div','knowledge-map-viewer-body'),close=el('button','knowledge-map-close','返回课程');close.type='button';close.autofocus=true;dialog.setAttribute('aria-label',map.title+' · 知识点思维导图大图');
  const controls=el('div','knowledge-map-viewer-actions'),smaller=el('button','knowledge-map-close','−'),larger=el('button','knowledge-map-close','＋'),fit=el('button','knowledge-map-close','看全图'),percentage=el('output','knowledge-map-percentage','100%');
  for(const button of [smaller,larger,fit])button.type='button';smaller.setAttribute('aria-label','缩小思维导图');larger.setAttribute('aria-label','放大思维导图');percentage.setAttribute('aria-label','导图缩放比例');controls.append(smaller,percentage,larger,fit,close);viewerHeader.append(el('strong','',map.title+' · 思维导图'),controls);dialog.append(viewerHeader,viewerBody);
  viewerHeader.querySelector('strong').append(el('small','knowledge-map-viewer-help','拖动查看四周 · 点击节点阅读解释'));viewport.setAttribute('aria-label',map.scope+'知识导图，可拖动、滑动或使用方向键查看四周');
  let expanded=false,navigating=false,position,branchState=[],scale=1,fitting=true,overview=false;
  function resize(value){scale=Math.max(.001,Math.min(3,value));tree.style.transform='scale('+scale+')';canvas.style.width=tree.offsetWidth*scale+'px';canvas.style.height=tree.offsetHeight*scale+'px';percentage.textContent=Math.round(scale*100)+'%';smaller.disabled=scale<=.001;larger.disabled=scale>=3;}
  function connect(){
    links.replaceChildren();links.setAttribute('viewBox','0 0 '+tree.offsetWidth+' '+tree.offsetHeight);
    const bounds=tree.getBoundingClientRect(),rect=node=>{const r=node.getBoundingClientRect();return{x:(r.left-bounds.left)/scale,y:(r.top-bounds.top)/scale,w:r.width/scale,h:r.height/scale};},c=rect(center);
    arms.forEach((arm,index)=>{if(!arm.children.length)return;const a=rect(arm),vertical=index<2,start=vertical?[c.x+c.w/2,c.y+(index===0?0:c.h)]:[c.x+(index===2?0:c.w),c.y+c.h/2],end=vertical?[a.x+a.w/2,a.y+(index===0?a.h:0)]:[a.x+(index===2?a.w:0),a.y+a.h/2],middle=(start[vertical?1:0]+end[vertical?1:0])/2,path=document.createElementNS(links.namespaceURI,'path');path.setAttribute('d',vertical?`M${start} C${start[0]},${middle} ${end[0]},${middle} ${end}`:`M${start} C${middle},${start[1]} ${middle},${end[1]} ${end}`);links.append(path);});
  }
  function fitTree(){
    if(!expanded||!fitting)return;
    const style=getComputedStyle(viewport),width=viewport.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight),height=viewport.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
    resize(Math.max(overview?0:.85,Math.min(1,width/tree.offsetWidth,height/tree.offsetHeight)));connect();viewport.scrollTo({left:Math.max(0,(canvas.offsetWidth-width)/2),top:Math.max(0,(canvas.offsetHeight-height)/2)});
  }
  const observer=new ResizeObserver(fitTree);
  const changeZoom=factor=>{fitting=false;const x=(viewport.scrollLeft+viewport.clientWidth/2)/scale,y=(viewport.scrollTop+viewport.clientHeight/2)/scale;resize(scale*factor);viewport.scrollTo(x*scale-viewport.clientWidth/2,y*scale-viewport.clientHeight/2);};
  smaller.addEventListener('click',()=>changeZoom(1/1.25));larger.addEventListener('click',()=>changeZoom(1.25));fit.addEventListener('click',()=>{fitting=true;overview=true;fitTree();});
  let drag;
  viewport.addEventListener('pointerdown',event=>{if(!expanded||event.pointerType!=='mouse'||event.button!==0||event.target.closest('button,summary'))return;drag={x:event.clientX,y:event.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};viewport.setPointerCapture(event.pointerId);viewport.classList.add('is-dragging');event.preventDefault();});
  viewport.addEventListener('pointermove',event=>{if(drag)viewport.scrollTo(drag.left+drag.x-event.clientX,drag.top+drag.y-event.clientY);});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(type,()=>{drag=null;viewport.classList.remove('is-dragging');});
  function restore(){
    if(!expanded)return;expanded=false;drag=null;viewport.classList.remove('is-dragging');observer.disconnect();tree.style.removeProperty('transform');canvas.style.removeProperty('width');canvas.style.removeProperty('height');branchState.forEach(([details,open])=>{details.open=open;});root.insertBefore(content,dialog);zoom.hidden=false;viewport.scrollTop=position.top;viewport.scrollLeft=position.left;
    if(!navigating&&root.isConnected){zoom.focus({preventScroll:true});window.scrollTo({left:position.x,top:position.y,behavior:'instant'});}navigating=false;
  }
  zoom.addEventListener('click',()=>{position={x:window.scrollX,y:window.scrollY,top:viewport.scrollTop,left:viewport.scrollLeft};branchState=[...list.querySelectorAll('details')].map(details=>[details,details.open]);for(const [details]of branchState)details.open=true;expanded=true;fitting=true;overview=false;zoom.hidden=true;viewerBody.append(content);dialog.showModal();fitTree();observer.observe(viewport);});
  close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',restore);
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();});
  let selected=null;
  const ranked=[...map.branches].sort((a,b)=>b.items.reduce((n,item)=>n+1+item.title.length/25,0)-a.items.reduce((n,item)=>n+1+item.title.length/25,0));
  for(const branch of map.branches){
    const row=el('li','knowledge-map-branch'),details=el('details',''),summary=el('summary','',branch.title),leaves=el('ul','knowledge-map-leaves');
    const rank=ranked.indexOf(branch),armIndex=rank<4?rank:2+rank%2;row.style.setProperty('--map-columns',String(armIndex<2?Math.min(4,Math.max(1,Math.ceil(branch.items.length/3))):Math.min(3,Math.max(1,branch.items.length))));
    const count=el('span','knowledge-map-count',branch.items.length+' 个知识点');summary.append(count);
    details.open=map.selectedPoint==null||branch.point===map.selectedPoint;details.append(summary,leaves);row.append(details);arms[armIndex].append(row);
    if(!branch.items.length)leaves.append(el('li','knowledge-map-missing','教材尚未展开此知识点'));
    for(const item of branch.items){const leaf=el('li',''),button=el('button','knowledge-map-node',label(item.title));button.type='button';button.title=item.text;button.setAttribute('aria-label',item.title);
      button.addEventListener('click',()=>{if(expanded)fitting=false;for(const old of root.querySelectorAll('[aria-pressed]'))old.removeAttribute('aria-pressed');button.setAttribute('aria-pressed','true');source.hidden=false;quote.textContent=item.text;selected=item.source;locate.hidden=['goal','output','pitfall','term','note','recap'].includes(selected.field);});leaf.append(button);leaves.append(leaf);}
  }
  const sync=()=>{expand.textContent=[...list.querySelectorAll('details')].every(node=>node.open)?'收起分支':'展开全部';if(expanded){if(fitting)fitTree();else{resize(scale);connect();}}};
  list.addEventListener('toggle',sync,true);expand.addEventListener('click',()=>{const open=![...list.querySelectorAll('details')].every(node=>node.open);for(const details of list.querySelectorAll('details'))details.open=open;sync();});sync();
  locate.addEventListener('click',()=>{if(!selected)return;if(dialog.open){navigating=true;dialog.close();restore();}onLocate(selected);});content.append(heading,hint,viewport,source);root.append(content,dialog);return root;
}
