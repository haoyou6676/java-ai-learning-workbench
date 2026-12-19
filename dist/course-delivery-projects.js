import {textbookTopic as t} from './course-authoring.js';

const items = {
 git:[['Pro Git · 打标签','https://git-scm.com/book/en/v2/Git-Basics-Tagging'],'复现已发布版本并区分后续修改','给验收的提交打标签，随后在独立目录核对发布内容。',[
 '分支会随着提交向前移动，标签通常留在指定提交。先运行测试，再给当时的提交打版本号，可在之后准确找回。',
 '示例发布含 stable 的文件，再提交一条 next 变更。从标签建一个独立工作目录，两个目录分别读到各自的内容。',
 '应该核对标签实际指向哪个提交，避免按口头说的“最新版”交付。例题只在临时仓库运行，不会改动你的项目。'
 ],'set -eu\nroot=$(mktemp -d)\nmkdir "$root/main"\ncd "$root/main"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "stable\\n" > app.txt\ngit add app.txt\ngit commit -qm stable\ngit tag v1\nprintf "next\\n" > app.txt\ngit commit -qam next\ngit worktree add --quiet --detach "$root/release" v1\ncat app.txt "$root/release/app.txt"\ngit worktree remove "$root/release"','next\nstable',
 [['git tag','给当前提交起一个稳定的名字。'],['worktree add','在新目录检出指定版本。'],['--detach','检出提交或标签，不占用分支。']],
 ['主分支有新提交之后，v1 还指向哪里？','原来通过验收的提交','最新提交','草稿里的修改','标签保持指向创建时指定的提交。'],
 ['把发布内容改成 tested，再核对两个目录。','printf "stable\\n"','printf "tested\\n"','next\ntested'],
 ['修复检出时错用 HEAD 导致复现到新版本的问题。','"$root/release" v1','"$root/release" HEAD'],
 ['建两个版本，不创建工作目录，直接从标签读取发布内容。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\nprintf "1\\n" > version.txt\ngit add version.txt\ngit commit -qm first\ngit tag release\nprintf "2\\n" > version.txt\ngit commit -qam second\ngit show release:version.txt','1']],
 linux:[['GNU awk · 字段','https://www.gnu.org/software/gawk/manual/html_node/Fields.html'],'从文本日志生成一份可核对的汇总','让脚本读取文件、剔除无效行、输出分组结果。',[
 '一条日志可以按字段拆开处理。这种格式固定为小组、分钟、状态，中间用竖线分开，便于观察每条筛选规则。',
 'awk 的 -F 指定分隔符，NF 表示字段数量。先筛出恰好三列且分钟合法的完成记录，再按组相加。',
 '关联数组的遍历顺序不固定，交给 sort 排序后再复核。把日志路径作为参数时要保留引号，让含空格的路径仍是一个参数；脚本只读取这份文件。'
 ],`set -euo pipefail
file=\${1-}
if (( $# == 0 )); then
  file=$(mktemp)
  trap 'rm -f -- "$file"' EXIT
  printf "%s\\n" "A|12|done" "B|8|done" "A|99|open" "B|-5|done" > "$file"
elif (( $# != 1 )) || [[ ! -f "$file" || ! -r "$file" ]]; then
  printf '%s\\n' '用法：bash lesson.sh [可读的日志文件]' >&2
  exit 2
fi
awk -F '[|]' '
  { sub(/\\r$/, "", $0) }
  NF == 3 && $1 != "" && $2 ~ /^[0-9]+$/ && $3 == "done" { sum[$1] += $2 }
  END { for (key in sum) print key, sum[key] }
' < "$file" | LC_ALL=C sort`,'A 12\nB 8',
 [['-F','指定字段分隔符。'],['NF','当前行的字段数。'],['sort','让同一结果以稳定顺序输出。']],
 ['A 的 99 分钟为什么不计算？','它还处于 open 状态','小组 A 每次只能有一条','数字超过 90 会被忽略','状态也必须是 done。'],
 ['把 B 组 8 分钟改为 10。','B|8|done','B|10|done','A 12\nB 10'],
 ['修复忘记检查完成状态的版本。',' && $3 == "done"',''],
 ['从用竖线分隔的三条记录中，按名称统计 done 出现次数，并稳定排序。','printf "%s\\n" "A|done" "A|open" "B|done" | awk -F \'[|]\' \'$2 == "done" {n[$1]++} END {for (key in n) print key, n[key]}\' | sort','A 1\nB 1']],
 docker:[['Docker Compose · 应用模型','https://docs.docker.com/compose/intro/compose-application-model/'],'交付一套可以重新启动的本地服务','以可读配置启动 HTTP 服务并验证容器重建后仍能读取保存的内容。',[
 '容器文件系统随容器删除而消失，独立命名卷可以在下一次启动时继续使用。示例让网页内容保存在命名卷内。',
 '第一次启动时创建 seed。健康检查用 wget 实际请求网页，up --wait 会等到网页可读。把内容改成 saved，再重建容器验证持久化。',
 '必须选新建的实验目录保持项目隔离。普通 docker compose down 保留命名卷；只有明确想删除练习数据时才给这套练习工程加 -v。'
 ],`services:
  web:
    image: busybox:1.36.1
    init: true
    command: ["sh", "-ec", "test -f /www/index.html || echo seed >/www/index.html; exec httpd -f -p 8080 -h /www"]
    healthcheck:
      test: ["CMD", "wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/"]
      interval: 1s
      timeout: 2s
      retries: 10
    volumes: [content:/www]
volumes:
  content:`, '首次读取 seed，写入 saved 并重建容器后仍然读取 saved。',
 [['volumes','将一个命名存储挂载到容器目录。'],['healthcheck','实际请求网页，确认服务可以响应。'],['init','转发停止信号，让服务及时退出。'],['docker compose down','停止并删除容器，默认保留命名卷。']],
 ['哪项可以帮助容器重建后继续读取旧数据？','挂载同一个命名卷','使用同一个容器端口','通过相同的容器名重建','持久化由保留的卷提供。'],
 ['将初始化文本改为 ready，用新的项目名核对初始页面。','echo seed','echo ready','首次读到 ready，覆盖为 saved 后重新创建也读到 saved。'],
 ['修复启动时每次覆盖旧内容的错误。','test -f /www/index.html || ',''],
 ['另建练习目录，换一个项目名，把卷挂载到 /pages。先读到 data，再写入 changed，验证重建后还能读到 changed。',`services:
  web:
    image: busybox:1.36.1
    init: true
    command: ["sh", "-ec", "test -f /pages/index.html || echo data >/pages/index.html; exec httpd -f -p 8080 -h /pages"]
    healthcheck:
      test: ["CMD", "wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/"]
      interval: 1s
      timeout: 2s
      retries: 10
    volumes: [data:/pages]
volumes:
  data:`, '首次读到 data。把内容改成 changed，删除并重建容器，确认读到 changed。']],
 flutter:[['Flutter · Forms','https://docs.flutter.dev/cookbook/forms/validation'],'做一个能验证空输入的学习清单','输入合法标题后添加，错误输入保留在表单中并显示说明。',[
 '界面先明确数据规则，再更新状态。这个清单要求标题去掉前后空格后仍有内容，才能加入列表。',
 '控制器保留输入，Form 校验合法性。成功提交时 setState 添加记录并清空输入；出错时保留内容，用户可以继续修。',
 '测试包含空输入、带空格输入和多次提交。列表放在 Expanded 内，内容较多仍可滚动；退出界面时释放控制器。'
 ],'import "package:flutter/material.dart";\nvoid main() => runApp(const MaterialApp(home: StudyList()));\nclass StudyList extends StatefulWidget {\n  const StudyList({super.key});\n  @override\n  State<StudyList> createState() => _StudyListState();\n}\nclass _StudyListState extends State<StudyList> {\n  final form = GlobalKey<FormState>();\n  final input = TextEditingController();\n  final items = <String>[];\n  void add() {\n    if (!form.currentState!.validate()) return;\n    setState(() => items.add(input.text.trim()));\n    input.clear();\n  }\n  @override\n  void dispose() { input.dispose(); super.dispose(); }\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    appBar: AppBar(title: const Text("Study list")),\n    body: Padding(padding: const EdgeInsets.all(16), child: Form(key: form,\n      child: Column(children: [\n        TextFormField(controller: input, validator: (s) => (s ?? "").trim().isEmpty ? "Enter a title" : null),\n        TextButton(onPressed: add, child: const Text("Add")),\n        Expanded(child: ListView.builder(itemCount: items.length,\n          itemBuilder: (context, index) => ListTile(title: Text(items[index])))),\n      ]),\n    )),\n  );\n}','空输入显示 Enter a title；输入带空格的 read 后，清单仅显示 read。',
 [['validate','运行 Form 内所有字段的校验规则。'],['trim','去掉标题前后的空白字符。'],['dispose','界面移除时释放控制器。']],
 ['输入只有空格，点击 Add 后会怎样？','显示提示并且不添加记录','添加一条看不见的任务','清掉之前的所有任务','trim 后为空，不通过校验。'],
 ['将错误提示改成 Title required。','"Enter a title"','"Title required"','空输入提示 Title required，合法的 read 仍可加入。'],
 ['修复跳过空输入校验的问题。','if (!form.currentState!.validate()) return;','// 未检查输入'],
 ['将本课拆成一个测试文件，核对空输入提示，再填入 read 并核对列表项。','import "package:flutter_test/flutter_test.dart";\nimport "package:flutter/material.dart";\nimport "../lib/main.dart";\nvoid main() {\n  testWidgets("requires and adds a title", (tester) async {\n    await tester.pumpWidget(const MaterialApp(home: StudyList()));\n    await tester.tap(find.text("Add"));\n    await tester.pumpAndSettle();\n    expect(find.text("Enter a title"), findsOneWidget);\n    await tester.enterText(find.byType(TextFormField), " read ");\n    await tester.tap(find.text("Add"));\n    await tester.pumpAndSettle();\n    expect(find.widgetWithText(ListTile, "read"), findsOneWidget);\n  });\n}','保存为 test/study_list_test.dart 后运行 flutter test，断言通过。']],
};

