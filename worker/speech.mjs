const problem=(code,message,status=502)=>Object.assign(new Error(message),{code,status});
const maxWavBytes = 8 * 1024 * 1024;

async function readWav(response){
  if (!response.ok || Number(response.headers.get('content-length')) > maxWavBytes) throw problem('SPEECH_AUDIO_FAILED','语音文件暂时无法读取，请重试。');
  const buffer = await response.arrayBuffer(), bytes = new Uint8Array(buffer);
  if (bytes.length < 44 || bytes.length > maxWavBytes || String.fromCharCode(...bytes.slice(0,4)) !== 'RIFF' || String.fromCharCode(...bytes.slice(8,12)) !== 'WAVE') {
    throw problem('SPEECH_INVALID_AUDIO','语音文件不完整，请重试。');
  }
  return buffer;
}

export async function generateSpeech(env,text,voice,instructions){
  let response,data;
  try{
    response=await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation',{
      method:'POST',headers:{Authorization:`Bearer ${env.DASHSCOPE_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:instructions?'qwen3-tts-instruct-flash':'qwen3-tts-flash',
        input:{text,voice,language_type:'Auto',...(instructions ? {instructions} : {})}
      }),signal:AbortSignal.timeout(45000)
    });
    if(!response.ok)throw problem('SPEECH_HTTP_'+response.status,response.status===401||response.status===403?'语音服务配置需要更新，请联系站点负责人。':response.status===429?'语音服务较忙，请稍后重试。':'语音生成暂时失败，请稍后重试。');
    data=await response.json();
    if(data.code||!data.output?.audio?.url)throw problem('SPEECH_INVALID_RESPONSE','语音服务没有返回完整音频，请重试。');
    const url=new URL(data.output.audio.url);
    if(!['https:','http:'].includes(url.protocol)||url.username||url.password||url.port||!url.hostname.startsWith('dashscope-result-')||!url.hostname.endsWith('.aliyuncs.com'))throw problem('SPEECH_INVALID_URL','语音服务返回了无法使用的音频地址，请重试。');
    url.protocol='https:';
    const audio=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(30000)});
    return {audio:await readWav(audio),usage:data.usage||{},providerRequestId:data.request_id||null};
  }catch(error){if(error.status)throw error;throw problem(['AbortError','TimeoutError'].includes(error.name)?'SPEECH_TIMEOUT':'SPEECH_NETWORK','语音连接超时或中断，请重试。');}
}

export async function speakAsCompanion(env, text, role){
  if (!env.BREEZE_API_KEY) return (await generateSpeech(env,text,role.voice,role.delivery)).audio;
  try {
    const response = await fetch(`https://api.breeze.blue/v1/text-to-speech/${encodeURIComponent(role.breezeVoice)}?output_format=wav_24000`, {
      method:'POST', headers:{'xi-api-key':env.BREEZE_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({text, model_id:'breeze-tts-2-multilingual', language_code:'zh', instructions:role.delivery}),
      redirect:'manual', signal:AbortSignal.timeout(30000)
    });
    if (!response.ok) {
      const message = response.status === 402 ? 'Breeze 语音额度不足。' : response.status === 429 ? 'Breeze 语音较忙，请稍后重试。' : 'Breeze 语音暂时无法生成。';
      throw problem('BREEZE_HTTP_'+response.status, message);
    }
    return await readWav(response);
  } catch (error) {
    if (error.status) throw error;
    throw problem('BREEZE_NETWORK','Breeze 语音连接超时或中断，可以先读文字。');
  }
}

export async function recognizeSpeech(env, audio){
  try {
    const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: {Authorization:`Bearer ${env.DASHSCOPE_API_KEY}`, 'Content-Type':'application/json'},
      body: JSON.stringify({
        model: 'qwen3-asr-flash',
        messages: [{role:'user', content:[{type:'input_audio', input_audio:{data:audio}}]}],
        asr_options: {enable_itn:false},
        stream: false
      }),
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) throw problem('ASR_HTTP_'+response.status, '语音识别暂时不可用，可以打字继续。');
    const transcript = (await response.json()).choices?.[0]?.message?.content;
    if (typeof transcript !== 'string' || !transcript.trim()) throw problem('ASR_EMPTY', '这段录音没有识别到内容，可以重录。', 422);
    return transcript.trim().slice(0, 2000);
  } catch (error) {
    if (error.status) throw error;
    throw problem('ASR_NETWORK', '语音识别超时或中断，可以重录或打字继续。');
  }
}
