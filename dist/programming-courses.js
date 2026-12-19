// Platform-authored lessons. Runoob informs subject grouping only; no imported articles or examples.
import { pythonCore } from './course-python-core.js';
import pythonTeaching from './python-teaching.js';
import cTeaching from './c-teaching.js';
import javascriptTeaching from './javascript-teaching.js';
import {sqlGroups,sqlStages} from './sql-outline.js';
import sqlTeaching from './sql-teaching.js';
import {tsGroups,tsStages} from './typescript-outline.js';
import typescriptTeaching from './typescript-teaching.js';
import {goGroups,goStages} from './go-outline.js';
import goTeaching from './go-teaching.js';
import {cppGroups,cppStages} from './cpp-outline.js';
import cppTeaching from './cpp-teaching.js';
import {csharpGroups,csharpStages} from './csharp-outline.js';
import csharpTeaching from './csharp-teaching.js';
import {rustGroups,rustStages} from './rust-outline.js';
import rustTeaching from './rust-teaching.js';
import htmlTeaching from './html-teaching.js';
import cssTeaching from './css-teaching.js';
import nodejsTeaching from './nodejs-teaching.js';
import reactTeaching from './react-teaching.js';
import vueTeaching from './vue-teaching.js';
import { cCore } from './course-c-core.js';
import { javascriptCore } from './course-javascript-core.js';
import { sqlCore } from './course-sql-core.js';
import { typescriptCore } from './course-typescript-core.js';
import { goCore } from './course-go-core.js';
import { depthLessons, depthNotes } from './programming-depth.js';
import { cppDefinition as cppBase } from './course-cpp.js';
import { csharpDefinition as csharpBase } from './course-csharp.js';
import { rustDefinition as rustBase } from './course-rust.js';
import {extendSubject} from './course-authoring.js';
import {languageFollowups} from './course-language-followups.js';
import {languageCoreAdditions} from './course-language-core-additions.js';
import {languageProjects} from './course-language-projects.js';
import {languagePractice} from './course-language-practice.js';
import {languageCore} from './course-core-language.js';
import { libraryDefinitions } from './course-library.js';
import { chapterReading, chapterTeachingNote } from './programming-textbooks.js';
import { completeCourseRoutes } from './course-completion-routes.js';
import programmingTheory from './programming-theory.js';
import { transferCases } from './programming-transfer-cases.js';
const [cppOriginal,csharpOriginal,rustOriginal] = [cppBase,csharpBase,rustBase].map(definition =>
 extendSubject(definition, [...languageFollowups[definition[0]], ...languageCoreAdditions[definition[0]], ...languageProjects[definition[0]], ...languagePractice[definition[0]], ...languageCore[definition[0]]]));
export const rustDefinition = [...rustOriginal.slice(0,6),rustGroups(rustOriginal[6]),
  {...rustOriginal[7],stages:rustStages,projectLessonId:'rust-23'}];
export const csharpDefinition = [...csharpOriginal.slice(0,6),csharpGroups(csharpOriginal[6]),
  {...csharpOriginal[7],stages:csharpStages,projectLessonId:'csharp-22'}];
export const cppDefinition = [...cppOriginal.slice(0,6),cppGroups(cppOriginal[6]),
  {...cppOriginal[7],stages:cppStages,projectLessonId:'cpp-24'}];
const c = (body, helpers = '') => '#include <stdio.h>\n' + helpers + '\nint main(void) {\n' + body + '\n    return 0;\n}\n';
const teachingBySubject = {python:pythonTeaching, c:cTeaching, javascript:javascriptTeaching, sql:sqlTeaching, typescript:typescriptTeaching, go:goTeaching, cpp:cppTeaching, csharp:csharpTeaching, rust:rustTeaching, html:htmlTeaching, css:cssTeaching, nodejs:nodejsTeaching, react:reactTeaching, vue:vueTeaching};
export const subjectsWithProjectDownloads = new Set([
  'typescript', 'go', 'cpp', 'csharp', 'rust', 'html', 'css', 'nodejs', 'mongodb', 'redis',
  'numpy', 'pandas', 'matplotlib', 'sklearn', 'pytorch', 'kotlin', 'swift', 'dart', 'flutter',
  'git', 'linux', 'docker', 'algorithms', 'software-testing', 'ai-foundations', 'ai-software', 'wps-office', 'jianying-video',
]);
function course(id, name, description, file, setup, sources, groups, options = {}) {
  const projectIndex = groups.findIndex(([title]) => title === '综合实操 · 从输入到验收');
  const downloadIndex = projectIndex === -1 ? groups.length - 1 : projectIndex;
  const task = (item, label, lesson) => ({
    title: label, description: item[0], starter: item[1], answer: item[2], target: item[3], stdin: item[4] || '',
    hints: options.practiceMode === 'worksheet' ? [
      item[1] ? '把题目里的做法与案例对照，找出最先需要核实的一步。' : '先从题目中圈出已给的材料，再写一句你要交付什么。',
      '写下你的第一步判断，并指出题目中的哪条信息支持它。',
      item[2].trim() === item[3].trim()
        ? '用修正后的做法推演一次，写下你预期会看到的结果。需要时再查看参考改法。'
        : '展开本题的“作答后核对验收条件”，逐项检查你的结果，补上还缺的证据。',
    ] : [item[0], lesson.tip, '对照示例中的 ' + (lesson.requirementLabel || lesson.keyword) + '，保留处理过程，再调整题目指定的值。'],
    requirements: ['local','browser'].includes(options.runtime) ? [] : (id === 'python' && (item[6] || lesson.requiredTokens) || [lesson.keyword]).map(token => ({
        any: [token], message: '请实际使用本课的 ' + (lesson.requirementLabel || token) + ' 完成任务。'
      })),
    explanation: options.practiceMode === 'worksheet' ? item[3].trim() : (id === 'python' && item[5]) || lesson.tip, scaffoldNote: options.practiceMode === 'worksheet' ? '写下你的做法、结果和核对依据。' : options.practiceMode === 'software' ? '按新要求完成作品，在这里写下你的操作步骤。' : options.practiceMode === 'prompt' ? '换一个情境，自己写出完整提示词。用实际结果或手工整理的草稿核对要求。' : '换一个情境，自己组织全部代码。需要帮助时可以看提示，记录会区分独立完成与提示后完成。'
  });
  let lessonNumber = 0;
  const chapters = groups.map(([title, items], i) => ({ number: i + 1, stage: Math.floor(i / 3) + 1, title,
    lessons: items.flatMap(lesson => {
      const original = { ...lesson, id: lesson.id || id + '-' + (lessonNumber + 1) };
      lessonNumber++;
      original.paragraphs = [...lesson.paragraphs, ...(depthNotes[original.id] || [])];
      const focused = ['sql','typescript','go'].includes(id) ? [] : depthLessons[original.id] || [];
      return [...focused.filter(item => item.before), original, ...focused.filter(item => !item.before)];
    }).map((lesson, index) => {
      const teaching = teachingBySubject[id]?.[lesson.id];
      const notes = new Map(teaching?.notes);
      const guidedSource = teaching ? lesson.example.split('\n').map((line, index) => {
        const note = notes.get(index + 1);
        return note ? line.match(/^\s*/)[0] + (['html','vue'].includes(id) ? '<!-- ' + note + ' -->' : id === 'css' ? '/* ' + note + ' */' : (id === 'python' ? '# ' : id === 'sql' ? '-- ' : '// ') + note) + '\n' + line : line;
      }).join('\n') : lesson.example;
      const textbook = lesson.textbook || chapterReading(id, i + 1);
      const paragraphs = teaching?.paragraphs || lesson.paragraphs;
      const [question, choices, answer, explanation] = lesson.quiz;
      const openingTheory = i === 0 && index === 0 ? programmingTheory[id] : undefined;
      const transfer = transferCases[lesson.id];
      const [rule, transferPrompt, correct, distractor, transferReason] = transfer || [];
      const transferAnswer = (i + index) % 2;
      const feedback = rule && !explanation.includes(rule) && explanation.length < 45
        ? explanation + ' ' + rule : explanation;
      const theoryChecks = !options.practiceMode ? [
        ...(transfer ? [['迁移自测', transferPrompt, transferAnswer ? [distractor, correct] : [correct, distractor], transferAnswer, transferReason]] : []),
        ['原理自测', question, choices, answer, feedback],
        ...(openingTheory ? [openingTheory[1]] : []),
      ] : undefined;
      const theoryParagraphs = [...paragraphs, ...(openingTheory ? [openingTheory[0]] : [])];
      if (rule && !theoryParagraphs.includes(rule)) theoryParagraphs.push(rule);
      return {
      ...lesson, chapter: i + 1, stage: Math.floor(i / 3) + 1, chapterTitle: title,
      paragraphs: theoryParagraphs, compact: !!teaching,
      ...(id === 'python' ? { extendedReading: lesson.paragraphs, workedExplanation: lesson.exampleFocus, transferRule: rule } : {}),
      subtitle: lesson.objective, duration: lesson.duration || '约 15–25 分钟', tag: title, workshop: true,
      terms: lesson.tokens, sources: lesson.sources || sources, textbook, takeaway: lesson.objective,
      knowledgeFirst: true, solvedExample: lesson.objective,
      readingNote: index === 0 ? chapterTeachingNote(id, i + 1) : undefined,
      exampleAnnotations: teaching?.notes || lesson.annotations,
      starterUrl: lesson.starterUrl || (subjectsWithProjectDownloads.has(id) &&
        (options.projectLessonId ? lesson.id === options.projectLessonId : i === downloadIndex && index === items.length - 1) ? '/' + id + '-course-project.zip' : undefined),
      exampleNote: lesson.tip, teachingExample: lesson.example,
      exampleFocus: teaching ? undefined : lesson.exampleFocus || lesson.paragraphs.find(text => /^(?:本例|本课先|示例|下面|这段代码|这次示例)|^[^。！？]{1,45}。本例/.test(text)) || lesson.tip,
      guidedExample: true, guidedSource,
      quiz: { question, choices, answer, explanation: feedback }, theoryChecks,
      practice: task(lesson.practice, '练一下 · 修改示例', lesson),
      checks: [task(lesson.check, '自己改 · 找出问题', lesson)],
      writing: task([lesson.write[0], '', lesson.write[1], lesson.write[2], lesson.write[3], lesson.write[4]], '独立应用 · 换个情境', lesson),
      lab: lesson.lab || { title: '在自己的电脑巩固本课', steps: [setup, '运行本课示例，对照结果；修改一项数据，再解释输出为什么改变。', '独立完成迁移题，保留代码和运行结果。'], verify: lesson.tip }
    };})
  }));
  return { id, name, description, file, setup, sources, stages: (options.practiceMode === 'worksheet' ? ['基础与方法', '应用与验收', '综合进阶'] : ['零基础入门', '核心语言能力', '常用工具与数据', '工程起步与综合实践', '进阶专题', '质量验证']).slice(0, Math.ceil(chapters.length / 3)), chapters, lessons: chapters.flatMap(ch => ch.lessons), completionRoute: completeCourseRoutes[id], ...options };
}

