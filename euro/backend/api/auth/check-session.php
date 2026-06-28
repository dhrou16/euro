<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_start();

if (isset($_SESSION['user_id'])) {
    echo json_encode([
        "success" => true,
        "logged_in" => true,
        "user" => [
            "id" => $_SESSION['user_id'],
            "name" => $_SESSION['user_name'] ?? null,
            "email" => $_SESSION['user_email'] ?? null
        ]
    ]);
} else {
    echo json_encode([
        "success" => true,
        "logged_in" => false
    ]);
}