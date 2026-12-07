<?php

$host = "localhost";
$dbname = "todo_app";
$username = "your_mysql_username"; // MySQLに接続するユーザー名を設定してください
$password = "your_mysql_password"; // 上記ユーザーのパスワードを設定してください

$dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";

$pdo = new PDO($dsn, $username, $password);