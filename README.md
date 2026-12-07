# ToDoアプリ

PHPとMySQLを使用したシンプルなToDoアプリです。
学習のために、ローカル環境で動作するWebアプリとして作成しました。

## 主な機能

- タスクの追加
- タスク一覧の表示
- タスクの完了・未完了の切り替え
- タスクの削除

## 使用技術

- HTML
- JavaScript
- PHP
- MySQL

## セットアップ

※ PHPとMySQLがインストールされ、使用できる状態であることを前提としています。

### 1. リポジトリをローカル環境にコピー

```bash
git clone https://github.com/t-sugita235/todo_app.git
cd todo_app
```

### 2. データベースとテーブルの作成

MySQLに接続し、以下のSQLを実行してください。

```sql
CREATE DATABASE todo_app;
USE todo_app;

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task VARCHAR(255) NOT NULL,
    is_completed TINYINT(1) NOT NULL DEFAULT 0
);
```

### 3. データベース接続の設定

使用するMySQLユーザーには、`todo_app` データベースへの操作権限が必要です。

新しいユーザーを作成する場合は、以下のSQLを実行してください。既存のユーザーを使用することもできます。

```sql
CREATE USER 'username'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON todo_app.* TO 'username'@'localhost';
```

※ `username` と `password` は任意の値に置き換えてください。

`db.example.php` をコピーして `db.php` を作成してください。

```bash
cp db.example.php db.php
```

作成した `db.php` を開き、MySQLに接続するユーザー名とパスワードを設定してください。

### 4. ローカルサーバーの起動

プロジェクトのディレクトリで以下を実行してください。

```bash
php -S localhost:8000
```

ブラウザで以下のURLにアクセスしてください。

http://localhost:8000