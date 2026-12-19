import {companionRoles, maxCompanionRecordingBytes} from './companion-roles.js';

export function createCompanionVoice(anchor, {status, ask}) {
  const panel = document.createElement('details');
  panel.className = 'companion-voice';
  panel.innerHTML = `<summary>语音伴学</summary>
    <div class="companion-controls companion-role">
      <label>星伴声线 <select data-voice="role"></select></label>
      <button type="button" data-voice="preview">试听</button>
    </div>
    <p data-voice="notice"></p>
    <div class="companion-controls">
      <button type="button" data-voice="record" hidden>开始说话</button>
      <button type="button" data-voice="cancel" hidden>取消本次录音</button>
    </div>
    <form data-voice="compose">
      <label>想对星伴说的话 <textarea data-voice="draft" rows="2" maxlength="2000"></textarea></label>
      <div class="companion-controls companion-send">
        <label><input type="checkbox" data-voice="autoplay" checked> 自动播放回复</label>
        <button type="submit" data-voice="send">发送</button>
      </div>
    </form>
    <p data-voice="status" role="status"></p>
    <details data-voice="transcript" hidden><summary>查看文字回复</summary><p></p></details>
    <audio controls aria-label="星伴语音" hidden data-voice="audio"></audio>
    <div class="companion-controls">
      <button type="button" data-voice="listen" hidden>收听回复</button>
      <button type="button" data-voice="local" hidden>本机朗读</button>
    </div>`;
  anchor.after(panel);
  const field = name => panel.querySelector(`[data-voice="${name}"]`);
  const role = field('role'), preview = field('preview'), record = field('record'), cancel = field('cancel');
  const draft = field('draft'), autoplay = field('autoplay'), send = field('send');
  const audio = field('audio'), note = field('status'), notice = field('notice'), listen = field('listen');
  const transcript = field('transcript'), replyText = transcript.querySelector('p'), local = field('local');
  const Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  const recorderFormat = ['audio/webm', 'audio/ogg', 'audio/wav'].find(type => globalThis.MediaRecorder?.isTypeSupported(type));
  const synth = globalThis.speechSynthesis;
  const drafts = new Map();
  let lessonId, current, phase = '', version = 0, sending = false;
  let recorder, stream, recognizer, timer, controller, heardWords = '';
  let lastReply, clipUrl, preparedFor, speechFailed = false, reading;
  for (const item of companionRoles) role.add(new Option(item.label, item.id));
  try {
    const savedRole = localStorage.getItem('xingkong-companion-role');
    if (companionRoles.some(item => item.id === savedRole)) role.value = savedRole;
    autoplay.checked = localStorage.getItem('xingkong-companion-autoplay') !== 'false';
  } catch {}

  function inputMode() {
    if (!current?.user || !current.available || !globalThis.isSecureContext) return '';
    if (current.recognitionAvailable && recorderFormat && navigator.mediaDevices?.getUserMedia) return 'server';
    return Recognition ? 'browser' : '';
  }
  const microphoneActive = () => ['permission', 'recording', 'transcribe'].includes(phase);
  const localVoice = () => synth?.getVoices().find(voice => voice.localService && /^zh(?:-|$)/i.test(voice.lang));
  function update(message = note.textContent) {
    if (message !== note.textContent) note.textContent = message;
    const mode = inputMode(), busy = Boolean(phase || sending);
    const canSpeak = Boolean(current?.user && current.speechAvailable);
    preview.disabled = !canSpeak || busy;
    role.disabled = busy;
    record.hidden = !mode;
    record.disabled = busy && phase !== 'recording';
    record.textContent = phase === 'recording' ? '说完了' : '开始说话';
    cancel.hidden = !microphoneActive();
    autoplay.closest('label').hidden = !canSpeak;
    send.disabled = !current?.user || !current.available || busy || !draft.value.trim();
    draft.placeholder = mode ? '开麦说话，或输入想问的内容' : '输入你想和星伴说的话';
    notice.textContent = mode === 'server' ? '录音交给语音识别服务转写，本站不保存录音。确认发送的文字会进入学习记录。'
      : mode === 'browser' ? '使用浏览器听写，音频可能交给浏览器的语音服务。确认发送的文字会进入学习记录。'
      : current?.user && current.available ? '当前可打字交流。发送的文字会进入学习记录。' : '';
    transcript.hidden = !lastReply;
    listen.hidden = !lastReply || !canSpeak || preparedFor === lastReply.requestId;
    listen.disabled = busy;
    listen.textContent = speechFailed ? '重试语音' : '收听回复';
    local.hidden = !lastReply || (!speechFailed && canSpeak) || !localVoice();
    local.disabled = busy;
    local.textContent = reading ? '停止朗读' : '本机朗读';
  }
  function releaseMic() {
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
  }
  function stopReading() {
    if (!reading) return;
    reading = null;
    synth.cancel();
  }
  function clearAudio() {
    audio.pause();
    audio.hidden = true;
    audio.removeAttribute('src');
    audio.load();
    if (clipUrl) URL.revokeObjectURL(clipUrl);
    clipUrl = preparedFor = null;
  }
  function stop(message = '') {
    version++;
    controller?.abort();
    controller = null;
    clearTimeout(timer);
    if (recorder?.state === 'recording') recorder.stop();
    recorder = null;
    try { recognizer?.abort(); } catch {}
    recognizer = null;
    heardWords = '';
    releaseMic();
    audio.pause();
    stopReading();
    phase = '';
    update(message);
  }
  function close() {
    panel.open = false;
    stop();
  }
  function setLesson(id) {
    if (id === lessonId) return;
    if (lessonId && draft.value) drafts.set(lessonId, draft.value);
    lessonId = id;
    lastReply = null;
    speechFailed = false;
    transcript.open = false;
    replyText.textContent = '';
    clearAudio();
    draft.value = drafts.get(id) || '';
    drafts.delete(id);
    close();
  }

  async function request(input) {
    controller = new AbortController();
    const response = await fetch('/api/course/voice', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(input),
      signal:AbortSignal.any([controller.signal, AbortSignal.timeout(80000)])
    });
    if (!response.ok) throw new Error((await response.json().catch(() => ({}))).message || '语音服务暂时不可用。');
    return response;
  }
  async function play(input, automatic = false) {
    const token = version, source = input.requestId || input.role;
    const forReply = input.action === 'reply';
    stopReading();
    phase = 'speech';
    update(forReply ? '文字已回复，正在准备语音…' : '正在准备试听…');
    try {
      if (preparedFor !== source) {
        clearAudio();
        const clip = await (await request(input)).blob();
        if (token !== version) return;
        if (!clip.size || !clip.type.startsWith('audio/')) throw new Error('语音文件无法播放。');
        if (forReply) speechFailed = false;
        clipUrl = URL.createObjectURL(clip);
        preparedFor = source;
        audio.src = clipUrl;
        audio.hidden = false;
      }
      if (!automatic || autoplay.checked) await audio.play().catch(() => {});
      if (token === version && preparedFor === source) update(audio.paused ? '语音已就绪，点击播放收听。' : '星伴正在说话。');
    } catch (error) {
      if (token !== version) return;
      if (forReply) speechFailed = true;
      const detail = ['TimeoutError', 'TypeError'].includes(error.name) ? '语音连接超时或中断。' : error.message;
      update(detail + (forReply ? '文字回复已保留。' : '可以再次试听。'));
    } finally {
      if (token === version) { phase = ''; update(); }
    }
  }
  async function checkStatus() {
    const token = version;
    update('正在检查语音连接…');
    try {
      const service = await status();
      if (token !== version) return;
      current = service;
      update(!service.user ? '请先登录，再开始语音伴学。'
        : !service.available ? '星伴暂未连接，可以先用课内提示。'
        : lastReply ? '' : inputMode() ? '说完后可以先核对听写结果。' : '可以打字向星伴提问。');
    } catch {
      if (token !== version) return;
      current = null;
      update('连接暂时不可用，重新打开可重试。');
    }
  }
  function acceptTranscript(text, message = '识别完成，请核对文字再发送。') {
    clearTimeout(timer);
    phase = '';
    const words = typeof text === 'string' ? text.trim() : '';
    if (!words) { update('没有听清这段话，可以重试或打字。'); return; }
    const prefix = draft.value.trimEnd() + (draft.value.trimEnd() ? '\n' : '');
    const remaining = Math.max(0, draft.maxLength - prefix.length);
    if (remaining) draft.value = prefix + words.slice(0, remaining).replace(/[\uD800-\uDBFF]$/, '');
    update(words.length > remaining ? '输入框已满，请整理文字后再发送。' : message);
  }
  function recordingInterrupted(message) {
    const recovered = heardWords;
    stop(message);
    if (recovered) acceptTranscript(recovered, '已保留听写到的部分，请核对后再发送。');
  }
  function finishRecording() {
    if (phase !== 'recording') return;
    phase = 'transcribe';
    update('正在识别刚才的话…');
    clearTimeout(timer);
    timer = setTimeout(() => recordingInterrupted('识别超时，已保留草稿。可重新说一遍，或打字继续。'), recognizer ? 12000 : 32000);
    if (recorder?.state === 'recording') { recorder.stop(); releaseMic(); }
    else recognizer?.stop();
  }
  function recordingStarted() {
    clearTimeout(timer);
    timer = setTimeout(finishRecording, 45000);
    phase = 'recording';
    update('正在听，讲完后按「说完了」。');
  }
  function recordInBrowser(token) {
    const session = new Recognition();
    recognizer = session;
    session.lang = 'zh-CN';
    session.interimResults = true;
    session.onresult = event => {
      if (token !== version) return;
      const words = Array.from(event.results, result => result[0]?.transcript.trim()).filter(Boolean).join(' ');
      if (words) heardWords = words;
    };
    session.onstart = () => {
      if (token !== version) { session.abort(); return; }
      recordingStarted();
    };
    session.onerror = event => {
      if (token !== version) return;
      recordingInterrupted(event.error === 'not-allowed' || event.error === 'service-not-allowed'
        ? '请在浏览器里允许麦克风，或打字继续。' : '浏览器听写未完成，可以用系统听写或打字。');
    };
    session.onend = () => {
      if (token !== version) return;
      recognizer = null;
      acceptTranscript(heardWords);
      heardWords = '';
    };
    session.start();
  }
  async function recordForServer(token) {
    const microphone = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}});
    if (token !== version) { microphone.getTracks().forEach(track => track.stop()); return; }
    stream = microphone;
    const turn = new MediaRecorder(stream, {mimeType:recorderFormat, audioBitsPerSecond:64000});
    recorder = turn;
    const chunks = [];
    turn.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    turn.onerror = () => { if (token === version) stop('没能完成录音，可以重试或打字。'); };
    turn.onstop = async () => {
      if (token !== version) return;
      recorder = null;
      releaseMic();
      if (phase === 'recording') finishRecording();
      try {
        const clip = new Blob(chunks, {type:recorderFormat});
        if (!clip.size || clip.size > maxCompanionRecordingBytes) throw new Error('这段录音为空或太长，请重录。');
        const encoded = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('录音读取失败，请重录。'));
          reader.readAsDataURL(clip);
        });
        if (token !== version) return;
        const {transcript: text} = await (await request({action:'transcribe', audio:encoded})).json();
        if (token === version) acceptTranscript(text);
      } catch (error) {
        if (token === version) stop(error.message || '识别失败，可以重录或打字。');
      }
    };
    turn.start();
    recordingStarted();
  }

  panel.addEventListener('toggle', () => { if (panel.open) checkStatus(); else stop(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (panel.open && !current) checkStatus();
  });
  window.addEventListener('pagehide', () => stop());
  draft.addEventListener('input', () => update());
  role.addEventListener('change', () => {
    stopReading();
    clearAudio();
    try { localStorage.setItem('xingkong-companion-role', role.value); } catch {}
    update('已切换声线。');
  });
  autoplay.addEventListener('change', () => {
    try { localStorage.setItem('xingkong-companion-autoplay', String(autoplay.checked)); } catch {}
  });
  audio.addEventListener('error', () => {
    if (!preparedFor) return;
    if (preparedFor === lastReply?.requestId) speechFailed = true;
    clearAudio();
    update('这段语音无法播放，可以重试。');
  });
  audio.addEventListener('playing', () => { if (!audio.paused) update('星伴正在说话。'); });
  audio.addEventListener('pause', () => { if (note.textContent === '星伴正在说话。') update('已暂停播放。'); });
  audio.addEventListener('ended', () => update('播放完毕。'));
  preview.addEventListener('click', () => play({action:'preview', role:role.value}));
  listen.addEventListener('click', () => play({action:'reply', role:lastReply.role, requestId:lastReply.requestId}));
  synth?.addEventListener('voiceschanged', () => update());
  local.addEventListener('click', () => {
    if (reading) { stopReading(); update('已停止朗读。'); return; }
    const voice = localVoice();
    if (!voice || !lastReply) return;
    const utterance = new SpeechSynthesisUtterance(lastReply.reply);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    function didFinish(message) {
      if (reading !== utterance) return;
      reading = null;
      update(message);
    }
    utterance.onend = () => didFinish('朗读完毕。');
    utterance.onerror = () => didFinish('本机朗读暂时不可用，可以查看文字回复。');
    reading = utterance;
    synth.speak(utterance);
    update('正在用本机声线朗读。');
  });
  cancel.addEventListener('click', () => {
    stop('已取消，输入框里的内容已保留。');
    record.focus();
  });
  record.addEventListener('click', async () => {
    if (phase === 'recording') { finishRecording(); return; }
    const token = version;
    audio.pause();
    stopReading();
    phase = 'permission';
    update('正在打开麦克风…');
    timer = setTimeout(() => stop('未能打开麦克风，可以重试或打字。'), 30000);
    try {
      if (inputMode() === 'browser') recordInBrowser(token);
      else await recordForServer(token);
    } catch {
      if (token === version) stop('没能打开麦克风，请检查权限，或打字继续。');
    }
  });
  field('compose').addEventListener('submit', async event => {
    event.preventDefault();
    const token = version, point = lessonId, original = draft.value, text = original.trim(), selected = role.value;
    if (send.disabled || !text) return;
    sending = true;
    stopReading();
    audio.pause();
    update('星伴正在回复…');
    try {
      const reply = await ask(text, selected);
      if (!reply) {
        if (token === version) update('本次未收到回复，问题已保留，可以重试。');
        return;
      }
      if (point !== lessonId) {
        if (drafts.get(point) === original) drafts.delete(point);
        return;
      }
      if (draft.value === original) draft.value = '';
      lastReply = {...reply, role:selected};
      replyText.textContent = reply.reply;
      speechFailed = false;
      clearAudio();
      if (token === version && panel.open && !document.hidden && autoplay.checked && current.speechAvailable) {
        await play({action:'reply', role:selected, requestId:reply.requestId}, true);
      } else if (panel.open) update('文字已回复，可以在这里查看。');
    } catch {
      if (token === version) update('暂时无法连接星伴，问题已保留。');
    } finally {
      sending = false;
      update();
    }
  });
  update();
  return {close, setLesson};
}
