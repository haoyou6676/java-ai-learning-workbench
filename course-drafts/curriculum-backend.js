export default [
  {
    "number": 29,
    "title": "数据库与JDBC",
    "stage": 6,
    "summary": "从关系表、SQL与索引，到Java 17+的参数化访问、事务和连接池；SQL以PostgreSQL为例。",
    "sources": [
      {
        "title": "PostgreSQL：约束",
        "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
      },
      {
        "title": "PostgreSQL：索引",
        "url": "https://www.postgresql.org/docs/current/indexes-intro.html"
      },
      {
        "title": "Java 17 PreparedStatement",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/PreparedStatement.html"
      },
      {
        "title": "PostgreSQL：事务",
        "url": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
      }
    ],
    "lessons": [
      {
        "title": "把任务放进有关系的表",
        "objective": "区分行、主键、外键，写出关联查询并解释索引代价。",
        "paragraphs": [
          "表像有规则的电子表格：一行代表一个任务，一列保存一种属性。主键让标题相同的任务仍能被准确找到；外键把任务指向用户表，数据库会拒绝不存在的用户编号，帮助所有写入入口共同守住关系。",
          "查询不是按存储位置拿第几行，而是描述想要哪些记录。用WHERE筛选用户，用JOIN补上用户名，再用ORDER BY明确排序。没有排序时结果顺序没有保证；只靠今天碰巧看到的顺序，明天分页就可能重复。",
          "索引像书末的检索表，常能减少查找记录的工作，却要占空间并在写入时维护。先观察常见过滤与排序，再考虑相应索引；小表即使建立索引也可能顺序扫描，应通过执行计划验证实际选择。"
        ],
        "example": "CREATE TABLE app_user (\n  id BIGINT PRIMARY KEY,\n  name VARCHAR(40) NOT NULL\n);\nCREATE TABLE task (\n  id BIGINT PRIMARY KEY,\n  owner_id BIGINT NOT NULL REFERENCES app_user(id),\n  title VARCHAR(100) NOT NULL\n);\nINSERT INTO app_user VALUES (1, '小林');\nINSERT INTO task VALUES (10, 1, '学习SQL');\nCREATE INDEX idx_task_owner ON task(owner_id);\nSELECT t.id, t.title, u.name\nFROM task t JOIN app_user u ON t.owner_id = u.id\nWHERE t.owner_id = 1 ORDER BY t.id;",
        "exampleNote": "在全新的PostgreSQL练习数据库执行；不要在已有同名业务表上运行。查询返回编号10的任务及小林，索引不会改变查询含义。",
        "quiz": {
          "question": "外键task.owner_id主要保护什么？",
          "choices": [
            "任务标题必须唯一",
            "引用的用户确实存在",
            "所有查询都按编号排序"
          ],
          "answer": 1,
          "explanation": "外键约束引用关系；标题唯一和排序需要各自的约束或SQL。"
        },
        "practice": {
          "title": "查指定用户",
          "description": "只查询用户2的任务。",
          "template": "SELECT id, title FROM task WHERE owner_id = ___ ORDER BY id;",
          "answers": [
            "2"
          ],
          "explanation": "筛选值是用户编号2；不要把列名或整条WHERE填进空格。"
        },
        "check": {
          "title": "建立关联",
          "description": "让任务与其所属用户匹配。",
          "template": "SELECT t.title, u.name FROM task t JOIN app_user u ON t.owner_id = ___;",
          "answers": [
            "u.id"
          ],
          "explanation": "任务外键对应用户主键；t.id是任务自身编号，不能代替用户编号。"
        },
        "lab": {
          "title": "观察约束与执行计划",
          "steps": [
            "在独立练习库创建示例两张表并插入数据。",
            "尝试插入owner_id为999的新任务，记录外键错误。",
            "执行EXPLAIN SELECT * FROM task WHERE owner_id = 1，比较有无索引时的计划。"
          ],
          "verify": "合法关联查询返回一行，非法用户引用被拒绝；能说明小表不走索引也可能合理。"
        },
        "takeaway": "关系由约束守护，查询由SQL描述，索引需要按真实访问方式验证。"
      },
      {
        "title": "用PreparedStatement安全传值",
        "objective": "使用参数绑定查询，正确释放连接、语句和结果集。",
        "paragraphs": [
          "Java通过数据库驱动建立连接，JDBC提供统一的操作接口。把用户输入直接拼进SQL，会让引号等字符改变语句结构；PreparedStatement先确定SQL骨架，再把输入作为参数值传入，两者的角色因此分开。",
          "问号代表一个值，从一开始给参数编号。setString与setLong告诉驱动值的类型，executeQuery得到结果集，next移动到下一行。表名和排序方向不是普通值，不能拿问号替代，应由程序从允许列表里选择。",
          "连接和查询结果都占用资源，try-with-resources会在成功或异常时按逆序关闭。密码从环境提供，避免写进源码；日志也不要打印完整凭据。这里使用直接连接理解流程，正式Web项目通常借助连接池复用连接。"
        ],
        "example": "import java.sql.*;\nclass FindTask {\n  public static void main(String[] args) throws SQLException {\n    String sql = \"SELECT id, title FROM task WHERE owner_id = ?\";\n    try (Connection c = DriverManager.getConnection(\n        System.getenv(\"DB_URL\"), System.getenv(\"DB_USER\"),\n        System.getenv(\"DB_PASSWORD\"));\n        PreparedStatement p = c.prepareStatement(sql)) {\n      p.setLong(1, 1L);\n      try (ResultSet r = p.executeQuery()) {\n        while (r.next()) {\n          System.out.println(r.getLong(\"id\") + \": \" + r.getString(\"title\"));\n        }\n      }\n    }\n  }\n}",
        "exampleNote": "保存为FindTask.java，使用Java 17或更高版本，运行类路径加入PostgreSQL JDBC驱动并配置DB_URL、DB_USER、DB_PASSWORD。前课表存在时输出用户1的任务。",
        "quiz": {
          "question": "哪个内容适合用问号参数绑定？",
          "choices": [
            "用户提交的任务标题",
            "任意表名",
            "ASC或DESC关键字"
          ],
          "answer": 0,
          "explanation": "参数绑定用于数据值；SQL结构应固定或由允许列表决定。"
        },
        "practice": {
          "title": "绑定第二个参数",
          "description": "SQL为title = ? AND owner_id = ?，给用户编号绑定位置。",
          "template": "p.setLong(___, ownerId);",
          "answers": [
            "2"
          ],
          "explanation": "参数位置按问号出现顺序从1开始，不是从0开始。"
        },
        "check": {
          "title": "关闭资源",
          "description": "填入让连接自动关闭的Java语法关键字。",
          "template": "___ (Connection c = dataSource.getConnection()) {\n  System.out.println(c.isValid(2));\n}",
          "answers": [
            "try"
          ],
          "explanation": "try-with-resources适用于实现AutoCloseable的资源；普通花括号不会自动归还连接。"
        },
        "lab": {
          "title": "验证标题只是数据",
          "steps": [
            "给任务表增加标题含单引号的任务。",
            "把查询改为WHERE title = ?，用setString绑定完整标题。",
            "输入一个不存在但含SQL符号的标题，检查数据库记录数量。"
          ],
          "verify": "单引号标题能被正确查询；含SQL符号的输入不会改变查询结构或修改数据。"
        },
        "takeaway": "固定SQL结构、绑定数据值、自动关闭资源，是JDBC访问的基本顺序。"
      },
      {
        "title": "让事务与连接池各司其职",
        "objective": "理解提交、回滚与归还连接，在同一连接内组合写入。",
        "paragraphs": [
          "把任务移入归档时，更新任务和插入审计记录可能必须共同成功。事务把一组操作变为同一个提交单位；默认自动提交会让每条语句各自完成，因此需要先关闭自动提交，再在同一连接上执行相关操作。",
          "任何一步失败都应回滚，并把异常继续交给调用者处理，不能记录一句失败后假装成功。事务解决这一组写入的原子性，却不自动解决所有并发竞争；库存扣减仍需要条件更新、锁或合适隔离级别等具体设计。",
          "连接池保留少量已建立的连接，借用时获得一个逻辑连接，close通常表示归还池中。事务结束后恢复原有状态，避免下一位借用者继承设置；池大小需结合数据库承载能力，不能把每次请求都新建线程当成扩容。"
        ],
        "example": "void archive(javax.sql.DataSource ds, long id) throws java.sql.SQLException {\n  try (var c = ds.getConnection()) {\n    boolean old = c.getAutoCommit();\n    c.setAutoCommit(false);\n    try (var p = c.prepareStatement(\n        \"UPDATE task SET title = ? WHERE id = ?\")) {\n      p.setString(1, \"已归档\");\n      p.setLong(2, id);\n      if (p.executeUpdate() != 1) throw new java.sql.SQLException(\"任务不存在\");\n      c.commit();\n    } catch (java.sql.SQLException e) {\n      try { c.rollback(); } catch (java.sql.SQLException rollbackError) {\n        e.addSuppressed(rollbackError);\n      }\n      throw e;\n    } finally {\n      c.setAutoCommit(old);\n    }\n  }\n}",
        "exampleNote": "这是Java 17+服务类中的方法，ds由已配置的连接池提供。本片段只演示事务边界；多步归档需在commit前增加审计写入，并让其失败同样触发回滚。",
        "quiz": {
          "question": "同一业务事务的两条JDBC写入通常应使用什么？",
          "choices": [
            "两个随意新建的连接",
            "同一数据库连接",
            "两个独立线程且不等待"
          ],
          "answer": 1,
          "explanation": "JDBC本地事务绑定到连接；换连接不会自动加入原事务。"
        },
        "practice": {
          "title": "失败时撤销",
          "description": "补齐事务失败分支的操作。",
          "template": "catch (java.sql.SQLException e) {\n  c.___();\n  throw e;\n}",
          "answers": [
            "rollback"
          ],
          "explanation": "rollback撤销当前未提交事务；commit会把已完成部分保存下来。"
        },
        "check": {
          "title": "开始手动事务",
          "description": "关闭每条SQL的自动提交。",
          "template": "c.setAutoCommit(___);",
          "answers": [
            "false"
          ],
          "explanation": "false允许显式commit或rollback；true意味着语句通常各自提交。"
        },
        "lab": {
          "title": "观察一次提交和一次回滚",
          "steps": [
            "用Spring Boot已有DataSource或单独配置的连接池调用事务方法。",
            "在练习库增加审计表，事务内更新任务后插入审计记录。",
            "故意让审计插入违反约束，再查询任务标题和审计记录。"
          ],
          "verify": "成功时两处均更新，失败时两处均保持原样；连接在异常后仍能被再次借用。"
        },
        "takeaway": "事务负责一组写入的成败，连接池负责连接复用，两者不能互相替代。"
      }
    ]
  },
  {
    "number": 30,
    "title": "Web基础",
    "stage": 6,
    "summary": "读懂HTTP请求与响应，用REST、JSON、Cookie和Session解释浏览器与后端如何协作。",
    "sources": [
      {
        "title": "HTTP语义：RFC 9110",
        "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
      },
      {
        "title": "Cookie：RFC 6265",
        "url": "https://www.rfc-editor.org/rfc/rfc6265.html"
      },
      {
        "title": "Jakarta Servlet规范",
        "url": "https://jakarta.ee/specifications/servlet/"
      }
    ],
    "lessons": [
      {
        "title": "HTTP是一问一答的消息",
        "objective": "辨认方法、路径、请求头、状态码与响应体。",
        "paragraphs": [
          "浏览器访问任务列表时，先向服务器发送请求，服务器再给出响应。请求方法说明操作意图，路径定位资源，请求头描述内容类型等信息；响应状态码概括处理结果，响应体才装实际的数据或错误说明。",
          "GET用于获取表示，POST常用于创建或提交操作。读取列表不应顺手修改任务，否则浏览器预取或重试都可能产生意外。HTTP的无状态含义是单次请求应有足够上下文，并不是服务器绝对不能保存任何用户数据。",
          "状态码是客户端可据以行动的契约：成功、输入错误、身份问题和服务故障应区分。不要把所有失败都包装成200，否则调用方可能把失败当成成功；也不要在错误响应里泄露数据库密码或服务器内部路径。"
        ],
        "example": "GET /api/tasks?done=false HTTP/1.1\nHost: localhost:8080\nAccept: application/json\nUser-Agent: learning-client\n\nHTTP/1.1 200 OK\nContent-Type: application/json\nCache-Control: no-store\n\n[\n  {\"id\": 1, \"title\": \"学习HTTP\", \"done\": false}\n]",
        "exampleNote": "这是请求与响应的文本示意，空行分隔头部和消息体，不是粘贴进Java运行的程序。真实本地服务启动后可用开发者工具查看对应字段。",
        "quiz": {
          "question": "请求头Accept: application/json表达什么？",
          "choices": [
            "请求体一定是JSON",
            "客户端希望接收JSON响应",
            "服务器已经认证成功"
          ],
          "answer": 1,
          "explanation": "Accept协商响应表示；Content-Type才描述当前消息体类型。"
        },
        "practice": {
          "title": "说明JSON消息体",
          "description": "补齐发送JSON时的媒体类型。",
          "template": "Content-Type: ___",
          "answers": [
            "application/json"
          ],
          "explanation": "媒体类型让接收方选择JSON解析方式，不应填文件扩展名.json。"
        },
        "check": {
          "title": "表达资源不存在",
          "description": "已认证用户查询一个不存在的任务，填常用状态码。",
          "template": "HTTP/1.1 ___ Not Found",
          "answers": [
            "404"
          ],
          "explanation": "404表示目标资源不可用；500意味着服务器内部处理出错。"
        },
        "lab": {
          "title": "查看真实网络消息",
          "steps": [
            "启动前面或下一章的本地Web服务，在浏览器打开网络面板。",
            "发起一次成功查询和一次不存在路径的请求。",
            "记录方法、完整URL、状态码以及Content-Type。"
          ],
          "verify": "能在两次消息中定位请求与响应边界，并解释200与404的差别。"
        },
        "takeaway": "先读方法、路径和状态码，再读消息体，就能理解多数HTTP交互。"
      },
      {
        "title": "用REST与JSON约定任务接口",
        "objective": "把业务动作映射为资源操作，并区分JSON与Java对象。",
        "paragraphs": [
          "REST接口通常围绕资源命名：任务集合使用/api/tasks，某个任务使用/api/tasks/7。方法承载动作，GET读取、POST创建、PUT替换、DELETE删除；PATCH表示部分修改时，也要明确缺少字段和显式空值分别如何解释。",
          "JSON是一种交换文本，不是Java对象本身。对象字段名要用双引号，数组保存多个值，数字和布尔值不需要引号。后端把Java数据序列化为JSON，收到请求时再反序列化；字段类型不匹配时应返回清楚的输入错误。",
          "幂等表示同一请求重复执行后，目标状态与执行一次相同，不表示每次响应字节都完全一样。删除任务多次可能先返回204后返回404，但任务都已不存在；创建请求若被重试，仍需业务编号或幂等键防止重复创建。"
        ],
        "example": "POST /api/tasks HTTP/1.1\nHost: localhost:8080\nContent-Type: application/json\nAccept: application/json\n\n{\"title\":\"读十页书\",\"done\":false}\n\nHTTP/1.1 201 Created\nContent-Type: application/json\nLocation: /api/tasks/7\n\n{\"id\":7,\"title\":\"读十页书\",\"done\":false}",
        "exampleNote": "此处定义接口契约而非提供服务器实现；请求创建任务，响应以201和Location说明新资源位置。后续用Spring MVC实现这份契约。",
        "quiz": {
          "question": "下列哪段是合法JSON？",
          "choices": [
            "{title:'学习'}",
            "{\"title\":\"学习\",\"done\":false}",
            "{\"done\":False}"
          ],
          "answer": 1,
          "explanation": "JSON字段名与字符串使用双引号，布尔字面量是小写false。"
        },
        "practice": {
          "title": "读取一个任务",
          "description": "补齐读取任务7应采用的方法。",
          "template": "___ /api/tasks/7 HTTP/1.1",
          "answers": [
            "GET"
          ],
          "explanation": "GET表达读取；不要为了查询而使用有副作用的创建方法。"
        },
        "check": {
          "title": "创建成功的状态",
          "description": "补齐创建新任务后常用的状态码。",
          "template": "return ResponseEntity.status(___).body(createdTask);",
          "answers": [
            "201"
          ],
          "explanation": "201表示已创建；本题假设已正确提供新资源内容和位置。"
        },
        "lab": {
          "title": "先写接口契约",
          "steps": [
            "在本地文档列出任务列表、详情、创建、修改、删除五个接口。",
            "为创建接口写合法JSON请求和201响应示例。",
            "为不存在任务、空标题分别指定状态码和错误字段。"
          ],
          "verify": "另一位学习者只读契约就能构造请求，并能判断成功与失败。"
        },
        "takeaway": "资源路径、HTTP方法、状态码和JSON结构共同构成接口契约。"
      },
      {
        "title": "Cookie带标识，Session存状态",
        "objective": "解释一次登录状态如何跨请求保留，并识别Cookie安全属性。",
        "paragraphs": [
          "登录后服务器可以创建会话，在服务器端记录用户编号，再把难以猜测的会话标识放进Cookie发给浏览器。浏览器后续按Cookie的域和路径规则带回标识，服务器据此找到状态；Cookie本身不应装用户明文密码。",
          "Session会过期，退出登录应使会话失效，登录成功通常应更新会话标识以降低会话固定风险。HttpOnly减少脚本读取Cookie的机会，Secure要求HTTPS发送，SameSite限制部分跨站携带场景，这些属性各自处理不同问题。",
          "浏览器自动附带Cookie也带来跨站请求伪造风险，敏感写入仍要考虑CSRF防护。跨域能否读取响应由CORS规则控制，身份是否可信由认证控制；不能因为配置了允许来源，就省去登录校验或用户资源归属校验。"
        ],
        "example": "import jakarta.servlet.http.HttpSession;\nimport org.springframework.web.bind.annotation.*;\n@RestController\nclass VisitController {\n  @GetMapping(\"/api/visits\")\n  int visits(HttpSession session) {\n    Integer old = (Integer) session.getAttribute(\"visits\");\n    int next = old == null ? 1 : old + 1;\n    session.setAttribute(\"visits\", next);\n    return next;\n  }\n}",
        "exampleNote": "这是Java 17+、Spring MVC练习项目的控制器文件，需Web依赖。浏览器同一会话依次看到1、2；GET计数仅为演示Session机制，实际读取接口不应承担业务修改。",
        "quiz": {
          "question": "Session方案中浏览器通常保存什么？",
          "choices": [
            "整个服务端用户对象",
            "可用于关联会话的标识",
            "所有用户密码"
          ],
          "answer": 1,
          "explanation": "业务会话状态通常在服务端，浏览器携带会话标识；标识本身也必须保密。"
        },
        "practice": {
          "title": "减少脚本读取",
          "description": "补齐让浏览器脚本不能直接读取会话Cookie的属性。",
          "template": "Set-Cookie: SID=random-token; Path=/; Secure; ___; SameSite=Lax",
          "answers": [
            "HttpOnly"
          ],
          "explanation": "HttpOnly约束脚本访问；Secure约束传输，不能互相替代。"
        },
        "check": {
          "title": "退出时失效",
          "description": "在服务端销毁当前HttpSession。",
          "template": "session.___();",
          "answers": [
            "invalidate"
          ],
          "explanation": "invalidate使会话失效；只删除一个普通属性不能保证登录状态全部清除。"
        },
        "lab": {
          "title": "观察会话标识",
          "steps": [
            "把示例加入本地Web项目，使用普通窗口连续请求两次。",
            "在开发者工具查看Set-Cookie与后续Cookie请求头。",
            "用无痕窗口请求相同地址，并比较计数与会话标识。"
          ],
          "verify": "普通窗口计数递增，无痕窗口从新会话开始；能指出标识与计数分别存在哪里。"
        },
        "takeaway": "Cookie负责携带会话标识，Session负责保存状态，安全属性与CSRF仍需分别处理。"
      }
    ]
  },
  {
    "number": 31,
    "title": "Spring与Spring Boot入门",
    "stage": 6,
    "summary": "理解IoC、构造器注入、自动配置与外部配置；示例采用Java 17+，使用Initializr当前稳定且与JDK兼容的版本，高版本须核对依赖要求。",
    "sources": [
      {
        "title": "Spring：依赖注入",
        "url": "https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html"
      },
      {
        "title": "Spring Boot系统要求",
        "url": "https://docs.spring.io/spring-boot/system-requirements.html"
      },
      {
        "title": "Spring Boot外部配置",
        "url": "https://docs.spring.io/spring-boot/reference/features/external-config.html"
      },
      {
        "title": "Spring REST入门",
        "url": "https://spring.io/guides/gs/rest-service/"
      }
    ],
    "lessons": [
      {
        "title": "从自己new到构造器注入",
        "objective": "说明Bean与IoC容器如何协作，使用构造器表达依赖。",
        "paragraphs": [
          "普通Java里，任务服务可能自己new一个仓库；换仓库时服务代码也跟着变。IoC把对象创建和组装交给容器管理，服务只声明自己需要什么。被容器管理的对象称为Bean，依赖注入是容器提供所需对象的过程。",
          "构造器把必需依赖列在对象入口处，缺少仓库就无法正常创建服务。这样在测试里也能传入一个明确准备的仓库。不要把所有东西都改成静态全局变量，静态调用会隐藏依赖，也让不同测试之间容易互相影响。",
          "组件扫描只在指定包范围查找组件，常把启动类放在应用根包以包含子包。若同一类型存在多个Bean，容器可能无法确定注入谁，需要明确选择；报错时先检查包位置、注解与候选数量，而不是到处补new。"
        ],
        "example": "import org.springframework.stereotype.*;\n@Repository\nclass TaskStore {\n  String findTitle(long id) {\n    return \"任务\" + id;\n  }\n}\n@Service\nclass TaskService {\n  private final TaskStore store;\n  TaskService(TaskStore store) {\n    this.store = store;\n  }\n  String title(long id) {\n    return store.findTitle(id);\n  }\n}",
        "exampleNote": "放在Java 17+的Spring Boot应用根包或子包内；示例是演示注入的两个包可见类，TaskStore暂不访问数据库。单一构造器可由Spring自动用于注入。",
        "quiz": {
          "question": "构造器注入的直接价值是什么？",
          "choices": [
            "把必需依赖显式列出来",
            "让对象永远不占内存",
            "让数据库不再需要连接"
          ],
          "answer": 0,
          "explanation": "它表达对象建立所需条件；容器组装不会消除真实资源成本。"
        },
        "practice": {
          "title": "声明服务组件",
          "description": "让容器扫描时识别业务服务。",
          "template": "@___\nclass ReportService {\n  ReportService(TaskStore store) {}\n}",
          "answers": [
            "Service"
          ],
          "explanation": "@Service用于标记服务组件；还需位于扫描范围，注解不是任意包的全局注册。"
        },
        "check": {
          "title": "用构造器接收依赖",
          "description": "补齐构造器名称。",
          "template": "class NoticeService {\n  NoticeServiceStore store;\n  ___(NoticeServiceStore store) { this.store = store; }\n}",
          "answers": [
            "NoticeService"
          ],
          "explanation": "构造器与类同名且没有返回类型；写void会变成普通方法。"
        },
        "lab": {
          "title": "观察容器组装",
          "steps": [
            "把示例类放到Spring Boot启动类所在包下。",
            "在CommandLineRunner中通过构造器或@Bean参数接收TaskService并输出title(3)。",
            "临时移除TaskStore的@Repository，重新启动并阅读缺少Bean的错误。"
          ],
          "verify": "完整配置输出任务3；缺失仓库时启动失败，能说明依赖链而非盲目补注解。"
        },
        "takeaway": "容器创建并组装Bean，构造器让对象所需依赖清楚可见。"
      },
      {
        "title": "启动一个最小Boot接口",
        "objective": "创建与当前JDK兼容的Boot项目，解释启动类和自动配置。",
        "paragraphs": [
          "Spring Boot在Spring之上提供依赖组合、自动配置和启动约定。通过Initializr选择当前稳定版本及相容JDK，加入Spring Web即可开始。本课程语法以Java十七为下限，更高JDK或框架版本仍应先核对官方系统要求。",
          "启动类调用SpringApplication.run，容器据依赖与配置决定需要哪些Bean。Web依赖使应用具备处理HTTP请求的基础，控制器注解把方法映射到路径；自动配置依赖条件判断，不是框架猜懂了全部业务需求。",
          "先确认一个最小接口能启动，再逐步增加数据库和安全依赖。端口被占用、类放在扫描范围之外、依赖下载失败是不同问题；按启动日志找到首个原因，比复制一整份陌生配置更容易定位并理解错误。"
        ],
        "example": "import org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\nimport org.springframework.web.bind.annotation.*;\n@SpringBootApplication\n@RestController\npublic class LearningApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(LearningApplication.class, args);\n  }\n  @GetMapping(\"/hello\")\n  public String hello() {\n    return \"你好，Java\";\n  }\n}",
        "exampleNote": "使用Initializr生成的Maven工程及其依赖管理，将代码保存为根包下LearningApplication.java并补package声明。Java 17+运行后，本地GET /hello返回文字；本网站不启动该服务。",
        "quiz": {
          "question": "@GetMapping(\"/hello\")主要决定什么？",
          "choices": [
            "数据库表名",
            "哪个GET路径调用此方法",
            "JDK安装目录"
          ],
          "answer": 1,
          "explanation": "映射注解参与HTTP路由，不能替代环境或数据库配置。"
        },
        "practice": {
          "title": "启动容器",
          "description": "补齐Boot启动调用的方法名。",
          "template": "SpringApplication.___(LearningApplication.class, args);",
          "answers": [
            "run"
          ],
          "explanation": "run创建并运行应用上下文；main只是Java入口名称。"
        },
        "check": {
          "title": "返回REST数据",
          "description": "标注类中方法默认把返回值写入响应体。",
          "template": "@___\nclass PingController {\n  @GetMapping(\"/ping\") String ping() { return \"pong\"; }\n}",
          "answers": [
            "RestController"
          ],
          "explanation": "@RestController包含响应体语义；仅@Controller通常涉及视图解析。"
        },
        "lab": {
          "title": "完成第一次接口往返",
          "steps": [
            "在start.spring.io选择当前稳定Boot、Java 17或兼容高版本与Spring Web，下载Maven项目。",
            "加入示例并在终端运行./mvnw spring-boot:run，Windows使用.\\mvnw.cmd。",
            "请求http://localhost:8080/hello，再请求一个不存在的路径。"
          ],
          "verify": "合法路径返回你好，Java，不存在路径产生404；能在日志中找到服务实际监听的端口。"
        },
        "takeaway": "先跑通一个入口与一个路由，再借助自动配置逐步扩展应用。"
      },
      {
        "title": "把环境差异放进配置",
        "objective": "区分代码、普通配置与秘密，使用类型化配置和环境变量。",
        "paragraphs": [
          "同一份程序在自己电脑和服务器上可能使用不同端口、数据库地址和凭据。把这些差异放在外部配置里，就能保留同一构建产物。普通默认值可随项目保存，密码和访问令牌应从运行环境或秘密管理系统提供。",
          "类型化配置把同一业务前缀的值组织在一起，例如任务列表的默认页大小。Spring根据属性名绑定字段，启用扫描后可注入使用。配置成功不代表值合理，页大小、超时等边界仍需校验，错误值最好在启动阶段被发现。",
          "配置有优先级，环境变量或命令行参数可能覆盖文件中的值。排查时确认实际激活的环境与最终值来源，但不要打印秘密内容。开发配置与生产配置应分别审阅；把密码换成变量名只是入口设计，仍要保护提供变量的环境。"
        ],
        "example": "// application.properties\nserver.port=8080\napp.page-size=20\nspring.datasource.password=${DB_PASSWORD}\n\n// Java文件：PageSettings.java\nimport org.springframework.boot.context.properties.ConfigurationProperties;\n@ConfigurationProperties(prefix = \"app\")\npublic record PageSettings(int pageSize) {}\n\n// 启动类需同时添加以下注解\n// @ConfigurationPropertiesScan\n// 然后可通过构造器注入PageSettings",
        "exampleNote": "上下两部分分别放入resources/application.properties和同根包Java文件，启动类导入并添加@ConfigurationPropertiesScan。数据库属性仅在有数据库依赖时使用；生产秘密不提交到仓库。",
        "quiz": {
          "question": "数据库密码最适合放在哪里？",
          "choices": [
            "公开Git仓库的常量",
            "页面HTML注释",
            "受保护的运行环境或秘密管理服务"
          ],
          "answer": 2,
          "explanation": "秘密应按环境注入并控制访问，源码和前端都不适合承载后端凭据。"
        },
        "practice": {
          "title": "读取环境秘密",
          "description": "补齐Spring属性占位符引用的环境变量名。",
          "template": "spring.datasource.password=${___}",
          "answers": [
            "DB_PASSWORD"
          ],
          "explanation": "名字需与运行环境提供的变量一致；不能把真实密码填回源码。"
        },
        "check": {
          "title": "绑定配置前缀",
          "description": "把app.page-size绑定到当前配置对象。",
          "template": "@ConfigurationProperties(prefix = \"___\")\nrecord PageSettings(int pageSize) {}",
          "answers": [
            "app"
          ],
          "explanation": "前缀是app，剩余page-size对应pageSize；不应把完整属性名当成前缀。"
        },
        "lab": {
          "title": "覆盖端口并核对来源",
          "steps": [
            "保留文件端口8080，启动时通过--server.port=8081覆盖它。",
            "访问8081的/hello并确认8080不是本次应用端口。",
            "添加PageSettings并读取pageSize，再修改app.page-size重启观察。"
          ],
          "verify": "相同代码可通过外部配置改变端口和页大小，仓库中没有真实秘密。"
        },
        "takeaway": "代码承载行为，外部配置承载环境差异，秘密要有受保护的来源。"
      }
    ]
  },
  {
    "number": 32,
    "title": "开发Web接口",
    "stage": 6,
    "summary": "实现路由、参数、输入校验、错误响应、分页与上传；片段运行于前章Java 17+的Spring MVC项目。",
    "sources": [
      {
        "title": "Spring MVC参数校验",
        "url": "https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html"
      },
      {
        "title": "Spring MVC异常处理",
        "url": "https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-exceptionhandler.html"
      },
      {
        "title": "Spring MVC Multipart",
        "url": "https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/multipart-forms.html"
      }
    ],
    "lessons": [
      {
        "title": "让路由和参数各有位置",
        "objective": "分别处理路径参数、查询参数和JSON请求体。",
        "paragraphs": [
          "接口中的任务编号适合放在路径里，如/tasks/8；筛选条件和页码适合放在问号后面；新任务的多个字段适合装进JSON请求体。三种位置承担不同角色，明确约定能让调用者直观看懂如何构造请求。",
          "Spring用@PathVariable读取路径变量，用@RequestParam读取查询参数，用@RequestBody把JSON转成Java数据对象。显式写参数名称可以减少对编译选项的依赖；转换失败时应按输入错误处理，不要用零偷偷代替非法编号。",
          "控制器负责接收协议数据并调用业务服务，业务规则尽量集中在服务层。返回对象会交由消息转换器序列化，数据库实体不必直接暴露；单独的响应数据可以防止以后给实体增加密码字段时意外发送给客户端。"
        ],
        "example": "import org.springframework.web.bind.annotation.*;\n@RestController\n@RequestMapping(\"/api/tasks\")\nclass TaskController {\n  record TaskView(long id, String title, boolean done) {}\n  record CreateTask(String title) {}\n  @GetMapping(\"/{id}\")\n  TaskView one(@PathVariable(\"id\") long id) {\n    return new TaskView(id, \"示例任务\", false);\n  }\n  @GetMapping\n  String list(@RequestParam(name=\"done\", defaultValue=\"false\") boolean done) {\n    return \"筛选完成状态：\" + done;\n  }\n  @PostMapping\n  TaskView create(@RequestBody CreateTask input) {\n    return new TaskView(1, input.title(), false);\n  }\n}",
        "exampleNote": "在Spring MVC项目的TaskController.java内使用，示例数据尚未持久化；GET /api/tasks/8返回id为8的JSON。创建接口此处仅演示绑定，下一课再加校验和201状态。",
        "quiz": {
          "question": "哪个参数最适合表示/api/tasks/8中的8？",
          "choices": [
            "@RequestBody",
            "@PathVariable",
            "@RequestHeader"
          ],
          "answer": 1,
          "explanation": "8是路径模板的一部分；查询字符串使用@RequestParam。"
        },
        "practice": {
          "title": "读取筛选条件",
          "description": "从?done=true读取布尔值。",
          "template": "String list(@___(name=\"done\") boolean done) { return \"ok\"; }",
          "answers": [
            "RequestParam"
          ],
          "explanation": "查询参数来自URL问号之后；@RequestBody处理消息体。"
        },
        "check": {
          "title": "绑定JSON",
          "description": "将JSON创建请求转换为CreateTask。",
          "template": "TaskView create(@___ CreateTask input) { return service.create(input); }",
          "answers": [
            "RequestBody"
          ],
          "explanation": "@RequestBody启用消息体反序列化；路径变量不能承载整个JSON对象。"
        },
        "lab": {
          "title": "请求三种参数入口",
          "steps": [
            "把示例放入前章项目并启动。",
            "分别请求GET /api/tasks/8和GET /api/tasks?done=true。",
            "通过本地HTTP客户端发送JSON创建请求，观察返回字段。"
          ],
          "verify": "能把每个输入值追踪到对应注解；发送非法布尔值时得到输入错误而非默认成功。"
        },
        "takeaway": "参数位置先由接口契约确定，再选择对应的Spring绑定注解。"
      },
      {
        "title": "校验输入并统一错误",
        "objective": "通过Bean Validation拒绝空标题，让错误保留合适状态码。",
        "paragraphs": [
          "客户端可以绕过网页表单，所以输入校验必须在后端执行。给请求对象的标题添加@NotBlank能够拒绝空串和纯空白，@Size限制长度；控制器参数上的@Valid触发对象校验，项目还需加入Validation依赖。",
          "校验注解回答字段是否合法，业务服务还要回答当前用户能否完成操作。例如标题合法但任务不存在，应该返回不存在的错误；不要用同一个异常吞掉所有原因，也不要把堆栈信息直接当成用户可见说明。",
          "用@RestControllerAdvice集中处理跨控制器的错误，可以保持响应结构一致。只捕获确实理解的异常，并保留状态语义。对象字段校验与方法参数约束可能产生不同异常，需要根据实际签名覆盖对应类型，不能假设一条处理器包办全部错误。"
        ],
        "example": "import jakarta.validation.Valid;\nimport jakarta.validation.constraints.*;\nimport org.springframework.web.bind.annotation.*;\nimport org.springframework.http.*;\nrecord NewTask(@NotBlank @Size(max=100) String title) {}\n@RestController\nclass ValidTaskController {\n  @PostMapping(\"/api/validated-tasks\")\n  ResponseEntity<NewTask> create(@Valid @RequestBody NewTask input) {\n    return ResponseEntity.status(201).body(input);\n  }\n}\n@RestControllerAdvice\nclass InputErrors {\n  @ExceptionHandler(org.springframework.web.bind.MethodArgumentNotValidException.class)\n  ResponseEntity<ProblemDetail> invalid() {\n    var problem = ProblemDetail.forStatusAndDetail(\n        HttpStatus.BAD_REQUEST, \"标题必须有内容且不超过100字\");\n    return ResponseEntity.badRequest().body(problem);\n  }\n}",
        "exampleNote": "在Boot项目加入Validation依赖，按类名拆分或保留包可见类，并导入缺少类型。示例只处理该对象校验场景；直接参数约束还需处理HandlerMethodValidationException。",
        "quiz": {
          "question": "为什么后端仍要校验已经过表单校验的标题？",
          "choices": [
            "任何客户端都能直接发送HTTP请求",
            "Java禁止空字符串",
            "表单会自动给数据库加约束"
          ],
          "answer": 0,
          "explanation": "后端是信任边界，客户端校验只改善交互，不能保证输入可信。"
        },
        "practice": {
          "title": "触发对象校验",
          "description": "补齐对请求对象的校验注解。",
          "template": "ResponseEntity<?> create(@___ @RequestBody NewTask input) { return service.create(input); }",
          "answers": [
            "Valid"
          ],
          "explanation": "jakarta.validation.Valid触发对象约束检查；还需实际验证器依赖。"
        },
        "check": {
          "title": "拒绝纯空白标题",
          "description": "给字符串添加同时拒绝null、空串和纯空白的约束。",
          "template": "record TaskInput(@___ String title) {}",
          "answers": [
            "NotBlank"
          ],
          "explanation": "NotNull仅拒绝null，不能拒绝空格组成的标题。"
        },
        "lab": {
          "title": "核对错误契约",
          "steps": [
            "加入Validation依赖和示例控制器。",
            "依次发送正常标题、空标题、超过100字符的标题。",
            "观察状态码和错误体，确认没有堆栈与数据库凭据。"
          ],
          "verify": "合法请求为201，不合法标题为400并有稳定说明；服务端日志仍保留诊断线索。"
        },
        "takeaway": "在信任边界校验输入，用明确状态码和稳定错误结构回答失败。"
      },
      {
        "title": "分页与上传先定边界",
        "objective": "限制页大小与上传大小，理解稳定排序及文件名风险。",
        "paragraphs": [
          "一次返回全部任务会随着数据增长拖慢服务。分页先定义从零还是从一计页，再限制页大小，并用稳定排序保持重复请求的边界。排序字段相同时增加唯一编号作为次序；很大的偏移量仍可能昂贵，后续可改游标分页。",
          "上传通常使用multipart表单而不是普通JSON。服务器应限制请求体大小、文件数量和允许内容，并把上传文件放在受控位置。客户端提供的原始文件名并不可信，直接拼接路径可能覆盖文件或越出目录，不能当成存储名。",
          "本课先接受小文本附件并只返回大小，不保存用户文件，便于观察协议而不引入文件管理。真正保存时还需要生成服务端文件名、验证路径与内容、检查权限并安排清理；设置扩展名允许列表不能代替内容验证。"
        ],
        "example": "import org.springframework.web.bind.annotation.*;\nimport org.springframework.web.multipart.MultipartFile;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.http.HttpStatus;\n@RestController\nclass BoundsController {\n  @GetMapping(\"/api/page-info\")\n  String page(@RequestParam(name=\"page\", defaultValue=\"0\") int page,\n              @RequestParam(name=\"size\", defaultValue=\"20\") int size) {\n    if (page < 0 || size < 1 || size > 100)\n      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"分页越界\");\n    return \"page=\" + page + \",size=\" + size;\n  }\n  @PostMapping(\"/api/attachments\")\n  long upload(@RequestParam(\"file\") MultipartFile file) {\n    if (file.isEmpty() || file.getSize() > 1024)\n      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"附件需为1至1024字节\");\n    return file.getSize();\n  }\n}",
        "exampleNote": "加入Java 17+ Web项目，另配置spring.servlet.multipart.max-file-size=1KB及max-request-size=4KB。这里只展示边界并返回字节数，没有保存文件；生产还需校验内容、权限与存储策略。",
        "quiz": {
          "question": "分页排序只有created_at，两个任务时间相同会有什么问题？",
          "choices": [
            "JSON无法解析",
            "边界次序可能不稳定",
            "数据库必定拒绝查询"
          ],
          "answer": 1,
          "explanation": "增加id等唯一次序有助于稳定分页；并发变化仍需按一致性需求设计。"
        },
        "practice": {
          "title": "限制页大小",
          "description": "允许1到100的size，补齐上界。",
          "template": "if (size < 1 || size > ___) throw new IllegalArgumentException(\"页大小越界\");",
          "answers": [
            "100"
          ],
          "explanation": "服务端必须限制上界，客户端传入的size不能直接信任。"
        },
        "check": {
          "title": "服务端存储名称",
          "description": "用随机UUID生成名称，不采用上传者的原始路径。",
          "template": "String storageName = java.util.UUID.___().toString();",
          "answers": [
            "randomUUID"
          ],
          "explanation": "随机名称避免直接使用不可信文件名，但实际保存仍需路径和内容校验。"
        },
        "lab": {
          "title": "测试边界输入",
          "steps": [
            "请求page=0&size=20与size=1000，比较结果。",
            "在练习目录创建一个数百字节文本文件，使用HTTP客户端multipart上传。",
            "再上传超过配置限制的文件，观察状态码且检查没有文件写入磁盘。"
          ],
          "verify": "分页越界被拒绝，小文件返回大小，过大请求被限制；没有把原始文件名拼入路径。"
        },
        "takeaway": "分页和上传都需要服务端边界，稳定次序与可信存储必须明确设计。"
      }
    ]
  }
,
{
    "number": 33,
    "title": "数据库持久化",
    "stage": 6,
    "summary": "分别体验MyBatis和JPA的映射方式，在服务层确定事务边界；两条技术路线先分别练习，不在同一小项目里混用。",
    "sources": [
      {
        "title": "MyBatis映射文档",
        "url": "https://mybatis.org/mybatis-3/sqlmap-xml.html"
      },
      {
        "title": "MyBatis Boot集成与兼容要求",
        "url": "https://mybatis.org/spring-boot-starter/mybatis-spring-boot-autoconfigure/"
      },
      {
        "title": "Spring Data JPA事务",
        "url": "https://docs.spring.io/spring-data/jpa/reference/jpa/transactions.html"
      },
      {
        "title": "Spring事务注解",
        "url": "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html"
      }
    ],
    "lessons": [
      {
        "title": "MyBatis让SQL对应Java方法",
        "objective": "通过Mapper映射查询，区分绑定参数与文本替换。",
        "paragraphs": [
          "JDBC里需要重复创建语句、绑定参数并读取每个字段。MyBatis保留你编写的SQL，把接口方法与SQL关联，并将结果映射为Java数据。它减少重复操作，却不会自动替你设计表结构、索引或正确的查询条件。",
          "井号大括号形式的参数会按值绑定，美元大括号形式则是拼接文本。用户输入应使用参数绑定；动态排序如果确有需要，应从有限字段名中选择，不能把客户端传来的字符串直接替换进SQL结构。",
          "Mapper接口需要被框架扫描或标注@Mapper，数据库连接仍由DataSource提供。列名与Java属性不同就显式起别名或写映射，查询后拿不到值时先对照两边名称。加入Starter前要核对它与所选Boot、JDK的兼容关系。"
        ],
        "example": "import org.apache.ibatis.annotations.*;\nclass TaskRow {\n  public long id;\n  public long ownerId;\n  public String title;\n}\n@Mapper\ninterface TaskMapper {\n  @Select(\"SELECT id, owner_id AS ownerId, title FROM task WHERE id = #{id}\")\n  TaskRow find(@Param(\"id\") long id);\n  @Update(\"UPDATE task SET title = #{title} WHERE id = #{id}\")\n  int rename(@Param(\"id\") long id, @Param(\"title\") String title);\n}",
        "exampleNote": "这是Java 17+、匹配Boot版本的MyBatis Starter项目片段，表沿用第29章；TaskRow和TaskMapper放在扫描包内。rename返回影响行数，0表示没有匹配任务，并非自动创建。",
        "quiz": {
          "question": "MyBatis处理用户提交的title应该选择什么？",
          "choices": [
            "${title}文本替换",
            "#{title}参数绑定",
            "直接拼接单引号和title"
          ],
          "answer": 1,
          "explanation": "#{title}让值作为参数传给驱动；文本替换会把输入混入SQL结构。"
        },
        "practice": {
          "title": "绑定查询编号",
          "description": "补齐MyBatis参数表达式中的参数名。",
          "template": "@Select(\"SELECT id, title FROM task WHERE id = #{___}\")\nTaskRow find(@Param(\"id\") long id);",
          "answers": [
            "id"
          ],
          "explanation": "参数名与@Param一致；这里需要值绑定，不是替换列名。"
        },
        "check": {
          "title": "明确列名映射",
          "description": "数据库列owner_id映射到Java字段ownerId。",
          "template": "SELECT owner_id AS ___ FROM task",
          "answers": [
            "ownerId"
          ],
          "explanation": "显式别名与Java属性一致，避免依赖未说明的全局命名转换设置。"
        },
        "lab": {
          "title": "观察映射与影响行数",
          "steps": [
            "在独立Boot练习项目加入兼容的MyBatis Starter、数据库驱动及DataSource配置。",
            "添加示例Mapper，通过服务调用find读取已存在任务。",
            "调用rename更新一个存在编号和一个不存在编号，并比较返回值。"
          ],
          "verify": "查询字段正确映射，更新分别返回1与0；带引号标题仍能按普通值保存。"
        },
        "takeaway": "MyBatis保留SQL控制权，用明确映射和参数绑定减少JDBC重复代码。"
      },
      {
        "title": "JPA把实体映射到表",
        "objective": "识别实体主键与Repository，理解持久化不等于无需SQL。",
        "paragraphs": [
          "JPA使用实体描述Java对象与关系表的映射，Spring Data再按仓库接口提供常见增删查改。实体需要主键，通常保留无参数构造器给框架创建对象。它是持久化模型，不应为了省事把所有字段直接当成对外响应。",
          "调用save不等于立刻看到数据库每一条SQL，框架可能在刷新或提交时执行写入。读取关联对象还可能产生额外查询，因此需要观察SQL数量，避免循环访问关系形成大量小查询；抽象没有消除数据库成本。",
          "练习可以使用H2与自动建表减少安装步骤，真实环境应通过受审阅的迁移脚本控制结构。不要把自动删除重建表的配置带到有价值的数据上。实体变化、数据库结构和部署顺序需要一起考虑，而不是只改一个字段。"
        ],
        "example": "import jakarta.persistence.*;\nimport org.springframework.data.jpa.repository.JpaRepository;\n@Entity\n@Table(name=\"learning_task\")\nclass LearningTask {\n  @Id @GeneratedValue(strategy=GenerationType.IDENTITY)\n  private Long id;\n  @Column(nullable=false, length=100)\n  private String title;\n  protected LearningTask() {}\n  LearningTask(String title) { this.title = title; }\n  public Long getId() { return id; }\n  public String getTitle() { return title; }\n  public void rename(String title) { this.title = title; }\n}\ninterface LearningTaskRepository extends JpaRepository<LearningTask, Long> {\n  java.util.List<LearningTask> findByTitle(String title);\n}",
        "exampleNote": "放入Java 17+的独立Spring Data JPA项目，加入H2或目标数据库驱动并配置DataSource。实体与仓库都在扫描包内；findByTitle由属性名生成查询，不依赖网页执行。",
        "quiz": {
          "question": "为什么实体需要@Id？",
          "choices": [
            "让JPA识别持久化对象的身份",
            "让所有字段都加密",
            "让查询永远只需一条SQL"
          ],
          "answer": 0,
          "explanation": "主键关联对象身份与数据库行；加密和查询数量需要单独设计。"
        },
        "practice": {
          "title": "声明实体",
          "description": "标注一个需要JPA管理的持久化类。",
          "template": "@___\nclass Book {\n  @Id Long id;\n  protected Book() {}\n}",
          "answers": [
            "Entity"
          ],
          "explanation": "@Entity启用实体映射；它仍需要主键和符合要求的构造方式。"
        },
        "check": {
          "title": "按实体属性查找",
          "description": "LearningTask有title属性，补齐仓库查询方法名称。",
          "template": "java.util.List<LearningTask> findBy___(String title);",
          "answers": [
            "Title"
          ],
          "explanation": "派生查询依据Java属性名构造，不是随意拼写数据库表名。"
        },
        "lab": {
          "title": "持久化一个对象",
          "steps": [
            "创建含Web、Spring Data JPA和H2的Java 17+练习项目。",
            "在独立内存数据库配置下加入实体与仓库，保存学习JPA这一任务。",
            "按标题查回并观察SQL日志，关闭应用后再次启动检查内存库生命周期。"
          ],
          "verify": "能保存并按标题查询；理解内存库关闭后数据消失是配置特性，不代表save没有工作。"
        },
        "takeaway": "JPA用实体与仓库表达持久化，表结构、SQL成本和对外数据仍需主动管理。"
      },
      {
        "title": "把事务放在业务动作边界",
        "objective": "通过Spring托管服务组合多次写入，解释回滚规则与代理调用。",
        "paragraphs": [
          "一次业务动作可能同时修改任务和记录操作日志，仓库方法各自成功还不够。服务方法上的@Transactional让相关数据库访问参与同一事务，调用正常返回时提交，符合回滚规则的异常出现时回滚，业务边界因此集中。",
          "Spring默认常见回滚规则针对运行时异常与错误，受检异常可通过rollbackFor明确指定。把异常捕获后不再抛出，可能让事务被当作成功完成；想返回友好错误应在合适上层转换，而不是在事务内悄悄吞掉失败。",
          "通常事务通过代理拦截外部调用，同一个对象内部直接调用自己的事务方法可能绕过代理。用受容器管理的服务接收调用，并测试真正的失败路径。数据库事务也不能撤销已经发出的邮件或远程HTTP请求，那些副作用需要额外协调。"
        ],
        "example": "import org.springframework.stereotype.Service;\nimport org.springframework.transaction.annotation.Transactional;\n@Service\nclass RenameTaskService {\n  private final LearningTaskRepository tasks;\n  RenameTaskService(LearningTaskRepository tasks) {\n    this.tasks = tasks;\n  }\n  @Transactional\n  public void rename(long id, String title) {\n    var task = tasks.findById(id).orElseThrow();\n    task.rename(title);\n    if (title.length() > 100) {\n      throw new IllegalArgumentException(\"标题过长\");\n    }\n    // 已托管实体的变化在事务刷新时写入\n  }\n}",
        "exampleNote": "沿用上一课实体与仓库；这里故意在修改后检验长度来观察回滚，真实业务应尽早校验。通过注入的RenameTaskService从外部调用，别在new对象或自调用上推断事务生效。",
        "quiz": {
          "question": "默认代理模式中哪种调用可能绕过事务拦截？",
          "choices": [
            "其他Bean调用注入的事务服务",
            "同一对象内部this调用自身事务方法",
            "控制器调用已注入的服务"
          ],
          "answer": 1,
          "explanation": "自调用未经过外部代理入口，不能仅凭注解存在就认定开启事务。"
        },
        "practice": {
          "title": "指定受检异常回滚",
          "description": "保存过程可能抛出IOException，也要求回滚。",
          "template": "@Transactional(rollbackFor = ___.class)\npublic void importTasks() throws java.io.IOException {}",
          "answers": [
            "java.io.IOException"
          ],
          "explanation": "显式列出需要回滚的受检异常；不应靠捕获后忽略异常实现成功。"
        },
        "check": {
          "title": "明确业务事务",
          "description": "为完成一个任务及写审计记录的服务方法添加事务注解。",
          "template": "@___\npublic void completeAndAudit(long id) {\n  tasks.complete(id);\n  audits.record(id);\n}",
          "answers": [
            "Transactional"
          ],
          "explanation": "同一业务动作需要统一事务边界，还要保证两个仓库使用参与该事务的数据源。"
        },
        "lab": {
          "title": "验证真正的回滚",
          "steps": [
            "先保存一个短标题任务，记下编号和原标题。",
            "从另一个Bean调用rename，分别传正常标题与超过100字符的标题。",
            "用新事务或新请求查询数据库，确认异常调用没有留下长标题。"
          ],
          "verify": "成功调用修改标题，失败调用保留上次已提交值；测试经过Spring托管服务入口。"
        },
        "takeaway": "业务事务要经过托管代理，并用真实失败路径确认提交与回滚。"
      }
    ]
  },
  {
    "number": 34,
    "title": "登录与权限",
    "stage": 6,
    "summary": "区分认证与授权，使用自适应密码哈希和Spring Security现代配置，保留CSRF并限定CORS来源。",
    "sources": [
      {
        "title": "Spring Security密码存储",
        "url": "https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html"
      },
      {
        "title": "Spring Security请求授权",
        "url": "https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html"
      },
      {
        "title": "Spring Security CSRF",
        "url": "https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html"
      },
      {
        "title": "Spring Security CORS",
        "url": "https://docs.spring.io/spring-security/reference/servlet/integrations/cors.html"
      }
    ],
    "lessons": [
      {
        "title": "密码保存为可调成本的哈希",
        "objective": "使用PasswordEncoder验证密码，区分哈希、加密和明文。",
        "paragraphs": [
          "登录时服务器需要判断输入是否匹配原密码，通常不需要恢复原文。自适应密码哈希把计算成本调高，并结合盐减缓离线猜测；数据库只保存编码结果。快速的通用摘要即使加盐，也不应直接代替专门密码算法。",
          "PasswordEncoder的encode生成保存值，matches比较用户输入与保存值。带随机盐的算法对同一密码可能生成不同字符串，因此不能再次encode后直接做字符串相等比较。编码结果中的算法标识也应完整保留，便于选择验证方式。",
          "成本参数应在实际机器上衡量并随硬件变化调整，不能追求越慢越好而耗尽登录服务。不要打印原密码、在URL中传密码或把示例口令当正式账号；登录仍需要HTTPS、失败限制、会话管理与账号恢复等配套保护。"
        ],
        "example": "import org.springframework.security.crypto.factory.PasswordEncoderFactories;\nimport org.springframework.security.crypto.password.PasswordEncoder;\nclass PasswordDemo {\n  public static void main(String[] args) {\n    PasswordEncoder encoder =\n        PasswordEncoderFactories.createDelegatingPasswordEncoder();\n    String stored = encoder.encode(\"仅用于本地练习的口令\");\n    boolean right = encoder.matches(\"仅用于本地练习的口令\", stored);\n    boolean wrong = encoder.matches(\"错误口令\", stored);\n    System.out.println(right);\n    System.out.println(wrong);\n    if (!right || wrong) throw new AssertionError(\"验证失败\");\n  }\n}",
        "exampleNote": "Java 17+，需Spring Security Crypto依赖或Boot Security依赖；在本地练习工程运行输出true和false。示例口令只用于理解API，正式用户口令来自受保护输入，不能硬编码或打印。",
        "quiz": {
          "question": "为什么不能encode(input).equals(stored)验证密码？",
          "choices": [
            "编码通常包含随机盐，结果可能不同",
            "Java不能比较字符串",
            "哈希会自动解密密码"
          ],
          "answer": 0,
          "explanation": "应使用matches让编码器解析已有格式和盐后验证，而非比较新生成的编码字符串。"
        },
        "practice": {
          "title": "验证已有密码",
          "description": "输入rawPassword，数据库编码为storedHash。",
          "template": "boolean accepted = encoder.___(rawPassword, storedHash);",
          "answers": [
            "matches"
          ],
          "explanation": "matches比较原始输入与已有编码值；encode用于创建新保存值。"
        },
        "check": {
          "title": "注册时生成保存值",
          "description": "把用户新密码转为可保存的编码结果。",
          "template": "String storedHash = encoder.___(newPassword);",
          "answers": [
            "encode"
          ],
          "explanation": "保存完整编码结果；不要保存明文，也不要把验证返回的布尔值当作密码。"
        },
        "lab": {
          "title": "观察随机盐与验证",
          "steps": [
            "在带Security Crypto依赖的练习项目运行示例。",
            "对同一口令连续encode两次，比较结果但不要记录真实用户口令。",
            "分别用matches验证两个结果及错误口令。"
          ],
          "verify": "两个保存值可能不同，正确口令都能通过，错误口令不能通过；程序内检查可重复执行。"
        },
        "takeaway": "保存自适应密码编码值，登录时调用matches，成本与完整登录流程仍需设计。"
      },
      {
        "title": "先认证，再检查资源权限",
        "objective": "配置SecurityFilterChain，并区分登录状态、角色与资源归属。",
        "paragraphs": [
          "认证回答你是谁，授权回答你能做什么。账号密码验证成功只说明身份可信，不表示可以删除别人的任务。请求路径上的角色规则保护一类接口，具体任务的ownerId还需与当前身份关联，不能相信请求体自己声明的用户编号。",
          "现代Spring Security使用SecurityFilterChain和HttpSecurity的配置DSL。按路径声明公开、管理员和其他需登录的请求，匹配顺序从更具体到更一般。不要为了让调试方便把全部接口放开，然后忘记恢复保护。",
          "本地练习可使用内存用户验证过滤器流程，真实账户则接入受控用户存储。角色前缀要与使用的判断方式一致，未认证和权限不足也应可区分。身份校验应交给安全框架，而不是在每个控制器复制解析Cookie的代码。"
        ],
        "example": "import org.springframework.context.annotation.*;\nimport org.springframework.security.config.Customizer;\nimport org.springframework.security.config.annotation.web.builders.HttpSecurity;\nimport org.springframework.security.web.SecurityFilterChain;\n@Configuration\nclass SecurityConfig {\n  @Bean\n  SecurityFilterChain security(HttpSecurity http) throws Exception {\n    http.authorizeHttpRequests(auth -> auth\n        .requestMatchers(\"/health-public\").permitAll()\n        .requestMatchers(\"/admin/**\").hasRole(\"ADMIN\")\n        .anyRequest().authenticated())\n        .formLogin(Customizer.withDefaults());\n    return http.build();\n  }\n}",
        "exampleNote": "用于Java 17+、加入Boot Security的MVC项目。示例保留默认CSRF，formLogin提供会话登录入口；需另配用户来源，默认开发用户仅供本地。这里尚未实现任务归属校验。",
        "quiz": {
          "question": "普通用户已登录，却请求他人的任务，服务端还应检查什么？",
          "choices": [
            "请求体是否自称管理员",
            "当前身份是否拥有该任务的访问权限",
            "浏览器窗口是否最大化"
          ],
          "answer": 1,
          "explanation": "认证成功不代表拥有所有资源权限；必须基于可信身份检查对象归属。"
        },
        "practice": {
          "title": "要求登录",
          "description": "其余所有接口仅允许已认证身份访问。",
          "template": ".anyRequest().___()",
          "answers": [
            "authenticated"
          ],
          "explanation": "authenticated要求身份认证；permitAll会允许匿名请求。"
        },
        "check": {
          "title": "管理员规则",
          "description": "使用默认ROLE_角色约定，仅允许管理员路径。",
          "template": ".requestMatchers(\"/admin/**\").hasRole(\"___\")",
          "answers": [
            "ADMIN"
          ],
          "explanation": "hasRole会应用默认ROLE_前缀；通常传ADMIN而不是重复传ROLE_ADMIN。"
        },
        "lab": {
          "title": "验证三类访问",
          "steps": [
            "在本地Security项目配置学习用普通用户和管理员，密码经编码器生成。",
            "分别以匿名、普通用户与管理员访问公开接口和管理员接口。",
            "为任务服务增加基于当前身份的ownerId检查，尝试访问另一用户任务。"
          ],
          "verify": "公开接口匿名可读，管理员接口只放行管理员，普通用户不能访问他人的任务。"
        },
        "takeaway": "认证建立可信身份，路径规则与资源归属检查共同完成授权。"
      },
      {
        "title": "CSRF与CORS解决不同边界",
        "objective": "保留Cookie会话的CSRF防护，配置明确的跨域来源。",
        "paragraphs": [
          "浏览器可能自动给目标网站带上会话Cookie，攻击页面因此有机会诱导发送写入请求。CSRF令牌让服务器检查请求是否来自理解该会话的合法页面；使用Cookie认证时，应保留框架防护并按实际前端方式传递令牌。",
          "CORS规定浏览器能否让某个来源的脚本读取跨域响应，预检请求可能在正式请求前出现。它不是认证机制，也不能阻止所有非浏览器客户端访问；来源、方法和允许请求头要按需要列出，携带凭据时不能随意开放所有来源。",
          "安全过滤链应正确集成CORS，让预检在身份检查前得到合适处理。本课为本地前端开放一个确切来源，并继续使用默认会话CSRF；跨站Cookie还有SameSite与Secure等条件，部署时必须共同核对，而不是看到403就关闭防护。"
        ],
        "example": "import java.util.List;\nimport org.springframework.context.annotation.*;\nimport org.springframework.web.cors.*;\n@Configuration\nclass CorsConfig {\n  @Bean\n  UrlBasedCorsConfigurationSource corsConfigurationSource() {\n    var c = new CorsConfiguration();\n    c.setAllowedOrigins(List.of(\"http://localhost:5173\"));\n    c.setAllowedMethods(List.of(\"GET\", \"POST\", \"PUT\", \"DELETE\"));\n    c.setAllowedHeaders(List.of(\"Content-Type\", \"X-CSRF-TOKEN\"));\n    c.setAllowCredentials(true);\n    var source = new UrlBasedCorsConfigurationSource();\n    source.registerCorsConfiguration(\"/api/**\", c);\n    return source;\n  }\n}\n// 上课的安全链增加：http.cors(Customizer.withDefaults());\n// 不关闭csrf；前端需按所选会话方案取得并发送令牌",
        "exampleNote": "与上一课SecurityFilterChain配合，明确调用cors并保留CSRF。示例只配置跨域策略，不是完整SPA登录实现；令牌获取与登录后刷新应遵循所选稳定版本官方CSRF指南。",
        "quiz": {
          "question": "允许某个来源的CORS意味着什么？",
          "choices": [
            "该来源用户自动获得管理员身份",
            "浏览器在规则允许时可读取跨域响应",
            "所有CSRF风险已消失"
          ],
          "answer": 1,
          "explanation": "CORS、认证、授权与CSRF分别处理不同问题，不能相互替代。"
        },
        "practice": {
          "title": "限定本地来源",
          "description": "允许开发前端5173端口，不使用通配符。",
          "template": "c.setAllowedOrigins(List.of(\"___\"));",
          "answers": [
            "http://localhost:5173"
          ],
          "explanation": "来源包含协议、主机和端口；localhost:5173不是完整来源表达式。"
        },
        "check": {
          "title": "发送默认会话CSRF头",
          "description": "填入默认会话令牌方案常用的请求头名。",
          "template": "___: token-obtained-from-server",
          "answers": [
            "X-CSRF-TOKEN"
          ],
          "explanation": "默认会话方案常用此请求头；CookieCsrfTokenRepository有不同默认名称，须与具体配置一致。"
        },
        "lab": {
          "title": "分别观察预检和令牌校验",
          "steps": [
            "把CorsConfig与安全链集成，在本地前端来源发起带凭据的请求。",
            "查看OPTIONS预检响应是否仅允许指定来源和方法。",
            "以登录会话提交同一个写入请求，比较缺少和带有有效CSRF令牌的响应。"
          ],
          "verify": "允许来源的预检通过，其他来源得不到许可；缺少令牌的受保护写入被拒绝，有效令牌才可继续业务校验。"
        },
        "takeaway": "CORS约束浏览器跨域读取，CSRF保护自动携带身份的写入，两者都不代替权限检查。"
      }
    ]
  },
  {
    "number": 35,
    "title": "项目部署与维护",
    "stage": 6,
    "summary": "在Linux与Docker理解启动、端口和日志，配置秘密与健康检查，用CI重复构建和验证。",
    "sources": [
      {
        "title": "Docker发布端口",
        "url": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/"
      },
      {
        "title": "Spring Boot配置",
        "url": "https://docs.spring.io/spring-boot/reference/features/external-config.html"
      },
      {
        "title": "Spring Boot健康与管理端点",
        "url": "https://docs.spring.io/spring-boot/reference/actuator/endpoints.html"
      },
      {
        "title": "GitHub Actions：Java与Maven",
        "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-maven"
      }
    ],
    "lessons": [
      {
        "title": "先在Linux上理解一个进程",
        "objective": "构建可执行JAR，查看运行日志并解释监听地址和环境配置。",
        "paragraphs": [
          "部署首先是让构建产物在目标机器上以正确配置运行。Boot可执行JAR由java命令启动，工作目录影响相对路径，JDK版本必须与编译目标兼容。先在本机或独立Linux练习环境验证，不要直接对未知服务器做修改。",
          "进程存活、端口监听与业务健康是三个不同观察点。启动日志能帮助发现端口占用或配置错误，请求一个明确接口才能确认调用链。仅看到控制台没有报错，不能证明数据库、权限和依赖服务都可用。",
          "秘密在运行环境注入，不写进JAR、镜像或命令历史。学习时以前台进程启动便于观察，用中断结束自己刚启动的进程。长期服务再交给系统服务管理或容器平台，明确重启策略、日志留存及最小运行权限。"
        ],
        "example": "# Linux终端，进入自己的Maven项目目录\n./mvnw verify\njava -version\nls -lh target/*.jar\n# 将实际生成的可执行JAR另存为练习目录中的app.jar\ncp target/task-demo-0.0.1-SNAPSHOT.jar app.jar\n# 独立练习环境：仅绑定本机，前台运行\njava -jar app.jar --server.address=127.0.0.1 --server.port=8080\n# 另开终端观察，不在运行java的终端继续输入\ncurl -i http://127.0.0.1:8080/hello\n# 结束时回到前台运行窗口按Ctrl+C\n# 数据库秘密应通过受保护环境注入",
        "exampleNote": "命令用于Linux练习环境，JAR文件名按实际项目替换；Windows构建使用.\\mvnw.cmd。cp只用于新建的练习目录，若app.jar已有价值先更换目标名；示例不安装系统服务或修改防火墙。",
        "quiz": {
          "question": "看到Java进程存在就能确认什么？",
          "choices": [
            "所有依赖健康",
            "进程尚在运行",
            "所有用户都能成功登录"
          ],
          "answer": 1,
          "explanation": "存活只说明进程存在，还需端口检查和业务健康验证。"
        },
        "practice": {
          "title": "设置只本机监听",
          "description": "让练习服务仅接受本机IPv4访问。",
          "template": "java -jar app.jar --server.address=___",
          "answers": [
            "127.0.0.1"
          ],
          "explanation": "回环地址限制到本机；0.0.0.0会监听所有IPv4接口，不适合作为本题答案。"
        },
        "check": {
          "title": "执行校验阶段",
          "description": "使用Maven Wrapper执行包括测试在内的verify阶段。",
          "template": "./mvnw ___",
          "answers": [
            "verify"
          ],
          "explanation": "verify执行构建生命周期中的校验阶段；只compile不会运行全部常规验证。"
        },
        "lab": {
          "title": "从构建到请求",
          "steps": [
            "在独立Linux环境构建项目，并确认java -version满足要求。",
            "以前台进程和本机监听启动生成的可执行JAR。",
            "从另一个终端请求接口，记录状态码，再在原窗口按Ctrl+C。"
          ],
          "verify": "接口在启动时可访问，前台进程退出后连接停止；能指出启动配置与构建产物的位置。"
        },
        "takeaway": "先验证产物、进程、监听和请求，再考虑长期托管进程。"
      },
      {
        "title": "Docker封装运行环境",
        "objective": "编写小型Dockerfile，区分容器端口、主机端口与持久化数据。",
        "paragraphs": [
          "镜像描述应用运行所需文件和环境，容器是镜像启动后的进程实例。把JAR复制进带兼容Java运行时的镜像，可以减少机器环境差异；镜像不是虚拟机，也不会自动包含数据库和所有外部服务。",
          "容器内监听8080与主机上的8080是不同层次，发布端口才建立访问映射。学习时绑定主机回环地址避免意外暴露服务；容器内应用则需要监听容器可达接口。应用只绑定容器内127.0.0.1时，发布端口仍可能访问不到。",
          "容器可写层不适合保存需要长期保留的数据，应明确卷或外部数据库。镜像内不要打包密码，运行身份应尽量非特权。基础镜像标签会更新，正式发布需管理更新与可复现性；这里先以独立本地容器理解生命周期。"
        ],
        "example": "# Dockerfile：先将已验证的可执行JAR命名为app.jar\nFROM eclipse-temurin:17-jre\nWORKDIR /app\nCOPY app.jar app.jar\nUSER 10001:10001\nEXPOSE 8080\nENTRYPOINT [\"java\", \"-jar\", \"/app/app.jar\"]\n# 在含Dockerfile与app.jar的独立目录运行\n# docker build -t task-demo:local .\n# docker run --rm --name task-demo-local -p 127.0.0.1:8080:8080 task-demo:local\n# 容器内应用需监听0.0.0.0，勿沿用仅容器回环地址配置\n# 数据库地址与秘密通过受保护运行配置注入",
        "exampleNote": "Dockerfile使用Java 17运行时，应用若编译到更高Java须选择匹配运行时。示例适合无文件写入的本地接口；--rm仅清理本次停止的练习容器，数据卷与持久化需单独设计。",
        "quiz": {
          "question": "EXPOSE 8080会自动把端口开放到主机吗？",
          "choices": [
            "会，任何机器都可访问",
            "不会，发布映射仍需单独指定",
            "会自动创建数据库"
          ],
          "answer": 1,
          "explanation": "EXPOSE提供镜像端口信息；docker run的-p等机制负责实际发布。"
        },
        "practice": {
          "title": "仅向主机本地发布",
          "description": "把主机8081映射到容器8080。",
          "template": "docker run --rm -p 127.0.0.1:___:8080 task-demo:local",
          "answers": [
            "8081"
          ],
          "explanation": "映射格式为主机地址:主机端口:容器端口，两个端口不必相同。"
        },
        "check": {
          "title": "指定JAR启动方式",
          "description": "补齐Java运行可执行JAR的参数。",
          "template": "ENTRYPOINT [\"java\", \"___\", \"/app/app.jar\"]",
          "answers": [
            "-jar"
          ],
          "explanation": "-jar告诉Java从JAR清单读取应用入口；不能把它省成普通类名调用。"
        },
        "lab": {
          "title": "比较主机和容器端口",
          "steps": [
            "在新练习目录放入Dockerfile和验证过的app.jar，构建task-demo:local。",
            "把主机8081映射到容器8080，保持终端前台运行。",
            "请求127.0.0.1:8081并查看容器日志，然后中断本次容器。"
          ],
          "verify": "通过主机8081访问容器接口，能解释为何容器仍监听8080；未向所有网卡发布端口。"
        },
        "takeaway": "镜像固定运行材料，端口与持久化仍需在容器外明确配置。"
      },
      {
        "title": "用健康检查与CI减少盲区",
        "objective": "区分健康端点和业务验收，设计可重复构建及回滚准备。",
        "paragraphs": [
          "健康端点给运行平台一个可机器读取的状态，Actuator可汇总应用与依赖指标。但把全部管理端点公开会泄露配置或带来额外能力，应只暴露必要内容并限制网络与访问权限，详细健康信息也不应随意公开。",
          "CI在提交或合并时重复拉取源码、准备JDK并执行构建，让问题尽早暴露。它需要使用与本地一致的Wrapper和明确Java版本；流水线通过说明已定义检查通过，不保证所有真实用户场景或生产依赖都正常。",
          "发布前保存可识别的构建产物及配置来源，记录数据库迁移与旧版本兼容情况，才能在异常时选择恢复方案。备份存在不等于能恢复，应在隔离环境验证恢复流程；自动部署是后续决策，不应在学习流水线里偷偷上线。"
        ],
        "example": "# .github/workflows/java.yml\nname: Java checks\non: [push, pull_request]\npermissions:\n  contents: read\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with:\n          distribution: temurin\n          java-version: '17'\n          cache: maven\n      - run: chmod +x mvnw\n      - run: ./mvnw -B verify",
        "exampleNote": "在支持GitHub Actions的练习仓库使用；发布前核对官方Action版本，团队可固定审核后的提交摘要。Java目标高于17时同步修改此配置；示例仅校验，未部署、未读取生产秘密。",
        "quiz": {
          "question": "CI显示绿色说明什么？",
          "choices": [
            "所有未编写的场景都正确",
            "配置的检查已经通过",
            "生产数据库已有可靠备份"
          ],
          "answer": 1,
          "explanation": "绿色只覆盖实际运行的检查，业务验收、依赖健康与恢复演练仍需明确。"
        },
        "practice": {
          "title": "最小管理端点暴露",
          "description": "只显式暴露health端点。",
          "template": "management.endpoints.web.exposure.include=___",
          "answers": [
            "health"
          ],
          "explanation": "只暴露所需端点；不要直接使用*将全部管理能力公开。"
        },
        "check": {
          "title": "隐藏详细健康信息",
          "description": "配置健康响应始终不展示详细信息。",
          "template": "management.endpoint.health.show-details=___",
          "answers": [
            "never"
          ],
          "explanation": "never关闭详细健康信息展示；健康入口自身仍需按网络与安全规则保护。"
        },
        "lab": {
          "title": "建立可观察验收",
          "steps": [
            "给本地Boot项目加入Actuator，仅暴露health并隐藏详情。",
            "启动后检查/actuator/health，再运行./mvnw verify。",
            "在练习仓库加入CI文件并查看一次流水线日志，记录失败定位入口。"
          ],
          "verify": "健康响应没有配置秘密，CI有可定位的构建与测试结果；能区分进程健康和任务业务正确性。"
        },
        "takeaway": "健康检查提供运行信号，CI重复执行已定义验证，发布仍需可恢复的产物与数据策略。"
      }
    ]
  },
  {
    "number": 36,
    "title": "完整项目实战",
    "stage": 6,
    "summary": "连续三课搭建仅供本机单用户使用的任务后端：定义四个接口，完成持久化与校验，再以HTTP检查闭环；不宣称具备生产安全与扩展能力。",
    "sources": [
      {
        "title": "Spring REST入门",
        "url": "https://spring.io/guides/gs/rest-service/"
      },
      {
        "title": "Spring Data JPA入门",
        "url": "https://spring.io/guides/gs/accessing-data-jpa/"
      },
      {
        "title": "Spring MVC校验",
        "url": "https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html"
      },
      {
        "title": "Java HttpClient",
        "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpClient.html"
      }
    ],
    "lessons": [
      {
        "title": "确定需求，建立可持久化骨架",
        "objective": "建立独立任务工程、实体和仓库，并写出可验收的接口范围。",
        "paragraphs": [
          "本项目只服务本机单用户，任务含编号、标题和完成状态。验收范围是创建、按编号排序列出、整体修改、删除；标题必须有内容且最多一百字符，修改和删除不存在编号返回404。先写清这些规则，再让代码逐项满足。",
          "用Initializr生成Java十七或兼容高版本的Maven项目，选择Spring Web、Validation、Spring Data JPA和H2，保留生成的依赖管理与Wrapper。数据库先用独立内存库，关闭应用数据会丢失，这个限制应写进项目说明。",
          "启动类、实体和仓库放在demo.task包，便于扫描与互相访问。先运行空应用确认依赖正常，再加入下方骨架。只监听回环地址，下一课开放的练习接口没有登录体系，不能把它直接放到公网给多用户使用。"
        ],
        "example": "package demo.task;\nimport jakarta.persistence.*;\nimport org.springframework.boot.*;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\nimport org.springframework.data.jpa.repository.JpaRepository;\n@SpringBootApplication\npublic class TaskApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(TaskApplication.class, args);\n  }\n}\n@Entity\n@Table(name=\"project_task\")\nclass Task {\n  @Id @GeneratedValue(strategy=GenerationType.IDENTITY)\n  Long id;\n  @Column(nullable=false, length=100) String title;\n  boolean done;\n  protected Task() {}\n  Task(String title, boolean done) { this.title=title; this.done=done; }\n}\ninterface TaskRepo extends JpaRepository<Task, Long> {}",
        "exampleNote": "保存为src/main/java/demo/task/TaskApplication.java。application.properties写server.address=127.0.0.1、spring.datasource.url=jdbc:h2:mem:taskdemo、spring.jpa.hibernate.ddl-auto=create-drop；create-drop只用于本项目无价值的独立内存库。此课还没有HTTP任务接口。",
        "quiz": {
          "question": "本项目此时应承诺什么？",
          "choices": [
            "完整生产级多租户系统",
            "本机单用户任务接口的明确验收范围",
            "永久数据存储且无需备份"
          ],
          "answer": 1,
          "explanation": "范围、内存数据生命周期和访问边界均已明确；登录、生产迁移和长期存储尚未提供。"
        },
        "practice": {
          "title": "实体主键",
          "description": "使用Long编号映射项目任务主键。",
          "template": "@Id @GeneratedValue(strategy=GenerationType.IDENTITY)\n___ id;",
          "answers": [
            "Long"
          ],
          "explanation": "包装类型Long允许保存前id为null，由数据库生成后获得编号。"
        },
        "check": {
          "title": "仓库对应实体",
          "description": "让仓库管理Task实体及Long主键。",
          "template": "interface TaskRepo extends JpaRepository<___, Long> {}",
          "answers": [
            "Task"
          ],
          "explanation": "第一个泛型参数是实体类型，第二个是主键类型，不能填表名字符串。"
        },
        "lab": {
          "title": "形成项目基线",
          "steps": [
            "生成指定依赖的Maven项目，把包名设为demo.task并加入骨架。",
            "在resources/application.properties加入示例说明中的三项本地配置。",
            "运行Wrapper verify和spring-boot:run，写下四个接口及状态码验收清单。"
          ],
          "verify": "工程可构建并启动，只监听127.0.0.1；文档明确内存数据、单用户边界和后两课接口目标。"
        },
        "takeaway": "完整项目先闭合明确的小范围需求，再让依赖、模型和运行边界对应需求。"
      },
      {
        "title": "接通创建、列表、修改和删除",
        "objective": "把实体、仓库、事务服务与HTTP接口逐步拼成可用后端。",
        "paragraphs": [
          "沿用上一课工程，新增请求记录Input与响应记录View，让外部JSON与实体分开。创建返回201，列表按id排序，修改接收完整标题和状态，删除返回204。请求对象的校验先拦住空标题，实体约束再守住数据库边界。",
          "TaskActions服务把查询存在性、修改与删除放进事务，控制器只做输入输出转换。不存在时明确抛出404异常，不能把null当作成功响应。示例只含简单字段，没有延迟关系，返回前转为View也避免泄露实体内部变化。",
          "本版本列表一次返回全部数据，适合少量本地任务，这是已知范围而非无限扩展能力。数据变多时沿用分页课增加有界查询；多人使用前再补身份、任务归属、CSRF方案与并发更新策略，不要把开发演示直接当上线方案。"
        ],
        "example": "package demo.task;\nimport java.net.URI; import java.util.List;\nimport jakarta.validation.Valid; import jakarta.validation.constraints.*;\nimport org.springframework.data.domain.Sort; import org.springframework.http.*;\nimport org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional;\nimport org.springframework.web.bind.annotation.*; import org.springframework.web.server.ResponseStatusException;\nrecord Input(@NotBlank @Size(max=100) String title, boolean done) {}\nrecord View(Long id, String title, boolean done) { static View of(Task t) { return new View(t.id,t.title,t.done); } }\n@Service @Transactional\nclass TaskActions {\n  final TaskRepo repo; TaskActions(TaskRepo repo) { this.repo=repo; }\n  Task require(long id) { return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND)); }\n  public View update(long id, Input in) { Task t=require(id); t.title=in.title(); t.done=in.done(); return View.of(t); }\n  public void remove(long id) { repo.delete(require(id)); }\n}\n@RestController @RequestMapping(\"/api/tasks\")\nclass TaskApi {\n  final TaskRepo repo; final TaskActions actions;\n  TaskApi(TaskRepo repo, TaskActions actions) { this.repo=repo; this.actions=actions; }\n  @GetMapping List<View> list() { return repo.findAll(Sort.by(\"id\")).stream().map(View::of).toList(); }\n  @PostMapping ResponseEntity<View> create(@Valid @RequestBody Input in) { Task t=repo.save(new Task(in.title(),in.done())); return ResponseEntity.created(URI.create(\"/api/tasks/\"+t.id)).body(View.of(t)); }\n  @PutMapping(\"/{id}\") View update(@PathVariable(\"id\") long id, @Valid @RequestBody Input in) { return actions.update(id,in); }\n  @DeleteMapping(\"/{id}\") @ResponseStatus(HttpStatus.NO_CONTENT)\n  void delete(@PathVariable(\"id\") long id) { actions.remove(id); }\n}",
        "exampleNote": "保存为同包TaskApi.java，与上一课代码一起编译；所有类型包可见，避免多个public顶级类。示例省略分页仅适合少量本机数据；Location指示新资源标识，本范围未提供GET单条接口，列表可读取它。",
        "quiz": {
          "question": "为什么控制器返回View而不直接返回Task？",
          "choices": [
            "使外部响应与实体内部结构分开",
            "让JPA不再需要主键",
            "让权限自动全部正确"
          ],
          "answer": 0,
          "explanation": "DTO控制对外数据形状，但不代替身份、授权或数据库规则。"
        },
        "practice": {
          "title": "把整体修改映射为PUT",
          "description": "补齐修改任务编号路径的映射注解。",
          "template": "@___(\"/{id}\")\nView update(@PathVariable(\"id\") long id, @Valid @RequestBody Input in) { return actions.update(id,in); }",
          "answers": [
            "PutMapping"
          ],
          "explanation": "这里契约是整体替换标题与状态，使用PUT；若改为部分更新需另外定义字段缺失语义。"
        },
        "check": {
          "title": "删除后不返回消息体",
          "description": "补齐成功删除的响应状态常量。",
          "template": "@ResponseStatus(HttpStatus.___)\nvoid delete(@PathVariable(\"id\") long id) { actions.remove(id); }",
          "answers": [
            "NO_CONTENT"
          ],
          "explanation": "NO_CONTENT为204，成功响应没有消息体；不要同时承诺204和JSON内容。"
        },
        "lab": {
          "title": "拼接完整请求链",
          "steps": [
            "加入TaskApi.java，构建后启动前课工程。",
            "POST /api/tasks发送{\"title\":\"完成第一课\",\"done\":false}，记录响应编号。",
            "用记录的编号PUT修改状态，再GET列表查看，最后DELETE该编号。"
          ],
          "verify": "创建201、修改200、列表可见变化、删除204；空标题400，不存在编号的修改或删除404。"
        },
        "takeaway": "HTTP契约、DTO、服务事务与仓库连接后，才能形成可观察的业务闭环。"
      },
      {
        "title": "用可重复请求完成验收",
        "objective": "留下能失败的本地检查，记录已知限制并区分开发库与持久库。",
        "paragraphs": [
          "验收要验证行为而不是只看界面显示。本课用Java标准HTTP客户端依次创建、修改、列出和删除，任一步状态不符就抛出错误；它连接真实运行的服务，所以能发现路由、校验和数据库联接中的实际问题。",
          "测试使用自己创建的编号，避免误删其他任务，并在本机练习数据库执行。重启后内存数据消失属于既定限制；若要跨重启保存，可在新的独立目录改用H2文件库并通过受审阅的迁移管理结构，不能继续依赖删除重建配置。",
          "把接口清单、启动命令、验收命令和限制写进README。当前项目没有登录、分页、并发冲突处理和生产运维能力；这不影响小范围验收，但决定了它只能本地使用。后续扩展应先增加对应验收，再逐项引入功能。"
        ],
        "example": "import java.net.URI; import java.net.http.*;\nclass TaskCheck {\n  static final HttpClient C = HttpClient.newHttpClient();\n  static HttpResponse<String> call(String method, String path, String body) throws Exception {\n    var b=HttpRequest.newBuilder(URI.create(\"http://127.0.0.1:8080\"+path));\n    b.header(\"Content-Type\",\"application/json\");\n    return C.send(b.method(method,HttpRequest.BodyPublishers.ofString(body)).build(),HttpResponse.BodyHandlers.ofString());\n  }\n  static void require(boolean ok) { if (!ok) throw new AssertionError(\"验收失败\"); }\n  public static void main(String[] args) throws Exception {\n    var created=call(\"POST\",\"/api/tasks\",\"{\\\"title\\\":\\\"check-task\\\",\\\"done\\\":false}\");\n    require(created.statusCode()==201);\n    String path=created.headers().firstValue(\"location\").orElseThrow();\n    require(call(\"PUT\",path,\"{\\\"title\\\":\\\"check-task\\\",\\\"done\\\":true}\").statusCode()==200);\n    var list=call(\"GET\",\"/api/tasks\",\"\");\n    require(list.statusCode()==200 && list.body().contains(\"check-task\"));\n    require(call(\"POST\",\"/api/tasks\",\"{\\\"title\\\":\\\" \\\",\\\"done\\\":false}\").statusCode()==400);\n    require(call(\"DELETE\",path,\"\").statusCode()==204);\n    require(call(\"PUT\",path,\"{\\\"title\\\":\\\"gone\\\",\\\"done\\\":false}\").statusCode()==404);\n    System.out.println(\"任务接口验收通过\");\n  }\n}",
        "exampleNote": "在前两课应用运行时，将TaskCheck.java保存在独立练习目录，Java 17+执行java TaskCheck.java。它只删除自己创建的任务；本例对列表做基础内容检查，复杂响应应使用JSON解析与更强断言。",
        "quiz": {
          "question": "哪项最能证明不存在任务的修改符合契约？",
          "choices": [
            "代码里出现404这个数字",
            "实际请求已删除编号并检查404",
            "服务启动没有异常"
          ],
          "answer": 1,
          "explanation": "通过真实HTTP输入与可失败的结果检查，才能验证路由到数据库的完整行为。"
        },
        "practice": {
          "title": "让错误结果失败",
          "description": "删除后再修改，应断言不存在。",
          "template": "require(call(\"PUT\", path, \"{\\\"title\\\":\\\"gone\\\",\\\"done\\\":false}\").statusCode() == ___);",
          "answers": [
            "404"
          ],
          "explanation": "资源已删除，修改不得默默创建或返回成功；本题按项目契约验收。"
        },
        "check": {
          "title": "确认成功创建",
          "description": "创建请求应返回新资源Location，先检查状态。",
          "template": "require(created.statusCode() == ___);",
          "answers": [
            "201"
          ],
          "explanation": "创建契约为201；仅检查响应体含标题不足以确认状态语义。"
        },
        "lab": {
          "title": "交付一个可复现项目",
          "steps": [
            "启动独立任务工程，在另一终端运行TaskCheck.java。",
            "临时把一个期望状态改错，确认检查会失败后恢复正确值。",
            "写README列出依赖、启动、检查命令及本机单用户内存库限制。"
          ],
          "verify": "正确版本输出任务接口验收通过，错误期望会抛AssertionError；他人按README可复现相同本地结果。"
        },
        "takeaway": "完整交付是可复现的实现与可失败的验收，加上清楚的运行边界。"
      }
    ]
  }
];
