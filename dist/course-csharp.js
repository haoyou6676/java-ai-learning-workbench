// Original C# foundations; syntax is compatible with the verified Mono runner.
const lesson=(title,objective,keyword,paragraphs,example,output,tokens,quiz,tip,practice,check,write)=>{
 const offset=title.length%3;
 return {title,objective,keyword,paragraphs,example,expectedOutput:output,tokens,quiz:[quiz[0],quiz[1].map((_,i)=>quiz[1][(i+offset)%3]),(quiz[2]-offset+3)%3,quiz[3]],tip,practice,check,write,duration:'约 20–35 分钟'};
};
export const csharpDefinition=['csharp','C#','从控制台输入出发，学会用对象、集合、LINQ 和异步方法处理数据，完成一份带错误报告的学习时长统计器。','Main.cs','本地可安装.NET SDK，执行 dotnet new console，将示例保存到项目的Program.cs，再执行 dotnet run。网页使用Mono6.12验证本课语言基础，不代表已运行Unity或最新.NET框架。',[{title:'Microsoft Learn · C#官方学习文档',url:'https://learn.microsoft.com/en-us/dotnet/csharp/'}],[
 ['程序、变量与选择',[
 lesson('从 Main 开始，打印第一行文字','写出完整C#入口，区分代码与输出。','Console.WriteLine',[
 '先让程序显示一句问候。Main是本课完整控制台程序的入口，public class Program组织代码，using System让我们可以直接使用Console等标准类型。',
 'Console.WriteLine把括号中的内容写到输出并换行。双引号包住文字，分号结束语句；编译器检查程序结构，运行时才真正执行输出。',
 'C#也有省略入口外壳的现代写法，本课先保留显式Main。示例在Main开头设置Console.OutputEncoding为无字节标记的UTF-8，让在线环境也能正确显示中文；自己写完整程序时保留这一行。',
 '先只改引号内的问候，再增加第二次输出。编译失败时先看具体诊断，不把页面提示或旧结果当成刚运行的程序输出。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine("你好，星空");
    }
}
`,'你好，星空\n',[['Main','可执行程序入口。'],['Console.WriteLine','输出并换行。'],['using System','引入标准命名空间。']],['要改变问候内容先改哪里？',['引号内文字','Main拼写','class关键字'],0,'保留外壳，先改变数据。'],'按从上到下的顺序预测输出。',
 ['显示开始学习。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine("你好");
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine("开始学习");
    }
}
`,'开始学习\n'],
 ['补齐分号。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine("继续")
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine("继续");
    }
}
`,'继续\n'],
 ['分两行显示今天与学一点。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine("今天");
        Console.WriteLine("学一点");
    }
}
`,'今天\n学一点\n']),
 lesson('怎样让除法保留小数','在运算前选择合适类型，不把var当任意类型。','double',[
 'int表示整数，double表示近似实数，变量声明建立类型约定。var让编译器根据初值推断类型，不表示变量之后可以随意变成另一种类型。',
 '两个整数相除得到整数结果。示例在除法之前把total转换为double，才保留2.5；先算整数商再转double，只会得到2，无法补回小数。',
 '赋值保存当前计算结果，不会建立动态公式。改变输入后应重新计算派生值；需要精确金额时常用decimal并配合明确的舍入规则，不把double当作所有数值任务的答案。',
 '测试使用5与2这类不能整除的输入，再加0与正数。除数为0属于另一个边界，程序应在业务允许范围内明确处理，不能靠换类型掩盖无效输入。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int total = 5, days = 2;
        double average = (double)total / days;
        Console.WriteLine(average.ToString(
            System.Globalization.CultureInfo.InvariantCulture));
    }
}
`,'2.5\n',[['double','近似实数类型。'],['(double)','显式数值转换。'],['var','静态类型推断，不是任意动态类型。']],['var n=3后能直接n="three"吗？',['不能，n仍是int','可以，var允许任意类型','可以，编译器会自动把n改成string'],0,'推断后的类型仍是int。'],'先确定运算类型，再计算。',
 ['保留7除2的小数。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int n = 7, count = 2;
        double avg = n / count;
        Console.WriteLine(avg.ToString(
            System.Globalization.CultureInfo.InvariantCulture));
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int n = 7, count = 2;
        double avg = (double)n / count;
        Console.WriteLine(avg.ToString(
            System.Globalization.CultureInfo.InvariantCulture));
    }
}
`,'3.5\n'],
 ['在除法前转换。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int n = 9, count = 2;
        double value = (double)(n / count);
        Console.WriteLine(value.ToString(
            System.Globalization.CultureInfo.InvariantCulture));
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int n = 9, count = 2;
        double value = (double)n / count;
        Console.WriteLine(value.ToString(
            System.Globalization.CultureInfo.InvariantCulture));
    }
}
`,'4.5\n'],
 ['用浮点计算3分钟分成2次，每次1.5。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int minutes = 3, sessions = 2;
        double part = (double)minutes / sessions;
        Console.WriteLine(part.ToString(
            System.Globalization.CultureInfo.InvariantCulture));
    }
}
`,'1.5\n']),
 lesson('用 if 和 else 判断是否通过','验证等号边界与组合条件。','if',[
 'if根据布尔条件选择分支，else处理条件不成立。满60分通过应使用>=，刚好60属于通过一侧；这个业务事实要先确定，再写符号。',
 '&&要求两边都成立，||允许任意一边成立。复杂条件先分组写人话，再用括号表达，避免“已完成且科目是A或B”误选全部B记录。',
 '==比较，=赋值。条件中需要bool，不能把任意整数直接当真假；清楚的变量名有助于把表达式读成问题，而不是只猜最终输出。',
 '测试低于、等于、高于三组数据，并加入组合条件中只满足一边的反例。一次正常运行只能说明那组输入，不能证明所有边界正确。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int score = 60;
        if (score >= 60)
            Console.WriteLine("通过");
        else
            Console.WriteLine("继续");
    }
}
`,'通过\n',[['if','按条件执行。'],['>=','包含相等边界。'],['&&','两个条件都成立。']],['满10次也达标，用哪个比较？',['>10','>=10','<10'],1,'满10包含10。'],'先确定等于时属于哪边。',
 ['45分显示继续。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int score = 80;
        if (score >= 60)
            Console.WriteLine("通过");
        else
            Console.WriteLine("继续");
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int score = 45;
        if (score >= 60)
            Console.WriteLine("通过");
        else
            Console.WriteLine("继续");
    }
}
`,'继续\n'],
 ['完成且时长达到20才通过。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        bool done = false;
        int n = 25;
        if (done || n >= 20)
            Console.WriteLine("通过");
        else
            Console.WriteLine("继续");
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        bool done = false;
        int n = 25;
        if (done && n >= 20)
            Console.WriteLine("通过");
        else
            Console.WriteLine("继续");
    }
}
`,'继续\n'],
 ['库存0补货，正数有货，用0验证。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int stock = 0;
        if (stock == 0)
            Console.WriteLine("补货");
        else
            Console.WriteLine("有货");
    }
}
`,'补货\n'])
 ]],
 ['重复与文本',[
 lesson('用 foreach 累加数组里的数字','让计数和逐项处理各有清楚职责。','foreach',[
 '数组里有多次学习时长，foreach直接把每一项交给循环体。它取得元素值，不自动把值当位置；需要索引时可以选择for并明确下标范围。',
 '示例先在循环外把total设为0，再逐项增加。空数组自然得到0；若每轮都清零，就只剩最后一项，不是整个列表的和。',
 'Length是元素数量，不是最后一个下标。手写下标循环应使用小于Length，避免多读一项；foreach减少手工边界代码，但并不代替业务筛选。',
 '循环遍历期间不要随意改变所遍历集合的结构。想筛选后修改时，先构造新结果或采用明确方案，本课先把只读遍历与累计讲清。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 10, 20, 5 };
        int total = 0;
        foreach (int n in values)
            total += n;
        Console.WriteLine(total);
    }
}
`,'35\n',[['foreach','依次取得每个元素。'],['Length','数组元素数。'],['+=','在总量上累计。']],['total每轮重设0会怎样？',['通常只保留最后一轮贡献','正常得到总和','自动排序'],0,'累计状态应跨轮保留。'],'先写空集合的结果，再写每轮变化。',
 ['只加大于10的项。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 5, 15, 20 };
        int total = 0;
        foreach (int n in values)
            total += n;
        Console.WriteLine(total);
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 5, 15, 20 };
        int total = 0;
        foreach (int n in values)
            if (n > 10)
                total += n;
        Console.WriteLine(total);
    }
}
`,'35\n'],
 ['修复每轮清零。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 2, 3, 4 };
        int total = 0;
        foreach (int n in values)
        {
            total = 0;
            total += n;
        }
        Console.WriteLine(total);
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 2, 3, 4 };
        int total = 0;
        foreach (int n in values)
        {
            total += n;
        }
        Console.WriteLine(total);
    }
}
`,'9\n'],
 ['遍历2、4、6累计后输出12。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 2, 4, 6 };
        int total = 0;
        foreach (int n in values)
            total += n;
        Console.WriteLine(total);
    }
}
`,'12\n']),
 lesson('去掉字符串两端的空白','理解字符串不可变与编码长度。','string',[
 'string保存文字，拼接返回新的字符串内容，不会把原字符串对象原地改写。变量可以重新指向新结果，不能把重新赋值误认为旧字符串内部被修改。',
 '示例先保存标题再添加后缀。方法如Trim返回处理后的值，若不接住返回值，原变量内容通常仍保持原样；这与某些集合方法会原地修改不同。',
 'Length统计UTF-16代码单元，不始终等于人眼字符数。常见中文与复杂表情的情况不完全一样，本课用ASCII检查数量，文字显示与编码细节分开理解。',
 '空字符串与null不同。调用实例方法前要明确是否可能为null；处理外部文字还要考虑前后空格是否有业务意义，不要无条件把所有空白都删掉。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        string title = " C# ";
        string clean = title.Trim();
        Console.WriteLine("[" + clean + "]");
    }
}
`,'[C#]\n',[['string','不可变文字内容。'],['Trim','返回去掉首尾空白的新值。'],['Length','UTF-16代码单元数。']],['调用title.Trim但不接返回值，title一定改变吗？',['不改变','一定改变','只改中文'],0,'字符串处理通常返回新值。'],'确认方法是返回新值还是修改原对象。',
 ['接住Trim结果。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        string title = " sky ";
        title.Trim();
        Console.WriteLine("[" + title + "]");
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        string title = " sky ";
        title = title.Trim();
        Console.WriteLine("[" + title + "]");
    }
}
`,'[sky]\n'],
 ['需要大写输出。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        string title = "code";
        Console.WriteLine(title.ToLowerInvariant());
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        string title = "code";
        Console.WriteLine(title.ToUpperInvariant());
    }
}
`,'CODE\n'],
 ['把 Learn、一个空格和 C# 拼在一起，第一行输出拼好的文字，第二行输出它的 Length。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        string title = "Learn" + " C#";
        Console.WriteLine(title);
        Console.WriteLine(title.Length);
    }
}
`,'Learn C#\n8\n'])
 ]],
 ['方法与输入边界',[
 lesson('方法返回结果','用参数组织可复用计算。','return',[
 '方法签名说明输入和输出，static方法可以直接从本课Main调用。定义只描述计算过程，调用时才把实参交给形参并执行方法体。',
 '示例DoubleMinutes返回两倍，外层负责WriteLine。打印与返回不同，后续若想把结果继续相加，必须让方法交回真实数值。',
 '普通int参数按值传递。方法内修改参数不会自动修改调用者变量；需要返回新值时写明返回类型，比默默改变共享状态更容易测试。',
 '每条有效返回路径都要符合签名。用两组输入和零值核对，不要把示例答案硬编码进方法；逻辑应随着输入按同一规则变化。'
 ],`using System;

public class Program
{
    static int DoubleMinutes(int n)
    {
        return n * 2;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(DoubleMinutes(12));
    }
}
`,'24\n',[['static','本课不需要创建Program对象。'],['参数','本次调用的输入。'],['return','交回结果并结束方法。']],['Console.WriteLine等于返回数值吗？',['不是','是','只对int是'],0,'显示不代替方法返回。'],'计算和展示分开。',
 ['改成三倍。',`using System;

public class Program
{
    static int Triple(int n)
    {
        return n * 2;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Triple(4));
    }
}
`,`using System;

public class Program
{
    static int Triple(int n)
    {
        return n * 3;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Triple(4));
    }
}
`,'12\n'],
 ['返回参数之和。',`using System;

public class Program
{
    static int Add(int a, int b)
    {
        return 0;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Add(3, 5));
    }
}
`,`using System;

public class Program
{
    static int Add(int a, int b)
    {
        return a + b;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Add(3, 5));
    }
}
`,'8\n'],
 ['写Remaining计算50减已学15，输出35。',`using System;

public class Program
{
    static int Remaining(int target, int done)
    {
        return target - done;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Remaining(50, 15));
    }
}
`,'35\n']),
 lesson('分清数字 0 和无效输入','在外部数据边界检查转换结果。','TryParse',[
 '网页、文件和控制台输入通常最初是文字。int.TryParse尝试解析，返回bool表示成功与否，out参数接收结果；合法的"0"与非法文字都可能伴随数值0，要看成功标记。',
 '示例解析bad，失败就显示格式错误并return，不再把0加入后续计算。失败反馈应明确，不因为程序没有崩溃就把输入视为有效。',
 '解析成功只保证符合整数语法与范围，不保证满足业务。负数可以是合法整数，但学习时长通常不允许为负，仍需要第二层规则判断。',
 '测试正常正数、合法0、负数、空文字与非数字。不要到处catch后统一返回0，TryParse正适合这种可预期的输入失败。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int value;
        if (!int.TryParse("bad", out value))
        {
            Console.WriteLine("格式错误");
            return;
        }
        Console.WriteLine(value);
    }
}
`,'格式错误\n',[['TryParse','尝试解析并返回成功标记。'],['out','接收方法写回的结果。'],['bool','区分成功与失败。']],['解析结果为0就能判断失败吗？',['不能，要看bool','能','只看文字长度'],0,'0本身也是合法输入。'],'先看解析成功，再检查业务范围。',
 ['合法0应正常输出。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int value;
        if (!int.TryParse("0", out value) || value == 0)
        {
            Console.WriteLine("错误");
            return;
        }
        Console.WriteLine(value);
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int value;
        if (!int.TryParse("0", out value))
        {
            Console.WriteLine("错误");
            return;
        }
        Console.WriteLine(value);
    }
}
`,'0\n'],
 ['非法文字不能当作0。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int value;
        int.TryParse("wrong", out value);
        Console.WriteLine(value);
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int value;
        if (int.TryParse("wrong", out value))
            Console.WriteLine(value);
        else
            Console.WriteLine("无效");
    }
}
`,'无效\n'],
 ['解析12，成功后输出24，否则报格式错误。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int value;
        if (int.TryParse("12", out value))
            Console.WriteLine(value * 2);
        else
            Console.WriteLine("格式错误");
    }
}
`,'24\n'])
 ]],
 ['对象与封装',[
 lesson('两个变量为什么会改到同一个对象','分清两个名字是否共享同一个对象。','class',[
 'class定义对象结构，new创建实例。Lesson包含标题和时长，相关信息放在一起，比用多个位置不明确的数组更清楚。',
 '类实例赋给另一个变量，通常复制的是引用，两个名字仍指向同一对象。示例通过draft修改Minutes，original也读到30，这不是自动生成了独立草稿。',
 '需要独立副本时显式创建新实例并复制合适字段。字段里若还有列表等引用，仍要继续考虑复制层次，不能认为创建了外层对象就全部独立。',
 '对象引用也可能为null。先确认来源，再访问字段；本课先用明确创建的对象，后面的可空课集中处理缺失，避免空检查散落且含义不清。'
 ],`using System;
class Lesson
{
    public string Title;
    public int Minutes;
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Lesson original = new Lesson { Title = "阅读", Minutes = 10 };
        Lesson draft = original;
        draft.Minutes = 30;
        Console.WriteLine(original.Minutes);
    }
}
`,'30\n',[['class','引用类型定义。'],['new','创建新实例。'],['引用赋值','两个名字可能仍共享对象。']],['draft=original会自动深复制类对象吗？',['不会','会','只对int字段会'],0,'赋值通常复制引用。'],'先画两个名字指向哪个对象。',
 ['创建独立草稿，保留原时长10。',`using System;
class Lesson
{
    public int Minutes;
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Lesson original = new Lesson { Minutes = 10 };
        Lesson draft = original;
        draft.Minutes = 30;
        Console.WriteLine(original.Minutes);
    }
}
`,`using System;
class Lesson
{
    public int Minutes;
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Lesson original = new Lesson { Minutes = 10 };
        Lesson draft = new Lesson { Minutes = original.Minutes };
        draft.Minutes = 30;
        Console.WriteLine(original.Minutes);
    }
}
`,'10\n'],
 ['读取本条记录的标题。',`using System;
class Lesson
{
    public string Title;
    public int Minutes;
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Lesson item = new Lesson { Title = "课程", Minutes = 20 };
        Console.WriteLine(item.Minutes);
    }
}
`,`using System;
class Lesson
{
    public string Title;
    public int Minutes;
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Lesson item = new Lesson { Title = "课程", Minutes = 20 };
        Console.WriteLine(item.Title);
    }
}
`,'课程\n'],
 ['创建12与18分钟两个对象并求和30。',`using System;
class Lesson
{
    public int Minutes;
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Lesson a = new Lesson { Minutes = 12 };
        Lesson b = new Lesson { Minutes = 18 };
        Console.WriteLine(a.Minutes + b.Minutes);
    }
}
`,'30\n']),
 lesson('用属性保护计时器的分钟数','通过受控接口维护非负计数。','class',[
 '公开字段允许外部任意写入，可能破坏对象约定。属性把读取与写入接口表达得更清楚，可以限制setter，让修改统一经过有规则的方法。',
 '示例Timer构造时保存初值，Minutes外部只读，Add负责增加。private set限制普通外部赋值，但不等于对象永远不变，它自己的方法仍可更新。',
 '构造函数与类同名，没有返回类型。创建成功后对象应处于有效状态；无效参数可以拒绝，不能让每个调用者都自己猜对象目前是否可用。',
 '封装不是为每个字段机械生成很多无意义方法，而是围绕真正需要维护的约定设计入口。本课约定增加量非负，先检查再修改，失败不应只改到一半。'
 ],`using System;
class Timer
{
    public int Minutes { get; private set; }
    public Timer(int n)
    {
        if (n < 0)
            throw new ArgumentException("无效");
        Minutes = n;
    }
    public void Add(int n)
    {
        if (n < 0)
            throw new ArgumentException("无效");
        Minutes += n;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Timer timer = new Timer(10);
        timer.Add(5);
        Console.WriteLine(timer.Minutes);
    }
}
`,'15\n',[['属性','控制字段的读取与写入接口。'],['private set','外部不能直接赋值。'],['构造函数','创建时建立有效初值。']],['private set表示对象内部也不能修改吗？',['不是','是','取决于命名空间'],0,'对象方法仍可以通过私有setter更新。'],'校验在修改之前完成。',
 ['Add应累计而非覆盖。',`using System;
class Timer
{
    public int Minutes { get; private set; }
    public Timer(int n)
    {
        Minutes = n;
    }
    public void Add(int n)
    {
        Minutes = n;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Timer t = new Timer(10);
        t.Add(5);
        Console.WriteLine(t.Minutes);
    }
}
`,`using System;
class Timer
{
    public int Minutes { get; private set; }
    public Timer(int n)
    {
        Minutes = n;
    }
    public void Add(int n)
    {
        Minutes += n;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Timer t = new Timer(10);
        t.Add(5);
        Console.WriteLine(t.Minutes);
    }
}
`,'15\n'],
 ['构造应保存输入值。',`using System;
class Timer
{
    public int Minutes { get; private set; }
    public Timer(int n)
    {
        Minutes = 0;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Timer t = new Timer(25);
        Console.WriteLine(t.Minutes);
    }
}
`,`using System;
class Timer
{
    public int Minutes { get; private set; }
    public Timer(int n)
    {
        Minutes = n;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Timer t = new Timer(25);
        Console.WriteLine(t.Minutes);
    }
}
`,'25\n'],
 ['定义Goal只读Target与Remaining，目标50已学20输出30。',`using System;
class Goal
{
    public int Target { get; private set; }
    public Goal(int n)
    {
        Target = n;
    }
    public int Remaining(int done)
    {
        return Target - done;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Goal goal = new Goal(50);
        Console.WriteLine(goal.Remaining(20));
    }
}
`,'30\n'])
 ]],
 ['集合与泛型',[
 lesson('给列表追加元素，再复制列表','正确追加、访问和复制元素容器。','List',[
 'List<int>是可增长的整数集合，Add追加一项，Count表示实际元素数。Count与内部容量不是一件事，最后一个有效下标仍是Count减1。',
 '示例追加5后遍历求和。List变量赋给另一个变量仍共享同一个列表；若想独立修改容器，可用new List<int>(original)复制元素。',
 '复制列表只复制元素，元素如果是类对象，内部对象仍可能共享。需要独立编辑记录时，还要明确复制对象层次，不把新列表当作自动深复制。',
 '测试空集合和单项，再测试追加后长度。遍历时改变集合结构可能触发异常，筛选或删除需要选择清楚的流程，不能边foreach边随意Remove。'
 ],`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        List<int> values = new List<int> { 10, 20 };
        values.Add(5);
        int total = 0;
        foreach (int n in values)
            total += n;
        Console.WriteLine(total);
    }
}
`,'35\n',[['List<int>','可增长的整数列表。'],['Add','追加一项。'],['Count','当前实际元素数。']],['Item是类时，new List<Item>(original)会深复制每个对象吗？',['不会，复制的是元素引用','会，每个对象都独立','只要列表名字不同就会'],0,'容器复制不等于元素对象深复制。'],'容器和元素的共享分两层判断。',
 ['追加15后求和。',`using System;
using System.Collections.Generic;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        List<int> values = new List<int> { 10, 20 };
        Console.WriteLine(values.Sum());
    }
}
`,`using System;
using System.Collections.Generic;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        List<int> values = new List<int> { 10, 20 };
        values.Add(15);
        Console.WriteLine(values.Sum());
    }
}
`,'45\n'],
 ['保留原列表首项。',`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        List<int> original = new List<int> { 1, 2 };
        List<int> draft = original;
        draft[0] = 9;
        Console.WriteLine(original[0]);
    }
}
`,`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        List<int> original = new List<int> { 1, 2 };
        List<int> draft = new List<int>(original);
        draft[0] = 9;
        Console.WriteLine(original[0]);
    }
}
`,'1\n'],
 ['创建含 2、4 的整数列表，追加 6。第一行打印 Count，第二行打印总和。',`using System;
using System.Collections.Generic;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        List<int> values = new List<int> { 2, 4 };
        values.Add(6);
        Console.WriteLine(values.Count);
        Console.WriteLine(values.Sum());
    }
}
`,'3\n12\n']),
 lesson('查字典时分清零值与缺失','通过TryGetValue保留存在性信息。','TryGetValue',[
 'Dictionary按键查值，不应依赖遍历顺序表达排名。直接索引不存在的键会抛异常，想处理“还没有记录”时，TryGetValue更明确。',
 'TryGetValue返回bool说明键是否存在，out接收对应值。存在且值为0与不存在两种情况，不能只靠拿到的整数判断，示例把它们分开显示。',
 '同键赋值会更新原记录，Add重复键则可能失败。先决定业务是更新还是拒绝重复，再选择操作，不把所有字典写入当成无条件追加。',
 '测试真实0、正数、缺失键和重复写入。键比较还可能涉及大小写规则，真实姓名或账号应明确比较器，而不是期待字典自动理解同义写法。'
 ],`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Dictionary<string, int> values =
            new Dictionary<string, int> { { "A", 0 } };
        int n;
        Console.WriteLine(values.TryGetValue("A", out n) ? "存在" : "缺失");
        Console.WriteLine(values.TryGetValue("B", out n) ? "存在" : "缺失");
    }
}
`,'存在\n缺失\n',[['Dictionary','按键关联值。'],['TryGetValue','返回存在性并取值。'],['out','接收找到的值。']],['取到0就代表键不存在吗？',['不代表','代表','只对整数代表'],0,'合法0与缺失通过bool区分。'],'存在性与值的大小分开判断。',
 ['0也显示存在。',`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        var values = new Dictionary<string, int> { { "A", 0 } };
        int n;
        Console.WriteLine(values.TryGetValue("A", out n) && n > 0 ? "存在"
                                                                  : "缺失");
    }
}
`,`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        var values = new Dictionary<string, int> { { "A", 0 } };
        int n;
        Console.WriteLine(values.TryGetValue("A", out n) ? "存在" : "缺失");
    }
}
`,'存在\n'],
 ['缺失B应显示未记录。',`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        var values = new Dictionary<string, int> { { "A", 5 } };
        int n = values["B"];
        Console.WriteLine(n);
    }
}
`,`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        var values = new Dictionary<string, int> { { "A", 5 } };
        int n;
        if (values.TryGetValue("B", out n))
            Console.WriteLine(n);
        else
            Console.WriteLine("未记录");
    }
}
`,'未记录\n'],
 ['查B得到20；缺失时输出0，但明确依据TryGetValue。',`using System;
using System.Collections.Generic;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        var values = new Dictionary<string, int> { { "B", 20 } };
        int n;
        Console.WriteLine(values.TryGetValue("B", out n) ? n : 0);
    }
}
`,'20\n']),
 lesson('用泛型方法接收不同类型的值','用T关联输入输出，避免把数据都塞进object。','<T>',[
 '相同的装箱过程可以处理数字和文字。泛型参数T表示某个待确定类型，把输入T与输出T关联，调用者不必每次从object猜回原类型。',
 '示例Identity原样返回输入，编译器按调用推断具体T。泛型不是把所有数据转成同一种运行时类型，也不保证任意T都拥有Length等成员。',
 '函数内部只应使用约束允许的操作，需要特定能力时再加合适约束。不能为了让错误消失就到处强制转换，类型关系应有真实逻辑依据。',
 '简单固定数值函数不必强加泛型。先确定哪一层有值得保留的关系，再选择抽象；用数字和文字各调用一次，核对内容与类型都按预期传递。'
 ],`using System;

public class Program
{
    static T Identity<T>(T value)
    {
        return value;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Identity(5));
        Console.WriteLine(Identity("星图"));
    }
}
`,'5\n星图\n',[['<T>','方法的类型参数。'],['T','输入输出共享的类型约定。'],['类型推断','由调用实参确定具体类型。']],['泛型T可以无条件调用Length吗？',['不可以，须有合适约束','可以','只看方法名'],0,'T未必有该成员。'],'保留关系，避免无依据断言。',
 ['返回输入而非默认值。',`using System;

public class Program
{
    static T Identity<T>(T value)
    {
        return default(T);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Identity(8));
    }
}
`,`using System;

public class Program
{
    static T Identity<T>(T value)
    {
        return value;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Identity(8));
    }
}
`,'8\n'],
 ['Box应放入一项。',`using System;
using System.Collections.Generic;

public class Program
{
    static List<T> Box<T>(T value)
    {
        return new List<T>();
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Box(6).Count);
    }
}
`,`using System;
using System.Collections.Generic;

public class Program
{
    static List<T> Box<T>(T value)
    {
        return new List<T> { value };
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Box(6).Count);
    }
}
`,'1\n'],
 ['写Box<T>返回单元素列表，保存星图并输出首项。',`using System;
using System.Collections.Generic;

public class Program
{
    static List<T> Box<T>(T value)
    {
        return new List<T> { value };
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Box("星图")[0]);
    }
}
`,'星图\n'])
 ]],
 ['查询与可空数据',[
 lesson('用 LINQ 筛选和转换成绩','分清Where保留项、Select生成新值。','Where',[
 'LINQ让集合查询读成一串处理步骤。Where按条件保留原元素，Select把每项映射成新值；二者职责不同，不能因为结果都是序列就混用。',
 '示例保留至少60的分数，再逐项输出。lambda的箭头左边是当前元素，右边是表达式；Where需要布尔判断，Select则可以生成数字或文字。',
 '不少LINQ查询延迟到枚举时执行，创建查询不等于已经得到固定快照。需要立即固定结果时可以ToList，但复制列表也不自动深复制对象。',
 '先用三项手算，再检查空结果。复杂查询拆成有名字的中间步骤，确认哪一步过滤、哪一步变形、哪一步开始真正遍历，避免一行写完却说不清。'
 ],`using System;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] scores = { 40, 60, 90 };
        foreach (int n in scores.Where(n => n >= 60))
            Console.WriteLine(n);
    }
}
`,'60\n90\n',[['Where','按条件筛选。'],['Select','按规则生成新值。'],['=>','lambda表达式。']],['Where主要做什么？',['保留满足条件的原元素','自动排序','把所有值变成文字'],0,'Where 对每个原元素问一次条件是否为真，真就留下原元素，假就跳过。若要把留下的人变成姓名字符串，还需要投影操作 Select。换题时看输出改变的是成员还是元素的形状。'],'先标出每一步是在筛选还是变形。',
 ['满60也保留。',`using System;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 60, 90 };
        Console.WriteLine(values.Where(n => n > 60).Count());
    }
}
`,`using System;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 60, 90 };
        Console.WriteLine(values.Where(n => n >= 60).Count());
    }
}
`,'2\n'],
 ['只统计正数。',`using System;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { -5, 10, 20 };
        Console.WriteLine(values.Where(n => n < 0).Sum());
    }
}
`,`using System;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { -5, 10, 20 };
        Console.WriteLine(values.Where(n => n > 0).Sum());
    }
}
`,'30\n'],
 ['筛选2、5、8中至少5的项，再Select翻倍输出10、16。',`using System;
using System.Linq;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int[] values = { 2, 5, 8 };
        foreach (int n in values.Where(n => n >= 5).Select(n => n * 2))
            Console.WriteLine(n);
    }
}
`,'10\n16\n']),
 lesson('可空值与默认值','保留合法0，明确缺失的含义。','??',[
 'int?允许整数或缺失值null，适合“成绩还未录入”这种状态。真实0与缺失不是同一事实，统计与提示时应分别处理。',
 '??仅在左边是null时取备用值，0仍保留。示例把缺失时长显示20，同时把真实0显示0；不要用大于0判断来代替是否缺失。',
 '读取Value之前应检查HasValue，或使用明确的模式判断。null宽泛地传播到各层会增加含混，应在边界决定是拒绝、保留缺失，还是采用约定默认值。',
 '引用也可能为null，但本课的网页编译环境不依赖最新可空引用分析配置。静态分析与运行时检查职责不同，不能认为一个类型标签会自动生成所有防护。'
 ],`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int? missing = null;
        int? zero = 0;
        Console.WriteLine(missing ?? 20);
        Console.WriteLine(zero ?? 20);
    }
}
`,'20\n0\n',[['int?','可为空的整数。'],['null','明确表示缺失。'],['??','缺失时使用备用值。']],['int? value=0，value ?? 20的结果是什么？',['0','20','异常'],0,'0不是null。'],'默认值不能覆盖有效的零。',
 ['保留合法0。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int? value = 0;
        Console.WriteLine(value > 0 ? value.Value : 20);
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int? value = 0;
        Console.WriteLine(value ?? 20);
    }
}
`,'0\n'],
 ['缺失时显示10，不能直接取Value。',`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int? value = null;
        Console.WriteLine(value.Value);
    }
}
`,`using System;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        int? value = null;
        Console.WriteLine(value ?? 10);
    }
}
`,'10\n'],
 ['把 null 和 5 分别交给 int? 变量，用 ?? 为缺失值补 15，分两行打印结果。',`using System;
