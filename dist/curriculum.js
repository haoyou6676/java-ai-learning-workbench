import { lessons as intro } from './lesson.js';
import foundations from './curriculum-foundations.js';
import oopBasics from './curriculum-oop-basics.js';
import oopModels from './curriculum-oop-models.js';
import teaching from './beginner-teaching.js';
import { codeExercise } from './code-exercises.js';
import existingWriting, { repairIntroTask } from './writing-exercises.js';
import coreBasics, { writing as coreBasicsWriting } from './curriculum-core-basics.js';
import coreTools, { writing as coreToolsWriting } from './curriculum-core-tools.js';
import threading, { writing as threadingWriting } from './curriculum-threading.js';
import concurrency, { writing as concurrencyWriting } from './curriculum-concurrency.js';
import network, { writing as networkWriting } from './curriculum-network.js';
import project from './curriculum-project.js';
import metadata, { patternMatching } from './curriculum-metadata.js';
import explanations from './java-explanations.js';
import concepts from './java-concepts.js';
import exampleNotes from './java-example-notes.js';
import lessonFormat from './java-lesson-format.js';
import { javaTheory } from './java-theory.js';
import foundationTheory from './java-theory-foundations.js';
import objectTheory from './java-theory-objects.js';
import libraryTheory from './java-theory-library.js';
import projectTheory from './java-theory-project.js';
import publicPractice from './java-public-practice.js';
import { bookReadings } from './java-book-readings.js';
import { chapterChallenges } from './java-chapter-challenges.js';
import { bookLabs } from './java-book-labs.js';
import { javaReasoning } from './java-reasoning.js';
import { javaKnowledge } from './java-knowledge.js';
import { choiceHintsFor } from './java-choice-hints.js';
import { javaReadings } from './java-reading-map.js';
import { javaStudyRoutes, chapterRevisit } from './java-study-routes.js';
import { chapterReview } from './java-chapter-review.js';
import { transferPrompts } from './java-transfer-prompts.js';

const earlyReadings = new Set(['J01', 'J04-1', 'J06-1', 'J07-1', 'J07-3', 'J08-1', 'J12-3', 'J16-1', 'J16-3', 'J25-1']);
import { restoreJavaProgress } from './course-progress.js';
export { resolveJavaLesson } from './course-progress.js';

const writing = { ...existingWriting, ...coreBasicsWriting, ...coreToolsWriting, ...threadingWriting, ...concurrencyWriting, ...networkWriting };
const theoryAdditions = { ...foundationTheory, ...objectTheory, ...libraryTheory, ...projectTheory };

const firstLesson = {
  ...intro[0],
  title: '写出第一张 Java 名片',
  subtitle: '写两行输出，再亲手修好一个小错误。',
  duration: '约 10 分钟',
  objective: '用两条输出语句，做一张学习名片。',
  example: 'System.out.println("姓名：小禾");\nSystem.out.println("正在学习：Java");',
  tokens: [['System.out.println', '显示括号里的内容，再换行。'], ['"姓名：小禾"', '英文双引号圈住要显示的文字。'], [';', '英文分号结束一条语句。']],
  quiz: { question: '交换两条 println 的位置，会发生什么？', choices: ['输出的两行也交换', '两行合成一行', '输出不变'], answer: 0, explanation: '这里的语句从上到下执行，每次输出后换行。' },
  checks: [{
    title: '让名片正常显示', description: '先运行一次。根据第一条报错修正代码，再运行，看看名片能否分两行显示。',
    starter: 'System.out.println("姓名：小雨")\nSystem.out.println("正在学习：Java");',
    target: '姓名：小雨\n正在学习：Java\n',
    explanation: '第一行的右括号只表示这次调用的参数到此结束，语句还需要英文分号。换到源码的下一行并不会自动补分号。',
    hints: ['对照两行的结尾。', '第一行末尾缺少结束标记。', '在第一行的右括号后补上英文分号。'],
    answer: 'System.out.println("姓名：小雨");\nSystem.out.println("正在学习：Java");'
  }],
  takeaway: '我能按顺序输出两行文字，也能根据提示检查语句结尾。'
};
writing.J01 = {
  title: '写一条两行学习留言', printCount: 2, description: '写两条输出语句。第一行写学习目标，第二行写今天的行动，文字和标点见下方。',
  starter: '', scaffoldNote: existingWriting.J01.scaffoldNote,
  target: '目标：学会 Java\n今天：写第一段代码\n',
  hints: ['用两条 println，每条输出一行。', '把目标放在第一条语句的英文双引号里。', '检查第二条的文字和两行末尾的英文分号。'],
  answer: 'System.out.println("目标：学会 Java");\nSystem.out.println("今天：写第一段代码");',
  explanation: '两条语句依次执行。println 在显示文字后会换行。'
};


