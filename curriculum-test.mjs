import assert from 'node:assert/strict';
import { chapters, stages, lessons, javaProgress, resolveJavaLesson } from './dist/curriculum.js';
import { javaKnowledge } from './dist/java-knowledge.js';
import { javaReadings } from './dist/java-reading-map.js';
import { runStatements } from './dist/lesson.js';
import { knowledgeMatch, javaHandout } from './dist/java-study.js';
import { recallCases } from './scripts/java-recall-cases.mjs';
import { publicCases } from './scripts/java-public-cases.mjs';
import { readingCases } from './scripts/java-reading-cases.mjs';
import { detailCases } from './scripts/java-detail-cases.mjs';
import { snippetTokens } from './dist/blank-check.js';
import { recordAttempt, assessTask } from './dist/engine.js';
import { migrateCode } from './dist/code-exercises.js';
import { javaRequest, parseJavaResult, gradeJava, javaReport, runJava, needsJavaInput } from './dist/java-runner.js';

assert.equal(chapters.length, 27);
assert.equal(stages.length, 5);
assert.equal(lessons.length, 82);
const seenChapterQuestions = new Set();
for (const chapter of chapters) {
  const units = lessons.filter(unit => unit.chapter === chapter.number);
  const end = units.at(-1);
  assert.deepEqual(units.filter(unit => unit.chapterChallenge), [end]);
  const available = new Set(lessons.slice(0, lessons.indexOf(end) + 1).map(unit => unit.id));
  for (const id of [...end.chapterChallenge.prerequisites, ...end.openTransfer.lessons]) {
    assert.ok(available.has(id), end.id + ' uses earlier or current theory: ' + id);
  }
  for (const question of [...end.theoryChecks.slice(-2).map(check => check[1]), end.openTransfer.question]) {
    assert.ok(!seenChapterQuestions.has(question), end.id + ' distinct chapter questions');
    seenChapterQuestions.add(question);
  }
  for (const unit of units) assert.ok(unit.sources.some(item => item.url.startsWith('https://math.hws.edu/javanotes/c')), unit.id);
}
assert.equal(seenChapterQuestions.size, 81);

