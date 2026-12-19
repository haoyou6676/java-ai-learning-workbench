import {textbookTopic} from './course-authoring.js';

const definitions = [
  {
    "titles": ["在运行时读取 Track 注解", "读出图书的级别注解"],
    "args": [
      [
        "Java 17 语言规范 · 注解接口与保留策略",
        "https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html#jls-9.6.4.2"
      ],
      "给类加上运行时可读取的注解",
      "写一个标记学习类别的注解，并区分有标记和无标记的类。",
      [
        "先用 @interface Track { String value(); } 定义一种叫 Track 的注解。读这句时可以把它拆开：Track 是标签名，String 说明要填一段文字，value 是这段文字的名字。",
        "把 @Target(ElementType.TYPE) 写在 Track 的定义上，相当于规定它能标在类、接口等类型声明前。若只允许标方法，就把 TYPE 换成 METHOD。写到范围之外的位置，编译器会指出来。",
        "本例要等到程序运行时才读标签，所以在定义 Track 时加上 @Retention(RetentionPolicy.RUNTIME)。程序在运行中查看类有哪些声明、声明上有哪些标记，这种做法叫反射。"
      ],
      "import java.lang.annotation.*;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.TYPE)\n@interface Track { String value(); }\n\n@Track(\"practice\")\nclass Session {}\nclass Other {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Track mark = Session.class.getAnnotation(Track.class);\n        System.out.println(mark == null ? \"none\" : mark.value());\n        System.out.println(Other.class.isAnnotationPresent(Track.class));\n    }\n}",
      "practice\nfalse",
      [
        [
          "@interface",
          "声明一种可附在代码元素上的注解。"
        ],
        [
          "@Target",
          "规定这种注解可以出现在类、方法或其他哪类位置。"
        ],
        [
          "@Retention",
          "规定编译和运行期间如何保留标记数据。"
        ],
        [
          "getAnnotation",
          "取得运行时可读的注解实例，没找到时返回 null。"
        ]
      ],
      [
        "希望程序启动后还能读到类上的标记，应该用哪个保留策略？",
        "RUNTIME",
        "SOURCE",
        "CLASS",
        "运行时读取需要 RUNTIME。"
      ],
      [
        "给 Session 改成 review 类别，再观察输出。",
        "@Track(\"practice\")",
        "@Track(\"review\")",
        "review\nfalse"
      ],
      [
        "Track 注解已经写进类文件，运行时却读不到。修改它的保留方式，让程序能读取注解值。",
        "RetentionPolicy.RUNTIME",
        "RetentionPolicy.CLASS"
      ],
      [
        "定义名为 Level 的注解，表示一个整数级别。让它能标在类型上，并在运行时保留。给 Book 标上级别 2，再通过反射读出并打印这个级别。",
        "import java.lang.annotation.*;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.TYPE)\n@interface Level { int value(); }\n\n@Level(2)\nclass Book {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Level level = Book.class.getAnnotation(Level.class);\n        System.out.println(level.value());\n    }\n}",
        "2"
      ]
    ],
    notes:['让运行时仍可查到类上的标记。','只允许标记类型声明。','声明 Track 注解及唯一的字符串元素 value。','把 practice 贴在 Session 的声明上。','查询的是 Session，查找的标记类型是 Track。','没有标记时不能直接调用 value()。'],
    trace:['编译器先检查 TYPE 允许标记 Session；RUNTIME 使该声明标记在运行时可读。','查询 Session.class 得到 Track 实例，条件 mark == null 为假，取 value() 打印 practice。','Other 没有此标记，isAnnotationPresent 直接给出 false。'],
    repair:['注解能写在类上，说明位置已通过检查。','已编译不代表能从 Class 读到。','将声明处的保留策略改成 RUNTIME，重新编译整个示例后再查。'],
    apply:['先导入 java.lang.annotation 中的类型。','Level 用 int value() 声明元素，允许 TYPE 并保留到 RUNTIME。','在 Book 上设置值，使用 Book.class 查询 Level.class 后读取元素。'],
    lab:['把标记移到 Other，保留两条原查询。','先使用 RUNTIME，再移除整行 @Retention，分别重新编译运行。','最后把 @Target 改成仅允许 METHOD，不改变标记位置，再编译。','第一轮为 none、true；第二轮为 none、false；最后因位置不符不能编译，不能拿旧的 class 文件当结果。'],
    requirements:[['RUNTIME'],['getAnnotation','getDeclaredAnnotation','getAnnotations','getDeclaredAnnotations','getAnnotationsByType','getDeclaredAnnotationsByType']],
    "markers": [
      "@Retention(", "@Target(", "@interface Track", "@Track(", "Track mark =", "mark == null"
    ]
  },
  {
    "titles": ["按参数类型查找方法", "用反射调用 show"],
    "args": [
      [
        "Java · Reflection",
        "https://dev.java/learn/reflection/"
      ],
      "按签名查找并调用公开方法",
      "用 getMethod 查询已知类的方法，并分开处理查找失败和方法自身失败。",
      [
        "上节用 Session.class 查注解，这节用 Score.class 查方法。Score.class 是一个描述 Score 这个类的对象。通过它，可以在运行时问“有没有一个叫 add、接收一个整数的公开方法？”",
        "把 add(int n) 和 getMethod(\"add\", int.class) 并排看。方法名 add 变成字符串 \"add\"，参数类型 int 变成 int.class。这样即使有几个同名方法，也能按声明把它们区分开。",
        "找到 Method 就像找到了要按的键，按下去才会执行。在 m.invoke(s, 5) 里，s 对应平常写在点号之前的对象，5 对应 add 括号里的参数。这一步才会算出 5 + 2。"
      ],
      "import java.lang.reflect.Method;\nimport java.lang.reflect.InvocationTargetException;\n\npublic class Main {\n    public static class Score {\n        public int add(int n) { return n + 2; }\n    }\n\n    public static void main(String[] args) {\n        try {\n            Method add = Score.class.getMethod(\"add\", int.class);\n            System.out.println(add.invoke(new Score(), 5));\n        } catch (NoSuchMethodException error) {\n            System.out.println(\"method not found\");\n        } catch (InvocationTargetException error) {\n            System.out.println(\"method failed: \" + error.getCause().getClass().getSimpleName());\n        } catch (IllegalAccessException error) {\n            System.out.println(\"method not accessible\");\n        }\n    }\n}",
      "7",
      [
        [
          "Class",
          "运行时表示一类对象的类型信息。"
        ],
        [
          "getMethod",
          "按名称与参数类型查询公开方法。"
        ],
        [
          "invoke",
          "在指定实例上调用找到的方法，并取得返回值。"
        ],
        [
          "InvocationTargetException",
          "反射调用中包装被调用方法所抛异常。"
        ]
      ],
      [
        "公开方法只有 add(int)，按 add(Integer) 查找会怎样？",
        "找不到该方法",
        "先查 int 再自动改签名",
        "选中所有重载",
        "查询时要求明示的参数类型匹配。"
      ],
      [
        "把调用参数从 5 改成 8，核对输出。",
        "invoke(new Score(), 5)",
        "invoke(new Score(), 8)",
        "10"
      ],
      [
        "方法声明的参数是 int，反射查找时却写成了包装类型 Integer。修正查找时传入的类型。",
        "getMethod(\"add\", int.class)",
        "getMethod(\"add\", Integer.class)"
      ],
      [
        "在 Main 中定义公开的静态嵌套类 Label。它的公开实例方法 show(String text) 在文字前加上 # 并返回。用反射查找这个方法，在一个 Label 对象上调用它，传入 \"study\"，打印返回值。",
        "import java.lang.reflect.Method;\n\npublic class Main {\n    public static class Label {\n        public String show(String text) { return \"#\" + text; }\n    }\n    public static void main(String[] args) throws ReflectiveOperationException {\n        Method show = Label.class.getMethod(\"show\", String.class);\n        System.out.println(show.invoke(new Label(), \"study\"));\n    }\n}",
        "#study"
      ]
    ],
    notes:['按声明查询 add(int)，此时还没有加法发生。','在新建的 Score 上调用，5 加 2 后得到 7。','只有目标方法本身抛错才走这个分支。'],
    trace:['Score.class 代表被查询的类型，查找参数用 int.class。','查到 Method 后创建接收者。数字 5 作为可变参数传入，再按目标形参拆箱。','add 返回 7；invoke 把结果装箱为 Integer 交给 println。'],
    repair:['运行显示 method not found，说明还没进入调用阶段。','读声明 public int add(int n)，这里只看方法名和括号内的类型。','把查找条件中的 Integer.class 换成 int.class，调用处保留原值。'],
    apply:['把 Label 写成 Main 内的 public static class，show 返回字符串。','查询时给 String.class，不要把实际字符串作为参数类型。','invoke 的第一个参数是 Label 实例，第二个才是文字。处理或声明反射相关受检异常。'],
    lab:['在方法体开头输出一行“进来了”，先传合法参数。','保留正确的查找，把调用参数换成 (Object)null，并单独捕获 IllegalArgumentException。','恢复参数，在 add 内保留“进来了”的输出，把原 return 整句替换为 throw new IllegalStateException();。不要把 return 留在无条件 throw 后面。','第二轮没有进入提示；第三轮有提示，捕获包装异常后能读到 IllegalStateException。'],
    requirements:[['getMethod','getDeclaredMethod','getMethods','getDeclaredMethods'],['invoke']],
    "markers": [
      "Method add =", "System.out.println(add.invoke", "} catch (InvocationTargetException"
    ]
  }
];