class Program
{
    static void Main()
    {
        int? first = null;
        int? second = 5;
        Console.WriteLine(first ?? 15);
        Console.WriteLine(second ?? 15);
    }
}
`,'15\n5\n'])
 ]],
 ['接口与失败处理',[
 lesson('用接口统一不同的计分方法','按共同能力调用对象，不在外部猜类型。','interface',[
 '多个任务都能给出分数，可以用接口表达共同能力。接口说明必须提供什么行为，具体类实现规则，调用者通过接口使用它而无需知道全部内部字段。',
 '示例Quiz实现IScored，变量按接口类型保存对象并调用Score。真实调用进入具体实现，接口本身不会自动替你生成算法。',
 '接口与继承不是为每个类都必须添加的装饰。只有确实存在替换或共享契约需要时再引入；简单数据对象不必为了形式建立许多空接口。',
 '测试至少两个实现，观察调用者代码是否不变而规则不同。能编译只说明签名符合，业务结果是否合理仍要用具体案例核对。'
 ],`using System;
interface IScored
{
    int Score();
}
class Quiz : IScored
{
    public int Score()
    {
        return 20;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        IScored task = new Quiz();
        Console.WriteLine(task.Score());
    }
}
`,'20\n',[['interface','共同能力约定。'],['实现类','提供实际行为。'],['接口变量','按共同能力访问具体对象。']],['实现接口就能自动得到正确业务算法吗？',['不能','能','只要方法同名就能'],0,'签名正确不等于逻辑正确。'],'契约表达调用者真正需要的能力。',
 ['实现返回30。',`using System;
