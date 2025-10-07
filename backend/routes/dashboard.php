<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
require_once __DIR__ . '/../helpers/auth.php';


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../vendor/autoload.php';

use App\Controllers\DashboardController;
use App\Helpers\RateLimiter;

try {
    RateLimiter::limit("employee_api", 60, 60);

    $user = requireAuth(); 

    $dashboardController = new DashboardController();

    $action = $_REQUEST['action'] ?? '';

    if ($action === "getDashboardData") {
        $response = $dashboardController->getDashboardData();
    } else {
        $response = [
            "success" => false,
            "message" => "Invalid action"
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
