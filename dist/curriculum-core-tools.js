// The exported data contains complete Main.java programs; this helper only removes repeated wrappers.
function program(imports, body, throwsClause = '') {
  return imports + '\npublic class Main {\n    public static void main(String[] args)' + throwsClause + ' {\n' +
    body.trim().split('\n').map(line => '        ' + line).join('\n') + '\n    }\n}';
}

const datesExample = program('import java.time.*;', `
LocalDate date = LocalDate.of(2026, 1, 31);
LocalDate tomorrow = date.plusDays(1);
Instant moment = Instant.parse("2026-01-01T00:00:00Z");
ZonedDateTime shanghai = moment.atZone(ZoneId.of("Asia/Shanghai"));
System.out.println(date);
System.out.println(tomorrow);
System.out.println(shanghai.toLocalDateTime());
System.out.println(shanghai.toInstant().equals(moment));`);
const datesPractice = program('import java.time.*;', `
Instant moment = Instant.parse("2026-01-01T00:00:00Z");
ZonedDateTime display = moment.atZone(ZoneId.of("Asia/Shanghai"));
System.out.println(display.toLocalTime());`);
const datesCheck = program('import java.time.*;', `
LocalDate returnDate = LocalDate.of(2026, 2, 28);
returnDate = returnDate.plusDays(1);
System.out.println(returnDate);`);
const datesWriting = program('import java.time.*;', `
LocalDate borrowed = LocalDate.of(2026, 10, 18);
LocalDate due = borrowed.plusDays(3);
Instant reminder = Instant.parse("2026-10-21T08:30:00Z");
ZonedDateTime display = reminder.atZone(ZoneId.of("Asia/Shanghai"));
System.out.println(due);
System.out.println(display.toLocalTime());`);

const formatImports = 'import java.time.*;\nimport java.time.format.*;';
const formatExample = program(formatImports, `
DateTimeFormatter format = DateTimeFormatter.ofPattern("uuuu/MM/dd")
    .withResolverStyle(ResolverStyle.STRICT);
LocalDate start = LocalDate.parse("2026/02/28", format);
LocalDate end = start.plusMonths(1);
System.out.println(end.format(format));
System.out.println(Period.between(start, end).getMonths());
Instant first = Instant.parse("2026-10-18T08:00:00Z");
Instant second = first.plusSeconds(90);
System.out.println(Duration.between(first, second).getSeconds());`);
const formatPractice = program(formatImports, `
DateTimeFormatter format = DateTimeFormatter.ofPattern("uuuu/MM/dd")
    .withResolverStyle(ResolverStyle.STRICT);
try {
    System.out.println(LocalDate.parse("2026/02/30", format));
} catch (DateTimeParseException error) {
    System.out.println("日期无效");
}`);
const formatCheck = program('import java.time.*;', `
Instant start = Instant.parse("2026-10-18T08:00:00Z");
Instant end = Instant.parse("2026-10-18T08:01:30Z");
long seconds = Duration.between(start, end).getSeconds();
System.out.println("经过秒数：" + seconds);`);
const formatWriting = program(formatImports, `
DateTimeFormatter format = DateTimeFormatter.ofPattern("uuuu/MM/dd")
    .withResolverStyle(ResolverStyle.STRICT);
LocalDate date = LocalDate.parse("2028/02/29", format);
System.out.println(date.plusDays(1).format(format));
Instant start = Instant.parse("2028-02-29T07:00:00Z");
Instant end = Instant.parse("2028-02-29T07:25:00Z");
System.out.println(Duration.between(start, end).toMinutes());`);

const regexExample = program('import java.util.regex.*;', String.raw`
Pattern id = Pattern.compile("[A-Z]{2}\\d{3}");
System.out.println(id.matcher("AB123").matches());
System.out.println(id.matcher("xAB123y").matches());
Matcher found = id.matcher("任务 AB123 和 CD456");
while (found.find()) {
    System.out.println(found.group());
}
System.out.println("a+b".matches(Pattern.quote("a+b")));`);
const regexPractice = program('import java.util.regex.*;', String.raw`
Pattern rule = Pattern.compile("[A-Z]\\d{2}");
String[] values = {"A12", "xA12y", "B07"};
for (String value : values) {
    System.out.println(rule.matcher(value).matches());
}`);
const regexCheck = program('import java.util.regex.*;', `
String literal = "a+b";
Pattern rule = Pattern.compile(Pattern.quote(literal));
System.out.println(rule.matcher("a+b").matches());
System.out.println(rule.matcher("aaab").matches());`);
const regexWriting = program('import java.util.regex.*;', String.raw`
Pattern ticket = Pattern.compile("T-\\d{3}");
Matcher found = ticket.matcher("待办 T-104，已办 T-207");
int count = 0;
while (found.find()) {
    System.out.println(found.group());
    count++;
}
System.out.println("找到：" + count);`);

const charsetImports = 'import java.nio.charset.StandardCharsets;';
const encodingExample = program(charsetImports, `
String text = "小禾Java";
byte[] data = text.getBytes(StandardCharsets.UTF_8);
String restored = new String(data, StandardCharsets.UTF_8);
System.out.println(text.length());
System.out.println(data.length);
System.out.println(restored);
System.out.println(text.equals(restored));`);
const encodingPractice = program(charsetImports, `
String text = "你好";
byte[] data = text.getBytes(StandardCharsets.UTF_8);
System.out.println(new String(data, StandardCharsets.UTF_8));
System.out.println(data.length);`);
const encodingCheck = program('import java.io.*;\n' + charsetImports, `
byte[] data = "小雨".getBytes(StandardCharsets.UTF_8);
try (Reader reader = new InputStreamReader(
        new ByteArrayInputStream(data), StandardCharsets.UTF_8)) {
    StringBuilder result = new StringBuilder();
    int value;
    while ((value = reader.read()) != -1) {
        result.append((char) value);
    }
    System.out.println(result);
}`, ' throws IOException');
const encodingWriting = program(charsetImports, `
String text = "春天Java";
byte[] data = text.getBytes(StandardCharsets.UTF_8);
String restored = new String(data, StandardCharsets.UTF_8);
System.out.println(text.length());
System.out.println(data.length);
System.out.println(restored);`);

const fileImports = 'import java.nio.file.*;\nimport java.io.*;\n' + charsetImports;
const bufferedExample = program(fileImports, `
Path file = Files.createTempFile("weiguang-", ".txt");
try {
    try (BufferedWriter writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {
        writer.write("Java");
        writer.newLine();
        writer.write("文件");
        writer.newLine();
    }
    try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
        String line;
        while ((line = reader.readLine()) != null) {
            System.out.println(line);
        }
    }
} finally {
    Files.deleteIfExists(file);
}`, ' throws IOException');
const bufferedPractice = program(fileImports, String.raw`
Path file = Files.createTempFile("weiguang-", ".txt");
try {
    Files.writeString(file, "苹果\n香蕉\n", StandardCharsets.UTF_8);
    try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
        String line;
        while ((line = reader.readLine()) != null) {
            System.out.println(line);
        }
    }
} finally {
    Files.deleteIfExists(file);
}`, ' throws IOException');
const bufferedCheck = program(fileImports, String.raw`
Path file = Files.createTempFile("weiguang-", ".txt");
try {
    Files.writeString(file, "小禾\n\n小雨\n", StandardCharsets.UTF_8);
    int count = 0;
    try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
        String line;
        while ((line = reader.readLine()) != null) {
            if (!line.isBlank()) count++;
        }
    }
    System.out.println("非空行：" + count);
} finally {
    Files.deleteIfExists(file);
}`, ' throws IOException');
const bufferedWriting = program(fileImports, `
Path file = Files.createTempFile("weiguang-", ".txt");
try {
    try (BufferedWriter writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {
        writer.write("铅笔");
        writer.newLine();
        writer.write("橡皮");
        writer.newLine();
        writer.write("尺子");
        writer.newLine();
    }
    int count = 0;
    try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
        while (reader.readLine() != null) {
            count++;
        }
    }
    System.out.println("物品数：" + count);
} finally {
    Files.deleteIfExists(file);
}`, ' throws IOException');

