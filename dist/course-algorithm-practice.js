import {textbookTopic as t} from './course-authoring.js';

export const algorithmPractice = [['区间查询、调度与搜索', [
 t(
  ['USACO Guide · 前缀和','https://usaco.guide/silver/prefix-sums'],
  '多次查任意区间的合计', '先做一遍前缀和，再用两次查表计算任意连续区间。', [
   '如果每次查询都从头相加，重复工作会很多。先保存每个位置之前的累计量，再用后面的累计量减去前面的累计量。',
   '在第一个真实元素前放一个 0，就能把任意半开区间 [start, end) 写成 prefix[end] - prefix[start]。这里 start 包含，end 不包含。',
   '构建前缀和要遍历一次数组。之后每个查询只需要常数次运算。数组元素经常改变时，旧前缀和需要重新计算。'
  ],
  'def totals(values):\n    prefix = [0]\n    for value in values:\n        prefix.append(prefix[-1] + value)\n    return prefix\n\nprefix = totals([4, 7, 3, 6])\nfor start, end in [(1, 3), (0, 4), (2, 2)]:\n    print(prefix[end] - prefix[start])','10\n20\n0',
  [['前缀和','从左至右累积到当前位置之前。'],['半开区间','包含开始位置，排除结束位置。'],['prefix[0]','不包含任何数字时的合计。']],
  ['区间 [2, 2) 的合计是多少？','0','第三项的数值','全数组的合计','开始和结束一样，区间里没有元素。'],
  ['把第一段改成 [1, 4)。','(1, 3)','(1, 4)','16\n20\n0'],
  ['修复把开头位置之前的累计量少减了一项。','prefix[end] - prefix[start]','prefix[end] - prefix[max(0, start - 1)]'],
  ['为 3、5、2、8 四个数字预先计算累计量，然后查询第 0 至第 1 项、第 2 至第 3 项。','from itertools import accumulate\nprefix = list(accumulate([3, 5, 2, 8], initial=0))\nfor left, right in [(0, 2), (2, 4)]:\n    print(prefix[right] - prefix[left])','8\n10'],
 ),
 t(
  ['Princeton · Interval Scheduling','https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf'],
  '选出数量最多的不冲突活动','先选结束最早的活动，给后面的活动留出空档。',[
   '同一个空间一天只能安排互不重叠的活动。本题每项活动价值相同，目标是选出的项数最多。',
   '先按结束时刻排序。选了结束最早的一项，它至少给后面留下与其他第一选择一样多的时间。剩余活动重复同一规则。',
   '本例允许一项活动结束时，下一项立刻开始。若每项活动的价值不同，或者需要安排多个教室，应另选方法。'
  ],
  'def schedule(events):\n    chosen = []\n    available = 0\n    for name, start, end in sorted(events, key=lambda row: row[2]):\n        if start >= available:\n            chosen.append(name)\n            available = end\n    return chosen\n\nevents = [("long", 0, 5), ("read", 1, 2), ("review", 2, 4), ("code", 4, 6)]\nprint(schedule(events))\nprint(schedule([]))',
  "['read', 'review', 'code']\n[]",
  [['贪心选择','每次根据明确规则做出当前选择。'],['结束最早','优先留下更多后续时间。'],['start >= available','允许上一项结束时接上下一项。']],
  ['结束时间 2，下一项从 2 开始，可以接上吗？','可以，规则包含相等','不行，一定要休息一秒','要看活动名字','这里约定两个相邻活动可以首尾相接。'],
  ['将 review 的开始时间改到 1，查看它怎样因冲突被跳过。','("review", 2, 4)','("review", 1, 4)',"['read', 'code']\n[]"],
  ['修复按开始时间排序，导致一个长活动挡住后续活动的问题。','row[2]','row[1]'],
  ['只返回所选活动数量，用 [0,4)、[0,1)、[1,2)、[2,4) 验证能安排三项。','ranges = [(0,4), (0,1), (1,2), (2,4)]\nend_at = 0\ncount = 0\nfor start, end in sorted(ranges, key=lambda row: row[1]):\n    if start >= end_at:\n        count += 1\n        end_at = end\nprint(count)','3'],
 ),
 t(
  ['Runestone · 递归探索迷宫','https://runestone.academy/ns/books/published/pythonds3/Recursion/ExploringaMaze.html'],
  '用回溯找出互不重复的组合','选择一个候选，继续搜索，返回时恢复选择。',[
   '例如从三门选修课里选择两门。按固定的候选次序搜索，同一对课只会出现一次。',
   '每步把一个候选加入当前路径，然后只尝试它后面的课程。回到上一层时移除刚加入的候选，避免它影响另一个分支。',
   '记录答案时要复制当前路径。若把同一份列表重复存进去，之后每次 pop 都会改变先前记录的答案。'
  ],
  'def combinations(items, needed):\n    path = []\n    answer = []\n    def visit(start):\n        if len(path) == needed:\n            answer.append(path.copy())\n            return\n        for i in range(start, len(items)):\n            path.append(items[i])\n            visit(i + 1)\n            path.pop()\n    visit(0)\n    return answer\nprint(combinations(["A", "B", "C"], 2))\nprint(combinations(["A"], 2))',
  "[['A', 'B'], ['A', 'C'], ['B', 'C']]\n[]",
  [['路径','记录当前选中的候选项。'],['回溯','探索完一个分支后恢复上一步的状态。'],['path.copy()','保存这一刻的组合。']],
  ['为什么递归从 i+1 继续？','后面只选还没有处理的候选，避免重复顺序','跳过所有尚未处理的候选','让结果自动排序','固定索引向前推进，使每组选择只有一种生成顺序。'],
  ['第一行改为从三项里选一项。','["A", "B", "C"], 2','["A", "B", "C"], 1',"[['A'], ['B'], ['C']]\n[]"],
  ['修复记录答案时误用了可变路径本身。','answer.append(path.copy())','answer.append(path)'],
  ['用回溯找出 1、2、3、4 中和为 5 的无序对。','numbers = [1, 2, 3, 4]\npath = []\ndef visit(start):\n    if len(path) == 2:\n        if sum(path) == 5: print(*path)\n        return\n    for i in range(start, len(numbers)):\n        path.append(numbers[i])\n        visit(i + 1)\n        path.pop()\nvisit(0)','1 4\n2 3'],
 ),
]]];
