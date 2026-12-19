// A coverage checklist, not a claim that every API or textbook has been verified.
export const javaDomains = [
  ['environment','JDK/JRE/JVM、安装、IDE、JShell、编译运行、调试与文档'],
  ['language','变量、八种基本类型、字面量、转换与提升、运算符、控制流、方法与递归、数组'],
  ['oop','类与对象、构造器、封装、继承、多态、接口、抽象类、Object契约与设计原则'],
  ['modern','枚举、内部类、record、sealed、模式匹配、switch与稳定/预览特性的区别'],
  ['exceptions','异常分类、捕获与传播、自定义异常、try-with-resources、资源生命周期'],
  ['generics','泛型类/方法、边界、通配符、擦除、类型安全'],
  ['collections','集合接口、List/Set/Map/Queue、迭代器、排序、equals/hashCode、复杂度与实现选择'],
  ['functional','Lambda、方法引用、函数式接口、Stream、收集器、并行流与Optional'],
  ['libraries','String与文本块、包装类型、BigDecimal、日期时间、正则、国际化与常用工具类'],
  ['io','字节/字符流、缓冲、Path/Files、NIO、编码、序列化及其安全边界'],
  ['concurrency','线程生命周期、线程池、锁、原子类、并发集合、异步任务、虚拟线程与内存模型'],
  ['jvm','运行时内存、类加载与初始化、字节码、垃圾收集、监控、JFR、性能诊断'],
  ['metaprogramming','反射、注解、代理、MethodHandle、模块、类路径与打包'],
  ['network-security','Socket、HTTP客户端、网络异常、密码学与安全编码基础'],
  ['engineering','Maven/Gradle、依赖、JUnit测试、日志、代码质量、设计模式与工程实践'],
  ['database-project','JDBC、参数化查询、事务、连接资源管理、综合项目与阶段检验']
];
export function courseReference(path) {
  if(/(?:考研|计算机|统考).*408|408.*(?:考研|计算机|四科)/i.test(path.join(' ')))return {name:'考研408四科系统复习（具体范围须对照目标年份大纲及提供的教辅）',minimum:{stages:4,chapters:20,points:100},domains:[{id:'data-structures',topics:'数据结构与算法复杂度、线性表、栈队列、树、图、查找与排序、C/C++算法分析'},{id:'computer-organization',topics:'数据表示与运算、存储层次、指令系统、CPU、流水线、总线、中断与I/O'},{id:'operating-systems',topics:'进程线程、调度、同步互斥、死锁、内存与虚拟存储、文件系统、I/O管理'},{id:'computer-networks',topics:'体系结构、物理与数据链路、网络层路由与IP、传输层TCP/UDP、应用层协议与综合计算'}],sources:[{title:'清华大学出版社：408四科组成与教材说明',url:'https://www.tup.com.cn/booksCenter/bookpreface?id=06552002'}]};
  return /\bjava\b/i.test(path.join(' ')) ? {
    name:'Java SE 系统学习与工程基础（未指定版本时以 JDK 25 为参考，预览特性须单独标注）',
    minimum:{stages:5,chapters:16,points:100},
    versionNotes:['本课程固定参考JDK 25，不将其描述为当前最新版本。','String Templates只曾在JDK 21和22预览，第三次预览提案撤回，JDK 25中不可用；不能作为JDK 25的预览或正式语法教授。','JDK 25的原始类型模式属于第三次预览；应与已经正式的record、sealed、引用类型模式匹配区分。'],
    domains:javaDomains.map(([id,topics])=>({id,topics})),
    sources:[{title:'Dev.java 官方学习目录',url:'https://dev.java/learn/'},{title:'JDK 25 官方文档与规范',url:'https://docs.oracle.com/en/java/javase/25/'},{title:'JDK 25 语言特性状态',url:'https://docs.oracle.com/en/java/javase/25/language/java-language-changes-summary.html'},{title:'OpenJDK 25 已撤回及不支持的特性',url:'https://docs.redhat.com/en/documentation/red_hat_build_of_openjdk/25/html/release_notes_for_eclipse_temurin_25/openjdk-temurin25-deprecated-unsupported-features'}]
  } : {name:'按所选方向组织的系统课程；可根据指定教材目录补充',domains:[],sources:[]};
}
