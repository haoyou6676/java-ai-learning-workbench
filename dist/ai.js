import { learningGoal, learningIntentKey } from './learning-intent.js';
let storageKey = 'weiguang-ai-v1';

export function safeSources(sources) {
  const seen = new Set();
  return (Array.isArray(sources) ? sources : []).flatMap(source => {
    try {
      const url = new URL(source?.url);
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || seen.has(url.href)) return [];
      seen.add(url.href);
      return [{ title: typeof source.title === 'string' && source.title.trim() ? source.title.slice(0, 300) : url.hostname, url: url.href }];
    } catch { return []; }
  });
}

export function readDraft(value) {
  const draft = value && typeof value === 'object' ? value : {};
  const minutes = Number(draft.minutes);
  return {
    goal: typeof draft.goal === 'string' ? draft.goal.slice(0, 2000) : '',
    background: typeof draft.background === 'string' ? draft.background.slice(0, 4000) : '',
    message: typeof draft.message === 'string' ? draft.message.slice(0, 4000) : '',
    minutes: Number.isInteger(minutes) && minutes >= 5 && minutes <= 240 ? String(minutes) : '25'
  };
}

export function readAttempt(value) {
  if (!value || typeof value !== 'object' || typeof value.requestId !== 'string' || !/^[a-f0-9-]{36}$/i.test(value.requestId)) return null;
  if (typeof value.message !== 'string' || !value.message.trim() || value.message.length > 4000 ||
      typeof value.goal !== 'string' || !value.goal.trim() || value.goal.length > 2000 ||
      typeof value.background !== 'string' || value.background.length > 4000 ||
      !Number.isInteger(value.minutes) || value.minutes < 5 || value.minutes > 240 ||
      (value.sessionId != null && !/^[a-f0-9-]{36}$/i.test(value.sessionId))) return null;
  return { requestId: value.requestId, message: value.message, goal: value.goal, background: value.background, minutes: value.minutes, ...(value.sessionId ? { sessionId: value.sessionId } : {}) };
}

export function selfCheck() {
  const sources = safeSources([{ url: 'javascript:alert(1)' }, { url: 'data:text/html,x' }, { url: '/relative' }, { url: 'https://user:password@example.com' }, { title: '<script>text</script>', url: 'https://example.com/p' }, { url: 'https://example.com/p' }, { url: 'http://example.org/' }]);
  if (sources.length !== 2 || sources[0].title !== '<script>text</script>') throw new Error('Source validation failed');
  const draft = readDraft({ goal: 'x'.repeat(2001), background: 'x'.repeat(4001), message: 'x'.repeat(4001), minutes: 0 });
  if (draft.goal.length !== 2000 || draft.background.length !== 4000 || draft.message.length !== 4000 || draft.minutes !== '25' || readDraft(null).goal !== '') throw new Error('Draft validation failed');
  const attempt = { requestId: '12345678-1234-1234-1234-123456789abc', message: '问题', goal: '目标', background: '', minutes: 25 };
  if (readAttempt(attempt)?.requestId !== attempt.requestId || readAttempt({ ...attempt, requestId: '' }) || readAttempt({ ...attempt, minutes: 0 })) throw new Error('Retry validation failed');
}

if (typeof document === 'undefined') selfCheck();
else boot();

async function boot() {
  try {
    const response = await fetch('/api/tutor/status', {cache: 'no-store', signal: AbortSignal.timeout(15000)});
    const service = await response.json();
    if (service.accountRequired) {
      if (!service.user) { location.replace('/login.html?next=/ai.html'); return; }
      storageKey = 'xingkong-ai-' + service.user.id;
    }
    initialize();
  } catch {
    document.getElementById('service-status').textContent = '暂时无法连接星伴，请重新连接。';
    document.getElementById('check-service').addEventListener('click', () => location.reload());
  }
}

