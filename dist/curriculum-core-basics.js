const blankNote = '在 Main.java 里写完整程序，包括 main 方法和用到的类。';

export default [
  {
    number: 16,
    title: '泛型',
    stage: 3,
    summary: '把类型作为参数传入，逐步学会泛型类、数值上界与通配符。',
    sources: [
      { title: 'dev.java：泛型入门', url: 'https://dev.java/learn/generics/' },
      { title: 'Oracle：有上界的类型参数', url: 'https://docs.oracle.com/javase/tutorial/java/generics/bounded.html' },
      { title: 'Oracle：上界与下界通配符', url: 'https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html' }
    ],
    lessons: [
      {
        title: '让盒子记住装入的类型',
        objective: '定义泛型类和泛型方法，让放入与取出的类型对应起来。',
        subtitle: '同一个盒子类，装文字时取出文字，装整数时取出整数。',
        paragraphs: [
          'Box<T> 中的 T 是等待指定的类型位置；Box<String> 就把它确定为文字类型。',
          '字段和返回值都写 T，取出时便不用强制转换；装入错误类型会在编译时被发现。',
          '方法也能独立声明 <T>，写在返回类型前，例如 static <T> T echo(T value)。',
          '类型参数不能写 int；使用对应的引用类型 Integer，整数会自动装箱，后面会专门练习。'
        ],
        teachingExample: '        Box<String> box = new Box<>("Java");\n        String title = box.get();\n        System.out.println(title);',
        tokens: [
          ['class Box<T>', '声明泛型盒子；T 是类型参数的名字，不是一个固定类型。'],
          ['private T value;', '字段保存指定类型的数据，例如 String 或 Integer。'],
          ['new Box<>("Java")', '尖括号内留空，由编译器根据左侧和实参推断类型。'],
          ['T get()', '取值方法交回 T，文字盒子的结果就是 String。'],
          ['static <T> T echo(T value)', '方法自己声明 T，使输入与返回值保持同一种类型。']
        ],
        terms: [
          ['泛型与类型参数', '把类型留作可指定的位置。例如 Box<T> 中的 T，在 Box<String> 中被指定为 String。'],
          ['菱形语法 <>', '创建对象时省略重复的类型名。例如 Box<String> box = new Box<>("书")，右侧类型由编译器推断。'],
          ['泛型方法', '方法独立声明自己的类型参数。例如 <T> T echo(T value) 接收文字就能返回文字。'],
          ['包装类与装箱', '基本类型也有对应的对象类型，例如 int 对应 Integer；把 42 传入 Integer 位置时会自动装箱。']
        ],
        example: `public class Main {
    static <T> T echo(T value) {
        return value;
    }
    public static void main(String[] args) {
        Box<String> box = new Box<>("Java");
        String title = box.get();
        System.out.println(title);
        System.out.println(echo(42));
    }
}
class Box<T> {
    private T value;
    Box(T value) {
        this.value = value;
    }
    T get() {
        return value;
    }
}`,
        expectedOutput: 'Java\n42\n',
        exampleNote: '文字盒子取出 String；echo 根据传入的整数推断类型，并原样返回 42。',
        quiz: {
          question: '哪种写法可以作为泛型盒子的类型？',
          choices: ['Box<int>', 'Box<Integer>', 'Box<void>'],
          answer: 1,
          explanation: '类型参数需要引用类型。Integer 是整数对应的包装类，int 与 void 都不能填在这里。'
        },
        practice: {
          title: '让取出的书名保持文字类型',
          description: '程序把盒子声明成了 Object 盒子，取值时无法直接赋给 String。修改类型参数，让盒子明确保存文字并输出书名。',
          starter: `public class Main {
    public static void main(String[] args) {
        Box<Object> box = new Box<>("山间书店");
        String title = box.get();
        System.out.println(title);
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}`,
          answer: `public class Main {
    public static void main(String[] args) {
        Box<String> box = new Box<>("山间书店");
        String title = box.get();
        System.out.println(title);
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}`,
          target: '山间书店\n',
          requirements: [{ any: ['String'], message: '请明确声明保存 String 的泛型盒子。' }, { any: ['get'], message: '请从盒子取出书名。' }],
          hints: ['查看盒子左侧尖括号里指定的类型。', 'Object 只说明能装对象，不能保证取出的是 String。', '把 Box<Object> 改为 Box<String>，无需添加强制转换。'],
          explanation: 'Box<String> 把字段和 get 的返回值同时确定为 String，取值便可直接交给 title。',
          stdin: ''
        },
        check: {
          title: '补上泛型方法的类型声明',
          description: 'keep 想原样交回收到的数据，但忘了声明 T。修改方法声明，让程序依次输出城市名和人数。',
          starter: `public class Main {
    static T keep(T value) {
        return value;
    }
    public static void main(String[] args) {
        System.out.println(keep("青岛"));
        System.out.println(keep(6));
    }
}`,
          answer: `public class Main {
    static <T> T keep(T value) {
        return value;
    }
    public static void main(String[] args) {
        System.out.println(keep("青岛"));
        System.out.println(keep(6));
    }
}`,
          target: '青岛\n6\n',
          requirements: [{ any: ['T'], message: '请在返回类型前声明方法自己的类型参数。' }, { any: ['return'], message: '请交回接收到的值。' }],
          hints: ['T 不是自动存在的类型名，必须先声明。', '类没有类型参数时，方法可以独立声明它。', '在 static 与返回类型 T 之间加上 <T>。'],
          explanation: 'static <T> T keep(T value) 声明了方法使用的类型参数；两次调用分别推断为 String 与 Integer。',
          stdin: ''
        },
        lab: {
          title: '观察类型检查发生在哪里',
          steps: ['运行完整示例，确认输出 Java 和 42。', '把 Box<String> 的构造实参改成 42，再运行并阅读编译错误。', '恢复文字实参，再创建 Box<Integer> 保存 18，打印 get 的结果。'],
          verify: '错误类型在编译时被拒绝，文字盒子和整数盒子分别取出正确数据。'
        },
        takeaway: '泛型把放入与取出的类型连起来，检查发生在编译时。'
      },
      {
        title: '用上界限定数值能力',
        objective: '通过 extends Number 让泛型方法安全调用数值方法。',
        subtitle: '让同一个方法处理整数和小数，同时拒绝文字。',
        paragraphs: [
          '没有上界的 T 只能使用 Object 的能力；T extends Number 保证它具备数值方法。',
          'Number 是 Integer、Double 等数值类的父类，doubleValue() 把数值读取为 double。',
          'Integer 是 Number 的子类，但 Box<Integer> 不能直接当 Box<Number> 使用；泛型不会这样跟着继承。'
        ],
        teachingExample: '    static <T extends Number> double twice(T value) {\n        return value.doubleValue() * 2;\n    }',
        tokens: [
          ['<T extends Number>', 'T 只能选择 Number 或它的子类，因而保证数值能力。'],
          ['value.doubleValue()', '调用 Number 提供的方法，把收到的数字读成 double。'],
          ['twice(3)', '整数 3 自动装箱为 Integer，符合 Number 上界。'],
          ['twice(1.5)', '小数 1.5 自动装箱为 Double，也符合这个上界。']
        ],
        terms: [
          ['上界', '限制类型参数至少具备哪些父类或接口能力。例如 T extends Number 允许调用 doubleValue()。'],
          ['Number', '多种数值包装类共同的父类。例如 Integer 和 Double 都继承它，但 String 不继承它。'],
          ['泛型不变性', '类型实参有继承关系，整体泛型类型也不会自动形成同样关系。例如 Box<Integer> 不是 Box<Number>。']
        ],
        example: `public class Main {
    static <T extends Number> double twice(T value) {
        return value.doubleValue() * 2;
    }
    public static void main(String[] args) {
        System.out.println(twice(3));
        System.out.println(twice(1.5));
    }
}`,
        expectedOutput: '6.0\n3.0\n',
        exampleNote: '两次调用分别接收 Integer 和 Double，读取为 double 后乘以二，所以结果都带小数点。',
        quiz: {
          question: 'T extends Number 后，哪种实参不符合要求？',
          choices: ['整数 8', '小数 2.5', '文字 "8"'],
          answer: 2,
          explanation: '文字看起来像数字，也仍然是 String；String 不属于 Number 的子类。'
        },
        practice: {
          title: '让数值方法认识 doubleValue',
          description: 'asDouble 缺少上界，编译器无法确认 T 有 doubleValue 方法。修改类型参数声明，输出 7.0 与 2.5。',
          starter: `public class Main {
    static <T> double asDouble(T value) {
        return value.doubleValue();
    }
    public static void main(String[] args) {
        System.out.println(asDouble(7));
        System.out.println(asDouble(2.5));
    }
}`,
          answer: `public class Main {
    static <T extends Number> double asDouble(T value) {
        return value.doubleValue();
    }
    public static void main(String[] args) {
        System.out.println(asDouble(7));
        System.out.println(asDouble(2.5));
    }
}`,
          target: '7.0\n2.5\n',
          requirements: [{ any: ['extends'], message: '请用 Number 为类型参数设置上界。' }, { any: ['doubleValue'], message: '请调用数值对象的 doubleValue 方法。' }],
          hints: ['错误发生在 value.doubleValue()，但问题来自 T 的声明。', 'Number 承诺提供 doubleValue 方法。', '将 <T> 改为 <T extends Number>。'],
          explanation: '上界为编译器补上能力保证，两个实参都能安全读取为 double。',
          stdin: ''
        },
        check: {
          title: '不要把小数提前截成整数',
          description: 'total 的泛型上界正确，但 intValue 会丢掉小数部分。修改读取数值的方法，让 2 与 1.5 的总和为 3.5。',
          starter: `public class Main {
    static <T extends Number> double total(T left, T right) {
        return left.intValue() + right.intValue();
    }
    public static void main(String[] args) {
        System.out.println(total(2, 1.5));
    }
}`,
          answer: `public class Main {
    static <T extends Number> double total(T left, T right) {
        return left.doubleValue() + right.doubleValue();
    }
    public static void main(String[] args) {
        System.out.println(total(2, 1.5));
    }
}`,
          target: '3.5\n',
          requirements: [{ any: ['extends'], message: '请保留数值上界。' }, { any: ['doubleValue'], message: '请以 double 读取数值，保留小数。' }],
          hints: ['观察 1.5 经过 intValue 后还剩多少。', '返回类型是 double，不能补回计算前已经丢掉的小数。', '把两个 intValue() 都换成 doubleValue()。'],
          explanation: '先按 double 读取，再相加，才能保留 1.5 的小数部分；数值上界让两个对象都可使用此方法。',
          stdin: ''
        },
        lab: {
          title: '给方法传入不同数据',
          steps: ['运行示例，核对整数和小数的两行结果。', '尝试 twice("3")，阅读它不满足 Number 上界的错误。', '恢复可运行代码，增加 twice(4L)，观察 long 的包装类也符合上界。'],
          verify: '不同数值类型可以调用方法，字符串会被编译器拦住。'
        },
        takeaway: '上界让泛型拥有可用能力，数值转换时还要选对读取方法。'
      },
      {
        title: '通配符怎样约定读与写',
        objective: '用 extends 读取数值来源，用 super 写入整数目标。',
        subtitle: '继续用盒子，看懂问号代表的不确定类型。',
        paragraphs: [
          '问号 ? 表示具体类型暂时不确定；Box<?> 可以接住不同类型的盒子，取出时只保证是 Object。',
          'Box<? extends Number> 可接收整数或小数盒子，取出值可当 Number，用来读取数值。',
          'Box<? super Integer> 可接收 Integer、Number 或 Object 盒子，能安全放入整数。',
          'extends 的具体子类不确定，不能随意放入非空数值；super 的具体父类不确定，读取只保证为 Object。'
        ],
        teachingExample: '    static double read(Box<? extends Number> box) {\n        return box.get().doubleValue();\n    }\n    static void putSeven(Box<? super Integer> box) {\n        box.set(7);\n    }',
        tokens: [
          ['Box<? extends Number>', '读取的盒子可以是 Number 或某个子类的盒子。'],
          ['box.get().doubleValue()', '取出的值保证是 Number，因此能调用数值方法。'],
          ['Box<? super Integer>', '目标盒子的类型可以是 Integer 或它的父类型。'],
          ['box.set(7)', '向目标写入 Integer；目标承诺能够接收它。'],
          ['Box<Number> target', '数值盒子能接收整数，也能作为写入整数的目标。']
        ],
        terms: [
          ['通配符 ?', '代表某个尚未确定的类型。例如 Box<?> 能引用文字盒子，但不能据此认定取出的一定是 String。'],
          ['上界通配符 extends', '限制未知类型必须属于某个类型或其子类。例如 Box<? extends Number> 取出的数据可按 Number 读取。'],
          ['下界通配符 super', '限制未知类型必须是某个类型或其父类。例如 Box<? super Integer> 能安全写入整数 7。'],
          ['读写方向', '根据方法要对数据做什么选择参数。例如只读数值用 extends Number，要放入整数用 super Integer。']
        ],
        example: `public class Main {
    static double read(Box<? extends Number> box) {
        return box.get().doubleValue();
    }
    static void putSeven(Box<? super Integer> box) {
        box.set(7);
    }
    public static void main(String[] args) {
        Box<Integer> source = new Box<>(3);
        Box<Number> target = new Box<>(0);
        System.out.println(read(source));
        putSeven(target);
        System.out.println(target.get());
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    void set(T value) { this.value = value; }
}`,
        expectedOutput: '3.0\n7\n',
        exampleNote: 'source 的 Integer 能作为 Number 读取；target 的类型 Number 能接收写入的 Integer。',
        quiz: {
          question: '方法需要向盒子放入整数，哪种参数最合适？',
          choices: ['Box<? super Integer>', 'Box<? extends Number>', 'Box<?>'],
          answer: 0,
          explanation: 'super Integer 保证盒子的类型能够接收 Integer；另外两种写法无法保证具体类型接受整数。'
        },
        practice: {
          title: '让读取方法接受整数盒子',
          description: 'show 只读取数值，却把参数固定成 Box<Number>，无法接收 Box<Integer>。修改参数类型，输出 9.0。',
          starter: `public class Main {
    static double show(Box<Number> box) {
        return box.get().doubleValue();
    }
    public static void main(String[] args) {
        Box<Integer> box = new Box<>(9);
        System.out.println(show(box));
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}`,
          answer: `public class Main {
    static double show(Box<? extends Number> box) {
        return box.get().doubleValue();
    }
    public static void main(String[] args) {
        Box<Integer> box = new Box<>(9);
        System.out.println(show(box));
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}`,
          target: '9.0\n',
          requirements: [{ any: ['extends'], message: '请用上界通配符表示数值来源。' }, { any: ['doubleValue'], message: '请从盒子读取实际数值。' }],
          hints: ['Box<Integer> 不能直接转换为 Box<Number>。', '这个方法只读取，不需要向盒子写入数据。', '把参数改为 Box<? extends Number>。'],
          explanation: '上界通配符接受不同数值盒子，并保证 get 的结果拥有 Number 的能力。',
          stdin: ''
        },
        check: {
          title: '让整数能够写入目标盒子',
          description: 'save 用 extends 描述目标，因而不能安全 set(12)。修改参数中的通配符方向，使 Number 盒子最终保存 12。',
          starter: `public class Main {
    static void save(Box<? extends Number> box) {
        box.set(12);
    }
    public static void main(String[] args) {
        Box<Number> box = new Box<>(0);
        save(box);
        System.out.println(box.get());
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    void set(T value) { this.value = value; }
}`,
          answer: `public class Main {
    static void save(Box<? super Integer> box) {
        box.set(12);
    }
    public static void main(String[] args) {
        Box<Number> box = new Box<>(0);
        save(box);
        System.out.println(box.get());
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    void set(T value) { this.value = value; }
}`,
          target: '12\n',
          requirements: [{ any: ['super'], message: '请声明能接收整数的目标盒子。' }, { any: ['set'], message: '请向盒子写入整数 12。' }],
          hints: ['extends Number 的具体类型可能是 Double，不能保证能放入 Integer。', '要让目标保证接收 Integer，应限制为它或它的父类型。', '把参数改为 Box<? super Integer>。'],
          explanation: 'super Integer 允许 Integer、Number 和 Object 盒子，三者都能接收整数 12。',
          stdin: ''
        },
        lab: {
          title: '验证两种方向的承诺',
          steps: ['运行示例，确认读取结果为 3.0，写入结果为 7。', '把 source 改为 Box<Double> 并保存 2.5，观察 read 仍能读取。', '把 target 改为 Box<Object>，观察 putSeven 仍能写入，打印结果仍是 7。'],
          verify: 'extends 允许不同数值来源，super 允许不同整数目标；两个方向各自保证需要的能力。'
        },
        takeaway: '先想方法要读还是要写，再选择通配符的方向。'
      }
    ]
  },
  {
    number: 17,
    title: '集合与数据结构',
    stage: 3,
    summary: '选对 List、Set、Map，学会排队、遍历删除和自定义排序。',
    sources: [
      { title: 'dev.java：集合框架', url: 'https://dev.java/learn/api/collections-framework/' },
      { title: 'Java 17：Deque 双端队列', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Deque.html' },
      { title: 'Java 17：Iterator 迭代器', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Iterator.html' },
      { title: 'Java 17：Comparator 比较规则', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Comparator.html' }
    ],
    lessons: [
      {
        title: 'List、Set、Map 各管什么',
        objective: '用列表保存顺序，用集合去重，用映射按键查值。',
        subtitle: '用签到记录分清重复次数、独立人数和姓名对应的成绩。',
        paragraphs: [
          'List 按顺序保存元素，允许重复；add 添加，get(0) 读取第一项，size() 读取数量。',
          'Set 不保存重复元素；LinkedHashSet 还保留首次添加的顺序，HashSet 不承诺这个顺序。',
          'Map 保存键与值的关联；put 写入，get 按键查值，再 put 同一个键会更新原来的值。',
          'LinkedHashMap 保留键的插入顺序；自定义对象用于哈希查找时，equals 相等就必须有相同 hashCode。'
        ],
        teachingExample: '        Set<String> people = new LinkedHashSet<>(visits);\n        Map<String, Integer> scores = new LinkedHashMap<>();\n        scores.put("小禾", 80);\n        scores.put("小禾", 90);',
        tokens: [
          ['List<String> visits = new ArrayList<>()', '用 List 接口接收可增删的 ArrayList，元素类型是 String。'],
          ['visits.add("小禾")', '在列表末尾添加一个姓名；重复姓名也会保留。'],
          ['new LinkedHashSet<>(visits)', '读取列表内容并去重，保留每个姓名首次出现的顺序。'],
          ['Map<String, Integer>', '键为姓名文字，值为整数成绩。'],
          ['scores.put("小禾", 90)', '同名键已存在时替换成绩；不会再创建第二个同名键。'],
          ['scores.get("小禾")', '根据姓名键读取关联成绩；找不到键时会得到 null。']
        ],
        terms: [
          ['集合框架与实现类', 'Java 提供一组保存多项数据的接口和类。例如 List 规定列表能力，ArrayList 提供具体实现。'],
          ['List 与 Set', 'List 保留顺序和重复项；Set 只保留不重复的元素。例如两次添加“小禾”，List 有两项，Set 只有一项。'],
          ['Map、键与值', 'Map 用键找到关联的值。例如姓名“小禾”是键，成绩 90 是值；同一个键只能对应一个当前值。'],
          ['插入顺序', '按元素第一次放入的先后遍历。例如 LinkedHashSet 中依次添加甲、乙、甲，遍历得到甲、乙。'],
          ['哈希与相等性', '哈希值帮助缩小查找范围，equals 判断是否相等；相等对象的 hashCode 必须相同，放入后别改参与判断的字段。']
        ],
        example: `import java.util.List;
import java.util.ArrayList;
import java.util.Set;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.LinkedHashMap;
public class Main {
    public static void main(String[] args) {
        List<String> visits = new ArrayList<>();
        visits.add("小禾");
        visits.add("小禾");
        visits.add("小雨");
        Set<String> people = new LinkedHashSet<>(visits);
        Map<String, Integer> scores = new LinkedHashMap<>();
        scores.put("小禾", 80);
        scores.put("小禾", 90);
        System.out.println(visits.size());
        System.out.println(people);
        System.out.println(scores.get("小禾"));
    }
}`,
        expectedOutput: '3\n[小禾, 小雨]\n90\n',
        exampleNote: '访问记录有三项；有序集合去重后剩两人；同名成绩第二次 put 覆盖了第一次的 80。',
        quiz: {
          question: '要根据学号查找成绩，最直接的结构是什么？',
          choices: ['List<Integer>', 'Set<String>', 'Map<String, Integer>'],
          answer: 2,
          explanation: 'Map 明确表达学号到成绩的对应关系，可以用学号作键读取成绩。'
        },
        practice: {
          title: '统计真正报名的人数',
          description: '报名列表里有重复姓名。修改打印语句，通过有序集合去重后输出独立人数 2，同时保留原始报名记录。',
          starter: `import java.util.List;
import java.util.ArrayList;
import java.util.Set;
import java.util.LinkedHashSet;
public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("小河");
        names.add("小山");
        names.add("小河");
        Set<String> people = new LinkedHashSet<>(names);
        System.out.println(names.size());
    }
}`,
          answer: `import java.util.List;
import java.util.ArrayList;
import java.util.Set;
import java.util.LinkedHashSet;
public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("小河");
        names.add("小山");
        names.add("小河");
        Set<String> people = new LinkedHashSet<>(names);
        System.out.println(people.size());
    }
}`,
          target: '2\n',
          requirements: [{ any: ['LinkedHashSet'], message: '请用集合去重，保留原始列表。' }, { any: ['size'], message: '请读取去重后的人数。' }],
          hints: ['names 保存全部报名记录，所以 size 是 3。', 'people 已经由 names 创建，并去掉重复姓名。', '把打印的 names.size() 改为 people.size()。'],
          explanation: '同一份数据可以保留原始列表，并另外创建集合统计不重复人数。',
          stdin: ''
        },
        check: {
          title: '更新同一本书的库存',
          description: '库存 Map 中“Java”的数量原为 3，补货后应为 5。程序更新和查询时用错了键。修正这两处，依次输出库存 5 和书目数 1。',
          starter: `import java.util.Map;
import java.util.LinkedHashMap;
public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new LinkedHashMap<>();
        stock.put("Java", 3);
        stock.put("Java副本", 5);
        System.out.println(stock.get("java"));
        System.out.println(stock.size());
    }
}`,
          answer: `import java.util.Map;
import java.util.LinkedHashMap;
public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new LinkedHashMap<>();
        stock.put("Java", 3);
        stock.put("Java", 5);
        System.out.println(stock.get("Java"));
        System.out.println(stock.size());
    }
}`,
          target: '5\n1\n',
          requirements: [{ any: ['put'], message: '请通过 Map 更新库存。' }, { any: ['get'], message: '请按书名键读取库存。' }, { any: ['size'], message: '请读取 Map 当前书目数。' }],
          hints: ['要更新旧记录，第二次 put 必须使用同一个键。', 'String 键区分大小写，Java 和 java 不相等。', '第二次 put 与 get 都使用键 "Java"。'],
          explanation: '相同键的 put 替换值，不会增加 Map 的 size；get 也必须使用相同的键。',
          stdin: ''
        },
        lab: {
          title: '扩展自己的签到表',
          steps: ['运行示例，核对访问次数、去重后的姓名和最新成绩。', '在 new LinkedHashSet<>(visits) 之前给 visits 依次添加“小风”和“小雨”。若改在它之后添加，比较 people 会不会跟着变。', '再执行 scores.put("小雨", 75); 并打印 scores，观察姓名顺序。'],
          verify: '两次的列表长度都是 5。先添加再建集合会有小禾、小雨、小风；先建集合再改列表，集合中只有小禾、小雨。scores 的两个键依次是小禾、小雨。'
        },
        takeaway: '保留重复和顺序用 List，去重用 Set，按键查值用 Map。'
      },
      {
        title: '按顺序处理，再安全删除',
        objective: '使用 Deque 表达队列或栈，通过 Iterator 在遍历时删除。',
        subtitle: '先处理排在前面的任务，再从列表删掉已完成项。',
        paragraphs: [
          'Deque 是双端队列；addLast 从尾部加入，pollFirst 从头部取出，组合起来就是先来先处理。',
          'addFirst 与 pollFirst 都在头部操作，像叠盘子一样后放先取，这种顺序称为栈。',
          'Iterator 是逐项查看集合的工具；hasNext 判断还有没有，next 取下一项，remove 删除刚取出的项。',
          '遍历 ArrayList 时需要删除，就使用同一个迭代器的 remove；不要同时调用列表自己的 remove。'
        ],
        teachingExample: '        Iterator<String> iterator = tasks.iterator();\n        while (iterator.hasNext()) {\n            if (iterator.next().equals("已完成")) {\n                iterator.remove();\n            }\n        }',
        tokens: [
          ['Deque<String> queue = new ArrayDeque<>()', '创建双端队列；ArrayDeque 不接收 null 元素。'],
          ['queue.addLast("领书")', '将任务添加到队尾，等待前面的任务先处理。'],
          ['queue.pollFirst()', '取出并移除队首；队列空时返回 null。'],
          ['tasks.iterator()', '取得与这个列表配套的迭代器。'],
          ['iterator.hasNext()', '在调用 next 前判断是否仍有元素。'],
          ['iterator.remove()', '删除最近一次 next 取得的元素，每次 next 后最多删一次。']
        ],
        terms: [
          ['队列与先进先出', '先进入的元素先离开。例如队尾加“领书”后加“还书”，从队首取出时先得到“领书”。'],
          ['栈与后进先出', '最后放入的元素最先取出。例如用 addFirst 叠两本书，再用 pollFirst 会先取出第二本。'],
          ['迭代器 Iterator', '记录遍历位置的对象，例如 tasks.iterator() 创建一个工具，再用 next 逐项取值。'],
          ['遍历期间删除', '迭代器知道自己刚取了哪一项，调用它的 remove 可协调遍历位置；例如取到“已完成”后删除该项。']
        ],
        example: `import java.util.Deque;
import java.util.ArrayDeque;
import java.util.List;
import java.util.ArrayList;
import java.util.Iterator;
public class Main {
    public static void main(String[] args) {
        Deque<String> queue = new ArrayDeque<>();
        queue.addLast("领书");
        queue.addLast("还书");
        System.out.println(queue.pollFirst());
        List<String> tasks = new ArrayList<>();
        tasks.add("已完成");
        tasks.add("待复习");
        Iterator<String> iterator = tasks.iterator();
        while (iterator.hasNext()) {
            if (iterator.next().equals("已完成")) {
                iterator.remove();
            }
        }
        System.out.println(tasks);
    }
}`,
        expectedOutput: '领书\n[待复习]\n',
        exampleNote: '队首先取出最早加入的领书任务；列表通过迭代器删除已完成项，保留待复习。',
        quiz: {
          question: '用 addLast 按甲、乙顺序入队，再 pollFirst，先得到谁？',
          choices: ['乙', '甲', '一定得到 null'],
          answer: 1,
          explanation: '尾部加入、头部取出形成先进先出的队列，最早加入的甲先被取出。'
        },
        practice: {
          title: '按到达顺序办理',
          description: '甲、乙按顺序进入队尾，但程序从队尾取人，导致顺序相反。修改取出方向，先输出甲，再输出乙。',
          starter: `import java.util.Deque;
import java.util.ArrayDeque;
public class Main {
    public static void main(String[] args) {
        Deque<String> queue = new ArrayDeque<>();
        queue.addLast("甲");
        queue.addLast("乙");
        System.out.println(queue.pollLast());
        System.out.println(queue.pollLast());
    }
}`,
          answer: `import java.util.Deque;
import java.util.ArrayDeque;
public class Main {
    public static void main(String[] args) {
        Deque<String> queue = new ArrayDeque<>();
        queue.addLast("甲");
        queue.addLast("乙");
        System.out.println(queue.pollFirst());
        System.out.println(queue.pollFirst());
    }
}`,
          target: '甲\n乙\n',
          requirements: [{ any: ['addLast'], message: '请保留从队尾加入的顺序。' }, { any: ['pollFirst'], message: '请从队首依次取人。' }],
          hints: ['Last 表示末尾，First 表示开头。', '队列要从加入的另一端取出。', '把两处 pollLast() 都改成 pollFirst()。'],
          explanation: 'addLast 与 pollFirst 配合形成队列；从同一端取放则会形成后进先出顺序。',
          stdin: ''
        },
        check: {
          title: '删掉两个连续的过期项',
          description: '程序在取值前调用 iterator.remove，运行会报错。把删除操作放到 next 之后的判断中，仅删除“过期”并保留“新鲜”。',
          starter: `import java.util.List;
import java.util.ArrayList;
import java.util.Iterator;
public class Main {
    public static void main(String[] args) {
        List<String> labels = new ArrayList<>();
        labels.add("过期");
        labels.add("过期");
        labels.add("新鲜");
        Iterator<String> iterator = labels.iterator();
        while (iterator.hasNext()) {
            iterator.remove();
            String label = iterator.next();
            if (label.equals("过期")) {
                System.out.print("");
            }
        }
        System.out.println(labels);
    }
}`,
          answer: `import java.util.List;
import java.util.ArrayList;
import java.util.Iterator;
public class Main {
    public static void main(String[] args) {
        List<String> labels = new ArrayList<>();
        labels.add("过期");
        labels.add("过期");
        labels.add("新鲜");
        Iterator<String> iterator = labels.iterator();
        while (iterator.hasNext()) {
            String label = iterator.next();
            if (label.equals("过期")) {
                iterator.remove();
            }
        }
        System.out.println(labels);
    }
}`,
          target: '[新鲜]\n',
          requirements: [{ any: ['Iterator'], message: '请使用迭代器完成遍历。' }, { any: ['next'], message: '请先取出当前元素。' }, { any: ['remove'], message: '请让迭代器删除刚取出的过期元素。' }],
          hints: ['迭代器必须先 next，才知道 remove 要删除哪一项。', '只有 label 等于“过期”时才应该删除。', '删除 while 开头的 remove，把它移到 if 内替换空打印。'],
          explanation: '每轮先 next，再按条件 remove；迭代器会维护遍历位置，连续过期项也不会被漏掉。',
          stdin: ''
        },
        lab: {
          title: '比较排队和叠放',
          steps: ['运行示例，确认领书先被处理，列表只剩待复习。', '把第二个 addLast 改成 addFirst，观察队首变成谁。', '为列表增加两个连续的“已完成”，再次运行，确认它们都能被删除。'],
          verify: '操作哪一端决定处理顺序；通过迭代器删除时，连续匹配项也会被逐项检查。'
        },
        takeaway: '用队列和栈表达顺序，用迭代器协调遍历期间的删除。'
      },
      {
        title: '把排序规则交给 Comparator',
        objective: '用匿名 Comparator 对可修改列表排序，并理解比较结果的正负。',
        subtitle: '先按数字升序排，再用自己指定的规则处理同分。',
        paragraphs: [
          '列表的 sort 接收 Comparator，compare(a, b) 的负数表示 a 在前，正数表示 b 在前。',
          '用 Integer.compare(a, b) 按整数升序比较；交换两个参数就变成降序。',
          '匿名类可以现场实现 Comparator 的 compare；对象按某个字段排序，就比较对应字段。',
          '先比较主要条件，相同时再比较次要条件；不要用整数相减比较，极端数值可能溢出。'
        ],
        teachingExample: '        scores.sort(new Comparator<Integer>() {\n            @Override\n            public int compare(Integer left, Integer right) {\n                return Integer.compare(left, right);\n            }\n        });',
        tokens: [
          ['scores.sort', '直接调整当前可修改列表中的元素顺序。'],
          ['new Comparator<Integer>()', '用匿名类给出整数列表的比较规则。'],
          ['compare(Integer left, Integer right)', '接收两个待比较的整数对象，返回先后关系。'],
          ['Integer.compare(left, right)', '按升序比较，不通过减法计算大小关系。'],
          ['Integer.compare(right, left)', '把顺序反过来即可得到降序规则。']
        ],
        terms: [
          ['比较器 Comparator', '独立描述两个元素谁在前的规则。例如 Comparator<Integer> 可以让同一批整数升序或降序排列。'],
          ['比较结果', '看返回值的正负而非具体大小。例如 compare(2, 5) 返回负数，表示 2 应排在 5 前面。'],
          ['次要排序条件', '主要条件相同时才使用的条件。例如同分学生按编号升序排列，分数不同时先按分数决定。'],
          ['可修改列表', '允许调整内容或顺序的列表，例如 new ArrayList<>()；List.of(...) 创建的列表不能直接排序。'],
          ['整数溢出', '计算结果超过 int 的范围会回绕。例如极大数减负数可能变成负数，Integer.compare 不依赖这种减法。']
        ],
        example: `import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
public class Main {
    public static void main(String[] args) {
        List<Integer> scores = new ArrayList<>();
        scores.add(90);
        scores.add(72);
        scores.add(85);
        scores.sort(new Comparator<Integer>() {
            @Override
            public int compare(Integer left, Integer right) {
                return Integer.compare(left, right);
            }
        });
        System.out.println(scores);
    }
}`,
        expectedOutput: '[72, 85, 90]\n',
        exampleNote: 'compare 比较的是两个数的先后关系，sort 据此把整个 ArrayList 调整为升序。',
        quiz: {
          question: 'compare(a, b) 返回负数表示什么？',
          choices: ['a 排在 b 前面', 'a 一定是负数', 'b 排在 a 前面'],
          answer: 0,
          explanation: '比较结果是先后约定，与 a 自己是不是负数没有关系。'
        },
        practice: {
          title: '把高分排到前面',
          description: '当前比较器把成绩排成升序。只修改比较规则，让成绩按降序输出 [95, 88, 70]。',
          starter: `import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
public class Main {
    public static void main(String[] args) {
        List<Integer> scores = new ArrayList<>();
        scores.add(88);
        scores.add(70);
        scores.add(95);
        scores.sort(new Comparator<Integer>() {
            @Override
            public int compare(Integer left, Integer right) {
                return Integer.compare(left, right);
            }
        });
        System.out.println(scores);
    }
}`,
          answer: `import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
public class Main {
    public static void main(String[] args) {
        List<Integer> scores = new ArrayList<>();
        scores.add(88);
        scores.add(70);
        scores.add(95);
        scores.sort(new Comparator<Integer>() {
            @Override
            public int compare(Integer left, Integer right) {
                return Integer.compare(right, left);
            }
        });
        System.out.println(scores);
    }
}`,
          target: '[95, 88, 70]\n',
          requirements: [{ any: ['sort'], message: '请用列表的 sort 执行排序。' }, { any: ['Comparator'], message: '请通过比较器指定排序规则。' }, { any: ['compare'], message: '请用整数比较方法避免减法溢出。' }],
          hints: ['排序方向由 compare 的返回结果决定。', '无需移动 add 语句，也无需手工拼输出。', '将 Integer.compare(left, right) 的两个参数对调。'],
          explanation: '交换比较参数使大的数字得到优先位置，列表因此按降序排列。',
          stdin: ''
        },
        check: {
          title: '同分时按编号排序',
          description: '学生应先按分数降序，同分时编号升序。补全比较器的同分分支，输出 1:90、2:90、3:80，每人一行。',
          starter: `import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
public class Main {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();
        students.add(new Student(2, 90));
        students.add(new Student(1, 90));
        students.add(new Student(3, 80));
        students.sort(new Comparator<Student>() {
            @Override
            public int compare(Student left, Student right) {
                int byScore = Integer.compare(right.score, left.score);
                if (byScore != 0) { return byScore; }
                return 0;
            }
        });
        for (Student student : students) {
            System.out.println(student.id + ":" + student.score);
        }
    }
}
class Student {
    int id;
    int score;
    Student(int id, int score) { this.id = id; this.score = score; }
}`,
          answer: `import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
public class Main {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();
        students.add(new Student(2, 90));
        students.add(new Student(1, 90));
        students.add(new Student(3, 80));
        students.sort(new Comparator<Student>() {
            @Override
            public int compare(Student left, Student right) {
                int byScore = Integer.compare(right.score, left.score);
                if (byScore != 0) { return byScore; }
                return Integer.compare(left.id, right.id);
            }
        });
        for (Student student : students) {
            System.out.println(student.id + ":" + student.score);
        }
    }
}
class Student {
    int id;
    int score;
    Student(int id, int score) { this.id = id; this.score = score; }
}`,
          target: '1:90\n2:90\n3:80\n',
          requirements: [{ any: ['Comparator'], message: '请保留学生对象的比较器。' }, { any: ['id'], message: '请在同分时按编号升序比较。' }],
          hints: ['byScore 不为零时，分数已经决定顺序。', '最后的 return 0 表示同分时不区分编号。', '把最后的 return 0 改为 return Integer.compare(left.id, right.id)。'],
          explanation: '分数优先，只有分数相同时才比较编号，从而为同分学生确定题目要求的顺序。',
          stdin: ''
        },
        lab: {
          title: '给比较器换一个方向',
          steps: ['运行示例，核对成绩升序结果。', '只交换 Integer.compare 的参数，观察列表变成降序。', '增加一个负数和一个重复成绩，再运行，检查全部元素仍在列表中。'],
          verify: '比较器决定排列顺序，排序不会像 Set 那样去除重复元素。'
        },
        takeaway: '比较器返回先后关系；先比较主要条件，相同时再比较次要条件。'
      }
    ]
  },
  {
    number: 18,
    title: '常用工具类',
    stage: 3,
    summary: '处理包装类型、空值、数学计算与精确数值，减少重复造工具。',
    sources: [
      { title: 'Java 17：Integer 包装类型', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html' },
      { title: 'Java 17：Objects 工具', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Objects.html' },
      { title: 'Java 17：Math 数学工具', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html' },
      { title: 'Java 17：Random 可重复序列', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Random.html' },
      { title: 'Java 17：BigInteger 大整数', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigInteger.html' },
      { title: 'Java 17：BigDecimal 精确小数', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html' }
    ],
    lessons: [
      {
        title: '包装类型和空值工具',
        objective: '分清装箱、拆箱与内容比较，使用 Objects 处理可能为空的对象。',
        subtitle: '从文字得到整数，同时避免空值参与操作时报错。',
        paragraphs: [
          'Integer 是 int 的对象形式；Integer count = 3 是装箱，int n = count 是拆箱。',
          'Integer.parseInt("12") 把合法的整数文字转为 int；内容不合法时会抛出异常。',
          '包装对象比数值应使用 equals 或先拆箱；两个引用用 == 比较，结果可能受缓存影响。',
          'null 不能拆箱；Objects.equals 可比较可能为空的对象，Objects.toString 可为 null 提供显示文字。'
        ],
        teachingExample: '        Integer count = Integer.valueOf("12");\n        int next = count + 1;\n        String nickname = null;\n        System.out.println(Objects.toString(nickname, "未填写"));',
        tokens: [
          ['Integer.valueOf("12")', '解析整数文字并得到 Integer 对象。'],
          ['count + 1', '先把 count 拆为 int，再做加法；count 为 null 时会报错。'],
          ['Integer.parseInt("12")', '解析整数文字，直接交回基本类型 int。'],
          ['Objects.toString(nickname, "未填写")', '不为空时显示对象内容，为 null 时使用默认文字。'],
          ['Objects.equals(count, 12)', '允许任一参数为空的内容比较；12 会装箱后参加比较。']
        ],
        terms: [
          ['装箱与拆箱', '装箱把基本值变成包装对象，拆箱反过来。例如 Integer x = 3 装箱，int y = x 拆箱。'],
          ['null 与空指针', 'null 表示没有引用任何对象。例如 Integer x = null 后做 x + 1，会因无法拆箱而报空指针异常。'],
          ['包装对象缓存', '部分包装对象可能被重复使用，导致 == 偶尔看起来能比数值；例如比较两个 Integer 应使用 equals。'],
          ['Objects 工具类', '提供处理普通对象的静态方法。例如 Objects.equals(null, "甲") 返回 false，而不会调用空对象的方法。']
        ],
        example: `import java.util.Objects;
public class Main {
    public static void main(String[] args) {
        Integer count = Integer.valueOf("12");
        int next = count + 1;
        String nickname = null;
        System.out.println(Objects.toString(nickname, "未填写"));
        System.out.println(next);
        System.out.println(Objects.equals(count, 12));
    }
}`,
        expectedOutput: '未填写\n13\ntrue\n',
        exampleNote: '文字解析得到包装整数，参与加法时拆箱；空昵称显示默认文字，内容比较得到 true。',
        quiz: {
          question: 'Integer count = null; 然后执行 count + 1，会发生什么？',
          choices: ['按零计算得到 1', '自动得到空文字', '拆箱时抛出空指针异常'],
          answer: 2,
          explanation: 'null 没有对应的整数值，拆箱时无法读取 int；需要先判断或提供默认值。'
        },
        practice: {
          title: '为未填写的昵称提供显示文字',
          description: 'nickname 为 null，直接调用 toString 会报错。使用 Objects 的工具方法，让它显示“游客”。',
          starter: `import java.util.Objects;
public class Main {
    public static void main(String[] args) {
        String nickname = null;
        System.out.println(nickname.toString());
    }
}`,
          answer: `import java.util.Objects;
public class Main {
    public static void main(String[] args) {
        String nickname = null;
        System.out.println(Objects.toString(nickname, "游客"));
    }
}`,
          target: '游客\n',
          requirements: [{ any: ['toString'], message: '请用 Objects.toString 处理可能为空的昵称。' }],
          hints: ['先看 nickname 是否真的指向一个字符串对象。', 'Objects.toString 可以额外接收 null 时的默认文字。', '将 nickname.toString() 改为 Objects.toString(nickname, "游客")。'],
          explanation: '工具方法先处理 null 分支，因此不需要调用空引用上的实例方法。',
          stdin: ''
        },
        check: {
          title: '比较可能缺失的成绩',
          description: '预期成绩是 18，实际成绩因缺考为 null。直接对 null 调用 equals 会出错。改用 Objects.equals 比较，保留后面将文字解析成 18 的语句。',
          starter: `import java.util.Objects;
public class Main {
    public static void main(String[] args) {
        Integer expected = Integer.valueOf("18");
        Integer actual = null;
        System.out.println(actual.equals(expected));
        System.out.println(Integer.parseInt("18"));
    }
}`,
          answer: `import java.util.Objects;
public class Main {
    public static void main(String[] args) {
        Integer expected = Integer.valueOf("18");
        Integer actual = null;
        System.out.println(Objects.equals(actual, expected));
        System.out.println(Integer.parseInt("18"));
    }
}`,
          target: 'false\n18\n',
          requirements: [{ any: ['equals'], message: '请按包装对象内容比较成绩。' }, { any: ['parseInt'], message: '请保留将文字解析为 int 的操作。' }],
          hints: ['actual 为 null，不能调用它的实例方法。', 'Objects.equals 可以在任一参数为空时安全比较。', '把 actual.equals(expected) 改为 Objects.equals(actual, expected)。'],
          explanation: 'Objects.equals 先处理空值，再比较内容；缺考成绩与整数18不同，得到 false，而不会抛出空指针异常。',
          stdin: ''
        },
        lab: {
          title: '分别试试解析与默认值',
          steps: ['运行示例，核对默认昵称、加法结果和比较结果。', '把 nickname 改成“小风”，观察默认文字不会覆盖真实内容。', '将 valueOf 的实参改成 "十二"，阅读数字格式异常，再恢复为 "12"。'],
          verify: '默认文字只用于 null；数值解析需要合法的数字文字。'
        },
        takeaway: '包装类型可以为空，使用前要分清拆箱、引用比较和内容比较。'
      },
      {
        title: '数学工具和可重复的随机练习',
        objective: '使用 Math 做常见计算，理解 Random 的范围和固定种子。',
        subtitle: '让抽号有明确范围，让练习每次能复现同一结果。',
        paragraphs: [
          'Math.abs 求绝对值，Math.max 取较大值，Math.sqrt 求平方根；它们是可直接调用的静态方法。',
          'Random.nextInt(n) 产生从 0 到 n-1 的整数；掷骰子的 1 到 6 可写成 nextInt(6) + 1。',
          '用相同种子创建 Random，并按相同顺序调用，结果序列就相同，方便复现和检查练习。',
          '练习固定种子是为了得到确定结果；Random 不适合生成验证码、密钥等需要安全随机性的数据。'
        ],
        teachingExample: '        Random random = new Random(1);\n        int die = random.nextInt(6) + 1;\n        System.out.println(die);',
        tokens: [
          ['Math.abs(-8)', '取离零的距离，这个输入得到 8。'],
          ['Math.max(3, 7)', '比较两个数并返回较大的 7。'],
          ['Math.sqrt(81)', '计算平方根，返回 double 结果 9.0。'],
          ['new Random(1)', '创建使用固定种子 1 的伪随机数生成器。'],
          ['random.nextInt(6) + 1', '先得到 0 到 5，再整体加一变为 1 到 6。']
        ],
        terms: [
          ['绝对值', '数到零的距离。例如 -8 和 8 的绝对值都是 8；注意 int 的最小值无法用正 int 表示。'],
          ['左闭右开范围', '包含左端但不含右端。例如 nextInt(6) 的结果可能是 0 或 5，却不可能是 6。'],
          ['伪随机与种子', '生成器用种子决定一串数的起点。例如两个 new Random(1) 以相同顺序调用，会产生同样的序列。'],
          ['复现', '用相同条件重做得到同样结果。例如练习固定种子后，可以核对抽号，不必猜一次随机结果。']
        ],
        example: `import java.util.Random;
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.abs(-8));
        System.out.println(Math.max(3, 7));
        System.out.println(Math.sqrt(81));
        Random random = new Random(1);
        int die = random.nextInt(6) + 1;
        System.out.println(die);
    }
}`,
        expectedOutput: '8\n7\n9.0\n4\n',
        exampleNote: '数学工具得到 8、7 和 9.0；固定种子 1 的第一次 nextInt(6) 为 3，加一后掷出 4。',
        quiz: {
          question: 'random.nextInt(6) 可能返回哪一组范围？',
          choices: ['1 到 6', '0 到 6', '0 到 5'],
          answer: 2,
          explanation: '上限 6 不包含在结果中，下限 0 包含；要变成 1 到 6，需要整体加一。'
        },
        practice: {
          title: '让骰子使用一到六的范围',
          description: '固定种子下，第一次随机数为3，但骰子点数应从1开始。修正范围转换，让程序输出4，不要改种子。',
          starter: `import java.util.Random;
public class Main {
    public static void main(String[] args) {
        Random random = new Random(1);
        int die = random.nextInt(6);
        System.out.println(die);
    }
}`,
          answer: `import java.util.Random;
public class Main {
    public static void main(String[] args) {
        Random random = new Random(1);
        int die = random.nextInt(6) + 1;
        System.out.println(die);
    }
}`,
          target: '4\n',
          requirements: [{ any: ['Random'], message: '请保留固定种子，以便复现结果。' }, { any: ['nextInt'], message: '请使用六种等可能结果，再转换为点数。' }],
          hints: ['nextInt(6) 的最小值是 0，最大值是 5。', '六种结果数量正确，只需平移范围。', '在 random.nextInt(6) 后加上 + 1。'],
          explanation: '范围整体加一后变成 1 到 6；固定种子使这次练习每次都得到点数 4。',
          stdin: ''
        },
        check: {
          title: '把分数限制在 0 到 100 之间',
          description: '原始分数是 -5 和 120。调整 Math.min 和 Math.max 的组合，让低于 0 的分数记为 0，高于 100 的记为 100。',
          starter: `public class Main {
    static int limit(int score) {
        return Math.min(0, Math.max(100, score));
    }
    public static void main(String[] args) {
        System.out.println(limit(-5));
        System.out.println(limit(120));
    }
}`,
          answer: `public class Main {
    static int limit(int score) {
        return Math.max(0, Math.min(100, score));
    }
    public static void main(String[] args) {
        System.out.println(limit(-5));
        System.out.println(limit(120));
    }
}`,
          target: '0\n100\n',
          requirements: [{ any: ['max'], message: '请用 max 限制分数下界。' }, { any: ['min'], message: '请用 min 限制分数上界。' }],
          hints: ['限制不能超过 100，应该取 score 与 100 中较小的。', '限制不能低于 0，应该再取中间结果与 0 中较大的。', '组合为 Math.max(0, Math.min(100, score))。'],
          explanation: '先将过高的分数压到100，再将负分抬到0；范围内的分数会原样保留。',
          stdin: ''
        },
        lab: {
          title: '观察随机序列不是只抽一次',
          steps: ['每次从头运行程序，确认这个种子第一次掷出的点数是 4，而不是每次掷都得 4。', '在同一个 random 对象上再调用两次 nextInt(6) + 1，记录后续点数。', '增加另一个 new Random(1)，按相同次数调用，核对两条序列。'],
          verify: '两条序列前三项均为 4、5、2。同样的种子和方法调用序列可以复现结果；只看一个点数相同不能倒推种子相同。'
        },
        takeaway: '先确认数学方法的含义和随机数的边界，再组合出需要的结果。'
      },
      {
        title: '大整数与精确小数',
        objective: '使用 BigInteger 与 BigDecimal 做确定的精确计算。',
        subtitle: '整数超过 long，或小数需要明确舍入时，换合适的类型。',
        paragraphs: [
          'BigInteger 可表示超出 long 范围的整数；用字符串创建，使用 add、multiply 等方法计算。',
          'BigDecimal 表达十进制小数，金额示例用 "0.1" 这样的字符串创建，避免先带入 double 误差。',
          '这些对象不可变，运算交回新结果；必须接收 add、multiply 等方法的返回值。',
          '除法可能除不尽，需要指定小数位数和舍入规则；HALF_UP 表示向最近值舍入，中间值远离零。',
          'BigDecimal 比数值大小用 compareTo；equals 还比较小数位数，例如 2.0 与 2.00 不会被它视为相等。'
        ],
        teachingExample: '        BigDecimal amount = new BigDecimal("0.1").add(new BigDecimal("0.2"));\n        BigDecimal share = new BigDecimal("10").divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP);\n        System.out.println(amount);\n        System.out.println(share);',
        tokens: [
          ['new BigInteger("9223372036854775808")', '从十进制文字创建超过 long 最大值的整数。'],
          ['count.add(BigInteger.ONE)', '得到加一后的新大整数，不会修改 count 原对象。'],
          ['new BigDecimal("0.1")', '直接按十进制文字创建精确小数。'],
          ['divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP)', '除以三，保留两位小数，并明确舍入规则。'],
          ['amount.compareTo(new BigDecimal("0.30"))', '只比较数值大小，相等时返回 0，不要求小数位数相同。']
        ],
        terms: [
          ['任意精度整数', '整数位数不受 long 的固定范围限制，但仍消耗内存。例如 BigInteger 能表示 9223372036854775808。'],
          ['不可变对象', '创建后内部数值不再改变，计算产生新对象。例如 price.add(tax) 需要接住返回值，price 本身不会变。'],
          ['精度、小数位数与舍入', '小数位数说明小数点后保留几位，舍入规则决定如何取舍。例如 10 除以 3 保留两位得到 3.33。'],
          ['HALF_UP', '舍入到最近值，正好处在中间时远离零。例如 1.25 保留一位是 1.3，-1.25 则是 -1.3。'],
          ['数值相等与表示相等', 'compareTo 只看数值，equals 还看小数位数。例如 2.0 与 2.00 的 compareTo 是0，equals 是false。']
        ],
        example: `import java.math.BigInteger;
import java.math.BigDecimal;
import java.math.RoundingMode;
public class Main {
    public static void main(String[] args) {
        BigInteger count = new BigInteger("9223372036854775808");
        System.out.println(count.add(BigInteger.ONE));
        BigDecimal amount = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        BigDecimal share = new BigDecimal("10").divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP);
        System.out.println(amount);
        System.out.println(share);
        System.out.println(amount.compareTo(new BigDecimal("0.30")) == 0);
    }
}`,
        expectedOutput: '9223372036854775809\n0.3\n3.33\ntrue\n',
        exampleNote: '大整数加一不会溢出；字符串创建的小数精确相加；除法明确保留两位，compareTo 忽略表示上的位数差异。',
        quiz: {
          question: 'BigDecimal price = new BigDecimal("10"); 调用 price.add(BigDecimal.ONE) 后未接收返回值，price 是多少？',
          choices: ['11', '10', 'null'],
          answer: 1,
          explanation: 'BigDecimal 不可变，add 交回新对象；没有赋值时，price 仍然指向原来的10。'
        },
        practice: {
          title: '接住大整数加法的结果',
          description: 'count 已超过 long 的范围，程序调用 add 却没有接收结果。修改赋值，使它正确输出加一后的 9223372036854775809。',
          starter: `import java.math.BigInteger;
public class Main {
    public static void main(String[] args) {
        BigInteger count = new BigInteger("9223372036854775808");
        count.add(BigInteger.ONE);
        System.out.println(count);
    }
}`,
          answer: `import java.math.BigInteger;
public class Main {
    public static void main(String[] args) {
        BigInteger count = new BigInteger("9223372036854775808");
        count = count.add(BigInteger.ONE);
        System.out.println(count);
    }
}`,
          target: '9223372036854775809\n',
          requirements: [{ any: ['BigInteger'], message: '请继续用大整数保存数据。' }, { any: ['add'], message: '请把加法返回的新结果保存回变量。' }],
          hints: ['BigInteger 的 add 不会修改原对象。', '检查运算返回的对象有没有被任何变量接收。', '把加法改为 count = count.add(BigInteger.ONE)。'],
          explanation: '变量重新指向加一后的新 BigInteger 对象，打印才会得到新结果。',
          stdin: ''
        },
        check: {
          title: '把十元平均分给三人',
          description: '直接 divide 无法精确表示循环小数，会报错。修改除法参数，保留两位小数并使用 HALF_UP，输出 3.33。',
          starter: `import java.math.BigDecimal;
import java.math.RoundingMode;
public class Main {
    public static void main(String[] args) {
        BigDecimal total = new BigDecimal("10");
        BigDecimal share = total.divide(new BigDecimal("3"));
        System.out.println(share);
    }
}`,
          answer: `import java.math.BigDecimal;
import java.math.RoundingMode;
public class Main {
    public static void main(String[] args) {
        BigDecimal total = new BigDecimal("10");
        BigDecimal share = total.divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP);
        System.out.println(share);
    }
}`,
          target: '3.33\n',
          requirements: [{ any: ['divide'], message: '请通过 BigDecimal 除法计算每份金额。' }, { any: ['HALF_UP'], message: '请明确使用 HALF_UP 舍入规则。' }],
          hints: ['十除以三是无限循环小数，无法完整保存为有限十进制。', 'divide 有可同时指定小数位数和舍入方式的版本。', '在除数参数后补充 2, RoundingMode.HALF_UP。'],
          explanation: '显式限制两位小数后，除法按规定舍入，交回可表示的 3.33。实际分账还需另外处理剩余的一分钱。',
          stdin: ''
        },
        lab: {
          title: '查看数值相同的两种表示',
          steps: ['运行示例，核对四行结果。', '创建 BigDecimal("2.0") 与 BigDecimal("2.00")，分别打印 equals 和 compareTo。', '把除法改为 1 除以 8，保留两位并用 HALF_UP，观察结果为 0.13。'],
          verify: '数值相同的两种表示 compareTo 返回0，但 equals 返回false；小数舍入由明确规则决定。'
        },
        takeaway: '大整数和精确小数用对应类型，运算接收新结果，除法说明舍入规则。'
      }
    ]
  }
];

export const writing = {
  'J16-1': {
    title: '同一个泛型类，分别保存文字和数字',
    description: '定义泛型类 LabelBox<T>，用构造方法保存一个 T 类型的值，用 get 返回它。\n创建一个 LabelBox<String> 保存“我的课程”，再创建一个 LabelBox<Integer> 保存 8。依次调用两个对象的 get 并打印结果。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `public class Main {
    public static void main(String[] args) {
        LabelBox<String> title = new LabelBox<>("我的课程");
        LabelBox<Integer> count = new LabelBox<>(8);
        System.out.println(title.get());
        System.out.println(count.get());
    }
}
class LabelBox<T> {
    private T value;
    LabelBox(T value) { this.value = value; }
    T get() { return value; }
}`,
    target: '我的课程\n8\n',
    requirements: [{ any: ['LabelBox'], message: '请定义泛型标签盒。' }, { any: ['String'], message: '请创建保存文字的盒子。' }, { any: ['Integer'], message: '请创建保存整数的盒子。' }, { any: ['get'], message: '请通过方法取出盒子里的数据。' }],
    hints: ['先写 Main 和 main，再在 Main 外定义 class LabelBox<T>。', '字段、构造参数与 get 返回类型都使用 T。', '入口中分别创建文字盒与整数盒，再打印两次 get 的结果。'],
    explanation: '一个泛型类用两个不同的类型实参创建盒子，编译器分别保证它们取出 String 与 Integer。',
    stdin: ''
  },
  'J16-2': {
    title: '写一个求三倍值的泛型方法',
    description: '定义泛型方法 triple，以 Number 为类型参数的上界。用 doubleValue 读取传入的数，乘以 3，再以 double 类型返回。依次传入整数 4 和小数 1.5，输出两次返回的结果。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `public class Main {
    static <T extends Number> double triple(T value) {
        return value.doubleValue() * 3;
    }
    public static void main(String[] args) {
        System.out.println(triple(4));
        System.out.println(triple(1.5));
    }
}`,
    target: '12.0\n4.5\n',
    requirements: [{ any: ['extends'], message: '请声明 Number 上界。' }, { any: ['doubleValue'], message: '请从实际参数读取 double 数值。' }, { any: ['triple'], message: '请编写并调用 triple 方法。' }],
    hints: ['写在 Main 内的静态方法，便于 main 直接调用。', '方法开头是 static <T extends Number> double triple(T value)。', '方法交回 value.doubleValue() * 3，入口打印两次调用结果。'],
    explanation: 'Number 上界提供数值方法，doubleValue 保留此次小数值，泛型方法兼容两种数值包装类型。',
    stdin: ''
  },
  'J16-3': {
    title: '从一个盒子读数，向另一个写数',
    description: '为 Box<T> 提供 get 和 set。写两个方法：read 接收 Box<? extends Number>，读出数值并返回 double；write 接收 Box<? super Integer>，写入整数 20。\n创建一个存有 2.5 的 Box<Double> 和一个存有“初始”的 Box<Object>。先打印 read 读取第一个盒子的结果，再对第二个盒子调用 write，最后打印它的 get 返回值。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `public class Main {
    static double read(Box<? extends Number> box) {
        return box.get().doubleValue();
    }
    static void write(Box<? super Integer> box) {
        box.set(20);
    }
    public static void main(String[] args) {
        Box<Double> source = new Box<>(2.5);
        Box<Object> target = new Box<>("初始");
        System.out.println(read(source));
        write(target);
        System.out.println(target.get());
    }
}
class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    void set(T value) { this.value = value; }
}`,
    target: '2.5\n20\n',
    requirements: [{ any: ['extends'], message: '请让读取方法接受数值来源盒子。' }, { any: ['super'], message: '请让写入方法接受整数目标盒子。' }, { any: ['Object'], message: '请创建能保存任意对象的目标盒子。' }, { any: ['set'], message: '请在写入方法中存入整数20。' }],
    hints: ['先定义有泛型字段、构造方法、get 和 set 的 Box<T>。', '读取参数用 extends Number，写入参数用 super Integer。', 'main 分别创建 Double 与 Object 盒子，打印读取结果，再写入并打印目标内容。'],
    explanation: '来源用上界保证可读为 Number；目标用下界保证接收 Integer，即使原盒子声明为 Object 也可安全写入。',
    stdin: ''
  },
  'J17-1': {
    title: '统计借阅次数和借阅人',
    description: '用 ArrayList 依次记录“小禾”“小雨”“小禾”三次借阅。用 LinkedHashSet 从列表得到不重复的姓名，用 LinkedHashMap 保存小禾 2 次、小雨 1 次的记录。\n依次打印列表大小、去重后的姓名集合、从 Map 读到的小禾借阅次数。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `import java.util.List;
import java.util.ArrayList;
import java.util.Set;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.LinkedHashMap;
public class Main {
    public static void main(String[] args) {
        List<String> visits = new ArrayList<>();
        visits.add("小禾");
        visits.add("小雨");
        visits.add("小禾");
        Set<String> readers = new LinkedHashSet<>(visits);
        Map<String, Integer> counts = new LinkedHashMap<>();
        counts.put("小禾", 2);
        counts.put("小雨", 1);
        System.out.println(visits.size());
        System.out.println(readers);
        System.out.println(counts.get("小禾"));
    }
}`,
    target: '3\n[小禾, 小雨]\n2\n',
    requirements: [{ any: ['ArrayList'], message: '请用列表保存全部借阅记录。' }, { any: ['LinkedHashSet'], message: '请用有序集合去重姓名。' }, { any: ['LinkedHashMap'], message: '请用 Map 保存姓名到次数的关联。' }, { any: ['get'], message: '请按姓名读取对应次数。' }],
    hints: ['导入需要的接口和实现类，或使用 java.util.* 导入。', '列表依次 add 三次，集合通过 new LinkedHashSet<>(visits) 从它创建。', 'Map 的键为 String、值为 Integer，put 两条记录，再按要求打印三个结果。'],
    explanation: '列表保存重复访问，集合统计不重复姓名，Map 提供姓名与次数的查询，各自负责不同关系。',
    stdin: ''
  },
  'J17-2': {
    title: '按序出队，删除负数',
    description: '用 ArrayDeque 创建一个 Deque。把“取号”和“办理”依次放入队尾，从队首取两次，每取一次就打印一行。\n另建一个可修改的 List<Integer>，存入 -1、2、-3、4。用 Iterator 遍历并删除所有负数，最后打印剩下的列表。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `import java.util.Deque;
import java.util.ArrayDeque;
import java.util.List;
import java.util.ArrayList;
import java.util.Iterator;
public class Main {
    public static void main(String[] args) {
        Deque<String> queue = new ArrayDeque<>();
        queue.addLast("取号");
        queue.addLast("办理");
        System.out.println(queue.pollFirst());
        System.out.println(queue.pollFirst());
        List<Integer> values = new ArrayList<>();
        values.add(-1);
        values.add(2);
        values.add(-3);
        values.add(4);
        Iterator<Integer> iterator = values.iterator();
        while (iterator.hasNext()) {
            if (iterator.next() < 0) {
                iterator.remove();
            }
        }
        System.out.println(values);
    }
}`,
    target: '取号\n办理\n[2, 4]\n',
    requirements: [{ any: ['addLast'], message: '请从队尾加入任务。' }, { any: ['pollFirst'], message: '请从队首依次取出。' }, { any: ['Iterator'], message: '请用迭代器遍历数值列表。' }, { any: ['remove'], message: '请通过迭代器删除负数。' }],
    hints: ['队列与列表是两份数据，分别创建并处理。', '尾部加入、头部取出保证先来先处理。', 'while 检查 hasNext，取得 next 后判断是否小于0，满足时调用同一个迭代器的 remove。'],
    explanation: 'Deque 负责处理顺序，Iterator 负责安全遍历删除；移除负数后保留原来的正数相对顺序。',
    stdin: ''
  },
  'J17-3': {
    title: '按页数给图书排序',
    description: '定义 Book 类，用构造方法保存书名 title 和页数 pages。向可修改的列表依次加入“长篇”300 页、“小册”80 页、“随笔”160 页。\n用匿名 Comparator<Book> 比较页数，从少到多排序。遍历后按“书名:页数”逐行输出。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
public class Main {
    public static void main(String[] args) {
        List<Book> books = new ArrayList<>();
        books.add(new Book("长篇", 300));
        books.add(new Book("小册", 80));
        books.add(new Book("随笔", 160));
        books.sort(new Comparator<Book>() {
            @Override
            public int compare(Book left, Book right) {
                return Integer.compare(left.pages, right.pages);
            }
        });
        for (Book book : books) {
            System.out.println(book.title + ":" + book.pages);
        }
    }
}
class Book {
    String title;
    int pages;
    Book(String title, int pages) { this.title = title; this.pages = pages; }
}`,
    target: '小册:80\n随笔:160\n长篇:300\n',
    requirements: [{ any: ['Comparator'], message: '请提供书对象的比较规则。' }, { any: ['sort'], message: '请对书的列表执行排序。' }, { any: ['compare'], message: '请用整数比较方法比较页数。' }, { any: ['for'], message: '请遍历排序后的书籍并输出。' }],
    hints: ['先写 Book 类、两个字段和构造方法，再创建三本书加入列表。', 'sort 接收一个匿名 Comparator<Book>，其中实现 public int compare(Book left, Book right)。', '比较 left.pages 与 right.pages，随后用增强 for 逐本打印标题和页数。'],
    explanation: '对象本身没有通用的大小顺序，比较器明确按 pages 排列，排序后再读取每个对象的字段。',
    stdin: ''
  },
  'J18-1': {
    title: '为缺失的昵称设置显示文字',
    description: '把 String 变量 nickname 设为 null。用 Objects.toString 提供默认文字“未命名”，打印显示结果。\n用 Integer.valueOf 把 "24" 转成包装整数，拆箱后加 2 并打印。最后用 Objects.equals 比较原来的 nickname 和 "小禾"，打印判断结果。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `import java.util.Objects;
public class Main {
    public static void main(String[] args) {
        String nickname = null;
        System.out.println(Objects.toString(nickname, "未命名"));
        Integer count = Integer.valueOf("24");
        int next = count + 2;
        System.out.println(next);
        System.out.println(Objects.equals(nickname, "小禾"));
    }
}`,
    target: '未命名\n26\nfalse\n',
    requirements: [{ any: ['toString'], message: '请用工具方法显示默认昵称。' }, { any: ['valueOf'], message: '请把数量文字解析为包装整数。' }, { any: ['equals'], message: '请安全比较可能为空的昵称。' }],
    hints: ['导入 java.util.Objects，写完整入口。', '显示昵称时使用 Objects.toString(nickname, 默认文字)。', '包装整数参与加法会拆箱；最后 Objects.equals 能直接接收 null，无需调用 nickname.equals。'],
    explanation: '默认显示、整数解析和安全比较分别调用现成工具；只有已确认非空的包装整数参与拆箱。',
    stdin: ''
  },
  'J18-2': {
    title: '用固定种子模拟一次掷骰子',
    description: '先依次打印 -12 的绝对值、7 和 9 中较大的数、49 的平方根。再用种子 1 创建 Random，只调用一次 nextInt(6)，把结果加 1 作为骰子点数打印。四项各占一行。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `import java.util.Random;
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.abs(-12));
        System.out.println(Math.max(7, 9));
        System.out.println(Math.sqrt(49));
        Random random = new Random(1);
        int die = random.nextInt(6) + 1;
        System.out.println(die);
    }
}`,
    target: '12\n9\n7.0\n4\n',
    requirements: [{ any: ['abs'], message: '请计算绝对值。' }, { any: ['max'], message: '请用数学工具选择较大数。' }, { any: ['sqrt'], message: '请计算平方根。' }, { any: ['Random'], message: '请用固定种子1复现抽号。' }, { any: ['nextInt'], message: '请使用六种等可能结果。' }],
    hints: ['Math 属于 java.lang 无须导入，Random 需要导入 java.util.Random。', '前三个结果分别由 abs、max、sqrt 返回，sqrt 返回 double。', '使用 new Random(1)，仅调用一次 nextInt(6) + 1，然后打印点数。'],
    explanation: '数学函数完成常见计算，固定种子让这次骰子结果可重复，范围转换保证点数在1到6。',
    stdin: ''
  },
  'J18-3': {
    title: '计算大额库存和精确总价',
    description: '用 BigInteger 保存 "99999999999999999999"，乘以 2 后打印。\n用字符串 "12.50" 创建 BigDecimal 单价，乘以表示数量 3 的 BigDecimal，打印总价。最后用 compareTo 检查总价与 "37.500" 的数值是否相等，打印判断结果。',
    starter: '',
    scaffoldNote: blankNote,
    answer: `import java.math.BigInteger;
import java.math.BigDecimal;
public class Main {
    public static void main(String[] args) {
        BigInteger stock = new BigInteger("99999999999999999999");
        BigInteger doubled = stock.multiply(BigInteger.valueOf(2));
        System.out.println(doubled);
        BigDecimal price = new BigDecimal("12.50");
        BigDecimal total = price.multiply(new BigDecimal("3"));
        System.out.println(total);
        System.out.println(total.compareTo(new BigDecimal("37.500")) == 0);
    }
}`,
    target: '199999999999999999998\n37.50\ntrue\n',
    requirements: [{ any: ['BigInteger'], message: '请用大整数保存库存。' }, { any: ['BigDecimal'], message: '请用精确小数计算价格。' }, { any: ['multiply'], message: '请通过对应对象的乘法方法计算。' }, { any: ['compareTo'], message: '请按数值大小比较两种金额表示。' }],
    hints: ['导入 java.math 中的 BigInteger 与 BigDecimal。', '大库存从字符串创建，multiply 的返回值要保存或直接打印。', '12.50 乘以3得到37.50；compareTo 返回0表示数值相同，小数位数不同不影响判断。'],
    explanation: '两种精确类型分别负责超大整数与十进制金额；乘法接收新结果，compareTo 按数值判断相等。',
    stdin: ''
  }
};
