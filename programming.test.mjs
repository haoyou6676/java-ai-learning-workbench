import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { programmingCourses, cppDefinition, csharpDefinition, rustDefinition } from './dist/programming-courses.js';
import { subjects as ncreSubjects } from './dist/ncre-syllabus.js';
import { detailedLessons as ncreDetails } from './dist/ncre-lessons.js';
import { chapters as javaChapters, lessons as javaLessons } from './dist/curriculum.js';
import { pythonCore } from './dist/course-python-core.js';
import pythonTeaching from './dist/python-teaching.js';
import cTeaching from './dist/c-teaching.js';
import javascriptTeaching from './dist/javascript-teaching.js';
import {sqlExtensions} from './dist/sql-extensions.js';
import sqlTeaching from './dist/sql-teaching.js';
import {tsExtensions} from './dist/typescript-extensions.js';
import typescriptTeaching from './dist/typescript-teaching.js';
import {goExtensions} from './dist/go-extensions.js';
import goTeaching from './dist/go-teaching.js';
import {cppExtensions} from './dist/cpp-extensions.js';
import cppTeaching from './dist/cpp-teaching.js';
import {csharpExtensions} from './dist/csharp-extensions.js';
import csharpTeaching from './dist/csharp-teaching.js';
import {rustExtensions} from './dist/rust-extensions.js';
import rustTeaching from './dist/rust-teaching.js';
import htmlTeaching from './dist/html-teaching.js';
import cssTeaching from './dist/css-teaching.js';
import nodejsTeaching from './dist/nodejs-teaching.js';
import reactTeaching from './dist/react-teaching.js';
import vueTeaching from './dist/vue-teaching.js';
import { cCore } from './dist/course-c-core.js';
import { javascriptCore } from './dist/course-javascript-core.js';
import { sqlCore } from './dist/course-sql-core.js';
import { typescriptCore } from './dist/course-typescript-core.js';
import { goCore } from './dist/course-go-core.js';
import { depthLessons, depthNotes } from './dist/programming-depth.js';
import {libraryDefinitions} from './dist/course-library.js';
import { courseProgress } from './dist/course-progress.js';
import { topic as authoredTopic } from './dist/course-authoring.js';
import { programmingRequest, parseProgrammingResult, gradeProgramming, sqlProgram, runProgramming } from './dist/programming-runner.js';
import { editorKeyEdit } from './dist/editor.js';
import { destinationFor } from './dist/login.js';
import { completeCourseRoutes } from './dist/course-completion-routes.js';
import { appliedQuizzes } from './dist/course-paths-quiz.js';
import { projectMaterials, worksheetLabs } from './dist/course-paths-projects.js';
import programmingTheory from './dist/programming-theory.js';
import { transferCases } from './dist/programming-transfer-cases.js';
import { developmentTheory } from './dist/course-paths-development-theory.js';
import { technicalSubjects, technicalTopics } from './dist/course-paths-technical.js';
import { assessments } from './dist/course-paths-assessment.js';

// Course source edits preserve SQL dollar quoting and JavaScript replacement tokens literally.
for(const value of ['$$','$&','$`',"$'"]){
 const original='const value = "MARKER";',fresh='console.log('+JSON.stringify(value)+');';
 const lesson=authoredTopic('Literal source','Preserve code',['first','second','third'],original,'ok',[['value','source']],['question','correct','wrong1','wrong2','why'],['edit','MARKER',value],['fault','MARKER',value],['write',original,fresh]);
 assert.equal(lesson.practice[2],original.replace('MARKER',()=>value));
 assert.equal(lesson.check[1],original.replace('MARKER',()=>value));
 assert.equal(lesson.write[1],fresh);
}

