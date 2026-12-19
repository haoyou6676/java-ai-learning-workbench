const labels={cad:'三维观察',image:'图解图片',video:'讲解视频',draft:'需求已保存',dispatching:'等待服务器确认',queued:'排队中',running:'生成中',completed:'作品已返回',failed:'本次未完成'};
const active=row=>['dispatching','queued','running'].includes(row.status);
const el=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;};
export function createLearningTools(root){
  const body=root.querySelector('.tools-body');
  body.innerHTML='<p class="tools-caption">选一个知识点，用模型、图解或讲解视频辅助理解，再留下自己的观察。</p><p class="tools-service" role="status"></p><form class="tools-form"><div class="tools-pair"><label>本次知识点<select name="knowledgePoint"></select></label><label>实践方式<select name="mode"><option value="cad">三维观察</option><option value="image">图解图片</option><option value="video">讲解视频</option></select></label></div><label>希望看懂或尝试什么？<textarea name="goal" rows="2" maxlength="1200" required placeholder="例如：分开看各个部件，理解它们怎样配合"></textarea></label><details class="tools-options"><summary>补充想法（可选）</summary><label>呈现要求<textarea name="constraints" rows="2" maxlength="1200" placeholder="例如：标出部件名称；视频用白话讲，带中文配音和字幕"></textarea></label><label>我的尝试或猜想<textarea name="attempt" rows="2" maxlength="1200" placeholder="先写下你准备怎么做，之后可以和结果对照"></textarea></label></details><button type="submit" class="solid">保存实践需求</button></form><p class="tools-message" role="status" aria-live="polite"></p><details class="tools-demo"><summary>先试试：旋转和分件观察</summary><div class="tools-demo-view"></div><p class="tools-caption">这是独立的交互示例，用来体验三维操作，不是本章生成的教材。</p></details><section class="tools-records" aria-label="本章实践记录"><h3>本章实践记录</h3><div class="tools-task-list"></div><button type="button" class="quiet tools-more" hidden>更早的记录</button></section>';
  const form=body.querySelector('form'),service=body.querySelector('.tools-service'),message=body.querySelector('.tools-message'),list=body.querySelector('.tools-task-list'),demo=body.querySelector('.tools-demo'),more=body.querySelector('.tools-more');
  let lesson=null,tasks=[],status={modes:[]},busy=false,epoch=0,controller=new AbortController(),timer=null,cursor=null,pending=null,loading=false;
  const viewers=new Map(),reflectionDrafts=new Map();
  const field=name=>form.elements.namedItem(name),draftKey=()=>`xingkong-learning-tools:${lesson.id}`;
  function storage(){try{sessionStorage.setItem(draftKey(),JSON.stringify({knowledgePoint:field('knowledgePoint').value,mode:field('mode').value,goal:field('goal').value,constraints:field('constraints').value,attempt:field('attempt').value,pending}));}catch{}}
  function controls(){
    for(const node of body.querySelectorAll('button,input,select,textarea')){
      const unavailable=busy||(node.dataset.start==='true'&&!status.modes.includes(tasks.find(row=>row.id===node.closest('[data-task-id]')?.dataset.taskId)?.mode))||node.dataset.viewerDisabled==='true';
      node.dataset.unavailable=String(unavailable);node.disabled=unavailable;
    }
    form.querySelector('[type="submit"]').textContent=busy?'正在保存或读取…':'保存实践需求';
    body.setAttribute('aria-busy',String(busy));
  }
  async function api(path,options={}){
    try{const response=await fetch('/api/learning-tools/'+path,{...options,credentials:'same-origin',headers:{'Content-Type':'application/json'},signal:AbortSignal.any([controller.signal,AbortSignal.timeout(20000)])});
    const data=await response.json();if(!response.ok)throw Error(data.error?.message||data.error||data.message||'实践操作未完成，请稍后重试。');return data;}catch(error){if(error.name==='AbortError'||/[\u4e00-\u9fff]/.test(error.message))throw error;throw Error('连接暂时中断，已保存的需求不会丢失，请稍后刷新或重试。');}
  }
  function upsert(row){const index=tasks.findIndex(item=>item.id===row.id);if(index<0)tasks.unshift(row);else tasks[index]=row;renderTasks();}
  function artifactUrl(row,asset){return `/api/learning-tools/tasks/${row.id}/artifacts/${asset.id}`;}
  async function model(host,options,key){
    const token=epoch;host.textContent='正在打开三维观察…';
    try{const {createLearningModel}=await import('./model-viewer.bundle.js');if(token!==epoch||!root.open||!host.isConnected||!host.closest('details').open)return;host.replaceChildren();const viewer=await createLearningModel(host,options);if(token!==epoch||!root.open||!host.isConnected||!host.closest('details').open){viewer.dispose();return;}viewers.get(key)?.dispose();viewers.set(key,viewer);for(const input of host.querySelectorAll('input,select'))if(input.disabled)input.dataset.viewerDisabled='true';controls();}catch(error){if(token===epoch){host.textContent=/[\u4e00-\u9fff]/.test(error.message)?error.message:'当前浏览器暂时无法打开三维观察，可下载模型查看。';}}
  }
  function artifacts(container,row){
    const assets=JSON.parse(row.artifacts_json||'[]');container.replaceChildren();if(!assets.length)return;
    container.append(el('p','tools-caption','AI 生成的学习辅助材料，可结合本章知识点核对。'));
    for(const asset of assets){
      const url=artifactUrl(row,asset);
      if(asset.kind==='image'){const image=el('img','tool-image');image.src=url;image.alt=asset.name;image.loading='lazy';container.append(image);}
      if(asset.kind==='video'){
        const video=el('video','tool-video');video.controls=true;video.preload='none';video.playsInline=true;video.src=url;
        for(const caption of assets.filter(item=>item.kind==='caption')){const track=el('track');track.kind='subtitles';track.srclang='zh';track.label='中文字幕';track.default=true;track.src=artifactUrl(row,caption);video.append(track);}container.append(video);
      }
      if(asset.kind==='audio'){const audio=el('audio');audio.controls=true;audio.preload='none';audio.src=url;container.append(audio);}
      if(asset.kind==='model'){
        const details=el('details','tool-model'),host=el('div','tool-model-view'),key=row.id+asset.id;details.append(el('summary','','旋转观察模型'),host);
        details.addEventListener('toggle',async()=>{if(!details.open){viewers.get(key)?.dispose();viewers.delete(key);return;}const token=epoch;host.textContent='正在读取模型…';try{const response=await fetch(url,{credentials:'same-origin',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(30000)])});if(!response.ok)throw Error('模型暂时无法读取，请稍后重试。');const buffer=await response.arrayBuffer();if(token!==epoch||!details.open)return;await model(host,{buffer},key);if(!details.open){viewers.get(key)?.dispose();viewers.delete(key);}}catch(error){if(token===epoch&&details.open)host.textContent=/[\u4e00-\u9fff]/.test(error.message)?error.message:'模型暂时无法读取，请稍后重试或下载查看。';}});container.append(details);
      }
      const link=el('a','tool-download','下载 '+asset.name);link.href=url;link.download=asset.name;container.append(link);
    }
  }
  function renderTasks(){
    for(const empty of list.querySelectorAll('.tools-empty'))empty.remove();
    if(!tasks.length)list.append(el('p','tools-empty','还没有实践记录。先保存一个想观察或尝试的问题。'));
    for(const row of tasks){
      let card=list.querySelector(`[data-task-id="${row.id}"]`);
      if(!card){
        card=el('details','tool-task');card.dataset.taskId=row.id;
        card.innerHTML='<summary><svg class="tool-task-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg><span class="tool-task-title"></span><span class="tool-task-status"></span></summary><p class="tool-goal"></p><p class="tool-phase" role="status"></p><progress max="100" aria-label="生成进度" hidden></progress><div class="tool-task-actions"><button type="button" class="quiet" data-start="true">开始生成</button><button type="button" class="quiet" data-refresh>刷新进度</button><button type="button" class="quiet" data-copy>用此需求再试一次</button></div><p class="tool-task-message" role="status"></p><div class="tool-artifacts"></div><form class="tool-reflection"><label>我的观察与操作记录<textarea rows="2" maxlength="3000" placeholder="我改了什么？看懂了什么？还有哪里不确定？"></textarea></label><button type="submit" class="quiet">保存操作记录</button></form>';
        const id=row.id;
        card.querySelector('[data-start]').addEventListener('click',()=>act(async()=>{const data=await api(`tasks/${id}/start`,{method:'POST',body:'{}'});upsert(data.task);},card.querySelector('.tool-task-message')));
        card.querySelector('[data-refresh]').addEventListener('click',()=>act(async()=>{upsert((await api('tasks/'+id)).task);},card.querySelector('.tool-task-message')));
        card.querySelector('[data-copy]').addEventListener('click',()=>{const item=tasks.find(item=>item.id===id);field('mode').value=item.mode;field('knowledgePoint').value=String(item.knowledge_point);field('goal').value=item.goal;field('constraints').value=item.constraints;field('attempt').value=JSON.parse(item.input_json).attempt||'';pending=null;storage();field('goal').focus();message.textContent='已复制需求。可修改后保存为一次新的尝试，旧记录会保留。';});
        const reflection=card.querySelector('textarea');reflection.value=reflectionDrafts.get(id)??row.reflection;reflection.addEventListener('input',()=>reflectionDrafts.set(id,reflection.value));
        card.querySelector('.tool-reflection').addEventListener('submit',event=>{event.preventDefault();act(async()=>{upsert((await api('tasks/'+id,{method:'PATCH',body:JSON.stringify({reflection:reflection.value})})).task);reflectionDrafts.delete(id);},card.querySelector('.tool-task-message'),'操作记录已保存。');});
        list.append(card);
      }
      card.querySelector('.tool-task-title').textContent=labels[row.mode]+' · '+row.point_title;card.querySelector('.tool-task-status').textContent=labels[row.status];card.querySelector('.tool-goal').textContent=row.goal;
      card.querySelector('.tool-phase').textContent=row.error_message||row.phase||'';const progress=card.querySelector('progress');progress.hidden=!active(row);if(row.progress==null)progress.removeAttribute('value');else progress.value=row.progress;
      card.querySelector('[data-start]').hidden=!['draft','dispatching'].includes(row.status);card.querySelector('[data-start]').textContent=row.status==='dispatching'?'重试确认提交':status.modes.includes(row.mode)?'开始生成':'生成服务待接入';
      card.querySelector('[data-refresh]').hidden=!active(row);card.querySelector('[data-copy]').hidden=!['completed','failed'].includes(row.status);
      const output=card.querySelector('.tool-artifacts');if(row.status==='completed'&&output.dataset.artifacts!==row.artifacts_json){artifacts(output,row);output.dataset.artifacts=row.artifacts_json;}
    }
    more.hidden=!cursor;controls();schedule();
  }
  function schedule(){clearTimeout(timer);if(root.open&&!document.hidden&&tasks.some(active))timer=setTimeout(poll,5000);}
  async function poll(){const token=epoch;if(!root.open||busy)return schedule();for(const row of tasks.filter(active)){try{const data=await api('tasks/'+row.id);if(token!==epoch)return;upsert(data.task);}catch(error){if(token!==epoch)return;const card=list.querySelector(`[data-task-id="${row.id}"]`);if(card)card.querySelector('.tool-task-message').textContent=error.message;}}schedule();}
  async function act(work,target=message,success=''){
    if(busy)return;busy=true;const token=epoch;target.textContent='正在处理…';controls();
    try{await work();if(token===epoch)target.textContent=success||'已更新。';}catch(error){if(token===epoch)target.textContent=error.name==='TimeoutError'?'等待超时，已保存的需求可以刷新查看或重试。':error.message;}finally{if(token===epoch){busy=false;controls();schedule();}}
  }
  async function load(append=false){
    if(!lesson||loading)return;loading=true;const token=epoch;
    try{const query=new URLSearchParams({lessonId:lesson.id,limit:'20'});if(append&&cursor)query.set('cursor',cursor);const results=await Promise.all([api('status'),api('tasks?'+query)]);if(token!==epoch)return;status=results[0];service.textContent=status.message;tasks=append?[...tasks,...results[1].items.filter(row=>!tasks.some(old=>old.id===row.id))]:results[1].items;cursor=results[1].nextCursor;renderTasks();}catch(error){if(token===epoch){service.textContent='暂时无法读取服务状态和实践记录。';message.textContent=error.message;}}finally{if(token===epoch){loading=false;controls();}}
  }
  form.addEventListener('input',storage);form.addEventListener('change',storage);
  form.addEventListener('submit',event=>{event.preventDefault();act(async()=>{
    const payload={lessonId:lesson.id,mode:field('mode').value,knowledgePoint:Number(field('knowledgePoint').value),goal:field('goal').value,constraints:field('constraints').value,attempt:field('attempt').value};
    const signature=JSON.stringify(payload);if(!pending||pending.signature!==signature)pending={signature,id:crypto.randomUUID()};storage();payload.taskId=pending.id;const data=await api('tasks',{method:'POST',body:JSON.stringify(payload)});upsert(data.task);list.querySelector(`[data-task-id="${data.task.id}"]`).open=true;
  },message,'实践需求已保存。可在这份记录中开始生成；服务待接入时，需求会继续保留。');});
  more.addEventListener('click',()=>load(true));
  demo.addEventListener('toggle',()=>{if(!demo.open){viewers.get('demo')?.dispose();viewers.delete('demo');return;}if(root.open)model(body.querySelector('.tools-demo-view'),{demo:true},'demo');});
  root.addEventListener('toggle',()=>{if(root.open&&lesson)load();else stop();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else schedule();});
  window.addEventListener('pagehide',()=>{if(lesson)storage();stop();});
  function stop(){root.open=false;epoch++;controller.abort();controller=new AbortController();clearTimeout(timer);busy=false;loading=false;for(const viewer of viewers.values())viewer.dispose();viewers.clear();demo.open=false;for(const details of list.querySelectorAll('.tool-model'))details.open=false;for(const media of list.querySelectorAll('video,audio'))media.pause();controls();}
  return {stop,setLesson(record){if(lesson?.id===record.id)return;stop();lesson=record;tasks=[];cursor=null;pending=null;reflectionDrafts.clear();list.replaceChildren();message.textContent='';status={modes:[]};const points=record.content.chapterPoints||record.content.sections.map(section=>section.title);field('knowledgePoint').replaceChildren(...points.map((point,index)=>new Option(point,String(index))));form.reset();
    try{const saved=JSON.parse(sessionStorage.getItem(draftKey())||'null');if(saved){for(const key of ['knowledgePoint','mode','goal','constraints','attempt'])if(typeof saved[key]==='string')field(key).value=saved[key];pending=saved.pending;if(!field('knowledgePoint').value)field('knowledgePoint').value='0';if(!field('mode').value)field('mode').value='cad';}}catch{}
    service.textContent='展开后读取学校服务状态。';renderTasks();if(root.open)load();}};
}
