export default {
  "J03-1": {
    "subtitle": "先分清整数、小数、字符和真假，再动手选类型。",
    "objective": "能给人数、小数、字母和真假各选一种合适的写法。",
    "paragraphs": [
      "整数一般用 int；特别大的整数用 long，数字末尾加 L。",
      "小数先用 double；使用 float 时，数字末尾要加 F。",
      "字符用 char，放在单引号里；真假用 boolean，只能是 true 或 false。"
    ],
    "teachingExample": "        int students = 360;\n        long visits = 3000000000L;\n        float temperature = 26.5F;\n        double average = 88.25;\n        char grade = 'A';\n        boolean open = true;",
    "tokens": [
      [
        "int students = 360;",
        "建一个叫 students 的整数变量，先存 360；students 是程序给人数起的名字。"
      ],
      [
        "3000000000L",
        "这个整数超过 int 能保存的最大值，末尾的 L 表示按 long 类型写这个数。"
      ],
      [
        "26.5F",
        "F 表示这个小数按 float 类型写；本例打印 temperature 时得到 26.5。"
      ],
      [
        "char grade = 'A';",
        "grade 保存字母 A；这里的单引号包住 char 的内容。"
      ],
      [
        "boolean open = true;",
        "open 保存真值 true；若换成 false，最后一行冒号右侧就变成 false。"
      ]
    ],
    "terms": [
      ["int 与 long", "都是保存整数的类型。int 范围是 −2³¹ 到 2³¹−1；3000000000 超出了这个范围，要写成 long visits = 3000000000L;。"],
      ["double 与 float", "都是保存小数的类型。float 通常约有 6～7 位有效数字，double 约有 15～16 位；有效数字从第一个非零数字开始数，不是小数点后的位数。\n\nfloat 的最大有限值约为 3.4×10³⁸，double 约为 1.8×10³⁰⁸。\n\n一般先用 double；float 小数要加 F，例如 26.5F。它们都不能精确保存所有小数。"],
      ["char（字符类型）", "本例用来保存字母 A，写在英文单引号里，例如 char grade = 'A';。常见汉字也能这样写；表情的写法以后再学。"],
      [
        "数据类型",
        "就是变量能保存哪类内容的规定，例如 int students 保存整数，boolean open 保存真假。"
      ],
      [
        "字面量",
        "就是直接写在代码里的固定值，例如 360、26.5F、'A' 和 true。"
      ],
      [
        "布尔值",
        "就是 true 或 false 这两种值之一，例如 open 现在是 true。"
      ],
      [
        "变量名",
        "就是给一个变量起的名字，例如 students；后续写 students 就是在使用它保存的人数。"
      ],
      [
        "小驼峰命名",
        "就是第一个单词小写，后面各单词首字母大写；本例 students 只有一个单词，若名字是 studentCount，就读作学生数量。"
      ],
      [
        "程序框架",
        "就是平台预先搭好的代码外壳，本例 public class Main 和它里面的 main 已准备好；现在先只改 main 大括号中间的指令，不用背下整个外壳。"
      ],
      [
        "main 方法",
        "就是这个练习程序启动后首先进入的一组指令，本例从 byte level = 3 开始，按书写顺序执行到最后一条 println。"
      ],
      [
        "编译",
        "就是先检查并翻译 Java 代码；例如把本例存为 Main.java 后，要先编译通过，才运行并看到四行输出。"
      ]
    ]
  },
  "J03-2": {
    "subtitle": "先看参与计算的类型，想保留小数就要在除法前转换。",
    "objective": "能让五除以二得到 2.5，并说明为什么转换要放在除法前。",
    "paragraphs": [
      "斜杠 / 两边都是整数时，商只取整数部分。5 / 2 得 2，−5 除以 2 得 −2。把 5 / 2 的结果存进 double，存进去的是已经算好的 2，写成小数就是 2.0。",
      "设 total 是整数 5，count 是整数 2。写 (double) total / count，就先把 total 的值转成 5.0。除法看到一边是 double，也把另一边当作 2.0 来算，结果就是 2.5。",
      "加法和乘法也需要看参与计算的两个数。担心两个 int 相加会超出范围时，写数值可以用 2_000_000_000L + 2_000_000_000。若是两个变量相加，就写 (long) a + b。两种写法都让加法这一步按 long 来算。"
    ],
    "teachingExample": "        double first = total / count;\n        double second = (double) total / count;\n        double third = (double) (total / count);\n        long large = 2000000000L + 2000000000L;",
    "tokens": [
      [
        "total / count",
        "这里是两个 int 相除：5 除以 2 先得到整数 2，小数部分被舍去。"
      ],
      [
        "(double) total",
        "先把 total 的值按 double 使用；它后面的除法因此能得到 2.5。"
      ],
      [
        "(double) (total / count)",
        "先完成内层整数除法，再转换结果；已经丢掉的 0.5 不会回来。"
      ],
      [
        "2000000000L + 2000000000L",
        "两个数都按 long 计算，能得到 4000000000；只把接收结果的变量写成 long 并不够。"
      ],
      [
        "double first",
        "first 能保存小数，但它无法改变右侧表达式已经采用的计算规则。"
      ]
    ],
    "terms": [
      [
        "表达式",
        "就是能算出结果的一段代码，例如 total / count 算出 2。"
      ],
      [
        "整数除法",
        "就是两边都是整数类型时采用的除法，向零舍去小数部分；本例 5 / 2 得到 2。"
      ],
      [
        "类型转换",
        "就是把一个值按另一种类型使用，例如 (double) total 把 5 按 5.0 使用。"
      ],
      [
        "运算提升",
        "就是运算前按规则转换参与计算的类型，例如 total 转成 double 后，count 也按 double 参与除法。"
      ],
      [
        "溢出",
        "就是整数运算的结果超出所用类型的范围；本例最后一行若删去两个 L，相加会在 int 范围内出错，即使 large 是 long 也救不回正确值。"
      ]
    ]
  },
  "J03-3": {
    "subtitle": "转换类型前看看数值，别把丢小数和越界当成四舍五入。",
    "objective": "能预测把 89.9 和 130 转成整数后会出现什么结果。",
    "paragraphs": [
      "把 int 的 120 放进 long，值还是 120；这次不用手写转换。",
      "(int) 89.9 得到 89，只是去掉小数；负数也向零靠近，不是四舍五入。",
      "byte 只能存 -128 到 127；把 130 硬转成 byte 会变成 -126，先查范围再转。",
      "double 存许多小数时只能存近似值；0.1 + 0.2 与 0.3 并不完全相等。"
    ],
    "teachingExample": "        long expanded = items;\n        double score = 89.9;\n        int truncated = (int) score;\n        byte narrowed = (byte) 130;\n        double approximate = 0.1 + 0.2;",
    "tokens": [
      [
        "long expanded = items;",
        "把 items 中的 120 放进 long；这个具体整数能原样保存。"
      ],
      [
        "(int) score",
        "舍去 89.9 的小数部分，得到 89；这不是四舍五入。"
      ],
      [
        "(byte) 130",
        "130 超出 byte 范围，强制转换后成为 -126；不能拿强制转换代替范围检查。"
      ],
      [
        "0.1 + 0.2",
        "这里用近似保存的小数参与计算，结果不是精确的十进制 0.3。"
      ],
      [
        "approximate == 0.3",
        "比较两边数值是否完全相等；这次结果是 false。"
      ]
    ],
    "terms": [
      [
        "自动转换",
        "就是不用手写目标类型的转换，例如 long expanded = items。"
      ],
      [
        "强制转换",
        "就是写出括号和目标类型来转换值，例如 (int) score。"
      ],
      [
        "范围",
        "就是能保存的数值上下限，例如 byte 只能保存 -128 到 127。"
      ],
      [
        "精度",
        "就是数值能保存得多准确，例如 double 不能精确保存本例的 0.1。"
      ],
      [
        "截去小数",
        "就是直接舍去小数部分并向零靠近，例如 (int) 89.9 得到 89。"
      ]
    ]
  },
  "J04-1": {
    "subtitle": "从一段文字里依次读出整数，再用它们算票价。",
    "objective": "用 Scanner 按顺序读数，知道什么时候会停下来。",
    "paragraphs": [
      "Scanner 是 Java 用来读数据的工具。网页里的示例如果写着 new Scanner(System.in)，就从运行区的输入框读。System.in 叫标准输入，在终端里通常接键盘，也能接文件。换成 new Scanner(\"7 12\")，就只读这段写好的文字。",
      "准备工作有两行。在 class 前面写 import java.util.Scanner;，让编译器知道你说的是哪个 Scanner。在 main 里写 Scanner in = new Scanner(System.in);，这才有了一个可以使用的读取工具。",
      "按默认规则，Scanner 用空白分开一段段文字。每一段叫一个词，也叫 token。nextInt() 会跳过前面的空白，把下一个词读成 int。拿到这个整数后就能直接参与计算。",
      "读完 7 的时候，读取位置刚好停在 7 后面。第二次调用会先跨过空白再读 12。把中间的空格换成制表符、换行，甚至多留几个空行，读到的两个数都一样。",
      "用键盘输入时，运行到 nextInt() 可能要等一会儿。程序可以先显示“请输入人数”，等你输入数字、按回车提交。若数据已经写在 Scanner 的字符串里，就不用等键盘了。",
      "in.close() 表示这份输入用完了。连接 System.in 时，关闭扫描器也会关掉标准输入。如果后面还要读姓名，就沿用这个 in，等全部读完再关。",
      "让 nextInt() 读“七”、3.5，或超过 int 范围的大数，都会遇到 InputMismatchException，意思是下一项和要求的类型不匹配。出问题的词还在，处理完异常立刻重读就会再次遇到它。",
      "固定字符串已经读完，再读就会遇到 NoSuchElementException，意思是没有下一项。可以先用 hasNextInt() 看下一项能否读成整数。第 5、6 章学过条件和循环后，就可以根据检查的结果决定要不要请用户重输。"
    ],
    "teachingExample": "        Scanner input = new Scanner(\"18 3\");\n        int age = input.nextInt();\n        int tickets = input.nextInt();\n        int total = tickets * 20;",
    "tokens": [
      [
        "import java.util.Scanner;",
        "告诉 Java 这份代码要使用名为 Scanner 的读取工具，后面就能直接写 Scanner。"
      ],
      [
        "new Scanner(\"18 3\")",
        "准备一个读取工具，数据来自引号内的固定文字 18、空格、3。"
      ],
      [
        "input.nextInt()",
        "读到下一个小段并尝试转成整数；本例第一次得到 18，第二次得到 3。"
      ],
      [
        "tickets * 20",
        "把张数乘以每张 20 元，3 张得到 60。"
      ],
      [
        "input.close()",
        "结束这个工具的读取工作；不是再读一个数字。"
      ]
    ],
    "conceptDefinitions": [
      [
        "从哪里读",
        "先告诉程序，数据放在哪里。",
        0
      ],
      [
        "一次读一个整数",
        "每读完一个数，就从新位置继续。",
        2
      ],
      [
        "等输入时会怎样",
        "让用户先看到提示，再等他输入。",
        4
      ],
      [
        "什么时候读不到",
        "区分读到的内容不对和没有内容可读。",
        6
      ]
    ],
    "expectedOutput": "年龄：18\n张数：3\n总价：60\n",
    "walkthrough": [
      "先准备好读取工具。位置在整段文字的开头。",
      "第一次读到 18，保存到 age。读的位置现在停在 18 后面。",
      "第二次先跳过空格，再读到 3，放进 tickets。现在已经读到末尾。",
      "这行只算票价，不再读取。3 张乘每张 20 元，得到 60 元。"
    ],
    "variation": {
      "from": "new Scanner(\"18 3\")",
      "to": "new Scanner(\"20 2\")",
      "output": "年龄：20\n张数：2\n总价：40\n",
      "explanation": "只改输入，读取顺序相同。第二个数变成 2，因此总价变为 40。"
    },
    "lab": {
      "title": "区分成功、格式错误和输入用完",
      "steps": [
        "运行示例，确认能读出两个整数。",
        "把固定文字改为 \"18 三\"，观察第二次读取出现 InputMismatchException；再改为 \"18\"，观察 NoSuchElementException。",
        "在本地把读取器的来源换成 System.in，在读取前写一行输入提示。分别试一次同一行输入两个数、分两行输入两个数。"
      ],
      "verify": "能解释格式错误、输入结束与等待输入的区别。两个合法整数分在同一行或两行都能读出。"
    },
    "knowledgeFirst": true,
    "solvedExample": "从输入中读出年龄和张数，计算票价"
  },
  "J04-2": {
    "subtitle": "完整读下姓名这一行，再把年龄文字整理成能计算的数。",
    "objective": "知道什么时候读一小段，什么时候把一整行留下来。",
    "paragraphs": [
      "如果 Wang 和 Fang 是两个人的姓，用两次 next() 正合适。它先跳过前面的空白，再取一个词，所以第一次拿到 Wang，第二次拿到 Fang。",
      "按词读取时还可以指定要什么类型。nextInt() 读整数，nextDouble() 读小数，next() 则原样交回这个词的文字。例如 007 用 next() 读，开头的两个零还在。",
      "如果 Wang Fang 是一个人的全名，就从行首调用 nextLine()。它从当前位置一直读到行尾，保留中间的空格，再越过行末的换行标记。",
      "假设已经用 next() 取走了 Wang，再用 nextLine()，得到的是 \" Fang\"，最前面有一个空格。要是当前位置正好贴着换行，得到的就是空字符串 \"\"。两种结果都不含换行标记。",
      "读到 \" 25 \" 后，想给这个数加 1，可以分两步写。String clean = line.strip(); 把两头空白去掉，得到 \"25\"。再写 int n = Integer.parseInt(clean);，就有了能参与计算的整数 25。",
      "Integer.parseInt 要求整段文字能表示一个 int。数字前面可以有一个正号或负号，数值要在 int 范围内。\"25岁\"、\"3.5\" 和 \"\" 都会引起 NumberFormatException。这说明读取文字已经成功，卡在了转换这一步。",
      "字符串的 length() 能帮你分辨看上去都像空白的内容。\"\" 的长度是 0，\" \" 的长度是 1。Wang Fang 中间的空格也算在内，长度是 9。",
      "length() 数的是 Java 存放文字用的基本单位，叫 UTF-16 代码单元。常用汉字、英文字母、普通空格一般各占一个单位，有些表情占两个。第 9 章会用同一段文字比较几种数法。"
    ],
    "teachingExample": "        String name = input.nextLine();\n        String ageText = input.nextLine();\n        int age = Integer.parseInt(ageText.strip());\n        System.out.println(name);",
    "tokens": [
      [
        "input.nextLine()",
        "读取当前位置到这一行结束之前的内容，并走过行尾；姓名中的空格会保留。"
      ],
      [
        "\"Lin Mei\\n 21 \\n\"",
        "\\n 在这段代码文字里表示换行，因此工具会先读姓名行，再读年龄行。"
      ],
      [
        "ageText.strip()",
        "得到去掉首尾空白的新文字，例如 \" 21 \" 变成 \"21\"；姓名中间的空格不是这里要去掉的内容。"
      ],
      [
        "Integer.parseInt(...)",
        "把括号里的整数文字转成 int，例如 \"21\" 变成可以参加计算的 21。"
      ],
      [
        "name.length()",
        "数 name 占用的文字单位，本例七个单位包括姓名中间的一个空格。"
      ]
    ],
    "conceptDefinitions": [
      [
        "按一小段读",
        "适合用空格分开的单独项目。",
        0
      ],
      [
        "把这一行读完",
        "一行里有空格，也能完整留下。",
        2
      ],
      [
        "让数字文字可以计算",
        "先清理两头的空白，再把文字变成数。",
        4
      ],
      [
        "看看文字有没有内容",
        "空文字的长度是零，空格也占长度。",
        6
      ]
    ],
    "expectedOutput": "Lin Mei\n21\n7\n",
    "walkthrough": [
      "准备好两行输入。第一行是姓名，第二行是年龄文字。",
      "第一次读完姓名这一行，名字中间的空格也保留下来。",
      "第二次读完年龄行。刚读到的仍是文字，带着两头的空格。",
      "先去掉年龄文字两端的空格，再转成整数 21。这一步没有再读输入。"
    ],
    "variation": {
      "from": "Lin Mei",
      "to": "Li An",
      "output": "Li An\n21\n5\n",
      "explanation": "换了姓名，整行仍被保留，长度变成 5；年龄的读取和转换不受影响。"
    },
    "knowledgeFirst": true,
    "solvedExample": "读出完整姓名，把年龄文字转成整数"
  },
  "J04-3": {
    "subtitle": "读完数字再读整行时，先认清读取工具停在了哪里。",
    "objective": "本节讲解 Scanner 如何读取整数与整行文本，以及两种读法衔接时的换行问题。",
    "conceptOverview": false,
    "paragraphs": [
      "nextInt() 会跨过前面的空白，找到下一个整数，读完就停在数字后面。nextLine() 则从当前的位置开始，把本行剩余的文字全部交回来，再越过行尾。两种方法从同一处出发，停下来的地方不同。",
      "数字后面立刻换行时，从当前位置到行尾一个字符也没有，nextLine() 就交回长度为 0 的字符串。如果第一行写的是“18 备注”，它会交回 \" 备注\"，包括前面那个空格。",
      "年龄、姓名各占一行时，有两种读法。可以像上面那样读三次。也可以统一读两行：int age = Integer.parseInt(in.nextLine().strip()); 读年龄，String name = in.nextLine(); 读姓名。后一种写法和输入的两行正好对应。"
    ],
    "conceptExamples": [
      [{
        "code": "Scanner input = new Scanner(\"18\\n25\\n\");\nint first = input.nextInt();  // 得到 18，停在换行前\nint second = input.nextInt(); // 跳过换行，得到 25"
      }],
      [{
        "code": "Scanner input = new Scanner(\"18\\n小林\\n\");\nint age = input.nextInt();        // 得到 18，停在换行前\nString rest = input.nextLine();  // 得到 \"\"，现在才走到第二行\nString name = input.nextLine();  // 读到姓名 \"小林\""
      }],
      [{
        "label": "读完数字，再读过行尾",
        "code": "Scanner input = new Scanner(\"18\\n小林\\n\");\nint age = input.nextInt();\ninput.nextLine();                // 不需要第一行的剩余文字，读到下一行\nString name = input.nextLine();  // 读到姓名 \"小林\""
      }, {
        "label": "两项都按行读",
        "code": "Scanner input = new Scanner(\" 18 \\n小林\\n\");\nString firstLine = input.nextLine();           // 读完第一行，得到 \" 18 \"\nint age = Integer.parseInt(firstLine.strip()); // 去掉两头空格，转成整数 18\nString name = input.nextLine();                // 读到姓名 \"小林\""
      }]
    ],
    "teachingExample": "        int age = input.nextInt();\n        String remaining = input.nextLine();\n        String name = input.nextLine();\n        System.out.println(age);\n        System.out.println(\"剩余长度：\" + remaining.length());\n        System.out.println(name);",
    "tokens": [
      [
        "new Scanner(\"18\\n小林\\n\")",
        "固定输入分成两行：第一行 18，第二行小林；每行后面都有换行记号。"
      ],
      [
        "int age = input.nextInt();",
        "取出整数 18；不会顺便完成紧接着的整行读取。"
      ],
      [
        "String remaining = input.nextLine();",
        "取第一行还没读完的内容；18 后面马上是行尾，所以得到空字符串。"
      ],
      [
        "String name = input.nextLine();",
        "继续读取下一行，才得到姓名小林。"
      ],
      [
        "remaining.length()",
        "检查剩余文字的长度，本例是 0；不是数字 18 的位数。"
      ]
    ],
    "conceptDefinitions": [
      [
        "按数字读取与按行读取",
        "nextInt() 读一个整数，nextLine() 读当前行的剩余内容。",
        0
      ],
      [
        "什么时候会读到空字符串",
        "数字后面紧接换行时，第一次 nextLine() 会得到空字符串。",
        1
      ],
      [
        "连续读取年龄和姓名",
        "确认每项各占几行，再决定如何读过数字所在行。",
        2
      ]
    ],
    "expectedOutput": "18\n剩余长度：0\n小林\n",
    "walkthrough": [
      "输入有两行。先看读的位置在哪里，再预测每次会拿到什么。",
      "nextInt() 读出年龄。现在还在第一行，数字后面的换行没走过去。",
      "第一次 nextLine() 发现第一行已经没有文字，拿到空文字。位置现在才走到第二行开头。",
      "第二次 nextLine() 从第二行读出完整名字。"
    ],
    "variation": {
      "from": "18\\n小林\\n",
      "to": "18 附注\\n小林\\n",
      "output": "18\n剩余长度：3\n小林\n",
      "explanation": "空格与「附注」占三个位置，第一次 nextLine() 原样取得它们；第二次仍读取下一行。"
    },
    "writing": {
      "title": "读取活动人数和完整名称",
      "description": "用 Scanner 从 System.in 读两整行。第一行是人数，去掉两端空白后转成整数。第二行是活动名称，要保留名称中间的空格。输出“人数:活动名称”，用英文冒号连接。\n下方显示第一组输入的结果。第二组的名称里有空格，例如“Java 学习小组”应当完整保留。",
      "starter": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n    }\n}\n",
      "scaffoldNote": "已导入 Scanner。在 main 里处理两行输入。",
      "stdin": "6\n算法练习\n",
      "target": "6:算法练习\n",
      "verificationCases": [
        {
          "stdin": "  12  \nJava 学习小组\n",
          "target": "12:Java 学习小组\n"
        }
      ],
      "hints": [
        "先确定每一项各占几行。",
        "两次使用 nextLine()，第一行才需要处理首尾空白。",
        "把第一行 strip() 后转为 int，再用冒号连接它和原样读到的名称。"
      ],
      "requirements": [
        {
          "any": [
            "in"
          ],
          "message": "请从 System.in 读取测试输入。"
        },
        {
          "any": [
            "nextLine"
          ],
          "message": "请按行读取，保留活动名称中间的空格。"
        },
        {
          "any": [
            "parseInt",
            "valueOf"
          ],
          "message": "请先把人数文字转换成整数。"
        }
      ],
      "explanation": "两次 nextLine() 分别取得人数行和活动名称行。只清理并转换第一行，活动名称中的空格保持原样。",
      "answer": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(System.in);\n        int count = Integer.parseInt(input.nextLine().strip());\n        String activity = input.nextLine();\n        System.out.println(count + \":\" + activity);\n    }\n}\n"
    },
    "knowledgeFirst": true,
    "solvedExample": "读完年龄后，怎样读到下一行的姓名？"
  },
  "J05-1": {
    "subtitle": "让真假判断决定执行哪一组代码，再接着往下运行。",
    "objective": "能根据年龄选择票种，并判断大括号里的哪些输出会执行。",
    "paragraphs": [
      "age >= 18 包含刚好 18 岁的情况；本例 adult 保存 true。",
      "if 条件为 true 就执行它的大括号，否则执行 else；本例只走成年票路线。",
      "大括号把同一路线的几条语句放在一起；写在整个选择后面的“判断完成”都会执行。"
    ],
    "teachingExample": "        int age = 18;\n        boolean adult = age >= 18;\n        if (adult) {\n            System.out.println(\"成年票\");\n            System.out.println(\"请核对证件\");\n        } else {",
    "tokens": [
      [
        "age >= 18",
        "判断年龄是否大于或等于 18；等于 18 也满足要求。"
      ],
      [
        "boolean adult",
        "用 adult 保存真假，本例保存 true。"
      ],
      [
        "if (adult)",
        "adult 为 true 时，执行紧随其后的大括号中的输出。"
      ],
      [
        "else",
        "前面的条件为 false 时才选这条路线，本例不会输出未成年票。"
      ],
      [
        "System.out.println(\"判断完成\");",
        "这条语句在整个选择后面，本例的第三行输出来自这里。"
      ]
    ],
    "terms": [
      [
        "条件",
        "就是一个真假问题，例如 age >= 18。"
      ],
      [
        "布尔值",
        "就是 true 和 false 两种值之一，本例 adult 为 true。"
      ],
      [
        "分支",
        "就是条件决定的一条执行路线，例如成年票路线和未成年票路线。"
      ],
      [
        "代码块",
        "就是大括号包住的一组语句，例如成年路线中的两条 println。"
      ]
    ]
  },
  "J05-2": {
    "subtitle": "按顺序选中一个评价，再用前面的条件挡住除以零。",
    "objective": "能选出 85 分对应的评价，并说明人数为零时为什么不会做除法。",
    "paragraphs": [
      "if、else if 按顺序检查，选中一条就结束选择；85 分只打印“达标”。",
      "&& 两边都真才算真；左边已经为 false，右边就跳过，不再计算。",
      "先判断 count != 0，再写除法；人数为 0 时跳过右边，避免除以零。",
      "放在 && 右边的输出或修改，也可能被跳过；需要每次做的事，别放在这里。"
    ],
    "teachingExample": "        boolean highAverage = count != 0 && 100 / count > 80;\n        System.out.println(highAverage);",
    "tokens": [
      [
        "else if (score >= 60)",
        "前一个至少 90 的条件不满足时才检查这里；85 会选中这一条路线。"
      ],
      [
        "count != 0",
        "判断人数是否不是零，本例人数为零，所以得到 false。"
      ],
      [
        "&&",
        "两边都真才真；左边为 false 时，右边完全不计算。"
      ],
      [
        "100 / count > 80",
        "右侧先除法再比较；本例因为短路没有执行它。"
      ],
      [
        "highAverage",
        "保存最终的真假结果，按小驼峰写成 high 加 Average；这次打印 false。"
      ]
    ],
    "terms": [
      [
        "多分支",
        "就是按次序检查多条路线，例如先查至少 90，再查至少 60。"
      ],
      [
        "短路",
        "就是左边已能决定结果便跳过右边，例如 false && 后面的除法不会发生。"
      ],
      [
        "逻辑与",
        "就是两项条件都成立才算成立，写成 &&；本例整体为 false。"
      ],
      [
        "副作用",
        "就是求结果以外还产生可观察的变化，例如本例 println 会输出文字。"
      ],
      [
        "小驼峰命名",
        "就是第一个单词小写，后面单词首字母大写，例如 highAverage 中 Average 的 A 大写。"
      ]
    ]
  },
  "J05-3": {
    "subtitle": "按星期编号选择结果，看懂箭头和大括号怎样交回文字。",
    "objective": "能把星期编号 6 分到休息日，并看懂大括号里的 yield。",
    "paragraphs": [
      "switch 按编号选结果；case 6, 7 让 6 和 7 共用“休息日”这条路线。",
      "箭头后可以直接给出结果；需要先做几步时，就用大括号包起来。",
      "大括号里用 yield 交出结果；选完不会继续跑下一条 case，再把结果存到 kind。",
      "所有列出的编号都没匹配时走 default；本例用它得到“无效编号”。"
    ],
    "teachingExample": "            case 6, 7 -> {\n                String label = \"休息日\";\n                yield label;\n            }",
    "tokens": [
      [
        "switch (day)",
        "根据 day 的值选择对应选项，本例依据编号 6。"
      ],
      [
        "case 1, 2, 3, 4, 5",
        "这五个编号共用右边的工作日结果，逗号不是连续比较。"
      ],
      [
        "case 6, 7 ->",
        "编号为 6 或 7 时选中箭头右侧的代码，本例会走这里。"
      ],
      [
        "yield label;",
        "从当前 switch 代码块交出 label 保存的休息日，作为整个 switch 的结果。"
      ],
      [
        "default -> \"无效编号\"",
        "前面的编号都不匹配时使用这个结果，本例不走这里。"
      ]
    ],
    "terms": [
      [
        "switch 选择",
        "就是按一个值匹配列出的选项，例如编号 6 匹配 case 6, 7。"
      ],
      [
        "表达式",
        "就是能产生一个结果的代码，例如本例 switch 产生休息日这段文字。"
      ],
      [
        "yield",
        "就是从 switch 选项的大括号里交出结果，本例交出 label。"
      ],
      [
        "默认选项",
        "就是所有明确列出的选项都不符合时走的路线，本例写为 default。"
      ]
    ]
  },
