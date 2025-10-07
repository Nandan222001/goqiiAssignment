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

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../helpers/auth.php';

use App\Controllers\RoleController;
use App\Helpers\RateLimiter;

try {
    // Apply rate limiting
    RateLimiter::limit("roles_api", 60, 60);

    // Authenticate user globally
    $user = requireAuth();

    $roleController = new RoleController();
    $action = $_REQUEST['action'] ?? '';

    if ($action === "getRoles") {
        $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
        $perPage = isset($_GET['perPage']) ? intval($_GET['perPage']) : 10;
        $search = isset($_GET['search']) ? (string) $_GET['search'] : '';
        $sortBy = isset($_GET['sortBy']) ? (string) $_GET['sortBy'] : '';
        $sortOrder = isset($_GET['sortOrder']) ? (string) $_GET['sortOrder'] : '';

        $response = $roleController->getRoles($page, $perPage, $search, $sortBy, $sortOrder);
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
