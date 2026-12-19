import {textbookTopic as t} from './course-authoring.js';
import {releasePractice} from './course-release-practice.js';

export const languageCore = {
 cpp: [['类模板与可复用容器', [t(
  ['Learn C++ · Class templates','https://www.learncpp.com/cpp-tutorial/class-templates/'],
  '让一个类以同样规则保存不同类型的值','分别实例化整数盒与文字盒，检查读回值和类型。',[
   '两个类只有值的类型不同，行为相同，可以让模板参数表示这部分差异。',
   'Box<int> 和 Box<std::string> 使用相同实现，但各自构造符合自身类型的对象。get 的返回类型随 T 改变。',
   '先明确模板对类型有什么要求。本例只保存和复制既有值，因此传入的值类型需要能按示例进行复制。'
  ],'#include <iostream>\n#include <string>\n\ntemplate<class T>\nclass Box {\n    T value;\npublic:\n    explicit Box(const T& initial) : value(initial) {}\n    T get() const { return value; }\n};\nint main() {\n    const Box<int> count(7);\n    const Box<std::string> name("notes");\n    std::cout << count.get() << "\\n" << name.get() << "\\n";\n}','7\nnotes',
  [['template','定义带类型参数的代码。'],['const T&','通过只读引用接收输入。'],['T get()','取值时返回对应类型。']],
  ['Box<T> 的 get 声明为返回 T。同一个程序分别使用文本盒与整数盒，怎样确定两次 get 的返回类型？','分别按两个盒子各自的模板实参决定','都按先创建的盒子的实参决定','每次等到运行时查看盒里的值后再决定','每次实例化都用相应的实参替换 T。编译器据此确定 get 的静态返回类型。'],
  ['把整数输入换成 9。','count(7)','count(9)','9\nnotes'],
  ['修复误把模板的数据成员固定写成 int。','T value;','int value;'],
  ['写一个能保存两个同类型值的模板类 Pair。分别创建整数对 (3,4) 和字符串对 (A,B)，各打印第一项，每项一行。','#include <iostream>\n#include <string>\ntemplate<class T>\nstruct Pair { T first; T second; };\nint main() {\n    const Pair<int> a{3, 4};\n    const Pair<std::string> b{"A", "B"};\n    std::cout << a.first << "\\n" << b.first << "\\n";\n}','3\nA'],
 )]]],
 csharp: [['继承、重写与对象类型', [t(
  ['Microsoft Learn · Polymorphism','https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism'],
  '通过父类引用调用子类的实现','比较 virtual、override 与 new 隐藏方法的效果。',[
   '同一个父类引用可以接住不同子类对象。调用标为 virtual 的方法时，运行时按实际对象选择 override 实现。',
   '例题为两个通知类覆写 Title，让调用方使用同一个 Notice 类型依次读取。用 new 隐藏方法时，父类引用还是调用父类的版本。',
   '需要不同对象提供同一能力时，使用重写或接口。子类新成员只应在确认实际类型后访问。'
  ],'using System;\nclass Notice { public virtual string Title() { return "notice"; } }\nclass Review : Notice { public override string Title() { return "review"; } }\nclass Practice : Notice { public override string Title() { return "practice"; } }\nclass Program {\n    static void Main() {\n        Notice[] items = {new Review(), new Practice()};\n        foreach (Notice item in items) Console.WriteLine(item.Title());\n    }\n}','review\npractice',
  [['override','用子类实现重写父类的虚方法。'],['virtual','允许子类覆写。'],['new','隐藏同名成员，不重写父类的虚方法调用位置。']],
  ['仅将 Review 中的 override 改为 new 后，第一行是什么？','notice','review','practice','父类引用通过虚方法调用时，不会进入被 new 隐藏的成员。'],
  ['把 Practice 的显示文字换成 lab。','return "practice"','return "lab"','review\nlab'],
  ['修复 Review 误隐藏父类方法的问题。','class Review : Notice { public override','class Review : Notice { public new'],
  ['实现虚方法 Points 和覆写它的 Quiz，通过父类变量调用，得到 10。','using System;\nclass Task { public virtual int Points() { return 0; } }\nclass Quiz : Task { public override int Points() { return 10; } }\nclass Program { static void Main() { Task item = new Quiz(); Console.WriteLine(item.Points()); } }','10'],
 )]]],
 rust: [['模块范围与公开接口', [t(
  ['The Rust Book · Modules and privacy','https://doc.rust-lang.org/book/ch07-02-defining-modules-to-control-scope-and-privacy.html'],
  '用模块保护进度对象的有效状态','只公开受规则约束的创建和读取方法。',[
   '模块允许把一组定义组织起来，并明确哪些名称对外可见。字段可以保持私有，通过方法统一校验。',
   '例题让 Counter 的内部数值仅在模块内可改。构造和更新路径都保持非负，外部用 value 读取。',
   '拆成多个文件时仍使用同一套可见性规则。对外暴露的接口越清晰，越容易在改内部表示后保留使用方式。'
  ],'mod progress {\n    pub struct Counter { value: i32 }\n    impl Counter {\n        pub fn new(initial: i32) -> Self { Self { value: initial.max(0) } }\n        pub fn add(&mut self, amount: i32) { self.value = self.value.saturating_add(amount).max(0); }\n        pub fn value(&self) -> i32 { self.value }\n    }\n}\nfn main() {\n    let mut counter = progress::Counter::new(-4);\n    println!("{}", counter.value());\n    counter.add(3);\n    println!("{}", counter.value());\n}','0\n3',
  [['mod','建立一个模块。'],['pub','允许外部通过规定路径访问这个名称。'],['字段私有','外部代码需要经受约束的方法读写。']],
  ['构造负数输入后外部从哪里读取实际值？','调用 value()','直接读字段','不能读取任何内容','方法专门提供只读访问。'],
  ['把合法增加量改为 5。','counter.add(3)','counter.add(5)','0\n5'],
  ['修复新建时允许负初值的问题。','initial.max(0)','initial'],
  ['建一个名为 report 的模块，内部 helper 返回 3，公开 summary 后在 main 使用。','mod report {\n    fn helper() -> i32 { 3 }\n    pub fn summary() -> i32 { helper() }\n}\nfn main() { println!("{}", report::summary()); }','3'],
 )]]],
 kotlin: [['对象契约与测试输入', [t(
  ['Kotlin · Interfaces','https://kotlinlang.org/docs/interfaces.html'],
  '让汇总逻辑可以独立换入测试数据','给汇总器传入读取接口，用两个内存实现复核边界。',[
   '统计结果只依赖读回的记录。如果直接把终端或文件读写嵌进计算，就很难单独试验边界。',
   '定义 Source 接口，然后在计算函数接收它。例题用两个内存对象，分别提供正常数据与空集合。',
   '每种来源都应遵守同一输出约定。计算内部及时丢开不合法的时长，确保入口改变时规则仍然有效。'
  ],'interface Source { fun values(): List<Int> }\nclass Sample(private val input: List<Int>) : Source {\n    override fun values(): List<Int> = input\n}\nfun minutes(source: Source): Int = source.values().filter { it >= 0 }.sum()\nfun main() {\n    println(minutes(Sample(listOf(8, -1, 7))))\n    println(minutes(Sample(emptyList())))\n}','15\n0',
  [['interface','约定来源要提供哪些操作。'],['override','让具体类型提供接口要求的实现。'],['Source','作为参数传给业务计算的来源契约。']],
  ['怎么让空输入测试不依赖磁盘？','传入返回空列表的来源','删掉真实业务文件','让任何输入都返回零','来源接口可以由不同对象提供。'],
  ['把最后一条合法记录由 7 改为 2。','8, -1, 7','8, -1, 2','10\n0'],
  ['修复不校验负数就直接汇总的问题。','.filter { it >= 0 }',''],
  ['定义 Source 接口并对输入 0、1、-1 只输出合法项数。','interface Source { fun values(): List<Int> }\nclass Example : Source { override fun values() = listOf(0,1,-1) }\nfun count(source: Source) = source.values().count { it >= 0 }\nfun main() { println(count(Example())) }','2'],
 )]]],
 swift: [['任务并发与隔离状态', [t(
  ['The Swift Programming Language · Concurrency','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/'],
  '把共享计数交给 actor 管理','让两项并发工作通过 actor 更新同一份计数。',[
   '两项任务可能同时写入相同值。Actor 把状态放进隔离范围，外部通过方法发出请求。',
   '本例用 async let 启动两项工作。方法的单次更新不含 await。等两项都完成后再读取总数，避免把中间值当最终结果。',
   'Actor 方法若在中间 await，等待时其他任务可能改变状态。应该安排清楚哪些状态必须在一次不暂停的操作内更新。'
  ],'actor Tracker {\n    private var total = 0\n    func add(_ amount: Int) { total += amount }\n    func value() -> Int { total }\n}\n@main struct Demo {\n    static func main() async {\n        let tracker = Tracker()\n        async let first: Void = tracker.add(2)\n        async let second: Void = tracker.add(3)\n        _ = await (first, second)\n        print(await tracker.value())\n    }\n}','5',
  [['actor','隔离共享可变状态。'],['async let','开启一个结构化并发子任务。'],['await','等待隔离调用或子任务结束。']],
  ['应在什么时候把结果当成两条更新的最终合计？','等两项 add 都结束','启动第一项后立刻读取','创建 actor 前读取','等待完成后才确定所有写入已执行。'],
  ['把第二次增加改为 5。','tracker.add(3)','tracker.add(5)','7'],
  ['修复计算覆盖了已有结果的问题。','total += amount','total = amount'],
  ['定义 actor 存一个状态，先顺序 await 两次修改，最终打印 closed。','actor Status {\n    private var text = "start"\n    func update(_ value: String) { text = value }\n    func current() -> String { text }\n}\n@main struct Demo {\n    static func main() async {\n        let status = Status()\n        await status.update("open")\n        await status.update("closed")\n        print(await status.current())\n    }\n}','closed'],
 )]]],
 dart: [['应用数据的验证与导出', [t(
  ['Dart · dart:convert','https://dart.dev/libraries/dart-convert'],
  '把已校验的数据保存成能读回的 JSON','用显式字段生成 JSON，并再次解码检查中文和零值。',[
   '放进 JSON 的字段应由业务格式明确规定。内存对象的调试文字不适合作为可重读的数据。',
   '例题将一项记录转成 Map 后编码，读回时检查字段类型与实际值。零分钟仍然是一个有效数字。',
   '改字段名之前考虑旧数据如何读入。实际持久化还应处理读取失败、无效结构与迁移。'
  ],'import "dart:convert";\nclass Note {\n  final String title;\n  final int minutes;\n  Note(this.title, this.minutes);\n  Map<String, Object> toJson() => {"title": title, "minutes": minutes};\n}\nvoid main() {\n  final text = jsonEncode(Note("复习", 0).toJson());\n  final row = jsonDecode(text) as Map<String, dynamic>;\n  print(row["title"]);\n  print(row["minutes"] is int);\n  print(row["minutes"]);\n}','复习\ntrue\n0',
  [['jsonEncode','生成 JSON 字符串。'],['Map','按字段名保存结构化值。'],['jsonDecode','解析 JSON 数字、数组与对象。']],
  ['为什么分钟需要保存为 JSON 数字？','读回就能按明确数字契约处理','数字总会被自动转换成中文','数字才允许标题为空','字符串和数字的类型不同。'],
  ['把输入改为 12 分钟。','"复习", 0','"复习", 12','复习\ntrue\n12'],
  ['修复把分钟写成字符串的问题。','"minutes": minutes','"minutes": minutes.toString()'],
  ['保存编号 7 和完成状态 true，重新解码后打印该完成状态。','import "dart:convert";\nvoid main() {\n  final row = jsonDecode(jsonEncode({"id":7,"done":true})) as Map<String,dynamic>;\n  print(row["done"] == true);\n}','true'],
 )]]],
};