interface IScored
{
    int Score();
}
class Quiz : IScored
{
    public int Score()
    {
        return 3;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        IScored task = new Quiz();
        Console.WriteLine(task.Score());
    }
}
`,`using System;
interface IScored
{
    int Score();
}
class Quiz : IScored
{
    public int Score()
    {
        return 30;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        IScored task = new Quiz();
        Console.WriteLine(task.Score());
    }
}
`,'30\n'],
 ['正确实现接口的方法名。',`using System;
interface IScored
{
    int Score();
}
class Quiz : IScored
{
    public int Scores()
    {
        return 15;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        IScored task = new Quiz();
        Console.WriteLine(task.Score());
    }
}
`,`using System;
interface IScored
{
    int Score();
}
class Quiz : IScored
{
    public int Score()
    {
        return 15;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        IScored task = new Quiz();
        Console.WriteLine(task.Score());
    }
}
`,'15\n'],
 ['实现Reading分数10、Practice分数20，经接口数组合计30。',`using System;
using System.Linq;
interface IScored
{
    int Score();
}
class Reading : IScored
{
    public int Score()
    {
        return 10;
    }
}
class Practice : IScored
{
    public int Score()
    {
        return 20;
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        IScored[] tasks = { new Reading(), new Practice() };
        Console.WriteLine(tasks.Sum(t => t.Score()));
    }
}
`,'30\n']),
 lesson('用异常报告无效时长','使用具体异常类型，不把失败伪装成成功。','catch',[
 'throw表达当前操作无法按约定完成，控制流会寻找匹配catch。异常后原来的成功路径不应继续假装结果有效，交互层需要解释失败原因。',
 '示例拒绝负时长并捕获ArgumentException，0仍是有效值。检查放在修改之前，避免异常发生时状态已经被部分改变。',
 '可预期的文字解析失败通常优先TryParse，异常用于适合其语义的失败。不要用catch(Exception)包住所有代码再返回0，这会把程序缺陷也混成普通输入问题。',
 '分别测试合法正数、合法0与负数。只断言没有崩溃不够，还要看错误类型、提示和是否停止后续处理，确认失败保留了足够的信息。'
 ],`using System;

