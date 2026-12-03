<?php
$f=__DIR__.'/../.env';
if(is_file($f))foreach(file($f,FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES) as $l){if($l[0]!='#'&&strpos($l,'=')){[$k,$v]=explode('=',$l,2);if(getenv(trim($k))===false)putenv(trim($k).'='.trim($v));}}
function db(){static $p;if($p)return $p;
$d=getenv('DB_DRIVER')?:'mysql';$h=getenv('DB_HOST')?:'127.0.0.1';$n=getenv('DB_NAME')?:'srisai';
$port=getenv('DB_PORT')?:($d=='pgsql'?5432:3306);
$dsn=$d=='pgsql'?"pgsql:host=$h;port=$port;dbname=$n":"mysql:host=$h;port=$port;dbname=$n;charset=utf8mb4";
return $p=new PDO($dsn,getenv('DB_USER')?:'root',getenv('DB_PASS')?:'',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);}
