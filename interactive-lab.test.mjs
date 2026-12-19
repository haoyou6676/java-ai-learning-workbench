import assert from 'node:assert/strict';
import {budgetResult, loopTrace, experimentForPoint} from './dist/interactive-lab.js';
import {simulateFlight} from './dist/star-game.js';
assert.deepEqual(budgetResult(), {budget:60,price:10,movies:1,teas:0,capacity:3,remaining:30,teaCostOfMovie:3});
for (const budget of [30,60,120]) for (const price of [5,10,15]) for (const movies of [0,1,2,99]) {
  const result=budgetResult({budget,price,movies,teas:99});
  assert.ok(result.remaining >= 0 && result.remaining < price);
  assert.equal(result.movies*30+result.teas*price+result.remaining,budget);
}
assert.equal(budgetResult({budget:NaN,price:7,movies:-5,teas:Infinity}).remaining,60);
for (let limit=1; limit<=8; limit++) for (const operator of ['<','<=']) {
  const model=loopTrace(limit,operator), count=limit-(operator==='<'?1:0), last=model.trace.at(-1);
  assert.equal(model.iterations,count); assert.equal(last.sum,count*(count+1)/2);
  assert.equal(last.output.length,count+1); assert.equal(last.output.at(-1),'结束');
  assert.equal(model.trace.filter(row=>row.line===2).length,count);
  assert.equal(model.trace[0].sum,0); assert.deepEqual(model.trace[0].output,[]);
  assert.equal(last.i,null);
}
assert.equal(loopTrace(1,'<').iterations,0);
assert.equal(loopTrace(Infinity,'unsafe').limit,4);
assert.equal(experimentForPoint('机会成本与预算约束'),'budget');
assert.equal(experimentForPoint('for 循环的边界','Java 从零入门'),'loop');
assert.equal(experimentForPoint('for 循环的边界','Python'),null);
assert.equal(experimentForPoint('宏观经济的货币政策'),null);
console.log('Interactive lab: budget invariants, loop traces and point matching passed.');
const first=simulateFlight(0,['F'],5);assert.equal(first.status,'won');assert.equal(first.frames.at(-1).x,5);assert.equal(first.frames.at(-1).collected.length,3);assert.deepEqual(first.frames[0].collected,[]);
assert.equal(simulateFlight(0,['F'],6).status,'edge');
assert.equal(simulateFlight(0,['F','F','R','F'],1).status,'rock');
assert.equal(simulateFlight(0,['F'],1).status,'stars');
assert.equal(simulateFlight(0,['R'],1).frames.at(-1).x,0);
assert.equal(simulateFlight(0,['R'],1).frames.at(-1).y,2);
assert.equal(simulateFlight(0,['F','R','R','F','R','R','F'],1).frames.at(-1).collected.length,1);
assert.equal(simulateFlight(1,['F','F','F','L','F','F','F'],1).status,'won');
assert.equal(simulateFlight(2,['F','R','F','L'],3).status,'won');
assert.throws(()=>simulateFlight(0,[],1),RangeError);
assert.throws(()=>simulateFlight(0,['unsafe'],1),RangeError);
assert.throws(()=>simulateFlight(0,['F'],Infinity),RangeError);
assert.throws(()=>simulateFlight(3,['F'],1),RangeError);
console.log('Star game: all three maps, collisions, boundaries, turns, repeat and unique collection passed.');