const python = course('python', 'Python', '从生活中的计算、清单和记录入手，写出第一个小工具。', 'main.py',
  '本课按 Python 3.12 编写。将代码保存为 UTF-8 编码的 main.py，在文件所在目录执行 python main.py；Windows 也可以用 py -3.12 main.py。',
  [{ title: 'Python 官方教程', url: 'https://docs.python.org/zh-cn/3.12/tutorial/' }], [
  ['让程序处理数据', [
    { title: '第一句输出', objective: '让程序显示一句问候，并分清代码与输出。', keyword: 'print',
      paragraphs: ['像让同学把一句话念出来一样，print 会把括号里的内容显示到结果区。引号标出文字的范围，它们自己不会被打印。', '一行写一个 print，程序从上往下执行。Python 不要求每行末尾加分号；标点要用英文，问候语里的中文可以保留。', '先预测两行代码会按什么顺序输出，再运行。把问候换成自己的话，观察哪些字符变了，哪些只是命令。'],
      example: 'print("早上好，阿宁")\nprint("今天学一点 Python")', expectedOutput: '早上好，阿宁\n今天学一点 Python\n',
      exampleFocus: '这里有两次 print，先显示问候，再显示学习内容。每次输出后换一行，引号留在代码里。',
      tokens: [['print', '把括号中的数据输出到结果区，默认在末尾换行。'], ['"文字"', '英文引号圈定字符串，内容可以包含中文。'], ['()', '括号把本次要交给 print 的内容包起来。']],
      quiz: ['print("星图") 会显示什么？', ['星图', 'print', '带引号的 "星图"'], 0, '引号说明这里是文字，输出只有里面的星图。'],
      tip: '先检查引号是否成对，再检查输出的文字和标点。每个 print 默认占一行。',
      practice: ['把问候对象改为小林。', 'print("你好，阿宁")', 'print("你好，小林")', '你好，小林\n'],
      check: ['修复变量未定义的问题，这里要输出文字“准备好了”。', 'print(准备好了)', 'print("准备好了")', '准备好了\n'],
      write: ['给读书活动写两行欢迎语，第一行“欢迎来到读书角”，第二行“一起开始吧”。', 'print("欢迎来到读书角")\nprint("一起开始吧")', '欢迎来到读书角\n一起开始吧\n'] },
    { title: '变量与日常计算', objective: '用变量保存单价和数量，再计算总价。', keyword: 'price',
      paragraphs: ['变量像贴了标签的小盒子。price = 6 表示把数字 6 交给 price 保存；后面写 price 就是取出这个数字。', '等号是赋值，不是在做数学判断。计算总价时先用 * 做乘法，再把结果交给 total。print(total) 输出数字，print("total") 输出这几个字母。', '整数用来计数，小数可以表示近似测量；金额在正式系统中还需要处理精度。这里先用整数元理解变量与运算，不把浮点数当作精确财务算法。'],
      example: 'price = 6\ncount = 3\ntotal = price * count\nprint(total)', expectedOutput: '18\n',
      exampleFocus: '第三行先读取单价 6 和数量 3，算出 18，再保存到 total。最后一行只负责显示 18。',
      tokens: [['price = 6', '把整数 6 保存在名为 price 的变量中。'], ['*', '将两边的数相乘，乘法先于加法计算。'], ['total', '保存本次计算的总价，变量名可以自己起。']],
      quiz: ['price=6，count=3，price * count 是多少？', ['9', '18', '63'], 1, '* 表示相乘，6 乘 3 得到 18。'],
      tip: '先保存单价和数量，再计算。变量名不用引号，文字才需要引号。',
      practice: ['单价仍为 6 元，改成购买 5 本。', 'price = 6\ncount = 3\nprint(price * count)', 'price = 6\ncount = 5\nprint(price * count)', '30\n'],
      check: ['买 4 支、每支 8 元。修复把乘法写成加法的问题。', 'price = 8\ncount = 4\nprint(price + count)', 'price = 8\ncount = 4\nprint(price * count)', '32\n'],
      write: ['写出 price 和 count，计算 7 张每张 3 元的明信片总价。', 'price = 3\ncount = 7\nprint(price * count)', '21\n'] },
    { title: '字符串和下标', objective: '从一段文字中取出需要的字符。', keyword: 'title',
      paragraphs: ['字符串可以看成一排有顺序的字符。计算机从 0 开始编号，所以 title[0] 取第一个字符，title[1] 取第二个字符。', 'len(title) 统计这段字符串的长度。Python 的普通字符串按 Unicode 码点处理，常见汉字通常可以按一个字符理解，复杂表情不一定等于一个可见符号。', '下标必须落在现有位置内。一段有 4 个常见汉字的字符串，非负下标只能用 0、1、2、3；读到 4 会发生越界。'],
      example: 'title = "星空日记"\nprint(title[0])\nprint(len(title))', expectedOutput: '星\n4\n',
      exampleFocus: 'title[0] 取出第一个字“星”，len(title) 统计四个字。下标和长度回答的是两个不同的问题。',
      tokens: [['title[0]', '从下标 0 取出字符串的第一个字符。'], ['len(title)', '返回字符串包含的 Unicode 码点数量。'], ['IndexError', '下标超出有效位置时出现的错误。']],
      quiz: ['title="星空日记"，title[1] 是什么？', ['星', '空', '日'], 1, '0 对应星，1 对应空。'], tip: '先写出 0、1、2……与字符一一对应，再选下标。',
      practice: ['输出“星空日记”的最后一个字。', 'title = "星空日记"\nprint(title[0])', 'title = "星空日记"\nprint(title[3])', '记\n'],
      check: ['取出“春日散步”的第三个字，修复下标。', 'title = "春日散步"\nprint(title[3])', 'title = "春日散步"\nprint(title[2])', '散\n'],
      write: ['保存 title="海边来信"，输出第一个字，再输出长度。', 'title = "海边来信"\nprint(title[0])\nprint(len(title))', '海\n4\n'] }
  ]],
  ['让程序作判断、做重复工作', [
    { title: '条件判断', objective: '根据借书数量选择不同的提醒。', keyword: 'if',
      paragraphs: ['如果借书数量达到上限，就提醒先归还；否则允许继续借。这种“条件成立做一件事，否则做另一件事”的规则可以交给 if。', '>= 表示大于或等于，if 后面的条件末尾写冒号。下一行缩进四个空格，表示它属于这个条件；else 处理条件不成立的情况。', '边界最容易写错。上限是 3 本时，2、3、4 都要试一试：3 已经达到上限，因此不能把 >= 随手改成 >。'],
      example: 'borrowed = 3\nif borrowed >= 3:\n    print("先还一本")\nelse:\n    print("可以继续借")', expectedOutput: '先还一本\n',
      exampleFocus: 'borrowed 正好是 3，所以 >= 3 成立，只执行第一条提醒。如果写成 > 3，刚好借三本时就会走错分支。',
      tokens: [['if', '条件为真时，执行下面缩进的代码块。'], ['>=', '检查左边是否大于或等于右边。'], ['else', '前面的条件不成立时，执行另一段代码。']],
      quiz: ['borrowed=3，上限为 3，应该选择哪条分支？', ['可以继续借', '先还一本', '两条都执行'], 1, '3 >= 3 成立，只执行 if 中的提醒。'], tip: '冒号不能漏；同一个代码块统一缩进，并把临界值也考虑进去。',
      practice: ['把 borrowed 改为 2，输出允许继续借的提醒。', 'borrowed = 3\nif borrowed >= 3:\n    print("先还一本")\nelse:\n    print("可以继续借")', 'borrowed = 2\nif borrowed >= 3:\n    print("先还一本")\nelse:\n    print("可以继续借")', '可以继续借\n'],
      check: ['及格线是 60，修复 60 分被判成未通过的问题。', 'score = 60\nif score > 60:\n    print("通过")\nelse:\n    print("再练习")', 'score = 60\nif score >= 60:\n    print("通过")\nelse:\n    print("再练习")', '通过\n'],
      write: ['温度 temperature=31，达到 30 输出“带水出门”，否则输出“正常出门”。', 'temperature = 31\nif temperature >= 30:\n    print("带水出门")\nelse:\n    print("正常出门")', '带水出门\n'] },
    { title: 'for 与重复执行', objective: '用循环生成一个短任务清单。', keyword: 'for',
      paragraphs: ['同样的动作做三次，不必抄三遍代码。for 会依次取出一组值，把每个值交给变量，再执行缩进的代码。', 'range(1, 4) 生成 1、2、3，右边的 4 不包含在内。每轮 i 会变化，所以 print(i) 能把不同的编号依次显示出来。', '先说清起点、终点和每轮做什么，再写循环。观察输出行数，可以检查是否少做或多做了一轮。'],
      example: 'for i in range(1, 4):\n    print(i)', expectedOutput: '1\n2\n3\n',
      exampleFocus: 'range(1, 4) 依次给 i 三个值：1、2、3。print(i) 在缩进块里，所以每取一个值就打印一次。',
      tokens: [['for i in', '每轮取一个值，使用 i 保存当前值。'], ['range(1, 4)', '从 1 开始，到 4 前停止，得到 1、2、3。'], ['缩进', '把需要重复执行的语句放进同一个代码块。']],
      quiz: ['range(1, 4) 总共提供几个数？', ['2 个', '3 个', '4 个'], 1, '包含 1、2、3，不包含 4。'], tip: 'range 的右端不包含；数一遍输出，核对循环次数。',
      practice: ['生成 1 到 5 的编号，各占一行。', 'for i in range(1, 4):\n    print(i)', 'for i in range(1, 6):\n    print(i)', '1\n2\n3\n4\n5\n'],
      check: ['想打印 1 到 3，修复遗漏 3 的问题。', 'for i in range(1, 3):\n    print(i)', 'for i in range(1, 4):\n    print(i)', '1\n2\n3\n'],
      write: ['为三组同学生成编号 4、5、6，每个编号一行。', 'for group in range(4, 7):\n    print(group)', '4\n5\n6\n'] },
    { title: '列表与累计', objective: '把多次学习时长相加，得到总时长。', keyword: 'for',
      paragraphs: ['列表把多条数据按顺序装在一起，例如 [15, 20, 10] 表示三次学习的分钟数。for 可以逐个取出，不用自己计算每个下标。', '先让 total 从 0 开始，每次把当前分钟数加进去。累计值放在循环外初始化，才能保留前面几轮的结果。', '每轮都把 total 重新设成 0，会忘掉之前的分钟数。可以手算一遍：0 变成 15，再变成 35，最后变成 45。'],
      example: 'minutes = [15, 20, 10]\ntotal = 0\nfor value in minutes:\n    total = total + value\nprint(total)', expectedOutput: '45\n',
      exampleFocus: '每轮在上一次的 total 上接着加：0 → 15 → 35 → 45。print 在循环外，因此只显示最终的 45。',
      tokens: [['[]', '使用方括号按顺序保存一组数据。'], ['for value in minutes', '每一轮从列表中取出一个分钟数。'], ['total = total + value', '先读取旧的累计值，加上本轮数据，再保存新值。']],
      quiz: ['total 应当在哪里先设为 0？', ['循环外', '每一轮开头', '输出之后'], 0, '放在循环外，后续每一轮才能接着累计。'], tip: '初始化、逐项累计、循环结束后输出，是三个不同的位置。',
      practice: ['把记录改为 10、25、15 分钟，求总时长。', 'minutes = [15, 20, 10]\ntotal = 0\nfor value in minutes:\n    total += value\nprint(total)', 'minutes = [10, 25, 15]\ntotal = 0\nfor value in minutes:\n    total += value\nprint(total)', '50\n'],
      check: ['修复每轮覆盖累计值的问题，求 8、12、20 的总和。', 'total = 0\nfor value in [8, 12, 20]:\n    total = value\nprint(total)', 'total = 0\nfor value in [8, 12, 20]:\n    total += value\nprint(total)', '40\n'],
      write: ['统计三本书 12、18、24 页的总页数，用循环累计。', 'total = 0\nfor pages in [12, 18, 24]:\n    total += pages\nprint(total)', '54\n'] }
  ]],
  ['组织一个小工具', [
    { title: '函数与返回值', objective: '把可重复的计算整理成函数。', keyword: 'def',
      paragraphs: ['函数像一张可以重复使用的做法卡片。def 定义它叫什么、需要什么输入，以及怎样计算；调用时才真正按这张卡片执行。', '参数是输入的占位名字，调用 cost(7, 3) 时，它们分别收到 7 和 3。return 把算出的结果交回，调用者可以继续保存、计算或输出。', 'print 只是显示结果，不等于 return。一个只打印却不返回的函数，调用结果通常是 None；需要后续计算时应返回数值。'],
      example: 'def cost(price, count):\n    return price * count\n\nprint(cost(7, 3))', expectedOutput: '21\n',
      exampleFocus: '传入 7 和 3 后，return 把 21 交给 cost(7, 3) 这个调用位置，最外层的 print 再把 21 显示出来。',
      tokens: [['def', '定义一个函数，函数体用缩进组织。'], ['参数', '函数接收的输入，在调用时提供实际数据。'], ['return', '结束本次函数调用，并把一个值交回调用处。']],
      quiz: ['要让调用者继续使用总价，应使用哪个操作？', ['只写 print', '使用 return', '把函数名写进引号'], 1, 'return 把结果交回，print 只负责显示。'], tip: '先定义函数，再调用；函数体返回结果，调用处负责输出。',
      practice: ['把本次购买改为每本 9 元、2 本。', 'def cost(price, count):\n    return price * count\nprint(cost(7, 3))', 'def cost(price, count):\n    return price * count\nprint(cost(9, 2))', '18\n'],
      check: ['修复总价公式，5 元买 4 本应为 20 元。', 'def cost(price, count):\n    return price + count\nprint(cost(5, 4))', 'def cost(price, count):\n    return price * count\nprint(cost(5, 4))', '20\n'],
      write: ['定义 square(number)，返回一个数的平方，再输出 square(6)。', 'def square(number):\n    return number * number\nprint(square(6))', '36\n'] },
    { title: '字典与记录', objective: '用字段名读取一条学习记录。', keyword: 'record',
      paragraphs: ['一条记录往往不止一个值：有科目，也有分钟数。字典用“键：值”把字段名和数据配对，比记住第几个位置更容易读懂。', 'record["minutes"] 是按键取值，键本身是文字，所以这里需要引号。给这个位置重新赋值，就更新了记录里的分钟数。', '取不存在的键会报 KeyError。先看记录包含哪些字段，字段名大小写与拼写必须一致；不要把缺少数据误当成 0。'],
      example: 'record = {"subject": "Python", "minutes": 20}\nrecord["minutes"] += 5\nprint(record["subject"])\nprint(record["minutes"])', expectedOutput: 'Python\n25\n',
      exampleFocus: '第二行只更新 minutes 对应的值，20 加 5 变成 25。subject 对应的 “Python” 保持原样。',
      tokens: [['字典', '用键和值保存结构化的一条记录。'], ['record["minutes"]', '读取 minutes 这个键对应的分钟数。'], ['+= 5', '把原来的值加 5，再保存回原位置。']],
      quiz: ['record["minutes"] 里的 minutes 表示什么？', ['列表下标', '字典的键', '函数名'], 1, 'minutes 是用来查找这个字段的键。'], tip: '字段名用引号，变量 record 不加引号；更新字段后再读取。',
      practice: ['将原有 20 分钟再增加 10 分钟。', 'record = {"minutes": 20}\nrecord["minutes"] += 5\nprint(record["minutes"])', 'record = {"minutes": 20}\nrecord["minutes"] += 10\nprint(record["minutes"])', '30\n'],
      check: ['记录的字段名为 minutes，修复读错字段的问题。', 'record = {"minutes": 35}\nprint(record["minute"])', 'record = {"minutes": 35}\nprint(record["minutes"])', '35\n'],
      write: ['创建 record，subject 为“阅读”，minutes 为 40，依次输出两个字段。', 'record = {"subject": "阅读", "minutes": 40}\nprint(record["subject"])\nprint(record["minutes"])', '阅读\n40\n'] },
    { title: '小项目：学习达标统计', objective: '把函数、循环和判断组合成一个统计工具。', keyword: 'def',
      paragraphs: ['现在把前面的积木组合起来：给出一周里几次学习的分钟数，统计达到 20 分钟的次数。这是统计记录，不是给学习能力打分。', '函数接收一张列表，计数器先为 0；for 逐项取值，if 判断是否达标，符合就增加 1。循环全部结束后才 return。', '检查 19、20、21 这样的边界，再检查空列表。没有记录时应返回 0；刚好 20 分钟也应被计入。不要把返回语句放进第一轮循环里。'],
      example: 'def count_sessions(minutes):\n    count = 0\n    for value in minutes:\n        if value >= 20:\n            count += 1\n    return count\n\nprint(count_sessions([15, 20, 35]))', expectedOutput: '2\n',
      exampleFocus: '15 不达标，20 和 35 各让 count 增加一次。return 与 for 对齐，在三条记录都处理完后交回 2。',
      tokens: [['count = 0', '先创建计数器，只初始化一次。'], ['value >= 20', '把刚好达到标准的记录也计入。'], ['return count', '全部记录处理结束后交回总次数。']],
      quiz: ['[19, 20, 21] 中达到 20 分钟的有几次？', ['1 次', '2 次', '3 次'], 1, '20 和 21 达标，19 尚未达到标准。'], tip: '先累计符合条件的次数，循环结束后再返回；注意 >= 的等号。',
      practice: ['换成 [20, 25, 10, 30]，统计达标次数。', 'def count_sessions(minutes):\n    count = 0\n    for value in minutes:\n        if value >= 20:\n            count += 1\n    return count\nprint(count_sessions([15, 20, 35]))', 'def count_sessions(minutes):\n    count = 0\n    for value in minutes:\n        if value >= 20:\n            count += 1\n    return count\nprint(count_sessions([20, 25, 10, 30]))', '3\n'],
      check: ['修复忽略恰好 20 分钟的记录的问题。', 'def count_sessions(minutes):\n    count = 0\n    for value in minutes:\n        if value > 20:\n            count += 1\n    return count\nprint(count_sessions([20, 20, 15]))', 'def count_sessions(minutes):\n    count = 0\n    for value in minutes:\n        if value >= 20:\n            count += 1\n    return count\nprint(count_sessions([20, 20, 15]))', '2\n'],
      write: ['定义 count_books(pages)，统计不少于 30 页的记录，输出 [12, 30, 45, 8] 的统计结果。', 'def count_books(pages):\n    count = 0\n    for value in pages:\n        if value >= 30:\n            count += 1\n    return count\nprint(count_books([12, 30, 45, 8]))', '2\n'] }
  ]],
  ...pythonCore
]);

