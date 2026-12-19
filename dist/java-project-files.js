// The course snippets and the downloadable project use these same implementations.
export const taskSource = `public record Task(int id, String title, boolean done) {
    public Task {
        if (id < 1) throw new IllegalArgumentException("编号必须为正整数");
        if (title == null || title.isBlank())
            throw new IllegalArgumentException("标题不能为空");
        if (title.codePoints().anyMatch(Character::isISOControl))
            throw new IllegalArgumentException("标题不能含控制字符");
        title = title.strip();
        if (title.length() > 80)
            throw new IllegalArgumentException("标题最多80个UTF-16单元");
    }
    public Task complete() { return new Task(id, title, true); }
    public Task rename(String title) { return new Task(id, title, done); }
    public String display() { return id + " [" + (done ? "x" : " ") + "] " + title; }
}`;

export const bookSource = `public class TaskBook {
    private final LinkedHashMap<Integer, Task> tasks = new LinkedHashMap<>();
    private int nextId = 1;

    public Task add(String title) {
        int following = Math.addExact(nextId, 1);
        Task task = new Task(nextId, title, false);
        tasks.put(task.id(), task);
        nextId = following;
        return task;
    }
    public void complete(int id) {
        tasks.put(id, require(id).complete());
    }
    public void rename(int id, String title) {
        tasks.put(id, require(id).rename(title));
    }
    public void remove(int id) {
        require(id);
        tasks.remove(id);
    }
    private Task require(int id) {
        Task task = tasks.get(id);
        if (task == null) throw new IllegalArgumentException("找不到任务：" + id);
        return task;
    }
    public List<Task> all() { return List.copyOf(tasks.values()); }
    public long completed() { return tasks.values().stream().filter(Task::done).count(); }
    public int nextId() { return nextId; }

    public String encode() {
        StringBuilder text = new StringBuilder("STAR-TASKS\\t1\\t" + nextId + "\\n");
        for (Task task : tasks.values())
            text.append(task.id()).append('\\t').append(task.done()).append('\\t')
                .append(task.title()).append('\\n');
        return text.toString();
    }
    public static TaskBook decode(List<String> lines) {
        if (lines.isEmpty()) throw new IllegalArgumentException("缺少文件头");
        String[] header = lines.get(0).split("\\t", -1);
        if (header.length != 3 || !header[0].equals("STAR-TASKS") || !header[1].equals("1"))
            throw new IllegalArgumentException("不支持的文件格式");
        TaskBook book = new TaskBook();
        try {
            book.nextId = Integer.parseInt(header[2]);
        } catch (NumberFormatException badNumber) {
            throw new IllegalArgumentException("第1行：下一编号不是有效的整数", badNumber);
        }
        if (book.nextId < 1) throw new IllegalArgumentException("第1行：下一个编号必须为正整数");
        for (int i = 1; i < lines.size(); i++) {
            String[] fields = lines.get(i).split("\\t", -1);
            if (fields.length != 3 || !(fields[1].equals("true") || fields[1].equals("false")))
                throw new IllegalArgumentException("第" + (i + 1) + "行格式错误");
            Task task;
            try {
                task = new Task(Integer.parseInt(fields[0]), fields[2], Boolean.parseBoolean(fields[1]));
            } catch (NumberFormatException badNumber) {
                throw new IllegalArgumentException("第" + (i + 1) + "行：任务编号不是有效的整数", badNumber);
            } catch (IllegalArgumentException invalid) {
                throw new IllegalArgumentException("第" + (i + 1) + "行：" + invalid.getMessage(), invalid);
            }
            if (task.id() >= book.nextId || book.tasks.putIfAbsent(task.id(), task) != null)
                throw new IllegalArgumentException("第" + (i + 1) + "行编号重复或超出范围");
        }
        return book;
    }
}`;

export const storeSource = `public class TaskStore {
    public static TaskBook load(Path path) throws IOException {
        try {
            return TaskBook.decode(Files.readAllLines(path, StandardCharsets.UTF_8));
        } catch (NoSuchFileException missing) {
            return new TaskBook();
        } catch (IllegalArgumentException invalid) {
            throw new IOException("数据文件损坏：" + invalid.getMessage(), invalid);
        }
    }
    public static void save(Path path, TaskBook book) throws IOException {
        Path target = path.toAbsolutePath();
        Path temporary = Files.createTempFile(target.getParent(), ".star-tasks-", ".tmp");
        try {
            Files.writeString(temporary, book.encode(), StandardCharsets.UTF_8);
            // 只允许原子移动。目标已存在时，若文件系统拒绝替换就报告失败。
            Files.move(temporary, target, StandardCopyOption.ATOMIC_MOVE);
        } catch (IOException | RuntimeException failure) {
            try { Files.deleteIfExists(temporary); }
            catch (IOException | SecurityException cleanup) { failure.addSuppressed(cleanup); }
            throw failure;
        }
    }
}`;

