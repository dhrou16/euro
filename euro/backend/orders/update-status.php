<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_start();
require_once __DIR__ . '/../config.php';

if (!isset($_SESSION['admin_id'])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Unauthorized"
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$order_id = (int)($data['order_id'] ?? 0);
$status = trim($data['status'] ?? '');

$allowedStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
$allowedPaymentStatuses = ['pending', 'paid', 'failed', 'refunded'];

if ($order_id <= 0 || empty($status)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Required fields are missing"
    ]);
    exit;
}

if (!in_array($status, $allowedStatuses, true) && !in_array($status, $allowedPaymentStatuses, true)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid status"
    ]);
    exit;
}

try {
    $field = in_array($status, $allowedStatuses, true) ? 'order_status' : 'payment_status';

    $stmt = $pdo->prepare("UPDATE orders SET {$field} = ? WHERE id = ?");
    $stmt->execute([$status, $order_id]);

    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "Order not found or no changes made"
        ]);
        exit;
    }

    echo json_encode([
        "success" => true,
        "message" => "Order status updated successfully"
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error",
        "error" => $e->getMessage()
    ]);
}