function workshop({args, titles, markers, javaVersion, notes, trace, repair, apply, lab, requirements}) {
  const lesson = textbookTopic(...args);
  const lines = lesson.example.split('\n');
  const lineNumbers = markers.map(marker => lines.findIndex(line => line.includes(marker)));
  const snippets = lineNumbers.map(index => lines[index].trim());
  const task = ([description, starter, answer, target], hints, required=[], title = description) => ({
    title, description, starter, answer, target, hints,
    requirements:required.map(any=>({any, message:'请实际使用 '+any.join(' 或 ')+'，不要只打印目标。'})),
    explanation:hints.join(''), scaffoldNote:'在 Main.java 里写完整程序。'
  });
  const [question, choices, answer, explanation] = lesson.quiz;
  return {
    ...lesson, javaVersion, subtitle:lesson.objective, knowledgeFirst:true, solvedExample:lesson.objective,
    terms:lesson.tokens, conceptDefinitions:lesson.tokens.slice(0,3).map(([term, meaning], i) => [term,meaning,i]),
    conceptExamples:snippets.map(code => [{code}]), teachingExample:snippets.join('\n'),
    exampleNotes:lineNumbers.map((index,i) => [index+1, notes[i]]),
    walkthrough:trace, exampleNote:trace[0], lab:{title:lesson.lab.title, steps:lab.slice(0,3), verify:lab[3]},
    practice:task(lesson.practice, trace), check:task(lesson.check,repair,[],titles[0]),
    writing:task([lesson.write[0], '', lesson.write[1], lesson.write[2]],apply,requirements,titles[1]),
    quiz:{question,choices,answer,explanation},
    variation:{from:args[8][1],to:args[8][2],output:args[8][3]+'\n',explanation:args[8][0]},
  };
}

