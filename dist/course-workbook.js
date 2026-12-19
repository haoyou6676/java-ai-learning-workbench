import { subject } from './course-authoring.js';
import { followupWorkshops } from './course-paths-workshops.js';
import { assessments } from './course-paths-assessment.js';
import { topicReadings } from './course-paths-readings.js';
import { workedFiles } from './course-paths-examples.js';
import { chapterCases } from './course-paths-cases.js';
import { appliedQuizzes } from './course-paths-quiz.js';
import { developmentTheory } from './course-paths-development-theory.js';
import { technicalSubjects, technicalTopics } from './course-paths-technical.js';
import { projectMaterials, worksheetLabs } from './course-paths-projects.js';

const scenarioQuestions = new Map([
  ['任务合同', '学生说“帮我安排复习”。要在动手前约定助手能用哪些材料、交付什么、何时停止，应先写哪一项？'],
  ['种子', '比较两种采样设置时，希望两张图从同一份初始噪声出发，需要固定哪一项？'],
  ['导航栈', '从课表进入课程详情，再按返回回到课表。什么结构记住了这两页的先后顺序？'],
  ['度量值', '在 Power BI 中切换班级筛选后，通过率要按当前班级重新计算。应该创建哪一种？'],
  ['学习率', '用梯度下降更新参数。梯度不变时，想把本轮更新的步长减半，应把哪个量减半？'],
  ['相似度', '要按方向接近的程度给两个非零向量打分，哪一项是这里需要计算的量？'],
  ['团队协作', '在一份虚构的交班记录中，几位专业人员要交换观察、明确谁负责跟进。这里考查哪种能力？'],
]);

function appliedQuestion([question, answer, distractorA, distractorB, explanation], position) {
  const choices = [distractorA, distractorB];
  choices.splice(position, 0, answer);
  return [question, choices, position, explanation];
}

export function workbook(id, name, description, category, textbook, setup, chapters) {
  let number = 0;
  let extraNumber = 0;
  const groups = chapters.map(([chapter, ...entries], chapterIndex) => {
    const extras = chapterCases[id]?.[chapterIndex] || [];
    // Keep existing lesson links and leave each chapter's closing task at the end.
    const ordered = chapterIndex === chapters.length - 1
      ? [...entries.slice(0, -1), ...extras, entries.at(-1)] : [...entries, ...extras];
    return [chapter, ordered.map(entry => {
      const [title, points, [input, method, result], [mistake, fix, proof], transfer] = entry;
      const reading = topicReadings.get(title) || textbook;
      const definitions = points.map(([term, detail]) => [term, detail.match(/^[^。！？]+[。！？]?/u)[0]]);
      const keywords = definitions.map(([term]) => term);
      const correct = (number + extraNumber) % keywords.length;
      const example = '1. 材料　' + input + '\n2. 做法　' + method + '\n3. 核对　' + result;
      const lessonId = extras.includes(entry) ? id + '-lab-' + (++extraNumber) : id + '-' + (++number);
      const topic = technicalSubjects.has(id) ? technicalTopics[title] : undefined;
      const rule = developmentTheory[lessonId] || topic?.rule;
      const sections = rule ? [...points, rule] : points;
      const appliedQuiz = appliedQuizzes[lessonId] || topic?.quiz;
      const worksheetLab = worksheetLabs[lessonId];
      const [assignment, solution, check] = worksheetLab?.exercise || transfer;
      return {
        id: lessonId, title, objective: '理解' + keywords.slice(0, 3).join('、') + '，完成本课练习。',
        paragraphs: sections.map(([, detail]) => detail),
        concepts: sections.map(([title, detail], index) => ({title, definition: definitions[index]?.[1] || detail, start: index, end: index + 1})),
        conceptExamples: [], conceptOverview: false,
        supportFiles: workedFiles[title],
        worksheetLab,
        figures: title === '让生成的 Excel 工作簿在软件里经得起检查' ? [
          ['/office-class-filter.png', '① 在 Excel 打开工作簿，点“班级”表头右侧红框内的箭头，取消全选，只勾选“二班”。'],
          ['/office-class-result.png', '② 点确定后只显示二班 18 人。行号从 1 跳到 3，其他行仍在表内；清除筛选即可恢复。'],
        ] : title === '保持 Word 报告的样式、表格与来源可追溯' ? [
          ['/office-word-heading.png', '① 选中报告标题，在 Word 的“开始 → 样式”中点红框里的“标题 1”。'],
          ['/office-word-outline.png', '② 在“视图”打开导航窗格，切到“标题”。能看到“班级人数简报”，说明它已进入文档结构。'],
        ] : undefined,
        example, expectedOutput: result + '\n', exampleFocus: '用给定材料走一遍，再用最后一行核对结果。',
        keyword: keywords[correct], tokens: definitions, tip: fix, textbook: reading,
        sources: reading.url !== textbook.url ? [reading, textbook] : [textbook],
        quiz: appliedQuiz ? appliedQuestion(appliedQuiz, correct % 3) : [scenarioQuestions.get(keywords[correct]) || '哪项对应这条说明？' + definitions[correct][1], keywords, correct, points[correct][1]],
        quizRevision: appliedQuiz ? 'applied-v1' : undefined,
        practice: ['按示例推演并核对结果。', input, example, result + '\n'],
        check: ['辨析这项做法：“' + mistake + '” 写下改法和依据。', mistake, fix, (proof === result ? fix : proof) + '\n'],
        write: [assignment, solution, check + '\n'],
        lab: {title, steps: [input, method, assignment], verify: check},
      };
    })];
  });
  const final = groups.at(-1)[1].at(-1);
  const { quiz, quizRevision, project } = assessments[id];
  const [question, answer, ...alternatives] = quiz;
  final.write = [project[0], project[1], project[2] + '\n'];
  final.projectMaterials = projectMaterials[id];
  final.lab = {
    title: final.title,
    steps: [
      '下载实操材料，记下使用的文件和环境。用推演完成时，在记录中注明。',
      final.projectMaterials.deliverable,
      '对照验收条件复核，并保存可重复检查的记录。',
    ],
    verify: project[2],
  };
  const choices = [answer, ...alternatives.slice(0, 2)];
  const position = final.quiz[2];
  final.quiz = [question, choices.map((_, i) => choices[(i - position + 3) % 3]), position, alternatives[2]];
  final.quizRevision = quizRevision;
  const milestones = [groups[0], groups[Math.floor(groups.length / 2)], groups.at(-1)];
  return subject(id, name, description, 'practice.txt', setup, textbook.url, groups, {
    category, practiceMode: 'worksheet', level: '案例与实操',
    theoryFirst: Boolean(developmentTheory[final.id]) || technicalSubjects.has(id),
    sources: [textbook], followupWorkshops: followupWorkshops[id],
    completionRoute: {
      outcomes: milestones.map(([, lessons]) => lessons.at(-1).write[0]),
      acceptance: final.lab.verify,
      projectLessonId: final.id,
    },
  });
}

export const reference = (title, url) => ({ title, url });
