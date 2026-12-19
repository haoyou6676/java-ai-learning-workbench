import { projectProgram as program, fullProgram, mainSource } from './java-project-files.js';

const blankNote = '可以沿用配套工程里的类。本地按文件编写，在线运行时把需要的类放进同一个 Main.java。';
const guides = [
    {
        trace:['original 持有编号 1、标题“复习变量”、done 为 false 的记录。','complete 重新构造任务，completed 和 original 不指向同一个对象。','先显示 completed 的 [x]，再读 original.done()，得到 false。'],
        repair:['先看两次输出分别从哪个对象读取。','complete 的第三个实参决定新记录的状态。','保留 id、title，构造 done 为 true 的新 Task；不要改旧记录。'],
        write:['在 try 中真正调用构造器，别在外面提前过滤。','只把预期的参数异常当作已拒绝。','第二条合法任务的创建放在 catch 之后，用 display() 输出。'],
        lab:['另建空目录，把下载工程的 Task.java 放进去。自写 Main.java，在 main 里分别用“  读书  ”、“读  书”和含制表符的标题构造 Task。用 javac -encoding UTF-8 --release 17 Task.java Main.java 编译。','给每次创建单独捕获异常，再用两个同编号的合法任务比较 equals。','检查首尾与内部空格的区别，以及同编号但标题不同的结果。'],
        verify:'首尾空白被去掉，内部空格保留，控制字符被拒绝；同编号不同标题不相等。'
    },{
        trace:['先发出 1、2，nextId 已是 3。','删除键 1，剩下的键 2 位置前移，编号不变。','新增时发出 3；遍历按插入顺序看到 2 和 3。'],
        repair:['把每次 add 进入时的 nextId 和退出时的值并排写下。','固定写入 1 会让第二次 put 覆盖第一条。','在 put 成功后写回预先算好的 following，remove 不回退编号。'],
        write:['用同一个 TaskBook 贯穿三次调用。','只为中间一次无效 add 捕获异常。','成功调用用返回值的 id()，总数从 all().size() 读。'],
        lab:['在完整示例的 main 里先添加“甲”“乙”两项，立即用 var old = book.all(); 保存一次结果。把原来后续的删除、添加和输出换成下面两步。','在原任务簿上执行 book.remove(2); 再用 book.add("丙"); 添加一条。','分别遍历 old 和再次调用 all() 的结果。'],
        verify:'old 中仍有已删除的任务；新列表末项用了更大的编号。'
    },{
        trace:['新增后两项均未完成。','完成 1 两次，真实状态是 true、false。','改名保留 2 的状态，因此进度 1/2，筛选后只显示 2。'],
        repair:['分别列出全部任务、已完成任务和未完成任务。','count() 只数到达末端的元素。','在计数前用 filter(Task::done) 保留已完成项。'],
        write:['完成和删除使用业务编号，不用列表下标。','改名前输出当前的已完成数和总数。','在 catch 后再次取 all()；只剩的一项下标是 0。'],
        lab:['保留示例的两次新增，替换后面的操作：先调用两次 rename，分别修改 1 和 2 的标题，记录显示顺序。','连续对 2 执行三次 complete。再试 book.rename(99, "不存在");，用 try/catch 捕获 IllegalArgumentException 并打印消息，否则程序会在输出统计前退出。','查询已完成数量和原顺序，并保留这次异常提示。'],
        verify:'两条仍按原顺序排列，已完成 1 项；未知编号没有插入。'
    },{
        trace:['第一行新增 1。第二行已由 nextLine 取走，abc 转换失败时任务没变。','第三行把任务 1 改为“方法与参数”。','第四、五行先显示任务再统计；它还没完成。'],
        repair:['看看 parts 现在有没有第 2 段。','分割上限为 1 时，整行连命令一起成为第一段。','命令只切一次，保留标题里的空白；rename 再单独切出编号。'],
        write:['保留示例里的 execute 及它依赖的两个类。','把 execute 的返回值交给 println。','list 在返回 false 前已打印清单，不必另外遍历列表。'],
        lab:['本实验用解压后的四文件工程，不用读取固定字符串的单文件示例。按 README 在空目录编译，运行 java Main 练习.tsv（新文件）。逐行输入 add 读书、rename 1、list 多余内容。','在文本编辑器中用两个真实制表符分隔 rename、1、读  书，粘贴这一整行并回车。标题中间保留两个普通空格，不要把反斜杠和字母 t 当成制表符。','再输入 list 和 quit。'],
        verify:'两条坏命令均报错，合法改名保留内部双空格，查询不触发保存。'
    },{
        trace:['发出 1 和 2，完成 2，再删 1。','编码保留下一编号 3，并写入状态为 true 的 2。','恢复时下标 0 对应编号 2，再新增用 3。'],
        repair:['先看文件头第三栏，再看剩余任务的 id。','若把下一编号写成 1，任务 2 已违反范围要求。','用 Integer.parseInt 读取 header[2]，由后续检查决定能否接纳。'],
        write:['准备两份 List.of，各自都用合法的头行。','状态样本用有效的编号，重复样本用合法的两个状态。','分两个 try 运行 decode，否则第一个抛错后不会执行第二个。'],
        lab:['用解压后的工程，在空目录运行 java Main 原档.tsv，先 add 读书，再 quit。复制为 多栏.tsv，在第二行末尾、换行前加一个制表符，保存为 UTF-8 无 BOM，不要让编辑器自动清除行尾空白。','另复制原档为 空簿.tsv，只保留完整头行，不要再加空白数据行。','分别执行 java Main 多栏.tsv 和 java Main 空簿.tsv。能进入循环的输入 list，再输入 quit，别改原档。'],
        verify:'多一栏的副本被拒绝，合法头行可表示空任务簿；原档未动。'
    },{
        trace:['在新建目录中第一次 load 得到空簿。','保存新增项并重新读取，得到未完成的编号 1。','把恢复的任务完成，再次保存和读取，这次已完成数是 1。'],
        repair:['先确认临时文件写入前，内存中已有任务。','原子移动只搬运写进去的内容，不负责序列化。','写入 book.encode()，再从目标文件 load。'],
        write:['临时目录和目标路径在 try 之前取得。','先保存；输出只从 load 返回的新对象读。','finally 先删自己的文件，再删空目录，不要使用真实数据目录。'],
        lab:['用下载的工程，在新的 main（声明 throws Exception）里建一个 TaskBook，加“读书”并用 TaskStore.save 保存到新的实验路径。对同一路径分别调用两次 TaskStore.load，存为 a、b；不要写 b = a。','给第一份改名并保存，给第二份标为完成并保存。','重新读取，比较最后的标题和完成状态。'],
        verify:'两次都成功时，最后一份保留旧标题和完成标记，第一份的改名丢失。'
    },{
        trace:['删掉 1 后检查下一条是 2，再加两条尚未完成的任务作对照。','完成前计数应为 0；重复完成编号 2 后只算一项。若只看此时的结果，筛选写反会得 2，漏写筛选会得 3。','读回并核对列表内容、顺序和下一编号，全部成立才显示通过。'],
        repair:['预期值要根据“不复用”规则先算。','观察发出的编号，别为了让测试通过去改规则。','修正断言后只在副本里把 nextId 的写回改错，观察首次失败。'],
        write:['先记录是否真的捕获了预期异常。','用 equals 比较标题内容，再检查总数与下一号。','把通过提示放在最后，别捕获检查失败的 IllegalStateException。'],
        lab:['把本节示例复制到空目录，删去 completed 实现中的 .filter(Task::done)。只编译这个 Main.java，不要与下载工程的同名类混放。','确认能在完成第一项前发现错误，再还原。','再用本节“独立应用”的程序，在 TaskBook.rename 开头加 if (title.isBlank()) return;，模拟静默忽略。观察异常检查能否抓住，再删掉这条早退。'],
        verify:'第一处改坏后计数检查失败；第二处应由独立应用的异常检查发现。修复后两组均通过。'
    },{
        trace:['输入先新增两项，完成 1，再改名 2；每条写命令成功各报告一次。','list 显示 1 已完成、2 未完成；stats 从整本任务簿读出 1/2。','quit 结束读取；用完全相同的数据路径重启才能检验保存。'],
        repair:['把进度拆成两个独立计数。','示例中已完成一项，总数为两项。','分子取 completed()，分母取 all().size()，不要在筛选后的集合上计数。'],
        write:['照着 list 设置专用 case，先检查多余参数。','只显示 done 为 false 的条目，不删除其他条目。','显式返回 false，核对 stats 不变且这次没有“已保存”。'],
        lab:['按下载工程 README 生成 tasks.jar。启动时同时给出 JAR 和全新数据文件的绝对路径；有空格用英文双引号括起。','逐行输入 add 甲、add 乙、rename 1 读书、done 1、quit。换一个工作目录，用原来的两条绝对路径重启。','输入 list、stats、remove 2、quit。第三次启动后执行 add 丙、list、stats、quit，每条命令单独占一行。'],
        verify:'第二次启动显示 1 [x] 读书、2 [ ] 乙，完成 1/2；第三次新增后末项为 3 [ ] 丙，进度仍是 1/2。只有更改数据的命令才出现“已保存”。'
    }
];
function task(title, description, answer, target, starter = '', stdin = '', keywords = []) {
    return {title, description, answer, target, starter, stdin, scaffoldNote: blankNote,
        explanation: description, requirements: keywords.map(word => ({any:[word],message:'请实际使用 '+word+' 完成处理。'}))};
}
function lesson(title, objective, points, code, output, excerpt, notes, repair, independent, variation, extra = {}) {
    const check = task(repair[0], repair[1], code, output, code.replace(repair[2], repair[3]), extra.exampleInput || '');
    const mainStart = code.indexOf('    public static void main(');
    const mainEnd = code.indexOf('\n    }', mainStart) + '\n    }'.length;
    return {title, objective, subtitle: objective, paragraphs: points.map(([,text])=>text),
        conceptDefinitions: points.map(([name,text],index)=>[name,text,index]),
        terms: points.slice(0,4).map(([name,text])=>[name,text]),
        tokens: points.slice(0,4).map(([name,text])=>[name,text]),
        teachingExample: excerpt, exampleExcerpt:code.slice(mainStart, mainEnd), example: code, expectedOutput: output,
        exampleNotes: notes.map(([anchor,note])=>[code.split('\n').findIndex(line=>line.includes(anchor))+1,note]),
        walkthrough: [points[0][1],points[1][1],points[2][1]],
        practice: check, check, writing: independent,
        variation, starterUrl:'/java-task-project.zip',
        lab: {title:'把本节接入自己的学习待办',steps:[extra.labStart || '下载右侧工程，按 README 用 JDK 17 或更高版本编译。',repair[1],independent.description],verify:extra.verify || independent.target},
        takeaway: objective, ...extra};
}

