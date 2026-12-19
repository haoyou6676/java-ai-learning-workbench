import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {programmingCourses, subjectsWithProjectDownloads} from '../dist/programming-courses.js';
import {lessons as javaLessons} from '../dist/curriculum.js';

const commands = {
 typescript: 'tsc --strict --noEmitOnError --target ES2020 --module commonjs --outDir out main.ts\nnode out/main.js',
 go: 'go run main.go',
 cpp: 'g++ -std=c++17 main.cpp -o study\n./study',
 csharp: '在一个新文件夹运行 dotnet new console。将本包的 Program.cs 覆盖该目录下的同名文件，再运行 dotnet run。',
 rust: 'rustc --edition=2021 main.rs -o study\n./study',
 html: '在浏览器中打开 index.html，沿首页链接分别进入课程正文与学习资料。完成后打开 checklist.html，逐项核对页面结构、链接与键盘操作。',
 css: '在浏览器中打开 index.html，分别用窄窗口和宽窗口观察结果，再用 Tab 核对焦点。',
 nodejs: 'node main.cjs',
 mongodb: '连接本机独立练习实例后执行 mongosh --file lesson.js。',
 redis: '连接专用 Redis 实例后，逐条执行 lesson.redis 中的命令。不要在已有业务实例运行教学键。',
 numpy: 'python -m pip install numpy\npython main.py',
 pandas: 'python -m pip install pandas\npython main.py',
 matplotlib: 'python -m pip install matplotlib\npython main.py',
 sklearn: 'python -m pip install scikit-learn\npython main.py',
 pytorch: '在独立的 Python 虚拟环境中按 PyTorch 官网说明安装 CPU 版，再运行 python main.py。',
 kotlin: 'kotlinc Main.kt -include-runtime -d lesson.jar\njava -jar lesson.jar',
 swift: 'swift Study.swift',
 dart: 'dart run main.dart',
 flutter: '运行 flutter create study_list_demo。将 lib/main.dart 和 test/study_list_test.dart 复制到生成项目的同名位置，再执行 flutter test test/study_list_test.dart。',
 git: 'bash lesson.sh',
 linux: 'bash lesson.sh',
 docker: '按下文实验步骤操作。请在专用练习目录和自己的 Docker 环境中运行。',
 algorithms: 'python main.py',
 'software-testing': 'python main.py',
 'ai-foundations': '在解压目录运行 python main.py，也可用 python main.py 社团 停车 测试自己的查询。',
 'ai-software': '阅读 sources.txt，打开 prompt.txt，把样例和提示词贴进自己能使用的工具，或离线核对并填写 verification.md。',
 'wps-office': '在 WPS 文字、表格和演示中使用原始资料。按 steps.txt 操作，再重新打开 PPTX 与 PDF，核对数字和版式。',
 'jianying-video': '在剪映专业版新建草稿，按 storyboard.csv 拍摄或准备自己的素材。captions.srt 可用于练习字幕导入和检查，须按实际口播校对时间。',
};
const entries = {};
for (const course of programmingCourses.filter(course => subjectsWithProjectDownloads.has(course.id))) {
 const lesson = course.lessons.find(lesson => lesson.starterUrl === '/' + course.id + '-course-project.zip');
 assert.ok(lesson, course.id + ' project download lesson');
 const sourceName = ({csharp:'Program.cs', flutter:'lib/main.dart'})[course.id] || lesson.sourceFile || course.file;
 const readme = [
  '# ' + course.name + ' · ' + lesson.title,
  lesson.objective,
  course.practiceMode === 'software' ? '## 操作准备' : course.practiceMode === 'prompt' ? '## 试用提示词' : '## 运行示例',
  commands[course.id],
  ['cpp','rust'].includes(course.id) ? '在 Windows 的 PowerShell 中运行 .\\study.exe。' : '',
  ['numpy','pandas','matplotlib','sklearn'].includes(course.id) ? '请先进入自己的 Python 虚拟环境，再安装库。' : '',
  course.practiceMode ? '## 核对目标' : '## 预期结果',
  '~~~text\n' + lesson.expectedOutput.trimEnd() + '\n~~~',
  '## 本地验收',
  ...lesson.lab.steps.map((step,index)=>(index+1)+'. '+step),
  lesson.lab.verify,
  '## 独立练习',
  lesson.writing.description,
  '[本章对读](' + lesson.textbook.url + ')',
 ].filter(Boolean).join('\n\n') + '\n';
 const files = { 'README.md':readme, [sourceName]:lesson.example, ...(Object.fromEntries(lesson.supportFiles || [])) };
 if (course.id === 'html') {
  files['checklist.html'] = files['index.html'];
  files['index.html'] = course.lessons.find(lesson => lesson.id === 'html-57').example;
  files['lessons/html.html'] = course.lessons.find(lesson => lesson.id === 'html-12').example;
  files['materials/index.html'] = '<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>学习资料</title></head><body><main><h1>学习资料</h1><ul><li><a href="../lessons/html.html">课程正文与练习</a></li><li><a href="../checklist.html">结课验收表</a></li></ul><a href="../index.html">返回首页</a></main></body></html>\n';
 }
 if (course.id === 'css') files['index.html'] = '<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>CSS 综合练习</title><link rel="stylesheet" href="style.css"></head><body>\n' + lesson.previewHtml + '\n</body></html>';
 if (course.id === 'flutter') files['test/study_list_test.dart'] = lesson.writing.answer;
 assert.equal(lesson.starterUrl, '/' + course.id + '-course-project.zip');
 for (const [name, content] of Object.entries(files)) {
  assert.match(name, /^(?:[a-z]+\/)?[\w.-]+$/);
  assert.ok(content?.trim(), course.id + ' ' + name);
 }
 entries['dist' + lesson.starterUrl] = files;
}
assert.equal(Object.keys(entries).length, subjectsWithProjectDownloads.size);
const result = spawnSync(process.env.PROGRAMMING_TEST_PYTHON || (process.platform === 'win32' ? 'py' : 'python3'), ['-X','utf8','-c',String.raw
`
import json, sys, zipfile
writing = "--write" in sys.argv
for path, files in json.load(sys.stdin).items():
    if writing:
        with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as archive:
            for name, text in files.items():
                item = zipfile.ZipInfo(name)
                archive.writestr(item, text.encode("utf-8"), compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(path) as archive:
        assert sorted(archive.namelist()) == sorted(files), path
        for name, text in files.items():
            assert archive.read(name).decode("utf-8") == text, (path, name)
`, ...process.argv.slice(2)], {input:JSON.stringify(entries), encoding:'utf8'});
assert.equal(result.status, 0, result.stderr || result.error?.message);
const allCourses = [{id:'java', lessons:javaLessons}, ...programmingCourses];
for (const course of allCourses) {
 const archives = [course.starterUrl, ...course.lessons.map(lesson => lesson.starterUrl)].filter(Boolean);
 assert.ok(archives.length, course.id + ' needs a project download');
 for (const archive of new Set(archives)) assert.ok(existsSync('dist' + archive), archive);
}
console.log(Object.keys(entries).length + ' new archives verified. All ' + allCourses.length + ' courses have a project download.');
