<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../helpers/rateLimiter.php";
require_once __DIR__ . "/../controllers/EmployeeController.php";

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

rateLimit("employee_api", 60, 60);

$user = requireAuth();
$employeeController = new EmployeeController();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    
    $action = $_REQUEST['action'];
    if($action === "getEmployees") {
        $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
        $perPage = isset($_GET['perPage']) ? intval($_GET['perPage']) : 10;
        $search = isset($_GET['search']) ? (string) $_GET['search'] : '';
        $sortBy = isset($_GET['sortBy']) ? (string) $_GET['sortBy'] : '';
        $sortOrder = isset($_GET['sortOrder']) ? (string) $_GET['sortOrder'] : '';
        $role = isset($_GET['roleFilter']) ? (string) $_GET['roleFilter'] : '';

        $response = $employeeController->getAll($page, $perPage,$search,$sortBy,$sortOrder,$role);
        echo json_encode($response);
        exit();
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $action = $_REQUEST['action'];
    if($action === "createEmployee") {
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $employeeController->createEmployee($data);
        echo json_encode($response);
        exit;
    }

    if($action === "updateEmployee") {
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $employeeController->updateEmployee($data);
        echo json_encode($response);
        exit;
    }

    if($action === "deleteEmployee") {
        $id = json_decode(file_get_contents("php://input"), true);
        $response = $employeeController->deleteEmployee($id);
        echo json_encode($response);
        exit;
    }
}
