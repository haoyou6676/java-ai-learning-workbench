const invalid=message=>Object.assign(new Error(message||'练习内容未通过检查，本次尝试已保存。'),{code:'MODEL_INVALID_STRUCTURE'});
const string=(value,max)=>{if(typeof value!=='string'||!value.trim()||value.length>max)throw invalid();return value.trim();};
export const lessonPoints=lesson=>lesson.chapterPoints||lesson.sections.map(section=>section.title);
export function validateAssessment(data,context){
  const points=lessonPoints(context.previousLesson),scope=context.assessmentScope,point=context.knowledgePoint;
  if(!data||!Array.isArray(data.questions)||data.questions.length<(scope==='point'?2:Math.max(6,points.length))||data.questions.length>(scope==='point'?4:20))throw invalid('知识点练习需2–4题，章测需覆盖全部知识点，至少6题、至多20题。');
  if(context.assessmentMode==='transfer'&&data.questions.length>Math.max(8,points.length))throw invalid('迁移自测需覆盖每个知识点，题量不超过知识点数与8的较大值，避免重复堆题。');
  const questions=data.questions.map((q,index)=>{
    if(!['choice','order','short','calculation','code','analysis'].includes(q.type)||!Number.isInteger(q.knowledgePoint)||q.knowledgePoint<0||q.knowledgePoint>=points.length||(scope==='point'&&q.knowledgePoint!==point))throw invalid();
    const result={id:'q'+index,type:q.type,knowledgePoint:q.knowledgePoint,prompt:string(q.prompt,2000),hint:string(q.hint,700),points:10,reference:string(q.reference,3000),explanation:string(q.explanation,3000)};
    if(['choice','order'].includes(q.type)){
      if(!Array.isArray(q.options)||q.options.length<2||q.options.length>6)throw invalid();
      result.options=q.options.map(option=>string(option,600));if(new Set(result.options).size!==result.options.length)throw invalid();
      if(q.type==='choice'){if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)throw invalid();result.answer=q.answer;}
      else{if(!Array.isArray(q.answer)||q.answer.length!==q.options.length||new Set(q.answer).size!==q.options.length||q.answer.some(i=>!Number.isInteger(i)||i<0||i>=q.options.length))throw invalid();result.answer=q.answer;}
    }else{if(!Array.isArray(q.rubric)||q.rubric.length<1||q.rubric.length>6)throw invalid();result.rubric=q.rubric.map(item=>string(item,500));}
    return result;
  });
  const choiceFirst=context.questionFormat==='choice_first';
  if(choiceFirst&&questions.filter(q=>q.type==='choice').length<(scope==='point'?questions.length:Math.ceil(questions.length*.75)))throw invalid('本次以点击选择作答：知识点练习全部为choice单选题，章测至少四分之三为choice；保留考点与解析，不用填空凑题型。');
  if(scope==='chapter'&&(new Set(questions.map(q=>q.knowledgePoint)).size!==points.length||(!choiceFirst&&new Set(questions.map(q=>q.type)).size<2)))throw invalid('章测须覆盖本章全部知识点；综合题型模式需至少两种题型。');
  if(['transfer','recheck'].includes(context.assessmentMode)){
    if(context.assessmentMode==='transfer'&&questions.some(question=>question.type==='order'))throw invalid('迁移自测不用排序题，请用情境判断、计算或材料分析检验应用。');
    const normalized=value=>value.replace(/[\s\p{P}\p{S}]/gu,'').toLowerCase();
    if(questions.some(question=>(context.priorQuestions||[]).some(prior=>normalized(prior.prompt)===normalized(question.prompt))))throw invalid('新题重复了已练习的题目，请改用不同数据、条件或证据要求。');
  }
  return {assessmentVersion:choiceFirst?2:1,mode:context.assessmentMode||'practice',title:string(data.title,160),instructions:string(data.instructions,1000),scope,knowledgePoint:scope==='point'?point:null,questions};
}
export function publicAssessment(content){return {...content,questions:content.questions.map(({answer,reference,explanation,rubric,...question})=>question)};}
export const isReferenceAnswer=(question,answer)=>typeof answer==='string'&&answer.trim()===question.reference.trim();
export function subjectiveIndexes(assessment,answers){return assessment.questions.flatMap((q,i)=>!['choice','order'].includes(q.type)&&answers[i]?.trim()&&!isReferenceAnswer(q,answers[i])?[i]:[]);}
export function gradeAssessment(assessment,answers,grades=[]){
  const needed=subjectiveIndexes(assessment,answers);
  if(grades.length!==needed.length||new Set(grades.map(g=>g.index)).size!==needed.length||grades.some(g=>!needed.includes(g.index)||!Number.isFinite(g.score)||g.score<0||g.score>10||typeof g.feedback!=='string'||!g.feedback.trim()||g.feedback.length>2200))throw invalid('评分结果不完整或超出评分范围，请重新提交。');
  const results=assessment.questions.map((q,index)=>{
    const answer=answers[index]?.trim()||'';let score=0,feedback='这题尚未作答。';
    if(answer&&q.type==='choice'){if(!/^\d$/.test(answer)||Number(answer)>=q.options.length)throw Object.assign(new Error('请选择题目给出的选项。'),{status:400});score=Number(answer)===q.answer?10:0;feedback=score?'选择正确。':'再比较各个选项的适用条件。';}
    else if(answer&&q.type==='order'){let order;try{order=JSON.parse(answer);}catch{}if(!Array.isArray(order)||order.length!==q.options.length||new Set(order).size!==q.options.length||order.some(i=>!Number.isInteger(i)||i<0||i>=q.options.length))throw Object.assign(new Error('请把所有步骤排好再提交。'),{status:400});score=order.every((value,i)=>value===q.answer[i])?10:0;feedback=score?'步骤顺序正确。':'对照每一步的先决条件，再排一次。';}
    else if(answer&&isReferenceAnswer(q,answer)){score=10;feedback='与参考答案一致。可以再换一种说法或情境检验理解。';}
    else if(answer){const grade=grades.find(item=>item.index===index);score=grade.score;feedback=grade.feedback;}
    return {index,questionId:q.id,knowledgePoint:q.knowledgePoint,type:q.type,score,maxPoints:10,feedback,reference:q.reference,explanation:q.explanation};
  });
  const score=results.reduce((sum,r)=>sum+r.score,0),total=results.length*10;
  return {assessmentId:assessment.id,assessmentScope:assessment.scope,assessmentMode:assessment.mode||'practice',knowledgePoint:assessment.knowledgePoint,results,score,total,percentage:Math.round(score/total*100),feedback:results.map((r,i)=>`第${i+1}题：${r.feedback}`),suggestion:'对照解析回看相关知识点，再独立作答。分数反映本次作答，不等同于已经掌握。'};
}
