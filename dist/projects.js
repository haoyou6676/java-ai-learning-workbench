import {projectFields,projectId,projectLanguages,projectLimits,publishableProject} from './project-model.js';
import {learningIntentKey,learningSetupKey} from './learning-intent.js';
const $=id=>document.getElementById(id),content=$('project-content'),params=new URLSearchParams(location.search);
document.body.dataset.projectView=params.has('new')||params.has('edit')?'editor':params.has('project')?'detail':'gallery';
let user=null;
const element=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
function link(text,href,cls=''){const node=element('a',cls,text);node.href=href;return node;}
function button(text,action,cls='project-secondary'){const node=element('button',cls,text);node.type='button';node.addEventListener('click',action);return node;}
function status(text,error=false){$('projects-status').textContent=text;$('projects-status').dataset.error=String(error);}
async function api(path,{method='GET',data}={}){
  const response=await fetch(path,{method,credentials:'same-origin',headers:data?{'Content-Type':'application/json'}:{},...(data?{body:JSON.stringify(data)}:{}),signal:AbortSignal.timeout(20000)});
  let result;try{result=await response.json();}catch{throw Error('服务没有返回完整结果，请稍后重试。');}
  if(!response.ok)throw Object.assign(new Error(result.message||'暂时无法完成操作。'),{status:response.status});
  return result;
}
function requireUser(next){if(user)return true;location.assign('/login.html?next='+encodeURIComponent(next));return false;}
function languages(select,blank=false){if(blank)select.add(new Option('全部语言',''));for(const [id,label]of Object.entries(projectLanguages))select.add(new Option(label,id));}
function date(value){const d=new Date(value);return Number.isFinite(d.getTime())?d.toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'}):'';}
function metadata(item){const node=element('div','project-meta');for(const text of [projectLanguages[item.language],item.author_name,item.status==='draft'?'仅自己可见的草稿':date(item.published_at)])node.append(element('span','',text));return node;}
function clearDraft(id){try{localStorage.removeItem('xingkong-project-draft-v1:'+user.id+':'+id);const key='xingkong-project-draft-v1:'+user.id+':new',draft=JSON.parse(localStorage.getItem(key));if(draft?.id===id)localStorage.removeItem(key);}catch{}}
async function removeProject(item){
  if(!confirm('删除这个草稿？此操作不会删除课程或学习记录。'))return;
  try{await api('/api/projects/'+item.id,{method:'DELETE',data:{version:item.version}});clearDraft(item.id);location.assign('/projects.html?view=mine');}catch(error){status(error.message,true);}
}
async function withdraw(item){
  try{status('正在撤回公开展示…');await api('/api/projects/'+item.id+'/withdraw',{method:'POST',data:{version:item.version}});location.assign(item.canEdit?'/projects.html?project='+item.id:'/projects.html');}catch(error){status(error.message,true);}
}
function generateFromProject(item){
  try{sessionStorage.setItem(learningIntentKey,'我想系统学习'+projectLanguages[item.language]+'，围绕这些知识完成一个自己的小项目：'+item.learning_goal+'。请先了解我的基础，规划完整分层目录，再逐章学习和练习。');sessionStorage.removeItem(learningSetupKey);location.assign('/explore.html');}
  catch{status('浏览器暂时无法保留目标，可以把作品用到的知识复制到首页。',true);}
}
async function listProjects(mine){
  if(mine&&!requireUser('/projects.html?view=mine'))return;
  $('projects-title').textContent=mine?'我的学习作品':'作品广场';
  $('projects-description').textContent=mine?'草稿仅自己可见，发布后的作品可随时撤回。':'';
  if(!mine)$('projects-description').append(element('span','','看见别人怎样把知识用进项目，'),element('span','','也留下自己的学习成果。'));
  $(mine?'my-projects-link':'public-projects-link').setAttribute('aria-current','page');
  const form=element('form','projects-search');form.method='get';
  if(mine){const hidden=element('input');hidden.type='hidden';hidden.name='view';hidden.value='mine';form.append(hidden);}
  const search=element('label','','查找作品'),input=element('input');input.type='search';input.name='q';input.maxLength=80;input.value=params.get('q')||'';input.placeholder='作品名称或用到的知识';search.append(input);
  const category=element('label','','编程语言'),select=element('select');select.name='language';select.setAttribute('aria-label','筛选编程语言');languages(select,true);select.value=params.get('language')||'';category.append(select);
  const submit=element('button','project-secondary','查找');submit.type='submit';form.append(search,category,submit);content.append(form);
  const query=new URLSearchParams({page:params.get('page')||'1',q:input.value,language:select.value});if(mine)query.set('mine','1');
  const data=await api('/api/projects?'+query);status(data.total+' 个'+(mine?'作品与草稿':'公开作品'));
  if(!data.items.length){const filtered=Boolean(input.value.trim()||select.value),empty=element('section','projects-empty');empty.append(element('h2','',filtered?'没有找到匹配的作品':mine?'还没有自己的作品':'还没有公开的学习作品'),element('p','',filtered?'试试其他关键词，或切换编程语言。':'完成一段课程、做出一个小项目后，来分享你解决的问题、用到的知识和实现代码。'),link(filtered?'清除筛选':'整理我的第一个作品',filtered?'/projects.html'+(mine?'?view=mine':''):'/projects.html?new=1','project-secondary'));content.append(empty);}
  const list=element('div','projects-list');content.append(list);
  for(const item of data.items){
    const row=element('article','project-item'),main=element('div','project-item-main'),title=element('h2');row.dataset.projectId=item.id;
    title.append(link(item.title,'/projects.html?project='+item.id));main.append(title,metadata(item),element('p','project-summary',item.summary.length>180?item.summary.slice(0,180)+'…':item.summary));
    const knowledge=element('div','project-knowledge');knowledge.append(element('h3','','运用的知识'),element('p','',item.learning_goal.length>140?item.learning_goal.slice(0,140)+'…':item.learning_goal));
    const action=element('div','project-item-actions');action.append(link('查看作品 →','/projects.html?project='+item.id));
    if(item.canEdit&&item.status==='draft')action.append(link('编辑草稿','/projects.html?edit='+item.id));
    row.append(main,knowledge,action);list.append(row);
  }
  if(data.page>1||data.hasMore){const pager=element('nav','projects-pagination');pager.setAttribute('aria-label','作品分页');const pageLink=(number,text)=>{const q=new URLSearchParams(location.search);q.set('page',number);return link(text,'/projects.html?'+q);};if(data.page>1)pager.append(pageLink(data.page-1,'上一页'));pager.append(element('span','','第 '+data.page+' 页'));if(data.hasMore)pager.append(pageLink(data.page+1,'下一页'));content.append(pager);}
}
async function showProject(id){
  const item=(await api('/api/projects/'+id)).item;
  $('projects-title').textContent=item.title;$('projects-description').textContent=item.status==='draft'?'这是你的草稿，尚未公开。':'一个来自学习过程的编程作品。';
  document.title=item.title+' · 学习作品 · 仰望星空';$('new-project-link').textContent='新建作品';
  const article=element('article','project-detail');article.append(link('返回作品广场','/projects.html'),metadata(item),element('h2','','作品介绍'),element('p','project-body',item.summary),element('h2','','用到的知识'),element('p','project-body',item.learning_goal));
  const links=element('div','project-links');for(const [field,label]of [['demo_url','查看演示'],['source_url','查看源码']])if(item[field]){const a=link(label,item[field]);a.target='_blank';a.rel='noopener noreferrer ugc';links.append(a);}if(links.children.length)article.append(links);
  if(item.code){const details=element('details'),summary=element('summary','','查看代码 · '+item.code.split('\n').length+' 行'),pre=element('pre'),code=element('code','',item.code);pre.append(code);details.append(summary,pre);article.append(details);}
  article.append(button('围绕这些知识生成课程',()=>generateFromProject(item)));
  if(item.canEdit||item.canWithdraw){const manage=element('div','project-management');if(item.canEdit&&item.status==='draft')manage.append(link('编辑草稿','/projects.html?edit='+id),button('删除草稿',()=>removeProject(item)));if(item.canWithdraw)manage.append(button(item.canEdit?'撤回为草稿':'撤回公开展示',()=>withdraw(item)));article.append(manage);}
  content.append(article);status('');
}
function fieldValues(form){return Object.fromEntries([...Object.keys(projectLimits),'language'].map(key=>[key,form.elements.namedItem(key).value]));}
function fill(form,values){for(const key of [...Object.keys(projectLimits),'language']){const value=values?.[key];if(typeof value==='string'&&value.length<=(projectLimits[key]||30))form.elements.namedItem(key).value=value;}}
async function editProject(id){
  if(!requireUser(id?'/projects.html?view=mine':'/projects.html?new=1'))return;
  const existing=id?(await api('/api/projects/'+id)).item:null;
  if(existing&&(!existing.canEdit||existing.status!=='draft')){if(existing.canWithdraw){await showProject(id);status('先撤回为草稿，再修改公开作品。');return;}throw Error('只能编辑自己的作品草稿。');}
  $('projects-title').textContent=existing?'编辑作品草稿':'整理你的学习作品';$('projects-description').textContent='说清你做了什么、怎样实现，以及学到了哪些知识。';$('new-project-link').hidden=true;
  content.append($('project-editor-template').content.cloneNode(true));const form=$('project-editor'),message=$('project-form-message');languages(form.elements.namedItem('language'));
  let project=id||crypto.randomUUID(),version=existing?.version||0,key='xingkong-project-draft-v1:'+user.id+':'+(id||'new'),cached=null,busy=false;
  fill(form,existing||{language:Object.hasOwn(projectLanguages,params.get('language'))?params.get('language'):'java'});
  try{cached=JSON.parse(localStorage.getItem(key));}catch{}
  if(cached?.fields&&projectId(cached.id)){
    if(!existing||cached.id===id&&cached.version===version){project=cached.id;fill(form,cached.fields);message.textContent='已恢复这个浏览器中尚未提交的输入。';}
    else{message.textContent='账号里的草稿已有更新。本机另有未提交内容，恢复后请先核对再保存。';const recovery=button('恢复本机输入',()=>{fill(form,cached.fields);message.textContent='本机输入已恢复，请核对内容后再保存。';recovery.remove();});message.after(recovery);}
  }
  const remember=()=>{try{localStorage.setItem(key,JSON.stringify({id:project,version,fields:fieldValues(form)}));}catch{message.textContent='本机暂时不能保留输入，请保存到账号后再离开。';}};
  form.addEventListener('input',remember);form.addEventListener('change',remember);
  async function submit(publish){
    if(busy||!form.reportValidity())return;
    let data;try{data=projectFields(fieldValues(form));if(publish)publishableProject(data);}catch(error){message.textContent=error.message;return;}
    remember();busy=true;for(const control of form.querySelectorAll('input,textarea,select,button'))control.disabled=true;
    message.textContent=publish?'正在保存并发布作品…':'正在保存草稿…';
    try{
      const saved=(await api('/api/projects'+(version?'/'+project:''),{method:version?'PUT':'POST',data:{...data,id:project,version}})).item;
      const oldKey=key;version=saved.version;project=saved.id;key='xingkong-project-draft-v1:'+user.id+':'+project;history.replaceState(null,'','/projects.html?edit='+project);
      try{const old=JSON.parse(localStorage.getItem(oldKey));if(old?.id===project&&oldKey!==key)localStorage.removeItem(oldKey);}catch{}
      remember();
      if(publish){await api('/api/projects/'+project+'/publish',{method:'POST',data:{version}});clearDraft(project);location.assign('/projects.html?project='+project);return;}
      message.textContent='草稿已保存到账号，仅自己可见。';
    }catch(error){message.textContent=error.message+'\n当前输入仍在编辑区，可以核对后重试，或先导出草稿。';}
    finally{busy=false;for(const control of form.querySelectorAll('input,textarea,select,button'))control.disabled=false;}
  }
  form.addEventListener('submit',event=>{event.preventDefault();submit(true);});$('project-save').addEventListener('click',()=>submit(false));
  const exportDraft=button('导出当前草稿',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(fieldValues(form),null,2)],{type:'application/json;charset=utf-8'}));const a=link('下载草稿',url);a.download='学习作品草稿.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});form.querySelector('.project-form-actions').append(exportDraft);
  if(existing)form.append(button('删除草稿',()=>removeProject({...existing,version})));
  status('');
}
async function start(){
  try{
    user=(await api('/api/auth/session')).user;
    const id=params.get('project'),edit=params.get('edit');
    if(id||edit){if(!projectId(id||edit))throw Error('作品编号不正确，请返回作品广场。');if(edit)await editProject(edit);else await showProject(id);}
    else if(params.has('new'))await editProject(null);
    else await listProjects(params.get('view')==='mine');
  }catch(error){status(error.message,true);content.append(link('返回作品广场','/projects.html'));}
}
start();