const model = program(`        Task original = new Task(1, "  复习变量  ", false);
        Task completed = original.complete();
        System.out.println(completed.display());
        System.out.println(original.done());`, ['task']);
const identifiers = program(`        TaskBook book = new TaskBook();
        book.add("理解集合");
        book.add("练习文件");
        book.remove(1);
        Task next = book.add("整理代码");
        System.out.println(next.id());
        for (Task task : book.all()) System.out.println(task.display());`);
const updates = program(`        TaskBook book = new TaskBook();
        book.add("阅读接口");
        book.add("运行示例");
        book.complete(1);
        book.complete(1);
        book.rename(2, "独立写接口");
        System.out.println("完成：" + book.completed() + "/" + book.all().size());
        for (Task task : book.all()) if (!task.done()) System.out.println(task.display());`);
const execute = mainSource.slice(mainSource.indexOf('    static boolean execute'), mainSource.lastIndexOf('\n}'));
const commands = program(`        TaskBook book = new TaskBook();
        try (Scanner input = new Scanner("add 写两个方法\\ndone abc\\nrename 1 方法与参数\\nlist\\nstats\\n")) {
            while (input.hasNextLine()) {
                String line = input.nextLine().strip();
                if (line.equals("quit")) break;
                if (line.isEmpty()) continue;
                try { execute(book, line); }
                catch (IllegalArgumentException invalid) { System.out.println("输入有误"); }
            }
        }`, ['task','book'],execute);
