<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../config.php';

try {
    $input = json_decode(file_get_contents("php://input"), true);

    $name = trim($input['name'] ?? '');

    if ($name === '') {
        echo json_encode([
            "success" => false,
            "message" => "Category name is required"
        ]);
        exit;
    }

    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $name), '-'));

    $stmt = $pdo->prepare("
        INSERT INTO categories (name, slug)
        VALUES (:name, :slug)
    ");

    $stmt->execute([
        ':name' => $name,
        ':slug' => $slug
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Category added successfully",
        "category_id" => $pdo->lastInsertId()
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error",
        "error" => $e->getMessage()
    ]);
}