public class Program
{
    static int Validate(int n)
    {
        if (n < 0)
            throw new ArgumentException("时长无效");
        return n;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        try
        {
            Console.WriteLine(Validate(-1));
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
    }
}
`,'时长无效\n',[['throw','报告无法正常完成。'],['catch','处理匹配的异常。'],['ArgumentException','参数不符合约定。']],['把所有异常吃掉返回0有哪些问题？',['掩盖失败与合法0的区别','自动更准确','总能修好程序'],0,'错误信息不应被伪造为成功值。'],'只捕获能处理的错误。',
 ['负数应拒绝。',`using System;

public class Program
{
    static int Validate(int n)
    {
        if (n > 0)
            throw new ArgumentException("无效");
        return n;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        try
        {
            Console.WriteLine(Validate(-5));
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
    }
}
`,`using System;

public class Program
{
    static int Validate(int n)
    {
        if (n < 0)
            throw new ArgumentException("无效");
        return n;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        try
        {
            Console.WriteLine(Validate(-5));
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
    }
}
`,'无效\n'],
 ['合法0不应拒绝。',`using System;

public class Program
{
    static int Validate(int n)
    {
        if (n <= 0)
            throw new ArgumentException("无效");
        return n;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        try
        {
            Console.WriteLine(Validate(0));
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
    }
}
`,`using System;

public class Program
{
    static int Validate(int n)
    {
        if (n < 0)
            throw new ArgumentException("无效");
        return n;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        try
        {
            Console.WriteLine(Validate(0));
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
    }
}
`,'0\n'],
 ['数量必须为正，传0后捕获显示必须为正。',`using System;

public class Program
{
    static int Positive(int n)
    {
        if (n <= 0)
            throw new ArgumentException("必须为正");
        return n;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        try
        {
            Console.WriteLine(Positive(0));
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
    }
}
`,'必须为正\n'])
 ]],
 ['异步与资源',[
 lesson('用 await 取得任务的结果','区分异步等待、并发与多线程。','await',[
 'Task<T>代表一个未来完成的结果，不是结果值本身。async方法可以await任务，完成后继续处理结果；打印Task对象并不能得到里面的整数。',
 '示例ReadAsync返回20，ShowAsync等待后显示。Main只在这个独立控制台边界用GetAwaiter().GetResult等待完成；界面事件或服务端代码通常继续await，不能到处阻塞。',
 'async不保证创建新线程，await也不等于并行计算。等待可以释放当前异步流程，让其他工作继续，具体执行方式取决于被等待的操作。',
 '异常与取消仍需要处理，不能启动任务后丢弃。课程使用确定性的已完成任务演示语义，不通过随机延时断言顺序，也不声称已经调用真实网络服务。'
 ],`using System;
using System.Threading.Tasks;

public class Program
{
    static Task<int> ReadAsync()
    {
        return Task.FromResult(20);
    }
    static async Task ShowAsync()
    {
        int value = await ReadAsync();
        Console.WriteLine(value);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        ShowAsync().GetAwaiter().GetResult();
    }
}
`,'20\n',[['Task<int>','未来完成的整数结果。'],['await','等待完成并取得结果。'],['async','允许在方法内使用异步等待。']],['async一定创建新线程吗？',['不一定','一定','只在数字结果时一定'],0,'异步与线程不是同一概念。'],'不要把任务对象当结果值。',
 ['输出等待得到的值，而非任务对象。',`using System;
using System.Threading.Tasks;

public class Program
{
    static Task<int> ReadAsync()
    {
        return Task.FromResult(8);
    }
    static async Task ShowAsync()
    {
        await Task.FromResult(0);
        Console.WriteLine(ReadAsync());
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        ShowAsync().GetAwaiter().GetResult();
    }
}
`,`using System;
using System.Threading.Tasks;

public class Program
{
    static Task<int> ReadAsync()
    {
        return Task.FromResult(8);
    }
    static async Task ShowAsync()
    {
        Console.WriteLine(await ReadAsync());
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        ShowAsync().GetAwaiter().GetResult();
    }
}
`,'8\n'],
 ['等待值后翻倍。',`using System;
using System.Threading.Tasks;

public class Program
{
    static async Task ShowAsync()
    {
        int value = await Task.FromResult(6);
        Console.WriteLine(value);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        ShowAsync().GetAwaiter().GetResult();
    }
}
`,`using System;
using System.Threading.Tasks;

public class Program
{
    static async Task ShowAsync()
    {
        int value = await Task.FromResult(6);
        Console.WriteLine(value * 2);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        ShowAsync().GetAwaiter().GetResult();
    }
}
`,'12\n'],
 ['异步读取5与7，await两个结果后输出和12。',`using System;
using System.Threading.Tasks;

public class Program
{
    static async Task ShowAsync()
    {
        Task<int> a = Task.FromResult(5);
        Task<int> b = Task.FromResult(7);
        int left = await a;
        int right = await b;
        Console.WriteLine(left + right);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        ShowAsync().GetAwaiter().GetResult();
    }
}
`,'12\n']),
 lesson('用 using 在离开时释放资源','让清理跟随作用域，不把GC当所有资源的管理者。','using',[
 '垃圾回收管理托管内存，不保证文件句柄等外部资源立刻关闭。实现IDisposable的对象可以在using语句退出时调用Dispose，清楚表达资源使用范围。',
 '示例Guard在Dispose时显示关闭。先输出处理，再退出using块清理，最后输出结束；这让清理时机可预测，而不是等待垃圾回收碰巧发生。',
 'using语句与顶部引入命名空间的using是两种不同用途。前者管理对象的释放范围，后者只是名字查找便利，不能看到同一个词就混成同一种机制。',
 '真实文件流通常已经实现释放协议，优先复用现成类型。不要在释放后继续依赖资源；本课用无外部文件的演示对象观察顺序，避免覆盖学生自己的材料。'
 ],`using System;
class Guard : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("关闭");
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        using (Guard guard = new Guard())
        {
            Console.WriteLine("处理");
        }
        Console.WriteLine("结束");
    }
}
`,'处理\n关闭\n结束\n',[['IDisposable','可主动释放资源的契约。'],['using语句','退出范围时执行Dispose。'],['GC','管理托管内存，不代替所有外部资源清理。']],['文件句柄只依赖GC及时释放合适吗？',['不合适，应明确释放','总是合适','只要文件小就合适'],0,'清理时机应可预测。'],'释放边界与业务操作放在一起。',
 ['先关闭再显示完成。',`using System;
class Guard : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("关闭");
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Guard guard = new Guard();
        Console.WriteLine("完成");
        guard.Dispose();
    }
}
`,`using System;
class Guard : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("关闭");
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        using (Guard guard = new Guard())
        {
        }
        Console.WriteLine("完成");
    }
}
`,'关闭\n完成\n'],
 ['Dispose应输出释放而非开始。',`using System;
