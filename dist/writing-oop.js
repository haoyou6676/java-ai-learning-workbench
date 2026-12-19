const preparedMain = `public class Main {
    public static void main(String[] args) {

    }
}`;
const preparedNote = "在 Main 的右大括号后面定义新类，在 main 方法里使用它。";
const blankNote = "写一份完整的 Main.java。主类用 public class Main，程序从 main 开始。";

export default {
  "J10-1": {
    title: "用实例方法生成盆栽介绍",
    description: "定义盆栽类，用字段保存名称和每日用水量，用一个实例方法读取这两个字段，返回一句介绍。创建一盆“薄荷”，把每日用水量设为 150 毫升，调用方法并输出介绍。",
    answer: `public class Main {
    public static void main(String[] args) {
        Plant plant = new Plant();
        plant.name = "薄荷";
        plant.water = 150;
        System.out.println(plant.describe());
    }
}
class Plant {
    String name;
    int water;
    String describe() {
        return name + "每日用水：" + water + "毫升";
    }
}`,
    target: "薄荷每日用水：150毫升\n",
    hints: ["先在 Main 外定义描述盆栽的类，给名称和用水量准备字段。", "在盆栽类里写返回 String 的实例方法，从字段拼出介绍。", "入口中创建对象、设置两个字段，再打印调用实例方法得到的文字。"],
    explanation: "类把盆栽的数据和介绍操作放在一起。new 创建具体盆栽，字段赋值保存数据，实例方法读取同一对象的字段生成介绍。",
    requirements: [{ any: ["class"], message: "请用类描述盆栽。" }, { any: ["new"], message: "请创建盆栽对象并使用它。" }, { any: ["return"], message: "请让实例方法根据字段交回介绍。" }],
    stdin: "",
    starter: preparedMain,
    scaffoldNote: preparedNote
  },
  "J10-2": {
    title: "给水杯设置默认容量",
    description: "用水杯类的有参构造方法保存容量（整数）。让无参构造方法调用它，传入默认容量 250。先创建一个默认水杯，再创建一个容量为 450 的水杯，依次读出并显示容量。",
    answer: `public class Main {
    public static void main(String[] args) {
        Cup defaultCup = new Cup();
        Cup largeCup = new Cup(450);
        System.out.println("默认容量：" + defaultCup.capacity);
        System.out.println("指定容量：" + largeCup.capacity);
    }
}
class Cup {
    int capacity;
    Cup() {
        this(250);
    }
    Cup(int capacity) {
        this.capacity = capacity;
    }
}`,
    target: "默认容量：250\n指定容量：450\n",
    hints: ["两个构造方法名字都和水杯类名相同，但参数列表不同。", "有参版本负责保存字段；无参版本只负责提供默认容量。", "Java17 中，转交同类构造方法的 this(...) 必须是无参构造方法的第一条语句。"],
    explanation: "无参构造方法把250交给有参版本，统一由有参版本保存容量。this.capacity 指对象字段，capacity 指传入的参数；显式构造调用必须放在首句。",
    requirements: [{ any: ["new"], message: "请通过两种构造入口创建水杯。" }, { any: ["this"], message: "请使用 this 转交构造方法并区分字段与参数。" }],
    stdin: "",
    starter: preparedMain,
    scaffoldNote: preparedNote
  },
  "J10-3": {
    title: "改对象，还是换引用",
    description: "定义盆栽类，用构造方法设置名称。创建一盆“薄荷”，让原变量和别名变量都指向它。\n写两个接收盆栽的方法。第一个把收到的盆栽改名为“罗勒”；第二个只让自己的参数指向新建的“玫瑰”。依次传入别名变量，再分别输出原变量和别名变量所指的盆栽名称。\n另设一个值为 null 的盆栽引用，判断它为空时输出“尚无盆栽”。",
    answer: `public class Main {
    public static void main(String[] args) {
        Plant original = new Plant("薄荷");
        Plant alias = original;
        Gardener gardener = new Gardener();
        gardener.rename(alias);
        gardener.replace(alias);
        System.out.println("原标签：" + original.name);
        System.out.println("别名标签：" + alias.name);
        Plant missing = null;
        if (missing == null) {
            System.out.println("尚无盆栽");
        }
    }
}
class Plant {
    String name;
    Plant(String name) {
        this.name = name;
    }
}
class Gardener {
    void rename(Plant plant) {
        plant.name = "罗勒";
    }
    void replace(Plant plant) {
        plant = new Plant("玫瑰");
    }
}`,
    target: "原标签：罗勒\n别名标签：罗勒\n尚无盆栽\n",
    hints: ["给别名变量赋值时复制引用，不要再创建一盆薄荷。", "一个方法改对象里的名称，另一个方法只给自己的参数重新赋值。", "传参复制引用值：共享对象的修改会保留，参数改指向新对象不会改掉调用者的变量。读取空引用前先判断。"],
    explanation: "原变量和别名指向同一盆栽，所以改名后都读到罗勒。Java按值传参，替换方法只修改了参数保存的引用副本；null则表示尚未指向任何对象。",
    requirements: [{ any: ["new"], message: "请实际创建盆栽并演示引用传递。" }, { any: ["null"], message: "请判断没有指向对象的引用。" }, { any: ["if"], message: "请在读取空引用前进行判断。" }],
    stdin: "",
    starter: preparedMain,
    scaffoldNote: preparedNote
  },
  "J11-1": {
    title: "只保存有效电量",
    description: "电池类用 private 整数字段保存电量，初始为 0。提供公开的读取和保存方法。保存时，电量在 0 到 100 之间（含两端）就更新并返回 true；超出范围就保留原值并返回 false。\n依次尝试保存 64、-3、104。把三次的返回值分别写在“保存64：”“保存负数：”“保存超限：”后面，每次一行。最后用读取方法取得电量，写在“当前电量：”后面。",
    answer: `public class Main {
    public static void main(String[] args) {
        Battery battery = new Battery();
        System.out.println("保存64：" + battery.setPercent(64));
        System.out.println("保存负数：" + battery.setPercent(-3));
        System.out.println("保存超限：" + battery.setPercent(104));
        System.out.println("当前电量：" + battery.getPercent());
    }
}
class Battery {
    private int percent;
    public boolean setPercent(int percent) {
        if (percent < 0 || percent > 100) return false;
        this.percent = percent;
        return true;
    }
    public int getPercent() {
        return percent;
    }
}`,
    target: "保存64：true\n保存负数：false\n保存超限：false\n当前电量：64\n",
    hints: ["把保存电量的字段声明为private，入口只调用公开方法。", "先判断是否越过任意一边的范围，再决定能否赋值。", "拒绝时应在修改字段前返回false；最后从读取方法确认旧值仍为64。"],
    explanation: "私有字段避免入口绕过检查直接写入。保存方法先拒绝越界值，再更新字段，因此两次失败都不会破坏已经保存的64。",
    requirements: [{ any: ["private"], message: "请用私有字段保存电量。" }, { any: ["boolean"], message: "请让保存方法返回是否成功。" }, { any: ["if"], message: "请先检查电量边界。" }],
    stdin: "",
    starter: preparedMain,
    scaffoldNote: preparedNote
  },
  "J11-2": {
    title: "通过公开方法读取展品名称",
    description: "在同一个 Main.java 里定义一个非 public 的展品类。用 private 字段保存“星图”，提供一个 public 实例方法返回这个字段的值。在 main 里创建展品，只通过该方法读出名称并输出。",
    answer: `public class Main {
    public static void main(String[] args) {
        Exhibit exhibit = new Exhibit();
        System.out.println("展品：" + exhibit.readName());
    }
}
class Exhibit {
    private String name = "星图";
    public String readName() {
        return name;
    }
}`,
    target: "展品：星图\n",
    hints: ["Main.java中只有Main类需要声明为public；展品类可以使用包访问。", "private字段只能由展品类内部直接读取。", "在展品类中写public读取方法，入口用对象点号调用它。"],
    explanation: "同处一个源文件不会解除private限制。展品类内部读取字段，Main经由public方法获得名称，让内部数据与外部访问边界分开。",
    requirements: [{ any: ["private"], message: "请保留名称字段的私有访问范围。" }, { any: ["return"], message: "请让公开方法交回字段中的名称。" }, { any: ["new"], message: "请创建展品并通过对象调用读取方法。" }],
    stdin: "",
    starter: preparedMain,
    scaffoldNote: preparedNote
  },
  "J11-3": {
    title: "统计文具盒，修改其中一支笔",
    description: "笔有颜色。文具盒用 static 字段统计一共创建了几盒，每盒用 final 引用保存自己新建的一支笔。\n创建两个文具盒，笔最初都是蓝色。只把第一盒里原来那支笔的颜色改成黑色。输出盒数和两支笔各自的颜色。",
    answer: `public class Main {
    public static void main(String[] args) {
        PencilCase first = new PencilCase("蓝色");
        PencilCase second = new PencilCase("蓝色");
        first.pen.color = "黑色";
        System.out.println("盒数：" + PencilCase.count);
        System.out.println("第一盒：" + first.pen.color);
        System.out.println("第二盒：" + second.pen.color);
    }
}
class PencilCase {
    static int count;
    final Pen pen;
    PencilCase(String color) {
        count++;
        pen = new Pen(color);
    }
}
class Pen {
    String color;
    Pen(String color) {
        this.color = color;
    }
}`,
    target: "盒数：2\n第一盒：黑色\n第二盒：蓝色\n",
    hints: ["先自己写出public的Main类与public static void main(String[] args)入口。", "在文具盒构造方法中累计共享计数，并为每一盒创建独立的笔。", "final固定的是笔的引用；通过这个引用修改笔的颜色，第二盒的笔仍保持蓝色。"],
    explanation: "static计数属于文具盒类，所以两个构造调用累计为2。每盒组合自己的笔；final不允许换掉引用，却不禁止改变那支笔的颜色。",
    requirements: [{ any: ["static"], message: "请用共享计数记录文具盒数量。" }, { any: ["final"], message: "请用final保存盒中笔的引用。" }, { any: ["new"], message: "请为文具盒创建各自独立的笔。" }],
    stdin: "",
    starter: "",
    scaffoldNote: "从这节起，编辑区不再预填外框。先写 public class Main 和它的 main 方法，再在同一个文件里定义笔和文具盒。"
  },
  "J12-1": {
    title: "观察父类和子类的构造顺序",
    description: "设备类的构造方法保存名称并输出设备准备信息。相机类继承设备，先把名称交给父类，再保存像素数并输出相机准备信息。\n创建名称为“相机”、像素数为 24 的相机。调用子类的介绍方法，按“名称像素：数值”的格式输出第三行。这里的“相机”取自父类保存的名称，换个名字，第三行也要跟着变。",
    answer: `public class Main {
    public static void main(String[] args) {
        Camera camera = new Camera("相机", 24);
        System.out.println(camera.describe());
    }
}
class Device {
    protected String name;
    Device(String name) {
        this.name = name;
        System.out.println("设备准备：" + name);
    }
}
class Camera extends Device {
    private int pixels;
    Camera(String name, int pixels) {
        super(name);
        this.pixels = pixels;
        System.out.println("相机准备：" + pixels);
    }
    String describe() {
        return name + "像素：" + pixels;
    }
}`,
    target: "设备准备：相机\n相机准备：24\n相机像素：24\n",
    hints: ["设备构造方法需要名称，相机继承它后也要提供这份数据。", "在相机构造方法第一条语句显式调用父类的有参构造方法。", "父类构造输出先出现，随后才保存相机自己的像素数并输出；介绍方法读取两层对象数据。"],
    explanation: "extends建立父子关系，super(name)先初始化设备部分。Java17要求显式父类构造调用位于首句，父类准备完毕后才继续执行子类构造方法中的语句。",
    requirements: [{ any: ["extends"], message: "请让相机类继承设备类。" }, { any: ["super"], message: "请把名称交给父类构造方法。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J12-2": {
    title: "用父类变量区分吉他和鼓",
    description: "乐器类有一个返回“演奏”的实例方法。吉他类继承乐器，重写该方法以返回“吉他演奏”，并保存琴弦数 6。鼓类也继承乐器。\n让两个乐器类型的变量分别指向吉他和鼓。通过第一个变量调用演奏方法，输出结果。再分别判断两件乐器是不是吉他：是才读取并输出琴弦数，否则输出“不是吉他”。",
    answer: `public class Main {
    public static void main(String[] args) {
        Instrument first = new Guitar();
        System.out.println(first.play());
        if (first instanceof Guitar guitar) {
            System.out.println("琴弦：" + guitar.strings);
        }
        Instrument second = new Drum();
        if (second instanceof Guitar guitar) {
            System.out.println("琴弦：" + guitar.strings);
        } else {
            System.out.println("不是吉他");
        }
    }
}
class Instrument {
    String play() {
        return "演奏";
    }
}
class Guitar extends Instrument {
    int strings = 6;
    @Override String play() {
        return "吉他演奏";
    }
}
class Drum extends Instrument {
}`,
    target: "吉他演奏\n琴弦：6\n不是吉他\n",
    hints: ["变量声明为父类类型，仍可保存子类对象。", "重写的实例方法由实际对象决定，吉他对象会调用吉他版本。", "使用instanceof确认是吉他后再读取琴弦数；鼓应进入不是吉他的分支。"],
    explanation: "父类引用调用重写的实例方法时执行实际吉他对象的版本。instanceof检查实际类型，只有吉他才进入读取琴弦数的分支，鼓不会被误转为吉他。",
    requirements: [{ any: ["extends"], message: "请通过继承建立乐器与子类关系。" }, { any: ["instanceof"], message: "请先确认实际类型，再访问吉他特有数据。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J12-3": {
    title: "按楼层和柜号比较储物柜",
    description: "定义不可变的储物柜编号类，保存楼层、柜号和展示顺序。equals 和 hashCode 只看楼层和柜号。toString 返回“储物柜：楼层-柜号”。\n按上述字段顺序，分别创建 A(3, 18, 1)、B(3, 18, 9)、C(3, 19, 1) 三个对象。\n先判断 A 和 B 是不是同一对象、编号是否相等、哈希码是否相同。再用 equals 比较 A 和 C、A 和 null。按下方格式输出，最后打印 A。",
    answer: `public class Main {
    public static void main(String[] args) {
        LockerKey first = new LockerKey(3, 18, 1);
        LockerKey second = new LockerKey(3, 18, 9);
        LockerKey third = new LockerKey(3, 19, 1);
        System.out.println("同一对象：" + (first == second));
        System.out.println("编号相等：" + first.equals(second));
        System.out.println("哈希相同：" + (first.hashCode() == second.hashCode()));
        System.out.println("不同柜号相等：" + first.equals(third));
        System.out.println("与空相等：" + first.equals(null));
        System.out.println(first);
    }
}
final class LockerKey {
    private final int floor;
    private final int number;
    private final int displayOrder;
    LockerKey(int floor, int number, int displayOrder) {
        this.floor = floor;
        this.number = number;
        this.displayOrder = displayOrder;
    }
    @Override public boolean equals(Object other) {
        if (this == other) return true;
        if (!(other instanceof LockerKey key)) return false;
        return floor == key.floor && number == key.number;
    }
    @Override public int hashCode() {
        return 31 * floor + number;
    }
    @Override public String toString() {
        return "储物柜：" + floor + "-" + number;
    }
}`,
    target: "同一对象：false\n编号相等：true\n哈希相同：true\n不同柜号相等：false\n与空相等：false\n储物柜：3-18\n",
    hints: ["用private final保存字段，并让类不可继承，构造之后不再提供修改方法。", "equals先处理自身与类型检查，再比较楼层和柜号，忽略展示顺序。", "hashCode也只能依赖参与equals的身份字段；toString把编号转成可读文字。"],
    explanation: "不同对象可拥有相同编号；展示顺序变化不改变身份。equals使用楼层与柜号，hashCode也使用这两项，因此相等对象必有相同哈希码；类型检查同时让null比较安全返回false。",
    requirements: [{ any: ["equals"], message: "请重写equals比较编号内容。" }, { any: ["hashCode"], message: "请配套实现遵守相等契约的hashCode。" }, { any: ["toString"], message: "请通过toString提供编号文字。" }, { any: ["final"], message: "请使编号对象创建后保持不变。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J13-1": {
    title: "用抽象类固定清单的展示顺序",
    description: "抽象清单类在构造时保存标题。写一个不能被重写的展示方法，按顺序输出标题、调用抽象的正文方法、输出“结束”。\n野餐清单继承它，在构造时保存人数，正文方法负责输出人数。用父类类型的变量保存一份标题为“野餐”、人数为 4 的野餐清单。只调用一次展示方法，得到下方三行。",
    answer: `abstract class Checklist {
    private final String title;
    Checklist(String title) {
        this.title = title;
    }
    final void show() {
        System.out.println("清单：" + title);
        writeBody();
        System.out.println("结束");
    }
    abstract void writeBody();
}
class PicnicList extends Checklist {
    private final int people;
    PicnicList(String title, int people) {
        super(title);
        this.people = people;
    }
    @Override void writeBody() {
        System.out.println("人数：" + people);
    }
}
public class Main {
    public static void main(String[] args) {
        Checklist checklist = new PicnicList("野餐", 4);
        checklist.show();
    }
}`,
    target: "清单：野餐\n人数：4\n结束\n",
    hints: ["抽象类保存共同数据，并声明由子类实现的正文方法。", "展示方法用final固定，依次打印标题、调用正文、打印结束。", "子类实现的正文方法必须与抽象声明同名同参数，再从自己保存的人数字段生成输出。"],
    explanation: "抽象类统一展示顺序，final阻止子类改写整套流程。展示时调用的抽象正文由野餐清单实现，读取子类保存的4人数据。",
    requirements: [{ any: ["abstract"], message: "请用抽象类与抽象正文方法规定展示流程。" }, { any: ["extends"], message: "请由子类补全清单正文。" }, { any: ["final"], message: "请让展示步骤不能被子类重写。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J13-2": {
    title: "把取件提醒交给通知接口",
    description: "通知接口有两个方法：一个约定怎样发送文字；另一个是默认的提醒方法，给姓名加上“取件提醒：”前缀，再调用发送方法。\n让控制台通知类实现这个接口，公开实现发送方法并打印收到的文字。提醒器类在构造时保存一个通知接口类型的对象，运行时提醒“小岚”。在 main 中把控制台通知传给提醒器，运行一次。",
    answer: `interface Notifier {
    void send(String text);
    default void remind(String name) {
        send("取件提醒：" + name);
    }
}
class ConsoleNotifier implements Notifier {
    @Override public void send(String text) {
        System.out.println(text);
    }
}
class PickupReminder {
    private final Notifier notifier;
    PickupReminder(Notifier notifier) {
        this.notifier = notifier;
    }
    void run() {
        notifier.remind("小岚");
    }
}
public class Main {
    public static void main(String[] args) {
        PickupReminder reminder = new PickupReminder(new ConsoleNotifier());
        reminder.run();
    }
}`,
    target: "取件提醒：小岚\n",
    hints: ["接口声明发送操作，默认方法只负责拼接提醒文字并转交发送。", "实现接口中的方法时，访问范围必须保持public。", "提醒器字段声明为接口类型，通过构造方法接收控制台实现，再调用接口的默认提醒方法。"],
    explanation: "接口约定发送能力，默认方法复用提醒前缀。控制台实现负责打印，提醒器组合接口对象完成业务，不需要继承控制台实现。",
    requirements: [{ any: ["interface"], message: "请用接口约定通知能力。" }, { any: ["implements"], message: "请实现发送操作。" }, { any: ["default"], message: "请用接口默认方法生成取件提醒。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J13-3": {
    title: "合并两个接口的默认实现",
    description: "两个接口各自提供同名、同参数的默认方法，一个返回“网页”，另一个返回“柜台”。让服务类同时实现这两个接口，并重写重名的方法。\n在重写的方法里分别调用两个默认实现，先柜台、后网页，用这两个返回值拼成“服务：柜台/网页”。在 main 中创建服务对象并打印调用结果。",
    answer: `interface WebChannel {
    default String channel() {
        return "网页";
    }
}
interface CounterChannel {
    default String channel() {
        return "柜台";
    }
}
class MixedService implements WebChannel, CounterChannel {
    @Override public String channel() {
        return "服务：" + CounterChannel.super.channel() + "/" + WebChannel.super.channel();
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new MixedService().channel());
    }
}`,
    target: "服务：柜台/网页\n",
    hints: ["两个接口都给出同名默认方法时，实现类需要主动重写它。", "实现类的新方法应公开，并返回两个接口原有文字组合后的结果。", "用接口名.super.方法名()明确选择来源，先调用柜台接口，再调用网页接口。"],
    explanation: "两个同名默认实现没有自动胜出的一方。实现类重写冲突方法，通过接口名.super分别读取两份默认结果，从而明确生成柜台在前的组合。",
    requirements: [{ any: ["default"], message: "请为两个接口提供默认渠道方法。" }, { any: ["implements"], message: "请在同一个类中实现两个接口。" }, { any: ["super"], message: "请明确调用两个接口各自的默认实现。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J14-1": {
    title: "用枚举记录两种快递柜",
    description: "快递柜枚举只有两项：小柜最多放 3 件，大柜最多放 7 件。用构造方法保存各自的中文名称和上限，再提供读取这两个值的方法。\n对枚举值使用 switch，为小柜选“放小件”，为大柜选“放大件”。按声明顺序遍历全部枚举项，输出名称、上限和操作。",
    answer: `enum LockerSize {
    SMALL("小柜", 3), LARGE("大柜", 7);
    private final String label;
    private final int limit;
    LockerSize(String label, int limit) {
        this.label = label;
        this.limit = limit;
    }
    String label() {
        return label;
    }
    int limit() {
        return limit;
    }
}
public class Main {
    static String action(LockerSize size) {
        return switch (size) {
            case SMALL -> "放小件";
            case LARGE -> "放大件";
        };
    }
    public static void main(String[] args) {
        for (LockerSize size : LockerSize.values()) {
            System.out.println(size.label() + "：" + size.limit() + "件，" + action(size));
        }
    }
}`,
    target: "小柜：3件，放小件\n大柜：7件，放大件\n",
    hints: ["枚举常量可以在声明时分别给构造方法传入中文名称和上限。", "构造方法要把参数保存到对应字段，读取方法再返回字段值。", "遍历values()得到每一个枚举项，再用switch按该项选择操作文字。"],
    explanation: "每个枚举项保存自己的名称与上限，this区分字段和参数。values按声明顺序提供两项，switch根据有限规格选择对应操作。",
    requirements: [{ any: ["enum"], message: "请用枚举定义有限的柜子规格。" }, { any: ["switch"], message: "请根据枚举项选择操作。" }, { any: ["this"], message: "请在枚举构造方法中保存每项的数据。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J14-2": {
    title: "用三种内部类生成画册说明",
    description: "在 Main 中用私有实例字段保存姓名“小竹”。成员内部类读取这个姓名，生成“小竹的画册”。在 Main 的一个实例方法里，把局部变量上限设为 3，保持不变。让局部类读取它，生成“页数上限：3”。\n在同一方法里创建匿名 Runnable。在 run 中读取姓名时，要写明这个字段属于外层的 Main 对象。先打印“经办：小竹”，再打印局部类生成的文字。\n从 main 创建 Main 对象并调用这个实例方法。方法里先打印成员内部类的文字，再直接调用匿名对象的 run，无需启动线程。",
    answer: `public class Main {
    private String name = "小竹";
    class AlbumLabel {
        String text() {
            return name + "的画册";
        }
    }
    void show() {
        int limit = 3;
        class LimitLabel {
            String text() {
                return "页数上限：" + limit;
            }
        }
        Runnable task = new Runnable() {
            @Override public void run() {
                System.out.println("经办：" + Main.this.name);
                System.out.println(new LimitLabel().text());
            }
        };
        System.out.println(new AlbumLabel().text());
        task.run();
    }
    public static void main(String[] args) {
        new Main().show();
    }
}`,
    target: "小竹的画册\n经办：小竹\n页数上限：3\n",
    hints: ["成员内部类可读取外部Main对象的姓名；要先有Main对象才能调用实例展示方法。", "局部类使用的limit在赋值后不要再改，这样它就是有效final的局部变量。", "匿名对象中的this指匿名对象自身；Main.this才明确指向外面的Main。最后直接调用run执行打印。"],
    explanation: "成员内部类关联外部对象，局部类可使用不再改变的局部上限。匿名类中的Main.this明确选中外部Main；直接调用run只是正常方法调用，不创建线程。",
    requirements: [{ any: ["Runnable"], message: "请使用匿名Runnable执行经办信息输出。" }, { any: ["this"], message: "请在匿名对象中明确读取外部Main对象。" }, { any: ["class"], message: "请分别定义成员内部类与局部类。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J14-3": {
    title: "让库存快照保留原来的数量",
    description: "定义 sealed 结果接口，提供文字描述方法。只允许两种直接实现：表示库存快照的 record，以及表示拒绝的 final 普通类。\n快照保存书架名和 int 数组。构造时复制数组，取出时也返回副本。重写 equals 和 hashCode，都要用书架名和数组内容。可以在本地另建一份同名、同内容的快照，检查两者是否相等、散列值是否相同。\n用“东架”和 {5, 9} 创建快照。把原数组首项改为 0，再把取出的一份副本首项改为 1。通过结果接口只打印两行：第一行是“书架名：首项数量”，首项应仍为 5；第二行是拒绝说明“拒绝：清点中”。",
    answer: `sealed interface InventoryResult permits StockSnapshot, Rejected {
    String describe();
}
record StockSnapshot(String name, int[] counts) implements InventoryResult {
    StockSnapshot {
        counts = counts.clone();
    }
    public int[] counts() {
        return counts.clone();
    }
    @Override public boolean equals(Object other) {
        return other instanceof StockSnapshot s
            && java.util.Objects.equals(name, s.name) && java.util.Arrays.equals(counts, s.counts);
    }
    @Override public int hashCode() {
        return 31 * java.util.Objects.hashCode(name) + java.util.Arrays.hashCode(counts);
    }
    @Override public String describe() {
        return name + "：" + counts[0];
    }
}
final class Rejected implements InventoryResult {
    private final String reason;
    Rejected(String reason) {
        this.reason = reason;
    }
    @Override public String describe() {
        return "拒绝：" + reason;
    }
}
public class Main {
    public static void main(String[] args) {
        int[] source = {5, 9};
        StockSnapshot snapshot = new StockSnapshot("东架", source);
        source[0] = 0;
        int[] received = snapshot.counts();
        received[0] = 1;
        InventoryResult result = snapshot;
        System.out.println(result.describe());
        InventoryResult rejected = new Rejected("清点中");
        System.out.println(rejected.describe());
    }
}`,
    target: "东架：5\n拒绝：清点中\n",
    hints: ["sealed接口的permits列出直接实现类型；record隐式为final，普通拒绝类需要明确声明final。", "record只固定组件引用，不会自动保护数组内容，所以构造时就要复制数组。", "重写数组组件访问器再次返回副本；这样修改源数组或收到的数组都不能改动内部快照。"],
    explanation: "构造复制阻断源数组的外部修改，访问器复制阻断读出数组的外部修改，快照第一项始终为5。用 Arrays.equals 和 Arrays.hashCode 配对处理数组内容，另一部分用书架名。sealed限定直接实现者；record已是final，拒绝普通类显式final完成继承规则。",
    requirements: [{ any: ["sealed"], message: "请限定结果接口的直接实现种类。" }, { any: ["record"], message: "请用record保存库存快照。" }, { any: ["clone", "copyOf", "arraycopy"], message: "请在接收和返回数组时分别进行防御复制。" }, { any: ["final"], message: "请把普通拒绝类声明为不可再继承。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J15-1": {
    title: "区分输入格式错误和数量错误",
    description: "写一个方法，把输入文字解析为整数。负数要抛出参数异常，合法数量则输出“数量：”和数字。\n先捕获更具体的数字格式异常，提示“请填写整数”；再捕获参数异常，提示“数量不能为负”。每次都在 finally 中打印“本次结束”。依次用“三”“-2”“6”调用这个方法。",
    answer: `public class Main {
    static void readCount(String text) {
        try {
            int count = Integer.parseInt(text);
            if (count < 0) {
                throw new IllegalArgumentException("数量不能为负");
            }
            System.out.println("数量：" + count);
        } catch (NumberFormatException ex) {
            System.out.println("请填写整数");
        } catch (IllegalArgumentException ex) {
            System.out.println(ex.getMessage());
        } finally {
            System.out.println("本次结束");
        }
    }
    public static void main(String[] args) {
        readCount("三");
        readCount("-2");
        readCount("6");
    }
}`,
    target: "请填写整数\n本次结束\n数量不能为负\n本次结束\n数量：6\n本次结束\n",
    hints: ["把解析、负数检查与成功输出放在同一个try中，失败时不要继续输出成功数量。", "NumberFormatException是IllegalArgumentException的子类，具体捕获必须放在前面。", "把每次都要执行的本次结束输出放入finally，而不是只放在成功分支或catch内。"],
    explanation: "非整数在解析阶段失败，负整数在范围检查阶段失败，6才走到成功输出。具体异常先捕获，finally在这三次调用中都会执行一次。",
    requirements: [{ any: ["try"], message: "请在try中执行解析与数量校验。" }, { any: ["catch"], message: "请分别捕获数字格式错误和参数错误。" }, { any: ["finally"], message: "请在finally中输出每次结束提示。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J15-2": {
    title: "用两种异常说明报名失败的原因",
    description: "为参数错误自定义一个非检查异常，为名额不足自定义一个检查异常。报名方法先检查人数是否大于 0、余位是否非负，再判断人数是否超过余位。用 throws 声明可能抛出的检查异常。\n余位为 3，依次尝试报名 0 人、5 人、2 人。调用处分别捕获两种异常，按下方格式说明原因。只有报名成功才显示成功人数。",
    answer: `class InvalidEnrollmentException extends RuntimeException {
    InvalidEnrollmentException(String message) {
        super(message);
    }
}
class NoSeatsException extends Exception {
    NoSeatsException(String message) {
        super(message);
    }
}
public class Main {
    static void enroll(int count, int remaining) throws NoSeatsException {
        if (count <= 0) {
            throw new InvalidEnrollmentException("人数必须大于0");
        }
        if (remaining < 0) {
            throw new InvalidEnrollmentException("余位不能为负");
        }
        if (count > remaining) {
            throw new NoSeatsException("仅剩" + remaining + "个名额");
        }
        System.out.println("报名成功：" + count + "人");
    }
    public static void main(String[] args) {
        for (int count : new int[] {0, 5, 2}) {
            try {
                enroll(count, 3);
            } catch (InvalidEnrollmentException ex) {
                System.out.println("参数错误：" + ex.getMessage());
            } catch (NoSeatsException ex) {
                System.out.println("报名失败：" + ex.getMessage());
            }
        }
    }
}`,
    target: "参数错误：人数必须大于0\n报名失败：仅剩3个名额\n报名成功：2人\n",
    hints: ["继承RuntimeException表示非检查异常，直接继承Exception的名额异常需要被捕获或声明。", "先验证人数和余位的合法范围，再判断是否超过余位；失败时用throw当场发出对应异常。", "报名方法用throws声明检查异常，调用处用不同catch读取各自消息；成功输出必须放在全部检查之后。"],
    explanation: "0人先触发参数异常，5人超过3个余位而触发检查异常，2人才报名成功。throw执行时发出异常，throws只声明可能交出的检查异常，两种失败均阻止成功输出。",
    requirements: [{ any: ["throw"], message: "请在校验不通过时实际发出异常。" }, { any: ["throws"], message: "请声明报名方法可能交出的检查异常。" }, { any: ["extends"], message: "请自定义检查异常与非检查异常。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  },
  "J15-3": {
    title: "同时查看处理异常和关闭异常",
    description: "用实现 AutoCloseable 的类模拟资源，不操作真实文件。构造时保存名称并打印准备信息。close 先打印关闭信息，再抛出消息为“关闭失败：”加名称的异常。\n在同一个 try-with-resources 中依次创建“装箱”和“贴签”。打印“处理包裹”，再抛出消息为“地址缺失”的异常，交给 Java 自动关闭两个资源。\n在 catch 里先输出主要异常的消息，再遍历 suppressed 异常，逐条打印各自的消息。对照下方结果，观察关闭顺序。",
    answer: `class PackingResource implements AutoCloseable {
    private final String name;
    PackingResource(String name) {
        this.name = name;
        System.out.println("准备：" + name);
    }
    @Override public void close() {
        System.out.println("关闭：" + name);
        throw new IllegalStateException("关闭失败：" + name);
    }
}
public class Main {
    public static void main(String[] args) {
        try (PackingResource first = new PackingResource("装箱");
             PackingResource second = new PackingResource("贴签")) {
            System.out.println("处理包裹");
            throw new IllegalArgumentException("地址缺失");
        } catch (Exception ex) {
            System.out.println("主要：" + ex.getMessage());
            for (Throwable closed : ex.getSuppressed()) {
                System.out.println("附带：" + closed.getMessage());
            }
        }
    }
}`,
    target: "准备：装箱\n准备：贴签\n处理包裹\n关闭：贴签\n关闭：装箱\n主要：地址缺失\n附带：关闭失败：贴签\n附带：关闭失败：装箱\n",
    hints: ["模拟资源实现AutoCloseable，并提供public close；把两个创建语句放入同一try的小括号。", "先准备装箱再准备贴签，自动关闭的顺序相反；贴签关闭失败后仍会尝试关闭装箱。", "catch收到的主要异常仍是地址缺失；遍历getSuppressed()时读取循环中每个关闭异常自己的getMessage()。"],
    explanation: "两个资源按贴签、装箱的顺序自动关闭。业务已先失败，因此地址缺失保持为主要异常；两次关闭失败按发生顺序附在它的suppressed列表中，循环分别读取各自消息。",
    requirements: [{ any: ["AutoCloseable"], message: "请定义可由Java自动关闭的模拟资源。" }, { any: ["try"], message: "请使用try-with-resources自动关闭两个资源。" }, { any: ["getSuppressed"], message: "请读取主要异常携带的关闭失败。" }],
    stdin: "",
    starter: "",
    scaffoldNote: blankNote
  }
};