const introductoryTerms = {
  J01: [
    ['输出与 println', '输出就是把结果显示出来。System.out.println("你好") 显示括号里的文字，再换到下一行；双引号本身不会显示。'],
    ['字符串', '用来表示一段文字，代码里用英文双引号包住，例如 "姓名：小禾"。引号里的内容按文字处理，不当作命令执行。'],
    ['语句与分号', '语句是一条要执行的指令。本课的输出语句以英文分号结束；漏掉分号会使程序无法通过编译。']
  ],
  J05: [
    ['变量', '用名字保存并读取数据。int pages = 12 创建名为 pages 的变量，之后写 pages 就是在读取它当前保存的整数。'],
    ['int', 'Java 保存整数的一种类型。int pages 表示 pages 用来保存整数，不能直接把 "十二" 这样的文字赋给它。'],
    ['声明与初始化', '声明是创建变量并写明类型和名字；初始化是第一次给它值。int pages = 12 把这两件事写在同一条语句中。'],
    ['变量名与固定文字', 'println(pages) 读取变量的值；println("pages") 显示固定文字 pages。是否加双引号，会改变这段代码的含义。']
  ],
  J06: [
    ['String', 'Java 用来保存文字的类型，首字母 S 要大写。String name = "小禾" 创建文字变量，name 是名字，"小禾" 是它保存的内容。'],
    ['字符串拼接', '把几段文字接成一段。"你好，" + name 会读取 name 的内容并接在问候后面；这里的 + 做文字连接，不是整数加法。'],
    ['固定文字与变量', '引号中的 "你好，" 是固定内容，不加引号的 name 是变量。修改 name 后，重新执行同一条拼接语句就能向新名字问好。']
  ],
  J07: [
    ['重新赋值', '把新的值保存到已经存在的变量。count = 5 会把 count 的当前值改为5，不是再创建一个叫 count 的变量。'],
    ['声明和更新的区别', '第一次创建时写 int count = 2；更新它时只写 count = 5。同一作用域内重复写 int count 会发生同名声明错误。'],
    ['赋值顺序', '等号右边先计算，再存到左边。count = count + 3 先读取旧值、加3，最后更新 count；已打印出来的文字不会随变量变化。']
  ],
  J08: [
    ['表达式', '能计算出一个值的一段代码。price * quantity 读取两个变量并相乘，结果可以保存到另一个变量里。'],
    ['算术运算', '+、-、* 分别是加、减、乘。两个整数用 / 相除时向零舍去小数，7 / 2 得到3；% 取余数，7 % 2 得到1。'],
    ['运算优先级', '先算乘、除和求余，再算加、减。需要改变顺序时加括号，例如 (2 + 3) * 4 先算括号内，结果是20。']
  ]
};

