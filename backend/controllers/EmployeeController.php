<?php
require_once __DIR__ . "/../models/Employee.php";

class EmployeeController {

    private $employeeModel;

    public function __construct() {
        $this->employeeModel = new Employee();
    }

    public function getAll($page = 1, $perPage = 10, $search = '') {
        $offset = ($page - 1) * $perPage;

        // getAll already returns ['data'=>..., 'total'=>...]
        $result = $this->employeeModel->getAll($perPage, $offset, $search);

        return [
            "success" => true,
            "message" => "Employees fetched successfully",
            "data" => $result['data'],   // employees for this page
            "total" => $result['total']  // total matching rows
        ];
    }

    public function create($data) {
        if (!$data || !isset($data['name'], $data['email'], $data['role'])) {
            return [
                "success" => false,
                "message" => "Missing required fields"
            ];
        }

        $created = $this->employeeModel->create($data);

        if ($created) {
            return [
                "success" => true,
                "message" => "Employee created successfully"
            ];
        } else {
            return [
                "success" => false,
                "message" => "Failed to create employee"
            ];
        }
    }
}
