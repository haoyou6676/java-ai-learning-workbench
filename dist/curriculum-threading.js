const blankNote = '写完整的 Main.java。等待时可能被中断，main 可以声明 throws InterruptedException。';

const lifecycleExample = `public class Main {
    private static int total;
    private static String workerName;
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            workerName = Thread.currentThread().getName();
            for (int number = 1; number <= 4; number++) {
                total += number;
            }
        }, "合计线程");
        worker.start();
        worker.join();
        System.out.println(workerName);
        System.out.println(total);
    }
}`;
const lifecyclePractice = `public class Main {
    private static boolean separate;
    private static int total;
    public static void main(String[] args) throws InterruptedException {
        Thread caller = Thread.currentThread();
        Thread worker = new Thread(() -> {
            separate = Thread.currentThread() != caller;
            for (int number = 1; number <= 3; number++) {
                total += number * number;
            }
        });
        worker.start();
        worker.join();
        System.out.println("独立线程：" + separate);
        System.out.println("平方和：" + total);
    }
}`;
const interruptCheck = `public class Main {
    private static int completed;
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            for (int index = 0; index < 5; index++) {
                if (Thread.currentThread().isInterrupted()) {
                    break;
                }
                completed++;
                if (completed == 2) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        worker.start();
        worker.join();
        System.out.println("完成项数：" + completed);
    }
}`;
const lifecycleWriting = `public class Main {
    private static int total;
    private static int completed;
    public static void main(String[] args) throws InterruptedException {
        Thread sumWorker = new Thread(() -> {
            for (int number = 1; number <= 5; number++) {
                total += number;
            }
        });
        Thread taskWorker = new Thread(() -> {
            for (int index = 0; index < 6; index++) {
                if (Thread.currentThread().isInterrupted()) {
                    break;
                }
                completed++;
                if (completed == 3) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        sumWorker.start();
        taskWorker.start();
        sumWorker.join();
        taskWorker.join();
        System.out.println("合计：" + total);
        System.out.println("完成项数：" + completed);
    }
}`;

const visibilityExample = `public class Main {
    private static int result;
    private static volatile boolean ready;
    private static volatile int count;
    public static void main(String[] args) throws InterruptedException {
        Thread writer = new Thread(() -> {
            result = 42;
            ready = true;
        });
        writer.start();
        writer.join();
        System.out.println(ready);
        System.out.println(result);
        int firstRead = count;
        int secondRead = count;
        count = firstRead + 1;
        count = secondRead + 1;
        System.out.println(count);
    }
}`;
const visibilityPractice = `public class Main {
    private static int total;
    private static volatile boolean ready = false;
    public static void main(String[] args) throws InterruptedException {
        Thread writer = new Thread(() -> {
            total = 8 + 9;
            ready = true;
        });
        writer.start();
        writer.join();
        System.out.println("就绪：" + ready);
        System.out.println("总计：" + total);
    }
}`;
const visibilityCheck = `public class Main {
    private static int result;
    private static volatile boolean ready;
    public static void main(String[] args) throws InterruptedException {
        int before = result;
        Thread writer = new Thread(() -> {
            result = 6 * 7;
            ready = true;
        });
        writer.start();
        writer.join();
        System.out.println("就绪：" + ready);
        System.out.println("当前结果：" + result);
    }
}`;
const visibilityWriting = `public class Main {
    private static int total;
    private static int items;
    private static volatile boolean ready;
    public static void main(String[] args) throws InterruptedException {
        Thread writer = new Thread(() -> {
            int[] scores = {7, 8, 9};
            for (int score : scores) {
                total += score;
                items++;
            }
            ready = true;
        });
        writer.start();
        writer.join();
        System.out.println("就绪：" + ready);
        System.out.println("项数：" + items);
        System.out.println("总分：" + total);
    }
}`;