const clang = course('c', 'C 语言', '理解变量、控制流程与内存的起点，完成一个小统计程序。', 'main.c',
  '准备 C 编译器，将代码保存为 UTF-8 的 main.c。可用 gcc -std=c11 main.c -o study 编译；Windows 运行 .\\study.exe。',
  [{ title: 'C11 公开委员会草案（语法参考）', url: 'https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf' }], [
  ['程序怎样开始', [
    { title: '从 main 到第一行输出', objective: '认识程序入口，输出一条清楚的消息。', keyword: 'printf',
      paragraphs: ['一个 C 程序从 main 开始执行。先把外面的框架当作准备好的工作台，今天只修改里面负责输出的 printf。', '#include <stdio.h> 引入标准输入输出的声明。printf 中的文字用英文双引号包住，\\n 表示换行；语句末尾需要英文分号。', 'return 0 表示 main 正常结束，它不会在屏幕上额外打印 0。先区分“程序交回的状态”和“显示给人看的文字”。'],
      example: c('    printf("开始今天的学习\\n");'), expectedOutput: '开始今天的学习\n',
      tokens: [['main', '程序开始执行的入口函数。'], ['printf', '按指定格式把内容写到标准输出。'], ['\\n', '字符串里的换行标记，显示时另起一行。']],
      quiz: ['return 0 会自动在屏幕显示一个 0 吗？', ['会', '不会', '会显示 return'], 1, 'return 交回退出状态，只有输出语句才负责显示文字。'], tip: '文字放进引号；换行写成 \\n；printf 语句后保留分号。',
      practice: ['将输出改为“你好，读书角”。', c('    printf("开始今天的学习\\n");'), c('    printf("你好，读书角\\n");'), '你好，读书角\n'],
      check: ['补上输出语句缺少的分号。', c('    printf("准备好了\\n")'), c('    printf("准备好了\\n");'), '准备好了\n'],
      write: ['写完整程序，依次输出“观察”和“动手”，各占一行。', c('    printf("观察\\n");\n    printf("动手\\n");'), '观察\n动手\n'] },
    { title: '读取一个整数', objective: '读取输入框里的数量，算出双倍数量。', keyword: 'scanf', exampleInput: '4\n',
      paragraphs: ['变量先准备一个能放整数的位置，scanf 再把输入读到这个位置。运行前，在“程序输入”里写一个整数，不是在代码里点弹窗。', '%d 指明这里按十进制整数读写。scanf 的 &count 把变量的位置交给函数；printf 输出值时直接用 count，不需要 &。', 'scanf 会返回成功读入的项目数。读取一个整数时，应检查结果是否等于 1；输入不合格式就先停止，避免使用没有有效值的变量。'],
      example: c('    int count;\n    if (scanf("%d", &count) != 1) return 1;\n    printf("%d\\n", count * 2);'), expectedOutput: '8\n',
      tokens: [['int count', '声明一个准备保存整数的变量。'], ['scanf("%d", &count)', '把输入中的整数保存到 count 对应的位置。'], ['%d', '按十进制整数解释输入或输出。']],
      quiz: ['scanf 读入 count 时，为什么写 &count？', ['输出变量名', '提供变量的位置', '把它乘以 2'], 1, '读取函数需要知道把数据写到哪个位置。'], tip: 'scanf 使用 &变量，并检查返回值；printf 输出变量的值。',
      practice: ['读取数量，改成输出三倍数量；输入为 5。', c('    int count;\n    if (scanf("%d", &count) != 1) return 1;\n    printf("%d\\n", count * 2);'), c('    int count;\n    if (scanf("%d", &count) != 1) return 1;\n    printf("%d\\n", count * 3);'), '15\n', '5\n'],
      check: ['输入 7，当前错误地输出了双倍数量，请改成输出读入的原数量 7。', c('    int count;\n    if (scanf("%d", &count) != 1) return 1;\n    printf("%d\\n", count * 2);'), c('    int count;\n    if (scanf("%d", &count) != 1) return 1;\n    printf("%d\\n", count);'), '7\n', '7\n'],
      write: ['读取整数 pages，输出双倍页数；本题输入 12。检查读取是否成功。', c('    int pages;\n    if (scanf("%d", &pages) != 1) return 1;\n    printf("%d\\n", pages * 2);'), '24\n', '12\n'] },
    { title: '整数除法和余数', objective: '把总分钟数拆成小时和剩余分钟。', keyword: 'minutes',
      paragraphs: ['把 135 分钟换成小时和分钟，需要知道能装满几个 60 分钟，以及还剩多少。整数除法 / 得到完整的份数，% 得到剩余数量。', '135 / 60 的两个操作数都是整数，结果为 2；135 % 60 得到 15。不要期待整数除法自动保留小数。', '先选择正确的数据类型和单位，再运算。这里所有值都是非负整数，除数固定为 60，避免除以 0；超过 int 范围的数据还需要更大的整数类型。'],
      example: c('    int minutes = 135;\n    printf("%d\\n", minutes / 60);\n    printf("%d\\n", minutes % 60);'), expectedOutput: '2\n15\n',
      tokens: [['int', '本课用于保存范围内的整数分钟数。'], ['/', '两个整数相除，结果向零截断。'], ['%', '取整数除法留下的余数，除数不能为 0。']],
      quiz: ['125 分钟中，125 % 60 的结果是什么？', ['2', '5', '65'], 1, '两个完整的小时占 120 分钟，还剩 5 分钟。'], tip: '小时用 / 60，剩余分钟用 % 60；两行都读取同一个总分钟数。',
      practice: ['将总时长改为 95 分钟。', c('    int minutes = 135;\n    printf("%d\\n", minutes / 60);\n    printf("%d\\n", minutes % 60);'), c('    int minutes = 95;\n    printf("%d\\n", minutes / 60);\n    printf("%d\\n", minutes % 60);'), '1\n35\n'],
      check: ['总时长 150 分钟，修复剩余分钟计算。', c('    int minutes = 150;\n    printf("%d\\n", minutes / 60);'), c('    int minutes = 150;\n    printf("%d\\n", minutes % 60);'), '30\n'],
      write: ['保存 minutes=185，依次输出完整小时和剩余分钟。', c('    int minutes = 185;\n    printf("%d\\n", minutes / 60);\n    printf("%d\\n", minutes % 60);'), '3\n5\n'] }
  ]],
  ['控制流程与一组数据', [
    { title: 'if 与边界判断', objective: '让程序按规则给出不同提醒。', keyword: 'if',
      paragraphs: ['程序可以按照条件选择一条路线。分数达到 60 输出通过，否则输出继续练习；这就是 if 和 else 的工作。', '条件写在括号里，语句块用大括号包住。>= 包含等于，> 不包含等于；及格线本身也应作为测试输入。', '只给这一题的结果贴标签，不据此评价一个人的完整能力。用 59、60、61 检查边界，比只试 80 更能发现条件写错。'],
      example: c('    int score = 60;\n    if (score >= 60) {\n        printf("通过\\n");\n    } else {\n        printf("再练习\\n");\n    }'), expectedOutput: '通过\n',
      tokens: [['if', '条件成立时执行对应的大括号中的语句。'], ['>=', '检查是否达到或超过阈值，包含恰好相等。'], ['else', '处理前面的条件不成立的情形。']],
      quiz: ['及格线 60 分，用哪个条件包括恰好 60？', ['score > 60', 'score >= 60', 'score < 60'], 1, '>= 包含等号，恰好 60 也通过。'], tip: '把条件里的边界写清楚，保留 if、else 的成对大括号。',
      practice: ['改成 55 分，观察未通过分支。', c('    int score = 60;\n    if (score >= 60) printf("通过\\n");\n    else printf("再练习\\n");'), c('    int score = 55;\n    if (score >= 60) printf("通过\\n");\n    else printf("再练习\\n");'), '再练习\n'],
      check: ['修复 60 分被漏掉的问题。', c('    int score = 60;\n    if (score > 60) printf("通过\\n");\n    else printf("再练习\\n");'), c('    int score = 60;\n    if (score >= 60) printf("通过\\n");\n    else printf("再练习\\n");'), '通过\n'],
      write: ['temperature=32，达到 30 输出“带水”，否则输出“正常”。', c('    int temperature = 32;\n    if (temperature >= 30) printf("带水\\n");\n    else printf("正常\\n");'), '带水\n'] },
    { title: 'for 与累加', objective: '用循环计算连续几天的任务总数。', keyword: 'for',
      paragraphs: ['for 把重复工作的准备、继续条件和更新方式写在一起。i 从 1 开始，每轮结束加 1，直到不再满足条件。', 'total 在循环外设为 0，每一轮把 i 加进去。1 到 4 依次处理后，total 从 0 变成 1、3、6、10。', 'i <= 4 包含 4，而 i < 4 只到 3。每次运行前先算好循环次数，避免遗漏末尾或把累计值每轮清零。'],
      example: c('    int total = 0;\n    for (int i = 1; i <= 4; i++) {\n        total += i;\n    }\n    printf("%d\\n", total);'), expectedOutput: '10\n',
      tokens: [['for', '按照初始值、条件和更新方式反复执行。'], ['i++', '本轮结束后让计数变量增加 1。'], ['total += i', '把当前 i 加入已有的累计结果。']],
      quiz: ['i 从 1 开始，i <= 4 时继续，总共循环几次？', ['3 次', '4 次', '5 次'], 1, '依次处理 1、2、3、4。'], tip: '计数变量要向停止条件靠近，累计变量只在循环之前初始化。',
      practice: ['将上限改为 5，求 1 到 5 的和。', c('    int total = 0;\n    for (int i = 1; i <= 4; i++) total += i;\n    printf("%d\\n", total);'), c('    int total = 0;\n    for (int i = 1; i <= 5; i++) total += i;\n    printf("%d\\n", total);'), '15\n'],
      check: ['想求 1 到 3 的和，修复漏加 3 的问题。', c('    int total = 0;\n    for (int i = 1; i < 3; i++) total += i;\n    printf("%d\\n", total);'), c('    int total = 0;\n    for (int i = 1; i <= 3; i++) total += i;\n    printf("%d\\n", total);'), '6\n'],
      write: ['使用 for 求 2、3、4、5、6 的总和。', c('    int total = 0;\n    for (int i = 2; i <= 6; i++) total += i;\n    printf("%d\\n", total);'), '20\n'] },
    { title: '数组与有效下标', objective: '读取并统计三条学习记录。', keyword: 'values',
      paragraphs: ['数组把同一种类型的多个值按顺序存起来。int values[] = {10, 20, 15} 创建三个整数，位置从 0 开始。', '数组长度为 3，合法下标是 0、1、2。循环的条件写 i < 3，不能写成 i <= 3；越界在 C 中可能产生未定义行为，不一定会友好报错。', '先明确长度，再用循环逐项累计。数据变化时，应同时检查长度；本课固定三项，后面更大的程序需要把长度单独管理。'],
      example: c('    int values[] = {10, 20, 15};\n    int total = 0;\n    for (int i = 0; i < 3; i++) total += values[i];\n    printf("%d\\n", total);'), expectedOutput: '45\n',
      tokens: [['values[]', '声明一个按连续位置保存整数的数组。'], ['values[i]', '取出下标 i 对应位置的那一个值。'], ['i < 3', '本课让下标停留在 0、1、2 三个有效位置。']],
      quiz: ['三个元素的数组，最后一个有效非负下标是？', ['2', '3', '4'], 0, '从 0 开始编号，最后一个是 2。'], tip: '先列出实际存在的下标，读取时不要超过最后一个有效位置。',
      practice: ['把三次时长改成 12、18、30，重新求和。', c('    int values[] = {10, 20, 15};\n    printf("%d\\n", values[0] + values[1] + values[2]);'), c('    int values[] = {12, 18, 30};\n    printf("%d\\n", values[0] + values[1] + values[2]);'), '60\n'],
      check: ['要读取最后一项，当前却读了第二项，请修正下标。', c('    int values[] = {5, 8, 13};\n    printf("%d\\n", values[1]);'), c('    int values[] = {5, 8, 13};\n    printf("%d\\n", values[2]);'), '13\n'],
      write: ['保存数组 values={7,11,16}，输出第一项与最后一项的和。', c('    int values[] = {7, 11, 16};\n    printf("%d\\n", values[0] + values[2]);'), '23\n'] }
  ]],
  ['函数、内存与组合应用', [
    { title: '函数与参数', objective: '把一个计算过程交给函数重复使用。', keyword: 'return',
      paragraphs: ['函数像有输入口和输出口的小工具。参数接收输入，函数体完成计算，return 把结果交给调用的位置。', 'int twice(int value) 说明输入一个整数，也交回一个整数。本例先定义函数，再在 main 中调用，避免编译器还不知道函数的写法。', '返回值不会自动显示，需要把它交给 printf。参数 value 是本次调用收到的值，不会因为换了名字就变成同一个全局变量。'],
      example: c('    printf("%d\\n", twice(6));', 'int twice(int value) { return value * 2; }'), expectedOutput: '12\n',
      tokens: [['int twice(int value)', '声明函数名、整数输入参数和整数返回类型。'], ['return', '结束本次调用，并交回计算得到的值。'], ['twice(6)', '把 6 交给函数，取得它返回的结果。']],
      quiz: ['twice(6) 中的 6 会交给谁？', ['参数 value', 'printf 的格式符', '文件名'], 0, '调用时，6 成为本次函数参数 value 的值。'], tip: '在 main 外定义函数；函数返回数值，main 中使用 printf 输出。',
      practice: ['改为计算 9 的两倍。', c('    printf("%d\\n", twice(6));', 'int twice(int value) { return value * 2; }'), c('    printf("%d\\n", twice(9));', 'int twice(int value) { return value * 2; }'), '18\n'],
      check: ['修复把两倍写成加 2 的公式。', c('    printf("%d\\n", twice(5));', 'int twice(int value) { return value + 2; }'), c('    printf("%d\\n", twice(5));', 'int twice(int value) { return value * 2; }'), '10\n'],
      write: ['定义 triple(int value) 返回三倍值，再输出 triple(7)。', c('    printf("%d\\n", triple(7));', 'int triple(int value) { return value * 3; }'), '21\n'] },
    { title: '指针：位置和内容', objective: '分清变量的值、变量的位置和通过位置读写。', keyword: 'pointer',
      paragraphs: ['变量存着一个值，&value 取得这个变量的位置。指针变量保存的就是这种位置，而不是普通的业务数量。', 'int *pointer = &value 让 pointer 指向这个整数；*pointer 则沿着这个位置读写原来的整数。修改 *pointer，也就改变了 value。', '只使用指向有效变量的指针。不要给未初始化的指针解引用，也不要把已经结束生命周期的位置继续拿来使用；这些错误不保证会立即报错。'],
      example: c('    int value = 8;\n    int *pointer = &value;\n    *pointer = 12;\n    printf("%d\\n", value);'), expectedOutput: '12\n',
      tokens: [['&value', '取得 value 所在的位置，类型是指向 int 的指针。'], ['int *pointer', '声明一个能够保存整数位置的指针变量。'], ['*pointer', '沿着已保存的有效位置读取或修改那个整数。']],
      quiz: ['*pointer=12 后，原变量 value 变成多少？', ['8', '12', '地址编号'], 1, 'pointer 指向 value，因此修改的是同一个整数。'], tip: '先让指针指向一个有效变量，再用 * 解引用。',
      practice: ['通过指针把 value 改为 20。', c('    int value = 8;\n    int *pointer = &value;\n    *pointer = 12;\n    printf("%d\\n", value);'), c('    int value = 8;\n    int *pointer = &value;\n    *pointer = 20;\n    printf("%d\\n", value);'), '20\n'],
      check: ['目前只把指针指向变量，并没有把值改为 9。补上修改。', c('    int value = 4;\n    int *pointer = &value;\n    printf("%d\\n", value);'), c('    int value = 4;\n    int *pointer = &value;\n    *pointer = 9;\n    printf("%d\\n", value);'), '9\n'],
      write: ['创建 pages=15，让 pointer 指向它，通过指针加 5，输出 pages。', c('    int pages = 15;\n    int *pointer = &pages;\n    *pointer += 5;\n    printf("%d\\n", pages);'), '20\n'] },
    { title: '小项目：结构化学习记录', objective: '把时长和目标放在同一条记录中，计算还差多少。', keyword: 'struct',
      paragraphs: ['一条学习记录有实际分钟数，也有目标分钟数。struct 可以把相关字段组织成一个新的结构类型，不必依靠两个无关变量猜测它们的关系。', 'record.minutes 使用点号读取字段。先用目标减去实际值，再检查差值；已经超过目标时，剩余量应为 0，不能输出负数。', '这个小项目组合了结构体、字段运算和条件保护。它统计的是分钟数，不代表学习效果已经达标；真正学会还需要独立任务和复检。'],
      example: c('    struct Study record = {25, 40};\n    int remaining = record.target - record.minutes;\n    if (remaining < 0) remaining = 0;\n    printf("%d\\n", remaining);', 'struct Study { int minutes; int target; };'), expectedOutput: '15\n',
      tokens: [['struct Study', '把相关的分钟数和目标组合成一个结构类型。'], ['record.minutes', '通过点号读取 record 的 minutes 字段。'], ['remaining < 0', '已经超额时，把剩余量限制为 0。']],
      quiz: ['已学 50 分钟，目标 40，合理的剩余量是？', ['-10', '0', '10'], 1, '已经完成目标，剩余量为 0。'], tip: '目标减去实际值，结果小于 0 时改为 0；字段顺序要与结构定义一致。',
      practice: ['将已学时长改为 30，目标仍为 40。', c('    struct Study record = {25, 40};\n    printf("%d\\n", record.target - record.minutes);', 'struct Study { int minutes; int target; };'), c('    struct Study record = {30, 40};\n    printf("%d\\n", record.target - record.minutes);', 'struct Study { int minutes; int target; };'), '10\n'],
      check: ['超额后出现负数，增加边界保护。', c('    struct Study record = {50, 40};\n    int remaining = record.target - record.minutes;\n    printf("%d\\n", remaining);', 'struct Study { int minutes; int target; };'), c('    struct Study record = {50, 40};\n    int remaining = record.target - record.minutes;\n    if (remaining < 0) remaining = 0;\n    printf("%d\\n", remaining);', 'struct Study { int minutes; int target; };'), '0\n'],
      write: ['定义 Study 结构，minutes=18，target=45，计算不小于 0 的剩余分钟数。', c('    struct Study record = {18, 45};\n    int remaining = record.target - record.minutes;\n    if (remaining < 0) remaining = 0;\n    printf("%d\\n", remaining);', 'struct Study { int minutes; int target; };'), '27\n'] }
  ]],
  ...cCore
]);

