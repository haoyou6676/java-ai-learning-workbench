import {creationDiagram} from './learning-creations.js';
import {createLearningProfile} from './learning-profile.js';
import {createCareerExplorer} from './career.js';
const labels = {
  draft:'需求已保存',dispatching:'等待服务器确认',cad:'三维观察',image:'图解图片',video:'讲解视频',
  queued: '待开始', in_progress: '学习中', completed: '已完成', blocked: '待处理',
  running: '生成中', failed: '生成失败', unavailable: '服务未接通',
  open: '待处理', reviewing: '核查中', resolved: '已修正', closed: '已关闭',
  active: '正常', disabled: '已停用', student: '学生', admin: '管理员',
  low: '低', normal: '普通', high: '高', content: '知识内容', teaching: '教学方法',
  sources: '资料来源', system: '系统问题', other: '其他',
  created: '已创建', diagnosing: '起点诊断', retrieving: '查找资料', practicing: '练习'
  ,done:'已完成',due:'到期待回访',interests:'自评问卷',tasks:'情境任务'
};
const views = {
  creations:['学生创作记录','查看图解、最初猜想、修改说明和独立解释。每次保存为一个版本，不作为掌握评分。',[]],
  tools:['学习实践任务','查看知识点、生成状态和学生的操作复盘。生成次数不作为能力评分。',['draft','dispatching','queued','running','completed','failed']],
  overview: ['教学运营', '看见学习需求，让每一次生成与修正都有迹可循。'],
  requests: ['学习需求', '保留学习目标、基础与时间安排，理解学生真正需要什么。', ['queued', 'in_progress', 'completed', 'blocked']],
  runs: ['生成记录', '查看生成阶段、模型版本与输出，定位过程中的问题。', ['queued', 'running', 'completed', 'failed', 'unavailable']],
  issues: ['问题修正', '核查原始反馈、记录修正依据，让教学持续变好。', ['open', 'reviewing', 'resolved', 'closed']],
  users: ['学生与学习跟进', '查看课程学情、作答依据与回访计划。', ['active', 'disabled']],
  followups:['学习回访','筛选到期计划，跟进学生遇到的问题与后续练习。',['due','open','done']],
  career:['职业探索记录','查看学生的活动兴趣、情境练习和后续体验计划。',[]],
  export: ['数据导出', '导出原始记录，为教学研究与后续比对保留依据。']
};
const $ = id => document.getElementById(id);
const state = { view: 'overview', user: null, cursor: null, rows: [], issue: null, sequence: 0, issueSequence: 0, exportCursor: null };
const text = (tag, value, className) => {
  const element = document.createElement(tag);
  element.textContent = value == null || value === '' ? '—' : String(value);
  if (className) element.className = className;
  return element;
};
const date = value => {
  if (!value) return '—';
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? String(value) : parsed.toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
};
const badge = value => {
  const kind = ['completed', 'resolved', 'active'].includes(value) ? 'good' : ['failed', 'unavailable', 'disabled', 'high'].includes(value) ? 'bad' : ['open', 'queued', 'blocked'].includes(value) ? 'pending' : ['running', 'in_progress', 'reviewing'].includes(value) ? 'active' : '';
  return text('span', labels[value] || value, `status-badge ${kind}`);
};
function message(id, value = '', success = false) {
  $(id).textContent = value;
  $(id).classList.toggle('success', success);
}
function announce(value = '') {
  $('global-message').hidden = !value;
  $('global-message').textContent = value;
}
async function api(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw Object.assign(new Error('教学运营服务尚未连接。请确认服务器已部署，再重新连接。'), { status: response.status });
  }
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.message || '请求未完成，请稍后重试。'), { status: response.status, code: data.code });
  return data;
}
function gate(title, description, { login = false, retry = true, setup = false } = {}) {
  $('admin-shell').hidden = true;
  $('access-gate').hidden = false;
  $('access-title').textContent = title;
  $('access-description').textContent = description;
  $('access-login').hidden = !login;
  $('access-retry').hidden = !retry;
  $('setup-section').hidden = !setup;
}
function handleError(error) {
  if (error.status === 401) gate('请先登录', '登录管理员账号后，可查看教学数据与处理反馈。', { login: true, setup: true });
  else if (error.status === 403) gate('当前账号无管理员权限', '教学数据仅对管理员开放。请使用管理员账号登录。', { login: true, retry: true });
  else announce(error.message || '连接失败，请稍后重试。');
}
async function checkAccess() {
  $('access-retry').disabled = true;
  try {
    const session = await api('/api/auth/session');
    state.user = session.user;
    if (!session.user) {
      gate('进入教学运营', '请登录管理员账号，查看学习需求、生成记录与问题修正。', { login: true, setup: true });
      return;
    }
    if (session.user.role !== 'admin') {
      gate('当前账号无管理员权限', '你可以继续进入学习空间。教学运营需要管理员账号。', { login: true });
      return;
    }
    $('access-gate').hidden = true;
    $('admin-shell').hidden = false;
    $('admin-name').textContent = session.user.name || session.user.email;
    const requested = location.hash.slice(1);
    await selectView(Object.hasOwn(views, requested) ? requested : state.view);
  } catch (error) {
    gate('暂时无法连接教学运营', error.message, { retry: true });
  } finally { $('access-retry').disabled = false; }
}
function empty(container, title, description = '') {
  const panel = document.createElement('div');
  panel.className = 'empty-state';
  panel.append(text('strong', title));
  if (description) panel.append(text('p', description));
  container.replaceChildren(panel);
}
async function selectView(view) {
  $('career-detail-panel').hidden=true;$('student-profile-panel').hidden=true;$('student-records-list').hidden=false;
  state.view = view;
  state.sequence++;
  state.cursor = null;
  state.rows = [];
  announce();
  history.replaceState(null, '', `#${view}`);
  $('view-title').textContent = views[view][0];
  $('view-description').textContent = views[view][1];
  document.title = `${views[view][0]} · 仰望星空`;
  document.querySelectorAll('[data-view]').forEach(button => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
  });
  $('overview-view').hidden = view !== 'overview';
  $('export-view').hidden = view !== 'export';
  $('records-view').hidden = ['overview', 'export'].includes(view);
  if (view === 'overview') return loadOverview();
  if (view === 'export') return;
  $('record-search').value = '';
  $('record-search').placeholder = view === 'users' ? '搜索用户称呼、邮箱或编号' : '搜索目标、内容或编号';
  $('record-status').replaceChildren(new Option('全部状态', ''), ...views[view][2].map(value => new Option(view==='followups'&&value==='open'?'待跟进':labels[value], value)));
  if(view==='followups')$('record-status').value='open';
  await loadRecords();
}
async function loadOverview() {
  const sequence = ++state.sequence;
  $('overview-refresh').disabled = true;
  $('overview-updated').textContent = '正在读取运营数据…';
  empty($('recent-requests'), '正在读取学习需求');
  empty($('recent-issues'), '正在读取问题反馈');
  try {
    const data = await api('/api/admin/overview');
    if (sequence !== state.sequence) return;
    $('overview-counts').replaceChildren();
    for (const [key, label] of [['users', '注册用户'], ['requests', '学习需求'], ['runs', '生成记录'], ['issues', '问题反馈'], ['openIssues', '待处理问题'], ['failedRuns', '生成失败']]) {
      const item = document.createElement('div'); item.className = 'count-item';
      item.append(text('dt', label), text('dd', Number.isFinite(Number(data.counts?.[key])) ? Number(data.counts[key]).toLocaleString('zh-CN') : '—'));
      $('overview-counts').append(item);
    }
    recent($('recent-requests'), data.recentRequests || [], 'request');
    recent($('recent-issues'), data.recentIssues || [], 'issue');
    $('overview-updated').textContent = `最近更新 ${date(new Date().toISOString())}`;
    $('model-note').classList.toggle('ready', Boolean(data.modelConfigured));
    $('model-note').textContent = data.modelConfigured ? '教学模型已配置。生成结果以实际记录为准。' : '教学模型尚未接通；学习需求与问题反馈仍可整理归档。';
  } catch (error) {
    if (sequence !== state.sequence) return;
    $('overview-updated').textContent = '数据暂未加载';
    empty($('recent-requests'), '暂时无法读取', '点击“刷新数据”重试。');
    empty($('recent-issues'), '暂时无法读取', '点击“刷新数据”重试。');
    handleError(error);
  } finally { $('overview-refresh').disabled = false; }
}
function recent(container, rows, kind) {
  if (!rows.length) return empty(container, kind === 'request' ? '还没有学习需求' : '还没有问题反馈', kind === 'request' ? '学生提交目标后，会在这里留下记录。' : '学生反馈的内容与生成问题会在这里汇集。');
  container.replaceChildren();
  for (const row of rows) {
    const item = document.createElement('article'); item.className = 'recent-item';
    const main = document.createElement('div'); main.className = 'recent-item-main';
    const title = text(kind === 'issue' ? 'button' : 'div', row.goal || row.description || '未命名记录', 'recent-item-title');
    if (kind === 'issue') { title.type = 'button'; title.addEventListener('click', () => openIssue(row.id)); }
    main.append(title, text('p', `${date(row.created_at)} · ${row.user_name || row.user_email || row.user_id || row.id}`));
    item.append(main, badge(row.status)); container.append(item);
  }
}
const columns = {
  creations:[['student_name','学生'],['point_title','知识点'],['title','作品'],['version','版本'],['prediction','最初猜想'],['reflection','独立解释'],['change_note','修改说明'],['output_text','图解内容'],['created_at','保存时间']],
  tools:[['student_name','学生'],['point_title','知识点'],['mode','实践方式'],['goal','实践目标'],['status','状态'],['reflection','操作记录'],['output_text','作品与过程'],['created_at','创建时间']],
  requests: [['goal', '学习目标'], ['baseline', '已有基础'], ['minutes', '每日时间'], ['user_id', '用户'], ['status', '状态'], ['created_at', '提交时间']],
  runs: [['id', '生成编号'], ['request_id', '关联需求'], ['stage', '教学阶段'], ['status', '生成状态'], ['model', '模型与版本'], ['output_text', '生成内容与问题'], ['created_at', '创建时间']],
  issues: [['description', '原始问题'], ['category', '分类'], ['priority', '优先级'], ['status', '处理状态'], ['version', '版本'], ['updated_at', '最近更新'], ['action', '操作']],
  users: [['name', '称呼'], ['email', '邮箱'], ['role', '角色'], ['status', '账号状态'], ['course_count','学习目标'],['last_answer_at','最近有效作答'],['open_followups','待跟进'],['profile','学情']],
  career:[['student_name','学生'],['kind','记录类型'],['headline','探索观察'],['instrument_name','测试题目'],['created_at','记录时间'],['profile','查看结果']],
  followups:[['student_name','学生'],['goal','课程目标'],['content','跟进计划'],['due_date','回看日期（北京）'],['status','状态'],['created_at','创建时间'],['profile','学情与跟进']]
};
function renderRows() {
  const view = state.view;
  const heading = document.createElement('tr');
  for (const [, label] of columns[view]) { const th = text('th', label); th.scope = 'col'; heading.append(th); }
  $('records-head').replaceChildren(heading);
  $('records-body').replaceChildren();
  if (!state.rows.length) {
    const tr = document.createElement('tr'); const td = document.createElement('td'); td.colSpan = columns[view].length;
    empty(td, '没有找到相关记录', '可以换一个搜索词，或查看全部状态。'); tr.append(td); $('records-body').append(tr);
  }
  for (const row of state.rows) {
    const tr = document.createElement('tr');
    for (const [key] of columns[view]) {
      const td = document.createElement('td');
      if(key==='profile'){
        const button=text('button','查看与跟进','text-button');button.type='button';button.addEventListener('click',()=>view==='career'?openCareer(row.student_id,row.id):openStudent(view==='followups'?{id:row.student_id,name:row.student_name,email:row.student_email}:row,view==='followups'?row.request_id:null));td.append(button);
      } else if(key==='last_answer_at'&&!row[key])td.textContent='尚无有效作答';
      else if(view==='followups'&&key==='status')td.append(text('span',row.status==='open'?'待跟进':'已完成','status-badge'));
      else if (key === 'action') {
        const button = text('button', '查看与修正', 'text-button'); button.type = 'button'; button.addEventListener('click', () => openIssue(row.id)); td.append(button);
      } else if (key === 'status' || key === 'priority') td.append(badge(row[key]));
      else if (key.endsWith('_at')) { td.className = 'cell-date'; td.textContent = date(row[key]); td.title = row[key] || ''; }
      else if (key === 'output_text') {
        td.className = 'cell-main';
        const content = row.output_text || row.error_message;
        if (content) {
          const details = document.createElement('details');
          details.append(text('summary', row.output_text ? '查看生成内容' : '查看失败原因'));
          if(view==='creations'&&row.output_text){const diagram=creationDiagram(row.title,JSON.parse(row.output_text));diagram.style.width='100%';diagram.style.minWidth='240px';details.firstElementChild.textContent='查看图解内容';details.append(diagram);}
          else if(view==='tools'&&row.output_text){for(const asset of JSON.parse(row.output_text)){const link=text('a','下载 '+asset.name,'text-button');link.href='/api/learning-tools/tasks/'+row.id+'/artifacts/'+asset.id;link.download=asset.name;details.append(link,document.createElement('br'));}}
          else{const body = text('p', content); body.style.whiteSpace = 'pre-wrap'; body.style.marginTop = '10px'; details.append(body);}td.append(details);
        } else td.append(text('span', '尚无输出'));
        if (row.input_json) {
          const details = document.createElement('details'); details.append(text('summary', '查看原始输入')); const input = text('p', row.input_json); input.style.whiteSpace = 'pre-wrap'; input.style.marginTop = '10px'; details.append(input); td.append(details);
        }
      } else if (key === 'model') { td.textContent = row.model || '未配置'; td.append(text('small', row.prompt_version, 'cell-text')); }
      else if (key === 'minutes') td.textContent = `${row.minutes} 分钟`;
      else if (key === 'stage') td.textContent = row.stage === 'teaching' ? '知识讲解' : labels[row.stage] || row.stage || '—';
      else if (['goal', 'baseline', 'description', 'email','content','student_name','headline','instrument_name','point_title','reflection','prediction','change_note','title'].includes(key)) { td.className = 'cell-main'; const value = text('span', row[key], 'cell-text'); value.title = row[key] || ''; td.append(value); }
      else { td.textContent = labels[row[key]] || (key === 'version' ? `v${row[key]}` : row[key]) || '—'; if (key === 'id' || key.endsWith('_id')) { td.className = 'cell-id'; td.title = row[key] || ''; } }
      tr.append(td);
    }
    $('records-body').append(tr);
  }
  $('record-range').textContent = `已显示 ${state.rows.length} 条记录`;
  $('load-more').hidden = !state.cursor;
}
function openCareer(studentId,assessmentId,back=null){
  $('student-records-list').hidden=true;$('student-profile-panel').hidden=true;$('career-detail-panel').hidden=false;
  const target=document.createElement('div');$('career-admin-explorer').replaceChildren(target);
  const explorer=createCareerExplorer(target,{studentId,onAuthError:status=>handleError({status}),onFollowup:(requestId,student)=>openStudent(student,requestId)});
  $('career-detail-back').onclick=()=>{ $('career-detail-panel').hidden=true;if(back)back();else $('student-records-list').hidden=false; };
  explorer.load(assessmentId);explorer.focus();$('career-detail-panel').scrollIntoView({block:'start',behavior:'instant'});
}
function openStudent(student,requestId=null){
  $('career-detail-panel').hidden=true;
  $('student-records-list').hidden=true;$('student-profile-panel').hidden=false;
  $('student-profile-identity').textContent=student.name+(student.email?' · '+student.email:'');
  const target=document.createElement('div');$('student-learning-profile').replaceChildren(target);$('student-profile-back').textContent='返回列表';
  const profile=createLearningProfile(target,{studentId:student.id,onAuthError:status=>handleError({status}),onCareer:assessment=>openCareer(student.id,assessment?.id,()=>{$('student-profile-panel').hidden=false;})});profile.load(requestId);profile.focus();$('student-profile-panel').scrollIntoView({block:'start',behavior:'instant'});
}
$('student-profile-back').addEventListener('click',()=>{$('student-profile-panel').hidden=true;$('student-records-list').hidden=false;loadRecords();$('record-search').focus();});
async function loadRecords(append = false) {
  const sequence = ++state.sequence;
  const view = state.view;
  const query = new URLSearchParams({ q: $('record-search').value.trim(), status: $('record-status').value, limit: '30' });
  if (append && state.cursor) query.set('cursor', state.cursor);
  $('record-summary').textContent = '正在读取记录…';
  $('load-more').disabled = true;
  $('filter-form').querySelector('button').disabled = true;
  if (!append) { state.rows = []; state.cursor = null; $('records-body').replaceChildren(); $('records-head').replaceChildren(); $('load-more').hidden = true; $('record-range').textContent = ''; }
  try {
    const data = await api(`/api/admin/${view}?${query}`);
    if (sequence !== state.sequence) return;
    state.rows = append ? [...state.rows, ...data.items] : data.items;
    state.cursor = data.nextCursor || null;
    renderRows();
    $('record-summary').textContent = state.rows.length ? '按创建时间倒序排列，当前每批最多 30 条。' : '当前筛选下暂无记录。';
    announce();
  } catch (error) {
    if (sequence !== state.sequence) return;
    $('record-summary').textContent = '读取失败，请点击“查询”重试。'; handleError(error);
  } finally { $('load-more').disabled = false; $('filter-form').querySelector('button').disabled = false; }
}
async function openIssue(id, reopen = true) {
  const sequence = ++state.issueSequence;
  state.issue = null;
  $('issue-detail').hidden = true;
  message('issue-message', '正在读取问题与修正历史…');
  $('issue-meta').textContent = id;
  if (reopen && !$('issue-drawer').open) $('issue-drawer').showModal();
  try {
    const data = await api(`/api/admin/issues/${encodeURIComponent(id)}`);
    if (!$('issue-drawer').open || sequence !== state.issueSequence) return;
    state.issue = data.issue;
    const issue = data.issue;
    $('issue-meta').textContent = `${issue.id} · v${issue.version} · ${date(issue.created_at)}`;
    $('issue-original').textContent = issue.description;
    $('issue-resolution').value = issue.resolution || '';
    $('issue-status').value = issue.status;
    $('issue-priority').value = issue.priority;
    $('issue-category').value = issue.category;
    $('issue-context').replaceChildren();
    for (const [label, value] of [['反馈用户', issue.user_id], ['关联需求', issue.request_id], ['关联生成', issue.run_id], ['期望结果', issue.expected_result]]) {
      if (value) $('issue-context').append(text('dt', label), text('dd', value));
    }
    $('issue-revisions').replaceChildren();
    if (!data.revisions?.length) empty($('issue-revisions'), '还没有修正记录', '保存后会生成新的版本，保留修改前后的内容。');
    for (const revision of data.revisions || []) {
      const details = document.createElement('details'); details.className = 'revision-row';
      details.append(text('summary', `v${revision.from_version} → v${revision.to_version} · ${date(revision.created_at)}`));
      let before = {}, after = {};
      try { before = JSON.parse(revision.before_json || '{}'); after = JSON.parse(revision.after_json || '{}'); } catch {
        before.resolution = revision.before_json || '无法读取原版本';
        after.resolution = revision.after_json || '无法读取新版本';
      }
      details.append(text('small', `操作人：${revision.actor_id || '—'}`));
      details.append(text('p', `原修正：\n${before.resolution || '尚未填写'}\n\n修改后：\n${after.resolution || '尚未填写'}`));
      details.append(text('small', `处理状态：${labels[before.status] || before.status || '—'} → ${labels[after.status] || after.status || '—'}；优先级：${labels[after.priority] || after.priority || '—'}`));
      $('issue-revisions').append(details);
    }
    $('issue-detail').hidden = false;
    message('issue-message');
  } catch (error) { message('issue-message', `${error.message} 请关闭后重试。`); if ([401, 403].includes(error.status)) { $('issue-drawer').close(); handleError(error); } }
}
async function saveIssue(event) {
  event.preventDefault();
  if (!state.issue) return;
  const issue = state.issue;
  $('issue-save').disabled = true;
  message('issue-message', '正在保存修正…');
  try {
    await api(`/api/admin/issues/${encodeURIComponent(issue.id)}`, { method: 'PATCH', body: JSON.stringify({ status: $('issue-status').value, category: $('issue-category').value, priority: $('issue-priority').value, resolution: $('issue-resolution').value.trim(), expectedVersion: issue.version }) });
    await openIssue(issue.id, false);
    message('issue-message', '修正已保存，版本记录已更新。', true);
    if (state.view === 'issues') await loadRecords();
    else if (state.view === 'overview') await loadOverview();
  } catch (error) {
    message('issue-message', error.status === 409 ? '这条问题已被其他管理员更新。你的内容仍保留在输入框中；请先复制需要保留的内容，再点“重新读取”核对新版本。' : error.message);
    if ([401, 403].includes(error.status)) { $('issue-drawer').close(); handleError(error); }
  } finally { $('issue-save').disabled = false; }
}
async function downloadExport(next = false) {
  const type = $('export-type').value;
  const query = new URLSearchParams({ type, format: 'jsonl' });
  if (next && state.exportCursor) query.set('cursor', state.exportCursor);
  $('export-button').disabled = true; $('export-next').disabled = true;
  message('export-message', '正在准备这一批记录…');
  try {
    const response = await fetch(`/api/admin/export?${query}`, { credentials: 'same-origin' });
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok) {
      const data = contentType.includes('application/json') ? await response.json() : {};
      throw Object.assign(new Error(data.message || '导出失败，请稍后重试。'), { status: response.status });
    }
    if (contentType.includes('text/html')) throw new Error('数据导出服务尚未连接。');
    let payload;
    let nextCursor = response.headers.get('x-next-cursor') || response.headers.get('next-cursor');
    if (contentType.includes('application/json') && !contentType.includes('jsonl') && !contentType.includes('ndjson')) {
      const data = await response.json();
      if (!Array.isArray(data.items)) throw new Error('导出格式不正确，请联系站点负责人。');
      payload = data.items.map(row => JSON.stringify(row)).join('\n');
      nextCursor = data.nextCursor || null;
    } else payload = await response.text();
    const blob = new Blob([payload], { type: 'application/x-ndjson;charset=utf-8' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `xingkong-${type}-${new Date().toISOString().slice(0, 10)}.jsonl`; link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    state.exportCursor = nextCursor || null;
    $('export-next').hidden = !state.exportCursor;
    const rows = payload.trim() ? payload.trim().split('\n').length : 0;
    message('export-message', `这一批已下载，共 ${rows} 条。${nextCursor ? '仍有后续记录，可继续下载下一批。' : '本次查询没有后续批次。'}`, true);
  } catch (error) { message('export-message', error.message); if ([401, 403].includes(error.status)) handleError(error); }
  finally { $('export-button').disabled = false; $('export-next').disabled = false; }
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => selectView(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => selectView(button.dataset.go)));
$('overview-refresh').addEventListener('click', loadOverview);
$('filter-form').addEventListener('submit', event => { event.preventDefault(); loadRecords(); });
$('load-more').addEventListener('click', () => loadRecords(true));
$('access-retry').addEventListener('click', checkAccess);
$('issue-close').addEventListener('click', () => $('issue-drawer').close());
$('issue-form').addEventListener('submit', saveIssue);
$('issue-reload').addEventListener('click', () => { if (state.issue) openIssue(state.issue.id, false); });
$('issue-drawer').addEventListener('close', () => { state.issue = null; state.issueSequence++; });
$('export-form').addEventListener('submit', event => { event.preventDefault(); state.exportCursor = null; downloadExport(); });
$('export-next').addEventListener('click', () => downloadExport(true));
$('export-type').addEventListener('change', () => { state.exportCursor = null; $('export-next').hidden = true; message('export-message'); });
$('logout').addEventListener('click', async () => {
  $('logout').disabled = true;
  try { await api('/api/auth/logout', { method: 'POST', body: '{}' }); location.href = '/'; }
  catch (error) { handleError(error); $('logout').disabled = false; }
});
$('setup-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button'); button.disabled = true;
  message('setup-message', '正在创建管理员…');
  const data = Object.fromEntries(new FormData(form));
  try {
    await api('/api/admin/setup', { method: 'POST', body: JSON.stringify(data) });
    form.reset();
    message('setup-message', '管理员账号已创建，正在确认登录状态。', true);
    await checkAccess();
  } catch (error) { message('setup-message', error.message); }
  finally { form.elements.token.value = ''; button.disabled = false; }
});
checkAccess();
