// The current step stays a native button. Moving the rule never blocks navigation.
const $ = id => document.getElementById(id);
const rule = document.createElement('span');
rule.className = 'step-marker';
rule.setAttribute('aria-hidden', 'true');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let onLesson;
export function moveRule(lessonId) {
  const active = document.querySelector('.stepper .step.active');
  const slide = onLesson === lessonId && rule.isConnected && !reduceMotion.matches;
  onLesson = lessonId;
  if (!active || rule.parentElement === active) return;
  const start = slide ? rule.getBoundingClientRect() : null;
  rule.getAnimations?.().forEach(a => a.cancel());
  active.prepend(rule);
  if (!start?.width || !rule.animate) return;
  const end = rule.getBoundingClientRect();
  if (!end.width || Math.abs(start.top - end.top) > 3) return;
  rule.animate([
    {transform:`translateX(${start.left - end.left}px) scaleX(${start.width / end.width})`},
    {transform:'none'}
  ], { duration:260, easing:'cubic-bezier(.16,1,.3,1)' });
}
reduceMotion.addEventListener('change', () => rule.getAnimations?.().forEach(a => a.cancel()));

function typing(event) {
  return event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.shiftKey || event.ctrlKey || event.metaKey;
}
export function studyKeys(selectStep) {
  const steps = [...document.querySelectorAll('.stepper [data-step]')];
  steps.forEach((button, i) => {
    button.addEventListener('click', event => {
      if (button.getAttribute('aria-current') === 'step') return;
      selectStep(button.dataset.step);
      if (!event.detail) button.focus({preventScroll:true});
    });
    button.addEventListener('keydown', event => {
      if (typing(event)) return;
      const index = { ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:steps.length-1 }[event.key];
      if (index == null) return;
      event.preventDefault();
      steps[(index + steps.length) % steps.length].focus();
    });
  });
  const mac = /Mac|iPad|iPhone/.test(navigator.platform);
  $('run-code').querySelector('kbd').textContent = (mac ? '⌘' : 'Ctrl') + ' ↵';
  $('run-code').setAttribute('aria-keyshortcuts', (mac ? 'Meta' : 'Control') + '+Enter');
  const search = $('course-search'), nav = $('lesson-nav');
  const hits = () => [...nav.querySelectorAll('button[data-lesson-index]')].filter(b => b.getClientRects().length);
  const clear = () => {
    search.value = '';
    search.dispatchEvent(new Event('input', {bubbles:true}));
    search.focus({preventScroll:true});
  };
  search.addEventListener('keydown', event => {
    if (typing(event) || !search.value || !['Escape','ArrowDown','Enter'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Escape') return clear();
    if (!search.value.trim() || event.repeat) return;
    const found = hits();
    if (event.key === 'Enter' && found.length === 1) found[0].click();
    else found[0]?.focus();
  });
  nav.addEventListener('keydown', event => {
    if (typing(event) || !search.value.trim() || !event.target.matches('[data-lesson-index]')) return;
    if (!['ArrowUp', 'ArrowDown', 'Escape'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Escape') return clear();
    const found = hits(), next = found.indexOf(event.target) + (event.key === 'ArrowDown' ? 1 : -1);
    (next < 0 ? search : found[next])?.focus();
  });
}

export function runBusy(busy) {
  for (const [action, stop] of [['run-code','cancel-run'],['example-run','example-stop']]) {
    const button = $(action), cancel = $(stop);
    if (!button || !cancel) continue;
    const focused = document.activeElement === (busy ? button : cancel);
    cancel.classList.toggle('hidden', !busy);
    if (action === 'example-run') {
      if (busy) button.dataset.idleLabel = button.textContent;
      button.textContent = busy ? '正在运行' : button.dataset.idleLabel || button.textContent;
    }
    button.disabled = busy;
    button.setAttribute('aria-busy', String(busy));
    if (focused) (busy ? cancel : button).focus({preventScroll:true});
  }
}

// Copy the runnable demonstration, never the learner's assessment or a solution.
export function exampleCopy(source, filename = 'Main.java') {
  const actions = $('example-run').parentElement;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'copy-example';
  button.className = 'secondary';
  button.innerHTML = '<svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M4 16V6a3 3 0 0 1 3-3h9"/></svg><span>复制完整代码</span>';
  const message = document.createElement('span');
  message.className = 'sr-only';
  message.setAttribute('role','status');
  actions.append(button, message);
  const label = button.lastElementChild;
  let manual, timer;
  button.addEventListener('click', async () => {
    if (button.getAttribute('aria-busy') === 'true') return;
    button.setAttribute('aria-busy','true');
    clearTimeout(timer);
    message.textContent = '';
    try {
      await navigator.clipboard.writeText(source);
      if (!button.isConnected) return;
      manual?.remove();
      manual = null;
      message.textContent = '已复制完整的 ' + filename + '。';
      label.textContent = '已复制';
      button.classList.add('copied');
      timer = setTimeout(() => {
        label.textContent = '复制完整代码';
        button.classList.remove('copied');
      }, 1800);
    } catch {
      if (!button.isConnected) return;
      label.textContent = '复制完整代码';
      button.classList.remove('copied');
      if (!manual) {
        manual = document.createElement('div');
        manual.className = 'manual-copy';
        manual.innerHTML = '<label for="copy-source">浏览器没有允许自动复制。可以按复制快捷键，或长按下方代码复制。</label><textarea rows="5" spellcheck="false" readonly id="copy-source"></textarea><button type="button" class="study-link">收起代码</button>';
        manual.querySelector('button').addEventListener('click', () => {
          manual.remove(); manual = null; button.focus();
        });
        manual.querySelector('textarea').value = source;
        actions.after(manual);
      }
      const field = manual.querySelector('textarea');
      field.focus();
      field.select();
    } finally { button.removeAttribute('aria-busy'); }
  });
}
