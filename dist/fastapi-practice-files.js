export const fastapiFiles={
'body_limit.py':String.raw`from starlette.responses import JSONResponse
class BodyLimit:
    def __init__(self,app,maximum=4096):
        self.app=app
        self.maximum=maximum
    async def __call__(self,scope,receive,send):
        if scope['type']!='http' or scope['method'] not in ('POST','PATCH'):
            await self.app(scope,receive,send)
            return
        body=bytearray()
        while True:
            message=await receive()
            if message['type']=='http.disconnect':
                return
            part=message.get('body',b'')
            if len(body)+len(part)>self.maximum:
                await JSONResponse({'error':'size'},status_code=413,headers={'Connection':'close'})(scope,receive,send)
                return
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
`,
'app.py':String.raw`from contextlib import asynccontextmanager,closing
from pathlib import Path
from typing import Annotated
import html,os,secrets,sqlite3
from fastapi import FastAPI,Request,Depends,HTTPException,Form
from fastapi.responses import HTMLResponse,RedirectResponse,FileResponse,JSONResponse
from fastapi.exceptions import RequestValidationError
from pydantic import BaseModel,ConfigDict,Field,ValidationError
from starlette.middleware.sessions import SessionMiddleware
from body_limit import BodyLimit

# Single-user localhost teaching app. No real login or multi-user authorization.
ROOT=Path(os.environ.get('STUDY_FASTAPI_DATA_DIR') or Path(__file__).resolve().parent/'var').resolve()
@asynccontextmanager
async def lifespan(app):
    ROOT.mkdir(parents=True,exist_ok=True)
    with closing(sqlite3.connect(ROOT/'study.sqlite')) as db:
        db.execute('CREATE TABLE IF NOT EXISTS demo_tasks(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,minutes INTEGER NOT NULL CHECK(minutes>=0 AND minutes<=120),done INTEGER NOT NULL DEFAULT 0 CHECK(done IN(0,1)))')
        db.commit()
    app.state.ready=True
    try:
        yield
    finally:
        app.state.ready=False
app=FastAPI(title='仰望星空教学接口',lifespan=lifespan)
app.state.ready=False
app.add_middleware(SessionMiddleware,secret_key=secrets.token_hex(32),same_site='lax',https_only=False,max_age=3600)
app.add_middleware(BodyLimit,maximum=4096)

@app.middleware('http')
async def safety_headers(request,call_next):
    response=await call_next(request)
    response.headers['Cache-Control']='no-store'
    response.headers['X-Content-Type-Options']='nosniff'
    if request.url.path=='/':
        response.headers['Content-Security-Policy']="default-src 'none'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"
    return response

@app.exception_handler(RequestValidationError)
async def validation_error(request:Request,error:RequestValidationError):
    return JSONResponse(status_code=422,content={'error':'validation','fields':[list(x['loc']) for x in error.errors()]})

def database():
    db=sqlite3.connect(ROOT/'study.sqlite',check_same_thread=False)
    db.row_factory=sqlite3.Row
    try:
        yield db
    finally:
        db.close()
DB=Annotated[sqlite3.Connection,Depends(database)]
def token(request:Request):
    if not isinstance(request.session.get('csrf'),str):
        request.session['csrf']=secrets.token_hex(32)
    return request.session['csrf']
def verify(request:Request,provided):
    expected=token(request)
    if not isinstance(provided,str) or not secrets.compare_digest(expected,provided):
        raise HTTPException(403,'CSRF令牌无效')
def json_guard(request:Request):
    if request.headers.get('content-type','').split(';')[0].strip().lower()!='application/json':
        raise HTTPException(415,'需要JSON')
    verify(request,request.headers.get('x-csrf-token'))
class TaskInput(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid',str_strip_whitespace=True)
    title:str=Field(min_length=1,max_length=100)
    minutes:int=Field(default=25,ge=0,le=120)
class TaskPatch(BaseModel):
    model_config=ConfigDict(strict=True,extra='forbid')
    done:bool
class TaskPublic(BaseModel):
    id:int
    title:str
    minutes:int
    done:bool

def create_task(db,data):
    with db:
        cursor=db.execute('INSERT INTO demo_tasks(title,minutes) VALUES(?,?)',(data.title,data.minutes))
        id=cursor.lastrowid
    return {'id':id,'title':data.title,'minutes':data.minutes,'done':False}
def get_task(db,id):
    row=db.execute('SELECT id,title,minutes,done FROM demo_tasks WHERE id=?',(id,)).fetchone()
    if row is None:
        raise HTTPException(404,'任务不存在')
    return dict(row)
@app.get('/health')
def health():
    return {'ready':app.state.ready}
@app.get('/api/session')
def session(request:Request):
    request.session['visits']=request.session.get('visits',0)+1
    return {'csrf':token(request),'visits':request.session['visits']}
@app.get('/api/tasks',response_model=list[TaskPublic])
def tasks(db:DB):
    return [dict(x) for x in db.execute('SELECT id,title,minutes,done FROM demo_tasks ORDER BY id')]
@app.post('/api/tasks',status_code=201,response_model=TaskPublic,dependencies=[Depends(json_guard)])
def create(data:TaskInput,db:DB):
    return create_task(db,data)
@app.patch('/api/tasks/{id}',response_model=TaskPublic,dependencies=[Depends(json_guard)])
def update(id:int,data:TaskPatch,db:DB):
    get_task(db,id)
    with db:
        db.execute('UPDATE demo_tasks SET done=? WHERE id=?',(int(data.done),id))
    return get_task(db,id)
@app.get('/style.css',include_in_schema=False)
def style():
    return FileResponse(Path(__file__).resolve().parent/'public'/'style.css',media_type='text/css')
@app.get('/',response_class=HTMLResponse,include_in_schema=False)
def home(request:Request,db:DB):
    csrf=html.escape(token(request),quote=True)
    rows=db.execute('SELECT id,title,minutes,done FROM demo_tasks ORDER BY id').fetchall()
    cards=''.join(f'<li><div><strong>{html.escape(row["title"])}</strong><span>{row["minutes"]}分钟 · {"已完成" if row["done"] else "待学习"}</span></div><form method="post" action="/tasks/{row["id"]}/toggle"><input type="hidden" name="csrf" value="{csrf}"><button>{"标为待学" if row["done"] else "标为完成"}</button></form></li>' for row in rows)
    return f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FastAPI学习清单实验</title><link rel="stylesheet" href="/style.css"></head><body><main><p class="eyebrow">仰望星空 · FastAPI 本机实验</p><h1>把理解，写成能运行的作品。</h1><p>单人本机教学。这里没有真实账号，SQLite记录保存在本机实验目录。</p><form class="create" method="post" action="/tasks"><input type="hidden" name="csrf" value="{csrf}"><label>任务标题<input name="title" required maxlength="100"></label><label>分钟<input type="number" name="minutes" value="25" min="0" max="120" required></label><button>加入清单</button></form><ul>{cards}</ul><footer>先预测，再运行，最后用真实结果解释变化。</footer></main></body></html>'
@app.post('/tasks',include_in_schema=False)
def form_create(request:Request,db:DB,title:Annotated[str,Form()],minutes:Annotated[int,Form(ge=0,le=120)],csrf:Annotated[str,Form()]):
    verify(request,csrf)
    try:
        data=TaskInput(title=title,minutes=minutes)
    except ValidationError:
        raise HTTPException(422,'任务字段无效')
    create_task(db,data)
    return RedirectResponse('/',status_code=303)
@app.post('/tasks/{id}/toggle',include_in_schema=False)
def form_toggle(id:int,request:Request,db:DB,csrf:Annotated[str,Form()]):
    verify(request,csrf)
    row=get_task(db,id)
    with db:
        db.execute('UPDATE demo_tasks SET done=? WHERE id=?',(int(not row['done']),id))
    return RedirectResponse('/',status_code=303)
`,
'public/style.css':`*{box-sizing:border-box}body{margin:0;background:#eef4fa;color:#20374d;font:16px/1.7 system-ui,sans-serif}main{max-width:860px;margin:56px auto;padding:28px}h1{font-size:clamp(28px,5vw,42px);letter-spacing:-.04em}.eyebrow{font-size:13px;color:#5684a1;letter-spacing:.12em}.create,li{display:flex;flex-wrap:wrap;gap:16px;align-items:end;background:white;padding:20px;border:1px solid #d6e3ed;border-radius:16px}label{display:grid;gap:8px;flex:1;min-width:140px}input,button{font:inherit;padding:10px 14px;border:1px solid #bfd0de;border-radius:8px;max-width:100%}button{background:#234e6b;color:white;cursor:pointer}input:focus-visible,button:focus-visible{outline:2px solid #65a2c9;outline-offset:3px}ul{padding:0;list-style:none}li{justify-content:space-between;margin:12px 0;overflow-wrap:anywhere}li span{display:block;color:#60778c}footer{margin-top:32px;color:#60778c}@media(max-width:480px){main{margin:12px auto;padding:16px}.create{display:grid}.create label{min-width:0}}`,
 'tests/check.py':String.raw`import os,sys,tempfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root))
from fastapi.testclient import TestClient
working=Path.cwd().resolve()
with tempfile.TemporaryDirectory(prefix='xingkong-fastapi-test-',dir=working) as folder:
    directory=Path(folder).resolve()
    if directory.parent!=working or not directory.name.startswith('xingkong-fastapi-test-'):
        raise RuntimeError('清理范围无效')
    old=os.environ.get('STUDY_FASTAPI_DATA_DIR')
    os.environ['STUDY_FASTAPI_DATA_DIR']=str(directory)
    try:
        from app import app
        with TestClient(app) as c:
            assert c.get('/health').json()['ready'] is True
            token=c.get('/api/session').json()['csrf']
            assert c.post('/api/tasks',json={'title':'PHP','minutes':25}).status_code==403
            headers={'X-CSRF-Token':token}
            r=c.post('/api/tasks',headers=headers,json={'title':"星图' OR 1=1 --",'minutes':0})
            assert r.status_code==201
            item=r.json()
            assert item['title']=="星图' OR 1=1 --" and item['done'] is False
            assert c.patch('/api/tasks/'+str(item['id']),headers=headers,json={'done':True}).json()['done'] is True
            assert c.get('/api/tasks').json()[0]['done'] is True
            assert c.post('/api/tasks',headers=headers,json={'title':' ','minutes':25}).status_code==422
            assert c.post('/api/tasks',headers=headers,json={'title':'x'*5000,'minutes':25}).status_code==413
        assert app.state.ready is False
        print('FastAPI核心、SQLite与CSRF检查通过')
    finally:
        if old is None:
            os.environ.pop('STUDY_FASTAPI_DATA_DIR',None)
        else:
            os.environ['STUDY_FASTAPI_DATA_DIR']=old
`
};
