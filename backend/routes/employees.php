<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../controllers/EmployeeController.php";

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

$user = requireAuth();
$employeeController = new EmployeeController();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
    $perPage = isset($_GET['perPage']) ? intval($_GET['perPage']) : 10;
    $search = isset($_GET['search']) ? (string) $_GET['search'] : '';

    $response = $employeeController->getAll($page, $perPage,$search);
    echo json_encode($response);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $response = $employeeController->create($data);
    echo json_encode($response);
    exit();
}
