import assert from 'node:assert/strict';
import {generateExploration} from './exploration.mjs';

const context={plan:{curriculumVersion:2},currentStep:{title:'日常选择',knowledgePoints:['预算','机会成本']},path:['经济学'],style:'通俗直白'};
const section=point=>({knowledgePoint:point,title:context.currentStep.knowledgePoints[point],
  text:'周末只有两小时，先列出可以完成的事情，再排除超过时间上限的组合。预算限制了可选范围，但还不能告诉你最看重哪个方案。'.repeat(4),
  example:'复习和兼职各需要两小时，因此同一时段只能二选一；兼职可得八十元。若明确最看重未选的兼职，选择复习就放弃了这八十元收入，而不是把两项收益加在一起。'.repeat(2),
  recap:{meaning:'先找可行方案。',reason:'同一段时间不能重复使用。',example:'两小时不能安排两项各需两小时的任务。',boundary:'偏好仍需由个人说明。'},
  selfCheck:{question:'时间增加后会怎样？',answer:'重新检查能否组合安排。'},sourceUnitIds:[0]});
const complete={title:'日常选择',intro:'先比较同一时段的选择。',objectives:['列出可行方案','比较最佳替代方案'],prerequisites:[],terms:[{name:'预算',explanation:'资源上限。'},{name:'机会成本',explanation:'最佳未选方案的价值。'}],sections:[section(0),section(1)],pitfalls:[{mistake:'忽略上限',reason:'时间重复使用',correction:'先检查是否可行。'},{mistake:'收益相加',reason:'方案互斥',correction:'只比较最佳替代方案。'}],questions:[{question:'哪些方案可行？',hint:'检查资源。'},{question:'放弃了什么？',hint:'检查偏好。'},{question:'时间增加后呢？',hint:'重新列出组合。'}],takeaway:'先看约束，再比较选择。'};
const shallow=structuredClone(complete);shallow.sections[0].text='只讲了一句预算。';
const originalFetch=globalThis.fetch;
let responses=[],requests=[];
globalThis.fetch=async(url,options)=>{requests.push(JSON.parse(options.body));assert.ok(responses.length,'unexpected additional model call');return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(responses.shift())}}],usage:{completion_tokens:100}});};
const run=()=>generateExploration({DEEPSEEK_API_KEY:'isolated-test-key'},'lesson',{...context,sourceMaterial:'原文：资源存在上限。'},{status:'not_requested',sources:[]});
try{
  responses=[shallow,{sections:[section(0)]}];requests=[];
  const repaired=await run();
  assert.equal(requests.length,2);
  for(const request of requests) assert.match(request.messages[0].content,/比较和限制必须解释到位/,'initial generation and repair explain concrete differences');
  assert.ok(requests[0].messages[0].content.includes('本课开头先列知识点名称及一句通俗含义'), 'lessons introduce concepts before worked explanations');
  assert.ok(requests[0].messages[0].content.includes('按知识点难度安排篇幅'), 'new lessons include proportional-depth teaching guidance');
  assert.ok(requests[1].messages[0].content.includes('首次出现的术语在原位置用日常话解释'), 'targeted repairs retain readable teaching guidance');
  const patch=JSON.parse(requests[1].messages[1].content);
  assert.deepEqual(patch.repairKnowledgePoints,[0]);
  assert.deepEqual(patch.previousSections,[shallow.sections[0]]);
  assert.ok(requests[1].max_tokens<requests[0].max_tokens);
  assert.equal(requests[1].messages.length,2,'repair must not resend the entire generated chapter');
  assert.equal(repaired.content.sections[1].text,complete.sections[1].text,'completed points stay unchanged');
  assert.equal(repaired.content.sections[0].basis,'provided','repaired source ids still undergo attribution checks');
  assert.deepEqual(repaired.corrections[0].repairKnowledgePoints,[0]);
  assert.equal(repaired.usage.length,2);

  const detailed=structuredClone(shallow);detailed.sections[0].text='实际已有的长讲解。'.repeat(300);detailed.sections[0].example='缺少操作过程。';
  responses=[detailed,{sections:[section(0)]}];requests=[];await run();
  assert.ok(requests[1].max_tokens>4096,'long existing explanations need room for a complete repair');
  const missing=structuredClone(complete);missing.sections.shift();
  responses=[missing,{sections:[section(0)]}];requests=[];
  assert.deepEqual((await run()).content.sections.map(section=>section.knowledgePoint),[0,1],'entirely omitted points must be inserted in syllabus order');
  responses=[shallow,{sections:[section(1)]}];requests=[];
  await assert.rejects(run(),error=>error.code==='MODEL_INVALID_STRUCTURE'&&/指定/.test(error.message)&&error.usage.length===2);
  responses=[shallow,{sections:[shallow.sections[0]]}];requests=[];
  await assert.rejects(run(),error=>error.code==='MODEL_INVALID_STRUCTURE'&&/充分展开/.test(error.message));
  responses=[complete];requests=[];
  assert.equal((await run()).corrections.length,0);assert.equal(requests.length,1);
  responses=[{title:'缺少必要字段'},complete];requests=[];
  assert.equal((await run()).content.sections.length,2);
  assert.equal(requests[1].messages.length,4,'broken whole-chapter structures retain the bounded full repair');
  console.log('Lecture speed: targeted repair preserves completed points, depth, attribution, usage and bounded retries.');
}finally{globalThis.fetch=originalFetch;}
