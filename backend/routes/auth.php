<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . "/../vendor/autoload.php";

use App\Controllers\AuthController;
use App\Helpers\RateLimiter;

try {
    $dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../');
    $dotenv->safeLoad();

    $auth = new AuthController();

    $data = json_decode(file_get_contents("php://input"), true);
    $action = $_REQUEST['action'] ?? '';
    if (!is_array($data)) {
        $data = []; 
    }
    // Rate limiting
    if ($action === 'login') {
        RateLimiter::limit("login_api", 10, 60);
    } elseif ($action === 'signup') {
        RateLimiter::limit("signup_api", 5, 60);
    }

    // Handle actions
    if ($action === 'signup') {
        $response = $auth->signup($data);
    } elseif ($action === 'login') {
        $response = $auth->login($data);
    } else {
        $response = [
            "success" => false,
            "message" => "Invalid action"
        ];
    }

    echo json_encode($response);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error: " . $e->getMessage()
    ]);
}
