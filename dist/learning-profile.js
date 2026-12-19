const el=(tag,text,className)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(className)n.className=className;return n;};
const time=value=>value?new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):'尚无有效作答';
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Shanghai'});

export function createLearningProfile(root,{studentId=null,onAuthError=()=>{},onCareer=null}={}){
  const base=studentId?`/api/admin/students/${encodeURIComponent(studentId)}`:'/api/learning';
  const state={data:null,sequence:0,courses:new Map(),cursor:null,draft:null,writing:false};
  root.classList.add('learning-profile');
  root.innerHTML=`<div class="lp-heading"><div><h2 tabindex="-1">学习跟进与能力观察</h2><p>根据实际作答，安排下一步学习。</p></div><button type="button" data-lp="refresh" class="lp-text">刷新学情</button></div>
    <p data-lp="message" class="lp-message" role="status"></p><p data-lp="career-summary" hidden><button type="button" data-lp="career-open" class="lp-text">查看职业探索与任务反馈</button></p>
    <div data-lp="empty" class="lp-empty" hidden><h3>先开始一门课程</h3><p>有了学习目标和实际作答，这里会逐步形成课程学情。</p><a href="/" class="lp-button">探索想学的内容</a></div>
    <div data-lp="body" hidden><div class="lp-course-picker"><label>查看目标<select data-lp="course"></select></label><button type="button" data-lp="more" class="lp-text" hidden>加载更早的课程</button></div>
    <div class="lp-workspace"><section class="lp-observation" aria-label="课程能力观察"><div class="lp-course-title"><h3 data-lp="title"></h3><a data-lp="resume" class="lp-text">继续学习</a></div>
    <div data-lp="career-observation" hidden><h4>职业探索与方向体验</h4><p data-lp="career-headline"></p><p data-lp="career-tasks" class="lp-muted"></p><p class="lp-muted">活动偏好与情境练习用于安排体验，真实作品和后续学习可以补充证据。</p></div><div data-lp="academic">
    <p data-lp="coverage" class="lp-muted"></p><progress data-lp="progress" max="1" value="0" aria-label="课程测验覆盖"></progress>
    <p class="lp-muted">下列百分比为已答题得分率。</p><div data-lp="measures" class="lp-measures"></div><p class="lp-muted lp-retention">长期保持：尚未通过延迟独立测验验证。</p>
    <div class="lp-next"><h4>下一步建议</h4><p data-lp="next"></p><ol data-lp="actions" class="lp-action-list"></ol><span data-lp="last" class="lp-muted"></span></div>
    <details class="lp-points"><summary data-lp="points-label">查看知识点学情</summary><p data-lp="weak" class="lp-muted"></p><div data-lp="points"></div></details>
    <details class="lp-method"><summary>这些评价依据什么？</summary><p>按当前课程目录，取每个知识点最近一次实际作答的练习；同组题重答时只替换已回答的题，跳过题目不会抹掉旧记录。知识点、章节、迁移与换题复检分别统计，不把不同课程合成能力总分。低于 80% 提示巩固，这条提示线用于安排练习。</p><p>分数包含客观题规则评分与主观题 AI 评分。“首次”是当前题组各题首次有效提交，“最近”保留跳题前的已答记录；重答可能已看过解析。换题复检使用新题，也不能证明独立完成或长期保持；代码题是文本分析。生成教材、问答次数和完成计划均不代表已经学会。当前统计不包含旧 Java 工作台保存在浏览器的进度。</p><p data-lp="limits"></p></details></div></section>
    <section class="lp-followups" aria-label="学习计划与回访"><h3>学习计划与回访</h3><p class="lp-muted">记录要解决的问题，约定下次回看。</p>
    <details data-lp="form-details" class="lp-add"><summary>添加学习计划</summary><form data-lp="form"><label>这次准备做什么？<textarea data-lp="content" rows="3" maxlength="2000" required placeholder="例如：回看条件概率，周五重新做一组情境题。"></textarea></label><label>回看日期 <span class="lp-optional">选填 · 北京时间</span><input data-lp="due" type="date"></label><button type="submit" data-lp="save" class="lp-button">保存计划</button><p data-lp="save-state" class="lp-message" role="status"></p></form></details>
    <p data-lp="tasks-state" class="lp-muted"></p><ol data-lp="tasks" class="lp-task-list"></ol><p data-lp="task-limit" class="lp-muted" hidden>待跟进优先，当前显示前 100 条记录。</p></section></div></div>`;
  const $=key=>root.querySelector(`[data-lp="${key}"]`);
  async function api(path,options={}){
    const response=await fetch(path,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...options.headers},signal:AbortSignal.timeout(20000)});
    if(response.status===401||response.status===403)onAuthError(response.status);
    if(!response.headers.get('content-type')?.includes('application/json'))throw new Error('学情服务暂时无法连接，请刷新重试。');
    const data=await response.json();if(!response.ok)throw Object.assign(new Error(data.message||'操作未完成，请重试。'),{status:response.status,code:data.code});return data;
  }
  const draftKey=()=>`xingkong-followup:${state.data.student.id}:${state.data.request.id}`;
  function remember(){
    if(!state.data?.request||!state.draft)return;
    state.draft.content=$('content').value;state.draft.dueDate=$('due').value;
    try{sessionStorage.setItem(draftKey(),JSON.stringify(state.draft));}catch{}
  }
  function restoreDraft(){
    state.draft={id:crypto.randomUUID(),content:'',dueDate:''};
    try{const saved=JSON.parse(sessionStorage.getItem(draftKey()));if(saved&&typeof saved.content==='string'&&typeof saved.dueDate==='string')state.draft={id:/^[a-f0-9-]{36}$/i.test(saved.id||'')?saved.id:crypto.randomUUID(),content:saved.content.slice(0,2000),dueDate:saved.dueDate};}catch{}
    $('content').value=state.draft.content;$('due').value=state.draft.dueDate;$('save-state').textContent='';
    $('form-details').open=Boolean(state.draft.content);
  }
  function courseOptions(){
    $('course').replaceChildren(...[...state.courses.values()].map(c=>new Option(c.goal.length>85?c.goal.slice(0,85)+'…':c.goal,c.id)));
    $('course').value=state.data.request.id;$('more').hidden=!state.cursor;
  }
  function pointLink(point){
    if(studentId||!point.lessonId)return el('span',point.title,'lp-point-name');
    const link=el('a',point.title,'lp-point-name');link.href=`/explore.html?${new URLSearchParams({session:state.data.request.id,lessonId:point.lessonId,point:String(point.index),...(point.assessmentId?{assessmentId:point.assessmentId}:{})})}`;return link;
  }
  function renderActions(report){
    $('actions').replaceChildren();
    for(const action of report.nextActions||[]){
      const li=el('li'),title=el('strong',action.title),reason=el('p',action.reason),controls=el('div',undefined,'lp-action-controls');
      if(!studentId){const link=pointLink({title:action.kind==='continue'?'继续本题组':action.kind==='practice'?'去练习':action.kind==='recheck'?'去换题复检':'回看并复检',lessonId:action.lessonId,index:action.point,assessmentId:action.assessmentId});link.className='lp-text';controls.append(link);}
      const draft=el('button',studentId?'写入跟进草稿':'写入计划草稿','lp-text');draft.type='button';
      draft.addEventListener('click',()=>{
        if(state.writing||root.getAttribute('aria-busy')==='true')return;
        $('form-details').open=true;
        if($('content').value.trim()||$('due').value){$('save-state').textContent='已有计划草稿，已保留。先保存或清空后，再填入这条建议。';}
        else{$('content').value=action.plan;remember();$('save-state').textContent='建议已填入，可修改内容、设置回看日期后保存。';}
        $('content').focus();
      });
      controls.append(draft);li.append(title,reason,controls);$('actions').append(li);
    }
    if(report.nextActionCount>(report.nextActions||[]).length)$('actions').append(el('li','先列出优先的 3 项，其余可在知识点学情中查看。','lp-muted'));
  }
  function renderTasks(){
    const openReflections=new Set([...$('tasks').querySelectorAll('.lp-reflection[open]')].map(n=>n.closest('.lp-task').dataset.id));
    const items=state.data.followups||[];items.sort((a,b)=>(a.status==='done')-(b.status==='done')||b.created_at.localeCompare(a.created_at)||b.id.localeCompare(a.id));
    $('tasks').replaceChildren();$('tasks-state').textContent=items.length?`${items.filter(t=>t.status==='open').length} 项待跟进 · 完成后仍可回看`:'还没有计划。可以先记下一个小目标。';
    $('task-limit').hidden=!state.data.followupsLimited;
    for(const task of items){
      const li=el('li',undefined,'lp-task');li.dataset.status=task.status;li.dataset.id=task.id;
      const overdue=task.status==='open'&&task.due_date&&task.due_date<=today();
      const meta=el('div',undefined,'lp-task-meta');meta.append(el('span',task.status==='done'?'已完成':overdue?'待回访':task.due_date?'计划中':'待跟进'),el('span',task.author_kind==='self'?'自己制定':`${task.author_name} · 学习建议`));
      li.append(meta,el('p',task.content,'lp-task-content'));
      const bottom=el('div',undefined,'lp-task-bottom');bottom.append(el('span',task.due_date?`回看日期 ${task.due_date}`:`创建于 ${time(task.created_at)}`));
      const button=el('button',task.status==='open'?'标记完成':'重新跟进','lp-text');button.type='button';
      button.addEventListener('click',async()=>{
        if(state.writing)return;state.writing=true;lock(true);button.disabled=true;
        try{const data=await api(`/api/learning/followups/${encodeURIComponent(task.id)}`,{method:'PATCH',body:JSON.stringify({status:task.status==='open'?'done':'open',expectedVersion:task.version})});Object.assign(task,data.followup);renderTasks();$('message').textContent='计划状态已更新。';}
        catch(error){$('message').textContent=error.message+' 可点击“刷新学情”核对最新状态。';}
        finally{state.writing=false;lock(false);button.disabled=false;}
      });bottom.append(button);li.append(bottom);
      const reflection=el('details',undefined,'lp-reflection');reflection.open=openReflections.has(task.id);reflection.append(el('summary',task.outcome?'查看与更新复盘':'记录复盘与安排'));
      if(task.outcome){const saved=el('div',undefined,'lp-saved-reflection');saved.append(el('small','已保存的复盘 · '+(task.outcome_author_name||'记录人')),el('p',task.outcome));reflection.append(saved);}
      const form=el('form'),label=el('label','这次发现了什么？'),outcome=el('textarea');outcome.rows=3;outcome.maxLength=2000;outcome.placeholder='记录实际做了什么、遇到的困难与下一步。';outcome.value=task.outcome||'';label.append(outcome);
      const dueLabel=el('label','调整回看日期（北京时间）'),due=document.createElement('input');due.type='date';due.value=task.due_date||'';dueLabel.append(due);
      const key='xingkong-followup-review:'+state.data.student.id+':'+task.id;
      let draft=null;try{draft=JSON.parse(sessionStorage.getItem(key));}catch{}
      const message=el('p','', 'lp-message');message.setAttribute('role','status');
      if(draft&&typeof draft.outcome==='string'&&typeof draft.dueDate==='string'){outcome.value=draft.outcome;due.value=draft.dueDate;reflection.open=true;if(draft.version!==task.version)message.textContent='已有新版本。请核对已保存的复盘，再保存自己的草稿。';}
      const keep=()=>{try{sessionStorage.setItem(key,JSON.stringify({outcome:outcome.value,dueDate:due.value,version:task.version}));}catch{}};
      outcome.addEventListener('input',keep);due.addEventListener('input',keep);
      const save=el('button','保存复盘与安排','lp-button');save.type='submit';form.append(label,dueLabel,save,message);reflection.append(form);li.append(reflection);
      form.addEventListener('submit',async event=>{
        event.preventDefault();if(state.writing)return;keep();state.writing=true;lock(true);message.textContent='正在保存…';
        try{const data=await api('/api/learning/followups/'+encodeURIComponent(task.id),{method:'PATCH',body:JSON.stringify({outcome:outcome.value,dueDate:due.value,expectedVersion:task.version})});Object.assign(task,data.followup);try{sessionStorage.removeItem(key);}catch{}renderTasks();$('message').textContent='复盘与回看安排已保存。';}
        catch(error){message.textContent=error.message+' 草稿已保留，请核对后重试。';}
        finally{state.writing=false;lock(false);}
      });
      $('tasks').append(li);
    }
  }
  function render(){
    const {report:r,request:course}=state.data;
    $('career-summary').hidden=!state.data.career||course?.request_type==='career';
    const vocational=course?.request_type==='career';$('academic').hidden=vocational;$('career-observation').hidden=!vocational;
    $('career-headline').textContent=state.data.career?.report.headline||'尚无职业探索结果。';$('career-tasks').textContent=state.data.career?.report.tasks?`已尝试 ${state.data.career.report.tasks.attempted}/${state.data.career.report.tasks.total||state.data.career.report.tasks.results?.length||'—'} 个情境任务，具体反馈可在职业探索中回看。`:'情境任务尚未尝试，可以先安排一次方向体验。';
    $('empty').hidden=Boolean(course);$('empty').querySelector('a').hidden=Boolean(studentId);$('body').hidden=!course;
    if(!course)return;
    for(const item of state.data.courses.items)state.courses.set(item.id,item);state.courses.set(course.id,course);courseOptions();
    $('title').textContent=r.title||course.goal;
    $('coverage').textContent=r.planId?`目录 ${r.totalPoints} 个知识点 · 已生成 ${r.generatedPoints} 个 · 已有测验记录 ${r.testedPoints} 个`:'尚未确认课程目录 · 完成练习后形成学情记录';
    $('progress').max=Math.max(1,r.totalPoints);$('progress').value=r.testedPoints;
    $('progress').setAttribute('aria-valuetext',`目录 ${r.totalPoints} 个知识点中，${r.testedPoints} 个已有实际作答`);
    $('resume').hidden=Boolean(studentId);$('resume').textContent=vocational?'继续职业探索':'继续学习';$('resume').href=(course.learning_mode?.startsWith('exploration-')||r.planId?'/explore.html?session=':'/ai.html?session=')+encodeURIComponent(course.id);
    if(vocational)$('resume').href='/dashboard.html?tab=career';
    $('measures').replaceChildren();
    for(const m of r.measures){
      const row=el('div',undefined,'lp-measure'),description=el('div');description.append(el('strong',m.label),el('span',m.samples?`${m.samples} 道有效题 · ${m.points} 个知识点${m.samples<5?' · 样本较少':''}`:'等待实际作答'));
      for(const c of m.incomplete||[]){description.append(el('span',`本题组已答 ${c.answered}/${c.total}，${c.remaining} 题未答；已答题得分率 ${c.percentage}%`));if(!studentId){const link=pointLink({title:'继续本题组',lessonId:c.lessonId,index:c.point,assessmentId:c.id});link.className='lp-text';description.append(link);}}
      if(m.incompleteCount>(m.incomplete||[]).length)description.append(el('span',`另有 ${m.incompleteCount-m.incomplete.length} 组未答完，详见知识点学情。`));
      const score=el('div',m.percentage===null?'尚未测验':`${m.percentage}%`,'lp-score');
      row.append(description,score);$('measures').append(row);
    }
    renderActions(r);$('next').textContent=r.recommendation;$('last').textContent=`最近有效作答：${time(r.lastAnsweredAt)}`;
    $('points-label').textContent=`查看知识点学情 · ${r.weakPoints} 个待巩固`;
    $('weak').textContent=r.weakPoints?'低于巩固提示线的知识点会标出。点击已生成的知识点可回看讲解。':'尚未测验的知识点会保留在目录中。';
    if(studentId)$('weak').textContent='按当前课程目录查看。百分比来自该知识点最近一次有效练习。';
    $('points').replaceChildren();
    let chapterIndex=-1,chapterList=null;
    for(const point of r.points){
      if(chapterIndex!==point.chapterIndex){chapterIndex=point.chapterIndex;const section=el('section',undefined,'lp-chapter');section.append(el('h4',point.chapter));chapterList=el('ul');section.append(chapterList);$('points').append(section);}
      const row=el('li'),info=el('div');info.append(pointLink(point));
      if(point.samples){
        info.append(el('small',`${point.samples} 题 · ${point.score}/${point.total} 分 · ${time(point.lastAnsweredAt)}`));
        if(point.completion?.remaining>0)info.append(el('small',`本题组已答 ${point.completion.answered}/${point.completion.total}，${point.completion.remaining} 题未答；本知识点已答题得分率 ${point.percentage}%`));
        if(point.firstPercentage!==null&&point.firstPercentage!==undefined)info.append(el('small',`本题组逐题首次 ${point.firstPercentage}% · 最近 ${point.percentage}%${point.reansweredSamples?' · '+point.reansweredSamples+' 题有重答':''}`));
        const evidence=el('details',undefined,'lp-evidence');evidence.append(el('summary','查看作答依据'));info.append(evidence);
        evidence.addEventListener('toggle',async()=>{
          if(!evidence.open||evidence.dataset.loaded)return;evidence.dataset.loaded='loading';const body=el('div','正在读取作答…');evidence.append(body);
          try{const records=await Promise.all([...new Set([...(point.firstEvidenceIds||[]),...point.evidenceIds])].map(id=>api(base+'/evidence/'+encodeURIComponent(id))));body.replaceChildren();for(const record of records){body.append(el('small',((point.firstEvidenceIds||[]).includes(record.id)?'包含首次作答 · ':'最近作答 · ')+time(record.createdAt)));for(const q of record.questions.filter(q=>q.knowledgePoint===point.index)){const item=el('div',undefined,'lp-evidence-item');item.append(el('p',q.prompt),el('p','实际回答：'+q.answer),el('p',`得分 ${q.score}/${q.maxPoints} · ${q.feedback}`));body.append(item);}}evidence.dataset.loaded='true';}
          catch(error){body.textContent=error.message+' 收起后可再次展开重试。';delete evidence.dataset.loaded;}
        });
      }
      const label=point.percentage===null?(point.generated?'已生成 · 尚未测验':'尚未生成'):point.completion?.remaining>0?`${point.percentage}% · 尚未答完`:point.percentage<80?`${point.percentage}% · 待巩固`:`${point.percentage}% · 已练习`;
      row.dataset.weak=String(point.percentage!==null&&point.percentage<80);row.append(info,el('span',label,'lp-point-state'));chapterList.append(row);
    }
    $('limits').textContent=r.limited?'本课程证据超过当前统计上限，以上为部分记录，不据此判断完整课程表现。':r.ignored?`${r.ignored} 条记录无法与当前目录知识点核对，未计入评价。`:'统计当前课程的最新目录版本；重新规划后的目录单独评价。';
    renderTasks();restoreDraft();
  }
  function lock(locked){for(const key of ['course','refresh','more','save','content','due'])$(key).disabled=locked;for(const b of root.querySelectorAll('.lp-task-list button,.lp-task-list input,.lp-task-list textarea,.lp-action-list button'))b.disabled=locked;}
  async function load(requestId=null){
    if(state.writing)return;remember();const sequence=++state.sequence;lock(true);root.setAttribute('aria-busy','true');$('message').textContent='正在读取学情…';
    try{
      const data=await api(base+'/profile'+(requestId?'?requestId='+encodeURIComponent(requestId):''));if(sequence!==state.sequence)return;
      if(!state.courses.size)state.cursor=data.courses.nextCursor;
      state.data=data;render();$('message').textContent='';
    }catch(error){if(sequence===state.sequence){$('message').textContent=error.name==='TimeoutError'?'读取超时，点击“刷新学情”重试。':error.message;if(state.data?.request)$('course').value=state.data.request.id;}}
    finally{if(sequence===state.sequence){lock(false);root.removeAttribute('aria-busy');}}
  }
  $('career-open').addEventListener('click',()=>{if(onCareer)onCareer(state.data.career);else location.href='/dashboard.html?tab=career';});
  $('resume').addEventListener('click',event=>{if(state.data?.request?.request_type==='career'&&onCareer){event.preventDefault();onCareer(state.data.career);}});
  $('course').addEventListener('change',()=>load($('course').value));
  $('refresh').addEventListener('click',()=>load(state.data?.request?.id));
  $('content').addEventListener('input',remember);$('due').addEventListener('input',remember);
  $('more').addEventListener('click',async()=>{
    $('more').disabled=true;
    try{const data=await api(base+'/profile?'+new URLSearchParams({catalog:'1',cursor:state.cursor,requestId:state.data.request.id}));for(const c of data.courses.items)state.courses.set(c.id,c);state.cursor=data.courses.nextCursor;courseOptions();}
    catch(error){$('message').textContent=error.message;}finally{$('more').disabled=false;}
  });
  $('form').addEventListener('submit',async event=>{
    event.preventDefault();if(state.writing||!state.data?.request)return;remember();state.writing=true;lock(true);$('save-state').textContent='正在保存…';
    try{
      const data=await api(base+'/followups',{method:'POST',body:JSON.stringify({...state.draft,requestId:state.data.request.id})});
      if(!state.data.followups.some(t=>t.id===data.followup.id))state.data.followups.push(data.followup);
      try{sessionStorage.removeItem(draftKey());}catch{}
      state.draft=null;restoreDraft();renderTasks();$('save-state').textContent='计划已保存。';$('message').textContent='学习计划已保存，可在完成后标记。';
    }catch(error){
      if(error.code==='idempotency_conflict'){state.draft.id=crypto.randomUUID();remember();$('save-state').textContent='之前的计划已保存。你的修改已保留，再点保存会另建一条计划。';}
      else $('save-state').textContent=error.message+' 内容已保留，可重试。';
    }
    finally{state.writing=false;lock(false);}
  });
  return {load,focus:()=>root.querySelector('h2').focus({preventScroll:true})};
}