const javascript = course('javascript', 'JavaScript', '用判断、数组和函数处理数据，为网页交互打好语言基础。', 'main.js',
  '安装 Node.js，将代码保存为 UTF-8 的 main.js，执行 node main.js。本课程先学习语言基础，不依赖网页 DOM。',
  [{ title: 'MDN JavaScript 指南', url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide' }], [
  ['把数据交给程序', [
    { title: '认识控制台输出', objective: '用 console.log 展示文字与计算结果。', keyword: 'console',
      paragraphs: ['控制台是程序报告结果的地方。console.log 把括号中的内容显示出来；文字使用引号，数字运算可以直接写表达式。', 'console.log("2 + 3") 显示这几个字符，console.log(2 + 3) 才会先计算再输出 5。引号会改变数据的含义。', '本课在服务器的 JavaScript 环境运行，结果显示在下方，不会改动当前网页。先把语言基础练熟，再进入浏览器页面和交互开发。'],
      example: 'console.log("开始探索");\nconsole.log(2 + 3);', expectedOutput: '开始探索\n5\n',
      tokens: [['console.log', '将提供的值写入控制台，方便观察程序的结果。'], ['字符串', '引号里的文字，不会自动当作算式执行。'], ['表达式', '可以计算出一个值的代码，例如 2 + 3。']],
      quiz: ['console.log("2 + 3") 输出什么？', ['5', '2 + 3', '23'], 1, '引号里的内容作为文字原样显示。'], tip: '想显示文字就加引号，想计算就写数值表达式。',
      practice: ['把计算改成 4 加 6，输出计算结果。', 'console.log(2 + 3);', 'console.log(4 + 6);', '10\n'],
      check: ['修复被当成文字的算式，输出 15。', 'console.log("7 + 8");', 'console.log(7 + 8);', '15\n'],
      write: ['先输出“新的起点”，再输出 3 乘 7 的结果。', 'console.log("新的起点");\nconsole.log(3 * 7);', '新的起点\n21\n'] },
    { title: 'let 与变量更新', objective: '保存一个数量，并在原值上继续累计。', keyword: 'let',
      paragraphs: ['let 用来创建之后可能改变的变量。let pages = 12 先保存已读页数，再写 pages = pages + 5，把新的页数保存回去。', '赋值会更新变量的当前值，不会自动记下所有历史。右侧先读取旧值并计算，左侧再接收结果，因此这不是数学里的恒等式。', '如果这个绑定不需要重新赋值，可以使用 const。本课需要增加数量，使用 let；不要对同一作用域的变量重复写 let 声明。'],
      example: 'let pages = 12;\npages = pages + 5;\nconsole.log(pages);', expectedOutput: '17\n',
      tokens: [['let', '声明一个可以在之后重新赋值的变量。'], ['=', '先求右侧的值，再交给左侧的变量保存。'], ['pages + 5', '读取原来的页数，再计算增加后的数量。']],
      quiz: ['pages 初始为 12，再执行 pages = pages + 5 后是多少？', ['12', '17', '125'], 1, '这里两边都是数字，因此做加法得到 17。'], tip: '只在创建变量时写 let；更新时用原变量名接住新结果。',
      practice: ['初始 12 页，这次增加 8 页。', 'let pages = 12;\npages += 5;\nconsole.log(pages);', 'let pages = 12;\npages += 8;\nconsole.log(pages);', '20\n'],
      check: ['原有 6 本再加 3 本，修复把原值覆盖为 3 的问题。', 'let books = 6;\nbooks = 3;\nconsole.log(books);', 'let books = 6;\nbooks = books + 3;\nconsole.log(books);', '9\n'],
      write: ['用 let 保存 minutes=18，再增加 12，输出新的分钟数。', 'let minutes = 18;\nminutes += 12;\nconsole.log(minutes);', '30\n'] },
    { title: '模板字符串', objective: '把变量放进一条可读的提醒中。', keyword: 'const',
      paragraphs: ['一条提醒需要同时包含文字和数据，例如“今天读了 12 页”。模板字符串用反引号包住，${pages} 会把变量的当前值放到文字里。', '普通的单引号或双引号不会执行这种插值。若输出中出现原样的 ${pages}，先检查是不是用了错误的引号。', 'const 声明本次不重新赋值的绑定。这里只读变量来组成文字，不需要修改原值；这能让代码的意图更清楚。'],
      example: 'const pages = 12;\nconsole.log(`今天读了 ${pages} 页`);', expectedOutput: '今天读了 12 页\n',
      tokens: [['反引号', '键盘上的 `，用于本课的模板字符串。'], ['${pages}', '求出变量 pages 的当前值并放进文字。'], ['const', '给固定输入取名。这个名字不能再换成另一个值。']],
      quiz: ['要让 ${pages} 被替换成变量值，应使用什么引号？', ['反引号', '单引号', '双引号'], 0, '模板字符串使用反引号。'], tip: '用反引号包住整段提醒，变量部分写在 ${...} 中。',
      practice: ['把页数改为 20，保持提醒格式。', 'const pages = 12;\nconsole.log(`今天读了 ${pages} 页`);', 'const pages = 20;\nconsole.log(`今天读了 ${pages} 页`);', '今天读了 20 页\n'],
      check: ['修复未展开的变量，输出“已学 25 分钟”。', 'const minutes = 25;\nconsole.log("已学 ${minutes} 分钟");', 'const minutes = 25;\nconsole.log(`已学 ${minutes} 分钟`);', '已学 25 分钟\n'],
      write: ['创建 const name="阿宁" 和 const days=4，使用模板输出“阿宁连续记录了4天”。', 'const name = "阿宁";\nconst days = 4;\nconsole.log(`${name}连续记录了${days}天`);', '阿宁连续记录了4天\n'] }
  ]],
  ['规则、重复与清单', [
    { title: 'if 与严格比较', objective: '按数值条件选择提醒，认识严格相等。', keyword: 'if',
      paragraphs: ['if 的条件为真时执行一个代码块，否则交给 else。达到目标才提示完成，不能只看一个固定输入是否输出了想要的话。', '>= 比较是否达到阈值；=== 检查类型和值都相同。数字 20 与字符串 "20" 使用 === 比较时不同，先分清数据从哪里来。', '本课的输入已经是数值。正式读取网页输入框时通常先拿到字符串，还需要显式转换和校验，不能默认它就是数字。'],
      example: 'const minutes = 20;\nif (minutes >= 20) {\n  console.log("完成本次目标");\n} else {\n  console.log("继续一点");\n}', expectedOutput: '完成本次目标\n',
      tokens: [['if', '条件成立才执行对应的代码块。'], ['>=', '检查是否达到或超过目标值，包含恰好相等。'], ['===', '同时比较类型与值，不自动把文字改成数字。']],
      quiz: ['数字 20 与字符串 "20"，用 === 比较结果是？', ['true', 'false', '总是报错'], 1, '它们的类型不同，严格相等为 false。'], tip: '本题先使用数值变量，比较边界时别漏掉恰好等于目标。',
      practice: ['把分钟数改为 15，让提醒进入未达标分支。', 'const minutes = 20;\nif (minutes >= 20) console.log("完成本次目标");\nelse console.log("继续一点");', 'const minutes = 15;\nif (minutes >= 20) console.log("完成本次目标");\nelse console.log("继续一点");', '继续一点\n'],
      check: ['目标 30 分钟，修复恰好 30 被遗漏的问题。', 'const minutes = 30;\nif (minutes > 30) console.log("达标");\nelse console.log("继续");', 'const minutes = 30;\nif (minutes >= 30) console.log("达标");\nelse console.log("继续");', '达标\n'],
      write: ['books=4，数量不少于 3 输出“先归还”，否则输出“可以借阅”。', 'const books = 4;\nif (books >= 3) console.log("先归还");\nelse console.log("可以借阅");', '先归还\n'] },
    { title: 'for 与顺序累计', objective: '用循环算出连续编号的和。', keyword: 'for',
      paragraphs: ['for 将起点、继续条件与每轮更新写在一处。i 每轮增加，条件不再成立时停止，避免无休止地执行。', 'total += i 把本轮的数加入累计结果。total 放在循环前初始化，最后在循环外输出，得到最终总数而非每轮的中间值。', '用手算检查 1、2、3 三轮：累计值依次为 1、3、6。多一轮或少一轮通常来自 < 和 <= 的边界差别。'],
      example: 'let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\nconsole.log(total);', expectedOutput: '6\n',
      tokens: [['for', '按照准备、判断和更新重复执行代码块。'], ['i++', '本轮执行完后让编号增加 1。'], ['+=', '在变量原有的数值基础上增加右侧的数。']],
      quiz: ['i 从 1 开始，i < 3 时继续，会取到哪些值？', ['1、2', '1、2、3', '0、1、2'], 0, '起点为 1，条件不包含 3。'], tip: '把起点、最后一项与循环次数写在纸上，再核对判断符号。',
      practice: ['计算 1 到 5 的和。', 'let total = 0;\nfor (let i = 1; i <= 3; i++) total += i;\nconsole.log(total);', 'let total = 0;\nfor (let i = 1; i <= 5; i++) total += i;\nconsole.log(total);', '15\n'],
      check: ['修复少加最后一项的问题，求 1 到 4 的和。', 'let total = 0;\nfor (let i = 1; i < 4; i++) total += i;\nconsole.log(total);', 'let total = 0;\nfor (let i = 1; i <= 4; i++) total += i;\nconsole.log(total);', '10\n'],
      write: ['用 for 计算从 3 到 6 的整数之和。', 'let total = 0;\nfor (let i = 3; i <= 6; i++) total += i;\nconsole.log(total);', '18\n'] },
    { title: '数组与逐项读取', objective: '遍历清单，不把位置和数据混淆。', keyword: 'for',
      paragraphs: ['数组用方括号保存按顺序排列的数据。第一项的下标为 0，length 给出元素数量，最后一项的下标是 length - 1。', 'for...of 直接取出每一项的值，很适合逐项处理。for...in 遍历的是可枚举的属性键，不能随手当成相同的数值遍历方式。', '先确认自己需要的是“第几个位置”还是“这一项的数据”。本课需要把每次时长累计，因此直接取 value，避免把下标 0、1、2 加在一起。'],
      example: 'const minutes = [10, 20, 15];\nlet total = 0;\nfor (const value of minutes) total += value;\nconsole.log(total);', expectedOutput: '45\n',
      tokens: [['数组', '用有序的多个元素表达一份数据清单。'], ['for...of', '这里每轮取出一个时长，按数组中的顺序往下读。'], ['length', '读取数组的长度，最后的非负下标要减 1。']],
      quiz: ['for (const value of [10,20]) 的 value 依次是？', ['0、1', '10、20', '1、2'], 1, 'of 直接取得元素的值。'], tip: '遍历数据使用 for...of，累计的是 value，不是下标。',
      practice: ['统计 [12,18,30] 的总和。', 'const values = [10, 20, 15];\nlet total = 0;\nfor (const value of values) total += value;\nconsole.log(total);', 'const values = [12, 18, 30];\nlet total = 0;\nfor (const value of values) total += value;\nconsole.log(total);', '60\n'],
      check: ['in 会让本题拿到属性键，改成正确地累加数据。', 'let total = 0;\nfor (const value in [5, 10, 15]) total += value;\nconsole.log(total);', 'let total = 0;\nfor (const value of [5, 10, 15]) total += value;\nconsole.log(total);', '30\n'],
      write: ['用 for...of 累加 [7,14,21]，输出总数。', 'let total = 0;\nfor (const value of [7, 14, 21]) total += value;\nconsole.log(total);', '42\n'] }
  ]],
  ['函数和结构化处理', [
    { title: '函数与返回结果', objective: '把一条计算规则组织成可重复调用的函数。', keyword: 'function',
      paragraphs: ['函数是一份有名字的处理步骤。把每小时页数和小时数作为参数，就能让同一段逻辑计算不同情境，而不是复制几段几乎相同的代码。', 'function 定义函数，return 把结果交回。调用处决定是继续计算还是 console.log；仅仅在函数里输出，不等于把结果返回。', '先用一个容易心算的例子检验，再换一组输入。输入变化后结果跟着正确变化，才说明规则没有被写死成某个固定答案。'],
      example: 'function pagesPerDay(speed, hours) {\n  return speed * hours;\n}\nconsole.log(pagesPerDay(8, 3));', expectedOutput: '24\n',
      tokens: [['function', '定义可以通过名字调用的处理过程。'], ['参数', '调用者交给函数的实际数据。'], ['return', '结束本次调用并将结果返回到调用处。']],
      quiz: ['要把结果交回给函数调用者，应写？', ['return', '只写注释', '只输出函数名'], 0, 'return 让调用者取得计算结果。'], tip: '把调用时给出的值依次代入参数，再看 return 交回什么。',
      practice: ['改为每小时 6 页，阅读 5 小时。', 'function pagesPerDay(speed, hours) { return speed * hours; }\nconsole.log(pagesPerDay(8, 3));', 'function pagesPerDay(speed, hours) { return speed * hours; }\nconsole.log(pagesPerDay(6, 5));', '30\n'],
      check: ['修复把乘法写成加法的问题。', 'function cost(price, count) { return price + count; }\nconsole.log(cost(7, 5));', 'function cost(price, count) { return price * count; }\nconsole.log(cost(7, 5));', '35\n'],
      write: ['定义 square(value)，返回平方，输出 square(9)。', 'function square(value) { return value * value; }\nconsole.log(square(9));', '81\n'] },
    { title: '对象与字段更新', objective: '将同一次学习的科目和时长放在一条记录中。', keyword: 'const',
      paragraphs: ['对象用字段名组织相关信息。subject 保存科目，minutes 保存分钟数；record.minutes 比“第二项数据”更容易看懂。', 'const 限制的是 record 这个绑定不能换成另一个对象，不代表对象里的字段都被冻结。record.minutes += 5 仍然可以修改分钟数。', '字段名拼错时，读取可能得到 undefined，而不一定立即报错。先核对结构，再做计算，避免把缺失的值一路带进结果。'],
      example: 'const record = { subject: "阅读", minutes: 20 };\nrecord.minutes += 5;\nconsole.log(record.subject);\nconsole.log(record.minutes);', expectedOutput: '阅读\n25\n',
      tokens: [['对象', '把一组有名字的相关字段放在一起。'], ['record.minutes', '用点号读取或更新 minutes 字段。'], ['undefined', '某个字段不存在时，普通读取可能得到的值。']],
      quiz: ['const record 指向一个对象，能修改它的 minutes 字段吗？', ['可以', '任何情况下都不能', '只能通过改变量名'], 0, 'const 不冻结对象字段，只阻止重新赋值 record 这个绑定。'], tip: '先核对对象字段名，再读取和更新；const 与对象不可变不是同一件事。',
      practice: ['将增加的时长从 5 改为 15。', 'const record = { minutes: 20 };\nrecord.minutes += 5;\nconsole.log(record.minutes);', 'const record = { minutes: 20 };\nrecord.minutes += 15;\nconsole.log(record.minutes);', '35\n'],
      check: ['修复字段拼写，使结果为 30。', 'const record = { minutes: 30 };\nconsole.log(record.minute);', 'const record = { minutes: 30 };\nconsole.log(record.minutes);', '30\n'],
      write: ['创建 subject="绘画"、minutes=45 的 record 对象，分别输出两个字段。', 'const record = { subject: "绘画", minutes: 45 };\nconsole.log(record.subject);\nconsole.log(record.minutes);', '绘画\n45\n'] },
    { title: '小项目：筛选需要复习的任务', objective: '筛选一组记录，生成简洁的复习清单。', keyword: 'filter',
      paragraphs: ['一张任务清单里有已完成和未完成的内容。filter 根据条件保留一部分元素，得到新的数组；它不会自动把原来的数组改掉。', 'item => !item.done 表示接收一条记录，只有 done 为 false 的记录才保留。接着 map 取出 title，join 用指定的分隔符合并文字。', '这三步各做一件事：筛选记录、提取名字、组织显示。先确认筛出的对象正确，再处理展示，避免把所有细节塞进一个难读的表达式。'],
      example: 'const tasks = [{ title: "循环", done: true }, { title: "函数", done: false }];\nconst pending = tasks.filter(item => !item.done);\nconsole.log(pending.map(item => item.title).join("、"));', expectedOutput: '函数\n',
      tokens: [['filter', '按返回的真假条件保留元素，得到新数组。'], ['map', '把每个元素转换为对应的新值。'], ['join("、")', '使用顿号把字符串数组连成一段文字。']],
      quiz: ['filter 会自动改变原数组的内容吗？', ['会', '不会，它返回新数组', '会把对象全改成文字'], 1, 'filter 的筛选结果是新数组，原数组不因此被删除元素。'], tip: '未完成是 !item.done；先筛选，再取 title，最后连接显示。',
      practice: ['清单增加一条未完成的“数组”，输出两项待复习内容。', 'const tasks = [{ title: "循环", done: true }, { title: "函数", done: false }];\nconsole.log(tasks.filter(item => !item.done).map(item => item.title).join("、"));', 'const tasks = [{ title: "循环", done: true }, { title: "函数", done: false }, { title: "数组", done: false }];\nconsole.log(tasks.filter(item => !item.done).map(item => item.title).join("、"));', '函数、数组\n'],
      check: ['修复把已完成项目选出来的问题，要输出“变量”。', 'const tasks = [{ title: "输出", done: true }, { title: "变量", done: false }];\nconsole.log(tasks.filter(item => item.done).map(item => item.title).join("、"));', 'const tasks = [{ title: "输出", done: true }, { title: "变量", done: false }];\nconsole.log(tasks.filter(item => !item.done).map(item => item.title).join("、"));', '变量\n'],
      write: ['用 filter 从 [12,30,45,8] 中选出不小于 30 的分钟数，用逗号连接输出。', 'const values = [12, 30, 45, 8];\nconsole.log(values.filter(value => value >= 30).join(","));', '30,45\n'] }
  ]],
  ...javascriptCore
]);

export const sqlSeed = `CREATE TABLE books(id INTEGER PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO books VALUES(1,'星空手册','科学',32),(2,'编程起步','编程',48),(3,'观测笔记','科学',25),(4,'海边来信','文学',18);
CREATE TABLE loans(id INTEGER PRIMARY KEY, book_id INTEGER NOT NULL REFERENCES books(id), student TEXT NOT NULL);
INSERT INTO loans VALUES(1,1,'阿宁'),(2,3,'小林'),(3,1,'小林');`;
const sql = course('sql', 'SQL', '围绕一份虚构图书角数据，学习查询、统计、关联与安全修改。', 'lesson.sql',
  '安装 SQLite，将练习数据建表语句与本课 SQL 保存为 lesson.sql，执行 sqlite3 :memory: ".read lesson.sql"。网页运行已自动准备练习表。',
  [{ title: 'SQLite SELECT 说明', url: 'https://www.sqlite.org/lang_select.html' }, { title: 'SQLite 事务说明', url: 'https://www.sqlite.org/lang_transaction.html' }], sqlGroups([
  ['从表里找到信息', [
    { title: '表、行、列与 SELECT', objective: '从一张表中选择需要显示的字段。', keyword: 'SELECT',
      paragraphs: ['把 books 想成图书登记表：一行是一本书，title、category、price 是不同的列。SELECT 指定要看哪列，FROM 指定从哪张表取。', '本课运行前自动准备四本虚构图书。ORDER BY id 让结果按编号排列，方便你逐行核对；不写排序时，不应把观察到的默认顺序当作保证。', '查询只读取，不会修改表里的书。你可以在“查看练习数据”中核对字段与原始记录，每次运行都会重新准备这份数据。'],
      example: 'SELECT title FROM books ORDER BY id;', expectedOutput: '星空手册\n编程起步\n观测笔记\n海边来信\n',
      tokens: [['SELECT', '指定本次结果里需要显示的列。'], ['FROM books', '说明要从 books 这张表中读取数据。'], ['ORDER BY id', '按编号排序，使本题的结果次序明确。']],
      quiz: ['想看图书名称，SELECT 后应写哪个字段？', ['title', 'books', 'FROM'], 0, 'title 是名称列，books 是表名。'], tip: '先选列，再选表；本题保留 ORDER BY id，让输出顺序固定。',
      practice: ['改为查询四本书的编号，按编号升序输出。', 'SELECT title FROM books ORDER BY id;', 'SELECT id FROM books ORDER BY id;', '1\n2\n3\n4\n'],
      check: ['想查看价格，当前选错了列，请修复。', 'SELECT id FROM books ORDER BY id;', 'SELECT price FROM books ORDER BY id;', '32\n48\n25\n18\n'],
      write: ['查询所有图书的 category，按 id 排序，重复的类别也保留。', 'SELECT category FROM books ORDER BY id;', '科学\n编程\n科学\n文学\n'] },
    { title: 'WHERE 与筛选条件', objective: '只读取符合条件的图书。', keyword: 'WHERE',
      paragraphs: ['筛选像在登记表中圈出需要的行。WHERE 不决定显示哪列，而是决定哪些行能够进入查询结果。', 'category = \'科学\' 按类别筛选，文字值写在单引号里。price >= 30 按数值筛选，阈值本身也会保留。', '先想清筛选的是类别还是价格，再写条件。多条结果仍要明确排序；没有符合条件的行时，空结果可能是合理答案，不等于连接失败。'],
      example: "SELECT title FROM books WHERE category = '科学' ORDER BY id;", expectedOutput: '星空手册\n观测笔记\n',
      tokens: [['WHERE', '只保留条件成立的那些数据行。'], ["'科学'", 'SQL 文本值使用单引号，本例匹配类别。'], ['>=', '筛选达到或超过某个数值的行，包含等于。']],
      quiz: ['SELECT title ... WHERE price >= 30 分别决定什么？', ['显示价格，筛选名称', '显示名称，筛选价格', '修改价格'], 1, 'SELECT 选择结果列，WHERE 判断哪些行保留。'], tip: '文字用单引号，数值直接比较；选列和筛选是两件事。',
      practice: ['查询不少于 30 元的书名，按 id 排序。', 'SELECT title FROM books WHERE price >= 20 ORDER BY id;', 'SELECT title FROM books WHERE price >= 30 ORDER BY id;', '星空手册\n编程起步\n'],
      check: ['需要文学类的书，修正选错的类别。', "SELECT title FROM books WHERE category = '科学' ORDER BY id;", "SELECT title FROM books WHERE category = '文学' ORDER BY id;", '海边来信\n'],
      write: ['查询价格低于 30 元的书名，按 id 排序。', 'SELECT title FROM books WHERE price < 30 ORDER BY id;', '观测笔记\n海边来信\n'] },
    { title: '排序与前几条结果', objective: '找到价格最低的两本书。', keyword: 'ORDER',
      paragraphs: ['查询结果不是天生按价格排列。ORDER BY price ASC 从低到高，DESC 从高到低；LIMIT 2 只取排好序之后的前两条。', '价格相同时，可以再按 id 排序，避免并列项的次序不明确。先排序再截取，才是“最便宜的两本”，不是随便取两本再看价格。', '本课程使用 SQLite 的 LIMIT 写法，其他数据库的分页语法可能不同。先把选择、排序和限制数量的逻辑分清，再迁移方言。'],
      example: 'SELECT title, price FROM books ORDER BY price ASC, id ASC LIMIT 2;', expectedOutput: '海边来信\t18\n观测笔记\t25\n',
      tokens: [['ORDER BY', '按指定列对结果排序，多列依次作为排序依据。'], ['ASC / DESC', '分别表示升序与降序排列。'], ['LIMIT 2', 'SQLite 中限制最多返回两条结果。']],
      quiz: ['要找到最贵的一本，价格应怎么排序？', ['ASC', 'DESC', '不需要排序'], 1, '先降序把最高价放在前面，再取第一条。'], tip: '先确定升序或降序，再用 LIMIT 限制数量；并列时再按 id 排序。',
      practice: ['查最贵的一本书的名称与价格。', 'SELECT title, price FROM books ORDER BY price ASC, id LIMIT 1;', 'SELECT title, price FROM books ORDER BY price DESC, id LIMIT 1;', '编程起步\t48\n'],
      check: ['要最便宜的三本，当前只取了两本。', 'SELECT title FROM books ORDER BY price, id LIMIT 2;', 'SELECT title FROM books ORDER BY price, id LIMIT 3;', '海边来信\n观测笔记\n星空手册\n'],
      write: ['查询价格最高的两本的 id，价格降序、id 升序。', 'SELECT id FROM books ORDER BY price DESC, id ASC LIMIT 2;', '2\n1\n'] }
  ]],
  ['把信息组织成答案', [
    { title: 'COUNT 与聚合统计', objective: '让数据库统计符合条件的记录数。', keyword: 'COUNT',
      paragraphs: ['看完明细后，经常只想知道一共有几本。COUNT(*) 把查询范围内的行数汇总为一个数，不需要把全部结果复制出来手动数。', '先用 WHERE 筛选，再统计保留下来的行。COUNT(列名) 不统计该列为 NULL 的行；本课字段都要求非空，但两种写法的含义仍要分清。', '筛选没有匹配行时，COUNT(*) 返回 0。它和普通 SELECT 得到空明细不同；不要把“没有记录”解释成运行服务出错。'],
      example: 'SELECT COUNT(*) FROM books;', expectedOutput: '4\n',
      tokens: [['COUNT(*)', '统计符合查询条件的所有数据行。'], ['WHERE', '在聚合之前过滤本次参与统计的行。'], ['NULL', '表示缺失或未知，COUNT(某列) 会忽略该列的 NULL。']],
      quiz: ['没有匹配行时，COUNT(*) 通常返回什么？', ['0', '连接错误', '随机一行'], 0, '计数为 0，不代表服务失败。'], tip: '先确定统计范围，再 COUNT(*)；注意 >= 是否包含临界价格。',
      practice: ['统计科学类图书数量。', 'SELECT COUNT(*) FROM books;', "SELECT COUNT(*) FROM books WHERE category = '科学';", '2\n'],
      check: ['需要不少于 25 元的数量，修复漏掉 25 的条件。', 'SELECT COUNT(*) FROM books WHERE price > 25;', 'SELECT COUNT(*) FROM books WHERE price >= 25;', '3\n'],
      write: ['统计低于 20 元的图书数量。', 'SELECT COUNT(*) FROM books WHERE price < 20;', '1\n'] },
    { title: 'GROUP BY 与每类统计', objective: '分别统计每种类别，而不是只给一个总数。', keyword: 'GROUP',
      paragraphs: ['把登记表按类别分成几堆，再数每堆有几本，就是 GROUP BY category。每个分组对应一行汇总结果。', 'WHERE 在分组前筛选原始行，HAVING 在分组后筛选汇总。想找“至少两本的类别”，要比较该组的 COUNT(*)，使用 HAVING。', 'SELECT 中的非聚合字段应与分组依据对应。不要依赖 SQLite 对某些不完整分组查询的宽松行为，否则换一个数据库可能报错或产生难以解释的结果。'],
      example: 'SELECT category, COUNT(*) FROM books GROUP BY category ORDER BY COUNT(*) DESC, category;', expectedOutput: '科学\t2\n文学\t1\n编程\t1\n',
      tokens: [['GROUP BY category', '将相同类别的图书组织为一组。'], ['HAVING', '对分组之后的汇总结果再筛选。'], ['SUM(price)', '把同一组内的价格相加，得到组内总价。']],
      quiz: ['筛选“至少两本的类别”应主要使用哪一个？', ['HAVING COUNT(*) >= 2', 'WHERE category = 2', 'LIMIT category'], 0, '条件针对分组后的数量，使用 HAVING。'], tip: '原始行条件写 WHERE，组内统计结果条件写 HAVING。',
      practice: ['只显示至少有两本书的类别与数量。', 'SELECT category, COUNT(*) FROM books GROUP BY category ORDER BY category;', 'SELECT category, COUNT(*) FROM books GROUP BY category HAVING COUNT(*) >= 2 ORDER BY category;', '科学\t2\n'],
      check: ['修复把两本也排除在外的条件。', 'SELECT category, COUNT(*) FROM books GROUP BY category HAVING COUNT(*) > 2 ORDER BY category;', 'SELECT category, COUNT(*) FROM books GROUP BY category HAVING COUNT(*) >= 2 ORDER BY category;', '科学\t2\n'],
      write: ['计算每类图书的总价，显示 category、SUM(price)，按类别升序。', 'SELECT category, SUM(price) FROM books GROUP BY category ORDER BY category;', '文学\t18\n科学\t57\n编程\t48\n'] },
    { title: 'JOIN 与记录关联', objective: '把借阅表的图书编号转换成可读书名。', keyword: 'JOIN',
      paragraphs: ['借阅表 loans 只存 book_id，不重复抄整本书的信息。JOIN 用图书编号把借阅记录和 books 中的书名接起来。', 'b、l 是两张表的别名，ON b.id = l.book_id 才是它们的关联规则。loans.id 是借阅记录自己的编号，不能因为也叫 id 就拿来当图书编号。', '一本书有多条借阅记录时，连接结果也会出现多行；这不是自动产生了重复错误。先明确结果的一行代表一次借阅，再决定是否需要另外去重。'],
      example: 'SELECT b.title, l.student FROM loans l JOIN books b ON b.id = l.book_id ORDER BY l.id;', expectedOutput: '星空手册\t阿宁\n观测笔记\t小林\n星空手册\t小林\n',
      tokens: [['JOIN', '按关联条件将两张表的数据配对。'], ['ON b.id = l.book_id', '让借阅表的图书编号匹配图书表的主键。'], ['别名', '使用短名称区分来自不同表的字段。']],
      quiz: ['图书应该与 loans 的哪个字段关联？', ['loans.id', 'loans.book_id', 'loans.student'], 1, 'book_id 才表示这次借阅对应哪本图书。'], tip: '读清每个编号的含义，再写 ON；同名不等于相同关联。',
      practice: ['查询小林借阅的书名，按借阅记录 id 排序。', 'SELECT b.title FROM loans l JOIN books b ON b.id = l.book_id ORDER BY l.id;', "SELECT b.title FROM loans l JOIN books b ON b.id = l.book_id WHERE l.student = '小林' ORDER BY l.id;", '观测笔记\n星空手册\n'],
      check: ['修复把借阅记录编号误当图书编号的连接条件。', 'SELECT b.title, l.student FROM loans l JOIN books b ON b.id = l.id ORDER BY l.id;', 'SELECT b.title, l.student FROM loans l JOIN books b ON b.id = l.book_id ORDER BY l.id;', '星空手册\t阿宁\n观测笔记\t小林\n星空手册\t小林\n'],
      write: ['查询阿宁借阅的书名，按借阅记录 id 排序。', "SELECT b.title FROM loans l JOIN books b ON b.id = l.book_id WHERE l.student = '阿宁' ORDER BY l.id;", '星空手册\n'] }
  ]],
  ['谨慎修改数据', [
    { title: 'INSERT 与完整记录', objective: '增加一条图书记录，并用查询确认结果。', keyword: 'INSERT',
      paragraphs: ['INSERT INTO 把一条新记录加入表。显式列出字段名，再按相同顺序提供值，比依靠表的隐含字段顺序更容易检查。', 'id 是主键，不能与已有编号重复。title、category、price 都要求有值；少填字段、填错顺序或违反约束，会让插入失败。', '执行修改后再 SELECT 核对刚加入的一行。本网站每次运行都会重置虚构练习库，不会把练习写进你的账号数据库。'],
      example: "INSERT INTO books(id,title,category,price) VALUES(5,'山野图鉴','科学',42);\nSELECT title, price FROM books WHERE id = 5;", expectedOutput: '山野图鉴\t42\n',
      tokens: [['INSERT INTO', '将符合字段定义的新记录加入指定表。'], ['VALUES', '按前面列出的字段顺序提供数据值。'], ['主键', '用来标识一行记录，本表不允许重复的 id。']],
      quiz: ['新记录使用已有 id=1，通常会怎样？', ['自动新增另一条 id=1', '违反主键约束', '自动删除第一条'], 1, '主键必须唯一，普通 INSERT 不会自动覆盖已有记录。'], tip: '字段和值数量一致，使用新编号；写完再查询确认。',
      practice: ['新增编号 5 的“风物笔记”，文学类、26 元，查询其书名。', "INSERT INTO books(id,title,category,price) VALUES(5,'山野图鉴','科学',42);\nSELECT title FROM books WHERE id = 5;", "INSERT INTO books(id,title,category,price) VALUES(5,'风物笔记','文学',26);\nSELECT title FROM books WHERE id = 5;", '风物笔记\n'],
      check: ['插入语句少了一个价格值，补成 36 元并查询。', "INSERT INTO books(id,title,category,price) VALUES(5,'算法日记','编程');\nSELECT price FROM books WHERE id = 5;", "INSERT INTO books(id,title,category,price) VALUES(5,'算法日记','编程',36);\nSELECT price FROM books WHERE id = 5;", '36\n'],
      write: ['新增 id=5、title=远行笔记、category=文学、price=22，查询其 title 和 price。', "INSERT INTO books(id,title,category,price) VALUES(5,'远行笔记','文学',22);\nSELECT title, price FROM books WHERE id = 5;", '远行笔记\t22\n'] },
    { title: 'UPDATE 与修改范围', objective: '只修改指定图书，避免误改整张表。', keyword: 'UPDATE',
      paragraphs: ['UPDATE books SET price = 35 修改价格，WHERE id = 1 限定只改这一行。没有 WHERE 时，会尝试修改表里的每一行。', '执行修改前，先用相同的 WHERE 写 SELECT，确认命中了哪些记录；修改后再查询验证。这是形成安全操作习惯的起点。', '本课运行在随时重置的练习库中。正式系统还需要权限、事务和备份，不能把练习环境中可以随便重来的体验套到真实生产数据上。'],
      example: 'UPDATE books SET price = 35 WHERE id = 1;\nSELECT price FROM books WHERE id = 1;', expectedOutput: '35\n',
      tokens: [['UPDATE', '修改已经存在的数据行。'], ['SET price = 35', '指定本次要更新的字段与新值。'], ['WHERE id = 1', '限制本次修改只作用于编号为 1 的行。']],
      quiz: ['UPDATE 少写 WHERE，最需要注意什么？', ['可能修改所有行', '只会改第一行', '自动变成查询'], 0, '没有范围条件时，会对所有行执行更新。'], tip: '先查询范围，再更新；WHERE 是保护修改范围的关键。',
      practice: ['把编号 2 的价格更新为 50，查询确认。', 'UPDATE books SET price = 35 WHERE id = 1;\nSELECT price FROM books WHERE id = 2;', 'UPDATE books SET price = 50 WHERE id = 2;\nSELECT price FROM books WHERE id = 2;', '50\n'],
      check: ['只想把编号 4 调成 20 元，当前会改全表。修复后统计 20 元图书数量。', 'UPDATE books SET price = 20;\nSELECT COUNT(*) FROM books WHERE price = 20;', 'UPDATE books SET price = 20 WHERE id = 4;\nSELECT COUNT(*) FROM books WHERE price = 20;', '1\n'],
      write: ['将编号 3 的价格改为 28 元，只查询该书的价格。', 'UPDATE books SET price = 28 WHERE id = 3;\nSELECT price FROM books WHERE id = 3;', '28\n'] },
    { title: '事务、回滚与删除确认', objective: '在明确的事务边界里确认或撤回一组修改。', keyword: 'BEGIN',
      paragraphs: ['事务把一组修改放在同一个确认范围里。BEGIN 开始，COMMIT 确认，ROLLBACK 撤回尚未提交的修改；已经提交后不能靠再写 ROLLBACK 撤销历史。', 'DELETE 删除指定记录，UPDATE 修改字段。二者都要核对 WHERE。本练习让你在事务里修改或删除，再用查询确认最终保留的数据。', '例子只演示单个练习连接中的事务。真实多用户系统还涉及并发和隔离级别；不要把这里的简化操作当成完整数据库管理方案。'],
      example: 'BEGIN;\nUPDATE books SET price = 99 WHERE id = 1;\nROLLBACK;\nSELECT price FROM books WHERE id = 1;', expectedOutput: '32\n',
      tokens: [['BEGIN', '开始一个显式事务，后续修改等待确认。'], ['COMMIT', '确认本次事务中的修改。'], ['ROLLBACK', '撤回当前事务中还没有提交的修改。']],
      quiz: ['事务里将 32 改成 99，然后 ROLLBACK，最后价格是？', ['99', '32', '0'], 1, '未提交的修改被撤回，保留原来的 32。'], tip: '先 BEGIN，再修改；最后明确选择 COMMIT 或 ROLLBACK，并查询验证。',
      practice: ['本次确认编号 1 调价为 35，修改事务结尾。', 'BEGIN;\nUPDATE books SET price = 35 WHERE id = 1;\nROLLBACK;\nSELECT price FROM books WHERE id = 1;', 'BEGIN;\nUPDATE books SET price = 35 WHERE id = 1;\nCOMMIT;\nSELECT price FROM books WHERE id = 1;', '35\n'],
      check: ['只删除编号 4，当前却删除全表；保留 BEGIN、COMMIT，修复范围后统计剩余行数。', 'BEGIN;\nDELETE FROM books;\nCOMMIT;\nSELECT COUNT(*) FROM books;', 'BEGIN;\nDELETE FROM books WHERE id = 4;\nCOMMIT;\nSELECT COUNT(*) FROM books;', '3\n'],
      write: ['用显式事务把编号 3 的价格改为 28 并提交，最后查询该书价格。', 'BEGIN;\nUPDATE books SET price = 28 WHERE id = 3;\nCOMMIT;\nSELECT price FROM books WHERE id = 3;', '28\n'] }
  ]],
  ...sqlCore
], depthLessons), { stages:sqlStages });
sql.context = '虚构练习数据 · 每次运行重置\nbooks(id, title, category, price)\n1  星空手册  科学  32\n2  编程起步  编程  48\n3  观测笔记  科学  25\n4  海边来信  文学  18\n\nloans(id, book_id, student)\n1  1  阿宁\n2  3  小林\n3  1  小林\n\n多列输出用制表符分隔，每行一条记录。';
sql.seed = sqlSeed;
const typescript = course('typescript', 'TypeScript', '适合学过 JavaScript 函数和数组的同学。从读懂报错开始，逐步写出能检查输入的统计工具。', 'main.ts', '安装 Node.js 与 TypeScript，用 tsc --strict --target ES2020 --module commonjs --skipLibCheck main.ts 编译，再用 node main.js 运行；网页使用 TypeScript 5.6.2 与相同选项。', [{title:'TypeScript Handbook',url:'https://www.typescriptlang.org/docs/handbook/intro.html'}], tsGroups([
  ['让数据有明确类型', [
    {title:'给变量贴上类型标签',objective:'区分字符串和数字，理解编译前的类型检查。',keyword:'number',
      paragraphs:['把商品价格交给程序计算时，数字 20 和文字“20”不是同一种东西。TypeScript 在 JavaScript 上加了一道检查：先约定变量装哪一类值，再检查后面的使用是否符合约定。', '下面 unitPrice 后的 : number 表示价格应当是数字。quantity 也是数字，两者相乘得到总价；console.log 负责显示结果，写法与 JavaScript 一样，类型标签不会出现在最终输出里。', '编译时发现类型错误，应该先改代码，再运行。本课只用数字与文字，不需要背完整类型表；类型检查也不能替你判断价格是否合理，业务规则仍要自己写。'],
      example:'const unitPrice: number = 12;\nconst quantity: number = 3;\nconsole.log(unitPrice * quantity);',expectedOutput:'36\n',tokens:[['number','数字类型'],[':','在变量后说明类型'],['const','声明本课不再重新赋值的变量']],
      quiz:['const price: number = "12" 有什么问题？',['文字不能直接当作 number','const 不能用于数字','引号会自动消失'],0,'带引号的是字符串，需要使用数字，或明确转换并检查。'],tip:'冒号后的 number 是类型，不是变量的值；数字不加引号。',
      practice:['单价改为 18，数量为 4，输出总价。','const price: number = 18;\nconst count: number = 1;\nconsole.log(price * count);','const price: number = 18;\nconst count: number = 4;\nconsole.log(price * count);','72\n'],
      check:['把文字天数改为数字，计算每天 3 页、5 天的总页数。','const days: number = "5";\nconsole.log(days * 3);','const days: number = 5;\nconsole.log(days * 3);','15\n'],
      write:['声明数字类型的预算 100 与支出 36，计算剩余金额。','const budget: number = 100;\nconst spent: number = 36;\nconsole.log(budget - spent);','64\n']},
    {title:'一种值，两种可能',objective:'用联合类型与判断分支安全地处理不同输入。',keyword:'typeof',
      paragraphs:['网页表单里读到的年龄可能是文字，代码中的年龄也可能已经是数字。string | number 表示两种情况都允许；竖线表示“或者”，不是让一个值同时成为两种类型。', '直接给这样的值调用数字方法并不安全，因为文字没有同样的用法。typeof value === "string" 会先判断当前到底是不是文字，进入分支后再调用 trim 去掉两端空格。', '这种根据判断缩小类型范围的过程叫类型收窄。先确认，再操作，和先看盒子标签再选工具一样；类型写成两种可能时，后续代码也要认真处理这两种情况。'],
      example:'const show = (value: string | number): void => {\n  if (typeof value === "string") console.log(value.trim());\n  else console.log(value + 1);\n};\nshow("  星空  ");\nshow(8);',expectedOutput:'星空\n9\n',tokens:[['string | number','文字或数字'],['typeof','检查当前值的类型'],['trim()','去掉文字两端的空白']],
      quiz:['为什么要先判断 typeof？',['让数字变成文字','确认当前类型后再进行对应操作','提高网络速度'],1,'收窄后，文字和数字各自执行适合的操作。'],tip:'typeof 的结果是文字标签，例如 "number"；它不会自动转换数据。',
      practice:['数字分支改为加 2；保持文字分支不变。','function show(value: string | number): void {\n if (typeof value === "number") console.log(value + 1);\n else console.log(value.trim());\n}\nshow(5);','function show(value: string | number): void {\n if (typeof value === "number") console.log(value + 2);\n else console.log(value.trim());\n}\nshow(5);','7\n'],
      check:['修正数字类型名称，数字 4 应翻倍。','function twice(value: string | number): void {\n if (typeof value === "string") console.log(value * 2);\n else console.log(value);\n}\ntwice(4);','function twice(value: string | number): void {\n if (typeof value === "number") console.log(value * 2);\n else console.log(value);\n}\ntwice(4);','8\n'],
      write:['写 describe 函数接收文字或数字。文字前加“课程：”，数字前加“课时：”，依次处理 "网页" 和 6。','function describe(value: string | number): void {\n if (typeof value === "string") console.log("课程：" + value);\n else console.log("课时：" + value);\n}\ndescribe("网页");\ndescribe(6);','课程：网页\n课时：6\n']},
    {title:'一组数据也有类型',objective:'用 number[] 保存同类数据并累计求和。',keyword:'number[]',
      paragraphs:['需要记录三次学习时长时，不必分别起三个变量名。数组把这些时长按顺序放在一起，number[] 表示数组里的每个元素都应当是数字，方便后续统一计算。', '下面的 for...of 每次取出一个时长。total 一开始是 0，每取出一个值就加进去；循环结束后再显示 total，看到的是整组数据的总时长，不是某一项。', '类型检查能提醒你别把“半小时”这样的文字混进数字数组。不过空数组依然是合法的，求和时应得到 0；后续做平均数时，还需要另外处理数组为空的情况。'],
      example:'const minutes: number[] = [15, 20, 25];\nlet total = 0;\nfor (const value of minutes) total += value;\nconsole.log(total);',expectedOutput:'60\n',tokens:[['number[]','每项是数字的数组'],['for...of','逐个读取元素'],['+=','把新值加到已有值上']],
      quiz:['number[] 可以直接放入哪一组？',['[10, "20"]','[10, 20]','"10,20"'],1,'数组的每一项都要符合 number 类型。'],tip:'累计变量在循环前设为 0，循环里逐项增加，循环后显示结果。',
      practice:['把总时长改为统计 10、20、30 分钟。','const minutes: number[] = [10, 20];\nlet total = 0;\nfor (const value of minutes) total += value;\nconsole.log(total);','const minutes: number[] = [10, 20, 30];\nlet total = 0;\nfor (const value of minutes) total += value;\nconsole.log(total);','60\n'],
      check:['累计变量每轮被清零了，修复后输出 12。','const values: number[] = [3, 4, 5];\nlet total = 0;\nfor (const value of values) { total = 0; total += value; }\nconsole.log(total);','const values: number[] = [3, 4, 5];\nlet total = 0;\nfor (const value of values) total += value;\nconsole.log(total);','12\n'],
      write:['统计一周三次练习的题数 8、12、10，用 number[] 和循环求和。','const counts: number[] = [8, 12, 10];\nlet total = 0;\nfor (const count of counts) total += count;\nconsole.log(total);','30\n']}
  ]],
  ['函数与对象的约定', [
    {title:'函数的输入和返回值',objective:'用参数类型和返回类型说明函数怎样工作。',keyword:'function',
      paragraphs:['把每次计算总价的过程写成一个函数，就不需要到处复制乘法。函数的参数像入口，返回值像出口；给两边都写清类型，能在调用前发现把文字当数字的错误。', '示例的 amount 接收两个 number 参数，用 return 把乘积交给调用它的地方。括号后面的 : number 表示返回数字，函数内部计算与外部显示分开，各自只做一件事。', '定义函数时不会立即显示结果，调用时才开始计算。先看传入的是哪两个值，再追踪 return 交回了什么；没有 return 的显示函数通常写 void，和返回数字不是一回事。'],
      example:'function amount(price: number, count: number): number {\n return price * count;\n}\nconsole.log(amount(9, 4));',expectedOutput:'36\n',tokens:[['function','定义可重复调用的过程'],['参数','调用时传进来的数据'],['return','把计算结果交回调用处']],
      quiz:['哪一句把结果交回给调用者？',['console.log','return','number'],1,'return 返回值，console.log 只负责显示。'],tip:'函数声明和调用要对应；返回类型写 number 时，应返回数字。',
      practice:['运费固定 3 元，amount 在商品金额上加上运费。','function amount(price: number, count: number): number { return price * count; }\nconsole.log(amount(9, 4));','function amount(price: number, count: number): number { return price * count + 3; }\nconsole.log(amount(9, 4));','39\n'],
      check:['函数承诺返回数字，却只显示结果；修好后只输出一次 10。','function double(value: number): number { console.log(value * 2); }\nconsole.log(double(5));','function double(value: number): number { return value * 2; }\nconsole.log(double(5));','10\n'],
      write:['写 remaining 函数，接收预算和支出，返回剩余金额；用 80 和 27 验证。','function remaining(budget: number, spent: number): number { return budget - spent; }\nconsole.log(remaining(80, 27));','53\n']},
    {title:'把相关信息放进对象',objective:'用对象类型约束属性，并处理可选属性。',keyword:'type',
      paragraphs:['一门课有标题和课时，把两者放进同一个对象，读取时不容易弄混。type Course 给这套对象结构起名字：title 是文字，hours 是数字，以后就可以反复使用这个约定。', '属性后面的问号表示这一项可以没有。示例里的 note 就是选填备注；显示时用 ?? 提供没有备注时的替代文字，避免用户看到 undefined 这样的程序内部值。', '可选不表示任何值都可以，填写 note 时仍应是文字。对象类型描述数据的形状，不会自动创建课程，也不会替你填入内容；具体数据还需要自己写在花括号中。'],
      example:'type Course = { title: string; hours: number; note?: string };\nconst lesson: Course = { title: "网页入门", hours: 6 };\nconsole.log(lesson.title);\nconsole.log(lesson.note ?? "暂无备注");',expectedOutput:'网页入门\n暂无备注\n',tokens:[['type','给类型约定起名字'],['note?','可以不填写的属性'],['??','左侧为 null 或 undefined 时使用右侧值']],
      quiz:['note?: string 表示什么？',['必须填数字','可不填写；填写时是文字','任何值都行'],1,'问号允许缺少属性，但不会取消该属性的类型限制。'],tip:'用 ?? 处理没有填写的值；它不会把空字符串当成缺失。',
      practice:['给课程增加备注“适合入门”，只显示备注。','type Course = { note?: string };\nconst lesson: Course = {};\nconsole.log(lesson.note ?? "暂无备注");','type Course = { note?: string };\nconst lesson: Course = { note: "适合入门" };\nconsole.log(lesson.note ?? "暂无备注");','适合入门\n'],
      check:['修正数字属性的值，输出两倍课时 12。','type Course = { hours: number };\nconst lesson: Course = { hours: "6" };\nconsole.log(lesson.hours * 2);','type Course = { hours: number };\nconst lesson: Course = { hours: 6 };\nconsole.log(lesson.hours * 2);','12\n'],
      write:['定义 Task 类型：title 为文字，done 为布尔值。创建标题“练习”、done 为 true 的对象，输出标题和完成状态，用空格隔开。','type Task = { title: string; done: boolean };\nconst task: Task = { title: "练习", done: true };\nconsole.log(task.title + " " + task.done);','练习 true\n']},
    {title:'让函数接受约定的对象',objective:'用 interface 描述对象，让函数只依赖需要的属性。',keyword:'interface',
      paragraphs:['课程列表里的每门课，都需要有名字和课时。interface Course 和上一节的对象类型类似，可以把这份共同约定单独写出来，让接收课程的函数知道能读取哪些信息。', '示例的 label 接收一个 Course 对象，把标题和课时组合成文字。这里的 interface 用来约定数据形状，不是 Java 里的类实现练习，也不会在运行时生成一个实体。', '先把“约定”“实际对象”“使用对象的函数”三件事分开看。不同对象只要符合函数需要的结构，就能拿来使用；本节先掌握属性约定，接口继承等内容留到后续课程。'],
      example:'interface Course { title: string; hours: number }\nfunction label(item: Course): string { return item.title + "：" + item.hours + "课时"; }\nconsole.log(label({ title: "类型入门", hours: 3 }));',expectedOutput:'类型入门：3课时\n',tokens:[['interface','描述对象应有的结构'],['item: Course','参数必须符合 Course 约定'],['属性','对象中用名字区分的数据']],
      quiz:['interface 会自动做哪件事？',['生成数据库','创建课程对象','都不会，它描述类型约定'],2,'接口用于编译时的类型检查，不负责创建实际数据。'],tip:'函数读取的属性应在接口中声明；实际对象的对应值要满足类型。',
      practice:['将传入课时改为 5，保持函数不变。','interface Course { title: string; hours: number }\nfunction label(item: Course): string { return item.title + "：" + item.hours; }\nconsole.log(label({title:"网页",hours:2}));','interface Course { title: string; hours: number }\nfunction label(item: Course): string { return item.title + "：" + item.hours; }\nconsole.log(label({title:"网页",hours:5}));','网页：5\n'],
      check:['读取属性时写错了名称，修复后输出 8。','interface Course { hours: number }\nfunction doubled(item: Course): number { return item.hour * 2; }\nconsole.log(doubled({hours:4}));','interface Course { hours: number }\nfunction doubled(item: Course): number { return item.hours * 2; }\nconsole.log(doubled({hours:4}));','8\n'],
      write:['定义 Product 接口，含数字 price 和 count；写 total 函数计算总价，用 7 元、6 件验证。','interface Product { price: number; count: number }\nfunction total(item: Product): number { return item.price * item.count; }\nconsole.log(total({price:7,count:6}));','42\n']}
  ]],
  ['做一个类型清楚的小工具', [
    {title:'把状态限制在几个选项内',objective:'用字面量联合类型表示有限的业务状态。',keyword:'type',
      paragraphs:['待办任务只有“待完成”和“已完成”两种状态，如果随意填写文字，很容易出现写法不一致。把允许的文字列出来，就能在编译时发现拼写错误，减少状态判断中的遗漏。', 'type Status = "todo" | "done" 表示变量只接受这两个确切的文字。下面先把任务设为 todo，再判断是否完成；这里比较的是状态值，不是类型名称。', '这种约定适合课程状态、按钮状态等有限选项，但不会阻止外部接口传来错误数据。真正读取外部输入时仍需要检查，本节先练习代码内部的清楚约定。'],
      example:'type Status = "todo" | "done";\nfunction label(status: Status): string { return status === "done" ? "已完成" : "待完成"; }\nconsole.log(label("todo"));',expectedOutput:'待完成\n',tokens:[['"todo" | "done"','只允许这两个文字值'],['===','比较具体的值'],['? :','按条件选择两个结果之一']],
      quiz:['Status 类型允许哪个值？',['"doing"','"done"','任意文字'],1,'只允许联合类型中列出的文字。'],tip:'类型中的文字与调用时传入的文字要完全一致。',
      practice:['把传入状态改为 done。','type Status = "todo" | "done";\nfunction label(status: Status): string {return status === "done" ? "已完成" : "待完成";}\nconsole.log(label("todo"));','type Status = "todo" | "done";\nfunction label(status: Status): string {return status === "done" ? "已完成" : "待完成";}\nconsole.log(label("done"));','已完成\n'],
      check:['判断值不在约定中，修正判断使 done 得到“是”。','type Status = "todo" | "done";\nfunction isDone(status: Status): string {return status === "finished" ? "是" : "否";}\nconsole.log(isDone("done"));','type Status = "todo" | "done";\nfunction isDone(status: Status): string {return status === "done" ? "是" : "否";}\nconsole.log(isDone("done"));','是\n'],
      write:['定义 Level 只允许 easy 和 hard。写 points 函数让 easy 得 1 分、hard 得 3 分；依次显示两种分数。','type Level = "easy" | "hard";\nfunction points(level: Level): number {return level === "easy" ? 1 : 3;}\nconsole.log(points("easy"));\nconsole.log(points("hard"));','1\n3\n']},
    {title:'从对象列表中选出需要的数据',objective:'用带类型的对象数组筛选课程并显示标题。',keyword:'filter',
      paragraphs:['课程有多门时，可以把每门课的对象放进数组。Course[] 表示每一项都符合 Course 的结构；读取标题和课时时，不必再猜某一项是不是缺少属性。', 'filter 根据条件留下符合要求的项，生成新数组。示例选出不超过 3 课时的短课，再用循环显示标题；筛选和显示是两个步骤，先看条件，再看剩下了谁。', '筛选没有匹配项时得到空数组，循环不会显示任何课程，并不是报错。不要把筛选误写成修改课时；本节的比较只判断是否留下该项，不改变原始课程数据。'],
      example:'type Course = { title: string; hours: number };\nconst items: Course[] = [{title:"变量",hours:2},{title:"项目",hours:6}];\nconst short = items.filter(item => item.hours <= 3);\nfor (const item of short) console.log(item.title);',expectedOutput:'变量\n',tokens:[['Course[]','课程对象组成的数组'],['filter','按条件保留项'],['<=','小于或等于']],
      quiz:['filter 没有选中任何项会怎样？',['得到空数组','自动选第一项','一定报错'],0,'筛选结果可以为空，需要界面另外说明没有匹配项。'],tip:'filter 的条件应给出 true 或 false；返回 true 的项会保留。',
      practice:['将筛选范围改为不超过 6 课时。','const hours: number[] = [2, 6, 8];\nconsole.log(hours.filter(value => value <= 3).join(","));','const hours: number[] = [2, 6, 8];\nconsole.log(hours.filter(value => value <= 6).join(","));','2,6\n'],
      check:['要求选出至少 60 分的成绩，修正比较方向。','const scores: number[] = [40, 60, 90];\nconsole.log(scores.filter(value => value < 60).join(","));','const scores: number[] = [40, 60, 90];\nconsole.log(scores.filter(value => value >= 60).join(","));','60,90\n'],
      write:['用对象数组保存“练习”已完成、“阅读”未完成；通过 filter 选出未完成任务，只显示标题。','type Task = { title: string; done: boolean };\nconst tasks: Task[] = [{title:"练习",done:true},{title:"阅读",done:false}];\nfor (const task of tasks.filter(item => !item.done)) console.log(task.title);','阅读\n']},
    {title:'小项目：统计学习时间',objective:'组合对象、函数和循环，区分计划时长与已完成时长。',keyword:'function',
      paragraphs:['现在把前面的类型约定接起来：每条学习记录包含时长和完成状态。目标是只统计已经完成的时间，未完成记录即使写了计划时长，也不应计入实际学习。', '函数 completedMinutes 接收记录数组，先把 total 设为 0，再逐项检查 done。完成的才加 minutes，最后返回合计；先用很少的数据手算一遍，再对照程序结果。', '示例中的 20 分钟已经完成，30 分钟还没完成，所以只得到 20。独立练习会换一组记录；完成后试试空数组，正确结果应是 0，再想想如何拒绝负数时长。'],
      example:'type Session = { minutes: number; done: boolean };\nfunction completedMinutes(items: Session[]): number {\n let total = 0;\n for (const item of items) if (item.done) total += item.minutes;\n return total;\n}\nconsole.log(completedMinutes([{minutes:20,done:true},{minutes:30,done:false}]));',expectedOutput:'20\n',tokens:[['Session[]','学习记录列表'],['if (item.done)','只统计已完成项'],['return total','把总时长交回调用者']],
      quiz:['30 分钟的记录 done 为 false，要计入已完成时间吗？',['要，写了时间就算','不要，尚未完成','总时间除以二'],1,'计划不等于完成，必须检查 done。'],tip:'先筛选业务条件，再累计；空列表应自然返回 0。',
      practice:['排除未完成记录，总时长应为 35。','type Session = {minutes:number;done:boolean};\nfunction total(items:Session[]):number {let sum=0;for(const item of items)sum+=item.minutes;return sum;}\nconsole.log(total([{minutes:15,done:true},{minutes:20,done:true},{minutes:40,done:false}]));','type Session = {minutes:number;done:boolean};\nfunction total(items:Session[]):number {let sum=0;for(const item of items)if(item.done)sum+=item.minutes;return sum;}\nconsole.log(total([{minutes:15,done:true},{minutes:20,done:true},{minutes:40,done:false}]));','35\n'],
      check:['空列表不应得到额外时长，修正累计初值。','type Session = {minutes:number;done:boolean};\nfunction total(items:Session[]):number {let sum=10;for(const item of items)if(item.done)sum+=item.minutes;return sum;}\nconsole.log(total([]));','type Session = {minutes:number;done:boolean};\nfunction total(items:Session[]):number {let sum=0;for(const item of items)if(item.done)sum+=item.minutes;return sum;}\nconsole.log(total([]));','0\n'],
      write:['写 total 函数只累计已完成且时长大于 0 的记录。用已完成 25、未完成 50、已完成 -5 三条数据验证，输出 25。','type Session = {minutes:number;done:boolean};\nfunction total(items:Session[]):number {let sum=0;for(const item of items)if(item.done && item.minutes>0)sum+=item.minutes;return sum;}\nconsole.log(total([{minutes:25,done:true},{minutes:50,done:false},{minutes:-5,done:true}]));','25\n']}
  ]],
  ...typescriptCore
], depthLessons), {stages:tsStages});

const goProgram=(body,helpers='')=>'package main\nimport "fmt"\n'+helpers+'\nfunc main() {\n'+body+'\n}\n';
const golang=course('go','Go','从第一个 Go 程序开始，逐步完成学习报告、并发统计器和 HTTP 记录服务。','main.go','安装 Go，保存为 main.go 后运行 go run main.go；网页使用 Go 1.23。',[{title:'A Tour of Go',url:'https://go.dev/tour/'}],goGroups([
  ['写出第一个 Go 程序',[
    {title:'让程序显示一句话',objective:'认识 package、main 和 fmt.Println 的分工。',keyword:'Println',
      paragraphs:['写程序可以先从一件很小的事开始：让电脑在屏幕上显示一句问候。Go 程序的 main 函数是本课的起点，运行时会进入这对花括号，按顺序执行里面的语句。','顶部的 package main 说明这是可以运行的主程序，import "fmt" 引入显示文字需要的工具。fmt.Println 把括号里的内容显示出来，末尾自动换行；这节先理解用途，不必背下全部外壳。','双引号包住要显示的文字，括号和引号要配对，使用英文标点。练习时先只改一句话，保持外面的结构完整；以后学函数时，再回来理解这套入口结构会更容易。'],
      example:goProgram('fmt.Println("你好，星空")'),expectedOutput:'你好，星空\n',tokens:[['package main','可运行程序使用的包声明'],['func main()','程序入口'],['fmt.Println','显示内容并换行']],quiz:['哪一处是要显示的文字？',['main','双引号里面','import'],1,'引号里是文字内容，外面是显示文字的调用。'],tip:'保留程序外壳，只替换双引号里的文字。',
      practice:['让程序显示“开始学习”。',goProgram('fmt.Println("你好")'),goProgram('fmt.Println("开始学习")'),'开始学习\n'],
      check:['补齐缺少的右括号，显示“继续前进”。',goProgram('fmt.Println("继续前进"'),goProgram('fmt.Println("继续前进")'),'继续前进\n'],
      write:['写一个完整 Go 程序，分两行显示“今天”和“学一点”。',goProgram('fmt.Println("今天")\nfmt.Println("学一点")'),'今天\n学一点\n']},
    {title:'用变量记住数字',objective:'使用短变量声明，计算简单的总量。',keyword:':=',
      paragraphs:['程序要记住单价和数量，可以分别放进有名字的变量里。price := 12 表示在函数内部创建 price 并赋值 12，Go 会根据这个值推断类型，这里推断为整数 int。','示例先保存价格和数量，再用乘号计算金额。fmt.Println 显示算式的结果；变量名是取出数据的名字，不要给名字加引号，否则显示的只是文字，不会参与乘法计算。','短声明 := 用于声明变量，之后修改已有变量使用 =。本课先用整数运算；整数相除会去掉小数部分，遇到金额小数时要另行选择表示方式，不能随意当作精确财务计算。'],
      example:goProgram('price := 12\ncount := 3\nfmt.Println(price * count)'),expectedOutput:'36\n',tokens:[[':=','在函数内部声明并赋初值'],['int','本课整数的类型'],['*','乘法']],quiz:['修改已经声明的 price 应使用什么？',['=','再次 import','双引号'],0,'同一作用域里给已有变量赋新值，用 =。'],tip:'先声明数据，再使用名字计算；不要把数字放进引号。',
      practice:['单价 8，数量改为 5，显示总价。',goProgram('price := 8\ncount := 2\nfmt.Println(price * count)'),goProgram('price := 8\ncount := 5\nfmt.Println(price * count)'),'40\n'],
      check:['减法写成加法了，修正剩余预算的计算。',goProgram('budget := 100\nspent := 28\nfmt.Println(budget + spent)'),goProgram('budget := 100\nspent := 28\nfmt.Println(budget - spent)'),'72\n'],
      write:['创建每天页数 6、学习天数 7 两个变量，计算并显示总页数。',goProgram('pages := 6\ndays := 7\nfmt.Println(pages * days)'),'42\n']},
    {title:'按条件作出选择',objective:'用 if 与 else 分别处理两种情况。',keyword:'if',
      paragraphs:['学习任务完成后，程序可以根据分数显示不同提醒。if 后面放需要判断的条件，条件成立时执行第一对花括号，不成立时执行 else 后的那一组语句。','下面用 score >= 60 判断是否达到本例设定的及格线，恰好 60 也应通过。Go 的 if 条件不需要圆括号，但分支仍需要花括号；本课的分数只是教学用的示例数据。','判断时先想边界：59、60、61 应分别出现什么，再写比较符号。把大于写成大于等于，看似只差一个符号，却会影响临界值；运行正确不代表条件就一定写对了。'],
      example:goProgram('score := 60\nif score >= 60 {\n fmt.Println("通过")\n} else {\n fmt.Println("再练一次")\n}'),expectedOutput:'通过\n',tokens:[['if','条件成立时执行'],['>=','大于或等于'],['else','条件不成立时执行']],quiz:['score 为 60，score >= 60 成立吗？',['成立','不成立','一定报错'],0,'大于或等于包含相等的边界。'],tip:'else 写在前一个右花括号同一行，先想清楚等号属于哪边。',
      practice:['把分数改为 45，观察未通过分支。',goProgram('score := 80\nif score >= 60 {fmt.Println("通过")} else {fmt.Println("再练一次")}'),goProgram('score := 45\nif score >= 60 {fmt.Println("通过")} else {fmt.Println("再练一次")}'),'再练一次\n'],
      check:['满 10 次也应达标，修复边界条件。',goProgram('count := 10\nif count > 10 {fmt.Println("达标")} else {fmt.Println("继续")}'),goProgram('count := 10\nif count >= 10 {fmt.Println("达标")} else {fmt.Println("继续")}'),'达标\n'],
      write:['教学设定库存为 0 时显示“补货”，大于 0 时显示“有货”。用库存 0 写完整程序。',goProgram('stock := 0\nif stock == 0 {fmt.Println("补货")} else {fmt.Println("有货")}'),'补货\n']}
  ]],
  ['重复、列表和函数',[
    {title:'用循环重复执行',objective:'理解 for 循环的初值、条件与每轮变化。',keyword:'for',
      paragraphs:['需要显示第 1 到第 3 天时，不必复制三次显示语句。for 循环把“从哪里开始”“什么时候继续”“每次怎么变化”放在一起，程序会按这些约定反复执行。','示例里的 i 从 1 开始，只要 i <= 3 就显示它。每一轮结束执行 i++，让 i 增加 1；当 i 变成 4，条件不成立，循环结束，不会再显示 4。','读循环时可以在纸上列出 i 的变化，先理解三轮怎么走。忘记更新变量可能让循环一直执行；修改条件前先估计应该执行几次，避免把少一轮或多一轮当成正常。'],
      example:goProgram('for i := 1; i <= 3; i++ {fmt.Println(i)}'),expectedOutput:'1\n2\n3\n',tokens:[['i := 1','循环前设置初值'],['i <= 3','每轮开始前判断'],['i++','每轮结束后增加 1']],quiz:['循环从 i = 1 开始，每轮打印 i 后加 1，继续条件为 i <= 3。会显示 4 吗？',['会','不会','随机'],1,'i 等于 4 时，继续条件已经不成立。'],tip:'先列出实际会取到的 i，再核对边界是否包含最后一个值。',
      practice:['显示 1 到 4，每个数字单独一行。',goProgram('for i := 1; i <= 3; i++ {fmt.Println(i)}'),goProgram('for i := 1; i <= 4; i++ {fmt.Println(i)}'),'1\n2\n3\n4\n'],
      check:['需要显示 1、2、3，当前少了最后一个数字，修复边界。',goProgram('for i := 1; i < 3; i++ {fmt.Println(i)}'),goProgram('for i := 1; i <= 3; i++ {fmt.Println(i)}'),'1\n2\n3\n'],
      write:['用 for 累加 1 到 5，循环结束后只显示总和 15。',goProgram('total := 0\nfor i := 1; i <= 5; i++ {total += i}\nfmt.Println(total)'),'15\n']},
    {title:'把一组数据放进切片',objective:'用切片与 range 逐项处理学习记录。',keyword:'range',
      paragraphs:['多次学习时长可以放进一组数据，不必每次都创建新变量。[]int{15, 20, 25} 创建一个整数切片；先把它理解成能按顺序访问的数字列表，后面再学习底层机制。','for _, minutes := range sessions 会逐项读取时长。range 原本还提供位置编号，本例不需要编号，于是用下划线忽略；minutes 是当前项，不是整个列表。','total 放在循环外，从 0 开始累加，最后得到 60。空切片没有任何项，循环会跳过，结果仍是 0；Go 从下标 0 开始编号，手工访问元素时不要超过列表边界。'],
      example:goProgram('sessions := []int{15, 20, 25}\ntotal := 0\nfor _, minutes := range sessions {total += minutes}\nfmt.Println(total)'),expectedOutput:'60\n',tokens:[['[]int','整数切片'],['range','逐项遍历'],['_','明确忽略不需要的值']],quiz:['range 中的 _ 忽略了什么？',['当前时长','位置编号','整个切片'],1,'第一个值是位置，本例只用第二个值，也就是元素。'],tip:'range 的第二个值才是当前元素；不需要的下标用 _。',
      practice:['时长列表改为 10、20、40，显示总和。',goProgram('values := []int{10, 20}\ntotal := 0\nfor _, value := range values {total += value}\nfmt.Println(total)'),goProgram('values := []int{10, 20, 40}\ntotal := 0\nfor _, value := range values {total += value}\nfmt.Println(total)'),'70\n'],
      check:['当前累加的是下标，修复为累加元素。',goProgram('values := []int{4, 6}\ntotal := 0\nfor value := range values {total += value}\nfmt.Println(total)'),goProgram('values := []int{4, 6}\ntotal := 0\nfor _, value := range values {total += value}\nfmt.Println(total)'),'10\n'],
      write:['遍历练习题数 5、12、9，只累加至少 9 题的记录，最后显示 21。',goProgram('counts := []int{5, 12, 9}\ntotal := 0\nfor _, count := range counts {if count >= 9 {total += count}}\nfmt.Println(total)'),'21\n']},
    {title:'把计算写成函数',objective:'通过明确的参数和返回值复用计算过程。',keyword:'return',
      paragraphs:['同样的计算要用很多次时，可以给它起名字，写成函数。函数接收输入、完成计算、返回结果，和把一段重复的手工过程交给一个小工具类似。','示例中的 amount 接收 price 和 count 两个整数，右括号后的 int 表示返回整数。return 把乘积交回 main 中的调用位置，再由 fmt.Println 把结果显示出来。','定义函数不等于调用函数，程序从 main 开始，遇到 amount 才进入计算。先看参数传进了什么，再看 return 返回了什么；不要把函数内部显示结果和返回结果混为一谈。'],
      example:goProgram('fmt.Println(amount(7, 6))','func amount(price int, count int) int {return price * count}'),expectedOutput:'42\n',tokens:[['func','定义函数'],['price int','整数参数'],['return','返回计算结果']],quiz:['右括号后面的 int 说明什么？',['循环次数','返回值的类型','函数名字'],1,'它说明函数会返回一个整数。'],tip:'参数按调用顺序传入，return 的值要符合声明的返回类型。',
      practice:['amount 增加固定运费 4，输出 46。',goProgram('fmt.Println(amount(7, 6))','func amount(price int, count int) int {return price * count}'),goProgram('fmt.Println(amount(7, 6))','func amount(price int, count int) int {return price * count + 4}'),'46\n'],
      check:['remaining 应计算剩余金额，修正运算符。',goProgram('fmt.Println(remaining(90, 25))','func remaining(budget int, spent int) int {return budget + spent}'),goProgram('fmt.Println(remaining(90, 25))','func remaining(budget int, spent int) int {return budget - spent}'),'65\n'],
      write:['写 double 函数接收一个 int，返回它的两倍；在 main 中显示 double(9)。',goProgram('fmt.Println(double(9))','func double(value int) int {return value * 2}'),'18\n']}
  ]],
  ['组合数据做小工具',[
    {title:'用结构体描述一条记录',objective:'将相关字段放进 struct，并读取具体字段。',keyword:'struct',
      paragraphs:['一条学习记录不只有时长，还可能有课程名称。把相关信息放在一起，可以减少两个列表互相对不上的问题；struct 就是 Go 描述这种组合数据的一种方式。','type Session struct 为这种结构起名，Title string 表示标题是文字，Minutes int 表示时长是整数。创建记录时按字段填写，用点号读取某个字段，就能清楚知道正在使用哪份信息。','结构体本身只约定字段，不会自动计算总时长，也不会保存到数据库。本节的记录只存在于当前程序运行期间；先学会组织和读取，再把它放进切片处理多条记录。'],
      example:goProgram('session := Session{Title:"变量", Minutes:20}\nfmt.Println(session.Title)\nfmt.Println(session.Minutes)','type Session struct {Title string; Minutes int}'),expectedOutput:'变量\n20\n',tokens:[['struct','把多个相关字段组合起来'],['Title string','标题字段的类型'],['session.Minutes','读取当前记录的时长']],quiz:['struct 会自动把记录存进数据库吗？',['会','不会','只有标题会'],1,'它描述内存中的数据结构，持久化需要另外实现。'],tip:'字段名区分大小写，创建和读取时要保持一致。',
      practice:['把记录的时长改为 35，只输出时长。',goProgram('item := Session{Minutes:20}\nfmt.Println(item.Minutes)','type Session struct {Minutes int}'),goProgram('item := Session{Minutes:35}\nfmt.Println(item.Minutes)','type Session struct {Minutes int}'),'35\n'],
      check:['读取时字段名字写错了，修复后显示“函数”。',goProgram('item := Session{Title:"函数"}\nfmt.Println(item.title)','type Session struct {Title string}'),goProgram('item := Session{Title:"函数"}\nfmt.Println(item.Title)','type Session struct {Title string}'),'函数\n'],
      write:['定义 Product 结构体，含整数 Price 和 Count；创建单价 8、数量 7 的商品，输出总价 56。',goProgram('item := Product{Price:8,Count:7}\nfmt.Println(item.Price * item.Count)','type Product struct {Price int; Count int}'),'56\n']},
    {title:'按名字查找数据',objective:'用 map 查询对应值，并区分缺失与零值。',keyword:'map',
      paragraphs:['想按课程名查学习时长时，不必每次从头翻完整个列表。map 把一个键和一个值对应起来；本例用文字课程名作为键，用整数分钟数作为值，像一本小索引。','map[string]int 说明键是 string、值是 int。使用 minutes, ok := records["Java"] 时，minutes 得到对应数字，ok 表示有没有这个键，两者负责回答不同的问题。','只读取数字时，缺少的键也会得到 0，所以不能靠 0 判断是否存在。某门课确实可能记录了 0 分钟；需要分清“存在但为零”和“没有记录”时，一定检查 ok。'],
      example:goProgram('records := map[string]int{"Java":30,"Go":0}\nminutes, ok := records["Go"]\nfmt.Println(minutes, ok)'),expectedOutput:'0 true\n',tokens:[['map[string]int','文字键对应整数值'],['records["Go"]','按键查询'],['ok','该键是否确实存在']],quiz:['查到 0 一定说明键不存在吗？',['一定','不一定，还应看 ok','map 不能存 0'],1,'存在的键也可以对应 0，需要额外检查是否存在。'],tip:'查找不存在的键得到零值，使用第二个返回值判断存在与否。',
      practice:['查找 Java 的记录并显示分钟数与是否存在。',goProgram('records := map[string]int{"Java":30}\nminutes, ok := records["Go"]\nfmt.Println(minutes, ok)'),goProgram('records := map[string]int{"Java":30}\nminutes, ok := records["Java"]\nfmt.Println(minutes, ok)'),'30 true\n'],
      check:['Python 没有记录时应显示“暂无记录”，当前分支写反了。',goProgram('records := map[string]int{"Go":0}\n_, ok := records["Python"]\nif ok {fmt.Println("暂无记录")} else {fmt.Println("已有记录")}'),goProgram('records := map[string]int{"Go":0}\n_, ok := records["Python"]\nif !ok {fmt.Println("暂无记录")} else {fmt.Println("已有记录")}'),'暂无记录\n'],
      write:['创建 map 保存“练习”12、“阅读”18，用这两个键取值相加，显示 30；不遍历 map。',goProgram('counts := map[string]int{"练习":12,"阅读":18}\nfmt.Println(counts["练习"] + counts["阅读"])'),'30\n']},
    {title:'小项目：汇总已完成学习',objective:'组合结构体、切片、条件和函数统计实际时长。',keyword:'range',
      paragraphs:['把前面的知识连起来，做一个小型学习记录统计器。每条记录包含时长和是否完成，先设定统计规则：只累计已完成的记录，不能把计划中的时间也当作实际学习。','下面的 total 接收 Session 切片，用 range 逐项读取。遇到 Done 为 true 才把 Minutes 加进 sum，最后返回总和；在运行前可以先手算 20 加 15，未完成的 40 不参与。','学完后要检查边界：空列表返回 0，全部未完成也返回 0。如果记录允许填写负数，还应增加大于 0 的条件；独立练习会要求处理这个情况，而不是只换一个标题。'],
      example:goProgram('items := []Session{{20,true},{40,false},{15,true}}\nfmt.Println(total(items))','type Session struct {Minutes int; Done bool}\nfunc total(items []Session) int {sum:=0;for _, item:=range items {if item.Done {sum+=item.Minutes}};return sum}'),expectedOutput:'35\n',tokens:[['[]Session','多条学习记录'],['item.Done','本条记录是否完成'],['sum += item.Minutes','累加本条记录的分钟数']],quiz:['未完成的 40 分钟应该计入吗？',['应该','不应该','只计一半'],1,'统计实际完成时间，需要检查完成状态。'],tip:'累计初值为 0；判断完成后再相加，最后统一返回。',
      practice:['加上完成状态判断，忽略未完成的 50 分钟。',goProgram('fmt.Println(total([]Session{{10,true},{50,false},{20,true}}))','type Session struct {Minutes int;Done bool}\nfunc total(items []Session) int {sum:=0;for _,item:=range items {sum+=item.Minutes};return sum}'),goProgram('fmt.Println(total([]Session{{10,true},{50,false},{20,true}}))','type Session struct {Minutes int;Done bool}\nfunc total(items []Session) int {sum:=0;for _,item:=range items {if item.Done {sum+=item.Minutes}};return sum}'),'30\n'],
      check:['空列表应得到 0，修正初值而不增加特殊分支。',goProgram('fmt.Println(total([]Session{}))','type Session struct {Minutes int;Done bool}\nfunc total(items []Session) int {sum:=5;for _,item:=range items {if item.Done {sum+=item.Minutes}};return sum}'),goProgram('fmt.Println(total([]Session{}))','type Session struct {Minutes int;Done bool}\nfunc total(items []Session) int {sum:=0;for _,item:=range items {if item.Done {sum+=item.Minutes}};return sum}'),'0\n'],
      write:['独立实现 total，只累计已完成且时长大于 0 的记录。用 25 已完成、-5 已完成、40 未完成验证，输出 25。',goProgram('fmt.Println(total([]Session{{25,true},{-5,true},{40,false}}))','type Session struct {Minutes int;Done bool}\nfunc total(items []Session) int {sum:=0;for _,item:=range items {if item.Done && item.Minutes>0 {sum+=item.Minutes}};return sum}'),'25\n']}
  ]],
  ...goCore
],depthLessons),{stages:goStages});
export const programmingCourses = [python, clang, javascript, sql, typescript, golang, course(...cppDefinition), course(...csharpDefinition), course(...rustDefinition), ...libraryDefinitions.map(definition => course(...definition))];
