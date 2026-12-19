import {textbookTopic as t} from './course-authoring.js';

const projects = {
 cpp:[['Learn C++ · 文件输入输出','https://www.learncpp.com/cpp-tutorial/basic-file-io/'],'读取文本并给出可核对的进度报告','把解析和汇总分开，识别空行、无效数字与负值。',[
  '逐行读取时可以在每次循环先处理那一行的结构。示例每行是一项时长，空行不计入，负数和额外文字算无效记录。',
  'istringstream 把一行变成独立输入流。先读一个整数，再检查有没有跟着其他内容。汇总结果用结构体同时保存总时间和拒绝数。',
  '网页用内置样本。在本机提供文件路径时，用 ifstream 接到同一个 summarize 函数；空文件会得到零，文件打不开会单独报错。'
 ],'#include <fstream>\n#include <iostream>\n#include <sstream>\n#include <string>\nstruct Report { long long total = 0; int rejected = 0; };\nReport summarize(std::istream& input) {\n    Report result;\n    std::string line;\n    while (std::getline(input, line)) {\n        if (line.find_first_not_of(" \\t\\r") == std::string::npos) continue;\n        std::istringstream row(line);\n        int value;\n        std::string extra;\n        if (!(row >> value) || value < 0 || row >> extra) {\n            ++result.rejected;\n        } else {\n            result.total += value;\n        }\n    }\n    return result;\n}\nint main(int argc, char* argv[]) {\n    std::istringstream sample("12\\n-2\\n8\\n3 extra\\n");\n    std::ifstream file;\n    if (argc > 1) {\n        file.open(argv[1]);\n        if (!file) {\n            std::cerr << "cannot open input\\n";\n            return 1;\n        }\n    }\n    const auto result = argc > 1 ? summarize(file) : summarize(sample);\n    std::cout << result.total << " " << result.rejected << "\\n";\n}','20 2',
 [['std::getline','逐次读取一整行。'],['std::istream','允许函数接收多种来源的输入。'],['std::istringstream','从内存文字按流规则读取。']],
 ['一行写着 3 extra，应视为多少分钟？','视为无效行','视为 3 分钟','视为 0 分钟','这个文件格式规定每行恰好一个整数。'],
 ['把有效的 8 分钟换成 9。','-2\\n8\\n3','-2\\n9\\n3','21 2'],
 ['修复把负数读入统计的问题。',' || value < 0',''],
 ['用 getline 读取两行，第一行是两边各有一个空格的 7，第二行是 no。只统计整行恰好为非负整数的行数，输出这个计数。','#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream input(" 7 \\nno\\n");\n    std::string line;\n    int accepted = 0;\n    while (std::getline(input, line)) {\n        std::istringstream row(line);\n        int value; std::string rest;\n        if ((row >> value) && value >= 0 && !(row >> rest)) ++accepted;\n    }\n    std::cout << accepted << "\\n";\n}','1']],
 csharp:[['Microsoft Learn · File.ReadLines','https://learn.microsoft.com/en-us/dotnet/api/system.io.file.readlines'],'交付一个会报告异常行的时间统计器','读入实际文件，用合法性规则区分接受与拒绝。',[
  '读文件和判断内容是两件事。程序可以先取得一行，再用 TryParse 处理数字，而不靠异常识别每条错误内容。',
  'File.ReadLines 可逐行枚举。网页示例用一份内置清单；带文件名启动时，File.ReadLines 提供同样的逐行输入。汇总函数只关心这一行能否成为合法分钟数。',
  '文件不存在与某一行写错是不同的错误。文件操作失败时报告原因并返回失败退出码；空白行跳过，0 分钟保留。'
 ],'using System;\nusing System.IO;\nusing System.Collections.Generic;\nclass Program {\n    static int Main(string[] args) {\n        try {\n            IEnumerable<string> rows = args.Length == 0 ? new[]{"12","bad","8","-1"} : File.ReadLines(args[0]);\n            long total = 0;\n            int rejected = 0;\n            foreach (string line in rows) {\n                if (string.IsNullOrWhiteSpace(line)) continue;\n                int value;\n                if (int.TryParse(line, out value) && value >= 0) total += value;\n                else rejected++;\n            }\n            Console.WriteLine(total + " " + rejected);\n            return 0;\n        } catch (IOException) {\n            Console.Error.WriteLine("cannot read input");\n            return 1;\n        } catch (UnauthorizedAccessException) {\n            Console.Error.WriteLine("cannot read input");\n            return 1;\n        }\n    }\n}','20 2',
 [['File.ReadLines','按行读取文件。'],['TryParse','判断输入能否转成整数。'],['IOException','文件读写失败时可收到这类异常。']],
 ['文件里有 -1，TryParse 会失败吗？','不会，负数写法合法，需要额外检查范围','会，所有负数读不出来','会，文件只支持正数','能解析与符合业务规则是不同条件。'],
 ['把最后一项改成 4。','"8","-1"','"8","4"','24 1'],
 ['修复没有拦住负时长的问题。',' && value >= 0',''],
 ['将 done 和 open 各写一行到新建的临时文件，用 File.ReadLines 统计内容为 done 的行数并输出，最后清理这个临时文件。','using System;\nusing System.IO;\nclass Program {\n    static void Main() {\n        string file = Path.GetTempFileName();\n        try {\n            File.WriteAllLines(file, new[]{"done","open"});\n            int count = 0;\n            foreach (var line in File.ReadLines(file)) if (line == "done") count++;\n            Console.WriteLine(count);\n        } finally { File.Delete(file); }\n    }\n}','1']],
 rust:[['The Rust Programming Language · I/O 项目','https://doc.rust-lang.org/book/ch12-00-an-io-project.html'],'为文本查找工具保留匹配行号','借用原文本返回匹配内容，拒绝空关键词。',[
  '查找时可以直接借用输入文本的行，无需给每条结果复制一份字符串。结果的借用范围由输入文本决定。',
  '每次遍历同时取得下标与内容，下标从 0 开始，显示时加 1。用 Result 区分正常查询与关键词缺失。',
  '示例按大小写原样查找。传入文件名和关键词时，read_to_string 负责读取 UTF-8 文本，同一个 find 函数仍只处理查找和行号。'
 ],'use std::{env, fs, process::ExitCode};\n\nfn find<\'a>(text: &\'a str, key: &str) -> Result<Vec<(usize, &\'a str)>, &\'static str> {\n    if key.trim().is_empty() { return Err("empty keyword"); }\n    let mut matches = Vec::new();\n    for (index, line) in text.lines().enumerate() {\n        if line.contains(key) { matches.push((index + 1, line)); }\n    }\n    Ok(matches)\n}\nfn main() -> ExitCode {\n    let args: Vec<String> = env::args().collect();\n    if args.len() != 1 {\n        if args.len() != 3 {\n            eprintln!("usage: study FILE KEYWORD");\n            return ExitCode::FAILURE;\n        }\n        let Ok(text) = fs::read_to_string(&args[1]) else {\n            eprintln!("cannot read input");\n            return ExitCode::FAILURE;\n        };\n        match find(&text, &args[2]) {\n            Ok(matches) => for (number, line) in matches { println!("{} {}", number, line); },\n            Err(message) => {\n                eprintln!("{}", message);\n                return ExitCode::FAILURE;\n            }\n        }\n        return ExitCode::SUCCESS;\n    }\n    let text = "read\\ntest code\\nearly test";\n    for (number, line) in find(text, "test").unwrap() {\n        println!("{} {}", number, line);\n    }\n    println!("{}", find(text, " ").unwrap_err());\n    ExitCode::SUCCESS\n}','2 test code\n3 early test\nempty keyword',
 [['enumerate','提供元素和它从 0 开始的下标。'],['Result','一起表达查询成功或失败。'],["'a",'让结果借用与输入文本的有效期关联。']],
 ['空关键词与没有匹配的合法关键词，应该给同一个结果吗？','空关键词返回错误，无匹配可以正常返回空列表','都返回相同的错误','都默认返回所有内容','输入合法但没命中属于正常查询结果。'],
 ['将有效查询目标换成 code。','find(text, "test")','find(text, "code")','2 test code\nempty keyword'],
 ['修复向用户显示从第 0 行开始的编号。','index + 1','index'],
 ['输出所有包含 todo 的行号，不匹配时输出一份空列表。','fn numbers(text: &str, key: &str) -> Vec<usize> {\n    text.lines().enumerate().filter_map(|(i, line)| line.contains(key).then_some(i + 1)).collect()\n}\nfn main() {\n    println!("{:?}", numbers("open\\ntodo tests\\ntodo docs", "todo"));\n    println!("{:?}", numbers("open", "todo"));\n}','[2, 3]\n[]']],
};
export const languageProjects = Object.fromEntries(Object.entries(projects).map(
 ([id, lesson]) => [id, [['综合实操 · 从输入到验收', [t(...lesson)]]]],
));

