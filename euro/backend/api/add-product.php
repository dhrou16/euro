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

    $category_id = $input['category_id'] ?? null;
    $name = trim($input['name'] ?? '');
    $slug = trim($input['slug'] ?? '');
    $short_description = trim($input['short_description'] ?? '');
    $description = trim($input['description'] ?? '');
    $price = $input['price'] ?? 0;
    $sale_price = $input['sale_price'] ?? null;
    $sku = trim($input['sku'] ?? '');
    $stock = $input['stock'] ?? 0;
    $is_featured = $input['is_featured'] ?? 0;
    $is_active = $input['is_active'] ?? 1;
    $meta_title = trim($input['meta_title'] ?? '');
    $meta_description = trim($input['meta_description'] ?? '');

    if (!$category_id || $name === '' || $slug === '') {
        echo json_encode([
            "success" => false,
            "message" => "category_id, name, and slug are required"
        ]);
        exit;
    }

    $stmt = $pdo->prepare("
        INSERT INTO products
        (category_id, name, slug, short_description, description, price, sale_price, sku, stock, is_featured, is_active, meta_title, meta_description)
        VALUES
        (:category_id, :name, :slug, :short_description, :description, :price, :sale_price, :sku, :stock, :is_featured, :is_active, :meta_title, :meta_description)
    ");

    $stmt->execute([
        ':category_id' => $category_id,
        ':name' => $name,
        ':slug' => $slug,
        ':short_description' => $short_description,
        ':description' => $description,
        ':price' => $price,
        ':sale_price' => $sale_price,
        ':sku' => $sku ?: null,
        ':stock' => $stock,
        ':is_featured' => $is_featured,
        ':is_active' => $is_active,
        ':meta_title' => $meta_title ?: null,
        ':meta_description' => $meta_description ?: null
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Product added successfully",
        "product_id" => $pdo->lastInsertId()
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error",
        "error" => $e->getMessage()
    ]);
}