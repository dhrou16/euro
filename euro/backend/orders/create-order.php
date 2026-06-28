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

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'] ?? null;
$customer_name = trim($data['customer_name'] ?? '');
$customer_phone = trim($data['customer_phone'] ?? '');
$customer_address = trim($data['customer_address'] ?? '');
$customer_city = trim($data['customer_city'] ?? '');
$notes = trim($data['notes'] ?? '');
$payment_method = $data['payment_method'] ?? 'cod';
$items = $data['items'] ?? [];

if (
    empty($user_id) ||
    empty($customer_name) ||
    empty($customer_phone) ||
    empty($customer_address) ||
    empty($customer_city) ||
    empty($items) ||
    !is_array($items)
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Required fields are missing"
    ]);
    exit;
}

try {
    $pdo->beginTransaction();

    $total_amount = 0;
    $order_items = [];

    foreach ($items as $item) {
        $product_id = (int)($item['product_id'] ?? 0);
        $quantity = (int)($item['quantity'] ?? 0);

        if ($product_id <= 0 || $quantity <= 0) {
            throw new Exception("Invalid product data");
        }

        $stmt = $pdo->prepare("SELECT id, name, price, sale_price, stock, is_active FROM products WHERE id = ?");
        $stmt->execute([$product_id]);
        $product = $stmt->fetch();

        if (!$product) {
            throw new Exception("Product not found");
        }

        if ((int)$product['is_active'] !== 1) {
            throw new Exception("Product is not active");
        }

        if ((int)$product['stock'] < $quantity) {
            throw new Exception("Insufficient stock for product: " . $product['name']);
        }

        $price = !empty($product['sale_price']) ? $product['sale_price'] : $product['price'];
        $subtotal = $price * $quantity;
        $total_amount += $subtotal;

        $order_items[] = [
            "product_id" => $product['id'],
            "product_name" => $product['name'],
            "price" => $price,
            "quantity" => $quantity,
            "subtotal" => $subtotal
        ];
    }

    $order_number = "ORD" . time() . rand(100, 999);

    $stmt = $pdo->prepare("
        INSERT INTO orders (
            user_id, order_number, total_amount, payment_method, payment_status,
            order_status, customer_name, customer_phone, customer_address, customer_city, notes
        ) VALUES (
            ?, ?, ?, ?, 'pending', 'pending', ?, ?, ?, ?, ?
        )
    ");
    $stmt->execute([
        $user_id,
        $order_number,
        $total_amount,
        $payment_method,
        $customer_name,
        $customer_phone,
        $customer_address,
        $customer_city,
        $notes
    ]);

    $order_id = $pdo->lastInsertId();

    foreach ($order_items as $item) {
        $stmt = $pdo->prepare("
            INSERT INTO order_items (
                order_id, product_id, product_name, product_image, price, quantity, subtotal
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $order_id,
            $item['product_id'],
            $item['product_name'],
            null,
            $item['price'],
            $item['quantity'],
            $item['subtotal']
        ]);

        $update = $pdo->prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
        $update->execute([$item['quantity'], $item['product_id']]);
    }

    $pdo->commit();

    echo json_encode([
        "success" => true,
        "message" => "Order created successfully",
        "order" => [
            "id" => $order_id,
            "order_number" => $order_number,
            "total_amount" => $total_amount
        ]
    ]);
} catch (Exception $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}