export const stages = ['编程入门', '面向对象', 'Java 核心常用能力', '并发与网络编程', '项目实战与交付'];
export const chapters = [
  { number: 1, title: '第一个 Java 程序', stage: 1, summary: '输出文字、执行顺序与错误检查。', lessons: [firstLesson] },
  { number: 2, title: '变量与基本运算', stage: 1, summary: '保存、读取和更新数据。', lessons: intro.slice(4) },
  ...foundations.filter(chapter => chapter.number >= 3 && chapter.number <= 9),
  ...oopBasics,
  ...oopModels,
  ...coreBasics,
  ...coreTools,
  ...threading,
  ...concurrency,
  ...network,
  ...project,
  metadata,
  patternMatching
];
export const lessons = chapters.flatMap(chapter => chapter.lessons.map((lesson, index) => ({
  ...lesson,
  chapter: chapter.number,
  stage: chapter.stage,
  chapterTitle: chapter.title,
  writing: lesson.writing || writing[chapter.number > 2 ? `J${String(chapter.number).padStart(2, '0')}-${index + 1}` : lesson.id],
  ...(chapter.number === 2 ? { checks: lesson.checks.map((task, variant) => repairIntroTask(task, lesson.id, variant)) } : {}),
  ...(chapter.number > 2 ? {
    id: `J${String(chapter.number).padStart(2, '0')}-${index + 1}`,
    workshop: true,
    ...(teaching[`J${String(chapter.number).padStart(2, '0')}-${index + 1}`] || {}),
    subtitle: teaching[`J${String(chapter.number).padStart(2, '0')}-${index + 1}`]?.subtitle || lesson.subtitle || chapter.summary,
    duration: '约 15–25 分钟',
    tag: chapter.title,
    sources: chapter.sources,
    practice: chapter.stage >= 2 ? lesson.practice : codeExercise(lesson.practice, `J${String(chapter.number).padStart(2, '0')}-${index + 1}`, 'practice', teaching[`J${String(chapter.number).padStart(2, '0')}-${index + 1}`]?.objective || lesson.objective),
    checks: [chapter.stage >= 2 ? lesson.check : codeExercise(lesson.check, `J${String(chapter.number).padStart(2, '0')}-${index + 1}`, 'check', teaching[`J${String(chapter.number).padStart(2, '0')}-${index + 1}`]?.objective || lesson.objective)]
  } : {})
}))).map(lesson => {
  const detail = explanations[lesson.id] || lesson;
  const theory = javaTheory[lesson.id];
  const addition = theoryAdditions[lesson.id];
  const originalParagraphs = detail.paragraphs || lesson.paragraphs;
  const paragraphs = theory ? theory.sections.flatMap(([, ...body]) => body) : [...originalParagraphs, ...(addition?.[1] || [])];
  let paragraphIndex = 0;
  const definitions = theory ? theory.sections.map(([title, ...body]) => {
    const point = [title, body[0], paragraphIndex];
    paragraphIndex += body.length;
    return point;
  }) : [...(lesson.conceptDefinitions || concepts[lesson.id]), ...(addition ? [[addition[0], addition[1][0], originalParagraphs.length]] : [])];
  const theoryChecks = theory?.checks || addition?.[2].map(([topic, question, answer, first, second, third, explanation, code]) => {
    const choices = [first, second, third];
    // Use two bits of a stable hash, not a repeating A → B → C → D key.
    // The reader, the offline edition and the handout must agree on the order.
    const hash = [...question].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619), 2166136261);
    const position = hash >>> 30;
    choices.splice(position, 0, answer);
    return [topic, question, choices, position, explanation, code];
  });
  const [sections, heading, ...reading] = bookReadings[lesson.id];
  if (earlyReadings.has(lesson.id)) {
    definitions.forEach(([title, definition, start], index) => {
      definitions[index] = [title, definition, start + reading.length];
    });
    definitions.unshift([heading, reading[0], 0]);
    paragraphs.unshift(...reading);
  } else {
    definitions.push([heading, reading[0], paragraphs.length]);
    paragraphs.push(...reading);
  }
  const review = chapterReview[lesson.chapter];
  if (review.lesson === lesson.id) {
    const [title, ...body] = review.section;
    definitions.push([title, body[0], paragraphs.length]);
    paragraphs.push(...body);
  }
  const reasoning = javaReasoning[lesson.id];
  if (reasoning) {
    definitions.push([reasoning[0], reasoning[1], paragraphs.length]);
    paragraphs.push(reasoning[1]);
  }
  const textbookSources = sections.split(',').map(section => {
    const [chapter, part] = section.split('.');
    return { title: 'Eck 大学 Java 教材 · §' + section, url: 'https://math.hws.edu/javanotes/c' + chapter + '/s' + part + '.html' };
  });
  const chapter = chapters.find(item => item.number === lesson.chapter);
  const finalId = chapter.number <= 2 ? chapter.lessons.at(-1).id : 'J' + String(chapter.number).padStart(2, '0') + '-' + chapter.lessons.length;
  const isChapterEnd = lesson.id === finalId;
  const challenge = isChapterEnd ? chapterChallenges[chapter.number] : null;
  const [exampleTitle, conceptLines] = lessonFormat[lesson.id] || [];
  const sourceLines = lesson.example.split('\n');
  const conceptExamples = (theoryChecks ? definitions.map(() => []) : lesson.conceptExamples) || definitions.map((_, index) => {
    const range = conceptLines?.[index];
    if (range == null) return [];
    const code = String(range).split(',').map(part => {
      const [first, last = first] = part.split('-').map(Number);
      const lines = sourceLines.slice(first - 1, last);
      const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^\s*/)[0].length));
      return lines.map(line => line.slice(indent)).join('\n');
    }).join('\n// …\n');
    return [{ code }];
  });
  const notes = new Map(lesson.exampleNotes || exampleNotes[lesson.id]);
  const annotate = (code, offset = 0) => code.split('\n').map((line, index) => {
    const note = notes.get(offset + index + 1);
    return note ? line.trimEnd() + '  // ' + note : line;
  }).join('\n');
  const annotated = annotate(lesson.example);
  const guidedSource = lesson.workshop ? annotated : 'public class Main {\n    public static void main(String[] args) {\n' + annotated.split('\n').map(line => '        ' + line).join('\n') + '\n    }\n}';
  const questions = challenge ? [...theoryChecks, challenge.check, review.check] : theoryChecks;
  // Keep each small definition in the actual reading, not just in an AI prompt
  // or an optional glossary. Rebuild ranges after inserting the explanations.
  const readingText = [];
  const knowledgePoints = [];
  const readingPlan = javaReadings[lesson.id];
  const byTitle = new Map(definitions.map(([title], index) => [title, index]));
  const ordered = readingPlan.order.map(name => byTitle.get(name));
  if (ordered.length !== definitions.length || ordered.includes(undefined) || new Set(ordered).size !== definitions.length) {
    throw new Error(lesson.id + ': 阅读顺序必须完整覆盖本课的每个小节');
  }
  const readingConcepts = ordered.map(index => {
    const [title, definition, first] = definitions[index];
    const start = readingText.length;
    readingText.push(...paragraphs.slice(first, definitions[index + 1]?.[2] ?? paragraphs.length));
    for (const [anchor, term, detail] of javaKnowledge[lesson.id] || []) {
      if (anchor !== title) continue;
      knowledgePoints.push({anchor, term, detail, paragraph:readingText.length});
      readingText.push(`${term}：${detail}`);
    }
    return {title, definition, start, end:readingText.length};
  });
  return {
    ...lesson,
    ...detail,
    reading:readingPlan,
    paragraphs: readingText,
    knowledgePoints,
    studyRoute: javaStudyRoutes[lesson.id],
    chapterRevisit: isChapterEnd ? chapterRevisit[lesson.chapter] : null,
    reasoning: reasoning && {question:reasoning[2], solution:reasoning[3]},
    theoryChecks: questions,
    choiceHints: choiceHintsFor(lesson.id, questions),
    chapterChallenge: challenge,
    openTransfer: isChapterEnd ? transferPrompts[chapter.number] : null,
    bookLab: bookLabs[lesson.id],
    publicPractice: publicPractice[lesson.id],
    knowledgeFirst: true,
    conceptOverview: false,
    conceptExamples,
    solvedExample: lesson.solvedExample || exampleTitle,
    terms: lesson.knowledgeFirst ? readingConcepts.map(({title, definition}) => [title, definition]) : lesson.terms || introductoryTerms[lesson.id],
    guidedExample: true,
    guidedSource,
    ...(lesson.exampleExcerpt ? {exampleExcerpt:annotate(lesson.exampleExcerpt, lesson.example.slice(0, lesson.example.indexOf(lesson.exampleExcerpt)).split('\n').length - 1)} : {}),
    lab: lesson.lab || {
      title: '改动一个条件，再观察结果',
      steps: ['下载示例 Main.java，在本机运行一次。', `将 ${detail.variation.from} 改为 ${detail.variation.to}`, '先预测输出，再运行核对。'],
      verify: detail.variation.explanation
    },
    sources: [...new Map([...(theory?.sources || []), ...(lesson.sources || []), ...textbookSources].map(source => [source.url, source])).values()],
    concepts: readingConcepts,
    variation: {
      ...detail.variation,
      code: lesson.example.replace(detail.variation.from, () => detail.variation.to)
    }
  };
});