const format = program(`        TaskBook book = new TaskBook();
        book.add("阅读 集合");
        book.add("练习文件");
        book.complete(2);
        book.remove(1);
        TaskBook restored = TaskBook.decode(book.encode().lines().toList());
        System.out.println(restored.all().get(0).display());
        System.out.println(restored.add("复习输入").id());`);
const disk = program(`        Path folder = Files.createTempDirectory("star-tasks-lesson-");
        Path file = folder.resolve("tasks.tsv");
        try {
            TaskBook book = TaskStore.load(file);
            book.add("阅读 UTF-8");
            TaskStore.save(file, book);
            TaskBook restored = TaskStore.load(file);
            System.out.println(restored.all().get(0).display());
            restored.complete(1);
            TaskStore.save(file, restored);
            System.out.println(TaskStore.load(file).completed());
        } finally {
            Files.deleteIfExists(file);
            Files.delete(folder);
        }`,['task','book','store']);
const ensure = `    static void check(boolean condition, String label) {
        if (!condition) throw new IllegalStateException("未通过：" + label);
    }`;
const tests = program(`        TaskBook book = new TaskBook();
        book.add("读集合");
        book.remove(1);
        check(book.add("写集合").id() == 2, "删除后编号不复用");
        book.add("还没读的章节");
        book.add("整理笔记");
        check(book.completed() == 0, "未完成的任务不能计数");
        book.complete(2);
        book.complete(2);
        check(book.completed() == 1, "重复完成不重复计数");
        check(book.all().size() == 3, "完成操作保留其他任务");
        TaskBook restored = TaskBook.decode(book.encode().lines().toList());
        check(restored.all().equals(book.all()), "编解码保留任务与顺序");
        check(restored.nextId() == book.nextId(), "编解码保留下一编号");
        System.out.println("通过：编号、幂等完成与编解码");`,['task','book'],ensure);
const banner = '学习待办：add 标题 / list / done 编号 / rename 编号 标题 / remove 编号 / stats / quit\n';
const finalInput = 'add 复习集合\nadd 练习文件\ndone 1\nrename 2 独立写工具\nlist\nstats\nquit\n';
const finalOutput = banner+'已保存\n已保存\n已保存\n已保存\n1 [x] 复习集合\n2 [ ] 独立写工具\n完成：1/2\n';
const quizzes = [
    {question:'original.complete() 返回 completed 后，original 的 done 是什么？',choices:['true，因为调用过完成','false，新状态在 completed 中','null，因为原对象被清空'],answer:1,explanation:'complete 返回新 Task；要改变集合中的任务，需要用新对象替换旧对象。'},
    {question:'先新增任务1、2，删除1后再新增，下一编号应是什么？',choices:['1，补上空位','2，当前只剩一条','3，编号独立于列表位置'],answer:2,explanation:'nextId 只在成功新增时推进，删除不回退，否则会复用旧身份。'},
    {question:'两条任务中，把任务1连续完成两次，完成进度是多少？',choices:['1/2','2/2','2/3'],answer:0,explanation:'按每条任务当前的 done 统计，同一任务重复完成仍只算一次。'},
    {question:'为什么解析 add 标题 时，split 的分割上限设为2？',choices:['只允许两个字的标题','保留命令后面的整段标题，包括内部空格','跳过所有输入检查'],answer:1,explanation:'第一段是命令，第二段保留余下参数；再由对应命令验证参数内容。'},
    {question:'文件里的状态文字是 maybe，应怎样恢复？',choices:['按 false 恢复并保存','跳过这条任务继续保存','拒绝整份恢复并保留原文件'],answer:2,explanation:'parseBoolean 对 maybe 返回 false，所以必须先校验允许值，不能让损坏的数据悄悄通过。'},
    {question:'文件系统不支持 ATOMIC_MOVE 时，这个项目怎样处理？',choices:['报告保存失败并停止，不显示已保存','仍显示已保存','先清空旧文件再慢慢写'],answer:0,explanation:'这里不回退到普通覆盖；用户可以检查路径或换到支持原子替换的文件系统。'},
    {question:'用什么证据确认编号测试真的能发现错误？',choices:['测试代码行数足够多','故意破坏 nextId 更新时失败，修复后通过','只输出一行测试通过'],answer:1,explanation:'对照错误实现和修复实现，确认断言碰到了真实的编号规则。'},
    {question:'要证明本机工程已实现持久化，至少还要做什么？',choices:['在一次运行里打印两遍列表','只查看在线示例输出','退出进程，重新启动，再读取同一文件'],answer:2,explanation:'跨进程重启后仍保留任务，才能排除数据只保存在内存中的情况。'}
];

