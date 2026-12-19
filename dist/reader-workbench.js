import {isCourseFramework, readingAnchor} from './course-framework.js';
import {generatedPractice} from './generated-course-practice.js';

export function readerSteps(lesson,point=0){
  if(isCourseFramework(lesson.courseFramework))return [['learn','理论讲义'],['example','看例子'],['modify','自己改'],['apply','独立应用']];
  const sections=(lesson.sections||[]).filter((section,index)=>(section.knowledgePoint??index)===point);
  const titles=[lesson.title,lesson.chapterPoints?.[point],...sections.map(section=>section.title)].join(' ');
  const hasCode=sections.some(section=>/```(?:java(?:script)?|python|typescript|js|ts|py|sql|cpp|c\+\+|csharp|c#|gdscript|go|rust|html|css|bash|shell)\b/i.test(section.example||''));
  const theoretical=/发展史|技术史|伦理|职业介绍|行业概览|思想史|计算机组成|操作系统原理/.test(titles);
  const programming=hasCode||(!theoretical&&/编程|程序设计|程序调试|代码|算法实现|数据库查询|网页开发|软件开发|\b(?:java|python|javascript|typescript|sql|c\+\+|c#|gdscript|rust|golang)\b/i.test(titles));
  // ponytail: classify the current task conservatively; add explicit course metadata when ambiguous tasks recur.
  return programming?[['learn','学一点'],['practice','练一下'],['check','自己改'],['create','独立应用']]:[['learn','讲解'],['recap','重点再讲'],['practice','选择题']];
}
export function pointRecap(lesson,point){
  const sections=(lesson.sections||[]).filter((section,index)=>(section.knowledgePoint??index)===point),summaries=sections.map(section=>section.recap).filter(Boolean);
  if(summaries.length)return Object.fromEntries(['meaning','reason','example','boundary'].map(key=>[key,[...new Set(summaries.map(summary=>summary[key]).filter(Boolean))].join('\n\n')]));
  const terms=(lesson.terms||[]).filter(term=>sections.some(section=>[section.title,section.text].join(' ').includes(term.name)));
  return {meaning:[...new Set(sections.map(section=>section.keySentence).filter(Boolean))].join('\n\n')||terms.map(term=>term.name+'：'+term.explanation).slice(0,2).join('\n\n')||lesson.chapterPoints?.[point]||sections[0]?.title||'当前知识点',
    reason:terms.map(term=>term.name+'：'+term.explanation).slice(0,2).join('\n\n'),
    example:sections.findLast(section=>section.selfCheck)?.selfCheck.answer||sections[0]?.example||'',
    boundary:sections.map(section=>[section.text,section.example].filter(Boolean).join('\n\n').split(/\n\s*\n|(?=注意[：:])/).find(text=>/边界|适用|易错|注意|不能|不等于|不要|只算|不算/.test(text))).filter(Boolean).slice(0,2).join('\n\n')};
}
export function createReaderWorkbench({onPractice,onRecheck,onCreate,onPoint,canRecheck,onMentorToggle}){
  const $=id=>document.getElementById(id),article=document.querySelector('.lesson-article'),layout=document.querySelector('.reader-layout');
  let record=null,point=0,step='learn',courseProgress=null;
  const aside=document.createElement('details');aside.id='reader-mentor';aside.className='workbench-mentor';aside.open=true;aside.setAttribute('aria-label','星伴学习教练与资料');
  aside.innerHTML='<summary id="mentor-toggle" class="reader-panel-toggle" title="收起星伴与资料"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 5-5 5 5 5"/></svg><span class="panel-toggle-label">星伴</span><span class="mentor-toggle-hint" aria-hidden="true">收起</span></summary><div class="mentor-body"><section class="workbench-coach"><h2>星伴</h2><p>选中正文后点“讲解”，也可以直接提问。</p><div class="workbench-help-slot"></div></section><section class="workbench-materials"><h2>学习说明与资料</h2></section></div>';
  aside.addEventListener('toggle',()=>{const summary=aside.querySelector('summary');summary.title=aside.open?'收起星伴与资料':'展开星伴与资料';summary.setAttribute('aria-label',summary.title);aside.querySelector('.mentor-toggle-hint').textContent=aside.open?'收起':'展开';onMentorToggle?.(!aside.open);});
  layout.append(aside);
  const compactMentor=matchMedia('(max-width:1180px)');compactMentor.addEventListener('change',event=>{if(event.matches)aside.open=false;});
  document.addEventListener('pointerdown',event=>{if(compactMentor.matches&&aside.open&&!aside.contains(event.target))aside.open=false;});
  const brand=document.querySelector('.site-brand').cloneNode(true);brand.classList.add('workbench-brand');layout.append(brand);
  matchMedia('(max-width:760px)').addEventListener('change',event=>{if(event.matches)$('reader-directory').open=false;});
  const help=$('lesson-help'),helpSlot=aside.querySelector('.workbench-help-slot');
  function dockHelp(){if(!$('reading-records').open){helpSlot.append(help);help.open=true;}}
  dockHelp();$('reading-records').addEventListener('close',dockHelp);
  const originalQuestions=$('records-questions-panel');
  // The original help component and records sheet share the same nodes and saved replies.
  const materials=aside.querySelector('.workbench-materials');materials.append($('reader-tools'),document.querySelector('.reading-sources'));
  const progress=document.createElement('section');progress.className='workbench-progress';progress.innerHTML='<span>课程学习进度</span><strong></strong><progress value="0" max="100" aria-label="整门课程已练知识点比例"></progress><small></small>';$('reader-directory').append(progress);
  const steps=document.createElement('nav');steps.className='workbench-steps';steps.setAttribute('aria-label','本知识点学习步骤');
  function drawSteps(flow){if(steps.dataset.keys===JSON.stringify(flow))return;steps.dataset.keys=JSON.stringify(flow);steps.style.setProperty('--reader-step-count',flow.length);steps.replaceChildren();flow.forEach(([key,label],index)=>{const button=document.createElement('button');button.type='button';button.dataset.readerStep=key;button.innerHTML=`<span>${index+1}</span><strong>${label}</strong>`;button.addEventListener('click',()=>go(key));steps.append(button);});}
  const heading=document.createElement('h2');heading.className='workbench-point-title';heading.tabIndex=-1;
  const status=document.createElement('p');status.className='workbench-step-status';status.setAttribute('role','status');
  const learning=document.createElement('div');learning.className='workbench-learning';article.insertBefore(steps,$('reading-options'));steps.after(heading,status,learning);learning.append($('reading-options'),$('lesson-sections'));
  const assessmentSlot=document.createElement('div');assessmentSlot.className='workbench-assessment';learning.after(assessmentSlot);assessmentSlot.append($('assessment-panel'));
  const operation=document.querySelector('.operation-state');
  const recap=document.createElement('section');recap.className='workbench-recap';recap.setAttribute('aria-label','本节知识要点、案例解析与易错提醒');assessmentSlot.before(recap);
  function drawRecap(){
    const content=pointRecap(record.content,point),sheet=document.createElement('article'),title=document.createElement('h3'),summary=document.createElement('p');title.textContent='本节知识要点';summary.textContent=[...new Set([content.meaning,content.reason].filter(Boolean))].join('\n\n');sheet.append(title,summary);
    for(const [key,label]of [['example','案例解析：'],['boundary','易错提醒：']]){if(!content[key])continue;const text=document.createElement('p'),lead=document.createElement('strong');lead.textContent=label;text.append(lead,document.createTextNode(content[key]));sheet.append(text);}
    const back=document.createElement('button');back.type='button';back.className='quiet';back.textContent='回到讲解看完整例子';back.addEventListener('click',()=>go('learn'));recap.replaceChildren(sheet,back);
  }
  const bottom=document.createElement('div');bottom.className='workbench-bottom';bottom.innerHTML='<button type="button" class="quiet" data-reader-back>上一个知识点</button><button type="button" class="solid" data-reader-next>下一步：练一下</button>';article.append(bottom);
  bottom.querySelector('[data-reader-back]').addEventListener('click',()=>selectPoint(point-1));
  bottom.querySelector('[data-reader-next]').addEventListener('click',()=>{const flow=readerSteps(record.content,point),index=flow.findIndex(([key])=>key===step);if(index>=0&&index<flow.length-1)go(flow[index+1][0]);else if(point<points().length-1)selectPoint(point+1);else{$('chapter-assessment-hub').hidden=false;$('chapter-assessment-hub').scrollIntoView({block:'center'});}});
  function points(){return record?.content.chapterPoints||[...new Map((record?.content.sections||[]).map((section,index)=>[section.knowledgePoint??index,section.title])).values()];}
  const drillSlot=document.createElement('div');
  assessmentSlot.before(drillSlot);
  const exercises=new Map();
  let exerciseRecord=null;
  // Link to an existing text paragraph. Preserve its selection offsets for notes
  // and return to the exact exercise, including unsent edits and choice state.
  const clearReturn=()=>{
    learning.querySelector('.reading-back-to-question')?.remove();
    learning.querySelector('.reading-rule-target')?.classList.remove('reading-rule-target');
  };
  function revisit(target,term,rule,origin) {
    const anchor=readingAnchor(record.content,target,term,rule);
    const startPoint=point, startStep=step;
    selectPoint(target);
    const paragraphs=learning.querySelectorAll(`[data-reading-section="${anchor?.index}"][data-reading-field="text"]`);
    const p=[...paragraphs].findLast(el=>Number(el.dataset.sourceStart)<=anchor?.offset) ||
      document.getElementById('lesson-point-'+target)?.querySelector('.reading-explanation p');
    if(!p)return;
    const back=document.createElement('button');
    back.className='quiet reading-back-to-question';back.type='button';back.textContent='返回原题';
    back.onclick=()=>{
      selectPoint(startPoint,startStep);
      if(origin.isConnected){origin.focus({preventScroll:true});origin.scrollIntoView({block:'center'});}
    };
    p.before(back);p.classList.add('reading-rule-target');
    p.focus({preventScroll:true});p.scrollIntoView({block:'center'});
  }
  learning.addEventListener('click',event=>{
    const button=event.target.closest('button[data-reading-term]');
    if(button)revisit(point,button.dataset.readingTerm,null,button);
  });
  function draw(){
    clearReturn();
    if(!record)return;
    const names=points(),flow=readerSteps(record.content,point);drawSteps(flow);heading.textContent=names[point]||'当前知识点';recap.hidden=step!=='recap';if(step==='recap')drawRecap();
    const framed=isCourseFramework(record.content.courseFramework);
    for(const section of $('lesson-sections').children){
      if(!section.classList.contains('lesson-section')){section.hidden=step==='example';continue;}
      section.hidden=Number(section.dataset.pointIndex)!==point;
      if(framed)for(const child of section.children){
        if(child.matches('.worked-example,.reading-self-check'))child.hidden=step!=='example';
        else if(child.matches('.reading-concepts,.reading-explanation,.lab-inline,.point-source,.point-basis,.point-challenge,[data-recheck-point]')) {
          if(child.hasAttribute('data-recheck-point'))continue;
          child.hidden=step==='example';
        }
      }
    }
    if(exerciseRecord!==record.id){exercises.clear();exerciseRecord=record.id;}
    drillSlot.hidden=!framed||!['modify','apply'].includes(step);
    if(!drillSlot.hidden){
      const key=point+'-'+step;
      if(!exercises.has(key)){
        const part=record.content.sections.find(s=>s.knowledgePoint===point && s.drills);
        const review=step==='apply'&&point===names.length-1?record.content.chapterReview:null;
        exercises.set(key,generatedPractice(part.drills[step],review,names,{legacy:record.content.courseFramework==='theory-transfer-v1',revisit,point}));
      }
      drillSlot.replaceChildren(exercises.get(key));
    }
    for(const button of steps.querySelectorAll('button')){const active=button.dataset.readerStep===step;button.classList.toggle('is-current',active);if(active)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');}
    learning.hidden=!['learn','example'].includes(step);assessmentSlot.hidden=!['practice','check'].includes(step);$('learning-creations').hidden=step!=='create';$('learning-tools').hidden=step!=='create';
    $('lesson-pitfalls').hidden=true;document.querySelector('.takeaway').hidden=true;$('chapter-assessment-hub').hidden=true;document.querySelector('.lesson-actions').hidden=point!==names.length-1;
    if(['practice','check'].includes(step))assessmentSlot.append($('assessment-panel'));
    const percent=courseProgress?.percentage||0;progress.querySelector('strong').textContent=percent+'%';progress.querySelector('progress').value=percent;progress.querySelector('small').textContent=`已练 ${courseProgress?.practiced||0} / ${courseProgress?.total||names.length} 个知识点 · 不代表全部掌握`;
    bottom.querySelector('[data-reader-back]').disabled=point===0;bottom.querySelector('[data-reader-back]').dataset.unavailable=String(point===0);
    const position=flow.findIndex(([key])=>key===step);bottom.querySelector('[data-reader-next]').textContent=position>=0&&position<flow.length-1?'下一步：'+flow[position+1][1]:point<names.length-1?'下一个知识点':'本章综合测验';
    status.textContent=step==='check'&&!canRecheck(point)?'先完成本知识点的一次练习，再根据反馈修改、换题复检。':step==='create'?'用自己的话、例子或知识图表达这一点；作品与测验分别保存。':'';
  }
  function selectPoint(index,initialStep='learn'){if(!record)return;point=Math.max(0,Math.min(points().length-1,index));step=initialStep;if(!matchMedia('(max-width:760px)').matches)$('reader-outline-container').open=true;draw();onPoint?.(point);heading.focus({preventScroll:true});}
  function go(next){
    step=next;draw();steps.querySelector(`[data-reader-step="${next}"]`)?.focus({preventScroll:true});
    if(next==='practice')onPractice(point);
    if(next==='check'&&canRecheck(point))onRecheck(point);
    if(next==='create')onCreate(point);
  }
  return {showOperation(request){if(record&&['assessment','review'].includes(request.kind)&&(request.kind==='assessment'||request.assessmentId)){if(Number.isInteger(request.knowledgePoint))point=request.knowledgePoint;if(isCourseFramework(record.content.courseFramework)||step==='learn')step='practice';draw();assessmentSlot.prepend(operation);assessmentSlot.scrollIntoView({block:'start',behavior:'instant'});}else document.querySelector('.learning-flow').after(operation);},openMentor(){aside.open=true;},setMentorCollapsed(collapsed){aside.open=!collapsed;},setLesson(next,progress){courseProgress=progress;if(record?.id!==next.id){point=0;step='learn';}record=next;draw();dockHelp();},selectPoint,syncAssessment(scope,index){if(scope==='point'&&Number.isInteger(index))point=index;if(isCourseFramework(record?.content.courseFramework)||step==='learn'||scope==='chapter')step='practice';draw();if(scope==='chapter'){$('chapter-assessment-hub').hidden=false;document.querySelector('.lesson-actions').hidden=false;}},dockHelp,showHelpRecords(){originalQuestions.append(help);},getPoint:()=>point};
}
