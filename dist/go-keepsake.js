import {projectHistory} from './project-history.js';
import {zipText} from './text-zip.js';
import {journey} from './go-journey.js';
export function keepsake(lessons, courses) {
  const {rows,count,last,linked,complete}=projectHistory(lessons,courses), files=[], log=[];
  rows.forEach(({id,snapshot,status,draft}, index)=>{
    const step=journey.get(id), name=String(index+1).padStart(2,'0')+'-'+id;
    log.push(`${name}  ${step.title}  ${status}${draft?' · 另有未验证的草稿':''}`);
    if(snapshot){ const dir='versions/'+name+'/'; files.push([dir+'main.go',snapshot.code],[dir+'expected.txt',step.target||'']); if(last===index && index!==lessons.length-1) files.push(['main.go',snapshot.code]); }
    if(draft) files.push(['drafts/'+name+'.go',courses[index].phases.project.code]);
    const original=courses[index].phases.write?.code; if(original&&original!==lessons[index].writing.starter) files.push(['exercises/'+name+'.go',original]);
  });
  const source=last>=0 ? rows[last].snapshot?.code || '' : '';
  const run=last<0?'尚无项目通过版。':`根目录 main.go 是第 ${last+1} 课通过版。前 ${Math.min(last+1,lessons.length)} 课各有一个可回看的版本。准备 Go 1.23+：\n  gofmt -w main.go\n  go test ./...\n  go build -o studylog .\n  ./studylog\n${last===lessons.length-1?'最后一课还支持 ./studylog --serve 启动本地 /records 服务。':'继续下一课后再导出完整工程。'}`;
  files.unshift(['README.txt',`仰望星空 · 我的 Go 学习记录服务\n${complete?'结课纪念 · 全部版本连续':'阶段纪念 · 尚未完成全部版本'}\n已通过 ${count}/${rows.length} 课，从第一课连续接写 ${linked} 课。\n\n${run}\n\nversions/ 保存每节课通过时的 main.go；exercises/ 是独立应用草稿；学习足迹.txt 记录每课状态。请先检查源码中的个人信息，再分享纪念包。`],['go.mod','module example.org/studylog\n\ngo 1.23\n'],['main.go',source],['学习足迹.txt',log.join('\r\n')]);
  return {name:`仰望星空-Go学习记录服务-${complete?'结课':'阶段'}纪念.zip`,blob:zipText(files)};
}
