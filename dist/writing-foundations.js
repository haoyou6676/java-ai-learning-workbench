const entry = `public class Main {
    public static void main(String[] args) {
    }
}`;
const scannerEntry = 'import java.util.Scanner;\n\n' + entry;
const entryNote = '外框已写好，补全 main 里的语句。';
const methodNote = '把新方法写在 Main 类里、main 方法外，再从 main 调用它。';

export default {
  'J03-1': {
    title: '记录访问量和等级',
    description: '访问量是 4200000000，等级是字符 C。为它们各选一种基本类型，保存后依次输出，一项一行。',
    answer: `public class Main {
    public static void main(String[] args) {
        long visits = 4200000000L;
        char grade = 'C';
        System.out.println(visits);
        System.out.println(grade);
    }
}`,
    target: '4200000000\nC\n',
    hints: ['先区分较大的整数和单个字符。', '访问量已超出 int 的范围；字符需要用单引号包住。', '大整数使用 long，并为这个整数字面量加 L；分别输出两个变量。'],
    explanation: '4200000000 超过 int 上限，需要 long 和 L 后缀。C 是单个字符，用 char 保存；两次 println 各产生一行。',
    requirements: [{ any: ['long'], message: '请用 long 保存这次访问量。' }, { any: ['char'], message: '请用 char 保存等级字符。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J03-2': {
    title: '合并两个仓库的计数',
    description: '甲仓有 1500000000 件，乙仓有 1600000000 件。两个数各自都能用 int 保存，但总数超出了 int 的范围。请用 long 计算并输出正确的总数。',
    answer: `public class Main {
    public static void main(String[] args) {
        long total = 1500000000L + 1600000000;
        System.out.println(total);
    }
}`,
    target: '3100000000\n',
    hints: ['先估计两个数相加后是否仍在 int 的范围内。', '只把接收结果的变量声明为 long，不能修复已经发生的 int 溢出。', '让至少一个加法操作数从一开始就是 long，再保存并输出总数。'],
    explanation: '一个操作数为 long 时，加法会先按 long 进行，结果是 3100000000。若两个操作数都是 int，溢出后再扩大结果的类型已经来不及。',
    requirements: [{ any: ['long'], message: '请使用 long 完成不会溢出的加法。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J03-3': {
    title: '比较小数除法和整数转换',
    description: '把 13 平均分成 4 份，输出保留小数的每份数量。另起一行，输出把 -12.8 显式转换成 int 的结果。',
    answer: `public class Main {
    public static void main(String[] args) {
        int total = 13;
        int count = 4;
        double average = (double) total / count;
        double original = -12.8;
        int truncated = (int) original;
        System.out.println(average);
        System.out.println(truncated);
    }
}`,
    target: '3.25\n-12\n',
    hints: ['两个整数直接相除会丢失小数；转换负小数也不会四舍五入。', '应在除法发生前，让其中一个操作数成为 double。', '先进行浮点除法；另一次转换用 int 去掉 -12.8 的小数部分，结果向零靠近。'],
    explanation: '13 除以 4 前先转为 double，才能得到 3.25。小数强制转 int 会向零截断，因此 -12.8 得到 -12。',
    requirements: [{ any: ['double'], message: '请使用 double 保留除法结果的小数。' }, { any: ['int'], message: '请完成显式转成 int 的处理。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J04-1': {
    title: '读出单价和购买数量',
    description: '给 Scanner 传入固定文字 "12 4"，而不是键盘输入。先读单价，再读数量，把读到的两个整数相乘，只输出总价。',
    answer: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner("12 4");
        int price = input.nextInt();
        int quantity = input.nextInt();
        System.out.println(price * quantity);
        input.close();
    }
}`,
    target: '48\n',
    hints: ['输入源是题目给出的固定字符串，里面有两个整数。', '连续读取两次，每次读取都会推进位置。', '用 nextInt 依次取得单价和数量，再输出相乘的结果。'],
    explanation: 'Scanner 从固定文本中顺序读出 12 和 4。nextInt 得到的值可直接做整数乘法，结果为 48，不需要运行时输入。',
    requirements: [{ any: ['Scanner'], message: '请使用 Scanner 读取题目给出的固定文本。' }, { any: ['nextInt'], message: '请用 nextInt 读出整数后再计算。' }],
    stdin: '',
    starter: scannerEntry,
    scaffoldNote: '已导入 Scanner。在 main 里从给出的文字读取。'
  },
  'J04-2': {
    title: '保留社团名并转换人数',
    description: '给 Scanner 传入 "Code Club\\n 24 \\n"，其中 \\n 表示换行。按行读取，先输出完整社团名。去掉第二行首尾的空白，转成整数，再输出增加 1 人后的人数。',
    answer: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner("Code Club\\n 24 \\n");
        String name = input.nextLine();
        String countText = input.nextLine();
        int count = Integer.parseInt(countText.strip());
        System.out.println(name);
        System.out.println(count + 1);
        input.close();
    }
}`,
    target: 'Code Club\n25\n',
    hints: ['社团名中间的空格也属于名字，不能只取第一个单词。', '两行都用 nextLine 读取；第二行目前仍是文字。', '先用 strip 去掉第二行两端的空白，再用 Integer.parseInt 转成整数后加一。'],
    explanation: 'nextLine 保留 Code Club 中间的空格。人数文字去除首尾空白后可转换为整数 24，再参与加法得到 25。',
    requirements: [{ any: ['nextLine'], message: '请按整行读取，保留社团名中的空格。' }, { any: ['parseInt'], message: '请把第二行文字转成整数后再加一。' }],
    stdin: '',
    starter: scannerEntry,
    scaffoldNote: '已导入 Scanner。在 main 里处理给出的两行文字。'
  },
  'J04-3': {
    title: '用整行策略读取新成员',
    description: '固定输入文本为 " 21 \\nLin Yu\\n"，其中 \\n 表示换行。用 Scanner 统一整行读取年龄和姓名，把年龄去掉首尾空白并转成整数，输出“年龄:姓名”，保留姓名中的空格。',
    answer: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(" 21 \\nLin Yu\\n");
        int age = Integer.parseInt(input.nextLine().strip());
        String name = input.nextLine();
        System.out.println(age + ":" + name);
        input.close();
    }
}`,
    target: '21:Lin Yu\n',
    hints: ['本题两行都按完整一行读取，避免混用读取边界。', '第一行是年龄文字，转成整数之前要先处理两端空白。', '第一次 nextLine 读年龄并越过行尾，第二次才能读到完整姓名；最后用冒号连接。'],
    explanation: '统一使用 nextLine 时，读取年龄已经越过该行换行符，因此下一次读取直接取得姓名。年龄转换后不带首尾空白，姓名中间的空格仍保留。',
    requirements: [{ any: ['nextLine'], message: '请统一使用 nextLine 整行读取两项数据。' }, { any: ['parseInt'], message: '请把年龄文字转成整数。' }],
    stdin: '',
    starter: scannerEntry,
    scaffoldNote: '系统已准备 Scanner 导入和程序入口，你来写整行读取与转换。'
  },
  'J05-1': {
    title: '判断座位是否足够',
    description: '影院还剩 4 个座位，来了 4 位观众。用 if 和 else 判断：只要座位够坐就输出“可以入场”，否则输出“座位不足”。座位刚好够也算够。',
    answer: `public class Main {
    public static void main(String[] args) {
        int seats = 4;
        int people = 4;
        if (seats >= people) {
            System.out.println("可以入场");
        } else {
            System.out.println("座位不足");
        }
    }
}`,
    target: '可以入场\n',
    hints: ['先把剩余座位和人数分别保存为整数。', '座位恰好等于人数，也属于足够。', '条件要包含相等这一边界；用 if 和 else 只输出符合条件的一句话。'],
    explanation: '4 个座位正好容纳 4 人，所以“不少于”需要包含等于。if 条件为真，只执行“可以入场”分支。',
    requirements: [{ any: ['if'], message: '请用 if 判断座位是否足够。' }, { any: ['else'], message: '请补全座位不足时的 else 分支。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J05-2': {
    title: '检查区间并安全做除法',
    description: '电量是 80。先判断它是否在 20 到 80 之间（含两端），输出判断结果。\n再把人数设为 0。只有人数不为 0 且 100 除以人数大于 25 时，才输出 true，否则输出 false。两次判断都用短路与 &&。',
    answer: `public class Main {
    public static void main(String[] args) {
        int battery = 80;
        boolean suitable = battery >= 20 && battery <= 80;
        int count = 0;
        boolean enough = count != 0 && 100 / count > 25;
        System.out.println(suitable);
        System.out.println(enough);
    }
}`,
    target: 'true\nfalse\n',
    hints: ['在区间内表示下限和上限两个条件必须同时成立。', '人数为零时不能做除法，要先检查人数。', '&& 会在左边为 false 时跳过右边；把非零判断放在除法之前。'],
    explanation: '80 位于包含端点的区间内，第一个结果为 true。人数为 0 时，&& 左边为 false，右边的除法被跳过，安全得到 false。',
    requirements: [{ any: ['&&'], message: '请用短路与 && 连接条件，并先判断人数非零。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J05-3': {
    title: '按饮品编号计算费用',
    description: '用 switch 表达式计算饮品费用。编号 1 收 4 元，编号 2 买 3 杯、每杯 6 元，其他编号收 0 元。选编号 2，在这个分支的代码块里算出总价，让它成为 switch 表达式的值。最后输出费用。',
    answer: `public class Main {
    public static void main(String[] args) {
        int code = 2;
        int total = switch (code) {
            case 1 -> 4;
            case 2 -> {
                int cost = 3 * 6;
                yield cost;
            }
            default -> 0;
        };
        System.out.println(total);
    }
}`,
    target: '18\n',
    hints: ['switch 表达式会按编号选择一个值，保存后再输出。', '编号 2 的分支需要大括号，块内先算出总价。', '块中用 yield 交回计算结果；default 负责其余编号，整个赋值末尾还要分号。'],
    explanation: '编号 2 选择计算块，3 乘 6 得到 18。yield 把这个值交给 switch 表达式，default 则保证其他编号也有结果。',
    requirements: [{ any: ['switch'], message: '请使用 switch 表达式选择费用。' }, { any: ['yield'], message: '请在编号 2 的块中用 yield 交回费用。' }, { any: ['default'], message: '请处理没有列出的其他编号。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J06-1': {
    title: '把 2 到 6 依次加起来',
    description: '从 2 开始，每轮累加当前的数，再将它加 1。用 while 循环一直加到 6（包括 6），循环结束后只输出总和。',
    answer: `public class Main {
    public static void main(String[] args) {
        int number = 2;
        int sum = 0;
        while (number <= 6) {
            sum += number;
            number++;
        }
        System.out.println(sum);
    }
}`,
    target: '20\n',
    hints: ['需要一个当前数和一个从 0 开始的总和。', '循环从 2 开始，继续条件必须让 6 也进入循环。', '每轮先把当前数加入总和，再让当前数增加 1；输出放在循环外。'],
    explanation: 'while 依次加入 2、3、4、5、6，得到 20。更新当前数保证循环最终在 7 时停止，包含末尾的 6 则需要允许相等。',
    requirements: [{ any: ['while'], message: '请使用 while 循环累加，而不是直接输出算好的总和。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J06-2': {
    title: '跳过编号并及时停止',
    description: '用 for 循环依次检查 2 到 9 的整数：遇到 4 跳过本轮，遇到 7 立即结束整个循环，其余数字各输出一行。',
    answer: `public class Main {
    public static void main(String[] args) {
        for (int number = 2; number <= 9; number++) {
            if (number == 4) {
                continue;
            }
            if (number == 7) {
                break;
            }
            System.out.println(number);
        }
    }
}`,
    target: '2\n3\n5\n6\n',
    hints: ['先确定循环的起点、终点和每轮加一。', '跳过一次与结束整个循环是两种不同操作，都要在输出前判断。', '4 对应 continue，7 对应 break；其余情况下才输出当前编号。'],
    explanation: 'continue 只跳过编号 4 的输出，for 仍会更新编号。break 在编号 7 时终止循环，因此 7、8、9 都不会输出。',
    requirements: [{ any: ['for'], message: '请使用 for 循环检查编号。' }, { any: ['continue'], message: '请用 continue 跳过编号 4。' }, { any: ['break'], message: '请用 break 在编号 7 时结束循环。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J06-3': {
    title: '生成三行两列的位置编号',
    description: '用两层循环给 3 行 2 列的位置编号。先输出第 1 行的 2 个位置，再输出第 2、3 行。每行的列号都从 1 开始。用“行号-列号”表示一个位置，每个位置单独占一行。',
    answer: `public class Main {
    public static void main(String[] args) {
        for (int row = 1; row <= 3; row++) {
            for (int col = 1; col <= 2; col++) {
                System.out.println(row + "-" + col);
            }
        }
    }
}`,
    target: '1-1\n1-2\n2-1\n2-2\n3-1\n3-2\n',
    hints: ['外层负责行，内层负责当前行中的列。', '每次进入新的一行，列号都要重新从 1 开始。', '两个条件都要包含最后一个编号，在内层用带换行的输出连接行号、短横线和列号。'],
    explanation: '外层执行 3 次，每次内层执行 2 次，共输出 6 个位置。内层的初始化在每一行都会重新执行，因此每行都有第 1 列和第 2 列。',
    requirements: [{ any: ['for', 'while'], message: '请用嵌套循环生成行列编号。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J07-1': {
    title: '写一个计算周长的方法',
    description: '写一个静态方法，接收长和宽两个整数，返回长方形的周长。在 main 里传入长 6、宽 3，输出方法返回的结果。',
    answer: `public class Main {
    static int perimeter(int length, int width) {
        return (length + width) * 2;
    }

    public static void main(String[] args) {
        int result = perimeter(6, 3);
        System.out.println(result);
    }
}`,
    target: '18\n',
    hints: ['方法放在 Main 类中、main 方法外，参数分别接收长和宽。', '周长是长与宽之和的两倍，方法要交回整数结果。', '用 return 交回周长；main 传入 6 和 3，接住或直接输出调用结果。'],
    explanation: '参数按位置接收 6 和 3，方法计算 (6 + 3) × 2 并返回 18。main 负责调用和输出，方法中的局部变量不能直接在 main 中使用。',
    requirements: [{ any: ['return'], message: '请编写返回周长的方法，并在 main 中调用它。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: methodNote
  },
  'J07-2': {
    title: '比较保存与不保存返回值',
    description: '写一个静态方法，接收整数，把它加 2 后返回。在 main 中把计数设为 8。第一次调用时不保存返回值，输出计数；第二次调用时把返回值存回计数，再输出一次。',
    answer: `public class Main {
    static int advance(int value) {
        value += 2;
        return value;
    }

    public static void main(String[] args) {
        int count = 8;
        advance(count);
        System.out.println(count);
        count = advance(count);
        System.out.println(count);
    }
}`,
    target: '8\n10\n',
    hints: ['方法接收到的是整数值的副本，修改参数不会直接修改 main 的变量。', '第一次调用只计算却没有保存，原计数仍然保留。', '第二次把方法返回值赋回原计数变量，才会将 8 更新为 10。'],
    explanation: '第一次调用修改的是参数副本，返回的 10 被丢弃，所以先输出 8。第二次将返回值存回 count，才输出 10。',
    requirements: [{ any: ['return'], message: '请由方法返回新整数，并在第二次调用时保存返回值。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: methodNote
  },
  'J07-3': {
    title: '写一个可变参数合计方法',
    description: '编写静态方法，接收任意个整数，用循环相加并返回总和。main 先用 4、6、8 三个参数调用，再用零个参数调用；按此顺序输出两次返回值，每项一行。',
    answer: `public class Main {
    static int total(int... values) {
        int sum = 0;
        for (int value : values) {
            sum += value;
        }
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(total(4, 6, 8));
        System.out.println(total());
    }
}`,
    target: '18\n0\n',
    hints: ['可变参数允许同一个方法接收不同数量的整数，包括零个。', '总和应从 0 开始，再逐个加入收到的数。', '参数可写成 int... 后跟自定名称；遍历它们并返回总和，零参数时循环不执行。'],
    explanation: '可变参数在方法内作为一组整数遍历。4、6、8 相加得到 18；没有参数时不执行累加，总和保持 0。',
    requirements: [{ any: ['return'], message: '请让可变参数方法返回计算的总和。' }, { any: ['for', 'while'], message: '请在方法中用循环累加传入的整数。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: methodNote
  },
  'J08-1': {
    title: '通过另一个名字修改数组',
    description: '创建能放 4 个整数的新数组，再让另一个变量引用同一数组。通过第二个变量把最后一项改为 9，随后输出原数组的长度和最后一项，每项一行。',
    answer: `public class Main {
    public static void main(String[] args) {
        int[] values = new int[4];
        int[] same = values;
        same[same.length - 1] = 9;
        System.out.println(values.length);
        System.out.println(values[values.length - 1]);
    }
}`,
    target: '4\n9\n',
    hints: ['数组长度为 4 时，下标从 0 开始，最后一个位置不是 4。', '把数组变量赋给另一个变量，只是共享同一数组。', '用长度减一找到最后一项；通过第二个变量修改后，从第一个变量读取也会看到变化。'],
    explanation: 'new int[4] 创建 4 个位置，最后一项下标是 3。两个变量引用同一数组，因此通过其中一个修改为 9，另一个也会读到 9。',
    requirements: [{ any: ['new'], message: '请创建指定长度的新整数数组。' }, { any: ['length'], message: '请使用数组的 length 读取长度并确定末尾位置。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J08-2': {
    title: '统计长度不同的两组数据',
    description: '两组数据放在同一个二维整数数组里：第一行是 {3, 5}，第二行是 {7}。用循环逐个读取，把数值加起来，同时统计读了几个数。先输出总和，再输出个数，各占一行。',
    answer: `public class Main {
    public static void main(String[] args) {
        int[][] groups = {{3, 5}, {7}};
        int total = 0;
        int count = 0;
        for (int[] group : groups) {
            for (int value : group) {
                total += value;
                count++;
            }
        }
        System.out.println(total);
        System.out.println(count);
    }
}`,
    target: '15\n3\n',
    hints: ['两行的长度不同，不能把所有行都当作有两项。', '需要先逐行，再逐个读取当前行中的元素。', '每读一个元素，将它加入总和并让计数加一；全部遍历完后再输出。'],
    explanation: '两层循环分别走过各行和行内元素，依次读到 3、5、7。总和为 15，计数为 3；按当前行遍历可以避免第二行越界。',
    requirements: [{ any: ['for', 'while'], message: '请用循环遍历二维数组，累加总和并统计个数。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J08-3': {
    title: '排序副本并比较内容',
    description: '原数组是 {8, 2, 6}。做一份独立副本，只把副本从小到大排序。依次输出原数组的第一项、副本的第一项，以及两个数组的内容是否相同，一项一行。',
    answer: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] source = {8, 2, 6};
        int[] copy = Arrays.copyOf(source, source.length);
        Arrays.sort(copy);
        System.out.println(source[0]);
        System.out.println(copy[0]);
        System.out.println(Arrays.equals(source, copy));
    }
}`,
    target: '8\n2\nfalse\n',
    hints: ['将原数组直接赋给另一个变量不能得到独立副本。', '复制后再给副本排序；比较内容时也要考虑元素顺序。', '可以用 Arrays.copyOf 或 clone 复制，用 Arrays.sort 排序，再用 Arrays.equals 比较内容。'],
    explanation: '独立副本排序后为 {2, 6, 8}，原数组仍为 {8, 2, 6}。两者第一项分别是 8 和 2，元素顺序不同，所以内容比较为 false。',
    requirements: [{ any: ['copyOf', 'clone'], message: '请先创建独立副本，再修改副本。' }, { any: ['sort'], message: '请对副本进行升序排序。' }, { any: ['equals'], message: '请比较数组内容，而不是引用是否相同。' }],
    stdin: '',
    starter: 'import java.util.Arrays;\n\n' + entry,
    scaffoldNote: '已导入 Arrays，可以在 main 里调用它的方法。'
  },
  'J09-1': {
    title: '比较文字并截取社团名',
    description: '创建两个内容都是 "Code" 的字符串，其中一个用 new String 创建。先输出它们的内容是否相同。再去掉 "  Code Club  " 首尾的空白，截取开头 4 个字符并输出。',
    answer: `public class Main {
    public static void main(String[] args) {
        String first = "Code";
        String second = new String("Code");
        System.out.println(first.equals(second));
        String phrase = "  Code Club  ";
        String clean = phrase.strip();
        System.out.println(clean.substring(0, 4));
    }
}`,
    target: 'true\nCode\n',
    hints: ['内容相同的两个字符串，不一定是同一个对象。', '内容比较用 equals；截取前先处理两端空白。', 'substring 的结束位置不包含在结果中，从 0 取到 4 才是开头四个字符。'],
    explanation: 'equals 比较文字内容，因此两个 Code 得到 true。strip 后开头是 Code，substring(0, 4) 取位置 0 到 3，结果为 Code。',
    requirements: [{ any: ['equals'], message: '请用 equals 比较字符串的文字内容。' }, { any: ['substring'], message: '请从整理后的文字中截取开头四个字符。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J09-2': {
    title: '拼接一份练习报告',
    description: '姓名是“小满”，主题数组是 {"类型", "方法"}。用 StringBuilder 在循环里拼接主题，只在两个主题之间加 /。再用格式化模板输出报告，项数取数组的长度。',
    answer: `public class Main {
    public static void main(String[] args) {
        String name = "小满";
        String[] topics = {"类型", "方法"};
        StringBuilder report = new StringBuilder();
        for (int i = 0; i < topics.length; i++) {
            if (i > 0) {
                report.append("/");
            }
            report.append(topics[i]);
        }
        String message = String.format("%s完成 %d 项：%s", name, topics.length, report.toString());
        System.out.println(message);
    }
}`,
    target: '小满完成 2 项：类型/方法\n',
    hints: ['先拼接主题，再把姓名、主题个数和拼接结果放入报告模板。', '从下标 1 开始，在当前项之前先追加 /，第一项前不加。', 'append 追加当前主题；String.format 中 %s 对应文字、%d 对应整数，注意目标中的空格。'],
    explanation: '循环得到“类型/方法”，下标大于零才先插入分隔符。格式化模板按顺序接收姓名、数组长度和主题文字，得到指定报告。',
    requirements: [{ any: ['StringBuilder'], message: '请使用 StringBuilder 暂存主题文字。' }, { any: ['append'], message: '请在循环中追加当前主题。' }, { any: ['format'], message: '请用格式化模板生成最终报告。' }],
    stdin: '',
    starter: entry,
    scaffoldNote: entryNote
  },
  'J09-3': {
    title: '用三种方式量一段文字',
    description: '对 "B😀中" 依次统计 UTF-16 代码单元数、Unicode 码点数、UTF-8 字节数。再把这些字节按 UTF-8 解码，比较恢复后的内容和原文是否相同。四个结果各占一行。',
    answer: `import java.nio.charset.StandardCharsets;

public class Main {
    public static void main(String[] args) {
        String text = "B😀中";
        System.out.println(text.length());
        System.out.println(text.codePointCount(0, text.length()));
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        System.out.println(bytes.length);
        String restored = new String(bytes, StandardCharsets.UTF_8);
        System.out.println(text.equals(restored));
    }
}`,
    target: '4\n3\n8\ntrue\n',
    hints: ['B 和中各占一个 UTF-16 代码单元，😀 占两个；码点数量要单独计算。', 'UTF-8 中 B 占 1 字节，😀 占 4 字节，中占 3 字节。', '用 codePointCount 统计完整范围；编码和恢复时都明确使用 StandardCharsets.UTF_8，最后用 equals 比较。'],
    explanation: '这段文字有 4 个 UTF-16 代码单元、3 个码点、8 个 UTF-8 字节。使用相同编码恢复不会改变内容，所以最后的 equals 得到 true。',
    requirements: [{ any: ['codePointCount'], message: '请统计 Unicode 码点，不能只用 length 代替。' }, { any: ['UTF_8'], message: '请明确使用 UTF-8 完成编码和恢复。' }, { any: ['equals'], message: '请比较恢复文字与原文的内容。' }],
    stdin: '',
    starter: 'import java.nio.charset.StandardCharsets;\n\n' + entry,
    scaffoldNote: '已导入字符集工具，在 main 里完成统计和转换。'
  }
};
