// Complete Main.java programs share only the already-taught entry wrapper.
function program(imports, body) {
  return imports + '\npublic class Main {\n    public static void main(String[] args) throws Exception {\n' +
    body.trim().split('\n').map(line => '        ' + line).join('\n') + '\n    }\n}';
}

const concurrentImports = 'import java.util.concurrent.*;';
const toolsImports = concurrentImports + '\nimport java.util.concurrent.atomic.AtomicInteger;\nimport java.util.concurrent.locks.ReentrantLock;';
const poolExample = program(concurrentImports, `
ExecutorService pool = Executors.newSingleThreadExecutor();
ThreadLocal<String> context = new ThreadLocal<>();
try {
    Future<String> first = pool.submit(() -> {
        context.set("A01");
        try {
            return "处理：" + context.get();
        } finally {
            context.remove();
        }
    });
    Future<Boolean> clean = pool.submit(() -> context.get() == null);
    System.out.println(first.get());
    System.out.println(clean.get());
} finally {
    pool.shutdown();
}`);
const poolPractice = program(concurrentImports, `
ExecutorService pool = Executors.newSingleThreadExecutor();
try {
    Future<Integer> total = pool.submit(() -> 6 * 4);
    System.out.println(total.get());
} finally {
    pool.shutdown();
}`);
const poolCheck = program(concurrentImports, `
ExecutorService pool = Executors.newSingleThreadExecutor();
ThreadLocal<String> user = new ThreadLocal<>();
try {
    Future<String> first = pool.submit(() -> {
        user.set("小禾");
        try {
            return "欢迎：" + user.get();
        } finally {
            user.remove();
        }
    });
    Future<Boolean> next = pool.submit(() -> user.get() == null);
    System.out.println(first.get());
    System.out.println(next.get());
} finally {
    pool.shutdown();
}`);
const poolWriting = program(concurrentImports, `
ExecutorService pool = Executors.newSingleThreadExecutor();
ThreadLocal<String> request = new ThreadLocal<>();
try {
    Future<String> receipt = pool.submit(() -> {
        request.set("R8");
        try {
            return request.get() + "：" + (3 * 7);
        } finally {
            request.remove();
        }
    });
    Future<Boolean> clean = pool.submit(() -> request.get() == null);
    System.out.println(receipt.get());
    System.out.println(clean.get());
} finally {
    pool.shutdown();
}`);

const toolsExample = program(toolsImports, `
ExecutorService pool = Executors.newFixedThreadPool(2);
ReentrantLock lock = new ReentrantLock();
int[] stock = {2, 0};
AtomicInteger count = new AtomicInteger();
ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();
Runnable task = () -> {
    lock.lock();
    try {
        stock[0]--;
        stock[1]++;
    } finally {
        lock.unlock();
    }
    count.incrementAndGet();
    hits.merge("Java", 1, Integer::sum);
};
try {
    Future<?> first = pool.submit(task);
    Future<?> second = pool.submit(task);
    first.get();
    second.get();
    System.out.println("剩余：" + stock[0] + "，完成：" + stock[1]);
    System.out.println(count.get());
    System.out.println(hits.get("Java"));
} finally {
    pool.shutdown();
}`);
const toolsPractice = program('import java.util.concurrent.locks.ReentrantLock;', `
ReentrantLock lock = new ReentrantLock();
int[] stock = {5, 0};
lock.lock();
try {
    stock[0] -= 2;
    stock[1] += 2;
} finally {
    lock.unlock();
}
System.out.println("售出：" + stock[1]);
System.out.println(lock.isLocked());`);
const toolsCheck = program(toolsImports, `
ExecutorService pool = Executors.newFixedThreadPool(2);
AtomicInteger count = new AtomicInteger();
ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();
Runnable task = () -> {
    count.incrementAndGet();
    hits.merge("Java", 1, Integer::sum);
};
try {
    Future<?> first = pool.submit(task);
    Future<?> second = pool.submit(task);
    first.get();
    second.get();
    System.out.println(count.get());
    System.out.println(hits.get("Java"));
} finally {
    pool.shutdown();
}`);
const toolsWriting = program(toolsImports, `
ExecutorService pool = Executors.newFixedThreadPool(2);
AtomicInteger count = new AtomicInteger();
ConcurrentHashMap<String, Integer> bytes = new ConcurrentHashMap<>();
ReentrantLock lock = new ReentrantLock();
int[] progress = {2, 0};
Runnable download = () -> {
    lock.lock();
    try {
        progress[0]--;
        progress[1]++;
    } finally {
        lock.unlock();
    }
    count.incrementAndGet();
    bytes.merge("IO", 4, Integer::sum);
};
try {
    Future<?> first = pool.submit(download);
    Future<?> second = pool.submit(download);
    first.get();
    second.get();
    System.out.println("待办：" + progress[0] + "，已办：" + progress[1]);
    System.out.println(count.get());
    System.out.println(bytes.get("IO"));
} finally {
    pool.shutdown();
}`);

