<?php
// Creates tables, default content and the admin user. Safe to run many times.
require __DIR__.'/src/db.php';
$d=getenv('DB_DRIVER')?:'mysql';
foreach(array_filter(array_map('trim',explode(';',file_get_contents(__DIR__."/sql/schema_$d.sql")))) as $q)db()->exec($q);
foreach(json_decode(file_get_contents(__DIR__.'/defaults.json'),true) as $k=>$v){
 $e=db()->prepare('SELECT 1 FROM content WHERE k=?');$e->execute([$k]);
 if(!$e->fetch())db()->prepare('INSERT INTO content(k,v) VALUES(?,?)')->execute([$k,json_encode($v,JSON_UNESCAPED_UNICODE)]);}
if(!db()->query('SELECT 1 FROM admins')->fetch()){
 $u=getenv('ADMIN_USER')?:'admin';$p=getenv('ADMIN_PASS')?:'ChangeMe@123';
 db()->prepare('INSERT INTO admins(username,pass_hash) VALUES(?,?)')->execute([$u,password_hash($p,PASSWORD_DEFAULT)]);
 echo "Admin created: $u\n";}
echo "Database ready ($d)\n";
