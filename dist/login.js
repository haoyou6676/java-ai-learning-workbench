const allowedDestinations = new Set(['/projects.html', '/projects.html?view=mine', '/projects.html?new=1', '/explore.html?new=programming', '/learn.html', '/ai.html', '/explore.html', '/admin.html', '/dashboard.html', '/dashboard.html?tab=career','/workspace.html',...['hub','todo','focus','timetable','ledger','weather','question','revision','schools','papers','practice','wrongbook','materials','notes'].map(view=>'/workspace.html?view='+view)]);

export function destinationFor(user, next) {
  const fallback = user?.role === 'admin' ? '/admin.html' : '/dashboard.html';
  if (!allowedDestinations.has(next) || (next === '/admin.html' && user?.role !== 'admin')) return fallback;
  return next;
}

// One runnable check: node dist/login.js. A redirect must never leave this site.
if (typeof document === 'undefined') {
  for (const [next, expected] of [['https://example.com', '/dashboard.html'], ['//example.com', '/dashboard.html'], ['/learn.html', '/learn.html'], ['/explore.html', '/explore.html'], ['/admin.html', '/dashboard.html'], ['/learn.html?next=evil', '/dashboard.html'], ['/dashboard.html?tab=career','/dashboard.html?tab=career'],...['revision','schools','papers','practice','wrongbook','materials','notes'].map(view=>['/workspace.html?view='+view,'/workspace.html?view='+view]), ['/dashboard.html?tab=career&next=https://example.com','/dashboard.html']]) {
    if (destinationFor({role: 'student'}, next) !== expected) throw new Error('Unsafe login destination');
  }
  if (destinationFor({role: 'admin'}, null) !== '/admin.html') throw new Error('Admin destination missing');
  console.log('Login destination checks passed.');
} else {
  const legacy = new URLSearchParams(location.hash.slice(1));
  if (legacy.has('lesson') || legacy.has('course')) location.replace('/learn.html' + location.hash);
  const form = document.querySelector('#account-form');
  const tabs = [...document.querySelectorAll('[data-mode]')];
  const nameField = document.querySelector('#name-field');
  const nameInput = document.querySelector('#account-name');
  const email = document.querySelector('#account-email');
  const password = document.querySelector('#account-password');
  const passwordToggle = document.querySelector('#password-toggle');
  const submit = document.querySelector('#account-submit');
  const error = document.querySelector('#account-error');
  const status = document.querySelector('#form-status');
  let mode = 'login';
  let busy = false;

  function setMode(nextMode) {
    if (busy) return;
    mode = nextMode;
    const register = mode === 'register';
    tabs.forEach(tab => {
      const selected = tab.dataset.mode === mode;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    form.setAttribute('aria-labelledby', `${mode}-tab`);
    nameField.hidden = !register;
    nameInput.disabled = !register;
    nameInput.required = register;
    password.autocomplete = register ? 'new-password' : 'current-password';
    password.placeholder = register ? '设置至少 12 个字符的密码' : '请输入密码';
    document.querySelector('#password-help').hidden = !register;
    document.querySelector('#register-note').hidden = !register;
    document.querySelector('#account-title').textContent = register ? '从这里，开始探索' : '欢迎回到星空';
    document.querySelector('#account-description').textContent = register ? '创建你的账号，保存学习目标与问题反馈。' : '进入你的学习空间，让好奇继续生长。';
    submit.querySelector('span').textContent = register ? '创建账号，开始学习' : '进入学习空间';
    error.hidden = true;
    status.textContent = '';
  }

  setMode(new URLSearchParams(location.search).get('mode') === 'register' ? 'register' : 'login');
  tabs.forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
  document.querySelector('.account-tabs').addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextMode = event.key === 'Home' ? 'login' : event.key === 'End' ? 'register' : mode === 'login' ? 'register' : 'login';
    setMode(nextMode);
    tabs.find(tab => tab.dataset.mode === mode).focus();
  });

  passwordToggle.addEventListener('click', () => {
    const visible = password.type === 'password';
    password.type = visible ? 'text' : 'password';
    passwordToggle.setAttribute('aria-pressed', String(visible));
    passwordToggle.setAttribute('aria-label', visible ? '隐藏密码' : '显示密码');
    passwordToggle.querySelector('use').setAttribute('href', visible ? '#icon-eye-off' : '#icon-eye');
  });

  async function authRequest(path, data) {
    const response = await fetch(path, {
      method: data ? 'POST' : 'GET',
      credentials: 'same-origin',
      headers: data ? {'Content-Type': 'application/json'} : {},
      ...(data ? {body: JSON.stringify(data)} : {}),
      signal: AbortSignal.timeout(20000)
    });
    if (!(response.headers.get('content-type') || '').includes('application/json')) throw new Error('账号服务暂时无法连接，请稍后重试。你也可以先浏览课程。');
    const result = await response.json();
    if (!response.ok) throw new Error(typeof result.message === 'string' ? result.message.slice(0, 250) : '操作未完成，请检查填写内容后重试。');
    return result;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    busy = true;
    error.hidden = true;
    const normalLabel = submit.querySelector('span').textContent;
    submit.querySelector('span').textContent = mode === 'register' ? '正在创建账号…' : '正在登录…';
    status.textContent = '正在安全连接你的学习空间…';
    submit.disabled = true;
    tabs.forEach(tab => { tab.disabled = true; });
    form.setAttribute('aria-busy', 'true');
    try {
      const data = {email: email.value.trim(), password: password.value};
      if (mode === 'register') data.name = nameInput.value.trim();
      if (mode === 'register' && !data.name) throw new Error('请填写你的名字或昵称。');
      const result = await authRequest(`/api/auth/${mode}`, data);
      if (!result.user?.id) throw new Error('账号服务未返回有效登录状态，请稍后重试。');
      status.textContent = '已连接，正在进入你的学习空间…';
      location.assign(destinationFor(result.user, new URLSearchParams(location.search).get('next')));
    } catch (problem) {
      error.textContent = problem.name === 'TimeoutError' ? '连接时间较长，请检查网络后重试。' : problem instanceof TypeError ? '暂时无法连接账号服务，请检查网络后重试。' : problem.message;
      error.hidden = false;
      status.textContent = '';
      submit.querySelector('span').textContent = normalLabel;
    } finally {
      busy = false;
      submit.disabled = false;
      tabs.forEach(tab => { tab.disabled = false; });
      form.removeAttribute('aria-busy');
    }
  });

  authRequest('/api/auth/session').then(result => {
    if (result.user?.id && !busy) location.replace(destinationFor(result.user, new URLSearchParams(location.search).get('next')));
  }).catch(() => {});

}
