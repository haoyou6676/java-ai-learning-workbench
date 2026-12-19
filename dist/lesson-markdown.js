const block = (text,lang='') => '````' + lang + '\n' + text.replace(/\r?\n$/, '') + '\n````';
// Offline readers see all questions before the key and code solutions.
export function lessonMarkdown(course,l,lessons,language,markdownText) {
  const script = text => block(text,language);
  const {reading:r,bookLab:b,studyRoute,variationNotes:v} = l;
  const names = new Map(lessons.map(x => [x.id,x.title]));
  const lines = [`# ${course.name} · ${l.title}`,`第 ${l.chapter} 章 · ${l.chapterTitle}`, '## ' + r.topic,r.opening];
  if (studyRoute.requires.length) lines.push('先修：' + studyRoute.requires.map(id => names.get(id)).join('、'));
  lines.push(r.lead,...r.rows.map(([left,right]) => `\`${left}\`：${right}`));
  if (r.layout === 'pairs' && r.compare) {
    const {observe,rows,note} = r.compare;
    lines.push(observe,...rows.map(([left,right]) => `\`${left}\`：${right}`),note);
  }
  l.concepts.forEach(({title,start,end},i) => {
    if (i === r.core) lines.push('## 深入阅读');
    lines.push('### ' + title,...l.paragraphs.slice(start,end));
  });
  const answers = ['## 做完再对照 · 参考答案与解析'];
  function questions(label, checks, links) {
    if (!checks.length) return;
    lines.push('## ' + label);
    answers.push('### ' + label);
    checks.forEach(([topic,prompt,choices,key,why,code],i) => {
      lines.push(`${i+1}. ${topic} · ${prompt}`);
      if (code) lines.push(script(code));
      lines.push(block(choices.map((item,n) => 'ABCD'[n] + '. ' + item).join('\n')));
      const [id,title] = links[i];
      answers.push(`${i+1}. ${'ABCD'[key]}　${why}  \n回看：《${names.get(id)}》· ${title}`);
    });
  }
  const count = studyRoute.revisit.length;
  questions('随堂自测',l.theoryChecks.slice(0,count),studyRoute.revisit.map(title=>[l.id,title]));
  lines.push('## 代码示例',script(l.guidedSource));
  if (l.exampleInput) lines.push('输入',block(l.exampleInput));
  lines.push('预期输出',block(l.expectedOutput),l.exampleFocus,...v.steps,'### 换个条件，看改法和结果',v.description);
  for (const [i,[label,text]] of v.rows.entries()) lines.push(label,i < 2 ? script(text) : block(text));
  lines.push('### 教材实验 · ' + b.title,b.task,b.setup,script(b.source),b.change);
  if (b.alternate) lines.push(script(b.alternate));
  answers.push('### 教材实验',block(b.expected),b.check);
  for (const [label,t] of [['纠错练习',l.checks[0]],['独立应用',l.writing]]) {
    lines.push('## ' + label,t.description);
    if (t.starter) lines.push(script(t.starter));
    if (t.stdin) lines.push('输入',block(t.stdin));
    lines.push('预期输出',block(t.target));
    answers.push('### ' + label,script(t.answer),t.explanation);
  }
  questions('章末练习（选做）',l.theoryChecks.slice(count),l.chapterRevisit);
  if (l.lab.title !== b.title) lines.push('## ' + l.lab.title,...l.lab.steps.map((x,i)=>`${i+1}. ${x}`),l.lab.verify);
  for (const [path,source] of [...(l.lab.files || []),...(l.supportFiles || [])]) lines.push('### ' + path,script(source));
  if (l.starterUrl) lines.push('配套项目：' + l.starterUrl.split('/').at(-1) + '（学习页下载）');
  return [...lines,...answers,'## 对照阅读',`[${l.textbook.title}](${l.textbook.url})`].filter(Boolean).map(markdownText);
}
