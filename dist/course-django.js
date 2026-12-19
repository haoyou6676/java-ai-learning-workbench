import {djangoFiles} from './django-practice-files.js';
import {topic,subject} from './course-authoring.js';
function d(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'django-'+id,lab:{title,steps:['在独立Python3.11+环境安装配套Django5.2 LTS依赖，完整代码保存main.py并python main.py。Client是进程内框架请求，实际TCP与浏览器另按配套工程测试。',practice[0],project[0]],verify:result+' 另测本课指定失败或边界，区分验证、模板、数据库与真实用户操作证据。'}};}
const dj=body=>`from django.conf import settings\nsettings.configure(SECRET_KEY='local-course-demo-never-production',ROOT_URLCONF=__name__,ALLOWED_HOSTS=['testserver','127.0.0.1','localhost'],DEBUG=False,INSTALLED_APPS=['django.contrib.auth','django.contrib.contenttypes','django.contrib.sessions'],DATABASES={'default':{'ENGINE':'django.db.backends.sqlite3','NAME':':memory:'}},TEMPLATES=[{'BACKEND':'django.template.backends.django.DjangoTemplates','APP_DIRS':True,'OPTIONS':{'context_processors':['django.template.context_processors.request','django.contrib.auth.context_processors.auth']}}],MIDDLEWARE=['django.contrib.sessions.middleware.SessionMiddleware','django.contrib.auth.middleware.AuthenticationMiddleware','django.middleware.csrf.CsrfViewMiddleware'],SESSION_ENGINE='django.contrib.sessions.backends.signed_cookies',LANGUAGE_CODE='zh-hans',TIME_ZONE='Asia/Shanghai',USE_TZ=True,DEFAULT_AUTO_FIELD='django.db.models.BigAutoField')\nimport django\ndjango.setup()\nfrom django.urls import path\nfrom django.http import JsonResponse\nfrom django.test import Client\nurlpatterns=[]\n${body}\n`;
const groups=[
['工程、路由与请求入口',[
d(11,'工程入口与隔离环境','分清项目设置、应用功能和实际服务器。',[
'Django把URL、视图、模板、模型等组织成一套Web框架。Python虚拟环境隔离依赖，项目设置决定应用列表与数据库，安装成功后还要实际运行请求。',
'本课完整单文件先配置独立教学设置，使用内存SQLite，不修改已有网站。固定SECRET_KEY只适用于本地课堂，不能拿去公开生产部署。',
'Client在进程内调用Django请求链路，不监听公网。配套项目另有manage.py、应用与模板文件，实际运行需要对应开发服务器或WSGI/ASGI服务器。',
'先确认解释器与Django5.2 LTS版本，再执行python main.py。入口路径与运行环境对不上时，先查模块和工作目录，不把问题归为学生不懂接口。',
'核对ready后再改状态文字。应用响应、真实网络和持久数据库分别提供证据，不能一条成功输出就宣布完整系统上线。'
],dj(String.raw`def health(request):
    return JsonResponse({'status':'ready'})
urlpatterns=[path('health/',health)]
print(Client().get('/health/').json()['status'])`),'ready',
[['项目设置','声明应用环境。'],['虚拟环境','隔离依赖。'],['Client','进程内请求验证。']],
['Client成功等于公网服务器已经开放吗？','不等于','等于','文件叫manage就等于','应用与网络证据分开。'],
['状态改为learning。',"'status':'ready'","'status':'learning'",'learning'],['修复请求缺少声明结尾斜杠。',"get('/health/')","get('/health')"],
['阅读健康视图进程内请求返回reading。',dj(String.raw`def health(request):
    return JsonResponse({'status':'reading'})
urlpatterns=[path('health/',health)]
print(Client().get('/health/').json()['status'])`),'reading']),
d(1,'URL、视图与JSON响应','理解请求怎样匹配到处理函数。',[
'URL配置把路径关联到视图，视图接收request并返回响应。JsonResponse负责JSON序列化，不需要手工拼大段JSON文字。',
'本例course路径匹配函数，Client发GET后读取状态与课程名。处理代码确实执行，但传输仍在进程内部，不代表外网或浏览器已经访问成功。',
'路径是否含结尾斜杠由声明与中间件约定决定，不能把所有拼写错误都靠重定向掩盖。未知路径应有明确404。',
'视图返回成功也不等于记录已保存，当前只是固定教学数据。后面用模型和真实数据库验证持久范围，不把普通字典当账号库。',
'先核对200 Java，再改名称和错误地址。请求入口、函数与输出三者对应清楚，才能读懂后续更大项目。'
],dj(String.raw`def course(request):
    return JsonResponse({'name':'Java'})
urlpatterns=[path('course/',course)]
r=Client().get('/course/')
print(r.status_code,r.json()['name'])`),'200 Java',
[['path','声明URL匹配。'],['视图','处理请求并返回响应。'],['JsonResponse','按JSON序列化数据。']],
['只写视图函数就证明请求可达吗？','不能，需实际请求','可以','函数名短就可以','实现与调用证据不同。'],
['课程改为Rust。',"'name':'Java'","'name':'Rust'",'200 Rust'],['修复客户端请求错地址。',"get('/course/')","get('/courses/')"],
['阅读books路径返回星图，核对状态200。',dj(String.raw`def books(request):
    return JsonResponse({'title':'星图'})
urlpatterns=[path('books/',books)]
r=Client().get('/books/')
print(r.status_code,r.json()['title'])`),'200 星图']),
d(2,'路径转换器与资源标识','类型匹配后仍检查资源是否真实存在。',[
'路径转换器例如int接收符合格式的数字并转为整数。它负责URL匹配的一部分，不保证数据库里真的有对应课程，更不保证用户有权访问。',
'本例courses整数id回传数值，请求3成功，abc不能匹配而404。Django此处与某些框架的422输入响应不同，应按实际协议理解。',
'普通int转换器不接受所有任意文字与负号，业务正数范围仍要明确定义。资源查询后找不到也可404，但原因与URL未匹配不同。',
'私人记录不能只凭一个可猜id读取，可信身份和所有权后面单独验证。类型、存在性与权限是三层。',
'核对3与abc，再请求一个不存在数字观察自己的视图规则。不要把参数解析成功当作完成所有校验。'
],dj(String.raw`def course(request,id):
    return JsonResponse({'id':id})
urlpatterns=[path('courses/<int:id>/',course)]
c=Client();r=c.get('/courses/3/')
print(r.status_code,r.json()['id'])
print(c.get('/courses/abc/').status_code)`),'200 3\n404',
[['转换器','URL匹配与类型转换。'],['资源标识','不是权限证明。'],['404','当前路径未匹配或资源缺失。']],
['int转换成功就证明资源存在吗？','不能','证明','只有正数能证明','类型与真实数据分开。'],
['正常id改为5。',"get('/courses/3/')","get('/courses/5/')",'200 5\n404'],['修复转换器误写成str放行abc。','<int:id>','<str:id>'],
['书籍整数id4成功，bad路径404。',dj(String.raw`def book(request,id):
    return JsonResponse({'id':id})
urlpatterns=[path('books/<int:id>/',book)]
c=Client();r=c.get('/books/4/')
print(r.status_code,r.json()['id'])
print(c.get('/books/bad/').status_code)`),'200 4\n404']),
d(12,'URL命名与reverse','通过路由身份生成地址，减少到处硬编码。',[
'页面链接若到处写固定路径，改URL时容易漏。命名路由与reverse按名称和参数生成地址，让使用者依赖明确接口身份。',
'本例course-detail需要整数id，reverse生成/courses/3/，再由Client实际请求。生成成功与响应成功各有检查，不只看一段字符串。',
'复杂应用还可用命名空间区分同名路由，名称要有清楚职责。不要用函数名猜地址，URL声明才是对应来源。',
'reverse不做资源存在与权限检查，生成一个地址并不意味着允许访问。动态参数仍需在视图与数据层验证。',
'核对生成地址和返回id，再改路径前缀看看调用方是否仍可只用名称。命名能减少维护重复，但不能替代实际请求验证。'
],dj(String.raw`from django.urls import reverse
def course(request,id):
    return JsonResponse({'id':id})
urlpatterns=[path('courses/<int:id>/',course,name='course-detail')]
url=reverse('course-detail',kwargs={'id':3})
print(url)
print(Client().get(url).json()['id'])`),'/courses/3/\n3',
[['命名路由','稳定调用身份。'],['reverse','从名称与参数生成路径。'],['命名空间','区分应用同名入口。']],
['reverse生成地址就证明有访问权限吗？','不能','能','只要有整数id就能','地址生成与授权不同。'],
['生成id改为5。',"kwargs={'id':3}","kwargs={'id':5}",'/courses/5/\n5'],['修复生成用了不存在的路由名。',"reverse('course-detail'","reverse('course-details'"],
['命名book-detail生成/books/4/并请求回4。',dj(String.raw`from django.urls import reverse
def book(request,id):
    return JsonResponse({'id':id})
urlpatterns=[path('books/<int:id>/',book,name='book-detail')]
url=reverse('book-detail',kwargs={'id':4})
print(url)
print(Client().get(url).json()['id'])`),'/books/4/\n4']),
d(13,'请求方法与状态','只读接口不因同一路径自动接受写入。',[
'GET与POST表达不同操作，路径相同也不意味着可以执行同样修改。require_GET等装饰器让视图允许的方法清楚，其他方法返回405。',
'本例课程列表GET成功，POST被拒绝，未知路径404。默认Client不强制CSRF，所以这节只验证方法，后面用enforce_csrf_checks验证真实保护。',
'状态码和正文都属于协议，不能所有错误统一200。调用者需要知道换方法、改地址还是修正字段。',
'方法限制不替代身份与所有权，GET私人记录也要授权。装饰器的名称不是全部安全边界，必须明确它解决什么。',
'核对200、405和404，再改允许方法观察反例。真实行为与声明一致，才能继续构造表单和修改接口。'
],dj(String.raw`from django.views.decorators.http import require_GET
@require_GET
def lessons(request):
    return JsonResponse({'items':[]})
urlpatterns=[path('lessons/',lessons)]
c=Client()
print(c.get('/lessons/').status_code)
print(c.post('/lessons/').status_code)
print(c.get('/missing/').status_code)`),'200\n405\n404',
[['require_GET','明确只读方法。'],['405','方法不允许。'],['保护范围','方法不是全部权限。']],
['只允许GET就可以读取所有人私人记录吗？','不可以，还需授权','可以','只要名字lessons就可以','协议方法与访问范围不同。'],
['列表路径整体改为books。','lessons/','books/','200\n405\n404'],['修复误允许POST。','require_GET','require_POST'],
['阅读只读接口验证GET200与DELETE405。',dj(String.raw`from django.views.decorators.http import require_GET
@require_GET
def books(request):
    return JsonResponse({'titles':['星图']})
urlpatterns=[path('books/',books)]
c=Client()
print(c.get('/books/').status_code)
print(c.delete('/books/').status_code)`),'200\n405'])
]],
['查询、正文与协议反馈',[
d(3,'查询参数与输入解析','明确文字来源、范围和缺失默认。',[
'request.GET提供查询参数，常见值仍是字符串。想要分页整数必须解析并校验，不直接把任意文字交给数据库LIMIT。',
'本例缺省limit五，允许一到二十，正常三返回200和3。解析失败或越界返回400，不把非法输入悄悄换成默认值。',
'缺失、空字符串和零是不同状态，本协议只有缺失采用默认。未来需要合法零的字段，不能照搬当前正数分页条件。',
'QueryDict还支持重复键，get只取一项，getlist处理明确多值。单值接口遇重复应按协议决定，避免不同层解释不一致。',
'核对3、abc和0，解释每条结果。好的反馈指向具体字段，不把全部输入问题叫连接故障。'
],dj(String.raw`def lessons(request):
    raw=request.GET.get('limit','5')
    try:
        limit=int(raw)
    except (TypeError,ValueError):
        return JsonResponse({'error':'limit'},status=400)
    if not 1<=limit<=20:
        return JsonResponse({'error':'limit'},status=400)
    return JsonResponse({'limit':limit})
urlpatterns=[path('lessons/',lessons)]
c=Client();r=c.get('/lessons/',{'limit':'3'})
print(r.status_code,r.json()['limit'])
print(c.get('/lessons/',{'limit':'abc'}).status_code)
print(c.get('/lessons/',{'limit':'0'}).status_code)`),'200 3\n400\n400',
[['request.GET','查询参数来源。'],['解析与范围','字符串不是已验证整数。'],['默认规则','缺失与非法分开。']],
['非法limit应默默改成默认值吗？','不应，应明确错误','应该','只要默认小就行','失败与缺省不同。'],
['正常limit改为8。',"{'limit':'3'}","{'limit':'8'}",'200 8\n400\n400'],['修复下界写错拒绝3。','1<=limit<=20','5<=limit<=20'],
['阅读页数查询1到50，12成功，0返回400。',dj(String.raw`def reading(request):
    try:
        pages=int(request.GET.get('pages','10'))
    except (TypeError,ValueError):
        return JsonResponse({'error':'pages'},status=400)
    if not 1<=pages<=50:
        return JsonResponse({'error':'pages'},status=400)
    return JsonResponse({'pages':pages})
urlpatterns=[path('reading/',reading)]
c=Client();r=c.get('/reading/',{'pages':'12'})
print(r.status_code,r.json()['pages'])
print(c.get('/reading/',{'pages':'0'}).status_code)`),'200 12\n400']),
d(14,'JSON正文与媒体类型','先限制字节，再解析和验证结构。',[
'JSON通常从request.body读取，与表单request.POST不同。接口应明确Content-Type，语法合法后还要检查容器、字段类型和范围。',
'本例只接受application/json，正文超过一千零二十四字节413，坏JSON或UTF-8与字段错误400。布尔值在Python里也是int子类，严格分钟检查用type为int避免把true当1。',
'request.body已经由框架接收，生产还需服务器和上传处理层的整体限制。当前不把处理函数内长度检查称为所有流量已防护。',
'客户端发送的id、owner等不能直接展开写入内部状态，代码只选minutes。CSRF与身份由后面专题验证，本节Client默认仅测解析协议。',
'核对合法零、文字零、坏JSON与错误媒体类型。清楚分层，学生才知道该换编码还是改字段。'
],dj(String.raw`import json
def minutes(request):
    if request.content_type!='application/json':
        return JsonResponse({'error':'media'},status=415)
    if len(request.body)>1024:
        return JsonResponse({'error':'size'},status=413)
    try:
        data=json.loads(request.body)
    except (ValueError,UnicodeDecodeError):
        return JsonResponse({'error':'json'},status=400)
    if not isinstance(data,dict) or type(data.get('minutes')) is not int or not 0<=data['minutes']<=120:
        return JsonResponse({'error':'minutes'},status=400)
    return JsonResponse({'minutes':data['minutes']})
urlpatterns=[path('minutes/',minutes)]
c=Client();r=c.post('/minutes/',data=json.dumps({'minutes':0}),content_type='application/json')
print(r.status_code,r.json()['minutes'])
print(c.post('/minutes/',data=json.dumps({'minutes':'0'}),content_type='application/json').status_code)
print(c.post('/minutes/',data='{',content_type='application/json').status_code)
print(c.post('/minutes/',data='{}',content_type='text/plain').status_code)`),'200 0\n400\n400\n415',
[['request.body','原始正文，来源不同于表单。'],['字节边界','先按允许量判断。'],['严格类型','布尔不能混成分钟。']],
['合法JSON就能直接信任minutes类型吗？','不能','能','只要正文短就能','语法和业务约定不同。'],
['合法分钟改为25。',"json.dumps({'minutes':0})","json.dumps({'minutes':25})",'200 25\n400\n400\n415'],['修复分钟允许范围方向反了。',"not 0<=data['minutes']<=120","0<=data['minutes']<=120"],
['阅读JSON只接受非负整数页数，12成功，文字12错误400。',dj(String.raw`import json
def reading(request):
    if request.content_type!='application/json' or len(request.body)>1024:
        return JsonResponse({'error':'request'},status=400)
    try:
        data=json.loads(request.body)
    except (ValueError,UnicodeDecodeError):
        return JsonResponse({'error':'json'},status=400)
    if not isinstance(data,dict) or type(data.get('pages')) is not int or not 0<=data['pages']<=50:
        return JsonResponse({'error':'pages'},status=400)
    return JsonResponse({'pages':data['pages']})
urlpatterns=[path('reading/',reading)]
c=Client();print(c.post('/reading/',data=json.dumps({'pages':12}),content_type='application/json').json()['pages'])
print(c.post('/reading/',data=json.dumps({'pages':'12'}),content_type='application/json').status_code)`),'12\n400']),
d(15,'Http404与资源缺失','路径匹配后仍核对真实记录。',[
'URL整数转换成功，不说明数据库存在对应资源。视图发现缺失可抛Http404，让框架按协议生成404响应，而不是编一个正常课程填补。',
'本例只提供id一，请求二404。类型不匹配的abc也404，但前者进入视图后查不到，后者路径本身未匹配，原因不同。',
'DEBUG=False时不应公开内部堆栈，业务提示和内部诊断分开。未知编程错误不能全部抓成404，否则真正缺陷会被掩盖。',
'授权可能需要避免泄露资源存在性，实际产品按协议决定403与404。当前只验证固定教学资源，不涉及私人学生库。',
'请求一与二核对状态，再观察没有被成功数据替代。存在、类型和权限分层理解，能减少泛泛的失败提示。'
],dj(String.raw`from django.http import Http404
def course(request,id):
    if id!=1:
        raise Http404('课程不存在')
    return JsonResponse({'title':'PHP'})
urlpatterns=[path('courses/<int:id>/',course)]
c=Client();print(c.get('/courses/1/').status_code)
print(c.get('/courses/2/').status_code)`),'200\n404',
[['Http404','明确资源未找到。'],['DEBUG边界','内部堆栈不直接公开。'],['真实存在','不同于URL类型。']],
['路径匹配成功就应返回虚构课程吗？','不应','应该','只要id大于零就应','响应要忠实于真实资源。'],
['唯一可用id改为3，保留原两次请求观察都变404。','id!=1','id!=3','404\n404'],['修复遗漏缺失判断。','if id!=1:','if False:'],
['书籍仅id一存在，访问一200、二404。',dj(String.raw`from django.http import Http404
def book(request,id):
    if id!=1:
        raise Http404('书籍不存在')
    return JsonResponse({'title':'星图'})
urlpatterns=[path('books/<int:id>/',book)]
c=Client();print(c.get('/books/1/').status_code)
print(c.get('/books/2/').status_code)`),'200\n404']),
d(16,'重定向与返回路径','完成写入后明确去向，不接受任意外部跳转。',[
'表单成功常用重定向返回列表，减少刷新重复提交。redirect可按命名路由生成目标，Location响应头让客户端知道下一步去哪里。',
'本例start跳到命名home，先检查302和Location，再follow取得最终课程首页。重定向响应与最终页面是两次请求，测试分别核对。',
'用户提供next时不能无条件跳转任意域名，应该校验允许主机与安全方案。地址栏里一个参数不代表平台愿意把用户送到那里。',
'登录返回路径和按钮返回历史也需明确，不能每次点侧栏都强行跳回首页。当前例子只验证服务器重定向协议。',
'核对起点、目标和最终正文，再改命名路由观察关系。不要只看浏览器最后一页就忽略中间是否错误循环。'
],dj(String.raw`from django.shortcuts import redirect
def home(request):
    return JsonResponse({'title':'课程首页'})
def start(request):
    return redirect('home')
urlpatterns=[path('home/',home,name='home'),path('start/',start)]
c=Client();r=c.get('/start/')
print(r.status_code,r.headers['Location'])
print(c.get('/start/',follow=True).json()['title'])`),'302 /home/\n课程首页',
[['redirect','按明确目标返回重定向。'],['Location','下一请求地址。'],['next边界','不信任任意外部跳转。']],
['next参数给什么网址都应直接跳吗？','不应，需允许主机等验证','应该','只要以http开头就应','跳转目标属于外部输入。'],
['主页标题改为学习首页。','课程首页','学习首页','302 /home/\n学习首页'],['修复重定向路由名不存在。',"redirect('home')","redirect('homes')"],
['阅读起点跳到命名books主页，验证302与书单首页。',dj(String.raw`from django.shortcuts import redirect
def books(request):
    return JsonResponse({'title':'书单首页'})
def start(request):
    return redirect('books')
urlpatterns=[path('books/',books,name='books'),path('start/',start)]
c=Client();r=c.get('/start/')
print(r.status_code,r.headers['Location'])
print(c.get('/start/',follow=True).json()['title'])`),'302 /books/\n书单首页']),
d(17,'RequestFactory与Client差别','直接视图单测不经过完整路由和中间件。',[
'RequestFactory生成请求对象供直接调用视图，适合小范围单测。它不会自动走完整URL解析与中间件，不能用它证明会话、认证和CSRF链路正确。',
'本例直接构造带limit三的GET，调用函数取得JsonResponse，再读取正文。这个结果验证视图本身，Client则另走框架请求处理。',
'直接请求默认没有中间件注入的user等属性，需要时用明确测试替身，但替身不是真实登录成功证据。权限集成仍需Client或浏览器。',
'小范围测试有价值，不必每个纯计算都启动服务器；范围说明同样重要，不能把所有测试都叫端到端。',
'核对3，再换参数观察。知道哪层没有执行，才能判断一次通过还有哪些未知。'
],dj(String.raw`import json
from django.test import RequestFactory
def lessons(request):
    return JsonResponse({'limit':int(request.GET.get('limit','5'))})
request=RequestFactory().get('/lessons/',{'limit':'3'})
response=lessons(request)
print(json.loads(response.content)['limit'])`),'3',
[['RequestFactory','直接视图测试请求。'],['中间件边界','不会自动执行完整链路。'],['单测范围','与Client和浏览器区分。']],
['RequestFactory直接调用能证明CSRF中间件通过吗？','不能','能','只要有POST就能','未执行的层不能据此下结论。'],
['直接参数改为8。',"{'limit':'3'}","{'limit':'8'}",'8'],['修复视图忽略提供参数。',"request.GET.get('limit','5')","'5'"],
['直接阅读视图请求页数12并核对响应值。',dj(String.raw`import json
from django.test import RequestFactory
def reading(request):
    return JsonResponse({'pages':int(request.GET.get('pages','10'))})
r=reading(RequestFactory().get('/reading/',{'pages':'12'}))
print(json.loads(r.content)['pages'])`),'12'])
]],
['模板、静态资源与界面反馈',[
d(4,'模板转义与展示上下文','让用户教材文字按文本显示，不随意执行标签。',[
'Django模板读取上下文变量并默认转义常见HTML特殊字符，适合把学生笔记当文字展示。变量中含标签，不应自动变成可执行页面内容。',
'本例把<课程>放进p，输出应是实体而不是实际课程标签。模板语法与Python表达式不同，不是把任意代码放双花括号就会执行。',
'safe会标记不再按普通方式转义，只应在确有可信来源与清洗策略时使用。不能为了保留排版把所有用户输入都加safe。',
'HTML文本、属性、URL与JavaScript还有各自上下文，自动转义不覆盖所有安全问题。尤其应给属性加引号，并对动态URL与样式另设范围。',
'核对实体源码，再在真实浏览器看原文字。理解输出解释方式，比只看到屏幕上有几个尖括号更重要。'
],dj(String.raw`from django.template import Template,Context
template=Template('<p>{{ text }}</p>')
print(template.render(Context({'text':'<课程>'})))`),'<p>&lt;课程&gt;</p>',
[['Context','提供模板读取的数据。'],['自动转义','用户文字不直接当标签。'],['safe边界','可信内容才可跳过普通转义。']],
['为了保留学生代码排版应全部加safe吗？','不应','应该','只要来自账号就可信','来源与输出上下文都要考虑。'],
['文字改为<笔记>。','<课程>','<笔记>','<p>&lt;笔记&gt;</p>'],['修复把不可信内容标为safe。','{{ text }}','{{ text|safe }}'],
['模板安全显示<星图>文字。',dj(String.raw`from django.template import Template,Context
print(Template('<p>{{ title }}</p>').render(Context({'title':'<星图>'})))`),'<p>&lt;星图&gt;</p>']),
d(18,'循环、条件与空列表','让没有内容也有清楚反馈。',[
'模板负责展示，不应承担所有数据库与业务计算。视图先提供结构清楚的清单，模板for逐项呈现，empty为合法空结果给出提示。',
'本例两门课按顺序输出，空列表显示暂无课程。空结果不叫服务器失败，也不应留一大片空白让学生猜测是否卡住。',
'条件可以按当前数据决定显示，但复杂筛选最好在视图或查询中明确完成。不要每个模板循环都触发一次数据库访问制造性能问题。',
'默认转义仍保留，即使在for内部也不意味着所有字段可信。字段缺失不应靠一串空白掩盖，接口与模板上下文需共同约定。',
'核对有内容和空列表两条路径，再增加一项。学习页的条理来自明确数据与状态，不是把所有提示都并列堆上去。'
],dj(String.raw`from django.template import Template,Context
template=Template('{% for name in items %}{{ name }}|{% empty %}暂无课程{% endfor %}')
print(template.render(Context({'items':['HTML','CSS']})))
print(template.render(Context({'items':[]})))`),'HTML|CSS|\n暂无课程',
[['for/empty','列表与空结果分别展示。'],['上下文约定','展示读取结构清楚数据。'],['职责边界','复杂业务不塞模板。']],
['空列表一定说明服务故障吗？','不一定，可以合法为空','一定','只要没有li就是故障','空状态与错误不同。'],
['第二门改为Vue。',"['HTML','CSS']","['HTML','Vue']",'HTML|Vue|\n暂无课程'],['修复空结果提示写成加载失败。','暂无课程','加载失败'],
['阅读模板列出星图和远行，空列表显示暂无图书。',dj(String.raw`from django.template import Template,Context
t=Template('{% for title in books %}{{ title }}|{% empty %}暂无图书{% endfor %}')
print(t.render(Context({'books':['星图','远行']})))
print(t.render(Context({'books':[]})))`),'星图|远行|\n暂无图书']),
d(19,'模板继承与内容插槽','公共外壳稳定，页面只填写必要区域。',[
'多个学习页面共享标题和正文外壳，可以用模板继承减少重复。父模板定义block，子模板extends并覆盖同名区域，而不是每页复制完整HTML。',
'本例locmem.Loader提供两份真实模板源，方便单文件直接运行。页面标题来自上下文，正文覆盖父级默认内容，模板名与块名必须对应。',
'继承和include不同，前者填父级块，后者插入另一个片段。先确定复用职责，不为两行文字建立过深继承树。',
'子模板内容仍按当前上下文转义，继承不让不可信数据自动安全。复杂数据应在视图准备，而不是依赖模板内部隐式修改。',
'核对标题PHP和本课练习，再改错子块名观察回到父默认。结构复用只有真实渲染才能验证。'
],dj(String.raw`from django.template import Engine,Context
templates={'base.html':'<h1>{{ title }}</h1><main>{% block body %}默认正文{% endblock %}</main>','lesson.html':'{% extends "base.html" %}{% block body %}本课练习{% endblock %}'}
engine=Engine(loaders=[('django.template.loaders.locmem.Loader',templates)])
print(engine.get_template('lesson.html').render(Context({'title':'PHP'})))`),'<h1>PHP</h1><main>本课练习</main>',
[['extends','使用父模板外壳。'],['block','子页面覆盖明确区域。'],['Loader','按模板名取得源内容。']],
['子块名与父块不同会自动猜对吗？','不会','会','只有中文块名会','接口名称必须对应。'],
['页面标题改为SQL。',"{'title':'PHP'}","{'title':'SQL'}",'<h1>SQL</h1><main>本课练习</main>'],['修复子模板块名写错。','{% block body %}本课练习','{% block typo %}本课练习'],
['阅读父模板标题与正文块，子模板填写读例子。',dj(String.raw`from django.template import Engine,Context
sources={'base.html':'<h1>{{ title }}</h1>{% block content %}默认{% endblock %}','book.html':'{% extends "base.html" %}{% block content %}读例子{% endblock %}'}
engine=Engine(loaders=[('django.template.loaders.locmem.Loader',sources)])
print(engine.get_template('book.html').render(Context({'title':'星图'})))`),'<h1>星图</h1>读例子']),
d(20,'静态URL与实际文件服务','生成地址不等于已部署文件。',[
'CSS等静态资源通常由STATIC_URL组织地址，上传资料的MEDIA又是另一种范围。不要把用户上传内容放成可执行服务器脚本。',
'本例显式设置/static/，static工具生成course.css地址。它不创建文件、不验证公网能下载，真实项目还要配置静态目录与生产收集服务。',
'开发runserver的静态处理与生产服务器不同，collectstatic也是收集产物而非自动上线。资源404应查实际文件与路径，不只改页面颜色。',
'数据库、配置和会话文件不应放进公开静态目录。路径允许列表与权限仍重要，不能因文件名后缀看起来普通就公开读取。',
'核对生成地址，再在配套工程实际请求CSS检查状态。地址与真实文件证据分开，避免产生已经部署的错觉。'
],dj(String.raw`settings.STATIC_URL='/static/'
from django.templatetags.static import static
print(static('course.css'))`),'/static/course.css',
[['STATIC_URL','静态资源URL前缀。'],['static','按配置生成地址。'],['实际服务','生成地址不代表文件可下载。']],
['static生成URL就证明文件已发布吗？','不能','能','只要以/static开头就能','地址映射与文件服务不同。'],
['资源名改为study.css。','course.css','study.css','/static/study.css'],['修复前缀误设为assets。',"STATIC_URL='/static/'","STATIC_URL='/assets/'"],
['阅读资源reading.css生成/static/reading.css。',dj(String.raw`settings.STATIC_URL='/static/'
from django.templatetags.static import static
print(static('reading.css'))`),'/static/reading.css']),
d(21,'Messages与一次性反馈','操作成功后跨重定向传递简短说明。',[
'表单保存后重定向到列表，需要一条明确反馈，Messages可以把简短消息带到下一次展示。它不是永久学习记录，不应存完整私人教材。',
'本例启用消息中间件，POST登记任务已完成并重定向，done读取消息。第二次再读为空，说明消息被消费，不会每次刷新都重复成功提示。',
'消息储存依赖会话或Cookie等机制，不能在缺少中间件时期待自动工作。本文Client默认不强制CSRF，只测试消息流，后面单独真实校验。',
'成功消息应只在实际操作成功后添加，不能无论异常都显示已保存。错误应有可修正说明，避免用户再次点击产生重复提交。',
'核对第一次消息与第二次数量零，再把重定向目标改错观察失败。及时反馈能让操作更舒服，但仍要忠实于真实状态。'
],dj(String.raw`settings.MIDDLEWARE+=['django.contrib.messages.middleware.MessageMiddleware']
from django.contrib import messages
from django.contrib.messages import get_messages
from django.shortcuts import redirect
def start(request):
    messages.success(request,'任务已完成')
    return redirect('/done/')
def done(request):
    return JsonResponse({'messages':[str(x) for x in get_messages(request)]})
urlpatterns=[path('start/',start),path('done/',done)]
c=Client();print(c.post('/start/',follow=True).json()['messages'][0])
print(len(c.get('/done/').json()['messages']))`),'任务已完成\n0',
[['Messages','跨请求简短反馈。'],['消费语义','展示后不再反复显示。'],['真实结果','反馈不应伪造保存成功。']],
['Messages适合当永久学情数据库吗？','不适合','适合','只要中文消息就适合','短反馈与长期记录寿命不同。'],
['成功说明改为阅读已记录。','任务已完成','阅读已记录','阅读已记录\n0'],['修复消息未被登记。',"messages.success(request,'任务已完成')",'pass'],
['阅读消息跨重定向显示书籍已加入，随后清空。',dj(String.raw`settings.MIDDLEWARE+=['django.contrib.messages.middleware.MessageMiddleware']
from django.contrib import messages
from django.contrib.messages import get_messages
from django.shortcuts import redirect
def add(request):
    messages.success(request,'书籍已加入')
    return redirect('/books/')
def books(request):
    return JsonResponse({'messages':[str(x) for x in get_messages(request)]})
urlpatterns=[path('add/',add),path('books/',books)]
c=Client();print(c.post('/add/',follow=True).json()['messages'][0])
print(len(c.get('/books/').json()['messages']))`),'书籍已加入\n0'])
]],
['表单验证、错误与CSRF',[
d(5,'Form与cleaned_data','先验证再使用解析结果。',[
'Django Form把输入解析、字段约束与错误组织起来。只有is_valid通过后，cleaned_data才是符合声明约定的数据，不直接信任request.POST原始文字。',
'本例分钟IntegerField范围零到一百二十，文字零通过后得到整数零。负数失败，错误保留字段位置，学生知道修改哪里。',
'合法零不能再次用真假判断当作缺失，验证函数已经分清失败。浏览器min/max只是辅助，服务端Form仍是必要边界。',
'Form验证成功不自动保存数据库，ModelForm等另有保存能力。输入合法、业务完成和持久化各要真实证据。',
'核对True、0和负数False，再输入abc观察错误。通俗反馈应指向分钟规则，不统一叫连接失败。'
],dj(String.raw`from django import forms
class StudyForm(forms.Form):
    minutes=forms.IntegerField(min_value=0,max_value=120)
valid=StudyForm({'minutes':'0'})
print(valid.is_valid())
print(valid.cleaned_data['minutes'])
print(StudyForm({'minutes':'-1'}).is_valid())`),'True\n0\nFalse',
[['Form','输入解析与校验。'],['cleaned_data','通过校验后的数据。'],['字段错误','指导具体修正位置。']],
['调用Form构造函数就能直接信任cleaned_data吗？','不能，先is_valid','能','只要数字字符串就能','构造与验证分开。'],
['合法分钟改为25。',"{'minutes':'0'}","{'minutes':'25'}",'True\n25\nFalse'],['修复下界拒绝合法零。','min_value=0','min_value=1'],
['阅读Form页数0到50，12成功并取得整数，负数失败。',dj(String.raw`from django import forms
class ReadingForm(forms.Form):
    pages=forms.IntegerField(min_value=0,max_value=50)
f=ReadingForm({'pages':'12'})
print(f.is_valid());print(f.cleaned_data['pages'])
print(ReadingForm({'pages':'-1'}).is_valid())`),'True\n12\nFalse']),
d(22,'字段清理与业务规则','标准字段类型之外还要说明具体含义。',[
'CharField能处理文字与常见长度，但“目标是否具体”属于业务规则。clean_title可在字段基础处理后增加明确教学约定，而不是让模型随意猜。',
'本例演示拒绝标题随便，正常理解变量通过。规则只是课堂例子，不声称凭这一个词就能判断学生真实兴趣或学习能力。',
'clean方法必须返回清理后的值，漏return可能把字段变成None。抛ValidationError让错误归到对应字段，而不直接暴露内部堆栈。',
'默认CharField已经有strip等行为，测试自定义规则应选真正能揭露新增逻辑的反例，不能只重复验证框架已有功能。',
'核对正常True与随便False，再运行漏规则版本。知道每项检查负责什么，比堆很多看起来相似的题更有用。'
],dj(String.raw`from django import forms
class GoalForm(forms.Form):
    title=forms.CharField(min_length=2,max_length=100)
    def clean_title(self):
        value=self.cleaned_data['title']
        if value=='随便':
            raise forms.ValidationError('请写一个具体目标')
        return value
print(GoalForm({'title':'理解变量'}).is_valid())
print(GoalForm({'title':'随便'}).is_valid())`),'True\nFalse',
[['clean_title','字段级业务规则。'],['ValidationError','让错误归入字段。'],['有效反例','区分自定义规则与内置功能。']],
['CharField长度正确就证明目标足够具体吗？','不能','能','只要两个字就能','业务语义不同于类型长度。'],
['正常目标改为练习数组。','理解变量','练习数组','True\nFalse'],['修复漏掉课堂业务规则。',"if value=='随便':",'if False:'],
['阅读目标Form拒绝随便读，正常读懂案例通过。',dj(String.raw`from django import forms
class ReadingGoal(forms.Form):
    title=forms.CharField(min_length=2)
    def clean_title(self):
        value=self.cleaned_data['title']
        if value=='随便读':
            raise forms.ValidationError('请写具体阅读目标')
        return value
print(ReadingGoal({'title':'读懂案例'}).is_valid())
print(ReadingGoal({'title':'随便读'}).is_valid())`),'True\nFalse']),
d(23,'跨字段校验与非字段错误','先有合法字段，再判断它们的关系。',[
'开始和结束分别是合法数字，不表示结束一定晚于开始。Form.clean适合检查跨字段关系，并把整体错误与单字段格式错误分开。',
'本例start/end都零到一百二十，结束小于开始时拒绝。先super.clean取得已清理数据，某字段本身无效可能缺失，所以读取要考虑None。',
'合法零仍需参与比较，不能用if start and end跳过零边界。已知字段类型与相互约束需要共同满足。',
'非字段错误可在表单顶部清楚展示，字段错误放对应输入旁边。不要把所有问题拼成一大段不知改哪里的话。',
'核对3到9有效、9到3无效，再测试零到零是否按当前约定允许。关系规则要明确而可复现。'
],dj(String.raw`from django import forms
class Window(forms.Form):
    start=forms.IntegerField(min_value=0,max_value=120)
    end=forms.IntegerField(min_value=0,max_value=120)
    def clean(self):
        data=super().clean();start=data.get('start');end=data.get('end')
        if start is not None and end is not None and end<start:
            raise forms.ValidationError('结束不能早于开始')
        return data
print(Window({'start':'3','end':'9'}).is_valid())
print(Window({'start':'9','end':'3'}).is_valid())`),'True\nFalse',
[['Form.clean','检查跨字段关系。'],['非字段错误','整体关系而非某一类型。'],['缺失处理','字段失败后可能没有值。']],
['两个字段各自合法就一定关系正确吗？','不一定','一定','只要有max_value就一定','组合还需业务约束。'],
['有效窗口改为0到0。',"{'start':'3','end':'9'}","{'start':'0','end':'0'}",'True\nFalse'],['修复关系方向反了。','end<start','end>start'],
['阅读页码起止各非负，结束不能小于起点，12到20有效反向无效。',dj(String.raw`from django import forms
class Pages(forms.Form):
    start=forms.IntegerField(min_value=0)
    end=forms.IntegerField(min_value=0)
    def clean(self):
        data=super().clean();a=data.get('start');b=data.get('end')
        if a is not None and b is not None and b<a:
            raise forms.ValidationError('页码顺序错误')
        return data
print(Pages({'start':'12','end':'20'}).is_valid())
print(Pages({'start':'20','end':'12'}).is_valid())`),'True\nFalse']),
d(24,'绑定表单与错误代码','初始展示、已提交和验证失败分别处理。',[
'Form()通常是未绑定初始表单，Form(data)才表示已提交输入。初始页面不应一打开就显示所有必填错误，状态要与用户是否提交对应。',
'本例未绑定is_bound False，提交零分钟is_valid True并得到0；abc产生稳定错误代码invalid。人类提示可翻译，程序判断优先用明确代码。',
'错误表单应保留原输入便于修正，不每次失败都让学生重填全部。cleaned_data只使用已经通过的字段，不能混入错误原值。',
'字段widget控制展示，校验规则仍在服务端。把input颜色改红不等于实际拒绝非法内容，浏览器与后端要共同反馈。',
'核对未绑定、合法零与格式错误，说明每步状态。清楚的表单流程减少操作负担，也避免给人卡死感。'
],dj(String.raw`from django import forms
class Minutes(forms.Form):
    minutes=forms.IntegerField(min_value=0)
print(Minutes().is_bound)
f=Minutes({'minutes':'0'});print(f.is_valid());print(f.cleaned_data['minutes'])
bad=Minutes({'minutes':'abc'});bad.is_valid()
print(bad.errors.as_data()['minutes'][0].code)`),'False\nTrue\n0\ninvalid',
[['is_bound','是否绑定用户提交。'],['错误代码','稳定可判断的失败类型。'],['保留输入','失败便于修正。']],
['初始未提交表单应总立刻显示必填错误吗？','不应，区分展示与提交状态','应该','只要网页高级就应该','反馈应符合用户当前操作。'],
['合法值改为12。',"{'minutes':'0'}","{'minutes':'12'}",'False\nTrue\n12\ninvalid'],['修复格式错误代码被误读为验证值。',"bad.errors.as_data()['minutes'][0].code","bad.errors.as_data()['minutes'][0].message"],
['阅读页数表单初始未绑定，提交12合法，abc错误代码invalid。',dj(String.raw`from django import forms
class Reading(forms.Form):
    pages=forms.IntegerField(min_value=0,max_value=50)
print(Reading().is_bound)
f=Reading({'pages':'12'});print(f.is_valid());print(f.cleaned_data['pages'])
bad=Reading({'pages':'abc'});bad.is_valid()
print(bad.errors.as_data()['pages'][0].code)`),'False\nTrue\n12\ninvalid']),
d(25,'CSRF与强制校验客户端','不让测试默认豁免掩盖真实保护。',[
'Django测试Client默认可能跳过CSRF校验，普通POST成功不能证明真实浏览器安全。要测试保护，应显式enforce_csrf_checks=True并走令牌与Cookie。',
'本例token视图调用get_token，响应中间件设置Cookie；同一客户端缺头POST403，带匹配X-CSRFToken后200。没有使用csrf_exempt绕过问题。',
'令牌检查与登录授权不同，正确令牌不允许修改别人记录。Cookie和Header来源也要在实际浏览器或HTTP中检查，不只构造一个假request。',
'生产HTTPS与来源配置另有要求，当前仅本机教学。框架提供机制还需按实际中间件与请求路径验证，不能只看名字里有Csrf。',
'核对403和200，再故意关闭强制检查看反例。这样的测试能防止“全绿”却没有覆盖真正保护。'
],dj(String.raw`from django.middleware.csrf import get_token
def token(request):
    return JsonResponse({'csrf':get_token(request)})
def submit(request):
    return JsonResponse({'ok':True})
urlpatterns=[path('token/',token),path('submit/',submit)]
c=Client(enforce_csrf_checks=True)
value=c.get('/token/').json()['csrf']
print(c.post('/submit/').status_code)
print(c.post('/submit/',HTTP_X_CSRFTOKEN=value).status_code)`),'403\n200',
[['enforce_csrf_checks','真实启用测试保护。'],['get_token','令牌与Cookie协作。'],['权限分离','CSRF不替代所有权。']],
['默认Client的POST200就证明CSRF正确吗？','不能','能','只要视图POST就能','测试默认可能跳过这一层。'],
['提交路径整体改为save。','submit/','save/','403\n200'],['修复测试没有启用CSRF。','Client(enforce_csrf_checks=True)','Client()'],
['阅读令牌视图和修改入口，强制检查缺令牌403、匹配200。',dj(String.raw`from django.middleware.csrf import get_token
def token(request):
    return JsonResponse({'csrf':get_token(request)})
def read(request):
    return JsonResponse({'ok':True})
urlpatterns=[path('token/',token),path('read/',read)]
c=Client(enforce_csrf_checks=True);value=c.get('/token/').json()['csrf']
print(c.post('/read/').status_code)
print(c.post('/read/',HTTP_X_CSRFTOKEN=value).status_code)`),'403\n200'])
]],
['模型、表与基本ORM',[
d(6,'Model与数据库表','模型声明不等于数据库表已经建立。',[
'Model描述字段与关系，真正数据库需要相应表结构。常规工程用迁移建立或修改表，单文件课堂使用schema_editor显式创建自己的内存表。',
'本例Lesson有标题与分钟，创建表后objects.create实际插入，count查询真实结果。没有启动网站，也没有写入真实账号库。',
'app_label用于这份独立模型示例，正式项目应使用已安装应用和迁移文件，不把单文件教学技巧当完整工程组织方式。',
'字段类型能帮助生成结构，业务校验与数据库约束仍要分别理解。save不自动替你调用所有full_clean规则，下一节会明确区分。',
'核对一条与25分钟，再改值读回。模型类存在、表存在和记录保存是三项不同证据。'
],dj(String.raw`from django.db import models,connection
class Lesson(models.Model):
    title=models.CharField(max_length=100)
    minutes=models.IntegerField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    Lesson.objects.create(title='PHP',minutes=25)
    print(Lesson.objects.count())
    print(Lesson.objects.get(title='PHP').minutes)
finally:
    connection.close()`),'1\n25',
[['Model','声明字段与关系。'],['迁移/建表','数据库结构需要实际建立。'],['objects','ORM查询与写入入口。']],
['只定义Model类就保证数据库表存在吗？','不保证','保证','只要名字首字母大写就保证','声明与数据库结构不同。'],
['分钟改为30。','minutes=25','minutes=30','1\n30'],['修复读取了标题而非分钟。',"get(title='PHP').minutes","get(title='PHP').title"],
['建立Book内存表，插星图12页，查询一条与12。',dj(String.raw`from django.db import models,connection
class Book(models.Model):
    title=models.CharField(max_length=100)
    pages=models.IntegerField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    Book.objects.create(title='星图',pages=12)
    print(Book.objects.count());print(Book.objects.get(title='星图').pages)
finally:
    connection.close()`),'1\n12']),
d(26,'迁移文件与实际migrate','区分生成结构变更与执行到数据库。',[
'makemigrations生成模型变更文件，migrate将迁移计划执行到数据库。两步职责不同，不应看到文件生成就说表已经建好。',
'本例对独立内存库执行内置应用迁移，检查auth_user表存在，再执行一次验证已应用计划不会重复创建表。输出只核对事实，不打印不稳定日志。',
'正式项目要把迁移文件纳入版本管理并审查数据变化，不能为消除错误就随意删除旧迁移。真实数据库操作前还需备份与适合部署流程。',
'课堂只修改本程序新建内存库，不迁移已有网站。迁移成功不等于用户权限与业务内容正确，后续仍需实际请求测试。',
'核对表存在True与重复执行数量不变True，再比较只生成未执行的差别。数据库结构的证据来自真实表而非命令名字。'
],dj(String.raw`from django.core.management import call_command
from django.db import connection
call_command('migrate',verbosity=0)
tables=connection.introspection.table_names()
print('auth_user' in tables)
call_command('migrate',verbosity=0)
print(len(connection.introspection.table_names())==len(tables))
connection.close()`),'True\nTrue',
[['makemigrations','生成结构变更文件。'],['migrate','实际应用迁移计划。'],['迁移记录','避免重复执行已应用变更。']],
['生成迁移文件就说明数据库已修改了吗？','没有，还需执行计划','说明已经修改','文件名含initial就说明','计划与执行分开。'],
['改为检查django_migrations记录表。','auth_user','django_migrations','True\nTrue'],['修复遗漏实际执行迁移。',"call_command('migrate',verbosity=0)",'pass'],
['对独立内存库迁移并确认django_content_type表存在。',dj(String.raw`from django.core.management import call_command
from django.db import connection
call_command('migrate',verbosity=0)
print('django_content_type' in connection.introspection.table_names())
connection.close()`),'True']),
d(27,'字段验证、choices与full_clean','类型、校验与数据库约束不是同一层。',[
'模型字段可以声明验证器与choices，但普通save不自动等同于调用全部full_clean。输入层Form、模型验证与数据库约束需要按职责配合。',
'本例分钟MinValueValidator零、状态TextChoices只有todo/done，显式full_clean检查合法零、负数和未知状态。没有把校验失败偷偷保存。',
'choices帮助表达允许集合，不一定自动建立所有数据库CHECK，存储不变量可另加约束。用户不能因为字段名叫done就传任意文字。',
'full_clean可能检查唯一与约束，因此本例先建立内存表，避免把表不存在当字段错误。真实工程结构通过迁移维护。',
'核对True、False、False，再观察去掉验证器会漏掉负值。知道规则在哪层生效，才不会只靠看字段声明就过早下结论。'
],dj(String.raw`from django.db import models,connection
from django.core.validators import MinValueValidator
from django.core.exceptions import ValidationError
class Lesson(models.Model):
    class State(models.TextChoices):
        TODO='todo','待学习'
        DONE='done','已完成'
    minutes=models.IntegerField(validators=[MinValueValidator(0)])
    state=models.CharField(max_length=8,choices=State.choices)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
def valid(item):
    try:
        item.full_clean();return True
    except ValidationError:
        return False
try:
    print(valid(Lesson(minutes=0,state='todo')))
    print(valid(Lesson(minutes=-1,state='todo')))
    print(valid(Lesson(minutes=1,state='wrong')))
finally:
    connection.close()`),'True\nFalse\nFalse',
[['full_clean','显式运行模型校验。'],['TextChoices','有限允许状态。'],['数据库约束','与Python验证层不同。']],
['普通save必定自动执行完整full_clean吗？','不能这样假定','必定','只要有choices就必定','写入与显式校验并非同一操作。'],
['合法零改为5分钟。',"Lesson(minutes=0,state='todo')","Lesson(minutes=5,state='todo')",'True\nFalse\nFalse'],['修复分钟验证下界放宽。','MinValueValidator(0)','MinValueValidator(-10)'],
['阅读模型页数非负，显式full_clean验证12与负1。',dj(String.raw`from django.db import models,connection
from django.core.validators import MinValueValidator
from django.core.exceptions import ValidationError
class Book(models.Model):
    pages=models.IntegerField(validators=[MinValueValidator(0)])
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    for n in (12,-1):
        try:
            Book(pages=n).full_clean();print(True)
        except ValidationError:
            print(False)
finally:
    connection.close()`),'True\nFalse']),
d(28,'创建、读取与指定修改','按稳定主键定位，不把整个表误改。',[
'ORM提供create、get、filter和update等操作，但仍需要明确目标范围。前端只点一项不能保证后端只修改一项，查询条件必须落到代码。',
'本例创建两门待学课，只按first.pk修改第一门完成，读回True与False。未知主键exists False，避免把查无结果误当数据库故障。',
'get适合期望一条，会对没有或多条抛对应异常；filter返回可继续组合的查询。不要把每次查询都转全部列表再在Python里猜目标。',
'update直接作用数据库，不自动执行每个实例save与信号，后面会单独对比。真实用户系统还需把owner加入修改范围。',
'核对两条状态与不存在结果，再故意改错主键。读回真实变化，比只看到更新函数没有报错更可靠。'
],dj(String.raw`from django.db import models,connection
class Lesson(models.Model):
    title=models.CharField(max_length=100)
    done=models.BooleanField(default=False)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    first=Lesson.objects.create(title='PHP');second=Lesson.objects.create(title='SQL')
    Lesson.objects.filter(pk=first.pk).update(done=True)
    print(Lesson.objects.get(pk=first.pk).done)
    print(Lesson.objects.get(pk=second.pk).done)
    print(Lesson.objects.filter(pk=999).exists())
finally:
    connection.close()`),'True\nFalse\nFalse',
[['主键','稳定记录身份。'],['get/filter','单条与查询集合区别。'],['修改范围','数据库条件落实用户意图。']],
['只点一行就保证后端不会改全表吗？','不保证','保证','只要ORM就保证','范围必须在查询中明确。'],
['第二门标题改为Vue。',"title='SQL'","title='Vue'",'True\nFalse\nFalse'],['修复没有限制目标导致全部完成。','filter(pk=first.pk).update','all().update'],
['建立两本未读书，只按第二本主键标为已读。',dj(String.raw`from django.db import models,connection
class Book(models.Model):
    title=models.CharField(max_length=100)
    read=models.BooleanField(default=False)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    a=Book.objects.create(title='星图');b=Book.objects.create(title='远行')
    Book.objects.filter(pk=b.pk).update(read=True)
    print(Book.objects.get(pk=a.pk).read);print(Book.objects.get(pk=b.pk).read)
finally:
    connection.close()`),'False\nTrue']),
d(29,'QuerySet惰性与缓存','知道何时真的发出数据库查询。',[
'构造QuerySet通常只是描述查询，直到遍历等操作才访问数据库。理解何时执行，能避免误把一个filter对象当作已经读取完所有数据。',
'本例CaptureQueriesContext记录实际查询，创建qs时零次，第一次list一次，再遍历同一qs复用结果仍一次。这里统计限定在观察上下文内。',
'新的QuerySet或特定操作可能发新查询，不能把一次缓存概括成全站永久缓存。私人数据与跨请求缓存还需明确身份和失效范围。',
'优化前先用实际查询数定位，不凭直觉堆缓存。调试查询工具也不应把真实秘密和全部学生资料写到公开日志。',
'核对0、1、1，再故意提前list看第一次已有查询。可观察证据帮助学生解释性能，而不是只说ORM慢。'
],dj(String.raw`from django.db import models,connection
from django.test.utils import CaptureQueriesContext
class Lesson(models.Model):
    done=models.BooleanField(default=False)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    Lesson.objects.create(done=False)
    with CaptureQueriesContext(connection) as queries:
        qs=Lesson.objects.filter(done=False)
        print(len(queries))
        list(qs);print(len(queries))
        list(qs);print(len(queries))
finally:
    connection.close()`),'0\n1\n1',
[['惰性查询','组合条件与实际执行分开。'],['QuerySet缓存','同一对象结果可复用。'],['查询计数','用实际证据找性能问题。']],
['一条QuerySet缓存等于全站永久缓存吗？','不等于','等于','只有整数不等于','对象范围与失效规则不同。'],
['改为查询已完成状态。','filter(done=False)','filter(done=True)','0\n1\n1'],['修复构造时提前执行。','qs=Lesson.objects.filter(done=False)','qs=list(Lesson.objects.filter(done=False))'],
['阅读QuerySet第一次遍历查询一次，第二次复用，检查0、1、1。',dj(String.raw`from django.db import models,connection
from django.test.utils import CaptureQueriesContext
class Book(models.Model):
    pages=models.IntegerField(default=12)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    Book.objects.create()
    with CaptureQueriesContext(connection) as q:
        books=Book.objects.all();print(len(q))
        list(books);print(len(q))
        list(books);print(len(q))
finally:
    connection.close()`),'0\n1\n1'])
]],
['筛选、关系与分页',[
d(7,'QuerySet筛选与稳定排序','筛选不删除来源，顺序要明确。',[
'filter生成符合条件的查询，不会删除其他记录。展示待学课程只是当前视图范围，不能把它当作整门课总量或直接覆盖原清单。',
'本例两条待学25、30与一条完成10，筛选done False后按分钟升序得到25、30。order_by明确规则，不依赖数据库偶然返回顺序。',
'字段查找可组合范围、文本等条件，输入仍应验证。动态排序字段要允许列表，不能把任意客户端名称直接交给数据库。',
'分页前保持稳定排序，复杂情况下可加主键作为同值次序。查询合法也不代表有权访问，真实系统加用户范围。',
'核对25、30，再改筛选或分钟观察。展示范围与原始数据分工清楚，学情统计才不容易自相矛盾。'
],dj(String.raw`from django.db import models,connection
class Lesson(models.Model):
    minutes=models.IntegerField()
    done=models.BooleanField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    Lesson.objects.bulk_create([Lesson(minutes=25,done=False),Lesson(minutes=10,done=True),Lesson(minutes=30,done=False)])
    values=Lesson.objects.filter(done=False).order_by('minutes','id').values_list('minutes',flat=True)
    print(','.join(map(str,values)))
finally:
    connection.close()`),'25,30',
[['filter','选择范围，不删除来源。'],['order_by','明确稳定展示顺序。'],['values_list','只取需要字段。']],
['筛出待学就说明原清单只剩待学吗？','不是，只改变查询范围','是，其他记录自动删除','只有SQLite会删除','视图与事实分开。'],
['第一条待学分钟改为20。','minutes=25','minutes=20','20,30'],['修复筛选成已完成。','filter(done=False)','filter(done=True)'],
['筛出已读书页数，按页数排序得到12、20。',dj(String.raw`from django.db import models,connection
class Book(models.Model):
    pages=models.IntegerField();read=models.BooleanField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    Book.objects.bulk_create([Book(pages=20,read=True),Book(pages=8,read=False),Book(pages=12,read=True)])
    print(','.join(map(str,Book.objects.filter(read=True).order_by('pages','id').values_list('pages',flat=True))))
finally:
    connection.close()`),'12,20']),
d(30,'Q组合与F数据库计算','条件组合和更新表达式各有职责。',[
'Q对象组合复杂条件，F表达式让数据库按当前字段值计算。它们不是同一工具，不能把条件真假和更新数值混为一个表达式。',
'本例分钟至少20或已完成的课程包含PHP与SQL，再用F将PHP分钟增加5，refresh_from_db读回30。只改Python局部变量不等于数据库已更新。',
'F更新减少读后写的某些竞争窗口，但不自动解决所有事务规则。权限范围、上限与跨字段不变量仍要验证。',
'F赋值后实例字段可能仍是表达式，读回需要明确刷新，避免把对象表示直接当数字。查询和更新都应按目标范围执行。',
'核对PHP,SQL与30，再把或改成且观察筛选变化。能解释数据库实际执行，才算会使用表达式而非只记缩写。'
],dj(String.raw`from django.db import models,connection
from django.db.models import Q,F
class Lesson(models.Model):
    title=models.CharField(max_length=100);minutes=models.IntegerField();done=models.BooleanField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    first=Lesson.objects.create(title='PHP',minutes=25,done=False)
    Lesson.objects.create(title='SQL',minutes=10,done=True)
    Lesson.objects.create(title='CSS',minutes=5,done=False)
    names=Lesson.objects.filter(Q(minutes__gte=20)|Q(done=True)).order_by('id').values_list('title',flat=True)
    print(','.join(names))
    Lesson.objects.filter(pk=first.pk).update(minutes=F('minutes')+5)
    first.refresh_from_db();print(first.minutes)
finally:
    connection.close()`),'PHP,SQL\n30',
[['Q','组合查询条件。'],['F','引用数据库当前字段计算。'],['refresh_from_db','读回实际存储值。']],
['只把Python变量加5就自动更新数据库吗？','不会','会','只要变量来自Model就会','内存修改与保存操作不同。'],
['增量改为10分钟。',"F('minutes')+5","F('minutes')+10",'PHP,SQL\n35'],['修复或条件误写为且。','Q(minutes__gte=20)|Q(done=True)','Q(minutes__gte=20)&Q(done=True)'],
['阅读页数在数据库用F加1，刷新后12变13。',dj(String.raw`from django.db import models,connection
from django.db.models import F
class Book(models.Model):
    pages=models.IntegerField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    book=Book.objects.create(pages=12)
    Book.objects.filter(pk=book.pk).update(pages=F('pages')+1)
    book.refresh_from_db();print(book.pages)
finally:
    connection.close()`),'13']),
d(31,'外键与select_related','避免每行再查询一次关联对象。',[
'外键把记录关联到另一张表，访问关联属性可能触发查询。遍历很多行时逐条查课程名，会产生常说的N加一问题，不能只看页面最终文字正确。',
'本例两条Lesson属于同一Course，select_related预先通过连接取得课程，循环读标题只发一次查询。CaptureQueriesContext提供实际次数证据。',
'select_related适用于合适的单值关联，集合关系常需其他预取方式。不要所有查询都无脑加，把只需要一个字段的简单列表变成巨大连接。',
'关系删除策略on_delete也要按业务定义，当前CASCADE仅用于独立教学表。真实学生数据删除需单独规则，不能随意沿用课堂级联。',
'核对PHP,PHP与一次查询，去掉关联预取后应变三次。性能检查用实际行为，避免只凭直觉评价ORM。'
],dj(String.raw`from django.db import models,connection
from django.test.utils import CaptureQueriesContext
class Course(models.Model):
    title=models.CharField(max_length=100)
    class Meta:
        app_label='study'
class Lesson(models.Model):
    course=models.ForeignKey(Course,on_delete=models.CASCADE)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Course);editor.create_model(Lesson)
try:
    course=Course.objects.create(title='PHP')
    Lesson.objects.bulk_create([Lesson(course=course),Lesson(course=course)])
    with CaptureQueriesContext(connection) as q:
        titles=[x.course.title for x in Lesson.objects.select_related('course').order_by('id')]
    print(','.join(titles));print(len(q))
finally:
    connection.close()`),'PHP,PHP\n1',
[['ForeignKey','关联另一条记录。'],['select_related','合适单值关系的预先连接。'],['N加一','每行再访问数据库的开销。']],
['页面文字正确就能证明查询效率合理吗？','不能，还需观察查询数','能','只要数据库小就能','结果与成本是不同维度。'],
['关联课程改为SQL。',"title='PHP'","title='SQL'",'SQL,SQL\n1'],['修复漏掉关联预取。',".select_related('course')",''],
['书籍关联书架，读取两本架名只查一次。',dj(String.raw`from django.db import models,connection
from django.test.utils import CaptureQueriesContext
class Shelf(models.Model):
    name=models.CharField(max_length=100)
    class Meta:
        app_label='study'
class Book(models.Model):
    shelf=models.ForeignKey(Shelf,on_delete=models.CASCADE)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Shelf);editor.create_model(Book)
try:
    shelf=Shelf.objects.create(name='阅读')
    Book.objects.bulk_create([Book(shelf=shelf),Book(shelf=shelf)])
    with CaptureQueriesContext(connection) as q:
        names=[b.shelf.name for b in Book.objects.select_related('shelf')]
    print(','.join(names));print(len(q))
finally:
    connection.close()`),'阅读,阅读\n1']),
d(32,'聚合、完成量与合法空集','统计事实，不把计划分钟算作已学。',[
'统计可以交给数据库聚合，但要明确筛选范围。总记录数和已完成分钟是不同指标，待做任务不应自动计成已学。',
'本例两项25完成与30待做，count二、完成总分钟25。空查询Sum显式default=0，合法空集不混成读取失败或未知。',
'聚合结果也不等于能力认证，学生手填done还需对应作答证据。这里只验证数据库统计规则，不推断真实学习效果。',
'大型查询要看索引与执行计划，不能因为聚合只写一行就假定所有规模都便宜。先让小范围规则正确，再按实测优化。',
'核对2、25、0，再改完成状态或分钟。每项统计能解释来源，学情报告才不容易误导。'
],dj(String.raw`from django.db import models,connection
from django.db.models import Sum
class Lesson(models.Model):
    minutes=models.IntegerField();done=models.BooleanField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    Lesson.objects.bulk_create([Lesson(minutes=25,done=True),Lesson(minutes=30,done=False)])
    print(Lesson.objects.count())
    print(Lesson.objects.filter(done=True).aggregate(total=Sum('minutes',default=0))['total'])
    print(Lesson.objects.filter(pk=999).aggregate(total=Sum('minutes',default=0))['total'])
finally:
    connection.close()`),'2\n25\n0',
[['aggregate','数据库计算汇总。'],['完成范围','计划与完成分开。'],['空集默认','合法零不等于失败。']],
['待做30分钟可以直接算已学吗？','不应','应','只要在数据库里就应','统计应符合实际完成定义。'],
['已完成分钟改为20。','minutes=25','minutes=20','2\n20\n0'],['修复完成范围反了。','filter(done=True)','filter(done=False)'],
['统计阅读已读12、未读8，只计12，空集0。',dj(String.raw`from django.db import models,connection
from django.db.models import Sum
class Book(models.Model):
    pages=models.IntegerField();read=models.BooleanField()
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    Book.objects.bulk_create([Book(pages=12,read=True),Book(pages=8,read=False)])
    print(Book.objects.filter(read=True).aggregate(total=Sum('pages',default=0))['total'])
    print(Book.objects.filter(pk=99).aggregate(total=Sum('pages',default=0))['total'])
finally:
    connection.close()`),'12\n0']),
d(9,'分页与空结果','区分宽容取页和严格页码错误。',[
'Paginator把有序清单分成页面，数据库QuerySet应先稳定排序。分页只是显示范围，不会删除别页内容，也不应改变总进度分母。',
'本例五项每页二，第二页3、4。空清单仍可得到合法空首页，长度零不代表网络故障。',
'get_page对某些错误页码采用宽容处理，page则可能抛EmptyPage或PageNotAnInteger。接口应按约定选择，不能每次都随机退回首页。',
'大且变化频繁的列表可能需要更合适分页方案，当前基础例子不假装覆盖所有性能场景。输入上限与权限范围仍要限制。',
'核对第二页、空结果与严格越界提示，再改页码。用户翻页应该有清楚状态，而不是莫名被拉回顶部或丢记录。'
],dj(String.raw`from django.core.paginator import Paginator,EmptyPage
p=Paginator([1,2,3,4,5],2)
print(','.join(map(str,p.get_page(2).object_list)))
print(len(Paginator([],2).get_page(1).object_list))
try:
    p.page(99)
except EmptyPage:
    print('页码越界')`),'3,4\n0\n页码越界',
[['Paginator','按页划分有序来源。'],['get_page/page','宽容与严格取页不同。'],['空结果','合法空页不是服务失败。']],
['分页前数据库顺序可一直靠偶然返回吗？','不应，明确order_by','可以','只要页面少就可以','稳定分页需要稳定顺序。'],
['改为查看第一页。','p.get_page(2)','p.get_page(1)','1,2\n0\n页码越界'],['修复每页数量误为3。','Paginator([1,2,3,4,5],2)','Paginator([1,2,3,4,5],3)'],
['阅读五本编号每页二，第三页仅5，空清单0项。',dj(String.raw`from django.core.paginator import Paginator
books=Paginator([1,2,3,4,5],2)
print(','.join(map(str,books.get_page(3).object_list)))
print(len(Paginator([],2).get_page(1).object_list))`),'5\n0'])
]],
['事务、批量修改与信号',[
d(8,'事务与失败回滚','实际查回验证没有留下半条流程。',[
'多条相关写入需要共同成功或撤销，transaction.atomic在数据库支持范围内建立事务边界。捕获异常不等于自动修正所有外部副作用。',
'本例内存表插入一条后故意RuntimeError，异常离开atomic再捕获，count应为零。不要在已破坏事务内部继续任意查询掩盖错误。',
'数据库事务不撤销已发送邮件、外部HTTP或文件写入，相关操作可结合on_commit等机制安排。每个边界对应不同资源。',
'正式环境还需考虑并发、隔离级别与重试，当前只验证单机失败一致性。课堂不修改任何已有账号库。',
'核对零条，再故意把插入移出事务观察反例。真正数据库结果比只看atomic关键字更可靠。'
],dj(String.raw`from django.db import models,connection,transaction
class Lesson(models.Model):
    title=models.CharField(max_length=100)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    try:
        with transaction.atomic():
            Lesson.objects.create(title='PHP')
            raise RuntimeError('教学中断')
    except RuntimeError:
        pass
    print(Lesson.objects.count())
finally:
    connection.close()`),'0',
[['atomic','数据库事务边界。'],['异常回滚','失败不留下部分写入。'],['外部副作用','不由数据库自动撤销。']],
['atomic会自动撤销已发送HTTP吗？','不会','会','只要异常都能撤销','atomic 约束同一数据库事务中的写入。外部服务已经收到的 HTTP 请求不在这个事务里，本地回滚无法撤回它。需要等提交成功后再触发的操作，可安排在提交成功之后执行。'],
['教学标题改为SQL。',"title='PHP'","title='SQL'",'0'],['修复写入未处于事务。',"with transaction.atomic():\n            Lesson.objects.create(title='PHP')","with transaction.atomic():\n            pass\n        Lesson.objects.create(title='PHP')\n        with transaction.atomic():"],
['阅读表插星图后模拟失败，atomic退出后查询零。',dj(String.raw`from django.db import models,connection,transaction
class Book(models.Model):
    title=models.CharField(max_length=100)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    try:
        with transaction.atomic():
            Book.objects.create(title='星图')
            raise RuntimeError('中断')
    except RuntimeError:
        pass
    print(Book.objects.count())
finally:
    connection.close()`),'0']),
d(33,'批量update与范围','批量操作高效，但不等于逐条save。',[
'QuerySet.update直接修改符合条件的记录，适合明确批量更新。它不会逐个调用实例save，也不自动发送相同保存信号，不能把两种流程混为一谈。',
'本例两条待学全部设完成，update返回受影响数量二，随后数据库完成数二。条件是实际修改范围，必须明确。',
'真实系统还要限定用户所有权，不能一个all误改所有同学。字段验证也不能因为批量就忽略，重要不变量由数据库约束守住。',
'批量效率需要实际查询与业务验证，不是所有操作都应该批量。需要逐条副作用时，要明确事务与任务安排而不是期待信号偷偷执行。',
'核对2和2，再改错筛选观察更新零条。结果与影响范围都读回，才算可靠完成修改。'
],dj(String.raw`from django.db import models,connection
class Lesson(models.Model):
    done=models.BooleanField(default=False)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    Lesson.objects.bulk_create([Lesson(),Lesson()])
    affected=Lesson.objects.filter(done=False).update(done=True)
    print(affected);print(Lesson.objects.filter(done=True).count())
finally:
    connection.close()`),'2\n2',
[['update','直接数据库批量修改。'],['影响范围','条件决定哪些记录变化。'],['save/信号','不等于逐实例保存流程。']],
['update会自动逐条调用自定义save吗？','不会','会','只要是两条就会','不同写入接口有不同生命周期。'],
['初始待学增加到三条。','[Lesson(),Lesson()]','[Lesson(),Lesson(),Lesson()]','3\n3'],['修复筛选错误导致未修改。','affected=Lesson.objects.filter(done=False)','affected=Lesson.objects.filter(done=True)'],
['两本未读书批量标已读，核对更新2与已读2。',dj(String.raw`from django.db import models,connection
class Book(models.Model):
    read=models.BooleanField(default=False)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    Book.objects.bulk_create([Book(),Book()])
    print(Book.objects.filter(read=False).update(read=True))
    print(Book.objects.filter(read=True).count())
finally:
    connection.close()`),'2\n2']),
d(34,'唯一约束与异常边界','数据库冲突后在事务外恢复。',[
'页面验证无法覆盖所有并发写入，数据库唯一约束守住真实不变量。重复名称是否允许由业务定义，不为方便测试随意禁止所有同名记录。',
'本例title unique，第一次插入PHP，再在atomic中插同名触发IntegrityError。异常离开事务后捕获，查询仍一条，连接保持可用。',
'不要在事务内部吞掉数据库错误后继续操作，可能让连接处于需要回滚状态。已知冲突与未知内部失败要分别说明。',
'约束不代替身份和资源权限，SQL安全也不等于授权。真实用户数据要按访问范围查询与修改。',
'核对重复已阻止与数量一，移除unique后应失败。真实存储反例比仅检查模型字段名字更能证明规则。'
],dj(String.raw`from django.db import models,connection,transaction,IntegrityError
class Lesson(models.Model):
    title=models.CharField(max_length=100,unique=True)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
try:
    Lesson.objects.create(title='PHP')
    blocked=False
    try:
        with transaction.atomic():
            Lesson.objects.create(title='PHP')
    except IntegrityError:
        blocked=True
    print(blocked);print(Lesson.objects.count())
finally:
    connection.close()`),'True\n1',
[['unique','真实数据库唯一性。'],['IntegrityError','已知存储约束失败。'],['事务外捕获','恢复后再查询。']],
['在atomic里吞数据库异常后可随便继续查询吗？','不应，应正确退出回滚边界','可以','只要catch就安全','连接事务状态也要恢复。'],
['两次标题改为SQL。',"title='PHP'","title='SQL'",'True\n1'],['修复漏掉唯一约束。','unique=True','unique=False'],
['书名唯一，重复星图触发冲突后仍一条。',dj(String.raw`from django.db import models,connection,transaction,IntegrityError
class Book(models.Model):
    title=models.CharField(max_length=100,unique=True)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
try:
    Book.objects.create(title='星图')
    try:
        with transaction.atomic():
            Book.objects.create(title='星图')
    except IntegrityError:
        print('重复已阻止')
    print(Book.objects.count())
finally:
    connection.close()`),'重复已阻止\n1']),
d(35,'on_commit与提交后行为','回滚的事务不应触发成功副作用。',[
'记录写入可能回滚，提前发送完成通知会让学生看到并不存在的成功。on_commit把相关动作安排在成功提交后，回滚时不执行。',
'本例在atomic内登记回调，事务里事件数零，提交后出现已提交。第二个事务故意失败，回滚回调不进入最终事件列表。',
'没有活跃事务时on_commit可能立即执行，调用位置和边界要说明。它也不是持久任务队列，进程退出与外部失败仍需适合方案。',
'通知、缓存失效和后台任务应按真实一致性需要安排，不能把任何操作都藏在隐式副作用。保持谁触发、何时触发清楚可追。',
'核对0与已提交，再把登记误改成立即执行观察失败。成功提示必须有真实提交支撑，而不只是按钮点过。'
],dj(String.raw`from django.db import transaction,connection
events=[]
with transaction.atomic():
    transaction.on_commit(lambda:events.append('已提交'))
    print(len(events))
try:
    with transaction.atomic():
        transaction.on_commit(lambda:events.append('不该执行'))
        raise RuntimeError('回滚')
except RuntimeError:
    pass
print(','.join(events))
connection.close()`),'0\n已提交',
[['on_commit','成功提交后回调。'],['回滚语义','撤销事务不触发成功副作用。'],['队列边界','不自动持久化后台任务。']],
['on_commit就是跨进程可靠队列吗？','不是','是','只要lambda就可靠','执行时机和持久任务不同。'],
['成功事件改为阅读已提交。','已提交','阅读已提交','0\n阅读已提交'],['修复回调被提前执行。',"transaction.on_commit(lambda:events.append('已提交'))","events.append('已提交')"],
['阅读事务内事件0，提交后阅读完成，回滚不追加。',dj(String.raw`from django.db import transaction,connection
log=[]
with transaction.atomic():
    transaction.on_commit(lambda:log.append('阅读完成'))
    print(len(log))
try:
    with transaction.atomic():
        transaction.on_commit(lambda:log.append('错误通知'))
        raise RuntimeError('中断')
except RuntimeError:
    pass
print(','.join(log));connection.close()`),'0\n阅读完成']),
d(36,'保存信号与显式依赖','知道哪些操作触发，避免隐蔽重复副作用。',[
'信号让某些模型事件通知接收函数，但代码路径不如直接调用明显。应在确有解耦需求时使用，不把每个业务操作都藏在信号里。',
'本例post_save在create与实例save触发，QuerySet.update不触发。三个观察结果一、一、二，实际比较不同更新方式。',
'注册弱引用和重复注册都有边界，本课明确weak=False并在finally disconnect同一个函数。测试与热加载不应越跑越多次通知。',
'信号不自动完成事务成功通知，若外部副作用需要提交后执行，应结合on_commit等规则。触发过不等于数据库已经永久提交。',
'核对三次数量，再去掉注册或重复保存观察。行为具体可见，学生才知道什么时候该用信号、什么时候直接调用更清楚。'
],dj(String.raw`from django.db import models,connection
from django.db.models.signals import post_save
class Lesson(models.Model):
    title=models.CharField(max_length=100)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Lesson)
events=[]
def record(sender,instance,created,**kwargs):
    events.append(instance.pk)
post_save.connect(record,sender=Lesson,weak=False)
try:
    item=Lesson.objects.create(title='PHP');print(len(events))
    Lesson.objects.filter(pk=item.pk).update(title='SQL');print(len(events))
    item.save();print(len(events))
finally:
    post_save.disconnect(record,sender=Lesson);connection.close()`),'1\n1\n2',
[['post_save','部分实例保存事件。'],['批量差异','update不等于逐次save。'],['disconnect','测试注册需要明确清理。']],
['QuerySet.update一定触发每条post_save吗？','不会','会','只要字段title就会','写入路径不同事件也不同。'],
['最后连续保存两次。','item.save();print','item.save();item.save();print','1\n1\n3'],['修复没有注册监听。','post_save.connect(record,sender=Lesson,weak=False)','pass'],
['阅读保存监听一次后移除，第二次创建不再增加。',dj(String.raw`from django.db import models,connection
from django.db.models.signals import post_save
class Book(models.Model):
    title=models.CharField(max_length=100)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Book)
seen=[]
def saved(sender,instance,**kwargs):
    seen.append(instance.pk)
post_save.connect(saved,sender=Book,weak=False)
try:
    Book.objects.create(title='星图')
    post_save.disconnect(saved,sender=Book)
    Book.objects.create(title='远行')
    print(len(seen))
finally:
    post_save.disconnect(saved,sender=Book);connection.close()`),'1'])
]],
['类视图、中间件与会话',[
d(37,'类视图与每次请求实例','类组织处理方法，不把用户状态放成共享可变属性。',[
'类视图按get、post等方法组织行为，as_view生成可供URL调用的入口。每次请求通常有自己的视图实例，不等于全站共享一个已登录用户对象。',
'本例实例计数从类默认零开始，每次GET加一，两次都返回一。不要把需要持久化的学习进度随手放到self，以为之后会自动保留。',
'可变类属性如列表可能被所有实例共享，更要明确数据寿命。真实账号进度属于有身份范围的存储，不应靠视图对象偶然活多久。',
'未实现post时返回405，方法与路径仍是协议。类写法不自动提供权限，后面登录和所有权另验证。',
'核对1、1和405，再调整初值观察。理解实例范围，能避免复杂页面出现看似随机的状态串扰。'
],dj(String.raw`from django.views import View
class Counter(View):
    count=0
    def get(self,request):
        self.count+=1
        return JsonResponse({'count':self.count})
urlpatterns=[path('count/',Counter.as_view())]
c=Client();print(c.get('/count/').json()['count']);print(c.get('/count/').json()['count']);print(c.post('/count/').status_code)`),'1\n1\n405',
[['View/as_view','类方法转请求入口。'],['实例范围','每个请求通常独立。'],['类属性','可变共享状态需谨慎。']],
['把学习进度放self就能跨请求永久保存吗？','不能','能','只要继承View就能','实例与持久存储寿命不同。'],
['默认初值改为2。','count=0','count=2','3\n3\n405'],['修复只计算未保存。','self.count+=1','self.count+1'],
['阅读类视图GET返回星图，POST405。',dj(String.raw`from django.views import View
class Books(View):
    def get(self,request):
        return JsonResponse({'title':'星图'})
urlpatterns=[path('books/',Books.as_view())]
c=Client();print(c.get('/books/').json()['title']);print(c.post('/books/').status_code)`),'星图\n405']),
d(38,'FormView与成功失败分支','复用表单流程，不跳过服务端验证。',[
'FormView把表单构造、验证成功与失败组织到明确方法。它减少重复流程，不代表所有输入合法，也不会自动把普通Form保存数据库。',
'本例GET只返回字段概况，POST分钟零成功，负数form_invalid返回400。教学用JSON避免单文件隐藏模板依赖，完整项目另提供实际表单页面。',
'form_valid使用cleaned_data，不能又从POST拿原始错误值覆盖。失败保留字段错误，用户能修正具体输入。',
'CSRF仍由中间件与真实客户端共同约束，此处Client默认主要测试FormView分支。类名有Form不代表浏览器安全已经全部完成。',
'核对0与400，再改范围观察。流程封装应让行为更清楚，而不是把出错原因藏到框架里。'
],dj(String.raw`from django import forms
from django.views.generic.edit import FormView
class Minutes(forms.Form):
    minutes=forms.IntegerField(min_value=0,max_value=120)
class StudyView(FormView):
    form_class=Minutes
    def get(self,request,*args,**kwargs):
        return JsonResponse({'fields':list(self.get_form().fields)})
    def form_valid(self,form):
        return JsonResponse({'minutes':form.cleaned_data['minutes']})
    def form_invalid(self,form):
        return JsonResponse({'errors':list(form.errors)},status=400)
urlpatterns=[path('study/',StudyView.as_view())]
c=Client();r=c.post('/study/',{'minutes':'0'});print(r.status_code,r.json()['minutes']);print(c.post('/study/',{'minutes':'-1'}).status_code)`),'200 0\n400',
[['FormView','组织表单流程。'],['form_valid','使用已清理数据。'],['form_invalid','明确失败响应。']],
['普通FormView会自动保存所有数据到数据库吗？','不会','会','只要有form_valid就会','验证与持久化不同。'],
['合法分钟改为25。',"{'minutes':'0'}","{'minutes':'25'}",'200 25\n400'],['修复下界拒绝零。','min_value=0','min_value=1'],
['阅读FormView验证12页成功、51页400。',dj(String.raw`from django import forms
from django.views.generic.edit import FormView
class Reading(forms.Form):
    pages=forms.IntegerField(min_value=0,max_value=50)
class ReadView(FormView):
    form_class=Reading
    def form_valid(self,form):
        return JsonResponse({'pages':form.cleaned_data['pages']})
    def form_invalid(self,form):
        return JsonResponse({'errors':list(form.errors)},status=400)
urlpatterns=[path('reading/',ReadView.as_view())]
c=Client();r=c.post('/reading/',{'pages':'12'});print(r.status_code,r.json()['pages']);print(c.post('/reading/',{'pages':'51'}).status_code)`),'200 12\n400']),
d(39,'中间件顺序与响应','围绕请求添加行为，始终返回合法响应。',[
'中间件接收下一层get_response，围绕请求处理统一逻辑。顺序影响会话、认证等依赖，不能随意把需要session的层放到session建立之前。',
'本例自定义层在返回时添加X-Study头，视图仍负责JSON正文。响应应原样返回，忘记return会让框架得到None并出错。',
'日志不要完整记录学生正文与密钥，关联编号等也不能当身份。横切代码越统一，影响范围越大，更需要具体测试。',
'当前同步中间件用于同步视图演示，异步适配还有能力声明等细节，不把一个最小类叫全场景中间件框架。',
'核对200与seen，再故意漏返回观察失败。协议头、正文与处理链都能解释，才方便定位页面异常。'
],dj(String.raw`class StudyHeader:
    def __init__(self,get_response):
        self.get_response=get_response
    def __call__(self,request):
        response=self.get_response(request)
        response['X-Study']='seen'
        return response
settings.MIDDLEWARE+=[__name__+'.StudyHeader']
def lesson(request):
    return JsonResponse({'ok':True})
urlpatterns=[path('lesson/',lesson)]
r=Client().get('/lesson/');print(r.status_code,r.headers['X-Study'])`),'200 seen',
[['get_response','调用下一层处理。'],['响应返回','不能遗失合法响应对象。'],['顺序','依赖层需要先建立上下文。']],
['忘记返回response仅是没显示头吗？','不是，可能让整个请求失败','是，正文不受影响','会自动修复','中间件处于整个响应链。'],
['头值改为checked。',"='seen'","='checked'",'200 checked'],['修复中间件遗漏返回。','return response','return None'],
['阅读中间件添加X-Read: ready，核对实际响应。',dj(String.raw`class ReadHeader:
    def __init__(self,get_response):
        self.get_response=get_response
    def __call__(self,request):
        response=self.get_response(request);response['X-Read']='ready';return response
settings.MIDDLEWARE+=[__name__+'.ReadHeader']
def reading(request):
    return JsonResponse({'ok':True})
urlpatterns=[path('reading/',reading)]
r=Client().get('/reading/');print(r.status_code,r.headers['X-Read'])`),'200 ready']),
d(40,'会话连续性与签名边界','同客户端保留状态，新客户端独立。',[
'普通变量不跨请求自然保存，Session提供相关机制。本课设置签名Cookie会话，仅用于小型本机状态，签名防篡改不等于内容加密。',
'本例同一Client访问两次得到一、二，另一Client从一开始。浏览器真实Cookie属性与传输还需HTTP集成，不能只凭数组累加说登录已完成。',
'不要把密码、密钥或大段私人教材放签名Cookie，客户端可能看到内容。需要服务端撤销与长期账号状态时选择合适后端与认证策略。',
'会话身份不自动授权所有记录，登录、CSRF与所有权分开验证。课堂访问计数不证明真实学习时长或能力。',
'核对1、2、1，再故意不写回session观察失败。状态保存范围清楚，学生才不会误解“已记录”的含义。'
],dj(String.raw`def visit(request):
    value=request.session.get('visits',0)+1
    request.session['visits']=value
    return JsonResponse({'visits':value})
urlpatterns=[path('visit/',visit)]
c=Client();print(c.get('/visit/').json()['visits']);print(c.get('/visit/').json()['visits']);print(Client().get('/visit/').json()['visits'])`),'1\n2\n1',
[['Session','跨请求相关状态。'],['签名Cookie','防篡改不等于加密。'],['客户端范围','不同会话应分开。']],
['签名Cookie里的内容一定不可读吗？','不一定，签名不等于加密','一定','只要HttpOnly就加密','完整性、可读性与脚本访问不同。'],
['每次访问增加2。',"get('visits',0)+1","get('visits',0)+2",'2\n4\n2'],['修复没有写回会话。',"request.session['visits']=value",'pass'],
['阅读次数同Client一、二，另一个一。',dj(String.raw`def reading(request):
    count=request.session.get('reads',0)+1;request.session['reads']=count
    return JsonResponse({'reads':count})
urlpatterns=[path('reading/',reading)]
c=Client();print(c.get('/reading/').json()['reads']);print(c.get('/reading/').json()['reads']);print(Client().get('/reading/').json()['reads'])`),'1\n2\n1']),
d(41,'Cookie允许值与属性','客户端偏好能修改，不能当管理员身份。',[
'Cookie是客户端提供的输入，theme或role都不能直接信任。偏好用允许列表，真实身份由服务端认证验证，不因值写admin就开放后台。',
'本例只接受day/night，客户端自填admin回退day，响应Cookie带HttpOnly和SameSite=Lax。本机HTTP示例不设Secure，生产HTTPS要正确配置。',
'HttpOnly限制脚本读取，不等于内容加密，也不替代CSRF与权限。Cookie大小和每次携带成本也说明它不适合完整教材或数据库。',
'设置Cookie响应不等于所有浏览器策略都已验证，Client与真实浏览器分别检查。测试这里核对值与属性，后续项目走实际网络。',
'核对day、Lax与True，再改合法night。清楚的偏好边界让界面配置不会变成权限漏洞。'
],dj(String.raw`def preference(request):
    raw=request.COOKIES.get('study_theme','day')
    theme=raw if raw in ('day','night') else 'day'
    response=JsonResponse({'theme':theme})
    response.set_cookie('study_theme',theme,httponly=True,samesite='Lax',secure=False)
    return response
urlpatterns=[path('preference/',preference)]
c=Client();c.cookies['study_theme']='admin';r=c.get('/preference/')
print(r.json()['theme']);print(r.cookies['study_theme']['samesite']);print(bool(r.cookies['study_theme']['httponly']))`),'day\nLax\nTrue',
[['允许集合','拒绝任意偏好值。'],['HttpOnly/SameSite','各有明确用途。'],['身份边界','客户端值不是可信授权。']],
['role=admin的Cookie能直接证明管理员吗？','不能','能','只要有签名字段名就能','字段名与真实认证不同。'],
['客户端改为合法night。',"c.cookies['study_theme']='admin'","c.cookies['study_theme']='night'",'night\nLax\nTrue'],['修复未检查偏好允许列表。',"raw if raw in ('day','night') else 'day'",'raw'],
['阅读偏好plain/story，未知admin回退plain，并设HttpOnly。',dj(String.raw`def preference(request):
    raw=request.COOKIES.get('style','plain');value=raw if raw in ('plain','story') else 'plain'
    response=JsonResponse({'style':value});response.set_cookie('style',value,httponly=True,samesite='Lax');return response
urlpatterns=[path('reading/',preference)]
c=Client();c.cookies['style']='admin';r=c.get('/reading/');print(r.json()['style']);print(bool(r.cookies['style']['httponly']))`),'plain\nTrue'])
]],
['登录、所有权与权限',[
d(42,'认证、登录与退出','实际验证密码入口，退出后恢复匿名。',[
'Django认证系统把用户、密码验证与会话关联，不能用Cookie自报用户名替代。create_user/set_password处理密码存储，直接把明文赋给password字段会走错约定。',
'本例仅在全新内存库迁移内置表，创建假的课堂reader用户，Client.login实际检查演示密码，再请求视图读取身份。它不修改网站真实账号。',
'logout后请求应匿名，登录成功不能永久赋予所有资源权限。后面逐条验证login_required、owner和组权限。',
'密码是固定假示例，真实凭据不写教材。生产还需限流、恢复、HTTPS与安全配置，一段登录演示不是全部账号系统。',
'核对True、reader和退出False，再故意输入错误密码观察。登录入口和仅强制测试会话是不同证据。'
],dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.db import connection
call_command('migrate',verbosity=0)
User=get_user_model();User.objects.create_user(username='reader',password='Demo-Learning-Only-123')
def me(request):
    return JsonResponse({'authenticated':request.user.is_authenticated,'name':request.user.get_username()})
urlpatterns=[path('me/',me)]
c=Client()
print(c.login(username='reader',password='Demo-Learning-Only-123'))
print(c.get('/me/').json()['name'])
c.logout();print(c.get('/me/').json()['authenticated']);connection.close()`),'True\nreader\nFalse',
[['create_user','正确处理密码存储。'],['login/logout','真实验证入口与会话变化。'],['权限分层','认证不等于能读所有记录。']],
['直接user.password等于明文就完成安全存储吗？','不是，应走正确密码接口','是','只要字段名password就安全','密码字段有专门格式与流程。'],
['演示用户名整体改为learner。',"username='reader'","username='learner'",'True\nlearner\nFalse'],['修复登录密码错误。',"c.login(username='reader',password='Demo-Learning-Only-123')","c.login(username='reader',password='wrong')"],
['新内存库建立假阅读用户bookreader，真实login后读取姓名再退出匿名。',dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.db import connection
call_command('migrate',verbosity=0)
get_user_model().objects.create_user(username='bookreader',password='Demo-Reading-Only-123')
def me(request):
    return JsonResponse({'name':request.user.get_username(),'authenticated':request.user.is_authenticated})
urlpatterns=[path('me/',me)]
c=Client();print(c.login(username='bookreader',password='Demo-Reading-Only-123'));print(c.get('/me/').json()['name']);c.logout();print(c.get('/me/').json()['authenticated']);connection.close()`),'True\nbookreader\nFalse']),
d(43,'login_required与测试登录','匿名拒绝与已登录访问都要实际检查。',[
'私人页面需要服务端检查登录状态，不能只把导航按钮藏起来。login_required可对匿名请求重定向到登录入口，真实登录页面和返回路径另需配置。',
'本例匿名302，创建课堂用户并force_login后200。force_login是测试工具，跳过密码验证，所以这节不把它叫真实密码入口已经通过。',
'上一课实际login验证密码，这一课集中视图访问限制，证据分工清楚。成功后仍需逐条owner与权限检查，不应所有已登录用户共享私人资料。',
'next参数要验证安全目标，不能信任任意外部跳转。当前默认登录地址只是协议目标，不声称单文件里已经渲染登录页面。',
'核对302和200，删掉装饰器应暴露匿名200。拒绝路径必须存在，测试不能只让一切强制管理员。'
],dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.decorators import login_required
from django.db import connection
call_command('migrate',verbosity=0)
user=get_user_model().objects.create_user(username='reader')
@login_required
def private(request):
    return JsonResponse({'ok':True})
urlpatterns=[path('private/',private)]
c=Client();print(c.get('/private/').status_code);c.force_login(user);print(c.get('/private/').status_code);connection.close()`),'302\n200',
[['login_required','服务端登录限制。'],['force_login','测试绕过密码入口。'],['匿名反例','不能只测成功路径。']],
['force_login成功就证明密码验证流程正确吗？','不能，它绕过密码','能','只要200就能','测试工具覆盖范围不同。'],
['私人路径整体改为notes。','private/','notes/','302\n200'],['修复遗漏登录保护。','@login_required','# @login_required'],
['阅读页面匿名302，测试会话登录后200。',dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.decorators import login_required
from django.db import connection
call_command('migrate',verbosity=0);user=get_user_model().objects.create_user(username='bookreader')
@login_required
def reading(request):
    return JsonResponse({'title':'星图'})
urlpatterns=[path('reading/',reading)]
c=Client();print(c.get('/reading/').status_code);c.force_login(user);print(c.get('/reading/').status_code);connection.close()`),'302\n200']),
d(44,'所有权查询与越权反例','已登录也只能读取自己的记录。',[
'记录id可见或可猜，不意味着有权读取。服务端从已验证会话取得request.user，再把owner加入查询范围，避免拿到别人数据后才在页面隐藏。',
'本例Note外键关联真实内置User，两名假用户在独立内存库。记录属于alice，本人200，bob得到404，按本例协议隐藏他人记录存在性。',
'如果业务选择403也应有一致协议，不能随请求随机变化。CSRF和参数化不替代所有权，客户端不允许任意覆盖owner。',
'课堂只创建假数据，不读真实学生库。正式应用模型应在安装的应用与迁移中维护，单文件schema_editor是独立实验手段。',
'核对两种用户实际请求，去掉owner条件应让越权反例失败。数据隔离要有结果证据，不凭变量名user就认定安全。'
],dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404
from django.db import models,connection
call_command('migrate',verbosity=0)
User=get_user_model();alice=User.objects.create_user(username='alice');bob=User.objects.create_user(username='bob')
class Note(models.Model):
    owner=models.ForeignKey(User,on_delete=models.CASCADE)
    title=models.CharField(max_length=100)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Note)