export const mainSource = `public class Main {
    public static void main(String[] args) {
        try {
            Path path = Path.of(args.length == 0 ? "tasks.tsv" : args[0]);
            TaskBook book = TaskStore.load(path);
            System.out.println("学习待办：add 标题 / list / done 编号 / rename 编号 标题 / remove 编号 / stats / quit");
            try (Scanner input = new Scanner(System.in, StandardCharsets.UTF_8)) {
                while (input.hasNextLine()) {
                    String line = input.nextLine().strip();
                    if (line.equals("quit")) break;
                    if (line.isEmpty()) continue;
                    try {
                        boolean changed = execute(book, line);
                        if (changed) {
                            TaskStore.save(path, book);
                            System.out.println("已保存");
                        }
                    } catch (IllegalArgumentException | ArithmeticException invalid) {
                        System.out.println("输入有误：" + invalid.getMessage());
                    }
                }
            }
        } catch (IOException | InvalidPathException | SecurityException failure) {
            System.err.println("未能读取或保存，程序已停止；请保留原文件并检查路径与权限。" + failure.getMessage());
            System.exit(1);
        }
    }
    static boolean execute(TaskBook book, String line) {
        String[] parts = line.split("\\\\s+", 2);
        String value = parts.length == 2 ? parts[1] : "";
        switch (parts[0]) {
            case "add" -> book.add(value);
            case "done" -> book.complete(Integer.parseInt(value));
            case "remove" -> book.remove(Integer.parseInt(value));
            case "rename" -> {
                String[] edit = value.split("\\\\s+", 2);
                if (edit.length != 2) throw new IllegalArgumentException("用法：rename 编号 新标题");
                book.rename(Integer.parseInt(edit[0]), edit[1]);
            }
            case "list" -> {
                if (!value.isEmpty()) throw new IllegalArgumentException("list 不需要参数");
                if (book.all().isEmpty()) System.out.println("暂无任务");
                for (Task task : book.all()) System.out.println(task.display());
                return false;
            }
            case "stats" -> {
                if (!value.isEmpty()) throw new IllegalArgumentException("stats 不需要参数");
                System.out.println("完成：" + book.completed() + "/" + book.all().size());
                return false;
            }
            default -> throw new IllegalArgumentException("未知命令：" + parts[0]);
        }
        return true;
    }
}`;

export const imports = `import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;`;
export function projectProgram(body, parts = ['task', 'book'], methods = '') {
    const helpers = {task: taskSource, book: bookSource, store: storeSource};
    return imports + '\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n' + body + '\n    }\n' + methods + '\n}\n\n' + parts.map(key => helpers[key].replace(/^public /, '')).join('\n\n');
}
export const fullProgram = imports + '\n\n' + mainSource + '\n\n' + [taskSource, bookSource, storeSource].map(source => source.replace(/^public /, '')).join('\n\n');
export const projectFiles = {
    'Main.java': imports + '\n\n' + mainSource + '\n',
    'Task.java': taskSource + '\n',
    'TaskBook.java': imports + '\n\n' + bookSource + '\n',
    'TaskStore.java': imports + '\n\n' + storeSource + '\n',
    'README.md': `# 学习待办 · Java 17 实战工程

对应课程第25章。只用 JDK 标准库，无需下载第三方依赖。

1. 安装 JDK 17 或更高版本，在解压后的目录打开终端。
2. 编译：\`javac -encoding UTF-8 --release 17 Main.java Task.java TaskBook.java TaskStore.java\`
3. 运行：\`java "-Dfile.encoding=UTF-8" Main\`。默认文件是当前目录的 tasks.tsv。
4. 输入 add 阅读集合章节、add 写两道练习、done 1、rename 2 复习错题、list、stats、quit，每行一条。
5. 重新运行，输入 list：之前的标题、编号和完成状态必须保留。

也可用 \`java Main D:/自己的目录/tasks.tsv\` 指定文件，父目录必须存在。
Windows 终端显示中文异常时先切换 UTF-8（\`chcp 65001\`）。

## 可选：把程序打成 JAR

在工程目录执行以下两条命令，用专用的空 out 目录存放编译结果，再在第三条命令中指定数据文件。路径里有空格时用英文双引号括住。

\`\`\`text
javac -encoding UTF-8 --release 17 -d out Main.java Task.java TaskBook.java TaskStore.java
jar --create --file tasks.jar --main-class Main -C out .
java "-Dfile.encoding=UTF-8" -jar tasks.jar tasks.tsv
\`\`\`

入口在默认包，写 Main，不要写 Main.class。JAR 装的是程序，不是任务数据。若从另一目录运行，给出原数据文件的绝对路径。

## 文件怎样分工
- Task：编号、标题、完成状态；校验后才创建，修改产生新对象。
- TaskBook：按编号增删改查、统计、编解码，不操作控制台或磁盘。
- TaskStore：UTF-8 读取、临时文件与原子替换，不做业务修改。
- Main：命令循环、输入错误提示、保存成功后反馈；保存失败停止运行。

## 验收清单
- 空白标题、未知命令、非数字编号提示错误，下一条正确命令仍可执行。
- 删除任务1后新增任务，编号不能变回1；重复 done 不会重复计数。
- rename 允许标题含空格；空列表显示“暂无任务”。
- quit 或输入结束能退出；每次有效修改后即保存，list/stats 不写文件。
- 复制一份数据文件作实验，把状态改成 maybe 或制造重复编号：启动应报损坏并退出，不能跳过坏行后覆盖原文件。
- 故意用不存在的父目录启动：新增时保存失败，不应显示“已保存”。

## 范围和限制
这是单进程、本机、少量任务的命令行项目，不是多人网站。构造任务时拒绝制表符、换行等 ISO 控制字符，去掉首尾空白后允许 1 到 80 个 UTF-16 单元；不支持跨行标题。
文件头保存 nextId，删掉最后一项并重启也不会复用旧编号。nextId 到 2147483647 时无法预留下一号，故最后可发出的是 2147483646。
文件系统必须支持 ATOMIC_MOVE，第二次保存还需要支持原子替换已有文件；不支持时明确失败，避免回退成可能覆盖半份文件的方案。原子替换不等于断电持久性，也不负责多进程写冲突。
本课故意不加入登录、联网、数据库和图形界面；能完整交付并解释这个小工具后，再学习对应专题。
`
};
