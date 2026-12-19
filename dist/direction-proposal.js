export function directionProposal(path, decision={}) {
  const node=path.at(-1);if(!node)return null;
  if(decision.ready===true&&decision.target?.trim())return {target:decision.target.trim(),reason:decision.reason||'已经可以安排具体课程。',resolved:true};
  // A long exploration offers a checkpoint, not a claim that the learner's intent is known.
  if(path.length>=5)return {target:decision.target?.trim()||node.label,reason:'已经探索到这个具体分支。可以先以它为范围规划课程，也可以返回调整。',resolved:false};
  return null;
}
