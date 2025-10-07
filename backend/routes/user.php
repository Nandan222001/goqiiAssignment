<?php
namespace App\Routes;

use App\Controllers\UserController;
use App\Helpers\RateLimiter;

require_once __DIR__ . '/../vendor/autoload.php';

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
require_once __DIR__ . '/../helpers/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
$user = requireAuth();

try {
    RateLimiter::limit("user_api", 60, 60);
    $controller = new UserController();
    $action = $_GET['action'] ?? '';

    if ($action === 'profile') {
        $response = $controller->profile($user['id']);
    } else {
        $response = [
            "success" => true,
            "user" => $user
        ];
    }

    echo json_encode($response);

} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error: " . $e->getMessage()
    ]);
}
