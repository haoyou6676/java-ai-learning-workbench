import {csharpExtensions} from './csharp-extensions.js';
// Numeric IDs identify original lessons even when the reading sequence changes.
export const csharpChapters = [
  ["第一段程序与变量",["csharp-1","csharp-focus-assign","csharp-focus-rem","csharp-2"]],
  ["判断与选择",["csharp-focus-bool","csharp-3","csharp-focus-logic","csharp-focus-choice"]],
  ["字符串与输入",["csharp-5","csharp-focus-input","csharp-7","csharp-14"]],
  ["循环与数组",["csharp-focus-while","csharp-focus-for","csharp-focus-array","csharp-4","csharp-focus-flow"]],
  ["方法与参数",["csharp-6","csharp-focus-value","csharp-focus-out","csharp-focus-overload"]],
  ["对象与约束",["csharp-focus-object","csharp-8","csharp-focus-ctor","csharp-16","csharp-9"]],
  ["集合与泛型",["csharp-10","csharp-11","csharp-focus-count","csharp-12"]],
  ["继承、接口与事件",["csharp-24","csharp-15","csharp-focus-lambda","csharp-focus-action","csharp-23"]],
  ["从序列到查询",["csharp-21","csharp-13","csharp-focus-snapshot"]],
  ["整理学习记录",["csharp-19","csharp-focus-sort","csharp-25"]],
  ["异步与资源释放",["csharp-17","csharp-20","csharp-focus-finally","csharp-18"]],
  ["交付时间统计器",["csharp-focus-split","csharp-focus-file","csharp-22","csharp-focus-verify"]]
];
export const csharpStages = ['控制台与数据','循环、方法与对象','集合、事件与查询','统计与文件实战'];
export function csharpGroups(groups) {
  const pool = new Map(Object.entries(csharpExtensions));
  groups.flatMap(([,items])=>items).forEach((lesson,i)=>{
    const id = lesson.id || `csharp-${i+1}`;
    pool.set(id,{...lesson,id});
  });
  const ordered = csharpChapters.map(([title,ids])=>[title,ids.map(id=>{
    const lesson = pool.get(id);
    if (!pool.delete(id)) throw Error('C# 课程缺失或重复：'+id);
    return lesson;
  })]);
  if(pool.size) throw Error('C# 课程未编排：'+[...pool.keys()]);
  return ordered;
}
