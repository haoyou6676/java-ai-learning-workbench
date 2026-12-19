export default [
{
  "number": 3,
  "title": "数据类型与类型转换",
  "stage": 1,
  "summary": "认清八种基本类型，理解算术提升、精度和显式转换的边界。",
  "sources": [
    {
      "title": "Java 17 语言规范：类型和值",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html"
    },
    {
      "title": "Java 17 语言规范：转换",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html"
    }
  ],
  "lessons": [
    {
      "title": "给不同的数据选择类型",
      "objective": "说出八种基本类型，并根据数据的意义选择合适的声明。",
      "paragraphs": [
        "Java 的八种基本类型是 byte、short、int、long、float、double、char 和 boolean。前四种保存整数，两种保存浮点数，char 保存一个 UTF-16 代码单元，boolean 保存真假。",
        "变量的类型决定可存范围和允许的操作。人数通常用 int，较大计数用 long；温度用 double，是否报名用 boolean。String 是引用类型，不属于八种基本类型。变量名常用小驼峰，例如 studentCount，要说明数据含义。",
        "整数字面量通常先按 int 理解，超出范围时需要 L 后缀；float 字面量需要 F。字符用单引号，字符串用双引号。final int DAYS = 7; 表示只赋值一次的变量，之后不能重新赋值；常量名通常用大写和下划线。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        byte level = 3;\n        short rooms = 120;\n        int students = 360;\n        long visits = 3000000000L;\n        float temperature = 26.5F;\n        double average = 88.25;\n        char grade = 'A';\n        boolean open = true;\n        System.out.println(level + \":\" + rooms);\n        System.out.println(students + \":\" + visits);\n        System.out.println(temperature + \":\" + average);\n        System.out.println(grade + \":\" + open);\n    }\n}",
      "exampleNote": "完整示例放入 Main.java。四行输出分别展示整数、浮点数和字符真假；冒号使数值拼接为文本。",
      "quiz": {
        "question": "下面哪一个不属于 Java 的八种基本类型？",
        "choices": [
          "boolean",
          "String",
          "double"
        ],
        "answer": 1,
        "explanation": "String 是类，对应引用类型；boolean 和 double 都是基本类型。"
      },
      "practice": {
        "title": "保存较大的访问量",
        "description": "在 main 中补齐类型，让三十亿这个整数能保存。",
        "template": "___ visits = 3000000000L;\nSystem.out.println(visits);",
        "answers": [
          "long"
        ],
        "explanation": "long 能保存这个值。int 的最大值约为二十一亿，去掉 L 也会使该整数字面量不合法。"
      },
      "check": {
        "title": "记录一个等级字符",
        "description": "在 main 中用字符字面量赋值，结果应输出 A。",
        "template": "char grade = ___;\nSystem.out.println(grade);",
        "answers": [
          "'A'",
          "'\\u0041'"
        ],
        "explanation": "char 的普通字面量使用单引号。双引号的 A 是 String，不能直接赋给 char。"
      },
      "lab": {
        "title": "制作一份类型名片",
        "steps": [
          "把完整示例保存为 Main.java，用 JDK 17 编译运行。",
          "将 visits 改成 4000000000L，将 open 改为 false。",
          "把 grade 的单引号改为双引号，观察错误后恢复。"
        ],
        "verify": "能得到包含 false 的四行结果，并指出字符与字符串的赋值区别。"
      },
      "takeaway": "类型既说明数据的意义，也限制数据能保存的范围。"
    },
    {
      "title": "整数除法和运算提升",
      "objective": "预测整数除法与浮点除法的结果，理解运算发生在赋值之前。",
      "paragraphs": [
        "运算先根据操作数类型进行，随后才把结果赋给变量。两个 int 相除仍做整数除法，小数部分朝零截去。即使左边声明 double，也不会让已经丢掉的小数自动回来。",
        "让至少一个操作数成为 double，就可以做浮点除法。写 5.0 或在除法前转换为 double 都有效。把整个整数除法结果再转换，只是把整数改成浮点表示，并没有重算。",
        "byte、short、char 参与普通算术时通常提升为 int。整数还可能溢出，Java 不会自动把 int 加法升级成 long；如果结果可能很大，应在计算开始前使用 long 操作数。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int total = 5;\n        int count = 2;\n        double first = total / count;\n        double second = (double) total / count;\n        double third = (double) (total / count);\n        long large = 2000000000L + 2000000000L;\n        System.out.println(first);\n        System.out.println(second);\n        System.out.println(third);\n        System.out.println(large);\n    }\n}",
      "exampleNote": "依次应输出 2.0、2.5、2.0 和 4000000000。转换的位置改变的是哪一步运算使用浮点数。",
      "quiz": {
        "question": "double value = 7 / 2; 得到什么值？",
        "choices": [
          "3.5",
          "4.0",
          "3.0"
        ],
        "answer": 2,
        "explanation": "7 和 2 都是 int，先计算得到 3，再扩大为 double 的 3.0。"
      },
      "practice": {
        "title": "保留平均数的小数",
        "description": "填入一个表达式，让平均值为 2.5。",
        "template": "int total = 5;\nint count = 2;\ndouble average = ___;\nSystem.out.println(average);",
        "answers": [
          "(double) total / count",
          "total / (double) count",
          "total * 1.0 / count"
        ],
        "explanation": "必须在除法前提供浮点操作数。(double)(total / count) 仍然只得到 2.0。"
      },
      "check": {
        "title": "让加法用 long 计算",
        "description": "补齐第二个操作数，让结果为四十亿且不发生 int 溢出。",
        "template": "long result = 2000000000 + ___;\nSystem.out.println(result);",
        "answers": [
          "2000000000L",
          "(long) 2000000000"
        ],
        "explanation": "一个 long 操作数会让加法按 long 进行。若两边都是 int，溢出发生后再赋给 long 已经来不及。"
      },
      "lab": {
        "title": "比较三种平均值",
        "steps": [
          "运行示例并记录 first、second、third 的结果。",
          "将 total 改为 -5，观察整数除法的截断方向。",
          "将 large 的两个 L 都删除，运行后解释结果为什么改变。"
        ],
        "verify": "能解释 2.0 与 2.5 的来源，也能说明长整型变量不会修复先发生的 int 溢出。"
      },
      "takeaway": "先确定操作数类型，再预测运算，最后才考虑赋值。"
    },
    {
      "title": "安全转换与精度损失",
      "objective": "区分扩大与缩小转换，并识别截断、回绕和浮点表示误差。",
      "paragraphs": [
        "扩大转换经常能自动完成，例如 int 赋给 long；缩小转换通常要显式写目标类型。强制转换不是范围检查，它只是要求按转换规则得到新值，无法保证数值仍符合业务含义。",
        "double 转成 int 会朝零截去小数，不是四舍五入；较大的整数转成 byte 只保留低位，可能得到负数。来自输入的数据应先检查范围，再决定是否转换，不能靠转换来校验。",
        "浮点数用二进制近似表示很多十进制小数，0.1 加 0.2 不一定与 0.3 精确相等。扩大转换也不总能保持精度，例如很大的 long 转为 double；金额的精确规则会在后续单独学习。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int items = 120;\n        long expanded = items;\n        double score = 89.9;\n        int truncated = (int) score;\n        byte narrowed = (byte) 130;\n        double approximate = 0.1 + 0.2;\n        System.out.println(expanded);\n        System.out.println(truncated);\n        System.out.println(narrowed);\n        System.out.println(approximate == 0.3);\n    }\n}",
      "exampleNote": "应输出 120、89、-126、false。byte 转换的回绕和浮点近似都不等同于业务上的有效值。",
      "quiz": {
        "question": "(int) -3.9 的结果是什么？",
        "choices": [
          "-4",
          "-3",
          "编译失败"
        ],
        "answer": 1,
        "explanation": "浮点转整数朝零截断，所以得到 -3，不是向下取整。"
      },
      "practice": {
        "title": "明确截去小数",
        "description": "在 main 中把 18.8 显式转换为整数。",
        "template": "double age = 18.8;\nint whole = ___;\nSystem.out.println(whole);",
        "answers": [
          "(int) age"
        ],
        "explanation": "强制转换写在被转换表达式前，得到 18。直接把 double 赋给 int 会因可能损失信息而编译失败。"
      },
      "check": {
        "title": "在计算前选定精度",
        "description": "补齐转换，让 9 除以 4 得到 2.25。",
        "template": "int left = 9;\nint right = 4;\ndouble value = left / ___;\nSystem.out.println(value);",
        "answers": [
          "(double) right",
          "(double)(right)"
        ],
        "explanation": "把右操作数先变为 double，除法才是浮点除法。转换整个商只会得到 2.0。"
      },
      "lab": {
        "title": "记录一次转换实验",
        "steps": [
          "运行完整示例，记录每行的类型与结果。",
          "将 narrowed 改成 (byte) 127，再改成 (byte) 128。",
          "将 score 改成 -89.9，在打印 truncated 之后加一行 System.out.println(Math.floor(score));。floor 取不大于原数的最大整数值，以 double 返回。"
        ],
        "verify": "转为 byte 后，127 仍是 127，128 变成 −128。对 −89.9，强转为 int 得 −89，向下取整得 −90.0。"
      },
      "takeaway": "强制转换改变表示方式，不替你检查范围或恢复精度。"
    }
  ]
},
{
  "number": 4,
  "title": "接收用户输入",
  "stage": 1,
  "summary": "学习 Scanner 的 token 与整行读取，识别换行和无效输入。",
  "sources": [
    {
      "title": "Think Java 2e 第 3 章：输入输出（Scanner 与换行陷阱）",
      "url": "https://chrismayfield.github.io/ThinkJava2/ch03.html"
    },
    {
      "title": "Javanotes 9 第 2.4 节：文本输入和输出",
      "url": "https://math.hws.edu/javanotes/c2/s4.html"
    },
    {
      "title": "Java 17 Scanner API",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Scanner.html"
    }
  ],
  "lessons": [
    {
      "title": "用 Scanner 读取一个数",
      "example": "import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"18 3\");\n        int age = input.nextInt();\n        int tickets = input.nextInt();\n        int total = tickets * 20;\n        System.out.println(\"年龄：\" + age);\n        System.out.println(\"张数：\" + tickets);\n        System.out.println(\"总价：\" + total);\n        input.close();\n    }\n}",
      "exampleNote": "这里使用预置字符串，应输出年龄 18、张数 3、总价 60。在本地改用 System.in 才会实际读取键盘。",
      "quiz": {
        "question": "Scanner 中连续调用两次 nextInt() 会怎样？",
        "choices": [
          "总是读到同一个数",
          "按顺序读取两个整数 token",
          "自动把所有输入求和"
        ],
        "answer": 1,
        "explanation": "读取器会移动当前位置，两次调用依次消费两个整数 token。"
      },
      "practice": {
        "title": "选择读取整数的方法",
        "description": "已有 Scanner input，读取预置字符串中的数量。",
        "template": "java.util.Scanner input = new java.util.Scanner(\"6\");\nint count = input.___;\nSystem.out.println(count);\ninput.close();",
        "answers": [
          "nextInt()"
        ],
        "explanation": "nextInt() 返回 int。nextLine() 返回 String，不能直接赋给 int。"
      },
      "check": {
        "title": "把带前导零的输入读成整数",
        "description": "在本地 main 中把标准输入交给 Scanner。",
        "template": "java.util.Scanner keyboard = new java.util.Scanner(___);\nSystem.out.println(keyboard.nextInt());",
        "answers": [
          "System.in"
        ],
        "explanation": "System.in 是标准输入流；带引号的 \"System.in\" 只是普通文本。程序可能等待用户输入。"
      },
      "takeaway": "Scanner 按输入位置逐次读取，输入源决定内容来自哪里。"
    },
    {
      "title": "整行读取与数字转换",
      "example": "import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"Lin Mei\\n 21 \\n\");\n        String name = input.nextLine();\n        String ageText = input.nextLine();\n        int age = Integer.parseInt(ageText.strip());\n        System.out.println(name);\n        System.out.println(age);\n        System.out.println(name.length());\n        input.close();\n    }\n}",
      "exampleNote": "完整示例应输出 Lin Mei、21、7。姓名中的空格保留，年龄行的首尾空白在转换前被移除。",
      "quiz": {
        "question": "希望读取包含空格的完整地址，应该优先选什么？",
        "choices": [
          "nextLine()",
          "nextInt()",
          "next()"
        ],
        "answer": 0,
        "explanation": "nextLine 读取整行，next 会在默认空白分隔符处分开地址。"
      },
      "practice": {
        "title": "把年龄文本转换为整数",
        "description": "在 main 中补齐转换表达式，结果输出 22。",
        "template": "String text = \" 22 \";\nint age = ___;\nSystem.out.println(age);",
        "answers": [
          "Integer.parseInt(text.strip())",
          "Integer.parseInt(text.trim())"
        ],
        "explanation": "先去掉首尾空白，再解析十进制整数。强制转换 (int) text 不能把 String 变成数字。"
      },
      "check": {
        "title": "保留描述中的空格",
        "description": "读取完整的学习目标，输出 learn Java。",
        "template": "java.util.Scanner input = new java.util.Scanner(\"learn Java\\n\");\nString goal = input.___;\nSystem.out.println(goal);\ninput.close();",
        "answers": [
          "nextLine()"
        ],
        "explanation": "nextLine 读取完整一行。next() 只会拿到 learn，后面的 Java 留在输入中。"
      },
      "lab": {
        "title": "录入一张个人信息卡",
        "steps": [
          "运行示例，确认姓名中的空格没有丢失。",
          "把姓名改成 Xiao Lin Wang，并预测 length 的值。",
          "把年龄改为二十二，观察异常信息并恢复有效数字。"
        ],
        "verify": "有效数字能转换成功，非法数字会在转换这一行失败，且姓名读取与转换是独立步骤。"
      },
      "takeaway": "先读整行，再按业务需要解析，文本与数值的边界更清楚。"
    },
    {
      "title": "Scanner 换行处理",
      "example": "import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"18\\n小林\\n\");\n        int age = input.nextInt();\n        String remaining = input.nextLine();\n        String name = input.nextLine();\n        System.out.println(age);\n        System.out.println(\"剩余长度：\" + remaining.length());\n        System.out.println(name);\n        input.close();\n    }\n}",
      "exampleNote": "应输出 18、剩余长度：0、小林。第一次 nextLine 处理数字行的剩余部分，第二次才读取姓名。",
      "quiz": {
        "question": "nextInt 后 nextLine 立刻得到空串，最可能是什么原因？",
        "choices": [
          "Scanner 不能读取中文",
          "数字行的剩余部分为空",
          "String 不能保存姓名"
        ],
        "answer": 1,
        "explanation": "nextInt 后的位置仍在数字行上，nextLine 返回当前位置到换行前的内容，因此可能为空。"
      },
      "practice": {
        "title": "明确消费数字行",
        "description": "姓名位于下一行，补齐丢弃数字行剩余部分的语句。",
        "template": "java.util.Scanner input = new java.util.Scanner(\"20\\n小周\\n\");\nint age = input.nextInt();\n___;\nString name = input.nextLine();\nSystem.out.println(name);\ninput.close();",
        "answers": [
          "input.nextLine()"
        ],
        "explanation": "这一次读取明确消费数字行的剩余内容。填 nextInt() 会把姓名当数字解析并失败。"
      },
      "check": {
        "title": "改成整行输入策略",
        "description": "不混用 token 读取，补齐年龄转换。",
        "template": "java.util.Scanner input = new java.util.Scanner(\"19\\n小王\\n\");\nint age = ___;\nString name = input.nextLine();\nSystem.out.println(age + \":\" + name);\ninput.close();",
        "answers": [
          "Integer.parseInt(input.nextLine())",
          "Integer.parseInt(input.nextLine().strip())"
        ],
        "explanation": "nextLine 读取年龄时已经越过换行，再读姓名便不会遇到残留行尾。"
      },
      "lab": {
        "title": "复现并修复换行陷阱",
        "steps": [
          "运行示例，确认 remaining 长度为零。",
          "同时删去声明 remaining 的一行和打印 remaining.length() 的一行，保留下一次读取 name。看年龄之后是否只剩一个空行。",
          "接着只把 input.nextInt() 换成 Integer.parseInt(input.nextLine().strip())，不要再额外跳过一行。把姓名改成 Xiao Lin，检查中间的空格。"
        ],
        "verify": "原版先消耗数字所在行的剩余部分；省掉这次读取，name 取到空串。改为整行解析年龄后，下一次 nextLine() 就能读到 Xiao Lin。"
      },
      "takeaway": "token 与整行读取使用不同边界，混用前要跟踪输入位置。"
    }
  ]
},
{
  "number": 5,
  "title": "条件判断",
  "stage": 1,
  "summary": "根据布尔条件选择路径，正确使用短路逻辑和 switch。",
  "sources": [
    {
      "title": "Java 17 语言规范：语句",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html"
    },
    {
      "title": "Java 17 语言规范：表达式",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html"
    }
  ],
  "lessons": [
    {
      "title": "用 if 和 else 选择一条路",
      "objective": "根据布尔表达式执行分支，并识别包含边界的比较。",
      "paragraphs": [
        "if 的条件必须产生 boolean。条件为 true 时执行对应代码块，为 false 时跳过；如果带有 else，就执行另一块。两块中只会选择一块，不会因为写在后面就都运行。",
        "大括号界定分支包含哪些语句。即使当前只有一条语句，也保留大括号，后续添加输出时就不会意外跑到分支外。缩进帮助阅读，但 Java 真正认的是语法边界。",
        "比较规则应把等于边界的情况说清楚。年龄满十八岁包含十八，所以使用大于等于。单等号是赋值，双等号才是基本值比较；不要把条件后的分号误写成一个空语句。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int age = 18;\n        boolean adult = age >= 18;\n        if (adult) {\n            System.out.println(\"成年票\");\n            System.out.println(\"请核对证件\");\n        } else {\n            System.out.println(\"未成年票\");\n        }\n        System.out.println(\"判断完成\");\n    }\n}",
      "exampleNote": "当 age 为 18 时，先输出成年票和证件提示，再输出分支外的判断完成。",
      "quiz": {
        "question": "“满 18 岁”对应哪个条件？",
        "choices": [
          "age > 18",
          "age >= 18",
          "age = 18"
        ],
        "answer": 1,
        "explanation": "满十八岁包含恰好十八的情况；单等号是赋值。"
      },
      "practice": {
        "title": "把及格线包含在内",
        "description": "在 main 中补齐条件，让 60 分也输出及格。",
        "template": "int score = 60;\nif (___) {\n    System.out.println(\"及格\");\n}",
        "answers": [
          "score >= 60",
          "60 <= score"
        ],
        "explanation": "大于等于才包含 60；只写 score > 60 会漏掉边界。"
      },
      "check": {
        "title": "选择余额足够的分支",
        "description": "补齐比较，余额 30 元可以买 25 元的书。",
        "template": "int balance = 30;\nint price = 25;\nif (___) {\n    System.out.println(\"可以买\");\n} else {\n    System.out.println(\"余额不足\");\n}",
        "answers": [
          "balance >= price",
          "price <= balance"
        ],
        "explanation": "比较余额与价格，必须允许余额恰好等于价格，不能把两个变量写成赋值关系。"
      },
      "lab": {
        "title": "检查年龄边界",
        "steps": [
          "保存示例并运行 age 为 18 的情况。",
          "依次把 age 改为 17 和 19，记录选择的分支。",
          "给源码里的四条 println 分别加上 A、B、C、D 前缀，比较 17 岁和 18 岁实际打印哪几条。"
        ],
        "verify": "按源码顺序标记四行：17 岁输出 C、D；18 岁和 19 岁输出 A、B、D。D 在两个分支之外，总会执行。"
      },
      "takeaway": "布尔条件决定路径，大括号决定路径里有哪些语句。"
    },
    {
      "title": "多分支与短路逻辑",
      "objective": "组织互斥区间，并用短路运算保护右侧表达式。",
      "paragraphs": [
        "else if 把一组条件连成有顺序的选择。程序从上到下检查，遇到第一个 true 就执行对应分支并跳过后续分支。分数分级从高到低判断，能减少重复写上下界。",
        "双与符号 && 要求两边都成立，但左边为 false 时不会再计算右边。双或符号 || 只要一边成立，左边为 true 时便停止。这个求值顺序可以用于保护除法、下标或空引用操作。",
        "单个 & 和 | 也能处理 boolean，却不会短路，两边都要计算。不要为了少写一个符号而替换。短路条件还应尽量避免赋值、自增等副作用，否则读者难以追踪状态变化。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        int count = 0;\n        if (score >= 90) {\n            System.out.println(\"优秀\");\n        } else if (score >= 60) {\n            System.out.println(\"达标\");\n        } else {\n            System.out.println(\"继续练习\");\n        }\n        boolean highAverage = count != 0 && 100 / count > 80;\n        System.out.println(highAverage);\n    }\n}",
      "exampleNote": "应输出达标和 false。count 为零使 && 左侧为 false，右侧除法没有执行，因此不会除以零。",
      "quiz": {
        "question": "false && 某个表达式 的右侧会被计算吗？",
        "choices": [
          "一定计算",
          "不会计算",
          "只有右侧为 true 才计算"
        ],
        "answer": 1,
        "explanation": "&& 左侧已经决定整体为 false，因此直接跳过右侧。"
      },
      "practice": {
        "title": "保护分母",
        "description": "补齐逻辑符号，让 count 为零时不进行除法。",
        "template": "int count = 0;\nboolean ok = count != 0 ___ 12 / count > 2;\nSystem.out.println(ok);",
        "answers": [
          "&&"
        ],
        "explanation": "&& 从左到右短路。单个 & 会继续计算除法，从而产生 ArithmeticException。"
      },
      "check": {
        "title": "写出一个有效区间",
        "description": "温度在 18 到 26 之间，包含两端，补齐条件。",
        "template": "int temperature = 23;\nboolean comfortable = ___;\nSystem.out.println(comfortable);",
        "answers": [
          "temperature >= 18 && temperature <= 26",
          "18 <= temperature && temperature <= 26"
        ],
        "explanation": "Java 需要写两个比较再用 && 连接，不能使用数学式的 18 <= temperature <= 26。"
      },
      "lab": {
        "title": "验证分支顺序与短路",
        "steps": [
          "用 59、60、89、90 分运行示例，记录等级。",
          "保持 count 为零，把 && 改成 &，观察异常后恢复。",
          "把前两个分支的条件和各自的输出一起互换，让 >= 60 的“达标”先判断。用 95 测试，找出它在哪里提前选中了分支，再还原顺序。"
        ],
        "verify": "能用边界值验证分级，并指出短路跳过的具体表达式。"
      },
      "takeaway": "先排好条件顺序，再用短路保证右侧表达式有执行前提。"
    },
    {
      "title": "用 switch 表达有限选项",
      "objective": "区分 switch 语句与表达式，并写出无贯穿的箭头分支。",
      "paragraphs": [
        "switch 适合把一个值与有限的选项对应起来，例如星期编号或订单状态。传统冒号分支可能继续执行后面的分支，需要理解 break；箭头分支只执行匹配的那一项。",
        "switch 表达式会产生一个值，可以直接赋给变量。普通数值选择常需要 default 覆盖剩余情况，多条语句的分支用代码块并通过 yield 给出结果；不能把 yield 写成 return 的同义词。",
        "箭头分支和普通 switch 表达式在 Java 17 已经可用。第 27 章会用 Java 21 的 switch 在分支里匹配对象类型。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int day = 6;\n        String kind = switch (day) {\n            case 1, 2, 3, 4, 5 -> \"工作日\";\n            case 6, 7 -> {\n                String label = \"休息日\";\n                yield label;\n            }\n            default -> \"无效编号\";\n        };\n        System.out.println(kind);\n    }\n}",
      "exampleNote": "完整 Java 17 示例应输出休息日。case 6, 7 共用一个分支，yield 把块内结果交给 kind。",
      "quiz": {
        "question": "switch 表达式的代码块分支用什么交出结果？",
        "choices": [
          "continue",
          "yield",
          "break"
        ],
        "answer": 1,
        "explanation": "yield 为 switch 表达式提供值；continue 控制循环，break 不为它提供这个结果。"
      },
      "practice": {
        "title": "补齐默认选项",
        "description": "未知编号应该得到未知，填入分支标签。",
        "template": "int code = 9;\nString text = switch (code) {\n    case 1 -> \"开始\";\n    ___ -> \"未知\";\n};\nSystem.out.println(text);",
        "answers": [
          "default"
        ],
        "explanation": "default 覆盖没有其他 case 匹配的值。把它写成 else 不符合 switch 的语法。"
      },
      "check": {
        "title": "从块中交出结果",
        "description": "补齐语句，让表达式得到成年。",
        "template": "int age = 18;\nString text = switch (age) {\n    case 18 -> {\n        String result = \"成年\";\n        ___;\n    }\n    default -> \"其他\";\n};\nSystem.out.println(text);",
        "answers": [
          "yield result"
        ],
        "explanation": "yield result 把字符串作为本分支的值。return 会离开方法，而不是完成这一 switch 赋值。"
      },
      "lab": {
        "title": "制作星期说明器",
        "steps": [
          "用 JDK 17 编译示例，确认不需要 --enable-preview。",
          "分别把 day 的初值写成 1、6、9，每改一次就重新编译运行。这里没有键盘输入。",
          "恢复 day = 1，把第一个箭头右边的 \"工作日\"; 换成 { System.out.println(\"第一个分支\"); yield \"工作日\"; }。右大括号后不另加分号。"
        ],
        "verify": "三个编号分别得到工作日、休息日、无效编号，多语句分支仍能返回结果。"
      },
      "takeaway": "switch 表达式把有限选项映射成值，箭头分支避免意外贯穿。"
    }
  ]
}
,
{
  "number": 6,
  "title": "循环",
  "stage": 1,
  "summary": "通过循环重复计算，学会终止条件、边界和嵌套遍历。",
  "sources": [
    {
      "title": "Java 17 语言规范：循环语句",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html"
    }
  ],
  "lessons": [
    {
      "title": "while 与 do-while",
      "objective": "比较 while 与 do-while 的检查顺序，并通过状态更新让循环正常结束。",
      "paragraphs": [
        "while 每次先计算条件，只有结果为 true 才执行循环体。执行完再回到条件检查，所以它可能一次也不运行。理解循环时，应同时写出初始状态、继续条件和每轮更新。",
        "累加器保存已经完成的结果，计数器决定当前处理哪个值。求一到四的和时，sum 从零开始，每轮加上当前数字，再把数字加一。交换这些语句的顺序，参与相加的数字可能改变。",
        "do-while 先执行循环体再检查条件，因此即使初始条件不成立，也会执行一次，结尾的 while 后要有分号。两种循环都要正确更新状态；若条件始终为真，可能一直继续。先检查更新位置与边界，再决定循环形式。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int number = 1;\n        int sum = 0;\n        while (number <= 4) {\n            sum = sum + number;\n            System.out.println(\"加入：\" + number);\n            number++;\n        }\n        System.out.println(\"总和：\" + sum);\n        System.out.println(\"结束时：\" + number);\n        int attempts = 0;\n        do {\n            attempts++;\n        } while (false);\n        System.out.println(\"至少一次：\" + attempts);\n    }\n}",
      "exampleNote": "应依次加入 1、2、3、4，总和 10，结束时 number 为 5。最后输出“至少一次：1”：do-while 的条件虽为 false，循环体仍先执行了一次。",
      "quiz": {
        "question": "while 的初始条件为 false 时，循环体执行几次？",
        "choices": [
          "零次",
          "一次",
          "无限次"
        ],
        "answer": 0,
        "explanation": "while 先检查条件，初始条件不成立就直接跳过循环体。"
      },
      "practice": {
        "title": "补齐状态更新",
        "description": "让程序依次输出 1、2、3 后停止。",
        "template": "int n = 1;\nwhile (n <= 3) {\n    System.out.println(n);\n    ___;\n}",
        "answers": [
          "n++",
          "n += 1",
          "n = n + 1"
        ],
        "explanation": "每轮必须推进 n。只修改其他变量不会让 n <= 3 变成 false。"
      },
      "check": {
        "title": "包括最后一个数",
        "description": "补齐条件，使总和包含 1 到 5。",
        "template": "int n = 1;\nint sum = 0;\nwhile (___) {\n    sum += n;\n    n++;\n}\nSystem.out.println(sum);",
        "answers": [
          "n <= 5",
          "n < 6"
        ],
        "explanation": "条件必须包含 n 等于 5 的一轮；n < 5 只能加到 4。"
      },
      "lab": {
        "title": "手写循环执行表",
        "steps": [
          "运行示例，记录每轮开始时的 number 和 sum。",
          "把初始 number 改成 5，预测循环是否执行。",
          "恢复初始值，将条件改为 number < 4，比较总和。"
        ],
        "verify": "能解释总和 10、零次循环以及少算最后一项之间的关系。"
      },
      "takeaway": "循环由初始状态、继续条件和状态更新共同决定。"
    },
    {
      "title": "for 与精确次数",
      "objective": "把计数循环写成 for，并区分 break 和 continue。",
      "paragraphs": [
        "for 把初始化、条件和更新集中在循环头中。初始化只发生一次，条件在每轮前检查，更新在本轮结束后执行。知道重复次数或明确索引范围时，这种形式更容易检查边界。",
        "break 直接退出最近的一层循环；continue 跳过本轮剩余语句并进入下一轮。对 for 而言，continue 之后仍会执行循环头的更新；它不是把整个循环重新初始化。",
        "循环变量常使用从零开始、不包含上界的范围，例如 i 小于三表示零、一、二共三轮。不要把次数与最后一个取值混为一谈，也不要在循环头后误加分号形成空循环体。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 6; i++) {\n            if (i == 3) {\n                continue;\n            }\n            if (i == 6) {\n                break;\n            }\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}",
      "exampleNote": "应输出 12，参与累加的是 1、2、4、5。3 被跳过，6 使循环提前结束。",
      "quiz": {
        "question": "for 中执行 continue 后，通常接下来做什么？",
        "choices": [
          "直接离开方法",
          "执行循环更新再检查条件",
          "再次执行初始化"
        ],
        "answer": 1,
        "explanation": "continue 进入下一轮前仍执行 for 的更新部分，初始化不会重做。"
      },
      "practice": {
        "title": "刚好打印四次",
        "description": "补齐上界条件，输出索引 0 到 3。",
        "template": "for (int i = 0; ___; i++) {\n    System.out.println(i);\n}",
        "answers": [
          "i < 4",
          "i <= 3"
        ],
        "explanation": "从零开始时不包含 4，才是四轮；写 i <= 4 会执行五轮。"
      },
      "check": {
        "title": "找到目标便停止",
        "description": "当 n 等于 4 时离开循环，填入控制语句。",
        "template": "for (int n = 1; n <= 8; n++) {\n    if (n == 4) {\n        ___;\n    }\n    System.out.println(n);\n}",
        "answers": [
          "break"
        ],
        "explanation": "break 结束循环，因此只打印 1、2、3。continue 只会跳过 4，后面还会继续。"
      },
      "lab": {
        "title": "比较跳过与结束",
        "steps": [
          "运行示例，手算得到 12。",
          "把 i == 3 分支中的 continue 改成 break，观察结果。",
          "恢复代码后删除两个分支，只累加 1 到 6。"
        ],
        "verify": "三种结果分别为 12、3、21，能指出哪些轮次进入了累加语句。"
      },
      "takeaway": "for 管理计数，continue 跳过一轮，break 结束整层循环。"
    },
    {
      "title": "嵌套循环与边界验证",
      "objective": "按行列跟踪两层循环，确认内层变量每轮重新开始。",
      "paragraphs": [
        "嵌套循环把一层重复放进另一层循环体。外层每推进一次，内层便完整执行一遍。打印三行两列坐标时，外层负责行号，内层负责当前行的每一个列号。",
        "把内层变量写在内层 for 的初始化处，它会在每次进入内层循环时重新创建。如果误把列号放到外面且忘记重置，第一行后它可能已经到达上界，后面的行便没有内容。",
        "检查两层循环时，先固定一行观察列的变化，再观察换行发生的位置。测试一行一列、零行以及普通矩形，比只测试正方形更容易暴露行列条件写反或多循环一次的问题。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int rows = 3;\n        int columns = 2;\n        for (int row = 1; row <= rows; row++) {\n            for (int column = 1; column <= columns; column++) {\n                System.out.print(row + \",\" + column + \" \");\n            }\n            System.out.println();\n        }\n        System.out.println(\"完成\");\n    }\n}",
      "exampleNote": "前三行分别包含 1,1 与 1,2、2,1 与 2,2、3,1 与 3,2，最后输出完成。",
      "quiz": {
        "question": "外层运行 3 次，内层每次运行 2 次，内层主体总共执行几次？",
        "choices": [
          "5 次",
          "6 次",
          "3 次"
        ],
        "answer": 1,
        "explanation": "每一行执行两列，共三行，所以主体执行 3 乘 2 次。"
      },
      "practice": {
        "title": "一行结束后再换行",
        "description": "填入空参数调用，使每一行结束时换行。",
        "template": "for (int row = 1; row <= 2; row++) {\n    for (int col = 1; col <= 3; col++) {\n        System.out.print(\"*\");\n    }\n    ___;\n}",
        "answers": [
          "System.out.println()"
        ],
        "explanation": "换行放在内层循环外、外层循环内。若放进内层，每个星号都会独占一行。"
      },
      "check": {
        "title": "每行从第一列开始",
        "description": "补齐内层初始化，让两行都遍历 1、2。",
        "template": "for (int row = 1; row <= 2; row++) {\n    for (___; col <= 2; col++) {\n        System.out.println(row + \":\" + col);\n    }\n}",
        "answers": [
          "int col = 1"
        ],
        "explanation": "内层每次进入都从 1 开始。把 col 声明放在循环外又不重置，会漏掉后面的行。"
      },
      "lab": {
        "title": "从坐标表改成矩形",
        "steps": [
          "运行示例并逐项核对六个坐标。",
          "把输出内容改成星号，保留换行位置。",
          "分别设置 rows 为 1、columns 为 4，以及 rows 为 0。"
        ],
        "verify": "能得到一行四列和零行两种边界结果，完成提示仍在循环外执行。"
      },
      "takeaway": "嵌套循环先固定外层，再完整遍历内层。"
    }
  ]
},
{
  "number": 7,
  "title": "方法",
  "stage": 1,
  "summary": "用参数与返回值拆解逻辑，理解值传递、重载、递归和可变参数。",
  "sources": [
    {
      "title": "Java 17 语言规范：方法",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4"
    },
    {
      "title": "Java 17 语言规范：方法调用",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12"
    }
  ],
  "lessons": [
    {
      "title": "输入、处理与返回值",
      "objective": "定义一个返回结果的方法，并区分方法内部变量与调用者变量。",
      "paragraphs": [
        "方法把一段有明确任务的代码取一个名字。参数描述它接收什么，返回类型描述它交回什么。调用时把实际值交给参数，方法完成计算后，调用位置就得到那个返回值。",
        "return 会立即结束当前方法，后面的普通语句不会再执行。void 方法不交回数值，但可以输出或修改对象。想继续使用计算结果时，通常应返回结果，而不是只在方法内部打印。",
        "方法内部声明的局部变量只在自己的作用域中有效。这里先使用 static 方法，便于 main 直接调用；static 与对象的关系会在代码组织章节解释，不需要现在就设计复杂的类。"
      ],
      "example": "public class Main {\n    static int area(int width, int height) {\n        int result = width * height;\n        return result;\n    }\n    public static void main(String[] args) {\n        int first = area(3, 4);\n        int second = area(2, 5);\n        System.out.println(first);\n        System.out.println(second);\n        System.out.println(first + second);\n    }\n}",
      "exampleNote": "完整示例应输出 12、10、22。两次调用有各自的参数和局部 result，不会相互覆盖。",
      "quiz": {
        "question": "希望调用者继续使用计算结果，方法应优先怎样设计？",
        "choices": [
          "只打印结果",
          "通过 return 返回结果",
          "把所有变量改成全局变量"
        ],
        "answer": 1,
        "explanation": "返回值让调用者决定打印、保存还是继续计算，更便于组合和验证。"
      },
      "practice": {
        "title": "返回两个数的和",
        "description": "把方法放在 Main 类体中，补齐返回语句。",
        "template": "static int add(int left, int right) {\n    ___;\n}",
        "answers": [
          "return left + right"
        ],
        "explanation": "返回表达式的值必须与 int 返回类型兼容。System.out.println 只输出，不提供这个方法需要的返回值。"
      },
      "check": {
        "title": "用面积方法计算正方形面积",
        "description": "假设 area 方法已经按示例定义，补齐调用。",
        "template": "int square = ___;\nSystem.out.println(square);",
        "answers": [
          "area(5, 5)"
        ],
        "explanation": "调用时写方法名与实参列表。area 本身不是一个可直接赋给 int 的数值。"
      },
      "lab": {
        "title": "让同一个方法处理三组输入",
        "steps": [
          "保存完整示例并运行，核对两个面积。",
          "新增 area(0, 8) 的调用，验证零宽度结果。",
          "把结果用于计算总面积，不在 area 方法内增加输出。"
        ],
        "verify": "同一方法返回 12、10、0，调用者能够把返回值继续相加。"
      },
      "takeaway": "参数把数据传进去，返回值把结果交出来。"
    },
    {
      "title": "值传递与方法重载",
      "objective": "解释参数接收值的副本，并用不同参数列表重载方法。",
      "paragraphs": [
        "Java 调用方法时传递的是值的副本。int 参数得到一个整数副本，方法给参数重新赋值不会改掉调用者的变量。变量名字相同与否不影响这条规则，关键是它们属于不同作用域。",
        "对象参数接收的也仍是值，只是这个值是引用。副本引用可以指向同一个对象，所以修改对象内容能被调用者看到；给参数重新指定另一个对象，却不会替换调用者手里的引用。",
        "同名方法可以有不同参数列表，这叫重载。编译器根据实参的数量与类型选择方法，不能仅凭返回类型区分两个重载。重载与子类重写是不同概念，后面会继续比较。"
      ],
      "example": "public class Main {\n    static void change(int value) {\n        value = 99;\n    }\n    static int twice(int value) {\n        return value * 2;\n    }\n    static double twice(double value) {\n        return value * 2;\n    }\n    public static void main(String[] args) {\n        int number = 3;\n        change(number);\n        System.out.println(number);\n        System.out.println(twice(4));\n        System.out.println(twice(1.5));\n    }\n}",
      "exampleNote": "应输出 3、8、3.0。change 只改变自己的参数，twice 的两个调用由实参类型选中不同重载。",
      "quiz": {
        "question": "两个方法只有返回类型不同，能构成合法重载吗？",
        "choices": [
          "能",
          "不能",
          "只有返回 String 时能"
        ],
        "answer": 1,
        "explanation": "重载必须在参数列表上可区分，仅改变返回类型不足以区分方法。"
      },
      "practice": {
        "title": "新增小数重载",
        "description": "已有 int twice(int value)，补齐另一个方法的返回类型。",
        "template": "static ___ twice(double value) {\n    return value * 2;\n}",
        "answers": [
          "double"
        ],
        "explanation": "参数列表中的 double 区分了这个重载；double 返回类型保留小数结果。"
      },
      "check": {
        "title": "把返回值存回 count",
        "description": "方法返回加一后的结果，调用者应补齐整条赋值。",
        "template": "static int next(int value) {\n    return value + 1;\n}\n// 以下放入 main\nint count = 3;\n___;\nSystem.out.println(count);",
        "answers": [
          "count = next(count)"
        ],
        "explanation": "调用并赋回 count，才会更新调用者变量。只调用 next(count) 会丢弃返回值。"
      },
      "lab": {
        "title": "跟踪参数副本",
        "steps": [
          "运行示例并记录 number 的值。",
          "在 change 内打印 value，比较它和 main 中 number 的结果。",
          "在类内、main 外新增 static long twice(long value) { System.out.println(\"long\"); return value * 2; }。并排打印 twice(4) 和 twice(4L)，比较哪次先出现 long。"
        ],
        "verify": "能同时观察到 change 内为 99、调用者仍为 3，并按实参类型区分重载。"
      },
      "takeaway": "方法拿到值的副本，重载由参数列表区分。"
    },
    {
      "title": "递归与可变参数",
      "objective": "为递归写出终止条件，并理解可变参数在方法中表现为数组。",
      "paragraphs": [
        "递归是方法在执行中再次调用自己。它需要一个可以直接得到结果的基本情况，还需要每次递归都向基本情况靠近。每次调用保留自己的局部状态，等待更小的问题返回结果。",
        "阶乘可以把 n 的结果分解为 n 乘上 n 减一的阶乘，零的阶乘为一。这里先限制输入为非负小整数；负数会破坏终止方向，太大的数还会遇到整数范围或调用栈深度问题。",
        "可变参数使用类型后跟三个点，调用者可以传零个或多个该类型的值。方法内部把它当数组处理，而且可变参数必须放在参数列表最后；不应该用它掩盖本来必需的输入。"
      ],
      "example": "public class Main {\n    static int factorial(int n) {\n        if (n == 0) {\n            return 1;\n        }\n        return n * factorial(n - 1);\n    }\n    static int sum(int... values) {\n        int total = 0;\n        for (int value : values) total += value;\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(4));\n        System.out.println(sum(2, 3, 4));\n        System.out.println(sum());\n    }\n}",
      "exampleNote": "应输出 24、9、0。sum 中的增强 for 把每个参数依次取出；它的数组形式将在下一章进一步展开。",
      "quiz": {
        "question": "递归每次都调用更大的参数，但没有其他终止路径，最可能有什么问题？",
        "choices": [
          "自动变成循环",
          "调用持续增长，可能栈溢出",
          "编译器总能修复"
        ],
        "answer": 1,
        "explanation": "递归必须到达基本情况。Java 不保证把这类递归转换为不占调用栈的形式。"
      },
      "practice": {
        "title": "补齐递归基本情况",
        "description": "约定 n 非负，补齐零的阶乘返回值。",
        "template": "static int factorial(int n) {\n    if (n == 0) return ___;\n    return n * factorial(n - 1);\n}",
        "answers": [
          "1"
        ],
        "explanation": "零的阶乘为 1，既提供终止结果，也不会把乘法链全部变成零。"
      },
      "check": {
        "title": "声明可变参数",
        "description": "补齐参数类型，使 total(1, 2, 3) 可以调用。",
        "template": "static int total(___ values) {\n    int result = 0;\n    for (int value : values) result += value;\n    return result;\n}",
        "answers": [
          "int...",
          "int ..."
        ],
        "explanation": "int... 声明可变参数；int[] 虽然在方法内部也是数组，却不能直接接收三个分开的实参。"
      },
      "lab": {
        "title": "展开一次递归调用",
        "steps": [
          "运行示例，画出 factorial(4) 到 factorial(0) 的调用链。",
          "在 factorial 开头打印 \"进入\" + n，在 return 1; 前打印 \"返回0\"。把递归的 return 改成 int r = n * factorial(n - 1); System.out.println(\"返回\" + n); return r;，再比较进入和返回顺序。",
          "给 sum 分别传零个、一个和五个整数，核对求和结果。"
        ],
        "verify": "能解释阶乘的五层调用，以及可变参数为空时返回零的原因。"
      },
      "takeaway": "递归要能缩小问题，可变参数把不定数量的实参组织成数组。"
    }
  ]
},
{
  "number": 8,
  "title": "数组",
  "stage": 1,
  "summary": "用固定长度数组存储一组数据，遍历二维结构并使用 Arrays 工具。",
  "sources": [
    {
      "title": "Java 17 语言规范：数组",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-10.html"
    },
    {
      "title": "Java 17 Arrays API",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html"
    }
  ],
  "lessons": [
    {
      "title": "长度、下标与元素",
      "objective": "使用零起点下标读写数组，并区分数组长度与最大下标。",
      "paragraphs": [
        "数组把同一元素类型的一组位置放在一个对象中，创建后长度固定。长度为三的数组有三个位置，下标依次是零、一、二。length 是数组的字段，读取时不加方法调用的括号。",
        "访问数组时 Java 会检查下标。负下标或大于等于 length 的下标会抛出异常，不会悄悄扩大数组。零长度数组也是合法对象，但它没有任何能读取的元素位置。",
        "用 new int 创建的元素初始值为零，而局部变量本身仍需先获得一个数组引用。两个变量可以指向同一个数组，修改其中一个引用看到的元素，会影响另一个引用看到的内容。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {80, 90, 70};\n        System.out.println(scores.length);\n        System.out.println(scores[0]);\n        scores[2] = 75;\n        int[] same = scores;\n        same[1] = 95;\n        System.out.println(scores[1]);\n        System.out.println(scores[2]);\n        int[] empty = new int[2];\n        System.out.println(empty[0]);\n    }\n}",
      "exampleNote": "应依次输出 3、80、95、75、0。same 与 scores 指向同一个数组，new int[2] 的元素从零开始。",
      "quiz": {
        "question": "长度为 4 的数组，最后一个合法下标是什么？",
        "choices": [
          "4",
          "3",
          "5"
        ],
        "answer": 1,
        "explanation": "下标从零开始，四个位置是 0、1、2、3。"
      },
      "practice": {
        "title": "读取最后一个元素",
        "description": "补齐通用下标表达式，输出 9。",
        "template": "int[] values = {2, 5, 9};\nSystem.out.println(values[___]);",
        "answers": [
          "values.length - 1"
        ],
        "explanation": "最后一个位置是长度减一，直接使用 values.length 会越界。"
      },
      "check": {
        "title": "创建五个位置",
        "description": "补齐创建表达式，让数组拥有五个默认值为零的元素。",
        "template": "int[] counts = ___;\nSystem.out.println(counts.length);",
        "answers": [
          "new int[5]"
        ],
        "explanation": "new int[5] 创建长度五的数组。new int[4] 的最后下标虽为三，却只有四个位置。"
      },
      "lab": {
        "title": "观察共享引用",
        "steps": [
          "运行示例，确认通过 same 的修改能被 scores 看到。",
          "把 same 改成单独创建的新数组，再修改其元素。",
          "临时读取 scores[3]，观察越界异常并恢复。"
        ],
        "verify": "能区分共享同一数组与两个独立数组，并指出越界访问的具体下标。"
      },
      "takeaway": "数组长度固定，下标从零开始，变量保存的是数组引用。"
    },
    {
      "title": "遍历、统计与二维数组",
      "objective": "选择索引循环或增强 for，并按每一行的真实长度遍历二维数组。",
      "paragraphs": [
        "需要知道位置或修改元素时，用索引循环最直接。只读取每个值时，可以用增强 for 简化写法。对基本类型数组而言，增强 for 的循环变量是元素值的副本，给它重新赋值不会改回数组。",
        "二维数组可以理解为数组中的元素又是数组，所以每一行可以有不同长度。行数用外层 length，列数要读取当前行的 length，不能想当然地把第一行长度用于所有行。",
        "求和先把累加器设为零；找最大值则要考虑空数组，不能把零当作所有数据的通用起点。本课用非空的成绩表练习，后续处理真实输入时必须明确空数据应返回什么或如何报错。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        int[][] groups = {{80, 90}, {70, 85, 95}};\n        int total = 0;\n        int count = 0;\n        for (int row = 0; row < groups.length; row++) {\n            for (int col = 0; col < groups[row].length; col++) {\n                total += groups[row][col];\n                count++;\n            }\n        }\n        System.out.println(count);\n        System.out.println(total);\n        System.out.println((double) total / count);\n    }\n}",
      "exampleNote": "二维数组两行长度不同，仍应统计出 5 个元素、总和 420、平均分 84.0。",
      "quiz": {
        "question": "遍历不规则二维数组时，当前行的列数应读取哪里？",
        "choices": [
          "groups.length",
          "groups[row].length",
          "永远使用 groups[0].length"
        ],
        "answer": 1,
        "explanation": "每一行是独立数组，长度可能不同，所以要检查当前行。"
      },
      "practice": {
        "title": "遍历当前行的所有列",
        "description": "补齐内层条件。",
        "template": "int[][] grid = {{1}, {2, 3}};\nfor (int row = 0; row < grid.length; row++) {\n    for (int col = 0; ___; col++) {\n        System.out.println(grid[row][col]);\n    }\n}",
        "answers": [
          "col < grid[row].length"
        ],
        "explanation": "每行使用自己的长度。用 grid.length 当列数，会在第一行读取不存在的第二列。"
      },
      "check": {
        "title": "读取时使用增强 for",
        "description": "补齐循环头中的元素声明，计算总和。",
        "template": "int[] values = {2, 4, 6};\nint sum = 0;\nfor (___ : values) {\n    sum += value;\n}\nSystem.out.println(sum);",
        "answers": [
          "int value"
        ],
        "explanation": "增强 for 的左侧声明一个元素变量，右侧是要遍历的数组；这里不是数组下标。"
      },
      "lab": {
        "title": "统计不规则成绩表",
        "steps": [
          "运行示例并手动核对总和。",
          "增加第三行空数组 {}，确认总人数不变。",
          "再增加一行 {100}，核对人数为 6、总和为 520。"
        ],
        "verify": "不同长度及空行都能安全遍历，平均值通过浮点除法计算。"
      },
      "takeaway": "二维数组逐行确定边界，读取元素值与修改数组位置是两件事。"
    },
    {
      "title": "Arrays 工具与独立复制",
      "objective": "使用排序、内容比较和复制，并理解二分查找的排序前提。",
      "paragraphs": [
        "Arrays 提供常用的数组操作。toString 生成适合查看的一维内容，equals 比较对应元素，sort 直接修改传入数组。数组的双等号只比较是不是同一个数组对象，不能代替内容比较。",
        "把一个数组变量直接赋给另一个变量不会复制元素。copyOf 才会创建新数组，基本类型元素会独立存放；如果元素是对象引用，复制的仍是引用，因此它不是对象内容的深度复制。",
        "binarySearch 的前提是数组按相同规则排好序。找到时返回某个匹配下标，没找到时返回负值；重复元素不保证找到第一项。先选择符合问题的工具，再核对其前提与返回约定。"
      ],
      "example": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {7, 2, 5};\n        int[] sorted = Arrays.copyOf(original, original.length);\n        Arrays.sort(sorted);\n        System.out.println(Arrays.toString(original));\n        System.out.println(Arrays.toString(sorted));\n        System.out.println(Arrays.binarySearch(sorted, 5));\n        System.out.println(Arrays.equals(original, sorted));\n        sorted[0] = 99;\n        System.out.println(original[0]);\n    }\n}",
      "exampleNote": "应输出 [7, 2, 5]、[2, 5, 7]、1、false、7。排序和修改只作用于复制出来的基本类型数组。",
      "quiz": {
        "question": "调用 Arrays.binarySearch 前，通常需要满足什么前提？",
        "choices": [
          "数组必须倒序",
          "数组按搜索所用规则排序",
          "数组不能包含零"
        ],
        "answer": 1,
        "explanation": "二分查找依赖有序结构；未排序数组上的结果不能按正确查找来理解。"
      },
      "practice": {
        "title": "复制而非共享",
        "description": "补齐表达式，得到独立的 int 数组。",
        "template": "int[] source = {3, 1};\nint[] copy = ___;\ncopy[0] = 8;\nSystem.out.println(source[0]);",
        "answers": [
          "java.util.Arrays.copyOf(source, source.length)",
          "source.clone()"
        ],
        "explanation": "两种写法都会创建新的 int 数组。直接填 source 会共享同一数组，导致原数组首项也变化。"
      },
      "check": {
        "title": "按内容比较数组",
        "description": "补齐方法调用，输出 true。",
        "template": "int[] left = {1, 2};\nint[] right = {1, 2};\nSystem.out.println(___);",
        "answers": [
          "java.util.Arrays.equals(left, right)"
        ],
        "explanation": "Arrays.equals 比较相同位置上的元素。left == right 比较两个对象的身份，这里会是 false。"
      },
      "lab": {
        "title": "保留原数据再排序",
        "steps": [
          "编译运行示例，核对原数组没有被排序。",
          "删除 copyOf，改成 sorted = original，观察原数组的变化。",
          "恢复复制后搜索不存在的 6，记录其返回值为负数。"
        ],
        "verify": "能解释独立复制与共享引用，并以返回值是否非负判断二分查找是否命中。"
      },
      "takeaway": "工具方法有明确前提，复制数组与复制引用必须分清。"
    }
  ]
},
{
  "number": 9,
  "title": "字符串处理",
  "stage": 1,
  "summary": "比较和整理文字，组合输出，理解字符数量与 UTF-8 编码，并完成文字统计小作品。",
  "sources": [
    {
      "title": "Java String API",
      "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html"
    },
    {
      "title": "StringBuilder API",
      "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html"
    },
    {
      "title": "标准字符编码",
      "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/charset/StandardCharsets.html"
    }
  ],
  "lessons": [
    {
      "title": "比较、截取与整理文字",
      "objective": "用 equals 比较文字内容，使用 substring 和 strip 整理字符串。",
      "paragraphs": [
        "String 用来保存文字，创建后内容不会在原位置改变。strip、replace、substring 等方法会返回处理后的字符串；如果希望变量记住新内容，需要把返回值重新赋给变量。调用方法却没有接住结果，是初学者常见的错误。",
        "比较两段文字的内容使用 equals。双等号 == 比较两个引用是否指向同一个对象，有时相同文字恰好共享对象，会让错误写法看起来也能用。示例中的 new String 创建另一份文字对象，用来帮助你观察这个区别。",
        "substring(begin, end) 包含起点，不包含终点，位置从零开始；越过范围会报错。strip 会去掉首尾符合空白规则的字符，replace 可替换指定内容，contains 判断是否包含一段文字。处理用户输入时，先明确要保留什么，再选方法。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        String a = \"Java\";\n        String b = new String(\"Java\");\n        System.out.println(a == b);\n        System.out.println(a.equals(b));\n        String text = \"  Java 学习  \";\n        text = text.strip();\n        System.out.println(text);\n        System.out.println(text.substring(0, 4));\n        System.out.println(text.replace(\"学习\", \"练习\"));\n        System.out.println(text.contains(\"Java\"));\n    }\n}",
      "exampleNote": "保存为 Main.java，以 JDK 17 或更新版本运行。依次输出 false、true、Java 学习、Java、Java 练习、true。strip 的返回值重新赋给了 text，才保留整理后的文字。",
      "quiz": {
        "question": "已经调用 text.strip()，为什么原变量仍可能带着首尾空格？",
        "choices": [
          "String 方法会随机失效",
          "没有把返回的新字符串保存下来",
          "strip 只能删除文字中间的空格"
        ],
        "answer": 1,
        "explanation": "String 的内容不会原地改变。可以写 text = text.strip(); 保存新结果。"
      },
      "practice": {
        "title": "按内容比较两个名字",
        "description": "first 和 second 是两个文字变量。补齐方法名，比较内容是否相同。",
        "template": "String first = \"小禾\";\nString second = new String(\"小禾\");\nSystem.out.println(first.___(second));",
        "answers": [
          "equals"
        ],
        "explanation": "equals 比较字符串内容。这里填 == 既不符合方法调用结构，也不能完成要求的内容比较。Java 方法名区分大小写。"
      },
      "check": {
        "title": "截取开头四个字符",
        "description": "从 phrase 的开头取出 Java，填写完整的截取表达式。",
        "template": "String phrase = \"Java 学习\";\nString language = ___;\nSystem.out.println(language);",
        "answers": [
          "phrase.substring(0, 4)"
        ],
        "explanation": "位置 0、1、2、3 是 Java 四个字符。结束位置 4 不包含在结果中，写到 3 会少一个字母。"
      },
      "lab": {
        "title": "整理一份姓名输入",
        "steps": [
          "运行完整示例，观察 == 与 equals 的两个不同结果。",
          "把 text 的初值改为 \"  小禾  \"。暂时删掉从 text = text.strip(); 到 main 末尾的输出语句，包括 substring(0, 4)，保留右大括号。分别打印 \"[\" + text.strip() + \"]\" 和 \"[\" + text + \"]\"。",
          "再执行 text = text.strip();，打印 text.equals(\"小禾\") 和 \"Lin\".equals(\"lin\")。要恢复 substring(0, 4)，请先改回长度至少为 4 的文字。"
        ],
        "verify": "方括号先圈出 [小禾]、[  小禾  ]，重新赋值后两次比较为 true、false。两个字的姓名只有两个 UTF-16 单元，结束下标 4 会越界。"
      },
      "takeaway": "字符串操作返回新结果，比较内容使用 equals，截取范围包含起点而不包含终点。"
    },
    {
      "title": "把多段文字组成一份报告",
      "objective": "使用 StringBuilder 逐步拼接内容，并用格式化模板生成整齐输出。",
      "paragraphs": [
        "只拼接几段文字时，使用加号很直观。需要在循环中不断补充内容时，可以用 StringBuilder 保存正在形成的结果。append 会把新内容加入同一个构建器，最后调用 toString 得到普通 String；不要把构建过程和最终结果混在一起。",
        "列表输出常见的问题是多一个分隔符。可以在加入第二项及后面的项之前放分隔符：下标 i 大于零时，前面已经处理过至少一项，即使第一项是空串也不例外。这个判断让零项、一项和多项都能沿用同一套流程，比生成完再盲目删除最后一位更稳妥。",
        "String.format 把模板与数据分开：%s 放文字，%d 放整数，%% 显示百分号。占位符的数量和类型要与后面的参数对应，缺少参数或把小数交给整数占位符可能报错。固定模板里先写什么，最终报告就按那个顺序显示。"
      ],
      "example": "public class Main {\n    public static void main(String[] args) {\n        String[] topics = {\"变量\", \"循环\", \"数组\"};\n        StringBuilder report = new StringBuilder();\n        for (int i = 0; i < topics.length; i++) {\n            if (i > 0) {\n                report.append(\"、\");\n            }\n            report.append(topics[i]);\n        }\n        String line = String.format(\"已学 %d 项：%s\",\n                topics.length, report.toString());\n        System.out.println(line);\n    }\n}",
      "exampleNote": "保存为 Main.java。预期输出“已学 3 项：变量、循环、数组”。分隔符在第二项开始加入，因此结果的首尾都没有多余的顿号。",
      "quiz": {
        "question": "生成逗号分隔的列表时，哪种安排能避免结尾多一个逗号？",
        "choices": [
          "每加入一项，无条件追加逗号",
          "只有列表已经有内容时，才在下一项之前追加逗号",
          "只在循环全部结束后添加一个逗号"
        ],
        "answer": 1,
        "explanation": "在第二项及以后之前加入分隔符，就能把分隔符放在相邻两项之间。"
      },
      "practice": {
        "title": "把当前项目加入清单",
        "description": "分隔符逻辑已准备好，补齐把 item 追加到 builder 的语句，不填写末尾分号。",
        "template": "String[] items = {\"Java\", \"数组\"};\nStringBuilder builder = new StringBuilder();\nfor (String item : items) {\n    if (builder.length() > 0) builder.append(\", \");\n    ___;\n}\nSystem.out.println(builder.toString());",
        "answers": [
          "builder.append(item)"
        ],
        "explanation": "item 是这一轮的数组元素，不带引号。builder.append(\"item\") 会追加固定文字 item，无法生成题目中的项目清单。"
      },
      "check": {
        "title": "用模板显示学习天数",
        "description": "填写完整格式化表达式，生成“小禾学习了 5 天”。模板中的空格也属于输出内容。",
        "template": "String name = \"小禾\";\nint days = 5;\nString message = ___;\nSystem.out.println(message);",
        "answers": [
          "String.format(\"%s学习了 %d 天\", name, days)"
        ],
        "explanation": "%s 对应 name，%d 对应整数 days，按从左到右的顺序提供参数。占位符写在格式字符串里，实际变量放在引号外。"
      },
      "lab": {
        "title": "生成课程学习清单",
        "steps": [
          "运行示例，检查三项课程之间的分隔符。",
          "分别试空数组、单项数组，再让第一项为空字符串、第二项为“循环”。只要保留空项，最后一组也须有一个顿号。",
          "加入自己的学习项目，修改格式化模板，输出项目数量和完整清单。"
        ],
        "verify": "零项、一项和多项都能完成拼接；数量来自数组长度，文字之间有分隔符，首尾没有多余分隔符。"
      },
      "takeaway": "循环拼接先处理分隔符，再追加当前项；格式化占位符与参数逐个对应。"
    },
    {
      "title": "字符数量、编码与文字统计器",
      "objective": "区分字符串长度、Unicode 码点数量和 UTF-8 字节数量，完成第一阶段文字统计实验。",
      "paragraphs": [
        "电脑里的文字需要一种表示方法。Java String 的 length 统计 UTF-16 代码单元，常见汉字通常占一个，部分表情符号占两个。屏幕上看到的 A 加一个笑脸，length 可能是三，因此它不总等于人眼看到的字符数量。",
        "codePointCount 可以统计 Unicode 码点，但一个看起来完整的图形仍可能由多个码点组合。先明确产品想统计的是代码单元、码点还是可见字符，再选择方法。本节只比较前两种，不用简单的 length 宣称已经实现了所有语言的字数统计。",
        "把字符串写入文件或通过网络传送时，通常要转换成字节。UTF-8 中不同文字占用的字节数可能不同，读取时应采用写入时相同的编码。明确传入 StandardCharsets.UTF_8，比依赖不同电脑的默认设置更容易得到一致结果。"
      ],
      "example": "import java.nio.charset.StandardCharsets;\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"A😀\";\n        int units = text.length();\n        int points = text.codePointCount(0, text.length());\n        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);\n        String restored = new String(bytes, StandardCharsets.UTF_8);\n        System.out.println(units);\n        System.out.println(points);\n        System.out.println(bytes.length);\n        System.out.println(text.equals(restored));\n    }\n}",
      "exampleNote": "把完整代码保存为 UTF-8 的 Main.java，再编译运行。预期依次输出 3、2、5、true：这是代码单元数、码点数、UTF-8 字节数与还原后的内容比较。",
      "quiz": {
        "question": "对示例中的 \"A😀\"，哪句话是正确的？",
        "choices": [
          "length、码点数和 UTF-8 字节数一定相同",
          "length 为 3，但码点数为 2，不能把二者混为一谈",
          "一个 Unicode 码点永远就是一个人眼可见字符"
        ],
        "answer": 1,
        "explanation": "笑脸在 UTF-16 中使用两个代码单元，在这个例子中是一个码点；复杂组合字符又可能包含多个码点。"
      },
      "practice": {
        "title": "明确按 UTF-8 编码",
        "description": "补齐字符集常量，得到指定编码的字节数组。已给出所需 import。",
        "template": "import java.nio.charset.StandardCharsets;\n// 以下语句放在 main 内\nString text = \"你好\";\nbyte[] bytes = text.getBytes(___);\nSystem.out.println(bytes.length);",
        "answers": [
          "StandardCharsets.UTF_8",
          "java.nio.charset.StandardCharsets.UTF_8"
        ],
        "explanation": "传入 UTF_8 常量明确选择 UTF-8 编码。不能填字符串 \"UTF_8\" 来代替这个常量；这与传入字符集对象不是同一种写法。"
      },
      "check": {
        "title": "统计整个字符串的码点",
        "description": "填写表达式，统计 message 的完整范围，预期结果为 2。",
        "template": "String message = \"A😀\";\nint count = ___;\nSystem.out.println(count);",
        "answers": [
          "message.codePointCount(0, message.length())"
        ],
        "explanation": "起点是零，终点是字符串的完整 length，终点不包含在范围内。message.length() 自身得到的是三个代码单元，不是本题要求的两个码点。"
      },
      "lab": {
        "title": "第一阶段作品：多行文字统计报告",
        "steps": [
          "运行完整示例，核对 3、2、5、true 四项结果，再分别替换成“Java”和“你好”。",
          "创建 String[] texts = {\"Java\", \"你好\", \"A😀\"};，用增强 for 对每项统计 length、码点数和 UTF-8 字节数。",
          "用 String.format 和 StringBuilder 生成三行报告，每行包含原文和三项数量；再对每项做 UTF-8 往返转换并用 equals 检查内容是否相同。"
        ],
        "verify": "报告中 Java 为 4/4/4、你好为 2/2/6、A😀 为 3/2/5，三个往返内容比较都为 true；你能解释三种数量分别在统计什么。"
      },
      "takeaway": "先定义要统计什么，再选择 length、码点计数或明确编码后的字节长度。"
    }
  ]
}
];
