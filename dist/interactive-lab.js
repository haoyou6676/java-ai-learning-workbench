import {mountStarGame} from './star-game.js';
const bounded = (value, min, max, fallback) => Number.isFinite(Number(value)) ? Math.min(max, Math.max(min, Math.trunc(Number(value)))) : fallback;

// A deliberately small, explicit model: fixed prices, whole goods, no borrowing or resale.
export function budgetResult(input = {}) {
  const budget = bounded(input.budget, 30, 120, 60);
  const price = [5, 10, 15].includes(Number(input.price)) ? Number(input.price) : 10;
  const movies = bounded(input.movies, 0, Math.floor(budget / 30), 1);
  const capacity = Math.floor((budget - movies * 30) / price);
  const teas = bounded(input.teas, 0, capacity, 0);
  return {budget, price, movies, teas, capacity, remaining: budget - movies * 30 - teas * price, teaCostOfMovie: 30 / price};
}

export function loopTrace(rawLimit = 4, rawOperator = '<') {
  const limit = bounded(rawLimit, 1, 8, 4), operator = rawOperator === '<=' ? '<=' : '<';
  const trace = [], output = [];
  let sum = 0;
  const emit = (line, i, message) => trace.push({line, i, sum, output: [...output], message});
  emit(0, null, '先准备一个累加器 sum，初始值是 0。');
  let i = 1;
  emit(1, i, '进入 for：只在开始时把 i 设为 1。');
  while (operator === '<=' ? i <= limit : i < limit) {
    emit(1, i, `${i} ${operator} ${limit} 成立，可以执行循环体。`);
    const previous = sum;
    sum += i;
    emit(2, i, `sum += i：把 ${previous} 加上 ${i}，得到 ${sum}。`);
    output.push(String(sum));
    emit(3, i, `println 输出当前的 sum：${sum}。`);
    i++;
    emit(1, i, `执行 i++，i 变成 ${i}；接下来重新检查条件。`);
  }
  emit(1, i, `${i} ${operator} ${limit} 不成立，离开循环。`);
  output.push('结束');
  emit(5, null, '执行循环后面的语句。i 的作用域已经结束，不能在循环外访问。');
  return {limit, operator, iterations: operator === '<=' ? limit : limit - 1, sum, trace};
}

export function experimentForPoint(text = '', subject = '') {
  if (/机会成本|预算约束|预算线|稀缺性|稀缺与选择/.test(text)) return 'budget';
  if (/\bfor\b|循环结构|循环边界|循环语句/i.test(text) && /java/i.test(text + ' ' + subject)) return 'loop';
  return null;
}

export const experimentTitles = {budget: '预算与取舍', loop: '看见 for 循环的每一步'};

