import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { lessons } from './dist/curriculum.js';
import { sameOutput } from './dist/engine.js';
import { gradeJava } from './dist/java-runner.js';

const bin = process.argv[2], selection = process.argv[3];
const executable = name => bin ? join(resolve(bin), name + (process.platform === 'win32' ? '.exe' : '')) : name;
const root = mkdtempSync(join(tmpdir(), 'weiguang-java-'));
let checked = 0;
try {
  const selected = lessons.filter(lesson => lesson.stage >= 3 && (!selection || lesson.id === selection || String(lesson.stage) === selection));
  assert.ok(selected.length, 'No matching Java lessons');
  for (const lesson of selected) {
    const programs = [
      ['example', lesson.example, { target: lesson.expectedOutput }, false],
      ...[['practice', lesson.practice], ['check', lesson.checks[0]], ['write', lesson.writing]].flatMap(([name, task]) => [
        [name, task.answer, task, false],
        ...(name === 'write' ? [] : [[name + '-starter', task.starter, task, true]])
      ])
    ];
    for (const [name, code, task, shouldFail] of programs) {
      const label = lesson.id + '/' + name, cwd = join(root, label.replace('/', '-'));
      mkdirSync(cwd);
      writeFileSync(join(cwd, 'Main.java'), code, 'utf8');
      const compile = spawnSync(executable('javac'), ['-encoding', 'UTF-8', '--release', String(lesson.javaVersion || 17), 'Main.java'], { cwd, encoding: 'utf8', timeout: 15000 });
      if (compile.error) throw compile.error;
      if (compile.status !== 0) {
        assert.ok(shouldFail, label + ': ' + compile.stderr);
      } else {
        const repeats = lesson.stage === 4 && !shouldFail ? 3 : 1;
        for (let repeat = 0; repeat < repeats; repeat++) {
          const run = spawnSync(executable('java'), ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', 'Main'], { cwd, encoding: 'utf8', input: task.stdin || '', timeout: 8000 });
          if (run.error) throw run.error;
          const passed = run.status === 0 && sameOutput(run.stdout, task.target) && (name === 'example' || gradeJava(code, { ok: true, output: run.stdout }, task).passed);
          assert.equal(passed, !shouldFail, label + '\n' + run.stderr + '\nexpected: ' + JSON.stringify(task.target) + '\nactual: ' + JSON.stringify(run.stdout));
        }
      }
      checked++;
    }
    console.log(lesson.id + ' passed');
  }
  console.log('Java verified: ' + checked + ' examples, answers and intentionally incorrect starters.');
} finally {
  assert.equal(dirname(root), resolve(tmpdir()));
  rmSync(root, { recursive: true, force: true });
}
