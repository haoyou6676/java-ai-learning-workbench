export const localRubric = (target, course) => course?.practiceMode === 'worksheet'
 ? ['我已完成案例操作或推演，并记录了关键步骤。','我已对照验收条件核对结果，并记录一项可以复查的依据。']
 : course?.practiceMode === 'software'
 ? ['我已在软件中完成操作，并记录了关键步骤。','我已打开作品复核，并记录了实际结果。核对目标：'+target.target.trim()]
 : course?.practiceMode === 'prompt'
 ? ['我已试用提示词或完成离线草稿，并记录实际做法。','我已用原材料核对结果，并记录一项实际观察或修正。核对目标：'+target.target.trim()]
 : ['我已实际运行，记录了环境、版本和操作步骤。','我已核对目标，并记录另一组输入或边界的实际结果：'+target.target.trim()];
export function localLabPanel(course,target,phase,onChange) {
 const box=document.createElement('section');box.className='course-local-lab';box.id='course-local-review';
 const artifact=['prompt','software','worksheet'].includes(course.practiceMode);
 const title=document.createElement('h3');title.textContent=course.practiceMode==='worksheet'?'作答自查':artifact?'作品自查':course.runtime==='browser'?'预览后的自查':'本地实验自查';
 const note=document.createElement('p');note.textContent=artifact?'记录操作和人工核对的结果。':'以下记录由你填写，平台未自动验证本地程序或作品质量。';box.append(title,note);
 const rubric=localRubric(target,course);
 phase.review ||= rubric.map(()=>({met:false,evidence:''}));
 rubric.forEach((text,i)=>{
  phase.review[i] ||= {met:false,evidence:''};const item=phase.review[i],label=document.createElement('label'),check=document.createElement('input'),field=document.createElement('textarea');
  check.type='checkbox';check.checked=item.met;check.dataset.reviewMet=i;label.append(check,document.createTextNode(text));
  field.rows=2;field.maxLength=2000;field.value=item.evidence;field.setAttribute('aria-label',(artifact?'自查记录 ':'实验记录 ')+(i+1));field.placeholder=artifact?(i===0?(course.practiceMode==='worksheet'?'判断、方法与依据':'工具名和实际操作'):'核对结果与修正'):(i===0?'版本、运行命令或预览操作':'目标结果、边界输入与实际观察');
  check.onchange=()=>{item.met=check.checked;onChange();};field.oninput=()=>{item.evidence=field.value;onChange();};box.append(label,field);
 });return box;
}
export function coursePreview(course,code,markup) {
 const frame=document.createElement('iframe');frame.title=course.name+' · 隔离预览';frame.className='course-browser-preview';frame.setAttribute('sandbox','');frame.referrerPolicy='no-referrer';
 const head='<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; form-action \'none\'; base-uri \'none\'">';
 const source=course.id==='css'?'<!doctype html><style>'+code+'</style>'+(markup || '<main class="page"><h1 class="title">星空学习卡</h1><section class="cards"><article class="card">Java</article><article class="card">Python</article><article class="card">Rust</article></section><button class="action">开始学习</button></main>'):code;
 // Security metadata must follow a modern doctype, otherwise the preview enters quirks mode.
 const declaration=source.match(/^(?:\uFEFF|\s|<!--[\s\S]*?-->)*<!doctype\s+html\s*>/i)?.[0] || '';
 frame.srcdoc=declaration+head+source.slice(declaration.length);
 return frame;
}
