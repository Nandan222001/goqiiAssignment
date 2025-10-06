<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../controllers/RoleController.php";
require_once __DIR__ . "/../helpers/rateLimiter.php";

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

$user = requireAuth();

$roleController = new RoleController();
rateLimit("roles_api", 60, 60);

$action = $_REQUEST['action'] ?? '';

if($action === "getRoles") {
    $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
    $perPage = isset($_GET['perPage']) ? intval($_GET['perPage']) : 10;
    $search = isset($_GET['search']) ? (string) $_GET['search'] : '';
    $sortBy = isset($_GET['sortBy']) ? (string) $_GET['sortBy'] : '';
    $sortOrder = isset($_GET['sortOrder']) ? (string) $_GET['sortOrder'] : '';
    $response = $roleController->getRoles($page, $perPage,$search,$sortBy,$sortOrder);
    echo json_encode($response);
    exit();
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid action"
    ]);
}
?>