<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../helpers/rateLimiter.php";
require_once __DIR__ . "/../controllers/DashboardController.php";

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

rateLimit("employee_api", 60, 60);
$user = requireAuth();
$employeeController = new DashboardController();

$action = $_REQUEST['action'];
if($action === "getDashboardData") {
    $response = $employeeController->getDashboardData();
    echo json_encode($response);
    exit;
}



?>