"J06-1": {
  "subtitle": "跟着数字一轮轮加总，再比较先判断和先做一次的区别。",
  "objective": "能从 1 加到 4，并说明每次循环后 number 和 sum 怎么变化。",
  "paragraphs": [
    "while 每轮开始前先判断；number 不超过 4 才进入大括号，条件不满足就停。",
    "sum 从 0 开始，每轮加上当前 number；依次加 1、2、3、4，合计为 10。",
    "每轮结束用 number++ 加一，才能走向停止条件；离开本例循环时 number 已是 5。",
    "do-while 先做一轮再判断，所以至少执行一次；while 可能一次也不做。"
  ],
  "teachingExample": "        int sum = 0;\n        while (number <= 4) {\n            sum = sum + number;\n            System.out.println(\"加入：\" + number);\n            number++;\n        }",
  "tokens": [
    [
      "while (number <= 4)",
      "每轮开始前检查 number 是否不超过 4；为 false 时不再进入大括号。"
    ],
    [
      "sum = sum + number;",
      "先用旧 sum 加当前 number，再把新合计放回 sum，例如第二轮把 1 加 2 得到 3。"
    ],
    [
      "number++;",
      "把 number 加一，当前轮结束后才会用新的 number 检查下一轮。"
    ],
    [
      "do { attempts++; } while (false);",
      "先把 attempts 从 0 加到 1，再检查 false；注意这一写法最后有分号。"
    ],
    [
      "System.out.println(\"结束时：\" + number);",
      "离开循环后观察计数器，本例输出结束时：5。"
    ]
  ],
  "terms": [
    [
      "循环",
      "就是按规则重复执行一组代码，例如反复把 number 加入 sum。"
    ],
    [
      "循环体",
      "就是每轮重复执行的代码，本例 while 大括号内有加总、打印、加一三件事。"
    ],
    [
      "计数器",
      "就是记录轮次或当前编号的变量，本例 number 从 1 走到 5。"
    ],
    [
      "累加器",
      "就是保存逐次合计的变量，本例 sum 最终保存 10。"
    ],
    [
      "边界",
      "就是决定从哪里开始、在哪里停止的界限，例如本例从 1 开始，并把 4 也算进去。"
    ]
  ]
},
"J06-2": {
  "subtitle": "用一个循环逐个加数，分清跳过这一轮和立刻停下。",
  "objective": "能跟着 i 的变化，算出跳过 3、遇到 6 停下时的合计。",
  "paragraphs": [
    "for 括号里依次写开始值、继续条件、每轮更新；本例 i 从 1 开始，每轮加一。",
    "continue 跳过本轮剩下的代码；遇到 3 就不加总，但仍执行 i++，再检查下一轮。",
    "break 立刻结束当前循环；遇到 6 就停，不加 6，也不再更新 i。",
    "sum += i 把当前数加进合计；实际加入 1、2、4、5，最后得到 12。"
  ],
  "teachingExample": "            if (i == 6) {\n                break;\n            }\n            sum += i;\n        }\n        System.out.println(sum);",
  "tokens": [
    [
      "for (int i = 1; i <= 6; i++)",
      "先建整数 i 并存 1，每轮检查 i <= 6，正常结束一轮后执行 i++。"
    ],
    [
      "if (i == 3)",
      "检查当前数字是不是 3；满足时执行它里面的 continue。"
    ],
    [
      "continue;",
      "这次不做后面的加总，接着更新 i；本例因此漏过数字 3。"
    ],
    [
      "break;",
      "直接离开 for 循环；本例遇到 6 时，不加 6，也不开始下一轮。"
    ],
    [
      "sum += i;",
      "就是把当前 i 加进 sum，等价于这里的 sum = sum + i。"
    ]
  ],
  "terms": [
    [
      "for 循环",
      "就是把开始设置、继续条件和每轮更新写在一对括号里的循环，本例是从 i = 1 开始。"
    ],
    [
      "计数器",
      "就是记录当前编号的变量，本例 i 依次取到 1、2、3、4、5、6。"
    ],
    [
      "continue",
      "就是跳过当前一轮的剩余部分，本例用它跳过把 3 加进合计。"
    ],
    [
      "break",
      "就是结束离它最近的这一层循环，本例用它在加上 6 之前停下。"
    ],
    [
      "累加赋值",
      "就是算出合计后放回原变量，例如 sum += i 把 i 加入 sum。"
    ]
  ]
},
"J06-3": {
  "subtitle": "外面一层管行，里面一层管列，把六个位置分三行打印。",
  "objective": "能按三行两列打印位置，并数出最里面的输出一共执行六次。",
  "paragraphs": [
    "外层每开始一行，内层就从第一列重新开始；三行两列，最里面的输出共执行六次。",
    "<= 包含末尾编号；改成 < 就会少一行或一列，写条件时要想清楚最后一个数。",
    "print 打印后留在当前行；内层结束后再用 println() 换行，每行才有两个位置。"
  ],
  "teachingExample": "        for (int row = 1; row <= rows; row++) {\n            for (int column = 1; column <= columns; column++) {\n                System.out.print(row + \",\" + column + \" \");\n            }\n            System.out.println();\n        }",
  "tokens": [
    [
      "rows = 3",
      "保存总行数 3；外层的 row 会依次取 1、2、3。"
    ],
    [
      "columns = 2",
      "保存每行列数 2；每一行中 column 都会依次取 1、2。"
    ],
    [
      "int column = 1",
      "每次进入一行都重新执行这个开始设置，并非只在整个程序开头执行一次。"
    ],
    [
      "System.out.print(row + \",\" + column + \" \");",
      "把行号、逗号、列号和一个空格放在当前行，例如 1,1 后面跟一个空格。"
    ],
    [
      "System.out.println();",
      "不打印额外文字，只换行；位置在内层循环后面，所以每行换一次。"
    ]
  ],
  "terms": [
    [
      "嵌套循环",
      "就是把一个循环放进另一个循环，本例先按行重复，每行再按列重复。"
    ],
    [
      "外层循环",
      "就是包住另一个循环的循环，本例由 row 控制三行。"
    ],
    [
      "内层循环",
      "就是被包在里面的循环，本例由 column 控制每行两列。"
    ],
    [
      "边界",
      "就是起止编号及是否包含末尾的规定，本例 row <= rows 把第 3 行包括在内。"
    ],
    [
      "换行",
      "就是让后续输出从新的一行开始，例如每行末尾的空 println。"
    ]
  ]
},
"J07-1": {
  "subtitle": "把宽和高交给一个有名字的步骤，再接住它算出的面积。",
  "objective": "能把宽 3、高 4 交给 area，取回面积 12。",
  "paragraphs": [
    "area 把算面积的步骤放在一起；写 area(3, 4)，就用宽 3、高 4 计算。",
    "传入的值按位置交给 width 和 height；换成 area(2, 5)，就会重新计算。",
    "return 把结果交回并结束这次调用；两次得到 12 和 10，相加为 22。",
    "result 只在 area 里能用；外面要用 first、second 接住返回的结果。"
  ],
  "teachingExample": "    static int area(int width, int height) {\n        int result = width * height;\n        return result;\n    }",
  "tokens": [
    [
      "static int area(int width, int height)",
      "定义叫 area 的方法，接收两个 int，并交回一个 int；这里的 static 让 main 能直接按名字使用它。"
    ],
    [
      "width * height",
      "用收到的宽和高相乘，本例第一次算 3 * 4，第二次算 2 * 5。"
    ],
    [
      "return result;",
      "结束本次方法处理，并把 result 的值交回使用处。"
    ],
    [
      "int first = area(3, 4);",
      "使用 area，把得到的面积 12 放进 first；不是把整段方法代码放进 first。"
    ],
    [
      "first + second",
      "把两次分别算出的 12 和 10 相加，得到最后一行的 22。"
    ]
  ],
  "terms": [
    [
      "方法",
      "就是有名字的一组处理步骤，例如 area 负责计算面积。"
    ],
    [
      "参数",
      "就是方法接收外部数据的位置，例如 area 接收宽和高。"
    ],
    [
      "形参",
      "就是定义方法时的参数名字，例如 width 和 height。"
    ],
    [
      "实参",
      "就是使用方法时交进去的具体值，例如 area(3, 4) 中的 3 和 4。"
    ],
    [
      "返回值",
      "就是方法交回使用处的结果，例如第一次 area 交回整数 12。"
    ],
    [
      "作用域",
      "就是一个名字可使用的代码范围，例如 result 不能在 main 中直接使用。"
    ]
  ]
},
"J07-2": {
  "subtitle": "看清方法收到的是哪份值，再按传入类型选同名方法。",
  "objective": "能解释 change 后为什么仍打印 3，并区分两种 twice 的选择。",
  "paragraphs": [
    "把整数 number 传给 change，交进去的是值的副本；里面改成 99，外面仍是 3。",
    "void 表示不交回结果；返回类型为 int 或 double 的方法，可以把结果接住再使用。",
    "同名方法可以用不同参数类型或数量来区分；只改返回类型，不能区分两个方法。",
    "twice(4) 选 int 版本，得到 8；twice(1.5) 选 double 版本，得到 3.0。"
  ],
  "teachingExample": "    static int twice(int value) {\n        return value * 2;\n    }\n    static double twice(double value) {\n        return value * 2;\n    }",
  "tokens": [
    [
      "static void change(int value)",
      "定义一个接收整数、不交回结果的方法，value 是这一次收到的整数副本。"
    ],
    [
      "value = 99;",
      "只给 change 内部的 value 重新存值，不会回头改变 main 里的 number。"
    ],
    [
      "twice(int value)",
      "接收 int 的版本，本例 twice(4) 选择它，结果为整数 8。"
    ],
    [
      "twice(double value)",
      "接收 double 的版本，本例 twice(1.5) 选择它，结果为小数 3.0。"
    ],
    [
      "change(number);",
      "先把 number 当前的值 3 复制进去；这行结束后，number 还是 3。"
    ]
  ],
  "terms": [
    [
      "值传递",
      "就是把传入的值复制给方法的参数，本例复制整数 3 给 value。"
    ],
    [
      "副本",
      "就是另存的一份值，本例 value 改为 99 后，原来的 number 不跟着改变。"
    ],
    [
      "void",
      "就是不交回结果的意思，例如 change 前面写 void。"
    ],
    [
      "重载",
      "就是用参数类型或数量区分同名方法，本例两个 twice 分别接收 int 和 double。"
    ],
    [
      "返回类型",
      "就是方法交回哪一种数据的规定，例如 twice 前面的 int 或 double；只改返回类型不能形成重载。"
    ]
  ]
},
"J07-3": {
  "subtitle": "让方法用更小的数再算一次，并试着传入不同数量的整数。",
  "objective": "能跟出 factorial(4) 的计算过程，并看懂 sum 为什么能接收不同数量的整数。",
  "paragraphs": [
    "factorial 每次把 n 减一再调用自己；到 0 返回 1，再逐层相乘，4 的结果是 24。",
    "本例只适合不大的非负整数；负数到不了停止点，数太大又会超出 int 范围。",
    "int... values 让 sum 接收不同数量的整数；2、3、4 加起来得到 9。",
    "循环逐个取数相加；sum() 一个数也没传，合计保持初始值 0。"
  ],
  "teachingExample": "    static int factorial(int n) {\n        if (n == 0) {\n            return 1;\n        }\n        return n * factorial(n - 1);\n    }",
  "tokens": [
    [
      "factorial(n - 1)",
      "再次使用同一个方法，但把收到的整数减一，让它逐步接近 0。"
    ],
    [
      "if (n == 0) { return 1; }",
      "这是一种缩在一行里的读法；完整例子分行书写，作用是到 0 就交回 1。"
    ],
    [
      "n * factorial(n - 1)",
      "等更小那次的结果回来，再乘当前 n；本例相当于 4 * 3 * 2 * 1 * 1。"
    ],
    [
      "int... values",
      "声明数量可变的一组整数，sum(2, 3, 4) 交进去的三个数会被收到 values 中。"
    ],
    [
      "for (int value : values)",
      "增强 for 就是逐个取出一组数据的循环写法；这里每次取一个整数放入 value。"
    ],
    [
      "sum()",
      "一个整数也不交进去；循环没有数据可取，直接交回仍为 0 的 total。"
    ]
  ],
  "terms": [
    [
      "递归",
      "就是方法使用自己，例如 factorial 的代码里又出现 factorial(n - 1)。"
    ],
    [
      "终止条件",
      "就是不再继续使用自己的规则，例如 n == 0 时交回 1。"
    ],
    [
      "可变参数",
      "就是允许接收不同数量的参数，例如 sum(2, 3, 4) 和 sum() 都可使用。"
    ],
    [
      "增强 for",
      "就是依次取出一组数据的循环，例如 for (int value : values) 每次取一个整数。"
    ],
    [
      "阶乘",
      "就是从一个非负整数向下连乘到 1；本例 4 的阶乘为 4 * 3 * 2 * 1，也规定 0 的阶乘为 1。"
    ]
  ]
},
"J08-1": {
  "subtitle": "按从零开始的位置取成绩，分清同一数组和新建数组。",
  "objective": "能找到成绩数组的第一项和最后一项，并解释 same 改动后 scores 为什么也变了。",
  "paragraphs": [
    "int[] 按顺序放一组整数；位置从 0 编号，scores[0] 取第一项。",
    "scores.length 是 3，有效位置是 0、1、2；最后一项的位置比长度少 1。",
    "same = scores 让两个名字找到同一数组；用 same 改第二项，scores 读到的也会变。",
    "new int[2] 新建两个整数位置，起初都存 0；它和原来的成绩数组各自独立。"
  ],
  "teachingExample": "        int[] scores = {80, 90, 70};\n        System.out.println(scores.length);\n        System.out.println(scores[0]);\n        scores[2] = 75;\n        int[] same = scores;\n        same[1] = 95;",
  "tokens": [
    [
      "int[] scores = {80, 90, 70};",
      "准备三个整数位置，按顺序存入 80、90、70；方括号表示这里使用数组。"
    ],
    [
      "scores.length",
      "读取共有多少个位置，本例为 3；数组这里写 length，后面没有圆括号。"
    ],
    [
      "scores[0]",
      "读取下标 0，也就是第一项 80；位置编号和我们平时说的第几项差一。"
    ],
    [
      "int[] same = scores;",
      "让 same 和 scores 找到同一个数组，不会自动复制三个成绩。"
    ],
    [
      "same[1] = 95;",
      "改同一个数组的第二项，因此之后打印 scores[1] 也得到 95。"
    ],
    [
      "new int[2]",
      "新建长度为 2 的整数数组，两个位置起初各存 0。"
    ]
  ],
  "terms": [
    [
      "数组",
      "就是按顺序保存同类型数据的一组位置，例如 scores 的三个整数位置。"
    ],
    [
      "元素",
      "就是数组里的某一项数据，例如最初的 80、90、70 各是一个元素。"
    ],
    [
      "下标",
      "就是从 0 开始的位置编号，例如 scores[2] 访问第三项。"
    ],
    [
      "引用",
      "就是能找到一个数组的联系，例如 same 和 scores 保存了指向同一数组的引用。"
    ],
    [
      "长度",
      "就是数组共有多少个位置，例如 scores.length 为 3。"
    ]
  ]
},
"J08-2": {
  "subtitle": "逐行取出长短不同的成绩，再算清总分、人数和平均分。",
  "objective": "能把两组共五个成绩加起来，得到总分 420 和平均分 84.0。",
  "paragraphs": [
    "groups 分两行存成绩，第一行两项、第二行三项；每行长度可以不同。",
    "外层逐行走，内层逐项取；用 groups[row].length 检查当前行，别套用第一行长度。",
    "每取一个成绩就加入 total，并让 count 加一；最后总分 420，共 5 项。",
    "先把 total 转成 double 再除以 count，得到 84.0；避免先做整数除法。"
  ],
  "teachingExample": "        for (int row = 0; row < groups.length; row++) {\n            for (int col = 0; col < groups[row].length; col++) {\n                total += groups[row][col];\n                count++;\n            }\n        }",
  "tokens": [
    [
      "int[][] groups = {{80, 90}, {70, 85, 95}};",
      "准备两行整数数组，第一行两项、第二行三项；[][] 在这里表示先找行，再找行中的项。"
    ],
    [
      "groups.length",
      "外面这个数组有两项，所以共有两行；不是五个成绩的总数量。"
    ],
    [
      "groups[row].length",
      "先取 row 指定的那一行，再读它的长度；第一行得到 2，第二行得到 3。"
    ],
    [
      "groups[row][col]",
      "先按 row 取一行，再按 col 取该行的一个成绩。"
    ],
    [
      "total += groups[row][col];",
      "把当前成绩加入总分，五次处理后为 420。"
    ],
    [
      "(double) total / count",
      "先转换总分再除以人数，避免先做整数除法；本例得到 84.0。"
    ]
  ],
  "terms": [
    [
      "二维数组",
      "就是元素本身还是数组的数组，例如 groups 中分别放着两组成绩。"
    ],
    [
      "遍历",
      "就是按顺序逐项处理，例如两层循环依次取到本例五个成绩。"
    ],
    [
      "行下标",
      "就是外层数组的位置编号，例如 row 为 1 时取到第二组成绩。"
    ],
    [
      "列下标",
      "就是某一行中的位置编号，例如 groups[1][2] 取到第二行第三项 95。"
    ],
    [
      "累加器",
      "就是不断保存合计的变量，例如 total 最终为 420。"
    ],
    [
      "计数器",
      "就是记录已处理多少项的变量，例如 count 最终为 5。"
    ]
  ]
},
"J08-3": {
  "subtitle": "先复制再排序，使用数组工具找数字、看内容和做比较。",
  "objective": "能复制成绩后只给新数组排序，并确认旧数组没有被改动。",
  "paragraphs": [
    "用 Arrays.copyOf 复制这组整数，再给新数组排序；原数组保持 7、2、5。",
    "Arrays.sort 把新数组按从小到大排好，得到 2、5、7；它会直接改变传入的数组。",
    "先排好序，再用 Arrays.binarySearch 查找；5 的下标是 1，找不到会返回负数。",
    "Arrays.equals 比较长度和每项数值，顺序也要相同；本例排序前后的内容比较为 false。",
    "Arrays.toString 能把内容显示成文字；改新数组第一项，原数组第一项仍是 7。"
  ],
  "teachingExample": "        int[] sorted = Arrays.copyOf(original, original.length);\n        Arrays.sort(sorted);\n        System.out.println(Arrays.toString(original));\n        System.out.println(Arrays.toString(sorted));\n        System.out.println(Arrays.binarySearch(sorted, 5));\n        System.out.println(Arrays.equals(original, sorted));",
  "tokens": [
    [
      "Arrays.copyOf(original, original.length)",
      "按原数组长度复制出一个新整数数组，本例复制三个值。"
    ],
    [
      "Arrays.sort(sorted)",
      "直接调整 sorted 的排列，让它变成从小到大的 2、5、7。"
    ],
    [
      "Arrays.toString(original)",
      "把数组内容整理成便于阅读的一段文字，本例是 [7, 2, 5]。"
    ],
    [
      "Arrays.binarySearch(sorted, 5)",
      "在已排好序的 sorted 中找 5，结果是下标 1；没有找到时会返回负数。"
    ],
    [
      "Arrays.equals(original, sorted)",
      "依次比较长度和每个位置上的整数；顺序不同时为 false。"
    ],
    [
      "sorted[0] = 99;",
      "只改新复制的整数数组，后面 original[0] 仍为 7。"
    ]
  ],
  "terms": [
    [
      "独立复制",
      "就是另建一份互不共享这些整数位置的数据，例如 copyOf 后改 sorted 不影响 original。"
    ],
    [
      "排序",
      "就是按次序重新排列，本例 sort 把整数从小到大排成 2、5、7。"
    ],
    [
      "二分查找",
      "就是在已排好序的数据里每次排除约一半范围的查找方式，本例查到 5 的下标 1。"
    ],
    [
      "内容比较",
      "就是逐项比较数值和顺序，例如 Arrays.equals 发现两个数组顺序不同。"
    ],
    [
      "Arrays",
      "就是 Java 提供的数组工具集合名称，本例用它复制、排序、查找和比较整数数组。"
    ]
  ]
},
"J09-1": {
  "subtitle": "比较文字内容，用整理和截取得到自己需要的那一段。",
  "objective": "能比较两段文字是否相同，并从整理后的文字中取出 Java。",
  "paragraphs": [
    "比较文字内容用 equals；== 看是否找到同一个字符串，本例内容相同也会得到 false。",
    "strip() 和 replace() 得到处理后的新文字；要让 text 使用新结果，就把它存回 text。",
    "substring(0, 4) 取下标 0 到 3，不取 4，刚好得到 Java。",
    "contains 检查是否包含指定文字；本例含有 Java，所以结果是 true。"
  ],
  "teachingExample": "        System.out.println(a == b);\n        System.out.println(a.equals(b));\n        String text = \"  Java 学习  \";\n        text = text.strip();\n        System.out.println(text);\n        System.out.println(text.substring(0, 4));",
  "tokens": [
    [
      "String a = \"Java\";",
      "让 a 找到写着 Java 的字符串。"
    ],
    [
      "new String(\"Java\")",
      "另建一个同样写着 Java 的字符串，因此 b 与 a 的文字一样，找到的却不是同一个。"
    ],
    [
      "a == b",
      "检查两者是否找到同一个字符串，本例得到 false；不是逐个字母比较。"
    ],
    [
      "a.equals(b)",
      "比较两段文字的内容，本例都是 Java，所以得到 true。"
    ],
    [
      "text = text.strip();",
      "得到去掉首尾空白的新字符串，再让 text 使用这个结果。"
    ],
    [
      "text.substring(0, 4)",
      "取下标 0、1、2、3，不取下标 4，结果为 Java。"
    ],
    [
      "text.replace(\"学习\", \"练习\")",
      "产生把学习换成练习的新字符串；本例直接打印它，没有重新赋给 text。"
    ]
  ],
  "terms": [
    [
      "字符串",
      "就是用 String 表示的一段文字，例如 \"Java\"。"
    ],
    [
      "引用比较",
      "就是检查是否找到同一个字符串，本例用 a == b 得到 false。"
    ],
    [
      "内容比较",
      "就是比较文字本身是否一致，本例用 a.equals(b) 得到 true。"
    ],
    [
      "不可变",
      "就是已有字符串的内容不会被原地改写，例如 strip() 和 replace() 返回处理后的新文字。"
    ],
    [
      "截取",
      "就是按位置取一段文字，例如 substring(0, 4) 取到 Java，含开头、不含结尾下标。"
    ]
  ]
},
"J09-2": {
  "subtitle": "逐项拼好主题，只在中间加顿号，再填进一行学习报告。",
  "objective": "能用顿号连起三个主题，并把它们放进一行学习报告。",
  "paragraphs": [
    "用 StringBuilder 暂存文字；每次 append 都把新内容添到末尾。",
    "循环按下标取出主题，下标大于 0 才先加顿号，这样分隔符只出现在两个条目之间。",
    "用 toString() 取出拼好的文字；String.format 中 %d 填整数，%s 填文字。",
    "按顺序填入 3 和“变量、循环、数组”，得到“已学 3 项：变量、循环、数组”。"
  ],
  "teachingExample": "        String line = String.format(\"已学 %d 项：%s\",\n                topics.length, report.toString());\n        System.out.println(line);",
  "tokens": [
    [
      "StringBuilder report = new StringBuilder();",
      "新建一份空的文字草稿，后面可以反复往末尾添加内容。"
    ],
    [
      "for (int i = 0; i < topics.length; i++)",
      "让下标 i 依次取 0、1、2，用 topics[i] 读取变量、循环、数组。"
    ],
    [
      "i > 0",
      "检查是否处理过前一项；第一项时为 false，后面两项时为 true。"
    ],
    [
      "report.append(\"、\")",
      "在草稿末尾添加顿号，只在它前面已经有主题时执行。"
    ],
    [
      "report.append(topics[i])",
      "把当前这一项主题添加到草稿末尾。"
    ],
    [
      "%d 和 %s",
      "两个待填位置，分别接收整数和文字；这里按顺序填入 3 和变量、循环、数组。"
    ],
    [
      "report.toString()",
      "把当前草稿内容取成一个 String，供格式化时使用。"
    ]
  ],
  "terms": [
    [
      "StringBuilder",
      "就是可以继续添加文字的草稿工具，例如 report 最终收集三个主题。"
    ],
    [
      "append",
      "就是把内容添加到草稿末尾，例如 append(topics[i]) 添上当前主题。"
    ],
    [
      "增强 for",
      "就是依次取出一组数据的循环，本例每次从 topics 取出一个 topic。"
    ],
    [
      "格式化占位符",
      "就是成段文字里准备填值的位置，例如 %d 留给整数，%s 留给文字。"
    ],
    [
      "分隔符",
      "就是隔开各项的文字，本例用顿号隔开变量、循环、数组。"
    ]
  ]
},
"J09-3": {
  "subtitle": "同一段文字有不同的数法，传存文字时还要选对转换规则。",
  "objective": "能区分这段 A😀 的三个长度：3 个内部文字单位、2 个码点、5 个 UTF-8 字节。",
  "paragraphs": [
    "length() 数的是内部文字单位；A 占一个，😀 占两个，所以本例得到 3。",
    "codePointCount() 数文字编号；A 和 😀 各一个，得到 2，但不总等于看到的字数。",
    "按 UTF-8 转成字节，A 占 1 个，😀 占 4 个，共 5 个；这与字符串长度不同。",
    "保存和恢复文字要用同一套规则；本例都用 UTF-8，恢复后用 equals 比较得到 true。"
  ],
  "teachingExample": "        String text = \"A😀\";\n        int units = text.length();\n        int points = text.codePointCount(0, text.length());\n        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);\n        String restored = new String(bytes, StandardCharsets.UTF_8);",
  "tokens": [
    [
      "text.length()",
      "数 UTF-16 代码单元，本例 A 占一个、😀 占两个，因此得到 3。"
    ],
    [
      "text.codePointCount(0, text.length())",
      "从字符串开头数到结尾的码点数量，A 和 😀 各一个，因此得到 2。"
    ],
    [
      "StandardCharsets.UTF_8",
      "明确指定用 UTF-8 这套规则来转换文字，不依赖电脑碰巧采用哪一种规则。"
    ],
    [
      "text.getBytes(StandardCharsets.UTF_8)",
      "把文字按 UTF-8 转成一组字节，本例 A 占 1 字节、😀 占 4 字节，共 5 字节。"
    ],
    [
      "new String(bytes, StandardCharsets.UTF_8)",
      "按同一套 UTF-8 规则把字节恢复成文字，得到 A😀。"
    ],
    [
      "text.equals(restored)",
      "比较恢复前后的文字内容，本例一致，所以最后打印 true。"
    ]
  ],
  "terms": [
    [
      "UTF-16 代码单元",
      "就是 Java 字符串内部使用的十六位存储小格，例如本例 A 用一个，😀 用两个。"
    ],
    [
      "Unicode 码点",
      "就是 Unicode 文字编号规则中的一个编号，例如本例 A 和 😀 各有一个码点。"
    ],
    [
      "UTF-8",
      "就是把文字编号转换成字节的一套规则，例如本例 A 用一字节，😀 用四字节。"
    ],
    [
      "字节",
      "就是由八个只能取 0 或 1 的位置组成的存储单位，本例 bytes 数组共有五个字节。"
    ],
    [
      "编码",
      "就是按规则把文字转成可保存的数字，本例 getBytes 按 UTF-8 得到字节。"
    ],
    [
      "解码",
      "就是按规则把保存的数字恢复成文字，本例 new String 用 UTF-8 恢复 A😀。"
    ]
  ]
}
};

