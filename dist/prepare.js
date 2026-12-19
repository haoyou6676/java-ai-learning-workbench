import {learningIntentKey,learningSetupKey} from './learning-intent.js';
import {textbooks,textbookLibraries} from './textbook-catalog.js';
const labels={408:'考研408',middle:'初中考试',high:'高中考试',university:'大学期末',textbook:'教材精讲'};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id),descriptions={408:'四科分别规划：数据结构、计算机组成原理、操作系统、计算机网络。选择、计算、算法分析与过程推演结合。',middle:'填写年级、学科和教材版本，按章节梳理概念、典型例题与易错点。',high:'填写学科和版本，可补充学校范围或目标考试，兼顾原理、推导与迁移应用。',university:'按课程教材、教师目录和考试范围复习，题型随学科调整。',textbook:'不限学科。提供目录和当前章节文字后，对照材料精讲，不用摘要代替教材。'};
 function track(){return document.querySelector('[name=track]:checked').value;}
 function change(){const value=track();$('track-description').textContent=descriptions[value];$('prepare-subject').value=value==='408'?'考研408：数据结构、计算机组成原理、操作系统、计算机网络':'';$('prepare-mode').value=value==='textbook'?'focused':'systematic';}
 const requested=new URLSearchParams(location.search).get('track');if(labels[requested])document.querySelector(`[name=track][value="${requested}"]`).checked=true;$('track-description').textContent=descriptions[track()];if(track()!=='408'&&$('prepare-subject').value==='考研408：数据结构、计算机组成原理、操作系统、计算机网络')$('prepare-subject').value='';if(track()==='textbook'&&$('prepare-mode').value==='systematic')$('prepare-mode').value='focused';for(const input of document.querySelectorAll('[name=track]'))input.addEventListener('change',change);

 const bookSelect=$('textbook-select'),sectionSelect=$('textbook-section'),loadBook=$('textbook-load'),bookStatus=$('textbook-status'),submit=$('prepare-form').querySelector('button[type=submit]');
 const materialFields=['prepare-book','prepare-syllabus','prepare-section','prepare-material','prepare-subject','prepare-mode'];
 let bookRequest=null,previousMaterial=null;
 const currentBook=()=>textbooks.find(book=>book.id===bookSelect.value);
 function link(text,url){const anchor=document.createElement('a');anchor.textContent=text;anchor.href=url;anchor.target='_blank';anchor.rel='noopener noreferrer';return anchor;}
 function cancelBook(){bookRequest?.abort();bookRequest=null;submit.disabled=$('prepare-form').dataset.ready!=='true';}
 function updateSection(){cancelBook();const book=currentBook(),section=book?.sections.find(item=>item.id===sectionSelect.value);$('textbook-links').replaceChildren();if(book){$('textbook-links').append(link('阅读原版 ↗',section?.url||book.url),link('查看许可 ↗',book.licenseUrl));}loadBook.disabled=!section;bookStatus.textContent='';}
 function updateBook(){
  cancelBook();const book=currentBook();$('textbook-info').hidden=!book;$('textbook-links').hidden=!book;$('textbook-fields').hidden=!book?.importable;sectionSelect.replaceChildren();
  if(book){$('textbook-info').textContent=book.originalTitle+' · '+book.author+' · '+book.version+'。'+book.license+'；'+book.policy+'。';const groups=new Map();for(const section of book.sections){if(!groups.has(section.group)){const group=document.createElement('optgroup');group.label=section.group;groups.set(section.group,group);sectionSelect.append(group);}const option=document.createElement('option');option.value=section.id;option.textContent=section.title;groups.get(section.group).append(option);}}
  updateSection();if(book&&!book.importable)bookStatus.textContent='本书可前往原站阅读；目前不自动载入或改编。';
 }
 for(const book of textbooks){const option=document.createElement('option');option.value=book.id;option.textContent=book.title+' · '+(book.importable?'可载入章节':'原版阅读');bookSelect.append(option);}
 for(const library of textbookLibraries){const row=document.createElement('p');row.append(link(library.title+' ↗',library.url),document.createTextNode(' — '+library.description));$('textbook-libraries').append(row);}
 bookSelect.addEventListener('change',updateBook);sectionSelect.addEventListener('change',updateSection);
 loadBook.addEventListener('click',async()=>{
  const book=currentBook(),section=book?.sections.find(item=>item.id===sectionSelect.value);if(!section)return;
  cancelBook();const controller=new AbortController(),draftBefore=materialFields.map(id=>$(id).value),trackBefore=track();bookRequest=controller;loadBook.disabled=true;submit.disabled=true;bookStatus.textContent='正在从原站载入章节文字…';
  try{
   const response=await fetch('/api/textbooks/chapter?'+new URLSearchParams({book:book.id,section:section.id}),{signal:controller.signal});let result;try{result=await response.json();}catch{throw new Error('教材服务暂时不可用，原有材料已保留，请稍后重试。');}
   if(!response.ok)throw new Error(result.message||'暂时未能载入教材。');
   if(bookRequest!==controller)return;
   if(result.bookId!==book.id||result.sectionId!==section.id||typeof result.sourceMaterial!=='string'||!result.sourceMaterial.trim()||result.sourceMaterial.length>20000)throw new Error('章节内容校验未通过，原有材料已保留。');
   if(track()!==trackBefore||materialFields.some((id,index)=>$(id).value!==draftBefore[index]))throw new Error('你已修改设置或材料，本次没有替换；确认后可再次载入。');
   previousMaterial={track:track(),values:materialFields.map(id=>$(id).value)};
   document.querySelector('[name=track][value="textbook"]').checked=true;change();
   $('prepare-book').value=book.originalTitle+' · '+book.author+' · '+book.version;$('prepare-subject').value=book.subject;$('prepare-mode').value='focused';$('prepare-syllabus').value=book.toc.join('\n');$('prepare-section').value=result.title||section.title;$('prepare-material').value=result.sourceMaterial;
   $('prepare-material').closest('details').open=true;$('textbook-undo').hidden=false;
   bookStatus.textContent=result.truncated?'已载入本页开头节选，尚未覆盖全页。请在下方核对，或提供更细的材料。':'已载入本页文字，可在下方核对和编辑。插图请对照原版；目录确认后再生成精讲。';
  }catch(error){if(error.name!=='AbortError')bookStatus.textContent=error.name==='TypeError'?'连接暂时中断，原有材料已保留，请稍后重试。':error.message||'暂时未能载入教材，原有材料已保留。';}
  finally{if(bookRequest===controller){bookRequest=null;loadBook.disabled=false;submit.disabled=false;}}
 });
 $('textbook-undo').addEventListener('click',()=>{if(!previousMaterial)return;cancelBook();document.querySelector('[name=track][value="'+previousMaterial.track+'"]').checked=true;change();materialFields.forEach((id,index)=>$(id).value=previousMaterial.values[index]);previousMaterial=null;$('textbook-undo').hidden=true;bookStatus.textContent='已恢复载入前的设置与材料。';});
 function invalidateBookUndo(){previousMaterial=null;$('textbook-undo').hidden=true;}
 for(const id of materialFields)$(id).addEventListener('input',invalidateBookUndo);
 for(const input of document.querySelectorAll('[name=track]'))input.addEventListener('change',invalidateBookUndo);
 updateBook();

 $('prepare-file').addEventListener('change',async event=>{const file=event.target.files[0];if(!file)return;try{if(!/\.(txt|md)$/i.test(file.name)||file.size>150000)throw new Error('请选择不超过150KB的TXT或Markdown文本。');const text=await file.text();if(text.length>20000)throw new Error('请按章节提供材料，最多20,000字。');$('prepare-material').value=text;invalidateBookUndo();$('prepare-error').hidden=true;}catch(error){$('prepare-error').textContent=error.message;$('prepare-error').hidden=false;}});
 $('prepare-form').addEventListener('submit',event=>{event.preventDefault();const subject=$('prepare-subject').value.trim();if(!subject)return;const setup={courseMode:$('prepare-mode').value,textbook:$('prepare-book').value.trim(),syllabus:$('prepare-syllabus').value.trim(),sourceMaterial:$('prepare-material').value.trim(),materialSection:$('prepare-section').value.trim(),preparation:[labels[track()],$('prepare-target').value.trim(),$('prepare-baseline').value].filter(Boolean).join('；')};const goal=`${labels[track()]}：${setup.courseMode==='focused'?'精讲指定章节：':'系统学习'}${subject}。${setup.materialSection?'重点章节：'+setup.materialSection+'。':''}${setup.textbook?'参考教材：'+setup.textbook+'。':''}${setup.preparation}。${setup.courseMode==='focused'?'只规划本章知识点，不扩展为整科课程':'先规划完整知识目录'}，逐点精讲，配套知识点练习与章节测验。`;try{sessionStorage.setItem(learningIntentKey,goal);sessionStorage.setItem(learningSetupKey,JSON.stringify(setup));location.assign('/explore.html');}catch{$('prepare-error').textContent='浏览器暂时无法保存设置，请先登录再试。';$('prepare-error').hidden=false;}});
 $('prepare-form').dataset.ready='true';$('prepare-form').querySelector('button[type=submit]').disabled=false;
}
