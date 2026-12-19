// One short, executable counterexample or trace per lesson. Wrapped in a Java class by verify-java-recall.mjs.
export const recallCases = {
  "J01": {
    prompt: "依次调用 println(\"甲\")、println()、print(\"乙\")。乙在第几行？如果只把第一个调用改成 print，乙会移到哪里？",
    reasoning: "原来甲后换行，第二次又换行，第二行是空行，乙在第三行。改动后，第二次调用负责结束甲所在的行，乙在第二行。源码写了几行并不能决定输出行数。",
    body: String.raw`var buf=new ByteArrayOutputStream(); var out=new PrintStream(buf,true,StandardCharsets.UTF_8);out.println("甲"); out.println(); out.print("乙"); show(buf.toString(StandardCharsets.UTF_8).replace(System.lineSeparator(),"|"));buf.reset();out.print("甲");out.println();out.print("乙");show(buf.toString(StandardCharsets.UTF_8).replace(System.lineSeparator(),"|"));`,
    expected: "甲||乙 甲|乙"
  },
  "J05": {
    prompt: "在 main 内依次写 int n; { n = 4; } System.out.println(n);。能打印吗？如果只把 int n; 移到内层左大括号之后呢？",
    reasoning: "原来 n 在外层声明，内层只是给它赋值，返回外层仍可读到 4。移动声明后，n 的范围止于内层右大括号；打印处找不到这个名字。第二种不是打印 0，而是编译失败。",
    body: String.raw`int n; { n=4; } show(n);`,
    expected: "4"
  },
  "J06": {
    prompt: "int n = 3; String label = \"\" + n; 随后给 n 重新赋值为 5。打印 label + (n + 1) 和 label + n + 1，哪一处分组改变了结果？",
    reasoning: "label 在赋值那一刻就已经是文字 \"3\"，不是一条等着执行的算式。括号里的 5 和 1 先相加得到 6，接成 \"36\"。不加括号时先拼出 \"35\"，再接 1 得 \"351\"。",
    body: String.raw`int n=3; String label=""+n;n=5;show(label+(n+1),label+n+1);`,
    expected: "36 351"
  },
  "J07": {
    prompt: "两个 int 变量先执行 x = y;，再执行 y = y + 1;。现在 x 为 6、y 为 7。没有其他记录。能分别确定它们最初的值吗？请用两组起点检验。",
    reasoning: "x 的终值来自旧 y，因此旧 y 必为 6；第二句也与此相符。旧 x 在参与任何计算前就被改写。(2, 6) 和 (8, 6) 都先到 (6, 6)，再到 (6, 7)。不能据此认定旧 x 也是 6。",
    body: String.raw`for (int x : new int[] {2, 8}) { int y = 6; x = y; y = y + 1; show(x + ":" + y); }`,
    expected: "6:7 6:7"
  },
  "J08": {
    prompt: "从 int i = 2; 开始，先保存 int a = i++ + i * 4;。有人说乘法优先，所以右侧乘法用的是 2。a 和 i 各是多少？",
    reasoning: "乘法决定分组，式子读成 i++ + (i * 4)。加号的左操作数先求值，交出 2 并把 i 写成 3；右边此时才读 i，得到 12。a 是 14，i 是 3。不要把分组规则当成副作用的时间表。",
    body: String.raw`int i=2;int a=i++ + i*4;show(a,i);`,
    expected: "14 3"
  },
  "J03-1": {
    prompt: "从 100000000F 开始，相邻可表示值相差 8。连续六次每次加 1 并存回 float，与一次加 6 并存回，结果相同吗？",
    reasoning: "每次加 1 都离原来的刻度更近，第一次就被舍回去，后五次仍从一亿开始。一次加 6 时，离下一格 100000008 只差 2，反而舍入到它。不要把每次被舍去的 1 当成暗中累积的小数。",
    body: String.raw`float f=100000000F,g=f;for(int i=0;i<6;i++)f=f+1;g=g+6;show((int)f,(int)g);`,
    expected: "100000000 100000008"
  },
  "J03-2": {
    prompt: "两个 long 变量分别接收 9 / 4 * 10L 和 9 * 10L / 4。两个式子都有 L，结果为什么还不同？第二种保留了完整小数吗？",
    reasoning: "第一种先按 int 做 9 / 4 得 2，再乘 10L 得 20。第二种先按 long 得 90，再用整数除法得到 22，仍舍去了 0.5。L 扩大整数范围，不会把整数除法变成浮点除法。",
    body: String.raw`long a=9/4*10L,b=9*10L/4;show(a,b);`,
    expected: "20 22"
  },
  "J03-3": {
    prompt: "一台传感器把 int 读数直接转成 byte 发送。接收方只看到 −126，能断定原数是负数吗？如果发送前限制为 0 至 255 呢？",
    reasoning: "不能。−126 和 130 相差 256，保留下来的低 8 位相同，按 byte 都读成 −126。限制在 0 到 255 后，每组低 8 位只对应一个候选，负值加 256，原数只能是 130。",
    body: String.raw`byte a=(byte)-126,b=(byte)130;show(a,b,b+256);`,
    expected: "-126 -126 130"
  },
  "J04-1": {
    prompt: "两台扫描器分别读取固定文本 \"   \" 和 \"2.5 7\"。两者的 hasNextInt() 都为假。怎样在不触发异常的情况下分清它们，并取出第二份输入中的有效整数？",
    reasoning: "只含空白的输入找不到下一个词，hasNext() 为假；第二份还有词，hasNext() 为真。用 next() 取走 \"2.5\"，再查 hasNextInt() 为真，nextInt() 才会交回 7。再次探测不能代替移走坏项。",
    body: String.raw`try(var a=new Scanner("   ");var b=new Scanner("2.5 7")){show(a.hasNextInt(),a.hasNext(),b.hasNextInt(),b.hasNext(),b.next(),b.hasNextInt(),b.nextInt());}`,
    expected: "false false false true 2.5 true 7"
  },
  "J04-2": {
    prompt: "String row = \"  +07  \"; 单独调用 row.strip(); 再执行 Integer.parseInt(row) 能成功吗？只改使用返回值的方式，怎样保留原始输入又得到整数？",
    reasoning: "strip 返回清理结果，不改原文。忽略返回值，传入的仍有空格，转换失败。用 Integer.parseInt(row.strip())，内层返回 \"+07\"，外层按十进制得到 7，row 的长度仍为 7。",
    body: String.raw`String row="  +07  ";row.strip();try{Integer.parseInt(row);}catch(NumberFormatException e){show(e.getClass().getSimpleName());}show(Integer.parseInt(row.strip()),row.length());`,
    expected: "NumberFormatException 7 7"
  },
  "J04-3": {
    prompt: "固定文本分别为 \"8\"、\"8\\n\"、\"8 \\n\"。各自先调用一次 nextInt()，再问 hasNextLine()。哪几份还能读行？能读到的内容长度各是多少？",
    reasoning: "第一份读完 8 就到了末尾，没有下一行可读。第二份还剩一个行结束符，可以读到长度为 0 的剩余行。第三份先剩一个空格再到行尾，读回的长度为 1。换行本身不计入长度。",
    body: String.raw`for(String text:List.of("8","8\n","8 \n")){try(var scan=new Scanner(text)){scan.nextInt();if(scan.hasNextLine())show(scan.nextLine().length());else show(false);}}`,
    expected: "false 0 1"
  },
  "J05-1": {
    prompt: "写成 if (paid) if (enough) fee = 0; else fee = 5;，fee 初始为 9。paid 为假时 fee 是几？怎样改括号才能让这句 else 处理未付款？",
    reasoning: "else 默认配给内层 if。paid 为假，整个内层判断都跳过，fee 仍是 9。将 if (enough) fee = 0; 单独包在外层 if 的大括号内，右大括号之后再写 else fee = 5;，未付款时才会改成 5。",
    body: String.raw`boolean paid=false,enough=true;int fee=9;if(paid)if(enough)fee=0;else fee=5;show(fee);if(paid){if(enough)fee=0;}else fee=5;show(fee);`,
    expected: "9 5"
  },
  "J05-2": {
    prompt: "int attempts = 0; boolean ok = true; 求 ok || ++attempts > 0 后，结果和 attempts 各是什么？换成单个 |，从初始状态重做，哪一项改变？",
    reasoning: "|| 左边已为真，右边不执行，得到 true，计数仍为 0。单个 | 对 boolean 两侧都求值，右边先把计数改到 1，比较也为真，最终仍为 true。只观察条件结果会漏掉一次更新。",
    body: String.raw`int attempts=0;boolean ok=true;show(ok||++attempts>0,attempts);attempts=0;show(ok|++attempts>0,attempts);`,
    expected: "true 0 true 1"
  },
  "J05-3": {
    prompt: "int s = 0; 冒号式 switch 按顺序写 case 1: s += 1; default: s += 2; case 3: s += 4; break;。分别从输入 1、2、3 开始，s 各是多少？",
    reasoning: "输入 1 从第一处进入，没有 break，依次加 1、2、4 得 7。输入 2 没匹配的 case，从 default 开始，继续加到 6。输入 3 能直接匹配，跳过前面的 default 得 4。default 并不只能写在最后。",
    body: String.raw`for(int x=1;x<=3;x++){int s=0;switch(x){case 1:s+=1;default:s+=2;case 3:s+=4;break;}show(s);}`,
    expected: "7 6 4"
  },
  "J06-1": {
    prompt: "用 while (in.hasNextInt()) 读一串整数。循环体依次执行 sum += in.nextInt(); 和 in.nextInt();，sum 初始为 0。固定输入是 \"4 5 6\"，能正常算完总和吗？",
    reasoning: "第一次入口检查只保证下一个 4 可读。加 4 后又读走 5 却没累加。第二轮加 6 后 sum 是 10，第二次读取已没有元素，抛出 NoSuchElementException。应每轮只取一项，最终为 15。",
    body: String.raw`int sum=0;try(var in=new Scanner("4 5 6")){while(in.hasNextInt()){sum+=in.nextInt();in.nextInt();}}catch(NoSuchElementException e){show(sum,e.getClass().getSimpleName());}sum=0;try(var in=new Scanner("4 5 6")){while(in.hasNextInt()){sum+=in.nextInt();}}show(sum);`,
    expected: "10 NoSuchElementException 15"
  },
  "J06-2": {
    prompt: "int i 和计数器 k 声明在循环外，k 初值 0。for (i=0; i<5; i++) 中，先判断 i==2 就 break，否则 k++。只把 break 改成 continue，退出后的 i 和 k 怎样变化？",
    reasoning: "原来只有 0、1 使 k 加一，i=2 时直接跳出，得到 i=2、k=2。换成 continue，2 仍跳过计数，但更新后 3、4 还能计入；最后一次检查 i=5 失败，k=4。",
    body: String.raw`int i,k=0;for(i=0;i<5;i++){if(i==2)break;k++;}show(i,k);k=0;for(i=0;i<5;i++){if(i==2)continue;k++;}show(i,k);`,
    expected: "2 2 5 4"
  },
  "J06-3": {
    prompt: "外层 r 从 1 到 4，内层 c 从 1 到 r。每次先检查 c == 3 就 break，否则印一个点；内层结束后总是换行。一共印几个点？第 4 行还会开始吗？",
    reasoning: "第 1、2 行分别印 1、2 个点。第 3 行走到 3 时先退出内层，只有 2 个点。外层继续，第 4 行仍从 1 开始，也印 2 个点。共 7 个点、4 次换行；若误当成退出两层会漏掉最后一行。",
    body: String.raw`int dots=0,lines=0;for(int r=1;r<=4;r++){for(int c=1;c<=r;c++){if(c==3)break;dots++;}lines++;}show(dots,lines);`,
    expected: "7 4"
  },
  "J07-1": {
    prompt: "方法 tag(int n) 先用 print 输出 n，再返回 n+1。执行 System.out.println(tag(tag(2)));。从左到右屏幕显示哪些数字？一共几次换行？",
    reasoning: "为得到外层 tag 的输入，先调用内层：打印 2，返回 3。外层打印 3，返回 4。最外面的 println 才打印 4 并换行。因此一行连着显示 234，只有最后一次换行。",
    members: String.raw`static ByteArrayOutputStream trace=new ByteArrayOutputStream();static PrintStream screen=new PrintStream(trace,true,StandardCharsets.UTF_8);static int tag(int n){screen.print(n);return n+1;}`,
    body: String.raw`screen.println(tag(tag(2)));String text=trace.toString(StandardCharsets.UTF_8);show(text.strip(),text.chars().filter(c->c=='\n').count());`,
    expected: "234 1"
  },
  "J07-2": {
    prompt: "只有 f(int, double) 和 f(double, int) 两个重载。调用 f(1, 2) 能编译吗？若只能改第一个实参的写法，怎样明确选第二个版本？",
    reasoning: "第一个版本要把第二个参数拓宽，第二个版本要把第一个参数拓宽。两个候选各有一个位置更具体，谁也不能全面胜出，原调用有歧义。改成 f(1.0, 2)，double 不会自动缩为 int，只剩第二个版本。",
    members: String.raw`static String f(int a,double b){return "first";}static String f(double a,int b){return "second";}`,
    body: String.raw`show(f(1.0,2));`,
    expected: "second"
  },
  "J07-3": {
    prompt: "定义 f(0)=1，正整数时 f(n)=2*f(n-1)+1。只把出口的 1 改成 2，f(3) 会比原来多多少？为什么不能只加一？",
    reasoning: "旧的返回顺序为 1、3、7、15，新的为 2、5、11、23。每层两边都加 1，差值没被这次加法改变，但乘 2 后会翻倍。出口差 1，经过三层变成差 8。",
    members: String.raw`static int f(int n,int base){return n==0?base:2*f(n-1,base)+1;}`,
    body: String.raw`int a=f(3,1),b=f(3,2);show(a,b,b-a);`,
    expected: "15 23 8"
  },
  "J08-1": {
    prompt: "数组 int[] a = {2, 4}; 先执行 for (int x : a) { x += 1; }，再执行 a[1] += 1;。最后两格是什么？两处 += 的写回位置相同吗？",
    reasoning: "增强 for 把当前元素的整数值交给临时变量 x。更新 x 没写回数组，第一轮后两格仍是 2、4。随后左边明确是 a[1]，第二格从 4 改为 5，最终为 2、5。",
    body: String.raw`int[] a={2,4};for(int x:a){x+=1;}a[1]+=1;show(a[0],a[1]);`,
    expected: "2 5"
  },
  "J08-2": {
    prompt: "有三行已录入的成绩，依次是空数组、[30, 30]、[90]。要求每人权重一样。若跳过空行后直接把两个行均值平均，会得到多少？正确的结果呢？",
    reasoning: "两行均值为 30 和 90，再平均得到 60，相当于每行一票，最后一人占了半数权重。改按人计数，空行贡献 0 人，总分 150、人数 3，平均 50。不能用空行补一个零分。",
    body: String.raw`int[][] a={{},{30,30},{90}};int total=0,n=0,rows=0;double means=0;for(int[] row:a){if(row.length==0)continue;int sum=0;for(int x:row)sum+=x;total+=sum;n+=row.length;means+=(double)sum/row.length;rows++;}show(means/rows,(double)total/n);`,
    expected: "60.0 50.0"
  },
  "J08-3": {
    prompt: "升序整数数组 [4, 7, 9] 分别查 2 和 12，Arrays.binarySearch 各返回多少？怎样仅凭负返回值知道是在最前面还是最后面插入？",
    reasoning: "2 应放在下标 0 之前，插入点为 0，返回 −1。12 应放在三项之后，插入点为 3，返回 −4。对负结果 r 求 -r - 1 就能得到插入点。3 可以是插入边界，却不是当前可读的下标。",
    body: String.raw`int[] a={4,7,9};int p=Arrays.binarySearch(a,2),q=Arrays.binarySearch(a,12);show(p,q,-p-1,-q-1);`,
    expected: "-1 -4 0 3"
  },
  "J09-1": {
    prompt: "规定只取最后一个 / 之后的文字，末尾是 / 就保留空结果。对 \"a/b/\"、\"abc\"、\"/Z\" 统一执行 s.substring(s.lastIndexOf('/') + 1)，三次返回什么？",
    reasoning: "末尾斜线在 3，从 4 即字符串长度起截，得到空串。第二次查找返回 −1，起点归零得到 \"abc\"。第三次斜线在 0，从 1 起得到 \"Z\"。没有斜线和斜线在末尾不是同一种情况。",
    body: String.raw`for(String s:List.of("a/b/","abc","/Z"))show("["+s.substring(s.lastIndexOf('/')+1)+"]");`,
    expected: "[] [abc] [Z]"
  },
  "J09-2": {
    prompt: "把三个条目 \"\"、\"甲\"、\"乙\" 用 / 连接，空条目也占位置。若每次只在 builder.length() > 0 时先加 /，实际得到什么？改看哪个量才正确？",
    reasoning: "第一项是空串，处理过它后长度仍为 0，写甲时漏了第一个分隔符，结果为 \"甲/乙\"。按已处理的条数判断，从下标 1 起都先写 /，正确结果是 \"/甲/乙\"。开头的 / 表示前面有一项空内容。",
    body: String.raw`String[] a={"","甲","乙"};StringBuilder b=new StringBuilder(),c=new StringBuilder();for(int i=0;i<a.length;i++){if(b.length()>0)b.append('/');b.append(a[i]);if(i>0)c.append('/');c.append(a[i]);}show(b,c);`,
    expected: "甲/乙 /甲/乙"
  },
  "J09-3": {
    prompt: "要向最多容纳 6 个 UTF-8 字节的字段写入 \"中😀A\" 的最长前缀，不能跳字或拆码点。能保留什么？若上限改成 7，substring 的终点又是多少？",
    reasoning: "中占 3 字节，再接 😀 需 4 字节，共 7。预算为 6 时只能保留中，不能越过表情另取 A。预算为 7 时正好保留中和 😀，它们在 Java 中占 1+2 个单元，终点为 3。",
    body: String.raw`String s="中😀A";for(int limit:new int[]{6,7}){int i=0;while(i<s.length()){int n=s.offsetByCodePoints(i,1);if(s.substring(0,n).getBytes(StandardCharsets.UTF_8).length>limit)break;i=n;}show(s.substring(0,i),i);}`,
    expected: "中 1 中😀 3"
  },
  "J10-1": {
    prompt: "计数器有实例字段 int total;。每次调用 next()，依次执行 int n=0; n++; total++; return n+total;。新建 a 和 b，依次调用 a.next()、a.next()、b.next()，分别返回多少？",
    reasoning: "两份 total 最初都是 0。每次 n 都从 0 增到 1，a 的 total 两次分别到 1、2，故返回 2、3。b 的 total 只增到 1，返回 2。若把 total 也改成每次从 0 开始的局部量，三次才会相同。",
    members: String.raw`static class Counter { int total; int next(){int n=0;n++;total++;return n+total;} }`,
    body: String.raw`Counter a=new Counter(),b=new Counter();show(a.next(),a.next(),b.next());`,
    expected: "2 3 2"
  },
  "J10-2": {
    prompt: "一只盒子有 int n=4;。Box(int n) 的方法体是 this.n += n;，Box() 的方法体是 this(3); n++;。分别执行 new Box() 和 new Box(2)，各自的 n 是多少？",
    reasoning: "第一只从无参入口转到有参入口，字段初始化为 4，加参数 3 得 7，回到无参入口再加 1 得 8。第二只独立初始化为 4，加 2 得 6，没有无参入口的后一步。一次转交不会再初始化一次字段。",
    members: String.raw`static class Box { int n=4; Box(int n){this.n+=n;} Box(){this(3);n++;} }`,
    body: String.raw`show(new Box().n,new Box(2).n);`,
    expected: "8 6"
  },
  "J10-3": {
    prompt: "a、b 起初指向同一名 40 分的学生。先保存 int old = b.score;，再把 a 传给方法。方法把收到的学生加 5 分，返回另一名 90 分的学生。调用者写 a = 方法返回值。old、a.score、b.score 各是多少？",
    reasoning: "old 在调用前已复制整数 40。加分写进原对象，b 仍指向它，读得 45。返回的引用只赋给 a，因此按题目顺序是 40、90、45。",
    members: String.raw`static class Student { int score; Student(int s){ score=s; } }
static Student revise(Student p){ p.score += 5; return new Student(90); }`,
    body: String.raw`Student a=new Student(40), b=a; int old=b.score; a=revise(a); show(old,a.score,b.score);`,
    expected: "40 90 45"
  },
  "J11-1": {
    prompt: "有两项分数 30、40。更新方法先检查第一项，合法就写入，再检查第二项，不合法直接返回 false。提交 60、101，返回值和两个字段分别是什么？如何保证两项一起成功或一起不动？",
    reasoning: "60 合法已写入。101 超过上限，第二项没写，返回 false，实际留下 60、40。应先检查两项都在范围内，通过后才写两项。重做同一次失败测试，应看到 false 和原来的 30、40。",
    members: String.raw`static class Pair {private int a=30,b=40; boolean bad(int x,int y){if(x<0||x>100)return false; a=x;if(y<0||y>100)return false;b=y;return true;} boolean both(int x,int y){if(x<0||x>100||y<0||y>100)return false;a=x;b=y;return true;} }`,
    body: String.raw`Pair p=new Pair(),q=new Pair();show(p.bad(60,101),p.a,p.b,q.both(60,101),q.a,q.b);`,
    expected: "false 60 40 false 30 40"
  },
  "J11-2": {
    prompt: "同一包中有两个独立顶层类。票类把票号存进 private int id=7;，提供 public int read(){return id;}，另有没写修饰符的 int row=3;。另一个类能读 ticket.row、ticket.id、ticket.read() 中的哪些？",
    reasoning: "同包可读没有访问修饰符的 row，拿到 3。另一个顶层类不属于票类的内部，不能直接读 private 的 id。公开方法可由它调用，方法体在票类里，有权读 id，所以能通过 read() 得到 7。",
    members: String.raw`static class Ticket {private int id=7; public int read(){return id;} int row=3;}`,
    body: String.raw`Ticket t=new Ticket();show(t.row,t.read());`,
    expected: "3 7"
  },
  "J11-3": {
    prompt: "同一类的 static int count 从 0 开始。无参构造器先 this(1); 再 count++;，有参构造器也 count++;。执行一次 new Pen() 再一次 new Pen(5)，实际创建几支笔，count 依次是多少？",
    reasoning: "第一次 new 只创建一支笔，有参入口和返回后的无参入口各加一次，count 是 2。第二支只走有参入口，变为 3。若想按笔计数，应只在两条路径都会且只会经过一次的位置递增。",
    members: String.raw`static class Pen {static int count; Pen(){this(1);count++;}Pen(int cap){count++;} }`,
    body: String.raw`new Pen();show(Pen.count);new Pen(5);show(Pen.count);`,
    expected: "2 3"
  },
  "J12-1": {
    prompt: "父类构造器把 P 记入日志；子类的实例初始化块记 I，子类有参构造器先 super(); 再记 A，无参构造器先 this(2); 再记 B。分别走无参入口和有参入口，日志各是什么？",
    reasoning: "无参入口转到有参入口，父类先记 P，子类的初始化块记 I，有参体记 A，退回无参体记 B，得 PIAB。直接走有参入口无处返回到 B，得 PIA。两次各自只有一个 I。",
    members: String.raw`static String log="";static class Base {Base(){log+="P";}}static class Child extends Base {{log+="I";} Child(int n){super();log+="A";}Child(){this(2);log+="B";} }`,
    body: String.raw`new Child();show(log);log="";new Child(2);show(log);`,
    expected: "PIAB PIA"
  },
  "J12-2": {
    prompt: "父类有 pick(Object)，子类重写它并新增 pick(String)。c 的声明类型和实际类型都是子类，Object t = \"甲\"。c.pick(t) 和 c.pick((String)t) 分别执行哪个版本？为什么对象没换，方法却可能不同？",
    reasoning: "第一次实参的静态类型是 Object，选中 Object 签名，运行子类的重写。第二次强转成功，表达式的类型是 String，两个重载都能接收，String 更具体，选子类的 String 版本。改变的是编译时提供给调用的信息。",
    members: String.raw`static class Parent { String pick(Object t){return "parent";} }
static class Child extends Parent { @Override String pick(Object t){return "child-object";} String pick(String t){return "child-string";} }`,
    body: String.raw`Child c=new Child(); Object t="甲"; show(c.pick(t),c.pick((String)t));`,
    expected: "child-object child-string"
  },
  "J12-3": {
    prompt: "坐标用 x、y 都相同表示相等，散列值写成 31*x+y。(1,32) 与 (2,1) 的散列值分别是多少？若把 equals 简化成只比较散列值，会发生什么？",
    reasoning: "第一对是 31+32=63，第二对是 62+1=63。坐标不同，按约定应判为不等。冲突本身允许发生，只比散列值才会把两点误合并；仍要逐项比 x、y。",
    members: String.raw`static final class Point { final int x,y;Point(int x,int y){this.x=x;this.y=y;}public boolean equals(Object o){return o instanceof Point p && x==p.x && y==p.y;}public int hashCode(){return 31*x+y;} }`,
    body: String.raw`Point a=new Point(1,32),b=new Point(2,1);show(a.hashCode(),b.hashCode(),a.equals(b),a.hashCode()==b.hashCode());`,
    expected: "63 63 false true"
  },
  "J13-1": {
    prompt: "抽象票机的 final 方法返回 next()+\"/\"+next()，next() 是抽象的。子类有整数实例字段 n，初值 0；每次 next() 返回 ++n。在同一台机器上连续调用两次模板，分别返回什么？",
    reasoning: "第一次从左到右调用两次 next()，n 先到 1 再到 2，拼成 1/2。方法结束不会重置字段。第二次接着得到 3/4。若只想同一个编号出现两次，要先调用一次把值存起来。",
    members: String.raw`abstract static class Machine {final String pair(){return next()+"/"+next();} abstract int next();}static class Ticket extends Machine {int n;int next(){return ++n;}}`,
    body: String.raw`Machine t=new Ticket();show(t.pair(),t.pair());`,
    expected: "1/2 3/4"
  },
  "J13-2": {
    prompt: "提醒器接收实现 Sender 的记录器，send 每被调一次就把消息放进一个字符串，并以分号收尾。业务规定只有天数小于 0 才 send(\"逾期\")。输入 0、−1、1，记录却是“逾期;逾期;”。这能证明是哪一个输入触发了多发吗？",
    reasoning: "按约定只应发送一次。两条相同消息只说明总数不符：可能把 0 也算逾期，也可能对 −1 发了两次。每次输入后分别读取记录，或让记录器保存每次对应的输入，才能区分。",
    members: String.raw`interface Sender {void send(String text);}static class Log implements Sender {String s="";int n;public void send(String t){s+=t+";";n++;}}`,
    body: String.raw`Log a=new Log(),b=new Log();Sender x=a,y=b;int m=0,n=0;for(int d:new int[]{0,-1,1}){if(d<=0)x.send("逾期");if(d<0){y.send("逾期");y.send("逾期");}if(d==0){m=a.n;n=b.n;}}show(a.s,b.s,m,n);`,
    expected: "逾期;逾期; 逾期;逾期; 1 0"
  },
  "J13-3": {
    prompt: "Root 提供默认 tag() 返回 R。Left 和 Right 都继承 Root，起初都没有重写。Box 同时实现两者，自己也没写 tag()。它能编译吗？若只有 Right 重写并返回 T 呢？",
    reasoning: "开始两条路径都来自 Root 的同一声明，没有二选一，得到 R。后来 Right 的声明比 Root 更具体，Left 没有独立的实现与之竞争，于是得到 T。若 Left 也独立重写，才产生平级冲突。",
    members: String.raw`interface Root {default String tag(){return "R";}}interface Left extends Root{} interface Right extends Root{} interface NewRight extends Root {default String tag(){return "T";}}static class A implements Left,Right{}static class B implements Left,NewRight{}`,
    body: String.raw`show(new A().tag(),new B().tag());`,
    expected: "R T"
  },
  "J14-1": {
    prompt: "旧版有 OPEN、DONE 两项，编码分别为 8、3。新版按 DONE、OPEN 的顺序声明，把 OPEN 的中文标签改为“待取”，仍保留编码。旧文件写着 8。按编码读取，得到的 name()、ordinal()、标签是什么？直接拿 8 当下标呢？",
    reasoning: "按业务编码找到 OPEN，名字仍是 OPEN，新顺序下位置为 1，标签是待取。values() 只有两项，合法下标是 0 和 1，按 8 取会越界。编码、名字、位置和显示文字是四种不同信息。",
    members: String.raw`enum State {DONE(3,"完成"),OPEN(8,"待取");final int code;final String label;State(int code,String label){this.code=code;this.label=label;}}`,
    body: String.raw`for(State s:State.values())if(s.code==8)show(s.name(),s.ordinal(),s.label);try{show(State.values()[8]);}catch(ArrayIndexOutOfBoundsException e){show(e.getClass().getSimpleName());}`,
    expected: "OPEN 1 待取 ArrayIndexOutOfBoundsException"
  },
  "J14-2": {
    prompt: "外层对象字段 n 为 2。在实例方法中先保存 int old=n; 和 int[] box={n};，再创建匿名对象，其 run 依次读 old、box[0]、Outer.this.n。调用 run 前执行 box[0]=5; n=9;。能编译吗？读到什么？",
    reasoning: "old 没有再赋值，box 也没有换数组，两个局部量都符合捕获条件。写的是数组格子和外层字段，不是局部引用本身。运行时依次读到旧整数 2、现有格子 5、现有字段 9。",
    members: String.raw`static class Outer {int n=2;void test(){int old=n;int[] box={n};Runnable r=new Runnable(){public void run(){show(old,box[0],Outer.this.n);}};box[0]=5;n=9;r.run();}}`,
    body: String.raw`new Outer().test();`,
    expected: "2 5 9"
  },
  "J14-3": {
    prompt: "record R(int[] a) 在构造时复制数组，访问器也返回副本，但没改写 equals。r 由 {3} 创建，用 r.a() 再建 s。r.equals(s) 和 Arrays.equals(r.a(),s.a()) 分别是什么？如何兼顾快照和按值比较？",
    reasoning: "两份内部数组不是同一个对象，自动比较按数组身份，前者为 false。两次取到的副本中都只有 3，逐项比较为 true。保留出入口复制，同时用 Arrays.equals 比内容，配套用 Arrays.hashCode，或换用具有内容相等语义的不可变组件。",
    members: String.raw`record R(int[] a){R{a=a.clone();}public int[] a(){return a.clone();}} record S(int[] a){S{a=a.clone();}public int[] a(){return a.clone();}public boolean equals(Object o){return o instanceof S s && Arrays.equals(a,s.a);}public int hashCode(){return Arrays.hashCode(a);}}`,
    body: String.raw`R r=new R(new int[]{3}),s=new R(r.a());S a=new S(r.a()),b=new S(a.a());show(r.equals(s),Arrays.equals(r.a(),s.a()),a.equals(b),a.hashCode()==b.hashCode());`,
    expected: "false true true true"
  },
  "J15-1": {
    prompt: "方法里的 int n 是 0。try 块写 return 8/n;，catch (ArithmeticException e) 里写 return n+3;，finally 里只有 n=9;。实际返回什么？若只把入口 n 改成 2 呢？",
    reasoning: "第一次求值的除法就失败，没得到 8/n 的返回值；进入 catch 算得 3，随后改局部量并不改这份结果。第二次 8/2 得 4，跳过 catch，收尾正常结束，交回 4。",
    members: String.raw`static int f(int n){try{return 8/n;}catch(ArithmeticException e){return n+3;}finally{n=9;}}`,
    body: String.raw`show(f(0),f(2));`,
    expected: "3 4"
  },
  "J15-2": {
    prompt: "接口 Source 的 read() 声明 throws IOException。Memory 实现 read() 只返回 6，不声明异常。分别通过 Source s=new Memory(); 和 Memory m=new Memory(); 调用时，哪处仍要处理或声明？本次能否都得到 6？",
    reasoning: "通过 s 看到的是接口方法，仍需处理或声明 IOException。通过 m 看到的是已缩小异常约定的实现，无此要求。为 s 的调用补齐处理后，两次执行的都是 Memory 实现，都正常得到 6。",
    members: String.raw`interface Source {int read() throws IOException;}static class Memory implements Source {public int read(){return 6;}}static int direct(Memory m){return m.read();}`,
    body: String.raw`Source s=new Memory();Memory m=new Memory();show(s.read(),direct(m));`,
    expected: "6 6"
  },
  "J15-3": {
    prompt: "A、B 在同一带资源的 try 中依次打开成功，正文执行 return 6;。关闭 B 成功，关闭 A 抛出 X。没有其他处理或失败，调用方收到什么？X 的 getSuppressed() 里有几项？",
    reasoning: "先算得 6，还没有交给调用方。按 B、A 收尾，X 是第一次失败，正常返回被中断，调用方收到 X 而不是 6。没有其他关闭异常，附带数组长度为 0；6 不是异常，不能作为附带异常。",
    members: String.raw`static String log="";static class R implements AutoCloseable {String name;R(String s){name=s;}public void close(){log+=name;if(name.equals("A"))throw new IllegalStateException("X");}}static int use(){try(R a=new R("A");R b=new R("B")){return 6;}}`,
    body: String.raw`try{show(use());}catch(IllegalStateException e){show(log,e.getMessage(),e.getSuppressed().length);}`,
    expected: "BA X 0"
  },
  "J16-1": {
    prompt: "静态方法 <T> T keep(T x) 直接返回 x。先用 String 接收 keep(\"7\")，再用 Integer 接收 keep(7)，是否要求两次的 T 相同？分别把结果加 1 会得到什么？",
    reasoning: "两个调用分别推断类型，前一次是 String，后一次是 Integer。前者与 1 做字符串拼接得到 71；后者拆箱后按整数相加得到 8。独立调用不会从上次继承 T。",
    members: String.raw`static <T> T keep(T x){return x;}`,
    body: String.raw`String a=keep("7");Integer b=keep(7);show(a+1,b+1);`,
    expected: "71 8"
  },
  "J16-2": {
    prompt: "取 long a=9007199254740992L，也就是 2⁵³，再取 b=a+1。方法 f(T x) 的 T 上界是 Number，返回 x.doubleValue()。a==b 与 f(a)==f(b) 是否一致？",
    reasoning: "两个 long 能精确保存相邻的整数，所以前一次为 false。在这里 double 的相邻间隔为 2，后一个整数处在中点，舍入到偶数尾数的一侧，与前一个得到同一表示。后一次为 true，不能据此倒推原整数相等。",
    members: String.raw`static <T extends Number> double f(T x){return x.doubleValue();}`,
    body: String.raw`long a=9007199254740992L,b=a+1;show(a==b,f(a)==f(b));`,
    expected: "false true"
  },
  "J16-3": {
    prompt: "已有可修改的 List<Object>，首项是字符串“甲”。再用 List<? super Integer> 引用它并追加 7。为什么读取第一项时不能直接赋给 Integer？从这个引用读最后一项就一定能直接赋给 Integer 吗？",
    reasoning: "首项确实是字符串。下界保证可以写整数，没保证此前的元素全是整数。即使人知道追加的最后一项是 7，编译器仍按这份下界声明检查 get 的结果，不能直接赋给 Integer；先接成 Object 再检查实际类型。",
    body: String.raw`List<Object> all=new ArrayList<>();all.add("甲");List<? super Integer> x=all;x.add(7);Object a=x.get(0),b=x.get(x.size()-1);show(a,b,a instanceof Integer,b instanceof Integer);`,
    expected: "甲 7 false true"
  },
  "J17-1": {
    prompt: "可修改的 LinkedList 起初为 [甲, 丁]。方案一连续调用 add(1, \"乙\")、add(1, \"丙\")；方案二从原列表另起，用停在下标 1 前的列表迭代器依次 add 乙、丙。两份列表和方案二接着 next() 的结果是什么？",
    reasoning: "第一种先得到 [甲, 乙, 丁]，第二次仍占下标 1，所以变成 [甲, 丙, 乙, 丁]。迭代器每插一项就越过它，得到 [甲, 乙, 丙, 丁]。光标仍在丁之前，next() 取到丁。",
    body: String.raw`var a=new LinkedList<>(List.of("甲","丁")); var b=new LinkedList<>(a);
a.add(1,"乙"); a.add(1,"丙"); var it=b.listIterator(1); it.add("乙"); it.add("丙"); show(a,b,it.next());`,
    expected: "[甲, 丙, 乙, 丁] [甲, 乙, 丙, 丁] 丁"
  },
  "J17-2": {
    prompt: "可修改列表是 [甲, 乙]。迭代器依次执行 next()、next()、hasNext()、remove()。列表变成什么？随后再 remove() 和再 next()，分别会因什么失败？假定每次异常都被捕获。",
    reasoning: "两次 next 先后取甲、乙，已到末尾，hasNext 返回 false，但刚取到的乙仍可删。删后只剩甲。再删没有新的合法目标，抛 IllegalStateException；再取已经没有下一项，抛 NoSuchElementException。",
    body: String.raw`List<String> l=new ArrayList<>(List.of("甲","乙"));Iterator<String> it=l.iterator();show(it.next(),it.next(),it.hasNext());it.remove();show(l);try{it.remove();}catch(IllegalStateException e){show(e.getClass().getSimpleName());}try{it.next();}catch(NoSuchElementException e){show(e.getClass().getSimpleName());}`,
    expected: "甲 乙 false [甲] IllegalStateException NoSuchElementException"
  },
  "J17-3": {
    prompt: "三个不同的书名按“云、海、月光”加入列表，再加入只按字符串长度比较的 TreeSet。列表按同一规则稳定排序后是什么？集合有几项？集合 contains(\"山\") 会如何回答？",
    reasoning: "三项长度依次是 1、1、2。稳定排序让云仍在海前，三项都在。集合只留下先加入的云与月光；山和云长度相同，按此规则查询会命中，所以是 true。若要按书名区分，还应在同长度时比较书名。",
    body: String.raw`var names=new ArrayList<>(List.of("云","海","月光"));Comparator<String> cmp=new Comparator<>(){public int compare(String a,String b){return Integer.compare(a.length(),b.length());}};var set=new TreeSet<>(cmp);set.addAll(names);names.sort(cmp);show(names,set,set.size(),set.contains("山"));`,
    expected: "[云, 海, 月光] [云, 月光] 2 true"
  },
  "J18-1": {
    prompt: "Integer n=null，判断 n!=null && n>0 和 n>0 && n!=null 有什么区别？把 n 改为 0 后，能否仅凭第一个表达式的结果分清“缺失”和“填零”？",
    reasoning: "第一个判断先检查存在性，左边假就跳过拆箱；第二个先比较大小，会在右边检查之前抛出空指针异常。改成 0 后第一个仍是假，单凭这个结果不能区分两个输入。",
    body: String.raw`Integer n=null;show(n!=null && n>0);try{show(n>0 && n!=null);}catch(NullPointerException e){show(e.getClass().getSimpleName());}n=0;show(n!=null && n>0);`,
    expected: "false NullPointerException false"
  },
  "J18-2": {
    prompt: "希望等可能取到 −1、0、1。有人建议 nextInt(4)%3-1。两端都能出现，这个表达式仍有什么问题？怎样用更小的上界修复？",
    reasoning: "依次代入 0、1、2、3，得到 −1、0、1、−1。四个等可能的原始结果中有两个落在 −1，另两个值各只有一个。用 nextInt(3)-1，三个原始结果与三个目标一一对应。",
    body: String.raw`List<Integer> a=new ArrayList<>(),b=new ArrayList<>();for(int i=0;i<4;i++)a.add(i%3-1);for(int i=0;i<3;i++)b.add(i-1);show(a,b);`,
    expected: "[-1, 0, 1, -1] [-1, 0, 1]"
  },
  "J18-3": {
    prompt: "将精确的 −2.345 用 HALF_UP 和 HALF_EVEN 各保留两位。结果是哪两个？分别与 −2.340 比较数值，再比较 equals，有什么不同？",
    reasoning: "正好处在 −2.34 与 −2.35 的中间。HALF_UP 远离零得 −2.35，HALF_EVEN 选偶数末位得 −2.34。后者等于 −2.340 的数值，但标度不同，equals 仍为假。",
    body: String.raw`BigDecimal x=new BigDecimal("-2.345"),y=new BigDecimal("-2.340");var a=x.setScale(2,RoundingMode.HALF_UP);var b=x.setScale(2,RoundingMode.HALF_EVEN);show(a,b,a.compareTo(y),b.compareTo(y),a.equals(y),b.equals(y));`,
    expected: "-2.35 -2.34 -1 0 false false"
  },
  "J19-1": {
    prompt: "两次签到的当地时间都是 2028-01-01 00:10，甲的偏移为 +08:00，乙为 +09:00。谁先签到，折成 UTC 是否仍在元旦？",
    reasoning: "从钟面减去偏移，甲是前一天 16:10Z，乙是前一天 15:10Z。乙早一小时；两者在 UTC 仍是上一年 12 月 31 日。只据本地日期时间会错判为同时。",
    body: String.raw`LocalDateTime t=LocalDateTime.of(2028,1,1,0,10);Instant a=t.toInstant(ZoneOffset.ofHours(8)),b=t.toInstant(ZoneOffset.ofHours(9));show(a,b,b.isBefore(a));`,
    expected: "2027-12-31T16:10:00Z 2027-12-31T15:10:00Z true"
  },
  "J19-2": {
    prompt: "从 2023-12-15 到 2025-02-16 建立 Period。getMonths()、toTotalMonths()、getDays() 和两个日期间隔的总天数分别是多少？",
    reasoning: "先走 1 年 2 个月到 2025-02-15，剩 1 天。因此月份分量为 2，总整月数 14，天数分量为 1。第一整年含闰日有 366 天，再走 31、31、1 天，总共 429 天。",
    body: String.raw`LocalDate a=LocalDate.of(2023,12,15),b=LocalDate.of(2025,2,16);Period p=Period.between(a,b);show(p.getMonths(),p.toTotalMonths(),p.getDays(),java.time.temporal.ChronoUnit.DAYS.between(a,b));`,
    expected: "2 14 1 429"
  },
  "J19-3": {
    prompt: "用模式 ([A-Z]+)([0-9]+) 在 xAB12!Q3 中连续查找，写出每段的两个分组与起止下标。第三次 find 失败后能再读 group(1) 吗？",
    reasoning: "先越过小写 x，第一段分组 AB、12，占 [1,5)。再越过 !，第二段 Q、3 占 [6,8)。第三次查找失败，不能把上一次的分组当作当前结果，否则抛 IllegalStateException。",
    body: String.raw`Matcher m=Pattern.compile("([A-Z]+)([0-9]+)").matcher("xAB12!Q3");while(m.find())show(m.group(1),m.group(2),m.start(),m.end());try{show(m.group(1));}catch(IllegalStateException e){show(e.getClass().getSimpleName());}`,
    expected: "AB 12 1 5 Q 3 6 8 IllegalStateException"
  },
  "J20-1": {
    prompt: "将字符串 A😀好 编成 UTF-8。String.length()、codePointCount(0,length()) 和字节数各是多少？先将字符写到只支持 ASCII 的字节数组，再按 ASCII 读回是否仍与原文相同？",
    reasoning: "A 占一个代码单元和一个字节；表情占两个代码单元和四个字节；好占一个代码单元和三个字节。共 4 个单元、3 个码点、8 字节。ASCII 表达不了后两项，getBytes 会做替换，即使解码使用同一字符集也还原不了。",
    body: String.raw`String s="A😀好";show(s.length(),s.codePointCount(0,s.length()),s.getBytes(StandardCharsets.UTF_8).length,s.equals(new String(s.getBytes(StandardCharsets.US_ASCII),StandardCharsets.US_ASCII)));`,
    expected: "4 3 8 false"
  },
  "J20-2": {
    prompt: "对内容为“甲、换行、乙、换行、丙”的输入，循环条件判断 reader.readLine()!=null，循环体又调用 reader.readLine() 并打印。究竟打印哪两行，为什么还有 null？",
    reasoning: "条件第一次消费甲，循环体拿到乙；条件第二次消费没有行尾的丙，循环体已经到达末尾，取到 null。再次判断时才退出。用一个变量保存判断时的结果，每轮就只读一次。",
    body: String.raw`try(var r=new BufferedReader(new StringReader("甲\n乙\n丙"))){while(r.readLine()!=null)show(String.valueOf(r.readLine()));}`,
    expected: "乙 null"
  },
  "J20-3": {
    prompt: "容量为 6 的缓冲区依次放入 1、2、3、4，flip 后先取两项，调用 compact 再放入 5。此时 position 和 limit 各是多少？再次 flip 后能依次读到什么？",
    reasoning: "已读 1、2，剩余 3、4 移到前两格。compact 之后位置为 2，上限恢复为 6；追加 5 后位置为 3，上限还是 6。再次 flip 只开放前三格，可以读到 3、4、5。",
    body: String.raw`var b=java.nio.ByteBuffer.allocate(6);b.put(new byte[]{1,2,3,4}).flip();b.get();b.get();b.compact().put((byte)5);show(b.position(),b.limit());b.flip();byte[] out=new byte[b.remaining()];b.get(out);show(Arrays.toString(out),b.remaining());`,
    expected: "3 6 [3, 4, 5] 0"
  },
  "J21-1": {
    prompt: "用局部变量 s 保存字符串 hi，创建 Supplier<Integer> g=s::length。之后把 s 重新赋值为 hello，再执行 g.get()。与先写 () -> s.length() 再改写 s 有什么不同？",
    reasoning: "绑定方法引用在创建时就用原来的 hi 作为接收者，改写 s 不会重定向它，结果是 2。若用 Lambda 直接捕获局部变量 s，后续的重新赋值会使它不再有效 final，这个版本不能通过编译。",
    body: String.raw`String s="hi";Supplier<Integer> g=s::length;s="hello";show(g.get(),s.length());`,
    expected: "2 5"
  },
  "J21-2": {
    prompt: "三个内层列表依次是空表、[甲,乙]、[丙]。limit(1) 放在 flatMap(List::stream) 之前与之后会各得到什么？如果只用 map(List::stream) 再 count 呢？",
    reasoning: "先限一组便只取到空组，展开后为空。先展开能得到三项，再限一项得到甲。map 让每组对应一个流对象，并未合并元素，所以只数外层仍是 3。",
    body: String.raw`List<List<String>> src=List.of(List.of(),List.of("甲","乙"),List.of("丙"));show(src.stream().limit(1).flatMap(List::stream).toList(),src.stream().flatMap(List::stream).limit(1).toList(),src.stream().map(List::stream).count());`,
    expected: "[] [甲] 3"
  },
  "J21-3": {
    prompt: "备用方法每执行一次就把计数加一并返回“无”。对已有值“有”的 Optional 连续调用 orElse(备用())、orElseGet(备用方法引用)，然后对空 Optional 用一次 orElseGet。求三次返回值与各次后的计数。",
    reasoning: "orElse 的实参在调用前就要算，第一次得到“有”但计数是 1。第二次只传行为，不缺值就不调用，仍为 1。最后一次为空才求备用，得到“无”，计数为 2。",
    members: String.raw`static int calls;static class Backup {static String fallback(){calls++;return "无";}}`,
    body: String.raw`Optional<String> p=Optional.of("有");Supplier<String> f=Backup::fallback;show(p.orElse(Backup.fallback()),calls,p.orElseGet(f),calls,Optional.<String>empty().orElseGet(f),calls);`,
    expected: "有 1 有 1 无 2"
  },
  "J22-1": {
    prompt: "工作线程先向自己发出中断，立刻按顺序调用 currentThread().isInterrupted()、Thread.interrupted()、currentThread().isInterrupted()。没有别的中断或阻塞。分别得到什么，主线程也会被标记吗？",
    reasoning: "第一次只查询，为真；第二次读取当前线程的真值并清除它；第三次读到假。标志属于收到请求的工作线程，主线程不会跟着改变；等待正常完成后它的标志也为假。",
    members: String.raw`static boolean a,b,c;`,
    body: String.raw`Thread t=new Thread(()->{Thread x=Thread.currentThread();x.interrupt();a=x.isInterrupted();b=Thread.interrupted();c=x.isInterrupted();});t.start();t.join();show(a,b,c,Thread.currentThread().isInterrupted());`,
    expected: "true true false false"
  },
  "J22-2": {
    prompt: "初始 result=0，volatile 标志 ready=false。写线程先把 ready 写成 true，再把 result 写成 42。读线程一读到 true 就把 result 复制到 local，随后才 join 写线程并再次读取 result。能否出现 local=0、第二次读为 42？",
    reasoning: "可以。写线程发通知后暂停，读线程看到 true 并把当时的 0 复制到 local。写线程随后写入 42 并结束；join 成功返回后重新读字段能看到 42，局部副本却仍为 0。若先写数据再发通知，前述交错就不能得到 0。",
    members: String.raw`static volatile boolean ready; static int result;`,
    body: String.raw`var copied=new java.util.concurrent.CountDownLatch(1);
Thread writer=new Thread(()->{ ready=true; try { copied.await(); } catch (InterruptedException e){ throw new AssertionError(e); } result=42; });
writer.start(); while(!ready) Thread.onSpinWait(); int local=result; copied.countDown(); writer.join(); show(local,result);`,
    expected: "0 42"
  },
  "J22-3": {
    prompt: "某对象有两个同步方法 outer 和 inner。outer 调 inner，inner 给字段加一后抛异常，异常一直传出 outer。外部捕获后，另一线程能进入同步 getter 吗？看到的值是否会自动回滚到 0？",
    reasoning: "两个实例方法用同一个对象监视器，同一线程可重入，调用自己不会因此死锁。异常离开两层方法会依次释放持有，另一线程可以获取并读取。同步不是事务，已经写入的 1 不会因抛异常而撤销。",
    members: String.raw`static class Counter {int n; synchronized void outer(){inner();} synchronized void inner(){n++;throw new IllegalArgumentException();} synchronized int get(){return n;}}`,
    body: String.raw`var x=new Counter();try{x.outer();}catch(IllegalArgumentException ok){}Thread reader=new Thread(()->show(x.get()));reader.setDaemon(true);reader.start();reader.join(2000);if(reader.isAlive())throw new AssertionError("not released");`,
    expected: "1"
  },
  "J23-1": {
    prompt: "主线程和单线程执行器共用一个初始为空的 ThreadLocal。主线程先写 M；任务看一次、写 W，并在 finally 移除它。等待后主线程读，再让下一任务读。三次各是什么？",
    reasoning: "普通 ThreadLocal 不把提交者的 M 自动复制到工作线程。新任务第一次读到 null，清理 W 不改变主线程所存的 M。下一任务在清理后的线程取值，重新得到默认的 null。",
    body: String.raw`var ctx=new ThreadLocal<String>();var pool=Executors.newSingleThreadExecutor();ctx.set("M");try{var a=pool.submit(()->{String old=ctx.get();ctx.set("W");try{return old;}finally{ctx.remove();}});show(a.get(),ctx.get(),pool.submit(()->ctx.get()).get());}finally{ctx.remove();pool.shutdown();}`,
    expected: "null M null"
  },
  "J23-2": {
    prompt: "库存原是 1。甲读到 1 后暂缓；乙先取走这一件再补入一件，两次都使用 CAS。此时甲仍用原先的预期 1 改成 0，能否成功？若想保证取的是原来那一件呢？",
    reasoning: "乙使库存按 1、0、1 变化，甲操作时比较的是当前数，1 仍匹配，所以能成功。对于按数量领取这是可能允许的；若业务要求物品身份或中间没有变更，必须额外比较唯一标识或随更新递增的版本。",
    body: String.raw`var stock=new java.util.concurrent.atomic.AtomicInteger(1);int old=stock.get();show(stock.compareAndSet(1,0),stock.compareAndSet(0,1),stock.compareAndSet(old,0),stock.get());`,
    expected: "true true true 0"
  },
  "J23-3": {
    prompt: "某阶段已失败。甲链先 exceptionally 补 4，再 thenApply 乘 3；乙链先 thenApply 乘 3，最后 exceptionally 补 4。两个 join 各得什么，成功转换实际执行了几次？",
    reasoning: "甲先恢复出正常结果 4，随后乘成 12。乙的转换见不到正常输入而跳过，末尾才恢复成 4。两条链都能成功 join，但乘法总共只执行一次。放置恢复步骤会改变哪些后续动作还有机会运行。",
    members: String.raw`static int called;static int triple(int x){called++;return x*3;}`,
    body: String.raw`var f=CompletableFuture.<Integer>failedFuture(new IllegalArgumentException());var a=f.exceptionally(e->4).thenApply(x->triple(x));var b=f.thenApply(x->triple(x)).exceptionally(e->4);show(a.join(),b.join(),called);`,
    expected: "12 4 1"
  },
  "J24-1": {
    prompt: "本机一条 TCP 连接上，客户端写 OK 不换行，然后只关闭发送方向。服务端先后两次 readLine 得到什么？它还能从同一条连接向客户端发回带换行的 ACK 吗？",
    reasoning: "关闭发送方向让对端在 OK 后看到 EOF，已读字符构成最后一行，下一次才是 null。另一方向仍然可用，服务器可以返回 ACK。若协议严格要求换行，读到了 OK 也不能据此证明报文有完整行尾。",
    body: String.raw`var host=java.net.InetAddress.getByName("127.0.0.1");try(var listener=new java.net.ServerSocket(0,1,host);var client=new java.net.Socket()){listener.setSoTimeout(2500);client.connect(new java.net.InetSocketAddress(host,listener.getLocalPort()),2500);client.setSoTimeout(2500);try(var peer=listener.accept()){peer.setSoTimeout(2500);client.getOutputStream().write("OK".getBytes(StandardCharsets.UTF_8));client.shutdownOutput();var in=new BufferedReader(new InputStreamReader(peer.getInputStream(),StandardCharsets.UTF_8));show(in.readLine(),in.readLine());peer.getOutputStream().write("ACK\n".getBytes(StandardCharsets.UTF_8));show(new BufferedReader(new InputStreamReader(client.getInputStream(),StandardCharsets.UTF_8)).readLine());}}`,
    expected: "OK null ACK"
  },
  "J24-2": {
    prompt: "本机依次各发一包，正文是 ASCII 的 ABCD 和 ABCDEF。每发一包就以 4 字节上限接收并读取长度。两次结果能区分吗？协议只许 4 字节，改为 5 格再接收这两种报文，能发现超长吗？",
    reasoning: "上限 4 时两次都得到 ABCD，长度同为 4。每次重新发送，用 5 格接收，合法包仍为 4，长包得到 5，已超过业务上限，可以拒绝；仍不能把 5 当作原来的完整长度。",
    body: String.raw`var host=java.net.InetAddress.getByName("127.0.0.1");try(var r=new java.net.DatagramSocket(0,host);var s=new java.net.DatagramSocket(0,host)){r.setSoTimeout(2500);for(int n: new int[]{4,5})for(String text:List.of("ABCD","ABCDEF")){byte[] bytes=text.getBytes(StandardCharsets.US_ASCII);s.send(new java.net.DatagramPacket(bytes,bytes.length,host,r.getLocalPort()));var p=new java.net.DatagramPacket(new byte[n],n);r.receive(p);show(p.getLength(),new String(p.getData(),p.getOffset(),p.getLength(),StandardCharsets.US_ASCII));}}`,
    expected: "4 ABCD 4 ABCD 4 ABCD 5 ABCDE"
  },
  "J24-3": {
    prompt: "本机服务返回 201 和正文“已创建”，又返回 204 且无正文。按所有 2xx 都算请求成功的约定，两个状态是否都成功？是否都该解析一个必需的 JSON 对象？",
    reasoning: "201 和 204 都在 [200,300) 内。第一份是普通文字，不能当作 JSON；第二份没有正文。应按端点约定读取而非统一强行解析。用真实回环响应核对状态、成功条件和收到的文本长度。",
    body: String.raw`var server=com.sun.net.httpserver.HttpServer.create(new java.net.InetSocketAddress("127.0.0.1",0),0);server.createContext("/new",e->{try(e){byte[] b="已创建".getBytes(StandardCharsets.UTF_8);e.getResponseHeaders().set("Content-Type","text/plain; charset=UTF-8");e.sendResponseHeaders(201,b.length);e.getResponseBody().write(b);}});server.createContext("/none",e->{try(e){e.sendResponseHeaders(204,-1);}});server.start();try{var client=java.net.http.HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(3)).build();for(String path:List.of("new","none")){var uri=java.net.URI.create("http://127.0.0.1:"+server.getAddress().getPort()+"/"+path);var res=client.send(java.net.http.HttpRequest.newBuilder(uri).timeout(Duration.ofSeconds(3)).GET().build(),java.net.http.HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));int code=res.statusCode();show(code,200<=code&&code<300,res.body().length());}}finally{server.stop(0);}`,
    expected: "201 true 3 204 true 0"
  },
  "J25-1": {
    prompt: "用 40 个“😀”作为标题，再在其后分别加一个普通空格、一个 A、一个制表符。三次直接构造 Task 都能通过吗？",
    reasoning: "每个表情占两个 UTF-16 单元。普通空格被去掉，长 80 合法；A 被保留，长 81 被拒；标题含原始控制字符时先拒绝，不能借 strip 把它洗掉。",
    body: String.raw`for(String end:List.of(" ","A","\t"))try{show(new Task(1,"😀".repeat(40)+end,false).title().length());}catch(IllegalArgumentException ex){show("拒绝");}`,
    expected: "80 拒绝 拒绝"
  },
  "J25-2": {
    prompt: "从只有头行的合法数据恢复，nextId 为 2147483646。连续尝试新增两个合法标题，哪一个会失败？当前记录数和 nextId 是什么？",
    reasoning: "第一次先算出 2147483647，发出 2147483646 后保存这个候选。第二次试算加一溢出，在 put 之前就抛错；还剩一项，下一号仍为上限，不会绕回负数。",
    body: String.raw`var b=TaskBook.decode(List.of("STAR-TASKS\t1\t2147483646"));show(b.add("甲").id());try{b.add("乙");}catch(ArithmeticException e){show("溢出");}show(b.all().size(),b.nextId());`,
    expected: "2147483646 溢出 1 2147483647"
  },
  "J25-3": {
    prompt: "任务 1 和 2 都未完成，保存列表 s。给 2 改名并完成，再尝试将 1 改成空白。比较 s 和新列表的两条标题、完成数、下一编号。",
    reasoning: "两次写入只替换键 2 的值，改成空白时构造失败，键 1 没有被替换。旧列表仍含原来的两项且均未完成。新表仅 2 已完成，任务数量和下一编号均未变化。",
    body: String.raw`var b=new TaskBook();b.add("甲");b.add("乙");var s=b.all();b.rename(2,"丙");b.complete(2);try{b.rename(1," ");throw new AssertionError();}catch(IllegalArgumentException ok){} show(s.get(0).title(),s.get(1).title(),s.stream().filter(Task::done).count(),b.all().get(0).title(),b.all().get(1).title(),b.completed(),b.nextId());`,
    expected: "甲 乙 0 甲 丙 1 3"
  },
  "J25-4": {
    prompt: "已有任务 1。给 execute 传入 rename、制表符、1、两个空格、甲、两个空格、乙 拼成的一行；再传 list 1，最后连续两次 done 1。标题内部和两次返回值怎样？",
    reasoning: "第一段制表符分离命令，编号后的两空格整体被当作分隔符，甲乙间两空格是数据。list 不接收编号，抛出参数异常；两次 done 都属于需要保存的写命令，计数却只有 1。",
    body: String.raw`var b=new TaskBook();b.add("旧");show(Main.execute(b,"rename\t1  甲  乙"),b.all().get(0).title());try{Main.execute(b,"list 1");}catch(IllegalArgumentException invalid){show("拒绝");}show(Main.execute(b,"done 1"),Main.execute(b,"done 1"),b.completed());`,
    expected: "true 甲  乙 拒绝 true true 1"
  },
  "J25-5": {
    prompt: "头行规定 nextId 为 4。随后是编号文本 02 与 2，标题和状态都合法。能导入吗？若只留下 02 那一行，再编码时编号会怎样？",
    reasoning: "parseInt 在这里按十进制读文本，不按 Java 数字字面量的八进制规则。两者都成为整数 2，所以第三行被拒；单独读入 02 再输出是 2，保存的是数值而非原始拼写。",
    body: String.raw`var input=List.of("STAR-TASKS\t1\t4","02\tfalse\t甲","2\ttrue\t乙");try{TaskBook.decode(input);}catch(IllegalArgumentException e){show(e.getMessage());}var b=TaskBook.decode(input.subList(0,2));show(b.encode().lines().skip(1).findFirst().get().split("\t")[0],b.nextId());`,
    expected: "第3行编号重复或超出范围 2 4"
  },
  "J25-6": {
    prompt: "同一路径先不存在，再写入零字节文件，最后用合法空簿覆盖它。三次 load 哪次异常？成功时下一编号是多少？",
    reasoning: "第一次读到缺文件信号，按首次运行返回空簿。第二次读取成功却没有头行，格式异常被包装成 IOException。第三次有合法头行，用它恢复下一编号 1；这三个状态不能合并处理。",
    body: String.raw`Path p=Path.of("fresh.tsv");show(TaskStore.load(p).nextId());Files.createFile(p);try{TaskStore.load(p);}catch(IOException e){show(e.getCause().getMessage());}TaskStore.save(p,new TaskBook());show(TaskStore.load(p).nextId());Files.delete(p);`,
    expected: "1 缺少文件头 1"
  },
  "J25-7": {
    prompt: "两种坏实现，一种重命名时不检查就忽略空标题，另一种报错后改了下一号。只查标题能区分吗？给真实任务簿做一次失败改名，哪三种观察值都要留下？",
    reasoning: "静默忽略和正确拒绝的标题都没变；篡改编号也不会改变标题。分别记录是否收到指定异常、有序列表是否与之前相同、下一号是否与之前相同。正确实现三项皆为真。",
    body: String.raw`var b=new TaskBook();b.add("原任务");var before=b.all();int n=b.nextId();boolean thrown=false;try{b.rename(1," ");}catch(IllegalArgumentException invalid){thrown=true;}show(thrown,b.all().equals(before),b.nextId()==n);`,
    expected: "true true true"
  },
  "J25-8": {
    prompt: "原表只有任务 2，下一号 6。把它存到甲目录，读乙目录的同名文件，再明确读取原文件，随后在原表新增。两个目录分别有几项，新增时拿到几号？",
    reasoning: "乙目录原先是空的，按约定得到零项。明确指定甲目录能读到任务 2，但下一编号来自头行 6，不由任务数或最大编号决定。先记录原表项数，再新增，才能区分恢复与追加。",
    body: String.raw`var a=Files.createDirectory(Path.of("A"));var z=Files.createDirectory(Path.of("B"));var file=a.resolve("tasks.tsv");TaskStore.save(file,TaskBook.decode(List.of("STAR-TASKS\t1\t6","2\ttrue\t书")));var other=TaskStore.load(z.resolve("tasks.tsv"));var first=TaskStore.load(file.toAbsolutePath());show(other.all().size(),first.all().size(),first.add("新").id());`,
    expected: "0 1 6"
  },
  "J26-1": {
    prompt: "@Tag 同时具备 RUNTIME、TYPE 和 @Inherited，父类和某个接口上都贴了它。未单独声明标记的子类用 getAnnotation 与 getDeclaredAnnotation 分别查，结果怎样？只实现该接口的另一类呢？",
    reasoning: "getAnnotation 可沿父类找到父标记；getDeclaredAnnotation 只检查当前声明，故为 null。只实现接口不是沿着父类继承该标记，两次查询都没有结果。",
    members: String.raw`@Inherited @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Tag {String value();}
@Tag("父") static class Parent{} static class Child extends Parent{} @Tag("接口") interface Named{} static class Impl implements Named{}`,
    body: String.raw`show(Child.class.getAnnotation(Tag.class).value(),Child.class.getDeclaredAnnotation(Tag.class),Impl.class.getAnnotation(Tag.class),Impl.class.getDeclaredAnnotation(Tag.class));`,
    expected: "父 null null null"
  },
  "J26-2": {
    prompt: "用 int.class 找到只接收 int 的公开方法，方法一进入就计数，负数时主动抛 IllegalStateException。依次传 Short 值 2、Long 值 2 和 Integer 值 −1。每次的结果和最终计数是什么？",
    reasoning: "Short 可拆箱并拓宽到 int，第一次进入。Long 不能自动缩窄，进入前抛 IllegalArgumentException。负的 Integer 可拆箱，方法体抛错后被包装，原因为 IllegalStateException。共实际进入两次。",
    members: String.raw`public static class Meter {int hits; public int count(int n){hits++;if(n<0)throw new IllegalStateException();return n;}}`,
    body: String.raw`var m=Meter.class.getMethod("count",int.class);var receiver=new Meter();for(Object x:new Object[]{(short)2,2L,-1})try{show(m.invoke(receiver,x));}catch(InvocationTargetException e){show(e.getCause().getClass().getSimpleName());}catch(IllegalArgumentException e){show(e.getClass().getSimpleName());}show(receiver.hits);`,
    expected: "2 IllegalArgumentException IllegalStateException 2"
  },
  "J27-1": {
    prompt: "对 Object 写 switch：null 返回 N；String s 且 s.isBlank() 返回 B；其余 CharSequence 返回 C；其余对象返回 X。输入一个空格、只含空格的 StringBuilder、\"5\"、5L、null，各走哪支？守卫总共会检查几次？",
    reasoning: "只有第一个和第三个对象满足 String 类型，因此守卫只执行两次，分别真、假。StringBuilder 也是 CharSequence 却不是 String，直接进 C。Long 不属于前两种类型，走 X；null 单独走 N。",
    members: String.raw`static int checks=0; static boolean blank(String s){checks++;return s.isBlank();} static String sort(Object v){return switch(v){case null -> "N"; case String s when blank(s) -> "B";case CharSequence cs -> "C";default -> "X";};}`,
    body: String.raw`for(Object x:new Object[]{" ",new StringBuilder(" "),"5",5L,null})show(sort(x));show(checks);`,
    expected: "B C C X N 2"
  },
};
