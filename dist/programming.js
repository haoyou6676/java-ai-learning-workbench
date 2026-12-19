import { cards as all, javaHeadings } from './academy-index.js';
import { savedCourseSummary } from './course-progress.js';
const host = document.getElementById('programming-courses');
const categoryOf = item => item.category || (['javascript','typescript'].includes(item.id)?'前端开发':item.id==='sql'?'数据库':'编程语言');
const categoryFilter = document.getElementById('course-category');
const linkedCategory = new URLSearchParams(location.search).get('category');
if ([...categoryFilter.options].some(option => option.value === linkedCategory)) categoryFilter.value = linkedCategory;
const purposes={java:'面向对象 · 软件开发',python:'自动化 · 数据与 AI 基础',c:'程序基础 · 内存与底层',javascript:'网页交互 · 应用开发',sql:'数据查询 · 数据库',typescript:'类型安全 · 前端工程',go:'后端服务 · 云原生基础',cpp:'算法 · 性能与资源管理',csharp:'应用开发 · 游戏编程基础',rust:'所有权 · 安全与数据处理'};
// Card numbers belong to the complete index, not the filtered position.
const textKey = text => text.normalize('NFKC').toLowerCase().replace(/\s/g, '');
const byId = new Map(all.map((item, index) => [item.id, { item, number:index + 1 }]));
const field = document.getElementById('course-query');
const rail = document.getElementById('course-categories');
const count = document.getElementById('course-count');
const direct = document.getElementById('term-results');
const titles = new Map(all.map(item => [item.id, textKey([
  item.id, item.name, categoryOf(item), item.description, purposes[item.id], ...item.lessons.map(lesson => lesson.title)
].join(' '))]));
const javaItems = byId.get('java').item.lessons;
const anchors = javaHeadings.flatMap(({ id, terms, sections }, index) => {
  const lesson = javaItems[index];
  const make = (kind, name) => ({ id, kind, name, key:textKey(name), lesson:lesson.title, number:index + 1 });
  return [make('lesson', lesson.title), ...terms.map(t => make('term', t)), ...sections.map(t => make('section', t))];
});
function element(type, className, text) {
  const el = document.createElement(type);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}