// Check what a student can actually read and search. A definition only in an
// answer, glossary or teacher fixture is not a substitute for a reading anchor.
const javaIds = lessons.map(lesson => lesson.id);
assert.deepEqual(Object.keys(javaKnowledge).sort(), [...javaIds].sort());
assert.deepEqual(Object.keys(recallCases).sort(), [...javaIds].sort());
assert.deepEqual(publicCases.map(test=>test.id), javaIds);
assert.equal(new Set(lessons.map(l=>l.publicPractice.connection)).size, lessons.length);
assert.deepEqual(Object.keys(javaReadings).sort(), [...javaIds].sort());
assert.equal(new Set(lessons.map(l=>l.reading.topic)).size, lessons.length);
assert.equal(new Set(lessons.map(l=>l.reading.opening)).size, lessons.length);
assert.equal(new Set(lessons.map(l=>l.reading.lead)).size, lessons.length);
assert.deepEqual(readingCases.map(test => test.id), javaIds);
// Pre-edit records use the literal question as key, including on a new device
// where no lesson has been opened since an update. Never mutate those records.
{
  const lesson = lessons.find(l => l.id === 'J09-2');
  const old = '构造器已有 "A"，取出 String 文本后再 append("B")。旧字符串是什么？';
  const [, current, choices, key] = lesson.theoryChecks[1];
  const wrong = choices[(key + 1) % choices.length];
  const resume = answers => javaProgress({ lessonIds:[lesson.id], courses:[{theoryAnswers:answers}] }).courses[lessons.indexOf(lesson)].theoryAnswers;
  const previous = Object.freeze({[old]:wrong});
  assert.notEqual(current, old);
  assert.deepEqual(resume(previous), {[current]:wrong});
  assert.deepEqual(resume({...previous, [current]:choices[key]}), {[current]:choices[key]});
  assert.deepEqual(resume(resume(previous)), {[current]:wrong});
  assert.deepEqual(previous, {[old]:wrong});
}
const md = text => text.replace(/<(?=[A-Za-z/!])/g, '&lt;');
const nudges = new Set();
let subtopics = 0, details = 0, links = 0, repairs = 0;
for (const [index, lesson] of lessons.entries()) {
  const { id, studyRoute, knowledgePoints, concepts, paragraphs, chapterRevisit } = lesson;
  assert.equal(knowledgePoints.length, javaKnowledge[id].length, id + ' no orphaned explanations');
  assert.equal(new Set(knowledgePoints.map(k => k.term.toLowerCase())).size, knowledgePoints.length, id + ' unique local index');
  assert.equal(new Set(studyRoute.requires).size, studyRoute.requires.length, id + ' distinct prerequisites');
  if (index) assert.ok(studyRoute.requires.length, id + ' prior knowledge');
  for (const prior of studyRoute.requires) assert.ok(javaIds.slice(0,index).includes(prior), `${id} cannot require ${prior}`);
  for (const [n, text] of paragraphs.entries()) {
    const hit = knowledgeMatch(lesson, text);
    assert.equal(hit?.paragraph, n, id + ' exact reading paragraph: ' + n);
    assert.equal(!!hit.prose, !knowledgePoints.some(entry => entry.paragraph === n));
  }
  for (const [n, {title}] of concepts.entries()) {
    const hit = knowledgeMatch(lesson, title);
    assert.ok(hit?.concept === n || hit?.anchor === title, id + ' exact heading: ' + title);
  }
  const handout = javaHandout(lesson, lessons);
  const split = handout.indexOf('## 参考答案与解析');
  const front = handout.slice(0,split).join('\n\n'), answers = handout.slice(split).join('\n\n');
  // A small worked contrast before the formal definitions. The website, offline
  // reader and Markdown must use exactly the same opening, order and split point.
  const {topic, opening, lead, order, core, columns, rows} = lesson.reading;
  assert.match(topic, /^[^。！？\r\n]{3,22}$/u, id + ' short topic');
  assert.notEqual(topic, lesson.title, id + ' focus should add to the lesson title');
  assert.match(opening, /^[^。！？\r\n]{10,60}[。！？]$/u, id + ' one short learning goal');
  assert.notEqual(opening, lead, id + ' goal and example must be distinct');
  assert.equal(handout[1], '## ' + md(topic), id + ' topic directly after title');
  assert.equal(handout[2], md(opening), id + ' key idea before example');
  assert.equal(lesson.reading, javaReadings[id]);
  assert.equal(readingCases[index].question, lesson.reasoning.question, id + ' keep the condition probe current');
  assert.equal(readingCases[index].anchor, rows[0][0], id + ' keep the opening probe current');
  assert.deepEqual(order, concepts.map(c => c.title), id + ' reading order');
  assert.equal(new Set(order).size, order.length, id + ' no repeated heading');
  assert.ok(Number.isInteger(core) && core >= 2 && core <= 4 && core < concepts.length, id + ' core section count');
  assert.ok(lead.trim().length >= 10 && lead.length <= 125, id + ' focused opening');
  assert.ok(rows.length >= 2 && rows.length <= 4 && new Set(rows.map(pair => JSON.stringify(pair))).size === rows.length, id + ' contrasts');
  const table = handout[handout.indexOf(md(lead)) + 1];
  assert.ok(handout.includes(md(lead)) && table?.includes('| :--- | :--- |'), id + ' preview');
  for (const pair of [columns,...rows]) {
    assert.equal(pair.length,2,id + ' pair');
    for (const [column, cell] of pair.entries()) {
      assert.ok(cell.trim() && cell.length <= 70 && !/[`\r\n]/.test(cell), id + ' short table cell');
      assert.ok(table.includes((pair === columns || column === 1 ? md(cell) : cell).replaceAll('|', '\\|')), id + ' missing table value: ' + cell);
    }
  }
  const deeper = handout.indexOf('## 深入阅读');
  assert.equal(handout[deeper+1], '### ' + md(order[core]), id + ' start of deeper reading');
  assert.ok(deeper > handout.indexOf(table) && handout.indexOf('## 代码示例') > deeper, id + ' lesson sequence');
  if (id === 'J01') {
    const statements = rows.map(([source]) => source).join('\n');
    const output = rows.map(([,value]) => value);
    assert.equal(runStatements(statements).output, output.join('\n') + '\n');
    assert.equal(runStatements(statements.replace('println(', 'print(')).output, output.join('') + '\n');
  }
  const alternative = lesson.reading.compare;
  assert.equal(Boolean(readingCases[index].alternative), !!alternative, id + ' interactive probe');
  if (alternative) {
    const {label, observe, note, columns:cols, rows:changed} = alternative;
    assert.equal(changed.length, rows.length, id + ' same number of steps');
    assert.notDeepEqual(changed, rows, id + ' comparison has an actual change');
    for (const pair of [cols, ...changed]) {
      assert.equal(pair.length, 2, id);
      for (const word of pair) assert.ok(word.trim() && word.length<=70 && !/[`\r\n]/.test(word), id + ' short contrast');
    }
    assert.ok(label.length <= 24 && observe.length <= 48 && note.length <= 48, id + ' brief comparison');
    assert.ok(front.includes(md(label + '：' + note)), id + ' printable comparison');
  }
  const extension = lesson.publicPractice;
  assert.equal(publicCases[index].question, extension.question, id + ' update the local witness when changing the prompt');
  assert.ok(extension.connection.length >= 12 && front.includes(md(extension.connection)) && front.includes(extension.source), id + ' source relationship');
  assert.ok(front.includes(md(extension.question)) && !front.includes(md(extension.explanation)) && answers.includes(md(extension.explanation)), id + ' extension with delayed answer');
  assert.ok(front.includes('随堂自测'), id + ' same self-test label as reader');
  const selfTest = front.indexOf('### 换个条件');
  assert.ok(split > 0 && selfTest > 0, id);
  assert.ok(answers.includes(md(lesson.reasoning.solution)) && !front.includes(md(lesson.reasoning.solution)), id + ' separate answers');
  assert.ok(!handout.join('\n').includes('独立推导') && !handout.join('\n').includes(md(recallCases[id].prompt)), id + ' no extra assessment');
  assert.ok(front.includes('--release ' + (lesson.javaVersion || 17) + ' Main.java'), id + ' matching compiler flags');
  for (const point of concepts) {
    const local = knowledgePoints.filter(k => k.anchor === point.title);
    assert.ok(local.length && point.end - point.start > local.length, id + ' needs main text and explanation: ' + point.title);
    for (const entry of local) {
      const {term, detail, paragraph} = entry;
      assert.ok(point.start <= paragraph && paragraph < point.end, `${id}: ${term}`);
      assert.equal(paragraphs[paragraph], `${term}：${detail}`);
      assert.equal(knowledgeMatch(lesson, term.toLowerCase()), entry, id + ' term search: ' + term);
      assert.ok(front.slice(0,selfTest).includes(md(paragraphs[paragraph])), id + ' readable before any question: ' + term);
    }
    subtopics++;
    details += local.length;
  }
  assert.equal(chapterRevisit?.length || 0, lesson.chapterChallenge ? 2 : 0, id + ' optional chapter review');
  const destinations = [...studyRoute.revisit.map(title => [id,title]), ...chapterRevisit || []];
  assert.equal(destinations.length, lesson.theoryChecks.length, id + ' one reading link per choice question');
  assert.equal(lesson.choiceHints.length, destinations.length, id + ' choices mapped to hints');
  for (const [i,[unit,title]] of destinations.entries()) {
    const source = lessons.slice(0,index + 1).find(l => l.id === unit);
    assert.ok(source?.concepts.some(point => point.title === title), `${id} question ${i + 1} → ${unit} · ${title}`);
    assert.ok(answers.includes(md(`回看：${unit} · ${title}`)), `${id} handout review ${i + 1}`);
    const check = lesson.theoryChecks[i];
    assert.ok(front.includes(md(check[1])) && answers.includes(md(check[4])), `${id} handout self-test ${i + 1}`);
    const [topic, prompt, choices, key, why] = check;
    const clues = lesson.choiceHints[i];
    const number = i < studyRoute.revisit.length ? i + 1 : i + 1 - studyRoute.revisit.length;
    const prefix = i < studyRoute.revisit.length ? topic + ' · ' : '';
    assert.ok(front.includes(md(`${number}. ${prefix}${prompt}`)), id + ' handout includes the question context');
    assert.ok(front.includes(md(choices.map((text, j) => 'ABCD'[j] + '. ' + text).join('  \n'))), id + ' handout ordering');
    assert.ok(answers.includes(md(`${number}. ${'ABCD'[key]}　${why}`)), id + ' handout answer matches choices');
    assert.equal(clues.length, choices.length);
    for (const [j, clue] of clues.entries()) {
      if (j === key) { assert.equal(clue, ''); continue; }
      const location = `${id}, ${i + 1} · ${'ABCD'[j]}`;
      assert.ok(clue.length >= 7 && clue.length <= 68 && !/正确选项|答案是[Ａ-ＤA-D]/.test(clue), location + ' short hint, no answer key');
      assert.ok(!nudges.has(clue) && clue !== why && !front.includes(clue), location + ' an individual hint after selection only');
      nudges.add(clue);
    }
    links++;
  }
  for (const task of [...lesson.checks, lesson.writing]) {
    assert.ok(task.title.length <= 22 && !task.title.includes('从空白'), id + ' a short, specific task name');
    for (const part of task.description.split('\n')) {
      assert.ok(part.trim() && part.length <= 135, id + ' keep each instruction readable');
      assert.ok(front.includes(md(part)), id + ' every instruction present before solution');
    }
    assert.notEqual(task.title, task.description, id + ' name the task without repeating the instructions');
    if (task.starter) assert.ok(front.includes(task.starter), id + ' handout includes the actual starter');
    assert.ok(answers.includes(task.answer.trimEnd()), id + ' corresponding solution');
    for (const test of task.verificationCases || []) {
      assert.ok(answers.includes(test.stdin.trimEnd()) && answers.includes(test.target.trimEnd()), id + ' alternate input');
    }
  }
  repairs += lesson.checks.length;
}
for (const {id, heading, term} of detailCases) {
  assert.ok(lessons.find(l => l.id === id)?.knowledgePoints.some(k => k.anchor === heading && k.term === term), `${id} executable contrast: ${term}`);
}
assert.equal(nudges.size, 3 * links);
assert.ok(subtopics >= 535 && details >= 741 && links >= 308 && repairs >= 90);
console.log(`Java：${subtopics} 个小节、${details} 条可检索细讲、${links} 条错题回看、${nudges.size} 条按选项提示、${repairs} 份改错练习，讲义与课内顺序一致。`);