const syncExample = `public class Main {
    static class Counter {
        private int value;
        synchronized void increment() {
            value++;
        }
        synchronized int get() {
            return value;
        }
    }
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        Runnable job = () -> {
            for (int index = 0; index < 1000; index++) {
                counter.increment();
            }
        };
        Thread first = new Thread(job);
        Thread second = new Thread(job);
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(counter.get());
    }
}`;
const syncPractice = `public class Main {
    static class Counter {
        private final Object lock = new Object();
        private int value;
        void add(int amount) {
            synchronized (lock) {
                value += amount;
            }
        }
        int get() {
            synchronized (lock) {
                return value;
            }
        }
    }
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        Runnable job = () -> {
            for (int index = 0; index < 100; index++) {
                counter.add(2);
            }
        };
        Thread first = new Thread(job);
        Thread second = new Thread(job);
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println("累计：" + counter.get());
    }
}`;
const syncCheck = `public class Main {
    static class Counter {
        private int value;
        synchronized void increment() {
            value++;
        }
        synchronized int get() {
            return value;
        }
    }
    public static void main(String[] args) throws InterruptedException {
        Counter shared = new Counter();
        Thread first = new Thread(() -> {
            for (int index = 0; index < 200; index++) {
                shared.increment();
            }
        });
        Thread second = new Thread(() -> {
            for (int index = 0; index < 300; index++) {
                shared.increment();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println("共享计数：" + shared.get());
    }
}`;
const syncWriting = `public class Main {
    private static int firstDone;
    private static int secondDone;
    static class Stock {
        private int quantity = 5;
        synchronized boolean take() {
            if (quantity < 1) {
                return false;
            }
            quantity--;
            return true;
        }
        synchronized int left() {
            return quantity;
        }
    }
    public static void main(String[] args) throws InterruptedException {
        Stock stock = new Stock();
        Thread first = new Thread(() -> {
            for (int index = 0; index < 4; index++) {
                if (stock.take()) {
                    firstDone++;
                }
            }
        });
        Thread second = new Thread(() -> {
            for (int index = 0; index < 4; index++) {
                if (stock.take()) {
                    secondDone++;
                }
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println("成功领取：" + (firstDone + secondDone));
        System.out.println("剩余库存：" + stock.left());
    }
}`;