class Guard : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("开始");
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        using (Guard guard = new Guard())
        {
        }
    }
}
`,`using System;
class Guard : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("释放");
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        using (Guard guard = new Guard())
        {
        }
    }
}
`,'释放\n'],
 ['在using中输出阅读，退出时输出关闭，最后完成。',`using System;
class Guard : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("关闭");
    }
}
public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        using (Guard guard = new Guard())
        {
            Console.WriteLine("阅读");
        }
        Console.WriteLine("完成");
    }
}
`,'阅读\n关闭\n完成\n'])
 ]],
 ['综合与独立验证',[
 lesson('综合：学习记录统计','组合对象、LINQ与输入规则，独立完成小工具。','return',[
 '项目目标是只统计已完成且时长为正的学习记录。记录类型负责组织字段，统计方法负责规则，Main负责展示，这三层分别可以检查。',
 '示例含完成25、未完成40、负5已完成，输出25。忽略非法项是本例明确的演示规则，真实录入系统应在数据进入时就拒绝负时长。',
 'LINQ可表达筛选再合计，普通循环也可以，只要规则相同。不要为了形式堆叠许多查询，先说明每条输入应不应参与，再核对总数。',
 '准备空列表、全部未完成、合法0和混合记录。独立任务换一组输入并从空白写完整程序，不能把示例输出固定写进Console.WriteLine。'
 ],`using System;
