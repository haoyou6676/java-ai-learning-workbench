export const projectLanguages = {java:'Java',python:'Python',c:'C 语言',javascript:'JavaScript',sql:'SQL',other:'其他编程'};
export const projectLimits = {title:120,author_name:40,summary:2000,learning_goal:800,code:16000,demo_url:1500,source_url:1500};
export const projectId = value => typeof value==='string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value);
function fail(message){throw Object.assign(new Error(message),{status:400,code:'invalid_project'});}
export function projectFields(input){
  if(!input||typeof input!=='object'||Array.isArray(input))fail('请填写作品内容。');
  const result={};
  for(const [key,max] of Object.entries(projectLimits)){
    const value=input[key]??'';
    if(typeof value!=='string'||value.length>max)fail('作品内容超出长度限制，请缩短后重试。');
    result[key]=key==='code'?value:value.trim();
  }
  if(!result.title||!result.author_name||!result.summary||!result.learning_goal)fail('请填写作品名称、展示名、作品介绍和用到的知识。');
  if(!Object.hasOwn(projectLanguages,input.language))fail('请选择作品的编程语言。');
  result.language=input.language;
  for(const key of ['demo_url','source_url']){
    if(!result[key])continue;
    let url;try{url=new URL(result[key]);}catch{fail('演示和源码链接请填写完整的 HTTPS 网址。');}
    if(url.protocol!=='https:'||url.username||url.password)fail('作品链接仅支持不含账号密码的 HTTPS 网址。');
    result[key]=url.href;
    if(result[key].length>1500)fail('作品链接过长，请使用简短的网址。');
  }
  return result;
}
export function publishableProject(project){
  if(!project.code.trim()&&!project.demo_url&&!project.source_url)fail('发布前请至少补充代码、演示链接或源码链接中的一项。');
}
