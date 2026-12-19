// Platform-authored lessons; snippets formatted offline with the TypeScript 5.6 printer.
export const typescriptCore = [
  [
    "把对象约定写准确",
    [
      {
        "title": "可选属性与空值处理",
        "objective": "读取可能缺失的属性时先处理空缺，保留合法的0。",
        "keyword": "??",
        "paragraphs": [
          "用户资料中有些字段并非必填。属性名后面的问号表示它可能不存在，读取时必须考虑undefined；这比让调用者偷偷填一个假值更准确。",
          "示例把limit声明为可选数值，读取后用??提供默认值。limit明确为0时保留0，完全没有提供时才使用默认的10。",
          "可选属性与必填但允许undefined的属性并不总是等价。开启strictNullChecks后更容易发现未处理的空缺，但静态类型不能代替外部数据校验。",
          "分别传空对象、limit为0和limit为5的对象，预期为10、0、5。不要只验证一个恰好有值的对象就认为空值路径完成。"
        ],
        "example": "type Options = {\n    limit?: number;\n};\nfunction limitOf(options: Options): number { return options.limit ?? 10; }\nconsole.log(limitOf({}));\nconsole.log(limitOf({ limit: 0 }));\n",
        "expectedOutput": "10\n0\n",
        "tokens": [
          [
            "limit?",
            "属性可以缺失"
          ],
          [
            "undefined",
            "可选属性读取时的可能结果"
          ],
          [
            "??",
            "只对null和undefined提供默认值"
          ]
        ],
        "quiz": [
          "可选数值为0时，??会怎样？",
          [
            "替换成默认值",
            "保留0",
            "抛错"
          ],
          1,
          "0是已提供的值。"
        ],
        "tip": "用缺失值、零值与普通值检验三条路径。",
        "practice": [
          "默认上限改为6，空对象应得到6。",
          "type Options = {\n    limit?: number;\n};\nfunction limitOf(options: Options): number { return options.limit ?? 10; }\nconsole.log(limitOf({}));\n",
          "type Options = {\n    limit?: number;\n};\nfunction limitOf(options: Options): number { return options.limit ?? 6; }\nconsole.log(limitOf({}));\n",
          "6\n"
        ],
        "check": [
          "免费运费0应保留，修复||错误替换。",
          "type Order = {\n    fee?: number;\n};\nfunction feeOf(order: Order): number { return order.fee || 8; }\nconsole.log(feeOf({ fee: 0 }));\n",
          "type Order = {\n    fee?: number;\n};\nfunction feeOf(order: Order): number { return order.fee ?? 8; }\nconsole.log(feeOf({ fee: 0 }));\n",
          "0\n"
        ],
        "write": [
          "定义Profile的可选nickname，label函数用??在缺失时返回\"访客\"，输出label({})。",
          "type Profile = {\n    nickname?: string;\n};\nfunction label(profile: Profile): string { return profile.nickname ?? \"访客\"; }\nconsole.log(label({}));\n",
          "访客\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
          }
        ]
      },
      {
        "title": "只读数组与固定元组",
        "objective": "让函数只读取输入，并用元组约定每个位置的含义。",
        "keyword": "readonly",
        "paragraphs": [
          "统计函数只需要读取清单时，可把参数标记为readonly数组，避免它在实现中误用push或sort改动调用者数据。只读表达的是当前类型允许的操作。",
          "示例使用只读二元组表示坐标，两个位置分别是横向与纵向数值。函数解构后求和，不需要也不能通过这个参数改写坐标。",
          "readonly不是运行时冻结，也不自动深度保护嵌套对象。元组约定长度和位置类型，普通number[]则不能保证总有第二项。",
          "传入[2,3]与[0,0]验证结果。尝试在函数中赋值point[0]，应看到编译错误，再删除试验代码后运行正确版本。"
        ],
        "example": "function coordinateSum(point: readonly [\n    number,\n    number\n]): number { const [x, y] = point; return x + y; }\nconsole.log(coordinateSum([2, 3]));\n",
        "expectedOutput": "5\n",
        "tokens": [
          [
            "readonly",
            "通过此引用禁止写入"
          ],
          [
            "[number, number]",
            "两个位置固定的元组"
          ],
          [
            "解构",
            "按元组位置取值"
          ]
        ],
        "quiz": [
          "readonly会在运行时自动冻结对象吗？",
          [
            "会深度冻结",
            "不会，它是静态约束",
            "只冻结字符串"
          ],
          1,
          "运行时冻结需要另外的机制。"
        ],
        "tip": "只读限制当前引用的写操作，不等于数据永远不变。",
        "practice": [
          "坐标改为[4,7]。",
          "function coordinateSum(point: readonly [\n    number,\n    number\n]): number { return point[0] + point[1]; }\nconsole.log(coordinateSum([2, 3]));\n",
          "function coordinateSum(point: readonly [\n    number,\n    number\n]): number { return point[0] + point[1]; }\nconsole.log(coordinateSum([4, 7]));\n",
          "11\n"
        ],
        "check": [
          "总和函数只应读取，修复对只读数组的push。",
          "function total(values: readonly number[]): number { values.push(9); return values.reduce((sum, value) => sum + value, 0); }\nconsole.log(total([2, 4]));\n",
          "function total(values: readonly number[]): number { return values.reduce((sum, value) => sum + value, 0); }\nconsole.log(total([2, 4]));\n",
          "6\n"
        ],
        "write": [
          "写label接收readonly [string,number]，返回名称加冒号加数量，用[\"笔\",6]验证。",
          "function label(item: readonly [\n    string,\n    number\n]): string { return item[0] + \":\" + item[1]; }\nconsole.log(label([\"笔\", 6]));\n",
          "笔:6\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/object-types.html"
          }
        ]
      },
      {
        "title": "交叉类型与结构兼容",
        "objective": "组合已有对象约定，并按实际结构使用额外字段。",
        "keyword": "&",
        "paragraphs": [
          "一条记录可能同时需要身份信息与时间信息。交叉类型用&把两个约定合在一起，要求同一个对象同时符合两边，而不是二选一。",
          "示例把Named与Timed组合为Session，创建同时拥有name和minutes的对象。label只要求Named，因此可以接收结构包含name的Session。",
          "交叉不是把不兼容的同名字段自动调和。若一边要求id为string，另一边要求number，交叉后的这个字段会无法用普通值满足。",
          "删除minutes应使Session赋值失败；保留完整记录时，label仍只读取需要的name。观察函数需要的最小结构，而不是靠类型名称判断兼容。"
        ],
        "example": "type Named = {\n    name: string;\n};\ntype Timed = {\n    minutes: number;\n};\ntype Session = Named & Timed;\nfunction label(item: Named): string { return item.name; }\nconst session: Session = { name: \"复习\", minutes: 20 };\nconsole.log(label(session) + \":\" + session.minutes);\n",
        "expectedOutput": "复习:20\n",
        "tokens": [
          [
            "&",
            "同时满足两种结构"
          ],
          [
            "结构兼容",
            "看需要的字段是否存在"
          ],
          [
            "Session",
            "组合后的业务类型"
          ]
        ],
        "quiz": [
          "A & B要求对象满足？",
          [
            "只满足A",
            "A或B任一个",
            "同时满足A和B"
          ],
          2,
          "交叉类型组合全部约束。"
        ],
        "tip": "公共字段类型必须兼容，交叉不是联合。",
        "practice": [
          "复习时长改为35。",
          "type Session = {\n    name: string;\n} & {\n    minutes: number;\n};\nconst item: Session = { name: \"复习\", minutes: 20 };\nconsole.log(item.name + \":\" + item.minutes);\n",
          "type Session = {\n    name: string;\n} & {\n    minutes: number;\n};\nconst item: Session = { name: \"复习\", minutes: 35 };\nconsole.log(item.name + \":\" + item.minutes);\n",
          "复习:35\n"
        ],
        "check": [
          "对象需同时有name与count，补齐缺失字段count=4。",
          "type Item = {\n    name: string;\n} & {\n    count: number;\n};\nconst item: Item = { name: \"纸\" };\nconsole.log(item.name + \":\" + item.count);\n",
          "type Item = {\n    name: string;\n} & {\n    count: number;\n};\nconst item: Item = { name: \"纸\", count: 4 };\nconsole.log(item.name + \":\" + item.count);\n",
          "纸:4\n"
        ],
        "write": [
          "用交叉类型组合{code:string}与{price:number}，创建code=\"A\"、price=8的商品并输出A:8。",
          "type Product = {\n    code: string;\n} & {\n    price: number;\n};\nconst item: Product = { code: \"A\", price: 8 };\nconsole.log(item.code + \":\" + item.price);\n",
          "A:8\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/object-types.html"
          }
        ]
      }
    ]
  ],
  [
    "让未知数据逐步变可靠",
    [
      {
        "title": "unknown 与自定义类型守卫",
        "objective": "先验证未知值，再让类型系统允许安全使用。",
        "keyword": "is",
        "paragraphs": [
          "网络与JSON传来的值不能因为写了类型名就自动可靠。unknown要求先检查，而any会放过许多危险操作；边界处优先保留未知状态。",
          "示例isFiniteNumber既检查typeof，也检查有限性，返回类型value is number把判断结果告诉编译器。通过后才能安全地对value做加法。",
          "类型谓词是一份承诺，TypeScript不会证明检查实现完全正确。若函数无条件返回true，即使能编译，也会把错误值引入后续代码。",
          "分别传数字、数字文字与NaN，确认只有有限数值通过。检查真实判断而不是用类型断言跳过验证。"
        ],
        "example": "function isFiniteNumber(value: unknown): value is number { return typeof value === \"number\" && Number.isFinite(value); }\nfunction addOne(value: unknown): string { return isFiniteNumber(value) ? String(value + 1) : \"无效\"; }\nconsole.log(addOne(4));\nconsole.log(addOne(\"4\"));\n",
        "expectedOutput": "5\n无效\n",
        "tokens": [
          [
            "unknown",
            "使用前必须缩小范围"
          ],
          [
            "value is number",
            "自定义类型谓词"
          ],
          [
            "守卫",
            "用运行时检查支持类型缩小"
          ]
        ],
        "quiz": [
          "给未知值写as number会自动验证它吗？",
          [
            "会",
            "不会",
            "只验证整数"
          ],
          1,
          "类型断言不生成运行时检查。"
        ],
        "tip": "守卫实现必须真的检查它承诺的条件。",
        "practice": [
          "有效输入改为8，通过守卫后输出加1值；文字仍应被拒绝。",
          "function isFiniteNumber(value: unknown): value is number { return typeof value === \"number\" && Number.isFinite(value); }\nconst value: unknown = 4;\nconsole.log(isFiniteNumber(value) ? value + 1 : \"无效\");\nconsole.log(isFiniteNumber(\"4\"));\n",
          "function isFiniteNumber(value: unknown): value is number { return typeof value === \"number\" && Number.isFinite(value); }\nconst value: unknown = 8;\nconsole.log(isFiniteNumber(value) ? value + 1 : \"无效\");\nconsole.log(isFiniteNumber(\"8\"));\n",
          "9\nfalse\n"
        ],
        "check": [
          "NaN不应通过有限数守卫，补充检查。",
          "function isFiniteNumber(value: unknown): value is number { return typeof value === \"number\"; }\nconsole.log(isFiniteNumber(NaN));\n",
          "function isFiniteNumber(value: unknown): value is number { return typeof value === \"number\" && Number.isFinite(value); }\nconsole.log(isFiniteNumber(NaN));\n",
          "false\n"
        ],
        "write": [
          "写isText(value:unknown):value is string，判断是否为字符串；验证\"海\"与12，每项一行。",
          "function isText(value: unknown): value is string { return typeof value === \"string\"; }\nconsole.log(isText(\"海\"));\nconsole.log(isText(12));\n",
          "true\nfalse\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
          }
        ]
      },
      {
        "title": "判别联合表示互斥状态",
        "objective": "让成功与失败携带各自的数据，避免无意义的字段组合。",
        "keyword": "kind",
        "paragraphs": [
          "加载结果要么成功并有数据，要么失败并有错误。把所有字段都设为可选会允许很多不合理组合；判别联合通过共同标签表达互斥状态。",
          "示例以kind区分ok和error。if检查标签之后，编译器知道成功分支拥有value，失败分支拥有message，无需强行断言字段存在。",
          "标签应使用具体字面量类型，而不是宽泛的string。读取分支专属字段之前先缩小范围，不要靠非空断言掩盖状态设计的问题。",
          "分别创建成功与失败记录验证输出；再尝试给ok记录只传message，编译器应指出结构不符合，证明约定确实有效。"
        ],
        "example": "type Result = {\n    kind: \"ok\";\n    value: number;\n} | {\n    kind: \"error\";\n    message: string;\n};\nfunction label(result: Result): string { return result.kind === \"ok\" ? \"数量:\" + result.value : result.message; }\nconsole.log(label({ kind: \"ok\", value: 6 }));\nconsole.log(label({ kind: \"error\", message: \"离线\" }));\n",
        "expectedOutput": "数量:6\n离线\n",
        "tokens": [
          [
            "kind",
            "共同的判别标签"
          ],
          [
            "字面量联合",
            "每个分支有具体标签"
          ],
          [
            "缩小范围",
            "标签检查后才能用专属字段"
          ]
        ],
        "quiz": [
          "kind为ok后能安全读取哪个字段？",
          [
            "message",
            "value",
            "任意字段"
          ],
          1,
          "成功分支声明了value。"
        ],
        "tip": "先判标签，再使用该分支的数据。",
        "practice": [
          "成功数量改为9。",
          "type Result = {\n    kind: \"ok\";\n    value: number;\n} | {\n    kind: \"error\";\n    message: string;\n};\nfunction label(result: Result): string { return result.kind === \"ok\" ? \"数量:\" + result.value : result.message; }\nconsole.log(label({ kind: \"ok\", value: 6 }));\n",
          "type Result = {\n    kind: \"ok\";\n    value: number;\n} | {\n    kind: \"error\";\n    message: string;\n};\nfunction label(result: Result): string { return result.kind === \"ok\" ? \"数量:\" + result.value : result.message; }\nconsole.log(label({ kind: \"ok\", value: 9 }));\n",
          "数量:9\n"
        ],
        "check": [
          "成功状态应读取value，修复把错误字段写到成功分支。",
          "type Result = {\n    kind: \"ok\";\n    value: number;\n} | {\n    kind: \"error\";\n    message: string;\n};\nfunction label(result: Result): string { return result.kind === \"ok\" ? result.message : result.message; }\nconsole.log(label({ kind: \"ok\", value: 4 }));\n",
          "type Result = {\n    kind: \"ok\";\n    value: number;\n} | {\n    kind: \"error\";\n    message: string;\n};\nfunction label(result: Result): string { return result.kind === \"ok\" ? String(result.value) : result.message; }\nconsole.log(label({ kind: \"ok\", value: 4 }));\n",
          "4\n"
        ],
        "write": [
          "定义kind为circle且有radius、或kind为square且有side的联合。写measure，圆返回radius，方返回side；输出square边长7。",
          "type Shape = {\n    kind: \"circle\";\n    radius: number;\n} | {\n    kind: \"square\";\n    side: number;\n};\nfunction measure(shape: Shape): number { return shape.kind === \"circle\" ? shape.radius : shape.side; }\nconsole.log(measure({ kind: \"square\", side: 7 }));\n",
          "7\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
          }
        ]
      },
      {
        "title": "never 与穷尽分支",
        "objective": "在新增状态却忘记处理时让编译器指出遗漏。",
        "keyword": "never",
        "paragraphs": [
          "状态数量增加后，默认返回一段文字可能把遗漏悄悄隐藏。穷尽检查让所有已知分支都被处理后，剩下的值应当不可能存在，类型就是never。",
          "示例处理start和stop，再把default分支的值交给assertNever。当前没有遗漏，正常输出开始；新增状态却没有case时会出现类型错误。",
          "never并不是undefined，也不是可随意转换的占位类型。assertNever内部仍抛错，为运行时传来不符合静态约定的数据提供明确失败。",
          "在本地给Action增加pause但不补case，先确认编译失败，再补分支。不要用as never跳过检查，否则会丢掉这项保护。"
        ],
        "example": "type Action = \"start\" | \"stop\";\nfunction assertNever(value: never): never { throw new Error(\"未知动作\"); }\nfunction label(action: Action): string { switch (action) {\n    case \"start\": return \"开始\";\n    case \"stop\": return \"停止\";\n    default: return assertNever(action);\n} }\nconsole.log(label(\"start\"));\n",
        "expectedOutput": "开始\n",
        "tokens": [
          [
            "never",
            "表示不可能的值或不返回的执行"
          ],
          [
            "assertNever",
            "暴露未处理的联合成员"
          ],
          [
            "switch",
            "逐一缩小字面量联合"
          ]
        ],
        "quiz": [
          "新增联合成员但未补case时，穷尽检查应该？",
          [
            "默默返回空串",
            "编译报遗漏",
            "自动创建分支"
          ],
          1,
          "剩余成员不能传给never参数。"
        ],
        "tip": "默认分支交给never检查，不用断言绕过去。",
        "practice": [
          "改为输出stop对应文字。",
          "type Action = \"start\" | \"stop\";\nfunction assertNever(value: never): never { throw new Error(\"未知\"); }\nfunction label(action: Action): string { switch (action) {\n    case \"start\": return \"开始\";\n    case \"stop\": return \"停止\";\n    default: return assertNever(action);\n} }\nconsole.log(label(\"start\"));\n",
          "type Action = \"start\" | \"stop\";\nfunction assertNever(value: never): never { throw new Error(\"未知\"); }\nfunction label(action: Action): string { switch (action) {\n    case \"start\": return \"开始\";\n    case \"stop\": return \"停止\";\n    default: return assertNever(action);\n} }\nconsole.log(label(\"stop\"));\n",
          "停止\n"
        ],
        "check": [
          "补齐pause分支，返回暂停。",
          "type Action = \"start\" | \"pause\";\nfunction assertNever(value: never): never { throw new Error(\"未知\"); }\nfunction label(action: Action): string { switch (action) {\n    case \"start\": return \"开始\";\n    default: return assertNever(action);\n} }\nconsole.log(label(\"pause\"));\n",
          "type Action = \"start\" | \"pause\";\nfunction assertNever(value: never): never { throw new Error(\"未知\"); }\nfunction label(action: Action): string { switch (action) {\n    case \"start\": return \"开始\";\n    case \"pause\": return \"暂停\";\n    default: return assertNever(action);\n} }\nconsole.log(label(\"pause\"));\n",
          "暂停\n"
        ],
        "write": [
          "定义Status为\"open\"|\"closed\"，用switch分别返回开、关，默认分支传入never检查函数，输出closed结果。",
          "type Status = \"open\" | \"closed\";\nfunction assertNever(value: never): never { throw new Error(\"未知状态\"); }\nfunction label(status: Status): string { switch (status) {\n    case \"open\": return \"开\";\n    case \"closed\": return \"关\";\n    default: return assertNever(status);\n} }\nconsole.log(label(\"closed\"));\n",
          "关\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
          }
        ]
      }
    ]
  ],
  [
    "给函数建立精确关系",
    [
      {
        "title": "回调函数的签名",
        "objective": "约定传入函数的参数与返回值，让处理规则可替换。",
        "keyword": "=>",
        "paragraphs": [
          "数据处理函数有时需要让调用者决定换算规则。给回调写明参数与返回类型，可以在传入错误处理器时尽早发现问题。",
          "示例Transform表示接收number并返回number的函数。apply将它应用到每一项，调用处传入value乘3的箭头函数，得到新数组。",
          "函数类型中的箭头表示输入到返回值的关系，不是执行代码。void表示调用者不使用返回值，不能把它当成可继续进行数值运算的结果。",
          "换成加1的规则再运行，确认apply没有固定业务逻辑。试着传返回字符串的函数，编译应拒绝，证明回调契约发挥作用。"
        ],
        "example": "type Transform = (value: number) => number;\nfunction apply(values: number[], transform: Transform): number[] { return values.map(transform); }\nconsole.log(apply([2, 4], value => value * 3).join(\",\"));\n",
        "expectedOutput": "6,12\n",
        "tokens": [
          [
            "函数签名",
            "描述输入与返回值"
          ],
          [
            "=>",
            "在类型中连接参数与结果类型"
          ],
          [
            "回调",
            "把处理函数作为参数传入"
          ]
        ],
        "quiz": [
          "Transform返回number，传入返回string的函数会？",
          [
            "自动转换",
            "编译拒绝",
            "直接丢弃"
          ],
          1,
          "回调返回值需要符合约定。"
        ],
        "tip": "描述函数类型时写签名，实际调用时传函数。",
        "practice": [
          "换算规则改为每项加5。",
          "type Transform = (value: number) => number;\nfunction apply(values: number[], transform: Transform): number[] { return values.map(transform); }\nconsole.log(apply([2, 4], value => value * 3).join(\",\"));\n",
          "type Transform = (value: number) => number;\nfunction apply(values: number[], transform: Transform): number[] { return values.map(transform); }\nconsole.log(apply([2, 4], value => value + 5).join(\",\"));\n",
          "7,9\n"
        ],
        "check": [
          "返回值需为number，修复错误的字符串拼接。",
          "type Transform = (value: number) => number;\nconst double: Transform = value => String(value * 2);\nconsole.log(double(6));\n",
          "type Transform = (value: number) => number;\nconst double: Transform = value => value * 2;\nconsole.log(double(6));\n",
          "12\n"
        ],
        "write": [
          "定义Predicate为(number)=>boolean，赋值为判断大于10的函数，用[8,12,15].filter并输出。",
          "type Predicate = (value: number) => boolean;\nconst isLarge: Predicate = value => value > 10;\nconsole.log([8, 12, 15].filter(isLarge).join(\",\"));\n",
          "12,15\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/more-on-functions.html"
          }
        ]
      },
      {
        "title": "函数重载与实现签名",
        "objective": "为不同输入提供精确返回类型，同时只写一个运行实现。",
        "keyword": "function",
        "paragraphs": [
          "一个函数可能按输入类型返回不同类型。重载先列出调用者可以使用的签名，最后用一个兼容实现处理所有情况，运行时并没有多份同名实现。",
          "示例convert接收number时返回string，接收string时返回number。实现用typeof判断真实输入，按对应分支完成转换。",
          "实现签名并不是额外开放给调用者的重载；重载应和实现行为一致。若只需要统一返回类型，普通联合参数通常更简单。",
          "分别调用两种输入并使用对应结果。检查数字转换失败的NaN边界，认识“类型为number”仍不代表有限数值。"
        ],
        "example": "function convert(value: number): string;\nfunction convert(value: string): number;\nfunction convert(value: number | string): string | number { return typeof value === \"number\" ? String(value) : Number(value); }\nconsole.log(convert(12));\nconsole.log(convert(\"7\") + 1);\n",
        "expectedOutput": "12\n8\n",
        "tokens": [
          [
            "重载签名",
            "对调用者声明输入输出对应关系"
          ],
          [
            "实现签名",
            "兼容所有重载的唯一函数体"
          ],
          [
            "typeof",
            "运行时选择真实处理分支"
          ]
        ],
        "quiz": [
          "重载声明会生成几份运行实现？",
          [
            "每条一份",
            "两份",
            "只有带函数体的一份"
          ],
          2,
          "重载签名给类型检查器说明哪些参数组合合法。运行时进入同一个有函数体的实现，所以增加一种合法签名不会自动多生成一个分支；分支仍要写在实现里。"
        ],
        "tip": "重载表达输入输出关系，实现仍需真实判断。",
        "practice": [
          "文字输入改为\"9\"，再加1。",
          "function convert(value: number): string;\nfunction convert(value: string): number;\nfunction convert(value: number | string): string | number { return typeof value === \"number\" ? String(value) : Number(value); }\nconsole.log(convert(\"7\") + 1);\n",
          "function convert(value: number): string;\nfunction convert(value: string): number;\nfunction convert(value: number | string): string | number { return typeof value === \"number\" ? String(value) : Number(value); }\nconsole.log(convert(\"9\") + 1);\n",
          "10\n"
        ],
        "check": [
          "文字输入应转成数字，修复实现返回原文字的问题。",
          "function convert(value: number): string;\nfunction convert(value: string): number;\nfunction convert(value: number | string): string | number { return String(value); }\nconsole.log(convert(\"6\") + 2);\n",
          "function convert(value: number): string;\nfunction convert(value: string): number;\nfunction convert(value: number | string): string | number { return typeof value === \"number\" ? String(value) : Number(value); }\nconsole.log(convert(\"6\") + 2);\n",
          "8\n"
        ],
        "write": [
          "写wrap重载：number输入返回number[]，string输入返回string[]；一个联合实现返回[value]，输出wrap(\"海\").join(\",\")。",
          "function wrap(value: number): number[];\nfunction wrap(value: string): string[];\nfunction wrap(value: number | string): (number | string)[] { return [value]; }\nconsole.log(wrap(\"海\").join(\",\"));\n",
          "海\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/more-on-functions.html"
          }
        ]
      },
      {
        "title": "泛型保留输入与输出关系",
        "objective": "用同一个类型参数连接调用时才确定的输入和结果。",
        "keyword": "<T>",
        "paragraphs": [
          "取列表第一项的规则既适用于数字，也适用于文字。泛型用类型参数保留输入元素与输出元素之间的关系，而不是把信息全部抹成any。",
          "示例first<T>接收T数组，返回T或undefined。传number数组时结果自动关联到number，传string数组时则关联到string。",
          "空数组没有第一项，因此返回类型明确包含undefined。泛型不是运行时类型判断，函数体不能假定T一定有某个未约定的字段。",
          "分别检查数字列表、文字列表与空列表。调用处处理缺失之后再使用结果，避免用非空断言把边界藏起来。"
        ],
        "example": "function first<T>(items: T[]): T | undefined { return items[0]; }\nconsole.log(first([3, 7]) ?? \"空\");\nconsole.log(first([\"海\", \"山\"]) ?? \"空\");\n",
        "expectedOutput": "3\n海\n",
        "tokens": [
          [
            "<T>",
            "声明由调用推断的类型参数"
          ],
          [
            "T[]",
            "元素类型保持一致"
          ],
          [
            "T | undefined",
            "明确空列表的可能结果"
          ]
        ],
        "quiz": [
          "泛型能自动保证数组非空吗？",
          [
            "能",
            "不能，仍要处理缺失",
            "只有数字能"
          ],
          1,
          "类型参数连接类型，不证明长度。"
        ],
        "tip": "泛型保留关系，空输入仍需显式建模。",
        "practice": [
          "数字列表改为[8,9]。",
          "function first<T>(items: T[]): T | undefined { return items[0]; }\nconsole.log(first([3, 7]) ?? \"空\");\n",
          "function first<T>(items: T[]): T | undefined { return items[0]; }\nconsole.log(first([8, 9]) ?? \"空\");\n",
          "8\n"
        ],
        "check": [
          "first应取第一项，修复误取第二项。",
          "function first<T>(items: T[]): T | undefined { return items[1]; }\nconsole.log(first([\"甲\"]) ?? \"空\");\n",
          "function first<T>(items: T[]): T | undefined { return items[0]; }\nconsole.log(first([\"甲\"]) ?? \"空\");\n",
          "甲\n"
        ],
        "write": [
          "写泛型box<T>将输入放入{value:T}，用true验证并输出value。",
          "function box<T>(value: T): {\n    value: T;\n} { return { value }; }\nconsole.log(box(true).value);\n",
          "true\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html"
          }
        ]
      }
    ]
  ],
  [
    "在类型之间建立约束",
    [
      {
        "title": "泛型约束表达最小能力",
        "objective": "要求输入拥有必要字段，同时保留具体输入类型。",
        "keyword": "extends",
        "paragraphs": [
          "函数需要读取length，却又希望保留字符串、数组等输入的具体类型。给T写extends约束，表示所有实际T必须至少有length:number。",
          "示例lengthOf只读取约定的length，既可以接字符串，也可以接数组。约束允许函数体安全读字段，不强迫调用者把数据改成同一种结构。",
          "extends在这里是类型约束，不是创建类继承关系。约束也不代表T可以被任意一个只有length的对象替换，返回T时仍要保留真实类型。",
          "测试字符串、空数组和普通数字，前两者应通过，数字应在编译期被拒绝。必要字段越少，函数可安全处理的输入通常越广。"
        ],
        "example": "function lengthOf<T extends {\n    length: number;\n}>(value: T): number { return value.length; }\nconsole.log(lengthOf(\"hello\"));\nconsole.log(lengthOf([2, 4]));\n",
        "expectedOutput": "5\n2\n",
        "tokens": [
          [
            "extends",
            "给类型参数增加约束"
          ],
          [
            "{ length: number }",
            "本函数需要的最小结构"
          ],
          [
            "T",
            "仍保留调用者具体类型"
          ]
        ],
        "quiz": [
          "T extends {length:number}意味着？",
          [
            "T必须是某个类",
            "T至少有数值length",
            "T只能是数组"
          ],
          1,
          "这是结构约束。"
        ],
        "tip": "在泛型中使用字段前，把能力写进约束。",
        "practice": [
          "字符串改为\"sky\"。",
          "function lengthOf<T extends {\n    length: number;\n}>(value: T): number { return value.length; }\nconsole.log(lengthOf(\"hello\"));\n",
          "function lengthOf<T extends {\n    length: number;\n}>(value: T): number { return value.length; }\nconsole.log(lengthOf(\"sky\"));\n",
          "3\n"
        ],
        "check": [
          "函数需要读length，为T补齐约束。",
          "function lengthOf<T>(value: T): number { return value.length; }\nconsole.log(lengthOf([1, 2, 3]));\n",
          "function lengthOf<T extends {\n    length: number;\n}>(value: T): number { return value.length; }\nconsole.log(lengthOf([1, 2, 3]));\n",
          "3\n"
        ],
        "write": [
          "写getId<T extends {id:string}>返回id，用{id:\"P7\",price:8}验证。",
          "function getId<T extends {\n    id: string;\n}>(value: T): string { return value.id; }\nconsole.log(getId({ id: \"P7\", price: 8 }));\n",
          "P7\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html"
          }
        ]
      },
      {
        "title": "keyof 约束安全取字段",
        "objective": "将对象可用的键与返回字段类型关联起来。",
        "keyword": "keyof",
        "paragraphs": [
          "通用取字段函数不能接受任意字符串，否则拼错字段名只会在运行时得到undefined。keyof T得到T允许的键，把第二个参数限制在这些键里。",
          "示例getProperty用K extends keyof T关联对象与键，返回T[K]，因此读取price得到number，读取name则得到string。",
          "keyof只描述静态键集合，不会在运行时自动列出键。外部字符串仍要先校验，不能用as keyof把不可信名字直接当成合法字段。",
          "分别读取name和price并使用结果；试着读取不存在的cost，编译应拒绝。测试应覆盖关系本身，而不只是输出一个固定名字。"
        ],
        "example": "function getProperty<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconst product = { name: \"笔\", price: 8 };\nconsole.log(getProperty(product, \"price\") + 2);\n",
        "expectedOutput": "10\n",
        "tokens": [
          [
            "keyof T",
            "T允许的键的联合"
          ],
          [
            "K extends keyof T",
            "键必须属于当前对象"
          ],
          [
            "T[K]",
            "该键对应的值类型"
          ]
        ],
        "quiz": [
          "getProperty(product,\"missing\")应怎样？",
          [
            "返回0",
            "编译拒绝未知键",
            "创建新字段"
          ],
          1,
          "键参数受到keyof约束。"
        ],
        "tip": "对象、键、返回值三者关联，别把键放宽成string。",
        "practice": [
          "改为读取name并输出。",
          "function getProperty<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconst product = { name: \"笔\", price: 8 };\nconsole.log(getProperty(product, \"price\"));\n",
          "function getProperty<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconst product = { name: \"笔\", price: 8 };\nconsole.log(getProperty(product, \"name\"));\n",
          "笔\n"
        ],
        "check": [
          "字段实际叫minutes，修复不存在的minute。",
          "function getProperty<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(getProperty({ minutes: 25 }, \"minute\"));\n",
          "function getProperty<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(getProperty({ minutes: 25 }, \"minutes\"));\n",
          "25\n"
        ],
        "write": [
          "写泛型read<T,K extends keyof T>返回item[key]，读取{name:\"海\",pages:120}的pages。",
          "function read<T, K extends keyof T>(item: T, key: K): T[K] { return item[key]; }\nconsole.log(read({ name: \"海\", pages: 120 }, \"pages\"));\n",
          "120\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html"
          }
        ]
      },
      {
        "title": "typeof 查询与索引访问类型",
        "objective": "从现成值派生类型，避免重复维护同一结构。",
        "keyword": "typeof",
        "paragraphs": [
          "配置已经有一个可靠的实际值时，可以在类型位置写typeof取得它的静态类型。随后用索引访问取某个属性类型或数组元素类型。",
          "示例先从settings派生Settings，再取Settings[\"limit\"]作为Limit。变量next因此跟随配置的字段类型，修改结构时无需手抄第二份定义。",
          "类型位置的typeof与运行时typeof不同：前者产出类型，后者产出\"number\"等文字。类型查询不会执行代码，也不能替代JSON结构验证。",
          "把limit改成另一个数值，派生类型仍是number。再用typeof rows[number]推导数组元素类型，理解值、数组类型与元素类型三层关系。"
        ],
        "example": "const settings = { limit: 10, title: \"列表\" };\ntype Settings = typeof settings;\ntype Limit = Settings[\"limit\"];\nconst next: Limit = 12;\nconsole.log(next);\n",
        "expectedOutput": "12\n",
        "tokens": [
          [
            "typeof settings",
            "在类型位置取得值的类型"
          ],
          [
            "Settings[\"limit\"]",
            "取得指定字段的类型"
          ],
          [
            "typeof rows[number]",
            "取得数组元素类型"
          ]
        ],
        "quiz": [
          "类型位置typeof会返回\"number\"字符串吗？",
          [
            "会",
            "不会，它派生静态类型",
            "会返回JSON"
          ],
          1,
          "运行时typeof才返回类型名称文字。"
        ],
        "tip": "先由值取得类型，再索引出字段或元素类型。",
        "practice": [
          "把next改为18，仍满足派生类型。",
          "const settings = { limit: 10 };\ntype Limit = (typeof settings)[\"limit\"];\nconst next: Limit = 12;\nconsole.log(next);\n",
          "const settings = { limit: 10 };\ntype Limit = (typeof settings)[\"limit\"];\nconst next: Limit = 18;\nconsole.log(next);\n",
          "18\n"
        ],
        "check": [
          "Limit是number，修复误写的字符串。",
          "const settings = { limit: 10 };\ntype Limit = (typeof settings)[\"limit\"];\nconst next: Limit = \"14\";\nconsole.log(next + 1);\n",
          "const settings = { limit: 10 };\ntype Limit = (typeof settings)[\"limit\"];\nconst next: Limit = 14;\nconsole.log(next + 1);\n",
          "15\n"
        ],
        "write": [
          "rows为[{title:\"起点\",done:false}]，派生元素类型Row，创建title=\"远行\"、done=true的next并输出title。",
          "const rows = [{ title: \"起点\", done: false }];\ntype Row = (typeof rows)[number];\nconst next: Row = { title: \"远行\", done: true };\nconsole.log(next.title);\n",
          "远行\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html"
          }
        ]
      }
    ]
  ],
  [
    "从已有类型派生新类型",
    [
      {
        "title": "映射类型逐键变换",
        "objective": "遍历类型的键，为整份结构统一修改属性约定。",
        "keyword": "keyof",
        "paragraphs": [
          "表单有一份完整数据类型，还需要一份逐字段是否已校验的状态。映射类型在类型层遍历keyof，把每个键的值类型统一换成boolean。",
          "示例Flags<T>为T的每个字段生成布尔属性。Profile有name和age，校验状态也必须同时有这两个键，避免新增字段后忘记更新状态。",
          "类型映射不会生成运行时对象，实际状态仍要自己创建。readonly、可选标记等也可以映射，但要清楚每个变换表达的是怎样的使用约定。",
          "给Profile新增city，观察flags缺少city的编译提示。补齐后再运行，确认字段变化能够沿类型关系传播。"
        ],
        "example": "type Flags<T> = {\n    [K in keyof T]: boolean;\n};\ntype Profile = {\n    name: string;\n    age: number;\n};\nconst flags: Flags<Profile> = { name: true, age: false };\nconsole.log(flags.name);\nconsole.log(flags.age);\n",
        "expectedOutput": "true\nfalse\n",
        "tokens": [
          [
            "[K in keyof T]",
            "逐个遍历类型的键"
          ],
          [
            "映射类型",
            "按规则生成新的属性约定"
          ],
          [
            "boolean",
            "每个字段映射后的值类型"
          ]
        ],
        "quiz": [
          "映射类型会自动创建运行时对象吗？",
          [
            "会",
            "不会，仍要创建值",
            "只会创建空对象"
          ],
          1,
          "类型会在编译后被擦除。"
        ],
        "tip": "类型变换与创建数据是两步，不能混淆。",
        "practice": [
          "把age校验状态改为true。",
          "type Flags<T> = {\n    [K in keyof T]: boolean;\n};\nconst flags: Flags<{\n    name: string;\n    age: number;\n}> = { name: true, age: false };\nconsole.log(flags.age);\n",
          "type Flags<T> = {\n    [K in keyof T]: boolean;\n};\nconst flags: Flags<{\n    name: string;\n    age: number;\n}> = { name: true, age: true };\nconsole.log(flags.age);\n",
          "true\n"
        ],
        "check": [
          "校验状态需包含age，补齐false。",
          "type Flags<T> = {\n    [K in keyof T]: boolean;\n};\nconst flags: Flags<{\n    name: string;\n    age: number;\n}> = { name: true };\nconsole.log(flags.age);\n",
          "type Flags<T> = {\n    [K in keyof T]: boolean;\n};\nconst flags: Flags<{\n    name: string;\n    age: number;\n}> = { name: true, age: false };\nconsole.log(flags.age);\n",
          "false\n"
        ],
        "write": [
          "定义Names<T>，将T的每个键映射为string；用于{width:number,height:number}，创建width=\"宽\"、height=\"高\"并输出。",
          "type Names<T> = {\n    [K in keyof T]: string;\n};\nconst labels: Names<{\n    width: number;\n    height: number;\n}> = { width: \"宽\", height: \"高\" };\nconsole.log(labels.width + \",\" + labels.height);\n",
          "宽,高\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html"
          }
        ]
      },
      {
        "title": "条件类型与 infer 提取",
        "objective": "根据输入类型选择分支，并从容器类型提取内部类型。",
        "keyword": "infer",
        "paragraphs": [
          "一段类型工具可能要兼容单个值和数组。条件类型用extends判断类型关系，infer为匹配出的内部类型命名，让结果继续保持精确。",
          "示例ElementOf检查T是否是只读数组，如果是就提取元素U，否则保留T。对number[]应用后得到number，可用来声明单个数值。",
          "这是编译时的类型分支，不是运行时if。裸类型参数上的条件类型可能对联合分发；需要整体判断时可用方括号包住两边，后续再深入。",
          "分别用number[]、string与readonly boolean[]推导结果。把错误类型的值赋给结果类型应编译失败，而不是指望类型工具在运行时转换值。"
        ],
        "example": "type ElementOf<T> = T extends readonly (infer U)[] ? U : T;\nconst value: ElementOf<number[]> = 7;\nconsole.log(value + 1);\n",
        "expectedOutput": "8\n",
        "tokens": [
          [
            "T extends ... ? ... : ...",
            "按类型关系选择结果类型"
          ],
          [
            "infer U",
            "为匹配出的类型命名"
          ],
          [
            "类型擦除",
            "条件类型不会运行"
          ]
        ],
        "quiz": [
          "条件类型会把输入值转换成另一种值吗？",
          [
            "会",
            "只转换数组",
            "不会，它只派生类型"
          ],
          2,
          "运行时数据转换需要真实函数。"
        ],
        "tip": "infer提取类型信息，不能替代数据处理。",
        "practice": [
          "元素值改为12，再加1。",
          "type ElementOf<T> = T extends readonly (infer U)[] ? U : T;\nconst value: ElementOf<number[]> = 7;\nconsole.log(value + 1);\n",
          "type ElementOf<T> = T extends readonly (infer U)[] ? U : T;\nconst value: ElementOf<number[]> = 12;\nconsole.log(value + 1);\n",
          "13\n"
        ],
        "check": [
          "提取结果应是元素而非数组，修复true分支。",
          "type ElementOf<T> = T extends readonly (infer U)[] ? T : T;\nconst value: ElementOf<number[]> = 4;\nconsole.log(value);\n",
          "type ElementOf<T> = T extends readonly (infer U)[] ? U : T;\nconst value: ElementOf<number[]> = 4;\nconsole.log(value);\n",
          "4\n"
        ],
        "write": [
          "定义Unbox<T>：若T有value字段则infer其类型，否则得到never；从{value:string}取类型并赋值\"海\"后输出。",
          "type Unbox<T> = T extends {\n    value: infer U;\n} ? U : never;\nconst title: Unbox<{\n    value: string;\n}> = \"海\";\nconsole.log(title);\n",
          "海\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html"
          }
        ]
      },
      {
        "title": "模板字面量类型约定名称",
        "objective": "把可用的文字片段组合成有限的事件名。",
        "keyword": "type",
        "paragraphs": [
          "事件名由实体名和动作名组成时，随意的string难以防止拼写错误。模板字面量类型把已知片段组合为合法名称集合。",
          "示例把\"task\"与add、remove组合，EventName因此只有task:add和task:remove两种值。emit只接收这些名称，输出仍由真实函数完成。",
          "模板字面量类型不生成事件系统，也不会把非法运行时文字自动改成合法值。组合成员很多时类型数量会增长，简单有限集合更适合本课场景。",
          "先改为task:remove验证成功，再尝试task:save确认被拒绝。区分运行时模板字符串与类型位置的文字组合。"
        ],
        "example": "type Action = \"add\" | \"remove\";\ntype EventName = `task:${Action}`;\nfunction emit(name: EventName): void { console.log(name); }\nemit(\"task:add\");\n",
        "expectedOutput": "task:add\n",
        "tokens": [
          [
            "模板字面量类型",
            "在类型层组合字符串片段"
          ],
          [
            "联合",
            "每个成员参与组合"
          ],
          [
            "type",
            "定义可复用类型约定"
          ]
        ],
        "quiz": [
          "EventName会自动建立事件监听器吗？",
          [
            "会",
            "不会，它只限制名字",
            "只建立add事件"
          ],
          1,
          "运行机制仍需真实代码。"
        ],
        "tip": "有限命名规则适合类型约束，外部值仍先校验。",
        "practice": [
          "改为发出task:remove。",
          "type Action = \"add\" | \"remove\";\ntype EventName = `task:${Action}`;\nfunction emit(name: EventName): void { console.log(name); }\nemit(\"task:add\");\n",
          "type Action = \"add\" | \"remove\";\ntype EventName = `task:${Action}`;\nfunction emit(name: EventName): void { console.log(name); }\nemit(\"task:remove\");\n",
          "task:remove\n"
        ],
        "check": [
          "把拼错的task:save改为合法的task:add。",
          "type EventName = `task:${\"add\" | \"remove\"}`;\nconst eventName: EventName = \"task:save\";\nconsole.log(eventName);\n",
          "type EventName = `task:${\"add\" | \"remove\"}`;\nconst eventName: EventName = \"task:add\";\nconsole.log(eventName);\n",
          "task:add\n"
        ],
        "write": [
          "用模板字面量类型组合\"book:\"和\"open\"|\"close\"，创建值book:close并输出。",
          "type BookEvent = `book:${\"open\" | \"close\"}`;\nconst eventName: BookEvent = \"book:close\";\nconsole.log(eventName);\n",
          "book:close\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html"
          }
        ]
      }
    ]
  ],
  [
    "复用内置工具类型",
    [
      {
        "title": "Partial 与 Required 的更新约定",
        "objective": "分别表达可局部修改与必须完整提供的对象。",
        "keyword": "Partial",
        "paragraphs": [
          "编辑资料时只提交改变的字段，而创建完整资料时又不能遗漏必填信息。Partial把属性变成可选，Required则移除可选标记。",
          "示例update接收Partial<Profile>，通过对象展开覆盖旧值，只改age也可以保留name。更新规则由函数实现，工具类型本身不合并对象。",
          "Partial是浅层变换，嵌套对象不会自动逐层变可选。若配置允许显式undefined，简单展开也可能覆盖旧值，边界契约需要事先明确。",
          "只更新name、只更新age、传空补丁各试一次。再用Required约束一个原本有可选字段的配置，验证缺字段会被拒绝。"
        ],
        "example": "type Profile = {\n    name: string;\n    age: number;\n};\nfunction update(old: Profile, patch: Partial<Profile>): Profile { return { ...old, ...patch }; }\nconst next = update({ name: \"阿青\", age: 18 }, { age: 19 });\nconsole.log(next.name + \":\" + next.age);\n",
        "expectedOutput": "阿青:19\n",
        "tokens": [
          [
            "Partial<T>",
            "把T的属性变为可选"
          ],
          [
            "Required<T>",
            "移除属性的可选标记"
          ],
          [
            "对象展开",
            "运行时真正完成更新"
          ]
        ],
        "quiz": [
          "Partial会递归让所有嵌套字段可选吗？",
          [
            "会",
            "不会，它是浅层变换",
            "只对数组会"
          ],
          1,
          "内置Partial只映射当前层属性。"
        ],
        "tip": "工具类型表达约定，更新行为仍由函数实现。",
        "practice": [
          "补丁年龄改为20。",
          "type Profile = {\n    name: string;\n    age: number;\n};\nfunction update(old: Profile, patch: Partial<Profile>): Profile { return { ...old, ...patch }; }\nconsole.log(update({ name: \"阿青\", age: 18 }, { age: 19 }).age);\n",
          "type Profile = {\n    name: string;\n    age: number;\n};\nfunction update(old: Profile, patch: Partial<Profile>): Profile { return { ...old, ...patch }; }\nconsole.log(update({ name: \"阿青\", age: 18 }, { age: 20 }).age);\n",
          "20\n"
        ],
        "check": [
          "补丁应覆盖旧值，修复展开顺序。",
          "type Item = {\n    title: string;\n    done: boolean;\n};\nfunction update(old: Item, patch: Partial<Item>): Item { return { ...patch, ...old }; }\nconsole.log(update({ title: \"阅读\", done: false }, { done: true }).done);\n",
          "type Item = {\n    title: string;\n    done: boolean;\n};\nfunction update(old: Item, patch: Partial<Item>): Item { return { ...old, ...patch }; }\nconsole.log(update({ title: \"阅读\", done: false }, { done: true }).done);\n",
          "true\n"
        ],
        "write": [
          "定义Config有可选title与limit；用Required<Config>创建默认值（标题“清单”，上限 5），再用Partial<Config>补丁把limit改为8，输出标题和新上限。",
          "type Config = {\n    title?: string;\n    limit?: number;\n};\nconst defaults: Required<Config> = { title: \"清单\", limit: 5 };\nconst patch: Partial<Config> = { limit: 8 };\nconst next = { ...defaults, ...patch };\nconsole.log(next.title + \":\" + next.limit);\n",
          "清单:8\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html"
          }
        ]
      },
      {
        "title": "Pick、Omit 与 Record",
        "objective": "派生所需字段视图，并为有限键建立完整映射。",
        "keyword": "Pick",
        "paragraphs": [
          "同一条用户记录在不同页面需要不同字段。Pick选出指定键，Omit排除指定键，Record则为一组键约定统一的值类型。",
          "示例从User取name组成PublicUser，公开函数只接收这个视图。另一份Record为open与closed提供文字，缺少任一键都会被类型检查指出。",
          "Omit只影响静态类型，不会在运行时删除password。要真正输出公开数据，必须重新创建只含公开字段的对象，不能把类型缩小当作脱敏。",
          "在本地用JSON.stringify比较原对象与显式构造的公开对象。检查密码字段确实没有输出，理解类型约束与数据投影的区别。"
        ],
        "example": "type User = {\n    name: string;\n    password: string;\n};\ntype PublicUser = Pick<User, \"name\">;\nconst original: User = { name: \"阿青\", password: \"demo-only\" };\nconst visible: PublicUser = { name: original.name };\nconst labels: Record<\"open\" | \"closed\", string> = { open: \"开\", closed: \"关\" };\nconsole.log(visible.name + \":\" + labels.open);\n",
        "expectedOutput": "阿青:开\n",
        "tokens": [
          [
            "Pick",
            "选择字段类型"
          ],
          [
            "Omit",
            "排除字段类型，运行时不删除"
          ],
          [
            "Record",
            "为一组键建立值约定"
          ]
        ],
        "quiz": [
          "Omit<User,\"password\">会删除实际对象的password吗？",
          [
            "会",
            "不会，需要真实投影",
            "会加密密码"
          ],
          1,
          "类型擦除不会修改数据。"
        ],
        "tip": "公开对象要实际重建，不能仅改变类型名称。",
        "practice": [
          "使用closed对应文字。",
          "type User = {\n    name: string;\n    password: string;\n};\nconst visible: Pick<User, \"name\"> = { name: \"阿青\" };\nconst labels: Record<\"open\" | \"closed\", string> = { open: \"开\", closed: \"关\" };\nconsole.log(visible.name + \":\" + labels.open);\n",
          "type User = {\n    name: string;\n    password: string;\n};\nconst visible: Pick<User, \"name\"> = { name: \"阿青\" };\nconst labels: Record<\"open\" | \"closed\", string> = { open: \"开\", closed: \"关\" };\nconsole.log(visible.name + \":\" + labels.closed);\n",
          "阿青:关\n"
        ],
        "check": [
          "公开视图只允许name，移除错误加入的password字段。",
          "type User = {\n    name: string;\n    password: string;\n};\nconst visible: Pick<User, \"name\"> = { name: \"海\", password: \"demo\" };\nconsole.log(JSON.stringify(visible));\n",
          "type User = {\n    name: string;\n    password: string;\n};\nconst visible: Pick<User, \"name\"> = { name: \"海\" };\nconsole.log(JSON.stringify(visible));\n",
          "{\"name\":\"海\"}\n"
        ],
        "write": [
          "从Product的id、title、price中Pick title与price，创建title=\"尺\"、price=3的视图并输出title:price。",
          "type Product = {\n    id: string;\n    title: string;\n    price: number;\n};\nconst view: Pick<Product, \"title\" | \"price\"> = { title: \"尺\", price: 3 };\nconsole.log(view.title + \":\" + view.price);\n",
          "尺:3\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html"
          }
        ]
      },
      {
        "title": "从函数派生参数与返回类型",
        "objective": "让使用者的类型跟随函数签名变化，减少重复定义。",
        "keyword": "ReturnType",
        "paragraphs": [
          "函数已经定义了输入与输出时，另一处手抄相同类型容易不同步。Parameters取得参数元组，ReturnType取得返回类型，Awaited取得等待后的结果类型。",
          "示例从makeItem派生Item，再从Parameters取出参数元组。参数数组可以通过展开传回原函数，返回对象也保持同一份约定。",
          "ReturnType取的是签名中的返回类型，不会调用函数。对重载函数通常取最后一个签名；Awaited只改变类型，也不会实际await任务。",
          "修改makeItem返回字段并观察派生类型的提示。随后对返回Promise的函数组合Awaited<ReturnType<...>>，区分静态派生与实际等待。"
        ],
        "example": "function makeItem(title: string, count: number) { return { title, count }; }\ntype Item = ReturnType<typeof makeItem>;\nconst args: Parameters<typeof makeItem> = [\"纸\", 4];\nconst item: Item = makeItem(...args);\nconsole.log(item.title + \":\" + item.count);\n",
        "expectedOutput": "纸:4\n",
        "tokens": [
          [
            "ReturnType",
            "取得函数返回类型"
          ],
          [
            "Parameters",
            "取得参数元组类型"
          ],
          [
            "Awaited",
            "取得Promise等待后的类型"
          ]
        ],
        "quiz": [
          "ReturnType会执行函数吗？",
          [
            "会执行一次",
            "不会，只读取类型",
            "只执行async函数"
          ],
          1,
          "类型工具不会创建运行结果。"
        ],
        "tip": "派生类型跟随签名，真正结果仍要调用函数取得。",
        "practice": [
          "参数数量改为7。",
          "function makeItem(title: string, count: number) { return { title, count }; }\ntype Item = ReturnType<typeof makeItem>;\nconst args: Parameters<typeof makeItem> = [\"纸\", 4];\nconst item: Item = makeItem(...args);\nconsole.log(item.count);\n",
          "function makeItem(title: string, count: number) { return { title, count }; }\ntype Item = ReturnType<typeof makeItem>;\nconst args: Parameters<typeof makeItem> = [\"纸\", 7];\nconst item: Item = makeItem(...args);\nconsole.log(item.count);\n",
          "7\n"
        ],
        "check": [
          "返回类型的count是number，修复文字赋值。",
          "function makeItem() { return { count: 3 }; }\nconst item: ReturnType<typeof makeItem> = { count: \"5\" };\nconsole.log(item.count + 1);\n",
          "function makeItem() { return { count: 3 }; }\nconst item: ReturnType<typeof makeItem> = { count: 5 };\nconsole.log(item.count + 1);\n",
          "6\n"
        ],
        "write": [
          "async load返回{title:\"海\"}；用Awaited<ReturnType<typeof load>>约定result，在then里赋值并输出title，捕获错误。",
          "async function load() { return { title: \"海\" }; }\ntype Loaded = Awaited<ReturnType<typeof load>>;\nload().then(value => { const result: Loaded = value; console.log(result.title); }).catch(() => console.log(\"失败\"));\n",
          "海\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html"
          }
        ]
      }
    ]
  ],
  [
    "精确配置与有状态对象",
    [
      {
        "title": "as const 与 satisfies",
        "objective": "检查配置符合约定，同时保留有用的字面量信息。",
        "keyword": "satisfies",
        "paragraphs": [
          "配置既要满足共同结构，又常希望保留具体选项。as const让字面量推断更精确并加入只读约定，satisfies检查兼容性而保留表达式推断信息。",
          "示例规定模式只能为compact或wide，配置用as const satisfies检查。mode保持具体的compact，而不是被宽泛string丢失信息。",
          "as const不是运行时冻结，satisfies也不验证服务器传来的JSON。两者都在编译时生效；它们不能替代输入校验与真实的数据保护。",
          "把模式拼成compcat应编译失败，改为wide应通过。再尝试给只读属性重新赋值，理解这里的精确信息与只读限制。"
        ],
        "example": "type Config = {\n    mode: \"compact\" | \"wide\";\n    limit: number;\n};\nconst config = { mode: \"compact\", limit: 5 } as const satisfies Config;\nconsole.log(config.mode + \":\" + config.limit);\n",
        "expectedOutput": "compact:5\n",
        "tokens": [
          [
            "as const",
            "保留字面量并加入只读推断"
          ],
          [
            "satisfies",
            "检查表达式符合目标类型"
          ],
          [
            "静态检查",
            "不生成运行时验证"
          ]
        ],
        "quiz": [
          "satisfies会校验外部JSON的真实内容吗？",
          [
            "会",
            "不会，只做编译期检查",
            "只校验数字"
          ],
          1,
          "外部值仍需运行时守卫。"
        ],
        "tip": "配置兼容与运行时安全要分开验证。",
        "practice": [
          "模式改为wide，上限改为8。",
          "type Config = {\n    mode: \"compact\" | \"wide\";\n    limit: number;\n};\nconst config = { mode: \"compact\", limit: 5 } as const satisfies Config;\nconsole.log(config.mode + \":\" + config.limit);\n",
          "type Config = {\n    mode: \"compact\" | \"wide\";\n    limit: number;\n};\nconst config = { mode: \"wide\", limit: 8 } as const satisfies Config;\nconsole.log(config.mode + \":\" + config.limit);\n",
          "wide:8\n"
        ],
        "check": [
          "修复模式拼写为compact。",
          "type Config = {\n    mode: \"compact\" | \"wide\";\n};\nconst config = { mode: \"compcat\" } as const satisfies Config;\nconsole.log(config.mode);\n",
          "type Config = {\n    mode: \"compact\" | \"wide\";\n};\nconst config = { mode: \"compact\" } as const satisfies Config;\nconsole.log(config.mode);\n",
          "compact\n"
        ],
        "write": [
          "定义Status=\"todo\"|\"done\"，用satisfies Record<Status,string>建立todo=\"待办\"、done=\"完成\"映射，输出done。",
          "type Status = \"todo\" | \"done\";\nconst labels = { todo: \"待办\", done: \"完成\" } satisfies Record<Status, string>;\nconsole.log(labels.done);\n",
          "完成\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html"
          }
        ]
      },
      {
        "title": "类字段与可见性",
        "objective": "让对象维护自身状态，并通过公开方法执行受约束操作。",
        "keyword": "class",
        "paragraphs": [
          "一个计数器既保存数值，又控制如何更新。TypeScript类可以声明字段类型与可见性，把外部应该调用的方法和内部细节区分开。",
          "示例用private保存value，只通过add和current公开行为。构造器初始化字段，strictPropertyInitialization能够检查某些遗漏初始化的问题。",
          "TypeScript的private主要是静态访问限制，不是运行时保密机制；需要运行时私有字段时使用JavaScript的#字段。protected则允许子类访问。",
          "创建两个实例分别add，确认状态独立。再在本地直接读取private字段，观察编译错误，避免把访问约定与数据加密混淆。"
        ],
        "example": "class Counter {\n    private value: number;\n    constructor(start: number) { this.value = start; }\n    add(): void { this.value += 1; }\n    current(): number { return this.value; }\n}\nconst counter = new Counter(2);\ncounter.add();\nconsole.log(counter.current());\n",
        "expectedOutput": "3\n",
        "tokens": [
          [
            "private",
            "在类型检查中限制外部访问"
          ],
          [
            "constructor",
            "初始化实例字段"
          ],
          [
            "protected",
            "允许类与子类访问"
          ]
        ],
        "quiz": [
          "TS private意味着字段内容已加密吗？",
          [
            "是",
            "不是，它主要约束静态访问",
            "只加密number"
          ],
          1,
          "访问控制不是加密。"
        ],
        "tip": "公开行为管理状态，字段在构造器中真实初始化。",
        "practice": [
          "初始值改为6，加一次后输出。",
          "class Counter {\n    private value: number;\n    constructor(start: number) { this.value = start; }\n    add(): void { this.value += 1; }\n    current(): number { return this.value; }\n}\nconst counter = new Counter(2);\ncounter.add();\nconsole.log(counter.current());\n",
          "class Counter {\n    private value: number;\n    constructor(start: number) { this.value = start; }\n    add(): void { this.value += 1; }\n    current(): number { return this.value; }\n}\nconst counter = new Counter(6);\ncounter.add();\nconsole.log(counter.current());\n",
          "7\n"
        ],
        "check": [
          "应通过公开current方法读取，修复直接读取private字段。",
          "class Counter {\n    private value = 4;\n    current(): number { return this.value; }\n}\nconsole.log(new Counter().value);\n",
          "class Counter {\n    private value = 4;\n    current(): number { return this.value; }\n}\nconsole.log(new Counter().current());\n",
          "4\n"
        ],
        "write": [
          "写Wallet类，private balance:number在构造器接收初值；public total()返回余额，验证初值30。",
          "class Wallet {\n    private balance: number;\n    constructor(start: number) { this.balance = start; }\n    public total(): number { return this.balance; }\n}\nconsole.log(new Wallet(30).total());\n",
          "30\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/classes.html"
          }
        ]
      },
      {
        "title": "泛型类保存同类数据",
        "objective": "让容器类保留其中元素类型，并处理查找缺失。",
        "keyword": "class",
        "paragraphs": [
          "同一种容器既想保存文字，又想保存数字时，可把元素类型提升为类的类型参数。每个实例选择自己的T，方法就能持续保持这个约定。",
          "示例Store<T>保存T数组，add只接收T，first返回T或undefined。Store<string>因此不能随意加入number，取出后仍保留string信息。",
          "泛型参数在运行时被擦除，不能直接用T作为构造器或类型判断。空容器仍然可能没有首项，泛型并不会保证数据存在。",
          "创建文字和数字两个实例，验证各自输入。对空实例调用first再处理undefined，确认缺失路径已经建模。"
        ],
        "example": "class Store<T> {\n    private items: T[] = [];\n    add(item: T): void { this.items.push(item); }\n    first(): T | undefined { return this.items[0]; }\n}\nconst store = new Store<string>();\nstore.add(\"海\");\nconsole.log(store.first() ?? \"空\");\n",
        "expectedOutput": "海\n",
        "tokens": [
          [
            "Store<T>",
            "实例级元素类型参数"
          ],
          [
            "T[]",
            "存储相同约定的元素"
          ],
          [
            "T | undefined",
            "空容器的读取结果"
          ]
        ],
        "quiz": [
          "Store<string>能直接add(3)吗？",
          [
            "能自动变文字",
            "不能，参数类型不符",
            "只有第一次能"
          ],
          1,
          "实例已约定元素为string。"
        ],
        "tip": "类型参数保存关联，容器是否为空仍需检查。",
        "practice": [
          "存储文字改为\"山\"。",
          "class Store<T> {\n    private items: T[] = [];\n    add(item: T): void { this.items.push(item); }\n    first(): T | undefined { return this.items[0]; }\n}\nconst store = new Store<string>();\nstore.add(\"海\");\nconsole.log(store.first() ?? \"空\");\n",
          "class Store<T> {\n    private items: T[] = [];\n    add(item: T): void { this.items.push(item); }\n    first(): T | undefined { return this.items[0]; }\n}\nconst store = new Store<string>();\nstore.add(\"山\");\nconsole.log(store.first() ?? \"空\");\n",
          "山\n"
        ],
        "check": [
          "数字容器应加入数值5，修复字符串。",
          "class Store<T> {\n    private items: T[] = [];\n    add(item: T): void { this.items.push(item); }\n    first(): T | undefined { return this.items[0]; }\n}\nconst store = new Store<number>();\nstore.add(\"5\");\nconsole.log(store.first() ?? 0);\n",
          "class Store<T> {\n    private items: T[] = [];\n    add(item: T): void { this.items.push(item); }\n    first(): T | undefined { return this.items[0]; }\n}\nconst store = new Store<number>();\nstore.add(5);\nconsole.log(store.first() ?? 0);\n",
          "5\n"
        ],
        "write": [
          "创建Box<T>，构造器保存private value:T，get()返回T；用Box<boolean>(true)并输出get()。",
          "class Box<T> {\n    constructor(private value: T) { }\n    get(): T { return this.value; }\n}\nconst box = new Box<boolean>(true);\nconsole.log(box.get());\n",
          "true\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html"
          }
        ]
      }
    ]
  ],
  [
    "编译配置与异步工程起步",
    [
      {
        "title": "模块导出与仅类型导入",
        "objective": "通过明确导出组织函数与类型，并在本地编译多文件。",
        "keyword": "export",
        "paragraphs": [
          "文件有了export或import就成为模块，内部名字不再自然共享到其他模块。运行函数和类型约定可以一起设计，但类型导入不会生成运行时值。",
          "在线示例在单文件中导出Item和label并调用它。真正跨文件import放在本地实验，避免假设在线环境已经存在一个没有提供的源文件。",
          "import type仅供类型检查，不能把导入的类型当作运行时构造器。模块解析、输出格式与Node运行方式要一致，不能只改文件扩展名碰运气。",
          "本地按实验保存两个文件，用明确的CommonJS编译选项输出，再用Node运行。删除导出名字应使导入编译失败，证明两个文件真实连接。"
        ],
        "example": "export type Item = {\n    title: string;\n    count: number;\n};\nexport function label(item: Item): string { return item.title + \":\" + item.count; }\nconsole.log(label({ title: \"纸\", count: 4 }));\n",
        "expectedOutput": "纸:4\n",
        "tokens": [
          [
            "export",
            "公开模块成员"
          ],
          [
            "import type",
            "只导入类型信息"
          ],
          [
            "模块",
            "文件之间通过接口连接"
          ]
        ],
        "quiz": [
          "import type导入的接口能直接new吗？",
          [
            "能",
            "不能，运行时没有这个值",
            "只在浏览器能"
          ],
          1,
          "类型信息在编译后被擦除。"
        ],
        "tip": "先让两个真实文件编译运行，再调整模块模式。",
        "practice": [
          "导出函数的输入数量改为9。",
          "export type Item = {\n    title: string;\n    count: number;\n};\nexport function label(item: Item): string { return item.title + \":\" + item.count; }\nconsole.log(label({ title: \"纸\", count: 4 }));\n",
          "export type Item = {\n    title: string;\n    count: number;\n};\nexport function label(item: Item): string { return item.title + \":\" + item.count; }\nconsole.log(label({ title: \"纸\", count: 9 }));\n",
          "纸:9\n"
        ],
        "check": [
          "导出的label应读取title，修复字段拼写。",
          "export type Item = {\n    title: string;\n};\nexport function label(item: Item): string { return item.titel; }\nconsole.log(label({ title: \"海\" }));\n",
          "export type Item = {\n    title: string;\n};\nexport function label(item: Item): string { return item.title; }\nconsole.log(label({ title: \"海\" }));\n",
          "海\n"
        ],
        "write": [
          "导出Point类型x与y都是number，再导出sum(point)返回两者和，输出{x:3,y:8}结果。",
          "export type Point = {\n    x: number;\n    y: number;\n};\nexport function sum(point: Point): number { return point.x + point.y; }\nconsole.log(sum({ x: 3, y: 8 }));\n",
          "11\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/modules.html"
          }
        ],
        "lab": {
          "title": "本地两个TypeScript模块",
          "steps": [
            "新建空文件夹，保存item.ts：export type Item = { title: string }; export function label(item: Item): string { return item.title; }",
            "同目录保存main.ts：import { label } from \"./item\"; import type { Item } from \"./item\"; const item: Item = { title: \"海\" }; console.log(label(item));",
            "执行tsc --strict --target ES2020 --module commonjs --outDir out item.ts main.ts，再执行node out/main.js，应输出海。空文件夹不要位于带type:module的项目内；网页不提供这些额外文件。"
          ],
          "verify": "真实的跨文件导出、值导入、类型导入编译并运行成功；在线只验证单文件导出示例。"
        }
      },
      {
        "title": "strict 与空值检查",
        "objective": "用严格编译暴露缺失值，并通过真实分支消除风险。",
        "keyword": "undefined",
        "paragraphs": [
          "严格模式是一组类型检查选项，可以发现隐式any、未处理空值和某些未初始化字段。它提升检查力度，但不会把运行环境变成自动校验器。",
          "示例findTitle明确可能返回undefined，调用处先判断再转大写。查询不存在的id走未找到分支，避免对空缺直接调用字符串方法。",
          "用 --strict 检查程序时，可能为 undefined 的结果要先判断，再当作文字使用。",
          "用找到与未找到两种id分别验证，再临时移除判断看strict编译错误。不要用感叹号非空断言掩盖本来会缺失的数据。"
        ],
        "example": "function findTitle(id: number): string | undefined { return id === 1 ? \"sea\" : undefined; }\nconst title = findTitle(2);\nconsole.log(title === undefined ? \"未找到\" : title.toUpperCase());\n",
        "expectedOutput": "未找到\n",
        "tokens": [
          [
            "--strict",
            "开启一组严格类型检查"
          ],
          [
            "undefined",
            "本题缺失返回值"
          ],
          [
            "缩小范围",
            "分支验证后安全使用"
          ]
        ],
        "quiz": [
          "title 的类型是 string | undefined，什么时候可以调用 title.toUpperCase()？",
          [
            "只要已经调用过查找函数",
            "在已排除 undefined 的分支里",
            "只要在变量名后加上感叹号"
          ],
          1,
          "查找可能失败。先单独处理未找到的情况，另一条路径里才一定有文字。"
        ],
        "tip": "把编号 1 和 2 分别代进去，先写下 findTitle 返回的值，再选要执行的分支。",
        "practice": [
          "查询id改为1，应输出SEA。",
          "function findTitle(id: number): string | undefined { return id === 1 ? \"sea\" : undefined; }\nconst title = findTitle(2);\nconsole.log(title === undefined ? \"未找到\" : title.toUpperCase());\n",
          "function findTitle(id: number): string | undefined { return id === 1 ? \"sea\" : undefined; }\nconst title = findTitle(1);\nconsole.log(title === undefined ? \"未找到\" : title.toUpperCase());\n",
          "SEA\n"
        ],
        "check": [
          "未找到时输出\"空\"，修复直接调用toUpperCase。",
          "function findTitle(id: number): string | undefined { return id === 1 ? \"sea\" : undefined; }\nconst title = findTitle(8);\nconsole.log(title.toUpperCase());\n",
          "function findTitle(id: number): string | undefined { return id === 1 ? \"sea\" : undefined; }\nconst title = findTitle(8);\nconsole.log(title === undefined ? \"空\" : title.toUpperCase());\n",
          "空\n"
        ],
        "write": [
          "写lookup(key)返回number|undefined：key为a时返回3，否则undefined。读取b，缺失时用??默认0并输出。",
          "function lookup(key: string): number | undefined { return key === \"a\" ? 3 : undefined; }\nconsole.log(lookup(\"b\") ?? 0);\n",
          "0\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/tsconfig/strict.html"
          }
        ],
        "lab": {
          "title": "明确使用严格编译选项",
          "steps": [
            "将示例保存为main.ts，在空目录执行tsc --strict --target ES2020 --module commonjs main.ts，再用node main.js核对输出。",
            "临时把最后一行改为console.log(title.toUpperCase())，再次执行同一编译命令，应提示title可能为undefined；不要运行之前残留的main.js来当作新代码成功。",
            "恢复完整分支，执行tsc --strict --noEmitOnError --target ES2020 --module commonjs main.ts，通过后再运行。"
          ],
          "verify": "记录真正使用的编译命令、缺失检查的错误，以及恢复后重新编译的输出；不推断在线服务已开启相同选项。"
        }
      },
      {
        "title": "async 的类型与失败分支",
        "objective": "为异步数据约定Promise结果，同时安全处理未知错误。",
        "keyword": "await",
        "paragraphs": [
          "async函数把结果包装成Promise，因此返回类型要描述未来的结果。Promise<T>表示成功得到T，不表示错误分支也一定是某一种Error。",
          "示例load返回Promise<Item>，main等待后读取title。catch中的error按unknown处理，先用instanceof Error缩小，再读取message。",
          "静态返回类型不能保证真实网络JSON符合Item，外部数据仍应解码。不要忘记等待，也不要只写成功分支却让拒绝变成未处理的Promise。",
          "分别调用成功与失败版本，检查两种输出。当前示例用确定的本地Promise，不依赖网络连接，不把它伪装成已访问真实接口。"
        ],
        "example": "type Item = {\n    title: string;\n};\nasync function load(): Promise<Item> { return { title: \"远行\" }; }\nasync function main(): Promise<void> { try {\n    const item = await load();\n    console.log(item.title);\n}\ncatch (error: unknown) {\n    console.log(error instanceof Error ? error.message : \"失败\");\n} }\nmain().catch(() => console.log(\"意外失败\"));\n",
        "expectedOutput": "远行\n",
        "tokens": [
          [
            "Promise<Item>",
            "成功时得到Item"
          ],
          [
            "await",
            "等待成功结果或抛出拒绝原因"
          ],
          [
            "unknown错误",
            "读取message前先缩小范围"
          ]
        ],
        "quiz": [
          "Promise<Item>能保证拒绝原因一定是Error吗？",
          [
            "能",
            "不能，仍要检查",
            "只保证字符串"
          ],
          1,
          "JavaScript可以拒绝任意值。"
        ],
        "tip": "类型描述成功值，未知失败仍需守卫处理。",
        "practice": [
          "加载结果标题改为\"起点\"。",
          "type Item = {\n    title: string;\n};\nasync function load(): Promise<Item> { return { title: \"远行\" }; }\nasync function main(): Promise<void> { const item = await load(); console.log(item.title); }\nmain().catch(() => console.log(\"失败\"));\n",
          "type Item = {\n    title: string;\n};\nasync function load(): Promise<Item> { return { title: \"起点\" }; }\nasync function main(): Promise<void> { const item = await load(); console.log(item.title); }\nmain().catch(() => console.log(\"失败\"));\n",
          "起点\n"
        ],
        "check": [
          "先等待Promise再读取title，修复直接访问Promise字段。",
          "async function load(): Promise<{\n    title: string;\n}> { return { title: \"海\" }; }\nasync function main(): Promise<void> { const item = load(); console.log(item.title); }\nmain().catch(() => console.log(\"失败\"));\n",
          "async function load(): Promise<{\n    title: string;\n}> { return { title: \"海\" }; }\nasync function main(): Promise<void> { const item = await load(); console.log(item.title); }\nmain().catch(() => console.log(\"失败\"));\n",
          "海\n"
        ],
        "write": [
          "写async main，在try中await拒绝Error(\"离线\")，catch将错误作为unknown并检查instanceof Error后输出message。",
          "async function main(): Promise<void> { try {\n    await Promise.reject(new Error(\"离线\"));\n}\ncatch (error: unknown) {\n    console.log(error instanceof Error ? error.message : \"失败\");\n} }\nmain().catch(() => console.log(\"意外失败\"));\n",
          "离线\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/more-on-functions.html"
          }
        ]
      }
    ]
  ],
  [
    "组合成可信的数据应用",
    [
      {
        "title": "综合实践：解码未知JSON",
        "objective": "从unknown开始逐字段验证，得到可信业务对象。",
        "keyword": "is",
        "paragraphs": [
          "接口返回JSON并不等于返回可信的业务对象。先把解析结果放在unknown中，再验证非null对象、必需字段和具体值范围，才能交给后续函数。",
          "示例isSession确认对象拥有title和minutes，分别检查字符串、数值、有限性与非负。通过守卫后，编译器才允许把结果当作Session。",
          "typeof null也是object，因此必须显式排除null。JSON格式错误与业务字段错误属于不同阶段，解析本身可能抛错，需要在外层捕获。",
          "验证正常对象、负数分钟、文字分钟与null。每条被拒绝的数据都要有明确理由，不使用as Session直接绕过真实校验。"
        ],
        "example": "type Session = {\n    title: string;\n    minutes: number;\n};\nfunction isSession(value: unknown): value is Session {\n    return typeof value === \"object\"\n        && value !== null\n        && \"title\" in value\n        && typeof value.title === \"string\"\n        && \"minutes\" in value\n        && typeof value.minutes === \"number\"\n        && Number.isFinite(value.minutes)\n        && value.minutes >= 0;\n}\nconst raw: unknown = JSON.parse(`{\"title\":\"阅读\",\"minutes\":20}`);\nconsole.log(isSession(raw) ? raw.title + \":\" + raw.minutes : \"无效\");\n",
        "expectedOutput": "阅读:20\n",
        "tokens": [
          [
            "unknown",
            "边界处不信任外部结构"
          ],
          [
            "value is Session",
            "校验通过后缩小范围"
          ],
          [
            "in",
            "先确认字段存在再读取"
          ]
        ],
        "quiz": [
          "typeof value === \"object\"足以排除null吗？",
          [
            "足够",
            "不足，null也得到object",
            "只需检查标题"
          ],
          1,
          "对象校验必须处理null。"
        ],
        "tip": "先排null与检查字段，再检查类型和业务范围。",
        "practice": [
          "输入分钟数改为35。",
          "type Session = {\n    title: string;\n    minutes: number;\n};\nfunction isSession(value: unknown): value is Session {\n    return typeof value === \"object\"\n        && value !== null\n        && \"title\" in value\n        && typeof value.title === \"string\"\n        && \"minutes\" in value\n        && typeof value.minutes === \"number\"\n        && Number.isFinite(value.minutes)\n        && value.minutes >= 0;\n}\nconst raw: unknown = JSON.parse(`{\"title\":\"阅读\",\"minutes\":20}`);\nconsole.log(isSession(raw) ? raw.title + \":\" + raw.minutes : \"无效\");\n",
          "type Session = {\n    title: string;\n    minutes: number;\n};\nfunction isSession(value: unknown): value is Session {\n    return typeof value === \"object\"\n        && value !== null\n        && \"title\" in value\n        && typeof value.title === \"string\"\n        && \"minutes\" in value\n        && typeof value.minutes === \"number\"\n        && Number.isFinite(value.minutes)\n        && value.minutes >= 0;\n}\nconst raw: unknown = JSON.parse(`{\"title\":\"阅读\",\"minutes\":35}`);\nconsole.log(isSession(raw) ? raw.title + \":\" + raw.minutes : \"无效\");\n",
          "阅读:35\n"
        ],
        "check": [
          "非负分钟守卫应拒绝-5，补上范围条件。",
          "function isMinutes(value: unknown): value is number { return typeof value === \"number\" && Number.isFinite(value); }\nconsole.log(isMinutes(-5));\n",
          "function isMinutes(value: unknown): value is number { return typeof value === \"number\" && Number.isFinite(value) && value >= 0; }\nconsole.log(isMinutes(-5));\n",
          "false\n"
        ],
        "write": [
          "写isProduct守卫，要求非null对象、name为非空字符串、price为有限非负数。验证{name:\"笔\",price:3}与{name:\"纸\",price:-1}，输出true和false。",
          "type Product = {\n    name: string;\n    price: number;\n};\nfunction isProduct(value: unknown): value is Product {\n    return typeof value === \"object\"\n        && value !== null\n        && \"name\" in value\n        && typeof value.name === \"string\"\n        && value.name.trim().length > 0\n        && \"price\" in value\n        && typeof value.price === \"number\"\n        && Number.isFinite(value.price)\n        && value.price >= 0;\n}\nconsole.log(isProduct({ name: \"笔\", price: 3 }));\nconsole.log(isProduct({ name: \"纸\", price: -1 }));\n",
          "true\nfalse\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
          }
        ]
      },
      {
        "title": "综合实践：不可变状态归约",
        "objective": "用判别联合驱动状态变化，并保留旧状态便于验证。",
        "keyword": "readonly",
        "paragraphs": [
          "任务工具需要添加与完成等不同动作。用联合定义动作，用归约函数根据当前状态和动作计算下一状态，界面或命令行只负责把动作传进来。",
          "示例State是只读数组，add动作返回展开后的新数组，clear返回空数组。旧状态保持原样，因此可以同时检查新旧长度。",
          "readonly不深度冻结对象，包含对象时仍需给内部字段合适的约束。没有改变的情况可返回原状态，但不能在原数组上push再声称不可变。",
          "连续应用两个add与一个clear，记录每步长度。比较旧数组与新数组的内容，确认输出来自正确状态演变而不是共享副作用。"
        ],
        "example": "type State = readonly string[];\ntype Action = {\n    kind: \"add\";\n    title: string;\n} | {\n    kind: \"clear\";\n};\nfunction reduce(state: State, action: Action): State { return action.kind === \"add\" ? [...state, action.title] : []; }\nconst before: State = [\"阅读\"];\nconst after = reduce(before, { kind: \"add\", title: \"练习\" });\nconsole.log(after.join(\"、\"));\nconsole.log(before.length);\n",
        "expectedOutput": "阅读、练习\n1\n",
        "tokens": [
          [
            "readonly",
            "禁止通过State引用修改数组"
          ],
          [
            "判别联合",
            "每个动作携带需要的数据"
          ],
          [
            "归约函数",
            "从旧状态与动作得到新状态"
          ]
        ],
        "quiz": [
          "不可变更新应当？",
          [
            "直接push旧数组",
            "返回新数组保留旧状态",
            "只改类型名"
          ],
          1,
          "必须让运行时行为也遵守约定。"
        ],
        "tip": "同时验证新状态和旧状态，才能发现共享修改。",
        "practice": [
          "添加标题改为\"复盘\"。",
          "type State = readonly string[];\ntype Action = {\n    kind: \"add\";\n    title: string;\n} | {\n    kind: \"clear\";\n};\nfunction reduce(state: State, action: Action): State { return action.kind === \"add\" ? [...state, action.title] : []; }\nconsole.log(reduce([\"阅读\"], { kind: \"add\", title: \"练习\" }).join(\"、\"));\n",
          "type State = readonly string[];\ntype Action = {\n    kind: \"add\";\n    title: string;\n} | {\n    kind: \"clear\";\n};\nfunction reduce(state: State, action: Action): State { return action.kind === \"add\" ? [...state, action.title] : []; }\nconsole.log(reduce([\"阅读\"], { kind: \"add\", title: \"复盘\" }).join(\"、\"));\n",
          "阅读、复盘\n"
        ],
        "check": [
          "clear应返回空数组，修复返回旧状态。",
          "type State = readonly string[];\ntype Action = {\n    kind: \"add\";\n    title: string;\n} | {\n    kind: \"clear\";\n};\nfunction reduce(state: State, action: Action): State { return action.kind === \"add\" ? [...state, action.title] : state; }\nconsole.log(reduce([\"整理\"], { kind: \"clear\" }).length);\n",
          "type State = readonly string[];\ntype Action = {\n    kind: \"add\";\n    title: string;\n} | {\n    kind: \"clear\";\n};\nfunction reduce(state: State, action: Action): State { return action.kind === \"add\" ? [...state, action.title] : []; }\nconsole.log(reduce([\"整理\"], { kind: \"clear\" }).length);\n",
          "0\n"
        ],
        "write": [
          "写remove(state:readonly string[],title:string)返回filter后的新数组，从[\"海\",\"山\"]移除海，输出结果并输出原长度。",
          "function remove(state: readonly string[], title: string): readonly string[] { return state.filter(item => item !== title); }\nconst before: readonly string[] = [\"海\", \"山\"];\nconsole.log(remove(before, \"海\").join(\"、\"));\nconsole.log(before.length);\n",
          "山\n2\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/object-types.html"
          }
        ]
      },
      {
        "title": "综合项目：类型安全的汇总报告",
        "objective": "组合边界检查、明确类型与纯函数，生成可核对的统计报告。",
        "keyword": "function",
        "paragraphs": [
          "最终的小工具从一批未知记录开始，校验每条数据后再汇总。数据边界、业务计算和展示分开，能让每一步都有可解释的验收结果。",
          "示例用守卫筛出已完成且分钟合法的Session，再交给total函数累计，最后输出有效条数和总分钟。无效与未完成记录都不会污染结果。",
          "类型检查不会知道业务是否该排除未完成项目，必须把done条件真实写进计算。过滤无效记录也是一种产品决定，正式导入还可能需要报告拒绝原因。",
          "手算每条记录的去留与合计，再测试空列表、负数和文字分钟。为total([])等于0留下断言，修改实现后重新执行，保留真实结果。"
        ],
        "example": "type Session = {\n    minutes: number;\n    done: boolean;\n};\nfunction isSession(value: unknown): value is Session {\n    return typeof value === \"object\"\n        && value !== null\n        && \"minutes\" in value\n        && typeof value.minutes === \"number\"\n        && Number.isFinite(value.minutes)\n        && value.minutes >= 0\n        && \"done\" in value\n        && typeof value.done === \"boolean\";\n}\nfunction total(items: readonly Session[]): number {\n    return items\n        .filter(item => item.done)\n        .reduce((sum, item) => sum + item.minutes, 0);\n}\nconst raw: unknown[] = [{ minutes: 20, done: true }, { minutes: -2, done: true }, { minutes: 30, done: false }];\nconst valid = raw.filter(isSession);\nconsole.log(valid.length + \":\" + total(valid));\nif (total([]) !== 0)\n    throw new Error(\"空列表错误\");\n",
        "expectedOutput": "2:20\n",
        "tokens": [
          [
            "类型守卫",
            "把未知记录验证为业务类型"
          ],
          [
            "readonly参数",
            "汇总不应改变输入"
          ],
          [
            "断言",
            "为边界结果留下可重复检查"
          ]
        ],
        "quiz": [
          "已通过结构校验但done为false的记录应怎样？",
          [
            "计入已完成时长",
            "由业务函数排除",
            "强行改成true"
          ],
          1,
          "类型正确与业务应计入是不同判断。"
        ],
        "tip": "先校验结构与范围，再执行业务规则并验证边界。",
        "practice": [
          "新增已完成15分钟，合法条数为3，完成时长为35。",
          "type Session = {\n    minutes: number;\n    done: boolean;\n};\nfunction total(items: readonly Session[]): number {\n    return items\n        .filter(item => item.done)\n        .reduce((sum, item) => sum + item.minutes, 0);\n}\nconst valid: Session[] = [{ minutes: 20, done: true }, { minutes: 30, done: false }];\nconsole.log(valid.length + \":\" + total(valid));\n",
          "type Session = {\n    minutes: number;\n    done: boolean;\n};\nfunction total(items: readonly Session[]): number {\n    return items\n        .filter(item => item.done)\n        .reduce((sum, item) => sum + item.minutes, 0);\n}\nconst valid: Session[] = [{ minutes: 20, done: true }, { minutes: 30, done: false }, { minutes: 15, done: true }];\nconsole.log(valid.length + \":\" + total(valid));\n",
          "3:35\n"
        ],
        "check": [
          "不能累计未完成记录，补齐筛选，输出12。",
          "type Session = {\n    minutes: number;\n    done: boolean;\n};\nfunction total(items: readonly Session[]): number { return items.reduce((sum, item) => sum + item.minutes, 0); }\nconsole.log(total([{ minutes: 12, done: true }, { minutes: 40, done: false }]));\n",
          "type Session = {\n    minutes: number;\n    done: boolean;\n};\nfunction total(items: readonly Session[]): number {\n    return items\n        .filter(item => item.done)\n        .reduce((sum, item) => sum + item.minutes, 0);\n}\nconsole.log(total([{ minutes: 12, done: true }, { minutes: 40, done: false }]));\n",
          "12\n"
        ],
        "write": [
          "定义Line的price与count均为number，写amount(items:readonly Line[])汇总price*count；用3×2与5×1验证输出11，并断言空列表为0。",
          "type Line = {\n    price: number;\n    count: number;\n};\nfunction amount(items: readonly Line[]): number { return items.reduce((sum, item) => sum + item.price * item.count, 0); }\nconsole.log(amount([{ price: 3, count: 2 }, { price: 5, count: 1 }]));\nif (amount([]) !== 0)\n    throw new Error(\"空列表错误\");\n",
          "11\n"
        ],
        "sources": [
          {
            "title": "TypeScript 官方文档",
            "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
          }
        ],
        "lab": {
          "title": "把报告保存成可重复运行的小项目",
          "steps": [
            "在空文件夹保存main.ts，复制本课完整示例。执行tsc --strict --noEmitOnError --target ES2020 --module commonjs --outDir out main.ts，再执行node out/main.js，应输出2:20且没有断言异常。",
            "为raw增加null、{minutes:\"20\",done:true}与{minutes:15,done:true}，前两条被拒绝，后一条计入；应输出3:35。记录每项为什么通过或拒绝。",
            "给total添加独立检查：if(total([{minutes:5,done:true},{minutes:9,done:false}])!==5) throw new Error(\"业务条件错误\"); 故意移除done筛选，确认检查失败，再恢复。"
          ],
          "verify": "严格编译、数据校验、业务合计和失败检查均在本地实际执行；网页的参考输出不代替你的项目运行记录。"
        }
      }
    ]
  ]
];