export default [
    {
        number: 22,
        title: '多线程基础',
        stage: 4,
        summary: '启动和等待线程，分清可见性与原子性，再用同一把锁保护共享数据。',
        sources: [
            { title: 'Java 17：Thread 启动、等待与中断', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Thread.html' },
            { title: 'Java 语言规范：线程与锁、happens-before', url: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html' },
            { title: 'Oracle：同步方法', url: 'https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html' }
        ],
        lessons: [
            {
                title: '启动、等待与协作结束',
                objective: '用 start 启动独立线程，用 join 等待结果，并让任务响应中断请求。',
                subtitle: '任务可以分开做，读取结果前要等它做完。',
                paragraphs: [
                    'Runnable 描述要做的任务，Thread 承载任务。把 Lambda 交给 Thread，再调用 start 才会启动新线程。',
                    '直接调用 run 只是在当前线程执行普通方法。一个 Thread 对象只能 start 一次，结束后也不能重新启动。',
                    'join 让当前线程等待目标线程结束；等待成功后再读结果。谁先启动不代表谁先结束，不用 sleep 猜顺序。',
                    'interrupt 发出中断请求，不会强制终止任务。计算任务应检查 isInterrupted，主动退出；本课用固定次数的自中断练习。',
                    'join 可能抛出 InterruptedException，表示等待者被中断。此处由 main 声明抛出；实际捕获后应结束等待流程或恢复中断标记。'
                ],
                teachingExample: '        worker.start();\n        worker.join();\n        System.out.println(workerName);\n        System.out.println(total);',
                tokens: [
                    ['new Thread(() -> { ... })', '创建线程对象，并把 Lambda 里的代码作为它要执行的任务。'],
                    ['worker.start()', '启动独立线程；这个对象只能启动一次。'],
                    ['worker.join()', '让调用者等待 worker 结束，然后才执行后面的语句。'],
                    ['Thread.currentThread()', '取得正在执行当前代码的线程对象，可检查名字或中断状态。'],
                    ['isInterrupted()', '查看中断请求是否存在，不会清除这个标记。'],
                    ['interrupt()', '发出中断请求，任务仍需检查请求并选择如何退出。']
                ],
                terms: [
                    ['线程与并发', '线程是一条执行路径。并发表示多条路径可以交错推进，例如主线程等待、工作线程计算；不承诺每条路径同时占用处理器。'],
                    ['Runnable', '规定一个无参数、无返回值任务的接口。例如 () -> total = 10 可以作为 Runnable 交给 Thread。'],
                    ['join（等待结束）', '等待指定线程结束的方法。例如 worker.join() 返回后，主线程再读取 worker 算出的 total。'],
                    ['中断与协作取消', '中断是请求停止的信号，任务自己决定怎样安全退出。例如循环发现 isInterrupted() 为 true 后 break。'],
                    ['InterruptedException', '等待或部分阻塞操作被中断时抛出的异常。若捕获后不继续处理，可用 Thread.currentThread().interrupt() 恢复标记。']
                ],
                example: lifecycleExample,
                expectedOutput: '合计线程\n10\n',
                exampleNote: '工作线程只计算和保存名字，主线程 join 后统一打印，所以输出顺序固定。线程完成先后不靠启动顺序推断。',
                quiz: {
                    question: '希望任务在新线程执行，并在结束后读取结果，应该怎样调用？',
                    choices: ['先 run，再 sleep 固定一秒', '先 start，再 join', '对同一个对象调用两次 start'],
                    answer: 1,
                    explanation: 'start 启动新线程，join 等待它结束；run 不会创建执行路径，sleep 也不能保证任务已经完成。'
                },
                practice: {
                    title: '让平方和真正由新线程计算',
                    description: '现在直接调用 run，separate 必定为 false。改为启动独立线程，保留 join，计算 1、2、3 的平方和，依次打印“独立线程：true”和“平方和：14”。',
                    starter: lifecyclePractice.replace('worker.start();', 'worker.run();'),
                    answer: lifecyclePractice,
                    target: '独立线程：true\n平方和：14\n',
                    requirements: [{ any: ['start'], message: '请启动独立线程执行计算。' }, { any: ['join'], message: '请等待线程结束后打印。' }, { any: ['currentThread'], message: '请保留执行线程身份的比较。' }],
                    hints: ['平方和已经正确，先看 separate 是怎样比较执行线程身份的。', 'run 作为普通方法被 caller 调用，所以执行者仍然是 caller。', '把 worker.run() 改为 worker.start()，保留后面的 worker.join()。'],
                    explanation: '由 start 启动的执行线程与 caller 不同，身份比较稳定为 true；join 后读取平方和得到 14。',
                    stdin: ''
                },
                check: {
                    title: '响应任务发出的中断请求',
                    description: '任务计划最多做 5 项，完成 2 项后向自己发出中断请求。循环顶部条件写反，导致一项没做便退出。修复条件，让下一轮检测到中断时退出，输出“完成项数：2”。',
                    starter: interruptCheck.replace('if (Thread.currentThread().isInterrupted())', 'if (!Thread.currentThread().isInterrupted())'),
                    answer: interruptCheck,
                    target: '完成项数：2\n',
                    requirements: [{ any: ['interrupt'], message: '请在固定项数后发出中断请求。' }, { any: ['isInterrupted'], message: '请检查线程的中断状态。' }, { any: ['break'], message: '请在收到请求时退出循环。' }, { any: ['join'], message: '请等待任务结束再读取项数。' }],
                    hints: ['新线程开始执行时没有收到中断请求，不能因此退出。', '应在 isInterrupted() 为 true 时 break，完成第二项才设置标记。', '去掉 if 条件里的 !，保留固定上限、中断调用和 join。'],
                    explanation: 'interrupt 本身不跳出循环；下一轮检查到标记，任务执行 break。自中断只用来稳定练习协作退出，实际请求也可以来自其他线程。',
                    stdin: ''
                },
                lab: {
                    title: '把执行任务与打印结果分开',
                    steps: ['运行示例，找到启动、等待、打印三段代码，确认打印发生在 join 之后。', '把求和范围改为 1 到 6，仍由工作线程计算、主线程等完打印，结果应为 21。', '参考中断练习写一个最多处理 8 项的任务，完成 4 项后自中断；检查并退出，join 后打印 4。'],
                    verify: '计算不依赖固定睡眠；任务主动响应中断，每个已启动线程都被等待结束。'
                },
                takeaway: 'start 启动，join 等待；interrupt 发出请求，任务配合才会退出。'
            },
            {
                title: '分清可见性与原子性',
                objective: '用 volatile 表达简单状态发布，理解它不能让 count++ 成为不可分割的操作。',
                subtitle: '看得见修改，与多步操作不会被插入，是两件事。',
                paragraphs: [
                    'Java 内存模型（JMM）规定线程间共享数据的可见性规则。happens-before 表示规则保证的先后关系，不是按钟表时间猜测。',
                    '对 volatile 字段的写入与后续读取建立可见性关系。常用它发布 ready 这类状态；先写数据，再写就绪标记。',
                    'count++ 包含读旧值、加一、写回。volatile 不会把这三步变成整体，两个任务仍可能用同一个旧值覆盖结果。',
                    'start 前的操作对新线程可见，成功 join 后可看到目标线程的操作。本例由 join 保证结果读取，输出不能单独证明 volatile 的必要性。'
                ],
                teachingExample: '        Thread writer = new Thread(() -> {\n            result = 42;\n            ready = true;\n        });\n        writer.start();\n        writer.join();',
                tokens: [
                    ['volatile boolean ready', '把简单共享状态声明为 volatile，提供对应写入与读取的可见性规则。'],
                    ['result = 42;', '先准备普通数据，之后再发布就绪状态。'],
                    ['ready = true;', '宣布数据已准备好；其他线程仍需按正确协议读取这个状态。'],
                    ['writer.join()', '等待写入线程结束，并为之后读取它的结果提供可见性保证。'],
                    ['count = firstRead + 1;', '依据第一次读到的旧值写回，模拟复合操作的一部分。'],
                    ['count = secondRead + 1;', '再次依据相同旧值写回，会覆盖前一次结果；volatile 不会合并这两次更新。']
                ],
                terms: [
                    ['JMM（Java 内存模型）', '语言规定的一组线程共享内存规则。例如哪些操作之后，另一个线程可以保证看见先前写入。它不是某块实际内存的名字。'],
                    ['可见性', '一个线程写入的数据，按约定能被另一个线程正确读取。例如工作线程结束且 join 返回后，主线程读取其结果。'],
                    ['happens-before', '用于推理可见性和顺序的关系。例如线程中的操作 happens-before 其他线程成功 join 后的操作。'],
                    ['原子性与复合操作', '原子性指一次操作不会被当作几步插入。count++ 是读、改、写的组合，volatile 不能把它变成一个不可分割整体。'],
                    ['volatile（易变字段）', '修饰共享字段，为读写建立规定的可见性和顺序关系。例如 volatile boolean ready 可表达就绪状态，但不能代替多步操作的锁。']
                ],
                example: visibilityExample,
                expectedOutput: 'true\n42\n1\n',
                exampleNote: '前两行在 join 后读取。最后四条读写由主线程模拟两个任务都读到 0 的一种交错，确定得到 1；这不是随机竞争实验，也不是说真正的 count++ 每次都得到 1。',
                quiz: {
                    question: '两个线程各对 volatile int count 执行一次 count++，能保证最后一定是 2 吗？',
                    choices: ['能，volatile 会锁住加一过程', '不能，加一仍是多步读改写', '能，只要主线程最后打印'],
                    answer: 1,
                    explanation: 'volatile 为字段读写提供可见性规则，但整个 count++ 没有自动获得原子性；等待结束也无法补回已经丢失的更新。'
                },
                practice: {
                    title: '把常量改为可发布的就绪状态',
                    description: 'ready 被误写为 final 常量，工作线程不能把它改为 true。将字段声明改为 volatile 状态标记，保留先计算、后发布和 join，打印“就绪：true”与“总计：17”。',
                    starter: visibilityPractice.replace('private static volatile boolean ready', 'private static final boolean ready'),
                    answer: visibilityPractice,
                    target: '就绪：true\n总计：17\n',
                    requirements: [{ any: ['volatile'], message: '请按题意用 volatile 声明共享就绪字段。' }, { any: ['join'], message: '请等待写入线程结束后读取结果。' }],
                    hints: ['编译失败来自 ready 的声明：final 字段不能在这里再次赋值。', '本题要表达可写的共享状态，不是永久不变的常量。', '把 ready 声明里的 final 改为 volatile，保留赋值先后与 join。'],
                    explanation: 'volatile 满足本题明确要求的状态声明；成功 join 本身也保证本次结果可见，不能仅凭输出判断去掉 volatile 后是否安全。',
                    stdin: ''
                },
                check: {
                    title: '读当前结果，还是读旧副本',
                    description: 'before 保存的是工作线程启动前的 0，join 不会改变这个副本。保留 volatile 和 join，最后一行改为读取工作线程更新过的 result。',
                    starter: visibilityCheck.replace('"当前结果：" + result', '"当前结果：" + before'),
                    answer: visibilityCheck,
                    target: '就绪：true\n当前结果：42\n',
                    requirements: [{ any: ['volatile'], message: '请保留就绪状态的 volatile 声明。' }, { any: ['join'], message: '请等待线程结束后读取共享结果。' }, { any: ['result'], message: '请读取实际更新的结果字段。' }],
                    hints: ['before 是 int 值的复制，不是 result 的别名。', 'join 保证后续读取 result 能看到工作线程写入，不会重新计算已有局部变量。', '把最后一行拼接的 before 换为 result。'],
                    explanation: '同步规则保证正确读取共享字段，无法追溯修改以前保存的数值副本；输出由旧快照改为等待后的当前字段。',
                    stdin: ''
                },
                lab: {
                    title: '手动展开一次丢失更新',
                    steps: ['运行示例，确认前两行来自工作线程结果，最后一行是主线程内模拟的读改写。', '把两次写回改成 count = count + 1，顺序执行得到 2；说明为什么这个变化依赖每次重新读取。', '恢复两份旧值，并写下“读0、读0、写1、写1”的交错顺序；解释 volatile 为什么不能把两次写1合成2。'],
                    verify: '能区分状态可见与整个更新原子化；不把一次成功运行或固定 sleep 当作并发正确性的证明。'
                },
                takeaway: 'volatile 管可见性与顺序；复合更新还需要共同的同步协议。'
            },
            {
                title: '用同一把锁保护共享规则',
                objective: '用 synchronized 保护完整更新，并让参与线程使用同一对象上的锁。',
                subtitle: '检查和修改要一起完成，所有参与者还得使用同一把锁。',
                paragraphs: [
                    'synchronized 让同一把锁保护的代码一次只允许一个线程进入。把读、改、写放在一起，才能保护整个计数过程。',
                    '实例同步方法锁住 this，静态同步方法锁住对应的 Class 对象；同步块则锁括号里的对象，这几种锁并不总是同一把。',
                    '共享数据的相关访问必须遵守同一把锁。每次 new Object 当锁，或两个线程各操作一份计数器，都不能共同维护同一份结果。',
                    '释放锁与随后获得同一锁也有可见性关系。临界区尽量短；多把锁统一获取顺序，避免互相等锁，也别持锁等待需要它的线程。'
                ],
                teachingExample: '        synchronized void increment() {\n            value++;\n        }\n        synchronized int get() {\n            return value;\n        }',
                tokens: [
                    ['synchronized void increment()', '进入实例方法前先获得当前 Counter 对象的锁，再完整执行加一。'],
                    ['synchronized int get()', '读取也遵守同一实例锁，保持统一访问规则。'],
                    ['Counter counter = new Counter()', '只创建一份计数器，两个线程使用这同一个对象。'],
                    ['Runnable job', '两个线程复用同一份任务，任务捕获同一个 counter 引用。'],
                    ['first.join()', '等第一个线程完成；另一个线程也要分别 join。'],
                    ['synchronized (lock)', '同步块只锁指定对象；参与者必须传入同一个 lock。']
                ],
                terms: [
                    ['锁与监视器', 'Java 每个对象都关联监视器，可用作内置锁。例如两个线程都锁同一个 Counter，才会在它的同步方法前相互等待。'],
                    ['互斥与临界区', '互斥表示一次只有一个参与者进入；临界区是受锁保护的代码。例如把库存检查和扣减放进同一个同步方法。'],
                    ['不变量', '程序始终要维护的规则。例如库存不能小于零，必须把“还有货吗”和“扣一件”作为一个整体保护。'],
                    ['锁的身份', '决定是否互相排斥的是锁对象是否相同。例如 synchronized(new Object()) 每次产生不同对象，不能共同保护共享字段。'],
                    ['死锁', '线程互相等待对方持有的锁，谁也无法继续。例如甲先拿A再等B、乙先拿B再等A；应统一拿锁顺序并减少嵌套。']
                ],
                example: syncExample,
                expectedOutput: '2000\n',
                exampleNote: '两个线程各加一千次，共享同一个 Counter。每次加一都持有该实例锁，主线程等待两者结束后稳定读取 2000。',
                quiz: {
                    question: '两个线程都写 synchronized(new Object())，能共同保护一个共享计数器吗？',
                    choices: ['能，关键字相同就会互斥', '能，int 变量自带锁', '不能，每次创建的锁对象不同'],
                    answer: 2,
                    explanation: '互斥要求同一把锁。不同对象各有自己的监视器，不会因为都写 synchronized 就相互排斥。'
                },
                practice: {
                    title: '在锁里加上正确的数量',
                    description: '两个线程各调用 add(2) 一百次，但同步块错误地减去了 amount。修改更新语句，保留同一 lock 对象保护的读写和两次 join，输出“累计：400”。',
                    starter: syncPractice.replace('value += amount;', 'value -= amount;'),
                    answer: syncPractice,
                    target: '累计：400\n',
                    requirements: [{ any: ['synchronized'], message: '请保留对共享数据的同步保护。' }, { any: ['lock'], message: '请让读写继续使用同一个 lock 对象。' }, { any: ['join'], message: '请等待两个线程结束。' }],
                    hints: ['锁可以保证按规则执行，却不会把写错的计算规则自动改对。', '每个线程应增加 100 × 2，两者合计 400。', '把 value -= amount 改为 value += amount，读写都保留 synchronized(lock)。'],
                    explanation: '锁保护的整个更新现在由扣减改为累加，每次 add(2) 完整执行，等待后总计为 400。',
                    stdin: ''
                },
                check: {
                    title: '把两份统计汇入同一对象',
                    description: '一个线程把 shared 加了 200 次，另一个却把新建的 isolated 加了 300 次。让它们操作同一个 shared，保留同步方法，再读取总数。',
                    starter: syncCheck.replace('Thread second = new Thread(() -> {\n            for', 'Thread second = new Thread(() -> {\n            Counter isolated = new Counter();\n            for').replace('index < 300; index++) {\n                shared.increment();', 'index < 300; index++) {\n                isolated.increment();'),
                    answer: syncCheck,
                    target: '共享计数：500\n',
                    requirements: [{ any: ['synchronized'], message: '请保留共享 Counter 的实例同步方法。' }, { any: ['shared'], message: '请让两个任务共享同一个计数器。' }, { any: ['join'], message: '请等待两份任务结束后打印。' }],
                    hints: ['两个 Counter 各有自己的 value 和实例锁，isolated 的结果不会自动加到 shared。', '第二个任务不需要再创建计数器，应使用外面的同一个 shared。', '删除 isolated 声明，把第二个循环里的 isolated.increment() 改为 shared.increment()。'],
                    explanation: '两个线程现在访问同一份 value，实例同步方法也就锁同一个 Counter 对象；计数稳定为 200 + 300。',
                    stdin: ''
                },
                lab: {
                    title: '先确定数据，再确定锁',
                    steps: ['运行示例，标出唯一的 Counter 对象及两个捕获它的线程，确认最终为 2000。', '把 increment 改为在 synchronized(this) 块内加一，保留 get 同步；确认两处仍使用同一实例锁。', '将每个线程的循环上限改为 1500，join 后核对 3000；用文字解释删除锁后即使一次输出正确也不能证明安全。'],
                    verify: '能指出哪份共享数据由哪个具体对象锁住；所有启动的线程都等待结束，不用随机失败作为练习通过条件。'
                },
                takeaway: '同一份共享规则，由所有参与者用同一把锁完整保护。'
            }
        ]
    }
];

export const writing = {
    'J22-1': {
        title: '等两个线程各自完成任务',
        description: '创建两个 Thread，分别用字段保存结果。第一个累加 1 到 5。第二个最多处理 6 项，完成 3 项后向自己发出 interrupt 请求，下一轮用 isInterrupted 检查，收到请求就 break。\n先启动两个线程，再分别用 join 等待。最后由主线程依次输出合计与完成项数。',
        starter: '',
        scaffoldNote: blankNote,
        answer: lifecycleWriting,
        target: '合计：15\n完成项数：3\n',
        requirements: [{ any: ['Thread'], message: '请创建两个线程分别完成任务。' }, { any: ['start'], message: '请启动线程。' }, { any: ['join'], message: '请等待两个线程结束再打印。' }, { any: ['interrupt'], message: '请在处理三项后请求中断。' }, { any: ['isInterrupted'], message: '请由任务检查中断请求。' }, { any: ['break'], message: '请主动退出任务循环。' }],
        hints: ['先写 Main、两个结果字段和 main，再用 Lambda 分别写求和与有上限的处理循环。', '处理循环顶部检查当前线程中断状态；完成一项后累加项数，等于 3 时向当前线程 interrupt。', '两个任务先分别 start，再分别 join；最后只由主线程按题目顺序打印两份字段结果。'],
        explanation: '两个任务各自写自己的结果字段，主线程等待两者结束才读取；中断任务靠检查标记退出，不依赖谁先得到调度。',
        stdin: ''
    },
    'J22-2': {
        title: '在统计完成后发布就绪状态',
        description: '用两个普通 int 字段记录总分和项数。用 volatile 修饰布尔字段 ready，表示统计是否完成。工作线程循环统计 {7, 8, 9}，结束后才把 ready 设为 true。\n主线程用 start 启动它，用 join 等它结束，再依次打印就绪状态、项数和总分。\n这里用 volatile 练习通知另一个线程。主线程等到 join 正常返回，也能看到统计结果，所以只看这次输出，无法分辨 volatile 单独起了什么作用。',
        starter: '',
        scaffoldNote: blankNote,
        answer: visibilityWriting,
        target: '就绪：true\n项数：3\n总分：24\n',
        requirements: [{ any: ['volatile'], message: '请按要求声明 volatile 就绪字段。' }, { any: ['boolean'], message: '请用真假状态表示是否就绪。' }, { any: ['for'], message: '请循环计算真实总分和项数。' }, { any: ['start'], message: '请由工作线程执行统计。' }, { any: ['join'], message: '请等待线程结束后读取字段。' }],
        hints: ['在 Main 中声明两个初值为 0 的 int 字段，再声明 volatile boolean ready。', '任务里遍历给定数组，累加总分和项数，循环结束之后才令 ready 为 true。', 'main 启动并 join 工作线程；最后按就绪、项数、总分的顺序打印字段，不使用固定 sleep。'],
        explanation: '先准备数据再发布状态，表达清楚共享数据协议。本题通过声明约束练习 volatile，通过 join 安排确定结束；它没有证明多线程 count++ 的原子性。',
        stdin: ''
    },
    'J22-3': {
        title: '让两个线程共享五件库存',
        description: '定义 Stock 类，初始库存为 5。写两个同步实例方法：take 在有库存时扣一件并返回 true，否则返回 false；left 返回余量。\n两个线程共享同一个 Stock，各尝试领取 4 次，分别统计成功次数。不限定各自领到几件。两个线程都启动后，主线程用 join 等待两者结束。\n第一行在“成功领取：”后面打印两人成功次数的总和，第二行在“剩余库存：”后面打印余量。',
        starter: '',
        scaffoldNote: blankNote,
        answer: syncWriting,
        target: '成功领取：5\n剩余库存：0\n',
        requirements: [{ any: ['synchronized'], message: '请用同步实例方法保护库存检查、扣减与读取。' }, { any: ['if'], message: '请先检查是否有库存。' }, { any: ['return'], message: '请用返回值表示领取成功与否。' }, { any: ['start'], message: '请启动两个领取线程。' }, { any: ['join'], message: '请等待两个线程结束后合计。' }],
        hints: ['库存检查和扣减放在同一个 synchronized 方法中，两个线程都调用同一个 stock。', '每个线程各循环 4 次，只有 take 返回 true 才增加自己的成功项数，避免共享成功计数的额外竞争。', '分别 join 后才将两份成功数相加；共尝试 8 次但只有 5 件，最终成功总数为 5、余量为 0。'],
        explanation: '同一对象锁把“检查还有货”和“扣一件”合在一起，库存不会扣成负数。线程各自领取数量可能不同，但总成功数和最终库存固定。',
        stdin: ''
    }
};
