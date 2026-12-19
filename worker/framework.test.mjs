import {javaDirectory} from '../dist/course-directory-index.js';
import {javaKnowledge} from '../dist/java-knowledge.js';
import {javaMechanisms} from './generated-course-framework.mjs';
import assert from 'node:assert/strict';
import {generateExploration} from './exploration.mjs';
import {sample, context} from '../scripts/fixtures/java-generated-example.mjs';

// Exercise the real preparation path for every label. Matching just a chapter
// ID is insufficient if the requested explanation is lost during truncation.
const prepare=(label,title='本节要点',language='Java SE 21')=>javaMechanisms({
  plan:{title:language},currentStep:{title,knowledgePoints:Array.isArray(label)?label:[label]},
});
let fine=0,sections=0;
for(const lesson of javaDirectory.flatMap(stage=>stage.chapters.flatMap(chapter=>chapter.lessons))) {
  const {id,title}=lesson;
  assert.equal(prepare(title)?.[0].id,id,title);
  const seen=new Set();
  for(const [heading,term,detail] of javaKnowledge[id]) {
    const notes=prepare(term)?.find(n=>n.id===id);
    assert.ok(notes?.details.some(d=>d.term===term && d.detail===detail),`${id} → ${term}`);
    assert.ok(notes.details.length<=3);
    fine++;
    if(seen.has(heading))continue;
    seen.add(heading);
    assert.ok(prepare(heading)?.some(n=>n.id===id && n.details.some(d=>javaKnowledge[id].some(([name,t])=>name===heading && t===d.term))),heading);
    sections++;
  }
}
assert.deepEqual(prepare('默认值','注解').map(n=>n.id),['J26-1']);
assert.deepEqual(prepare('空串与空白串','读写文本').map(n=>n.id),['J20-2']);
assert.deepEqual(prepare('默认值').map(n=>n.id),['J10-1','J26-1']);
assert.deepEqual(prepare(['插入点的编码','排序的返回类型','稳定性'])[0].details.map(d=>d.term),['插入点的编码','排序的返回类型','稳定性']);
assert.equal(prepare('如何调用 offsetByCodePoints()')?.[0].id,'J09-3');
assert.equal(prepare('offsetByCodePointsFoo'),undefined);
assert.equal(prepare('支配和普通不匹配','语法','Java 17'),undefined);
for(const course of ['JavaScript','Java Script','TypeScript','Python','C++','综合编程','Java 与 JavaScript']) {
  assert.equal(prepare('默认值','注解',course),undefined);
}
console.log(`Java lesson retrieval: ${fine} details, ${sections} headings, context, release and subject separation passed.`);

// All responses are local fixtures. No network requests and no metered generation.
const original=globalThis.fetch;
let responses, requests;
globalThis.fetch=async (url,options)=>{
  const body=JSON.parse(options.body);
  requests.push({system:body.messages[0].content,context:JSON.parse(body.messages[1].content),max:body.max_tokens});
  assert.ok(responses.length,'unexpected model request');
  return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(responses.shift())}}],usage:{completion_tokens:100}});
};
const run=(queue,ctx=context)=>{
  responses=[...queue];requests=[];
  return generateExploration({DEEPSEEK_API_KEY:'isolated-test-key'},'lesson',ctx,{status:'not_requested',sources:[]});
};
function change(edit){const raw=structuredClone(sample);edit(raw);return raw;}
try {
  const legacy={...context,plan:{...context.plan,courseFramework:'theory-transfer-v1'}};
  const baseline=await run([sample],legacy);
  assert.equal(requests.length,1);
  assert.equal(baseline.content.courseFramework,'theory-transfer-v2');
  assert.equal(legacy.plan.courseFramework,'theory-transfer-v1');
  assert.equal(baseline.content.chapterReview.length,2);
  assert.equal(baseline.content.sections[0].basis,'provided');
  assert.equal(baseline.content.sections[1].basis,'model');
  assert.match(requests[0].system,/microPoints/);
  assert.doesNotMatch(requests[0].system,/再加一道|一道无选项|第三题省略/);
  assert.ok(requests[0].context.javaMechanisms.some(r=>r.id==='J07'));
  const fixLast={sections:sample.sections.slice(2)};
  const noBoundary=change(raw=>raw.sections[2].microPoints.pop());
  for (const broken of [noBoundary, change(raw=>delete raw.sections[2].example),change(raw=>delete raw.sections[2].reasoning),change(raw=>raw.sections[2].drills.apply.basedOn='赋值号')]) {
    const result=await run([broken,fixLast]);
    assert.equal(requests.length,2);
    const patch=requests[1];
    assert.ok(patch.max<requests[0].max);
    assert.deepEqual(patch.context.repairKnowledgePoints,[1]);
    assert.deepEqual(patch.context.previousSections,[broken.sections[2]]);
    assert.deepEqual(patch.context.preserveRules,[{point:1,rule:sample.chapterReview[1].rule}]);
    assert.ok(!patch.context.repairChapterReview);
    assert.equal(result.usage.length,2);assert.equal(result.corrections.length,1);
    assert.deepEqual(result.content,baseline.content);
  }
  const badReview=change(raw=>raw.chapterReview[0].steps.push('正确答案是 A。'));
  const reviewOnly=await run([badReview,{chapterReview:sample.chapterReview}]);
  assert.deepEqual(reviewOnly.content,baseline.content);
  assert.equal(requests[1].context.repairChapterReview,true);
  assert.deepEqual(requests[1].context.repairKnowledgePoints,[]);
  assert.equal(requests[1].context.taughtText[1].text,sample.sections[1].text);
  assert.ok(requests[1].context.taughtText.every(s=>!s.drills&&!s.reasoning));
  const combined=change(raw=>{delete raw.chapterReview;delete raw.sections[2].drills;});
  const result=await run([combined,{...fixLast,chapterReview:sample.chapterReview}]);
  assert.deepEqual(result.content,baseline.content);
  assert.deepEqual(requests[1].context.repairKnowledgePoints,[1]);
  assert.equal(result.corrections[0].repairChapterReview,true);
  const firstPoint=change(raw=>raw.sections.splice(0,2));
  const first=await run([firstPoint,{sections:sample.sections.slice(0,2)}]);
  assert.deepEqual(first.content,baseline.content);
  await assert.rejects(run([badReview,{...fixLast,chapterReview:sample.chapterReview}]),e=>e.code==='MODEL_INVALID_STRUCTURE' && e.usage.length===2);
  await assert.rejects(run([noBoundary,{...fixLast,title:'不要改题目'}]),/局部补齐/);
  await assert.rejects(run([noBoundary,{sections:sample.sections.slice(0,2)}]),/局部补齐/);
  await assert.rejects(run([noBoundary,{sections:noBoundary.sections.slice(2)}]),/边界/);
  const python=await run([sample],{...context,path:['Python'],plan:{...context.plan,title:'Python 3'}});
  assert.equal(requests[0].context.javaMechanisms,undefined);
  assert.equal(python.content.courseFramework,'theory-transfer-v2');
  const plain=await run([sample],{...context,plan:{curriculumVersion:2,title:'非框架课'}});
  assert.equal(plain.content.courseFramework,undefined);
  assert.equal(plain.content.sections[0].microPoints,undefined);
  assert.doesNotMatch(requests[0].system,/microPoints/);
  console.log('Generated teaching: point, chapter-only and combined repair, old plans and non-framework regressions passed.');
} finally {globalThis.fetch=original;}
