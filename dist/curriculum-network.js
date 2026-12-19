// Each exported example is a complete Main.java; no external server is required.
// ponytail: TCP sends fixed tiny messages before reading; larger exchanges need concurrent bounded I/O.
const tcpLocal = `import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;

public class Main {
    public static void main(String[] args) throws IOException {
        InetAddress loopback = InetAddress.getByName("127.0.0.1");
        try (ServerSocket server = new ServerSocket(0, 1, loopback);
             Socket client = new Socket()) {
            server.setSoTimeout(2000);
            client.connect(new InetSocketAddress(loopback, server.getLocalPort()), 2000);
            client.setSoTimeout(2000);
            try (Socket peer = server.accept()) {
                peer.setSoTimeout(2000);
                BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(
                    client.getOutputStream(), StandardCharsets.UTF_8));
                BufferedReader reader = new BufferedReader(new InputStreamReader(
                    peer.getInputStream(), StandardCharsets.UTF_8));
                String[] messages = {"你好", "Java"};
                for (String message : messages) {
                    writer.write(message);
                    writer.newLine();
                }
                writer.flush();
                for (int i = 0; i < messages.length; i++) {
                    System.out.println(reader.readLine());
                }
            }
        }
    }
}`;

const udpLocal = `import java.net.*;
import java.nio.charset.StandardCharsets;

public class Main {
    public static void main(String[] args) throws Exception {
        InetAddress loopback = InetAddress.getByName("127.0.0.1");
        try (DatagramSocket receiver = new DatagramSocket(0, loopback);
             DatagramSocket sender = new DatagramSocket(0, loopback)) {
            receiver.setSoTimeout(2000);
            // 这里仅由 receiver 接收；setSoTimeout 限制的是 receive 等待。
            byte[] data = "你好".getBytes(StandardCharsets.UTF_8);
            DatagramPacket outgoing = new DatagramPacket(
                data, data.length, loopback, receiver.getLocalPort());
            sender.send(outgoing);
            byte[] buffer = new byte[32];
            DatagramPacket incoming = new DatagramPacket(buffer, 2, buffer.length - 2);
            receiver.receive(incoming);
            String message = new String(incoming.getData(), incoming.getOffset(),
                incoming.getLength(), StandardCharsets.UTF_8);
            System.out.println(message);
            System.out.println(incoming.getLength());
        }
    }
}`;

const httpLocal = `import com.sun.net.httpserver.HttpServer;
import java.io.*;
import java.net.*;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class Main {
    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/course", exchange -> {
            byte[] body = "你好HTTP".getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
            exchange.sendResponseHeaders(200, body.length);
            try (OutputStream output = exchange.getResponseBody()) {
                output.write(body);
            }
        });
        server.start();
        try {
            HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(2)).build();
            URI uri = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/course");
            HttpRequest request = HttpRequest.newBuilder(uri)
                .timeout(Duration.ofSeconds(2)).GET().build();
            HttpResponse<String> response = client.send(request,
                HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
            System.out.println(response.statusCode());
            System.out.println(response.body());
        } catch (HttpTimeoutException error) {
            System.out.println("请求超时");
        } catch (IOException error) {
            System.out.println("网络失败");
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
            System.out.println("请求中断");
        } finally {
            server.stop(0);
        }
    }
}`;

const tcpExample = tcpLocal;
const tcpPractice = tcpLocal.replace('{"你好", "Java"}', '{"苹果", "香蕉"}');
const tcpCheck = tcpLocal.replace('{"你好", "Java"}', '{"请求A", "请求B"}');
const tcpWriting = tcpLocal.replace('{"你好", "Java"}', '{"姓名：小禾", "课程：Java"}');
const udpExample = udpLocal;
const udpPractice = udpLocal.replace('"你好"', '"小禾"');
const udpCheck = udpLocal.replace('"你好"', '"JavaUDP"');
const udpWriting = udpLocal.replace('"你好"', '"学习UDP"');
const httpExample = httpLocal;
const httpPractice = httpLocal.replace('"你好HTTP"', '"网络课"');
const httpCheck = httpLocal.replace('sendResponseHeaders(200,', 'sendResponseHeaders(201,')
    .replace('"你好HTTP"', '"已创建"')
    .replace('System.out.println(response.body());', `if (response.statusCode() >= 200 && response.statusCode() < 300) {
                System.out.println(response.body());
            } else {
                System.out.println("请求未成功");
            }`);
