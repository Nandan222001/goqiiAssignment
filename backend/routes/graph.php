<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once __DIR__ . "/../helpers/auth.php";
require_once __DIR__ . "/../controllers/ReportAndGraphController.php";
require_once __DIR__ . "/../helpers/rateLimiter.php";

$action = $_REQUEST['chartName'];
if($action == 'genderChart') {

}

?>