languageCore.swift[0][1][0].lab.steps[0] = '保存为 Study.swift，执行 swiftc -parse-as-library Study.swift -o study，再运行生成的 study。';

for (const id of ['cpp', 'csharp', 'rust', 'swift', 'kotlin']) {
 languageCore[id][0][1].push(...releasePractice[id]);
}

languageCore.rust[0][1].push(t(...[
  [
    "The Rust Programming Language · Iterators",
    "https://doc.rust-lang.org/book/ch13-02-iterators.html"
  ],
  "分清只读、修改和移出迭代",
  "根据后续是否还需要集合，选择 iter、iter_mut 或 into_iter。",
  [
    "iter 取得只读借用，适合观察元素；iter_mut 取得可变借用，适合修改原集合。两种借用用完以后，集合还属于原变量。",
    "Vec 的 into_iter 会接管整个集合，循环得到其原有元素。例题先修改，再消费，最后从新的集合读出结果。",
    "如果后面还要读原集合，应考虑借用。整数容易被复制，但元素能复制并不意味着 Vec 本身也被保留。"
  ],
  "fn main() {\n    let mut scores = vec![8, 5, 7];\n    for score in scores.iter_mut() { *score += 1; }\n    println!(\"{}\", scores.iter().sum::<i32>());\n    let labels: Vec<String> = scores.into_iter().map(|n| format!(\"#{}\", n)).collect();\n    println!(\"{}\", labels.join(\" \"));\n}",
  "23\n#9 #6 #8",
  [
    [
      "iter_mut",
      "借用一组可变元素。"
    ],
    [
      "into_iter",
      "这里接管 Vec，逐个交出它的元素。"
    ],
    [
      "collect",
      "消费迭代器并生成集合。"
    ]
  ],
  [
    "为什么不能在 scores.into_iter() 之后再读 scores？",
    "整个 Vec 已移交给迭代器",
    "元素都变成了负数",
    "map 会复制原集合",
    "进入该迭代器时转移了所有权。"
  ],
  [
    "每项加 2，观察修改后的和。",
    "*score += 1",
    "*score += 2",
    "26\n#10 #7 #9"
  ],
  [
    "修复只读借用无法修改元素的问题。",
    "scores.iter_mut()",
    "scores.iter()"
  ],
  [
    "在原集合上把 2、4、6 各乘 3，再用只读迭代输出总和。",
    "fn main() {\n    let mut counts = vec![2, 4, 6];\n    for n in counts.iter_mut() { *n *= 3; }\n    println!(\"{}\", counts.iter().sum::<i32>());\n}",
    "36"
  ]
]));

