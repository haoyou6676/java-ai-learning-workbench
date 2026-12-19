export function courseSteps(plan) {
  if (!plan?.stages) return (plan?.steps || []).map((step,index)=>({...step,key:'legacy-'+index}));
  return plan.stages.flatMap((stage,si)=>stage.chapters.map((chapter,ci)=>({
    key:`s${si}-c${ci}`,textbookSectionId:chapter.textbookSectionId||'',title:chapter.title,goal:chapter.goal,knowledgePoints:chapter.knowledgePoints,stage:stage.title,chapter:chapter.title,
    stageIndex:si,chapterIndex:ci,prerequisites:chapter.prerequisites,stageAssessment:stage.assessment,chapterPractice:chapter.practice
  })));
}
export function courseCounts(plan) {
  return {stages:plan?.stages?.length||0,chapters:plan?.stages?.reduce((sum,stage)=>sum+stage.chapters.length,0)||0,points:plan?.stages?.reduce((sum,stage)=>sum+stage.chapters.reduce((count,chapter)=>count+chapter.knowledgePoints.length,0),0)||courseSteps(plan).length};
}
if(typeof document==='undefined'&&typeof process!=='undefined'&&process.argv[1]?.replaceAll('\\','/').endsWith('/course-outline.js')){
  const plan={stages:[{title:'基础',assessment:'阶段任务',chapters:[{title:'类型',prerequisites:[],practice:'换值练习',knowledgePoints:['整数','浮点数']}]}]};
  if(courseSteps(plan)[0].key!=='s0-c0'||courseCounts(plan).points!==2||courseSteps({steps:[{title:'旧课'}]})[0].title!=='旧课')throw new Error('Course outline compatibility check failed');
  console.log('Hierarchical course outline checks passed.');
}
