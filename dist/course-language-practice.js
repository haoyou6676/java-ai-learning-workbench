import {textbookTopic as t} from './course-authoring.js';

export const languagePractice = {
 cpp: [['共享所有权与弱引用', [t(
  ['Learn C++ · std::shared_ptr','https://www.learncpp.com/cpp-tutorial/stdshared_ptr/'],
  '让观察者知道共享对象何时被释放','区分共享所有者和弱引用，并验证最后一个所有者释放后的结果。',[
   '当确实有多个所有者时，可以复制 shared_ptr，让它们共同维持对象的生存期。释放其中一个所有者后，其余所有者仍可使用对象。',
   'weak_ptr 只观察对象，自己不会延长它的生存期。lock 会尝试取得一个 shared_ptr，成功时可以在其有效期内访问数据。',
   '例题释放两个所有者后再次尝试 lock，得到空指针。访问成员前先检查结果。对于只有一个所有者的对象，通常直接使用 unique_ptr。'
  ],
  '#include <iostream>\n#include <memory>\n\nint main() {\n    auto primary = std::make_shared<int>(12);\n    auto backup = primary;\n    std::weak_ptr<int> observer = primary;\n    primary.reset();\n    if (auto current = observer.lock()) std::cout << *current << "\\n";\n    backup.reset();\n    std::cout << (observer.lock() ? "available" : "expired") << "\\n";\n}',
  '12\nexpired',
  [['weak_ptr','观察共享对象，还可查询它是否存在。'],['shared_ptr','共同持有对象。'],['lock','对象仍存在时取得可用的共享指针。']],
  ['释放 primary 后为什么还读得到 12？','backup 仍共同持有对象','observer 自动拥有对象','reset 会把被释放的数据永久保存','对象一直存活到最后一份共享所有权结束。'],
  ['把共享整数换成 18。','make_shared<int>(12)','make_shared<int>(18)','18\nexpired'],
  ['修复观察者意外成为一个额外所有者的问题。','std::weak_ptr<int> observer = primary;','auto keepAlive = primary;\n    std::weak_ptr<int> observer = primary;'],
  ['用 weak_ptr 观察一个值为 7 的共享整数，在唯一拥有者 reset 前后各检查一次。能取得对象打印 present，否则打印 absent，每次一行。','#include <iostream>\n#include <memory>\nint main() {\n    auto item = std::make_shared<int>(7);\n    std::weak_ptr<int> watch = item;\n    std::cout << (watch.lock() ? "present" : "absent") << "\\n";\n    item.reset();\n    std::cout << (watch.lock() ? "present" : "absent") << "\\n";\n}','present\nabsent'],
 )]]],
 csharp: [['事件订阅与取消', [t(
  ['Microsoft Learn · Events','https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/events/'],
  '让对象发布更新并允许界面停止订阅','用事件通知一个订阅者，并验证取消后不再通知。',[
   '事件把“发生了变化”与“接到变化后做什么”分开。例如进度对象只发布新的数字，终端和界面可以用各自的方法展示。',
   '例题声明一个接收 int 的事件，调用方订阅 Show 后会读到两次进度。随后用 -= 移除原来的方法，最后一次更新不再打印。',
   '如果订阅者比发布者先结束，应在合适的位置取消订阅。使用 lambda 时保存委托实例，随后用同一个实例取消。',
  ],
  'using System;\nclass Progress {\n    public event Action<int> Changed;\n    public void Report(int value) {\n        Changed?.Invoke(value);\n    }\n}\nclass Program {\n    static void Show(int value) { Console.WriteLine(value); }\n    static void Main() {\n        var progress = new Progress();\n        progress.Changed += Show;\n        progress.Report(10);\n        progress.Report(20);\n        progress.Changed -= Show;\n        progress.Report(30);\n    }\n}',
  '10\n20',
  [['event','声明只允许所属类型触发的事件。'],['+=','把一个方法加入订阅列表。'],['-=','移除同一个订阅方法。']],
  ['Changed 事件只有 Show 一个订阅者。执行 Changed -= Show 后，Report(30) 通过 Changed?.Invoke(30) 发布事件。为什么没有输出？','Show 已取消订阅','事件只能发布两次','Report 不接受超过 20 的数字','没有订阅者时，?.Invoke 不调用任何方法。'],
  ['把第二次通知改成 25。','Report(20)','Report(25)','10\n25'],
  ['修复忘记取消订阅导致额外通知的问题。','progress.Changed -= Show;','// 订阅仍然有效'],
  ['编写提醒事件，把通知累计到计数器。订阅后触发一次，取消后再触发一次，打印次数。','using System;\nclass Reminders {\n    public event Action Fired;\n    public void Send() { Fired?.Invoke(); }\n}\nclass Program {\n    static void Main() {\n        var bus = new Reminders();\n        int count = 0;\n        Action onReminder = () => count++;\n        bus.Fired += onReminder;\n        bus.Send();\n        bus.Fired -= onReminder;\n        bus.Send();\n        Console.WriteLine(count);\n    }\n}','1'],
 )]]],
 rust: [['让返回引用的来源更清楚', [t(
  ['The Rust Programming Language · 生命周期','https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html'],
  '返回两个输入中更合适的借用','用生命周期标记说明结果可能来自两个不同的输入。',[
   '两个字符串切片都可以作为返回值时，函数需要告诉编译器结果可以用到什么时候。生命周期标记把结果的有效范围和输入关联起来。',
   "例题为两个输入和返回值写同一个 'a。调用时只在两段输入都仍然有效的范围内使用返回值。标记不会让任何变量在运行时多活一段时间。",
   '用 chars().count() 统计这里的 Unicode 字符数。只可能从一个输入返回时，最好只把那个输入与结果关联。',
  ],
  "fn longer<'a>(left: &'a str, right: &'a str) -> &'a str {\n    if left.chars().count() >= right.chars().count() { left } else { right }\n}\nfn main() {\n    let first = String::from(\"读书\");\n    {\n        let second = String::from(\"read\");\n        println!(\"{}\", longer(&first, &second));\n    }\n}",
  'read',
  [['chars','遍历 Unicode 标量值。'],["'a",'说明输入与返回引用之间的有效范围关系。'],['&str','借用一段字符串。']],
  ['longer 从两个 &str 中返回一个借用，返回生命周期受两个实参约束。second 在内层创建并在离开时释放。可以把 longer(&first, &second) 的结果留到块外打印吗？','如果把借用结果也带出去，会因 second 已失效而被拒绝','可以，标记会推迟 second 被释放','可以，&str 会复制整段文字','返回值可能借用了较早结束的 second。'],
  ['让 first 变成长一些的中文词组。','读书','小小读书会','小小读书会'],
  ['修复比较时误用字节数，使例题选到错的一边。','left.chars().count() >= right.chars().count()','left.len() >= right.len()'],
  ['写一个返回两个输入中较短者的函数，并用“小组”和“abc”验证。',"fn shorter<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.chars().count() <= b.chars().count() { a } else { b }\n}\nfn main() { println!(\"{}\", shorter(\"小组\", \"abc\")); }",'小组'],
 )]]],
};