function modeFor(item) {
  if (item.practiceMode === 'worksheet') return '案例推演 · 实践自查';
  if (item.practiceMode === 'software') return '软件实操';
  if (item.practiceMode === 'prompt') return '提示词与作品自查';
  if (item.runtime === 'browser') return '隔离预览 · 实验自查';
  if (item.runtime === 'local') return (item.level || '核心入门') + ' · 本地实验';
  return '在线运行';
}
function card(item) {
  const row = element('a', 'academy-subject');
  row.href = '/learn.html' + (item.id === 'java' ? '' : '#course=' + item.id);
  const meta = element('div', 'academy-subject-meta');
  meta.append(element('span','shelf-mark',String(byId.get(item.id).number).padStart(2, '0')),
    element('span', '', categoryOf(item)), element('span', '', `${item.chapterCount} 章 · ${item.lessons.length} 课`));
  const title = element('h3', item.name.length > 15 ? 'long-title' : '', item.name);
  const note = element('div', 'shelf-note');
  note.append(element('small','academy-subject-mode',modeFor(item)), element('span','academy-subject-next'));
  row.append(meta, title, element('p','',purposes[item.id] || item.description), note);
  return row;
}
const rows = new Map(all.map(item => [item.id, card(item)]));
function refreshProgress() {
  for (const [id, row] of rows) {
    const { item } = byId.get(id), status = savedCourseSummary(item);
    row.querySelector('.academy-subject-next').textContent = status?.resume ? `继续学习 · ${status.done}/${item.lessons.length}` : '进入课程';
  }
}
const pager = document.getElementById('catalog-pages');
const pageSize = 12;
const initialPage = new URLSearchParams(location.search).get('page');
let currentPage = initialPage === 'all' ? 0 : Math.max(1, Number.parseInt(initialPage,10) || 1);
function syncPage() {
  // Respect the student's back button, without sending search strings to the server.
  const url = new URL(location.href);
  const category = categoryFilter.value;
  if (category) url.searchParams.set('category',category); else url.searchParams.delete('category');
  if (!field.value.trim() && currentPage !== 1) url.searchParams.set('page',currentPage || 'all');
  else url.searchParams.delete('page');
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}
function changePage(number) {
  currentPage = number;
  render();
  const heading = document.getElementById('course-list-title');
  heading.focus({preventScroll:true});
  document.querySelector('.catalog-body').scrollIntoView({block:'start',behavior:'instant'});
}
function pageOf(found) {
  const pages = Math.ceil(found.length / pageSize);
  if (pages < 2) currentPage = 1;
  else currentPage = Math.min(currentPage, pages);
  syncPage();
  pager.hidden = pages < 2;
  pager.replaceChildren();
  if (pager.hidden) return found;
  const start = currentPage ? pageSize * (currentPage - 1) : 0;
  const end = currentPage ? Math.min(start + pageSize,found.length) : found.length;
  const controls = element('div','page-choices');
  const append = (name, number, disabled, numbered = false) => {
    const button = element('button', numbered ? 'page-number' : '', name);
    button.type = 'button';
    button.disabled = disabled;
    button.setAttribute('aria-controls',host.id);
    if (numbered) {
      button.setAttribute('aria-label', '第 ' + number + ' 页');
      if (number === currentPage) button.setAttribute('aria-current','page');
    }
    button.addEventListener('click', () => changePage(number));
    controls.append(button);
  };
  pager.append(element('span','page-total', `${start + 1}–${end} / ${found.length} 门`),controls);
  if (currentPage) {
    append('上一页', currentPage - 1, currentPage <= 1);
    for (let n = 1; n <= pages; n++) append(n, n, false, true);
    const select = element('select', 'page-jump');
    select.setAttribute('aria-label','跳到指定页');
    for (let n = 1; n <= pages; n++) select.add(new Option(`${n} / ${pages}`, n, false, n === currentPage));
    select.addEventListener('change', () => changePage(Number(select.value)));
    controls.append(select);
    append('下一页', currentPage + 1, currentPage >= pages);
  }
  const toggle = element('button', 'page-all', currentPage ? '查看全部' : '恢复分页');
  toggle.type = 'button';
  toggle.addEventListener('click', () => changePage(currentPage ? 0 : 1));
  pager.append(toggle);
  return found.slice(start, end);
}
function selectCategory(value) {
  categoryFilter.value = value;
  currentPage = 1;
  render();
  const start = document.querySelector('.academy-layout');
  if (start.getBoundingClientRect().top < 0) start.scrollIntoView({ block:'start', behavior:'instant' });
}
for (const option of categoryFilter.options) {
  const button = element('button', '', option.textContent);
  button.type = 'button';
  button.dataset.category = option.value;
  button.setAttribute('aria-controls', host.id);
  button.append(element('span', '', all.filter(c => !option.value || categoryOf(c) === option.value).length));
  button.addEventListener('click', () => selectCategory(option.value));
  rail.append(button);
}
function renderDirect(matches) {
  direct.hidden = !matches.length;
  direct.replaceChildren();
  if (!matches.length) return;
  direct.append(element('h3', '', 'Java 讲义直达'));
  for (const match of matches.slice(0, 3)) {
    const target = new URLSearchParams({ lesson:match.id, step:'learn' });
    if (match.kind !== 'lesson') target.set(match.kind, match.name);
    const link = element('a');
    link.href = '/learn.html#' + target;
    link.append(element('strong', '', match.name), element('span', '', '第 ' + match.number + ' 课' + (match.kind === 'lesson' ? '' : ' · ' + match.lesson)));
    direct.append(link);
  }
}
// Title, section and term matches are immediate. The rest of the original
// full-text search is lazy. A late import always re-reads the current input.
let full = null, pending = false, degraded = false, timer = 0;
async function loadFullText() {
  if (full || pending || !field.value.trim()) return;
  pending = true;
  try {
    const [javaCourse, { programmingCourses }] = await Promise.all([import('./curriculum.js'), import('./programming-courses.js')]);
    full = new Map([{id:'java', lessons:javaCourse.lessons}, ...programmingCourses].map(item => [item.id,
      textKey(item.lessons.flatMap(lesson => [lesson.objective, ...(lesson.tokens || []).flat(), ...(lesson.paragraphs || [])]).join(' '))
    ]));
  } catch { degraded = true; }
  pending = false;
  if (field.value.trim()) render();
}
function rank(name, query) { return name === query ? 0 : name.startsWith(query) ? 1 : name.includes(query) ? 2 : 3; }
function render() {
  document.getElementById('clear-query').hidden = !field.value;
  const query = textKey(field.value), category = categoryFilter.value;
  const showJava = !category || category === categoryOf(byId.get('java').item);
  const matches = !query || !showJava ? [] : anchors.filter(a => a.key.includes(query)).sort((a,b) => rank(a.key,query) - rank(b.key,query));
  const found = all.filter(item => (!category || categoryOf(item) === category) && (
    titles.get(item.id).includes(query) || (item.id === 'java' && matches.length) || full?.get(item.id)?.includes(query)
  ));
  if (query) found.sort((a,b) => rank(textKey(a.name),query) - rank(textKey(b.name),query));
  for (const button of rail.children) button.setAttribute('aria-pressed', String(button.dataset.category === category));
  document.getElementById('course-list-title').textContent = category || '全部方向';
  const loading = Boolean(query && !full && !degraded);
  count.textContent = `${found.length} 门课程` + (loading ? ' · 正在查正文' : query && degraded ? ' · 正文未加载，仅查目录' : '');
  document.getElementById('course-empty').hidden = found.length > 0 || loading;
  const active = host.contains(document.activeElement) || direct.contains(document.activeElement) ? document.activeElement.href : null;
  renderDirect(matches);
  host.replaceChildren(...pageOf(found).map(item => rows.get(item.id)));
  if (active) [...direct.querySelectorAll('a'), ...host.children].find(node => node.href === active)?.focus({preventScroll:true});
  clearTimeout(timer);
  if (loading && !pending) timer = setTimeout(loadFullText, 230);
}
field.addEventListener('input', () => { currentPage = 1; render(); });
document.getElementById('clear-query').addEventListener('click', () => {
  field.value = '';
  currentPage = 1;
  render();
  field.focus({preventScroll:true});
});
field.addEventListener('keydown', event => {
  if (event.isComposing || event.defaultPrevented || event.keyCode === 229 || event.repeat ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !field.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    field.value = '';
    currentPage = 1;
    render();
    return;
  }
  if (event.key !== 'ArrowDown' && event.key !== 'Enter') return;
  const query = textKey(field.value);
  if (!query) return;
  const heading = direct.querySelector('a'), first = host.querySelector('a');
  const exactCourse = first && textKey(first.querySelector('h3').textContent) === query;
  const exactHeading = heading && textKey(heading.querySelector('strong').textContent) === query;
  const hit = exactCourse ? first : heading || first;
  if (!hit) return;
  event.preventDefault();
  if (event.key === 'Enter' && (exactCourse || exactHeading)) hit.click();
  else hit.focus();
});
categoryFilter.addEventListener('change', () => selectCategory(categoryFilter.value));
document.getElementById('clear-course-search').addEventListener('click', () => {
  field.value = '';
  selectCategory('');
  field.focus();
});
addEventListener('pageshow', () => { refreshProgress(); render(); });
addEventListener('storage', refreshProgress);
refreshProgress();
render();
