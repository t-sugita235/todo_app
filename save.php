<?php
require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$task = $data["task"];

$stmt = $pdo->prepare(
  "insert into tasks (task) values (:task)"
);
$stmt->execute([
  "task" => $task
]);

$id = $pdo->lastInsertId();

echo json_encode(["id" => $id]);