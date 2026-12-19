import {textbookTopic as t} from './course-authoring.js';

const chapters={
 git:['回归定位与可重复搜索',['Git · bisect','https://git-scm.com/docs/git-bisect'],[
  '用二分定位首次出现的行为变化','在隔离仓库中追查首次引入错误的提交。',[
   'git bisect 需要一个已知正常和一个已知异常的提交，然后逐步缩小问题范围。让脚本为每个版本提供一致的通过或失败判断。',
   '例题用三次提交模拟正常、异常、异常。检查脚本只检查记录内容，找到第一个不是 ok 的提交，再退出二分状态。',
   '真实项目中测试应能在旧版本上运行。若某版本无法可靠检查，先记录原因并跳过，避免用环境故障指认业务错误。'
  ],'set -eu\nwork=$(mktemp -d)\ncd "$work"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "ok\\n" > state.txt\ngit add state.txt\ngit commit -qm good\nbase=$(git rev-parse HEAD)\nprintf "broken\\n" > state.txt\ngit commit -qam introduced\nprintf "later\\n" > state.txt\ngit commit -qam followup\ngit bisect start HEAD "$base" >/dev/null\ngit bisect run sh -c "grep -qx ok state.txt" >/dev/null\ngit show -s --format=%s refs/bisect/bad\ngit bisect reset >/dev/null 2>&1','introduced',
  [['bisect start','划出已知正常与异常的范围。'],['bisect run','用脚本为候选版本做可重复检查。'],['bisect reset','结束排查并回到原位置。']],
  ['把首次异常版本的提交标题调整为 first-bad。','-qam introduced','-qam first-bad','first-bad'],['修正漏掉查看结果的操作。','git show -s --format=%s refs/bisect/bad','git show -s --format=%s HEAD~1\ngit show -s --format=%s refs/bisect/bad'],
  ['在新仓库建立一个好版本和一个坏版本。手动标记后打印首次异常的提交标题。','set -eu\nwork=$(mktemp -d)\ncd "$work"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "1\\n" > value.txt\ngit add value.txt\ngit commit -qm before\nprintf "0\\n" > value.txt\ngit commit -qam regression\ngit bisect start HEAD HEAD~1 >/dev/null\ngit show -s --format=%s refs/bisect/bad\ngit bisect reset >/dev/null 2>&1','regression']]],
 linux:['输入边界与可预测的文本处理',['GNU Bash 手册 · 读取整行','https://tiswww.case.edu/php/chet/bash/bashref.html#Bash-Builtins'],[
  '按原样读取含空格和反斜杠的名称','让循环输入与人看到的原始名称保持一致。',[
   'read 默认会处理分隔符，也把反斜杠当成转义。读取整行文件名时，这些动作可能改变名称本来的内容。',
   'IFS= read -r line 保留首尾空白，同时按普通字符保留反斜杠。例题为每行加一对方括号，在输出里看清空白有没有留下。',
   '这里处理的是以换行分隔的记录。如果真实文件名允许换行，应采用零字节分隔的工具组合，避免把一个文件误读成两项。'
  ],'printf "%s\\n" "  study note  " "\\\\review" | while IFS= read -r line; do\n    printf "[%s]\\n" "$line"\ndone','[  study note  ]\n[\\review]',
  [['IFS=','当前读取保留首尾分隔符。'],['read -r','保留反斜杠为普通字符。'],['printf','按明确格式输出每条数据。']],
  ['把 study note 改成 report。','study note','report','[  report  ]\n[\\review]'],['修正反斜杠被当作转义的问题。','read -r line','read line'],
  ['用循环读取两条含空格记录，分别在每行外加尖括号。','printf "%s\\n" " tax " "review plan" | while IFS= read -r row; do\n    printf "<%s>\\n" "$row"\ndone','< tax >\n<review plan>']]],
 docker:['明确注入配置并复核',['Docker Compose · 变量插值','https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/'],[
  '给镜像名称提供本地实验的默认配置','使用 Compose 插值声明可以覆盖的镜像标签。',[
   'Compose 渲染文件时会先从当前环境和变量文件解析插值。需要默认值时可写变量名加冒号减号，再写默认值。',
   '例题让 TAG 未设置时使用 stable。执行 docker compose config 可以看到实际解析后的镜像，提前发现环境变量改错的问题。',
   '插值阶段和容器运行阶段使用的环境不同。先确认配置渲染结果，再决定是否启动容器。教材示例只验证配置，不拉取镜像。'
  ],'services:\n  study:\n    image: "busybox:${TAG:-stable}"','未设置 TAG 时，解析出的镜像为 busybox:stable。',
  [['TAG','可从调用环境覆盖的变量。'],[':-stable','未设置或为空时取默认值。'],['docker compose config','显示解析后的配置。']],
  ['把默认标签改为 latest，核对解析输出。','TAG:-stable','TAG:-latest','未设置 TAG 时，解析出的镜像为 busybox:latest。'],['修正错误地写成固定标签。','${TAG:-stable}','stable'],
  ['另写一个 Compose 配置，服务名为 demo，使用 VARIANT 控制 busybox 标签，默认值为 latest。','services:\n  demo:\n    image: "busybox:${VARIANT:-latest}"','未设置 VARIANT 时，解析出的镜像为 busybox:latest。']]],
};
const checks={
 git:['某个旧提交无法运行测试，应该怎么标记？','记下原因并跳过','立刻判定为坏版本','立刻判定为好版本','二分定位回归时，good 和 bad 都需要一次可信的测试结论。如果这个版本构建不了，标为 skip，由其他可测试的提交继续缩小范围。随意标成 bad 可能把真正的故障区间排除。'],
 linux:['为什么读取时同时写 IFS= 和 -r？','分别保留首尾空格和反斜杠','为了按单词拆开','为了跳过空行','读取一整行时，IFS= 避免按默认分隔规则丢掉首尾空白，read -r 则保留反斜杠。带空格的名字和带反斜杠的名字分别能检验这两个条件，单开其中一个不能兼顾两者。'],
 docker:['TAG 设置为空字符串时，${TAG:-stable} 会得到什么？','stable','空字符串','TAG 字面值','带冒号的默认值写法在变量未设置或值为空串时选默认值，因此得到 stable。去掉冒号后只在变量未设置时选默认值；遇到类似题要同时看变量状态与运算符。'],
};
export const engineeringFollowups=Object.fromEntries(Object.entries(chapters).map(([id,[chapter,source,item]])=>{
 const [title,goal,text,code,output,terms,practice,repair,transfer]=item;
 const lesson=t(source,title,goal,text,code,output,terms,checks[id],practice,repair,transfer);
 if(id==='docker'){
  lesson.sourceFile='compose.yaml';
  lesson.lab.steps=['把代码保存为 compose.yaml，先在练习目录里执行 docker compose config。','确保 TAG 未设置时使用 busybox:stable，再指定 TAG=latest，核对解析结果。','独立写一份 Compose 配置，并用两个不同环境值确认覆盖规则。'];
 }
 return [id,[[chapter,[lesson]]]];
}));