export function mountInteractiveLab(root, kind = 'budget', context = 'standalone', onPractice = null) {
  if (kind === 'game') return mountStarGame(root,context,onPractice);
  kind = kind === 'loop' ? 'loop' : 'budget';
  const key = `xingkong-interactive:v1:${kind}:${context}`;
  const controller = new AbortController();
  let draft = {}, timer = null, cursor = 0, mission = false, disposed = false;
  try { draft = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* Keep the experiment usable with storage disabled. */ }
  root.classList.add('interactive-experiment');
  // All HTML below is fixed application copy. Student text is assigned through value/textContent.
  root.innerHTML = `<h2>${kind === 'budget' ? '一张电影票，让你放弃了什么？' : '循环不是一下子发生的'}</h2>
    <p class="lab-description">${kind === 'budget' ? '你有一笔零花钱。拖动滑块安排电影，再亲手买茶，看看钱还能做什么。' : '点击“下一步”，跟着高亮代码看 i、sum 和输出。改一下边界，再运行一次。'}</p>
    <div class="lab-workspace"><div class="lab-controls"></div><div class="lab-stage"></div></div>
    <form class="lab-prediction"><label></label><div class="lab-actions"><input name="prediction" type="number" min="0" max="24" step="1" required aria-label="我的预测数量"><button type="submit">验证我的猜想</button></div><p class="lab-feedback" role="status"></p></form>
    <details class="lab-notes"><summary>记下我的发现</summary><label>我改变了什么？结果为什么会这样？<textarea name="observation" rows="3" maxlength="2400" placeholder="例如：我以为……，改变条件后发现……"></textarea></label></details><button type="button" class="lab-primary lab-point-practice" hidden>做本节练习，检验理解</button><p class="lab-save-state" role="status">实验设置和笔记只保存在当前浏览器，不计分。</p>`;
  const $ = selector => root.querySelector(selector), controls = $('.lab-controls'), stage = $('.lab-stage');
  const prediction = $('[name=prediction]'), feedback = $('.lab-feedback'), notes = $('[name=observation]');
  if(onPractice){$('.lab-point-practice').hidden=false;$('.lab-point-practice').addEventListener('click',onPractice);}
  notes.value = typeof draft.notes === 'string' ? draft.notes.slice(0, 2400) : '';
  prediction.value = typeof draft.prediction === 'string' && /^\d{1,2}$/.test(draft.prediction) ? draft.prediction : '';
  let state = kind === 'budget' ? budgetResult(draft.state) : {limit: loopTrace(draft.state?.limit).limit, operator: draft.state?.operator === '<=' ? '<=' : '<'};
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({state, prediction: prediction.value, notes: notes.value}));
      $('.lab-save-state').textContent = '已保存在当前浏览器 · 不计入课程成绩';
    } catch { $('.lab-save-state').textContent = '当前浏览器无法保存，请复制笔记后再离开。'; }
  }
  function clearFeedback() { feedback.textContent = ''; delete feedback.dataset.result; }
  function range(name, label, min, max, step = 1) {
    const field = document.createElement('label'); field.className = 'lab-control';
    field.innerHTML = `<span>${label}<output></output></span><input name="${name}" type="range" min="${min}" max="${max}" step="${step}">`;
    controls.append(field); return field.querySelector('input');
  }
  function stop() {
    clearInterval(timer); timer = null;
    const button = $('[data-action=play]'); if (button) button.textContent = '自动运行';
  }
  let render;
  if (kind === 'budget') {
    const budget = range('budget', '可用预算', 30, 120, 10), price = range('price', '一杯茶的价格', 5, 15, 5), movies = range('movies', '买几张电影票', 0, 4);
    controls.insertAdjacentHTML('beforeend', '<div class="lab-actions"><button type="button" data-action="reset">恢复初始条件</button></div>');
    stage.innerHTML = `<h3>你的零花钱，正在去哪儿？</h3><div class="lab-budget-bar" role="img" aria-label="预算分配"><span data-bar="movie"></span><span data-bar="tea"></span></div><ul class="lab-budget-key"><li>电影票</li><li>茶</li><li>剩余的钱</li></ul><p class="lab-live-result" aria-live="polite"></p><p class="lab-explanation"></p><div class="lab-actions"><button type="button" data-action="buy">再买一杯茶</button><button type="button" data-action="undo">退回一杯茶</button></div><div class="lab-mission"><button type="button" data-action="mission">试试挑战：给自己留 10 元</button><div data-mission hidden><p>用 60 元，至少买 1 张电影票、2 杯茶，还要留下至少 10 元。</p><button type="button" data-action="check">检查我的安排</button><p data-mission-result role="status"></p></div></div>`;
    render = () => {
      state = budgetResult(state);
      budget.value = state.budget; price.value = state.price; movies.max = Math.floor(state.budget / 30); movies.value = state.movies;
      for (const [input, value] of [[budget, `${state.budget} 元`], [price, `${state.price} 元`], [movies, `${state.movies} 张 · 每张 30 元`]]) input.previousElementSibling.querySelector('output').textContent = value;
      $('[data-bar=movie]').style.width = `${state.movies * 30 / state.budget * 100}%`;
      $('[data-bar=tea]').style.width = `${state.teas * state.price / state.budget * 100}%`;
      $('.lab-budget-bar').setAttribute('aria-label', `电影花费 ${state.movies * 30} 元，茶花费 ${state.teas * state.price} 元，剩余 ${state.remaining} 元`);
      $('.lab-live-result').textContent = `${state.movies} 张电影票，${state.teas} 杯茶，剩 ${state.remaining} 元`;
      $('.lab-explanation').textContent = `按现在的茶价，一张 30 元电影票的价格相当于 ${state.teaCostOfMovie} 杯茶。多选一种东西，就少了一部分选择其他东西的空间。`;
      $('.lab-prediction label').textContent = `如果只买 ${state.movies} 张电影票，不买其他东西，剩下的钱最多买几杯茶？`;
      $('[data-action=buy]').disabled = state.remaining < state.price;
      $('[data-action=undo]').disabled = state.teas === 0;
      $('[data-mission]').hidden = !mission;
    };
    for (const input of [budget, price, movies]) input.addEventListener('input', () => {
      state[input.name] = Number(input.value); clearFeedback();
      if (mission && input !== movies) mission = false;
      $('[data-mission-result]').textContent = '';
      render(); save();
    });
    stage.insertAdjacentHTML('beforeend', '<p class="lab-explanation" style="margin-top:20px">简化条件：价格不变、只能整杯购买、不借钱，可退回茶。这里观察预算取舍；完整的机会成本还取决于你最看重的被放弃选项，不能把所有放弃项相加。</p>');
    root.addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.action;
      if (!action) return;
      if (action !== 'check') $('[data-mission-result]').textContent = '';
      if (action === 'buy' && state.remaining >= state.price) state.teas++;
      if (action === 'undo' && state.teas > 0) state.teas--;
      if (action === 'reset') { state = budgetResult(); mission = false; clearFeedback(); }
      if (action === 'mission') { state = budgetResult({budget: 60, price: 10, movies: 0, teas: 0}); mission = true; $('[data-mission-result]').textContent = ''; clearFeedback(); }
      if (action === 'check') $('[data-mission-result]').textContent = state.movies >= 1 && state.teas >= 2 && state.remaining >= 10 ? '安排成功：电影、茶和预留的钱都照顾到了。再想想：若茶涨价到 15 元，还能这样安排吗？' : '还没同时满足三个条件。试着调整电影票数量，再增减茶的杯数。';
      render(); save();
    }, {signal: controller.signal});
  } else {
    const limit = range('limit', '循环上限', 1, 8);
    controls.insertAdjacentHTML('beforeend', '<label class="lab-control"><span>什么时候继续循环？</span><select name="operator"><option value="&lt;">i &lt; 上限（不包含上限）</option><option value="&lt;=">i &lt;= 上限（包含上限）</option></select></label><div class="lab-actions"><button type="button" class="lab-primary" data-action="next">下一步</button><button type="button" data-action="play">自动运行</button><button type="button" data-action="reset">从头运行</button></div>');
    stage.innerHTML = '<h3>跟着代码走一遍</h3><pre class="lab-code" aria-label="Java 示例程序"></pre><dl class="lab-variables"><div><dt>当前 i</dt><dd data-var="i"></dd></div><div><dt>累计 sum</dt><dd data-var="sum"></dd></div></dl><pre class="lab-console" aria-label="程序实际输出"></pre><p class="lab-trace-message" role="status"></p>';
    stage.insertAdjacentHTML('beforeend', '<p class="lab-explanation" style="margin-top:16px">这是固定 Java 示例的逐步模拟，按代码规则计算；不是在线 Java 编译器。</p>');
    render = () => {
      const model = loopTrace(state.limit, state.operator), current = model.trace[cursor];
      limit.value = model.limit; limit.previousElementSibling.querySelector('output').textContent = model.limit;
      $('[name=operator]').value = model.operator;
      const lines = ['int sum = 0;', `for (int i = 1; i ${model.operator} ${model.limit}; i++) {`, '  sum += i;', '  System.out.println(sum);', '}', 'System.out.println("结束");'];
      $('.lab-code').replaceChildren(...lines.map((text, index) => {
        const line = document.createElement('span'); line.textContent = text;
        if (index === current.line) { line.className = 'is-current'; line.setAttribute('aria-current', 'step'); } return line;
      }));
      $('[data-var=i]').textContent = current.i ?? '—'; $('[data-var=sum]').textContent = current.sum;
      $('.lab-console').textContent = current.output.join('\n') || '（尚未输出）';
      $('.lab-trace-message').textContent = `${cursor + 1} / ${model.trace.length} 步 · ${current.message}`;
      $('.lab-prediction label').textContent = `从 1 开始，条件是 i ${model.operator} ${model.limit}，你猜 sum += i 一共执行几次？`;
      const done = cursor === model.trace.length - 1;
      $('[data-action=next]').disabled = done; $('[data-action=play]').disabled = done;
      if (done) stop();
    };
    for (const input of [limit, $('[name=operator]')]) input.addEventListener(input === limit ? 'input' : 'change', () => {
      stop(); cursor = 0; state = {limit: Number(limit.value), operator: $('[name=operator]').value}; clearFeedback(); render(); save();
    });
    root.addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.action;
      if (action === 'next') { stop(); cursor = Math.min(cursor + 1, loopTrace(state.limit, state.operator).trace.length - 1); render(); }
      if (action === 'reset') { stop(); cursor = 0; render(); }
      if (action === 'play') {
        if (timer) stop();
        else {
          $('[data-action=play]').textContent = '暂停';
          timer = setInterval(() => {
            if (disposed || !root.isConnected || root.closest('[hidden]') || (root.closest('details.lab-inline') && !root.closest('details.lab-inline').open)) { stop(); return; }
            cursor++; render();
          }, 650);
        }
      }
    }, {signal: controller.signal});
  }
  $('.lab-prediction').addEventListener('submit', event => {
    event.preventDefault();
    const guess = Number(prediction.value), expected = kind === 'budget' ? budgetResult(state).capacity : loopTrace(state.limit, state.operator).iterations;
    const correct = guess === expected;
    feedback.dataset.result = correct ? 'correct' : 'incorrect';
    feedback.textContent = (correct ? '这次猜对了。' : `再对照条件看看：应当是 ${expected}。`) + (kind === 'budget' ? ` ${state.budget} − ${state.movies} × 30 = ${state.budget - state.movies * 30} 元，再除以茶价 ${state.price} 元，最多 ${expected} 杯。` : ` 从 1 开始逐个检查 i ${state.operator} ${state.limit}，循环体执行 ${expected} 次。点击“下一步”，验证边界发生了什么。`);
    save();
  });
  notes.addEventListener('input', save); prediction.addEventListener('input', () => { clearFeedback(); save(); });
  const pauseHidden = () => { if (document.hidden) stop(); };
  document.addEventListener('visibilitychange', pauseHidden);
  render();
  return () => { disposed = true; stop(); controller.abort(); document.removeEventListener('visibilitychange', pauseHidden); };
}

if (typeof document !== 'undefined' && document.querySelector('#interactive-lab')) {
  const choice = document.querySelector('#lab-choice'), root = document.querySelector('#interactive-lab');
  const requested = new URL(location.href).searchParams.get('experiment');
  if(requested==='budget'){const legacy=new Option('历史示例：预算与取舍','budget');choice.add(legacy);}
  choice.value = ['loop','budget'].includes(requested) ? requested : 'game';
  let dispose = mountInteractiveLab(root, choice.value);
  choice.addEventListener('change', () => {
    dispose(); dispose = mountInteractiveLab(root, choice.value);
    const url = new URL(location.href); url.searchParams.set('experiment', choice.value); history.replaceState(null, '', url);
  });
  addEventListener('pagehide', () => dispose());
}
