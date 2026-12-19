export default [
  {
    "number": 16,
    "title": "泛型",
    "stage": 3,
    "summary": "让类型参数表达约束，掌握泛型类、泛型方法、边界与通配符。",
    "sources": [
      {
        "title": "Oracle：泛型与通配符",
        "url": "https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html"
      },
      {
        "title": "Java 17：类型变量与参数化类型",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html"
      }
    ],
    "lessons": [
      {
        "title": "把类型变成参数",
        "objective": "用泛型类和泛型方法替代 Object 容器及强制转换。",
        "paragraphs": [
          "一个盒子既可以保存书名，也可以保存分数。把字段写成 Object 虽然都能装下，却把检查推迟到了运行时。泛型用类型参数记录盒子的承诺，让编译器在放入和取出时检查类型。",
          "声明 Box<T> 时，T 是等待调用者选择的类型位置；创建 Box<String> 后，相关字段和方法都按 String 检查。类型参数只能使用引用类型，因此整数要写 Integer，不能写基本类型 int。",
          "泛型方法在返回类型前声明自己的类型参数，例如 <T> T first。多数类型信息会在编译后擦除，不能用 new T() 创建对象，也不能把泛型当成运行时区分两个列表元素类型的标签。"
        ],
        "example": "class Box<T> {\n    private final T value;\n    Box(T value) { this.value = value; }\n    T get() { return value; }\n}\npublic class Main {\n    static <T> T echo(T value) { return value; }\n    public static void main(String[] args) {\n        Box<String> box = new Box<>(\"Java\");\n        String name = box.get();\n        System.out.println(name);\n        System.out.println(echo(42));\n    }\n}",
        "exampleNote": "本地编译运行后打印 Java 和 42；取值无须强制转换。",
        "quiz": {
          "question": "下面哪个泛型实参合法？",
          "choices": [
            "Box<int>",
            "Box<Integer>",
            "Box<void>"
          ],
          "answer": 1,
          "explanation": "类型参数接受引用类型；Integer 是 int 对应的包装类。"
        },
        "practice": {
          "title": "声明字符串盒子",
          "description": "补全类型参数，让盒子只接受字符串。",
          "template": "Box<___> box = new Box<>(\"课程\");",
          "answers": [
            "String",
            "java.lang.String"
          ],
          "explanation": "String 将放入和取出的类型连起来；Object 会丢掉这份精确信息。"
        },
        "check": {
          "title": "写泛型方法",
          "description": "在方法声明中引入独立的类型参数 T。",
          "template": "static ___ T identity(T value) { return value; }",
          "answers": [
            "<T>"
          ],
          "explanation": "类型参数列表放在返回类型前；只写 T 而不声明，编译器无法认识这个名字。"
        },
        "lab": {
          "title": "观察编译器守住容器",
          "steps": [
            "保存示例为 Main.java，执行 javac Main.java 与 java Main。",
            "把字符串盒子的构造实参改为 123，重新编译并阅读类型不兼容信息。",
            "恢复代码，增加 Box<Integer>，比较两种 get 方法的静态返回类型。"
          ],
          "verify": "合法代码打印两行；混入错误类型时编译失败，恢复后重新通过。"
        },
        "takeaway": "泛型把容器与方法的类型承诺提前交给编译器检查。"
      },
      {
        "title": "上界让泛型具备能力",
        "objective": "用 extends 上界限定可调用的方法，并理解泛型不变性。",
        "paragraphs": [
          "类型参数 T 如果没有上界，方法体只能依赖 Object 的能力。写成 T extends Number 后，编译器才允许调用 doubleValue，适合处理不同数值包装类型，同时拒绝完全无关的字符串。",
          "Integer 继承 Number，并不表示 List<Integer> 继承 List<Number>。如果允许这种赋值，就能经由 Number 列表放入小数，破坏原来整数列表的承诺。这种约束通常称为泛型的不变性。",
          "多个上界用 & 连接，若含类上界则必须写在最前；上界表达的是接口需求，不是列举允许值。不要为了少写一次方法而把所有输入都改成 Object，否则又回到运行时转换和出错。"
        ],
        "example": "import java.util.List;\npublic class Main {\n    static <T extends Number> double sum(List<T> values) {\n        double total = 0;\n        for (T value : values) {\n            total += value.doubleValue();\n        }\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(List.of(1, 2, 3)));\n        System.out.println(sum(List.of(1.5, 2.5)));\n    }\n}",
        "exampleNote": "结果分别为 6.0 与 4.0；String 不满足 Number 上界。",
        "quiz": {
          "question": "为什么 List<Integer> 不能直接赋给 List<Number>？",
          "choices": [
            "整数不是数字",
            "列表只能保存字符串",
            "否则可能向整数列表放入 Double"
          ],
          "answer": 2,
          "explanation": "编译器必须防止通过更宽的引用写入不符合原列表类型的元素。"
        },
        "practice": {
          "title": "声明数值上界",
          "description": "让 T 可以安全调用 doubleValue。",
          "template": "static <T extends ___> double asDouble(T value) { return value.doubleValue(); }",
          "answers": [
            "Number",
            "java.lang.Number"
          ],
          "explanation": "Number 声明了 doubleValue；Object 没有这个方法。"
        },
        "check": {
          "title": "增加可比较能力",
          "description": "补全上界，使 T 的两个实例能调用 compareTo。",
          "template": "static <T extends ___> T max(T a, T b) { return a.compareTo(b) >= 0 ? a : b; }",
          "answers": [
            "Comparable<T>"
          ],
          "explanation": "Comparable<T> 表达与同类型对象比较的能力；比较运算符不能直接比较任意对象。"
        },
        "lab": {
          "title": "比较三种列表签名",
          "steps": [
            "在本地运行求和示例，分别传入整数列表与小数列表。",
            "把参数改为 List<Number>，观察原来的 List<Integer> 变量不能直接传入。",
            "恢复泛型签名，尝试传入 List.of(\"1\")，阅读上界不匹配提示。"
          ],
          "verify": "两个数值列表均得到正确和；字符串列表被编译器拒绝。"
        },
        "takeaway": "上界提供可用能力，泛型不变性阻止从宽类型入口写坏窄类型容器。"
      },
      {
        "title": "通配符与读写方向",
        "objective": "区分 extends 生产者与 super 消费者，编写安全复制方法。",
        "paragraphs": [
          "问号表示某个尚不确定的类型。List<? extends Number> 的元素一定能当 Number 读取，但具体可能是 Integer 或 Double，所以不能随意添加任何非空数值，避免破坏调用者的列表。",
          "List<? super Integer> 表示元素类型至少能接收 Integer，因此适合写入整数；读取时只能稳妥地当 Object。记住方向比记住口号更可靠：方法从哪里读元素，又把元素写到哪里。",
          "复制方法同时需要源的可读能力和目标的可写能力，因此源用 extends，目标用 super。通配符不是不可修改的同义词，列表仍可能支持清空或移除；限制来自未知元素类型和具体容器实现。"
        ],
        "example": "import java.util.*;\npublic class Main {\n    static <T> void copy(List<? extends T> source,\n                         List<? super T> target) {\n        for (T item : source) {\n            target.add(item);\n        }\n    }\n    public static void main(String[] args) {\n        List<Integer> source = List.of(2, 4);\n        List<Number> target = new ArrayList<>();\n        copy(source, target);\n        System.out.println(target);\n    }\n}",
        "exampleNote": "目标列表得到 [2, 4]；源可读、目标可写的约束分别体现在签名中。",
        "quiz": {
          "question": "方法只需向参数列表添加 Integer，优先使用什么参数类型？",
          "choices": [
            "List<? super Integer>",
            "List<? extends Integer>",
            "List<?>"
          ],
          "answer": 0,
          "explanation": "super 表示元素类型能接收 Integer；另外两种未知类型不能保证安全写入。"
        },
        "practice": {
          "title": "读取数值来源",
          "description": "只读取列表里的 Number，允许整数列表和小数列表传入。",
          "template": "static double first(List<? ___ Number> values) { return values.get(0).doubleValue(); }",
          "answers": [
            "extends"
          ],
          "explanation": "extends 保证读出的元素至少具备 Number 能力；不能据此向来源写入任意 Number。"
        },
        "check": {
          "title": "写入整数目标",
          "description": "让目标既可为 List<Integer>，也可为 List<Number>。",
          "template": "static void addOne(List<? ___ Integer> values) { values.add(1); }",
          "answers": [
            "super"
          ],
          "explanation": "下界接受 Integer 或它的父类型列表；extends 描述来源，不能保证可写入整数。"
        },
        "lab": {
          "title": "验证生产与消费",
          "steps": [
            "运行复制示例，将目标分别改为 List<Number> 与 List<Object>。",
            "在 source 上直接尝试 add，区分泛型限制与 List.of 的不可修改限制。",
            "新建 ArrayList<Integer> 作为源，经 extends 引用尝试添加 3，检查编译错误。"
          ],
          "verify": "两种目标都成功接收整数；经 extends 引用添加非空元素在编译期被拒绝。"
        },
        "takeaway": "读来源用 extends，写目标用 super，先按数据方向确定签名。"
      }
    ]
  },
  {
    "number": 17,
    "title": "集合与数据结构",
    "stage": 3,
    "summary": "按顺序、唯一性、键值检索与处理顺序选择集合，再安全迭代和排序。",
    "sources": [
      {
        "title": "Java 17：集合工具",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Collections.html"
      },
      {
        "title": "Java 17：Map",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html"
      },
      {
        "title": "Java 17：Deque",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Deque.html"
      }
    ],
    "lessons": [
      {
        "title": "List、Set、Map 的职责",
        "objective": "根据重复、顺序和键值关系选用集合，并理解哈希契约。",
        "paragraphs": [
          "List 保存有顺序的元素，允许重复且能按下标访问；Set 表达不能重复的元素；Map 把一个键关联到一个值，重复放入同一键会更新值。先问业务需要什么，再选集合实现，别把所有数据都塞进列表。",
          "ArrayList 适合多数顺序存储与随机读取场景，HashSet 和 HashMap 适合基于键的查找。需要保留插入次序时可选 LinkedHashSet 或 LinkedHashMap，不能把某次看到的哈希遍历顺序当成稳定合同。",
          "哈希容器依赖 equals 与 hashCode 配合，相等对象必须有相同哈希值。对象作为键后，不应修改参与相等性判断的字段，否则它仍在旧桶中，后续查找可能失败；不可变键通常更容易正确使用。"
        ],
        "example": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> visits = new ArrayList<>();\n        visits.add(\"林\");\n        visits.add(\"林\");\n        Set<String> people = new LinkedHashSet<>(visits);\n        Map<String, Integer> scores = new HashMap<>();\n        scores.put(\"林\", 80);\n        scores.put(\"林\", 90);\n        System.out.println(visits.size());\n        System.out.println(people.size());\n        System.out.println(scores.get(\"林\"));\n    }\n}",
        "exampleNote": "依次输出 2、1、90；列表保留重复，集合去重，同键值被更新。",
        "quiz": {
          "question": "要用学号查找成绩，最直接的结构是什么？",
          "choices": [
            "Set<Integer>",
            "Map<String, Integer>",
            "List<Integer>"
          ],
          "answer": 1,
          "explanation": "Map 直接表达学号到成绩的关联；仅保存成绩无法定位学号。"
        },
        "practice": {
          "title": "保留首次出现次序",
          "description": "对 names 去重，保持原来的插入顺序。",
          "template": "Set<String> unique = new ___<>(names);",
          "answers": [
            "LinkedHashSet",
            "java.util.LinkedHashSet"
          ],
          "explanation": "LinkedHashSet 保存插入顺序；HashSet 不承诺遍历顺序。"
        },
        "check": {
          "title": "读取缺省次数",
          "description": "当键尚不存在时，把次数按零处理。",
          "template": "int count = counts.___(\"Java\", 0);",
          "answers": [
            "getOrDefault"
          ],
          "explanation": "getOrDefault 处理不存在的键；直接 get 后拆箱可能因为 null 抛异常。"
        },
        "lab": {
          "title": "设计一份签到表",
          "steps": [
            "运行示例，将访问列表扩充为三个姓名且包含重复。",
            "使用 LinkedHashMap 保存每个姓名最后一次签到时间字符串。",
            "打印总访问次数、去重人数及姓名对应时间，核对更新行为。"
          ],
          "verify": "总访问数与去重人数不同；同名键只保留最后放入的时间。"
        },
        "takeaway": "让集合结构对应业务关系，并遵守相等性与哈希值的合同。"
      },
      {
        "title": "队列、双端队列与迭代删除",
        "objective": "用 ArrayDeque 表达 FIFO/LIFO，并在遍历时安全移除。",
        "paragraphs": [
          "队列先处理最早到来的元素，适合任务排队；栈先处理最近加入的元素，适合撤销记录。ArrayDeque 同时提供首尾操作，offerLast 配 pollFirst 表示先进先出，push 配 pop 表示后进先出。",
          "poll 在队列为空时返回 null，因此适合检查后继续处理；remove 会在空队列时抛异常。ArrayDeque 不接受 null，避免把空元素和空队列混淆；它也不是线程安全容器，跨线程交接要另选并发队列。",
          "增强 for 通常借助迭代器遍历。遍历时直接调用原列表的结构修改方法容易触发并发修改异常，即使只有一个线程也一样。需要按条件删除时使用 iterator.remove 或 removeIf，明确由谁管理遍历状态。"
        ],
        "example": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<String> jobs = new ArrayDeque<>();\n        jobs.offerLast(\"编译\");\n        jobs.offerLast(\"测试\");\n        System.out.println(jobs.pollFirst());\n        List<Integer> nums = new ArrayList<>(List.of(1, 2, 3));\n        Iterator<Integer> it = nums.iterator();\n        while (it.hasNext()) {\n            if (it.next() % 2 != 0) it.remove();\n        }\n        System.out.println(nums);\n    }\n}",
        "exampleNote": "先打印编译，再打印 [2]；迭代器删除会同步维护自己的遍历状态。",
        "quiz": {
          "question": "ArrayDeque 实现先进先出应如何配对？",
          "choices": [
            "push 与 pop",
            "offerLast 与 pollFirst",
            "offerFirst 与 pollFirst"
          ],
          "answer": 1,
          "explanation": "从尾加入、从头取出才按入队先后处理；同端进出表现为栈。"
        },
        "practice": {
          "title": "取走队首",
          "description": "jobs 为空时返回 null，避免抛出空队列异常。",
          "template": "String next = jobs.___();",
          "answers": [
            "pollFirst",
            "poll"
          ],
          "explanation": "pollFirst 返回并移除首元素；peekFirst 只看不取，removeFirst 在空时抛异常。"
        },
        "check": {
          "title": "按条件删除",
          "description": "删除列表中所有负数，不手工维护下标。",
          "template": "values.___(n -> n < 0);",
          "answers": [
            "removeIf"
          ],
          "explanation": "removeIf 把条件删除交给集合实现；增强 for 内直接 remove 会干扰迭代。"
        },
        "lab": {
          "title": "队列与撤销栈",
          "steps": [
            "分别建立两个 ArrayDeque，把 A、B、C 按顺序加入。",
            "一个使用尾进头出，另一个使用 push 与 pop，记录处理次序。",
            "用 removeIf 删除列表中的空字符串，再尝试在增强 for 中直接删除并观察差异。"
          ],
          "verify": "队列输出 A、B、C，栈输出 C、B、A；条件删除后只保留非空字符串。"
        },
        "takeaway": "操作集合的两端决定处理顺序，遍历过程中的删除要交给迭代机制。"
      },
      {
        "title": "比较器、排序与查找前提",
        "objective": "用 Comparator 组合排序规则，并识别二分查找前置条件。",
        "paragraphs": [
          "排序不是集合天然具备的唯一顺序，而是一次明确的比较规则。Comparable 定义类型的自然顺序，Comparator 可为同一种类型提供多套业务顺序，例如先按长度排序，再按字母顺序处理长度相同的字符串。",
          "比较器应返回负数、零或正数来表达大小关系，并保持一致性。不要用 a-b 比较整数，因为极端值可能溢出；Integer.compare 或 comparingInt 已经处理这些边界，读者也更容易理解。",
          "二分查找要求数据已按相同规则排序，否则结果不可靠。List.of 创建的列表不能直接排序，先复制为 ArrayList；排序修改列表本身，若还需要原始顺序，就单独保存副本，不要依赖事后恢复。"
        ],
        "example": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(\n            List.of(\"Bo\", \"Anna\", \"Al\"));\n        Comparator<String> order = Comparator\n            .comparingInt(String::length)\n            .thenComparing(Comparator.naturalOrder());\n        names.sort(order);\n        System.out.println(names);\n        int index = Collections.binarySearch(names, \"Bo\", order);\n        System.out.println(index);\n    }\n}",
        "exampleNote": "结果为 [Al, Bo, Anna]，查找下标为 1；排序与查找使用同一比较器。",
        "quiz": {
          "question": "哪个整数比较写法可以避免减法溢出？",
          "choices": [
            "a - b",
            "Integer.compare(a, b)",
            "(int) (a - b)"
          ],
          "answer": 1,
          "explanation": "减法可能先发生溢出，后续强转无法补救；标准比较方法直接表达比较。"
        },
        "practice": {
          "title": "按分数升序",
          "description": "补全一个不会因整数减法溢出的比较表达式。",
          "template": "Comparator<Integer> order = (a, b) -> ___;",
          "answers": [
            "Integer.compare(a, b)",
            "a.compareTo(b)"
          ],
          "explanation": "这两种写法都遵循整数大小；a-b 在跨越极值时不安全。"
        },
        "check": {
          "title": "建立可排序副本",
          "description": "将只读来源 source 复制为可修改列表。",
          "template": "List<String> sorted = new ___<>(source);",
          "answers": [
            "ArrayList",
            "java.util.ArrayList"
          ],
          "explanation": "ArrayList 构造器复制来源元素；直接使用 List.of 得到的对象不支持排序。"
        },
        "lab": {
          "title": "实现两级排行榜",
          "steps": [
            "建立包含同分学生的列表，用 comparingInt 按分数排序。",
            "用 thenComparing 按姓名处理同分情况，保存并核对完整输出。",
            "对排序后的分数做二分查找，再故意打乱列表，解释为何不能再依赖结果。"
          ],
          "verify": "同分项有确定次序；二分查找只在满足排序前提时用于验证。"
        },
        "takeaway": "先定义可靠的比较规则，再让排序和查找共享这条规则。"
      }
    ]
  },
  {
    "number": 18,
    "title": "常用工具类",
    "stage": 3,
    "summary": "正确处理包装类型、常见数值计算、随机数以及大整数和精确小数。",
    "sources": [
      {
        "title": "Java 17：Integer",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html"
      },
      {
        "title": "Java 17：Math",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html"
      },
      {
        "title": "Java 17：BigDecimal",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html"
      }
    ],
    "lessons": [
      {
        "title": "包装、解析与 null",
        "objective": "区分基本类型、包装类型、解析失败与自动拆箱。",
        "paragraphs": [
          "集合需要对象，而 int 等基本类型不是对象，Integer 等包装类提供对应引用类型。自动装箱与拆箱减少语法负担，却没有消除两者差异：包装引用可以为 null，拆成基本类型时便会抛出异常。",
          "Integer.parseInt 把文本解析为 int，格式非法或数值超出范围都会抛 NumberFormatException。来自表单、文件或网络的字符串要在入口验证并报告原因，不能把错误静默改成零，让坏数据伪装成合法成绩。",
          "用 == 比较两个包装对象比较的是引用身份，某些缓存值恰好相同容易制造错觉。比较数值应先明确空值策略，再使用 equals 或安全拆箱；Objects.equals 能处理 null，但不同包装类型不会因为数值一样就相等。"
        ],
        "example": "import java.util.Objects;\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        try {\n            int score = Integer.parseInt(input);\n            Integer boxed = score;\n            System.out.println(boxed + 1);\n            System.out.println(Objects.equals(boxed, 42));\n        } catch (NumberFormatException ex) {\n            System.err.println(\"请输入范围内的整数\");\n        }\n    }\n}",
        "exampleNote": "合法输入打印 43 和 true；把输入改成 abc 会进入明确的错误分支。",
        "quiz": {
          "question": "Integer x = null; int n = x; 会发生什么？",
          "choices": [
            "n 自动成为零",
            "编译器生成随机数",
            "拆箱时抛 NullPointerException"
          ],
          "answer": 2,
          "explanation": "null 没有可拆出的 int 值；自动语法并不会提供缺省值。"
        },
        "practice": {
          "title": "解析整数输入",
          "description": "把字符串 text 解析成基本类型整数。",
          "template": "int value = Integer.___(text);",
          "answers": [
            "parseInt"
          ],
          "explanation": "parseInt 返回 int；必须在输入边界处理 NumberFormatException。"
        },
        "check": {
          "title": "空值安全比较",
          "description": "比较可能为 null 的两个 Integer 变量 a、b。",
          "template": "boolean same = Objects.___(a, b);",
          "answers": [
            "equals"
          ],
          "explanation": "Objects.equals 先处理空值再比较内容；a.equals(b) 在 a 为 null 时会失败。"
        },
        "lab": {
          "title": "输入边界实验",
          "steps": [
            "运行示例，依次输入 42、abc 与超过 int 范围的大整数。",
            "新增 null 包装变量并尝试拆箱，定位异常发生的那一行。",
            "改成显式判断后再使用，记录缺失值与合法零的区别。"
          ],
          "verify": "合法整数可参与运算；格式错误和越界被报告；空值不会被当成零混入计算。"
        },
        "takeaway": "包装类型带来对象能力，也带来空值、身份比较和解析边界。"
      },
      {
        "title": "Math 与可复现随机数",
        "objective": "掌握常用数学函数、溢出检查和随机数的使用边界。",
        "paragraphs": [
          "Math 提供绝对值、最值、开方、幂与舍入等常用运算，优先查标准库再手写公式。整数运算仍受类型范围限制，addExact 等方法可在溢出时抛异常；abs 对最小整数也存在无法表示正值的边界。",
          "Random 的伪随机序列由内部状态生成，固定种子适合让练习与测试可复现。nextInt(bound) 的上界不包含在结果中，所以模拟六面骰子用 nextInt(6)+1，而不是把浮点随机数随意取整。",
          "伪随机不等于安全随机。游戏测试可用 Random，生成令牌、密码重置码等安全材料应使用 SecureRandom，并交给适当的编码和长度策略；不要以当前时间作为种子来伪装不可预测性。"
        ],
        "example": "import java.util.Random;\npublic class Main {\n    public static void main(String[] args) {\n        Random random = new Random(7);\n        for (int i = 0; i < 3; i++) {\n            int dice = random.nextInt(6) + 1;\n            System.out.println(dice);\n        }\n        System.out.println(Math.sqrt(81));\n        System.out.println(Math.max(12, 20));\n        System.out.println(Math.addExact(100, 200));\n    }\n}",
        "exampleNote": "相同种子在相同调用顺序下产生相同序列；之后打印 9.0、20、300。",
        "quiz": {
          "question": "new Random(7) 最适合哪种需求？",
          "choices": [
            "可复现的测试数据",
            "密码重置令牌",
            "证明真随机"
          ],
          "answer": 0,
          "explanation": "固定种子便于复现；Random 不适合安全令牌。"
        },
        "practice": {
          "title": "生成骰子点数",
          "description": "补全 nextInt 的上界，使结果范围恰好为 1 至 6。",
          "template": "int dice = random.nextInt(___) + 1;",
          "answers": [
            "6"
          ],
          "explanation": "nextInt(6) 产生 0 到 5，加一后才是六种点数。"
        },
        "check": {
          "title": "发现整数溢出",
          "description": "选择遇到 int 加法溢出会抛异常的方法。",
          "template": "int total = Math.___(left, right);",
          "answers": [
            "addExact"
          ],
          "explanation": "普通加法发生溢出会回绕；addExact 将超出范围变成可处理的异常。"
        },
        "lab": {
          "title": "复现与边界",
          "steps": [
            "用固定种子连续生成十个骰子点数，两次运行保存输出。",
            "把种子改掉并观察序列变化，确认每个结果仍在范围内。",
            "使用 addExact 计算 Integer.MAX_VALUE 与 1 的和，捕获并解释异常。"
          ],
          "verify": "固定种子序列可重复；点数均在 1–6；越界加法被明确检测。"
        },
        "takeaway": "标准数学工具处理边界，随机数工具必须匹配复现或安全需求。"
      },
      {
        "title": "BigInteger 与 BigDecimal",
        "objective": "处理超大整数和十进制精确计算，明确舍入与比较规则。",
        "paragraphs": [
          "BigInteger 表示超出 long 范围的整数，BigDecimal 表示带十进制刻度的数值。它们都不可变，add 和 multiply 返回新对象，调用后若不保存返回值，原变量不会发生改变，这与基本类型的重新赋值一样需要明确。",
          "金额常从字符串构造 BigDecimal，例如 new BigDecimal(\"0.1\")，避免先经过二进制浮点误差。对不能有限表示的小数做除法，要指定刻度与舍入模式；否则某些除法会抛 ArithmeticException。",
          "BigDecimal 的 equals 同时比较数值和刻度，1.0 与 1.00 并不相等；只比较数值大小时用 compareTo。金额最终保留几位、如何舍入属于业务规则，应显式写出，不能依赖打印结果或随意去掉末尾零。"
        ],
        "example": "import java.math.*;\npublic class Main {\n    public static void main(String[] args) {\n        BigInteger huge = new BigInteger(\"99999999999999999999\");\n        System.out.println(huge.add(BigInteger.ONE));\n        BigDecimal price = new BigDecimal(\"0.10\");\n        BigDecimal total = price.multiply(new BigDecimal(\"3\"));\n        System.out.println(total.toPlainString());\n        BigDecimal part = BigDecimal.ONE.divide(\n            new BigDecimal(\"3\"), 2, RoundingMode.HALF_UP);\n        System.out.println(part);\n        System.out.println(new BigDecimal(\"1.0\").compareTo(new BigDecimal(\"1.00\")));\n    }\n}",
        "exampleNote": "超大整数准确加一；小数结果依次为 0.30、0.33、0。",
        "quiz": {
          "question": "只想比较 1.0 与 1.00 的数值，应使用什么？",
          "choices": [
            "==",
            "equals",
            "compareTo 返回零"
          ],
          "answer": 2,
          "explanation": "compareTo 按数值大小比较，equals 还考虑刻度。"
        },
        "practice": {
          "title": "避免浮点来源",
          "description": "从精确十进制文本创建金额，不先转为 double。",
          "template": "BigDecimal price = new BigDecimal(___);",
          "answers": [
            "\"0.1\""
          ],
          "explanation": "字符串构造器直接解析十进制；传入 0.1 会携带 double 的二进制近似。"
        },
        "check": {
          "title": "保存不可变运算结果",
          "description": "把额外收费 fee 真正累计到 total 变量中。",
          "template": "total = total.___(fee);",
          "answers": [
            "add"
          ],
          "explanation": "add 返回新 BigDecimal；只调用 total.add(fee) 而不接收结果不会改变 total。"
        },
        "lab": {
          "title": "写出明确金额规则",
          "steps": [
            "运行示例，比较 BigDecimal(\"0.1\") 与 BigDecimal(0.1) 的显示结果。",
            "计算三人分摊 10 元，分别指定两位小数与不同舍入模式。",
            "比较 1.0 与 1.00 的 equals 和 compareTo，写下适用场景。"
          ],
          "verify": "能展示浮点来源差异；分摊位数明确；数值相等与刻度相等得到不同判断。"
        },
        "takeaway": "精确数值从精确来源构造，并显式保存结果、选择舍入和比较规则。"
      }
    ]
  }
,
{
    "number": 19,
    "title": "日期时间与正则表达式",
    "stage": 3,
    "summary": "区分日期、时刻和时区，严格格式化时间，并用正则完成有限范围的文本匹配。",
    "sources": [
      {
        "title": "Java 17：日期时间 API",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/package-summary.html"
      },
      {
        "title": "Java 17：DateTimeFormatter",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/format/DateTimeFormatter.html"
      },
      {
        "title": "Java 17：Pattern",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/regex/Pattern.html"
      }
    ],
    "lessons": [
      {
        "title": "日期、时刻与时区",
        "objective": "按业务语义选择 LocalDate、Instant 和 ZonedDateTime。",
        "paragraphs": [
          "生日只需要日期，会议开始时间却必须能定位到时间线上的时刻。LocalDate 表达年月日，LocalDateTime 表达没有时区的墙上时间，Instant 表达统一时间线上的点；选错类型会让信息在跨地区传递时悄悄丢失。",
          "时区不是固定偏移量的另一个名字。同一地区可能因夏令时在一年中改变偏移，某些本地时间甚至重复或不存在。用 ZoneId 保存地区规则，用 ZonedDateTime 把本地日期时间与规则结合，再按需要转换。",
          "java.time 的核心值类型不可变，plusDays 不会修改原日期，必须接收新结果。计算日历中的明天优先加一天，计算精确经过秒数则使用 Duration；夏令时附近的一天不一定等于固定二十四小时。"
        ],
        "example": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate birthday = LocalDate.of(2000, 2, 29);\n        LocalDate next = birthday.plusDays(1);\n        Instant instant = Instant.parse(\"2026-01-01T00:00:00Z\");\n        ZonedDateTime shanghai = instant.atZone(ZoneId.of(\"Asia/Shanghai\"));\n        ZonedDateTime london = instant.atZone(ZoneId.of(\"Europe/London\"));\n        System.out.println(next);\n        System.out.println(shanghai);\n        System.out.println(london);\n        System.out.println(shanghai.toInstant().equals(london.toInstant()));\n    }\n}",
        "exampleNote": "两个地区显示不同本地时间，转换回 Instant 后相等；生日原对象不变。",
        "quiz": {
          "question": "要保存跨时区可统一比较的日志发生时刻，应优先选择什么？",
          "choices": [
            "LocalDate",
            "Instant",
            "只含小时的字符串"
          ],
          "answer": 1,
          "explanation": "Instant 在统一时间线上定位时刻，不依赖查看者所在时区。"
        },
        "practice": {
          "title": "指定地区规则",
          "description": "为上海显示创建时区，不使用机器默认值。",
          "template": "ZoneId zone = ZoneId.of(___);",
          "answers": [
            "\"Asia/Shanghai\""
          ],
          "explanation": "地区标识清楚表达业务时区；系统默认时区可能随部署环境改变。"
        },
        "check": {
          "title": "接收新日期",
          "description": "把日期向后移一天并保存结果。",
          "template": "date = date.___(1);",
          "answers": [
            "plusDays"
          ],
          "explanation": "LocalDate 不可变，plusDays 返回新对象；忽略返回值不会更新 date。"
        },
        "lab": {
          "title": "同一时刻的两地显示",
          "steps": [
            "运行示例，记录上海与伦敦的显示时间及末尾偏移。",
            "把时刻换到七月，检查伦敦的时区规则是否改变偏移。",
            "将显示结果分别转回 Instant，验证它们仍指向同一时刻。"
          ],
          "verify": "两地显示不同，但 Instant 相等；能观察到地区规则与固定偏移的区别。"
        },
        "takeaway": "先分清日历信息与时间线时刻，再显式选择时区。"
      },
      {
        "title": "格式化、严格解析与时间差",
        "objective": "使用 DateTimeFormatter 严格解析日期，区分 Period 和 Duration。",
        "paragraphs": [
          "格式化把日期值变成供人阅读的文本，解析则反过来重建值。DateTimeFormatter 可以复用且线程安全，模式里的大小写有含义；通常用 uuuu 表达公历年份，不要把周所属年份 YYYY 混进普通日期格式。",
          "输入看起来像日期并不代表日期真的存在。严格解析会拒绝二月三十日，适合表单边界校验；解析失败时报告具体输入错误，而不是让自动调整后的另一日期进入业务，造成用户看不到的数据变化。",
          "Period 描述年月日组成的日历间隔，Duration 描述秒与纳秒组成的经过时间。计算年龄与订阅月份更接近日历问题，测量两个 Instant 的间隔则属于时间线问题，不要把两种间隔随意互换。"
        ],
        "example": "import java.time.*;\nimport java.time.format.*;\npublic class Main {\n    public static void main(String[] args) {\n        DateTimeFormatter format = DateTimeFormatter\n            .ofPattern(\"uuuu/MM/dd\")\n            .withResolverStyle(ResolverStyle.STRICT);\n        LocalDate start = LocalDate.parse(\"2026/02/28\", format);\n        LocalDate end = start.plusMonths(1);\n        System.out.println(end.format(format));\n        System.out.println(Period.between(start, end));\n        System.out.println(Duration.between(Instant.EPOCH, Instant.EPOCH.plusSeconds(90)));\n    }\n}",
        "exampleNote": "显示月底日期、日历间隔与 PT1M30S；将输入改为不存在日期会解析失败。",
        "quiz": {
          "question": "验证用户输入的 2026/02/30，哪种方式更可靠？",
          "choices": [
            "只检查字符长度",
            "严格解析为 LocalDate",
            "截取前十个字符"
          ],
          "answer": 1,
          "explanation": "严格解析同时检查结构与真实日历合法性，长度检查做不到。"
        },
        "practice": {
          "title": "开启严格日期校验",
          "description": "补全解析模式，拒绝不存在的日历日期。",
          "template": "formatter = formatter.withResolverStyle(ResolverStyle.___);",
          "answers": [
            "STRICT"
          ],
          "explanation": "STRICT 严格验证字段组合；宽松调整可能把错误输入变成另一个日期。"
        },
        "check": {
          "title": "计算经过秒数",
          "description": "start、end 都是 Instant，求它们相隔的秒数。",
          "template": "long seconds = ___.between(start, end).getSeconds();",
          "answers": [
            "Duration",
            "java.time.Duration"
          ],
          "explanation": "Duration 用于时间线上的经过时间；Period 面向年月日，不能替代这里的运算。"
        },
        "lab": {
          "title": "制作日期输入验证器",
          "steps": [
            "复制示例并给 parse 调用添加 DateTimeParseException 错误提示。",
            "分别测试平年二月二十九日、闰年二月二十九日与二月三十日。",
            "对同一对日期输出 Period，并对两个 Instant 输出 Duration，写下单位区别。"
          ],
          "verify": "合法闰日被接受，非法日期被明确拒绝；两种间隔具有不同语义。"
        },
        "takeaway": "用严格解析守住输入，用日历间隔或经过时间表达正确的问题。"
      },
      {
        "title": "正则的匹配范围与转义",
        "objective": "区分 matches 与 find，理解 Java 字符串和正则的两层转义。",
        "paragraphs": [
          "正则表达式描述字符排列规则，适合检查格式与提取局部文本。matches 要求整个输入符合模式，find 则逐段寻找匹配；验证一个字段与从一段日志提取编号是两种任务，不应因为都叫匹配而混为一谈。",
          "Java 字符串先处理一次反斜杠，正则引擎再处理一次，因此正则里的反斜杠通常要在源码中写成两个。重复使用的模式可以预编译为 Pattern，Matcher 则保存某次匹配的位置状态，不适合跨线程共享。",
          "正则校验应保持范围清楚。简单编号格式适合正则，完整网络地址、嵌套语法或复杂业务合法性通常应使用专门解析器。不要把未经处理的用户文本拼成模式；匹配字面文本可用 Pattern.quote。"
        ],
        "example": "import java.util.regex.*;\npublic class Main {\n    public static void main(String[] args) {\n        Pattern id = Pattern.compile(\"[A-Z]{2}\\\\d{3}\");\n        System.out.println(id.matcher(\"AB123\").matches());\n        System.out.println(id.matcher(\"xAB123y\").matches());\n        Matcher matcher = id.matcher(\"任务 AB123 和 CD456\");\n        while (matcher.find()) {\n            System.out.println(matcher.group());\n        }\n        String literal = Pattern.quote(\"a+b\");\n        System.out.println(\"a+b\".matches(literal));\n    }\n}",
        "exampleNote": "完整校验分别为 true、false；find 提取两个编号，quote 使加号按字面解释。",
        "quiz": {
          "question": "从一段文本中逐个提取订单编号应使用什么？",
          "choices": [
            "Matcher.find()",
            "只调用 matches()",
            "String.length()"
          ],
          "answer": 0,
          "explanation": "find 逐次寻找子串匹配，matches 要求整个输入匹配。"
        },
        "practice": {
          "title": "完整验证编号",
          "description": "检查 text 是否整体符合已编译的 pattern。",
          "template": "boolean valid = pattern.matcher(text).___();",
          "answers": [
            "matches"
          ],
          "explanation": "matches 覆盖整个输入；find 可能接受带额外前后内容的字符串。"
        },
        "check": {
          "title": "保护字面输入",
          "description": "把用户的字符串作为普通文本放入正则，而不执行其中元字符。",
          "template": "String safe = Pattern.___(userText);",
          "answers": [
            "quote"
          ],
          "explanation": "quote 为字面文本创建安全的正则表示；直接拼接可能改变模式含义。"
        },
        "lab": {
          "title": "从日志提取编号",
          "steps": [
            "运行示例，加入合法编号、缺位编号和前后夹杂文本。",
            "分别记录 matches 与 find 对同一输入的结果。",
            "把模式改为捕获字母和数字两组，打印 group(1) 与 group(2)。"
          ],
          "verify": "整体验证与局部提取结果不同；两组内容能分别取出且不存在的编号不被接受。"
        },
        "takeaway": "先确定完整验证还是局部提取，再处理两层转义与字面输入。"
      }
    ]
  },
  {
    "number": 20,
    "title": "文件与输入输出",
    "stage": 3,
    "summary": "从字节、字符和编码出发，学习缓冲与资源关闭，再理解 Files、Channel 和 Buffer。",
    "sources": [
      {
        "title": "Java 17：Files",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html"
      },
      {
        "title": "Oracle：基本文件输入输出",
        "url": "https://docs.oracle.com/javase/tutorial/essential/io/file.html"
      },
      {
        "title": "Java 17：Buffer",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/Buffer.html"
      }
    ],
    "lessons": [
      {
        "title": "字节、字符与编码",
        "objective": "区分二进制复制与文本解码，显式选择 UTF-8。",
        "paragraphs": [
          "磁盘与网络保存的是字节，字符是解码后的文本含义。图片、压缩包等二进制内容应使用字节流直接处理；文本则必须按相同编码写入与读取，否则同一组字节可能被解释成乱码，甚至丢失原始信息。",
          "InputStream 与 OutputStream 面向字节，Reader 与 Writer 面向字符，InputStreamReader 是两者之间的解码桥梁。一个汉字不一定只占一个字节，字符数量、UTF-16 长度与文件字节数也不能直接当成同一个数。",
          "编码应在文件格式或接口约定中明确，示例使用 StandardCharsets.UTF_8。Java 17 的某些默认编码依赖运行环境，所以不要靠本机恰好正常来证明可移植；读取外部文本时也要处理格式与编码错误。"
        ],
        "example": "import java.nio.charset.StandardCharsets;\nimport java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"你好 Java\";\n        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);\n        String restored = new String(bytes, StandardCharsets.UTF_8);\n        System.out.println(text.length());\n        System.out.println(bytes.length);\n        System.out.println(Arrays.toString(bytes));\n        System.out.println(restored);\n        System.out.println(text.equals(restored));\n    }\n}",
        "exampleNote": "本例 UTF-16 长度为 7，UTF-8 字节数为 11；一致编码可还原原文。",
        "quiz": {
          "question": "复制 PNG 文件时最合适的处理方式是什么？",
          "choices": [
            "把每行解析为字符串",
            "把二进制字节原样复制",
            "按逗号分隔文本"
          ],
          "answer": 1,
          "explanation": "图片是二进制格式，按文本解码再编码可能破坏字节内容。"
        },
        "practice": {
          "title": "明确输出编码",
          "description": "将 text 按 UTF-8 编码为字节。",
          "template": "byte[] bytes = text.getBytes(StandardCharsets.___);",
          "answers": [
            "UTF_8"
          ],
          "explanation": "显式 UTF-8 避免依赖机器默认编码；编码必须与读取约定一致。"
        },
        "check": {
          "title": "桥接字节到字符",
          "description": "in 是输入字节流，把它按 UTF-8 解码为 Reader。",
          "template": "Reader reader = new ___(in, StandardCharsets.UTF_8);",
          "answers": [
            "InputStreamReader",
            "java.io.InputStreamReader"
          ],
          "explanation": "InputStreamReader 负责字节解码；BufferedReader 负责缓冲，职责不同。"
        },
        "lab": {
          "title": "测量文本的两种长度",
          "steps": [
            "运行示例，把文本分别换成英文、汉字与一个表情符号。",
            "记录 String.length 与 UTF-8 bytes.length，解释它们计算的单位。",
            "将读写编码故意设为不同值，观察乱码后恢复统一编码。"
          ],
          "verify": "能用实际长度说明字节数不等于字符串长度；统一编码后原文完整还原。"
        },
        "takeaway": "字节负责存储，编码连接字节与字符，文本边界要写明编码。"
      },
      {
        "title": "缓冲、逐行读取与自动关闭",
        "objective": "用 try-with-resources 关闭资源，并按数据规模选择读取方式。",
        "paragraphs": [
          "每读一个字符都访问底层文件会增加调用开销，缓冲层会先读取一块数据再逐步交给程序。BufferedReader 还提供 readLine，适合逐行文本处理；它会去掉行结束符，若要原样复制文件不能忽略这种变化。",
          "文件句柄是需要释放的外部资源，垃圾回收不是及时关闭文件的保证。try-with-resources 在正常完成或抛异常时都会关闭已成功创建的资源，而且能保留关闭时的异常信息，通常比手写 finally 更可靠。",
          "readString 和 readAllLines 简单，但会把全部内容放进内存，适合小文件。大文件应逐行处理或使用受控缓冲；Files.lines 返回的流同样占用文件资源，要放进 try-with-resources，不能只因为叫 Stream 就忘记关闭。"
        ],
        "example": "import java.nio.file.*;\nimport java.nio.charset.StandardCharsets;\nimport java.io.*;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"lesson-\", \".txt\");\n        Files.writeString(file, \"Java\\nIO\\n\", StandardCharsets.UTF_8);\n        try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {\n            String line;\n            while ((line = reader.readLine()) != null) {\n                System.out.println(line);\n            }\n        }\n        Files.delete(file);\n    }\n}",
        "exampleNote": "在本地临时文件写入并读取两行，读取器自动关闭后删除临时文件。",
        "quiz": {
          "question": "Files.lines(path) 返回的流应该怎样使用？",
          "choices": [
            "等待垃圾回收关闭",
            "放入 try-with-resources",
            "只能用在网页里"
          ],
          "answer": 1,
          "explanation": "它与文件资源关联，需要显式关闭；终止操作并不代替关闭责任。"
        },
        "practice": {
          "title": "自动关闭文本读取器",
          "description": "补全语法，使离开作用域时自动关闭 reader。",
          "template": "___ (var reader = Files.newBufferedReader(path)) { System.out.println(reader.readLine()); }",
          "answers": [
            "try"
          ],
          "explanation": "带资源声明的 try 会自动关闭 AutoCloseable 资源；普通代码块不会。"
        },
        "check": {
          "title": "逐行读取",
          "description": "从 BufferedReader 读取下一行，文件结束时得到 null。",
          "template": "String line = reader.___();",
          "answers": [
            "readLine"
          ],
          "explanation": "readLine 返回一行文本且不含换行符；read 返回一个字符的数值。"
        },
        "lab": {
          "title": "统计本地文本行数",
          "steps": [
            "创建一个包含三行 UTF-8 文本的小文件。",
            "用 BufferedReader 和计数变量逐行统计，并在 try-with-resources 中管理资源。",
            "改用 Files.lines 加 count，并同样自动关闭，核对两种统计结果。"
          ],
          "verify": "两个实现均得到三行；读取结束后可立即重命名或删除文件。"
        },
        "takeaway": "缓冲减少底层访问，自动关闭释放资源，文件规模决定读取策略。"
      },
      {
        "title": "Path、Files 与 NIO 缓冲区",
        "objective": "理解路径操作及 Channel 与 Buffer 的读写状态切换。",
        "paragraphs": [
          "Path 是路径的表示，创建 Path 不会自动创建文件；Files 才执行存在检查、目录创建、复制与移动。normalize 只做词法整理，不代表路径真实存在，也不能单靠它解决符号链接或可信目录之外的访问问题。",
          "NIO 使用 Channel 在文件或网络与 Buffer 之间传输数据。Buffer 的 position 表示当前位置，limit 表示当前操作边界；写入后调用 flip 把刚写的数据区切为待读区，不是把内容倒序，也不是清空数据。",
          "Channel 和 Buffer 不自动等于非阻塞。文件通道通常仍是阻塞操作，SocketChannel 才能配置非阻塞并结合 Selector。读取可能只得到一部分数据，写入也可能未全部完成，因此实际协议与文件处理要按返回值循环推进。"
        ],
        "example": "import java.nio.*;\nimport java.nio.charset.StandardCharsets;\npublic class Main {\n    public static void main(String[] args) {\n        byte[] data = \"Java\".getBytes(StandardCharsets.UTF_8);\n        ByteBuffer buffer = ByteBuffer.allocate(16);\n        buffer.put(data);\n        System.out.println(buffer.position());\n        buffer.flip();\n        byte[] received = new byte[buffer.remaining()];\n        buffer.get(received);\n        System.out.println(new String(received, StandardCharsets.UTF_8));\n        System.out.println(buffer.remaining());\n    }\n}",
        "exampleNote": "输出 4、Java、0；flip 通过调整状态让后续读取只覆盖实际写入内容。",
        "quiz": {
          "question": "ByteBuffer 写入后调用 flip 的作用是什么？",
          "choices": [
            "反转字节排列",
            "切换为读取已写区域的状态",
            "立即清除全部字节"
          ],
          "answer": 1,
          "explanation": "flip 将 limit 设为原 position，并把 position 设为零。"
        },
        "practice": {
          "title": "切换读取状态",
          "description": "put 完成后准备从头读取刚写入的数据。",
          "template": "buffer.___();",
          "answers": [
            "flip"
          ],
          "explanation": "flip 设置待读边界；clear 用于准备再次写入，会把整个容量设为可操作区。"
        },
        "check": {
          "title": "创建嵌套目录",
          "description": "创建 path 及它缺失的父目录。",
          "template": "Files.___(path);",
          "answers": [
            "createDirectories"
          ],
          "explanation": "createDirectories 会补齐缺失父目录；createDirectory 只创建一级。"
        },
        "lab": {
          "title": "查看缓冲区状态",
          "steps": [
            "运行示例，在 put、flip、get 后分别打印 position、limit、capacity。",
            "把缓冲区容量调小，观察 BufferOverflowException 并改回正确容量。",
            "本地创建两级目录，用 Files.copy 复制一个小文件，核对目标内容。"
          ],
          "verify": "状态变化与写入、读取阶段一致；目标文件存在且内容与来源一致。"
        },
        "takeaway": "NIO 的关键是路径、通道与缓冲状态，而不是一律非阻塞。"
      }
    ]
  },
  {
    "number": 21,
    "title": "Lambda与Stream",
    "stage": 3,
    "summary": "用函数接口传递行为，理解惰性流处理、分组汇总与 Optional 的边界。",
    "sources": [
      {
        "title": "Java 17：Stream 包",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/package-summary.html"
      },
      {
        "title": "Java 17：Collectors",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html"
      },
      {
        "title": "Java 17：Optional",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html"
      }
    ],
    "lessons": [
      {
        "title": "函数接口与方法引用",
        "objective": "用 Lambda 与方法引用实现单一抽象方法接口。",
        "paragraphs": [
          "有时方法需要的不是一个数据，而是一项规则，例如如何过滤成绩。函数接口只有一个抽象方法，Lambda 给出该方法的实现，让行为像参数一样传递；编译器根据目标接口判断输入参数与返回值的类型。",
          "Predicate 负责真假判断，Function 负责输入到输出的转换，Consumer 消费数据而不返回结果，Supplier 提供结果。理解这四种形状比背诵大量语法更有用，也能避免把有副作用的操作误放进纯转换步骤。",
          "方法引用是已有方法适合目标接口时的简写，例如 String::length。Lambda 捕获的局部变量必须是 final 或事实上不再赋值；这不表示所引用对象自动不可变，也不表示多线程共享该对象就变得安全。"
        ],
        "example": "import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<String> longEnough = text -> text.length() >= 3;\n        Function<String, Integer> length = String::length;\n        Consumer<String> print = System.out::println;\n        Supplier<String> greeting = () -> \"Java\";\n        String value = greeting.get();\n        if (longEnough.test(value)) {\n            print.accept(value);\n            System.out.println(length.apply(value));\n        }\n    }\n}",
        "exampleNote": "四种接口分别通过 test、apply、accept、get 调用，打印 Java 与 4。",
        "quiz": {
          "question": "把一个 String 转换为 Integer 长度，最匹配哪个接口？",
          "choices": [
            "Function<String, Integer>",
            "Consumer<Integer>",
            "Supplier<String>"
          ],
          "answer": 0,
          "explanation": "Function 表达一个输入到一个输出；Consumer 没有返回值。"
        },
        "practice": {
          "title": "创建过滤规则",
          "description": "声明一个判断整数是否为正数的函数接口变量。",
          "template": "___<Integer> positive = n -> n > 0;",
          "answers": [
            "Predicate",
            "java.util.function.Predicate"
          ],
          "explanation": "Predicate 的抽象方法 test 返回 boolean，正好表达筛选条件。"
        },
        "check": {
          "title": "引用现有实例方法",
          "description": "使用方法引用表达把字符串转换为大写。",
          "template": "Function<String, String> upper = String::___;",
          "answers": [
            "toUpperCase"
          ],
          "explanation": "目标接口的输入成为方法接收者；引用方法必须符合参数和返回类型。"
        },
        "lab": {
          "title": "把硬编码规则变成参数",
          "steps": [
            "写一个接受 Predicate<Integer> 的方法，打印列表中符合规则的数。",
            "分别传入偶数规则与大于十分的规则，复用同一遍历方法。",
            "把一个 Lambda 改写为兼容的方法引用，比较调用结果。"
          ],
          "verify": "同一方法可执行不同筛选规则；改写前后输出一致。"
        },
        "takeaway": "函数接口定义行为形状，Lambda 或方法引用提供具体行为。"
      },
      {
        "title": "惰性流水线与终止操作",
        "objective": "组合 filter、map 和终止操作，避免重用已消费的流。",
        "paragraphs": [
          "Stream 描述一条处理元素的流水线，它本身不是存放元素的集合。filter、map 等中间操作通常只记录规则，遇到 toList、count 或 reduce 等终止操作才开始消费来源，这种机制称为惰性执行。",
          "filter 保留满足条件的元素，map 把每个元素转换成新值，flatMap 则把每个元素产生的多个结果摊平。选对操作能直接表达意图；只为凑链式写法而把简单控制流变成复杂嵌套，通常更难检查错误。",
          "一个 Stream 只能使用一次，终止操作后应从来源重新创建。流水线中的行为应避免修改共享状态，尤其不要在 parallel 中向普通 ArrayList 添加元素；并行开销与线程安全都要衡量，不能把并行当成免费加速。"
        ],
        "example": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = List.of(\" Ana \", \"\", \" Bo \");\n        List<String> cleaned = names.stream()\n            .map(String::trim)\n            .filter(name -> !name.isEmpty())\n            .map(String::toUpperCase)\n            .toList();\n        System.out.println(cleaned);\n        long count = names.stream().filter(String::isEmpty).count();\n        System.out.println(count);\n    }\n}",
        "exampleNote": "本地 Java 17 输出 [ANA, BO] 与 1；toList 返回不可修改的结果列表。",
        "quiz": {
          "question": "仅调用 stream.filter(...) 而没有终止操作时，通常会怎样？",
          "choices": [
            "立即遍历全部元素",
            "只建立处理规则",
            "自动创建后台线程"
          ],
          "answer": 1,
          "explanation": "中间操作通常惰性执行，终止操作才驱动遍历。"
        },
        "practice": {
          "title": "过滤空白字符串",
          "description": "保留至少含一个非空白字符的字符串。",
          "template": "var result = texts.stream().filter(s -> ___).toList();",
          "answers": [
            "!s.isBlank()",
            "s.isBlank() == false"
          ],
          "explanation": "isBlank 同时识别空串和纯空白；只比较空字符串会遗漏空格。"
        },
        "check": {
          "title": "终止并统计",
          "description": "统计经过过滤后剩下的元素数量。",
          "template": "long size = values.stream().filter(n -> n > 0).___();",
          "answers": [
            "count"
          ],
          "explanation": "count 是终止操作并返回 long；只写 filter 不会产生计数结果。"
        },
        "lab": {
          "title": "观察流何时执行",
          "steps": [
            "在 map 中加入一条临时打印，先只创建流而不执行终止操作。",
            "增加 toList，再观察打印何时出现，并记录结果列表。",
            "尝试再次对同一流 count，观察异常后改为从来源创建新流。"
          ],
          "verify": "无终止操作时不执行转换；消费一次后重用流失败，重建后正常。"
        },
        "takeaway": "流是一次性且惰性的计算过程，终止操作驱动数据经过各阶段。"
      },
      {
        "title": "分组汇总与 Optional",
        "objective": "使用 groupingBy 聚合数据，并为缺失结果提供明确处理。",
        "paragraphs": [
          "当问题从逐个转换变成按类别汇总时，Collectors 提供了常见收集规则。groupingBy 根据分类函数建立 Map，下游 counting、mapping 或 summingInt 决定每组保存什么，避免手写重复的建组和累加逻辑。",
          "findFirst、max 等操作可能找不到结果，因此返回 Optional，迫使调用者面对缺失情况。它适合表达返回值可能不存在，不是让所有字段都套一层的规则；不要直接 get 把缺失再次变成运行时异常。",
          "orElse 的参数会先求值，orElseGet 的供应函数只有缺失时才运行。缺省值创建昂贵或有副作用时要用后者；也可以用 orElseThrow 把缺失转换为有意义的领域错误，而不是悄悄发明一个看似正常的数据。"
        ],
        "example": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = List.of(\"Java\", \"JS\", \"Java\", \"Go\");\n        Map<Integer, Long> counts = words.stream().collect(\n            Collectors.groupingBy(String::length, Collectors.counting()));\n        Optional<String> first = words.stream()\n            .filter(word -> word.startsWith(\"K\"))\n            .findFirst();\n        System.out.println(counts);\n        System.out.println(first.orElseGet(() -> \"未找到\"));\n    }\n}",
        "exampleNote": "长度为 2 和 4 的词各两个；不存在 K 开头的词时输出未找到，Map 顺序不作保证。",
        "quiz": {
          "question": "缺省值构造代价较高，而且只想在缺失时构造，应使用什么？",
          "choices": [
            "optional.get()",
            "optional.orElse(expensive())",
            "optional.orElseGet(() -> expensive())"
          ],
          "answer": 2,
          "explanation": "orElseGet 延迟调用供应函数；orElse 的实参在调用前就会计算。"
        },
        "practice": {
          "title": "按部门分组",
          "description": "按员工的 department 方法返回值分类，保留每组员工列表。",
          "template": "var groups = employees.stream().collect(Collectors.___(Employee::department));",
          "answers": [
            "groupingBy"
          ],
          "explanation": "groupingBy 建立分类键到分组列表的映射；mapping 单独不能完成分组。"
        },
        "check": {
          "title": "缺失时报告错误",
          "description": "Optional<User> user 为空时抛出明确异常。",
          "template": "User found = user.___(() -> new IllegalArgumentException(\"用户不存在\"));",
          "answers": [
            "orElseThrow"
          ],
          "explanation": "orElseThrow 让缺失策略显式可见；get 的通用异常缺少业务含义。"
        },
        "lab": {
          "title": "生成分组报告",
          "steps": [
            "创建包含部门与姓名的记录列表，按部门 groupingBy。",
            "加入 counting 下游收集器，核对每部门人数。",
            "查找一个不存在的姓名，分别用 orElseGet 与 orElseThrow 展示两种缺失策略。"
          ],
          "verify": "每个分组人数准确；缺失结果按指定策略输出缺省值或明确异常。"
        },
        "takeaway": "分组由分类规则与下游汇总组成，Optional 要配合明确的缺失策略。"
      }
    ]
  }
,
{
    "number": 22,
    "title": "多线程基础",
    "stage": 4,
    "summary": "从线程启动与等待入手，理解内存可见性、原子性和同步保护的边界。",
    "sources": [
      {
        "title": "Java 17：线程与锁规范",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html"
      },
      {
        "title": "Java 17：Thread",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Thread.html"
      }
    ],
    "lessons": [
      {
        "title": "启动、生命周期与协作结束",
        "objective": "区分 start 与 run，并用 join 和中断协调线程结束。",
        "paragraphs": [
          "线程是程序中的一条执行路径，多个线程可能交错运行，也可能在不同处理器上并行。调用 start 会安排新线程执行 run，直接调用 run 只是当前线程的一次普通方法调用，同一个 Thread 对象不能重复启动。",
          "线程状态包括 NEW、RUNNABLE、BLOCKED、WAITING、TIMED_WAITING 和 TERMINATED。RUNNABLE 同时涵盖准备运行与正在运行，状态只是观察瞬间；不能靠一次状态读取决定业务同步，也不能假设每次执行的打印顺序相同。",
          "join 让调用者等待目标结束，中断则是请求协作停止的信号，不是强制杀死线程。阻塞方法抛出 InterruptedException 时要传播或恢复中断标记；任务应定期响应信号并在 finally 中释放资源，避免吞掉取消请求。"
        ],
        "example": "public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread worker = new Thread(() -> {\n            for (int i = 0; i < 3; i++) {\n                if (Thread.currentThread().isInterrupted()) return;\n                System.out.println(\"任务 \" + i);\n            }\n        }, \"lesson-worker\");\n        System.out.println(worker.getState());\n        worker.start();\n        worker.join();\n        System.out.println(worker.getState());\n        System.out.println(\"主线程继续\");\n    }\n}",
        "exampleNote": "NEW 后启动工作线程；join 返回后可观察 TERMINATED，之后主线程继续。",
        "quiz": {
          "question": "希望创建新的执行路径，应该调用什么？",
          "choices": [
            "thread.run()",
            "thread.start()",
            "thread.toString()"
          ],
          "answer": 1,
          "explanation": "start 启动新线程；run 直接调用时仍由当前线程执行。"
        },
        "practice": {
          "title": "等待工作完成",
          "description": "让主线程在 worker 结束后再读取最终结果。",
          "template": "worker.___();",
          "answers": [
            "join"
          ],
          "explanation": "join 建立等待关系；sleep 只等待时间，无法证明任务已完成。"
        },
        "check": {
          "title": "保留取消请求",
          "description": "捕获 InterruptedException 后不再抛出，恢复当前线程中断状态。",
          "template": "Thread.currentThread().___();",
          "answers": [
            "interrupt"
          ],
          "explanation": "恢复标记使上层仍能观察中断；只打印异常会丢掉协作取消信号。"
        },
        "lab": {
          "title": "观察线程协作",
          "steps": [
            "运行示例多次，确认 join 后的最后一条输出总在任务完成之后。",
            "把 start 改为 run 并打印当前线程名，对比执行者。",
            "为耗时循环加入中断检查，从主线程请求 interrupt，确认任务能够退出。"
          ],
          "verify": "能说明直接调用与启动的区别；中断请求使任务协作结束，程序没有遗留线程。"
        },
        "takeaway": "启动用 start，等待用 join，结束靠中断信号与任务协作。"
      },
      {
        "title": "JMM、可见性与 volatile",
        "objective": "理解 happens-before，区分可见性与复合操作原子性。",
        "paragraphs": [
          "多个线程共享变量时，问题不仅是执行顺序，还包括一个线程的修改何时被另一个线程看见。Java 内存模型定义可见性与重排序的约束，happens-before 是推理这些关系的规则，不是按墙上时钟排列每条语句。",
          "对 volatile 字段的写入与后续读取建立可见性关系，适合发布简单状态标记。它不把一组读写变成不可分割操作；count++ 包含读取、加一与写回，即使 count 是 volatile，两个线程仍可能覆盖彼此结果。",
          "线程启动前的操作对新线程可见，成功 join 后可看到目标线程先前的操作，同一锁的释放和后续获取也建立关系。不要用 sleep 猜测可见性，时间过去本身不是同步机制，也不能修复缺失的共享数据协议。"
        ],
        "example": "public class Main {\n    private static volatile boolean running = true;\n    public static void main(String[] args) throws InterruptedException {\n        Thread worker = new Thread(() -> {\n            long rounds = 0;\n            while (running) {\n                rounds++;\n            }\n            System.out.println(\"已停止\");\n        });\n        worker.start();\n        running = false;\n        worker.join();\n    }\n}",
        "exampleNote": "volatile 发布停止标记，join 等待线程结束；循环执行次数没有确定承诺。",
        "quiz": {
          "question": "volatile int count 上的 count++ 是否保证多线程累加不丢失？",
          "choices": [
            "保证",
            "不保证，因为是复合读改写",
            "只有加一时保证"
          ],
          "answer": 1,
          "explanation": "volatile 提供单次读写的可见性约束，不能使整个读改写过程原子化。"
        },
        "practice": {
          "title": "发布停止状态",
          "description": "补全字段修饰符，让共享标记的读写具有 volatile 语义。",
          "template": "private static ___ boolean stopped;",
          "answers": [
            "volatile"
          ],
          "explanation": "volatile 可用于简单状态发布；它不能代替保护多个字段一致性的锁。"
        },
        "check": {
          "title": "等待并获取完成可见性",
          "description": "worker 已经启动，等待结束后再观察其写入结果。",
          "template": "worker.___();",
          "answers": [
            "join"
          ],
          "explanation": "成功 join 既等待结束也提供对应可见性关系；固定 sleep 不具备同样保证。"
        },
        "lab": {
          "title": "把可见性与计数拆开验证",
          "steps": [
            "运行停止标记示例，确认它不依赖固定睡眠时间结束。",
            "另写两个线程各执行多次 count++，在 join 后检查总数，反复运行。",
            "将计数替换为 AtomicInteger，再对比稳定结果，区分状态发布与原子累加。"
          ],
          "verify": "停止标记可以被观察；原子计数总数稳定，volatile 复合累加不能作为正确性保证。"
        },
        "takeaway": "可见性让修改被看到，原子性保证不可分割，两者不能互相替代。"
      },
      {
        "title": "synchronized 保护共享不变量",
        "objective": "用同一把锁保护读写，理解锁粒度与死锁风险。",
        "paragraphs": [
          "当余额检查与扣款必须一起完成时，单独保证每次读写可见还不够。synchronized 让持有同一监视器的线程互斥执行临界区，可把多步操作作为共同规则保护起来；所有相关访问都要遵守同一把锁。",
          "实例同步方法锁定当前对象，静态同步方法锁定对应 Class 对象，它们不是同一把锁。若两个线程各自创建一个不同锁对象，代码即使都写着 synchronized 也无法互斥；锁的身份比关键字出现次数更重要。",
          "临界区尽量短，避免拿锁时做慢网络调用。多个锁按不同顺序获取可能死锁，应统一顺序或减少嵌套；不能用增加 sleep 掩盖竞争。先写清需要保护的字段关系，再决定锁覆盖哪些操作。"
        ],
        "example": "public class Main {\n    static class Counter {\n        private int value;\n        synchronized void increment() { value++; }\n        synchronized int get() { return value; }\n    }\n    public static void main(String[] args) throws InterruptedException {\n        Counter counter = new Counter();\n        Runnable job = () -> { for (int i = 0; i < 1000; i++) counter.increment(); };\n        Thread first = new Thread(job), second = new Thread(job);\n        first.start(); second.start();\n        first.join(); second.join();\n        System.out.println(counter.get());\n    }\n}",
        "exampleNote": "两个线程共享同一 Counter 和同一实例监视器，最后稳定输出 2000。",
        "quiz": {
          "question": "两个线程分别 synchronized(new Object()) 能保护同一个计数器吗？",
          "choices": [
            "不能，因为锁对象不同",
            "能，只要关键字相同",
            "能，只要变量是 int"
          ],
          "answer": 0,
          "explanation": "互斥依赖同一个监视器，不同锁对象之间没有排他关系。"
        },
        "practice": {
          "title": "保护整个累加",
          "description": "让所有共享 Counter 调用在同一个实例监视器上串行更新。",
          "template": "___ void increment() { value++; }",
          "answers": [
            "synchronized"
          ],
          "explanation": "实例同步方法锁 this；必须让线程共享同一 Counter 对象。"
        },
        "check": {
          "title": "统一锁对象",
          "description": "lock 是所有线程共用的 final 对象，补全同步块语法。",
          "template": "___ (lock) { balance -= amount; }",
          "answers": [
            "synchronized"
          ],
          "explanation": "同步块锁定指定对象；检查余额等关联操作也应放在同一临界区内。"
        },
        "lab": {
          "title": "修复共享计数器",
          "steps": [
            "运行示例，确认总计数与线程数乘循环次数一致。",
            "删除 increment 上的 synchronized，多次运行观察是否出现丢失。",
            "恢复锁并把实例复制为两个，解释为何分别加锁不能合并保护两个实例的数据。"
          ],
          "verify": "使用共享实例和同步方法时计数稳定；能指出锁身份与保护范围。"
        },
        "takeaway": "同步的单位是同一把锁保护的一组规则，而不是孤立的语句。"
      }
    ]
  },
  {
    "number": 23,
    "title": "并发工具",
    "stage": 4,
    "summary": "管理任务与资源，用锁、原子类和并发集合协作，再认识异步结果与 Java 21 虚拟线程。",
    "sources": [
      {
        "title": "Java 17：ThreadPoolExecutor",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html"
      },
      {
        "title": "Java 17：CompletableFuture",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CompletableFuture.html"
      },
      {
        "title": "Java 21：虚拟线程",
        "url": "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html"
      },
      {
        "title": "Java 21：线程局部变量",
        "url": "https://docs.oracle.com/en/java/javase/21/core/thread-local-variables.html"
      }
    ],
    "lessons": [
      {
        "title": "线程池、边界与 ThreadLocal 清理",
        "objective": "提交受控任务，关闭线程池，并在任务边界清理线程局部状态。",
        "paragraphs": [
          "线程池把任务与执行线程分开，避免每个短任务都创建平台线程。池大小只是一个边界，排队容量同样重要；固定线程池常用无界队列，持续超量提交仍可能占满内存，实际服务要明确队列与拒绝策略。",
          "提交任务后要处理结果或失败，工作完成时调用 shutdown 停止接收新任务，再按需要 awaitTermination 等待。shutdownNow 只是尝试中断，并不保证任务立即结束；线程池的拥有者要负责生命周期，不能把关闭责任留给垃圾回收。",
          "ThreadLocal 的值属于线程，不属于一次请求。池中线程会被后续任务复用，未清理的用户信息可能串到下一任务，也可能长期占用内存；每次设置上下文后，应在同一任务的 finally 中 remove，而不是只在成功路径清理。"
        ],
        "example": "import java.util.concurrent.*;\npublic class Main {\n    static final ThreadLocal<String> USER = new ThreadLocal<>();\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        try {\n            Future<String> result = pool.submit(() -> {\n                USER.set(\"小林\");\n                try { return USER.get(); }\n                finally { USER.remove(); }\n            });\n            System.out.println(result.get(2, TimeUnit.SECONDS));\n        } finally { pool.shutdown(); }\n    }\n}",
        "exampleNote": "结果打印小林；无论任务返回或失败，finally 都清理该工作线程的上下文。",
        "quiz": {
          "question": "在线程池任务中设置 ThreadLocal 后，清理应放在哪里？",
          "choices": [
            "只在成功返回前",
            "任务的 finally 中",
            "等待整个进程退出"
          ],
          "answer": 1,
          "explanation": "finally 覆盖正常与异常路径，避免线程复用时遗留上下文。"
        },
        "practice": {
          "title": "移除任务上下文",
          "description": "在任务 finally 中清理当前线程的 USER 值。",
          "template": "finally { USER.___(); }",
          "answers": [
            "remove"
          ],
          "explanation": "remove 清除当前线程的值；仅把局部变量设为 null 不能移除 ThreadLocal 关联。"
        },
        "check": {
          "title": "停止接收任务",
          "description": "现有已提交任务继续执行，但线程池不再接受新任务。",
          "template": "pool.___();",
          "answers": [
            "shutdown"
          ],
          "explanation": "shutdown 进行有序关闭；shutdownNow 尝试中断，不能保证完成已排队任务。"
        },
        "lab": {
          "title": "验证线程复用不串上下文",
          "steps": [
            "运行单线程池示例，在第一个任务中设置并清理用户信息。",
            "提交第二个任务读取 USER，确认它没有继承前一次请求值。",
            "临时删掉 remove 重跑观察串值，再恢复清理；最后关闭线程池并确认进程退出。"
          ],
          "verify": "恢复 finally 清理后第二个任务读到 null；线程池被关闭，程序正常退出。"
        },
        "takeaway": "线程池要管理容量和关闭，任务上下文必须随任务在 finally 中清理。"
      },
      {
        "title": "Lock、原子类与并发集合",
        "objective": "按问题选择显式锁、单变量原子操作和并发容器原子方法。",
        "paragraphs": [
          "ReentrantLock 与 synchronized 都可保护临界区，显式锁额外提供可中断获取与尝试加锁等能力。成功 lock 后必须用 finally 解锁，避免异常让后续线程永远等待；没有这些需求时，内置同步通常更简洁。",
          "AtomicInteger 提供 incrementAndGet 等原子读改写，适合独立计数器。多个原子变量并不自动组成事务，例如库存和余额必须一起更新时仍要共同协议；原子类解决的是特定操作，不是所有业务一致性问题。",
          "ConcurrentHashMap 允许并发访问，但先 containsKey 再 put 仍是两个步骤。使用 putIfAbsent、compute 或 merge 表达整体更新，避免检查后被别的线程插入；并发集合的迭代也不代表某一瞬间的完整快照。"
        ],
        "example": "import java.util.concurrent.*;\nimport java.util.concurrent.atomic.AtomicInteger;\nimport java.util.concurrent.locks.ReentrantLock;\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger count = new AtomicInteger();\n        ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();\n        ReentrantLock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(count.incrementAndGet());\n            hits.merge(\"Java\", 1, Integer::sum);\n        } finally { lock.unlock(); }\n        System.out.println(hits.get(\"Java\"));\n    }\n}",
        "exampleNote": "示例演示三种 API 的基本形状；单次原子计数与 merge 本身不需要外层锁保护。",
        "quiz": {
          "question": "并发统计 Map 中某键出现次数，哪种写法把更新作为整体？",
          "choices": [
            "先 get 再 put",
            "merge(key, 1, Integer::sum)",
            "containsKey 后再 put"
          ],
          "answer": 1,
          "explanation": "merge 在该键的更新上提供原子操作，分开的读取与写入可能丢失更新。"
        },
        "practice": {
          "title": "安全释放显式锁",
          "description": "成功获得 lock 后，无论业务是否抛异常都释放它。",
          "template": "finally { lock.___(); }",
          "answers": [
            "unlock"
          ],
          "explanation": "unlock 应放在 finally；只在正常结束时释放会在异常路径遗留锁。"
        },
        "check": {
          "title": "原子递增",
          "description": "counter 是 AtomicInteger，递增并返回更新后的值。",
          "template": "int next = counter.___();",
          "answers": [
            "incrementAndGet"
          ],
          "explanation": "incrementAndGet 把递增作为一个原子操作；get 后加一再 set 仍存在竞争。"
        },
        "lab": {
          "title": "并发统计词频",
          "steps": [
            "建立 ConcurrentHashMap，让两个线程各用 merge 累加同一个词一千次。",
            "join 后核对结果为两千，再与先 get 后 put 的实现比较。",
            "给 ReentrantLock 保护的代码主动抛异常，验证 finally 释放后另一任务仍能拿到锁。"
          ],
          "verify": "原子合并结果准确；异常路径没有让显式锁永久占用。"
        },
        "takeaway": "让工具提供所需的原子边界，多字段业务关系仍需要共同协议。"
      },
      {
        "title": "Future、组合异步与虚拟线程",
        "objective": "区分等待结果、组合结果和轻量线程，准确识别 Java 21 版本边界。",
        "paragraphs": [
          "Future 表示尚未完成的结果，get 可以带超时，超时只说明调用者等得太久，不代表任务已停止。取消通常需要任务响应中断；等待与资源超时应分别设计，不能在无限 get 中把故障隐藏成永久卡住。",
          "CompletableFuture 用 thenApply 转换结果，用 thenCompose 展开下一项异步任务，并为异常链选择处理策略。默认异步方法常使用公共池，阻塞工作应考虑明确的执行器；join 的异常包装也和 Future.get 不同。",
          "虚拟线程在 Java 21 正式提供，不属于 Java 17。它适合大量等待 I/O 的独立任务，不能让 CPU 密集计算凭空加速，也不应再放进线程池复用；限制外部服务并发要用信号量或资源池，昂贵对象别按虚拟线程缓存。"
        ],
        "example": "import java.util.concurrent.*;\npublic class Main {\n    // 本例需要本地 JDK 21 或更高版本\n    public static void main(String[] args) throws Exception {\n        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            Future<Integer> answer = executor.submit(() -> 21 * 2);\n            System.out.println(answer.get(2, TimeUnit.SECONDS));\n            CompletableFuture<String> stage = CompletableFuture\n                .supplyAsync(() -> \"java\", executor)\n                .thenApply(String::toUpperCase);\n            System.out.println(stage.join());\n            System.out.println(Thread.currentThread().isVirtual());\n        }\n    }\n}",
        "exampleNote": "JDK 21+ 本地打印 42、JAVA、false；主线程仍是平台线程，提交任务由虚拟线程执行。",
        "quiz": {
          "question": "关于虚拟线程，哪项准确？",
          "choices": [
            "Java 17 已正式支持",
            "适合大量等待型任务，Java 21 正式提供",
            "线程越多 CPU 运算必定越快"
          ],
          "answer": 1,
          "explanation": "虚拟线程改善等待型任务的线程成本，不增加处理器核心或绕过外部资源限制。"
        },
        "practice": {
          "title": "给等待设置上限",
          "description": "Future 最多等待两秒；填入带超时的参数列表。",
          "template": "String value = future.get(___);",
          "answers": [
            "2, TimeUnit.SECONDS",
            "2L, TimeUnit.SECONDS"
          ],
          "explanation": "超时 get 限制等待时间；还需处理 TimeoutException，并单独决定是否取消任务。"
        },
        "check": {
          "title": "组合结果转换",
          "description": "将 CompletableFuture<String> 中的字符串变为长度。",
          "template": "CompletableFuture<Integer> lengths = words.___(String::length);",
          "answers": [
            "thenApply"
          ],
          "explanation": "同步值转换使用 thenApply；若转换返回另一个 CompletableFuture 才考虑 thenCompose。"
        },
        "lab": {
          "title": "对比任务与结果",
          "steps": [
            "在本地 JDK 21+ 运行示例，另在任务内部打印 isVirtual 验证线程类型。",
            "给任务加入短暂等待，把 Future.get 超时设得更小，捕获 TimeoutException。",
            "使用自建执行器组合两个 CompletableFuture，加入异常路径并确保执行器关闭。"
          ],
          "verify": "任务线程显示 true，主线程显示 false；超时可观测，成功和失败链都有明确结果。"
        },
        "takeaway": "Future 管等待，CompletableFuture 管组合，虚拟线程降低大量等待任务的线程成本。"
      }
    ]
  },
  {
    "number": 24,
    "title": "网络编程",
    "stage": 4,
    "summary": "用本地 TCP、UDP 建立协议直觉，再通过 HttpClient 学习超时、状态码和失败处理。",
    "sources": [
      {
        "title": "Java 17：Socket",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/Socket.html"
      },
      {
        "title": "Java 17：DatagramSocket",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/DatagramSocket.html"
      },
      {
        "title": "Java 17：HttpClient",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpClient.html"
      }
    ],
    "lessons": [
      {
        "title": "TCP 字节流与消息边界",
        "objective": "理解 Socket 连接、协议分帧与连接和读取超时。",
        "paragraphs": [
          "TCP 提供有序可靠的字节流，但不保存每次 write 的消息边界。发送两次并不保证对端 read 两次刚好一一对应，应用要定义换行、固定长度或长度前缀等分帧规则，否则双方可能一直等待不知何时结束。",
          "ServerSocket 接受连接后得到 Socket，客户端先连接到地址和端口再交换字节。本课用本机回环地址和一行文本协议；写入后 flush 推送缓冲内容，读取端才能尽快获得完整一行，双方也必须约定相同编码。",
          "连接超时与读取超时是不同阶段：connect 的超时限制建立连接，setSoTimeout 限制阻塞读取。超时后要处理失败并关闭资源，不能无限重试；重试前还要考虑前一次请求是否已经被执行，避免重复扣款等副作用。"
        ],
        "example": "import java.net.*;\nimport java.io.*;\nimport java.nio.charset.StandardCharsets;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        try (Socket socket = new Socket()) {\n            socket.connect(new InetSocketAddress(\"127.0.0.1\", 9000), 2000);\n            socket.setSoTimeout(2000);\n            var out = new BufferedWriter(new OutputStreamWriter(socket.getOutputStream(), StandardCharsets.UTF_8));\n            var in = new BufferedReader(new InputStreamReader(socket.getInputStream(), StandardCharsets.UTF_8));\n            out.write(\"hello\\n\"); out.flush();\n            System.out.println(in.readLine());\n        }\n    }\n}",
        "exampleNote": "这是本地 TCP 客户端，需先启动 9000 端口的一行回显服务器；未启动会产生连接异常。",
        "quiz": {
          "question": "TCP 接收端怎样知道一条业务消息结束？",
          "choices": [
            "TCP 自动保留 write 次数",
            "由应用协议定义边界",
            "每个 read 总是一条消息"
          ],
          "answer": 1,
          "explanation": "TCP 只提供字节流，消息边界必须由应用协议表达。"
        },
        "practice": {
          "title": "读取超时",
          "description": "把 Socket 的阻塞读取最长等待设为两秒。",
          "template": "socket.___(2000);",
          "answers": [
            "setSoTimeout"
          ],
          "explanation": "单位是毫秒，限制读取等待；它不代替连接阶段的超时参数。"
        },
        "check": {
          "title": "发送缓冲内容",
          "description": "写入换行结尾请求后，让 BufferedWriter 尽快把内容交给下层。",
          "template": "writer.___();",
          "answers": [
            "flush"
          ],
          "explanation": "flush 推送缓冲内容；close 也会关闭连接，不适合作为每次消息发送动作。"
        },
        "lab": {
          "title": "本地一行回显协议",
          "steps": [
            "编写 ServerSocket 监听 127.0.0.1:9000，accept 后按 UTF-8 读取一行并回写。",
            "先启动服务端再运行客户端，记录 hello 的往返结果。",
            "让服务端暂不响应，确认客户端读取超时，并在双方使用自动关闭。"
          ],
          "verify": "正常请求得到回显；停止响应时客户端在超时后报错，端口资源能正常释放。"
        },
        "takeaway": "TCP 的可靠字节流需要应用自己定义消息边界和超时策略。"
      },
      {
        "title": "UDP 数据报与不可靠交付",
        "objective": "用 DatagramSocket 处理独立数据报，理解丢失、重复和长度边界。",
        "paragraphs": [
          "UDP 以数据报为单位发送，接收端能看到报文边界，却不保证交付、顺序或不重复。它适合允许部分丢失或自行管理可靠性的协议，不能因为本地测试每次成功就假设跨网络也可靠。",
          "DatagramPacket 把字节数组、有效长度和目的地址组合起来。接收后只应读取 getLength 指定的有效范围，不能把整个缓冲区都解码；缓冲区过小还可能截断数据，所以协议必须规定报文大小与校验方式。",
          "receive 默认可能持续阻塞，setSoTimeout 可以限制等待。需要确认送达时应在应用协议加入编号、确认与重试去重，但不要把一个可靠传输协议草率重造；多数普通业务应优先选择成熟的 TCP 或 HTTP 协议。"
        ],
        "example": "import java.net.*;\nimport java.nio.charset.StandardCharsets;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (DatagramSocket receiver = new DatagramSocket(0);\n             DatagramSocket sender = new DatagramSocket()) {\n            receiver.setSoTimeout(2000);\n            byte[] data = \"ping\".getBytes(StandardCharsets.UTF_8);\n            sender.send(new DatagramPacket(data, data.length, InetAddress.getLoopbackAddress(), receiver.getLocalPort()));\n            byte[] buffer = new byte[64];\n            DatagramPacket packet = new DatagramPacket(buffer, buffer.length);\n            receiver.receive(packet);\n            System.out.println(new String(packet.getData(), packet.getOffset(), packet.getLength(), StandardCharsets.UTF_8));\n        }\n    }\n}",
        "exampleNote": "本地两个 Socket 交换一个数据报并打印 ping；这次成功不代表 UDP 对所有网络情况作交付保证。",
        "quiz": {
          "question": "UDP 与 TCP 相比，哪项描述正确？",
          "choices": [
            "UDP 保证顺序且不丢失",
            "UDP 保留数据报边界但不保证可靠交付",
            "UDP 不需要任何地址"
          ],
          "answer": 1,
          "explanation": "报文边界与可靠交付是不同属性，UDP 提供前者但不保证后者。"
        },
        "practice": {
          "title": "使用实际报文长度",
          "description": "只解码收到的有效字节范围，避免读取缓冲区空余部分。",
          "template": "int length = packet.___();",
          "answers": [
            "getLength"
          ],
          "explanation": "getLength 表示本次报文的有效长度；数组容量不是接收数据长度。"
        },
        "check": {
          "title": "限制接收等待",
          "description": "为 DatagramSocket 的 receive 设置一秒超时。",
          "template": "socket.setSoTimeout(___);",
          "answers": [
            "1000",
            "1_000"
          ],
          "explanation": "超时单位是毫秒；0 表示无限等待，不是一秒。"
        },
        "lab": {
          "title": "测量报文边界",
          "steps": [
            "运行本地示例，连续发送两个不同长度的数据报并逐个接收。",
            "打印每次 getLength，确认它们各自有独立边界。",
            "让接收缓冲区小于报文长度，观察截断，再恢复协议允许的足够容量。"
          ],
          "verify": "每次接收保留一个报文边界；能观察长度与容量区别以及小缓冲区截断。"
        },
        "takeaway": "UDP 保存报文边界，可靠性与有效长度检查仍由协议负责。"
      },
      {
        "title": "HttpClient、状态码与超时",
        "objective": "构建可复用 HTTP 客户端，区分网络失败与 HTTP 错误响应。",
        "paragraphs": [
          "HTTP 在请求和响应中定义方法、地址、首部与状态码，通常无需直接操作 Socket。Java 11 起的 HttpClient 可复用连接和配置，适合长期复用；请求对象则表达每次访问的具体地址、方法和单次超时。",
          "收到响应不等于业务成功，404 和 500 也都是完整的 HTTP 响应。程序要先判断状态码再按约定解析正文，区分网络异常、超时、协议错误和业务错误；不能把所有失败都变成一个空字符串交给后续逻辑。",
          "连接超时约束建立连接，请求超时约束请求等待，两者都应设置为适合业务的范围。使用 HTTPS 校验对端身份，不要为绕过本地问题关闭证书验证；日志也应避免保存授权首部、令牌和完整敏感响应。"
        ],
        "example": "import java.net.URI;\nimport java.net.http.*;\nimport java.time.Duration;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        HttpClient client = HttpClient.newBuilder()\n            .connectTimeout(Duration.ofSeconds(2)).build();\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\"))\n            .timeout(Duration.ofSeconds(5)).GET().build();\n        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\n        System.out.println(response.statusCode());\n        if (response.statusCode() == 200) {\n            System.out.println(response.body().length());\n        }\n    }\n}",
        "exampleNote": "需要本地网络访问；打印实际状态码，成功时打印正文长度，长度可能随站点内容改变。",
        "quiz": {
          "question": "服务器返回 404 时，客户端应如何理解？",
          "choices": [
            "一定发生 DNS 失败",
            "已收到 HTTP 响应，需要处理未找到状态",
            "一定没有响应正文"
          ],
          "answer": 1,
          "explanation": "404 是 HTTP 状态码，不等同于连接失败，正文仍可能存在。"
        },
        "practice": {
          "title": "读取响应状态",
          "description": "先判断 HTTP 状态，再决定是否解析业务正文。",
          "template": "int status = response.___();",
          "answers": [
            "statusCode"
          ],
          "explanation": "statusCode 提供响应状态；body 只是正文，不能代替状态判断。"
        },
        "check": {
          "title": "设置请求总等待",
          "description": "在请求构建器上设置五秒超时。",
          "template": "builder.___(Duration.ofSeconds(5));",
          "answers": [
            "timeout"
          ],
          "explanation": "HttpRequest.Builder.timeout 作用于该请求；连接超时由 HttpClient.Builder 配置。"
        },
        "lab": {
          "title": "成功、错误与超时三条路径",
          "steps": [
            "在本地运行示例，记录状态码与正文长度，不依赖固定内容。",
            "改为自己控制的不存在路径，观察 404 仍产生正常响应对象。",
            "使用本地延迟服务测试请求超时，捕获对应异常并输出清楚提示。"
          ],
          "verify": "成功、HTTP 错误和超时分别有不同可观察结果，程序没有永久等待。"
        },
        "takeaway": "HTTP 响应状态、网络异常与请求超时是三种需要分别处理的结果。"
      }
    ]
  }
];