const nioImports = 'import java.nio.*;\n' + fileImports;
const nioExample = program(nioImports, `
Path root = Files.createTempDirectory("weiguang-");
Path folder = root.resolve("notes");
Path file = folder.resolve("note.txt");
Path copy = root.resolve("copy.txt");
try {
    Files.createDirectories(folder);
    Files.writeString(file, "Java", StandardCharsets.UTF_8);
    Files.copy(file, copy);
    ByteBuffer buffer = ByteBuffer.allocate(16);
    buffer.put(Files.readAllBytes(copy));
    buffer.flip();
    byte[] data = new byte[buffer.remaining()];
    buffer.get(data);
    System.out.println(new String(data, StandardCharsets.UTF_8));
    System.out.println(buffer.remaining());
} finally {
    Files.deleteIfExists(copy);
    Files.deleteIfExists(file);
    Files.deleteIfExists(folder);
    Files.deleteIfExists(root);
}`, ' throws IOException');
const nioPractice = program('import java.nio.*;\n' + charsetImports, `
ByteBuffer buffer = ByteBuffer.allocate(8);
buffer.put("IO".getBytes(StandardCharsets.UTF_8));
buffer.flip();
byte[] data = new byte[buffer.remaining()];
buffer.get(data);
System.out.println(new String(data, StandardCharsets.UTF_8));
System.out.println(buffer.remaining());`);
const nioCheck = program(fileImports, `
Path root = Files.createTempDirectory("weiguang-");
Path parent = root.resolve("a");
Path folder = parent.resolve("b");
Path file = folder.resolve("done.txt");
try {
    Files.createDirectories(folder);
    Files.writeString(file, "完成", StandardCharsets.UTF_8);
    System.out.println(Files.readString(file, StandardCharsets.UTF_8));
    System.out.println(Files.exists(file));
} finally {
    Files.deleteIfExists(file);
    Files.deleteIfExists(folder);
    Files.deleteIfExists(parent);
    Files.deleteIfExists(root);
}`, ' throws IOException');
const nioWriting = program(nioImports, `
Path root = Files.createTempDirectory("weiguang-");
Path folder = root.resolve("out");
Path file = folder.resolve("message.txt");
Path backup = root.resolve("backup.txt");
try {
    Files.createDirectories(folder);
    Files.writeString(file, "本次练习", StandardCharsets.UTF_8);
    Files.copy(file, backup);
    ByteBuffer buffer = ByteBuffer.allocate(32);
    buffer.put(Files.readAllBytes(backup));
    buffer.flip();
    byte[] data = new byte[buffer.remaining()];
    buffer.get(data);
    System.out.println(new String(data, StandardCharsets.UTF_8));
    System.out.println(buffer.remaining());
} finally {
    Files.deleteIfExists(backup);
    Files.deleteIfExists(file);
    Files.deleteIfExists(folder);
    Files.deleteIfExists(root);
}`, ' throws IOException');

const functionImports = 'import java.util.function.*;';
const lambdaExample = program(functionImports, `
Predicate<Integer> passed = score -> score >= 60;
Function<String, Integer> length = String::length;
Consumer<String> print = System.out::println;
Supplier<String> greeting = () -> "Java";
print.accept(greeting.get());
System.out.println(length.apply("Java"));
System.out.println(passed.test(75));`);
const lambdaPractice = program(functionImports, `
Function<Integer, Integer> half = price -> price / 2;
System.out.println(half.apply(80));`);
const lambdaCheck = program(functionImports, `
Function<String, String> clean = String::trim;
String result = clean.apply("  Java  ");
System.out.println(result);
System.out.println(result.length());`);
const lambdaWriting = program('import java.util.List;\n' + functionImports, `
Predicate<Integer> even = number -> number % 2 == 0;
Function<Integer, Integer> triple = number -> number * 3;
Consumer<Integer> print = System.out::println;
for (int number : List.of(1, 2, 3, 4)) {
    if (even.test(number)) {
        print.accept(triple.apply(number));
    }
}`);

const streamImports = 'import java.util.*;';
const streamExample = program(streamImports, `
List<String> names = List.of(" 小禾 ", "", " 小雨 ");
List<String> cleaned = names.stream()
    .map(String::trim)
    .filter(name -> !name.isEmpty())
    .toList();
System.out.println(cleaned);
long count = names.stream().filter(String::isEmpty).count();
System.out.println(count);`);
const streamPractice = program(streamImports, `
List<String> words = List.of("Java", " ", "", " IO ");
List<String> result = words.stream()
    .filter(word -> !word.isBlank())
    .map(String::trim)
    .toList();
System.out.println(result);`);
const streamCheck = program(streamImports, `
List<List<String>> groups = List.of(List.of("Java", "IO"), List.of("Web"));
var words = groups.stream().flatMap(List::stream).toList();
System.out.println(words);
long count = groups.stream().flatMap(List::stream).count();
System.out.println(count);`);
const streamWriting = program(streamImports, `
List<Integer> numbers = List.of(2, 5, 8, 11);
List<Integer> doubled = numbers.stream()
    .filter(number -> number >= 5)
    .map(number -> number * 2)
    .toList();
System.out.println(doubled);
long count = numbers.stream().filter(number -> number >= 5).count();
System.out.println(count);`);

const collectImports = 'import java.util.*;\nimport java.util.stream.Collectors;';
const collectExample = program(collectImports, `
List<String> words = List.of("Java", "JS", "Java", "Go");
Map<Integer, Long> counts = words.stream().collect(
    Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));
Optional<String> first = words.stream().filter(word -> word.startsWith("K")).findFirst();
System.out.println(counts);
System.out.println(first.orElseGet(() -> "未找到"));`);
const collectPractice = program(collectImports, `
List<String> names = List.of("小禾", "小雨", "王小明");
Map<Integer, Long> counts = names.stream().collect(
    Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));
System.out.println(counts);`);
const collectCheck = program(streamImports, `
List<Integer> scores = List.of(65, 72, 79);
Optional<Integer> first = scores.stream().filter(score -> score >= 80).findFirst();
String message = first.map(score -> "成绩：" + score)
    .orElseGet(() -> "暂无80分以上");
System.out.println(message);`);
const collectWriting = program(collectImports, `
List<String> books = List.of("Java", "Python", "JUnit");
Map<String, Long> counts = books.stream().collect(
    Collectors.groupingBy(book -> book.substring(0, 1), TreeMap::new, Collectors.counting()));
Optional<String> first = books.stream().filter(book -> book.startsWith("Go")).findFirst();
System.out.println(counts);
System.out.println(first.orElse("未收录"));`);

