// Only the active lesson can supply a quote. Never read the search field,
// a chat draft or the browser's selection in another part of the page.
const source = '#lesson-title, .lesson-card, #workshop-template, #output-area';
const excluded = 'button, input, textarea, select, [contenteditable], #reading-links, .output-empty';
const $ = id => document.getElementById(id);
const element = node => node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;

function currentSelection() {
  const editor = $('code-editor');
  if (document.activeElement === editor && editor.selectionStart !== editor.selectionEnd) {
    const text = editor.value.slice(editor.selectionStart, editor.selectionEnd).trim();
    return text && {text, rects: editor.getClientRects()};
  }
  const selection = document.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount !== 1) return;
  const range = selection.getRangeAt(0);
  const root = element(range.commonAncestorContainer)?.closest(source);
  if (!root || element(range.startContainer)?.closest(excluded) || element(range.endContainer)?.closest(excluded)) return;
  const text = selection.toString().trim();
  return text && {text, rects: range.getClientRects()};
}

function selectionButton(onAsk) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'selection-ask';
  button.hidden = true;
  button.title = '用选中的内容提问 (Alt+Q)';
  button.setAttribute('aria-keyshortcuts', 'Alt+Q');
  button.setAttribute('aria-controls', 'mentor-content');
  button.append($('toggle-mentor').querySelector('svg').cloneNode(true), '问星伴');
  document.body.append(button);
  const footer = document.querySelector('.lesson-bottom');
  let frame, dragging = false, dismissed = false, text = '';
  function hide() {
    button.hidden = true;
    text = '';
  }
  function update() {
    frame = 0;
    if (dismissed || dragging || document.querySelector('dialog[open]')) return hide();
    const selected = currentSelection();
    if (!selected) return dismiss();
    const view = window.visualViewport;
    const left = view?.offsetLeft ?? 0, top = view?.offsetTop ?? 0;
    const right = left + (view?.width ?? innerWidth);
    const bottom = Math.min(top + (view?.height ?? innerHeight), footer.getBoundingClientRect().top);
    const visible = [...selected.rects].filter(r => r.width && r.height && r.bottom > top && r.top < bottom && r.right > left && r.left < right);
    if (!visible.length) return hide();
    text = selected.text;
    button.hidden = false;
    const {width, height} = button.getBoundingClientRect();
    const first = visible[0], last = visible.at(-1);
    const below = last.bottom + height + 14 <= bottom;
    const anchor = below ? last : first;
    const x = (anchor.left + anchor.right - width) / 2;
    const y = below ? last.bottom + 8 : first.top - height - 8;
    button.style.left = Math.max(left + 8, Math.min(right - width - 8, x)) + 'px';
    button.style.top = Math.max(top + 6, Math.min(bottom - height - 6, y)) + 'px';
  }
  function queue() {
    if (!frame && !dragging && !dismissed) frame = requestAnimationFrame(update);
  }
  function dismiss() { dismissed = true; hide(); }
  function changed() { dismissed = false; queue(); }
  function ask() {
    if (!text) return;
    const quote = text;
    dismiss();
    document.getSelection()?.removeAllRanges();
    onAsk(quote);
  }
  // Keep the native selection intact until click, including on touch screens.
  button.addEventListener('pointerdown', event => event.preventDefault());
  button.addEventListener('click', ask);
  document.addEventListener('pointerdown', event => {
    if (button.contains(event.target)) return;
    dragging = event.pointerType === 'mouse';
    dismiss();
  });
  document.addEventListener('pointerup', () => { if (dragging) { dragging = false; changed(); } });
  document.addEventListener('pointercancel', () => { dragging = false; });
  document.addEventListener('selectionchange', changed);
  $('code-editor').addEventListener('select', changed);
  document.addEventListener('keydown', event => {
    if (button.hidden || event.isComposing || event.defaultPrevented) return;
    if (event.key === 'Escape') dismiss();
    else if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyQ') ask();
    else return;
    event.preventDefault();
  });
  function reposition() { if (!dismissed) queue(); }
  window.addEventListener('scroll', reposition, true);
  window.addEventListener('resize', reposition);
  window.visualViewport?.addEventListener('resize', reposition);
  window.addEventListener('blur', () => { dragging = false; dismiss(); });
  return dismiss;
}

export function selectionAsk(openCoach) {
  const field = $('coach-question'), preview = $('coach-quote');
  const snippet = $('coach-snippet'), remove = $('remove-quote');
  let quote = null, placeholder;
  const submit = field.form.querySelector('[type=submit]');
  const label = submit.getAttribute('aria-label');
  function clear() {
    if (!quote) return;
    quote = null;
    preview.hidden = true;
    snippet.textContent = '';
    field.placeholder = placeholder;
    submit.setAttribute('aria-label', label);
    field.required = true;
    field.setAttribute('aria-describedby', 'coach-key-tip');
  }
  remove.addEventListener('click', () => { clear(); field.focus(); });
  const dismiss = selectionButton(text => {
    if (!quote) placeholder = field.placeholder;
    // Leave room for the entire 2,000-character draft within the API's 4,000 limit.
    quote = {text: text.slice(0, 1800).replace(/[\uD800-\uDBFF]$/, '')};
    snippet.textContent = quote.text;
    snippet.scrollTop = 0;
    $('coach-quote-label').textContent = text.length > quote.text.length ? '只引用前 ' + quote.text.length + ' 字' : '引用原文';
    preview.hidden = false;
    field.setCustomValidity('');
    submit.setAttribute('aria-label', '请星伴讲解选中的内容');
    field.required = false;
    field.placeholder = '补充问题（可选）';
    field.setAttribute('aria-describedby', 'coach-quote-label coach-snippet coach-key-tip');
    openCoach();
  });
  return {
    reset() { dismiss(); clear(); },
    async submit(explain) {
      const draft = field.value, selected = quote;
      const question = draft.trim();
      if (!selected && !question) {
        field.setCustomValidity('先写下你想问的问题。');
        field.reportValidity();
        return;
      }
      const message = selected ? (question || '请用通俗的话解释这段内容，再举一个简单的例子。') + '\n\n我选中的内容：\n' + selected.text : question;
      const response = await explain(message, undefined, {selectionOnly: !!selected});
      // A slow answer must never consume a newer quote or a follow-up draft.
      if (!response?.visible || quote !== selected) return;
      if (field.value === draft) field.value = '';
      clear();
    }
  };
}
