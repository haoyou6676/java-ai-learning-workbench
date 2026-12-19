import {cLessons} from './c-study.js';
import {inventoryFiles} from './c-inventory-files.js';
import {programmingCourses} from './programming-courses.js';
import {snippetTokens} from './blank-check.js';
const course=programmingCourses.find(c=>c.id==='c');
const lessons=cLessons(course); export const journey=new Map();
const cTokens=code=>[...new Set(snippetTokens(code).map(t=>t.text).filter(t=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(t) && !['include','int','void','char','return','if','else','for','while','static','const','struct','size_t','double','long','unsigned','signed','FILE','NULL','main'].includes(t)))];
const finalCode=inventoryFiles['inventory.h']+'\n'+inventoryFiles['inventory.c'].replace('#include \"inventory.h\"\n','')+'\n'+inventoryFiles['main.c'].replace('#include \"inventory.h\"\n','');
for (const [i,l] of lessons.entries()) { const w=l.writing, answer=i===lessons.length-1?finalCode:w.answer, patterns=cTokens(answer).slice(0,6), checks=(w.verificationCases||[]).map(x=>({stdin:x.stdin||'',target:x.target})); const entry={id:l.id,title:l.title,description:`本课先说清要做什么：${l.reading.opening}。这是库存汇总工具的第 ${i+1} 个版本，保留上一课已经能运行的部分，只改本课要求的地方。`,explanation:w.explanation||l.reading.lead,hints:[w.explanation||l.reading.lead,`先定位本课要改的几行，再用正常输入和边界输入各编译一次。需要用到：${patterns.join('、') || '本课示例中的写法'}。`,w.bookLab?.check||'编译成功后，对照输出和返回状态检查。'],requirements:patterns.map(x=>({any:[x],message:`请在这一步实际使用 ${x}，不要只把它写进注释。`})),track:'journey',answer,stdin:w.stdin||'',target:w.target,sourceFile:'main.c'}; if(checks.length)entry.verificationCases=checks; journey.set(l.id,entry); }
export const projectBase=(lessons,courses,index)=>{if(!index)return{code:'',parent:'start'};const prior=journey.get(lessons[index-1].id),saved=courses[index-1].phases.project?.snapshot;return{code:saved?.code??prior.answer,parent:saved?.revision||'reference'}};
export {restoreProject,checkpoint,projectHistory} from './project-history.js';
