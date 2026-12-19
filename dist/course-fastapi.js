import {topic,subject} from './course-authoring.js';
import {fastapiFiles} from './fastapi-practice-files.js';
function f(id,title,goal,paragraphs,code,result,terms,quiz,practice,bug,project){return {...topic(title,goal,paragraphs,code,result,terms,quiz,practice,bug,[project[0],code,project[1],project[2]]),id:'fastapi-'+id,lab:{title,steps:['在独立Python3.11+虚拟环境安装配套requirements，完整代码保存main.py并python main.py。TestClient在进程内请求ASGI应用，不是公网部署；实际网络项目另按配套说明启动仅本机Uvicorn。',practice[0],project[0]],verify:result+' 再验证本课指定的非法输入或恢复路径，区分模型校验、应用响应与真实网络证据。'}};}
const py=body=>'from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\n'+body+'\n';
const groups=[
['环境、请求与应用入口',[
f(11,'虚拟环境与应用入口','分清解释器、依赖、应用与服务器。',[
'FastAPI是Python Web框架，不是一个独立解释器。虚拟环境隔离本项目依赖，安装成功后还需确认运行脚本的Python确实来自这个环境。',
'本例创建app并声明标题，TestClient在当前进程里调用应用。它帮助验证ASGI行为，不监听公网，也不代表浏览器已经能访问某个服务器端口。',
'先按配套requirements安装，再用python main.py运行完整代码。main.py里的app是应用对象，Uvicorn的main:app表示模块名与对象名，不是文件路径随意拼接。',
'网站编辑器保存代码和本人实验记录，不在安全预览中执行任意Python。环境报缺模块先检查解释器路径，不把问题归为学生没有理解接口。',
'看到ready只说明这一条应用行为可用。后面会分别验证状态、输入、数据库、启动关闭与真实TCP请求，不用一张成功截图代替全部。'
],py(String.raw`app=FastAPI(title='学习接口')
@app.get('/health')
def health():
    return {'status':'ready'}
with TestClient(app) as client:
    print(client.get('/health').json()['status'])`),'ready',
[['FastAPI','ASGI应用框架。'],['虚拟环境','隔离项目依赖。'],['TestClient','进程内请求应用。']],
['TestClient成功等于公网已经部署吗？','不等于','等于，自动开放端口','只要app存在就等于','应用行为与服务器部署分开。'],
['健康状态改为learning。',"'status':'ready'","'status':'learning'",'learning'],['修复请求指向未声明路径。',"client.get('/health')","client.get('/healthy')"],
['建立阅读health应用，进程内请求返回reading。',py(String.raw`app=FastAPI(title='阅读接口')
@app.get('/health')
def health():
    return {'status':'reading'}
with TestClient(app) as client:
    print(client.get('/health').json()['status'])`),'reading']),
f(1,'路径操作与真实请求测试','把路径、方法和处理函数对应起来。',[
'路径操作把HTTP方法与地址关联到函数。函数返回字典后框架负责序列化，但接口是否按预期响应仍应通过实际调用验证。',
'本例TestClient向ASGI应用发送GET并读取状态与课程名。请求处理代码确实执行，传输在进程内部完成，不是外部TCP或公网访问。',
'路由声明/course，客户端就应请求相同路径。拼错路径通常404，不要为了让结果好看把未知地址也随意返回正常课程。',
'GET用于读取，后续POST创建、PATCH修改会单独声明。方法也是匹配条件，不能只记一个路径字符串就认为所有操作都一样。',
'先核对200和Java，再改名称与错误路径观察。结果、协议状态和实际执行范围都解释清楚，才算理解这条最小接口。'
],py(String.raw`app=FastAPI()
@app.get('/course')
def course():
    return {'name':'Java'}
with TestClient(app) as client:
    response=client.get('/course')
    print(response.status_code,response.json()['name'])`),'200 Java',
[['路径操作','方法与地址匹配函数。'],['字典返回','框架序列化为响应。'],['TestClient','实际调用应用处理逻辑。']],
['路由函数写好等于已经验证可访问吗？','不等于，还需请求证据','等于','只看函数名','实现存在与调用成功不同。'],
['返回课程改为Rust。',"'name':'Java'","'name':'Rust'",'200 Rust'],['修复客户端路径多了s。',"client.get('/course')","client.get('/courses')"],
['建立books接口返回星图，并核对200和书名。',py(String.raw`app=FastAPI()
@app.get('/books')
def books():
    return {'title':'星图'}
with TestClient(app) as client:
    r=client.get('/books')
    print(r.status_code,r.json()['title'])`),'200 星图']),
f(12,'请求生命周期与局部变量','区分每次调用的数据和应用共享状态。',[
'每个请求调用处理函数，函数局部变量属于本次调用。把清单放到模块顶层则可能在应用进程中共享，两者数据寿命完全不同。',
'下面每次请求都在函数内创建count并加一，两次都应返回一。若本来需要累计，应选择明确共享或数据库，而不是误以为局部变量会保留。',
'内存共享还不等于跨多个Uvicorn进程共享，多worker部署会各自有状态。私人学习记录也不能无意放进全站同一个可变对象。',
'异步并发会进一步要求明确修改规则，但不能靠把所有函数都写async就自动解决数据竞争。先识别状态到底由谁拥有。',
'连续请求两次核对1、1，再解释数据库和会话为何是不同专题。状态寿命理解清楚，才能判断保存功能是否真正完成。'
],py(String.raw`app=FastAPI()
@app.get('/count')
def count():
    value=0
    value+=1
    return {'value':value}
with TestClient(app) as client:
    print(client.get('/count').json()['value'])
    print(client.get('/count').json()['value'])`),'1\n1',
[['局部状态','属于当前调用。'],['应用状态','可能跨请求共享。'],['多进程','不自动共用内存清单。']],
['函数局部数字会自动跨请求累计吗？','不会','会','只要接口相同就会','变量寿命由位置和存储机制决定。'],
['每次局部加2。','value+=1','value+=2','2\n2'],['修复局部计算未保存。','value+=1','value+1'],
['阅读请求每次建立局部页码1，连续两次均1。',py(String.raw`app=FastAPI()
@app.get('/reading')
def reading():
    page=1
    return {'page':page}
with TestClient(app) as client:
    print(client.get('/reading').json()['page'])
    print(client.get('/reading').json()['page'])`),'1\n1']),
f(13,'方法匹配与默认响应','让GET与POST各有自己的语义。',[
'同一路径可以按方法表示不同操作，GET读取，POST提交创建。未声明的方法通常返回405，不应因为地址一样就自动执行写入。',
'本例只声明GET，客户端再发POST比较200与405。方法不匹配与路径不存在404分开，接口协议更容易解释。',
'返回内容的JSON序列化由框架处理，写Response等对象时则承担更多协议职责。初学先保持最小清楚返回，不手动拼JSON字符串。',
'生产权限还要在每次请求检查，GET合法不代表能读取别人资料。方法语义、输入验证和授权是相互配合的不同层。',
'尝试未知路径再核对404，别把所有错误统一改成成功。调用者需要知道是改地址、换方法还是修正数据。'
],py(String.raw`app=FastAPI()
@app.get('/lessons')
def lessons():
    return []
with TestClient(app) as client:
    print(client.get('/lessons').status_code)
    print(client.post('/lessons').status_code)
    print(client.get('/missing').status_code)`),'200\n405\n404',
[['方法匹配','路径相同也要方法对应。'],['405','方法不允许。'],['404','路径或资源未找到。']],
['只声明GET后POST同一路径一般怎样？','405','自动执行GET并写数据','永远200','框架按方法和路径匹配。'],
['只读路径改为books并同步请求。','/lessons','/books','200\n405\n404'],['修复错误声明为POST。',"@app.get('/lessons')","@app.post('/lessons')"],
['只读books接口，验证GET200、DELETE405。',py(String.raw`app=FastAPI()
@app.get('/books')
def books():
    return ['星图']
with TestClient(app) as client:
    print(client.get('/books').status_code)
    print(client.delete('/books').status_code)`),'200\n405']),
f(14,'ASGI应用与网络服务器','把进程内验证和真实HTTP分开。',[
'ASGI约定服务器如何与异步Python应用通信，FastAPI建立应用，Uvicorn负责实际监听与网络连接。二者协作，不是两个互相替代的框架名字。',
'本例通过TestClient读取/app，验证应用返回明确说明；不启动服务器，所以不输出一个虚构的公开访问地址。',
'真实运行可在配套工程执行python -m uvicorn app:app --host 127.0.0.1 --port 8089。模块名和app对象要对应，工作目录也影响模块导入。',
'开发reload会重新加载代码，不等于生产进程管理。端口可访问还需实际请求检查状态、响应体与必要头，之后再考虑外网、TLS和部署。',
'将说明改写为自己的话，并亲自跑一次本机Uvicorn。记录哪些结果来自TestClient，哪些来自实际网络，证据才不会混淆。'
],py(String.raw`app=FastAPI()
@app.get('/app')
def info():
    return {'layer':'ASGI应用'}
with TestClient(app) as client:
    print(client.get('/app').json()['layer'])`),'ASGI应用',
[['ASGI','服务器与应用通信约定。'],['Uvicorn','实际网络服务器。'],['证据范围','进程内与TCP分别验证。']],
['FastAPI应用对象就是已经监听端口的服务器吗？','不是','是','只要变量叫app就是','应用与网络监听职责不同。'],
['说明改为应用行为已验证。','ASGI应用','应用行为已验证','应用行为已验证'],['修复读取了错误字段。',"json()['layer']","json()['layers']"],
['建立阅读应用信息接口，进程内返回阅读应用已验证。',py(String.raw`app=FastAPI()
@app.get('/info')
def info():
    return {'message':'阅读应用已验证'}
with TestClient(app) as client:
    print(client.get('/info').json()['message'])`),'阅读应用已验证'])
]],
['路径、查询与输入解释',[
f(2,'路径参数与类型转换','把地址标识解析成明确类型。',[
'路径参数适合标识某条资源，例如/lessons/3。给参数声明int后，FastAPI按相应规则解析，不能转换的文字进入校验失败响应。',
'本例回传解析后的id，客户端请求整数与字母，分别得到200和422。类型解析成功仍不代表课程确实存在，资源查询后要另处理404。',
'不要把任何整数都当作有权限的记录，访问范围还需可信身份和所有权。路径、查询和正文也有不同来源，名称相同不表示可以随意互换。',
'标识中的正数范围可用Path进一步约束，下一节会明确处理零与负数。先把类型转换和资源事实分清。',
'核对返回id为整数3，再请求abc观察422。只看正常请求会掩盖框架在边界上实际做了什么。'
],py(String.raw`app=FastAPI()
@app.get('/lessons/{lesson_id}')
def lesson(lesson_id:int):
    return {'id':lesson_id}
with TestClient(app) as client:
    r=client.get('/lessons/3')
    print(r.status_code,r.json()['id'])
    print(client.get('/lessons/abc').status_code)`),'200 3\n422',
[['路径参数','标识资源。'],['int声明','解析为整数类型。'],['422','输入不符合声明约定。']],
['id解析为整数就证明资源存在吗？','不能，还需查询','能','只要大于0就能','类型与真实记录分开。'],
['正常id改为5。',"get('/lessons/3')","get('/lessons/5')",'200 5\n422'],['修复参数声明成文字类型。','lesson_id:int','lesson_id:str'],
['书籍整数id接口，4成功，bad返回422。',py(String.raw`app=FastAPI()
@app.get('/books/{book_id}')
def book(book_id:int):
    return {'id':book_id}
with TestClient(app) as client:
    r=client.get('/books/4')
    print(r.status_code,r.json()['id'])
    print(client.get('/books/bad').status_code)`),'200 4\n422']),
f(15,'Path范围与Annotated','把允许的数字边界声明在输入处。',[
'整数类型不限制正负，资源id通常还要求大于零。Annotated把Python类型与FastAPI元信息放在一起，Path声明范围和说明。',
'下面id必须ge=1，正常1成功，0被422拒绝。默认值与范围不是同一规则，路径参数本身通常由地址提供，不应随意猜一个id。',
'校验在处理函数前发生，非法输入不会执行后续查询。真实数据库和授权仍要防守自己的边界，不能把所有不变量只寄托在一个网页入口。',
'元信息也会反映在OpenAPI文档，但文档存在不证明所有示例都正确。实际请求边界才能发现ge写错等问题。',
'测试1、0和负数，核对下界。精确边界帮助用户快速修正参数，避免笼统的服务失败提示。'
],py(String.raw`from typing import Annotated
from fastapi import Path
app=FastAPI()
@app.get('/lessons/{id}')
def lesson(id:Annotated[int,Path(ge=1)]):
    return {'id':id}
with TestClient(app) as client:
    print(client.get('/lessons/1').status_code)
    print(client.get('/lessons/0').status_code)`),'200\n422',
[['Annotated','类型与元信息结合。'],['Path','路径参数约束。'],['ge','包含下界。']],
['int本身会自动拒绝所有负数吗？','不会，需要业务范围','会','仅中文路径会','类型合法不等于范围合法。'],
['正常id改为2。',"get('/lessons/1')","get('/lessons/2')",'200\n422'],['修复错误放行零id。','Path(ge=1)','Path(ge=0)'],
['书籍id范围1到10，验证1成功和11失败。',py(String.raw`from typing import Annotated
from fastapi import Path
app=FastAPI()
@app.get('/books/{id}')
def book(id:Annotated[int,Path(ge=1,le=10)]):
    return {'id':id}
with TestClient(app) as client:
    print(client.get('/books/1').status_code)
    print(client.get('/books/11').status_code)`),'200\n422']),
f(3,'查询参数与分页边界','区分缺省、合法范围和错误输入。',[
'查询参数通常表达筛选和分页，不必塞进资源路径。声明Query默认值与上下界，框架能解析并验证，但不能替你决定业务总量。',
'本例limit默认五，允许一到二十，正常请求三返回200和3。零和二十一应422，缺省则采用五，不把非法值悄悄改成默认。',
'参数大不代表用户有权读取更多私人数据，权限与查询量分别处理。真实分页还需稳定排序和数据库范围控制。',
'客户端用params组织查询可以避免手工拼编码，本课先用明确短网址观察。后面会处理列表查询、空字符串和重复参数。',
'核对3、0与21，再试省略。边界完整，调用者才知道是修正值还是联系平台处理服务故障。'
],py(String.raw`from fastapi import Query
app=FastAPI()
@app.get('/lessons')
def lessons(limit:int=Query(default=5,ge=1,le=20)):
    return {'limit':limit}
with TestClient(app) as client:
    r=client.get('/lessons?limit=3')
    print(r.status_code,r.json()['limit'])
    print(client.get('/lessons?limit=0').status_code)
    print(client.get('/lessons?limit=21').status_code)`),'200 3\n422\n422',
[['Query','查询参数默认与约束。'],['分页边界','限制返回数量。'],['缺省','不同于传入非法值。']],
['默认值能替代非法范围验证吗？','不能','能','只要是分页就能','缺省与错误是不同状态。'],
['正常请求改为8。','limit=3','limit=8','200 8\n422\n422'],['修复下界误设为5拒绝合法3。','ge=1','ge=5'],
['阅读查询页数1到50，12成功、0失败。',py(String.raw`from fastapi import Query
app=FastAPI()
@app.get('/reading')
def reading(pages:int=Query(default=10,ge=1,le=50)):
    return {'pages':pages}
with TestClient(app) as client:
    r=client.get('/reading?pages=12')
    print(r.status_code,r.json()['pages'])
    print(client.get('/reading?pages=0').status_code)`),'200 12\n422']),
f(16,'可选参数、空串与布尔解析','按协议明确缺失与主动清空。',[
'查询没提供q时可用None表示缺失，提供q=则是空字符串。两者可能有不同业务含义，不要用if not q一律混为没有填写。',
'本例分别返回missing和empty，非空值原样回传。可空类型仍需默认None才能表达这里的非必填约定，不是看到竖线None就一定可省略。',
'布尔查询可能有框架支持的文字解析方式，不能把字符串false直接按Python真值使用。协议要明确类型与允许输入。',
'空搜索不一定错误，可以代表显示全部；但私人记录不能因空条件就返回全站数据。筛选行为始终在权限范围内执行。',
'请求缺失、空串和css，核对三个结果。保留用户主动清空与从未填写的区别，有助于后面的草稿与更新接口。'
],py(String.raw`app=FastAPI()
@app.get('/search')
def search(q:str|None=None):
    return {'state':'missing' if q is None else 'empty' if q=='' else q}
with TestClient(app) as client:
    print(client.get('/search').json()['state'])
    print(client.get('/search?q=').json()['state'])
    print(client.get('/search?q=css').json()['state'])`),'missing\nempty\ncss',
[['可选参数','缺失由默认值表达。'],['空字符串','可表示主动清空。'],['None','不与所有假值混淆。']],
['q=与不传q一定相同吗？','不一定，应按协议区分','永远相同','只要Query就相同','存在性与内容不同。'],
['最后查询改为vue。','q=css','q=vue','missing\nempty\nvue'],['修复把空串也当缺失。','q is None','not q'],
['阅读搜索区分缺失与空名，演示未提供和空值。',py(String.raw`app=FastAPI()
@app.get('/books')
def books(title:str|None=None):
    return {'state':'未提供' if title is None else '空书名' if title=='' else title}
with TestClient(app) as client:
    print(client.get('/books').json()['state'])
    print(client.get('/books?title=').json()['state'])`),'未提供\n空书名']),
f(17,'列表查询与重复参数','用明确类型接收多值，不靠手工拆网址。',[
'一个查询键可以重复，例如tag=html&tag=css。声明列表Query后按列表接收，不能只get一个字符串就假装已经处理所有选择。',
'本例tags默认空列表，重复传入两项后保留顺序。每项仍需按业务允许范围验证，框架解析列表不等于所有内容都可信。',
'单值参数若不允许重复，应另外定义拒绝策略，避免代理、框架与业务分别取不同值。协议中多值与单值要清楚区分。',
'用客户端params元组列表组织重复键，编码工具处理特殊字符。URL适合可分享筛选，不应装完整私人笔记或密码。',
'核对两项和缺省零项，再试中文标签。解析、排序和权限是不同职责，不要一段难读字符串包办全部。'
],py(String.raw`from typing import Annotated
from fastapi import Query
app=FastAPI()
@app.get('/lessons')
def lessons(tags:Annotated[list[str],Query()]=[]):
    return {'tags':tags}
with TestClient(app) as client:
    r=client.get('/lessons',params=[('tags','html'),('tags','css')])
    print(','.join(r.json()['tags']))
    print(len(client.get('/lessons').json()['tags']))`),'html,css\n0',
[['列表Query','明确接收重复键。'],['params','由工具编码查询。'],['单多值协议','各层需一致解释输入。']],
['重复参数直接读一个字符串就处理全了吗？','没有，应按多值约定','已经全了','只有英文全了','输入形状需要明确声明。'],
['第二标签改为vue。',"('tags','css')","('tags','vue')",'html,vue\n0'],['修复只返回第一项标签。',"return {'tags':tags}","return {'tags':tags[:1]}"],
['阅读接口接收两个书名标签并保留中文顺序。',py(String.raw`from typing import Annotated
from fastapi import Query
app=FastAPI()
@app.get('/books')
def books(tags:Annotated[list[str],Query()]=[]):
    return {'tags':tags}
with TestClient(app) as client:
    print('|'.join(client.get('/books',params=[('tags','星图'),('tags','远行')]).json()['tags']))`),'星图|远行'])
]],
['请求模型与精准更新',[
f(4,'请求体与字段约束','在Pydantic模型上声明输入规则。',[
'JSON正文需要结构和字段规则，Pydantic模型把这些约定集中表达。类型注解不等于默认接受所有数据，Field可以补上时长范围等业务边界。',
'本例Lesson要求title文字和非负分钟，POST正常25返回201，负数返回422。处理函数拿到的是已通过声明校验的模型，再进行实际业务。',
'模型校验不能代替权限，也不自动证明课程存在或数据库成功。输入合法、处理成功和持久保存是不同阶段。',
'错误应让用户修正具体字段，不把每次422都称作连接故障。复杂模型也应保持可读，不为最初两个字段预建几十层嵌套。',
'正常、负数、缺失字段都要测试。能解释为什么请求没进入处理函数，有助于排查后面的接口边界。'
],py(String.raw`from pydantic import BaseModel,Field
class Lesson(BaseModel):
    title:str
    minutes:int=Field(ge=0)
app=FastAPI()
@app.post('/lessons',status_code=201)
def create(data:Lesson):
    return data
with TestClient(app) as client:
    r=client.post('/lessons',json={'title':'PHP','minutes':25})
    print(r.status_code,r.json()['minutes'])
    print(client.post('/lessons',json={'title':'PHP','minutes':-1}).status_code)`),'201 25\n422',
[['BaseModel','声明输入结构。'],['Field','字段约束。'],['422','不符合声明输入约定。']],
['模型校验成功就说明数据库写入成功吗？','不说明','说明','只要字段名minutes就说明','校验与持久化分开。'],
['正常分钟改为30。',"'minutes':25","'minutes':30",'201 30\n422'],['修复放行负一分钟。','Field(ge=0)','Field(ge=-10)'],
['阅读模型书名与非负页数，12成功、负2失败。',py(String.raw`from pydantic import BaseModel,Field
class Book(BaseModel):
    title:str
    pages:int=Field(ge=0)
app=FastAPI()
@app.post('/books',status_code=201)
def create(book:Book):
    return book
with TestClient(app) as client:
    r=client.post('/books',json={'title':'星图','pages':12})
    print(r.status_code,r.json()['pages'])
    print(client.post('/books',json={'title':'星图','pages':-2}).status_code)`),'201 12\n422']),
f(18,'严格类型与未知字段','明确是否允许自动转换和多余输入。',[
'Pydantic默认可能按规则转换某些值，字符串25可能被解析成整数。如果接口要求JSON数字，就用严格类型明确拒绝，不能只凭注解猜行为。',
'本例ConfigDict开启strict并禁止extra，合法数字成功，文字数字和未知role字段都422。客户端不能靠多传一个字段改变服务端角色。',
'是否禁止多余字段取决于协议兼容策略，不是一律越严格越好。重要写入字段用明确允许结构，公开接口要说明版本演进方式。',
'严格模式不替代范围，负整数仍需Field约束。它也不验证身份和资源所有权，不把一行ConfigDict叫完整安全体系。',
'核对数字、字符串和多余字段三条路径。真实边界被验证，才知道模型究竟接受什么。'
],py(String.raw`from pydantic import BaseModel,ConfigDict,Field
class Record(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    minutes:int=Field(ge=0,le=120)
app=FastAPI()
@app.post('/records')
def save(data:Record):
    return data
with TestClient(app) as client:
    print(client.post('/records',json={'minutes':25}).status_code)
    print(client.post('/records',json={'minutes':'25'}).status_code)
    print(client.post('/records',json={'minutes':25,'role':'admin'}).status_code)`),'200\n422\n422',
[['strict','限制隐式转换。'],['extra forbid','拒绝未声明字段。'],['结构边界','客户端不能扩张内部可写字段。']],
['int注解默认就一定拒绝数字字符串吗？','不一定，要明确严格规则','一定','只要POST就一定','转换策略需要显式理解。'],
['合法数字改为30。',"json={'minutes':25}","json={'minutes':30}",'200\n422\n422'],['修复关闭严格数字校验。','strict=True','strict=False'],
['严格阅读页数0到50，数字12成功、文字12失败。',py(String.raw`from pydantic import BaseModel,ConfigDict,Field
class Reading(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    pages:int=Field(ge=0,le=50)
app=FastAPI()
@app.post('/reading')
def save(data:Reading):
    return data
with TestClient(app) as client:
    print(client.post('/reading',json={'pages':12}).status_code)
    print(client.post('/reading',json={'pages':'12'}).status_code)`),'200\n422']),
f(19,'嵌套模型与列表边界','对内部每条记录使用相同规则。',[
'课程可能包含多个章节，每个章节又有标题和分钟。嵌套模型让内部项也接受验证，不会因为外层是合法JSON数组就信任里面每个字段。',
'本例Course带一到三条Part，Part分钟非负。正常一条得到200和数量一，内部负值422，空列表也422。',
'限制列表长度有助于控制工作量，但正文总字节、并发与外部处理仍需独立限制。模型越复杂也越要有明确范围，避免无限层级输入。',
'字段默认列表应使用default_factory等清楚方式，在需要默认的模型中避免误解共享。此例要求显式提供parts，缺失就让调用者修正。',
'测试合法内部项、坏内部值和空容器。嵌套边界必须实际走到，不能只验证外层类型。'
],py(String.raw`from pydantic import BaseModel,Field
class Part(BaseModel):
    title:str
    minutes:int=Field(ge=0)
class Course(BaseModel):
    parts:list[Part]=Field(min_length=1,max_length=3)
app=FastAPI()
@app.post('/courses')
def create(data:Course):
    return {'count':len(data.parts)}
with TestClient(app) as client:
    r=client.post('/courses',json={'parts':[{'title':'基础','minutes':25}]})
    print(r.status_code,r.json()['count'])
    print(client.post('/courses',json={'parts':[{'title':'基础','minutes':-1}]}).status_code)
    print(client.post('/courses',json={'parts':[]}).status_code)`),'200 1\n422\n422',
[['嵌套模型','内部记录也受约束。'],['列表边界','数量范围明确。'],['内部反例','不能只检查外层数组。']],
['外层列表合法就能信任内部分钟吗？','不能','能','只要有title就能','每层都有自己的规则。'],
['正常部分分钟改为30。',"'minutes':25","'minutes':30",'200 1\n422\n422'],['修复允许空课程。','min_length=1','min_length=0'],
['阅读计划含至少一本Book，页数非负，验证空单422。',py(String.raw`from pydantic import BaseModel,Field
class Book(BaseModel):
    pages:int=Field(ge=0)
class Plan(BaseModel):
    books:list[Book]=Field(min_length=1,max_length=5)
app=FastAPI()
@app.post('/plans')
def plan(data:Plan):
    return {'count':len(data.books)}
with TestClient(app) as client:
    print(client.post('/plans',json={'books':[{'pages':12}]}).json()['count'])
    print(client.post('/plans',json={'books':[]}).status_code)`),'1\n422']),
f(20,'字段清理与自定义验证','去掉无意义空白，再检查真实内容。',[
'长度至少一不一定拒绝全空格，标题通常还需要trim后非空。field_validator把这项规则放在明确字段边界，不让各个处理函数重复猜测。',
'本例标题先strip，空白抛ValueError转成输入校验失败。正常前后空格被清理，最终返回具体标题，不把编辑中的原输入直接篡改成别的含义。',
'Pydantic2使用相应field_validator API，旧版示例不能不核对就混用。验证函数应返回清理后的值，忘记return会让字段变成错误结果。',
'清理不等于HTML安全，用户输入尖括号仍按文字保存，输出时按上下文处理。不要为防注入把所有符号粗暴删除而损坏教材代码。',
'测试带空格、全空格和普通标题。通俗错误提示应指向标题规则，不把每种输入失败叫服务器故障。'
],py(String.raw`from pydantic import BaseModel,field_validator
class Lesson(BaseModel):
    title:str
    @field_validator('title')
    @classmethod
    def clean(cls,value:str)->str:
        value=value.strip()
        if not value:
            raise ValueError('标题不能为空')
        return value
app=FastAPI()
@app.post('/lessons')
def create(data:Lesson):
    return data
with TestClient(app) as client:
    print(client.post('/lessons',json={'title':'  PHP  '}).json()['title'])
    print(client.post('/lessons',json={'title':'   '}).status_code)`),'PHP\n422',
[['field_validator','字段级自定义规则。'],['strip','清理首尾空白。'],['返回清理值','验证不应丢失结果。']],
['min_length=1一定拒绝三个空格吗？','不一定，还需明确空白规则','一定','只有中文不拒绝','字符数与有意义内容不同。'],
['正常标题改为SQL。',"'  PHP  '","'  SQL  '",'SQL\n422'],['修复未做首尾空白清理。','value=value.strip()','value=value'],
['阅读书名trim后非空，正常星图去空格，空白422。',py(String.raw`from pydantic import BaseModel,field_validator
class Book(BaseModel):
    title:str
    @field_validator('title')
    @classmethod
    def clean(cls,value:str)->str:
        text=value.strip()
        if not text:
            raise ValueError('书名不能为空')
        return text
app=FastAPI()
@app.post('/books')
def create(book:Book):
    return book
with TestClient(app) as client:
    print(client.post('/books',json={'title':' 星图 '}).json()['title'])
    print(client.post('/books',json={'title':' '}).status_code)`),'星图\n422']),
f(21,'PATCH与exclude_unset','区分没修改字段和明确设为null。',[
'局部更新中，没传note通常表示保持原值，传note:null则可能表示主动清空。把所有模型默认值都写回，会无意覆盖用户没有修改的内容。',
'model_dump(exclude_unset=True)只保留请求明确提供的字段。可空默认None仍可区分是否实际传入，不能单看当前值等于None就猜用户意图。',
'本例返回明确更新字段数量，空对象零项，显式null一项。真实应用再按允许字段更新目标记录，并检查所有权与并发版本。',
'PATCH不意味着可以修改id、owner或角色，模型只声明允许范围。额外字段策略也要按协议确定，不能直接展开原始JSON写数据库。',
'先测空更新，再测主动清空，核对0与1。用户恢复草稿时尤其需要保留这种区别，避免一点保存就丢别的内容。'
],py(String.raw`from pydantic import BaseModel,ConfigDict
class Patch(BaseModel):
    model_config=ConfigDict(extra='forbid')
    note:str|None=None
app=FastAPI()
@app.patch('/lesson')
def update(data:Patch):
    fields=data.model_dump(exclude_unset=True)
    return {'count':len(fields)}
with TestClient(app) as client:
    print(client.patch('/lesson',json={}).json()['count'])
    print(client.patch('/lesson',json={'note':None}).json()['count'])`),'0\n1',
[['PATCH','表达局部修改。'],['exclude_unset','保留明确传入字段。'],['null与缺失','主动清空和保持不变不同。']],
['没传note与传null应总视为相同吗？','不应，局部更新可能不同','一定相同','只在GET不同','更新意图需要保留。'],
['字段名整体换成summary。','note','summary','0\n1'],['修复把未传默认字段也写入。','model_dump(exclude_unset=True)','model_dump()'],
['阅读备注局部更新只统计明确字段，空对象0、显式null1。',py(String.raw`from pydantic import BaseModel
class ReadingPatch(BaseModel):
    memo:str|None=None
app=FastAPI()
@app.patch('/reading')
def update(data:ReadingPatch):
    return {'fields':len(data.model_dump(exclude_unset=True))}
with TestClient(app) as client:
    print(client.patch('/reading',json={}).json()['fields'])
    print(client.patch('/reading',json={'memo':None}).json()['fields'])`),'0\n1'])
]],
['响应模型、状态与错误',[
f(5,'响应模型与公开字段','只返回允许公开的内容，避免秘密泄漏。',[
'服务内部记录可能含令牌或密码散列，不能直接整对象返回。响应模型声明公开字段，帮助校验与过滤输出，但仍要先定义正确的公开范围。',
'本例Public只有name，处理函数内部还返回演示secret。客户端应该得到Java且没有secret，不能因为输入模型严格就忽略输出边界。',
'真实密码和密钥不应出现在教材或错误日志，示例secret只是固定假值。响应过滤不是授权，别人无权访问的记录仍需先拒绝。',
'响应验证发现服务器返回不符合模型，是服务端错误而非学生输入错误。不要把这种缺陷全部当422要求用户反复改问题。',
'核对字段存在与不存在，再移除response_model看反例失败。公开协议要实际检查，不能仅凭类名Public就保证安全。'
],py(String.raw`from pydantic import BaseModel
class Public(BaseModel):
    name:str
app=FastAPI()
@app.get('/course',response_model=Public)
def course():
    return {'name':'Java','secret':'demo-only'}
with TestClient(app) as client:
    r=client.get('/course')
    print(r.status_code,r.json()['name'])
    print('secret' in r.json())`),'200 Java\nFalse',
[['响应模型','声明允许公开结构。'],['输出过滤','不泄漏内部多余字段。'],['授权','过滤字段不代表能访问他人记录。']],
['响应模型能替代资源访问权限吗？','不能','能','只有字典可以','公开字段与可读范围不同。'],
['公开名称改为Rust。',"'name':'Java'","'name':'Rust'",'200 Rust\nFalse'],['修复取消响应过滤。','response_model=Public','response_model=None'],
['阅读公开模型只含title，内部demo_token不返回。',py(String.raw`from pydantic import BaseModel
class BookPublic(BaseModel):
    title:str
app=FastAPI()
@app.get('/book',response_model=BookPublic)
def book():
    return {'title':'星图','demo_token':'not-real'}
with TestClient(app) as client:
    r=client.get('/book')
    print(r.json()['title'])
    print('demo_token' in r.json())`),'星图\nFalse']),
f(22,'创建状态与响应约定','201表达创建，不把所有结果固定200。',[
'状态码让调用者在解析正文前理解结果，创建常用201。字段和状态都属于协议，不是只要有一段成功文字就可以忽略真实状态。',
'本例POST创建一个教学结果并返回201，GET未声明会405。这里只回传创建示例，不保存数据库，避免把响应状态误当持久化证据。',
'处理函数异常时不能仍固定返回成功结构，状态与实际结果应一致。需要Location等头时也要有真实可用资源定位，而非编造网址。',
'响应模型还可以配合创建状态定义公开字段，文档会反映声明，但仍需请求核对。自动文档不是替代测试的认证。',
'核对POST201和名称，再用GET验证405。正常和不允许路径一起检查，接口行为更容易复现。'
],py(String.raw`app=FastAPI()
@app.post('/lessons',status_code=201)
def create():
    return {'title':'PHP'}
with TestClient(app) as client:
    r=client.post('/lessons')
    print(r.status_code,r.json()['title'])
    print(client.get('/lessons').status_code)`),'201 PHP\n405',
[['201','表达创建成功。'],['协议契约','状态与正文都要核对。'],['保存证据','返回成功不等于数据库持久化。']],
['201能证明记录已写入真实账号库吗？','不能','能','只要URL叫lessons就能','需要真实保存与读取链路。'],
['标题改为SQL。',"'title':'PHP'","'title':'SQL'",'201 SQL\n405'],['修复创建误报普通200。','status_code=201','status_code=200'],
['阅读创建接口返回201与星图，DELETE未声明405。',py(String.raw`app=FastAPI()
@app.post('/books',status_code=201)
def create():
    return {'title':'星图'}
with TestClient(app) as client:
    r=client.post('/books')
    print(r.status_code,r.json()['title'])
    print(client.delete('/books').status_code)`),'201 星图\n405']),
f(6,'HTTPException与资源缺失','类型合法后仍核对记录是否存在。',[
'整数id可以通过路径解析，但数据库里未必有这门课。HTTPException让处理函数按协议中止并返回明确错误，不虚构一门正常课程填补。',
'本例只承认id一，请求二得到404与课程不存在。detail是错误说明字段，不应包含内部路径、真实秘密或完整学生私人输入。',
'资源不存在、方法不允许和参数类型错误是不同失败。用户需要知道改编号、改方法还是修正数据，不该所有情况都显示连接有问题。',
'异常处理可以统一格式，但不能把每个内部缺陷都改成404掩盖。已理解业务失败与未知服务端错误要分开。',
'分别请求一和二，再试文字id观察422。多层边界共同解释一次请求最终为什么成功或失败。'
],py(String.raw`from fastapi import HTTPException
app=FastAPI()
@app.get('/courses/{id}')
def course(id:int):
    if id!=1:
        raise HTTPException(404,'课程不存在')
    return {'name':'Java'}
with TestClient(app) as client:
    r=client.get('/courses/2')
    print(r.status_code,r.json()['detail'])`),'404 课程不存在',
[['HTTPException','按协议结束业务失败。'],['404','目标资源不存在。'],['detail','提供可理解错误说明。']],
['id类型合法就应返回虚构课程吗？','不应，还需真实存在','应，避免空白','只要是正数就应','类型与资源事实不同。'],
['缺失说明改为未找到课程。','课程不存在','未找到课程','404 未找到课程'],['修复缺失误报200。','HTTPException(404','HTTPException(200'],
['阅读id仅一存在，请求二返回404书籍不存在。',py(String.raw`from fastapi import HTTPException
app=FastAPI()
@app.get('/books/{id}')
def book(id:int):
    if id!=1:
        raise HTTPException(404,'书籍不存在')
    return {'title':'星图'}
with TestClient(app) as client:
    r=client.get('/books/2')
    print(r.status_code,r.json()['detail'])`),'404 书籍不存在']),
f(23,'自定义异常处理器','统一已知失败格式，保留未知故障边界。',[
'多个处理函数可能有同类业务失败，异常处理器可以统一对外结构。不要在每个函数重复拼同样错误，也不要把所有Exception都变成看似正常成功。',
'本例LookupError交给专门handler，返回404与固定代码NOT_FOUND。内部异常文字不直接公开，避免把路径等实现细节带给用户。',
'处理器接收Request与异常，返回JSONResponse等响应对象。注册的类型要覆盖实际抛出的类型，否则错误不会按想象进入这个handler。',
'测试客户端默认还可能抛出未处理服务端异常，这有助于开发时看见缺陷。若测试500响应需显式调整测试策略，不为通过而隐藏真实错误。',
'核对404与代码，再把注册类型改错观察检查失败。统一格式只有在真实触发时才提供可靠契约。'
],py(String.raw`from fastapi import Request
from fastapi.responses import JSONResponse
app=FastAPI()
@app.exception_handler(LookupError)
async def missing(request:Request,error:LookupError):
    return JSONResponse(status_code=404,content={'code':'NOT_FOUND'})
@app.get('/course')
def course():
    raise LookupError('内部查找细节')
with TestClient(app) as client:
    r=client.get('/course')
    print(r.status_code,r.json()['code'])`),'404 NOT_FOUND',
[['异常处理器','统一已知失败响应。'],['JSONResponse','显式构造状态与JSON。'],['异常类型','注册与实际抛出需匹配。']],
['所有异常都统一200是好恢复方式吗？','不是，会掩盖真实失败','是，用户更舒服','只要有code就可以','协议状态应忠实于结果。'],
['公开代码改为COURSE_MISSING。','NOT_FOUND','COURSE_MISSING','404 COURSE_MISSING'],['修复注册了不匹配异常。','@app.exception_handler(LookupError)','@app.exception_handler(KeyError)'],
['阅读LookupError统一404与BOOK_MISSING，不公开内部消息。',py(String.raw`from fastapi import Request
from fastapi.responses import JSONResponse
app=FastAPI()
@app.exception_handler(LookupError)
async def missing(request:Request,error:LookupError):
    return JSONResponse(status_code=404,content={'code':'BOOK_MISSING'})
@app.get('/book')
def book():
    raise LookupError('私有路径')
with TestClient(app) as client:
    r=client.get('/book')
    print(r.status_code,r.json()['code'])`),'404 BOOK_MISSING']),
f(24,'JSON、文字与HTML响应','按内容类型选择响应，不执行不可信教材文字。',[
'字典通常作为JSON返回，PlainTextResponse适合原样文字，HTMLResponse则让浏览器按HTML解释。教材里的标签源码往往应作为文字，不能随意切成HTML。',
'本例/text返回小段标签字符，但Content-Type是text/plain，所以它是源码文字。客户端核对媒体类型与完整正文，避免只看屏幕相似就忽略解释方式。',
'直接返回Response会让你承担更多序列化与头部职责，不能期待响应模型自动处理所有手写字节。静态可信HTML与用户输入也必须分开。',
'如果确实渲染用户富文本，需要专门清洗策略与安全边界。把v-html或HTMLResponse当成格式保留捷径容易引入不可信内容执行。',
'核对text/plain和标签原文，再改响应类观察差异。输出上下文正确，才真正辅助学生看懂代码。'
],py(String.raw`from fastapi.responses import PlainTextResponse
app=FastAPI()
@app.get('/text',response_class=PlainTextResponse)
def text():
    return '<b>课程源码</b>'
with TestClient(app) as client:
    r=client.get('/text')
    print(r.headers['content-type'].split(';')[0])
    print(r.text)`),'text/plain\n<b>课程源码</b>',
[['PlainTextResponse','文字不当HTML解释。'],['Content-Type','决定客户端如何理解内容。'],['输出上下文','教材源码与可执行标记分开。']],
['用户写的标签教材宜无条件作为HTML执行吗？','不宜，应按文字或安全策略','应该','只要来自学生就可信','内容来源与解释方式都重要。'],
['正文改为代码示例。','课程源码','代码示例','text/plain\n<b>代码示例</b>'],['修复默认JSON把文字加了引号。','response_class=PlainTextResponse','response_class=None'],
['阅读接口按纯文本返回<书名>字符，核对媒体类型。',py(String.raw`from fastapi.responses import PlainTextResponse
app=FastAPI()
@app.get('/book',response_class=PlainTextResponse)
def book():
    return '<星图>'
with TestClient(app) as client:
    r=client.get('/book')
    print(r.headers['content-type'].split(';')[0])
    print(r.text)`),'text/plain\n<星图>'])
]],
['依赖、资源与应用生命周期',[
f(7,'Depends与可替换依赖','让需要的能力显式提供，并界定替身证据。',[
'依赖注入让接口声明需要什么，而不是在函数里到处找全局对象。Depends可以提供配置、连接或已验证身份，但依赖本身也需要清楚规则。',
'本例课程名原为Java，测试用dependency_overrides替换为Rust。它验证接口如何使用依赖，不证明某个真实外部课程服务已经成功。',
'覆盖键必须是同一个依赖函数对象，不能只写相似名字或无关类型。测试结束在finally清理覆盖，避免后面用例悄悄继承替身。',
'替换范围明确后，可以单独测试成功、失败与权限，而不每次都连接外部系统。真实集成仍需对应验证，不能永远靠一个返回成功的lambda。',
'核对Rust，再清理后请求应回Java。知道结果由哪层决定，答疑和接口调试才不会变成猜测。'
],py(String.raw`from fastapi import Depends
app=FastAPI()
def course_name():
    return 'Java'
@app.get('/course')
def course(name:str=Depends(course_name)):
    return {'name':name}
app.dependency_overrides[course_name]=lambda:'Rust'
try:
    with TestClient(app) as client:
        print(client.get('/course').json()['name'])
finally:
    app.dependency_overrides.clear()`),'Rust',
[['Depends','显式提供需要的依赖。'],['dependency_overrides','测试中替换依赖。'],['证据边界','替身不证明真实外部服务。']],
['替身依赖返回成功能证明真实外部服务成功吗？','不能','能','只要200就能','测试范围必须明确。'],
['测试替身改为Python。',"lambda:'Rust'","lambda:'Python'",'Python'],['修复覆盖了无关对象。','[course_name]','[str]'],
['阅读依赖原星图，测试替换远行并清理覆盖。',py(String.raw`from fastapi import Depends
app=FastAPI()
def book_name():
    return '星图'
@app.get('/book')
def book(title:str=Depends(book_name)):
    return {'title':title}
app.dependency_overrides[book_name]=lambda:'远行'
try:
    with TestClient(app) as client:
        print(client.get('/book').json()['title'])
finally:
    app.dependency_overrides.clear()`),'远行']),
f(25,'依赖缓存与一次请求范围','重复依赖默认复用，不等于全站永久缓存。',[
'同一请求里多个参数需要同一个依赖时，FastAPI通常缓存这次依赖结果，减少重复工作。范围是当前请求，不自动成为跨请求共享配置。',
'本例counter每次真正调用才增加，接口a和b都依赖它，默认两者均为一，实际调用一次。诊断计数只用于观察，不保存真实用户数据。',
'use_cache=False可在明确需要时关闭该处复用，但重复建立连接或身份验证有成本，应按实际规则选择。不是缓存越少就越准确。',
'下一次请求会重新处理依赖，生产多进程也各有自己的应用内存。不要把这条机制叫分布式缓存或账号同步。',
'核对1、1与调用数1，再对b关闭缓存比较。可观察的调用次数，帮助理解框架到底在哪一层复用。'
],py(String.raw`from typing import Annotated
from fastapi import Depends
app=FastAPI()
calls=[]
def counter():
    calls.append(1)
    return len(calls)
@app.get('/count')
def count(a:Annotated[int,Depends(counter)],b:Annotated[int,Depends(counter)]):
    return {'a':a,'b':b}
with TestClient(app) as client:
    data=client.get('/count').json()
    print(data['a'],data['b'],len(calls))`),'1 1 1',
[['请求缓存','同一请求复用依赖结果。'],['use_cache','按需要控制复用。'],['范围','不等于跨请求永久缓存。']],
['Depends缓存默认等于全站永久缓存吗？','不等于','等于','只有整数永久缓存','缓存范围必须明确。'],
['仅b关闭缓存。','b:Annotated[int,Depends(counter)]','b:Annotated[int,Depends(counter,use_cache=False)]','1 2 2'],['修复两处都关闭缓存导致重复调用。','Depends(counter)','Depends(counter,use_cache=False)'],
['阅读接口两个参数共享同一本书来源，确认只调用一次。',py(String.raw`from typing import Annotated
from fastapi import Depends
app=FastAPI()
calls=[]
def title():
    calls.append(1)
    return '星图'
@app.get('/book')
def book(a:Annotated[str,Depends(title)],b:Annotated[str,Depends(title)]):
    return {'same':a==b}
with TestClient(app) as client:
    print(client.get('/book').json()['same'])
    print(len(calls))`),'True\n1']),
f(26,'类依赖与组合参数','把重复查询约定组成有职责的小对象。',[
'多个接口共享分页规则时，可以用类依赖集中解析。类构造参数仍支持Query等约束，调用方获得一个已经按约定创建的对象。',
'本例Paging只负责limit，默认五、范围一到二十。接口通过Depends创建它，正常三成功，零仍在输入边界被422拒绝。',
'不要把类依赖当成任意全局单例，它由依赖机制按范围处理。需要共享资源时还要明确生命周期，不在构造里无界建立外部连接。',
'类抽取应减少真实重复，不为一个简单字段预建多层抽象。当前用一项说明机制，再按项目需要加入offset或过滤条件。',
'请求合法与非法参数，确认封装没有丢掉原校验。代码更整洁的前提是行为和边界仍可观察。'
],py(String.raw`from typing import Annotated
from fastapi import Depends,Query
class Paging:
    def __init__(self,limit:int=Query(default=5,ge=1,le=20)):
        self.limit=limit
app=FastAPI()
@app.get('/lessons')
def lessons(paging:Annotated[Paging,Depends()]):
    return {'limit':paging.limit}
with TestClient(app) as client:
    print(client.get('/lessons?limit=3').json()['limit'])
    print(client.get('/lessons?limit=0').status_code)`),'3\n422',
[['类依赖','组合有职责的参数解析。'],['构造约束','仍按请求规则验证。'],['Depends()','按声明类型创建依赖。']],
['把查询封装进类就能省略范围验证吗？','不能','能','只有limit可以','封装不能丢掉业务边界。'],
['正常limit改为8。','limit=3','limit=8','8\n422'],['修复下界误拒绝3。','ge=1','ge=5'],
['阅读参数类限制页数1到50，12成功0失败。',py(String.raw`from typing import Annotated
from fastapi import Depends,Query
class Reading:
    def __init__(self,pages:int=Query(default=10,ge=1,le=50)):
        self.pages=pages
app=FastAPI()
@app.get('/reading')
def reading(data:Annotated[Reading,Depends()]):
    return {'pages':data.pages}
with TestClient(app) as client:
    print(client.get('/reading?pages=12').json()['pages'])
    print(client.get('/reading?pages=0').status_code)`),'12\n422']),
f(8,'yield依赖与连接关闭','让请求资源的建立和释放成对。',[
'数据库连接等资源应有明确拥有者。yield依赖先提供资源，处理结束后执行finally释放，避免成功或失败后留下连接一直占用。',
'本例每次建立独立内存SQLite，插入25分钟并查询。check_same_thread=False用于当前测试线程边界，不表示可以任意无锁共享连接并发写入。',
'内存数据库关闭即消失，不代表记录已经保存到账号。这个例子验证连接与清理，文件数据库和真实持久化会单独检查。',
'closed诊断列表在finally中追加，便于真实观察清理执行。流式响应的资源释放时机还有作用域细节，不能凭普通JSON例子推广全部场景。',
'核对25和清理True，再改查询表名观察失败仍收尾。资源结束边界清楚，服务才不容易越用越慢。'
],py(String.raw`import sqlite3
from fastapi import Depends
app=FastAPI()
closed=[]
def database():
    db=sqlite3.connect(':memory:',check_same_thread=False)
    try:
        db.execute('CREATE TABLE lessons(minutes INTEGER)')
        db.execute('INSERT INTO lessons VALUES(25)')
        yield db
    finally:
        db.close()
        closed.append(True)
@app.get('/total')
def total(db=Depends(database)):
    return {'minutes':db.execute('SELECT SUM(minutes) FROM lessons').fetchone()[0]}
with TestClient(app) as client:
    print(client.get('/total').json()['minutes'])
print(closed==[True])`),'25\nTrue',
[['yield依赖','提供资源并在结束后收尾。'],['finally','成功失败都释放。'],['内存数据库','关闭后不持久保存。']],
['内存数据库查询成功就自动持久化了吗？','没有','已经保存账号','只要SQL成功就保存','连接寿命与持久化分开。'],
['插入分钟改为40。','VALUES(25)','VALUES(40)','40\nTrue'],['修复查询了不存在表。','FROM lessons','FROM lesson'],
['阅读请求建立内存库12页，查询后关闭并记录清理。',py(String.raw`import sqlite3
from fastapi import Depends
app=FastAPI()
closed=[]
def database():
    db=sqlite3.connect(':memory:',check_same_thread=False)
    try:
        db.execute('CREATE TABLE books(pages INTEGER)')
        db.execute('INSERT INTO books VALUES(12)')
        yield db
    finally:
        db.close()
        closed.append(True)
@app.get('/pages')
def pages(db=Depends(database)):
    return {'pages':db.execute('SELECT SUM(pages) FROM books').fetchone()[0]}
with TestClient(app) as client:
    print(client.get('/pages').json()['pages'])
print(closed==[True])`),'12\nTrue']),
f(27,'lifespan与启动关闭','用上下文测试真正进入和退出应用生命周期。',[
'有些资源属于整个应用，不是每次请求，比如初始化连接池或加载配置。lifespan在启动时建立，在关闭时释放，职责与请求yield依赖不同。',
'本例asynccontextmanager先将ready设True，退出时恢复False。TestClient使用with才能按这个例子进入生命周期，单独创建客户端不应被当成已经启动。',
'测试先检查请求看到True，再检查退出后False。这样实际覆盖启动和关闭，不只验证代码里写了一个函数。',
'真实资源初始化失败应阻止应用假装ready，关闭也应有清楚超时和错误策略。当前布尔状态只演示时机，不替代真实数据库健康检测。',
'核对上下文内外差异，再故意漏掉初始化观察失败。生命周期边界可复现，后面的完整工程才不会遗留连接。'
],py(String.raw`from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app:FastAPI):
    app.state.ready=True
    try:
        yield
    finally:
        app.state.ready=False
app=FastAPI(lifespan=lifespan)
app.state.ready=False
@app.get('/ready')
def ready():
    return {'ready':app.state.ready}
with TestClient(app) as client:
    print(client.get('/ready').json()['ready'])
print(app.state.ready)`),'True\nFalse',
[['lifespan','应用启动与关闭资源边界。'],['asynccontextmanager','围绕yield组织异步上下文。'],['客户端上下文','实际触发生命周期。']],
['只创建TestClient对象就能据此证明lifespan执行吗？','不能，应按上下文实际进入','能','函数名正确就能','声明与执行证据不同。'],
['状态字段整体改为healthy。','ready','healthy','True\nFalse'],['修复启动时仍标未就绪。','app.state.ready=True','app.state.ready=False'],
['阅读应用启动loaded为True，关闭False，with内外验证。',py(String.raw`from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app:FastAPI):
    app.state.loaded=True
    try:
        yield
    finally:
        app.state.loaded=False
app=FastAPI(lifespan=lifespan)
app.state.loaded=False
@app.get('/reading')
def reading():
    return {'loaded':app.state.loaded}
with TestClient(app) as client:
    print(client.get('/reading').json()['loaded'])
print(app.state.loaded)`),'True\nFalse'])
]],
['路由、文档与横切行为',[
f(9,'APIRouter与接口分组','组织相关路径，前缀只在明确层级添加。',[
'项目变大后可用APIRouter组织相关接口，再由主应用include_router。它帮助文件与职责分组，不是另开一个独立公网服务器。',
'本例router中声明/lessons，主应用统一添加/study前缀，最终路径是/study/lessons。客户端按最终路径请求，不把前缀重复写两遍。',
'分组也可以附依赖与标签，但权限仍需实际执行的依赖检查。仅把router命名admin，不会自动限制管理员访问。',
'当前单文件展示连接，拆文件后要明确导出router并导入主应用，避免循环依赖。目录结构应帮助理解，不为最初两条路由造几十层包。',
'核对最终地址200，省略前缀404。路径组织清楚，后续浏览器接口入口才容易查找。'
],py(String.raw`from fastapi import APIRouter
router=APIRouter()
@router.get('/lessons')
def lessons():
    return ['Java']
app=FastAPI()
app.include_router(router,prefix='/study')
with TestClient(app) as client:
    r=client.get('/study/lessons')
    print(r.status_code,r.json()[0])
    print(client.get('/lessons').status_code)`),'200 Java\n404',
[['APIRouter','按职责组织相关路由。'],['include_router','主应用接入分组。'],['prefix','最终路径前缀。']],
['router叫admin就自动具备管理员权限吗？','不会','会','只要有prefix就会','组织名称与授权机制不同。'],
['课程名改为Python。',"return ['Java']","return ['Python']",'200 Python\n404'],['修复主应用前缀写错。',"prefix='/study'","prefix='/studies'"],
['阅读router接到/library，/library/books返回星图。',py(String.raw`from fastapi import APIRouter
router=APIRouter()
@router.get('/books')
def books():
    return ['星图']
app=FastAPI()
app.include_router(router,prefix='/library')
with TestClient(app) as client:
    r=client.get('/library/books')
    print(r.status_code,r.json()[0])`),'200 星图']),
f(28,'OpenAPI与操作说明','让自动文档反映真实协议，而非代替测试。',[
'FastAPI可以根据声明产生OpenAPI结构和交互文档，帮助同学知道方法、路径、输入与响应。文档反映声明，不自动保证实现和数据库正确。',
'本例设置title、summary和operation_id，通过请求/openapi.json检查对应路径。操作id需要在应用范围保持合适唯一性，别随意复制重复。',
'说明文字应让调用者知道做什么，不能把内部密钥或真实私人样例放在文档。公开文档入口与实际访问权限也分别设计。',
'接口修改后文档与客户端都应更新，不能保留旧版本说明误导用户。测试仍需实际调用正常和失败路径，不把schema存在当作功能验收。',
'核对summary和operationId，再请求真实接口对照。文档和行为互相支持，才方便老师与同学复现。'
],py(String.raw`app=FastAPI(title='学习接口')
@app.get('/lessons',summary='读取课程',operation_id='listLessons')
def lessons():
    return []
with TestClient(app) as client:
    operation=client.get('/openapi.json').json()['paths']['/lessons']['get']
    print(operation['summary'])
    print(operation['operationId'])`),'读取课程\nlistLessons',
[['OpenAPI','结构化接口说明。'],['operation_id','操作身份。'],['文档边界','声明不替代行为验证。']],
['自动文档存在就说明真实数据库已通过吗？','不说明','说明','只要summary好看就说明','文档与实际效果分层。'],
['摘要改为查看课程列表。','读取课程','查看课程列表','查看课程列表\nlistLessons'],['修复操作id误写。',"operation_id='listLessons'","operation_id='deleteLessons'"],
['阅读接口文档摘要读取书单，操作id listBooks。',py(String.raw`app=FastAPI(title='阅读接口')
@app.get('/books',summary='读取书单',operation_id='listBooks')
def books():
    return []
with TestClient(app) as client:
    op=client.get('/openapi.json').json()['paths']['/books']['get']
    print(op['summary'])
    print(op['operationId'])`),'读取书单\nlistBooks']),
f(29,'中间件与安全关联编号','为请求关联诊断，不记录全部私人正文。',[
'中间件围绕请求处理统一行为，比如添加关联编号和响应头。它不是把全部输入原样写日志的理由，私人笔记和密钥应保持最小记录范围。',
'本例由服务器生成uuid十六进制编号，放request.state供处理函数使用，再放x-request-id响应头。编号来自服务器，不盲目回显任意客户端文字。',
'同一次请求正文与头应相同，下一请求可有新编号。不要用编号本身代表身份或权限，它只是帮助关联一条诊断。',
'call_next前后可以安排清楚工作，但流式响应和上下文传播有更复杂边界，当前普通JSON例子不声称覆盖所有中间件实现细节。',
'核对长度32和一致True，不对随机具体值做硬编码断言。测试应检查真实约定，而不是要求每次随机结果都一样。'
],py(String.raw`from uuid import uuid4
from fastapi import Request
app=FastAPI()
@app.middleware('http')
async def identify(request:Request,call_next):
    request.state.request_id=uuid4().hex
    response=await call_next(request)
    response.headers['x-request-id']=request.state.request_id
    return response
@app.get('/lesson')
def lesson(request:Request):
    return {'request_id':request.state.request_id}
with TestClient(app) as client:
    r=client.get('/lesson')
    print(len(r.headers['x-request-id']))
    print(r.headers['x-request-id']==r.json()['request_id'])`),'32\nTrue',
[['中间件','围绕请求组织统一行为。'],['request.state','当前请求的附加上下文。'],['关联编号','诊断用途，不是身份凭据。']],
['请求编号就能当作登录身份吗？','不能','能','只要是uuid就能','诊断关联与认证不同。'],
['响应头整体改为x-study-id。','x-request-id','x-study-id','32\nTrue'],['修复响应头与正文编号不一致。',"response.headers['x-request-id']=request.state.request_id","response.headers['x-request-id']='0'*32"],
['阅读中间件生成同一请求编号，响应头与正文一致。',py(String.raw`from uuid import uuid4
from fastapi import Request
app=FastAPI()
@app.middleware('http')
async def identify(request:Request,call_next):
    request.state.trace=uuid4().hex
    response=await call_next(request)
    response.headers['X-Read-Id']=request.state.trace
    return response
@app.get('/book')
def book(request:Request):
    return {'trace':request.state.trace}
with TestClient(app) as client:
    r=client.get('/book')
    print(r.headers['x-read-id']==r.json()['trace'])`),'True']),
f(30,'CORS与权限的区别','明确允许来源，不把跨域配置当认证。',[
'CORS约束浏览器如何读取跨来源响应，不是服务器身份授权。命令行和其他客户端仍可直接请求，不能因为配置了允许域名就省略登录与所有权。',
'本例只允许https://study.example，对允许来源预检200，对其他来源400。携带凭据的场景更要明确来源，不随意用通配符。',
'预检使用OPTIONS询问目标方法，处理结果与真正GET仍是不同请求。普通接口通了不代表浏览器跨域协议也正确。',
'生产来源应来自真实可信配置，开发localhost与公开域名分开。不要为了让报错消失允许所有来源再宣称已修好权限。',
'核对允许头与拒绝状态，再解释为什么CORS不能保护私人数据库。浏览器规则与服务端安全边界各司其职。'
],py(String.raw`from fastapi.middleware.cors import CORSMiddleware
app=FastAPI()
app.add_middleware(CORSMiddleware,allow_origins=['https://study.example'],allow_methods=['GET'],allow_credentials=True)
@app.get('/lessons')
def lessons():
    return []
with TestClient(app) as client:
    r=client.options('/lessons',headers={'Origin':'https://study.example','Access-Control-Request-Method':'GET'})
    print(r.status_code,r.headers.get('access-control-allow-origin'))
    print(client.options('/lessons',headers={'Origin':'https://other.example','Access-Control-Request-Method':'GET'}).status_code)`),'200 https://study.example\n400',
[['CORS','浏览器跨来源读取规则。'],['预检','OPTIONS询问允许方法等。'],['授权分离','不替代服务端权限。']],
['允许来源列表能代替登录授权吗？','不能','能','只要HTTPS就能','非浏览器客户端不受同样读取限制。'],
['允许来源整体改为reading.example。','https://study.example','https://reading.example','200 https://reading.example\n400'],['修复所有来源都放行。',"allow_origins=['https://study.example']","allow_origins=['*']"],
['阅读API只允许library.example，其他来源预检拒绝。',py(String.raw`from fastapi.middleware.cors import CORSMiddleware
app=FastAPI()
app.add_middleware(CORSMiddleware,allow_origins=['https://library.example'],allow_methods=['GET'])
@app.get('/books')
def books():
    return []
with TestClient(app) as client:
    print(client.options('/books',headers={'Origin':'https://library.example','Access-Control-Request-Method':'GET'}).status_code)
    print(client.options('/books',headers={'Origin':'https://other.example','Access-Control-Request-Method':'GET'}).status_code)`),'200\n400']),
f(31,'配置验证与秘密输出','配置来自外部也要校验，公开字段单独选择。',[
'配置可能来自环境或部署系统，值不因来源正式就自动正确。解析范围和启动失败策略要明确，不能让端口、上限和密钥随意散在代码里。',
'本例用固定教学字典验证Settings，不读取用户真实环境。limit一到二十，demo_secret只是假的演示值，响应只公开limit。',
'SecretStr能帮助某些展示场景脱敏，但最清楚的公开接口仍是不返回秘密字段。不要完整打印settings或process环境来方便调试。',
'生产必填秘密缺失应阻止假装启动，而非猜一个默认真实令牌。课堂固定配置不代表已经连上外部模型或数据库。',
'核对5和秘密字段不存在，再改非法limit观察验证失败。配置与公开响应都需要真实边界。'
],py(String.raw`from pydantic import BaseModel,Field,SecretStr
class Settings(BaseModel):
    limit:int=Field(ge=1,le=20)
    demo_secret:SecretStr
settings=Settings(limit=5,demo_secret='not-a-real-key')
app=FastAPI()
@app.get('/settings')
def public_settings():
    return {'limit':settings.limit}
with TestClient(app) as client:
    data=client.get('/settings').json()
    print(data['limit'])
    print('demo_secret' in data)`),'5\nFalse',
[['配置校验','外部配置也需类型范围。'],['SecretStr','辅助掩码，不等于授权。'],['公开字段','只选择确需返回的信息。']],
['把秘密字段掩码后就应该整配置返回吗？','不应，仍按公开范围选择','应该','字段名带secret就安全','减少公开范围比事后猜脱敏更明确。'],
['上限配置改为8。','Settings(limit=5,','Settings(limit=8,','8\nFalse'],['修复完整返回含秘密字段配置。',"return {'limit':settings.limit}",'return settings.model_dump()'],
['阅读配置只公开page_limit，不返回假token。',py(String.raw`from pydantic import BaseModel,Field,SecretStr
class Settings(BaseModel):
    page_limit:int=Field(ge=1,le=50)
    demo_token:SecretStr
settings=Settings(page_limit=12,demo_token='demo-only')
app=FastAPI()
@app.get('/settings')
def config():
    return {'page_limit':settings.page_limit}
with TestClient(app) as client:
    data=client.get('/settings').json()
    print(data['page_limit'])
    print('demo_token' in data)`),'12\nFalse'])
]],
['Header、表单、上传与身份边界',[
f(32,'Header与Cookie参数','声明来源与允许值，不把偏好当身份。',[
'参数可以来自路径、查询、正文、Header或Cookie，来源要明确。Cookie和普通请求头都能被客户端构造，不因名称像平台字段就可信。',
'本例X-Study-Style只接受plain或story，theme只接受day或night。Literal限定集合，合法组合返回story和night，错误风格422。',
'头名称大小写不敏感，别把字典里的显示写法当业务身份。敏感认证字段还需专门验证，不能用theme=admin来判断平台管理员。',
'客户端Cookie在同一测试会话设置，避免把单个伪造字典叫浏览器登录。真实Cookie属性与传输仍需HTTP或浏览器集成。',
'核对两个来源和非法集合值，再清空Cookie观察默认day。输入协议越明确，界面风格与账户权限越不容易混淆。'
],py(String.raw`from typing import Annotated,Literal
from fastapi import Header,Cookie
app=FastAPI()
@app.get('/preferences')
def preferences(style:Annotated[Literal['plain','story'],Header(alias='X-Study-Style')]='plain',theme:Annotated[Literal['day','night'],Cookie()]='day'):
    return {'style':style,'theme':theme}
with TestClient(app) as client:
    client.cookies.set('theme','night')
    r=client.get('/preferences',headers={'X-Study-Style':'story'})
    print(r.json()['style'],r.json()['theme'])
    print(client.get('/preferences',headers={'X-Study-Style':'other'}).status_code)`),'story night\n422',
[['Header/Cookie','明确输入来源。'],['Literal','允许有限集合。'],['客户端输入','偏好不等于可信权限。']],
['theme=admin能证明管理员身份吗？','不能','能','只要Cookie存在就能','主题参数由客户端提供，任何用户都能改成 admin。它只能表达显示偏好。需要管理员权限时，服务器应根据已验证的身份检查授权，即使参数名换成 role 也是如此。'],
['Cookie改为day。',"set('theme','night')","set('theme','day')",'story day\n422'],['修复允许值漏掉story。',"Literal['plain','story']","Literal['plain','other']"],
['阅读头仅plain/story，Cookie主题day/night，合法story输出。',py(String.raw`from typing import Annotated,Literal
from fastapi import Header,Cookie
app=FastAPI()
@app.get('/reading')
def reading(style:Annotated[Literal['plain','story'],Header(alias='X-Read-Style')]='plain',theme:Annotated[Literal['day','night'],Cookie()]='day'):
    return {'style':style,'theme':theme}
with TestClient(app) as client:
    r=client.get('/reading',headers={'X-Read-Style':'story'})
    print(r.json()['style'],r.json()['theme'])`),'story day']),
f(33,'Form与JSON正文区别','按媒体类型解释输入，不混用来源。',[
'普通表单常用application/x-www-form-urlencoded，JSON是另一种正文协议。FastAPI的Form读取表单，不能把任意JSON都自动当成同一来源。',
'本例分钟表单范围零到一百二十，data提交0成功，json提交同字段不符合当前表单契约而422。需要python-multipart依赖，配套环境已声明。',
'表单值通常经文字解析，合法零仍保留。客户端控件min和max不替代服务端验证，数组或错误类型也应按声明处理。',
'Cookie认证的修改表单还需CSRF与所有权等保护，这个输入示例没有真实登录，不把Form声明叫安全账户写入。',
'分别发data和json观察差别，再试负数。准确反馈协议来源，能减少学生把所有422都误认为服务断线。'
],py(String.raw`from typing import Annotated
from fastapi import Form
app=FastAPI()
@app.post('/minutes')
def minutes(value:Annotated[int,Form(ge=0,le=120)]):
    return {'value':value}
with TestClient(app) as client:
    r=client.post('/minutes',data={'value':'0'})
    print(r.status_code,r.json()['value'])
    print(client.post('/minutes',json={'value':0}).status_code)`),'200 0\n422',
[['Form','声明表单数据来源。'],['data/json','客户端编码方式不同。'],['零值','不与缺失混淆。']],
['表单接口是否一定接受相同字段JSON？','不一定，按声明协议','一定','只有中文不接受','正文编码与数据内容都影响解析。'],
['合法值改为25。',"data={'value':'0'}","data={'value':'25'}",'200 25\n422'],['修复范围错误拒绝零。','Form(ge=0','Form(ge=1'],
['阅读表单页数0到50，data12成功、负值422。',py(String.raw`from typing import Annotated
from fastapi import Form
app=FastAPI()
@app.post('/reading')
def reading(pages:Annotated[int,Form(ge=0,le=50)]):
    return {'pages':pages}
with TestClient(app) as client:
    r=client.post('/reading',data={'pages':'12'})
    print(r.status_code,r.json()['pages'])
    print(client.post('/reading',data={'pages':'-1'}).status_code)`),'200 12\n422']),
f(34,'UploadFile读取与大小边界','只读取允许量并关闭资源，不信任文件名类型。',[
'上传文件是multipart请求，UploadFile提供相应资源接口。客户端文件名和Content-Type都可伪造，不能直接接到服务器路径或作为内容安全证明。',
'本例只读取最多1025字节，超过一千零二十四返回413，finally关闭文件。正常abc返回大小三，不保存真实学生文件。',
'这限制的是处理函数读取量，multipart解析与整个请求上限还需服务器或ASGI层限制。不能把一行read大小说成所有上传资源都已安全。',
'真实保存应服务端生成名称、非执行目录、校验内容与权限，后续解析教材还要时间和复杂度边界。当前先准确验证读取与拒绝。',
'测试三字节和两千字节，核对200与413。文件关闭和失败响应都真实发生，避免一直占用临时资源。'
],py(String.raw`from fastapi import UploadFile,HTTPException
app=FastAPI()
@app.post('/upload')
async def upload(file:UploadFile):
    try:
        data=await file.read(1025)
        if len(data)>1024:
            raise HTTPException(413,'文件过大')
        return {'size':len(data)}
    finally:
        await file.close()
with TestClient(app) as client:
    r=client.post('/upload',files={'file':('demo.txt',b'abc','text/plain')})
    print(r.status_code,r.json()['size'])
    print(client.post('/upload',files={'file':('large.txt',b'a'*2000,'text/plain')}).status_code)`),'200 3\n413',
[['UploadFile','上传资源接口。'],['有界读取','不把任意文件全部装内存。'],['整体限制','解析与传输另有资源边界。']],
['客户端自报text/plain就能信任文件内容吗？','不能','能','文件名短就能','输入元数据也可伪造。'],
['小文件改为五字节hello。',"b'abc'","b'hello'",'200 5\n413'],['修复大小上限错误放宽。','len(data)>1024','len(data)>10000'],
['阅读上传最多512字节，12字节成功、600字节413，并关闭。',py(String.raw`from fastapi import UploadFile,HTTPException
app=FastAPI()
@app.post('/reading')
async def reading(file:UploadFile):
    try:
        data=await file.read(513)
        if len(data)>512:
            raise HTTPException(413,'资料过大')
        return {'size':len(data)}
    finally:
        await file.close()
with TestClient(app) as client:
    print(client.post('/reading',files={'file':('read.txt',b'a'*12)}).json()['size'])
    print(client.post('/reading',files={'file':('big.txt',b'a'*600)}).status_code)`),'12\n413']),
f(35,'Bearer依赖与401','验证凭据入口，明确固定假令牌只是教学。',[
'认证依赖从Authorization读取凭据，缺失或错误时返回401与WWW-Authenticate。仅在URL上自报用户名，不能作为可信身份。',
'本例只接受固定假令牌demo-reader，映射到alice，便于测试请求协议。它不生成登录令牌、不验证JWT签名与过期，不是完整生产认证。',
'HTTPBearer使用auto_error=False，由自己的依赖明确处理缺失和错误，避免把框架默认状态细节当作业务约定。真实秘密不写在教材里。',
'HTTPS保护传输但不替你验证身份，CORS和响应模型也不是认证。成功后仍要逐条资源授权，下一节验证他人记录拒绝。',
'先无头得到401，再带假令牌得到alice。观察协议与依赖路径，不把一次200夸大成完整账号系统已完成。'
],py(String.raw`from typing import Annotated
from fastapi import Depends,HTTPException
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
bearer=HTTPBearer(auto_error=False)
def current_user(credentials:Annotated[HTTPAuthorizationCredentials|None,Depends(bearer)]):
    if credentials is None or credentials.credentials!='demo-reader':
        raise HTTPException(401,'需要有效凭据',headers={'WWW-Authenticate':'Bearer'})
    return {'id':'alice'}
app=FastAPI()
@app.get('/me')
def me(user:Annotated[dict,Depends(current_user)]):
    return user
with TestClient(app) as client:
    r=client.get('/me')
    print(r.status_code,r.headers['www-authenticate'])
    print(client.get('/me',headers={'Authorization':'Bearer demo-reader'}).json()['id'])`),'401 Bearer\nalice',
[['HTTPBearer','按协议读取凭据。'],['401','认证凭据无效或缺失。'],['假令牌','仅课堂协议测试，非真实登录。']],
['练习接口只核对请求里的固定测试令牌。这样能证明系统已经能签发、过期和撤销真实用户的令牌吗？','不等于','等于','只要叫Bearer就等于','签发、过期、撤销等未由此实现。'],
['教学身份整体改为reader。',"'id':'alice'","'id':'reader'",'401 Bearer\nreader'],['修复错误放行缺失凭据。',"if credentials is None or credentials.credentials!='demo-reader':","if credentials is not None and credentials.credentials!='demo-reader':"],
['阅读接口缺令牌401，固定假令牌demo-book返回reader，不宣称真实认证。',py(String.raw`from typing import Annotated
from fastapi import Depends,HTTPException
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
bearer=HTTPBearer(auto_error=False)
def user(c:Annotated[HTTPAuthorizationCredentials|None,Depends(bearer)]):
    if c is None or c.credentials!='demo-book':
        raise HTTPException(401,'凭据无效',headers={'WWW-Authenticate':'Bearer'})
    return {'id':'reader'}
app=FastAPI()
@app.get('/me')
def me(value:Annotated[dict,Depends(user)]):
    return value
with TestClient(app) as client:
    print(client.get('/me').status_code)
    print(client.get('/me',headers={'Authorization':'Bearer demo-book'}).json()['id'])`),'401\nreader']),
f(36,'资源所有权与403','认证之后仍检查目标属于谁。',[
'登录成功不意味着可以读取所有同学的记录。服务端先取得可信身份，再检查目标记录owner，id可猜或URL可见都不构成授权。',
'本例用两个固定假令牌模拟已验证alice和bob，同一份记录属于alice。本人200，bob403；真正认证机制仍不在这段教学映射范围内。',
'真实数据库可以在查询中加入owner条件，减少拿到全部私人数据再过滤的风险。客户端不允许任意传owner覆盖服务端身份。',
'CSRF、参数化SQL和CORS各有作用，都不自动完成资源授权。权限测试必须含越权反例，而不是只测试本人一路成功。',
'核对两种身份，再把记录所有者改为bob观察反转。数据隔离以实际访问结果为证据，不凭变量名user推断。'
],py(String.raw`from typing import Annotated
from fastapi import Depends,HTTPException
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
bearer=HTTPBearer(auto_error=False)
def user(c:Annotated[HTTPAuthorizationCredentials|None,Depends(bearer)]):
    ids={'demo-a':'alice','demo-b':'bob'}
    if c is None or c.credentials not in ids:
        raise HTTPException(401,'凭据无效')
    return ids[c.credentials]
app=FastAPI()
@app.get('/record')
def record(identity:Annotated[str,Depends(user)]):
    owner='alice'
    if identity!=owner:
        raise HTTPException(403,'无权读取')
    return {'title':'私人记录'}
with TestClient(app) as client:
    print(client.get('/record',headers={'Authorization':'Bearer demo-a'}).status_code)
    print(client.get('/record',headers={'Authorization':'Bearer demo-b'}).status_code)`),'200\n403',
[['所有权','逐条限定资源访问范围。'],['403','已有身份仍无权限。'],['可信来源','不信任客户端自报owner。']],
['有有效令牌就有权读所有记录吗？','没有','有','只要GET就有','认证与授权分工不同。'],
['记录改属于bob。',"owner='alice'","owner='bob'",'403\n200'],['修复省略所有权检查。','if identity!=owner:','if False:'],
['阅读记录仅reader-a可访问，reader-b被403拒绝，使用明确教学头映射。',py(String.raw`from typing import Annotated
from fastapi import Header,HTTPException
app=FastAPI()
@app.get('/note')
def note(identity:Annotated[str,Header(alias='X-Demo-Identity')]):
    if identity!='reader-a':
        raise HTTPException(403,'无权读取')
    return {'title':'阅读笔记'}
with TestClient(app) as client:
    print(client.get('/note',headers={'X-Demo-Identity':'reader-a'}).status_code)
    print(client.get('/note',headers={'X-Demo-Identity':'reader-b'}).status_code)`),'200\n403']),
]],
['SQLite、事务与查询范围',[
f(37,'请求作用域SQLite与隔离','每次连接独立，别把内存库当持久记录。',[
'数据库连接属于哪个范围会改变数据寿命。本例每次请求创建自己的内存SQLite，插入一条后查询，下一次仍重新开始，不会累计成两条。',
'yield依赖finally关闭连接，保证失败也收尾。当前连接不跨请求共享，check_same_thread=False只处理框架测试线程边界，不代表并发写入自动安全。',
'两个请求各得到一，说明只验证独立实验库。想跨请求保存要使用文件或实际数据库，并明确定义用户范围、事务与连接管理。',
'不要为让数字增加就把同一个连接随意放进全局，SQLite连接与应用并发需要合适方案。后面项目会按应用生命周期配置文件路径与逐请求连接。',
'核对1、1并观察资源释放。储存寿命讲清楚，才能判断学生看到“已保存”是否符合实际。'
],py(String.raw`import sqlite3
from fastapi import Depends
app=FastAPI()
def database():
    db=sqlite3.connect(':memory:',check_same_thread=False)
    try:
        db.execute('CREATE TABLE tasks(id INTEGER)')
        db.execute('INSERT INTO tasks VALUES(1)')
        yield db
    finally:
        db.close()
@app.get('/count')
def count(db=Depends(database)):
    return {'count':db.execute('SELECT COUNT(*) FROM tasks').fetchone()[0]}
with TestClient(app) as client:
    print(client.get('/count').json()['count'])
    print(client.get('/count').json()['count'])`),'1\n1',
[['请求连接','生命周期与请求对应。'],['内存隔离','每个连接数据独立。'],['持久化','需要另外配置存储。']],
['两个内存请求各一条说明账号永久保存了吗？','没有','说明永久保存','只要SQLite就说明','连接实验与持久记录不同。'],
['每次插入两条。','INSERT INTO tasks VALUES(1)','INSERT INTO tasks VALUES(1),(2)','2\n2'],['修复查询表名错误。','FROM tasks','FROM task'],
['阅读请求独立内存库每次一本，连续两次仍各1。',py(String.raw`import sqlite3
from fastapi import Depends
app=FastAPI()
def database():
    db=sqlite3.connect(':memory:',check_same_thread=False)
    try:
        db.execute('CREATE TABLE books(title TEXT)')
        db.execute("INSERT INTO books VALUES('星图')")
        yield db
    finally:
        db.close()
@app.get('/books')
def books(db=Depends(database)):
    return {'count':db.execute('SELECT COUNT(*) FROM books').fetchone()[0]}
with TestClient(app) as client:
    print(client.get('/books').json()['count'])
    print(client.get('/books').json()['count'])`),'1\n1']),
f(38,'参数化SQL与文字输入','让引号仍是数据，不能改变查询结构。',[
'课程名或书名可能包含引号，手工拼SQL会让输入被解释成结构。sqlite3使用问号占位符和参数元组，语法与值明确分开。',
'本例保存带SQL片段外观的书名，再按完整名称查询。返回仍是原文字，表中另一本不受影响，不需要删掉引号破坏书名。',
'参数化不替代表名、排序方向和授权，动态标识要允许列表，私人记录查询还要加入可信owner范围。每层保护针对不同问题。',
'测试连接由当前脚本拥有，finally关闭；课堂使用内存库，不接真实学生数据库。实际写入与查回发生，不只检查代码含问号。',
'核对原样标题与总数二，再改查询参数观察没有误取其他项。一个引号反例比纯字母例子更能验证结构边界。'
],py(String.raw`import sqlite3
from fastapi import Query
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
attack="星图' OR 1=1 --"
db.execute('CREATE TABLE books(title TEXT)')
db.executemany('INSERT INTO books VALUES(?)',[(attack,),('远行',)])
@app.get('/books')
def books(title:str=Query()):
    rows=db.execute('SELECT title FROM books WHERE title=?',(title,)).fetchall()
    return {'titles':[row[0] for row in rows]}
try:
    with TestClient(app) as client:
        result=client.get('/books',params={'title':attack}).json()
        print(result['titles'][0])
        print(db.execute('SELECT COUNT(*) FROM books').fetchone()[0])
finally:
    db.close()`),"星图' OR 1=1 --\n2",
[['占位符','查询结构与值分开。'],['参数元组','单项也要正确元组形状。'],['真实反例','含引号文字仍完整保存。']],
['参数化能直接替代任意排序列名吗？','不能，标识需允许列表','可以替代所有SQL结构','只要是问号就可以','值与标识不同。'],
['另一普通书名改为阅读。',"('远行',)","('阅读',)","星图' OR 1=1 --\n2"],['修复条件反向误取其他书。','WHERE title=?','WHERE title<>?'],
['参数化存取星图与远行，只查询星图，关闭连接。',py(String.raw`import sqlite3
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE books(title TEXT)')
db.executemany('INSERT INTO books VALUES(?)',[('星图',),('远行',)])
@app.get('/books')
def books(title:str):
    return {'titles':[x[0] for x in db.execute('SELECT title FROM books WHERE title=?',(title,))]}
try:
    with TestClient(app) as client:
        print(client.get('/books',params={'title':'星图'}).json()['titles'][0])
finally:
    db.close()`),'星图']),
f(39,'事务失败与回滚结果','实际查询确认没有留下半组写入。',[
'多条相关修改应在数据库支持的事务范围内共同成功或撤销。异常被捕获不等于写入已撤销，必须观察数据库最终状态。',
'本例SQLite连接上下文在写入后遇RuntimeError，按约定回滚。接口返回记录数量零，测试再结束时关闭脚本拥有的连接。',
'with db主要管理提交与回滚，不应误认为必然关闭连接。资源关闭与事务结果是两层，二者都要有明确负责者。',
'事务不覆盖外部HTTP、邮件或文件，生产还要考虑并发与重试。当前单请求实验只验证数据库内部失败一致性。',
'核对零条，再把回滚错误改成显式提交反例，检查应失败。不要仅凭begin或with关键字存在就认为一致性已经验证。'
],py(String.raw`import sqlite3
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE tasks(title TEXT)')
@app.post('/tasks')
def create():
    try:
        with db:
            db.execute('INSERT INTO tasks VALUES(?)',('PHP',))
            raise RuntimeError('教学中断')
    except RuntimeError:
        pass
    return {'count':db.execute('SELECT COUNT(*) FROM tasks').fetchone()[0]}
try:
    with TestClient(app) as client:
        print(client.post('/tasks').json()['count'])
finally:
    db.close()`),'0',
[['事务上下文','成功提交、异常回滚。'],['连接关闭','与事务收尾不同。'],['读回证据','查询最终数据库状态。']],
['with sqlite连接就必然关闭它吗？','不应这样假定，需明确close','一定关闭','只要没输出就关闭','事务与资源生命周期不同。'],
['教学课程改为SQL。',"('PHP',)","('SQL',)",'0'],['修复异常前错误提交。',"raise RuntimeError('教学中断')","db.commit()\n            raise RuntimeError('教学中断')"],
['阅读事务插入后故意异常，接口返回零条并关闭连接。',py(String.raw`import sqlite3
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE books(title TEXT)')
@app.post('/books')
def create():
    try:
        with db:
            db.execute('INSERT INTO books VALUES(?)',('星图',))
            raise RuntimeError('中断')
    except RuntimeError:
        pass
    return {'count':db.execute('SELECT COUNT(*) FROM books').fetchone()[0]}
try:
    with TestClient(app) as client:
        print(client.post('/books').json()['count'])
finally:
    db.close()`),'0']),
f(40,'约束冲突与409','输入合法也可能违反当前数据库事实。',[
'两次提交相同唯一课程名，字段类型都可能合法，但当前数据库不允许重复。输入422与存储冲突409是不同层，提示应准确对应。',
'本例title UNIQUE，第一次创建201，第二次捕获IntegrityError返回409，最终仍只有一条。数据库真实执行，测试不仅看建表文字。',
'不是所有IntegrityError都等于重复名称，生产应按驱动信息区分已知约束。不要catch所有数据库错误都伪装用户重复提交。',
'连接由脚本finally关闭，接口例子不接真实账号库。唯一性是否需要取决于业务，不要为方便测试禁止本来允许的同名记录。',
'核对201、409与条数一，再移除UNIQUE观察失败。数据不变量在存储层也有证据，系统才更可靠。'
],py(String.raw`import sqlite3
from fastapi import HTTPException
from pydantic import BaseModel
class Lesson(BaseModel):
    title:str
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE lessons(title TEXT UNIQUE)')
@app.post('/lessons',status_code=201)
def create(data:Lesson):
    try:
        with db:
            db.execute('INSERT INTO lessons VALUES(?)',(data.title,))
    except sqlite3.IntegrityError:
        raise HTTPException(409,'名称冲突')
    return data
try:
    with TestClient(app) as client:
        print(client.post('/lessons',json={'title':'PHP'}).status_code)
        print(client.post('/lessons',json={'title':'PHP'}).status_code)
        print(db.execute('SELECT COUNT(*) FROM lessons').fetchone()[0])
finally:
    db.close()`),'201\n409\n1',
[['唯一约束','守住真实数据不变量。'],['409','当前状态冲突。'],['IntegrityError','需按实际约束理解。']],
['输入类型合法就一定可以写入吗？','不一定，还可能冲突','一定','只要POST就一定','当前数据库事实也参与规则。'],
['两次标题整体改为SQL。',"'title':'PHP'","'title':'SQL'",'201\n409\n1'],['修复漏掉唯一约束。','title TEXT UNIQUE','title TEXT'],
['书名唯一表第一次201、第二次409并保留一条。',py(String.raw`import sqlite3
from fastapi import HTTPException
from pydantic import BaseModel
class Book(BaseModel):
    title:str
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE books(title TEXT UNIQUE)')
@app.post('/books',status_code=201)
def create(book:Book):
    try:
        with db:
            db.execute('INSERT INTO books VALUES(?)',(book.title,))
    except sqlite3.IntegrityError:
        raise HTTPException(409,'书名冲突')
    return book
try:
    with TestClient(app) as client:
        print(client.post('/books',json={'title':'星图'}).status_code)
        print(client.post('/books',json={'title':'星图'}).status_code)
finally:
    db.close()`),'201\n409']),
f(41,'稳定分页与参数绑定','查询顺序、范围和权限一起明确。',[
'分页需要固定排序，LIMIT与OFFSET还要有非负与上限约束。不能把客户端给的任意文字直接拼进SQL，类型验证后仍用参数绑定传值。',
'本例三门课按id排序，偏移一、取一得到SQL，负偏移422。零偏移合法，表示从起点开始，不该被真假判断覆盖。',
'动态排序列不能用值占位符替代，若确需用户选择列就用允许列表。私人记录查询还应带可信owner条件，不因分页而扩大范围。',
'偏移分页对大且变化频繁的列表有性能和稳定性限制，后续可按真实需求研究游标。当前三条实验不预建过度复杂索引服务。',
'核对第二项，再试偏移零和超出范围。空页是正常空结果，不应当作服务失败。'
],py(String.raw`import sqlite3
from fastapi import Query
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE lessons(id INTEGER,title TEXT)')
db.executemany('INSERT INTO lessons VALUES(?,?)',[(1,'PHP'),(2,'SQL'),(3,'Vue')])
@app.get('/lessons')
def lessons(limit:int=Query(1,ge=1,le=20),offset:int=Query(0,ge=0)):
    return {'titles':[x[0] for x in db.execute('SELECT title FROM lessons ORDER BY id LIMIT ? OFFSET ?',(limit,offset))]}
try:
    with TestClient(app) as client:
        print(client.get('/lessons?limit=1&offset=1').json()['titles'][0])
        print(client.get('/lessons?offset=-1').status_code)
finally:
    db.close()`),'SQL\n422',
[['稳定排序','分页不能依赖偶然顺序。'],['范围验证','限制数量与偏移。'],['参数绑定','值不混入SQL结构。']],
['OFFSET为0能视为缺失随意改掉吗？','不能，0是合法起点','可以，所有假值缺失','只要数据库小就可以','存在性与合法零不同。'],
['正常偏移改为0。','limit=1&offset=1','limit=1&offset=0','PHP\n422'],['修复忽略偏移绑定。','(limit,offset)','(limit,0)'],
['阅读表按id分页取第二本远行，并拒绝负偏移。',py(String.raw`import sqlite3
from fastapi import Query
app=FastAPI()
db=sqlite3.connect(':memory:',check_same_thread=False)
db.execute('CREATE TABLE books(id INTEGER,title TEXT)')
db.executemany('INSERT INTO books VALUES(?,?)',[(1,'星图'),(2,'远行')])
@app.get('/books')
def books(offset:int=Query(0,ge=0)):
    return [x[0] for x in db.execute('SELECT title FROM books ORDER BY id LIMIT 1 OFFSET ?',(offset,))]
try:
    with TestClient(app) as client:
        print(client.get('/books?offset=1').json()[0])
        print(client.get('/books?offset=-1').status_code)
finally:
    db.close()`),'远行\n422'])
]],
['异步工作、外部调用与流',[
f(42,'async def与同步工作边界','可等待操作用await，阻塞计算不因async自动变快。',[
'async def适合使用可等待的I/O，await把控制权交还事件循环。把阻塞文件或长CPU计算直接塞进async函数，仍可能阻塞同一循环的其他请求。',
'本例await asyncio.sleep(0)只演示让出执行，再返回ready，不模拟真实学习耗时。普通同步处理函数有框架线程池执行等机制，也不是所有函数必须改async。',
'选择取决于使用库的接口，异步库await，同步库按合适执行边界处理。不要用time.sleep代替await等待，再把服务卡顿归因于模型不好。',
'并发不等于CPU并行，密集任务需明确进程或任务系统。当前短例子先验证语法与返回，后续才用真实场景测性能。',
'核对200与ready，解释await在等待谁。一次请求成功不能证明高并发速度提升，应保留证据范围。'
],py(String.raw`import asyncio
app=FastAPI()
@app.get('/ready')
async def ready():
    await asyncio.sleep(0)
    return {'status':'ready'}
with TestClient(app) as client:
    r=client.get('/ready')
    print(r.status_code,r.json()['status'])`),'200 ready',
[['async def','定义可等待异步函数。'],['await','等待支持的异步结果。'],['阻塞边界','异步关键字不自动并行CPU。']],
['给CPU密集代码加async就自动多核加速吗？','不会','一定会','只要没有for循环就会','并发与并行不同。'],
['状态改为learning。',"'status':'ready'","'status':'learning'",'200 learning'],['修复返回字段名写错。',"'status':'ready'","'state':'ready'"],
['阅读异步接口await让出一次后返回reading。',py(String.raw`import asyncio
app=FastAPI()
@app.get('/reading')
async def reading():
    await asyncio.sleep(0)
    return {'status':'reading'}
with TestClient(app) as client:
    print(client.get('/reading').json()['status'])`),'reading']),
f(43,'AsyncClient与上游应用','异步调用处理状态和数据结构，明确传输范围。',[
'后端有时需要调用上游资料服务，异步HTTP客户端让请求等待不阻塞整个事件循环。调用仍需检查状态、解析和结构，不能直接相信任意JSON字段。',
'本例httpx ASGITransport直接调用另一个教学应用，不走外部网络。上游函数确实执行，但它不是实际TCP或公网服务可用性证明。',
'AsyncClient用async with管理连接资源，结果成功后验证title是字符串。上游返回错误或格式不符应映射清楚失败，而不编造正常课程。',
'ASGITransport本身不等于自动覆盖上游所有启动关闭场景，当前上游没有额外lifespan资源。真实网络环境还要超时、证书与取消。',
'核对课程标题，再修改上游字段测试格式路径。依赖替身、进程内调用和真实网络分别说明，避免测试看起来很多却证据混乱。'
],py(String.raw`import httpx
from fastapi import HTTPException
upstream=FastAPI()
@upstream.get('/lesson')
async def source():
    return {'title':'PHP'}
app=FastAPI()
@app.get('/summary')
async def summary():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=upstream),base_url='http://upstream') as client:
        r=await client.get('/lesson')
        if not r.is_success:
            raise HTTPException(502,'资料服务失败')
        data=r.json()
        if not isinstance(data.get('title'),str):
            raise HTTPException(502,'资料格式不符')
        return {'title':data['title']}
with TestClient(app) as client:
    print(client.get('/summary').json()['title'])`),'PHP',
[['AsyncClient','异步请求与资源上下文。'],['ASGITransport','进程内调用应用。'],['上游边界','状态与结构都检查。']],
['ASGITransport通过能证明公网网络通畅吗？','不能','能','只要base_url以http开头就能','传输范围需要实际区分。'],
['上游标题改为SQL。',"'title':'PHP'","'title':'SQL'",'SQL'],['修复读取了不存在的上游字段。',"return {'title':data['title']}","return {'title':data['name']}"],
['异步进程内阅读上游返回星图，检查响应后转出title。',py(String.raw`import httpx
from fastapi import HTTPException
source=FastAPI()
@source.get('/book')
async def book():
    return {'title':'星图'}
app=FastAPI()
@app.get('/reading')
async def reading():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=source),base_url='http://books') as c:
        r=await c.get('/book')
        if not r.is_success or not isinstance(r.json().get('title'),str):
            raise HTTPException(502,'阅读资料无效')
        return {'title':r.json()['title']}
with TestClient(app) as c:
    print(c.get('/reading').json()['title'])`),'星图']),
f(44,'超时分支的可重复测试','用受控传输触发超时，别伪称测过真实网络速度。',[
'超时需要明确对外反馈，不能让用户一直等。为了稳定验证失败分支，本例用MockTransport主动抛ReadTimeout，不依靠某个公网网址偶然慢下来。',
'正常模式返回课程，超时模式被转换为504。这个测试证明映射规则，不测实际网络计时，也不证明所有ASGITransport都会执行真实超时机制。',
'真实客户端仍应设置合适Timeout并处理连接与读取等阶段。重试还要考虑GET与POST幂等，不能一超时就重复创建课程。',
'错误说明不应包含真实上游密钥或完整请求，保持可理解又有限。不能catch所有错误无条件返回空教材让学生以为资料不存在。',
'核对200与504，再改映射反例确认测试能发现。受控测试与真实HTTP互相补充，各自说明范围。'
],py(String.raw`import httpx
from fastapi import HTTPException
app=FastAPI()
@app.get('/source')
async def source(mode:str='timeout'):
    def handle(request):
        if mode=='timeout':
            raise httpx.ReadTimeout('教学模拟',request=request)
        return httpx.Response(200,json={'title':'PHP'})
    try:
        async with httpx.AsyncClient(transport=httpx.MockTransport(handle),base_url='https://demo.example',timeout=1) as c:
            r=await c.get('/lesson')
            return r.json()
    except httpx.TimeoutException:
        raise HTTPException(504,'资料读取超时')
with TestClient(app) as c:
    print(c.get('/source?mode=ok').status_code)
    print(c.get('/source').status_code)`),'200\n504',
[['超时映射','对外状态要准确。'],['MockTransport','可重复触发分支。'],['证据上限','不代表真实网络速度已测。']],
['模拟抛超时能证明真实公网延迟是多少吗？','不能','能','只要异常类型相同就能','规则与计时测量不同。'],
['超时文字改为资料暂未返回。','资料读取超时','资料暂未返回','200\n504'],['修复超时误报成功。','HTTPException(504','HTTPException(200'],
['阅读受控传输抛ReadTimeout，对外504且不访问网络。',py(String.raw`import httpx
from fastapi import HTTPException
app=FastAPI()
@app.get('/reading')
async def reading():
    def fail(request):
        raise httpx.ReadTimeout('模拟',request=request)
    try:
        async with httpx.AsyncClient(transport=httpx.MockTransport(fail),base_url='https://books.example',timeout=1) as c:
            await c.get('/book')
    except httpx.TimeoutException:
        raise HTTPException(504,'阅读超时')
with TestClient(app) as c:
    print(c.get('/reading').status_code)`),'504']),
f(45,'BackgroundTasks与可靠队列区别','短小同进程收尾，不冒充持久任务系统。',[
'BackgroundTasks适合响应后安排同进程小工作，减少把每项收尾都挤在处理函数里。它不是跨机器可靠队列，进程退出可能丢任务。',
'本例任务把课程名写入诊断列表，不发送邮件也不修改真实资料。TestClient等待应用处理完成后返回，因此读取列表能验证任务确实执行。',
'这不测公网首字节延迟，也不意味着任意长视频生成都应放这里。重型计算、重试与持久进度通常需要独立任务服务。',
'add_task要传函数及参数，不是把函数立即调用后把返回值塞进去。失败应有受控记录，不能背景出错还永久显示全部学习完成。',
'核对accepted和任务结果，故意漏调用观察失败。辅助机制的范围清楚，后续生成系统才不会把工作丢在内存里。'
],py(String.raw`from fastapi import BackgroundTasks
app=FastAPI()
processed=[]
def record(title:str):
    processed.append(title)
@app.post('/tasks')
def create(background:BackgroundTasks):
    background.add_task(record,'PHP')
    return {'accepted':True}
with TestClient(app) as client:
    print(client.post('/tasks').json()['accepted'])
    print(processed[0])`),'True\nPHP',
[['BackgroundTasks','同进程响应后小任务。'],['持久队列','重试与进程退出是另一层能力。'],['add_task','传入函数与参数。']],
['BackgroundTasks自动提供持久可靠重试队列吗？','不会','会','只要函数异步就会','任务执行位置不等于持久性。'],
['记录课程改为SQL。',"add_task(record,'PHP')","add_task(record,'SQL')",'True\nSQL'],['修复没有真正登记任务。',"background.add_task(record,'PHP')",'background.add_task'],
['阅读完成响应后记录星图，核对任务实际执行。',py(String.raw`from fastapi import BackgroundTasks
app=FastAPI()
log=[]
def record(book:str):
    log.append(book)
@app.post('/reading')
def reading(background:BackgroundTasks):
    background.add_task(record,'星图')
    return {'accepted':True}
with TestClient(app) as client:
    print(client.post('/reading').json()['accepted'])
    print(log[0])`),'True\n星图']),
f(46,'StreamingResponse与生成器收尾','分块产生文字，测试完成与清理边界。',[
'长解释可以分块生成，StreamingResponse接收迭代内容并发送。流式不保证每段立即穿过所有代理，真实体验仍需网络与前端读取配合。',
'本例生成学一点与练一下两行，finally记录清理。TestClient读取完成后核对两行和closed True，验证内容与生成器结束。',
'测试客户端可能缓冲内容，所以本例不证明首字节时间或逐字到达效果。想测真实流动，另用实际Uvicorn和流式客户端记录。',
'生成器中不要无界持有数据库连接或把所有内容先拼完才yield。请求取消与资源释放在生产还需专门测试。',
'核对两行顺序，再改其中一段复测。流式的教学价值在于真实反馈与可取消，不能仅把接口名字叫stream就算完成体验。'
],py(String.raw`from fastapi.responses import StreamingResponse
app=FastAPI()
closed=[]
def chunks():
    try:
        yield '学一点\n'
        yield '练一下\n'
    finally:
        closed.append(True)
@app.get('/stream')
def stream():
    return StreamingResponse(chunks(),media_type='text/plain')
with TestClient(app) as client:
    r=client.get('/stream')
    print('|'.join(r.text.splitlines()))
print(closed==[True])`),'学一点|练一下\nTrue',
[['StreamingResponse','分块输出迭代内容。'],['生成器收尾','finally释放当前资源。'],['缓冲差异','进程内测试不测真实网络节奏。']],
['TestClient拿到全文能证明公网逐字到达速度吗？','不能','能','只要用yield就能','缓冲与实际传输不同。'],
['第二段改为自己改。','练一下','自己改','学一点|自己改\nTrue'],['修复分块顺序反了。',"yield '学一点\\n'\n        yield '练一下\\n'","yield '练一下\\n'\n        yield '学一点\\n'"],
['阅读流两行读例子、说理解，完成后清理标记True。',py(String.raw`from fastapi.responses import StreamingResponse
app=FastAPI()
closed=[]
def chunks():
    try:
        yield '读例子\n'
        yield '说理解\n'
    finally:
        closed.append(True)
@app.get('/reading')
def reading():
    return StreamingResponse(chunks(),media_type='text/plain')
with TestClient(app) as c:
    print('|'.join(c.get('/reading').text.splitlines()))
print(closed==[True])`),'读例子|说理解\nTrue'])
]],
['隐私、幂等与流量边界',[
f(47,'校验错误的隐私输出','保留字段位置，不回显敏感输入。',[
'输入校验错误有助于定位问题，但错误详情可能包含原始输入。密码、令牌或私人答案不应因为验证失败就完整回显或进入公开日志。',
'本例为RequestValidationError统一响应，只保留位置与错误类型。演示secret过短得到422，但响应文字不含实际输入demoX7。',
'不能为了隐私删掉所有可修正信息，字段位置和稳定代码仍帮助用户改正。内部诊断也应遵守最小记录范围，而不是另存一份完整秘密。',
'这个处理器只控制相应响应格式，不代替HTTPS、认证、授权和数据库安全。真实密码不用于课堂测试，固定短文字只是反例。',
'核对422、没有demoX7和一项错误。输出边界要实际检查，不能仅凭字段类型SecretStr推断所有错误路径都安全。'
],py(String.raw`from fastapi import Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel,Field
class Input(BaseModel):
    demo_secret:str=Field(min_length=8)
app=FastAPI()
@app.exception_handler(RequestValidationError)
async def invalid(request:Request,error:RequestValidationError):
    details=[{'loc':list(x['loc']),'type':x['type']} for x in error.errors()]
    return JSONResponse(status_code=422,content={'errors':details})
@app.post('/demo')
def demo(data:Input):
    return {'ok':True}
with TestClient(app) as c:
    r=c.post('/demo',json={'demo_secret':'demoX7'})
    print(r.status_code)
    print('demoX7' in r.text)
    print(len(r.json()['errors']))`),'422\nFalse\n1',
[['RequestValidationError','声明校验失败入口。'],['最小错误信息','保留位置类型，不回显秘密。'],['隐私边界','日志也需同样约束。']],
['字段验证失败就可以回显完整秘密吗？','不应','可以，方便调试','只有JSON可以','可修正信息不等于全部输入。'],
['演示输入改为tiny。',"'demoX7'","'tiny'",'422\nFalse\n1'],['修复把原始输入塞回错误详情。',"'type':x['type']","'type':x['type'],'input':x.get('input')"],
['阅读测试字段过短时只返回错误位置，不回显输入。',py(String.raw`from fastapi import Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel,Field
class Reading(BaseModel):
    demo_code:str=Field(min_length=8)
app=FastAPI()
@app.exception_handler(RequestValidationError)
async def invalid(request:Request,error:RequestValidationError):
    return JSONResponse(status_code=422,content={'fields':[list(x['loc']) for x in error.errors()]})
@app.post('/reading')
def reading(data:Reading):
    return {'ok':True}
with TestClient(app) as c:
    r=c.post('/reading',json={'demo_code':'tiny'})
    print(r.status_code)
    print('tiny' in r.text)`),'422\nFalse']),
f(48,'依赖覆盖与真实拒绝分支','测试替身清理后回到原来权限行为。',[
'测试常用覆盖依赖跳过外部身份服务，但若覆盖一直残留，后续检查可能错误地让所有请求通过。覆盖必须有明确拥有者与清理边界。',
'本例原依赖始终401，测试替身返回alice，第一次成功后finally清理，第二次应401。它只验证覆盖隔离，不证明真实登录流程成功。',
'测试权限功能时既要有成功替身路径，也要检查未覆盖时的拒绝。只在一个永远返回管理员的替身里运行所有用例，无法发现认证失效。',
'多个测试并发共享应用还可能互相影响，真实测试工程可每个用例创建独立app。当前顺序短例子先明确清理规则。',
'核对alice和401，故意删掉clear后第二次会200。能抓住这类假通过，测试才真正支持核心学习质量。'
],py(String.raw`from fastapi import Depends,HTTPException
app=FastAPI()
def user():
    raise HTTPException(401,'未认证')
@app.get('/me')
def me(identity:dict=Depends(user)):
    return identity
with TestClient(app) as c:
    app.dependency_overrides[user]=lambda:{'id':'alice'}
    try:
        print(c.get('/me').json()['id'])
    finally:
        app.dependency_overrides.clear()
    print(c.get('/me').status_code)`),'alice\n401',
[['测试覆盖','限定替身生效范围。'],['清理','避免后续用例假通过。'],['拒绝路径','不能只测成功。']],
['全部用例一直覆盖成管理员能证明真实权限正确吗？','不能','能','只要测试全绿就能','替身可能遮住目标缺陷。'],
['教学身份改为reader。',"'id':'alice'","'id':'reader'",'reader\n401'],['修复覆盖未清理。','app.dependency_overrides.clear()','pass'],
['阅读身份覆盖一次reader，清理后恢复401。',py(String.raw`from fastapi import Depends,HTTPException
app=FastAPI()
def identity():
    raise HTTPException(401,'未认证')
@app.get('/reading')
def reading(user:dict=Depends(identity)):
    return user
with TestClient(app) as c:
    app.dependency_overrides[identity]=lambda:{'id':'reader'}
    try:
        print(c.get('/reading').json()['id'])
    finally:
        app.dependency_overrides.clear()
    print(c.get('/reading').status_code)`),'reader\n401']),
f(49,'密码KDF与固定时间比较','专门密码派生与随机盐，不用快速摘要冒充。',[
'普通SHA-256适合内容摘要，不应直接当密码存储。scrypt是专门密码派生方式，需要随机盐和合适成本；生产认证应使用成熟方案并维护参数。',
'本例用标准库hashlib.scrypt、随机16字节盐和固定成本，仅处理假密码。每次结果可不同，验证行为应正确，不打印盐与派生值。',
'比较使用hmac.compare_digest，避免把普通字符串等号当全部秘密比较策略。存储格式还需记录算法、参数与盐，升级时有明确迁移方式。',
'这段只演示密码验证核心，不签发令牌、不做限流或账户恢复，不是完整登录系统。真实凭据不应写进教材和测试代码。',
'核对正确True和错误False，再改演示密码复测。安全工具按用途选择，比把任何不可读长串叫加密更准确。'
],py(String.raw`import os,hashlib,hmac
salt=os.urandom(16)
def derive(text:str)->bytes:
    return hashlib.scrypt(text.encode('utf-8'),salt=salt,n=16384,r=8,p=1,dklen=32)
stored=derive('demo-password')
app=FastAPI()
@app.get('/demo')
def demo():
    return {'correct':hmac.compare_digest(derive('demo-password'),stored),'wrong':hmac.compare_digest(derive('wrong-password'),stored)}
with TestClient(app) as c:
    data=c.get('/demo').json()
    print(data['correct'])
    print(data['wrong'])`),'True\nFalse',
[['scrypt','专门密码派生方式。'],['随机盐','相同密码不固定派生结果。'],['compare_digest','秘密比较的相应工具。']],
['快速SHA-256长串就等于合适密码方案吗？','不等于','等于','只要hex足够长就等于','用途与成本要求不同。'],
['演示正确密码整体改为demo-reading。','demo-password','demo-reading','True\nFalse'],['修复错误输入验证成正确密码。',"derive('wrong-password')","derive('demo-password')"],
['为阅读假密码用随机盐scrypt派生，验证正确与错误，不打印派生数据。',py(String.raw`import os,hashlib,hmac
salt=os.urandom(16)
def key(text):
    return hashlib.scrypt(text.encode(),salt=salt,n=16384,r=8,p=1,dklen=32)
stored=key('demo-book')
print(hmac.compare_digest(key('demo-book'),stored))
print(hmac.compare_digest(key('wrong'),stored))`),'True\nFalse']),
f(50,'幂等键与载荷冲突','重复请求复用结果，键相同内容不同则拒绝。',[
'网络超时后重发创建可能重复写入，幂等键让服务器识别同一业务尝试。相同键同内容复用结果，相同键不同内容应明确冲突，不能随便返回旧课程。',
'本例单进程最多保存十条，Lock保护检查与分配，首次201、重试200、id相同，改内容409。缓存容量有限，避免任意键无限占内存。',
'这是教学内存机制，重启和多进程不共享，生产应使用数据库唯一约束与持久幂等记录。键还要与用户和操作范围关联，不能让不同用户撞在一起。',
'前端禁用按钮不能替代此类服务端规则，但幂等也不替代授权和输入校验。每层各自负责明确问题。',
'核对201、200、同id True与409，再故意忽略载荷差异观察失败。正确重试要忠实保留用户真实意图。'
],py(String.raw`from threading import Lock
from typing import Annotated
from fastapi import Header,Response,HTTPException
from pydantic import BaseModel
class Input(BaseModel):
    title:str
app=FastAPI()
cache={}
lock=Lock()
@app.post('/tasks',status_code=201)
def create(data:Input,response:Response,key:Annotated[str,Header(alias='Idempotency-Key',min_length=1,max_length=64)]):
    # ponytail: 单进程10项教学缓存，跨进程改持久数据库唯一约束。
    with lock:
        if key in cache:
            old=cache[key]
            if old['title']!=data.title:
                raise HTTPException(409,'键与内容冲突')
            response.status_code=200
            return old
        if len(cache)>=10:
            raise HTTPException(503,'教学缓存已满')
        item={'id':len(cache)+1,'title':data.title}
        cache[key]=item
        return item
with TestClient(app) as c:
    headers={'Idempotency-Key':'demo-1'}
    first=c.post('/tasks',headers=headers,json={'title':'PHP'})
    again=c.post('/tasks',headers=headers,json={'title':'PHP'})
    print(first.status_code,again.status_code)
    print(first.json()['id']==again.json()['id'])
    print(c.post('/tasks',headers=headers,json={'title':'SQL'}).status_code)`),'201 200\nTrue\n409',
[['幂等键','识别同一业务尝试。'],['载荷冲突','同键不同意图要拒绝。'],['内存范围','生产跨进程需持久规则。']],
['同键但内容改变应直接返回旧结果吗？','不应，应明确冲突','应该','只要POST就忽略内容','不能把不同意图当一次重试。'],
['两次相同课程改为Vue。',"json={'title':'PHP'}","json={'title':'Vue'}",'201 200\nTrue\n409'],['修复跳过载荷冲突检查。',"if old['title']!=data.title:",'if False:'],
['独立阅读幂等核心，同键同书复用id，同键异书抛冲突。',py(String.raw`cache={}
def create(key,title):
    if key in cache:
        if cache[key]['title']!=title:
            raise ValueError('冲突')
        return cache[key]
    if len(cache)>=2:
        raise ValueError('容量已满')
    cache[key]={'id':len(cache)+1,'title':title}
    return cache[key]
a=create('a','星图');b=create('a','星图')
print(a['id']==b['id'])
try:
    create('a','远行')
except ValueError as e:
    print(str(e))`),'True\n冲突']),
f(51,'固定窗口限流与可控时钟','验证额度和恢复，不让测试真实等十分钟。',[
'限流约束一段时间内工作次数，避免无界生成请求耗资源。当前示例只有一份教学流量窗口，不声称完成按用户分布式限流。',
'时钟作为依赖，测试覆盖为0、1、2、10，窗口十单位最多两次。前两次200，第三次429，下一窗口恢复200，不依赖真实睡眠。',
'Lock让单进程计数检查与更新成对，Retry-After提示何时再试。固定窗口边界仍可能突发，多机部署需共享限流存储与可信身份范围。',
'测试时钟不从客户端Header直接取，避免生产用户自己改时间绕额度。覆盖在finally清理，真实默认读取monotonic。',
'核对四次状态，再改上限观察反例。限流失败要明确反馈，而不是让学习生成界面一直像卡住。'
],py(String.raw`from time import monotonic
from threading import Lock
from fastapi import Depends,HTTPException
app=FastAPI()
state={'start':0.0,'count':0}
lock=Lock()
def clock():
    return monotonic()
@app.get('/lesson')
def lesson(now:float=Depends(clock)):
    with lock:
        if now-state['start']>=10:
            state.update(start=now,count=0)
        if state['count']>=2:
            raise HTTPException(429,'稍后再试',headers={'Retry-After':'10'})
        state['count']+=1
    return {'ok':True}
times=iter([0,1,2,10])
app.dependency_overrides[clock]=lambda:next(times)
try:
    with TestClient(app) as c:
        for _ in range(4):
            print(c.get('/lesson').status_code)
finally:
    app.dependency_overrides.clear()`),'200\n200\n429\n200',
[['固定窗口','按时间段限制次数。'],['可控时钟','边界测试不靠长等待。'],['429','明确额度限制。']],
['测试时钟应直接让生产客户端自由填写吗？','不应','应该','只要Header名字长就安全','可信时间源不能由请求任意控制。'],
['额度改为一次。',"state['count']>=2","state['count']>=1",'200\n429\n429\n200'],['修复额度上限失效。',"state['count']>=2","state['count']>=200"],
['阅读单窗口一次额度，用时钟覆盖验证允许、拒绝、恢复。',py(String.raw`from fastapi import Depends,HTTPException
from time import monotonic
app=FastAPI()
state={'start':0,'used':False}
def now():
    return monotonic()
@app.get('/reading')
def reading(time:float=Depends(now)):
    if time-state['start']>=10:
        state.update(start=time,used=False)
    if state['used']:
        raise HTTPException(429,'稍后再读')
    state['used']=True
    return {'ok':True}
values=iter([0,1,10])
app.dependency_overrides[now]=lambda:next(values)
try:
    with TestClient(app) as c:
        for _ in range(3):
            print(c.get('/reading').status_code)
finally:
    app.dependency_overrides.clear()`),'200\n429\n200'])
]],
['规则、文件与真实网络验证',[
f(52,'unittest与有效反例','标准库测试要能区分正确和错误实现。',[
'测试应给输入与独立期望，再真正调用规则。Python标准库unittest提供断言，不必先安装测试框架，也不能只打印一句通过代替检查。',
'本例累计正数，普通混合输入期望三十，空列表期望零。TestResult收集真实结果，再输出是否成功与用例数量。',
'负五是能揭露错误的反例，删掉过滤后混合用例失败。测试不应把实现循环再抄一遍当作另一份参考结果。',
'规则通过不说明HTTP、数据库或公网部署通过，证据按层保留。检查数量也不是越多越好，能抓关键缺陷的短测试更有用。',
'核对True和2，再运行纠错起始代码看False。理解为什么失败，才知道测试在保护哪个学习目标。'
],py(String.raw`import unittest
def total(items):
    return sum(n for n in items if n>0)
class Rules(unittest.TestCase):
    def test_mixed(self):
        self.assertEqual(total([10,-5,20]),30)
    def test_empty(self):
        self.assertEqual(total([]),0)
suite=unittest.defaultTestLoader.loadTestsFromTestCase(Rules)
result=unittest.TestResult()
suite.run(result)
print(result.wasSuccessful())
print(result.testsRun)`),'True\n2',
[['unittest','Python标准库测试。'],['反例','能揭露目标缺陷。'],['TestResult','收集实际断言结果。']],
['两个永远打印通过的函数算有效测试吗？','不算','算','只要文件名test就算','要实际检查独立期望。'],
['混合输入改为15、负5、15，期望仍30。','[10,-5,20]','[15,-5,15]','True\n2'],['修复没有过滤负数。','sum(n for n in items if n>0)','sum(items)'],
['用unittest测阅读剩余页数普通与超读归零两项。',py(String.raw`import unittest
def left(total,read):
    return max(0,total-read)
class Reading(unittest.TestCase):
    def test_regular(self):
        self.assertEqual(left(20,8),12)
    def test_over(self):
        self.assertEqual(left(5,9),0)
result=unittest.TestResult()
unittest.defaultTestLoader.loadTestsFromTestCase(Reading).run(result)
print(result.wasSuccessful())
print(result.testsRun)`),'True\n2']),
f(53,'服务端异常与500响应测试','开发时暴露缺陷，协议测试时检查实际500。',[
'未处理服务端异常应让开发者看见，TestClient默认可能将它重新抛给测试代码。只要测试终止，不应自动归因于学生输入错误。',
'本例先用默认客户端观察RuntimeError被抛出，再用raise_server_exceptions=False验证500响应。两种策略针对不同证据，不能混为框架随机行为。',
'对外错误不应包含完整私密堆栈，内部诊断也要适度脱敏。不要为了测试全绿把所有Exception都改成200。',
'输入校验422与内部缺陷500需要不同修正方式，前者用户改字段，后者平台查实现。统一连接失败提示会让双方都无从下手。',
'核对开发时抛出和500，再修复处理函数后观察200。失败路径也能被解释，学习系统的反馈才可信。'
],py(String.raw`app=FastAPI()
@app.get('/broken')
def broken():
    raise RuntimeError('教学故障')
try:
    with TestClient(app) as c:
        c.get('/broken')
except RuntimeError:
    print('开发时抛出')
with TestClient(app,raise_server_exceptions=False) as c:
    print(c.get('/broken').status_code)`),'开发时抛出\n500',
[['raise_server_exceptions','控制测试异常传播。'],['500','服务端未处理故障。'],['开发与协议','两种验证策略目标不同。']],
['500应要求用户反复修改正确输入吗？','不应，应检查平台实现','应该','只要换浏览器即可','内部缺陷不同于输入校验。'],
['故障内部说明改为模拟错误。','教学故障','模拟错误','开发时抛出\n500'],['修复服务故障被吞成成功。',"raise RuntimeError('教学故障')","return {'ok':True}"],
['阅读故障默认抛出，关闭重新抛后检查500。',py(String.raw`app=FastAPI()
@app.get('/reading')
def reading():
    raise RuntimeError('阅读故障')
try:
    with TestClient(app) as c:
        c.get('/reading')
except RuntimeError:
    print('阅读开发故障')
with TestClient(app,raise_server_exceptions=False) as c:
    print(c.get('/reading').status_code)`),'阅读开发故障\n500']),
f(54,'文件SQLite的跨请求测试','真实重连读回，不把同一对象内存当保存证据。',[
'内存数据库不跨连接保留，文件SQLite可以。测试在自己工作目录下创建专用临时目录，核对父目录与前缀后由标准上下文清理，避免触碰真实学生库。',
'本例POST打开连接写入并提交，GET新开连接读回书名。每次用closing明确关闭，with db负责事务，二者职责分开。',
'所有请求结束后再退出临时目录上下文，避免Windows文件仍被连接占用。数据寿命、事务和文件释放都要有顺序。',
'这验证单机持久文件路径，不证明多用户权限、备份或生产并发。教材不能把一个能落盘的sqlite文件直接叫完整教育数据平台。',
'核对创建201和星图，故意回滚写入应导致读回失败。真正换连接读回，能发现只在当前连接里看起来成功的问题。'
],py(String.raw`import sqlite3,tempfile
from pathlib import Path
from contextlib import closing
root=Path.cwd().resolve()
with tempfile.TemporaryDirectory(prefix='xingkong-fastapi-',dir=root) as folder:
    directory=Path(folder).resolve()
    if directory.parent!=root or not directory.name.startswith('xingkong-fastapi-'):
        raise RuntimeError('实验目录范围无效')
    file=directory/'study.sqlite'
    with closing(sqlite3.connect(file)) as db:
        db.execute('CREATE TABLE books(title TEXT)')
        db.commit()
    app=FastAPI()
    @app.post('/books',status_code=201)
    def create():
        with closing(sqlite3.connect(file)) as db:
            with db:
                db.execute('INSERT INTO books VALUES(?)',('星图',))
        return {'ok':True}
    @app.get('/books')
    def books():
        with closing(sqlite3.connect(file)) as db:
            return {'title':db.execute('SELECT title FROM books').fetchone()[0]}
    with TestClient(app) as c:
        print(c.post('/books').status_code)
        print(c.get('/books').json()['title'])`),'201\n星图',
[['文件SQLite','跨连接保留记录。'],['closing','明确关闭连接资源。'],['临时测试范围','清理前确认自身目录。']],
['with db事务上下文等于closing连接吗？','不同，应明确资源关闭','完全相同','只在Linux不同','提交回滚与关闭分工不同。'],
['书名改为远行。',"('星图',)","('远行',)",'201\n远行'],['修复写入为空操作。',"db.execute('INSERT INTO books VALUES(?)',('星图',))",'pass'],
['独立临时文件写阅读页数12，关闭重连后读回并清理。',py(String.raw`import sqlite3,tempfile
from pathlib import Path
from contextlib import closing
root=Path.cwd().resolve()
with tempfile.TemporaryDirectory(prefix='xingkong-read-',dir=root) as folder:
    directory=Path(folder).resolve()
    if directory.parent!=root or not directory.name.startswith('xingkong-read-'):
        raise RuntimeError('范围无效')
    file=directory/'book.sqlite'
    with closing(sqlite3.connect(file)) as db:
        with db:
            db.execute('CREATE TABLE books(pages INTEGER)')
            db.execute('INSERT INTO books VALUES(?)',(12,))
    with closing(sqlite3.connect(file)) as db:
        print(db.execute('SELECT pages FROM books').fetchone()[0])`),'12']),
f(55,'实际Uvicorn与TCP请求','启动本机随机端口、请求正文并停止服务器。',[
'TestClient不走真实TCP，本课实际启动Uvicorn，再通过urllib请求127.0.0.1。端口由预先绑定的socket随机分配，避免占用网站或其他软件固定端口。',
'服务器运行在教学线程里，等待started后发请求，读取状态与JSON。客户端明确不走系统代理，只访问本机，不触发外部费用或公网部署。',
'finally设置should_exit并等待线程结束，再关闭socket。输出正确还不够，服务必须自行停止，不能留下持续占端口的后台进程。',
'本例没有启动资源，lifespan设off用于集中验证网络。实际项目需要生命周期时应开启并检查，不能把这个设置盲目套到数据库应用。',
'核对200与PHP，再故意改路径观察真实404。单机TCP通过仍不代表TLS、外网或数据库通过，证据范围继续区分。'
],py(String.raw`import socket,threading,time,json,urllib.request,uvicorn
app=FastAPI()
@app.get('/lesson')
def lesson():
    return {'title':'PHP'}
sock=socket.socket()
sock.bind(('127.0.0.1',0))
sock.listen()
port=sock.getsockname()[1]
server=uvicorn.Server(uvicorn.Config(app,log_config=None,access_log=False,lifespan='off',log_level='critical'))
thread=threading.Thread(target=server.run,kwargs={'sockets':[sock]},daemon=True)
thread.start()
try:
    deadline=time.monotonic()+3
    while not server.started and time.monotonic()<deadline:
        time.sleep(0.01)
    if not server.started:
        raise RuntimeError('服务未启动')
    opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(f'http://127.0.0.1:{port}/lesson',timeout=2) as response:
        print(response.status,json.load(response)['title'])
finally:
    server.should_exit=True
    thread.join(3)
    sock.close()
    if thread.is_alive():
        raise RuntimeError('服务未关闭')`),'200 PHP',
[['Uvicorn','实际运行网络服务器。'],['随机socket','避免固定端口冲突。'],['停止收尾','请求后释放线程与监听。']],
['实际本机TCP通过等于公网TLS部署通过吗？','不等于','等于','只要状态200就等于','各层验证范围不同。'],
['返回标题改为SQL。',"'title':'PHP'","'title':'SQL'",'200 SQL'],['修复客户端路径多了s。','{port}/lesson','{port}/lessons'],
['独立建立本机阅读Uvicorn，真实TCP请求星图后关闭。',py(String.raw`import socket,threading,time,json,urllib.request,uvicorn
app=FastAPI()
@app.get('/book')
def book():
    return {'title':'星图'}
sock=socket.socket();sock.bind(('127.0.0.1',0));sock.listen()
port=sock.getsockname()[1]
server=uvicorn.Server(uvicorn.Config(app,log_config=None,access_log=False,lifespan='off',log_level='critical'))
thread=threading.Thread(target=server.run,kwargs={'sockets':[sock]},daemon=True);thread.start()
try:
    deadline=time.monotonic()+3
    while not server.started and time.monotonic()<deadline:
        time.sleep(.01)
    if not server.started:
        raise RuntimeError('启动失败')
    opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(f'http://127.0.0.1:{port}/book',timeout=2) as r:
        print(r.status,json.load(r)['title'])
finally:
    server.should_exit=True;thread.join(3);sock.close()
    if thread.is_alive():
        raise RuntimeError('关闭失败')`),'200 星图']),
f(56,'ASGI层正文上限','在模型解析前按实际字节累计并拒绝超限。',[
'只在处理函数里检查已解析模型长度，可能已经读入任意大的正文。对固定小JSON接口，可以在ASGI层按实际收到字节设上限，不只信Content-Length。',
'本例Limit最多64字节，逐消息累计，超限直接413，合法内容重新交给应用。小请求进入处理函数一次，大请求不进入，测试核对计数。',
'这会缓冲上限以内的正文，范围明确且有限，不适用于任意大文件流。生产还需代理、连接超时和上传解析等多层资源策略。',
'处理http.disconnect要退出，不把断开后的工作继续当作成功。错误响应也应保持JSON状态明确，不把所有拒绝写成500。',
'核对200、413和处理次数一，再放宽上限观察差别。实际字节边界能够验证，才能避免生成系统被大输入轻易撑满内存。'
],py(String.raw`from fastapi.responses import JSONResponse
from pydantic import BaseModel
class Limit:
    def __init__(self,app,maximum=64):
        self.app=app;self.maximum=maximum
    async def __call__(self,scope,receive,send):
        if scope['type']!='http' or scope['method'] not in ('POST','PATCH'):
            await self.app(scope,receive,send);return
        body=bytearray()
        while True:
            message=await receive()
            if message['type']=='http.disconnect':
                return
            part=message.get('body',b'')
            if len(body)+len(part)>self.maximum:
                await JSONResponse({'error':'size'},status_code=413)(scope,receive,send);return
            body.extend(part)
            if not message.get('more_body',False):
                break
        delivered=False
        async def replay():
            nonlocal delivered
            if not delivered:
                delivered=True
                return {'type':'http.request','body':bytes(body),'more_body':False}
            return await receive()
        await self.app(scope,replay,send)
class Input(BaseModel):
    title:str
app=FastAPI();app.add_middleware(Limit,maximum=64)
calls=[]
@app.post('/lesson')
def lesson(data:Input):
    calls.append(1);return data
with TestClient(app) as c:
    print(c.post('/lesson',json={'title':'PHP'}).status_code)
    print(c.post('/lesson',json={'title':'x'*100}).status_code)
print(len(calls))`),'200\n413\n1',
[['ASGI receive','实际收到的消息与字节。'],['有界缓冲','只累计允许量。'],['解析前保护','大正文不进入模型处理。']],
['只信Content-Length就覆盖所有真实字节了吗？','不能，仍需实际累计','可以','只要POST就可以','协议头与收到内容分别考虑。'],
['上限放宽到256字节。','maximum=64','maximum=256','200\n200\n2'],['修复超限比较方向反了。','len(body)+len(part)>self.maximum','len(body)+len(part)<self.maximum'],
['抽出阅读块累计规则，上限5字节，中文星图6字节应拒绝。',py(String.raw`def bounded(chunks,maximum):
    body=bytearray()
    for part in chunks:
        if len(body)+len(part)>maximum:
            raise ValueError('正文过大')
        body.extend(part)
    return bytes(body)
try:
    data='星图'.encode('utf-8')
    bounded([data[:2],data[2:]],5)
except ValueError as e:
    print(str(e))`),'正文过大'])
]],
['完整接口、文件数据库与交付',[
f(10,'综合：创建记录与边界测试','类型、范围、完成事实和状态共同验证。',[
'把前面输入模型与状态约定合在一起，创建学习记录不能只接收一段任意JSON。分钟范围和done布尔都要明确，计划时间不自动算完成时间。',
'本例严格模型拒绝字符串数字，分钟零到一百二十，创建返回201。处理函数只回传教学结果，不持久化到真实账号。',
'有效完成25分钟返回total25，未完成则0，负分钟422。每条路径用客户端真实执行，不能因为代码包含Field就声称边界全部正确。',
'创建成功、数据库保存与能力认证是不同证据。即使学生手填done为真，也不能由此推断已经掌握知识，应结合真实作答与迁移任务。',
'核对已完成、未完成与无效输入，再独立写阅读页数版本。完整规则要能够用自己的话解释每个字段。'
],py(String.raw`from pydantic import BaseModel,Field,ConfigDict
class Record(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    minutes:int=Field(ge=0,le=120)
    done:bool
app=FastAPI()
@app.post('/records',status_code=201)
def create(data:Record):
    return {'total':data.minutes if data.done else 0}
with TestClient(app) as c:
    r=c.post('/records',json={'minutes':25,'done':True})
    print(r.status_code,r.json()['total'])
    print(c.post('/records',json={'minutes':25,'done':False}).json()['total'])
    print(c.post('/records',json={'minutes':-1,'done':True}).status_code)`),'201 25\n0\n422',
[['严格记录','字段结构与范围明确。'],['完成事实','未完成不计入已学。'],['证据区分','处理不等于持久化与认证。']],
['手填done为真就能认证掌握全部课程吗？','不能','能','只要201就能','能力需要实际作答与应用证据。'],
['完成记录分钟由25改为30。',"'minutes':25,'done':True","'minutes':30,'done':True",'201 30\n0\n422'],['修复完成统计反向。','data.minutes if data.done else 0','0 if data.done else data.minutes'],
['阅读记录严格页数0到50与done，完成12、未完成0、负值422。',py(String.raw`from pydantic import BaseModel,Field,ConfigDict
class Reading(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    pages:int=Field(ge=0,le=50)
    done:bool
app=FastAPI()
@app.post('/reading',status_code=201)
def save(data:Reading):
    return {'read':data.pages if data.done else 0}
with TestClient(app) as c:
    r=c.post('/reading',json={'pages':12,'done':True})
    print(r.status_code,r.json()['read'])
    print(c.post('/reading',json={'pages':12,'done':False}).json()['read'])
    print(c.post('/reading',json={'pages':-1,'done':True}).status_code)`),'201 12\n0\n422']),
f(57,'项目：完整内存任务接口','创建、读取、局部修改与404组成闭环。',[
'一个完整任务接口至少要实际新增、能查回、能改指定记录，并处理不存在。内存服务适合先验证协议，重启后数据消失，不冒充永久账号记录。',
'本例严格输入标题与分钟，服务端分配id，PATCH只允许done布尔。Lock保护单进程清单操作，容量最多一百项，不让任意请求无限增长。',
'GET按id查询、PATCH修改同一项，未知404。输入中的id与owner不允许写入，客户端不能靠多传字段控制内部身份。',
'多进程与真实用户需要持久数据库及逐用户授权，这一课明确只做本机教学内存协议。对外成功结果要忠实说明寿命。',
'创建后修改为完成，再读回True，最后未知id404。走完闭环比单看201更能证明状态变化。'
],py(String.raw`from threading import Lock
from pydantic import BaseModel,Field,ConfigDict
from fastapi import HTTPException
class NewTask(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    title:str=Field(min_length=1,max_length=100)
    minutes:int=Field(ge=0,le=120)
class Patch(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    done:bool
app=FastAPI();items={};lock=Lock()
@app.post('/tasks',status_code=201)
def create(data:NewTask):
    with lock:
        if len(items)>=100:
            raise HTTPException(503,'教学容量已满')
        item={'id':len(items)+1,**data.model_dump(),'done':False}
        items[item['id']]=item
        return dict(item)
@app.get('/tasks/{id}')
def get(id:int):
    with lock:
        if id not in items:
            raise HTTPException(404,'不存在')
        return dict(items[id])
@app.patch('/tasks/{id}')
def update(id:int,data:Patch):
    with lock:
        if id not in items:
            raise HTTPException(404,'不存在')
        items[id]['done']=data.done
        return dict(items[id])
with TestClient(app) as c:
    r=c.post('/tasks',json={'title':'理解接口','minutes':25})
    id=r.json()['id'];print(r.status_code)
    c.patch(f'/tasks/{id}',json={'done':True})
    print(c.get(f'/tasks/{id}').json()['done'])
    print(c.get('/tasks/999').status_code)`),'201\nTrue\n404',
[['完整闭环','新增、读回和目标修改。'],['字段允许','客户端不控制内部身份。'],['单进程容量','明确数据寿命与上限。']],
['只返回201就证明后续能读回正确状态吗？','不能，需实际读改验证','能','只有内存不需要','状态闭环要有证据。'],
['默认任务分钟改为30。',"'minutes':25","'minutes':30",'201\nTrue\n404'],['修复更新没有保存。',"items[id]['done']=data.done","items[id]['done']==data.done"],
['独立阅读内存接口，创建书籍后按id读回，未知404。',py(String.raw`from pydantic import BaseModel,Field
from fastapi import HTTPException
class Book(BaseModel):
    title:str=Field(min_length=1,max_length=100)
app=FastAPI();books={}
@app.post('/books',status_code=201)
def create(book:Book):
    if len(books)>=10:
        raise HTTPException(503,'容量已满')
    item={'id':len(books)+1,'title':book.title};books[item['id']]=item
    return item
@app.get('/books/{id}')
def get(id:int):
    if id not in books:
        raise HTTPException(404,'不存在')
    return books[id]
with TestClient(app) as c:
    r=c.post('/books',json={'title':'星图'});print(r.status_code)
    print(c.get('/books/1').json()['title'])
    print(c.get('/books/99').status_code)`),'201\n星图\n404']),
f(58,'项目：文件数据库与逐请求连接','跨请求真实保存，连接结束明确关闭。',[
'把内存协议换成文件SQLite后，要明确数据库路径、建表时机和每次连接。这里工厂按一个已控制文件路径创建应用，不接受请求任意指定磁盘位置。',
'启动lifespan初始化表，请求依赖打开连接，finally关闭。POST事务提交，GET新连接按排序读回分钟，实际验证持久路径。',
'实验文件在工作目录专用临时目录，清理前核对父目录与前缀，所有请求退出后再删除。不要用真实账号库做教学测试。',
'生产还需迁移、备份、并发与逐用户授权，本例不把SQLite文件存在称为完整平台数据库。先把一个可复现保存链路做正确。',
'核对创建201、跨请求读回25，再独立写阅读版本。不同连接取得相同事实，才是当前持久化证据。'
],py(String.raw`import sqlite3,tempfile
from pathlib import Path
from contextlib import asynccontextmanager,closing
from fastapi import Depends
from pydantic import BaseModel,Field
class Input(BaseModel):
    minutes:int=Field(ge=0,le=120)
def create_app(file):
    @asynccontextmanager
    async def lifespan(app):
        with closing(sqlite3.connect(file)) as db:
            db.execute('CREATE TABLE records(id INTEGER PRIMARY KEY,minutes INTEGER NOT NULL)');db.commit()
        yield
    app=FastAPI(lifespan=lifespan)
    def database():
        db=sqlite3.connect(file,check_same_thread=False)
        try:
            yield db
        finally:
            db.close()
    @app.post('/records',status_code=201)
    def save(data:Input,db=Depends(database)):
        with db:
            db.execute('INSERT INTO records(minutes) VALUES(?)',(data.minutes,))
        return {'ok':True}
    @app.get('/records')
    def records(db=Depends(database)):
        return [row[0] for row in db.execute('SELECT minutes FROM records ORDER BY id')]
    return app
root=Path.cwd().resolve()
with tempfile.TemporaryDirectory(prefix='xingkong-api-',dir=root) as folder:
    directory=Path(folder).resolve()
    if directory.parent!=root or not directory.name.startswith('xingkong-api-'):
        raise RuntimeError('目录范围无效')
    app=create_app(directory/'study.sqlite')
    with TestClient(app) as c:
        print(c.post('/records',json={'minutes':25}).status_code)
        print(c.get('/records').json()[0])`),'201\n25',
[['应用工厂','配置路径与应用实例对应。'],['请求连接','用后关闭。'],['跨请求读回','真实持久链路证据。']],
['数据库路径应由任意请求参数自由填写吗？','不应，由可信配置控制','应该，方便查资料','只有json参数可以','服务器文件范围不能交给外部任意控制。'],
['保存分钟改为30。',"'minutes':25","'minutes':30",'201\n30'],['修复保存值被写成0。','(data.minutes,)','(0,)'],
['阅读应用用临时SQLite，POST12页提交后GET新连接读取12。',py(String.raw`import sqlite3,tempfile
from pathlib import Path
from contextlib import closing
from pydantic import BaseModel,Field
class Reading(BaseModel):
    pages:int=Field(ge=0,le=50)
root=Path.cwd().resolve()
with tempfile.TemporaryDirectory(prefix='xingkong-reading-',dir=root) as folder:
    directory=Path(folder).resolve()
    if directory.parent!=root or not directory.name.startswith('xingkong-reading-'):
        raise RuntimeError('范围无效')
    file=directory/'read.sqlite'
    with closing(sqlite3.connect(file)) as db:
        db.execute('CREATE TABLE books(pages INTEGER)');db.commit()
    app=FastAPI()
    @app.post('/books',status_code=201)
    def save(data:Reading):
        with closing(sqlite3.connect(file)) as db:
            with db:
                db.execute('INSERT INTO books VALUES(?)',(data.pages,))
        return {'ok':True}
    @app.get('/books')
    def books():
        with closing(sqlite3.connect(file)) as db:
            return [row[0] for row in db.execute('SELECT pages FROM books')]
    with TestClient(app) as c:
        print(c.post('/books',json={'pages':12}).status_code)
        print(c.get('/books').json()[0])`),'201\n12']),
f(59,'项目：网页入口与教学接口','让页面入口和后端协议可以实际连通。',[
'后端完成后还需给同学一个能进入的学习实验入口。主网站布局不变，配套工程另有本机教学页面、JSON任务接口与文件SQLite，供下载后实操。',
'本课短例先验证HTML入口和健康接口同时可用，HTML只含固定可信内容。完整配套源码另折叠展示，不把多个文件拼成一段无法运行的示例。',
'配套项目用会话CSRF保护修改，严格输入和正文上限，数据库在非公开目录。它是单人本机教学，不提供真实账号与多用户授权，不用于公网生产。',
'CLI里的TestClient只验证当前小应用；作者另启动真实Uvicorn并用浏览器操作配套项目。两个范围分开，不能用一个健康JSON代替所有用户路径。',
'核对页面200和健康ready，再打开下载工程实际添加和完成任务。课程最后要能连接理解、代码与可观察结果。'
],py(String.raw`from fastapi.responses import HTMLResponse
app=FastAPI()
@app.get('/',response_class=HTMLResponse)
def home():
    return '<main><h1>学习接口实验</h1><p>先理解，再动手。</p></main>'
@app.get('/health')
def health():
    return {'status':'ready'}
with TestClient(app) as c:
    page=c.get('/')
    print(page.status_code,'学习接口实验' in page.text)
    print(c.get('/health').json()['status'])`),'200 True\nready',
[['网页入口','让同学找到可操作实验。'],['配套项目','完整文件保持原路径。'],['单机范围','不冒充生产账号系统。']],
['健康接口200能替代真实页面添加任务测试吗？','不能','能','只要标题好看就能','不同用户路径要实际验证。'],
['主标题改为阅读接口实验并同步检查。','学习接口实验','阅读接口实验','200 True\nready'],['修复健康状态写错。',"'status':'ready'","'status':'not-ready'"],
['建立阅读静态入口与health，核对页面标题与reading状态。',py(String.raw`from fastapi.responses import HTMLResponse
app=FastAPI()
@app.get('/',response_class=HTMLResponse)
def home():
    return '<main><h1>阅读实验</h1></main>'
@app.get('/health')
def health():
    return {'status':'reading'}
with TestClient(app) as c:
    print(c.get('/').status_code,'阅读实验' in c.get('/').text)
    print(c.get('/health').json()['status'])`),'200 True\nreading']),
f(60,'交付检查与课程边界','版本、依赖、规则、网络和存储分别提供证据。',[
'交付接口作品应说明Python版本、锁定依赖与启动命令。能import不等于模型规则正确，TestClient通过不等于实际TCP、数据库或公开部署通过。',
'本例返回本人验收计数，两项已记录、一项未完成。它只汇总本人填写状态，不自动扫描环境，也不认证学生已经精通全部框架。',
'配套requirements记录本课实际验证组合，包括当前TestClient需要的httpx2。不要靠屏蔽弃用警告掩盖依赖变化，应按实际兼容环境验证。',
'课程范围为FastAPI系统基础与标准库SQLite项目，不声称涵盖所有ORM、多机任务与生产治理。后续可按具体作品学习更专门方向。',
'最后保留实际运行结果、仍未验证环节与复现步骤。清楚的证据比一串听起来高级的能力名称更能支持论文和真实教学。'
],py(String.raw`app=FastAPI()
checks=[{'name':'输入与规则','done':True},{'name':'数据库与请求','done':True},{'name':'公开生产部署','done':False}]
@app.get('/checks')
def report():
    return {'done':sum(x['done'] is True for x in checks),'total':len(checks),'scope':'本人记录'}
with TestClient(app) as c:
    data=c.get('/checks').json()
    print(f"{data['done']}/{data['total']}")
    print(data['scope'])`),'2/3\n本人记录',
[['分层证据','类型、应用、网络与存储分别验证。'],['锁定环境','记录实际依赖版本。'],['本人记录','不冒充自动能力认证。']],
['本人勾选完成就自动认证全部能力吗？','不会','会','只要有百分比就会','记录与真实检测证据分开。'],
['将生产部署核对项标为完成。',"'公开生产部署','done':False","'公开生产部署','done':True",'3/3\n本人记录'],['修复统计成未完成数。',"x['done'] is True","x['done'] is False"],
['阅读接口返回三项本人核对中完成一项，并说明本人记录。',py(String.raw`app=FastAPI()
checks=[True,False,False]
@app.get('/checks')
def report():
    return {'done':sum(x is True for x in checks),'total':len(checks)}
with TestClient(app) as c:
    data=c.get('/checks').json()
    print(f"{data['done']}/{data['total']}")
    print('本人记录')`),'1/3\n本人记录'])
]]
];
for(const lesson of groups.flatMap(x=>x[1]))if([55,56,59,60].includes(Number(lesson.id.slice(8))))lesson.supportFiles=[['app.py',fastapiFiles['app.py']],['body_limit.py',fastapiFiles['body_limit.py']],['tests/check.py',fastapiFiles['tests/check.py']]];
export const fastapiDefinition=subject('fastapi','FastAPI','从应用与请求模型到依赖、生命周期、文件与身份边界、SQLite、异步工作、可重复测试和真实本机HTTP项目。','main.py',
'先学Python与SQL。使用Python3.11+独立虚拟环境，安装配套requirements；每课完整代码保存main.py，python main.py运行。TestClient在进程内执行ASGI请求，不代表公网或真实TCP；第55课及配套工程另验证Uvicorn本机网络。当前验证组合FastAPI0.162.7、Pydantic2.14.3、Starlette1.10.0与httpx2；不要混用不同版本教程。网页保存代码和本人实验，不执行任意Python。教学内存、文件SQLite、身份替身与真实账号分别说明，不访问真实学生库或付费模型。',
'https://fastapi.tiangolo.com/tutorial/',groups,{category:'后端开发',runtime:'local',editorLanguage:'python',level:'系统基础与接口数据库项目',prerequisiteIds:['python','sql'],starterUrl:'/fastapi-practice-starter.zip',stages:['应用、参数与模型','响应、依赖与组织','请求、数据库与异步','安全、测试与完整项目'],sources:[
{title:'FastAPI · 学习主线',url:'https://fastapi.tiangolo.com/tutorial/'},
{title:'FastAPI · 依赖与资源',url:'https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/'},
{title:'FastAPI · 生命周期测试',url:'https://fastapi.tiangolo.com/advanced/testing-events/'},
{title:'FastAPI · 数据库',url:'https://fastapi.tiangolo.com/tutorial/sql-databases/'},
{title:'FastAPI · 安全',url:'https://fastapi.tiangolo.com/tutorial/security/'}]});
