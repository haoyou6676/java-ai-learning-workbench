import {renderLessonMap} from './lesson-map.js';
const opened=new Set();
function fitImage(image,frame){
  const width=image.naturalWidth,height=image.naturalHeight;
  frame.style.aspectRatio=width+' / '+height;
  // Trim white margins in the preview; keep the saved image and download untouched.
  const scale=Math.min(1,512/Math.max(width,height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
  const painter=canvas.getContext('2d',{willReadFrequently:true});if(!painter)return;
  painter.drawImage(image,0,0,canvas.width,canvas.height);let pixels;try{pixels=painter.getImageData(0,0,canvas.width,canvas.height).data;}catch{return;}
  let left=canvas.width,right=-1,top=canvas.height,bottom=-1;
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){const index=(y*canvas.width+x)*4;if(pixels[index+3]>32&&Math.min(pixels[index],pixels[index+1],pixels[index+2])<245){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}}
  if(right-left<20||bottom-top<20)return;
  const padding=Math.ceil(Math.max(canvas.width,canvas.height)*.025);left=Math.max(0,left-padding);right=Math.min(canvas.width,right+padding+1);top=Math.max(0,top-padding);bottom=Math.min(canvas.height,bottom+padding+1);
  const cropWidth=right-left,cropHeight=bottom-top;if(cropWidth*cropHeight>=canvas.width*canvas.height*.92)return;
  frame.classList.add('is-trimmed');frame.style.aspectRatio=cropWidth+' / '+cropHeight;
  image.style.width=canvas.width/cropWidth*100+'%';image.style.left=-left/cropWidth*100+'%';image.style.top=-top/cropHeight*100+'%';
}
export function lessonImage(context,title,onLocate,courseMap){
  const root=document.createElement('details');root.className='lesson-image';
  const key=JSON.stringify(context);root.open=opened.has(key);let openLarge=false;
  const summary=document.createElement('summary');summary.setAttribute('aria-label','知识图解：'+title);
  summary.innerHTML='<svg class="lesson-image-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg><span class="lesson-image-heading"><strong>知识图解</strong><span>知识点思维导图 · 案例流程／结构</span></span><span class="lesson-image-action">打开大图</span><svg class="lesson-image-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m6 8 4 4 4-4"/></svg>';
  const action=summary.querySelector('.lesson-image-action');
  // Keep a user's click when an asynchronous lesson render replaces this disclosure before toggle fires.
  summary.addEventListener('click',()=>{openLarge=!root.open;if(root.open)opened.delete(key);else opened.add(key);});
  const button=document.createElement('button');button.type='button';button.className='lesson-image-generate';button.textContent='生成对应案例配图';
  const status=document.createElement('p');status.className='lesson-image-status';status.setAttribute('role','status');
  const figure=document.createElement('figure');figure.hidden=true;
  const frame=document.createElement('button');frame.type='button';frame.className='lesson-image-media';frame.setAttribute('aria-label','放大案例图');frame.setAttribute('aria-haspopup','dialog');
  const image=document.createElement('img');image.alt=title+'的辅助图解；完整关系请结合本节文字与代码阅读。';
  const caption=document.createElement('figcaption');caption.textContent='AI 辅助图解 · 结合正文理解，具体语法以代码为准。';
  const zoom=document.createElement('button');zoom.type='button';zoom.className='lesson-image-zoom';zoom.textContent='放大案例配图';zoom.setAttribute('aria-haspopup','dialog');
  const viewer=document.createElement('dialog');viewer.className='knowledge-map-dialog lesson-image-dialog';
  const viewerHeader=document.createElement('div');viewerHeader.className='knowledge-map-viewer-header';
  const viewerTitle=document.createElement('strong'),close=document.createElement('button');close.type='button';close.className='knowledge-map-close';close.textContent='返回课程';close.autofocus=true;
  const fullImage=document.createElement('img');fullImage.alt=image.alt;
  const viewerBody=document.createElement('div');viewerBody.className='lesson-image-viewer-body';viewerBody.tabIndex=0;viewerBody.setAttribute('aria-label','案例大图，完整适应窗口展示');viewerBody.append(fullImage);viewerHeader.append(viewerTitle,close);viewer.append(viewerHeader,viewerBody);
  let viewerPosition;
  const openImage=event=>{if(!image.complete||!image.naturalWidth)return;viewerPosition={x:scrollX,y:scrollY,opener:event.currentTarget};fullImage.src=image.src;viewerTitle.textContent=title+' · '+exampleHeading.textContent;viewer.setAttribute('aria-label',viewerTitle.textContent+'大图');viewer.showModal();};
  zoom.addEventListener('click',openImage);frame.addEventListener('click',openImage);close.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('close',()=>{if(viewerPosition&&root.isConnected){viewerPosition.opener.focus({preventScroll:true});scrollTo({left:viewerPosition.x,top:viewerPosition.y,behavior:'instant'});}});
  const body=document.createElement('div');body.className='lesson-image-body';const mapSlot=document.createElement('div'),exampleHeading=document.createElement('h3');exampleHeading.className='lesson-image-example-heading';exampleHeading.textContent='案例配图 · 展示具体过程或结构';frame.append(image);figure.append(frame,caption,zoom);body.append(mapSlot,exampleHeading,status,button,figure,viewer);root.append(summary,body);
  let loaded=false,busy=false,timer,mapShown=false;
  function openMap(){if(openLarge&&mapShown&&root.isConnected){openLarge=false;mapSlot.querySelector('.knowledge-map-zoom').click();}}
  function showMap(data){
    if(!data.map||mapShown)return;mapShown=true;
    mapSlot.append(renderLessonMap(data.map,source=>{
      const destination=onLocate?.(source),quote=typeof destination==='string'?destination:source.quote;
      const container=document.getElementById(context.lessonId?'lesson-sections':'lesson-content');
      const candidates=(context.lessonId?[...container.querySelectorAll('.reading-paragraph')].filter(node=>Number(node.dataset.readingSection)===source.sectionIndex&&node.dataset.readingField===source.field):[...container.querySelectorAll(':scope>p,.lesson-explanation p,.lesson-reference-point dd li,.lesson-walkthrough li,.lesson-variation>p,.knowledge-points>li,.token-list>div,.lesson-syntax dd,.new-words dd,pre')]).filter(node=>!node.closest('.lesson-image'));
      const target=candidates.find(node=>(node.dataset.sourceText||node.textContent).includes(quote))||(source.field==='example'?candidates[0]:null);if(!target)return;
      root.open=false;const detail=target.closest('details');if(detail)detail.open=true;target.tabIndex=-1;target.classList.add('knowledge-map-target');target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});setTimeout(()=>target.classList.remove('knowledge-map-target'),2400);
    }));openMap();
  }
  const endpoint='/api/lesson/images',query=new URLSearchParams(context).toString();
  async function read(generate=false){
    if(busy)return;busy=true;button.disabled=true;root.setAttribute('aria-busy','true');
    const started=Date.now();status.textContent=generate?'正在绘制本节图解…':'正在查看已保存的配图…';
    if(generate){root.classList.add('is-generating');timer=setInterval(()=>{if(!root.isConnected){clearInterval(timer);return;}const elapsed=(Date.now()-started)/1000;status.textContent=elapsed<15?'正在根据本节内容绘制结构…':elapsed<40?'正在绘制标签和关系，完成后会自动显示…':'还在生成中，你可以继续阅读正文；配图完成后会保存。';},5000);}
    try{
      let response=await fetch(generate?endpoint:endpoint+'?'+query,generate?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(context)}:{});
      let data=await response.json();
      showMap(data);
      while(response.ok&&data.image?.status==='generating'&&root.isConnected){
        status.textContent='图解正在生成，可以先继续阅读…';root.classList.add('is-generating');
        await new Promise(resolve=>setTimeout(resolve,2500));response=await fetch(endpoint+'?'+query);data=await response.json();
      }
      if(!response.ok)throw Object.assign(new Error(data.error?.message||data.message||'配图暂时未能加载，请重试。'),{status:response.status});
      if(data.image?.status==='ready'){
        const imageTitle=data.image.kind==='diagram'?'继承结构图':data.image.kind==='trace'?'代码执行流程图':'知识点案例配图';exampleHeading.textContent=imageTitle;zoom.textContent='放大'+imageTitle;frame.setAttribute('aria-label','放大'+imageTitle);
        image.src=data.image.url;await image.decode();frame.style.aspectRatio=image.naturalWidth+' / '+image.naturalHeight;
        if(data.image.kind==='diagram'){caption.textContent='对应本节示例 · 箭头由子类指向父类。';status.textContent='父类在上，子类在下，沿箭头理解继承关系。';}
        else if(data.image.kind==='trace'){caption.textContent='语句、变量和结果均来自本节示例。';status.textContent='按本节示例的实际执行结果绘制。';}
        else status.textContent='配图已保存，再次打开会直接复用。';
        if(!['diagram','trace'].includes(data.image.kind))fitImage(image,frame);figure.hidden=false;button.hidden=true;
      }else if(data.image?.status==='failed'){
        status.textContent='上次配图没有完成。可以稍后重试；重新生成会发起一次新的计费请求。';button.textContent='重新生成配图';
      }else{status.textContent=data.configured?'思维导图已整理完成；需要时可再生成对应案例配图。':'思维导图已整理完成；案例配图服务尚未配置。';button.hidden=!data.configured;}
    }catch(error){status.textContent=error.status===401?'登录后可以生成和保存教材配图。':error.message;if(error.status===401){button.hidden=true;const login=document.createElement('a');login.href='/login.html?next='+encodeURIComponent(location.pathname+location.search+location.hash);login.textContent='登录';status.append(' ',login);}}
    finally{clearInterval(timer);root.classList.remove('is-generating');root.removeAttribute('aria-busy');busy=false;if(!button.hidden)button.disabled=false;}
  }
  root.addEventListener('toggle',()=>{if(root.open)opened.add(key);else opened.delete(key);action.textContent=root.open?'收起图解':'打开大图';if(root.open&&!loaded){loaded=true;if(courseMap)showMap({map:courseMap});read();}if(root.open)openMap();});button.addEventListener('click',()=>read(true));
  return root;
}
