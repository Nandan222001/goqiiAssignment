<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../helpers/auth.php';

use App\Helpers\RateLimiter;

use App\Controllers\EmployeeController;

try {
    RateLimiter::limit("employee_api", 60, 60);

    // $user = requireAuth();

    $employeeController = new EmployeeController();

    $method = $_SERVER['REQUEST_METHOD'];
    $action = $_REQUEST['action'] ?? '';

    if ($method === 'GET') {
        if ($action === "getEmployees") {
            $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
            $perPage = isset($_GET['perPage']) ? intval($_GET['perPage']) : 10;
            $search = isset($_GET['search']) ? (string) $_GET['search'] : '';
            $sortBy = isset($_GET['sortBy']) ? (string) $_GET['sortBy'] : '';
            $sortOrder = isset($_GET['sortOrder']) ? (string) $_GET['sortOrder'] : '';
            $role = isset($_GET['roleFilter']) ? (string) $_GET['roleFilter'] : '';

            $response = $employeeController->getAll($page, $perPage, $search, $sortBy, $sortOrder, $role);
            echo json_encode($response);
            exit();
        }
    }

    if ($method === 'POST') {
        $data = json_decode(file_get_contents("php://input"), true);

        switch ($action) {
            case "createEmployee":
                $response = $employeeController->createEmployee($data);
                break;
            case "updateEmployee":
                $response = $employeeController->updateEmployee($data);
                break;
            case "deleteEmployee":
                $response = $employeeController->deleteEmployee($data);
                break;
            default:
                $response = [
                    "success" => false,
                    "message" => "Invalid action"
                ];
                break;
        }

        echo json_encode($response);
        exit();
    }

    echo json_encode([
        "success" => false,
        "message" => "Invalid request"
    ]);

} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error: " . $e->getMessage()
    ]);
}