export default [{
    number:25, title:'交付一个能持续使用的学习待办', stage:5,
    summary:'从数据规则到交互、保存与测试，用一个可下载的小工具串起 Java 核心知识。',
    sources:[
        {title:'Oracle：record 数据类',url:'https://docs.oracle.com/en/java/javase/17/language/records.html'},
        {title:'Oracle：LinkedHashMap 与插入顺序',url:'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html'},
        {title:'Oracle：Files 读写与原子移动',url:'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html'},
        {title:'Oracle：jar 打包与设置入口',url:'https://docs.oracle.com/en/java/javase/17/docs/specs/man/jar.html'},
        {title:'Oracle：javac 多源文件编译',url:'https://docs.oracle.com/en/java/javase/17/docs/specs/man/javac.html'}
    ],
    lessons:[
        lesson('先定义一条合法的任务','用 record 表达任务，在创建时挡住无效数据。',[
            ['数据模型','可以把上面三项排成一张小表，列名依次是 id、title、done。写 record Task(int id, String title, boolean done)，就把这一行数据声明成了一个记录类。Java 会提供构造方法、id() 等读取方法，也会根据这三项内容实现 equals。'],
            ['构造校验','创建任务时，编号从 1 开始，标题要有内容。在 public Task { … } 里写下这几项检查，这叫紧凑构造方法。遇到不合要求的输入就抛出 IllegalArgumentException，创建过程在这里停止。'],
            ['标题规则','后面要把任务存进文本文件，一行放一条，列与列用制表符隔开。标题里若混进换行或制表符，读回时就会多一行或多一列。所以先检查原文里的控制字符，再用 strip() 去掉首尾空白，最后把长度限制在 80 个 UTF-16 单元以内。'],
            ['修改与新对象','假设 old 是原来的任务。执行 Task next = old.complete();，方法会用原编号、原标题和 true 创建新记录。现在看 next.done() 是 true，old.done() 还是 false。下一节再让整本任务簿换上这条新记录。'],
            ['不变性的范围','这条任务的字段是 int、boolean 和 String。前两项是基本类型，字符串本身也不可变。因此拿到旧记录的人以后再读，看到的还是原来的内容。']
        ],model,'1 [x] 复习变量\nfalse\n','        Task original = new Task(1, "  复习变量  ", false);\n        Task completed = original.complete();',[
            ['Task completed =','complete 返回新对象；original 的状态仍是 false。'],['public Task {','所有创建入口都要经过同一份校验。']
        ],['保留修改前的任务','修正 complete。调用后返回的新任务应为已完成，原来的任务仍是未完成。','new Task(id, title, true)','new Task(id, title, false)'],
        task('检验任务标题能否为空','给 Task 传入一个只有空格的标题。捕获 IllegalArgumentException 时，输出“拒绝空标题”。再创建一条合法任务，编号为 2，标题为“练习变量”，状态为未完成，打印它的显示文字。',program(`        try { new Task(1, "   ", false); }
        catch (IllegalArgumentException invalid) { System.out.println("拒绝空标题"); }
        System.out.println(new Task(2, "练习变量", false).display());`,['task']),'拒绝空标题\n2 [ ] 练习变量\n','','',['Task','catch']),
        {from:'  复习变量  ',to:'  复习方法  ',output:'1 [x] 复习方法\nfalse\n',explanation:'只换标题，构造方法仍去掉首尾空白，完成状态的处理不变。'}),

        lesson('让编号独立于列表位置','用稳定编号查找任务，删除后也不复用旧编号。',[
            ['集合选择','TaskBook 用 LinkedHashMap<Integer, Task> 存任务。左边的 Integer 是用来查找的编号，右边的 Task 是整条记录。这样既能按编号找任务，也能按最初加入的顺序逐条展示。'],
            ['新增流程','字段 nextId 记着下一次能发的号。假设现在是 2，先用局部变量 following 记下 3，再拿 2 和标题去建 Task。确认建好了、也放进表了，最后才把 nextId 更新为 3。'],
            ['编号耗尽','编号用 int，还有用到上限的一天。普通加法越过最大值会绕到负数。Math.addExact(nextId, 1) 改为在越界时抛出 ArithmeticException，这样连下一号都存不下时，新增会在写表之前停住。'],
            ['按身份删除','删除 1 号时，先让 require(1) 确认任务存在，再调用 tasks.remove(1)。删除只少一条记录，发号顺序继续向前。否则有人拿着旧编号查“理解集合”，可能查到后来新增的另一件事。'],
            ['读取快照','all() 通过 List.copyOf 返回一份只读清单，顺序和取出时一样。列表里又是不可变的 Task。过一会儿即使任务簿有了变化，你手里的清单也还能用来对照修改前的内容。']
        ],identifiers,'3\n2 [ ] 练习文件\n3 [ ] 整理代码\n','        book.remove(1);\n        Task next = book.add("整理代码");',[
            ['nextId = following','只在新任务校验并加入成功后推进编号。'], ['book.remove(1);','删除旧任务后，新任务仍沿用递增编号。']
        ],['删除后接着原编号新增','删除任务 1 后再次新增，任务 2 应该还在，新任务编号应为 3。检查 nextId 在删除前后发生了什么变化。','nextId = following;','nextId = 1;'],
        task('让新增失败不占用编号','先添加“读书”，再尝试添加一个空标题，捕获异常后继续添加“写代码”。空标题不占用编号。依次输出两个合法任务的编号，再输出任务总数。',program(`        TaskBook book = new TaskBook();
        System.out.println(book.add("读书").id());
        try { book.add(" "); } catch (IllegalArgumentException invalid) { }
        System.out.println(book.add("写代码").id());
        System.out.println(book.all().size());`),'1\n2\n2\n','','',['add','catch']),
        {from:'"整理代码"',to:'"整理错题"',output:'3\n2 [ ] 练习文件\n3 [ ] 整理错题\n',explanation:'标题变化不会影响编号；第三项仍是3。'}),

        lesson('修改、筛选和统计用同一份真实状态','通过任务簿更新状态，让列表与完成数保持一致。',[
            ['读取后替换','调用 book.complete(1) 后，任务簿先用 require(1) 找到原任务，再用原任务的 complete() 创建已完成的新记录，最后 put 到原来的 1 号下面。改名也沿用这三步，只有新标题通过校验才会替换。'],
            ['找不到任务','用户输入旧编号时，那项任务可能早就删了。tasks.get(id) 找不到会交回 null。require 在这里抛出带编号的“找不到任务”异常，用户可以直接核对编号，改名也不会意外变成新增。'],
            ['幂等更新','完成一次和完成两次，最后看到的状态一样。这样的更新叫幂等。要显示完成数，就让 completed() 每次查看当前记录，数有几条 done 为 true。这样就算重复点击，真实完成数也不会跟着多加一。'],
            ['筛选与总数','只显示未完成项，循环里加上 if (!task.done()) 就行。没有显示的任务仍在原表里，所以显示进度时，总数从 book.all().size() 取。进度“1/2”里的斜杠是显示用的文字，写成 completed + "/" + total，就能把两个数字都保留下来。'],
            ['验收边界','确认更新逻辑是否可靠，可以从空清单、未知编号、重复完成、改成空标题四种情况开始。直接调用 Task 和 TaskBook 验证，换成控制台或以后从文件读取，这些规则都还在。']
        ],updates,'完成：1/2\n2 [ ] 独立写接口\n','        book.complete(1);\n        book.complete(1);',[['public long completed()','从当前状态计算完成数，重复完成也只算一项。'],['book.complete(1);','连续完成同一项，状态和计数不重复累加。']],
        ['只统计已完成的任务','只把 done 为 true 的任务计入完成数。查看未完成列表后，任务簿里的任务总数应保持不变。','.filter(Task::done)',''],
        task('删除任务后重新统计','依次添加“读代码”和“写代码”。完成任务 2，删除任务 1，打印完成进度。再尝试给任务 1 改名，捕获异常时输出“找不到原任务”。最后打印仍在任务簿里的任务 2。',program(`        TaskBook book = new TaskBook();
        book.add("读代码"); book.add("写代码");
        book.complete(2); book.remove(1);
        System.out.println("完成：" + book.completed() + "/" + book.all().size());
        try { book.rename(1, "新标题"); }
        catch (IllegalArgumentException invalid) { System.out.println("找不到原任务"); }
        System.out.println(book.all().get(0).display());`),'完成：1/1\n找不到原任务\n2 [x] 写代码\n','','',['remove','catch']),
        {from:'"独立写接口"',to:'"自己画类图"',output:'完成：1/2\n2 [ ] 自己画类图\n',explanation:'改名不改变 done 和 id，完成数仍是1。'}),

        lesson('让用户连续输入，并从输入错误中恢复','把命令解析和任务规则分开，错误输入后仍能继续操作。',[
            ['输入循环','先用 input.hasNextLine() 看还有没有下一行，再用 input.nextLine() 取走这一行。来自键盘时可能要等人按回车；来自文件时，读到文件末尾就结束。'],
            ['命令和参数','对 add 复习 Java 集合 调用 line.split("\\\\s+", 2)，得到两段："add" 和 "复习 Java 集合"。第一段告诉我们该做什么，第二段刚好是完整标题。若第一段是 rename，就把第二段再切一次，取出编号和新标题。'],
            ['转换与校验','处理 done 1 要过两关。先用 Integer.parseInt 把字符串 "1" 变成数字 1。再把 1 交给 TaskBook，请它找出这条任务并标为完成。'],
            ['错误恢复','示例把 try 放在 while 循环里面，只围住本轮的 execute。第二行出错时，catch 打印“输入有误”，随后回到循环开头。若把整个循环放进 try，跳到 catch 时就已经离开了循环。'],
            ['交互和保存分开','外层怎样知道要不要存盘？看 execute 的返回值。成功执行 add、done、rename、remove 后返回 true，表示要保存；list、stats 查完就返回 false，省去一次文件写入。'],
            ['练习范围','本节用一段固定文字代替键盘，所以每次运行都能重现同一个错误。换成 new Scanner(System.in, StandardCharsets.UTF_8) 就能读取按 UTF-8 输入的命令。最后一节会把它接到真实的文件上。']
        ],commands,'输入有误\n1 [ ] 方法与参数\n完成：0/1\n','                try { execute(book, line); }\n                catch (IllegalArgumentException invalid) { System.out.println("输入有误"); }',[
            ['String[] parts = line.split','只分两段，带空格的标题留在第二段。'],['try { execute(book, line); }','每次输入单独处理，输入错误不结束循环。']
        ],['保留带空格的标题','修正命令的分割次数，让 add 把包含空格的完整标题传给任务簿。其他命令仍按原来的方式读取。','line.split("\\\\s+", 2)','line.split("\\\\s+", 1)'],
        task('比较查询和修改的返回值','新建任务簿。用 execute 依次执行“add 练习输入”“list”“done 1”，每执行一次就打印它的返回值。注意 list 还会显示一行任务。观察哪个返回值表示需要保存。',program(`        TaskBook book = new TaskBook();
        System.out.println(execute(book, "add 练习输入"));
        System.out.println(execute(book, "list"));
        System.out.println(execute(book, "done 1"));`,['task','book'],execute),'true\n1 [ ] 练习输入\nfalse\ntrue\n','','',['execute']),
        {from:'rename 1 方法与参数',to:'rename 1 输入与循环',output:'输入有误\n1 [ ] 输入与循环\n完成：0/1\n',explanation:'只改一条有效命令的标题；前面的错误编号仍被捕获。'}),

        lesson('为重启保留编号，也严格检查文件内容','制定明确的文本格式，让保存与恢复得到相同的任务状态。',[
            ['序列化','把任务簿写成一段文字叫序列化。这里由 encode 来写：第一行说明这是什么文件、格式版本和下一编号；从第二行起，每行按编号、完成状态、标题的顺序写一条任务。decode 照着这份约定把文字读回对象。'],
            ['格式边界','在标题里写“复习 集合”很自然。要让中间的普通空格留在标题里，我们用制表符分列，用换行分隔任务。Task 在创建时会拒绝标题里的制表符和换行，以后若想支持多行标题，还需要约定转义规则或改用别的格式。'],
            ['下一编号','现在只剩一项，若按“任务数加一”发号，就会再次发出 2。即使找出最大编号再加一，删掉最后几项后也会用到发过的号码。把 nextId 单独写进头行，下次就能接着发号。'],
            ['严格解析','读一条任务时，先用 split("\\t", -1) 得到各列，数一数是否正好三列。再逐列核对内容，尤其是第二列：只认小写的 true 和 false，遇到其他拼法就指出这一行有问题。'],
            ['重复与越界','任务编号从 1 开始，每个都应小于 nextId，还要互不相同。若用普通 put 存入第二条 2 号任务，第一条就会被盖掉。putIfAbsent 遇到已占用的编号时会留下旧值，并把它返回给我们。'],
            ['整体成功才采用','想象把旧账本誊到一本新本子里，抄到最后一行才发现有两个 2 号。decode 从一开始就在新建的局部任务簿里填写，遇到错误就抛出异常。只有整份都读对了，才把新簿交给调用者。']
        ],format,'2 [x] 练习文件\n3\n','        TaskBook restored = TaskBook.decode(book.encode().lines().toList());\n        System.out.println(restored.all().get(0).display());',[
            ['book.nextId = Integer.parseInt','恢复保存的下一编号，不按当前条数猜测。'],['TaskBook restored =','先把内存转成文字，再从文字恢复一份新对象。']
        ],['从文件恢复下一编号','文件里保留了任务 2，文件头记录的 nextId 是 3。重启后新增的任务应当沿用文件头记录的编号。','book.nextId = Integer.parseInt(header[2]);','book.nextId = 1;'],
        task('分别检查状态和编号','准备两份数据，每份都有合法的文件头。第一份里某条任务的状态为 maybe，第二份里两条任务都用编号 1。\n分别用独立的 try/catch 调用 TaskBook.decode。捕获异常时，第一份输出“拒绝异常状态”，第二份输出“拒绝重复编号”。',program(`        try { TaskBook.decode(List.of("STAR-TASKS\\t1\\t2", "1\\tmaybe\\t复习")); }
        catch (IllegalArgumentException invalid) { System.out.println("拒绝异常状态"); }
        try { TaskBook.decode(List.of("STAR-TASKS\\t1\\t2", "1\\tfalse\\t复习", "1\\ttrue\\t练习")); }
        catch (IllegalArgumentException invalid) { System.out.println("拒绝重复编号"); }`),'拒绝异常状态\n拒绝重复编号\n','','',['decode','catch']),
        {from:'"复习输入"',to:'"复习输出"',output:'2 [x] 练习文件\n3\n',explanation:'恢复后新增的标题不影响已有状态与下一编号。'}),

        lesson('先写临时文件，再替换旧数据','明确保存成功与失败的边界，避免截断正在使用的数据文件。',[
            ['路径和编码','保存时传入的 Path 可以理解为一张写着地址的纸条。这个地址下可能已经有文件，也可能什么都没有。load 读和 save 写都约定用 UTF-8，这样存进去的“阅读”两个字，读回来也能照原样显示。'],
            ['首次运行','第一次运行还没有数据文件，load 收到 NoSuchFileException 就交给你一本空簿。若文件明明在，却因权限或内容问题读不出来，程序会提示原因并暂停使用这份数据，免得下次拿空簿盖掉旧文件。'],
            ['安全替换','用 Files.writeString 的默认方式直接重写旧文件，一开始就会清空旧内容。若中途失败，原来那十条也可能找不全。项目先写一份临时文件，写完并关闭后，才用 Files.move 请求一次切换到新版本。'],
            ['不支持时失败','这里的“原子”说的是，沿着正式路径打开文件，看到的是切换前或切换后的一整份。Files.move 加上 ATOMIC_MOVE 是向文件系统提出这项要求。遇到不支持的情况，本项目会报告失败，保留这个要求。'],
            ['反馈顺序','执行 done 命令后，最先变化的是内存里的任务簿。等 save 正常返回，程序才打印“已保存”。如果保存失败，下载版会停下来，提示你检查路径、权限或磁盘状况。'],
            ['本机与在线','本节程序在临时目录里写入、读回，再清理自己创建的文件。网页上的运行环境也只用于本次练习。想关掉程序明天接着用，可以下载工程，在自己的电脑上指定一份固定的数据文件。']
        ],disk,'1 [ ] 阅读 UTF-8\n1\n','            TaskStore.save(file, book);\n            TaskBook restored = TaskStore.load(file);',[
            ['Files.move(temporary','新内容完整写出后再原子替换；失败不伪报保存成功。'],['TaskStore.save(file, book);','写完再 load，检查从同一路径能读回什么。']
        ],['让任务簿能从文件读回来','现在文件里写入的是空字符串。改为写入任务簿编码后的完整文字，重新读取，核对标题和完成状态。','Files.writeString(temporary, book.encode(),','Files.writeString(temporary, "",'],
        task('重新打开任务簿检查完成状态','在本次创建的临时目录中使用 tasks.tsv。依次添加“复习异常”和“练习保存”，完成任务 2。用 save 保存，再调用 load 读回数据。\n打印读回的两条任务和完成数量。用 finally 清理本次创建的文件和目录。',program(`        Path folder = Files.createTempDirectory("star-tasks-write-");
        Path file = folder.resolve("tasks.tsv");
        try {
            TaskBook book = new TaskBook();
            book.add("复习异常"); book.add("练习保存"); book.complete(2);
            TaskStore.save(file, book);
            TaskBook restored = TaskStore.load(file);
            for (Task task : restored.all()) System.out.println(task.display());
            System.out.println(restored.completed());
        } finally { Files.deleteIfExists(file); Files.delete(folder); }`,['task','book','store']),'1 [ ] 复习异常\n2 [x] 练习保存\n1\n','','',['save','load','finally']),
        {from:'"阅读 UTF-8"',to:'"练习 UTF-8"',output:'1 [ ] 练习 UTF-8\n1\n',explanation:'新标题写入并读回；完成数量的计算不变。'}),

        lesson('让测试真的发现错误','用程序检查状态和边界，失败时明确停止。',[
            ['验收条件','先把“功能正常”说得具体一些。一本新簿子里加了三项，只对第一项连续执行两次 done，这时完成数应为 1，总数仍为 3。两个数字都能直接从任务簿里取出来检查。'],
            ['失败就停止','check 接收一个判断和一段说明。判断为真，程序往下走；判断为假，就抛出 IllegalStateException，指出哪条规则没通过。示例最后一行“通过”只有在前面各项都顺利完成时才会打印。'],
            ['安排与操作','一项测试可以写成三段：准备一本新的任务簿，执行想检查的操作，对照预期读出结果。每次从相同的起点开始，今天发现的错误明天也能重现。下一项测试再换一组输入或换个操作顺序。'],
            ['反例验证','测试本身也值得试一试。把代码复制一份，暂时让 completed() 直接返回任务总数，观察原先通过的哪一项现在会失败。再把实现还原，确认同一组输入又能通过。'],
            ['分层验证','想验证编号，就直接调用内存里的 TaskBook；想验证保存，就写一份真实文件再读回来；想验证第二天还能接着用，就彻底退出程序再启动。越靠后，检查的环节越多。']
        ],tests,'通过：编号、幂等完成与编解码\n','        check(book.add("写集合").id() == 2, "删除后编号不复用");\n        book.complete(2);',[
            ['if (!condition)','检查失败就抛异常，不继续打印通过。'],['check(book.add','判断真实返回值，故意改坏编号时这里必须失败。']
        ],['检查测试本身会不会漏错','删除任务 1 后再新增，编号应为 2。先改正测试的预期值，再临时改错 add，观察测试能否报告失败。验证后恢复 add，重新运行。','id() == 2, "删除后编号不复用"','id() == 1, "删除后编号不复用"'],
        task('检查改名失败后的任务簿','添加“读文件”，尝试把标题改为空白并捕获异常。用 check 验证：改名确实被拒绝，标题仍是“读文件”，任务总数仍为 1，下一编号仍为 2。全部通过后打印“通过：失败修改不破坏数据”。',program(`        TaskBook book = new TaskBook();
        book.add("读文件");
        boolean rejected = false;
        try { book.rename(1, " "); } catch (IllegalArgumentException invalid) { rejected = true; }
        check(rejected, "确实拒绝空标题");
        check(book.all().get(0).title().equals("读文件"), "保留标题");
        check(book.all().size() == 1, "保留总数");
        check(book.nextId() == 2, "保留下一编号");
        System.out.println("通过：失败修改不破坏数据");`,['task','book'],ensure),'通过：失败修改不破坏数据\n','','',['check','rename']),
        {from:'"写集合"',to:'"画集合图"',output:'通过：编号、幂等完成与编解码\n',explanation:'换一个合法标题不应影响编号、完成状态和文件编解码的规则。'}),

        lesson('交付并重新启动自己的学习待办','把命令、规则和文件接起来，完成一个能持续使用的小工具。',[
            ['文件分工','打开下载的工程，可以沿着一条 add 命令认出四个文件。Main 读入命令，TaskBook 分配编号，Task 检查标题并记下这条任务，最后由 TaskStore 写入文件。'],
            ['编译与运行','装好 JDK 17 或更高版本，在这四个文件所在的目录打开终端。先执行 javac -encoding UTF-8 --release 17 Main.java Task.java TaskBook.java TaskStore.java。编译成功后，再执行 java "-Dfile.encoding=UTF-8" Main。看到命令提示，就可以逐行输入了。'],
            ['持续使用','启动时 Main 先让 TaskStore 读取任务簿。默认用当前工作目录里的 tasks.tsv。每次成功修改后保存一遍，list 和 stats 只是查看。想在不同目录打开同一本簿子，可以把它的完整文件路径传给 Main。'],
            ['输入失败和存储失败','输入 done abc，改正后就能继续。若启动时数据文件损坏，或者修改后保存失败，程序会提示问题并退出。这时先保留原文件，检查路径、权限和文件内容，再决定怎样恢复。'],
            ['交付验收','先添加两项，完成其中一项，给另一项改名，用 stats 确认完成数。输入 quit 退出，再用刚才的命令启动，输入 list 逐项核对。下载包的 README 里有一套可以照着复做的步骤。'],
            ['独立扩展','可以给工程加一条 open 命令，让它只列出未完成的任务。先试空簿，再试全部完成、全部未完成和两种状态都有的情况。等你能说清每种情况应该显示哪些行，再考虑增加搜索或截止日期。']
        ],fullProgram,finalOutput,'                        if (changed) {\n                            TaskStore.save(path, book);',[
            ['TaskStore.save(path, book);','保存成功返回后才显示“已保存”；失败交给外层处理并停止。']
        ],['用任务总数计算完成比例','stats 的分子是已完成数，分母是全部任务数。修正计算分母的代码，让还有未完成项的任务簿显示正确进度。','book.completed() + "/" + book.all().size()','book.completed() + "/" + book.completed()'],
        task('用 open 列出未完成的任务','在任务簿的 execute 中新增 open 命令。无参数时只列出未完成任务，若一条也没有，就不打印任务行。正常查询返回 false，表示无需保存。\n若多传了参数，就像 list 一样抛出参数异常，由外层提示“输入有误：open 不需要参数”。这次也不保存，接着读下一条命令。\n保留原来的启动提示、其他命令和保存方式。从空任务簿开始，用题目给出的输入依次添加两项、完成第 1 项，再执行 open、stats 和 quit。应只列出任务 2，完成统计仍是 1/2。另一组输入还会检查多条未完成任务和多余参数。',fullProgram.replace('            case "stats" -> {',`            case "open" -> {
                if (!value.isEmpty()) throw new IllegalArgumentException("open 不需要参数");
                for (Task task : book.all()) if (!task.done()) System.out.println(task.display());
                return false;
            }
            case "stats" -> {`),banner+'已保存\n已保存\n已保存\n2 [ ] 整理错题\n完成：1/2\n','','add 复习集合\nadd 整理错题\ndone 1\nopen\nstats\nquit\n',['done','execute']),
        {from:'"已保存"',to:'"保存成功"',output:finalOutput.replaceAll('已保存','保存成功'),explanation:'只改保存成功后的提示，不改变数据写入时机或实际状态。'},
        {exampleInput:finalInput,labStart:'下载工程并按 README 编译，在自己的终端实际运行，不用在线临时文件替代持久化验收。',verify:'退出并重新启动仍保留任务；非法输入能恢复；坏文件和保存失败均不会误报成功。'})
    ].map((item,index)=>{
        const guide = guides[index];
        const check = {...item.check, hints:guide.repair, explanation:guide.repair.join('')};
        return {...item, quiz:quizzes[index], walkthrough:guide.trace, practice:check, check,
            writing:{...item.writing, hints:guide.write, explanation:guide.write.join(''),
                ...(index === 7 ? {verificationCases:[{
                    stdin:'open\nadd 读书\nadd 画图\nopen\nopen 1\ndone 1\ndone 2\nopen\nstats\nquit\n',
                    target:banner+'已保存\n已保存\n1 [ ] 读书\n2 [ ] 画图\n输入有误：open 不需要参数\n已保存\n已保存\n完成：2/2\n'
                }]} : {})},
            lab:{...item.lab, steps:guide.lab, verify:guide.verify}};
    })
}];
