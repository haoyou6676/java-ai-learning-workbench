// Page-local navigation. The phone and desktop share the same links, questions
// and voice controls; switching layouts must not duplicate or reset a draft.
import { focusReading, studyButton, readingTable } from './java-study.js';

const $ = id => document.getElementById(id);
// Keep a single Run/Stop pair for keyboard and mouse. Move, never clone, the
// original controls; the same setup works for local exercises and Java runners.
export function javaEditor() {
  const card = document.querySelector('.code-card');
  card.classList.add('java-editor');
  const bar = card.querySelector('.editor-toolbar');
  const note = card.querySelector('.editor-footer');
  const actions = bar.lastElementChild;
  actions.append($('run-code'), $('cancel-run'));
  $('run-code').setAttribute('aria-describedby', 'editor-note');
  bar.after(note, $('reset-notice'));
  note.append($('topic-tag'));
  $('topic-tag').setAttribute('role', 'status');
  $('java-input-section').querySelector('p').hidden = true;
}

export function chapterLabel(heading, chapter, done, total) {
  const number = document.createElement('span');
  number.className = 'chapter-order';
  number.textContent = String(chapter.number).padStart(2, '0');
  const name = document.createElement('span');
  name.textContent = chapter.title;
  const count = document.createElement('span');
  count.className = done ? 'chapter-count' : 'sr-only';
  count.textContent = done + '/' + total;
  heading.append(number, name, count);
}

