<?php
require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"];
$is_completed = $data["is_completed"];

$sql = "UPDATE tasks SET is_completed = :is_completed WHERE id = :id";

$stmt = $pdo->prepare($sql);

$stmt->execute([
    ":is_completed" => $is_completed,
    ":id" => $id
]);

echo "更新しました";