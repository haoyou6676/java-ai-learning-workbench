import {goExtensions} from './go-extensions.js';
// Numeric IDs identify original lessons even when the reading sequence changes.
export const goChapters = [
  ["数字、变量与第一次输出",["go-1","go-2","go-focus-assign","go-focus-divide","go-focus-zero-and-conversion"]],
  ["用条件选择路径",["go-focus-logic","go-3","go-focus-scope","go-focus-switch"]],
  ["从循环到函数",["go-4","go-focus-flow","go-6","go-focus-pair","go-focus-multiple-results"]],
  ["数组与切片里的位置",["go-focus-index","go-5","go-focus-array-slice","go-16","go-focus-slice-capacity-append"]],
  ["把记录整理成统计表",["go-7","go-8","go-focus-map-comma-ok","go-focus-update","go-9"]],
  ["指针、方法与函数值",["go-focus-pointer","go-focus-value","go-10","go-focus-closure","go-focus-less","go-17"]],
  ["接口与错误",["go-11","go-focus-method-sets","go-12","go-13","go-focus-typed-nil-interface"]],
  ["返回顺序与通用函数",["go-14","go-focus-defer-arguments","go-focus-named","go-15","go-18"]],
  ["读写文字与字节",["go-focus-text","go-focus-scan","go-31","go-focus-writer","go-19","go-focus-reader-eof"]],
  ["文件与数据格式",["go-20","go-focus-json","go-focus-csv","go-21"]],
  ["组织程序与验证报告",["go-22","go-23","go-24","go-32","go-34"]],
  ["并发任务如何交接",["go-25","go-focus-channel","go-focus-channel-protocol","go-26","go-focus-goroutine-arguments"]],
  ["共享数据与主动取消",["go-focus-lock","go-28","go-focus-select","go-27","go-focus-context-cancel"]],
  ["并发汇总与任务分发",["go-35","go-focus-pipeline","go-33"]],
  ["从请求到学习记录服务",["go-focus-request","go-29","go-focus-decode","go-30","go-36"]]
];
export const goStages = ['写出小程序','组织与修改数据','类型与输入输出','工程与并发','协作与服务'];
export function goGroups(groups, depth) {
  const pool = new Map(Object.entries(goExtensions));
  groups.flatMap(([,items])=>items).forEach((lesson,i)=>{
    const id = lesson.id || `go-${i+1}`;
    pool.set(id,{...lesson,id});
    for(const extra of depth[id] || []) pool.set(extra.id,extra);
  });
  const ordered = goChapters.map(([title,ids])=>[title,ids.map(id=>{
    const lesson = pool.get(id);
    if (!pool.delete(id)) throw Error('Go 课程缺失或重复：'+id);
    return lesson;
  })]);
  if(pool.size) throw Error('Go 课程未编排：'+[...pool.keys()]);
  return ordered;
}
