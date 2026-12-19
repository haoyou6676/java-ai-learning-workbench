// Java lesson navigation and offline handouts.
function element(tag, text, cls) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (cls) item.className = cls;
  return item;
}
export function studyButton(text, action) {
  const button = element('button', text, 'study-link');
  button.type = 'button';
  button.addEventListener('click', action);
  return button;
}
export function focusReading(section) {
  if (!section) return;
  section.tabIndex = -1;
  section.focus({preventScroll:true});
  section.scrollIntoView({block:'start', behavior:'instant'});
}

// Direct name matches outrank references in prose. Do not index any answer or draft.
export function knowledgeMatch(lesson, query) {
  if (!lesson.knowledgePoints || !query?.trim()) return null;
  const key = query.trim().toLowerCase();
  const has = text => text.toLowerCase().includes(key);
  const terms = lesson.knowledgePoints;
  const term = terms.find(k => k.term.toLowerCase() === key);
  if (term) return term;
  const section = index => ({ term:lesson.concepts[index].title, concept:index });
  const exact = lesson.concepts.findIndex(c => c.title.toLowerCase() === key);
  if (exact !== -1) return section(exact);
  const partial = terms.find(k => has(k.term));
  if (partial) return partial;
  const concept = lesson.concepts.findIndex(c => has(c.title));
  if (concept !== -1) return section(concept);
  const match = terms.find(k => has(k.detail));
  if (match) return match;
  const paragraph = lesson.paragraphs.findIndex(has);
  if (paragraph < 0) return null;
  // Also handle pasting an entire line, including its term and punctuation.
  const detail = terms.find(k => k.paragraph === paragraph);
  if (detail) return detail;
  const heading = lesson.concepts.find(c => c.start <= paragraph && paragraph < c.end);
  return {term:heading.title, paragraph, prose:true};
}
export function studyIndex(lesson, lessons, openLesson) {
  const details = element('details', '', 'study-index');
  details.append(element('summary', `本节索引 · ${lesson.concepts.length} 部分${lesson.studyRoute?.requires.length ? '与先修回顾' : ''}`));
  if (lesson.studyRoute?.requires.length) {
    const prior = element('div', '先修回顾：', 'study-prior');
    for (const id of lesson.studyRoute.requires) {
      const source = lessons.find(unit => unit.id === id);
      prior.append(studyButton(source.title, () => openLesson(id)));
    }
    details.append(prior);
  }
  const list = element('ol');
  lesson.concepts.forEach((point, index) => {
    const row = element('li');
    const locate = id => { details.open = false; focusReading(document.getElementById(id)); };
    row.append(studyButton(point.title, () => locate('lesson-concept-' + index)));
    for (const entry of lesson.knowledgePoints.filter(k => k.anchor === point.title)) {
      row.append(studyButton(entry.term, () => locate('lesson-term-' + entry.paragraph)));
    }
    list.append(row);
  });
  details.append(list);
  return details;
}

// The example and the change are already part of the lesson. Keep them together
// in a read-only explanation rather than adding another assignment.
export function exampleNotes(lesson) {
  const {walkthrough, variation} = lesson;
  const panel = element('details', '', 'lesson-detail study-walkthrough');
  panel.append(element('summary', lesson.exampleTrace ? '只改一处，结果会变吗？' : '逐步读例子，再看只改一处的结果'));
  if (!lesson.exampleTrace) {
    const list = element('ol');
    for (const step of walkthrough) list.append(element('li', step));
    panel.append(list);
  }
  panel.append(element('p','在原例中找到这一处：'), element('pre',variation.from,'example-code'),
    element('p','只把它换成：'), element('pre',variation.to,'example-code'),
    element('p', lesson.exampleInput ? '输入不变，新的输出：' : '改动后的输出：'),
    element('pre',variation.output.replace(/\r?\n$/,''),'target-code'), element('p',variation.explanation));
  return panel;
}

// Experiment code is data, never HTML. In a two-file lab the prose after a
// public class must not accidentally be copied into the student's source file.
function labStepParts(text) {
  const match = text.match(/^([^\n]+)\n(package [\s\S]+?\n})(?:\n([\s\S]+))?$/);
  return match ? match.slice(1) : [text];
}
export function formatJavaLab(panel, lab) {
  panel.querySelectorAll('ol > li').forEach((row,i) => {
    const [prefix,code,suffix] = labStepParts(lab.steps[i]);
    if (!code) return;
    row.replaceChildren(prefix, element('pre',code,'example-code'));
    if (suffix) row.append(suffix);
  });
  if (lab.solution) {
    const solution = element('details','','lesson-detail study-lab-solution');
    solution.append(element('summary','对照一种实现 · Main.java'), element('pre',lab.solution,'example-code'),
      element('p',lab.explain));
    panel.querySelector('.lab-check').before(solution);
  }
}

// A final line break belongs to the Markdown fence. Any additional line breaks,
// indentation or trailing spaces are part of the example and must be preserved.
function markdownBlock(source, language = 'java') {
  return '````' + language + '\n' + source.replace(/\r?\n$/, '') + '\n````';
}

