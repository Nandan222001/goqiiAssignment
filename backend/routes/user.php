<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../controllers/UserController.php";

$controller = new UserController();

// Validate JWT
$user = requireAuth();

// Determine action
$action = $_GET['action'] ?? '';

if ($action === 'profile') {
    $response = $controller->profile($user['id']);
    echo json_encode($response);
    exit();
}

echo json_encode([
    "success" => true,
    "user" => $user
]);

