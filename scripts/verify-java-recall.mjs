// node scripts/verify-java-recall.mjs <JDK bin> [lesson IDs...]
// Compile snippets in isolated nested classes, in one javac invocation per release.
// The expected value comes from the question author, never from the JVM result.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { lessons } from '../dist/curriculum.js';
import { projectFiles } from '../dist/java-project-files.js';
import { recallCases } from './java-recall-cases.mjs';

const [bin, ...requested] = process.argv.slice(2);
assert.ok(bin, 'Pass the bin directory of a JDK supporting --release 17 and 21.');
const ids = requested.length ? requested : lessons.map(l => l.id);
const byRelease = new Map();
for (const id of ids) {
  const lesson = lessons.find(l => l.id === id);
  assert.ok(lesson && recallCases[id], `Missing recall case: ${id}`);
  const release = lesson.javaVersion || 17;
  if (!byRelease.has(release)) byRelease.set(release, []);
  byRelease.get(release).push(id);
}
const root = mkdtempSync(join(tmpdir(), 'java-recall-'));
function run(command, args) {
  const program = join(resolve(bin), command + (process.platform === 'win32' ? '.exe' : ''));
  const result = spawnSync(program, args, {cwd:root, encoding:'utf8', timeout:30000, windowsHide:true});
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${command}\n${result.stderr}`);
  return result.stdout;
}
try {
  for (const [release, keys] of byRelease) {
    const source = `import java.util.*;
import java.util.concurrent.*;
import java.util.stream.*;
import java.util.function.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.math.*;
import java.time.*;
import java.time.format.*;
import java.util.regex.*;
import java.lang.annotation.*;
import java.lang.reflect.*;
public class Recall {
  static StringJoiner line;
  static void show(Object... fields) { for (Object f: fields) line.add(String.valueOf(f)); }
  ${keys.map((id, i) => `// ${id}
  static class Exercise${i} {
    ${recallCases[id].members || ''}
    static void run() throws Exception {
      ${recallCases[id].body}
    }
  }`).join('\n')}
  public static void main(String[] args) throws Exception {
    ${keys.map((id,i) => `line = new StringJoiner(" "); Exercise${i}.run(); System.out.println("${id}: " + line);`).join('\n    ')}
  }
}`;
    writeFileSync(join(root,'Recall.java'),source,'utf8');
    const files = keys.some(id => id.startsWith('J25-'))
      ? Object.keys(projectFiles).filter(name => name.endsWith('.java')) : [];
    for (const name of files) writeFileSync(join(root,name),projectFiles[name],'utf8');
    run('javac', ['-encoding','UTF-8','--release',String(release),'Recall.java',...files]);
    const lines = run('java', ['-Djava.io.tmpdir='+root,'-Dfile.encoding=UTF-8','-Dstdout.encoding=UTF-8','-Dstderr.encoding=UTF-8','Recall']).trimEnd().split(/\r?\n/);
    assert.equal(lines.length, keys.length, 'each exercise produces exactly one trace');
    keys.forEach((id, i) => {
      assert.equal(lines[i], id + ': ' + recallCases[id].expected, `${id}: ${lines[i]} / expected ${recallCases[id].expected}`);
      console.log(`Java ${release} ${lines[i]}`);
    });
  }
  console.log(`${ids.length} independent Java recall traces passed.`);
} finally {
  assert.equal(dirname(root),resolve(tmpdir()));
  rmSync(root,{recursive:true,force:true});
}
