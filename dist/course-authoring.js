// Compact original teaching data; task variations are explicit edits, not model-generated filler.
export function topic(title, goal, paragraphs, code, result, terms, quiz, practice, bug, project) {
 const patch=([description,from,to,target=result])=>{
  if(!code.includes(from)||from===to)throw new Error(title+': task edit must change the example');
  return [description,code,code.replaceAll(from,()=>to),target+'\n'];
 };
 const p=patch(practice),w=patch(project),[description,from,to]=bug;
 if(!code.includes(from)||from===to)throw new Error(title+': correction must have a real defect');
 const offset=title.length%3;
 return {title,objective:goal,paragraphs,example:code,expectedOutput:result+'\n',keyword:terms[0][0],tokens:terms,
  quiz:[quiz[0],quiz.slice(1,4).map((_,i)=>quiz[1+(i+offset)%3]),(3-offset)%3,quiz[4]],
  tip:paragraphs[2],duration:'约 25–45 分钟',practice:p,check:[description,code.replaceAll(from,()=>to),code,result+'\n'],write:[w[0],w[2],w[3]],
  lab:{title:'本地实验：'+title,steps:['按课程环境说明保存文件，先运行完整示例，再观察本课指定的结果。',practice[0],project[0]],verify:goal.replace(/[。！？.!?]?$/u,'。')+'记录实际操作、输出与至少一个边界结果。'}};
}
export function subject(id,name,description,file,setup,url,groups,options={}) {
 return [id,name,description,file,setup,options.sources || [{title:name+' · 官方参考',url}],groups,{runtime:'local',level:'核心入门',...options}];
}

// Append whole chapters so stored progress and existing lesson links keep their IDs.
export function extendSubject(definition, chapters) {
 const [id,name,description,file,setup,sources,groups,options] = definition;
 return [id,name,description,file,setup,sources,[...groups,...chapters],options];
}

export function textbookTopic([book, url], title, objective, paragraphs, code, result, terms, quiz, practice, repair, [task, answer, expected]) {
 return {
  ...topic(title, objective, paragraphs, code, result, terms, quiz, practice, repair, [task, code, answer, expected]),
  textbook: {title:book, url},
 };
}
