// edit: unique source fragment, replacement, expected console output.
export const pages = {
  "typescript-1": {
    opening: "用 number 标出单价和数量，算出总价，再学会辨认误写成文字的数字。",
    lead: "单价 12 元，买 3 件。哪个符号负责说明类型，哪个符号负责计算？",
    rows: [["12","一件 12 元，三件就算 12 × 3。"],["0","零元也符合数字类型，三件都免费。"]],
    edit: ["12","0","0"],
    requires: [],
    text: "在 unitPrice: number = 12 里，冒号右边是类型要求，等号右边才是实际价格。先看类型，再按 JavaScript 的顺序执行乘法；类型标注只负责检查，不会把文字自动变成数字。",
    topic: "从一张小票读懂类型标注"
  },
  "typescript-focus-infer": {
    opening: "不写冒号，看看编译器怎样从第一笔数字推断后续能存什么。",
    lead: "第一次存的是 6，下一次只能存 6 吗？",
    rows: [["pages = 6","用数字作为起点。"],["pages = 10","换个数字起步，仍能加两页。"]],
    edit: ["pages = 6","pages = 10","12"],
    requires: ["typescript-1"],
    topic: "阅读页数能改成什么"
  },
  "typescript-focus-diagnostic": {
    opening: "从赋值报错里找出实际给了什么、应该给什么，再决定改哪一边。",
    lead: "同一个 12，为什么加上引号就报错？",
    rows: [["price + 3","数字相加，得到含运费的价格。"],["String(price) + 3","先转成文字，后面的 3 被拼在末尾。"]],
    edit: ["price + 3","String(price) + 3","123"],
    requires: ["typescript-focus-infer"],
    topic: "一条报错里的两个类型"
  },
  "typescript-4": {
    opening: "给函数的参数和返回值写上类型，让调用者拿到能继续计算的数字。",
    lead: "同样算出 36，打印和返回有什么不同？",
    rows: [["amount(9, 4)","传入单价和件数，调用处接到乘积。"],["amount(9, 4) + 2","接到的值还能继续加运费。"]],
    edit: ["amount(9, 4)","amount(9, 4) + 2","38"],
    requires: ["typescript-1"],
    text: "读声明时，圆括号里是两项输入，右括号后的冒号说明要交回数字。return 把乘积送回调用处。若只在函数里打印，外面就拿不到乘积。",
    topic: "让总价接着参与计算"
  },
  "typescript-2": {
    opening: "用联合类型接收文字或数字，在两个分支里分别去空格和做加法。",
    lead: "给同一个函数传 8 和带引号的 8，为什么只有一个会加一？",
    rows: [["show(8)","数字走 else，执行加法。"],["show(\" 8 \")","文字走 trim，只去两端空格。"]],
    edit: ["show(8)","show(\" 8 \")","星空\n8"],
    requires: ["typescript-4"],
    text: "竖线读作“或者”。箭头左边的 value 可以是两种值，void 表示这里的函数只显示结果。右边先问 typeof，判断为 string 后才用 trim；另一路只剩 number。",
    topic: "同一个加号的两条路"
  },
  "typescript-32": {
    opening: "把查不到的结果写成 undefined，先判断有没有值，再把书名转成大写。",
    lead: "查不到书名时，为什么不能直接调用 toUpperCase？",
    rows: [["id === 1","只有编号 1 有记录。"],["id === 2","让编号 2 对应这本书，原来的查询就能找到标题。"]],
    edit: ["id === 1","id === 2","SEA"],
    requires: ["typescript-2"],
    text: "返回类型末尾的 | undefined 是在说：这次查询可能没有结果。先用 if 判断书名是否存在，存在时才调用 toUpperCase；不存在时给出提示。strict 可以先理解成一组更严格的提醒，帮助我们把这类漏判在编译时找出来。",
    topic: "查不到的书名"
  },
  "typescript-focus-params": {
    opening: "写一个既能省略份数、又能接受零份的计价函数。",
    lead: "不填份数和明确说要零份，有什么区别？",
    rows: [["total(6, 0)","明确买零份。"],["total(6, undefined)","采用默认的两份。"]],
    edit: ["total(6, 0)","total(6, undefined)","12\n12"],
    requires: ["typescript-32"],
    topic: "不填份数与零份"
  },
  "typescript-focus-literal-widening": {
    opening: "用两个固定的字符串表示进度，分清允许的选项和任意文字。",
    lead: "写成 string 和只允许 ready 或 done，哪种能提前发现拼写错误？",
    rows: [["console.log(phase)","目前还在准备。"],["console.log(phase.length)","状态本身没换，改读这段文字的长度。"]],
    edit: ["console.log(phase)","console.log(phase.length)","5"],
    requires: ["typescript-2"],
    text: "type 给一组允许值取名 Phase。写 let phase = \"ready\" 时，之后可能换成任何字符串；写 let phase: Phase 时，后续赋值也只能二选一。试试误拼的 \"dnoe\"。",
    topic: "把进度限定在两种状态"
  },
  "typescript-7": {
    opening: "用字面量联合限定函数入口，把程序里的状态翻译成页面文字。",
    lead: "如果有人传来第三个状态，函数该怎么办？",
    rows: [["label(\"todo\")","合法，但不等于 done。"],["label(\"done\").length","先拿到“已完成”，再读长度。"]],
    edit: ["label(\"todo\")","label(\"done\").length","3"],
    requires: ["typescript-focus-literal-widening"],
    text: "只有 todo 和 done 两个选项才适合这样二选一。若增加第三个状态 paused，旧的 else 会把暂停也显示成待完成。改类型时，也要回头看分支。",
    topic: "从状态到显示文字"
  },
  "typescript-5": {
    opening: "把标题、课时和可省略的备注写进同一份对象类型。",
    lead: "课程没填备注，标题和课时也可以不填吗？",
    rows: [["hours: 6","课时必填，备注暂缺。"],["hours: 6, note: \"周末\"","加上备注后就显示实际文字。"]],
    edit: ["hours: 6","hours: 6, note: \"周末\"","网页入门\n周末"],
    requires: ["typescript-7"],
    text: "在类型里，title: string 说明字段需要文字；在对象里，title: \"网页入门\" 才是实际填入的内容。note 后的问号表示可以不写。读取可选字段时，先接受它可能是 undefined，再用 ?? 给缺失情况准备说明。",
    topic: "一条课程记录"
  },
  "typescript-10": {
    opening: "给可选的数字字段补上默认值，同时保留明确填写的零。",
    lead: "上限为零和没设上限，应显示同一个数吗？",
    rows: [["limit: 0","用户指定了上限。"],["limit: 4","用户指定了另一项数值。"]],
    edit: ["limit: 0","limit: 4","10\n4"],
    requires: ["typescript-5","typescript-32"],
    text: "把空对象代入 options.limit，读到 undefined，才取右边的 10。填入 0 时，?? 直接交回左边。换成 || 就会误把 0 也当成没填。",
    topic: "零和缺失分开处理"
  },
  "typescript-6": {
    opening: "用 interface 写出函数需要的字段，把一条课程记录变成一行介绍。",
    lead: "调用者交来一个对象，函数凭什么知道能读哪些字段？",
    rows: [["hours: 3","把对象交给 label 时检查课时类型。"],["hours: 0","零仍然是可用的数字。"]],
    edit: ["hours: 3","hours: 0","类型入门：0课时"],
    requires: ["typescript-5","typescript-4"],
    text: "先读 label 的参数 item: Course，再回到接口找 title 和 hours。函数体拿到的是实际对象，通过点号读取这两个字段，最后把数字拼进文字。",
    topic: "把课程交给介绍函数"
  },
  "typescript-focus-optional-versus-undefined": {
    opening: "区分没有填写时长、填入 undefined 和确实记录了零分钟。",
    lead: "读取时都得到 undefined，能说明两个对象的键完全一样吗？",
    rows: [["read({})","没有 minutes 这个键，回到默认时长。"],["read({minutes: undefined})","有键但没有数值，运行结果同样回到默认时长。"]],
    edit: ["read({minutes: 0})","read({minutes: undefined})","20\n20"],
    requires: ["typescript-6","typescript-10"],
    text: "对于普通对象，Object.keys({}) 列出的名字为空，而 Object.keys({minutes: undefined}) 仍会列出 minutes。在本机打开 exactOptionalPropertyTypes，后者若要赋给 Plan，就要在可选字段类型里明确允许 undefined。",
    topic: "空对象里有哪些键"
  },
  "typescript-focus-structural-excess": {
    opening: "比较直接交出对象和先存成变量再传入的检查差别。",
    lead: "接口只有 title，为什么带着 minutes 的记录也能交进去？",
    rows: [["title: \"星图\"","已有变量的标题符合要求。"],["title: \"月相\"","标题换了，额外的时长仍在原对象上。"]],
    edit: ["title: \"星图\"","title: \"月相\"","月相"],
    requires: ["typescript-6"],
    text: "把 show(full) 改成 show({title:\"星图\", minutes:20})，新写的对象会触发额外属性检查。传已有变量时，函数只需确认自己要读的 title 存在且类型正确。",
    topic: "先存成变量会怎样"
  },
  "typescript-focus-extend": {
    opening: "让借阅记录沿用书名，再增加归还日期，不重复写两份书名规则。",
    lead: "借阅记录比书多一个归还日，书名要写两次吗？",
    rows: [["title:\"海\"","从 Book 沿用书名。"],["title:\"山\"","改动书名，不动归还日。"]],
    edit: ["title:\"海\"","title:\"山\"","山:12"],
    requires: ["typescript-6"],
    topic: "给书目加一个归还日"
  },
  "typescript-12": {
    opening: "用交叉类型组合两份要求，让一条记录同时有名字和时长。",
    lead: "竖线表示二选一，连接两种要求的 & 又是什么意思？",
    rows: [["name: \"复习\"","有名称，可以交给 label。"],["name: \"预习\"","标签变了，时长字段还在。"]],
    edit: ["name: \"复习\"","name: \"预习\"","预习:20"],
    requires: ["typescript-focus-extend"],
    text: "session 要同时满足 Named 和 Timed。label 只要求前一部分，可以接收完整记录。若两边要求同一个字段既是文字又是数字，就找不到能填入的普通值。",
    topic: "同时满足两份要求"
  },
  "typescript-3": {
    opening: "用 number[] 保存多笔时长，按顺序取出每项并计算总数。",
    lead: "为什么 minutes 后面有方括号，total 后面却不用？",
    rows: [["[15, 20, 25]","相加三次，最后得到 60。"],["[]","没有数字需要累加。"]],
    edit: ["[15, 20, 25]","[]","0"],
    requires: ["typescript-4"],
    text: "minutes 是一组数字，循环里的 value 每次只有一个数字。total 从 0 出发，依次变成 15、35、60。空数组的每一项也都符合要求，因为没有不合格的项。",
    topic: "逐笔加出总时长"
  },
  "typescript-focus-rest": {
    opening: "给求和函数加上剩余参数，让它能接收零笔、一笔或多笔数字。",
    lead: "函数没有收到任何数字时，还能进入循环吗？",
    rows: [["sum(2,3,5)","收到三笔输入。"],["sum()","没有输入，只剩初值。"]],
    edit: ["sum(2,3,5)","sum()","0"],
    requires: ["typescript-3","typescript-focus-params"],
    topic: "把几笔输入收成一组"
  },
  "typescript-focus-array-missing": {
    opening: "在读取数组第一项后检查是否缺失，保留有效的零。",
    lead: "明明写了 number[]，为什么第一项可能不是数字？",
    rows: [["values: number[] = []","下标 0 还没有元素。"],["values: number[] = [0]","第一项存在，翻倍后仍是零。"]],
    edit: ["values: number[] = []","values: number[] = [0]","0"],
    requires: ["typescript-3","typescript-32"],
    text: "先读 values[0]，再和 undefined 做严格比较。用 if (first) 会把 0 和缺失混在一起。返回首项的函数可以主动标出 number | undefined，让调用者也考虑空数组。",
    topic: "空清单的第一项"
  },
  "typescript-11": {
    opening: "用只读元组固定一对坐标的长度和顺序，通过解构分别取值。",
    lead: "同样是装数字，坐标为什么不用普通数组？",
    rows: [["[2, 3]","两个位置都填好了。"],["[-2, 2]","两个位置仍是数字，相加抵消。"]],
    edit: ["[2, 3]","[-2, 2]","0"],
    requires: ["typescript-focus-array-missing"],
    text: "声明中的 [number, number] 要求两个数字。函数内的 [x,y] 则是按顺序给它们起名。只给一个数字无法满足这个元组；readonly 又限制了从 point 写回的操作。",
    topic: "两个位置分别代表什么"
  },
  "typescript-focus-readonly-boundary": {
    opening: "通过两个名字观察同一个对象，弄清只读限制的是哪一条写入路径。",
    lead: "没有通过 view 写入，为什么它看到的数字也变了？",
    rows: [["source.minutes = 20","直接修改共享对象。"],["const copy = { ...source, minutes: 20 }","新建对象，view 仍看原件。"]],
    edit: ["source.minutes = 20","const copy = { ...source, minutes: 20 }","10"],
    requires: ["typescript-11","typescript-5"],
    text: "source 和 view 最初都指向同一条记录。view.minutes = 20 会报错，但 source.minutes = 20 允许执行。想保存旧值，先像改动版一样创建另一条记录。",
    topic: "谁能修改这条记录"
  },
  "typescript-8": {
    opening: "给数组里的每个对象规定相同字段，用 filter 选出短课并输出标题。",
    lead: "筛选条件返回真假，为什么最后还能读到标题？",
    rows: [["item.hours <= 3","变量课符合要求。"],["item.hours > 3","改选时长超过三小时的项目课。"]],
    edit: ["item.hours <= 3","item.hours > 3","项目"],
    requires: ["typescript-3","typescript-5"],
    text: "第一个对象的 hours 为 2，判断为真，留下整个对象；第二个为 6，判断为假。for...of 拿到保留的对象，再读 title。若没有命中，循环就不会打印任何一行。",
    topic: "先选课程再读标题"
  },
  "typescript-9": {
    opening: "写一个只累计已完成时长的函数，把筛选和累加放在同一轮循环里。",
    lead: "一条记录写了 30 分钟，就一定要加进总数吗？",
    rows: [["minutes:30,done:false","尚未完成，不计入总数。"],["minutes:30,done:true","完成后再加上这 30 分钟。"]],
    edit: ["minutes:30,done:false","minutes:30,done:true","50"],
    requires: ["typescript-8","typescript-4"],
    text: "先定一个起点 total = 0。第一条为真，加 20；第二条为假，跳过。独立应用还要求剔除负数，就把 item.minutes > 0 用 && 接到完成条件后面。",
    topic: "只加已经完成的时间"
  },
  "typescript-focus-unknown": {
    opening: "用 unknown 接收内容不定的输入，确认是文字之后再整理空格。",
    lead: "编号 12 和名字都可能传进来，能直接去空格吗？",
    rows: [["clean(12)","收到数字，不执行文字方法。"],["clean(\" 12 \")","引号里是文字，可以去掉空格。"]],
    edit: ["clean(12)","clean(\" 12 \")","北\n12"],
    requires: ["typescript-2"],
    topic: "先认出文字再去空格"
  },
  "typescript-focus-type-erasure": {
    opening: "比较 as 断言和 Number 转换，观察同一个加号何时拼接、何时求和。",
    lead: "明明写了 as number，为什么加一得到 201？",
    rows: [["raw as unknown as number","编译器按数字看，实际仍是文字。"],["Number(raw)","先转换，再做数字加法。"]],
    edit: ["raw as unknown as number","Number(raw)","number\n21"],
    requires: ["typescript-focus-unknown","typescript-focus-diagnostic"],
    text: "as number 只是在编译时告诉 TypeScript‘先按数字看’，它不会在运行时改造数据。raw 仍然是文字 \"20\"，所以加 1 仍是拼接成 \"201\"；只有 Number(raw) 才真的把文字转换成数字。记住：断言不是转换，也不是验证。",
    topic: "两种写法算出的加一"
  },
  "typescript-focus-has-key": {
    opening: "用一个只在某类记录中出现的字段，区分纸书和录音。",
    lead: "当页数为零，程序还能认出纸书吗？",
    rows: [["unit({pages:0})","查到 pages 这个键。"],["unit({minutes:9})","没有 pages，按录音显示。"]],
    edit: ["unit({pages:0})","unit({minutes:9})","9分"],
    requires: ["typescript-focus-unknown","typescript-12"],
    topic: "页数和分钟数"
  },
  "typescript-13": {
    opening: "把数字检查封装成类型守卫，让调用处知道什么时候可以加一。",
    lead: "为什么数字 4 得到 5，而文字 4 显示无效？",
    rows: [["addOne(4)","是有限数字，可以加一。"],["addOne(Infinity)","虽然是 number，却不是有限数。"]],
    edit: ["addOne(4)","addOne(Infinity)","无效\n无效"],
    requires: ["typescript-focus-unknown"],
    text: "value is number 是给调用者的承诺。这里还额外筛掉了无穷大和 NaN，所以没通过不代表一定不是数字。若需要在两支都准确推断，把 typeof 判断和有限性判断拆开。",
    topic: "用一个函数确认数字"
  },
  "typescript-focus-assertion-not-validation": {
    opening: "逐层检查解析结果，判断时长字段是不是有限的非负数字。",
    lead: "得到一个对象以后，为什么还不能直接拿 minutes 计算？",
    rows: [["\"minutes\":\"20\"","有这个键，值却是文字。"],["\"minutes\":0","有这个键，值是合法的零。"]],
    edit: ["\"minutes\":\"20\"","\"minutes\":0","true"],
    requires: ["typescript-13","typescript-focus-has-key","typescript-focus-type-erasure"],
    text: "先排除不是对象的值和 null，再问 minutes 是否存在。最后才有条件查看它的类型、是否有限和是否非负。单独写 as 不能替你做其中任何一步。",
    topic: "逐项核对时长字段"
  },
  "typescript-14": {
    opening: "用 kind 标出成功或失败，让每个分支只能读取自己拥有的字段。",
    lead: "读取数量前，哪一个字段能证明这是成功记录？",
    rows: [["value: 6","成功分支带数量。"],["value: 0","数量为零不会改变状态。"]],
    edit: ["value: 6","value: 0","数量:0\n离线"],
    requires: ["typescript-7","typescript-12"],
    text: "两个对象都有 kind，值却不同。检查 kind === \"ok\" 后才能读 value；否则剩下 error，正好有 message。把读取顺序倒过来，编译器就无法确认 value 存在。",
    topic: "根据结果选字段"
  },
  "typescript-focus-result-union": {
    opening: "让布尔标记区分成功和失败，分别展示结果或原因。",
    lead: "保存成功但耗时为零，该显示失败原因吗？",
    rows: [["value: 0","成功，耗时为零。"],["value: 15","还是成功，只是耗时变了。"]],
    edit: ["value: 0","value: 15","时长:15\n输入无效"],
    requires: ["typescript-14"],
    text: "先看 ok，再读 value。若只试大于零的成功值，很容易漏掉零这个边界。失败记录只有 message，根本不需要伪造一个负时长。",
    topic: "成功也可以是零"
  },
  "typescript-15": {
    opening: "用 never 检查 switch 是否照顾到了所有动作。",
    lead: "增加暂停动作，却忘了给它写分支，怎样在编译时发现？",
    rows: [["label(\"start\")","进入开始分支。"],["label(\"stop\").length","读取停止标签的文字长度。"]],
    edit: ["label(\"start\")","label(\"stop\").length","2"],
    requires: ["typescript-14"],
    text: "start 和 stop 两个分支都 return 后，正常情况下没有剩余值能到 default。若加入 pause 却没写 case，这时剩下的 pause 不能传给只接受 never 的函数。",
    topic: "找出遗漏的动作"
  },
  "typescript-16": {
    opening: "给回调写清输入和返回值，再让 map 逐项调用它。",
    lead: "箭头两边的 number 分别说的是哪个数字？",
    rows: [["value * 3","每个输入交回它的三倍。"],["value / 2","同样是数字输入和数字输出，算法变为减半。"]],
    edit: ["value * 3","value / 2","1,2"],
    requires: ["typescript-8","typescript-4"],
    text: "在类型位置，(value:number) => number 是约定。在调用位置，value => value * 3 才是算法。若回调需要判断是否达标，返回类型就要换成 boolean。",
    topic: "给换算方法写约定"
  },
  "typescript-focus-void": {
    opening: "让回调只负责收集数字，分清数组的变化和函数返回的值。",
    lead: "push 返回新长度，为什么回调还能写 void？",
    rows: [["save(7)","写入一项。"],["save(0)","零也能进数组。"]],
    edit: ["save(7)","save(0)","0"],
    requires: ["typescript-16"],
    topic: "存进去了就够了"
  },
  "typescript-17": {
    opening: "给两种输入分别写重载，让调用者知道本次拿到的是文字还是数字。",
    lead: "同一个 convert，为什么第二次调用的结果可以加一？",
    rows: [["convert(\"7\")","走文字入口，返回数字。"],["convert(\"0\")","得到数字零，再加一。"]],
    edit: ["convert(\"7\")","convert(\"0\")","12\n1"],
    requires: ["typescript-16","typescript-2"],
    text: "前两行只列出允许的调用方式。第三行开始才是共享的函数体，实际运行 typeof 来选择转换。第一行打印的 12 是文字，单看控制台很难区分，可以再用 typeof 检查。",
    topic: "同名函数的两个入口"
  },
  "typescript-18": {
    opening: "用泛型把数组元素和函数返回值联系起来，还要给空数组留下位置。",
    lead: "一份函数既取数字又取文字，怎样记住每次的元素类型？",
    rows: [["first([3, 7])","这次 T 为数字。"],["first<number>([])","明确给出元素类型，却没有第一项。"]],
    edit: ["first([3, 7])","first<number>([])","空\n海"],
    requires: ["typescript-focus-array-missing","typescript-17"],
    text: "读 first<T> 时先把 T 当作待填写的类型。传入数字数组，T[] 对应 number[]，返回 number 或 undefined。第二次独立推断，换成 string 或 undefined。",
    topic: "把第一项的类型带出来"
  },
  "typescript-focus-generic-vs-any": {
    opening: "比较泛型和 any，观察装箱后还能不能知道里面是什么。",
    lead: "把数字和文字分别装箱，为什么能对第二项调用文字方法？",
    rows: [["box(\"星图\")","中文转大写时外观不变。"],["box(\"sky\")","英文能看出大写结果。"]],
    edit: ["box(\"星图\")","box(\"sky\")","10\nSKY"],
    requires: ["typescript-18","typescript-11"],
    text: "box(5) 这次推断出数字，box(\"星图\") 这次推断出文字。把前者也拿去调用 toUpperCase 会被拦住。若用 any，调用处就少了这条线索。",
    topic: "装箱以后还能做什么"
  },
  "typescript-19": {
    opening: "在泛型上写出最少要求，让文字和数组都能使用同一个长度函数。",
    lead: "两个完全不同的输入，凭什么都能读 length？",
    rows: [["lengthOf(\"hello\")","文字有长度。"],["lengthOf(\"\")","空文字也有长度，只是为零。"]],
    edit: ["lengthOf(\"hello\")","lengthOf(\"\")","0\n2"],
    requires: ["typescript-18"],
    text: "单写 T 时连数字也可能传进来。加上 extends {length:number} 后，函数知道输入一定提供数字长度。调用者仍可传进带有其他字段的对象。",
    topic: "文字和数组有什么共同点"
  },
  "typescript-21": {
    opening: "从现有对象取得类型，再取出某一个字段或数组元素的类型。",
    lead: "为什么这里写了 typeof，却没在屏幕上看到类型名称？",
    rows: [["next: Limit = 12","Limit 取自可改写的数字属性。"],["next: Limit = 0","这个属性并不只允许初始的 10。"]],
    edit: ["next: Limit = 12","next: Limit = 0","0"],
    requires: ["typescript-5","typescript-3"],
    text: "在 type 右边，typeof settings 表示取整份类型，Settings[\"limit\"] 表示取其中一格。数组 rows 则用 (typeof rows)[number] 取元素类型，number 在这里不是具体下标。",
    topic: "从设置里取出类型"
  },
  "typescript-focus-keys": {
    opening: "用 keyof 给字段选择器列一份名单，让拼错的名字在运行前就被发现。",
    lead: "想让编辑器发现页数字段被拼错，键名应该写成任意文字吗？",
    rows: [["keyof Book = \"pages\"","选中页数，读出数字。"],["keyof Book = \"title\"","选中书名，读出文字。"]],
    edit: ["keyof Book = \"pages\"","keyof Book = \"title\"","海"],
    requires: ["typescript-21"],
    topic: "把键名列成一份清单"
  },
  "typescript-20": {
    opening: "用两个类型参数约定对象和键，让读字段的函数返回对应类型。",
    lead: "拿到 price 后，为什么能马上加 2？",
    rows: [["price: 8","读取 price 得到数字。"],["price: 0","价格为零也能参加运算。"]],
    edit: ["price: 8","price: 0","2"],
    requires: ["typescript-focus-keys","typescript-19"],
    text: "先把 T 看成商品对象，再把 K 看成‘从对象里挑的键’。K extends keyof T 的意思是：只能挑对象确实拥有的键。挑到 price 时，T[K] 就是 number；keyof 负责列出键名，T[K] 负责取得对应字段类型。",
    topic: "让价格可以继续计算"
  },
  "typescript-focus-key-value-pair": {
    opening: "让同一个取值函数按键返回文字或数字，避免把两种结果混在一起。",
    lead: "明明都叫 read，为什么第一次能乘二，第二次却能取文字长度？",
    rows: [["read(lesson, \"title\")","读到标题本身。"],["read(lesson, \"title\").length","对文字取长度，分钟数不受影响。"]],
    edit: ["read(lesson, \"title\")","read(lesson, \"title\").length","40\n2"],
    requires: ["typescript-20"],
    text: "若只写 T[keyof T]，返回值会把所有字段类型合成 string | number，调用者还得重新判断。T[K] 会保留本次传入的具体键：读 minutes 得到 number，读 title 得到 string。",
    topic: "一个函数两种返回值"
  },
  "typescript-22": {
    opening: "保留对象的字段名，把每一项的类型换成布尔值，记录表单校验结果。",
    lead: "姓名是文字，为什么校验表里的姓名一项却是 true？",
    rows: [["name: true","这一格回答姓名是否合格。"],["name: false","把姓名一项也标为未通过。"]],
    edit: ["name: true","name: false","false\nfalse"],
    requires: ["typescript-focus-keys","typescript-19"],
    text: "先列出 keyof Profile 的两个名字 name 和 age。K in 依次代表这两个键，冒号后的 boolean 指定每格的新类型。实际的真假值仍要自己填。",
    topic: "从资料表到校验表"
  },
  "typescript-focus-conditional": {
    opening: "把文字和数字组成的联合拆开，只留下其中的文字类型。",
    lead: "文字和数字混在一个联合里，怎样在类型层只留下文字？",
    rows: [["\"青\"","一个合法的文字值。"],["\"12\"","数字外有引号，仍然是文字。"]],
    edit: ["\"青\"","\"12\"","12"],
    requires: ["typescript-19","typescript-15"],
    topic: "从联合中挑出文字"
  },
  "typescript-23": {
    opening: "让 infer 从数组里取出元素类型，并看懂不匹配时的另一条路。",
    lead: "把 number[] 填进模板，U 最后代表什么？",
    rows: [["ElementOf<number[]> = 7","匹配数组，提出 number。"],["ElementOf<number> = 2","输入本身是数字类型，走另一支。"]],
    edit: ["ElementOf<number[]> = 7","ElementOf<number> = 2","3"],
    requires: ["typescript-focus-conditional","typescript-11"],
    text: "把 readonly (infer U)[] 看成留了一个空位的数组模板。number[] 能放进去，空位就填 number。若匹配 {value: infer V}，同理可以取出 value 的类型。",
    topic: "取出数组里的元素类型"
  },
  "typescript-24": {
    opening: "把固定前缀和有限动作拼成事件名，让编辑器发现拼写错误。",
    lead: "允许 add 和 remove 两个动作，完整的事件名有几个？",
    rows: [["emit(\"task:add\")","前缀和动作都符合约定。"],["emit(\"task:add\"); emit(\"task:remove\")","依次发出两个合法事件。"]],
    edit: ["emit(\"task:add\")","emit(\"task:add\"); emit(\"task:remove\")","task:add\ntask:remove"],
    requires: ["typescript-7"],
    text: "在类型位置，反引号中的 ${Action} 依次取 add、remove。得到的联合只有 task:add 和 task:remove。真正打印的仍是调用时传入的文字。",
    topic: "限定事件名的写法"
  },
  "typescript-25": {
    opening: "用 Partial 描述只改一项的补丁，用 Required 要求默认配置填齐。",
    lead: "只改年龄，姓名怎样保留下来？",
    rows: [["{ age: 19 }","补丁只带年龄。"],["{ name: \"小林\" }","改成只换名字，年龄沿用旧值。"]],
    edit: ["{ age: 19 }","{ name: \"小林\" }","小林:18"],
    requires: ["typescript-22","typescript-10"],
    text: "展开 old 先放入姓名和年龄，再展开 patch。后写的同名字段覆盖前面的内容。把顺序颠倒，旧值就会盖回去。Partial 只改变能传哪些字段，不负责合并。",
    topic: "给旧资料打补丁"
  },
  "typescript-26": {
    opening: "用 Pick 选字段、Omit 去字段，再用 Record 补齐状态对应的文字。",
    lead: "只声明一个公开类型，原对象里的其他字段会消失吗？",
    rows: [["labels.open","查开放状态。"],["labels[\"closed\"]","换一个键查关闭状态。"]],
    edit: ["labels.open","labels[\"closed\"]","阿青:关"],
    requires: ["typescript-focus-keys","typescript-25"],
    text: "Pick<User,\"name\"> 与 Omit<User,\"password\"> 在这两个字段的例子里结果相同。真正只保留姓名，是因为创建了新对象。Record 还要求 open 和 closed 两个键都填好。",
    topic: "只公开需要的字段"
  },
  "typescript-focus-dictionary": {
    opening: "让登记表接收不同的房间号，读到没登记的房间时显示提示。",
    lead: "要把零人和未登记分开，查不到房号时该返回什么？",
    rows: [["rooms[\"B\"]","找不到 B，显示提示。"],["rooms[\"A\"]","找到了人数零，保留这个数字。"]],
    edit: ["rooms[\"B\"]","rooms[\"A\"]","0"],
    requires: ["typescript-26","typescript-focus-array-missing"],
    topic: "查一间未登记的房间"
  },
  "typescript-28": {
    opening: "把 as const 和 satisfies 放在一起，既核对配置格式，又保留具体选项。",
    lead: "怎样既检查 mode 拼写，又让编译器记住选的是 compact？",
    rows: [["limit: 5","把 5 作为固定值保留。"],["limit: 0","仍然是合法数字，是否允许零另由业务决定。"]],
    edit: ["limit: 5","limit: 0","compact:0"],
    requires: ["typescript-26","typescript-focus-literal-widening"],
    text: "as const 保留这份对象字面量里的具体值并加上只读限制，satisfies Config 再核对结构。若把模式误拼成 compcat，这一行就会报错。",
    topic: "保留具体的配置值"
  },
  "typescript-29": {
    opening: "把计数保存在类里，由构造器设置初值，再通过公开方法修改和读取。",
    lead: "为什么外面要调用 current，而不直接取 value？",
    rows: [["counter.add();","从 2 开始加一次。"],["counter.add(); counter.add();","同一个实例再多加一次。"]],
    edit: ["counter.add();","counter.add(); counter.add();","4"],
    requires: ["typescript-6"],
    text: "new Counter(2) 调用构造器，把 2 写进这个实例的 value。add 和 current 中的 this 都是调用它们的计数器。private 提醒类外代码走公开方法。",
    topic: "一个计数器的内部状态"
  },
  "typescript-focus-implements": {
    opening: "用接口规定怎样算运费，再让一个类给出具体算法。",
    lead: "接口写了计算费用的方法，类里还要自己写算法吗？",
    rows: [["cost(2)","按两件收费。"],["cost(0)","没有订购时不产生费用。"]],
    edit: ["cost(2)","cost(0)","0"],
    requires: ["typescript-29","typescript-6"],
    topic: "谁来实现运费算法"
  },
  "typescript-30": {
    opening: "让每个容器实例在创建时决定收哪类数据，取不到首项时给出提示。",
    lead: "创建了文字容器，是否就能保证里面有文字？",
    rows: [["store.add(\"海\");","先存入一项再读。"],["// 暂不存入","容器合法，但仍是空的。"]],
    edit: ["store.add(\"海\");","// 暂不存入","空"],
    requires: ["typescript-29","typescript-18"],
    text: "把 Store<string> 里的 string 代进 T，items 成为文字数组，add 只收文字。first 返回 string 或 undefined，调用者用 ?? 把缺失显示为“空”。",
    topic: "开一间只存文字的仓库"
  },
  "typescript-31": {
    opening: "把对象类型和函数从一个文件交给另一个文件，分清两种导入。",
    lead: "Item 和 label 都能导出，为什么运行时只需要 label？",
    rows: [["count: 4","函数读取对象的数量。"],["count: 0","传入零件，标签也显示零。"]],
    edit: ["count: 4","count: 0","纸:0"],
    requires: ["typescript-6","typescript-4"],
    text: "Item 只用于检查，label 要实际被调用。网页先在一个文件里试 export；在本机实验里拆成 item.ts 与 main.ts，比较 import type 和普通 import 在生成文件中的区别。",
    topic: "让两个文件共用一个约定"
  },
  "typescript-focus-config": {
    opening: "把下标访问放到两套编译配置下检查，分清程序结果和编译诊断。",
    lead: "开启额外的下标检查后，第二项会凭空出现吗？",
    rows: [["data[1]","第二项缺席。"],["data[0]","第一项确实存在。"]],
    edit: ["data[1]","data[0]","4"],
    requires: ["typescript-31","typescript-focus-array-missing"],
    topic: "对照两套检查选项"
  },
  "typescript-33": {
    opening: "读懂 Promise 里包着的成功结果，用 await 取值，并在失败时显示原因。",
    lead: "load() 返回的是一条记录，还是一个要等待的结果？",
    rows: [["return { title: \"远行\" };","成功，等待后能读到标题。"],["throw new Error(\"断网\");","等待时抛错，进入 catch。"]],
    edit: ["return { title: \"远行\" };","throw new Error(\"断网\");","断网"],
    requires: ["typescript-focus-unknown","typescript-6"],
    text: "Promise<Item> 里的 Item 说明成功时交出什么。await 成功才执行下一行；若失败，catch 接住的原因先视为 unknown。用 instanceof Error 确认后才读 message。",
    topic: "取到结果或收到错误"
  },
  "typescript-27": {
    opening: "从已有函数取得参数清单和返回类型，再找出异步成功时真正拿到的类型。",
    lead: "函数改了参数，怎样让调用用的数组也跟着接受检查？",
    rows: [["[\"纸\", 4]","依次提供文字和数字。"],["[\"笔\", 0]","两个位置仍然符合原签名。"]],
    edit: ["[\"纸\", 4]","[\"笔\", 0]","笔:0"],
    requires: ["typescript-33","typescript-21","typescript-11"],
    text: "Parameters 取出 [string, number]，...args 才把两项展开传入。ReturnType 取得结果的类型；若函数是 async，再用 Awaited 拆开 Promise，实际取值仍要 await 或 then。",
    topic: "从参数清单到异步结果"
  },
  "typescript-focus-parse": {
    opening: "给一段 JSON 做两次判断：先看能不能读，再看读到的是不是数字。",
    lead: "一段文字能读成 JSON，就一定可以拿来加一吗？",
    rows: [["read(\"[\")","缺少右括号，格式不完整。"],["read(\"true\")","读出布尔值，格式正确但类型不对。"]],
    edit: ["read(\"[\")","read(\"true\")","类型错"],
    requires: ["typescript-33","typescript-focus-unknown"],
    topic: "读不出来还是类型不对"
  },
  "typescript-34": {
    opening: "给解析后的学习记录逐项验收，合格后才显示标题和分钟数。",
    lead: "只看到 minutes 这个键，就可以把它当数字吗？",
    rows: [["\"minutes\":20","数字、有限而且非负。"],["\"minutes\":\"20\"","文字没有通过数字检查。"]],
    edit: ["\"minutes\":20","\"minutes\":\"20\"","无效"],
    requires: ["typescript-focus-parse","typescript-focus-assertion-not-validation"],
    text: "JSON.parse 只能保证‘文字格式正确’，不能保证字段正确。先在 try/catch 里接住格式错误，拿到 unknown 后再确认它是对象、不是 null，并逐项检查 title 和 minutes；任何一步失败都返回‘无效’，通过后才显示记录。",
    topic: "一条记录要过哪些检查"
  },
  "typescript-focus-batch": {
    opening: "从混合列表挑出有效时长，数清楚哪些项被剔除了。",
    lead: "四条输入中，为什么两轮筛选留下的条数不同？",
    rows: [["[0,\"3\",-1,8]","第二项是文字，第三项为负。"],["[0,3,-1,8]","第二项变为数字，可以保留。"]],
    edit: ["[0,\"3\",-1,8]","[0,3,-1,8]","0,3,8"],
    requires: ["typescript-34","typescript-8"],
    topic: "筛掉不合要求的时长"
  },
  "typescript-35": {
    opening: "按动作生成一份新清单，验证原清单仍能用来撤销。",
    lead: "添加任务后，新清单有两项，为什么旧清单的长度还是一？",
    rows: [["{ kind: \"add\", title: \"练习\" }","展开旧清单，再放入新标题。"],["{ kind: \"add\", title: \"测验\" }","换一个新标题，仍保留旧项。"]],
    edit: ["{ kind: \"add\", title: \"练习\" }","{ kind: \"add\", title: \"测验\" }","阅读、测验\n1"],
    requires: ["typescript-focus-readonly-boundary","typescript-14"],
    text: "before 存着阅读。执行 add 时，[...state, action.title] 先新建数组，再放两个标题。clear 则直接交回空数组。两条路都不用改写 before。",
    topic: "新清单和旧清单"
  },
  "typescript-focus-tests": {
    opening: "用刚好达标和差一点达标两组输入，检验比较符号有没有写错。",
    lead: "只测试 11 分，能分清大于 10 和至少 10 吗？",
    rows: [["pass(11)","位于通过线以上。"],["pass(9)","位于通过线以下。"]],
    edit: ["pass(11)","pass(9)","false"],
    requires: ["typescript-15","typescript-4"],
    topic: "恰好达标的那一分"
  },
  "typescript-36": {
    opening: "把验证、筛选、求和和自测连起来，做一份能重复核对的时长报告。",
    lead: "有三条记录，为什么报告里写的是两条和二十分钟？",
    rows: [["minutes: 30, done: false","这条合法但未完成，计条数不计时长。"],["minutes: 30, done: true","条数不变，完成时长多三十分钟。"]],
    edit: ["minutes: 30, done: false","minutes: 30, done: true","2:50"],
    requires: ["typescript-35","typescript-focus-batch","typescript-focus-tests"],
    text: "把混合输入先交给 JSON 解析和记录守卫，得到真正的学习记录后，再分两步筛选：先留下合法记录，再只统计 done 为 true 的非负分钟数。最后用 reduce 从 0 累加，并用一条边界测试确认报告没有把未完成项算进去。",
    topic: "核对有效条数和完成时长"
  }
};
