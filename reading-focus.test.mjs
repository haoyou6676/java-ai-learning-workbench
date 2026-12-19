import assert from 'node:assert/strict';
import { lessons as java } from './dist/curriculum.js';
import { pythonLessons } from './dist/python-study.js';
import { programmingCourses } from './dist/programming-courses.js';
import { readingFocus } from './dist/reading-focus.js';

// A handout revision must not silently drop its highlights or move them to another section.
const python = pythonLessons(programmingCourses.find(course => course.id === 'python'));
const lessons = [...java, ...python];
assert.deepEqual(Object.keys(readingFocus).sort(), lessons.map(lesson => lesson.id).sort());
for (const { id, reading, concepts, paragraphs, knowledgePoints } of lessons) {
  const rules = readingFocus[id];
  const split = concepts[reading.core].start;
  assert(rules.length === 1 || rules.length === 2, id);
  for (const [i, rule] of rules.entries()) {
    const index = paragraphs.findIndex(p => p.includes(rule));
    const term = knowledgePoints?.find(k => k.paragraph === index);
    assert(index >= 0 && (i === 0 ? index < split : index >= split), id + ': misplaced or missing rule: ' + rule);
    assert(!term || term.detail.includes(rule), id + ': highlights a label');
    assert(rule.length >= 8 && rule.length <= 42 && /[一-龥]/.test(rule), id + ': expected a short explanation');
  }
}
console.log(`Reading highlights verified for ${java.length} Java and ${python.length} Python lessons.`);
