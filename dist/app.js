import { markReading } from './reading-focus.js?v=c-reading-20261215';
import { typesetJava } from './lesson-type.js';
import { lessonRail, javaEditor, chapterLabel, readingPreview } from './lesson-rail.js?v=c-reading-20261215';
import { moveRule, studyKeys, exampleCopy, runBusy } from './study-controls.js';
import { runStatements, assessTask, recordAttempt, diagnose } from './lesson.js';
import * as javaCourse from './curriculum.js';
import { exampleNotes, focusReading, formatJavaLab, javaHandout, knowledgeMatch, studyButton, studyIndex } from './java-study.js';
import { courseNames } from './course-directory-index.js';
import { theoryHandout } from './programming-theory.js';
import { courseProgress } from './course-progress.js';
import { completeCourseRoutes } from './course-completion-routes.js';
import {lessonImage} from './lesson-images.js';
import {buildLessonMap} from './lesson-map.js';

import { localRubric, localLabPanel, coursePreview } from './course-lab.js';
const requestedCourse = new URLSearchParams(location.hash.slice(1)).get('course');
const gameMode = requestedCourse === 'game';
const gameCourse = gameMode ? await import('./game-course.js') : null;
const programmingCourses = courseNames.some(item => item.id === requestedCourse)
  ? (await import('./programming-courses.js?v=python64-20261215')).programmingCourses : [];
const officialCourse = programmingCourses.find(item => item.id === requestedCourse);
const programmingRunner = officialCourse ? await import('./programming-runner.js?v=py-report-1') : null;
const selectedCourse = gameMode ? 'game' : officialCourse?.id || 'java';
const localCourse = ['local','browser'].includes(officialCourse?.runtime);
const promptCourse = officialCourse?.practiceMode === 'prompt';
const worksheetCourse = officialCourse?.practiceMode === 'worksheet';
const caseSteps = officialCourse?.category === '心理与教育'
  ? {learn:['理解概念','辨清适用范围'],practice:['读案例','看材料与判断依据'],check:['辨析','找出推断中的问题'],write:['迁移应用','换个情境独立判断']}
  : officialCourse?.theoryFirst
    ? {learn:['理论讲义','理解规则与边界'],practice:['看例子','对照材料与结果'],check:['自己改','定位并修正问题'],write:['独立应用','完成任务并核对结果']}
    : {learn:['知识要点','掌握本课原理'],practice:['看示范','对照材料与结果'],check:['找问题','修正一次错误操作'],write:['独立实操','提交结果和依据']};
const softwareCourse = worksheetCourse || officialCourse?.practiceMode === 'software';
const artifactCourse = promptCourse || softwareCourse;
const languageName = officialCourse?.name || 'Java', sourceFileName = officialCourse?.file || 'Main.java';
const catalogue = gameMode ? gameCourse : officialCourse || javaCourse;
const { chapters, stages } = catalogue;
const pythonStudy = officialCourse?.id === 'python' ? await import('./python-study.js?v=py-report-1') : null;
const cStudy = officialCourse?.id === 'c' ? await import('./c-study.js') : null;
const jsStudy = officialCourse?.id === 'javascript' ? await import('./javascript-study.js') : null;
const sqlStudy = officialCourse?.id === 'sql' ? await import('./sql-study.js') : null;
const tsStudy = officialCourse?.id === 'typescript' ? await import('./typescript-study.js') : null;
const goStudy = officialCourse?.id === 'go' ? await import('./go-study.js') : null;
const cppStudy = officialCourse?.id === 'cpp' ? await import('./cpp-study.js') : null;
const csharpStudy = officialCourse?.id === 'csharp' ? await import('./csharp-study.js') : null;
const rustStudy = officialCourse?.id === 'rust' ? await import('./rust-study.js') : null;
const subjectStudy = pythonStudy || cStudy || jsStudy || sqlStudy || tsStudy || goStudy || cppStudy || csharpStudy || rustStudy;
const lessons = pythonStudy ? pythonStudy.pythonLessons(officialCourse) : cStudy ? cStudy.cLessons(officialCourse) : jsStudy ? jsStudy.javascriptLessons(officialCourse) : sqlStudy ? sqlStudy.sqlLessons(officialCourse) : tsStudy ? tsStudy.typescriptLessons(officialCourse) : goStudy ? goStudy.goLessons(officialCourse) : cppStudy ? cppStudy.cppLessons(officialCourse) : csharpStudy ? csharpStudy.csharpLessons(officialCourse) : rustStudy ? rustStudy.rustLessons(officialCourse) : catalogue.lessons;
const {journey, projectBase, restoreProject, checkpoint, projectHistory} = selectedCourse === 'java' ? await import('./java-journey.js') : pythonStudy ? await import('./python-journey.js') : cStudy ? await import('./c-journey.js') : jsStudy ? await import('./javascript-journey.js') : sqlStudy ? await import('./sql-journey.js') : tsStudy ? await import('./typescript-journey.js') : goStudy ? await import('./go-journey.js') : {};
const {keepsake} = selectedCourse === 'java' ? await import('./java-keepsake.js') : pythonStudy ? await import('./python-keepsake.js') : cStudy ? await import('./c-keepsake.js') : jsStudy ? await import('./javascript-keepsake.js') : sqlStudy ? await import('./sql-keepsake.js') : tsStudy ? await import('./typescript-keepsake.js') : goStudy ? await import('./go-keepsake.js') : {};
const projectName = pythonStudy ? '学习周报' : cStudy ? '库存汇总工具' : jsStudy ? '学习清单' : sqlStudy ? '图书借阅库' : tsStudy ? 'TypeScript学习汇总' : goStudy ? 'Go学习记录服务' : '学习待办';
const worksheetLabs = lessons.filter(lesson => lesson.worksheetLab);
import { runJava, runJavaCases, gradeJava, javaReport, needsJavaInput } from './java-runner.js?v=cases2';
import { migrateCode } from './code-exercises.js';
import { editorKeyEdit } from './editor.js';
import { createCourseCoach } from './course-coach.js?v=journey-20261217';
import { selectionAsk } from './selection-ask.js';
import { createCompanionVoice } from './companion-voice.js';

