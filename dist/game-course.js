import first from './game-lessons-1.js';
import middle from './game-lessons-2.js';
import last from './game-lessons-3.js';
import { theoryHandout } from './programming-theory.js';

export const stages = ['AI 协作与最小游戏', '数学与玩法原型', '游戏系统与数据结构', '完成可玩体验', '测量与玩家测试', '发布与作品集'];
const weeks = ['第1—2周', '第3—4周', '第5—6周', '第7—8周', '第9—10周', '第11—12周'];
const optionalJava = {
  G02: [{label:'可跳过：Java 变量概念对照',href:'#lesson=J05',note:'只在变量概念不清楚时回看；本课直接教 GDScript，不照抄 Java 写法。'}],
  G10: [{label:'可跳过：数组遍历与统计',href:'#lesson=J08-2',note:'只对照数据结构思路，GDScript 语法以本课为准。'}],
  G12: [{label:'可跳过：资源关闭与异常',href:'#lesson=J15-3',note:'对照失败后的收尾思路；Godot 存档操作仍按本课说明完成。'}]
};
export const lessons = [...first, ...middle, ...last].map((lesson, index) => ({
  ...lesson, workshop: true, chapter: lesson.stage, chapterTitle: stages[lesson.stage - 1],
  tag: weeks[lesson.stage - 1], duration: '第' + (Math.floor(index / 2) + 1) + '周 · 本课约5小时',
  prerequisites: [...(lesson.prerequisites || []), ...(optionalJava[lesson.id] || [])],
  checks: [lesson.check], takeaway: lesson.deliverable,
  writing: { scaffoldNote: '从空白完成这道新题。仅在题目明确说明时保留尚未教授的引擎框架。', ...lesson.writing }
}));
export const chapters = stages.map((title, index) => ({
  number: index + 1, stage: index + 1, title: weeks[index] + ' · 每周约10小时',
  lessons: lessons.filter(lesson => lesson.stage === index + 1)
}));

// Evidence is the student's self-review, never an engine execution or an AI grade.
export function reviewGameTask(task, phase) {
  const issues = [];
  if (!phase.code?.trim()) issues.push('先写下你的实现或方案。');
  else if (task.starter.trim() && phase.code.trim() === task.starter.trim()) issues.push('当前仍是起始稿，请完成题目要求的修改。');
  if (task.probe && phase.probe !== task.probe.answer) issues.push('先完成网页推演题，并对照解释检查。');
  task.rubric.forEach((criterion, index) => {
    const item = phase.review?.[index];
    if (!item?.met || !item.evidence?.trim()) issues.push('待自查：' + criterion);
  });
  return { passed: issues.length === 0, status: phase.assisted ? 'with-help' : 'independent', issues };
}

export function lessonMarkdown(lesson) {
  return ['# ' + lesson.title, lesson.objective, lesson.duration, '建议默认：Godot 4.7 稳定版分支 / 2D / GDScript。不是必须先学完 Java 或 408。',
    '## 理论讲义', ...lesson.paragraphs,
    '## 术语', ...lesson.terms.map(([word, meaning]) => word + '：' + meaning),
    ...theoryHandout([['概念检查', lesson.quiz.question, lesson.quiz.choices, lesson.quiz.answer, lesson.quiz.explanation]]),
    '## 按需先修', ...(lesson.prerequisites || []).map(p => p.label + '：' + p.note + ' ' + p.href),
    '## AI 与你如何分工', lesson.ai,
    '## 看例子', lesson.example, lesson.exampleNote,
    ...[['跟着试一试', lesson.practice], ['自己改', lesson.checks[0]], ['独立应用', lesson.writing]].flatMap(([name, task]) => [
      '## ' + name + '：' + task.title, task.description, '起始稿：\n' + (task.starter || '空白，由你独立完成。'),
      '验收量规：', ...task.rubric.map(c => '- ' + c), '提示与参考答案请按需在网页的小光教练中查看。'
    ]), '## 项目实践', lesson.lab.title, ...lesson.lab.steps.map((s, i) => (i + 1) + '. ' + s),
    '验收：' + lesson.lab.verify, '交付物：' + lesson.deliverable,
    '网页只验证概念选择题；代码、设计及外部项目证据是学习者自查，本站没有执行 Godot 或验证发布结果。',
    ...lesson.sources.map(s => s.title + ' ' + s.url)].join('\n\n');
}
