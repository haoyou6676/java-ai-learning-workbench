import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {practiceQuestions as questions} from '../dist/practice-bank.js';
import {findUniversities,schoolAdmissionURL,filterPractice,latestPracticeAttempts,practiceSet} from '../dist/study-catalog.js';
const catalog=JSON.parse(await readFile(new URL('../dist/university-catalog.json',import.meta.url),'utf8'));
assert.equal(catalog.items.length,2952);assert.equal(new Set(catalog.items.map(s=>s.code)).size,2952);assert.equal(catalog.items.filter(s=>s.level==='本科').length,1412);
assert.equal(findUniversities(catalog.items,{query:'北大'}).items[0].name,'北京大学');
assert.equal(findUniversities(catalog.items,{query:'北大'}).total,1);
assert.equal(findUniversities(catalog.items,{query:'东大'}).total,2);
assert.equal(findUniversities(catalog.items,{query:'烟台理工'}).items[0].city,'烟台市');
assert.equal(findUniversities(catalog.items,{query:'4111010001'}).items[0].name,'北京大学');
assert.equal(findUniversities(catalog.items,{province:'山东',level:'专科'}).items.every(s=>s.province==='山东'&&s.level==='专科'),true);
assert.equal(findUniversities(catalog.items,{query:'不存在的测试学校'}).total,0);
assert.equal(findUniversities(catalog.items,{page:999}).page,Math.ceil(2952/20));
assert.equal(new URL(schoolAdmissionURL('中国科学技术大学')).searchParams.get('yxmc'),'中国科学技术大学');
assert.equal(questions.length,208);assert.equal(new Set(questions.map(q=>q.id)).size,208);assert.equal(new Set(questions.map(q=>q.prompt)).size,208);
assert.equal(new Set(questions.map(q=>q.subject+':'+q.chapter)).size,32);
for(const subject of new Set(questions.map(q=>q.subject))){assert.equal(questions.filter(q=>q.subject===subject).length,52);assert.equal(new Set(questions.filter(q=>q.subject===subject).map(q=>q.chapter)).size,8);}
for(const q of questions){assert.ok(q.prompt&&q.explanation);assert.equal(q.kind,'original');assert.ok(['基础','应用','综合'].includes(q.level));assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);}
const answer=id=>{const q=questions.find(q=>q.id===id);assert.ok(q,id);return q.options[q.answer];};
// Independent numeric checks catch a valid-looking option index paired with a wrong solution.
const weights=[2,3,7,9];let wpl=0;while(weights.length>1){weights.sort((a,b)=>a-b);const sum=weights.shift()+weights.shift();wpl+=sum;weights.push(sum);}assert.equal(Number(answer('408-ds-tree-6')),wpl);
assert.equal(Number(answer('408-ds-array-4')),(1*4+2)*4);
assert.equal(Number(answer('408-ds-graph-5')),6*5/2);
assert.equal(Number(answer('408-co-data-4')),-(2**7));
assert.equal(answer('408-co-memory-4'),(0.9*1+0.1*11)+'ns');
assert.equal(answer('408-co-cpu-5'),(1e9*2/2e9)+'秒');
assert.equal(Number(answer('408-co-pipeline-4')),5+10-1);
assert.equal(answer('408-os-memory-5'),String(Math.log2(4096)));
assert.equal(answer('408-net-model-4'),(1000*8/1e6*1000)+'ms');
assert.equal(answer('408-net-physical-6'),(1*Math.log2(1+15))+'Mbit/s');
assert.equal(Number(answer('408-net-ip-4')),2**8-2);
assert.equal(Number(answer('408-net-tcp-4')),100+200);
const example=questions[0],attempts=latestPracticeAttempts({first:{[example.id]:[{correct:false,at:'2026-11-10T01:00:00Z'}]},later:{[example.id]:[{correct:true,at:'2026-11-11T01:00:00Z'}]}});
assert.equal(attempts[example.id].correct,true);assert.equal(filterPractice(questions,{mode:'unseen',attempts}).length,207);assert.equal(filterPractice(questions,{mode:'wrong',attempts}).length,0);
assert.ok(filterPractice(questions,{subject:'操作系统',chapter:'虚拟内存',level:'综合',query:'LRU'}).length);
assert.equal(practiceSet(questions,{size:10,random:true}).length,10);assert.equal(new Set(practiceSet(questions,{size:40,random:true}).map(q=>q.id)).size,40);
console.log('Study catalog: 2952 official schools, search/pagination, 208 original questions, 32 chapters, numeric answers and practice filters passed.');
