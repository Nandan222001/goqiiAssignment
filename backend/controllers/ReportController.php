<?php
namespace App\Controllers;

use App\Models\Report;
use Exception;
use Dotenv\Dotenv;
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../helpers/response.php';

class ReportController
{
    private $reportModel;

    public function __construct()
    {
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->load();
        $this->reportModel = new Report();
    }

    public function generateReport($divisionsType = null, $startDate = null, $endDate = null)
    {
        try {
            $reportData = $this->reportModel->getAll($divisionsType, $startDate, $endDate);

            if (!empty($reportData)) {
                return response(true, "Report generated successfully", $reportData);
            } else {
                return response(false, "No report data found", []);
            }

        } catch (Exception $e) {
            return response(false, "Failed to generate report: " . $e->getMessage());
        }
    }
}
