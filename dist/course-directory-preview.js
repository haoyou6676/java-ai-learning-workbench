import { javaDirectory } from './course-directory-index.js';

const params = new URLSearchParams(location.hash.slice(1));
const nav = document.getElementById('lesson-nav');
const retry = document.getElementById('lesson-retry');
if (retry && !nav.dataset.ready) {
  const pending = setTimeout(() => {
    retry.previousElementSibling.textContent = '课程还在加载。';
    retry.hidden = false;
  }, 4000);
  retry.addEventListener('click', () => location.reload());
  nav.addEventListener('catalog-ready', () => clearTimeout(pending), { once: true });
}
if ((!params.get('course') || params.get('course') === 'java') && !nav.dataset.ready) {
  const search = document.getElementById('course-search');
  const toggle = document.getElementById('toggle-catalog');
  const sidebar = nav.closest('.sidebar');
  const early = new AbortController();
  const options = { signal: early.signal };
  const total = javaDirectory.reduce((sum, stage) => sum + stage.chapters.reduce((n, ch) => n + ch.lessons.length, 0), 0);
  document.getElementById('chapter-count').textContent = '共 ' + total + ' 课';

  function group(className, title) {
    const node = document.createElement('details');
    node.className = className;
    const summary = document.createElement('summary');
    summary.textContent = title;
    node.append(summary);
    return node;
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const active = new URLSearchParams(location.hash.slice(1)).get('lesson') || 'J01';
    const list = document.createDocumentFragment();
    let index = 0;
    for (const stage of javaDirectory) {
      const stageGroup = group('stage-group', stage.title);
      for (const chapter of stage.chapters) {
        const chapterGroup = group('chapter-group', chapter.number + ' · ' + chapter.title);
        for (const lesson of chapter.lessons) {
          index++;
          if (query && !(chapter.title + ' ' + lesson.title).toLowerCase().includes(query)) continue;
          const link = document.createElement('a');
          link.className = 'lesson-nav-button';
          link.href = '#lesson=' + lesson.id;
          const number = document.createElement('span');
          number.className = 'nav-num';
          number.textContent = String(index).padStart(2, '0');
          link.append(number, document.createTextNode(lesson.title));
          if (lesson.id === active || query) chapterGroup.open = stageGroup.open = true;
          if (lesson.id === active) link.setAttribute('aria-current', 'page');
          chapterGroup.append(link);
        }
        if (chapterGroup.children.length > 1) stageGroup.append(chapterGroup);
      }
      if (stageGroup.children.length > 1) list.append(stageGroup);
    }
    if (!list.childNodes.length) {
      const message = document.createElement('p');
      message.className = 'catalog-empty';
      message.textContent = '未找到匹配的课名，正在载入知识点搜索…';
      list.append(message);
    }
    nav.replaceChildren(list);
  }

  render();
  if (matchMedia('(max-width:700px)').matches) sidebar.classList.add('catalog-collapsed');
  function updateToggle() {
    const closed = sidebar.classList.contains('catalog-collapsed');
    toggle.setAttribute('aria-expanded', String(!closed));
    toggle.textContent = closed ? '章节目录 ▾' : '收起目录 ▴';
    toggle.setAttribute('aria-label', closed ? '展开课程目录，共 ' + total + ' 课' : '收起课程目录');
  }
  updateToggle();
  search.addEventListener('input', render, options);
  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('catalog-collapsed');
    toggle.dataset.touched = 'true';
    updateToggle();
  }, options);
  window.addEventListener('hashchange', render, options);
  nav.addEventListener('catalog-ready', () => early.abort(), {once:true});
}
