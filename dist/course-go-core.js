// Platform-authored Go 1.23 lessons. All displayed programs formatted offline with official gofmt.
export const goCore = [
  [
    "类型的行为",
    [
      {
        "title": "方法与指针接收者",
        "objective": "为类型定义方法，理解修改副本与修改原对象的区别。",
        "keyword": "func (",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "学习计时器不仅保存分钟数，也可以拥有“增加分钟”的行为。方法就是带有接收者的函数，把与某种类型紧密相关的操作放在一起，调用时更容易读懂。",
          "示例用 *Counter 作为接收者，c.Add(3) 修改原来的计数器。星号表示接收指针，方法体里仍可直接写 c.Minutes；调用可寻址变量的方法时，Go会帮助取得地址。",
          "值接收者会复制结构体，修改这个副本不会改变调用者。是否使用指针还影响接口的方法集合，不能仅凭“调用时少写一个符号”就认为两种接收者完全一样。",
          "先预测原值十加三得到十三，再运行。把接收者暂时改为 Counter，观察原值不再变化；空指针需要明确处理，本课直接创建了有效的对象。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Counter struct{ Minutes int }\n\nfunc (c *Counter) Add(n int) { c.Minutes += n }\n\nfunc main() {\n\tc := Counter{Minutes: 10}\n\tc.Add(3)\n\tfmt.Println(c.Minutes)\n}\n",
        "expectedOutput": "13\n",
        "tokens": [
          [
            "func (c *Counter) Add",
            "为Counter指针定义可修改原对象的方法。"
          ],
          [
            "c.Add(3)",
            "调用方法并传入增加的分钟数。"
          ],
          [
            "c.Minutes += n",
            "更新接收者指向的原始计数器。"
          ]
        ],
        "quiz": [
          "值接收者中修改普通整数字段会怎样？",
          [
            "修改原对象",
            "只改副本",
            "编译器自动改成指针"
          ],
          1,
          "结构体以值传递，想修改原对象应选合适的指针接收者。"
        ],
        "tip": "需要修改对象时明确使用指针接收者，并用调用前后字段值验证。",
        "practice": [
          "从10分钟增加5分钟，保留指针方法。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Counter struct{ Minutes int }\n\nfunc (c *Counter) Add(n int) { c.Minutes += n }\n\nfunc main() {\n\tc := Counter{Minutes: 10}\n\tc.Add(3)\n\tfmt.Println(c.Minutes)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Counter struct{ Minutes int }\n\nfunc (c *Counter) Add(n int) { c.Minutes += n }\n\nfunc main() {\n\tc := Counter{Minutes: 10}\n\tc.Add(5)\n\tfmt.Println(c.Minutes)\n}\n",
          "15\n"
        ],
        "check": [
          "Add必须修改原对象；修复值接收者导致仍输出10的问题。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Counter struct{ Minutes int }\n\nfunc (c Counter) Add(n int) { c.Minutes += n }\n\nfunc main() {\n\tc := Counter{10}\n\tc.Add(2)\n\tfmt.Println(c.Minutes)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Counter struct{ Minutes int }\n\nfunc (c *Counter) Add(n int) { c.Minutes += n }\n\nfunc main() {\n\tc := Counter{10}\n\tc.Add(2)\n\tfmt.Println(c.Minutes)\n}\n",
          "12\n"
        ],
        "write": [
          "定义Score结构体含Value int，编写指针方法Reset把分数清零；创建值80，调用后输出0。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Score struct{ Value int }\n\nfunc (s *Score) Reset() { s.Value = 0 }\n\nfunc main() {\n\ts := Score{80}\n\ts.Reset()\n\tfmt.Println(s.Value)\n}\n",
          "0\n"
        ]
      },
      {
        "title": "接口与隐式实现",
        "objective": "让不同类型通过相同的方法约定接受同一段处理。",
        "keyword": "interface",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "一张学习卡和一本阅读笔记都能给出自己的标题，显示函数只关心“能提供标题”，不必知道它们保存了多少其他字段。接口描述这种行为约定。",
          "示例的 Named 接口要求 Name() string，Course拥有签名完全一致的方法，所以自动满足接口。Go不用再写implements关键字，display只依赖它需要的行为。",
          "方法名、参数和返回值必须匹配；值类型和指针类型的方法集合也不同。不要把空接口当成可以随意调用任何方法的通行证，接口越小越容易理解和实现。",
          "先读出接口要求，再核对类型的方法签名。迁移题换成可计算面积的类型，重点是通过接口参数调用方法，而不是在显示函数里按具体类型硬编码分支。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Named interface{ Name() string }\ntype Course struct{ Title string }\n\nfunc (c Course) Name() string { return c.Title }\nfunc display(n Named)         { fmt.Println(n.Name()) }\n\nfunc main() {\n\tdisplay(Course{\"Go\"})\n}\n",
        "expectedOutput": "Go\n",
        "tokens": [
          [
            "interface {Name() string}",
            "约定一个无参数、返回string的方法。"
          ],
          [
            "func (c Course) Name() string",
            "Course提供该方法，因此隐式实现Named。"
          ],
          [
            "display(n Named)",
            "调用者只依赖接口约定的行为。"
          ]
        ],
        "quiz": [
          "Go怎样声明满足接口？",
          [
            "必须写implements",
            "方法集合满足即可",
            "只要字段同名即可"
          ],
          1,
          "接口看方法集合，字段并不等于方法。"
        ],
        "tip": "从使用者需要的最少行为定义接口，再核对方法签名。",
        "practice": [
          "新增Note类型实现Named，让display输出“观察笔记”。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Named interface{ Name() string }\ntype Note struct{ Title string }\n\nfunc display(n Named) { fmt.Println(n.Name()) }\n\nfunc main() {\n\tdisplay(Note{\"观察笔记\"})\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Named interface{ Name() string }\ntype Note struct{ Title string }\n\nfunc (n Note) Name() string { return n.Title }\nfunc display(n Named)       { fmt.Println(n.Name()) }\n\nfunc main() {\n\tdisplay(Note{\"观察笔记\"})\n}\n",
          "观察笔记\n"
        ],
        "check": [
          "接口要求Name() string，修复返回int的错误签名。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Named interface{ Name() string }\ntype Course struct{}\n\nfunc (Course) Name() int { return 1 }\n\nfunc main() {\n\tvar n Named = Course{}\n\tfmt.Println(n.Name())\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Named interface{ Name() string }\ntype Course struct{}\n\nfunc (Course) Name() string { return \"课程\" }\n\nfunc main() {\n\tvar n Named = Course{}\n\tfmt.Println(n.Name())\n}\n",
          "课程\n"
        ],
        "write": [
          "定义Area接口要求Area() int，Rectangle含W/H int并用值方法返回乘积；让show(Area)输出面积，用3×4矩形验证。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype Area interface{ Area() int }\ntype Rectangle struct{ W, H int }\n\nfunc (r Rectangle) Area() int { return r.W * r.H }\nfunc show(a Area)             { fmt.Println(a.Area()) }\n\nfunc main() {\n\tshow(Rectangle{3, 4})\n}\n",
          "12\n"
        ]
      },
      {
        "title": "类型断言与类型分支",
        "objective": "从 any 中安全取得具体类型，处理不匹配情况。",
        "keyword": "any",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "从通用容器拿出数据时，拿到的可能是文字，也可能是数字。any是空接口的别名，能保存不同类型的值，但使用具体类型的能力之前需要确认里面装的是什么。",
          "示例用 text,ok:=value.(string) 尝试取得字符串。断言匹配时ok为true，不匹配时返回目标类型零值和false；这使普通输入差异不会直接变成panic。",
          "不带ok的断言在类型不匹配时会panic。类型switch适合处理几种已知类型，默认分支处理其他值；它不等于自动把数字转换成文字，也不能省掉输入校验。",
          "分别用字符串和整数试运行，观察失败断言的空字符串与false。迁移题用类型switch区分类型，先写清支持哪些情况，再决定默认结果。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tvar value any = \"星图\"\n\ttext, ok := value.(string)\n\tfmt.Println(text, ok)\n}\n",
        "expectedOutput": "星图 true\n",
        "tokens": [
          [
            "any",
            "空接口别名，可持有不同具体类型的值。"
          ],
          [
            "value.(string)",
            "断言其中的动态值为string。"
          ],
          [
            "text,ok :=",
            "使用双返回值安全判断断言是否匹配。"
          ]
        ],
        "quiz": [
          "value为int时value.(string)不带ok会怎样？",
          [
            "自动转文字",
            "运行时panic",
            "返回数字文字"
          ],
          1,
          "类型断言不是类型转换，失败的单值断言会panic。"
        ],
        "tip": "普通类型差异优先用双返回值断言或类型switch处理。",
        "practice": [
          "值改为整数7，安全断言string后用%q显示空字符串和false。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tvar value any = \"7\"\n\ttext, ok := value.(string)\n\tfmt.Printf(\"%q %t\\n\", text, ok)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tvar value any = 7\n\ttext, ok := value.(string)\n\tfmt.Printf(\"%q %t\\n\", text, ok)\n}\n",
          "\"\" false\n"
        ],
        "check": [
          "传入整数时应输出“非文字”，修复不安全断言。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tvar value any = 8\n\ttext := value.(string)\n\tfmt.Println(text)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tvar value any = 8\n\ttext, ok := value.(string)\n\tif !ok {\n\t\tfmt.Println(\"非文字\")\n\t} else {\n\t\tfmt.Println(text)\n\t}\n}\n",
          "非文字\n"
        ],
        "write": [
          "定义kind(value any) string，以类型switch区分int返回“整数”、string返回“文字”、其他返回“其他”。依次传入3、\"a\"、true输出三行。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc kind(value any) string {\n\tswitch value.(type) {\n\tcase int:\n\t\treturn \"整数\"\n\tcase string:\n\t\treturn \"文字\"\n\tdefault:\n\t\treturn \"其他\"\n\t}\n}\n\nfunc main() {\n\tfmt.Println(kind(3))\n\tfmt.Println(kind(\"a\"))\n\tfmt.Println(kind(true))\n}\n",
          "整数\n文字\n其他\n"
        ]
      }
    ]
  ],
  [
    "失败与清理",
    [
      {
        "title": "返回错误与错误链",
        "objective": "显式处理 error，并用 %w 与 errors.Is 保留可识别的原因。",
        "keyword": "errors.Is",
        "sources": [
          {
            "title": "Go 标准库 errors",
            "url": "https://pkg.go.dev/errors@go1.23.2"
          },
          {
            "title": "Go 标准库 fmt",
            "url": "https://pkg.go.dev/fmt@go1.23.2"
          }
        ],
        "paragraphs": [
          "文件不存在、输入不合格，是程序可能正常遇到的失败。Go常用额外的error返回值交代原因，调用者必须决定怎样处理，不能只取结果忽略失败。",
          "示例把无效时长表示为ErrMinutes，再用fmt.Errorf和%w补充上下文。errors.Is沿错误链检查是否来自这个原因，而不是比较错误文字是否刚好相同。",
          "%v只把文字格式化出来，不会保留可展开的错误链。包装错误时保留原因，向用户显示时给出有意义的说明；也不要把敏感路径或内部细节无条件暴露在产品界面。",
          "分别传入负数和合法正数，先确认失败时结果不会被当成有效时长使用。修改上下文文字后，errors.Is仍应识别同一个原因，这正是错误链的作用。"
        ],
        "example": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrMinutes = errors.New(\"时长不合法\")\n\nfunc minutes(n int) (int, error) {\n\tif n <= 0 {\n\t\treturn 0, fmt.Errorf(\"记录失败: %w\", ErrMinutes)\n\t}\n\treturn n, nil\n}\n\nfunc main() {\n\t_, err := minutes(-1)\n\tfmt.Println(errors.Is(err, ErrMinutes))\n}\n",
        "expectedOutput": "true\n",
        "tokens": [
          [
            "(int,error)",
            "同时返回有效结果与失败信息。"
          ],
          [
            "fmt.Errorf(\"... %w\",err)",
            "补充上下文并包装原始错误。"
          ],
          [
            "errors.Is(err,ErrMinutes)",
            "沿错误链检查指定原因。"
          ]
        ],
        "quiz": [
          "包装error并保留错误链应使用什么？",
          [
            "%v",
            "%w",
            "%d"
          ],
          1,
          "%w会包装错误，errors.Is能继续检查原因。"
        ],
        "tip": "先检查err再用结果；机器判断用errors.Is，文字负责解释。",
        "practice": [
          "改为合法时长5，显示返回值和是否匹配ErrMinutes。",
          "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrMinutes = errors.New(\"invalid\")\n\nfunc minutes(n int) (int, error) {\n\tif n <= 0 {\n\t\treturn 0, ErrMinutes\n\t}\n\treturn n, nil\n}\n\nfunc main() {\n\tn, err := minutes(-1)\n\tfmt.Println(n, errors.Is(err, ErrMinutes))\n}\n",
          "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrMinutes = errors.New(\"invalid\")\n\nfunc minutes(n int) (int, error) {\n\tif n <= 0 {\n\t\treturn 0, ErrMinutes\n\t}\n\treturn n, nil\n}\n\nfunc main() {\n\tn, err := minutes(5)\n\tfmt.Println(n, errors.Is(err, ErrMinutes))\n}\n",
          "5 false\n"
        ],
        "check": [
          "保留包装后的原因，使errors.Is能识别ErrMissing。",
          "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrMissing = errors.New(\"missing\")\n\nfunc main() {\n\terr := fmt.Errorf(\"读取失败: %v\", ErrMissing)\n\tfmt.Println(errors.Is(err, ErrMissing))\n}\n",
          "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrMissing = errors.New(\"missing\")\n\nfunc main() {\n\terr := fmt.Errorf(\"读取失败: %w\", ErrMissing)\n\tfmt.Println(errors.Is(err, ErrMissing))\n}\n",
          "true\n"
        ],
        "write": [
          "定义ErrScore，score(n)在n<0或n>100时返回该错误，否则返回n,nil。传入101，使用errors.Is匹配后输出“分数越界”。",
          "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrScore = errors.New(\"score\")\n\nfunc score(n int) (int, error) {\n\tif n < 0 || n > 100 {\n\t\treturn 0, ErrScore\n\t}\n\treturn n, nil\n}\n\nfunc main() {\n\t_, err := score(101)\n\tif errors.Is(err, ErrScore) {\n\t\tfmt.Println(\"分数越界\")\n\t}\n}\n",
          "分数越界\n"
        ]
      },
      {
        "title": "defer 与资源生命周期",
        "objective": "在函数退出时执行清理，理解后进先出的执行顺序。",
        "keyword": "defer",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "借来的工具用完要归位，打开的资源离开函数前要关闭。defer把清理动作登记在获取成功之后，让正常返回和提前返回都能经过同一个清理位置。",
          "defer不会立即调用函数，而是等当前函数返回时执行。多个defer按后进先出的顺序运行；普通调用仍按代码顺序执行，因此能清楚观察到登记和执行的差别。",
          "defer调用的参数会在登记时求值，闭包读取变量则要注意读取时机。把大量资源的defer放进长循环可能直到整个函数结束才释放，应使用短函数控制生命周期。",
          "先预测示例的三行输出，再运行核对。文件关闭还可能返回错误，正式写文件时需要按用途处理；这节先用可见文字理解清理时机，文件课再应用它。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc work() { defer fmt.Println(\"清理\"); fmt.Println(\"开始\"); fmt.Println(\"结束\") }\n\nfunc main() {\n\twork()\n}\n",
        "expectedOutput": "开始\n结束\n清理\n",
        "tokens": [
          [
            "defer fmt.Println(\"清理\")",
            "登记一个当前函数返回时执行的调用。"
          ],
          [
            "fmt.Println(\"开始\")",
            "普通调用立即执行，登记的defer留到当前函数返回时。"
          ],
          [
            "后进先出",
            "多个defer会按登记顺序的反方向执行。"
          ]
        ],
        "quiz": [
          "先defer A，再defer B，返回时顺序是？",
          [
            "A B",
            "B A",
            "并行随机"
          ],
          1,
          "defer使用后进先出的顺序。"
        ],
        "tip": "获取成功后登记清理，明确defer属于哪个函数的生命周期。",
        "practice": [
          "增加第二个defer，先登记“关门”再登记“关灯”，显示“工作”后按逆序清理。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tdefer fmt.Println(\"关门\")\n\tfmt.Println(\"工作\")\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tdefer fmt.Println(\"关门\")\n\tdefer fmt.Println(\"关灯\")\n\tfmt.Println(\"工作\")\n}\n",
          "工作\n关灯\n关门\n"
        ],
        "check": [
          "清理应在“工作”之后，修复普通调用为延迟调用。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tdefer func() {}()\n\tfmt.Println(\"清理\")\n\tfmt.Println(\"工作\")\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tdefer fmt.Println(\"清理\")\n\tfmt.Println(\"工作\")\n}\n",
          "工作\n清理\n"
        ],
        "write": [
          "定义readiness(ok bool)，先defer输出“完成清理”；ok=false时输出“提前结束”并return，否则输出“继续”。只调用readiness(false)。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc readiness(ok bool) {\n\tdefer fmt.Println(\"完成清理\")\n\tif !ok {\n\t\tfmt.Println(\"提前结束\")\n\t\treturn\n\t}\n\tfmt.Println(\"继续\")\n}\n\nfunc main() {\n\treadiness(false)\n}\n",
          "提前结束\n完成清理\n"
        ]
      },
      {
        "title": "panic 与 recover 的边界",
        "objective": "理解异常展开与恢复位置，普通输入错误仍用 error。",
        "keyword": "recover",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "程序出现无法继续的状态时，panic会沿当前goroutine的调用栈展开，同时执行已登记的defer。它适合表达异常状态，不是替代每个普通校验分支的快捷方式。",
          "recover需要在同一goroutine的延迟函数中直接调用。示例在run内部登记恢复，再触发panic，恢复后run返回，外面的main得以继续打印“继续主程序”。",
          "恢复不会回到原panic语句的下一行重试，不能修好已经丢失的工作。其他goroutine的panic也不能由main的defer跨协程捕获，资源和状态仍需要明确保护。",
          "先预测panic后那句文字不会出现，再运行。迁移题将特定异常转成可检查的返回值，普通负数输入应优先在进入核心逻辑前返回error。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc run() {\n\tdefer func() {\n\t\tif recover() != nil {\n\t\t\tfmt.Println(\"已恢复\")\n\t\t}\n\t}()\n\tpanic(\"异常\")\n}\n\nfunc main() {\n\trun()\n\tfmt.Println(\"继续主程序\")\n}\n",
        "expectedOutput": "已恢复\n继续主程序\n",
        "tokens": [
          [
            "panic(\"异常\")",
            "开始当前goroutine的异常展开。"
          ],
          [
            "defer func(){...}()",
            "在函数返回或异常展开时执行恢复逻辑。"
          ],
          [
            "recover()",
            "在正确的延迟函数位置取得当前panic值。"
          ]
        ],
        "quiz": [
          "recover后会回到panic下一行吗？",
          [
            "会",
            "不会，恢复的函数返回",
            "自动重试三次"
          ],
          1,
          "恢复停止展开后，拥有该defer的函数返回。"
        ],
        "tip": "同一goroutine内在defer中recover；普通失败使用error。",
        "practice": [
          "恢复时显示panic的实际内容“停止”，然后main显示“结束”。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc run() {\n\tdefer func() {\n\t\tif recover() != nil {\n\t\t\tfmt.Println(\"已恢复\")\n\t\t}\n\t}()\n\tpanic(\"停止\")\n}\n\nfunc main() {\n\trun()\n\tfmt.Println(\"结束\")\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc run() {\n\tdefer func() {\n\t\tif value := recover(); value != nil {\n\t\t\tfmt.Println(value)\n\t\t}\n\t}()\n\tpanic(\"停止\")\n}\n\nfunc main() {\n\trun()\n\tfmt.Println(\"结束\")\n}\n",
          "停止\n结束\n"
        ],
        "check": [
          "恢复必须放进延迟函数；修复直接recover后仍然panic的问题。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc run() { recover(); panic(\"失败\") }\n\nfunc main() {\n\trun()\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc run() {\n\tdefer func() {\n\t\tif recover() != nil {\n\t\t\tfmt.Println(\"恢复成功\")\n\t\t}\n\t}()\n\tpanic(\"失败\")\n}\n\nfunc main() {\n\trun()\n}\n",
          "恢复成功\n"
        ],
        "write": [
          "编写safe() (ok bool)，默认返回true；函数内defer捕获panic时把命名返回值ok设为false，再主动panic(\"test\")。main调用safe输出false。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc safe() (ok bool) {\n\tok = true\n\tdefer func() {\n\t\tif recover() != nil {\n\t\t\tok = false\n\t\t}\n\t}()\n\tpanic(\"test\")\n}\n\nfunc main() {\n\tfmt.Println(safe())\n}\n",
          "false\n"
        ]
      }
    ]
  ],
  [
    "集合与泛型",
    [
      {
        "title": "切片共享与复制",
        "objective": "识别切片共享底层数组，使用 copy 创建独立数据。",
        "keyword": "copy",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "从一张清单截取前两项，好像拿到一份新清单，实际上Go切片可能仍看着同一块底层数组。修改子切片的元素，会影响原切片对应位置。",
          "示例先make出长度相同的新切片，再copy复制元素。修改副本的首项后，原切片仍保留十，新切片变成九十九；这才建立了独立的整数存储。",
          "copy复制的数量取两边长度较小值，不会自动扩展目标长度。append可能复用容量也可能重新分配，不能依赖它总是共享或总是独立；含指针元素的复制仍可能共享指向对象。",
          "先画出两个切片指向哪里，再运行核对原值与副本。测试空切片和不同长度目标，解释实际复制数量，比仅记住copy这个函数名更重要。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\toriginal := []int{10, 20}\n\tcloned := make([]int, len(original))\n\tcopy(cloned, original)\n\tcloned[0] = 99\n\tfmt.Println(original[0], cloned[0])\n}\n",
        "expectedOutput": "10 99\n",
        "tokens": [
          [
            "make([]int,len(original))",
            "创建有实际长度的独立目标切片。"
          ],
          [
            "copy(cloned,original)",
            "将可容纳的元素复制到目标。"
          ],
          [
            "cloned[0]=99",
            "修改副本的整数不会改变原数组。"
          ]
        ],
        "quiz": [
          "make([]int,0,3)后copy能直接复制3项吗？",
          [
            "能，容量够了",
            "不能，copy看长度",
            "copy会自动append"
          ],
          1,
          "copy以长度为界，容量不是当前可写入的元素个数。"
        ],
        "tip": "区分长度、容量和共享底层数组；复制前给目标正确长度。",
        "practice": [
          "目标只需要前两项，显示实际复制数量2和副本。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tsource := []int{1, 2, 3}\n\tdst := make([]int, 0, 2)\n\tn := copy(dst, source)\n\tfmt.Println(n, dst)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tsource := []int{1, 2, 3}\n\tdst := make([]int, 2)\n\tn := copy(dst, source)\n\tfmt.Println(n, dst)\n}\n",
          "2 [1 2]\n"
        ],
        "check": [
          "副本修改后原值应仍为5；修复共享切片。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\toriginal := []int{5, 6}\n\tcloned := original[:]\n\tcopy(cloned, original)\n\tcloned[0] = 9\n\tfmt.Println(original[0])\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\toriginal := []int{5, 6}\n\tcloned := make([]int, len(original))\n\tcopy(cloned, original)\n\tcloned[0] = 9\n\tfmt.Println(original[0])\n}\n",
          "5\n"
        ],
        "write": [
          "写clone(values []int) []int，make相同长度并copy；复制[2,4,6]后把副本最后一项改成8，输出原列表和新列表两行。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc clone(values []int) []int {\n\tresult := make([]int, len(values))\n\tcopy(result, values)\n\treturn result\n}\n\nfunc main() {\n\ta := []int{2, 4, 6}\n\tb := clone(a)\n\tb[2] = 8\n\tfmt.Println(a)\n\tfmt.Println(b)\n}\n",
          "[2 4 6]\n[2 4 8]\n"
        ]
      },
      {
        "title": "映射的稳定输出与排序",
        "objective": "先收集 map 键并排序，使统计结果可重复。",
        "keyword": "sort.",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "Go 标准库 sort",
            "url": "https://pkg.go.dev/sort@go1.23.2"
          }
        ],
        "paragraphs": [
          "按科目累计时长适合用map，但报表需要稳定的顺序。Go没有保证map遍历顺序，运行一次刚好整齐，也不能据此把这个顺序写进答案。",
          "示例先用range收集所有科目名，sort.Strings把键按字典序排好，再按这个顺序读取map。数据查找仍用map，展示顺序则由切片明确管理。",
          "给map赋值前要确保已经初始化，nil map可以读却不能直接写。按数值排序时还要说明并列的次序，例如时长相同再按名称，保证比较规则完整。",
          "用两个科目先手算顺序，再多次运行确认输出稳定。迁移题按时长降序排序结构体切片，在并列时加入名称升序，而不是依赖原map顺序。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\tminutes := map[string]int{\"Python\": 20, \"Go\": 30}\n\tkeys := make([]string, 0, len(minutes))\n\tfor key := range minutes {\n\t\tkeys = append(keys, key)\n\t}\n\tsort.Strings(keys)\n\tfor _, key := range keys {\n\t\tfmt.Println(key, minutes[key])\n\t}\n}\n",
        "expectedOutput": "Go 30\nPython 20\n",
        "tokens": [
          [
            "for key := range minutes",
            "遍历取得键，但此时不承诺次序。"
          ],
          [
            "sort.Strings(keys)",
            "把键切片按字符串升序排列。"
          ],
          [
            "minutes[key]",
            "按已经排序的键读取对应统计值。"
          ]
        ],
        "quiz": [
          "map顺序看起来固定能依赖吗？",
          [
            "能",
            "不能，语言未保证",
            "只在Windows能"
          ],
          1,
          "map 按键查值，语言没有约定遍历键的先后。一次看到 a、b、c，不能推出下次顺序相同。若报表要求固定排序，先取出键排序，再按键读值。"
        ],
        "tip": "map负责关联，排序后的切片负责展示顺序；并列补全比较规则。",
        "practice": [
          "输出键的降序：Python在Go前面。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\tkeys := []string{\"Go\", \"Python\"}\n\tsort.Strings(keys)\n\tfor _, key := range keys {\n\t\tfmt.Println(key)\n\t}\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\tkeys := []string{\"Go\", \"Python\"}\n\tsort.Sort(sort.Reverse(sort.StringSlice(keys)))\n\tfor _, key := range keys {\n\t\tfmt.Println(key)\n\t}\n}\n",
          "Python\nGo\n"
        ],
        "check": [
          "排序应为数字升序，修复错误的比较方向。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\titems := []int{3, 1, 2}\n\tsort.Slice(items, func(i, j int) bool { return items[i] > items[j] })\n\tfmt.Println(items)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\titems := []int{3, 1, 2}\n\tsort.Slice(items, func(i, j int) bool { return items[i] < items[j] })\n\tfmt.Println(items)\n}\n",
          "[1 2 3]\n"
        ],
        "write": [
          "定义Record{Name string;Minutes int}，记录B20、A20、C30。sort.Slice按Minutes降序，同分Name升序，逐行输出名称和分钟。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\ntype Record struct {\n\tName    string\n\tMinutes int\n}\n\nfunc main() {\n\titems := []Record{{\"B\", 20}, {\"A\", 20}, {\"C\", 30}}\n\tsort.Slice(items, func(i, j int) bool {\n\t\tif items[i].Minutes != items[j].Minutes {\n\t\t\treturn items[i].Minutes > items[j].Minutes\n\t\t}\n\t\treturn items[i].Name < items[j].Name\n\t})\n\tfor _, item := range items {\n\t\tfmt.Println(item.Name, item.Minutes)\n\t}\n}\n",
          "C 30\nA 20\nB 20\n"
        ]
      },
      {
        "title": "泛型函数与约束",
        "objective": "用类型参数复用真正相同的算法，并限制允许的操作。",
        "keyword": "[T",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "Go 泛型教程",
            "url": "https://go.dev/doc/tutorial/generics"
          }
        ],
        "paragraphs": [
          "整数分数和小数测量值都可能需要求和，如果算法完全相同，可以用类型参数写一次。泛型适合这种稳定的共同结构，不必为了少写两行就把所有程序都泛型化。",
          "示例的T由int或float64组成，sum接收[]T并返回T。约束允许加法，所以函数体可以累加；调用时Go通常能从切片推断本次T的具体类型。",
          "any没有承诺可以相加，comparable只承诺可比较相等，不代表支持大小或加法。~int可以允许底层类型为int的自定义类型，本课先从明确的两种类型开始。",
          "分别用整数和小数验证同一函数，空切片应返回该数值类型的零值。再比较一个普通专用函数，确认泛型带来了实际复用，而不是让简单操作更难读。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum[T int | float64](values []T) T {\n\tvar total T\n\tfor _, value := range values {\n\t\ttotal += value\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(sum([]int{2, 3}))\n\tfmt.Println(sum([]float64{1.5, 2.5}))\n}\n",
        "expectedOutput": "5\n4\n",
        "tokens": [
          [
            "[T int|float64]",
            "声明类型参数，只允许列出的数值类型。"
          ],
          [
            "[]T / T",
            "输入元素类型和返回类型使用同一参数。"
          ],
          [
            "var total T",
            "以该类型零值作为累计初值。"
          ]
        ],
        "quiz": [
          "约束any保证支持加法吗？",
          [
            "保证",
            "不保证",
            "只对map保证"
          ],
          1,
          "约束需要明确允许函数体所使用的操作。"
        ],
        "tip": "先确认算法真的相同，再给类型参数最小足够的约束。",
        "practice": [
          "给sum传空int切片，输出0。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum[T int | float64](values []T) T {\n\tvar total T\n\tfor _, value := range values {\n\t\ttotal += value\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(sum([]int{2, 3}))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum[T int | float64](values []T) T {\n\tvar total T\n\tfor _, value := range values {\n\t\ttotal += value\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(sum([]int{}))\n}\n",
          "0\n"
        ],
        "check": [
          "函数要相加，修复any约束导致运算不合法。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc add[T any](a, b T) T { return a + b }\n\nfunc main() {\n\tfmt.Println(add(2, 4))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc add[T int | float64](a, b T) T { return a + b }\n\nfunc main() {\n\tfmt.Println(add(2, 4))\n}\n",
          "6\n"
        ],
        "write": [
          "写contains[T comparable](values []T,target T) bool，遍历判断是否存在。分别查[\"go\",\"sql\"]里的\"sql\"和[1,2]里的3，输出true和false。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc contains[T comparable](values []T, target T) bool {\n\tfor _, value := range values {\n\t\tif value == target {\n\t\t\treturn true\n\t\t}\n\t}\n\treturn false\n}\n\nfunc main() {\n\tfmt.Println(contains([]string{\"go\", \"sql\"}, \"sql\"))\n\tfmt.Println(contains([]int{1, 2}, 3))\n}\n",
          "true\nfalse\n"
        ]
      }
    ]
  ],
  [
    "输入输出",
    [
      {
        "title": "Reader、Scanner 与 Writer",
        "objective": "通过流接口逐行读取并检查扫描错误。",
        "keyword": "bufio.NewScanner",
        "sources": [
          {
            "title": "Go 标准库 io",
            "url": "https://pkg.go.dev/io@go1.23.2"
          },
          {
            "title": "Go 标准库 bufio",
            "url": "https://pkg.go.dev/bufio@go1.23.2"
          },
          {
            "title": "Go 标准库 strings",
            "url": "https://pkg.go.dev/strings@go1.23.2"
          }
        ],
        "paragraphs": [
          "一段文字、一个文件和一条网络响应都可以提供字节流。Reader约定如何读取，Writer约定如何写入，这让同一段处理逻辑可以换数据来源而不用整体重写。",
          "示例用strings.NewReader模拟输入，Scanner逐行扫描，每次成功后用Text取得当前行。循环结束后必须检查Err，正常读到末尾与遇到读取错误不能混为一谈。",
          "Scanner默认有单个token的大小限制，超长行需要明确设置Buffer或改用Reader。读取整个未知大小输入也可能耗尽内存，不能在真实服务里无限制ReadAll。",
          "先数出两行输入，再核对扫描行数。迁移题把非空行输出到strings.Builder，既验证Reader，也使用Writer式的写入行为；空白规则需要自己明确写出。"
        ],
        "example": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tscanner := bufio.NewScanner(strings.NewReader(\"Go\\nSQL\\n\"))\n\tcount := 0\n\tfor scanner.Scan() {\n\t\tcount++\n\t}\n\tif err := scanner.Err(); err != nil {\n\t\tfmt.Println(\"读取失败\")\n\t\treturn\n\t}\n\tfmt.Println(count)\n}\n",
        "expectedOutput": "2\n",
        "tokens": [
          [
            "bufio.NewScanner(reader)",
            "创建逐行扫描器，默认按行切分。"
          ],
          [
            "scanner.Scan() / scanner.Text()",
            "前进到下一项，再取得当前文本。"
          ],
          [
            "scanner.Err()",
            "扫描结束后检查是否由于读取错误而停止。"
          ]
        ],
        "quiz": [
          "Scan返回false后一定是正常末尾吗？",
          [
            "一定",
            "不一定，需要Err",
            "一定发生panic"
          ],
          1,
          "错误和正常结束都能停止扫描，应检查Err。"
        ],
        "tip": "循环读取之后检查Err，并为输入长度和空白规则设边界。",
        "practice": [
          "只统计非空行，输入包含一个空行，结果2。",
          "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tscanner := bufio.NewScanner(strings.NewReader(\"Go\\n\\nSQL\\n\"))\n\tn := 0\n\tfor scanner.Scan() {\n\t\tn++\n\t}\n\tif scanner.Err() != nil {\n\t\tpanic(scanner.Err())\n\t}\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tscanner := bufio.NewScanner(strings.NewReader(\"Go\\n\\nSQL\\n\"))\n\tn := 0\n\tfor scanner.Scan() {\n\t\tif strings.TrimSpace(scanner.Text()) != \"\" {\n\t\t\tn++\n\t\t}\n\t}\n\tif scanner.Err() != nil {\n\t\tpanic(scanner.Err())\n\t}\n\tfmt.Println(n)\n}\n",
          "2\n"
        ],
        "check": [
          "扫描结果应读Text而不是打印scanner对象，修复输出。",
          "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tscanner := bufio.NewScanner(strings.NewReader(\"星图\\n\"))\n\tfor scanner.Scan() {\n\t\tfmt.Println(scanner)\n\t}\n\tif scanner.Err() != nil {\n\t\tpanic(scanner.Err())\n\t}\n}\n",
          "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tscanner := bufio.NewScanner(strings.NewReader(\"星图\\n\"))\n\tfor scanner.Scan() {\n\t\tfmt.Println(scanner.Text())\n\t}\n\tif scanner.Err() != nil {\n\t\tpanic(scanner.Err())\n\t}\n}\n",
          "星图\n"
        ],
        "write": [
          "用Scanner读取\" a \\n\\n b\\n\"，TrimSpace后跳过空行，将有效行用fmt.Fprintln写到strings.Builder，最后fmt.Print，输出a、b两行。",
          "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tscanner := bufio.NewScanner(strings.NewReader(\" a \\n\\n b\\n\"))\n\tvar out strings.Builder\n\tfor scanner.Scan() {\n\t\tline := strings.TrimSpace(scanner.Text())\n\t\tif line != \"\" {\n\t\t\tfmt.Fprintln(&out, line)\n\t\t}\n\t}\n\tif scanner.Err() != nil {\n\t\tpanic(scanner.Err())\n\t}\n\tfmt.Print(out.String())\n}\n",
          "a\nb\n"
        ]
      },
      {
        "title": "临时文件与 os",
        "objective": "用可清理的临时文件练习读写，并逐步检查每个错误。",
        "keyword": "os.",
        "sources": [
          {
            "title": "Go 标准库 os",
            "url": "https://pkg.go.dev/os@go1.23.2"
          },
          {
            "title": "Go 标准库 path/filepath",
            "url": "https://pkg.go.dev/path/filepath@go1.23.2"
          }
        ],
        "paragraphs": [
          "程序要把学习结果留到下一次运行，就需要文件。在线环境文件通常不会永久保留，所以示例用临时目录练习完整读写流程，并在退出前清理自己的临时数据。",
          "MkdirTemp生成独立目录，成功后defer RemoveAll清理。filepath.Join组合路径，WriteFile写字节，ReadFile取回字节；每个可能失败的操作都先检查error再继续。",
          "不要用手工拼斜线假设所有操作系统相同，权限和路径也可能导致失败。写正式用户文件前要考虑覆盖、备份或原子替换，不能把这里的临时目录策略直接用于重要数据。",
          "先核对写入和读回文字一致，再故意读一个不存在的文件观察错误处理。输出不包含随机临时目录名，保证判题可重复；本地实验再观察文件的真实生命周期。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"study-\")\n\tif err != nil {\n\t\tfmt.Println(\"建目录失败\")\n\t\treturn\n\t}\n\tdefer os.RemoveAll(dir)\n\tpath := filepath.Join(dir, \"note.txt\")\n\tif err := os.WriteFile(path, []byte(\"开始记录\"), 0600); err != nil {\n\t\tfmt.Println(\"写入失败\")\n\t\treturn\n\t}\n\tdata, err := os.ReadFile(path)\n\tif err != nil {\n\t\tfmt.Println(\"读取失败\")\n\t\treturn\n\t}\n\tfmt.Println(string(data))\n}\n",
        "expectedOutput": "开始记录\n",
        "tokens": [
          [
            "os.MkdirTemp",
            "创建独立临时目录，返回目录名和错误。"
          ],
          [
            "defer os.RemoveAll(dir)",
            "退出前清理刚创建且明确归属本程序的目录。"
          ],
          [
            "os.WriteFile / os.ReadFile",
            "分别写入和读回文件字节，均检查error。"
          ]
        ],
        "quiz": [
          "为什么不把临时目录名写成固定目标输出？",
          [
            "目录名包含随机部分",
            "Go不支持字符串",
            "路径完全不会变化"
          ],
          0,
          "临时路径用于隔离，输出应关注读写的业务内容。"
        ],
        "tip": "创建成功再登记清理，路径用Join，每次读写都检查错误。",
        "practice": [
          "临时文件内容改为“保存成功”，读回并输出。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"study-\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"note.txt\")\n\tif err := os.WriteFile(p, []byte(\"开始记录\"), 0600); err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := os.ReadFile(p)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"study-\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"note.txt\")\n\tif err := os.WriteFile(p, []byte(\"保存成功\"), 0600); err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := os.ReadFile(p)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "保存成功\n"
        ],
        "check": [
          "文件实际叫note.txt，修复读错路径；保留错误检查。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"study-\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"note.txt\")\n\tif err := os.WriteFile(p, []byte(\"已记录\"), 0600); err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := os.ReadFile(filepath.Join(dir, \"wrong.txt\"))\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"study-\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"note.txt\")\n\tif err := os.WriteFile(p, []byte(\"已记录\"), 0600); err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := os.ReadFile(p)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "已记录\n"
        ],
        "write": [
          "创建临时目录，用os.WriteFile写入\"Go\\nSQL\\n\"到items.txt，读回后统计换行符数量并输出2。用filepath.Join并defer清理。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"strings\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"items-\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"items.txt\")\n\tif err := os.WriteFile(p, []byte(\"Go\\nSQL\\n\"), 0600); err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := os.ReadFile(p)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(strings.Count(string(data), \"\\n\"))\n}\n",
          "2\n"
        ],
        "lab": {
          "title": "本地观察文件关闭与临时目录",
          "steps": [
            "将示例存为main.go，使用go run main.go。临时增加fmt.Println(dir)观察目录，再在返回前暂停或阅读目录，确认note.txt存在。",
            "函数结束后再次检查该路径，应已被defer清理；只观察本程序刚生成的目录，不对其他路径运行RemoveAll。",
            "另写os.Open读取该文件，检查打开错误后defer file.Close()，用io.ReadAll读取并检查错误。向文件写入时也检查Close的错误，解释关闭与清理目录的不同责任。"
          ],
          "verify": "能说明网页临时文件不提供长期保存，并用本地代码验证资源生命周期。"
        }
      },
      {
        "title": "JSON 与 CSV 的结构化数据",
        "objective": "用标准库解析结构化输入，避免手工拆分格式。",
        "keyword": "json.",
        "sources": [
          {
            "title": "Go 标准库 encoding/json",
            "url": "https://pkg.go.dev/encoding/json@go1.23.2"
          },
          {
            "title": "Go 标准库 encoding/csv",
            "url": "https://pkg.go.dev/encoding/csv@go1.23.2"
          }
        ],
        "paragraphs": [
          "学习记录可能从网页传来JSON，也可能从表格导出CSV。两种格式都有转义和结构规则，简单按逗号切割或手工去掉引号，很容易误读合法数据。",
          "示例把JSON解析到有导出字段的结构体，再用csv.Writer写出一行。字段标签决定JSON名字，CSV库负责需要的引号与逗号；写完后Flush并检查Error。",
          "JSON字段未导出时不会按普通导出字段那样解码，解析成功也不等于业务值合法。CSV里一个带逗号的书名仍可以是一列，应该交给csv.Reader处理，而不是strings.Split。",
          "核对记录的标题和分钟数，再尝试字段顺序互换，结果应相同。迁移题从CSV读一行转成JSON，检查字段数与数值解析错误，避免悄悄把坏输入当成零。"
        ],
        "example": "package main\n\nimport (\n\t\"encoding/csv\"\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\ntype Session struct {\n\tTitle   string `json:\"title\"`\n\tMinutes int    `json:\"minutes\"`\n}\n\nfunc main() {\n\tvar item Session\n\tif err := json.Unmarshal([]byte(`{\"title\":\"Go\",\"minutes\":25}`), &item); err != nil {\n\t\tpanic(err)\n\t}\n\tvar out strings.Builder\n\tw := csv.NewWriter(&out)\n\tif err := w.Write([]string{item.Title, strconv.Itoa(item.Minutes)}); err != nil {\n\t\tpanic(err)\n\t}\n\tw.Flush()\n\tif err := w.Error(); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Print(out.String())\n}\n",
        "expectedOutput": "Go,25\n",
        "tokens": [
          [
            "json.Unmarshal(data,&item)",
            "把JSON解析到可修改的结构体地址中。"
          ],
          [
            "`json:\"title\"`",
            "指定导出字段在JSON中的名称。"
          ],
          [
            "csv.NewWriter / Flush / Error",
            "按CSV规则编码，刷新缓冲并检查最终写入错误。"
          ]
        ],
        "quiz": [
          "CSV含引号和逗号的字段应怎样读取？",
          [
            "strings.Split即可处理所有情况",
            "用csv.Reader",
            "删掉全部引号"
          ],
          1,
          "标准库负责CSV的引号和转义规则。"
        ],
        "tip": "格式解析和业务校验分两步，导出字段、指针与error都不能省略。",
        "practice": [
          "改用json.Marshal输出结构体，字段顺序title后minutes。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tTitle   string `json:\"Title\"`\n\tMinutes int    `json:\"Minutes\"`\n}\n\nfunc main() {\n\titem := Session{\"Go\", 25}\n\tdata, err := json.Marshal(item)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tTitle   string `json:\"title\"`\n\tMinutes int    `json:\"minutes\"`\n}\n\nfunc main() {\n\titem := Session{\"Go\", 25}\n\tdata, err := json.Marshal(item)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "{\"title\":\"Go\",\"minutes\":25}\n"
        ],
        "check": [
          "要把分钟解析进结构体，修复未导出的minutes字段。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tminutes int `json:\"minutes\"`\n}\n\nfunc main() {\n\tvar item Session\n\tif err := json.Unmarshal([]byte(`{\"minutes\":20}`), &item); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(item.minutes)\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tMinutes int `json:\"minutes\"`\n}\n\nfunc main() {\n\tvar item Session\n\tif err := json.Unmarshal([]byte(`{\"minutes\":20}`), &item); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(item.Minutes)\n}\n",
          "20\n"
        ],
        "write": [
          "csv.NewReader读取\"SQL,30\\n\"一行，检查两列并Atoi转换分钟，构造含title/minutes标签的Session，json.Marshal后输出。",
          "package main\n\nimport (\n\t\"encoding/csv\"\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\ntype Session struct {\n\tTitle   string `json:\"title\"`\n\tMinutes int    `json:\"minutes\"`\n}\n\nfunc main() {\n\tfields, err := csv.NewReader(strings.NewReader(\"SQL,30\\n\")).Read()\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tif len(fields) != 2 {\n\t\tpanic(\"需要两列\")\n\t}\n\tn, err := strconv.Atoi(fields[1])\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := json.Marshal(Session{fields[0], n})\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(string(data))\n}\n",
          "{\"title\":\"SQL\",\"minutes\":30}\n"
        ]
      }
    ]
  ],
  [
    "组织与验证",
    [
      {
        "title": "包与模块组织",
        "objective": "区分 package、import 与 module，并在本地建立可运行的多文件项目。",
        "keyword": "func",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "Go 创建模块教程",
            "url": "https://go.dev/doc/tutorial/create-module"
          }
        ],
        "paragraphs": [
          "程序长大后，计算逻辑和启动入口可以分开存放。package组织同一目录里的代码，module管理一组包与依赖；go.mod里的模块路径也是导入自己代码的基础。",
          "网页只提交一个main.go，所以示例先把Total函数和main写在同一文件。Total以大写开头，适合在移动到其他包后被导出；小写名称只能在所属包内使用。",
          "多个文件属于同一包时可以互相调用，但不同目录通常是不同包。不要在main.go里写两份package声明，也不要为了学模块就引入第三方依赖，本地用标准库已经足够。",
          "先运行单文件确认函数结果，再按本地实验把它移到stats包，用go run .验证真正的导入关系。网页运行通过只验证了单文件逻辑，不代表多文件模块已经正确搭建。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Total(values []int) int {\n\tn := 0\n\tfor _, value := range values {\n\t\tn += value\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{10, 20}))\n}\n",
        "expectedOutput": "30\n",
        "tokens": [
          [
            "package main",
            "声明当前文件属于可执行入口包。"
          ],
          [
            "func Total",
            "首字母大写的名称可被其他包访问。"
          ],
          [
            "go mod init example.org/study",
            "本地创建模块声明，不是写进Go源码的语句。"
          ]
        ],
        "quiz": [
          "同一文件写两个package声明来分包可以吗？",
          [
            "可以",
            "不可以，包要按目录组织",
            "只要大写就可以"
          ],
          1,
          "每个Go源文件属于一个包，目录负责组织包。"
        ],
        "tip": "网页先验证逻辑，多文件模块在本地通过go run .真实验证。",
        "practice": [
          "Total只累计正数，忽略-5，输入10/-5/20得到30。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Total(values []int) int {\n\tn := 0\n\tfor _, value := range values {\n\t\tn += value\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{10, -5, 20}))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Total(values []int) int {\n\tn := 0\n\tfor _, value := range values {\n\t\tif value > 0 {\n\t\t\tn += value\n\t\t}\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{10, -5, 20}))\n}\n",
          "30\n"
        ],
        "check": [
          "函数定义为Total，修复大小写不一致的调用。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Total(values []int) int {\n\tn := 0\n\tfor _, value := range values {\n\t\tn += value\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(total([]int{2, 3}))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Total(values []int) int {\n\tn := 0\n\tfor _, value := range values {\n\t\tn += value\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{2, 3}))\n}\n",
          "5\n"
        ],
        "write": [
          "定义导出函数CountDone([]bool) int，统计true数量；main传入true/false/true，输出2。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc CountDone(values []bool) int {\n\tn := 0\n\tfor _, done := range values {\n\t\tif done {\n\t\t\tn++\n\t\t}\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(CountDone([]bool{true, false, true}))\n}\n",
          "2\n"
        ],
        "lab": {
          "title": "真正建立并运行两包模块",
          "steps": [
            "新建空目录study-module，进入后执行 go mod init example.org/study。新建stats子目录，stats/total.go内容：package stats\nfunc Total(values []int) int { n:=0; for _,v:=range values {n+=v}; return n }。",
            "根目录main.go内容：package main\nimport (\"fmt\";\"example.org/study/stats\")\nfunc main(){fmt.Println(stats.Total([]int{10,20}))}。执行 go fmt ./... 和 go run .，输出30。",
            "执行 go test ./... 与 go list ./...；前者在尚无测试时会提示没有测试文件，后者应列出入口包和stats包。把Total改成小写并重新运行，观察导出限制，然后恢复。"
          ],
          "verify": "保留真实go.mod与两份源码，go run .输出30，能解释模块路径与目录的关系。"
        }
      },
      {
        "title": "表驱动验证与 go test",
        "objective": "从多个输入输出对建立测试，并在本地使用 testing 包自动断言。",
        "keyword": "for",
        "sources": [
          {
            "title": "Go 官方测试教程",
            "url": "https://go.dev/doc/tutorial/add-a-test"
          },
          {
            "title": "Go 标准库 testing",
            "url": "https://pkg.go.dev/testing@go1.23.2"
          }
        ],
        "paragraphs": [
          "只用一个示例，很容易错过空列表和边界值。表驱动测试把输入和期望结果写成一组案例，同一段逻辑逐个检查，让失败能对应到具体情境。",
          "网页示例用普通main循环比较三个案例，输出匹配数量。这是可见的测试思路演示，不是go test命令；本地实验把相同案例放入_test.go并用testing.T报告差异。",
          "测试需要检查真实行为，不能只输出“通过”。预期值应从业务规则独立确定，避免照着错误实现再计算一次；修改实现导致错误时，测试必须能失败。",
          "先核对空切片、单项和多项的期望，再运行。接着故意把累计初值改为一，实际执行go test应报失败，恢复后再次通过，证明断言有作用。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum(values []int) int {\n\tn := 0\n\tfor _, v := range values {\n\t\tn += v\n\t}\n\treturn n\n}\n\nfunc main() {\n\tcases := []struct {\n\t\tin   []int\n\t\twant int\n\t}{{[]int{}, 0}, {[]int{5}, 5}, {[]int{2, 3}, 5}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif sum(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
        "expectedOutput": "3\n",
        "tokens": [
          [
            "[]struct{in []int;want int}",
            "用表格同时保存输入与独立期望结果。"
          ],
          [
            "for _,tc := range cases",
            "对每个测试案例执行同一段检查。"
          ],
          [
            "t.Fatalf",
            "本地testing测试里发现差异时记录并使测试失败。"
          ]
        ],
        "quiz": [
          "只打印“通过”但不比较结果算有效断言吗？",
          [
            "算",
            "不算",
            "只对整数算"
          ],
          1,
          "测试必须在行为不符合预期时能失败。"
        ],
        "tip": "预期值独立手算，检查实际结果，并用故意破坏实现验证测试。",
        "practice": [
          "补上空列表案例，一共应匹配3项。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum(values []int) int {\n\tn := 0\n\tfor _, v := range values {\n\t\tn += v\n\t}\n\treturn n\n}\n\nfunc main() {\n\tcases := []struct {\n\t\tin   []int\n\t\twant int\n\t}{{[]int{2}, 2}, {[]int{3, 4}, 7}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif sum(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum(values []int) int {\n\tn := 0\n\tfor _, v := range values {\n\t\tn += v\n\t}\n\treturn n\n}\n\nfunc main() {\n\tcases := []struct {\n\t\tin   []int\n\t\twant int\n\t}{{[]int{}, 0}, {[]int{2}, 2}, {[]int{3, 4}, 7}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif sum(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
          "3\n"
        ],
        "check": [
          "sum空列表应为0，修复初值1导致两个案例都失败。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum(values []int) int {\n\tn := 1\n\tfor _, v := range values {\n\t\tn += v\n\t}\n\treturn n\n}\n\nfunc main() {\n\tcases := []struct {\n\t\tin   []int\n\t\twant int\n\t}{{nil, 0}, {[]int{1, 2}, 3}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif sum(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc sum(values []int) int {\n\tn := 0\n\tfor _, v := range values {\n\t\tn += v\n\t}\n\treturn n\n}\n\nfunc main() {\n\tcases := []struct {\n\t\tin   []int\n\t\twant int\n\t}{{nil, 0}, {[]int{1, 2}, 3}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif sum(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
          "2\n"
        ],
        "write": [
          "实现positive(n) bool为n>0，用-1/0/1对应false/false/true表驱动检查；每个都正确时输出匹配数3。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc positive(n int) bool { return n > 0 }\n\nfunc main() {\n\tcases := []struct {\n\t\tin   int\n\t\twant bool\n\t}{{-1, false}, {0, false}, {1, true}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif positive(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
          "3\n"
        ],
        "lab": {
          "title": "使用testing包执行真实自动测试",
          "steps": [
            "新建空目录study-test，执行 go mod init example.org/studytest。把本课sum函数保存到sum.go，文件首行package studytest，不含main。",
            "建立sum_test.go：package studytest\nimport \"testing\"\nfunc TestSum(t *testing.T){cases:=[]struct{in []int;want int}{{nil,0},{[]int{5},5},{[]int{2,3},5}};for _,tc:=range cases{if got:=sum(tc.in);got!=tc.want{t.Fatalf(\"sum(%v)=%d; want %d\",tc.in,got,tc.want)}}}。",
            "执行 go test -v ./...，确认TestSum通过。把sum初值故意改成1再执行，必须出现FAIL；恢复为0，执行 go test ./... 再次通过。"
          ],
          "verify": "保留真实的通过与故障注入失败结果，不能只运行网页main循环代替go test。"
        }
      },
      {
        "title": "边界测试与示例",
        "objective": "围绕阈值设计案例，并通过 Example 验证公开行为。",
        "keyword": "func",
        "sources": [
          {
            "title": "Go 官方测试教程",
            "url": "https://go.dev/doc/tutorial/add-a-test"
          },
          {
            "title": "Go 标准库 testing",
            "url": "https://pkg.go.dev/testing@go1.23.2"
          }
        ],
        "paragraphs": [
          "分数限制在零到一百，最容易出错的是恰好等于边界的输入。边界测试不是随便多试几个数，而是围绕规则变化的位置设计相邻案例。",
          "示例的clamp把负数变零、超过一百变一百，其余保持不变。表格检查负一、零、一百和一百零一，每个期望由规则直接写出。",
          "测试不能覆盖所有可能组合，但能明确你承诺的行为。公开示例还可以通过Example函数的Output注释交给go test核对，注释在这里是测试工具规定的预期输出，不是实现逻辑。",
          "先在网页核对四个边界，再在本地加ExampleClamp。把一百以上错误地保留原值，测试应失败；同时说明正式函数是否需要返回错误，而不只是静默修正输入。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Clamp(n int) int {\n\tif n < 0 {\n\t\treturn 0\n\t}\n\tif n > 100 {\n\t\treturn 100\n\t}\n\treturn n\n}\n\nfunc main() {\n\tcases := []struct{ in, want int }{{-1, 0}, {0, 0}, {100, 100}, {101, 100}}\n\tpassed := 0\n\tfor _, tc := range cases {\n\t\tif Clamp(tc.in) == tc.want {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed)\n}\n",
        "expectedOutput": "4\n",
        "tokens": [
          [
            "n<0 / n>100",
            "两个规则变化边界，等号情况应单独核对。"
          ],
          [
            "func ExampleClamp()",
            "本地测试中与公开函数关联的可执行示例。"
          ],
          [
            "// Output: 100",
            "Example的期望输出，由go test读取核对。"
          ]
        ],
        "quiz": [
          "测试0到100的限制，哪组更能检查边界？",
          [
            "30、40",
            "-1、0、100、101",
            "只测试50"
          ],
          1,
          "应检查界限内外以及恰好等于界限的行为。"
        ],
        "tip": "每条分支至少选择一个会触发它的案例，再检查临界值。",
        "practice": [
          "补充正常输入50的案例，总共5项匹配。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Clamp(n int) int {\n\tif n < 0 {\n\t\treturn 0\n\t}\n\tif n > 100 {\n\t\treturn 100\n\t}\n\treturn n\n}\n\nfunc main() {\n\tvalues := []int{-1, 0, 100, 101}\n\twant := []int{0, 0, 100, 100}\n\tn := 0\n\tfor i, v := range values {\n\t\tif Clamp(v) == want[i] {\n\t\t\tn++\n\t\t}\n\t}\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Clamp(n int) int {\n\tif n < 0 {\n\t\treturn 0\n\t}\n\tif n > 100 {\n\t\treturn 100\n\t}\n\treturn n\n}\n\nfunc main() {\n\tvalues := []int{-1, 0, 50, 100, 101}\n\twant := []int{0, 0, 50, 100, 100}\n\tn := 0\n\tfor i, v := range values {\n\t\tif Clamp(v) == want[i] {\n\t\t\tn++\n\t\t}\n\t}\n\tfmt.Println(n)\n}\n",
          "5\n"
        ],
        "check": [
          "101应限制成100，修复遗漏上界分支。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Clamp(n int) int {\n\tif n < 0 {\n\t\treturn 0\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Clamp(101))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Clamp(n int) int {\n\tif n < 0 {\n\t\treturn 0\n\t}\n\tif n > 100 {\n\t\treturn 100\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Clamp(101))\n}\n",
          "100\n"
        ],
        "write": [
          "实现Eligible(age) bool为18<=age且age<=60，表驱动测试17/18/60/61对应false/true/true/false，输出匹配数4。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc Eligible(age int) bool { return age >= 18 && age <= 60 }\n\nfunc main() {\n\tcases := []struct {\n\t\tin   int\n\t\twant bool\n\t}{{17, false}, {18, true}, {60, true}, {61, false}}\n\tn := 0\n\tfor _, tc := range cases {\n\t\tif Eligible(tc.in) == tc.want {\n\t\t\tn++\n\t\t}\n\t}\n\tfmt.Println(n)\n}\n",
          "4\n"
        ],
        "lab": {
          "title": "用Example和边界断言验证公开函数",
          "steps": [
            "在新目录执行 go mod init example.org/boundary。clamp.go写package boundary以及本课导出Clamp函数。",
            "clamp_test.go写：package boundary\nimport (\"fmt\";\"testing\")\nfunc TestClamp(t *testing.T){for _,tc:=range []struct{in,want int}{{-1,0},{0,0},{100,100},{101,100}}{if got:=Clamp(tc.in);got!=tc.want{t.Fatalf(\"got %d want %d\",got,tc.want)}}}\nfunc ExampleClamp(){fmt.Println(Clamp(101))\n// Output: 100\n}。",
            "执行 go fmt ./... 和 go test -v ./...，确认TestClamp和ExampleClamp都运行；故意改错上界，再观察失败后恢复。"
          ],
          "verify": "实际go test同时验证断言和Example，能指出上界错误被哪个案例捕获。"
        }
      }
    ]
  ],
  [
    "并发协作",
    [
      {
        "title": "goroutine 与 WaitGroup",
        "objective": "启动并发工作并等待完成，输出只在同步后进行。",
        "keyword": "WaitGroup",
        "sources": [
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          },
          {
            "title": "Go 标准库 sync",
            "url": "https://pkg.go.dev/sync@go1.23.2"
          }
        ],
        "paragraphs": [
          "几份互不依赖的学习记录可以分别处理，goroutine让函数并发执行。但main结束时程序也会退出，不能靠猜测“应该算完了”来等待工作。",
          "WaitGroup记录还没完成的任务数。先Add，再启动goroutine，每个任务defer Done，main调用Wait等待计数归零；示例把各任务结果放到不同的切片位置。",
          "不要在goroutine内部才Add，否则Wait可能先看到零就返回。共享同一个变量累加会发生数据竞争，即使偶尔结果正确也不安全；独立位置写入并在Wait后读取避免本例冲突。",
          "先手算一、二、三的平方和十四，再核对输出。示例只在全部完成后打印，避免调度顺序影响答案；真实并发安全还可以在本地用竞态检测器检查。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvalues := []int{1, 2, 3}\n\tresults := make([]int, len(values))\n\tvar wg sync.WaitGroup\n\tfor i, v := range values {\n\t\twg.Add(1)\n\t\tgo func(index, value int) { defer wg.Done(); results[index] = value * value }(i, v)\n\t}\n\twg.Wait()\n\tsum := 0\n\tfor _, v := range results {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}\n",
        "expectedOutput": "14\n",
        "tokens": [
          [
            "wg.Add(1)",
            "启动任务前增加等待数量。"
          ],
          [
            "defer wg.Done()",
            "任务退出时减少等待数量。"
          ],
          [
            "wg.Wait()",
            "等待全部已登记任务完成后再读取结果。"
          ]
        ],
        "quiz": [
          "Add应放在哪个位置？",
          [
            "任务启动之前",
            "Wait之后",
            "只放goroutine内部最方便"
          ],
          0,
          "登记工作必须先于可能发生的Wait。"
        ],
        "tip": "先Add再go，任务保证Done，Wait后统一读取和输出。",
        "practice": [
          "改成计算1、2、3的两倍并汇总，结果12。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvalues := []int{1, 2, 3}\n\tout := make([]int, len(values))\n\tvar wg sync.WaitGroup\n\tfor i, v := range values {\n\t\twg.Add(1)\n\t\tgo func(i, v int) { defer wg.Done(); out[i] = v * v }(i, v)\n\t}\n\twg.Wait()\n\tsum := 0\n\tfor _, v := range out {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvalues := []int{1, 2, 3}\n\tout := make([]int, len(values))\n\tvar wg sync.WaitGroup\n\tfor i, v := range values {\n\t\twg.Add(1)\n\t\tgo func(i, v int) { defer wg.Done(); out[i] = v * 2 }(i, v)\n\t}\n\twg.Wait()\n\tsum := 0\n\tfor _, v := range out {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}\n",
          "12\n"
        ],
        "check": [
          "任务应正常结束，修复遗漏Done导致Wait阻塞；保持Add在go之前。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\twg.Add(1)\n\tresult := 0\n\tgo func() { result = 7 }()\n\twg.Wait()\n\tfmt.Println(result)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\twg.Add(1)\n\tresult := 0\n\tgo func() { defer wg.Done(); result = 7 }()\n\twg.Wait()\n\tfmt.Println(result)\n}\n",
          "7\n"
        ],
        "write": [
          "三个goroutine分别把[\"a\",\"bb\",\"ccc\"]的字节长度写入对应切片位置，用WaitGroup等待，按原位置输出[1 2 3]。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\twords := []string{\"a\", \"bb\", \"ccc\"}\n\tlengths := make([]int, len(words))\n\tvar wg sync.WaitGroup\n\tfor i, word := range words {\n\t\twg.Add(1)\n\t\tgo func(i int, word string) { defer wg.Done(); lengths[i] = len(word) }(i, word)\n\t}\n\twg.Wait()\n\tfmt.Println(lengths)\n}\n",
          "[1 2 3]\n"
        ]
      },
      {
        "title": "channel 传递与关闭",
        "objective": "通过通道传递数据，并让发送方在全部发送完成后关闭。",
        "keyword": "<-",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "A Tour of Go",
            "url": "https://go.dev/tour/"
          }
        ],
        "paragraphs": [
          "并发函数可以通过channel交付结果，像把完成的记录放进有规则的传送带。接收方不必猜测共享变量什么时候更新，而是在收到值后继续处理。",
          "示例由一个goroutine依次发送三项，再close通道。主函数用range读取直到通道关闭，最后统一输出总和；没有缓冲的发送与接收会配合等待。",
          "关闭不是必须为每个通道执行的清理动作，而是表示不会再发送。向已关闭通道发送或重复关闭会panic，通常由唯一负责发送生命周期的一方关闭，接收方不能随意关。",
          "先预测三个值的总和，再运行。读取已关闭通道的双返回值会得到零值和false，能够区分真实的零与流已结束；nil通道的发送和接收则会永久阻塞。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tch := make(chan int)\n\tgo func() {\n\t\tfor _, n := range []int{2, 3, 4} {\n\t\t\tch <- n\n\t\t}\n\t\tclose(ch)\n\t}()\n\tsum := 0\n\tfor n := range ch {\n\t\tsum += n\n\t}\n\tfmt.Println(sum)\n}\n",
        "expectedOutput": "9\n",
        "tokens": [
          [
            "ch <- n",
            "将一个值发送到通道，可能等待接收方。"
          ],
          [
            "n := <-ch",
            "从通道接收一个值。"
          ],
          [
            "close(ch) / range ch",
            "发送方声明结束，接收循环在数据耗尽后结束。"
          ]
        ],
        "quiz": [
          "谁通常应负责关闭结果通道？",
          [
            "负责发送生命周期的一方",
            "任意接收方",
            "每个接收者都关一次"
          ],
          0,
          "关闭代表发送已全部结束，必须统一管理。"
        ],
        "tip": "把发送、接收、何时结束说清；通道关闭后绝不能再发送。",
        "practice": [
          "发送3、5，汇总输出8。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tch := make(chan int)\n\tgo func() { ch <- 2; ch <- 3; close(ch) }()\n\tsum := 0\n\tfor n := range ch {\n\t\tsum += n\n\t}\n\tfmt.Println(sum)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tch := make(chan int)\n\tgo func() { ch <- 3; ch <- 5; close(ch) }()\n\tsum := 0\n\tfor n := range ch {\n\t\tsum += n\n\t}\n\tfmt.Println(sum)\n}\n",
          "8\n"
        ],
        "check": [
          "无缓冲发送不能在接收之前独占main，修复阻塞为发送goroutine。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tch := make(chan int)\n\tch <- 6\n\tfmt.Println(<-ch)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tch := make(chan int)\n\tgo func() { ch <- 6 }()\n\tfmt.Println(<-ch)\n}\n",
          "6\n"
        ],
        "write": [
          "创建有缓冲chan int容量1，发送真实的0后关闭；连续接收两次，分别输出值与ok，得到0 true和0 false。",
          "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tch := make(chan int, 1)\n\tch <- 0\n\tclose(ch)\n\ta, okA := <-ch\n\tb, okB := <-ch\n\tfmt.Println(a, okA)\n\tfmt.Println(b, okB)\n}\n",
          "0 true\n0 false\n"
        ]
      },
      {
        "title": "select 与 context 取消",
        "objective": "用 context 传递取消信号，并保证并发等待有退出路径。",
        "keyword": "select",
        "sources": [
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          },
          {
            "title": "Go 标准库 context",
            "url": "https://pkg.go.dev/context@go1.23.2"
          }
        ],
        "paragraphs": [
          "用户离开页面后，后台工作通常也应该停止。context传递取消和期限，select让函数在等待数据时，也能监听“已经不用继续了”的信号。",
          "示例创建可取消context，先cancel，再select读取Done。Done是关闭信号通道，取消后接收会立即就绪；这里没有另一个同时就绪的分支，所以结果确定。",
          "多个case同时就绪时select会选择其中一个，不能宣称取消case永远优先。cancel应在生命周期结束时调用，任务还需要主动检查信号，context不会强行杀死goroutine。",
          "先用已经取消的context验证退出路径，再用未取消的context配合结果通道做本地实验。固定答案不依赖睡眠毫秒数或调度速度，真实任务则要覆盖工作中途取消的场景。"
        ],
        "example": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tcancel()\n\tselect {\n\tcase <-ctx.Done():\n\t\tfmt.Println(\"已取消\")\n\tdefault:\n\t\tfmt.Println(\"继续\")\n\t}\n}\n",
        "expectedOutput": "已取消\n",
        "tokens": [
          [
            "context.WithCancel",
            "从父context派生可取消的context和cancel函数。"
          ],
          [
            "ctx.Done()",
            "取消发生时关闭的信号通道。"
          ],
          [
            "select",
            "在多个通信操作之间等待可执行分支。"
          ]
        ],
        "quiz": [
          "select有两个同时就绪的case，取消必定优先吗？",
          [
            "必定",
            "不保证",
            "按书写顺序优先"
          ],
          1,
          "同时就绪时不能依赖书写顺序。"
        ],
        "tip": "取消是协作信号，工作必须检查它；不要用sleep猜测先后。",
        "practice": [
          "还没取消时应走default输出“继续”，仍defer cancel释放资源。",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tcancel()\n\tselect {\n\tcase <-ctx.Done():\n\t\tfmt.Println(\"已取消\")\n\tdefault:\n\t\tfmt.Println(\"继续\")\n\t}\n}\n",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tselect {\n\tcase <-ctx.Done():\n\t\tfmt.Println(\"已取消\")\n\tdefault:\n\t\tfmt.Println(\"继续\")\n\t}\n}\n",
          "继续\n"
        ],
        "check": [
          "要收到取消再输出结束，修复只有defer cancel却先阻塞等待的问题。",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tselect {\n\tcase <-ctx.Done():\n\t\tfmt.Println(\"结束\")\n\t}\n}\n",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tcancel()\n\tselect {\n\tcase <-ctx.Done():\n\t\tfmt.Println(\"结束\")\n\t}\n}\n",
          "结束\n"
        ],
        "write": [
          "实现wait(ctx context.Context) error，通过select等待ctx.Done后返回ctx.Err；传入预先取消的context，用errors.Is检查context.Canceled并输出true。",
          "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc wait(ctx context.Context) error {\n\tselect {\n\tcase <-ctx.Done():\n\t\treturn ctx.Err()\n\t}\n}\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tcancel()\n\terr := wait(ctx)\n\tfmt.Println(errors.Is(err, context.Canceled))\n}\n",
          "true\n"
        ]
      }
    ]
  ],
  [
    "共享状态与 HTTP",
    [
      {
        "title": "Mutex 保护临界区",
        "objective": "对共享修改使用互斥锁，并在所有任务完成后读取结果。",
        "keyword": "Mutex",
        "sources": [
          {
            "title": "Go 标准库 sync",
            "url": "https://pkg.go.dev/sync@go1.23.2"
          },
          {
            "title": "Go 竞态检测",
            "url": "https://go.dev/doc/articles/race_detector"
          }
        ],
        "paragraphs": [
          "多个goroutine同时给一个计数器加一，看起来只是一行操作，却涉及读取、计算和写回。数据竞争可能丢失更新，正确结果偶然出现也不能证明程序安全。",
          "Mutex把共享修改围成临界区，一次只允许一个goroutine进入。示例先Lock再增加计数再Unlock，同时用WaitGroup等待所有任务结束后才输出。",
          "保护规则必须覆盖所有并发访问，不只是写入。不要持锁做缓慢网络请求，也不要复制已经使用的Mutex；包含锁的对象通常用指针传递。",
          "先手算二十个任务各加一的总数，再多次运行核对。在本地安装支持的竞态检测工具后执行go run -race，并故意去锁观察；普通运行不能代替竞态检测。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tcount := 0\n\tfor i := 0; i < 20; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); mu.Lock(); count++; mu.Unlock() }()\n\t}\n\twg.Wait()\n\tfmt.Println(count)\n}\n",
        "expectedOutput": "20\n",
        "tokens": [
          [
            "mu.Lock() / mu.Unlock()",
            "建立同一把锁保护的临界区。"
          ],
          [
            "count++",
            "共享读改写需要同步。"
          ],
          [
            "wg.Wait()",
            "等写入全部结束，再进行最终读取。"
          ]
        ],
        "quiz": [
          "只把写操作的一半放在锁里够吗？",
          [
            "够",
            "不够，完整共享操作都要受保护",
            "只要运行一次正确就够"
          ],
          1,
          "锁必须完整保护共享状态的访问规则。"
        ],
        "tip": "同一状态统一用同一把锁；锁保护临界区，WaitGroup管理完成。",
        "practice": [
          "10个任务各加2，输出20。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tn := 0\n\tfor i := 0; i < 10; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); mu.Lock(); n++; mu.Unlock() }()\n\t}\n\twg.Wait()\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tn := 0\n\tfor i := 0; i < 10; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); mu.Lock(); n += 2; mu.Unlock() }()\n\t}\n\twg.Wait()\n\tfmt.Println(n)\n}\n",
          "20\n"
        ],
        "check": [
          "修复忘记Unlock导致后续任务阻塞的问题，输出2。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tn := 0\n\tfor i := 0; i < 2; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); mu.Lock(); n++ }()\n\t}\n\twg.Wait()\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tn := 0\n\tfor i := 0; i < 2; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); mu.Lock(); n++; mu.Unlock() }()\n\t}\n\twg.Wait()\n\tfmt.Println(n)\n}\n",
          "2\n"
        ],
        "write": [
          "定义SafeCounter含sync.Mutex和n，提供指针Add方法锁定后增加n；启动5个任务各调用Add，WaitGroup等待后输出5。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype SafeCounter struct {\n\tmu sync.Mutex\n\tn  int\n}\n\nfunc (c *SafeCounter) Add() { c.mu.Lock(); defer c.mu.Unlock(); c.n++ }\n\nfunc main() {\n\tvar c SafeCounter\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 5; i++ {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); c.Add() }()\n\t}\n\twg.Wait()\n\tfmt.Println(c.n)\n}\n",
          "5\n"
        ],
        "lab": {
          "title": "本地检查并发访问",
          "steps": [
            "将本课示例保存为main.go，先go run main.go多次确认结果20；不要把多次正确当作没有数据竞争的证明。",
            "在支持的Go与C工具链环境执行 go run -race main.go。Windows若提示缺少C编译器，记录环境限制，不把未运行报告成通过；可在支持的Linux环境继续。",
            "临时移除锁后再次运行-race，确认能报告count的竞争；恢复锁并复查。注意竞态检测依赖实际执行路径，没报错也不代表所有未执行路径都安全。"
          ],
          "verify": "区分普通运行结果与实际竞态检测证据，说明锁保护的完整临界区。"
        }
      },
      {
        "title": "用 httptest 验证 Handler",
        "objective": "在进程内构造 HTTP 请求与响应，验证状态和正文。",
        "keyword": "httptest.",
        "sources": [
          {
            "title": "Go 标准库 net/http",
            "url": "https://pkg.go.dev/net/http@go1.23.2"
          },
          {
            "title": "Go 标准库 net/http/httptest",
            "url": "https://pkg.go.dev/net/http/httptest@go1.23.2"
          }
        ],
        "paragraphs": [
          "HTTP处理函数可以先在不启动服务、不访问外网的情况下测试。httptest.NewRequest构造请求，NewRecorder记录响应，直接调用Handler即可观察结果。",
          "示例的hello检查请求方法，GET时返回问候，其余返回405。主函数用记录器调用它，然后同时核对状态码和正文；这比只看到正文更完整。",
          "记录器验证的是Handler行为，不代表真实端口、代理和网络部署已验证。状态码应在写正文前设置，第一次写入后再改变通常不能按预期生效。",
          "分别构造GET和POST，先预测成功与失败路径。本课使用Go1.23已有的NewRequest与NewRecorder，通过进程内调用验证接口，不需要开放端口或申请外部服务。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc hello(w http.ResponseWriter, r *http.Request) {\n\tif r.Method != http.MethodGet {\n\t\thttp.Error(w, \"方法不支持\", http.StatusMethodNotAllowed)\n\t\treturn\n\t}\n\tfmt.Fprintln(w, \"你好，学习者\")\n}\n\nfunc main() {\n\treq := httptest.NewRequest(http.MethodGet, \"/hello\", nil)\n\trec := httptest.NewRecorder()\n\thello(rec, req)\n\tfmt.Printf(\"%d %s\", rec.Code, rec.Body.String())\n}\n",
        "expectedOutput": "200 你好，学习者\n",
        "tokens": [
          [
            "httptest.NewRequest",
            "创建进程内测试请求，不发送网络流量。"
          ],
          [
            "httptest.NewRecorder",
            "记录Handler写出的状态、头与正文。"
          ],
          [
            "http.Error(...); return",
            "写错误响应后结束处理，避免继续写成功内容。"
          ]
        ],
        "quiz": [
          "NewRecorder验证通过能说明已部署公网服务吗？",
          [
            "能",
            "不能，只验证Handler",
            "自动开放端口"
          ],
          1,
          "进程内测试与真实网络部署是不同范围。"
        ],
        "tip": "同时检查状态、响应头和正文；错误分支写完就返回。",
        "practice": [
          "请求改为POST，输出405和错误正文。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc hello(w http.ResponseWriter, r *http.Request) {\n\tif r.Method != http.MethodGet {\n\t\thttp.Error(w, \"方法不支持\", http.StatusMethodNotAllowed)\n\t\treturn\n\t}\n\tfmt.Fprintln(w, \"你好\")\n}\n\nfunc main() {\n\treq := httptest.NewRequest(http.MethodGet, \"/hello\", nil)\n\trec := httptest.NewRecorder()\n\thello(rec, req)\n\tfmt.Printf(\"%d %s\", rec.Code, rec.Body.String())\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc hello(w http.ResponseWriter, r *http.Request) {\n\tif r.Method != http.MethodGet {\n\t\thttp.Error(w, \"方法不支持\", http.StatusMethodNotAllowed)\n\t\treturn\n\t}\n\tfmt.Fprintln(w, \"你好\")\n}\n\nfunc main() {\n\treq := httptest.NewRequest(http.MethodPost, \"/hello\", nil)\n\trec := httptest.NewRecorder()\n\thello(rec, req)\n\tfmt.Printf(\"%d %s\", rec.Code, rec.Body.String())\n}\n",
          "405 方法不支持\n"
        ],
        "check": [
          "要返回201，修复先写正文后设置状态码的问题。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc created(w http.ResponseWriter, r *http.Request) {\n\tfmt.Fprint(w, \"created\")\n\tw.WriteHeader(http.StatusCreated)\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\tcreated(rec, httptest.NewRequest(\"POST\", \"/\", nil))\n\tfmt.Println(rec.Code)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc created(w http.ResponseWriter, r *http.Request) {\n\tw.WriteHeader(http.StatusCreated)\n\tfmt.Fprint(w, \"created\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\tcreated(rec, httptest.NewRequest(\"POST\", \"/\", nil))\n\tfmt.Println(rec.Code)\n}\n",
          "201\n"
        ],
        "write": [
          "写health Handler，路径/health返回正文ok换行，其他路径http.NotFound；用httptest请求/missing，只输出状态404。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc health(w http.ResponseWriter, r *http.Request) {\n\tif r.URL.Path != \"/health\" {\n\t\thttp.NotFound(w, r)\n\t\treturn\n\t}\n\tfmt.Fprintln(w, \"ok\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thealth(rec, httptest.NewRequest(\"GET\", \"/missing\", nil))\n\tfmt.Println(rec.Code)\n}\n",
          "404\n"
        ]
      },
      {
        "title": "HTTP JSON 与输入校验",
        "objective": "对请求方法、格式与业务范围分别校验，返回明确状态。",
        "keyword": "json.",
        "sources": [
          {
            "title": "Go 标准库 net/http",
            "url": "https://pkg.go.dev/net/http@go1.23.2"
          },
          {
            "title": "Go 标准库 encoding/json",
            "url": "https://pkg.go.dev/encoding/json@go1.23.2"
          },
          {
            "title": "Go 标准库 net/http/httptest",
            "url": "https://pkg.go.dev/net/http/httptest@go1.23.2"
          }
        ],
        "paragraphs": [
          "收到JSON不代表其中每个值都能保存。HTTP入口是信任边界，需要检查方法、请求大小、JSON结构和业务取值，并在失败时给出一致的响应。",
          "示例只接受POST，用MaxBytesReader限制正文，再用Decoder解析字段并拒绝未知字段。第二次Decode必须得到io.EOF，防止一个请求里偷偷带了第二份JSON或尾随内容。",
          "正确解码后仍检查时长大于零，不能把类型合法当成业务合法。错误分支必须return，成功响应先设置Content-Type，再编码结构体；本例没有持久化记录。",
          "先用25得到成功，再用零、坏JSON和未知字段测试拒绝。正文大小限制与额外JSON检查都要保留，迁移题可调整业务上限，避免只更改展示文字。"
        ],
        "example": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\ntype Input struct {\n\tMinutes int `json:\"minutes\"`\n}\n\nfunc minutesHandler(w http.ResponseWriter, r *http.Request) {\n\tif r.Method != \"POST\" {\n\t\thttp.Error(w, \"method\", 405)\n\t\treturn\n\t}\n\tr.Body = http.MaxBytesReader(w, r.Body, 1024)\n\tdefer r.Body.Close()\n\tdecoder := json.NewDecoder(r.Body)\n\tdecoder.DisallowUnknownFields()\n\tvar input Input\n\tif err := decoder.Decode(&input); err != nil {\n\t\thttp.Error(w, \"bad input\", 400)\n\t\treturn\n\t}\n\tvar extra any\n\tif err := decoder.Decode(&extra); err != io.EOF {\n\t\thttp.Error(w, \"bad input\", 400)\n\t\treturn\n\t}\n\tif input.Minutes <= 0 {\n\t\thttp.Error(w, \"bad minutes\", 400)\n\t\treturn\n\t}\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tif err := json.NewEncoder(w).Encode(input); err != nil {\n\t\treturn\n\t}\n}\n\nfunc main() {\n\treq := httptest.NewRequest(\"POST\", \"/minutes\", strings.NewReader(`{\"minutes\":25}`))\n\trec := httptest.NewRecorder()\n\tminutesHandler(rec, req)\n\tfmt.Printf(\"%d %s\", rec.Code, rec.Body.String())\n}\n",
        "expectedOutput": "200 {\"minutes\":25}\n",
        "tokens": [
          [
            "http.MaxBytesReader",
            "限制进入解码器的正文大小。"
          ],
          [
            "decoder.DisallowUnknownFields()",
            "拒绝未在输入结构里声明的字段。"
          ],
          [
            "第二次Decode与io.EOF",
            "确保请求只包含一份JSON，没有额外尾随值。"
          ]
        ],
        "quiz": [
          "JSON能解析成int后还要检查正数吗？",
          [
            "需要，类型与业务规则不同",
            "不需要",
            "只要名称不为空即可"
          ],
          0,
          "成功解码不会自动保证时长符合规则。"
        ],
        "tip": "先限大小，再解码并检查尾部，最后验证业务范围；错误立即返回。",
        "practice": [
          "把输入改为0，保留完整校验，输出400 bad minutes。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tr.Body = http.MaxBytesReader(w, r.Body, 1024)\n\tdefer r.Body.Close()\n\tvar x struct {\n\t\tMinutes int `json:\"minutes\"`\n\t}\n\td := json.NewDecoder(r.Body)\n\td.DisallowUnknownFields()\n\tif d.Decode(&x) != nil {\n\t\thttp.Error(w, \"bad input\", 400)\n\t\treturn\n\t}\n\tvar extra any\n\tif d.Decode(&extra) != io.EOF {\n\t\thttp.Error(w, \"bad input\", 400)\n\t\treturn\n\t}\n\tif x.Minutes <= 0 {\n\t\thttp.Error(w, \"bad minutes\", 400)\n\t\treturn\n\t}\n\tfmt.Fprintln(w, \"ok\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"minutes\":5}`)))\n\tfmt.Printf(\"%d %s\", rec.Code, rec.Body.String())\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tr.Body = http.MaxBytesReader(w, r.Body, 1024)\n\tdefer r.Body.Close()\n\tvar x struct {\n\t\tMinutes int `json:\"minutes\"`\n\t}\n\td := json.NewDecoder(r.Body)\n\td.DisallowUnknownFields()\n\tif d.Decode(&x) != nil {\n\t\thttp.Error(w, \"bad input\", 400)\n\t\treturn\n\t}\n\tvar extra any\n\tif d.Decode(&extra) != io.EOF {\n\t\thttp.Error(w, \"bad input\", 400)\n\t\treturn\n\t}\n\tif x.Minutes <= 0 {\n\t\thttp.Error(w, \"bad minutes\", 400)\n\t\treturn\n\t}\n\tfmt.Fprintln(w, \"ok\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"minutes\":0}`)))\n\tfmt.Printf(\"%d %s\", rec.Code, rec.Body.String())\n}\n",
          "400 bad minutes\n"
        ],
        "check": [
          "负时长要被拒绝，修复只排除0的条件。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tvar x struct{ Minutes int }\n\tif json.NewDecoder(r.Body).Decode(&x) != nil {\n\t\thttp.Error(w, \"bad\", 400)\n\t\treturn\n\t}\n\tif x.Minutes == 0 {\n\t\thttp.Error(w, \"bad\", 400)\n\t\treturn\n\t}\n\tfmt.Fprint(w, \"ok\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"minutes\":-1}`)))\n\tfmt.Println(rec.Code)\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tvar x struct{ Minutes int }\n\tif json.NewDecoder(r.Body).Decode(&x) != nil {\n\t\thttp.Error(w, \"bad\", 400)\n\t\treturn\n\t}\n\tif x.Minutes <= 0 {\n\t\thttp.Error(w, \"bad\", 400)\n\t\treturn\n\t}\n\tfmt.Fprint(w, \"ok\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"minutes\":-1}`)))\n\tfmt.Println(rec.Code)\n}\n",
          "400\n"
        ],
        "write": [
          "创建GET /summary Handler，用json.Encoder返回结构体{done:2,total:3}，设置application/json；其他方法405。httptest GET后输出Content-Type与正文两行。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc summary(w http.ResponseWriter, r *http.Request) {\n\tif r.Method != \"GET\" {\n\t\thttp.Error(w, \"method\", 405)\n\t\treturn\n\t}\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tresult := struct {\n\t\tDone  int `json:\"done\"`\n\t\tTotal int `json:\"total\"`\n\t}{2, 3}\n\tif err := json.NewEncoder(w).Encode(result); err != nil {\n\t\treturn\n\t}\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\tsummary(rec, httptest.NewRequest(\"GET\", \"/summary\", nil))\n\tfmt.Println(rec.Header().Get(\"Content-Type\"))\n\tfmt.Print(rec.Body.String())\n}\n",
          "application/json\n{\"done\":2,\"total\":3}\n"
        ]
      }
    ]
  ],
  [
    "综合前准备",
    [
      {
        "title": "字符串、数值与时间解析",
        "objective": "明确解析规则，检查转换错误，并使用固定时间做可重复运算。",
        "keyword": "strconv.",
        "sources": [
          {
            "title": "Go 标准库 strings",
            "url": "https://pkg.go.dev/strings@go1.23.2"
          },
          {
            "title": "Go 标准库 strconv",
            "url": "https://pkg.go.dev/strconv@go1.23.2"
          },
          {
            "title": "Go 标准库 time",
            "url": "https://pkg.go.dev/time@go1.23.2"
          }
        ],
        "paragraphs": [
          "从文本读来的“25”还不是整数，日期文字也不是时间对象。解析把外部表示转换成可计算的数据，错误处理则决定哪些输入被拒绝或跳过。",
          "示例先TrimSpace再Atoi得到分钟数，并用time.Parse的布局2006-01-02读取日期。Go布局使用这组参考日期，不能照搬其他语言的YYYY-MM-DD占位写法。",
          "Atoi失败时返回的零值不能当成合法输入继续使用。时间要说明日期、时区与时长的含义，跨夏令时的“一天”不总等于二十四小时；本课用纯日期和AddDate做日历运算。",
          "先预测跨月后的日期，再核对输出。迁移题解析一组混有坏值的时长，明确只累计合法正数；记录被跳过的数量可以帮助发现数据质量问题。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n\t\"time\"\n)\n\nfunc main() {\n\tn, err := strconv.Atoi(strings.TrimSpace(\" 25 \"))\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tday, err := time.Parse(\"2006-01-02\", \"2026-01-31\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(n, day.AddDate(0, 0, 1).Format(\"2006-01-02\"))\n}\n",
        "expectedOutput": "25 2026-02-01\n",
        "tokens": [
          [
            "strconv.Atoi",
            "将十进制整数文本解析为int，必须检查错误。"
          ],
          [
            "time.Parse(\"2006-01-02\",...)",
            "使用Go参考日期布局解析纯日期。"
          ],
          [
            "AddDate(0,0,1)",
            "按日历增加一天，不手工修改日期文字。"
          ]
        ],
        "quiz": [
          "Go日期布局应写哪个？",
          [
            "YYYY-MM-DD",
            "2006-01-02",
            "yyyy/mm/dd自动识别"
          ],
          1,
          "Go使用参考时间的具体数字表达布局。"
        ],
        "tip": "转换错误先处理；日期布局和时区写清，固定输入保证可重复。",
        "practice": [
          "时长改为30，日期再增加7天，输出30和2026-02-07。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"time\"\n)\n\nfunc main() {\n\tn, err := strconv.Atoi(\"25\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tday, err := time.Parse(\"2006-01-02\", \"2026-01-31\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(n, day.AddDate(0, 0, 1).Format(\"2006-01-02\"))\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"time\"\n)\n\nfunc main() {\n\tn, err := strconv.Atoi(\"30\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tday, err := time.Parse(\"2006-01-02\", \"2026-01-31\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(n, day.AddDate(0, 0, 7).Format(\"2006-01-02\"))\n}\n",
          "30 2026-02-07\n"
        ],
        "check": [
          "坏输入应输出“格式错误”，修复忽略Atoi错误的问题。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tn, _ := strconv.Atoi(\"bad\")\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tn, err := strconv.Atoi(\"bad\")\n\tif err != nil {\n\t\tfmt.Println(\"格式错误\")\n\t\treturn\n\t}\n\tfmt.Println(n)\n}\n",
          "格式错误\n"
        ],
        "write": [
          "解析[\"10\",\"bad\",\"-2\",\"5\"]，只累计转换成功且大于0的值，统计被跳过数量；输出总和15与跳过2。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\ttotal, skipped := 0, 0\n\tfor _, raw := range []string{\"10\", \"bad\", \"-2\", \"5\"} {\n\t\tn, err := strconv.Atoi(raw)\n\t\tif err != nil || n <= 0 {\n\t\t\tskipped++\n\t\t\tcontinue\n\t\t}\n\t\ttotal += n\n\t}\n\tfmt.Println(total, skipped)\n}\n",
          "15 2\n"
        ]
      },
      {
        "title": "排序汇总流水线",
        "objective": "将校验、累计和展示分开，做一份稳定的按科目汇总。",
        "keyword": "sort.",
        "sources": [
          {
            "title": "Go 标准库 sort",
            "url": "https://pkg.go.dev/sort@go1.23.2"
          },
          {
            "title": "Go 语言规范",
            "url": "https://go.dev/ref/spec"
          }
        ],
        "paragraphs": [
          "多条学习记录可以先剔除无效数据，再按科目汇总，最后排序展示。把这三个阶段分别想清楚，比在一个复杂表达式里同时做所有事更容易验证。",
          "示例只收正分钟记录，map累计各科时长，键切片排序后逐项显示。这里的“流水线”指数据处理阶段，不要求为了这个小任务额外启动goroutine。",
          "输入顺序不应改变汇总结果，map顺序也不能进入输出约定。清洗科目名和排除负数属于业务规则，不能为了让总数看起来合理而未经说明直接改数据。",
          "先手算Go为三十五、SQL为二十，再把输入顺序打乱重跑。空输入应没有明细行；是否显示总计为零，应由报表要求明确决定。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\ntype Record struct {\n\tSubject string\n\tMinutes int\n}\n\nfunc main() {\n\titems := []Record{{\"Go\", 20}, {\"SQL\", 20}, {\"Go\", 15}, {\"SQL\", -5}}\n\ttotals := map[string]int{}\n\tfor _, item := range items {\n\t\tif item.Minutes > 0 {\n\t\t\ttotals[item.Subject] += item.Minutes\n\t\t}\n\t}\n\tkeys := []string{}\n\tfor key := range totals {\n\t\tkeys = append(keys, key)\n\t}\n\tsort.Strings(keys)\n\tfor _, key := range keys {\n\t\tfmt.Println(key, totals[key])\n\t}\n}\n",
        "expectedOutput": "Go 35\nSQL 20\n",
        "tokens": [
          [
            "totals[item.Subject] += item.Minutes",
            "按科目将合法时长累计到同一个键。"
          ],
          [
            "if item.Minutes>0",
            "明确排除非正分钟记录。"
          ],
          [
            "sort.Strings(keys)",
            "展示前将键排序，使输出稳定。"
          ]
        ],
        "quiz": [
          "这个小汇总必须使用并发吗？",
          [
            "必须",
            "不必，先用顺序处理更清晰",
            "没有goroutine就不能用map"
          ],
          1,
          "数据阶段可以顺序执行，并发需要实际收益。"
        ],
        "tip": "写清校验规则，按键累计，最后排序；输入顺序应不影响汇总。",
        "practice": [
          "过滤空科目名，最终只显示Go 10。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\ntype Record struct {\n\tSubject string\n\tMinutes int\n}\n\nfunc main() {\n\titems := []Record{{\"\", 20}, {\"Go\", 10}}\n\ttotals := map[string]int{}\n\tfor _, item := range items {\n\t\tif item.Minutes > 0 {\n\t\t\ttotals[item.Subject] += item.Minutes\n\t\t}\n\t}\n\tkeys := []string{}\n\tfor key := range totals {\n\t\tkeys = append(keys, key)\n\t}\n\tsort.Strings(keys)\n\tfor _, key := range keys {\n\t\tfmt.Println(key, totals[key])\n\t}\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\ntype Record struct {\n\tSubject string\n\tMinutes int\n}\n\nfunc main() {\n\titems := []Record{{\"\", 20}, {\"Go\", 10}}\n\ttotals := map[string]int{}\n\tfor _, item := range items {\n\t\tif item.Subject != \"\" && item.Minutes > 0 {\n\t\t\ttotals[item.Subject] += item.Minutes\n\t\t}\n\t}\n\tkeys := []string{}\n\tfor key := range totals {\n\t\tkeys = append(keys, key)\n\t}\n\tsort.Strings(keys)\n\tfor _, key := range keys {\n\t\tfmt.Println(key, totals[key])\n\t}\n}\n",
          "Go 10\n"
        ],
        "check": [
          "同科多条记录要累加，修复覆盖赋值。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\ttotals := map[string]int{}\n\tfor _, n := range []int{10, 15} {\n\t\ttotals[\"Go\"] = n\n\t}\n\tkeys := []string{\"Go\"}\n\tsort.Strings(keys)\n\tfor _, k := range keys {\n\t\tfmt.Println(k, totals[k])\n\t}\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\ttotals := map[string]int{}\n\tfor _, n := range []int{10, 15} {\n\t\ttotals[\"Go\"] += n\n\t}\n\tkeys := []string{\"Go\"}\n\tsort.Strings(keys)\n\tfor _, k := range keys {\n\t\tfmt.Println(k, totals[k])\n\t}\n}\n",
          "Go 25\n"
        ],
        "write": [
          "对[3,1,3,2,1]用map统计每个数字次数，将数字键用sort.Ints排序，逐行输出数字和次数。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sort\"\n)\n\nfunc main() {\n\tcounts := map[int]int{}\n\tfor _, n := range []int{3, 1, 3, 2, 1} {\n\t\tcounts[n]++\n\t}\n\tkeys := []int{}\n\tfor k := range counts {\n\t\tkeys = append(keys, k)\n\t}\n\tsort.Ints(keys)\n\tfor _, k := range keys {\n\t\tfmt.Println(k, counts[k])\n\t}\n}\n",
          "1 2\n2 1\n3 2\n"
        ]
      },
      {
        "title": "带取消的 worker 池",
        "objective": "限制并发工作数量，统一关闭结果并传播取消。",
        "keyword": "context.",
        "sources": [
          {
            "title": "Go 标准库 context",
            "url": "https://pkg.go.dev/context@go1.23.2"
          },
          {
            "title": "Go 标准库 sync",
            "url": "https://pkg.go.dev/sync@go1.23.2"
          }
        ],
        "paragraphs": [
          "任务很多时，为每条记录都启动goroutine可能浪费资源。worker池保留少量工作者，从jobs通道领取任务，结果通过另一个通道交给汇总方。",
          "示例把完整工作流程封装为squareSum：两个worker计算平方，生产者发送输入，WaitGroup等待worker结束后由专门的协调goroutine关闭结果。汇总方只负责收集，不替发送方乱关通道。",
          "等待工作和发送结果时都要有取消分支，避免下游停止读取后上游永远阻塞。取消与成功可能竞速，本例最后再检查ctx.Err，明确取消后不把部分结果当成完整总和。",
          "先用正常context得到十四，再用预先取消的context验证错误路径。网页结果不依赖工作者完成顺序；中途取消的压力与泄漏检查留给本地更大规模的实验。"
        ],
        "example": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc squareSum(ctx context.Context, values []int) (int, error) {\n\tif err := ctx.Err(); err != nil {\n\t\treturn 0, err\n\t}\n\tjobs := make(chan int)\n\tresults := make(chan int)\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 2; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor {\n\t\t\t\tselect {\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\tcase n, ok := <-jobs:\n\t\t\t\t\tif !ok {\n\t\t\t\t\t\treturn\n\t\t\t\t\t}\n\t\t\t\t\tselect {\n\t\t\t\t\tcase results <- n * n:\n\t\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\t\treturn\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}()\n\t}\n\tgo func() {\n\t\tdefer close(jobs)\n\t\tfor _, n := range values {\n\t\t\tselect {\n\t\t\tcase jobs <- n:\n\t\t\tcase <-ctx.Done():\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}()\n\tgo func() { wg.Wait(); close(results) }()\n\ttotal := 0\n\tfor n := range results {\n\t\ttotal += n\n\t}\n\tif err := ctx.Err(); err != nil {\n\t\treturn 0, err\n\t}\n\treturn total, nil\n}\n\nfunc main() {\n\ttotal, err := squareSum(context.Background(), []int{1, 2, 3})\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(total)\n}\n",
        "expectedOutput": "14\n",
        "tokens": [
          [
            "for i := 0; i < 2; i++",
            "启动两个worker，限制同时处理任务的数量。"
          ],
          [
            "wg.Wait(); close(results)",
            "只有确认全部结果发送者退出后才关闭结果通道。"
          ],
          [
            "ctx.Err()",
            "取消时返回明确错误，避免把部分汇总当成完整成功。"
          ]
        ],
        "quiz": [
          "多个worker发送结果，谁关闭results？",
          [
            "任意第一个结束的worker",
            "等待全部worker结束的协调方",
            "每个接收者"
          ],
          1,
          "必须保证所有发送者都不会继续发送，才能关闭结果通道。"
        ],
        "tip": "有界worker，单一关闭责任，阻塞操作有取消出口，部分结果不得伪装成功。",
        "practice": [
          "将输入改为2和4，保留两个worker，得到平方和20。",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc run(ctx context.Context, values []int) (int, error) {\n\tjobs := make(chan int)\n\tresults := make(chan int)\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 2; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor v := range jobs {\n\t\t\t\tselect {\n\t\t\t\tcase results <- v * v:\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t}\n\t\t}()\n\t}\n\tgo func() {\n\t\tdefer close(jobs)\n\t\tfor _, v := range values {\n\t\t\tselect {\n\t\t\tcase jobs <- v:\n\t\t\tcase <-ctx.Done():\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}()\n\tgo func() { wg.Wait(); close(results) }()\n\tn := 0\n\tfor v := range results {\n\t\tn += v\n\t}\n\treturn n, ctx.Err()\n}\n\nfunc main() {\n\tn, err := run(context.Background(), []int{1, 2})\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc run(ctx context.Context, values []int) (int, error) {\n\tjobs := make(chan int)\n\tresults := make(chan int)\n\tvar wg sync.WaitGroup\n\tfor i := 0; i < 2; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor v := range jobs {\n\t\t\t\tselect {\n\t\t\t\tcase results <- v * v:\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t}\n\t\t}()\n\t}\n\tgo func() {\n\t\tdefer close(jobs)\n\t\tfor _, v := range values {\n\t\t\tselect {\n\t\t\tcase jobs <- v:\n\t\t\tcase <-ctx.Done():\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}()\n\tgo func() { wg.Wait(); close(results) }()\n\tn := 0\n\tfor v := range results {\n\t\tn += v\n\t}\n\treturn n, ctx.Err()\n}\n\nfunc main() {\n\tn, err := run(context.Background(), []int{2, 4})\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(n)\n}\n",
          "20\n"
        ],
        "check": [
          "预取消任务不得返回成功，修复入口忽略ctx.Err的问题。",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc run(ctx context.Context) (int, error) { return 7, nil }\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tcancel()\n\t_, err := run(ctx)\n\tfmt.Println(err == context.Canceled)\n}\n",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc run(ctx context.Context) (int, error) {\n\tif err := ctx.Err(); err != nil {\n\t\treturn 0, err\n\t}\n\treturn 7, nil\n}\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tcancel()\n\t_, err := run(ctx)\n\tfmt.Println(err == context.Canceled)\n}\n",
          "true\n"
        ],
        "write": [
          "实现double(ctx context.Context,n int)(int,error)，创建单个goroutine，通过无缓冲结果通道发送n*2，发送/接收双方select监听ctx.Done；用正常context与n=6验证输出12。",
          "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc double(ctx context.Context, n int) (int, error) {\n\tif err := ctx.Err(); err != nil {\n\t\treturn 0, err\n\t}\n\tout := make(chan int)\n\tgo func() {\n\t\tselect {\n\t\tcase out <- n * 2:\n\t\tcase <-ctx.Done():\n\t\t}\n\t}()\n\tselect {\n\tcase value := <-out:\n\t\treturn value, nil\n\tcase <-ctx.Done():\n\t\treturn 0, ctx.Err()\n\t}\n}\n\nfunc main() {\n\tn, err := double(context.Background(), 6)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(n)\n}\n",
          "12\n"
        ]
      }
    ]
  ],
  [
    "Go 综合实践",
    [
      {
        "title": "JSON 学习记录报告",
        "objective": "解析、校验并汇总完成记录，输出稳定的科目报告。",
        "keyword": "json.",
        "sources": [
          {
            "title": "Go 标准库 encoding/json",
            "url": "https://pkg.go.dev/encoding/json@go1.23.2"
          },
          {
            "title": "Go 标准库 sort",
            "url": "https://pkg.go.dev/sort@go1.23.2"
          }
        ],
        "paragraphs": [
          "第一个综合作品把一组JSON学习记录转成可阅读报告。规则明确为：只累计已完成且分钟大于零的记录，按科目名称升序输出，并显示全体总计。",
          "示例先Unmarshal到Session切片，逐条验证并累计到map，再将科目键排序。总计来自进入汇总的有效记录，不能把未完成的计划分钟也混进去。",
          "JSON语法正确不代表每条记录都符合业务规则。本例对非正时长跳过，正式导入可选择收集错误返回给用户；未提供的数据不能编造成完成时长。",
          "先手算Go二十五加SQL二十为四十五，再把记录顺序互换确认报告不变。迁移题改为导出CSV，仍保留相同过滤规则和稳定次序。"
        ],
        "example": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"sort\"\n)\n\ntype Session struct {\n\tSubject string `json:\"subject\"`\n\tMinutes int    `json:\"minutes\"`\n\tDone    bool   `json:\"done\"`\n}\n\nfunc main() {\n\traw := `[{\"subject\":\"Go\",\"minutes\":25,\"done\":true},{\"subject\":\"SQL\",\"minutes\":20,\"done\":true},{\"subject\":\"Go\",\"minutes\":50,\"done\":false}]`\n\tvar items []Session\n\tif err := json.Unmarshal([]byte(raw), &items); err != nil {\n\t\tpanic(err)\n\t}\n\ttotals := map[string]int{}\n\tsum := 0\n\tfor _, item := range items {\n\t\tif item.Done && item.Minutes > 0 {\n\t\t\ttotals[item.Subject] += item.Minutes\n\t\t\tsum += item.Minutes\n\t\t}\n\t}\n\tkeys := []string{}\n\tfor key := range totals {\n\t\tkeys = append(keys, key)\n\t}\n\tsort.Strings(keys)\n\tfor _, key := range keys {\n\t\tfmt.Println(key, totals[key])\n\t}\n\tfmt.Println(\"总计\", sum)\n}\n",
        "expectedOutput": "Go 25\nSQL 20\n总计 45\n",
        "tokens": [
          [
            "[]Session",
            "一次接收多条结构化学习记录。"
          ],
          [
            "item.Done && item.Minutes>0",
            "定义进入实际学习统计的条件。"
          ],
          [
            "排序后的键和sum",
            "稳定展示分项，并核对分项之和等于总计。"
          ]
        ],
        "quiz": [
          "未完成50分钟可计入实际总计吗？",
          [
            "可以",
            "不可以",
            "只要JSON合法就计入"
          ],
          1,
          "指标规则要求已完成且正时长。"
        ],
        "tip": "先定义真实指标，再解析、过滤、累计与排序，分项应和总计一致。",
        "practice": [
          "把第三条Go 50分钟设为已完成，总计应为95。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tMinutes int\n\tDone    bool\n}\n\nfunc main() {\n\tvar items []Session\n\tif err := json.Unmarshal([]byte(`[{\"Minutes\":25,\"Done\":true},{\"Minutes\":20,\"Done\":true},{\"Minutes\":50,\"Done\":false}]`), &items); err != nil {\n\t\tpanic(err)\n\t}\n\ttotal := 0\n\tfor _, item := range items {\n\t\tif item.Done && item.Minutes > 0 {\n\t\t\ttotal += item.Minutes\n\t\t}\n\t}\n\tfmt.Println(total)\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tMinutes int\n\tDone    bool\n}\n\nfunc main() {\n\tvar items []Session\n\tif err := json.Unmarshal([]byte(`[{\"Minutes\":25,\"Done\":true},{\"Minutes\":20,\"Done\":true},{\"Minutes\":50,\"Done\":true}]`), &items); err != nil {\n\t\tpanic(err)\n\t}\n\ttotal := 0\n\tfor _, item := range items {\n\t\tif item.Done && item.Minutes > 0 {\n\t\t\ttotal += item.Minutes\n\t\t}\n\t}\n\tfmt.Println(total)\n}\n",
          "95\n"
        ],
        "check": [
          "只累计已完成正时长，修复把未完成和负数加进总计。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tMinutes int\n\tDone    bool\n}\n\nfunc main() {\n\tvar items []Session\n\tif err := json.Unmarshal([]byte(`[{\"Minutes\":10,\"Done\":true},{\"Minutes\":30,\"Done\":false},{\"Minutes\":-5,\"Done\":true}]`), &items); err != nil {\n\t\tpanic(err)\n\t}\n\tn := 0\n\tfor _, item := range items {\n\t\tn += item.Minutes\n\t}\n\tfmt.Println(n)\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Session struct {\n\tMinutes int\n\tDone    bool\n}\n\nfunc main() {\n\tvar items []Session\n\tif err := json.Unmarshal([]byte(`[{\"Minutes\":10,\"Done\":true},{\"Minutes\":30,\"Done\":false},{\"Minutes\":-5,\"Done\":true}]`), &items); err != nil {\n\t\tpanic(err)\n\t}\n\tn := 0\n\tfor _, item := range items {\n\t\tif item.Done && item.Minutes > 0 {\n\t\t\tn += item.Minutes\n\t\t}\n\t}\n\tfmt.Println(n)\n}\n",
          "10\n"
        ],
        "write": [
          "解析JSON [{\"Subject\":\"SQL\",\"Minutes\":20},{\"Subject\":\"Go\",\"Minutes\":30},{\"Subject\":\"Go\",\"Minutes\":-1}]，忽略非正数，按科目汇总并排序，用csv.Writer输出表头subject,minutes及Go30、SQL20两行。",
          "package main\n\nimport (\n\t\"encoding/csv\"\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"sort\"\n\t\"strconv\"\n\t\"strings\"\n)\n\ntype Session struct {\n\tSubject string\n\tMinutes int\n}\n\nfunc main() {\n\tvar items []Session\n\tif err := json.Unmarshal([]byte(`[{\"Subject\":\"SQL\",\"Minutes\":20},{\"Subject\":\"Go\",\"Minutes\":30},{\"Subject\":\"Go\",\"Minutes\":-1}]`), &items); err != nil {\n\t\tpanic(err)\n\t}\n\ttotals := map[string]int{}\n\tfor _, item := range items {\n\t\tif item.Minutes > 0 {\n\t\t\ttotals[item.Subject] += item.Minutes\n\t\t}\n\t}\n\tkeys := []string{}\n\tfor key := range totals {\n\t\tkeys = append(keys, key)\n\t}\n\tsort.Strings(keys)\n\tvar out strings.Builder\n\tw := csv.NewWriter(&out)\n\tif err := w.Write([]string{\"subject\", \"minutes\"}); err != nil {\n\t\tpanic(err)\n\t}\n\tfor _, key := range keys {\n\t\tif err := w.Write([]string{key, strconv.Itoa(totals[key])}); err != nil {\n\t\t\tpanic(err)\n\t\t}\n\t}\n\tw.Flush()\n\tif err := w.Error(); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Print(out.String())\n}\n",
          "subject,minutes\nGo,30\nSQL,20\n"
        ]
      },
      {
        "title": "并发任务统计器",
        "objective": "并发校验记录、按原位置汇总，保持结果与调度顺序无关。",
        "keyword": "WaitGroup",
        "sources": [
          {
            "title": "Go 标准库 sync",
            "url": "https://pkg.go.dev/sync@go1.23.2"
          },
          {
            "title": "Go 标准库 context",
            "url": "https://pkg.go.dev/context@go1.23.2"
          }
        ],
        "paragraphs": [
          "第二个综合作品并发检查一组任务，但报表仍按输入位置展示。并发改变工作调度，不应该改变任务编号、有效规则或最终总计。",
          "示例每个goroutine只写自己对应的结果槽，WaitGroup等待所有任务完成，再由main顺序汇总。非正时长对应零，既避免共享累加竞争，也便于逐条核对。",
          "这份小数据用顺序循环就足够，使用并发是为练习同步结构，不宣称它一定更快。真实大批任务应采用前面学过的有界worker池，避免一条记录一个goroutine无限增长。",
          "先手算有效分钟十与二十，总计三十、有效两条。迁移题把输出改成逐任务状态，仍只在Wait之后打印，不能在goroutine里直接输出造成顺序漂移。"
        ],
        "example": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\titems := []int{10, -5, 20}\n\tvalid := make([]int, len(items))\n\tvar wg sync.WaitGroup\n\tfor i, n := range items {\n\t\twg.Add(1)\n\t\tgo func(i, n int) {\n\t\t\tdefer wg.Done()\n\t\t\tif n > 0 {\n\t\t\t\tvalid[i] = n\n\t\t\t}\n\t\t}(i, n)\n\t}\n\twg.Wait()\n\tsum, count := 0, 0\n\tfor _, n := range valid {\n\t\tif n > 0 {\n\t\t\tsum += n\n\t\t\tcount++\n\t\t}\n\t}\n\tfmt.Println(sum, count)\n}\n",
        "expectedOutput": "30 2\n",
        "tokens": [
          [
            "valid[i]",
            "每个任务只写自己的槽位，避免并发共享累加。"
          ],
          [
            "wg.Wait()",
            "所有工作完成后再读结果切片。"
          ],
          [
            "for _, n := range valid",
            "完成后按输入槽位汇总，使输出与调度顺序分离。"
          ]
        ],
        "quiz": [
          "为什么不在goroutine里直接打印任务结果？",
          [
            "会无法编译",
            "完成顺序可能改变输出顺序",
            "fmt不支持数字"
          ],
          1,
          "统一在同步后按输入顺序输出，才能得到稳定报告。"
        ],
        "tip": "先明确每个任务写哪里，完成后统一汇总；并发数量扩大时采用worker池。",
        "practice": [
          "有效规则改为至少15分钟，输入10/-5/20只保留20，输出20 1。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\titems := []int{10, -5, 20}\n\tvalid := make([]int, len(items))\n\tvar wg sync.WaitGroup\n\tfor i, n := range items {\n\t\twg.Add(1)\n\t\tgo func(i, n int) {\n\t\t\tdefer wg.Done()\n\t\t\tif n > 0 {\n\t\t\t\tvalid[i] = n\n\t\t\t}\n\t\t}(i, n)\n\t}\n\twg.Wait()\n\tsum, count := 0, 0\n\tfor _, n := range valid {\n\t\tif n > 0 {\n\t\t\tsum += n\n\t\t\tcount++\n\t\t}\n\t}\n\tfmt.Println(sum, count)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\titems := []int{10, -5, 20}\n\tvalid := make([]int, len(items))\n\tvar wg sync.WaitGroup\n\tfor i, n := range items {\n\t\twg.Add(1)\n\t\tgo func(i, n int) {\n\t\t\tdefer wg.Done()\n\t\t\tif n >= 15 {\n\t\t\t\tvalid[i] = n\n\t\t\t}\n\t\t}(i, n)\n\t}\n\twg.Wait()\n\tsum, count := 0, 0\n\tfor _, n := range valid {\n\t\tif n > 0 {\n\t\t\tsum += n\n\t\t\tcount++\n\t\t}\n\t}\n\tfmt.Println(sum, count)\n}\n",
          "20 1\n"
        ],
        "check": [
          "每项应写入自己的位置，修复逻辑把所有结果都覆盖第0项。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\titems := []int{10, 20}\n\tout := make([]int, len(items))\n\tvar wg sync.WaitGroup\n\tfor i, n := range items {\n\t\twg.Add(1)\n\t\tfunc(i, n int) { defer wg.Done(); out[0] = n }(i, n)\n\t}\n\twg.Wait()\n\tfmt.Println(out)\n}\n",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\titems := []int{10, 20}\n\tout := make([]int, len(items))\n\tvar wg sync.WaitGroup\n\tfor i, n := range items {\n\t\twg.Add(1)\n\t\tgo func(i, n int) { defer wg.Done(); out[i] = n }(i, n)\n\t}\n\twg.Wait()\n\tfmt.Println(out)\n}\n",
          "[10 20]\n"
        ],
        "write": [
          "并发检查时长[5,0,-2,12]，每个任务把大于0的结果写入对应bool槽。WaitGroup完成后按原顺序逐行显示1 true、2 false、3 false、4 true。",
          "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\titems := []int{5, 0, -2, 12}\n\tvalid := make([]bool, len(items))\n\tvar wg sync.WaitGroup\n\tfor i, n := range items {\n\t\twg.Add(1)\n\t\tgo func(i, n int) { defer wg.Done(); valid[i] = n > 0 }(i, n)\n\t}\n\twg.Wait()\n\tfor i, ok := range valid {\n\t\tfmt.Println(i+1, ok)\n\t}\n}\n",
          "1 true\n2 false\n3 false\n4 true\n"
        ]
      },
      {
        "title": "HTTP 学习记录接口",
        "objective": "组合 JSON、校验、互斥与进程内请求测试，完成一份最小接口。",
        "keyword": "httptest.",
        "sources": [
          {
            "title": "Go 标准库 net/http",
            "url": "https://pkg.go.dev/net/http@go1.23.2"
          },
          {
            "title": "Go 标准库 encoding/json",
            "url": "https://pkg.go.dev/encoding/json@go1.23.2"
          },
          {
            "title": "Go 标准库 sync",
            "url": "https://pkg.go.dev/sync@go1.23.2"
          },
          {
            "title": "Go 标准库 net/http/httptest",
            "url": "https://pkg.go.dev/net/http/httptest@go1.23.2"
          }
        ],
        "paragraphs": [
          "最后一个综合作品提供POST累加学习时长、GET查看总计。输入格式、业务范围和并发访问分别由解码器、校验分支和互斥锁处理，职责清晰但不增加额外框架。",
          "示例将总计放在Store里，Handler限制正文大小并只接受一份含minutes的JSON。POST成功后锁内累加，GET锁内读取快照，再在解锁后编码响应，避免持锁进行输出。",
          "这份状态只存在内存中，进程退出就消失，且没有用户认证和数据库事务。它是核心语言与标准库综合练习，不是可直接提供公网多用户服务的完整产品。",
          "先依次POST二十五、POST负数、GET总计，确认坏输入没有改动状态。迁移题添加第二次合法记录后再读取；本地测试应同时覆盖405、坏JSON、额外字段、过大正文和并发请求。"
        ],
        "example": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"io\"\n\t\"log\"\n\t\"net\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"os\"\n\t\"strings\"\n\t\"sync\"\n\t\"time\"\n)\n\ntype Store struct {\n\tmu    sync.Mutex\n\ttotal int\n}\n\nfunc (s *Store) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tswitch r.Method {\n\tcase \"POST\":\n\t\tr.Body = http.MaxBytesReader(w, r.Body, 1024)\n\t\tdefer r.Body.Close()\n\t\tvar input struct {\n\t\t\tMinutes int `json:\"minutes\"`\n\t\t}\n\t\td := json.NewDecoder(r.Body)\n\t\td.DisallowUnknownFields()\n\t\tif d.Decode(&input) != nil {\n\t\t\thttp.Error(w, \"bad input\", 400)\n\t\t\treturn\n\t\t}\n\t\tvar extra any\n\t\tif d.Decode(&extra) != io.EOF || input.Minutes <= 0 || input.Minutes > 1440 {\n\t\t\thttp.Error(w, \"bad input\", 400)\n\t\t\treturn\n\t\t}\n\t\ts.mu.Lock()\n\t\ts.total += input.Minutes\n\t\ts.mu.Unlock()\n\t\tw.WriteHeader(http.StatusCreated)\n\tcase \"GET\":\n\t\ts.mu.Lock()\n\t\ttotal := s.total\n\t\ts.mu.Unlock()\n\t\tw.Header().Set(\"Content-Type\", \"application/json\")\n\t\tif err := json.NewEncoder(w).Encode(struct {\n\t\t\tTotal int `json:\"total\"`\n\t\t}{total}); err != nil {\n\t\t\treturn\n\t\t}\n\tdefault:\n\t\tw.Header().Set(\"Allow\", \"GET, POST\")\n\t\thttp.Error(w, \"method\", 405)\n\t}\n}\n\nfunc main() {\n\tstore := &Store{}\n\tif len(os.Args) > 1 && os.Args[1] == \"--serve\" {\n\t\tlistener, err := net.Listen(\"tcp\", \"127.0.0.1:0\")\n\t\tif err != nil { log.Fatal(err) }\n\t\tmux := http.NewServeMux()\n\t\tmux.Handle(\"/records\", store)\n\t\tserver := &http.Server{Handler: mux, ReadHeaderTimeout: 5 * time.Second}\n\t\tfmt.Printf(\"http://%s/records\\n\", listener.Addr())\n\t\tlog.Fatal(server.Serve(listener))\n\t}\n\tfor _, body := range []string{`{\"minutes\":25}`, `{\"minutes\":-1}`} {\n\t\trec := httptest.NewRecorder()\n\t\tstore.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(body)))\n\t\tfmt.Println(rec.Code)\n\t}\n\trec := httptest.NewRecorder()\n\tstore.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Print(rec.Body.String())\n}\n",
        "expectedOutput": "201\n400\n{\"total\":25}\n",
        "tokens": [
          [
            "func (s *Store) ServeHTTP",
            "通过标准Handler接口集中处理请求。"
          ],
          [
            "s.mu.Lock()",
            "锁内更新或读取快照，解锁后再编码输出。"
          ],
          [
            "httptest.NewRecorder",
            "逐次请求并核对状态与状态变化，不访问外网。"
          ]
        ],
        "quiz": [
          "内存Store能在程序重启后保留记录吗？",
          [
            "能，Mutex会存盘",
            "不能，需要持久化设计",
            "GET一次就保存了"
          ],
          1,
          "锁只同步访问，不能把数据保存到磁盘。"
        ],
        "tip": "边界校验完整，锁保护共享状态，错误请求不得改变总计，持久化另行设计。",
        "practice": [
          "在已完成合法输入校验的处理函数中，接收合法10与20两次POST后GET，最终总计30。保留内存结构，不声称永久保存。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"sync\"\n)\n\ntype Store struct {\n\tmu    sync.Mutex\n\ttotal int\n}\n\nfunc (s *Store) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tif r.Method == \"POST\" {\n\t\tdefer r.Body.Close()\n\t\tvar x struct{ Minutes int }\n\t\tif json.NewDecoder(io.LimitReader(r.Body, 1024)).Decode(&x) != nil || x.Minutes <= 0 {\n\t\t\thttp.Error(w, \"bad\", 400)\n\t\t\treturn\n\t\t}\n\t\ts.mu.Lock()\n\t\ts.total += x.Minutes\n\t\ts.mu.Unlock()\n\t\tw.WriteHeader(201)\n\t\treturn\n\t}\n\tif r.Method != \"GET\" {\n\t\thttp.Error(w, \"method\", 405)\n\t\treturn\n\t}\n\ts.mu.Lock()\n\tn := s.total\n\ts.mu.Unlock()\n\tif err := json.NewEncoder(w).Encode(struct {\n\t\tTotal int `json:\"total\"`\n\t}{n}); err != nil {\n\t\treturn\n\t}\n}\n\nfunc main() {\n\ts := &Store{}\n\tfor _, n := range []int{10} {\n\t\trec := httptest.NewRecorder()\n\t\ts.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(fmt.Sprintf(`{\"minutes\":%d}`, n))))\n\t\tif rec.Code != 201 {\n\t\t\tpanic(\"status\")\n\t\t}\n\t}\n\trec := httptest.NewRecorder()\n\ts.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Print(rec.Body.String())\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"sync\"\n)\n\ntype Store struct {\n\tmu    sync.Mutex\n\ttotal int\n}\n\nfunc (s *Store) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tif r.Method == \"POST\" {\n\t\tdefer r.Body.Close()\n\t\tvar x struct{ Minutes int }\n\t\tif json.NewDecoder(io.LimitReader(r.Body, 1024)).Decode(&x) != nil || x.Minutes <= 0 {\n\t\t\thttp.Error(w, \"bad\", 400)\n\t\t\treturn\n\t\t}\n\t\ts.mu.Lock()\n\t\ts.total += x.Minutes\n\t\ts.mu.Unlock()\n\t\tw.WriteHeader(201)\n\t\treturn\n\t}\n\tif r.Method != \"GET\" {\n\t\thttp.Error(w, \"method\", 405)\n\t\treturn\n\t}\n\ts.mu.Lock()\n\tn := s.total\n\ts.mu.Unlock()\n\tif err := json.NewEncoder(w).Encode(struct {\n\t\tTotal int `json:\"total\"`\n\t}{n}); err != nil {\n\t\treturn\n\t}\n}\n\nfunc main() {\n\ts := &Store{}\n\tfor _, n := range []int{10, 20} {\n\t\trec := httptest.NewRecorder()\n\t\ts.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(fmt.Sprintf(`{\"minutes\":%d}`, n))))\n\t\tif rec.Code != 201 {\n\t\t\tpanic(\"status\")\n\t\t}\n\t}\n\trec := httptest.NewRecorder()\n\ts.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Print(rec.Body.String())\n}\n",
          "{\"total\":30}\n"
        ],
        "check": [
          "已存10分钟，POST负数必须400且总计仍为10；修复缺少正数校验。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\ntype Store struct{ total int }\n\nfunc (s *Store) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tvar x struct{ Minutes int }\n\tif json.NewDecoder(r.Body).Decode(&x) != nil {\n\t\thttp.Error(w, \"bad\", 400)\n\t\treturn\n\t}\n\ts.total += x.Minutes\n\tw.WriteHeader(201)\n}\n\nfunc main() {\n\ts := &Store{total: 10}\n\trec := httptest.NewRecorder()\n\ts.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"minutes\":-5}`)))\n\tfmt.Println(rec.Code, s.total)\n}\n",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\ntype Store struct{ total int }\n\nfunc (s *Store) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tvar x struct{ Minutes int }\n\tif json.NewDecoder(r.Body).Decode(&x) != nil || x.Minutes <= 0 {\n\t\thttp.Error(w, \"bad\", 400)\n\t\treturn\n\t}\n\ts.total += x.Minutes\n\tw.WriteHeader(201)\n}\n\nfunc main() {\n\ts := &Store{total: 10}\n\trec := httptest.NewRecorder()\n\ts.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"minutes\":-5}`)))\n\tfmt.Println(rec.Code, s.total)\n}\n",
          "400 10\n"
        ],
        "write": [
          "实现只读GET /progress：用结构体JSON返回done=2,total=4,percent=50，GET外的方法405。httptest分别发GET和DELETE，输出GET正文与DELETE状态两行；本题不存储新数据。",
          "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc progress(w http.ResponseWriter, r *http.Request) {\n\tif r.Method != \"GET\" {\n\t\thttp.Error(w, \"method\", 405)\n\t\treturn\n\t}\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tresult := struct {\n\t\tDone    int `json:\"done\"`\n\t\tTotal   int `json:\"total\"`\n\t\tPercent int `json:\"percent\"`\n\t}{2, 4, 2 * 100 / 4}\n\tif err := json.NewEncoder(w).Encode(result); err != nil {\n\t\treturn\n\t}\n}\n\nfunc main() {\n\tget := httptest.NewRecorder()\n\tprogress(get, httptest.NewRequest(\"GET\", \"/progress\", nil))\n\tfmt.Print(get.Body.String())\n\tdel := httptest.NewRecorder()\n\tprogress(del, httptest.NewRequest(\"DELETE\", \"/progress\", nil))\n\tfmt.Println(del.Code)\n}\n",
          "{\"done\":2,\"total\":4,\"percent\":50}\n405\n"
        ],
        "lab": {
          "title": "把综合接口纳入真实go test",
          "steps": [
            "先运行 go run main.go，核对三个进程内结果。再用 go run main.go --serve 启动本地 HTTP 服务，终端会显示含随机端口的 /records 地址。",
            "在第二个终端，用 HTTP 客户端向刚才的地址发 GET，应得到 total 为 0。POST JSON {\"minutes\":25} 应返回 201，接着 GET 应得到 total 为 25。",
            "再提交负数、两个连续 JSON 或超过上限的正文，验证 400 且 total 仍为 25。向其他路径发 GET 核对 404，再按 Ctrl+C 停止服务。"
          ],
          "verify": "同时核对 HTTP 状态和响应正文。重新启动后 total 回到 0，说明本练习使用进程内存。"
        }
      }
    ]
  ]
];
