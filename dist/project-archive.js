import {projectHistory} from './project-history.js';
import {zipText} from './text-zip.js';
export function archive(lessons,courses,{journey,fileName,asFile,guide,name}) {
  const {rows,count,last,linked,complete} = projectHistory(lessons,courses);
  const files = [], log = [];
  rows.forEach(({id,snapshot,status,draft}, i) => {
    const name = String(i+1).padStart(2,'0')+'-'+id;
    const step = journey.get(id);
    log.push(`${name}  ${step.title}  ${status}${draft ? ' · 另有未验证的草稿' : ''}`);
    if (snapshot) {
      const dir='versions/'+name+'/';
      const source=asFile(step,snapshot.code);
      files.push([dir+fileName,source],[dir+'input.txt',step.stdin],[dir+'expected.txt',step.target]);
      if (last===i) files.push([fileName,source],['input.txt',step.stdin],['expected.txt',step.target]);
    }
    if (draft) files.push(['drafts/'+name+'.txt',courses[i].phases.project.code]);
    const original = courses[i].phases.write?.code;
    if (original && original !== lessons[i].writing.starter) files.push(['exercises/'+name+'.txt',original]);
  });
  const intro = complete ? '结课纪念 · 全部版本连续' : '阶段纪念 · 不是全程连续版本';
  const run = last < 0 ? '尚无项目通过版。草稿和独立题仅供回顾。' : guide(lessons,last,files);
  files.unshift(['README.txt',`仰望星空 · 我的 ${name}\n${intro}\n已通过 ${count}/${rows.length} 课，从第一课连续接写 ${linked} 课。\n\n${run}\n\ndrafts 是另外保留的项目草稿，exercises 是原第四步独立题（有内容才出现），均不会代替成品。\n学习足迹.txt 记录起点、缺课及提示。旧版指前一课后来又改过。只在本机打包，分享前请自行检查代码里的个人信息。\n`],['学习足迹.txt',log.join('\r\n')]);
  return {name:`仰望星空-${name.replaceAll(' ','')}-${complete?'结课':'阶段'}纪念.zip`,blob:zipText(files)};
}