const httpWriting = httpLocal.replaceAll('"/course"', '"/health"')
    .replace('"你好HTTP"', '"服务正常"');

export default [
  {
    number: 24,
    title: '网络编程',
    stage: 4,
    summary: '区分TCP字节流、UDP数据报与HTTP请求响应，给网络等待设置边界。',
    sources: [
      { title: 'Oracle：Socket连接与读取超时', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/Socket.html' },
      { title: 'Oracle：DatagramSocket收发数据报', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/DatagramSocket.html' },
      { title: 'Oracle：DatagramPacket实际长度', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/DatagramPacket.html' },
      { title: 'Oracle：HttpClient请求与异常', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpClient.html' },
      { title: 'Oracle：HttpRequest请求超时', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpRequest.Builder.html' },
      { title: 'Oracle：HttpServer启动与停止', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/jdk.httpserver/com/sun/net/httpserver/HttpServer.html' },
      { title: 'RFC 9110：HTTP状态码语义', url: 'https://www.rfc-editor.org/rfc/rfc9110.html#section-15' }
    ],
    lessons: [
      {
        title: 'TCP先连接，再约定消息边界',
        objective: '建立本机TCP连接，用换行区分消息，并设置连接和读取超时。',
        subtitle: 'TCP传递连续字节；“一条消息在哪里结束”需要双方自己约定。',
        paragraphs: [
          'ServerSocket监听，Socket发起连接；accept拿到服务端本次连接。示例只连接127.0.0.1，也就是当前这台运行机器。',
          'TCP保持字节顺序，但一次write不等于对方一次read。本课约定每条文字用换行结尾，再用readLine收齐一条。',
          'BufferedWriter先保存待发文字，flush把它交给底层流。读写两端都用UTF-8，才能正确还原中文。',
          'connect的超时限制建立连接；setSoTimeout限制等待输入，不能替代写入超时。带资源的try负责关闭连接。'
        ],
        teachingExample: 'writer.write(message);\nwriter.newLine();\nwriter.flush();\nSystem.out.println(reader.readLine());',
        tokens: [
          ['new ServerSocket(0, 1, loopback)', '监听本机回环地址，端口0让系统挑选空闲端口，避免硬编码造成冲突。'],
          ['client.connect(..., 2000)', '发起连接，建立连接的等待上限是2000毫秒。'],
          ['server.accept()', '接收已排队的连接；它交回的peer用于服务端本次通信。'],
          ['writer.newLine()', '写入行结束符，告诉按行读取的一方：这条文字到这里结束。'],
          ['writer.flush()', '把文字缓冲区里的内容交给底层输出流，不能把它当作独立消息的边界。'],
          ['reader.readLine()', '继续读取直到遇到行结束符；交回文字时不包含这个行结束符。']
        ],
        terms: [
          ['回环地址与端口', '回环地址指当前机器，端口区分它上面的服务。例如127.0.0.1加动态端口只在本次运行内部通信。'],
          ['TCP字节流', '有顺序的一串字节，没有自动附带业务消息边界。例如发送两次文字，对方不能靠read次数猜出两条消息。'],
          ['分帧', '约定每条消息的起点和终点。例如本课按换行分消息，其他协议也可能先写长度；不能随意让正文包含分隔符。'],
          ['阻塞与超时', '阻塞就是暂时等待结果。例如对方没有再给任何数据也没有结束发送时，底层读取可因达到设定时限而抛异常；这不是整行的总时间保证。'],
          ['flush', '提交缓冲中待写的数据。例如先写文字和换行，再flush，让接收方能开始读取；它不保证对方已经处理。']
        ],
        example: tcpExample, expectedOutput: '你好\nJava\n',
        exampleNote: '同一程序先监听、连接再accept，实际传递两条短消息。为方便观察先发送再接收；大量或双向通信需要并发收发，不能直接照搬这个串行顺序。',
        quiz: { question: 'TCP发送端连续调用两次write，接收端能靠两次read准确分出两条消息吗？', choices: ['一定可以，调用次数自动对应', '不能，需要换行或长度等边界约定', '只要flush就会自动分成两条'], answer: 1, explanation: 'TCP提供字节流而不是业务消息，读取次数和发送次数没有一一对应关系。' },
        practice: {
          title: '给水果消息加上正确的行尾',
          description: '程序准备发送苹果和香蕉，但写行尾的方法调用错误。修复这个调用，让接收端能按两行读出水果，保留flush和超时设置。',
          starter: tcpPractice.replace('writer.newLine();', 'writer.newLine(1);'), answer: tcpPractice, target: '苹果\n香蕉\n',
          requirements: [{ any: ['newLine'], message: '请为每条消息写入行结束符。' }, { any: ['readLine'], message: '请继续按双方约定读取一行。' }, { any: ['flush'], message: '请保留缓冲提交。' }, { any: ['setSoTimeout'], message: '请保留等待输入的超时。' }],
          hints: ['先看编译器指出的方法参数不匹配。', 'BufferedWriter.newLine不接收行数参数，每调用一次就写一个行结束符。', '改为writer.newLine()，每个水果写完后都执行一次，最后flush。'],
          explanation: '每条消息末尾有换行，readLine就能按约定读完整条；flush让暂存在Writer里的文字进入底层流。', stdin: ''
        },
        check: {
          title: '每次读取一整条请求',
          description: '两条请求都已发送，接收端却用 read 每次取一个字符的数值。按换行分隔消息，依次输出“请求A”和“请求B”。',
          starter: tcpCheck.replace('System.out.println(reader.readLine());', 'System.out.println(reader.read());'), answer: tcpCheck, target: '请求A\n请求B\n',
          requirements: [{ any: ['readLine'], message: '请按换行读取完整消息。' }, { any: ['Socket'], message: '请保留本机真实TCP连接。' }, { any: ['UTF_8'], message: '请保留两端一致的编码。' }],
          hints: ['Reader.read交回一个字符的整数值，不是一行文字。', '发送方已经为每条请求加上行结束符。', '在循环中改用reader.readLine()，循环次数仍对应本题的两条请求。'],
          explanation: 'readLine按双方约定消费一整行，第二次读取会接着得到下一条请求；不能把单次read当作一条消息。', stdin: ''
        },
        lab: { title: '让消息边界看得见', steps: ['运行示例，找到发送端每条消息后写换行的位置。', '把消息改成三个不含换行的短词，保持循环按消息数量读取。', '把三个短词设为“甲”“乙”“丙”。只把 writer.newLine(); 改为 if (!message.equals("乙")) writer.newLine();，仍读三次，保留 flush、2 秒读取超时和自动关闭，观察后恢复。'], verify: '有三个行尾时分三行。省掉乙的行尾会把“乙丙”读成一行；发送端未关闭也不再发送，第三次读取超时。若发送端已正常结束输出，行为会不同。' },
        takeaway: 'TCP保证字节有序，业务自己分消息；提交缓冲、约定编码、限制等待。'
      },
      {
        title: 'UDP按数据报接收有效范围',
        objective: '发送本机UDP数据报，按offset与length解码，并理解它不承诺可靠送达。',
        subtitle: 'UDP保留每个包的边界，接收时仍要分清缓冲容量和实际字节数。',
        paragraphs: [
          'DatagramSocket收发一个个数据报，DatagramPacket保存内容和地址。UDP没有TCP那样的连接握手，也不保证送达或顺序。',
          '收到的数据只占缓冲区的一段。getOffset是起点，getLength是本次收到的字节数；不能把整个数组都当正文。',
          '发送长度也按字节计算。中文的String.length不是UTF-8字节数，必须先编码，再使用byte数组的length。',
          '接收缓冲太小会截断数据报。设置接收超时避免一直等待；确认、重试、去重需要应用协议自行设计。'
        ],
        teachingExample: 'receiver.receive(incoming);\nString message = new String(incoming.getData(), incoming.getOffset(),\n    incoming.getLength(), StandardCharsets.UTF_8);',
        tokens: [
          ['new DatagramSocket(0, loopback)', '在本机回环地址绑定一个动态端口，本例发送和接收各用一个Socket。'],
          ['new DatagramPacket(data, data.length, ...)', '发送报文由编码后的字节组成，长度必须按字节数组计算。'],
          ['sender.send(outgoing)', '发送一个数据报；方法返回并不等于接收方已经收到或处理成功。'],
          ['receiver.receive(incoming)', '等待一个数据报，将收到的字节和来源信息写入这个包对象。'],
          ['incoming.getOffset()', '有效内容在接收数组里的起点，本例特意从下标2开始存放。'],
          ['incoming.getLength()', '本次收到的有效字节数量，不是接收数组的容量。']
        ],
        terms: [
          ['数据报', '保留独立边界的一包数据。例如发送两个UDP包，接收两次分别取一个包，不像TCP按连续字节读取。'],
          ['不可靠传输', '协议不承诺每个包到达、按序到达或只到达一次。例如一次本机演示成功，不能证明公网不会丢包。'],
          ['offset与length', '分别表示有效内容从哪里开始、总共有多少字节。例如数组容量32，起点2，收到你好只占6字节。'],
          ['截断', '收到的数据报比接收容量大时，放不下的部分被丢弃。例如容量4无法完整存放7字节的JavaUDP。'],
          ['应用层确认', '由业务另外约定已经收到的回复。例如给数据报加编号、确认和有限重试，而不是假定send返回就成功。']
        ],
        example: udpExample, expectedOutput: '你好\n6\n',
        exampleNote: '本机实际发送一个UDP包，内容从接收数组下标2起保存，按实际6字节还原中文。一次成功演示不代表UDP有可靠性保证。',
        quiz: { question: '接收数组容量32，从下标2开始收到6字节，应怎样解码？', choices: ['读取整个32字节数组', '从下标2开始只读取6字节', '只读取String.length个字节'], answer: 1, explanation: '有效内容必须按接收包报告的offset和length取出，数组剩余位置不是本次正文。' },
        practice: {
          title: '只还原这次收到的中文', description: '报文内容是小禾，有效区从下标2开始，共6字节。程序却把剩余缓冲区全部解码，修复解码长度。',
          starter: udpPractice.replace('incoming.getLength(), StandardCharsets.UTF_8', 'incoming.getData().length - incoming.getOffset(), StandardCharsets.UTF_8'), answer: udpPractice, target: '小禾\n6\n',
          requirements: [{ any: ['getOffset'], message: '请从数据报报告的起点读取。' }, { any: ['getLength'], message: '请使用本次数据报的实际长度。' }, { any: ['receive'], message: '请保留本机真实接收。' }],
          hints: ['接收数组有32字节，正文并没有占满它。', '解码长度应来自收到的包，不是数组剩余容量。', 'new String的长度参数改为incoming.getLength()，起点保留getOffset()。'],
          explanation: '只解码实际到达的有效范围，才不会把未写入区域的零字节当作文字输出。', stdin: ''
        },
        check: {
          title: '完整发送一条数据报', description: 'JavaUDP 编码后有 7 字节，发送时却只指定了 4 字节。修改发送长度，让接收端读到完整的 7 字节。',
          starter: udpCheck.replace('data, data.length, loopback', 'data, 4, loopback'), answer: udpCheck, target: 'JavaUDP\n7\n',
          requirements: [{ any: ['DatagramPacket'], message: '请用数据报保存要发送的内容。' }, { any: ['length'], message: '请按编码后字节数组的真实长度发送。' }, { any: ['send'], message: '请实际发送本机数据报。' }, { any: ['getLength'], message: '请核对接收的实际字节数。' }],
          hints: ['接收端无法找回发送端没有发送的后三个字节。', '创建outgoing时的第二个参数决定发送多少字节。', '将固定的4改为data.length；内容或编码变化时长度也会随之变化。'],
          explanation: '发送的有效范围先由发送包决定，接收端再报告实际长度；两端都不能拿缓冲容量或字符数替代字节数。', stdin: ''
        },
        lab: { title: '验证容量与数据长度', steps: ['运行示例，确认你好是6个UTF-8字节。', '换成JavaUDP并先用足够大的缓冲区收包，得到7字节。', '保留 byte[32] 和起始偏移 2，只将 DatagramPacket 构造器第三个参数 buffer.length - 2 改为 4。再用 Java 和 JavaUDP 分别发送，比较接收结果，最后恢复。'], verify: '完整时读回 7 字节，接收上限为 4 时两次都只读到 Java。单靠长度不能区分刚好装满和被截短，也不能从一次成功断言 UDP 可靠。' },
        takeaway: 'UDP一次接一个包，长度按字节；有效范围、接收容量和送达保证是不同问题。'
      },
      {
        title: 'HttpClient读懂响应与失败',
        objective: '用HttpClient请求本机服务，分清HTTP状态码、网络异常与请求超时。',
        subtitle: '收到404仍是收到了一份HTTP响应；连接失败或等得太久才是另一类问题。',
        paragraphs: [
          'HttpRequest描述地址、方法和请求超时，HttpClient负责发送。send交回HttpResponse，其中有状态码、响应头和正文。',
          '通常2xx表示成功，404表示资源未找到，5xx表示服务端错误。HttpClient不会只因404就自动抛IOException，业务要检查状态码。',
          'connectTimeout限制连接，request.timeout限制请求等待。超时是HttpTimeoutException，其他网络失败常是IOException。',
          'InterruptedException表示等待被中断，捕获后恢复中断标记。本课自建本机HTTP服务，finally关闭，不依赖外部网站。'
        ],
        teachingExample: 'HttpRequest request = HttpRequest.newBuilder(uri)\n    .timeout(Duration.ofSeconds(2)).GET().build();\nHttpResponse<String> response = client.send(request,\n    HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));',
        tokens: [
          ['HttpClient.newBuilder().connectTimeout(...)', '建立可复用的客户端，限制创建新连接时的等待时间。'],
          ['HttpRequest.newBuilder(uri)', '为这个地址准备请求，后面补充方法和本次请求的超时设置。'],
          ['GET()', '请求方法，通常用于取得资源；方法与地址都是请求信息的一部分。'],
          ['client.send(request, ...)', '发送请求并等待响应，可能因为网络失败、超时或中断而抛异常。'],
          ['BodyHandlers.ofString(StandardCharsets.UTF_8)', '把响应正文按明确的UTF-8编码收为字符串。'],
          ['response.statusCode() 与 response.body()', '前者是HTTP状态码，后者是正文；能收到正文并不等于业务请求成功。'],
          ['server.createContext("/course", ...)', '为本机/course路径指定处理规则，收到对应请求时写回状态和正文。'],
          ['server.start() 与 server.stop(0)', '前者启动临时HTTP服务，后者立即停止；放在finally保证离开时清理。']
        ],
        terms: [
          ['请求与响应', '客户端提出一次请求，服务端交回状态、响应头和正文。例如GET /course得到200和课程文字。'],
          ['HTTP状态码', '服务端说明处理结果的数字。例如200通常表示成功，404是没找到资源，503表示服务暂不可用。'],
          ['响应正文Body', '响应携带的内容，不等于状态码。例如错误响应也能带一段说明原因的文字，不能只看正文是否存在。'],
          ['连接超时与请求超时', '前者限制建立新连接，后者限制单次请求等待。例如设置连接超时不代表已经限制了所有响应等待。'],
          ['网络异常与业务失败', '前者可能根本没收到完整响应，后者已经收到但状态或内容不符合要求。例如连接拒绝与404要分别处理。'],
          ['路径与处理器', '路径说明请求哪项资源，处理器决定怎样响应。例如本课把/course交给一段规则，规则写回200和课程文字。']
        ],
        example: httpExample, expectedOutput: '200\n你好HTTP\n',
        exampleNote: 'JDK自带HttpServer临时提供/course，HttpClient向它实际发送GET。动态端口只用于本机通信，正文按UTF-8处理，finally停止服务。',
        quiz: { question: '服务器正常返回404，HttpClient.send通常会怎样？', choices: ['交回状态码404的HttpResponse', '必定抛IOException', '自动改成200再交回'], answer: 0, explanation: '404是一份已经收到的HTTP响应，业务应检查statusCode；传输异常和状态失败不是一回事。' },
        practice: {
          title: '请求已经提供的课程地址', description: '本机服务提供/course，请求地址却写成/missing。只改请求路径，使状态码为200、正文为网络课，保留两类超时。',
          starter: httpPractice.replace('+ "/course"', '+ "/missing"'), answer: httpPractice, target: '200\n网络课\n',
          requirements: [{ any: ['HttpRequest'], message: '请构建实际HTTP请求。' }, { any: ['send'], message: '请用客户端发送请求。' }, { any: ['connectTimeout'], message: '请保留连接超时。' }, { any: ['timeout'], message: '请保留本次请求超时。' }],
          hints: ['先比较server.createContext提供的路径与URI末尾的路径。', '缺失路径返回404，不能只改打印的状态码。', 'URI末尾应使用/course，服务端就会返回课程正文。'],
          explanation: '地址正确后，客户端得到服务端实际返回的200和网络课；缺失路径仍能收到响应，不是Java传输异常。', stdin: ''
        },
        check: {
          title: '接受所有 2xx 成功响应', description: '资源创建后，服务端返回 201 和“已创建”。客户端却只认 200。调整判断，让所有 2xx 状态进入成功分支，其他状态仍走失败分支。',
          starter: httpCheck.replace('response.statusCode() >= 200 && response.statusCode() < 300', 'response.statusCode() == 200'), answer: httpCheck, target: '201\n已创建\n',
          requirements: [{ any: ['statusCode'], message: '请依据实际HTTP状态码判断结果。' }, { any: ['if'], message: '请区分成功状态与其他状态。' }, { any: ['body'], message: '成功时请读取实际正文。' }],
          hints: ['201属于2xx，不能因为它不是200就判定失败。', '成功范围是从200开始，到300之前结束。', '条件改成statusCode() >= 200并且statusCode() < 300。'],
          explanation: '2xx是成功状态范围，201常表示已创建资源；业务检查应按接口约定处理真实状态，不能把所有响应一律当成功。', stdin: ''
        },
        lab: { title: '把HTTP错误和网络异常分开', steps: ['运行示例，找到请求方法、路径、状态码和正文各在哪里。', '把服务端状态改成503，正文改成稍后重试；客户端仍能读到一份响应，检查它没有自动进入IOException分支。', '恢复成功响应，保留请求与连接超时、异常处理及finally停止服务；说明404与连接失败有什么不同。'], verify: '503通过HttpResponse交回；网络异常另行捕获；每次运行结束都停止临时本机服务。' },
        takeaway: '请求交给HttpClient，收到响应先检查状态；网络失败、超时和中断另行处理。'
      }
    ]
  }
];

const blankNote = '在 Main.java 里写完整程序。只用本机回环地址和动态端口，设置超时，结束时关闭资源。';

export const writing = {
  'J24-1': {
    title: '用 TCP 发送两行报名信息',
    description: '在同一个线程里依次完成连接。在 127.0.0.1 的动态端口启动 TCP 监听，让客户端发起连接，再由服务端调用 accept。若先调用 accept，线程就会停下来等连接，还没机会运行客户端代码。\n等待连接到来、建立连接和读取数据的超时都设为 2 秒。客户端按 UTF-8 发送“姓名：小禾”和“课程：Java”，每条用换行结束，写完调用 flush。服务端用 readLine 读取并打印这两行。用带资源的 try 自动关闭资源。',
    starter: '', scaffoldNote: blankNote, answer: tcpWriting, target: '姓名：小禾\n课程：Java\n',
    requirements: [{ any: ['ServerSocket'], message: '请创建本机TCP监听。' }, { any: ['connect'], message: '请让客户端实际连接。' }, { any: ['accept'], message: '请在服务端接收连接。' }, { any: ['newLine'], message: '请按换行为每条消息分帧。' }, { any: ['flush'], message: '请提交待发文字。' }, { any: ['readLine'], message: '请读取完整的一行消息。' }, { any: ['setSoTimeout'], message: '请限制等待输入的时间。' }],
    hints: ['先创建监听和空Socket，用getLocalPort取得实际端口；connect之后再accept。', '两端都设2秒读取超时，使用UTF-8包装Writer和Reader；每条信息后调用newLine。', '发送完flush，再按两条消息依次readLine并打印，所有Socket放在带资源的try里。'],
    explanation: '本机两端使用真实TCP连接；换行提供业务边界，UTF-8还原中文，缓冲提交和有限等待让流程完整结束。', stdin: ''
  },
  'J24-2': {
    title: '接收并解码一条 UDP 消息',
    description: '在本机用动态端口创建两个 DatagramSocket。把“学习UDP”按 UTF-8 编码，用字节数组的长度作为发送长度，发出一个数据报。\n准备 32 字节的数组，从下标 2 开始接收，最多等 2 秒。用收到的数据报的 offset 和 length 确定解码范围。依次打印文字与收到的字节数，自动关闭资源。',
    starter: '', scaffoldNote: blankNote, answer: udpWriting, target: '学习UDP\n9\n',
    requirements: [{ any: ['DatagramSocket'], message: '请创建发送和接收Socket。' }, { any: ['getBytes'], message: '请先将文字编码为字节。' }, { any: ['send'], message: '请实际发送一个本机数据报。' }, { any: ['receive'], message: '请实际接收这个数据报。' }, { any: ['getOffset'], message: '请从包报告的起点解码。' }, { any: ['getLength'], message: '请只解码实际收到的字节。' }, { any: ['setSoTimeout'], message: '请设置有限的接收等待。' }],
    hints: ['导入网络和编码类型，创建回环地址，两个DatagramSocket都使用端口0。', '学习UDP的两个汉字占6字节，再加UDP为9；发送时使用data.length而不是手算。', '接收包构造参数指定buffer、2和剩余容量；receive后用包的data、offset、length与UTF-8解码。'],
    explanation: '发送和接收均以字节为单位，接收缓冲的前两位并非正文。真实本机一次收发成功仍不能视为可靠传输保证。', stdin: ''
  },
  'J24-3': {
    title: '请求本机服务的健康检查地址',
    description: '启动一个 HttpServer，只监听 127.0.0.1 的动态端口。让 /health 返回状态码 200 和 UTF-8 正文“服务正常”。\n创建 HttpClient，向这个本机地址发送 GET 请求，连接和请求都限时 2 秒。打印收到的状态码和正文。分别处理超时、其他 IOException 和中断，最后在 finally 中停止服务。',
    starter: '', scaffoldNote: blankNote + '可用 JDK 自带的 com.sun.net.httpserver.HttpServer。', answer: httpWriting, target: '200\n服务正常\n',
    requirements: [{ any: ['HttpServer'], message: '请创建本次运行的本机服务。' }, { any: ['HttpClient'], message: '请创建实际HTTP客户端。' }, { any: ['HttpRequest'], message: '请构建请求。' }, { any: ['send'], message: '请发送请求并接收响应。' }, { any: ['statusCode'], message: '请打印实际状态码。' }, { any: ['body'], message: '请读取响应正文。' }, { any: ['connectTimeout'], message: '请限制连接等待。' }, { any: ['timeout'], message: '请限制请求等待。' }, { any: ['stop'], message: '请在finally停止本机服务。' }],
    hints: ['创建动态端口HttpServer，配置/health处理器，响应长度使用UTF-8编码后字节数，写完关闭响应输出流。', '启动后从server.getAddress().getPort()拼接本机URI，分别设置connectTimeout和request.timeout。', 'send使用UTF-8字符串BodyHandler，打印statusCode与body；捕获三类异常，最后无论成功失败都stop(0)。'],
    explanation: '服务端和客户端都在本次程序中真实运行，状态码和正文来自实际响应；超时与中断另行处理，finally释放临时服务。', stdin: ''
  }
};
