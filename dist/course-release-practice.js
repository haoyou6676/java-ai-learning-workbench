import {textbookTopic as t} from './course-authoring.js';

export const releasePractice = {
 cpp: [t(['Learn C++ · std::vector and iterators','https://www.learncpp.com/cpp-tutorial/introduction-to-iterators/'],
  '成批移除容器里不合格的值','用 erase 和 remove_if 分清重新排列与实际缩短容器。',[
   '过滤一个容器有时不需要复制整份数据。remove_if 会把应保留的元素移到前面，并返回新结尾。',
   '原 vector 的长度此时还没有变。再调用 erase 删除新结尾以后的范围，才得到完整的新容器。',
   '修改容器后要重新取得可能失效的迭代器。需要保留原数据时先建独立副本。'
  ],'#include <algorithm>\n#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> minutes{12,-2,0,-1,5};\n    auto end = std::remove_if(minutes.begin(), minutes.end(), [](int n) { return n < 0; });\n    minutes.erase(end, minutes.end());\n    for (int value : minutes) std::cout << value << " ";\n    std::cout << "| " << minutes.size() << "\\n";\n}','12 0 5 | 3',
  [['remove_if','重排应保留的元素，返回新末尾。'],['erase','删除指定范围并更新容器大小。'],['迭代器','指向容器元素或结束位置。']],
  ['只调用 remove_if 后 vector 的 size 变了吗？','没有','立即缩短','只改变一半','清除末尾范围时 size 才变。'],
  ['把零也划成无效记录。','n < 0','n <= 0','12 5 | 2'],
  ['修复遗漏擦除导致容器长度没有改变。','minutes.erase(end, minutes.end());','(void)end;'],
  ['清理 5、2、7、1 中低于 3 的值并打印剩余项。','#include <algorithm>\n#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> values{5,2,7,1};\n    values.erase(std::remove_if(values.begin(), values.end(), [](int n){ return n < 3; }), values.end());\n    for (int n : values) std::cout << n << "\\n";\n}','5\n7'])],
 csharp: [t(['Microsoft Learn · Grouping data','https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/grouping-data'],
  '按科目分组统计学习时长','通过 GroupBy 保留每组明细，再产出按名字排序的报告。',[
   '原始记录里同一个科目可能出现多次。GroupBy 按科目把各项划到相同集合，每组保留原有数据。',
   '例题对每组的分钟调用 Sum，并按组名稳定排序。这样打印的结果不依赖第一条记录属于哪组。',
   '需要保留没有记录的组时，先准备完整科目表。分组只为实际出现的键产生结果。'
  ],'using System;\nusing System.Linq;\nclass Program {\n    static void Main() {\n        var records = new[] {\n            new { Topic="math", Minutes=4 }, new { Topic="code", Minutes=8 }, new { Topic="math", Minutes=2 }\n        };\n        foreach (var group in records.GroupBy(item => item.Topic).OrderBy(group => group.Key)) {\n            Console.WriteLine(group.Key + " " + group.Sum(item => item.Minutes));\n        }\n    }\n}','code 8\nmath 6',
  [['GroupBy','为元素建立按指定键的分组。'],['Key','识别当前组。'],['Sum','只对该组元素计算合计。']],
  ['没有任何记录的科目会自动得到一组吗？','不会，必须有单独名单才能补齐','会，所有名称都会遍历','会，但只包含一条空项','分组靠输入里出现过的键。'],
  ['把最后一条时长改为 3。','"math", Minutes=2','"math", Minutes=3','code 8\nmath 7'],
  ['修复按条目时长而不是科目分组的问题。','GroupBy(item => item.Topic)','GroupBy(item => item.Minutes)'],
  ['把 a、b、a 按文本分组并按名称输出每组条数。','using System;\nusing System.Linq;\nclass Program {\n    static void Main() {\n        foreach (var group in new[]{"a","b","a"}.GroupBy(value => value).OrderBy(group => group.Key)) {\n            Console.WriteLine(group.Key + " " + group.Count());\n        }\n    }\n}','a 2\nb 1'])],
 rust: [t(['The Rust Book · Error handling','https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html'],
  '给读取失败保留行号并停止汇总','用 Result 和 enumerate 同时报告坏行的位置，不让半份汇总被当成成功。',[
   '导入失败时只写“数字不对”不利于修正。逐行附带编号，错误信息就能指出首先不合格的位置。',
   '例题用 map_err 加上行号，再用问号提前返回。成功值里只有完整合计。',
   '终端显示行号时从 1 开始。多个错误都需要收集时，应明确返回错误列表。'
  ],'fn total(text: &str) -> Result<i64, String> {\n    let mut sum = 0;\n    for (index,line) in text.lines().enumerate() {\n        let value: i64 = line.trim().parse().map_err(|_| format!("line {}",index + 1))?;\n        sum += value;\n    }\n    Ok(sum)\n}\nfn main() {\n    println!("{}",total("3\\n5").unwrap());\n    println!("{}",total("3\\nno").unwrap_err());\n}','8\nline 2',
  [['Result','表达完整成功值或错误值。'],['map_err','增加错误的上下文。'],['?','失败时直接把错误交给上层。']],
  ['发生错误时，3 应作为部分成功的结果吗？','不应，本例契约要求整份输入成功','应该，第一行总是可靠','应该，无需显示行号','失败与完整合计应分开。'],
  ['把合法案例最后一行改为 7。','3\\n5','3\\n7','10\nline 2'],
  ['修复把索引直接写成用户行号的问题。','index + 1','index'],
  ['用 Result 读第一行的数字，空输入返回 empty。','fn first(text: &str) -> Result<i32, &str> {\n    let line = text.lines().next().ok_or("empty")?;\n    line.parse::<i32>().map_err(|_| "bad number")\n}\nfn main() {\n    println!("{}",first("6").unwrap());\n    println!("{}",first("").unwrap_err());\n}','6\nempty'])],
 swift: [t(['Apple · JSONEncoder','https://developer.apple.com/documentation/foundation/jsonencoder'],
  '将任务存档，再读回确认结构','同时练习 Encodable 与 Decodable，验证保存的中文和完成状态。',[
   '存档约定由字段名称和类型共同构成。Codable 可以声明同一类型支持编码与解码。',
   '例题生成两个任务的 JSON 数据，然后从它恢复出同类型清单。核对任务总数、标题和完成状态。',
   '导出可以写入文件，但在测试中先核对转换本身。改变字段契约时还要考虑过去保存的数据。'
  ],'import Foundation\nstruct Task: Codable {\n    let title: String\n    let done: Bool\n}\nlet tasks = [Task(title:"复习",done:true), Task(title:"练习",done:false)]\nlet data = try JSONEncoder().encode(tasks)\nlet restored = try JSONDecoder().decode([Task].self,from:data)\nprint(restored.count, restored[0].title, restored.filter { $0.done }.count)','2 复习 1',
  [['Codable','让同一类型支持编码与解码。'],['JSONEncoder','用类型契约生成 JSON。'],['JSONDecoder','恢复指定的 Swift 类型。']],
  ['若把 done 以前存的布尔值改成字符串，旧数据一定还能正常读取吗？','不一定，字段契约变化可能需要迁移','一定，所有类型可自动转换','一定死循环','应测试原有数据的解码行为。'],
  ['将第二个任务也标成完成。','"练习",done:false','"练习",done:true','2 复习 2'],
  ['修复恢复时误去掉第一项的问题。','from:data)','from:data).dropFirst().map { $0 }'],
  ['把名称和数量写进 Codable 结构再读回，确认数量 0 是有效值。','import Foundation\nstruct Stock: Codable { let count: Int }\nlet data = try JSONEncoder().encode(Stock(count:0))\nprint(try JSONDecoder().decode(Stock.self,from:data).count)','0'])],
 algorithms: [t(['Open Data Structures · Binary heaps','https://opendatastructures.org/ods-python/10_1_BinaryHeap_Implicit_Bi.html'],
  '只保留数据流里最大的 k 个值','用固定大小的最小堆保留领先成绩，并处理输入不足 k 项。',[
   '只需要最大的几项时，可以把候选集限制为 k 个元素。每次拿到新值，只需和候选中最小的一项对比。',
   '最小堆的堆顶恰好是这条门槛。大于门槛才替换，最后对保留下来的结果排序。',
   '该方法适合无法一次装进内存的长数据流。k=0 直接返回空，k 大于实际输入时保留所有值。'
  ],'from heapq import heappush, heapreplace\n\ndef top_k(values, k):\n    if k <= 0:\n        return []\n    heap = []\n    for n in values:\n        if len(heap) < k:\n            heappush(heap, n)\n        elif n > heap[0]:\n            heapreplace(heap, n)\n    return sorted(heap, reverse=True)\nprint(top_k([4,1,8,5,8], 3))\nprint(top_k([2], 5))\nprint(top_k([2], 0))','[8, 8, 5]\n[2]\n[]',
  [['heappush','把候选项放进最小堆。'],['heapreplace','用新值替换最小项。'],['堆顶','保留候选中最小的值。']],
  ['只保留前三项时，为什么用最小堆？','快速看见当前候选里应该最先淘汰的一项','为了找到所有数据里最大的一项','为了让重复值自动消失','比较门槛时只需要看当前候选里的最小值。'],
  ['只返回两项。','[4,1,8,5,8], 3','[4,1,8,5,8], 2','[8, 8]\n[2]\n[]'],
  ['修复比较方向写反。','elif n > heap[0]','elif n < heap[0]'],
  ['对 6、1、3、9、4 用标准库找最大的两项。','from heapq import nlargest\nprint(nlargest(2,[6,1,3,9,4]))','[9, 6]'])],
};

