// Offline, human-authored input to the generation validator; not a provider transcript.
export const points=['赋值时读谁、写谁','先保留旧值再更新'];
const title='两格整数怎样变化';
const meaning='整数变量是保存一个整数的有名字的位置。';
const action='对这里的简单变量，赋值号 = 要求先计算右边的值，再把结果写入左边。';
const limit='只复制了一次整数，以后改动来源变量，不会自动改变那份副本。';
const save='临时变量是在更新以前专门用来留下旧值的另一格。';
const sequence='先把旧值交给临时变量，再覆盖原来的格子，最后从临时变量取回那份副本。';
const boundary='只知道写完后的两格内容，不能保证找回被覆盖的旧值。';
const ex=(source,trace)=>'在 main 中观察下面的两个整数。\n```java\npublic class Main {\n    public static void main(String[] args) {\n        '+source.split('\n').join('\n        ')+'\n    }\n}\n```\n'+trace;
const task=(basedOn,prompt,solution)=>({basedOn,prompt,solution});
export const sample={
  title,intro:'跟着两格整数的变化，判断哪一次写入会丢掉后面仍然需要的信息。',
  objectives:['分清每条赋值语句读谁、写谁。','在覆盖以前保存仍需使用的值。'],
  prerequisites:['能在 main 中声明 int 变量，并用 println 查看它。'],
  terms:[{name:'赋值号',explanation:'把算出的值存到指定位置的符号，不是相等判断。'},{name:'临时变量',explanation:'暂时存下稍后还需要的数据。'}],
  sections:[{
    title:'等号不是永远相等的约定',knowledgePoint:0,
    text:meaning+'声明 int a = 3; 时，int 指定类型，a 是名字，3 是初值，分号结束这一句。\n\n'+action+'例如 a = a + 2; 右边读到旧值 3，算出 5 后才写回 a。这里没有要求 3 等于 5。',
    keySentence:action,subheadings:[],sourceUnitIds:[0],
    microPoints:[{term:'整数变量',kind:'含义',quote:meaning},{term:'赋值号',kind:'过程',quote:action}],
    example:ex('int a=3;\na=a+2;\nSystem.out.println(a);','输出 5。先读 3，加 2 得 5，写回 a，最后一行才读取更新后的 a。')
  },{
    title:'从另一格读一次',knowledgePoint:0,
    text:'有两个整数 a 和 b，依次存放 1 和 6。执行 a = b; 时，只写 a，不会清空 b，所以现在是 6、6。\n\n'+limit+'接着写 b = 9;，左边没有 a，最后是 6、9。若想再取一次 b 的新值，就还要再执行一次 a = b;。',
    keySentence:limit,subheadings:[],sourceUnitIds:[],
    microPoints:[{term:'副本',kind:'边界',quote:limit}],
    example:ex('int a=1;\nint b=6;\na=b;\nb=9;\nSystem.out.println(a);\nSystem.out.println(b);','先输出 6，再输出 9。写 b 时 a 已经存好了 6，两个变量各自保存一个整数。'),
    recap:{meaning:'每次写入只改左边这一格。',reason:'右边先计算，复制的只是当时的整数。',example:'a 是 3，执行 a = a + 1; 之后为 4。',boundary:'读另一个变量不会绑定它今后的值。'},
    selfCheck:{basedOn:'赋值号',question:'a 原来是 7，执行 a = a - 2; 会不会先清空 a？',answer:'不会。先用原来的 7 算出 5，再写入 5。'},
    reasoning:{basedOn:'副本',question:'a 原来是 2。先 b = a; 再 a = 8;，若把两句顺序倒过来，b 会怎样？',solution:'原顺序读取旧的 2，所以 b 为 2。倒序先把 a 写成 8，复制时已经是 8，b 也为 8。'},
    drills:{modify:task('赋值号','int n = 4; n = 2; 本想在原数上增加 2，改第二句。','把第二句改成 n = n + 2;，读取旧值 4，写入 6。'),
      apply:task('副本','书架上有 12 本书。用两个整数保留开馆数量和借走 3 本后的数量，分别打印。','int now=12; int start=now; now=now-3; System.out.println(start); System.out.println(now); 先保存再扣减，两行分别是 12 和 9。')}
  },{
    title:'哪一个旧值还要用',knowledgePoint:1,
    text:save+'这里让 int t 存一个整数，它与 a、b 是三个不同的位置。\n\n'+sequence+'假设 a、b 起初是 4、7。执行 int t=a; 后，t 也是 4；执行 a=b; 后，a 为 7；最后 b=t; 得到 7、4。\n\n'+boundary+'若只执行 a=b;，开始时的 4、7 或 9、7，最后都会变成 7、7。这里说的是只观察终态；若有原始记录，可以用记录中的数重新赋值。',
    keySentence:sequence,subheadings:[],sourceUnitIds:[1],
    microPoints:[{term:'临时变量',kind:'含义',quote:save},{term:'覆盖',kind:'过程',quote:sequence},{term:'旧值',kind:'边界',quote:boundary}],
    example:ex('int a=4;\nint b=7;\nint t=a; // 保存甲\na=b; // 再写甲\nb=t; // 用保存的数写乙\nSystem.out.println(a);\nSystem.out.println(b);','两行依次是 7、4。a 写成 7 后 t 仍是 4，所以 b 能拿到旧 a。'),
    recap:{meaning:'先保留还要读的旧值。',reason:'后一句只能从目前留下的格子里取值。',example:'先把甲的数放进第三格，最后再把第三格的数给乙。',boundary:'原本相等的两个数不能用来检验交换是否写对。'},
    selfCheck:{basedOn:'临时变量',question:'a 是 5，b 是 8，先写 int t=b; 后 t 和 a 各是多少？',answer:'t 收到 b 的 8，a 没被写过，还是 5。'},
    reasoning:{basedOn:'旧值',question:'已知最后 a、b 都是 6，先前只执行过 b=a;。没有初值、日志或别的副本。能唯一确定原来的 b 吗？',solution:'不能。初态为 6、1 或 6、9，都会把同一个 6 写到 b，留下相同的两格。'},
    drills:{modify:task('覆盖','有不同的整数 a、b。int t=a; a=b; b=a; 想交换两数，只改最后一句。','最后改为 b=t;，此时 a 已经是旧 b，t 里才是旧 a。'),
      apply:task('临时变量','甲、乙、丙三格起初存 2、4、8。让甲接乙、乙接丙、丙接原甲，不能直接写死结果。','int t=a; a=b; b=c; c=t; 先保存甲的 2，再依次写 4、8、2。原甲直到最后仍能从 t 读取。')}
  }],
  questions:[{question:'写多句时如何判断最后一次读取的位置？',hint:'圈出每句的左边。'},{question:'为什么一次赋值并非持续同步？',hint:'看右边的表达式何时计算。'},{question:'怎样证明两格的终态不够推知起点？',hint:'比较不同起点的结果。'}],
  pitfalls:[{mistake:'把赋值看作方程。',reason:'同一个等号在数学中含义不同。',correction:'先读右边再写左边。'},{mistake:'先覆盖再保存。',reason:'第二步读到的已是新值。',correction:'先画出各步需要的旧值。'}],
  takeaway:'每一步分别写清读谁、写谁，有需要就先留一份。',
  chapterReview:[
    {point:0,rule:action,prompt:'int x=3; int y=6; y=x+1; x=y+1; 之后 x 和 y 分别是多少？',options:['3 和 4','5 和 4','7 和 4','5 和 6'],answer:1,steps:['每句先算右边。','先用 x 的 3 写出 y 的 4。','再用 4 加一写出 x 的 5。若选 7 和 4，是误用了 y 的旧值 6。']},
    {point:1,rule:boundary,prompt:'交换程序有错：a=b; b=a;。哪个输入会让错误躲过一次只比较交换前后结果的测试？',options:['4、2','0、1','3、3','1、0'],answer:2,steps:['两句执行后，两个位置都是原 b。','要和正确交换相同，原 b 必须等于原 a。','只有 3、3 满足。0、1 会实际得到 1、1，而非 1、0。']}
  ]
};
export const context={learningScope:'programming',style:'plain',path:['Java 17'],plan:{curriculumVersion:2,courseFramework:'theory-transfer-v2',title:'Java 17 基础',previousChapters:[]},currentStep:{title,knowledgePoints:points},sourceMaterial:'整数赋值先计算右边。\n\n可以用临时变量保存旧值。'};