export const deliveryProjects = Object.fromEntries(Object.entries(items).map(
 ([id, lesson]) => [id, [['综合实操 · 从输入到验收', [t(...lesson)]]]],
));
const docker = deliveryProjects.docker[0][1][0];
docker.sourceFile = 'compose.yaml';
docker.lab.steps = [
 '在专用目录保存 compose.yaml，使用一个未被占用的实验项目名，例如 study-volume-demo。运行 docker compose -p study-volume-demo up -d --wait --wait-timeout 30，然后用 docker compose -p study-volume-demo ps 查看健康状态。',
 '用 docker compose -p study-volume-demo exec -T web wget -qO- http://127.0.0.1:8080/ 确认读到 seed，再执行 docker compose -p study-volume-demo exec -T web sh -c "echo saved > /www/index.html"。',
 '用同一项目名执行 down，再次执行 up -d --wait --wait-timeout 30，重复 wget，确认读到 saved。等待超时可先用 ps 和 logs web 查看状态。实验结束执行 down；清理练习卷时才加 -v。',
];
docker.lab.verify = '记录首次请求返回 seed、重建后的请求返回 saved，以及两次启动后的健康状态。';
deliveryProjects.flutter[0][1][0].lab.steps[2] = '保留例题为 lib/main.dart，独立应用的代码保存为 test/study_list_test.dart；运行 flutter test test/study_list_test.dart。';
const shellReport = deliveryProjects.linux[0][1][0];
shellReport.lab.steps[1] = '把几条记录保存为 learning log.txt，再运行 bash lesson.sh "learning log.txt"；核对有空格的路径和每一组的统计值。';
shellReport.lab.verify = '正常记录按组汇总；空文件没有输出，缺失文件返回 2。另加一行负时长和一行 open 状态，确认统计值不变，并核对日志文件没有被修改。';
