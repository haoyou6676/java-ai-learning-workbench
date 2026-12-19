export function createCourseCoach({context, showState, showHistory}) {
  let statusPromise, checkedAt = 0, version = 0, busy = false;
  const memory = new Map();
  function status() {
    if (Date.now() - checkedAt > 60000) {
      checkedAt = Date.now();
      statusPromise = null;
    }
    return statusPromise ||= fetch('/api/course/coach', {cache:'no-store', signal:AbortSignal.timeout(8000)})
      .then(read).catch(error => { statusPromise = null; throw error; });
  }
  const identity = value => value.courseId + ':' + value.pointId + (value.track === 'journey' ? ':journey' : '');
  const key = (user, value) => 'xingkong-course-coach:' + user.id + ':' + identity(value);
  async function read(response) {
    let data;
    try { data = await response.json(); } catch { throw new Error('星伴暂未返回完整内容，问题已保留，请重试。'); }
    if (!response.ok) throw Object.assign(new Error(data.message || '暂时无法连接星伴，请稍后重试。'), {status:response.status,attemptStatus:data.attemptStatus});
    return data;
  }
  function load(name) {
    if (memory.has(name)) return memory.get(name);
    let saved; try { saved = JSON.parse(sessionStorage.getItem(name)); } catch {}
    const value = /^[a-f0-9-]{36}$/i.test(saved?.sessionId || '') ? saved : {sessionId:crypto.randomUUID(),pending:null};
    memory.set(name,value); return value;
  }
  function save(name, value) { memory.set(name,value); try { sessionStorage.setItem(name,JSON.stringify(value)); } catch {} }
  async function refresh() {
    const token = ++version, point = context();
    try {
      const current = await status();
      if (token !== version) return;
      showState(!current.available ? '星伴暂未连接，仍可使用课内提示。' : !current.user ? '登录后可向星伴提问。' : current.model.replace(/^google\//,'') + ' · 实时答疑', false, !current.user);
      if (!current.available || !current.user) return;
      const saved = load(key(current.user,point));
      const question = document.getElementById('coach-question');
      if (document.getElementById('coach-quote')?.hidden !== false && !question.value && saved.pending?.input?.message && saved.pending.input.step === point.step) question.value = saved.pending.input.message;
      if (!saved.hasHistory) return;
      const history = await fetch('/api/tutor/sessions/' + encodeURIComponent(saved.sessionId), {cache:'no-store'}).then(read);
      if (token === version) showHistory(history.messages.filter(item => item.status === 'completed').slice(-8));
    } catch (error) { if (token === version) showState(error.message,false); }
  }
  async function ask(message, companionRole, {selectionOnly = false} = {}) {
    if (busy) return null;
    const token = ++version, point = context();
    let saved, name;
    busy = true; showState('星伴正在结合本课内容思考…',true);
    try {
      const current = await status();
      if (!current.user) throw Object.assign(new Error('请先登录，登录后即可向星伴提问。'),{status:401});
      if (!current.available) throw new Error('星伴暂未连接，问题已保留。');
      name = key(current.user,point) + (companionRole ? ':' + companionRole : ''); saved = load(name);
      const input = {...point,message, ...(companionRole ? {companionRole} : {})};
      // A quote is deliberately narrower than a request to analyse the editor.
      if (selectionOnly) { input.code = ''; input.output = ''; }
      if (!saved.pending || JSON.stringify(saved.pending.input) !== JSON.stringify(input)) saved.pending = {input,requestId:crypto.randomUUID()};
      save(name,saved);
      const response = await fetch('/api/course/coach', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...input,sessionId:saved.sessionId,requestId:saved.pending.requestId}),signal:AbortSignal.timeout(75000)});
      const data = await read(response);
      if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('本次回复不完整，问题已保留，请重试。');
      saved.pending = null; saved.hasHistory = true; save(name,saved);
      return {reply:data.reply,model:data.model,requestId:data.requestId, visible:token === version && identity(context()) === identity(point)};
    } catch (error) {
      if (saved && error.attemptStatus === 'failed') { saved.pending = null; save(name,saved); }
      if (token === version) showState(error.name === 'TimeoutError' || error.name === 'TypeError' ? '连接超时或中断，问题已保留，重试会先检查已有结果。' : error.message,false,error.status === 401);
      return null;
    } finally {
      busy = false;
      document.querySelectorAll('#coach-form button,#explain-button').forEach(button => button.disabled = false);
      if (token !== version) refresh();
    }
  }
  return {ask, refresh, status, get busy() { return busy; }};
}
