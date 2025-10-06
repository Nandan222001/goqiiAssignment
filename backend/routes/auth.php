<?php
// Enable CORS
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");


// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
require_once __DIR__ . "/../helpers/rateLimiter.php";
require_once __DIR__ . "/../controllers/AuthController.php";

$auth = new AuthController();
$data = json_decode(file_get_contents("php://input"), true);

$action = $_REQUEST['action'] ?? '';

if ($action === 'login') {
    rateLimit("login_api", 10, 60);
} elseif ($action === 'signup') {
    rateLimit("signup_api", 5, 60);
}

if ($action === 'signup') {
    $response = $auth->signup($data); 
} else if ($action === 'login') {
    $response = $auth->login($data);   
}

echo json_encode($response);
