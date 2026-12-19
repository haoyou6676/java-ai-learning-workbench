export const speechVoices=[
  {id:'male',name:'安德雷',label:'沉稳男声 · 安德雷',voice:'Andre',preview:'https://help-static-aliyun-doc.aliyuncs.com/file-manage-files/zh-CN/20251120/hhfogy/Andre.wav'},
  {id:'female',name:'苏瑶',label:'温柔女声 · 苏瑶',voice:'Serena',preview:'https://help-static-aliyun-doc.aliyuncs.com/file-manage-files/zh-CN/20250211/bxokea/serena.wav'}
];

export function speechParts(section){
  const text=[section.title,section.text,section.example].filter(Boolean).join('\n\n').replace(/\r\n?/g,'\n').trim(),parts=[];
  let current='';
  for(const sentence of text.match(/[^。！？\n]*[。！？\n]|[^。！？\n]+$/gu)||[]){
    if(current.length+sentence.length>500&&current.trim()){parts.push(current.trim());current='';}
    for(const character of sentence){if(current.length+character.length>500){if(current.trim())parts.push(current.trim());current='';}current+=character;}
  }
  if(current.trim())parts.push(current.trim());
  return parts;
}

export function createLessonAudio(root){
  const $=id=>root.querySelector('#'+id),audio=$('narration-audio'),voice=$('narration-voice'),section=$('narration-section'),speed=$('narration-speed'),start=$('narration-start'),status=$('narration-status'),cached=new Map();
  let lesson=null,ready=false,controller=null,generation=0,loading=false,mode='',part=0;
  for(const item of speechVoices)voice.add(new Option(item.label,item.id));
  const say=message=>{status.textContent=message;};
  function buttons(){start.dataset.unavailable=String(!ready||!lesson);start.disabled=!ready||!lesson;start.textContent=loading?'取消等待':mode==='lesson'&&!audio.getAttribute('src')?'重试本段':mode==='lesson'&&!audio.paused&&!audio.ended?'暂停讲解':mode==='lesson'&&audio.paused&&!audio.ended?'继续讲解':'听这一节';root.classList.toggle('is-speaking',!audio.paused&&!audio.ended);}
  function stop(){generation++;controller?.abort();controller=null;loading=false;mode='';audio.pause();audio.removeAttribute('src');audio.load();audio.hidden=true;buttons();}
  function clear(){for(const value of cached.values())URL.revokeObjectURL(value);cached.clear();}
  function welcome(){say(ready?'选择知识点，按自己的节奏听讲。':'课程语音讲解尚未开通，可以先试听两种音色。');}
  function failed(error,token){if(token!==generation)return;loading=false;root.classList.remove('is-speaking');say(error.name==='NotAllowedError'?'音频已就绪，请点击播放器中的播放键。':error.message||'语音暂时无法播放，请重试。');buttons();}
  async function playClip(index,nextPart){
    stop();if(!ready||!lesson)return;
    const token=generation,record=lesson,selectedVoice=voice.value;section.value=String(index);part=nextPart;mode='lesson';loading=true;controller=new AbortController();buttons();say('正在准备本节讲解…');
    const key=[record.id,selectedVoice,index,nextPart].join(':');
    try{
      let source=cached.get(key);
      if(!source){
        const response=await fetch('/api/lesson/speech',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lessonId:record.id,section:index,part:nextPart,voice:selectedVoice}),signal:controller.signal});
        if(!response.ok){const data=await response.json().catch(()=>({}));throw new Error(data.message||'语音暂时无法生成，请稍后重试。');}
        if(!response.headers.get('content-type')?.startsWith('audio/'))throw new Error('没有收到可播放的语音，请重试。');
        const blob=await response.blob();if(token!==generation)return;
        if(!blob.size||blob.size>8*1024*1024)throw new Error('语音文件不完整，请重试。');
        source=URL.createObjectURL(blob);if(cached.size>=8){const [oldKey,oldSource]=cached.entries().next().value;URL.revokeObjectURL(oldSource);cached.delete(oldKey);}cached.set(key,source);
      }
      if(token!==generation)return;loading=false;controller=null;audio.src=source;audio.hidden=false;audio.playbackRate=Number(speed.value);
      say(`${record.content.sections[index].title} · 第 ${nextPart+1} / ${speechParts(record.content.sections[index]).length} 段`);buttons();await audio.play();
    }catch(error){if(error.name!=='AbortError')failed(error,token);}
  }
  start.addEventListener('click',()=>{
    if(loading){stop();say('已停止等待，点击后可重新播放。');return;}
    if(mode==='lesson'&&audio.src&&!audio.ended){if(audio.paused)audio.play().catch(error=>failed(error,generation));else audio.pause();return;}
    playClip(Number(section.value),mode==='lesson'&&!audio.ended?part:0);
  });
  $('narration-preview').addEventListener('click',()=>{stop();const selected=speechVoices.find(item=>item.id===voice.value),token=generation;mode='preview';audio.src=selected.preview;audio.hidden=false;audio.playbackRate=Number(speed.value);say(`官方音色试听 · ${selected.label}，此示例不是课程正文。`);audio.play().catch(error=>failed(error,token));});
  voice.addEventListener('change',()=>{stop();welcome();});section.addEventListener('change',()=>{stop();welcome();});speed.addEventListener('change',()=>{audio.playbackRate=Number(speed.value);});
  audio.addEventListener('play',buttons);audio.addEventListener('pause',buttons);
  audio.addEventListener('error',()=>{if(mode)failed(new Error('语音加载失败，请重试；也可以切换音色。'),generation);});
  audio.addEventListener('ended',()=>{
    if(mode==='lesson'){
      const index=Number(section.value),parts=speechParts(lesson.content.sections[index]);
      if(part+1<parts.length){playClip(index,part+1);return;}
      if($('narration-continuous').checked&&index+1<lesson.content.sections.length){playClip(index+1,0);return;}
      say('本节播放结束，可以继续练习或选择下一知识点。');
    }else say('试听结束，可以切换音色再听听。');buttons();
  });
  addEventListener('pagehide',()=>{stop();clear();});
  welcome();buttons();
  return {
    configure(value){ready=value===true;welcome();buttons();},
    setLesson(record){if(lesson?.id===record.id)return;stop();clear();lesson=record;section.replaceChildren();record.content.sections.forEach((item,index)=>section.add(new Option(`${index+1} · ${item.title}`,String(index))));welcome();buttons();},
    selectPoint(point){if(!lesson)return;const index=lesson.content.sections.findIndex((item,index)=>(item.knowledgePoint??index)===point);if(index>=0&&Number(section.value)!==index){stop();section.value=String(index);welcome();}},
    playSection(index){playClip(index,0);},
    get available(){return ready;},stop
  };
}
