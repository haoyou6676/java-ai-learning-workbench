export const flightLevels = [
  {name:'直线启航',goal:'收齐 3 颗星，停在最右边的终点。试试让一条“前进”重复执行。',start:[0,2],end:[5,2],stars:[[1,2],[3,2],[5,2]],rocks:[[2,1],[2,3],[4,1]],hint:'飞船朝右。先只放一条“前进”，再数一数起点到终点需要走几格。'},
  {name:'转个弯，找新路',goal:'收齐 3 颗星，转弯抵达终点。转向只改变朝向，不会前进。',start:[0,4],end:[3,1],stars:[[1,4],[3,3],[3,1]],rocks:[[4,4],[2,3],[2,2],[4,2],[1,1]],hint:'先沿最下面一行向右，到第 4 列后左转，再向上走。注意，左转不是向左移动。'},
  {name:'发现重复的路线',goal:'沿阶梯收齐 3 颗星。能不能只用 4 条指令，重复走完整条路？',start:[0,0],end:[3,3],stars:[[1,1],[2,2],[3,3]],rocks:[[2,0],[3,1],[4,2],[0,2],[1,3],[2,4]],hint:'走一格，右转，走一格，左转。观察这一组动作后，飞船的位置和朝向分别变成了什么。'}
];
const directions = [[1,0],[0,1],[-1,0],[0,-1]], labels = {F:'前进',L:'左转',R:'右转'}, facing = ['右','下','左','上'];
const same = (a,b) => a[0]===b[0] && a[1]===b[1];

// ponytail: three authored maps, not arbitrary generated game code. Add vetted maps when more topics need them.
export function simulateFlight(levelIndex, program, repeat) {
  if (!Number.isInteger(levelIndex) || !flightLevels[levelIndex] || !Array.isArray(program) || !program.length || program.length>8 || !program.every(c=>Object.hasOwn(labels,c)) || !Number.isInteger(repeat) || repeat<1 || repeat>6) throw new RangeError('Invalid flight program');
  const level=flightLevels[levelIndex], collected=new Set(), frames=[];
  let [x,y]=level.start, direction=0;
  const frame=(command,iteration,failure=null)=>({x,y,direction,collected:[...collected],command,iteration,failure});
  frames.push(frame(-1,0));
  for(let iteration=1;iteration<=repeat;iteration++)for(let command=0;command<program.length;command++){
    const action=program[command];
    if(action==='L')direction=(direction+3)%4;
    else if(action==='R')direction=(direction+1)%4;
    else{
      const nx=x+directions[direction][0],ny=y+directions[direction][1];
      const failure=nx<0||nx>=6||ny<0||ny>=5?'edge':level.rocks.some(p=>same(p,[nx,ny]))?'rock':null;
      if(failure){frames.push(frame(command,iteration,failure));return {frames,status:failure};}
      x=nx;y=ny;
      level.stars.forEach((point,index)=>{if(same(point,[x,y]))collected.add(index);});
    }
    frames.push(frame(command,iteration));
  }
  return {frames,status:collected.size===level.stars.length&&same([x,y],level.end)?'won':collected.size<level.stars.length?'stars':'goal'};
}

function svgNode(tag, attributes={}, text) {
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value]of Object.entries(attributes))node.setAttribute(key,String(value));
  if(text!==undefined)node.textContent=text;
  return node;
}

