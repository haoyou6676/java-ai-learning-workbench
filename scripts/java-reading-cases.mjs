// Independent expectations for the opening examples and the changed-condition exercises.
// Keep these checks human-readable: observe intermediate values as well as the final result.
export const readingCases = [
  {
    id: "J01",
    anchor: "System.out.println(\"姓名：林川\");",
    question: "用 print 或 println 依次写出甲、乙、丙。要让甲乙在第一行、丙在第二行，只换一次行，哪一个字后面要换行？",
    preview: { expect: "姓名：林川\n正在学习：Java\n",
      code: "System.out.println(\"姓名：林川\"); System.out.println(\"正在学习：Java\");" },
    change: { expect: "甲乙\n丙",
      code: "System.out.print(\"甲\"); System.out.println(\"乙\"); System.out.print(\"丙\");" },
    alternative: { expect: "姓名：林川正在学习：Java\n",
      code: "System.out.print(\"姓名：林川\"); System.out.println(\"正在学习：Java\");" }
  },
  {
    id: "J05",
    anchor: "int pages = 12;",
    question: "在方法里先写 int seats;，下一句就打印 seats，最后才写 seats = 0;。屏幕上会显示 0 吗？",
    preview: { expect: "12\npages\n",
      code: "int pages = 12; System.out.println(pages); System.out.println(\"pages\");" },
    change: { expect: "0",
      code: "int seats; seats = 0; System.out.print(seats);" },
    reject: [
      { expect: "might.not.have.been.initialized", code: "int seats; System.out.print(seats); seats = 0;" },
    ],
    alternative: { expect: "20\npages\n",
      code: "int pages = 20; System.out.println(pages); System.out.println(\"pages\");" }
  },
  {
    id: "J06",
    anchor: "String name = \"林川\";",
    question: "只移动空字符串 \"\" 的位置，怎样让 2 + \"\" + 3 从显示 23 变成显示 5？",
    preview: { expect: "你好，林川\n你好，name\n",
      code: "String name = \"林川\"; System.out.println(\"你好，\" + name); System.out.println(\"你好，name\");" },
    change: { expect: "23/5/23",
      code: "show(2 + \"\" + 3, 2 + 3 + \"\", \"\" + 2 + 3);" },
    alternative: { expect: "你好，小禾\n你好，name\n",
      code: "String name = \"小禾\"; System.out.println(\"你好，\" + name); System.out.println(\"你好，name\");" }
  },
  {
    id: "J07",
    anchor: "int count = 2;",
    question: "两个整数 a 和 b 的初值分别是 4 和 9。执行 a = b; b = a; 后，两个数交换了吗？怎样用第三个变量帮忙？",
    preview: { expect: "2/5/8",
      code: "int count = 2; show(count); count = count + 3; show(count); count = 8; show(count);" },
    change: { expect: "9/9/9/4",
      code: "int a = 4, b = 9; a = b; b = a; show(a,b); a = 4; b = 9; int old = a; a = b; b = old; show(a,b);" },
    alternative: { expect: "2/5/13",
      code: "int count = 2; show(count); count = count + 3; show(count); count = count + 8; show(count);" }
  },
  {
    id: "J08",
    anchor: "7 / 2",
    question: "每盒装 6 个。有人把 25 个记成“装满 3 盒，剩 7 个”。总数对得上，分法对吗？",
    preview: { expect: "3/1/7",
      code: "show(7 / 2, 7 % 2, 3 * 2 + 1);" },
    change: { expect: "25/4/1",
      code: "int total = 3 * 6 + 7; show(total, total / 6, total % 6);" },
    alternative: { expect: "4/0/8",
      code: "show(8 / 2, 8 % 2, 4 * 2 + 0);" }
  },
  {
    id: "J03-1",
    anchor: "int students = 36;",
    question: "在一亿附近，相邻的两个 float 值相差 8。算 100000000F + 1 时，为什么加了 1 却看不出变化？",
    preview: { expect: "36/86.5/A/true",
      code: "int students = 36; double average = 86.5; char grade = 'A'; boolean open = true; show(students, average, grade, open);" },
    change: { expect: "100000000/100000008/100000000/100000001",
      code: "float f = 100000000F; show((long)f, (long)Math.nextUp(f), (long)(f + 1), (long)((double)f + 1));" }
  },
  {
    id: "J03-2",
    anchor: "5 / 2",
    question: "写下 long n = 50000 * 50000;，本想得到 25 亿，为什么却是负数？只改一个数的写法，怎样让结果正确？",
    preview: { expect: "2/2.5/2.0",
      code: "show(5 / 2, (double) 5 / 2, (double) (5 / 2));" },
    change: { expect: "-1794967296/2500000000/-1794967296/2500000000",
      code: "long n = 50000 * 50000; int a = 50000; show(n, 50000L * 50000, (long)(50000 * 50000), (long)a * a);" },
    alternative: { expect: "3/3.0/3.0",
      code: "show(6 / 2, (double)6 / 2, (double)(6 / 2));" }
  },
  {
    id: "J03-3",
    anchor: "(long) 120",
    question: "把摄氏温度强制转成 int，结果一定小于或等于原来的温度吗？试一个带小数的负数。",
    preview: { expect: "120/-89/-126",
      code: "show((long)120, (int)-89.9, (byte)130);" },
    change: { expect: "-2/true/-3.0",
      code: "double t = -2.8; show((int)t, (int)t > t, Math.floor(t));" }
  },
  {
    id: "J04-1",
    anchor: "int a = in.nextInt();",
    question: "输入是 x 17。连续两次询问 hasNextInt()，第二次能看到 17 吗？",
    preview: { expect: "7/12/19",
      code: "Scanner in = new Scanner(\"7 12\"); int a = in.nextInt(); int b = in.nextInt(); show(a, b, a + b);" },
    change: { expect: "false/false/true/x/true/17/false",
      code: "Scanner in = new Scanner(\"x 17\"); show(in.hasNextInt(), in.hasNextInt(), in.hasNext(), in.next(), in.hasNextInt(), in.nextInt(), in.hasNext());" }
  },
  {
    id: "J04-2",
    anchor: "in.next()",
    question: "给 \" 0012 \"、\"12.0\"、\"2147483648\" 分别去掉首尾空白，再用 Integer.parseInt 转换。哪一个能读成整数？",
    preview: { expect: "Wang/Fang/Wang Fang",
      code: "String name = \"Wang Fang\"; Scanner in = new Scanner(name); show(in.next(), in.next(), new Scanner(name).nextLine());" },
    change: { expect: "12/NumberFormatException/NumberFormatException",
      code: "for (String text : List.of(\" 0012 \", \"12.0\", \"2147483648\")) { try { show(Integer.parseInt(text.trim())); } catch (NumberFormatException ex) { show(ex.getClass().getSimpleName()); } }" },
    alternative: { expect: "WangFang/WangFang",
      code: "String name = \"WangFang\"; show(new Scanner(name).next(), new Scanner(name).nextLine());" }
  },
  {
    id: "J04-3",
    anchor: "in.nextInt()",
    question: "第一行是“18 小林”，第二行是“北京”。用 nextInt() 读完年龄后，直接丢掉下一次 nextLine() 的结果，会丢掉什么？",
    preview: { expect: "18//小林",
      code: "Scanner in = new Scanner(\"18\\n小林\"); show(in.nextInt(), in.nextLine(), in.nextLine());" },
    change: { expect: "18/ 小林/北京",
      code: "Scanner in = new Scanner(\"18 小林\\n北京\"); show(in.nextInt(), in.nextLine(), in.nextLine());" },
    alternative: { expect: "18/ 小林/NoSuchElementException",
      code: "Scanner in = new Scanner(\"18 小林\"); show(in.nextInt(), in.nextLine()); try {show(in.nextLine());} catch(NoSuchElementException e){show(e.getClass().getSimpleName());}" }
  },
  {
    id: "J05-1",
    anchor: "age = 17",
    question: "从 n = 0 开始，先执行 if (n == 0) n = 1;，再执行 if (n == 1) n = 2;。最后 n 是多少？把第二个 if 改成 else if 呢？",
    preview: { expect: "未成年票/成年票/成年票",
      code: "for (int age : List.of(17,18,19)) { if (age >= 18) show(\"成年票\"); else show(\"未成年票\"); }" },
    change: { expect: "2/1",
      code: "int n = 0; if (n == 0) n = 1; if (n == 1) n = 2; show(n); n = 0; if (n == 0) n = 1; else if (n == 1) n = 2; show(n);" },
    alternative: { expect: "未成年票/未成年票/成年票",
      code: "for (int age : List.of(17,18,19)) {if(age > 18) show(\"成年票\"); else show(\"未成年票\");}" }
  },
  {
    id: "J05-2",
    anchor: "if (score >= 90)",
    question: "先判断分数是否至少 60 分，再用 else if 判断是否至少 90 分。为什么连 100 分也进不了第二支？",
    members: [
      "static String level(int score) { if (score >= 90) return \"优秀\"; else if (score >= 60) return \"达标\"; else return \"未达标\"; }",
    ].join('\n'),
    preview: { expect: "达标",
      code: "show(level(85));" },
    change: { expect: "达标/优秀/达标/优秀/达标/优秀",
      code: "for(int score : List.of(90,95,100)) { if (score >= 60) show(\"达标\"); else if (score >= 90) show(\"优秀\"); show(level(score)); }" },
    alternative: { expect: "优秀",
      code: "show(level(95));" }
  },
  {
    id: "J05-3",
    anchor: "case 1, 2, 3, 4, 5 -> \"工作日\";",
    question: "用冒号写 switch。case 1: 后打印甲，case 2: 后打印乙，最后才有 break;。输入 1 时只想看见甲，还要把 break; 加在哪里？",
    preview: { expect: "工作日/工作日/休息日/休息日/无效编号",
      code: "for (int day : List.of(1,5,6,7,8)) show(switch(day) { case 1, 2, 3, 4, 5 -> \"工作日\"; case 6, 7 -> \"休息日\"; default -> \"无效编号\"; });" },
    change: { expect: "甲/乙/甲",
      code: "int day = 1; switch(day) { case 1: show(\"甲\"); case 2: show(\"乙\"); break; } switch(day) { case 1: show(\"甲\"); break; case 2: show(\"乙\"); break; }" }
  },
  {
    id: "J06-1",
    anchor: "1",
    question: "剩余次数从 0 开始。do-while 每轮先减 1，再看剩余次数是否不等于 0。前两轮会得到哪两个数？如果 0 次就不用做，该把判断放在哪里？",
    preview: { expect: "1/3/6/10/5",
      code: "int i = 1, sum = 0; while (i <= 4) { sum += i; show(sum); i++; } show(i);" },
    change: { expect: "-1/-2/0",
      code: "int left = 0, rounds = 0; do { left--; show(left); if (++rounds == 2) break; } while (left != 0); left = 0; while (left > 0) left--; show(left);" },
    scope: "do-while 只走题目要求的前两轮，显式停止；再按修正的入口条件测试零次。",
    alternative: { expect: "1/3/6/4",
      code: "int number = 1, sum = 0; while(number < 4){sum += number; show(sum); number++;} show(number);" }
  },
  {
    id: "J06-2",
    anchor: "int i = 1",
    question: "i 在循环外声明。从 i = 1 开始，只要 i < 9 就继续，每轮结束让 i 加 3。循环里最后用到的 i 和退出时的 i 各是多少？相差多少？",
    preview: { expect: "1/2/3/4/5/6",
      code: "for (int i = 1; i <= 6; i++) show(i);" },
    change: { expect: "1/4/7/10/3",
      code: "int i, last = 0; for (i = 1; i < 9; i += 3) { show(i); last = i; } show(i, i - last);" }
  },
  {
    id: "J06-3",
    anchor: "row = 1",
    question: "五个人编号为 1 到 5，每两个人握一次手。轮到 i 时，原来只跟 i + 1 到 5 号握手。如果改从 i 开始，会多记哪些握手？",
    preview: { expect: "1,1/1,2/2,1/2,2/3,1/3,2",
      code: "for (int row = 1; row <= 3; row++) for (int col = 1; col <= 2; col++) show(row + \",\" + col);" },
    change: { expect: "1:1/2:2/3:3/4:4/5:5/10/15/5",
      code: "int good = 0, bad = 0; for (int i = 1; i <= 5; i++) { for (int j = i + 1; j <= 5; j++) good++; for (int j = i; j <= 5; j++) { bad++; if (i == j) show(i + \":\" + j); } } show(good, bad, bad - good);" }
  },
  {
    id: "J07-1",
    anchor: "int a = area(3, 4);",
    question: "方法 twice(x) 先打印 x，再返回 x 的两倍。只执行 int y = twice(3) + 1;，屏幕上显示什么？y 里又存了什么？",
    members: [
      "static int area(int w, int h) { return w * h; }",
      "static int twice(int x) { System.out.println(x); return x * 2; }",
    ].join('\n'),
    preview: { expect: "12\n12/13",
      code: "int a = area(3,4); int b = area(3,4) + 1; System.out.println(area(3,4)); show(a,b);" },
    change: { expect: "3\n",
      code: "int y = twice(3) + 1; if (y != 7) throw new AssertionError(y);" }
  },
  {
    id: "J07-2",
    anchor: "change(number);",
    question: "有两个同名方法 pick(int) 和 pick(double)。写下 double d = 3; 后，pick(d) 与 pick((int)d) 会选中同一个方法吗？",
    members: [
      "static void change(int value) { value = 99; }",
      "static int twice(int x) { return x * 2; }",
      "static String pick(int x) { return \"int\"; } static String pick(double x) { return \"double\"; }",
    ].join('\n'),
    preview: { expect: "3/3/6",
      code: "int number = 3; change(number); show(number); twice(number); show(number); number = twice(number); show(number);" },
    change: { expect: "double/int",
      code: "double d = 3; show(pick(d), pick((int)d));" },
    alternative: { expect: "5/5/10",
      code: "int number = 5; change(number); show(number); twice(number); show(number); number = twice(number); show(number);" }
  },
  {
    id: "J07-3",
    anchor: "factorial(1)",
    question: "n 为正时 f(n) 返回 n + f(n−1)。若把 f(0) 从 0 改成 10，f(3) 会多 10 还是多 30？",
    members: [
      "static int factorial(int n) { return n == 0 ? 1 : n * factorial(n - 1); }",
      "static int f(int n, int base) { return n == 0 ? base : n + f(n - 1, base); }",
    ].join('\n'),
    preview: { expect: "1/1/2/6/24",
      code: "for (int n = 0; n <= 4; n++) show(factorial(n));" },
    change: { expect: "6/16/10",
      code: "show(f(3,0), f(3,10), f(3,10) - f(3,0));" }
  },
  {
    id: "J08-1",
    anchor: "scores.length",
    question: "int 数组 a 已经创建，想读倒数第二个元素 a[a.length - 2]。事先只检查 a.length > 0 够吗？",
    preview: { expect: "3/80/70",
      code: "int[] scores = {80,90,70}; show(scores.length, scores[0], scores[scores.length - 1]);" },
    change: { expect: "-1/ArrayIndexOutOfBoundsException/0/7",
      code: "for (int[] a : new int[][]{{7}, {7,8}}) { if (a.length > 0) try { show(a.length - 2); show(a[a.length - 2]); } catch (ArrayIndexOutOfBoundsException e) { show(e.getClass().getSimpleName()); } }" },
    alternative: { expect: "1/80/80",
      code: "int[] scores = {80}; show(scores.length, scores[0], scores[scores.length-1]);" }
  },
  {
    id: "J08-2",
    anchor: "{80, 90}",
    question: "一个二维数组有三行，长度分别是 2、0、4。内层循环每次都按第一行的长度取数。是先漏掉第三行的数据，还是先遇到下标越界？",
    preview: { expect: "170/2/420/5/84.0",
      code: "int total = 0, count = 0; int[][] groups = {{80,90},{70,85,95}}; for (int[] group : groups) { for (int score : group) { total += score; count++; } show(total, count); } show((double)total / count);" },
    change: { expect: "2/0/6",
      code: "int[][] a = {{1,2},{},{3,4,5,6}}; int row = 0, col = 0, count = 0; try { for (; row < a.length; row++) for (col = 0; col < a[0].length; col++) { int v = a[row][col]; } } catch (ArrayIndexOutOfBoundsException e) { show(row + 1, col); } for (int[] r : a) for (int v : r) count++; show(count);" }
  },
  {
    id: "J08-3",
    anchor: "int[] b = original;",
    question: "二维数组 a 的第一格是 1。用 b = a.clone() 复制外层数组，再把 b[0][0] 改成 8，最后给 b[0] 换一整行。a[0][0] 还是 1 吗？",
    preview: { expect: "true/false/true/[2, 5, 7]/[7, 2, 5]",
      code: "int[] original = {7,2,5}; int[] b = original; show(b == original); b = Arrays.copyOf(original, 3); show(b == original, Arrays.equals(b, original)); Arrays.sort(b); show(Arrays.toString(b), Arrays.toString(original));" },
    change: { expect: "true/8/false/8/3",
      code: "int[][] a = {{1,2}}; int[][] b = a.clone(); show(a[0] == b[0]); b[0][0] = 8; show(a[0][0]); b[0] = new int[]{3,4}; show(a[0] == b[0], a[0][0], b[0][0]);" },
    alternative: { expect: "true/[2, 5, 7]/[2, 5, 7]",
      code: "int[] original = {7,2,5}; int[] b = original; Arrays.sort(b); show(original == b, Arrays.toString(b), Arrays.toString(original));" }
  },
  {
    id: "J09-1",
    anchor: "a.equals(b)",
    question: "从 ABCDE 中去掉第 3 个字符，保留两边。应该拼哪两段？",
    preview: { expect: "true/false/false",
      code: "String a = \"Java\", b = new String(\"Java\"); show(a.equals(b), a == b, a.equals(\"java\"));" },
    change: { expect: "AB/DE/ABDE/ABCDE",
      code: "String s = \"ABCDE\"; String l = s.substring(0,2); show(l, s.substring(3), l + s.substring(3), l + s.substring(2));" },
    alternative: { expect: "true/true/false",
      code: "String a = \"Java\", b = a; show(a.equals(b), a == b, a.equals(\"java\"));" }
  },
  {
    id: "J09-2",
    anchor: "i = 0，变量",
    question: "构建器 b 里已有“甲”。先写 String s = b.toString(); 和 StringBuilder other = b;，再让 other 追加“乙”。现在分别读 s、b 和 other，会看到什么？",
    preview: { expect: "变量/变量、循环/变量、循环、数组",
      code: "String[] topics = {\"变量\",\"循环\",\"数组\"}; StringBuilder b = new StringBuilder(); for (int i = 0; i < topics.length; i++) { if (i > 0) b.append('、'); b.append(topics[i]); show(b); }" },
    change: { expect: "甲/甲乙/甲乙/true",
      code: "StringBuilder b = new StringBuilder(\"甲\"); String s = b.toString(); StringBuilder other = b; other.append('乙'); show(s, b, other, b == other);" }
  },
  {
    id: "J09-3",
    anchor: "text.length()",
    question: "字符串 \"A😀\" 中，A 占一个 UTF-16 单元，😀 占两个。只取前两个单元，能完整保留这两个字符吗？",
    preview: { expect: "3/2/5",
      code: "String text = \"A😀\"; byte[] bytes = text.getBytes(StandardCharsets.UTF_8); show(text.length(), text.codePointCount(0, text.length()), bytes.length);" },
    change: { expect: "true/3/A😀",
      code: "String s = \"A😀\"; int end = s.offsetByCodePoints(0,2); show(Character.isHighSurrogate(s.substring(0,2).charAt(1)), end, s.substring(0,end));" },
    alternative: { expect: "2/2/4",
      code: "String text = \"A星\"; byte[] bytes = text.getBytes(StandardCharsets.UTF_8); show(text.length(), text.codePointCount(0,text.length()), bytes.length);" }
  },
  {
    id: "J10-1",
    anchor: "Student s = new Student();",
    question: "两次用 new 创建同名学生，分别交给 a 和 b，再写 Student c = a;。一共创建了几个学生对象？用 c 改名后，谁能读到新名字？",
    members: [
      "static class Student { String name; int score; String report() { return name + \"的成绩：\" + score; } }",
    ].join('\n'),
    preview: { expect: "小禾的成绩：86",
      code: "Student s = new Student(); s.name = \"小禾\"; s.score = 86; show(s.report());" },
    change: { expect: "false/true/小林/小禾/小林",
      code: "Student a = new Student(), b = new Student(); a.name = b.name = \"小禾\"; Student c = a; c.name = \"小林\"; show(a == b, a == c, a.name, b.name, c.name);" }
  },
  {
    id: "J10-2",
    anchor: "new Book(\"小河\")",
    question: "Book 有整数字段 pages，构造方法也有一个参数叫 pages。创建时传入 120，构造方法里只写了 pages = pages;。新书的页数是多少？",
    members: [
      "static class Book { String title; Book(String title) { this.title = title; } Book() { this(\"未命名\"); } }",
      "static class Bad { int pages; Bad(int pages) { pages = pages; } }",
      "static class Fixed { int pages; Fixed(int pages) { this.pages = pages; } }",
    ].join('\n'),
    preview: { expect: "小河/未命名",
      code: "show(new Book(\"小河\").title, new Book().title);" },
    change: { expect: "0/120",
      code: "show(new Bad(120).pages, new Fixed(120).pages);" }
  },
  {
    id: "J10-3",
    anchor: "Book alias = first;",
    question: "学生 a 原来是 60 分。方法收到参数 p，依次执行 p.score = 80; p = new Student(); p.score = 90;。如果从同样的 60 分重新试一次，把第一句移到最后，两次调用后 a 各是多少分？",
    members: [
      "static class Book { String title; Book(String title) { this.title = title; } }",
      "static class Student { int score = 60; }",
      "static void original(Student p) { p.score = 80; p = new Student(); p.score = 90; }",
      "static void moved(Student p) { p = new Student(); p.score = 90; p.score = 80; }",
    ].join('\n'),
    preview: { expect: "旧标题/新标题/新标题/另一本",
      code: "Book first = new Book(\"旧标题\"); Book alias = first; show(first.title); alias.title = \"新标题\"; show(first.title); alias = new Book(\"另一本\"); show(first.title, alias.title);" },
    change: { expect: "80/60",
      code: "Student a = new Student(); original(a); show(a.score); a = new Student(); moved(a); show(a.score);" },
    alternative: { expect: "旧标题/旧标题/旧标题/新标题",
      code: "Book first = new Book(\"旧标题\"); Book alias = first; show(first.title); alias = new Book(\"另一本\"); show(first.title); alias.title = \"新标题\"; show(first.title, alias.title);" }
  },
  {
    id: "J11-1",
    anchor: "student.setScore(85)",
    question: "成绩原本是 85 分。提交 120 后，程序按要求提示“保存失败”。还要看哪一项，才知道原来的成绩保住了？",
    members: [
      "static class Student { private int score; boolean setScore(int n) { if (n < 0 || n > 100) return false; score = n; return true; } int getScore() { return score; } }",
    ].join('\n'),
    preview: { expect: "true/false/85",
      code: "Student student = new Student(); show(student.setScore(85), student.setScore(120), student.getScore());" },
    change: { expect: "false/85/false/120/false/0",
      code: "for (int style = 0; style < 3; style++) { int score = 85, value = 120; boolean accepted = value <= 100 && value >= 0; if (accepted || style == 1) score = value; else if (style == 2) score = 0; show(accepted, score); }" },
    scope: "依次比较失败时保留、误写、清空三种实现。只看返回值分不出三者。",
    alternative: { expect: "true/true/0",
      code: "Student student = new Student(); show(student.setScore(85), student.setScore(0), student.getScore());" }
  },
  {
    id: "J11-2",
    anchor: "sheet.school",
    question: "同一模块里，甲包有个顶层类没写 public，但里面的静态方法写了 public。乙包写出带包名的完整类名，能直接调用它吗？",
    fixtures: {"ScoreSheet.java": "class ScoreSheet { protected String school = \"一中\"; String course = \"Java\"; private int score = 85; public int values() { return score; } }", "Hidden.java": "package examples; class Hidden { public static int value() { return 8; } }", "Open.java": "package examples; public class Open { public static int value() { return 8; } }"},
    preview: { expect: "一中/Java/85",
      code: "ScoreSheet sheet = new ScoreSheet(); show(sheet.school, sheet.course, sheet.values());" },
    change: { expect: "8",
      code: "show(examples.Open.value());" },
    reject: [
      { expect: "report.access", code: "ScoreSheet sheet = new ScoreSheet(); show(sheet.score);" },
      { expect: "not.def.public", code: "show(examples.Hidden.value());" },
    ]
  },
  {
    id: "J11-3",
    anchor: "ReadingDesk.count",
    question: "两个对象各提交一次，班级总次数应为 2。若每次创建对象都把静态总次数清零，先创建甲并提交，再创建乙并提交，结果呢？",
    members: [
      "static class Book { String title = \"初版\"; }",
      "static class ReadingDesk { static int count; final Book book; ReadingDesk(){this(new Book());} ReadingDesk(Book selected){book = selected; count++;} }",
      "static class Bad { static int total; Bad() { total = 0; } void submit() { total++; } }",
      "static class Fixed { static int total = 0; void submit() { total++; } }",
    ].join('\n'),
    preview: { expect: "2/修订版/初版",
      code: "ReadingDesk first = new ReadingDesk(), second = new ReadingDesk(); first.book.title = \"修订版\"; show(ReadingDesk.count, first.book.title, second.book.title);" },
    change: { expect: "1/0/1/2",
      code: "new Bad().submit(); show(Bad.total); Bad b = new Bad(); show(Bad.total); b.submit(); show(Bad.total); new Fixed().submit(); new Fixed().submit(); show(Fixed.total);" },
    alternative: { expect: "2/修订版/修订版",
      code: "Book shared = new Book(); ReadingDesk first = new ReadingDesk(shared), second = new ReadingDesk(shared); first.book.title = \"修订版\"; show(ReadingDesk.count, first.book.title, second.book.title);" }
  },
  {
    id: "J12-1",
    anchor: "super(name);",
    question: "父类只有 Vehicle(int seats)，子类 Bus 写了空的无参构造器。为什么连一辆车也创建不出来？",
    members: [
      "static class Vehicle { Vehicle(String name) { show(name); } }",
      "static class Bus extends Vehicle { int seats = 10; Bus(String name, int seats) { super(name); show(this.seats); this.seats = seats; } }",
    ].join('\n'),
    preview: { expect: "公交/10/30",
      code: "show(new Bus(\"公交\", 30).seats);" },
    change: { expect: "30",
      code: "class Vehicle { int seats; Vehicle(int n){ seats = n; } } class Bus extends Vehicle { Bus(){ super(30); } } show(new Bus().seats);" },
    reject: [
      { expect: "cant.apply.symbol", code: "class Vehicle { Vehicle(int n){} } class Bus extends Vehicle { Bus(){} }" },
    ]
  },
  {
    id: "J12-2",
    anchor: "vehicle.move()",
    question: "父类有 show(Object)，子类重写它并新增 show(String)。父类变量 p 指向子类，执行 p.show(\"甲\")。如果只删掉子类的重写，会改用 show(String) 吗？",
    members: [
      "static class Vehicle { String label = \"交通工具\"; String move(){return \"行驶\";} }",
      "static class Bus extends Vehicle { String label = \"公交\"; @Override String move(){return \"公交行驶\";} }",
      "static String choose(Vehicle v){return \"交通工具参数\";} static String choose(Bus v){return \"公交参数\";}",
      "static class Parent { String show(Object o){return \"父Object\";} }",
      "static class Child extends Parent { @Override String show(Object o){return \"子Object\";} String show(String s){return \"子String\";} }",
      "static class Alternate extends Parent { String show(String s){return \"子String\";} }",
    ].join('\n'),
    preview: { expect: "公交行驶/交通工具/交通工具参数",
      code: "Vehicle vehicle = new Bus(); show(vehicle.move(), vehicle.label, choose(vehicle));" },
    change: { expect: "子Object/父Object/子String",
      code: "Parent p = new Child(); show(p.show(\"甲\")); p = new Alternate(); show(p.show(\"甲\"), new Alternate().show(\"甲\"));" },
    alternative: { expect: "公交行驶/公交/公交参数",
      code: "Bus bus = new Bus(); show(bus.move(), bus.label, choose(bus));" }
  },
  {
    id: "J12-3",
    anchor: "first == second",
    question: "两条学生记录的学号相同，姓名不同。若 equals 只比学号，hashCode 却只看姓名，可能出什么问题？",
    members: [
      "record Card(int year, int number) { @Override public boolean equals(Object o){ return o instanceof Card c && year == c.year && number == c.number; } @Override public int hashCode(){ return 31 * year + number; } }",
      "record Student(int id, String name) { @Override public boolean equals(Object o){ return o instanceof Student s && id == s.id; } @Override public int hashCode(){return name.hashCode();} }",
    ].join('\n'),
    preview: { expect: "false/true/229/229",
      code: "Card first = new Card(7,12), second = new Card(7,12); show(first == second, first.equals(second), first.hashCode(), second.hashCode());" },
    change: { expect: "true/false/false/true",
      code: "Student a = new Student(7,\"甲\"), b = new Student(7,\"乙\"); Card x = new Card(7,32), y = new Card(8,1); show(a.equals(b), a.hashCode() == b.hashCode(), x.equals(y), x.hashCode() == y.hashCode());" }
  },
  {
    id: "J13-1",
    anchor: "Report 里的 show()",
    question: "父类的 final 方法依次执行准备、抽象的计价、打印。新子类只想换折扣，要把三个步骤重写一遍吗？",
    members: [
      "static abstract class Report { final void show(){ Sample.show(\"标题：成绩\"); writeBody(); Sample.show(\"结束\"); } abstract void writeBody(); }",
      "static class ScoreReport extends Report { void writeBody(){Sample.show(\"平均分：88\");} }",
      "static abstract class Bill { final void run(){show(\"准备\"); int cost = charge(100); show(\"打印\" + cost);} abstract int charge(int n); }",
    ].join('\n'),
    preview: { expect: "标题：成绩/平均分：88/结束",
      code: "new ScoreReport().show();" },
    change: { expect: "准备/折扣/打印80",
      code: "class Sale extends Bill { int charge(int n){show(\"折扣\"); return n * 8 / 10;} } new Sale().run();" },
    reject: [
      { expect: "override.meth", code: "class Sale extends Bill { int charge(int n){return n;} void run(){} }" },
    ]
  },
  {
    id: "J13-2",
    anchor: "reminder.run()",
    question: "通知接口只声明 send。短信类实现了它，还能查余额。方法的参数类型写的是通知接口，传入短信对象后，能直接通过这个参数查余额吗？",
    members: [
      "interface Notifier { void send(String text); default void remind(String message){send(\"提醒：\" + message);} }",
      "record Reminder(Notifier notifier) { void run(){notifier.remind(\"小林还书\");} }",
      "interface Channel { void send(String message); }",
      "static class SMS implements Channel { int balance(){ return 10; } public void send(String msg){ if (balance() > 0) show(msg); } }",
    ].join('\n'),
    preview: { expect: "提醒：小林还书\n",
      code: "Reminder reminder = new Reminder(System.out::println); reminder.run();" },
    change: { expect: "小林还书",
      code: "Channel c = new SMS(); c.send(\"小林还书\");" },
    reject: [
      { expect: "cant.resolve", code: "Channel c = new SMS(); show(c.balance());" },
    ]
  },
  {
    id: "J13-3",
    anchor: "BorrowLabel.super.label()",
    question: "两个互不继承的接口 A、B 各有一个同名、同参数的默认方法。实现类和父类都没提供这个方法。把 implements A, B 改成 implements B, A 能解决冲突吗？",
    members: [
      "interface BorrowLabel { default String label(){return \"借阅\";} }",
      "interface ReminderLabel { default String label(){return \"提醒\";} }",
      "static class Both implements BorrowLabel, ReminderLabel { public String label(){return BorrowLabel.super.label() + \"与\" + ReminderLabel.super.label();} }",
      "interface A { default String label(){return \"A\";} } interface B { default String label(){return \"B\";} }",
      "interface Sub extends A { default String label(){return \"更具体\";} }",
    ].join('\n'),
    preview: { expect: "借阅与提醒",
      code: "show(new Both().label());" },
    change: { expect: "A/B/更具体",
      code: "class X implements A, B { public String label(){return A.super.label();} } class Y implements B, A { public String label(){return B.super.label();} } class Z implements A, Sub {} show(new X().label(), new Y().label(), new Z().label());" },
    reject: [
      { expect: "types.incompatible", code: "class Order implements A, B {}" },
      { expect: "types.incompatible", code: "class Reversed implements B, A {}" },
    ]
  },
  {
    id: "J14-1",
    anchor: "LoanState.AVAILABLE",
    question: "旧版枚举依次是待办、完成，用位置 1 保存“完成”。新版在中间加入“进行中”。直接拿旧位置 1 去新版里查，会读出什么？",
    members: [
      "enum LoanState { AVAILABLE, BORROWED }",
      "enum Old { 待办, 完成 } enum Updated { 待办, 进行中, 完成 }",
    ].join('\n'),
    preview: { expect: "办理借阅/登记归还",
      code: "for (LoanState state : LoanState.values()) show(switch (state) { case AVAILABLE -> \"办理借阅\"; case BORROWED -> \"登记归还\"; });" },
    change: { expect: "1/进行中/2/完成",
      code: "int saved = Old.完成.ordinal(); show(saved, Updated.values()[saved], Updated.完成.ordinal(), Updated.valueOf(Old.values()[saved].name()));" }
  },
  {
    id: "J14-2",
    anchor: "MemberLabel 在 Main 里",
    question: "变量 c 先指向计数器甲。通过它创建了一个内部按钮，每次按下都会给 Counter.this.count 加 1。现在让 c 指向计数器乙，再按旧按钮，谁的计数会变？",
    members: [
      "static class Main { String name = \"小林\"; class MemberLabel { String label() {return name + \"的书架\";} } void show(int limit) { class LocalLabel { String label(){return \"上限：\" + limit;} } Sample.show(new MemberLabel().label(), new LocalLabel().label()); new Runnable(){public void run(){Sample.show(Main.this.name);}}.run(); } }",
      "static class Counter { int count; class Button { void press(){Counter.this.count++;} } }",
    ].join('\n'),
    preview: { expect: "小林的书架/上限：2/小林",
      code: "new Main().show(2);" },
    change: { expect: "1/0/1/1",
      code: "Counter a = new Counter(), b = new Counter(); Counter c = a; Counter.Button button = c.new Button(); c = b; button.press(); show(a.count, b.count); c.new Button().press(); show(a.count, b.count);" }
  },
  {
    id: "J14-3",
    anchor: "new ScoreSnapshot(\"小林\", original)",
    question: "成绩快照在构造时复制了 int 数组，读取时却直接返回内部数组。第一项原来是 80，调用者把返回数组的第一项改成 0。下次读取是多少？",
    members: [
      "sealed interface Result permits ScoreSnapshot, Rejected {}",
      "record ScoreSnapshot(String name, int[] values) implements Result { ScoreSnapshot { values = values.clone(); } public int[] values(){return values.clone();} }",
      "record Rejected(String reason) implements Result {}",
      "record Leaky(int[] values) { Leaky { values = values.clone(); } }",
    ].join('\n'),
    preview: { expect: "小林/0/80/名额已满",
      code: "int[] original = {80}; ScoreSnapshot s = new ScoreSnapshot(\"小林\",original); original[0] = 0; show(s.name(), original[0], s.values()[0], new Rejected(\"名额已满\").reason());" },
    change: { expect: "0/80/80",
      code: "int[] a = {80}; Leaky x = new Leaky(a); ScoreSnapshot y = new ScoreSnapshot(\"小林\", a); x.values()[0] = 0; y.values()[0] = 0; show(x.values()[0], y.values()[0], a[0]);" }
  },
  {
    id: "J15-1",
    anchor: "\"abc\"",
    question: "try 里写 return a;，数组 a 的第一项是 2。finally 里写 a[0] = 7;，或者写 a = new int[]{7};，调用者读到的第一项分别是什么？",
    members: [
      "static int[] result(boolean modify){int[] a = {2}; try { return a; } finally { if (modify) a[0] = 7; else a = new int[]{7}; } }",
    ].join('\n'),
    preview: { expect: "请输入整数/数量不能为负/数量：2/3",
      code: "int closed = 0; for (String in : List.of(\"abc\", \"-1\", \"2\")) { try { int n = Integer.parseInt(in); if (n < 0) throw new IllegalArgumentException(\"数量不能为负\"); show(\"数量：\" + n); } catch (NumberFormatException ex){show(\"请输入整数\");} catch(IllegalArgumentException ex){show(ex.getMessage());} finally {closed++;} } show(closed);" },
    change: { expect: "7/2",
      code: "show(result(true)[0], result(false)[0]);" }
  },
  {
    id: "J15-2",
    anchor: "borrow(0, 2)",
    question: "方法声明了 throws IOException，只有文件不存在时才会抛出异常。今天文件已经放好了，调用方可以既不捕获也不声明吗？",
    members: [
      "static class StockException extends Exception {}",
      "static void borrow(int n, int stock) throws StockException { if (n <= 0) throw new IllegalArgumentException(); if (n > stock) throw new StockException(); }",
      "static void check(Path path) throws IOException { if (!Files.exists(path)) throw new FileNotFoundException(); }",
    ].join('\n'),
    preview: { expect: "重新填写/书不够/借阅成功",
      code: "for (int n : List.of(0,3,1)) { try { borrow(n,2); show(\"借阅成功\"); } catch (IllegalArgumentException e){show(\"重新填写\");} catch (StockException e){show(\"书不够\");} }" },
    change: { expect: "存在/缺失",
      code: "for(String file : List.of(\"Example.java\",\"absent.txt\")) { try { check(Path.of(file)); show(\"存在\"); } catch(IOException e){show(\"缺失\");} }" },
    reject: [
      { expect: "unreported.exception", code: "class Client { void go(){check(Path.of(\"Example.java\"));} }" },
    ]
  },
  {
    id: "J15-3",
    anchor: "处理时：数量超限",
    question: "依次打开甲、乙、丙，乙在创建时失败，关闭甲时也失败。会关闭哪几个，首先应查哪次失败？",
    members: [
      "static class Resource implements AutoCloseable { String name; Resource(String s, boolean fail) throws IOException { this.name = s; if(fail) throw new IOException(\"创建\"+s); show(\"开\"+s); } public void close() throws IOException {show(\"关\"+name); throw new IOException(\"关闭\"+name);} }",
      "static void describe(Throwable e){show(e.getMessage()); for(Throwable x : e.getSuppressed()) show(x.getMessage());}",
    ].join('\n'),
    preview: { expect: "开甲/开乙/关乙/关甲/数量超限/关闭乙/关闭甲",
      code: "try (Resource a = new Resource(\"甲\",false); Resource b = new Resource(\"乙\",false)) { throw new IOException(\"数量超限\"); } catch (IOException e){ describe(e); }" },
    change: { expect: "开甲/关甲/创建乙/关闭甲",
      code: "try (Resource a = new Resource(\"甲\",false); Resource b = new Resource(\"乙\",true); Resource c = new Resource(\"丙\", false)) { show(\"处理\"); } catch (IOException e){ describe(e); }" },
    alternative: { expect: "开甲/开乙/关乙/关甲/关闭乙/关闭甲",
      code: "try(Resource a = new Resource(\"甲\",false); Resource b = new Resource(\"乙\",false)) {} catch(IOException e){describe(e);}" }
  },
  {
    id: "J16-1",
    anchor: "Box<String> a = new Box<>(\"Java\");",
    question: "一个空的 List<Integer> 现在没有任何错误元素，可以直接赋给 List<Number> 变量吗？",
    members: [
      "record Box<T>(T value) { T get(){return value;} }",
    ].join('\n'),
    preview: { expect: "Java/String/42/Integer",
      code: "Box<String> a = new Box<>(\"Java\"); Box<Integer> b = new Box<>(42); show(a.get(), a.get().getClass().getSimpleName(), b.get(), b.get().getClass().getSimpleName());" },
    change: { expect: "true/[2.5]",
      code: "List<Integer> ints = new ArrayList<>(); List<Number> numbers = new ArrayList<>(ints); numbers.add(2.5); show(ints.isEmpty(), numbers);" },
    reject: [
      { expect: "prob.found.req", code: "List<Integer> ints = new ArrayList<>(); List<Number> numbers = ints;" },
    ]
  },
  {
    id: "J16-2",
    anchor: "twice(3)",
    question: "类型参数是 T extends Number。方法拿到 T 类型的 x 后，能直接把 x.doubleValue() 的结果当作 T 返回吗？",
    members: [
      "static <T extends Number> double twice(T x) { return 2 * x.doubleValue(); }",
    ].join('\n'),
    preview: { expect: "6.0/3.0",
      code: "show(twice(3), twice(1.5));" },
    change: { expect: "Integer/3.0",
      code: "Integer x = 3; double d = x.doubleValue(); show(x.getClass().getSimpleName(), d);" },
    reject: [
      { expect: "cant.apply.symbol", code: "show(twice(\"3\"));" },
      { expect: "prob.found.req", code: "class Bad { <T extends Number> T value(T x) {return x.doubleValue();} }" },
    ]
  },
  {
    id: "J16-3",
    anchor: "Box<? extends Number> source",
    question: "某方法接收 List<? super Integer>，只做读取。调用者这次传入一个装着 2.5 的 List<Number>。能直接把首项读成 Integer 吗？为什么传入这种列表本身没有错？",
    members: [
      "static class Box<T> { T value; Box(T t){value=t;} T get(){return value;} void set(T t){value=t;} }",
      "static <T> T restore(Box<T> box){T t = box.get(); box.set(t); return box.get();}",
    ].join('\n'),
    preview: { expect: "1.5/7/1.5",
      code: "Box<Double> b = new Box<>(1.5); Box<? extends Number> source = b; Number n = source.get(); Box<Number> out = new Box<>(0); Box<? super Integer> target = out; target.set(7); show(n, out.get(), restore(b));" },
    change: { expect: "2.5/Double",
      code: "List<Number> input = List.of(2.5); List<? super Integer> list = input; Object x = list.get(0); show(x, x.getClass().getSimpleName());" },
    reject: [
      { expect: "prob.found.req", code: "List<Number> input = List.of(2.5); List<? super Integer> list = input; Integer x = list.get(0);" },
    ]
  },
  {
    id: "J17-1",
    anchor: "List<String> visits",
    question: "在很长的 LinkedList 中间，想把几项依次插到同一个原元素之前。每次按下标去找，和用已经停在那里的列表迭代器相比，哪一步重复了？换成 ArrayList 呢？",
    members: [
      "static void insert(List<String> list, boolean byIndex) { int i = list.size() / 2; if (byIndex) { for(String s : List.of(\"甲\",\"乙\")) list.add(i++, s); } else { ListIterator<String> it = list.listIterator(i); it.add(\"甲\"); it.add(\"乙\"); } show(list); }",
    ].join('\n'),
    preview: { expect: "[小禾, 小禾, 小雨]/[小禾, 小雨]/90",
      code: "List<String> visits = List.of(\"小禾\",\"小禾\",\"小雨\"); Set<String> people = new LinkedHashSet<>(visits); Map<String,Integer> scores = Map.of(\"小禾\",90); show(visits, people, scores.get(\"小禾\"));" },
    change: { expect: "[A, 甲, 乙, B]/[A, 甲, 乙, B]/[A, 甲, 乙, B]/[A, 甲, 乙, B]",
      code: "for (boolean indexed : new boolean[]{true,false}) { List<String> seed = List.of(\"A\",\"B\"); insert(new LinkedList<>(seed),indexed); insert(new ArrayList<>(seed),indexed); }" },
    scope: "验证相同位置和顺序。遍历与搬移由数据结构解释，不用一次计时推断复杂度。"
  },
  {
    id: "J17-2",
    anchor: "queue.pollFirst()",
    question: "列表是 [0, 0, 5]，用 for (int i=0; i<list.size(); i++) 从左往右删掉所有 0。看到 0 就执行 list.remove(i)，不额外调整 i。最后剩什么？",
    preview: { expect: "甲/乙",
      code: "Deque<String> queue = new ArrayDeque<>(List.of(\"甲\",\"乙\")); Deque<String> stack = new ArrayDeque<>(queue); show(queue.pollFirst(), stack.pollLast());" },
    change: { expect: "[0, 5]/[5]",
      code: "List<Integer> list = new ArrayList<>(List.of(0,0,5)); for (int i=0; i<list.size(); i++) if (list.get(i) == 0) list.remove(i); show(list); list.removeIf(n -> n == 0); show(list);" }
  },
  {
    id: "J17-3",
    anchor: "Integer.compare(80, 160)",
    question: "要按分数从高到低排，同分时学号从小到大。如果先把两项升序比较器接起来，再整体调用 reversed()，同分的 02 和 05 谁在前面？",
    members: [
      "record Student(String id, int score) {}",
    ].join('\n'),
    preview: { expect: "-1/1/0",
      code: "show(Integer.signum(Integer.compare(80,160)), Integer.signum(Integer.compare(160,80)), Integer.compare(80,80));" },
    change: { expect: "05/02",
      code: "Student a = new Student(\"02\",90), b = new Student(\"05\",90); List<Student> list = new ArrayList<>(List.of(a,b)); Comparator<Student> score = Comparator.comparingInt(Student::score); list.sort(score.thenComparing(Student::id).reversed()); show(list.get(0).id()); list.sort(score.reversed().thenComparing(Student::id)); show(list.get(0).id());" }
  },
  {
    id: "J18-1",
    anchor: "score == null",
    question: "设 Integer x = null;。用 x == null 和 x == 0 来判断有没有填分数，结果一样吗？",
    preview: { expect: "true/缺考/false/null",
      code: "Integer score = null; show(score == null, Objects.toString(score, \"缺考\"), score != null && score >= 60, score);" },
    change: { expect: "true/NullPointerException/false/true",
      code: "Integer x = null; show(x == null); try {show(x == 0);} catch(NullPointerException ex){show(ex.getClass().getSimpleName());} x = 0; show(x == null, x == 0);" },
    alternative: { expect: "false/0/false/0",
      code: "Integer score = 0; show(score == null, Objects.toString(score,\"缺考\"), score != null && score >= 60, score);" }
  },
  {
    id: "J18-2",
    anchor: "random.nextInt(6)",
    question: "两个 Random 同种子、同样调用 nextInt(10)。甲先多抽一次做预览，再抽正式结果。应和乙第几次对照？",
    preview: { expect: "[0, 1, 2, 3, 4, 5]/[1, 2, 3, 4, 5, 6]/[5, 6, 7, 8]",
      code: "Random random = new Random(7); Set<Integer> a = new TreeSet<>(), b = new TreeSet<>(), c = new TreeSet<>(); for(int i = 0; i < 1000; i++){a.add(random.nextInt(6)); b.add(random.nextInt(6) + 1); c.add(random.nextInt(4) + 5);} show(a, b, c);" },
    change: { expect: "true/true/true",
      code: "Random a = new Random(0), b = new Random(0); int preview = a.nextInt(10); int official = a.nextInt(10); show(preview == b.nextInt(10), official == b.nextInt(10), official != preview);" },
    scope: "固定种子抽样，结果对照各自的范围和调用顺序；并不据此检验均匀性。"
  },
  {
    id: "J18-3",
    anchor: "BigDecimal a = new BigDecimal(\"0.1\");",
    question: "精确单价是 1.2449 元。都用 HALF_UP，先保留三位再保留两位，与一次保留两位结果相同吗？",
    preview: { expect: "0.1/0.2/0.3/0.1",
      code: "BigDecimal a = new BigDecimal(\"0.1\"); BigDecimal b = new BigDecimal(\"0.2\"); BigDecimal sum = a.add(b); show(a, b, sum, a);" },
    change: { expect: "1.245/1.25/1.24",
      code: "BigDecimal p = new BigDecimal(\"1.2449\"); RoundingMode mode = RoundingMode.HALF_UP; BigDecimal first = p.setScale(3, mode); show(first, first.setScale(2, mode), p.setScale(2, mode));" },
    alternative: { expect: "0.30000000000000004",
      code: "double a = 0.1; double b = 0.2; double sum = a + b; show(sum);" }
  },
  {
    id: "J19-1",
    anchor: "2026-01-01T23:30:00Z",
    question: "线上作业在 UTC 的 3 月 1 日 18:00 截止。按固定 UTC+8 显示，日期变了，是不是多给了一天？",
    preview: { expect: "2026-01-01T23:30/2026-01-02T07:30/true",
      code: "Instant t = Instant.parse(\"2026-01-01T23:30:00Z\"); show(t.atZone(ZoneId.of(\"Europe/London\")).toLocalDateTime(), t.atZone(ZoneId.of(\"Asia/Shanghai\")).toLocalDateTime(), t.equals(OffsetDateTime.parse(\"2026-01-02T07:30:00+08:00\").toInstant()));" },
    change: { expect: "2026-03-02T02:00/0",
      code: "Instant deadline = Instant.parse(\"2026-03-01T18:00:00Z\"); OffsetDateTime local = deadline.atOffset(ZoneOffset.ofHours(8)); show(local.toLocalDateTime(), Duration.between(deadline,local.toInstant()).toSeconds());" }
  },
  {
    id: "J19-2",
    anchor: "2024/02/29",
    question: "当地今天中午到明天中午之间，时钟从凌晨 2 点直接跳到 3 点，其他时刻正常。两次中午相隔多久？",
    preview: { expect: "2024-02-29/2025/02/29:拒绝/2025-02-28:拒绝",
      code: "DateTimeFormatter f = DateTimeFormatter.ofPattern(\"uuuu/MM/dd\", Locale.ROOT).withResolverStyle(ResolverStyle.STRICT); for (String text : List.of(\"2024/02/29\",\"2025/02/29\",\"2025-02-28\")) try {show(LocalDate.parse(text, f));} catch(DateTimeParseException e){show(text + \":拒绝\");}" },
    change: { expect: "23/12/13",
      code: "ZonedDateTime start = ZonedDateTime.of(2024,3,9,12,0,0,0, ZoneId.of(\"America/New_York\")); show(Duration.between(start,start.plusDays(1)).toHours(), start.plusDays(1).getHour(), start.plusHours(24).getHour());" }
  },
  {
    id: "J19-3",
    anchor: "m.matches()",
    question: "在字符串 ABABA 里用规则 ABA，反复调用同一 Matcher 的无参数 find() 会成功几次？从下标 2 开始的那一段去哪了？",
    preview: { expect: "false/true/AB123",
      code: "Matcher m = Pattern.compile(\"[A-Z]{2}[0-9]{3}\").matcher(\"任务 AB123\"); show(m.matches(), m.find(), m.group());" },
    change: { expect: "true/0/3/false/true/2",
      code: "Matcher m = Pattern.compile(\"ABA\").matcher(\"ABABA\"); show(m.find(), m.start(), m.end(), m.find(), m.find(2), m.start());" },
    alternative: { expect: "true/false/IllegalStateException",
      code: "Matcher m = Pattern.compile(\"[A-Z]{2}[0-9]{3}\").matcher(\"AB123\"); show(m.matches(),m.find()); try {show(m.group());} catch(IllegalStateException e){show(e.getClass().getSimpleName());}" }
  },
  {
    id: "J20-1",
    anchor: "\"小禾\"",
    question: "用 UTF-8 传送“小”字，第一次收到前两个字节，第二次收到最后一个。两次分别转成字符串再拼起来，和先拼字节再解码一样吗？",
    preview: { expect: "6/4/6/10",
      code: "String text = \"小禾Java\"; Charset utf = StandardCharsets.UTF_8; show(\"小禾\".getBytes(utf).length, \"Java\".getBytes(utf).length, text.length(), text.getBytes(utf).length);" },
    change: { expect: "false/小/MalformedInputException",
      code: "Charset utf = StandardCharsets.UTF_8; byte[] data = \"小\".getBytes(utf); String partial = new String(data,0,2,utf) + new String(data,2,1,utf); show(partial.equals(\"小\"), new String(data,utf)); try{utf.newDecoder().decode(ByteBuffer.wrap(data,0,2));} catch(MalformedInputException e){show(e.getClass().getSimpleName());}" }
  },
  {
    id: "J20-2",
    anchor: "第一次",
    question: "一段输入按 Java 字符串写作 \"甲\\r\\n乙\\n\\n\"。逐行读取到 null 为止，得到几行？最后会不会再多出一个空行？",
    preview: { expect: "A//B/null",
      code: "try (BufferedReader r = new BufferedReader(new StringReader(\"A\\n\\nB\"))) {show(r.readLine(), r.readLine(), r.readLine(), r.readLine());}" },
    change: { expect: "甲/乙//3/null",
      code: "try (BufferedReader r = new BufferedReader(new StringReader(\"甲\\r\\n乙\\n\\n\"))) {int count = 0; String line; while((line = r.readLine()) != null) {show(line); count++;} show(count, line);}" }
  },
  {
    id: "J20-3",
    anchor: "ByteBuffer.allocate(4)",
    question: "缓冲区有 8 格。上一轮写满了，调用 clear() 后，这一轮只写了 3 个字节。如果只把 position 调回 0 就开始读，会多读到什么？",
    members: [
      "static void state(ByteBuffer b){show(b.position(), b.limit(), b.remaining());}",
    ].join('\n'),
    preview: { expect: "0/4/4/2/4/2/0/2/2/10/1/2/1",
      code: "ByteBuffer b = ByteBuffer.allocate(4); state(b); b.put((byte)10).put((byte)20); state(b); b.flip(); state(b); show(b.get()); state(b);" },
    change: { expect: "8/1/2/3/14/15/16/17/18/3/1/2/3",
      code: "ByteBuffer b = ByteBuffer.allocate(8); b.put(new byte[]{11,12,13,14,15,16,17,18}); b.clear(); b.put(new byte[]{1,2,3}); ByteBuffer alt = b.duplicate(); b.position(0); alt.flip(); for(ByteBuffer in : List.of(b,alt)){show(in.remaining()); while(in.hasRemaining()) show(in.get());}" },
    alternative: { expect: "0/4/4/2/4/2/0/4/4/10/1/4/3",
      code: "ByteBuffer b = ByteBuffer.allocate(4); state(b); b.put((byte)10).put((byte)20); state(b); b.rewind(); state(b); show(b.get()); state(b);" }
  },
  {
    id: "J21-1",
    anchor: "score -> score >= 60",
    question: "局部变量 a 指向一个只有一项的列表。写好 () -> a.size() 后又往列表里加了一项。现在调用这条规则，得到几？",
    preview: { expect: "true/false",
      code: "Predicate<Integer> passed = score -> score >= 60; show(passed.test(75), passed.test(58));" },
    change: { expect: "2/1",
      code: "List<String> a = new ArrayList<>(List.of(\"甲\")); IntSupplier current = () -> a.size(); int n = a.size(); IntSupplier previous = () -> n; a.add(\"乙\"); show(current.getAsInt(), previous.getAsInt());" },
    reject: [
      { expect: "cant.ref.non.effectively.final.var", code: "List<String> a = List.of(\"甲\"); IntSupplier current = () -> a.size(); a = List.of(\"乙\");" },
    ]
  },
  {
    id: "J21-2",
    anchor: "List.of(\" 小禾 \", \" \", \"小雨\")",
    question: "输入 4、6，筛选条件为至少 5，变换为乘 2。先筛后乘和先乘后筛，收集的结果一样吗？",
    preview: { expect: "[小禾, , 小雨]/[小禾, 小雨]/[小禾, , 小雨]",
      code: "List<String> raw = List.of(\" 小禾 \", \" \", \"小雨\"); show(raw.stream().map(String::trim).toList(), raw.stream().map(String::trim).filter(s -> !s.isEmpty()).toList(), raw.stream().filter(s -> !s.isEmpty()).map(String::trim).toList());" },
    change: { expect: "[12]/[8, 12]",
      code: "List<Integer> source = List.of(4,6); show(source.stream().filter(n -> n >= 5).map(n -> n * 2).toList(), source.stream().map(n -> n * 2).filter(n -> n >= 5).toList());" },
    alternative: { expect: "[ 小禾 ,  , 小雨]/[小禾, , 小雨]",
      code: "List<String> raw = List.of(\" 小禾 \", \" \", \"小雨\"); var kept = raw.stream().filter(s -> !s.isEmpty()).toList(); show(kept, kept.stream().map(String::trim).toList());" }
  },
  {
    id: "J21-3",
    anchor: "String::length",
    question: "甲组有两条记录，分别是 +2 和 −2。乙组没交记录。用 getOrDefault 查合计，默认值给 0。只看合计能分清谁交过吗？",
    preview: { expect: "[4, 2, 4, 2]/{2=[JS, Go], 4=[Java, Java]}/{2=2, 4=2}/未找到",
      code: "List<String> books = List.of(\"Java\", \"JS\", \"Java\", \"Go\"); Map<Integer,List<String>> grouped = books.stream().collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.toList())); Map<Integer,Long> totals = books.stream().collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting())); Optional<String> first = books.stream().filter(s -> s.startsWith(\"K\")).findFirst(); show(books.stream().map(String::length).toList(), grouped, totals, first.orElseGet(() -> \"未找到\"));" },
    change: { expect: "0/0/true/false",
      code: "Map<String,Integer> sums = new HashMap<>(); sums.merge(\"甲\",2,Integer::sum); sums.merge(\"甲\",-2,Integer::sum); show(sums.getOrDefault(\"甲\",0), sums.getOrDefault(\"乙\",0), sums.containsKey(\"甲\"), sums.containsKey(\"乙\"));" }
  },
  {
    id: "J22-1",
    anchor: "Thread worker = new Thread(job);",
    question: "主线程先启动甲、再启动乙、再依次等待甲和乙。乙能先结束吗？怎样保证乙在甲结束后才开始？",
    members: [
      "static int total;",
    ].join('\n'),
    preview: { expect: "0/10",
      code: "Runnable job = () -> { for(int i=1; i<=4; i++) total += i; }; Thread worker = new Thread(job); show(total); worker.start(); worker.join(); show(total);" },
    change: { expect: "[乙, 甲]/[甲, 乙]",
      code: "List<String> log = Collections.synchronizedList(new ArrayList<>()); Thread b = new Thread(() -> log.add(\"乙\")); CountDownLatch both = new CountDownLatch(1); Thread a = new Thread(() -> { try {both.await(); b.join();} catch(InterruptedException e){throw new AssertionError(e);} log.add(\"甲\"); }); a.start(); b.start(); both.countDown(); a.join(); b.join(); show(log); log.clear(); a = new Thread(() -> log.add(\"甲\")); a.start(); a.join(); Thread c = new Thread(() -> log.add(\"乙\")); c.start(); c.join(); show(log);" },
    scope: "通过门闩和等待构造一种允许的先后顺序，第二次按“等甲结束再启动乙”运行。未预测调度概率。"
  },
  {
    id: "J22-2",
    anchor: "甲读 0，乙也读 0",
    question: "计数器 volatile int count = 5;。甲、乙各执行一次 count++，没有别的写入。等两个线程都结束，结果仍可能是 6 吗？试着排出一次读写顺序。",
    members: [
      "static volatile int count;",
      "static int split(int initial) throws Exception { count = initial; CyclicBarrier reads = new CyclicBarrier(2); Runnable job = () -> { int before = count; try {reads.await(3,TimeUnit.SECONDS);} catch(Exception ex){throw new AssertionError(ex);} count = before + 1; }; Thread a = new Thread(job), b = new Thread(job); a.start(); b.start(); a.join(); b.join(); return count; }",
    ].join('\n'),
    preview: { expect: "1/2",
      code: "show(split(0), 0 + 1 + 1);" },
    change: { expect: "6/7",
      code: "show(split(5)); count = 5; Object lock = new Object(); Runnable add = () -> { synchronized(lock) {count++;} }; Thread a = new Thread(add), b = new Thread(add); a.start(); b.start(); a.join(); b.join(); show(count);" },
    scope: "人工在读与写之间放栅栏，稳定重现题设交错，非靠重复运行 count++ 碰运气；另跑同锁更新。"
  },
  {
    id: "J22-3",
    anchor: "甲取得锁，查看库存",
    question: "类 Counter 的两个实例各用自己的 synchronized 实例方法，去修改同一个 static int total。两个实例方法会共用一把锁吗？把它们改成同一个类里的 static synchronized 方法呢？",
    members: [
      "static class Stock { int left = 1; synchronized boolean take(){if (left == 0) return false; left--; return true;} }",
      "static class Counter { static int total; synchronized boolean instance(){total++; return Thread.holdsLock(this) && !Thread.holdsLock(Counter.class);} static synchronized boolean shared(){total++; return Thread.holdsLock(Counter.class);} }",
    ].join('\n'),
    preview: { expect: "1/0/1",
      code: "Stock s = new Stock(); AtomicInteger success = new AtomicInteger(); Runnable job = () -> { if(s.take()) success.incrementAndGet(); }; Thread a = new Thread(job), b = new Thread(job); show(s.left); a.start(); b.start(); a.join(); b.join(); show(s.left, success.get());" },
    change: { expect: "true/true/true/true",
      code: "Counter a = new Counter(), b = new Counter(); show(a != b, a.instance(), b.instance(), Counter.shared());" },
    scope: "观察库存和成功领取的人数，不要求特定线程获胜。Thread.holdsLock 直接核对同步对象。"
  },
  {
    id: "J23-1",
    anchor: "context.set(\"A01\");",
    question: "单线程池里，甲把订单号写进 ThreadLocal，任务结束时没清理。乙没设置订单号就读取。把线程池改成多线程，就能保证乙读不到甲的订单号吗？",
    members: [
      "static ThreadLocal<String> context = new ThreadLocal<>();",
      "static String second(boolean clean) throws Exception { ExecutorService pool = Executors.newSingleThreadExecutor(); try {pool.submit(() -> {try {context.set(\"A01\"); show(context.get());} finally {if(clean) context.remove();}}).get(); return pool.submit(context::get).get();} finally {pool.shutdownNow();} }",
    ].join('\n'),
    preview: { expect: "A01/null",
      code: "show(second(true));" },
    change: { expect: "A01/A01/A01/null",
      code: "show(second(false)); show(second(true));" },
    scope: "复现同一工作线程被复用时的差异。扩大线程池并不承诺每次在不同线程运行。",
    alternative: { expect: "A01/A01",
      code: "show(second(false));" }
  },
  {
    id: "J23-2",
    anchor: "修改前",
    question: "余额只有 1。两个线程都读到 1，随后各调用一次 compareAndSet(1, 0)，中间没人充值。它们能同时扣款成功吗？",
    preview: { expect: "2/0/2/1/0/1/1/1/2",
      code: "int pending = 2, done = 0; Object lock = new Object(); synchronized(lock) { show(pending, done, pending+done); pending--; show(pending, done, pending+done); done++; show(pending, done, pending+done); }" },
    change: { expect: "1/0/-1",
      code: "AtomicInteger balance = new AtomicInteger(1), ok = new AtomicInteger(); CountDownLatch reads = new CountDownLatch(2); Runnable pay = () -> {int old = balance.get(); reads.countDown(); try {reads.await();} catch(InterruptedException e){throw new AssertionError(e);} if(old == 1 && balance.compareAndSet(old,0)) ok.incrementAndGet();}; Thread a = new Thread(pay), b = new Thread(pay); a.start(); b.start(); a.join(); b.join(); show(ok.get(), balance.get()); balance.set(1); int x = balance.get(), y = balance.get(); if(x>0) balance.decrementAndGet(); if(y>0) balance.decrementAndGet(); show(balance.get());" },
    scope: "第一组在临界区内部观察三次状态，并非外部成功读到了锁内的中间值。第二组用两条线程先读后竞争更新。"
  },
  {
    id: "J23-3",
    anchor: "supplyAsync(() -> 20, executor)",
    question: "两项独立查询各需 2 秒和 3 秒，合并另需 1 秒。假设资源充足、忽略其他开销，并发启动和第一项结束才启动第二项分别多久？",
    members: [
      "static CompletableFuture<String> write(int n, Executor executor){return CompletableFuture.supplyAsync(() -> \"完成：\" + n, executor);}",
    ].join('\n'),
    preview: { expect: "20/21/完成：21",
      code: "try(ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) { var source = CompletableFuture.supplyAsync(() -> 20, executor); var next = source.thenApply(n -> n + 1); var report = next.thenCompose(n -> write(n,executor)); show(source.join(), next.join(), report.join()); }" },
    change: { expect: "4/6",
      code: "int a = 2, b = 3, merge = 1; show(Math.max(a,b) + merge, a + b + merge);" },
    scope: "真正提交和等待异步任务；耗时题按题目假设计算，不是机器实测耗时。"
  },
  {
    id: "J24-1",
    anchor: "\"hi\" 后面直接写 \"ok\"",
    question: "协议把正文的 UTF-8 字节数写在头部。发送“猫A”，其中“猫”占 3 字节，A 占 1 字节。若头部误用字符串长度 2，接收方按长度取正文，哪一步先错？",
    members: [
      "static List<String> lines(String a, String b) throws Exception { try (ServerSocket listener = new ServerSocket(0, 1, InetAddress.getLoopbackAddress()); Socket client = new Socket(listener.getInetAddress(), listener.getLocalPort()); Socket peer = listener.accept()) {peer.setSoTimeout(3000); OutputStream out = client.getOutputStream(); out.write(a.getBytes(StandardCharsets.UTF_8)); out.write(b.getBytes(StandardCharsets.UTF_8)); client.shutdownOutput(); return new BufferedReader(new InputStreamReader(peer.getInputStream(),StandardCharsets.UTF_8)).lines().toList();} }",
    ].join('\n'),
    preview: { expect: "[hiok]/[hi, ok]",
      code: "show(lines(\"hi\",\"ok\"), lines(\"hi\\n\",\"ok\\n\"));" },
    change: { expect: "2/4/2/2/MalformedInputException",
      code: "String message = \"猫A\"; Charset utf = StandardCharsets.UTF_8; byte[] data = message.getBytes(utf); ByteArrayInputStream in = new ByteArrayInputStream(data); byte[] head = in.readNBytes(message.length()); show(message.length(), data.length, head.length, in.available()); try {utf.newDecoder().decode(ByteBuffer.wrap(head));} catch(MalformedInputException e){show(e.getClass().getSimpleName());}" },
    scope: "TCP 仅绑定本机回环地址。错报长度用同一组 UTF-8 字节复演，不依赖 TCP 如何分段。"
  },
  {
    id: "J24-2",
    anchor: "incoming.getOffset()",
    question: "数组原来是 ABCDEF。从下标 2 开始收到两个字节 XY，整段转成文字和只读本次数据各得到什么？",
    members: [
      "static DatagramPacket read(byte[] buffer, String text) throws Exception { return read(buffer,text,2); }",
      "static DatagramPacket read(byte[] buffer, String text, int offset) throws Exception { InetAddress loop = InetAddress.getLoopbackAddress(); try (DatagramSocket reader = new DatagramSocket(0,loop); DatagramSocket writer = new DatagramSocket(0,loop)) {reader.setSoTimeout(3000); byte[] data = text.getBytes(StandardCharsets.UTF_8); writer.send(new DatagramPacket(data,data.length,loop,reader.getLocalPort())); DatagramPacket pkt = new DatagramPacket(buffer,offset,buffer.length-offset); reader.receive(pkt); return pkt;} }",
      "static String decode(DatagramPacket packet){return new String(packet.getData(), packet.getOffset(), packet.getLength(), StandardCharsets.UTF_8);}",
    ].join('\n'),
    preview: { expect: "2/6/8/你好",
      code: "DatagramPacket incoming = read(new byte[32],\"你好\"); show(incoming.getOffset(), incoming.getLength(), incoming.getOffset() + incoming.getLength(), decode(incoming));" },
    change: { expect: "ABXYEF/XY/AB",
      code: "byte[] data = \"ABCDEF\".getBytes(StandardCharsets.UTF_8); DatagramPacket in = read(data,\"XY\"); show(new String(data, StandardCharsets.UTF_8), decode(in), new String(data,0,2,StandardCharsets.UTF_8));" },
    scope: "UDP 只在回环地址收发。先写入历史数据再检查接收范围。",
    alternative: { expect: "0/6/6/你好",
      code: "DatagramPacket pkt = read(new byte[32],\"你好\",0); show(pkt.getOffset(),pkt.getLength(),pkt.getOffset()+pkt.getLength(),decode(pkt));" }
  },
  {
    id: "J24-3",
    anchor: "GET /course",
    question: "某接口明确约定，删除成功时返回 204，不提供正文。客户端一拿到响应就要求从正文解析出一个对象，否则显示“操作失败”。这条判断错在哪里？",
    members: [
      "static void request(String... paths) throws Exception { var server = com.sun.net.httpserver.HttpServer.create(new InetSocketAddress(\"127.0.0.1\",0),0); CountDownLatch release = new CountDownLatch(1); server.createContext(\"/\", http -> { try { String path = http.getRequestURI().getPath(); if(path.equals(\"/slow\")) { try {release.await(4,TimeUnit.SECONDS);} catch(InterruptedException e){Thread.currentThread().interrupt();} } else if(path.equals(\"/delete\")) http.sendResponseHeaders(204,-1); else { byte[] data = \"你好HTTP\".getBytes(StandardCharsets.UTF_8); boolean ok = path.equals(\"/course\"); http.sendResponseHeaders(ok ? 200 : 404, ok ? data.length : -1); if(ok) http.getResponseBody().write(data); } } finally {http.close();} }); server.start(); try { HttpClient c = HttpClient.newBuilder().proxy(HttpClient.Builder.NO_PROXY).build(); for (String path : paths) { var r = HttpRequest.newBuilder(URI.create(\"http://127.0.0.1:\" + server.getAddress().getPort() + path)).timeout(Duration.ofMillis(path.equals(\"/slow\") ? 250 : 3000)); if (path.equals(\"/delete\")) r.DELETE(); try {var res = c.send(r.build(), HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8)); show(res.statusCode()); if(res.statusCode() == 200) show(res.body()); if(res.statusCode() == 204) show(res.body().isEmpty());} catch(HttpTimeoutException timeout){show(\"超时\");} } } finally { release.countDown(); server.stop(0); } }",
    ].join('\n'),
    preview: { expect: "200/你好HTTP/404/超时",
      code: "request(\"/course\", \"/missing\", \"/slow\");" },
    change: { expect: "204/true",
      code: "request(\"/delete\");" },
    scope: "HTTP 服务仅在回环地址和随机端口短期开启，特意阻塞一个响应制造超时；204 分支不操作真实数据。"
  },
  {
    id: "J25-1",
    anchor: "Task old = new Task(1, \" 复习变量 \", false);",
    question: "两条记录的编号都是 7，标题分别是“阅读”和“跑步”。都通过了构造检查，直接按编号放入同一张映射表会怎样？",
    preview: { expect: "1/复习变量/false/1/true/false",
      code: "Task old = new Task(1, \" 复习变量 \", false); show(old.id(), old.title(), old.done()); Task next = old.complete(); show(next.id(), next.done(), old.done());" },
    change: { expect: "1/阅读/跑步",
      code: "Map<Integer,Task> map = new HashMap<>(); Task a = new Task(7,\"阅读\",false), b = new Task(7,\"跑步\",false); map.put(a.id(),a); Task previous = map.put(b.id(),b); show(map.size(), previous.title(), map.get(7).title());" }
  },
  {
    id: "J25-2",
    anchor: "添加“理解集合”和“练习文件”",
    question: "已发出 1 到 5，删掉 2 和 5。按现有数量加一、最大编号加一和保存的下一个编号，会分别发出什么？",
    members: [
      "static List<Integer> ids(TaskBook b){return b.all().stream().map(Task::id).toList();}",
    ].join('\n'),
    preview: { expect: "[1, 2]/3/[2]/3/[2, 3]/4",
      code: "TaskBook book = new TaskBook(); book.add(\"理解集合\"); book.add(\"练习文件\"); show(ids(book), book.nextId()); book.remove(1); show(ids(book), book.nextId()); book.add(\"整理代码\"); show(ids(book), book.nextId());" },
    change: { expect: "[1, 3, 4]/4/5/6",
      code: "TaskBook b = new TaskBook(); for(int i=1;i<=5;i++) b.add(\"任务\"+i); b.remove(2); b.remove(5); List<Integer> list = ids(b); show(list, list.size() + 1, Collections.max(list) + 1, b.add(\"整理\").id());" }
  },
  {
    id: "J25-3",
    anchor: "book.complete(1)",
    question: "先取出唯一一条未完成任务存为 old，再在任务簿中完成它。读 old 的状态和重新筛选未完成任务，结果矛盾吗？",
    members: [
      "static List<Integer> pending(TaskBook book){return book.all().stream().filter(t -> !t.done()).map(Task::id).toList();}",
    ].join('\n'),
    preview: { expect: "true/false/1/2/true/false/1/2/[2]/1/2",
      code: "TaskBook book = new TaskBook(); book.add(\"甲\"); book.add(\"乙\"); for (int j=0;j<2;j++){book.complete(1); show(book.all().get(0).done(), book.all().get(1).done(), book.completed(), book.all().size());} show(pending(book), book.completed(), book.all().size());" },
    change: { expect: "false/true/0",
      code: "TaskBook b = new TaskBook(); Task old = b.add(\"阅读\"); b.complete(old.id()); show(old.done(), b.all().get(0).done(), pending(b).size());" },
    alternative: { expect: "true/false/1/2/true/true/2/2/[]/2/2",
      code: "TaskBook book = new TaskBook(); book.add(\"甲\"); book.add(\"乙\"); for (int j=1;j<=2;j++){book.complete(j); show(book.all().get(0).done(), book.all().get(1).done(), book.completed(), book.all().size());} show(pending(book), book.completed(), book.all().size());" }
  },
  {
    id: "J25-4",
    anchor: "add 写两个方法",
    question: "输入 rename 8 Java 复习 计划。先拆出命令，再拆出编号，每次只在第一处连续空白处分开。最后留下的标题是什么？如果只输入 rename 8 呢？",
    members: [
      "static void issue(TaskBook b, String command, int id){try {Main.execute(b,command);} catch(IllegalArgumentException ex){show(\"输入有误\");} show(b.all().get(id-1).display());}",
    ].join('\n'),
    preview: { expect: "1 [ ] 写两个方法/输入有误/1 [ ] 写两个方法/1 [ ] 方法与参数",
      code: "TaskBook b = new TaskBook(); issue(b,\"add 写两个方法\",1); issue(b,\"done abc\",1); issue(b,\"rename 1 方法与参数\",1);" },
    change: { expect: "8 [ ] Java 复习 计划/输入有误/8 [ ] Java 复习 计划",
      code: "TaskBook b = new TaskBook(); for(int i=1;i<=8;i++) b.add(\"任务\"+i); issue(b,\"rename 8 Java 复习 计划\",8); issue(b,\"rename 8\",8);" }
  },
  {
    id: "J25-5",
    anchor: "STAR-TASKS\\t1\\t3",
    question: "文件里两条任务的状态分别写成 false 和 flase。先用 Boolean.parseBoolean 转成布尔值，再检查结果，能发现第二项拼错了吗？",
    preview: { expect: "3/2 [x] 练习文件/3",
      code: "TaskBook b = TaskBook.decode(List.of(\"STAR-TASKS\\t1\\t3\", \"2\\ttrue\\t练习文件\")); show(b.nextId(), b.all().get(0).display(), b.add(\"整理\").id());" },
    change: { expect: "false/false/第3行格式错误/原任务",
      code: "TaskBook b = new TaskBook(); b.add(\"原任务\"); show(Boolean.parseBoolean(\"false\"), Boolean.parseBoolean(\"flase\")); try { b = TaskBook.decode(List.of(\"STAR-TASKS\\t1\\t3\", \"1\\tfalse\\t阅读\", \"2\\tflase\\t跑步\")); } catch(IllegalArgumentException ex){show(ex.getMessage());} show(b.all().get(0).title());" }
  },
  {
    id: "J25-6",
    anchor: "原有 10 项，内存里刚加了 1 项",
    question: "两个窗口都读到任务 A。甲新增 B 保存，乙没刷新就新增 C 保存。两次原子替换都成功，最后会有哪些任务？",
    members: [
      "static List<String> titles(Path path) throws IOException {return TaskStore.load(path).all().stream().map(Task::title).toList();}",
    ].join('\n'),
    preview: { expect: "10/10/11",
      code: "Path path = Path.of(\"data.tsv\"); TaskBook b = new TaskBook(); for(int i=1;i<=10;i++) b.add(\"任务\" + i); TaskStore.save(path,b); b.add(\"整理\"); show(titles(path).size()); Path temp = Files.writeString(Path.of(\"pending.tmp\"),b.encode()); show(titles(path).size()); Files.move(temp,path,StandardCopyOption.ATOMIC_MOVE); show(titles(path).size());" },
    change: { expect: "[A, B]/[A, C]",
      code: "Path path = Path.of(\"tasks.tsv\"); TaskBook old = new TaskBook(); old.add(\"A\"); TaskStore.save(path,old); TaskBook a = TaskStore.load(path), b = TaskStore.load(path); a.add(\"B\"); TaskStore.save(path,a); show(titles(path)); b.add(\"C\"); TaskStore.save(path,b); show(titles(path));" },
    scope: "真实写入临时目录、读回并替换。两个窗口用先后加载的两个任务簿演示；只代表此次测试的文件系统。"
  },
  {
    id: "J25-7",
    anchor: "只数已完成",
    question: "要求编号不复用。程序误用最大现存编号加一。已发 1、2、3，删除 2 后新增能测出问题吗？",
    preview: { expect: "1/2/3",
      code: "TaskBook b = new TaskBook(); for (String title : List.of(\"甲\",\"乙\",\"丙\")) b.add(title); b.complete(1); show(b.completed(), b.all().stream().filter(t -> !t.done()).count(), b.all().size());" },
    change: { expect: "4/4/3/4",
      code: "for(int id : List.of(2,3)){TaskBook b = new TaskBook(); for (String title : List.of(\"甲\",\"乙\",\"丙\")) b.add(title); b.remove(id); int fake = b.all().stream().mapToInt(Task::id).max().orElseThrow() + 1; show(fake, b.add(\"丁\").id());}" }
  },
  {
    id: "J25-8",
    anchor: "第一次：add 复习集合",
    question: "在目录甲保存后退出，从目录乙启动同一个程序，只看到空列表。怎样判断是保存失败还是打开了另一个文件？",
    members: [
      "static String session(Path home, String input, String... file) throws Exception { Path java = Path.of(System.getProperty(\"java.home\"), \"bin\", File.separatorChar == '\\\\' ? \"java.exe\" : \"java\"); List<String> command = new ArrayList<>(List.of(java.toString(),\"-Dfile.encoding=UTF-8\",\"-Dstdout.encoding=UTF-8\",\"-cp\",Path.of(\"\").toAbsolutePath().toString(),\"Main\")); command.addAll(List.of(file)); Process child = new ProcessBuilder(command).directory(home.toFile()).redirectErrorStream(true).start(); try {try (OutputStream out = child.getOutputStream()){out.write(input.getBytes(StandardCharsets.UTF_8));} if(!child.waitFor(5,TimeUnit.SECONDS)) throw new AssertionError(\"command timeout\"); String result = new String(child.getInputStream().readAllBytes(),StandardCharsets.UTF_8); if(child.exitValue()!=0) throw new AssertionError(result); return result; } finally {if(child.isAlive()) child.destroyForcibly();} }",
    ].join('\n'),
    preview: { expect: "2/true/2",
      code: "Path dir = Files.createDirectory(Path.of(\"a\")); String first = session(dir,\"add 复习集合\\ndone 1\\nquit\\n\"); String second = session(dir,\"list\\nquit\\n\"); show(first.lines().filter(\"已保存\"::equals).count(), second.lines().anyMatch(\"1 [x] 复习集合\"::equals), TaskStore.load(dir.resolve(\"tasks.tsv\")).nextId());" },
    change: { expect: "false/true/true/2",
      code: "Path a = Files.createDirectory(Path.of(\"first\")), b = Files.createDirectory(Path.of(\"second\")); Path target = a.resolve(\"tasks.tsv\").toAbsolutePath(); session(a,\"add 复习集合\\ndone 1\\nquit\\n\"); show(target.equals(b.resolve(\"tasks.tsv\").toAbsolutePath()), session(b,\"list\\nquit\\n\").lines().anyMatch(\"暂无任务\"::equals), session(b,\"list\\nquit\\n\",target.toString()).lines().anyMatch(\"1 [x] 复习集合\"::equals), TaskStore.load(target).nextId());" },
    scope: "实际分进程运行下载项目的 Main，分别检查默认相对路径和指定旧文件的绝对路径。"
  },
  {
    id: "J26-1",
    anchor: "@Track(\"practice\") class Session {}",
    question: "一个注解只能写在方法上，保留策略为 CLASS。写在方法上能编译，用反射却读不到。把它挪到类上有用吗？",
    members: [
      "@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Track { String value(); }",
      "@Track(\"practice\") static class Session {} static class Other {}",
      "@Retention(RetentionPolicy.CLASS) @Target(ElementType.METHOD) @interface ClassOnly {}",
      "@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Visible {}",
      "@ClassOnly @Visible public static void sample(){}",
    ].join('\n'),
    preview: { expect: "practice/null",
      code: "show(Session.class.getAnnotation(Track.class).value(), Other.class.getAnnotation(Track.class));" },
    change: { expect: "false/true",
      code: "Method method = Sample.class.getMethod(\"sample\"); show(method.isAnnotationPresent(ClassOnly.class), method.isAnnotationPresent(Visible.class));" },
    reject: [
      { expect: "annotation.type.not.applicable", code: "@ClassOnly class NotMethod {}" },
    ]
  },
  {
    id: "J26-2",
    anchor: "s.add(5)",
    question: "类里只有一个公开方法 score(int)。先用 Integer.class 查找，再打算传入整数 8。程序能进入方法体吗？",
    members: [
      "static class Score { int calls; public int add(int n){return n + 2;} public int score(int n){calls++; return n;} }",
    ].join('\n'),
    preview: { expect: "7/7/Integer",
      code: "Score s = new Score(); Method m = Score.class.getMethod(\"add\",int.class); Object result = m.invoke(s,5); show(s.add(5), result, result.getClass().getSimpleName());" },
    change: { expect: "NoSuchMethodException/0/8/1",
      code: "Score s = new Score(); try{Score.class.getMethod(\"score\",Integer.class).invoke(s,8);} catch(NoSuchMethodException e){show(e.getClass().getSimpleName(), s.calls);} show(Score.class.getMethod(\"score\",int.class).invoke(s,Integer.valueOf(8)), s.calls);" }
  },
  {
    id: "J27-1",
    anchor: "describe(8)",
    question: "switch 先匹配正整数，再匹配其余 Integer，最后写 default，没有 case null。分别传入 0 和 null，它们都会走默认分支吗？",
    members: [
      "static String describe(Object o) {return switch(o){case Integer n when n < 0 -> \"页数无效\"; case Integer n -> \"页数：\" + n; case String s -> \"说明：\" + s; case null -> \"未填写\"; default -> \"不支持的类型\";};}",
      "static String revised(Object o) {return switch(o){case Integer n when n < 0 -> \"页数无效\"; case Integer n -> \"页数：\" + n; case String s -> \"说明：\" + s; default -> \"不支持的类型\";};}",
      "static String withoutNull(Object o) {return switch(o){case Integer n when n > 0 -> \"正整数\"; case Integer n -> \"其余整数\"; default -> \"其他\";};}",
    ].join('\n'),
    preview: { expect: "页数：8/说明：8/页数无效/未填写",
      code: "show(describe(8), describe(\"8\"), describe(-1), describe(null));" },
    change: { expect: "其余整数/NullPointerException/未填写",
      code: "show(withoutNull(0)); try {show(withoutNull(null));} catch(NullPointerException ex){show(ex.getClass().getSimpleName());} show(describe(null));" },
    alternative: { expect: "页数：8/说明：8/页数无效/NullPointerException",
      code: "show(revised(8),revised(\"8\"),revised(-1)); try {show(revised(null));}catch (NullPointerException ex) {show(ex.getClass().getSimpleName());}" }
  },
];
