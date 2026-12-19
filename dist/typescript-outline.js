import {tsExtensions} from './typescript-extensions.js';
// Numeric IDs identify original lessons even when the reading sequence changes.
export const tsChapters = [
  ["类型检查从哪里开始",["typescript-1","typescript-focus-infer","typescript-focus-diagnostic","typescript-4"]],
  ["函数如何处理多种输入",["typescript-2","typescript-32","typescript-focus-params"]],
  ["有限选项与可选字段",["typescript-focus-literal-widening","typescript-7","typescript-5","typescript-10"]],
  ["对象结构的兼容与扩展",["typescript-6","typescript-focus-optional-versus-undefined","typescript-focus-structural-excess","typescript-focus-extend","typescript-12"]],
  ["数组、元组与学习统计",["typescript-3","typescript-focus-rest","typescript-focus-array-missing","typescript-11","typescript-focus-readonly-boundary","typescript-8","typescript-9"]],
  ["检查未知输入",["typescript-focus-unknown","typescript-focus-type-erasure","typescript-focus-has-key","typescript-13","typescript-focus-assertion-not-validation"]],
  ["用不同结构表达不同结果",["typescript-14","typescript-focus-result-union","typescript-15"]],
  ["回调、重载与泛型",["typescript-16","typescript-focus-void","typescript-17","typescript-18","typescript-focus-generic-vs-any"]],
  ["让字段名决定返回类型",["typescript-19","typescript-21","typescript-focus-keys","typescript-20","typescript-focus-key-value-pair"]],
  ["从已有类型计算新类型",["typescript-22","typescript-focus-conditional","typescript-23","typescript-24"]],
  ["让配置既灵活又准确",["typescript-25","typescript-26","typescript-focus-dictionary","typescript-28"]],
  ["用类保存状态",["typescript-29","typescript-focus-implements","typescript-30"]],
  ["模块、编译项目与异步结果",["typescript-31","typescript-focus-config","typescript-33","typescript-27"]],
  ["从一段文字到一批可信记录",["typescript-focus-parse","typescript-34","typescript-focus-batch"]],
  ["综合实践：让汇总结果经得起检查",["typescript-35","typescript-focus-tests","typescript-36"]]
];
export const tsStages = ['读懂类型','组织与检查数据','用类型表达关系','派生与实现','工程与实践'];
export function tsGroups(groups, depth) {
  const pool = new Map(Object.entries(tsExtensions));
  groups.flatMap(([,items])=>items).forEach((lesson,i)=>{
    const id = lesson.id || `typescript-${i+1}`;
    pool.set(id,{...lesson,id});
    for(const extra of depth[id] || []) pool.set(extra.id,extra);
  });
  const ordered = tsChapters.map(([title,ids])=>[title,ids.map(id=>{
    const lesson = pool.get(id);
    if (!pool.delete(id)) throw Error('TypeScript 课程缺失或重复：'+id);
    return lesson;
  })]);
  if(pool.size) throw Error('TypeScript 课程未编排：'+[...pool.keys()]);
  return ordered;
}
