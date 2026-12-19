import { subjects } from './ncre-syllabus.js';
import { detailedLessons } from './ncre-lessons.js';

const select = document.getElementById('ncre-subject');
const modules = document.getElementById('ncre-modules');
const progress = document.getElementById('ncre-progress');
const progressLabel = document.getElementById('ncre-progress-label');
const syllabus = document.getElementById('ncre-outline');
const related = document.getElementById('ncre-related');
const storageStatus = document.getElementById('ncre-storage');
const storageKey = 'xingkong-ncre-review-v1';
const courseNames = {
  algorithms: '算法与数据结构', sql: 'SQL', c: 'C 语言', java: 'Java',
  cpp: 'C++', mysql: 'MySQL', php: 'PHP', html: 'HTML', css: 'CSS',
  javascript: 'JavaScript', python: 'Python', 'wps-office': 'WPS 办公实操', postgresql: 'PostgreSQL 基础',
};

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

let stored = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) stored = saved;
} catch {
  storageStatus.textContent = '当前浏览器无法读取已保存的复习进度。';
}
const reviewed = new Set(stored);
for (const [code, name] of subjects) {
  const option = element('option', code === '201' ? name : name + ' · ' + code);
  option.value = code;
  select.append(option);
}

function render() {
  const [code, name, pdf, courses, units] = subjects.find(([id]) => id === select.value) || subjects[0];
  const edition = code === '69' ? '2026' : '2025';
  syllabus.href = 'https://ncre.neea.edu.cn/res/Home/' + (code === '69' ? '2512' : '2412') + '/' + pdf + '.pdf';
  syllabus.textContent = name + '大纲（' + edition + ' 年版）';
  document.getElementById('ncre-format').textContent = code === '201'
    ? '公共基础随二级科目合考，10 道单选题，共 10 分。'
    : '上机 120 分钟，满分 100 分。' + (['65', '67', '69'].includes(code) ? '单选 20 分、操作 80 分。' : '单选 40 分、操作 60 分。') + ' 操作请在对应软件中完成，考场版本以考点通知为准。';

  const updateProgress = () => {
    const done = units.filter(([title]) => reviewed.has(code + ':' + title)).length;
    progress.max = units.length;
    progress.value = done;
    progressLabel.textContent = '已复习 ' + done + ' / ' + units.length + ' 个模块';
  };
  modules.replaceChildren();
  for (const [title, notes, task, check] of units) {
    const key = code + ':' + title;
    const unit = element('details');
    unit.className = 'ncre-unit';
    const body = element('div');
    body.className = 'ncre-body';
    const points = element('ol');
    points.className = 'ncre-points';
    for (const [pointTitle, explanation, example] of detailedLessons[code][title]) {
      const point = element('li');
      point.append(element('h3', pointTitle), element('p', explanation));
      if (example) {
        const sample = element('pre');
        sample.append(element('code', example));
        point.append(sample);
      }
      points.append(point);
    }
    const outline = element('details');
    outline.className = 'ncre-answer';
    outline.append(element('summary', '复习提要'));
    for (const paragraph of notes.split('|')) outline.append(element('p', paragraph));
    const answer = element('details');
    answer.className = 'ncre-answer';
    answer.append(element('summary', '查看参考解法'), element('p', check));
    const checkbox = element('input');
    checkbox.type = 'checkbox';
    checkbox.checked = reviewed.has(key);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) reviewed.add(key);
      else reviewed.delete(key);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...reviewed]));
        storageStatus.textContent = '复习进度保存在当前浏览器。';
      } catch {
        storageStatus.textContent = '保存失败，本次进度仅在当前页面有效。';
      }
      updateProgress();
    });
    const label = element('label');
    label.className = 'ncre-done';
    label.append(checkbox, '标记已复习');
    body.append(points, element('h3', '动手练习'), element('p', task), answer, outline, label);
    unit.append(element('summary', title), body);
    modules.append(unit);
  }
  modules.firstElementChild.open = true;
  updateProgress();

  related.replaceChildren();
  if (code !== '201') {
    const common = element('a', '去复习公共基础');
    common.href = '/ncre.html?subject=201';
    related.append(common);
  }
  for (const id of courses) {
    const link = element('a', '配套课程 · ' + courseNames[id]);
    link.href = id === 'java' ? '/learn.html' : '/learn.html#course=' + id;
    related.append(link);
  }
}

const requested = new URLSearchParams(location.search).get('subject');
if (subjects.some(([code]) => code === requested)) select.value = requested;
select.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('subject', select.value);
  history.replaceState(null, '', url);
  render();
});
render();
