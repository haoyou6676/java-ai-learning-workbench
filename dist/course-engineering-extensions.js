import { textbookTopic as t } from './course-authoring.js';
const gitUndo = ['Pro Git · 撤销与三个状态', 'https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified'];
const gitHistory = ['Pro Git · 搜索提交历史', 'https://git-scm.com/book/en/v2/Git-Tools-Searching'];
const bash = ['GNU Bash · 管道与退出码', 'https://tiswww.case.edu/php/chet/bash/bashref.html#Pipelines'];
const bashFns = ['GNU Bash · Shell 函数', 'https://tiswww.case.edu/php/chet/bash/bashref.html#Shell-Functions'];
const dockerBuild = ['Docker · 多阶段构建', 'https://docs.docker.com/build/building/multi-stage/'];
const dockerCompose = ['Docker · Compose 启动顺序', 'https://docs.docker.com/compose/how-tos/startup-order/'];
const git = (commands) => `set -eu
work="$(mktemp -d)"
cd "$work"
git init -qb main
git config user.name "Course Student"
git config user.email "learner@example.invalid"
git config commit.gpgsign false
${commands}
`;

export const engineeringExtensions = {
 git: [['撤销范围与历史排查', [
  t(gitUndo,'取消暂存并保留修改','用 git restore 调整下一次提交的内容。',[
   '工作区保存正在编辑的文件，暂存区保存准备提交的版本。一次编辑可以同时改变两者，也可以只改变其中一个。',
   'git restore --staged file 取消对文件的暂存，工作区仍保留新内容。用普通 diff 看工作区改动，用 --cached 看已经准备提交的改动。',
   '操作前先确认想改变哪一层。例题在全新的练习仓库运行，用 staged 和 modified 两个结果分别验证。'
  ],git(`printf 'old\\n' > note.txt
git add note.txt
git commit -qm base
printf 'new\\n' > note.txt
git add note.txt
git restore --staged note.txt
printf 'staged: '
git diff --cached --name-only
printf '\\nworktree: '
git diff --name-only
cat note.txt`),'staged: \nworktree: note.txt\nnew',
  [['暂存区','保存下次提交的内容。'],['--staged','在此命令中只修改暂存区。'],['--cached','在 diff 中显示已暂存差异。']],
  ['取消暂存后，工作区还有 new 吗？','有','没有','文件消失','这个命令只改暂存区。'],
  ['用 draft 作为工作区的新内容。',"printf 'new","printf 'draft",'staged: \nworktree: note.txt\ndraft'],
  ['修复没有真正取消暂存的问题。','git restore --staged note.txt','# 这里缺少取消暂存的命令'],
  ['给 task.txt 建初始提交，再只撤销暂存。打印工作区文件，预期仍为 revision。',git(`printf 'base\\n' > task.txt
git add task.txt
git commit -qm base
printf 'revision\\n' > task.txt
git add task.txt
git restore --staged task.txt
cat task.txt`),'revision']),
  t(gitHistory,'用变更关键字定位一笔提交','查出哪个历史提交引入了特定设置。',[
   'git log -S 查找一个字符串出现次数发生变化的提交，适合追查某个值什么时候被增加或移除。',
   '例题让第二次提交增加 retry=3。只运行带 -S 的日志时，提交信息应指向添加重试的那次修改。',
   '若要查补丁中哪些行匹配正则，可以考虑 -G。定位到提交后，还应阅读 diff，确认变化确实与观察到的行为有关。'
  ],git(`printf 'enabled=1\\n' > study.conf
git add study.conf
git commit -qm base
printf 'retry=3\\n' >> study.conf
git commit -qam retry-setting
git log -S'retry=3' --format=%s -- study.conf`),'retry-setting',
  [['git log','浏览提交历史。'],['-S','筛选字符串出现次数有变化的提交。'],['--format=%s','只显示提交标题。']],
  ['哪个提交会出现在这次查询里？','添加 retry=3 的提交','所有提交','只有第一次提交','这个字符串在第二次提交才出现。'],
  ['换查 enabled=1。',"-S'retry=3'","-S'enabled=1'",'base'],
  ['修复搜索不存在配置的查询。',"-S'retry=3'","-S'retry=9'"],
  ['建立两次配置提交，第二次加入 mode=light，用 -S 只输出对应提交标题 add-light。',git(`printf 'welcome=yes\\n' > app.conf
git add app.conf
git commit -qm init
printf 'mode=light\\n' >> app.conf
git commit -qam add-light
git log -S'mode=light' --format=%s -- app.conf`),'add-light']),
 ]]],
 linux: [['可靠管道与脚本接口', [
  t(bash,'让管道反映中间步骤失败','识别前一条命令失败、后一条命令仍成功的情况。',[
   'Bash 默认把管道最后一个命令的退出状态作为管道结果。前面失败时，后面仍可能读到空输入并正常退出。',
   'set -o pipefail 开启后，只要一段命令失败，整条管道就会得到非零状态。例题用 false 和 true 制造一个可预测的失败。',
   '需要区分错误时检验退出状态即可。主动用 if 接住可能失败的命令，比事后从打印出来的提示里猜更可靠。'
  ],`set -o pipefail
if false | true; then
    printf 'ok\\n'
else
    printf 'failed\\n'
fi`,'failed',
  [['pipefail','把中间失败反映到管道状态。'],['false','返回非零状态。'],['if','根据命令状态选择分支。']],
  ['打开 pipefail 后，false | true 怎么结束？','整条管道判为失败','整条判为成功','永远没有返回值','前一条命令返回非零。'],
  ['让两段命令都成功。','false | true','true | true','ok'],
  ['修复漏报中间错误。','set -o pipefail','set +o pipefail'],
  ['用 Bash 检查 printf 有输出但尾端 false 的管道，失败时输出 stopped。',`set -o pipefail
if printf 'hello\\n' | false; then
    printf 'unexpected\\n'
else
    printf 'stopped\\n'
fi`,'stopped']),
  t(bashFns,'给脚本函数约定参数和结果','用函数接收文件名，并保留文件名里的空格。',[
   '调用函数时给出的参数，可以用 $1、$2 等位置访问。包含空格的文件名应在调用时加引号，函数内部展开时也要加引号。',
   '函数用 return 传递成功或失败状态。要返回文字，可用 printf 写到标准输出，调用方按需要接收。',
   '脚本入口最好检查参数数量。少给参数时用明确的失败状态退出，避免把空路径传给后续处理。'
  ],`show_name() {
    if [ "$#" -ne 1 ]; then return 2; fi
    printf '[%s]\\n' "$1"
}
show_name "weekly note.txt"`,'[weekly note.txt]',
  [['$#','当前函数收到的参数个数。'],['"$1"','按原样使用第一个参数。'],['return 2','报告参数检查失败。']],
  ['怎样把含空格的名字传成一个参数？','在名字两端加双引号','把空格换成括号','函数自动把参数合并','调用时加引号保留完整名称。'],
  ['换成 daily notes.txt。','weekly note.txt','daily notes.txt','[daily notes.txt]'],
  ['修复调用处没引用文件名造成参数数量变化。','show_name "weekly note.txt"','show_name weekly note.txt'],
  ['编写 label 函数，给两个传入的名称分别加尖括号，第二个名称是 review plan。',`label() {
    printf '<%s>\\n' "$1"
}
label "notes"
label "review plan"`,'<notes>\n<review plan>']),
 ]]],
 docker: [['多阶段构建与就绪检查', [
  t(dockerBuild,'把临时构建文件留在构建阶段','将应用产物复制进最终镜像，并检查草稿不在其中。',[
   '多阶段 Dockerfile 可以先准备产物，再由另一个基础镜像运行。最终阶段只接收 COPY --from 显式列出的文件。',
   '例题用一个草稿和一个成品来模拟构建步骤。最终容器能读取成品，同时应该找不到草稿。',
   '阶段命名让复制来源直观。实际项目应将运行时依赖留在最终阶段，构建工具和日志留在构建阶段。'
  ],`FROM busybox:1.37 AS prepare
RUN printf 'ready\\n' > /result && printf 'draft\\n' > /draft
FROM busybox:1.37
COPY --from=prepare /result /report
CMD ["sh", "-c", "cat /report && test ! -e /draft && echo clean"]`,'ready\nclean',
  [['AS prepare','为前一阶段命名。'],['COPY --from','只复制上一阶段指定产物。'],['CMD','容器启动时执行的命令。']],
  ['最终阶段默认会带上 /draft 吗？','不会','会','取决于文件名','两个阶段有自己的文件系统，只复制指定内容。'],
  ['把最终产物内容调整为 checked。','ready','checked','checked\nclean'],
  ['修复运行阶段复制错文件。','/result /report','/draft /report'],
  ['再做一个两阶段 Dockerfile，只复制写着 final 的一个文件，启动后输出该内容。',`FROM busybox:1.37 AS build
RUN printf 'final\\n' > /artifact
FROM busybox:1.37
COPY --from=build /artifact /artifact
CMD ["cat", "/artifact"]`,'final']),
  t(dockerCompose,'等依赖真正就绪再启动客户端','用 Compose 健康检查控制服务启动。',[
   '容器进程已经启动，不等于服务已经准备好。Compose 可以等依赖报告健康，再启动需要它的服务。',
   '这个例题以文件出现作为模拟的就绪条件。读者服务依赖 producer 的 service_healthy，启动后输出自己的确认信息。',
   '上线前应按真实功能选择健康检查，例如查询一个轻量的状态接口。检查命令要快，且应该在服务未准备好时返回非零状态。'
  ],`services:
  producer:
    image: busybox:1.37
    command: ["sh", "-c", "echo ready > /ready && sleep 30"]
    healthcheck:
      test: ["CMD-SHELL", "test -s /ready"]
      interval: 1s
      timeout: 1s
      retries: 5
  reader:
    image: busybox:1.37
    depends_on:
      producer:
        condition: service_healthy
    command: ["echo", "client started"]`,'client started',
  [['healthcheck','周期检查服务是否准备好。'],['depends_on','声明服务间启动依赖。'],['service_healthy','等待健康检查通过。']],
  ['什么情况下 reader 才开始？','producer 的健康检查通过','文件夹已存在','镜像完成下载','service_healthy 会等待一次成功的检查。'],
  ['把客户端的完成消息改成 reader ready。','client started','reader ready','reader ready'],
  ['修复检查写错路径导致客户端无法启动。','test -s /ready','test -s /missing'],
  ['写一个单独服务的 Compose 配置。用 BusyBox 模拟工作任务，执行后输出 report ready。',`services:
  report:
    image: busybox:1.37
    command: ["echo", "report ready"]`,'report ready']),
 ]]],
};
for (const lesson of engineeringExtensions.docker[0][1]) {
 const build = lesson.example.startsWith('FROM');
 lesson.sourceFile = build ? 'Dockerfile' : 'compose.yaml';
 lesson.lab = {
  ...lesson.lab,
  steps: build
   ? ['把代码保存为 Dockerfile，在专门的练习目录执行 docker build -t study-stage .。', '执行 docker run --rm study-stage，对照本课输出。', '把成品文字改为 checked，再构建并执行一次。']
   : ['把代码保存为 compose.yaml，先用 docker compose config 校验配置。', '运行 docker compose up -d，随后用 docker compose logs reader 查看客户端消息。', '仅在同一个练习项目目录执行 docker compose down 关闭服务。'],
 };
}
