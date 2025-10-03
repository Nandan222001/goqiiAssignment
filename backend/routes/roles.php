<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../controllers/RoleController.php";

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

$user = requireAuth();

$roleController = new RoleController();

$action = $_REQUEST['action'] ?? '';

if($action === "getRoles") {
    $response = $roleController->getRoles();
    echo json_encode($response);
    exit();
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid action"
    ]);
}
?>