function initialize() {
  const $ = id => document.getElementById(id);
  const fields = { goal: $('learning-goal'), background: $('learning-background'), minutes: $('learning-minutes'), message: $('learning-message') };
  const state = { sessionId: null, draft: readDraft(null), messages: [], sources: [], available: false, restoring: false, historyReady: true, pending: null, failed: null, retryRunning: false, generation: 0 };
  let storageWarning = '';
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object') {
      state.sessionId = typeof saved.sessionId === 'string' && /^[\w-]{1,128}$/.test(saved.sessionId) ? saved.sessionId : null;
      state.draft = readDraft(saved.draft);
      const attempt = readAttempt(saved.attempt);
      if (attempt) {
        const user = { role: 'user', content: attempt.message, status: 'failed', requestId: attempt.requestId };
        state.failed = { payload: attempt, user, knownFailed: saved.attemptStatus === 'failed', checked: false };
        state.messages = [user];
        state.sessionId = attempt.sessionId || state.sessionId;
        Object.assign(state.draft, { goal: attempt.goal, background: attempt.background, minutes: String(attempt.minutes) });
      }
    }
  } catch { storageWarning = '无法读取浏览器草稿。你仍可以学习，离开前请导出记录。'; }
  try {
    const incoming = learningGoal(sessionStorage.getItem(learningIntentKey));
    const profile = JSON.parse(sessionStorage.getItem('xingkong-learning-profile-v1') || 'null');
    if (incoming && (incoming !== state.draft.goal || profile?.goal === incoming)) {
      Object.assign(state, {sessionId: null, messages: [], sources: [], failed: null, retryRunning: false, historyReady: true});
      state.draft = readDraft(profile?.goal === incoming ? profile : {goal: incoming});
    }
    const requestedSession = new URLSearchParams(location.search).get('session');
    if (/^[a-f0-9-]{36}$/i.test(requestedSession || '') && requestedSession !== state.sessionId) {
      Object.assign(state, {sessionId: requestedSession, messages: [], sources: [], failed: null, retryRunning: false, historyReady: false});
    }
  } catch {}
  Object.entries(fields).forEach(([key, field]) => { field.value = state.draft[key]; });

  function captureDraft() {
    Object.entries(fields).forEach(([key, field]) => { state.draft[key] = field.value; });
    return state.draft;
  }
  function save() {
    captureDraft();
    try { localStorage.setItem(storageKey, JSON.stringify({ sessionId: state.sessionId, draft: state.draft, attempt: state.pending?.payload || state.failed?.payload || null, attemptStatus: state.failed?.knownFailed ? 'failed' : null })); }
    catch { storageWarning = '浏览器无法保存会话入口、草稿与重试信息，刷新前请先导出记录。'; }
    $('storage-note').textContent = storageWarning;
    $('storage-note').hidden = !storageWarning;
    $('goal-count').textContent = `${fields.goal.value.length} / 2000`;
    $('background-count').textContent = `${fields.background.value.length} / 4000`;
  }
  function controls() {
    const busy = Boolean(state.pending) || state.restoring;
    const started = Boolean(state.sessionId) || state.messages.length > 0;
    ['goal', 'background', 'minutes'].forEach(key => { fields[key].disabled = busy || started; });
    $('start-learning').disabled = busy || started || !state.available;
    $('start-learning').textContent = started ? '已开始，继续下方交流' : '请星伴先了解我 →';
    fields.message.disabled = !started || busy || !state.historyReady;
    $('send-message').disabled = !started || busy || state.retryRunning || !state.available || !state.historyReady;
    $('refresh-session').disabled = !state.sessionId || busy;
    $('export-session').disabled = !state.messages.length;
    $('cancel-request').hidden = !state.pending;
    $('retry-request').hidden = !state.failed || busy;
    $('retry-request').disabled = state.retryRunning || !state.available || Boolean(state.failed && !state.failed.knownFailed && !state.failed.checked);
    $('conversation').setAttribute('aria-busy', String(busy));
    $('session-note').textContent = state.restoring ? '正在恢复记录' : state.pending ? '正在等待星伴' : state.sessionId ? '当前学习会话' : state.messages.length ? '暂存的尝试' : '尚未开始';
  }
  function notice(message) {
    $('request-message').textContent = message;
    $('request-notice').hidden = !message;
    controls();
  }
  function renderMessages() {
    const box = $('conversation');
    box.replaceChildren();
    if (!state.messages.length) {
      const empty = document.createElement('div'); empty.className = 'empty-state';
      const title = document.createElement('h3'); title.textContent = '先了解，再开始';
      const copy = document.createElement('p'); copy.textContent = '填写上方的目标和基础。学习会从一两个诊断问题开始，你也可以随时说“我还没明白”。';
      empty.append(title, copy); box.append(empty);
    }
    state.messages.forEach(message => {
      if (!['user', 'assistant'].includes(message.role) || typeof message.content !== 'string') return;
      const article = document.createElement('article'); article.className = `message ${message.role}`;
      if (message.status === 'failed') article.classList.add('failed');
      if (['pending', 'running'].includes(message.status)) article.classList.add('waiting');
      const heading = document.createElement('div'); heading.className = 'message-heading'; heading.textContent = message.role === 'user' ? '你' : '星伴';
      if (message.status && !['complete', 'completed'].includes(message.status)) {
        const flag = document.createElement('span'); flag.className = 'message-state';
        flag.textContent = ['pending', 'running'].includes(message.status) ? '正在等待回复' : message.status === 'failed' ? '本次未收到完整回复' : '';
        heading.append(flag);
      }
      const body = document.createElement('p'); body.className = 'message-content'; body.textContent = message.content;
      article.append(heading, body); box.append(article);
    });
    box.scrollTop = box.scrollHeight;
    controls();
  }
  function renderSources() {
    const list = $('sources-list'); list.replaceChildren();
    safeSources(state.sources).forEach(source => {
      const item = document.createElement('li');
      const link = document.createElement('a'); link.textContent = source.title; link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      const domain = document.createElement('small'); domain.textContent = new URL(source.url).hostname;
      item.append(link, domain); list.append(item);
    });
    $('sources-empty').hidden = list.childElementCount > 0;
    $('sources-empty').textContent = state.messages.some(item => item.role === 'assistant') ? '本次没有检索到可核对的来源，当前讲解依据模型知识，请另行核验。' : '首次交流时检索参考资料；如果检索不可用，会明确说明。';
  }
  async function checkService() {
    $('check-service').disabled = true;
    try {
      const response = await fetch('/api/tutor/status', { cache: 'no-store', signal: AbortSignal.timeout(15000) });
      if (!response.headers.get('content-type')?.includes('application/json')) {
        state.available = false;
        $('service-status').textContent = '当前为自主学习界面预览，AI 教学服务尚未上线。你可以先使用课程工作台。';
        return;
      }
      const data = await response.json();
      if (data.accountRequired && !data.user) { location.replace('/login.html?next=/ai.html'); return; }
      state.available = response.ok && data.available === true && data.modelConfigured === true;
      $('service-status').textContent = state.available ? '星伴已连接 · 从基础诊断到定制讲解与练习' : '星伴暂未准备好，当前不能生成内容。你的输入会保留，请稍后重新连接。';
    } catch {
      state.available = false;
      $('service-status').textContent = '暂时无法连接星伴。你的输入会保留，可以稍后重新连接。';
    } finally {
      $('status-dot').classList.toggle('ready', state.available);
      $('check-service').disabled = false;
      controls();
    }
  }
  async function restore() {
    if (!state.sessionId || state.pending || state.restoring) return;
    const generation = state.generation, sessionId = state.sessionId;
    state.restoring = true; controls();
    try {
      const response = await fetch(`/api/tutor/sessions/${encodeURIComponent(sessionId)}`, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
      const data = await response.json();
      if (generation !== state.generation) return;
      if (response.status === 404 && state.failed) state.failed.checked = true;
      if (!response.ok || !Array.isArray(data.messages)) throw new Error(typeof data.message === 'string' ? data.message : '暂时没有读到学习记录。');
      state.messages = data.messages.filter(message => ['user', 'assistant'].includes(message?.role) && typeof message.content === 'string');
      state.sources = safeSources(data.sources); state.historyReady = true; state.retryRunning = false;
      const restored = readDraft(data);
      fields.goal.value = restored.goal; fields.background.value = restored.background; fields.minutes.value = restored.minutes;
      if (state.failed) {
        const attempt = state.failed;
        const complete = state.messages.some(message => message.role === 'assistant' && message.requestId === attempt.payload.requestId && ['complete', 'completed'].includes(message.status));
        if (complete) {
          if (fields.message.value.trim() === attempt.payload.message) fields.message.value = '';
          state.failed = null;
        } else {
          const user = state.messages.find(message => message.role === 'user' && message.requestId === attempt.payload.requestId);
          if (user) attempt.user = user;
          else state.messages.push(attempt.user);
          attempt.checked = true;
          if (user?.status === 'failed') attempt.knownFailed = true;
          state.retryRunning = user?.status === 'running';
        }
      }
      renderMessages(); renderSources(); save();
      notice(state.retryRunning ? '上次请求仍在处理中。请稍后刷新记录，再决定是否重试。' : state.failed ? state.failed.knownFailed ? '此次尝试未完成。可以重新尝试，原尝试仍会保留在记录中。' : '记录中尚无此次尝试，可以用原请求重试。' : data.historyTruncated ? '已恢复最近 200 次交流，较早记录可在后台导出。' : '学习记录已恢复，你可以继续。');
    } catch (error) {
      if (generation !== state.generation) return;
      state.historyReady = false;
      notice(`${error.name === 'TimeoutError' ? '读取记录超时。' : error.message || '暂时无法读取学习记录。'} ${state.failed?.checked ? '记录中尚无此次尝试，可以点击“重新尝试”。' : '输入草稿仍保留，请点击“刷新记录”重试。'}`);
    } finally {
      if (generation === state.generation) { state.restoring = false; controls(); }
    }
  }
  async function send(payload, existingMessage) {
    if (state.pending || state.restoring || state.retryRunning || !state.available) return;
    if (!state.sessionId) state.sessionId = payload.sessionId ||= crypto.randomUUID();
    const run = { controller: new AbortController(), generation: state.generation, payload, user: existingMessage };
    run.user ||= { role: 'user', content: payload.message, requestId: payload.requestId, createdAt: new Date().toISOString() };
    if (!state.messages.includes(run.user)) state.messages.push(run.user);
    run.user.status = 'pending'; state.pending = run; state.failed = null; state.retryRunning = false;
    const current = () => state.pending === run && state.generation === run.generation;
    renderMessages(); notice('星伴正在结合你的基础准备讲解与练习，首次回复会检索资料，请稍候。'); save();
    const timer = setTimeout(() => { run.timedOut = true; run.controller.abort(); }, 120000);
    try {
      const response = await fetch('/api/tutor/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: run.controller.signal });
      const data = await response.json();
      if (!current()) return;
      if (typeof data.sessionId === 'string' && /^[\w-]{1,128}$/.test(data.sessionId)) { state.sessionId = data.sessionId; run.payload.sessionId = data.sessionId; save(); }
      if (!response.ok) {
        run.knownFailed = data.attemptStatus === 'failed';
        throw new Error(typeof data.message === 'string' ? data.message : '星伴暂时没有完成回复，请稍后重试。');
      }
      if (!state.sessionId || typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('这次没有收到完整回复，请重试本次请求。');
      try { if (sessionStorage.getItem(learningIntentKey) === payload.goal) { sessionStorage.removeItem(learningIntentKey); sessionStorage.removeItem('xingkong-learning-profile-v1'); } } catch {}
      run.user.status = 'complete';
      state.messages.push({ role: 'assistant', content: data.reply, createdAt: new Date().toISOString(), status: 'complete' });
      state.sources = safeSources([...state.sources, ...safeSources(data.sources)]);
      state.historyReady = true;
      if (fields.message.value.trim() === payload.message) fields.message.value = '';
      state.pending = null; renderMessages(); renderSources(); save(); notice('');
      fields.message.focus({ preventScroll: true });
    } catch (error) {
      if (!current()) return;
      run.user.status = 'failed'; state.failed = { payload: run.payload, user: run.user, knownFailed: Boolean(run.knownFailed), checked: false }; state.pending = null;
      const message = run.timedOut ? '等待回复超时。' : error.name === 'AbortError' ? '已停止等待。' : error instanceof SyntaxError ? '这次没有收到可读取的回复。' : error.message || '网络连接中断。';
      notice(`${message} ${run.knownFailed ? '此次尝试已结束。输入仍保留，可以重新尝试；原尝试会留在记录中。' : '输入仍保留。正在核对记录，确认处理状态后再决定是否重试。'}`);
      renderMessages(); save();
      if (!run.knownFailed && state.sessionId) await restore();
    } finally {
      clearTimeout(timer);
      if (current()) { state.pending = null; controls(); }
    }
  }
  function initialMessage() {
    return '请根据我填写的学习目标、基础与时间，给出简短的学习路线，先用一两个问题了解我，再逐步讲解和练习。';
  }
  function payloadFor(message) {
    return { requestId: crypto.randomUUID(), message, goal: fields.goal.value.trim(), background: fields.background.value.trim(), minutes: Number(fields.minutes.value), sessionId: state.sessionId || crypto.randomUUID() };
  }
  $('goal-form').addEventListener('submit', event => {
    event.preventDefault();
    if (!$('goal-form').reportValidity() || !fields.goal.value.trim()) { fields.goal.focus(); return; }
    send(payloadFor(initialMessage()));
  });
  $('message-form').addEventListener('submit', event => {
    event.preventDefault(); const message = fields.message.value.trim();
    if (!message || message.length > 4000 || !state.historyReady || !state.sessionId) return;
    if (state.failed?.payload.message === message) retry();
    else send(payloadFor(message));
  });
  function retry() {
    const attempt = state.failed;
    if (!attempt || (!attempt.knownFailed && !attempt.checked)) return;
    if (attempt.knownFailed) send({ ...attempt.payload, requestId: crypto.randomUUID() });
    else send(attempt.payload, attempt.user);
  }
  $('retry-request').addEventListener('click', retry);
  $('cancel-request').addEventListener('click', () => state.pending?.controller.abort());
  $('refresh-session').addEventListener('click', restore);
  $('check-service').addEventListener('click', checkService);
  Object.values(fields).forEach(field => field.addEventListener('input', save));
  $('new-session').addEventListener('click', () => { $('new-session-dialog').showModal(); });
  $('dismiss-new-session').addEventListener('click', () => $('new-session-dialog').close());
  $('confirm-new-session').addEventListener('click', () => {
    history.replaceState(null, '', location.pathname);
    state.generation++; state.pending?.controller.abort(); state.pending = null; state.restoring = false;
    state.sessionId = null; state.messages = []; state.sources = []; state.failed = null; state.retryRunning = false; state.historyReady = true;
    if (!$('keep-draft').checked) Object.entries(fields).forEach(([key, field]) => { field.value = key === 'minutes' ? '25' : ''; });
    $('new-session-dialog').close(); save(); renderMessages(); renderSources(); notice('已开始新的学习草稿。填写目标后，再请星伴了解你。'); fields.goal.focus();
  });
  $('export-session').addEventListener('click', () => {
    const text = [ '# 仰望星空 · 自主学习过程记录', '此记录仅反映学习过程，不能作为学习效果或已经掌握的证明。', `导出时间：${new Date().toLocaleString('zh-CN')}`, `会话：${state.sessionId || '尚未保存到服务'}`, `学习目标：${fields.goal.value}`, `目前基础：${fields.background.value || '未填写'}`, `可用时间：${fields.minutes.value} 分钟`, '', ...state.messages.map(message => `## ${message.role === 'user' ? '你' : '星伴'}${message.status === 'failed' ? '（本次未收到完整回复）' : ['pending', 'running'].includes(message.status) ? '（正在等待）' : ''}\n${message.content}\n`), '## 本次检索资料', ...safeSources(state.sources).map(source => `${source.title}\n${source.url}`) ].join('\n\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `仰望星空-学习过程-${new Date().toISOString().slice(0, 10)}.md`; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  state.historyReady = !state.sessionId;
  save(); renderMessages(); renderSources(); controls();
  if (state.failed) notice('上次请求尚未确认完成。可以刷新记录，或用原请求重试，输入会保留。');
  // Establish the browser's owner cookie before restoring or submitting a turn.
  checkService().then(() => { if (state.sessionId) restore(); });
}
