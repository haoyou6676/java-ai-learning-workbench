import {lessonPoints} from './assessments.mjs';

const fail=(status,message)=>Object.assign(new Error(message),{status,code:'learning_creation_error'});
const query=(db,sql,values=[])=>db.prepare(sql).bind(...values);
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const uuid=value=>typeof value==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value);
function text(value,max,required=true){if(typeof value!=='string'||value.length>max||(required&&!value.trim()))throw fail(400,'请检查作品内容：填写必需内容，并保持在标示的字数以内。');return value.trim();}

export async function learningCreationsApi(request,db,user,input,context,audit){
  const url=new URL(request.url),{row,lesson}=context;
  if(request.method==='GET'){
    const projectId=url.searchParams.get('projectId');
    if(projectId&&!uuid(projectId))throw fail(400,'作品编号不正确。');
    const result=projectId
      ?await query(db,'SELECT * FROM learning_creations WHERE user_id=? AND lesson_id=? AND project_id=? ORDER BY version DESC LIMIT 100',[user.id,row.id,projectId]).all()
      :await query(db,'SELECT c.* FROM learning_creations c WHERE c.user_id=? AND c.lesson_id=? AND c.version=(SELECT MAX(version) FROM learning_creations WHERE project_id=c.project_id) ORDER BY c.created_at DESC,c.id DESC LIMIT 30',[user.id,row.id]).all();
    return json({items:result.results});
  }
  if(request.method!=='POST')throw fail(405,'此创作操作不受支持。');
  if(!uuid(input.id)||!uuid(input.projectId)||!Number.isInteger(input.version)||input.version<0||input.version>=100)throw fail(400,'作品版本不正确，单份作品最多保存100个版本。');
  const point=input.knowledgePoint,points=lessonPoints(lesson);
  if(!Number.isInteger(point)||point<0||point>=points.length)throw fail(400,'请选择本章的知识点。');
  const document=input.document;
  if(!document||document.kind!=='concept-diagram-v1'||!Array.isArray(document.nodes)||document.nodes.length!==3||!Array.isArray(document.links)||document.links.length!==2)throw fail(400,'图解需要三个内容块与两条关系。');
  const clean={kind:'concept-diagram-v1',nodes:document.nodes.map(node=>text(node,64)),links:document.links.map(link=>text(link,16))};
  const values={title:text(input.title,60),prediction:text(input.prediction,1200),document_json:JSON.stringify(clean),reflection:text(input.reflection,2400),change_note:text(input.changeNote||'',800,false)};
  const same=record=>record.user_id===user.id&&record.project_id===input.projectId&&record.lesson_id===row.id&&record.knowledge_point===point&&record.version===input.version+1&&Object.entries(values).every(([key,value])=>record[key]===value);
  const existing=await query(db,'SELECT * FROM learning_creations WHERE id=?',[input.id]).first();
  if(existing){if(!same(existing))throw fail(409,'这次保存的编号已使用。请保留草稿后重新保存。');return json({creation:existing});}
  const latest=await query(db,'SELECT * FROM learning_creations WHERE project_id=? ORDER BY version DESC LIMIT 1',[input.projectId]).first();
  if(latest&&(latest.user_id!==user.id||latest.lesson_id!==row.id))throw fail(404,'没有找到你的这份作品。');
  if(latest&&latest.knowledge_point!==point)throw fail(409,'同一作品的知识点不能更换，请新建一份作品。');
  const result=await query(db,`INSERT INTO learning_creations(id,project_id,version,user_id,lesson_id,knowledge_point,point_title,title,prediction,document_json,reflection,change_note,created_at)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,?,? WHERE COALESCE((SELECT MAX(version) FROM learning_creations WHERE project_id=?),0)=?
    AND (? > 0 OR (SELECT COUNT(DISTINCT project_id) FROM learning_creations WHERE user_id=? AND lesson_id=?)<30)
    ON CONFLICT DO NOTHING`,[input.id,input.projectId,input.version+1,user.id,row.id,point,points[point],values.title,values.prediction,values.document_json,values.reflection,values.change_note,new Date().toISOString(),input.projectId,input.version,input.version,user.id,row.id]).run();
  const saved=await query(db,'SELECT * FROM learning_creations WHERE id=?',[input.id]).first();
  if(!saved||!same(saved))throw fail(409,'作品有更新或本章已达到30份作品上限。你的草稿已保留，请先读取已有版本。');
  if(result.meta?.changes)await audit(db,user.id,'learning_creation.saved','learning_creation',saved.id,{lessonId:row.id,projectId:input.projectId,version:saved.version}).run();
  return json({creation:saved},201);
}