export function mountStarGame(root, context='standalone', onPractice=null) {
  const embedded=Boolean(root.closest('.lab-inline'));
  const controller=new AbortController(),storageKey='xingkong-flight:v1:'+context;
  let draft={};try{draft=JSON.parse(localStorage.getItem(storageKey))||{};}catch{}
  let levelIndex=!embedded&&Number.isInteger(draft.level)&&flightLevels[draft.level]?draft.level:0;
  let program=Array.isArray(draft.program)&&draft.program.length<=8&&draft.program.every(c=>Object.hasOwn(labels,c))?[...draft.program]:['F'];
  let repeat=Number.isInteger(draft.repeat)&&draft.repeat>=1&&draft.repeat<=6?draft.repeat:1;
  const solved=new Set(Array.isArray(draft.solved)?draft.solved.filter(i=>Number.isInteger(i)&&flightLevels[i]):[]);
  let cursor=0,simulation=null,timer=null,ship,trail,board,disposed=false,angle=0,lastDirection=0;
  root.classList.add('interactive-experiment','flight-game');
  root.dataset.flightEmbedded=String(embedded);
  root.innerHTML=`<div class="flight-heading"><div><h2>星际指令</h2><p>拼出指令，让飞船替你寻找星光。</p></div><label>选择关卡<select name="flight-level"></select></label></div>
    <div class="flight-layout"><div class="flight-map"><div class="flight-board"></div><div class="flight-map-caption"><span data-flight-progress></span><span>圆环是终点，带叉圆块是障碍</span></div></div>
    <div class="flight-workbench"><p class="flight-goal"></p><div class="flight-command-buttons" aria-label="添加飞船指令">
      <button type="button" data-command="F"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>前进一步</button>
      <button type="button" data-command="L"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 20v-7a7 7 0 0 0-7-7H4m5-5L4 6l5 5"/></svg>左转 90°</button>
      <button type="button" data-command="R"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20v-7a7 7 0 0 1 7-7h8m-5-5 5 5-5 5"/></svg>右转 90°</button></div>
      <div class="flight-program-heading"><strong>我的指令</strong><button type="button" data-flight="clear">清空</button></div><ol class="flight-program" aria-label="我的指令，点击某条可删除"></ol>
      <label class="flight-repeat">把这组指令重复 <input type="number" name="flight-repeat" min="1" max="6" step="1" value="1" required> 次</label>
      <div class="lab-actions flight-run-actions"><button type="button" class="lab-primary" data-flight="run"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg>运行飞船</button><button type="button" data-flight="step">走一步</button><button type="button" data-flight="reset">重来</button></div>
      <p class="flight-feedback" role="status" aria-live="polite"></p><button type="button" class="flight-next lab-primary" data-flight="next" hidden>下一关</button>
      <details class="flight-hint"><summary>卡住了？看一点提示</summary><p></p></details>
    </div></div><details class="flight-explanation"><summary>刚才学到了什么？看看我的循环</summary><pre class="flight-code"></pre><p>这一组动作叫“循环体”；重复次数决定它执行多少遍。转向只改变朝向，前进才改变位置。moveForward 等是本游戏的指令示意，并非 Java 内置函数。</p></details><p class="flight-save-state">关卡和指令保存在当前浏览器，不计入课程成绩。</p>`;
  const $=selector=>root.querySelector(selector),levelSelect=$('[name=flight-level]'),repeatInput=$('[name=flight-repeat]');
  if(embedded){
    $('.flight-heading h2').textContent='让循环动起来';$('.flight-heading p').textContent='用飞船的一步，理解循环体的一次执行。';levelSelect.parentElement.hidden=true;
    $('[data-command=L]').hidden=true;$('[data-command=R]').hidden=true;program=program.filter(c=>c==='F');
    $('.flight-explanation').open=true;
    $('.flight-explanation>p').textContent='for 先把 n 设为 0；每次检查条件，成立才执行循环体，然后 n 加 1。循环体里有几条前进指令，每次重复就会前进几格。moveForward 是游戏指令示意，并非 Java 内置函数。';
  }
  if(onPractice){
    const practice=document.createElement('button');practice.type='button';practice.className='lab-primary lab-point-practice';practice.textContent='做本节练习，检验理解';practice.addEventListener('click',()=>{pause();controls();onPractice();},{signal:controller.signal});$('.flight-explanation').after(practice);
  }
  flightLevels.forEach((level,index)=>levelSelect.add(new Option(`第 ${index+1} 关 · ${level.name}`,index)));
  function save(){try{localStorage.setItem(storageKey,JSON.stringify({level:levelIndex,program,repeat,solved:[...solved]}));$('.flight-save-state').textContent='关卡和指令已保存在当前浏览器 · 不计入课程成绩';}catch{$('.flight-save-state').textContent='当前浏览器无法保存，离开后关卡和指令可能丢失。';}}
  function pause(){clearInterval(timer);timer=null;$('[data-flight=run]').textContent='继续运行';}
  function initial(){return {x:flightLevels[levelIndex].start[0],y:flightLevels[levelIndex].start[1],direction:0,collected:[],command:-1,iteration:0};}
  function makeBoard(){
    const level=flightLevels[levelIndex];
    board=svgNode('svg',{viewBox:'0 0 464 392',role:'img','aria-label':'星际指令棋盘'});
    for(let y=0;y<5;y++)for(let x=0;x<6;x++)board.append(svgNode('rect',{x:19+x*72,y:19+y*72,width:66,height:66,rx:10,class:'flight-cell'}));
    const [gx,gy]=level.end;
    board.append(svgNode('circle',{cx:52+gx*72,cy:52+gy*72,r:24,class:'flight-target'}));
    board.append(svgNode('text',{x:52+gx*72,y:79+gy*72,'text-anchor':'middle',class:'flight-goal-label'},'终点'));
    level.rocks.forEach(([x,y])=>{
      const group=svgNode('g',{transform:`translate(${52+x*72} ${52+y*72})`,class:'flight-rock'});
      group.append(svgNode('circle',{r:18}),svgNode('path',{d:'M-6-6 6 6M-6 6 6-6'}));board.append(group);
    });
    trail=svgNode('polyline',{class:'flight-trail',points:''});board.append(trail);
    level.stars.forEach(([x,y],index)=>board.append(svgNode('path',{d:'M0-14 4-4 14 0 4 4 0 14-4 4-14 0-4-4Z',transform:`translate(${52+x*72} ${52+y*72})`,class:'flight-star','data-star':index})));
    ship=svgNode('g',{class:'flight-ship'});ship.append(svgNode('circle',{r:24,class:'flight-ship-halo'}),svgNode('path',{d:'M19 0-13-13-7 0-13 13Z',class:'flight-ship-body'}));board.append(ship);
    $('.flight-board').replaceChildren(board);
  }
  function frameView(frame){
    const delta=(frame.direction-lastDirection+4)%4;angle+=(delta===3?-1:delta)*90;lastDirection=frame.direction;
    ship.style.transform=`translate(${52+frame.x*72}px,${52+frame.y*72}px) rotate(${angle}deg)`;
    board.setAttribute('aria-label',`6列5行棋盘。飞船在第${frame.x+1}列第${frame.y+1}行，朝${facing[frame.direction]}，已收集${frame.collected.length}颗星。`);
    board.querySelectorAll('[data-star]').forEach(star=>star.classList.toggle('is-collected',frame.collected.includes(Number(star.dataset.star))));
    const visited=simulation?simulation.frames.slice(0,cursor+1):[frame];trail.setAttribute('points',visited.map(p=>`${52+p.x*72},${52+p.y*72}`).join(' '));
    $('.flight-program').querySelectorAll('[data-index]').forEach(button=>{const active=Number(button.dataset.index)===frame.command;button.classList.toggle('is-executing',active);if(active)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});
    $('[data-flight-progress]').textContent=`星星 ${frame.collected.length} / 3 · 朝${facing[frame.direction]}`;
  }
  function controls(){
    const running=Boolean(timer),finished=simulation&&cursor===simulation.frames.length-1;
    levelSelect.disabled=running;repeatInput.disabled=running;
    root.querySelectorAll('[data-command]').forEach(button=>button.disabled=running||program.length>=8);
    root.querySelectorAll('[data-index]').forEach(button=>button.disabled=running);
    $('[data-flight=clear]').disabled=running||program.length===0;
    $('[data-flight=step]').disabled=running||!program.length||Boolean(finished);
    $('[data-flight=run]').disabled=!program.length||Boolean(finished);
    $('[data-flight=run]').textContent=running?'暂停':cursor?'继续运行':'运行飞船';
  }
  function message(text,status='ready'){$('.flight-feedback').textContent=text;root.dataset.flightStatus=status;}
  function reset(){
    pause();simulation=null;cursor=0;$('[data-flight=next]').hidden=true;
    frameView(initial());message('点“运行飞船”试试，或用“走一步”检查每个动作。');controls();
  }
  function renderProgram(){
    $('.flight-program').replaceChildren(...program.map((command,index)=>{
      const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.dataset.index=index;button.textContent=`${index+1}. ${labels[command]}`;button.setAttribute('aria-label',`移除第${index+1}条${labels[command]}指令`);li.append(button);return li;
    }));
    if(!program.length){const li=document.createElement('li');li.className='flight-empty';li.textContent='点上面的动作，把指令放到这里。最多 8 条。';$('.flight-program').append(li);}
    $('.flight-code').textContent=`for (int n = 0; n < ${repeat}; n++) {\n${program.map(c=>'    '+({F:'moveForward();',L:'turnLeft();',R:'turnRight();'}[c])).join('\n')}\n}`;
    controls();
  }
  function finish(){
    pause();const {status}=simulation,last=simulation.frames.at(-1);
    if(status==='won'){
      solved.add(levelIndex);save();
      message(embedded?`成功抵达。循环体有 ${program.length} 条前进指令，重复 ${repeat} 次，实际前进 ${program.length*repeat} 格。对照下面的循环代码，再用本节练习独立检验理解。`:levelIndex===2?'三关完成！你让一组指令重复执行，走出了阶梯路线。可以换一种写法再挑战。':`收齐 3 颗星并成功抵达！用了 ${program.length} 条指令，重复 ${repeat} 次。`,'won');
      $('[data-flight=next]').hidden=embedded||levelIndex===flightLevels.length-1;
    }else if(status==='edge'||status==='rock')message(`第 ${last.iteration} 次重复的第 ${last.command+1} 条指令${status==='edge'?'越出了棋盘':'撞上了障碍'}。改一下指令或重复次数，再试一次。`,'failed');
    else message(status==='stars'?`程序执行完了，还差 ${3-last.collected.length} 颗星。检查路线是否经过了每颗星。`:'星星收齐了，还没有停到圆环终点。调整路线再试试。','failed');
    controls();
  }
  function step(){
    if(!simulation)simulation=simulateFlight(levelIndex,program,repeat);
    if(cursor>=simulation.frames.length-1)return;
    const frame=simulation.frames[++cursor];frameView(frame);
    message(`第 ${frame.iteration} / ${repeat} 次重复 · 执行第 ${frame.command+1} 条：${labels[program[frame.command]]}`,'playing');
    if(cursor===simulation.frames.length-1)finish();else controls();
  }
  function startLevel(index){
    levelIndex=index;levelSelect.value=index;$('.flight-goal').textContent=flightLevels[index].goal;$('.flight-hint p').textContent=flightLevels[index].hint;
    repeatInput.value=repeat;makeBoard();reset();renderProgram();
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button||button.disabled)return;
    if(button.dataset.command){program.push(button.dataset.command);reset();renderProgram();save();return;}
    if(button.dataset.index!==undefined){program.splice(Number(button.dataset.index),1);reset();renderProgram();save();return;}
    const action=button.dataset.flight;
    if(action==='clear'){program=[];reset();renderProgram();save();}
    if(action==='reset')reset();
    if(action==='step')step();
    if(action==='run'){
      if(timer){pause();message('已暂停，可以逐步检查，也可以继续运行。');controls();}
      else{
        step();if(simulation&&cursor<simulation.frames.length-1){timer=setInterval(()=>{
          if(disposed||!root.isConnected||document.hidden||root.closest('[hidden]')||(root.closest('details.lab-inline')&&!root.closest('details.lab-inline').open)){pause();message('已暂停。点击“继续运行”接着探索。');controls();return;}
          step();
        },480);controls();}
      }
    }
    if(action==='next'&&levelIndex<flightLevels.length-1){program=[];repeat=1;startLevel(levelIndex+1);save();}
  },{signal:controller.signal});
  repeatInput.addEventListener('change',()=>{
    if(!repeatInput.checkValidity()){repeatInput.value=repeat;message('重复次数请选择 1 到 6 的整数。');return;}
    repeat=Number(repeatInput.value);reset();renderProgram();save();
  },{signal:controller.signal});
  levelSelect.addEventListener('change',()=>{program=[];repeat=1;startLevel(Number(levelSelect.value));save();},{signal:controller.signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){pause();message('已暂停，回来后可继续运行。');controls();}},{signal:controller.signal});
  startLevel(levelIndex);
  return ()=>{disposed=true;pause();controller.abort();root.classList.remove('flight-game');delete root.dataset.flightStatus;delete root.dataset.flightEmbedded;};
}
