<?php
require_once __DIR__ . "/../models/Dashboard.php";
require_once __DIR__ . "/../helpers/response.php";

class DashboardController {
    private $model;

    public function __construct() {
        $this->model = new Dashboard();
    }

    public function getDashboardData() {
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