// Track reading position only while the outline is on screen. A single update
// handles layout shifts, long paragraphs and headings jumped over by a link.
function followReading(outline) {
  let entries = [], active, jump, frame = 0;
  function update() {
    frame = 0;
    const threshold = Math.min(innerHeight * .32, 220);
    let item = entries[0];
    for (const next of entries) {
      if (next.target.getBoundingClientRect().top > threshold) break;
      item = next;
    }
    // If the last item is short it may never cross the normal reading line.
    const root = document.documentElement;
    if (scrollY > 0 && scrollY + root.clientHeight >= root.scrollHeight - 2) item = entries.at(-1);
    // Several short sections at the end may share the same scroll position.
    if (jump && Math.abs(jump.y - scrollY) < 2) item = jump.item;
    else if (jump) jump = null;
    if (item === active) return;
    active?.button.removeAttribute('aria-current');
    active = item;
    active?.button.setAttribute('aria-current', 'location');
    const pane = outline.closest('.mentor-column');
    if (!active || !pane || pane.matches(':focus-within') || pane.scrollHeight <= pane.clientHeight) return;
    const box = pane.getBoundingClientRect();
    const link = active.button.getBoundingClientRect();
    if (link.top < box.top) pane.scrollTop -= box.top - link.top;
    else if (link.bottom > box.bottom) pane.scrollTop += link.bottom - box.bottom;
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const resize = new ResizeObserver(schedule);
  function stop() {
    window.removeEventListener('scroll', schedule);
    resize.disconnect();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    active = undefined;
    jump = null;
    entries = [];
    outline.querySelector('ol').replaceChildren();
    outline.hidden = true;
  }
  function show(lesson, step) {
    stop();
    if (!lesson?.knowledgePoints) return;
    const list = outline.querySelector('ol');
    function link(title, target) {
      if (!target) return;
      const row = document.createElement('li');
      if (step === 'learn' && entries.length === lesson.reading?.core) {
        row.append(node('div', '深入阅读', 'outline-section'));
      }
      const button = studyButton(title, () => {
        if (target.tagName === 'DETAILS') target.open = true;
        if (target === $('code-editor')) {
          target.focus({preventScroll:true});
          document.querySelector('.code-card').scrollIntoView({block:'start', behavior:'instant'});
        } else focusReading(target);
        jump = {item: entries.find(entry => entry.button === button), y:scrollY};
        schedule();
      });
      entries.push({button, target});
      row.append(button);
      list.append(row);
    }
    const content = $('lesson-content');
    const heading = $('outline-heading');
    if (step === 'learn') {
      heading.textContent = '本课提纲';
      lesson.concepts.forEach(({title}, i) => link(title, $('lesson-concept-' + i)));
      link('随堂自测', content.querySelector('.theory-checks'));
    } else {
      heading.textContent = step === 'practice' ? '示例导读' : '练习导航';
      link(step === 'practice' ? '示例程序' : '练习要求', $('content-title'));
      for (const part of content.children) {
        if (part.matches('.target-label')) link(part.textContent, part);
        if (part.matches('.study-walkthrough')) link(lesson.exampleTrace ? '对照变化' : '逐步讲解与对照', part);
        else if (part.matches('details')) {
          const name = part.querySelector('summary')?.textContent || '';
          if (name.startsWith('教材实验')) link('教材实验', part);
          else if (name.startsWith('先预测输出')) link('逐行跟踪', part);
          else if (part.matches('.study-public')) link('拓展练习', part);
          else if (part.matches('.theory-checks')) link('章末练习', part);
        }
        if (part.matches('.quiz-box')) link('示例自测', part);
      }
      if (step !== 'practice') link('编辑代码', $('code-editor'));
      link('运行结果', $('output-title'));
      link('本地实验', $('lab-done')?.closest('details'));
    }
    outline.hidden = !list.children.length;
    if (outline.hidden) return;
    window.addEventListener('scroll', schedule, {passive:true});
    resize.observe(document.querySelector('.main-column'));
    resize.observe($('lesson-content'));
    update();
  }
  return {show, stop};
}

export function lessonRail(stopVoice) {
  const wide = matchMedia('(min-width: 981px)');
  const rail = document.querySelector('.mentor-column');
  const links = $('reading-links'), files = links.querySelector('.course-files');
  const toggle = $('toggle-mentor'), box = $('mentor-content'), sheet = $('coach-sheet');
  const tracker = followReading($('lesson-outline'));
  let current, index, currentStep, collapsed;
  const sideBySide = () => wide.matches && !document.body.classList.contains('focus-reading');
  try {
    const saved = localStorage.getItem('xingkong-mentor-collapsed-v1');
    if (saved === 'true' || saved === 'false') collapsed = saved === 'true';
  } catch { /* New readers start with a table of contents. */ }

  function draw(open) {
    const docked = sideBySide();
    if (!open) stopVoice();
    if (sheet.open && (docked || !open)) sheet.close();
    const parent = open && !docked ? sheet : $('rail-pane');
    if (parent !== box.parentElement) parent.append(box);
    box.hidden = !open;
    if (open && !docked && !sheet.open) sheet.showModal();
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '收起星伴答疑' : '打开星伴答疑');
    if (docked) rail.scrollTop = 0;
    if (docked && !open) tracker.show(current, currentStep);
    else tracker.stop();
    if (open) $('coach-messages').scrollTop = $('coach-messages').scrollHeight;
  }
  function layout(resizing = false) {
    const field = box.contains(document.activeElement) && document.activeElement;
    const keepQuestion = resizing && !box.hidden && (sheet.open || field);
    const docked = sideBySide();
    if (!docked && (index || document.body.classList.contains('focus-reading'))) {
      if (index) index.querySelector('summary').textContent = '本课索引' + (current.studyRoute?.requires.length ? '与先修' : '');
      const sample = $('lesson-content').querySelector('.reading-sample');
      if (sample) sample.after(links);
      else $('content-title').before(links);
    } else {
      if (index) index.querySelector('summary').textContent = '术语索引' + (current.studyRoute?.requires.length ? '与先修' : '');
      rail.append(links);
    }
    draw(!!keepQuestion || (docked && !(collapsed ?? !!current?.knowledgePoints)));
    if (field && keepQuestion) field.focus({preventScroll:true});
  }
  function reset() {
    index?.remove();
    index = null;
    files.open = false;
    tracker.stop();
    rail.append(links);
  }
  function show(lesson, step) {
    current = lesson;
    currentStep = step;
    index = step === 'learn' ? $('lesson-content').querySelector('.study-index') : null;
    if (index) links.prepend(index);
    layout();
    positionLesson();
  }
  function change(open) {
    if (sideBySide()) {
      collapsed = !open;
      try { localStorage.setItem('xingkong-mentor-collapsed-v1', String(collapsed)); } catch { /* In memory only. */ }
    }
    draw(open);
    if (open) $('close-coach').focus({preventScroll:true});
    else toggle.focus({preventScroll:true});
  }
  toggle.addEventListener('click', () => change(box.hidden));
  $('close-coach').addEventListener('click', () => change(false));
  sheet.addEventListener('cancel', event => { event.preventDefault(); change(false); });
  box.addEventListener('keydown', event => {
    if (!event.defaultPrevented && !event.isComposing && event.key === 'Escape') {
      event.preventDefault();
      change(false);
    }
  });
  wide.addEventListener('change', () => layout(true));
  // Keep the active chapter visible during deep links and next/previous jumps.
  function positionLesson() {
    const nav = $('lesson-nav');
    const selected = nav.querySelector('[aria-current="page"]');
    if (!selected?.getClientRects().length || $('course-search').value) return;
    const outside = nav.getBoundingClientRect();
    const inside = selected.getBoundingClientRect();
    if (inside.top < outside.top || inside.bottom > outside.bottom) {
      nav.scrollTop += inside.top - outside.top - Math.min(outside.height / 3, 140);
    }
  }
  $('toggle-catalog').addEventListener('click', () => requestAnimationFrame(positionLesson));
  function openQuestion() {
    // A contextual question should not change the saved sidebar preference.
    if (box.hidden) draw(true);
    const field = $('coach-question');
    field.focus({preventScroll:true});
    field.form.scrollIntoView({block:'nearest', behavior:'instant'});
  }
  return {reset, show, layout, openQuestion};
}

