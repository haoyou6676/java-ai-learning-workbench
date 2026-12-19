import {journey} from './python-journey.js';
import {archive} from './project-archive.js';
export function keepsake(lessons,courses) {
  return archive(lessons,courses,{journey,fileName:'main.py',asFile:(_,code)=>code,guide,name:'Python 学习周报'});
}
function guide(lessons,last,files) {
  const reached = id => lessons.slice(0,last+1).some(l=>l.id==='python-'+id);
  const lines = [`根目录 main.py 是第 ${last+1} 课最后一次通过的版本。`,
    '解压后在此目录打开 Windows 命令提示符（cmd）、macOS 或 Linux 终端，使用 Python 3.12。',
    '重放本课样例：python -X utf8 main.py < input.txt',
    '对照 expected.txt 检查结果。若系统使用 python3 命令，替换命令开头的 python 即可。',
    'versions 里的每个子目录都是一个完整版本，有各自的输入和预期输出。'];
  if (reached(25)) {
    const records = [{subject:'阅读',minutes:20},{subject:'听力',minutes:15},{subject:'阅读',minutes:30}];
    if (reached(28)) records.forEach((r,i)=>{r.date=['2026-01-04','2026-01-05','2026-01-06'][i]});
    files.push(['records.json',JSON.stringify(records,null,2)+'\n']);
    lines.push('','下面的文件是虚构样例，不是个人记录。可在本地用 UTF-8 修改后重新运行。','python -X utf8 main.py records.json');
    if (reached(26)) {
      const fields=reached(28) ? ['date','subject','minutes'] : ['subject','minutes'];
      files.push(['records.csv',[fields.join(','),...records.map(r=>fields.map(k=>r[k]).join(','))].join('\n')+'\n']);
      lines.push('python -X utf8 main.py records.csv');
    }
    if (reached(30)) lines.push('运行内置自检：python -X utf8 main.py --test');
  }
  return lines.join('\n');
}
