import {isCourseFramework, generatedHandout} from './course-framework.js';
import {materialAttribution,textbooks,recommendTextbooks} from './textbook-catalog.js';
import {learningGoal, learningIntentKey,learningSetupKey,learningSetup} from './learning-intent.js';
import {courseSteps,courseCounts} from './course-outline.js';
import {pointReviewSummary} from './learning-evidence.js';
export {pointReviewSummary};
import {createLessonAudio} from './lesson-audio.js';
import {lessonImage} from './lesson-images.js';
import {createLessonHelp} from './lesson-help.js';
import {createLearningTools} from './learning-tools.js';
import {createLearningCreations} from './learning-creations.js';
import {mountInteractiveLab,experimentForPoint,experimentTitles} from './interactive-lab.js';
import {directionProposal} from './direction-proposal.js';
import {createReaderWorkbench} from './reader-workbench.js';
import {createReadingNotes,renderReadingContent} from './reading-notes.js';
import {lessonParagraphs} from './reading-content.js';
export {lessonParagraphs};

export function explorationPath(nodes, selectedId) {
  const path = [], seen = new Set();
  for (let node = nodes.find(item => item.id === selectedId); node; node = nodes.find(item => item.id === node.parentId)) {
    if (seen.has(node.id)) return [];
    seen.add(node.id); path.unshift(node);
  }
  return path;
}


if (typeof document === 'undefined') {
  const nodes = [{id:'root',parentId:null},{id:'a',parentId:'root'},{id:'b',parentId:'a'}];
  if (explorationPath(nodes,'b').map(item=>item.id).join('/') !== 'root/a/b' || explorationPath([{id:'a',parentId:'a'}],'a').length) throw new Error('Exploration path check failed');
  const progress=pointReviewSummary([{input:{answers:['尝试','']},content:{results:[{index:0,knowledgePoint:0,score:0,maxPoints:10},{index:1,knowledgePoint:1,score:0,maxPoints:10}]}},{input:{answers:['修正答案']},content:{results:[{index:0,knowledgePoint:0,score:10,maxPoints:10}]}}]);
  if(progress.get(0).percentage!==100||progress.get(1).attempted)throw new Error('Latest point feedback must distinguish attempted and unanswered work');
  if(pointReviewSummary([{input:{answers:['尝试']},content:{results:[{index:0,knowledgePoint:0,score:0,maxPoints:10}]}},{input:{answers:[]},content:{results:[{index:0,knowledgePoint:0,score:0,maxPoints:10}]}}]).get(0).attempted!==true)throw new Error('Skipping a later question cannot erase earlier evidence');
  const longText='这是一句完整的说明，不应该被随意截断。'.repeat(24)+'\n\n后面的公式为：总额=单价×数量。';const paragraphs=lessonParagraphs(longText);if(paragraphs.length<3||paragraphs.join('').replace(/\s/g,'')!==longText.replace(/\s/g,''))throw new Error('Paragraph layout must preserve every sentence and formula');
  console.log('Exploration path, feedback summary, lossless paragraph and cycle checks passed.');
} else initialize();

