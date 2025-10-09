<?php
namespace App\Routes;

// Set standard CORS headers
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle OPTIONS preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../helpers/auth.php';

use App\Controllers\TechnologyController;
use App\Helpers\RateLimiter;

try {
    RateLimiter::limit("technologies_api", 60, 60);

    $user = requireAuth();
    $userId = $user['id'];

    $technologyController = new TechnologyController($userId);
    $action = $_REQUEST['action'] ?? '';

    $response = [];

    switch ($action) {
        case "getTechnologies":
            $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
            $perPage = isset($_GET['perPage']) ? intval($_GET['perPage']) : 10;
            $search = isset($_GET['search']) ? (string) $_GET['search'] : '';
            $sortBy = isset($_GET['sortBy']) ? (string) $_GET['sortBy'] : '';
            $sortOrder = isset($_GET['sortOrder']) ? (string) $_GET['sortOrder'] : '';
            $statusFilter = isset($_GET['statusFilter']) ? (string) $_GET['statusFilter'] : '';
            
            $response = $technologyController->getTechnologies($page, $perPage, $search, $sortBy, $sortOrder, $statusFilter);
            break;

        case "createTechnology":
        case "updateTechnology":
        case "deleteTechnology":
            $input = json_decode(file_get_contents('php://input'), true);
            
            if (is_null($input)) {
                $response = ["success" => false, "message" => "Invalid JSON input."];
                break;
            }

            if ($action === "createTechnology") {
                $response = $technologyController->createTechnology($input);
            } elseif ($action === "updateTechnology") {
                $response = $technologyController->updateTechnology($input);
            } elseif ($action === "deleteTechnology") {
                if (!isset($input['id'])) {
                    $response = ["success" => false, "message" => "Technology ID is required."];
                } else {
                    $response = $technologyController->deleteTechnology($input['id']);
                }
            }
            break;

        default:
            $response = [
                "success" => false,
                "message" => "Invalid action specified."
            ];
            break;
    }

    echo json_encode($response);

} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error: " . $e->getMessage()
    ]);
}
