<?php
namespace App\Controllers;

use App\Models\Dashboard;
use Dotenv\Dotenv;
use Exception;
require_once __DIR__ . "/../helpers/response.php";

class DashboardController
{
    private Dashboard $model;

    public function __construct()
    {
        $dotenv = Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->load();

        $this->model = new Dashboard();
    }

    public function getDashboardData(): array
    {
        try {
            $totalUsers = $this->model->getTotalUsers();
            $genderData = $this->model->getGenderData();
            $ageData = $this->model->getAgeData();

            return response(true, "Dashboard data fetched successfully", [
                "total_users" => $totalUsers,
                "gender_data" => $genderData,
                "age_data" => $ageData
            ]);

        } catch (Exception $e) {
            return response(false, "Failed to fetch dashboard data: " . $e->getMessage());
        }
    }
}
