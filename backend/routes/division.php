<?php
namespace App\Routes;

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ✅ Only these two are needed
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../helpers/auth.php';

use App\Controllers\DivisionController;
use App\Helpers\RateLimiter;

try {
    RateLimiter::limit("division_api", 60, 60);

    $user = requireAuth();

    $divisionController = new DivisionController();

    $action = $_GET['action'] ?? '';

    if ($action === "getDivisionName") {
        $response = $divisionController->getDivisionName();
    } elseif ($action === "list") {
        $response = $divisionController->getAllDivisions();
    } elseif ($action === "details") {
        $id = $_GET['id'] ?? null;
        $response = $divisionController->getDivisionById($id);
    } else {
        $response = [
            "success" => false,
            "message" => "Invalid or missing action parameter"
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
