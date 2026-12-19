import {journey,mainFile} from './java-journey.js';
import {archive} from './project-archive.js';
const asFile = (step,code) => step.fragment ? mainFile(code) : code;
export function keepsake(lessons,courses) {
  return archive(lessons,courses,{journey,fileName:'Main.java',asFile,guide,name:'Java 学习待办'});
}
function guide(lessons,last) {
  const session = last >= lessons.findIndex(l=>l.id==='J25-8');
  return `根目录是第 ${last+1} 课的通过版，非未验证的编辑内容。前五课补上网页灰色外框。\n解压后在根目录打开终端，使用 JDK 21 或更高版本：
  javac -encoding UTF-8 Main.java
  java Main
${session ? `输入 help 查看命令。退出用 quit。想保留数据？改用：
  java Main tasks.txt
第一次使用请选一个不存在的新文件。试着逐行输入：
  add 20 阅读
  plan 1
  done 1
  quit
再次执行 java Main tasks.txt，输入 all 检查状态。不要同时打开两个进程操作同一份清单。

想把自己的代码打成单个 JAR？在解压后的新目录执行：
  javac -encoding UTF-8 --release 21 -d classes Main.java
  jar --create --file Study.jar --main-class Main -C classes .
  java -jar Study.jar tasks.txt
运行需要 Java 21 或更新版本。tasks.txt 是单独的个人存档，不在 JAR 里。
在 Windows 命令提示符中，若中文显示异常，请先运行 chcp 65001。` : '需要输入时，逐行输入 input.txt 里的内容。'}

重放本版检测：在 Windows 命令提示符、macOS 或 Linux 终端运行 java Main < input.txt，对照 expected.txt。
versions 下是每课最后一次通过的源码与样例。一次只在一个目录中编译，不要一起编译不同版本的 Main.java。`;
}
