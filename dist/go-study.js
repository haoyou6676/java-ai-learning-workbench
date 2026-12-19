import {localLab} from './go-labs.js';
import {pages} from './go-pages.js';
import {lessonMarkdown} from './lesson-markdown.js';

// Each review points back to the explanation in its own chapter.
const reviews = [
  [
    ["go-focus-assign","起点是 6，先加 4 再把结果翻倍，最后读到几？",["14","20","12"],1,"更新后原来的 6 已经变成 10，第二步读的是 10。","先把第一步的结果写下来。"],
    ["go-focus-zero-and-conversion","整数 a 为 7，b 为 2。哪个表达式得到 3.5？",["float64(a / b)","a / b","float64(a) / float64(b)"],2,"转成浮点数后才除，才能保住半份。","看除法发生前两边是什么类型。"]
  ],
  [
    ["go-focus-logic","只接收大于 0 且不超过 8 的数量，下列哪个合格？",["8","0","9"],0,"8 满足两个条件，0 没有超过下限。","哪一端允许相等？"],
    ["go-focus-scope","外面 x 为 3，进入 if true 后写 x := 9 并打印 x，离开后再打印 x，依次是？",["9、9","3、9","9、3"],2,"内层重新声明，只在内层生效。","区分 := 和 =。"]
  ],
  [
    ["go-focus-flow","遍历 1 到 6，遇 3 就 continue，遇 5 就 break，在两次判断后打印，最后打印哪个数？",["4","5","6"],0,"打印 1、2、4，走到 5 就离开循环。","停止发生在打印之前。"],
    ["go-focus-pair","函数返回商和余数。用 _, r 接住 19 除以 5 的结果，r 是多少？",["3","4","5"],1,"前面忽略的是商，后面保留 19 减 15。","看第二个返回位置。"]
  ],
  [
    ["go-focus-index","数组是 3、6、9、12，取 a[1:3] 后的第一项是什么？",["6","3","9"],0,"取出原下标 1 和 2，新的第一项是 6。","原数组下标从 0 开始。"],
    ["go-16","把三项复制到长度 1、容量 5 的目标切片，copy 返回多少？",["3","1","5"],1,"目标眼下只有一项可写，copy 不自动延长切片。","比较双方的长度。"]
  ],
  [
    ["go-focus-update","m 中只有 A 和 B，先把 A 设成 0，再删掉 B，len(m) 是多少？",["0","2","1"],2,"A 的值改变了，键还在。","区分改值和移除键。"],
    ["go-9","已完成 8 分钟，未完成 12 分钟，已完成 6 分钟。只按完成状态统计，合计多少？",["26","14","18"],1,"只累计第一和第三项。","先圈出 Done 为真的两项。"]
  ],
  [
    ["go-focus-value","值方法只把副本的整数字段从 2 改到 7，不接返回值。原字段是多少？",["7","0","2"],2,"改变的只是接收者副本。","方法拿到的是值还是指针？"],
    ["go-focus-less","按分数降序、同分按名称升序，B 6、A 6、C 5 谁在最前？",["A","B","C"],0,"先取两个 6，再比 A 和 B。","何时才比较名字？"]
  ],
  [
    ["go-focus-method-sets","T 只有一个指针接收者方法 Save()。接口只要求 Save()，哪种类型满足？",["只有 T","两者都满足","只有 *T"],2,"这个方法属于 *T 的方法集。","能简写调用和能赋给接口要分开看。"],
    ["go-13","用 fmt.Errorf 和 %w 包住原错误 e，怎样判断新错误 err 是否包含 e？",["errors.Is(err, e)","err == nil","只比较附加说明"],0,"%w 让判断能沿链找到原错误。","留意被保留的错误对象。"]
  ],
  [
    ["go-focus-defer-arguments","x 为 2 时登记 defer fmt.Println(x)，再给 x 赋 9 后返回，延迟打印什么？",["9","2","不打印"],1,"传入的参数在登记时已经算好。","先看登记那一刻。"],
    ["go-focus-named","函数把 4 交给命名结果，延迟函数再让它加 3，调用方得到几？",["7","4","3"],0,"结果从 4 开始，最后一次修改后才交给调用者。","返回途中还有哪一步？"]
  ],
  [
    ["go-focus-text","UTF-8 文字 A星B 有多少字节？",["3","5","7"],1,"两个英文字母各一字节，星占三字节。","按每一部分占用的字节相加。"],
    ["go-focus-reader-eof","缓冲区长 8，本次 Read 交回 3 和 io.EOF，应先处理多少字节？",["0","8","3"],2,"前 3 字节是这次拿到的内容，之后再结束读取。","找本次实际读入的数量。"]
  ],
  [
    ["go-focus-csv","CSV 行 \"a,b\",c,d 读出几列？",["4","3","2"],1,"引号内的逗号不会把首列分开。","只数引号外的分隔符。"],
    ["go-focus-json","普通整数 Price 的标签指定 cost，输入对象把 cost 写成字符串 \"3\"，会怎样？",["自动变成 3","自动删除字段","返回类型错误"],2,"带引号的是字符串，普通整数没有开启字符串数字转换。","看键对应的值属于哪种类型。"]
  ],
  [
    ["go-24","应允许 18 岁及以上，若误写成大于 18，哪组输入能暴露问题？",["18","17","19"],0,"唯有恰好相等时，两种判断不同。","检查临界点本身。"],
    ["go-32","只计正数，A 有 3 和 −1，B 有 4，按名称升序第一行是什么？",["A 2","B 4","A 3"],2,"负数不参与累计，再按名称排序。","先去掉不合格项。"]
  ],
  [
    ["go-focus-channel-protocol","容量 2 的通道已发送 5 和 0 后关闭，第二次接收得到？",["0 和 true","0 和 false","5 和 true"],0,"第二项是实际发送的 0，第三次才会读到结束。","关掉入口没有清掉等待中的数据。"],
    ["go-focus-goroutine-arguments","两个任务各发送一次才执行 Done，主流程先 Wait 再接收，通道至少要留几格才不会卡住？",["1","2","0"],1,"等待期间没人收，两份结果都需要暂存。","谁能在 Wait 返回前接收？"]
  ],
  [
    ["go-focus-lock","有两个任务共同更新一个数，哪种安排能避免同时读改写？",["共用一把锁包住整次更新","各用自己的锁","只在最后等待"],0,"同一把锁才能让两次更新轮流进入。","想想两个人能否同时拿到各自的锁。"],
    ["go-focus-select","有 default 的 select 只监听一个已关闭且已空的通道，走哪一支？",["default","接收分支","一直等"],1,"关闭后接收可马上完成，得到零值和 false。","判断能否立即接收。"]
  ],
  [
    ["go-35","每个任务在原位置记录正数，输入 −1、8、0、3，最终合格几项？",["3","4","2"],2,"只有 8 和 3 大于 0。","按下标分别检查。"],
    ["go-33","三个 worker 共用结果通道，何时能关闭它？",["第一个任务结束","确认所有发送者都已结束","任务刚分发完"],1,"即使入口已关闭，处理中的任务也可能还要发结果。","沿着最后一条结果看它何时发完。"]
  ],
  [
    ["go-focus-request","GET /notes?page=4 的路径是什么？",["/notes?page=4","page=4","/notes"],2,"问号后是查询条件，和路径分开读取。","找出问号的位置。"],
    ["go-30","要求一次只提交一份记录。两份合法对象用空格隔开，第一份有效，应怎样处理？",["拒绝这次输入","只保存第一份","合并两份"],0,"第二次解码又成功，说明后面还有值。","第二次 Decode 应当读到什么？"]
  ]
];
const setup = '本地用 Go 1.23.8，把当前版本单独保存为 main.go。在文件所在目录运行 go run main.go。网页上直接运行完整示例即可。';
// Introduce syntax used by the independent task before asking learners to write it.
const bridges = {
  'go-1':['把 import "fmt" 看成拿来一套叫 fmt 的工具。点号后面的 Println 是其中负责显示一行内容的工具。想多显示一行，就在 main 的花括号里另起一行再调用一次。'],
  'go-2':['price := 12 可以读作“给 12 这个整数起名叫 price”。变量名不加引号，打印 price 会看到 12，打印 "price" 才会看到名字本身。'],
  'go-focus-zero-and-conversion':['var count int 中，count 是名字，int 表示整数。float64 可以保存带小数的数，写 float64(count) 会给出转换后的值，不会改变 count 自己的类型。'],
  'go-focus-logic':['两个条件都要成立就写 &&，满足任意一个就行则写 ||。例如 n == 6 || n == 7 可以识别两个休息日。'],
  'go-4':['想只显示合计，就在循环外写 total := 0，每轮用 total += i 记下一笔。打印放在右花括号之后，才只执行一次。'],
  'go-6':['func amount(price, count int) int 中，括号里的两个名字共用后面的 int。右括号外的 int 说的是函数交回的结果。'],
  'go-focus-index':['[4]int 里的 4 规定数组有四格。花括号按顺序放入初值，方括号用来找位置。截取后得到的切片从下标 0 重新计数。'],
  'go-focus-array-slice':['要让草稿自己占一排格子，可以先写 draft := make([]int, len(original))，再写 copy(draft, original)。下一课会试试目标比原稿短时能复制几项。'],
  'go-focus-less':['如果要按文字占用的字节数排序，可以比较 len(a[i]) 和 len(a[j])。例如 Go 占两个字节，SQL 占三个字节。'],
  'go-17':['需要降序时，可以把排好的键反过来读。也可以用 sort.Slice，把比较规则换成 keys[i] > keys[j]。'],
  'go-12':['只判断是不是文字，用 text, ok := value.(string)。要区分几种类型，就用 switch value.(type) { case int: …; case string: …; default: … }。把省略号换成各自的处理语句。','fmt.Printf 中的 %q 会给字符串加引号，%t 显示真假。所以空文字也能看得见。'],
  'go-13':['errors.New("数量无效") 可以创建一个错误值。先用变量保存，出错时返回它，调用处再用同一个变量检查原因。'],
  'go-15':['这里把一条独立执行的流程叫 goroutine。先只看 main 这一路：发生 panic 后，不会回到出错的那行继续往下跑。'],
  'go-18':['要把例子改成查找函数，先想循环里会用到哪种运算。写 [T comparable] 就允许用 == 判断当前项与目标值是否相等。'],
  'go-19':['if err := scanner.Err(); err != nil 把两步放到同一行。分号前取得错误，分号后判断是否出错；这个 err 只在这条 if 语句里用。'],
  'go-20':['把读回的字节 data 转成 string(data)，再用 strings.Count 统计指定文字出现的次数。对每一行都有结尾换行的文件，数换行符就能得到行数。'],
  'go-21':['反过来时，用 Read 取出一行，检查 len(row) 后再按下标取列。把分钟转成整数并填入结构体，data, err := json.Marshal(item) 就能产生 JSON 字节。'],
  'go-23':['在线版用匿名结构体做一行案例：in 是输入，want 是预期。写成 []struct{ in int; want bool } 时，就能放入多组“整数输入、真假结果”的检查。'],
  'go-focus-channel-protocol':['读完整个通道可以写 for v := range ch { sum += v }。这里每轮只接一个值。若通道空了又没关闭，循环还会等新消息。'],
  'go-27':['把 ctx 交给函数时，参数类型写 context.Context。主动取消后，errors.Is(ctx.Err(), context.Canceled) 可以识别这个原因。'],
  'go-29':['写路径判断时读取 r.URL.Path。若资源不存在，调用 http.NotFound(w, r) 后返回；测试中看 rec.Code 是否为 404。'],
  'go-30':['回复 JSON 前，用 w.Header().Set("Content-Type", "application/json") 标明格式，再用 json.NewEncoder(w).Encode 写入正文。可以从 rec.Header().Get("Content-Type") 取回类型。']
};
function prepare(l,index,all) {
  const p=pages[l.id];
  const [before,after,changed]=p.edit;
  const rule=l.paragraphs.at(-1);
  const preview=text=>text.trimEnd().replaceAll('\n','；');
  const compare={label:'对照输出',observe:'只改这一处，控制台会怎样变化？',
    rows:[['原程序',preview(l.expectedOutput)],['改动后',preview(changed)]],note:'分号表示换行。完整程序见代码示例。'};
  const reading={layout:'pairs',topic:p.topic,opening:p.opening,lead:p.lead,rows:p.rows,compare,core:2,rules:[rule]};
  const concepts=[],knowledgePoints=[],paragraphs=[];
  function section(title,body,terms=[]) {
    const start=paragraphs.length;
    paragraphs.push(...body);
    for (const [term,detail] of terms) {
      knowledgePoints.push({term,detail,paragraph:paragraphs.length,anchor:title});
      paragraphs.push(term+'：'+detail);
    }
    concepts.push({title,start,end:paragraphs.length,definition:paragraphs[start]});
  }
  const head=p.heading, deep='换个条件再想想';
  const hasOpening = l.paragraphs[0]===p.opening;
  const [first,...more] = l.paragraphs.slice(hasOpening ? 1 : 0,-1);
  section(head,[first,...(bridges[l.id] || []),rule]);
  section('代码里的写法',[],l.terms);
  section(deep,more);
  const chapterChallenge=l.chapter!==all[index+1]?.chapter;
  const final=chapterChallenge ? reviews[l.chapter-1] : [];
  const theoryChecks=[...l.theoryChecks,...final.map(([,prompt,choices,key,why])=>['章末练习',prompt,choices,key,why])];
  const revisit=l.theoryChecks.map(([type])=>type==='入口和导入' ? deep : head);
  const chapterRevisit=final.map(([id])=>[id,pages[id].heading]);
  const choiceHints=theoryChecks.map(([, , choices],i)=>choices.map(()=>final[i-revisit.length]?.[5] || l.tip));
  const change=(before.includes('\n') || after.includes('\n') ? '↵ 表示换行。' : '')+`把「${before.trim().replaceAll('\n',' ↵ ')}」换成「${after.trim().replaceAll('\n',' ↵ ')}」，其余部分不动。`;
  const bookLab={title:p.topic,source:l.example,alternate:l.example.replace(before,()=>after),change,setup,
    task:'先预测哪一行输出会变，再单独运行改动版，核对变化的原因。',
    expected:`原程序：\n${l.expectedOutput.trimEnd()}\n改动后：\n${changed}`,check:p.rows[1][1]};
  const lab=localLab(l,bookLab);
  const {description,starter,answer,target}=l.practice;
  const rows=[['改动前',starter],['一种改法',answer],['预期结果',target]];
  const steps=[...new Set([...l.exampleAnnotations.map(([,note])=>note),p.rows[0][1]])];
  const exampleFocus=steps.includes(l.exampleNote) ? p.lead : l.exampleNote;
  return {...l,reading,objective:p.opening,concepts,paragraphs,knowledgePoints,conceptOverview:false,
    studyRoute:{requires:p.requires,revisit},theoryChecks,choiceHints,chapterChallenge,chapterRevisit,
    bookLab,lab,exampleFocus,walkthrough:steps,variationNotes:{description,steps,rows},
    ...(l.id==='go-36' ? {supportFiles:[['main_test.go',`package main

import (
    "net/http"
    "net/http/httptest"
    "strings"
    "testing"
)

func TestRecords(t *testing.T) {
    mux := http.NewServeMux()
    mux.Handle("/records", &Store{})
    cases := []struct{ method, path, body string; status int; want string }{
        {"GET", "/records", "", 200, \`{"total":0}\`},
        {"POST", "/records", \`{"minutes":25}\`, 201, ""},
        {"POST", "/records", \`{"minutes":-1}\`, 400, ""},
        {"POST", "/records", \`{"minutes":0}\`, 400, ""},
        {"PUT", "/records", "", 405, ""},
        {"GET", "/records", "", 200, \`{"total":25}\`},
    }
    for i, tc := range cases {
        rec := httptest.NewRecorder()
        mux.ServeHTTP(rec, httptest.NewRequest(tc.method, tc.path, strings.NewReader(tc.body)))
        if rec.Code != tc.status { t.Errorf("case %d: status %d, want %d", i+1, rec.Code, tc.status) }
        if tc.want != "" && strings.TrimSpace(rec.Body.String()) != tc.want { t.Errorf("case %d: body %s, want %s", i+1, rec.Body.String(), tc.want) }
    }
}
`]]} : {}),
    textbook:{title:'Go 官方文档 · '+l.title,url:p.url}};
}
export function goLessons(course) {
  if(course.id!=='go') throw Error('此讲义只适用于 Go 课程');
  return course.lessons.map(prepare);
}
function markdownText(line) {
  if(line.startsWith('````')||line.startsWith('[Go')) return line;
  if(line.startsWith('`')&&line.includes('`：')) {
    const end=line.indexOf('`：');
    return line.slice(0,end+1)+markdownText(line.slice(end+1));
  }
  return line.replace(/[\\`*_<\[\]]/g,'\\$&');
}
export function handout(course,l,lessons) {
  return lessonMarkdown(course,l,lessons,'go',markdownText);
}
export function modelHandout(course,lessons) {
  const index=['# Go · 示范讲义与章节索引','## 从第一句输出到学习记录服务',
    '第一次接触编程可以直接从第一章开始。每一课都能单独运行，不要把两份完整示例放进同一文件。',
    '1. 先读问题，挑一个值，看它从哪里来，在哪一步发生变化。',
    '2. 对照原程序和改动版。遇到多个任务时，分别标出谁写入、谁读取、谁负责等齐。',
    '3. 先修复给出的程序，再换一组数据独立写一次。章末题可以帮你找到需要回看的那一课。',setup];
  let chapter;
  for(const l of lessons){
    if(l.chapter!==chapter){ chapter=l.chapter;index.push(`## 第 ${chapter} 章 · ${l.chapterTitle}`); }
    index.push(`- ${l.title}：${markdownText(l.reading.opening)} [教材对读](${l.textbook.url})`);
  }
  return [...index,'---',...handout(course,lessons[0],lessons)].join('\n\n');
}