const cppReport = languageProjects.cpp[0][1][0];
cppReport.supportFiles = [['minutes.txt', '12\n0\n  \n-2\n8\n3 extra\n']];
// Keep the standalone regression exercise on the same parser as the project.
const cppReportMain = cppReport.example.indexOf('int main(');
if (cppReportMain < 0) throw Error('C++ 报告示例缺少入口');
cppReport.supportFiles.push(['verify.cpp', cppReport.example.slice(0,cppReportMain) + String.raw`
bool check(const std::string& name, const std::string& text,
           long long expected, int errors) {
    std::istringstream input(text);
    const Report result = summarize(input);
    const bool ok = result.total == expected && result.rejected == errors;
    std::cout << name << " " << result.total << " " << result.rejected
              << (ok ? " OK\n" : " FAIL\n");
    return ok;
}

int main() {
    int failures = 0;
    if (!check("empty", " \n\t\n", 0, 0)) ++failures;
    if (!check("zero", "0\n", 0, 0)) ++failures;
    if (!check("mixed", "12\n-2\n8\n3 extra\n", 20, 2)) ++failures;
    if (!check("tail", " 7  \n6kg\n4 5\n9", 16, 2)) ++failures;
    return failures;
}`]);
cppReport.lab.steps = [
 '按配套工程说明编译。先运行一次内置示例，核对总时长 20 和拒绝数 2。',
 '把 minutes.txt 放在当前目录。执行 ./study minutes.txt，Windows PowerShell 使用 .\\study.exe minutes.txt，核对 20 2。',
 '改用空文件、含零的文件和不存在的文件，区分合法零结果与无法读取的错误。',
];
cppReport.lab.steps.push('下一课的自动检查：单独执行 g++ -std=c++17 verify.cpp -o verify，运行 ./verify 或 PowerShell 中的 .\\verify.exe，核对四行 OK。修改 main.cpp 的汇总函数后，也要把改动同步到 verify.cpp 再检查。');
const sharpReport = languageProjects.csharp[0][1][0];
sharpReport.supportFiles = [['minutes.txt', '12\nbad\n8\n\n0\n-1\n']];
sharpReport.lab.steps = [
 '按照配套工程的 README 创建控制台项目，把 Program.cs 和 minutes.txt 放在项目目录。',
 '执行 dotnet run -- minutes.txt，核对总时长 20、拒绝数 2。空行被跳过，0 是合法值。',
 '将文件名改成不存在的路径，观察 cannot read input 和非零退出码。再用正常文件复测。',
];
const rustSearch = languageProjects.rust[0][1][0];
rustSearch.supportFiles = [['notes.txt', 'read\ntest code\nearly test\n']];
rustSearch.lab.steps = [
 '执行 rustc --edition=2021 main.rs -o study，先运行无参数示例核对行号。',
 '执行 ./study notes.txt test，Windows PowerShell 使用 .\\study.exe notes.txt test，应命中第 2、3 行。',
 '把关键词换成找不到的值，再使用空关键词或不存在的文件，核对空结果和错误退出的区别。',
];