async function initialize() {
  const $ = id => document.getElementById(id);
  let storageKey = '', failed = null;
  const state = {data:null, sessionId:null, topic:'', selectedId:null, lessonId:null, planId:null, view:'map', style:'plain', customStyle:'', checkIns:[], pending:null, busy:false, answers:[], answerLessonId:null,customDirectionDraft:'',courseMode:'systematic',textbook:'',syllabus:'',planStartIndex:0,exploringFurther:null,sourceMaterial:'',materialSection:'',preparation:'',assessmentId:null,assessmentDrafts:{},textbookId:'',teachingOptions:[],mentorCollapsed:matchMedia('(max-width:1180px)').matches,directoryCollapsed:matchMedia('(max-width:760px)').matches};
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function save() {
    if (!storageKey) return;
    try {localStorage.setItem(storageKey,JSON.stringify({sessionId:state.sessionId,topic:state.topic,selectedId:state.selectedId,lessonId:state.lessonId,planId:state.planId,view:state.view,style:state.style,customStyle:state.customStyle,checkIns:state.checkIns,pending:state.pending,answers:state.answers,answerLessonId:state.answerLessonId,customDirectionDraft:state.customDirectionDraft,courseMode:state.courseMode,textbook:state.textbook,syllabus:state.syllabus,planStartIndex:state.planStartIndex,sourceMaterial:state.sourceMaterial,materialSection:state.materialSection,preparation:state.preparation,assessmentId:state.assessmentId,assessmentDrafts:state.assessmentDrafts,textbookId:state.textbookId,teachingOptions:state.teachingOptions,directoryCollapsed:state.directoryCollapsed,mentorCollapsed:state.mentorCollapsed,confirmedDirection:state.confirmedDirection,exploringFurther:state.exploringFurther}));}
    catch {$('operation-status').textContent='浏览器暂时无法保存入口草稿，已生成的内容仍保存在账号中。';}
  }
  async function api(path, data) {
    const response = await fetch(path,{method:data?'POST':'GET',credentials:'same-origin',headers:data?{'Content-Type':'application/json'}:{},...(data?{body:JSON.stringify(data)}:{}),signal:AbortSignal.timeout(data?320000:20000)});
    if (response.status===401) {save();location.replace('/login.html?next='+encodeURIComponent(location.pathname+location.search));throw new Error('请先登录，正在返回登录页。');}
    if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('暂时无法连接学习服务，请稍后恢复记录。');
    const result=await response.json();
    if (!response.ok) throw Object.assign(new Error(result.message||'本次未能完成，请稍后重试。'),{status:response.status,code:result.code,attemptStatus:result.attemptStatus});
    return result;
  }
  let generationWatch=null;
  function stopGeneration(){
    if(!generationWatch)return;generationWatch.active=false;clearInterval(generationWatch.clock);clearTimeout(generationWatch.poll);generationWatch.abort?.abort();generationWatch=null;$('generation-feedback').hidden=true;
  }
  function watchGeneration(request,resume=false){
    stopGeneration();
    const watch={active:true,started:Date.now(),phase:'created',resume};generationWatch=watch;
    readerWorkbench?.showOperation(request);$('generation-feedback').hidden=false;if(['plan','lesson'].includes(request.kind))$('exploration').scrollIntoView({block:'start',behavior:'instant'});
    $('generation-title').textContent={branch:'正在展开这个方向',plan:'正在整理学习目录',lesson:'正在编写本章教材',assessment:'正在准备练习',review:'正在整理作答反馈'}[request.kind]||'正在准备';
    const hints=request.kind==='lesson'?['本次只生成这一章，后续按需继续。','课程与学习记录保存到账号，随时回来接着学。','本章会保留原理、逐步例题与练习。','生成后，可以从目录直接定位知识点。']:request.kind==='plan'?['确认目录后，先生成第一章，后续按需继续。','课程与学习记录保存到账号，随时回来接着学。','目录整理完成后，可以先核对学习范围。']:['你的选择已保留，无需重复点击。','完成后会自动进入下一步。'];
    const tick=()=>{const seconds=Math.floor((Date.now()-watch.started)/1000);$('generation-elapsed').textContent='已等待 '+seconds+' 秒';$('generation-hint').textContent=hints[Math.floor(seconds/9)%hints.length];};
    tick();watch.clock=setInterval(tick,1000);
    const poll=async()=>{
      if(!watch.active)return;
      watch.abort=new AbortController();
      try{
        const response=await fetch('/api/exploration/'+encodeURIComponent(request.sessionId)+'/progress/'+encodeURIComponent(request.requestId),{credentials:'same-origin',signal:AbortSignal.any([watch.abort.signal,AbortSignal.timeout(15000)])});
        if(!watch.active)return;
        if(response.status===401){save();location.replace('/login.html?next=/explore.html');return;}
        if(response.ok){
          const progress=await response.json();if(!watch.active)return;
          if(progress.startedAt)watch.started=Date.parse(progress.startedAt)||watch.started;
          watch.phase=progress.stage;
          const names={created:'请求已收到，正在准备。',retrieving:'正在取得教材与参考材料。',teaching:'AI 正在生成内容。',diagnosing:'正在校验内容结构与引用。',practicing:'正在核对实际作答。',completed:'内容已保存，正在打开。'};
          const label=progress.status==='failed'?'这次生成未完成，正在恢复记录。':names[progress.stage]||'请求仍在处理中。';if($('generation-stage').textContent!==label)$('generation-stage').textContent=label;
          $('generation-feedback').dataset.stage=progress.stage;
          document.querySelector('.generation-track').setAttribute('aria-valuetext',$('generation-stage').textContent);
          if(resume&&progress.status!=='running'){stopGeneration();await restore();return;}
          if(resume&&Date.now()-watch.started>300000){stopGeneration();await restore();return;}
        }else if(response.status===404)$('generation-stage').textContent='请求已发出，正在等待服务确认。';
        else $('generation-stage').textContent='状态暂时未能更新，正在等待服务返回。';
      }catch{if(watch.active)$('generation-stage').textContent='状态连接暂时中断；输入与选择已保留。';}
      if(watch.active)watch.poll=setTimeout(poll,4000);
    };
    $('generation-stage').textContent='请求已发出，正在等待服务确认。';poll();
  }
  const offeredDirections=new Set();
  function offerDirection(){
    if(state.busy||state.view!=='map'||!state.data||$('direction-confirm').open)return;
    const node=state.data.nodes.find(item=>item.id===state.selectedId),record=node&&branchRecord(node.id);if(!record||offeredDirections.has(node.id)||state.exploringFurther===node.id||record.input.continueExploring===true)return;
    const proposal=directionProposal(explorationPath(state.data.nodes,node.id),record.content.decision);if(!proposal)return;
    offeredDirections.add(node.id);$('direction-confirm-target').textContent=proposal.target;$('direction-confirm-reason').textContent=proposal.reason;$('direction-confirm').showModal();
  }
  function controls() {
    for(const node of document.querySelectorAll('main button,main select,main input,main textarea')) node.disabled=(state.busy||failed?.running===true)&&!(node.classList.contains('progress-star')||(node.matches('.point-link[data-point-chapter]')&&Number(node.dataset.pointChapter)===currentLesson()?.content.lessonIndex))||node.dataset.unavailable==='true';
    $('start-reading').disabled=state.busy||!state.data;
    $('start-recheck-assessment').disabled=state.busy||!recheckBaseline('chapter');
    $('start-transfer-assessment').disabled=state.busy||!state.data?.records.some(item=>item.status==='completed'&&item.input.kind==='review'&&item.input.lessonId===state.lessonId&&item.content.assessmentScope==='chapter'&&(item.content.assessmentMode||'practice')==='practice'&&item.input.answers?.some(answer=>answer.trim()));
    $('map-back').disabled=state.busy||!state.data?.nodes.find(item=>item.id===state.selectedId)?.parentId;
    $('retry-operation').disabled=state.busy||failed?.running===true;
    for(const id of ['map-panel','setup-panel','plan-panel','study-panel'])$(id).setAttribute('aria-busy',String(state.busy||failed?.running===true));
    for(const [id,label] of [['start-reading','下一步'],['setup-next','下一步，查看课程目录'],['confirm-plan',generatedChapters(state.planId).has(state.planStartIndex)?'阅读本章':state.planStartIndex===0?'开始第一章':'开始这一章']]){const button=$(id);if(button)button.textContent=state.busy&&((id==='setup-next'&&state.pending?.kind==='plan')||(id==='confirm-plan'&&state.pending?.kind==='lesson'))?'正在准备…':label;}
    offerDirection();
  }
  function setError(error) {
    $('operation-status').textContent='';
    $('operation-error').textContent=error.name==='TimeoutError'?'等待较久，选择与输入已保留。请先恢复记录，再决定是否重试。':error.message||'网络连接中断，请恢复记录。';
    $('operation-error').hidden=false;
    $('recovery-actions').hidden=false;
  }
  let lineFrame=0;
  function scheduleLines(){if(!lineFrame)lineFrame=requestAnimationFrame(()=>{lineFrame=0;drawLines();});}
  function drawLines(){
    if($('map-panel').hidden)return;
    const stage=$('mind-map'),svg=$('map-lines'),box=stage.getBoundingClientRect(),current=$('map-current').querySelector('button'),parent=$('map-parent').querySelector('button'),pairs=[];
    if(parent&&current)pairs.push([parent,current]);
    if(current)for(const child of $('map-branches').querySelectorAll('.map-node'))pairs.push([current,child]);
    const vertical=matchMedia('(max-width:760px)').matches;
    const paths=pairs.map(([from,to])=>{
      const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
      const x1=(vertical?a.x+a.width/2:a.right)-box.x,y1=(vertical?a.bottom:a.y+a.height/2)-box.y,x2=(vertical?b.x+b.width/2:b.x)-box.x,y2=(vertical?b.y:b.y+b.height/2)-box.y,middle=vertical?(y1+y2)/2:(x1+x2)/2;
      return vertical?`M${x1} ${y1} C${x1} ${middle} ${x2} ${middle} ${x2} ${y2}`:`M${x1} ${y1} C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`;
    });
    const fragment=document.createDocumentFragment();for(const d of paths){const line=document.createElementNS('http://www.w3.org/2000/svg','path');line.setAttribute('d',d);fragment.append(line);}
    svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);svg.replaceChildren(fragment);
  }
  function branchRecord(nodeId) {return state.data?.records.findLast(item=>item.status==='completed'&&item.input.kind==='branch'&&(item.content.focus?.id||item.input.nodeId)===nodeId);}
  function nodeButton(node) {
    const button=element('button','map-node');button.type='button';button.title=node.label+'\n'+node.hook;button.dataset.nodeId=node.id;button.setAttribute('aria-expanded',String(state.data?.nodes.some(item=>item.parentId===node.id)));
    button.append(element('strong','',node.label),element('span','',node.hook));
    button.addEventListener('click',()=>selectNode(node.id));return button;
  }
  function renderMap() {
    if(!state.data)return;
    const node=state.data.nodes.find(item=>item.id===state.selectedId)||state.data.nodes[0];state.selectedId=node.id;
    const path=explorationPath(state.data.nodes,node.id), record=branchRecord(node.id),ready=record?.content.decision?.ready===true&&state.exploringFurther!==node.id;
    $('decision-target').textContent=record?.content.decision?.target||node.label;
    $('decision-status').textContent=record?.content.decision?.ready?'方向已明确，下一步选择教材。':'继续点选分支，或直接学习当前主题。';
    $('direction-ready').hidden=!ready;$('direction-ready-message').textContent='方向已经明确，点击“下一步”选择教材。';
    $('path-breadcrumbs').replaceChildren();
    for(const item of path){const button=element('button','',item.label);button.type='button';if(item.id===node.id)button.setAttribute('aria-current','location');button.addEventListener('click',()=>selectNode(item.id));$('path-breadcrumbs').append(button);}
    $('map-parent').replaceChildren();$('map-current').replaceChildren(nodeButton(node));$('map-branches').replaceChildren();
    $('mind-map').classList.toggle('is-root',!node.parentId);$('mind-map').classList.toggle('is-ready',ready);
    if(node.parentId){const parent=state.data.nodes.find(item=>item.id===node.parentId);if(parent)$('map-parent').append(nodeButton(parent));}
    for(const child of state.data.nodes.filter(item=>item.parentId===node.id))$('map-branches').append(nodeButton(child));
    if(!$('map-branches').childElementCount){$('map-branches').append(element('p','map-empty',ready?'方向已明确，可以规划课程；也可以继续看看其他选择。':state.busy?'正在沿着你的想法寻找新的方向…':'这里还没有展开，可以继续探索。'));const more=element('button','quiet','继续探索');more.type='button';more.addEventListener('click',continueExploring);$('map-branches').append(more);}
    $('branch-prompt').textContent=record?.content.prompt||'先看看有哪些可能，再选让你感兴趣的一条。';
    if(document.activeElement!==$('custom-direction'))$('custom-direction').value=state.customDirectionDraft;
    $('map-back').hidden=!node.parentId;
    $('check-in').hidden=!record?.content.checkIn;$('experience-details').hidden=!record?.content.checkIn;
    if($('experience-details').dataset.node!==node.id){$('experience-details').open=!state.checkIns.length&&path.length===1;$('experience-details').dataset.node=node.id;}
    $('check-in-choices').replaceChildren();
    if(record?.content.checkIn){
      $('check-in-question').textContent=record.content.checkIn.question;
      record.content.checkIn.choices.forEach((label,index)=>{
        const button=element('button','',label);button.type='button';button.setAttribute('aria-pressed',String(state.checkIns.some(item=>item.runId===record.id&&item.index===index)));
        button.addEventListener('click',()=>{state.checkIns=state.checkIns.filter(item=>item.runId!==record.id);state.checkIns.push({runId:record.id,index});state.checkIns=state.checkIns.slice(-12);save();for(const choice of $('check-in-choices').querySelectorAll('button'))choice.setAttribute('aria-pressed',String(choice===button));});$('check-in-choices').append(button);
      });
    }
    scheduleLines();
  }
  const recordsDialog=$('reading-records');let readerWorkbench=null,recordNoticeTimer=null,requestedRecordView=new URLSearchParams(location.search).get('records')==='1';
  function closeReadingRecords(){if(recordsDialog.open)recordsDialog.close();$('lesson-help').open=false;lessonHelp.stop();readerWorkbench?.dockHelp();}
  function showReadingRecords(tab='notes'){
    readingNotes.dismissSelection();
    const questions=tab==='questions';
    if(questions)readerWorkbench?.showHelpRecords();
    for(const [name,selected] of [['notes',!questions],['questions',questions]]){$('records-'+name+'-panel').hidden=!selected;$('records-'+name+'-tab').setAttribute('aria-selected',String(selected));$('records-'+name+'-tab').tabIndex=selected?0:-1;}
    if(!recordsDialog.open)recordsDialog.showModal();
    $('reading-notes').open=true;$('lesson-help').open=questions;
    if(!questions)lessonHelp.stop();
  }
  function showNoteNotice(value){const notice=$('reading-note-notice');notice.querySelector('span').textContent=value;notice.hidden=false;clearTimeout(recordNoticeTimer);recordNoticeTimer=setTimeout(()=>notice.hidden=true,10000);}
  $('open-reading-records').addEventListener('click',()=>showReadingRecords());
  $('records-lesson').addEventListener('change',()=>{const lessonId=$('records-lesson').value;if(!lessonId||lessonId===state.lessonId)return;const url=new URL('/explore.html',location.origin);url.searchParams.set('session',state.data.sessionId);url.searchParams.set('lessonId',lessonId);url.searchParams.set('records','1');location.assign(url);});
  $('close-reading-records').addEventListener('click',closeReadingRecords);
  $('dismiss-note-notice').addEventListener('click',()=>$('reading-note-notice').hidden=true);
  recordsDialog.addEventListener('close',()=>{$('lesson-help').open=false;lessonHelp.stop();});
  for(const name of ['notes','questions']){$('records-'+name+'-tab').addEventListener('click',()=>showReadingRecords(name));$('records-'+name+'-tab').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?'notes':event.key==='End'?'questions':name==='notes'?'questions':'notes';showReadingRecords(next);$('records-'+next+'-tab').focus();});}
  function askReadingSection(index){showReadingRecords('questions');lessonHelp.openSection(index);}
  const narration=createLessonAudio($('lesson-narration')),lessonHelp=createLessonHelp($('lesson-help'),point=>{closeReadingRecords();jumpToPoint(point);}),learningTools=createLearningTools($('learning-tools')),readingNotes=createReadingNotes($('reading-notes'),$('lesson-sections'),{beforeNavigate:target=>{closeReadingRecords();const content=currentLesson()?.content,section=content?.sections[target.sectionIndex];if(section)readerWorkbench.selectPoint(section.knowledgePoint??target.sectionIndex,isCourseFramework(content.courseFramework)&&target.field==='example'?'example':'learn');},onNotice:showNoteNotice,onExplain:selected=>{if(selected.lessonId!==currentLesson()?.id)return;if(recordsDialog.open)closeReadingRecords();readerWorkbench.openMentor();lessonHelp.explainSelection(selected);}});
  const creationStudio=createLearningCreations($('learning-creations'),{onPractice:point=>startAssessment('point',point,recheckBaseline('point',point)?'recheck':'practice'),onRead:jumpToPoint,onOpen:()=>{directoryAnchor=null;cancelAnimationFrame(directoryRestoreFrame);if(matchMedia('(max-width:760px)').matches){$('reader-outline-container').open=false;$('reader-directory').open=false;}}});
  const assessmentPanel=$('assessment-panel');
  readerWorkbench=createReaderWorkbench({onPractice:point=>startAssessment('point',point),onRecheck:point=>startAssessment('point',point,'recheck'),onCreate:point=>creationStudio.openPoint(point),canRecheck:point=>!!recheckBaseline('point',point),onMentorToggle:collapsed=>{if(state.view==='reading'&&state.data){state.mentorCollapsed=collapsed;save();}},onPoint:point=>{state.assessmentId=null;narration.selectPoint(point);lessonHelp.selectPoint(point);}});
  const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  let pointObserver=null,lastRenderedLesson=null,directoryAnchor=null,directoryRestoreFrame=0;
  function jumpToPoint(point){
    readerWorkbench.selectPoint(point);
    const target=$('lesson-point-'+point);if(!target)return;directoryAnchor=null;cancelAnimationFrame(directoryRestoreFrame);narration.selectPoint(point);
    if(matchMedia('(max-width:760px)').matches){$('reader-outline-container').open=false;$('reader-directory').open=false;}
    for(const link of document.querySelectorAll('.point-link'))link.classList.toggle('is-active',Number(link.dataset.pointIndex)===point&&Number(link.dataset.pointChapter)===currentLesson()?.content.lessonIndex);
    target.classList.remove('is-spotlight');requestAnimationFrame(()=>target.classList.add('is-spotlight'));target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});
  }
  async function openPoint(chapter,point){const record=currentLesson();if(state.busy&&record?.content.lessonIndex!==chapter)return;if(record?.content.lessonIndex!==chapter){state.planId=planRecord(record)?.id;await openChapter(chapter);}if(currentLesson()?.content.lessonIndex===chapter)jumpToPoint(point);}
  function currentAssessment(){return state.data?.records.find(item=>item.id===state.assessmentId&&item.input.kind==='assessment'&&item.status==='completed'&&item.input.lessonId===state.lessonId);}
  function recheckBaseline(scope,point=null){return state.data?.records.filter(item=>item.status==='completed'&&item.input.kind==='review'&&item.input.lessonId===state.lessonId&&item.input.assessmentId&&(scope!=='chapter'||item.content.assessmentScope==='chapter')&&item.content.results?.some(result=>(scope==='chapter'||result.knowledgePoint===point)&&item.input.answers?.[result.index]?.trim())).at(-1);}
  async function startAssessment(scope,point=null,assessmentMode='practice'){
    readerWorkbench.syncAssessment(scope,point);
    if(state.busy)return;const record=currentLesson(),baseline=assessmentMode==='recheck'?recheckBaseline(scope,point):null,cached=assessmentMode!=='recheck'&&state.data.records.find(item=>item.status==='completed'&&item.input.kind==='assessment'&&item.input.lessonId===record.id&&item.content.assessmentVersion===2&&item.content.scope===scope&&(item.content.mode||'practice')===assessmentMode&&item.content.knowledgePoint===point&&(assessmentMode!=='transfer'||item.content.qualityReview==='reasoned_model_reviewed'));
    if(cached){state.assessmentId=cached.id;save();renderAssessments();readerWorkbench.syncAssessment(scope,point);assessmentPanel.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});return;}
    if(assessmentMode==='recheck'&&!baseline){setError(new Error('先完成这个知识点或本章的一次练习，再尝试换题复检。'));return;}
    state.assessmentId=null;assessmentPanel.hidden=true;$('assessment-error').hidden=true;$('assessment-title').textContent=assessmentMode==='recheck'?'正在准备复检新题…':assessmentMode==='transfer'?'正在准备新的迁移情境…':scope==='point'?'正在准备星点挑战…':'正在准备章节测验…';$('assessment-instructions').textContent='题目会根据本章编程知识与实际应用生成。';$('assessment-questions').replaceChildren();$('assessment-results').hidden=true;$('submit-assessment').hidden=true;
    readerWorkbench.syncAssessment(scope,point);
    await act(payload('assessment',{lessonId:record.id,assessmentScope:scope,assessmentMode,knowledgePoint:point,...(baseline?{recheckOf:baseline.id}:{})}));
  }
  function renderAssessments(){
    const lesson=currentLesson();if(!lesson)return;const points=lesson.content.chapterPoints||lesson.content.sections.map(item=>item.title),assessments=state.data.records.filter(item=>item.status==='completed'&&item.input.kind==='assessment'&&item.input.lessonId===lesson.id),reviews=state.data.records.filter(item=>item.status==='completed'&&item.input.kind==='review'&&item.input.assessmentId&&item.input.lessonId===lesson.id);
    for(const button of document.querySelectorAll('[data-recheck-point]'))button.hidden=!recheckBaseline('point',Number(button.dataset.recheckPoint));
    $('start-recheck-assessment').disabled=state.busy||!recheckBaseline('chapter');

    let assessment=currentAssessment();if(!assessment){state.assessmentId=null;assessmentPanel.hidden=true;}else{
      const data=assessment.content,latestReview=reviews.filter(item=>item.input.assessmentId===assessment.id).at(-1),review=Object.hasOwn(state.assessmentDrafts,assessment.id)?null:latestReview,draft=state.assessmentDrafts[assessment.id]||review?.input.answers||[];
      assessmentPanel.hidden=false;$('assessment-kind').textContent=data.mode==='recheck'?'换题复检 · 新题重新作答':data.mode==='transfer'?'迁移自测 · 换情境应用':data.scope==='point'?'星点挑战 · '+points[data.knowledgePoint]:'章节测验 · 综合应用';$('assessment-title').textContent=data.title;$('assessment-instructions').textContent=data.instructions;$('submit-assessment').hidden=false;$('assessment-error').hidden=true;$('assessment-questions').replaceChildren();
      const update=(index,value)=>{state.assessmentDrafts[assessment.id]||=draft.slice();state.assessmentDrafts[assessment.id][index]=value;save();};
      data.questions.forEach((question,index)=>{
        const box=element('fieldset','quiz-question'),legend=element('legend','',(index+1)+'. '+question.prompt);box.append(legend);
        if(question.type==='choice')question.options.forEach((option,i)=>{const label=element('label','quiz-option'),input=element('input');input.type='radio';input.name=assessment.id+'-'+question.id;input.value=i;input.checked=String(draft[index])===String(i);input.addEventListener('change',()=>update(index,String(i)));label.append(input,element('span','',option));box.append(label);});
        else if(question.type==='order'){
          let order;try{order=JSON.parse(draft[index]||'null');}catch{}if(!Array.isArray(order)||order.length!==question.options.length)order=question.options.map((_,i)=>i).reverse();
          const list=element('ol','order-game');list.dataset.questionIndex=index;const draw=()=>{list.dataset.order=JSON.stringify(order);list.replaceChildren();order.forEach((option,position)=>{const row=element('li');row.append(element('span','',question.options[option]));for(const [move,label]of [[-1,'上移'],[1,'下移']]){const button=element('button','order-move',label);button.type='button';button.disabled=position+move<0||position+move>=order.length;button.dataset.unavailable=String(button.disabled);button.setAttribute('aria-label',label+'：'+question.options[option]);button.addEventListener('click',()=>{[order[position],order[position+move]]=[order[position+move],order[position]];update(index,JSON.stringify(order));draw();list.children[position+move].querySelector('button:not(:disabled)')?.focus({preventScroll:true});});row.append(button);}list.append(row);});};draw();const confirm=element('button','quiet','确认当前顺序');confirm.type='button';confirm.addEventListener('click',()=>{update(index,JSON.stringify(order));confirm.textContent='当前顺序已记录';});box.append(element('p','quiz-note','移动步骤，或确认当前顺序后再提交。'),list,confirm);
        }else{const input=element('textarea',question.type==='code'?'code-answer':'');input.rows=question.type==='code'?7:4;input.maxLength=2000;input.value=draft[index]||'';input.setAttribute('aria-label','第'+(index+1)+'题作答');input.placeholder=question.type==='calculation'?'写出公式、计算步骤和单位。':question.type==='code'?'写出代码或分析过程。代码不会在这里自动运行。':'写清结论、依据和推理过程。';input.addEventListener('input',()=>update(index,input.value));box.append(input);}
        const hint=element('details','quiz-hint');hint.append(element('summary','','需要一点提示'),element('p','',question.hint));const back=element('button','quiet','回看：'+points[question.knowledgePoint]);back.type='button';back.addEventListener('click',()=>jumpToPoint(question.knowledgePoint));box.append(hint,back);$('assessment-questions').append(box);
      });
      $('assessment-results').replaceChildren();$('assessment-results').classList.remove('is-celebrating');$('assessment-results').hidden=!review;if(review){const result=review.content;$('assessment-results').append(element('p','quiz-note','整组得分包含尚未作答的题；学情中的百分比按实际已答题计算，未答与答错分别记录。'));$('assessment-results').append(element('h3','assessment-score','整组得分 '+result.score+' / '+result.total+' · '+result.percentage+'%'),element('p','quiz-note',data.mode==='transfer'?'这是本次新情境的作答表现，不能据此认定长期掌握。':'这是本次作答结果。客观题按答案判定，主观题结合参考答案与评分点反馈。'));for(const item of result.results){const row=element('section','quiz-feedback'+(item.score<item.maxPoints?' needs-review':'')),back=element('button','quiet','回看这个知识点');back.type='button';back.addEventListener('click',()=>jumpToPoint(item.knowledgePoint));row.append(element('h4','','第'+(item.index+1)+'题 · '+item.score+'/'+item.maxPoints),element('p','',item.feedback),element('p','','参考答案：'+item.reference),element('p','','解析：'+item.explanation),back);$('assessment-results').append(row);}const retry=element('button','solid','遮住解析，重新作答');retry.type='button';retry.addEventListener('click',()=>{state.assessmentDrafts[assessment.id]=[];save();renderAssessments();$('assessment-questions').querySelector('input,textarea,button')?.focus({preventScroll:true});assessmentPanel.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});});const recheck=element('button','quiet','换一组新题复检');recheck.type='button';recheck.addEventListener('click',()=>startAssessment(data.scope,data.knowledgePoint,'recheck'));$('assessment-results').append(recheck);$('assessment-results').append(element('p','quiz-note',result.percentage<80?'先回看有疑问的知识点，再独立尝试；重做同一组题不等于掌握新情境。':'这次表现不错。试着换一个例子解释，重做同一组题不等于独立迁移。'),retry);}
    }
    pointObserver?.disconnect();pointObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const point=Number(entry.target.dataset.pointIndex);for(const link of document.querySelectorAll('.point-link'))link.classList.toggle('is-active',Number(link.dataset.pointIndex)===point&&Number(link.dataset.pointChapter)===lesson.content.lessonIndex);}},{rootMargin:'-15% 0px -55% 0px'});for(const section of document.querySelectorAll('.lesson-section'))pointObserver.observe(section);
    if(assessment)readerWorkbench.syncAssessment(assessment.content.scope,assessment.content.knowledgePoint);
  }
  function currentLesson(){return state.data?.records.find(item=>item.id===state.lessonId&&item.status==='completed'&&item.input.kind==='lesson');}
  function planRecord(record=currentLesson()){const id=record?.content.planId||record?.input.planId||state.planId;return state.data?.records.find(item=>item.id===id&&item.status==='completed'&&item.input.kind==='plan');}
  function generatedChapters(planId){const map=new Map();for(const record of state.data?.records||[])if(record.status==='completed'&&record.input.kind==='lesson'&&(record.content.planId===planId||record.input.planId===planId))map.set(record.content.lessonIndex,record);return map;}
  function lessonOutline(record=currentLesson()){return courseSteps(planRecord(record)?.content||{steps:record?.content.outline||[]});}
  function planSelection(){
    const plan=state.data?.records.find(item=>item.id===state.planId),steps=courseSteps(plan?.content);if(!steps[state.planStartIndex])state.planStartIndex=0;
    $('plan-selected-lesson').textContent='准备学习：'+(steps[state.planStartIndex]?.title||'第一章')+'。一次只生成这一章，后续由你决定。';
    $('confirm-plan').textContent=generatedChapters(state.planId).has(state.planStartIndex)?'阅读已生成的本章':state.planStartIndex===0?'开始第一章':'开始这一章';
  }
  function renderSyllabus(plan,container,reading=false,query=''){
    container.replaceChildren();const steps=courseSteps(plan),lookup=new Map(steps.map((step,index)=>[step.key,index])),generated=generatedChapters(reading?planRecord()?.id:state.planId),active=currentLesson()?.content.lessonIndex;
    plan.stages.forEach((stage,si)=>{
      const stageBox=element('details',reading?'outline-stage':'syllabus-stage');stageBox.open=!!query||(reading?steps[active]?.stageIndex===si:si===0);
      const summary=element('summary','',stage.title);if(!reading)summary.append(element('small','',stage.chapters.length+' 章'));stageBox.append(summary);let chapters=0;
      stage.chapters.forEach((chapter,ci)=>{
        const points=chapter.knowledgePoints.filter(point=>(stage.title+' '+chapter.title+' '+point).toLocaleLowerCase().includes(query.toLocaleLowerCase()));if(query&&!points.length)return;chapters++;
        const index=lookup.get(`s${si}-c${ci}`),box=element('details',reading?'outline-chapter':'syllabus-chapter');box.open=!!query||(reading?index===active:false);
        box.append(element('summary','',chapter.title));
        if(!reading)box.append(element('p','chapter-context','本章目标：'+chapter.goal+'\n先修：'+(chapter.prerequisites.join('、')||'本阶段前置基础')));
        const list=element('ul','knowledge-list');for(const point of points){const row=element('li');if(reading){const link=element('button','point-link',point);link.type='button';link.dataset.pointIndex=chapter.knowledgePoints.indexOf(point);link.dataset.pointChapter=index;link.title=generated.has(index)?'定位到这个知识点':'生成本章教材后定位';link.addEventListener('click',()=>openPoint(index,Number(link.dataset.pointIndex)));row.append(link);}else row.append(element('p','chapter-context',point));list.append(row);}box.append(list);
        if(!reading){const open=element('button','knowledge-point'+(generated.has(index)?' is-generated':''));open.type='button';open.dataset.chapterIndex=index;open.append(element('span','','从本章开始'),element('small','',generated.has(index)?'已生成':'按需生成'));open.setAttribute('aria-pressed',String(index===state.planStartIndex));
          open.addEventListener('click',()=>{state.planStartIndex=index;save();for(const item of container.querySelectorAll('[data-chapter-index]'))item.setAttribute('aria-pressed',String(Number(item.dataset.chapterIndex)===index));planSelection();});box.append(open);}
        if(!reading)box.append(element('p','chapter-context','本章练习：'+chapter.practice));stageBox.append(box);
      });
      if(!chapters)return;if(!reading){const assessment=element('details','stage-assessment');assessment.append(element('summary','','学完这一单元，怎么检验？'),element('p','',stage.assessment));stageBox.append(assessment);}
      if(reading){const row=element('li');row.append(stageBox);container.append(row);}else container.append(stageBox);
    });
    if(!container.childElementCount)container.append(element('p','chapter-context','没有匹配的知识点，请换个关键词。'));
  }
  function chooseBook(id){
    const book=textbooks.find(item=>item.id===id&&item.importable);
    state.textbookId=book?.id||'';
    if(book){state.textbook=book.originalTitle+' · '+book.author+' · '+book.version;state.syllabus=book.toc.join('\n');}
    else if(textbooks.some(item=>state.textbook.startsWith(item.originalTitle))){state.textbook='';state.syllabus='';}
    save();renderSetup();
  }
  function renderSetup(){
    const node=state.data?.nodes.find(item=>item.id===state.selectedId),matches=recommendTextbooks(node?.label||state.topic);
    $('setup-target').textContent='学习方向：'+(node?.label||state.topic);
    const select=$('learning-book');select.replaceChildren(new Option('先按当前方向规划课程',''));
    for(const book of textbooks.filter(item=>item.importable))select.add(new Option(book.title,book.id));
    select.value=state.textbookId;
    const chosen=textbooks.find(book=>book.id===state.textbookId),box=$('recommended-book');box.replaceChildren();
    if(state.sourceMaterial&&!chosen){
      box.append(element('h3','','使用你已提供的教材材料'),element('p','',state.materialSection||state.textbook||'按本次材料与范围组织目录。'));
    }else if(chosen){
      box.append(element('h3','',chosen.title),element('p','',chosen.author+' · '+chosen.version+' · '+chosen.language),element('p','','适用方向：'+chosen.subject+'。以本书相关章节为依据，正文按小节逐次生成。'));
      const link=element('a','','查看原版与许可');link.href=chosen.url;link.target='_blank';link.rel='noopener noreferrer';box.append(link);
    }else{
      box.append(element('h3','',state.textbook?'使用你指定的教材':'暂未找到可直接精讲的匹配教材'),element('p','',state.textbook?'已记录：'+state.textbook+'。尚未取得原文时，不会声称已按全书核对。':'可以先规划课程；如需按书精讲，可指定教材并提供章节材料。'));
      for(const book of matches.filter(item=>!item.importable)){const link=element('a','book-reading-link',book.title+'（原版阅读）');link.href=book.url;link.target='_blank';link.rel='noopener noreferrer';box.append(link,element('p','',book.policy));}
    }
    $('textbook-title').value=state.textbook;$('provided-syllabus').value=state.syllabus;
    $('teaching-interactive').checked=state.teachingOptions.includes('interactive');$('teaching-values').checked=state.teachingOptions.includes('values');
  }
  function beginSetup(){
    if(state.busy)return;state.view='setup';
    const current=state.data.nodes.find(item=>item.id===state.selectedId),matches=recommendTextbooks(current?.label||state.topic);
    const autoSource=state.data.records.find(record=>record.input.textbookMaterial&&record.input.textbookMaterial===state.sourceMaterial),sourceBook=autoSource&&state.data.records.find(record=>record.id===autoSource.input.planId)?.input.textbookId;
    if(sourceBook&&!matches.some(book=>book.id===sourceBook)){state.sourceMaterial='';state.materialSection='';chooseBook('');}
    if(state.textbookId&&!recommendTextbooks(current?.label||state.topic).some(book=>book.id===state.textbookId)){if(state.sourceMaterial===currentLesson()?.input.textbookMaterial){state.sourceMaterial='';state.materialSection='';}chooseBook('');}
    if(!state.textbook&&!state.sourceMaterial){const node=state.data.nodes.find(item=>item.id===state.selectedId),book=recommendTextbooks(node?.label||state.topic).find(item=>item.importable);if(book)chooseBook(book.id);}
    save();render();$('exploration').scrollIntoView({block:'start',behavior:'instant'});
  }
  function renderPlan(){
    const record=state.data?.records.find(item=>item.id===state.planId&&item.status==='completed'&&item.input.kind==='plan');if(!record){state.view='map';return;}
    const plan=record.content,counts=courseCounts(plan);$('plan-title').textContent=plan.title;$('plan-goal').textContent=plan.goal;$('plan-why').textContent=plan.why;$('plan-book').textContent=plan.textbook?'主要教材：'+plan.textbook:'可在上一步指定教材；当前目录尚未按某本教材逐项核对。';
    $('course-summary').textContent=plan.stages?`${counts.stages} 个单元 · ${counts.chapters} 章 · 一次学一章`:'这是旧版简短规划，可以重新规划完整系统课程。';
    $('legacy-plan-section').parentElement.classList.toggle('is-systematic',!!plan.stages);
    $('plan-scope').textContent=plan.scope||'旧版规划没有完整分层目录。';$('plan-stages').hidden=!plan.stages;$('legacy-plan-section').hidden=!!plan.stages;$('course-search').parentElement.hidden=!plan.stages;
    if(plan.stages)renderSyllabus(plan,$('plan-stages'),false,$('course-search').value.trim());
    $('plan-steps').replaceChildren();for(const item of plan.steps||[]){const row=element('li');row.append(element('strong','',item.title),element('p','',item.goal));$('plan-steps').append(row);}
    $('plan-related').replaceChildren();for(const item of plan.related){const row=element('li');row.append(element('strong','',item.title),element('p','',item.connection));const explore=element('button','quiet','沿这个交叉方向看看');explore.type='button';explore.addEventListener('click',()=>{state.view='map';act(payload('branch',{customDirection:'我想沿着'+item.title+'这个交叉方向学习'}));});row.append(explore);$('plan-related').append(row);}
    $('coverage-basis').textContent=(plan.coverageBasis||'旧版简短课程规划')+(plan.textbook?'；指定教材：'+plan.textbook:'');
    $('plan-reference-sources').replaceChildren();for(const source of plan.referenceSources||[]){const row=element('li'),link=element('a','',source.title);link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';row.append(link);$('plan-reference-sources').append(row);}
    planSelection();
  }
  const labCleanups=[];
  function renderLesson(){
    const record=currentLesson();if(!record){state.view='map';return;}
    for(const dispose of labCleanups.splice(0))dispose();
    if(lastRenderedLesson!==record.id){$('reader-directory').scrollTop=0;lastRenderedLesson=record.id;}
    narration.setLesson(record);lessonHelp.setLesson(record);learningTools.setLesson(record);creationStudio.setLesson(record);
    const lesson=record.content;$('lesson-title').textContent=lesson.title;$('lesson-intro').textContent=lesson.intro;$('lesson-takeaway').textContent=lesson.takeaway;$('reading-path').textContent=lesson.path.join(' / ');
    const plan=planRecord(record),outline=lessonOutline(record);
    $('reader-directory').open=!state.directoryCollapsed;$('directory-toggle').title=state.directoryCollapsed?'展开课程目录':'收起课程目录';$('directory-toggle').setAttribute('aria-label',$('directory-toggle').title);
    $('reader-outline-container').open=!matchMedia('(max-width:760px)').matches;$('reader-tools').open=false;
    $('course-outline').replaceChildren();if(plan?.content.stages)renderSyllabus(plan.content,$('course-outline'),true);else outline.forEach((item,index)=>{const row=element('li'),chapter=element('button','point-link',item.title);chapter.type='button';chapter.addEventListener('click',()=>openPoint(index,0));row.append(chapter);if(index===lesson.lessonIndex){row.setAttribute('aria-current','step');lesson.sections.forEach((section,point)=>{const link=element('button','point-link',section.title);link.type='button';link.dataset.pointIndex=point;link.dataset.pointChapter=index;link.addEventListener('click',()=>jumpToPoint(point));row.append(link);});}$('course-outline').append(row);});
    const seenPoints=new Set();$('lesson-sections').replaceChildren();
    const materialCredit=materialAttribution(record.input.textbookMaterial||record.input.sourceMaterial||plan?.input.sourceMaterial||'');
    if(materialCredit){const source=element('details','point-source lesson-source'),link=element('a','quiet','阅读本节原版 ↗');link.href=materialCredit.url;link.target='_blank';link.rel='noopener noreferrer';source.append(element('summary','','本章所用教材与许可'),element('p','material-attribution',materialCredit.text),element('p','point-basis','本章由 AI 结合提供材料重新组织讲解，原文节选单独标注。'),link);$('lesson-sections').append(source);}
    for(const [sectionIndex,item] of lesson.sections.entries()){ const section=element('section','lesson-section');const pointIndex=item.knowledgePoint??sectionIndex;section.id='lesson-point-'+pointIndex+(seenPoints.has(pointIndex)?'-part-'+sectionIndex:'');seenPoints.add(pointIndex);section.dataset.pointIndex=pointIndex;section.tabIndex=-1;const listen=element('button','quiet section-listen','听这一节');listen.type='button';listen.hidden=!narration.available;listen.addEventListener('click',()=>narration.playSection(sectionIndex));const ask=element('button','quiet section-ask','问问星伴');ask.type='button';ask.addEventListener('click',()=>askReadingSection(sectionIndex));section.append(listen);section.append(element('h2','',item.title),...renderReadingContent(item,sectionIndex,lesson.terms||[]),ask);if(item.sourceQuote){const source=element('details','point-source');source.append(element('summary','','对应材料节选'),element('blockquote','',item.sourceQuote));section.append(source);}else if(record.input.textbookMaterial||record.input.sourceMaterial||plan?.input.sourceMaterial)section.append(element('p','point-basis',item.materialNote||'补充讲解 · 尚未据提供原文核对'));section.append(lessonImage({lessonId:record.id,section:sectionIndex},item.title,source=>jumpToPoint(source.point??pointIndex)));if(!lesson.sections.slice(sectionIndex+1).some(next=>(next.knowledgePoint??-1)===pointIndex)){
      const pointTitles=lesson.sections.filter((part,index)=>(part.knowledgePoint??index)===pointIndex).map(part=>part.title).join(' '),experiment=experimentForPoint(pointTitles,[lesson.title,...lesson.path].join(' '));
      if(experiment){
        const lab=element('details','lab-inline'),body=element('div','lab-inline-body'),mode=experiment==='loop'?'game':experiment;lab.append(element('summary','',mode==='game'?'互动理解 · 让循环动起来':'互动理解 · '+experimentTitles[experiment]),element('p','lab-context','围绕本节“'+pointTitles+'”，先操作、看变化，再做本节练习。'),body);
        let dispose=null;lab.addEventListener('toggle',()=>{if(lab.open&&!dispose){dispose=mountInteractiveLab(body,mode,record.id+':'+pointIndex,()=>{lab.open=false;startAssessment('point',pointIndex,recheckBaseline('point',pointIndex)?'recheck':'practice');});labCleanups.push(dispose);}});section.append(lab);
      }
      const deepen=element('a','quiet section-deepen','深入这个知识点');deepen.href='/workspace.html?'+new URLSearchParams({depth:lesson.title+'：'+pointTitles});section.append(deepen);const create=element('button','quiet section-create','动手表达这一点');create.type='button';create.addEventListener('click',()=>creationStudio.openPoint(pointIndex));section.append(create);const challenge=element('button','point-challenge','学完这一点，开始挑战 ✦');challenge.type='button';challenge.dataset.challengePoint=pointIndex;challenge.addEventListener('click',()=>startAssessment('point',pointIndex));const recheck=element('button','quiet','换题复检');recheck.type='button';recheck.hidden=true;recheck.dataset.recheckPoint=pointIndex;recheck.addEventListener('click',()=>startAssessment('point',pointIndex,'recheck'));section.append(challenge,recheck);}$('lesson-sections').append(section);}
    $('lesson-prerequisites').replaceChildren();if(lesson.objectives){$('lesson-prerequisites').append(element('h2','','本章目标与先修'));const list=element('ul');for(const objective of lesson.objectives)list.append(element('li','',objective));$('lesson-prerequisites').append(list,element('p','','先修：'+(lesson.prerequisites.join('、')||'无额外先修要求')));}
    readingNotes.setLesson(record);
    const recordHistory=state.data.records.filter(item=>item.status==='completed'&&item.input.kind==='lesson'&&item.content?.sections),recordVersions=new Map(),recordTotals=new Map();for(const item of recordHistory)recordTotals.set(item.content.title,(recordTotals.get(item.content.title)||0)+1);
    $('records-lesson').replaceChildren(...recordHistory.map(item=>{const version=(recordVersions.get(item.content.title)||0)+1;recordVersions.set(item.content.title,version);return new Option(item.content.title+(recordTotals.get(item.content.title)>1?' · 版本'+version:''),item.id);}));$('records-lesson').value=record.id;
    $('lesson-terms').replaceChildren();if(lesson.terms){$('lesson-terms').append(element('h2','','关键术语'));const list=element('dl');for(const term of lesson.terms)list.append(element('dt','',term.name),element('dd','',term.explanation));$('lesson-terms').append(list);}
    $('lesson-pitfalls').replaceChildren();if(lesson.pitfalls){$('lesson-pitfalls').append(element('h2','','常见误区与修正'));for(const item of lesson.pitfalls){const row=element('article');row.append(element('h3','',item.mistake),element('p','','原因：'+item.reason),element('p','','正确做法：'+item.correction));$('lesson-pitfalls').append(row);}}
    const review=state.data.records.filter(item=>item.status==='completed'&&item.input.kind==='review'&&item.input.lessonId===record.id).at(-1);
    if(state.answerLessonId!==record.id){state.answers=review?.input.answers||[];state.answerLessonId=record.id;}
    $('practice-questions').replaceChildren();lesson.questions.forEach((item,index)=>{
      const row=element('div','practice-question'),label=element('label','',item.question),input=element('textarea');input.id='practice-answer-'+index;input.maxLength=2000;input.rows=3;input.placeholder='写下你的理解，或试着解决这个问题。';input.value=state.answers[index]||'';label.htmlFor=input.id;input.addEventListener('input',()=>{state.answers[index]=input.value;save();});
      const hint=element('details');hint.append(element('summary','','给我一点提示'),element('p','',item.hint));row.append(label,input,hint);$('practice-questions').append(row);
    });
    $('review-results').replaceChildren();$('review-results').hidden=!review;
    if(review){review.content.feedback.forEach(text=>$('review-results').append(element('p','',text)));$('review-results').append(element('strong','','接下来可以这样试'),element('p','',review.content.suggestion));}
    $('lesson-sources').replaceChildren();for(const source of record.sources){try{const url=new URL(source.url);if(!['https:','http:'].includes(url.protocol)||url.username||url.password)continue;const row=element('li'),link=element('a','',source.title);link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';row.append(link);$('lesson-sources').append(row);}catch{}}
    $('source-note').textContent=record.sources.length?'只列出实际检索返回的网页。请核对原文与适用条件。':(record.input.textbookMaterial||record.input.sourceMaterial||plan?.input.sourceMaterial)?'本章依据已提供的教材材料讲解，具体依据可在各知识点展开；未取得额外网页参考。':'本课未检索到可核对的来源，内容依据模型知识生成，请另行核验。';
    $('practice-form').closest('section').hidden=true;
    if(document.activeElement!==$('reader-material'))$('reader-material').value=state.sourceMaterial||record.input.textbookMaterial||record.input.sourceMaterial||plan?.input.sourceMaterial||'';
    if(document.activeElement!==$('reader-material-section'))$('reader-material-section').value=state.materialSection||record.input.materialSection||plan?.input.materialSection||'';
    readerWorkbench.setMentorCollapsed(state.mentorCollapsed===true);readerWorkbench.setLesson(record,state.data.courseProgress?.planId===plan?.id?state.data.courseProgress:{total:plan?courseCounts(plan.content).points:lesson.chapterPoints?.length||1,practiced:0,percentage:0});
    renderAssessments();
    const hasNext=lesson.lessonIndex+1<outline.length;$('next-lesson').hidden=!hasNext;$('next-lesson-note').textContent=hasNext?'这一章适合你时，再生成下一章。不会提前生成后续正文。':'已到确认目录的末尾，可回看课程、练习，或补充教材目录重新规划。';
  }
  function render(){
    document.body.dataset.view=state.view;if(state.view!=='reading')readerWorkbench?.showOperation({});
    if(state.view!=='reading'){closeReadingRecords();narration.stop();lessonHelp.stop();learningTools.stop();creationStudio.stop();readingNotes.stop();}
    if(state.view==='plan')renderPlan();if(state.view==='reading')renderLesson();
    $('setup-panel').hidden=state.view!=='setup';if(state.view==='setup')renderSetup();
    for(const step of document.querySelectorAll('[data-flow]')){if(step.dataset.flow===state.view)step.setAttribute('aria-current','step');else step.removeAttribute('aria-current');}
    $('map-panel').hidden=!state.data||state.view!=='map';$('plan-panel').hidden=state.view!=='plan';$('study-panel').hidden=state.view!=='reading';
    if(state.view==='map')renderMap();
    for(const prefix of ['map','reading']){$(prefix+'-style').value=state.style;$(prefix+'-custom-style').value=state.customStyle;$(prefix+'-custom-style').hidden=state.style!=='custom';}
    $('course-mode').value=state.courseMode;$('textbook-title').value=state.textbook;$('provided-syllabus').value=state.syllabus;
    controls();
  }
  function accept(data,payload){
    state.data=data;state.sessionId=data.sessionId;state.topic=data.topic;
    const record=data.records.find(item=>item.id===data.generatedRunId);
    if(payload?.kind==='branch'){state.selectedId=record?.content.focus?.id||payload.nodeId;state.view='map';}
    if(payload?.kind==='plan'){state.planId=record.id;state.textbookId=record.input.textbookId||'';state.teachingOptions=record.input.teachingOptions||[];state.planStartIndex=0;state.view='plan';$('course-search').value='';}
    if(payload?.kind==='lesson'){state.directoryCollapsed=matchMedia('(max-width:760px)').matches;state.lessonId=record.id;state.selectedId=record.input.nodeId;state.sourceMaterial=record.input.textbookMaterial||record.input.sourceMaterial||'';state.materialSection=record.content.materialSection||record.input.materialSection||'';state.view='reading';state.answerLessonId=null;}
    if(payload?.kind==='assessment'){state.assessmentId=record.id;state.view='reading';}
    if(payload?.kind==='review'){state.view='reading';if(payload.assessmentId){state.assessmentId=payload.assessmentId;delete state.assessmentDrafts[payload.assessmentId];}}
    if(payload){state.pending=null;failed=null;try{if(sessionStorage.getItem(learningIntentKey)===state.topic){sessionStorage.removeItem(learningIntentKey);sessionStorage.removeItem(learningSetupKey);}}catch{}}
    save();render();if(payload?.kind==='branch'){const stage=$('mind-map');stage.classList.remove('is-entering');requestAnimationFrame(()=>stage.classList.add('is-entering'));}
  }
  async function restore(){
    if(!state.sessionId)return;
    state.busy=true;controls();
    try{
      const data=await api('/api/exploration/'+encodeURIComponent(state.sessionId)+(state.lessonId?'?lessonId='+encodeURIComponent(state.lessonId):''));
      const pending=state.pending&&data.records.find(item=>item.id===state.pending.requestId);
      if(pending?.status==='completed')accept({...data,generatedRunId:pending.id},state.pending);
      else{state.data=data;state.topic=data.topic;failed=state.pending?{payload:state.pending,knownFailed:pending?.status==='failed',running:pending?.status==='running'}:null;render();save();}
      $('operation-status').textContent=pending?.status==='running'?'上次生成仍在处理中，请稍后恢复记录。':'探索记录已恢复，可以继续。';
      $('recovery-actions').hidden=!failed;
      if(!failed)$('operation-error').hidden=true;
    }catch(error){setError(error);throw error;}finally{state.busy=false;controls();if(failed?.running&&state.pending)watchGeneration(state.pending,true);}
  }
  async function act(payload){
    if(state.busy)return;
    state.pending=payload;state.busy=true;failed=null;save();$('operation-error').hidden=true;$('recovery-actions').hidden=true;
    $('operation-status').textContent={branch:'正在沿着你的兴趣展开新的方向…',plan:'正在规划完整目录：阶段、章节、知识点、先修关系和阶段练习…',lesson:'正在生成这一章的详细教材，逐项展开本章知识点；后续章节不会提前生成…',assessment:'正在根据知识点准备练习…',review:'正在看你的实际回答，准备具体反馈…'}[payload.kind];controls();$('mind-map').classList.add('is-updating');watchGeneration(payload);
    try{const data=await api('/api/exploration',payload);accept(data,payload);$('operation-status').textContent='';if(payload.customDirection){state.customDirectionDraft='';$('custom-direction').value='';save();}if(['plan','lesson'].includes(payload.kind))$('exploration').scrollIntoView({block:'start',behavior:'instant'});if(payload.kind==='assessment'||payload.assessmentId){assessmentPanel.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});if(payload.kind==='review'&&currentAssessment()&&state.data.records.find(item=>item.id===data.generatedRunId)?.content.percentage>=80)$('assessment-results').classList.add('is-celebrating');}if(payload.kind==='review'&&!payload.assessmentId){$('review-results').tabIndex=-1;$('review-results').focus({preventScroll:true});$('review-results').scrollIntoView({block:'nearest',behavior:'instant'});}}
    catch(error){
      failed={payload,knownFailed:error.attemptStatus==='failed',running:error.attemptStatus==='running'};setError(error);save();
      try{const data=await api('/api/exploration/'+encodeURIComponent(state.sessionId)+(state.lessonId?'?lessonId='+encodeURIComponent(state.lessonId):''));const record=data.records.find(item=>item.id===payload.requestId);if(record?.status==='completed'){accept({...data,generatedRunId:record.id},payload);$('operation-error').hidden=true;$('recovery-actions').hidden=true;$('operation-status').textContent='内容已恢复。';}else{state.data=data;failed.knownFailed=record?.status==='failed'||failed.knownFailed;failed.running=record?.status==='running'||false;render();}}catch{}
    }finally{stopGeneration();state.busy=false;$('mind-map').classList.remove('is-updating');controls();if(failed?.running)watchGeneration(payload,true);if(payload.kind==='branch'&&payload.nodeId!==state.sessionId)$('map-current').querySelector('button')?.focus({preventScroll:true});}
  }
  function payload(kind,extra={}){return {kind,sessionId:state.sessionId,requestId:crypto.randomUUID(),nodeId:state.selectedId,style:state.style,customStyle:state.customStyle,checkIns:state.checkIns,courseMode:state.courseMode,...(kind==='plan'?{textbook:state.textbook,syllabus:state.syllabus,sourceMaterial:state.textbookId?'':state.sourceMaterial,materialSection:state.textbookId?'':state.materialSection,preparation:[state.preparation,...(state.confirmedDirection?.nodeId===state.selectedId?['已确认学习方向：'+state.confirmedDirection.target]:[])].filter(Boolean).join('\n'),textbookId:state.textbookId,teachingOptions:state.teachingOptions}:{}),...extra};}
  async function selectNode(nodeId){if(state.busy)return;state.selectedId=nodeId;state.view='map';state.exploringFurther=null;save();$('decision-target').textContent=state.data.nodes.find(item=>item.id===nodeId)?.label||state.topic;if(!branchRecord(nodeId))await act(payload('branch'));else{render();$('map-current').querySelector('button')?.focus({preventScroll:true});}}
  async function openChapter(index,exactLessonId=null){
    if(state.busy)return;const plan=state.data.records.find(item=>item.id===state.planId&&item.input.kind==='plan');if(!plan)return;const steps=courseSteps(plan.content);if(!steps[index])return;
    state.selectedId=plan.input.nodeId;const cached=exactLessonId?state.data.records.find(item=>item.id===exactLessonId&&item.status==='completed'&&item.input.kind==='lesson'&&item.content.lessonIndex===index&&(item.content.planId||item.input.planId)===plan.id):generatedChapters(plan.id).get(index);if(exactLessonId&&!cached)return;
    if(cached){if(state.data.practiceLessonId!==cached.id)state.data=await api('/api/exploration/'+state.sessionId+'?lessonId='+cached.id);state.sourceMaterial=cached.input.textbookMaterial||cached.input.sourceMaterial||plan.input.sourceMaterial||'';state.materialSection=cached.input.materialSection||plan.input.materialSection||'';state.assessmentId=null;state.lessonId=cached.id;state.style=cached.content.style;state.customStyle=cached.content.customStyle||'';state.view='reading';state.pending=null;failed=null;$('operation-error').hidden=true;$('recovery-actions').hidden=true;save();render();$('exploration').scrollIntoView({block:'start',behavior:'instant'});return;}
    const previous=currentLesson(),samePlan=!!previous&&planRecord(previous)?.id===plan.id;await act(payload('lesson',{planId:plan.id,mode:samePlan&&previous.content.lessonIndex+1===index?'next':'open',lessonIndex:index,...(samePlan?{lessonId:previous.id}:{})}));
  }
  function styleValid(){if(state.style==='custom'&&!state.customStyle.trim()){setError(new Error('请用一句话描述你喜欢怎样的讲解。'));return false;}return true;}
  async function newTopic(topic,setup=null){Object.assign(state,{courseMode:'systematic',textbook:'',syllabus:'',sourceMaterial:'',materialSection:'',preparation:'',assessmentId:null,assessmentDrafts:{},textbookId:'',teachingOptions:[]},setup||{});state.sessionId=crypto.randomUUID();state.topic=topic;state.selectedId=state.sessionId;state.lessonId=null;state.planId=null;state.checkIns=[];state.customDirectionDraft='';state.exploringFurther=null;state.confirmedDirection=null;state.view='map';state.data={sessionId:state.sessionId,topic,nodes:[{id:state.sessionId,parentId:null,label:topic,hook:'从这个主题，看看有哪些可能。'}],records:[]};$('topic-entry').hidden=true;await act(payload(setup?'plan':'branch',{topic}));}
  $('topic-entry').addEventListener('submit',event=>{event.preventDefault();const value=learningGoal($('explore-topic').value);if(value)newTopic(value);});
  for(const button of document.querySelectorAll('[data-topic-goal]'))button.addEventListener('click',()=>{$('explore-topic').value=button.dataset.topicGoal;$('explore-topic').focus({preventScroll:true});});
  $('map-back').addEventListener('click',()=>{const current=state.data.nodes.find(item=>item.id===state.selectedId);if(current?.parentId)selectNode(current.parentId);});
  $('custom-direction').addEventListener('input',event=>{state.customDirectionDraft=event.target.value;save();});
  $('custom-direction-form').addEventListener('submit',event=>{event.preventDefault();const value=$('custom-direction').value.trim();if(value&&value.length<=160)act(payload('branch',{customDirection:value}));});
  $('start-reading').addEventListener('click',beginSetup);
  $('direction-confirm-yes').addEventListener('click',()=>{state.confirmedDirection={nodeId:state.selectedId,target:$('direction-confirm-target').textContent};$('direction-confirm').close();beginSetup();});
  async function continueExploring(){if(state.busy)return;state.exploringFurther=state.selectedId;$('direction-confirm').close();save();const children=state.data.nodes.filter(item=>item.parentId===state.selectedId);if(children.length){renderMap();$('map-branches').querySelector('button')?.focus({preventScroll:true});}else await act(payload('branch',{continueExploring:true}));}
  $('direction-confirm-more').addEventListener('click',continueExploring);
  $('direction-confirm-back').addEventListener('click',()=>{$('direction-confirm').close();$('map-back').click();});
  $('setup-back').addEventListener('click',()=>{state.view='map';save();render();});
  $('setup-next').addEventListener('click',()=>{if(styleValid())act(payload('plan'));});
  $('learning-book').addEventListener('change',event=>chooseBook(event.target.value));
  for(const id of ['teaching-interactive','teaching-values'])$(id).addEventListener('change',()=>{state.teachingOptions=[...($('teaching-interactive').checked?['interactive']:[]),...($('teaching-values').checked?['values']:[])];save();});
  $('confirm-plan').addEventListener('click',()=>{if(styleValid())openChapter(state.planStartIndex);});
  $('course-mode').addEventListener('change',event=>{state.courseMode=event.target.value;save();});
  for(const [id,key]of [['textbook-title','textbook'],['provided-syllabus','syllabus']])$(id).addEventListener('input',event=>{state[key]=event.target.value;state.textbookId='';save();});
  $('course-search').addEventListener('input',renderPlan);
  $('expand-syllabus').addEventListener('click',event=>{const open=event.currentTarget.dataset.open!=='true';event.currentTarget.dataset.open=String(open);event.currentTarget.textContent=open?'收起目录':'展开全部目录';for(const detail of $('plan-stages').querySelectorAll('details'))detail.open=open;});
  $('rebuild-course').addEventListener('click',()=>act(payload('plan')));
  $('view-syllabus').addEventListener('click',()=>{const record=currentLesson(),plan=planRecord(record);if(plan){state.planId=plan.id;state.planStartIndex=record.content.lessonIndex;state.view='plan';save();render();$('exploration').scrollIntoView({block:'start',behavior:'instant'});}});
  $('return-map').addEventListener('click',()=>{state.view='map';save();render();});
  $('revise-direction').addEventListener('click',beginSetup);
  for(const prefix of ['map','reading']){
    $(prefix+'-style').addEventListener('change',event=>{state.style=event.target.value;save();$(prefix+'-custom-style').hidden=state.style!=='custom';});
    $(prefix+'-custom-style').addEventListener('input',event=>{state.customStyle=event.target.value;save();});
  }
  new ResizeObserver(()=>{$('reader-directory').style.setProperty('--reader-nav-offset',(document.querySelector('.reading-navigation').getBoundingClientRect().height+16)+'px');}).observe(document.querySelector('.reading-navigation'));
  function rememberReadingPosition(){
    const top=Math.max(0,document.querySelector('.reading-navigation').getBoundingClientRect().bottom),focused=document.activeElement?.closest('.lesson-section');
    const node=focused&&focused.getBoundingClientRect().top>=top-40&&focused.getBoundingClientRect().top<innerHeight?focused:[...document.querySelectorAll('.lesson-section>h2,.lesson-section>p,.lesson-section>pre')].find(node=>{const box=node.getBoundingClientRect();return box.bottom>top&&box.top<innerHeight;});
    directoryAnchor=node?{node,top:node.getBoundingClientRect().top}:null;
  }
  $('directory-toggle').addEventListener('pointerdown',rememberReadingPosition);
  $('directory-toggle').addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key))rememberReadingPosition();});
  $('reader-directory').addEventListener('toggle',()=>{
    if(state.view!=='reading'||!state.data)return;
    state.directoryCollapsed=!$('reader-directory').open;
    if(!state.directoryCollapsed)$('reader-outline-container').open=true;
    $('directory-toggle').title=state.directoryCollapsed?'展开课程目录':'收起课程目录';$('directory-toggle').setAttribute('aria-label',$('directory-toggle').title);save();
    const anchor=directoryAnchor;directoryAnchor=null;if(anchor)directoryRestoreFrame=requestAnimationFrame(()=>{directoryRestoreFrame=0;if(anchor.node.isConnected)scrollBy({top:anchor.node.getBoundingClientRect().top-anchor.top,behavior:'instant'});});
  });
  $('reader-directory').addEventListener('keydown',event=>{if(event.key==='Escape'&&$('reader-directory').open){event.preventDefault();rememberReadingPosition();$('reader-directory').open=false;$('directory-toggle').focus({preventScroll:true});}});
  document.addEventListener('pointerdown',event=>{if(state.view==='reading'&&matchMedia('(max-width:760px)').matches&&$('reader-directory').open&&!$('reader-directory').contains(event.target))$('reader-directory').open=false;});
  $('rewrite-lesson').addEventListener('click',()=>{if(styleValid())act(payload('lesson',{mode:'rewrite',lessonId:state.lessonId,sourceMaterial:state.sourceMaterial,materialSection:state.materialSection}));});
  $('start-chapter-assessment').addEventListener('click',()=>startAssessment('chapter'));
  $('start-recheck-assessment').addEventListener('click',()=>startAssessment('chapter',null,'recheck'));
  $('start-transfer-assessment').addEventListener('click',()=>startAssessment('chapter',null,'transfer'));
  $('assessment-form').addEventListener('submit',event=>{event.preventDefault();const assessment=currentAssessment();if(!assessment)return;const review=state.data.records.filter(item=>item.status==='completed'&&item.input.assessmentId===assessment.id&&item.input.kind==='review').at(-1),answers=(state.assessmentDrafts[assessment.id]||review?.input.answers||[]).slice();if(!answers.some(value=>value?.trim())){$('assessment-error').textContent='先独立作答至少一道题。';$('assessment-error').hidden=false;return;}act(payload('review',{lessonId:state.lessonId,assessmentId:assessment.id,answers}));});
  for(const [id,key]of [['reader-material','sourceMaterial'],['reader-material-section','materialSection']])$(id).addEventListener('input',event=>{state[key]=event.target.value;state.textbookId='';save();});
  $('reader-material-file').addEventListener('change',async event=>{const file=event.target.files[0];if(!file)return;try{if(!/\.(txt|md)$/i.test(file.name)||file.size>150000)throw new Error('请选择TXT或Markdown文本，最大150KB。');const text=await file.text();if(text.length>20000)throw new Error('请按章节提供最多20,000字的材料。');state.sourceMaterial=text;state.textbookId='';$('reader-material').value=text;save();}catch(error){setError(error);}});
  $('teach-material').addEventListener('click',()=>{if(!state.sourceMaterial.trim()){setError(new Error('请先粘贴或导入本章材料。'));return;}act(payload('lesson',{mode:'rewrite',lessonId:state.lessonId,sourceMaterial:state.sourceMaterial,materialSection:state.materialSection}));});
  $('next-lesson').textContent='喜欢这章，生成下一章';
  $('next-lesson').addEventListener('click',()=>{const record=currentLesson();state.planId=planRecord(record)?.id;openChapter(record.content.lessonIndex+1);});
  $('practice-form').addEventListener('submit',event=>{event.preventDefault();if(!state.answers.some(value=>value?.trim())){setError(new Error('先试着回答一道题，再看看哪里可以改进。'));return;}act(payload('review',{lessonId:state.lessonId,answers:state.answers}));});
  $('retry-operation').addEventListener('click',()=>{if(failed&&!failed.running)act({...failed.payload,...(failed.knownFailed?{requestId:crypto.randomUUID()}:{})});});
  $('restore-record').addEventListener('click',()=>restore().catch(()=>{}));
  $('export-lesson').addEventListener('click',()=>{const record=currentLesson();if(!record)return;const lesson=record.content,credit=materialAttribution(record.input.sourceMaterial||planRecord(record)?.input.sourceMaterial||'');const text=isCourseFramework(lesson.courseFramework) ? generatedHandout(lesson,credit,record.sources) : [`# ${lesson.title}`,lesson.path.join(' / '),lesson.intro,...(credit?['## 本章所用教材及许可',credit.text]:[]),...(lesson.materialSection?['材料章节：'+lesson.materialSection]:[]),...(lesson.objectives?['## 本章目标与先修',...lesson.objectives,'先修：'+(lesson.prerequisites.join('、')||'无额外先修要求')]:[]),...(lesson.terms?['## 关键术语',...lesson.terms.map(item=>`${item.name}：${item.explanation}`)]:[]),...lesson.sections.map(item=>`## ${item.title}\n\n${item.text}\n\n${item.example}`+(item.sourceQuote?`\n\n材料节选：${item.sourceQuote}`:'')),...(lesson.pitfalls?['## 常见误区与修正',...lesson.pitfalls.map(item=>`${item.mistake}\n原因：${item.reason}\n正确做法：${item.correction}`)]:[]),`## 要点\n${lesson.takeaway}`,'## 练习',...lesson.questions.map(item=>item.question),'## 参考资料',...record.sources.map(item=>`${item.title}\n${item.url}`),'AI 生成教材，需核对来源；此记录不证明学习效果。'].join('\n\n');const url=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));const link=element('a');link.href=url;link.download='仰望星空-学习教材.md';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  new ResizeObserver(scheduleLines).observe($('mind-map'));
  try{
    const session=await api('/api/auth/session');if(!session.user){location.replace('/login.html?next=/explore.html');return;}
    narration.configure(session.service?.speechConfigured===true);
    storageKey='xingkong-exploration-'+session.user.id;
    let saved=null;try{saved=JSON.parse(localStorage.getItem(storageKey));}catch{}
    if(new URLSearchParams(location.search).get('new')!=='programming'&&saved&&typeof saved==='object'&&/^[a-f0-9-]{36}$/i.test(saved.sessionId||'')){
      for(const key of ['sessionId','topic','selectedId','lessonId','planId','view','style','customStyle','checkIns','pending','answers','answerLessonId','customDirectionDraft','courseMode','textbook','syllabus','planStartIndex','sourceMaterial','materialSection','preparation','assessmentId','assessmentDrafts','textbookId','teachingOptions','directoryCollapsed','mentorCollapsed','confirmedDirection','exploringFurther'])if(saved[key]!==undefined)state[key]=saved[key];
      if(!['map','setup','plan','reading'].includes(state.view))state.view='map';
      if(!['plain','story','rigorous','practical','custom'].includes(state.style))state.style='plain';
      if(!['systematic','focused'].includes(state.courseMode))state.courseMode='systematic';
      if(!state.assessmentDrafts||typeof state.assessmentDrafts!=='object'||Array.isArray(state.assessmentDrafts))state.assessmentDrafts={};
      if(typeof state.directoryCollapsed!=='boolean')state.directoryCollapsed=matchMedia('(max-width:760px)').matches;
      if(!Array.isArray(state.teachingOptions))state.teachingOptions=[];
      if(!Array.isArray(state.checkIns))state.checkIns=[];if(!Array.isArray(state.answers))state.answers=[];
    }
    let incoming='';try{incoming=learningGoal(sessionStorage.getItem(learningIntentKey));}catch{}
    const entryParams=new URLSearchParams(location.search),requested=entryParams.get('session');
    if(entryParams.get('new')==='programming'&&!requested){$('topic-entry').hidden=false;$('operation-status').textContent='';return;}
    if(/^[a-f0-9-]{36}$/i.test(requested||'')){
      const fromAccount=requested!==state.sessionId,targetId=entryParams.get('lessonId'),exactTarget=/^[a-f0-9-]{36}$/i.test(targetId||'');
      if(fromAccount){Object.assign(state,{sessionId:requested,selectedId:requested,lessonId:null,planId:null,view:'map',checkIns:[],pending:null});}
      if(exactTarget)Object.assign(state,{lessonId:targetId,view:'map',pending:null});
      await restore();
      if(!state.lessonId){const lesson=state.data.records.filter(item=>item.status==='completed'&&item.input.kind==='lesson').at(-1);if(lesson){state.lessonId=lesson.id;state.selectedId=lesson.input.nodeId;state.style=lesson.content.style;state.customStyle=lesson.content.customStyle;state.view='reading';render();save();}}
      if(fromAccount){const lesson=currentLesson(),plan=lesson?planRecord(lesson):state.data.records.filter(item=>item.status==='completed'&&item.input.kind==='plan').at(-1);if(plan){Object.assign(state,{planId:plan.id,textbookId:plan.input.textbookId||'',teachingOptions:plan.input.teachingOptions||[],courseMode:plan.content.courseMode||'systematic',textbook:plan.input.textbook||'',syllabus:plan.input.syllabus||'',preparation:plan.input.preparation||'',sourceMaterial:lesson?.input.textbookMaterial||lesson?.input.sourceMaterial||plan.input.sourceMaterial||'',materialSection:lesson?.input.materialSection||plan.input.materialSection||'',checkIns:plan.input.checkIns||[]});if(!lesson){state.selectedId=plan.input.nodeId;state.style=plan.input.style||'plain';state.customStyle=plan.input.customStyle||'';state.view='plan';}render();save();}}
      if(exactTarget){
        const data=state.data;
        const target=data.records.find(r=>r.id===targetId&&r.status==='completed'&&r.input.kind==='lesson');
        if(target){Object.assign(state,{data,lessonId:target.id,selectedId:target.input.nodeId,planId:target.content.planId||target.input.planId,view:'reading',style:target.content.style,customStyle:target.content.customStyle||'',assessmentId:null,pending:null});await openChapter(target.content.lessonIndex,target.id);const point=Number(entryParams.get('point'));if(entryParams.has('point')&&Number.isInteger(point)&&point>=0&&point<(target.content.chapterPoints||[]).length)requestAnimationFrame(()=>jumpToPoint(point));const quizId=entryParams.get('assessmentId'),quiz=data.records.find(item=>item.id===quizId&&item.status==='completed'&&item.input.kind==='assessment'&&item.input.lessonId===target.id);if(quiz){state.assessmentId=quiz.id;save();renderAssessments();requestAnimationFrame(()=>{$('assessment-title').focus({preventScroll:true});assessmentPanel.scrollIntoView({block:'start',behavior:'instant'});});}}
      }
    }else if(incoming&&(!state.pending||state.topic!==incoming))await newTopic(incoming,learningSetup(sessionStorage.getItem(learningSetupKey)));
    else if(state.sessionId){try{await restore();}catch(error){if(error.status===404&&['branch','plan'].includes(state.pending?.kind))await act(state.pending);else throw error;}}
    else{$('topic-entry').hidden=false;$('operation-status').textContent='';}
  }catch(error){requestedRecordView=false;setError(error);}finally{state.busy=false;controls();if(requestedRecordView&&state.view==='reading'){requestedRecordView=false;render();requestAnimationFrame(()=>showReadingRecords());}}
}