const $ = id => document.getElementById(id);
const storageKey = gameMode ? 'weiguang-game-v1' : officialCourse ? 'xingkong-course-' + officialCourse.id + '-v1' : 'weiguang-java-v1';
const fresh = () => ({ lesson: 0, lessonIds: lessons.map(lesson => lesson.id), courses: lessons.map(lesson => ({ step: 'learn', variant: 0, phases: {}, quiz: null, quizRevision: lesson.quizRevision, finished: null })) });
let state = fresh(), storageWorks = true, lastResult = null, undoCode = null, activeJavaRun = null;
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  const saved = selectedCourse === 'java' ? javaCourse.javaProgress(stored) : courseProgress(stored, lessons, officialCourse?.id);
  if (saved && Array.isArray(saved.courses) && saved.courses.length > 0) {
    if (saved.archivedIntro) state.archivedIntro = saved.archivedIntro;
    state.lesson = Number.isInteger(saved.lesson) && saved.lesson >= 0 && saved.lesson < lessons.length ? saved.lesson : 0;
    saved.courses.slice(0, lessons.length).forEach((item, index) => {
      if (!item || typeof item !== 'object') return;
      const course = state.courses[index];
      course.step = ['learn', 'practice', 'check', 'write'].includes(item.step) ? item.step : 'learn';
      course.variant = Number.isInteger(item.variant) && item.variant >= 0 && item.variant <= 2 ? item.variant : 0;
      if (item.quizRevision === course.quizRevision && Number.isInteger(item.quiz) && item.quiz >= 0 && item.quiz <= 2) course.quiz = item.quiz;
      for (const [, prompt, choices] of lessons[index].theoryChecks || []) {
        const choice = item.theoryAnswers?.[prompt];
        if (choices.includes(choice)) (course.theoryAnswers ||= {})[prompt] = choice;
      }
      course.finished = ['independent', 'with-help', 'skipped'].includes(item.finished) ? item.finished : null;
      if (journey) {
        const project = restoreProject(item.phases?.project, pythonStudy || cStudy || jsStudy || sqlStudy || tsStudy ? 16000 : 30000);
        if (project) course.phases.project = project;
        course.solo = item.solo === true || (item.solo == null && !project && !!item.phases?.write);
      }
      course.labDone = item.labDone === true;
      course.variant = Math.min(course.variant, lessons[index].checks.length - 1);
      for (const key of ['learn', 'example', 'practice', 'check0', 'check1', 'check2', 'write']) {
        const phase = item.phases?.[key];
        if (phase && typeof phase.code === 'string' && phase.code.length <= 20000) {
          const lesson = lessons[index], target = key === 'write' ? lesson.writing : key === 'practice' ? lesson.practice : key.startsWith('check') ? lesson.checks[Number(key.at(-1))] : null;
          const code = key === 'example' && lesson.guidedSource ? lesson.guidedSource : !gameMode && !officialCourse && lesson.workshop && target && phase.format !== 'java-source-v1' ? migrateCode(target, phase.code) : phase.code;
          course.phases[key] = { format: gameMode ? 'game-artifact-v1' : officialCourse ? 'programming-source-v1' : lesson.workshop ? 'java-source-v1' : null, ...((gameMode || localCourse) ? { probe: Number.isInteger(phase.probe) && phase.probe >= 0 && phase.probe < 3 ? phase.probe : null, verification: phase.verification === 'self-review' ? 'self-review' : null, review: (localCourse && target ? localRubric(target, officialCourse) : target?.rubric || []).map((_, i) => ({ met: phase.review?.[i]?.met === true, evidence: typeof phase.review?.[i]?.evidence === 'string' ? phase.review[i].evidence.slice(0, 2000) : '' })) } : {}), input: typeof phase.input === 'string' && phase.input.length <= 2000 ? phase.input : target?.stdin || '', code, assisted: phase.assisted === true, hints: Math.max(0, Math.min(3, Number(phase.hints) || 0)), passed: phase.passed === true, failedEdits: Math.max(0, Math.min(100, Number(phase.failedEdits) || 0)), lastFailedCode: typeof phase.lastFailedCode === 'string' && phase.lastFailedCode.length <= 16000 ? phase.lastFailedCode : null };
        }
      }
    });
  }
} catch { storageWorks = false; }

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); storageWorks = true; }
  catch { storageWorks = false; }
  $('save-note').textContent = storageWorks ? '进度保存在当前浏览器' : '暂时无法保存，关闭页面前请备份代码';
  $('draft-status').textContent = storageWorks ? '已保存' : '未保存';
  updateStepProgress();
}
function current() { return lessons[state.lesson]; }
function course() { return state.courses[state.lesson]; }
const isProject = () => !!journey && journey.has(current().id) && course().step === 'write' && !course().solo;
function baseVersion() { return projectBase(lessons,state.courses,state.lesson); }
function projectTask() {
  const base = baseVersion(), saved = course().phases.project;
  const parent = saved?.parent ?? base.parent;
  const origin = !state.lesson ? '从这里开始。以后每一课都接着上一课通过的代码写。' :
    parent === 'reference' ? '起点是上一课参考版，不会算作你完成了前面的课。' : `接着你第 ${state.lesson} 课通过的代码写。`;
  return {...journey.get(current().id),starter:base.code,scaffoldNote:origin};
}
function downloadProject() {
  const {name,blob} = keepsake(lessons,state.courses);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function openProject(i) {
  $('info-dialog').close();
  state.lesson=i; course().solo=false; switchStep('write');
}
function projectRecord() {
  const {rows,count,last,linked,complete}=projectHistory(lessons,state.courses);
  showDialog('我的'+projectName,`<p>项目通过 ${count} / ${rows.length} 课 · 从第一课连续接写 ${linked} 课</p>
    <p>${last<0?'还没有通过的版本。下载包只收录已有草稿与独立练习。':`根目录 ${sourceFileName} 是第 ${last+1} 课的通过版。每课最后通过的源码、样例和后来修改的草稿分别保存。`}</p>
    <p>仅在本机打包。分享前请检查代码中的个人信息。</p>
    <button class="primary" id="save-journey">下载${complete?'结课':'阶段'}纪念包 ZIP</button>
    <ol class="project-log">${rows.map(({id,status,draft},i)=>`<li><button type="button" class="inline-link" data-version="${i}">${escape(journey.get(id).title)}</button>　${status}${draft?' · 有草稿':''}</li>`).join('')}</ol>`);
  $('save-journey').onclick=downloadProject;
  for (const btn of $('dialog-body').querySelectorAll('[data-version]')) btn.onclick=()=>openProject(Number(btn.dataset.version));
}
function tryProject() {
  const source = $('code-editor').value, release = current().javaVersion || 17;
  const controller = new AbortController();
  showDialog('试运行我的'+projectName, `<div class="program-input-section">
    <label for="trial-commands">${pythonStudy||cStudy||jsStudy||sqlStudy||tsStudy?'按照本课示例输入的格式，换一组数据':'一行一条命令，用 quit 结束'}</label>
    <textarea id="trial-commands" rows="6" maxlength="2000" spellcheck="false">${pythonStudy || cStudy || jsStudy || sqlStudy || tsStudy ? escape(task().stdin) : `add 20 读 Java
add 10 整理笔记
list
done 1
score
quit`}</textarea>
    <p>${pythonStudy || cStudy || jsStudy || sqlStudy || tsStudy ? '代码和输入将发送至 Wandbox 运行，不计成绩。请用虚构数据，个人记录留在本机运行。' : '本次将把编辑区代码和命令发送至 Wandbox 运行。每次从空清单开始，不计成绩。要保留清单，请下载作品后在本地运行。'}</p>
    <button id="trial-run" class="primary" type="button">试运行</button>
    <pre id="trial-output" aria-live="polite" hidden></pre></div>`);
  $('info-dialog').addEventListener('close', () => controller.abort(), {once:true});
  const button = $('trial-run'), output = $('trial-output'), input = $('trial-commands');
  button.onclick = async () => {
    button.disabled = input.readOnly = true;
    output.hidden = false;
    output.textContent = '正在运行你的代码…';
    try {
      const result = pythonStudy || cStudy || jsStudy || sqlStudy || tsStudy ? await programmingRunner.runProgramming(officialCourse.id,source,input.value,controller.signal,undefined,{project:isProject()}) : await runJava(source, input.value, controller.signal, undefined, release, 'journey');
      output.textContent = result.ok ? result.output || '（没有输出）' :
        [result.output, result.error.message, result.error.raw || result.error.hint].filter(Boolean).join('\n');
    } finally { button.disabled = input.readOnly = false; }
  };
}
function projectTools() {
  const inProject=isProject(), p=phase();
  const tools=document.createElement('div'); tools.id='journey-tools';
  const toggle=studyButton(inProject?'改做独立题':'接着做项目',()=>{ course().solo=inProject; switchStep('write'); });
  const label=document.createElement('strong');
  label.textContent=inProject?`${projectName}　${state.lesson+1} / ${lessons.length}`:'独立练习 · 单独存稿';
  tools.append(label,toggle,studyButton('作品与纪念包',projectRecord));
  $('content-title').before(tools);
  if (!inProject) return;
  const note=document.createElement('div'); note.id='journey-origin';
  const base=baseVersion();
  note.append(task().scaffoldNote);
  if (task().console || (pythonStudy || cStudy || jsStudy || sqlStudy || tsStudy) && task().stdin) note.append(studyButton(pythonStudy || jsStudy || sqlStudy || tsStudy?'试用自己的数据':'试运行自己的命令',tryProject));
  if (jsStudy && p.code.includes('// 试跑')) note.append(studyButton('定位试跑代码',()=>{
    const editor=$('code-editor');
    const mark=editor.value.lastIndexOf('// 试跑');
    const at=mark<0 ? editor.value.length : mark;
    editor.focus(); editor.setSelectionRange(at,at);
    editor.scrollTop=editor.scrollHeight;
    editor.scrollIntoView({block:'nearest'});
  }));
  if (jsStudy && state.lesson===lessons.length-1) note.append(' 个人网页使用你的通过版；示范工程仅供对照。');
  if (p.parent!==base.parent) {
    note.append(' 上一课有新版本，当前内容未被覆盖。',studyButton('改从新版接写',()=> $('reset-code').click()));
  } else if (p.parent==='reference') {
    note.append(studyButton('回上一课',()=>openProject(state.lesson-1)));
  }
  if (p.snapshot) note.append(studyButton('查看本课通过版',()=>{
    showDialog('本课最近通过的代码',`<pre>${escape(p.snapshot.code)}</pre><button id="resume-snapshot" class="secondary">恢复这个版本</button>`);
    $('resume-snapshot').onclick=()=>{ $('info-dialog').close(); resetEditor(p.snapshot.code,p.snapshot.parent); };
  }));
  if (state.lesson===lessons.length-1) note.append(' 运行通过后，打开“作品与纪念包”即可下载源码、历次版本和运行说明。');
  $('lesson-content').prepend(note);
}

function updateStepProgress() {
  const c = course();
  document.querySelectorAll('[data-step]').forEach(button => {
    const step = button.dataset.step;
    button.classList.toggle('active', step === c.step);
    const quizPassed = c.quiz === current().quiz.answer;
    const guided = current().guidedExample;
    const key = step === 'write' && journey && !c.solo ? 'project' : step === 'check' ? 'check' + c.variant : step === 'practice' && guided ? 'example' : step;
    const lesson = current();
    const learnChecks = lesson.chapterChallenge ? lesson.theoryChecks.slice(0, -2) : lesson.theoryChecks;
    const theoryPassed = learnChecks?.every(([topic, prompt, choices, correct]) =>
      topic === '迁移自测' || c.theoryAnswers?.[prompt] === choices[correct]);
    const learnPassed = theoryPassed ?? ((!guided || worksheetCourse) && quizPassed);
    button.classList.toggle('completed', step === 'learn' ? learnPassed : !!c.phases[key]?.passed || (step === 'practice' && guided && !worksheetCourse && quizPassed));
    button.setAttribute('aria-current', step === c.step ? 'step' : 'false');
  });
  moveRule(current().id);
  $('reset-code').disabled = $('code-editor').value === task().starter && (!isProject() || phase().parent === baseVersion().parent);
}
function isAssessment() { return ['check', 'write'].includes(course().step); }
function isDemonstration() { return current().guidedExample && course().step === 'practice'; }
function task() {
  const lesson = current();
  if (isProject()) return projectTask();
  if (course().step === 'write') return lesson.writing;
  if (isDemonstration()) return { title: '跟着看懂这个例子', starter: lesson.guidedSource, stdin: lesson.exampleInput || '' };
  if (lesson.workshop && course().step === 'learn') return { starter: lesson.example, stdin: lesson.exampleInput || '', hints: [lesson.objective, lesson.paragraphs[0], lesson.exampleNote] };
  if (course().step === 'learn') return { starter: lesson.example, hints: [lesson.objective, '先运行编辑器里的示例，观察引号里的内容。', '对照例子检查命令、引号、括号和分号。'] };
  return course().step === 'practice' ? lesson.practice : lesson.checks[course().variant];
}
function phase() {
  if (isProject()) {
    const phases = course().phases;
    return phases.project ||= {...baseVersion(),hints:0,assisted:false,passed:false};
  }
  const key = course().step === 'check' ? 'check' + course().variant : isDemonstration() ? 'example' : course().step;
  return course().phases[key] ||= { code: task().starter, input: task().stdin || '', format: gameMode ? 'game-artifact-v1' : officialCourse ? 'programming-source-v1' : current().workshop ? 'java-source-v1' : null, hints: 0, assisted: false, passed: false };
}
function escape(text) { return String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
function formatExplanation(text) {
  return escape(text).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, exponent => '<sup class="lesson-exponent">' + Array.from(exponent, digit => '0123456789+-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'.indexOf(digit)]).join('') + '</sup>');
}
function lessonExplanation(lesson, example) {
  if (lesson.knowledgeFirst && !lesson.concepts) {
    const explanations = lesson.paragraphs.filter(text => text !== lesson.exampleFocus).map(text =>
      '<p data-source-text="' + escape(text) + '">' + formatExplanation(text) + '</p>').join('');
    const reading = lesson.readingNote ? '<p data-source-text="' + escape(lesson.readingNote) + '">' + formatExplanation(lesson.readingNote) + '</p>' : '';
    const syntax = lesson.tokens.map(([token, description]) =>
      '<div><dt><code>' + escape(token) + '</code></dt><dd data-source-text="' + escape(description) + '">' + formatExplanation(description) + '</dd></div>').join('');
    const lines = lesson.example.split('\n');
    const keyLines = (lesson.exampleAnnotations || []).slice(0, 2).map(([line]) => lines[line - 1].trim());
    const excerpt = keyLines.length && !lesson.theoryChecks ? '<figure class="concept-example"><figcaption>例题中的关键语句</figcaption><pre class="example-code"><code>' + escape(keyLines.join('\n')) + '</code></pre></figure>' : '';
    return '<div class="lesson-explanation lesson-knowledge"><section class="lesson-concept"><h3 class="lesson-section-title">知识点讲解</h3>' + explanations + reading +
      '</section><section class="lesson-concept"><h3 class="lesson-section-title">关键写法</h3><dl class="lesson-syntax">' + syntax + '</dl>' + excerpt + '</section></div>';
  }
  if (lesson.guidedExample && !lesson.knowledgeFirst) {
    const points = lesson.paragraphs.filter(text => text !== lesson.exampleFocus);
    return '<div class="lesson-explanation lesson-compact"><ul class="knowledge-points">' + points.map(text => '<li data-source-text="' + escape(text) + '">' + formatExplanation(text) + '</li>').join('') + '</ul></div>';
  }
  const points = lesson.concepts || lesson.tokens.map(([title, definition]) => ({ title, definition }));
  const overview = '<section class="lesson-concepts" aria-label="本课知识点"><h3 class="lesson-section-title">本课知识点</h3><dl>' + points.map((point, index) => '<div><dt>' + (lesson.concepts ? '<button type="button" data-concept-target="lesson-concept-' + index + '">' + escape(point.title) + '</button>' : escape(point.title)) + '</dt><dd>' + escape(point.definition) + '</dd></div>').join('') + '</dl></section>';
  const paragraphs = lesson.concepts
    ? lesson.concepts.map((point, index) => {
      const text = lesson.paragraphs.slice(point.start, point.end).map((paragraph, offset) => {
        const small = lesson.knowledgePoints?.find(k => k.paragraph === point.start + offset);
        const id = small ? ' id="lesson-term-' + small.paragraph + '" class="study-term"'
          : lesson.knowledgePoints ? ' id="lesson-paragraph-' + (point.start + offset) + '" class="study-prose"' : '';
        const content = small ? '<strong>' + escape(small.term) + '：</strong>' + formatExplanation(small.detail) : formatExplanation(paragraph);
        return '<p' + id + ' data-source-text="' + escape(paragraph) + '">' + content + '</p>';
      }).join('');
      const snippets = (lesson.theoryChecks ? [] : lesson.conceptExamples?.[index] || []).map(({ label, code }) => {
        const caption = label ? '<figcaption>' + escape(label) + '</figcaption>' : '';
        return '<figure class="concept-example">' + caption + '<pre class="example-code"><code>' + escape(code) + '</code></pre></figure>';
      }).join('');
      const reasoning = lesson.reasoning && index === points.length - 1
        ? '<div class="lesson-reasoning"><strong>换个条件</strong><p>' + escape(lesson.reasoning.question) + '</p><details><summary>' + (selectedCourse === 'java' ? '查看参考解析' : '核对推导') + '</summary><p>' + escape(lesson.reasoning.solution) + '</p></details></div>' : '';
      const divider = index === lesson.reading?.core ? '<h3 class="deeper-reading">深入阅读</h3>' : '';
      return divider + '<section class="lesson-concept" id="lesson-concept-' + index + '" tabindex="-1"><h3 class="lesson-section-title">' + escape(point.title) + '</h3>' + text + snippets + reasoning + '</section>';
    }).join('')
    : lesson.paragraphs.map(text => '<p>' + escape(text) + '</p>').join('');
  if (lesson.knowledgeFirst) return (lesson.conceptOverview === false ? '' : overview) + '<div class="lesson-explanation lesson-knowledge">' + paragraphs + '</div>';
  const code = '<pre class="example-code">' + escape(example) + '</pre>';
  if (!lesson.walkthrough) return overview + '<h3 class="lesson-section-title">知识点讲解</h3><ul class="knowledge-points">' + lesson.paragraphs.map(text => '<li>' + escape(text) + '</li>').join('') + '</ul><h3 class="lesson-section-title">看一个例子</h3>' + code;
  return overview + '<div class="lesson-explanation">' + paragraphs + '</div>' +
    '<h3 class="lesson-section-title">看一个例子</h3>' +
    (example.trim() !== lesson.example.trim() ? '<p class="example-context">先看本课用到的关键语句，展开可查看完整程序。下方结果对应完整程序，编辑区也已准备好同一份代码。</p>' : '') + code +
    (example.trim() !== lesson.example.trim() ? '<details class="lesson-detail lesson-full-example"><summary>查看完整示例与调用顺序</summary><pre class="example-code">' + escape(lesson.example) + '</pre></details>' : '') +
    '<div class="target-label">运行结果</div><pre class="target-code lesson-example-output">' + escape(lesson.expectedOutput.replace(/\n$/, '')) + '</pre>' +
    '<section class="lesson-walkthrough"><h3 class="lesson-section-title">这个结果怎样得到</h3><ol>' + lesson.walkthrough.map(text => '<li>' + escape(text) + '</li>').join('') + '</ol></section>' +
    '<section class="lesson-variation"><h3 class="lesson-section-title">换一个条件看看</h3><pre class="example-code">' + escape(lesson.variation.from) + '\n→\n' + escape(lesson.variation.to) + '</pre><p>' + escape(lesson.variation.explanation) + '</p><div class="target-label">改动后的结果</div><pre class="target-code">' + escape(lesson.variation.output.replace(/\n$/, '')) + '</pre><details class="lesson-detail"><summary>查看这个对比例子的完整代码</summary><pre class="example-code">' + escape(lesson.variation.code) + '</pre></details></section>';
}
$('lesson-content').addEventListener('click', event => {
  const button = event.target.closest('[data-concept-target]');
  if (!button) return;
  const section = document.getElementById(button.dataset.conceptTarget);
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ block: 'start', behavior: 'instant' });
});
function announce(text, type = '', label = '星伴') {
  const box = document.createElement('div');
  box.className = 'coach-message ' + type;
  const name = document.createElement('span');
  name.className = 'message-label';
  name.textContent = label;
  box.append(name, document.createTextNode(text));
  $('coach-messages').append(box);
  while ($('coach-messages').children.length > 18) $('coach-messages').firstElementChild.remove();
  const messages = $('coach-messages');
  messages.scrollTop = Math.min(messages.scrollHeight - messages.clientHeight, box.offsetTop - messages.offsetTop);
}
function markAssisted() {
  if (isAssessment()) { phase().assisted = true; $('topic-tag').textContent = '提示后练习'; save(); }
}
const liveCoach = createCourseCoach({
  context: () => ({courseId:selectedCourse,pointId:current().id,...(isProject()?{track:'journey'}:{}),step:course().step,variant:course().variant,code:selectedCourse === 'java' && isDemonstration() ? current().guidedSource : $('code-editor').value,output:(worksheetCourse ? (phase().review || []).map(item => item.evidence.trim()).filter(Boolean).join('\n') : lastResult?.output || '').slice(0,4000)}),
  showState(message, busy = false, login = false) {
    const note = document.querySelector('.coach-disclosure'); note.textContent = message;
    if (login) { const link = document.createElement('a'); link.href = '/login.html?next=' + encodeURIComponent(location.pathname + location.hash); link.textContent = ' 去登录'; note.append(link); }
    note.setAttribute('role','status');
    document.querySelectorAll('#coach-form button,#explain-button').forEach(button => button.disabled = busy);
  },
  showHistory(items) { for (const item of items) announce(item.content,item.role === 'user' ? 'user' : '',item.role === 'user' ? '你' : '星伴'); }
});
const companionVoice = createCompanionVoice($('coach-form'), {status: liveCoach.status, ask: explain});
const rail = lessonRail(() => companionVoice.close());
const selection = selectionAsk(rail.openQuestion);
if (selectedCourse === 'java') javaEditor();
function renderNavigation() {
  const nav = $('lesson-nav'), query = $('course-search').value.trim().toLowerCase();
  nav.replaceChildren();
  let found = 0;
  for (let stageIndex = 0; stageIndex < stages.length; stageIndex++) {
    const stage = document.createElement('details');
    stage.className = 'stage-group';
    stage.open = !!query || current().stage === stageIndex + 1;
    const title = document.createElement('summary');
    title.textContent = (['一', '二', '三', '四', '五', '六'][stageIndex] || String(stageIndex + 1)) + '、' + stages[stageIndex];
    stage.append(title);
    for (const chapter of chapters.filter(item => item.stage === stageIndex + 1)) {
      const chapterEntries = lessons.map((lesson, index) => ({ lesson, index })).filter(({ lesson }) => lesson.chapter === chapter.number);
      const entries = query ? chapterEntries.filter(({ lesson }) => knowledgeMatch(lesson, query) || [
        chapter.title, lesson.title, lesson.objective, lesson.reading?.topic, lesson.reading?.opening, ...(lesson.terms || []).map(([term]) => term),
        ...(lesson.concepts || []).map(point => point.title),
      ].some(value => value?.toLowerCase().includes(query))) : chapterEntries;
      if (!entries.length) continue;
      const group = document.createElement('details');
      group.className = 'chapter-group';
      group.open = !!query || current().chapter === chapter.number;
      const heading = document.createElement('summary');
      const done = chapterEntries.filter(({ index }) => ['independent', 'with-help'].includes(state.courses[index].finished)).length;
      chapterLabel(heading, chapter, done, chapterEntries.length);
      group.append(heading);
      for (const { lesson, index } of entries) {
        found++;
        const button = document.createElement('button'), status = state.courses[index].finished;
        button.className = 'lesson-nav-button' + (index === state.lesson ? ' active' : '') + (status && status !== 'skipped' ? ' done' : '');
        button.innerHTML = '<span class="nav-num">' + (status === 'skipped' ? '↷' : status ? '✓' : String(index + 1).padStart(2, '0')) + '</span><span>' + escape(lesson.title) + '</span>' + (status ? '<span class="nav-state">' + ({ independent: '独立', 'with-help': '有帮助', skipped: '已跳过' }[status]) + '</span>' : '');
        const foundTerm = knowledgeMatch(lesson, query);
        button.dataset.lessonIndex = index;
        if (foundTerm) {
          const hint = document.createElement('small');
          hint.className = 'study-search-match';
          hint.textContent = foundTerm.term;
          button.children[1].append(hint);
        }
        button.setAttribute('aria-label', '第' + (index + 1) + '课：' + lesson.title + (foundTerm ? '，定位到' + foundTerm.term : '') + (status === 'skipped' ? '，已跳过' : status ? gameMode ? '，已自查' : '，已完成' : ''));
        if (index === state.lesson) button.setAttribute('aria-current', 'page');
        button.addEventListener('click', () => {
          state.lesson = index;
          if (foundTerm) course().step = 'learn';
          render(); save();
          if (matchMedia('(max-width:700px)').matches) setCatalogClosed(true);
          if (foundTerm) {
            const prefix = foundTerm.prose ? 'lesson-paragraph-' : 'lesson-term-';
            focusReading($(foundTerm.concept == null ? prefix + foundTerm.paragraph : 'lesson-concept-' + foundTerm.concept));
          }
          else showLessonStart();
        });
        group.append(button);
      }
      stage.append(group);
    }
    if (stage.children.length > 1) nav.append(stage);
  }
  if (!found) {
    const note = document.createElement('p');
    note.className = 'catalog-empty';
    note.setAttribute('role','status');
    note.textContent = '没有匹配的课。试试更短的关键词。';
    nav.append(note);
  }
  const completed = state.courses.filter(item => ['independent', 'with-help'].includes(item.finished)).length;
  const skipped = state.courses.filter(item => item.finished === 'skipped').length;
  $('chapter-count').textContent = completed + ' / ' + lessons.length;
  $('chapter-progress').max = lessons.length;
  $('chapter-progress').value = completed;
  $('progress-percent').textContent = Math.round(completed / lessons.length * 100) + '%';
  $('progress-copy').textContent = (gameMode || localCourse ? '已自查 ' : '已完成 ') + completed + ' 节 · 跳过 ' + skipped + ' 节';
}
function renderContent() {
  const lesson = current(), step = course().step, target = task();
  document.querySelector('.main-column > .local-lab')?.remove();
  $('lesson-resources')?.remove();
  if (gameMode) { renderGameContent(); return; }
  if (lesson.workshop || lesson.guidedExample) { renderWorkshopContent(); return; }
  $('content-kicker').textContent = step === 'learn' ? '今天学什么' : step === 'practice' ? '跟着动手做' : step === 'check' ? '自己改一改' : '从头写代码';
  $('content-title').textContent = step === 'learn' ? lesson.objective : target.title;
  $('topic-tag').textContent = isAssessment() ? (phase().assisted ? '提示后练习' : '试着独立完成') : lesson.tag;
  if (step === 'learn') {
    $('lesson-content').innerHTML = lessonExplanation(lesson, lesson.example) + '<div class="token-list">' + lesson.tokens.map(([token, description]) => '<div><code>' + escape(token) + '</code><span>' + escape(description) + '</span></div>').join('') + '</div><div class="quiz-box"><div class="quiz-label">先猜一猜 · 答错也没关系</div><p class="quiz-question">' + escape(lesson.quiz.question) + '</p><div class="quiz-options">' + lesson.quiz.choices.map((choice, index) => '<button class="quiz-choice' + (course().quiz === index ? ' selected' : '') + '" data-choice="' + index + '">' + escape(choice) + '</button>').join('') + '</div><p class="quiz-response" id="quiz-response"></p></div>';
    $('quiz-response').textContent = course().quiz === null ? '' : (course().quiz === lesson.quiz.answer ? '猜对了！' : '先运行观察一下。') + lesson.quiz.explanation;
    $('lesson-content').append(lessonImage({courseId:selectedCourse,pointId:lesson.id},lesson.title));
    document.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => { course().quiz = Number(button.dataset.choice); save(); renderContent(); }));
  } else {
    $('lesson-content').innerHTML = '<p>' + escape(target.description) + '</p>' + (step === 'write' ? '<p class="scaffold-note">' + escape(target.scaffoldNote) + '</p>' : '') + '<div class="target-label">希望看到的结果</div><pre class="target-code">' + escape(target.target.replace(/\n$/, '')) + '</pre><div class="task-tip"><span aria-hidden="true">◇</span><span>' + (step === 'write' ? '先想好顺序，再自己写出全部语句。运行后检查结果；需要时仍可看提示。' : step === 'check' ? '自己修正这段代码；下一步将换一道相近的新题，从空白写出来。' : '修改中间的代码即可。运行后，我们一起看看哪里完成了，哪里还需要调整。') + '</span></div>';
  }
}
const readingSteps = {
  learn: ['课程讲义', '阅读本课知识点'], practice: ['代码示例', '对照运行结果'],
  check: ['纠错练习', '修改一段程序'], write: ['独立应用', '自己编写代码']
};
function render() {
  stopJavaRun();
  lastResult = null;
  undoCode = null;
  readingTip = 0;
  const lesson = current(), step = course().step;
  $('journey-tools')?.remove();
  if (isProject() && !phase().edited && !phase().snapshot) Object.assign(phase(), baseVersion());
  companionVoice.setLesson(lesson.id);
  document.querySelectorAll('[data-step]').forEach(button => {
    const labels = worksheetCourse ? caseSteps : {learn: lesson.theoryChecks || gameMode ? ['理论讲义', '阅读本课知识点'] : ['学一点', '理解今天的知识'], practice: ['看例子', softwareCourse ? '按步骤跟做' : promptCourse ? '读提示词与结果' : gameMode ? '看示范与跟做' : '对照代码与讲解'], check: ['自己改', softwareCourse ? '改正操作问题' : promptCourse ? '修正提示词' : '修正一道新题'], write: ['独立应用', artifactCourse || gameMode ? '完成新作品' : '独立写出代码']};
    const [title, note] = journey && button.dataset.step==='write' && !course().solo ? ['项目接写','我的'+projectName] : lesson.knowledgePoints ? readingSteps[button.dataset.step] : labels[button.dataset.step];
    button.lastElementChild.innerHTML = title + '<small>' + note + '</small>';
  });
  document.querySelector('.lesson-card').classList.toggle('reading', step === 'learn' && !!lesson.knowledgePoints);
  document.body.dataset.lessonStep = step;
  document.body.classList.toggle('java-exercise', selectedCourse === 'java' && isAssessment());
  $('lesson-title').textContent = lesson.title;
  $('duration').textContent = lesson.duration + (lesson.javaVersion >= 21 ? ' · Java ' + lesson.javaVersion : '');
  $('breadcrumb-lesson').textContent = `第${state.lesson + 1}课`;
  document.querySelector('.chapter-chip').textContent = '第 ' + lesson.chapter + ' 章 · ' + lesson.chapterTitle;
  document.title = lesson.title + (gameMode ? ' · 仰望星空 AI 协作编程与游戏制作' : ' · 仰望星空 ' + languageName + ' 学习台');
  let hash = (selectedCourse !== 'java' ? '#course=' + selectedCourse + '&lesson=' : '#lesson=') + encodeURIComponent(lesson.id);
  // Only preserve a valid, incoming deep link; internal moves use a clean URL.
  if (incomingAnchor) hash += '&step=learn&' + incomingAnchor;
  incomingAnchor = '';
  history.replaceState(null, '', hash);
  renderNavigation();
  selection.reset();
  rail.reset();
  renderContent();
  if (journey && step === 'write') projectTools();
  $('code-editor').maxLength = isProject() && selectedCourse === 'java' && current().workshop ? 30000 : 16000;
  $('code-editor').value = phase().code;
  $('code-editor').placeholder = '// 在这里写下本节的 Java 语句';
  $('code-editor').style.height = Math.max(86, Math.min(250, phase().code.split('\n').length * 23 + 30)) + 'px';
  lineNumbers();
  $('run-label').textContent = step === 'learn' ? '运行代码' : '运行并检测';
  $('result-badge').textContent = '等待运行';
  $('result-badge').className = 'result-badge';
  $('output-area').innerHTML = '<div class="output-empty"><span aria-hidden="true">↳</span><p>' + (isDemonstration() ? '示例结果<small>点击示例下方的按钮查看。</small>' : '尚未运行<small>点击“' + (step === 'learn' ? '运行代码' : '运行并检测') + '”，在这里看看结果。</small>') + '</p></div>';
  $('completion-area').replaceChildren();
  $('reset-notice').classList.add('hidden');
  $('coach-messages').replaceChildren();
  if (worksheetCourse) announce(caseSteps[step][1] + '。' + (step === 'learn' ? lesson.title : step === 'write' ? lesson.writing.description : step === 'check' ? '指出哪一步有问题，并写出你的理由。' : '先做自己的判断，再核对示范。'));
  else if (lesson.guidedExample && step === 'learn') announce('可以输入不懂的词或一段写法，例如“' + (lesson.knowledgePoints?.[0]?.term || lesson.tag) + ' 怎么用？”');
  else if (isDemonstration()) announce('对照示例理解关键写法。哪一处没看懂，可以直接问我。');
  else if (step === 'learn') announce(`今天只学一个小目标：${lesson.objective}\n先看看例子，再运行观察。不需要一下记住所有东西。`);
  else if (step === 'practice') announce('现在轮到你动手了。先看目标，再改代码。卡住时点“查看提示”，我们一次只解决一个问题。');
  else if (isProject()) announce('在原来的程序上修改即可。通过后，这份代码就是下一课的起点。');
  else if (selectedCourse === 'java' && isAssessment()) {
    announce(step === 'check' ? '先运行现有代码。可以根据报错或第一处输出差异定位问题。' :
      '可以先独立写。查看提示后，系统会把本次记录为提示后练习。');
  }
  else if (step === 'check' && journey && !course().solo) announce('先找到程序出错的地方。修好后，下一步就用这个知识接着写自己的项目。');
  else if (step === 'check') announce('先自己修正这道题的代码。下一步会换一道相近的新题，让你从空白写出来。');
  else announce('这次自己组织全部已学代码。' + task().scaffoldNote + '卡住时仍可求助，手写成绩单独记录。');
  if (gameMode) configureGameEditor();
  else configureWorkshopEditor();
  if (localCourse) configureLocalCourse();
  if (selectedCourse === 'java') typesetJava(document.querySelector('.main-column'));
  if (step === 'learn' && lesson.knowledgeFirst) markReading($('lesson-content'), lesson);
  rail.show(lesson, step);
  $('analyze-code').classList.toggle('hidden', !!lesson.guidedExample && !isAssessment());
  if (phase().hints > 0) announce('你之前已经看过这道题的提示，可以继续完成它，进度仍然保留。');
  if (isAssessment() && phase().hints >= task().hints.length) showAnswerButton();
  updateHintLabel();
  updateNextButton();
  $('lesson-bottom-copy').textContent = course().finished === 'skipped' ? '已跳过本课，可随时补练。' : '';
  save();
  liveCoach.refresh();
}
function lineNumbers(activeLine = 0) {
  const count = $('code-editor').value.split('\n').length;
  const firstLine = current().workshop ? 1 : 3;
  $('line-numbers').innerHTML = Array.from({ length: count }, (_, index) => '<span' + (index + 1 === activeLine ? ' class="error-gutter"' : '') + '>' + (index + firstLine) + '</span>').join('');
}
function showLessonStart() {
  $('lesson-title').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'auto' });
}
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  $('lesson-title').focus();
  $('lesson-title').scrollIntoView({block:'start',behavior:'instant'});
});
function switchStep(step) { course().step = step; render(); save(); showLessonStart(); }
function showDialog(title, html) {
  $('dialog-title').textContent = title;
  $('dialog-body').innerHTML = html;
  $('dialog-body').querySelectorAll('[data-project-lesson]').forEach(link => link.addEventListener('click', () => $('info-dialog').close()));
  if (!$('info-dialog').open) $('info-dialog').showModal();
}
function addOutput(text) {
  const pre = document.createElement('pre');
  pre.className = 'actual-output';
  pre.textContent = text || '（程序没有输出文字）';
  $('output-area').append(pre);
}
function completeAssessment(status) {
  if (isProject()) {
    checkpoint(phase());
    $('journey-tools')?.remove(); $('journey-origin')?.remove(); projectTools();
  }
  if (course().step === 'write' && course().finished !== 'independent') course().finished = status;
  completion(status);
  renderNavigation();
}
function completion(status) {
  const writing = course().step === 'write', independent = status === 'independent';
  $('completion-area').innerHTML = '<section class="completion-card"><h3>' + (writing ? independent ? '✓ 你自己从头写出来了' : '✓ 在提示下完成了手写练习' : '✓ 关键代码已经改对了') + '</h3><p>' + (writing ? escape(current().takeaway) + ' 手写记录已保存，可以继续下一课。' : '接下来换一道相近的新题，自己写出全部已学代码。第三步和第四步分别记录。') + '</p><div class="completion-actions"></div></section>';
  const actions = $('completion-area').querySelector('.completion-actions');
  if (journey && !course().solo) {
    const card=$('completion-area');
    const final=state.lesson===lessons.length-1;
    if (writing) {
      const {complete,linked}=projectHistory(lessons,state.courses);
      card.querySelector('h3').textContent=complete ? '你的'+projectName+'完成了' : '这一版已通过检测';
      card.querySelector('p').textContent=final ? (complete ? '从第一行到完整程序，所有版本都在纪念包里。解压后按 README.txt 运行。' : `已从第一课连续接写 ${linked} 课。可以先导出阶段作品，再回到记录里补上断点。`) : '下一课接着这一版写：'+journey.get(lessons[state.lesson+1].id).title+'。';
      if (final) actions.append(studyButton(complete?'下载结课纪念包 ZIP':'下载阶段纪念包 ZIP',downloadProject));
    } else card.querySelector('p').textContent='下一步，把这节课的知识用在自己的'+projectName+'里。';
  }
  if (!writing && !independent && course().variant < current().checks.length - 1) {
    const another = document.createElement('button');
    another.className = 'secondary'; another.textContent = '再改一道新题';
    another.addEventListener('click', () => { course().variant++; render(); save(); });
    actions.append(another);
  }
  const next = document.createElement('button');
  next.className = 'primary next-lesson-button';
  next.textContent = writing ? state.lesson < lessons.length - 1 ? '进入下一课 →' : '查看学习记录' : (worksheetCourse ? caseSteps.write[0] + ' →' : '第四步：独立应用 →');
  if (!writing && journey && !course().solo) next.textContent='第四步：项目接写 →';
  next.addEventListener('click', () => writing ? nextLesson() : switchStep('write'));
  actions.append(next);
  if (localCourse) {
    $('completion-area').querySelector('h3').textContent = worksheetCourse ? (writing ? '独立应用自查已记录' : '辨析与修正已记录') : writing ? '本课独立实验自查已记录' : '本题修改自查已记录';
    $('completion-area').querySelector('p').textContent = worksheetCourse ? '已保存你的作答和核对依据，可以回来复习。' : '这是本人填写的实验记录。平台未自动运行或认证本地作品，未完成的验证可回来补充。';
  }
}
function run() {
  if (gameMode) { runGame(); return; }
  if (localCourse) { runLocalCourse(); return; }
  if (current().workshop || isDemonstration()) { runWorkshop(); return; }
  const p = phase(), code = $('code-editor').value;
  p.code = code;
  const assessment = course().step === 'learn' ? (() => { const result = runStatements(code); return { result, verdict: { passed: result.ok } }; })() : assessTask(code, task(), p.assisted);
  const { result, verdict } = assessment;
  lastResult = result;
  $('output-area').replaceChildren();
  $('completion-area').replaceChildren();
  const badge = $('result-badge');
  p.passed = false;
  const detailed = ['unsupported', 'internal', 'limit'].includes(result.error?.type) ? false : recordAttempt(p, code, verdict.passed);
  if (!result.ok) {
    if (result.output) addOutput(result.output);
    badge.textContent = result.error.type === 'unsupported' ? '超出练习器支持范围' : result.error.type === 'runtime' ? '运行中遇到问题' : '需要修改';
    badge.className = 'result-badge error';
    renderDiagnosis(result, verdict, detailed);
    announce(detailed ? '修改后仍有问题，我已经展开这次代码的具体分析：' + result.error.message + '\n' + result.error.hint : result.error.message + '\n错误位置和修改方向已显示在结果区，可以点“定位到代码”。');
  } else {
    addOutput(result.output);
    if (course().step === 'learn') {
      badge.textContent = '示例运行完成';
      badge.className = 'result-badge success';
      announce('运行结果出来了。对照代码看看每一步的作用，准备好就点击下方的大按钮“下一步：动手练习”。');
    } else if (verdict.passed) {
      p.passed = true;
      badge.textContent = course().step === 'practice' ? '跟随练习通过' : course().step === 'write' ? p.assisted ? '提示后手写通过' : '独立手写通过' : verdict.status === 'independent' ? '独立修改通过' : '提示后修改通过';
      badge.className = 'result-badge success';
      if (course().step === 'practice') {
        const feedback = document.createElement('p');
        feedback.className = 'feedback-line';
        feedback.textContent = '结果与学习要求都符合。下一步先自己改一道题，再从头写一道新题。';
        $('output-area').append(feedback);
        announce('这一步完成了。接着自己改一道新题，然后试着从头写出来；已会的内容仍可跳过。');
      } else {
        completeAssessment(verdict.status);
        announce(course().step === 'write' ? '这一版通过了，可以继续下一课。' : '代码已经改对，可以进入第四步。');
      }
    } else {
      badge.textContent = verdict.status === 'requirement' ? '输出正确，再检查学习要求' : '能运行，结果还差一点';
      badge.className = 'result-badge error';
      renderDiagnosis(result, verdict, detailed);
      if (verdict.status === 'different') {
        const diff = document.createElement('div');
        diff.className = 'diff';
        const visible = text => text.replace(/ /g, '·').replace(/\t/g, '⇥').replace(/\r\n?/g, '\n').replace(/\n/g, '↵\n');
        for (const [label, value] of [['目标结果', task().target], ['实际结果', result.output]]) {
          const cell = document.createElement('div'), title = document.createElement('label'), pre = document.createElement('pre');
          title.textContent = label; pre.textContent = visible(value) || '（没有输出）';
          cell.append(title, pre); diff.append(cell);
        }
        const legend = document.createElement('p');
        legend.className = 'feedback-line'; legend.textContent = '· 表示空格，↵ 表示换行。只忽略一个可选的末尾换行。';
        $('output-area').append(diff, legend);
      }
      announce(detailed ? '这次修改后还没有完成，我已逐行解释当前代码，并指出最先不同的位置。先改高亮的这一处，再运行一次。' : '结果区已指出当前问题的位置和修改方向。修改一次后如果还不对，会自动展开代码分析。');
    }
  }
  if (detailed && !verdict.passed) markAssisted();
  $('topic-tag').textContent = isAssessment() ? (p.assisted ? '提示后练习' : selectedCourse === 'java' ? '' : '试着独立完成') : current().tag;
  save();
  $('output-title').closest('.output-card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function renderDiagnosis(result, verdict, detailed = false, exercise = task()) {
  const report = current().workshop ? javaReport($('code-editor').value, result, { ...exercise, target: exercise.target || '' }, verdict) : diagnose($('code-editor').value, result, exercise.target || result.output || '', verdict);
  const card = document.createElement('section');
  card.className = 'diagnosis-card';
  const heading = document.createElement('h3');
  heading.textContent = current().workshop ? detailed ? '修改后分析 · 根据当前代码' : '问题在这里' : detailed ? '逐行分析 · 根据你当前的代码' : '问题在这里';
  const location = document.createElement('p');
  location.className = 'diagnosis-location';
  location.textContent = current().workshop ? '编辑器第 ' + report.displayLine + ' 行，第 ' + report.column + ' 列' : '编辑器第 ' + report.displayLine + ' 行，第 ' + report.column + ' 列（中间可编辑区域第 ' + report.line + ' 行）';
  const code = document.createElement('pre');
  code.className = 'diagnosis-source';
  code.textContent = (report.source || '（这一行为空）') + '\n' + ' '.repeat(Math.max(0, report.column - 1)) + '↑';
  const message = document.createElement('p');
  message.className = 'diagnosis-message'; message.textContent = report.message;
  const suggestion = document.createElement('p');
  suggestion.className = 'diagnosis-suggestion'; suggestion.textContent = '怎么改：' + report.suggestion;
  const locate = document.createElement('button');
  locate.className = 'secondary'; locate.textContent = '定位到代码第 ' + report.displayLine + ' 行 ↑';
  locate.addEventListener('click', () => {
    const editor = $('code-editor'), lines = editor.value.split('\n');
    const start = lines.slice(0, report.line - 1).join('\n').length + (report.line > 1 ? 1 : 0);
    const offset = start + Math.min(report.column - 1, (lines[report.line - 1] || '').length);
    editor.focus(); editor.setSelectionRange(offset, Math.min(editor.value.length, offset + 1));
    editor.scrollTop = Math.max(0, (report.line - 2) * 25);
    lineNumbers(report.line);
    editor.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
  card.append(heading, location, code, message, suggestion, locate);
  if (current().workshop) {
    if (!report.line) { location.remove(); code.remove(); locate.remove(); }
    if (detailed) {
      const context = document.createElement('p'); context.textContent = task().explanation || current().exampleNote; card.append(context);
      if (report.raw) { const details = document.createElement('details'), summary = document.createElement('summary'), raw = document.createElement('pre'); summary.textContent = '查看原始错误信息'; raw.className = 'diagnosis-source'; raw.textContent = report.raw; details.append(summary, raw); card.append(details); }
    }
    $('output-area').append(card); lineNumbers(report.line || 0); return;
  }
  if (detailed) {
    const title = document.createElement('h4'); title.textContent = '你的代码执行到了哪一步';
    card.append(title);
    if (!report.trace.length) {
      const note = document.createElement('p'); note.textContent = '第一条语句还没有完整通过检查，先修改上面指出的位置。'; card.append(note);
    } else {
      const list = document.createElement('ol');
      for (const entry of report.trace) {
        const item = document.createElement('li'), source = document.createElement('code'), meaning = document.createElement('span');
        source.textContent = '第 ' + (entry.line + 2) + ' 行：' + entry.source;
        meaning.textContent = entry.kind === 'print' ? '这一句输出 ' + JSON.stringify(entry.value) : entry.kind === 'declare' ? '声明 ' + entry.type + ' 变量 ' + entry.name + '，保存的值是 ' + entry.value : '把变量 ' + entry.name + ' 更新为 ' + entry.value;
        item.append(source, meaning); list.append(item);
      }
      card.append(list);
    }
  }
  $('output-area').append(card);
  lineNumbers(report.line);
}
function analyzeCurrent() {
  if (gameMode) { runGame(true); return; }
  if (localCourse) { runLocalCourse(true); return; }
  if (current().workshop) { runWorkshop(true); return; }
  markAssisted();
  const code = $('code-editor').value;
  const assessment = course().step === 'learn' ? (() => { const result = runStatements(code); return { result, verdict: { passed: result.ok } }; })() : assessTask(code, task(), phase().assisted);
  lastResult = assessment.result;
  $('output-area').replaceChildren();
  renderDiagnosis(assessment.result, assessment.verdict, true);
  $('result-badge').textContent = '当前代码分析';
  $('result-badge').className = 'result-badge';
  announce('分析已经显示在结果区：包含你写的语句、执行结果和需要修改的位置。点击定位按钮就能回到对应代码。');
  $('output-title').closest('.output-card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  save();
}
// Reading tips are a local, repeatable digest. They never consume assessment hints.
let readingTip = 0;
function readingTips() {
  const lesson = current();
  if (!lesson.knowledgePoints || isAssessment()) return null;
  if (isDemonstration()) return lesson.walkthrough;
  return lesson.concepts.slice(0, lesson.reading?.core || 3).map(c => c.definition);
}
function updateHintLabel() {
  const tips = readingTips();
  const count = phase().hints;
  const first = isDemonstration() ? '逐步讲代码' : '回顾本课要点';
  $('hint-label').textContent = tips ? (readingTip ? '下一条' : first) :
    isDemonstration() ? '查看提示' : !count ? '查看提示' : count < 3 ? '下一条提示' : '回看提示';
  $('hint-level').textContent = tips || isDemonstration() || count ? '' : '共 3 条';
}
function hint() {
  const tips = readingTips();
  if (tips?.length) {
    const index = readingTip;
    const label = isDemonstration() ? '代码讲解' : current().concepts[index].title;
    announce(tips[index], 'hint', `${label} · ${index + 1} / ${tips.length}`);
    readingTip = (index + 1) % tips.length;
    updateHintLabel();
    return;
  }
  const p = phase();
  if (isDemonstration()) {
    if (worksheetCourse) { announce('先看案例给了哪些材料，自己推一遍，再和最后的核对结果比较。', 'hint'); return; }
    announce(current().solvedExample ? '先看关键语句，再对照预期结果。哪一行不明白，可以直接问我。' : '对照例子看本课用到的写法，再做下方的理解检查。看不明白的代码可以直接问我。', 'hint');
    return;
  }
  if (p.hints >= task().hints.length) {
    const prior = $('coach-messages').querySelector('.hint.recap');
    if (prior) prior.remove();
    announce(task().hints.map((t, i) => `${i + 1}. ${t}`).join('\n'), 'hint recap', '提示回顾');
    showAnswerButton();
    return;
  }
  markAssisted();
  const index = p.hints++;
  let text = task().hints[index];
  if (lastResult && !lastResult.ok && index === 0) text = lastResult.error.hint;
  announce(text, 'hint', `提示 ${index + 1} / 3`);
  updateHintLabel();
  if (p.hints === task().hints.length && course().step !== 'learn') showAnswerButton();
  if (isAssessment()) $('topic-tag').textContent = '提示后练习';
  save();
}
function showAnswerButton() {
  if (course().step === 'learn' || isDemonstration() || $('coach-answer')) return;
  const wrap = document.createElement('div'); wrap.className = 'coach-message';
  const button = document.createElement('button'); button.id = 'coach-answer'; button.className = 'secondary'; button.textContent = worksheetCourse ? '查看参考作答' : '查看参考答案与解释';
  button.addEventListener('click', () => {
    markAssisted();
    if (worksheetCourse) {
      const {answer, explanation} = task();
      showDialog('参考作答', '<p>' + escape(answer) + '</p>' + (answer.trim() === explanation ? '' : '<h3>核对依据</h3><p>' + escape(explanation) + '</p>') + '<p>也可以用自己的方法作答，写明依据即可。</p>');
      return;
    }
    if (gameMode) { showDialog('一种可接受的作品示例', '<pre>' + escape(task().answer) + '</pre><p>' + escape(task().explanation) + '</p><p>这是示例，不是必须照抄的标准答案。请按本题量规验证自己的作品；网页未执行 Godot。查看后记录为提示后自查。</p>'); return; }
    if (current().workshop) { showDialog('参考答案 · 看懂后再动手', '<pre>' + escape(task().answer) + '</pre><p>' + escape(task().explanation) + '</p><p>这是一种写法，你也可以用其他满足题目要求的代码完成。查看后会记录为提示后完成。</p>'); return; }
    showDialog('参考答案 · 看懂后再动手', '<p>' + escape(task().explanation) + '</p><pre>' + escape(task().answer) + '</pre><p>关闭后试着自己输入，观察每个部分的作用。查看答案会记录为提示后完成。</p>');
  }); wrap.append(button); $('coach-messages').append(wrap);
}
async function explain(question = '', companionRole, options) {
  if (liveCoach.busy) return;
  const message = question.trim() || '请把本课当前这一步换成更容易理解的说法，简短讲清重点。';
  const progress = phase(), assessment = isAssessment();
  if (question.trim()) announce(message,'user','你');
  const response = await liveCoach.ask(message, companionRole, options);
  if (!response) return;
  if (assessment) { progress.assisted = true; save(); }
  if (!response.visible) return response;
  announce(response.reply);
  document.querySelector('.coach-disclosure').textContent = (response.model || 'Gemini').replace(/^google\//,'') + ' · 可以继续追问';
  if (assessment) $('topic-tag').textContent = '提示后练习';
  return response;
}
function showSummary() {
  if (gameMode) { showGameSummary(); return; }
  if(localCourse){showDialog(worksheetCourse ? '学习记录' : '你的实验记录',(worksheetCourse ? '<p>下表记录独立完成、提示后完成和跳过的练习。</p><ul>' : '<p>以下是本人填写的实验自查，平台未自动运行或认证本地作品。</p><ul>')+lessons.map((lesson,index)=>'<li>'+escape(lesson.title)+'：'+({independent:'独立自查已记录','with-help':'提示后自查已记录',skipped:'已跳过'}[state.courses[index].finished]||'尚未完成')+'</li>').join('')+'</ul>');return;}
  showDialog('你的学习记录', '<p>已完成与已跳过会分别记录。你可以随时从课程目录回到任何一课，代码草稿仍然保留。</p><ul>' + lessons.map((lesson, index) => '<li>' + escape(lesson.title) + '：' + ({ independent: '独立检测通过', 'with-help': '提示后完成', skipped: '已跳过（自评已会，可回来补练）' }[state.courses[index].finished] || '尚未完成') + (journey ? '；项目：' + (state.courses[index].phases.project?.snapshot ? '已通过' : '未通过') + '；独立题：' : '；手写：') + (state.courses[index].phases.write?.passed ? state.courses[index].phases.write.assisted ? '提示后通过' : '独立通过' : '尚未完成') + '</li>').join('') + '</ul><p>本课程按阶段组织，共 ' + chapters.length + ' 章、' + lessons.length + ' 节课。</p>');
  if (journey) $('dialog-body').prepend(studyButton('我的'+projectName+' · 版本与纪念包',projectRecord));
}
function updateNextButton() {
  const step = course().step;
  const nextCase = {learn:'practice', practice:'check', check:'write'}[step];
  const label = journey && nextCase==='write' && !course().solo ? '下一步：项目接写' : current().knowledgePoints && nextCase ? '下一步：' + readingSteps[nextCase][0] : worksheetCourse && nextCase ? '下一步：' + caseSteps[nextCase][0] : step === 'learn' ? '下一步：看例子' : step === 'practice' ? '下一步：自己改' : step === 'check' ? '第四步：独立应用' : state.lesson < lessons.length - 1 ? '进入下一课' : '查看学习记录';
  $('next-step').innerHTML = '<span>' + label + '</span><span class="next-arrow" aria-hidden="true"><svg class="action-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-6-6 6 6-6 6"/></svg></span>';
  $('next-step').setAttribute('aria-label', label);
}
function nextLesson() {
  if (state.lesson >= lessons.length - 1) { showSummary(); return; }
  state.lesson++;
  render(); save();
  showLessonStart();
}
function skipLesson() {
  if (!course().finished) course().finished = 'skipped';
  save();
  if (state.lesson === lessons.length - 1) { renderNavigation(); showSummary(); }
  else { nextLesson(); $('lesson-bottom-copy').textContent = '已跳过上一课，草稿已保留。'; }
}

function configureCourseSelector() {
  document.querySelector('.skip').addEventListener('click', event => { event.preventDefault(); showLessonStart(); });
  for (const item of courseNames) $('course-select').add(new Option(item.name + ' · 系统课程', item.id));
  $('course-select').value = selectedCourse;
  if (!officialCourse && !gameMode) document.querySelector('.chapter-label>span').textContent = stages.length + ' 个阶段 · ' + chapters.length + ' 章';
  $('course-select').onchange = () => { location.hash = 'course=' + $('course-select').value; };
  if (officialCourse) {
    $('course-name').textContent = languageName + ' · 平台原创课程';
    $('course-breadcrumb').textContent = languageName + ' 课程';
    document.querySelector('.chapter-label>span').textContent = chapters.length + ' 章 · 系统课程';
    $('course-search').placeholder = '搜索本课程知识点';
  }
  if (!gameMode) return;
  $('course-name').textContent = 'AI 协作与游戏制作';
  $('course-breadcrumb').textContent = 'AI 协作游戏';
  document.querySelector('.chapter-label>span').textContent = '12周 · 六个阶段';
  $('course-search').placeholder = '搜索：向量、存档、玩家测试…';
}
function showGameGuide() {
  showDialog('12 周 · AI 协作编程与游戏制作', '<p>面向已有一点编程经验的学习者。每周两课，用 Godot 与 GDScript 制作、测试并交付 2D 游戏。</p><p>理论讲义 → 看例子 → 自己改 → 独立应用。第二步可在本地跟做，第三步修复给定实现，第四步独立完成新的作品任务。</p><p>网页核对选择题，并保存你的代码、设计和自查证据。请在 Godot 或实际交付环境中验证结果。有疑问可以问星伴。</p><p><a href="/game-project.zip" download>下载最小游戏起步项目与操作说明</a> · <a href="https://docs.godotengine.org/en/stable/" target="_blank" rel="noopener noreferrer">Godot 官方文档</a></p>');
}
function renderGameContent() {
  const lesson = current(), step = course().step, target = task(), p = phase();
  $('content-kicker').textContent = ({learn:'理论讲义',practice:'看例子 · 可以跟做',check:'自己改一改',write:'独立应用'})[step];
  $('content-title').textContent = step === 'learn' ? lesson.objective : step === 'practice' ? '从示范到动手' : target.title;
  $('topic-tag').textContent = p.assisted ? '提示后自查' : step === 'learn' ? lesson.tag : target.validation === 'local' ? '本地实践' : '作品自查';
  if (step === 'learn') {
    $('lesson-content').innerHTML = '<ul class="knowledge-points">' + lesson.paragraphs.map(text => '<li>'+formatExplanation(text)+'</li>').join('') + '</ul><details class="new-words"><summary>术语解释 · 点开看</summary><dl>'+lesson.terms.map(([word,meaning])=>'<div><dt>'+escape(word)+'</dt><dd>'+formatExplanation(meaning)+'</dd></div>').join('')+'</dl></details><div class="quiz-box"><div class="quiz-label">概念检查</div><p class="quiz-question">'+escape(lesson.quiz.question)+'</p><div class="quiz-options">'+lesson.quiz.choices.map((choice,index)=>'<button class="quiz-choice'+(course().quiz===index?' selected':'')+'" data-choice="'+index+'">'+escape(choice)+'</button>').join('')+'</div><p class="quiz-response">'+(course().quiz===null?'':(course().quiz===lesson.quiz.answer?'概念题正确。':'再想一想。')+escape(lesson.quiz.explanation))+'</p></div>';
    document.querySelectorAll('[data-choice]').forEach(button=>button.addEventListener('click',()=>{course().quiz=Number(button.dataset.choice);save();renderContent();}));
  } else {
    const example = step === 'practice' ? '<pre class="example-code">' + escape(lesson.example) + '</pre><p class="example-context">' + escape(lesson.exampleNote) + '</p><h3 class="lesson-section-title">跟着试一试</h3>' : '';
    $('lesson-content').innerHTML = example + '<p>'+escape(target.description)+'</p>'+(step==='write'?'<p class="scaffold-note">'+escape(target.scaffoldNote)+'</p>':'')+'<div class="task-tip">'+(target.validation==='local'?'在 Godot 本地运行后，记录结果并按量规自查。':'写出完整作品或排错记录，再用具体证据逐项自查。')+'</div>';
    if (target.probe) {
      const q=target.probe, box=document.createElement('div'); box.className='quiz-box';
      box.innerHTML='<div class="quiz-label">网页推演 · 仅核对此题，不验证作品</div><p class="quiz-question">'+escape(q.question)+'</p><div class="quiz-options">'+q.choices.map((c,i)=>'<button class="quiz-choice'+(p.probe===i?' selected':'')+'" data-probe="'+i+'">'+escape(c)+'</button>').join('')+'</div><p class="quiz-response">'+(Number.isInteger(p.probe)?(p.probe===q.answer?'推演题正确。':'推演还需调整。')+escape(q.explanation):'')+'</p>';
      $('lesson-content').append(box);
      box.querySelectorAll('[data-probe]').forEach(button=>button.addEventListener('click',()=>{p.probe=Number(button.dataset.probe);p.passed=false;if(p.probe!==q.answer)markAssisted();save();renderContent();}));
    }
  }
  const context=document.createElement('details');context.className='local-lab';
  context.innerHTML='<summary>项目实践、按需先修与 AI 分工 · 点开看</summary><p><strong>本课交付：</strong>'+escape(lesson.deliverable)+'</p><p><strong>AI 分工：</strong>'+escape(lesson.ai)+'</p><p>每课5小时，建议把至少4小时留给制作、调试和验证。没有完成的外部测试继续留为待办，不填写虚构证据。</p><h3>'+escape(lesson.lab.title)+'</h3><ol>'+lesson.lab.steps.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol><p><strong>验收观察：</strong>'+escape(lesson.lab.verify)+'</p><p><a href="/game-project.zip" download>下载最小游戏起步项目与说明</a>（提供场景框架，核心逻辑仍需你练习。）</p>';
  for(const prior of lesson.prerequisites||[]) {
    const item=document.createElement('p'),link=document.createElement('a');link.textContent=prior.label;
    if (/^#(?:course=game&)?lesson=[A-Z0-9-]+$/.test(prior.href)) link.href=prior.href;
    item.append(link,document.createTextNode(' · '+prior.note));context.append(item);
  }
  $('completion-area').after(context);
  const references=document.createElement('div');references.className='lesson-sources';references.append(document.createTextNode('官方参考：'));
  for(const source of lesson.sources){if(!/^https:\/\//.test(source.url))continue;const a=document.createElement('a');a.href=source.url;a.textContent=source.title;a.target='_blank';a.rel='noopener noreferrer';references.append(a);}
  const resources = document.createElement('div'); resources.id = 'lesson-resources';
  document.querySelector('.course-files .learning-tools').append(resources);
  resources.append(references);
  const downloads=document.createElement('div');downloads.className='lesson-downloads';
  const handout=document.createElement('button');handout.className='secondary';handout.textContent='下载本课讲义与实践步骤 ↓';handout.addEventListener('click',()=>downloadGameText(lesson.id+'-课程.md',gameCourse.lessonMarkdown(lesson)));
  const draft=document.createElement('button');draft.className='secondary';draft.textContent='下载本课草稿与自查记录 ↓';draft.addEventListener('click',()=>{
    const entries=Object.entries(course().phases).flatMap(([key,value])=>['## '+key,value.code,...(value.review||[]).map((r,i)=>(r.met?'[已自查] ':'[待验证] ')+(i+1)+' '+r.evidence)]);
    downloadGameText(lesson.id+'-我的记录.md',['# '+lesson.title,...entries,'以上为本人填写的自查记录，网页未执行 Godot 或核实外部证据。'].join('\n\n'));
  });downloads.append(handout,draft);resources.append(downloads);
}
function configureGameEditor() {
  const lesson=current(), step=course().step, target=task(), p=phase();
  document.querySelector('.code-card').classList.add('workshop-editor');
  document.querySelector('.code-card').setAttribute('aria-label','作品与自查区');
  $('code-editor').readOnly=false;
  const format=step==='learn'?'text':target.format;
  const label=step==='learn'?'示例笔记':format==='gdscript'?'你的代码':format==='json'?'你的数据':'你的方案与记录';
  $('editor-heading').textContent=label;
  $('code-editor').setAttribute('aria-label',label);
  document.querySelector('label[for="code-editor"]').textContent=label;
  $('code-editor').placeholder=step==='write'?'从空白完整写出这道新题的实现或方案':'在这里修改并记录你的实现';
  $('code-editor').style.height='260px';
  document.querySelector('.file-tab').textContent=format==='gdscript'?'练习.gd':format==='json'?'数据.json':'作品.md';
  $('workshop-template').classList.add('hidden');$('java-input-section').classList.add('hidden');
  $('editor-note').textContent=format==='gdscript'?'回车自动缩进 · 在 Godot 本地运行':'草稿自动保存 · 以证据自查作品';
  $('run-label').textContent=step==='learn'?'检查概念题':'检查自查记录';
  $('run-code').querySelector('span').textContent=step==='learn'?'◇':'✓';
  $('output-title').textContent='反馈与自查记录';
  $('scope-copy').textContent='网页只核对概念/推演选择题以及你是否填写作品和量规证据。GDScript、关卡、性能、玩家测试与发布均需在本地或外部平台实际验证；这里记录的是本人自查，不是 Godot 编译、运行或作品质量认证。';
  $('result-badge').textContent=p.passed?'上次自查已记录':'尚未检查';
  $('result-badge').className='result-badge';
  $('output-area').textContent='概念题由网页核对，作品由你按量规自查。';
  $('analyze-code').childNodes[1].textContent='按量规检查我的记录';
  $('coach-question').placeholder='问问本课术语、验证步骤或提示…';
  $('coach-messages').replaceChildren();
  announce(step==='learn'?lesson.objective+'\n看完知识点，再进入示例。':step==='check'?'起始稿有一个明确问题。请修复后记录验证证据；下一步会换新题。':step==='write'?'换一道新题，完成自己的实现并记录验证结果。':'先看完整示范，有余力可以跟着做一次。');
  let review=$('game-review');if(!review){review=document.createElement('div');review.id='game-review';document.querySelector('.editor-footer').before(review);}
  review.replaceChildren();review.classList.toggle('hidden',step==='learn');
  if(step==='learn')return;
  p.review ||= target.rubric.map(()=>({met:false,evidence:''}));
  const note=document.createElement('p');note.className='task-tip';note.textContent='本人自查量规：写下操作、实际结果及文件或版本号；未验证的项目先留空。';review.append(note);
  target.rubric.forEach((criterion,index)=>{
    p.review[index] ||= {met:false,evidence:''};const item=p.review[index],field=document.createElement('fieldset');
    const legend=document.createElement('legend');legend.textContent=(index+1)+'. '+criterion;field.append(legend);
    const evidence=document.createElement('textarea');evidence.id='game-evidence-'+index;evidence.rows=2;evidence.maxLength=2000;evidence.value=item.evidence;evidence.setAttribute('aria-label','第'+(index+1)+'项验证证据');evidence.placeholder='记录你实际做了什么、观察到什么；未验证就先留空';
    const label=document.createElement('label'),met=document.createElement('input');met.type='checkbox';met.checked=item.met;met.dataset.reviewMet=index;label.append(met,document.createTextNode('我已按此项实际验证/评审，并记录证据'));
    const update=()=>{p.passed=false;$('completion-area').replaceChildren();$('result-badge').textContent='自查记录已修改';save();};
    evidence.addEventListener('input',()=>{item.evidence=evidence.value;update();});met.addEventListener('change',()=>{item.met=met.checked;update();});
    field.append(evidence,label);review.append(field);
  });
}
function invalidateGameEvidence() {
  if (!gameMode && !localCourse) return;
  (phase().review || []).forEach(item => { item.met = false; });
  document.querySelectorAll('[data-review-met]').forEach(input => { input.checked = false; });
}
function runGame(detailed=false) {
  const p=phase();p.code=$('code-editor').value;$('output-area').replaceChildren();
  if(course().step==='learn') {
    const correct=course().quiz===current().quiz.answer;p.passed=correct;
    $('result-badge').textContent=correct?'概念题已核对':'先完成概念题';
    addOutput(correct?'此题答案正确。'+current().quiz.explanation+'\n这只验证了概念题，没有执行示例代码。':'请在讲解区选择一个答案，再核对解释。示例笔记不会在网页执行。');
    save();return;
  }
  if(detailed)markAssisted();
  const verdict=gameCourse.reviewGameTask(task(),p);p.passed=verdict.passed;
  p.verification='self-review';const editedFailure=recordAttempt(p,p.code,verdict.passed);
  $('result-badge').textContent=verdict.passed?(p.assisted?'提示后自查已记录':'独立自查已记录'):'还有待自查项';
  $('result-badge').className='result-badge'+(verdict.passed?' success':' error');
  addOutput(verdict.passed?'你填写的作品和逐项自查记录已保存。本站没有执行 Godot，也没有验证玩家测试或发布结果。':verdict.issues.join('\n'));
  if(detailed||editedFailure||!verdict.passed)addOutput(task().explanation+'\n若本地仍报错，先记录复现步骤、完整错误与行号，再只改一个原因并重新测试。');
  $('completion-area').replaceChildren();
  if(verdict.passed&&isAssessment()) {
    if(course().step==='write'&&course().finished!=='independent')course().finished=verdict.status;
    const card=document.createElement('section');card.className='completion-card';
    const heading=document.createElement('h3');heading.textContent=course().step==='write'?'本课手写作品自查已记录':'第三步自查已记录，下一步换新题';
    const note=document.createElement('p');note.textContent='记录类别：'+(p.assisted?'提示后完成':'独立完成')+'（本人自查）。'+current().deliverable;card.append(heading,note);$('completion-area').append(card);
  }
  renderNavigation();save();
  announce(verdict.passed?'自查记录已经保存。继续下一步前，请确认所有勾选都来自实际验证。':'还有待自查项。可以继续修改草稿，或逐条查看提示；未完成的本地测试不用勾选。');
}
function showGameSummary() {
  showDialog('游戏课程 · 本人自查记录','<p>独立、提示后、跳过分别记录。作品状态来自本人自查，本站未执行 Godot 或核实外部交付。</p><ul>'+lessons.map((l,i)=>'<li>'+escape(l.title)+'：'+({independent:'独立自查已记录','with-help':'提示后自查已记录',skipped:'已跳过'}[state.courses[i].finished]||'未完成自查')+'</li>').join('')+'</ul>');
}
function downloadGameText(name,text) {
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function renderProjectMaterials({ title, deliverable, files, attachments = [], reference }) {
  const section = document.createElement('details');
  section.className = 'lesson-detail';
  section.id = 'project-materials';
  section.open = true;
  const summary = document.createElement('summary');
  summary.textContent = title || '实操材料与交付';
  const note = document.createElement('p');
  note.textContent = deliverable;
  const downloads = document.createElement('div');
  downloads.className = 'lesson-downloads';
  for (const [name, content] of files) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary';
    button.textContent = '下载 ' + name;
    button.addEventListener('click', () => downloadGameText(name, (name.endsWith('.csv') ? '\uFEFF' : '') + content + '\n'));
    downloads.append(button);
  }
  for (const path of attachments) {
    const link = document.createElement('a');
    link.className = 'secondary';
    link.href = path;
    link.download = path.split('/').at(-1);
    link.textContent = '下载 ' + link.download;
    downloads.append(link);
  }
  section.append(summary, note, downloads);
  if (reference) {
    const official = document.createElement('a');
    official.className = 'inline-link';
    official.href = reference[1];
    official.target = '_blank';
    official.rel = 'noopener noreferrer';
    official.textContent = reference[0];
    section.append(official);
  }
  return section;
}

// A short detour to an earlier explanation should not lose the current answer,
// step or place. Even a chapter question can point into another lesson.
function reviewAt(id, heading, questionIndex) {
  const target = lessons.findIndex(item => item.id === id);
  if (target < 0) return;
  const origin = state.lesson, step = course().step, formerStep = state.courses[target].step;
  state.lesson = target;
  course().step = 'learn';
  render();
  const index = current().concepts.findIndex(c => c.title === heading);
  const section = $('lesson-concept-' + Math.max(index, 0));
  if (!section) return;
  const back = studyButton(questionIndex == null ? '返回原课 · ' + lessons[origin].title : '返回刚才的题目', () => {
    state.courses[target].step = formerStep;
    state.lesson = origin;
    course().step = step;
    render();
    const question = $('lesson-content').querySelectorAll('.theory-checks .quiz-box')[questionIndex];
    if (question) {
      question.closest('details').open = true;
      focusReading(question);
    } else showLessonStart();
  });
  back.classList.add('study-back');
  section.prepend(back);
  focusReading(section);
}
function renderTheoryChecks(checks, label) {
  const lesson = current();
  const details = document.createElement('details');
  details.className = 'lesson-detail theory-checks';
  const summary = document.createElement('summary');
  summary.textContent = label || (lesson.knowledgePoints ? '随堂自测（' : '理论自测（') + checks.length + ' 题）';
  details.append(summary);
  if (lesson.knowledgePoints) details.classList.add('reading-checks');
  const links = lesson.knowledgePoints && (course().step === 'write'
    ? lesson.chapterRevisit : lesson.studyRoute?.revisit.map(text => [lesson.id, text]));
  for (const [number, [topic, prompt, choices, correct, explanation, code]] of checks.entries()) {
    const question = document.createElement('section');
    question.className = 'quiz-box';
    question.innerHTML = '<h3 class="quiz-label">' + escape(topic) + '</h3><p class="quiz-question">' + escape(prompt) + '</p>' +
      (code ? '<pre class="example-code"><code>' + escape(code) + '</code></pre>' : '') +
      '<div class="quiz-options"></div><div class="quiz-response" aria-live="polite"></div>';
    const options = question.querySelector('.quiz-options');
    const feedback = question.querySelector('.quiz-response');
    function showAnswer() {
      const selected = choices.indexOf(course().theoryAnswers?.[prompt]);
      Array.from(options.children).forEach((button, index) => {
        button.classList.toggle('selected', index === selected);
        button.setAttribute('aria-pressed', String(index === selected));
      });
      if (links?.[number] && selected >= 0 && selected !== correct) {
        const [id, title] = links[number];
        const retry = studyButton('回看 · ' + title, () => reviewAt(id, title, number));
        const solution = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = '查看正确选项与解析';
        solution.append(summary, document.createTextNode('正确选项是 ' + String.fromCharCode(65 + correct) + '。' + explanation));
        const sourceIndex = lesson.theoryChecks.indexOf(checks[number]);
        const hint = lesson.choiceHints?.[sourceIndex]?.[selected];
        const clue = document.createElement('p');
        clue.className = 'choice-clue';
        clue.textContent = '提示：' + (hint || '回到讲义，找一找题目里提到的条件。');
        feedback.replaceChildren(clue, retry, solution);
      } else {
        feedback.textContent = selected < 0 ? '' : (selected === correct ? '回答正确。' : '正确选项是 ' + String.fromCharCode(65 + correct) + '。') + explanation;
      }
    }
    choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-choice';
      const letter = String.fromCharCode(65 + index) + '　';
      if (lesson.knowledgePoints) {
        const mark = document.createElement('span');
        const answer = document.createElement('span');
        mark.textContent = letter;
        answer.textContent = choice;
        button.append(mark, answer);
      } else button.textContent = letter + choice;
      button.addEventListener('click', event => {
        (course().theoryAnswers ||= {})[prompt] = choice;
        showAnswer();
        if (event.isTrusted && lesson.knowledgePoints) {
          // Reveal only the short feedback, and only if the fixed toolbar
          // covers it. Restoring progress and returning from a reading never scroll.
          const view = document.querySelector('.lesson-bottom').getBoundingClientRect().top;
          const note = feedback.querySelector('.choice-clue') || feedback;
          const overlap = note.getBoundingClientRect().bottom - view + 14;
          const dy = Math.min(overlap, button.getBoundingClientRect().top - 10);
          if (dy > 0) window.scrollBy({top:Math.ceil(dy), behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
        }
        save();
      });
      options.append(button);
    });
    showAnswer();
    details.append(question);
  }
  return details;
}

function variationPanel(variation) {
  const panel = document.createElement('details');
  panel.className = 'lesson-detail study-walkthrough';
  const label = document.createElement('summary');
  label.textContent = '逐步讲解与变式示例';
  const intro = document.createElement('p');
  intro.textContent = variation.description;
  panel.append(label);
  for (const step of variation.steps) {
    const paragraph = document.createElement('p');
    paragraph.textContent = step;
    panel.append(paragraph);
  }
  const heading = document.createElement('h4');
  heading.textContent = '换个条件，看改法和结果';
  panel.append(heading,intro);
  for (const [title,text] of variation.rows) {
    const caption = document.createElement('p');
    caption.textContent = title;
    const body = document.createElement('pre');
    body.className = 'example-code';
    body.textContent = text.trimEnd();
    panel.append(caption,body);
  }
  return panel;
}

function renderWorkshopContent() {
  const lesson = current(), step = course().step, target = task();
  const solvedExample = isDemonstration() && lesson.solvedExample;
  $('content-kicker').textContent = worksheetCourse ? caseSteps[step][0] : step === 'learn' ? (lesson.theoryChecks ? '理论讲义' : '今天学什么') : solvedExample ? '例题' : isDemonstration() ? '看例子 · 带着讲解读代码' : step === 'check' ? '自己改一改' : '独立应用';
  if (lesson.knowledgePoints) $('content-kicker').textContent = isProject() ? '项目接写' : readingSteps[step][0];
  $('content-title').textContent = step === 'learn' ? lesson.objective : solvedExample || target.title;
  $('topic-tag').textContent = isAssessment() ? phase().assisted ? '提示后练习' : '试着独立完成' : lesson.tag;
  if (isDemonstration()) {
    const browserPreview = officialCourse?.runtime === 'browser';
    const notes = lesson.exampleFocus ? '<p class="example-context" data-source-text="' + escape(lesson.exampleFocus) + '">' + formatExplanation(lesson.exampleFocus) + '</p>' : '';
    const tryInput = selectedCourse === 'python' && !!lesson.exampleInput && !lesson.exampleInput.trimEnd().includes('\n');
    const input = lesson.exampleInput && !tryInput ? '<div class="target-label">示例输入</div><pre class="target-code">' + escape(lesson.exampleInput.trimEnd()) + '</pre>' : '';
    const resultLabel = tryInput ? '输入 ' + escape(lesson.exampleInput.trimEnd()) + ' 时的预期输出' : artifactCourse ? '核对目标' : localCourse ? '观察目标' : '预期输出';
    const action = worksheetCourse ? '查看练习准备' : softwareCourse ? '查看软件准备' : promptCourse ? '复制示例提示词' : browserPreview ? '预览这个例子' : localCourse ? '查看本地运行方式' : '运行这个例子';
    const scope = tryInput ? '运行时，代码和输入会发送到 Wandbox。请使用练习数据。' : worksheetCourse ? '按案例操作或推演，再核对结果。' : softwareCourse ? '在对应软件中跟做，再回来核对结果。' : promptCourse ? '把提示词贴到自己的工具，或用示例材料离线核对。' : browserPreview ? '预览只显示 HTML/CSS。表单提交与脚本需在自己的环境验证。' : localCourse ? '在自己的环境运行后，对照观察目标核对结果。' : officialCourse?.id === 'go' ? '代码发送至 Compiler Explorer 的 Go 1.23.8 隔离环境执行。' : '代码发送至 Wandbox 的隔离环境执行。';
    const annotations = new Map(lesson.exampleAnnotations);
    const displayCode = annotations.size ? lesson.example.split('\n').map((line, index) => {
      const note = annotations.get(index + 1);
      return escape(line) + (note ? '<span class="example-annotation">　' + escape(note) + '</span>' : '');
    }).join('\n') : escape(lesson.guidedSource);
    const exampleCode = softwareCourse ? '<ol class="knowledge-points">' + lesson.example.split('\n').map(line => '<li>' + escape(line.replace(/^\d+\. /, '')) + '</li>').join('') + '</ol>' : lesson.exampleExcerpt
      ? '<div class="target-label">本节关键代码</div><pre class="example-code">' + escape(lesson.exampleExcerpt) + '</pre><details class="optional-details"><summary>查看完整示例</summary><pre class="example-code">' + escape(lesson.guidedSource) + '</pre></details>'
      : '<pre class="example-code">' + displayCode + '</pre>';
    const resultBlock = worksheetCourse ? '' : '<div class="target-label">' + resultLabel + '</div><pre class="target-code lesson-example-output">' + escape(lesson.expectedOutput.trimEnd()) + '</pre>';
    const program = exampleCode + (worksheetCourse ? '' : notes) + input + resultBlock + '<div class="lesson-downloads"><button type="button" class="primary" id="example-run">' + action + '</button><button type="button" class="secondary hidden" id="example-stop">停止等待</button></div><p class="scaffold-note">' + scope + '</p>';
    $('lesson-content').innerHTML = program;
    if (tryInput) {
      const field = document.createElement('div');
      field.className = 'python-demo-input';
      field.innerHTML = '<label for="example-input">程序输入</label><input id="example-input" type="text" maxlength="1999" autocomplete="off" spellcheck="false"><button type="button">还原示例</button>';
      const box = field.querySelector('input'), reset = field.querySelector('button');
      box.defaultValue = lesson.exampleInput.replace(/\r?\n$/, '');
      reset.disabled = true;
      box.addEventListener('input', () => { reset.disabled = box.value === box.defaultValue; });
      reset.addEventListener('click', () => {
        box.value = box.defaultValue;
        reset.disabled = true;
        box.focus();
      });
      $('example-run').parentElement.before(field);
    }
    if (lesson.knowledgePoints && lesson.guidedSource) exampleCopy(lesson.guidedSource, sourceFileName);
    if (lesson.variationNotes) $('lesson-content').append(variationPanel(lesson.variationNotes));
    if (selectedCourse === 'java' && lesson.variation) $('lesson-content').append(exampleNotes(lesson));
    if (lesson.exampleTrace) {
      const trace = document.createElement('details');
      trace.className = 'lesson-detail';
      const label = document.createElement('summary');
      label.textContent = '先预测输出，再逐行核对变量的指向';
      const steps = document.createElement('ol');
      for (const [statement, state] of lesson.exampleTrace) {
        const item = document.createElement('li');
        const code = document.createElement('code');
        code.textContent = statement;
        const note = document.createElement('p');
        note.textContent = state;
        item.append(code, note);
        steps.append(item);
      }
      trace.append(label, steps);
      $('lesson-content').querySelector('.lesson-example-output')?.previousElementSibling?.before(trace);
    }
    for (const [src, caption] of lesson.figures || []) {
      const figure = document.createElement('figure'), img = document.createElement('img'), text = document.createElement('figcaption');
      figure.className = 'case-screen'; img.src = src; img.alt = caption; img.loading = 'lazy';
      text.textContent = caption; figure.append(img, text); $('lesson-content').append(figure);
    }
    $('example-run').addEventListener('click', async event => {
      if (promptCourse) {
        const button = event.currentTarget;
        try { await navigator.clipboard.writeText(lesson.example); button.textContent = '已复制'; }
        catch { button.textContent = '可长按或选中示例复制'; }
      } else if (browserPreview) runLocalCourse();
      else if (localCourse) showSetupGuide();
      else runWorkshop();
    });
    $('example-stop').addEventListener('click', () => $('cancel-run').click());
    const prior = course().phases.practice;
    const draft = prior && [
      prior.code !== lesson.practice.starter && prior.code,
      prior.input !== (lesson.practice.stdin || '') && '程序输入\n' + prior.input,
      ...((prior.review || []).filter(item => item.evidence).map(item => item.evidence))
    ].filter(Boolean).join('\n\n');
    if (draft) {
      const download = document.createElement('button');
      download.type = 'button';
      download.className = 'secondary';
      download.textContent = '下载旧版练习草稿';
      download.addEventListener('click', () => downloadGameText(lesson.id + '-练习草稿.txt', draft));
      $('example-run').parentElement.append(download);
    }
    if (lesson.id === 'J01') {
      const drafts = Object.entries(state.archivedIntro || {}).flatMap(([id, entry]) =>
        Object.entries(entry.phases || {}).filter(([step, phase]) => step !== 'example' && typeof phase?.code === 'string' && phase.code.trim())
          .map(([step, phase]) => `【${id} · ${step}】\n${phase.code}`));
      if (drafts.length) {
        const download = document.createElement('button');
        download.type = 'button';
        download.className = 'secondary';
        download.textContent = '下载原第一章草稿';
        download.addEventListener('click', () => downloadGameText('Java-原第一章草稿.txt', drafts.join('\n\n')));
        $('example-run').parentElement.append(download);
      }
    }
  } else if (step === 'learn' && lesson.knowledgeFirst) {
    $('lesson-content').innerHTML = lessonExplanation(lesson);
    if (lesson.knowledgePoints) {
      if (lesson.reading) {
        $('content-title').innerHTML = '<span class="reading-topic">' + escape(lesson.reading.topic) + '</span>';
        const goal = document.createElement('p');
        goal.className = 'reading-goal';
        goal.textContent = lesson.reading.opening;
        const lead = document.createElement('p');
        lead.className = 'reading-lead';
        lead.textContent = lesson.reading.lead;
        $('lesson-content').prepend(goal, lead, readingPreview(lesson, runStatements));
      }
      const index = studyIndex(lesson, lessons, reviewAt);
      if (subjectStudy && lesson.id !== lessons[0].id) {
        index.append(studyButton(`回看 ${languageName} 示范讲义`, () => reviewAt(lessons[0].id)));
      }
      $('lesson-content').prepend(index);
    }
    if (lesson.theoryChecks) {
      const learnChecks = lesson.chapterChallenge ? lesson.theoryChecks.slice(0, -2) : lesson.theoryChecks;
      $('lesson-content').append(renderTheoryChecks(learnChecks));
    }
  } else if (step === 'learn') {
    const terms = lesson.terms === lesson.tokens ? [] : lesson.terms || [];
    const glossary = terms.length ? '<details class="new-words"' + (selectedCourse === 'java' ? ' open' : '') + '><summary>本课术语</summary><dl>' + terms.map(([word, meaning]) => '<div><dt>' + escape(word) + '</dt><dd>' + formatExplanation(meaning) + '</dd></div>').join('') + '</dl></details>' : '';
    $('lesson-content').innerHTML = lessonExplanation(lesson, lesson.teachingExample || lesson.example) +
      glossary + '<details class="lesson-detail"><summary>关键写法</summary><div class="token-list">' + lesson.tokens.map(([token, description]) => '<div><code>' + escape(token) + '</code><span>' + formatExplanation(description) + '</span></div>').join('') + '</div></details>';
  } else {
    const sampleInput = target.verificationCases ? '<div class="target-label">示例输入</div><pre class="target-code">' + escape(target.stdin.trimEnd()) + '</pre>' : '';
    const tip = worksheetCourse ? '完成案例，记下来你怎样核对结果。' : softwareCourse ? '在软件中完成操作，写下改动和实际核对结果。' : promptCourse ? (step === 'write' ? '试用自己的提示词，保存结果和核对记录。' : '先改提示词，再对照本页的核对目标。') : step === 'write' ? '题目不提供解题代码，请自己组织已学内容。写法可以不同，运行后按实际结果检查。' : step === 'check' ? '先自己修正已有代码。下一步换一道相近的新题，从头写出来。' : '先读目标，再修改下面的代码。运行后看真实结果，出错时按提示一次改一处。';
    const showsReference = worksheetCourse && target.answer.trim() === target.target.trim();
    const verifyLabel = showsReference ? '作答后查看参考改法' : '作答后核对验收条件';
    const verification = worksheetCourse
      ? '<details class="lesson-detail" id="worksheet-verification"><summary>' + verifyLabel + '</summary><p>' + escape(target.target.trim()) + '</p></details>'
      : '<div class="target-label">' + (artifactCourse ? '核对目标' : '希望看到的结果') + '</div><pre class="target-code">' + escape(target.target.replace(/\n$/, '')) + '</pre>';
    const javaTask = selectedCourse === 'java';
    const prompt = javaTask || isProject()
      ? target.description.split('\n').map(line => '<p class="task-part">' + escape(line) + '</p>').join('')
      : '<p>' + escape(target.description) + '</p>';
    const scaffold = step === 'write' && !isProject() && (!javaTask || lesson.workshop)
      ? '<p class="scaffold-note">' + escape(target.scaffoldNote) + '</p>' : '';
    $('lesson-content').innerHTML = prompt + scaffold + sampleInput + verification + (javaTask || isProject() || (journey && !course().solo && step === 'check') ? '' : '<div class="task-tip">' + tip + '</div>');
    const materials = !isProject() && (lesson.projectMaterials || lesson.worksheetLab);
    if (step === 'write' && materials) {
      $('lesson-content').firstElementChild.after(renderProjectMaterials(materials));
    }
    if (showsReference) {
      const details = $('worksheet-verification');
      details.querySelector('summary').addEventListener('click', () => { if (!details.open) markAssisted(); });
    }
  }
  if ((step === 'learn' && (artifactCourse || !lesson.guidedExample)) || (isDemonstration() && !solvedExample)) {
    const quiz = document.createElement('div'); quiz.className = 'quiz-box';
    const label = lesson.quizRevision ? '情境练习' : (isDemonstration() ? '理解检查' : '先猜一猜') + ' · 答错也没关系';
    quiz.innerHTML = '<div class="quiz-label">' + label + '</div><p class="quiz-question">' + escape(lesson.quiz.question) + '</p><div class="quiz-options">' + lesson.quiz.choices.map((choice, index) => '<button type="button" class="quiz-choice" data-choice="' + index + '">' + escape(choice) + '</button>').join('') + '</div><p class="quiz-response" id="quiz-response" aria-live="polite"></p>';
    const options = quiz.querySelectorAll('[data-choice]');
    function showChoice() {
      options.forEach((button, index) => {
        const selected = index === course().quiz;
        button.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      quiz.querySelector('.quiz-response').textContent = course().quiz === null ? '' :
        (course().quiz === lesson.quiz.answer ? '回答正确。' : '这次还没选对。') + lesson.quiz.explanation;
    }
    showChoice();
    options.forEach((button, index) => button.addEventListener('click', () => {
      course().quiz = index;
      save();
      showChoice();
    }));
    $('lesson-content').append(quiz);
  }
  if (step !== 'learn' && (officialCourse?.context || lesson.previewHtml)) { const data = document.createElement('details'); data.className = 'lesson-detail'; const label = document.createElement('summary'); label.textContent = lesson.previewHtml ? '本课使用的 HTML 结构 · 展开查看' : '查看练习数据（每次运行重置）'; const body = document.createElement('pre'); body.className = 'example-code'; body.textContent = lesson.previewHtml || officialCourse.context; data.append(label, body); $('lesson-content').append(data); }
  if (step !== 'learn' && lesson.supportFiles?.length) {
    const files = document.createElement('details'); files.className = 'lesson-detail';
    if (worksheetCourse && isDemonstration()) files.open = true;
    const label = document.createElement('summary'); label.textContent = worksheetCourse ? '跟做示例' : '本课配套文件 · 展开查看（保留原路径）'; files.append(label);
    for (const [name, source] of lesson.supportFiles) {
      const title = document.createElement('h3'); title.textContent = name;
      const code = document.createElement('pre'); code.className = 'example-code'; code.textContent = source; files.append(title, code);
    }
    $('lesson-content').append(files);
  }
  if(step==='learn'&&officialCourse?.prerequisiteIds?.length){
    const details=document.createElement('details'),summary=document.createElement('summary');details.className='local-lab';summary.textContent='学习准备与先修课程';details.append(summary);
    const note=document.createElement('p');note.textContent=officialCourse.setup;details.append(note);
    for(const id of officialCourse.prerequisiteIds){const prior=programmingCourses.find(c=>c.id===id);if(!prior)continue;const row=document.createElement('p'),a=document.createElement('a');a.href='/learn.html#course='+id;a.textContent=prior.name;row.append(a);details.append(row);}
    $('lesson-content').append(details);
  }
  const lab = document.createElement('details');
  lab.className = 'local-lab';
  lab.innerHTML = '<summary>' + (selectedCourse === 'java' ? '本地实验（选做） · ' : worksheetCourse ? '可选巩固 · ' : '可选巩固 · 在自己的电脑再试试：') + escape(lesson.lab.title) + '</summary><p>' + (worksheetCourse ? '对照材料核验自己的判断。' : '在自己的开发环境操作。') + ' <button type="button" class="inline-link" data-setup-guide>' + (worksheetCourse ? '查看准备说明' : '本地运行指南') + '</button></p><ol>' + lesson.lab.steps.map(item => '<li>' + escape(item) + '</li>').join('') + '</ol><p><strong>验收时观察：</strong>' + escape(lesson.lab.verify) + '</p><label class="lab-check"><input type="checkbox" id="lab-done"' + (course().labDone ? ' checked' : '') + '>' + (worksheetCourse ? '我已完成练习并核对结果（本人自查）' : '我已在本地完成实验（自行记录，网页未验证）') + '</label>';
  if (selectedCourse === 'java') formatJavaLab(lab, lesson.lab);
  if (['go','cpp'].includes(selectedCourse) && lesson.lab.files) {
    const materials = renderProjectMaterials({
      title:'本地实验源码', deliverable:selectedCourse === 'cpp' ? '单独编译检查程序，无需另外准备输入文件。' : '下载这两个文件，按第一步摆放，再从模块根目录运行命令。',
      files:lesson.lab.files.map(([path,source])=>[path.split('/').at(-1),source])
    });
    lab.querySelector('.lab-check').before(materials);
  }
  $('completion-area').after(lab);
  if (step === 'write' && lesson.chapterChallenge) {
    const questions = renderTheoryChecks(lesson.theoryChecks.slice(-2), '章末练习（选做） · 2 道选择');
    $('lesson-content').append(questions);
  }
  if (step === 'practice' && lesson.bookLab) {
    const { title, task, source, expected, change, check, setup, alternate } = lesson.bookLab;
    const experiment = document.createElement('details');
    experiment.className = 'lesson-detail';
    experiment.innerHTML = '<summary>' + escape('教材实验 · ' + title) + '</summary><p>' + escape(task) +
      '</p><pre class="example-code"><code>' + escape(source) + '</code></pre><p>' + escape(setup || '在本地保存为 Main.java，编译运行。') +
      '</p><p>' + escape(change) + '</p>' + (alternate ? '<pre class="example-code"><code>' + escape(alternate) + '</code></pre>' : '') +
      '<details><summary>核对原结果与改动</summary><pre>' + escape(expected) +
      '</pre><p>' + escape(check) + '</p></details>';
    $('lesson-content').append(experiment);
  }
  if (step === 'write' && lesson.publicPractice) {
    const { source, title, question, explanation } = lesson.publicPractice;
    const exercise = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = '公开资料延伸题';
    const prompt = document.createElement('p');
    prompt.textContent = question;
    const solution = document.createElement('details');
    const toggle = document.createElement('summary');
    toggle.textContent = selectedCourse === 'java' ? '查看参考解析' : '核对推导';
    const answer = document.createElement('p');
    answer.textContent = explanation;
    solution.append(toggle, answer);
    const link = document.createElement('a');
    link.href = source;
    link.textContent = '参考资料 · ' + title;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    exercise.append(heading, prompt, solution, link);
    if (selectedCourse === 'java') {
      const extension = document.createElement('details');
      extension.className = 'lesson-detail study-public';
      const summary = document.createElement('summary');
      summary.textContent = '公开资料延伸题 · 站内自拟或改编';
      heading.remove();
      const context = document.createElement('p');
      context.className = 'study-connection';
      context.textContent = '对照资料时：' + lesson.publicPractice.connection;
      link.before(context);
      extension.append(summary, exercise);
      $('lesson-content').append(extension);
    } else lab.append(exercise);
  }
  lab.querySelector('[data-setup-guide]').addEventListener('click', showSetupGuide);
  $('lab-done').addEventListener('change', () => { course().labDone = $('lab-done').checked; save(); });
  const resources = document.createElement('div');
  resources.id = 'lesson-resources';
  document.querySelector('.course-files .learning-tools').append(resources);
  const sources = document.createElement('div');
  sources.className = 'lesson-sources';
  sources.append(document.createTextNode(selectedCourse === 'java' ? '教材对读与补充资料：' : subjectStudy ? '本课对读：' : lesson.textbook ? '本章对读' : '官方参考：'));
  for (const source of worksheetCourse || selectedCourse === 'java' ? lesson.sources : lesson.textbook ? [lesson.textbook] : lesson.sources) {
    if (!/^https:\/\//.test(source.url)) continue;
    const a = document.createElement('a');
    a.href = source.url; a.textContent = source.title; a.target = '_blank'; a.rel = 'noopener noreferrer';
    sources.append(a);
  }
  resources.append(sources);
  if (officialCourse?.followupWorkshops) {
    const [heading, purpose, routes] = officialCourse.followupWorkshops;
    const links = document.createElement('details'), summary = document.createElement('summary'), note = document.createElement('p');
    links.className = 'lesson-detail'; summary.textContent = '专项精练 · ' + heading; note.textContent = purpose; links.append(summary, note);
    for (const [courseId, chapterNo] of routes) {
      const track = programmingCourses.find(item => item.id === courseId), chapter = track.chapters[chapterNo - 1];
      const row = document.createElement('p'), link = document.createElement('a');
      link.href = '/learn.html#course=' + courseId + '&lesson=' + chapter.lessons[0].id;
      link.textContent = track.name + ' · ' + chapter.title; row.append(link); links.append(row);
    }
    resources.append(links);
  }
  const download = document.createElement('button');
  download.className = 'secondary'; download.textContent = '下载本课讲义与实验步骤 ↓';
  download.addEventListener('click', downloadLesson);
  const downloads = document.createElement('div'); downloads.className = 'lesson-downloads';
  downloads.append(download);
  if (journey) downloads.append(studyButton('我的'+projectName+' · 版本与纪念包',projectRecord));
  if (subjectStudy) {
    const model = document.createElement('button');
    model.className = 'secondary'; model.textContent = `下载 ${languageName} 示范讲义与章节索引 ↓`;
    model.addEventListener('click', () => downloadGameText(`${languageName}-示范讲义与章节索引.md`, subjectStudy.modelHandout(officialCourse, lessons)));
    downloads.append(model);
  }
  const starterUrl = lesson.starterUrl || officialCourse?.starterUrl;
  if (/^\/[\w-]+\.zip$/.test(starterUrl || '')) {
    const starter = document.createElement('a'); starter.className = 'secondary'; starter.href = starterUrl; starter.download = ''; starter.textContent = pythonStudy ? '下载配套示范工程 ↓' : cStudy ? '下载配套库存工程 ↓' : jsStudy ? '下载学习清单示范工程（非个人作品）↓' : sqlStudy ? '下载 SQL 示例工程 ↓' : tsStudy ? '下载 TypeScript 示例工程 ↓' : '下载配套练习工程 ↓'; downloads.append(starter);
    if (selectedCourse === 'java' && step === 'write') {
      const projectLink = starter.cloneNode();
      projectLink.className = 'task-project-link';
      projectLink.textContent = '下载配套工程（ZIP）';
      $('lesson-content').querySelector('.scaffold-note')?.append(' ', projectLink);
    }
  }
  const downloadName = lesson.sourceFile || sourceFileName;
  const sourceFile = document.createElement('button'); sourceFile.className = 'secondary'; sourceFile.textContent = '下载示例 ' + downloadName + ' ↓';
  sourceFile.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([(officialCourse?.seed ? officialCourse.seed + '\n\n' : '') + (lesson.guidedSource || lesson.example)], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = downloadName; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  downloads.append(sourceFile); resources.append(downloads);
  if (step === 'learn' || (isDemonstration() && !solvedExample)) {
    $('lesson-content').append(lessonImage({courseId:selectedCourse,pointId:lesson.id}, lesson.title, source => {
      const inExample = ['example', 'output'].includes(source.field) ||
        source.field === 'text' && lesson.exampleFocus?.includes(source.quote);
      const step = inExample ? 'practice' : 'learn';
      if (course().step !== step) switchStep(step);
      if (source.field !== 'term') return source.quote;
      const point = lesson.concepts?.find(item => item.title === source.quote);
      return point ? lesson.paragraphs[point.start] : source.quote;
    }, buildLessonMap(lesson)));
  }
}
function updateProgramInput() {
  const inputNeeded = officialCourse ? !!task().stdin || /\b(?:scanf|input)\s*\(/.test($('code-editor').value) : needsJavaInput($('code-editor').value);
  $('java-input-section').classList.toggle('hidden', gameMode || !current().workshop || !inputNeeded || !!task().verificationCases);
}
function configureWorkshopEditor() {
  const lesson = current(), remote = !!lesson.workshop;
  document.querySelector('.code-card').classList.toggle('hidden', !!lesson.guidedExample && ['learn', 'practice'].includes(course().step));
  document.querySelector('.output-card').classList.toggle('hidden', !!lesson.guidedExample && (course().step === 'learn' || isDemonstration() && officialCourse?.runtime === 'local'));
  document.querySelector('.code-card').classList.toggle('workshop-editor', remote);
  $('editor-heading').textContent = '你的代码';
  $('code-editor').readOnly = false;
  $('code-editor').setAttribute('aria-label', remote ? '可编辑的完整 Java 程序' : '在 main 方法内编写 Java 语句');
  $('code-editor').placeholder = course().step === 'write' ? remote ? '// 自己写出完整的 Main.java，再运行检测' : '// 从这里开始，自己写出全部语句' : remote ? '// 在这里修改代码，再运行观察结果' : '// 在这里写下本节的 Java 语句';
  document.querySelector('.file-tab').textContent = 'Main.java';
  $('workshop-template').classList.add('hidden');
  $('workshop-template').textContent = '';
  $('output-title').textContent = '运行结果';
  updateProgramInput();
  $('program-input').value = phase().input || '';
  $('editor-note').textContent = remote ? '回车自动缩进 · 在线 Java 运行' : '回车自动缩进 · 教学语句练习器';
  $('scope-copy').textContent = remote ? '运行时，代码和程序输入会发送到 Wandbox 在线编译服务。本课按 Java ' + (current().javaVersion || 17) + ' 的语法与标准库编译，在 JDK 21 环境运行，可能需要等待数秒；无需安装软件。网络或服务失败不会把你的代码判错。Main.java 是本课准备好的程序文件名，先修改题目指向的语句，程序框架暂时照着保留。' : '灰色几行是准备好的程序框架，只编辑中间区域。练习器支持 print、println、int 和 String 变量、代码块、整数运算、整数判等、复合赋值与自增自减。这里只模拟课程中的常用写法，完整语法和编译请用本地 JDK。';
  $('analyze-code').childNodes[1].textContent = '解析我写的代码';
  $('coach-question').placeholder = '输入本课的问题…';
  if (selectedCourse === 'java') {
    $('editor-note').textContent = remote ? '运行时，代码和输入会发到 Wandbox。' : '灰色部分已备好，只需编辑中间的语句。';
    $('topic-tag').textContent = phase().assisted ? '提示后练习' : '';
  }
  if (remote) $('code-editor').style.height = Math.max(140, Math.min(420, phase().code.split('\n').length * 23 + 30)) + 'px';
  if (officialCourse) {
    $('code-editor').setAttribute('aria-label', '可编辑的完整 ' + languageName + ' 程序');
    $('code-editor').placeholder = '自己组织代码，完成本课目标';
    document.querySelector('.file-tab').textContent = lesson.sourceFile || sourceFileName;
    const extra = jsStudy && isProject() ? task().extraCheck.length : 0;
    if (jsStudy || sqlStudy || tsStudy) $('code-editor').maxLength = 16000 - extra;
    $('editor-note').textContent = extra ? '自动存稿 · 运行时另测一组数据，不改你的源码' : '自动保存草稿 · 在线 ' + languageName + ' 运行';
    $('java-input-section').querySelector('p').textContent = officialCourse.id === 'go' ? '代码和本次输入会发送到 Compiler Explorer 的 Go 隔离环境。' : '代码和本次输入会发送到 Wandbox 隔离环境。';
    $('scope-copy').textContent = (officialCourse.id === 'go' ? '代码和输入发送至 Compiler Explorer 的 Go 1.23.8 隔离环境。' : '代码和输入发送至 Wandbox 隔离环境。') + '服务失败时保留草稿，可稍后重试。' + (officialCourse.id === 'sql' ? 'SQL 使用 Python 标准库中的 SQLite，每次重建虚构图书练习库。' : '');
  }
}
function configureLocalCourse() {
  const step=course().step,p=phase();
  $('editor-note').textContent=officialCourse.runtime==='browser'?'HTML/CSS 隔离预览 · 草稿自动保存':'本地运行实验 · 草稿自动保存';
  $('run-label').textContent=step==='learn'?(officialCourse.runtime==='browser'?'打开隔离预览':'查看实验步骤'):'检查自查记录';
  $('scope-copy').textContent=officialCourse.runtime==='browser'?'预览仅显示HTML/CSS，不执行脚本、提交表单或访问外部资源。完成记录由本人按实际观察填写。':'本课需要对应的本地环境。网页保存代码与本人自查证据，不把文本比较当作数据库、框架、模型或手机应用的实际执行。';
  $('result-badge').textContent='等待实验';$('output-title').textContent='预览与实验记录';
  $('analyze-code').childNodes[1].textContent='核对实验与记录';
  if (artifactCourse) {
    $('editor-heading').textContent=worksheetCourse?'你的作答与依据':softwareCourse?'你的操作记录':'你的提示词';
    $('run-label').textContent='核对自查记录';
    $('code-editor').setAttribute('aria-label',worksheetCourse?'编辑作答与依据':softwareCourse?'编辑操作记录':'编辑提示词');
    $('code-editor').placeholder=worksheetCourse?'写下你的判断、做法和依据':softwareCourse?'写下你做了什么、改了哪一步':'用自己的话写任务、材料和核对标准';
    $('editor-note').textContent=softwareCourse?'操作记录自动保存':'提示词草稿自动保存';
    if (worksheetCourse) $('coach-question').placeholder='问问本课概念、案例或判断依据……';
    $('scope-copy').textContent=worksheetCourse?'先独立作答，再对照验收条件留下依据。':softwareCourse?'在对应的软件完成操作，回来记录你的步骤和最终结果。':'自行在可用的工具试用提示词，或离线核对，再在下方写下观察与修改。';
    $('output-title').textContent=worksheetCourse?'作答自查':'作品自查';
    if (worksheetCourse) $('output-area').textContent='完成后在这里核对你的练习记录。';
    $('analyze-code').childNodes[1].textContent=worksheetCourse?'核对作答与依据':'核对作品与记录';
    $('result-badge').textContent='等待自查';
  }
  $('course-local-review')?.remove();
  if(isAssessment())document.querySelector('.editor-footer').before(localLabPanel(officialCourse,task(),p,()=>{p.passed=false;$('completion-area').replaceChildren();$('result-badge').textContent='实验记录已修改';save();}));
}
function runLocalCourse(detailed=false) {
  const p=phase();p.code=$('code-editor').value;$('output-area').replaceChildren();$('completion-area').replaceChildren();
  if(officialCourse.runtime==='browser')$('output-area').append(coursePreview(officialCourse,isDemonstration() ? current().guidedSource : p.code,current().previewHtml));
  if(isDemonstration()) {
    $('result-badge').textContent='隔离预览已打开';
    $('output-title').closest('.output-card').scrollIntoView({block:'nearest',behavior:'smooth'});
    return;
  }
  if(detailed)markAssisted();
  const verdict=gameCourse.reviewGameTask({...task(),rubric:localRubric(task(),officialCourse)},p);
  p.passed=verdict.passed;p.verification='self-review';$('result-badge').textContent=verdict.passed?'本人自查已记录':'还有待验证项';
  $('result-badge').className='result-badge'+(verdict.passed?' success':'');
  addOutput(verdict.passed?(worksheetCourse?'已保存你的作答与本人自查依据。':softwareCourse?'已保存你的操作与作品自查记录。':promptCourse?'已保存你的提示词与作品自查记录。':'已保存你的代码与本人自查记录。此记录不等于平台自动执行通过。'):verdict.issues.join('\n'));
  if(verdict.passed&&isAssessment())completeAssessment(verdict.status);save();
  document.querySelector('.output-card').scrollIntoView({block:'nearest',behavior:'smooth'});
}
async function runWorkshop(forceDetail = false) {
  if (activeJavaRun) return;
  const assessment = task();
  const verificationCases = assessment.verificationCases || [];
  // Extra checks run in the remote sandbox, never in the lesson page or saved source.
  const p = phase(), code = isDemonstration() ? current().guidedSource : $('code-editor').value;
  if (jsStudy && isProject() && code.length + assessment.extraCheck.length > 16000) {
    $('result-badge').textContent = `预留检测代码后最多 ${16000-assessment.extraCheck.length} 字，请先精简。`;
    return;
  }
  const sample = isDemonstration() && $('example-input');
  // A cleared one-line field represents an empty line, not end-of-file.
  const input = sample ? sample.value + '\n'
    : isDemonstration() || verificationCases.length ? assessment.stdin : $('program-input').value;
  p.code = code;
  if (!sample) p.input = input;
  save();
  const run = { controller: new AbortController(), lesson: state.lesson, step: course().step, started:Date.now(), stage:'connecting' };
  activeJavaRun = run;
  runBusy(true);
  $('result-badge').textContent = '在线编译运行中…'; $('result-badge').className = 'result-badge';
  $('output-area').innerHTML = '<progress class="run-progress" aria-label="代码正在运行"></progress><p class="feedback-line" id="run-status"></p><pre class="actual-output" id="live-output" hidden></pre>';
  const progress = event => {
    if (activeJavaRun !== run) return;
    if (event) run.stage = event.stage;
    const labels = {connecting:verificationCases.length ? '正在并行检测各组输入' : '正在连接运行环境',retry:'刚才连接未完成，正在自动重连一次',running:'已进入运行环境，正在编译或执行',output:verificationCases.length ? '正在核对各组输入的结果' : '正在接收运行结果'};
    const text = labels[run.stage] + ' · 已等待 ' + Math.floor((Date.now() - run.started) / 1000) + ' 秒';
    $('result-badge').textContent = labels[run.stage];
    $('run-status').textContent = text;
    if (event?.output) { $('live-output').hidden = false; $('live-output').textContent = event.output; }
  };
  run.timer = setInterval(() => progress(), 1000);
  progress();
  $('completion-area').replaceChildren();
  const {signal} = run.controller;
  const {result, input:checkedInput, target:checkedTarget} = verificationCases.length
    ? officialCourse ? await programmingRunner.runProgrammingCases(officialCourse.id, code, assessment, signal, progress)
      : await runJavaCases(code, assessment, signal, progress, current().javaVersion || 17)
    : { result: officialCourse ? await programmingRunner.runProgramming(officialCourse.id, code + (jsStudy && isProject() ? assessment.extraCheck : ''), input, signal, progress) : await runJava(code, input, signal, progress, current().javaVersion || 17, assessment.track), input, target:assessment };
  if (activeJavaRun !== run) return;
  if (jsStudy && assessment.extraCheck && !result.ok && result.error.type !== 'service' && result.error.type !== 'cancelled' &&
      (result.error.line > code.split('\n').length || result.error.raw?.includes('换一组数据后结果不符'))) {
    Object.assign(result.error,{line:null,message:'项目复验没有通过。',hint:assessment.retry});
  }
  clearInterval(run.timer);
  activeJavaRun = null; runBusy(false);
  $('output-area').replaceChildren();
  if (result.error?.type === 'cancelled') return;
  if (result.error?.type === 'service') {
    $('result-badge').textContent = '暂时无法运行'; $('result-badge').className = 'result-badge';
    addOutput(result.error.message + '\n' + result.error.hint);
    if (result.output) addOutput(result.output);
    const setup = document.createElement('button');
    setup.type = 'button';
    setup.className = 'secondary';
    setup.textContent = '查看本地运行方式';
    setup.addEventListener('click', showSetupGuide);
    $('output-area').append(setup);
    announce('这次是连接或运行服务的问题，没有把你的代码判错。代码已保存，可以稍后再试。');
    $('output-title').closest('.output-card').scrollIntoView({block:'nearest',behavior:'smooth'});
    return;
  }
  if (forceDetail) markAssisted();
  const verdict = course().step === 'learn' || isDemonstration() ? { passed: result.ok } : (officialCourse ? programmingRunner.gradeProgramming(officialCourse.id, code, result, checkedTarget, p.assisted) : gradeJava(code, result, checkedTarget, p.assisted));
  lastResult = result; p.passed = verdict.passed;
  const detailed = recordAttempt(p, code, verdict.passed) || forceDetail;
  if (detailed && !verdict.passed) markAssisted();
  if (verificationCases.length && !verdict.passed) addOutput('这组输入未通过：\n' + (checkedInput.trimEnd() || '（空输入）'));
  if (result.output) addOutput(result.output);
  if (!result.ok) {
    $('result-badge').textContent = result.error.type === 'syntax' ? '代码需要修改' : '运行中遇到问题';
    $('result-badge').className = 'result-badge error';
    renderDiagnosis(result, verdict, detailed, checkedTarget);
    announce(detailed ? '修改后仍有问题，结果区已解释当前代码的错误位置和修改方向。' : result.error.message + '\n' + result.error.hint);
  } else if (verdict.passed) {
    if (!result.output) addOutput('');
    if (verificationCases.length) addOutput('已通过 ' + (verificationCases.length + 1) + ' 组输入检测。');
    $('result-badge').textContent = isDemonstration() ? '示例运行完成' : course().step === 'learn' ? '代码运行完成' : course().step === 'practice' ? '跟随练习通过' : course().step === 'write' ? p.assisted ? '提示后手写通过' : '独立手写通过' : p.assisted ? '提示后修改通过' : '独立修改通过';
    $('result-badge').className = 'result-badge success';
    if (isAssessment()) completeAssessment(verdict.status);
    if (forceDetail) renderDiagnosis(result, verdict, true);
    announce(isDemonstration() ? '这是真实运行返回的结果。对照上面的讲解看懂后，进入“自己改”，试着用刚学的规则解决新题。' : course().step === 'learn' ? '这是你当前代码实际运行的结果。可以改一个值再运行，看看结果怎样变化。' : '结果和本课要求都符合。可以继续下一步，不需要重复做很多遍。');
  } else {
    $('result-badge').textContent = verdict.status === 'requirement' ? '结果正确，再看学习要求' : '能运行，结果还差一点';
    $('result-badge').className = 'result-badge error';
    renderDiagnosis(result, verdict, detailed, checkedTarget);
    const diff = document.createElement('div'); diff.className = 'diff';
    for (const [label, value] of [['目标结果', checkedTarget.target], ['实际结果', result.output]]) {
      const cell = document.createElement('div'), name = document.createElement('label'), pre = document.createElement('pre');
      name.textContent = label; pre.textContent = value || '（没有输出）'; cell.append(name, pre); diff.append(cell);
    }
    $('output-area').append(diff);
    announce(detailed ? '这次修改后还没有符合目标。已说明最先不同的输出位置，并结合本题解释要检查什么。' : '程序能运行了。先对照目标和实际结果；修改后如果还不对，会继续展开讲解。');
  }
  save();
  document.querySelector('.output-card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function stopJavaRun() {
  if (!activeJavaRun) return;
  clearInterval(activeJavaRun.timer);
  activeJavaRun.controller.abort(); activeJavaRun = null;
  runBusy(false);
}
function showSetupGuide() {
  if (officialCourse) {
    const setup = [officialCourse.setup, current().lab.steps[0]];
    showDialog(worksheetCourse ? '练习准备' : softwareCourse ? '软件准备与练习' : '在电脑上运行 ' + languageName, [...new Set(setup)].map(text => '<p>' + escape(text) + '</p>').join('') + (softwareCourse && officialCourse.starterUrl ? '<p><a href="' + escape(officialCourse.starterUrl) + '" download>下载配套材料</a></p>' : ''));
    return;
  }
  showDialog('第一次在电脑上运行 Java', '<p>' + (current().workshop ? '本课的在线编辑区使用完整的 Main.java。' : '本课的网页练习器只模拟 main 里的部分语句。') + '也可以在本机用以下四步编译运行完整示例。</p><ol><li>安装 JDK ' + (current().javaVersion || 17) + ' 或更新版本。JDK 包含运行命令 java 和编译命令 javac；只安装运行环境可能找不到 javac。可从 <a href="https://dev.java/learn/first-steps/first-java-code/" target="_blank" rel="noopener noreferrer">Java 官方入门指南</a>查看安装说明。</li><li>在终端分别输入下面两条命令。两条都能显示版本号，再继续；若提示找不到命令，检查安装和 PATH 设置，关闭终端重新打开。</li></ol><pre>java -version\njavac -version</pre><ol start="3"><li>点击本课“下载示例 Main.java”，保存到一个容易找到的文件夹。保持文件名为 Main.java，避免变成 Main.java.txt；示例使用 UTF-8 编码。</li><li>在该文件夹打开终端。Windows 可在文件夹空白处右键选择“在终端中打开”。先编译，再运行：</li></ol><pre>javac -encoding UTF-8 --release ' + (current().javaVersion || 17) + ' Main.java\njava Main</pre><p>--release 指定按本课的 Java 版本检查语法和可用的标准库。编译成功通常不显示文字，会生成 Main.class。运行后对照本课示例说明；Scanner 使用键盘输入时，需要输入内容并回车。若有报错，先读错误中的文件名、行号和符号提示，再修改源码重新编译。</p><p>带有 public class Main 的示例是完整文件，不要再包一层 main。' + (current().workshop ? '学习方法时，新增的方法声明放在类内、main 外，不能把一个方法写到另一个方法里面。' : '若只复制了编辑区里的语句，请用它们替换示例中 main 大括号里的内容。保留类、方法和对应的右大括号。') + '</p>');
}
function completionGuide() {
  const route = officialCourse?.completionRoute || completeCourseRoutes[selectedCourse];
  if (!route) return '';
  const project = lessons.find(item => route.projectLessonId ? item.id === route.projectLessonId : item.starterUrl);
  const download = project?.starterUrl || officialCourse?.starterUrl;
  return '<h3>学完能做什么</h3><ol>' +
    route.outcomes.map(outcome => '<li>' + escape(outcome) + '</li>').join('') +
    '</ol><h3>结课验收</h3><p>' + escape(route.acceptance) + '</p>' +
    (project ? '<p><a data-project-lesson href="#course=' + encodeURIComponent(selectedCourse) + '&amp;lesson=' + encodeURIComponent(project.id) + (project.projectMaterials || pythonStudy || jsStudy ? '&amp;step=write' : '') +
      '">进入综合实操</a>' + (download ? ' · <a href="' + escape(download) + '" download>下载配套工程</a>' : '') + '</p>' : '');
}
function showProgrammingGuide() {
  const lesson = current();
  const readings = [lesson.textbook, ...lesson.sources].filter((source, index, items) =>
    /^https:\/\//.test(source.url) && items.findIndex(item => item.url === source.url) === index);
  const labs = worksheetLabs.length ? '<h3>阶段练习</h3><ol>' + worksheetLabs.map(item =>
    '<li><a data-project-lesson href="#course=' + encodeURIComponent(selectedCourse) + '&amp;lesson=' + encodeURIComponent(item.id) +
    '&amp;step=write">' + escape(item.worksheetLab.title) + '</a></li>').join('') + '</ol>' : '';
  showDialog(languageName + ' · 学习说明与资料', '<p>共 ' + chapters.length + ' 章、' + lessons.length + ' 课。' + (worksheetCourse ? Object.values(caseSteps).map(([label])=>label).join(' → ') : (current().theoryChecks ? '理论讲义' : '学一点') + ' → 看例子 → 自己改 → ' + (journey ? '项目接写或独立应用' : '独立应用')) + '。</p>' + labs + completionGuide() + '<p>草稿保存在当前浏览器。星伴可以解释本课的术语、代码和练习。'+(localCourse?'本课按实际观察和本人自查记录进度。':officialCourse.id === 'go'?'代码由 Compiler Explorer 的 Go 1.23.8 隔离环境执行。':'代码由 Wandbox 运行。')+'</p><p>' + escape(officialCourse.setup) + '</p><h3>本课参考资料</h3><ul>' + readings.map(source => '<li><a href="' + escape(source.url) + '" target="_blank" rel="noopener noreferrer">' + escape(source.title) + '</a></li>').join('') + '</ul>');
}
function showJavaResources() {
  const glossary = current().terms.map(([word, meaning]) => '<li><strong>' + escape(word) + '</strong>　' + formatExplanation(meaning) + '</li>').join('');
  showDialog('学习说明与资料', completionGuide() + '<h3>本课术语</h3><ul>' + glossary + '</ul><h3>参考资料</h3><ul><li><a href="https://dev.java/learn/" target="_blank" rel="noopener noreferrer">Java 官方学习资料</a></li><li><a href="https://docs.oracle.com/en/java/javase/' + (current().javaVersion || 17) + '/docs/api/" target="_blank" rel="noopener noreferrer">Java ' + (current().javaVersion || 17) + ' API 参考</a></li><li><a href="https://dev.java/learn/first-steps/first-java-code/" target="_blank" rel="noopener noreferrer">安装环境与运行第一个 Java 程序</a></li></ul><p>进度保存在当前浏览器。登录后可以用星伴询问本课内容。</p>');
}
function downloadLesson() {
  const lesson = current(), language = (lesson.sourceFile || sourceFileName).split('.').at(-1).toLowerCase();
  const materials = lesson.projectMaterials || lesson.worksheetLab;
  const codeBlock = (source, syntax = language) => '````' + syntax + '\n' + source.trimEnd() + '\n````';
  const knowledge = lesson.conceptExamples
    ? lesson.concepts.flatMap((point, index) => [
      '### ' + point.title,
      ...lesson.paragraphs.slice(point.start, point.end),
      ...(lesson.conceptExamples[index] || []).flatMap(({ label, code }) => [...(label ? [label] : []), codeBlock(code)])
    ])
    : [...lesson.paragraphs.filter(text => text !== lesson.exampleFocus), ...(lesson.readingNote ? [lesson.readingNote] : [])].map(text => '- ' + text);
  const lines = selectedCourse === 'java' ? javaHandout(lesson, lessons) : subjectStudy ? subjectStudy.handout(officialCourse, lesson, lessons) : [
    '# ' + lesson.title, lesson.objective, lesson.theoryChecks || officialCourse?.theoryFirst ? '## 理论讲义' : '## 学一点',
    ...knowledge,
    ...(lesson.reasoning ? ['### 换个条件', lesson.reasoning.question, '核对推导', lesson.reasoning.solution] : []),
    ...(lesson.bookLab ? ['### 教材实验 · ' + lesson.bookLab.title, lesson.bookLab.task, codeBlock(lesson.bookLab.source),
      lesson.bookLab.setup || '在本地保存为 Main.java，编译运行。', lesson.bookLab.change, lesson.bookLab.expected, lesson.bookLab.check] : []),
    ...theoryHandout(lesson.theoryChecks || (officialCourse?.theoryFirst ? [['情境练习', lesson.quiz.question, lesson.quiz.choices, lesson.quiz.answer, lesson.quiz.explanation]] : [])),
    '## 看例子', ...(lesson.solvedExample ? [lesson.solvedExample] : []), codeBlock(lesson.guidedSource), lesson.exampleFocus || lesson.exampleNote,
    ...(lesson.exampleInput ? ['示例输入', codeBlock(lesson.exampleInput, 'text')] : []),
    localCourse ? '观察目标' : '预期输出', codeBlock(lesson.expectedOutput, 'text'),
    ...(lesson.knowledgeFirst && lesson.walkthrough ? lesson.walkthrough.map((text, index) => (index + 1) + '. ' + text) : []),
    '## 自己改', lesson.checks[0].description, codeBlock(lesson.checks[0].starter),
    '## 独立应用', lesson.writing.description,
    ...(materials ? [
      '### ' + (materials.title || '实操材料与交付'), materials.deliverable,
      ...materials.files.flatMap(([name, content]) => [name, codeBlock(content, name.split('.').at(-1))]),
      ...(materials.attachments || []).map(path => new URL(path, location.origin).href),
      ...(materials.reference || []),
    ] : []),
    ...(lesson.writing.verificationCases ? ['示例输入', codeBlock(lesson.writing.stdin, 'text')] : []),
    codeBlock(lesson.writing.target, 'text'),
    worksheetCourse ? '## 本课术语' : '## 代码和术语', ...lesson.tokens.map(([token, meaning]) => '- ' + token + '：' + meaning),
    ...(lesson.terms === lesson.tokens ? [] : (lesson.terms || []).map(([word, meaning]) => '- ' + word + '：' + meaning)),
    ...(lesson.previewHtml ? ['配套 HTML（与 style.css 同目录的 index.html）', codeBlock('<!doctype html>\n<html lang="zh-CN">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+lesson.title+'</title><link rel="stylesheet" href="style.css"></head>\n<body>\n'+lesson.previewHtml+'\n</body>\n</html>', 'html')] : []),
    ...(lesson.supportFiles || []).flatMap(([name, source]) => ['配套文件：' + name, codeBlock(source, name.split('.').at(-1))]),
    (worksheetCourse ? '## 延伸练习 · ' : '## 本地实验 · ') + lesson.lab.title,
    officialCourse?.setup || '使用 JDK ' + (lesson.javaVersion || 17) + ' 或更新版本，将示例保存为 UTF-8 编码的 Main.java。在文件所在目录执行 javac -encoding UTF-8 Main.java，再执行 java Main。',
    ...lesson.lab.steps.map((step, index) => (index + 1) + '. ' + step),
    '验收：' + lesson.lab.verify,
    ...(lesson.textbook ? ['本章对读', lesson.textbook.title + ' ' + lesson.textbook.url] : []),
    ...lesson.sources.map(source => source.title + ' ' + source.url)
  ];
  if (selectedCourse==='java') {
    const project=journey.get(lesson.id);
    lines.push('## 第四步 · 项目接写：'+project.title,project.description,project.explanation,
      '从上一课通过的版本继续修改。网站上的独立题另存，不会替换项目。',
      ...(project.stdin ? ['示例输入',codeBlock(project.stdin,'text')] : []),'目标输出',codeBlock(project.target,'text'));
  }
  const url = URL.createObjectURL(new Blob([lines.join('\n\n')], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = lesson.id + '-学习讲义.md'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

studyKeys(switchStep);
$('run-code').addEventListener('click', run);
$('cancel-run').addEventListener('click', () => { stopJavaRun(); $('result-badge').textContent = '已停止等待'; $('output-area').textContent = '已停止等待，代码和进度已保存。这次没有判定对错。'; });
$('program-input').addEventListener('input', () => { stopJavaRun(); phase().input = $('program-input').value; phase().passed = false; $('completion-area').replaceChildren(); $('result-badge').textContent = '运行输入已修改，请重新运行'; save(); });
$('skip-lesson').addEventListener('click', skipLesson);
$('analyze-code').addEventListener('click', () => explain(worksheetCourse ? '请按当前题目核对我的作答和自查依据，指出最需要补充的一处，给我一个提示。' : '请帮我分析当前代码，结合已有运行结果指出最需要检查的一处，并简短解释原因。'));
$('code-editor').addEventListener('input', () => {
  stopJavaRun();
  undoCode = null;
  if (isProject()) phase().edited = true;
  phase().code = $('code-editor').value;
  phase().passed = false;
  invalidateGameEvidence();
  lastResult = null;
  $('completion-area').replaceChildren();
  $('result-badge').textContent = gameMode || localCourse ? '草稿已修改，请重新自查' : '代码已修改，请重新运行';
  $('result-badge').className = 'result-badge';
  $('reset-notice').classList.add('hidden');
  lineNumbers(); updateProgramInput(); save();
});
$('code-editor').addEventListener('scroll', () => { $('line-numbers').scrollTop = $('code-editor').scrollTop; });
let composingCode = false;
$('code-editor').addEventListener('compositionstart', () => { composingCode = true; });
$('code-editor').addEventListener('compositionend', () => { composingCode = false; });
$('code-editor').addEventListener('keydown', event => {
  if (composingCode || event.isComposing || event.keyCode === 229) return;
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !event.altKey && !event.shiftKey) { event.preventDefault(); if (!event.repeat && !activeJavaRun) run(); return; }
  if (artifactCourse) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const editor = $('code-editor'), edit = editorKeyEdit(editor.value, editor.selectionStart, editor.selectionEnd, event.key, officialCourse?.editorLanguage || (officialCourse?.id === 'python' ? 'python' : gameMode && task().format === 'gdscript' ? 'gdscript' : 'java'));
  if (!edit) return;
  event.preventDefault();
  editor.setSelectionRange(edit.start, edit.end);
  if (!document.execCommand('insertText', false, edit.text)) {
    editor.setRangeText(edit.text, edit.start, edit.end, 'end');
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  }
  editor.setSelectionRange(edit.caret, edit.caret);
});
$('reset-code').addEventListener('click', () => resetEditor(task().starter,isProject()?baseVersion().parent:null));
function refreshOrigin() {
  if (!isProject()) return;
  $('journey-tools')?.remove(); $('journey-origin')?.remove(); projectTools();
}
function resetEditor(code,parent) {
  stopJavaRun();
  const editor = $('code-editor');
  if (editor.value === code && (!isProject() || phase().parent === parent)) return;
  undoCode = {code:editor.value,parent:phase().parent,edited:phase().edited, start:editor.selectionStart, end:editor.selectionEnd,
    direction:editor.selectionDirection, left:editor.scrollLeft, top:editor.scrollTop};
  editor.value = code;
  if (isProject()) { phase().parent=parent; phase().edited=true; refreshOrigin(); }
  editor.scrollTop = editor.scrollLeft = 0;
  phase().code = code; phase().passed = false; invalidateGameEvidence();
  $('completion-area').replaceChildren();
  lastResult = null;
  $('result-badge').textContent = '代码已重置，请重新运行'; $('result-badge').className = 'result-badge';
  $('reset-notice').classList.remove('hidden'); lineNumbers(); updateProgramInput(); save();
  $('undo-reset').focus({preventScroll:true});
  $('undo-reset').scrollIntoView({block:'nearest',behavior:'instant'});
}
$('undo-reset').addEventListener('click', () => {
  if (undoCode === null) return;
  stopJavaRun();
  const editor = $('code-editor'), snapshot = undoCode;
  undoCode = null;
  editor.value = phase().code = snapshot.code;
  if (isProject()) { phase().parent=snapshot.parent; phase().edited=snapshot.edited; refreshOrigin(); }
  phase().passed = false; invalidateGameEvidence();
  lastResult = null; $('completion-area').replaceChildren();
  $('result-badge').textContent = '代码已恢复，请重新运行'; $('result-badge').className = 'result-badge';
  $('reset-notice').classList.add('hidden'); lineNumbers(); updateProgramInput(); save();
  editor.focus({preventScroll:true});
  editor.scrollIntoView({block:'nearest',behavior:'instant'});
  editor.setSelectionRange(snapshot.start,snapshot.end,snapshot.direction);
  editor.scrollLeft = snapshot.left;
  editor.scrollTop = $('line-numbers').scrollTop = snapshot.top;
});
$('hint-button').addEventListener('click', hint);
$('explain-button').addEventListener('click', () => explain());
const questionField = $('coach-question');
questionField.addEventListener('input', () => questionField.setCustomValidity(''));
questionField.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey ||
      event.isComposing || event.keyCode === 229 || event.defaultPrevented) return;
  event.preventDefault();
  if (!event.repeat && !$('coach-form').querySelector('button').disabled) $('coach-form').requestSubmit();
});
$('coach-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!liveCoach.busy) selection.submit(explain);
});
$('next-step').addEventListener('click', () => {
  if (course().step === 'learn') switchStep('practice');
  else if (course().step === 'practice') switchStep('check');
  else if (course().step === 'check') switchStep('write');
  else nextLesson();
});
$('close-dialog').addEventListener('click', () => $('info-dialog').close());
$('info-dialog').addEventListener('click', event => { if (event.target === $('info-dialog')) { const rect = $('info-dialog').getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) $('info-dialog').close(); } });
$('open-mode').addEventListener('click', () => gameMode ? showGameGuide() : officialCourse ? showProgrammingGuide() : showDialog('课程与练习方式', completionGuide() + '<p>Java 课程覆盖编程入门、面向对象、核心工具、并发与网络，并加入完整项目实战。从第一课起，在第四步接着自己的上一版写学习待办。通过版可在“作品与纪念包”里下载；另有独立练习，草稿互不覆盖。第 25 章的配套工程只是对照材料。每课按“课程讲义、代码示例、纠错练习、项目接写”四步学习，可以跳过已会内容，草稿与进度保存在当前浏览器。</p><p>前五课的练习聚焦输出语句、变量和整数运算，编辑器只需要填写 main 方法里的语句。后续课程可以编辑完整的 Main.java。在线编译时，示例或学生代码与运行输入会发送到 Wandbox。</p><p>登录后可用星伴实时答疑。本地实验留作可选巩固，页面里提供安装和运行指南。</p>'));
$('open-resources').addEventListener('click', () => gameMode ? showGameGuide() : officialCourse ? showProgrammingGuide() : showJavaResources());
$('course-search').addEventListener('input', renderNavigation);
const catalogNav = $('lesson-nav');
catalogNav.dataset.ready = 'true';
catalogNav.dispatchEvent(new Event('catalog-ready'));
// Reading preferences are device-local and never change the student's work.
const readerControls = document.querySelector('.reader-controls');
const settingsTrigger = readerControls.querySelector('summary');
const readerRoot = document.body;
function closeReaderSettings(restoreFocus = false) {
  if (!readerControls.open) return;
  readerControls.open = false;
  if (restoreFocus) settingsTrigger.focus({preventScroll:true});
}
function focusMode(on) {
  if (on) companionVoice.close();
  readerRoot.classList.toggle('focus-reading', on);
  rail.layout();
  $('reading-width').setAttribute('aria-pressed', String(on));
  $('exit-reading').hidden = !on;
  $('reading-width').textContent = '专注阅读';
}
function largePrint(on) {
  readerRoot.classList.toggle('large-print', on);
  $('larger-type').setAttribute('aria-pressed', String(on));
}
try { largePrint(localStorage.getItem('xingkong-study-type') === 'large'); } catch { /* Default size. */ }
const focusButton = $('reading-focus');
function showReadingFocus(on) {
  readerRoot.classList.toggle('show-key-ideas', on);
  focusButton.setAttribute('aria-pressed', String(on));
}
let preferFocus = true;
try { preferFocus = localStorage.getItem('xingkong-reading-focus') !== 'off'; } catch { /* Default on. */ }
showReadingFocus(preferFocus);
focusButton.addEventListener('click', () => {
  const on = !readerRoot.classList.contains('show-key-ideas');
  showReadingFocus(on);
  try { localStorage.setItem('xingkong-reading-focus', on ? 'on' : 'off'); } catch { /* This page only. */ }
});
$('reading-width').addEventListener('click', () => {
  focusMode(!readerRoot.classList.contains('focus-reading'));
  closeReaderSettings(true);
});
$('exit-reading').addEventListener('click', () => {
  focusMode(false);
  settingsTrigger.focus({preventScroll:true});
});
$('larger-type').addEventListener('click', () => {
  largePrint(!readerRoot.classList.contains('large-print'));
  try { localStorage.setItem('xingkong-study-type', readerRoot.classList.contains('large-print') ? 'large' : 'normal'); } catch { /* This page only. */ }
});
document.addEventListener('click', event => {
  if (!readerControls.contains(event.target) || event.target.closest('a,#open-mode')) closeReaderSettings();
});
readerControls.addEventListener('focusout', event => {
  if (event.relatedTarget && !readerControls.contains(event.relatedTarget)) closeReaderSettings();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
  if (readerControls.open) closeReaderSettings(true);
  else if (readerRoot.classList.contains('focus-reading')) focusMode(false);
});

const mobileCatalog = matchMedia('(max-width:700px)');
function setCatalogClosed(closed) {
  document.querySelector('.sidebar').classList.toggle('catalog-collapsed', closed);
  const toggle = $('toggle-catalog');
  toggle.setAttribute('aria-expanded', String(!closed));
  toggle.textContent = closed ? '章节目录 ▾' : '收起目录 ▴';
  toggle.setAttribute('aria-label', closed ? '展开课程目录，共 ' + lessons.length + ' 课' : '收起课程目录');
}
$('toggle-catalog').addEventListener('click', () => setCatalogClosed(!document.querySelector('.sidebar').classList.contains('catalog-collapsed')));
mobileCatalog.addEventListener('change', () => setCatalogClosed(mobileCatalog.matches));
setCatalogClosed(mobileCatalog.matches && (!$('toggle-catalog').dataset.touched || document.querySelector('.sidebar').classList.contains('catalog-collapsed')));
const resolveLesson = id => selectedCourse === 'java' ? javaCourse.resolveJavaLesson(id) : id;
let incomingAnchor = '';
function readLessonLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  const id = resolveLesson(params.get('lesson'));
  const index = lessons.findIndex(lesson => lesson.id === id);
  if (index < 0) return false;
  state.lesson = index;
  const term = params.get('term'), section = params.get('section');
  if (current().knowledgePoints) {
    if (term && current().knowledgePoints?.some(entry => entry.term === term)) incomingAnchor = 'term=' + encodeURIComponent(term);
    else if (section && current().concepts?.some(entry => entry.title === section)) incomingAnchor = 'section=' + encodeURIComponent(section);
  }
  const step = incomingAnchor ? 'learn' : params.get('step');
  if (current().knowledgePoints && ['learn','practice','check','write'].includes(step)) course().step = step;
  else if (step === 'write' && (current().projectMaterials || current().worksheetLab)) course().step = 'write';
  return true;
}
function focusLessonLink() {
  if (!current().knowledgePoints || course().step !== 'learn') return false;
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.get('lesson') !== current().id) return false;
  const entry = current().knowledgePoints?.find(point => point.term === params.get('term'));
  const section = current().concepts.findIndex(point => point.title === params.get('section'));
  const target = entry ? $('lesson-term-' + entry.paragraph) : section >= 0 ? $('lesson-concept-' + section) : null;
  if (!target) return false;
  focusReading(target);
  return true;
}
readLessonLink();
window.addEventListener('hashchange', () => {
  if ((new URLSearchParams(location.hash.slice(1)).get('course') || 'java') !== selectedCourse) { location.reload(); return; }
  if (readLessonLink()) { render(); if (!focusLessonLink()) showLessonStart(); }
});
if (worksheetLabs.length) {
  const guide = $('open-mode');
  guide.textContent = '学习路线';
  document.querySelector('.lesson-meta').append(guide);
}
document.querySelector('.page-footer span:last-child').textContent = (gameMode ? '12周 · 6阶段 · 24节课 · 项目自查记录' : (officialCourse ? '系统课程 · ' : stages.length + ' 个阶段 · ') + chapters.length + ' 章 · ' + lessons.length + ' 节小课');
configureCourseSelector();
render();
focusLessonLink();

