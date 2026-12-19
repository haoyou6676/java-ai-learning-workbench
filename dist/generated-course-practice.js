import {choiceSteps, reviewQuestions} from './course-framework.js';
const element=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};

function content(text) {
  const group=element('div');
  for(const part of text.split(/(```[^\n]*\n[\s\S]*?```)/g)){
    if(!part.trim())continue;
    if(part.startsWith('```')){
      const pre=element('pre');
      pre.append(element('code',part.slice(part.indexOf('\n')+1,-3).trimEnd()));
      group.append(pre);
    }else group.append(element('p',part.trim()));
  }
  return group;
}
function writeAnswer(label) {
  const field=element('label',label);
  const input=element('textarea');
  input.rows=4;
  input.maxLength=12000;
  field.append(input);
  return field;
}
function solution(label,lines) {
  const details=element('details');
  details.append(element('summary',label));
  for(const line of lines)details.append(content(line));
  return details;
}
export function generatedPractice(task,review,points,{legacy=false,revisit,point}={}) {
  const panel=element('section');
  panel.className='workbench-recap generated-practice';
  const answer=solution('核对做法与结果',[task.solution]);
  panel.append(content(task.prompt),writeAnswer('我的作答'),answer);
  function link(target,term,rule) {
    const button=element('button','回看：'+(term||points[target]));
    button.type='button';button.className='quiet reading-return-rule';
    button.onclick=()=>revisit(target,term,rule,button);
    return button;
  }
  if(revisit && task.basedOn)answer.append(link(point,task.basedOn));
  // v1 records may contain a third free-form question. Keep the saved data
  // intact but do not create another answer box or another step for it.
  const questions=reviewQuestions(review);
  if(!questions?.length)return panel;
  const chapter=element('details');
  chapter.className='practice-chapter';
  chapter.append(element('summary',`章末练习（选做） · ${questions.length} 道选择`));
  for(const [index,q] of questions.entries()){
    const box=element('section');
    box.append(element('h4','选择题 '+(index+1)),content(q.prompt));
    const letter='ABCD'[q.answer];
    const reasoning=solution('核对答案与解析',['正确选项是 '+letter+'。',...choiceSteps(q,legacy),'依据 · '+points[q.point]+'：'+q.rule]);
    const choices=element('div'),feedback=element('p');feedback.setAttribute('aria-live','polite');
    choices.className='practice-choices';
    const back=revisit && link(q.point,null,q.rule);
    if(back)back.hidden=true;
    reasoning.hidden=true;
    q.options.forEach((option,i)=>{
      const button=element('button','ABCD'[i]+'　'+option);button.type='button';button.className='quiet';
      button.setAttribute('aria-pressed','false');
      button.onclick=()=>{
        for(const b of choices.children)b.setAttribute('aria-pressed',String(b===button));
        const correct=i===q.answer;
        feedback.textContent=correct?'回答正确。':'还不对，可以回看讲解再试一次。';
        if(back)back.hidden=correct;
        reasoning.hidden=false;reasoning.open=correct;
      };
      choices.append(button);
    });
    box.append(choices,feedback);
    if(back)box.append(back);
    box.append(reasoning);chapter.append(box);
  }
  panel.append(chapter);
  return panel;
}