// Keep questions and solutions in separate parts of the offline handout.
export function javaHandout(lesson, lessons, block = markdownBlock) {
  const {reasoning, studyRoute, chapterChallenge, publicPractice, bookLab} = lesson;
  const release = lesson.javaVersion || 17;
  const lines = ['# ' + lesson.title];
  if (lesson.reading) lines.push('## ' + lesson.reading.topic, lesson.reading.opening);
  else lines.push(lesson.objective);
  lines.push('对应版本：Java ' + release);
  const answers = ['## 参考答案与解析', '做完再对照过程，找出第一次出现差异的地方。'];
  const task = (label, item) => {
    if (!item) return;
    lines.push('### ' + label, item.question);
    answers.push('### ' + label, item.solution || item.explanation);
  };
  function quiz(title, items, links) {
    lines.push('### ' + title);
    answers.push('### ' + title + ' · 答案与解析');
    items.forEach(([topic, question, choices, correct, why, code], i) => {
      const prefix = title === '随堂自测' ? topic + ' · ' : '';
      lines.push(`${i+1}. ${prefix}${question}`);
      if (code) lines.push(block(code));
      lines.push(choices.map((choice, n) => 'ABCD'[n] + '. ' + choice).join('  \n'));
      const ref = links?.[i];
      answers.push(`${i+1}. ${'ABCD'[correct]}　${why}` + (ref ? `  \n回看：${ref[0]} · ${ref[1]}` : ''));
    });
  }
  if (studyRoute?.requires.length) lines.push('先修回顾：' + studyRoute.requires.map(id => id + ' ' + lessons.find(item => item.id === id).title).join('、'));
  lines.push('## 课程讲义');
  if (lesson.reading) {
    const {lead, columns, rows} = lesson.reading;
    // Keep adjacent cases paired, including inline generic types such as List<String>.
    const plainCell = value => value.replace(/<(?=[A-Za-z/!])/g, '&lt;');
    const escapeCell = value => value.replaceAll('|', '\\|');
    const row = cells => '| ' + cells.map(escapeCell).join(' | ') + ' |';
    const contrast = [row(columns.map(plainCell)), '| :--- | :--- |', ...rows.map(([source, result]) => row(['`' + source + '`', plainCell(result)]))];
    lines.push(lead, contrast.join('\n'));
    const other = lesson.reading.compare;
    if (other) lines.push(`> ${other.label}：${other.note}`);
  }
  lesson.concepts.forEach((c, i) => {
    if (i === lesson.reading?.core) lines.push('## 深入阅读');
    lines.push('### ' + c.title, ...lesson.paragraphs.slice(c.start, c.end));
  });
  task('换个条件', reasoning);
  quiz('随堂自测', chapterChallenge ? lesson.theoryChecks.slice(0,-2) : lesson.theoryChecks, studyRoute?.revisit.map(c => [lesson.id,c]));
  lines.push('## 代码示例', lesson.solvedExample, block(lesson.guidedSource), lesson.exampleFocus || lesson.exampleNote);
  if (lesson.exampleInput) lines.push('示例输入', block(lesson.exampleInput, 'text'));
  lines.push('预期输出', block(lesson.expectedOutput, 'text'), '### 逐步读例子');
  const steps = lesson.exampleTrace?.map(([statement, state]) => `${statement}：${state}`) || lesson.walkthrough;
  lines.push(...steps.map((step, i) => `${i+1}. ${step}`));
  const {from, to, output, explanation} = lesson.variation;
  lines.push('### 只改一处', '在原例中找到：', block(from), '只把它换成：', block(to));
  answers.push('### 只改一处 · 对照结果', block(output, 'text'), explanation);
  if (bookLab) {
    lines.push('### 教材实验 · ' + bookLab.title, bookLab.task, block(bookLab.source), bookLab.setup || '保存为 Main.java 后编译运行。', bookLab.change);
    answers.push('### 教材实验', block(bookLab.expected,'text'), bookLab.check);
  }
  lines.push('## 纠错练习');
  if (!lesson.workshop) lines.push('以下练习与参考写法只列 main 里的语句。在电脑上练习时，保留示例的类和 main 外框，替换方法体里的语句。');
  if (lesson.checks.length > 1) lines.push('下列版本任选其一，与网页上的换题对应。');
  function exercise(name, item, level) {
    lines.push(level + ' ' + name, ...item.description.split('\n'));
    if (item === lesson.writing && lesson.workshop) lines.push(item.scaffoldNote);
    if (item.stdin) lines.push('示例输入', block(item.stdin,'text'));
    if (item.starter?.trim()) lines.push(block(item.starter));
    lines.push('核对目标', block(item.target,'text'));
    if (item.answer) answers.push('### ' + name + ' · 参考写法', block(item.answer), item.explanation);
    for (const test of item.verificationCases || []) {
      answers.push('另一组输入', block(test.stdin,'text'), '对应输出', block(test.target,'text'));
    }
  }
  lesson.checks.forEach((item, i) => {
    const version = lesson.checks.length === 1 ? '' : ` · ${i+1}/${lesson.checks.length}`;
    exercise('纠错练习' + version + (item.title === item.description ? '' : ' · ' + item.title), item, '###');
  });
  exercise('独立应用', lesson.writing, '##');
  task('公开资料延伸题（站内自拟或改编）', publicPractice);
  lines.push('对照资料时：' + publicPractice.connection, '参考资料 · ' + publicPractice.title + ' ' + publicPractice.source);
  if (chapterChallenge) {
    quiz('章末练习（选做） · 2 道选择', lesson.theoryChecks.slice(-2), lesson.chapterRevisit);
  }
  const terms = new Map([...(lesson.terms || []), ...lesson.tokens]);
  if (terms.size) lines.push('## 代码和术语', ...Array.from(terms, ([name, meaning]) => `- ${name}：${meaning}`));
  lines.push('## 本地实验 · ' + lesson.lab.title,
    ...(lesson.starterUrl ? ['配套工程：下载并解压 java-task-project.zip。单文件示例与解压后的工程分开放，避免同名类重复。工程按 README 编译；下方命令适用于单文件示例。'] : []),
    '完整示例保存为 UTF-8 的 Main.java；在文件所在目录先编译，再运行。',
    block(`javac -encoding UTF-8 --release ${release} Main.java\njava Main`, 'text'),
    ...lesson.lab.steps.flatMap((step,i) => {
      const [prefix, code, suffix] = labStepParts(step);
      return [`${i+1}. ${prefix}`, code && block(code), suffix];
    }), '## 教材与参考资料',
    'Eck 第 9 版为对应主题的对读章节，具体 API、语言版本和补充练习另见相关资料。',
    ...lesson.sources.map(source => source.title + ' ' + source.url), ...answers,
    ...(lesson.lab.verify === explanation ? [] : ['### 本地实验 · 观察结果', lesson.lab.verify]),
    ...(lesson.lab.solution ? ['### 本地实验 · 参考实现', block(lesson.lab.solution), lesson.lab.explain] : []));
  // Don't let generic types or HTML-like Java examples vanish in Markdown readers.
  return lines.filter(Boolean).map(line => line.startsWith('````') || line.startsWith('| ') ? line : line.replace(/<(?=[A-Za-z/!])/g, '&lt;'));
}

