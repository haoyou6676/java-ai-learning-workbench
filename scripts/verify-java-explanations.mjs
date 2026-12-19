import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { lessons } from '../dist/curriculum.js';
import { sameOutput, runStatements } from '../dist/engine.js';
import { buildLessonMap } from '../dist/lesson-map.js';

const javaBin = process.argv[2];
assert.ok(javaBin, 'Pass the bin directory of an installed JDK 21 or newer.');
const selectedIds = process.argv.slice(3);
assert.ok(selectedIds.every(id => lessons.some(lesson => lesson.id === id)), 'Requested lesson IDs must exist.');
const executable = name => join(resolve(javaBin), name + (process.platform === 'win32' ? '.exe' : ''));
const root = mkdtempSync(join(tmpdir(), 'xingkong-java-explanations-'));
let checked = 0;
try {
  for (const lesson of lessons.filter(lesson => !selectedIds.length || selectedIds.includes(lesson.id))) {
    assert.ok(lesson.paragraphs.length >= 3, lesson.id + ' introduces the knowledge before examples');
    assert.ok(lesson.paragraphs.every(text => text.trim().length >= 15), lesson.id + ' substantive lesson text');
    assert.ok(lesson.walkthrough.length >= (lesson.workshop ? 3 : 2), lesson.id + ' explains intermediate execution steps');
    assert.equal(lesson.example.split(lesson.variation.from).length, 2, lesson.id + ' comparison changes one unambiguous part');
    assert.notEqual(lesson.variation.from, lesson.variation.to, lesson.id + ' actual comparison');
    const map = JSON.stringify(buildLessonMap(lesson));
    assert.ok(map.includes(JSON.stringify(lesson.guidedSource).slice(1, -1)), lesson.id + ' map includes annotated example');
    const programs = [
      ['example', lesson.guidedSource, lesson.expectedOutput, lesson.exampleInput, true],
      ['comparison', lesson.variation.code, lesson.variation.output, lesson.exampleInput],
      ...lesson.checks.map((task, index) => ['check-' + index, task.answer, task.target, task.stdin]),
      ...lesson.checks.flatMap((task, i) => (task.verificationCases || []).map((test, n) => ['check-' + i + '-case-' + (n + 2), task.answer, test.target, test.stdin])),
      ['write', lesson.writing.answer, lesson.writing.target, lesson.writing.stdin],
      ...(lesson.writing.verificationCases || []).map((test, index) => ['write-case-' + (index + 2), lesson.writing.answer, test.target, test.stdin])
    ];
    for (const [name, code, expected, input, fullSource] of programs) {
      if (!lesson.workshop) {
        const simulated = runStatements(fullSource ? lesson.example : code);
        assert.ok(simulated.ok, lesson.id + '/' + name + ' statement runner');
        assert.ok(sameOutput(simulated.output, expected), lesson.id + '/' + name + ' statement runner output');
      }
      const cwd = join(root, lesson.id + '-' + name);
      mkdirSync(cwd);
      const source = fullSource || lesson.workshop ? code : 'public class Main { public static void main(String[] args) {\n' + code + '\n} }';
      writeFileSync(join(cwd, 'Main.java'), source, 'utf8');
      const compile = spawnSync(executable('javac'), ['-encoding', 'UTF-8', '--release', String(lesson.javaVersion || 17), 'Main.java'], { cwd, encoding: 'utf8', timeout: 20000 });
      if (compile.error) throw compile.error;
      assert.equal(compile.status, 0, lesson.id + '/' + name + ' compilation\n' + compile.stderr);
      const run = spawnSync(executable('java'), ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', 'Main'], { cwd, encoding: 'utf8', timeout: 10000, input: input || '' });
      if (run.error) throw run.error;
      assert.equal(run.status, 0, lesson.id + '/' + name + '\n' + run.stderr);
      assert.ok(sameOutput(run.stdout, expected), lesson.id + '/' + name + '\nexpected: ' + JSON.stringify(expected) + '\nactual: ' + JSON.stringify(run.stdout));
      checked++;
    }
    console.log(lesson.id + ' examples, repair answers and independent answer passed');
  }
  console.log('Java explanations verified: ' + checked + ' real compiled programs, statement-runner compatibility and map coverage.');
} finally {
  assert.equal(dirname(root), resolve(tmpdir()));
  rmSync(root, { recursive: true, force: true });
}
