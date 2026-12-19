import {courseSteps} from '../dist/course-outline.js';
import {latestAnsweredResults} from '../dist/learning-evidence.js';

const dimensions=[['point','知识点练习'],['chapter','章节综合'],['transfer','情境迁移'],['recheck','换题复检']];
export function learningReport(plan,lessons,observations,{limited=false}={}){
  const chapters=courseSteps(plan?.content),groups=new Map(),allGroups=new Map(),coverage=new Map();
  const points=chapters.flatMap((chapter,chapterIndex)=>(chapter.knowledgePoints||[]).map((title,index)=>({key:`${chapterIndex}:${index}`,title,chapter:chapter.title,chapterIndex,index,generated:false,percentage:null,samples:0,lessonId:null})));
  const byKey=new Map(points.map(point=>[point.key,point]));
  const lessonMap=new Map();
  for(const lesson of lessons){
    if(lesson.planId!==plan?.id||!Number.isInteger(lesson.chapterIndex))continue;
    lessonMap.set(lesson.id,lesson);
    for(const point of points.filter(p=>p.chapterIndex===lesson.chapterIndex))if(lesson.points?.[point.index]===point.title){point.generated=true;point.lessonId=lesson.id;}
  }
  let ignored=0;
  const sorted=[...observations].sort((a,b)=>a.createdAt.localeCompare(b.createdAt)||a.reviewId.localeCompare(b.reviewId));
  for(const item of sorted){
    const lesson=lessonMap.get(item.lessonId),result=item.result;
    const point=lesson&&byKey.get(`${lesson.chapterIndex}:${result?.knowledgePoint}`);
    if(!point||lesson.points?.[point.index]!==point.title||!Number.isInteger(result.index)||result.index<0||!Number.isFinite(result.score)||!Number.isFinite(result.maxPoints)||result.maxPoints<=0||result.score<0||result.score>result.maxPoints){ignored++;continue;}
    if(Number.isInteger(item.questionCount)&&item.questionCount>0){if(!coverage.has(item.assessmentId))coverage.set(item.assessmentId,{id:item.assessmentId,total:item.questionCount,answers:new Map(),lessonId:item.lessonId,point:point.index});coverage.get(item.assessmentId).answers.set(result.index,result);}
    const kind=['transfer','recheck'].includes(item.mode)?item.mode:item.scope==='point'?'point':'chapter';
    const review={id:item.reviewId,input:{assessmentId:item.assessmentId,answers:{[result.index]:'answered'}},content:{results:[{...result,firstScore:item.firstScore,firstTotal:item.firstTotal,firstReviewId:item.firstReviewId,firstCreatedAt:item.firstCreatedAt,attempts:item.attempts,reviewId:item.reviewId,lessonId:item.lessonId,assessmentId:item.assessmentId,createdAt:item.createdAt,key:point.key,kind}]}};
    const key=`${lesson.chapterIndex}:${kind}`;
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(review);
    if(!allGroups.has(lesson.chapterIndex))allGroups.set(lesson.chapterIndex,[]);allGroups.get(lesson.chapterIndex).push(review);
  }
  const latest=[...allGroups.values()].flatMap(latestAnsweredResults);
  for(const result of latest){const point=byKey.get(result.key);point.samples++;point.currentAssessmentId=result.assessmentId;point.lastMode=result.kind;if(Number.isFinite(result.firstScore)&&Number.isFinite(result.firstTotal)&&result.firstTotal>0&&result.firstScore>=0&&result.firstScore<=result.firstTotal){point.firstSamples=(point.firstSamples||0)+1;point.firstScore=(point.firstScore||0)+result.firstScore;point.firstTotal=(point.firstTotal||0)+result.firstTotal;point.reansweredSamples=(point.reansweredSamples||0)+(result.attempts>1?1:0);point.firstEvidenceIds=[...new Set([...(point.firstEvidenceIds||[]),result.firstReviewId])].filter(Boolean);}point.score=(point.score||0)+result.score;point.total=(point.total||0)+result.maxPoints;if(!point.lastAnsweredAt||result.createdAt>point.lastAnsweredAt)point.lastAnsweredAt=result.createdAt;point.evidenceIds=[...new Set([...(point.evidenceIds||[]),result.reviewId])];}
  const completions=new Map([...coverage].map(([id,c])=>{const answered=c.answers.size,score=[...c.answers.values()].reduce((s,r)=>s+r.score,0),total=[...c.answers.values()].reduce((s,r)=>s+r.maxPoints,0);return [id,{id,total:c.total,answered,remaining:Math.max(0,c.total-answered),percentage:total?Math.round(score/total*100):null,lessonId:c.lessonId,point:c.point}];}));
  for(const point of points){point.completion=completions.get(point.currentAssessmentId)||null;if(point.total)point.percentage=Math.round(point.score/point.total*100);point.firstPercentage=point.firstSamples===point.samples&&point.firstTotal?Math.round(point.firstScore/point.firstTotal*100):null;}
  const measures=dimensions.map(([kind,label])=>{
    const results=[...groups.entries()].filter(([key])=>key.endsWith(':'+kind)).flatMap(([,reviews])=>latestAnsweredResults(reviews));
    const score=results.reduce((sum,r)=>sum+r.score,0),total=results.reduce((sum,r)=>sum+r.maxPoints,0);
    const incomplete=[...new Set(results.map(r=>r.assessmentId))].map(id=>completions.get(id)).filter(c=>c?.remaining>0);
    return {kind,label,incomplete:incomplete.slice(0,3),incompleteCount:incomplete.length,samples:results.length,points:new Set(results.map(r=>r.key)).size,percentage:total?Math.round(score/total*100):null,score,total};
  });
  const tested=points.filter(p=>p.samples),weak=tested.filter(p=>p.percentage<80).sort((a,b)=>a.percentage-b.percentage||a.chapterIndex-b.chapterIndex||a.index-b.index);
  const rechecked=new Set([...groups.entries()].filter(([key])=>key.endsWith(':recheck')).flatMap(([,reviews])=>latestAnsweredResults(reviews)).filter(r=>completions.get(r.assessmentId)?.remaining===0).map(r=>r.key));
  const nextActions=points.filter(p=>p.generated&&(p.completion?.remaining>0||!p.samples||p.percentage<80||!rechecked.has(p.key))).map(p=>{
    const partial=p.completion?.remaining>0,weak=p.samples&&p.percentage<80,repeat=p.reansweredSamples>0&&p.firstPercentage!==null&&p.firstPercentage<p.percentage;
    return {key:p.key,chapter:p.chapter,title:p.title,lessonId:p.lessonId,point:p.index,assessmentId:partial?p.currentAssessmentId:null,kind:partial?'continue':weak?'review':!p.samples?'practice':'recheck',priority:partial?0:weak?1:!p.samples?2:repeat?3:4,reason:partial?`本题组已答 ${p.completion.answered}/${p.completion.total}，还有 ${p.completion.remaining} 题未答，先继续本题组。`:weak?'最近作答仍有疑问，先回看解释，再尝试新题。':!p.samples?'已有讲解，还没有实际作答记录。':repeat?'本题组重答后改善，换题再看能否自行运用。':'已有练习记录，可以用新题补充检验证据。',plan:partial?`继续完成“${p.chapter}”本题组余下 ${p.completion.remaining} 题，记录疑问后再回看反馈。`:weak?`回看“${p.title}”的原理和错因，完成换题复检，记录仍不清楚的步骤。`:!p.samples?`学习“${p.title}”，完成知识点练习并记录疑问。`:`对“${p.title}”完成换题复检，记录实际作答表现与仍需巩固的内容。`};
  }).filter((action,index,items)=>action.kind!=='continue'||items.findIndex(a=>a.kind==='continue'&&a.assessmentId===action.assessmentId)===index).sort((a,b)=>a.priority-b.priority||a.key.localeCompare(b.key,undefined,{numeric:true}));
  const lastAnsweredAt=latest.reduce((date,r)=>!date||r.createdAt>date?r.createdAt:date,null);
  let recommendation=!plan?'先生成并确认一份课程目录，再开始逐章学习。':!tested.length?'先完成一个知识点练习，用实际作答建立学习起点。':nextActions[0]?.kind==='continue'?nextActions[0].reason:weak.length?`先回看“${weak[0].title}”，再用新题检验仍不清楚的地方。`:!measures[1].samples?'完成本章章节测验，检验多个知识点连起来的表现。':!measures[2].samples?'换一个情境做迁移自测，检验是否能应用学过的原理。':'继续下一章，并在隔一段时间后回看旧知识点。';
  if(limited)recommendation='本课程证据较多，目前仅展示部分记录；暂不据此判断完整课程表现。';
  return {reportVersion:'practice-evidence-v2',nextActions:nextActions.slice(0,3),nextActionCount:nextActions.length,planId:plan?.id||null,title:plan?.content?.title||'',scope:plan?.content?.scope||'',totalPoints:points.length,generatedPoints:points.filter(p=>p.generated).length,testedPoints:tested.length,weakPoints:weak.length,measures,points,lastAnsweredAt,recommendation,limited,ignored,sampleCount:latest.length};
}
