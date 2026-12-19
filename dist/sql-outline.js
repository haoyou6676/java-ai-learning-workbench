import {sqlExtensions} from './sql-extensions.js';
// The original 36 numeric lesson IDs and later focus IDs survive moves across chapters.
export const sqlChapters = [
  ["从书架读出一张清单",["sql-1","sql-focus-calc","sql-focus-distinct","sql-3"]],
  ["把查书要求写成条件",["sql-2","sql-focus-in-list","sql-focus-range","sql-focus-like"]],
  ["小表实验、组合条件与缺失值",["sql-focus-values","sql-focus-and-or-precedence","sql-focus-stable-pagination","sql-focus-null-logic"]],
  ["总数、均值与比例",["sql-4","sql-focus-count-null","sql-focus-totals","sql-focus-ratio"]],
  ["按类别出统计表",["sql-5","sql-focus-having-where","sql-11","sql-focus-conditional"]],
  ["连接书目与借阅记录",["sql-6","sql-focus-join-multiplicity","sql-focus-left","sql-12","sql-focus-left-join-filter"]],
  ["建表、录入与更新",["sql-focus-create","sql-7","sql-13","sql-8","sql-focus-safe-update"]],
  ["撤销修改与关联约束",["sql-focus-delete","sql-9","sql-14","sql-15","sql-10"]],
  ["子查询与集合运算",["sql-16","sql-17","sql-focus-not-in","sql-18"]],
  ["把长查询分成几步",["sql-19","sql-21","sql-20"]],
  ["窗口计算与分类榜单",["sql-22","sql-23","sql-focus-rows-window-frame","sql-24","sql-focus-top"]],
  ["清理文本与计算日期",["sql-25","sql-26","sql-focus-dates","sql-27"]],
  ["视图、触发器与索引",["sql-28","sql-29","sql-30","sql-focus-composite-index"]],
  ["事务、保存点与并发",["sql-31","sql-32","sql-33"]],
  ["图书馆综合实践",["sql-34","sql-35","sql-36"]]
];
export const sqlStages = ['查找记录','统计与关联','设计与维护','分析数据','工程与实践'];
export function sqlGroups(groups, depth) {
  const pool = new Map(Object.entries(sqlExtensions));
  groups.flatMap(([,items])=>items).forEach((lesson,i)=>{
    const id = lesson.id || `sql-${i+1}`;
    pool.set(id,{...lesson,id});
    for(const extra of depth[id] || []) pool.set(extra.id,extra);
  });
  const ordered = sqlChapters.map(([title,ids])=>[title,ids.map(id=>{
    const lesson = pool.get(id);
    if (!pool.delete(id)) throw Error('SQL 课程缺失或重复：'+id);
    return lesson;
  })]);
  if(pool.size) throw Error('SQL 课程未编排：'+[...pool.keys()]);
  return ordered;
}
