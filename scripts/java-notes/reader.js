'use strict';
// No network, telemetry, persistence or code execution. Render just one lesson
// at a time and insert every course string as text (including code and choices).
const $ = id => document.getElementById(id);
// Follow the computer until the reader chooses a theme for this session.
const scheme = matchMedia('(prefers-color-scheme: dark)');
function setNight(night) {
  document.documentElement.classList.toggle('night', night);
  $('mode').setAttribute('aria-pressed', String(night));
}
setNight(scheme.matches);
const follow = e => setNight(e.matches);
scheme.addEventListener('change',follow);
$('mode').onclick = () => {
  scheme.removeEventListener('change',follow);
  setNight(!document.documentElement.classList.contains('night'));
};
const lessons = JSON.parse($('data').textContent);
const byId = new Map(lessons.map(l => [l.id,l]));
const chapters = new Map();
const answers = new Map();
const records = [];
const pad = n => String(n).padStart(2,'0');
const normalize = text => text.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
const mobile = matchMedia('(max-width:740px)');
let current, returnTo;
function make(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
const p = (text,cls) => make('p',text,cls);
const pre = text => make('pre',text);
function group(label,cls) {
  const node = make('details',undefined,cls);
  node.append(make('summary',label));
  return node;
}
function identify(node,id) {
  node.id = id;
  node.tabIndex = -1;
  return node;
}
function link(label,id,cls) {
  const node = make('a',label,cls);
  node.href = '#' + id;
  return node;
}
function menu(open) {
  $('panel').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',String(open));
  $('menu').textContent = open ? '收起目录' : '目录与搜索';
}
for (const lesson of lessons) {
  const {id,chapter,title,chapterTitle,paragraphs,concepts} = lesson;
  if (!chapters.has(chapter)) chapters.set(chapter,[]);
  chapters.get(chapter).push(lesson);
  lesson.labels = new Map(lesson.points);
  const add = (target,label,body='',priority=1) => records.push({
    target,id,label,title,priority,key:normalize(label),text:normalize(body),chapter,chapterTitle
  });
  add(id,title,[lesson.objective,chapterTitle,id,lesson.reading.topic,lesson.reading.opening,lesson.reading.lead,...lesson.reading.rows.flat()].join(' '),2);
  concepts.forEach(({title,start,end},i)=>{
    add(id+'-s'+i,title,'',3);
    for (let n=start;n<end;n++) {
      const term = lesson.labels.get(n);
      add(id+'-p'+n,term||title,paragraphs[n],term ? 4 : 0);
    }
  });
  lesson.glossary.forEach(([word,meaning],i)=>add(id+'-g'+i,word,meaning));
}
function navigation() {
  const query = normalize($('search').value);
  const nav = $('nav');
  nav.replaceChildren();
  $('clear').hidden = !query;
  if (!query) {
    $('status').textContent = `${chapters.size} 章 · ${lessons.length} 节 · ${lessons.reduce((n,l)=>n+l.points.length,0)} 条细讲`;
    for (const [n,items] of chapters) {
      const chapter = group(`${pad(n)}　${items[0].chapterTitle}`);
      chapter.open = n === current.chapter;
      for (const item of items) {
        const entry = link('',item.id,'line');
        entry.append(make('span',pad(item.number),'num'),make('span',item.title));
        if (item === current) entry.setAttribute('aria-current','page');
        chapter.append(entry);
      }
      nav.append(chapter);
    }
    const selected = nav.querySelector('[aria-current]');
    if (selected) nav.scrollTop += selected.getBoundingClientRect().top - nav.getBoundingClientRect().top - nav.clientHeight / 2;
    return;
  }
  const found = [];
  for (const item of records) {
    const rank = item.priority && item.key===query ? 5 : normalize(item.id)===query && item.id===item.target ? 4
      : item.priority && item.key.includes(query) ? 3 : item.text.includes(query) ? 1 : 0;
    if (rank) found.push({item,score:rank*10+item.priority});
  }
  found.sort((a,b)=>b.score-a.score);
  $('status').textContent = `命中 ${found.length} 处 · ${new Set(found.map(x=>x.item.id)).size} 节`;
  if (!found.length) nav.append(p('没有找到。可试“自增”“代理对”“二分查找”或直接输入课时 ID。'));
  for (const {item} of found) {
    const entry = link(item.label,item.target);
    const context = item.target===item.id ? item.chapterTitle : item.title;
    entry.append(make('small',`第 ${item.chapter} 章 · ${context}`));
    if (!item.priority) {
      const text = byId.get(item.id).paragraphs[Number(item.target.split('-p').at(-1))];
      const begin = Math.max(0,normalize(text).indexOf(query)-10);
      entry.append(make('small',(begin?'…':'')+text.slice(begin,begin+56)+(begin+56<text.length?'…':'')));
    }
    nav.append(entry);
  }
  nav.scrollTop = 0;
}
function question(lesson,index,number) {
  const [topic,text,choices,correct,why,code] = lesson.questions[index];
  const id = `${lesson.id}-q${index}`;
  const card = identify(make('div',undefined,'question'),id);
  const buttons = make('div',undefined,'options');
  const feedback = make('div',undefined,'feedback');
  const [source,heading] = lesson.revisit[index];
  const section = byId.get(source).concepts.findIndex(s=>s.title===heading);
  feedback.setAttribute('aria-live','polite');
  const prefix = index < lesson.questions.length - lesson.optional ? topic + ' · ' : '';
  card.append(make('h3',`${number}. ${prefix}${text}`));
  if (code) card.append(pre(code));
  card.append(buttons,feedback);
  function select(value) {
    answers.set(id,value);
    Array.from(buttons.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(value===i)));
    const right = value === correct;
    const result = p(right ? '答对了。' : '提示：' + lesson.choiceHints[index][value],'verdict '+(right?'correct':'wrong'));
    const review = link(`回看 ${source} · ${heading}`,`${source}-s${section}`);
    review.addEventListener('click',()=>{returnTo=id;});
    const solution = group('核对答案与解析');
    solution.append(p(`正确选项：${'ABCD'[correct]}。${why}`));
    feedback.replaceChildren(result,review,solution);
  }
  choices.forEach((text,i)=>{
    const button = make('button');
    button.type='button';
    button.setAttribute('aria-pressed','false');
    button.append(make('b','ABCD'[i]),make('span',text));
    button.addEventListener('click',event=>{
      select(i);
      if (!event.isTrusted) return;
      const excess = feedback.firstElementChild.getBoundingClientRect().bottom - innerHeight + 14;
      const top = mobile.matches ? $('panel').getBoundingClientRect().bottom : 0;
      const dy = Math.min(excess, button.getBoundingClientRect().top - top - 10);
      if (dy > 0) window.scrollBy({ top:Math.ceil(dy), behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    buttons.append(button);
  });
  if (answers.has(id)) select(answers.get(id));
  return card;
}
function examplePanel(example) {
  const panel = group('代码示例 · '+example.title,'example');
  panel.append(pre(example.code));
  if (example.input) panel.append(make('h3','示例输入'),pre(example.input));
  panel.append(make('h3','预期输出'),pre(example.output),make('h3','逐步读代码'));
  const ol = make('ol');
  for (const step of example.steps) ol.append(make('li',step));
  const change = group('只改一处，结果怎样变化？','change');
  change.append(p('把原例中的：'),pre(example.change.from),p('换成：'),pre(example.change.to),
    p('其余不变，输出：'),pre(example.change.output),p(example.change.explanation));
  panel.append(ol,change);
  return panel;
}
function exampleQuestion(title,question,explanation,cls) {
  const panel=group(title,cls);
  const answer=group('查看参考解析');
  answer.append(p(explanation));
  panel.append(p(question), answer);
  return panel;
}
function preview(reading) {
  return readingTable(reading, 'preview', left => make('code',left));
}
function render(l) {
  const {id,title,number,concepts,points,paragraphs,labels} = l;
  document.title = title+' · Java 知识库 · 仰望星空';
  $('path').textContent = `${l.stage}　/　第 ${l.chapter} 章 · ${l.chapterTitle}`;
  const article = $('lesson');
  const focus = make('h2',l.reading.topic,'reading-focus');
  article.replaceChildren(p(`第 ${pad(number)} 节　·　Java ${l.release}　·　${points.length} 条细讲`,'eyebrow'),make('h1',title),
    focus, p(l.reading.opening,'goal'), p(l.reading.lead,'reading-lead'), preview(l.reading));
  if (l.requires.length) {
    const prior=p('先修回顾　','prior');
    for (const key of l.requires) prior.append(link(byId.get(key).title,key));
    article.append(prior);
  }
  const outline = group(`本节索引 · ${concepts.length} 部分`,'outline');
  const toc = make('ol');
  outline.append(toc);
  article.append(outline);
  concepts.forEach(({title,start,end},i)=>{
    if (i===l.reading.core) article.append(make('p','深入阅读','deeper'));
    const target = id+'-s'+i;
    const row = make('li');
    row.append(link(title,target));
    toc.append(row);
    const block=make('section');
    const heading = identify(make('h2'),target);
    heading.append(make('span',pad(i+1)),document.createTextNode(title));
    block.append(heading);
    for(let j=start;j<end;j++) {
      const label=labels.get(j);
      const text=paragraphs[j];
      const para=identify(p('',label?'fine':''),id+'-p'+j);
      if (label) para.append(make('strong',label+'：'),document.createTextNode(text.slice(label.length+1)));
      else para.textContent=text;
      block.append(para);
    }
    article.append(block);
  });
  const glossary=group('代码和术语 · '+l.glossary.length+' 条');
  const definitions=make('dl');
  l.glossary.forEach(([label,definition],i)=>definitions.append(identify(make('dt',label),id+'-g'+i),make('dd',definition)));
  glossary.append(definitions);
  article.append(glossary,exampleQuestion('换个条件',l.reasoning.question,l.reasoning.solution,'reasoning'),examplePanel(l.example));
  const count = l.questions.length-l.optional;
  const test = group('随堂自测 · '+count+' 道选择','self');
  test.append(p('选错时先看提示，可以改选或回看讲义。','answer-title'));
  for(let i=0;i<count;i++)test.append(question(l,i,i+1));
  article.append(test);
  if (l.optional) {
    const optional=group('章末练习（选做） · '+l.optional+' 道选择','optional');
    for(let i=count;i<l.questions.length;i++)optional.append(question(l,i,i-count+1));
    article.append(optional);
  }
  const {question:prompt,explanation,connection,source,title:origin} = l.publicPractice;
  const extension=exampleQuestion('公开资料延伸题 · 站内自拟或改编',prompt,explanation,'extension');
  const external=make('a','参考资料 · '+origin);
  external.href=source;
  external.rel='noreferrer noopener';
  external.target='_blank';
  extension.append(p('对照资料时：'+connection),external);
  article.append(extension);
  const sources=group('教材对读与补充资料 · 外部链接');
  const list=make('ul');
  for (const source of l.sources) {
    const row=make('li');
    const item=make('a',source.title);
    item.href=source.url;
    item.rel='noreferrer noopener';
    item.target='_blank';
    row.append(item);list.append(row);
  }
  sources.append(list);
  const paging=make('div',undefined,'paging');
  for (const [adjacent,caption] of [[lessons[number-2],'← 上一节'],[lessons[number],'下一节 →']]) {
    const entry=adjacent ? link(adjacent.title,adjacent.id) : make('span');
    if(adjacent)entry.prepend(make('small',caption));
    paging.append(entry);
  }
  article.append(sources,paging);
}
function visit() {
  const route = location.hash.slice(1).match(/^(J\d+(?:-\d+)?)(?:-[spgq]\d+)?$/);
  const l = byId.get(route?.[1]) || lessons[0];
  const changed = current !== l;
  current=l;
  if (changed) { render(l); navigation(); }
  menu(false);
  const target = route && $(route[0]);
  if (route?.[0]===returnTo) returnTo = null;
  $('return').hidden=!returnTo;
  if(returnTo) $('return').href='#'+returnTo;
  if(target && $('lesson').contains(target)) {
    const parent=target.closest('details');
    if (parent) parent.open=true;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  } else {
    $('read').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
$('menu').onclick=()=>{
  const open=!$('panel').classList.contains('open');
  menu(open);
  if (open) {navigation();$('search').focus({preventScroll:true});}
};
$('print').onclick=()=>window.print();
$('search').oninput=navigation;
$('clear').onclick=()=>{$('search').value='';navigation();$('search').focus();};
$('search').addEventListener('keydown',e=>{
  if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key==='ArrowDown') { e.preventDefault(); $('nav').querySelector('a')?.focus(); }
  if(e.key==='Enter'){e.preventDefault();$('nav').querySelector('a')?.click();}
});
document.addEventListener('keydown',e=>{
  if(e.isComposing || e.ctrlKey || e.altKey || e.metaKey)return;
  if(e.key==='/' && e.target!==$('search')) {
    e.preventDefault();menu(mobile.matches);$('search').focus({preventScroll:true});$('search').select();
  }
  if(e.key==='Escape'){
    if(e.target===$('search') && $('search').value){e.preventDefault();$('clear').click();}
    else if(mobile.matches){menu(false);$('menu').focus();}
  }
});
document.addEventListener('click',e=>{
  const entry=e.target.closest('a[href^="#"]');
  if(!entry || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
  if(entry.classList.contains('skip')) {
    e.preventDefault();
    menu(false);
    $('read').focus({preventScroll:true});
    window.scrollTo(0,0);
    return;
  }
  if(!entry.closest('.feedback'))returnTo=null;
  if (entry.hash===location.hash){e.preventDefault();visit();}
});
$('nav').addEventListener('keydown',e=>{
  if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey || !['ArrowUp','ArrowDown'].includes(e.key))return;
  const options=[...$('nav').querySelectorAll('a,summary')].filter(n=>n.getClientRects().length);
  const i=options.indexOf(e.target);
  if(i<0)return;
  e.preventDefault();
  if(i===0 && e.key==='ArrowUp') $('search').focus();
  else options[i+(e.key==='ArrowUp'?-1:1)]?.focus();
});
window.addEventListener('hashchange',visit);
visit();