using System.Collections.Generic;
using System.Linq;
class Session
{
    public int Minutes;
    public bool Done;
}
public class Program
{
    static int Total(IEnumerable<Session> items)
    {
        return items.Where(x => x.Done && x.Minutes > 0)
            .Sum(x => x.Minutes);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(
            Total(new[] { new Session { Minutes = 25, Done = true },
                          new Session { Minutes = 40, Done = false },
                          new Session { Minutes = -5, Done = true } }));
    }
}
`,'25\n',[['IEnumerable','可遍历的记录输入。'],['Where','保留真实完成的有效项。'],['return','返回统计结果。']],['未完成40分钟计入已学吗？',['不计入','计入','只看科目名'],0,'计划不等于实际完成。'],'先手算，再核对程序和反例。',
 ['排除未完成记录。',`using System;
using System.Collections.Generic;
using System.Linq;
class Session
{
    public int Minutes;
    public bool Done;
}
public class Program
{
    static int Total(IEnumerable<Session> items)
    {
        return items.Sum(x => x.Minutes);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(
            Total(new[] { new Session { Minutes = 10, Done = true },
                          new Session { Minutes = 20, Done = false } }));
    }
}
`,`using System;
using System.Collections.Generic;
using System.Linq;
class Session
{
    public int Minutes;
    public bool Done;
}
public class Program
{
    static int Total(IEnumerable<Session> items)
    {
        return items.Where(x => x.Done && x.Minutes > 0)
            .Sum(x => x.Minutes);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(
            Total(new[] { new Session { Minutes = 10, Done = true },
                          new Session { Minutes = 20, Done = false } }));
    }
}
`,'10\n'],
 ['空列表结果为0。',`using System;