note=Note.objects.create(owner=alice,title='私人笔记')
@login_required
def show(request,id):
    item=get_object_or_404(Note,pk=id,owner=request.user)
    return JsonResponse({'title':item.title})
urlpatterns=[path('notes/<int:id>/',show)]
c=Client();c.force_login(alice);print(c.get(f'/notes/{note.pk}/').status_code);c.force_login(bob);print(c.get(f'/notes/{note.pk}/').status_code);connection.close()`),'200\n404',
[['owner范围','与id共同限定目标。'],['可信身份','来自服务端认证会话。'],['越权测试','换另一用户验证拒绝。']],
['有登录会话就有权读所有同学笔记吗？','没有','有','只要GET就有','认证与资源授权不同。'],
['笔记标题改为阅读笔记。','私人笔记','阅读笔记','200\n404'],['修复查询漏掉所有权。','pk=id,owner=request.user','pk=id'],
['阅读记录属于reader，只让本人200、visitor404。',dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404
from django.contrib.auth.decorators import login_required
from django.db import models,connection
call_command('migrate',verbosity=0)
User=get_user_model();a=User.objects.create_user(username='reader');b=User.objects.create_user(username='visitor')
class Reading(models.Model):
    owner=models.ForeignKey(User,on_delete=models.CASCADE)
    class Meta:
        app_label='study'
with connection.schema_editor() as editor:
    editor.create_model(Reading)
item=Reading.objects.create(owner=a)
@login_required
def read(request,id):
    row=get_object_or_404(Reading,pk=id,owner=request.user)
    return JsonResponse({'id':row.pk})
urlpatterns=[path('reading/<int:id>/',read)]
c=Client();c.force_login(a);print(c.get(f'/reading/{item.pk}/').status_code);c.force_login(b);print(c.get(f'/reading/{item.pk}/').status_code);connection.close()`),'200\n404']),
d(45,'密码接口与不可用密码','使用专用验证，不直接比较明文。',[
'Django密码字段包含算法和参数等信息，make_password与check_password按相应方案处理。不可读长串不代表任意摘要都适合密码，也不能直接存明文。',
'本例只用固定假密码，生成结果每次可以不同，检查正确True、错误False。make_password(None)标记不可用密码，不能作为普通密码登录。',
'真实用户优先走create_user/set_password等约定，别直接把演示散列格式手工拼接。成本、升级和账户恢复属于完整认证策略。',
'不打印真实密码或散列，不把全部请求内容塞进日志。HTTPS、限流、会话与所有权仍分别处理，专用密码接口不是全部安全体系。',
'核对三条布尔结果，再故意把错误输入换成正确值，看反例如何揭露问题。测试应检查行为，不硬编码随机盐结果。'
],dj(String.raw`from django.contrib.auth.hashers import make_password,check_password,is_password_usable
stored=make_password('demo-password')
print(check_password('demo-password',stored));print(check_password('wrong-password',stored));print(is_password_usable(make_password(None)))`),'True\nFalse\nFalse',
[['make_password','按专用密码方案保存。'],['check_password','按算法与参数验证。'],['不可用密码','不等于空密码或任意密码。']],
['直接存SHA-256就能代替所有密码方案吗？','不能','可以','只要hex足够长就可以','内容摘要与密码派生用途不同。'],
['正确演示密码整体改为demo-reading。','demo-password','demo-reading','True\nFalse\nFalse'],['修复错误输入被写成正确密码。',"check_password('wrong-password',stored)","check_password('demo-password',stored)"],
['阅读假密码专用散列，正确True、错误False，不打印散列。',dj(String.raw`from django.contrib.auth.hashers import make_password,check_password
stored=make_password('demo-book');print(check_password('demo-book',stored));print(check_password('wrong-book',stored))`),'True\nFalse']),
d(46,'组权限与缓存刷新','角色权限有真实模型规则，不凭名字猜。',[
'组可以集中赋予一组权限，用户加入组后按has_perm判断。组叫管理员不自动拥有全部权限，真正授予的Permission与后端规则才决定结果。',
'本例新内存库创建reader与readers组，初始没有auth.view_user，给组添加该课堂权限并让用户加入后，新取用户对象检查True。它不修改真实平台管理员。',
'权限结果可能缓存到用户实例，变更后用新的实例核对，别把旧缓存误认为授权失败。生产还需清楚角色变更生效策略。',
'模型级权限不自动完成每条记录owner检查。允许查看一种类型，不代表能查看所有其他学生私人记录，上一课仍需保留。',
'核对False和True，再漏掉加入组观察失败。实际权限变化可见，角色系统才不只是几个好听名字。'
],dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group,Permission
from django.db import connection
call_command('migrate',verbosity=0)
User=get_user_model();user=User.objects.create_user(username='reader')
print(user.has_perm('auth.view_user'))
group=Group.objects.create(name='readers')
permission=Permission.objects.get(content_type__app_label='auth',codename='view_user')
group.permissions.add(permission);user.groups.add(group)
user=User.objects.get(pk=user.pk);print(user.has_perm('auth.view_user'));connection.close()`),'False\nTrue',
[['Group/Permission','实际授权关系。'],['has_perm','按后端规则判断。'],['权限缓存','变更后核对实例状态。']],
['组名叫admin就自动拥有全部权限吗？','不会','会','只要英文就会','名称与实际授权不同。'],
['课堂组名改为learners。',"name='readers'","name='learners'",'False\nTrue'],['修复用户没有加入已授权组。','user.groups.add(group)','None'],
['阅读假用户直接获得课堂auth.view_user权限，新实例由False变True。',dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.db import connection
call_command('migrate',verbosity=0)
User=get_user_model();user=User.objects.create_user(username='bookreader');print(user.has_perm('auth.view_user'))
permission=Permission.objects.get(content_type__app_label='auth',codename='view_user');user.user_permissions.add(permission)
print(User.objects.get(pk=user.pk).has_perm('auth.view_user'));connection.close()`),'False\nTrue'])
]],
['文件、时间与配置边界',[
d(47,'上传文件与大小限制','先检查类型、大小和存储用途，不相信原始文件名。',[
'上传不是把用户传来的名称直接拼进服务器路径。文件名可能重复或带目录片段，内容也可能与后缀不一致，保存位置与公开读取规则需要单独设计。',
'Django将上传内容放在request.FILES。本例先用SimpleUploadedFile构造课堂文本，再由Form检查大小，只接收不超过六字节的UTF8学习笔记。',
'字节与汉字个数不同，一个中文字符常占多个UTF8字节。前端accept只是选择提示，服务端仍需检查大小、解码与业务格式。',
'内存上传演示不表示已经长期保存，也不能当作恶意文件扫描。正式上传要限制请求体、使用服务器生成名称，并避免在公开目录执行内容。',
'先观察三个英文字符成功、七字节失败，再把上限改变并重测。出错应反馈字段原因，不能把异常内容照原样放到日志或页面。'
],dj(String.raw`from django import forms
from django.core.files.uploadedfile import SimpleUploadedFile
class NoteForm(forms.Form):
    note=forms.FileField()
    def clean_note(self):
        file=self.cleaned_data['note']
        if file.size>6: raise forms.ValidationError('文件太大',code='too_large')
        try: file.read().decode('utf-8')
        except UnicodeDecodeError: raise forms.ValidationError('需要UTF8',code='encoding')
        file.seek(0)
        return file
for content in [b'abc',b'1234567']:
    form=NoteForm(files={'note':SimpleUploadedFile('note.txt',content)})
    print(form.is_valid())`),'True\nFalse',
[['request.FILES','请求上传容器。'],['字节限制','按实际大小判断。'],['不可信名称','不能直接决定保存位置。']],
['用户文件名可直接当可信保存路径吗？','不可以','可以','后缀txt就可以','名称、内容和存储边界分别验证。'],
['大小上限改为8，两个文件都通过。','file.size>6','file.size>8','True\nTrue'],['修复完全关闭大小检查。','file.size>6','False'],
['阅读附件只允许最多4字节，测试book和books。',dj(String.raw`from django import forms
from django.core.files.uploadedfile import SimpleUploadedFile
class BookForm(forms.Form):
    file=forms.FileField()
    def clean_file(self):
        file=self.cleaned_data['file']
        if file.size>4: raise forms.ValidationError('最多4字节')
        return file
for content in [b'book',b'books']:
    print(BookForm(files={'file':SimpleUploadedFile('read.txt',content)}).is_valid())`),'True\nFalse']),

d(48,'缓存与用户隔离','缓存加速读取，但不能成为跨用户泄露入口。',[
'缓存把计算或查询结果暂时保存，减少重复工作。它不等于数据库，过期、失效或服务重启后可能消失，不能作为唯一的学习记录。',
'本例使用本地内存缓存，不需外部Redis。键里明确包含用户编号，两个用户的学习标题分别读取，缺失值用独立默认值表达。',
'只用tasks这种公共键保存私人列表，后一次请求可能覆盖前一个人的结果。缓存身份必须来自可信登录状态，不能直接相信外部传来的user_id。',
'写入数据库后还要更新或删除相关缓存，时间到期不能替代正确失效。多进程本地内存不共享，生产扩展再选择统一缓存服务。',
'先核对甲乙各自内容，再删除甲的键观察未缓存。课堂只展示数据隔离规则，不用缓存速度数字冒充实际负载测试。'
],dj(String.raw`from django.core.cache import cache
cache.set('study:1:title','Java',30)
cache.set('study:2:title','Python',30)
print(cache.get('study:1:title'))
print(cache.get('study:2:title'))
cache.delete('study:1:title')
print(cache.get('study:1:title','未缓存'))`),'Java\nPython\n未缓存',
[['缓存键','应包含必要隔离维度。'],['失效','源数据变化后更新缓存。'],['LocMemCache','当前进程的教学缓存。']],
['私人数据统一用一个公共键合适吗？','不合适','合适','标题短就合适','键设计应保留可信身份范围。'],
['甲的课程改为Rust。',"'study:1:title','Java'","'study:1:title','Rust'",'Rust\nPython\n未缓存'],['修复乙覆盖甲的缓存。',"cache.set('study:2:title'","cache.set('study:1:title'"],
['阅读用户7和8分别缓存星图与远航，再确认第三人未缓存。',dj(String.raw`from django.core.cache import cache
cache.set('book:7','星图',30);cache.set('book:8','远航',30)
print(cache.get('book:7'));print(cache.get('book:8'));print(cache.get('book:9','未缓存'))`),'星图\n远航\n未缓存']),

d(49,'时区与明确的时间含义','保存与展示时间时明确时区，避免误差八小时。',[
'同一个时刻可以显示成不同地区的钟表时间。没有时区信息的naive时间无法完整说明它属于哪里，直接与aware时间比较容易出错。',
'本例把固定UTC时间转为Asia/Shanghai，显示早上八点，并检查是否带时区。固定样本使输出可复现，不依赖测试运行当天的钟点。',
'开启USE_TZ后，模型时间通常以统一时刻保存，再在展示端转到所需地区。不要为了看起来正确手工加八小时后又保留UTC标签。',
'课程截止日期还可能是当地日历日，不等于一个任意时区的午夜。先问清业务含义，再选DateField或DateTimeField。',
'先核对本例八点，再改UTC小时观察对应结果。跨天和夏令时地区要另测，不能把中国当前规则套到全世界。'
],dj(String.raw`from datetime import datetime,timezone as dt_timezone
from zoneinfo import ZoneInfo
from django.utils import timezone
instant=datetime(2026,1,1,0,0,tzinfo=dt_timezone.utc)
local=timezone.localtime(instant,ZoneInfo('Asia/Shanghai'))
print(local.strftime('%Y-%m-%d %H:%M'))
print(timezone.is_aware(local))`),'2026-01-01 08:00\nTrue',
[['aware','包含时区的时间。'],['localtime','同一时刻转当地展示。'],['USE_TZ','启用时区支持。']],
['转本地时区相当于发生了另一个时刻吗？','不是','是','跨天就一定是','展示改变，所指时刻相同。'],
['UTC小时改为3。','2026,1,1,0,0','2026,1,1,3,0','2026-01-01 11:00\nTrue'],['修复忘记转换为上海时区。',"timezone.localtime(instant,ZoneInfo('Asia/Shanghai'))",'instant'],
['阅读截止时间UTC16点在上海显示次日00点，核对日历变化。',dj(String.raw`from datetime import datetime,timezone
from zoneinfo import ZoneInfo
instant=datetime(2026,1,1,16,0,tzinfo=timezone.utc)
print(instant.astimezone(ZoneInfo('Asia/Shanghai')).strftime('%Y-%m-%d %H:%M'))`),'2026-01-02 00:00']),

d(50,'部署设置与主机验证','区分课堂配置与真正公开服务的配置。',[
'调试模式、密钥、允许主机与数据库地址属于运行配置。课堂写死的演示密钥方便复现，不能因为应用能启动就拿去部署公开账号系统。',
'本例设置DEBUG=False并显式调用request.get_host验证主机，可信testserver通过，未知域名返回400。默认测试客户端的Host不等于真实外网DNS。',
'ALLOWED_HOSTS限制可接受的主机名，不负责CORS、不负责登录，也不自动提供HTTPS。将它设成星号不会让安全问题消失。',
'正式配置应从可信环境读取SECRET_KEY，并在缺失时明确失败。不要把密钥输出给学生，也不要把生产.env塞进课程源码包。',
'先测可信和陌生主机，再调整白名单重测。本课不申请域名、不更改现有站点、不声称完成生产上线。'
],dj(String.raw`def host(request):
    return JsonResponse({'host':request.get_host()})
urlpatterns=[path('host/',host)]
c=Client()
print(c.get('/host/').status_code)
print(c.get('/host/',HTTP_HOST='untrusted.invalid').status_code)`),'200\n400',
[['ALLOWED_HOSTS','允许的主机名范围。'],['DEBUG','调试设置。'],['环境配置','运行环境提供的可信值。']],
['允许任意Host就等于配置好了HTTPS吗？','不是','是','关闭DEBUG就会自动有证书','主机校验、加密传输和权限各自独立。'],
['把陌生主机改为可信localhost。',"HTTP_HOST='untrusted.invalid'","HTTP_HOST='localhost'",'200\n200'],['修复跳过主机校验。','request.get_host()',"request.META['HTTP_HOST']"],
['阅读健康接口验证127.0.0.1可信、evil.invalid不可信。',dj(String.raw`def health(request):
    request.get_host()
    return JsonResponse({'ready':True})
urlpatterns=[path('health/',health)]
c=Client()
print(c.get('/health/',HTTP_HOST='127.0.0.1').status_code)
print(c.get('/health/',HTTP_HOST='evil.invalid').status_code)`),'200\n400']),

d(51,'管理命令与可验证参数','命令入口也要验证输入，不只保护网页表单。',[
'manage.py提供迁移、系统检查和自定义管理命令入口。命令行参数可能来自自动脚本，不能因为调用者不是浏览器就完全跳过边界检查。',
'本例直接定义BaseCommand，再用run_from_argv执行参数解析。固定整数数量输出复习条数，范围之外抛CommandError，不创建真实学生数据。',
'正式工程把命令放在已安装应用的management/commands目录。call_command可在代码中调用，终端执行则由manage.py加载工程设置。',
'示例把输出写入StringIO便于断言，不用眼睛寻找终端文字。写数据的管理命令要声明重复执行行为，避免每次都增加一套假记录。',
'先核对三条，再测试零与超上限。本节只生成数量说明，配套项目另有幂等课堂用户初始化，不在真实网站上创建账户。'
],dj(String.raw`from django.core.management.base import BaseCommand,CommandError
from io import StringIO
class ReviewCommand(BaseCommand):
    def add_arguments(self,parser): parser.add_argument('--count',type=int,default=3)
    def handle(self,*args,**options):
        n=options['count']
        if not 1<=n<=10: raise CommandError('数量需1到10')
        self.stdout.write(f'复习{n}条')
out=StringIO();command=ReviewCommand(stdout=out)
command.run_from_argv(['manage.py','review','--count','3'])
print(out.getvalue().strip())
try: command.handle(count=0)
except CommandError: print('拒绝越界')`),'复习3条\n拒绝越界',
[['BaseCommand','管理命令职责。'],['add_arguments','声明参数。'],['CommandError','明确失败原因。']],
['命令行传入的数量仍需校验吗？','需要','不需要','参数名正确就不用','入口不同，业务边界仍成立。'],
['正常数量改为5。',"'--count','3'","'--count','5'",'复习5条\n拒绝越界'],['修复错误排除合法数量3。','1<=n<=10','5<=n<=10'],
['阅读管理命令输出两本，拒绝负数。',dj(String.raw`from django.core.management.base import BaseCommand,CommandError
from io import StringIO
class ReadCommand(BaseCommand):
    def handle(self,*args,**options):
        n=options['count']
        if n<0: raise CommandError('不能负数')
        self.stdout.write(f'阅读{n}本')
out=StringIO();command=ReadCommand(stdout=out);command.handle(count=2)
print(out.getvalue().strip())
try: command.handle(count=-1)
except CommandError: print('拒绝负数')`),'阅读2本\n拒绝负数'])
]],
['自动测试与真实请求',[
d(52,'自动测试与有效断言','让检查能发现错误，而不只是执行一遍程序。',[
'测试需要有明确预期，并在行为偏离时失败。只打印接口结果或写assert True，无法保护真正的功能，错误实现也可能一路通过。',
'本例用标准库unittest运行两个SimpleTestCase，分别检查页面标题和不存在的路径。测试结果收集到StringIO，最后核对实际运行数量与成功状态。',
'SimpleTestCase适合不依赖数据库的逻辑和请求。需要数据库隔离时用Django TestCase，不为无数据库检查额外建立表。',
'故障练习把标题改错，让既定预期发现回归。修改实现和预期时要区分需求改变与为了变绿而放宽要求。',
'先观察两个测试通过，再单独改响应使测试失败。测试覆盖的是写下的行为，不能由两个断言推出整个网站没有问题。'
],dj(String.raw`import unittest
from io import StringIO
from django.test import SimpleTestCase
def title(request): return JsonResponse({'title':'Java'})
urlpatterns=[path('title/',title)]
class PageTests(SimpleTestCase):
    def test_title(self): self.assertEqual(self.client.get('/title/').json()['title'],'Java')
    def test_missing(self): self.assertEqual(self.client.get('/missing/').status_code,404)
suite=unittest.defaultTestLoader.loadTestsFromTestCase(PageTests)
result=unittest.TextTestRunner(stream=StringIO()).run(suite)
print(result.testsRun,result.wasSuccessful())`),'2 True',
[['断言','可失败的明确预期。'],['SimpleTestCase','无数据库的框架测试。'],['回归','原本正常的行为被改坏。']],
['只写assert True能验证实际接口吗？','不能','能','测试文件足够长就能','断言必须连接真实行为。'],
['新增一个GET状态检查，测试数变3。',"def test_missing(self):", "def test_status(self): self.assertEqual(self.client.get('/title/').status_code,200)\n    def test_missing(self):",'3 True'],['让测试能发现错误响应标题。',"return JsonResponse({'title':'Java'})","return JsonResponse({'title':'Wrong'})"],
['阅读两项测试：实际书名星图与状态200。',dj(String.raw`import unittest
from io import StringIO
from django.test import SimpleTestCase
def book(request): return JsonResponse({'title':'星图'})
urlpatterns=[path('book/',book)]
class BookTests(SimpleTestCase):
    def test_title(self): self.assertEqual(self.client.get('/book/').json()['title'],'星图')
    def test_status(self): self.assertEqual(self.client.get('/book/').status_code,200)
r=unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(BookTests))
print(r.testsRun,r.wasSuccessful())`),'2 True']),

d(53,'强制CSRF的回归用例','把安全失败路径也纳入自动检查。',[
'默认Client为了方便功能测试会放过CSRF，容易让缺少令牌的写请求看上去正常。验证真实保护要显式开启enforce_csrf_checks。',
'本例先运行缺少令牌的POST测试，再运行取得令牌后的POST测试。两条路径都被断言，一个应403，一个应200。',
'获取令牌需要服务器生成并写入Cookie，提交时再提供对应表单值或头。只在页面画一个隐藏输入框，却不接服务端检查，没有真实保护。',
'CSRF约束浏览器跨站写入，不能替代身份与数据所有权。后面配套项目分别验证匿名、本人、他人和缺失令牌。',
'先让两个用例都通过，再关闭强制检查观察拒绝用例失败。这样测试才能发现配置被意外放宽。'
],dj(String.raw`import unittest
from io import StringIO
from django.middleware.csrf import get_token
from django.test import SimpleTestCase
def entry(request):
    if request.method=='GET': return JsonResponse({'token':get_token(request)})
    return JsonResponse({'saved':True})
urlpatterns=[path('entry/',entry)]
class CsrfTests(SimpleTestCase):
    def setUp(self): self.c=Client(enforce_csrf_checks=True)
    def test_missing(self): self.assertEqual(self.c.post('/entry/',{}).status_code,403)
    def test_valid(self):
        token=self.c.get('/entry/').json()['token']
        self.assertEqual(self.c.post('/entry/',{'csrfmiddlewaretoken':token}).status_code,200)
r=unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(CsrfTests))
print(r.testsRun,r.wasSuccessful())`),'2 True',
[['enforce_csrf_checks','测试时实际执行保护。'],['拒绝用例','检查不该成功的路径。'],['令牌','与Cookie配合校验。']],
['默认Client成功能证明CSRF保护有效吗？','不能','能','返回200就能','默认测试配置会绕过此项。'],
['有效提交还核对saved为True。',"self.assertEqual(self.c.post('/entry/',{'csrfmiddlewaretoken':token}).status_code,200)","response=self.c.post('/entry/',{'csrfmiddlewaretoken':token})\n        self.assertEqual(response.status_code,200)\n        self.assertTrue(response.json()['saved'])",'2 True'],['修复测试关闭了CSRF校验。','Client(enforce_csrf_checks=True)','Client(enforce_csrf_checks=False)'],
['阅读接口只验证缺少令牌403，使用强制客户端运行一个测试。',dj(String.raw`import unittest
from io import StringIO
from django.test import SimpleTestCase
def save(request): return JsonResponse({'saved':True})
urlpatterns=[path('save/',save)]
class SaveTests(SimpleTestCase):
    def test_no_token(self):
        self.assertEqual(Client(enforce_csrf_checks=True).post('/save/',{}).status_code,403)
r=unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(SaveTests))
print(r.testsRun,r.wasSuccessful())`),'1 True']),

d(54,'数据库测试与用例隔离','一条测试创建的数据不应污染另一条。',[
'数据库测试要能重复运行，不能依赖上次手动留下的记录。Django TestCase把每条测试包在事务里，结束后回滚，适合常见ORM行为。',
'本例先在课堂内存数据库执行迁移，再通过标准库runner运行两个TestCase。第一项创建假用户，第二项仍看到零用户，证明用例之间没有泄漏。',
'实际工程使用manage.py test时，由Django负责准备测试数据库。这里单文件显式migrate只是为了展示完整可运行入口，不要连接生产学生数据库。',
'TestCase的事务包装与真正提交测试不同，需要检查提交回调或完整事务行为时，应理解captureOnCommitCallbacks和TransactionTestCase的区别。',
'先核对两项通过，再把第二项预期改错观察失败。不要给测试写固定共享账号然后每次手工清理，隔离应是可复现流程的一部分。'
],dj(String.raw`import unittest
from io import StringIO
from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.db import connection
from django.test import TestCase
call_command('migrate',verbosity=0)
User=get_user_model()
class UserTests(TestCase):
    def test_a_create(self):
        User.objects.create(username='fake-reader')
        self.assertEqual(User.objects.count(),1)
    def test_b_isolated(self): self.assertEqual(User.objects.count(),0)
r=unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(UserTests))
print(r.testsRun,r.wasSuccessful());connection.close()`),'2 True',
[['TestCase','常见事务隔离测试。'],['测试数据库','与生产数据分开。'],['回滚','撤销每条用例修改。']],
['测试可以直接连接真实学生数据库吗？','不应该','可以省时间','只查用户就可以','测试应使用独立可丢弃数据。'],
['假用户名称改为fake-coder。',"username='fake-reader'","username='fake-coder'",'2 True'],['修复第二条错误地期待上一条数据。','self.assertEqual(User.objects.count(),0)','self.assertEqual(User.objects.count(),1)'],
['阅读用户测试确认初始为空，创建后为1，运行一项独立TestCase。',dj(String.raw`import unittest
from io import StringIO
from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.db import connection
from django.test import TestCase
call_command('migrate',verbosity=0);User=get_user_model()
class ReadTests(TestCase):
    def test_user(self):
        self.assertEqual(User.objects.count(),0)
        User.objects.create(username='fake-book')
        self.assertEqual(User.objects.count(),1)
r=unittest.TextTestRunner(stream=StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(ReadTests))
print(r.testsRun,r.wasSuccessful());connection.close()`),'1 True']),

d(55,'WSGI与真实本机HTTP','用实际套接字验证请求，不把Client当网络。',[
'Client在同一个进程内部调用框架。要确认端口监听、HTTP传输与真实响应，需要启动实际服务器并用网络客户端请求。',
'本例使用标准库WSGI服务器，只监听127.0.0.1，让操作系统分配空闲端口。视图由Django get_wsgi_application处理，urllib经过真实本机TCP读取。',
'线程只用于课堂验证请求，结束时必须shutdown、join和server_close。这个简单服务器不用于公开生产，也没有证明多机并发能力。',
'健康请求不访问内存数据库，避免把不同线程的SQLite连接当同一个库。正式配套项目用文件SQLite并按请求生命周期关闭连接。',
'先核对200和django-ready，再改变状态文字。还要在浏览器完成登录、表单和权限测试，真实HTTP成功只证明本次网络路径。'
],dj(String.raw`import json,threading,urllib.request
from wsgiref.simple_server import make_server,WSGIRequestHandler
from django.core.wsgi import get_wsgi_application
class QuietHandler(WSGIRequestHandler):
    def log_message(self,*args): pass
def health(request): return JsonResponse({'status':'django-ready'})
urlpatterns=[path('health/',health)]
server=make_server('127.0.0.1',0,get_wsgi_application(),handler_class=QuietHandler)
thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
try:
    opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(f'http://127.0.0.1:{server.server_port}/health/',timeout=3) as response:
        print(response.status,json.loads(response.read())['status'])
finally:
    server.shutdown();thread.join(timeout=3);server.server_close()`),'200 django-ready',
[['WSGI','同步Web应用接口。'],['TCP','实际本机网络连接。'],['清理','关闭线程和监听端口。']],
['本机HTTP成功就等于公网部署完成吗？','不是','是','端口随机就是公网','网络范围与部署证据应明确。'],
['健康文字改为study-ready。',"'status':'django-ready'","'status':'study-ready'",'200 study-ready'],['修复请求不存在的健康路径。',"server.server_port}/health/","server.server_port}/missing/"],
['阅读WSGI服务在本机真实返回books-ready。',dj(String.raw`import json,threading,urllib.request
from wsgiref.simple_server import make_server,WSGIRequestHandler
from django.core.wsgi import get_wsgi_application
class Quiet(WSGIRequestHandler):
    def log_message(self,*args): pass
def books(request): return JsonResponse({'status':'books-ready'})
urlpatterns=[path('books/',books)]
server=make_server('127.0.0.1',0,get_wsgi_application(),handler_class=Quiet)
thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
try:
    opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(f'http://127.0.0.1:{server.server_port}/books/',timeout=3) as response:
        print(response.status,json.loads(response.read())['status'])
finally:
    server.shutdown();thread.join(timeout=3);server.server_close()`),'200 books-ready']),

d(56,'系统检查与迁移状态','启动前确认结构问题和未执行迁移。',[
'代码能导入，不代表项目设置和数据库结构已准备好。check检查已注册应用与配置，migrate把迁移计划应用到数据库，二者解决不同问题。',
'本例先运行check，再读取MigrationExecutor的待执行计划。全新内存库有待执行项，migrate后计划为空，输出来自真实迁移状态。',
'正式项目先执行makemigrations生成并审核版本文件，再在目标环境migrate。不要让网页请求随意创建表，也不要删迁移文件掩盖历史冲突。',
'check --deploy会提示生产设置风险，不能为了让警告消失就随意设置安全选项。Cookie、HTTPS、密钥与代理配置必须符合实际环境。',
'先核对有迁移与无迁移的差异，再看配套工程的0001文件。本例只操作隔离内存库，不改变主网站任何账号表。'
],dj(String.raw`from io import StringIO
from django.core.management import call_command
from django.db import connection
from django.db.migrations.executor import MigrationExecutor
out=StringIO();call_command('check',stdout=out,stderr=out)
print('no issues' in out.getvalue())
executor=MigrationExecutor(connection)
print(bool(executor.migration_plan(executor.loader.graph.leaf_nodes())))
call_command('migrate',verbosity=0)
executor=MigrationExecutor(connection)
print(not executor.migration_plan(executor.loader.graph.leaf_nodes()))
connection.close()`),'True\nTrue\nTrue',
[['check','项目结构检查。'],['迁移计划','数据库待应用的版本。'],['migrate','实际执行迁移。']],
['check通过就等于数据库迁移已完成吗？','不是','是','有模型文件就完成','代码结构与数据库版本分开。'],
['增加迁移后auth_user表存在的检查。','connection.close()',"print('auth_user' in connection.introspection.table_names());connection.close()",'True\nTrue\nTrue\nTrue'],['修复跳过实际迁移。',"call_command('migrate',verbosity=0)",'None'],
['阅读工程先执行迁移，再确认第二次计划为空。',dj(String.raw`from django.core.management import call_command
from django.db import connection
from django.db.migrations.executor import MigrationExecutor
call_command('migrate',verbosity=0)
executor=MigrationExecutor(connection)
print(executor.migration_plan(executor.loader.graph.leaf_nodes())==[])
connection.close()`),'True'])
]],
['完整数据库学习清单',[
d(10,'综合：验证错误与成功响应','用明确字段错误帮助用户修正，而不是静默保存。',[
'完整表单流程有成功和失败两条路。用户输入无效时，应保留输入并指出可修改的字段，不能一律返回成功或只显示未知错误。',
'本例表单只允许非空标题与0到120分钟，视图在验证通过后读取cleaned_data。分别请求合法零分钟和负数，检查成功状态与错误代码。',
'Form负责解析和校验，不会自动保存数据库。身份、CSRF和保存动作需要明确组合，当前默认Client只演示表单业务，不声称安全链路完整。',
'返回错误代码有利于客户端翻译和测试，用户界面则显示简洁中文。不要把内部异常堆栈、密码或原始上传内容回显。',
'先测试零、负数、空标题和缺字段，再接后续ModelForm。学生应该能说清为什么某次输入被拒绝，以及修改哪里可以继续。'
],dj(String.raw`from django import forms
from django.views.decorators.http import require_POST
class StudyForm(forms.Form):
    title=forms.CharField(max_length=100)
    minutes=forms.IntegerField(min_value=0,max_value=120)
@require_POST
def save(request):
    form=StudyForm(request.POST)
    if not form.is_valid(): return JsonResponse({'errors':form.errors.get_json_data()},status=400)
    return JsonResponse({'title':form.cleaned_data['title'],'minutes':form.cleaned_data['minutes']},status=201)
urlpatterns=[path('save/',save)]
c=Client();good=c.post('/save/',{'title':'Java','minutes':'0'})
print(good.status_code,good.json()['minutes'])
bad=c.post('/save/',{'title':'Java','minutes':'-1'})
print(bad.status_code,bad.json()['errors']['minutes'][0]['code'])`),'201 0\n400 min_value',
[['字段错误','告诉用户修正哪里。'],['cleaned_data','验证后可信的业务值。'],['零分钟','合法边界而非缺失。']],
['表单合法就代表已经保存数据库了吗？','没有','已经','有标题就已经','验证与持久保存是不同动作。'],
['合法分钟改为25。',"'minutes':'0'","'minutes':'25'",'201 25\n400 min_value'],['修复错误排除了零分钟。','min_value=0,max_value=120','min_value=1,max_value=120'],
['阅读表单合法1本返回201，负数返回400。',dj(String.raw`from django import forms
class ReadForm(forms.Form):
    count=forms.IntegerField(min_value=0)
def read(request):
    form=ReadForm(request.POST)
    if not form.is_valid(): return JsonResponse({'error':'数量无效'},status=400)
    return JsonResponse({'count':form.cleaned_data['count']},status=201)
urlpatterns=[path('read/',read)]
c=Client();r=c.post('/read/',{'count':'1'});print(r.status_code,r.json()['count'])
print(c.post('/read/',{'count':'-1'}).status_code)`),'201 1\n400']),

d(57,'ModelForm与字段白名单','让用户编辑允许的字段，身份由服务器决定。',[
'ModelForm把模型字段映射为表单，减少重复验证声明。fields应明确列出用户允许编辑的内容，不用全部字段把所有权和状态无意暴露出去。',
'本例只开放title，owner固定由服务器赋值。即使用户额外提交owner，保存结果仍属于服务器指定的人，不把外部字段当可信身份。',
'commit=False先构造尚未保存的实例，补充所有权后再save。必须先is_valid，不能为了绕过错误直接读取原始POST保存。',
'外键用户在配套工程由request.user赋值，本课用短文字owner简化展示字段边界。真实项目不能靠文字用户名判定权限。',
'先核对字段只含title、保存owner为server，再修改合法标题。多对多字段另需理解save_m2m，不在未使用的项目里提前堆接口。'
],dj(String.raw`from django.db import models,connection
from django.forms import ModelForm
class Note(models.Model):
    title=models.CharField(max_length=100)
    owner=models.CharField(max_length=30)
    class Meta: app_label='study'
class NoteForm(ModelForm):
    class Meta:
        model=Note
        fields=['title']
with connection.schema_editor() as schema: schema.create_model(Note)
form=NoteForm({'title':'Java','owner':'attacker'})
print(list(form.fields))
assert form.is_valid()
note=form.save(commit=False);note.owner='server';note.save()
print(note.title,note.owner);connection.close()`),"['title']\nJava server",
[['fields','允许编辑字段。'],['commit=False','补充服务端值后保存。'],['所有权','来源于可信身份。']],
['私人记录owner应该由任意POST指定吗？','不应该','应该','名字长就可信','服务器从已认证身份赋值。'],
['合法标题改为Rust。',"'title':'Java'","'title':'Rust'","['title']\nRust server"],['修复错误采用了用户提交的owner。',"note.owner='server'","note.owner=form.data['owner']"],
['阅读笔记只开放title，保存前设置kind为book。',dj(String.raw`from django.db import models,connection
from django.forms import ModelForm
class Note(models.Model):
    title=models.CharField(max_length=100)
    kind=models.CharField(max_length=20)
    class Meta: app_label='study'
class NoteForm(ModelForm):
    class Meta:
        model=Note
        fields=['title']
with connection.schema_editor() as schema: schema.create_model(Note)
form=NoteForm({'title':'星图','kind':'other'});assert form.is_valid()
note=form.save(commit=False);note.kind='book';note.save()
print(note.title,note.kind);connection.close()`),'星图 book']),

d(58,'文件SQLite与重新连接','证明记录写入磁盘，而不只留在当前变量里。',[
'内存数据库随连接与进程生命周期消失。需要回来继续学，就要把记录写入持久存储，并验证重新连接后仍能读取。',
'本例仅在自己创建的临时目录里写SQLite文件，建表并保存课程，再关闭连接后查询一次。实际磁盘读取与普通列表变量不同。',
'正式工程由迁移管理表结构，数据目录不放公开静态资源下。这个单文件用schema_editor展示存储行为，不用请求动态建表替代迁移。',
'临时目录在退出时清理，先核对解析路径属于本课目录。真实学生数据需要备份和恢复流程，不能照搬教学清理方式。',
'先核对重新连接后课程仍在，再换标题重测。配套工程还要停止服务器后重启验证，区分连接恢复与跨进程持久。'
],dj(String.raw`import tempfile
from pathlib import Path
from django.db import models,connection
class Course(models.Model):
    title=models.CharField(max_length=100)
    class Meta: app_label='study'
with tempfile.TemporaryDirectory(prefix='django-owned-') as name:
    root=Path(name).resolve();target=(root/'study.sqlite').resolve()
    assert target.parent==root and root.name.startswith('django-owned-')
    connection.settings_dict['NAME']=str(target)
    with connection.schema_editor() as schema: schema.create_model(Course)
    Course.objects.create(title='Java');connection.close()
    print(target.is_file())
    print(Course.objects.get().title)
    connection.close()`),'True\nJava',
[['文件SQLite','实际磁盘数据库。'],['重连','新连接重新读取。'],['迁移','正式工程的结构版本。']],
['内存列表有值能证明重启后数据存在吗？','不能','能','变量名带db就能','持久需要实际文件与重启证据。'],
['保存课程改为Rust。',"title='Java'","title='Rust'",'True\nRust'],['修复先删掉记录再重连。','Course.objects.create(title=\'Java\');connection.close()','Course.objects.create(title=\'Java\');Course.objects.all().delete();connection.close()'],
['阅读笔记写入自己临时SQLite，关闭并重连读出星图。',dj(String.raw`import tempfile
from pathlib import Path
from django.db import models,connection
class Book(models.Model):
    title=models.CharField(max_length=100)
    class Meta: app_label='study'
with tempfile.TemporaryDirectory(prefix='django-book-owned-') as name:
    root=Path(name).resolve();target=(root/'book.sqlite').resolve()
    assert target.parent==root and root.name.startswith('django-book-owned-')
    connection.settings_dict['NAME']=str(target)
    with connection.schema_editor() as schema: schema.create_model(Book)
    Book.objects.create(title='星图');connection.close()
    print(Book.objects.get().title);connection.close()`),'星图']),

d(59,'本人列表与分页空状态','把权限范围放在查询入口，再分页展示。',[
'私人列表先限定当前可信用户，再进行排序和分页。若先查全部记录然后在模板里隐藏，数据已经可能进入响应或分页统计，隔离位置太晚。',
'本例以课堂固定身份1代替真实登录，查询只取owner=1，两条本人记录按id排序分页。第二人的内容不进入计数，也不进入页面。',
'真实工程从request.user取身份，不能让用户通过查询参数改变owner。配套项目有实际登录与两名假用户的交叉访问检查。',
'get_page为越界页提供可预测回退，空列表明确返回空状态。分页每页数量应有上限，不把全表加载到Python里再切片。',
'先核对本人总数和第一页，再请求下一页。理解过滤、稳定排序与分页的次序，才能解释用户看到的数据范围。'
],dj(String.raw`from django.db import models,connection
from django.core.paginator import Paginator
class Task(models.Model):
    title=models.CharField(max_length=100)
    owner=models.IntegerField()
    class Meta: app_label='study'
with connection.schema_editor() as schema: schema.create_model(Task)
Task.objects.bulk_create([Task(title='Java',owner=1),Task(title='Python',owner=1),Task(title='他人记录',owner=2)])
query=Task.objects.filter(owner=1).order_by('id')
page=Paginator(query,1).get_page(1)
print(page.paginator.count)
print(page.object_list[0].title);connection.close()`),'2\nJava',
[['查询范围','先限制本人数据。'],['稳定排序','翻页前明确顺序。'],['Paginator','按页读取结果。']],
['先分页全体数据再隐藏他人记录合适吗？','不合适','合适','只隐藏标题即可','权限范围应在数据查询时限定。'],
['请求第二页。',".get_page(1)",".get_page(2)",'2\nPython'],['修复统计中混入了其他人。','Task.objects.filter(owner=1)','Task.objects.all()'],
['阅读书籍列表只统计owner7的一本星图。',dj(String.raw`from django.db import models,connection
from django.core.paginator import Paginator
class Book(models.Model):
    title=models.CharField(max_length=100)
    owner=models.IntegerField()
    class Meta: app_label='study'
with connection.schema_editor() as schema: schema.create_model(Book)
Book.objects.bulk_create([Book(title='星图',owner=7),Book(title='其他',owner=8)])
page=Paginator(Book.objects.filter(owner=7).order_by('id'),5).get_page(1)
print(page.paginator.count);print(page.object_list[0].title);connection.close()`),'1\n星图']),

d(60,'综合：登录、表单与本人任务','把输入、身份、CSRF与数据库连接成实际学习流程。',[
'最终项目不是一张写着已完成的卡片，而是能登录、添加任务、查看本人列表并完成任务的应用。每条路径都有清楚的成功与拒绝结果。',
'本课完整代码在内存库迁移，创建课堂假用户，使用force_login建立测试身份。它明确绕过密码校验，实际账号密码登录在配套工程浏览器测试。',
'表单校验通过后由服务器设置owner；GET列表只读取本人任务；POST缺少CSRF拒绝。身份、验证与权限不能因为用了框架就省略。',
'配套多文件工程提供manage.py、真实迁移、模板、静态样式、登录退出和测试。网页只保存代码与本人记录，需在独立本地环境实际运行。',
'完成后解释一个错误输入为什么失败，再改一个功能并重新验证。课程覆盖Django系统基础与数据库Web项目，后续生产部署和大型架构按具体需求继续。'
],dj(String.raw`from django import forms
from django.db import models,connection
from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.decorators import login_required
from django.middleware.csrf import get_token
from django.views.decorators.http import require_POST
call_command('migrate',verbosity=0)
class Task(models.Model):
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE)
    title=models.CharField(max_length=100)
    class Meta: app_label='study'
class TaskForm(forms.Form): title=forms.CharField(max_length=100)
with connection.schema_editor() as schema: schema.create_model(Task)
@login_required
def listing(request):
    return JsonResponse({'token':get_token(request),'titles':list(Task.objects.filter(owner=request.user).order_by('id').values_list('title',flat=True))})
@login_required
@require_POST
def create(request):
    form=TaskForm(request.POST)
    if not form.is_valid(): return JsonResponse({'error':'标题无效'},status=400)
    Task.objects.create(owner=request.user,title=form.cleaned_data['title'])
    return JsonResponse({'saved':True},status=201)
urlpatterns=[path('tasks/',listing),path('tasks/new/',create)]
user=get_user_model().objects.create_user(username='fake-learner')
c=Client(enforce_csrf_checks=True);c.force_login(user)
token=c.get('/tasks/').json()['token']
print(c.post('/tasks/new/',{'title':'Java'}).status_code)
print(c.post('/tasks/new/',{'title':'Java','csrfmiddlewaretoken':token}).status_code)
print(c.get('/tasks/').json()['titles']);connection.close()`),"403\n201\n['Java']",
[['force_login','测试身份替身，非密码登录。'],['服务端所有权','从request.user取值。'],['完整工程','实际模板、迁移与浏览器操作。']],
['force_login能证明用户密码校验通过吗？','不能','能','迁移过就能','它是测试替身，真实登录另测。'],
['合法任务改为Rust。',"'title':'Java'","'title':'Rust'","403\n201\n['Rust']"],['修复提交缺少正确令牌。',"'csrfmiddlewaretoken':token","'csrfmiddlewaretoken':'wrong'"],
['阅读页面真实检查匿名302，课堂登录后200与本人用户名。',dj(String.raw`from django.core.management import call_command
from django.contrib.auth import get_user_model
from django.contrib.auth.decorators import login_required
from django.db import connection
call_command('migrate',verbosity=0)
@login_required
def reading(request): return JsonResponse({'user':request.user.username})
urlpatterns=[path('reading/',reading)]
c=Client();print(c.get('/reading/').status_code)
c.force_login(get_user_model().objects.create_user(username='fake-reader'))
r=c.get('/reading/');print(r.status_code,r.json()['user']);connection.close()`),'302\n200 fake-reader'])
]]
];
for(const lesson of groups.flatMap(x=>x[1]))if([55,56,57,59,60].includes(Number(lesson.id.slice(7))))lesson.supportFiles=[['manage.py',djangoFiles['manage.py']],['study/models.py',djangoFiles['study/models.py']],['study/forms.py',djangoFiles['study/forms.py']],['study/views.py',djangoFiles['study/views.py']],['study/tests.py',djangoFiles['study/tests.py']]];
export const djangoDefinition=subject('django','Django','从项目、URL与模板到表单、ORM、事务、登录权限、测试和可操作的数据库Web项目。','main.py',
'先学Python与SQL。使用Python3.11+独立虚拟环境，安装配套Django5.2 LTS依赖。单课完整代码保存main.py后python main.py；教学Client主要为进程内请求，第55课和配套工程另测实际本机HTTP。每课内存库与假用户独立，不连接真实学生库。配套工程由manage.py管理应用、模板与迁移，实际登录和原生表单可在本机浏览器操作。网页保存代码与本人实验，不执行任意Python，不直接公开课堂工程。',
'https://docs.djangoproject.com/en/5.2/intro/',groups,{category:'后端开发',runtime:'local',editorLanguage:'python',level:'系统基础与数据库Web项目',prerequisiteIds:['python','sql'],starterUrl:'/django-practice-starter.zip',stages:['请求、模板与表单','模型、查询与事务','类视图、身份与配置','测试与完整数据库项目'],sources:[
{title:'Django5.2 · 官方教程',url:'https://docs.djangoproject.com/en/5.2/intro/'},
{title:'Django · ORM与查询',url:'https://docs.djangoproject.com/en/5.2/topics/db/queries/'},
{title:'Django · 表单',url:'https://docs.djangoproject.com/en/5.2/topics/forms/'},
{title:'Django · 用户认证',url:'https://docs.djangoproject.com/en/5.2/topics/auth/'},
{title:'Django · 测试工具',url:'https://docs.djangoproject.com/en/5.2/topics/testing/tools/'},
{title:'Django · 安全',url:'https://docs.djangoproject.com/en/5.2/topics/security/'}]});
