// Original Rust foundations, using only the standard library and edition 2021.
const lesson=(title,objective,keyword,paragraphs,example,output,tokens,quiz,tip,practice,check,write)=>{
 const offset=title.length%3;
 return {title,objective,keyword,paragraphs,example,expectedOutput:output,tokens,quiz:[quiz[0],quiz[1].map((_,i)=>quiz[1][(i+offset)%3]),(quiz[2]-offset+3)%3,quiz[3]],tip,practice,check,write,duration:'约 20–35 分钟'};
};
export const rustDefinition=['rust','Rust','从控制台输出学起，用所有权和借用管理数据，用 Result 处理错误，做一个能保留原行号的文本查找工具。','main.rs','安装官方Rust工具链，将代码保存为UTF-8的main.rs，执行 rustc --edition=2021 main.rs，再运行生成的程序；也可使用 cargo new 与 cargo run。网页使用Rust1.82和2021版语法。',[{title:'The Rust Programming Language · 官方教程',url:'https://doc.rust-lang.org/book/'}],[
 ['程序与基本数据',[
 lesson('第一句输出与程序入口','读懂main、宏调用和格式占位符。','println!',[
 '先让程序显示一句问候。fn定义函数，main是可执行程序的入口，大括号把它要执行的语句圈在一起，代码按顺序运行。',
 'println!把内容写到控制台并换行。感叹号表示宏调用，双引号包住文字，{}是放入后面参数的位置；引号和占位符本身不作为内容显示。',
 '示例先显示问候，再显示学习次数。先猜每行输出，再运行并修改数据，保留外壳，观察数据与命令分别承担什么职责。',
 '普通语句通常以分号结束。编译失败时看错误位置，先修复最早出现的结构问题；旧输出不能证明新代码已经正确运行。'
 ],`fn main() {
    println!("你好，星空");
    println!("学习{}次", 2);
}`,'你好，星空\n学习2次\n',[['fn main','程序入口。'],['println!','格式化输出并换行。'],['{}','接收对应的显示参数。']],['println!("学{}次",3)会显示什么？',['学3次','学{}次','3学次'],0,'占位符用参数3替换。'],'先确定文字，再按顺序填写参数。',
 ['显示开始学习。',`fn main() {
    println!("你好");
}`,`fn main() {
    println!("开始学习");
}`,'开始学习\n'],
 ['让占位符和参数对应。',`fn main() {
    println!("学{}次");
}`,`fn main() {
    println!("学{}次", 4);
}`,'学4次\n'],
 ['分两行显示今天与完成1课。',`fn main() {
    println!("今天");
    println!("完成{}课", 1);
}`,'今天\n完成1课\n']),
 lesson('let、mut与数值类型','用 mut 更新原来的数值，区分重新赋值和同名声明。','let',[
 'let给值起名字，默认不允许重新赋值。像把今天目标写在卡片上，后面可以读取，但想改写同一个绑定，需要声明let mut。',
 'mut表示这个绑定允许修改，不表示类型可以随意变化。编译器常能推断类型，也可以写let minutes: i32 = 20，把约定明确写出来。',
 '两个整数相除得到整数商，5除2得到2。希望保留小数，应在运算前把数转换为浮点类型；算完整数商再转换，丢失的部分不会回来。',
 '本课使用很小的整数理解规则。固定宽度整数存在范围，实际输入要处理溢出和除零；调试与优化构建的溢出行为也不能混为一谈。'
 ],`fn main() {
    let mut minutes: i32 = 20;
    minutes += 5;
    println!("{}", minutes);
}`,'25\n',[['let','建立值绑定。'],['mut','允许重新赋值。'],['i32','有范围的32位有符号整数。']],['同一个绑定要增加次数，先加什么？',['mut','pub','use'],0,'mut允许改写绑定。'],'先确定是否要修改，再确定数值类型。',
 ['初值10，再增加8。',`fn main() {
    let mut n = 10;
    n += 2;
    println!("{}", n);
}`,`fn main() {
    let mut n = 10;
    n += 8;
    println!("{}", n);
}`,'18\n'],
 ['修复不可变绑定的重新赋值。',`fn main() {
    let n = 3;
    n += 1;
    println!("{}", n);
}`,`fn main() {
    let mut n = 3;
    n += 1;
    println!("{}", n);
}`,'4\n'],
 ['将5和2分别转换为f64再相除，输出2.5。',`fn main() {
    let total = 5;
    let count = 2;
    let average = total as f64 / count as f64;
    println!("{}", average);
}`,'2.5\n']),
 lesson('if也是表达式','根据条件选择值，明确等号边界。','if',[
 'if后面需要布尔条件。满60分通过，意味着等于60也进入通过分支；先用人话说明边界，再写>=，避免只看正常输入。',
 'Rust的if可以产生一个值。示例把两个分支的文字交给label，再统一输出；两个分支要能形成兼容类型，不能一边数字一边文字。',
 '块末尾不加分号的表达式可以作为这个块的值。多加一个分号可能让结果变成单元类型()，编译错误时要检查分支最后一行。',
 '分别用59、60、61验证，再试组合条件。&&要求两边都成立，||允许任意一边成立；复杂判断加括号并选一组反例检验。'
 ],`fn main() {
    let score = 60;
    let label = if score >= 60 { "通过" } else { "继续" };
    println!("{}", label);
}`,'通过\n',[['if表达式','按条件产生值。'],['bool','条件所需的真假类型。'],['块尾表达式','没有分号时可作为块的值。']],['满10包含10，条件用哪个？',['n > 10','n >= 10','n < 10'],1,'包含相等边界。'],'先测刚好达到门槛的数据。',
 ['45分显示继续。',`fn main() {
    let n = 80;
    println!("{}", if n >= 60 { "通过" } else { "继续" });
}`,`fn main() {
    let n = 45;
    println!("{}", if n >= 60 { "通过" } else { "继续" });
}`,'继续\n'],
 ['10次也应达标。',`fn main() {
    let n = 10;
    let label = if n > 10 { "达标" } else { "继续" };
    println!("{}", label);
}`,`fn main() {
    let n = 10;
    let label = if n >= 10 { "达标" } else { "继续" };
    println!("{}", label);
}`,'达标\n'],
 ['库存0显示补货，正数显示有货，用0验证。',`fn main() {
    let stock = 0;
    let label = if stock == 0 { "补货" } else { "有货" };
    println!("{}", label);
}`,'补货\n'])
 ]],
 ['重复与文本',[
 lesson('for与范围：少一轮也会错','区分排除终点与包含终点的范围。','for',[
 'for让同一种操作作用于一串值。1..4依次产生1、2、3，右边4不包含；1..=4才会把4也包括进来，这会直接影响累计结果。',
 '累计器放在循环外并用mut声明，每轮只加本轮的数据。若每次循环都重新设成0，之前的结果会丢掉，最后通常只剩一项。',
 'for也可以遍历数组或集合。先明确遍历的是值、不可变引用还是可变引用，后面学到所有权后再区分它们的访问权限。',
 '测试只有一项、没有项与最后一项。需要提前停止可用break，需要跳过本轮可用continue；循环终止条件应能解释，而非靠试出来。'
 ],`fn main() {
    let mut sum = 0;
    for n in 1..=3 {
        sum += n;
    }
    println!("{}", sum);
}`,'6\n',[['for','逐项执行循环。'],['..','排除右端点。'],['..=','包含右端点。']],['1..3会产生哪些值？',['1和2','1、2、3','只有3'],0,'右端点不包含。'],'先列出范围实际产生的值。',
 ['累计1到4，包含4。',`fn main() {
    let mut sum = 0;
    for n in 1..4 {
        sum += n;
    }
    println!("{}", sum);
}`,`fn main() {
    let mut sum = 0;
    for n in 1..=4 {
        sum += n;
    }
    println!("{}", sum);
}`,'10\n'],
 ['累计2、4、6，不要每轮归零。',`fn main() {
    let mut sum = 0;
    for n in [2, 4, 6] {
        sum = 0;
        sum += n;
    }
    println!("{}", sum);
}`,`fn main() {
    let mut sum = 0;
    for n in [2, 4, 6] {
        sum += n;
    }
    println!("{}", sum);
}`,'12\n'],
 ['循环统计[3,0,5,-2]中正数的个数，输出2。',`fn main() {
    let mut count = 0;
    for n in [3, 0, 5, -2] {
        if n > 0 {
            count += 1;
        }
    }
    println!("{}", count);
}`,'2\n']),
 lesson('String与str：长度先说清单位','区分拥有的文本、借用的片段与UTF-8字节。','String',[
 'String是拥有内容、可以增长的UTF-8字符串。文字字面量通常得到&str，也就是借用一段有效文本；二者能配合使用，但职责不同。',
 'String::from从文字建立拥有的文本，push_str在末尾追加一段文字。想修改内容，保存String的绑定需要mut；读取和修改权限应分清。',
 'len统计字节，不直接统计汉字个数。例子中的“星空”有两个Unicode标量值，却有六个UTF-8字节；chars().count()也不总等于复杂表情的可见字形数。',
 '字符串不能用整数下标随意取一个字符。按字节切片还必须落在UTF-8边界；本课先用chars安全遍历，避免把数组下标规则直接套到文本。'
 ],`fn main() {
    let mut title = String::from("星空");
    title.push_str("日记");
    println!("{}", title);
    println!("{}", title.chars().count());
}`,'星空日记\n4\n',[['String','拥有并可增长的UTF-8文本。'],['&str','借用的有效文本片段。'],['len','字节长度，单位不能省略。']],['“星空”的len是2吗？',['不是，UTF-8下是6','一定是2','一定是0'],0,'len按字节计数。'],'比较长度时先确认单位。',
 ['在星空后追加笔记。',`fn main() {
    let mut title = String::from("星空");
    title.push_str("课程");
    println!("{}", title);
}`,`fn main() {
    let mut title = String::from("星空");
    title.push_str("笔记");
    println!("{}", title);
}`,'星空笔记\n'],
 ['统计两个常见汉字的标量值数量。',`fn main() {
    let title = String::from("星空");
    println!("{}", title.len());
}`,`fn main() {
    let title = String::from("星空");
    println!("{}", title.chars().count());
}`,'2\n'],
 ['建立String保存Code，再追加 Lab并输出。',`fn main() {
    let mut name = String::from("Code");
    name.push_str(" Lab");
    println!("{}", name);
}`,'Code Lab\n'])
 ]],
 ['集合与函数',[
 lesson('Vec：长度不是容量','追加元素并用get处理可能不存在的位置。','vec!',[
 'Vec像一个长度可以增长的同类清单。vec![10,20]建立两个元素，push追加一个元素，len才是现在真正存在的元素数量。',
 '容量用于减少重新分配，不表示已经有那么多元素。即使预留一百个位置，空Vec的长度仍是0，不能直接读取第一个元素。',
 'items[index]越界会panic，适合已经证明边界有效的情况。get返回Option，让调用者明确处理有值或没有值，后面会专门学习这个类型。',
 '示例只读取已有位置，不涉及危险指针。先用正常下标理解顺序，再测试空清单与等于长度的下标，确认缺失分支确实运行。'
 ],`fn main() {
    let mut items = vec![10, 20];
    items.push(30);
    println!("{}", items.len());
    println!("{}", items[2]);
}`,'3\n30\n',[['Vec','可增长的同类集合。'],['push','在末尾追加。'],['get','用Option表达位置可能不存在。']],['Vec长度为3，有效下标最大是多少？',['2','3','4'],0,'下标从0开始。'],'先核对长度，再选择访问方式。',
 ['追加15后长度应为3。',`fn main() {
    let mut items = vec![5, 10];
    println!("{}", items.len());
}`,`fn main() {
    let mut items = vec![5, 10];
    items.push(15);
    println!("{}", items.len());
}`,'3\n'],
 ['读取三项清单的最后一项，修复越界。',`fn main() {
    let items = vec![2, 4, 6];
    println!("{}", items[3]);
}`,`fn main() {
    let items = vec![2, 4, 6];
    println!("{}", items[2]);
}`,'6\n'],
 ['用 vec! 建立含 3、6 的列表，追加 9，再用 for 累加并打印总和。',`fn main() {
    let mut items = vec![3, 6];
    items.push(9);
    let mut sum = 0;
    for value in items {
        sum += value;
    }
    println!("{}", sum);
}`,'18\n']),
 lesson('函数参数与返回值','把规则从展示代码中分离。','fn',[
 '函数像一张有明确输入和输出的小工单。参数写清类型，箭头后写返回类型，函数体计算结果，调用者决定如何展示或继续处理。',
 '末尾表达式可以直接作为返回值，不加分号；也可用return提前返回。定义了函数不会自动执行，需要在main等位置真正调用。',
 '把计算放在函数中，便于用不同数据反复验证。例如double_minutes只接收时长并返回两倍，不顺便输出文字，测试就更清楚。',
 '先写普通输入，再写0与负数等边界。业务若不允许负数，应在接口处明确拒绝；本课先学习计算规则，不把一次输出当完整验证。'
 ],`fn double_minutes(n: i32) -> i32 {
    n * 2
}
fn main() {
    println!("{}", double_minutes(12));
}`,'24\n',[['fn','定义函数。'],['-> i32','声明返回整数。'],['参数','每次调用提供的数据。']],['函数体最后加分号一定等于返回数值吗？',['不是','是','只有正数是'],0,'带分号的语句不会作为尾表达式返回该数值。'],'先写输入输出约定，再写函数体。',
 ['12乘3应得到36。',`fn triple(n: i32) -> i32 {
    n * 2
}
fn main() {
    println!("{}", triple(12));
}`,`fn triple(n: i32) -> i32 {
    n * 3
}
fn main() {
    println!("{}", triple(12));
}`,'36\n'],
 ['修复返回值末尾的分号。',`fn square(n: i32) -> i32 {
    n * n;
}
fn main() {
    println!("{}", square(4));
}`,`fn square(n: i32) -> i32 {
    n * n
}
fn main() {
    println!("{}", square(4));
}`,'16\n'],
 ['定义remaining，计算目标减已完成，以30和18验证输出12。',`fn remaining(goal: i32, done: i32) -> i32 {
    goal - done
}
fn main() {
    println!("{}", remaining(30, 18));
}`,'12\n'])
 ]],
 ['所有权与借用',[
 lesson('所有权：移动不等于复制','分清String的转移与显式克隆。','clone',[
 '拥有堆数据的String需要有人负责释放。把它赋给另一个绑定，通常会移动所有权：新绑定接手，旧绑定不能再像拥有者一样使用。',
 '移动不等于把全部字符复制一份。确实需要两份独立内容，可以调用clone；如果只想读取，借用通常更合适，下一课会练习。',
 '本课先用clone保留原文本，再修改副本。两份String各自拥有数据，修改副本不会改原文，但复制有时间与内存成本，不能遇到错误就全加clone。',
 '整数等实现Copy的类型可以按值复制，行为与String不同。判断一段赋值代码前先确认类型，编译器的移动提示也会说明哪个值已经被转移。'
 ],`fn main() {
    let first = String::from("Code");
    let mut second = first.clone();
    second.push_str(" Lab");
    println!("{}", first);
    println!("{}", second);
}`,'Code\nCode Lab\n',[['所有权','负责所拥有值的使用与释放。'],['move','转移所有权。'],['clone','显式建立独立副本。']],['要保留原String并独立改副本，可用什么？',['clone','随便赋值后都能用','删除类型'],0,'clone建立独立数据。'],'需要两份才复制，只读优先考虑借用。',
 ['保留原文并输出两份。',`fn main() {
    let a = String::from("星空");
    let b = a;
    println!("{} {}", a, b);
}`,`fn main() {
    let a = String::from("星空");
    let b = a.clone();
    println!("{} {}", a, b);
}`,'星空 星空\n'],
 ['修改副本，不改原记录。',`fn main() {
    let mut a = String::from("A");
    let b = a.clone();
    a.push_str("B");
    println!("{} {}", a, b);
}`,`fn main() {
    let a = String::from("A");
    let mut b = a.clone();
    b.push_str("B");
    println!("{} {}", a, b);
}`,'A AB\n'],
 ['复制Rust为独立String，副本追加!，分别输出。',`fn main() {
    let original = String::from("Rust");
    let mut copy = original.clone();
    copy.push_str("!");
    println!("{}", original);
    println!("{}", copy);
}`,'Rust\nRust!\n']),
 lesson('不可变借用：读完还给你','通过&str读取文本而不接管所有权。','&str',[
 '借用像暂时查看同学的笔记，读完后笔记仍归对方。&String或&str可以让函数访问文本，函数无需接管String，也无需复制整段字符。',
 '接受&str的函数既可以读取String借来的内容，也可以读取文字字面量。示例只统计字符，因此不需要知道文本的容量与修改方式。',
 '不可变借用允许多个只读访问，但不能同时存在冲突的修改访问。借用的有效范围由实际使用等规则决定，不能简单理解成整个大括号永远锁死。',
 '函数返回后原String还可以继续使用。引用必须指向仍有效的数据，编译器会阻止悬空引用；本课先练习输入借用，不手写复杂生命周期标注。'
 ],`fn letters(text: &str) -> usize {
    text.chars().count()
}
fn main() {
    let title = String::from("星空");
    println!("{}", letters(&title));
    println!("{}", title);
}`,'2\n星空\n',[['&','建立引用。'],['&str','借用文本，不取得所有权。'],['usize','长度与索引常用的整数类型。']],['只读函数接收&str会拿走String吗？',['不会','一定会','会清空'],0,'它读取借来的文本。'],'只需读就借用，不顺手复制。',
 ['读三个常见汉字的数量。',`fn letters(text: &str) -> usize {
    text.chars().count()
}
fn main() {
    println!("{}", letters("星空"));
}`,`fn letters(text: &str) -> usize {
    text.chars().count()
}
fn main() {
    println!("{}", letters("星空站"));
}`,'3\n'],
 ['函数读取后原String仍应可用。',`fn letters(text: String) -> usize {
    text.chars().count()
}
fn main() {
    let title = String::from("Code");
    println!("{}", letters(title));
    println!("{}", title);
}`,`fn letters(text: &str) -> usize {
    text.chars().count()
}
fn main() {
    let title = String::from("Code");
    println!("{}", letters(&title));
    println!("{}", title);
}`,'4\nCode\n'],
 ['写is_blank读取&str，用trim判断全空格文本，输出true。',`fn is_blank(text: &str) -> bool {
    text.trim().is_empty()
}
fn main() {
    println!("{}", is_blank("   "));
}`,'true\n']),
 lesson('可变借用：一次改动谁负责','用&mut修改原数据，理解访问冲突。','&mut',[
 '函数要修改原String，可以接收&mut String。调用处明确写&mut，表示把一段修改权限临时交给函数，而所有权仍保留在调用者。',
 '同一数据不能同时存在冲突的可变和其他借用。规则的目的，是让修改过程有清楚的访问关系；它不是禁止所有变量同时出现多个引用。',
 '示例中append_note把文字追加到原值，函数结束后再输出新内容。借用通常在最后一次使用后可结束，因此顺序进行两次修改是正常的。',
 '不要在函数里只修改一个新建副本，却以为原值变了。观察调用前后同一个变量，用不同数据再运行，确认实际改动发生在哪里。'
 ],`fn append_note(text: &mut String) {
    text.push_str("笔记");
}
fn main() {
    let mut title = String::from("星空");
    append_note(&mut title);
    println!("{}", title);
}`,'星空笔记\n',[['&mut','可变引用。'],['mut绑定','允许从绑定发起修改。'],['借用冲突','同一数据同时出现不兼容的访问。']],['修改原String应接收什么？',['&mut String','只接收副本且不返回','usize'],0,'可变借用允许修改原值。'],'在参数与调用处都标出修改意图。',
 ['把原文从A追加为AB。',`fn append(text: &mut String) {
    text.push_str("C");
}
fn main() {
    let mut text = String::from("A");
    append(&mut text);
    println!("{}", text);
}`,`fn append(text: &mut String) {
    text.push_str("B");
}
fn main() {
    let mut text = String::from("A");
    append(&mut text);
    println!("{}", text);
}`,'AB\n'],
 ['让原值真正改变，去掉函数中的无效克隆。',`fn append(text: &mut String) {
    let mut copy = text.clone();
    copy.push_str("习");
}
fn main() {
    let mut text = String::from("学");
    append(&mut text);
    println!("{}", text);
}`,`fn append(text: &mut String) {
    text.push_str("习");
}
fn main() {
    let mut text = String::from("学");
    append(&mut text);
    println!("{}", text);
}`,'学习\n'],
 ['定义finish通过&mut String追加完成，用任务验证。',`fn finish(text: &mut String) {
    text.push_str("完成");
}
fn main() {
    let mut task = String::from("任务");
    finish(&mut task);
    println!("{}", task);
}`,'任务完成\n'])
 ]],
 ['组织数据与状态',[
 lesson('struct与impl：让记录有结构','用字段保存数据，用方法表达规则。','struct',[
 '一条学习记录包含名称、时长和完成状态。struct把这些不同类型的数据放在一起，字段名比一组没有含义的位置更容易理解。',
 'impl给类型补充相关方法。&self表示方法只借用当前对象，&mut self表示要修改它；并非每个方法都需要取得对象所有权。',
 '示例active_minutes只在已完成且时长为正时返回时长。对象负责清楚表达自身规则，main负责调用与展示，避免每次统计都重复条件。',
 '创建实例时应提供需要的字段。直接开放字段与通过方法保护状态各有适用范围；本课先在同一模块理解结构，不声称已经实现完整业务校验。'
 ],`struct Session {
    minutes: i32,
    done: bool,
}
impl Session {
    fn active_minutes(&self) -> i32 {
        if self.done && self.minutes > 0 {
            self.minutes
        } else {
            0
        }
    }
}
fn main() {
    let item = Session {
        minutes: 25,
        done: true,
    };
    println!("{}", item.active_minutes());
}`,'25\n',[['struct','定义有名称的字段集合。'],['impl','定义关联方法。'],['&self','只读借用当前实例。']],['只读方法通常用哪种接收者？',['&self','必须self','必须&mut self'],0,'不修改也不需要接管对象。'],'字段存事实，方法表达规则。',
 ['未完成的记录返回0。',`struct Session {
    minutes: i32,
    done: bool,
}
impl Session {
    fn active(&self) -> i32 {
        self.minutes
    }
}
fn main() {
    let x = Session {
        minutes: 20,
        done: false,
    };
    println!("{}", x.active());
}`,`struct Session {
    minutes: i32,
    done: bool,
}
impl Session {
    fn active(&self) -> i32 {
        if self.done {
            self.minutes
        } else {
            0
        }
    }
}
fn main() {
    let x = Session {
        minutes: 20,
        done: false,
    };
    println!("{}", x.active());
}`,'0\n'],
 ['负时长不能计入。',`struct Session {
    minutes: i32,
}
impl Session {
    fn active(&self) -> i32 {
        self.minutes
    }
}
fn main() {
    let x = Session { minutes: -5 };
    println!("{}", x.active());
}`,`struct Session {
    minutes: i32,
}
impl Session {
    fn active(&self) -> i32 {
        if self.minutes > 0 {
            self.minutes
        } else {
            0
        }
    }
}
fn main() {
    let x = Session { minutes: -5 };
    println!("{}", x.active());
}`,'0\n'],
 ['定义Goal含target与done，remaining方法用20和8返回12。',`struct Goal {
    target: i32,
    done: i32,
}
impl Goal {
    fn remaining(&self) -> i32 {
        self.target - self.done
    }
}
fn main() {
    let goal = Goal {
        target: 20,
        done: 8,
    };
    println!("{}", goal.remaining());
}`,'12\n']),
 lesson('enum与match：状态分别处理','用枚举表达互斥状态并覆盖分支。','match',[
 '任务可能待办、进行中或已完成，三种状态彼此互斥。enum把允许的情况列出来，比用几个布尔值拼出矛盾状态更容易约束。',
 'match按具体变体选择处理，可以拆出变体携带的数据。示例Done携带分钟数，Pending没有数据，两种状态使用不同的展示规则。',
 '编译器检查match是否覆盖可能情况。通配分支_可以兜底，但若所有新状态都悄悄落到兜底，可能错过需要明确处理的业务变化。',
 '为每个状态准备至少一个例子，不只测已完成。状态与数字边界是两层问题，已完成负分钟还需要另外验证，枚举不会自动修复错误数据。'
 ],`enum State {
    Pending,
    Done(i32),
}
fn main() {
    let state = State::Done(20);
    let minutes = match state {
        State::Pending => 0,
        State::Done(n) => n,
    };
    println!("{}", minutes);
}`,'20\n',[['enum','定义允许的状态变体。'],['match','逐一匹配情况。'],['携带数据','变体可以包含与状态相关的值。']],['新增变体后，穷尽match可能怎样？',['要求补充分支','自动删除旧分支','静默变字符串'],0,'编译器检查覆盖情况。'],'先列出状态，再确定每种状态的结果。',
 ['待办应为0。',`enum State {
    Pending,
    Done(i32),
}
fn main() {
    let state = State::Pending;
    let n = match state {
        State::Pending => 10,
        State::Done(n) => n,
    };
    println!("{}", n);
}`,`enum State {
    Pending,
    Done(i32),
}
fn main() {
    let state = State::Pending;
    let n = match state {
        State::Pending => 0,
        State::Done(n) => n,
    };
    println!("{}", n);
}`,'0\n'],
 ['Done应该读取携带的分钟数。',`enum State {
    Pending,
    Done(i32),
}
fn main() {
    let state = State::Done(15);
    let n = match state {
        State::Pending => 0,
        State::Done(_) => 1,
    };
    println!("{}", n);
}`,`enum State {
    Pending,
    Done(i32),
}
fn main() {
    let state = State::Done(15);
    let n = match state {
        State::Pending => 0,
        State::Done(n) => n,
    };
    println!("{}", n);
}`,'15\n'],
 ['定义Mode的Read和Practice变体，match Practice输出动手。',`enum Mode {
    Read,
    Practice,
}
fn main() {
    let mode = Mode::Practice;
    let text = match mode {
        Mode::Read => "阅读",
        Mode::Practice => "动手",
    };
    println!("{}", text);
}`,'动手\n'])
 ]],
 ['缺失与失败',[
 lesson('Option：没有值也要说清楚','区分None与合法的0，不随手unwrap。','Some',[
 '有时查询找不到结果，这和找到了数字0不同。Option<T>用Some(value)表示存在，用None表示缺失，调用者必须考虑这两种情况。',
 '示例通过match拆出Some中的数字，缺失才显示提示。不应该先把所有缺失都变成0，再用等于0推断未找到，这会丢掉有用信息。',
 'unwrap在None时会panic，只有你能证明存在且失败应终止时才考虑。本课优先匹配分支，或者在业务确实允许时提供明确默认值。',
 '测试Some(0)、Some(5)和None三种情况。读懂类型能减少猜测，但结果是否符合业务规则仍需要练习和边界验证。'
 ],`fn main() {
    let value = Some(0);
    match value {
        Some(n) => println!("找到{}", n),
        None => println!("未找到"),
    };
}`,'找到0\n',[['Option<T>','表达有值或缺失。'],['Some','存在，并携带值。'],['None','缺失，不等于数值0。']],['Some(0)属于没有找到吗？',['不是','是','只有整数是'],0,'0是存在的合法数值。'],'先判断是否存在，再读取值。',
 ['保留Some(0)的合法值。',`fn main() {
    let value = Some(0);
    match value {
        Some(0) => println!("未找到"),
        Some(n) => println!("找到{}", n),
        None => println!("未找到"),
    };
}`,`fn main() {
    let value = Some(0);
    match value {
        Some(n) => println!("找到{}", n),
        None => println!("未找到"),
    };
}`,'找到0\n'],
 ['缺失时显示未找到，避免unwrap。',`fn main() {
    let value: Option<i32> = None;
    let _sample = Some(1);
    println!("{}", value.unwrap());
}`,`fn main() {
    let value: Option<i32> = None;
    match value {
        Some(n) => println!("{}", n),
        None => println!("未找到"),
    };
}`,'未找到\n'],
 ['用Some(8)匹配后显示剩余8，缺失才显示未知。',`fn main() {
    let left = Some(8);
    match left {
        Some(n) => println!("剩余{}", n),
        None => println!("未知"),
    };
}`,'剩余8\n']),
 lesson('Result：失败需要原因','把解析成功与错误分开处理。','Result',[
 '把文字变成整数可能失败，例如用户输入了字母。Result<T,E>用Ok保存成功结果，用Err保存错误原因，类型提醒你处理失败路径。',
 'parse::<i32>()明确目标整数类型。示例先得到Result，再match；解析失败显示输入错误，正常值0仍属于Ok，不能拿0代替失败。',
 'Err不一定要立刻终止整个程序，可以解释问题、要求重输或交给上层。错误提示应准确，本课区分解析失败与后续业务范围检查。',
 '至少测试正常整数、0和无效文字。能解析的负数还可能违反时长规则，因此语法上的成功不等于业务上可接受。'
 ],`fn main() {
    let value: Result<i32, _> = "abc".parse();
    match value {
        Ok(n) => println!("{}", n),
        Err(_) => println!("输入错误"),
    };
}`,'输入错误\n',[['Result<T,E>','成功值或失败原因。'],['Ok','成功结果。'],['Err','失败结果。']],['数字0解析成功后是什么？',['Ok(0)','一定是Err','None'],0,'0是有效整数。'],'解析检查和业务检查分开。',
 ['无效文字显示输入错误。',`fn main() {
    let value: Result<i32, _> = "abc".parse();
    println!("{}", value.unwrap());
}`,`fn main() {
    let value: Result<i32, _> = "abc".parse();
    match value {
        Ok(n) => println!("{}", n),
        Err(_) => println!("输入错误"),
    };
}`,'输入错误\n'],
 ['Ok(0)应保留为合法整数。',`fn main() {
    let value: Result<i32, _> = "0".parse();
    match value {
        Ok(0) => println!("输入错误"),
        Ok(n) => println!("{}", n),
        Err(_) => println!("输入错误"),
    };
}`,`fn main() {
    let value: Result<i32, _> = "0".parse();
    match value {
        Ok(n) => println!("{}", n),
        Err(_) => println!("输入错误"),
    };
}`,'0\n'],
 ['解析文字25，匹配成功显示25，失败显示输入错误。',`fn main() {
    let result: Result<i32, _> = "25".parse();
    match result {
        Ok(n) => println!("{}", n),
        Err(_) => println!("输入错误"),
    };
}`,'25\n']),
 lesson('问号传播：由上层决定怎么解释','在返回Result的函数中传播错误，再补充业务校验。','?',[
 '函数内部可能有多处失败。?遇到成功就取出值继续，遇到失败就提前把错误返回给调用者，减少重复match，但不会把错误自动修好。',
 '使用?的函数需要合适的返回类型。示例把解析错误转换为String，再用?传播；解析成功后还检查是否为负数，这是业务约束。',
 'main在边界统一匹配Result并展示说明。错误信息应保留原因，不要无论失败什么都显示成功，也不要把传播误解成忽略失败。',
 '测试正数、负数和无效文字，观察它们走过的路径。真实系统还可能需要结构化错误类型，本课先用标准库与String理解控制流。'
 ],`fn minutes(text: &str) -> Result<i32, String> {
    let n = text.parse::<i32>().map_err(|_| String::from("不是整数"))?;
    if n < 0 {
        return Err(String::from("不能为负"));
    }
    Ok(n)
}
fn main() {
    match minutes("-3") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("{}", e),
    }
}`,'不能为负\n',[['?','成功取值，失败提前返回。'],['map_err','转换错误类型。'],['业务校验','解析后再检查允许范围。']],['?遇到Err会怎样？',['提前返回错误','自动变成0','继续执行下一行'],0,'在返回 Result 的函数里，遇到 Ok 时问号取出成功值继续执行，遇到 Err 时把错误向调用方返回，必要时转换错误类型。看问号后面那行会不会执行，先看本次拿到哪一种结果。'],'传播之后仍要在边界解释错误。',
 ['负数应拒绝。',`fn minutes(s: &str) -> Result<i32, String> {
    let n = s.parse::<i32>().map_err(|_| String::from("输入错误"))?;
    Ok(n)
}
fn main() {
    match minutes("-1") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("{}", e),
    }
}`,`fn minutes(s: &str) -> Result<i32, String> {
    let n = s.parse::<i32>().map_err(|_| String::from("输入错误"))?;
    if n < 0 {
        return Err(String::from("不能为负"));
    }
    Ok(n)
}
fn main() {
    match minutes("-1") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("{}", e),
    }
}`,'不能为负\n'],
 ['无效输入不能伪装为0。',`fn read(s: &str) -> Result<i32, String> {
    let _sample: Result<i32, String> = Ok(1);
    let n = s.parse::<i32>().or(Ok::<i32, String>(0))?;
    Ok(n)
}
fn main() {
    match read("x") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("{}", e),
    }
}`,`fn read(s: &str) -> Result<i32, String> {
    let n = s.parse::<i32>().map_err(|_| String::from("输入错误"))?;
    Ok(n)
}
fn main() {
    match read("x") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("{}", e),
    }
}`,'输入错误\n'],
 ['写half解析非负整数后除2，以18输出9，失败返回String错误。',`fn half(s: &str) -> Result<i32, String> {
    let n = s.parse::<i32>().map_err(|_| String::from("输入错误"))?;
    if n < 0 {
        return Err(String::from("不能为负"));
    }
    Ok(n / 2)
}
fn main() {
    match half("18") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("{}", e),
    }
}`,'9\n'])
 ]],
 ['数据处理与复用',[
 lesson('迭代器：筛选、转换与收集','理解惰性处理和借用数据。','iter',[
 '迭代器把逐项处理连接起来：filter保留符合条件的项，map转换每一项，sum或collect消耗迭代器取得结果，顺序决定含义。',
 'iter通常借用集合中的元素，本课用copied把小整数从引用复制出来，避免一开始就被多层引用干扰；它不适用于所有复杂对象。',
 '许多适配步骤是惰性的，只有最终被消费才实际处理。声明一段map却从不消费，不能期待里面的操作已经执行。',
 '示例先筛正数再加总，0与负数不计入。保留原Vec并在处理后读取长度，确认这次使用iter没有把整个清单移动走。'
 ],`fn main() {
    let items = vec![10, -2, 20];
    let sum: i32 = items.iter().copied().filter(|n| *n > 0).sum();
    println!("{}", sum);
    println!("{}", items.len());
}`,'30\n3\n',[['iter','借用集合元素来迭代。'],['filter','筛选符合条件的项。'],['sum','消费迭代器并累计。']],['只建立map不消费就一定执行转换吗？',['不一定，通常是惰性的','一定执行','一定删除原集合'],0,'适配器通常需要消费才执行。'],'先写筛选规则，再选最终消费方法。',
 ['只累计正数。',`fn main() {
    let items = vec![5, -2, 8];
    let sum: i32 = items.iter().copied().sum();
    println!("{}", sum);
}`,`fn main() {
    let items = vec![5, -2, 8];
    let sum: i32 = items.iter().copied().filter(|n| *n > 0).sum();
    println!("{}", sum);
}`,'13\n'],
 ['满10也要保留。',`fn main() {
    let items = vec![5, 10, 20];
    let count = items.iter().filter(|n| **n > 10).count();
    println!("{}", count);
}`,`fn main() {
    let items = vec![5, 10, 20];
    let count = items.iter().filter(|n| **n >= 10).count();
    println!("{}", count);
}`,'2\n'],
 ['把[2,3,4]各乘2后求和，用iter与map输出18。',`fn main() {
    let items = vec![2, 3, 4];
    let total: i32 = items.iter().map(|n| n * 2).sum();
    println!("{}", total);
}`,'18\n']),
 lesson('HashMap：按名称累计','用entry处理首次出现，用get区分缺失。','HashMap',[
 'HashMap把键和对应值关联起来，适合按课程名累计时长。键不等于数组下标，查找不存在的键时，应明确采用什么行为。',
 'entry(key).or_insert(0)在缺少键时放入初值，并返回对值的可变引用；用*访问这个值，再累加当前记录，能保留之前的统计。',
 'get读取时返回Option<&V>，不会为了查找而自动创建键。存在且值为0，与完全没有这门课程，仍是不同状态。',
 'HashMap遍历顺序不稳定，因此本课按已知键读取输出，不用碰巧的一次排列写死答案。需要稳定排序时，应明确排序后再展示。'
 ],`fn main() {
    let mut totals = std::collections::HashMap::new();
    for (name, n) in [("Rust", 10), ("Rust", 15)] {
        *totals.entry(name).or_insert(0) += n;
    }
    println!("{}", totals.get("Rust").unwrap_or(&0));
}`,'25\n',[['HashMap','按键关联数据。'],['entry','取得某键的插入或更新入口。'],['get','读取并保留缺失信息。']],['HashMap遍历顺序可以当作固定输出吗？',['不可以','永远按字母','永远按插入'],0,'需稳定展示时应明确排序。'],'累计不要覆盖之前的结果。',
 ['两次同名记录应累计。',`fn main() {
    let mut totals = std::collections::HashMap::new();
    for (name, n) in [("C", 5), ("C", 8)] {
        totals.insert(name, n);
    }
    println!("{}", totals.get("C").unwrap_or(&0));
}`,`fn main() {
    let mut totals = std::collections::HashMap::new();
    for (name, n) in [("C", 5), ("C", 8)] {
        *totals.entry(name).or_insert(0) += n;
    }
    println!("{}", totals.get("C").unwrap_or(&0));
}`,'13\n'],
 ['读取缺失键时使用明确默认值。',`fn main() {
    let totals: std::collections::HashMap<&str, i32> =
        std::collections::HashMap::new();
    println!("{}", totals.get("SQL").unwrap());
}`,`fn main() {
    let totals: std::collections::HashMap<&str, i32> =
        std::collections::HashMap::new();
    println!("{}", totals.get("SQL").unwrap_or(&0));
}`,'0\n'],
 ['统计Java的12与18分钟，另有Rust7分钟，仅输出Java总量30。',`fn main() {
    let mut totals = std::collections::HashMap::new();
    for (name, n) in [("Java", 12), ("Rust", 7), ("Java", 18)] {
        *totals.entry(name).or_insert(0) += n;
    }
    println!("{}", totals.get("Java").unwrap_or(&0));
}`,'30\n']),
 lesson('trait与泛型约束','让函数依赖需要的行为。','trait',[
 '不同任务可以用不同规则计算分数，但调用方只需要知道“能给出分数”。trait描述这个行为契约，具体类型通过impl提供实现。',
 '泛型参数T: Score表示T必须实现Score。编译器据此允许函数调用score方法，而不必知道T的所有字段，规则与具体表示可以分开。',
 '示例Quiz实现Score，read_score借用T并读取结果。这里使用静态分派，不等同于trait对象动态分派，也不意味着所有类型都共享一块对象数据。',
 '新增类型时要验证自己的实现是否符合行为含义。编译器会检查方法签名，却不会自动证明分数算法的业务正确性，所以仍需独立练习。'
 ],`trait Score {
    fn score(&self) -> i32;
}
struct Quiz {
    points: i32,
}
impl Score for Quiz {
    fn score(&self) -> i32 {
        self.points
    }
}
fn read_score<T: Score>(item: &T) -> i32 {
    item.score()
}
fn main() {
    let quiz = Quiz { points: 20 };
    println!("{}", read_score(&quiz));
}`,'20\n',[['trait','行为契约。'],['impl Trait for Type','为具体类型实现行为。'],['T: Score','泛型参数必须满足行为约束。']],['trait主要约定什么？',['需要的行为','所有对象必须同名字段','界面颜色'],0,'通过方法约定共同能力。'],'契约、实现、调用分别检查。',
 ['Quiz应该返回自身分数。',`trait Score {
    fn score(&self) -> i32;
}
struct Quiz {
    points: i32,
}
impl Score for Quiz {
    fn score(&self) -> i32 {
        0
    }
}
fn main() {
    let q = Quiz { points: 15 };
    println!("{}", q.score());
}`,`trait Score {
    fn score(&self) -> i32;
}
struct Quiz {
    points: i32,
}
impl Score for Quiz {
    fn score(&self) -> i32 {
        self.points
    }
}
fn main() {
    let q = Quiz { points: 15 };
    println!("{}", q.score());
}`,'15\n'],
 ['泛型调用应返回score，不能固定1。',`trait Score {
    fn score(&self) -> i32;
}
struct Quiz;
impl Score for Quiz {
    fn score(&self) -> i32 {
        30
    }
}
fn read<T: Score>(_item: &T) -> i32 {
    1
}
fn main() {
    println!("{}", read(&Quiz));
}`,`trait Score {
    fn score(&self) -> i32;
}
struct Quiz;
impl Score for Quiz {
    fn score(&self) -> i32 {
        30
    }
}
fn read<T: Score>(item: &T) -> i32 {
    item.score()
}
fn main() {
    println!("{}", read(&Quiz));
}`,'30\n'],
 ['为Reading实现Score返回12，经泛型read输出。',`trait Score {
    fn score(&self) -> i32;
}
struct Reading;
impl Score for Reading {
    fn score(&self) -> i32 {
        12
    }
}
fn read<T: Score>(item: &T) -> i32 {
    item.score()
}
fn main() {
    println!("{}", read(&Reading));
}`,'12\n'])
 ]],
 ['资源生命周期',[
 lesson('Drop与作用域：结束时发生什么','通过可观察顺序理解自动清理。','Drop',[
 '拥有资源的值在正常离开作用域时通常会被清理。Drop让类型定义清理行为，String和Vec等标准类型已经处理自己的内存，不需要手动释放字符。',
 '示例Guard离开内部大括号时输出释放，然后main继续输出结束。观察顺序可以理解生命周期，但打印文字只是模拟资源清理，不能当作真实文件已经保存。',
 '需要提前结束拥有值时，可以调用std::mem::drop，不能直接手动调用析构方法。移动之后由新的拥有者负责相应清理，避免重复释放。',
 '正常作用域退出不代表任意情况下都保证执行析构。进程被强制终止或某些中止路径会跳过清理，持久化与恢复仍需另外设计。'
 ],`struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        println!("释放");
    }
}
fn main() {
    {
        let _guard = Guard;
        println!("处理中");
    }
    println!("结束");
}`,'处理中\n释放\n结束\n',[['Drop','自定义值的清理行为。'],['作用域','影响拥有值何时正常结束。'],['std::mem::drop','提前消耗并丢弃拥有的值。']],['想在结束前释放Guard，可以怎么做？',['调整作用域或std::mem::drop','直接重复调用析构','删掉所有权'],0,'让拥有值在合适的位置结束。'],'先画出创建、使用和离开作用域的顺序。',
 ['释放应在结束之前。',`struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        println!("释放");
    }
}
fn main() {
    let _guard = Guard;
    println!("结束");
}`,`struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        println!("释放");
    }
}
fn main() {
    {
        let _guard = Guard;
    }
    println!("结束");
}`,'释放\n结束\n'],
 ['先显示使用，再提前释放。',`struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        println!("释放");
    }
}
fn main() {
    let guard = Guard;
    std::mem::drop(guard);
    println!("使用");
}`,`struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        println!("释放");
    }
}
fn main() {
    let guard = Guard;
    println!("使用");
    std::mem::drop(guard);
}`,'使用\n释放\n'],
 ['定义Ticket的Drop输出归还，内部作用域先显示借阅，离开后显示完成。',`struct Ticket;
impl Drop for Ticket {
    fn drop(&mut self) {
        println!("归还");
    }
}
fn main() {
    {
        let _ticket = Ticket;
        println!("借阅");
    }
    println!("完成");
}`,'借阅\n归还\n完成\n'])
 ]],
 ['综合与独立验证',[
 lesson('综合：统计真实完成的学习记录','组合结构体、切片借用、筛选与边界验证。','return',[
 '把前面的知识组合成学习时长统计：只累计已完成且时长为正的记录。计划中的时间不能算已经完成，两个条件必须同时成立。',
 '函数接收&[Session]切片，借用一串记录而不拿走Vec。迭代时只读字段，累计器从0开始，最后返回总量，外层负责展示。',
 '示例有25已完成、40未完成、负5已完成，结果只有25。负时长在输入处应拒绝，本课统计函数采用忽略非法项的明确教学规则。',
 '至少验证空清单、全部未完成和混合清单，再换一组数据独立编写。当前课程为语言与标准库入门，网络服务和完整工程仍需要后续专项学习。'
 ],`struct Session {
    minutes: i32,
    done: bool,
}
fn total(items: &[Session]) -> i32 {
    let mut sum = 0;
    for item in items {
        if item.done && item.minutes > 0 {
            sum += item.minutes;
        }
    }
    return sum;
}
fn main() {
    let items = vec![
        Session {
            minutes: 25,
            done: true,
        },
        Session {
            minutes: 40,
            done: false,
        },
        Session {
            minutes: -5,
            done: true,
        },
    ];
    println!("{}", total(&items));
}`,'25\n',[['&[Session]','只读借用一串记录。'],['&&','同时检查完成与有效时长。'],['return','把统计结果交回调用者。']],['空清单的累计起点应为多少？',['0','1','上一轮的结果'],0,'每次从0开始独立计算。'],'用反例证明筛选规则确实起作用。',
 ['排除未完成项。',`struct Session {
    minutes: i32,
    done: bool,
}
fn total(items: &[Session]) -> i32 {
    let mut sum = 0;
    for item in items {
        sum += item.minutes;
    }
    return sum;
}
fn main() {
    let items = [
        Session {
            minutes: 10,
            done: true,
        },
        Session {
            minutes: 20,
            done: false,
        },
    ];
    println!("{}", total(&items));
}`,`struct Session {
    minutes: i32,
    done: bool,
}
fn total(items: &[Session]) -> i32 {
    let mut sum = 0;
    for item in items {
        if item.done && item.minutes > 0 {
            sum += item.minutes;
        }
    }
    return sum;
}
fn main() {
    let items = [
        Session {
            minutes: 10,
            done: true,
        },
        Session {
            minutes: 20,
            done: false,
        },
    ];
    println!("{}", total(&items));
}`,'10\n'],
 ['空清单输出0。',`struct Session {
    minutes: i32,
    done: bool,
}
fn total(items: &[Session]) -> i32 {
    let mut sum = 10;
    for item in items {
        if item.done && item.minutes > 0 {
            sum += item.minutes;
        }
    }
    return sum;
}
fn main() {
    println!("{}", total(&[]));
}`,`struct Session {
    minutes: i32,
    done: bool,
}
fn total(items: &[Session]) -> i32 {
    let mut sum = 0;
    for item in items {
        if item.done && item.minutes > 0 {
            sum += item.minutes;
        }
    }
    return sum;
}
fn main() {
    println!("{}", total(&[]));
}`,'0\n'],
 ['独立统计已完成12、18、未完成50、已完成负2，输出30。',`struct Session {
    minutes: i32,
    done: bool,
}
fn total(items: &[Session]) -> i32 {
    let mut sum = 0;
    for item in items {
        if item.done && item.minutes > 0 {
            sum += item.minutes;
        }
    }
    return sum;
}
fn main() {
    let items = [
        Session {
            minutes: 12,
            done: true,
        },
        Session {
            minutes: 18,
            done: true,
        },
        Session {
            minutes: 50,
            done: false,
        },
        Session {
            minutes: -2,
            done: true,
        },
    ];
    println!("{}", total(&items));
}`,'30\n'])
 ]]
]];
