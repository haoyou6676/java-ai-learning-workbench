import {journey} from './javascript-journey.js';
import {taskFiles} from './javascript-project-files.js';
import {archive} from './project-archive.js';

export function keepsake(lessons,courses) {
  return archive(lessons,courses,{journey,fileName:'main.js',asFile:(_,code)=>code,
    name:'JavaScript 学习清单',guide(list,last,files) {
      const guide = `根目录 main.js 是第 ${last+1} 课的通过版。用 Node.js 20 或更新版本执行 node main.js，和 expected.txt 对照。\nversions 里每个版本也可以单独运行。`;
      if (list[last].id !== 'javascript-40') return guide+'\n当前是控制台版本，最后一课通过后再导出可操作的网页。';
      const source = courses[last].phases.project.snapshot.code;
      const core = source+'\n\nexport {createState, update, selectTasks, progress, encode, decode, displayTitle, buttonAction, remaining};\n';
      const shell = taskFiles(core);
      // The separate sample's README describes different starter tasks and storage.
      delete shell['README.md'];
      shell['core.test.mjs'] += `
import {displayTitle, buttonAction, remaining} from "./core.js";
test("display, identity and remaining after restore", () => {
    const state = update(createState(), {type:"add",title:"复习"});
    assert.equal(displayTitle(state.tasks[0]), "1. 复习");
    assert.equal(remaining(state), 1);
    const done = update(state,buttonAction("toggle","1"));
    assert.equal(remaining(decode(encode(done))),0);
});
`;
      files.push(...Object.entries(shell));
      return guide+`

运行你的网页
1. 解压后在根目录打开终端，运行 node --test core.test.mjs。若有失败，请对照提示检查 core.js。
2. 运行 node serve.mjs，用浏览器打开终端给出的本机地址，不要直接双击 index.html。按 Ctrl+C 停止。
3. 添加阅读、练习，完成第二项。筛选未完成时应显示阅读，总进度 50%，剩余 1 项。刷新后仍能看到完成状态，再删一项试试。

main.js 保留原样。网页读取 core.js（你的最后通过版加一行模块导出）；修改网页规则请编辑 core.js。
页面、样式、事件连接、测试和本机服务由课程提供。清单保存在当前浏览器当前来源下的 my-learning-checklist:v1，不随 ZIP 转移。`;
    }});
}