function node(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}

// Code fragments are text, never markup. Give Java literals one quiet accent.
function fragment(text) {
  const code = node('code');
  for (const part of text.split(/("(?:[^"\\]|\\.)*")/g)) {
    code.append(part.startsWith('"') && part.endsWith('"') ? node('span', part) : part);
  }
  return code;
}

// The first lesson is an output stream (two writes can produce one line).
// Re-evaluate both lines in the local statement runner, without editing a task,
// sending code, calling save() or marking any learning step as passed.
function compareLines({rows, columns}, run) {
  const root = node('figure', '', 'reading-sample print-sample');
  const source = node('div'), result = node('div');
  const statements = node('pre'), output = node('pre');
  const switcher = node('button');
  switcher.type = 'button';
  output.setAttribute('aria-live', 'polite');
  output.setAttribute('aria-atomic', 'true');
  source.append(node('div', columns[0], 'sample-title'), statements);
  result.append(node('div', columns[1], 'sample-title'), output);
  const caption = node('figcaption');
  const explanation = node('span');
  caption.append(explanation, switcher);
  root.append(source, result, caption);
  let joined = false;
  function render() {
    const lines = rows.map(([code]) => code);
    if (joined) lines[0] = lines[0].replace('println(', 'print(');
    const result = run(lines.join('\n'));
    statements.replaceChildren(fragment(lines.join('\n')));
    output.textContent = result.ok ? result.output.replace(/\n$/, '') : '这段写法暂时无法演示。';
    explanation.textContent = joined ? 'print 写完不换行。' : 'println 写完后换行。';
    switcher.textContent = joined ? '恢复 println' : '首行换成 print';
  }
  switcher.addEventListener('click', () => { joined = !joined; render(); });
  render();
  return root;
}

// Python's short examples read as sentences, not as a two-column glossary.
function pairedExample({rows, compare}) {
  const root = node('div', '', 'reading-sample python-sample');
  const lines = rows.map(() => node('p'));
  root.append(...lines);
  function show(pairs) {
    pairs.forEach(([phrase, explanation], i) => {
      const label = /^\p{Script=Han}/u.test(phrase) ? node('span', phrase, 'example-phrase') : node('code', phrase);
      lines[i].replaceChildren(label, '：', explanation);
    });
  }
  show(rows);
  if (compare) {
    const caption = node('div', '', 'compare-caption');
    const controls = node('div');
    const message = node('span', compare.observe);
    message.setAttribute('role', 'status');
    const toggle = node('button', compare.label);
    toggle.type = 'button';
    let changed = false;
    toggle.addEventListener('click', () => {
      changed = !changed;
      show(changed ? compare.rows : rows);
      message.textContent = changed ? compare.note : compare.observe;
      toggle.textContent = changed ? '恢复原例' : compare.label;
    });
    controls.append(message, toggle);
    caption.append(controls);
    root.append(caption);
  }
  return root;
}

export function readingPreview(lesson, run) {
  if (lesson.id === 'J01') return compareLines(lesson.reading, run);
  if (lesson.python || lesson.reading?.layout === 'pairs') return pairedExample(lesson.reading);
  return readingTable(lesson.reading, 'reading-sample', fragment);
}
