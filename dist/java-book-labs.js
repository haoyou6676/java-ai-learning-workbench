export const bookLabs = {
  "J08-3": {
    "title": "给算法留下每轮的证据",
    "task": "先预测每次插入后的数组，再在排序结果里找 6。比较 mid 对应的是值还是位置。",
    "source": "import java.util.Arrays;\n\npublic class Main {\n    static void sort(int[] a) {\n        for (int i = 1; i < a.length; i++) {\n            int key = a[i], j = i;\n            while (j > 0 && a[j - 1] > key) {\n                a[j] = a[j - 1];\n                j--;\n            }\n            a[j] = key;\n            System.out.println(Arrays.toString(a));\n        }\n    }\n\n    static int find(int[] a, int value) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] == value) return mid;\n            if (a[mid] < value) lo = mid + 1;\n            else hi = mid;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {9, 2, 6, 3};\n        sort(a);\n        System.out.println(find(a, 6));\n    }\n}",
    "expected": "[2, 9, 6, 3]\n[2, 6, 9, 3]\n[2, 3, 6, 9]\n2",
    "change": "把待查值改为 5，在纸上写出每个候选区间。",
    "check": "依次是 [0,4)、[0,2)、[2,2)，区间为空返回 -1。"
  },
  "J17-1": {
    "title": "在节点之间接回原后继",
    "task": "画出三个节点，再跟踪删除的究竟是哪个节点。",
    "source": "public class Main {\n    static class Node {\n        int value;\n        Node next;\n        Node(int value, Node next) {\n            this.value = value;\n            this.next = next;\n        }\n    }\n\n    static void insertAfter(Node p, int value) {\n        p.next = new Node(value, p.next);\n    }\n\n    static void removeAfter(Node p) {\n        if (p.next != null) p.next = p.next.next;\n    }\n\n    public static void main(String[] args) {\n        Node head = new Node(4, new Node(9, null));\n        insertAfter(head, 7);\n        removeAfter(head.next);\n        for (Node p = head; p != null; p = p.next)\n            System.out.println(p.value);\n    }\n}",
    "expected": "4\n7",
    "change": "把 removeAfter(head.next) 改成 removeAfter(head)，再分别尝试删除首节点、在尾节点后插入。",
    "check": "改动后留下 4、9。移去首节点需更新 head；尾部插入时新节点的后继为 null。"
  },
  "J17-2": {
    "title": "用自己的链式栈检查嵌套顺序",
    "task": "看见左括号就存入栈顶，遇到右括号只与最近的左括号配对。",
    "source": "public class Main {\n    record Node(char value, Node next) {}\n\n    static boolean balanced(String text) {\n        Node top = null;\n        for (int i = 0; i < text.length(); i++) {\n            char c = text.charAt(i);\n            if (c == '(' || c == '[') {\n                top = new Node(c, top);\n            } else if (c == ')' || c == ']') {\n                if (top == null) return false;\n                char wanted = c == ')' ? '(' : '[';\n                if (top.value() != wanted) return false;\n                top = top.next();\n            }\n        }\n        return top == null;\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"([])\", \"([)]\", \"[\"})\n            System.out.println(balanced(s));\n    }\n}",
    "expected": "true\nfalse\nfalse",
    "change": "预测并试验空串、单独的右括号、两组相邻括号 ()[]。",
    "check": "依次为 true、false、true。空栈在扫描结束时表示完成配对，在准备弹出时则表示缺少左括号。"
  },
  "J17-3": {
    "title": "用同一棵树推两种访问顺序",
    "task": "根的输出语句放在哪里，决定它相对两个子树出现在哪里。",
    "source": "public class Main {\n    record Tree(int key, Tree left, Tree right) {}\n\n    static String visit(Tree t) {\n        if (t == null) return \"\";\n        return visit(t.left()) + t.key() + \" \" + visit(t.right());\n    }\n\n    public static void main(String[] args) {\n        Tree tree = new Tree(6, new Tree(8, null, null),\n                               new Tree(2, null, null));\n        System.out.println(visit(tree).trim());\n    }\n}",
    "expected": "8 6 2",
    "change": "把根键和紧跟它的空格作为一组，移到两个递归结果前面，再检查节点间是否仍隔一个空格。",
    "check": "先序为 6 8 2。原程序中序也没有升序，因为给出的结构没有遵守搜索树大小规则。"
  },
  "J19-3": {
    "title": "写一个能报告错误位置的小解析器",
    "task": "输入没有空格，合法表达式是单个数字或 (表达式+表达式)。用 pos 记录下一次该读哪里。",
    "source": "public class Main {\n    static class Parser {\n        final String text;\n        int pos;\n        Parser(String text) { this.text = text; }\n\n        void need(char c) {\n            if (pos == text.length() || text.charAt(pos) != c)\n                throw new IllegalArgumentException(\"位置 \" + pos + \" 应为 \" + c);\n            pos++;\n        }\n\n        int expression() {\n            if (pos < text.length()) {\n                char c = text.charAt(pos);\n                if (c >= '0' && c <= '9') {\n                    pos++;\n                    return c - '0';\n                }\n            }\n            need('(');\n            int left = expression();\n            need('+');\n            int right = expression();\n            need(')');\n            return left + right;\n        }\n\n        int whole() {\n            int result = expression();\n            if (pos != text.length())\n                throw new IllegalArgumentException(\"多余字符位于 \" + pos);\n            return result;\n        }\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"(2+(4+1))\", \"(3+2)x\"}) {\n            try { System.out.println(new Parser(s).whole()); }\n            catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n        }\n    }\n}",
    "expected": "7\n多余字符位于 5",
    "change": "输入 (3+(2+1) 缺少最后一层右括号，先预测哪个调用报错。",
    "check": "内层已经成功，外层检查右括号时报位置 8；这个位置正是输入末尾。"
  },
  "J20-3": {
    "title": "让 XML 解析器跟踪父节点",
    "task": "改变缩进不应改变计数。跟着起始、结束事件维护当前路径。",
    "source": "import java.io.StringReader;\nimport java.util.ArrayDeque;\nimport javax.xml.stream.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        String xml = \"<group><task/><sample><task/></sample><task/></group>\";\n        XMLInputFactory factory = XMLInputFactory.newFactory();\n        factory.setProperty(XMLInputFactory.SUPPORT_DTD, false);\n        factory.setProperty(XMLInputFactory.IS_SUPPORTING_EXTERNAL_ENTITIES, false);\n        XMLStreamReader reader = factory.createXMLStreamReader(new StringReader(xml));\n        ArrayDeque<String> path = new ArrayDeque<>();\n        int count = 0;\n        try {\n            while (reader.hasNext()) {\n                int event = reader.next();\n                if (event == XMLStreamConstants.START_ELEMENT) {\n                    String name = reader.getLocalName();\n                    if (\"task\".equals(name) && \"group\".equals(path.peek())) count++;\n                    path.push(name);\n                } else if (event == XMLStreamConstants.END_ELEMENT) {\n                    path.pop();\n                }\n            }\n        } finally { reader.close(); }\n        System.out.println(count);\n    }\n}",
    "expected": "2",
    "change": "把 sample 内的 task 移到 sample 结束标签之后，再在各标签之间加换行。",
    "check": "移动父子位置后是 3；只改换行则不改变结果。"
  },
  "J23-1": {
    "title": "拆分再合并两个非空区间",
    "task": "用 Future 取得两段独立结果，和串行答案比较。",
    "source": "import java.util.concurrent.*;\n\npublic class Main {\n    static int maximum(int[] a, int lo, int hi) {\n        int best = a[lo];\n        for (int i = lo + 1; i < hi; i++) best = Math.max(best, a[i]);\n        return best;\n    }\n    public static void main(String[] args) throws Exception {\n        int[] a = {-14, -2, -9, -4, -3};\n        var pool = Executors.newFixedThreadPool(2);\n        try {\n            var left = pool.submit(() -> maximum(a, 0, 2));\n            var right = pool.submit(() -> maximum(a, 2, a.length));\n            System.out.println(Math.max(left.get(), right.get()));\n        } finally { pool.shutdown(); }\n    }\n}",
    "expected": "-2",
    "change": "把分割位置由 2 改为 3，两处边界分别如何改？",
    "check": "左段终点和右段起点都写 3，答案相同。必须让两段都非空。"
  },
  "J23-2": {
    "title": "让生产者和消费者分别前进",
    "task": "容量只有一格。先启动消费者，生产者最后发送结束标记。",
    "source": "import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        var queue = new ArrayBlockingQueue<Integer>(1);\n        var worker = new Thread(() -> {\n            try {\n                int total = 0;\n                while (true) {\n                    int value = queue.take();\n                    if (value == -1) break;\n                    total += value;\n                }\n                System.out.println(total);\n            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        });\n        worker.start();\n        for (int value : new int[]{4, 6, -1}) queue.put(value);\n        worker.join();\n    }\n}",
    "expected": "10",
    "change": "只发送结束标记，消费者能否正常结束？",
    "check": "输出 0。若 -1 本身也属于合法业务数据，就需要另设消息类型来区分停止指令。"
  },
  "J24-1": {
    "title": "在本机验证两条会话独立",
    "task": "甲先连接并保持不写。乙发一行然后读取回声，随后甲关闭。两个连接只能各自读写自己的流。",
    "source": "import java.io.*;\nimport java.net.*;\nimport java.util.concurrent.*;\nimport static java.nio.charset.StandardCharsets.UTF_8;\n\npublic class Main {\n    static void serve(Socket s) {\n        try (s; var in = new BufferedReader(new InputStreamReader(s.getInputStream(), UTF_8));\n             var out = new PrintWriter(s.getOutputStream(), true, UTF_8)) {\n            String line;\n            while ((line = in.readLine()) != null) out.println(line);\n        } catch (IOException e) { throw new UncheckedIOException(e); }\n    }\n    public static void main(String[] args) throws Exception {\n        var host = InetAddress.getLoopbackAddress();\n        var pool = Executors.newFixedThreadPool(2);\n        try (var listener = new ServerSocket(0, 2, host);\n             var a = new Socket(); var b = new Socket()) {\n            listener.setSoTimeout(3000);\n            var target = new InetSocketAddress(host, listener.getLocalPort());\n            a.connect(target, 3000);\n            b.connect(target, 3000);\n            try (Socket first = listener.accept(); Socket second = listener.accept()) {\n                first.setSoTimeout(3000);\n                second.setSoTimeout(3000);\n                b.setSoTimeout(3000);\n                var fa = pool.submit(() -> serve(first));\n                var fb = pool.submit(() -> serve(second));\n                new PrintWriter(b.getOutputStream(), true, UTF_8).println(\"B\");\n                var input = new BufferedReader(new InputStreamReader(b.getInputStream(), UTF_8));\n                System.out.println(input.readLine());\n                a.shutdownOutput();\n                b.shutdownOutput();\n                fa.get(4, TimeUnit.SECONDS);\n                fb.get(4, TimeUnit.SECONDS);\n            }\n        } finally { pool.shutdownNow(); }\n    }\n}",
    "expected": "B",
    "change": "把甲的 shutdownOutput 移到乙发送文字之前，观察乙的回声。",
    "check": "乙仍收到 B。每个工作线程持自己的连接，甲的 EOF 不会关闭乙的输出。"
  },
  "J25-8": {
    "title": "让同一个模型驱动按钮和标签",
    "task": "另存为 Main.java，用 JavaFX SDK 的 controls 模块运行。点击两次，观察标签；缩放窗口，观察布局容器。",
    "source": "import javafx.application.Application;\nimport javafx.beans.property.IntegerProperty;\nimport javafx.beans.property.SimpleIntegerProperty;\nimport javafx.scene.Scene;\nimport javafx.scene.control.*;\nimport javafx.scene.layout.VBox;\nimport javafx.stage.Stage;\n\npublic class Main extends Application {\n    static class Loans {\n        final IntegerProperty count = new SimpleIntegerProperty(0);\n        void borrow() { count.set(count.get() + 1); }\n    }\n    public void start(Stage stage) {\n        var loans = new Loans();\n        var label = new Label();\n        label.textProperty().bind(loans.count.asString(\"已借出 %d 件\"));\n        var button = new Button(\"借出一件\");\n        button.setOnAction(event -> loans.borrow());\n        stage.setScene(new Scene(new VBox(12, label, button), 260, 130));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}",
    "expected": "点击两次后标签显示“已借出 2 件”。",
    "change": "增加归还按钮，在模型里规定最低为 0；从零尝试归还，再借两件、归还一件。",
    "check": "标签先保持 0，再依次变成 1、2、1。两个处理器都改模型，同一个绑定负责更新标签。",
    "setup": "安装与 JDK 匹配的 JavaFX SDK。将 SDK 的 lib 目录设为 PATH_TO_FX，在 PowerShell 中运行 javac -encoding UTF-8 --module-path \"$env:PATH_TO_FX\" --add-modules javafx.controls Main.java，再运行 java --module-path \"$env:PATH_TO_FX\" --add-modules javafx.controls Main。"
  }
};
