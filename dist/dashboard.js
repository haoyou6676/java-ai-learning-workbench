import { learningGoal, learningIntentKey } from './learning-intent.js';
import {createLearningProfile} from './learning-profile.js';
import {createCareerExplorer} from './career.js';

export function learningCourseRequests(items){return [...items].filter(item=>item.request_type!=='career');}
export function resolveWorkspace(tab,requestId=null){return ['courses','learning','career','feedback'].includes(tab)?tab:requestId?'learning':'courses';}

export function feedbackRunId(lastRun, requestId, checked) {
  return checked && lastRun?.request_id === requestId ? lastRun.id : undefined;
}

if (typeof document === 'undefined') {
  const last = {id: 'run-1', request_id: 'request-1'};
  if (feedbackRunId(last, 'request-1', true) !== 'run-1' || feedbackRunId(last, 'request-2', true) !== undefined || feedbackRunId(last, 'request-1', false) !== undefined) throw new Error('Feedback record association failed');
  if(learningCourseRequests([{id:'course'},{id:'career',request_type:'career'}]).map(item=>item.id).join()!=='course'||resolveWorkspace(null)!=='courses'||resolveWorkspace('career')!=='career'||resolveWorkspace('feedback')!=='feedback'||resolveWorkspace(null,'course')!=='learning')throw Error('Dashboard course filtering or workspace routing failed');
  console.log('Dashboard feedback, course filtering and workspace routing checks passed.');
} else {
  const $ = selector => document.querySelector(selector);
  const requestLabels = {queued: '等待处理', in_progress: '学习中', completed: '已完成', blocked: '暂未开始'};
  const issueLabels = {open: '待查看', reviewing: '核查中', resolved: '已修正', closed: '已关闭'};
  const categories = {content: '知识内容', teaching: '教学过程', sources: '资料来源', system: '网站使用', other: '其他问题'};
  const requests = new Map();
  const issues = new Map();
  let profile=null,career=null,careerLoaded=false,profileLoaded=false,issuesLoaded=false;
  const workspaces={courses:['#courses-tab','#learning-records'],learning:['#learning-tab','#learning-profile'],career:['#career-tab','#career-panel'],feedback:['#feedback-tab','#feedback-panel']};
  function selectWorkspace(tab,requestId=null){
    tab=resolveWorkspace(tab,requestId);
    for(const [name,[tabId,panelId]] of Object.entries(workspaces)){
      const active=name===tab;$(panelId).hidden=!active;$(tabId).setAttribute('aria-selected',String(active));$(tabId).tabIndex=active?0:-1;
    }
    if(tab==='career'&&!careerLoaded&&career){careerLoaded=true;career.load(new URLSearchParams(location.search).get('assessment'));}
    if(tab==='learning'&&profile&&(!profileLoaded||requestId)){profileLoaded=true;profile.load(requestId);}
    if(tab==='feedback'&&!issuesLoaded){issuesLoaded=true;loadIssues();}
    if(tab==='learning'&&requestId){loadRequests();profile?.focus();$('#learning-profile').scrollIntoView({block:'start',behavior:'instant'});}
    const url=new URL(location.href);if(tab==='courses')url.searchParams.delete('tab');else url.searchParams.set('tab',tab);
    if(requestId)url.searchParams.set('requestId',requestId);else if(tab!=='learning')url.searchParams.delete('requestId');
    history.replaceState(null,'',url);
  }
  const workspaceNames=Object.keys(workspaces);
  for(const [name,[tabId]] of Object.entries(workspaces)){
    const button=$(tabId);button.addEventListener('click',()=>selectWorkspace(name));
    button.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();
      const index=workspaceNames.indexOf(name),next=event.key==='Home'?0:event.key==='End'?workspaceNames.length-1:(index+(event.key==='ArrowRight'?1:-1)+workspaceNames.length)%workspaceNames.length;
      selectWorkspace(workspaceNames[next]);$(workspaces[workspaceNames[next]][0]).focus();
    });
  }
  let requestCursor = null;
  let issueCursor = null;
  let lastRun = null;
  let modelConfigured = false;
  let requestLoading = false;
  let issueLoading = false;
  const dateFormat = new Intl.DateTimeFormat('zh-CN', {year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'});

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function dateText(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
  }

  async function api(path, data) {
    const response = await fetch(path, {
      method: data ? 'POST' : 'GET', credentials: 'same-origin',
      headers: data ? {'Content-Type': 'application/json'} : {},
      ...(data ? {body: JSON.stringify(data)} : {}), signal: AbortSignal.timeout(20000)
    });
    if (response.status === 401) {
      location.replace('/login.html?next=/dashboard.html');
      throw new Error('登录已过期，正在返回登录页。');
    }
    if (!(response.headers.get('content-type') || '').includes('application/json')) throw new Error('暂时无法连接账号服务，请稍后重试。');
    const result = await response.json();
    if (!response.ok) throw new Error(typeof result.message === 'string' ? result.message.slice(0, 250) : '操作未完成，请稍后重试。');
    return result;
  }

  function errorText(problem) {
    return problem.name === 'TimeoutError' ? '连接时间较长，请检查网络后重试。' : problem instanceof TypeError ? '网络连接失败，请检查网络后重试。' : problem.message;
  }

  function showError(selector, problem) {
    $(selector).textContent = errorText(problem);
    $(selector).hidden = false;
  }

  function syncRunAssociation() {
    $('#link-run-label').hidden = !feedbackRunId(lastRun, $('#feedback-request').value, true);
  }

  function renderRequests() {
    const previous=$('#feedback-request').value,options=[new Option('不关联具体需求','')];
    $('#requests-list').replaceChildren();
    for(const item of requests.values())options.push(new Option(item.goal.length>65?item.goal.slice(0,65)+'…':item.goal,item.id));
    for(const item of learningCourseRequests(requests.values())){
      const row=node('li','record-item course-row'),main=node('div','course-main');
      const title=node('h3',item.goal.length>90?'item-goal is-preview':'item-goal',item.goal),meta=node('div','item-meta'),badge=node('span','item-status',requestLabels[item.status]||'状态待确认'),time=node('time','',dateText(item.created_at));
      badge.dataset.status=item.status;if(item.created_at)time.dateTime=item.created_at;meta.append(badge,time);main.append(title,meta);
      const details=node('details','item-detail');details.append(node('summary','','课程信息'));
      if(item.goal.length>90)details.append(node('p','',item.goal));
      if(item.baseline)details.append(node('p','','学习基础：'+item.baseline));
      details.append(node('p','','学习安排：每次 '+item.minutes+' 分钟'));
      const progress=node('button','text-button','查看学习进展');progress.type='button';progress.addEventListener('click',()=>selectWorkspace('learning',item.id));details.append(progress);main.append(details);
      const resume=node('a','resume-learning',item.status==='queued'?'开始这次学习':'进入学习');resume.href=(item.learning_mode?.startsWith('exploration-')?'/explore.html?session=':'/ai.html?session=')+encodeURIComponent(item.id);
      row.append(main,resume);$('#requests-list').append(row);
    }
    $('#feedback-request').replaceChildren(...options);if(requests.has(previous))$('#feedback-request').value=previous;syncRunAssociation();
  }

  function renderIssues() {
    $('#issues-list').replaceChildren();
    for (const item of issues.values()) {
      const row = node('li', 'record-item');
      const meta = node('div', 'item-meta');
      const badge = node('span', 'item-status', issueLabels[item.status] || '状态待确认');
      badge.dataset.status = item.status;
      meta.append(badge, node('time', '', dateText(item.updated_at || item.created_at)));
      row.append(meta, node('p', item.description.length > 140 ? 'item-goal is-preview' : 'item-goal', item.description), node('p', 'item-bottom', `${categories[item.category] || '问题反馈'} · 版本 ${item.version}`));
      if(item.description.length>140){const full=node('details','item-detail');full.append(node('summary','','查看完整反馈'),node('p','',item.description));row.append(full);}
      if (item.expected_result) {
        const details = node('details', 'item-detail');
        details.append(node('summary', '', '我期望的改进'), node('p', '', item.expected_result));
        row.append(details);
      }
      const resolution = node('div', 'issue-resolution');
      resolution.append(node('strong', '', '修正说明'), node('p', '', item.resolution || '暂未填写修正说明。处理后会在这里更新。'));
      row.append(resolution);
      $('#issues-list').append(row);
    }
  }

  async function loadRequests(more = false) {
    if (requestLoading) return;
    requestLoading = true;
    $('#refresh-requests').disabled = true;
    $('#requests-more').disabled = true;
    const state = $('#requests-state');
    $('#courses-empty-actions').hidden = true;
    state.classList.remove('is-error');
    if (!requests.size) { state.hidden = false; state.textContent = '正在读取学习需求…'; }
    try {
      const result = await api(`/api/learning/requests${more && requestCursor ? `?cursor=${encodeURIComponent(requestCursor)}` : ''}`);
      if (!more) requests.clear();
      for (const item of result.items || []) requests.set(item.id, item);
      requestCursor = result.nextCursor;
      renderRequests();
      state.hidden = learningCourseRequests(requests.values()).length > 0;
      state.textContent = requestCursor?'这一批还没有课程，可以加载更早的记录，或新建学习。':'还没有保存的课程。描述一个目标，让星伴为你规划完整的学习路线。';
      $('#courses-empty-actions').hidden = state.hidden || Boolean(requestCursor);
      $('#requests-more').hidden = !requestCursor;
    } catch (problem) {
      state.hidden = false;
      state.classList.add('is-error');
      state.textContent = `${errorText(problem)} 点击“刷新”重新读取。`;
    } finally {
      requestLoading = false;
      $('#refresh-requests').disabled = false;
      $('#requests-more').disabled = false;
    }
  }

  async function loadIssues(more = false) {
    if (issueLoading) return;
    issueLoading = true;
    $('#refresh-issues').disabled = true;
    $('#issues-more').disabled = true;
    const state = $('#issues-state');
    state.classList.remove('is-error');
    if (!issues.size) { state.hidden = false; state.textContent = '正在读取问题反馈…'; }
    try {
      const result = await api(`/api/feedback${more && issueCursor ? `?cursor=${encodeURIComponent(issueCursor)}` : ''}`);
      if (!more) issues.clear();
      for (const item of result.items || []) issues.set(item.id, item);
      issueCursor = result.nextCursor;
      renderIssues();
      state.hidden = issues.size > 0;
      state.textContent = '还没有提交问题反馈。遇到疑问时，把问题留下，我们会在这里更新处理情况。';
      $('#issues-more').hidden = !issueCursor;
    } catch (problem) {
      state.hidden = false;
      state.classList.add('is-error');
      state.textContent = `${errorText(problem)} 点击“刷新”重新读取。`;
    } finally {
      issueLoading = false;
      $('#refresh-issues').disabled = false;
      $('#issues-more').disabled = false;
    }
  }

  $('#feedback-request').addEventListener('change', syncRunAssociation);
  $('#refresh-requests').addEventListener('click', () => loadRequests());
  $('#refresh-issues').addEventListener('click', () => loadIssues());
  $('#requests-more').addEventListener('click', () => loadRequests(true));
  $('#issues-more').addEventListener('click', () => loadIssues(true));

  $('#goal-form').addEventListener('submit', async event => {
    event.preventDefault();
    if ($('#goal-submit').disabled || !event.currentTarget.reportValidity()) return;
    $('#goal-error').hidden = true;
    $('#goal-success').hidden = true;
    const goal = $('#learning-goal').value.trim();
    if (!goal) { showError('#goal-error', new Error('请写下你想学习的目标。')); return; }
    try { sessionStorage.setItem(learningIntentKey, goal); } catch {}
    if (modelConfigured) {
      try {
        location.assign('/explore.html');
      } catch { showError('#goal-error', new Error('浏览器无法保留目标，请直接进入编程学习空间。')); }
      return;
    }
    $('#goal-submit').disabled = true;
    $('#goal-submit span').textContent = '正在保存…';
    $('#goal-form').setAttribute('aria-busy', 'true');
    try {
      const result = await api('/api/learning/requests', {goal, baseline: '', minutes: 25});
      try { sessionStorage.removeItem(learningIntentKey); } catch {}
      lastRun = result.run ? {...result.run, request_id: result.request.id} : null;
      const previous = [...requests];
      requests.clear();
      requests.set(result.request.id, result.request);
      previous.forEach(([id, value]) => requests.set(id, value));
      renderRequests();
      $('#requests-state').hidden = true;
      $('#feedback-request').value = result.request.id;
      $('#link-run').checked = true;
      syncRunAssociation();
      $('#goal-success-message').textContent = result.message || '学习目标已保存。AI 教学尚未开放，暂未生成教学内容。';
      $('#run-reference').textContent = lastRun?.id || '暂未提供处理记录';
      $('#goal-success').hidden = false;
    } catch (problem) { showError('#goal-error', problem); }
    finally {
      $('#goal-submit').disabled = false;
      $('#goal-submit span').textContent = '保存学习目标';
      $('#goal-form').removeAttribute('aria-busy');
    }
  });

  $('#feedback-form').addEventListener('submit', async event => {
    event.preventDefault();
    if ($('#feedback-submit').disabled || !event.currentTarget.reportValidity()) return;
    $('#feedback-error').hidden = true;
    $('#feedback-success').hidden = true;
    const description = $('#feedback-description').value.trim();
    if (!description) { showError('#feedback-error', new Error('请描述你遇到的问题。')); return; }
    const requestId = $('#feedback-request').value;
    const runId = feedbackRunId(lastRun, requestId, $('#link-run').checked);
    const data = {category: $('#feedback-category').value, description, expectedResult: $('#feedback-expected').value.trim()};
    if (requestId) data.requestId = requestId;
    if (runId) data.runId = runId;
    $('#feedback-submit').disabled = true;
    $('#feedback-submit').textContent = '正在提交…';
    $('#feedback-form').setAttribute('aria-busy', 'true');
    try {
      const result = await api('/api/feedback', data);
      const previous = [...issues];
      issues.clear();
      issues.set(result.issue.id, result.issue);
      previous.forEach(([id, value]) => issues.set(id, value));
      renderIssues();
      $('#issues-state').hidden = true;
      $('#feedback-description').value = '';
      $('#feedback-expected').value = '';
      $('#feedback-success').textContent = '问题已记录。后续处理情况、修正说明和版本会显示在“我的问题反馈”中。';
      $('#feedback-success').hidden = false;
    } catch (problem) { showError('#feedback-error', problem); }
    finally {
      $('#feedback-submit').disabled = false;
      $('#feedback-submit').textContent = '提交问题反馈';
      $('#feedback-form').removeAttribute('aria-busy');
    }
  });

  $('#logout').addEventListener('click', async () => {
    $('#logout').disabled = true;
    $('#page-error').hidden = true;
    try { await api('/api/auth/logout', {}); location.replace('/'); }
    catch (problem) { showError('#page-error', problem); $('#logout').disabled = false; }
  });

  async function start() {
    try {
      const result = await api('/api/auth/session');
      if (!result.user) { location.replace('/login.html?'+new URLSearchParams({next:new URLSearchParams(location.search).get('tab')==='career'?'/dashboard.html?tab=career':'/dashboard.html'})); return; }
      try {
        const incoming = learningGoal(sessionStorage.getItem(learningIntentKey));
        if (incoming && !$('#learning-goal').value) $('#learning-goal').value = incoming;
      } catch {}
      $('#user-name').textContent = result.user.name || result.user.email;
      $('#user-name').title = result.user.email;
      $('#admin-link').hidden = result.user.role !== 'admin';
      $('#logout').disabled = false;
      modelConfigured = result.service?.modelConfigured === true;
      $('#goal-submit span').textContent = modelConfigured ? '发现学习方向' : '保存学习目标';
      $('#goal-submit').disabled = false;
      $('#feedback-submit').disabled = false;
      profile=createLearningProfile($('#learning-profile'),{onAuthError:()=>location.replace('/login.html?next=/dashboard.html'),onCareer:()=>{selectWorkspace('career');career?.focus();$('#career-panel').scrollIntoView({block:'start',behavior:'instant'});}});
      career=createCareerExplorer($('#career-panel'),{onAuthError:()=>location.replace('/login.html?next=/dashboard.html?tab=career'),onFollowup:requestId=>selectWorkspace('learning',requestId)});
      for(const [tabId] of Object.values(workspaces))$(tabId).disabled=false;
      const entry=new URLSearchParams(location.search);selectWorkspace(resolveWorkspace(entry.get('tab'),entry.get('requestId')),entry.get('requestId'));
      await loadRequests();
    } catch (problem) {
      showError('#page-error', problem);
      $('#requests-state').textContent = '账号服务连接后，这里将显示你的学习需求。';
      $('#issues-state').textContent = '账号服务连接后，这里将显示你的问题反馈。';
    } finally { $('#dashboard').removeAttribute('aria-busy'); }
  }
  start();
}
