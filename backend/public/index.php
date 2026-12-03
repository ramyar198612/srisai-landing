<?php
require __DIR__.'/../src/db.php';
header('Access-Control-Allow-Origin: '.(getenv('FRONTEND_URL')?:'*'));
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET,POST,PUT,PATCH,OPTIONS');
header('Content-Type: application/json');
$m=$_SERVER['REQUEST_METHOD'];if($m=='OPTIONS')exit;
$s=explode('/',trim(parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH),'/'));$r=$s[1]??'';
$in=json_decode(file_get_contents('php://input'),true)?:[];
function out($d,$c=200){http_response_code($c);echo json_encode($d);exit;}
function sec(){return getenv('APP_SECRET')?:'change-me';}
function auth(){$h=$_SERVER['HTTP_AUTHORIZATION']??'';
 if(!preg_match('/Bearer (.+)\.(.+)/',$h,$x)||!hash_equals(hash_hmac('sha256',$x[1],sec()),$x[2])||(json_decode(base64_decode($x[1]))->exp??0)<time())out(['error'=>'Please log in again'],401);}
try{
if($s[0]!='api')out(['name'=>'Sri Sai API','ok'=>1]);
if($r=='content'&&$m=='GET'){$a=[];foreach(db()->query('SELECT k,v FROM content') as $x)$a[$x['k']]=json_decode($x['v']);out($a);}
if($r=='content'&&$m=='PUT'){auth();$k=$s[2]??'';$v=json_encode($in['value']??null,JSON_UNESCAPED_UNICODE);
 $e=db()->prepare('SELECT 1 FROM content WHERE k=?');$e->execute([$k]);
 if($e->fetch())db()->prepare('UPDATE content SET v=? WHERE k=?')->execute([$v,$k]);else db()->prepare('INSERT INTO content(k,v) VALUES(?,?)')->execute([$k,$v]);
 out(['ok'=>1]);}
if($r=='enquiry'&&$m=='POST'){
 foreach(['name','phone','email','location','service'] as $f)if(!trim($in[$f]??''))out(['error'=>"Please fill in $f"],422);
 if(!filter_var($in['email'],FILTER_VALIDATE_EMAIL))out(['error'=>'Enter a valid email address'],422);
 $c=['name','company','phone','email','location','service','details','message'];
 $v=array_map(fn($f)=>mb_substr(trim($in[$f]??''),0,2000),$c);
 db()->prepare('INSERT INTO enquiries('.implode(',',$c).') VALUES(?,?,?,?,?,?,?,?)')->execute($v);out(['ok'=>1],201);}
if($r=='login'&&$m=='POST'){$q=db()->prepare('SELECT pass_hash FROM admins WHERE username=?');$q->execute([$in['username']??'']);$h=$q->fetchColumn();
 if(!$h||!password_verify($in['password']??'',$h))out(['error'=>'Wrong username or password'],401);
 $b=base64_encode(json_encode(['exp'=>time()+43200]));out(['token'=>$b.'.'.hash_hmac('sha256',$b,sec())]);}
if($r=='enquiries'&&$m=='GET'){auth();out(db()->query('SELECT * FROM enquiries ORDER BY id DESC')->fetchAll());}
if($r=='enquiries'&&$m=='PATCH'){auth();db()->prepare('UPDATE enquiries SET status=? WHERE id=?')->execute([$in['status']??'new',(int)($s[2]??0)]);out(['ok'=>1]);}
if($r=='upload'&&$m=='POST'){auth();$f=$_FILES['file']??null;
 if(!$f||$f['error']||!@getimagesize($f['tmp_name']))out(['error'=>'Choose an image file (max 10 MB)'],400);
 $t=time();$sig=sha1("folder=srisai&timestamp=$t".getenv('CLOUDINARY_API_SECRET'));
 $ch=curl_init('https://api.cloudinary.com/v1_1/'.getenv('CLOUDINARY_CLOUD_NAME').'/image/upload');
 curl_setopt_array($ch,[CURLOPT_POST=>1,CURLOPT_RETURNTRANSFER=>1,CURLOPT_POSTFIELDS=>['file'=>new CURLFile($f['tmp_name'],$f['type'],$f['name']),'api_key'=>getenv('CLOUDINARY_API_KEY'),'timestamp'=>$t,'folder'=>'srisai','signature'=>$sig]]);
 $d=json_decode(curl_exec($ch),true);
 isset($d['secure_url'])?out(['url'=>$d['secure_url']]):out(['error'=>$d['error']['message']??'Cloudinary upload failed'],502);}
out(['error'=>'Not found'],404);
}catch(Throwable $e){error_log($e);out(['error'=>'Server error'],500);}
