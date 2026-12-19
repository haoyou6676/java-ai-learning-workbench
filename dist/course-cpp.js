// Original C++17 lessons; snippets deliberately use standard containers and RAII.
const lesson=(title,objective,keyword,paragraphs,example,output,tokens,quiz,tip,practice,check,write)=>{
 const offset=title.length%3;
 return {title,objective,keyword,paragraphs,example,expectedOutput:output,tokens,quiz:[quiz[0],quiz[1].map((_,i)=>quiz[1][(i+offset)%3]),(quiz[2]-offset+3)%3,quiz[3]],tip,practice,check,write,duration:'约 20–35 分钟'};
};
export const cppDefinition=['cpp','C++','用现代C++学习算法、对象与资源管理，逐步做出学习记录工具。','main.cpp','安装支持C++17的编译器，将代码保存为UTF-8的main.cpp，执行 g++ -std=c++17 main.cpp -o lesson，再运行生成的程序。网页使用GCC13.2。',[{title:'Microsoft Learn · 现代C++与标准库',url:'https://learn.microsoft.com/en-us/cpp/cpp/welcome-back-to-cpp-modern-cpp?view=msvc-170'}],[
 ['从程序到数据',[
 lesson('从 main 到第一行输出','看懂程序入口与输出表达式，独立写出完整程序。','std::cout',[
 '先让电脑显示一句话。main是这个可执行程序的入口，花括号圈出要依次执行的语句；编译器先把源文件转成可执行程序，运行才会真正出现输出。',
 'iostream提供输出流工具。std::cout代表标准输出，两个小于号把右侧内容送到输出流；双引号包的是文字，输出时不会把引号也显示出来。',
 '示例最后的换行把光标移到下一行。分号结束语句，括号、引号与花括号应配对；英文标点与中文标点外观相近，编译意义却不同。',
 '先只改问候语，再增加第二行输出。不要同时重写所有外壳；编译失败时先处理第一条相关诊断，避免运行旧可执行文件误以为新代码已通过。'
 ],"#include <iostream>\n\nint main() {\n    std::cout << \"你好，星空\\n\";\n    return 0;\n}\n",'你好，星空\n',[['main','程序入口函数。'],['std::cout','标准输出流。'],['<<','把右侧内容送入输出流。']],['要改变问候内容，应先改哪里？',['双引号里的文字','头文件名字','main的拼写'],0,'先修改数据，保留完整程序结构。'],'先预测显示的文字和换行，再运行核对。',
 ['显示开始学习。',"#include <iostream>\n\nint main() {\n    std::cout << \"你好\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    std::cout << \"开始学习\\n\";\n    return 0;\n}\n",'开始学习\n'],
 ['补上缺少的分号。',"#include <iostream>\n\nint main() {\n    std::cout << \"继续\\n\" return 0;\n}\n","#include <iostream>\n\nint main() {\n    std::cout << \"继续\\n\";\n    return 0;\n}\n",'继续\n'],
 ['分两行输出今天、前进一步。',"#include <iostream>\n\nint main() {\n    std::cout << \"今天\\n\";\n    std::cout << \"前进一步\\n\";\n    return 0;\n}\n",'今天\n前进一步\n']),
 lesson('变量与整数计算','理解赋值顺序，计算变化后的总量。','int',[
 '把每天页数和天数分别放进有名字的变量，代码就能清楚表达乘法的含义。int pages=6创建整数变量，等号右侧是初始值，不是一直保持成立的数学等式。',
 'total=pages*days在执行时计算一次。后来修改pages，已保存的total不会自动跟着变化，必须再次执行计算；这个时间顺序是很多初学错误的来源。',
 '整数类型有范围，超出有符号整数范围的运算不能当成可靠的循环回绕。本课先使用可手算的小整数，涉及大计数应选更合适的类型并检查范围。',
 '变量名不加引号才能读取里面的值，加引号得到的是文字。先修改一个输入，再手算目标结果，确认程序表达的是通用关系而不是固定答案。'
 ],"#include <iostream>\n\nint main() {\n    int pages = 6, days = 7;\n    std::cout << pages * days << \"\\n\";\n    return 0;\n}\n",'42\n',[['int','整数类型。'],['=','把右侧计算结果保存到左侧。'],['*','乘法运算。']],['修改pages后，旧total自动更新吗？',['会','不会，需要重新计算','只有负数会'],1,'变量保存一次计算结果，不是公式绑定。'],'更新输入后，检查哪些派生值需要重算。',
 ['把购买数量改为 5，保留单价 8 和计算过程。',"#include <iostream>\n\nint main() {\n    int price = 8, count = 2;\n    std::cout << price * count << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int price = 8, count = 5;\n    std::cout << price * count << \"\\n\";\n    return 0;\n}\n",'40\n'],
 ['改为新页数后重新计算total。',"#include <iostream>\n\nint main() {\n    int pages = 5, days = 2;\n    int total = pages * days;\n    pages = 7;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int pages = 5, days = 2;\n    int total = pages * days;\n    pages = 7;\n    total = pages * days;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'14\n'],
 ['预算100，已花28，输出剩余72。',"#include <iostream>\n\nint main() {\n    int budget = 100, spent = 28;\n    std::cout << budget - spent << \"\\n\";\n    return 0;\n}\n",'72\n']),
 lesson('整数除法与浮点平均值','在计算前选择类型，保留需要的小数。','double',[
 '同样是除法，拆分整小时与求平均值的需求不同。两个整数变量相除得到整数商，5除以2得到2；如果目标是2.5，就必须让运算按浮点规则进行。',
 'static_cast<double>(total)把参与运算的total转成double，再除以天数。若先算total/days再转换，丢掉的小数不会回来，括号位置影响实际执行顺序。',
 'double用于近似实数计算，不保证所有十进制小数都能精确保存。精确金额通常需要明确的整数最小单位或专用表示，不把本课平均值示例直接当财务算法。',
 '除数不能为零。验证时准备不能整除的5与2，再检查1与2；只测10与2，即使转换顺序写错，也会看不出区别。'
 ],"#include <iostream>\n\nint main() {\n    int total = 5, days = 2;\n    double average = static_cast<double>(total) / days;\n    std::cout << average << \"\\n\";\n    return 0;\n}\n",'2.5\n',[['double','浮点数类型。'],['static_cast','明确进行类型转换。'],['/','除法规则取决于参与值类型。']],['先算5/2整数商再转double，得到？',['2.5','2','5'],1,'转换不能恢复已丢失的小数。'],'转换应发生在需要小数的运算之前。',
 ['修复平均值被截断。',"#include <iostream>\n\nint main() {\n    int total = 7, days = 2;\n    double avg = total / days;\n    std::cout << avg << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int total = 7, days = 2;\n    double avg = static_cast<double>(total) / days;\n    std::cout << avg << \"\\n\";\n    return 0;\n}\n",'3.5\n'],
 ['先转换再相除。',"#include <iostream>\n\nint main() {\n    int n = 9, count = 2;\n    double result = static_cast<double>(n / count);\n    std::cout << result << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int n = 9, count = 2;\n    double result = static_cast<double>(n) / count;\n    std::cout << result << \"\\n\";\n    return 0;\n}\n",'4.5\n'],
 ['3分钟分两次，输出1.5。',"#include <iostream>\n\nint main() {\n    int minutes = 3, sessions = 2;\n    double result = static_cast<double>(minutes) / sessions;\n    std::cout << result << \"\\n\";\n    return 0;\n}\n",'1.5\n'])
 ]],
 ['条件与重复',[
 lesson('if与边界判断','用明确条件处理临界值。','if',[
 '满60分通过，59分继续练习，这是两条互斥的路径。if检查条件，成立时执行第一块，否则进入else；花括号决定范围，缩进帮助阅读。',
 '>=把相等的边界包含在内，>则排除它。先用一句话说清“刚好达到目标算不算”，再决定符号，比运行一次高分样例更可靠。',
 '==比较两个值，=执行赋值。不要因为某种赋值表达式也能出现在条件里，就把警告忽略；初学时每个条件都应能清楚读成真假问题。',
 '准备低于、等于、高于门槛三组值。分支结束后函数里的后续语句还会继续执行，除非明确return，不要把跳过一块误认为程序结束。'
 ],"#include <iostream>\n\nint main() {\n    int score = 60;\n    if (score >= 60) {\n        std::cout << \"通过\\n\";\n    } else {\n        std::cout << \"继续\\n\";\n    }\n    return 0;\n}\n",'通过\n',[['if','条件成立执行分支。'],['>=','包含相等边界。'],['else','处理前一条件不成立。']],['满10次也达标应使用？',['>10','>=10','<10'],1,'满10次包含10。'],'先测刚好相等。',
 ['分数45输出继续。',"#include <iostream>\n\nint main() {\n    int score = 80;\n    if (score >= 60)\n        std::cout << \"通过\\n\";\n    else\n        std::cout << \"继续\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int score = 45;\n    if (score >= 60)\n        std::cout << \"通过\\n\";\n    else\n        std::cout << \"继续\\n\";\n    return 0;\n}\n",'继续\n'],
 ['满10次也应达标。',"#include <iostream>\n\nint main() {\n    int n = 10;\n    if (n > 10)\n        std::cout << \"达标\\n\";\n    else\n        std::cout << \"继续\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int n = 10;\n    if (n >= 10)\n        std::cout << \"达标\\n\";\n    else\n        std::cout << \"继续\\n\";\n    return 0;\n}\n",'达标\n'],
 ['库存0输出补货，否则有货，用0验证。',"#include <iostream>\n\nint main() {\n    int stock = 0;\n    if (stock == 0)\n        std::cout << \"补货\\n\";\n    else\n        std::cout << \"有货\\n\";\n    return 0;\n}\n",'补货\n']),
 lesson('for与循环不变量','正确设置累计初值和结束条件。','for',[
 '重复五天的页数可以使用循环，不需要复制五次语句。for分别写初值、继续条件、每轮更新，执行顺序是初始化、判断、循环体、更新，再回到判断。',
 '示例让i从1取到5，每次加入total。total放在循环外从0开始，表示还没有处理任何数；处理完第i轮，它应保存从1到i的和。',
 '把初值移到循环内部会每轮清零，把<=写成<会少算最后一项。先手算前两轮的i和total，能同时检查状态更新与范围。',
 '循环条件必须朝结束方向变化。不要用无限打印验证错误；先列出实际会取到的数，确认轮数合理，再运行短小输入。'
 ],"#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 5; ++i)\n        total += i;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'15\n',[['for','按条件重复执行。'],['++i','把计数器加1。'],['+=','在已有总量上累计。']],['total应该放哪初始化？',['循环外','每轮末尾','只能声明为文字'],0,'初值表示还没有处理任何项。'],'先手算两轮，再检查最后一轮。',
 ['累计1到4。',"#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 3; ++i)\n        total += i;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 4; ++i)\n        total += i;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'10\n'],
 ['修复每轮清零的问题。',"#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 3; ++i) {\n        total = 0;\n        total += i;\n    }\n    std::cout << total << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 3; ++i) {\n        total += i;\n    }\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'6\n'],
 ['累计2、4、6、8，输出20。',"#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 2; i <= 8; i += 2)\n        total += i;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'20\n'])
 ]],
 ['文本与顺序容器',[
 lesson('string保存完整文本','使用标准字符串，检查长度和拼接。','std::string',[
 'std::string负责管理一段字符序列，比手动维护字符数组和末尾零更适合入门。变量title保存内容，双引号里是初始文字，不需要自己计算分配几个字节。',
 '加号可以拼接字符串，但两个原始字符串字面量不能随意用加号相加。示例先保存std::string变量，再把新的后缀接上，得到独立结果。',
 'size返回存储的字符单元数量，在本课常见UTF-8环境里不等于中文汉字数量。用ASCII例子检查长度，中文示例用来显示，不误教一个汉字永远只占一格。',
 '读取下标前检查范围，空字符串没有第0项。本课关注完整文本和拼接，搜索和输入解析留到后面的流课，避免在一节里混入过多接口。'
 ],"#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"C++\";\n    title += \" course\";\n    std::cout << title << \"\\n\";\n    return 0;\n}\n",'C++ course\n',[['std::string','管理文字内容的标准类型。'],['+=','在原字符串后追加。'],['size()','返回字符单元数。']],['UTF-8的size一定等于汉字个数吗？',['是','不是','取决于变量名'],1,'编码单元与人眼字符不同。'],'显示内容、存储长度与编码分开看。',
 ['追加 learning。',"#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"C++\";\n    title += \" test\";\n    std::cout << title << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"C++\";\n    title += \" learning\";\n    std::cout << title << \"\\n\";\n    return 0;\n}\n",'C++ learning\n'],
 ['第二个字符在下标1。',"#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"ABC\";\n    std::cout << title.at(0) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"ABC\";\n    std::cout << title.at(1) << \"\\n\";\n    return 0;\n}\n",'B\n'],
 ['把 Hello 和带前导空格的「 sky」拼成一句话，第一行显示拼接结果，第二行显示它的长度。',"#include <iostream>\n#include <string>\n\nint main() {\n    std::string text = \"Hello\";\n    text += \" sky\";\n    std::cout << text << \"\\n\" << text.size() << \"\\n\";\n    return 0;\n}\n",'Hello sky\n9\n']),
 lesson('vector的长度与安全访问','管理一组数据，区分size与有效下标。','std::vector',[
 'vector是一组可增长的连续元素。std::vector<int>说明保存整数，初始列表写入几个元素，size就是几个；最后一个有效下标为size减1。',
 '示例追加一个时长，再通过范围for逐项累计。循环直接取得元素，不必先手写下标；访问指定位置时at会检查边界，越界抛异常而不是给你一个可靠数值。',
 'reserve增加预留容量，不增加实际元素个数；resize才改变长度。不要因为容量够大就访问尚不存在的下标，也不要把capacity当作处理项数。',
 'vector增长可能重新分配内存，使旧引用或迭代器失效。先完成需要的追加，再取得要用的引用；本课练习不通过越界读取或悬空引用制造偶然结果。'
 ],"#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> minutes{10, 20};\n    minutes.push_back(5);\n    int total = 0;\n    for (int n : minutes)\n        total += n;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'35\n',[['std::vector<int>','可增长的整数容器。'],['push_back','在末尾追加一个元素。'],['size()','当前实际元素数。']],['reserve(10)后能直接读取第9项吗？',['能','不能，未必有10个元素','只要int就能'],1,'容量不等于长度。'],'先确认size，再访问位置。',
 ['追加15后求和。',"#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values{10, 20};\n    int total = 0;\n    for (int n : values)\n        total += n;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values{10, 20};\n    values.push_back(15);\n    int total = 0;\n    for (int n : values)\n        total += n;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'45\n'],
 ['取最后一项，避免at越界。',"#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values{4, 8};\n    std::cout << values.at(2) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values{4, 8};\n    std::cout << values.at(1) << \"\\n\";\n    return 0;\n}\n",'8\n'],
 ['容器放2、4、6，遍历只累计大于2的项。',"#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values{2, 4, 6};\n    int total = 0;\n    for (int n : values)\n        if (n > 2)\n            total += n;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'10\n'])
 ]],
 ['函数与引用',[
 lesson('函数的输入与返回','通过参数复用计算，不把打印当作返回。','return',[
 '函数把有名字的处理过程封装起来。参数说明输入，返回类型说明交回什么；定义函数不会自动执行函数体，调用时才把实际值交给它。',
 '示例的doubleMinutes接收整数并返回两倍。调用者拿到结果后再输出，计算和展示分开，后面换成页面或文件也能复用计算规则。',
 '普通int参数按值传递，内部改变形参不会自动改调用者变量。要明确更新原对象时再使用引用参数，不能把函数里恰好同名的变量当作同一个对象。',
 'return结束当前函数调用。需要返回值的路径都要给出符合类型的结果；测试时使用不同输入，防止实现只返回固定的示例答案。'
 ],"#include <iostream>\n\nint doubleMinutes(int n) {\n    return n * 2;\n}\n\nint main() {\n    std::cout << doubleMinutes(12) << \"\\n\";\n    return 0;\n}\n",'24\n',[['参数','接收本次输入。'],['return','交回结果并结束调用。'],['int','输入与返回的类型约定。']],['只在函数内cout结果，调用者就拿到返回值了吗？',['是','不是','只有正数是'],1,'显示与返回是不同操作。'],'让函数返回结果，外层负责展示。',
 ['把计算改成三倍。',"#include <iostream>\n\nint triple(int n) {\n    return n * 2;\n}\n\nint main() {\n    std::cout << triple(4) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint triple(int n) {\n    return n * 3;\n}\n\nint main() {\n    std::cout << triple(4) << \"\\n\";\n    return 0;\n}\n",'12\n'],
 ['返回输入值之和，不返回固定0。',"#include <iostream>\n\nint add(int a, int b) {\n    return 0;\n}\n\nint main() {\n    std::cout << add(3, 5) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    std::cout << add(3, 5) << \"\\n\";\n    return 0;\n}\n",'8\n'],
 ['写remaining，目标减已学，用50、20验证30。',"#include <iostream>\n\nint remaining(int target, int done) {\n    return target - done;\n}\n\nint main() {\n    std::cout << remaining(50, 20) << \"\\n\";\n    return 0;\n}\n",'30\n']),
 lesson('引用参数修改谁','区分副本与别名，明确是否允许改输入。','&',[
 'int n收到一个副本，int& n则是原整数的另一个名字。两者都能在函数体内写n加1，但影响的对象不同，接口必须把这个差别说清。',
 '示例用引用参数把原计数从2改到3。这里的&在声明里表示引用，不能与表达式里取地址的用途混为一谈；引用需要绑定到有效对象。',
 '只读的大容器通常用const引用，既表达不通过该参数修改，也避免复制整个容器。const约束当前访问路径，不保证其他别名永远不改变对象。',
 '不要返回局部变量的引用供函数退出后使用。引用不拥有对象，也不会延长所有对象的生命；本课只引用调用者仍在作用域内的变量。'
 ],"#include <iostream>\n\nvoid increment(int& n) {\n    ++n;\n}\n\nint main() {\n    int count = 2;\n    increment(count);\n    std::cout << count << \"\\n\";\n    return 0;\n}\n",'3\n',[['int&','引用已有整数。'],['const引用','不经此参数修改内容。'],['生命周期','被引用对象必须仍有效。']],['想增加调用者的整数，参数可写成？',['int& n','int n且无返回','只写字符串'],0,'引用明确作用于原对象。'],'先说清是否允许修改原输入。',
 ['让 increment 调用结束后，原计数从 5 变成 6。',"#include <iostream>\n\nvoid increment(int n) {\n    ++n;\n}\n\nint main() {\n    int count = 5;\n    increment(count);\n    std::cout << count << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nvoid increment(int& n) {\n    ++n;\n}\n\nint main() {\n    int count = 5;\n    increment(count);\n    std::cout << count << \"\\n\";\n    return 0;\n}\n",'6\n'],
 ['只读求和，不能把每项清零。',"#include <iostream>\n#include <vector>\n\nint total(const std::vector<int>& values) {\n    int sum = 0;\n    for (int n : values)\n        sum = 0;\n    return sum;\n}\n\nint main() {\n    std::vector<int> values{2, 3};\n    std::cout << total(values) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n\nint total(const std::vector<int>& values) {\n    int sum = 0;\n    for (int n : values)\n        sum += n;\n    return sum;\n}\n\nint main() {\n    std::vector<int> values{2, 3};\n    std::cout << total(values) << \"\\n\";\n    return 0;\n}\n",'5\n'],
 ['写addMinutes引用参数，让10增加15。',"#include <iostream>\n\nvoid addMinutes(int& minutes, int extra) {\n    minutes += extra;\n}\n\nint main() {\n    int minutes = 10;\n    addMinutes(minutes, 15);\n    std::cout << minutes << \"\\n\";\n    return 0;\n}\n",'25\n'])
 ]],
 ['对象与约束',[
 lesson('结构体让记录有名字','把相关字段组织起来，用结构而非位置表达含义。','struct',[
 '一节课有标题、时长和完成状态，把它们放进结构体，比平行维护三个数组更容易保持对应。字段名直接说明数据含义，不必记住第三个数字到底代表什么。',
 '示例用Session创建记录，再通过点运算符读取字段。聚合初始化的顺序要与声明对应，后续重排字段时应同时检查初始化位置，不能只看编译是否成功。',
 '结构体赋值通常复制字段值。若字段内部是vector或string，标准类型各自负责值语义；如果里面是裸指针，复制指针不会自动复制所指对象。',
 '先用一条完成和一条未完成记录测试，再把结构体放进容器。数据组织只解决记录归类，计算规则仍需要明确写在函数或循环中。'
 ],"#include <iostream>\n#include <string>\n\nstruct Session {\n    std::string title;\n    int minutes;\n    bool done;\n};\n\nint main() {\n    Session item{\"阅读\", 20, true};\n    std::cout << item.title << \":\" << item.minutes << \"\\n\";\n    return 0;\n}\n",'阅读:20\n',[['struct','定义带字段的记录。'],['.','访问对象字段。'],['bool','保存真假状态。']],['结构体的作用是？',['把相关字段组织为一条记录','自动连接数据库','省略所有函数'],0,'字段共同描述同一对象。'],'让字段名解释数据。',
 ['输出记录的时长，不是目标值。',"#include <iostream>\n\nstruct Session {\n    int minutes;\n    int target;\n};\n\nint main() {\n    Session item{15, 30};\n    std::cout << item.target << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nstruct Session {\n    int minutes;\n    int target;\n};\n\nint main() {\n    Session item{15, 30};\n    std::cout << item.minutes << \"\\n\";\n    return 0;\n}\n",'15\n'],
 ['复制记录后只修改草稿，保留原值。',"#include <iostream>\n\nstruct Session {\n    int minutes;\n};\n\nint main() {\n    Session original{10};\n    Session& draft = original;\n    draft.minutes = 30;\n    std::cout << original.minutes << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nstruct Session {\n    int minutes;\n};\n\nint main() {\n    Session original{10};\n    Session draft = original;\n    draft.minutes = 30;\n    std::cout << original.minutes << \"\\n\";\n    return 0;\n}\n",'10\n'],
 ['创建12与18分钟两条记录并求和。',"#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n};\n\nint main() {\n    std::vector<Session> items{{12}, {18}};\n    int total = 0;\n    for (const auto& item : items)\n        total += item.minutes;\n    std::cout << total << \"\\n\";\n    return 0;\n}\n",'30\n']),
 lesson('构造函数与有效初值','在创建对象时建立约定。','class',[
 '对象不应先处于明显无效状态，再指望所有调用者记得修补。构造函数在创建时接收初始信息，成员初始化列表直接初始化字段，让对象一开始就有可解释的状态。',
 '示例的Timer把输入时长保存到minutes，再提供只读方法取出。类的private字段不供外部任意写入，public方法定义允许的操作，这叫封装。',
 '构造函数与类同名，没有普通返回类型。const成员函数承诺不通过这个对象访问路径修改普通成员，适合读取状态，不等于所有被引用资源都被深度冻结。',
 '本课用简单非负时长，后面异常课再练拒绝非法输入。不要为了展示构造语法把校验、继承、模板同时堆进一节，先理解创建与读取的责任。'
 ],"#include <iostream>\n\nclass Timer {\n    int minutes;\n\n  public:\n    explicit Timer(int n) : minutes(n) {\n    }\n    int read() const {\n        return minutes;\n    }\n};\n\nint main() {\n    Timer timer(20);\n    std::cout << timer.read() << \"\\n\";\n    return 0;\n}\n",'20\n',[['class','定义有封装边界的类型。'],['初始化列表','在构造时初始化字段。'],['const方法','不经此对象修改普通成员。']],['构造函数什么时候调用？',['创建对象时','只在输出时','程序关闭后'],0,'它建立对象初始状态。'],'对象创建完成时应满足约定。',
 ['构造时保存实际输入。',"#include <iostream>\n\nclass Timer {\n    int minutes;\n\n  public:\n    explicit Timer(int n) : minutes(0) {\n    }\n    int read() const {\n        return minutes;\n    }\n};\n\nint main() {\n    Timer timer(25);\n    std::cout << timer.read() << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nclass Timer {\n    int minutes;\n\n  public:\n    explicit Timer(int n) : minutes(n) {\n    }\n    int read() const {\n        return minutes;\n    }\n};\n\nint main() {\n    Timer timer(25);\n    std::cout << timer.read() << \"\\n\";\n    return 0;\n}\n",'25\n'],
 ['读取方法返回字段，不能写死10。',"#include <iostream>\n\nclass Timer {\n    int minutes;\n\n  public:\n    explicit Timer(int n) : minutes(n) {\n    }\n    int read() const {\n        return 10;\n    }\n};\n\nint main() {\n    Timer timer(30);\n    std::cout << timer.read() << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nclass Timer {\n    int minutes;\n\n  public:\n    explicit Timer(int n) : minutes(n) {\n    }\n    int read() const {\n        return minutes;\n    }\n};\n\nint main() {\n    Timer timer(30);\n    std::cout << timer.read() << \"\\n\";\n    return 0;\n}\n",'30\n'],
 ['设计Goal构造函数保存目标40，remaining接收15后返回25。',"#include <iostream>\n\nclass Goal {\n    int target;\n\n  public:\n    explicit Goal(int n) : target(n) {\n    }\n    int remaining(int done) const {\n        return target - done;\n    }\n};\n\nint main() {\n    Goal goal(40);\n    std::cout << goal.remaining(15) << \"\\n\";\n    return 0;\n}\n",'25\n'])
 ]],
 ['容器与算法',[
 lesson('map按键查找，不误插入缺失记录','使用find判断键存在性。','find',[
 'map把键与值关联起来，适合用科目名寻找累计时长。它按比较器组织键，不是插入顺序清单；当要按创建时间展示时，应另外明确排序规则。',
 'operator[]遇到缺失键会插入默认值。只是想问“有没有这门课”时，使用find并与end比较，避免一次查询悄悄改变容器内容。',
 '示例的A确实存在且时长为0，不能靠值是否大于0判断存在。find返回的位置与end的区别，才是存在性证据；没有找到时不能直接解引用。',
 '先测试存在的0、存在的正数和缺失键，再观察size是否变化。数据查询是否应该写入，要由接口明确表达，不能依赖一个看起来像读操作的写法。'
 ],"#include <iostream>\n#include <string>\n#include <map>\n\nint main() {\n    std::map<std::string, int> records{{\"A\", 0}};\n    auto it = records.find(\"A\");\n    std::cout << (it != records.end() ? \"存在\" : \"缺失\") << \"\\n\";\n    return 0;\n}\n",'存在\n',[['find','寻找键，不自动插入。'],['end','没有命中时的哨兵位置。'],['it->second','匹配项的值。']],['map[key]读取缺失键会怎样？',['可能插入默认值','永远只读','自动删除键'],0,'方括号访问可能改变map。'],'先检查位置，再读取值。',
 ['0分钟也属于已有记录。',"#include <iostream>\n#include <string>\n#include <map>\n\nint main() {\n    std::map<std::string, int> m{{\"A\", 0}};\n    auto it = m.find(\"A\");\n    std::cout << (it != m.end() && it->second > 0 ? \"存在\" : \"缺失\")\n              << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <string>\n#include <map>\n\nint main() {\n    std::map<std::string, int> m{{\"A\", 0}};\n    auto it = m.find(\"A\");\n    std::cout << (it != m.end() ? \"存在\" : \"缺失\") << \"\\n\";\n    return 0;\n}\n",'存在\n'],
 ['只查找B，不增加映射项。',"#include <iostream>\n#include <string>\n#include <map>\n\nint main() {\n    std::map<std::string, int> m{{\"A\", 5}};\n    m[\"B\"];\n    auto it = m.find(\"B\");\n    (void)it;\n    std::cout << m.size() << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <string>\n#include <map>\n\nint main() {\n    std::map<std::string, int> m{{\"A\", 5}};\n    auto it = m.find(\"B\");\n    (void)it;\n    std::cout << m.size() << \"\\n\";\n    return 0;\n}\n",'1\n'],
 ['建立 A 对应 10、B 对应 20 的表。用 find 查询 B，有记录就输出它的值，否则显示未记录。',"#include <iostream>\n#include <string>\n#include <map>\n\nint main() {\n    std::map<std::string, int> m{{\"A\", 10}, {\"B\", 20}};\n    auto it = m.find(\"B\");\n    if (it == m.end())\n        std::cout << \"未记录\\n\";\n    else\n        std::cout << it->second << \"\\n\";\n    return 0;\n}\n",'20\n']),
 lesson('排序与严格比较规则','使用标准算法并保持合法的比较关系。','std::sort',[
 'std::sort在给定范围内重新排列元素，本身会修改容器顺序。想保留原清单时先复制容器，再排序，别把结果与原始数据混在同一个变量里。',
 'begin与end描述左闭右开的范围，end不是最后一个可读取元素。示例将整数升序排列，再顺序输出；空范围也合法，不需要额外伪造元素。',
 '自定义比较器应表达严格的先后关系，不能用<=代替<。相等项不应该互相都被判定为在对方前面，否则算法需要的比较约定被破坏。',
 '本课先按整数升序，后面lambda课再按记录字段排序。不要在比较器里随意更新外部状态，也不要根据会变化的随机值决定顺序。'
 ],"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> values{3, 1, 2};\n    std::sort(values.begin(), values.end());\n    for (int n : values)\n        std::cout << n << \"\\n\";\n    return 0;\n}\n",'1\n2\n3\n',[['std::sort','原地排序指定范围。'],['begin/end','左闭右开的迭代范围。'],['严格比较','相等时不互相排在前面。']],['sort会保留原容器顺序不变吗？',['不会，它原地重排','永远不改','只改第一个'],0,'需要独立结果时先复制。'],'确认是否允许修改输入顺序。',
 ['先排序再输出。',"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 2, 4};\n    for (int n : v)\n        std::cout << n << \"\\n\";\n    std::sort(v.begin(), v.end());\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 2, 4};\n    std::sort(v.begin(), v.end());\n    for (int n : v)\n        std::cout << n << \"\\n\";\n    return 0;\n}\n",'2\n4\n5\n'],
 ['需要升序，修正比较方向。',"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{2, 1, 3};\n    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n    for (int n : v)\n        std::cout << n << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{2, 1, 3};\n    std::sort(v.begin(), v.end(), [](int a, int b) { return a < b; });\n    for (int n : v)\n        std::cout << n << \"\\n\";\n    return 0;\n}\n",'1\n2\n3\n'],
 ['复制8、3、5后排序，输出原首项8和排序后首项3。',"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> original{8, 3, 5};\n    auto sorted = original;\n    std::sort(sorted.begin(), sorted.end());\n    std::cout << original.front() << \"\\n\" << sorted.front() << \"\\n\";\n    return 0;\n}\n",'8\n3\n']),
 lesson('lambda把小规则放在使用处','明确参数、返回与捕获方式。','count_if',[
 'lambda是可以就近定义的匿名函数。方括号写捕获，圆括号写参数，花括号写函数体；示例不需要外部数据，所以使用空捕获列表。',
 '把成绩是否达标写成小规则，再交给count_if，可以把“怎样遍历”交给算法，把“哪些算达标”保留为清楚的表达式。返回true的元素被计入。',
 '需要外部门槛时可以按值捕获，保留创建时的值；按引用捕获则访问外部对象，必须保证使用期间对象仍然有效。空捕获不能直接读取任意局部变量。',
 '短规则适合lambda，复杂业务应提成有名字的函数。不要把大量状态修改塞进算法回调，否则遍历与副作用难以核对，初学者也更难解释结果。'
 ],"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> scores{40, 60, 90};\n    auto count = std::count_if(scores.begin(), scores.end(),\n                               [](int n) { return n >= 60; });\n    std::cout << count << \"\\n\";\n    return 0;\n}\n",'2\n',[['[]','本例不捕获外部局部变量。'],['count_if','累计满足规则的元素数。'],['return','把判断结果交回算法。']],['回调里只输出判断、不返回布尔值可以吗？',['不可以，算法需要判断结果','一定可以','只在数字时可以'],0,'显示内容不能代替函数返回。'],'小规则必须有清楚的输入输出。',
 ['满60也计入。',"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{60, 90};\n    std::cout << std::count_if(v.begin(), v.end(), [](int n) {\n        return n > 60;\n    }) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{60, 90};\n    std::cout << std::count_if(v.begin(), v.end(), [](int n) {\n        return n >= 60;\n    }) << \"\\n\";\n    return 0;\n}\n",'2\n'],
 ['筛出偶数而非奇数。',"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 4};\n    std::cout << std::count_if(v.begin(), v.end(), [](int n) {\n        return n % 2 == 1;\n    }) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 4};\n    std::cout << std::count_if(v.begin(), v.end(), [](int n) {\n        return n % 2 == 0;\n    }) << \"\\n\";\n    return 0;\n}\n",'2\n'],
 ['按值捕获门槛20，统计10、20、30中达标项。',"#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    int limit = 20;\n    std::vector<int> v{10, 20, 30};\n    std::cout << std::count_if(v.begin(), v.end(), [limit](int n) {\n        return n >= limit;\n    }) << \"\\n\";\n    return 0;\n}\n",'2\n'])
 ]],
 ['生命周期与资源',[
 lesson('作用域与析构：资源跟着对象走','观察离开作用域时的自动清理。','~Guard',[
 '局部对象在正常离开其作用域时会被销毁，析构函数负责对象拥有资源的清理。这是RAII的基础：取得资源后立刻交给有明确生命周期的对象管理。',
 '示例Guard创建时显示开始，内层块结束时显示清理，然后外层继续。不要把对象销毁误当成整个程序结束；作用域边界才决定这个局部对象何时离开。',
 '真实程序的文件流、容器与智能指针已经采用这类管理方式，通常不需要为了每个资源手写清理类。演示类只用于看清时间顺序。',
 '析构清理不能保证应对所有异常终止情形，也不应在析构里随意抛异常。本课限定正常作用域退出，后续学习异常路径时继续分析栈展开。'
 ],"#include <iostream>\n\nstruct Guard {\n    Guard() {\n        std::cout << \"开始\\n\";\n    }\n    ~Guard() {\n        std::cout << \"清理\\n\";\n    }\n};\n\nint main() {\n    {\n        Guard guard;\n        std::cout << \"工作\\n\";\n    }\n    std::cout << \"之后\\n\";\n    return 0;\n}\n",'开始\n工作\n清理\n之后\n',[['作用域','对象的可用与销毁边界。'],['~Guard','析构函数。'],['RAII','把资源所有权交给对象生命周期。']],['内层局部对象正常何时析构？',['离开该作用域时','只能关机时','每次读字段时'],0,'这里的对象是块内自动存储期的局部变量。走出它所在的那对花括号时，它的寿命结束并调用析构函数。即使外层函数还在继续，内层对象也已销毁。'],'先画作用域，再预测清理顺序。',
 ['先清理内层对象，再显示完成。',"#include <iostream>\n\nstruct Guard {\n    ~Guard() {\n        std::cout << \"清理\\n\";\n    }\n};\n\nint main() {\n    Guard guard;\n    std::cout << \"完成\\n\";\n    return 0;\n}\n","#include <iostream>\n\nstruct Guard {\n    ~Guard() {\n        std::cout << \"清理\\n\";\n    }\n};\n\nint main() {\n    {\n        Guard guard;\n    }\n    std::cout << \"完成\\n\";\n    return 0;\n}\n",'清理\n完成\n'],
 ['析构输出释放，不是创建。',"#include <iostream>\n\nstruct Guard {\n    ~Guard() {\n        std::cout << \"创建\\n\";\n    }\n};\n\nint main() {\n    {\n        Guard guard;\n    }\n    return 0;\n}\n","#include <iostream>\n\nstruct Guard {\n    ~Guard() {\n        std::cout << \"释放\\n\";\n    }\n};\n\nint main() {\n    {\n        Guard guard;\n    }\n    return 0;\n}\n",'释放\n'],
 ['内层Guard退出显示关闭，之后显示结束。',"#include <iostream>\n\nstruct Guard {\n    ~Guard() {\n        std::cout << \"关闭\\n\";\n    }\n};\n\nint main() {\n    {\n        Guard guard;\n        std::cout << \"处理\\n\";\n    }\n    std::cout << \"结束\\n\";\n    return 0;\n}\n",'处理\n关闭\n结束\n']),
 lesson('unique_ptr表达唯一所有权','自动释放资源，正确理解移动后的原指针。','std::make_unique',[
 '需要动态创建对象时，unique_ptr表示只有一个拥有者负责销毁。make_unique创建并交回所有权，离开作用域时自动清理，减少忘记delete和重复释放的风险。',
 '示例创建一个整数，借用解引用读取值。智能指针仍可能为空，访问前必须保证有效；它不意味着所有指针操作都自动安全。',
 'unique_ptr不能普通复制，否则两个拥有者会争同一份资源。std::move允许转移所有权，原unique_ptr随后为空，不能继续直接解引用原变量。',
 'move不是保证复制一份数据，也不是让旧引用永远有效。优先使用局部值和标准容器，确实需要独立动态生命周期时再引入所有权指针。'
 ],"#include <iostream>\n#include <memory>\n\nint main() {\n    auto value = std::make_unique<int>(20);\n    std::cout << *value << \"\\n\";\n    return 0;\n}\n",'20\n',[['std::make_unique','创建唯一拥有的动态对象。'],['*value','读取所指内容，要求指针有效。'],['std::move','允许转移所有权。']],['unique_ptr转移后，原变量可以无条件解引用吗？',['不可以','可以','只有整数可以'],0,'转移后原unique_ptr为空。'],'每个资源都要能指出当前拥有者。',
 ['创建值30。',"#include <iostream>\n#include <memory>\n\nint main() {\n    auto value = std::make_unique<int>(10);\n    std::cout << *value << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <memory>\n\nint main() {\n    auto value = std::make_unique<int>(30);\n    std::cout << *value << \"\\n\";\n    return 0;\n}\n",'30\n'],
 ['转移使用move，不复制拥有者。',"#include <iostream>\n#include <memory>\n\nint main() {\n    auto source = std::make_unique<int>(7);\n    auto target = source;\n    std::cout << *target << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto source = std::make_unique<int>(7);\n    auto target = std::move(source);\n    std::cout << *target << \"\\n\";\n    return 0;\n}\n",'7\n'],
 ['用 make_unique 创建整数 9，将所有权转给 target。先输出它指向的值，再另起一行输出旧指针是否为空（1 或 0）。',"#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto source = std::make_unique<int>(9);\n    auto target = std::move(source);\n    std::cout << *target << \"\\n\" << (source == nullptr) << \"\\n\";\n    return 0;\n}\n",'9\n1\n'])
 ]],
 ['复用与失败处理',[
 lesson('模板函数保留类型关系','为同类操作复用算法，不假设所有类型有相同能力。','template',[
 '求两个数中较大者，int和double的比较过程相似。函数模板用类型参数表达这份共同逻辑，编译器根据调用的实际类型生成合适代码。',
 '示例选择较大值，T把两个参数和返回值联系起来。这个简单版本要求两个实参推断为同一种T，混合int与double时不会自动解决所有类型关系。',
 '模板内部的操作必须对实参类型有意义。写了大于比较，就要求类型支持相应比较；报错较长时先看哪一个操作不满足，不把模板当作跳过类型检查的工具。',
 '本课返回值而非局部引用，避免生命周期问题。能用普通函数讲清楚时不必强加模板，只有确实需要跨类型复用关系时再抽象。'
 ],"#include <iostream>\n\ntemplate <class T> T larger(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << larger(3, 7) << \"\\n\" << larger(2.5, 1.5) << \"\\n\";\n    return 0;\n}\n",'7\n2.5\n',[['template','声明类型参数。'],['T','在一次调用中关联参数与结果。'],['比较操作','实际类型必须支持该操作。']],['模板等于不用类型检查吗？',['不等于','等于','只对数字等于'],0,'每个实例化仍需满足操作约束。'],'模板表达关系，不代替合法性检查。',
 ['应选大者。',"#include <iostream>\n\ntemplate <class T> T larger(T a, T b) {\n    return a < b ? a : b;\n}\n\nint main() {\n    std::cout << larger(4, 9) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\ntemplate <class T> T larger(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << larger(4, 9) << \"\\n\";\n    return 0;\n}\n",'9\n'],
 ['返回实际参数，不写死默认值。',"#include <iostream>\n\ntemplate <class T> T identity(T value) {\n    return T{};\n}\n\nint main() {\n    std::cout << identity(6) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\ntemplate <class T> T identity(T value) {\n    return value;\n}\n\nint main() {\n    std::cout << identity(6) << \"\\n\";\n    return 0;\n}\n",'6\n'],
 ['写同类型参数的函数模板 sum。分别输出 2 与 5、1.5 与 2.0 的和，每行一个结果。',"#include <iostream>\n\ntemplate <class T> T sum(T a, T b) {\n    return a + b;\n}\n\nint main() {\n    std::cout << sum(2, 5) << \"\\n\" << sum(1.5, 2.0) << \"\\n\";\n    return 0;\n}\n",'7\n3.5\n']),
 lesson('异常与错误范围','只捕获能够处理的失败，保留有效输入路径。','catch',[
 '有些函数不能返回有效结果时会抛异常。throw停止当前正常路径，寻找匹配的catch；不能把后面的成功输出当作仍然一定会执行。',
 '示例对负时长抛invalid_argument，调用方捕获并显示原因。正常正数仍走返回路径，不把所有输入都视为失败，也不默默把负值改成0。',
 'catch使用const引用接住标准异常，避免不必要复制。捕获范围尽量贴近能够补救或反馈的位置；随意捕获所有异常后装作成功，会隐藏真实编程错误。',
 '异常路径仍会销毁已经构造完成的局部对象，RAII因此有助于资源安全。不要把异常用作每次循环的普通分支，先根据业务决定可预期失败怎样表达。'
 ],"#include <iostream>\n#include <stdexcept>\n\nint validate(int n) {\n    if (n < 0)\n        throw std::invalid_argument(\"时长无效\");\n    return n;\n}\n\nint main() {\n    try {\n        std::cout << validate(-1) << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << e.what() << \"\\n\";\n    }\n    return 0;\n}\n",'时长无效\n',[['throw','报告无法正常完成。'],['catch','处理匹配的失败。'],['invalid_argument','参数不符合约定。']],['捕获异常后直接报告成功合适吗？',['不合适','总是合适','只要不崩溃就合适'],0,'失败不能伪装成有效结果。'],'分别测试正常与失败路径。',
 ['负时长应抛错。',"#include <iostream>\n#include <stdexcept>\n\nint validate(int n) {\n    if (n > 0)\n        throw std::invalid_argument(\"无效\");\n    return n;\n}\n\nint main() {\n    try {\n        std::cout << validate(-5) << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << e.what() << \"\\n\";\n    }\n    return 0;\n}\n","#include <iostream>\n#include <stdexcept>\n\nint validate(int n) {\n    if (n < 0)\n        throw std::invalid_argument(\"无效\");\n    return n;\n}\n\nint main() {\n    try {\n        std::cout << validate(-5) << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << e.what() << \"\\n\";\n    }\n    return 0;\n}\n",'无效\n'],
 ['合法0不应抛错。',"#include <iostream>\n#include <stdexcept>\n\nint validate(int n) {\n    if (n <= 0)\n        throw std::invalid_argument(\"无效\");\n    return n;\n}\n\nint main() {\n    try {\n        std::cout << validate(0) << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << e.what() << \"\\n\";\n    }\n    return 0;\n}\n","#include <iostream>\n#include <stdexcept>\n\nint validate(int n) {\n    if (n < 0)\n        throw std::invalid_argument(\"无效\");\n    return n;\n}\n\nint main() {\n    try {\n        std::cout << validate(0) << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << e.what() << \"\\n\";\n    }\n    return 0;\n}\n",'0\n'],
 ['要求数量为正，传0捕获并显示必须为正。',"#include <iostream>\n#include <stdexcept>\n\nint positive(int n) {\n    if (n <= 0)\n        throw std::invalid_argument(\"必须为正\");\n    return n;\n}\n\nint main() {\n    try {\n        std::cout << positive(0) << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << e.what() << \"\\n\";\n    }\n    return 0;\n}\n",'必须为正\n'])
 ]],
 ['解析与综合实践',[
 lesson('字符串流：读取成功再使用','从演示文字中提取数据，检查解析状态。','std::istringstream',[
 'istringstream把一段已有文字当作输入流，适合在没有外部文件的练习中测试解析。示例把两个整数从文字里取出来，再计算总时长。',
 '提取运算符会尝试读取目标类型，失败会设置流状态。把读取放在if条件中，只有完整读取成功才使用变量；不能看见变量还保留某个值就假设输入有效。',
 '空格分隔适合本课简单数据，不代表完整CSV解析。名字中含空格、引号、转义或多行时，需要更明确的格式规则，不能无条件不断用提取运算符猜字段。',
 '准备正常两数、缺一项和非法文字三种输入。用户输入来自标准输入时也要遵循检查读取状态的规则，本课用内存流让案例可重现。'
 ],"#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream input(\"12 18\");\n    int a = 0, b = 0;\n    if (input >> a >> b)\n        std::cout << a + b << \"\\n\";\n    else\n        std::cout << \"格式错误\\n\";\n    return 0;\n}\n",'30\n',[['std::istringstream','从文字读取数据的流。'],['>>','按目标类型提取。'],['流状态','判断读取是否完整成功。']],['读取失败后应立刻使用结果吗？',['不应，先反馈失败','应，默认0永远合理','取决于输出颜色'],0,'缺失与真实0不能混淆。'],'解析成功与业务有效分两步检查。',
 ['读取两个数后相加。',"#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream input(\"8 9\");\n    int a = 0, b = 0;\n    if (input >> a)\n        std::cout << a + b << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream input(\"8 9\");\n    int a = 0, b = 0;\n    if (input >> a >> b)\n        std::cout << a + b << \"\\n\";\n    return 0;\n}\n",'17\n'],
 ['非法数据应给出格式错误。',"#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream input(\"bad\");\n    int n = 0;\n    input >> n;\n    std::cout << n << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream input(\"bad\");\n    int n = 0;\n    if (input >> n)\n        std::cout << n << \"\\n\";\n    else\n        std::cout << \"格式错误\\n\";\n    return 0;\n}\n",'格式错误\n'],
 ['解析文字5 7，成功输出乘积35，否则报格式错误。',"#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream input(\"5 7\");\n    int a = 0, b = 0;\n    if (input >> a >> b)\n        std::cout << a * b << \"\\n\";\n    else\n        std::cout << \"格式错误\\n\";\n    return 0;\n}\n",'35\n']),
 lesson('虚函数与多态边界','通过基类引用调用正确实现，避免对象切片。','virtual',[
 '多种学习任务都有计算分数的方法，但规则不同。基类声明virtual，派生类override实现，通过基类引用调用时才能根据实际对象选择具体版本。',
 '示例把Quiz作为Task引用，最终得到Quiz的20分。若按值复制到Task，派生部分会被切掉，不能再依赖原来的动态类型；这是对象切片。',
 '作为多态基类使用时通常提供virtual析构函数，特别是可能通过基类指针销毁派生对象时。override让编译器核对确实覆盖了目标，减少签名拼错。',
 '继承表达可替代的行为关系，不是所有代码复用都要建父子类。简单记录优先值类型与组合，本课用于理解确实需要动态分派的场景。'
 ],"#include <iostream>\n\nstruct Task {\n    virtual ~Task() = default;\n    virtual int score() const {\n        return 0;\n    }\n};\nstruct Quiz : Task {\n    int score() const override {\n        return 20;\n    }\n};\n\nint main() {\n    Quiz quiz;\n    const Task& task = quiz;\n    std::cout << task.score() << \"\\n\";\n    return 0;\n}\n",'20\n',[['virtual','启用动态分派。'],['override','核对覆盖关系。'],['基类引用','保留对实际派生对象的访问。']],['Task t=quiz会保留全部派生对象行为吗？',['不一定，会发生切片','永远保留','会变成字符串'],0,'按值复制基类会丢掉派生部分。'],'动态行为需要正确的类型与生命周期。',
 ['通过引用避免切片。',"#include <iostream>\n\nstruct Task {\n    virtual ~Task() = default;\n    virtual int score() const {\n        return 0;\n    }\n};\nstruct Quiz : Task {\n    int score() const override {\n        return 20;\n    }\n};\n\nint main() {\n    Quiz quiz;\n    Task task = quiz;\n    std::cout << task.score() << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nstruct Task {\n    virtual ~Task() = default;\n    virtual int score() const {\n        return 0;\n    }\n};\nstruct Quiz : Task {\n    int score() const override {\n        return 20;\n    }\n};\n\nint main() {\n    Quiz quiz;\n    const Task& task = quiz;\n    std::cout << task.score() << \"\\n\";\n    return 0;\n}\n",'20\n'],
 ['派生实现应返回30。',"#include <iostream>\n\nstruct Task {\n    virtual ~Task() = default;\n    virtual int score() const {\n        return 0;\n    }\n};\nstruct Quiz : Task {\n    int score() const override {\n        return 3;\n    }\n};\n\nint main() {\n    Quiz quiz;\n    const Task& task = quiz;\n    std::cout << task.score() << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n\nstruct Task {\n    virtual ~Task() = default;\n    virtual int score() const {\n        return 0;\n    }\n};\nstruct Quiz : Task {\n    int score() const override {\n        return 30;\n    }\n};\n\nint main() {\n    Quiz quiz;\n    const Task& task = quiz;\n    std::cout << task.score() << \"\\n\";\n    return 0;\n}\n",'30\n'],
 ['定义Task与Reading，后者通过虚函数返回15，经基类引用输出。',"#include <iostream>\n\nstruct Task {\n    virtual ~Task() = default;\n    virtual int score() const = 0;\n};\nstruct Reading : Task {\n    int score() const override {\n        return 15;\n    }\n};\n\nint main() {\n    Reading reading;\n    const Task& task = reading;\n    std::cout << task.score() << \"\\n\";\n    return 0;\n}\n",'15\n']),
 lesson('综合：只统计真实完成的时间','组合结构体、容器、函数与边界检查。','return',[
 '把前面的记录、容器和规则合成一个小工具：只统计已完成且时长为正的记录。完成状态与时长是两个独立条件，计划中的40分钟不能算成已经学习。',
 '函数接收const引用，不修改原清单，内部total从0开始。每项先判断done与minutes，再决定是否累加，最后返回结果，外层只负责展示。',
 '示例含25已完成、40未完成、负5已完成，结果只有25。负时长在真实输入边界应拒绝，这里明确演示统计函数采用忽略非法项的教学规则。',
 '先测空清单，再测全未完成和混合记录。独立题换数据，要求自己组织完整程序；只有运行成功且结果符合规则，才算完成这一步。'
 ],"#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n    bool done;\n};\nint total(const std::vector<Session>& items) {\n    int sum = 0;\n    for (const auto& item : items)\n        if (item.done && item.minutes > 0)\n            sum += item.minutes;\n    return sum;\n}\n\nint main() {\n    std::cout << total({{25, true}, {40, false}, {-5, true}}) << \"\\n\";\n    return 0;\n}\n",'25\n',[['const引用','读取清单而不修改。'],['&&','同时满足完成与有效时长。'],['return','交回真实统计结果。']],['未完成的计划时长应计入吗？',['不应','应该','只看是否整数'],0,'计划不等于已经完成。'],'把数据、规则和展示分开验证。',
 ['排除未完成项。',"#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n    bool done;\n};\nint total(const std::vector<Session>& items) {\n    int sum = 0;\n    for (const auto& item : items)\n        sum += item.minutes;\n    return sum;\n}\n\nint main() {\n    std::cout << total({{10, true}, {20, false}}) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n    bool done;\n};\nint total(const std::vector<Session>& items) {\n    int sum = 0;\n    for (const auto& item : items)\n        if (item.done && item.minutes > 0)\n            sum += item.minutes;\n    return sum;\n}\n\nint main() {\n    std::cout << total({{10, true}, {20, false}}) << \"\\n\";\n    return 0;\n}\n",'10\n'],
 ['空清单总量应为0。',"#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n    bool done;\n};\nint total(const std::vector<Session>& items) {\n    int sum = 10;\n    for (const auto& item : items)\n        if (item.done && item.minutes > 0)\n            sum += item.minutes;\n    return sum;\n}\n\nint main() {\n    std::cout << total({}) << \"\\n\";\n    return 0;\n}\n","#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n    bool done;\n};\nint total(const std::vector<Session>& items) {\n    int sum = 0;\n    for (const auto& item : items)\n        if (item.done && item.minutes > 0)\n            sum += item.minutes;\n    return sum;\n}\n\nint main() {\n    std::cout << total({}) << \"\\n\";\n    return 0;\n}\n",'0\n'],
 ['独立统计已完成12、已完成18、未完成50、已完成负2，输出30。',"#include <iostream>\n#include <vector>\n\nstruct Session {\n    int minutes;\n    bool done;\n};\nint total(const std::vector<Session>& items) {\n    int sum = 0;\n    for (const auto& item : items)\n        if (item.done && item.minutes > 0)\n            sum += item.minutes;\n    return sum;\n}\n\nint main() {\n    std::cout << total({{12, true}, {18, true}, {50, false}, {-2, true}})\n              << \"\\n\";\n    return 0;\n}\n",'30\n'])
 ]]
]];
