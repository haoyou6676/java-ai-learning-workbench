// Platform-authored lessons; snippets formatted offline with the TypeScript 5.6 printer.
import { javascriptProjectLessons } from './javascript-project.js';
export const javascriptCore = [
  [
    "值、空缺与作用域",
    [
      {
        "title": "显式转换与有效数字",
        "objective": "将文字转换成数字，并拒绝不能参与计算的输入。",
        "keyword": "Number",
        "paragraphs": [
          "输入框与文件中的数量经常先以文字出现。Number(\"12\") 得到数字 12，随后才能可靠地做数量运算；字符串相加则可能把两段文字接在一起。",
          "示例先转换，再用 Number.isFinite 判断它是不是有限数值，只有通过检查才加上额外数量。无法转换的文字得到 NaN，它不是一个正常的计算结果。",
          "Number(\"\") 和只含空白的字符串会变成 0，因此必填输入还应先用 trim 检查。这里的数据固定且非空，不把“成功转换”误认为全部业务规则都已满足。",
          "先试正常数字，再试 \"abc\"、空白和负数，分别观察转换与业务校验。输出正确之外，还要说清一个输入在哪一步被拒绝。"
        ],
        "example": "const value = Number(\"12\");\nconsole.log(Number.isFinite(value) ? value + 3 : \"无效\");\n",
        "expectedOutput": "15\n",
        "tokens": [
          [
            "Number(text)",
            "显式转换文字"
          ],
          [
            "NaN",
            "无效的数值结果"
          ],
          [
            "Number.isFinite",
            "只接受有限的number"
          ]
        ],
        "quiz": [
          "Number(\"abc\") 的结果应如何处理？",
          [
            "当作0直接用",
            "用有限数值检查拒绝",
            "与NaN用===比较"
          ],
          1,
          "NaN不等于自身，Number.isFinite可以拒绝它。"
        ],
        "tip": "先转换并检查，再做计算；必填文字另查空白。",
        "practice": [
          "库存文字改为18，再增加2。",
          "const count = Number(\"12\");\nconsole.log(Number.isFinite(count) ? count + 2 : \"无效\");\n",
          "const count = Number(\"18\");\nconsole.log(Number.isFinite(count) ? count + 2 : \"无效\");\n",
          "20\n"
        ],
        "check": [
          "票价是文字7，修复拼接导致的72。",
          "const price = \"7\";\nconsole.log(price + 2);\n",
          "const price = Number(\"7\");\nconsole.log(price + 2);\n",
          "9\n"
        ],
        "write": [
          "将重量文字\"2.5\"转换为数字，有限时乘4，否则输出\"无效\"。",
          "const weight = Number(\"2.5\");\nconsole.log(Number.isFinite(weight) ? weight * 4 : \"无效\");\n",
          "10\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      },
      {
        "title": "空值合并与可选链",
        "objective": "区分缺失值与合法的0，并安全读取可能缺失的字段。",
        "keyword": "??",
        "paragraphs": [
          "订单数量可以是0，也可能完全没有填写。这两种情况不同：0是明确的数值，undefined或null才表示本题的空缺。用??只为空缺提供默认值。",
          "示例从对象的可选配置读取limit。?.在左侧为null或undefined时停止并得到undefined，接下来的??才接上默认数值。",
          "||会把0、空字符串和false也视为需要替换，未必符合业务。可选链也不会验证字段的类型，更不会让一个尚未声明的变量变得可读取。",
          "分别检查limit为0、为5、配置缺失这三种输入。预期应依次保留0、保留5、使用默认值，而不是只验证有值的情况。"
        ],
        "example": "const order = { config: { limit: 0 } };\nconsole.log(order.config?.limit ?? 10);\n",
        "expectedOutput": "0\n",
        "tokens": [
          [
            "?.",
            "仅在null或undefined处短路"
          ],
          [
            "??",
            "仅为空缺补默认值"
          ],
          [
            "0",
            "零也能表达明确的限制，例如不允许再添加。"
          ]
        ],
        "quiz": [
          "0 ?? 10 得到什么？",
          [
            "10",
            "undefined",
            "0"
          ],
          2,
          "空值合并保留0。"
        ],
        "tip": "先明确什么叫缺失，再选择??或业务判断。",
        "practice": [
          "取消配置，让默认上限变为8。",
          "const order = {};\nconsole.log(order.config?.limit ?? 10);\n",
          "const order = {};\nconsole.log(order.config?.limit ?? 8);\n",
          "8\n"
        ],
        "check": [
          "免费运费为0，修复被默认运费覆盖的问题。",
          "const fee = 0;\nconsole.log(fee || 6);\n",
          "const fee = 0;\nconsole.log(fee ?? 6);\n",
          "0\n"
        ],
        "write": [
          "profile没有nickname时，安全读取并输出默认名字\"访客\"。",
          "const profile = {};\nconsole.log(profile.nickname ?? \"访客\");\n",
          "访客\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      },
      {
        "title": "块级作用域与临时变量",
        "objective": "把循环内部的数据与外部状态分开。",
        "keyword": "let",
        "paragraphs": [
          "同一段程序可能同时需要总金额和本轮金额。用花括号围出的块限制临时变量的可见范围，可以避免把局部计算意外带到后面的逻辑。",
          "示例外层total保持100，内层用同名let创建独立绑定。先输出内部的20，离开花括号后再输出外部的100，两个变量没有互相覆盖。",
          "内层不写let而直接赋值，就会更新外层绑定。let和const声明前存在暂时性死区，不能因为在同一个块中就提前读取。",
          "沿执行顺序给每个变量画上所在花括号。把一个声明移到块外再运行，观察输出变化，确认自己理解的是可见范围而不是名字。"
        ],
        "example": "let total = 100;\n{\n    let total = 20;\n    console.log(total);\n}\nconsole.log(total);\n",
        "expectedOutput": "20\n100\n",
        "tokens": [
          [
            "let",
            "在当前块创建绑定"
          ],
          [
            "{ }",
            "为let和const划定块作用域"
          ],
          [
            "遮蔽",
            "内层同名绑定遮住外层"
          ]
        ],
        "quiz": [
          "内层let total会更新外层total吗？",
          [
            "不会，是两个绑定",
            "一定会",
            "只会更新一次"
          ],
          0,
          "同名并不代表同一个绑定。"
        ],
        "tip": "创建临时绑定要声明；更新外层状态不要重复声明。",
        "practice": [
          "把内部试算值改为35，外部仍为100。",
          "let total = 100;\n{\n    let total = 20;\n    console.log(total);\n}\nconsole.log(total);\n",
          "let total = 100;\n{\n    let total = 35;\n    console.log(total);\n}\nconsole.log(total);\n",
          "35\n100\n"
        ],
        "check": [
          "局部试算不应覆盖余额50；修复后输出5再输出50。",
          "let balance = 50;\n{\n    balance = 5;\n    console.log(balance);\n}\nconsole.log(balance);\n",
          "let balance = 50;\n{\n    let balance = 5;\n    console.log(balance);\n}\nconsole.log(balance);\n",
          "5\n50\n"
        ],
        "write": [
          "外部温度18，块内另建同名温度22，先输出内部再输出外部。",
          "let temperature = 18;\n{\n    let temperature = 22;\n    console.log(temperature);\n}\nconsole.log(temperature);\n",
          "22\n18\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      }
    ]
  ],
  [
    "把函数作为工具",
    [
      {
        "title": "箭头函数、默认值与剩余参数",
        "objective": "用简洁函数处理可变数量的数值参数。",
        "keyword": "=>",
        "paragraphs": [
          "同一个计算可能收到两个数，也可能收到五个数。剩余参数把这些实际参数收成数组；默认参数则为没有传入或传入undefined的位置提供值。",
          "示例的factor默认是2，...values收集后面的数。箭头函数先把值映射成翻倍结果，再用join组织输出；调用时传入3会覆盖默认倍数。",
          "箭头函数写表达式时可以直接返回，改成花括号块后需要return。默认值不会替换null或0；剩余参数必须位于形参列表末尾。",
          "验证空列表、显式倍数和undefined倍数。预计空列表得到空文字，undefined启用默认值，0则真正把每项乘成0。"
        ],
        "example": "const scale = (factor = 2, ...values) => values.map(value => value * factor).join(\",\");\nconsole.log(scale(undefined, 2, 4));\n",
        "expectedOutput": "4,8\n",
        "tokens": [
          [
            "=>",
            "创建箭头函数"
          ],
          [
            "factor = 2",
            "未传值时使用2"
          ],
          [
            "...values",
            "把第一个数之后的所有输入收成数组。"
          ]
        ],
        "quiz": [
          "箭头函数改成{ value * 2; }后会自动返回吗？",
          [
            "会",
            "不会，需要return",
            "只能返回文字"
          ],
          1,
          "块形式需要显式return。"
        ],
        "tip": "分清剩余参数的数组和调用时的多个参数。",
        "practice": [
          "倍数改为3，处理2和4。",
          "const scale = (factor = 2, ...values) => values.map(value => value * factor).join(\",\");\nconsole.log(scale(undefined, 2, 4));\n",
          "const scale = (factor = 2, ...values) => values.map(value => value * factor).join(\",\");\nconsole.log(scale(3, 2, 4));\n",
          "6,12\n"
        ],
        "check": [
          "修复块形式缺少返回值的问题。",
          "const double = value => { value * 2; };\nconsole.log(double(7));\n",
          "const double = value => { return value * 2; };\nconsole.log(double(7));\n",
          "14\n"
        ],
        "write": [
          "用箭头函数 add 和剩余参数接收任意数量的数字，在函数里用 for...of 累加并返回总和。输出 add(3,5,7)。",
          "const add = (...values) => {\n  let sum = 0;\n  for (const value of values) sum += value;\n  return sum;\n};\nconsole.log(add(3, 5, 7));\n",
          "15\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"
          }
        ]
      },
      {
        "title": "回调与闭包中的独立状态",
        "objective": "让函数保留自己的状态，而不是共享一个全局计数。",
        "keyword": "function",
        "paragraphs": [
          "两个练习器各自统计尝试次数时，不能共用一个全局数字。外层函数每次调用创建新的局部状态，再返回一个能够访问它的函数，这就是本课的闭包。",
          "示例创建从0开始的counter。每次调用返回函数时，它先更新捕获的count再交回新值，所以两次结果分别为1和2。",
          "闭包保留的是变量的访问关系，不是创建时的一张数值照片。把count移到外层函数之外，会让原本独立的实例互相影响。",
          "另建第二个counter，交替调用两者，确认状态各自增长。作为回调传递时写函数本身，只有需要立即计算结果时才加调用括号。"
        ],
        "example": "function createCounter(start) {\n    let count = start;\n    return function () { count += 1; return count; };\n}\nconst counter = createCounter(0);\nconsole.log(counter());\nconsole.log(counter());\n",
        "expectedOutput": "1\n2\n",
        "tokens": [
          [
            "闭包",
            "外层函数结束后，里面的函数依然能读写创建时用到的变量。"
          ],
          [
            "return function",
            "返回函数而非执行结果"
          ],
          [
            "count",
            "每次外层调用各自创建的状态"
          ]
        ],
        "quiz": [
          "每次调用createCounter创建的count是？",
          [
            "全局共享",
            "永远不变",
            "分别独立"
          ],
          2,
          "count在每次外层调用时创建。"
        ],
        "tip": "状态放在工厂函数内部，返回的函数才会各自独立。",
        "practice": [
          "从10开始，连续调用两次。",
          "function createCounter(start) { let count = start; return function () { count += 1; return count; }; }\nconst counter = createCounter(0);\nconsole.log(counter());\nconsole.log(counter());\n",
          "function createCounter(start) { let count = start; return function () { count += 1; return count; }; }\nconst counter = createCounter(10);\nconsole.log(counter());\nconsole.log(counter());\n",
          "11\n12\n"
        ],
        "check": [
          "修复每次调用都重置为0的记分器。",
          "function createScore() { return function () { let score = 0; score += 2; return score; }; }\nconst add = createScore();\nadd();\nconsole.log(add());\n",
          "function createScore() { let score = 0; return function () { score += 2; return score; }; }\nconst add = createScore();\nadd();\nconsole.log(add());\n",
          "4\n"
        ],
        "write": [
          "写createPrefix(prefix)，返回一个接收name并拼接prefix+name的函数。用前缀\"书：\"与名字\"海\"输出。",
          "function createPrefix(prefix) { return function (name) { return prefix + name; }; }\nconst label = createPrefix(\"书：\");\nconsole.log(label(\"海\"));\n",
          "书：海\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"
          }
        ]
      },
      {
        "title": "this 与绑定方法",
        "objective": "在把对象方法交给别处调用时保留接收对象。",
        "keyword": "bind",
        "paragraphs": [
          "对象的方法需要读取对象自己的字段，但把方法单独取出来后，调用形式发生了变化，this未必还是原来的对象。这个问题常出现在事件回调与定时回调。",
          "示例将label方法用bind绑定到book，得到新函数show。之后直接调用show，也会使用book的title，而不依赖调用处提供接收对象。",
          "普通函数的this取决于调用方式；箭头函数捕获外层this，不能靠bind改成另一个接收者。不要把两个规则混为一谈。",
          "先运行book.label()，再运行绑定后的show()。修改book.title再调用show，确认绑定的是对象，而不是标题字符串的旧副本。"
        ],
        "example": "const book = { title: \"山海\", label() { return this.title; } };\nconst show = book.label.bind(book);\nconsole.log(show());\n",
        "expectedOutput": "山海\n",
        "tokens": [
          [
            "this",
            "普通方法调用时的接收对象"
          ],
          [
            "bind(book)",
            "得到一个新函数，调用时用 book 作为 this。"
          ],
          [
            "book.label()",
            "按这种写法调用，方法里的 this 就是 book。"
          ]
        ],
        "quiz": [
          "bind会立即执行原方法吗？",
          [
            "会",
            "不会，它返回新函数",
            "只执行一半"
          ],
          1,
          "之后调用绑定函数才执行原方法。"
        ],
        "tip": "需要传递方法时，先决定它是否依赖this。",
        "practice": [
          "把书名改为\"远行\"，仍通过绑定函数输出。",
          "const book = { title: \"山海\", label() { return this.title; } };\nconst show = book.label.bind(book);\nconsole.log(show());\n",
          "const book = { title: \"远行\", label() { return this.title; } };\nconst show = book.label.bind(book);\nconsole.log(show());\n",
          "远行\n"
        ],
        "check": [
          "show需要独立调用，修复丢失的接收对象。",
          "\"use strict\";\nconst user = { name: \"阿青\", label() { return this.name; } };\nconst show = user.label;\nconsole.log(show());\n",
          "\"use strict\";\nconst user = { name: \"阿青\", label() { return this.name; } };\nconst show = user.label.bind(user);\nconsole.log(show());\n",
          "阿青\n"
        ],
        "write": [
          "建立price为8、count为3的cart对象及total方法，绑定方法后独立调用，输出总价。",
          "const cart = { price: 8, count: 3, total() { return this.price * this.count; } };\nconst calculate = cart.total.bind(cart);\nconsole.log(calculate());\n",
          "24\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind"
          }
        ]
      }
    ]
  ],
  [
    "数组中的查找、变换与汇总",
    [
      {
        "title": "map 与 reduce 分步计算",
        "objective": "将每条记录换算后汇总，并处理空数组。",
        "keyword": "reduce",
        "paragraphs": [
          "一份清单需要同时做逐项换算与总量统计时，可以先map得到新清单，再reduce汇总。这样每一步的输入与输出都容易单独检查。",
          "示例把每项数量乘单价，再让reduce从0开始累计。回调接收累计值和当前项，返回下一轮的累计值；最后得到一个数值。",
          "给reduce显式初值0，空数组也能得到0；不提供初值时，空数组会报错。map返回新数组，但其中引用的对象不一定已被深复制。",
          "打印中间的costs检查逐项金额，再核对最终和。补测空数组，确认0来自正确的规则，而不是碰巧写死的结果。"
        ],
        "example": "const counts = [2, 3, 1];\nconst costs = counts.map(count => count * 5);\nconsole.log(costs.reduce((sum, cost) => sum + cost, 0));\n",
        "expectedOutput": "30\n",
        "tokens": [
          [
            "map",
            "逐项转换并返回新数组"
          ],
          [
            "reduce",
            "把上一轮的结果和这一项合起来，最后交回一个结果。"
          ],
          [
            "0",
            "从零开始计入第一笔。"
          ]
        ],
        "quiz": [
          "有初值0的求和reduce遇到空数组会？",
          [
            "报错",
            "返回0",
            "返回undefined"
          ],
          1,
          "没有元素时直接返回初值。"
        ],
        "tip": "先检查转换结果，再检查累计规则与初值。",
        "practice": [
          "单价改为7，数量保持2、3、1。",
          "const costs = [2, 3, 1].map(count => count * 5);\nconsole.log(costs.reduce((sum, cost) => sum + cost, 0));\n",
          "const costs = [2, 3, 1].map(count => count * 7);\nconsole.log(costs.reduce((sum, cost) => sum + cost, 0));\n",
          "42\n"
        ],
        "check": [
          "空购物车应为0，修复没有初值的累计。",
          "const prices = [];\nconsole.log(prices.reduce((sum, price) => sum + price));\n",
          "const prices = [];\nconsole.log(prices.reduce((sum, price) => sum + price, 0));\n",
          "0\n"
        ],
        "write": [
          "把[10,20,30]的分钟数分别减去5，再用reduce求和。",
          "const values = [10, 20, 30].map(value => value - 5);\nconsole.log(values.reduce((sum, value) => sum + value, 0));\n",
          "45\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      },
      {
        "title": "find、some 与 every",
        "objective": "根据所需结果选择查找单项、任意满足或全部满足。",
        "keyword": "find",
        "paragraphs": [
          "问题不同，合适的数组方法也不同：需要找到第一条记录用find，需要判断有没有用some，需要判断是否全部符合用every。",
          "示例查找第一件库存为0的商品。find返回商品对象，再读取name；如果没有找到则得到undefined，因此用可选链与默认提醒处理。",
          "every对空数组返回true，some对空数组返回false。若业务要求至少有一项且全部通过，需要另外检查长度，不能误读空数组结果。",
          "把缺货项放在第二个位置，再移除全部缺货项，分别验证找到与未找到的分支。还可用some核对是否存在缺货，二者的返回类型不同。"
        ],
        "example": "const items = [{ name: \"笔\", stock: 2 }, { name: \"纸\", stock: 0 }];\nconst item = items.find(item => item.stock === 0);\nconsole.log(item?.name ?? \"库存充足\");\n",
        "expectedOutput": "纸\n",
        "tokens": [
          [
            "find",
            "返回第一项或undefined"
          ],
          [
            "some",
            "是否至少一项符合"
          ],
          [
            "every",
            "是否每一项符合"
          ]
        ],
        "quiz": [
          "find找不到元素时返回？",
          [
            "空数组",
            "false",
            "undefined"
          ],
          2,
          "find返回的是单项，不是筛选后的数组。"
        ],
        "tip": "先确定需要元素、列表还是布尔值。",
        "practice": [
          "改为查找第一件库存大于0的商品。",
          "const items = [{ name: \"笔\", stock: 2 }, { name: \"纸\", stock: 0 }];\nconsole.log(items.find(item => item.stock === 0)?.name ?? \"没有\");\n",
          "const items = [{ name: \"笔\", stock: 2 }, { name: \"纸\", stock: 0 }];\nconsole.log(items.find(item => item.stock > 0)?.name ?? \"没有\");\n",
          "笔\n"
        ],
        "check": [
          "查找分数不少于90的首项，修复遗漏等于90的情况。",
          "const scores = [70, 90, 95];\nconsole.log(scores.find(score => score > 90));\n",
          "const scores = [70, 90, 95];\nconsole.log(scores.find(score => score >= 90));\n",
          "90\n"
        ],
        "write": [
          "在[12,18,7]中用find找出第一个小于10的年龄；未找到时输出\"没有\"。",
          "console.log([12, 18, 7].find(age => age < 10) ?? \"没有\");\n",
          "7\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      },
      {
        "title": "数值排序与浅复制",
        "objective": "在保留原清单的同时按数值排列副本。",
        "keyword": "sort",
        "paragraphs": [
          "原始记录需要保留录入顺序，展示时又想按数值排序。先用展开语法复制数组，再对副本sort，可以让两个用途同时成立。",
          "示例复制[10,2,30]，比较器a-b让较小数值排在前面。第一行输出排序结果，第二行确认原数组顺序没有变化。",
          "sort默认按字符串比较，因此10可能排在2前面；sort还会直接改动它接收的数组。展开复制只复制一层，内部对象仍可共享。",
          "同时比较排序结果与原数组，不只看最终展示。若元素是对象，改副本的对象属性后检查原数组，理解浅复制的边界。"
        ],
        "example": "const values = [10, 2, 30];\nconst ordered = [...values].sort((a, b) => a - b);\nconsole.log(ordered.join(\",\"));\nconsole.log(values.join(\",\"));\n",
        "expectedOutput": "2,10,30\n10,2,30\n",
        "tokens": [
          [
            "...values",
            "浅复制元素到新数组"
          ],
          [
            "sort",
            "原地排序接收的数组"
          ],
          [
            "a - b",
            "数值升序比较器"
          ]
        ],
        "quiz": [
          "sort()不传比较器时主要按什么比较？",
          [
            "字符串顺序",
            "数值大小",
            "数组长度"
          ],
          0,
          "数值排序应提供比较器。"
        ],
        "tip": "保留原顺序要先复制，数值排序要传比较器。",
        "practice": [
          "改为数值降序，原数组保持不变。",
          "const values = [10, 2, 30];\nconsole.log([...values].sort((a, b) => a - b).join(\",\"));\nconsole.log(values.join(\",\"));\n",
          "const values = [10, 2, 30];\nconsole.log([...values].sort((a, b) => b - a).join(\",\"));\nconsole.log(values.join(\",\"));\n",
          "30,10,2\n10,2,30\n"
        ],
        "check": [
          "把[12,3,20]按数值升序，修复字典序。",
          "console.log([12, 3, 20].sort().join(\",\"));\n",
          "console.log([12, 3, 20].sort((a, b) => a - b).join(\",\"));\n",
          "3,12,20\n"
        ],
        "write": [
          "复制[9,1,5]后升序输出，再输出原数组的首项证明没有改动。",
          "const ranks = [9, 1, 5];\nconsole.log([...ranks].sort((a, b) => a - b).join(\",\"));\nconsole.log(ranks[0]);\n",
          "1,5,9\n9\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      }
    ]
  ],
  [
    "常用数据格式与集合",
    [
      {
        "title": "字符串清理与正则检查",
        "objective": "清除输入边缘空白，并校验完整编号格式。",
        "keyword": "test",
        "paragraphs": [
          "人工录入的编号可能带空格，也可能夹入不允许的字符。trim负责去掉两端空白，正则表达式负责判断清理后的整体格式。",
          "示例规定编号由大写B和三位数字组成。^限定开头，$限定结尾，[0-9]{3}要求三位数字，test返回是否符合。",
          "没有首尾锚点时，较长文字中包含一个合法片段也可能通过。本课不使用g标志，避免有状态的lastIndex影响重复test结果。",
          "测试B007、B07、XB007和尾部空白。先预测trim后的文字，再核对正则判断，区分清理规则和格式规则。"
        ],
        "example": "const code = \" B007 \".trim();\nconsole.log(/^B[0-9]{3}$/.test(code));\n",
        "expectedOutput": "true\n",
        "tokens": [
          [
            "trim",
            "返回去除两端空白的新字符串"
          ],
          [
            "^ 与 $",
            "限定整个输入"
          ],
          [
            "test",
            "检查是否匹配正则"
          ]
        ],
        "quiz": [
          "去掉^和$会带来什么风险？",
          [
            "自动忽略大小写",
            "不再支持数字",
            "只匹配到片段也可能通过"
          ],
          2,
          "校验完整输入要限定边界。"
        ],
        "tip": "清理空白之后，再校验完整字符串。",
        "practice": [
          "合法前缀改为C，输入为C125。",
          "const code = \"C125\".trim();\nconsole.log(/^B[0-9]{3}$/.test(code));\n",
          "const code = \"C125\".trim();\nconsole.log(/^C[0-9]{3}$/.test(code));\n",
          "true\n"
        ],
        "check": [
          "XB007不能通过B加三位数字的整体检查。",
          "console.log(/B[0-9]{3}/.test(\"XB007\"));\n",
          "console.log(/^B[0-9]{3}$/.test(\"XB007\"));\n",
          "false\n"
        ],
        "write": [
          "校验座位号\" A12 \"，规则为A加两位数字，先trim再test。",
          "const seat = \" A12 \".trim();\nconsole.log(/^A[0-9]{2}$/.test(seat));\n",
          "true\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions"
          }
        ]
      },
      {
        "title": "Map 计数与 Set 去重",
        "objective": "使用集合表达唯一值，并用键值表累计出现次数。",
        "keyword": "Map",
        "paragraphs": [
          "普通清单保留重复项，Set只保留不同值，Map则把每个键与一个值关联起来。统计投票时，可以把选项作为键，把次数作为值。",
          "示例逐项读取red、blue、red，用get读旧次数，缺失时从0开始，再用set存回新次数。Set的size同时给出不同颜色的数量。",
          "Map的键可以是对象，但两个内容相同的新对象仍是不同键；Set也不会按照对象字段自动去重。遍历顺序遵循插入顺序。",
          "增加一个red后，次数应增加，独特颜色数不变。再增加green，两者才分别变化，用这样的对照理解计数和去重。"
        ],
        "example": "const colors = [\"red\", \"blue\", \"red\"];\nconst counts = new Map();\nfor (const color of colors)\n    counts.set(color, (counts.get(color) ?? 0) + 1);\nconsole.log(counts.get(\"red\"));\nconsole.log(new Set(colors).size);\n",
        "expectedOutput": "2\n2\n",
        "tokens": [
          [
            "Map",
            "把任意键关联到值"
          ],
          [
            "get 与 set",
            "读取和更新键值"
          ],
          [
            "Set",
            "保留唯一值的集合"
          ]
        ],
        "quiz": [
          "Map里未写入的键，get返回什么？",
          [
            "0",
            "undefined",
            "空Map"
          ],
          1,
          "需要默认计数时可用??0。"
        ],
        "tip": "不存在的计数先变为0，再加1写回。",
        "practice": [
          "输入增加一个red，统计red次数与独特数。",
          "const colors = [\"red\", \"blue\", \"red\"];\nconst counts = new Map();\nfor (const color of colors)\n    counts.set(color, (counts.get(color) ?? 0) + 1);\nconsole.log(counts.get(\"red\"));\nconsole.log(new Set(colors).size);\n",
          "const colors = [\"red\", \"blue\", \"red\", \"red\"];\nconst counts = new Map();\nfor (const color of colors)\n    counts.set(color, (counts.get(color) ?? 0) + 1);\nconsole.log(counts.get(\"red\"));\nconsole.log(new Set(colors).size);\n",
          "3\n2\n"
        ],
        "check": [
          "修复第一次累计时undefined加1的问题。",
          "const counts = new Map();\ncounts.set(\"A\", counts.get(\"A\") + 1);\nconsole.log(counts.get(\"A\"));\n",
          "const counts = new Map();\ncounts.set(\"A\", (counts.get(\"A\") ?? 0) + 1);\nconsole.log(counts.get(\"A\"));\n",
          "1\n"
        ],
        "write": [
          "统计[\"周一\",\"周二\",\"周一\"]的次数，用Map输出周一的计数。",
          "const days = new Map();\nfor (const day of [\"周一\", \"周二\", \"周一\"])\n    days.set(day, (days.get(day) ?? 0) + 1);\nconsole.log(days.get(\"周一\"));\n",
          "2\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections"
          }
        ]
      },
      {
        "title": "JSON 的解析与结构校验",
        "objective": "把JSON文字还原为数据，并单独核对业务字段。",
        "keyword": "JSON",
        "paragraphs": [
          "保存和传输记录时通常先把数据变成JSON文字。JSON.parse恢复值，JSON.stringify产生文字；它们并不自动保证记录符合某个业务结构。",
          "示例解析包含count的对象，再检查count是不是数值。只有形状符合约定才做加法，否则返回无效提醒，这一步不能由parse代替。",
          "JSON属性名和字符串必须使用双引号，格式错误会抛异常。函数、undefined、循环引用等也不能按普通对象的全部能力来保存。",
          "分别尝试合法数值、合法JSON但count为文字、非法JSON三种输入。它们对应业务成功、结构拒绝和解析失败三个不同阶段。"
        ],
        "example": "const data = JSON.parse(\"{\\\"count\\\":3}\");\nconsole.log(typeof data.count === \"number\" ? data.count + 1 : \"无效\");\n",
        "expectedOutput": "4\n",
        "tokens": [
          [
            "JSON.parse",
            "从JSON文字解析值"
          ],
          [
            "JSON.stringify",
            "把可表示的数据转成JSON"
          ],
          [
            "typeof",
            "解析后仍要检查字段类型"
          ]
        ],
        "quiz": [
          "JSON.parse成功能证明字段类型正确吗？",
          [
            "能",
            "只对数字能",
            "不能"
          ],
          2,
          "合法JSON也可能不符合业务结构。"
        ],
        "tip": "解析格式与校验结构是两件事，缺一不可。",
        "practice": [
          "把数量改为8，输出加1结果。",
          "const data = JSON.parse(\"{\\\"count\\\":3}\");\nconsole.log(typeof data.count === \"number\" ? data.count + 1 : \"无效\");\n",
          "const data = JSON.parse(\"{\\\"count\\\":8}\");\nconsole.log(typeof data.count === \"number\" ? data.count + 1 : \"无效\");\n",
          "9\n"
        ],
        "check": [
          "数量是文字，应拒绝而不是拼出31。",
          "const data = JSON.parse(\"{\\\"count\\\":\\\"3\\\"}\");\nconsole.log(data.count + 1);\n",
          "const data = JSON.parse(\"{\\\"count\\\":\\\"3\\\"}\");\nconsole.log(typeof data.count === \"number\" ? data.count + 1 : \"无效\");\n",
          "无效\n"
        ],
        "write": [
          "解析JSON数组[2,4,6]，用Array.isArray确认是数组后输出长度，否则输出0。",
          "const data = JSON.parse(\"[2,4,6]\");\nconsole.log(Array.isArray(data) ? data.length : 0);\n",
          "3\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON"
          }
        ]
      }
    ]
  ],
  [
    "对象、原型与类",
    [
      {
        "title": "解构、展开与自有属性",
        "objective": "复制对象并明确区分自己的字段与继承字段。",
        "keyword": "Object",
        "paragraphs": [
          "修改一份配置而保留原配置时，可以用对象展开生成新对象，再覆盖需要改变的字段。解构则把关心的属性取出，减少重复的点号读取。",
          "示例保留base的字段，在副本中把count改为5，再用Object.entries逐项读取键值。hasOwn用来确认一个字段是否直接属于该对象。",
          "对象展开是浅复制，内部对象仍可能共享；后写的同名属性覆盖前面的值。in还会查原型链，不能替代“自有属性”的判断。",
          "打印原count与副本count，再检查缺失字段。修改嵌套对象后比较两份数据，可以直观看到浅复制的限制。"
        ],
        "example": "const base = { name: \"笔\", count: 2 };\nconst copy = { ...base, count: 5 };\nconst { name } = copy;\nconsole.log(name + \":\" + copy.count);\nconsole.log(Object.hasOwn(copy, \"count\"));\nconsole.log(Object.entries(copy).length);\n",
        "expectedOutput": "笔:5\ntrue\n2\n",
        "tokens": [
          [
            "{ ...base }",
            "把对象自己能列举出来的属性复制到新对象中。"
          ],
          [
            "解构",
            "按属性名取出值，存进变量。如 const {name} = item。"
          ],
          [
            "Object.hasOwn",
            "检查直接拥有的属性"
          ]
        ],
        "quiz": [
          "{count:5,...base}中的count由谁决定？",
          [
            "前面的5",
            "后写的base.count",
            "随机"
          ],
          1,
          "后面的同名属性覆盖前面。"
        ],
        "tip": "覆盖字段放在展开之后，复制的深度要讲清。",
        "practice": [
          "把副本数量改为8，原对象仍为2。",
          "const base = { count: 2 };\nconst copy = { ...base, count: 5 };\nconsole.log(copy.count);\nconsole.log(Object.hasOwn(copy, \"count\"));\n",
          "const base = { count: 2 };\nconst copy = { ...base, count: 8 };\nconsole.log(copy.count);\nconsole.log(Object.hasOwn(copy, \"count\"));\n",
          "8\ntrue\n"
        ],
        "check": [
          "复制后覆盖数量为9，修复展开顺序，保留自有字段检查。",
          "const base = { count: 2 };\nconst copy = { count: 9, ...base };\nconsole.log(copy.count);\nconsole.log(Object.hasOwn(copy, \"count\"));\n",
          "const base = { count: 2 };\nconst copy = { ...base, count: 9 };\nconsole.log(copy.count);\nconsole.log(Object.hasOwn(copy, \"count\"));\n",
          "9\ntrue\n"
        ],
        "write": [
          "用Object.entries遍历{a:2,b:3}，输出a=2和b=3，每项一行。",
          "for (const [key, value] of Object.entries({ a: 2, b: 3 }))\n    console.log(key + \"=\" + value);\n",
          "a=2\nb=3\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects"
          }
        ]
      },
      {
        "title": "原型链中的属性查找",
        "objective": "观察对象如何委托原型读取公共行为。",
        "keyword": "Object.create",
        "paragraphs": [
          "多个对象需要共享方法时，原型可以提供共同的查找来源。对象读取属性时先查自己，找不到才沿原型继续，不是把所有字段复制到自己身上。",
          "示例以shared为原型创建item。item有自己的name，label来自shared；调用item.label()时，方法里的this仍是item。",
          "写入同名属性通常会在当前对象上遮蔽原型值；删除自有属性后，继承值可能再次可见。不要修改全局内建原型来迁就一段业务代码。",
          "用Object.hasOwn核对name和label，再读取label的结果。这样既验证行为，也验证共享方法的位置，而不是只凭输出猜对象结构。"
        ],
        "example": "const shared = { label() { return \"物品:\" + this.name; } };\nconst item = Object.create(shared);\nitem.name = \"纸\";\nconsole.log(item.label());\nconsole.log(Object.hasOwn(item, \"label\"));\n",
        "expectedOutput": "物品:纸\nfalse\n",
        "tokens": [
          [
            "Object.create",
            "创建以指定对象为原型的对象"
          ],
          [
            "原型链",
            "缺失属性继续向上查找"
          ],
          [
            "hasOwn",
            "区分自有和继承"
          ]
        ],
        "quiz": [
          "从原型找到的方法被item调用时，this是？",
          [
            "shared",
            "item",
            "字符串"
          ],
          1,
          "接收对象由调用形式决定。"
        ],
        "tip": "先查自有属性，再查原型；共享不等于复制。",
        "practice": [
          "把物品名改为尺，观察继承方法结果。",
          "const shared = { label() { return \"物品:\" + this.name; } };\nconst item = Object.create(shared);\nitem.name = \"纸\";\nconsole.log(item.label());\n",
          "const shared = { label() { return \"物品:\" + this.name; } };\nconst item = Object.create(shared);\nitem.name = \"尺\";\nconsole.log(item.label());\n",
          "物品:尺\n"
        ],
        "check": [
          "要求读取原型中的默认费率2，修复自身错误遮蔽值。",
          "const base = { rate: 2 };\nconst item = Object.create(base);\nitem.rate = 8;\nconsole.log(item.rate);\n",
          "const base = { rate: 2 };\nconst item = Object.create(base);\nconsole.log(item.rate);\n",
          "2\n"
        ],
        "write": [
          "以{kind:\"book\"}为原型创建item，增加自有title=\"海\"，输出kind与title。",
          "const item = Object.create({ kind: \"book\" });\nitem.title = \"海\";\nconsole.log(item.kind + \":\" + item.title);\n",
          "book:海\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain"
          }
        ]
      },
      {
        "title": "类、构造与继承",
        "objective": "用类组织实例状态，并通过super复用基础行为。",
        "keyword": "class",
        "paragraphs": [
          "当一类记录既保存状态又提供操作，可以用class把两者放在一个可读的结构里。constructor接收初始数据，new创建各自独立的实例。",
          "示例Counter保存value并提供add。子类StepCounter调用super建立基础状态，再覆写add，把基础加1改为一次加2。",
          "class建立在JavaScript原型机制上，不是另一套独立的对象系统。子类构造器在访问this之前必须先调用super；继承只用于确有相同语义的关系。",
          "建立两个实例分别修改，确认它们的value互不影响。再比较基础类与子类一次add的结果，验证覆写发生的位置。"
        ],
        "example": "class Counter {\n    constructor(value) { this.value = value; }\n    add() { this.value += 1; return this.value; }\n}\nclass StepCounter extends Counter {\n    add() { super.add(); return super.add(); }\n}\nconsole.log(new StepCounter(3).add());\n",
        "expectedOutput": "5\n",
        "tokens": [
          [
            "class",
            "组织实例及公共方法"
          ],
          [
            "constructor",
            "初始化新实例"
          ],
          [
            "extends 与 super",
            "继承并调用基础行为"
          ]
        ],
        "quiz": [
          "new两次得到的实例value默认共享吗？",
          [
            "共享同一变量",
            "分别保存实例字段",
            "只能创建一个实例"
          ],
          1,
          "this.value是每个实例各自的字段。"
        ],
        "tip": "覆写方法调用两次基础add，状态和返回值都增加2。",
        "practice": [
          "初始值改为8，按示例覆写方式输出。",
          "class Counter {\n    constructor(value) { this.value = value; }\n    add() { this.value += 1; return this.value; }\n}\nclass StepCounter extends Counter {\n    add() { super.add(); return super.add(); }\n}\nconsole.log(new StepCounter(3).add());\n",
          "class Counter {\n    constructor(value) { this.value = value; }\n    add() { this.value += 1; return this.value; }\n}\nclass StepCounter extends Counter {\n    add() { super.add(); return super.add(); }\n}\nconsole.log(new StepCounter(8).add());\n",
          "10\n"
        ],
        "check": [
          "构造时应保存传入余额，修复被固定为0的问题。",
          "class Wallet {\n    constructor(balance) { this.balance = 0; }\n    total() { return this.balance; }\n}\nconsole.log(new Wallet(25).total());\n",
          "class Wallet {\n    constructor(balance) { this.balance = balance; }\n    total() { return this.balance; }\n}\nconsole.log(new Wallet(25).total());\n",
          "25\n"
        ],
        "write": [
          "创建Rectangle类，构造器接收width和height，area方法返回面积，验证4乘6。",
          "class Rectangle {\n    constructor(width, height) { this.width = width; this.height = height; }\n    area() { return this.width * this.height; }\n}\nconsole.log(new Rectangle(4, 6).area());\n",
          "24\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes"
          }
        ]
      }
    ]
  ],
  [
    "边界、时间与迭代",
    [
      {
        "title": "抛出错误与恢复流程",
        "objective": "在数据不合法时停止正常计算，并给出可验证的错误分支。",
        "keyword": "try",
        "paragraphs": [
          "把错误值继续传下去会制造难以追踪的结果。函数可以在边界处throw一个Error，调用者用try/catch决定如何提醒或恢复。",
          "示例先检查数量是否为负数。负数触发Error，正常返回被中止，流程进入catch输出固定提醒，最后finally输出检查结束。",
          "catch不应该把所有故障悄悄伪装成成功。finally适合清理，但在里面return或throw会覆盖之前的结果，本课只观察它总会执行。",
          "分别试正数、0和负数，确认成功路径与失败路径。保留原始错误供调试，向使用者显示的提醒则可按情境另行组织。"
        ],
        "example": "function cost(count) { if (count < 0)\n    throw new Error(\"数量不能为负\"); return count * 4; }\ntry {\n    console.log(cost(-1));\n}\ncatch (error) {\n    console.log(error.message);\n}\nfinally {\n    console.log(\"检查结束\");\n}\n",
        "expectedOutput": "数量不能为负\n检查结束\n",
        "tokens": [
          [
            "throw",
            "中断正常路径并抛出错误"
          ],
          [
            "try/catch",
            "捕获并处理本次错误"
          ],
          [
            "finally",
            "无论结果如何都执行清理"
          ]
        ],
        "quiz": [
          "try内throw后还会继续正常return吗？",
          [
            "会",
            "不会，转交错误处理",
            "只有数字会"
          ],
          1,
          "throw会退出当前正常执行路径。"
        ],
        "tip": "失败分支要测试，不把错误变成假成功。",
        "practice": [
          "改为有效数量3，应输出12后结束。",
          "function cost(count) { if (count < 0)\n    throw new Error(\"数量不能为负\"); return count * 4; }\ntry {\n    console.log(cost(-1));\n}\ncatch (error) {\n    console.log(error.message);\n}\nfinally {\n    console.log(\"检查结束\");\n}\n",
          "function cost(count) { if (count < 0)\n    throw new Error(\"数量不能为负\"); return count * 4; }\ntry {\n    console.log(cost(3));\n}\ncatch (error) {\n    console.log(error.message);\n}\nfinally {\n    console.log(\"检查结束\");\n}\n",
          "12\n检查结束\n"
        ],
        "check": [
          "负年龄应被拒绝，修复条件写反的问题。",
          "function check(age) { if (age >= 0)\n    throw new Error(\"无效年龄\"); return \"有效\"; }\ntry {\n    console.log(check(-2));\n}\ncatch (error) {\n    console.log(error.message);\n}\n",
          "function check(age) { if (age < 0)\n    throw new Error(\"无效年龄\"); return \"有效\"; }\ntry {\n    console.log(check(-2));\n}\ncatch (error) {\n    console.log(error.message);\n}\n",
          "无效年龄\n"
        ],
        "write": [
          "在try内解析非法JSON \"{\"，捕获错误并输出\"格式错误\"。",
          "try {\n    JSON.parse(\"{\");\n}\ncatch (error) {\n    console.log(\"格式错误\");\n}\n",
          "格式错误\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling"
          }
        ]
      },
      {
        "title": "固定时区的日期计算",
        "objective": "使用确定的UTC日期避免环境时区改变练习结果。",
        "keyword": "Date",
        "paragraphs": [
          "提醒与日志需要时间，但当前时间和本机时区会让同一练习输出不同。教学验证使用明确的UTC时间，先把表示方式确定下来再计算。",
          "示例从带Z的ISO文字创建日期，用getTime取毫秒，加上一天对应的毫秒数，最后toISOString输出UTC形式的完整时间。",
          "本课的24小时是固定时长，不等同于所有地区的“下一个当地日历日”，夏令时可能让本地一天不是24小时。月序号等日期API也有不同约定。",
          "跨月与跨年各试一个输入，再检查输出是否仍带Z。业务按当地日期展示时需要明确时区，不能悄悄采用服务器的默认设置。"
        ],
        "example": "const start = new Date(\"2026-12-31T00:00:00Z\");\nconst next = new Date(start.getTime() + 24 * 60 * 60 * 1000);\nconsole.log(next.toISOString());\n",
        "expectedOutput": "2027-01-01T00:00:00.000Z\n",
        "tokens": [
          [
            "Date",
            "表示时间点"
          ],
          [
            "getTime",
            "读取毫秒时间戳"
          ],
          [
            "toISOString",
            "输出UTC标准时间文字"
          ]
        ],
        "quiz": [
          "ISO文字末尾Z表示？",
          [
            "任意本地时区",
            "UTC",
            "最后一天"
          ],
          1,
          "Z表示UTC偏移为0。"
        ],
        "tip": "固定时间与时区，日期例子才可重复。",
        "practice": [
          "在2026年12月31日UTC零点后加两天。",
          "const start = new Date(\"2026-12-31T00:00:00Z\");\nconsole.log(new Date(start.getTime() + 24 * 60 * 60 * 1000).toISOString());\n",
          "const start = new Date(\"2026-12-31T00:00:00Z\");\nconsole.log(new Date(start.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString());\n",
          "2027-01-02T00:00:00.000Z\n"
        ],
        "check": [
          "加一秒需要毫秒单位，修复误加1毫秒。",
          "const start = new Date(\"2026-01-01T00:00:00Z\");\nconsole.log(new Date(start.getTime() + 1).toISOString());\n",
          "const start = new Date(\"2026-01-01T00:00:00Z\");\nconsole.log(new Date(start.getTime() + 1000).toISOString());\n",
          "2026-01-01T00:00:01.000Z\n"
        ],
        "write": [
          "创建2026年6月15日UTC零点的Date，输出getUTCFullYear()和getUTCMonth()+1，以逗号连接。",
          "const day = new Date(\"2026-06-15T00:00:00Z\");\nconsole.log(day.getUTCFullYear() + \",\" + (day.getUTCMonth() + 1));\n",
          "2026,6\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date"
          }
        ]
      },
      {
        "title": "生成器与逐项产出",
        "objective": "用可迭代协议逐项产生数据，而不是预先创建整个数组。",
        "keyword": "yield",
        "paragraphs": [
          "处理一个数字范围时，可以让生成器在需要时逐项提供数值。function*创建生成器函数，yield暂停执行并向调用者交出当前项。",
          "示例从start循环到end，每轮yield一个数。for...of会自动反复请求下一项，直到生成器结束，再把累计结果输出。",
          "一个生成器对象消费结束后不会自动重来，需要再次调用生成器函数创建新对象。无限生成器必须由调用者主动停止，否则循环不会结束。",
          "验证单项范围与空范围，再用展开语法观察产出的完整序列。理解“函数调用得到迭代器”和“迭代器产出值”是两层动作。"
        ],
        "example": "function* range(start, end) { for (let value = start; value <= end; value++)\n    yield value; }\nlet total = 0;\nfor (const value of range(2, 4))\n    total += value;\nconsole.log(total);\n",
        "expectedOutput": "9\n",
        "tokens": [
          [
            "function*",
            "声明生成器函数"
          ],
          [
            "yield",
            "逐项产出并暂停"
          ],
          [
            "for...of",
            "每轮取下一个值，一直取到生成器报告结束。"
          ]
        ],
        "quiz": [
          "生成器对象消费完之后再次遍历会？",
          [
            "自动重来",
            "重复最后一项",
            "通常没有新值"
          ],
          2,
          "需要再次调用生成器函数获取新迭代器。"
        ],
        "tip": "先保证停止条件，再观察每次产出的值。",
        "practice": [
          "改为累计3到5。",
          "function* range(start, end) { for (let value = start; value <= end; value++)\n    yield value; }\nlet total = 0;\nfor (const value of range(2, 4))\n    total += value;\nconsole.log(total);\n",
          "function* range(start, end) { for (let value = start; value <= end; value++)\n    yield value; }\nlet total = 0;\nfor (const value of range(3, 5))\n    total += value;\nconsole.log(total);\n",
          "12\n"
        ],
        "check": [
          "需要产出1、2、3，修复遗漏终点。",
          "function* numbers() { for (let value = 1; value < 3; value++)\n    yield value; }\nconsole.log([...numbers()].join(\",\"));\n",
          "function* numbers() { for (let value = 1; value <= 3; value++)\n    yield value; }\nconsole.log([...numbers()].join(\",\"));\n",
          "1,2,3\n"
        ],
        "write": [
          "写生成器pairs，依次yield 2、4、6，用展开语法和join输出。",
          "function* pairs() { yield 2; yield 4; yield 6; }\nconsole.log([...pairs()].join(\",\"));\n",
          "2,4,6\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators"
          }
        ]
      }
    ]
  ],
  [
    "异步结果的顺序与失败",
    [
      {
        "title": "Promise 链与错误传播",
        "objective": "把异步结果逐步传递，并让失败进入catch。",
        "keyword": "then",
        "paragraphs": [
          "异步任务的结果不会总在调用时立即出现。Promise表示尚未完成的结果，then登记下一步处理，返回值会成为后面一个then接收的值。",
          "示例从已兑现的Promise开始，先把3乘2，再在下一步输出6。这里不用网络或计时器，仍能观察链式传递与微任务执行的机制。",
          "then回调没有return时，下一个步骤收到undefined；回调抛错则转入拒绝路径。catch应该处理真实失败，不能让成功输出掩盖异常。",
          "先验证每个then都返回了需要的数据，再把某一步换成throw观察catch。不要根据网络到达先后来猜输出顺序。"
        ],
        "example": "Promise.resolve(3).then(value => value * 2).then(value => console.log(value)).catch(() => console.log(\"失败\"));\n",
        "expectedOutput": "6\n",
        "tokens": [
          [
            "Promise",
            "表示异步完成或失败"
          ],
          [
            "then",
            "登记处理并返回新Promise"
          ],
          [
            "catch",
            "处理前面链上的拒绝"
          ]
        ],
        "quiz": [
          "then回调未return时，下个then收到？",
          [
            "原值",
            "undefined",
            "自动报错"
          ],
          1,
          "没有返回值的函数返回undefined。"
        ],
        "tip": "需要继续传递的数据必须return。",
        "practice": [
          "把倍数改为4。",
          "Promise.resolve(3).then(value => value * 2).then(value => console.log(value));\n",
          "Promise.resolve(3).then(value => value * 4).then(value => console.log(value));\n",
          "12\n"
        ],
        "check": [
          "修复漏return导致下一步收到undefined的问题。",
          "Promise.resolve(5).then(value => { value + 2; }).then(value => console.log(value));\n",
          "Promise.resolve(5).then(value => { return value + 2; }).then(value => console.log(value));\n",
          "7\n"
        ],
        "write": [
          "从Promise.resolve(8)开始，then中除以2，再用下一个then输出结果。",
          "Promise.resolve(8).then(value => value / 2).then(value => console.log(value));\n",
          "4\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"
          }
        ]
      },
      {
        "title": "async、await 与捕获失败",
        "objective": "用顺序写法等待Promise，仍保留完整错误处理。",
        "keyword": "await",
        "paragraphs": [
          "当后一步依赖前一步的结果，async函数中的await可以让流程按阅读顺序组织。它暂停的是当前async函数，不会把整个JavaScript环境同步阻塞。",
          "示例在main中await一个Promise，拿到数值后做加法。main本身仍返回Promise，因此调用处用catch处理意外失败。",
          "忘记await时拿到的是Promise对象，不是其中的数值。try/catch只有在真正await拒绝结果时，才会按这段顺序逻辑捕获它。",
          "把等待对象换成Promise.reject，观察catch是否执行。再恢复成功路径，确保没有为了通过一条输出而吞掉失败。"
        ],
        "example": "async function main() {\n    const value = await Promise.resolve(7);\n    console.log(value + 1);\n}\nmain().catch(() => console.log(\"失败\"));\n",
        "expectedOutput": "8\n",
        "tokens": [
          [
            "async",
            "让函数返回Promise"
          ],
          [
            "await",
            "等待Promise结果或抛出拒绝原因"
          ],
          [
            "catch",
            "处理最外层异步失败"
          ]
        ],
        "quiz": [
          "async函数总是返回？",
          [
            "普通数值",
            "Promise",
            "undefined"
          ],
          1,
          "普通return值也会被包装为兑现的Promise。"
        ],
        "tip": "只在拿到结果之后使用它，并接住最外层拒绝。",
        "practice": [
          "等待值改为12，仍加1。",
          "async function main() { const value = await Promise.resolve(7); console.log(value + 1); }\nmain().catch(() => console.log(\"失败\"));\n",
          "async function main() { const value = await Promise.resolve(12); console.log(value + 1); }\nmain().catch(() => console.log(\"失败\"));\n",
          "13\n"
        ],
        "check": [
          "修复忘记等待导致输出Promise对象的问题。",
          "async function main() { const value = Promise.resolve(9); console.log(value); }\nmain().catch(() => console.log(\"失败\"));\n",
          "async function main() { const value = await Promise.resolve(9); console.log(value); }\nmain().catch(() => console.log(\"失败\"));\n",
          "9\n"
        ],
        "write": [
          "写async main，await Promise.reject(new Error(\"离线\"))，在try/catch里输出错误message。",
          "async function main() { try {\n    await Promise.reject(new Error(\"离线\"));\n}\ncatch (error) {\n    console.log(error.message);\n} }\nmain().catch(() => console.log(\"意外失败\"));\n",
          "离线\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"
          }
        ]
      },
      {
        "title": "合并独立异步任务",
        "objective": "同时等待多项独立结果，并理解整体失败的边界。",
        "keyword": "Promise.all",
        "paragraphs": [
          "两个数据来源互不依赖时，可以一起启动后用Promise.all汇合。它接收一组Promise，成功时按照输入顺序给出结果数组。",
          "示例把3和5的Promise一起交给all，等待完成后解构为a与b再求和。输出顺序由输入位置决定，不是任务先完成谁排前面。",
          "任一成员拒绝，all就拒绝，但不会自动取消其他任务。若业务要逐项保留成功和失败，应使用allSettled并检查每项status。",
          "把一项换成拒绝，确认外层catch接住整体失败。再单独用allSettled观察两个状态，不把部分成功当成整体成功。"
        ],
        "example": "async function main() {\n    const [a, b] = await Promise.all([Promise.resolve(3), Promise.resolve(5)]);\n    console.log(a + b);\n}\nmain().catch(() => console.log(\"失败\"));\n",
        "expectedOutput": "8\n",
        "tokens": [
          [
            "Promise.all",
            "按输入顺序汇合全部成功结果"
          ],
          [
            "解构",
            "从结果数组取各位置值"
          ],
          [
            "allSettled",
            "保留每项完成或拒绝的状态"
          ]
        ],
        "quiz": [
          "all中一项拒绝会自动取消其他任务吗？",
          [
            "会",
            "不会",
            "只取消最后一项"
          ],
          1,
          "取消需要任务自己的取消机制。"
        ],
        "tip": "选择全部成功还是逐项结果，先明确业务需求。",
        "practice": [
          "两个独立值改为4和9。",
          "async function main() { const [a, b] = await Promise.all([Promise.resolve(3), Promise.resolve(5)]); console.log(a + b); }\nmain().catch(() => console.log(\"失败\"));\n",
          "async function main() { const [a, b] = await Promise.all([Promise.resolve(4), Promise.resolve(9)]); console.log(a + b); }\nmain().catch(() => console.log(\"失败\"));\n",
          "13\n"
        ],
        "check": [
          "第二项失败时应输出\"失败\"，修复错误的成功处理。",
          "Promise.all([Promise.resolve(2), Promise.reject(new Error(\"断线\"))]).then(() => console.log(\"成功\"), () => console.log(\"成功\"));\n",
          "Promise.all([Promise.resolve(2), Promise.reject(new Error(\"断线\"))]).then(() => console.log(\"成功\"), () => console.log(\"失败\"));\n",
          "失败\n"
        ],
        "write": [
          "用Promise.all等待2、4、6，取得数组后reduce求和并输出，处理拒绝。",
          "Promise.all([Promise.resolve(2), Promise.resolve(4), Promise.resolve(6)]).then(values => console.log(values\n    .reduce((sum, value) => sum + value, 0))).catch(() => console.log(\"失败\"));\n",
          "12\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
          }
        ]
      }
    ]
  ],
  [
    "模块与可验证的数据工具",
    [
      {
        "title": "动态导入与模块边界",
        "objective": "从现成模块使用明确接口，并在本地拆分自己的文件。",
        "keyword": "import",
        "paragraphs": [
          "模块把可复用功能放在独立文件中，外部只通过导入的接口使用它。在线环境只接收一份源码，所以本节用Node自带模块演示真实的动态导入。",
          "示例import(\"node:path\")得到Promise，再读取模块的posix.basename。明确采用posix规则，使斜杠路径在不同操作系统都得到相同文件名。",
          "浏览器与Node的模块来源不同，node:path不能直接在普通浏览器页面运行。自己的export/import多文件实验要在本地做，不虚构在线文件。",
          "本地建立math.mjs导出double，再建立main.mjs导入并输出double(4)，运行node main.mjs应得到8；路径必须写./math.mjs并保存两个文件。"
        ],
        "example": "import(\"node:path\").then(path => console.log(path.posix.basename(\"/notes/today.txt\"))).catch(() => console.log(\"导入失败\"));\n",
        "expectedOutput": "today.txt\n",
        "tokens": [
          [
            "import()",
            "动态导入，返回Promise"
          ],
          [
            "node:path",
            "Node内置路径模块"
          ],
          [
            "export",
            "在本地模块中公开接口"
          ]
        ],
        "quiz": [
          "node:path能直接当普通浏览器模块使用吗？",
          [
            "能，所有环境相同",
            "不能，它是Node内置模块",
            "只需换文件名"
          ],
          1,
          "模块来源依赖运行环境。"
        ],
        "tip": "在线只导入真实内置模块；本地多文件用明确扩展名。",
        "practice": [
          "路径改为/reports/week.csv，输出文件名。",
          "import(\"node:path\").then(path => console.log(path.posix.basename(\"/notes/today.txt\"))).catch(() => console.log(\"失败\"));\n",
          "import(\"node:path\").then(path => console.log(path.posix.basename(\"/reports/week.csv\"))).catch(() => console.log(\"失败\"));\n",
          "week.csv\n"
        ],
        "check": [
          "需要去掉目录，只要文件名，修复使用dirname的错误。",
          "import(\"node:path\").then(path => console.log(path.posix.dirname(\"/data/items.json\"))).catch(() => console.log(\"失败\"));\n",
          "import(\"node:path\").then(path => console.log(path.posix.basename(\"/data/items.json\"))).catch(() => console.log(\"失败\"));\n",
          "items.json\n"
        ],
        "write": [
          "动态导入node:path，使用posix.extname取得/report/table.csv的扩展名。",
          "import(\"node:path\").then(path => console.log(path.posix.extname(\"/report/table.csv\"))).catch(() => console.log(\"失败\"));\n",
          ".csv\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules"
          }
        ],
        "lab": {
          "title": "在本地建立两个ES模块",
          "steps": [
            "保存math.mjs，内容为：export const double = value => value * 2;",
            "同目录保存main.mjs，内容为：import { double } from \"./math.mjs\"; console.log(double(4));",
            "在该目录执行node main.mjs，应输出8。再把4改为7，应输出14。不要把两个文件合并到在线编辑器。"
          ],
          "verify": "两个独立文件实际导出和导入成功；网页只验证本课的Node内置模块示例。"
        }
      },
      {
        "title": "用断言留下可重复的检查",
        "objective": "用明确的输入和期望结果验证函数，包括边界。",
        "keyword": "throw",
        "paragraphs": [
          "手动看一次输出容易漏掉回归。把已知输入与期望结果写成检查，之后每次改动都能重新执行，错误时立刻停止并报告。",
          "示例定义sum，再用assertEqual检查普通列表和空列表。检查不通过会throw，不会继续输出通过，因此最后一行有明确含义。",
          "测试的期望值应独立手算，不能再调用同一实现来生成。严格相等适合本课的整数结果，对象深比较与浮点误差则需要另外的规则。",
          "故意把初值0改成1再运行，确认检查能失败，再恢复实现。会在错误实现下失败的检查才真正提供保护。"
        ],
        "example": "function sum(values) { return values.reduce((total, value) => total + value, 0); }\nfunction assertEqual(actual, expected) { if (actual !== expected)\n    throw new Error(\"结果不符\"); }\nassertEqual(sum([2, 3]), 5);\nassertEqual(sum([]), 0);\nconsole.log(\"两项检查通过\");\n",
        "expectedOutput": "两项检查通过\n",
        "tokens": [
          [
            "断言",
            "不符合预期就中止"
          ],
          [
            "throw",
            "让错误检查真实失败"
          ],
          [
            "边界输入",
            "空列表也要验证"
          ]
        ],
        "quiz": [
          "期望值应如何得到？",
          [
            "复制函数当前输出",
            "独立推算或已知规则",
            "随机选择"
          ],
          1,
          "从同一错误实现生成期望值无法发现错误。"
        ],
        "tip": "先让检查在坏实现下失败，再恢复正确实现。",
        "practice": [
          "新增检查sum([4,6])等于10，输出三项检查通过。",
          "function sum(values) { return values.reduce((total, value) => total + value, 0); }\nfunction assertEqual(actual, expected) { if (actual !== expected)\n    throw new Error(\"结果不符\"); }\nassertEqual(sum([2, 3]), 5);\nassertEqual(sum([]), 0);\nconsole.log(\"两项检查通过\");\n",
          "function sum(values) { return values.reduce((total, value) => total + value, 0); }\nfunction assertEqual(actual, expected) { if (actual !== expected)\n    throw new Error(\"结果不符\"); }\nassertEqual(sum([2, 3]), 5);\nassertEqual(sum([]), 0);\nassertEqual(sum([4, 6]), 10);\nconsole.log(\"三项检查通过\");\n",
          "三项检查通过\n"
        ],
        "check": [
          "不相等才应抛错，修复断言条件写反。",
          "function assertEqual(actual, expected) { if (actual === expected)\n    throw new Error(\"结果不符\"); }\nassertEqual(6, 6);\nconsole.log(\"通过\");\n",
          "function assertEqual(actual, expected) { if (actual !== expected)\n    throw new Error(\"结果不符\"); }\nassertEqual(6, 6);\nconsole.log(\"通过\");\n",
          "通过\n"
        ],
        "write": [
          "写square函数；用if与throw检查square(3)为9且square(0)为0，通过后输出\"平方检查通过\"。",
          "function square(value) { return value * value; }\nif (square(3) !== 9 || square(0) !== 0)\n    throw new Error(\"平方错误\");\nconsole.log(\"平方检查通过\");\n",
          "平方检查通过\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      },
      {
        "title": "综合工具：校验后汇总记录",
        "objective": "把清理、校验、筛选和汇总组合成可解释的数据管道。",
        "keyword": "filter",
        "paragraphs": [
          "导入的记录可能同时含负数、文字和未完成项目。先拒绝不符合约定的记录，再统计有效项，比把所有判断散落在显示代码中更容易核查。",
          "示例先filter保留已完成且minutes为有限非负数的记录，再reduce求和。输出既包括有效条数，也包括合计，便于发现漏项。",
          "不要用Number强行转换所有字段，否则空白可能被当成0。本题明确只接收数值字段；如果要支持文字导入，应先设计独立转换规则。",
          "手算每条数据留下或排除的理由，核对条数和总和。加入NaN或Infinity再运行，确认它们不会污染结果。"
        ],
        "example": "const rows = [{ minutes: 20, done: true }, { minutes: -5, done: true }, { minutes: 30, done: false }];\nconst valid = rows.filter(row => row.done && Number.isFinite(row.minutes) && row.minutes >= 0);\nconsole.log(valid.length + \":\" + valid.reduce((sum, row) => sum + row.minutes, 0));\n",
        "expectedOutput": "1:20\n",
        "tokens": [
          [
            "filter",
            "把有效记录筛出来"
          ],
          [
            "Number.isFinite",
            "拒绝文字和非有限值"
          ],
          [
            "reduce",
            "汇总有效记录"
          ]
        ],
        "quiz": [
          "用 Number.isFinite(row.minutes) 筛选有效时长。当原字段是字符串 \"20\" 时，筛选会接收这条记录吗？",
          [
            "接收任何能转换的值",
            "不接收，只接受number",
            "只接收20"
          ],
          1,
          "业务规则明确要求原字段已是有限数值。"
        ],
        "tip": "先定义有效记录，再计算；输出条数帮助排查。",
        "practice": [
          "新增一条已完成15分钟记录，输出2:35。",
          "const rows = [{ minutes: 20, done: true }, { minutes: -5, done: true }];\nconst valid = rows.filter(row => row.done && Number.isFinite(row.minutes) && row.minutes >= 0);\nconsole.log(valid.length + \":\" + valid.reduce((sum, row) => sum + row.minutes, 0));\n",
          "const rows = [{ minutes: 20, done: true }, { minutes: -5, done: true }, { minutes: 15, done: true }];\nconst valid = rows.filter(row => row.done && Number.isFinite(row.minutes) && row.minutes >= 0);\nconsole.log(valid.length + \":\" + valid.reduce((sum, row) => sum + row.minutes, 0));\n",
          "2:35\n"
        ],
        "check": [
          "未完成的40分钟不能计入，补上筛选条件。",
          "const rows = [{ minutes: 10, done: true }, { minutes: 40, done: false }];\nconsole.log(rows.filter(row => row.minutes >= 0).reduce((sum, row) => sum + row.minutes, 0));\n",
          "const rows = [{ minutes: 10, done: true }, { minutes: 40, done: false }];\nconsole.log(rows.filter(row => row.done && row.minutes >= 0).reduce((sum, row) => sum + row.minutes, 0));\n",
          "10\n"
        ],
        "write": [
          "从[5,-2,8,0]筛选正数金额，用reduce求和并输出，注意0不算正数。",
          "const valid = [5, -2, 8, 0].filter(value => value > 0);\nconsole.log(valid.reduce((sum, value) => sum + value, 0));\n",
          "13\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ]
      }
    ]
  ],
  [
    "从数据逻辑走向网页交互",
    [
      {
        "title": "为页面准备展示列表",
        "objective": "将筛选逻辑与DOM渲染分开，并在本地生成真实列表节点。",
        "keyword": "map",
        "paragraphs": [
          "网页清单需要先确定显示哪些数据，再把它们变成页面节点。本课在线验证数据变换，本地实验才操作document，二者的验收范围明确区分。",
          "示例筛选库存大于0的记录，再map取名称并join成文字。这份展示数据可直接交给浏览器渲染，不把控制台输出误说成页面已经改变。",
          "在浏览器用createElement创建li，用textContent写用户文字，不把不可信文字拼进innerHTML。重复渲染前清理旧节点，避免每点一次多一份列表。",
          "按本地实验保存完整HTML并双击打开，检查列表只有有库存的两项。再将一个名称改为带尖括号的文字，确认按文字显示而不是执行HTML。"
        ],
        "example": "const items = [{ name: \"笔\", stock: 2 }, { name: \"纸\", stock: 0 }, { name: \"尺\", stock: 3 }];\nconsole.log(items.filter(item => item.stock > 0).map(item => item.name).join(\"、\"));\n",
        "expectedOutput": "笔、尺\n",
        "tokens": [
          [
            "map",
            "提取要展示的字段"
          ],
          [
            "createElement",
            "在本地浏览器创建元素"
          ],
          [
            "textContent",
            "把内容作为文字写入节点"
          ]
        ],
        "quiz": [
          "在线Node的console输出能证明DOM列表已渲染吗？",
          [
            "能",
            "不能，需要在浏览器检查",
            "只要输出HTML就能"
          ],
          1,
          "Node练习只验证数据逻辑，DOM要在浏览器实测。"
        ],
        "tip": "数据先可验证，DOM再用安全文字节点渲染。",
        "practice": [
          "只显示库存不少于3的项目。",
          "const items = [{ name: \"笔\", stock: 2 }, { name: \"尺\", stock: 3 }];\nconsole.log(items.filter(item => item.stock > 0).map(item => item.name).join(\"、\"));\n",
          "const items = [{ name: \"笔\", stock: 2 }, { name: \"尺\", stock: 3 }];\nconsole.log(items.filter(item => item.stock >= 3).map(item => item.name).join(\"、\"));\n",
          "尺\n"
        ],
        "check": [
          "展示名字而不是对象，修复直接join对象的问题。",
          "const items = [{ name: \"海\" }, { name: \"山\" }];\nconsole.log(items.map(item => item).join(\"、\"));\n",
          "const items = [{ name: \"海\" }, { name: \"山\" }];\nconsole.log(items.map(item => item.name).join(\"、\"));\n",
          "海、山\n"
        ],
        "write": [
          "将[{title:\"循环\",done:true},{title:\"对象\",done:false}]筛选未完成项，再map取title并join输出。",
          "const tasks = [{ title: \"循环\", done: true }, { title: \"对象\", done: false }];\nconsole.log(tasks.filter(task => !task.done).map(task => task.title).join(\"、\"));\n",
          "对象\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"
          }
        ],
        "lab": {
          "title": "本地HTML：真实渲染列表",
          "steps": [
            "新建UTF-8的list.html，复制完整内容：\n<!doctype html><html lang=\"zh-CN\"><meta charset=\"utf-8\"><title>库存列表</title><h1>可用物品</h1><ul id=\"items\"></ul><script>const rows=[{name:\"笔\",stock:2},{name:\"纸\",stock:0},{name:\"尺\",stock:3}];const list=document.querySelector(\"#items\");list.replaceChildren();for(const row of rows.filter(row=>row.stock>0)){const li=document.createElement(\"li\");li.textContent=row.name;list.append(li);}</script></html>",
            "双击list.html，页面应只列出笔和尺。按F12查看Console，确认没有异常。",
            "把笔的name改为\"<b>笔</b>\"并刷新，应显示尖括号文字；把尺的stock改为0再刷新，应只剩一项。保留文件和实际观察。"
          ],
          "verify": "本人在浏览器确认节点数量、内容与安全文字显示；在线题只验证筛选和映射，网页未自动验证此DOM实验。"
        }
      },
      {
        "title": "按钮事件与单一状态",
        "objective": "让按钮事件更新状态，再由状态刷新页面。",
        "keyword": "function",
        "paragraphs": [
          "按钮点击需要同时改变数据与画面。把状态更新写成纯函数，在线可以先验证计算；在浏览器用addEventListener连接点击，再更新textContent。",
          "示例nextCount接收当前值并返回加1结果，两次调用后输出2。它不访问document，所以在线运行真实可用，也容易单独测试。",
          "注册监听器应传函数本身，不能写成立即调用的结果。重复注册会让一次点击触发多次更新，渲染函数也不应再次重复绑定事件。",
          "复制本地HTML后点击两次应显示2，用键盘Tab聚焦按钮再按Enter也应增加。刷新后归零是此版本的明确行为，没有声明持久保存。"
        ],
        "example": "function nextCount(current) { return current + 1; }\nlet count = 0;\ncount = nextCount(count);\ncount = nextCount(count);\nconsole.log(count);\n",
        "expectedOutput": "2\n",
        "tokens": [
          [
            "纯函数",
            "相同输入得到相同结果，不顺带改动外部状态。"
          ],
          [
            "addEventListener",
            "本地浏览器登记事件处理"
          ],
          [
            "状态",
            "当前数量的唯一来源"
          ]
        ],
        "quiz": [
          "addEventListener(\"click\", handler())通常有什么问题？",
          [
            "先执行了函数而非登记回调",
            "会自动重复登记",
            "会保存状态"
          ],
          0,
          "应传handler或一个回调函数。"
        ],
        "tip": "事件只更新一次状态，渲染只根据状态展示。",
        "practice": [
          "每次点击对应增加2，两次模拟调用后输出4。",
          "function nextCount(current) { return current + 1; }\nlet count = 0;\ncount = nextCount(count);\ncount = nextCount(count);\nconsole.log(count);\n",
          "function nextCount(current) { return current + 2; }\nlet count = 0;\ncount = nextCount(count);\ncount = nextCount(count);\nconsole.log(count);\n",
          "4\n"
        ],
        "check": [
          "状态只应增加1，修复丢失旧值的问题。",
          "function add(current) { return 1; }\nconsole.log(add(7));\n",
          "function add(current) { return current + 1; }\nconsole.log(add(7));\n",
          "8\n"
        ],
        "write": [
          "写decrease(current)，减1且不小于0，输出decrease(3)及decrease(0)，每项一行。",
          "function decrease(current) { return Math.max(0, current - 1); }\nconsole.log(decrease(3));\nconsole.log(decrease(0));\n",
          "2\n0\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
          }
        ],
        "lab": {
          "title": "本地HTML：可用键盘操作的计数按钮",
          "steps": [
            "保存counter.html并复制：\n<!doctype html><html lang=\"zh-CN\"><meta charset=\"utf-8\"><title>计数按钮</title><h1>尝试次数</h1><p id=\"count\" aria-live=\"polite\">0</p><button id=\"add\" type=\"button\">增加一次</button><script>let count=0;function nextCount(current){return current+1;}const output=document.querySelector(\"#count\");document.querySelector(\"#add\").addEventListener(\"click\",()=>{count=nextCount(count);output.textContent=String(count);});</script></html>",
            "双击打开，点击两次应显示2。用Tab聚焦按钮，再按Enter应显示3。F12检查Console无异常。",
            "刷新应回到0。把更新函数改为每次增加2，再验证两次点击显示4；本实验没有持久存储，结果自行记录。"
          ],
          "verify": "本人验证鼠标、键盘与重新刷新三条路径；在线只验证状态更新函数，不执行DOM。"
        }
      },
      {
        "title": "综合实践：表单到任务清单",
        "objective": "校验输入、不可变地添加任务，并在本地完成真实表单交互。",
        "keyword": "trim",
        "paragraphs": [
          "一个最小任务工具需要接收文字、拒绝空白、更新清单并显示结果。先把这些规则组织成独立函数，再由本地表单提交事件连接它。",
          "示例addTask先trim清理标题，空白时返回原列表，有内容则展开旧列表并增加新项。原列表不被修改，在线可直接检验规则。",
          "浏览器表单默认会导航或刷新，处理submit时调用preventDefault保留当前状态。显示任务使用textContent；本节不承诺刷新后保留，也不接外部网络。",
          "本地分别提交正常文字、全空格和带HTML尖括号的文字，检查新增数量和显示内容。键盘Enter提交也要验证，避免只能点击按钮的实现。"
        ],
        "example": "function addTask(items, input) { const title = input.trim(); return title ? [...items, title] : items; }\nconst original = [\"阅读\"];\nconst tasks = addTask(original, \" 练习 \");\nconsole.log(tasks.join(\"、\"));\nconsole.log(original.length);\n",
        "expectedOutput": "阅读、练习\n1\n",
        "tokens": [
          [
            "trim",
            "返回去掉首尾空白的文字，再由条件判断它是否为空。"
          ],
          [
            "preventDefault",
            "本地阻止默认表单导航"
          ],
          [
            "不可变更新",
            "生成新数组，保留原列表"
          ]
        ],
        "quiz": [
          "全空格输入应该？",
          [
            "新增一个空任务",
            "拒绝新增",
            "让页面刷新"
          ],
          1,
          "先trim再检查是否有内容。"
        ],
        "tip": "规则先独立验证，事件负责接入，渲染使用文字节点。",
        "practice": [
          "改为新增\"复盘\"，保留原列表长度1。",
          "function addTask(items, input) { const title = input.trim(); return title ? [...items, title] : items; }\nconst original = [\"阅读\"];\nconst tasks = addTask(original, \" 练习 \");\nconsole.log(tasks.join(\"、\"));\nconsole.log(original.length);\n",
          "function addTask(items, input) { const title = input.trim(); return title ? [...items, title] : items; }\nconst original = [\"阅读\"];\nconst tasks = addTask(original, \" 复盘 \");\nconsole.log(tasks.join(\"、\"));\nconsole.log(original.length);\n",
          "阅读、复盘\n1\n"
        ],
        "check": [
          "全空格不应新增，修复没有trim的判断。",
          "function addTask(items, input) { const title = input; return title ? [...items, title] : items; }\nconsole.log(addTask([\"整理\"], \"   \").length);\n",
          "function addTask(items, input) { const title = input.trim(); return title ? [...items, title] : items; }\nconsole.log(addTask([\"整理\"], \"   \").length);\n",
          "1\n"
        ],
        "write": [
          "写addTag：trim输入，空白或已有同名标签时返回原列表，否则添加。依次向[\"书\"]加入\" 书 \"与\" 海 \"，输出标签。",
          "function addTag(items, input) { const tag = input.trim(); return !tag || items.includes(tag) ? items : [...items, tag]; }\nlet tags = [\"书\"];\ntags = addTag(tags, \" 书 \");\ntags = addTag(tags, \" 海 \");\nconsole.log(tags.join(\"、\"));\n",
          "书、海\n"
        ],
        "sources": [
          {
            "title": "MDN JavaScript 文档",
            "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event"
          }
        ],
        "lab": {
          "title": "本地HTML：提交、校验与清单渲染",
          "steps": [
            "新建tasks.html并复制完整内容：\n<!doctype html><html lang=\"zh-CN\"><meta charset=\"utf-8\"><title>任务清单</title><h1>我的任务</h1><form id=\"form\"><label for=\"title\">任务名称</label><input id=\"title\" maxlength=\"80\"><button type=\"submit\">添加</button></form><p id=\"status\" role=\"status\"></p><ul id=\"tasks\"></ul><script>let tasks=[];const input=document.querySelector(\"#title\"),list=document.querySelector(\"#tasks\"),status=document.querySelector(\"#status\");function addTask(items,value){const title=value.trim();return title?[...items,title]:items;}function render(){list.replaceChildren();for(const title of tasks){const li=document.createElement(\"li\");li.textContent=title;list.append(li);}}document.querySelector(\"#form\").addEventListener(\"submit\",event=>{event.preventDefault();const next=addTask(tasks,input.value);if(next===tasks){status.textContent=\"请输入任务名称\";return;}tasks=next;render();input.value=\"\";status.textContent=\"已添加，当前\"+tasks.length+\"项\";input.focus();});</script></html>",
            "双击打开，输入阅读并按Enter，再输入练习点击添加；应出现两项且页面没有刷新。提交全空格应显示提醒，数量仍为2。",
            "提交<b>海</b>应显示文字尖括号。刷新后清空属于当前版本行为。保存HTML，并记录鼠标、Enter、空白和安全显示的实际结果。"
          ],
          "verify": "本人完成四条浏览器路径并记录结果；在线仅验证addTask/addTag的数据逻辑，不自动验证浏览器与持久存储。"
        }
      },
      ...javascriptProjectLessons
    ]
  ]
];
