// Old saved chapters remain readable. New chapters, including continuations of
// old plans, are authored with paragraph-level teaching evidence.
export const courseFramework = 'theory-transfer-v2';
export const isCourseFramework = value => value === courseFramework || value === 'theory-transfer-v1';

export function choiceSteps(q, legacy) {
  // A few v1 lessons used zero-based indices in prose. Only translate explicit
  // references if a matching index or zero establishes the convention. Literal
  // numbers in code, options and calculations must stay untouched.
  if(!legacy || !q.steps.some(s=>new RegExp(`选项\\s*(?:0|${q.answer})(?![\\d.])`).test(s))) return q.steps;
  return q.steps.map(line=>line.split(/(```[\s\S]*?```|`[^`]*`)/g).map((part,i)=>i%2 ? part :
    part.replace(/(选项|误选)\s*([0-3])(?=[，。；）、！？：\s]|$)/g,(match,word,digit)=>
      word==='误选' && q.options.includes(digit) ? match : word+' '+'ABCD'[Number(digit)])).join(''));
}

export function readingAnchor(lesson, point, term, rule) {
  for(const [index,section] of lesson.sections.entries()) {
    if(section.knowledgePoint!==point)continue;
    const quote=rule || section.microPoints?.find(m=>m.term===term)?.quote;
    if(!quote) continue;
    const offset=section.text.indexOf(quote);
    if(offset>=0)return {index,offset};
  }
  return null;
}

// Only the choice items are part of the current chapter review. A v1 record
// may also carry an old third question, which stays in storage, not in the UI.
export function reviewQuestions(items) {
  return (items || []).filter(q=>Array.isArray(q.options) && q.options.length===4).slice(0,2);
}

// Export the actual reading path, never the draft fields or hidden assessments.
export function generatedHandout(lesson, credit, sources=[]) {
  const parts=[`# ${lesson.title}`,lesson.path?.join(' / '),lesson.intro];
  const solutions=['## 参考答案与解析'];
  if(credit)parts.push('## 本章所用教材及许可',credit.text);
  if(lesson.materialSection)parts.push('材料章节：'+lesson.materialSection);
  if(lesson.objectives)parts.push('## 本章目标与先修',...lesson.objectives,
    '先修：'+(lesson.prerequisites?.join('、')||'无额外先修要求'));
  if(lesson.terms?.length)parts.push('## 关键术语',...lesson.terms.map(t=>`${t.name}：${t.explanation}`));
  function task(name,item) {
    if(!item)return;
    parts.push('#### '+name,item.prompt||item.question);
    solutions.push('#### '+name,item.solution||item.answer);
    if(item.basedOn)solutions.push('回看：'+item.basedOn);
  }
  for(const [i,point] of lesson.chapterPoints.entries()) {
    const sections=lesson.sections.filter(s=>s.knowledgePoint===i);
    const label=`${i+1}. ${point}`;
    parts.push('## '+label,'### 理论讲义');
    solutions.push('### '+label);
    for(const s of sections) {
      parts.push('#### '+s.title);
      if(s.microPoints?.length)parts.push('本段索引：'+s.microPoints.map(m=>`${m.term}（${m.kind}）`).join('、'));
      parts.push(s.text);
      if(s.sourceQuote)parts.push('材料节选：'+s.sourceQuote);
      else if(s.materialNote)parts.push(s.materialNote);
    }
    const last=sections.at(-1);
    task('换个条件',last?.reasoning);
    parts.push('### 看例子');
    for (const s of sections) {
      if(sections.length>1)parts.push('#### '+s.title);
      parts.push(s.example);
      task('例后自测',s.selfCheck);
    }
    task('自己改',last?.drills?.modify);
    task('独立应用',last?.drills?.apply);
  }
  const review=reviewQuestions(lesson.chapterReview);
  if(review.length) {
    parts.push(`## 章末练习（选做） · ${review.length} 道选择`);
    solutions.push('### 章末练习');
    for(const [i,q] of review.entries()) {
      parts.push(`${i+1}. ${q.prompt}`,q.options.map((text,n)=>'ABCD'[n]+'. '+text).join('  \n'));
      solutions.push(`${i+1}. ${'ABCD'[q.answer]}`, ...choiceSteps(q,lesson.courseFramework==='theory-transfer-v1'),
        `依据 · ${lesson.chapterPoints[q.point]}：${q.rule}`);
    }
  }
  if(lesson.pitfalls?.length)parts.push('## 常见误区与修正',...lesson.pitfalls.map(p=>`${p.mistake}  \n原因：${p.reason}  \n正确做法：${p.correction}`));
  parts.push('## 要点',lesson.takeaway);
  if(sources.length)parts.push('## 参考资料',...sources.map(s=>`${s.title}  \n${s.url}`));
  parts.push('AI 生成教材，需核对来源；此记录不证明学习效果。',...solutions);
  // Keep source listings intact, escape raw markup in prose and material quotes.
  return parts.filter(Boolean).map(text=>text.split(/(```[^\n]*\n[\s\S]*?```|`[^`\n]*`)/g)
    .map((s,n)=>n%2?s:s.replace(/<(?=[A-Za-z/!?])/g,'&lt;')).join('')).join('\n\n');
}