using System.Collections.Generic;
using System.Linq;
class Session
{
    public int Minutes;
    public bool Done;
}
public class Program
{
    static int Total(IEnumerable<Session> items)
    {
        return 10 + items.Where(x => x.Done && x.Minutes > 0)
                        .Sum(x => x.Minutes);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Total(new Session[0]));
    }
}
`,`using System;
using System.Collections.Generic;
using System.Linq;
class Session
{
    public int Minutes;
    public bool Done;
}
public class Program
{
    static int Total(IEnumerable<Session> items)
    {
        return items.Where(x => x.Done && x.Minutes > 0)
            .Sum(x => x.Minutes);
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(Total(new Session[0]));
    }
}
`,'0\n'],
 ['独立统计已完成12、18，未完成50，负2已完成，输出30。',`using System;
using System.Collections.Generic;
class Session
{
    public int Minutes;
    public bool Done;
}
public class Program
{
    static int Total(IEnumerable<Session> items)
    {
        int sum = 0;
        foreach (Session item in items)
            if (item.Done && item.Minutes > 0)
                sum += item.Minutes;
        return sum;
    }
    public static void Main()
    {
        Console.OutputEncoding = new System.Text.UTF8Encoding(false);
        Console.WriteLine(
            Total(new[] { new Session { Minutes = 12, Done = true },
                          new Session { Minutes = 18, Done = true },
                          new Session { Minutes = 50, Done = false },
                          new Session { Minutes = -2, Done = true } }));
    }
}
`,'30\n'])
 ]]
]];
