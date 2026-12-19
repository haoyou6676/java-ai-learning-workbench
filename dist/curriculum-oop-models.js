export default [
  {
    "number": 13,
    "title": "抽象类与接口",
    "stage": 2,
    "summary": "把共同步骤留在抽象类，把约定写成接口；通过小型通知程序理解默认方法、组合和冲突。",
    "sources": [
      {
        "title": "Java 17 语言规范：类与抽象方法",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
      },
      {
        "title": "Java 17 语言规范：接口",
        "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html"
      },
      {
        "title": "dev.java：重写与接口默认方法冲突",
        "url": "https://dev.java/learn/inheritance/overriding/"
      }
    ],
    "lessons": [
      {
        "title": "抽象类：先定好步骤，再补上内容",
        "objective": "能让成绩报告按“标题、成绩、结束”的顺序输出。",
        "subtitle": "先固定报告的展示步骤，再由成绩报告补上正文内容。",
        "paragraphs": [
          "Report 用 abstract 声明，不能直接创建对象；它仍可保存标题、提供构造方法。",
          "writeBody 只约定正文这一步，ScoreReport 必须实现它，才能成为可直接创建的类。",
          "show 按标题、正文、结束的顺序调用；执行到正文时，会使用子类重写的做法。",
          "把 show 标成 final 可禁止子类重写它，保留父类安排好的展示顺序。"
        ],
        "teachingExample": "    final void show() {\n        System.out.println(\"标题：\" + title);\n        writeBody();\n        System.out.println(\"结束\");\n    }\n    abstract void writeBody();",
        "tokens": [
          [
            "abstract class Report",
            "声明一个尚需子类补充的报告类，不能直接写 new Report(...)。"
          ],
          [
            "Report(String title)",
            "抽象类也有构造器；创建成绩报告时会先用它保存标题。"
          ],
          [
            "abstract void writeBody();",
            "只约定要有正文这一步，分号表示这里没有写具体处理代码。"
          ],
          [
            "@Override void writeBody()",
            "子类补上父类要求的正文步骤，本例打印平均分：88。"
          ],
          [
            "final void show()",
            "固定报告的完整步骤，子类不能把 show 改成另一个顺序。"
          ],
          [
            "Report report = new ScoreReport();",
            "用父类类型保存子类对象，调用 show 时，正文仍使用这个成绩报告的实现。"
          ]
        ],
        "terms": [
          [
            "抽象类",
            "就是不能直接创建、可把部分工作留给子类的类，例如 abstract class Report。"
          ],
          [
            "抽象方法",
            "就是暂时只约定名字和参数、不写实现的方法，例如 abstract void writeBody();。"
          ],
          [
            "模板方法",
            "就是固定整体步骤、让子类补其中某一步的方法，例如 show 依次打印标题、正文和结束。"
          ],
          [
            "final 方法",
            "就是不允许子类重写的方法，例如本例 show；它仍能调用子类重写的 writeBody。"
          ]
        ],
        "example": "abstract class Report {\n    private final String title;\n    Report(String title) { this.title = title; }\n    final void show() {\n        System.out.println(\"标题：\" + title);\n        writeBody();\n        System.out.println(\"结束\");\n    }\n    abstract void writeBody();\n}\nclass ScoreReport extends Report {\n    ScoreReport() { super(\"成绩\"); }\n    @Override void writeBody() { System.out.println(\"平均分：88\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Report report = new ScoreReport();\n        report.show();\n    }\n}",
        "expectedOutput": "标题：成绩\n平均分：88\n结束\n",
        "exampleNote": "第一行来自 show 的标题输出；writeBody 调到 ScoreReport，产生第二行平均分；返回 show 后打印第三行结束。示例的顺序由父类统一安排。",
        "quiz": {
          "question": "为什么 report 的声明类型是 Report，正文仍打印成绩？",
          "choices": [
            "show 调用 writeBody 时，会使用实际对象重写的实现",
            "abstract 会自动生成所有成绩",
            "final 会把所有方法都改成父类版本"
          ],
          "answer": 0,
          "explanation": "report 找到的实际对象是 ScoreReport；show 固定步骤，其中的 writeBody 仍调用该子类的实现。"
        },
        "practice": {
          "title": "补回报告中间的一步",
          "description": "初始代码能运行，却漏掉总分这一行。修改完整代码，让父类模板调用子类补上的正文。",
          "starter": "abstract class Summary {\n    final void show() {\n        System.out.println(\"开始\");\n        // 中间的正文步骤被漏掉了\n        System.out.println(\"结束\");\n    }\n    abstract void body();\n}\nclass TotalSummary extends Summary {\n    @Override void body() { System.out.println(\"总分：180\"); }\n}\npublic class Main {\n    public static void main(String[] args) { new TotalSummary().show(); }\n}",
          "answer": "abstract class Summary {\n    final void show() {\n        System.out.println(\"开始\");\n        body();\n        System.out.println(\"结束\");\n    }\n    abstract void body();\n}\nclass TotalSummary extends Summary {\n    @Override void body() { System.out.println(\"总分：180\"); }\n}\npublic class Main {\n    public static void main(String[] args) { new TotalSummary().show(); }\n}",
          "target": "开始\n总分：180\n结束\n",
          "requirements": [
            {
              "any": [
                "abstract"
              ],
              "message": "请保留并使用本课的 abstract 写法。"
            }
          ],
          "explanation": "show 的顺序已经正确，只少了使用 body 的一步。加回调用后，实际对象的 body 打印总分，再回到 show 打印结束。",
          "hints": [
            "先比较目标输出，缺的是哪一行。",
            "总分已经写在 TotalSummary 的 body 里，无需重复写输出。",
            "在 show 的开始与结束之间调用 body();。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "让子类补上正确的方法",
          "description": "这个通知类的方法名字与父类约定不一致，导致编译失败。保持通知内容不变，修正名字后运行。",
          "starter": "abstract class Notice {\n    abstract String detail();\n    final void show() { System.out.println(\"通知：\" + detail()); }\n}\nclass LoanNotice extends Notice {\n    @Override String details() { return \"借阅成功\"; }\n}\npublic class Main {\n    public static void main(String[] args) { new LoanNotice().show(); }\n}",
          "answer": "abstract class Notice {\n    abstract String detail();\n    final void show() { System.out.println(\"通知：\" + detail()); }\n}\nclass LoanNotice extends Notice {\n    @Override String detail() { return \"借阅成功\"; }\n}\npublic class Main {\n    public static void main(String[] args) { new LoanNotice().show(); }\n}",
          "target": "通知：借阅成功\n",
          "requirements": [
            {
              "any": [
                "extends"
              ],
              "message": "请保留并使用本课的 extends 写法。"
            }
          ],
          "explanation": "父类要求的是 detail，子类也必须用相同名字和参数补上它。details 多了一个 s，不能完成这项约定。",
          "hints": [
            "查看 abstract 那一行要求的方法名字。",
            "比较 LoanNotice 中 @Override 后的方法名字。",
            "把 details 改为 detail，保留返回的借阅成功文字。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "两种报告，共用一种顺序",
          "steps": [
            "保留 Report 的 show，新增一个借阅报告子类，让正文输出借到几本书。",
            "分别创建成绩报告和借阅报告，各调用一次 show。",
            "只改一个子类的正文，确认另一份报告的内容与共同顺序都不受影响。"
          ],
          "verify": "两份报告都依次输出标题、各自的正文、结束；不能直接创建 Report，也不能重写 final 的 show。"
        },
        "takeaway": "抽象类能保存共同状态和步骤；子类只补需要变化的那一步。"
      },
      {
        "title": "接口：约定会做什么，再组合出业务",
        "objective": "能把一个通知工具交给提醒器，由提醒器发出带前缀的文字。",
        "subtitle": "先约定如何发送通知，再把通知对象交给提醒器使用。",
        "paragraphs": [
          "Notifier 约定发送文字；ConsoleNotifier 实现接口，用 public send 完成发送。",
          "接口的 default 方法可提供共同步骤；本例 remind 加上“提醒：”，再调用具体对象的 send。",
          "Reminder 保存传入的 Notifier，把发送工作交给它，这就是组合。",
          "换一种通知方式时，传入另一种接口实现即可，提醒器的调用步骤可以继续使用。"
        ],
        "teachingExample": "interface Notifier {\n    void send(String text);\n    default void remind(String name) { send(\"提醒：\" + name); }\n}",
        "tokens": [
          [
            "interface Notifier",
            "约定一个通知工具应当提供哪些操作，本例要求提供 send。"
          ],
          [
            "void send(String text);",
            "要求接收一段文字；接口里的这项公开约定由实现类用 public 方法完成。"
          ],
          [
            "default void remind(String name)",
            "接口已经提供的共同做法：加前缀，再使用 send。"
          ],
          [
            "implements Notifier",
            "表示 ConsoleNotifier 要完成 Notifier 中尚未提供实现的操作。"
          ],
          [
            "private final Notifier notifier",
            "提醒器保存一个通知对象，之后把发送工作交给这个对象。"
          ],
          [
            "new Reminder(new ConsoleNotifier())",
            "先建控制台通知对象，再交给提醒器使用；两个对象各做一件事。"
          ]
        ],
        "terms": [
          [
            "接口",
            "就是规定对象应当会哪些操作的约定，例如 Notifier 要求提供 send。"
          ],
          [
            "实现接口",
            "就是用类完成接口要求的操作，例如 ConsoleNotifier implements Notifier 并写出 public send。"
          ],
          [
            "默认方法",
            "就是接口中已经写好处理步骤的方法，例如 default remind。"
          ],
          [
            "组合",
            "就是一个对象保存并使用另一个对象，例如 Reminder 使用传进来的 Notifier。"
          ]
        ],
        "example": "interface Notifier {\n    void send(String text);\n    default void remind(String name) { send(\"提醒：\" + name); }\n}\nclass ConsoleNotifier implements Notifier {\n    @Override public void send(String text) { System.out.println(text); }\n}\nclass Reminder {\n    private final Notifier notifier;\n    Reminder(Notifier notifier) { this.notifier = notifier; }\n    void run() { notifier.remind(\"小林还书\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Reminder reminder = new Reminder(new ConsoleNotifier());\n        reminder.run();\n    }\n}",
        "expectedOutput": "提醒：小林还书\n",
        "exampleNote": "run 调用默认方法 remind；remind 拼出带前缀的文字，再调用 ConsoleNotifier 的 send，所以完整程序只输出一行提醒。",
        "quiz": {
          "question": "Reminder 为什么把字段声明成 Notifier？",
          "choices": [
            "接口会自己创建发送对象",
            "只要传入对象遵守发送约定，就能把发送工作交给它",
            "这样可以省掉所有 send 的实现"
          ],
          "answer": 1,
          "explanation": "Notifier 规定可用的操作。真正发送的仍是传入的 ConsoleNotifier，但提醒器可以按共同约定使用它。"
        },
        "practice": {
          "title": "使用接口已经写好的提醒步骤",
          "description": "当前 Desk 直接发送文字，目标却要求提醒前缀。保留对象组合，让它调用接口提供的提醒操作。",
          "starter": "interface Sender {\n    void send(String text);\n    default void remind(String text) { send(\"提醒：\" + text); }\n}\nclass ConsoleSender implements Sender {\n    @Override public void send(String text) { System.out.println(text); }\n}\nclass Desk {\n    private final Sender sender;\n    Desk(Sender sender) { this.sender = sender; }\n    void run() { sender.send(\"今日到期\"); }\n}\npublic class Main {\n    public static void main(String[] args) { new Desk(new ConsoleSender()).run(); }\n}",
          "answer": "interface Sender {\n    void send(String text);\n    default void remind(String text) { send(\"提醒：\" + text); }\n}\nclass ConsoleSender implements Sender {\n    @Override public void send(String text) { System.out.println(text); }\n}\nclass Desk {\n    private final Sender sender;\n    Desk(Sender sender) { this.sender = sender; }\n    void run() { sender.remind(\"今日到期\"); }\n}\npublic class Main {\n    public static void main(String[] args) { new Desk(new ConsoleSender()).run(); }\n}",
          "target": "提醒：今日到期\n",
          "requirements": [
            {
              "any": [
                "implements"
              ],
              "message": "请保留并使用本课的 implements 写法。"
            }
          ],
          "explanation": "remind 已经负责加提醒前缀，再转交 send。使用它可以复用接口中的共同步骤，不必在 Desk 中再拼一遍前缀。",
          "hints": [
            "观察初始输出少了哪段文字。",
            "Sender 的哪个方法已经写了这段前缀？",
            "把 run 中的 send 调用改为 remind，保留今日到期。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "修正 send 的访问权限",
          "description": "接口约定了公开的 send 方法，但实现类中这个方法的访问范围更小。修正它的访问权限，让完整的欢迎文字显示出来。",
          "starter": "interface Message {\n    void send(String text);\n    default void welcome() { send(\"欢迎：新同学\"); }\n}\nclass ConsoleMessage implements Message {\n    @Override void send(String text) { System.out.println(text); }\n}\npublic class Main {\n    public static void main(String[] args) { new ConsoleMessage().welcome(); }\n}",
          "answer": "interface Message {\n    void send(String text);\n    default void welcome() { send(\"欢迎：新同学\"); }\n}\nclass ConsoleMessage implements Message {\n    @Override public void send(String text) { System.out.println(text); }\n}\npublic class Main {\n    public static void main(String[] args) { new ConsoleMessage().welcome(); }\n}",
          "target": "欢迎：新同学\n",
          "requirements": [
            {
              "any": [
                "implements"
              ],
              "message": "请保留并使用本课的 implements 写法。"
            }
          ],
          "explanation": "接口里的 send 是公开操作，实现它的方法也应公开。补上 public 后，welcome 就能调用这个对象的 send。",
          "hints": [
            "检查 Message 中的 send 约定。",
            "ConsoleMessage 的 send 前少了哪个公开标记？",
            "在实现方法的 void 前补 public，保持其他代码不变。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "换一个通知工具",
          "steps": [
            "保留 Notifier，再写一个只打印“站内信：”前缀的新实现。",
            "把新对象交给同一个 Reminder，不改它的 run。",
            "分别运行两种提醒器，观察相同提醒内容如何由不同对象输出。"
          ],
          "verify": "两种对象都完成 public send；Reminder 的 run 保持相同，却能输出不同发送方式的前缀。"
        },
        "takeaway": "接口约定能力，默认方法复用共同步骤，组合把工作交给另一个对象。"
      },
      {
        "title": "两个默认方法同名时，明确选哪一个",
        "objective": "能解决两个接口都提供 label 时的冲突，并明确拼出借阅与提醒。",
        "subtitle": "解决两个接口的同名方法冲突，再组合成一段借阅提醒。",
        "paragraphs": [
          "本例两个互不继承的接口都提供 label，CombinedLabel 必须重写它，明确处理冲突。",
          "写 BorrowLabel.super.label()，可明确调用这个直接接口的默认实现。",
          "分别取出“借阅”和“提醒”，再用“与”连接，就得到最终标签。",
          "对象需要同时遵守两份约定时可实现两个接口；只是借助工具完成工作时，也可以保存协作对象。"
        ],
        "teachingExample": "class CombinedLabel implements BorrowLabel, ReminderLabel {\n    @Override public String label() {\n        return BorrowLabel.super.label() + \"与\" + ReminderLabel.super.label();\n    }\n}",
        "tokens": [
          [
            "implements BorrowLabel, ReminderLabel",
            "表示同一个对象同时遵守两份接口约定；两个接口都提供 label。"
          ],
          [
            "@Override public String label()",
            "类自己重写 label，明确解决同名默认方法应如何使用的问题。"
          ],
          [
            "BorrowLabel.super.label()",
            "明确使用这个直接接口提供的默认实现，得到借阅。"
          ],
          [
            "ReminderLabel.super.label()",
            "明确使用另一个直接接口的默认实现，得到提醒。"
          ],
          [
            "+ \"与\" +",
            "把两段已经选定的文字连接起来，得到借阅与提醒。"
          ]
        ],
        "terms": [
          [
            "默认方法冲突",
            "互不继承的接口提供相同签名的默认方法时，若没有优先适用的类方法，就需要明确重写来消除冲突，例如本例两个 label。"
          ],
          [
            "限定调用",
            "就是把来源写在调用前面，例如 BorrowLabel.super.label()。"
          ],
          [
            "直接接口",
            "就是类的 implements 后面直接列出的接口，例如 CombinedLabel 直接实现 BorrowLabel。"
          ],
          [
            "明确重写",
            "就是类自己给出同名方法的做法，例如 CombinedLabel 写出 public label 来解决冲突。"
          ]
        ],
        "example": "interface BorrowLabel {\n    default String label() { return \"借阅\"; }\n}\ninterface ReminderLabel {\n    default String label() { return \"提醒\"; }\n}\nclass CombinedLabel implements BorrowLabel, ReminderLabel {\n    @Override public String label() {\n        return BorrowLabel.super.label() + \"与\" + ReminderLabel.super.label();\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new CombinedLabel().label());\n    }\n}",
        "expectedOutput": "借阅与提醒\n",
        "exampleNote": "两个接口原本各提供一个 label。类重写后明确分别取值，再连接为一段文字；Main 只调用这个已经解决冲突的 label。",
        "quiz": {
          "question": "两个互不继承的接口都提供 label，类也没有父类实现可用，应该怎么做？",
          "choices": [
            "由接口书写顺序决定",
            "删掉 @Override 就会自动选择",
            "在类中重写 label，明确给出处理方式"
          ],
          "answer": 2,
          "explanation": "独立默认实现发生冲突时，需要由类明确解决。可以选用某个直接接口的默认实现，也可以给出自己的结果。"
        },
        "practice": {
          "title": "把默认方法的来源写清楚",
          "description": "ChosenLabel 已决定选择左边接口，但错误地只写了 super.label()。修正这一次调用，保留两个接口。",
          "starter": "interface LeftLabel {\n    default String label() { return \"可借\"; }\n}\ninterface RightLabel {\n    default String label() { return \"可预约\"; }\n}\nclass ChosenLabel implements LeftLabel, RightLabel {\n    @Override public String label() { return super.label(); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new ChosenLabel().label());\n    }\n}",
          "answer": "interface LeftLabel {\n    default String label() { return \"可借\"; }\n}\ninterface RightLabel {\n    default String label() { return \"可预约\"; }\n}\nclass ChosenLabel implements LeftLabel, RightLabel {\n    @Override public String label() { return LeftLabel.super.label(); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new ChosenLabel().label());\n    }\n}",
          "target": "可借\n",
          "requirements": [
            {
              "any": [
                "implements"
              ],
              "message": "请保留并使用本课的 implements 写法。"
            }
          ],
          "explanation": "这里需要指定 LeftLabel 这个直接接口，再使用它的默认 label。只写 super 并没有指出要选哪份接口实现。",
          "hints": [
            "先看目标要求选左边还是右边。",
            "接口默认方法的调用需要写出接口名。",
            "把 super.label() 改为 LeftLabel.super.label()。"
          ],
          "stdin": ""
        },
        "check": {
          "title": "改用邮件接口的默认实现",
          "description": "重写后的方法调用了短信接口。只改这次调用的来源，让通知使用邮件接口的默认实现。",
          "starter": "interface Sms {\n    default String channel() { return \"短信\"; }\n}\ninterface Mail {\n    default String channel() { return \"邮件\"; }\n}\nclass MailNotice implements Sms, Mail {\n    @Override public String channel() { return \"发送：\" + Sms.super.channel(); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new MailNotice().channel());\n    }\n}",
          "answer": "interface Sms {\n    default String channel() { return \"短信\"; }\n}\ninterface Mail {\n    default String channel() { return \"邮件\"; }\n}\nclass MailNotice implements Sms, Mail {\n    @Override public String channel() { return \"发送：\" + Mail.super.channel(); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new MailNotice().channel());\n    }\n}",
          "target": "发送：邮件\n",
          "requirements": [
            {
              "any": [
                "implements"
              ],
              "message": "请保留并使用本课的 implements 写法。"
            }
          ],
          "explanation": "两个默认方法都能调用，但这道题要求邮件。把来源改为 Mail，公开方法 channel 仍负责加上发送前缀。",
          "hints": [
            "比较实际输出和目标输出中的渠道文字。",
            "检查 MailNotice 的 return 选中了哪个接口。",
            "使用 Mail.super.channel()，保留发送前缀。"
          ],
          "stdin": ""
        },
        "lab": {
          "title": "给双能力对象一个清楚结果",
          "steps": [
            "给两个接口分别提供同名的说明方法，一个返回可借，一个返回可预约。",
            "让一个类同时实现它们，并自己重写说明方法，拼出两个说明。",
            "另写一个只需要显示说明的对象，用字段保存这个双能力对象并使用它。"
          ],
          "verify": "双接口类能编译，说明只按自己写出的规则输出；显示对象通过组合使用它，无需再实现两份接口。"
        },
        "takeaway": "同名默认方法发生冲突时，由类明确重写；只有实际需要的能力才写成接口关系。"
      }
    ]
  },
{
  "number": 14,
  "title": "常见对象模型",
  "stage": 2,
  "summary": "用枚举表示有限状态，认识内部类的使用范围，再用 record 与 sealed 描述稳定的数据和结果种类。",
  "sources": [
    {
      "title": "Java 17 语言规范：枚举、内部类、record 与 sealed",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
    },
    {
      "title": "dev.java：使用 record 建模与防御性复制",
      "url": "https://dev.java/learn/using-record-to-model-immutable-data/"
    }
  ],
  "lessons": [
    {
      "title": "枚举：给有限状态起固定名字",
      "objective": "能用两种借阅状态选择办理借阅或登记归还。",
      "subtitle": "用固定的借阅状态选择操作，并给每种状态配上说明。",
      "paragraphs": [
        "用 enum 列出允许的状态，本例只有 AVAILABLE 和 BORROWED，避免用任意文字表示状态。",
        "每个枚举常量也能保存数据；构造方法接收中文说明，label() 再读取它。",
        "switch 表达式按当前状态交回操作文字；本例两种状态都写了对应分支。",
        "LoanState.values() 返回全部选项，循环会按声明顺序打印状态和操作。"
      ],
      "teachingExample": "        return switch (state) {\n            case AVAILABLE -> \"办理借阅\";\n            case BORROWED -> \"登记归还\";\n        };",
      "tokens": [
        [
          "enum LoanState",
          "声明一种只允许固定选项的状态类型，不用任意一段文字来表示状态。"
        ],
        [
          "AVAILABLE(\"可借\"), BORROWED(\"已借出\")",
          "定义两个枚举常量，并分别交给构造器一段说明文字。"
        ],
        [
          "LoanState(String label)",
          "为每个固定选项保存自己的说明；枚举常量由声明创建，不在 Main 中 new。"
        ],
        [
          "case AVAILABLE -> \"办理借阅\"",
          "当状态是 AVAILABLE，就让本次 switch 的结果成为办理借阅。"
        ],
        [
          "LoanState.values()",
          "依次取得声明的全部选项，本例先 AVAILABLE，再 BORROWED。"
        ],
        [
          "state.label()",
          "读取当前选项保存的中文说明，例如 AVAILABLE 对应可借。"
        ]
      ],
      "terms": [
        [
          "枚举",
          "就是把有限的固定选项声明成一种类型，例如 enum LoanState。"
        ],
        [
          "枚举常量",
          "就是枚举中列出的一个固定选项，例如 AVAILABLE。"
        ],
        [
          "switch 表达式",
          "就是按选项得到一个结果的写法，例如 action 根据借阅状态交回操作文字。"
        ],
        [
          "values 方法",
          "就是取得某个枚举全部选项的方法，例如 LoanState.values() 得到本例两个状态。"
        ]
      ],
      "example": "enum LoanState {\n    AVAILABLE(\"可借\"), BORROWED(\"已借出\");\n    private final String label;\n    LoanState(String label) { this.label = label; }\n    String label() { return label; }\n}\npublic class Main {\n    static String action(LoanState state) {\n        return switch (state) {\n            case AVAILABLE -> \"办理借阅\";\n            case BORROWED -> \"登记归还\";\n        };\n    }\n    public static void main(String[] args) {\n        for (LoanState state : LoanState.values()) {\n            System.out.println(state.label() + \"：\" + action(state));\n        }\n    }\n}",
      "expectedOutput": "可借：办理借阅\n已借出：登记归还\n",
      "exampleNote": "循环先取 AVAILABLE，打印它的中文说明和办理借阅；再取 BORROWED，打印已借出和登记归还。两个选项都由 switch 明确处理。",
      "quiz": {
        "question": "LoanState 与随手写一段状态文字相比，有什么作用？",
        "choices": [
          "状态可以无限增加而不用改代码",
          "只允许使用声明过的固定状态，名字由代码明确列出",
          "所有状态都会同时发生"
        ],
        "answer": 1,
        "explanation": "枚举限制可选的状态。本例只声明两种，使用者应选 LoanState 中的一个常量，而不是任意拼写文字。"
      },
      "practice": {
        "title": "修正开放状态对应的操作",
        "description": "开放和关闭状态现在都得到暂停借阅。检查 switch 的对应关系，只修正开放状态那一项。",
        "starter": "enum DeskState { OPEN, CLOSED }\npublic class Main {\n    static String action(DeskState state) {\n        return switch (state) {\n            case OPEN -> \"暂停借阅\";\n            case CLOSED -> \"暂停借阅\";\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(action(DeskState.OPEN));\n        System.out.println(action(DeskState.CLOSED));\n    }\n}",
        "answer": "enum DeskState { OPEN, CLOSED }\npublic class Main {\n    static String action(DeskState state) {\n        return switch (state) {\n            case OPEN -> \"可以借阅\";\n            case CLOSED -> \"暂停借阅\";\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(action(DeskState.OPEN));\n        System.out.println(action(DeskState.CLOSED));\n    }\n}",
        "target": "可以借阅\n暂停借阅\n",
        "requirements": [
          {
            "any": [
              "switch"
            ],
            "message": "请保留并使用本课的 switch 写法。"
          }
        ],
        "explanation": "每个 case 都应写该状态对应的结果。OPEN 表示开放，应返回可以借阅；CLOSED 的暂停借阅保持原来的对应关系。",
        "hints": [
          "比较两行目标，只有开放状态的结果不对。",
          "找到 case OPEN 后面的文字。",
          "让 OPEN 返回可以借阅，保留 CLOSED 返回暂停借阅。"
        ],
        "stdin": ""
      },
      "check": {
        "title": "保存每个等级自己的上限",
        "description": "两个等级声明了不同的上限，实际却都显示为 0。修正枚举的构造方法，让它保存传入的值。",
        "starter": "enum Level {\n    BASIC(2), ADVANCED(5);\n    private final int limit;\n    Level(int limit) { this.limit = 0; }\n    int limit() { return limit; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"新手上限：\" + Level.BASIC.limit());\n        System.out.println(\"进阶上限：\" + Level.ADVANCED.limit());\n    }\n}",
        "answer": "enum Level {\n    BASIC(2), ADVANCED(5);\n    private final int limit;\n    Level(int limit) { this.limit = limit; }\n    int limit() { return limit; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"新手上限：\" + Level.BASIC.limit());\n        System.out.println(\"进阶上限：\" + Level.ADVANCED.limit());\n    }\n}",
        "target": "新手上限：2\n进阶上限：5\n",
        "requirements": [
          {
            "any": [
              "enum"
            ],
            "message": "请保留并使用本课的 enum 写法。"
          }
        ],
        "explanation": "BASIC(2) 和 ADVANCED(5) 会分别把数字交给构造器。将收到的 limit 保存到 this.limit，读取各等级时才会得到各自的上限。",
        "hints": [
          "检查数字 2 和 5 被交到了哪里。",
          "构造器里的 limit 参数保存着收到的数字。",
          "把固定写入的 0 改成参数 limit。"
        ],
        "stdin": ""
      },
      "lab": {
        "title": "增加一种维护状态",
        "steps": [
          "在 LoanState 中增加维护状态，并给它中文说明。",
          "在 action 的 switch 中补上对应结果暂停服务。",
          "循环打印全部状态，确认新选项也按声明顺序出现。"
        ],
        "verify": "原有两种操作不变，新增维护状态显示暂停服务；switch 覆盖所有声明的状态。"
      },
      "takeaway": "固定状态用枚举列清楚，再用 switch 为每种状态写出对应结果。"
    },
    {
      "title": "内部类：把只在附近使用的对象放在一起",
      "objective": "能读出成员类和临时类使用的是哪一个姓名、哪一个上限。",
      "subtitle": "在成员类和方法内的小类中，正确使用外层姓名与局部上限。",
      "paragraphs": [
        "本例成员内部类关联一个 Main 对象，可直接读取外层对象的 name。",
        "方法里声明的局部类只在相应范围内使用，本例让它生成借阅上限文字。",
        "局部类或匿名类捕获的局部变量必须是 final 或有效 final；limit 初始化后不能再赋值。",
        "匿名对象里的 this 指它自己；要读取外层姓名，可以写 Main.this.name。",
        "直接调用 task.run() 会立即执行方法，本例没有创建新线程。"
      ],
      "teachingExample": "        Runnable task = new Runnable() {\n            @Override public void run() {\n                System.out.println(\"经办：\" + Main.this.name);\n                System.out.println(new LocalLabel().text());\n            }\n        };",
      "tokens": [
        [
          "class MemberLabel",
          "成员内部类声明在 Main 里面；本例创建它时会关联当前 Main 对象。"
        ],
        [
          "class LocalLabel",
          "局部类声明在 show 方法内，供这次方法处理中的代码使用。"
        ],
        [
          "int limit = 2;",
          "被局部类使用的局部变量；初始化以后没有再赋值，因此满足有效 final。"
        ],
        [
          "new Runnable() { ... }",
          "创建一个遵守 Runnable 约定的匿名对象，并在大括号里写出 run 的做法；省略号这里只表示查看完整示例中的对应代码。"
        ],
        [
          "Main.this.name",
          "明确取外层 Main 对象的 name；匿名对象自己的 this 并不是外层 Main。"
        ],
        [
          "task.run();",
          "立即使用刚写好的 run，按代码顺序打印；本例没有启动新的线程。"
        ]
      ],
      "terms": [
        [
          "成员内部类",
          "就是声明在另一个类中且不带 static 的类，例如 Main 中的 MemberLabel。"
        ],
        [
          "局部类",
          "就是声明在方法中的类，例如 show 里面的 LocalLabel。"
        ],
        [
          "捕获",
          "就是内部的代码使用外面方法的局部变量，例如 LocalLabel 读取 limit。"
        ],
        [
          "有效 final",
          "就是局部变量初始化后不再被重新赋值，例如本例 limit；不必额外写 final。"
        ],
        [
          "匿名类",
          "就是创建对象时直接写类的做法却不单独起类名，例如 new Runnable() 后面的大括号。"
        ],
        [
          "Runnable",
          "就是 Java 提供的一份要求有 run 操作的接口，本例直接调用这个对象的 run。"
        ]
      ],
      "example": "public class Main {\n    private String name = \"小林\";\n    class MemberLabel {\n        String text() { return name + \"的书架\"; }\n    }\n    void show() {\n        int limit = 2;\n        class LocalLabel {\n            String text() { return \"上限：\" + limit; }\n        }\n        Runnable task = new Runnable() {\n            @Override public void run() {\n                System.out.println(\"经办：\" + Main.this.name);\n                System.out.println(new LocalLabel().text());\n            }\n        };\n        System.out.println(new MemberLabel().text());\n        task.run();\n    }\n    public static void main(String[] args) { new Main().show(); }\n}",
      "expectedOutput": "小林的书架\n经办：小林\n上限：2\n",
      "exampleNote": "先调用成员类的 text，打印书架说明；再调用 task.run，先读取外层 Main 的姓名，随后创建局部类读取未再赋值的 limit。三行按普通调用顺序出现。",
      "quiz": {
        "question": "把 limit 初始化为 2 后，又写 limit++，局部类还继续读取它，会怎样？",
        "choices": [
          "局部类自动拿到更新后的 3",
          "局部类不允许读取任何整数",
          "编译失败，因为 limit 已不满足有效 final"
        ],
        "answer": 2,
        "explanation": "局部类读取外面方法的局部变量时，变量必须为 final 或有效 final。初始化后又自增，就不再满足这个条件。"
      },
      "practice": {
        "title": "让捕获的上限保持不再赋值",
        "description": "局部类需要读取上限 2，但初始代码又把 limit 加了一次，导致编译失败。删除这次多余修改，保留局部类。",
        "starter": "public class Main {\n    void show() {\n        int limit = 2;\n        class LimitLabel {\n            String text() { return \"上限：\" + limit; }\n        }\n        limit++;\n        System.out.println(new LimitLabel().text());\n    }\n    public static void main(String[] args) { new Main().show(); }\n}",
        "answer": "public class Main {\n    void show() {\n        int limit = 2;\n        class LimitLabel {\n            String text() { return \"上限：\" + limit; }\n        }\n        // limit 初始化后不再重新赋值\n        System.out.println(new LimitLabel().text());\n    }\n    public static void main(String[] args) { new Main().show(); }\n}",
        "target": "上限：2\n",
        "requirements": [
          {
            "any": [
              "class"
            ],
            "message": "请保留并使用本课的 class 写法。"
          }
        ],
        "explanation": "局部类使用 limit，要求它初始化后不再重新赋值。删除多余的 limit++ 后，它稳定保存 2，局部类即可读取。",
        "hints": [
          "先找 LocalLabel 之外对 limit 的修改。",
          "limit++ 也属于给 limit 重新赋值。",
          "删除 limit++，不要删除局部类或改掉目标数字 2。"
        ],
        "stdin": ""
      },
      "check": {
        "title": "从匿名类访问外部的姓名",
        "description": "匿名类里的 this 指向匿名对象，在它身上找不到 name。请让匿名对象读取外部 Main 的姓名并打印。",
        "starter": "public class Main {\n    private String name = \"小林\";\n    void show() {\n        Runnable task = new Runnable() {\n            @Override public void run() { System.out.println(this.name); }\n        };\n        task.run();\n    }\n    public static void main(String[] args) { new Main().show(); }\n}",
        "answer": "public class Main {\n    private String name = \"小林\";\n    void show() {\n        Runnable task = new Runnable() {\n            @Override public void run() { System.out.println(Main.this.name); }\n        };\n        task.run();\n    }\n    public static void main(String[] args) { new Main().show(); }\n}",
        "target": "小林\n",
        "requirements": [
          {
            "any": [
              "Runnable"
            ],
            "message": "请保留并使用本课的 Runnable 写法。"
          }
        ],
        "explanation": "匿名对象自己的 this 不含 name。Main.this 明确找到外层 Main 对象，再读取它的 name，就能输出小林。",
        "hints": [
          "name 声明在 Main 里面，不在匿名类里面。",
          "需要明确指出外面的 Main 对象。",
          "把 this.name 改成 Main.this.name。"
        ],
        "stdin": ""
      },
      "lab": {
        "title": "给书架生成两种临时说明",
        "steps": [
          "把 Main 的姓名改成小周，确认成员内部类和匿名类读到的是同一个新姓名。",
          "把 limit 的初始值改成 3，保持之后不再赋值。",
          "保留 run 里先打印经办人、再用局部类打印上限的顺序。对照 show 中哪条输出发生在 task.run() 之前。"
        ],
        "verify": "先出现“小周的书架”；随后 task.run() 才输出“经办：小周”和“上限：3”。limit 只初始化一次，能被局部类读取。"
      },
      "takeaway": "把类放在实际使用附近；读取外面的局部变量时，要保持它初始化后不再赋值。"
    },
    {
      "title": "record 与 sealed：固定数据形状和结果种类",
      "objective": "能保存一份不受外面数组改动影响的成绩，并限定结果有哪些种类。",
      "subtitle": "保存不会被外部数组改动影响的成绩，并限定结果有哪些种类。",
      "paragraphs": [
        "record 简写一组固定组成的数据，自动提供读取方法；它不能再被继承，但能实现接口。",
        "record 只保证浅不可变：字段不能重新赋值，字段指向的数组内容仍然可以修改。",
        "本例收进和读出成绩时都复制数组，外部修改原数组或返回值就不会影响内部成绩。",
        "sealed 用 permits 限定直接子类型；本例只允许成绩和拒绝两种结果。",
        "普通直接子类须选择 final、sealed 或 non-sealed；record 已隐含 final。"
      ],
      "teachingExample": "record ScoreSnapshot(String name, int[] scores) implements Result {\n    ScoreSnapshot { scores = scores.clone(); }\n    public int[] scores() { return scores.clone(); }\n    @Override public boolean equals(Object other) {\n        return other instanceof ScoreSnapshot s\n            && java.util.Objects.equals(name, s.name) && java.util.Arrays.equals(scores, s.scores);\n    }\n    @Override public int hashCode() {\n        return 31 * java.util.Objects.hashCode(name) + java.util.Arrays.hashCode(scores);\n    }\n    public String describe() { return name + \"：\" + scores[0]; }\n}",
      "tokens": [
        [
          "record ScoreSnapshot(String name, int[] scores)",
          "列出这份数据的两个组成部分：姓名文字和整数数组。"
        ],
        [
          "ScoreSnapshot { ... }",
          "紧凑构造器就是不用重写参数列表的构造器写法；这里处理收到的 scores，结束时由 Java 保存。"
        ],
        [
          "scores = scores.clone();",
          "把收到的整数数组复制一份再保存；clone 在这个例子中复制每个整数位置。"
        ],
        [
          "public int[] scores()",
          "自己提供同名读取方法，返回的也是复制品，避免调用者改到内部数组。"
        ],
        [
          "sealed interface Result permits ScoreSnapshot, Rejected",
          "限定哪些类能直接实现 Result；本例只列出两个 record。"
        ],
        [
          "Result result = snapshot;",
          "通过接口使用成绩结果的 describe，仍调用实际成绩对象的做法。"
        ]
      ],
      "terms": [
        [
          "record",
          "为固定组成数据提供简洁声明的类，例如 ScoreSnapshot 声明 name 和 scores。自动提供组成字段、读取方法、规范构造器及 equals、hashCode、toString；不会自动深度冻结数据。"
        ],
        [
          "组成数据",
          "就是 record 括号中列出的每一项，例如 String name 和 int[] scores。"
        ],
        [
          "浅不可变",
          "就是保存的引用不能替换，但数组等内部内容仍可能改变；record 不会自动把数组变成只读。"
        ],
        [
          "防御性复制",
          "就是交接可修改数据时另复制一份，例如本例构造时与读取时都复制 scores。"
        ],
        [
          "紧凑构造器",
          "就是 record 不重写参数列表的构造器写法，例如 ScoreSnapshot { scores = scores.clone(); }。"
        ],
        [
          "sealed 与 permits",
          "就是封闭直接子类的范围并列出名单，例如 Result 只允许两个列出的 record；它们须在同一命名模块，普通未命名模块下须在同一个包。"
        ],
        [
          "final、sealed、non-sealed",
          "就是直接子类分别选择不再继承、继续限定、重新开放继承；本例 record 已隐含 final。"
        ]
      ],
      "example": "sealed interface Result permits ScoreSnapshot, Rejected {\n    String describe();\n}\nrecord ScoreSnapshot(String name, int[] scores) implements Result {\n    ScoreSnapshot { scores = scores.clone(); }\n    public int[] scores() { return scores.clone(); }\n    @Override public boolean equals(Object other) {\n        return other instanceof ScoreSnapshot s\n            && java.util.Objects.equals(name, s.name) && java.util.Arrays.equals(scores, s.scores);\n    }\n    @Override public int hashCode() {\n        return 31 * java.util.Objects.hashCode(name) + java.util.Arrays.hashCode(scores);\n    }\n    public String describe() { return name + \"：\" + scores[0]; }\n}\nrecord Rejected(String reason) implements Result {\n    public String describe() { return \"拒绝：\" + reason; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {80, 90};\n        ScoreSnapshot snapshot = new ScoreSnapshot(\"小林\", original);\n        original[0] = 0;\n        int[] received = snapshot.scores();\n        received[0] = 1;\n        Result result = snapshot;\n        System.out.println(result.describe());\n        System.out.println(new Rejected(\"名额已满\").describe());\n    }\n}",
      "expectedOutput": "小林：80\n拒绝：名额已满\n",
      "exampleNote": "先改原数组、再改读取出来的复制品，都不会改到 record 内部的成绩，所以第一行仍是小林：80。另一种允许的结果由 Rejected 打印拒绝原因。本例只用 Java 17 稳定语法。",
      "quiz": {
        "question": "record 中保存 int[] 后，Java 是否自动阻止别人改数组元素？",
        "choices": [
          "不会；要避免外部改动，需要在交接数组时复制",
          "会；record 会自动把所有内部对象都变成只读",
          "只要给数组换一个名字就无法修改"
        ],
        "answer": 0,
        "explanation": "record 固定的是保存的引用，不会递归冻结数组内容。本例自己在接收与读取两处复制，才隔开外面的修改。"
      },
      "practice": {
        "title": "接收成绩时保存复制品",
        "description": "读取方法已经返回复制品，但构造器还直接保存外部数组。修正构造器，改动 source 后仍应读到 80。",
        "starter": "record Scores(int[] values) {\n    Scores { values = values; }\n    public int[] values() { return values.clone(); }\n    @Override public boolean equals(Object other) {\n        return other instanceof Scores s\n            && java.util.Arrays.equals(values, s.values);\n    }\n    @Override public int hashCode() {\n        return java.util.Arrays.hashCode(values);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        int[] source = {80, 90};\n        Scores scores = new Scores(source);\n        source[0] = 0;\n        System.out.println(scores.values()[0]);\n    }\n}",
        "answer": "record Scores(int[] values) {\n    Scores { values = values.clone(); }\n    public int[] values() { return values.clone(); }\n    @Override public boolean equals(Object other) {\n        return other instanceof Scores s\n            && java.util.Arrays.equals(values, s.values);\n    }\n    @Override public int hashCode() {\n        return java.util.Arrays.hashCode(values);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        int[] source = {80, 90};\n        Scores scores = new Scores(source);\n        source[0] = 0;\n        System.out.println(scores.values()[0]);\n    }\n}",
        "target": "80\n",
        "requirements": [
          {
            "any": [
              "record"
            ],
            "message": "请保留并使用本课的 record 写法。"
          }
        ],
        "explanation": "只在读取时复制还不够：外面的 source 若与内部共用原数组，外面先改就已影响内部。构造时也 clone，才能保存独立的整数位置。",
        "hints": [
          "先看 source[0] 在创建 Scores 之后被改成了什么。",
          "读取处已经 clone，检查最早收进 values 的位置。",
          "在紧凑构造器中保存 values.clone()。"
        ],
        "stdin": ""
      },
      "check": {
        "title": "为直接实现类声明继承规则",
        "description": "Closed 直接实现 sealed 接口，却缺少后续继承规则。保留接口允许的两种结果，把 Closed 声明为不能再被继承的类。",
        "starter": "sealed interface State permits Open, Closed {\n    String label();\n}\nrecord Open() implements State {\n    public String label() { return \"开始\"; }\n}\nclass Closed implements State {\n    public String label() { return \"结束\"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"状态：\" + new Closed().label());\n    }\n}",
        "answer": "sealed interface State permits Open, Closed {\n    String label();\n}\nrecord Open() implements State {\n    public String label() { return \"开始\"; }\n}\nfinal class Closed implements State {\n    public String label() { return \"结束\"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"状态：\" + new Closed().label());\n    }\n}",
        "target": "状态：结束\n",
        "requirements": [
          {
            "any": [
              "final"
            ],
            "message": "请保留并使用本课的 final 写法。"
          }
        ],
        "explanation": "sealed 的直接子类必须明确后续是否还允许继承。这道题要求到 Closed 为止，所以加 final；Open 是 record，已经自动是 final。",
        "hints": [
          "permits 已列出 Closed，错误在 Closed 自己的声明。",
          "题目要求它不能再有子类。",
          "在 class Closed 前加 final。"
        ],
        "stdin": ""
      },
      "lab": {
        "title": "保存一份可核对的成绩结果",
        "steps": [
          "保留示例快照。先只把 scores() 改成 return scores;，看外面改 received[0] 会怎样。恢复后再只删除构造器中的 scores = scores.clone();，观察改 original[0] 的影响。",
          "恢复两处复制，重新编译运行。再加入未列在 permits 中的顶层声明 record Extra() implements Result { public String describe() { return \"其他\"; } }，只编译，观察错误后删去。",
          "最后建一份同名、同分但另用新数组的快照，比较 equals 和 hashCode，检查相等判断用的是数组内容还是引用。"
        ],
        "verify": "去掉读取端复制会看到 1，去掉构造端复制会看到 0，两处都恢复才保留 80。无许可的实现不能编译；本例自定义相等与散列，内容相同的两个快照相等且散列一致。"
      },
      "takeaway": "record 简化数据声明，数组仍需防御性复制；sealed 限定直接结果种类。"
    }
  ]
},
{
  "number": 15,
  "title": "异常与资源管理",
  "stage": 2,
  "summary": "在输入不合要求或业务无法完成时给出清楚反馈，再让需要关闭的资源按规则收尾。",
  "sources": [
    {
      "title": "Java 17 语言规范：异常",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-11.html"
    },
    {
      "title": "Java 17 语言规范：try 与自动关闭资源",
      "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.20.3"
    },
    {
      "title": "dev.java：捕获、finally 与 suppressed 异常",
      "url": "https://dev.java/learn/exceptions/catching-handling/"
    }
  ],
  "lessons": [
    {
      "title": "try、catch、finally：失败时怎样接手",
      "objective": "能分别处理文字不是整数、数量为负和正常数量三种情况。",
      "subtitle": "分别接手格式错误和负数，并在本次检查结束时执行收尾。",
      "paragraphs": [
        "把可能失败的处理放进 try；出现异常后跳过剩余语句，交给首个匹配的 catch。",
        "先捕获具体异常，再捕获较宽类型；本例数字格式错误属于参数错误，顺序不能颠倒。",
        "finally 通常在离开 try 或 catch 时收尾，本例无论成功还是失败都打印“校验结束”。",
        "一个 catch 可用 | 接手多种异常，但不能把有父子关系的异常类型写在一起。"
      ],
      "teachingExample": "        } catch (NumberFormatException ex) {\n            System.out.println(\"请输入整数\");\n        } catch (IllegalArgumentException ex) {\n            System.out.println(ex.getMessage());\n        } finally {\n            System.out.println(\"校验结束\");",
      "tokens": [
        [
          "try { ... }",
          "把本次想尝试的处理放在大括号中，本例先把文字转成整数，再检查是否为负。"
        ],
        [
          "catch (NumberFormatException ex)",
          "接手整数文字格式错误，本例 abc 转整数时会走这里。"
        ],
        [
          "catch (IllegalArgumentException ex)",
          "接手参数不符合要求的情况，本例数量为负时会走这里；它也包含数字格式错误，所以放在后面。"
        ],
        [
          "ex.getMessage()",
          "读取异常带着的说明文字，本例负数对应数量不能为负。"
        ],
        [
          "finally",
          "本次处理离开时执行收尾；在本例三次调用中，每次都打印校验结束。"
        ],
        [
          "NumberFormatException | ArithmeticException",
          "多类型捕获的例子：一个 catch 同时处理数字格式错误或整数算术错误；两者彼此没有父子关系。"
        ]
      ],
      "terms": [
        [
          "异常",
          "就是处理不能正常继续时发出的信号，例如 abc 无法转换成整数。"
        ],
        [
          "捕获",
          "就是用 catch 接手指定异常，并写出后续处理，例如显示请输入整数。"
        ],
        [
          "捕获顺序",
          "就是多个 catch 从上往下匹配的顺序，本例先数字格式异常，再较宽的参数异常。"
        ],
        [
          "finally",
          "通常在离开 try 或 catch 时执行，return 或抛异常时也会执行；JVM 终止时不保证执行。避免在 finally 中 return 或抛新异常，以免覆盖原来的结果或异常。"
        ],
        [
          "多类型捕获",
          "就是一个 catch 用 | 列出几个互不包含的异常类型，例如格式错误和整数除零。"
        ],
        [
          "异常消息",
          "就是异常附带的说明文字，例如 getMessage() 读到数量不能为负。"
        ]
      ],
      "example": "public class Main {\n    static void read(String text) {\n        try {\n            int count = Integer.parseInt(text);\n            if (count < 0) throw new IllegalArgumentException(\"数量不能为负\");\n            System.out.println(\"数量：\" + count);\n        } catch (NumberFormatException ex) {\n            System.out.println(\"请输入整数\");\n        } catch (IllegalArgumentException ex) {\n            System.out.println(ex.getMessage());\n        } finally {\n            System.out.println(\"校验结束\");\n        }\n    }\n    public static void main(String[] args) {\n        read(\"abc\");\n        read(\"-1\");\n        read(\"2\");\n    }\n}",
      "expectedOutput": "请输入整数\n校验结束\n数量不能为负\n校验结束\n数量：2\n校验结束\n",
      "exampleNote": "abc 进入第一个 catch，-1 进入第二个 catch，2 正常打印数量。每次 read 离开前都执行 finally，因此每种情况后面都有一行校验结束。",
      "quiz": {
        "question": "为什么数字格式异常的 catch 必须放在参数异常前面？",
        "choices": [
          "catch 必须按名字长度排序",
          "finally 要求这样排列",
          "数字格式异常属于参数异常，先写较宽的会挡住后面的具体处理"
        ],
        "answer": 2,
        "explanation": "Java 按顺序匹配 catch。IllegalArgumentException 已能接住 NumberFormatException，再把后者写在后面就无法到达，编译器会拒绝。"
      },
      "practice": {
        "title": "让同一处反馈接手两类错误",
        "description": "程序能遇到格式错误，也能遇到整数除零；初始 catch 只接手第一类。保留一个 catch，补全它可以接手的类型。",
        "starter": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int number = Integer.parseInt(\"0\");\n            System.out.println(10 / number);\n        } catch (NumberFormatException ex) {\n            System.out.println(\"数字无效或不能除零\");\n        } finally {\n            System.out.println(\"本次结束\");\n        }\n    }\n}",
        "answer": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int number = Integer.parseInt(\"0\");\n            System.out.println(10 / number);\n        } catch (NumberFormatException | ArithmeticException ex) {\n            System.out.println(\"数字无效或不能除零\");\n        } finally {\n            System.out.println(\"本次结束\");\n        }\n    }\n}",
        "target": "数字无效或不能除零\n本次结束\n",
        "requirements": [
          {
            "any": [
              "catch"
            ],
            "message": "请保留并使用本课的 catch 写法。"
          }
        ],
        "explanation": "字符串 0 能转成整数，但 10 除以 0 会发出 ArithmeticException。用竖线把这类异常加入同一 catch，仍共用一段反馈，finally 再做收尾。",
        "hints": [
          "本次文字 0 能否成功转成整数？",
          "真正失败的是 10 / number，属于 ArithmeticException。",
          "在 catch 类型中用 | 同时列出 NumberFormatException 和 ArithmeticException。"
        ],
        "stdin": ""
      },
      "check": {
        "title": "先捕获具体的异常",
        "description": "把参数异常放在前面后，后面的数字格式异常就接不到了。只交换两段 catch 的位置，保留各自的提示。",
        "starter": "public class Main {\n    public static void main(String[] args) {\n        try {\n            Integer.parseInt(\"abc\");\n        } catch (IllegalArgumentException ex) {\n            System.out.println(\"参数不合要求\");\n        } catch (NumberFormatException ex) {\n            System.out.println(\"请先填写整数\");\n        } finally {\n            System.out.println(\"检查完毕\");\n        }\n    }\n}",
        "answer": "public class Main {\n    public static void main(String[] args) {\n        try {\n            Integer.parseInt(\"abc\");\n        } catch (NumberFormatException ex) {\n            System.out.println(\"请先填写整数\");\n        } catch (IllegalArgumentException ex) {\n            System.out.println(\"参数不合要求\");\n        } finally {\n            System.out.println(\"检查完毕\");\n        }\n    }\n}",
        "target": "请先填写整数\n检查完毕\n",
        "requirements": [
          {
            "any": [
              "catch"
            ],
            "message": "请保留并使用本课的 catch 写法。"
          }
        ],
        "explanation": "具体的 NumberFormatException 先接手格式问题，再让 IllegalArgumentException 接手其他参数问题。finally 在这次处理结束时打印检查完毕。",
        "hints": [
          "比较两个异常之间的继承关系。",
          "数字格式异常是参数异常的一种，应先写更具体的一种。",
          "把 NumberFormatException 那一整段 catch 移到 IllegalArgumentException 前面。"
        ],
        "stdin": ""
      },
      "lab": {
        "title": "用三个输入核对三条路线",
        "steps": [
          "保留 read 方法，依次传入 abc、-1 和 2 三段固定文字。",
          "给两种异常各写清楚反馈，并把共同的校验结束放进 finally。",
          "把 2 改成 0 再运行，确认零在当前规则中仍是合法数量。"
        ],
        "verify": "原三次调用的反馈分别是请输入整数、数量不能为负、数量：2，每次后面都出现一次校验结束。"
      },
      "takeaway": "先接具体异常，再接较宽异常；把每次都需要的收尾集中写在 finally。"
    },
    {
      "title": "throw 与 throws：把不合要求的情况说清楚",
      "objective": "能区分借阅参数错误、库存不足和借阅成功，并给出各自反馈。",
      "subtitle": "区分借阅参数错误与库存不足，把对应的失败原因交给调用者。",
      "paragraphs": [
        "throw 当场发出异常；throws 写在方法声明中，只说明可能交出的异常，不会自动触发失败。",
        "本例库存异常继承 Exception，属于检查异常；调用者必须捕获，或继续用 throws 声明。",
        "参数异常继承 RuntimeException，编译器不强制捕获；仍应检查并清楚反馈非法输入。",
        "先拒绝零、负数量及负库存，再检查库存够不够；只有全部通过才输出借阅成功。"
      ],
      "teachingExample": "    static void borrow(int count, int stock) throws StockException {\n        if (count <= 0) throw new BorrowRequestException(\"数量必须大于0\");\n        if (stock < 0) throw new BorrowRequestException(\"库存不能为负\");\n        if (count > stock) throw new StockException(\"库存只有\" + stock + \"本\");\n        System.out.println(\"借阅成功：\" + count + \"本\");\n    }",
      "tokens": [
        [
          "class StockException extends Exception",
          "定义本例的检查异常，表示借阅请求形式正确、但库存不足以完成。"
        ],
        [
          "class BorrowRequestException extends RuntimeException",
          "定义本例的非检查异常，表示数量或库存参数不符合方法要求。"
        ],
        [
          "super(message)",
          "调用异常父类的构造器保存说明，之后可用 getMessage() 读取。"
        ],
        [
          "throws StockException",
          "声明 borrow 可能把库存异常交给调用者，由调用者捕获或继续声明。"
        ],
        [
          "throw new BorrowRequestException(...)",
          "当场创建并发出参数错误；这一条之后不会继续执行本次 borrow 的成功输出。"
        ],
        [
          "count > stock",
          "参数本身合格后，再检查库存是否能满足本次借阅数量。"
        ]
      ],
      "terms": [
        [
          "throw",
          "就是当场发出一个异常，例如数量不大于零时发出 BorrowRequestException。"
        ],
        [
          "throws",
          "就是在方法声明里说明可能交出的异常，例如 borrow 的 throws StockException。"
        ],
        [
          "检查异常",
          "编译器要求捕获或继续声明的异常。本例 StockException 直接继承 Exception；RuntimeException 及其子类、Error 及其子类属于非检查异常。"
        ],
        [
          "非检查异常",
          "就是编译器不强制声明或捕获的异常，例如继承 RuntimeException 的 BorrowRequestException。"
        ],
        [
          "自定义异常",
          "就是自己声明的异常类，例如用 StockException 表示本例的库存不足。"
        ],
        [
          "参数边界",
          "就是方法允许接收的数值或内容范围，例如 count 必须大于 0、stock 不能小于 0。"
        ]
      ],
      "example": "class StockException extends Exception {\n    StockException(String message) { super(message); }\n}\nclass BorrowRequestException extends RuntimeException {\n    BorrowRequestException(String message) { super(message); }\n}\npublic class Main {\n    static void borrow(int count, int stock) throws StockException {\n        if (count <= 0) throw new BorrowRequestException(\"数量必须大于0\");\n        if (stock < 0) throw new BorrowRequestException(\"库存不能为负\");\n        if (count > stock) throw new StockException(\"库存只有\" + stock + \"本\");\n        System.out.println(\"借阅成功：\" + count + \"本\");\n    }\n    public static void main(String[] args) {\n        for (int count : new int[] {0, 3, 1}) {\n            try {\n                borrow(count, 2);\n            } catch (BorrowRequestException ex) {\n                System.out.println(\"参数错误：\" + ex.getMessage());\n            } catch (StockException ex) {\n                System.out.println(\"借阅失败：\" + ex.getMessage());\n            }\n        }\n    }\n}",
      "expectedOutput": "参数错误：数量必须大于0\n借阅失败：库存只有2本\n借阅成功：1本\n",
      "exampleNote": "数量 0 在参数检查时失败；数量 3 超过库存 2，交出库存异常；数量 1 合格且库存足够，才走到成功输出。两个 catch 读取各异常携带的消息。",
      "quiz": {
        "question": "方法写上 throws StockException，就一定会发出库存异常吗？",
        "choices": [
          "不会，它只声明可能发生；是否发生取决于实际执行到的 throw",
          "会，每次进入方法都会自动发出",
          "会，但只有 main 看不到"
        ],
        "answer": 0,
        "explanation": "throws 提前说明可能交出的检查异常；本例只有 count > stock 时才执行对应 throw，数量 1 则正常成功。"
      },
      "practice": {
        "title": "声明可能交出的检查异常",
        "description": "find 已经会发出自定义检查异常，调用处也准备了 catch，但方法声明漏写了可能交出的类型。补全声明，让完整代码能编译运行。",
        "starter": "class MissingBookException extends Exception {\n    MissingBookException(String message) { super(message); }\n}\npublic class Main {\n    static String find(String title) {\n        if (!\"Java\".equals(title)) throw new MissingBookException(\"未找到：\" + title);\n        return \"找到：\" + title;\n    }\n    public static void main(String[] args) {\n        try {\n            System.out.println(find(\"算法\"));\n        } catch (MissingBookException ex) {\n            System.out.println(ex.getMessage());\n        }\n    }\n}",
        "answer": "class MissingBookException extends Exception {\n    MissingBookException(String message) { super(message); }\n}\npublic class Main {\n    static String find(String title) throws MissingBookException {\n        if (!\"Java\".equals(title)) throw new MissingBookException(\"未找到：\" + title);\n        return \"找到：\" + title;\n    }\n    public static void main(String[] args) {\n        try {\n            System.out.println(find(\"算法\"));\n        } catch (MissingBookException ex) {\n            System.out.println(ex.getMessage());\n        }\n    }\n}",
        "target": "未找到：算法\n",
        "requirements": [
          {
            "any": [
              "throws"
            ],
            "message": "请保留并使用本课的 throws 写法。"
          }
        ],
        "explanation": "MissingBookException 继承 Exception，是本例的检查异常。find 没有在内部接手它，就应使用 throws 提前说明，由 main 的 catch 接手。",
        "hints": [
          "find 里面已经有 throw，Main 里面也已经有 catch。",
          "需要补的是 find 声明中可能交出的类型。",
          "在参数括号后加 throws MissingBookException。"
        ],
        "stdin": ""
      },
      "check": {
        "title": "拒绝超出成绩范围的数字",
        "description": "分数应在 0 到 100 之间，但初始条件让 101 通过了。修正边界条件，仍由自定义异常给出反馈。",
        "starter": "class InvalidScoreException extends RuntimeException {\n    InvalidScoreException(String message) { super(message); }\n}\npublic class Main {\n    static int validate(int score) {\n        if (score < 0 && score > 100) {\n            throw new InvalidScoreException(\"分数应在0到100之间\");\n        }\n        return score;\n    }\n    public static void main(String[] args) {\n        try {\n            System.out.println(validate(101));\n        } catch (InvalidScoreException ex) {\n            System.out.println(ex.getMessage());\n        }\n    }\n}",
        "answer": "class InvalidScoreException extends RuntimeException {\n    InvalidScoreException(String message) { super(message); }\n}\npublic class Main {\n    static int validate(int score) {\n        if (score < 0 || score > 100) {\n            throw new InvalidScoreException(\"分数应在0到100之间\");\n        }\n        return score;\n    }\n    public static void main(String[] args) {\n        try {\n            System.out.println(validate(101));\n        } catch (InvalidScoreException ex) {\n            System.out.println(ex.getMessage());\n        }\n    }\n}",
        "target": "分数应在0到100之间\n",
        "requirements": [
          {
            "any": [
              "throw"
            ],
            "message": "请保留并使用本课的 throw 写法。"
          }
        ],
        "explanation": "一个数不可能同时小于 0 又大于 100。只要触犯任意一边就不合格，因此使用 ||，再发出已经定义的分数异常。",
        "hints": [
          "101 是否小于 0？它是否大于 100？",
          "要求任意一项违规就拒绝，不是两项同时违规。",
          "把 && 改成 ||，保留异常和反馈文字。"
        ],
        "stdin": ""
      },
      "lab": {
        "title": "给借阅数量写清楚边界",
        "steps": [
          "让 borrow 接收数量和库存，先拒绝零、负数量以及负库存。",
          "用一个自定义检查异常表示库存不足，调用者用 catch 显示说明。",
          "让库存保持 2，把循环中的测试数量改成 {0, 3, 2}，依次验证数量不合法、超过库存、刚好等于库存。另用 borrow(1, -1) 验证库存也要检查。"
        ],
        "verify": "非法数量进入参数错误反馈，库存不足进入借阅失败反馈，刚好等于库存时输出成功；失败时不出现成功输出。"
      },
      "takeaway": "throw 是当场发出，throws 是提前声明；先检查参数边界，再处理业务能否完成。"
    },
    {
      "title": "自动关闭资源：保留主要异常，也看得到收尾失败",
      "objective": "能预测两个资源的关闭顺序，并分清业务失败和关闭失败。",
      "subtitle": "让两个资源自动逆序关闭，同时保留业务和关闭时的失败信息。",
      "paragraphs": [
        "把可关闭的资源放进 try 小括号，离开时 Java 会自动调用 close，本例先开甲再开乙。",
        "已成功准备的资源按相反顺序关闭；乙先关、甲后关，乙关闭失败也会继续尝试关闭甲。",
        "业务先失败时，它的异常作为主要异常；关闭失败会附在上面，不覆盖业务原因。",
        "用 getSuppressed() 取出附带异常，才能同时看到业务失败与收尾失败的消息。"
      ],
      "teachingExample": "        try (DemoResource first = new DemoResource(\"甲\", true);\n             DemoResource second = new DemoResource(\"乙\", true)) {\n            System.out.println(\"处理借阅\");\n            throw new IllegalArgumentException(\"数量超限\");",
      "tokens": [
        [
          "implements AutoCloseable",
          "遵守可自动关闭的约定，由类实际写出 public close。"
        ],
        [
          "try (DemoResource first = ...; DemoResource second = ...)",
          "按小括号里从左到右的顺序准备资源；本例先甲后乙，省略号表示完整示例中的创建语句。"
        ],
        [
          "close()",
          "资源的关闭操作；本例先打印关闭信息，再根据 fail 是否为 true 决定发出关闭错误。"
        ],
        [
          "throw new IllegalArgumentException(\"数量超限\")",
          "本次业务先失败，这个异常成为之后交给 catch 的主要异常。"
        ],
        [
          "ex.getSuppressed()",
          "取出自动关闭时附带记录的异常，本例先得到乙的关闭失败，再得到甲的关闭失败。"
        ],
        [
          "closed.getMessage()",
          "读取当前这一个附带异常的说明，避免误把主要异常的消息重复打印。"
        ]
      ],
      "terms": [
        [
          "资源",
          "就是用后需要明确收尾的对象，本例 DemoResource 通过 close 打印关闭信息。"
        ],
        [
          "AutoCloseable",
          "就是要求对象提供 close 关闭操作的接口，本例的假资源实现它。"
        ],
        [
          "try-with-resources",
          "在 try 小括号中列出资源，Java 自动逆序关闭已成功准备且非 null 的资源。后续资源准备失败时，之前准备好的也会关闭。"
        ],
        [
          "逆序关闭",
          "就是最后准备的先关，本例先打开甲再打开乙，关闭时先乙后甲。"
        ],
        [
          "主要异常",
          "这次处理最终向外传递的异常。业务已失败时保留该异常；业务未失败但关闭出错时，第一个关闭异常成为主要异常，后续关闭异常附在它上面。"
        ],
        [
          "suppressed 异常",
          "就是附在主要异常上的其他失败信息，本例附带两次关闭失败，可用 getSuppressed 取出。"
        ]
      ],
      "example": "class DemoResource implements AutoCloseable {\n    private final String name;\n    private final boolean fail;\n    DemoResource(String name, boolean fail) {\n        this.name = name;\n        this.fail = fail;\n        System.out.println(\"打开：\" + name);\n    }\n    @Override public void close() {\n        System.out.println(\"关闭：\" + name);\n        if (fail) throw new IllegalStateException(\"关闭失败：\" + name);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (DemoResource first = new DemoResource(\"甲\", true);\n             DemoResource second = new DemoResource(\"乙\", true)) {\n            System.out.println(\"处理借阅\");\n            throw new IllegalArgumentException(\"数量超限\");\n        } catch (Exception ex) {\n            System.out.println(\"主要：\" + ex.getMessage());\n            for (Throwable closed : ex.getSuppressed()) {\n                System.out.println(\"附带：\" + closed.getMessage());\n            }\n        }\n    }\n}",
      "expectedOutput": "打开：甲\n打开：乙\n处理借阅\n关闭：乙\n关闭：甲\n主要：数量超限\n附带：关闭失败：乙\n附带：关闭失败：甲\n",
      "exampleNote": "前两行来自按顺序创建资源，第三行业务处理后立即失败。Java 随后逆序尝试关闭乙、甲；两次关闭虽都失败，catch 仍收到先前的数量超限，并能依次读取乙、甲两条附带消息。",
      "quiz": {
        "question": "业务已经失败，乙的 close 又失败，甲还会被尝试关闭吗？",
        "choices": [
          "不会，乙一失败就跳过所有其他关闭",
          "会，仍尝试关闭甲，关闭失败作为附带信息保留",
          "会，但业务异常一定会被关闭异常覆盖"
        ],
        "answer": 1,
        "explanation": "自动资源管理仍尝试关闭其他已准备好的资源。业务先失败时保留业务异常，关闭异常记录在它的 suppressed 信息中。"
      },
      "practice": {
        "title": "让凭证在处理后自动关闭",
        "description": "初始代码只创建凭证，没有使用自动资源管理，因此少了一行关闭信息。把创建方式改成 try-with-resources，保留处理内容。",
        "starter": "class Ticket implements AutoCloseable {\n    @Override public void close() { System.out.println(\"关闭凭证\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Ticket ticket = new Ticket(); {\n            System.out.println(\"记录完成\");\n        }\n    }\n}",
        "answer": "class Ticket implements AutoCloseable {\n    @Override public void close() { System.out.println(\"关闭凭证\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (Ticket ticket = new Ticket()) {\n            System.out.println(\"记录完成\");\n        }\n    }\n}",
        "target": "记录完成\n关闭凭证\n",
        "requirements": [
          {
            "any": [
              "try"
            ],
            "message": "请保留并使用本课的 try 写法。"
          }
        ],
        "explanation": "把 Ticket 放进 try 小括号后，代码块完成时 Java 会调用它的 close。处理内容先输出，关闭凭证后输出。",
        "hints": [
          "完整代码已经有 close，但仅创建对象不会自动调用它。",
          "需要把 Ticket 声明放进 try 的小括号。",
          "使用 try (Ticket ticket = new Ticket()) 包住原来的记录完成输出。"
        ],
        "stdin": ""
      },
      "check": {
        "title": "打印附带异常自己的消息",
        "description": "处理和关闭都失败了，输出却重复了两次处理异常的消息。保留自动关闭流程，检查遍历附带异常时读的是哪个对象。",
        "starter": "class BrokenResource implements AutoCloseable {\n    @Override public void close() { throw new IllegalStateException(\"关闭错误\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (BrokenResource resource = new BrokenResource()) {\n            throw new IllegalArgumentException(\"业务错误\");\n        } catch (Exception ex) {\n            System.out.println(\"主要：\" + ex.getMessage());\n            for (Throwable suppressed : ex.getSuppressed()) {\n                System.out.println(\"附带：\" + ex.getMessage());\n            }\n        }\n    }\n}",
        "answer": "class BrokenResource implements AutoCloseable {\n    @Override public void close() { throw new IllegalStateException(\"关闭错误\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (BrokenResource resource = new BrokenResource()) {\n            throw new IllegalArgumentException(\"业务错误\");\n        } catch (Exception ex) {\n            System.out.println(\"主要：\" + ex.getMessage());\n            for (Throwable suppressed : ex.getSuppressed()) {\n                System.out.println(\"附带：\" + suppressed.getMessage());\n            }\n        }\n    }\n}",
        "target": "主要：业务错误\n附带：关闭错误\n",
        "requirements": [
          {
            "any": [
              "getSuppressed"
            ],
            "message": "请保留并使用本课的 getSuppressed 写法。"
          }
        ],
        "explanation": "ex 是主要异常，循环变量 suppressed 才是当前的关闭异常。第二行应读取 suppressed 的消息，才能看到真正的关闭错误。",
        "hints": [
          "比较主要一行与附带一行为什么内容相同。",
          "循环每次取出的异常保存在 suppressed 中。",
          "把循环里的 ex.getMessage() 改成 suppressed.getMessage()。"
        ],
        "stdin": ""
      },
      "lab": {
        "title": "第二阶段项目：可核验的图书借阅",
        "solution": "public class Main {\n    public static void main(String[] args) {\n        try (LoanLog log = new LoanLog()) {\n            Student student = new Student(\"小禾\");\n            Book first = new Book(\"Java 入门\");\n            Book second = new Book(\"数据结构\");\n            first.borrow(student);\n            try {\n                first.borrow(student);\n            } catch (LoanException e) {\n                // 只处理这一次预期的失败，下面的归还和再借仍要执行。\n                System.out.println(\"借阅失败：\" + e.getMessage());\n            }\n            first.giveBack();\n            first.borrow(student);\n            System.out.println(second.title() + \"：\" + second.state());\n        } catch (IllegalArgumentException | LoanException e) {\n            System.out.println(\"流程中止：\" + e.getMessage());\n        }\n    }\n}\n\nclass Student {\n    private final String name;\n    Student(String name) {\n        if (name == null || name.isBlank()) throw new IllegalArgumentException(\"缺少姓名\");\n        this.name = name.strip();\n    }\n    String name() { return name; }\n}\nabstract class Item {\n    private final String title;\n    Item(String title) {\n        if (title == null || title.isBlank()) throw new IllegalArgumentException(\"缺少书名\");\n        this.title = title.strip();\n    }\n    String title() { return title; }\n}\nenum State { 可借, 已借出 }\ninterface Lendable {\n    void borrow(Student student) throws LoanException;\n    void giveBack() throws LoanException;\n}\nclass LoanException extends Exception {\n    LoanException(String message) { super(message); }\n}\nclass Book extends Item implements Lendable {\n    private State state = State.可借;\n    Book(String title) { super(title); }\n    State state() { return state; }\n    @Override public void borrow(Student student) throws LoanException {\n        if (student == null) throw new IllegalArgumentException(\"缺少学生\");\n        if (state == State.已借出) throw new LoanException(title() + \"已借出\");\n        state = State.已借出;\n        System.out.println(student.name() + \"借到\" + title());\n    }\n    @Override public void giveBack() throws LoanException {\n        if (state == State.可借) throw new LoanException(\"尚未借出\");\n        state = State.可借;\n        System.out.println(\"归还\" + title());\n    }\n}\nclass LoanLog implements AutoCloseable {\n    @Override public void close() { System.out.println(\"关闭记录\"); }\n}",
        "explain": "主程序放在一个 Main.java 中。State 的两个中文名字也是合法标识符。内层 catch 只处理重复借阅；外层 catch 的 | 表示任选一种异常类型都进入同一处理段。用空白书名再试时，构造器退出，后面的借阅都不执行，仍先显示“关闭记录”。这里用一个对象表示一本具体的书，未实现账户、存盘或多人并发。",
        "steps": [
          "建立带私有姓名的 Student、带私有书名的抽象 Item，以及继承 Item 的 Book；用枚举保存可借和已借出状态，只由借还方法改变。",
          "定义借还接口让 Book 实现；空姓名或书名要拒绝，重复借阅用自定义检查异常反馈，首次借阅、归还、再借分别改变状态。",
          "在 Main 中用 try (资源声明) 包住流程。建立学生和两本书，在第一本上借、重复借、还、再借，最后看第二本的状态。只用内层 try/catch 处理预期的重复借阅，让后面的还书仍能执行。再把姓名或书名设为空白测试提前退出。"
        ],
        "verify": "首次借阅成功，重复借阅只报失败，归还后可重借，第二本仍可借。空白姓名或书名触发外层异常处理。只要记录对象已创建，离开资源块时就先关闭，之后才轮到外层 catch 输出失败原因。"
      },
      "takeaway": "资源按逆序自动关闭；业务先失败时保留业务异常，关闭失败通过 suppressed 一并查看。"
    }
  ]
}
];

