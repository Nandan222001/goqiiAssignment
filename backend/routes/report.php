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

use App\Controllers\ReportController;
use App\Helpers\RateLimiter;

try {
    RateLimiter::limit("report_api", 60, 60);

    $user = requireAuth();

    $reportController = new ReportController();

    $action = $_GET['action'] ?? '';

    if ($action === "generate") {
        $divisionsType = $_GET['divisions'] ?? null;
        $startDate = $_GET['startDate'] ?? null;
        $endDate = $_GET['endDate'] ?? null;
        $response = $reportController->generateReport($divisionsType, $startDate, $endDate);
    } elseif ($action === "list") {
        $response = $reportController->getAllReports();
    } elseif ($action === "details") {
        $id = $_GET['id'] ?? null;
        $response = $reportController->getReportById($id);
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