const futureExample = program(concurrentImports, `
ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();
try {
    Future<Boolean> virtual = executor.submit(() -> Thread.currentThread().isVirtual());
    CompletableFuture<Integer> initial = CompletableFuture.supplyAsync(() -> 20, executor);
    CompletableFuture<String> report = initial.thenApply(number -> number + 1)
        .thenCompose(number -> CompletableFuture.supplyAsync(() -> "完成：" + number, executor));
    CompletableFuture<String> fallback = CompletableFuture.<String>failedFuture(
        new IllegalArgumentException("无数据")).exceptionally(error -> "暂无");
    System.out.println(virtual.get(5, TimeUnit.SECONDS));
    System.out.println(report.join());
    System.out.println(fallback.join());
} finally {
    executor.shutdown();
}`);
const futurePractice = program(concurrentImports, `
ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();
try {
    CompletableFuture<String> answer = CompletableFuture.supplyAsync(() -> 14, executor)
        .thenApply(number -> number * 3)
        .thenCompose(number -> CompletableFuture.supplyAsync(() -> "答案：" + number, executor));
    System.out.println(answer.join());
} finally {
    executor.shutdown();
}`);
const futureCheck = program(concurrentImports, `
ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();
try {
    CompletableFuture<String> stock = CompletableFuture.<String>supplyAsync(() -> {
        throw new IllegalArgumentException("库存不可用");
    }, executor).exceptionally(error -> "暂无库存");
    System.out.println(stock.join());
} finally {
    executor.shutdown();
}`);
const futureWriting = program(concurrentImports, `
ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();
try {
    Future<Boolean> virtual = executor.submit(() -> Thread.currentThread().isVirtual());
    CompletableFuture<String> receipt = CompletableFuture.supplyAsync(() -> 12, executor)
        .thenApply(number -> number * 2)
        .thenCompose(number -> CompletableFuture.supplyAsync(() -> "打包：" + number, executor));
    System.out.println(virtual.get(5, TimeUnit.SECONDS));
    System.out.println(receipt.join());
} finally {
    executor.shutdown();
}`);

