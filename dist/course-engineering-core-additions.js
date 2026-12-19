import {textbookTopic as t} from './course-authoring.js';

const lessons = {
 git:['隔离并行工作',['Git · worktree','https://git-scm.com/docs/git-worktree'],
  '保留手头草稿，同时打开另一个分支','在第二个工作目录查看另一个版本，不干扰当前草稿。',[
   '一个仓库的多个工作目录可以共享提交历史。正在写新内容时，可以在旁边打开旧版本做验证，不必先提交或者挪走草稿。',
   '示例在临时仓库提交一份 baseline，再把主目录改为 draft。git worktree add 会把已提交版本检出到另一个目录，草稿仍在主目录。',
   '同一个普通分支通常不能同时检出到两个工作目录。只想查看时可以使用 --detach。离开第二目录后，用 git worktree remove 清理它。'
  ],'set -eu\nroot=$(mktemp -d)\nmkdir "$root/main"\ncd "$root/main"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "baseline\\n" > plan.txt\ngit add plan.txt\ngit commit -qm base\nprintf "draft\\n" > plan.txt\ngit worktree add --quiet --detach "$root/review" HEAD\ncat plan.txt "$root/review/plan.txt"\ngit worktree remove "$root/review"','draft\nbaseline',
  [['git worktree add','检出另一份工作目录。'],['--detach','检出一个提交，不占用分支。'],['git worktree remove','移除不再使用的工作目录。']],
  ['第二个目录为什么看到 baseline？','它检出的是已提交版本','它会自动复制尚未提交的草稿','两个工作目录共用同一份 plan.txt','目录有各自的工作文件，历史提交才共享。'],
  ['把未提交草稿内容改为 local-note。','"draft\\n"','"local-note\\n"','local-note\nbaseline'],
  ['修复误从主目录读到两份草稿的问题。','cat plan.txt "$root/review/plan.txt"','cat plan.txt plan.txt'],
  ['建立两个工作目录，在第二个目录修改同名文件后，验证主目录内容保持不变。','set -eu\nroot=$(mktemp -d)\nmkdir "$root/main"\ncd "$root/main"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "original\\n" > note.txt\ngit add note.txt\ngit commit -qm base\ngit worktree add --quiet --detach "$root/review" HEAD\nprintf "reviewed\\n" > "$root/review/note.txt"\ncat note.txt "$root/review/note.txt"\ngit -C "$root/review" restore note.txt\ngit worktree remove "$root/review"','original\nreviewed']],
 linux:['临时文件与退出清理',['GNU Bash · trap','https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html'],
  '让脚本退出时清理自己的临时文件','用 trap 登记清理，并检查脚本失败后临时文件是否还在。',[
   '脚本遇到错误可能在中途退出，末尾的删除命令不会执行。创建好临时文件之后，可让 Bash 在退出时统一清理。',
   'trap 的 EXIT 行为在 shell 退出时运行。本课在子 shell 里建立记录再返回退出码 2，外层分别核对失败状态和文件已经删除。',
   '清理应只操作脚本自己创建的确切路径，记得引用变量。EXIT 不能覆盖进程被强制终止或机器突然断电的所有情况。'
  ],'set -eu\nfile=$(mktemp)\nstatus=0\n(\n    trap \'rm -f -- "$file"\' EXIT\n    printf "draft\\n" > "$file"\n    exit 2\n) || status=$?\nprintf "%s\\n" "$status"\nif [ -e "$file" ]; then\n    printf "kept\\n"\n    rm -f -- "$file"\nelse\n    printf "clean\\n"\nfi','2\nclean',
  [['trap','登记 shell 收到某种事件后执行的命令。'],['EXIT','在这个 shell 结束时触发。'],['$?','取得刚结束的命令或子 shell 的退出码。']],
  ['子 shell 返回 2，同时显示 clean，分别说明什么？','操作失败，但清理成功','脚本一定整体通过','文件还没有删除','任务退出码与后续清理状态要分别检查。'],
  ['把子 shell 的退出码改成 3。','exit 2','exit 3','3\nclean'],
  ['修复没有设置 EXIT 清理而留下临时文件的问题。','    trap \'rm -f -- "$file"\' EXIT\n',''],
  ['在正常退出的子 shell 里，用 trap 清理临时文件并验证。','set -eu\nfile=$(mktemp)\n(\n    trap \'rm -f -- "$file"\' EXIT\n    printf "report\\n" > "$file"\n)\nif [ ! -e "$file" ]; then printf "removed\\n"; fi','removed']],
 docker:['构建缓存与文件顺序',['Docker · Optimize build cache','https://docs.docker.com/build/cache/optimize/'],
  '改源文件时复用耗时的构建层','把很少修改的输入先复制进镜像，观察只改应用文件后哪一步需要重跑。',[
   'Docker 按顺序构建各层。前面某一层的输入变了，后续依赖它的层通常要重新构建。',
   '例题先复制 requirements.txt，再运行准备步骤，最后复制 app.txt。只改 app.txt 重新构建时，可以复用前面的准备步骤。',
   '依赖文件改动时本来就需要重新准备。实验用一条轻量命令模拟该步骤，并在构建日志里查看缓存提示。'
  ],'FROM busybox:1.36.1\nWORKDIR /lesson\nCOPY requirements.txt .\nRUN cat requirements.txt > prepared.txt\nCOPY app.txt .\nCMD ["cat", "app.txt"]','只改 app.txt 后，RUN cat requirements.txt 这一步显示缓存命中。',
  [['COPY','把构建目录中的文件复制进镜像。'],['RUN','在构建阶段执行命令并保存结果。'],['构建缓存','输入与构建步骤一致时复用之前的结果。']],
  ['哪种改动应该让准备步骤重新执行？','更改 requirements.txt','只改最后复制的 app.txt','只更改构建日志显示方式','准备步骤依赖 requirements.txt。'],
  ['将最后读取的文件改为 prepared.txt，运行镜像确认依赖文件的内容。','["cat", "app.txt"]','["cat", "prepared.txt"]','镜像启动时显示 requirements.txt 里的内容。'],
  ['修复把频繁修改的应用文件提前到准备步骤之前的写法。','COPY requirements.txt .\nRUN cat requirements.txt > prepared.txt\nCOPY app.txt .','COPY app.txt .\nCOPY requirements.txt .\nRUN cat requirements.txt > prepared.txt'],
  ['把 theme.txt 单独复制并生成 ready.txt，再复制 note.txt，观察只改 note.txt 后哪一层命中缓存。','FROM busybox:1.36.1\nWORKDIR /lesson\nCOPY theme.txt .\nRUN cat theme.txt > ready.txt\nCOPY note.txt .\nCMD ["cat", "note.txt"]','只更改 note.txt 后，RUN cat theme.txt 这一步可以命中缓存。']],
 flutter:['导航返回与状态更新',['Flutter · Return data from a screen','https://docs.flutter.dev/cookbook/navigation/returning-data'],
  '从选择页返回一个结果给上一页','选择或取消后回到列表，只有选了有效结果才修改界面。',[
   'Navigator.push 会打开页面并返回一个 Future。新页面关闭时，可以用 Navigator.pop 交回选中的内容。',
   '这次等待 push<String> 的结果。如果用户按系统返回，结果为 null，原文字继续保留。成功选中时再调用 setState。',
   '等待期间原页面可能已被移除。调用 setState 前先检查 mounted，确保依然有界面可以更新。'
  ],"import 'package:flutter/material.dart';\nvoid main() => runApp(const MaterialApp(home: Home()));\nclass Home extends StatefulWidget {\n  const Home({super.key});\n  @override\n  State<Home> createState() => _HomeState();\n}\nclass _HomeState extends State<Home> {\n  String label = '未选择';\n  Future<void> choose() async {\n    final value = await Navigator.of(context).push<String>(MaterialPageRoute(\n      builder: (page) => Scaffold(appBar: AppBar(title: const Text('选择方向')),\n        body: TextButton(onPressed: () => Navigator.pop(page, '算法'), child: const Text('算法'))),\n    ));\n    if (!mounted || value == null) return;\n    setState(() => label = value);\n  }\n  @override\n  Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: const Text('我的方向')),\n    body: Column(children: [Text(label), TextButton(onPressed: choose, child: const Text('选择'))]));\n}",'点选算法后首页显示算法；再次打开并取消，首页仍保留算法。',
  [['Navigator.push','打开新页面并等待其关闭时返回的信息。'],['Navigator.pop','关闭当前页面，可以附带结果。'],['mounted','State 是否仍挂载在界面中。']],
  ['打开选择页后直接按系统返回，首页该怎么办？','保留已有文字','把 null 当作本次选择显示','把上一次结果移除','取消选择时没有新数据。'],
  ['把按钮文字和返回结果都改成“数据”。',"'算法'","'数据'",'点选数据后首页显示数据；取消后仍保留数据。'],
  ['修复点了按钮却没有返回选择的错误。',"Navigator.pop(page, '算法')",'Navigator.pop(page)'],
  ['写一个独立示例，打开颜色选择页，把选择的 blue 显示在原按钮文字中。',"import 'package:flutter/material.dart';\nvoid main() => runApp(const MaterialApp(home: ColorChoice()));\nclass ColorChoice extends StatefulWidget {\n  const ColorChoice({super.key});\n  @override\n  State<ColorChoice> createState() => _ColorChoiceState();\n}\nclass _ColorChoiceState extends State<ColorChoice> {\n  String label = 'choose';\n  @override\n  Widget build(BuildContext context) => Scaffold(body: TextButton(\n    child: Text(label),\n    onPressed: () async {\n      final selected = await Navigator.of(context).push<String>(MaterialPageRoute(\n        builder: (screen) => Scaffold(body: TextButton(\n          onPressed: () => Navigator.pop(screen, 'blue'), child: const Text('blue'))),\n      ));\n      if (!mounted || selected == null) return;\n      setState(() => label = selected);\n    },\n  ));\n}",'点选 blue 后，前一个页面的按钮文字变为 blue。']],
};

export const engineeringCoreAdditions = Object.fromEntries(Object.entries(lessons).map(
 ([id, [chapter, ...lesson]]) => [id, [[chapter, [t(...lesson)]]]],
));
const docker = engineeringCoreAdditions.docker[0][1][0];
docker.sourceFile = 'Dockerfile';
docker.lab.steps = [
 '在独立实验目录创建 Dockerfile、requirements.txt 和 app.txt。两个文本文件各写一行不同文字。',
 '两次执行 docker build --progress=plain -t lesson-cache-demo .。第二次构建前只修改 app.txt，核对 RUN 层的缓存。',
 '再修改 requirements.txt 重新构建，观察准备命令重新执行。用 docker run --rm lesson-cache-demo 验证最终输出。',
];