assert.equal(chapters[0].lessons.length, 1);
const oldDraft = { step: 'write', phases: { write: { code: 'original draft' } } };
const nextDraft = { step: 'check', phases: { check0: { code: 'variable draft' } } };
for (const lessonIds of [undefined, ['J01', 'J02', 'J03', 'J04', 'J05']]) {
  const migrated = javaProgress({ lessonIds, lesson: 4, courses: [{}, {}, oldDraft, { finished: 'with-help' }, nextDraft] });
  assert.equal(migrated.lesson, 1);
  assert.equal(migrated.courses[1], nextDraft);
  assert.deepEqual(migrated.courses[0], { finished: 'with-help' });
  assert.equal(migrated.archivedIntro.J03, oldDraft);
}
assert.equal(resolveJavaLesson('J03'), 'J01');
assert.equal(resolveJavaLesson('J03-1'), 'J03-1');
assert.equal(lessons.filter(lesson => lesson.stage === 1).length, 26);
assert.equal(lessons.filter(lesson => lesson.stage === 2).length, 18);
assert.equal(lessons.filter(lesson => lesson.stage === 3).length, 18);
assert.equal(lessons.filter(lesson => lesson.stage === 4).length, 9);
assert.equal(lessons[43].id, 'J15-3', 'object-oriented phase retains its final lesson');
assert.equal(lessons[44].id, 'J16-1');
assert.equal(lessons[61].id, 'J21-3', 'core phase retains its final lesson');
assert.equal(lessons[62].id, 'J22-1');
assert.equal(lessons[70].id, 'J24-3', 'existing lesson positions stay unchanged');
assert.equal(lessons[78].id, 'J25-8');
assert.equal(lessons.at(-2).id, 'J26-2');
assert.equal(lessons.at(-1).id, 'J27-1');
assert.equal(lessons.at(-1).javaVersion, 21);
assert.equal(lessons.filter(lesson => lesson.stage === 5).length, 11);
const oldIds = lessons.slice(0, 71).map(lesson => lesson.id);
const savedDrafts = oldIds.map(id => ({step:'write',phases:{write:{code:'draft '+id}}}));
const resumed = javaProgress({lessonIds:oldIds,lesson:70,courses:savedDrafts});
assert.equal(resumed.lesson, 70);
assert.deepEqual(resumed.courses.slice(0,71),savedDrafts);
assert.ok(resumed.courses.slice(71).every(item => item === undefined), 'new lessons never inherit unrelated old progress');
assert.equal(lessons.find(lesson => lesson.id === 'J23-3').javaVersion, 21);
assert.ok(lessons.filter(lesson => lesson.stage === 4 && lesson.id !== 'J23-3').every(lesson => (lesson.javaVersion || 17) === 17));
assert.equal(lessons[25].id, 'J09-3');
assert.equal(lessons[26].id, 'J10-1');
assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length);
for (const lesson of lessons.filter(item => item.chapter === 25)) {
  assert.equal(lesson.starterUrl, '/java-task-project.zip');
  assert.ok(lesson.exampleExcerpt && lesson.guidedSource.includes(lesson.exampleExcerpt), lesson.id + ' displayed excerpt is part of the executed program');
  assert.ok(lesson.exampleNotes.every(([line])=>line>0 && lesson.example.split('\n')[line-1]?.trim()), lesson.id + ' comments refer to existing code');
}
assert.deepEqual(lessons.slice(0, 5).map(lesson => lesson.id), ['J01', 'J05', 'J06', 'J07', 'J08']);
assert.deepEqual(chapters.map(chapter => chapter.number), Array.from({ length: 27 }, (_, i) => i + 1));
for (const chapter of chapters.slice(2)) {
  assert.ok(chapter.lessons.length > 0, chapter.title + ' lesson count follows actual coverage');
  assert.equal(chapter.stage, chapter.number <= 9 ? 1 : chapter.number <= 15 ? 2 : chapter.number <= 21 ? 3 : chapter.number <= 24 ? 4 : 5);
  for (const source of chapter.sources) assert.equal(new URL(source.url).protocol, 'https:');
}
for (const lesson of lessons) {
  assert.equal(new URL(lesson.publicPractice.source).protocol, 'https:', lesson.id);
  assert.ok(lesson.publicPractice.question && lesson.publicPractice.explanation, lesson.id);
  assert.ok(!lesson.theoryChecks.some(check => check[1] === lesson.publicPractice.question), lesson.id);
  assert.equal(lesson.guidedExample, true, lesson.id + ' uses the four-step course template');
  assert.ok(lesson.theoryChecks?.length >= 3 && lesson.conceptExamples.every(excerpts => excerpts.length === 0), lesson.id + ' separates theory and demonstrations');
  for (const [topic, question, options, answer, explanation] of lesson.theoryChecks) {
    assert.ok(topic && question && explanation && options[answer]);
    assert.equal(options.length, 4, lesson.id + ' has four choices');
    assert.equal(new Set(options).size, 4, lesson.id + ' has four distinct choices');
  }
  assert.ok(lesson.knowledgeFirst && lesson.conceptOverview === false && lesson.solvedExample, lesson.id + ' uses the direct lesson layout');
  assert.equal(lesson.conceptExamples.length, lesson.concepts.length, lesson.id + ' excerpts align with concepts');
  assert.ok(lesson.terms?.length >= 3, lesson.id + ' retains a beginner-readable glossary, including introductory lessons');
  assert.ok(lesson.terms.every(([word, meaning]) => word && meaning.length > 12), lesson.id + ' explains terms rather than listing names');
  assert.ok(lesson.paragraphs.length >= 3);
  assert.ok(lesson.reasoning?.question && lesson.reasoning.solution && !lesson.paragraphs.includes(lesson.reasoning.solution), lesson.id + ' keeps reasoning answer separate');
  assert.equal(lessons.filter(item=>item.reasoning?.question === lesson.reasoning.question).length, 1, lesson.id + ' distinct transfer prompt');
  assert.ok(lesson.paragraphs.every(text => text.trim().length >= 15), lesson.id + ' explains actual knowledge without a fixed maximum length');
  assert.match(lesson.guidedSource, /public class Main\s*\{/);
  assert.match(lesson.guidedSource, /\/\/ \S/, lesson.id + ' has a runnable annotated example');
  assert.ok(lesson.concepts.length >= 2, lesson.id + ' named concepts before explanation');
  assert.equal(lesson.concepts[0].start, 0, lesson.id + ' explanation starts at first paragraph');
  assert.equal(lesson.concepts.at(-1).end, lesson.paragraphs.length, lesson.id + ' explanation includes final paragraph');
  assert.equal(new Set(lesson.concepts.map(point => point.title)).size, lesson.concepts.length, lesson.id + ' distinct concepts');
  for (const [index, point] of lesson.concepts.entries()) {
    assert.ok(point.title && point.definition && point.start < point.end, lesson.id + ' meaningful concept and explanation');
    if (index) assert.equal(point.start, lesson.concepts[index - 1].end, lesson.id + ' no gaps or duplicate paragraphs');
  }
  const task = lesson.writing;
  assert.ok(task && task.description && task.scaffoldNote, lesson.id + ' handwriting task');
  assert.equal(task.hints.length, 3, lesson.id);
  assert.notEqual(task.answer, lesson.checks[0].answer, lesson.id + ' new transfer problem');
  if (lesson.workshop) {
    assert.match(task.answer, /public class Main\s*\{/);
    assert.equal(gradeJava(task.answer, { ok: true, output: task.target }, task).passed, true, lesson.id);
    if (lesson.chapter >= 12 || lesson.id === 'J11-3') assert.equal(task.starter, '', lesson.id + ' write full program');
    else {
      assert.match(task.starter, /public static void main\(String\[\] args\)\s*\{\s*\}/, lesson.id + ' only empty entry');
      assert.equal(task.starter.includes('System.out'), false, lesson.id + ' no business code');
    }
  } else {
    assert.equal(task.starter, '', lesson.id + ' empty statement editor');
    assert.equal(assessTask(task.answer, task).verdict.passed, true, lesson.id);
    for (const check of lesson.checks) assert.equal(assessTask(check.starter, check).verdict.passed, false, lesson.id + ' third step repairs code');
  }
}
for (const lesson of lessons.filter(lesson => lesson.workshop)) {
  assert.ok(lesson.paragraphs.length >= 2, lesson.id);
  assert.ok(lesson.subtitle.length <= 60 && lesson.subtitle !== chapters.find(chapter => chapter.number === lesson.chapter).summary, lesson.id + ' lesson-specific introduction');
  assert.ok(lesson.tokens.length >= 4, lesson.id);
  assert.ok(lesson.terms.length >= 3, lesson.id);
  assert.ok(lesson.terms.every(([word, meaning]) => word && meaning.length > 12), lesson.id);
  assert.ok(lesson.teachingExample.split('\n').length >= 2, lesson.id);
  for (const line of lesson.teachingExample.split('\n')) assert.ok(lesson.example.includes(line.trim()), lesson.id + ' excerpt matches source');
  assert.match(lesson.example, /public class Main\s*\{/);
  if (lesson.stage >= 2) assert.equal(typeof lesson.expectedOutput, 'string', lesson.id);
  assert.equal(lesson.quiz.choices.length, 3);
  assert.ok(lesson.quiz.answer >= 0 && lesson.quiz.answer < 3, lesson.id);
  assert.equal(lesson.lab.steps.length, 3);
  for (const task of [lesson.practice, ...lesson.checks]) {
    assert.match(task.starter, /public class Main\s*\{/, lesson.id);
    assert.match(task.answer, /public class Main\s*\{/, lesson.id);
    assert.equal(task.starter.includes('___'), false, lesson.id);
    assert.notEqual(task.starter, task.answer, lesson.id);
    assert.equal(typeof task.target, 'string');
    assert.equal(task.hints.length, 3);
    assert.equal(migrateCode(task, task.answer), task.answer, lesson.id + ' keep full draft');
    assert.equal(migrateCode(task, ''), task.starter);
    assert.match(migrateCode(task, 'wrongDraft'), /wrongDraft/);
    const result = { ok: true, output: task.target, trace: [] };
    assert.equal(gradeJava(task.answer, result, task).passed, true, lesson.id + ' syntax requirements');
    assert.equal(gradeJava(task.answer, { ...result, output: 'incorrect output\n' }, task).passed, false);
  }
}
assert.match(lessons[5].terms.find(([word]) => word.includes('小驼峰'))[1], /第一个单词小写/);
const code = 'public class Main {\n    public static void main(String[] args) {\n        System.out.println(1)\n    }\n}';
const compileFailure = parseJavaResult({ status: '1', program_output: '', compiler_error: "Main.java:3: error: ';' expected\n        System.out.println(1)\n                             ^\n1 error\n" }, code);
assert.equal(compileFailure.error.line, 3);
assert.equal(compileFailure.error.column, 30);
assert.match(compileFailure.error.hint, /分号/);
const runtimeFailure = parseJavaResult({ status: '1', program_output: 'before\n', program_error: 'Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3\n at Main.main(Main.java:4)' }, code);
assert.equal(runtimeFailure.error.line, 4);
assert.match(runtimeFailure.error.hint, /length - 1/);
assert.equal(runtimeFailure.output, 'before\n');
for (const [raw, hint] of [
  ['java.time.format.DateTimeParseException: invalid date', /uuuu-MM-dd/],
  ['java.util.regex.PatternSyntaxException: Unclosed character class', /正则/],
  ['java.lang.UnsupportedOperationException', /ArrayList/],
  ['java.util.NoSuchElementException: No value present', /Optional/],
  ['java.util.concurrent.ExecutionException: failed', /Caused by/],
  ['java.util.concurrent.RejectedExecutionException', /shutdown/],
  ['java.net.SocketTimeoutException: Read timed out', /换行/],
  ['java.net.http.HttpConnectTimeoutException: HTTP connect timed out', /超时/],
  ['java.net.ConnectException: Connection refused', /监听/]
]) assert.match(parseJavaResult({ status: '1', program_output: '', program_error: raw }, code).error.hint, hint);
for (const [raw, hint] of [
  ['Main.java:3: error: score has private access in Student', /private/],
  ['Main.java:3: error: local variables referenced from an inner class must be final or effectively final', /初始化后不再重新赋值/],
  ['Main.java:3: error: unreported exception StockException; must be caught or declared to be thrown', /throws/],
  ['Main.java:3: error: sealed, non-sealed or final modifiers expected', /non-sealed/]
]) assert.match(parseJavaResult({ status: '1', program_output: '', compiler_error: raw }, code).error.hint, hint);
assert.equal(parseJavaResult({}, code).error.type, 'service');
for (const channel of ['compiler_error', 'program_error']) assert.equal(parseJavaResult({ status: '126', program_output: '', [channel]: 'Error: OCI runtime error: crun: clone: Resource temporarily unavailable\n' }, code).error.type, 'service');
assert.equal(parseJavaResult({ status: '0', program_output: '你好\n' }, code).output, '你好\n');
const task = { target: 'true\n', requirements: [{ any: ['if'], message: '需要判断' }], explanation: '检查条件。' };
assert.equal(gradeJava('System.out.println("if");', { ok: true, output: 'true\n' }, task).status, 'requirement');
assert.equal(gradeJava('/* if */ System.out.println(true);', { ok: true, output: 'true\n' }, task).status, 'requirement');
assert.equal(gradeJava('if (1 < 2) System.out.println(true);', { ok: true, output: 'true\n' }, task).status, 'independent');
assert.equal(gradeJava('if (1 < 2) System.out.println(true);', { ok: true, output: 'true\n' }, task, true).status, 'with-help');
assert.equal(javaReport(code, compileFailure, task, {}).displayLine, 3, 'full source does not add a frame offset');
assert.equal(javaReport(code, { ok: true, output: 'false\n' }, task, { status: 'different' }).line, null, 'output mismatch must not invent a source location');
assert.equal(needsJavaInput('new Scanner(System . in);'), true);
assert.equal(needsJavaInput('new BufferedReader(new InputStreamReader(java.lang.System.in));'), true);
assert.equal(needsJavaInput('new Scanner("18 3"); // System.in\n/* System.in */'), false);
assert.equal(needsJavaInput(lessons.find(lesson => lesson.id === 'J03-1').example), false);
assert.equal(javaRequest(code).save, false);
assert.equal(javaRequest(code).codes[0].file, 'Main.java');
assert.equal(javaRequest(code).codes[0].code, code, 'user source is not rewritten for remote filenames');
assert.match(javaRequest(code).code, /-Dstdout.encoding=UTF-8/);
const chineseCode = 'class 学生 {} public class Main { public static void main(String[] args) { 学生 小禾 = new 学生(); } }';
const chineseRequest = javaRequest(chineseCode);
assert.match(chineseRequest.code, /LC_ALL/);
assert.equal(chineseRequest.codes[0].code, chineseCode, 'Unicode source stays unchanged');
assert.equal(javaRequest('public class Main { /* 学生 */ String name = "小禾"; }').code, chineseRequest.code, 'All programs use the same UTF-8 environment');
const childCompileFailure = parseJavaResult({ status: '1', program_output: '', program_error: "Main.java:3: error: ';' expected\n        int 数量 = 1\n                    ^\n1 error\n__WEIGUANG_COMPILE_ERROR__\n" }, code);
assert.equal(childCompileFailure.error.type, 'syntax');
assert.equal(childCompileFailure.error.line, 3);
assert.match(childCompileFailure.error.hint, /分号/);
assert.equal(childCompileFailure.error.raw.includes('__WEIGUANG_COMPILE_ERROR__'), false);
assert.equal((await runJava(code, '', AbortSignal.abort())).error.type, 'cancelled');
assert.equal((await runJava('')).error.type, 'syntax', 'empty handwriting does not call remote runner');
assert.equal((await runJava('x'.repeat(16001))).error.type, 'service');
assert.equal((await runJava(code, 'x'.repeat(2001))).error.type, 'service');
assert.deepEqual(snippetTokens('if ("a b".equals("a b")) {}').filter(t => t.text.startsWith('"')).map(t => t.text), ['"a b"', '"a b"']);
const phase = {};
assert.equal(recordAttempt(phase, 'wrong', false), false);
assert.equal(recordAttempt(phase, 'wrong', false), false);
assert.equal(recordAttempt(phase, 'changed but wrong', false), true);
assert.equal(recordAttempt(phase, 'correct', true), false);
console.log('通过：Java 五阶段' + lessons.length + '课、已有71课草稿兼容、统一讲解与术语、整段代码练习、旧填空草稿迁移、Java编译/运行错误定位、服务失败区分和修改后分析。');
