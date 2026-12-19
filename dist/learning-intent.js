export const learningSetupKey='xingkong-learning-setup-v1';
export function learningSetup(value){try{const input=JSON.parse(value);if(!input||typeof input!=='object')return null;const result={};for(const [key,max]of Object.entries({textbook:300,syllabus:6000,sourceMaterial:20000,materialSection:300,preparation:1200})) {if(typeof input[key]!=='string'||input[key].length>max)return null;result[key]=input[key];}if(!['systematic','focused'].includes(input.courseMode))return null;result.courseMode=input.courseMode;return result;}catch{return null;}}
export const learningIntentKey = 'xingkong-learning-intent-v1';

export function learningGoal(value) {
  if (typeof value !== 'string') return '';
  const goal = value.trim();
  return goal.length <= 2000 ? goal : '';
}

// One runnable boundary check: node dist/learning-intent.js.
if (typeof document === 'undefined') {
  for (const [value, expected] of [['  想理解微积分  ', '想理解微积分'], ['历史与艺术', '历史与艺术'], [' ', ''], [null, ''], [{goal:'物理'}, ''], ['字'.repeat(2001), ''], ['字'.repeat(2000), '字'.repeat(2000)]]) {
    if (learningGoal(value) !== expected) throw new Error('Learning goal boundary check failed');
  }
}
