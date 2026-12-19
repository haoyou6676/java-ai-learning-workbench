// node scripts/export-java-course.mjs <new folder>
// This local export reads only the published lesson fields. It does not need a
// server, a login, learner progress, model keys, or any instructor-only probes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { lessons, stages } from '../dist/curriculum.js';
import { javaHandout, readingTable } from '../dist/java-study.js';

if (process.argv.length !== 3 || !process.argv[2].trim()) throw Error('请提供一个尚不存在的输出目录。');
const dest = resolve(process.argv[2]);
if (existsSync(dest)) throw Error('请换用新目录，避免覆盖已有资料。');
const asset = name => readFileSync(join(import.meta.dirname, 'java-notes', name), 'utf8');
const data = lessons.map((lesson, i) => {
  const { id, title, chapter, chapterTitle, objective, paragraphs, knowledgePoints,
    studyRoute, chapterRevisit, solvedExample, guidedSource, exampleInput, expectedOutput,
    theoryChecks, sources, walkthrough, exampleTrace } = lesson;
  const {from,to,output,explanation} = lesson.variation;
  const glossary = new Map([...(lesson.terms || []),...lesson.tokens]);
  return { id, number:i + 1, title, chapter, chapterTitle, objective,
    reading:lesson.reading,
    stage:stages[lesson.stage - 1], release:lesson.javaVersion || 17, paragraphs,
    concepts:lesson.concepts.map(({title,start,end})=>({title,start,end})),
    points:knowledgePoints.map(({term,paragraph})=>[paragraph,term]),
    requires:studyRoute.requires, glossary:[...glossary], sources,
    example:{ title:solvedExample, code:guidedSource, input:exampleInput, output:expectedOutput,
      steps:exampleTrace?.map(([line,state])=>`${line}：${state}`) || walkthrough,
      change:{from,to,output,explanation} },
    publicPractice:lesson.publicPractice, reasoning:lesson.reasoning,
    questions:theoryChecks, choiceHints:lesson.choiceHints, optional:chapterRevisit?.length || 0,
    revisit:[...studyRoute.revisit.map(title=>[id,title]),...chapterRevisit || []]
  };
});
// Even Java string literals such as </script> must not be treated as markup.
// Embed this one self-contained renderer alongside the reader. No imports or server needed under file://.
const assets = {STYLE:asset('style.css'), COURSE:JSON.stringify(data).replaceAll('<','\\u003c'), SCRIPT:asset('reader.js') + '\n' + readingTable.toString()};
const html = asset('index.html').replace(/\{\{(STYLE|COURSE|SCRIPT)\}\}/g,(_,name)=>assets[name]);
const safeName = name => name.replace(/[\\/:*?"<>|]/g, '·').replace(/[. ]+$/g, '');
const pad = n => String(n).padStart(2,'0');
const write = (file,content) => writeFileSync(join(dest,file),content,{encoding:'utf8',flag:'wx'});
mkdirSync(dest,{recursive:true});
write('Java知识库.html',html);
let repairs = 0;
for (const [index,lesson] of lessons.entries()) {
  const folder = `讲义/${pad(lesson.chapter)} ${safeName(lesson.chapterTitle)}`;
  mkdirSync(join(dest,folder),{recursive:true});
  write(`${folder}/${pad(index + 1)} ${lesson.id} ${safeName(lesson.title)}.md`,javaHandout(lesson, lessons).join('\n\n'));
  repairs += lesson.checks.length;
}
write('java-task-project.zip',readFileSync(join(import.meta.dirname,'../dist/java-task-project.zip')));
write('从这里开始.txt',`仰望星空  /  Java 课程\r\n\r\n先解压整个资料包，再用浏览器打开 Java知识库.html。\r\n可离线查阅正文、示例、选择题及公开资料延伸题，搜索小知识点后按 Enter 直达。部分开场例子可以切换条件，再按“恢复原例”对照。选错时先看提示，也可以回看对应小节，或展开完整解析。作答只在本次打开期间保留，刷新或关闭后清空，不写入网站进度。需要联网时才点击外部资料。\r\n\r\n讲义：共 ${lessons.length} 节，按学习顺序编号，后面保留原课时 ID。用支持 Markdown 的阅读器或文本编辑器打开 .md 文件。先看开头的对照表和正文，弄懂本节的做法，再读代码示例、试着纠错，最后独立应用。“深入阅读”保留原理、更多用法和容易混淆的细节，可以按需回看。${repairs} 份改错练习中，同节的多版练习任选其一；答案集中在该节末尾。\r\n\r\n运行：离线文档不执行程序。按各节标明的 Java 版本使用本机 JDK；JavaFX 实验另需 JavaFX SDK。第 25 章独立解压 java-task-project.zip，在新目录按 README 编译。不要把各节同名的 Main.java 混在一个目录。\r\n`);
console.log(`${lessons.length} 份讲义，${repairs} 份改错练习，单文件知识库和第 25 章工程已输出。`);