// Earlier versions saved answers by prompt, never by A/B/C/D. These three
// questions changed wording only. Keep the choice, preferring any newer answer.
const revisedPrompts = [
  ["J09-2", "构造器已有 \"A\"，取出 String 文本后再 append(\"B\")。旧字符串是什么？", "StringBuilder 里已有 \"A\"。先用 toString() 取出一份字符串，再调用 append(\"B\")。先前取出的字符串是什么？"],
  ["J04-3", "姓名与年龄各占一行，姓名内可能有空格。哪种写法有一致的字段边界？", "姓名和年龄各占一行，姓名里可能有空格。怎样读才能保留完整姓名，又能正确读出年龄？"],
  ["J23-3", "哪个场景通常更受益？", "用 Java 21 的虚拟线程处理任务，下面哪种场景通常更能受益？"]
];
export function javaProgress(saved) {
  const progress = restoreJavaProgress(saved, lessons);
  if (!progress) return progress;
  for (const [id, previous, prompt] of revisedPrompts) {
    const index = lessons.findIndex(lesson => lesson.id === id);
    const entry = progress.courses[index];
    const answers = entry?.theoryAnswers;
    if (!answers || !Object.hasOwn(answers, previous)) continue;
    const theoryAnswers = { ...answers };
    if (!Object.hasOwn(answers, prompt)) theoryAnswers[prompt] = answers[previous];
    delete theoryAnswers[previous];
    progress.courses[index] = { ...entry, theoryAnswers };
  }
  return progress;
}