const additionalPractice = {

 cpp: [t(['Learn C++ · std::move','https://www.learncpp.com/cpp-tutorial/stdmove/'],
  '把独占资源交给新的所有者','通过移动 unique_ptr 交接资源，并确认原来的指针已经为空。',[
   '如果一个对象只允许一位所有者，就不能把负责释放资源的指针复制两份。unique_ptr 用类型把这个规则固定下来。',
   'std::move 允许编译器选择移动构造或移动赋值。例题里的新指针得到资源，原 unique_ptr 则变成空指针。',
   'unique_ptr 移动后为空是这个类型的保证。对其他值，先查它移动后的约定，或在再次使用前重新赋值。'
  ],'#include <iostream>\n#include <memory>\n#include <utility>\nint main() {\n    auto original = std::make_unique<int>(48);\n    auto owner = std::move(original);\n    std::cout << *owner << " " << (original == nullptr) << "\\n";\n}','48 1',
  [['std::move','允许后续构造或赋值移动对象。'],['unique_ptr','持有资源的唯一所有者。'],['nullptr','用来检查指针此时没有指向对象。']],
  ['交接后 original 还能直接解引用吗？','不能，此时 original 为空','能，它和 owner 一起拥有资源','能，但只能写','这里可以用空指针比较验证交接。'],
  ['把交出的数改成 72。','make_unique<int>(48)','make_unique<int>(72)','72 1'],
  ['修复对原指针执行复制的问题。','std::move(original)','original'],
  ['将值为 3 的独占指针移动给 receiver，再把 receiver 的值加 2 后打印。','#include <iostream>\n#include <memory>\n#include <utility>\nint main() {\n    auto original = std::make_unique<int>(3);\n    auto receiver = std::move(original);\n    *receiver += 2;\n    std::cout << *receiver << "\\n";\n}','5'])],
 rust: [t(['The Rust Book · Message Passing','https://doc.rust-lang.org/book/ch16-02-message-passing.html'],
  '用消息通道把计算结果交回主线程','让后台线程转移结果的所有权，并等待它关闭。',[
   '后台线程需要交回结果时，可以发送数据，让主线程各自决定后续处理。示例用通道传一个整数，线程之间不共同修改同一个变量。',
   'move 闭包取得发送端，send 把值送入通道。接收端 recv 等待下一条消息，成功后交出该值。',
   '如果所有发送端都已释放且通道为空，recv 返回错误。工作线程仍用 join 检查是否正常结束。'
  ],'use std::{sync::mpsc, thread};\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let worker = thread::spawn(move || tx.send(7 * 3).unwrap());\n    println!("{}",rx.recv().unwrap());\n    worker.join().unwrap();\n}','21',
  [['mpsc','标准库的多生产者、单消费者通道。'],['recv','等下一条数据，或发现通道关闭。'],['join','等一个线程结束并检查其结果。']],
  ['后台线程需要主线程的可变变量来交回结果吗？','无需，可以发送计算结果','需要，否则 recv 读不到','需要，但只能传一个变量','通道可以把结果直接转交。'],
  ['让后台线程发送 7 的四倍。','7 * 3','7 * 4','28'],
  ['修复后台线程返回前没有把正确结果发送过去的问题。','tx.send(7 * 3)','tx.send(7 + 3)'],
  ['让后台线程发送由 note 组成的 String，主线程打印并等待结束。','use std::{sync::mpsc, thread};\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let worker = thread::spawn(move || tx.send(String::from("note")).unwrap());\n    println!("{}",rx.recv().unwrap());\n    worker.join().unwrap();\n}','note'])],
 mongodb: [t(['MongoDB · Transactions','https://www.mongodb.com/docs/manual/core/transactions/'],
  '让两条记录一起修改，失败就一起撤销','在本地副本集测试转移额度时的提交和回滚。',[
   '一次额度转移会减少甲的额度，还会增加乙的额度。两次更新分开执行时，第一条成功后第二条失败会丢失差额。',
   '事务让两次写入同进退。例题在一个 session 里执行更新，失败时放弃事务，再从外面读取确认两条记录都没变。',
   'Mongosh 事务需副本集或分片集群。应用代码还要按所用驱动文档处理事务重试。请只在本地练习库操作。'
  ],'const lab = db.getSiblingDB("xingkong_training");\nconst name = "transfer_" + new ObjectId().toHexString();\nconst rows = lab.getCollection(name);\nconst session = db.getMongo().startSession();\ntry {\n    rows.insertMany([{_id:"A",left:5},{_id:"B",left:1}]);\n    const tx = session.getDatabase(lab.getName()).getCollection(name);\n    const snapshot = () => print(rows.findOne({_id:"A"}).left + " " + rows.findOne({_id:"B"}).left);\n    const transfer = (to, amount) => {\n        if (to === "A" || !Number.isInteger(amount) || amount <= 0) throw Error("invalid transfer");\n        session.startTransaction();\n        try {\n            if (!tx.updateOne({_id:"A",left:{$gte:amount}},{$inc:{left:-amount}}).modifiedCount) throw Error("balance");\n            if (!tx.updateOne({_id:to},{$inc:{left:amount}}).modifiedCount) throw Error("recipient");\n        } catch (error) {\n            session.abortTransaction();\n            if (error.message !== "balance" && error.message !== "recipient") throw error;\n            return;\n        }\n        session.commitTransaction();\n    };\n    transfer("missing",2);\n    snapshot();\n    transfer("B",2);\n    snapshot();\n} finally { try { session.endSession(); } finally { rows.drop(); } }','5 1\n3 3',
  [['startTransaction','开启当前会话的事务。'],['commitTransaction','提交这次事务的修改。'],['abortTransaction','撤销尚未提交的事务。']],
  ['目标记录不存在，扣减来源额度后怎么办？','撤销事务，恢复两条记录原状','保留扣减，只打印一条提示','仍提交，因为其余写入成功','两条写入都成功才可以提交。'],
  ['在成功示例中转移 3。','transfer("B",2);','transfer("B",3);','5 1\n2 4'],
  ['修复找不到收款方却不阻止提交的问题。','throw Error("recipient");','{}'],
  ['使用同样的本地练习集合，先更新记录，再撤销并打印原有内容。','const lab = db.getSiblingDB("xingkong_training");\nconst name = "rollback_" + new ObjectId().toHexString();\nconst rows = lab.getCollection(name);\nconst session = db.getMongo().startSession();\ntry {\n    rows.insertOne({_id:1,amount:8});\n    session.startTransaction();\n    session.getDatabase(lab.getName()).getCollection(name).updateOne({_id:1},{$inc:{amount:3}});\n    session.abortTransaction();\n    print(rows.findOne({_id:1}).amount);\n} finally { try { session.endSession(); } finally { rows.drop(); } }','8'])],
 kotlin: [t(['Kotlin · Generics: in, out, where','https://kotlinlang.org/docs/generics.html'],
  '把具体类型的只读来源交给通用函数','用 out 描述生产者，安全地向只读接口传入子类型。',[
   '接受 Number 来源的函数只需要从中读取数据。一个只能提供 Int 的来源同样符合这份约定。',
   '在类型参数前写 out，声明这种接口可以产出 T。它可以把 Int 来源作为 Number 来源使用。',
   '同时允许写入不同 Number 的接口不能这样直接替换。否则可能将 Double 放进原来只收 Int 的对象。'
  ],'interface Source<out T> { fun read(): T }\nclass Score(private val value: Int) : Source<Int> {\n    override fun read() = value\n}\nfun doubled(source: Source<Number>): Int = source.read().toInt() * 2\nfun main() {\n    println(doubled(Score(18)))\n}','36',
  [['Source','本例给只读来源起的接口名。'],['out','声明该类型参数由接口产出。'],['Number','本例通用函数接受的数值类型。']],
  ['把 Source<Int> 当成 Source<Number> 使用，依赖什么限制？','它只提供该类型的值','它必须可以塞入任意数字','接口名必须恰好叫 Source','对外没有把任意 Number 写回 Int 来源的能力。'],
  ['把整数来源的值改成 21。','Score(18)','Score(21)','42'],
  ['修复去掉 out 导致子类型来源无法交给函数的问题。','Source<out T>','Source<T>'],
  ['给接受 CharSequence 来源的长度函数传入提供 String 的来源。','interface Source<out T> { fun read(): T }\nclass Text : Source<String> { override fun read() = "learn" }\nfun length(source: Source<CharSequence>) = source.read().length\nfun main() { println(length(Text())) }','5'])],
 'software-testing': [t(['Python · IsolatedAsyncioTestCase','https://docs.python.org/3/library/unittest.html#unittest.IsolatedAsyncioTestCase'],
  '用异步测试核对等待、结果和异常','用 IsolatedAsyncioTestCase 跑异步测试，并验证依赖确实被等待。',[
   '调用异步函数得到一个可等待的协程。忘写 await 时，即使调用代码出现了，实际读取也可能没执行。',
   '测试通过 async def 声明。AsyncMock 给出可预测结果，assert_awaited_once_with 检查它确实被等待一次，并核对参数。',
   '另一条测试让依赖抛出异常，确认失败能交到上层。成功与失败分开准备，测试之间可独立运行。'
  ],'import io\nimport unittest\nfrom unittest.mock import AsyncMock\n\nasync def score(load):\n    row = await load("A")\n    return row["points"] * 2\n\nclass CourseTest(unittest.IsolatedAsyncioTestCase):\n    async def test_score(self):\n        load = AsyncMock(return_value={"points": 4})\n        self.assertEqual(await score(load), 8)\n        load.assert_awaited_once_with("A")\n\n    async def test_missing(self):\n        load = AsyncMock(side_effect=ValueError("missing"))\n        with self.assertRaisesRegex(ValueError, "missing"):\n            await score(load)\n\nif __name__ == "__main__":\n    result = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(CourseTest))\n    print(result.testsRun, result.wasSuccessful())','2 True',
  [['IsolatedAsyncioTestCase','为异步用例提供可运行的事件循环。'],['AsyncMock','模拟可被 await 的依赖。'],['assert_awaited_once_with','核对一次等待和实际参数。']],
  ['调用次数为 1 能证明确实执行了 await 吗？','不能，检查被等待的次数更直接','能，调用必定自动等待','能，只要测试入口为 async','AsyncMock 分开记录调用和等待。'],
  ['将成功用例里的分数换成 6，并更新期望。','{"points": 4})\n        self.assertEqual(await score(load), 8)','{"points": 6})\n        self.assertEqual(await score(load), 12)','2 True'],
  ['修复改错依赖查询编号的问题。','await load("A")','await load("B")'],
  ['为返回时长的异步依赖写一个测试，检查调用参数和正确结果。','import io\nimport unittest\nfrom unittest.mock import AsyncMock\n\nclass DurationTest(unittest.IsolatedAsyncioTestCase):\n    async def test_minutes(self):\n        get = AsyncMock(return_value=12)\n        self.assertEqual(await get("task-1"), 12)\n        get.assert_awaited_once_with("task-1")\n\nresult = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(DurationTest))\nprint(result.testsRun, result.wasSuccessful())','1 True'])],

};
for (const [id, lessons] of Object.entries(additionalPractice)) {
 (releasePractice[id] ??= []).push(...lessons);
}