export default {
  number:26, stage:5, title:'注解与反射',
  summary:'理解框架怎样读取声明和调用已知接口。',
  sources:[
    {title:'Java 语言规范 · 注解',url:'https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html#jls-9.6'},
    {title:'Oracle · @Inherited 的父类查找范围',url:'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/annotation/Inherited.html'},
    {title:'Oracle · Method.invoke',url:'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/reflect/Method.html#invoke(java.lang.Object,java.lang.Object...)'},
    {title:'Oracle · Class.getMethod',url:'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Class.html#getMethod(java.lang.String,java.lang.Class...)'},
  ],
  lessons: definitions.map(workshop),
};

const patternSource = ['Java 21 语言规范 · switch 类型模式', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11'];
const patternExample = `public class Main {
    static String describe(Object value) {
        return switch (value) {
            case null -> "未填写";
            case Integer pages when pages < 0 -> "页数无效";
            case Integer pages -> "页数：" + pages;
            case String note -> "说明：" + note;
            default -> "不支持的类型";
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(-1));
        System.out.println(describe(0));
        System.out.println(describe(8));
        System.out.println(describe("复习"));
        System.out.println(describe(null));
        System.out.println(describe(true));
    }
}`;
const patternOutput = '页数无效\n页数：0\n页数：8\n说明：复习\n未填写\n不支持的类型';

export const patternMatching = {
  number:27, stage:5, title:'Java 21 类型模式',
  summary:'按对象类型选择分支，再判断同一类型中的不同取值。',
  sources:[{title:patternSource[0],url:patternSource[1]}],
  lessons:[workshop({javaVersion:21, titles:['让负页数进入无效分支', '按时长显示不同的文字'],
    notes:['处理剩余整数，包括 0。','只筛出负数。','单独处理空值。'],
    trace:['-1 装箱后匹配 Integer，守卫为真；0 和 8 通过类型检查，却没有通过负数守卫。','余下的两个整数进入无守卫分支；“复习”是 String，跳过整数的条件。','null 有专用标签，true 装箱后为 Boolean，落入 default。每次调用只得到一个结果。'],
    repair:['比较 -2、-1、0 三个相邻输入。','原条件小于 -1，恰好漏掉 -1。','负数与非负数的分界是 0，让第一个分支检查 pages < 0。'],
    apply:['先划分 null、Integer 与其他对象三类。','整数里先写负数和零的守卫，剩余整数才是正数。','按指定次序把五个输入传给同一个分类方法，输出它的返回值。'],
    lab:['在 JDK 21 或更新的 JDK 中，用 --release 21 编译。','依次传入 0、0L、空串、null，然后仅删去 case null 重新编译。','在另一副本中将普通 Integer 分支提到负数分支之前。','0 是页数，0L 是其他类型，空串仍有说明前缀。删掉空值分支后传 null 会抛异常；调换顺序的副本不能编译。'],
    markers:['case Integer pages ->','case Integer pages when','case null'],args:[
    patternSource, '用 switch 按对象类型分支', '用 Java 21 的 switch 分别处理整数、文字和空值。',
    [
      '方法的参数写作 Object value，整数和文字都能传进来。看到 case Integer pages，可以读成：“如果 value 是一个 Integer，就在这一条里叫它 pages。”接下来就能拿 pages 和 0 比较。',
      '在 case Integer pages 后面加上 when pages < 0，就只处理负整数。传入 -1，条件成立，返回“页数无效”。传入 0，条件为假，接着看下一条，只要是整数就可以进入，结果是“页数：0”。',
      'null 表示没有对象。这里特意写了 case null，让没有填写的人看到“未填写”。如果传来 true，它有对应的 Boolean 对象，只是前面列出的类型都没匹配上，所以由 default 显示“不支持的类型”。',
    ],patternExample,patternOutput,
    [['case Integer pages','匹配 Integer，并将匹配到的值绑定给本分支的 pages。'],['when','在匹配类型后，再检查一个布尔条件。'],['case null','值为 null 时，明确选中这个分支，不要求它属于某个对象类型。'],['default','处理前面的分支都未匹配的情况，例如本例传入的布尔值。']],
    ['负整数和全部整数两个分支，哪个应写在前面？','带 when 的负整数分支','全部整数分支','顺序没有影响','先判断范围更小的分支，负数才能到达它。'],
    ['把负数规则改为小于等于零，用 0 验证边界。','pages < 0','pages <= 0',patternOutput.replace('页数：0','页数无效')],
    ['传入 -1 时，程序把它当成普通页数。调整 when 后的条件，让所有负页数都显示“页数无效”，0 仍按正常页数处理。','pages < 0','pages < -1'],
    ['在 Java 21 中用 switch 匹配对象，用 when 区分整数的取值。负整数显示“时长无效”，0 显示“未开始”，正整数显示分钟数和单位（如“15 分钟”，中间有一个空格）。\nnull 显示“未记录”，其余类型显示“格式不支持”。依次传入 -2、0、15、null、false，每次打印一行。',`public class Main {
    static String describe(Object value) {
        return switch (value) {
            case null -> "未记录";
            case Integer minutes when minutes < 0 -> "时长无效";
            case Integer minutes when minutes == 0 -> "未开始";
            case Integer minutes -> minutes + " 分钟";
            default -> "格式不支持";
        };
    }
    public static void main(String[] args) {
        for (Object value : new Object[]{-2, 0, 15, null, false}) {
            System.out.println(describe(value));
        }
    }
}`,'时长无效\n未开始\n15 分钟\n未记录\n格式不支持'],
  ]})],
};
patternMatching.lessons[0].writing.requirements = [
  {any:['switch'],message:'请用 switch 根据对象类型分支。'},
  {any:['when'],message:'请用 when 分开负数和零。'},
  {any:['null'],message:'请单独处理未记录的 null。'},
];

