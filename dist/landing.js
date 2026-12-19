import { learningGoal, learningIntentKey,learningSetupKey } from './learning-intent.js';

if (typeof document === 'undefined') {
  const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  if (!html.includes('id="intent-form"') || !html.includes('id="intent-goal"')) throw new Error('Homepage learning entry is missing');
  console.log('Programming learning entry checks passed.');
} else {
  function openLegacyLesson() {
    const legacy = new URLSearchParams(location.hash.slice(1));
    if (legacy.has('lesson') || legacy.has('course')) location.replace('/learn.html' + location.hash);
  }
  openLegacyLesson();
  addEventListener('hashchange', openLegacyLesson);

  const form = document.querySelector('#intent-form');
  const goal = document.querySelector('#intent-goal');
  const error = document.querySelector('#intent-error');
  const submit = document.querySelector('#intent-submit');
  const status = document.querySelector('#intent-status');
  const prompts = [...document.querySelectorAll('[data-learning-goal]')];
  const undo = document.querySelector('#intent-undo');
  const count = document.querySelector('#intent-count');
  const shortcut = document.querySelector('#intent-shortcut');
  const menu = document.querySelector('.home-mobile-menu');
  const plainLabel = submit.firstChild.data;
  const mac = /Mac|iPad|iPhone/.test(navigator.platform);
  shortcut.textContent = (mac ? '⌘' : 'Ctrl') + ' + Enter';
  submit.setAttribute('aria-keyshortcuts', mac ? 'Meta+Enter' : 'Control+Enter');
  let submitting = false, composing = false, previous = null;

  function showError(message) {
    error.textContent = message;
    error.hidden = !message;
    if (message) {
      goal.setAttribute('aria-invalid','true');
      goal.focus();
    } else goal.removeAttribute('aria-invalid');
  }
  function refreshIntent() {
    const size = goal.value.length;
    const nearLimit = size >= goal.maxLength - 200;
    count.hidden = !nearLimit;
    count.textContent = nearLimit ? size.toLocaleString('zh-CN') + ' / 2,000' : '';
    shortcut.hidden = nearLimit || !!previous;
    undo.hidden = !previous;
    for (const button of prompts) {
      button.classList.toggle('is-selected', button.dataset.learningGoal === goal.value);
    }
  }
  function resetSubmission() {
    submitting = false;
    form.removeAttribute('aria-busy');
    submit.disabled = false;
    submit.firstChild.data = plainLabel;
    status.textContent = '';
    refreshIntent();
  }
  addEventListener('pageshow', resetSubmission);
  refreshIntent();
  for (const button of prompts) {
    button.addEventListener('click', () => {
      if (submitting) return;
      const sample = learningGoal(button.dataset.learningGoal);
      // Preserve the student's wording (including indentation and selection)
      // through several sample choices. Never save an unfinished goal remotely.
      if (goal.value && goal.value !== sample && !previous) {
        previous = {text:goal.value, start:goal.selectionStart, end:goal.selectionEnd, top:goal.scrollTop};
      }
      goal.value = sample;
      goal.scrollTop = 0;
      showError('');
      refreshIntent();
      goal.focus({preventScroll:true});
      status.textContent = '已填入' + button.textContent + '的示例，仍可修改。' + (previous ? '可点击恢复原文。' : '');
      const box = form.getBoundingClientRect();
      if (box.top < 0 || box.bottom > innerHeight) {
        form.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
    });
  }
  undo.addEventListener('click', () => {
    if (!previous || submitting) return;
    goal.value = previous.text;
    goal.focus({preventScroll:true});
    goal.setSelectionRange(previous.start, previous.end);
    goal.scrollTop = previous.top;
    previous = null;
    showError('');
    refreshIntent();
    status.textContent = '已恢复原文。';
  });
  goal.addEventListener('input', () => {
    previous = null;
    showError('');
    refreshIntent();
    status.textContent = goal.value.length === goal.maxLength ? '已到 2,000 字上限。' : '';
  });
  goal.addEventListener('invalid', event => {
    event.preventDefault();
    showError('写下想学的内容，或选一个下方的示例。');
  });
  goal.addEventListener('compositionstart', () => { composing = true; });
  goal.addEventListener('compositionend', () => { composing = false; });
  goal.addEventListener('keydown', event => {
    if (composing || event.isComposing || event.keyCode === 229 || event.defaultPrevented) return;
    if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!submitting && !event.repeat) form.requestSubmit(submit);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (submitting || !form.reportValidity()) return;
    const value = learningGoal(goal.value);
    if (!value) {
      showError(goal.value.trim() ? '目标最多 2,000 字，请精简后再试。' : '写下想学的内容，或选一个下方的示例。');
      return;
    }
    try {
      sessionStorage.setItem(learningIntentKey, value);
      sessionStorage.removeItem(learningSetupKey);
    } catch {
      showError('浏览器暂时无法保留这段内容。请先登录，再在学习空间填写。');
      return;
    }
    submitting = true;
    showError('');
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    submit.firstChild.data = '正在进入课程引导';
    status.textContent = '目标已保存，正在进入课程引导。';
    goal.blur();
    location.assign('/explore.html');
  });

  // Retain native details/summary behavior when scripts are unavailable.
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus({preventScroll:true});
  });
  document.addEventListener('click', event => {
    if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
  });
  document.addEventListener('focusin', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  matchMedia('(max-width:760px)').addEventListener('change', () => { menu.open = false; });
}