assert.deepEqual(programmingCourses.map(c => c.id), ['python', 'c', 'javascript', 'sql', 'typescript', 'go', 'cpp', 'csharp', 'rust',...libraryDefinitions.map(d=>d[0])]);
const newDefinitions = {cpp:cppDefinition, csharp:csharpDefinition, rust:rustDefinition,...Object.fromEntries(libraryDefinitions.map(d=>[d[0],d]))};
assert.equal(javaChapters.length, 27);
assert.equal(javaLessons.length, 82);
assert.equal(programmingCourses.find(course=>course.id==='python').lessons.find(lesson=>lesson.id==='python-36').starterUrl, '/python-report-project.zip');
assert.equal(programmingCourses.find(course=>course.id==='c').lessons.find(lesson=>lesson.id==='c-36').starterUrl, '/c-inventory-project.zip');
const javascriptCourse=programmingCourses.find(course=>course.id==='javascript');
assert.equal(javascriptCourse.lessons.length,53);
assert.equal(javascriptCourse.lessons.at(-5).id,'javascript-36','the four project lessons follow the original capstone');
for(const lesson of javascriptCourse.lessons.slice(-4)){
  assert.equal(lesson.starterUrl,'/javascript-task-project.zip');
  assert.ok(lesson.guidedSource.includes(lesson.exampleExcerpt),lesson.id+' excerpt is part of the executed example');
}
for(const lesson of programmingCourses.find(course=>course.id==='sql').lessons.slice(-3))assert.equal(lesson.starterUrl,'/sql-library-project.zip');
const totalLessons = javaLessons.length + programmingCourses.reduce((sum, course) => sum + course.lessons.length, 0);
assert.deepEqual(Object.keys(programmingTheory).sort(), programmingCourses.filter(course => !course.practiceMode).map(course => course.id).sort());
assert.deepEqual(Object.keys(transferCases).sort(), programmingCourses.filter(course => !course.practiceMode).flatMap(course => course.lessons.map(lesson => lesson.id)).sort());
assert.equal(new Set(Object.values(transferCases).map(([, prompt]) => prompt)).size, Object.keys(transferCases).length);
const allCourses = [{ id: 'java', lessons: javaLessons }, ...programmingCourses];
assert.deepEqual(Object.keys(completeCourseRoutes).sort(), allCourses.filter(course => course.practiceMode !== 'worksheet').map(course => course.id).sort());
for (const course of allCourses) {
  const route = course.completionRoute || completeCourseRoutes[course.id];
  assert.ok(route.outcomes.length === 3 && route.outcomes.every(outcome => outcome.trim()) && route.acceptance.trim());
  const project = course.lessons.find(lesson => route.projectLessonId ? lesson.id === route.projectLessonId : lesson.starterUrl);
  assert.ok(project, course.id + ' has a genuine project lesson');
  if (course.practiceMode === 'worksheet') assert.ok(project.writing.answer && project.lab.verify && project.textbook.url);
  else assert.ok(existsSync('dist' + (project.starterUrl || course.starterUrl)), course.id + ' has a matching archive');
  const prerequisites = new Set();
  function follow(prior, path) {
    assert.ok(!path.includes(prior), 'prerequisite cycle: ' + [...path, prior].join(' → '));
    const prerequisite = allCourses.find(item => item.id === prior);
    assert.ok(prerequisite, course.id + ' has a reachable prerequisite ' + prior);
    if (prerequisites.has(prior)) return;
    for (const next of prerequisite.prerequisiteIds || []) follow(next, [...path, prior]);
    prerequisites.add(prior);
  }
  for (const prerequisite of course.prerequisiteIds || []) follow(prerequisite, [course.id]);
}
const newTracks = programmingCourses.filter(course => course.practiceMode === 'worksheet');
const developmentTracks = newTracks.filter(course => course.theoryFirst && !technicalSubjects.has(course.id));
assert.deepEqual(developmentTracks.map(course => course.id).sort(), ['ai-agent','comfyui-media','continuous-delivery','dify-workflow','harmony-arkts','kubernetes-delivery','local-llm','n8n-automation','nextjs-fullstack','python-office','rag-engineering','spring-boot','weixin-miniprogram']);
assert.deepEqual(developmentTracks.flatMap(course => course.lessons.map(lesson => lesson.id)).sort(), Object.keys(developmentTheory).sort());
for (const lesson of developmentTracks.flatMap(course => course.lessons)) {
  assert.equal(lesson.paragraphs[lesson.concepts.at(-1).start], developmentTheory[lesson.id][1]);
  assert.ok(!lesson.quiz.question.startsWith('哪项对应') && lesson.quiz.explanation.trim());
}
assert.equal(newTracks.length, 33, 'all requested subject tracks are in the academy');
const technicalTracks = newTracks.filter(course => technicalSubjects.has(course.id));
assert.equal(technicalTracks.length, technicalSubjects.size);
assert.deepEqual([...new Set(technicalTracks.flatMap(course => course.lessons.map(l => l.title)))].sort(), Object.keys(technicalTopics).sort());
for (const course of technicalTracks) {
  assert.equal(course.theoryFirst, true);
  for (const lesson of course.lessons) {
    const { rule } = technicalTopics[lesson.title];
    assert.equal(lesson.concepts.at(-1).title, rule[0]);
    assert.equal(lesson.paragraphs.at(-1), rule[1]);
    assert.ok(lesson.quiz.explanation && !lesson.quiz.question.startsWith('哪项对应'), lesson.id);
  }
}
assert.deepEqual(Object.keys(projectMaterials).sort(), newTracks.map(course => course.id).sort());
const stagesWithLabs = newTracks.flatMap(course => course.lessons.filter(lesson => lesson.worksheetLab));
assert.deepEqual(stagesWithLabs.map(lesson => lesson.id).sort(), Object.keys(worksheetLabs).sort());
for (const lesson of stagesWithLabs) {
  const { exercise, files } = lesson.worksheetLab;
  assert.deepEqual([lesson.writing.description, lesson.writing.answer, lesson.writing.target.trim()], exercise);
  for (const [name, content] of files) if (name.endsWith('.json')) assert.doesNotThrow(() => JSON.parse(content));
}
const capstones = new Set();
const scenarioLessonIds = [];
for (const course of newTracks) {
  assert.equal(new Set(course.lessons.map(lesson => lesson.title)).size, course.lessons.length, course.id + ' distinct lessons');
  const project = course.lessons.at(-1);
  const { quiz: finalQuiz, quizRevision } = assessments[course.id];
  assert.equal(project.quiz.question, finalQuiz[0]);
  assert.equal(project.quiz.choices[project.quiz.answer], finalQuiz[1]);
  assert.equal(project.quiz.explanation, finalQuiz[4]);
  assert.equal(project.quizRevision, quizRevision);
  assert.equal(course.completionRoute.projectLessonId, project.id);
  assert.equal(project.writing.target.trim(), course.completionRoute.acceptance);
  const { deliverable, files, attachments = [] } = project.projectMaterials;
  assert.ok(deliverable.trim() && files.length);
  assert.equal(course.lessons.filter(lesson => lesson.projectMaterials).length, 1);
  const names = new Set();
  for (const [name, content] of files) {
    assert.match(name, /^[a-z0-9-]+\.(csv|json|md|yaml|mjs|sh)$/);
    assert.ok(content.trim() && !names.has(name), course.id + ' has a unique non-empty input');
    if (name.endsWith('.json')) assert.doesNotThrow(() => JSON.parse(content));
    names.add(name);
  }
  for (const path of attachments) {
    assert.match(path, /^\/course-media\/[a-z-]+\.(png|wav)$/);
    assert.ok(existsSync('dist' + path), path);
  }
  capstones.add(project.writing.description);
  const scenarios = course.lessons.slice(0, -1).filter(lesson => lesson.quizRevision);
  assert.equal(scenarios.length, course.theoryFirst ? course.lessons.length - 1 : 2, course.id + ' covers the intended lessons with applied questions');
  for (const lesson of scenarios) {
    if (appliedQuizzes[lesson.id]) scenarioLessonIds.push(lesson.id);
    const [question, correct, distractorA, distractorB, explanation] = appliedQuizzes[lesson.id] || technicalTopics[lesson.title].quiz;
    assert.equal(lesson.quiz.question, question);
    assert.equal(lesson.quiz.choices[lesson.quiz.answer], correct);
    assert.deepEqual([...lesson.quiz.choices].sort(), [correct, distractorA, distractorB].sort());
    assert.equal(new Set(lesson.quiz.choices).size, 3);
    assert.equal(lesson.quiz.explanation, explanation);
  }
  for (const [target, number] of course.followupWorkshops[2]) {
    assert.ok(programmingCourses.find(c => c.id === target)?.chapters[number - 1]?.lessons.length, course.id + ' workshop ' + target);
  }
  for (const lesson of course.lessons) {
    assert.ok(lesson.concepts.every(point => lesson.paragraphs.slice(point.start, point.end).length > 0));
    const {question, choices, answer} = lesson.quiz;
    assert.ok(!question.toLowerCase().includes(choices[answer].toLowerCase()), lesson.id + ' gives away its answer');
    for (const task of [...lesson.checks, lesson.writing]) assert.equal(task.explanation, task.target.trim(), lesson.id + ' reference must match this task');
    assert.ok(lesson.checks[0].description.includes(lesson.checks[0].starter));
    for (const [url, caption] of lesson.figures || []) assert.ok(caption && existsSync('dist' + url));
    for (const [label, content] of lesson.supportFiles || []) assert.ok(label && content.trim());
  }
}
assert.equal(capstones.size, newTracks.length, 'each subject has its own independent final project');
assert.deepEqual(scenarioLessonIds.sort(), Object.keys(appliedQuizzes).sort());
const completedShortCourseIds = [
  'cpp', 'csharp', 'rust', 'mongodb', 'redis', 'numpy', 'pandas', 'matplotlib', 'sklearn', 'pytorch',
  'kotlin', 'swift', 'dart', 'flutter', 'git', 'linux', 'docker', 'algorithms', 'software-testing',
];
for (const id of completedShortCourseIds) {
  const course = programmingCourses.find(course => course.id === id);
  assert.ok(course.completionRoute.outcomes.length >= 3 && course.completionRoute.acceptance, id + ' has a completion route');
  const project = course.lessons.find(lesson => lesson.starterUrl === '/' + id + '-course-project.zip');
  assert.ok(project && existsSync('dist' + project.starterUrl), id + ' has a downloadable capstone');
  assert.ok(course.lessons.at(-1).textbook && course.lessons.at(-1).writing.answer, id + ' offers an independent task after the capstone');
}
const focused = new Map([...Object.values(depthLessons).flat(),...Object.values(sqlExtensions),...Object.values(tsExtensions),...Object.values(goExtensions),...Object.values(cppExtensions),...Object.values(csharpExtensions),...Object.values(rustExtensions)].map(lesson => [lesson.id, lesson]));
const additions = { python: pythonCore, c: cCore, javascript: javascriptCore, sql: sqlCore, typescript: typescriptCore, go: goCore };
const python = process.env.PROGRAMMING_TEST_PYTHON || 'C:/Users/lenovo/AppData/Local/Programs/Python/Python314/python.exe';
const authoredPython = new Set(['algorithms', 'software-testing']);
const runLocal = (course, code, input = '') => {
  const executable = course.id === 'javascript' ? process.execPath : python;
  const args = course.id === 'javascript' ? ['-e', code] : ['-I', '-X', 'utf8', '-c', course.id === 'sql' ? sqlProgram(code) : code];
  const result = spawnSync(executable, args, { input, encoding: 'utf8', timeout: 3000, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  return { ok: result.status === 0, output: result.stdout || '', error: { type: 'runtime' }, raw: result.stderr };
};
let executed = 0;
for (const course of programmingCourses) {
  const definition = newDefinitions[course.id], legacyCourse = !definition;
  assert.equal(course.chapters.length, definition ? definition[6].length : ['typescript','sql','go'].includes(course.id) ? 15 : 12);
  assert.ok(course.lessons.length > (legacyCourse ? 36 : 0));
  assert.equal(course.stages.length, Math.ceil(course.chapters.length / 3));
  assert.equal(new Set(course.lessons.map(l => l.id)).size, course.lessons.length);
  const explicitIds = definition?.[6].flatMap(([, items]) => items).filter(l=>!focused.has(l.id)).map(l => l.id);
  const authored = (definition ? definition[6] : additions[course.id]).flatMap(([, lessons]) => lessons);
  const originals = explicitIds?.every(Boolean) ? explicitIds : Array.from({ length: legacyCourse ? 9 + authored.length : course.lessons.length }, (_, i) => course.id + '-' + (i + 1));
  // Python teaches exceptions before the cleanup block. IDs stay with the content.
  if (course.id === 'python') [originals[20], originals[21]] = ['python-22', 'python-21'];
  if (course.id==='go') {
    const order = [1,2,3,4,6,5,16,7,8,9,10,17,11,12,13,14,15,18,31,19,20,21,22,23,24,32,34,25,26,28,27,35,33,29,30,36];
    assert.deepEqual([...order].sort((a,b)=>a-b).map(n=>'go-'+n),originals);
    originals.splice(0,originals.length,...order.map(n=>'go-'+n));
  }
  if (course.id==='typescript') {
    const order = [1,4,2,32,7,5,10,6,12,3,11,8,9,13,14,15,16,17,18,19,21,20,22,23,24,25,26,28,29,30,31,33,27,34,35,36];
    assert.deepEqual([...order].sort((a,b)=>a-b).map(n=>'typescript-'+n),originals);
    originals.splice(0,originals.length,...order.map(n=>'typescript-'+n));
  }
  if (course.id==='sql') {
    const order = [1,3,2,4,5,11,6,12,7,13,8,9,14,15,10,16,17,18,19,21,20,...Array.from({length:15},(_,i)=>i+22)];
    assert.deepEqual([...order].sort((a,b)=>a-b).map(n=>'sql-'+n),originals);
    originals.splice(0,originals.length,...order.map(n=>'sql-'+n));
  }
  assert.deepEqual(course.lessons.filter(l => !focused.has(l.id)).map(l => l.id), originals, 'lesson identities follow the authored curriculum');
  assert.deepEqual(course.chapters.map(c => c.number), Array.from({ length: course.chapters.length }, (_, i) => i + 1));
  assert.deepEqual(course.chapters.map(c => c.stage), Array.from({ length: course.chapters.length }, (_, i) => Math.floor(i / 3) + 1));
  assert.ok(course.chapters.every(c => c.lessons.length > 0));
  if (definition) {
    assert.equal(new Set(course.lessons.map(l=>l.quiz.answer)).size,3,course.id+' varied answer positions');
  }
  for (const [index, lesson] of course.lessons.entries()) {
    const chapter = course.chapters.find(c => c.lessons.some(l => l.id === lesson.id));
    assert.equal(lesson.chapter, chapter.number);
    assert.equal(lesson.stage, chapter.stage);
    assert.ok(lesson.paragraphs.length >= 3, lesson.id);
    assert.equal(lesson.guidedExample, true, lesson.id + ' follows the four-step workshop');
    assert.ok(lesson.knowledgeFirst && lesson.solvedExample, lesson.id + ' uses the Java-style reading and example layout');
    if (!course.practiceMode) {
      const {question, choices, answer, explanation} = lesson.quiz;
      const transfer = transferCases[lesson.id];
      const originalIndex = transfer ? 1 : 0;
      assert.deepEqual(lesson.theoryChecks[originalIndex], ['原理自测', question, choices, answer, explanation]);
      assert.ok(choices[answer] && explanation.trim(), lesson.id + ' theory check has a grounded answer');
      if (index === 0) assert.deepEqual(lesson.theoryChecks[originalIndex + 1], programmingTheory[course.id][1]);
      if (transfer) {
        const [rule, prompt, expected, distractor, reasoning] = transfer;
        const [topic, shown, options, selected, feedback] = lesson.theoryChecks[0];
        assert.equal(topic, '迁移自测');
        assert.equal(shown, prompt);
        assert.notEqual(shown, question);
        assert.equal(options[selected], expected);
        assert.equal(options[1 - selected], distractor);
        assert.notEqual(expected, distractor);
        assert.equal(feedback, reasoning);
        assert.ok(lesson.paragraphs.includes(rule));
      }
    }
    assert.ok(lesson.textbook?.title && new URL(lesson.textbook.url).protocol === 'https:', lesson.id + ' has chapter reading');
    const teaching = {python:pythonTeaching, c:cTeaching, javascript:javascriptTeaching, sql:sqlTeaching, typescript:typescriptTeaching, go:goTeaching, cpp:cppTeaching, csharp:csharpTeaching, rust:rustTeaching, html:htmlTeaching, css:cssTeaching, nodejs:nodejsTeaching, react:reactTeaching, vue:vueTeaching}[course.id];
    const detail = teaching?.[lesson.id];
    if (detail) {
      const opening = index === 0 ? programmingTheory[course.id]?.[0] : undefined;
      assert.deepEqual(lesson.paragraphs, [...new Set([...detail.paragraphs, opening, transferCases[lesson.id]?.[0]].filter(Boolean))]);
      assert.ok(detail.notes.length >= 1 && detail.notes.length <= 3);
      const comments = new Set(detail.notes.map(([,note])=>['html','vue'].includes(course.id)?'<!-- '+note+' -->':course.id==='css'?'/* '+note+' */':(course.id==='python'?'# ':course.id==='sql'?'-- ':'// ')+note));
      assert.equal(lesson.guidedSource.split('\n').filter(line => !comments.has(line.trim())).join('\n'), lesson.example);
      for (const [line] of detail.notes) assert.ok(lesson.example.split('\n')[line - 1]?.trim(), lesson.id + ' comment beside real code');
    } else {
      if (teaching) assert.ok(lesson.chapter > 9 && ['cpp','csharp','rust'].includes(course.id), lesson.id + ' has authored teaching');
      assert.equal(lesson.guidedSource, lesson.example, lesson.id + ' guides students through the complete example');
      assert.ok(lesson.exampleFocus && lesson.exampleFocus.length <= 250, lesson.id + ' has a short example explanation');
    }
    assert.ok(lesson.paragraphs.filter(text => text !== lesson.exampleFocus).length >= 2, lesson.id + ' keeps the core knowledge separate');
    assert.ok(lesson.paragraphs.filter(p => p !== transferCases[lesson.id]?.[0]).every(p => p.length >= (lesson.compact ? 15 : 31)), lesson.id + ' beginner explanation');
    assert.ok(lesson.sources.length > 0 && lesson.sources.every(source => source.title && /^https:\/\//.test(source.url)), lesson.id + ' linked sources');
    assert.ok(lesson.lab.title && lesson.lab.steps.length >= 3 && lesson.lab.steps.every(step => step.trim()) && lesson.lab.verify, lesson.id + ' concrete local lab');
    const originalNumber = Number(lesson.id.match(/-(\d+)$/)?.[1]);
    const raw = focused.get(lesson.id) || authored.find(item => item.id === lesson.id) || authored[originalNumber - (legacyCourse ? 10 : 1)];
    assert.deepEqual(lesson.sources, raw?.sources || course.sources, lesson.id + ' lesson sources retained');
    assert.equal(lesson.duration, raw?.duration || '约 15–25 分钟');
    if (raw?.lab) assert.deepEqual(lesson.lab, raw.lab, lesson.id + ' custom local lab retained');
    if (!lesson.compact && depthNotes[lesson.id]) assert.ok(lesson.paragraphs.length >= 5, lesson.id + ' deeper beginner explanation');
    if (!lesson.compact && focused.has(lesson.id)) assert.ok(lesson.paragraphs.length >= 6 && lesson.paragraphs.join('').length > 300, lesson.id + ' focused depth');
    assert.ok(lesson.tokens.length >= 3);
    assert.equal(lesson.quiz.choices.length, 3);
    assert.ok(lesson.quiz.answer >= 0 && lesson.quiz.answer < 3);
    assert.equal(lesson.writing.starter, '');
    assert.notEqual(lesson.writing.answer, lesson.checks[0].answer, lesson.id + ' fresh transfer task');
    const cases = [{ answer: lesson.example, target: lesson.expectedOutput, stdin: lesson.exampleInput || '' }, ...(lesson.compact ? [{answer:lesson.guidedSource,target:lesson.expectedOutput,stdin:lesson.exampleInput || ''}] : []), lesson.practice, ...lesson.checks, lesson.writing];
    for (const item of cases) {
      assert.ok(item.answer.trim());
      assert.equal(typeof item.target, 'string');
      if (item.requirements) {
        assert.equal(gradeProgramming(course.id, item.answer, { ok: true, output: item.target }, item).passed, true, lesson.id);
        assert.equal(gradeProgramming(course.id, item.answer, { ok: true, output: 'incorrect output' }, item).passed, false);
        assert.equal(item.hints.length, 3);
      }
      if (!['python','javascript','sql'].includes(course.id) && !authoredPython.has(course.id)) continue;
      if (course.id !== 'javascript' && !existsSync(python)) continue;
      const result = runLocal(course, item.answer, item.stdin);
      assert.equal(result.ok, true, lesson.id + '\n' + result.raw);
      assert.equal(result.output.replace(/\r\n/g, '\n'), item.target, lesson.id);
      if (item.starter && (!authoredPython.has(course.id) || lesson.checks.includes(item))) {
        const starter = runLocal(course, item.starter, item.stdin);
        assert.ok(!starter.ok || starter.output.replace(/\r\n/g, '\n') !== item.target, lesson.id + ' starter must require work');
      }
      executed++;
    }
  }
}
const cLessons = programmingCourses.find(course => course.id === 'c').lessons;
for (const [id,answer] of [['cpp-1','双引号里的文字'],['csharp-14','0'],['rust-1','学3次']]) {
  const quiz=programmingCourses.flatMap(c=>c.lessons).find(l=>l.id===id).quiz;
  assert.equal(quiz.choices[quiz.answer],answer,id+' correct meaning after choice ordering');
}
assert.match(cLessons.find(l=>l.id==='c-2').checks[0].starter, /scanf\("%d", &count\)/, 'C input starter keeps a valid destination');
assert.match(cLessons.find(l=>l.id==='c-2').checks[0].starter, /count \* 2/, 'C input correction is a safe logic error');
assert.match(cLessons.find(l=>l.id==='c-6').checks[0].starter, /values\[1\]/, 'C array starter stays within the three-element array');
assert.doesNotMatch(cLessons.find(l=>l.id==='c-6').checks[0].starter, /values\[3\]/);
for (const course of programmingCourses.filter(course => !newDefinitions[course.id])) {
  const legacy = {lesson: 8, courses: Array.from({length: 36}, (_, i) => ({finished: i === 8 ? 'independent' : null, draft: 'draft-' + (i+1)}))};
  const restored = courseProgress(legacy, course.lessons, course.id);
  const ninth = course.lessons.findIndex(l=>l.id===course.id+'-9');
  assert.equal(restored.lesson, ninth);
  assert.equal(restored.courses[ninth].draft, 'draft-9');
  const legacyIds=new Set(Array.from({length:legacy.courses.length},(_,index)=>course.id+'-'+(index+1)));
  for(const [index, lesson] of course.lessons.entries()) assert.equal(restored.courses[index]?.finished, lesson.id===course.id+'-9'?'independent':legacyIds.has(lesson.id)?null:undefined, lesson.id+' migration');
  const reordered = [...course.lessons].reverse();
  const newer = courseProgress({...restored, lessonIds: course.lessons.map(l=>l.id)}, reordered, course.id);
  assert.equal(reordered[newer.lesson].id, course.id+'-9');
  assert.equal(newer.courses[newer.lesson].draft,'draft-9');
}
assert.equal(courseProgress(null, javaLessons),null);
assert.equal(courseProgress({courses:'invalid'}, javaLessons),null);
assert.equal(courseProgress({lesson:0,courses:[{draft:'java'}]},javaLessons).courses[0].draft,'java');
assert.equal(courseProgress({lesson:100,courses:[]},javaLessons).lesson,0);
const cssCourse = programmingCourses.find(item => item.id === 'css');
const reactCourse = programmingCourses.find(item => item.id === 'react');
const vueCourse = programmingCourses.find(item => item.id === 'vue');
const nodeCourse = programmingCourses.find(item => item.id === 'nodejs');
const phpCourse = programmingCourses.find(item => item.id === 'php');
const postgresCourse = programmingCourses.find(item => item.id === 'postgresql');
const postgresRestored = courseProgress({lesson:8,courses:Array.from({length:10},(_,i)=>({draft:'pg-draft-'+(i+1)}))},postgresCourse.lessons,'postgresql');
assert.equal(postgresCourse.lessons[postgresRestored.lesson].id,'postgresql-9');
for(let i=1;i<=10;i++)assert.equal(postgresRestored.courses[postgresCourse.lessons.findIndex(l=>l.id==='postgresql-'+i)].draft,'pg-draft-'+i);
assert.ok(postgresCourse.lessons.filter(l=>Number(l.id.slice(11))>10).every(l=>postgresRestored.courses[postgresCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+postgresCourse.starterUrl),'PostgreSQL starter is downloadable');
for(const lesson of postgresCourse.lessons)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
const mysqlCourse = programmingCourses.find(item => item.id === 'mysql');
const mysqlRestored = courseProgress({lesson:8,courses:Array.from({length:11},(_,i)=>({draft:'mysql-draft-'+(i+1)}))},mysqlCourse.lessons,'mysql');
assert.equal(mysqlCourse.lessons[mysqlRestored.lesson].id,'mysql-9');
for(let i=1;i<=11;i++)assert.equal(mysqlRestored.courses[mysqlCourse.lessons.findIndex(l=>l.id==='mysql-'+i)].draft,'mysql-draft-'+i);
assert.ok(mysqlCourse.lessons.filter(l=>Number(l.id.slice(6))>11).every(l=>mysqlRestored.courses[mysqlCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+mysqlCourse.starterUrl),'MySQL starter is downloadable');
for(const lesson of mysqlCourse.lessons)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
const djangoCourse = programmingCourses.find(item => item.id === 'django');
const djangoRestored = courseProgress({lesson:8,courses:Array.from({length:10},(_,i)=>({draft:'django-draft-'+(i+1)}))},djangoCourse.lessons,'django');
assert.equal(djangoCourse.lessons[djangoRestored.lesson].id,'django-9');
for(let i=1;i<=10;i++)assert.equal(djangoRestored.courses[djangoCourse.lessons.findIndex(l=>l.id==='django-'+i)].draft,'django-draft-'+i);
assert.ok(djangoCourse.lessons.filter(l=>Number(l.id.slice(7))>10).every(l=>djangoRestored.courses[djangoCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+djangoCourse.starterUrl),'Django starter is downloadable');
for(const lesson of djangoCourse.lessons)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
const fastapiCourse = programmingCourses.find(item => item.id === 'fastapi');
const fastapiRestored = courseProgress({lesson:8,courses:Array.from({length:10},(_,i)=>({draft:'api-draft-'+(i+1)}))},fastapiCourse.lessons,'fastapi');
assert.equal(fastapiCourse.lessons[fastapiRestored.lesson].id,'fastapi-9');
for(let i=1;i<=10;i++)assert.equal(fastapiRestored.courses[fastapiCourse.lessons.findIndex(l=>l.id==='fastapi-'+i)].draft,'api-draft-'+i);
assert.ok(fastapiCourse.lessons.filter(l=>Number(l.id.slice(8))>10).every(l=>fastapiRestored.courses[fastapiCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+fastapiCourse.starterUrl),'FastAPI starter is downloadable');
for(const lesson of fastapiCourse.lessons)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
const phpRestored = courseProgress({lesson:9,courses:Array.from({length:11},(_,i)=>({draft:'php-draft-'+(i+1)}))},phpCourse.lessons,'php');
assert.equal(phpCourse.lessons[phpRestored.lesson].id,'php-10');
for(let i=1;i<=11;i++)assert.equal(phpRestored.courses[phpCourse.lessons.findIndex(l=>l.id==='php-'+i)].draft,'php-draft-'+i);
assert.ok(phpCourse.lessons.filter(l=>Number(l.id.slice(4))>11).every(l=>phpRestored.courses[phpCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+phpCourse.starterUrl),'PHP starter is downloadable');
for(const lesson of phpCourse.lessons)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
const nodeRestored = courseProgress({lesson:9,courses:Array.from({length:12},(_,i)=>({draft:'node-draft-'+(i+1)}))},nodeCourse.lessons,'nodejs');
assert.equal(nodeCourse.lessons[nodeRestored.lesson].id,'nodejs-10');
for(let i=1;i<=12;i++)assert.equal(nodeRestored.courses[nodeCourse.lessons.findIndex(l=>l.id==='nodejs-'+i)].draft,'node-draft-'+i);
assert.ok(nodeCourse.lessons.filter(l=>Number(l.id.slice(7))>12).every(l=>nodeRestored.courses[nodeCourse.lessons.indexOf(l)]===undefined));
for(const lesson of nodeCourse.lessons)if(!lesson.compact)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
const vueRestored = courseProgress({lesson:9,courses:Array.from({length:12},(_,i)=>({draft:'vue-draft-'+(i+1)}))},vueCourse.lessons,'vue');
assert.equal(vueCourse.lessons[vueRestored.lesson].id,'vue-10');
for(let i=1;i<=12;i++)assert.equal(vueRestored.courses[vueCourse.lessons.findIndex(l=>l.id==='vue-'+i)].draft,'vue-draft-'+i);
assert.ok(vueCourse.lessons.filter(l=>Number(l.id.slice(4))>12).every(l=>vueRestored.courses[vueCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+vueCourse.starterUrl),'Vue starter is a real downloadable asset');
for(const lesson of vueCourse.lessons){
 if(!lesson.compact)assert.ok(lesson.paragraphs.length>=5,lesson.id+' focused explanation');
 for(const [name,source] of lesson.supportFiles || [])assert.ok(/^src\/|^tests\//.test(name)&&typeof source==='string'&&source.length>30,lesson.id+' real companion file');
}
const reactLegacy = {lesson:9,courses:Array.from({length:12},(_,i)=>({draft:'react-draft-'+(i+1)}))};
const reactRestored = courseProgress(reactLegacy,reactCourse.lessons,'react');
assert.equal(reactCourse.lessons[reactRestored.lesson].id,'react-10');
for(let i=1;i<=12;i++)assert.equal(reactRestored.courses[reactCourse.lessons.findIndex(l=>l.id==='react-'+i)].draft,'react-draft-'+i);
assert.ok(reactCourse.lessons.filter(l=>Number(l.id.slice(6))>12).every(l=>reactRestored.courses[reactCourse.lessons.indexOf(l)]===undefined));
assert.ok(existsSync('dist'+reactCourse.starterUrl),'React starter is a real downloadable asset');
for(const item of reactCourse.lessons)if(!item.compact)assert.ok(item.paragraphs.length>=5,item.id+' focused explanation');
const cssLegacy = {lesson:8,courses:Array.from({length:13},(_,i)=>({draft:'css-draft-'+(i+1)}))};
const cssRestored = courseProgress(cssLegacy,cssCourse.lessons,'css');
assert.equal(cssCourse.lessons[cssRestored.lesson].id,'css-9');
for(let i=1;i<=13;i++)assert.equal(cssRestored.courses[cssCourse.lessons.findIndex(l=>l.id==='css-'+i)].draft,'css-draft-'+i);
assert.ok(cssCourse.lessons.filter(l=>Number(l.id.slice(4))>13).every(l=>cssRestored.courses[cssCourse.lessons.indexOf(l)]===undefined));
for(const item of cssCourse.lessons){
 assert.ok(item.previewHtml?.includes('<main'),item.id+' actual HTML preview structure');
 if(!item.compact)assert.ok(item.paragraphs.length>=5&&item.paragraphs.join('').length>250,item.id+' detailed explanation');
}
// The expanded HTML course reorders topics, while the first twelve saved identities remain attached.
const htmlCourse = programmingCourses.find(item => item.id === 'html');
const htmlLegacy = {lesson:5,courses:Array.from({length:12},(_,i)=>({draft:'html-draft-'+(i+1)}))};
const htmlRestored = courseProgress(htmlLegacy,htmlCourse.lessons,'html');
assert.equal(htmlCourse.lessons[htmlRestored.lesson].id,'html-6');
for(let i=1;i<=12;i++)assert.equal(htmlRestored.courses[htmlCourse.lessons.findIndex(l=>l.id==='html-'+i)].draft,'html-draft-'+i);
assert.ok(htmlCourse.lessons.filter(l=>Number(l.id.slice(5))>12).every(l=>htmlRestored.courses[htmlCourse.lessons.indexOf(l)]===undefined));
for(const id of ['html-29','html-30','html-37','html-40','html-41','html-50','html-55']){
 const item=htmlCourse.lessons.find(l=>l.id===id);
 if(!item.compact)assert.ok(item.paragraphs.length>=5&&item.paragraphs.join('').length>250,id+' concrete explanation');
 assert.notEqual(item.practice.answer,item.example,id+' actual change');
 assert.notEqual(item.checks[0].starter,item.checks[0].answer,id+' real correction');
 assert.equal(item.writing.starter,'',id+' independent application');
}
assert.match(programmingRequest('python', 'print(1)').compiler, /^cpython-3\.12\.\d+$/);
assert.equal(programmingRequest('sql', 'SELECT 1;').compiler, programmingRequest('python', 'print(1)').compiler);
assert.equal(programmingRequest('c', 'int main(void) { return 0; }').compiler, 'gcc-13.2.0-c');
assert.equal(programmingRequest('javascript', 'console.log(1)').compiler, 'nodejs-20.17.0');
assert.equal(programmingRequest('typescript', 'console.log(1)').compiler, 'typescript-5.6.2');
assert.deepEqual(programmingRequest('typescript', 'console.log(1)')['compiler-option-raw'].split('\n'), ['--strict', '--target', 'ES2020', '--module', 'commonjs', '--skipLibCheck'], 'Wandbox receives one TypeScript CLI argument per line');
assert.ok(programmingCourses.find(course => course.id === 'typescript').setup.includes('tsc --strict --target ES2020 --module commonjs --skipLibCheck main.ts'), 'local TypeScript command matches online compilation');
assert.equal(Object.hasOwn(programmingRequest('javascript', 'console.log(1)'), 'compiler-option-raw'), false);
assert.equal(programmingRequest('go', 'package main').compiler, 'go-1.23.2');
assert.equal(programmingRequest('cpp', 'int main(){}').compiler, 'gcc-13.2.0');
assert.equal(programmingRequest('cpp', 'int main(){}')['compiler-option-raw'], '-std=c++17');
assert.equal(programmingRequest('csharp', 'class Program {}').compiler, 'mono-6.12.0.199');
assert.equal(programmingRequest('rust', 'fn main() {}').compiler, 'rust-1.82.0');
assert.equal(programmingRequest('rust', 'fn main() {}')['compiler-option-raw'], '--edition=2021');
for (const [language,diagnostic] of [['cpp','prog.cc:2:7: error: expected ;'],['csharp','prog.cs(2,4): error CS1002'],['rust','error[E0382]: moved value\n --> prog.rs:2:1']]) {
  const result=parseProgrammingResult(language,{status:'1',program_output:'',compiler_error:diagnostic},'first\nsecond\nthird');
  assert.equal(result.ok,false);assert.equal(result.error.line,2,language+' diagnostic line');
  assert.ok(result.error.hint.includes(language==='cpp'?'C++17':language==='csharp'?'Mono':'借用'));
}
assert.equal(parseProgrammingResult('typescript',{status:'1',program_output:'',compiler_error:'prog.ts(2,5): error TS2322'},'const count = 1;\ncount = "one";').error.line,2);
assert.equal(parseProgrammingResult('typescript',{status:'1',program_output:'',compiler_output:'prog.ts(2,5): error TS2322'},'const count = 1;\ncount = "one";').error.type,'syntax','TypeScript compiler diagnostics may arrive on stdout');
assert.equal(parseProgrammingResult('go',{status:'1',program_output:'',compiler_error:'prog.go:3:8: undefined: missing'},'package main\nfunc main() {\n missing()\n}').error.line,3);
assert.equal(gradeProgramming('go','// :=\nfmt.Println("0")',{ok:true,output:'0\n'},{target:'0\n',requirements:[{any:[':=']}]}).passed,false,'comments must not satisfy declaration requirement');
assert.equal(gradeProgramming('typescript','console.log("number[]")',{ok:true,output:'number[]\n'},{target:'number[]\n',requirements:[{any:['number[]']}]}).passed,false,'strings must not satisfy type requirement');
{
 const starter='setTimeout(()=>console.log("结束"),0);',task={starter,target:'结束\n',requirements:[],description:'把延迟改为 10 毫秒。'};
 assert.equal(gradeProgramming('nodejs',starter,{ok:true,output:task.target},task).status,'requirement','unchanged output is not evidence of the requested edit');
 assert.equal(gradeProgramming('nodejs',starter.replace(',0)',',10)'),{ok:true,output:task.target},task).passed,true);
 assert.equal(gradeProgramming('css','.card{padding:calc(8px + 1vw)}',{ok:true,output:'ok'},{starter:'.card{padding:calc(8px+1vw)}',target:'ok',requirements:[]}).passed,true,'CSS whitespace can be the correction');
 assert.equal(gradeProgramming('python','print(1)',{ok:true,output:'1\n'},{starter:'  print(1)',target:'1\n',requirements:[]}).passed,true,'Python indentation can be the correction');
}
assert.throws(() => programmingRequest('__proto__', 'unsafe'), /Unsupported/);
assert.ok(programmingRequest('sql', 'SELECT 1;').code.includes('sqlite3.connect(":memory:"'));
const pyError = parseProgrammingResult('python', { status: '1', program_output: '', program_error: 'File "prog.py", line 2\nIndentationError: expected an indented block' }, 'if True:\nprint(1)');
assert.equal(pyError.error.line, 2);
assert.match(pyError.error.hint, /缩进/);
const sqlError = parseProgrammingResult('sql', { status: '1', program_output: '', program_error: 'File "prog.py", line 14\nsqlite3.OperationalError: no such table' }, 'SELECT * FROM wrong;');
assert.equal(sqlError.error.line, null, 'SQL runner lines are not student SQL lines');
assert.match(sqlError.error.hint, /表名/);
assert.equal((await runProgramming('python', '')).error.type, 'syntax');
assert.equal((await runProgramming('python', 'a'.repeat(16001))).error.type, 'service');
assert.equal(editorKeyEdit('if True:', 8, 8, 'Enter', 'python').text, '\n    ');
const homepage=readFileSync('dist/index.html','utf8');
const popular = homepage.match(/<section class="popular-subjects"[\s\S]*?<\/section>/);
assert.ok(popular && popular.index > homepage.indexOf('id="intent-form"') && popular.index < homepage.indexOf('id="route"'), 'popular subjects precede the generation guide');
assert.match(popular[0], /热门科目/);
assert.match(popular[0], /class="programming-entry system-course-reference" href="\/programming\.html">浏览全部参考课程/);
const shortcuts = [...popular[0].matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g)];
assert.equal(shortcuts.length, 6);
assert.equal(new Set(shortcuts.map(([, href]) => href)).size, 6, 'six distinct subject destinations');
const counts = new Map([
  ['/learn.html', `${javaChapters.length} 章 · ${javaLessons.length} 课`],
  ['/ncre.html', `${ncreSubjects.filter(([code]) => code !== '201').length} 个报考科目`],
  ...programmingCourses.map(course => ['/learn.html#course=' + course.id, `${course.chapters.length} 章 · ${course.lessons.length} 课`]),
]);
for (const [, href, content] of shortcuts) {
  assert.ok(counts.has(href), 'unknown popular subject: ' + href);
  assert.equal(content.match(/<span>([^<]+)<\/span>/)?.[1], counts.get(href), 'homepage course counts: ' + href);
}
assert.deepEqual(ncreSubjects.map(([code]) => code), ['201', '24', '28', '29', '61', '63', '64', '65', '66', '67', '68', '69']);
assert.deepEqual(Object.keys(ncreDetails).sort(), ncreSubjects.map(([code]) => code).sort());
for (const [code, name, source, related, units] of ncreSubjects) {
  assert.match(source, /^[a-f0-9]+$/);
  assert.ok(name && units.length > 0);
  assert.equal(new Set(units.map(([title]) => title)).size, units.length, code + ' review progress keys');
  assert.ok(units.every(unit => unit.length === 4 && unit.every(part => part.trim())), code + ' lesson and exercise content');
  assert.deepEqual(Object.keys(ncreDetails[code]), units.map(([title]) => title), code + ' module coverage');
  for (const [title] of units) {
    const points = ncreDetails[code][title];
    assert.ok(points.length >= 3, title + ' topic coverage');
    assert.equal(new Set(points.map(([name]) => name)).size, points.length, title + ' unique topic titles');
    assert.ok(points.every(([name, explanation, example]) => name.trim() && explanation.trim().length >= 45 && (example === undefined || example.trim())), title + ' explanation content');
  }
  assert.ok(related.every(id => id === 'java' || programmingCourses.some(course => course.id === id)), code + ' related courses');
}
for (const file of ['index.html', 'programming.html', 'prepare.html']) {
  assert.match(readFileSync('dist/' + file, 'utf8'), /href="\/ncre\.html"/);
}
assert.ok(homepage.includes('<th scope="row"><a href="/learn.html">Java</a></th><td class="n">27</td><td class="n">82</td>'));
for (const course of programmingCourses.filter(c=>!c.runtime)) {
  const row=[...homepage.matchAll(/<tr><th scope="row"><a href="([^"]+)">([^<]+)<\/a><\/th>(.*?)<\/tr>/g)].find(match=>match[2].replace(/\s/g,'')===course.name.replace(/\s/g,''));
  assert.ok(row,course.id+' homepage entry');
  assert.equal(row[1], '/learn.html#course=' + course.id, course.id+' homepage destination');
  assert.ok(row[3].includes('<td class="n">'+course.chapters.length+'</td><td class="n">'+course.lessons.length+'</td>'),course.id+' displayed chapter and lesson counts');
}
assert.doesNotMatch(homepage,/290|三十六课|36 节/);
assert.match(homepage,/生成我的系统课程/);
assert.ok(homepage.indexOf('id="intent-form"')<homepage.indexOf('system-course-reference'));
assert.doesNotMatch(homepage,/面向所有学科|subject-natural|subject-humanities|subject-social|subject-life|subject-arts|href="\/prepare\.html/);
assert.equal(destinationFor({role:'student'},'/explore.html?new=programming'),'/explore.html?new=programming');
assert.equal(destinationFor({role:'student'},'/explore.html?new=https://example.com'),'/dashboard.html');
for(const path of ['/projects.html','/projects.html?view=mine','/projects.html?new=1'])assert.equal(destinationFor({role:'student'},path),path);
assert.equal(destinationFor({role:'student'},'/projects.html?next=https://example.com'),'/dashboard.html');
for (const name of readdirSync('dist').filter(name => name.endsWith('.html'))) {
  const html = readFileSync('dist/' + name, 'utf8');
  if (/brand\.css|entrance\.css/.test(html)) assert.ok(html.indexOf('href="/motion.css"') > 0 && html.indexOf('href="/motion.css"') < html.indexOf('<script'), name + ' transition opt-in must load before parser-blocking scripts');
}
console.log(`Programming: ${totalLessons} lessons including Java, stable IDs and progress, four-step structure, isolated runtime requests and ${executed} actual local program executions passed.`);