export default [
  {
    number: 19,
    title: '日期时间与正则表达式',
    stage: 3,
    summary: '先分清日期和时刻，再做严格日期校验与简单文本匹配。',
    sources: [
      { title: 'Oracle：日期与时间', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/package-summary.html' },
      { title: 'Oracle：日期格式与严格解析', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/format/DateTimeFormatter.html' },
      { title: 'Oracle：正则表达式', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/regex/Pattern.html' }
    ],
    lessons: [
      {
        title: '日期、时刻与时区',
        objective: '选择合适的日期类型，并把固定时刻换成指定地区的显示时间。',
        subtitle: '生日是一张日历上的日期，提醒消息还需要明确在哪个时刻发送。',
        paragraphs: [
          'LocalDate 只保存年月日；LocalDateTime 再加上时分秒，但它们都没有时区信息。',
          'Instant 表示时间线上确定的一刻。配上 ZoneId 地区规则，就能得到带时区的 ZonedDateTime。',
          '日期对象不能直接改值。plusDays 返回新日期，要用变量接收；跨地区显示时也要明确指定时区。'
        ],
        teachingExample: 'LocalDate tomorrow = date.plusDays(1);\nInstant moment = Instant.parse("2026-01-01T00:00:00Z");\nZonedDateTime shanghai = moment.atZone(ZoneId.of("Asia/Shanghai"));',
        tokens: [
          ['LocalDate.of(2026, 1, 31)', '创建2026年1月31日这个日期，不读取电脑当前日期。'],
          ['date.plusDays(1)', '交回下一天的新日期，原来的 date 仍保存1月31日。'],
          ['Instant.parse', '把带有明确时刻信息的文字转换成 Instant；末尾 Z 表示 UTC。'],
          ['ZoneId.of("Asia/Shanghai")', '明确选择上海地区的时区规则，不依赖运行电脑的设置。'],
          ['moment.atZone', '同一时刻换成指定地区的显示方式，时刻本身不变。'],
          ['toLocalDateTime()', '取出本地年月日和时分秒供查看，返回值本身不再带时区。']
        ],
        terms: [
          ['本地日期时间', '只描述日历和钟表内容，不自带地区。例如“2026年1月1日8点”还不能确定全球同一时刻。'],
          ['UTC 与时刻', 'UTC 是统一比较时间的基准。例如 00:00Z 与同一刻上海的08:00指向同一个 Instant。'],
          ['时区', '地区采用的一套时间规则，例如 Asia/Shanghai。部分地区会切换夏令时，不能总把时区当固定小时差。'],
          ['不可变', '创建后不会被方法改写。例如 date.plusDays(1) 交回新日期，旧 date 的值不会自动更新。']
        ],
        example: datesExample,
        expectedOutput: '2026-01-31\n2026-02-01\n2026-01-01T08:00\ntrue\n',
        exampleNote: '日期加一天跨到了二月；原日期仍是一月。固定时刻在上海显示为08:00，转回 Instant 仍相等。',
        quiz: { question: '保存一条跨地区都能统一比较的日志发生时刻，优先用什么？', choices: ['Instant', '只保存小时的 String', 'LocalDate'], answer: 0, explanation: 'Instant 直接定位时间线上的一点；日期或单独的小时都缺少必要信息。' },
        practice: {
          title: '把提醒时间显示为上海时间',
          description: '程序目前按UTC显示。只修改地区选择，让固定时刻在上海显示为08:00。',
          starter: datesPractice.replace('Asia/Shanghai', 'UTC'), answer: datesPractice, target: '08:00\n',
          requirements: [{ any: ['ZoneId'], message: '请明确选择时区。' }, { any: ['atZone'], message: '请按时区转换固定时刻的显示方式。' }],
          hints: ['检查 ZoneId.of 括号里的地区名字。', '这题要的是上海时间，不能用机器默认时区。', '上海的地区标识是 Asia/Shanghai，保留原来的 Instant。'],
          explanation: '只改变显示地区，同一 Instant 在上海显示为08:00。', stdin: ''
        },
        check: {
          title: '保存延期后的还书日',
          description: '还书日是 2026 年 2 月 28 日，需要顺延一天。代码调用了 plusDays，却没保存新日期。修正后打印延期后的日期。',
          starter: datesCheck.replace('returnDate = returnDate.plusDays(1);', 'returnDate.plusDays(1);'), answer: datesCheck, target: '2026-03-01\n',
          requirements: [{ any: ['LocalDate'], message: '请使用日期对象保存还书日。' }, { any: ['plusDays'], message: '请通过日期运算延后一天。' }],
          hints: ['plusDays 不会直接改写原对象。', '看调用产生的新日期交给了谁。', '把 plusDays(1) 的结果重新赋给 returnDate。'],
          explanation: '二月最后一天加一天会得到三月一日，接收新结果后变量才保存延期日期。', stdin: ''
        },
        lab: { title: '同一时刻的不同显示', steps: ['运行完整示例，核对原日期与新日期。', '把上海时区改成 Europe/London，记录一月的本地时间。', '把固定时刻改成2026-07-01T00:00:00Z，再观察伦敦显示并转回 Instant 比较。'], verify: '日期运算交回新对象；伦敦冬夏偏移不同，转回 Instant 仍是原时刻。' },
        takeaway: '日期管年月日，Instant 管确定时刻，时区决定地区显示。'
      },
      {
        title: '严格读入日期，再计算时间差',
        objective: '拒绝不存在的日期，并分别计算日历间隔和经过秒数。',
        subtitle: '让日期输入有明确格式，避免把二月三十日悄悄改成另一日。',
        paragraphs: [
          '格式化把日期变成文字，解析把文字变回日期。这里用 uuuu/MM/dd，字母大小写不能随便换。',
          'STRICT 会拒绝不存在的日历日期；捕获 DateTimeParseException 后，可以给出看得懂的输入错误提示。',
          'Period 表达年月日组成的日历间隔，Duration 表达两个时刻间经过的时间，使用前先确定想计算哪一种。'
        ],
        teachingExample: 'DateTimeFormatter format = DateTimeFormatter.ofPattern("uuuu/MM/dd")\n    .withResolverStyle(ResolverStyle.STRICT);\nLocalDate start = LocalDate.parse("2026/02/28", format);',
        tokens: [
          ['ofPattern("uuuu/MM/dd")', '约定四位年份、两位月份和两位日期，中间使用斜杠。'],
          ['ResolverStyle.STRICT', '严格检查日期是否存在，例如拒绝2026年2月30日。'],
          ['LocalDate.parse', '按指定格式把输入文字转换成真实的日期对象。'],
          ['end.format(format)', '把日期对象按同一套格式转回供人阅读的文字。'],
          ['Period.between', '计算开始日期到结束日期的日历间隔；getMonths 取其中的月份部分。'],
          ['Duration.between', '计算两个 Instant 间经过的时间；getSeconds 取总秒数。']
        ],
        terms: [
          ['格式化与解析', '两者方向相反。例如日期格式化后得到2026/02/28，解析再把这串文字变回日期。'],
          ['模式字母', '用于描述格式的符号。例如 MM 表示月份、dd 表示日期；普通日历年份在本课写成 uuuu。'],
          ['严格校验', '不仅检查长得像不像，还检查真实日期是否存在。例如2028/02/29合法，2026/02/29不合法。'],
          ['日历间隔与经过时间', 'Period 可以表达一个月；Duration 可以表达90秒。一个日历月没有固定的秒数。']
        ],
        example: formatExample, expectedOutput: '2026/03/28\n1\n90\n',
        exampleNote: '二月二十八日加一个月得到三月二十八日；日历间隔的月份部分为1，两个固定时刻相隔90秒。',
        quiz: { question: '检查2026/02/30是否为真实日期，哪项能完成？', choices: ['检查字符串有10个字符', '按指定格式严格解析为 LocalDate', '只看开头是不是2026'], answer: 1, explanation: '严格解析会检查年月日组合，长度检查不能发现二月没有三十日。' },
        practice: {
          title: '拒绝不存在的日期', description: '程序使用SMART模式，会把二月三十日调整为月末。改为严格解析，走到已有的错误提示。',
          starter: formatPractice.replace('ResolverStyle.STRICT', 'ResolverStyle.SMART'), answer: formatPractice, target: '日期无效\n',
          requirements: [{ any: ['STRICT'], message: '请启用严格日期解析。' }, { any: ['DateTimeParseException'], message: '请保留日期解析失败的提示分支。' }],
          hints: ['错误提示已经写好，不需要直接打印它来替代解析。', '检查 withResolverStyle 的参数。', '使用 ResolverStyle.STRICT，parse 才会拒绝这个不存在的日期。'],
          explanation: '严格模式拒绝非法日期并进入 catch；输入不会被悄悄改成二月二十八日。', stdin: ''
        },
        check: {
          title: '报告经过的总秒数', description: '从 08:00:00 到 08:01:30，经过了 90 秒。现在代码取到的是分钟数，请改为取总秒数。',
          starter: formatCheck.replace('.getSeconds()', '.toMinutes()'), answer: formatCheck, target: '经过秒数：90\n',
          requirements: [{ any: ['Duration'], message: '请使用 Duration 计算两个时刻的间隔。' }, { any: ['getSeconds'], message: '本题需要总秒数。' }],
          hints: ['开始和结束的 Instant 已经正确。', 'toMinutes 得到的是完整分钟数。', '这里用 getSeconds 取得总秒数，再连接提示文字。'],
          explanation: 'Duration 保存经过时间；同一间隔换用不同单位取值，90秒与1个完整分钟含义不同。', stdin: ''
        },
        lab: { title: '试试闰年日期', steps: ['保留严格解析器，分两次把 start 的输入改为 2026/02/29、2028/02/29。失败时先看报错行，再换成合法日期。', '保留输入用的斜杠格式。另加 System.out.println(start.format(DateTimeFormatter.ofPattern("uuuu-MM-dd")));，比较输出分隔符。', '把示例的90秒改为150秒，同时打印 getSeconds 和 toMinutes 的结果。'], verify: '2026 年的输入抛 DateTimeParseException，闰年可打印 2028-02-29；150 秒是两个完整分钟，另余 30 秒。' },
        takeaway: '日期先严格解析；日历间隔用 Period，经过时间用 Duration。'
      },
      {
        title: '用正则检查和寻找编号',
        objective: '区分完整验证和局部提取，并正确处理反斜杠与普通文字。',
        subtitle: '同一条编号规则，可以检查整个输入，也可以在一段文字里逐个寻找。',
        paragraphs: [
          '正则表达式用少量符号描述字符规则。[A-Z]{2} 表示两个大写字母，后面再接三个数字就能描述编号。',
          'matches 检查整个输入，find 从文字里逐段寻找。Pattern 保存规则，Matcher 保存这一次查找的位置。',
          'Java字符串和正则各处理一次反斜杠，所以源码里用两个反斜杠表示正则的一个。匹配普通文字可用 Pattern.quote。'
        ],
        teachingExample: String.raw`Pattern id = Pattern.compile("[A-Z]{2}\\d{3}");
System.out.println(id.matcher("AB123").matches());
System.out.println(id.matcher("xAB123y").matches());`,
        tokens: [
          ['[A-Z]{2}', '选择A到Z中的字符，连续出现两次，例如 AB。'],
          [String.raw`\\d{3}`, '源码中的两个反斜杠让正则收到一个反斜杠；这里表示连续三个数字。'],
          ['id.matcher(text)', '为一段待检查的文字创建匹配器，规则仍是同一个 id。'],
          ['matches()', '只有整个输入都符合规则才返回 true，不接受多余前后内容。'],
          ['find() 与 group()', 'find 找下一段匹配，成功后 group 取出刚找到的文字。'],
          ['Pattern.quote', '让加号等特殊符号按普通文字匹配，例如原样匹配 a+b。']
        ],
        terms: [
          ['正则表达式', '一套描述文字排列的规则。例如[A-Z]{2}能接受AB，也能接受CD，但不接受A1。'],
          ['转义', '让有特殊意义的符号按指定方式表示。例如Java源码里的两个反斜杠表示字符串里的一个反斜杠。'],
          ['完整匹配与局部查找', 'matches要求整串符合；find只寻找一段。例如xAB123y不能整体通过，但能从中找到AB123。'],
          ['字面文本', '只按文字本身比较，不让符号发挥规则作用。例如quote处理后的a+b只匹配带加号的a+b。'],
          ['捕获组', '用圆括号保存匹配的一部分。例如([A-Z]{2})([0-9]{3})中，group(1)取字母，group(2)取数字。']
        ],
        example: regexExample, expectedOutput: 'true\nfalse\nAB123\nCD456\ntrue\n',
        exampleNote: 'matches 拒绝带多余文字的输入，find 按出现顺序找到两个编号；quote 让加号失去正则含义。',
        quiz: { question: '从一段记录里依次提取编号，应该用什么？', choices: ['只比较字符串长度', '只调用 matches()', '用 while 循环调用 find()'], answer: 2, explanation: 'find 每次寻找下一段匹配，成功后可用 group 读取这一段。' },
        practice: {
          title: '不让多余文字混进编号', description: '每行都应验证整个编号。把局部查找改成完整检查，拒绝xA12y。',
          starter: regexPractice.replace('.matches()', '.find()'), answer: regexPractice, target: 'true\nfalse\ntrue\n',
          requirements: [{ any: ['Pattern'], message: '请保留正则规则。' }, { any: ['matches'], message: '请完整验证每个输入。' }],
          hints: ['规则本身已经能描述一个大写字母加两个数字。', 'find 只要求文字里存在一段符合规则的内容。', '把匹配器最后的 find() 改成 matches()。'],
          explanation: '完整检查会拒绝多余的前后字符，合法的A12和B07仍能通过。', stdin: ''
        },
        check: {
          title: '让加号只匹配加号', description: '输入要与文字 a+b 完全一致，aaab 不算。当前程序把输入规则中的加号当成了正则运算符。请把这段文字当作字面内容匹配。',
          starter: regexCheck.replace('Pattern.quote(literal)', 'literal'), answer: regexCheck, target: 'true\nfalse\n',
          requirements: [{ any: ['quote'], message: '请用 Pattern.quote 保护普通文字。' }, { any: ['matches'], message: '请完整检查两段文字。' }],
          hints: ['正则里的加号有“前面内容重复”的特殊含义。', '需求是原样比较文字，不需要给加号发挥规则作用。', '在 compile 前用 Pattern.quote(literal) 处理原文字。'],
          explanation: 'quote 使加号按普通字符匹配，a+b通过，aaab不通过。', stdin: ''
        },
        lab: { title: '分开读出字母与数字', steps: ['运行示例，比较整体验证和逐段查找的输出。', '把正则拆成两个捕获组。Java 源码里的字符串写成 "([A-Z]{2})([0-9]{3})"，第 0 组仍是整个匹配。', '每次find成功后打印group(1)和group(2)，再放入一个少一位数字的编号。'], verify: '分组分别得到字母和数字，位数不足的编号不会被这条规则接受。' },
        takeaway: '验证整串用 matches，提取片段用 find，普通文字先 quote。'
      }
    ]
  },
  {
    number: 20,
    title: '文件与输入输出',
    stage: 3,
    summary: '把中文正确变成字节，安全读写临时文件，再认识路径和缓冲区。',
    sources: [
      { title: 'Oracle：UTF-8等标准编码', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/charset/StandardCharsets.html' },
      { title: 'Oracle：文件输入输出基础', url: 'https://docs.oracle.com/javase/tutorial/essential/io/file.html' },
      { title: 'Oracle：Files', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html' },
      { title: 'Oracle：Buffer状态', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/Buffer.html' }
    ],
    lessons: [
      {
        title: '字节与字符用编码连接',
        objective: '按UTF-8往返转换中文，分清文字长度和字节数量。',
        subtitle: '中文变成字节再还原时，读写两端必须使用相同的编码。',
        paragraphs: [
          '文件保存的是字节，读成什么文字由编码决定。文本统一使用UTF-8；图片等二进制文件应原样处理字节。',
          'getBytes 把文字编码成 byte[]，new String 再按指定编码解码。一个汉字通常需要多个UTF-8字节。',
          'InputStream 和 OutputStream 处理字节，Reader 和 Writer 处理字符；InputStreamReader 可以把字节解码为字符。'
        ],
        teachingExample: 'String text = "小禾Java";\nbyte[] data = text.getBytes(StandardCharsets.UTF_8);\nString restored = new String(data, StandardCharsets.UTF_8);',
        tokens: [
          ['byte[] data', '字节数组，用来保存文字编码后的数据，也能保存图片等二进制内容。'],
          ['text.getBytes', '把字符串按指定编码转换成字节数组。'],
          ['StandardCharsets.UTF_8', '明确选择UTF-8编码，读写两端应保持一致。'],
          ['new String(data, ...)', '按指定编码解释字节，重新得到字符串。'],
          ['text.length() 与 data.length', '前者数UTF-16单元，后者数字节；本例分别得到6和10。']
        ],
        terms: [
          ['字节与字符', '字节是保存数据的小单位，字符是读懂后的文字。例如“禾”是一个汉字，UTF-8下需要三个字节。'],
          ['编码与解码', '编码把文字转成字节，解码反过来还原。例如UTF-8编码后也应按UTF-8读取。'],
          ['输入流与输出流', '从程序视角看，输入是读进来，输出是写出去。例如InputStream读字节，OutputStream写字节。'],
          ['字符流', 'Reader和Writer按字符处理文本。例如InputStreamReader在读取时按UTF-8把字节还原成文字。'],
          ['UTF-16长度', 'String.length统计的单位。例如本例两个汉字加四个英文字母为6；表情等字符有时占两个单位。']
        ],
        example: encodingExample, expectedOutput: '6\n10\n小禾Java\ntrue\n',
        exampleNote: '两个汉字各占三个UTF-8字节，四个英文字母各占一个。本课在内存中练编码；后续在线文件也只临时创建，不长期保存。',
        quiz: { question: '复制一张PNG图片时，应怎样处理内容？', choices: ['先按UTF-8变成文字', '把二进制字节原样复制', '每行都加一个换行符'], answer: 1, explanation: '图片是二进制数据，随意按文字解码和重新编码会破坏原字节。' },
        practice: {
          title: '把你好正确还原', description: '原文已经按UTF-8编码，但读取用了另一种编码。修改解码处，让输出恢复中文。',
          starter: encodingPractice.replace('new String(data, StandardCharsets.UTF_8)', 'new String(data, StandardCharsets.ISO_8859_1)'), answer: encodingPractice, target: '你好\n6\n',
          requirements: [{ any: ['getBytes'], message: '请保留文字到字节的转换。' }, { any: ['UTF_8'], message: '请让读写两端使用UTF-8。' }],
          hints: ['先看 getBytes 采用了哪一种编码。', 'new String 的第二个参数决定怎样解释字节。', '将解码处的编码也设成 StandardCharsets.UTF_8。'],
          explanation: '同一组字节按不同编码解释会得到不同文字，统一UTF-8后才能正确还原你好。', stdin: ''
        },
        check: {
          title: '按写入时的编码读取中文', description: '字节流里保存的是“小雨”，读出来却不是这两个字。只改 InputStreamReader 的编码参数，让它与写入时一致。',
          starter: encodingCheck.replace('new ByteArrayInputStream(data), StandardCharsets.UTF_8', 'new ByteArrayInputStream(data), StandardCharsets.ISO_8859_1'), answer: encodingCheck, target: '小雨\n',
          requirements: [{ any: ['InputStreamReader'], message: '请保留字节到字符的解码桥梁。' }, { any: ['read'], message: '请从Reader读取字符。' }],
          hints: ['ByteArrayInputStream 把现成的字节数组当作输入来源。', 'Reader.read() 在结束时返回-1，所以循环已经能够读完整段文字。', '在 InputStreamReader 构造方法里也指定 StandardCharsets.UTF_8。'],
          explanation: 'InputStreamReader 按UTF-8解码，循环把读取的字符追加到StringBuilder中。带资源的try会自动关闭读取器。', stdin: ''
        },
        lab: { title: '测量不同文字', steps: ['把示例文本依次改成 Java、春天、😀。记录 String.length() 和 UTF-8 字节数组的长度。', '保留 UTF-8 编码。只把 new String 的第二个参数改为 StandardCharsets.ISO_8859_1，用“春天”和“Java”分别对照，再恢复 UTF-8。', '在“自己改”修好的 Reader 程序里，把“小雨”换成“秋天”，检查是否能完整读回。'], verify: '三组长度分别为 4/4、2/6、2/4。按 ISO-8859-1 解码 UTF-8 字节，“春天”不再相等，“Java”仍相等。只测英文字母会漏掉这种错误。' },
        takeaway: '字节保存内容，编码决定文字含义，读写两端保持一致。'
      },
      {
        title: '按行读写，并自动关闭',
        objective: '用缓冲读写器处理临时文本，并在正常或异常结束时释放资源。',
        subtitle: '先写一个小文件，再逐行读出；每次运行都准备自己的测试数据。',
        paragraphs: [
          'BufferedReader 和 BufferedWriter 会先处理一小块数据，减少反复访问底层文件；readLine 一次读一行，不带行尾换行。',
          '带资源声明的 try 会自动关闭读写器。写完并关闭后再读取，可以确保缓冲中的文字已经交给文件。',
          '小文件可以整体读取，大文件宜逐行处理。本课只在在线环境创建临时文件，finally 中删除，运行后不长期保存。'
        ],
        teachingExample: 'try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {\n    String line;\n    while ((line = reader.readLine()) != null) {\n        System.out.println(line);\n    }\n}',
        tokens: [
          ['Files.createTempFile', '在当前运行环境创建一个临时文件，不访问你电脑上的私人文件。'],
          ['try (BufferedWriter writer = ...)', '读写器放在圆括号中，离开这个try时自动关闭，发生异常也会关闭。'],
          ['writer.newLine()', '写入当前环境使用的行结束符，把内容分成多行。'],
          ['reader.readLine()', '读取下一行；返回null代表文件已经读完，空字符串则是一条空行。'],
          ['finally', '无论正常结束还是异常退出，都会进入这个清理代码块。'],
          ['Files.deleteIfExists(file)', '文件存在时删除它，不让本次练习的临时文件遗留。']
        ],
        terms: [
          ['缓冲', '先在内存中存取一块数据，再与文件交换。例如BufferedReader不必每读一个字符就单独访问文件。'],
          ['资源与关闭', '文件读写器占用运行环境提供的资源。例如关闭Writer会提交缓冲内容并释放它占用的文件资源。'],
          ['try-with-resources', '带资源声明的try语法。例如try(Reader reader = ...)在代码块结束时自动调用close。'],
          ['临时文件', '为本次运行准备的文件。例如示例自己创建、自己删除；下次运行不能依赖上次内容仍在。']
        ],
        example: bufferedExample, expectedOutput: 'Java\n文件\n',
        exampleNote: 'Writer先写两行并关闭，Reader再逐行读取并关闭，最后finally删除临时文件。在线文件不长期保存。',
        quiz: { question: 'readLine()返回空字符串和返回null，分别表示什么？', choices: ['都表示文件读完了', '前者是一条空行，后者是文件结束', '前者是读取失败，后者是空行'], answer: 1, explanation: '空行仍然是一行数据；只有null表示没有下一行。' },
        practice: {
          title: '读完水果清单', description: '文件里有苹果和香蕉两行，程序只读了第一行。把单次判断改为循环读取，保留自动关闭和删除。',
          starter: bufferedPractice.replace('while ((line = reader.readLine()) != null)', 'if ((line = reader.readLine()) != null)'), answer: bufferedPractice, target: '苹果\n香蕉\n',
          requirements: [{ any: ['while'], message: '请循环读取，直到没有下一行。' }, { any: ['readLine'], message: '请按行读取清单。' }, { any: ['deleteIfExists'], message: '请保留临时文件清理。' }],
          hints: ['if 只检查一次，所以只能打印第一行。', '每次判断都调用 readLine，读取结束后停止。', '把现有if改成while，条件仍是读取结果不等于null。'],
          explanation: '循环每次读下一行，直到返回null，try随后自动关闭读取器。', stdin: ''
        },
        check: {
          title: '只数有内容的报名行', description: '三行报名数据中间有一条空行。修改计数逻辑，只统计非空白行，保留逐行读取和清理。',
          starter: bufferedCheck.replace('if (!line.isBlank()) count++;', 'count++;'), answer: bufferedCheck, target: '非空行：2\n',
          requirements: [{ any: ['readLine'], message: '请继续逐行读取文件。' }, { any: ['isBlank'], message: '请判断一行是否只有空白。' }, { any: ['deleteIfExists'], message: '请保留临时文件清理。' }],
          hints: ['空行会读成空字符串，并不是null。', '只有不是空白行时才累加count。', '在count++前加条件：!line.isBlank()。'],
          explanation: 'readLine保留了空行这个数据位置，isBlank再决定这行是否要计入报名人数。', stdin: ''
        },
        lab: { title: '增加一行，再核对数量', steps: ['运行示例，确认输出与文件中写入的两行相同。', '在Writer代码块内再写一行“练习完成”，并调用newLine。', '在 Reader 的 try 块中、while 之前声明 int count = 0;，每读一行就 count++。退出循环、仍在这个 try 块内时打印 count。再将中间一行改为空串，保留换行和 finally 删除。'], verify: '两次都计 3 行，空行是非 null 的空串。在 try 的右大括号外读局部变量 count 会超出作用域。读写器自动关闭，finally 删除临时文件。' },
        takeaway: '缓冲负责高效读写，带资源的try负责关闭，finally负责清理临时文件。'
      },
      {
        title: '路径、文件工具与缓冲区',
        objective: '在临时目录下创建和复制文件，理解ByteBuffer的写入与读取状态。',
        subtitle: 'Path描述位置，Files执行操作；ByteBuffer另外记录读到哪里、写到哪里。',
        paragraphs: [
          'Path 只表示位置，resolve 拼接子路径；真正创建目录、复制和读取内容，由 Files 方法完成。',
          'ByteBuffer 是存放字节的缓冲区。put 写入后用 flip 切到读取状态，再按 remaining 指定的实际范围取数据。',
          'position 是当前位置，limit 是本轮操作边界。flip 调整这两个值，不会把内容倒序，也不等于清空数据。',
          '本课文件在在线临时目录中创建并逐个清理，不长期保存。大文件不能不加限制地全部读进内存。'
        ],
        teachingExample: 'buffer.put(Files.readAllBytes(copy));\nbuffer.flip();\nbyte[] data = new byte[buffer.remaining()];\nbuffer.get(data);',
        tokens: [
          ['root.resolve("notes")', '得到root下notes的路径对象，此时还没有创建目录。'],
          ['Files.createDirectories', '真正创建目录；多级父目录缺失时也会补齐。'],
          ['Files.copy(file, copy)', '将来源文件复制到新的目标位置，本例目标开始时不存在。'],
          ['ByteBuffer.allocate(16)', '创建能容纳16个字节的内存缓冲区。'],
          ['buffer.flip()', '将limit设为已写入的位置，再将position归零，准备读已写内容。'],
          ['buffer.remaining()', '当前position到limit之间还有多少个可读字节。']
        ],
        terms: [
          ['路径', '描述文件或目录的位置，不等于文件本身。例如root.resolve("note.txt")只产生一个Path。'],
          ['NIO', 'Java的一组文件和数据操作工具。例如Path描述路径，Files操作文件，Buffer保存待传输的数据。'],
          ['position与limit', '分别记录当前位置和当前边界。例如写入4字节后flip，position回到0、limit变成4。'],
          ['通道Channel', '可以在文件和Buffer之间传输字节的对象，例如FileChannel。使用NIO并不代表读写自动变成非阻塞。']
        ],
        example: nioExample, expectedOutput: 'Java\n0\n',
        exampleNote: '先在临时目录创建并复制文件，再把4字节写入缓冲区。flip后只读这4字节，读完剩余0；finally按从文件到目录的顺序清理。',
        quiz: { question: 'ByteBuffer写入数据后，flip()做了什么？', choices: ['把所有字节倒过来', '删除全部字节', '设置待读范围并回到开头'], answer: 2, explanation: 'flip设置limit和position，让下一步只读取刚写入的有效部分。' },
        practice: {
          title: '只读取已经写入的字节', description: '程序写了两个字节却使用clear，把整个容量都当成了有效范围。改成正确的读状态切换。',
          starter: nioPractice.replace('buffer.flip();', 'buffer.clear();'), answer: nioPractice, target: 'IO\n0\n',
          requirements: [{ any: ['ByteBuffer'], message: '请保留字节缓冲区。' }, { any: ['flip'], message: '写入后请切换为读取已写范围。' }, { any: ['remaining'], message: '请按有效范围创建接收数组。' }],
          hints: ['容量是8，但实际只写入了2个字节。', 'clear准备重新写入，不能用来标记刚写好的待读范围。', 'put之后调用flip，再用remaining确定可读大小。'],
          explanation: 'flip把待读边界缩到2字节，读取后position等于limit，remaining为0。', stdin: ''
        },
        check: {
          title: '一次创建缺失的两级目录', description: '临时目录下的 a 和 b 都不存在。单次只建一级目录会失败，请改用能一并创建缺失父目录的方法，生成 a/b。',
          starter: nioCheck.replace('Files.createDirectories(folder);', 'Files.createDirectory(folder);'), answer: nioCheck, target: '完成\ntrue\n',
          requirements: [{ any: ['createDirectories'], message: '请创建缺失的父目录和子目录。' }, { any: ['resolve'], message: '请用Path拼接临时目录下的路径。' }, { any: ['deleteIfExists'], message: '请保留从文件到目录的清理。' }],
          hints: ['folder指向root下a目录里的b，a现在也不存在。', 'createDirectory只创建最后一级，不会补齐父目录。', '使用Files.createDirectories(folder)，保留后面的写入和清理。'],
          explanation: 'createDirectories补齐a和b，再写入文件；最后从文件开始逐层删除，避免删除非空目录。', stdin: ''
        },
        lab: { title: '看看缓冲区如何移动', steps: ['在示例的put、flip和get之后，分别打印position、limit和capacity。', '将缓冲区容量改成4，确认仍能容纳Java；再改成3观察容量不足的异常。', '恢复正确容量，把写入文字换成中文并扩大缓冲区，确认编码和清理仍正确。'], verify: '能解释写入和读取时位置边界的变化；中文按UTF-8完整还原，临时目录运行后清理。' },
        takeaway: 'Path描述位置，Files完成文件操作，flip让缓冲区准备读取已写内容。'
      }
    ]
  },
  {
    number: 21,
    title: 'Lambda与Stream',
    stage: 3,
    summary: '把判断规则写成参数，再用流水线完成筛选、转换和有序汇总。',
    sources: [
      { title: 'Oracle：常用函数接口', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/function/package-summary.html' },
      { title: 'Oracle：Stream流水线', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html' },
      { title: 'Oracle：Collectors分组汇总', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html' },
      { title: 'Oracle：Optional', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html' }
    ],
    lessons: [
      {
        title: '把一条规则交给函数接口',
        objective: '用Lambda表达判断或转换，并用方法引用复用已有方法。',
        subtitle: '方法不只接收数据，也能接收“接下来怎样处理”的规则。',
        paragraphs: [
          '函数接口只有一个抽象方法。Lambda 用“参数 -> 要做的事”给出实现，例如 score -> score >= 60。',
          'Predicate 做真假判断，Function 把输入转换成输出；Consumer 只使用数据，Supplier 不接收输入而提供结果。',
          '已有方法刚好符合接口时，可以写方法引用，例如 String::length。Lambda使用的外部局部变量不能再被重新赋值。'
        ],
        teachingExample: 'Predicate<Integer> passed = score -> score >= 60;\nFunction<String, Integer> length = String::length;\nConsumer<String> print = System.out::println;\nSupplier<String> greeting = () -> "Java";',
        tokens: [
          ['score -> score >= 60', '输入一个分数，返回它是否达到60；score的类型由接口确定。'],
          ['Predicate<Integer> 与 test', '规则接收Integer，test调用后得到boolean判断结果。'],
          ['Function<String, Integer> 与 apply', '规则接收String，apply调用后交回Integer结果。'],
          ['Consumer<String> 与 accept', '接收文字并执行操作，例如打印，不交回计算结果。'],
          ['Supplier<String> 与 get', '不接收输入，调用get时提供一份结果。'],
          ['String::length', '复用String已有的length方法，相当于text -> text.length()。']
        ],
        terms: [
          ['函数接口', '用于表示一种操作的接口，只有一个抽象方法。例如Predicate规定输入数据后交回真假。'],
          ['Lambda表达式', '给函数接口提供操作的一种简写。例如n -> n * 2表示输入一个数并交回两倍。'],
          ['方法引用', '用双冒号引用现成的方法。例如String::length复用取字符串长度的操作，不必重新写方法体。'],
          ['事实上不变的局部变量', '变量虽没写final，但赋值后就不再换值。例如门槛limit设为60后，Lambda能读取它，后面不能再重设limit。']
        ],
        example: lambdaExample, expectedOutput: 'Java\n4\ntrue\n',
        exampleNote: 'Supplier提供Java，Consumer打印它，Function算出长度4，Predicate判断75分已达标。',
        quiz: { question: '输入一段String，交回Integer长度，最适合哪个接口？', choices: ['Consumer<Integer>', 'Function<String, Integer>', 'Supplier<String>'], answer: 1, explanation: 'Function表达输入到输出的转换；两个泛型参数分别表示输入类型和输出类型。' },
        practice: {
          title: '修改折半规则', description: '商品原价80，规则应交回一半价格40。修改Lambda内部的运算，继续通过apply调用规则。',
          starter: lambdaPractice.replace('price / 2', 'price / 3'), answer: lambdaPractice, target: '40\n',
          requirements: [{ any: ['Function'], message: '请用Function保存价格转换规则。' }, { any: ['apply'], message: '请调用规则计算结果。' }],
          hints: ['Function变量已经负责整数到整数的转换。', '箭头右边是输入价格怎样变成新价格的规则。', '将price除以2，apply(80)便会交回40。'],
          explanation: 'Lambda交回计算结果，apply传入80并执行这条折半规则。', stdin: ''
        },
        check: {
          title: '用方法引用去掉首尾空格', description: 'clean 现在原样返回输入。把它改成 String::trim，观察去掉首尾空格后的文字和长度。',
          starter: lambdaCheck.replace('String::trim', 'text -> text'), answer: lambdaCheck, target: 'Java\n4\n',
          requirements: [{ any: ['Function'], message: '请保留文字到文字的转换规则。' }, { any: ['trim'], message: '请复用trim去掉首尾空格。' }],
          hints: ['需要的是已有的String实例方法，不必新建类。', '方法引用使用双冒号连接类名和方法名。', '把text -> text换为String::trim，再由apply传入文字。'],
          explanation: 'String::trim与text -> text.trim()效果一致，输入文字交给trim，结果不再包含首尾空格。', stdin: ''
        },
        lab: { title: '一条遍历，换两种判断', steps: ['在文件开头补 import java.util.List;，保留 java.util.function 的导入。在类内、main 外写一个方法，接收 List<Integer> 和 Predicate<Integer>，遍历并打印符合条件的数。', '用 List.of(2, 11, 12)，先传入偶数判断，再传入大于 10 的判断，不复制遍历代码。', '把打印操作写成Consumer<Integer>，用System.out::println提供实现。'], verify: '第一次依次打印 2、12，第二次打印 11、12。判断用 test，打印用 accept。' },
        takeaway: '接口规定操作的输入输出，Lambda或方法引用给出具体规则。'
      },
      {
        title: '用流水线筛选和转换',
        objective: '组合Stream中间操作与终止操作，避免重复使用同一个流。',
        subtitle: '先写处理规则，再用toList或count让这条流水线真正得到结果。',
        paragraphs: [
          '集合负责保存元素，Stream 描述怎样处理元素。filter 保留符合条件的元素，map 把每个元素变成新值。',
          '中间操作通常只记录规则，遇到 toList、count 等终止操作才开始处理，这称为惰性执行。一个流只能使用一次。',
          'flatMap 将每个元素产生的多个结果展开，例如把几组名单摊成一份。toList 收集结果，返回的列表不能增删。',
          '需要另一种统计时，从原集合重新创建流。不要在处理规则里改动来源集合，先用顺序流把逻辑写清楚。'
        ],
        teachingExample: 'List<String> cleaned = names.stream()\n    .map(String::trim)\n    .filter(name -> !name.isEmpty())\n    .toList();',
        tokens: [
          ['names.stream()', '从名单创建新的顺序流，不会搬走或清空原集合。'],
          ['map(String::trim)', '逐个转换元素，本例去掉每个名字两端的空格。'],
          ['filter(name -> !name.isEmpty())', '只保留不是空字符串的名字。'],
          ['toList()', '终止操作，把流水线结果按原有顺序收成一个不可修改的列表。'],
          ['count()', '终止操作，统计经过前面处理后剩下的元素数量，交回long。'],
          ['flatMap(List::stream)', '把每个内层列表都变成流，再将里面的元素展开成一条流。']
        ],
        terms: [
          ['流与流水线', '流是一串处理过程。例如从名单出发，先去空格，再去空名字，最后得到结果列表。'],
          ['中间操作与终止操作', '中间操作继续描述规则，终止操作产生结果。例如filter是中间操作，count是终止操作。'],
          ['惰性执行', '先记录怎样做，等需要结果时再处理。例如只写filter通常不会马上遍历集合。'],
          ['展开flatMap', '把多份内部内容合成一层。例如[[Java, IO], [Web]]展开后是[Java, IO, Web]。'],
          ['var（局部变量类型推断）', 'var 让编译器根据等号右边确定局部变量的类型。例如 var n = 3 得到 int；确定类型后仍不能随意改变。']
        ],
        example: streamExample, expectedOutput: '[小禾, 小雨]\n1\n',
        exampleNote: '第一条流水线去空格并去空名字；第二条从原名单重新建流，数出原名单里的一条空字符串。',
        quiz: { question: '一条Stream已经调用toList，再想统计同一来源的数据应怎样做？', choices: ['从原集合重新调用stream()', '继续使用刚消费的流', '把原集合清空'], answer: 0, explanation: '流只能消费一次；集合仍在，可以创建新的流执行另一种处理。' },
        practice: {
          title: '去掉空白项，保留有效单词', description: '现在保留条件写反，只留下空白文字。修改filter，让结果只剩Java与IO，继续去掉首尾空格。',
          starter: streamPractice.replace('!word.isBlank()', 'word.isBlank()'), answer: streamPractice, target: '[Java, IO]\n',
          requirements: [{ any: ['filter'], message: '请使用filter排除空白项。' }, { any: ['map'], message: '请继续转换每项，去掉首尾空格。' }, { any: ['toList'], message: '请用终止操作生成结果列表。' }],
          hints: ['filter保留判断结果为true的元素。', 'isBlank对空字符串和纯空格都返回true。', '给word.isBlank()加上逻辑取反，保留非空白项。'],
          explanation: '先保留非空白文字，再trim每个单词，toList产生有序的结果列表。', stdin: ''
        },
        check: {
          title: '把两组课程展开成一个列表', description: '第一次处理后，课程仍分成两组。修改第一条流，把两组课程合成一个列表。再从原数据建一条新流，统计课程总数。',
          starter: streamCheck.replace('groups.stream().flatMap(List::stream).toList()', 'groups.stream().map(group -> group).toList()'), answer: streamCheck, target: '[Java, IO, Web]\n3\n',
          requirements: [{ any: ['flatMap'], message: '请展开每个内层列表。' }, { any: ['count'], message: '请用新的流统计课程数量。' }, { any: ['toList'], message: '请收集展开后的课程名单。' }],
          hints: ['map让一份列表仍对应一个元素，不会自动拆开里面的课程。', 'List::stream可以把每个内层列表变成一串课程。', '第一个流水线使用flatMap(List::stream)，第二个流水线仍从groups重新开始。'],
          explanation: 'flatMap展开内层列表，三门课程按原顺序出现；另一条独立流用count得到3。', stdin: ''
        },
        lab: { title: '确认规则何时执行', steps: ['在 main 中加 List<Integer> nums = List.of(1, 2, 3);，用 var pending = nums.stream().filter(n -> { System.out.println(n); return true; }); 暂存流。var 让编译器根据右边确定变量类型。', '先打印“准备收集”，再调用 pending.toList()，观察数字与这行提示的先后。打印只用来观察这个例子，不当作必须执行的业务步骤。', '需要再count时，从原列表重新创建流，核对得到3。'], verify: '仅建立中间规则时不遍历，终止操作驱动处理；新的统计使用新的流。' },
        takeaway: 'filter筛选，map转换，flatMap展开，终止操作驱动一次处理。'
      },
      {
        title: '分组汇总，处理找不到的结果',
        objective: '生成顺序稳定的分组统计，并为Optional缺失值准备明确处理。',
        subtitle: '分类计数交给收集器，查找不到时也给出明确结果。',
        paragraphs: [
          'groupingBy 根据一条分类规则建立Map，counting 数每组有多少项；本课用 TreeMap 保持分组键的输出顺序。',
          'findFirst 可能找不到元素，所以交回 Optional。它表示“可能有值”，直接 get 会在缺失时抛异常。',
          'orElse 给出默认值，orElseGet 只在缺失时调用提供默认值的规则；要明确报错时可用 orElseThrow。',
          '收集器也能按组求和，例如 summingInt。先确定按什么分组，再确定每组要计数、求和还是保留原元素。'
        ],
        teachingExample: 'Map<Integer, Long> counts = words.stream().collect(\n    Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));\nOptional<String> first = words.stream().filter(word -> word.startsWith("K")).findFirst();',
        tokens: [
          ['collect(...)', '终止操作，按给定的收集规则整理流水线结果。'],
          ['groupingBy(String::length, ...)', '按文字长度分组，长度相同的文字进入同一组。'],
          ['TreeMap::new', '提供保存分组结果的Map，让整数分组键按从小到大排列。'],
          ['Collectors.counting()', '每一组只保存出现次数，结果类型为Long。'],
          ['findFirst()', '查找第一个满足条件的元素，可能交回空Optional。'],
          ['first.orElseGet(() -> "未找到")', '有值就取值，缺失时才执行箭头后的规则来提供提示。']
        ],
        terms: [
          ['收集器Collectors', '提供整理流结果的规则。例如groupingBy按类别分组，counting统计每组数量。'],
          ['分类规则与组内汇总', '前者决定进入哪组，后者决定每组留下什么。例如按名字长度分组，再统计每组人数。'],
          ['Optional', '表示可能存在的一份结果。例如查找K开头的单词，找到就带着单词，找不到就是空。'],
          ['默认值与延迟提供', 'orElse接收已经算好的默认值；orElseGet在缺失时才调用规则。例如缺失时才生成“未找到”的提示。']
        ],
        example: collectExample, expectedOutput: '{2=2, 4=2}\n未找到\n',
        exampleNote: '四个单词中，长度2和4各有两个。没有K开头的词，Optional为空，按约定输出未找到。',
        quiz: { question: '只有缺失时才想创建一个计算昂贵的默认值，应选什么？', choices: ['直接get()', 'orElse(createDefault())', 'orElseGet(() -> createDefault())'], answer: 2, explanation: 'orElseGet按需调用规则；orElse的参数在方法调用前就已经求值。' },
        practice: {
          title: '按真实的名字长度分组', description: '目前分类规则把每个长度都加了一。修改分类规则，让两个二字名字和一个三字名字进入正确分组。',
          starter: collectPractice.replace('groupingBy(String::length,', 'groupingBy(name -> name.length() + 1,'), answer: collectPractice, target: '{2=2, 3=1}\n',
          requirements: [{ any: ['groupingBy'], message: '请按名字长度分组。' }, { any: ['counting'], message: '请统计每组名字数量。' }, { any: ['TreeMap'], message: '请保留分组键的稳定排序。' }],
          hints: ['计数规则没有问题，错误在名字被分到了哪个键。', '分类值应该是原文字长度，不需要加一。', '可用String::length替换当前分类Lambda。'],
          explanation: '名字长度直接作为分组键；TreeMap让2排在3之前，counting分别得到2和1。', stdin: ''
        },
        check: {
          title: '找不到高分时显示提示', description: '这份成绩单中没有人达到 80 分。程序对空的 Optional 直接调用 get，运行时会出错。保留原分数，用 orElseGet 在找不到时生成提示。',
          starter: collectCheck.replace('.orElseGet(() -> "暂无80分以上")', '.get()'), answer: collectCheck, target: '暂无80分以上\n',
          requirements: [{ any: ['findFirst'], message: '请继续查找首个达标分数。' }, { any: ['orElseGet'], message: '请为缺失结果提供提示规则。' }],
          hints: ['过滤后没有元素，findFirst交回空Optional。', 'Optional的map只会转换已有值，空值仍然为空。', '把最后的get改成orElseGet，规则交回文字“暂无80分以上”。'],
          explanation: 'Optional.map在有成绩时生成成绩介绍；没有时仍为空，再由orElseGet按约定交回提示。', stdin: ''
        },
        lab: { title: '同一分组换一种汇总', steps: ['运行示例，核对每种文字长度的数量。', '把结果类型改为Map<Integer, Integer>，将counting换成summingInt(String::length)，比较每组总字符数。', '把缺失处理改为orElseThrow(() -> new IllegalArgumentException("没有K开头的词"))，捕获并打印明确提示。'], verify: '计数结果是{2=2, 4=2}，组内长度求和是{2=4, 4=8}；缺失可按规则提示或报错。' },
        takeaway: '分组先定分类规则，再定组内汇总；Optional要明确处理缺失。'
      }
    ]
  }
];

const blankNote = '在 Main.java 里写完整程序。把 import 放在 public class Main 之前。';

export const writing = {
  'J19-1': {
    title: '计算还书日期和当地时间',
    description: '借书日是 2026 年 10 月 18 日。用日期加 3 天，打印到期日。再把时刻 2026-10-21T08:30:00Z 换算到上海时区，第二行只打印当地的时和分。',
    starter: '', scaffoldNote: blankNote, answer: datesWriting, target: '2026-10-21\n16:30\n',
    requirements: [{ any: ['LocalDate'], message: '请用LocalDate保存借书日期。' }, { any: ['plusDays'], message: '请计算三天后的到期日。' }, { any: ['Instant'], message: '请解析固定提醒时刻。' }, { any: ['atZone'], message: '请转换为上海地区的显示时间。' }],
    hints: ['先补齐日期时间导入、Main和main，用LocalDate.of创建日期。', '用plusDays(3)接收新日期；Instant.parse接收题目给定的固定时刻。', '通过atZone(ZoneId.of("Asia/Shanghai"))得到地区时间，再打印toLocalTime()。'],
    explanation: '借书期限按日历加天，提醒时刻则用Instant配上上海时区；两种信息使用不同的时间类型表达。', stdin: ''
  },
  'J19-2': {
    title: '从闰日算到三月',
    description: '按 uuuu/MM/dd 严格解析 2028/02/29，加一天后按同样的格式输出。再计算从 2028-02-29T07:00:00Z 到当天 07:25:00Z 经过了多少个完整的分钟，输出计算结果。',
    starter: '', scaffoldNote: blankNote, answer: formatWriting, target: '2028/03/01\n25\n',
    requirements: [{ any: ['DateTimeFormatter'], message: '请创建明确的日期格式。' }, { any: ['STRICT'], message: '请使用严格解析。' }, { any: ['plusDays'], message: '请计算闰日的下一天。' }, { any: ['Duration'], message: '请通过Duration计算经过时间。' }, { any: ['toMinutes'], message: '请取完整分钟数。' }],
    hints: ['导入java.time和java.time.format需要的类型，准备严格解析器。', 'LocalDate.parse读取闰日，plusDays(1)后调用format打印。', '用两个Instant表示给定时刻，Duration.between(start, end).toMinutes()取得25。'],
    explanation: '严格解析接受真实的闰日，日历加一天跨到三月；另用Duration计算两个确定时刻之间的分钟差。', stdin: ''
  },
  'J19-3': {
    title: '提取待办编号',
    description: '一个编号由大写 T、一个减号和三位数字组成。用 Pattern 和 Matcher 在“待办 T-104，已办 T-207”中查找编号。每次 find 成功，用 group 取出并打印这次匹配的编号，最后输出找到的总数。',
    starter: '', scaffoldNote: blankNote, answer: regexWriting, target: 'T-104\nT-207\n找到：2\n',
    requirements: [{ any: ['Pattern'], message: '请建立编号正则规则。' }, { any: ['Matcher'], message: '请为原文字创建匹配器。' }, { any: ['find'], message: '请依次寻找每个编号。' }, { any: ['group'], message: '请读取实际匹配的编号文字。' }],
    hints: ['先写完整入口并导入正则类型，创建匹配T-加三位数字的规则。', '给原文字创建Matcher，while(find())每次处理一个编号。', '成功时打印group()并累加计数；如果使用数字转义，Java源码需要两个反斜杠。'],
    explanation: 'find按文字出现顺序推进，group交回当前编号，计数变量只在成功找到一段时加一。', stdin: ''
  },
  'J20-1': {
    title: '比较字符串长度和字节数',
    description: '在内存中把“春天Java”按 UTF-8 编码成字节数组，再按 UTF-8 还原。依次打印原字符串的 length()、字节数组的 length 和还原后的文字，各占一行。',
    starter: '', scaffoldNote: blankNote, answer: encodingWriting, target: '6\n10\n春天Java\n',
    requirements: [{ any: ['getBytes'], message: '请将原文字编码为字节。' }, { any: ['UTF_8'], message: '请明确使用UTF-8。' }, { any: ['new'], message: '请从字节数组解码还原文字。' }],
    hints: ['写Main和main，导入StandardCharsets并保存原文字。', '调用getBytes(StandardCharsets.UTF_8)，再用new String按相同编码还原。', '原文字用length()，字节数组用length，最后打印还原结果。'],
    explanation: '两个汉字的UTF-8字节数共6，再加四个英文字符为10；字符串长度与存储字节数不是同一单位。', stdin: ''
  },
  'J20-2': {
    title: '逐行统计物品数',
    description: '用 createTempFile 建一个临时文本文件。用 BufferedWriter 按 UTF-8 分三行写入铅笔、橡皮、尺子。关闭后，用 BufferedReader 的 readLine 逐行计数，输出物品数。\n两个读写器分别用带资源的 try 管理。最后在 finally 里用 deleteIfExists 清理这次创建的文件。',
    starter: '', scaffoldNote: blankNote + '文件读写可能抛出 IOException，可以捕获它，或在 main 上声明。', answer: bufferedWriting, target: '物品数：3\n',
    requirements: [{ any: ['createTempFile'], message: '请在运行环境创建自己的临时文件。' }, { any: ['BufferedWriter'], message: '请用缓冲写入器写清单。' }, { any: ['BufferedReader'], message: '请用缓冲读取器统计。' }, { any: ['readLine'], message: '请逐行读取并计数。' }, { any: ['finally'], message: '请在finally安排清理。' }, { any: ['deleteIfExists'], message: '请删除本次创建的临时文件。' }],
    hints: ['先导入Files、Path、读写器和UTF-8编码类型，创建临时文件并准备外层try/finally。', 'Writer的带资源try中分别write与newLine，结束关闭后再打开Reader。', 'readLine返回非null就把count加一，读完打印计数；finally调用Files.deleteIfExists。'],
    explanation: '先关闭写入器保证内容写完，再逐行读取计数。资源自动关闭，文件由finally删除，整题不依赖上次运行的数据。', stdin: ''
  },
  'J20-3': {
    title: '从备份文件读回原文',
    description: '创建一个临时目录，在里面建 out 目录。将“本次练习”按 UTF-8 写入 out/message.txt，再将文件复制为临时目录下的 backup.txt。\n把备份文件的字节放进容量为 32 的 ByteBuffer。调用 flip 后，按 remaining 给出的长度读出字节，解码并打印文字，再打印还剩几个字节。\n在 finally 中先清理两个文件，再清理 out 和本次临时目录。',
    starter: '', scaffoldNote: blankNote + '用 resolve 从本次临时目录生成各条路径。捕获或声明 IOException。', answer: nioWriting, target: '本次练习\n0\n',
    requirements: [{ any: ['createTempDirectory'], message: '请创建本次运行的临时目录。' }, { any: ['resolve'], message: '请从临时目录拼接子路径。' }, { any: ['copy'], message: '请复制原文件得到备份。' }, { any: ['ByteBuffer'], message: '请使用字节缓冲区。' }, { any: ['flip'], message: '请切换成读取已写内容的状态。' }, { any: ['deleteIfExists'], message: '请在finally中清理文件和目录。' }],
    hints: ['准备临时根目录、out子目录和两个文件路径，先创建目录再写文件和复制。', '将备份文件readAllBytes的结果put进缓冲区，flip后按remaining创建接收数组并get。', '按UTF-8解码并打印，然后打印remaining；finally按文件、子目录、根目录的顺序删除。'],
    explanation: '路径和文件工具负责创建与备份，ByteBuffer负责内存中的字节位置；读完后没有剩余字节，临时文件逐层清理。', stdin: ''
  },
  'J21-1': {
    title: '筛出偶数，再打印它的三倍',
    description: '用 Predicate<Integer> 判断偶数，Function<Integer, Integer> 算三倍，Consumer<Integer> 输出结果。\n遍历 List.of(1, 2, 3, 4)，依次用 test 判断，只把偶数交给 apply，再用 accept 打印转换后的数。',
    starter: '', scaffoldNote: blankNote, answer: lambdaWriting, target: '6\n12\n',
    requirements: [{ any: ['Predicate'], message: '请把偶数判断保存为Predicate。' }, { any: ['Function'], message: '请把三倍转换保存为Function。' }, { any: ['Consumer'], message: '请把打印操作保存为Consumer。' }, { any: ['test'], message: '请调用判断规则。' }, { any: ['apply'], message: '请调用转换规则。' }, { any: ['accept'], message: '请调用打印规则。' }],
    hints: ['补齐入口与导入，用箭头分别写余数等于0、乘以3的规则。', 'Consumer可以引用System.out::println，不需要返回数值。', '循环里先test，成立后apply得到三倍，再accept打印。'],
    explanation: '三种接口各管一件事：判断是否保留、转换成新值、使用结果；同一套遍历通过规则完成处理。', stdin: ''
  },
  'J21-2': {
    title: '用两条流处理同一份数据',
    description: '创建列表 List.of(2, 5, 8, 11)。第一条流选出大于等于 5 的数，把每个数翻倍，用 toList 收集后打印。再从原列表创建第二条流，统计有几个数大于等于 5，打印计数结果。',
    starter: '', scaffoldNote: blankNote, answer: streamWriting, target: '[10, 16, 22]\n3\n',
    requirements: [{ any: ['stream'], message: '请从列表创建流。' }, { any: ['filter'], message: '请筛选大于等于5的数字。' }, { any: ['map'], message: '请逐个翻倍。' }, { any: ['toList'], message: '请收集处理结果。' }, { any: ['count'], message: '请另建一条流统计数量。' }],
    hints: ['先写完整程序和原始列表，再从numbers.stream()开始描述处理。', 'filter保留number>=5，map交回number*2，toList得到新列表。', '数量统计从numbers.stream()重新开始，使用同样filter后接count。'],
    explanation: '两条流水线共享原始列表而不共享同一个流，先后得到有序转换结果与符合条件的数量。', stdin: ''
  },
  'J21-3': {
    title: '按首字母统计书目',
    description: '给定 List.of("Java", "Python", "JUnit")。按首字母分组并计数，用 TreeMap 让分组的键有序，打印统计结果。\n另找出第一本以 Go 开头的书。用 Optional 接收结果，找不到就用“未收录”代替。打印找到的书名或替代文字。',
    starter: '', scaffoldNote: blankNote, answer: collectWriting, target: '{J=2, P=1}\n未收录\n',
    requirements: [{ any: ['groupingBy'], message: '请按首字母分组。' }, { any: ['counting'], message: '请统计每组书目数量。' }, { any: ['TreeMap'], message: '请使用TreeMap保持键顺序。' }, { any: ['Optional'], message: '请用Optional接收可能缺失的书目。' }, { any: ['findFirst'], message: '请查找第一项符合条件的书。' }, { any: ['orElse', 'orElseGet'], message: '请明确提供缺失时的提示。' }],
    hints: ['导入集合和Collectors，分类规则可用book -> book.substring(0, 1)。', 'groupingBy的后两个参数分别使用TreeMap::new和Collectors.counting()。', '另建流filter检查startsWith("Go")，findFirst后用orElse或orElseGet提供提示。'],
    explanation: '书目按首字母分类并稳定输出；查询结果不存在时不调用get，而按约定输出未收录。', stdin: ''
  }
};
