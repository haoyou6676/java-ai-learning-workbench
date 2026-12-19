import {journey,projectHistory} from './c-journey.js';
import {inventoryFiles} from './c-inventory-files.js';
import {zipText} from './text-zip.js';
export function keepsake(lessons,courses) {
  const {rows,count,last,linked,complete}=projectHistory(lessons,courses), files=[],log=[];
  rows.forEach(({id,snapshot,status,draft},i)=>{
    const step=journey.get(id), name=String(i+1).padStart(2,'0')+'-'+id;
    log.push(`${name}  ${step.title}  ${status}${draft?' · 另有未验证的草稿':''}`);
    if(snapshot){const dir='versions/'+name+'/',source=snapshot.code;files.push([dir+'main.c',source],[dir+'input.txt',step.stdin||''],[dir+'expected.txt',step.target||'']);if(last===i && i!==lessons.length-1)files.push(['main.c',source],['input.txt',step.stdin||''],['expected.txt',step.target||'']);}
    if(draft)files.push(['drafts/'+name+'.c',courses[i].phases.project.code]);
    const original=courses[i].phases.write?.code;if(original&&original!==lessons[i].writing.starter)files.push(['exercises/'+name+'.c',original]);
  });
  if(last===lessons.length-1){for(const [path,source] of Object.entries(inventoryFiles))files.push([path,source]);}
  const run=last<0?'尚无项目通过版。':`根目录 main.c 是第 ${last+1} 课通过版。前 ${Math.min(last+1,lessons.length)} 课各有一个可回看的版本。使用 Zig 的 C11 编译器或 GCC：\n  zig cc -std=c11 -Wall -Wextra -Werror -pedantic main.c -o inventory\nWindows 运行 .\\inventory.exe；macOS/Linux 运行 ./inventory。\n${last===lessons.length-1?'完整库存工程还包括 inventory.h、inventory.c、check.c 和 inventory.tsv。先运行 check，再修改 inventory.tsv。':'本阶段代码是学习版本，继续下一课后再导出结课工程。'}`;
  files.unshift(['README.txt',`仰望星空 · 我的 C 库存汇总工具\n${complete?'结课纪念 · 全部版本连续':'阶段纪念 · 尚未完成全部版本'}\n已通过 ${count}/${rows.length} 课，从第一课连续接写 ${linked} 课。\n\n${run}\n\n输入文件是本地虚构样例。不要把个人信息放进共享包。\n学习足迹.txt 记录每一课的状态；drafts 和 exercises 不会代替通过版。`],['学习足迹.txt',log.join('\r\n')]);
  return {name:`仰望星空-C库存汇总工具-${complete?'结课':'阶段'}纪念.zip`,blob:zipText(files)};
}
