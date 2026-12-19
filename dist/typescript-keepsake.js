import {projectHistory} from './project-history.js';
import {zipText} from './text-zip.js';
export function keepsake(lessons, courses) {
  const {rows, count, last, linked, complete} = projectHistory(lessons, courses);
  const files = [];
  rows.forEach(({id, snapshot}, index) => {
    if (snapshot) files.push([`versions/${String(index + 1).padStart(2, '0')}-${id}/main.ts`, snapshot.code]);
  });
  const source = last >= 0 ? rows[last].snapshot?.code || '' : '';
  files.unshift(
    ['README.txt', `仰望星空 · 我的 TypeScript 学习汇总\n${complete ? '结课纪念' : '阶段纪念'}\n已通过 ${count}/${rows.length} 课，从第一课连续接写 ${linked} 课。\n\n运行：准备 TypeScript 5.6+，在本目录执行 npx tsc -p tsconfig.json，再用 node main.js 查看结果。\nmain.ts 保留最后一次通过的完整源码；versions 目录保留每节课的版本。\n请先读 README 再分享，检查源码中的个人信息。\n`],
    ['main.ts', source],
    ['tsconfig.json', JSON.stringify({compilerOptions:{strict:true,target:'ES2020',module:'commonjs',skipLibCheck:true,noEmitOnError:true},files:['main.ts']}, null, 2)],
    ['学习足迹.txt', rows.map((row, index) => `${String(index + 1).padStart(2, '0')} ${lessons[index].title} ${row.status}`).join('\r\n')]
  );
  return {name:`仰望星空-TypeScript学习汇总-${complete ? '结课' : '阶段'}纪念.zip`, blob:zipText(files)};
}
