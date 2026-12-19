import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {journey} from './dist/typescript-journey.js';
import {programmingCourses} from './dist/programming-courses.js';
import {typescriptLessons} from './dist/typescript-study.js';
import {courseCoachContext} from './worker/course-coach.mjs';
const course = programmingCourses.find(item => item.id === 'typescript');
const lessons = typescriptLessons(course);
const tsPath = process.env.PROGRAMMING_TEST_TYPESCRIPT || 'C:/Users/lenovo/AppData/Local/npm-cache/_npx/86d94b01348baaee/node_modules/typescript/lib/typescript.js';
const ts = createRequire(import.meta.url)(tsPath);
const options = {strict:true, target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.CommonJS, skipLibCheck:true, noEmitOnError:true};
function compile(code) {
  const file = ts.sys.resolvePath('virtual-typescript-journey/main.ts').replaceAll('\\','/');
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.ES2020, true);
  const base = ts.createCompilerHost(options), emitted = [];
  const host = {
    ...base,
    getSourceFile(name, ...args) { return name.replaceAll('\\','/') === file ? source : base.getSourceFile(name, ...args); },
    writeFile(name, text) { emitted.push([name, text]); }
  };
  const program = ts.createProgram([file], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  program.emit();
  return {diagnostics, javascript:emitted.find(([name]) => name.endsWith('main.js'))?.[1] || ''};
}
assert.equal(lessons.length, 62);
assert.equal(journey.size, lessons.length);
for (const [index, lesson] of lessons.entries()) {
  const project = journey.get(lesson.id);
  assert.ok(project, lesson.id + ' missing project step');
  assert.ok(project.answer.includes(`第 ${index + 1} 课：${lesson.title}`));
  assert.ok(project.answer.length < 16000, lesson.id + ' exceeds project limit');
  assert.ok(project.target.trim(), lesson.id + ' needs target');
  const checked = compile(project.answer);
  assert.equal(checked.diagnostics.length, 0, `${lesson.id}: ${ts.flattenDiagnosticMessageText(checked.diagnostics.map(d=>d.messageText).join('\n'),'\n')}`);
  const run = spawnSync(process.execPath, ['-e', checked.javascript], {encoding:'utf8', timeout:5000, windowsHide:true});
  assert.equal(run.status, 0, `${lesson.id}: ${run.stderr}`);
  assert.equal(run.stdout.trimEnd(), project.target.trimEnd(), `${lesson.id}: output mismatch`);
  const context = courseCoachContext({courseId:'typescript', pointId:lesson.id, step:'write', track:'journey', code:'', output:''});
  assert.equal(context.task.title, project.title);
  assert.equal(context.task.target.trim(), project.target.trim());
}
const final = journey.get(lessons.at(-1).id);
assert.match(final.answer, /renderFinal62\(finalReport62\)/);
console.log('TypeScript journey: 62 cumulative project steps pass TypeScript 5.6 strict compile, Node runtime, coach routing and keepsake-ready source checks.');
