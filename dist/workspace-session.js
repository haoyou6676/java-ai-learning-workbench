export async function openWorkspace(){
  const result=await fetch('/api/auth/session',{credentials:'same-origin'});if(!result.ok)throw Error('账号服务暂时不可用，请刷新重试。');const {user}=await result.json();
  if(!user){const view=new URLSearchParams(location.search).get('view'),next=['hub','todo','focus','timetable','ledger','weather','question','revision','schools','papers','practice','wrongbook','materials','notes'].includes(view)?'/workspace.html?view='+view:'/workspace.html';location.replace('/login.html?'+new URLSearchParams({next}));return {user:null,storageKey:'unused-workspace',initial:null,queue:()=>{}};}
  const storageKey='xingkong-workspace-'+user.id,metaKey=storageKey+'-sync';let cached=null,meta={};try{cached=JSON.parse(localStorage.getItem(storageKey));meta=JSON.parse(localStorage.getItem(metaKey))||{};}catch{}
  let version=0,enabled=true,initial=cached,sequence=0,pending=null,timer=null,inFlight=false;
  const notice=text=>{const node=document.getElementById('save-notice');if(node)node.textContent=text;};
  try{const response=await fetch('/api/workspace/state',{credentials:'same-origin'});if(!response.ok)throw Error();const remote=await response.json();version=remote.version;if(meta.dirty&&cached&&meta.baseVersion!==version&&remote.data){enabled=false;notice('云端另有更新。本页未同步内容已保留，请导出后再刷新核对。');}else if(!meta.dirty||!cached)initial=remote.data||cached;}
  catch{enabled=false;notice('云端暂时连接不上，本页内容仍保存在此浏览器，请勿清除浏览器数据。');}
  const mark=dirty=>{try{localStorage.setItem(metaKey,JSON.stringify({baseVersion:version,dirty}));}catch{}};
  async function flush(){if(!enabled||pending===null||inFlight)return;inFlight=true;const current=sequence,payload=pending;pending=null;try{const response=await fetch('/api/workspace/state',{method:'PUT',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({version,data:payload})});const data=await response.json();if(!response.ok){if(response.status===409||response.status===401)enabled=false;throw Error(data.message||'云端保存暂未完成。');}version=data.version;mark(sequence!==current);notice(sequence===current?'已保存到你的账号':'正在保存最新修改…');}
    catch(error){mark(true);notice(error.message||'本页内容已保留在此浏览器，云端暂未同步。');}
    finally{inFlight=false;if(pending!==null&&enabled)timer=setTimeout(flush,600);}}
  return {user,storageKey,initial,queue(data){sequence++;pending=JSON.parse(JSON.stringify(data));mark(true);clearTimeout(timer);if(enabled){notice('已在本机保留，正在同步账号…');timer=setTimeout(flush,1000);}}};
}
