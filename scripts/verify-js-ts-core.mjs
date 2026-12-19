import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { javascriptCore } from '../dist/course-javascript-core.js';
import { typescriptCore } from '../dist/course-typescript-core.js';
import { gradeProgramming } from '../dist/programming-runner.js';

// Run: node scripts/verify-js-ts-core.mjs
// PROGRAMMING_TEST_TYPESCRIPT may point to another TypeScript 5.6.2 typescript.js.
// PROGRAMMING_TEST_NODE may point to Node 20 for parity with the online runner.
const node = process.env.PROGRAMMING_TEST_NODE || process.execPath;
const tsPath = process.env.PROGRAMMING_TEST_TYPESCRIPT || 'C:/Users/lenovo/AppData/Local/npm-cache/_npx/86d94b01348baaee/node_modules/typescript/lib/typescript.js';
const ts = createRequire(import.meta.url)(tsPath);
const options = { strict: true, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS, skipLibCheck: true };
const base = ts.createCompilerHost(options), getSource = base.getSourceFile.bind(base), libraries = new Map();

function compile(code) {
  const path = 'C:/virtual-course-check/main.ts';
  const source = ts.createSourceFile(path, code, ts.ScriptTarget.ES2020, true);
  let javascript = '';
  const host = { ...base,
    getSourceFile(name, ...args) {
      if (name === path) return source;
      if (!libraries.has(name)) libraries.set(name, getSource(name, ...args));
      return libraries.get(name);
    },
    writeFile(name, text) { if (name.endsWith('/main.js')) javascript = text; }
  };
  // Each snippet is checked as its actual standalone file: no export wrapper
  // that could hide collisions with globals from the normal TypeScript libs.
  const program = ts.createProgram([path], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program).map(item => ts.flattenDiagnosticMessageText(item.messageText, ' '));
  program.emit();
  return { code: javascript, diagnostics };
}

let references = 0, starters = 0;
for (const [language, groups] of [['javascript', javascriptCore], ['typescript', typescriptCore]]) {
  assert.equal(groups.length, 9, language);
  let lessonCount = 0;
  for (const [chapter, lessons] of groups) {
    assert.ok(lessons.length >= 3, chapter);
    for (const lesson of lessons) {
      lessonCount++;
      assert.ok(lesson.paragraphs.length >= 3 && lesson.paragraphs.every(text => text.length > 30), lesson.title + ' explanations');
      assert.ok(lesson.tokens.length >= 3, lesson.title + ' code breakdown');
      assert.equal(lesson.quiz[1].length, 3, lesson.title + ' quiz');
      assert.ok(Number.isInteger(lesson.quiz[2]) && lesson.quiz[2] >= 0 && lesson.quiz[2] < 3);
      assert.notEqual(lesson.write[1], lesson.check[2], lesson.title + ' fresh transfer');
      const cases = [
        { name: 'example', code: lesson.example, target: lesson.expectedOutput },
        { name: 'practice', code: lesson.practice[2], target: lesson.practice[3], starter: lesson.practice[1] },
        { name: 'check', code: lesson.check[2], target: lesson.check[3], starter: lesson.check[1] },
        { name: 'write', code: lesson.write[1], target: lesson.write[2] }
      ];
      for (const item of cases) {
        const label = language + ': ' + lesson.title + ' / ' + item.name;
        const executable = language === 'typescript' ? compile(item.code) : { code: item.code, diagnostics: [] };
        assert.deepEqual(executable.diagnostics, [], label + ' compile');
        const result = spawnSync(node, ['-e', executable.code], { encoding: 'utf8', timeout: 3000 });
        assert.equal(result.status, 0, label + '\n' + result.stderr);
        assert.equal(result.stdout.replace(/\r\n/g, '\n'), item.target, label + ' output');
        assert.equal(gradeProgramming(language, item.code, { ok: true, output: item.target }, { target: item.target, requirements: [{ any: [lesson.keyword] }] }).passed, true, label + ' required knowledge');
        references++;
        if (item.starter) {
          const initial = language === 'typescript' ? compile(item.starter) : { code: item.starter, diagnostics: [] };
          if (!initial.diagnostics.length) {
            const first = spawnSync(node, ['-e', initial.code], { encoding: 'utf8', timeout: 3000 });
            assert.ok(first.status !== 0 || first.stdout.replace(/\r\n/g, '\n') !== item.target, label + ' starter already passes');
          }
          starters++;
        }
      }
    }
  }
  console.log(language + ': ' + lessonCount + ' lessons, all examples/answers and edit starters checked.');
}
console.log(JSON.stringify({ node: spawnSync(node, ['--version'], { encoding: 'utf8' }).stdout.trim(), typescript: ts.version, typescriptModule: tsPath, compiler: 'strict / ES2020 / CommonJS; standalone snippets', references, starters }));