languageCore.swift[0][1].push(t(...[
  [
    "The Swift Programming Language · Protocols",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/protocols/"
  ],
  "让协议保留返回值的具体类型",
  "用 associatedtype 描述依实现而定的类型，并用泛型函数保留这种关系。",
  [
    "不同资料来源可以都提供 read 方法，但有的读出数字，有的读出文字。协议用 associatedtype 表示这个返回类型由实现决定。",
    "当泛型函数传入一个来源时，S.Value 就是该来源具体返回的类型。例题分别得到 Int 和 String，两条调用都由编译器核对。",
    "如果调用者随后要做数字计算或文字操作，就需要保留准确的类型。可以先用泛型保留关联，必要时再考虑统一成公共接口。"
  ],
  "protocol Source {\n    associatedtype Value\n    func read() -> Value\n}\nstruct Score: Source {\n    func read() -> Int { 18 }\n}\nstruct Label: Source {\n    func read() -> String { \"study\" }\n}\nfunc value<S: Source>(_ source: S) -> S.Value { source.read() }\nlet points: Int = value(Score())\nlet title: String = value(Label())\nprint(points * 2, title.uppercased())",
  "36 STUDY",
  [
    [
      "associatedtype",
      "让协议声明由具体实现决定的类型。"
    ],
    [
      "S.Value",
      "泛型参数 S 对应的具体返回类型。"
    ],
    [
      "Source",
      "要求提供 read 方法的读入接口。"
    ]
  ],
  [
    "调用 value(Label()) 后得到的具体类型是什么？",
    "String",
    "固定为 Int",
    "没有类型",
    "编译器可以根据 Label 确定 Value。"
  ],
  [
    "把分数换成 21。",
    "Int { 18 }",
    "Int { 21 }",
    "42 STUDY"
  ],
  [
    "修复把不同来源的结果统一错写成 Int 的问题。",
    "-> S.Value { source.read() }",
    "-> Int { source.read() }"
  ],
  [
    "写一个返回 Bool 的来源，并用泛型读取后显示 true。",
    "protocol Source {\n    associatedtype Value\n    func read() -> Value\n}\nstruct Flag: Source { func read() -> Bool { true } }\nfunc value<S: Source>(_ source: S) -> S.Value { source.read() }\nprint(value(Flag()))",
    "true"
  ]
]));
