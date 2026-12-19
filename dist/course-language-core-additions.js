import {textbookTopic as t} from './course-authoring.js';

const lessons = {
 cpp:['遍历与元素引用',['Learn C++ · Range-based for','https://www.learncpp.com/cpp-tutorial/range-based-for-loops-for-each/'],
  '用引用遍历并修改容器中的元素','区分循环里的副本与容器中真正保存的数据。',[
   '范围 for 循环会按顺序拿到每个元素。写 auto value 时，这里处理的是元素副本；修改它不会改变 vector。',
   '写 auto& value 时，value 引用当前元素。例题把低于 60 的分数提高到 60，循环后读取原表能验证改动。',
   '只读大对象时，用 const auto& 避免复制，同时防止误改。遍历 vector 时，不要在循环里同时扩容或删除元素。'
  ],'#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> scores{55, 65, 40};\n    for (auto& value : scores) {\n        if (value < 60) value = 60;\n    }\n    for (int value : scores) std::cout << value << "\\n";\n}','60\n65\n60',
  [['auto&','让循环变量引用当前容器元素。'],['auto','这里给循环变量复制一个值。'],['const auto&','借用元素进行只读访问。']],
  ['改为 for (auto value : scores) 后，第一项会变成 60 吗？','不会，改的是副本','会，auto 自动使用引用','会，但只能改第一项','引用符号决定是否直接操作容器里的元素。'],
  ['把最低分要求改为 50。','if (value < 60) value = 60;','if (value < 50) value = 50;','55\n65\n50'],
  ['修复循环只改了副本的问题。','auto& value','auto value'],
  ['把向量中的负库存归零，分别打印 -2、3 处理后的结果。','#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> stock{-2, 3};\n    for (auto& count : stock) if (count < 0) count = 0;\n    for (int count : stock) std::cout << count << "\\n";\n}','0\n3']],
 csharp:['按需逐个产生结果',['Microsoft Learn · yield','https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/yield'],
  '让迭代器在需要时才产生下一条结果','使用 yield return 逐条提供元素，观察停止遍历后的行为。',[
   '迭代器按需要给出下一条数据。调用返回 IEnumerable 的迭代器方法时，只得到可遍历的对象；实际遍历时才取值。',
   'yield return 提供当前结果并暂停。例题只用 foreach 消费第一项就 break，因此不会执行产生第二项的代码。',
   '同一个可迭代结果再次遍历时可能重新计算。若数据来自文件、网络或会变化的集合，要先想清楚是否要固定一份结果。'
  ],'using System;\nusing System.Collections.Generic;\nclass Program {\n    static IEnumerable<int> Numbers() {\n        Console.WriteLine("produce 2");\n        yield return 2;\n        Console.WriteLine("produce 4");\n        yield return 4;\n    }\n    static void Main() {\n        foreach (var value in Numbers()) {\n            Console.WriteLine("read " + value);\n            break;\n        }\n    }\n}','produce 2\nread 2',
  [['yield return','给出一项，等下一次请求再继续。'],['IEnumerable<int>','表示可以逐项遍历的整数序列。'],['break','停止当前遍历。']],
  ['只取第一项时，第二次 Console.WriteLine 会执行吗？','不会，下一项没有被请求','会，调用方法时已生成全部数据','会，yield return 会并行执行','迭代器每次按需向前推进。'],
  ['交换两项的生成顺序，再观察只取第一项时的输出。','        Console.WriteLine("produce 2");\n        yield return 2;\n        Console.WriteLine("produce 4");\n        yield return 4;','        Console.WriteLine("produce 4");\n        yield return 4;\n        Console.WriteLine("produce 2");\n        yield return 2;','produce 4\nread 4'],
  ['修复循环多取一条记录的问题。','            break;\n',''],
  ['实现只产生正数的迭代器，打印 -1、4、0、7 过滤后的结果。','using System;\nusing System.Collections.Generic;\nclass Program {\n    static IEnumerable<int> Positive(int[] values) {\n        foreach (int value in values)\n            if (value > 0) yield return value;\n    }\n    static void Main() {\n        foreach (int x in Positive(new[]{-1,4,0,7})) Console.WriteLine(x);\n    }\n}','4\n7']],
 rust:['借用字符串的一部分',['The Rust Programming Language · Slices','https://doc.rust-lang.org/book/ch04-03-slices.html'],
  '返回一段字符串而不复制它','用字符串切片提取第一个字段，并覆盖空输入。',[
   'String 拥有整段文字，&str 可以表示对文字的一次借用。让函数接收 &str，调用者就可以传入字符串字面量或借用的 String。',
   'split_whitespace 把输入按空白分段，每段仍借用原字符串。next 取得第一段，若没有任何内容，就用 unwrap_or 返回空字符串。',
   '手动按字节切中文可能撞在字符中间。按空白分段时用标准库切分，可省去计算 UTF-8 边界，并且保留对原输入的借用。'
  ],'fn first(text: &str) -> &str {\n    text.split_whitespace().next().unwrap_or("")\n}\nfn main() {\n    let title = String::from("  程序 设计  ");\n    println!("[{}]", first(&title));\n    println!("[{}]", first("   "));\n}','[程序]\n[]',
  [['split_whitespace','按空白拆分，忽略前后空白。'],['&str','对 UTF-8 字符串数据的借用。'],['next','尝试取迭代器下一项。']],
  ['输入只有空格，first 返回什么？','空字符串','第一个空格','崩溃','没有任何分段，使用 unwrap_or 的备用值。'],
  ['把输入换成“模块 测试”。','程序 设计','模块 测试','[模块]\n[]'],
  ['修复返回最后一个字段的错误。','.next().unwrap_or','.last().unwrap_or'],
  ['用 split_whitespace 返回最后一个词，遇到空白输入时返回 missing。','fn last(text: &str) -> &str {\n    text.split_whitespace().last().unwrap_or("missing")\n}\nfn main() {\n    println!("{}", last("open lesson"));\n    println!("{}", last(" "));\n}','lesson\nmissing']],
};
export const languageCoreAdditions = Object.fromEntries(Object.entries(lessons).map(
 ([id, [chapter, ...lesson]]) => [id, [[chapter, [t(...lesson)]]]],
));
languageCoreAdditions.cpp[0][1][0].annotations = [[5, '// value 引用 scores 里的实际元素。']];
languageCoreAdditions.csharp[0][1][0].annotations = [[6, '// 返回 2 后暂停，下一次取值才继续。'], [13, '// 停止遍历，因此不会取第二项。']];
languageCoreAdditions.rust[0][1][0].annotations = [[2, '// next 取得第一段，全空白时返回空串。']];
