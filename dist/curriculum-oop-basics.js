export default [
  {
    "number": 10,
    "title": "类与对象",
    "stage": 2,
    "summary": "把学生和书描述成对象，分清创建、初始化与引用传递。",
    "sources": [
      {
        "title": "dev.java：类与对象",
        "url": "https://dev.java/learn/classes-objects/"
      },
      {
        "title": "Java 17 语言规范：类与构造方法",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
      },
      {
        "title": "Java 17 语言规范：引用类型与变量",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.3.1"
      },
      {
        "title": "Java 17 语言规范：调用时传入参数值",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12.4.2"
      }
    ],
    "lessons": [
      {
        "title": "用一个类描述学生",
        "objective": "用类把一个学生的数据和操作放在一起。",
        "subtitle": "用学生类保存姓名和成绩，再让对象说出自己的介绍。",
        "paragraphs": [
          "用 class Student 描述学生，new Student() 创建一名具体学生。",
          "每个学生对象都有自己的姓名和成绩；字段保存数据，方法使用这些数据完成操作。",
          "用点号访问对象成员，例如 student.report() 让这个学生生成成绩介绍。"
        ],
        "teachingExample": "        Student student = new Student();\n        student.name = \"小禾\";\n        student.score = 86;\n        System.out.println(student.report());",
        "tokens": [
          [
            "class Student",
            "定义名为 Student 的学生类，描述学生保存什么、能做什么。"
          ],
          [
            "String name;",
            "给每个学生对象准备一个保存姓名的文字字段。"
          ],
          [
            "new Student()",
            "创建一个新学生；每执行一次 new 都会得到一个新对象。"
          ],
          [
            "student.score = 86;",
            "把 student 所指学生的分数字段设置为 86。"
          ],
          [
            "String report()",
            "声明一个不接收参数、会交回 String 文字的方法。"
          ],
          [
            "student.report()",
            "让这个具体学生执行 report 方法，括号表示调用。"
          ]
        ],
        "terms": [
          [
            "类与对象",
            "类描述共同的结构，对象是具体的一份。例如 Student 是类，小禾和小雨可以是两个对象。"
          ],
          [
            "字段（属性）",
            "类里用于保存数据的变量。例如每个 Student 对象都有自己的 score 字段。"
          ],
          [
            "实例方法",
            "针对具体对象执行的方法。例如 student.report() 读取这个学生的姓名和成绩。"
          ],
          [
            "大驼峰与小驼峰",
            "大驼峰每个单词首字母大写，如 StudentCard；小驼峰第一个单词小写，后续首字母大写，如 studentName。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        Student student = new Student();\n        student.name = \"小禾\";\n        student.score = 86;\n        System.out.println(student.report());\n    }\n}\nclass Student {\n    String name;\n    int score;\n    String report() {\n        return name + \"的成绩：\" + score;\n    }\n}",
        "expectedOutput": "小禾的成绩：86\n",
        "exampleNote": "new 创建一个学生，两个赋值语句保存姓名和分数。report 读取同一对象的两个字段，所以输出小禾的成绩：86。",
        "quiz": {
          "question": "执行两次 new Student()，通常创建了几份独立的学生对象？",
          "choices": [
            "两份",
            "一份，第二次覆盖类",
            "零份，必须先写 report"
          ],
          "answer": 0,
          "explanation": "类是一份描述，new 每执行一次就创建一个新的对象；两个对象可以分别保存姓名和分数。"
        },
        "practice": {
          "title": "让书显示自己的名字",
          "description": "完整程序可以运行，但 summary 方法没有读取书名。修改方法，让它根据 title 字段交回介绍。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Book book = new Book();\n        book.title = \"Java入门\";\n        System.out.println(book.summary());\n    }\n}\nclass Book {\n    String title;\n    String summary() {\n        return \"书名：\";\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Book book = new Book();\n        book.title = \"Java入门\";\n        System.out.println(book.summary());\n    }\n}\nclass Book {\n    String title;\n    String summary() {\n        return \"书名：\" + title;\n    }\n}",
          "target": "书名：Java入门\n",
          "requirements": [
            {
              "any": [
                "class"
              ],
              "message": "请保留用于描述书的类。"
            },
            {
              "any": [
                "summary"
              ],
              "message": "请通过书对象的 summary 方法产生介绍。"
            }
          ],
          "explanation": "summary 在 Book 类里，可以直接读取当前书对象的 title 字段；把字段连接在书名前缀后。",
          "hints": [
            "找出 Book 类中负责交回介绍文字的方法。",
            "检查 return 交回的文字是否包含 title 字段。",
            "在“书名：”后用 + 连接 title，而不是重新填写固定书名。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "让公交车报告座位数",
          "description": "seats 里存的是 32，report 却多算了一个座位。修改方法，让它报告车上实际保存的座位数。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Bus bus = new Bus();\n        bus.seats = 32;\n        System.out.println(bus.report());\n    }\n}\nclass Bus {\n    int seats;\n    String report() {\n        return \"座位数：\" + (seats + 1);\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Bus bus = new Bus();\n        bus.seats = 32;\n        System.out.println(bus.report());\n    }\n}\nclass Bus {\n    int seats;\n    String report() {\n        return \"座位数：\" + seats;\n    }\n}",
          "target": "座位数：32\n",
          "requirements": [
            {
              "any": [
                "class"
              ],
              "message": "请使用类描述公交车。"
            },
            {
              "any": [
                "report"
              ],
              "message": "请保留公交车对象的 report 方法。"
            }
          ],
          "explanation": "report 应读取 seats 的实际值；删除没有业务理由的加一，方法就能如实报告对象的数据。",
          "hints": [
            "先看 main 中 seats 最终保存了多少。",
            "再看 report 是否改变了这个数。",
            "直接连接 seats 字段，不再对它加一。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "创建两份学生登记表",
          "steps": [
            "把完整示例保存为 Main.java，执行 javac -encoding UTF-8 --release 17 Main.java，再执行 java Main。",
            "在 main 中再写 Student another = new Student();，把 another.name 设为“小雨”、another.score 设为92，并打印 another.report()。",
            "只把 student.score 改为90，再打印两人的 report，观察另一名学生的分数。"
          ],
          "verify": "两名学生分别保存数据；修改小禾的分数后，小雨仍是92分。"
        },
        "takeaway": "类描述结构，new 创建对象，点号选择具体对象的数据或操作。"
      },
      {
        "title": "创建时就把书的信息填好",
        "objective": "用构造方法为新对象设置初始值。",
        "subtitle": "在创建书对象时传入标题，并给未命名的书设置默认值。",
        "paragraphs": [
          "构造方法负责准备新对象的数据，名字与类名相同，不写返回类型。",
          "写 new Book(\"小河\") 时，把标题传给构造方法，保存后再使用这本书。",
          "字段与参数同名时，this.title 指对象的字段，title 指这次收到的参数。",
          "Book() 和 Book(String title) 可提供不同入口；Java17 要求 this(...) 位于构造方法首句。"
        ],
        "teachingExample": "    Book() {\n        this(\"未命名\");\n    }\n    Book(String title) {\n        this.title = title;\n    }",
        "tokens": [
          [
            "Book(String title)",
            "构造方法名与 Book 类名相同；String title 接收传入的标题。"
          ],
          [
            "this.title = title;",
            "把同名参数的值放入当前对象的 title 字段。"
          ],
          [
            "Book()",
            "不接收参数的另一个构造方法，和有参版本构成重载。"
          ],
          [
            "this(\"未命名\");",
            "在当前构造方法中调用同类的另一个构造方法，补上默认标题。"
          ],
          [
            "new Book(\"小河\")",
            "创建对象时把“小河”传入有参构造方法。"
          ]
        ],
        "terms": [
          [
            "构造方法",
            "创建对象时完成初始化的特殊写法，名字与类名相同，没有返回类型，例如 Book(String title)。"
          ],
          [
            "this",
            "表示当前对象。例如 this.title 读取或修改当前这一本书的标题字段。"
          ],
          [
            "参数与字段同名",
            "参数是此次传入的数据，字段是对象保存的数据。例如 this.title = title 区分两个同名变量。"
          ],
          [
            "构造方法重载",
            "同一个类声明参数列表不同的构造方法，例如 Book() 与 Book(String title)；只改参数名不算重载。"
          ],
          [
            "构造方法转交",
            "this(...) 调用同一个类的其他构造方法；Java17要求它位于构造方法第一条语句，不能循环互相调用。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        Book named = new Book(\"小河\");\n        Book unnamed = new Book();\n        System.out.println(named.title);\n        System.out.println(unnamed.title);\n    }\n}\nclass Book {\n    String title;\n    Book() {\n        this(\"未命名\");\n    }\n    Book(String title) {\n        this.title = title;\n    }\n}",
        "expectedOutput": "小河\n未命名\n",
        "exampleNote": "第一次调用有参构造方法，保存“小河”。第二次调用无参构造方法，再转交有参版本，保存“未命名”。自己声明了构造方法后，编译器不再自动补无参构造方法。",
        "quiz": {
          "question": "在 Java 17 中，构造方法里写 this(\"默认\"); 应放在哪里？",
          "choices": [
            "任意一行",
            "第一条语句",
            "最后一条语句"
          ],
          "answer": 1,
          "explanation": "Java17要求显式的 this(...) 或 super(...) 构造调用位于构造方法的第一条语句。"
        },
        "practice": {
          "title": "把传入的姓名保存下来",
          "description": "程序创建学生时传入“小雨”，打印却得不到这个姓名。修正构造方法中同名参数与字段的赋值。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Student student = new Student(\"小雨\");\n        System.out.println(\"学生：\" + student.name);\n    }\n}\nclass Student {\n    String name;\n    Student(String name) {\n        name = name;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Student student = new Student(\"小雨\");\n        System.out.println(\"学生：\" + student.name);\n    }\n}\nclass Student {\n    String name;\n    Student(String name) {\n        this.name = name;\n    }\n}",
          "target": "学生：小雨\n",
          "requirements": [
            {
              "any": [
                "this"
              ],
              "message": "请用 this 区分对象字段与同名参数。"
            }
          ],
          "explanation": "name = name 只把参数赋给自己，字段没有改变。this.name = name 才把传入的姓名保存到新对象里。",
          "hints": [
            "对照 Student 的字段声明与构造方法参数，找出同名变量。",
            "赋值号左边应是对象的字段，不能仍是参数。",
            "把左边改成 this.name，右边保留 name。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "设置借书卡的初始额度",
          "description": "无参构造方法把初始额度交给有参构造方法。目前传入的是 0，新卡应该有 1 次额度。只改传入的数据。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        LibraryCard card = new LibraryCard();\n        System.out.println(\"可借次数：\" + card.remaining);\n    }\n}\nclass LibraryCard {\n    int remaining;\n    LibraryCard() {\n        this(0);\n    }\n    LibraryCard(int remaining) {\n        this.remaining = remaining;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        LibraryCard card = new LibraryCard();\n        System.out.println(\"可借次数：\" + card.remaining);\n    }\n}\nclass LibraryCard {\n    int remaining;\n    LibraryCard() {\n        this(1);\n    }\n    LibraryCard(int remaining) {\n        this.remaining = remaining;\n    }\n}",
          "target": "可借次数：1\n",
          "requirements": [
            {
              "any": [
                "this"
              ],
              "message": "请保留无参构造方法中的 this 转交调用。"
            }
          ],
          "explanation": "无参构造方法用 this(1) 提供默认初值，有参版本仍负责统一保存字段。Java17中这个调用必须保持在第一条语句。",
          "hints": [
            "找出不接收参数的 LibraryCard()。",
            "它把哪个数字交给了另一个构造方法？",
            "把 this(0) 的参数改成1，保留第一条语句的位置。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "观察构造方法的执行路线",
          "steps": [
            "下载完整示例为 Main.java，编译并运行，先确认两行标题。",
            "在有参 Book 构造方法的赋值后加入 System.out.println(\"正在保存：\" + title);，重新运行。",
            "用 javac -encoding UTF-8 --release 17 Main.java 编译。先在无参 Book 构造方法的 this(\"未命名\"); 前插入 System.out.println(\"无参\");，观察编译错误，再把这句移到调用后面重新编译。"
          ],
          "verify": "能看见两次保存动作，并确认 this(...) 前插入语句在Java17中不能编译。"
        },
        "takeaway": "构造方法准备初始状态；this. 选择字段，this(...) 转交另一个构造方法。"
      },
      {
        "title": "分清对象和指向它的变量",
        "exampleTrace": [
          ["new Book 与 alias = first", "first → 甲，alias → 甲。甲的标题是“旧标题”。两行代码只创建了一本书。"],
          ["进入 rename(alias)", "参数 book → 甲。沿 book 的箭头写 title，把甲的标题改为“新标题”。返回时去掉参数这一格。"],
          ["进入 replace(alias)", "新的一次调用重新建立 book → 甲。执行 book = new Book(...) 后，只有 book → 乙。first 和 alias 仍然 → 甲。"],
          ["回到 main", "replace 的参数已退出。println 沿 first 找到甲，读到“新标题”。missing 的箭头为空，因此另一行显示“还没有书”。"]
        ],
        "objective": "预测引用被复制或作为参数传入后，哪些数据会改变。",
        "subtitle": "让两个变量共享一本书，观察改标题和换引用的区别。",
        "paragraphs": [
          "Book alias = first 复制的是引用，两个变量仍指向同一本书，改标题时双方都能看到。",
          "Java 调用方法时复制参数值；传对象变量时，复制的是引用值。",
          "方法可以通过引用修改共享对象；让参数指向新书，只改变方法内的参数变量。",
          "null 表示没有指向对象；读取字段或调用实例方法前，先确认引用不为空。"
        ],
        "teachingExample": "        Book first = new Book(\"旧标题\");\n        Book alias = first;\n        rename(alias);\n        replace(alias);\n        System.out.println(first.title);",
        "tokens": [
          [
            "Book alias = first;",
            "复制 first 保存的引用；两变量指向同一本书，没有创建第二本书。"
          ],
          [
            "book.title = \"新标题\";",
            "通过传入的引用修改共享对象内部的标题。"
          ],
          [
            "book = new Book(\"另一本\");",
            "只让当前方法的参数变量指向新书，调用者的变量保持原指向。"
          ],
          [
            "Book missing = null;",
            "声明一个当前没有指向对象的书变量。"
          ],
          [
            "missing == null",
            "判断引用是否为空；判断本身不会读取对象字段，因此安全。"
          ]
        ],
        "terms": [
          [
            "引用与别名",
            "引用是找到对象的值；别名是多个变量指向同一对象。例如 Book alias = first 后，两者共享一本书。"
          ],
          [
            "值传递",
            "调用方法时复制参数的值；对象变量复制的是引用值。例如改 book.title 能影响共享对象，改 book 的指向不能替换外部变量。"
          ],
          [
            "null（空引用）",
            "表示没有指向对象的特殊值。例如 Book missing = null；它不是一本空白书。"
          ],
          [
            "空指针异常",
            "通过 null 读取字段或调用实例方法时的运行错误，例如 missing.title；先判断不为空可避免。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        Book first = new Book(\"旧标题\");\n        Book alias = first;\n        rename(alias);\n        replace(alias);\n        System.out.println(first.title);\n        Book missing = null;\n        if (missing == null) {\n            System.out.println(\"还没有书\");\n        }\n    }\n    static void rename(Book book) {\n        book.title = \"新标题\";\n    }\n    static void replace(Book book) {\n        book = new Book(\"另一本\");\n    }\n}\nclass Book {\n    String title;\n    Book(String title) {\n        this.title = title;\n    }\n}",
        "expectedOutput": "新标题\n还没有书\n",
        "exampleNote": "rename 修改共享书对象，所以 first 看见新标题。replace 只改参数自己的指向，first 没被换掉。missing 为 null，判断分支输出提示而不读取字段。",
        "quiz": {
          "question": "方法内执行 book = new Book(\"新书\");，能把调用者的 first 变量一起改指向新书吗？",
          "choices": [
            "能，参数就是变量本身",
            "不能，参数只是引用值的副本",
            "能，所有 Book 变量总指向同一本书"
          ],
          "answer": 1,
          "explanation": "Java按值传递；参数的重新赋值只修改参数变量。通过参数访问共享对象的字段是另一回事。"
        },
        "practice": {
          "title": "让两张借阅标签指向同一本书",
          "description": "需求是两变量共享一本书，给 label 改标题后，original 也应看到“修订版”。当前误创建了第二本书，修改引用赋值。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Book original = new Book(\"初版\");\n        Book label = new Book(\"初版\");\n        label.title = \"修订版\";\n        System.out.println(original.title);\n    }\n}\nclass Book {\n    String title;\n    Book(String title) {\n        this.title = title;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Book original = new Book(\"初版\");\n        Book label = original;\n        label.title = \"修订版\";\n        System.out.println(original.title);\n    }\n}\nclass Book {\n    String title;\n    Book(String title) {\n        this.title = title;\n    }\n}",
          "target": "修订版\n",
          "requirements": [
            {
              "any": [
                "original"
              ],
              "message": "请保留原书变量，通过引用共享这一本书。"
            }
          ],
          "explanation": "label = original 复制引用值，两个变量共享原书；new Book 则创建另一对象，修改另一对象不会影响原书。",
          "hints": [
            "观察程序一共执行了几次 new Book。",
            "这里的标签应该找到原书，不需要创建新书。",
            "让 label 直接接收 original 保存的引用。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "为什么取消登记后仍能看到小禾？",
          "description": "先预测这段代码会显示什么。取消登记后，main 里的乘客变量应当指向谁？改写 cancel，让它返回空引用。在调用处把返回值赋回原来的乘客变量。保留原来的两个显示分支。",
          "starter": "public class Main {\n    static void cancel(Passenger local) {\n        local = null;\n    }\n\n    public static void main(String[] args) {\n        Passenger passenger = new Passenger();\n        cancel(passenger);\n        if (passenger == null) {\n            System.out.println(\"尚未登记\");\n        } else {\n            System.out.println(passenger.name);\n        }\n    }\n}\nclass Passenger {\n    String name = \"小禾\";\n}",
          "target": "尚未登记\n",
          "answer": "public class Main {\n    static Passenger cancel(Passenger local) {\n        return null;\n    }\n\n    public static void main(String[] args) {\n        Passenger passenger = new Passenger();\n        passenger = cancel(passenger);\n        if (passenger == null) {\n            System.out.println(\"尚未登记\");\n        } else {\n            System.out.println(passenger.name);\n        }\n    }\n}\nclass Passenger {\n    String name = \"小禾\";\n}",
          "requirements": [
            {
              "any": [
                "null"
              ],
              "message": "保留对空引用的处理。"
            },
            {
              "any": [
                "if"
              ],
              "message": "保留有登记和无登记两条显示路径。"
            }
          ],
          "explanation": "调用 cancel 时，local 和 passenger 是两格。原程序只擦掉 local 的箭头，所以回到 main 仍能读到小禾。让 cancel 返回 null，并在 main 把返回值存回 passenger，判断才能进入未登记分支。",
          "hints": [
            "在纸上分别写出 passenger 和 local，看看赋值的左边是哪一个名字。",
            "如果要由调用者选择清空登记，方法需要交回一个可以保存到 Passenger 变量里的值。",
            "将返回类型改为 Passenger，方法体 return null；调用处写 passenger = cancel(passenger);。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "比较改数据与换指向",
          "steps": [
            "把完整示例保存为 Main.java，编译运行并记录两行输出。",
            "把 rename 中的赋值注释掉再运行，确认第一行恢复为“旧标题”。",
            "恢复 rename，再在 replace 的参数重新赋值后打印 book.title；比较方法内“另一本”和 main 中“新标题”。"
          ],
          "verify": "能同时观察方法内参数指向新书，而 main 的 first 仍指向原书；null 分支始终安全输出提示。"
        },
        "takeaway": "复制引用可以共享对象，重新赋值只改变当前变量；使用对象前留意 null。"
      }
    ]
  },
  {
    "number": 11,
    "title": "封装与代码组织",
    "stage": 2,
    "summary": "让对象守住有效数据，再用访问权限、包和对象组合整理代码。",
    "sources": [
      {
        "title": "dev.java：类与对象",
        "url": "https://dev.java/learn/classes-objects/"
      },
      {
        "title": "dev.java：包",
        "url": "https://dev.java/learn/packages/"
      },
      {
        "title": "Java 17 语言规范：访问控制",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.6"
      },
      {
        "title": "Java 17 语言规范：包与导入",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-7.html"
      },
      {
        "title": "Java 17 语言规范：final 变量",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.12.4"
      }
    ],
    "lessons": [
      {
        "title": "让分数只能通过检查后保存",
        "objective": "用 private 字段和方法守住0到100的分数范围。",
        "subtitle": "把分数的读写交给方法，拒绝无效值并保留原有成绩。",
        "paragraphs": [
          "把分数设为 private，再由公开方法读写，避免外部直接存入不合格的成绩。",
          "本例 Student 和 Main 是独立顶层类，因此 Main 不能直接访问学生的私有字段。",
          "保存前检查分数是否在 0 到 100 之间，两个端点都有效。",
          "有效就保存并返回 true；无效就返回 false，保留原来的分数。"
        ],
        "teachingExample": "    private int score = 0;\n    public boolean setScore(int score) {\n        if (score < 0 || score > 100) return false;\n        this.score = score;\n        return true;\n    }",
        "tokens": [
          [
            "private int score = 0;",
            "把分数藏在 Student 内部，初始值0本身也在有效范围内。"
          ],
          [
            "public boolean setScore(int score)",
            "向外提供一个接收新分数、交回成功与否的方法。"
          ],
          [
            "score < 0 || score > 100",
            "小于0或大于100都无效；|| 表示任一条件成立即可。"
          ],
          [
            "return false;",
            "遇到无效值就结束方法，并告诉调用者保存失败。"
          ],
          [
            "this.score = score;",
            "通过校验后才把新分数存进对象字段。"
          ],
          [
            "getScore()",
            "读方法交回分数，让外部查看结果但不能直接写字段。"
          ]
        ],
        "terms": [
          [
            "封装",
            "把数据和管理规则放在同一对象中。例如 Student 负责拒绝超出0到100的分数。"
          ],
          [
            "private（私有）",
            "访问限于包围声明的顶层类内部，包含它的嵌套类型。此处 Student 与 Main 是两个独立顶层类，因此 Main 不能直接读取 Student 的私有字段。"
          ],
          [
            "读写方法",
            "给外部使用的数据窗口。例如 getScore 读取分数，setScore 校验后写入；名称是约定，不是Java特殊语法。"
          ],
          [
            "校验与有效范围",
            "保存前确认数据符合规则。例如0和100都有效，-1和101无效，失败时旧分数保持不变。"
          ],
          [
            "顶层类",
            "直接写在源文件里的类，而非其他类内部的类。例如本课 Main 大括号结束后声明 Student。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        Student student = new Student();\n        System.out.println(\"保存85：\" + student.setScore(85));\n        System.out.println(\"保存120：\" + student.setScore(120));\n        System.out.println(\"当前分数：\" + student.getScore());\n    }\n}\nclass Student {\n    private int score = 0;\n    public boolean setScore(int score) {\n        if (score < 0 || score > 100) return false;\n        this.score = score;\n        return true;\n    }\n    public int getScore() {\n        return score;\n    }\n}",
        "expectedOutput": "保存85：true\n保存120：false\n当前分数：85\n",
        "exampleNote": "85通过校验后保存。120被拒绝，方法提前交回false，没有执行字段赋值，所以当前分数仍为85。公开方法让调用者知道失败，而不是悄悄保存无效数据。",
        "quiz": {
          "question": "调用 setScore(120) 被拒绝后，原来85分应该怎样处理？",
          "choices": [
            "保留85分",
            "自动变成0分",
            "保存120分但返回false"
          ],
          "answer": 0,
          "explanation": "本课约定无效输入保留旧值。先校验再赋值，才能保证对象始终保存有效分数。"
        },
        "practice": {
          "title": "让100分也能被接受",
          "description": "成绩有效范围包含0和100。当前条件误把100也拒绝了；修正边界，同时保留对101的拒绝。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Grade grade = new Grade();\n        System.out.println(\"保存100：\" + grade.setScore(100));\n        System.out.println(\"保存101：\" + grade.setScore(101));\n        System.out.println(\"当前分数：\" + grade.getScore());\n    }\n}\nclass Grade {\n    private int score;\n    public boolean setScore(int score) {\n        if (score < 0 || score >= 100) return false;\n        this.score = score;\n        return true;\n    }\n    public int getScore() {\n        return score;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Grade grade = new Grade();\n        System.out.println(\"保存100：\" + grade.setScore(100));\n        System.out.println(\"保存101：\" + grade.setScore(101));\n        System.out.println(\"当前分数：\" + grade.getScore());\n    }\n}\nclass Grade {\n    private int score;\n    public boolean setScore(int score) {\n        if (score < 0 || score > 100) return false;\n        this.score = score;\n        return true;\n    }\n    public int getScore() {\n        return score;\n    }\n}",
          "target": "保存100：true\n保存101：false\n当前分数：100\n",
          "requirements": [
            {
              "any": [
                "private"
              ],
              "message": "请保留私有字段，避免外部绕过校验。"
            },
            {
              "any": [
                "setScore"
              ],
              "message": "请通过写方法校验并保存分数。"
            }
          ],
          "explanation": "有效区间包含100，所以只有大于100才拒绝；拒绝101后不再赋值，当前分数仍为100。",
          "hints": [
            "先找出拒绝分数的 if 条件。",
            "100是有效的上边界，不能被拒绝。",
            "把 score >= 100 改为 score > 100，保留下界判断。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "拒绝负分后保留旧成绩",
          "description": "保存方法返回了 false，但已经把负分写进字段。调整赋值的位置，让成绩仍是之前的 75 分。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Result result = new Result();\n        result.setScore(75);\n        System.out.println(\"保存负分：\" + result.setScore(-5));\n        System.out.println(\"当前分数：\" + result.getScore());\n    }\n}\nclass Result {\n    private int score;\n    public boolean setScore(int score) {\n        this.score = score;\n        if (score < 0 || score > 100) return false;\n        return true;\n    }\n    public int getScore() {\n        return score;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Result result = new Result();\n        result.setScore(75);\n        System.out.println(\"保存负分：\" + result.setScore(-5));\n        System.out.println(\"当前分数：\" + result.getScore());\n    }\n}\nclass Result {\n    private int score;\n    public boolean setScore(int score) {\n        if (score < 0 || score > 100) return false;\n        this.score = score;\n        return true;\n    }\n    public int getScore() {\n        return score;\n    }\n}",
          "target": "保存负分：false\n当前分数：75\n",
          "requirements": [
            {
              "any": [
                "private"
              ],
              "message": "请保留分数字段的私有访问限制。"
            },
            {
              "any": [
                "if"
              ],
              "message": "请在保存前检查分数有效范围。"
            }
          ],
          "explanation": "返回false不会撤销已经执行的赋值。先检查范围，无效就结束；有效时才执行 this.score = score。",
          "hints": [
            "按执行顺序看，负分是在检查之前还是之后被存入？",
            "提前 return 只能跳过后面的语句。",
            "把字段赋值移到范围判断之后，成功返回之前。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "亲眼确认封装的边界",
          "steps": [
            "把完整示例保存成 Main.java，执行 javac -encoding UTF-8 --release 17 Main.java 和 java Main，确认120被拒绝。",
            "在 main 末尾加入 System.out.println(student.score);，再次编译，观察独立顶层 Student 的私有字段不可直接访问的错误。",
            "删去直接访问语句，改用 student.getScore()；依次尝试 setScore(0)、setScore(100)、setScore(-1)，每次打印保存结果和当前值。"
          ],
          "verify": "直接读取私有字段不能编译；0和100可保存，-1失败，失败前的100分保持不变。"
        },
        "takeaway": "把字段藏起来只是第一步；所有保存入口都应先校验，再修改数据。"
      },
      {
        "title": "用包和访问权限分清边界",
        "objective": "区分包、导入与四种成员访问范围。",
        "subtitle": "用包整理类，通过访问权限决定哪些代码能使用成员。",
        "paragraphs": [
          "package 声明类所在的包；import 让类型名写得更短，不会放宽访问权限。",
          "public 成员在类本身可访问时对外开放；不写访问修饰词通常只允许同包使用。",
          "protected 允许同包访问；跨包时，只有符合规则的子类代码能使用。",
          "private 成员可在所属顶层类内部访问，包括其中的嵌套类型。",
          "包名必须完全相同才算同包；school 与 school.tools 是两个包。"
        ],
        "teachingExample": "import java.util.Arrays;\n        ScoreSheet sheet = new ScoreSheet();\n        System.out.println(Arrays.toString(sheet.values()));\n        System.out.println(sheet.school + \"/\" + sheet.course);",
        "tokens": [
          [
            "import java.util.Arrays;",
            "让此文件能用短名字 Arrays，指代 Java 标准库中的数组工具类。"
          ],
          [
            "Arrays.toString(sheet.values())",
            "把 values 方法返回的整数数组转成可读文字，例如 [85, 90]。"
          ],
          [
            "public int[] values()",
            "公开的读方法，返回整数数组；int[] 表示每个元素都是整数的数组。"
          ],
          [
            "protected String school",
            "受保护的字段；本示例同包的 Main 可以访问它。"
          ],
          [
            "String course",
            "没有访问修饰词，表示包访问权限；不是写一个 default 关键字。"
          ],
          [
            "private int score",
            "私有分数，只由 ScoreSheet 内部使用，Main 通过公开方法间接取得数据。"
          ]
        ],
        "terms": [
          [
            "包与 package",
            "包给类分组。package school; 声明包名，通常文件位于 school 目录；school.tools 不会自动获得 school 的同包权限。"
          ],
          [
            "导入与 import",
            "导入允许使用较短的类型名。例如 import java.util.Arrays; 后写 Arrays；也可不导入而写全名 java.util.Arrays。"
          ],
          [
            "public（公开）",
            "成员在其类本身可访问的前提下对外开放；例如公开的 values 方法可供其他包代码调用。"
          ],
          [
            "protected（受保护）",
            "同包可访问；跨包时只给子类实现代码，并受接收对象类型限制。例如子类内可用自身子类类型对象访问，不可任意通过父类类型对象访问。"
          ],
          [
            "包访问权限",
            "不写 public、protected、private 时通常得到的权限，例如 String course，只允许同包代码访问。"
          ],
          [
            "private（私有）",
            "访问限制在声明该成员的顶层类内部，包括其嵌套类型；本课独立顶层 ScoreSheet 的私有字段不能被 Main 直接访问。"
          ]
        ],
        "example": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        ScoreSheet sheet = new ScoreSheet();\n        System.out.println(Arrays.toString(sheet.values()));\n        System.out.println(sheet.school + \"/\" + sheet.course);\n    }\n}\nclass ScoreSheet {\n    protected String school = \"微光\";\n    String course = \"Java\";\n    private int score = 85;\n    public int[] values() {\n        return new int[] {score, 90};\n    }\n}",
        "expectedOutput": "[85, 90]\n微光/Java\n",
        "exampleNote": "本文件没有 package，两个顶层类同属未命名包，Main 能访问 protected 和包访问字段，但不能直接访问 private score。Arrays.toString 的输出由数组元素决定。",
        "quiz": {
          "question": "写 import school.Card; 会让其他包直接访问 Card 的 private 字段吗？",
          "choices": [
            "会，导入等于开放权限",
            "不会，导入只方便写类名",
            "会，只要字段不是数字"
          ],
          "answer": 1,
          "explanation": "导入不会改变类或成员的访问限制。能否访问仍由 public、protected、包访问或private等规则决定。"
        },
        "practice": {
          "title": "导入正确的数组工具类",
          "description": "程序需要用 Arrays 显示整份成绩，却导入了不相干的类型。修正导入，保留数组和打印操作。",
          "starter": "import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {70, 80};\n        System.out.println(Arrays.toString(scores));\n    }\n}",
          "answer": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {70, 80};\n        System.out.println(Arrays.toString(scores));\n    }\n}",
          "target": "[70, 80]\n",
          "requirements": [
            {
              "any": [
                "Arrays"
              ],
              "message": "请使用 Arrays 工具类把数组转为可读文字。"
            }
          ],
          "explanation": "代码使用 Arrays，就应导入 java.util.Arrays；也可在使用处写全名。导入 ArrayList 不会让 Arrays 这个短名字自动可用。",
          "hints": [
            "观察报错里找不到的是哪个类型名字。",
            "第一行导入的名字应与使用处对应。",
            "把 ArrayList 改成 Arrays，完整导入为 java.util.Arrays。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "读取图书的私有字段",
          "description": "Book 的 title 是私有的，Main 直接读它会编译失败。保持字段私有，改用已有的公开方法读取书名。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Book book = new Book();\n        System.out.println(book.title);\n    }\n}\nclass Book {\n    private String title = \"晨光\";\n    public String readTitle() {\n        return title;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Book book = new Book();\n        System.out.println(book.readTitle());\n    }\n}\nclass Book {\n    private String title = \"晨光\";\n    public String readTitle() {\n        return title;\n    }\n}",
          "target": "晨光\n",
          "requirements": [
            {
              "any": [
                "readTitle"
              ],
              "message": "请通过已提供的 readTitle 方法读取书名。"
            }
          ],
          "explanation": "Main 与 Book 即便同包，也不能直接读取独立顶层 Book 的 private 字段；公开方法 readTitle 在 Book 内部读取后交回结果。",
          "hints": [
            "先找到 Book 向外公开的 public 方法。",
            "同包权限无法越过 private 的限制。",
            "把 book.title 换成一次 book.readTitle() 调用。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "建立两个真正不同的包",
          "steps": [
            "在一个空目录中创建 school/Card.java，完整内容为：\npackage school;\npublic class Card {\n    public String name() { return \"小禾\"; }\n    protected String school() { return \"微光\"; }\n    String internal() { return \"同包信息\"; }\n    private String secret() { return \"私有信息\"; }\n}",
            "创建 app/Main.java，完整内容为：\npackage app;\nimport school.Card;\npublic class Main extends Card {\n    public static void main(String[] args) {\n        Main card = new Main();\n        System.out.println(card.name());\n        System.out.println(card.school());\n    }\n}\n这里 extends 表示继承，即 Main 是 Card 的子类，下一章会专门练习。",
            "在这两个目录的共同上级执行 javac -encoding UTF-8 --release 17 -d out school/Card.java app/Main.java，再执行 java -cp out app.Main，应依次输出“小禾”和“微光”。分别加入 card.internal()、card.secret() 的打印并编译，都会失败，随后删除；再用 Card other = new Card(); System.out.println(other.school()); 验证跨包 protected 也不能随意通过父类类型对象访问。"
          ],
          "verify": "原始两文件可编译运行；跨包子类可以通过自身子类类型的 card 调用 protected 方法，但包访问、private 和父类类型接收者的 protected 调用被拒绝。"
        },
        "takeaway": "包组织名字，import 缩短名字，访问修饰词决定谁能使用成员。"
      },
      {
        "title": "分清共享数据和对象内部的数据",
        "objective": "用 static、final 和组合表达数据归谁所有。",
        "subtitle": "让阅读桌共享总数，同时各自持有一本能修改标题的书。",
        "paragraphs": [
          "普通字段每个对象各有一份；static 字段属于类，例如所有阅读桌共享桌数统计。",
          "final 变量只能赋值一次；若保存对象引用，固定的是指向，对象内部仍可能改变。",
          "阅读桌把 Book 引用存进字段，表示桌子有一本书；这就是组合。",
          "本例每张桌子都新建自己的书，所以第一桌改标题不会影响第二桌。",
          "main 是程序入口，完整写法见下方术语；从这节的第四步开始，入口也由你自己写。"
        ],
        "teachingExample": "class ReadingDesk {\n    static int count;\n    final Book book;\n    ReadingDesk(String title) {\n        count++;\n        book = new Book(title);",
        "tokens": [
          [
            "static int count;",
            "count 属于 ReadingDesk 类，在这次程序运行中由所有阅读桌共享。"
          ],
          [
            "final Book book;",
            "每张桌子有一个只能赋值一次的书引用，构造时必须把它准备好。"
          ],
          [
            "count++;",
            "每创建一张阅读桌，给共享计数加一。"
          ],
          [
            "book = new Book(title);",
            "创建桌内持有的书对象，构成“阅读桌有一本书”的组合。"
          ],
          [
            "first.book.title = \"修订版\";",
            "修改第一张桌子那本书内部的标题，没有重新给 final book 赋值。"
          ],
          [
            "ReadingDesk.count",
            "用类名读取共享桌数，明确它属于整个类。"
          ]
        ],
        "terms": [
          [
            "main 程序入口",
          "固定入口写作 public static void main(String[] args)。public 让启动器能访问；static 表示无需先创建 Main 对象；void 表示不交回结果；String[] args 保存启动命令后传入的文字。本课没有启动参数，保留这套写法即可。"
        ],
        [
          "static（静态）",
            "成员属于类而非某一个对象。例如 ReadingDesk.count 是所有阅读桌共享的一份计数。"
          ],
          [
            "final 变量",
            "只能赋值一次的变量。例如 final Book book 不能重新指向别的书；不保证书对象的字段不可变。"
          ],
          [
            "组合",
            "通过字段持有其他对象，表达“有一个”。例如 ReadingDesk 有一个 Book，不需要把阅读桌说成一种书。"
          ],
          [
            "共享与独立状态",
            "静态字段共享，对象字段通常各有一份。例如两张桌子共享 count，却各自持有自己的 book。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        ReadingDesk first = new ReadingDesk(\"初版\");\n        ReadingDesk second = new ReadingDesk(\"初版\");\n        first.book.title = \"修订版\";\n        System.out.println(\"桌数：\" + ReadingDesk.count);\n        System.out.println(\"第一桌：\" + first.book.title);\n        System.out.println(\"第二桌：\" + second.book.title);\n    }\n}\nclass ReadingDesk {\n    static int count;\n    final Book book;\n    ReadingDesk(String title) {\n        count++;\n        book = new Book(title);\n    }\n}\nclass Book {\n    String title;\n    Book(String title) {\n        this.title = title;\n    }\n}",
        "expectedOutput": "桌数：2\n第一桌：修订版\n第二桌：初版\n",
        "exampleNote": "两次构造共同把静态 count 增至2。两张桌子各自 new 一本书，所以只改第一桌标题不会影响第二桌；final 禁止更换 book 引用，却允许本例修改书的 title。",
        "quiz": {
          "question": "final Book book = new Book(\"初版\"); 之后，下面哪种操作仍可能合法？",
          "choices": [
            "book = new Book(\"新版\");",
            "book = null;",
            "book.title = \"新版\";"
          ],
          "answer": 2,
          "explanation": "final 限制的是 book 变量的重新赋值；若 title 本身允许修改，通过原引用修改对象内部字段仍然合法。"
        },
        "practice": {
          "title": "让所有借书卡共享总数",
          "description": "每创建一张卡都应增加全体卡的数量。当前 count 被写成普通字段，类名读取也无法编译；把它改为共享的类字段。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        LibraryCard first = new LibraryCard();\n        LibraryCard second = new LibraryCard();\n        System.out.println(\"卡片总数：\" + LibraryCard.count);\n    }\n}\nclass LibraryCard {\n    int count;\n    LibraryCard() {\n        count++;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        LibraryCard first = new LibraryCard();\n        LibraryCard second = new LibraryCard();\n        System.out.println(\"卡片总数：\" + LibraryCard.count);\n    }\n}\nclass LibraryCard {\n    static int count;\n    LibraryCard() {\n        count++;\n    }\n}",
          "target": "卡片总数：2\n",
          "requirements": [
            {
              "any": [
                "static"
              ],
              "message": "请把计数声明为 static，让卡片共享同一份总数。"
            },
            {
              "any": [
                "count"
              ],
              "message": "请保留实际累加的计数字段。"
            }
          ],
          "explanation": "普通 count 会随每个对象各有一份；加上 static 后属于 LibraryCard 类，两次构造累加同一个计数。",
          "hints": [
            "找到 LibraryCard 的 count 字段声明。",
            "全体共享的一份数据应属于类。",
            "在 int count 前加上 static，再检查两次构造的总数。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "更新桌上这本书的标题",
          "description": "桌子的 book 引用用 final 固定，不能换一本。修正 main 的更新语句，通过原引用修改这本书的 title。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Desk desk = new Desk();\n        desk.book = new Book(\"新版\");\n        System.out.println(\"桌上的书：\" + desk.book.title);\n    }\n}\nclass Desk {\n    final Book book = new Book(\"旧版\");\n}\nclass Book {\n    String title;\n    Book(String title) {\n        this.title = title;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Desk desk = new Desk();\n        desk.book.title = \"新版\";\n        System.out.println(\"桌上的书：\" + desk.book.title);\n    }\n}\nclass Desk {\n    final Book book = new Book(\"旧版\");\n}\nclass Book {\n    String title;\n    Book(String title) {\n        this.title = title;\n    }\n}",
          "target": "桌上的书：新版\n",
          "requirements": [
            {
              "any": [
                "final"
              ],
              "message": "请保留 final，让桌子始终持有原来的书引用。"
            },
            {
              "any": [
                "title"
              ],
              "message": "请通过原书的 title 字段更新标题。"
            }
          ],
          "explanation": "desk.book = ... 重新赋值给 final 字段，会编译失败。desk.book.title = ... 访问原对象并改它的普通字段，书的引用保持不变。",
          "hints": [
            "看错误位置是在重新给哪个变量赋值。",
            "不能更换 book 引用，但 title 是普通字段。",
            "把赋值左边写成 desk.book.title，右边直接写标题文字。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "观察共享与固定的差别",
          "steps": [
            "下载示例为 Main.java，编译运行，确认两张桌子共享计数而标题不同。",
            "在 main 中再创建一张 ReadingDesk，并打印 ReadingDesk.count，确认计数变成3。",
            "加入 first.book = new Book(\"替换\"); 后编译，观察 final 重复赋值错误；删去它并保留 first.book.title 的修改。"
          ],
          "verify": "共享计数随对象数增加；替换 final 引用失败，修改引用所指对象的可变字段成功。"
        },
        "takeaway": "static 管共享，final 管变量赋值次数，组合表达对象之间“有一个”的关系。"
      }
    ]
  },
  {
    "number": 12,
    "title": "继承与多态",
    "stage": 2,
    "summary": "沿着父类到子类的初始化顺序，理解重写、运行时选择和稳定的对象相等规则。",
    "sources": [
      {
        "title": "dev.java：继承",
        "url": "https://dev.java/learn/inheritance/"
      },
      {
        "title": "Java 17 语言规范：继承、重写与构造方法",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
      },
      {
        "title": "Java 17 语言规范：方法调用与运行时选择",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12"
      },
      {
        "title": "Java 17 Object API：equals、hashCode 与 toString",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html"
      }
    ],
    "lessons": [
      {
        "title": "先准备交通工具，再准备公交车",
        "objective": "用 extends 和 super 完成父子类的初始化。",
        "subtitle": "让公交继承交通工具，并按父类、子类的顺序准备数据。",
        "paragraphs": [
          "Bus extends Vehicle 表示公交是一种交通工具，可沿用父类能力，再补充座位数。",
          "super(name) 把名称交给直接父类构造方法；Java17 要求这条调用放在构造方法首句。",
          "本例先完成父类构造，再初始化子类字段，最后执行子类构造方法剩余语句。",
          "构造方法不会被继承；没有写 this(...) 或 super(...) 时，编译器补 super()，父类须有可用无参构造方法。"
        ],
        "teachingExample": "    Bus(String name, int seats) {\n        super(name);\n        this.seats = seats;\n        System.out.println(\"公交准备：\" + seats);\n    }",
        "tokens": [
          [
            "class Bus extends Vehicle",
            "声明公交是一种交通工具，Bus 继承 Vehicle。"
          ],
          [
            "protected String name;",
            "父类保存名称，让子类按访问规则使用这个字段。"
          ],
          [
            "super(name);",
            "先调用直接父类的构造方法，把共同的名称交给它准备。"
          ],
          [
            "this.seats = seats;",
            "父类完成后，子类保存自己专有的座位数。"
          ],
          [
            "name + \"座位：\" + seats",
            "子类方法同时读取继承得到的名称和自己的座位字段。"
          ]
        ],
        "terms": [
          [
            "继承与 extends",
            "用父类描述共同特征，子类补充细节。例如 Bus extends Vehicle 表示公交是一种交通工具。"
          ],
          [
            "父类与子类",
            "继承关系中被扩展的是父类，扩展它的是子类。例如 Vehicle 是 Bus 的直接父类。"
          ],
          [
            "super 构造调用",
            "super(...) 调用直接父类的构造方法，不是创建第二个独立对象；Java17要求它在构造方法第一条语句。"
          ],
          [
            "初始化顺序",
            "本课先执行父类构造，再初始化子类字段，再继续子类构造方法体。不要在构造期间调用可能被子类重写的方法，以免读取尚未准备好的子类数据。"
          ],
          [
            "无参构造调用",
            "没有显式写 this(...) 或 super(...) 时，编译器通常补 super()；父类没有可用无参构造方法就会编译失败。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        Bus bus = new Bus(\"公交\", 30);\n        System.out.println(bus.describe());\n    }\n}\nclass Vehicle {\n    protected String name;\n    Vehicle(String name) {\n        this.name = name;\n        System.out.println(\"交通工具准备：\" + name);\n    }\n}\nclass Bus extends Vehicle {\n    int seats = 10;\n    Bus(String name, int seats) {\n        super(name);\n        this.seats = seats;\n        System.out.println(\"公交准备：\" + seats);\n    }\n    String describe() {\n        return name + \"座位：\" + seats;\n    }\n}",
        "expectedOutput": "交通工具准备：公交\n公交准备：30\n公交座位：30\n",
        "exampleNote": "父类先打印交通工具准备。随后子类字段先得到初值10，再被子类构造方法改为传入的30，因此最终报告30个座位；父类和子类数据同属这一个公交对象。",
        "quiz": {
          "question": "父类只有 Vehicle(String name)，子类构造方法应怎样准备父类？",
          "choices": [
            "不写任何调用，自动猜出名字",
            "在第一条语句写 super(name);",
            "在最后一条语句写 new Vehicle(name);"
          ],
          "answer": 1,
          "explanation": "父类没有无参构造方法时，隐式 super() 不可用；子类应明确调用可用的有参构造方法。"
        },
        "practice": {
          "title": "把公交名称传给父类",
          "description": "Bus 接收了“校园公交”，却把固定的“未登记”交给父类。修改 super 调用，保存传入的真实名称。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Bus bus = new Bus(\"校园公交\");\n        System.out.println(bus.getName());\n    }\n}\nclass Vehicle {\n    private String name;\n    Vehicle(String name) {\n        this.name = name;\n    }\n    public String getName() {\n        return name;\n    }\n}\nclass Bus extends Vehicle {\n    Bus(String name) {\n        super(\"未登记\");\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Bus bus = new Bus(\"校园公交\");\n        System.out.println(bus.getName());\n    }\n}\nclass Vehicle {\n    private String name;\n    Vehicle(String name) {\n        this.name = name;\n    }\n    public String getName() {\n        return name;\n    }\n}\nclass Bus extends Vehicle {\n    Bus(String name) {\n        super(name);\n    }\n}",
          "target": "校园公交\n",
          "requirements": [
            {
              "any": [
                "extends"
              ],
              "message": "请保留公交对交通工具的继承关系。"
            },
            {
              "any": [
                "super"
              ],
              "message": "请调用父类构造方法完成名称初始化。"
            }
          ],
          "explanation": "super(name) 把子类收到的参数交给父类，由父类保存私有字段；不需要把名称字段复制到子类。",
          "hints": [
            "找出 Bus 构造方法收到的参数名。",
            "检查 super 括号里是否使用这个参数。",
            "把固定文字改为 name，保留第一条语句的位置。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "给教材的父类传入标题",
          "description": "Textbook 是 Book 的一种，Book 必须接收标题。当前子类错误调用了不存在的无参构造方法；修正调用并保留教材自己的页数。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Textbook textbook = new Textbook(\"Java基础\", 120);\n        System.out.println(textbook.getTitle() + \"，页数：\" + textbook.pages);\n    }\n}\nclass Book {\n    private String title;\n    Book(String title) {\n        this.title = title;\n    }\n    public String getTitle() {\n        return title;\n    }\n}\nclass Textbook extends Book {\n    int pages;\n    Textbook(String title, int pages) {\n        super();\n        this.pages = pages;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Textbook textbook = new Textbook(\"Java基础\", 120);\n        System.out.println(textbook.getTitle() + \"，页数：\" + textbook.pages);\n    }\n}\nclass Book {\n    private String title;\n    Book(String title) {\n        this.title = title;\n    }\n    public String getTitle() {\n        return title;\n    }\n}\nclass Textbook extends Book {\n    int pages;\n    Textbook(String title, int pages) {\n        super(title);\n        this.pages = pages;\n    }\n}",
          "target": "Java基础，页数：120\n",
          "requirements": [
            {
              "any": [
                "extends"
              ],
              "message": "请保留教材是一种书的继承关系。"
            },
            {
              "any": [
                "super"
              ],
              "message": "请通过 super 把标题交给父类准备。"
            }
          ],
          "explanation": "Book 只有接收 String 的构造方法，super() 无法匹配。改为 super(title)，之后再保存教材的 pages 字段。",
          "hints": [
            "对照 Book 构造方法要求的参数。",
            "Textbook 构造方法已经收到 title。",
            "在第一条 super 调用中传入 title，页数赋值留在后面。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "观察父子初始化的先后",
          "steps": [
            "把完整示例保存为 Main.java，编译运行，记录“交通工具准备”先于“公交准备”。",
            "在 Bus 构造方法的 super(name); 后、this.seats = seats; 前打印 System.out.println(\"赋值前座位：\" + this.seats);，应看到子类字段初值10。",
            "把 super(name); 移到新增打印之后，用 --release 17 编译，观察错误。编译失败时不要运行上一次生成的 class；还原后重新编译再运行。"
          ],
          "verify": "能观察父类先准备，子类字段先是10再变为30；Java17中 super(...) 之前不能插入普通语句。"
        },
        "takeaway": "继承表达“一种”；构造子类时先通过 super 准备父类，再准备自身。"
      },
      {
        "title": "同一次调用，按实际对象选择方法",
        "objective": "预测父类变量调用被重写的实例方法时会执行哪一版。",
        "subtitle": "用父类变量调用公交方法，分清实际对象和声明类型的作用。",
        "paragraphs": [
          "子类重写父类的实例方法后，父类变量也能调用新版本；加 @Override 可帮助检查写法。",
          "vehicle 实际指向公交，vehicle.move() 就执行公交版本。",
          "字段和 static 方法按表达式的编译时类型选择，不跟随实际对象切换。",
          "重载在编译时按参数表达式的类型选择；choose(vehicle) 仍选择接收 Vehicle 的版本。",
          "先用 instanceof 确认对象类型，再使用子类独有成员；null 不会匹配。"
        ],
        "teachingExample": "        Vehicle vehicle = new Bus();\n        System.out.println(\"方法：\" + vehicle.move());\n        System.out.println(\"字段：\" + vehicle.label);\n        System.out.println(\"静态：\" + vehicle.kind());\n        System.out.println(\"重载：\" + choose(vehicle));",
        "tokens": [
          [
            "Vehicle vehicle = new Bus();",
            "变量的声明类型是 Vehicle，运行时实际指向 Bus 对象。"
          ],
          [
            "@Override",
            "请编译器核对下一方法确实重写了父类的实例方法。"
          ],
          [
            "vehicle.move()",
            "按实际 Bus 对象选择重写版本，输出公交行驶。"
          ],
          [
            "vehicle.label",
            "字段访问按表达式的声明类型 Vehicle 选择，读取父类字段。"
          ],
          [
            "vehicle.kind()",
            "此处专门演示静态绑定：按 Vehicle 选择；平时应写 Vehicle.kind()，避免误以为它会多态。"
          ],
          [
            "choose(vehicle)",
            "两个 choose 是重载；参数表达式声明为 Vehicle，因此选择接收 Vehicle 的版本。"
          ],
          [
            "vehicle instanceof Bus bus",
            "确认对象确实是 Bus 后，把它以 Bus 类型交给新变量 bus；null 不会匹配。"
          ]
        ],
        "terms": [
          [
            "重写与 @Override",
            "子类提供父类实例方法的新版本，例如 Bus.move；@Override 核对方法签名，避免拼写错误导致根本没重写。"
          ],
          [
            "多态与动态分派",
            "父类类型引用调用被重写的实例方法时，运行期按实际对象选择实现，例如 Vehicle 引用指向 Bus 时执行 Bus.move。"
          ],
          [
            "声明类型与实际类型",
            "声明类型由变量写法决定，如 Vehicle；实际类型由创建的对象决定，如 new Bus 得到 Bus。两者用途不同。"
          ],
          [
            "字段隐藏与静态方法隐藏",
            "子类同名字段或静态方法不会得到实例方法式的动态分派；通过 Vehicle 类型表达式访问时按 Vehicle 选择。"
          ],
          [
            "重载的选择",
            "同名方法参数列表不同叫重载；编译时按参数表达式的类型选择。例如 Vehicle 变量传给 choose 时选 choose(Vehicle)。"
          ],
          [
            "instanceof 与类型转换",
            "instanceof 检查对象是否能作为某种类型使用。确认 vehicle instanceof Bus 后，才安全使用 (Bus) vehicle；盲目转换可能发生类型转换异常。"
          ],
          [
            "模式变量",
            "Java17可写 vehicle instanceof Bus bus，匹配成功时直接得到 Bus 类型变量 bus，免去再手写一次转换。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        Vehicle vehicle = new Bus();\n        System.out.println(\"方法：\" + vehicle.move());\n        System.out.println(\"字段：\" + vehicle.label);\n        System.out.println(\"静态：\" + vehicle.kind());\n        System.out.println(\"重载：\" + choose(vehicle));\n        if (vehicle instanceof Bus bus) {\n            System.out.println(\"座位：\" + bus.seats);\n        }\n    }\n    static String choose(Vehicle value) {\n        return \"交通工具参数\";\n    }\n    static String choose(Bus value) {\n        return \"公交参数\";\n    }\n}\nclass Vehicle {\n    String label = \"交通工具\";\n    String move() {\n        return \"移动\";\n    }\n    static String kind() {\n        return \"父类静态\";\n    }\n}\nclass Bus extends Vehicle {\n    String label = \"公交\";\n    int seats = 30;\n    @Override\n    String move() {\n        return \"公交行驶\";\n    }\n    static String kind() {\n        return \"子类静态\";\n    }\n}",
        "expectedOutput": "方法：公交行驶\n字段：交通工具\n静态：父类静态\n重载：交通工具参数\n座位：30\n",
        "exampleNote": "只有重写的实例方法 move 随实际 Bus 对象选择。字段、静态方法以及重载选择取决于编译时类型；instanceof 确认公交类型后，才访问它独有的 seats。",
        "quiz": {
          "question": "Vehicle v = new Bus(); 中，哪一种操作按实际 Bus 对象动态选择重写版本？",
          "choices": [
            "访问 v.label 字段",
            "调用被重写的实例方法 v.move()",
            "选择重载 choose(v)"
          ],
          "answer": 1,
          "explanation": "动态分派适用于被重写的实例方法。字段、静态方法和重载选择不能照搬这个规则。"
        },
        "practice": {
          "title": "真正重写公交的行驶方法",
          "description": "子类想重写 move，却误写为 go；@Override 会指出问题。修改子类方法名，让父类变量调用到公交版本。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Vehicle vehicle = new Bus();\n        System.out.println(vehicle.move());\n    }\n}\nclass Vehicle {\n    String move() {\n        return \"普通移动\";\n    }\n}\nclass Bus extends Vehicle {\n    @Override\n    String go() {\n        return \"公交出发\";\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Vehicle vehicle = new Bus();\n        System.out.println(vehicle.move());\n    }\n}\nclass Vehicle {\n    String move() {\n        return \"普通移动\";\n    }\n}\nclass Bus extends Vehicle {\n    @Override\n    String move() {\n        return \"公交出发\";\n    }\n}",
          "target": "公交出发\n",
          "requirements": [
            {
              "any": [
                "Override"
              ],
              "message": "请保留 @Override，让编译器核对重写关系。"
            },
            {
              "any": [
                "move"
              ],
              "message": "请重写并调用共同的 move 方法。"
            }
          ],
          "explanation": "重写必须与父类的方法名字、参数匹配；把 go 改回 move 后，Vehicle 引用会根据实际 Bus 对象执行子类实现。",
          "hints": [
            "对照父类与子类的两个方法名字。",
            "@Override 要求子类方法确实对应父类方法。",
            "把子类 go 改为 move，返回文字保持“公交出发”。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "自行车不能当成公交",
          "description": "当前实际对象是自行车，检查“是不是交通工具”不足以保证能转成公交。只修正类型判断，让它安全输出“不是公交”。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        Vehicle vehicle = new Bicycle();\n        if (vehicle instanceof Vehicle) {\n            Bus bus = (Bus) vehicle;\n            System.out.println(\"座位：\" + bus.seats);\n        } else {\n            System.out.println(\"不是公交\");\n        }\n    }\n}\nclass Vehicle {\n}\nclass Bus extends Vehicle {\n    int seats = 30;\n}\nclass Bicycle extends Vehicle {\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        Vehicle vehicle = new Bicycle();\n        if (vehicle instanceof Bus) {\n            Bus bus = (Bus) vehicle;\n            System.out.println(\"座位：\" + bus.seats);\n        } else {\n            System.out.println(\"不是公交\");\n        }\n    }\n}\nclass Vehicle {\n}\nclass Bus extends Vehicle {\n    int seats = 30;\n}\nclass Bicycle extends Vehicle {\n}",
          "target": "不是公交\n",
          "requirements": [
            {
              "any": [
                "instanceof"
              ],
              "message": "请用 instanceof 核对转换的目标类型，再执行转换。"
            }
          ],
          "explanation": "自行车也是交通工具，因此 instanceof Vehicle 会成立，但它不是公交。先检查 instanceof Bus，才能保证随后的公交转换安全。",
          "hints": [
            "对照类型判断与下一行强制转换的目标类型。",
            "能当交通工具，不代表能当公交。",
            "把 instanceof 后的 Vehicle 改成 Bus。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "分别改变实际类型和声明类型",
          "steps": [
            "保存完整示例为 Main.java，编译运行，对照五行输出。",
            "只把 new Bus() 改成 new Vehicle() 再运行：方法变为“移动”，座位分支不再执行，其余按声明类型选择的结果保持一致。",
            "恢复 new Bus()，把声明改成 Bus vehicle = new Bus();。用 --release 17 编译，先观察旧的 instanceof Bus bus 为什么多余。再把整个 if 块换成 System.out.println(\"座位：\" + vehicle.seats);，重新编译运行。"
          ],
          "verify": "最后一版的实例方法仍显示“公交行驶”，字段、静态方法和重载分别变为“公交”“子类静态”“公交参数”。声明已经是 Bus，可直接读 seats，无须再绑定同类型的模式变量。"
        },
        "takeaway": "重写的实例方法看实际对象；字段、静态方法和重载选择要看编译时类型。"
      },
      {
        "title": "让同样的学号真正表示同一个值",
        "objective": "为不可变值对象配套实现 equals、hashCode 和 toString。",
        "subtitle": "按学号内容判断相等，并配套生成哈希码和可读介绍。",
        "paragraphs": [
          "两个新建的学号即使数字相同，用 == 比较也不相等；按内容比较要重写 equals。",
          "本例学号由两个整数构成，用 private final 字段保存，并让类禁止继承，保持内容不变。",
          "equals 要对称、可传递，数据不变时结果一致；对象与自己相等，与 null 不相等。",
          "相等对象必须有相同 hashCode；哈希码相同的对象却可能不相等。",
          "toString 决定对象的文字介绍，本例把年级和序号拼成可读学号。"
        ],
        "teachingExample": "    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof StudentNumber number)) return false;\n        return grade == number.grade && serial == number.serial;\n    }",
        "tokens": [
          [
            "final class StudentNumber",
            "禁止其他类继承此值对象，避免子类改变相等规则。"
          ],
          [
            "private final int grade;",
            "年级由构造方法赋值一次，外部不能直接修改，整数本身也没有可变内部状态。"
          ],
          [
            "equals(Object other)",
            "参数使用 Object 才是重写 Object.equals；改成 StudentNumber 参数会变成重载。"
          ],
          [
            "if (this == other) return true;",
            "同一个对象必定与自己相等，直接交回true。"
          ],
          [
            "other instanceof StudentNumber number",
            "只接受同类值对象；传入 null 或其他类型都不会匹配。"
          ],
          [
            "grade == number.grade && serial == number.serial",
            "两个组成学号的字段都相等，才认为两个对象内容相等。"
          ],
          [
            "return 31 * grade + serial;",
            "用参与相等比较的字段计算哈希；相等对象必得相同结果，不同对象允许碰巧相同。"
          ],
          [
            "public String toString()",
            "自定义可读文字；打印对象时会使用它，避免依赖Object默认的类名与哈希形式。"
          ]
        ],
        "terms": [
          [
            "Object",
            "Java所有类的共同祖先；没有显式写 extends 的普通类也间接或直接继承它，例如 StudentNumber 获得 equals 等方法。"
          ],
          [
            "值对象与不可变",
            "值对象按内容代表一个值，例如学号7-12；不可变指创建后内容固定，本课用私有final整数字段且不提供修改入口。"
          ],
          [
            "equals 相等契约",
            "自反：a等于a；对称：a等于b则b等于a；传递：a等于b且b等于c则a等于c；数据不变时多次判断一致；a.equals(null)为false。"
          ],
          [
            "hashCode（哈希码）",
            "供哈希容器分组查找的整数。相等对象必须返回相同哈希码，反过来哈希相同不保证对象相等；不能把哈希码当唯一编号。"
          ],
          [
            "toString（文字表示）",
            "把对象描述为可读文字的方法，例如“学号：7-12”。默认输出不是业务内容，应按需要重写。"
          ],
          [
            "重写 equals 的签名",
            "必须是 public boolean equals(Object other)；例如 equals(StudentNumber other) 只是重载，不能替代Object的规则。"
          ]
        ],
        "example": "public class Main {\n    public static void main(String[] args) {\n        StudentNumber first = new StudentNumber(7, 12);\n        StudentNumber second = new StudentNumber(7, 12);\n        System.out.println(\"同一对象：\" + (first == second));\n        System.out.println(\"内容相等：\" + first.equals(second));\n        System.out.println(\"哈希相同：\" + (first.hashCode() == second.hashCode()));\n        System.out.println(first);\n        System.out.println(\"与空相等：\" + first.equals(null));\n    }\n}\nfinal class StudentNumber {\n    private final int grade;\n    private final int serial;\n    StudentNumber(int grade, int serial) {\n        this.grade = grade;\n        this.serial = serial;\n    }\n    @Override\n    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof StudentNumber number)) return false;\n        return grade == number.grade && serial == number.serial;\n    }\n    @Override\n    public int hashCode() {\n        return 31 * grade + serial;\n    }\n    @Override\n    public String toString() {\n        return \"学号：\" + grade + \"-\" + serial;\n    }\n}",
        "expectedOutput": "同一对象：false\n内容相等：true\n哈希相同：true\n学号：7-12\n与空相等：false\n",
        "exampleNote": "两次 new 得到不同对象，所以 == 为false；两个学号字段相同，所以 equals 为true，配套哈希也相同。toString 明确生成固定格式，null 经类型检查被安全判为不相等。",
        "quiz": {
          "question": "如果 a.equals(b) 为true，hashCode 必须满足什么规则？",
          "choices": [
            "a和b的哈希码必须不同",
            "a和b的哈希码必须相同",
            "哈希码必须就是学号序号"
          ],
          "answer": 1,
          "explanation": "相等对象必须有相同哈希码；不同对象可以发生哈希碰撞，所以仅比较哈希码不能判断内容相等。"
        },
        "practice": {
          "title": "不同序号不能误认为相同学号",
          "description": "相等判断漏掉了 serial，导致同年级不同序号也被认作相等。修正 equals 的字段比较，保留配套哈希和文字表示。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        StudentNumber first = new StudentNumber(7, 12);\n        StudentNumber second = new StudentNumber(7, 13);\n        System.out.println(\"内容相等：\" + first.equals(second));\n        System.out.println(first);\n    }\n}\nfinal class StudentNumber {\n    private final int grade;\n    private final int serial;\n    StudentNumber(int grade, int serial) {\n        this.grade = grade;\n        this.serial = serial;\n    }\n    @Override\n    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof StudentNumber number)) return false;\n        return grade == number.grade;\n    }\n    @Override\n    public int hashCode() {\n        return 31 * grade + serial;\n    }\n    @Override\n    public String toString() {\n        return \"学号：\" + grade + \"-\" + serial;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        StudentNumber first = new StudentNumber(7, 12);\n        StudentNumber second = new StudentNumber(7, 13);\n        System.out.println(\"内容相等：\" + first.equals(second));\n        System.out.println(first);\n    }\n}\nfinal class StudentNumber {\n    private final int grade;\n    private final int serial;\n    StudentNumber(int grade, int serial) {\n        this.grade = grade;\n        this.serial = serial;\n    }\n    @Override\n    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof StudentNumber number)) return false;\n        return grade == number.grade && serial == number.serial;\n    }\n    @Override\n    public int hashCode() {\n        return 31 * grade + serial;\n    }\n    @Override\n    public String toString() {\n        return \"学号：\" + grade + \"-\" + serial;\n    }\n}",
          "target": "内容相等：false\n学号：7-12\n",
          "requirements": [
            {
              "any": [
                "equals"
              ],
              "message": "请实现按学号字段比较的 equals。"
            },
            {
              "any": [
                "hashCode"
              ],
              "message": "请保留与 equals 配套的 hashCode。"
            }
          ],
          "explanation": "年级和序号共同构成学号，两个字段都相等才是同一个值。漏比较序号不仅会误判，也会破坏与当前hashCode的配套规则。",
          "hints": [
            "比较两份学号，找出哪一项不同。",
            "查看 equals 是否同时比较了年级和序号。",
            "用 && 连接 grade 比较与 serial 比较，只有两者都相等才交回true。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "让同编号的图书有相同的哈希码",
          "description": "两条图书记录只要 code 相同就相等。现在 hashCode 却返回展示顺序 displayOrder。修改它，让展示顺序不同的同编号图书也得到相同的哈希码。",
          "starter": "public class Main {\n    public static void main(String[] args) {\n        BookKey first = new BookKey(8, 1);\n        BookKey second = new BookKey(8, 2);\n        System.out.println(\"内容相等：\" + first.equals(second));\n        System.out.println(\"哈希相同：\" + (first.hashCode() == second.hashCode()));\n        System.out.println(first);\n    }\n}\nfinal class BookKey {\n    private final int code;\n    private final int displayOrder;\n    BookKey(int code, int displayOrder) {\n        this.code = code;\n        this.displayOrder = displayOrder;\n    }\n    @Override\n    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof BookKey key)) return false;\n        return code == key.code;\n    }\n    @Override\n    public int hashCode() {\n        return displayOrder;\n    }\n    @Override\n    public String toString() {\n        return \"图书编号：\" + code;\n    }\n}",
          "answer": "public class Main {\n    public static void main(String[] args) {\n        BookKey first = new BookKey(8, 1);\n        BookKey second = new BookKey(8, 2);\n        System.out.println(\"内容相等：\" + first.equals(second));\n        System.out.println(\"哈希相同：\" + (first.hashCode() == second.hashCode()));\n        System.out.println(first);\n    }\n}\nfinal class BookKey {\n    private final int code;\n    private final int displayOrder;\n    BookKey(int code, int displayOrder) {\n        this.code = code;\n        this.displayOrder = displayOrder;\n    }\n    @Override\n    public boolean equals(Object other) {\n        if (this == other) return true;\n        if (!(other instanceof BookKey key)) return false;\n        return code == key.code;\n    }\n    @Override\n    public int hashCode() {\n        return code;\n    }\n    @Override\n    public String toString() {\n        return \"图书编号：\" + code;\n    }\n}",
          "target": "内容相等：true\n哈希相同：true\n图书编号：8\n",
          "requirements": [
            {
              "any": [
                "equals"
              ],
              "message": "请保留以图书编号比较内容的 equals。"
            },
            {
              "any": [
                "hashCode"
              ],
              "message": "请修正 hashCode，保证相等对象哈希相同。"
            }
          ],
          "explanation": "equals 只用 code 判定身份，hashCode 也应依据这个相等字段计算。displayOrder 可以不同，所以不能单独拿它作为哈希码。",
          "hints": [
            "先看 equals 到底比较了哪个字段。",
            "两对象相等时，展示顺序仍可以不同。",
            "让 hashCode 返回 code，避免把无关展示顺序加入身份规则。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "逐条核对相等契约",
          "steps": [
            "保存完整示例为 Main.java，编译运行，核对五行固定输出。",
            "在 main 中新增 StudentNumber third = new StudentNumber(7, 12);，分别打印 first.equals(first)、first.equals(second)、second.equals(first)、second.equals(third)、first.equals(third)，应全为true。",
            "把 second 的序号改成13，再运行确认内容相等变为false；另外打印 first.equals(\"7-12\")，确认其他类型安全返回false。"
          ],
          "verify": "能观察自反、对称与传递；相同内容的哈希一致，null及其他类型不相等，打印对象始终得到明确的学号文字。"
        },
        "takeaway": "按内容相等就配套实现哈希，并用不可变数据和稳定文字表示守住值对象规则。"
      }
    ]
  }
];

