import {projectFields,projectId,publishableProject,projectLanguages} from '../dist/project-model.js';
const fail=(status,message)=>{throw Object.assign(new Error(message),{status,code:'project_error'});};
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const query=(db,sql,values=[])=>db.prepare(sql).bind(...values);
const fields='id,title,author_name,language,summary,learning_goal,demo_url,source_url,status,version,created_at,updated_at,published_at';
function visible(row,user,includeCode=false){
  const result=Object.fromEntries(fields.split(',').map(key=>[key,row[key]]));
  if(includeCode)result.code=row.code;
  result.canEdit=user?.id===row.user_id;
  result.canWithdraw=row.status==='published'&&(result.canEdit||user?.role==='admin');
  return result;
}
export async function projectsApi(request,db,user,input,log=async()=>{}){
  const url=new URL(request.url),parts=url.pathname.split('/').filter(Boolean),id=parts[2],action=parts[3],method=request.method;
  const mine=url.searchParams.get('mine')==='1';
  if(method==='GET'&&!id){
    if(mine&&!user)fail(401,'请先登录查看自己的作品。');
    const page=Number(url.searchParams.get('page')||1),size=Number(url.searchParams.get('limit')||12);
    if(!Number.isInteger(page)||page<1||page>1000||!Number.isInteger(size)||size<1||size>20)fail(400,'分页参数不正确。');
    const language=url.searchParams.get('language')||'',term=(url.searchParams.get('q')||'').trim();
    if((language&&!Object.hasOwn(projectLanguages,language))||term.length>80)fail(400,'请检查筛选条件。');
    const where=[mine?'user_id=?':"status='published'"],values=mine?[user.id]:[];
    if(language){where.push('language=?');values.push(language);}
    if(term){where.push("(title LIKE ? ESCAPE '\\' OR summary LIKE ? ESCAPE '\\' OR learning_goal LIKE ? ESCAPE '\\')");const pattern='%'+term.replace(/[\\%_]/g,'\\$&')+'%';values.push(pattern,pattern,pattern);}
    const clause=where.join(' AND '),total=await query(db,'SELECT COUNT(*) AS n FROM published_projects WHERE '+clause,values).first();
    const rows=await query(db,'SELECT '+fields+',user_id FROM published_projects WHERE '+clause+' ORDER BY '+(mine?'updated_at':'published_at')+' DESC,id DESC LIMIT ? OFFSET ?',[...values,size,(page-1)*size]).all();
    return json({items:rows.results.map(row=>visible(row,user)),total:total.n,page,pageSize:size,hasMore:page*size<total.n});
  }
  if(!id&&method==='POST'){
    if(!user)fail(401,'请先登录保存作品。');
    if(!projectId(input?.id))fail(400,'作品编号不正确，请重新打开发布页面。');
    const data=projectFields(input),keys=Object.keys(data),timestamp=new Date().toISOString();
    const inserted=await query(db,"INSERT OR IGNORE INTO published_projects(id,user_id,"+keys.join(',')+",created_at,updated_at) VALUES (?,?"+keys.map(()=>',?').join('')+",?,?)",[input.id,user.id,...keys.map(key=>data[key]),timestamp,timestamp]).run();
    const row=await query(db,'SELECT * FROM published_projects WHERE id=?',[input.id]).first();
    if(row.user_id!==user.id)fail(404,'没有找到你的作品。');
    if(!inserted.meta.changes&&(row.status!=='draft'||keys.some(key=>row[key]!==data[key])))fail(409,'此草稿已在另一处保存，请重新打开后核对。');
    if(inserted.meta.changes)await log('project.saved',row.id,{version:row.version});
    return json({item:visible(row,user,true)},inserted.meta.changes?201:200);
  }
  if(!projectId(id)||parts.length>4)fail(404,'没有找到这个作品。');
  const row=await query(db,'SELECT * FROM published_projects WHERE id=?',[id]).first();
  if(method==='GET'&&!action){
    if(!row||(row.status!=='published'&&row.user_id!==user?.id))fail(404,'这个作品未公开或已撤回。');
    return json({item:visible(row,user,true)});
  }
  if(!user)fail(401,'请先登录管理作品。');
  if(!row||(row.user_id!==user.id&&!(action==='withdraw'&&row.status==='published'&&user.role==='admin')))fail(404,'没有找到可管理的作品。');
  const version=input?.version;
  if(!Number.isSafeInteger(version)||version<1)fail(400,'作品版本不正确，请重新打开后重试。');
  if(version!==row.version)fail(409,'作品已在另一处更新。你的输入仍在编辑区，请核对后重试。');
  let result;
  const timestamp=new Date().toISOString();
  if(method==='PUT'&&!action){
    if(row.status!=='draft')fail(409,'请先撤回为草稿，再编辑作品。');
    const data=projectFields(input),keys=Object.keys(data);
    result=await query(db,'UPDATE published_projects SET '+keys.map(key=>key+'=?').join(',')+",updated_at=?,version=version+1 WHERE id=? AND user_id=? AND version=? AND status='draft'",[...keys.map(key=>data[key]),timestamp,id,user.id,version]).run();
  }else if(method==='POST'&&['publish','withdraw'].includes(action)){
    if(action==='publish'){if(row.status!=='draft')fail(409,'作品已经发布，请刷新查看。');publishableProject(row);}
    else if(row.status!=='published')fail(409,'作品已是草稿，请刷新查看。');
    result=await query(db,'UPDATE published_projects SET status=?,published_at=?,updated_at=?,version=version+1 WHERE id=? AND version=? AND status=?',[action==='publish'?'published':'draft',action==='publish'?timestamp:null,timestamp,id,version,row.status]).run();
  }else if(method==='DELETE'&&!action){
    if(row.status!=='draft')fail(409,'请先撤回作品，再删除草稿。');
    result=await query(db,"DELETE FROM published_projects WHERE id=? AND user_id=? AND version=? AND status='draft'",[id,user.id,version]).run();
  }else fail(405,'这个操作暂不支持。');
  if(!result.meta.changes)fail(409,'作品已更新，请重新读取后核对。');
  await log(method==='DELETE'?'project.deleted':action==='publish'?'project.published':action==='withdraw'?'project.withdrawn':'project.updated',id,{version:version+1});
  if(method==='DELETE')return json({deleted:true});
  return json({item:visible(await query(db,'SELECT * FROM published_projects WHERE id=?',[id]).first(),user,true)});
}
