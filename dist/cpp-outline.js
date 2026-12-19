import {cppExtensions} from './cpp-extensions.js';
// Numeric IDs identify original lessons even when the reading sequence changes.
export const cppChapters = [
  ["第一段程序与整数计算",["cpp-1","cpp-2","cpp-focus-assign","cpp-focus-rem","cpp-3"]],
  ["判断与重复",["cpp-focus-bool","cpp-4","cpp-focus-logic","cpp-focus-while","cpp-5","cpp-focus-flow"]],
  ["文本和输入",["cpp-6","cpp-19","cpp-focus-line","cpp-focus-input"]],
  ["一组数据与下标",["cpp-focus-array","cpp-focus-range","cpp-7","cpp-focus-index"]],
  ["函数与参数",["cpp-8","cpp-focus-scope","cpp-focus-value","cpp-focus-readonly","cpp-9","cpp-23"]],
  ["从记录到对象",["cpp-10","cpp-focus-method","cpp-11","cpp-15"]],
  ["查找与缺失值",["cpp-focus-iter","cpp-12","cpp-focus-update","cpp-22"]],
  ["算法与筛选",["cpp-focus-lambda","cpp-13","cpp-14","cpp-27"]],
  ["指针与资源归属",["cpp-focus-pointer","cpp-focus-growth","cpp-16","cpp-28","cpp-focus-share","cpp-25"]],
  ["类型与接口",["cpp-focus-overload","cpp-17","cpp-26","cpp-focus-inherit","cpp-20"]],
  ["失败与数据校验",["cpp-18","cpp-focus-strict","cpp-21"]],
  ["整理学习报告",["cpp-focus-rows","cpp-24","cpp-focus-verify"]]
];
export const cppStages = ['写出第一段程序','管理数据和对象','算法与资源管理','类型与报告实战'];
export function cppGroups(groups) {
  const pool = new Map(Object.entries(cppExtensions));
  groups.flatMap(([,items])=>items).forEach((lesson,i)=>{
    const id = lesson.id || `cpp-${i+1}`;
    pool.set(id,{...lesson,id});
  });
  const ordered = cppChapters.map(([title,ids])=>[title,ids.map(id=>{
    const lesson = pool.get(id);
    if (!pool.delete(id)) throw Error('C++ 课程缺失或重复：'+id);
    return lesson;
  })]);
  if(pool.size) throw Error('C++ 课程未编排：'+[...pool.keys()]);
  return ordered;
}
