import {rustExtensions} from './rust-extensions.js';
// Numeric IDs identify original lessons even when the reading sequence changes.
export const rustChapters = [
  ["输出与计算",["rust-1","rust-focus-bind","rust-focus-div","rust-2"]],
  ["条件与重复",["rust-focus-bool","rust-3","rust-focus-while","rust-focus-array","rust-4"]],
  ["函数与组合数据",["rust-7","rust-focus-tuple","rust-5","rust-6"]],
  ["谁拥有这份数据",["rust-focus-move","rust-8","rust-9","rust-10","rust-focus-end"]],
  ["切片、匹配与有效范围",["rust-focus-slice","rust-12","rust-13","rust-22","rust-24"]],
  ["用类型描述记录",["rust-focus-fields","rust-11","rust-20"]],
  ["解析与失败路径",["rust-14","rust-focus-closure","rust-focus-convert","rust-15"]],
  ["逐项处理集合",["rust-focus-map","rust-16","rust-28","rust-17"]],
  ["抽象与资源管理",["rust-focus-generic","rust-18","rust-19","rust-25"]],
  ["验证与行号",["rust-focus-assert","rust-21","rust-focus-lines","rust-26"]],
  ["线程与通信",["rust-focus-thread","rust-27"]],
  ["交付文本查找工具",["rust-focus-args","rust-focus-file","rust-23","rust-focus-verify"]]
];
export const rustStages = ['从表达式到数据','所有权与类型','错误处理与抽象','验证与文件实战'];
export function rustGroups(groups) {
  const pool = new Map(Object.entries(rustExtensions));
  groups.flatMap(([,items])=>items).forEach((lesson,i)=>{
    const id = lesson.id || `rust-${i+1}`;
    pool.set(id,{...lesson,id});
  });
  const ordered = rustChapters.map(([title,ids])=>[title,ids.map(id=>{
    const lesson = pool.get(id);
    if (!pool.delete(id)) throw Error('Rust 课程缺失或重复：'+id);
    return lesson;
  })]);
  if(pool.size) throw Error('Rust 课程未编排：'+[...pool.keys()]);
  return ordered;
}