// One authored counterexample, not another exercise. The web app and single-file
// notes both use this renderer; it reads no global course state or student data.
export function readingTable(reading, className, codeFragment) {
  const table = document.createElement('table');
  table.className = className;
  const head = table.createTHead().insertRow();
  const body = table.createTBody();
  for (const title of reading.columns) {
    const th = document.createElement('th');
    th.scope = 'col';
    th.className = 'sample-title';
    th.textContent = title;
    head.append(th);
  }
  for (const [left, right] of reading.rows) {
    const row = body.insertRow();
    row.insertCell().append(codeFragment(left));
    row.insertCell().textContent = right;
  }
  const {compare} = reading;
  // Long expressions work better as a code line above its result on a small screen.
  const width = s => Array.from(s).reduce((n, c) => n + (c.charCodeAt(0) > 127 ? 2 : 1), 0);
  const longest = Math.max(...[...reading.rows, ...(compare?.rows || [])].map(([left]) => width(left)));
  if (longest >= 16) table.classList.add('long-expressions');
  if (longest >= 31) table.classList.add('wide-expressions');
  if (!compare) return table;

  // Keep the same button and cells so keyboard focus and the reading position
  // survive a switch. Only the changed pieces get a small visual transition.
  const caption = table.createCaption();
  caption.className = 'compare-caption';
  const line = document.createElement('div');
  const note = document.createElement('span');
  const button = document.createElement('button');
  note.setAttribute('role', 'status');
  note.setAttribute('aria-atomic', 'true');
  button.type = 'button';
  line.append(note, button);
  caption.append(line);
  const changes = [];
  // Size a slot for both readings. Its invisible CSS measure has no text nodes,
  // so selecting, searching or copying the example sees just the current side.
  function pair(cell, original, alternative, code = false) {
    if (original === alternative) return;
    const slot = document.createElement('span');
    slot.className = 'reading-pair';
    cell.replaceChildren(slot);
    const write = changed => {
      const value = changed ? alternative : original;
      const current = code ? codeFragment(value) : document.createElement('span');
      if (!code) current.textContent = value;
      slot.dataset.other = changed ? original : alternative;
      slot.replaceChildren(current);
    };
    write(false);
    changes.push({write, cell});
  }
  pair(button, compare.label, '恢复原例');
  pair(note, compare.observe, compare.note);
  for (const [i, row] of [...table.rows].entries()) {
    const before = i ? reading.rows[i - 1] : reading.columns;
    const after = i ? compare.rows[i - 1] : compare.columns;
    for (const [j, cell] of [...row.cells].entries()) pair(cell, before[j], after[j], i > 0 && j === 0);
  }
  let changed = false;
  button.addEventListener('click', () => {
    changed = !changed;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
    for (const {cell, write} of changes) {
      write(changed);
      if (motion && cell !== button) cell.animate?.([{opacity: .6}, {opacity: 1}], {duration: 200, easing: 'ease-out'});
    }
  });
  return table;
}
