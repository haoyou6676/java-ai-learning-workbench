export const phpFiles={
'public/router.php':String.raw`<?php
declare(strict_types=1);
// Local teaching application. No real login or multi-user authorization.
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header("Content-Security-Policy: default-src 'none'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
$path=parse_url($_SERVER['REQUEST_URI']??'/',PHP_URL_PATH);
$method=$_SERVER['REQUEST_METHOD']??'GET';
if($path==='/style.css'&&$method==='GET')return false;
function respond(int $status,array $data):never{http_response_code($status);header('Content-Type: application/json; charset=utf-8');echo json_encode($data,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);exit;}
function escape(string $text):string{return htmlspecialchars($text,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
try{
 $root=getenv('STUDY_PRACTICE_DATA_DIR')?:dirname(__DIR__).DIRECTORY_SEPARATOR.'var';
 if(!is_dir($root)&&!mkdir($root,0700,true))throw new RuntimeException('Data directory unavailable');
 $sessions=$root.DIRECTORY_SEPARATOR.'sessions';
 if(!is_dir($sessions)&&!mkdir($sessions,0700))throw new RuntimeException('Session directory unavailable');
 session_save_path($sessions);ini_set('session.use_strict_mode','1');ini_set('session.use_only_cookies','1');
 session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','secure'=>isset($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off','path'=>'/']);
 if(!session_start())throw new RuntimeException('Session unavailable');
 if(!is_string($_SESSION['csrf']??null))$_SESSION['csrf']=bin2hex(random_bytes(32));
 if($path==='/api/session'&&$method==='GET')$_SESSION['visits']=($_SESSION['visits']??0)+1;
 $token=$_SESSION['csrf'];$visits=$_SESSION['visits']??0;session_write_close();
 $db=new PDO('sqlite:'.$root.DIRECTORY_SEPARATOR.'study.sqlite',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
 $db->exec('CREATE TABLE IF NOT EXISTS demo_tasks(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,minutes INTEGER NOT NULL CHECK(minutes>=0 AND minutes<=120),done INTEGER NOT NULL DEFAULT 0 CHECK(done IN(0,1)))');
 if($path==='/health'&&$method==='GET')respond(200,['status'=>'ready']);
 if($path==='/api/session'&&$method==='GET')respond(200,['csrf'=>$token,'visits'=>$visits]);
 if($path==='/api/preference'&&$method==='GET'){
  $raw=$_COOKIE['study_theme']??'day';$theme=is_string($raw)&&in_array($raw,['day','night'],true)?$raw:'day';
  setcookie('study_theme',$theme,['path'=>'/','httponly'=>true,'samesite'=>'Lax','secure'=>isset($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off']);respond(200,['theme'=>$theme]);
 }
 $itemRoute=preg_match('#^/api/tasks/([1-9][0-9]*)$#',$path,$matches)===1;
 $formToggle=preg_match('#^/tasks/([1-9][0-9]*)/toggle$#',$path,$formMatches)===1;
 $creating=($path==='/api/tasks'||$path==='/tasks')&&$method==='POST';
 $toggling=($itemRoute&&$method==='PATCH')||($formToggle&&$method==='POST');
 if($creating||$toggling){
  $provided=$_SERVER['HTTP_X_CSRF_TOKEN']??($_POST['csrf']??null);
  if(!is_string($provided)||!hash_equals($token,$provided))respond(403,['error'=>'csrf']);
 }
 if($creating){
  if($path==='/api/tasks'){
   $type=strtolower(trim(explode(';',$_SERVER['CONTENT_TYPE']??'')[0]));if($type!=='application/json')respond(415,['error'=>'media']);
   $input=fopen('php://input','rb');if($input===false)throw new RuntimeException('Input unavailable');
   try{$raw=stream_get_contents($input,1025);if($raw===false)throw new RuntimeException('Input failed');}finally{fclose($input);}
   if(strlen($raw)>1024)respond(413,['error'=>'size']);
   try{$data=json_decode($raw,true,32,JSON_THROW_ON_ERROR);}catch(JsonException $e){respond(400,['error'=>'json']);}
  }else{
   $raw=$_POST['minutes']??null;$n=is_string($raw)?filter_var($raw,FILTER_VALIDATE_INT,['options'=>['min_range'=>0,'max_range'=>120]]):false;
   if($n===false)respond(400,['error'=>'minutes']);$data=['title'=>$_POST['title']??null,'minutes'=>$n];
  }
  if(!is_array($data)||array_is_list($data)||!is_string($data['title']??null)||!mb_check_encoding($data['title'],'UTF-8'))respond(400,['error'=>'record']);
  $title=trim($data['title']);$minutes=$data['minutes']??25;
  if($title===''||mb_strlen($title,'UTF-8')>100||!is_int($minutes)||$minutes<0||$minutes>120)respond(400,['error'=>'record']);
  $stmt=$db->prepare('INSERT INTO demo_tasks(title,minutes) VALUES(:title,:minutes)');$stmt->execute(['title'=>$title,'minutes'=>$minutes]);
  $item=['id'=>(int)$db->lastInsertId(),'title'=>$title,'minutes'=>$minutes,'done'=>false];
  if($path==='/tasks'){header('Location: /',true,303);exit;}respond(201,$item);
 }
 if($toggling){
  $id=(int)($itemRoute?$matches[1]:$formMatches[1]);$stmt=$db->prepare('SELECT id FROM demo_tasks WHERE id=:id');$stmt->execute(['id'=>$id]);
  if($stmt->fetchColumn()===false)respond(404,['error'=>'not-found']);
  $stmt=$db->prepare('UPDATE demo_tasks SET done=1-done WHERE id=:id');$stmt->execute(['id'=>$id]);
  if($formToggle){header('Location: /',true,303);exit;}
  $stmt=$db->prepare('SELECT id,title,minutes,done FROM demo_tasks WHERE id=:id');$stmt->execute(['id'=>$id]);$row=$stmt->fetch();$row['done']=(bool)$row['done'];respond(200,$row);
 }
 if($path==='/api/tasks'&&$method==='GET'){
  $rows=$db->query('SELECT id,title,minutes,done FROM demo_tasks ORDER BY id')->fetchAll();foreach($rows as &$row)$row['done']=(bool)$row['done'];unset($row);respond(200,$rows);
 }
 if($path==='/'&&$method==='GET'){
  header('Content-Type: text/html; charset=utf-8');$rows=$db->query('SELECT id,title,minutes,done FROM demo_tasks ORDER BY id')->fetchAll();
  echo '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PHP学习清单实验</title><link rel="stylesheet" href="/style.css"></head><body><main><p class="eyebrow">仰望星空 · PHP 本机实验</p><h1>一次读懂，一次完成。</h1><p>单机教学项目。这里没有真实账号，记录保存在本机实验目录。</p>';
  echo '<form class="create" method="post" action="/tasks"><input type="hidden" name="csrf" value="'.escape($token).'"><label>任务标题<input name="title" required maxlength="100"></label><label>分钟<input type="number" name="minutes" min="0" max="120" value="25" required></label><button>加入清单</button></form><ul>';
  foreach($rows as $row){echo '<li><div><strong>'.escape($row['title']).'</strong><span>'.(int)$row['minutes'].'分钟 · '.($row['done']?'已完成':'待学习').'</span></div><form method="post" action="/tasks/'.(int)$row['id'].'/toggle"><input type="hidden" name="csrf" value="'.escape($token).'"><button>'.($row['done']?'标为待学':'标为完成').'</button></form></li>';}
  echo '</ul><footer>先解释代码，再改一处，最后用真实结果验证。</footer></main></body></html>';exit;
 }
 if($path==='/api/tasks'||$itemRoute){header('Allow: '.($itemRoute?'PATCH':'GET, POST'));respond(405,['error'=>'method']);}
 respond(404,['error'=>'not-found']);
}catch(Throwable $error){respond(500,['error'=>'internal','message'=>'教学服务暂不可用，请检查本地扩展与数据目录']);}
`,
'public/style.css':`*{box-sizing:border-box}body{margin:0;background:#eef4fa;color:#20374d;font:16px/1.7 system-ui,sans-serif}main{max-width:820px;margin:60px auto;padding:28px}h1{font-size:clamp(28px,5vw,44px);letter-spacing:-.04em}.eyebrow{color:#5684a1;font-size:13px;letter-spacing:.14em}.create,li{background:white;border:1px solid #dae5ed;border-radius:16px;padding:20px;display:flex;gap:16px;align-items:end;flex-wrap:wrap}label{display:grid;gap:8px;flex:1;min-width:140px}input,button{font:inherit;max-width:100%;padding:10px 14px;border:1px solid #bfd0de;border-radius:8px}button{background:#234e6b;color:#fff;cursor:pointer}input:focus-visible,button:focus-visible{outline:2px solid #65a2c9;outline-offset:3px}ul{padding:0;list-style:none}li{justify-content:space-between;margin:12px 0;overflow-wrap:anywhere}li span{display:block;color:#60778c}footer{margin-top:32px;color:#60778c}@media(max-width:480px){main{margin:12px auto;padding:16px}.create{display:grid}.create label{min-width:0}}`,
 'tests/check.php':String.raw`<?php
declare(strict_types=1);
function check(bool $ok,string $message):void{if(!$ok)throw new RuntimeException($message);}
function remaining(int $goal,int $done):int{return max(0,$goal-$done);}
check(remaining(30,18)===12,'普通剩余');check(remaining(5,9)===0,'超读归零');check(remaining(0,0)===0,'合法零');
$db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
$db->exec('CREATE TABLE tasks(id INTEGER PRIMARY KEY,title TEXT NOT NULL,done INTEGER NOT NULL DEFAULT 0)');
$stmt=$db->prepare('INSERT INTO tasks(title) VALUES(:title)');$stmt->execute(['title'=>"星图' OR 1=1 --"]);
$stmt=$db->prepare('SELECT title FROM tasks WHERE title=:title');$stmt->execute(['title'=>"星图' OR 1=1 --"]);
check($stmt->fetchColumn()==="星图' OR 1=1 --",'参数保留为文字');
check((int)$db->query('SELECT COUNT(*) FROM tasks')->fetchColumn()===1,'SQL结构未被改变');
echo 'PHP核心与PDO检查通过'.PHP_EOL;
`
};
