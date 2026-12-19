// Only local checked-in probes may run here. No learner submissions or external service.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { lessons } from '../dist/curriculum.js';
import { projectFiles } from '../dist/java-project-files.js';

export const imports = `import java.util.*; import java.util.concurrent.*; import java.util.concurrent.atomic.*;
import java.util.function.*; import java.util.stream.*; import java.util.regex.*; import java.math.*;
import java.time.*; import java.time.format.*; import java.time.temporal.*; import java.io.*;
import java.nio.charset.*; import java.nio.file.*; import java.net.*; import java.net.http.*;`;
const vm = ['-Duser.language=en', '-Duser.country=US', '-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', '-da'];
const projectNames = ['Task.java','TaskBook.java','TaskStore.java','Main.java'];

// node scripts/verify-java-{details,public}.mjs <JDK bin> [JSON output] [first chapter] [last chapter]
export function runProbes(label, cases, check) {
  const [, , bin, report, first='1', last='27'] = process.argv;
  assert.ok(bin, 'Pass a JDK bin directory supporting --release 17 and 21.');
  const root = mkdtempSync(join(tmpdir(),'xingkong-java-probes-'));
  const rows = [];
  try {
    for (const [index, test] of cases.entries()) {
      const {id} = test;
      const lesson = lessons.find(l => l.id === id);
      assert.ok(lesson, id);
      if (lesson.chapter < Number(first) || lesson.chapter > Number(last)) continue;
      const release = lesson.javaVersion || 17;
      const cwd = join(root, 'example-' + index);
      mkdirSync(cwd);
      const write = (name, source) => writeFileSync(join(cwd,name), source, 'utf8');
      function exec(name, ...args) {
        const program = join(resolve(bin), name + (process.platform === 'win32' ? '.exe' : ''));
        const result = spawnSync(program, args, {cwd, windowsHide:true, encoding:'utf8', timeout:25000});
        if (result.error) throw result.error;
        assert.ok([0,1].includes(result.status), id+': '+result.stderr);
        return result;
      }
      function compile(files, failure) {
        const result = exec('javac', '-XDrawDiagnostics', '--release', String(release), '-encoding', 'UTF-8', '-d', '.', ...files);
        assert.equal(result.status, failure ? 1 : 0, `${id}: ${failure || ''} ${result.stderr}`);
        if (!failure) return;
        const diagnostic = result.stderr.match(/compiler\.err\.[\w.-]+/)?.[0];
        assert.ok(diagnostic?.includes(failure), `${id}: ${result.stderr}`);
        return diagnostic;
      }
      const launch = (...args) => exec('java',...vm,...args);
      function verify(unit, expected) {
        const run = launch(unit);
        if (expected.startsWith('~')) {
          assert.equal(run.status, 1, id);
          const exception = expected.slice(1);
          assert.ok(run.stderr.includes('java.'+exception+':') || run.stderr.includes('java.'+exception+'\n'), id+run.stderr);
          return {exception};
        }
        assert.equal(run.status, 0, `${id}: ${run.stderr}`);
        const output = run.stdout.replaceAll('\r\n','\n');
        assert.equal(output, expected.replaceAll('\\n','\n').replaceAll('\\t','\t'), id);
        return {output};
      }
      function project(transform = (_,source) => source) {
        for (const name of projectNames) write(name, transform(name, projectFiles[name]));
        return projectNames;
      }
      rows.push({id,release,...check(test,lesson,{write,exec,compile,launch,verify,project})});
    }
    assert.ok(rows.length, 'No matching probes');
    if (report) writeFileSync(report,JSON.stringify(rows,null,2));
    console.log(`第 ${first}–${last} 章：${rows.length} 处${label}通过；其中 ${rows.filter(r=>r.diagnostic).length} 次预期编译报错，${rows.filter(r=>r.exception).length} 次预期运行异常。`);
  } finally {
    assert.equal(dirname(realpathSync(root)), realpathSync(tmpdir()));
    rmSync(root,{recursive:true, force:true});
  }
}
