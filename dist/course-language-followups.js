import {textbookTopic as t} from './course-authoring.js';

export const languageFollowups = {
 cpp: [['可选结果与空值边界', [
  t(['Learn C++ · std::optional','https://www.learncpp.com/cpp-tutorial/stdoptional/'],
   '用 optional 区分成绩为零和没有成绩','查询分数并对缺失结果提供备用值。',[
    '成绩为 0 是有效数据。用同一个数字表示缺失，会让后续代码难以判断到底有没有查到记录。',
    'std::optional<int> 可以装一个整数，也可以是空的。例题命中时返回成绩，找不到时返回 std::nullopt，调用者选择如何显示。',
    'value_or 在没有值时给出备用结果。需要区分两种情况时先测试 has_value，再决定是否继续读取。'
   ],'#include <iostream>\n#include <map>\n#include <optional>\n#include <string>\nstd::optional<int> score(const std::map<std::string,int>& records, const std::string& name) {\n    auto at = records.find(name);\n    if (at == records.end()) return std::nullopt;\n    return at->second;\n}\nint main() {\n    const std::map<std::string,int> records{{"Ana", 0}};\n    std::cout << score(records, "Ana").value_or(-1) << "\\n";\n    std::cout << score(records, "Bo").value_or(-1) << "\\n";\n}', '0\n-1',
   [['std::optional','表示一个可能缺失的结果。'],['std::nullopt','构造空结果。'],['value_or','缺失时返回备用值。']],
   ['已找到的成绩是 0 时，value_or(-1) 输出什么？','0','-1','没有输出','只有空结果才使用备用值。'],
   ['把 Ana 的成绩改为 7。','{"Ana", 0}','{"Ana", 7}','7\n-1'],
   ['修复查询未命中被误报为合法零分。','return std::nullopt;','return 0;'],
   ['编写温度查询，编号 1 返回 0，其他编号返回空。按顺序打印编号 2 的备用值 99 与编号 1 的实际值。','#include <iostream>\n#include <optional>\nstd::optional<int> temperature(int id) {\n    if (id == 1) return 0;\n    return std::nullopt;\n}\nint main() {\n    std::cout << temperature(2).value_or(99) << "\\n";\n    std::cout << temperature(1).value_or(99) << "\\n";\n}','99\n0']),
 ]]],
 csharp: [['并发等待与结果顺序', [
  t(['Microsoft Learn · 异步编程','https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/'],
   '一次等待两项独立工作','使用 Task.WhenAll 收集结果，再输出总数。',[
    '两项互不依赖的异步工作可以先分别启动，再一起等待。不需要等第一项完全结束才开始第二项。',
    'Task.WhenAll 返回的结果数组按传入任务的顺序排列。例题两项工作分别返回 3 和 5，先核对顺序，再求和。',
    '只要其中有任务失败，整体等待就会报告异常。有些业务要保留部分成功的结果，应先设计单项任务的错误表示。'
   ],'using System;\nusing System.Threading.Tasks;\nclass Program {\n    static async Task<int> Measure(int value) {\n        await Task.Yield();\n        return value;\n    }\n    static async Task Run() {\n        var result = await Task.WhenAll(Measure(3), Measure(5));\n        Console.WriteLine(result[0] + "," + result[1]);\n        Console.WriteLine(result[0] + result[1]);\n    }\n    static void Main() { Run().GetAwaiter().GetResult(); }\n}', '3,5\n8',
   [['Task.WhenAll','等待所有传入的任务。'],['Task<int>','表示稍后得到的整数。'],['await','等待并获得任务结果。']],
   ['任务完成顺序变化时，结果顺序按什么定？','任务传入顺序','完成顺序','随机顺序','返回的数组与传入任务一一对应。'],
   ['把第二项数据改为 7。','Measure(5)','Measure(7)','3,7\n10'],
   ['修复把两项结果相减导致合计不对。','result[0] + result[1]','result[0] - result[1]'],
   ['使用 Task.WhenAll 收集 4、6 两项数据，打印两者的乘积。','using System;\nusing System.Threading.Tasks;\nclass Program {\n    static async Task Run() {\n        int[] values = await Task.WhenAll(Task.FromResult(4), Task.FromResult(6));\n        Console.WriteLine(values[0] * values[1]);\n    }\n    static void Main() { Run().GetAwaiter().GetResult(); }\n}','24']),
 ]]],
 rust: [['边界断言与可靠计算', [
  t(['The Rust Programming Language · 自动化测试','https://doc.rust-lang.org/book/ch11-00-testing.html'],
   '在求平均值前验证空输入','用断言核对普通列表和空列表的结果。',[
    '平均值要用合计除以项目数。空列表没有平均值，可以返回 None，让调用方知道没有数据。',
    'assert_eq! 将实际值和预期值并排写出。例题检查偶数结果和空输入，最后的输出只在两个检查都通过才执行。',
    '这里用整数除法，所以小数部分会被丢弃。工程里可将同样的边界检查放进测试函数，再用 cargo test 独立运行。'
   ],'fn mean(values: &[i32]) -> Option<i32> {\n    if values.is_empty() { return None; }\n    Some(values.iter().sum::<i32>() / values.len() as i32)\n}\nfn main() {\n    let actual = mean(&[2, 6]);\n    assert_eq!(actual, Some(4));\n    assert_eq!(mean(&[]), None);\n    println!("{:?}", actual);\n}', 'Some(4)',
   [['&[i32]','借用一组整数。'],['Option<i32>','有整数结果或没有结果。'],['assert_eq!','实际值与预期不同就停止并报告。']],
   ['空列表的预期结果是什么？','None','Some(0)','Some(1)','没有数据时不计算平均值。'],
   ['把样本换成 [4, 8]，同步更新断言，打印实际得到的 Option。','mean(&[2, 6]);\n    assert_eq!(actual, Some(4)','mean(&[4, 8]);\n    assert_eq!(actual, Some(6)','Some(6)'],
   ['修正空输入被报告为普通零。','return None;','return Some(0);'],
   ['用 Option 实现最大值查询，验证 [2,7] 返回 Some(7)，空切片返回 None。','fn largest(values: &[i32]) -> Option<i32> {\n    values.iter().copied().max()\n}\nfn main() {\n    assert_eq!(largest(&[2, 7]), Some(7));\n    assert_eq!(largest(&[]), None);\n    println!("max checked");\n}','max checked']),
 ]]],
};

const keyLines = {
 cpp: [[7,'// 找不到记录时，返回空结果。'],[12,'// 查到了 0 分，备用值不会生效。']],
 csharp: [[9,'// 两项任务都结束后获得结果，数组顺序与传入顺序一致。']],
 rust: [[2,'// 没有记录，直接返回 None，避免除以零。'],[8,'// 对空输入也做一次断言。']],
};
for (const [id, chapters] of Object.entries(languageFollowups)) {
 chapters[0][1][0].annotations = keyLines[id];
}
