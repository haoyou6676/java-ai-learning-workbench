import {textbookTopic as t} from './course-authoring.js';

export const deliveryAdvanced = {
 kotlin: [['汇总时保留业务顺序', [t(
  ['Kotlin · Collection transformations','https://kotlinlang.org/docs/collection-transformations.html'],
  '将一组记录转成能按编号查找的表','使用 associateBy 建立索引，明确重复编号时保留哪一项。',[
   '列表适合按顺序遍历，Map 则适合直接按编号查找。associateBy 可从每条记录中提取编号作为键。',
   '两项用同一个键时，后出现的一项覆盖前项。例题明确采用最新一项，并核对缺失编号返回 null。',
   '最后一项获胜只是这里的约定。要求重复就报错时，应在写入前查重，不能保持默认覆盖。'
  ],'data class Entry(val id: Int, val title: String)\nfun main() {\n    val rows = listOf(Entry(1,"draft"), Entry(2,"read"), Entry(1,"review"))\n    val byId = rows.associateBy { it.id }\n    println(byId.size)\n    println(byId[1]?.title ?: "missing")\n    println(byId[3]?.title ?: "missing")\n}','2\nreview\nmissing',
  [['associateBy','为每条记录选一个键并创建 Map。'],['覆盖','同一键只保存最后一次写入。'],['?.','值存在时才访问其属性。']],
  ['编号 1 有两项，结果取哪项？','最后一项 review','第一项 draft','两项自动合并','这个 API 遇到相同键时保留最后一项。'],
  ['把最后一项改为 ready。','Entry(1,"review")','Entry(1,"ready")','2\nready\nmissing'],
  ['修复擅自对编号加 10 导致原编号无法查询的问题。','associateBy { it.id }','associateBy { it.id + 10 }'],
  ['将同编号的价格保留最后一次，打印编号 3 对应的 7。','data class Offer(val id: Int, val price: Int)\nfun main() { println(listOf(Offer(3,4), Offer(3,7)).associateBy { it.id }[3]?.price) }','7'],
 )]]],
 dart: [['流的逐项转换', [t(
  ['Dart · Using streams','https://dart.dev/libraries/async/using-streams'],
  '在流里边接收一项边转换一项','用 where 和 map 表达一条连续的数据处理规则。',[
   '列表通常已经在手里，流的值可以陆续到达。可以先给流定义转换，再使用 await for 逐项接收。',
   '本例过滤掉负数，再把分钟转成秒。where 选择保留哪些值，map 为保留的每一项生成对应新值。',
   '订阅结束和收集到零项也是不同的事情。需要展示最终结果时，等待整个流结束后再打印汇总。'
  ],'Future<void> main() async {\n  final minutes = Stream.fromIterable([2, -1, 4]);\n  final seconds = minutes.where((value) => value >= 0).map((value) => value * 60);\n  await for (final value in seconds) {\n    print(value);\n  }\n  print("done");\n}','120\n240\ndone',
  [['Stream','按时间交付多个值。'],['where','只传递符合条件的项。'],['await for','等待并遍历流中产生的数据。']],
  ['where 会把负数转换成 0 吗？','不会，会跳过它','会，所有布尔过滤都变成零','会，除非先调用 map','选择与变换是不同操作。'],
  ['添加有效时长 1 分钟。','[2, -1, 4]','[2, -1, 4, 1]','120\n240\n60\ndone'],
  ['修复把负数也继续发送的问题。','.where((value) => value >= 0)',''],
  ['逐项读取 1、2、3，放大偶数得到 20，再输出 finished。','Future<void> main() async {\n  final data = Stream.fromIterable([1,2,3]).where((n) => n.isEven).map((n) => n * 10);\n  await for (final value in data) { print(value); }\n  print("finished");\n}','20\nfinished'],
 )]]],
 flutter: [['本地偏好与重新启动', [t(
  ['Flutter · Store key-value data','https://docs.flutter.dev/cookbook/persistence/key-value'],
  '重启后恢复用户选择的界面设置','用本地键值偏好保存开关，并验证正常和失败状态。',[
   '界面上的开关只改内存时，重启后会丢失。对无需保存复杂关系的小设置，可以利用平台提供的本地偏好。',
   '例题先读取保存的开关值，默认值只有一个。用户更改后等待写入完成，再更新显示。保存期间暂时禁用开关。',
   '偏好适合简单状态，不适合保存重要业务记录。读取失败时保持开关禁用，请先重试读取，避免用默认值覆盖原设置。写入失败会保留界面上原来的值。'
  ],'import "package:flutter/material.dart";\nimport "package:shared_preferences/shared_preferences.dart";\nvoid main() => runApp(const MaterialApp(home: Settings()));\nclass Settings extends StatefulWidget {\n  const Settings({super.key});\n  @override State<Settings> createState() => _SettingsState();\n}\nclass _SettingsState extends State<Settings> {\n  final prefs = SharedPreferencesAsync();\n  bool enabled = false, busy = true, loaded = false;\n  String? problem;\n  @override void initState() { super.initState(); load(); }\n  Future<void> load() async {\n    setState(() { busy = true; problem = null; });\n    try {\n      enabled = await prefs.getBool("studyCompact") ?? false;\n      loaded = true;\n    } catch (_) { problem = "Could not read preference"; }\n    if (mounted) setState(() => busy = false);\n  }\n  Future<void> save(bool value) async {\n    setState(() { busy = true; problem = null; });\n    try {\n      await prefs.setBool("studyCompact", value);\n      enabled = value;\n    } catch (_) { problem = "Could not save preference"; }\n    if (mounted) setState(() => busy = false);\n  }\n  @override Widget build(BuildContext context) => Scaffold(body: Column(children: [\n    SwitchListTile(title: const Text("Compact view"), value: enabled, onChanged: busy || !loaded ? null : save),\n    if (problem != null) Text(problem!),\n    if (!loaded && !busy) TextButton(onPressed: load, child: const Text("Retry")),\n  ]));\n}','开启 Compact view 后完整停止并重启，开关仍然开启。',
  [['SharedPreferencesAsync','处理跨启动读取的小型偏好。'],['getBool','按键读回布尔值。'],['setBool','将新的布尔值写入同一键。']],
  ['应该怎样确认确实保存成功？','完整停止并重启后读到原来设置','只看本次开关颜色变化','关闭页面马上重新打开就算完整重启','应验证离开内存后还能读回。'],
  ['将初始默认值改成 true，清空测试应用数据后核对。','?? false','?? true','全新安装时默认开启，保存后仍按持久值启动。'],
  ['修复读写使用不同键，导致重启无法恢复的问题。','setBool("studyCompact"','setBool("compact"'],
  ['让同一程序使用 studyTimer 偏好，为计时提示保存一个单独的开关。','import "package:shared_preferences/shared_preferences.dart";\nFuture<void> setTimerHint(bool enabled) async {\n  await SharedPreferencesAsync().setBool("studyTimer", enabled);\n}\nFuture<bool> readTimerHint() async {\n  return await SharedPreferencesAsync().getBool("studyTimer") ?? true;\n}','把函数接入练习界面，用完整重启核对计时设置。'],
 )]]],
 git: [['可交付的版本与工作树', [t(
  ['Git · git reflog','https://git-scm.com/docs/git-reflog'],
  '从本地记录找回刚才离开的提交','用 reflog 找到刚才的位置，并从那里创建新分支。',[
   '切换分支后，临时提交可能不在当前分支的 log 里。本地引用日志记录了你的 HEAD 和分支最近指向过哪些提交。',
   '本例在分离 HEAD 模式下提交一个便笺，再切换回 main。HEAD@{1} 表示切换之前的位置，从那里建 recovery 分支即可取回便笺。',
   '引用日志保存在本地，也会过期。长期暴露给协作者的版本应靠共享分支与标签保留。本练习只创建临时仓库。'
  ],'set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\ngit config core.logAllRefUpdates true\ngit commit --allow-empty -qm start\ngit switch --detach -q\nprintf "notes\\n" > study.txt\ngit add study.txt\ngit commit -qm draft\ngit switch -q main\ngit branch recovery "HEAD@{1}"\ngit show recovery:study.txt','notes',
  [['reflog','记录本地引用以前的位置。'],['HEAD@{1}','读取 HEAD 的前一个日志位置。'],['git branch','保留找到的提交，使其成为可访问的分支。']],
  ['拿到提交编号后想长期保存它，应该做什么？','为它创建分支或标签','只关闭终端','删除引用日志','分支或标签可以继续引用该提交。'],
  ['把便笺内容改为 keep。','"notes\\n"','"keep\\n"','keep'],
  ['修复错误地从当前 main 建恢复分支的问题。','"HEAD@{1}"','HEAD'],
  ['在独立临时仓库切换分支后，验证 HEAD@{1} 可读取首条提交说明。','set -eu\ncd "$(mktemp -d)"\ngit init -qb main\ngit config user.name Student\ngit config user.email learner@example.invalid\ngit config commit.gpgsign false\ngit config core.logAllRefUpdates true\ngit commit --allow-empty -qm start\ngit switch -qc topic\ngit show -s --format=%s "HEAD@{1}"','start'],
 )]]],
 linux: [['失败后保留原文件', [t(
  ['GNU Coreutils · mv','https://www.gnu.org/software/coreutils/manual/html_node/mv-invocation.html'],
  '先写临时文件，验证后再替换报告','让读取者在检查通过前继续看到旧内容。',[
   '直接在旧报告上写会先截空文件。若后续解析或写入失败，之前的完整版本也可能丢失。',
   '先在同一目录写一份临时文件，检查非空且格式正常后再用 mv 替换。示例分别展示替换前与替换后的内容。',
   '同一文件系统的重命名适合完整替换。涉及断电或多进程并发的数据，还需要更严格的持久化和并发设计。'
  ],'set -eu\ndir=$(mktemp -d)\nreport="$dir/report.txt"\nnext="$dir/pending.txt"\ntrap \'rm -f -- "$report" "$next"; rmdir -- "$dir"\' EXIT\nprintf "old\\n" > "$report"\nprintf "new\\n" > "$next"\ncat "$report"\ntest -s "$next"\nmv -- "$next" "$report"\ncat "$report"','old\nnew',
  [['-s','检查文件存在并且非空。'],['mv','通过移动新文件替换旧结果。'],['同一目录','让临时文件与目标位于同一文件系统。']],
  ['新内容没有通过检查，应该继续替换吗？','不替换，让读者继续看到旧报告','应该，空文件就代表没有待办','应先删除已有报告','未验证的输出不应覆盖已有成果。'],
  ['把新报告文字改成 ready。','"new\\n"','"ready\\n"','old\nready'],
  ['修复在确认新结果之前就替换的问题。','cat "$report"\ntest -s "$next"\nmv -- "$next" "$report"','mv -- "$next" "$report"\ncat "$report"'],
  ['模拟空输出，确认拒绝替换后仍能读到原值。','set -eu\ndir=$(mktemp -d)\nold="$dir/report"\nnext="$dir/pending"\ntrap \'rm -f -- "$old" "$next"; rmdir -- "$dir"\' EXIT\nprintf "saved\\n" > "$old"\n: > "$next"\nif [ -s "$next" ]; then mv -- "$next" "$old"; fi\ncat "$old"','saved'],
 )]]],
 docker: [['本机文件与容器文件', [t(
  ['Docker · Bind mounts','https://docs.docker.com/engine/storage/bind-mounts/'],
  '把教学配置只读挂载到容器','从专用目录提供文件，核对它不会被容器误修改。',[
   '绑定挂载会把本机已有路径映射到容器内。适合一个练习配置由本机维护，容器只需要读取的情况。',
   '例题将临时文件挂载到容器的 /lesson.conf。readonly 让容器只能读，尝试覆盖文件时应失败。',
   '只挂载练习所需的文件。挂载会将容器原目标路径的旧内容遮住，因此要使用明确的容器路径。'
  ],'set -eu\ndir=$(mktemp -d)\ncase "$(uname -s)" in MINGW*|MSYS*) dir=$(cygpath -am "$dir"); export MSYS2_ARG_CONV_EXCL="*";; esac\nconfig="$dir/study.conf"\ntrap \'rm -f -- "$config"; rmdir -- "$dir"\' EXIT\nprintf "theme=night\\n" > "$config"\ndocker run --rm --mount "type=bind,source=$config,target=/lesson.conf,readonly" busybox:1.36.1 sh -c \'cat /lesson.conf; if (echo replaced > /lesson.conf) 2>/dev/null; then echo changed; else echo readonly; fi\'\ncat "$config"','theme=night\nreadonly\ntheme=night',
  [['type=bind','绑定本机文件或目录。'],['source','选择本机要提供的路径。'],['readonly','让挂载目标只能读。']],
  ['挂载目录能够直接修改本机文件吗？','默认可写时可能，readonly 可阻止','任何挂载都只能读','容器和本机总会各自创建一份副本','绑定挂载关联的是实际文件。'],
  ['把配置内容换成 theme=day。','theme=night','theme=day','theme=day\nreadonly\ntheme=day'],
  ['修复误删只读选项的问题。','target=/lesson.conf,readonly','target=/lesson.conf'],
  ['从独立练习目录只读挂载一份标题，读取时看到 read。','set -eu\ndir=$(mktemp -d)\ncase "$(uname -s)" in MINGW*|MSYS*) dir=$(cygpath -am "$dir"); export MSYS2_ARG_CONV_EXCL="*";; esac\nfile="$dir/title"\ntrap \'rm -f -- "$file"; rmdir -- "$dir"\' EXIT\nprintf "read\\n" > "$file"\ndocker run --rm --mount "type=bind,source=$file,target=/title,readonly" busybox:1.36.1 cat /title','read'],
 )]]],
 'software-testing': [['用依赖失败检查恢复流程', [t(
  ['Python · Mock.side_effect','https://docs.python.org/3/library/unittest.mock.html#unittest.mock.Mock.side_effect'],
  '证明暂时失败只会触发一次重试','用替身依次给出异常与成功，另测连续失败。',[
   '重试规则不仅要知道最终返回什么，还要知道执行了几次。可以给替身预先安排依次发生的两种结果。',
   '例题只捕获 TimeoutError。第一次超时则再调一次，第二次仍超时就把错误交给调用方。通过 call_count 验证两种路径都没有无限发请求。',
   '有副作用的操作需要先确认能否安全重试。本课读取的是独立替身，用例不调用真实网络服务。'
  ],'from unittest.mock import Mock\n\ndef fetch_once_again(read):\n    try:\n        return read()\n    except TimeoutError:\n        return read()\n\nread = Mock(side_effect=[TimeoutError("short delay"), "ready"])\nprint(fetch_once_again(read), read.call_count)\nread = Mock(side_effect=[TimeoutError("first"), TimeoutError("second")])\ntry:\n    fetch_once_again(read)\nexcept TimeoutError:\n    print("failed", read.call_count)','ready 2\nfailed 2',
  [['side_effect','为替身指定每次调用的表现。'],['call_count','记录替身被调用多少次。'],['有限重试','写清最多还允许尝试几次。']],
  ['连续两次超时后预期是什么？','结束重试并报告失败','一直循环直到成功','把失败当作成功值','例题只允许额外执行一次。'],
  ['把成功结果换成 found。','"ready"]','"found"]','found 2\nfailed 2'],
  ['修复第二次超时被偷偷改成成功的问题。','except TimeoutError:\n        return read()','except TimeoutError:\n        try:\n            return read()\n        except TimeoutError:\n            return "ready"'],
  ['构造第一次就成功的替身，验证只调用一次。','from unittest.mock import Mock\n\ndef get(read):\n    try: return read()\n    except TimeoutError: return read()\n\nread = Mock(return_value="ok")\nprint(get(read), read.call_count)','ok 1'],
 )]]],
};

const prefs = deliveryAdvanced.flutter[0][1][0];
prefs.sourceFile = 'main.dart';
prefs.lab.steps = [
 '运行 flutter create prefs_demo，进入项目执行 flutter pub add shared_preferences，将示例保存为 lib/main.dart。',
 '运行应用，打开 Compact view，完整停止应用并重新启动，检查开关是否恢复。',
 '在同一个练习工程中按新需求接入独立的计时提示开关，再重复启动和恢复测试。',
];
