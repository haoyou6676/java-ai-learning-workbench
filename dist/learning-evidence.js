const valid=result=>Number.isInteger(result.knowledgePoint)&&result.knowledgePoint>=0&&Number.isFinite(result.score)&&Number.isFinite(result.maxPoints)&&result.maxPoints>0;

// Reviews arrive oldest first. Keep the last actual answer to each question,
// then use the most recently attempted quiz for each knowledge point.
export function latestAnsweredResults(reviews){
  const assessments=new Map(),latest=new Map();
  for(const review of reviews){
    const assessmentId=review.input?.assessmentId||review.content?.assessmentId||'legacy';
    let points=assessments.get(assessmentId);if(!points){points=new Map();assessments.set(assessmentId,points);}
    for(const result of review.content?.results||[]){
      if(!valid(result)||!review.input?.answers?.[result.index]?.trim())continue;
      let answers=points.get(result.knowledgePoint);if(!answers){answers=new Map();points.set(result.knowledgePoint,answers);}
      answers.set(result.questionId??String(result.index),result);latest.set(result.knowledgePoint,answers);
    }
  }
  return [...latest.values()].flatMap(answers=>[...answers.values()]);
}

export function pointReviewSummary(reviews){
  const points=new Map();
  for(const review of reviews)for(const result of review.content?.results||[])if(valid(result)&&!points.has(result.knowledgePoint))points.set(result.knowledgePoint,{score:0,total:0,attempted:false,percentage:0});
  for(const result of latestAnsweredResults(reviews)){
    const point=points.get(result.knowledgePoint);point.score+=result.score;point.total+=result.maxPoints;point.attempted=true;
  }
  for(const point of points.values())if(point.total)point.percentage=Math.round(point.score/point.total*100);
  return points;
}
