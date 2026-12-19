// Run with: node scripts/verify-java-readings.mjs <JDK bin> [result.json] [first chapter] [last chapter]
// Only the literal, reviewed Java snippets in java-reading-cases.mjs are compiled. No student input.
import assert from 'node:assert/strict';
import { lessons } from '../dist/curriculum.js';
import { imports, runProbes } from './java-probe-tools.mjs';
import { readingCases } from './java-reading-cases.mjs';

assert.deepEqual(readingCases.map(t => t.id), lessons.map(l => l.id), 'One pair of reading probes per lesson in course order');
const libraries = `${imports}
import java.nio.*; import java.util.concurrent.locks.*; import java.lang.annotation.*;
import java.lang.reflect.Method; import java.lang.reflect.Field; import java.util.zip.*;`;

// A fresh process per side keeps counters, system properties and class state isolated.
// show() separates successive observations without adding a line break to a print exercise.
const observer = `
  private static boolean firstValue = true;
  static void show(Object... values) {
    for (Object value : values) {
      if (!firstValue) System.out.print("/");
      System.out.print(value);
      firstValue = false;
    }
  }`;
function unit(name, statements) {
  return `class ${name} extends Sample {
    public static void main(String[] args) throws Exception {
      ${statements}
    }
  }`;
}

runProbes('开篇示例与换条件对照', readingCases, (test, lesson, { write, project, compile, verify }) => {
  const { id, anchor, question, members = '', preview, change, alternative, fixtures = {}, reject = [], scope } = test;
  assert.equal(lesson.reading.rows[0][0], anchor, `${id}: check the revised example`);
  assert.equal(lesson.reasoning.question, question, `${id}: check the revised condition`);
  assert.equal(!!alternative, !!lesson.reading.compare, `${id}: the interactive variant needs an independent probe`);
  const sources = ['Example.java'];
  if (id.startsWith('J25-')) sources.push(...project());
  for (const [file, code] of Object.entries(fixtures)) {
    assert.match(file, /^\w+\.java$/);
    write(file, code);
    sources.push(file);
  }
  write('Example.java', [libraries, `class Sample {${observer}\n${members}\n}`,
    unit('Preview', preview.code), unit('Changed', change.code),
    alternative ? unit('Alternative', alternative.code) : ''].join('\n'));
  compile(sources);
  const control = verify('Preview', preview.expect);
  const result = verify('Changed', change.expect);
  const alt = alternative ? {alternative: verify('Alternative', alternative.expect).output} : {};
  const errors = reject.map(({code, expect}, i) => {
    const name = `Rejected${i}`;
    write(name + '.java', `${libraries}\n${unit(name,code)}`);
    return compile([name + '.java'], expect);
  });
  return {control: control.output, ...alt, ...result, ...(errors.length ? {diagnostic: errors.join(' / ')} : {}), scope};
});