export default [{
  number: 23,
  title: '并发工具',
  stage: 4,
  summary: '管理任务与资源，用锁、原子类和并发集合协作，再组合异步结果并认识Java21虚拟线程。',
  sources: [
    { title: 'Oracle Java17：ExecutorService与关闭', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ExecutorService.html' },
    { title: 'Oracle Java17：ThreadLocal清理', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/ThreadLocal.html' },
    { title: 'Oracle Java17：ReentrantLock', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html' },
    { title: 'Oracle Java17：ConcurrentHashMap', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html' },
    { title: 'Oracle Java17：CompletableFuture', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CompletableFuture.html' },
    { title: 'Oracle Java21：虚拟线程', url: 'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html' }
  ],
  lessons: [
    {
      title: '交给线程池，记得清理',
      objective: '提交有结果的任务，关闭线程池，并在任务结束时移除ThreadLocal数据。',
      subtitle: '线程可以接着用，上一个任务留下的数据要及时收走。',
      javaVersion: 17,
      paragraphs: [
        '线程池安排工作线程执行任务。newSingleThreadExecutor创建单工作线程的执行器，提交的任务会排队，复用这个线程。',
        'submit交回Future，像一张取结果的凭证；get会等待任务结束，再取出结果。主线程按取结果的顺序打印，输出便稳定。',
        '在finally中shutdown，停止接收新任务，已提交的任务仍会继续；shutdown本身不等待结束，本例先用get等任务完成。',
        'ThreadLocal让每个线程各存一份值。线程池会复用线程，任务设置的用户信息要在该任务的finally中remove，避免留给下一项工作。',
        '本课只提交少量任务。这里的等待队列没有容量上限；实际服务还需设置合适的线程数、排队容量和拒绝策略。'
      ],
      teachingExample: 'Future<Boolean> clean = pool.submit(() -> context.get() == null);\nSystem.out.println(first.get());\nSystem.out.println(clean.get());',
      tokens: [
        ['newSingleThreadExecutor()', '创建只有一个工作线程的执行器，本例借此确定两项工作使用同一个线程。'],
        ['pool.submit(() -> ...)', '提交一项工作，箭头中的代码交给工作线程执行，而不是立刻取得业务结果。'],
        ['Future<String> 与 get()', 'Future保存任务的完成状态；get等待成功完成后取得该任务返回的文字。'],
        ['context.remove()', '清除当前工作线程保存的值，下一项工作便不会沿用上一项的用户信息。'],
        ['pool.shutdown()', '不再接受新的工作，让已经提交的有限任务执行完，再释放线程资源。']
      ],
      terms: [
        ['线程池与执行器', '线程池维护可复用的工作线程，执行器提供提交和管理任务的入口；ExecutorService还负责关闭等管理操作。'],
        ['Future与等待结果', 'Future表示一份可能尚未完成的结果；调用get时，当前线程会等到结果可用或等待发生异常。'],
        ['ThreadLocal', '按线程分别保存数据的容器，数据跟随线程而不是跟随任务；复用工作线程时尤其要及时移除任务数据。'],
        ['关闭与结束', 'shutdown表示不再接收新任务，和全部任务已经执行结束不同；本例先通过Future.get确认两项工作完成。'],
        ['排队容量与拒绝策略', '排队容量限制等待执行的任务数量；容量不足时，拒绝策略决定报错或采用其他明确的处理方式。']
      ],
      example: poolExample, expectedOutput: '处理：A01\ntrue\n',
      exampleNote: '第一项工作返回处理编号并清理数据；第二项复用同一工作线程，读不到旧编号，所以返回true。',
      quiz: { question: 'ThreadLocal保存本次任务的用户信息，应在哪里remove？', choices: ['主线程最后随便清理一次', '设置该值的任务的finally中', '交给下一个用户覆盖即可'], answer: 1, explanation: 'remove只清理当前线程的那份值，必须在设置数据的工作线程中随任务清理，异常时也执行。' },
      practice: {
        title: '让池中的任务算出总价', description: '每件6元，共4件。修改任务的运算，让Future交回总价24；保持get取结果和finally关闭线程池。',
        starter: poolPractice.replace('6 * 4', '6 + 4'), answer: poolPractice, target: '24\n',
        requirements: [{ any: ['submit'], message: '请把计算提交给执行器。' }, { any: ['Future'], message: '请用Future接收任务结果。' }, { any: ['get'], message: '请等待并取出总价。' }, { any: ['shutdown'], message: '请保留关闭执行器。' }],
        hints: ['submit里的箭头决定任务最终交回什么数字。', '单价乘数量才是总价，Future本身不负责计算。', '将6 + 4改为6 * 4，再由total.get取得24。'],
        explanation: '工作线程计算6乘4并返回24；主线程取得结果后打印，finally确保执行器进入关闭流程。', stdin: ''
      },
      check: {
        title: '清理工作线程中的旧值', description: '两项任务共用一个工作线程。第一项任务的 finally 只读取了旧值。只修改这次调用，让下一项任务检查时发现旧值已清除。',
        starter: poolCheck.replace('user.remove();', 'user.get();'), answer: poolCheck, target: '欢迎：小禾\ntrue\n',
        requirements: [{ any: ['ThreadLocal'], message: '请保留按线程保存用户信息。' }, { any: ['remove'], message: '请在设置用户的任务中移除旧值。' }, { any: ['finally'], message: '请让异常路径也执行清理。' }, { any: ['shutdown'], message: '请关闭本次创建的执行器。' }],
        hints: ['get只是读取，不会把当前线程保存的值清掉。', '清理应放在第一项任务的finally，而不是main的finally。', '将user.get()那条清理语句改为user.remove()；下一项任务便读到null。'],
        explanation: '只有一个工作线程，第二项必定复用它，因此旧值残留会稳定显示false；在原线程remove后才得到true。', stdin: ''
      },
      lab: { title: '用异常检验任务清理', steps: ['运行示例，确认第二项检查是true。', '把第一项任务 try 内的 return 整句替换为 throw new IllegalArgumentException("任务失败");，不要在 throw 后保留 return。只用内层 try/catch 包住 first.get() 那一行，捕获 ExecutionException，打印 getCause().getMessage()。', '继续取第二项任务结果，核对仍为true，并保留执行器的finally关闭。'], verify: '第一项任务失败仍执行remove；捕获等待异常后第二项任务读不到旧编号。' },
      takeaway: 'submit交任务，get取结果；任务清上下文，finally关执行器。'
    },
    {
      title: '按需要选择锁与原子操作',
      objective: '用显式锁保护相关数据，用原子计数和Map原子方法更新独立统计。',
      subtitle: '一组数据一起改，独立计数一次改，每个工具守住自己的边界。',
      javaVersion: 17,
      paragraphs: [
        'ReentrantLock可以保护一组相关修改。先lock，紧接try，再在finally中unlock；异常路径也必须归还锁。',
        'AtomicInteger的incrementAndGet把读取、加一、写回合成一个原子操作；get后加一再set，仍是多个步骤。',
        'ConcurrentHashMap支持并发访问，但先get再put不是整体更新。累加次数可用merge，首次写入可用putIfAbsent，按旧值计算可用compute。',
        '多个原子变量不会自动合成一笔事务。示例用锁保护库存与完成数的对应关系，独立的总计数和词频在锁外更新。'
      ],
      teachingExample: 'count.incrementAndGet();\nhits.merge("Java", 1, Integer::sum);',
      tokens: [
        ['lock.lock() 与 lock.unlock()', '成功取得锁后进入try，在finally中释放；所有访问同一组受保护数据的代码都应遵守同一把锁。'],
        ['AtomicInteger.incrementAndGet()', '把计数加一并取得新值，这一次递增不会被其他线程的同类操作拆开。'],
        ['hits.merge("Java", 1, Integer::sum)', '没有Java键就写入1，已有则把旧值与1相加；该键的这次更新是一个整体。'],
        ['putIfAbsent 与 compute', '前者仅在键缺失时写入，后者根据当前值整体计算新值；按需要选一次原子更新。'],
        ['first.get(); second.get();', '主线程等待两项任务都完成，再读取最终统计，避免把执行中的中间值当成最终结果。']
      ],
      terms: [
        ['显式锁与临界区', '显式调用lock和unlock来控制进入的代码区域；该区域中的相关数据按同一把锁的规则读写。'],
        ['原子操作', '在约定的操作范围内作为一个整体完成，其他线程看不到被拆开的读改写；不表示多项业务自动成为事务。'],
        ['并发集合的复合操作', '读取后再写回是两个调用，即使各自安全也可能互相覆盖；merge等方法把特定更新合为一次。'],
        ['可重入锁', '同一线程可以再次取得自己已经持有的锁；每成功取得一次就需要对应释放一次，不能把重入当作免清理。']
      ],
      example: toolsExample, expectedOutput: '剩余：0，完成：2\n2\n2\n',
      exampleNote: '两项任务各处理一件库存、增加一次计数和一次Java访问。等两项结束后统一打印，线程先后顺序不影响最终值。',
      quiz: { question: '多个线程给同一个Map键累加次数，哪种写法把更新合为一次？', choices: ['先get，再put旧值加一', 'merge(key, 1, Integer::sum)', '先containsKey，再put'], answer: 1, explanation: 'merge为该键提供一次整体更新，分开的检查、读取和写入可能被其他线程插入。' },
      practice: {
        title: '归还已经取得的锁', description: '代码已把两件库存移到售出数，但finally只查询锁状态。修改它为释放锁，让最后一行显示false。本题故意只用主线程检查清理，不等待其他线程。',
        starter: toolsPractice.replace('lock.unlock();', 'lock.isLocked();'), answer: toolsPractice, target: '售出：2\nfalse\n',
        requirements: [{ any: ['lock'], message: '请保留修改前取得锁。' }, { any: ['unlock'], message: '请在finally中释放已经持有的锁。' }, { any: ['finally'], message: '请保留确保执行的释放位置。' }],
        hints: ['isLocked只告诉你是否有线程持有锁，并不会释放锁。', '取得锁和释放锁是配对的两个动作。', 'finally中调用lock.unlock()，之后lock.isLocked()应为false。'],
        explanation: 'finally中的unlock无论正常结束或异常都释放锁。本题没有等待者，错误代码稳定显示true，不靠制造死锁检测。', stdin: ''
      },
      check: {
        title: '累加同一课程的访问次数', description: '两个任务都访问了 Java 课程，总次数已是 2，但每次 put 都把该课程的次数改为 1。保留 AtomicInteger，只把 Map 的更新改成用 merge 累加。',
        starter: toolsCheck.replace('hits.merge("Java", 1, Integer::sum);', 'hits.put("Java", 1);'), answer: toolsCheck, target: '2\n2\n',
        requirements: [{ any: ['AtomicInteger'], message: '请使用原子整数计数。' }, { any: ['incrementAndGet'], message: '请整体递增完成次数。' }, { any: ['ConcurrentHashMap'], message: '请保留可并发访问的Map。' }, { any: ['merge'], message: '请用merge把同一键的累加作为整体。' }],
        hints: ['put把值替换为1，两项工作都写1时最后仍是1。', 'merge第一个参数是键，第二个参数是本次增加的数量。', '使用hits.merge("Java", 1, Integer::sum)，已有数量与新增1便会相加。'],
        explanation: 'AtomicInteger记录两项工作，merge分别给Java增加一次。错误代码无论任务如何调度都只会写出1，修正后稳定得到2。', stdin: ''
      },
      lab: { title: '为相关数据设计同一把锁', steps: ['运行示例，确认剩余库存加完成数始终应为2。', '把 lock.lock()、两条库存更新和 finally 解锁一起提取到同一方法中。传入原来的 lock 和 stock，不要为每次调用新建锁。', '再用同一把锁读取这两个字段组成的报告；最终打印仍留在main并等待两项任务。'], verify: '相关数据的修改和运行中的组合读取遵循同一把锁；最终统计仍为0、2、2、2。' },
      takeaway: '相关修改用同一把锁，独立递增用原子类，Map累加用merge。'
    },
    {
      title: '组合结果，认识虚拟线程',
      objective: '区分Future等待、CompletableFuture组合和Java21虚拟线程的用途。',
      subtitle: '先说明结果怎样连接，再选择执行任务的线程。',
      javaVersion: 21,
      paragraphs: [
        'Future.get可带等待时限；超时只表示调用者没等到，不代表任务已停止。取消通常需要任务响应中断，不能把超时当作强制终止。',
        'CompletableFuture用thenApply把结果变成新值，用thenCompose接上另一项异步结果；supplyAsync的第二个参数明确指定执行器。',
        'get失败可抛受检的ExecutionException，join通常抛不受检的CompletionException；exceptionally提供备用值。',
        '虚拟线程在Java21正式提供，Java17不能运行本课代码。它适合大量等待I/O的任务，不会增加CPU核心，也不保证计算任务更快。',
        'newVirtualThreadPerTaskExecutor为每项任务新建虚拟线程，不用线程池复用它们；大量任务仍要控制外部资源并发。本课只做少量演示。'
      ],
      teachingExample: 'CompletableFuture<String> report = initial.thenApply(number -> number + 1)\n    .thenCompose(number -> CompletableFuture.supplyAsync(() -> "完成：" + number, executor));',
      tokens: [
        ['get(5, TimeUnit.SECONDS)', '最多等待五秒取得本次任务结果；若超时会抛异常，并不会因此自动停止任务。'],
        ['thenApply(number -> number + 1)', '拿到上一步的整数后生成新整数，后续步骤使用转换后的结果。'],
        ['thenCompose(...)', '规则返回另一项CompletableFuture时，把它接成一条链，最终直接取得内部结果。'],
        ['exceptionally(error -> "暂无")', '前面失败时生成约定的备用文字；成功时保留原有结果，不执行这个备用规则。'],
        ['newVirtualThreadPerTaskExecutor()', 'Java21提供的执行器，每次提交都创建新的虚拟线程，不能在Java17使用。'],
        ['Thread.currentThread().isVirtual()', '询问正在执行这行代码的线程是否为虚拟线程，本例在提交的任务内部检查。']
      ],
      terms: [
        ['异步结果与组合', '任务可以先提交稍后完成；组合描述结果到来后接着如何处理，不必在每一步手工阻塞取值。'],
        ['转换thenApply与连接thenCompose', '转换交回普通新值；连接的规则交回另一项异步结果，并把两层结果接成一层连续过程。'],
        ['受检异常与异常包装', '受检异常通常需要捕获或声明；Future.get把任务失败包装为ExecutionException，join通常用CompletionException包装。'],
        ['虚拟线程与版本边界', '由Java运行时调度的轻量线程在Java21正式提供；本课需要JDK21或更高，不能按Java17编译。'],
        ['等待型与计算型任务', '等待型任务常在等网络或文件，计算型任务主要消耗CPU；虚拟线程降低前者的线程成本，不增加处理器运算能力。']
      ],
      example: futureExample, expectedOutput: 'true\n完成：21\n暂无\n',
      exampleNote: '需要JDK21或更高版本；在任务内确认虚拟线程，组合结果为完成21，失败链按约定提供暂无。此示例不作性能比较。',
      quiz: { question: '关于本课使用的虚拟线程，哪项正确？', choices: ['Java17已经正式提供本课API', 'Java21正式提供，适合大量等待型任务', '线程数量越多，CPU计算一定越快'], answer: 1, explanation: '虚拟线程降低等待型任务的线程成本；本课API需要Java21，不会增加CPU核心或消除外部资源限制。' },
      practice: {
        title: '把组合链算出的答案改正确', description: 'Java21任务提供14，下一步应乘3，再通过thenCompose交给异步任务生成“答案：42”。只修改错误倍数，保留执行器与结果组合。',
        starter: futurePractice.replace('number * 3', 'number * 2'), answer: futurePractice, target: '答案：42\n',
        requirements: [{ any: ['newVirtualThreadPerTaskExecutor'], message: '请使用Java21虚拟线程执行器。' }, { any: ['thenApply'], message: '请转换上一步提供的整数。' }, { any: ['thenCompose'], message: '请接上生成文字的异步结果。' }, { any: ['join'], message: '请等待最终组合结果再打印。' }],
        hints: ['supplyAsync已经提供正确的14，错误在普通数值转换。', 'thenApply应交回14的三倍，而不是两倍。', '把number * 2改为number * 3，后面的thenCompose沿用42生成文字。'],
        explanation: 'thenApply得到42，thenCompose等待内部异步任务生成答案文字；main只打印最终结果，不依赖任务的调度先后。', stdin: ''
      },
      check: {
        title: '任务失败时给出库存提示', description: '库存任务会抛出异常，现有的 thenApply 只在成功时执行。保持异常不变，改用 exceptionally 在失败时返回“暂无库存”。',
        starter: futureCheck.replace('exceptionally(error -> "暂无库存")', 'thenApply(error -> "暂无库存")'), answer: futureCheck, target: '暂无库存\n',
        requirements: [{ any: ['supplyAsync'], message: '请保留异步库存任务。' }, { any: ['throw'], message: '请保留原任务的失败情景。' }, { any: ['exceptionally'], message: '请为失败结果提供备用值。' }, { any: ['shutdown'], message: '请关闭本次创建的执行器。' }],
        hints: ['thenApply只有前一步成功时才处理值，失败会继续沿链传播。', '需要的是处理异常并交回备用文字的组合方法。', '将thenApply改为exceptionally，保留error -> "暂无库存"。'],
        explanation: '任务的异常不被掩盖为成功数据来源，而由明确的恢复规则转换为备用提示；join最终取得这段文字。', stdin: ''
      },
      lab: { title: '确认谁正在虚拟线程里执行', steps: ['在JDK21运行示例，任务内部的isVirtual结果应为true。', '把一个新的线程类型检查提交到同一执行器，主线程取回后打印；再单独打印main里的isVirtual作比较。', '保持工作任务不打印，只把结果交回main；确认增加任务不会改变既定输出顺序。'], verify: '执行器任务报告true，常规java Main启动的main报告false；不能据此声称计算速度变快。' },
      takeaway: 'Future取结果，CompletableFuture接结果；Java21虚拟线程降低等待型任务的线程成本。'
    }
  ]
}];

const blankNote = '写完整的 Main.java，由 main 统一输出。get 可能抛出异常，练习中可以在 main 上声明 throws Exception。';
export const writing = {
  'J23-1': {
    title: '别把请求编号留给下一项任务',
    description: '创建只有一个工作线程的执行器和一个 ThreadLocal<String>。第一项任务把编号设为 R8，计算 3 件每件 7 元的总价，返回“编号：总价”。在这个任务自己的 finally 中调用 remove 清理编号。\n再提交一项任务，检查同一工作线程里的编号是否为 null。main 依次用 get 读取并打印两项结果，在外层 finally 中关闭执行器。',
    starter: '', scaffoldNote: blankNote, answer: poolWriting, target: 'R8：21\ntrue\n',
    requirements: [{ any: ['newSingleThreadExecutor'], message: '请用单工作线程保证后续任务复用同一线程。' }, { any: ['ThreadLocal'], message: '请按线程保存请求编号。' }, { any: ['remove'], message: '请在原任务finally中清理编号。' }, { any: ['Future'], message: '请保存任务结果并按顺序取回。' }, { any: ['shutdown'], message: '请在外层finally中关闭执行器。' }],
    hints: ['先创建执行器和ThreadLocal；submit中设置R8，在try里计算3乘7并拼接收据。', '任务finally调用remove；第二项submit只检查request.get() == null，结果用Future<Boolean>保存。', 'main依次打印两个Future的get，外层finally执行shutdown，别在工作任务里打印。'],
    explanation: '请求数据在使用它的线程里随任务清理，同一线程下一项工作读到null；主线程只负责按顺序取回结果与管理执行器。', stdin: ''
  },
  'J23-2': {
    title: '统计两次模拟下载的进度',
    description: '创建大小为 2 的线程池，用 int 数组记录待办 2、已办 0。提交两个相同的任务，在内存中统计，无需联网。\n每项任务在同一把 ReentrantLock 内把待办减 1、已办加 1，finally 解锁。锁外用 AtomicInteger 的 incrementAndGet 计数。\n用 ConcurrentHashMap 的 merge 把字符串键 "IO" 对应的字节数累加 4，第一次记为 4。\nmain 等两项任务结束，第一行按“待办：数量，已办：数量”显示进度。接下来两行只打印总次数和 IO 字节数。在外层 finally 中关闭线程池。',
    starter: '', scaffoldNote: blankNote, answer: toolsWriting, target: '待办：0，已办：2\n2\n8\n',
    requirements: [{ any: ['ReentrantLock'], message: '请用同一把显式锁保护相关数据。' }, { any: ['unlock'], message: '请在任务finally中归还锁。' }, { any: ['AtomicInteger'], message: '请使用原子整数保存独立总计数。' }, { any: ['incrementAndGet'], message: '请整体递增任务次数。' }, { any: ['ConcurrentHashMap'], message: '请使用可并发更新的Map。' }, { any: ['merge'], message: '请整体累加每次新增的4字节。' }, { any: ['shutdown'], message: '请关闭创建的执行器。' }],
    hints: ['准备共享lock、数组、AtomicInteger和Map，再写一份Runnable供两项工作共用。', 'lock后用try/finally包住数组的两项更新；计数incrementAndGet和Map的merge放在这把锁外。', '提交两次，分别get确认完成；最后从main读取三个统计并打印，finally关闭线程池。'],
    explanation: '锁守住待办与已办的关系，原子计数和merge分别处理独立统计；两次4字节累加为8，最终输出不受工作先后影响。', stdin: ''
  },
  'J23-3': {
    title: '在虚拟线程上组合打包回执',
    description: '用 JDK 21 创建每个任务使用一个虚拟线程的执行器。提交一项任务，在任务内检查当前线程是否为虚拟线程，用 Future<Boolean> 接收结果。\n另用 CompletableFuture.supplyAsync 提供 12，thenApply 将它翻倍。在 thenCompose 里再用一次 supplyAsync，把“打包：”和翻倍后的数拼成回执。两次 supplyAsync 都要指定同一个执行器。\nmain 先用限时 5 秒的 get 读取并打印线程检查结果，再用 join 取得并打印回执。最后在 finally 中关闭执行器。',
    starter: '', scaffoldNote: blankNote + '虚拟线程需要 JDK 21 或更新版本。', answer: futureWriting, target: 'true\n打包：24\n',
    requirements: [{ any: ['newVirtualThreadPerTaskExecutor'], message: '请创建Java21虚拟线程执行器。' }, { any: ['isVirtual'], message: '请在任务内部实际检查线程类型。' }, { any: ['TimeUnit'], message: '请给Future.get指定等待时限。' }, { any: ['thenApply'], message: '请先完成数值翻倍转换。' }, { any: ['thenCompose'], message: '请接上生成回执的异步任务。' }, { any: ['join'], message: '请等待组合完成后打印回执。' }, { any: ['shutdown'], message: '请在finally中关闭执行器。' }],
    hints: ['先写JDK21虚拟线程执行器，在try中submit当前线程的isVirtual检查，用Future<Boolean>接收。', '另一条链用supplyAsync提供12，thenApply乘2；thenCompose的规则交回新的supplyAsync生成文字。', '两次supplyAsync都传executor，main先get(5, TimeUnit.SECONDS)，再join；外层finally调用shutdown。'],
    explanation: 'Future报告任务自己的线程类型，组合链负责从数量到回执的处理；main按约定次序输出，既不假定任务先后，也不宣称加速。', stdin: ''
  }
};
