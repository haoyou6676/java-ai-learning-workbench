import {lessonPoints} from './assessments.mjs';

const fail=(status,message,code='learning_tools_error')=>Object.assign(new Error(message),{status,code});
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const sql=(db,query,values=[])=>db.prepare(query).bind(...values);
const stamp=()=>new Date().toISOString();
const modes=['cad','image','video'],active=['dispatching','queued','running'];
const mimeKinds={'model/gltf-binary':'model','image/png':'image','image/jpeg':'image','image/webp':'image','video/mp4':'video','video/webm':'video','text/vtt':'caption','audio/mpeg':'audio','audio/wav':'audio'};
const maximum=mime=>mime.startsWith('video/')?200*1024*1024:20*1024*1024;
function string(value,max,required=false){if(typeof value!=='string'||value.length>max||(required&&!value.trim()))throw fail(400,'请检查实践需求的内容和长度。');return value.trim();}
function service(env){
  if(!env.LEARNING_TOOLS_BASE_URL||!env.LEARNING_TOOLS_API_KEY)return null;
  try{const base=new URL(env.LEARNING_TOOLS_BASE_URL);if(base.protocol!=='https:'||base.username||base.password||base.search||base.hash)throw Error();base.pathname=base.pathname.replace(/\/?$/,'/');return base;}catch{throw fail(503,'学校生成服务的地址尚未配置完成。','tools_unconfigured');}
}
async function remote(env,path,options={}){
  const base=service(env);if(!base)throw fail(503,'学校算力服务待接入，已保存的实践需求不会丢失。','tools_unconfigured');
  try{return await fetch(new URL(path,base),{...options,redirect:'error',signal:options.signal||AbortSignal.timeout(12000),headers:{Authorization:'Bearer '+env.LEARNING_TOOLS_API_KEY,'Content-Type':'application/json',...options.headers}});}catch{throw fail(503,'学校生成服务暂未响应，需求已保留。请稍后刷新或重试提交。','tools_unreachable');}
}
async function smallJson(response){
  if(!response.ok)throw fail(502,'学校生成服务尚未返回可用结果，请稍后重试。','tools_response');
  const reader=response.body?.getReader();if(!reader)throw fail(502,'学校生成服务返回了空内容。');let length=0;const chunks=[];
  try{for(;;){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>131072)throw Error();chunks.push(value);}const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}return JSON.parse(new TextDecoder().decode(bytes));}catch{await reader.cancel().catch(()=>{});throw fail(502,'学校生成服务返回的内容不符合接口约定。','tools_invalid_result');}
}
export async function learningToolsStatus(env){
  try{if(!service(env))return {configured:false,connected:false,modes:[],message:'学校算力服务待接入。现在可以保存实践需求，并试用三维观察演示。'};const data=await smallJson(await remote(env,'v1/capabilities'));if(data.version!==1||!Array.isArray(data.modes))throw Error();const available=modes.filter(mode=>data.modes.includes(mode));return {configured:true,connected:true,modes:available,message:available.length?'学校学习实践服务已连接。':'学校服务已连接，生成功能尚未开放。'};}catch{return {configured:Boolean(env.LEARNING_TOOLS_BASE_URL&&env.LEARNING_TOOLS_API_KEY),connected:false,modes:[],message:'学校生成服务暂不可用。可以先保存需求，稍后重试。'};}
}
async function task(db,user,id,readOnly=false){const row=await sql(db,readOnly&&user.role==='admin'?'SELECT * FROM learning_tool_tasks WHERE id=?':'SELECT * FROM learning_tool_tasks WHERE id=? AND user_id=?',readOnly&&user.role==='admin'?[id]:[id,user.id]).first();if(!row)throw fail(404,'没有找到你的实践任务。');return row;}
export function validateToolResult(data,row){
  if(!data||data.taskId!==row.id||!['queued','running','completed','failed'].includes(data.status))throw fail(502,'实践任务的返回内容不完整。','tools_invalid_result');
  const progress=data.progress==null?null:data.progress;if(progress!==null&&(!Number.isInteger(progress)||progress<0||progress>100))throw fail(502,'实践进度的格式不正确。');
  if(!Array.isArray(data.artifacts)||data.artifacts.length>8)throw fail(502,'实践作品列表的格式不正确。');
  const seen=new Set(),artifacts=data.artifacts.map(asset=>{
    if(!asset||typeof asset.id!=='string'||!/^[a-zA-Z0-9_-]{1,64}$/.test(asset.id)||seen.has(asset.id)||!mimeKinds[asset.mimeType]||!Number.isInteger(asset.sizeBytes)||asset.sizeBytes<1||asset.sizeBytes>maximum(asset.mimeType))throw fail(502,'实践作品的格式或大小暂不支持。');
    seen.add(asset.id);return {id:asset.id,name:string(asset.name,100,true),mimeType:asset.mimeType,kind:mimeKinds[asset.mimeType],sizeBytes:asset.sizeBytes};
  });
  const primary={cad:'model',image:'image',video:'video'}[row.mode];if(data.status==='completed'&&!artifacts.some(asset=>asset.kind===primary))throw fail(502,'生成服务尚未提供本次实践需要的作品。');
  // Status is monotonic; late responses must not roll a finished job back into the queue.
  const rank={dispatching:0,queued:1,running:2,completed:3,failed:3};if(rank[data.status]<rank[row.status])return null;
  return {status:data.status,phase:string(data.phase||'',100),progress,artifacts,error:data.status==='failed'?'这次生成没有完成。需求和已有操作记录已保留，可以复制需求重新尝试。':''};
}
async function update(db,user,row,response,audit){
  const result=validateToolResult(await smallJson(response),row);if(!result)return await task(db,user,row.id,true);
  if(result.status===row.status&&result.phase===row.phase&&result.progress===row.progress&&JSON.stringify(result.artifacts)===row.artifacts_json&&result.error===row.error_message)return row;
  const allowed=result.status==='queued'?['dispatching','queued']:result.status==='running'?['dispatching','queued','running']:active;
  const mutations=[sql(db,`UPDATE learning_tool_tasks SET status=?,phase=?,progress=CASE WHEN ? IS NULL THEN progress WHEN progress IS NULL OR ?>=progress THEN ? ELSE progress END,artifacts_json=?,error_message=?,updated_at=? WHERE id=? AND status IN (${allowed.map(()=>'?').join(',')})`,[result.status,result.phase,result.progress,result.progress,result.progress,JSON.stringify(result.artifacts),result.error,stamp(),row.id,...allowed])];
  if(result.status!==row.status)mutations.push(audit(db,user.id,'learning_tool.status','learning_tool',row.id,{status:result.status}));
  await db.batch(mutations);return await task(db,user,row.id,true);
}
async function artifactResponse(env,row,asset,request){
  const range=request.headers.get('Range');if(range&&(!/^bytes=\d*-\d*$/.test(range)||range==='bytes=-'||range.length>80))throw fail(416,'请使用单段文件读取。');
  const response=await remote(env,`v1/learning-tasks/${row.id}/artifacts/${asset.id}`,{signal:request.signal,headers:range?{Range:range}:{}});
  if(response.status===416)return new Response(null,{status:416,headers:{'Cache-Control':'no-store'}});
  if(![200,206].includes(response.status)||!response.body)throw fail(502,'作品暂时无法读取，请稍后重试。');
  const length=Number(response.headers.get('Content-Length'));if(length>maximum(asset.mimeType)){await response.body.cancel();throw fail(502,'作品文件超过当前支持的大小。');}
  const headers=new Headers({'Content-Type':asset.mimeType,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Disposition':'inline'});
  for(const key of ['Content-Length','Content-Range','Accept-Ranges'])if(response.headers.has(key))headers.set(key,response.headers.get(key));
  let received=0;const stream=response.body.pipeThrough(new TransformStream({transform(chunk,controller){received+=chunk.byteLength;if(received>maximum(asset.mimeType))throw Error('Artifact exceeds size limit');controller.enqueue(chunk);}}));
  return new Response(stream,{status:response.status,headers});
}
export async function learningToolsApi(request,env,user,input,context,audit){
  const db=env.DB,path=new URL(request.url).pathname,method=request.method;
  if(path==='/api/learning-tools/status'&&method==='GET')return json(await learningToolsStatus(env));
  if(path==='/api/learning-tools/tasks'&&method==='POST'){
    const uuid=input.taskId;if(typeof uuid!=='string'||!/[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}/i.test(uuid)||uuid.length!==36)throw fail(400,'实践任务编号不正确。');
    const {row,lesson}=context,point=input.knowledgePoint,points=lessonPoints(lesson);
    if(!modes.includes(input.mode)||!Number.isInteger(point)||point<0||point>=points.length)throw fail(400,'请选择本章的知识点和实践方式。');
    const goal=string(input.goal,1200,true),constraints=string(input.constraints||'',1200),attempt=string(input.attempt||'',1200);
    const previous=await sql(db,'SELECT * FROM learning_tool_tasks WHERE id=?',[uuid]).first();
    if(previous){if(previous.user_id!==user.id||previous.lesson_id!==row.id||previous.mode!==input.mode||previous.knowledge_point!==point||previous.goal!==goal||previous.constraints!==constraints||JSON.parse(previous.input_json).attempt!==attempt)throw fail(409,'任务编号已使用，请重新保存本次需求。');return json({task:previous});}
    const sections=lesson.sections.filter((section,index)=>(section.knowledgePoint??index)===point).map(section=>({title:section.title,text:section.text.slice(0,12000),example:(section.example||'').slice(0,4000)}));
    const snapshot={version:'learning-tools-v1',lessonTitle:lesson.title,pointTitle:points[point],sections,style:JSON.parse(row.input_json).style||lesson.style||'plain',sourceReferences:JSON.parse(row.sources_json||'[]').slice(0,8).map(source=>({title:source.title,url:source.url})),attempt};
    const time=stamp();
    await db.batch([sql(db,'INSERT INTO learning_tool_tasks(id,user_id,request_id,lesson_id,mode,knowledge_point,point_title,goal,constraints,input_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING',[uuid,user.id,row.request_id,row.id,input.mode,point,points[point],goal,constraints,JSON.stringify(snapshot),time,time]),audit(db,user.id,'learning_tool.created','learning_tool',uuid,{mode:input.mode,lessonId:row.id,knowledgePoint:point})]);
    return json({task:await task(db,user,uuid)},201);
  }
  const match=/^\/api\/learning-tools\/tasks\/([a-f0-9-]{36})(?:\/(start|artifacts)(?:\/([a-zA-Z0-9_-]{1,64}))?)?$/i.exec(path);if(!match)throw fail(404,'没有找到此实践接口。');
  let row=await task(db,user,match[1],method==='GET');
  if(match[2]==='artifacts'&&match[3]&&method==='GET'){
    const asset=JSON.parse(row.artifacts_json).find(asset=>asset.id===match[3]);if(row.status!=='completed'||!asset)throw fail(404,'这份作品尚不可用。');return await artifactResponse(env,row,asset,request);
  }
  if(!match[2]&&method==='PATCH'){
    const reflection=string(input.reflection,3000);await db.batch([sql(db,'UPDATE learning_tool_tasks SET reflection=?,updated_at=? WHERE id=?',[reflection,stamp(),row.id]),audit(db,user.id,'learning_tool.reflected','learning_tool',row.id)]);return json({task:await task(db,user,row.id)});
  }
  if(match[2]==='start'&&!match[3]&&method==='POST'){
    if(!['draft','dispatching'].includes(row.status))return json({task:row});
    const status=await learningToolsStatus(env);if(!status.modes.includes(row.mode))throw fail(503,status.message,'tools_unavailable');
    await sql(db,"UPDATE learning_tool_tasks SET status='dispatching',error_message='',updated_at=? WHERE id=? AND status='draft'",[stamp(),row.id]).run();
    row=await task(db,user,row.id);
    const payload={version:1,taskId:row.id,mode:row.mode,goal:row.goal,constraints:row.constraints,lesson:JSON.parse(row.input_json),outputRequirements:{cad:['自包含GLB模型','需分件的结构使用独立语义部件'],image:['知识点图解','清晰标注'],video:['围绕知识点的动态图解','中文配音','独立中文字幕VTT']}[row.mode]};
    try{return json({task:await update(db,user,row,await remote(env,`v1/learning-tasks/${row.id}`,{method:'PUT',headers:{'Idempotency-Key':row.id},body:JSON.stringify(payload)}),audit)});}catch(error){await sql(db,"UPDATE learning_tool_tasks SET error_message=?,updated_at=? WHERE id=? AND status='dispatching'",['提交结果尚未确认，可用原任务编号重试，不会重新创建一份需求。',stamp(),row.id]).run();throw error;}
  }
  if(!match[2]&&method==='GET'){
    if(active.includes(row.status)){
      const response=await remote(env,`v1/learning-tasks/${row.id}`);if(response.status===404&&row.status==='dispatching')return json({task:row});
      row=await update(db,user,row,response,audit);
    }
    return json({task:row});
  }
  throw fail(405,'此实践操作不受支持。');
}
