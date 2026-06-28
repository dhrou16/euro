<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../config.php';

try {
    $stmt = $pdo->query("
        SELECT 
            p.id,
            p.category_id,
            p.name,
            p.slug,
            p.short_description,
            p.description,
            p.price,
            p.sale_price,
            p.sku,
            p.stock,
            p.is_featured,
            p.is_active,
            p.meta_title,
            p.meta_description,
            p.created_at,
            p.updated_at,
            c.name AS category_name,
            pi.image_path AS image
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN product_images pi 
            ON p.id = pi.product_id AND pi.is_main = 1
        ORDER BY p.id DESC
    ");

    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "count" => count($products),
        "data" => $products
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error",
        "error" => $e->getMessage()
    ]);
}